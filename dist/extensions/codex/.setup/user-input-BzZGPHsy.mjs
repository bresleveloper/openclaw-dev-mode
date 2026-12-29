import { CODEX_NATIVE_TOOL_REQUIREMENTS } from "../native-tool-policy.js";
import { d as isCodexRemoteExecPlacementSandbox, u as isCodexPairedNodeRemoteExecPlacementSandbox } from "./config-parsing-B0KqTiom.mjs";
import { g as failedToolResult } from "./client-DUX-12q9.mjs";
import { n as flattenCodexDynamicToolFunctions, r as isJsonObject, t as CODEX_OPENCLAW_DIRECT_DYNAMIC_TOOL_NAMESPACE } from "./protocol-CfYg6oj5.mjs";
import { r as invalidInlineImageText } from "./session-history-read-CF6pOiuC.mjs";
import "./config-xpbfYeW4.mjs";
import { a as resolveCodexNodeExecToolOverrides, r as prepareCodexNativeExecutionPolicyForRun } from "./native-execution-policy-C3_Wlmba.mjs";
import { a as normalizeCodexDynamicToolName, i as isSystemAgentOnlyCodexDynamicToolAllowlist, n as isForcedPrivateQaCodexRuntime, t as codexDynamicToolExclusions } from "./dynamic-tool-profile-k5DxrqHI.mjs";
import { a as isCodexResponsesOAuthRun } from "./responses-oauth-nlc8-s5x.mjs";
import { b as resolveCodexWebSearchPlan } from "./thread-requests-BG1k4QRz.mjs";
import { C as placeDisabledNativeShellToolsInDirectNamespace, S as isCodexDynamicToolExcluded, b as createNodeExecAliasDynamicTool, v as createGatewayExecProjection, x as createSandboxShellProjection, y as createGatewayProcessProjection } from "./native-model-input-tools-Cg6Doozf.mjs";
import { asOptionalRecord, isRecord, readStringField } from "openclaw/plugin-sdk/string-coerce-runtime";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { validateJsonSchemaValue } from "openclaw/plugin-sdk/json-schema-runtime";
import { DEFAULT_MAX_LIVE_TOOL_RESULT_CHARS, resolveToolResultBudget, toolResultFitsBudget } from "openclaw/plugin-sdk/text-utility-runtime";
import fs from "node:fs/promises";
import { createStageTimingTracker, formatStageTimings } from "openclaw/plugin-sdk/time-runtime";
import { sanitizeInlineImageDataUrl } from "openclaw/plugin-sdk/inline-image-data-url-runtime";
import { AgentHarnessPreflightError, buildAgentHookContextChannelFields, buildEmbeddedAttemptToolRunContext, embeddedAgentLog, filterProviderNormalizableTools, finalizeAgentToolAvailability, getPluginToolMeta, isHostScopedAgentToolActive, isSubagentSessionKey, isToolResultError, normalizeAgentRuntimeTools, projectRuntimeToolInputSchema, resolveAttemptSpawnWorkspaceDir, supportsModelTools, toolPolicy } from "openclaw/plugin-sdk/agent-harness-runtime";
import { applyEmbeddedToolGrant, applyGatewayToolPolicy, readToolExecutionRefusal } from "openclaw/plugin-sdk/agent-harness-tool-runtime";
import { resolveAgentDir } from "openclaw/plugin-sdk/agent-runtime";
import { isToolAllowed } from "openclaw/plugin-sdk/sandbox";
import { resolveCodexScheduledToolProjectionFactory, runWithCronCreatorAuthorityCapabilityResolver } from "openclaw/plugin-sdk/codex-mcp-projection";
import { normalizeOpenAIStrictCompatSchema } from "openclaw/plugin-sdk/provider-tools";
import { getRuntimeConfigSnapshot } from "openclaw/plugin-sdk/runtime-config-snapshot";
import { normalizeWindowsPathForComparison } from "@openclaw/fs-safe/path";
// extensions/codex/src/app-server/dynamic-tool-catalog.ts
const CODEX_OPENCLAW_DYNAMIC_TOOL_NAMESPACE = "openclaw";
const CODEX_DYNAMIC_TOOL_NAME_MAX_CHARS = 128;
const CODEX_DYNAMIC_TOOL_NAME_PATTERN = /^[a-zA-Z0-9_-]+$/u;
const ALWAYS_DIRECT_DYNAMIC_TOOL_NAMES = /* @__PURE__ */ new Set([
	"agents_list",
	"agents_wait",
	"ask_user",
	"progress_card",
	"get_goal",
	"create_goal",
	"update_goal",
	"sessions_spawn",
	"sessions_yield"
]);
function createCodexDynamicToolSpecs(params) {
	const directToolNames = /* @__PURE__ */ new Set([...ALWAYS_DIRECT_DYNAMIC_TOOL_NAMES, ...params.directToolNames ?? []]);
	const specs = [];
	const namespaceTools = [];
	const directOnlyNamespaceTools = [];
	const entries = params.loading === "direct" ? params.entries : params.entries.toSorted((left, right) => left.name.localeCompare(right.name));
	for (const entry of entries) {
		const functionSpec = {
			type: "function",
			name: entry.name,
			description: entry.description,
			inputSchema: entry.inputSchema
		};
		if (entry.name === "openclaw" && directToolNames.has(entry.name)) {
			specs.push(functionSpec);
			continue;
		}
		if (entry.tool.catalogMode === "direct-only" && !params.functionToolsOnly) {
			directOnlyNamespaceTools.push(functionSpec);
			continue;
		}
		if (params.loading === "direct" || directToolNames.has(entry.name)) {
			specs.push(functionSpec);
			continue;
		}
		namespaceTools.push({
			...functionSpec,
			deferLoading: true
		});
	}
	for (const [name, tools] of [[CODEX_OPENCLAW_DYNAMIC_TOOL_NAMESPACE, namespaceTools], [CODEX_OPENCLAW_DIRECT_DYNAMIC_TOOL_NAMESPACE, directOnlyNamespaceTools]]) if (tools.length > 0) specs.push({
		type: "namespace",
		name,
		description: "",
		tools
	});
	return specs;
}
function projectCodexDynamicTools(tools, gatewayPolicy) {
	const projectedTools = [];
	const quarantinedTools = [];
	const hasGatewayPolicy = Boolean(gatewayPolicy && (gatewayPolicy.config?.tools?.gatewayPolicy || getRuntimeConfigSnapshot()?.tools?.gatewayPolicy));
	for (const [toolIndex, candidate] of tools.entries()) {
		const descriptor = readCodexDynamicToolDescriptor(candidate, toolIndex, hasGatewayPolicy);
		if ("diagnostic" in descriptor) {
			quarantinedTools.push(descriptor.diagnostic);
			continue;
		}
		const tool = gatewayPolicy ? applyGatewayToolPolicy([candidate], gatewayPolicy.config)[0] : candidate;
		if (!tool) continue;
		const parameters = tool === candidate ? descriptor.parameters : tool.parameters;
		const normalizedParameters = normalizeOpenAIStrictCompatSchema(parameters);
		const projection = projectRuntimeToolInputSchema(normalizedParameters ?? parameters, `${descriptor.name}.inputSchema`);
		if (projection.violations.length > 0) {
			quarantinedTools.push({
				tool: descriptor.name,
				violations: projection.violations
			});
			continue;
		}
		if (!isRecord(projection.schema)) {
			quarantinedTools.push({
				tool: descriptor.name,
				violations: [`${descriptor.name}.inputSchema must be a JSON object schema`]
			});
			continue;
		}
		projectedTools.push({
			tool,
			name: descriptor.name,
			description: descriptor.description,
			inputSchema: projection.schema
		});
	}
	return {
		tools: projectedTools,
		quarantinedTools
	};
}
function readCodexDynamicToolDescriptor(tool, toolIndex, hasGatewayPolicy) {
	const fallbackName = `tool[${toolIndex}]`;
	const invalid = (name, violation) => ({ diagnostic: {
		tool: name,
		violations: [`${name}.${violation}`]
	} });
	let name;
	try {
		const rawName = tool.name;
		if (typeof rawName !== "string" || !rawName) return invalid(fallbackName, "name must be a non-empty string");
		const trimmedName = rawName.trim();
		let nameViolation;
		if (!trimmedName) nameViolation = "name must not be empty";
		else if (trimmedName !== rawName) nameViolation = "name must not have leading or trailing whitespace";
		else if (!CODEX_DYNAMIC_TOOL_NAME_PATTERN.test(rawName)) nameViolation = "name must match ^[a-zA-Z0-9_-]+$";
		else if (rawName.length > CODEX_DYNAMIC_TOOL_NAME_MAX_CHARS) nameViolation = `name must be at most ${CODEX_DYNAMIC_TOOL_NAME_MAX_CHARS} characters`;
		else if (rawName === "mcp" || rawName.startsWith("mcp__")) nameViolation = "name is reserved by Codex app-server";
		if (nameViolation) return invalid(rawName, nameViolation);
		name = rawName;
	} catch {
		return invalid(fallbackName, "name is unreadable");
	}
	let description;
	try {
		description = typeof tool.description === "string" ? tool.description : "";
	} catch {
		return invalid(name, "description is unreadable");
	}
	let parameters;
	try {
		parameters = tool.parameters;
	} catch {
		return invalid(name, "inputSchema is unreadable");
	}
	if (hasGatewayPolicy) try {
		Object.assign({}, tool);
		if ("execute" in tool) tool.execute;
	} catch {
		return invalid(name, "metadata is unreadable");
	}
	return {
		name,
		description,
		parameters
	};
}
const MAX_CODEX_DYNAMIC_TOOL_VALIDATION_ERRORS = 4;
const MAX_CODEX_DYNAMIC_TOOL_VALIDATION_ERROR_CHARS = 160;
const CODEX_DYNAMIC_TOOL_VALIDATION_TRUNCATED_SUFFIX = " [detail truncated]";
function assertCodexDynamicToolInputMatchesSchema(params) {
	const validation = validateJsonSchemaValue({
		schema: params.schema,
		cacheKey: `codex-dynamic-tool-input:${params.toolName}:${JSON.stringify(params.schema)}`,
		value: params.value
	});
	if (validation.ok) return;
	const visibleErrors = validation.errors.slice(0, MAX_CODEX_DYNAMIC_TOOL_VALIDATION_ERRORS);
	const details = visibleErrors.map((error) => {
		if (error.text.length <= MAX_CODEX_DYNAMIC_TOOL_VALIDATION_ERROR_CHARS) return error.text;
		return `${error.text.slice(0, 141)}${CODEX_DYNAMIC_TOOL_VALIDATION_TRUNCATED_SUFFIX}`;
	}).join("; ");
	const omitted = validation.errors.length - visibleErrors.length;
	const omittedSuffix = omitted > 0 ? `; ${omitted} more violation(s) omitted` : "";
	throw new Error(`Invalid arguments for tool "${params.toolName}": ${details}${omittedSuffix}.`);
}
function omitUndeclaredTimeoutArguments(entry, value) {
	const { additionalProperties, properties } = entry.inputSchema;
	if (!isJsonObject(value) || additionalProperties !== false || getPluginToolMeta(entry.tool)?.mcp?.operation === "tool") return value;
	let kept = value;
	for (const key of ["timeoutMs", "timeoutSeconds"]) if (Object.hasOwn(kept, key) && !(isRecord(properties) && Object.hasOwn(properties, key))) {
		const { [key]: _consumed, ...rest } = kept;
		kept = rest;
	}
	return kept;
}
function dedupeQuarantinedDynamicTools(tools) {
	const byName = /* @__PURE__ */ new Map();
	for (const { tool, violations } of tools) byName.set(tool, {
		tool,
		violations
	});
	return [...byName.values()];
}
// extensions/codex/src/app-server/dynamic-tool-availability.ts
function isCodexDynamicToolCallable(tool) {
	return readToolExecutionRefusal(tool.execute)?.pureGate !== true;
}
function finalizeCodexToolAvailability(entries, acceptedSpecs) {
	const accepted = acceptedSpecs ? new Map(flattenCodexDynamicToolFunctions(acceptedSpecs).map((spec) => [spec.name, spec])) : void 0;
	let candidates = entries;
	const preparedNames = /* @__PURE__ */ new Set();
	const quarantinedTools = [];
	for (;;) {
		const snapshots = candidates.map((entry) => ({
			entry,
			parameters: entry.tool.parameters,
			description: entry.tool.description
		}));
		finalizeAgentToolAvailability(candidates.map((entry) => entry.tool), { onPrepared: (tool) => preparedNames.add(tool.name) });
		const tools = [];
		for (const { entry, parameters, description } of snapshots) {
			if (!preparedNames.has(entry.name) && entry.tool.parameters === parameters && entry.tool.description === description) {
				tools.push(entry);
				continue;
			}
			const projected = projectCodexDynamicTools([entry.tool]);
			tools.push(...projected.tools);
			quarantinedTools.push(...projected.quarantinedTools);
		}
		if (!accepted) return {
			tools,
			quarantinedTools,
			preparedNames
		};
		const matching = tools.filter((entry) => {
			const declaration = accepted.get(entry.name);
			return declaration?.description === entry.description && isDeepStrictEqual(declaration.inputSchema, entry.inputSchema);
		});
		if (matching.length === candidates.length || matching.length === 0) return {
			tools: matching,
			quarantinedTools,
			preparedNames
		};
		candidates = matching;
	}
}
// extensions/codex/src/app-server/dynamic-tool-construction-plan.ts
function createCodexHostToolSurface(params, options, bindingOptions, resolveCronCreatorToolAuthority) {
	const construct = () => {
		const createToolSurfaceAsync = params.hostCapabilities.createToolSurfaceAsync;
		if (!createToolSurfaceAsync) throw new Error("Codex tool construction requires a current host capability");
		return createToolSurfaceAsync(options, bindingOptions);
	};
	return resolveCronCreatorToolAuthority ? runWithCronCreatorAuthorityCapabilityResolver({
		capability: params.cronCreatorAuthorityCapability,
		runId: params.runId,
		resolve: resolveCronCreatorToolAuthority,
		run: construct
	}) : construct();
}
function resolveCodexToolConstructionPlan(sandbox, nativeToolSurfaceEnabled, requireWorkspaceOnly) {
	const nodeExecution = isCodexPairedNodeRemoteExecPlacementSandbox(sandbox) && sandbox?.backendId === "node";
	if (!nodeExecution && !requireWorkspaceOnly) return;
	if (nodeExecution && !nativeToolSurfaceEnabled) throw new Error("Codex node execution requires its native exec-server tool surface; adjust the session tool policy and start a fresh attempt.");
	return {
		includeBaseCodingTools: !nodeExecution,
		includeShellTools: false,
		includeChannelTools: true,
		includeOpenClawTools: true,
		includePluginTools: true
	};
}
// extensions/codex/src/app-server/filter-dynamic-tools.ts
function filterCodexDynamicTools(tools, ...[config, options]) {
	const nativeExcluded = codexDynamicToolExclusions({}, options);
	const excluded = new Set(config.codexDynamicToolsExclude?.map(normalizeCodexDynamicToolName));
	return tools.flatMap((tool) => toolPolicy.filterToolOperations([tool], (name) => {
		const normalized = normalizeCodexDynamicToolName(name);
		return !excluded.has(normalized) && (tool.catalogMode === "direct-only" || !nativeExcluded.has(normalized));
	}));
}
// extensions/codex/src/app-server/remote-workspace-path.ts
function instructionPathKey(value) {
	if (!/^(?:[a-z]:[\\/]|[\\/]{2})/iu.test(value)) return path.posix.normalize(value);
	return normalizeWindowsPathForComparison(value.replace(/^([\\/]{2})\.(?=[\\/](?:[a-z]:|UNC)[\\/])/iu, "$1?"));
}
function mapCodexAppServerRemoteWorkspacePath(params) {
	if (!params.remoteWorkspaceRoot) return params.value;
	const localRoot = normalizeWorkspaceMatchPath(params.localWorkspaceRoot);
	const remoteRoot = normalizeWorkspaceMatchPath(params.remoteWorkspaceRoot);
	const normalizedValue = normalizeWorkspaceMatchPath(params.value);
	if (!localRoot || !remoteRoot) throw new Error("Codex remoteWorkspaceRoot requires non-empty workspace roots.");
	if (normalizedValue === localRoot) return remoteRoot;
	const prefix = localRoot.endsWith("/") ? localRoot : `${localRoot}/`;
	if (!normalizedValue.startsWith(prefix)) throw new Error(`Codex remoteWorkspaceRoot is configured but cwd ${params.value} is outside OpenClaw workspace root ${params.localWorkspaceRoot}; refusing to send a gateway-local cwd to the remote Codex app-server.`);
	const suffix = normalizedValue.slice(prefix.length);
	return `${remoteRoot}${remoteRoot.endsWith("/") ? "" : "/"}${suffix}`;
}
function mapCodexAppServerLocalWorkspacePath(params) {
	if (!params.remoteWorkspaceRoot) return params.value;
	const localRoot = normalizeWorkspaceMatchPath(params.localWorkspaceRoot);
	const remoteRoot = normalizeWorkspaceMatchPath(params.remoteWorkspaceRoot);
	if (!localRoot || !remoteRoot) throw new Error("Codex remoteWorkspaceRoot requires non-empty workspace roots.");
	const normalizedValue = normalizeWorkspaceMatchPath(params.value);
	if (!normalizedValue || isCodexPassThroughMediaSource(normalizedValue)) return params.value;
	const usesWindowsPaths = /^[a-z]:\//iu.test(remoteRoot) || remoteRoot.startsWith("//");
	const matchValue = usesWindowsPaths ? normalizedValue.toLowerCase() : normalizedValue;
	const matchRoot = usesWindowsPaths ? remoteRoot.toLowerCase() : remoteRoot;
	if (matchValue === matchRoot) return params.localWorkspaceRoot;
	const prefix = matchRoot.endsWith("/") ? matchRoot : `${matchRoot}/`;
	const isRemoteWorkspacePath = matchValue.startsWith(prefix);
	if (!isRemoteWorkspacePath && isAbsoluteWorkspacePath(normalizedValue)) throw new Error(`Codex remote workspace artifact ${params.value} is outside ${params.remoteWorkspaceRoot}.`);
	const suffixSegments = (isRemoteWorkspacePath ? normalizedValue.slice(prefix.length) : normalizedValue).split("/");
	if (suffixSegments.includes("..")) throw new Error(`Codex remote workspace artifact ${params.value} must stay inside ${params.remoteWorkspaceRoot}.`);
	return path.join(params.localWorkspaceRoot, ...suffixSegments.filter((segment) => segment !== "."));
}
function normalizeWorkspaceMatchPath(value) {
	const normalized = value.replace(/\\/gu, "/");
	if (/^[a-z]:\/$/iu.test(normalized)) return normalized;
	return normalized.length > 1 ? normalized.replace(/[\\/]+$/u, "") : normalized;
}
function isCodexPassThroughMediaSource(value) {
	return /^(?:https?|mxc|buffer|media):\/\//iu.test(value) || /^data:/iu.test(value);
}
function isAbsoluteWorkspacePath(value) {
	return value.startsWith("/") || /^[a-z][a-z0-9+.-]*:/iu.test(value);
}
// extensions/codex/src/app-server/vision-tools.ts
function filterCodexVisionTools(tools, params) {
	return !params.modelHasVision || !params.nativeImageInspectionEnabled ? tools : tools.filter((tool) => tool.name !== "view_image");
}
// extensions/codex/src/app-server/dynamic-tool-build.ts
const CODEX_MEMORY_FLUSH_DYNAMIC_TOOL_ALLOW = /* @__PURE__ */ new Set(["read", "write"]);
function resolveCodexMessageToolProvider(params) {
	return params.messageChannel ?? params.messageProvider;
}
function resolveCodexAppServerHookChannelId(params, sandboxSessionKey) {
	return buildAgentHookContextChannelFields({
		sessionKey: sandboxSessionKey,
		messageChannel: params.messageChannel,
		messageProvider: params.messageProvider,
		currentChannelId: params.currentChannelId,
		messageTo: params.messageTo
	}).channelId;
}
const CODEX_DYNAMIC_TOOL_BUILD_WARN_TOTAL_MS = 1e3;
const CODEX_DYNAMIC_TOOL_BUILD_WARN_STAGE_MS = 500;
function shouldWarnCodexDynamicToolBuildStageSummary(summary, profilerEnabled = false) {
	const totalWarnMs = profilerEnabled ? CODEX_DYNAMIC_TOOL_BUILD_WARN_TOTAL_MS : 1e4;
	const stageWarnMs = profilerEnabled ? CODEX_DYNAMIC_TOOL_BUILD_WARN_STAGE_MS : 5e3;
	return summary.totalMs >= totalWarnMs || summary.stages.some((stage) => stage.durationMs >= stageWarnMs);
}
async function buildDynamicTools(input) {
	const { params } = input;
	const messagePolicyParams = input.ignoreDisableMessageTool ? {
		...params,
		disableMessageTool: false
	} : params;
	const toolRunContext = buildEmbeddedAttemptToolRunContext({
		...params,
		forceMessageTool: shouldForceMessageTool(messagePolicyParams)
	});
	if (params.disableTools) {
		input.onWebSearchPolicyResolved?.(false);
		return [];
	}
	if (!supportsModelTools(params.model)) {
		input.onPersistentWebSearchPolicyResolved?.(false);
		input.onWebSearchPolicyResolved?.(false);
		return [];
	}
	const toolBuildStages = createStageTimingTracker();
	const modelHasVision = params.model.input?.includes("image") ?? false;
	const agentDir = params.agentDir ?? resolveAgentDir(params.config ?? {}, input.sessionAgentId);
	const preparedExecution = input.nativeExecutionPolicy ?? await prepareCodexNativeExecutionPolicyForRun(params, {
		agentId: input.policyAgentId,
		runtimeSessionKey: input.sandboxSessionKey,
		sandbox: input.sandbox
	});
	try {
		const nativeExecutionPolicy = preparedExecution.policy;
		const hostedWebSearchSurfaceEnabled = input.hostedWebSearchSurfaceEnabled ?? (input.nativeToolSurfaceEnabled !== false || isCodexResponsesOAuthRun(params));
		const webSearchPlan = resolveCodexWebSearchPlan({
			config: params.config,
			disableTools: params.disableTools,
			nativeToolSurfaceEnabled: hostedWebSearchSurfaceEnabled,
			nativeProviderWebSearchSupport: input.nativeProviderWebSearchSupport
		});
		const messageToolProvider = resolveCodexMessageToolProvider(params);
		const webFetchHostnameAllowlistRef = {};
		const toolConstructionPlan = resolveCodexToolConstructionPlan(input.sandbox, input.nativeToolSurfaceEnabled, params.requireWorkspaceOnly);
		const options = {
			agentId: input.sessionAgentId,
			policyAgentId: input.policyAgentId,
			...toolRunContext,
			runtimeToolAllowlist: params.exactToolGrant?.allow ?? toolRunContext.runtimeToolAllowlist,
			getCurrentUserMessages: () => {
				const opener = !params.skipPreparedUserTurnMessage && params.userTurnTranscriptRecorder?.getPersistedMessage?.();
				return [...opener ? [opener] : [], ...input.getConsumedUserMessages?.() ?? []];
			},
			exec: {
				...params.execOverrides,
				...input.sessionPermissionPolicy ? { mode: input.sessionPermissionPolicy.execMode } : {},
				...resolveCodexNodeExecToolOverrides(nativeExecutionPolicy),
				config: params.config,
				elevated: params.bashElevated
			},
			sessionPermissionPolicy: input.sessionPermissionPolicy ? {
				mode: input.sessionPermissionPolicy.mode,
				root: input.sessionPermissionPolicy.root
			} : void 0,
			sandbox: input.sandbox,
			requireWorkspaceOnly: params.requireWorkspaceOnly,
			...toolConstructionPlan ? { toolConstructionPlan } : {},
			messageProvider: messageToolProvider,
			toolPolicyMessageProvider: params.messageProvider ?? params.messageChannel,
			...params.onToolResult ? { questionPrompt: {
				send: params.onToolResult,
				messageChannel: messageToolProvider
			} } : {},
			inputProvenance: params.inputProvenance,
			trustedInternalHandoff: params.trustedInternalHandoff,
			allowGatewaySubagentBinding: params.allowGatewaySubagentBinding || isForcedPrivateQaCodexRuntime(),
			sessionKey: input.sandboxSessionKey,
			runSessionKey: params.sessionKey && params.sessionKey !== input.sandboxSessionKey ? params.sessionKey : void 0,
			sessionId: params.sessionId,
			runId: params.runId,
			memoryAudience: params.memoryAudience,
			agentDir,
			preparedModelRuntime: params.preparedModelRuntime,
			cwd: input.effectiveCwd ?? input.effectiveWorkspace,
			workspaceDir: input.effectiveWorkspace,
			spawnWorkspaceDir: input.effectiveCwd && input.effectiveCwd !== input.effectiveWorkspace ? input.resolvedWorkspace : resolveAttemptSpawnWorkspaceDir({
				sandbox: input.sandbox,
				resolvedWorkspace: input.resolvedWorkspace
			}),
			config: params.config,
			skillsSnapshot: params.skillsSnapshot,
			...params.skillLibraryAuthoring ? { skillLibraryAuthoring: params.skillLibraryAuthoring } : {},
			authProfileStore: params.toolAuthProfileStore ?? params.authProfileStore,
			abortSignal: input.runAbortController.signal,
			emitBeforeToolCallDiagnostics: false,
			modelProvider: params.model.provider,
			modelId: params.modelId,
			modelCompat: params.model.compat,
			modelApi: params.model.api,
			modelContextWindowTokens: params.contextTokenBudget ?? params.model.contextWindow,
			getToolResultMaxBytes: input.getToolResultMaxBytes,
			delegationCapability: params.delegationCapability,
			suppressManagedWebSearch: false,
			webFetchHostnameAllowlistRef,
			hookChannelId: resolveCodexAppServerHookChannelId(params, input.sandboxSessionKey),
			modelHasVision,
			computerContextEpoch: input.computerContextEpoch,
			oneShotCliRun: params.oneShotCliRun,
			registerRunCleanup: input.registerRunCleanup,
			requireExplicitMessageTarget: params.requireExplicitMessageTarget ?? isSubagentSessionKey(params.sessionKey),
			disableMessageTool: input.ignoreDisableMessageTool ? false : params.disableMessageTool,
			forceMessageTool: shouldForceMessageTool(messagePolicyParams),
			onYield: (message, acknowledgment) => {
				input.onYieldDetected(message, acknowledgment);
				input.onCodexAppServerEvent?.({
					stream: "codex_app_server.tool",
					data: {
						name: "sessions_yield",
						message
					}
				});
			},
			claimYieldCompletion: input.claimYieldCompletion,
			recordToolPrepStage: (name) => {
				toolBuildStages.mark(name);
			},
			onToolOutcome: params.onToolOutcome,
			isTurnTainted: params.isTurnTainted,
			allocateToolOutcomeOrdinal: params.allocateToolOutcomeOrdinal,
			cronCreatorToolAllowlistRef: input.cronCreatorToolAllowlistRef,
			cronCreatorToolAllowlistCaptureRef: input.cronCreatorToolAllowlistCaptureRef,
			cronCreatorAuthorityUnavailableReason: input.cronCreatorAuthorityUnavailableReason
		};
		input.onMessageToolTargetResolved?.(options.requireExplicitMessageTarget === true);
		const allTools = await createCodexHostToolSurface(params, options, {
			cwd: input.effectiveCwd ?? input.effectiveWorkspace,
			nativeLocalExecution: input.nativeToolSurfaceEnabled === true && nativeExecutionPolicy.nativeToolSurfaceAllowed && nativeExecutionPolicy.effectiveExecHost === "gateway" && !nativeExecutionPolicy.sandboxed ? true : void 0
		}, input.resolveCronCreatorToolAuthority);
		toolBuildStages.mark("create-openclaw-coding-tools");
		const preNormalizationDiagnostics = [];
		const readableAllToolProjection = filterProviderNormalizableTools(allTools);
		preNormalizationDiagnostics.push(...readableAllToolProjection.diagnostics);
		const readableAllTools = [...readableAllToolProjection.tools];
		const normallyProfiledTools = filterCodexDynamicTools(readableAllTools, input.pluginConfig, { disabledNativeSurface: input.nativeToolSurfaceEnabled === false ? { preserveShell: !isCodexMemoryFlushRun(params) && input.sandbox?.enabled !== true && nativeExecutionPolicy.effectiveExecHost !== "node" } : void 0 });
		const systemAgentTool = (input.isHostScopedToolActive?.("openclaw") ?? isHostScopedAgentToolActive("openclaw")) && isSystemAgentOnlyCodexDynamicToolAllowlist(params.toolsAllow) && readableAllTools.find((tool) => tool.name === "openclaw" && tool.catalogMode === "direct-only");
		const profileFilteredTools = systemAgentTool ? [systemAgentTool, ...normallyProfiledTools.filter((tool) => tool.name !== "openclaw")] : normallyProfiledTools;
		const codexFilteredTools = await addShellDynamicTools(isCodexMemoryFlushRun(params) ? readableAllTools.filter((tool) => CODEX_MEMORY_FLUSH_DYNAMIC_TOOL_ALLOW.has(normalizeCodexDynamicToolName(tool.name))) : profileFilteredTools, readableAllTools, input, nativeExecutionPolicy);
		toolBuildStages.mark("codex-filtering");
		const visionFilteredTools = filterCodexVisionTools(codexFilteredTools, {
			modelHasVision,
			nativeImageInspectionEnabled: input.nativeToolSurfaceEnabled === true
		});
		toolBuildStages.mark("vision-filtering");
		const webSearchPresent = !webSearchPlan.suppressManagedWebSearch && visionFilteredTools.some((tool) => tool.name === "web_search" && isCodexDynamicToolCallable(tool));
		const persistentCodexWebSearchSurface = params.config?.tools?.web?.search?.enabled !== false && !isCodexDynamicToolExcluded(input.pluginConfig, ["web_search"]);
		const persistentHostedWebSearchEligible = resolveCodexWebSearchPlan({
			config: params.config,
			nativeProviderWebSearchSupport: input.nativeProviderWebSearchSupport
		}).kind === "native-hosted";
		const webSearchPolicy = params.preparedWebSearchPolicy;
		let nativeWebSearchAllowed = false;
		let persistentWebSearchAllowed = webSearchPresent;
		if ((input.onPersistentWebSearchPolicyResolved || webSearchPlan.kind === "native-hosted" && (input.onWebSearchPolicyResolved || webSearchPlan.webFetchHostnameAllowlist)) && !webSearchPresent && persistentCodexWebSearchSurface && webSearchPolicy) {
			if (webSearchPolicy.modelRef && (webSearchPolicy.modelRef.provider !== params.model.provider || webSearchPolicy.modelRef.model !== params.modelId)) throw new AgentHarnessPreflightError("Native model changed after web search policy preparation. Retry the turn to prepare policy for the current model.");
			persistentWebSearchAllowed = webSearchPolicy.persistentAllowed && (persistentHostedWebSearchEligible || !webSearchPolicy.allowed || isCodexMemoryFlushRun(params));
			nativeWebSearchAllowed = webSearchPlan.kind === "native-hosted" && webSearchPolicy.allowed && applyEmbeddedToolGrant([{ name: "web_search" }], params.exactToolGrant ?? toolRunContext.runtimeToolAllowlist).length > 0 && !isCodexMemoryFlushRun(params);
		}
		input.onPersistentWebSearchPolicyResolved?.(persistentWebSearchAllowed);
		const filteredTools = applyEmbeddedToolGrant(visionFilteredTools, params.exactToolGrant ?? toolRunContext.runtimeToolAllowlist, {
			toolMeta: getPluginToolMeta,
			toolAliases: (tool) => {
				const normalized = normalizeCodexDynamicToolName(tool.name);
				return normalized === "sandbox_exec" || normalized === "gateway_exec" || normalized === "node_exec" ? ["exec"] : normalized === "sandbox_process" || normalized === "gateway_process" ? ["exec", "process"] : [];
			},
			onDenied: (tool) => isCodexDynamicToolCallable(tool) ? void 0 : tool
		});
		toolBuildStages.mark("allowlist-filter");
		const normalizedTools = normalizeAgentRuntimeTools({
			runtimePlan: input.ignoreRuntimePlan ? void 0 : params.runtimePlan,
			tools: filteredTools,
			provider: params.provider,
			config: params.config,
			workspaceDir: input.effectiveWorkspace,
			env: process.env,
			modelId: params.modelId,
			modelApi: params.model.api,
			model: params.model,
			allowProviderRuntimePluginLoad: input.ignoreRuntimePlan || params.provider === "codex" ? false : void 0,
			onPreNormalizationSchemaDiagnostics: (diagnostics) => preNormalizationDiagnostics.push(...diagnostics)
		});
		toolBuildStages.mark("runtime-normalization");
		const webSearchAllowed = nativeWebSearchAllowed || !webSearchPlan.suppressManagedWebSearch && normalizedTools.some((tool) => tool.name === "web_search" && isCodexDynamicToolCallable(tool));
		webFetchHostnameAllowlistRef.value = webSearchAllowed ? webSearchPlan.webFetchHostnameAllowlist : void 0;
		input.onWebSearchPolicyResolved?.(webSearchAllowed);
		const webSearchFilteredTools = webSearchPlan.suppressManagedWebSearch ? normalizedTools.filter((tool) => tool.name !== "web_search") : normalizedTools;
		const exposedTools = applyGatewayToolPolicy(placeDisabledNativeShellToolsInDirectNamespace(webSearchFilteredTools, input.nativeToolSurfaceEnabled), params.config);
		if (preNormalizationDiagnostics.length > 0) embeddedAgentLog.warn(`codex app-server quarantined ${preNormalizationDiagnostics.length} unsupported runtime tool schema${preNormalizationDiagnostics.length === 1 ? "" : "s"} before dynamic tool registration`, {
			runId: params.runId,
			sessionId: params.sessionId,
			diagnostics: preNormalizationDiagnostics.map((diagnostic) => ({
				index: diagnostic.toolIndex,
				tool: diagnostic.toolName,
				violations: diagnostic.violations.slice(0, 12),
				violationCount: diagnostic.violations.length
			}))
		});
		const summary = toolBuildStages.snapshot();
		if (shouldWarnCodexDynamicToolBuildStageSummary(summary, input.profilerEnabled)) {
			const phase = input.ignoreRuntimePlan ? "registered-tools" : "runtime-tools";
			embeddedAgentLog.warn(`codex app-server dynamic tool build timings runId=${params.runId} sessionId=${params.sessionId} phase=${phase} totalMs=${summary.totalMs} stages=${formatStageTimings(summary.stages)}`, {
				runId: params.runId,
				sessionId: params.sessionId,
				phase,
				totalMs: summary.totalMs,
				stages: summary.stages,
				allToolCount: readableAllTools.length,
				codexFilteredToolCount: codexFilteredTools.length,
				visionFilteredToolCount: visionFilteredTools.length,
				filteredToolCount: filteredTools.length,
				normalizedToolCount: exposedTools.length,
				ignoreRuntimePlan: input.ignoreRuntimePlan === true,
				nativeToolSurfaceEnabled: input.nativeToolSurfaceEnabled === true
			});
		}
		return exposedTools;
	} finally {
		if (!input.nativeExecutionPolicy) preparedExecution.release();
	}
}
function isCodexHostExecutionRequired(params) {
	return params.hostCapabilities.preparedEnvironment?.().hostExecutionRequired === true;
}
function shouldEnableCodexAppServerHostedWebSearchSurface(params, sandbox, options) {
	if (params.disableTools) return false;
	if (isCodexResponsesOAuthRun(params)) return true;
	if (params.requireWorkspaceOnly === true || params.pluginHarnessToolPolicyRestricted === true || isCodexMemoryFlushRun(params) || params.oneShotCliRun === true) return false;
	if (!options.nativeExecutionPolicy.policy.nativeToolSurfaceAllowed) return false;
	const toolsAllow = params.toolsAllow;
	return (toolsAllow === void 0 || toolsAllow.some((name) => normalizeCodexDynamicToolName(name) === "*")) && canCodexAppServerNativeToolSurfaceHonorSandbox(sandbox, options);
}
function shouldEnableCodexAppServerNativeToolSurface(params, sandbox, options) {
	if (isCodexResponsesOAuthRun(params) || isCodexHostExecutionRequired(params)) return false;
	return shouldEnableCodexAppServerHostedWebSearchSurface(params, sandbox, options);
}
function canCodexAppServerNativeToolSurfaceHonorSandbox(sandbox, options = {}) {
	if (!sandbox?.enabled) return true;
	return options.sandboxExecServerEnabled === true && (sandbox.backend || isCodexRemoteExecPlacementSandbox(sandbox)) && CODEX_NATIVE_TOOL_REQUIREMENTS.every((toolName) => isToolAllowed(sandbox.tools, toolName));
}
function isCodexMemoryFlushRun(params) {
	return params?.trigger === "memory" && Boolean(params.memoryFlushWritePath?.trim());
}
function shouldRequireCodexSandboxExecServerEnvironment(params) {
	if (params.pluginConfig?.appServer?.workerHostedCloud && isCodexPairedNodeRemoteExecPlacementSandbox(params.sandbox)) return false;
	return Boolean(isCodexRemoteExecPlacementSandbox(params.sandbox) || params.sandbox?.enabled && params.nativeToolSurfaceEnabled && params.sandboxExecServerEnabled);
}
function resolveCodexSandboxEnvironmentSelection(environment, nativeToolSurfaceEnabled) {
	return nativeToolSurfaceEnabled ? environment ? [environment] : void 0 : [];
}
function resolveCodexAppServerExecutionCwd(params) {
	return mapCodexAppServerRemoteWorkspacePath({
		value: params.environment && params.nativeToolSurfaceEnabled ? params.environment.cwd : params.effectiveCwd,
		localWorkspaceRoot: params.localWorkspaceRoot,
		remoteWorkspaceRoot: params.remoteWorkspaceRoot
	});
}
function resolveCodexExternalSandboxPolicyForOpenClawSandbox(sandbox) {
	if (sandbox?.backendId === "node" && isCodexPairedNodeRemoteExecPlacementSandbox(sandbox)) return;
	const backendId = sandbox?.backendId.trim().toLowerCase();
	const dockerNetwork = backendId === "docker" || backendId === "podman";
	const network = dockerNetwork ? sandbox?.docker?.network?.trim().toLowerCase() : void 0;
	return {
		type: "externalSandbox",
		networkAccess: !dockerNetwork || network && network !== "none" ? "enabled" : "restricted"
	};
}
function disableCodexPluginThreadConfig(config = {}) {
	return {
		...config,
		codexPlugins: {
			...config.codexPlugins,
			enabled: false
		}
	};
}
async function addShellDynamicTools(filteredTools, allTools, input, executionPolicy) {
	if (isCodexMemoryFlushRun(input.params)) return filteredTools;
	const execTool = allTools.find((tool) => normalizeCodexDynamicToolName(tool.name) === "exec" && isCodexDynamicToolCallable(tool));
	if (!execTool) return filteredTools;
	const processTool = allTools.find((tool) => normalizeCodexDynamicToolName(tool.name) === "process" && isCodexDynamicToolCallable(tool));
	const existingNames = new Set(filteredTools.map((tool) => normalizeCodexDynamicToolName(tool.name)));
	const additions = [];
	if (executionPolicy.nativeToolSurfaceAllowed && input.sandbox?.enabled && input.sandbox.backendId.trim() && input.nativeToolSurfaceEnabled === false && !isCodexDynamicToolExcluded(input.pluginConfig, [
		"exec",
		"sandbox_exec",
		"process",
		"sandbox_process"
	])) {
		additions.push(createSandboxShellProjection(execTool, "exec"));
		if (processTool) additions.push(createSandboxShellProjection(processTool, "process"));
	}
	if (input.nativeToolSurfaceEnabled === true && input.sandbox?.enabled !== true && executionPolicy.nativeToolSurfaceAllowed && executionPolicy.effectiveExecHost === "gateway" && !isCodexDynamicToolExcluded(input.pluginConfig, ["exec", "gateway_exec"]) && !existingNames.has("gateway_exec")) {
		const processAliasAvailable = Boolean(processTool && !isCodexDynamicToolExcluded(input.pluginConfig, ["process", "gateway_process"]) && !existingNames.has("gateway_process"));
		const createProjection = resolveCodexScheduledToolProjectionFactory(input.params.hostCapabilities);
		if (createProjection) {
			additions.push(createGatewayExecProjection(createProjection, execTool, {
				processAliasAvailable,
				...input.sessionPermissionPolicy?.mode === "guarded" ? { ask: "always" } : {}
			}));
			if (processAliasAvailable && processTool) additions.push(createGatewayProcessProjection(createProjection, processTool));
		}
	}
	if ((executionPolicy.effectiveExecHost === "node" || executionPolicy.requestedExecHost === "auto" && executionPolicy.effectiveExecHost === "gateway") && !isCodexDynamicToolExcluded(input.pluginConfig, ["exec", "node_exec"]) && !existingNames.has("node_exec")) {
		const nodeExec = await createNodeExecAliasDynamicTool(execTool, executionPolicy.node, input.runAbortController.signal, input.nodeExecAvailability, {
			config: input.params.config,
			agentId: input.policyAgentId
		});
		if (nodeExec) additions.push(nodeExec);
	}
	return additions.length ? [...filteredTools, ...additions] : filteredTools;
}
function shouldForceMessageTool(params) {
	return params.disableMessageTool !== true && params.sourceReplyDeliveryMode === "message_tool_only";
}
// extensions/codex/src/app-server/dynamic-tool-content.ts
function resolveGatewayOnlySkillDirs(skills, remoteWorkspaceRoot) {
	const root = `${remoteWorkspaceRoot?.replace(/\/+$/u, "")}/`;
	const remote = skills.filter((skill) => remoteWorkspaceRoot && skill.source === "openclaw-library" && !skill.filePath.startsWith(root));
	return new Map(remote.map((skill) => [skill.name, path.dirname(skill.filePath)]));
}
function createCodexToolResultPresentation(context) {
	const contextWindowTokens = context?.contextWindowTokens;
	const budget = resolveToolResultBudget(contextWindowTokens) ?? {
		maxChars: DEFAULT_MAX_LIVE_TOOL_RESULT_CHARS,
		maxContextChars: Infinity
	};
	const presentSkillResult = async (toolName, result) => enforceWholeSkillResult(toolName, await withoutGatewayOnlySkillLocation(toolName, result, context?.gatewayOnlySkillDirs), budget, result);
	return {
		presentSkillResult,
		resultBound: {
			contextWindowTokens,
			spill: false
		}
	};
}
async function withoutGatewayOnlySkillLocation(toolName, result, gatewayOnly) {
	const details = asOptionalRecord(result.details);
	if (!gatewayOnly?.size || !details || isToolResultError(result)) return result;
	const gatewayOnlyLocation = (entry) => {
		const location = readStringField(entry, "location");
		const dir = gatewayOnly.get(readStringField(entry, "name") ?? "");
		return location && dir && path.dirname(location) === dir ? location : void 0;
	};
	if (toolName === "skills_search" && Array.isArray(details.skills)) {
		const skills = details.skills.map((hit) => {
			const entry = asOptionalRecord(hit);
			return gatewayOnlyLocation(entry) ? {
				...entry,
				location: void 0
			} : hit;
		});
		return {
			...result,
			content: [{
				type: "text",
				text: JSON.stringify({
					...details,
					skills
				})
			}]
		};
	}
	const location = gatewayOnlyLocation(details);
	const header = `Skill location: ${location}\nResolve relative resource paths from the directory containing this SKILL.md.\n`;
	const [item] = result.content;
	if (toolName !== "skills_read" || !location || item?.type !== "text" || !item.text.startsWith(header)) return result;
	const rest = item.text.slice(header.length);
	const text = (await fs.readdir(path.dirname(location)).catch(() => [])).some((file) => file !== "SKILL.md") ? `Its supporting files are stored on the Gateway and cannot be opened from this machine.\n${rest}` : rest.replace(/^\n/u, "");
	return {
		...result,
		content: [{
			type: "text",
			text
		}]
	};
}
function enforceWholeSkillResult(toolName, result, budget, originalResult) {
	if (toolName !== "skills_read" || isToolResultError(result)) return result;
	const text = result.content.map((item) => item.type === "text" ? item.text : "").join("");
	const details = asOptionalRecord(originalResult.details);
	const instructions = readStringField(details, "content");
	const [item] = originalResult.content;
	return !(readStringField(details, "name") !== void 0 && readStringField(details, "location") !== void 0 && instructions !== void 0 && (item?.type !== "text" || !item.text.endsWith(instructions))) && toolResultFitsBudget(text, budget) ? result : failedToolResult(`This Codex turn cannot deliver the whole skill within its ${budget.maxChars}-character weighted output budget. No instructions were returned; use a harness with a larger instruction budget.`);
}
function convertToolContents(content) {
	return content.map(convertToolContent);
}
function convertToolContent(content) {
	if (content.type === "text") return {
		type: "inputText",
		text: content.text
	};
	const imageUrl = sanitizeInlineImageDataUrl(`data:${content.mimeType};base64,${content.data}`);
	return imageUrl ? {
		type: "inputImage",
		imageUrl
	} : {
		type: "inputText",
		text: invalidInlineImageText("codex dynamic tool")
	};
}
// extensions/codex/src/app-server/user-input.ts
function buildCodexUserInput(text, images, contextImageGroups, historyProvenancePrefix) {
	if (text !== void 0 && contextImageGroups?.length) {
		let offset = 0;
		return prependHistoryProvenance([...contextImageGroups.flatMap((group) => {
			const parts = buildCodexUserInput(text.slice(offset, group.end), group.images);
			offset = group.end;
			return parts;
		}), ...buildCodexUserInput(text.slice(offset), images)]);
	}
	const imageInputs = (images ?? []).map((image) => {
		const imageUrl = sanitizeInlineImageDataUrl(`data:${image.mimeType};base64,${image.data}`);
		return imageUrl ? {
			type: "image",
			url: imageUrl
		} : {
			type: "text",
			text: invalidInlineImageText("codex user input"),
			text_elements: []
		};
	});
	return prependHistoryProvenance([...text === void 0 ? [] : [{
		type: "text",
		text,
		text_elements: []
	}], ...imageInputs]);
	function prependHistoryProvenance(input) {
		if (!historyProvenancePrefix) return input;
		const firstTextIndex = input.findIndex((item) => item.type === "text");
		if (firstTextIndex === -1) return [{
			type: "text",
			text: historyProvenancePrefix,
			text_elements: []
		}, ...input];
		return input.map((item, index) => index === firstTextIndex && item.type === "text" ? {
			...item,
			text: `${historyProvenancePrefix}${item.text}`
		} : item);
	}
}
export { assertCodexDynamicToolInputMatchesSchema as C, projectCodexDynamicTools as D, omitUndeclaredTimeoutArguments as E, isCodexDynamicToolCallable as S, dedupeQuarantinedDynamicTools as T, isCodexPassThroughMediaSource as _, buildDynamicTools as a, filterCodexDynamicTools as b, resolveCodexAppServerHookChannelId as c, resolveCodexSandboxEnvironmentSelection as d, shouldEnableCodexAppServerHostedWebSearchSurface as f, instructionPathKey as g, shouldWarnCodexDynamicToolBuildStageSummary as h, resolveGatewayOnlySkillDirs as i, resolveCodexExternalSandboxPolicyForOpenClawSandbox as l, shouldRequireCodexSandboxExecServerEnvironment as m, convertToolContents as n, disableCodexPluginThreadConfig as o, shouldEnableCodexAppServerNativeToolSurface as p, createCodexToolResultPresentation as r, resolveCodexAppServerExecutionCwd as s, buildCodexUserInput as t, resolveCodexMessageToolProvider as u, mapCodexAppServerLocalWorkspacePath as v, createCodexDynamicToolSpecs as w, finalizeCodexToolAvailability as x, mapCodexAppServerRemoteWorkspacePath as y };
