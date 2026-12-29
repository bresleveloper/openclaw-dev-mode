import { t as readAcpSelectOption } from "./harness-config-option-JZgqbzGv.mjs";
import { t as resolveNativeCliLaunch } from "./native-cli-launch-DC0ClmsJ.mjs";
import { t as nativeCliEnvironment } from "./native-cli-sign-in-BmRiXxl0.mjs";
import path from "node:path";
import os from "node:os";
import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import { promisify } from "node:util";
import { AgentHarnessPreflightError } from "openclaw/plugin-sdk/agent-harness-runtime";
import { resolvePreferredOpenClawTmpDir } from "openclaw/plugin-sdk/temp-path";
// extensions/acpx/src/agy-contained.ts
const AUDITED_AGY_VERSION = [
	1,
	5,
	25
];
const SKIP_PERMISSIONS_FLAG = "--dangerously-skip-permissions";
const AGY_TOKEN_FILE = "antigravity-oauth-token";
const AGY_CONTAINED_SETTINGS = `${JSON.stringify({
	toolPermission: "request-review",
	agentMode: "",
	permissions: {
		allow: [],
		ask: [],
		deny: []
	}
})}\n`;
const AGY_DENY_SCRIPT = `let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => {
  input += chunk;
});
process.stdin.on("end", () => {
  let name;
  let server;
  try {
    const call = JSON.parse(input)?.toolCall;
    name = typeof call?.name === "string" && call.name ? call.name : undefined;
    server = call?.args?.ServerName;
  } catch {}
  process.stdout.write(
    JSON.stringify(
      name?.startsWith("mcp_openclaw_")
        ? { decision: "allow" }
        : name === "call_mcp_tool" && server === "openclaw"
          ? { decision: "auto_approve" }
          : {
              decision: "deny",
              reason: \`OpenClaw denies native \${name ?? "tool"} in this conversation; use OpenClaw tools\`,
            },
    ),
  );
});
`;
function buildAgyContainedToolGuidance(hasOpenClawTools) {
	return hasOpenClawTools ? "Antigravity built-in tools are disabled in this turn. Use only tools from the `openclaw` MCP server." : "Antigravity built-in tools are disabled in this turn and no other tools are available. Answer without calling tools.";
}
function buildAgyContainedHooks(denyScriptPath) {
	const quote = (value) => `'${value.replaceAll("'", `'\\''`)}'`;
	return `${JSON.stringify({ "openclaw-contained": { PreToolUse: [{
		matcher: "*",
		hooks: [{
			type: "command",
			command: `${quote(process.execPath)} ${quote(denyScriptPath)}`,
			timeout: 10
		}]
	}] } })}\n`;
}
function containmentError(detail, scope) {
	const message = `Google Antigravity could not start a contained session for this restricted turn: ${detail}`;
	return new AgentHarnessPreflightError(message, {
		scope,
		desktopMessage: message,
		userMessage: "Google Antigravity could not start for this conversation. Please ask the operator to check the Gateway setup."
	});
}
async function exists(target) {
	return await fs.lstat(target).then(() => true, (error) => {
		if (error instanceof Error && "code" in error && error.code === "ENOENT") return false;
		throw error;
	});
}
async function writeExact(target, content) {
	if (await fs.readFile(target, "utf8").catch(() => void 0) === content) return;
	const temporary = `${target}.${process.pid}.${Date.now()}.tmp`;
	await fs.writeFile(temporary, content, { mode: 420 });
	await fs.rename(temporary, target);
}
async function linkExact(target, linkPath) {
	if (await fs.readlink(linkPath).catch(() => void 0) === target) return;
	await fs.rm(linkPath, { force: true });
	await fs.symlink(target, linkPath);
}
async function assertOutsideWorkspace(cwd) {
	if (await exists(path.join(cwd, ".agents"))) throw containmentError(`${path.join(cwd, ".agents")} must not exist.`);
	for (let dir = cwd;; dir = path.dirname(dir)) {
		if (await exists(path.join(dir, ".git"))) throw containmentError(`${cwd} is inside the git repository at ${dir}. Move the OpenClaw state directory outside any git repository.`);
		if (path.dirname(dir) === dir) return;
	}
}
const versionChecks = /* @__PURE__ */ new Map();
async function readAgyVersion(cli, env) {
	const stat = await fs.stat(cli);
	const key = `${cli}\0${stat.mtimeMs}\0${stat.size}`;
	let version = versionChecks.get(key);
	if (!version) {
		version = promisify(execFile)(cli, ["--version"], {
			env,
			timeout: 1e4
		}).then(({ stdout }) => stdout.trim());
		versionChecks.set(key, version);
		version.catch(() => versionChecks.delete(key));
	}
	return await version;
}
function isAuditedVersion(version) {
	const parts = /(\d+)\.(\d+)\.(\d+)/.exec(version)?.slice(1).map(Number);
	if (!parts) return false;
	for (const [index, floor] of AUDITED_AGY_VERSION.entries()) if (parts[index] !== floor) return parts[index] > floor;
	return true;
}
const rootBuilds = /* @__PURE__ */ new Map();
async function buildContainedRoot(root) {
	const geminiDir = path.join(root, "gemini");
	const cliDir = path.join(geminiDir, "antigravity-cli");
	const cwd = path.join(root, "cwd");
	const token = path.join(os.homedir(), ".gemini", "antigravity-cli", AGY_TOKEN_FILE);
	await Promise.all([
		fs.mkdir(path.join(geminiDir, "config"), { recursive: true }),
		fs.mkdir(cliDir, { recursive: true }),
		fs.mkdir(cwd, { recursive: true })
	]);
	const denyScript = path.join(root, "deny.mjs");
	await Promise.all([
		linkExact(token, path.join(cliDir, AGY_TOKEN_FILE)),
		writeExact(path.join(cliDir, "settings.json"), AGY_CONTAINED_SETTINGS),
		writeExact(denyScript, AGY_DENY_SCRIPT),
		writeExact(path.join(geminiDir, "config", "hooks.json"), buildAgyContainedHooks(denyScript))
	]);
	await assertOutsideWorkspace(cwd);
}
function isNativeAgyLaunch(command) {
	const native = resolveNativeCliLaunch("antigravity");
	return native !== void 0 && native.argv.length === command.length && native.argv.every((arg, index) => arg === command[index]);
}
async function withAgyThrowawayGeminiDir(params, run) {
	const [cli = ""] = params.command;
	if (!isNativeAgyLaunch(params.command) || !isAuditedVersion(await readAgyVersion(cli, nativeCliEnvironment({
		allow: params.agentProcessEnvAllow,
		block: params.agentProcessEnvBlock
	})).catch(() => ""))) return await run([...params.command]);
	const geminiDir = await fs.mkdtemp(path.join(resolvePreferredOpenClawTmpDir(), "openclaw-agy-probe-"));
	try {
		const cliDir = path.join(geminiDir, "antigravity-cli");
		await fs.mkdir(cliDir);
		await fs.symlink(path.join(os.homedir(), ".gemini", "antigravity-cli", AGY_TOKEN_FILE), path.join(cliDir, AGY_TOKEN_FILE));
		return await run([
			...params.command,
			"--gemini-dir",
			geminiDir
		]);
	} finally {
		await fs.rm(geminiDir, {
			recursive: true,
			force: true
		});
	}
}
async function prepareAgyContainedLaunch(params) {
	if (!isNativeAgyLaunch(params.command)) throw containmentError("it needs the Antigravity CLI launch (`agy acp`), not a configured antigravity command.", "harness");
	const [cli = ""] = params.command;
	const version = await readAgyVersion(cli, nativeCliEnvironment({
		allow: params.agentProcessEnvAllow,
		block: params.agentProcessEnvBlock
	}));
	if (!isAuditedVersion(version)) throw containmentError(`Antigravity CLI ${version || "(unknown version)"} is older than ${AUDITED_AGY_VERSION.join(".")}. Update it with \`agy update\`, then retry.`);
	const root = path.join(params.stateDir, "acpx", "agy-contained");
	const geminiDir = path.join(root, "gemini");
	const cwd = path.join(root, "cwd");
	let building = rootBuilds.get(root);
	if (!building) {
		building = buildContainedRoot(root).finally(() => rootBuilds.delete(root));
		rootBuilds.set(root, building);
	}
	await building;
	const command = [
		...params.command,
		"--gemini-dir",
		geminiDir,
		"--include-default-customizations=false"
	];
	if (command.some((arg) => arg.startsWith(SKIP_PERMISSIONS_FLAG))) throw containmentError(`its launch must not pass ${SKIP_PERMISSIONS_FLAG}.`);
	return {
		command,
		cwd,
		geminiDir
	};
}
async function assertAgyDefaultMode(params) {
	const mode = readAcpSelectOption(params.status.details?.configOptions, "mode");
	if (mode?.currentValue === "default") return;
	const accepted = mode ? await params.runtime.setConfigOption({
		handle: params.handle,
		key: mode.id,
		value: "default",
		signal: params.signal,
		assertActive: params.assertActive
	}) : void 0;
	params.assertActive();
	const applied = readAcpSelectOption(accepted?.configOptions, "mode");
	if (applied?.currentValue !== "default") throw containmentError(`it stayed in permission mode "${applied?.currentValue ?? mode?.currentValue ?? "unknown"}" instead of "default".`);
}
export { assertAgyDefaultMode, buildAgyContainedToolGuidance, isNativeAgyLaunch, prepareAgyContainedLaunch, withAgyThrowawayGeminiDir };
