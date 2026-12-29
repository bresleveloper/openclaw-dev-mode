import { n as flattenCodexDynamicToolFunctions, r as isJsonObject } from "./protocol-CfYg6oj5.mjs";
import { A as resolveCodexAppServerVerifiedLocalHomeDir } from "./config-options-CSfl92rG.mjs";
import { j as retainSharedCodexAppServerClientByInstanceId } from "./auth-cache-key-DDcRuGmb.mjs";
import { n as buildCodexAppServerRuntimeFingerprint, t as buildCodexAppServerConnectionFingerprint } from "./plugin-app-cache-key-CRGoaL3R.mjs";
import { r as isMessageOnlyCodexSourceReply } from "./dynamic-tool-profile-k5DxrqHI.mjs";
import { X as isCodexAppServerLiveThreadProtected, dt as readCodexWorkspaceSessionMeta, ot as withCodexClientWorkspace } from "./shared-client-CNHnt82H.mjs";
import { f as unsubscribeCodexThreadBestEffort, n as CODEX_APP_SERVER_UNSUBSCRIBE_TIMEOUT_MS } from "./attempt-client-cleanup-Cp2L168t.mjs";
import { A as codexDynamicToolsFingerprint, v as attestCodexRestrictedToolSurfaceMcpServersDisabled } from "./thread-requests-BG1k4QRz.mjs";
import { normalizeLowercaseStringOrEmpty } from "openclaw/plugin-sdk/string-coerce-runtime";
import path from "node:path";
import { buildAgentWorkspaceInstructionSnapshot, buildBootstrapContextForFiles, embeddedAgentLog, prepareAgentWorkspaceContext } from "openclaw/plugin-sdk/agent-harness-runtime";
import { resolveAgentWorkspaceMemoryRouting, shouldIncludeAgentHarnessRuntimeContext } from "openclaw/plugin-sdk/agent-harness-attempt-runtime";
import { resolveBootstrapFilesForPreparation } from "openclaw/plugin-sdk/codex-mcp-projection";
// extensions/codex/src/app-server/attempt-workspace-context.ts
const CODEX_NATIVE_PROJECT_DOC_BASENAMES = /* @__PURE__ */ new Set(["agents.md"]);
const CODEX_MEMORY_CONTEXT_BASENAME = "memory.md";
const CODEX_MEMORY_TOOL_NAMES = /* @__PURE__ */ new Set(["memory_search", "memory_get"]);
const CODEX_BOOTSTRAP_CONTEXT_ORDER = /* @__PURE__ */ new Map([
	["soul.md", 10],
	["identity.md", 20],
	["user.md", 30],
	["bootstrap.md", 50],
	["memory.md", 60]
]);
async function prepareCodexWorkspaceDeveloperInstructions(params) {
	if (path.resolve(params.workspaceDir) === path.resolve(params.cwd)) return;
	const files = await resolveBootstrapFilesForPreparation(params);
	const contextFiles = buildBootstrapContextForFiles(files, {
		config: params.config,
		agentId: params.agentId
	});
	return buildAgentWorkspaceInstructionSnapshot(contextFiles, params.workspaceDir).instructions;
}
async function buildCodexWorkspaceBootstrapContext(params) {
	const availableToolNames = new Set(flattenCodexDynamicToolFunctions(params.tools).map((tool) => normalizeLowercaseStringOrEmpty(tool.name)));
	const inheritsAgentWorkspace = (params.executionWorkspace ?? params.resolvedWorkspace) !== params.resolvedWorkspace;
	const injectOpenClawContext = shouldIncludeAgentHarnessRuntimeContext(params.params);
	const restrictedProjectDocNeedsOpenClawCarrier = params.params.pluginHarnessToolPolicyRestricted === true && !params.params.disableTools && !isMessageOnlyCodexSourceReply(params.params) && params.params.bootstrapContextMode !== "lightweight";
	const includeAgentWorkspaceInstructions = injectOpenClawContext && !params.ringZeroActive && (inheritsAgentWorkspace || restrictedProjectDocNeedsOpenClawCarrier);
	try {
		const promptWorkspace = inheritsAgentWorkspace ? params.resolvedWorkspace : params.effectiveWorkspace;
		const { memoryToolNames, memoryToolRouted } = resolveAgentWorkspaceMemoryRouting({
			config: params.params.config,
			agentId: params.params.agentId ?? params.sessionAgentId,
			workspaceDir: promptWorkspace,
			toolNames: availableToolNames
		});
		const projectPath = (filePath) => remapCodexContextFilePath({
			filePath,
			sourceWorkspaceDir: params.resolvedWorkspace,
			targetWorkspaceDir: promptWorkspace
		});
		const prepared = await prepareAgentWorkspaceContext({
			scope: "full",
			workspaceDir: params.resolvedWorkspace,
			config: params.params.config,
			sessionKey: params.sessionKey,
			sessionId: params.params.sessionId,
			bootstrapUserProfileId: params.params.bootstrapUserProfileId,
			chatType: params.params.chatType,
			agentId: params.params.agentId ?? params.sessionAgentId,
			warn: (message) => embeddedAgentLog.warn(message),
			contextMode: params.params.bootstrapContextMode,
			runKind: params.params.bootstrapContextRunKind,
			memoryToolRouted,
			onMemoryPreparationError: (error) => embeddedAgentLog.warn("failed to prepare codex memory recall instructions", { error }),
			memoryTools: injectOpenClawContext ? {
				toolNames: [...availableToolNames, ...params.nativeFileTools],
				citationsMode: params.params.config?.memory?.citations,
				sandboxed: params.sandboxed
			} : void 0,
			projectPath,
			contextFileOrder: CODEX_BOOTSTRAP_CONTEXT_ORDER,
			promptMemoryWorkspaceDir: params.effectiveWorkspace
		});
		const { bootstrapFiles, contextFiles, promptContextFiles, memoryReferenceFiles, memoryToolRoutedBootstrapFiles, instructionSnapshot } = prepared;
		return {
			bootstrapFiles,
			contextFiles,
			promptContextFiles,
			projectPath,
			threadDeveloperInstructionFiles: includeAgentWorkspaceInstructions ? instructionSnapshot.files : [],
			personaFiles: injectOpenClawContext ? prepared.personaFiles : [],
			memoryReferenceFiles,
			memoryToolRoutedBootstrapFiles,
			memoryToolNames,
			memoryToolRouted,
			promptContext: renderCodexWorkspaceBootstrapPromptContext(promptContextFiles),
			threadDeveloperInstructions: includeAgentWorkspaceInstructions ? instructionSnapshot.instructions || params.agentWorkspaceDeveloperInstructions || "" : void 0,
			sessionProjectGuidance: injectOpenClawContext && availableToolNames.has("session_project") ? await params.params.prepareSessionProjectGuidance?.() : void 0,
			sharedPersonaInstructions: injectOpenClawContext ? prepared.sharedPersonaInstructions : void 0,
			personalPersonaInstructions: injectOpenClawContext ? prepared.personalPersonaInstructions : void 0,
			memoryInstructions: injectOpenClawContext ? renderCodexWorkspaceMemoryInstructions({
				files: memoryReferenceFiles,
				toolNames: memoryToolNames,
				memoryRecallInstructions: prepared.memoryRecallInstructions
			}) : void 0
		};
	} catch (error) {
		embeddedAgentLog.warn("failed to load codex workspace bootstrap instructions", { error });
		return {
			bootstrapFiles: [],
			contextFiles: [],
			threadDeveloperInstructions: includeAgentWorkspaceInstructions ? params.agentWorkspaceDeveloperInstructions : void 0
		};
	}
}
function renderCodexWorkspaceBootstrapPromptContext(contextFiles) {
	if (contextFiles.length === 0) return;
	return [
		"OpenClaw loaded these user-editable workspace files for the current turn. Codex loads project-local AGENTS.md natively. When execution uses another folder, OpenClaw supplies the agent workspace AGENTS.md as thread-level developer instructions. SOUL.md, IDENTITY.md, and USER.md are prepared separately from user input and are not repeated here.",
		"",
		"# Project Context",
		"",
		"The following project context files have been loaded:",
		"",
		...contextFiles.flatMap((file) => [
			`## ${file.path}`,
			"",
			file.content,
			""
		])
	].join("\n").trim();
}
function renderCodexWorkspaceMemoryInstructions(params) {
	const sections = [params.memoryRecallInstructions ? [params.memoryRecallInstructions, renderCodexMemoryToolSearchBridge(params.toolNames)].filter(isNonEmptyString).join("\n").trim() : void 0];
	if (params.files.length > 0) {
		const toolNames = params.toolNames.length ? params.toolNames : Array.from(CODEX_MEMORY_TOOL_NAMES);
		sections.push([
			"## OpenClaw Workspace Memory",
			"",
			`MEMORY.md exists in the active agent workspace as a memory file, not an instruction file. OpenClaw does not paste its contents into native Codex turns; use ${toolNames.join(" or ")} when durable memory is relevant and the tools are available.`,
			"",
			...params.files.map((file) => `- ${file.path}`)
		].join("\n").trim());
	}
	return sections.filter(isNonEmptyString).join("\n\n") || void 0;
}
function renderCodexMemoryToolSearchBridge(toolNames) {
	const memoryToolNames = toolNames.map(normalizeLowercaseStringOrEmpty).filter((name) => CODEX_MEMORY_TOOL_NAMES.has(name)).toSorted();
	if (memoryToolNames.length === 0) return;
	return `Codex may expose ${memoryToolNames.join(" and ")} as deferred tools. When the memory guidance above calls for memory recall, use an already-loaded memory tool directly. If the needed memory tool is deferred and not currently callable, use \`tool_search\` to load it, then call that memory tool.`;
}
function remapCodexContextFilePath(params) {
	const relativePath = path.relative(params.sourceWorkspaceDir, params.filePath);
	if (!relativePath || relativePath === ".." || relativePath.startsWith(`..${path.sep}`) || path.isAbsolute(relativePath) || params.sourceWorkspaceDir === params.targetWorkspaceDir) return params.filePath;
	const targetUsesPosixSeparators = params.targetWorkspaceDir.includes("/") && !params.targetWorkspaceDir.includes("\\");
	const normalizedRelativePath = targetUsesPosixSeparators ? relativePath.replaceAll("\\", "/") : relativePath.replaceAll("/", "\\");
	return targetUsesPosixSeparators ? path.posix.join(params.targetWorkspaceDir, normalizedRelativePath) : path.win32.join(params.targetWorkspaceDir, normalizedRelativePath);
}
function normalizeCodexContextFilePath(filePath) {
	return filePath.trim().replaceAll("\\", "/").toLowerCase();
}
function getCodexContextFileDisplayBasename(filePath) {
	return filePath.trim().replaceAll("\\", "/").split("/").pop()?.trim() ?? "";
}
function getCodexContextFileBasename(filePath) {
	return normalizeCodexContextFilePath(filePath).split("/").pop() ?? "";
}
function isNonEmptyString(value) {
	return Boolean(value);
}
// extensions/codex/src/app-server/native-tool-catalog.ts
function hasCodexNativeToolCatalog(binding) {
	return binding?.connectionScope === "supervision" && !binding.pendingSupervisionBranch;
}
function hasProtectedManagedCatalog(binding, client) {
	return binding.connectionScope !== "supervision" && !binding.pendingSupervisionBranch && binding.clientId === client.getInstanceId() && isCodexAppServerLiveThreadProtected(client, binding.threadId);
}
async function loadCodexAttemptNativeToolCatalog(params) {
	const { binding } = params;
	if (!binding) return;
	params.signal.throwIfAborted();
	params.assertCurrent();
	if (hasCodexNativeToolCatalog(binding)) {
		const client = await params.acquireClient();
		try {
			return await loadCodexNativeToolCatalog({
				...params,
				binding,
				client
			});
		} finally {
			await params.releaseClient(client);
		}
	}
	if (binding.restrictedThreadConfigFingerprint || params.ephemeral || params.appServer.start.transport !== "stdio" && params.appServer.start.transport !== "unix" || params.appServer.remoteWorkspaceRoot) return;
	const retained = await retainSharedCodexAppServerClientByInstanceId(binding.clientId, {
		signal: params.signal,
		waitForExit: false
	});
	try {
		params.signal.throwIfAborted();
		params.assertCurrent();
		if (!retained || !hasProtectedManagedCatalog(binding, retained.client)) return;
		return await loadCodexNativeToolCatalog({
			...params,
			binding,
			client: retained.client
		});
	} finally {
		await retained?.release();
	}
}
function parseCodexNativeToolCatalog(metadata, threadId, fingerprint) {
	const fail = () => /* @__PURE__ */ new Error("The saved Codex native tool catalog is missing, corrupt, or changed; the thread is preserved. Reconnect and inspect its native metadata before retrying.");
	if (!isJsonObject(metadata) || metadata.id !== threadId) throw fail();
	const catalog = metadata.dynamic_tools ?? [];
	if (!Array.isArray(catalog) || Buffer.byteLength(JSON.stringify(catalog)) > 1048576) throw fail();
	const names = /* @__PURE__ */ new Set();
	const namespaces = /* @__PURE__ */ new Set();
	const validName = (name) => typeof name === "string" && /^[a-zA-Z0-9_-]{1,128}$/u.test(name);
	const readFunction = (value) => {
		if (!isJsonObject(value) || value.type !== "function" || !validName(value.name) || typeof value.description !== "string" || !isJsonObject(value.inputSchema) || value.deferLoading !== void 0 && typeof value.deferLoading !== "boolean" || Object.keys(value).some((key) => key === "outputSchema" ? value.outputSchema !== null : ![
			"type",
			"name",
			"description",
			"inputSchema",
			"deferLoading"
		].includes(key)) || names.has(value.name) || names.size >= 2e3) throw fail();
		names.add(value.name);
		return {
			type: "function",
			name: value.name,
			description: value.description,
			inputSchema: value.inputSchema,
			...value.deferLoading === true ? { deferLoading: true } : {}
		};
	};
	const tools = catalog.map((value) => {
		if (!isJsonObject(value) || value.type !== "namespace") return readFunction(value);
		if (!validName(value.name) || namespaces.has(value.name) || typeof value.description !== "string" || !Array.isArray(value.tools) || !value.tools.length || Object.keys(value).some((key) => ![
			"type",
			"name",
			"description",
			"tools"
		].includes(key))) throw fail();
		namespaces.add(value.name);
		return {
			type: "namespace",
			name: value.name,
			description: value.description,
			tools: value.tools.map(readFunction)
		};
	});
	if (fingerprint !== void 0 && codexDynamicToolsFingerprint(tools) !== fingerprint) throw fail();
	return tools;
}
async function loadCodexNativeToolCatalog(params) {
	const { binding, client, appServer, agentDir, assertCurrent } = params;
	assertCurrent();
	const runtimeIdentity = client.getRuntimeIdentity();
	const home = resolveCodexAppServerVerifiedLocalHomeDir(appServer, agentDir, runtimeIdentity?.codexHome);
	const runtimeFingerprint = binding.connectionScope === "supervision" ? buildCodexAppServerConnectionFingerprint(appServer, agentDir) : buildCodexAppServerRuntimeFingerprint({
		appServer,
		appServerVersion: client.getServerVersion(),
		runtimeIdentity
	});
	if (!hasCodexNativeToolCatalog(binding) && !hasProtectedManagedCatalog(binding, client) || !binding.dynamicToolsFingerprint || !home || binding.appServerRuntimeFingerprint !== runtimeFingerprint) throw new Error("Saved Codex declarations require the original verified local binding and selected native connection; the thread is preserved.");
	const metadata = await withCodexClientWorkspace(client, (state, maxCachedSessions) => readCodexWorkspaceSessionMeta(client, state, path.join(home, "sessions"), binding.rolloutPath, binding.threadId, maxCachedSessions));
	const consume = () => {
		assertCurrent();
		return parseCodexNativeToolCatalog(metadata, binding.threadId, binding.dynamicToolsFingerprint);
	};
	return params.authority ? await params.authority.withCurrent(consume) : consume();
}
// extensions/codex/src/app-server/plugin-thread-attestation.ts
async function attestCodexThreadToolSurface(params) {
	if (params.appIds.length === 0 && !params.restrictedToolSurface) {
		params.signal?.throwIfAborted();
		params.assertCurrent();
		return;
	}
	if (params.withCurrent) await params.withCurrent(params.assertCurrent);
	else params.assertCurrent();
	if (params.appIds.length > 0) {
		await params.lifecycleTiming.measure("plugin-app-attestation", () => checkCodexThreadAppAvailability(params));
		if (params.withCurrent) await params.withCurrent(params.assertCurrent);
		else params.assertCurrent();
	}
	if (params.restrictedToolSurface) {
		await params.lifecycleTiming.measure("restricted-tool-surface-mcp-attestation", () => attestCodexRestrictedToolSurfaceMcpServersDisabled(params.client, params.threadId, params.threadConfig, params.signal, params.appIds.length > 0 ? ["codex_apps"] : []));
		if (params.withCurrent) await params.withCurrent(params.assertCurrent);
		else params.assertCurrent();
	}
}
var CodexPluginThreadAppAttestationError = class extends Error {
	constructor(message, options) {
		super(message, options);
		this.name = "CodexPluginThreadAppAttestationError";
	}
};
async function checkCodexThreadAppAvailability(params) {
	const appIds = Array.from(new Set(params.appIds.filter(Boolean))).toSorted();
	if (appIds.length === 0) return;
	let response;
	try {
		response = await params.client.request("app/installed", {
			threadId: params.threadId,
			forceRefresh: false
		}, {
			signal: params.signal,
			withCurrent: params.withCurrent
		});
	} catch (error) {
		params.signal?.throwIfAborted();
		throw new CodexPluginThreadAppAttestationError(`Codex could not confirm admitted apps for thread ${params.threadId}`, { cause: error });
	}
	params.signal?.throwIfAborted();
	const installedById = new Map(response.apps.map((app) => [app.id, app]));
	const failures = appIds.flatMap((appId) => {
		const app = installedById.get(appId);
		if (!app) return [`${appId}:missing`];
		if (!app.enabled) return [`${appId}:disabled`];
		return app.callable ? [] : [`${appId}:not-callable`];
	});
	if (failures.length > 0) embeddedAgentLog.warn("codex apps unavailable; continuing with remaining tools", {
		threadId: params.threadId,
		failures
	});
}
async function discardUnattestedCodexPluginThread(params) {
	const { ephemeral } = params;
	if (!ephemeral) try {
		await params.client.request("thread/delete", { threadId: params.threadId }, { timeoutMs: CODEX_APP_SERVER_UNSUBSCRIBE_TIMEOUT_MS });
		return true;
	} catch (error) {
		embeddedAgentLog.debug("codex plugin app attestation thread deletion failed", {
			threadId: params.threadId,
			error
		});
	}
	const unsubscribed = await unsubscribeCodexThreadBestEffort(params.client, {
		threadId: params.threadId,
		timeoutMs: CODEX_APP_SERVER_UNSUBSCRIBE_TIMEOUT_MS
	});
	return ephemeral && unsubscribed;
}
export { loadCodexAttemptNativeToolCatalog as a, CODEX_MEMORY_CONTEXT_BASENAME as c, getCodexContextFileBasename as d, getCodexContextFileDisplayBasename as f, prepareCodexWorkspaceDeveloperInstructions as h, hasCodexNativeToolCatalog as i, CODEX_NATIVE_PROJECT_DOC_BASENAMES as l, normalizeCodexContextFilePath as m, checkCodexThreadAppAvailability as n, loadCodexNativeToolCatalog as o, isNonEmptyString as p, discardUnattestedCodexPluginThread as r, parseCodexNativeToolCatalog as s, attestCodexThreadToolSurface as t, buildCodexWorkspaceBootstrapContext as u };
