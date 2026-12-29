import { createSshSandboxSessionFromConfigText, resolvePreferredOpenClawTmpDir, runPluginCommandWithTimeout, shellEscape, withTempWorkspace } from "openclaw/plugin-sdk/sandbox";
import { asOptionalRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { formatPluginConfigIssue, mapPluginConfigIssues } from "openclaw/plugin-sdk/extension-shared";
import { lstatIfExists } from "openclaw/plugin-sdk/path-existence-runtime";
import { canonicalPathFromExistingAncestor, isPathInside } from "openclaw/plugin-sdk/security-runtime";
import { resolveUserPath, safeParseJson } from "openclaw/plugin-sdk/text-utility-runtime";
import { buildPluginConfigSchema } from "openclaw/plugin-sdk/core";
import { MAX_TIMER_TIMEOUT_SECONDS } from "openclaw/plugin-sdk/number-runtime";
import { z } from "zod";
import { constants } from "node:fs";
import { listAgentIds, resolveAgentConfig } from "openclaw/plugin-sdk/agent-scope-runtime";
import { inspectPathPermissions } from "openclaw/plugin-sdk/file-access-runtime";
import { resolveAgentWorkspaceDir } from "openclaw/plugin-sdk/health";
import { resolveConfigPath, resolveStateDir } from "openclaw/plugin-sdk/state-paths";
// extensions/openshell/src/cli.ts
function buildOpenShellBaseArgv(config) {
	const argv = [config.command];
	if (config.gateway) argv.push("--gateway", config.gateway);
	if (config.gatewayEndpoint) argv.push("--gateway-endpoint", config.gatewayEndpoint);
	if (config.workspace) argv.push("--workspace", config.workspace);
	return argv;
}
function applyGatewayEndpointToSshConfig(params) {
	const endpoint = params.gatewayEndpoint?.trim();
	if (!endpoint) return params.configText;
	return params.configText.replace(/^(\s*ProxyCommand\s+)(.*)$/m, (line, prefix, command) => {
		if (!command.includes("ssh-proxy")) return line;
		if (/(^|\s)--server(\s|=)|(^|\s)--gateway-endpoint(\s|=)/.test(command)) return line;
		return `${prefix}${command} --server ${shellEscape(endpoint)}`;
	});
}
async function runOpenShellCli(params) {
	return await runPluginCommandWithTimeout({
		argv: [...buildOpenShellBaseArgv(params.context.config), ...params.args],
		cwd: params.cwd,
		timeoutMs: params.timeoutMs ?? params.context.timeoutMs ?? params.context.config.timeoutMs,
		env: params.env ?? process.env
	});
}
async function createOpenShellSshSession(params) {
	const result = await runOpenShellCli({
		context: params.context,
		args: [
			"sandbox",
			"ssh-config",
			params.context.sandboxName
		]
	});
	if (result.code !== 0) throw new Error(result.stderr.trim() || "openshell sandbox ssh-config failed");
	return await createSshSandboxSessionFromConfigText({ configText: applyGatewayEndpointToSshConfig({
		configText: result.stdout,
		gatewayEndpoint: params.context.config.gatewayEndpoint
	}) });
}
// extensions/openshell/src/config.ts
const DEFAULT_COMMAND = "openshell";
const DEFAULT_MODE = "mirror";
const DEFAULT_SOURCE = "openclaw";
const DEFAULT_REMOTE_WORKSPACE_DIR = "/sandbox";
const DEFAULT_REMOTE_AGENT_WORKSPACE_DIR = "/agent";
const DEFAULT_TIMEOUT_MS = 12e4;
const OPEN_SHELL_MANAGED_REMOTE_PATH = /^\/(?:sandbox|agent)(?:\/|$)/;
const nonEmptyTrimmedString = (message) => z.string({ error: message }).trim().min(1, { error: message });
const openShellManagedRemotePath = (fieldName) => nonEmptyTrimmedString(`${fieldName} must be a non-empty string`).regex(OPEN_SHELL_MANAGED_REMOTE_PATH, { error: (issue) => String(issue.input).startsWith("/") ? `OpenShell ${fieldName} must stay under /sandbox or /agent` : `OpenShell ${fieldName} must be absolute` }).refine((value) => OPEN_SHELL_MANAGED_REMOTE_PATH.test(path.posix.normalize(value)), { error: `OpenShell ${fieldName} must stay under /sandbox or /agent` });
const openShellWorkspaceName = z.string({ error: "workspace must be a valid OpenShell workspace name" }).trim().min(1, { error: "workspace must be a valid OpenShell workspace name" }).max(19, { error: "workspace must be at most 19 characters" }).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, { error: "workspace must contain lowercase alphanumeric characters or single hyphens and must not start or end with a hyphen" });
const OpenShellWorkerConfigSchema = z.strictObject({
	agentWorkspace: z.strictObject({
		agentId: z.string().trim().regex(/^[a-z0-9][a-z0-9_-]{0,63}$/),
		remoteRoot: openShellManagedRemotePath("worker.agentWorkspace.remoteRoot").refine((value) => path.posix.normalize(value) === value && !["/sandbox", "/agent"].includes(value) && ![
			"\\",
			"\0",
			"*",
			"?",
			"[",
			"]",
			"{",
			"}",
			"!",
			"(",
			")"
		].some((part) => value.includes(part)), "worker.agentWorkspace.remoteRoot must be a normalized directory below /sandbox or /agent without glob characters")
	}).optional(),
	nodeCommand: nonEmptyTrimmedString("worker.nodeCommand must be a non-empty string").default("openclaw"),
	nodeExecutable: nonEmptyTrimmedString("worker.nodeExecutable must be a non-empty string").default("node"),
	stateDir: openShellManagedRemotePath("worker.stateDir").default("/sandbox/.openclaw-node"),
	model: z.strictObject({
		provider: z.string().trim().min(1).regex(/^[a-z0-9][a-z0-9_-]*$/),
		id: z.string().trim().min(1),
		api: z.enum([
			"openai-completions",
			"openai-responses",
			"anthropic-messages"
		]),
		baseUrl: z.url().refine((value) => {
			const url = new URL(value);
			return url.protocol === "https:" && !url.username && !url.password && !url.search && !url.hash;
		}, "worker.model.baseUrl must be an HTTPS endpoint without credentials, query, or fragment"),
		credentialEnv: z.string().regex(/^(?!NODE_|OPENCLAW_|OPENSHELL_|PATH$|HOME$|TMPDIR$|TMP$|TEMP$|LANG$|TZ$)[A-Z][A-Z0-9_]*$/, "Use a dedicated model credential environment variable, not a runtime control variable"),
		contextWindow: z.number().int().positive(),
		maxTokens: z.number().int().positive(),
		reasoning: z.boolean().default(false),
		input: z.array(z.enum(["text", "image"])).min(1).default(["text"])
	})
});
const OpenShellPluginConfigSchema = z.strictObject({
	worker: OpenShellWorkerConfigSchema.optional(),
	mode: z.enum(["mirror", "remote"], { error: "mode must be one of mirror, remote" }).optional(),
	command: nonEmptyTrimmedString("command must be a non-empty string").optional(),
	gateway: nonEmptyTrimmedString("gateway must be a non-empty string").optional(),
	gatewayEndpoint: nonEmptyTrimmedString("gatewayEndpoint must be a non-empty string").optional(),
	workspace: openShellWorkspaceName.optional(),
	from: nonEmptyTrimmedString("from must be a non-empty string").optional(),
	policy: nonEmptyTrimmedString("policy must be a non-empty string").optional(),
	providers: z.array(z.string({ error: "providers must be an array of strings" }).trim().min(1, { error: "providers must be an array of strings" }), { error: "providers must be an array of strings" }).optional(),
	gpu: z.boolean({ error: "gpu must be a boolean" }).optional(),
	autoProviders: z.boolean({ error: "autoProviders must be a boolean" }).optional(),
	remoteWorkspaceDir: openShellManagedRemotePath("remoteWorkspaceDir").optional(),
	remoteAgentWorkspaceDir: openShellManagedRemotePath("remoteAgentWorkspaceDir").optional(),
	timeoutSeconds: z.number({ error: `timeoutSeconds must be a number between 1 and ${MAX_TIMER_TIMEOUT_SECONDS}` }).min(1, { error: "timeoutSeconds must be a number >= 1" }).max(MAX_TIMER_TIMEOUT_SECONDS, { error: `timeoutSeconds must be a number <= ${MAX_TIMER_TIMEOUT_SECONDS}` }).optional()
});
function normalizeOpenShellRemotePath(value) {
	const normalized = path.posix.normalize(value);
	if (!OPEN_SHELL_MANAGED_REMOTE_PATH.test(normalized)) throw new Error(`OpenShell remote path must stay under /sandbox or /agent: ${value}`);
	return normalized;
}
function createOpenShellPluginConfigSchema() {
	return buildPluginConfigSchema(OpenShellPluginConfigSchema, { safeParse(value) {
		if (value === void 0) return {
			success: true,
			data: void 0
		};
		const parsed = OpenShellPluginConfigSchema.safeParse(value);
		if (parsed.success) return {
			success: true,
			data: parsed.data
		};
		return {
			success: false,
			error: { issues: mapPluginConfigIssues(parsed.error.issues) }
		};
	} });
}
function resolveOpenShellPluginConfig(value) {
	const parsed = OpenShellPluginConfigSchema.safeParse(value === void 0 ? {} : value);
	if (!parsed.success) {
		const message = formatPluginConfigIssue(parsed.error.issues[0]);
		throw new Error(`Invalid openshell plugin config: ${message}`);
	}
	const cfg = parsed.data;
	return {
		...cfg.worker ? { worker: cfg.worker } : {},
		mode: cfg.mode ?? DEFAULT_MODE,
		command: cfg.command ?? DEFAULT_COMMAND,
		gateway: cfg.gateway,
		gatewayEndpoint: cfg.gatewayEndpoint,
		workspace: cfg.workspace,
		from: cfg.from ?? DEFAULT_SOURCE,
		policy: cfg.policy,
		providers: [...new Set(cfg.providers ?? [])],
		gpu: cfg.gpu ?? false,
		autoProviders: cfg.autoProviders ?? true,
		remoteWorkspaceDir: normalizeOpenShellRemotePath(cfg.remoteWorkspaceDir ?? DEFAULT_REMOTE_WORKSPACE_DIR),
		remoteAgentWorkspaceDir: normalizeOpenShellRemotePath(cfg.remoteAgentWorkspaceDir ?? DEFAULT_REMOTE_AGENT_WORKSPACE_DIR),
		timeoutMs: typeof cfg.timeoutSeconds === "number" ? Math.floor(cfg.timeoutSeconds * 1e3) : DEFAULT_TIMEOUT_MS
	};
}
// extensions/openshell/src/creation-source.ts
const CREATION_SOURCE_ANNOTATION = "openclaw.ai/creation-source";
function hasTrustedOpenShellCreationSource(stdout) {
	const result = asOptionalRecord(safeParseJson(stdout));
	const value = asOptionalRecord(result?.annotations)?.[CREATION_SOURCE_ANNOTATION];
	return typeof value === "string" && /^v1:[a-f0-9]{64}$/u.test(value);
}
async function withOpenShellCreationSource(params) {
	const configDir = path.dirname(resolveConfigPath());
	const configuredPath = (value) => path.resolve(configDir, value.startsWith("~/") ? resolveUserPath(value) : value);
	const lexicalRoots = [
		params.createParams?.workspaceDir,
		params.createParams?.agentWorkspaceDir,
		params.createParams?.skillsWorkspaceDir,
		params.createParams?.cfg.workspaceRoot,
		path.join(resolveStateDir(), "sandboxes"),
		params.config.agents?.defaults?.sandbox?.workspaceRoot,
		...listAgentIds(params.config).flatMap((agentId) => [resolveAgentWorkspaceDir(params.config, agentId), resolveAgentConfig(params.config, agentId)?.sandbox?.workspaceRoot])
	].filter((value) => Boolean(value)).map((root) => path.resolve(resolveUserPath(root)));
	const writableRoots = await Promise.all(lexicalRoots.map(canonicalPathFromExistingAncestor));
	const reject = (source, detail) => {
		throw new Error(`OpenShell creation source ${JSON.stringify(source)} is not operator-owned: ${detail}. Move it outside agent workspaces and configure its trusted path.`);
	};
	const assertOutsideWorkspaces = async (source) => {
		const canonical = await canonicalPathFromExistingAncestor(source);
		if (lexicalRoots.some((root) => isPathInside(root, source)) || writableRoots.some((root) => isPathInside(root, canonical))) reject(source, "the path is agent-writable or mirrored");
		return canonical;
	};
	const admitFile = async (configured) => {
		const requested = configuredPath(configured);
		const canonical = await assertOutsideWorkspaces(requested);
		const handle = await fs.open(canonical, constants.O_RDONLY | constants.O_NOFOLLOW);
		try {
			const stat = await handle.stat();
			const ownUid = process.getuid?.();
			if (!stat.isFile() || stat.nlink !== 1 || process.platform !== "win32" && (stat.mode & 18) !== 0 || ownUid !== void 0 && stat.uid !== ownUid && stat.uid !== 0) reject(configured, "the source must be a private regular file owned by the operator or root");
			for (let dir = path.dirname(canonical);; dir = path.dirname(dir)) {
				const parent = await fs.stat(dir);
				if (ownUid !== void 0 && parent.uid !== ownUid && parent.uid !== 0 || process.platform !== "win32" && (parent.mode & 18) !== 0 && (parent.mode & 512) === 0) reject(configured, `parent directory ${JSON.stringify(dir)} is writable by another user`);
				if (process.platform === "win32") {
					const permissions = await inspectPathPermissions(dir);
					if (!permissions.ok || permissions.ownerTrusted !== true || permissions.groupWritable || permissions.worldWritable) reject(configured, `parent directory ${JSON.stringify(dir)} has untrusted Windows permissions`);
				}
				if (path.dirname(dir) === dir) break;
			}
			if (process.platform === "win32") {
				const permissions = await inspectPathPermissions(canonical);
				if (!permissions.ok || permissions.ownerTrusted !== true || permissions.groupWritable || permissions.worldWritable) reject(configured, "the file's owner or Windows permissions could not be trusted");
			}
			return {
				canonical,
				handle
			};
		} catch (error) {
			await handle.close();
			throw error;
		}
	};
	await assertOutsideWorkspaces(configDir);
	await fs.mkdir(configDir, {
		recursive: true,
		mode: 448
	});
	const configuredFrom = params.pluginConfig.from;
	const localFrom = configuredPath(configuredFrom);
	const rootfsArchive = /\.(?:tar|tar\.gz|tgz)$/iu.test(configuredFrom);
	const looksLocal = path.isAbsolute(configuredFrom) || /^(?:\.{1,2}(?:\/|$)|~\/)/u.test(configuredFrom) || !configuredFrom.includes("/") && !configuredFrom.includes(":") && /dockerfile/iu.test(configuredFrom);
	const localExists = await lstatIfExists(localFrom) !== void 0;
	let from = configuredFrom;
	let sourceIdentity = `image:${from}`;
	if (looksLocal || rootfsArchive && localExists) {
		if (!rootfsArchive) throw new Error("OpenShell no longer builds local Dockerfiles or directories. Build and tag the image with the gateway's container engine, then configure its image reference.");
		const source = await admitFile(configuredFrom);
		try {
			const hash = createHash("sha256");
			for await (const chunk of source.handle.createReadStream({ autoClose: false })) hash.update(chunk);
			sourceIdentity = `rootfs:${hash.digest("hex")}`;
			from = source.canonical;
		} finally {
			await source.handle.close();
		}
	}
	const { OPENSHELL_SANDBOX_POLICY: inheritedPolicy, ...env } = process.env;
	const configuredPolicy = params.pluginConfig.policy ?? inheritedPolicy;
	const run = (policy, policyIdentity) => params.run({
		from,
		...policy ? { policy } : {},
		annotation: `${CREATION_SOURCE_ANNOTATION}=v1:${createHash("sha256").update(JSON.stringify([sourceIdentity, policyIdentity])).digest("hex")}`,
		cwd: configDir,
		env
	});
	if (!configuredPolicy) return await run(void 0, "gateway-default");
	const policy = await admitFile(configuredPolicy);
	try {
		const bytes = await policy.handle.readFile();
		const tempRoot = await assertOutsideWorkspaces(resolvePreferredOpenClawTmpDir());
		return await withTempWorkspace({
			rootDir: tempRoot,
			prefix: "openclaw-openshell-policy-"
		}, async ({ dir }) => {
			const snapshot = path.join(dir, path.extname(configuredPolicy).toLowerCase() === ".cedar" ? "policy.cedar" : "policy.yaml");
			await fs.writeFile(snapshot, bytes, {
				mode: 384,
				flag: "wx"
			});
			return await run(snapshot, `sha256:${createHash("sha256").update(bytes).digest("hex")}`);
		});
	} finally {
		await policy.handle.close();
	}
}
export { buildOpenShellBaseArgv as a, resolveOpenShellPluginConfig as i, withOpenShellCreationSource as n, createOpenShellSshSession as o, createOpenShellPluginConfigSchema as r, runOpenShellCli as s, hasTrustedOpenShellCreationSource as t };
