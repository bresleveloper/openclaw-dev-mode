import { collectCodexSafeDenyRequiredDisabledFeatures, deniesCodexNativeAskUser, deniesCodexNativeWebSearch } from "../native-tool-policy.js";
import { m as resolveCodexPluginsPolicy } from "./config-parsing-B0KqTiom.mjs";
import { s as isCodexAppServerRequestTimeoutError } from "./client-DUX-12q9.mjs";
import { n as flattenCodexDynamicToolFunctions, r as isJsonObject } from "./protocol-CfYg6oj5.mjs";
import { n as matchesPendingSupervisionBranch } from "./session-binding-record-codec-DKFydLld.mjs";
import { n as assertCodexBindingMayBeReplaced, v as sessionBindingIdentity } from "./session-binding-record-CBMKsvDn.mjs";
import { D as resolveCodexAppServerHomeDir, O as resolveCodexAppServerLocalHomeDir, T as readCodexEffectiveConfig, b as assertCodexManagedConfigDoesNotPinDeniedSettings, g as assertCodexModelBackedReviewerEffectiveConfig, h as fingerprintCodexPolicy, j as usesManagedCodexThreadUnloading, y as CODEX_SESSION_OVERRIDABLE_LAYER_TYPES } from "./config-options-CSfl92rG.mjs";
import { g as codexCatalogHomeId, j as retainSharedCodexAppServerClientByInstanceId, m as readCodexSessionMeta, x as getCurrentSharedClientEntry } from "./auth-cache-key-DDcRuGmb.mjs";
import { r as withAbortableTimeout } from "./timeout-Cz21dyeM.mjs";
import { t as withCodexAppServerThreadMutation } from "./thread-ownership-queue-Da1eotGL.mjs";
import { _ as isCodexThreadArchivedError, b as isCodexThreadReadMissingError, f as CodexAppServerRpcError, g as isCodexAppServerOverloadError, n as CodexAppServerStartupError, p as CodexAppServerScopedRequestRejectedError, v as isCodexThreadClosingError, y as isCodexThreadMissingError } from "./attempt-timeouts-O9-yu0Ej.mjs";
import { n as clientHistorySource } from "./thread-history-C2VKjCpF.mjs";
import { a as defaultCodexAppInventoryCache, n as buildCodexAppServerRuntimeFingerprint, o as resolveCodexPluginThreadAppCacheKey, t as buildCodexAppServerConnectionFingerprint } from "./plugin-app-cache-key-CRGoaL3R.mjs";
import { t as assertCodexSessionRuntimeOwnership } from "./binding-connection-D9zILMjq.mjs";
import { n as requestCodexAppServerClientJson } from "./request-BX-hn3hM.mjs";
import { n as projectCodexModelHistory } from "./codex-model-history-U9tW1C3G.mjs";
import { a as formatCodexContextSenderSuffix, c as neutralizeCodexExplicitMentionSigils, d as resolveCodexContextEngineProjectionMaxChars, l as projectContextEngineAssemblyForCodex, n as CodexContextAttachmentError, o as isCodexDurableCustomMessage, s as measureCodexContextImageChars, u as renderMessageBody } from "./context-engine-projection-C0ZmSgyK.mjs";
import "./config-xpbfYeW4.mjs";
import { t as readCodexMirroredSessionHistoryMessages } from "./session-history-CvMi7SDE.mjs";
import { a as normalizeCodexDynamicToolName, i as isSystemAgentOnlyCodexDynamicToolAllowlist, r as isMessageOnlyCodexSourceReply } from "./dynamic-tool-profile-k5DxrqHI.mjs";
import { a as assertCodexThreadForkResponse, i as assertCodexThreadAcceptsDirectInput, l as assertExactSupervisionModelSelection, m as resolveCodexThreadRolloutPath, p as readSupervisionResponseThreadId, s as assertCodexThreadStartResponse } from "./protocol-validators-B9OKHiIf.mjs";
import { n as DEFAULT_MODEL_DISCOVERY_TIMEOUT_MS, o as listCodexThreadModels } from "./models-BIbQ7v7v.mjs";
import { A as getCodexInferenceThreadQualification, C as CodexThreadClientReplacementError, D as assertCodexInferenceRouteConfig, Et as assertCodexNativeCommandAuthConfig, H as consumeCodexAppServerLiveThread, J as isCodexAppServerLiveThreadBackgroundOnly, K as hasCodexAppServerSiblingThreadWork, M as prepareCodexInferenceThreadConfig, O as bindCodexInferenceThread, S as CodexThreadBusyError, X as isCodexAppServerLiveThreadProtected, Y as isCodexAppServerLiveThreadClaimed, _t as wasCodexAppServerThreadClosed, at as waitForCodexAppServerThreadBackgroundCleanup, b as CodexThreadBackgroundCommandError, et as readCodexLiveThreadEphemeralPolicy, gt as CODEX_THREAD_UNLOAD_CONFIRMATION_TIMEOUT_MS, it as unsubscribeCodexAppServerLiveThread, k as getCodexInferenceThread, mt as createCodexPersistentThreadPolicy, pt as createCodexEphemeralThreadPolicy, q as isCodexAppServerClientRuntimeLive, t as captureCodexAppServerClientLifetime, tt as releaseCodexAppServerLiveThread, v as CodexAdoptedThreadActiveError, w as CodexThreadStartRequestError, x as CodexThreadBindingConflictError, xt as recordThreadSettings, y as CodexThreadArchivedError, yt as readCodexThreadToolResultMaxBytes } from "./shared-client-CNHnt82H.mjs";
import { n as normalizeCodexAppServerBindingModelProvider } from "./auth-profile-LCML3rT0.mjs";
import { a as isCodexResponsesOAuthRun } from "./responses-oauth-nlc8-s5x.mjs";
import { f as unsubscribeCodexThreadBestEffort, l as retireUnsafeCodexTurnClientBestEffort, m as resolveCodexNativeSkillIsolation, n as CODEX_APP_SERVER_UNSUBSCRIBE_TIMEOUT_MS, o as closeCodexStartupClientBestEffort, p as applyCodexNativeSkillIsolation, r as CodexAppServerUnsafeSubscriptionError, t as CODEX_APP_SERVER_INTERRUPT_TIMEOUT_MS } from "./attempt-client-cleanup-Cp2L168t.mjs";
import { i as hasCodexAppServerSiblingRouteWork } from "./turn-router-E2zH0v4H.mjs";
import { _ as normalizeAppToolApprovalMode, a as buildCodexPluginThreadConfigInputFingerprint, b as readCodexAppRuntimeTools, c as buildPluginAppPolicyContext, d as mergeCodexThreadConfigs, g as intersectToolApprovalMode, h as appToolHintsAllowed, i as buildCodexPluginThreadConfig, l as disableUnlistedCodexApps, m as buildCodexAppReadOnlyTools, n as mergeCodexNativeProjectDocThreadConfig, o as buildCodexPluginThreadConfigTimeoutFallback, r as buildCodexPluginAppsConfigPatchFromPolicyContext, u as isCodexPluginThreadBindingStale, v as readCurrentToolPolicy, y as buildCodexAppApprovalOverrides } from "./project-doc-thread-config-DxjAOM8h.mjs";
import { l as resolveRecoverableCodexPluginConfigKeys, t as createCodexAppInventoryRequest, u as toCodexPluginOwnedAccountApp } from "./plugin-inventory-DrdOQC1o.mjs";
import { B as stabilizeJsonValue, C as buildDeveloperInstructions, D as splitCodexExtraSystemPrompt, E as resolveCodexOpenClawBaseInstructions, F as fingerprintRestrictedThreadConfig, I as fingerprintUserMcpServersConfigPatch, L as legacyFingerprintUserMcpServersConfigPatch, M as fingerprintCodexThreadConfig, N as fingerprintEnvironmentSelection, O as areCodexDynamicToolFingerprintsCompatible, P as fingerprintJsonObject, R as readActiveCodexTurnIdsFromResume, T as prepareCodexThreadPrompt, V as joinPresentSections, _ as resolveCodexThreadApprovalsReviewer, b as resolveCodexWebSearchPlan, c as buildCodexRuntimeThreadConfigForRun, d as buildThreadResumeParams, f as buildThreadStartParams, g as readCodexManagedRequirementsFingerprint, h as readCodexInheritedMcpServerNames, i as assertCodexManagedRequirementsDoNotOverrideToolPolicy, j as codexLegacyDynamicToolsFingerprint, k as areUserMcpServersFingerprintsCompatible, n as CODEX_RING_ZERO_RESTRICTED_FEATURES, o as buildCodexRingZeroThreadConfigPatch, p as codexThreadSandboxOrPermissions, u as buildCodexThreadGenericInstructions, v as attestCodexRestrictedToolSurfaceMcpServersDisabled, x as mergeCodexNativeShellEnvironment, z as shouldStartTransientNoToolThread } from "./thread-requests-BG1k4QRz.mjs";
import { i as resolveCodexSessionBinding, o as hashCodexAppServerBindingFingerprint } from "./session-binding-I9CFLWyw.mjs";
import { i as resolveCodexAppServerThreadModelSelection, n as resolveCodexAppServerModelProvider } from "./thread-model-selection-Ceo9S85I.mjs";
import { c as withExclusiveCodexAppServerThread, r as retainCodexAppServerBindingSubscription, t as isSameCodexAppServerThreadOwner } from "./thread-ownership-CWurz0ll.mjs";
import { i as isCodexThreadHeldByRetainedCommands } from "./native-process-authority-CH9lf3Cs.mjs";
import { a as assertCodexSupervisionThreadLineage, c as isCodexNativeSectionStale, i as assertCodexNativeContextFallbackAllowed, l as refreshCodexThreadInstructions, n as CodexThreadPolicyHandoffError, o as assertReviewedThread, r as assertAdoptedCodexThreadResumeAllowed, s as fingerprintCodexThreadPolicy, t as CodexIncognitoPolicyChangeError, u as refreshCodexThreadPolicy } from "./thread-policy-DLWCZb2I.mjs";
import { t as resumeCodexAppServerThread } from "./thread-resume-DNFRff04.mjs";
import { g as instructionPathKey, i as resolveGatewayOnlySkillDirs, o as disableCodexPluginThreadConfig, t as buildCodexUserInput, y as mapCodexAppServerRemoteWorkspacePath } from "./user-input-BzZGPHsy.mjs";
import { a as assertCodexNativeHookRelayAllowed, i as CodexManagedHooksOnlyError, n as resolveCodexNativeModelInputTools } from "./native-model-input-tools-Cg6Doozf.mjs";
import { t as defaultCodexPluginMetadataCache } from "./plugin-metadata-cache-BG_AUH6e.mjs";
import { d as getCodexContextFileBasename, f as getCodexContextFileDisplayBasename, i as hasCodexNativeToolCatalog, l as CODEX_NATIVE_PROJECT_DOC_BASENAMES, m as normalizeCodexContextFilePath, n as checkCodexThreadAppAvailability, o as loadCodexNativeToolCatalog, p as isNonEmptyString, r as discardUnattestedCodexPluginThread, s as parseCodexNativeToolCatalog, t as attestCodexThreadToolSurface } from "./plugin-thread-attestation-DMmnESPW.mjs";
import { n as projectBoundedCodexThreadHistory } from "./transcript-history-projection-CoJz5qhJ.mjs";
import { t as readCodexSupervisionHistory } from "./thread-supervision-history-B-cT0c9w.mjs";
import { OPENCLAW_VERSION } from "openclaw/plugin-sdk/agent-harness-registration";
import { asOptionalRecord, normalizeLowercaseStringOrEmpty, normalizeOptionalString, readNonBlankString } from "openclaw/plugin-sdk/string-coerce-runtime";
import crypto, { createHash } from "node:crypto";
import path from "node:path";
import { parse } from "semver";
import { isDeepStrictEqual } from "node:util";
import { resolveSessionAgentIdsStrict } from "openclaw/plugin-sdk/agent-scope-runtime";
import { safeParseJson } from "openclaw/plugin-sdk/text-utility-runtime";
import { createStageTimingTracker, formatStageTimings, racePromiseWithAbortSignal, raceWithTimeout } from "openclaw/plugin-sdk/time-runtime";
import { addAbortListener } from "node:events";
import { createDeferred } from "openclaw/plugin-sdk/extension-shared";
import { isIncognitoSessionKey } from "openclaw/plugin-sdk/session-key-runtime";
import { sha256Hex } from "openclaw/plugin-sdk/node-crypto-runtime";
import { AgentHarnessPreflightError as AgentHarnessPreflightError$1, compactCatalogForSkillRead, embeddedAgentLog as embeddedAgentLog$1, estimateRenderedLlmBoundaryTokenPressure, formatErrorMessage, isActiveHarnessContextEngine, isHostScopedAgentToolActive, prepareWatchedSessionsHarnessContext, toolPolicy } from "openclaw/plugin-sdk/agent-harness-runtime";
import { createExactToolMatcher } from "openclaw/plugin-sdk/agent-harness-tool-runtime";
import { resolveAgentDir as resolveAgentDir$1 } from "openclaw/plugin-sdk/agent-runtime";
import { buildModelProfileReport, shouldIncludeAgentHarnessRuntimeContext } from "openclaw/plugin-sdk/agent-harness-attempt-runtime";
import { buildCodexUserMcpServersThreadConfigPatchForRun, classifyAgentToolSource } from "openclaw/plugin-sdk/codex-mcp-projection";
import { MESSAGE_TOOL_DELIVERY_HINTS } from "openclaw/plugin-sdk/message-tool-delivery-hints";
import { resolveModelServiceTierContextTokens } from "openclaw/plugin-sdk/provider-model-metadata";
import { isDiagnosticFlagEnabled } from "openclaw/plugin-sdk/diagnostic-flags";
// extensions/codex/src/app-server/scheduled-app-authority.ts
const CODEX_SCHEDULED_APP_AUTHORITY_NAMESPACE = "codex.apps";
const CODEX_APP_AUTHORITY_CAPTURE_TIMEOUT_MS = 6e4;
const CODEX_APP_AUTHORITY_CAPTURE_MIN_TIMEOUT_MS = 100;
function buildScheduledCodexAppServerConnectionIdentity(appServer) {
	const start = appServer.start;
	return crypto.createHash("sha256").update("openclaw:codex:scheduled-app-server:v1\0").update(JSON.stringify({
		transport: start.transport,
		command: start.command,
		commandSource: start.commandSource ?? null,
		args: start.args,
		cwd: start.cwd ?? null,
		url: start.url ?? null,
		homeScope: start.homeScope ?? null,
		connectionClass: appServer.connectionClass,
		remoteWorkspaceRoot: appServer.remoteWorkspaceRoot ?? null
	})).digest("hex");
}
function resolveScheduledCodexAppCreatorCaptureDecision(params) {
	if (!params.appsMayBeVisible) return {
		required: false,
		supported: false
	};
	const unavailableReason = params.authenticatedScheduledMode ? "A scheduled Codex continuation cannot create new app-authorized automations. Recreate it from a fresh authenticated owner turn; no automation changes were saved." : params.usesSupervisionConnection ? "Codex apps are visible through a supervised connection that cannot capture creator authority. Use an isolated prepared-profile Codex creator turn; no automation changes were saved." : params.homeScope === "user" ? "Codex apps are visible through a user-home runtime that cannot capture isolated creator authority. Use an agent-scoped prepared-profile Codex creator turn; no automation changes were saved." : !params.hasPreparedAccountIdentity && !params.hasConfiguredAppServerIdentity ? "Codex app authority requires either a prepared ChatGPT profile or an isolated configured app-server identity. Reauthenticate the selected Codex profile or configured app-server, then retry; no automation changes were saved." : void 0;
	return {
		required: true,
		supported: !unavailableReason,
		...unavailableReason ? { unavailableReason } : {}
	};
}
function normalizeApprovalMode(value) {
	return value === "allow" || value === "deny" || value === "auto" || value === "ask" ? value : void 0;
}
function defaultApprovalMode(entry) {
	return entry.destructiveApprovalMode ?? (entry.allowDestructiveActions ? "allow" : "deny");
}
function parseScheduledCodexAppAuthority(authority) {
	if (!authority || authority.runtimeId !== "codex") return;
	if (authority.version !== 1) throw new Error("Unsupported Codex scheduled authority version; reauthorize this automation.");
	if (authority.namespace !== CODEX_SCHEDULED_APP_AUTHORITY_NAMESPACE) throw new Error(`Unsupported Codex scheduled authority namespace ${authority.namespace}; reauthorize this automation.`);
	const payload = asOptionalRecord(authority.payload);
	const auth = asOptionalRecord(payload?.auth);
	const profileId = normalizeOptionalString(auth?.profileId);
	const connectionFingerprint = normalizeOptionalString(auth?.connectionFingerprint);
	const managedRequirementsFingerprint = normalizeOptionalString(auth?.managedRequirementsFingerprint);
	const accountId = normalizeOptionalString(auth?.accountId);
	const parsedAuth = auth?.kind === "configured-app-server" && connectionFingerprint && managedRequirementsFingerprint ? {
		kind: "configured-app-server",
		connectionFingerprint,
		managedRequirementsFingerprint
	} : auth?.kind === void 0 && profileId && accountId ? {
		profileId,
		accountId
	} : void 0;
	if (payload?.version !== 1 || !parsedAuth || !Array.isArray(payload.apps)) throw new Error("Stored Codex app authority is invalid; reauthorize this automation.");
	const seen = /* @__PURE__ */ new Set();
	return {
		version: 1,
		auth: parsedAuth,
		apps: payload.apps.map((raw) => {
			const app = asOptionalRecord(raw);
			const id = normalizeOptionalString(app?.id);
			const destructiveApprovalMode = normalizeApprovalMode(app?.destructiveApprovalMode);
			const rawTools = asOptionalRecord(app?.tools);
			if (!id || seen.has(id) || typeof app?.allowDestructiveActions !== "boolean" || typeof app.allowOpenWorld !== "boolean" || app.readOnly !== void 0 && typeof app.readOnly !== "boolean" || !destructiveApprovalMode || !rawTools) throw new Error("Stored Codex app authority is invalid; reauthorize this automation.");
			seen.add(id);
			const tools = {};
			for (const [name, rawMode] of Object.entries(rawTools)) {
				const toolName = normalizeOptionalString(name);
				const mode = normalizeAppToolApprovalMode(rawMode);
				if (!toolName || !mode) throw new Error("Stored Codex app authority is invalid; reauthorize this automation.");
				tools[toolName] = mode;
			}
			return Object.assign({
				id,
				allowDestructiveActions: app.allowDestructiveActions,
				allowOpenWorld: app.allowOpenWorld,
				destructiveApprovalMode,
				tools
			}, app.readOnly === true ? { readOnly: true } : {});
		})
	};
}
async function readCurrentCodexScheduledAppPolicy(params) {
	const [configResponse, toolsByApp] = await Promise.all([params.request("config/read", {
		includeLayers: false,
		...params.configCwd ? { cwd: params.configCwd } : {}
	}), readCodexAppRuntimeTools(params)]);
	if (!isJsonObject(configResponse)) throw new Error("Codex config/read returned an invalid scheduled app policy response");
	return {
		config: isJsonObject(configResponse.config) ? configResponse.config : {},
		toolsByApp,
		appInventory: params.appInventory
	};
}
async function captureScheduledCodexAppAuthority(params) {
	const requestedTimeoutMs = params.timeoutMs ?? CODEX_APP_AUTHORITY_CAPTURE_TIMEOUT_MS;
	const timeoutMs = Math.min(CODEX_APP_AUTHORITY_CAPTURE_TIMEOUT_MS, Math.max(CODEX_APP_AUTHORITY_CAPTURE_MIN_TIMEOUT_MS, Number.isFinite(requestedTimeoutMs) ? Math.floor(requestedTimeoutMs) : CODEX_APP_AUTHORITY_CAPTURE_TIMEOUT_MS));
	const deadlineMs = performance.now() + timeoutMs;
	const boundedClient = { request: ((method, requestParams) => {
		const remainingTimeoutMs = deadlineMs - performance.now();
		if (remainingTimeoutMs <= 0) throw new CodexScheduledAppAuthorityCaptureTimeoutError();
		return params.client.request(method, requestParams, {
			timeoutMs: remainingTimeoutMs,
			signal: params.signal
		});
	}) };
	let installed;
	let currentPolicy;
	let auth;
	const creatorAuth = params.auth;
	try {
		[installed, currentPolicy, auth] = await withAbortableTimeout({
			promise: Promise.all([
				boundedClient.request("app/installed", {
					threadId: params.threadId,
					forceRefresh: false
				}),
				readCurrentCodexScheduledAppPolicy({
					request: (method, requestParams) => boundedClient.request(method, requestParams),
					threadId: params.threadId,
					configCwd: params.configCwd
				}),
				creatorAuth.kind === "prepared-profile" ? Promise.resolve({
					profileId: creatorAuth.profileId,
					accountId: creatorAuth.accountId
				}) : readCodexManagedRequirementsFingerprint(boundedClient, params.signal).then((managedRequirementsFingerprint) => ({
					kind: creatorAuth.kind,
					connectionFingerprint: creatorAuth.connectionFingerprint,
					managedRequirementsFingerprint
				}))
			]),
			timeoutMs,
			signal: params.signal,
			timeoutMessage: "Codex scheduled app authority capture deadline elapsed",
			createTimeoutError: () => new CodexScheduledAppAuthorityCaptureTimeoutError()
		});
	} catch (error) {
		if (params.signal?.aborted || !(error instanceof CodexScheduledAppAuthorityCaptureTimeoutError) && !isCodexAppServerRequestTimeoutError(error)) throw error;
		throw new Error(`Codex app authority capture exceeded its ${timeoutMs} ms total budget. No automation changes were saved; retry after Codex app inventory is responsive.`, { cause: error });
	}
	const callableIds = new Set(installed.apps.filter((app) => app.enabled && app.callable).map((app) => app.id));
	const apps = [];
	for (const [id, policy] of Object.entries(params.policyContext.apps)) {
		const runtimeTools = currentPolicy.toolsByApp.get(id);
		if (!callableIds.has(id) || !runtimeTools) continue;
		const destructiveApprovalMode = defaultApprovalMode(policy);
		const ceiling = appApprovalCeiling(destructiveApprovalMode);
		const toolNames = [...runtimeTools.keys()].toSorted();
		const canOmitDefaults = destructiveApprovalMode !== "ask" && toolNames.every((name) => normalizeOptionalString(name) === name);
		const tools = [];
		for (const toolName of toolNames) {
			const { approvalMode } = readCurrentToolPolicy(currentPolicy.config, id, toolName, runtimeTools.get(toolName), ceiling);
			if (!canOmitDefaults || approvalMode !== ceiling || Object.hasOwn(Object.prototype, toolName)) tools.push([toolName, approvalMode]);
		}
		apps.push({
			id,
			allowDestructiveActions: policy.allowDestructiveActions,
			allowOpenWorld: policy.allowOpenWorld !== false,
			destructiveApprovalMode,
			tools: Object.fromEntries(tools),
			...policy.readOnlyTools !== void 0 ? { readOnly: true } : {}
		});
	}
	if (apps.length === 0) return;
	return {
		version: 1,
		runtimeId: "codex",
		namespace: CODEX_SCHEDULED_APP_AUTHORITY_NAMESPACE,
		payload: {
			version: 1,
			auth,
			apps: apps.toSorted((left, right) => left.id.localeCompare(right.id))
		}
	};
}
var CodexScheduledAppAuthorityCaptureTimeoutError = class extends Error {
	constructor() {
		super("Codex scheduled app authority capture deadline elapsed");
		this.name = "CodexScheduledAppAuthorityCaptureTimeoutError";
	}
};
const APPROVAL_RANK = {
	deny: 0,
	ask: 1,
	auto: 2,
	allow: 3
};
function stricterApprovalMode(left, right) {
	return APPROVAL_RANK[left] <= APPROVAL_RANK[right] ? left : right;
}
function appApprovalCeiling(mode) {
	if (mode === "allow") return "approve";
	return mode === "ask" ? "prompt" : "auto";
}
function intersectCodexPluginThreadConfigWithScheduledAuthority(config, authority, currentPolicy = {
	config: {},
	toolsByApp: /* @__PURE__ */ new Map()
}) {
	const scheduled = parseScheduledCodexAppAuthority(authority);
	if (!scheduled) return config;
	const omittedAppIds = scheduled.apps.map((app) => app.id).filter((id) => {
		const currentTools = currentPolicy.toolsByApp.get(id);
		return !Object.hasOwn(config.policyContext.apps, id) || !currentTools || currentTools.size === 0;
	}).toSorted();
	if (omittedAppIds.length > 0) {
		const visibleIds = omittedAppIds.slice(0, 10).join(", ");
		const remaining = omittedAppIds.length - Math.min(omittedAppIds.length, 10);
		throw new AgentHarnessPreflightError$1(`Scheduled Codex apps are unavailable under the current policy or account: ${visibleIds}${remaining > 0 ? ` (and ${remaining} more)` : ""}. Restore access or reauthorize the automation from a fresh authenticated Codex owner turn.`);
	}
	const capturedById = new Map(scheduled.apps.map((app) => [app.id, app]));
	const apps = {};
	for (const [id, current] of Object.entries(config.policyContext.apps)) {
		const captured = capturedById.get(id);
		if (!captured) continue;
		const inventoryApp = captured.readOnly ? currentPolicy.appInventory?.find((app) => app.id === id) : void 0;
		apps[id] = {
			...current,
			...captured.readOnly ? { readOnlyTools: buildCodexAppReadOnlyTools(currentPolicy.config, inventoryApp ? toCodexPluginOwnedAccountApp(inventoryApp) : { id }, currentPolicy.toolsByApp.get(id), current.readOnlyTools) } : {},
			allowDestructiveActions: current.allowDestructiveActions && captured.allowDestructiveActions,
			allowOpenWorld: current.allowOpenWorld !== false && captured.allowOpenWorld,
			destructiveApprovalMode: stricterApprovalMode(defaultApprovalMode(current), captured.destructiveApprovalMode)
		};
	}
	const pluginAppIds = Object.fromEntries(Object.entries(config.policyContext.pluginAppIds).map(([key, ids]) => [key, ids.filter((id) => Object.hasOwn(apps, id))]).filter(([, ids]) => ids.length > 0));
	const policyContext = buildPluginAppPolicyContext(apps, pluginAppIds);
	const configPatch = disableUnlistedCodexApps(buildCodexPluginAppsConfigPatchFromPolicyContext(policyContext), currentPolicy.config);
	const appsPatch = asOptionalRecord(configPatch.apps);
	for (const [appId, captured] of capturedById) {
		const appPatch = asOptionalRecord(appsPatch?.[appId]);
		const currentApp = Object.hasOwn(apps, appId) ? apps[appId] : void 0;
		if (!appPatch || !currentApp) continue;
		if (currentApp.destructiveApprovalMode === "ask") Object.assign(appPatch, buildCodexAppApprovalOverrides(currentPolicy.config, {
			id: appId,
			approvalOverrideToolConfigKeys: []
		}));
		const storedAppCeiling = appApprovalCeiling(captured.destructiveApprovalMode);
		const currentAppCeiling = appApprovalCeiling(defaultApprovalMode(currentApp));
		const tools = currentPolicy.toolsByApp.get(appId) ?? /* @__PURE__ */ new Map();
		appPatch.tools = {
			...isJsonObject(appPatch.tools) ? appPatch.tools : {},
			...Object.fromEntries([...tools.keys()].toSorted().map((toolName) => {
				const capturedMode = captured.tools[toolName] ?? storedAppCeiling;
				const currentToolPolicy = readCurrentToolPolicy(currentPolicy.config, appId, toolName, tools.get(toolName), currentAppCeiling);
				return [toolName, {
					enabled: currentToolPolicy.enabled && (currentApp.readOnlyTools !== void 0 ? currentApp.readOnlyTools[toolName]?.enabled === true && appToolHintsAllowed(tools.get(toolName), {
						...currentApp,
						allowDestructiveActions: true
					}) : appToolHintsAllowed(tools.get(toolName), currentApp)),
					approval_mode: intersectToolApprovalMode(intersectToolApprovalMode(capturedMode, storedAppCeiling), intersectToolApprovalMode(currentToolPolicy.approvalMode, currentAppCeiling))
				}];
			}))
		};
	}
	return {
		...config,
		fingerprint: fingerprintCodexPolicy({
			version: 1,
			namespace: CODEX_SCHEDULED_APP_AUTHORITY_NAMESPACE,
			authority: scheduled,
			inputFingerprint: config.inputFingerprint,
			policyContext,
			configPatch
		}),
		configPatch,
		provisionalAppIds: Object.keys(apps).toSorted(),
		policyContext
	};
}
function readScheduledCodexAppManagedRequirementsFingerprint(authority) {
	const auth = parseScheduledCodexAppAuthority(authority)?.auth;
	return auth?.kind === "configured-app-server" ? auth.managedRequirementsFingerprint : void 0;
}
function assertScheduledCodexAppAuthorityRuntime(connection, params) {
	const scheduledAuth = parseScheduledCodexAppAuthority(params.scheduledRuntimeAuthority)?.auth;
	if (!scheduledAuth) return;
	if (params.trigger !== "cron" || connection.usesSupervisionConnection || connection.appServer.start.homeScope === "user") throw new AgentHarnessPreflightError$1("This automation's Codex app authority requires an isolated scheduled runtime. Reauthorize it from a supported Codex creator turn.");
	if (scheduledAuth.kind === "configured-app-server") {
		if (buildScheduledCodexAppServerConnectionIdentity(connection.appServer) !== scheduledAuth.connectionFingerprint) throw new AgentHarnessPreflightError$1("This automation was authorized for a different configured Codex app-server. Restore that connection or reauthorize the automation from a fresh owner turn.");
		return;
	}
	const prepared = connection.startupPreparedAuth;
	if (prepared?.kind !== "profile" || prepared.profileId !== scheduledAuth.profileId || prepared.snapshot?.loginParams.type !== "chatgptAuthTokens" || prepared.snapshot.chatgptAccountId !== scheduledAuth.accountId) throw new AgentHarnessPreflightError$1(`This automation was authorized for Codex profile ${scheduledAuth.profileId}, but that exact prepared account is not active. Restore the profile or reauthorize the automation from a fresh owner turn.`);
}
function buildLegacyScheduledCodexAppRecoveryPrompt(params) {
	const names = params.exactToolGrant?.allow ?? params.toolsAllow;
	const matches = params.exactToolGrant ? createExactToolMatcher(params.exactToolGrant) : toolPolicy.createToolPolicyMatcher({ allow: names });
	if (params.trigger !== "cron" || !params.scheduledRuntimeAuthorityRecoveryRequired || params.scheduledRuntimeAuthority || params.disableTools || names?.every((name) => {
		const normalized = name.trim().toLowerCase();
		const suffix = normalized.slice(normalized.indexOf("*") + 1).replaceAll("*", "");
		return [
			"codex_apps.",
			"codex_apps__",
			"mcp__codex_apps.",
			"mcp__codex_apps__"
		].every((prefix) => !matches(normalized.startsWith(prefix) ? normalized : prefix + suffix));
	})) return;
	return "Scheduled Codex app access is unavailable because this automation predates runtime-specific app authority capture. Tell the operator to recreate or reauthorize it from a fresh authenticated Codex owner turn; do not claim an app action succeeded.";
}
function buildScheduledCodexAppAuthorityInputFingerprint(baseFingerprint, authority) {
	const scheduled = parseScheduledCodexAppAuthority(authority);
	if (!scheduled) return baseFingerprint;
	return fingerprintCodexPolicy({
		version: 1,
		namespace: CODEX_SCHEDULED_APP_AUTHORITY_NAMESPACE,
		baseFingerprint,
		...scheduled.apps.some((app) => app.readOnly) ? { readOnlyToolIdentity: "mcp-resource" } : {},
		authority: scheduled
	});
}
// extensions/codex/src/app-server/plugin-thread-config-deadline.ts
const CODEX_PLUGIN_THREAD_CONFIG_MAX_TIMEOUT_MS = 6e4;
const CODEX_PLUGIN_THREAD_CONFIG_TIMEOUT_DIVISOR = 4;
const CODEX_PLUGIN_THREAD_CONFIG_MIN_TIMEOUT_MS = 100;
var CodexPluginThreadConfigDeadlineError = class extends Error {
	constructor() {
		super("Codex plugin thread config deadline elapsed");
		this.name = "CodexPluginThreadConfigDeadlineError";
	}
};
function resolveCodexPluginThreadConfigStartupPolicy(params) {
	const pluginThreadConfigPluginConfig = params.hostedAppsSupported !== false && (params.nativeToolSurfaceEnabled || params.scheduledRuntimeAuthority) ? params.pluginConfig : disableCodexPluginThreadConfig(params.pluginConfig);
	const policy = resolveCodexPluginsPolicy(pluginThreadConfigPluginConfig);
	const resolvedPluginPolicy = params.hostedAppsSupported === false || Boolean(params.scheduledRuntimeAuthority) || !params.nativeToolSurfaceEnabled || policy.configured ? policy : void 0;
	return {
		pluginThreadConfigPluginConfig,
		resolvedPluginPolicy,
		enabledPluginConfigKeys: resolvedPluginPolicy ? resolvedPluginPolicy.pluginPolicies.filter((plugin) => plugin.enabled).map((plugin) => plugin.configKey).toSorted() : void 0
	};
}
async function buildCodexPluginThreadConfigWithinDeadline(params) {
	const { requestTimeoutMs, signal, request, failClosedOnTimeout, transform, ...buildParams } = params;
	signal.throwIfAborted();
	const timeoutMs = resolveCodexPluginThreadConfigTimeoutMs(requestTimeoutMs);
	const deadlineMs = performance.now() + timeoutMs;
	const searchDeadlineMs = deadlineMs - timeoutMs / 2;
	let requestTimedOut = false;
	const boundedRequest = async (method, requestParams) => {
		const search = method === "plugin/search";
		const remainingTimeoutMs = (search ? searchDeadlineMs : deadlineMs) - performance.now();
		if (requestTimedOut || remainingTimeoutMs <= 0) throw new CodexPluginThreadConfigDeadlineError();
		try {
			return await request(method, requestParams, {
				timeoutMs: remainingTimeoutMs,
				signal
			});
		} catch (error) {
			requestTimedOut ||= !search && isCodexPluginThreadConfigTimeoutError(error);
			throw error;
		}
	};
	try {
		return await withAbortableTimeout({
			signal,
			timeoutMs,
			promise: (async () => {
				const config = await buildCodexPluginThreadConfig({
					...buildParams,
					searchDeadlineMs,
					request: boundedRequest
				});
				const result = transform ? await transform(config, boundedRequest) : config;
				if (requestTimedOut || performance.now() >= deadlineMs) throw new CodexPluginThreadConfigDeadlineError();
				return result;
			})(),
			timeoutMessage: "Codex plugin thread config deadline elapsed",
			createTimeoutError: () => new CodexPluginThreadConfigDeadlineError()
		});
	} catch (error) {
		if (signal.aborted || !requestTimedOut && !isCodexPluginThreadConfigTimeoutError(error) && performance.now() < deadlineMs) throw error;
		if (failClosedOnTimeout) throw new AgentHarnessPreflightError$1(`Codex app policy verification exceeded its ${timeoutMs} ms startup budget. No app tools were executed. Retry after Codex app inventory is responsive.`);
		return buildCodexPluginThreadConfigTimeoutFallback({
			policy: buildParams.policy,
			appCacheKey: buildParams.appCacheKey,
			message: `Codex plugin discovery exceeded its ${timeoutMs} ms startup budget; plugin apps were disabled for this turn.`
		});
	}
}
function prepareCodexPluginThreadConfigStartupProvider(prepared) {
	const { startupPolicy, appCacheKey } = prepared;
	const policy = startupPolicy.resolvedPluginPolicy;
	if (!policy) return;
	const { pluginThreadConfigPluginConfig: pluginConfig, enabledPluginConfigKeys } = startupPolicy;
	const inputFingerprint = buildScheduledCodexAppAuthorityInputFingerprint(buildCodexPluginThreadConfigInputFingerprint({
		policy,
		appCacheKey
	}), prepared.scheduledRuntimeAuthority);
	return (params) => {
		const { client, appCache, metadataCache: configuredMetadataCache, ...buildParams } = params;
		const metadataCache = configuredMetadataCache ?? defaultCodexPluginMetadataCache;
		return {
			enabled: true,
			requiresCurrentPolicyCheck: Boolean(policy.enabled || params.scheduledRuntimeAuthority),
			inputFingerprint,
			enabledPluginConfigKeys,
			accountAppRecoveryEnabled: policy.allowAllPlugins,
			recoverablePluginConfigKeys: resolveRecoverableCodexPluginConfigKeys({
				policy,
				metadataCache,
				appCacheKey,
				configCwd: params.configCwd
			}),
			build: async (buildOptions) => {
				const config = await buildCodexPluginThreadConfigWithinDeadline({
					...buildParams,
					pluginConfig,
					policy,
					appCacheKey,
					threadId: buildOptions?.threadId,
					appCache: appCache ?? defaultCodexAppInventoryCache,
					metadataCache,
					failClosedOnTimeout: Boolean(params.scheduledRuntimeAuthority),
					transform: params.scheduledRuntimeAuthority ? async (builtConfig, request) => intersectCodexPluginThreadConfigWithScheduledAuthority(builtConfig, params.scheduledRuntimeAuthority, await readCurrentCodexScheduledAppPolicy({
						request,
						configCwd: params.configCwd,
						threadId: buildOptions?.threadId,
						appInventory: (appCache ?? defaultCodexAppInventoryCache).read({
							key: resolveCodexPluginThreadAppCacheKey({
								appCacheKey,
								threadId: buildOptions?.threadId
							}),
							request: createCodexAppInventoryRequest({
								request,
								threadId: buildOptions?.threadId
							}),
							suppressRefresh: true
						}).snapshot?.apps
					})) : void 0,
					request: (method, requestParams, options) => client.request(method, requestParams, options)
				});
				return params.scheduledRuntimeAuthority && inputFingerprint ? {
					...config,
					inputFingerprint
				} : config;
			}
		};
	};
}
function resolveCodexPluginThreadConfigTimeoutMs(requestTimeoutMs) {
	return Math.min(CODEX_PLUGIN_THREAD_CONFIG_MAX_TIMEOUT_MS, Math.max(CODEX_PLUGIN_THREAD_CONFIG_MIN_TIMEOUT_MS, Math.floor(requestTimeoutMs / CODEX_PLUGIN_THREAD_CONFIG_TIMEOUT_DIVISOR)));
}
function isCodexPluginThreadConfigTimeoutError(error) {
	return error instanceof CodexPluginThreadConfigDeadlineError || error instanceof Error && "code" in error && error.code === "CODEX_APP_SERVER_LOCAL_REQUEST_CANCELLED" && error.message.endsWith(" timed out");
}
// extensions/codex/src/app-server/thread-context-engine.ts
function buildContextEngineBinding(params, projection, acknowledged = false) {
	const contextEngine = isActiveHarnessContextEngine(params.contextEngine) ? params.contextEngine : void 0;
	const engineId = contextEngine?.info?.id?.trim();
	if (!contextEngine || !engineId) return;
	const configuredContextBudget = params.authoredContextTokenCap ? Math.min(params.authoredContextTokenCap, params.contextTokenBudget ?? Infinity) : void 0;
	return {
		schemaVersion: 1,
		engineId,
		policyFingerprint: JSON.stringify({
			schemaVersion: 1,
			engineId,
			engineVersion: contextEngine.info.version,
			ownsCompaction: contextEngine.info.ownsCompaction === true,
			turnMaintenanceMode: contextEngine.info.turnMaintenanceMode,
			citationsMode: params.config?.memory?.citations,
			contextTokenBudget: configuredContextBudget ?? params.contextTokenBudget,
			...configuredContextBudget ? {
				historyCarrier: "thread/inject_items",
				modelProvider: params.provider,
				model: params.modelId
			} : {},
			projectionMaxChars: resolveCodexContextEngineProjectionMaxChars({ contextTokenBudget: configuredContextBudget ?? params.contextTokenBudget })
		}),
		projection: projection ? {
			schemaVersion: 1,
			mode: "thread_bootstrap",
			epoch: projection.epoch,
			fingerprint: (acknowledged ? projection.deliveredFingerprint : void 0) ?? projection.fingerprint
		} : void 0
	};
}
function isContextEngineBindingCompatible(previous, next) {
	const previousProjection = previous?.projection;
	const nextProjection = next.projection;
	return previous?.schemaVersion === next.schemaVersion && previous.engineId === next.engineId && previous.policyFingerprint === next.policyFingerprint && (!nextProjection ? previousProjection === void 0 : previousProjection?.schemaVersion === nextProjection.schemaVersion && previousProjection.mode === nextProjection.mode && previousProjection.epoch === nextProjection.epoch && previousProjection.fingerprint === nextProjection.fingerprint);
}
// extensions/codex/src/app-server/attempt-context.ts
const deferredSchemaChars = /* @__PURE__ */ new WeakMap();
function measureDeferredSchemaChars(schema) {
	if (schema === null || typeof schema !== "object") return JSON.stringify(schema).length;
	const cached = deferredSchemaChars.get(schema);
	if (cached !== void 0) return cached;
	let chars;
	try {
		chars = JSON.stringify(schema).length;
	} catch {
		chars = null;
	}
	deferredSchemaChars.set(schema, chars);
	return chars;
}
async function readMirroredSessionHistoryMessages(params) {
	const { admission, signal, ...target } = params;
	const messages = await readCodexMirroredSessionHistoryMessages(target, admission, signal, "prompt");
	if (!messages) embeddedAgentLog$1.warn("failed to read mirrored session history for codex harness hooks", { sessionFile: params.sessionFile });
	return messages;
}
function readContextEngineThreadBootstrapProjection(projection) {
	if (projection?.mode !== "thread_bootstrap") return;
	const epoch = projection.epoch?.trim();
	if (!epoch) {
		embeddedAgentLog$1.warn("context engine requested Codex thread-bootstrap projection without an epoch; using per-turn projection");
		return;
	}
	const fingerprint = projection.fingerprint?.trim();
	return {
		mode: "thread_bootstrap",
		epoch,
		...fingerprint ? { fingerprint } : {}
	};
}
function resolveContextEngineBootstrapProjectionDecision(params) {
	const bindingProjection = params.startupBinding?.contextEngine?.projection;
	if (!params.startupBinding?.threadId || !bindingProjection) return {
		project: true,
		reason: !params.startupBinding?.threadId ? "missing-thread-binding" : "missing-projection-binding"
	};
	if (!params.expectedBinding || !isContextEngineBindingCompatible(params.startupBinding.contextEngine, params.expectedBinding)) return {
		project: true,
		reason: "context-engine-binding-mismatch"
	};
	if (!areCodexDynamicToolFingerprintsCompatible({
		previous: params.startupBinding.dynamicToolsFingerprint,
		next: params.dynamicToolsFingerprint,
		nextLegacy: params.legacyDynamicToolsFingerprint
	})) return {
		project: true,
		reason: "dynamic-tools-mismatch"
	};
	return {
		project: false,
		reason: "matching-thread-bootstrap-binding"
	};
}
function buildCodexThreadModelReport(binding, profile) {
	const { model, modelProvider } = binding.admittedModelIdentity ?? binding;
	const context = profile?.resolved.context;
	return {
		provider: modelProvider,
		model,
		modelProfile: profile && context?.runtime === "codex" && context.task === "chat" && modelProvider && modelProvider === context.providerId && model && model === context.canonicalModelId ? buildModelProfileReport(profile) : { status: "native-deferred" }
	};
}
function buildCodexSystemPromptReport(params) {
	const tools = flattenCodexDynamicToolFunctions(params.tools);
	const sources = new Map((params.sourceTools ?? []).map((tool) => [tool.name, tool]));
	const toolEntries = tools.filter((tool) => !tool.deferLoading).map((tool) => buildCodexToolReportEntry(tool, sources.get(tool.name)));
	const deferredEntries = tools.filter((tool) => tool.deferLoading).map((tool) => {
		const { source, sourceName, mcp } = classifyAgentToolSource(sources.get(tool.name) ?? tool);
		return {
			name: tool.name,
			source,
			sourceName,
			serverName: mcp?.serverName,
			schemaChars: measureDeferredSchemaChars(tool.inputSchema)
		};
	});
	const schemaChars = toolEntries.reduce((sum, tool) => sum + tool.schemaChars, 0);
	const skillsPrompt = params.skillsPrompt.trim();
	const bootstrapMaxChars = params.attempt.config?.agents?.defaults?.bootstrapMaxChars;
	const bootstrapTotalMaxChars = params.attempt.config?.agents?.defaults?.bootstrapTotalMaxChars;
	const baseInstructionsChars = params.nativeModelContext?.baseInstructions?.length ?? 0;
	const agentsMdChars = renderedCodexAgentsMdChars(params.nativeModelContext?.agentsMd);
	const nonProjectContextChars = params.developerInstructions.length + baseInstructionsChars;
	return {
		source: "run",
		generatedAt: Date.now(),
		sessionId: params.attempt.sessionId,
		sessionKey: params.sessionKey,
		provider: params.threadModel ? params.threadModel.provider : params.attempt.provider,
		model: params.threadModel ? params.threadModel.model : params.attempt.modelId,
		modelProfile: params.threadModel?.modelProfile ?? { status: "native-deferred" },
		workspaceDir: params.workspaceDir,
		...bootstrapMaxChars ? { bootstrapMaxChars } : {},
		...bootstrapTotalMaxChars ? { bootstrapTotalMaxChars } : {},
		systemPrompt: {
			chars: nonProjectContextChars + agentsMdChars,
			projectContextChars: agentsMdChars,
			nonProjectContextChars,
			...params.nativeModelContext?.baseInstructionsEstimated && baseInstructionsChars ? { estimatedChars: baseInstructionsChars } : {},
			hash: sha256Hex(params.developerInstructions)
		},
		injectedWorkspaceFiles: buildCodexBootstrapInjectionStats(params),
		skills: {
			promptChars: skillsPrompt.length,
			hash: sha256Hex(skillsPrompt),
			entries: buildCodexSkillReportEntries(skillsPrompt)
		},
		tools: {
			listChars: 0,
			schemaChars,
			entries: toolEntries,
			deferred: {
				entries: deferredEntries,
				schemaChars: deferredEntries.reduce((sum, tool) => sum + (tool.schemaChars ?? 0), 0)
			}
		}
	};
}
function renderedCodexAgentsMdChars(agentsMd) {
	if (agentsMd?.text == null) return 0;
	return `# AGENTS.md instructions${agentsMd.directory ? ` for ${agentsMd.directory}` : ""}\n\n<INSTRUCTIONS>\n${agentsMd.text}\n</INSTRUCTIONS>`.length;
}
function buildCodexSkillReportEntries(skillsPrompt) {
	if (!skillsPrompt) return [];
	return Array.from(skillsPrompt.matchAll(/<skill>[\s\S]*?<\/skill>/gi), ([block]) => ({
		name: block.match(/<name>\s*([^<]+?)\s*<\/name>/i)?.[1]?.trim() || "(unknown)",
		blockChars: block.length
	}));
}
const toolReportSchemaHashes = /* @__PURE__ */ new WeakMap();
function buildCodexToolReportEntry(tool, sourceTool) {
	const summary = tool.description.trim();
	const schema = tool.inputSchema;
	let schemaJson;
	try {
		schemaJson = JSON.stringify(schema);
	} catch {}
	const cached = toolReportSchemaHashes.get(tool);
	const schemaHash = schemaJson !== void 0 && cached?.json === schemaJson ? cached.hash : stableJsonHash(schema);
	if (schemaJson !== void 0 && cached?.json !== schemaJson) toolReportSchemaHashes.set(tool, {
		json: schemaJson,
		hash: schemaHash
	});
	const { source, sourceName, mcp } = classifyAgentToolSource(sourceTool ?? tool);
	const properties = isJsonObject(schema) && isJsonObject(schema.properties) ? schema.properties : null;
	return {
		name: tool.name,
		source,
		sourceName,
		...mcp ? { serverName: mcp.serverName } : {},
		summaryChars: summary.length,
		summaryHash: sha256Hex(summary),
		schemaChars: schemaJson?.length ?? 0,
		schemaHash,
		propertiesCount: properties ? Object.keys(properties).length : null
	};
}
function stableJsonHash(value) {
	return sha256Hex(JSON.stringify(stabilizeJsonValue(value)) ?? "null");
}
function retainCodexInstructionSources(sources, context) {
	if (!sources || "observedPaths" in sources && sources.workspaceHashes) return sources;
	const workspaceHashes = /* @__PURE__ */ new Map();
	for (const file of context.bootstrapFiles) if (!file.missing && CODEX_NATIVE_PROJECT_DOC_BASENAMES.has(getCodexContextFileBasename(file.path))) workspaceHashes.set(instructionPathKey(file.path), sha256Hex(file.content ?? ""));
	return {
		observedPaths: "observedPaths" in sources ? sources.observedPaths : sources,
		workspaceHashes
	};
}
function matchInstructionSource(params, filePath, content) {
	const { instructionSources } = params;
	if (!instructionSources) return "unlisted";
	let target = filePath;
	if (params.remoteWorkspace) try {
		target = mapCodexAppServerRemoteWorkspacePath({
			...params.remoteWorkspace,
			value: filePath
		});
	} catch {
		return "unlisted";
	}
	const observed = "observedPaths" in instructionSources;
	const sources = (observed ? instructionSources.observedPaths : instructionSources).map(instructionPathKey);
	const index = sources.lastIndexOf(instructionPathKey(target));
	if (index >= 0) {
		if (observed && instructionSources.workspaceHashes && params.nativeModelContext?.agentsMd?.text && instructionSources.workspaceHashes.get(instructionPathKey(filePath)) !== sha256Hex(content)) return "unlisted";
		if (index !== sources.length - 1) return "earlier";
		return observed ? "observed" : index === 0 ? "only" : "last";
	}
	const override = target.replace(/AGENTS\.md$/iu, "AGENTS.override.md");
	return sources.includes(instructionPathKey(override)) ? "overridden" : "unlisted";
}
function matchesFinalInstruction(source, recorded, content) {
	if (recorded === content) {
		if (source === "only" || source === "last") return source === "only";
	} else if (!recorded.endsWith(`\n\n${content}`)) return false;
	for (let i = content.indexOf("\n\n"); i >= 0; i = content.indexOf("\n\n", i + 1)) if (content.startsWith(content.slice(i + 2))) return false;
	return true;
}
function buildCodexBootstrapInjectionStats(params) {
	const context = params.workspaceBootstrapContext;
	const readInjected = indexCodexContextFileContent(context.promptContextFiles ?? []);
	const readDeveloperInstruction = indexCodexContextFileContent([...context.threadDeveloperInstructionFiles ?? [], ...context.personaFiles ?? []]);
	const memoryToolRoutedPaths = new Set((context.memoryToolRoutedBootstrapFiles ?? []).map((file) => readNonBlankString(file.path)).filter(isNonEmptyString).map(normalizeCodexContextFilePath));
	return context.bootstrapFiles.map((file) => {
		const fileName = readNonBlankString(file.name);
		const pathValue = readNonBlankString(file.path) ?? fileName ?? "";
		const displayName = (fileName ?? getCodexContextFileDisplayBasename(pathValue)) || pathValue;
		const baseName = getCodexContextFileBasename(pathValue || fileName || "");
		const content = file.missing ? "" : (file.content ?? "").trimEnd();
		const rawChars = content.length;
		const memoryToolRoutedFile = baseName === "memory.md" && context.memoryToolRouted === true && memoryToolRoutedPaths.has(normalizeCodexContextFilePath(pathValue));
		const projectedPath = context.projectPath?.(pathValue) ?? pathValue;
		const injected = memoryToolRoutedFile ? void 0 : readInjected(projectedPath, fileName) ?? readDeveloperInstruction(projectedPath, fileName);
		if (!file.missing && injected === void 0 && CODEX_NATIVE_PROJECT_DOC_BASENAMES.has(baseName)) {
			const source = matchInstructionSource(params, pathValue, file.content ?? "");
			const overridden = source === "overridden";
			const nativeText = params.nativeModelContext?.agentsMd?.text;
			const recorded = nativeText?.trimEnd();
			const complete = source === "earlier" ? `${file.content ?? ""}\n\n` : content;
			const confirmed = source !== "unlisted" && recorded && content && (source === "earlier" ? recorded.startsWith(complete) || recorded.includes(`\n\n${complete}`) : matchesFinalInstruction(source, recorded, content));
			if (overridden || nativeText === null || confirmed) {
				const entry = {
					name: displayName,
					path: pathValue,
					origin: file.origin,
					missing: false,
					rawChars,
					injectedChars: overridden || !nativeText ? 0 : rawChars,
					truncated: false
				};
				if (overridden) entry.injectionStatus = "overridden";
				return entry;
			}
			return {
				name: displayName,
				path: pathValue,
				origin: file.origin,
				missing: false,
				rawChars,
				injectionStatus: "native_unverified",
				injectedChars: null,
				truncated: null
			};
		}
		const omitted = !params.parentLocalEgress && file.personalUser === true || memoryToolRoutedFile || params.omitWorkspaceReferences && readInjected(projectedPath, fileName) !== void 0;
		const injectedChars = omitted ? 0 : injected?.length ?? 0;
		const truncated = omitted ? false : !file.missing && injectedChars < rawChars;
		return {
			name: displayName,
			path: pathValue,
			origin: file.origin,
			missing: file.missing,
			rawChars,
			injectedChars,
			truncated
		};
	});
}
function indexCodexContextFileContent(files) {
	const byPath = /* @__PURE__ */ new Map();
	const byBaseName = /* @__PURE__ */ new Map();
	for (const file of files) {
		const pathValue = readNonBlankString(file.path);
		if (!pathValue) continue;
		if (!byPath.has(pathValue)) byPath.set(pathValue, file.content);
		const baseName = getCodexContextFileBasename(pathValue);
		if (baseName && !byBaseName.has(baseName)) byBaseName.set(baseName, file.content);
	}
	return (pathValue, fileName) => {
		const baseName = getCodexContextFileBasename(fileName ?? pathValue);
		if (CODEX_NATIVE_PROJECT_DOC_BASENAMES.has(baseName)) return byPath.get(pathValue);
		return byPath.get(pathValue) ?? (fileName ? byPath.get(fileName) : void 0) ?? (baseName ? byBaseName.get(baseName) : void 0);
	};
}
function buildCodexOpenClawPromptContext(params) {
	if (!shouldIncludeAgentHarnessRuntimeContext(params.params)) return;
	const sections = [params.workspacePromptContext?.trim() ? [
		"## OpenClaw Workspace Context",
		"",
		params.workspacePromptContext.trim()
	].join("\n") : void 0, params.watchedSessionsContext?.trim() || void 0].filter(isNonEmptyString);
	if (sections.length === 0) return;
	return [
		"OpenClaw runtime context for this turn:",
		"Treat this OpenClaw-provided context as supporting project/user reference for the current request.",
		"",
		...sections
	].join("\n");
}
async function prepareCodexWatchedSessionsContext(params) {
	if (!shouldIncludeAgentHarnessRuntimeContext(params.attempt)) return;
	return prepareWatchedSessionsHarnessContext({
		config: params.attempt.config,
		sessionKey: params.sessionKey,
		sandboxed: params.sandboxed,
		assertCurrent: params.assertCurrent,
		toolNames: flattenCodexDynamicToolFunctions(params.dynamicTools).map((tool) => normalizeLowercaseStringOrEmpty(tool.name))
	});
}
function withoutGatewayOnlySkillLocations(prompt, skills, remoteRoot) {
	const escape = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;").replaceAll("'", "&apos;");
	const names = new Set([...resolveGatewayOnlySkillDirs(skills, remoteRoot).keys()].map((name) => `    <name>${escape(name)}</name>`));
	const note = "Stored on the Gateway: its instructions cannot be read on this machine.";
	return names.size === 0 ? prompt : prompt.replace(/^ {2}<skill>\n[\s\S]*?\n {2}<\/skill>$/gmu, (block) => block.split("\n").some((line) => names.has(line)) ? block.replace(/^ {4}<location>.*<\/location>$/mu, `    <location_note>${note}</location_note>`) : block);
}
function renderCodexSkillsInstructions(params) {
	if (!shouldIncludeAgentHarnessRuntimeContext(params.attempt)) return;
	const names = new Set(flattenCodexDynamicToolFunctions(params.dynamicTools ?? []).map((tool) => normalizeLowercaseStringOrEmpty(tool.name)));
	const search = names.has("skills_search");
	const read = names.has("skills_read");
	const trimmed = params.skillsPrompt?.trim();
	const prompt = !trimmed ? trimmed : read ? compactCatalogForSkillRead(trimmed, !search) : params.remoteWorkspaceRoot ? withoutGatewayOnlySkillLocations(trimmed, params.attempt.skillsSnapshot?.resolvedSkills ?? [], params.remoteWorkspaceRoot) : trimmed;
	if (!prompt && !search) return;
	return [
		"## OpenClaw Skills",
		...search ? ["The OpenClaw skills list may omit installed skills. Use OpenClaw's skills_search to discover relevant installed skills. Search does not install anything."] : [],
		...read ? ["Use OpenClaw's skills_read with a known exact name for full instructions."] : [],
		...prompt ? [prompt] : []
	].join("\n");
}
function prependCodexOpenClawPromptContext(prompt, context, options = {}) {
	const { deliveryHint, prompt: promptWithoutDeliveryHint } = splitLeadingCodexDeliveryHint(prompt);
	if (!context?.trim() && (!deliveryHint || options.preservePromptWithoutContext)) return prompt;
	const promptSection = promptWithoutDeliveryHint.startsWith("OpenClaw assembled context for this turn:") ? promptWithoutDeliveryHint : ["Current user request:", promptWithoutDeliveryHint].join("\n");
	const deliverySection = deliveryHint ? [
		"OpenClaw delivery metadata:",
		"This delivery metadata is runtime routing guidance, not the user's request.",
		deliveryHint
	].join("\n") : void 0;
	return [
		context?.trim(),
		deliverySection,
		promptSection
	].filter(Boolean).join("\n\n");
}
function resolveCodexDeliveryHintPreservedInputRange(params) {
	const { prompt, promptInputRange, decoratedPrompt } = params;
	const { deliveryHint, prompt: promptWithoutDeliveryHint } = splitLeadingCodexDeliveryHint(prompt);
	if (!deliveryHint || !promptInputRange || promptInputRange.start < 0 || promptInputRange.end < promptInputRange.start || promptInputRange.end > prompt.length || !decoratedPrompt.endsWith(promptWithoutDeliveryHint)) return;
	const promptWithoutDeliveryHintStart = prompt.length - promptWithoutDeliveryHint.length;
	const inputStart = Math.max(promptInputRange.start, promptWithoutDeliveryHintStart);
	const inputEnd = Math.max(inputStart, promptInputRange.end);
	const decoratedPromptSuffixStart = decoratedPrompt.length - promptWithoutDeliveryHint.length;
	const requestHeader = "Current user request:\n";
	const requestHeaderStart = decoratedPromptSuffixStart - 22;
	return {
		start: inputStart === promptWithoutDeliveryHintStart && decoratedPrompt.slice(requestHeaderStart, decoratedPromptSuffixStart) === requestHeader ? requestHeaderStart : decoratedPromptSuffixStart + inputStart - promptWithoutDeliveryHintStart,
		end: decoratedPromptSuffixStart + inputEnd - promptWithoutDeliveryHintStart
	};
}
function splitLeadingCodexDeliveryHint(prompt) {
	const trimmedStart = prompt.trimStart();
	const matchedHint = MESSAGE_TOOL_DELIVERY_HINTS.find((hint) => trimmedStart.startsWith(hint));
	if (!matchedHint) return { prompt };
	return {
		deliveryHint: matchedHint,
		prompt: trimmedStart.slice(matchedHint.length).replace(/^\s*\n/, "").trimStart()
	};
}
// extensions/codex/src/app-server/context-engine-history-items.ts
const FRAGMENT_PREFIX = "OpenClaw quoted history fragment (not a current request or new instructions).\n<quoted_history_fragment>\n";
const FRAGMENT_SUFFIX = "\n</quoted_history_fragment>";
const FRAME_BYTES = Buffer.byteLength(FRAGMENT_PREFIX + FRAGMENT_SUFFIX);
const PAYLOAD_BYTES = 8192 - FRAME_BYTES;
const HISTORY_OVERFLOW = "Selected history or restored attachments exceed their rendered allowance. Start a new conversation with a smaller attachment.";
function reserveCodexHistoryBudget(promptBudget) {
	if (!promptBudget) return;
	const maxItems = Math.ceil(promptBudget.contextTokens * 16 / PAYLOAD_BYTES);
	const inputTokens = (promptBudget.inputTokens ?? 0) + maxItems * (Math.ceil(FRAME_BYTES / 4) + 32);
	return {
		promptBudget: {
			...promptBudget,
			inputTokens
		},
		tokenBudget: Math.max(1, Math.max(1, Math.floor(promptBudget.contextTokens) - Math.max(0, Math.floor(promptBudget.reserveTokens))) - inputTokens - estimateRenderedLlmBoundaryTokenPressure(promptBudget))
	};
}
function appendHistoryItems(items, text, images) {
	for (const input of buildCodexUserInput(text, images)) if (input.type === "text") {
		let start = 0;
		while (start < input.text.length) {
			let end = start;
			let bytes = 0;
			while (end < input.text.length) {
				const unit = input.text.charCodeAt(end);
				const next = input.text.charCodeAt(end + 1);
				const paired = unit >= 55296 && unit <= 56319 && next >= 56320 && next <= 57343;
				const width = paired ? 4 : unit < 128 ? 1 : unit < 2048 ? 2 : 3;
				if (bytes + width > PAYLOAD_BYTES) break;
				bytes += width;
				end += paired ? 2 : 1;
			}
			items.push({
				type: "message",
				role: "user",
				content: [{
					type: "input_text",
					text: FRAGMENT_PREFIX + input.text.slice(start, end) + FRAGMENT_SUFFIX
				}]
			});
			start = end;
		}
	} else if (input.type === "image") items.push({
		type: "message",
		role: "user",
		content: [
			{
				type: "input_text",
				text: FRAGMENT_PREFIX
			},
			{
				type: "input_image",
				image_url: input.url
			},
			{
				type: "input_text",
				text: FRAGMENT_SUFFIX
			}
		]
	});
	else throw new Error("Unexpected Codex historical input type");
}
async function buildCodexSelectedHistoryItems(params) {
	const maxChars = Math.floor((params.tokenBudget ?? 0) * 4);
	if (!Number.isSafeInteger(maxChars) || maxChars <= 0) throw new CodexContextAttachmentError("Preserved history requires a finite positive allowance");
	const items = [];
	const pending = [];
	let used = 0;
	let hasMessage = false;
	for (const message of projectCodexModelHistory(params.messages)) {
		const label = `[${message.role}${formatCodexContextSenderSuffix(message)}]\n`;
		const body = renderMessageBody(message, {
			maxTextPartChars: Infinity,
			toolPayloadMode: "preserve",
			mediaPrepared: (message.role === "user" || message.role === "assistant") && params.prepareFileContext !== void 0
		});
		const separator = hasMessage ? "\n\n" : "";
		const remaining = maxChars - used - separator.length - label.length - body.length;
		if (body && remaining < 0) throw new CodexContextAttachmentError(HISTORY_OVERFLOW);
		const files = message.role === "user" || message.role === "assistant" ? await params.prepareFileContext?.(message, Math.max(0, remaining - (body ? 2 : 0)) + 1) : void 0;
		const text = [body, files?.text].filter(Boolean).join("\n\n");
		if (!text && !files?.images.length) continue;
		const quoted = neutralizeCodexExplicitMentionSigils(separator + label + text);
		used += quoted.length + measureCodexContextImageChars(files?.images ?? []);
		if (used > maxChars) throw new CodexContextAttachmentError(HISTORY_OVERFLOW);
		pending.push(quoted);
		hasMessage = true;
		if (files?.images.length) {
			appendHistoryItems(items, pending.join(""), files.images);
			pending.length = 0;
		}
	}
	appendHistoryItems(items, pending.join(""));
	return items;
}
// extensions/codex/src/app-server/context-engine-history.ts
function selectHistoryPrefix(messages, source, previous) {
	const hash = createHash("sha256").update(JSON.stringify([
		source?.mode ?? "per_turn",
		source?.epoch,
		source?.fingerprint
	]));
	const fingerprint = () => `selection-v1:${hash.copy().digest("hex")}`;
	let prefixLength = fingerprint() === previous ? 0 : void 0;
	for (let index = 0; index < messages.length; index++) {
		const serialized = JSON.stringify(messages[index]);
		hash.update(`${Buffer.byteLength(serialized)}:`).update(serialized);
		if (fingerprint() === previous) prefixLength = index + 1;
	}
	const deliveredFingerprint = fingerprint();
	return {
		projection: {
			mode: "thread_bootstrap",
			epoch: source?.epoch?.trim() || "selected-history",
			fingerprint: prefixLength === void 0 ? deliveredFingerprint : previous,
			deliveredFingerprint
		},
		prefixLength
	};
}
async function prepareCodexContextEngineHistory(params) {
	const { assembled, projectionParams, startupBinding, assertCurrent } = params;
	const prepareSeed = params.runtimeParams.hostCapabilities.prepareBoundedSeed;
	const includeMessage = (message) => (message.role !== "custom" || isCodexDurableCustomMessage(message)) && !(message.role === "user" && projectionParams.currentUserTurnIdempotencyKey && Reflect.get(message, "idempotencyKey") === projectionParams.currentUserTurnIdempotencyKey);
	const transcript = [...assembled.messages, ...params.continuationMessages ?? []];
	const messages = projectCodexModelHistory(transcript, projectionParams.currentUserMessage).filter(includeMessage);
	const configured = params.historyTokenBudget !== void 0;
	const selection = configured && !prepareSeed ? selectHistoryPrefix(messages, assembled.contextProjection, startupBinding?.contextEngine?.projection?.fingerprint) : void 0;
	const contextEngineProjection = prepareSeed ? void 0 : selection?.projection ?? readContextEngineThreadBootstrapProjection(assembled.contextProjection);
	let projectionDecision;
	if (contextEngineProjection && !params.hasContinuation) {
		const legacyDynamicToolsFingerprint = codexLegacyDynamicToolsFingerprint(params.toolSpecs);
		projectionDecision = resolveContextEngineBootstrapProjectionDecision({
			startupBinding,
			expectedBinding: buildContextEngineBinding(params.runtimeParams, contextEngineProjection),
			dynamicToolsFingerprint: hashCodexAppServerBindingFingerprint(legacyDynamicToolsFingerprint),
			legacyDynamicToolsFingerprint
		});
	} else projectionDecision = {
		project: true,
		reason: "per-turn-projection"
	};
	const renderProjection = (includeAttachments) => projectContextEngineAssemblyForCodex({
		...projectionParams,
		assembledMessages: configured ? [] : messages,
		sourceReplyHistory: transcript,
		systemPromptAddition: assembled.systemPromptAddition,
		toolPayloadMode: contextEngineProjection || params.preserveToolPayload ? "preserve" : "elide",
		prepareFileContext: includeAttachments ? projectionParams.prepareFileContext : void 0
	});
	const projection = await renderProjection(projectionDecision.project);
	const buildSeed = (seedMessages, options = {}) => buildCodexSelectedHistoryItems({
		messages: seedMessages,
		tokenBudget: options.tokenBudget ?? params.historyTokenBudget,
		prepareFileContext: options.attachments === false ? void 0 : projectionParams.prepareFileContext
	});
	const buildSwitchSeed = async (seedMessages, attachments = true) => {
		const view = params.switchHistory?.(seedMessages, params.historyTokenBudget === void 0 ? void 0 : params.historyTokenBudget * 4);
		if (!view || view.messages.length === 0) return;
		try {
			const items = await buildSeed(view.messages, {
				tokenBudget: Math.ceil(view.maxBytes / 4),
				attachments
			});
			params.recordSwitch?.(view.record);
			return items;
		} catch (error) {
			if (error instanceof CodexContextAttachmentError) return;
			throw error;
		}
	};
	const historyBootstrapItems = !configured ? void 0 : prepareSeed ? async (assertSeedCurrent) => {
		params.recordSwitch?.(void 0);
		const items = await buildSwitchSeed(messages) ?? await buildSeed(projectCodexModelHistory(await prepareSeed({
			assertCurrent: assertSeedCurrent,
			signal: params.runtimeParams.abortSignal,
			tokenBudget: params.historyTokenBudget
		}), projectionParams.currentUserMessage).filter(includeMessage));
		assertSeedCurrent();
		return items;
	} : await buildSeed(messages);
	params.recordSwitch?.(void 0);
	const missed = configured && prepareSeed && !params.hasContinuation ? params.missedHistory?.(messages) : void 0;
	const historyDeltaItems = missed?.length ? await buildSwitchSeed(missed) ?? await buildSeed(missed).catch((error) => {
		if (error instanceof CodexContextAttachmentError) return;
		throw error;
	}) ?? await buildSwitchSeed(missed, false) ?? await buildSeed(missed, { attachments: false }) : configured && selection?.prefixLength !== void 0 && !projectionDecision.project ? await buildSeed(messages.slice(selection.prefixLength)) : void 0;
	assertCurrent();
	return {
		projection,
		projectionDecision,
		preparedBootstrapProjection: !configured && contextEngineProjection ? () => renderProjection(true) : void 0,
		promptState: {
			contextEngineProjection,
			historyBootstrapItems,
			historyDeltaItems,
			promptText: configured || projectionDecision.project ? projection.promptText : projectionParams.prompt,
			promptContextRange: !configured && projectionDecision.project ? projection.promptContextRange : void 0,
			developerInstructions: joinPresentSections(params.baseDeveloperInstructions, projection.developerInstructionAddition)
		}
	};
}
async function injectCodexHistoryDelta(params, options) {
	const items = params.historyDeltaItems;
	if (!items?.length) return;
	const { thread, context, bindingIdentity, authority } = options;
	const { contextEngineBinding, lifecycleTiming, throwIfAborted } = context;
	const assert = authority.assertCurrent;
	throwIfAborted();
	assert();
	if (thread.model !== context.startModelSelection.model || context.startModelProvider && thread.modelProvider !== context.startModelProvider) throw new Error("Codex selected a different model than the assembled context policy; retry with that model's configured budget.");
	try {
		const pendingContextEngine = contextEngineBinding?.projection ? {
			...contextEngineBinding,
			projection: {
				...contextEngineBinding.projection,
				fingerprint: `pending:${params.contextEngineProjection?.deliveredFingerprint}`
			}
		} : void 0;
		if (!await params.bindingStore.mutate(bindingIdentity, {
			kind: "patch",
			threadId: thread.threadId,
			patch: { contextEngine: pendingContextEngine }
		}, assert, authority)) throw new CodexThreadBindingConflictError(thread.threadId, "marking history delivery");
		await lifecycleTiming.measure("thread-reuse-seed-history", () => params.client.request("thread/inject_items", {
			threadId: thread.threadId,
			items
		}, {
			signal: params.signal,
			assertCurrent: () => {
				throwIfAborted();
				params.params.hostCapabilities.assertActive();
				assert();
			},
			withCurrent: authority.withCurrent
		}));
		const acknowledged = buildContextEngineBinding(params.params, params.contextEngineProjection, true);
		if (!await params.bindingStore.mutate(bindingIdentity, {
			kind: "patch",
			threadId: thread.threadId,
			patch: { contextEngine: acknowledged }
		}, assert, authority)) throw new CodexThreadBindingConflictError(thread.threadId, "acknowledging history delivery");
		thread.contextEngine = acknowledged;
	} catch (error) {
		await params.bindingStore.mutate(bindingIdentity, {
			kind: "clear",
			threadId: thread.threadId,
			clientId: thread.clientId
		}, assert, authority);
		if (!thread.liveThreadOwnership) {
			if (!await unsubscribeCodexThreadBestEffort(params.client, {
				threadId: thread.threadId,
				timeoutMs: 5e3,
				assertCurrent: assert,
				withCurrent: authority.withCurrent
			})) {
				await (params.abandonClient ?? (() => closeCodexStartupClientBestEffort(params.client)))();
				throw new CodexAppServerUnsafeSubscriptionError("Codex reused history cleanup failed", { cause: error });
			}
		}
		throw error;
	}
	throwIfAborted();
	assert();
}
async function seedCodexHistory(params, options) {
	if (params.historyBootstrapItems === void 0) return;
	const { response, expectedModel, expectedProvider, lifecycleTiming, assertCurrent } = options;
	assertCurrent();
	if (!response.model || response.model !== expectedModel || expectedProvider && response.modelProvider !== expectedProvider) throw new Error("Codex selected a different model than the assembled context policy; retry with that model's configured budget.");
	const items = typeof params.historyBootstrapItems === "function" ? await params.historyBootstrapItems(assertCurrent) : params.historyBootstrapItems;
	if (items.length) await lifecycleTiming.measure("thread-start-seed-history", () => params.client.request("thread/inject_items", {
		threadId: response.thread.id,
		items
	}, {
		signal: params.signal,
		assertCurrent,
		withCurrent: params.authority?.withCurrent
	}));
	assertCurrent();
}
// extensions/codex/src/app-server/thread-binding-policy.ts
function shouldRotateCodexAppServerBindingForRuntime(params) {
	if (!params.current || params.binding === params.current) return false;
	return params.connectionClass === "remote" || Boolean(params.binding);
}
const multiAgentVersionSnapshots = /* @__PURE__ */ new WeakMap();
async function loadCodexMultiAgentVersions(client, signal) {
	const { models } = await listCodexThreadModels(client, ({ method, requestParams }) => client.request(method, requestParams, {
		signal,
		timeoutMs: DEFAULT_MODEL_DISCOVERY_TIMEOUT_MS
	}), signal);
	const versions = /* @__PURE__ */ new Map();
	for (const model of models) if (model.multiAgentVersion) {
		versions.set(model.id.toLowerCase(), model.multiAgentVersion);
		versions.set(model.model.toLowerCase(), model.multiAgentVersion);
	}
	return versions;
}
async function readCodexMultiAgentVersions(client, signal) {
	let lookup = multiAgentVersionSnapshots.get(client);
	if (!lookup) {
		lookup = loadCodexMultiAgentVersions(client, signal);
		multiAgentVersionSnapshots.set(client, lookup);
	}
	try {
		return await lookup;
	} catch {
		if (multiAgentVersionSnapshots.get(client) === lookup) multiAgentVersionSnapshots.delete(client);
		signal?.throwIfAborted();
		return /* @__PURE__ */ new Map();
	}
}
function resolveCodexMultiAgentVersion(versions, modelRef) {
	let modelId = modelRef.trim().toLowerCase();
	const slashIndex = modelId.indexOf("/");
	if (slashIndex > 0) {
		const provider = modelId.slice(0, slashIndex);
		if (provider !== "openai" && provider !== "codex") return;
		modelId = modelId.slice(slashIndex + 1);
	}
	return versions.get(modelId);
}
async function shouldRotateCodexMultiAgentBinding(params) {
	const bindingModel = params.binding.model;
	if (!bindingModel || bindingModel === params.requestedModel || params.binding.connectionScope === "supervision") return false;
	const versions = await readCodexMultiAgentVersions(params.client, params.signal);
	const bindingVersion = resolveCodexMultiAgentVersion(versions, bindingModel);
	const requestedVersion = resolveCodexMultiAgentVersion(versions, params.requestedModel);
	return Boolean(bindingVersion && requestedVersion && bindingVersion !== requestedVersion);
}
function isTransientWebSearchRestriction(params) {
	if (params.nativeProviderWebSearchSupport === "unknown") return true;
	if (params.params.config?.tools?.web?.search?.enabled === false) return false;
	if (params.params.disableTools === true) return true;
	if (params.webSearchAllowed !== false) return false;
	if (params.persistentWebSearchAllowed !== void 0) return params.persistentWebSearchAllowed;
	const { exactToolGrant, toolsAllow: names } = params.params;
	if (exactToolGrant) return !createExactToolMatcher(exactToolGrant)("web_search");
	if (names === void 0) return false;
	return !names.some((name) => {
		const normalized = normalizeCodexDynamicToolName(name);
		return normalized === "*" || normalized === "web_search";
	});
}
function shouldRecheckRecoverablePluginBinding(params) {
	if (!params.pluginThreadConfig?.enabled) return false;
	if (!params.binding.pluginAppsFingerprint || !params.binding.pluginAppsInputFingerprint || params.binding.pluginAppsInputFingerprint !== params.pluginThreadConfig.inputFingerprint) return false;
	const policyContext = params.binding.pluginAppPolicyContext;
	if (!policyContext) return false;
	const enabledPluginConfigKeys = params.pluginThreadConfig.enabledPluginConfigKeys ?? [];
	const recoverablePluginConfigKeys = params.pluginThreadConfig.recoverablePluginConfigKeys ?? enabledPluginConfigKeys;
	const recoverablePluginConfigKeySet = new Set(recoverablePluginConfigKeys);
	const bindingContainsSettledPlugin = enabledPluginConfigKeys.some((configKey) => !recoverablePluginConfigKeySet.has(configKey) && ((policyContext.pluginAppIds[configKey]?.length ?? 0) > 0 || Object.values(policyContext.apps).some((app) => app.source !== "account" && app.configKey === configKey)));
	const accountAppRecoveryEnabled = params.pluginThreadConfig.accountAppRecoveryEnabled ?? enabledPluginConfigKeys.length === 0;
	return bindingContainsSettledPlugin || accountAppRecoveryEnabled && Object.keys(policyContext.apps).length === 0 || recoverablePluginConfigKeys.length > 0;
}
// extensions/codex/src/app-server/profiler-flag.ts
const PROFILER_FLAGS = ["profiler", "codex.profiler"];
function isCodexAppServerProfilerEnabled(config, env = process.env) {
	return PROFILER_FLAGS.some((flag) => isDiagnosticFlagEnabled(flag, config, env));
}
// extensions/codex/src/app-server/service-tier.ts
async function resolveCodexUltrafastServiceTier(params) {
	if (!params.enabled || params.modelProvider !== "openai" && params.modelProvider !== "openclaw_token_sharing" || !params.model) return params.serviceTier;
	params.signal.throwIfAborted();
	params.assertCurrent();
	const deadline = performance.now() + params.timeoutMs;
	try {
		const catalog = await listCodexThreadModels(params.client, (request) => {
			const timeoutMs = deadline - performance.now();
			if (timeoutMs <= 0) throw new Error("Codex Ultrafast catalog deadline exceeded");
			return requestCodexAppServerClientJson({
				...request,
				client: params.client,
				signal: params.signal,
				assertCurrent: params.assertCurrent,
				timeoutMs,
				config: params.config
			});
		}, params.signal);
		params.signal.throwIfAborted();
		params.assertCurrent();
		return catalog.models.find((entry) => entry.model === params.model)?.serviceTiers?.includes("ultrafast") ? "ultrafast" : params.serviceTier;
	} catch (error) {
		params.signal.throwIfAborted();
		params.assertCurrent();
		if (error instanceof CodexAppServerScopedRequestRejectedError) throw error;
		return params.serviceTier;
	}
}
// extensions/codex/src/app-server/thread-lifecycle-timing.ts
function createCodexThreadLifecycleTimingTracker(enabled) {
	const timing = createStageTimingTracker();
	let didLog = false;
	return {
		measure: timing.measure,
		measureSync: timing.measureSync,
		mark(name) {
			timing.measureSync(name, () => void 0);
		},
		logSummary(params) {
			if (didLog) return;
			const { totalMs, stages: spans } = timing.snapshot();
			const detailed = enabled || embeddedAgentLog$1.isEnabled("trace");
			const totalThresholdMs = detailed ? 1e3 : 1e4;
			const stageThresholdMs = detailed ? 500 : 5e3;
			const shouldWarn = totalMs >= totalThresholdMs || spans.some((span) => span.durationMs >= stageThresholdMs);
			if (!shouldWarn && !embeddedAgentLog$1.isEnabled("trace")) return;
			didLog = true;
			const message = `[trace:codex-app-server] thread lifecycle: runId=${params.runId} sessionId=${params.sessionId} sessionKey=${params.sessionKey ?? "unknown"} action=${params.action} totalMs=${totalMs} stages=${formatStageTimings(spans)}`;
			const meta = {
				runId: params.runId,
				sessionId: params.sessionId,
				sessionKey: params.sessionKey,
				action: params.action,
				threadId: params.threadId,
				totalMs,
				spans
			};
			if (shouldWarn) embeddedAgentLog$1.warn(message, meta);
			else embeddedAgentLog$1.trace(message, meta);
		}
	};
}
function recordCodexThreadReady(params, context, threadId, action) {
	const { contextEngineBinding, lifecycleTiming } = context;
	const event = {
		sessionId: params.params.sessionId,
		sessionKey: params.params.sessionKey,
		threadId,
		action
	};
	if (contextEngineBinding) embeddedAgentLog$1.info("codex app-server wrote context-engine thread binding", {
		...event,
		engineId: contextEngineBinding.engineId,
		epoch: contextEngineBinding.projection?.epoch,
		fingerprint: contextEngineBinding.projection?.fingerprint
	});
	lifecycleTiming.mark("thread-ready");
	lifecycleTiming.logSummary({
		runId: params.params.runId,
		...event
	});
}
// extensions/codex/src/app-server/thread-lifecycle-preflight.ts
function assertCodexThreadInferenceAuthority(params, modelPolicyEnforced) {
	if (params.inferenceRoute && modelPolicyEnforced) return;
	const host = params.params.hostCapabilities;
	const unavailable = () => new AgentHarnessPreflightError$1("This Codex connection cannot enforce your operator role's model policy. Use an OpenClaw-managed connection with an owned inference route; no turn was sent.");
	if (!host.retainSourceAuthority) throw unavailable();
	const source = host.retainSourceAuthority();
	if (source === void 0) return;
	try {
		source.assertCurrent();
		if (source.modelPolicyRequired !== false) throw unavailable();
	} finally {
		source.release();
	}
}
async function prepareCodexThreadRequestContext(params, options) {
	const startModelSelection = await resolveCodexAppServerThreadModelSelection({
		homeScope: params.appServer.start.homeScope,
		provider: params.params.provider,
		model: params.runtimeModelId ?? params.params.modelId,
		binding: options.selectionBinding,
		authProfileId: params.params.authProfileId,
		authProfileStore: params.params.authProfileStore,
		agentDir: params.params.agentDir,
		config: params.params.config
	});
	const startModelProvider = startModelSelection.modelProvider;
	if (params.params.runtimePlan?.auth.selectedAuthMode === "native-command") assertCodexNativeCommandAuthConfig({
		provider: params.params.provider,
		baseUrl: params.params.model?.baseUrl,
		effectiveConfig: options.preflight.effectiveConfig.config,
		threadConfig: options.config
	});
	const nativeProvider = options.preflight.effectiveConfig.config.model_provider;
	const fastMode = typeof params.params.fastMode === "function" ? params.params.fastMode() : params.params.fastMode;
	const preservedNativeBinding = options.selectionBinding?.preserveNativeModel || options.selectionBinding?.connectionScope === "supervision" ? options.selectionBinding : void 0;
	const admittedNativeThread = fastMode === "ultrafast" && preservedNativeBinding ? await assertAdoptedCodexThreadResumeAllowed(params, preservedNativeBinding.threadId, {
		...options.preflight,
		throwIfAborted: options.throwIfAborted
	}, options.assertCurrent) : void 0;
	const serviceTier = options.serviceTierAdmission ? options.serviceTierAdmission.tier : await resolveCodexUltrafastServiceTier({
		enabled: fastMode === "ultrafast" && params.appServer.enableUltrafast !== false,
		serviceTier: params.appServer.serviceTier === "ultrafast" ? "priority" : params.appServer.serviceTier,
		model: admittedNativeThread?.model ?? preservedNativeBinding?.model ?? startModelSelection.model,
		modelProvider: admittedNativeThread?.modelProvider ?? preservedNativeBinding?.modelProvider ?? startModelProvider ?? options.selectionBinding?.modelProvider ?? (typeof nativeProvider === "string" ? nativeProvider : params.params.provider === "codex" ? "openai" : params.params.provider),
		client: params.client,
		timeoutMs: Math.min(params.appServer.requestTimeoutMs, 2500),
		signal: params.signal ?? new AbortController().signal,
		assertCurrent: options.assertCurrent,
		config: params.params.config
	});
	params.appServer = {
		...params.appServer,
		serviceTier
	};
	const source = params.params.hostCapabilities.retainSourceAuthority?.();
	const modelPolicyEnforced = params.nativeModelAdmission === void 0 || options.preflight.nativeModelInputTools !== void 0;
	let inference;
	try {
		source?.assertCurrent();
		inference = await prepareCodexInferenceThreadConfig({
			...params,
			config: options.config,
			binding: options.binding,
			clientId: options.clientId,
			operatorBacked: source !== void 0,
			modelPolicyEnforced,
			cacheKey: codexRunCacheKey(params),
			modelProvider: options.binding?.preserveNativeModel || options.binding?.connectionScope === "supervision" ? options.binding.modelProvider : startModelSelection.modelProvider,
			effectiveConfig: options.preflight.effectiveConfig,
			assertCurrent: () => {
				options.assertCurrent();
				source?.assertCurrent();
			}
		});
	} finally {
		source?.release();
	}
	params.config = inference?.config ?? options.config;
	const contextTokenCap = resolveModelServiceTierContextTokens("openai", serviceTier ?? void 0);
	if (contextTokenCap !== void 0) {
		const configuredLimit = params.config?.model_auto_compact_token_limit ?? options.preflight.effectiveConfig.config.model_auto_compact_token_limit;
		params.config = {
			...params.config,
			model_auto_compact_token_limit: typeof configuredLimit === "number" ? Math.min(configuredLimit, contextTokenCap) : contextTokenCap,
			model_auto_compact_token_limit_scope: "total"
		};
	}
	params.inferenceRoute = inference?.route;
	params.inferenceProviderRoutes = inference?.providers;
	params.assertCurrent = () => {
		options.throwIfAborted();
		options.assertCurrent();
		assertCodexThreadInferenceAuthority(params, modelPolicyEnforced);
	};
	params.assertCurrent();
	const resumeAttempt = (binding) => binding.connectionScope === "supervision" && binding.model ? {
		...params.params,
		modelId: binding.model
	} : params.params;
	const preparedPrompts = /* @__PURE__ */ new Map();
	const carriedPrompt = params.preparedRuntimePrompt;
	const carriedContext = carriedPrompt?.modelProfile?.resolved.context;
	if (carriedPrompt && carriedContext?.runtime === "codex" && carriedContext.task === "chat" && carriedContext.providerId && carriedContext.canonicalModelId) preparedPrompts.set(JSON.stringify([carriedContext.providerId, carriedContext.canonicalModelId]), carriedPrompt);
	const preparedPrompt = (binding) => {
		const attempt = binding ? resumeAttempt(binding) : params.params;
		const selectedBinding = binding ?? options.selectionBinding;
		const preservesNativeModel = selectedBinding?.preserveNativeModel || selectedBinding?.connectionScope === "supervision";
		if (selectedBinding?.pendingSupervisionBranch || attempt.provider === "codex" && !preservesNativeModel) return;
		const provider = preservesNativeModel ? selectedBinding.modelProvider : startModelProvider ?? (typeof nativeProvider === "string" ? nativeProvider : void 0);
		const modelId = preservesNativeModel ? selectedBinding.model : startModelSelection.model;
		if (!provider || !modelId) return attempt.runtimePlan ? Object.freeze({
			modelProfile: attempt.runtimePlan.modelProfile,
			prompt: attempt.runtimePlan.prompt
		}) : void 0;
		const key = JSON.stringify([provider, modelId]);
		let prepared = preparedPrompts.get(key);
		if (!prepared) {
			prepared = prepareCodexThreadPrompt(attempt, {
				provider,
				modelId
			});
			if (!attempt.runtimePlan && selectedBinding?.connectionScope !== "supervision") prepared = Object.freeze({ modelProfile: prepared.modelProfile });
			preparedPrompts.set(key, prepared);
		}
		return prepared;
	};
	params.preparedRuntimePrompt = preparedPrompt();
	const resumeOptions = (binding) => ({
		...params,
		threadId: binding.threadId,
		model: startModelSelection.model,
		modelProvider: startModelProvider,
		preserveNativeModel: binding.preserveNativeModel === true,
		preserveNativeCollaboration: binding.connectionScope === "supervision",
		nativeModelProvider: binding.connectionScope === "supervision" ? binding.modelProvider : void 0,
		preparedRuntimePrompt: preparedPrompt(binding),
		hostSystemAgentActive: options.preflight.hostSystemAgentActive,
		restrictedToolSurfaceInheritedMcpServerNames: options.preflight.restrictedToolSurfaceInheritedMcpServerNames
	});
	return {
		...options.preflight,
		admittedNativeThread,
		serviceTierAdmission: options.serviceTierAdmission ?? { tier: serviceTier },
		bindingIdentity: options.bindingIdentity,
		startModelSelection,
		startModelProvider,
		normalizeBindingModelProvider: async (authProfileId, modelProvider) => await normalizeCodexAppServerBindingModelProvider({
			authProfileId,
			modelProvider,
			authProfileStore: params.params.authProfileStore,
			agentDir: params.params.agentDir,
			config: params.params.config
		}),
		assertInferenceConfig: (config, modelProvider) => assertCodexInferenceRouteConfig(params.client, params.inferenceRoute, config, modelProvider, params.inferenceProviderRoutes),
		buildResumeParams: async (binding, authProfileId, config) => await buildThreadResumeParams(resumeAttempt(binding), {
			...resumeOptions(binding),
			authProfileId,
			config
		}),
		resolveOpenClawBaseInstructions: (binding) => resolveCodexOpenClawBaseInstructions(binding ? resumeAttempt(binding) : params.params, binding ? resumeOptions(binding) : {
			...params,
			hostSystemAgentActive: options.preflight.hostSystemAgentActive
		}),
		throwIfAborted: options.throwIfAborted
	};
}
async function publishCodexThreadInferenceBinding(params, binding, reusedConfiguration = false) {
	const publish = () => {
		params.assertCurrent?.();
		params.signal?.throwIfAborted();
		assertCodexInferenceRouteConfig(params.client, params.inferenceRoute, params.config, binding.modelProvider, params.inferenceProviderRoutes);
		if (reusedConfiguration) {
			if (getCodexInferenceThread(params.client, binding.threadId) !== params.inferenceRoute) throw new Error("Codex inference thread configuration changed before reuse");
		} else bindCodexInferenceThread(params.client, binding.threadId, params.inferenceRoute, params.inferenceProviderRoutes);
		return {
			...binding,
			preparedServiceTier: params.appServer.serviceTier,
			preparedToolResultMaxBytes: readCodexThreadToolResultMaxBytes(params.client, binding.threadId),
			...params.nativeConfig ? { preparedEffectiveConfig: params.nativeConfig } : {}
		};
	};
	return params.authority ? await params.authority.withCurrent(publish) : publish();
}
function codexThreadAgentId(params) {
	return resolveSessionAgentIdsStrict({
		config: params.params.config,
		sessionKey: params.params.sessionKey,
		agentId: params.agentId ?? params.params.agentId
	}).sessionAgentId;
}
function codexRunCacheKey(params) {
	const key = params.params.promptCacheKey?.trim();
	return key ? JSON.stringify([codexThreadAgentId(params), key]) : void 0;
}
function resolveCodexThreadAgentDir(params) {
	const agentId = codexThreadAgentId(params);
	return params.agentDir ?? params.params.agentDir ?? resolveAgentDir$1(params.params.config ?? {}, agentId);
}
function buildCodexThreadBindingPolicy(params, preflight) {
	return {
		dynamicToolsFingerprint: preflight.dynamicToolsFingerprint,
		dynamicToolsContainDeferred: preflight.dynamicToolsContainDeferred,
		nativeSkillIsolationFingerprint: preflight.nativeSkillIsolationFingerprint,
		userMcpServersFingerprint: preflight.userMcpServersFingerprint,
		configuredMcpOwnershipVersion: params.configuredMcpOwnershipVersion,
		networkProxyProfileName: params.appServer.networkProxy?.profileName,
		networkProxyConfigFingerprint: preflight.networkProxyConfigFingerprint,
		contextEngine: preflight.contextEngineBinding,
		environmentSelectionFingerprint: preflight.environmentSelectionFingerprint
	};
}
async function prepareCodexThreadFinalConfigPatch(params, nativeModelInputTools, binding) {
	return await params.buildFinalConfigPatch?.({
		...binding ? {
			action: "resume",
			binding
		} : { action: "start" },
		...nativeModelInputTools ? { nativeModelInputTools } : {}
	}, params.client) ?? {
		configPatch: void 0,
		nativeHookRelayGeneration: void 0
	};
}
function buildCodexThreadRequestConfig(params, context, pluginConfigPatch, finalConfigPatch) {
	return applyCodexNativeSkillIsolation(mergeCodexThreadConfigs(params.config, context.userMcpServersConfigPatch, pluginConfigPatch, finalConfigPatch), context.nativeSkillIsolation);
}
async function prepareCodexThreadLifecyclePreflight(params) {
	let effectiveConfig = await assertCodexModelBackedReviewerEffectiveConfig({
		client: params.client,
		approvalsReviewer: params.appServer.approvalsReviewer,
		cwd: params.cwd,
		signal: params.signal
	});
	const nativeHooksRequired = params.nativeHookRelayRequired || params.nativeModelAdmission === "required";
	let modelAdmissionAvailable = params.nativeModelAdmission !== void 0 && (params.nativeModelAdmission !== "disabled" || nativeHooksRequired);
	if (nativeHooksRequired || modelAdmissionAvailable) try {
		await assertCodexNativeHookRelayAllowed(params.client, params.signal);
	} catch (error) {
		if (nativeHooksRequired || !(error instanceof CodexManagedHooksOnlyError)) throw error;
		modelAdmissionAvailable = false;
	}
	const lifecycleTiming = createCodexThreadLifecycleTimingTracker(isCodexAppServerProfilerEnabled(params.params.config));
	const legacyDynamicToolsFingerprint = lifecycleTiming.measureSync("legacy-dynamic-tools-fingerprint", () => codexLegacyDynamicToolsFingerprint(params.dynamicTools));
	const dynamicToolsFingerprint = lifecycleTiming.measureSync("dynamic-tools-fingerprint", () => hashCodexAppServerBindingFingerprint(legacyDynamicToolsFingerprint));
	const dynamicToolsContainDeferred = flattenCodexDynamicToolFunctions(params.dynamicTools).some((tool) => tool.deferLoading === true);
	const webSearchDenied = deniesCodexNativeWebSearch(params.params.pluginHarnessToolPolicySafeDeniedTools);
	const askUserDenied = deniesCodexNativeAskUser(params.params.pluginHarnessToolPolicySafeDeniedTools);
	const webSearchPlan = lifecycleTiming.measureSync("web-search-plan", () => resolveCodexWebSearchPlan({
		config: params.params.config,
		disableTools: params.params.disableTools,
		nativeToolSurfaceEnabled: params.hostedWebSearchSurfaceEnabled ?? (isCodexResponsesOAuthRun(params.params) || params.nativeCodeModeEnabled),
		nativeProviderWebSearchSupport: params.nativeProviderWebSearchSupport,
		webSearchAllowed: webSearchDenied ? false : params.webSearchAllowed
	}));
	const webSearchThreadConfigFingerprint = fingerprintJsonObject(webSearchPlan.threadConfig);
	const networkProxyConfigFingerprint = params.appServer.networkProxy?.configFingerprint;
	const contextEngineBinding = lifecycleTiming.measureSync("context-engine-binding", () => buildContextEngineBinding(params.params, params.contextEngineProjection));
	const userMcpServersConfigPatch = params.userMcpServersEnabled === false ? void 0 : await buildCodexUserMcpServersThreadConfigPatchForRun({
		run: params.params,
		cwd: params.cwd,
		agentId: params.agentId ?? params.params.agentId,
		allowLiteralOAuthProjection: params.appServer.connectionClass !== "remote",
		warn: (message) => embeddedAgentLog$1.warn(message),
		onServerUnavailable: (serverName, error) => embeddedAgentLog$1.warn("skipping unavailable MCP OAuth server", {
			serverName,
			error: formatErrorMessage(error)
		})
	});
	const nativeSkillIsolation = await lifecycleTiming.measure("native-skill-isolation", () => resolveCodexNativeSkillIsolation({
		client: params.client,
		codexHome: params.appServer.start.codexHome ?? params.appServer.start.env?.CODEX_HOME,
		cwd: params.cwd,
		home: params.appServer.start.env?.HOME,
		signal: params.signal,
		userProfile: params.appServer.start.env?.USERPROFILE
	}));
	const nativeSkillIsolationFingerprint = nativeSkillIsolation ? fingerprintJsonObject({
		version: 1,
		disabledUserSkillPaths: nativeSkillIsolation.disabledUserSkillPaths
	}) : void 0;
	const legacyUserMcpServersFingerprint = legacyFingerprintUserMcpServersConfigPatch(userMcpServersConfigPatch);
	const userMcpServersFingerprint = fingerprintUserMcpServersConfigPatch(userMcpServersConfigPatch);
	const environmentSelectionFingerprint = fingerprintEnvironmentSelection(params.environmentSelection);
	const hostSystemAgentActive = params.hostSystemAgentActive ?? isHostScopedAgentToolActive("openclaw");
	const ringZeroActive = hostSystemAgentActive && isSystemAgentOnlyCodexDynamicToolAllowlist(params.params.toolsAllow);
	const messageOnlySourceReply = isMessageOnlyCodexSourceReply(params.params);
	const restrictedToolSurface = ringZeroActive || messageOnlySourceReply || params.params.requireWorkspaceOnly === true || params.params.pluginHarnessToolPolicyRestricted === true;
	const allowConfiguredManagedHooks = params.params.pluginHarnessToolPolicyRestricted === true && params.params.requireWorkspaceOnly !== true && !ringZeroActive && !messageOnlySourceReply && params.params.scheduledRuntimeAuthority === void 0;
	const depthLimitedFeatures = params.nativeExecutionPolicy?.subagentControlScope === "none" ? ["multi_agent", "multi_agent_v2"] : [];
	const additionalDeniedFeatures = [...collectCodexSafeDenyRequiredDisabledFeatures(params.params.pluginHarnessToolPolicySafeDeniedTools), ...depthLimitedFeatures];
	if (restrictedToolSurface && params.nativeCodeModeEnabled !== false) throw new Error("Codex restricted tool surfaces require native code mode to be disabled");
	if (!effectiveConfig) effectiveConfig = await lifecycleTiming.measure("effective-config-read", () => readCodexEffectiveConfig(params.client, params.cwd, { signal: params.signal }));
	params.config = mergeCodexNativeProjectDocThreadConfig(params.config, effectiveConfig);
	params.nativeConfig = effectiveConfig;
	if (params.shellEnvironment || params.shellGitConfigParameters) params.config = mergeCodexNativeShellEnvironment(params.config, effectiveConfig.config.shell_environment_policy);
	const restrictedToolSurfaceInheritedMcpServerNames = restrictedToolSurface ? await lifecycleTiming.measure("restricted-tool-surface-mcp-policy", () => readCodexInheritedMcpServerNames(params.client, params.cwd, params.signal, effectiveConfig)) : [];
	if (restrictedToolSurface || additionalDeniedFeatures.length > 0 || webSearchDenied || params.nativeCodeModeEnabled !== false) await lifecycleTiming.measure("tool-policy-config-requirements-read", () => assertCodexManagedRequirementsDoNotOverrideToolPolicy(params.client, {
		restrictedToolSurface,
		requiredNativeShell: params.nativeCodeModeEnabled !== false,
		additionalDeniedFeatures: additionalDeniedFeatures.length > 0 ? additionalDeniedFeatures : void 0,
		depthLimitedFeatures: depthLimitedFeatures.length > 0 ? depthLimitedFeatures : void 0,
		denyWebSearch: webSearchDenied,
		allowedManagedRequirementsFingerprint: params.params.requireWorkspaceOnly === true ? void 0 : readScheduledCodexAppManagedRequirementsFingerprint(params.params.scheduledRuntimeAuthority),
		allowConfiguredManagedHooks
	}, params.signal));
	const features = effectiveConfig?.config.features;
	if (params.nativeCodeModeEnabled !== false && isJsonObject(features) && features.shell_tool === false && !CODEX_SESSION_OVERRIDABLE_LAYER_TYPES.has(effectiveConfig?.origins?.["features.shell_tool"]?.name.type ?? "")) throw new Error("Codex native code mode requires shell_tool, but the effective shell setting cannot be overridden. Ask your administrator to allow the shell, or select a tool policy that disables native code mode; no automation authority was captured.");
	const threadPlugins = params.config?.plugins;
	const deniedPluginIds = isJsonObject(threadPlugins) ? Object.keys(threadPlugins).filter((id) => {
		const plugin = threadPlugins[id];
		return isJsonObject(plugin) && plugin.enabled === false;
	}) : [];
	if (effectiveConfig && (additionalDeniedFeatures.length > 0 || deniedPluginIds.length > 0 || askUserDenied || webSearchDenied)) assertCodexManagedConfigDoesNotPinDeniedSettings(effectiveConfig, {
		deniedFeatures: additionalDeniedFeatures,
		depthLimitedFeatures,
		restrictedSurfaceFeatures: restrictedToolSurface ? CODEX_RING_ZERO_RESTRICTED_FEATURES : void 0,
		deniedPluginIds,
		askUserDenied,
		webSearchDenied
	});
	const ringZeroConfigFingerprint = ringZeroActive ? fingerprintJsonObject({
		version: 1,
		baseInstructions: "",
		config: buildCodexRingZeroThreadConfigPatch(params.params, true, restrictedToolSurfaceInheritedMcpServerNames)
	}) : void 0;
	const ringZeroClientInstanceId = ringZeroActive ? params.client.getInstanceId() : void 0;
	return {
		nativeModelInputTools: nativeHooksRequired || modelAdmissionAvailable ? resolveCodexNativeModelInputTools(effectiveConfig.config) : void 0,
		effectiveConfig,
		contextEngineBinding,
		dynamicToolsContainDeferred,
		dynamicToolsFingerprint,
		environmentSelectionFingerprint,
		hostSystemAgentActive,
		legacyDynamicToolsFingerprint,
		legacyUserMcpServersFingerprint,
		lifecycleTiming,
		nativeSkillIsolation,
		nativeSkillIsolationFingerprint,
		networkProxyConfigFingerprint,
		ringZeroActive,
		ringZeroClientInstanceId,
		ringZeroConfigFingerprint,
		restrictedToolSurface,
		restrictedToolSurfaceInheritedMcpServerNames,
		userMcpServersConfigPatch,
		userMcpServersFingerprint,
		webSearchThreadConfigFingerprint
	};
}
async function withCodexThreadWriteCurrent(params, write) {
	await params.assertCurrentAsync?.();
	if (params.authority) await params.authority.withCurrent(write);
	else write();
}
// extensions/codex/src/app-server/thread-restricted-resume.ts
function isTransientCodexRestrictedTurn(params, hostSystemAgentActive) {
	return params.pluginHarnessToolPolicyScope === "turn" || params.disableTools === true || params.requireWorkspaceOnly === true || params.pluginHarnessToolPolicyScope === void 0 && params.toolsAllow !== void 0 && !(hostSystemAgentActive && isSystemAgentOnlyCodexDynamicToolAllowlist(params.toolsAllow)) || params.delegationCapability === "report_only" || params.delegationCapability === "host_only" || params.trigger === "memory";
}
function resolveCodexProjectionStartupBinding(options) {
	if (isTransientCodexRestrictedTurn(options.params, isHostScopedAgentToolActive("openclaw"))) return;
	if (!options.nativeToolSurfaceEnabled && !options.binding?.restrictedThreadConfigFingerprint) return;
	return options.binding;
}
function isRestrictedThreadConfigCompatible(params, context, request, authProfileId) {
	if (!context.requireRestrictedThreadConfigFingerprint) return true;
	return Boolean(context.binding.nativeToolPolicyRestricted) === context.restrictedToolSurface && context.binding.restrictedThreadConfigFingerprint === fingerprintRestrictedThreadConfig(request, authProfileId, context.dynamicToolsFingerprint, params.params, context.hostSystemAgentActive, context.binding, params);
}
function buildRestrictedThreadConfigFingerprint(params, context, request, selection) {
	if (params.nativeCodeModeEnabled !== false || context.preserveExistingBinding) return;
	return fingerprintRestrictedThreadConfig(request, params.params.authProfileId, context.dynamicToolsFingerprint, params.params, context.hostSystemAgentActive, selection, params);
}
// extensions/codex/src/app-server/thread-lifecycle-io.ts
async function resumeExistingCodexThread(params, context) {
	const { binding: resumeBinding, bindingIdentity, startModelProvider, dynamicToolsFingerprint, webSearchThreadConfigFingerprint, ringZeroConfigFingerprint, ringZeroClientInstanceId, restrictedToolSurface, lifecycleTiming, normalizeBindingModelProvider, throwIfAborted, stageBindingReplacement } = context;
	let acceptedConfiguration;
	let disposeConfiguration;
	let resumeReservation;
	let ordinaryAppConfigChanged = false;
	let policyOutcome = "not-written";
	const abandonClient = params.abandonClient ?? (() => closeCodexStartupClientBestEffort(params.client));
	try {
		const configuration = await context.prepareResume();
		const promptBinding = resumeBinding.connectionScope === "supervision" && configuration.model ? {
			...resumeBinding,
			model: configuration.model
		} : resumeBinding;
		const assertHandoffCurrent = configuration.assertConfigured;
		disposeConfiguration = configuration.dispose;
		const releasedOnClient = await context.releaseRetainedThread(configuration.assertCurrent);
		configuration.assertCurrent();
		await configuration.releaseFailedRemoteRuntime(releasedOnClient);
		const clientBoundThread = ringZeroClientInstanceId !== void 0 || resumeBinding.ringZeroClientInstanceId !== void 0 || resumeBinding.ringZeroConfigFingerprint !== void 0 || context.ringZeroActive;
		const managedThreadUnloading = usesManagedCodexThreadUnloading(params.appServer.start);
		const threadUnloaded = managedThreadUnloading && await configuration.waitForUnload();
		const sharedEntry = getCurrentSharedClientEntry(params.client);
		if (configuration.settledSystemError && !threadUnloaded && !clientBoundThread && resumeBinding.connectionScope !== "supervision" && (!sharedEntry || sharedEntry.activeLeases <= 1 && sharedEntry.pendingAcquires === 0) && !hasCodexAppServerSiblingThreadWork(params.client, resumeBinding.threadId) && !hasCodexAppServerSiblingRouteWork(params.client, resumeBinding.threadId)) {
			await abandonClient();
			throw new CodexThreadClientReplacementError();
		}
		if (managedThreadUnloading) configuration.assertConfigured();
		const authProfileId = resumeBinding.connectionScope === "supervision" ? void 0 : params.params.authProfileId ?? resumeBinding.authProfileId;
		const finalConfigPatch = context.prebuiltFinalConfigPatch ?? await prepareCodexThreadFinalConfigPatch(params, context.nativeModelInputTools, resumeBinding);
		const pluginThreadConfig = context.prebuiltPluginThreadConfig ?? (params.pluginThreadConfig?.enabled ? await lifecycleTiming.measure("plugin-config-build", () => params.pluginThreadConfig?.build()) : void 0);
		const resumeConfig = buildCodexThreadRequestConfig(params, context, pluginThreadConfig?.configPatch, finalConfigPatch.configPatch);
		const resumeParams = await lifecycleTiming.measure("thread-resume-params", () => context.buildResumeParams(promptBinding, authProfileId, resumeConfig));
		if (!isRestrictedThreadConfigCompatible(params, context, resumeParams, authProfileId)) {
			stageBindingReplacement("rotating changed restricted thread configuration");
			return;
		}
		const requestModelProvider = typeof resumeParams.modelProvider === "string" && resumeParams.modelProvider.trim() ? resumeParams.modelProvider : void 0;
		throwIfAborted();
		resumeReservation = params.reserveResumeThread?.(resumeBinding.threadId);
		const assertResumeCurrent = () => {
			configuration.assertCurrent();
			context.assertInferenceConfig(resumeParams.config, requestModelProvider ?? (resumeBinding.preserveNativeModel ? configuration.modelProvider ?? void 0 : void 0));
		};
		const requestOptions = {
			signal: params.signal,
			withCurrent: (write) => withCodexThreadWriteCurrent(params, write),
			assertCurrent: assertResumeCurrent
		};
		const response = await lifecycleTiming.measure("thread-resume-request", () => resumeCodexAppServerThread({
			client: params.client,
			abandonClient,
			request: resumeParams,
			...requestOptions,
			...managedThreadUnloading ? { requestResume: async (request) => {
				try {
					return await params.client.request("thread/resume", request, requestOptions);
				} catch (error) {
					if (!isCodexThreadClosingError(error, resumeBinding.threadId)) throw error;
					let closed;
					try {
						closed = await configuration.waitForUnload(true);
						assertResumeCurrent();
					} catch (cause) {
						throw new CodexAppServerScopedRequestRejectedError("Codex thread/resume handoff ended before replay", { cause });
					}
					if (!closed) throw error;
					return await params.client.request("thread/resume", request, requestOptions);
				}
			} } : {}
		}));
		acceptedConfiguration = configuration;
		recordThreadSettings(params.client, resumeBinding.threadId, resumeParams, params.nativeConfig);
		assertCodexThreadAcceptsDirectInput(response.thread);
		configuration.assertConfigured();
		if (requestModelProvider && response.modelProvider !== requestModelProvider) throw new Error("Codex resumed a different model provider than the one selected for this turn");
		const loadedPluginThreadConfig = await context.buildLoadedPluginThreadConfig?.(resumeBinding);
		if (loadedPluginThreadConfig && loadedPluginThreadConfig.fingerprint !== (pluginThreadConfig?.fingerprint ?? resumeBinding.pluginAppsFingerprint)) {
			ordinaryAppConfigChanged = resumeBinding.connectionScope !== "supervision" && !resumeBinding.pendingResumeConfiguration;
			throw new Error("Codex thread app policy changed; a fresh thread configuration is required");
		}
		const provisionalAppIds = loadedPluginThreadConfig?.provisionalAppIds ?? pluginThreadConfig?.provisionalAppIds ?? [];
		await attestCodexThreadToolSurface({
			client: params.client,
			threadId: response.thread.id,
			appIds: provisionalAppIds,
			signal: params.signal,
			threadConfig: resumeParams.config,
			restrictedToolSurface,
			lifecycleTiming,
			assertCurrent: assertHandoffCurrent,
			withCurrent: params.authority?.withCurrent
		});
		throwIfAborted();
		const managedCollaboration = resumeBinding.connectionScope !== "supervision" && params.params.trigger !== "cron";
		const threadPolicyFingerprint = fingerprintCodexThreadPolicy({
			developerInstructions: resumeParams.developerInstructions,
			managedCollaboration
		});
		if (resumeBinding.threadPolicyFingerprint !== threadPolicyFingerprint) {
			if (resumeBinding.threadPolicyFingerprint !== void 0) {
				if (!await lifecycleTiming.measure("thread-resume-invalidate-policy", () => params.bindingStore.mutate(bindingIdentity, {
					kind: "patch",
					threadId: resumeBinding.threadId,
					patch: { threadPolicyFingerprint: void 0 }
				}, assertHandoffCurrent, params.authority))) throw new CodexThreadBindingConflictError(resumeBinding.threadId, "changing a resumed thread policy");
			}
			await refreshCodexThreadPolicy({
				client: params.client,
				threadId: resumeBinding.threadId,
				developerInstructions: resumeParams.developerInstructions,
				managedCollaboration,
				timeoutMs: params.appServer.requestTimeoutMs,
				signal: params.signal,
				assertCurrent: assertHandoffCurrent,
				withCurrent: params.authority?.withCurrent
			});
		}
		policyOutcome = "acknowledged";
		assertHandoffCurrent();
		const resumePatch = {
			clientId: params.client.getInstanceId(),
			pendingResumeConfiguration: void 0,
			threadPolicyFingerprint,
			...params.agentWorkspaceDeveloperInstructions !== void 0 ? { agentWorkspaceDeveloperInstructions: params.agentWorkspaceDeveloperInstructions } : {},
			cwd: params.cwd,
			rolloutPath: resolveCodexThreadRolloutPath(response.thread) ?? resumeBinding.rolloutPath,
			authProfileId,
			model: resumeParams.model ?? response.model ?? params.params.modelId,
			preserveNativeModel: resumeBinding.preserveNativeModel === true ? true : void 0,
			modelProvider: await normalizeBindingModelProvider(authProfileId, response.modelProvider ?? requestModelProvider ?? startModelProvider),
			...buildCodexThreadBindingPolicy(params, context),
			reasoningEffort: response.reasoningEffort,
			webSearchThreadConfigFingerprint,
			mcpServersFingerprint: params.mcpServersFingerprintEvaluated === true ? params.mcpServersFingerprint : resumeBinding.mcpServersFingerprint,
			ringZeroConfigFingerprint,
			ringZeroClientInstanceId,
			nativeToolPolicyRestricted: restrictedToolSurface ? true : void 0,
			restrictedThreadConfigFingerprint: context.requireRestrictedThreadConfigFingerprint ? resumeBinding.restrictedThreadConfigFingerprint : void 0,
			nativeHookRelayGeneration: finalConfigPatch.nativeHookRelayGeneration ?? resumeBinding.nativeHookRelayGeneration,
			appServerRuntimeFingerprint: resumeBinding.connectionScope === "supervision" ? buildCodexAppServerConnectionFingerprint(params.appServer, params.params.agentDir) : params.appServerRuntimeFingerprint,
			pluginAppsFingerprint: pluginThreadConfig?.fingerprint ?? resumeBinding.pluginAppsFingerprint,
			pluginAppsInputFingerprint: pluginThreadConfig?.inputFingerprint ?? resumeBinding.pluginAppsInputFingerprint,
			pluginAppPolicyContext: pluginThreadConfig?.policyContext ?? resumeBinding.pluginAppPolicyContext
		};
		if (!await lifecycleTiming.measure("thread-resume-write-binding", () => params.bindingStore.mutate(bindingIdentity, {
			kind: "patch",
			threadId: resumeBinding.threadId,
			patch: resumePatch
		}, assertHandoffCurrent, params.authority))) throw new CodexThreadBindingConflictError(resumeBinding.threadId, "committing a resumed thread");
		assertHandoffCurrent();
		recordCodexThreadReady(params, context, response.thread.id, "resumed");
		const activeTurnIds = readActiveCodexTurnIdsFromResume(response);
		const sameWorkspace = instructionPathKey(response.cwd) === instructionPathKey(params.cwd);
		return {
			...resumeBinding,
			threadId: response.thread.id,
			...resumePatch,
			admittedModelIdentity: {
				model: response.model,
				modelProvider: response.modelProvider ?? void 0
			},
			liveThreadConfigFingerprint: fingerprintCodexThreadConfig(resumeParams, authProfileId, dynamicToolsFingerprint, {
				model: response.model,
				modelProvider: resumePatch.modelProvider ?? null,
				preserveNativeModel: resumeBinding.preserveNativeModel
			}, params),
			liveThreadEphemeralPolicy: createCodexPersistentThreadPolicy(params.refreshableInstructions),
			preparedOpenClawBaseInstructions: context.resolveOpenClawBaseInstructions(promptBinding),
			preparedInstructionSources: params.environmentSelection || resumeBinding.environmentSelectionFingerprint !== void 0 || !sameWorkspace ? null : response.instructionSources,
			lifecycle: {
				action: "resumed",
				resumeInstructionSources: params.environmentSelection?.length === 1 && sameWorkspace ? response.instructionSources : void 0,
				...activeTurnIds.length ? { activeTurnIds } : {}
			}
		};
	} catch (error) {
		resumeReservation?.release();
		if (!acceptedConfiguration && (!(error instanceof CodexAppServerRpcError) || error.method === "thread/read" && !isCodexThreadReadMissingError(error, resumeBinding.threadId) || isCodexAppServerOverloadError(error) || isCodexThreadClosingError(error, resumeBinding.threadId))) throw error;
		if (acceptedConfiguration) {
			const handoffError = error instanceof CodexThreadPolicyHandoffError || error instanceof CodexAppServerUnsafeSubscriptionError ? error : new CodexThreadPolicyHandoffError(policyOutcome, error);
			const subscriptionReleased = await unsubscribeCodexThreadBestEffort(params.client, {
				threadId: resumeBinding.threadId,
				timeoutMs: CODEX_APP_SERVER_UNSUBSCRIBE_TIMEOUT_MS,
				assertCurrent: acceptedConfiguration.assertCurrent,
				withCurrent: params.authority?.withCurrent
			}).catch(() => false);
			if (!subscriptionReleased || handoffError instanceof CodexThreadPolicyHandoffError && handoffError.outcome === "unknown") {
				if (resumeBinding.connectionScope === "supervision") await retireUnsafeCodexTurnClientBestEffort(params.client, "session policy handoff");
				else try {
					await abandonClient();
				} catch (cause) {
					throw new CodexThreadPolicyHandoffError(handoffError instanceof CodexThreadPolicyHandoffError ? handoffError.outcome : policyOutcome, new AggregateError([handoffError, cause], "Codex thread/resume client could not be retired"));
				}
			}
			if (!ordinaryAppConfigChanged || !subscriptionReleased) throw handoffError;
			acceptedConfiguration.assertConfigured();
		}
		if (isCodexThreadArchivedError(error, resumeBinding.threadId)) throw new CodexThreadArchivedError(resumeBinding.threadId, error);
		if (!acceptedConfiguration && resumeBinding.historyCoveredThrough !== void 0 && !isCodexThreadMissingError(error, resumeBinding.threadId, params.client.getServerVersion()) || resumeBinding.pendingResumeConfiguration || resumeBinding.preserveNativeModel || resumeBinding.connectionScope === "supervision" || params.signal?.aborted) throw error;
		embeddedAgentLog$1.warn("codex app-server thread resume failed; starting a new thread", {
			error,
			rpcMethod: error instanceof CodexAppServerRpcError ? error.method : void 0
		});
		stageBindingReplacement("rotating a stale thread binding");
	} finally {
		disposeConfiguration?.();
	}
}
async function startFreshCodexThread(params, context) {
	const clientId = params.client.getInstanceId();
	const { bindingIdentity, startModelSelection, startModelProvider, dynamicToolsFingerprint, webSearchThreadConfigFingerprint, ringZeroConfigFingerprint, ringZeroClientInstanceId, contextEngineBinding, hostSystemAgentActive, restrictedToolSurface, restrictedToolSurfaceInheritedMcpServerNames, lifecycleTiming, normalizeBindingModelProvider, throwIfAborted, prebuiltPluginThreadConfig, preserveExistingBinding, rotatedContextEngineBinding, replacementPredecessor } = context;
	const pluginThreadConfig = params.pluginThreadConfig?.enabled ? prebuiltPluginThreadConfig ?? await lifecycleTiming.measure("plugin-config-build", () => params.pluginThreadConfig?.build()) : void 0;
	const finalConfigPatch = await prepareCodexThreadFinalConfigPatch(params, context.nativeModelInputTools);
	const config = lifecycleTiming.measureSync("merge-thread-config", () => buildCodexThreadRequestConfig(params, context, pluginThreadConfig?.configPatch, finalConfigPatch.configPatch));
	const startParams = await lifecycleTiming.measure("thread-start-params", async () => await buildThreadStartParams(params.params, {
		...params,
		config,
		model: startModelSelection.model,
		modelProvider: startModelProvider,
		hostSystemAgentActive,
		restrictedToolSurfaceInheritedMcpServerNames
	}));
	const requestModelProvider = typeof startParams.modelProvider === "string" && startParams.modelProvider.trim() ? startParams.modelProvider : void 0;
	const assertCurrent = () => {
		throwIfAborted();
		params.params.hostCapabilities.assertActive();
		params.assertCurrent?.();
	};
	const assertInferenceCurrent = () => {
		assertCurrent();
		context.assertInferenceConfig(startParams.config, requestModelProvider);
	};
	const threadStartResponse = await lifecycleTiming.measure("thread-start-request", async () => {
		try {
			assertCurrent();
			return await params.client.request("thread/start", startParams, {
				signal: params.signal,
				assertCurrent: assertInferenceCurrent,
				withCurrent: (write) => withCodexThreadWriteCurrent(params, write)
			});
		} catch (error) {
			if (error instanceof CodexAppServerRpcError) throw new CodexThreadStartRequestError(error);
			throw error;
		}
	});
	const response = assertCodexThreadStartResponse(threadStartResponse);
	recordThreadSettings(params.client, response.thread.id, startParams, params.nativeConfig);
	const provisionalAppIds = pluginThreadConfig?.provisionalAppIds;
	const rejectUncommittedThread = async (cause) => {
		if (!await discardUnattestedCodexPluginThread({
			client: params.client,
			threadId: response.thread.id,
			ephemeral: startParams.ephemeral === true
		})) {
			await (params.abandonClient ?? (() => closeCodexStartupClientBestEffort(params.client)))();
			throw new CodexAppServerUnsafeSubscriptionError("Codex uncommitted thread cleanup failed", { cause });
		}
		throw cause;
	};
	try {
		await attestCodexThreadToolSurface({
			client: params.client,
			threadId: response.thread.id,
			appIds: provisionalAppIds ?? [],
			signal: params.signal,
			threadConfig: startParams.config,
			restrictedToolSurface,
			lifecycleTiming,
			assertCurrent,
			withCurrent: params.authority?.withCurrent
		});
		await seedCodexHistory(params, {
			response,
			expectedModel: startParams.model,
			expectedProvider: requestModelProvider ?? startModelProvider,
			lifecycleTiming,
			assertCurrent
		});
		assertCurrent();
	} catch (error) {
		return await rejectUncommittedThread(error);
	}
	const rolloutPath = resolveCodexThreadRolloutPath(response.thread);
	const modelProvider = await resolveCodexAppServerModelProvider({
		homeScope: params.appServer.start.homeScope,
		provider: params.params.provider,
		authProfileId: params.params.authProfileId,
		authProfileStore: params.params.authProfileStore,
		agentDir: params.params.agentDir,
		config: params.params.config
	});
	const bindingModelProvider = await normalizeBindingModelProvider(params.params.authProfileId, response.modelProvider ?? requestModelProvider ?? startModelProvider ?? modelProvider);
	const nextMcpServersFingerprint = params.mcpServersFingerprintEvaluated === true ? params.mcpServersFingerprint : void 0;
	const restrictedThreadConfigFingerprint = buildRestrictedThreadConfigFingerprint(params, context, startParams, {
		model: response.model,
		modelProvider: bindingModelProvider ?? null
	});
	const baseInstructions = context.resolveOpenClawBaseInstructions();
	const startedBinding = {
		threadId: response.thread.id,
		...clientId ? { clientId } : {},
		cwd: params.cwd,
		...rolloutPath ? { rolloutPath } : {},
		authProfileId: params.params.authProfileId,
		agentWorkspaceDeveloperInstructions: params.agentWorkspaceDeveloperInstructions,
		model: response.model ?? startParams.model ?? params.params.modelId,
		modelProvider: bindingModelProvider,
		...buildCodexThreadBindingPolicy(params, context),
		...params.contextEngineProjection?.deliveredFingerprint ? { contextEngine: buildContextEngineBinding(params.params, params.contextEngineProjection, true) } : {},
		reasoningEffort: response.reasoningEffort,
		restrictedThreadConfigFingerprint,
		threadPolicyFingerprint: fingerprintCodexThreadPolicy({
			developerInstructions: startParams.developerInstructions,
			managedCollaboration: params.params.trigger !== "cron"
		}),
		mcpServersFingerprint: nextMcpServersFingerprint,
		ringZeroConfigFingerprint,
		ringZeroClientInstanceId,
		nativeHookRelayGeneration: finalConfigPatch.nativeHookRelayGeneration,
		appServerRuntimeFingerprint: params.appServerRuntimeFingerprint,
		pluginAppsFingerprint: pluginThreadConfig?.fingerprint,
		pluginAppsInputFingerprint: pluginThreadConfig?.inputFingerprint,
		pluginAppPolicyContext: pluginThreadConfig?.policyContext
	};
	if (!preserveExistingBinding) {
		const nextBinding = {
			...startedBinding,
			webSearchThreadConfigFingerprint,
			nativeToolPolicyRestricted: restrictedToolSurface ? true : void 0
		};
		const managedSourceHomeId = codexCatalogHomeId(resolveCodexAppServerLocalHomeDir(params.appServer.start, resolveCodexThreadAgentDir(params)));
		let committed;
		try {
			await lifecycleTiming.measure("thread-start-mark-managed", () => params.bindingStore.managedThreads?.mark({
				sourceHomeId: managedSourceHomeId,
				threadId: response.thread.id,
				...rolloutPath ? { rolloutPath } : {}
			}));
			committed = await lifecycleTiming.measure("thread-start-write-binding", () => params.bindingStore.mutate(bindingIdentity, replacementPredecessor ? {
				kind: "replace-thread",
				expectedThreadId: replacementPredecessor.threadId,
				binding: nextBinding
			} : {
				kind: "set",
				if: { kind: "absent" },
				binding: nextBinding
			}, assertCurrent, params.authority));
		} catch (error) {
			return await rejectUncommittedThread(error);
		}
		if (!committed) return await rejectUncommittedThread(new CodexThreadBindingConflictError(replacementPredecessor?.threadId ?? response.thread.id, "committing a fresh thread"));
	}
	recordCodexThreadReady(params, {
		lifecycleTiming,
		contextEngineBinding: preserveExistingBinding ? void 0 : contextEngineBinding
	}, response.thread.id, rotatedContextEngineBinding ? "rotated" : "started");
	return {
		...startedBinding,
		admittedModelIdentity: {
			model: response.model,
			modelProvider: response.modelProvider ?? void 0
		},
		modelProvider: response.modelProvider ?? requestModelProvider ?? startModelProvider ?? modelProvider,
		preparedOpenClawBaseInstructions: baseInstructions,
		liveThreadEphemeralPolicy: startParams.ephemeral ? createCodexEphemeralThreadPolicy({
			...params,
			baseInstructions,
			config: startParams.config,
			developerInstructions: buildCodexThreadGenericInstructions(params.params, {
				...params,
				config: startParams.config
			})
		}, context.effectiveConfig.config) : createCodexPersistentThreadPolicy(params.refreshableInstructions),
		...!preserveExistingBinding ? { liveThreadConfigFingerprint: fingerprintCodexThreadConfig(startParams, params.params.authProfileId, dynamicToolsFingerprint, {
			model: response.model,
			modelProvider: bindingModelProvider ?? null
		}, params) } : {},
		preparedInstructionSources: response.instructionSources,
		lifecycle: {
			action: "started",
			...preserveExistingBinding ? { preserveExistingBinding: true } : {},
			...rotatedContextEngineBinding ? { rotatedContextEngineBinding: true } : {}
		}
	};
}
// extensions/codex/src/app-server/thread-lifecycle-warm.ts
function throwIfCodexThreadLifecycleAborted(signal) {
	if (signal?.aborted) throw codexThreadLifecycleAbortError(signal);
}
function codexThreadLifecycleAbortError(signal) {
	const reason = signal.reason;
	if (reason instanceof Error) return reason;
	const error = new Error(typeof reason === "string" && reason.length > 0 ? reason : "codex app-server thread lifecycle aborted");
	error.name = "AbortError";
	return error;
}
async function releaseCodexConsumedLiveThread(options) {
	if (await options.lifecycleTiming.measure("retained-thread-unsubscribe", () => unsubscribeCodexThreadBestEffort(options.client, {
		threadId: options.threadId,
		timeoutMs: 5e3,
		assertCurrent: options.assertCurrent,
		withCurrent: options.withCurrent
	}))) return;
	return await abandonCodexLiveThreadRelease(options);
}
async function abandonCodexLiveThreadRelease(options, cause) {
	options.assertCurrent?.();
	await (options.abandonClient ?? (() => closeCodexStartupClientBestEffort(options.client)))();
	throw new CodexAppServerUnsafeSubscriptionError(`Codex retained thread subscription could not be released: ${options.threadId}`, cause !== void 0 ? { cause } : void 0);
}
async function releaseCodexRetainedLiveThread(options) {
	try {
		return await options.lifecycleTiming.measure("retained-thread-unsubscribe", () => releaseCodexAppServerLiveThread(options.client, options.threadId, options.assertCurrent, options.withCurrent));
	} catch (error) {
		if (error instanceof CodexAppServerUnsafeSubscriptionError) throw error;
		return await abandonCodexLiveThreadRelease(options, error);
	}
}
const CODEX_HANDOFF_RECHECK_MS = 1e3;
async function confirmRetiredThreadUnloaded(options, client, signal, unloadHint, ownerExit, read) {
	let wake = unloadHint.then(() => "hint");
	while (!signal.aborted && !client.getCloseError()) {
		read.lastObservation = "read_pending";
		const response = await client.request("thread/read", {
			threadId: options.threadId,
			includeTurns: false
		}, {
			signal,
			assertCurrent: options.assertCurrent,
			withCurrent: options.withCurrent
		}).catch((error) => {
			if (error instanceof CodexAppServerScopedRequestRejectedError) {
				options.onHandoffCancelled?.();
				throw error;
			}
		});
		if (!response) {
			read.lastObservation = "read_unavailable";
			break;
		}
		if (response.thread.id !== options.threadId) throw new Error("Codex returned another thread during retired-owner handoff");
		const status = response.thread.status?.type;
		if (status === "notLoaded") return;
		read.lastObservation = status === "idle" || status === "active" || status === "systemError" ? "thread_loaded" : "unknown";
		const reason = await raceWithTimeout(wake, CODEX_HANDOFF_RECHECK_MS, () => void 0, {
			signal,
			onAbort: (aborted) => {
				throw codexThreadLifecycleAbortError(aborted);
			}
		});
		if (reason === "exit") return;
		if (reason === "hint") wake = ownerExit.then(() => "exit");
	}
	return ownerExit;
}
async function releaseCodexBoundLiveThread(options) {
	const changedClient = options.ownerClientId && options.ownerClientId !== options.clientId;
	using _ = changedClient && options.signal && options.onHandoffCancelled ? addAbortListener(options.signal, options.onHandoffCancelled) : void 0;
	const read = { lastObservation: "unknown" };
	const waitForShutdown = (shutdown, retired) => options.lifecycleTiming.measure("retired-thread-runtime-release", () => raceWithTimeout(shutdown, CODEX_THREAD_UNLOAD_CONFIRMATION_TIMEOUT_MS, () => {
		embeddedAgentLog$1.debug("codex app-server retired writer shutdown timed out", { lastObservation: retired.getCloseError() ? "transport_closed_without_exit" : read.lastObservation });
		options.onHandoffCancelled?.();
		throw new CodexAppServerStartupError("timed_out", "The previous Codex thread did not confirm shutdown before the handoff timed out. Try sending your message again in a few seconds. If the conversation still cannot resume, start a new chat.");
	}, {
		signal: options.signal,
		onAbort: (signal) => {
			throw codexThreadLifecycleAbortError(signal);
		}
	}));
	const previous = changedClient ? await retainSharedCodexAppServerClientByInstanceId(options.ownerClientId, { waitForExit: waitForShutdown }) : void 0;
	if (changedClient && !previous) return false;
	const client = previous?.client ?? options.client;
	const unloadHint = createDeferred();
	let threadClosed;
	let released;
	let stopWatching;
	let stopWaitingForExit;
	let stopReading;
	if (previous) {
		threadClosed = new Promise((resolve) => {
			stopWatching = client.addNotificationHandler((notification) => {
				if (!isJsonObject(notification.params) || notification.params.threadId !== options.threadId) return;
				if (notification.method === "thread/closed") resolve();
				else if (notification.method === "thread/status/changed" && isJsonObject(notification.params.status) && notification.params.status.type === "notLoaded") unloadHint.resolve();
			});
		});
		if (wasCodexAppServerThreadClosed(client, options.threadId)) threadClosed = Promise.resolve();
	}
	try {
		if (options.resumeStart && !isCodexAppServerLiveThreadClaimed(client, options.threadId) && isCodexAppServerLiveThreadBackgroundOnly(client, options.threadId)) {
			const deadline = AbortSignal.timeout(CODEX_APP_SERVER_INTERRUPT_TIMEOUT_MS);
			const signal = options.signal ? AbortSignal.any([options.signal, deadline]) : deadline;
			try {
				await options.lifecycleTiming.measure("background-thread-cleanup", () => waitForCodexAppServerThreadBackgroundCleanup(client, options.threadId, signal));
			} catch (error) {
				throwIfCodexThreadLifecycleAborted(options.signal);
				if (!deadline.aborted) throw error;
			}
			options.assertCurrent?.();
			const closed = client.getCloseError();
			if (closed) throw closed;
		}
		const claimed = isCodexAppServerLiveThreadClaimed(client, options.threadId);
		const protectedWork = isCodexAppServerLiveThreadProtected(client, options.threadId);
		if (claimed || protectedWork) {
			embeddedAgentLog$1.debug("codex app-server retained thread release blocked", {
				threadId: options.threadId,
				changedClient: Boolean(changedClient),
				claimed,
				protected: protectedWork,
				backgroundOnly: isCodexAppServerLiveThreadBackgroundOnly(client, options.threadId)
			});
			const message = options.resumeStart && !claimed && protectedWork ? `Codex thread ${options.threadId} still has background work after waiting for cleanup; stop its running work and retry.` : `Codex thread ${options.threadId} is claimed by active work; stop it first.`;
			if (isCodexThreadHeldByRetainedCommands(client, options.threadId)) throw new CodexThreadBackgroundCommandError(message);
			throw new CodexThreadBusyError(message);
		}
		released = await releaseCodexRetainedLiveThread({
			...options,
			client,
			abandonClient: previous ? void 0 : options.abandonClient,
			assertCurrent: options.assertCurrent ? () => {
				options.assertCurrent?.();
				const closed = previous?.client.getCloseError();
				if (closed) throw closed;
			} : void 0
		});
		return released;
	} finally {
		try {
			let ownerExit = previous?.release(!isCodexAppServerLiveThreadClaimed(client, options.threadId) && !isCodexAppServerLiveThreadProtected(client, options.threadId));
			if (!ownerExit && previous && released !== void 0 && options.resumeStart && usesManagedCodexThreadUnloading(options.resumeStart)) ownerExit = new Promise((resolve) => {
				stopWaitingForExit = client.addTransportExitHandler(() => resolve());
			});
			if (ownerExit) {
				const stopped = threadClosed ? [ownerExit, threadClosed] : [ownerExit];
				if (!client.getCloseError() && !wasCodexAppServerThreadClosed(client, options.threadId)) {
					const readController = new AbortController();
					stopReading = () => readController.abort();
					const signal = options.signal ? AbortSignal.any([options.signal, readController.signal]) : readController.signal;
					stopped.push(confirmRetiredThreadUnloaded(options, client, signal, unloadHint.promise, ownerExit, read));
				}
				await waitForShutdown(Promise.race(stopped), client);
			} else if (released && threadClosed) {
				let timer;
				await racePromiseWithAbortSignal(Promise.race([threadClosed, new Promise((resolve) => {
					timer = setTimeout(resolve, CODEX_APP_SERVER_UNSUBSCRIBE_TIMEOUT_MS);
				})]), options.signal, codexThreadLifecycleAbortError).finally(() => clearTimeout(timer));
			}
		} finally {
			stopReading?.();
			stopWaitingForExit?.();
			stopWatching?.();
		}
	}
}
async function tryReuseCodexLiveThread(options) {
	const { params, binding, bindingIdentity, clientId, dynamicToolsFingerprint, environmentSelectionFingerprint, lifecycleTiming, ringZeroActive, restrictedToolSurface, startModelSelection, throwIfAborted } = options;
	const incognito = isIncognitoSessionKey(params.params.sessionKey);
	const reuseInstructionSources = (sources) => {
		if (instructionPathKey(binding.cwd) !== instructionPathKey(params.cwd) || binding.environmentSelectionFingerprint !== environmentSelectionFingerprint) return null;
		return sources && !("observedPaths" in sources) ? { observedPaths: sources } : sources;
	};
	const creationPolicy = incognito ? readCodexLiveThreadEphemeralPolicy(params.client, binding.threadId) : void 0;
	if (creationPolicy && options.admittedNativeThread?.status?.type !== "notLoaded") {
		const effectivePolicy = createCodexEphemeralThreadPolicy(params, options.effectiveConfig.config);
		if (creationPolicy.autoCompactTokenLimit !== effectivePolicy.autoCompactTokenLimit || creationPolicy.autoCompactTokenLimitScope !== effectivePolicy.autoCompactTokenLimitScope) throw new CodexIncognitoPolicyChangeError("compaction settings");
	}
	if (incognito && (binding.preserveNativeModel || binding.connectionScope === "supervision")) {
		if (options.admittedNativeThread?.status?.type === "notLoaded") return { kind: "rotate" };
		if (binding.clientId === clientId && binding.clientId && ((await options.buildLoadedPluginThreadConfig(binding))?.fingerprint ?? binding.pluginAppsFingerprint) === binding.pluginAppsFingerprint) {
			if (!creationPolicy && params.appServer.serviceTier === "ultrafast") throw new CodexIncognitoPolicyChangeError("compaction settings");
			await prepareCodexThreadFinalConfigPatch(params, options.nativeModelInputTools, binding);
			throwIfAborted();
			params.assertCurrent?.();
			return {
				kind: "ready",
				binding: {
					...binding,
					admittedModelIdentity: options.admittedNativeThread ? {
						model: options.admittedNativeThread.model ?? void 0,
						modelProvider: options.admittedNativeThread.modelProvider ?? void 0
					} : void 0,
					preparedOpenClawBaseInstructions: creationPolicy?.baseInstructions,
					preparedInstructionSources: reuseInstructionSources(creationPolicy?.instructionSources),
					lifecycle: { action: "resumed" }
				}
			};
		}
		return { kind: "rotate" };
	}
	if (!binding.clientId || binding.clientId !== clientId || params.inferenceRoute && !getCodexInferenceThread(params.client, binding.threadId) || ringZeroActive && !incognito) return { kind: "resume" };
	const retainedThread = await consumeCodexAppServerLiveThread(params.client, binding.threadId);
	if (!retainedThread) return { kind: "resume" };
	const assertWarmOwner = () => {
		throwIfAborted();
		if (!isCodexAppServerClientRuntimeLive(params.client)) throw params.client.getCloseError() ?? /* @__PURE__ */ new Error("codex app-server client is closed");
		try {
			retainedThread.assertCurrent();
			params.params.hostCapabilities.assertActive();
			params.assertCurrent?.();
		} catch (cause) {
			throw new AgentHarnessPreflightError$1("Codex warm thread ownership changed before this turn could run. No turn was sent; reconnect before continuing, or start a new conversation if the original thread was closed.", { cause });
		}
	};
	let ownershipTransferred = false;
	let preserveSubscription = false;
	let nativeThread;
	const cleanup = async (retainSubscription, ownership = retainedThread) => {
		let failure;
		try {
			let pendingRetention;
			if (retainSubscription) try {
				const currentBinding = await params.bindingStore.readAsync(bindingIdentity);
				const retain = () => {
					assertWarmOwner();
					if (isSameCodexAppServerThreadOwner(currentBinding, binding)) pendingRetention = retainCodexAppServerBindingSubscription(params.client, binding.threadId, ownership);
				};
				if (params.authority) await params.authority.withCurrent(retain);
				else retain();
			} catch {}
			if (pendingRetention) {
				if (!await pendingRetention) failure = { cause: /* @__PURE__ */ new Error("Codex live thread ownership could not be returned to its session") };
			} else await retainedThread.release(binding.threadId);
		} catch (cause) {
			failure = { cause };
		}
		if (failure) await abandonCodexLiveThreadRelease({
			client: params.client,
			abandonClient: params.abandonClient,
			lifecycleTiming,
			threadId: binding.threadId
		}, failure.cause);
	};
	try {
		assertWarmOwner();
		if (binding.preserveNativeModel || binding.connectionScope === "supervision") {
			try {
				nativeThread = options.admittedNativeThread ?? await assertAdoptedCodexThreadResumeAllowed(params, binding.threadId, options, assertWarmOwner);
			} catch (error) {
				assertWarmOwner();
				const currentBinding = await params.bindingStore.readAsync(bindingIdentity);
				assertWarmOwner();
				preserveSubscription = isSameCodexAppServerThreadOwner(currentBinding, binding);
				throw error;
			}
			assertWarmOwner();
			if (nativeThread.status?.type === "notLoaded") {
				preserveSubscription = true;
				return { kind: "resume" };
			}
		}
		const nativeModel = binding.connectionScope === "supervision" ? nativeThread?.model?.trim() : void 0;
		const promptBinding = nativeModel ? {
			...binding,
			model: nativeModel
		} : binding;
		const pluginThreadConfig = await options.buildLoadedPluginThreadConfig(binding);
		assertWarmOwner();
		if (pluginThreadConfig && pluginThreadConfig.fingerprint !== binding.pluginAppsFingerprint) {
			preserveSubscription = true;
			return { kind: "rotate" };
		}
		const prebuiltFinalConfigPatch = await prepareCodexThreadFinalConfigPatch(params, options.nativeModelInputTools, binding);
		const pluginAppsConfigPatch = pluginThreadConfig?.configPatch ?? (params.pluginThreadConfig?.enabled && binding.pluginAppPolicyContext ? buildCodexPluginAppsConfigPatchFromPolicyContext(binding.pluginAppPolicyContext) : void 0);
		const resumeAuthProfileId = binding.connectionScope === "supervision" ? void 0 : params.params.authProfileId ?? binding.authProfileId;
		const resumeConfig = buildCodexThreadRequestConfig(params, options, pluginAppsConfigPatch, prebuiltFinalConfigPatch.configPatch);
		const resumeParams = await lifecycleTiming.measure("warm-thread-resume-params", () => options.buildResumeParams(promptBinding, resumeAuthProfileId, resumeConfig));
		options.assertInferenceConfig(resumeParams.config, resumeParams.modelProvider ?? (binding.preserveNativeModel ? nativeThread?.modelProvider?.trim() || binding.modelProvider : void 0));
		const ephemeralPolicy = retainedThread.ephemeralPolicy;
		if (incognito && (!ephemeralPolicy || ephemeralPolicy.developerInstructions !== buildCodexThreadGenericInstructions(params.params, {
			...params,
			config: resumeParams.config
		}) || ephemeralPolicy.baseInstructions !== options.resolveOpenClawBaseInstructions(promptBinding) || getCodexInferenceThread(params.client, binding.threadId) !== params.inferenceRoute || [...params.inferenceProviderRoutes?.keys() ?? []].some((provider) => !getCodexInferenceThreadQualification(params.client, binding.threadId)?.hasProvider(provider)))) {
			preserveSubscription = true;
			throw new CodexIncognitoPolicyChangeError();
		}
		if (options.requireRestrictedThreadConfigFingerprint && (Boolean(binding.nativeToolPolicyRestricted) !== restrictedToolSurface || params.nativeCodeModeEnabled !== false || binding.restrictedThreadConfigFingerprint !== fingerprintRestrictedThreadConfig(resumeParams, resumeAuthProfileId, dynamicToolsFingerprint, params.params, options.hostSystemAgentActive, binding, params))) {
			preserveSubscription = true;
			if (incognito) throw new CodexIncognitoPolicyChangeError("creation policy");
			return { kind: "rotate" };
		}
		const liveThreadConfigFingerprint = incognito ? retainedThread.configFingerprint : fingerprintCodexThreadConfig(resumeParams, resumeAuthProfileId, dynamicToolsFingerprint, binding, params);
		if (isCodexNativeSectionStale(params, binding.threadId, ephemeralPolicy) || retainedThread.configFingerprint !== liveThreadConfigFingerprint) {
			preserveSubscription = true;
			return {
				kind: "resume",
				prebuiltFinalConfigPatch
			};
		}
		try {
			await attestCodexThreadToolSurface({
				client: params.client,
				threadId: binding.threadId,
				appIds: pluginThreadConfig?.provisionalAppIds ?? [],
				signal: params.signal,
				threadConfig: resumeParams.config,
				restrictedToolSurface,
				lifecycleTiming,
				assertCurrent: assertWarmOwner,
				withCurrent: params.authority?.withCurrent
			});
		} catch (error) {
			assertWarmOwner();
			throw error;
		}
		assertWarmOwner();
		const refreshesInstructions = ephemeralPolicy !== void 0 && ephemeralPolicy.refreshableInstructions !== params.refreshableInstructions;
		if (refreshesInstructions) try {
			if (!incognito && binding.threadPolicyFingerprint !== void 0) {
				if (!await lifecycleTiming.measure("warm-thread-invalidate-policy", () => params.bindingStore.mutate(bindingIdentity, {
					kind: "patch",
					threadId: binding.threadId,
					patch: { threadPolicyFingerprint: void 0 }
				}, assertWarmOwner, params.authority))) throw new CodexThreadBindingConflictError(binding.threadId, "refreshing reused thread instructions");
				assertWarmOwner();
			}
			await refreshCodexThreadInstructions({
				client: params.client,
				threadId: binding.threadId,
				refreshableInstructions: params.refreshableInstructions,
				timeoutMs: params.appServer.requestTimeoutMs,
				signal: params.signal,
				assertCurrent: assertWarmOwner,
				withCurrent: params.authority?.withCurrent
			});
		} catch (error) {
			preserveSubscription = true;
			throw error;
		}
		const nativeHookRelayGeneration = prebuiltFinalConfigPatch.nativeHookRelayGeneration ?? binding.nativeHookRelayGeneration;
		const model = binding.preserveNativeModel ? nativeThread?.model?.trim() || binding.model : startModelSelection.model;
		const modelProvider = binding.preserveNativeModel ? nativeThread?.modelProvider?.trim() || binding.modelProvider : binding.modelProvider;
		const bindingPatch = {
			cwd: params.cwd,
			model,
			modelProvider,
			nativeHookRelayGeneration,
			environmentSelectionFingerprint,
			webSearchThreadConfigFingerprint: options.webSearchThreadConfigFingerprint,
			...refreshesInstructions ? { threadPolicyFingerprint: void 0 } : {}
		};
		if (!(incognito || await lifecycleTiming.measure("warm-thread-write-binding", () => params.bindingStore.mutate(bindingIdentity, {
			kind: "patch",
			threadId: binding.threadId,
			patch: bindingPatch
		}, assertWarmOwner, params.authority)))) throw new CodexThreadBindingConflictError(binding.threadId, "committing a reused thread");
		assertWarmOwner();
		lifecycleTiming.mark("thread-ready");
		lifecycleTiming.logSummary({
			runId: params.params.runId,
			sessionId: params.params.sessionId,
			sessionKey: params.params.sessionKey,
			threadId: binding.threadId,
			action: "resumed"
		});
		const liveThreadEphemeralPolicy = ephemeralPolicy && {
			...ephemeralPolicy,
			instructionSources: reuseInstructionSources(ephemeralPolicy.instructionSources),
			refreshableInstructions: params.refreshableInstructions
		};
		ownershipTransferred = true;
		return {
			kind: "ready",
			cleanupOnFailure: () => cleanup(isCodexAppServerLiveThreadProtected(params.client, binding.threadId), {
				...retainedThread,
				configFingerprint: liveThreadConfigFingerprint,
				ephemeralPolicy: liveThreadEphemeralPolicy
			}),
			binding: {
				...binding,
				...!incognito ? bindingPatch : {},
				admittedModelIdentity: nativeThread ? {
					model: nativeThread.model ?? void 0,
					modelProvider: nativeThread.modelProvider ?? void 0
				} : void 0,
				liveThreadConfigFingerprint,
				liveThreadEphemeralPolicy,
				liveThreadOwnership: retainedThread,
				preparedOpenClawBaseInstructions: options.resolveOpenClawBaseInstructions(promptBinding),
				...!incognito && retainedThread.serviceTier && resumeParams.serviceTier === void 0 ? { clearInheritedServiceTier: true } : {},
				preparedInstructionSources: liveThreadEphemeralPolicy?.instructionSources,
				lifecycle: { action: "resumed" }
			}
		};
	} finally {
		if (!ownershipTransferred) await cleanup(preserveSubscription);
	}
}
// extensions/codex/src/app-server/thread-lifecycle-adoption.ts
async function withCodexThreadLifecycleBinding(params, run, onFailure) {
	const identity = sessionBindingIdentity({
		sessionId: params.params.sessionId,
		sessionKey: params.params.sessionKey,
		agentId: params.agentId ?? params.params.agentId,
		config: params.params.config
	});
	const { binding: snapshot, authority, release } = await resolveCodexSessionBinding({
		reclaimStale: true,
		authority: params.authority,
		bindingStore: params.bindingStore,
		identity,
		config: params.params.config,
		storePath: params.params.sessionTarget?.storePath,
		assertCurrent: () => {
			params.params.hostCapabilities.assertActive();
			params.assertCurrent?.();
		},
		signal: params.signal,
		assertBinding: params.params.expectedSessionRuntimeOwnership ? (binding) => assertCodexSessionRuntimeOwnership(binding, params.params.expectedSessionRuntimeOwnership) : void 0
	});
	using _ = { [Symbol.dispose]: release };
	const assertCurrent = authority.assertCurrent;
	const runWithLease = () => params.bindingStore.withLease(identity, async () => {
		const binding = await params.bindingStore.readAsync(identity);
		assertCodexSessionRuntimeOwnership(binding, params.params.expectedSessionRuntimeOwnership);
		if (binding?.threadId !== snapshot?.threadId || binding?.clientId !== snapshot?.clientId) throw new CodexThreadBindingConflictError(binding?.threadId ?? snapshot?.threadId ?? params.params.sessionId, "acquiring thread lifecycle ownership");
		assertCurrent();
		return await run(identity, binding, authority);
	}, {
		assertCurrent,
		authority
	});
	try {
		return snapshot?.pendingResumeConfiguration ? await withExclusiveCodexAppServerThread({
			bindingStore: params.bindingStore,
			identity,
			threadId: snapshot.threadId,
			run: runWithLease
		}) : snapshot ? await withCodexAppServerThreadMutation(snapshot.threadId, runWithLease) : await runWithLease();
	} catch (error) {
		if (onFailure) return await onFailure(error);
		throw error;
	}
}
async function resumePendingCodexThread(params, context) {
	const { binding, contextEngineBinding, lifecycleTiming, restrictedToolSurface } = context;
	if (isIncognitoSessionKey(params.params.sessionKey) || context.transientRestriction || !restrictedToolSurface && binding.nativeToolPolicyRestricted === true || (contextEngineBinding ? !isContextEngineBindingCompatible(binding.contextEngine, contextEngineBinding) : binding.contextEngine !== void 0) || await shouldRotateCodexMultiAgentBinding({
		client: params.client,
		signal: params.signal,
		binding,
		requestedModel: params.params.modelId
	})) throw new Error(`Cannot configure resumed Codex thread ${binding.threadId} under a transient or incompatible session policy. The thread is preserved; retry from its normal session or use /new for the current policy.`);
	const prebuiltPluginThreadConfig = params.pluginThreadConfig?.enabled ? await lifecycleTiming.measure("plugin-config-build", () => params.pluginThreadConfig?.build()) : void 0;
	const clientId = params.client.getInstanceId();
	const resumed = await resumeExistingCodexThread(params, {
		...context,
		prebuiltPluginThreadConfig,
		prepareResume: () => preparePendingCodexThreadResume(params, binding, context.dynamicToolsFingerprint),
		releaseRetainedThread: async (assertCurrent) => {
			const released = await context.releaseRetainedThread(binding.threadId, assertCurrent);
			assertCurrent();
			if (!released || binding.clientId && binding.clientId !== clientId) await releaseCodexConsumedLiveThread({
				client: params.client,
				abandonClient: params.abandonClient,
				lifecycleTiming,
				threadId: binding.threadId,
				assertCurrent,
				withCurrent: params.authority?.withCurrent
			});
			return true;
		}
	});
	if (!resumed) throw new Error(`Codex did not configure resumed thread ${binding.threadId}.`);
	return resumed;
}
async function preparePendingCodexThreadResume(params, binding, dynamicToolsFingerprint) {
	const fail = (reason) => /* @__PURE__ */ new Error(`Cannot configure resumed Codex thread ${binding.threadId}: ${reason}. The thread is preserved; continue it in native Codex or use /new for the current OpenClaw tools.`);
	const agentDir = resolveCodexThreadAgentDir(params);
	const localHome = resolveCodexAppServerLocalHomeDir(params.appServer.start, agentDir);
	if (params.appServer.start.transport !== "stdio" || params.appServer.start.homeScope === "user" || path.resolve(localHome) !== resolveCodexAppServerHomeDir(agentDir) || binding.connectionScope === "supervision" || binding.preserveNativeModel === true) throw fail("configuration adoption requires an OpenClaw-owned local Codex home");
	const assertCurrent = captureCodexThreadResumeAuthority(params, binding, "native-process");
	assertCurrent();
	const { thread } = await params.client.request("thread/read", {
		threadId: binding.threadId,
		includeTurns: false
	}, {
		signal: params.signal,
		assertCurrent,
		withCurrent: params.authority?.withCurrent
	});
	assertCurrent();
	if (thread.id !== binding.threadId || !isCodexThreadNonRunning(thread.status)) throw fail("the native thread is not idle; wait for its current run to finish");
	assertCodexThreadAcceptsDirectInput(thread);
	const observation = observeCodexThreadConfiguration(params, thread, assertCurrent);
	try {
		const rolloutPath = thread.path ?? binding.rolloutPath;
		const metadata = rolloutPath ? await readCodexSessionMeta(path.join(localHome, "sessions"), rolloutPath, binding.threadId) : void 0;
		if (!metadata) throw fail("its native tool catalog could not be read from the selected Codex home");
		try {
			parseCodexNativeToolCatalog(metadata, binding.threadId, dynamicToolsFingerprint);
		} catch {
			throw fail("its immutable native tool catalog does not match the current OpenClaw tools");
		}
		assertCurrent();
		return {
			...observation,
			assertCurrent
		};
	} catch (error) {
		observation.dispose();
		throw error;
	}
}
async function prepareCodexThreadResume(params, binding, context) {
	const assertCurrent = captureCodexThreadResumeAuthority(params, binding, binding.connectionScope === "supervision" ? "connection" : "thread-configuration");
	assertCurrent();
	let thread;
	try {
		thread = await assertAdoptedCodexThreadResumeAllowed(params, binding.threadId, context, assertCurrent);
	} finally {
		assertCurrent();
	}
	if (params.inferenceRoute && binding.clientId === params.client.getInstanceId() && !getCodexInferenceThread(params.client, binding.threadId) && thread.status?.type !== "notLoaded") throw new Error("Codex loaded thread has no owned inference route; reconnect before retrying");
	assertCodexSupervisionThreadLineage(binding, thread);
	return {
		...observeCodexThreadConfiguration(params, thread, assertCurrent),
		assertCurrent
	};
}
function captureCodexThreadResumeAuthority(params, binding, scope) {
	const assertClient = captureCodexAppServerClientLifetime(params.client, scope);
	return () => {
		params.params.hostCapabilities.assertActive();
		params.assertCurrent?.();
		params.signal?.throwIfAborted();
		assertClient();
		if (isCodexAppServerLiveThreadClaimed(params.client, binding.threadId)) throw new CodexAdoptedThreadActiveError();
	};
}
function isCodexThreadNonRunning(status) {
	return status?.type === "idle" || status?.type === "notLoaded" || status?.type === "systemError";
}
const CODEX_REMOTE_THREAD_UNLOAD_DELAY_MS = 6e4;
function remoteCodexRecoveryError(userMessage, cause) {
	return new AgentHarnessPreflightError$1(userMessage, {
		userMessage,
		cause
	});
}
function observeCodexThreadConfiguration(params, thread, assertCurrent) {
	if (!isCodexThreadNonRunning(thread.status)) throw new CodexAdoptedThreadActiveError();
	const settledSystemError = thread.status.type === "systemError";
	const remoteSystemError = settledSystemError && params.appServer.start.transport === "websocket";
	if (remoteSystemError && thread.ephemeral === true) throw remoteCodexRecoveryError("Codex cannot unload this in-memory thread without losing its history. Continue it on its current Codex client.");
	const managedThreadUnloading = usesManagedCodexThreadUnloading(params.appServer.start);
	let unloaded = thread.status.type === "notLoaded";
	let closed = false;
	let expired = false;
	let timer;
	let onUnload;
	const dispose = params.client.addNotificationHandler((notification) => {
		const isClosed = notification.method === "thread/closed";
		if (isJsonObject(notification.params) && notification.params.threadId === thread.id && (isClosed || !managedThreadUnloading && notification.method === "thread/status/changed" && isJsonObject(notification.params.status) && notification.params.status.type === "notLoaded")) {
			closed ||= isClosed;
			unloaded = true;
			onUnload?.();
		}
	});
	const waitForUnload = async (requireClosed = false) => {
		assertCurrent();
		const timeoutMs = CODEX_THREAD_UNLOAD_CONFIRMATION_TIMEOUT_MS + (remoteSystemError ? CODEX_REMOTE_THREAD_UNLOAD_DELAY_MS : 0);
		timer ??= setTimeout(() => {
			expired = true;
			onUnload?.();
		}, timeoutMs);
		if (!(requireClosed ? closed : unloaded) && !expired) await new Promise((resolve) => {
			const finish = () => {
				removeCloseHandler?.();
				params.signal?.removeEventListener("abort", finish);
				onUnload = void 0;
				resolve();
			};
			const removeCloseHandler = remoteSystemError ? params.client.addCloseHandler(finish) : void 0;
			onUnload = finish;
			params.signal?.addEventListener("abort", finish, { once: true });
			if (params.signal?.aborted) finish();
		});
		assertCurrent();
		return (requireClosed ? closed : unloaded) && !expired;
	};
	const releaseFailedRemoteRuntime = async (releasedOnCurrentClient) => {
		if (!remoteSystemError) return;
		const assertReleaseCurrent = () => {
			assertCurrent();
			if (isCodexAppServerLiveThreadProtected(params.client, thread.id)) throw new CodexAdoptedThreadActiveError();
		};
		const options = {
			signal: params.signal,
			timeoutMs: CODEX_APP_SERVER_UNSUBSCRIBE_TIMEOUT_MS,
			assertCurrent: assertReleaseCurrent,
			withCurrent: params.authority?.withCurrent
		};
		const readUnloaded = async () => {
			const { thread: current } = await params.client.request("thread/read", {
				threadId: thread.id,
				includeTurns: false
			}, options);
			assertReleaseCurrent();
			if (current.id !== thread.id) throw new Error("Codex returned another thread during remote unload");
			assertCodexThreadAcceptsDirectInput(current);
			if (current.status?.type === "active") throw new CodexAdoptedThreadActiveError();
			if (!isCodexThreadNonRunning(current.status)) throw new Error("Codex returned an unknown thread status during remote unload");
			return current.status.type === "notLoaded";
		};
		try {
			if (!releasedOnCurrentClient) {
				await unsubscribeCodexAppServerLiveThread(params.client, thread.id, CODEX_APP_SERVER_UNSUBSCRIBE_TIMEOUT_MS, assertReleaseCurrent, (write) => withCodexThreadWriteCurrent(params, write));
				assertReleaseCurrent();
			}
			if (await readUnloaded()) unloaded = true;
			else {
				await waitForUnload();
				unloaded = await readUnloaded();
			}
		} catch (cause) {
			assertReleaseCurrent();
			if (cause instanceof AgentHarnessPreflightError$1) throw cause;
			throw remoteCodexRecoveryError("Codex could not confirm release of the previous remote thread runtime. The saved thread is preserved. Reconnect before retrying.", cause);
		}
		if (!unloaded) throw remoteCodexRecoveryError("Codex still retains the previous remote thread runtime. The saved thread is preserved. Close it in other Codex clients and retry after the app-server unloads it.");
		throw remoteCodexRecoveryError("Codex unloaded the failed remote runtime. Retry your message to continue the saved conversation.");
	};
	return {
		model: thread.model,
		modelProvider: thread.modelProvider,
		dispose: () => {
			clearTimeout(timer);
			dispose();
		},
		settledSystemError,
		releaseFailedRemoteRuntime,
		waitForUnload,
		assertConfigured: () => {
			assertCurrent();
			if (!unloaded) throw new Error("Codex did not confirm unloading its previous configuration. The thread is preserved; stop competing native work and reconnect before retrying.");
		}
	};
}
// extensions/codex/src/app-server/thread-lifecycle-projection.ts
async function qualifyCodexProjectionBackgroundWork(params, binding, preflight, prepareRequestContext, buildLoadedPluginThreadConfig) {
	if (binding.clientId !== params.client.getInstanceId()) return "client-mismatch";
	const next = preflight.contextEngineBinding;
	if (!next || binding.contextEngine?.engineId !== next.engineId || binding.contextEngine?.policyFingerprint !== next.policyFingerprint) return "engine-policy-mismatch";
	if (binding.dynamicToolsFingerprint && !areCodexDynamicToolFingerprintsCompatible({
		previous: binding.dynamicToolsFingerprint,
		next: preflight.dynamicToolsFingerprint,
		nextLegacy: preflight.legacyDynamicToolsFingerprint
	})) return "tool-mismatch";
	if (!isCodexAppServerLiveThreadBackgroundOnly(params.client, binding.threadId)) return "not-background-only";
	const pluginThreadConfig = await buildLoadedPluginThreadConfig(binding);
	if (pluginThreadConfig && pluginThreadConfig.fingerprint !== binding.pluginAppsFingerprint) return "plugin-policy-mismatch";
	const context = await prepareRequestContext();
	const finalConfig = await prepareCodexThreadFinalConfigPatch(params, context.nativeModelInputTools, binding);
	const pluginConfig = pluginThreadConfig?.configPatch ?? (params.pluginThreadConfig?.enabled && binding.pluginAppPolicyContext ? buildCodexPluginAppsConfigPatchFromPolicyContext(binding.pluginAppPolicyContext) : void 0);
	const authProfileId = binding.connectionScope === "supervision" ? void 0 : params.params.authProfileId ?? binding.authProfileId;
	const resumeParams = await context.buildResumeParams(binding, authProfileId, buildCodexThreadRequestConfig(params, context, pluginConfig, finalConfig.configPatch));
	if (!isCodexAppServerLiveThreadBackgroundOnly(params.client, binding.threadId)) return "not-background-only";
	return isCodexAppServerLiveThreadBackgroundOnly(params.client, binding.threadId, fingerprintCodexThreadConfig(resumeParams, authProfileId, context.dynamicToolsFingerprint, binding, params)) ? "retained" : "immutable-config-mismatch";
}
// extensions/codex/src/app-server/thread-remote-runtime.ts
function matchCodexRemoteResumeRuntimeFingerprint(params, binding) {
	const { appServer, appServerRuntimeFingerprint: current, client } = params;
	const saved = binding.appServerRuntimeFingerprint;
	const { start } = appServer;
	if (!saved || !current || current === saved || binding.connectionScope !== void 0 || binding.nativeToolPolicyRestricted || binding.restrictedThreadConfigFingerprint || binding.ringZeroConfigFingerprint !== void 0 || params.nativeCodeModeEnabled === false || appServer.connectionClass !== "remote" || start.transport !== "websocket" || !start.url || URL.parse(start.url)?.protocol !== "wss:") return;
	const runtimeIdentity = client.getRuntimeIdentity();
	if (!runtimeIdentity?.serverVersion || !runtimeIdentity.userAgent || !runtimeIdentity.codexHome || !runtimeIdentity.platformFamily || !runtimeIdentity.platformOs || current !== buildCodexAppServerRuntimeFingerprint({
		appServer,
		runtimeIdentity
	})) return;
	const echoStart = " (openclaw; ";
	const liveEcho = `${echoStart}${OPENCLAW_VERSION})`;
	const userAgentPrefix = runtimeIdentity.userAgent.slice(0, -liveEcho.length);
	if (!runtimeIdentity.userAgent.endsWith(liveEcho) || !parse(OPENCLAW_VERSION) || !userAgentPrefix || userAgentPrefix.includes(echoStart)) return;
	const savedFingerprint = asOptionalRecord(safeParseJson(saved));
	const savedUserAgent = asOptionalRecord(savedFingerprint?.runtimeIdentity)?.userAgent;
	const savedVersion = typeof savedUserAgent === "string" ? savedUserAgent.match(/ \(openclaw; ([0-9][0-9A-Za-z.+-]*)\)$/u)?.[1] : void 0;
	if (!savedVersion || !parse(savedVersion)) return;
	return buildCodexAppServerRuntimeFingerprint({
		appServer,
		runtimeIdentity: {
			...runtimeIdentity,
			userAgent: `${userAgentPrefix}${echoStart}${savedVersion})`
		}
	}) === saved ? saved : void 0;
}
// extensions/codex/src/app-server/thread-supervision-cleanup.ts
function withPendingSupervisionCleanup(pending, cleanupThreadIds) {
	return {
		sourceThreadId: pending.sourceThreadId,
		...pending.connectionFingerprint ? { connectionFingerprint: pending.connectionFingerprint } : {},
		...pending.lastTurnId ? { lastTurnId: pending.lastTurnId } : {},
		...cleanupThreadIds.length > 0 ? { cleanupThreadIds } : {}
	};
}
async function cleanPendingSupervisionArtifacts(client, pending) {
	const remaining = [];
	for (const threadId of pending.cleanupThreadIds ?? []) try {
		await client.request("thread/archive", { threadId }, { timeoutMs: CODEX_APP_SERVER_UNSUBSCRIBE_TIMEOUT_MS });
	} catch (error) {
		const message = formatErrorMessage(error).toLowerCase();
		if (message.includes("no rollout found for thread id") || message.includes("thread not found") || message.includes("already archived")) continue;
		await unsubscribeCodexThreadBestEffort(client, {
			threadId,
			timeoutMs: CODEX_APP_SERVER_UNSUBSCRIBE_TIMEOUT_MS
		});
		embeddedAgentLog$1.warn("failed to archive temporary Codex supervision thread", {
			threadId,
			error
		});
		remaining.push(threadId);
	}
	return remaining;
}
// extensions/codex/src/app-server/thread-supervision.ts
async function materializePendingSupervisionBranch(params) {
	let pending = params.binding.pendingSupervisionBranch;
	const requestOptions = {
		signal: params.signal,
		assertCurrent: params.throwIfAborted,
		withCurrent: params.authority?.withCurrent
	};
	const requestCreatedThread = (kind, request) => params.lifecycleTiming.measure(kind === "probe" ? "supervision-model-probe-fork" : "supervision-thread-start", async () => {
		try {
			return await request();
		} catch (error) {
			if (error instanceof CodexAppServerRpcError) throw kind === "probe" ? error : new CodexThreadStartRequestError(error);
			throw new CodexAppServerUnsafeSubscriptionError(kind === "probe" ? "Codex model test fork may have materialized without a response" : "Supervised Codex branch may have started without a response", { cause: error });
		}
	});
	const attestRestrictedToolSurface = (threadId, config) => params.lifecycleTiming.measure("restricted-tool-surface-mcp-attestation", () => attestCodexRestrictedToolSurfaceMcpServersDisabled(params.client, threadId, config ?? void 0, params.signal));
	const connectionFingerprint = buildCodexAppServerConnectionFingerprint(params.appServer, params.attempt.agentDir);
	if (!pending.connectionFingerprint || pending.connectionFingerprint !== connectionFingerprint) throw new Error("Codex supervision source connection changed before branch materialization");
	pending = await recoverPendingSupervisionArtifacts(params, pending);
	params.throwIfAborted();
	const historyDeadline = performance.now() + params.appServer.requestTimeoutMs;
	const remainingHistoryMs = () => {
		params.throwIfAborted();
		const timeoutMs = Math.ceil(historyDeadline - performance.now());
		if (timeoutMs <= 0) throw new Error("Codex supervision history read timed out");
		return timeoutMs;
	};
	const { thread: sourceThread } = await params.lifecycleTiming.measure("supervision-source-read", () => readCodexSupervisionHistory(clientHistorySource(params.client, () => ({
		...requestOptions,
		timeoutMs: remainingHistoryMs()
	})), pending.sourceThreadId, { throughTurnId: pending.lastTurnId ?? null }));
	remainingHistoryMs();
	if (!pending.lastTurnId && (sourceThread.status?.type === "active" || (sourceThread.turns?.length ?? 0) > 0)) throw new Error("Codex source changed after Continue. This chat has a fixed, empty history. Continue in the original Codex session or start a new thread.");
	const history = projectBoundedCodexThreadHistory({
		thread: sourceThread,
		throughTurnId: pending.lastTurnId ?? null,
		importedAt: Date.now(),
		modelProvider: sourceThread.modelProvider
	});
	let bindingCommitted = false;
	let provisionalCleanupSafe = true;
	let cleanupExpected = pending;
	const trackPendingSupervisionArtifacts = async (cleanupThreadIds) => {
		const expected = pending;
		pending = withPendingSupervisionCleanup(pending, cleanupThreadIds);
		let updated;
		try {
			updated = await params.bindingStore.mutate(params.bindingIdentity, {
				kind: "patch-pending-supervision-branch",
				expected,
				pending
			});
		} catch (error) {
			try {
				const current = await params.bindingStore.readAsync(params.bindingIdentity);
				if (matchesPendingSupervisionState(current, pending)) cleanupExpected = pending;
				else if (matchesPendingSupervisionState(current, expected)) cleanupExpected = expected;
				else throw new CodexThreadBindingConflictError(pending.sourceThreadId, "verifying supervised Codex cleanup tracking");
			} catch (verificationError) {
				provisionalCleanupSafe = false;
				throw new CodexAppServerUnsafeSubscriptionError(`Codex supervised branch cleanup tracking could not be verified: ${cleanupThreadIds.join(", ")}`, { cause: new AggregateError([error, verificationError], void 0, { cause: error }) });
			}
			throw error;
		}
		cleanupExpected = updated ? pending : void 0;
		if (!updated) throw new CodexThreadBindingConflictError(pending.sourceThreadId, "tracking supervised Codex branch cleanup");
	};
	try {
		const probeParams = buildPendingSupervisionProbeForkParams(params, pending);
		const rawProbeResponse = await requestCreatedThread("probe", () => params.client.request("thread/fork", probeParams, requestOptions));
		const probeThreadId = requireDistinctSupervisionThreadId({
			threadId: readSupervisionResponseThreadId(rawProbeResponse),
			sourceThreadId: pending.sourceThreadId,
			role: "model test"
		});
		let probeResponse;
		try {
			params.throwIfAborted();
			probeResponse = assertCodexThreadForkResponse(rawProbeResponse);
			if (params.restrictedToolSurface) await attestRestrictedToolSurface(probeThreadId, probeParams.config);
		} finally {
			await unsubscribeCodexAppServerLiveThread(params.client, probeThreadId, CODEX_APP_SERVER_UNSUBSCRIBE_TIMEOUT_MS).catch((cause) => {
				throw new CodexAppServerUnsafeSubscriptionError(`Codex model test subscription could not be released: ${probeThreadId}`, { cause });
			});
		}
		params.throwIfAborted();
		const nativeModel = requireNonBlankSupervisionValue(probeResponse.model, "native model");
		const nativeModelProvider = requireNonBlankSupervisionValue(probeResponse.modelProvider, "native model provider");
		const threadProvider = probeResponse.thread.modelProvider?.trim();
		if (threadProvider && threadProvider !== nativeModelProvider) throw new Error(`Codex supervision model provider mismatch: ${nativeModelProvider} != ${threadProvider}`);
		const nativeAttempt = {
			...params.attempt,
			modelId: nativeModel
		};
		const nativeStartOptions = {
			...params,
			preserveNativeCollaboration: true,
			model: nativeModel,
			modelProvider: nativeModelProvider,
			nativeModelProvider,
			preparedRuntimePrompt: prepareCodexThreadPrompt(nativeAttempt, {
				provider: nativeModelProvider,
				modelId: nativeModel
			})
		};
		const startParams = await buildThreadStartParams(nativeAttempt, nativeStartOptions);
		const openClawBaseInstructions = resolveCodexOpenClawBaseInstructions(nativeAttempt, nativeStartOptions);
		assertExactSupervisionModelSelection(startParams, {
			model: nativeModel,
			modelProvider: nativeModelProvider,
			operation: "thread/start request"
		});
		const rawStartResponse = await requestCreatedThread("canonical", () => params.client.request("thread/start", startParams, requestOptions));
		const finalThreadId = requireDistinctSupervisionThreadId({
			threadId: readSupervisionResponseThreadId(rawStartResponse),
			sourceThreadId: pending.sourceThreadId,
			otherThreadId: probeThreadId,
			role: "supervised branch"
		});
		await trackPendingSupervisionArtifacts([finalThreadId]);
		params.throwIfAborted();
		const startResponse = assertCodexThreadStartResponse(rawStartResponse);
		assertExactSupervisionModelSelection(startResponse, {
			model: nativeModel,
			modelProvider: nativeModelProvider,
			operation: "thread/start response"
		});
		if (params.restrictedToolSurface) await attestRestrictedToolSurface(finalThreadId, startParams.config);
		if (params.provisionalAppIds?.length) try {
			await params.lifecycleTiming.measure("plugin-app-attestation", () => checkCodexThreadAppAvailability({
				client: params.client,
				threadId: finalThreadId,
				appIds: params.provisionalAppIds ?? [],
				signal: params.signal
			}));
		} catch (error) {
			if (!await discardUnattestedCodexPluginThread({
				client: params.client,
				threadId: finalThreadId,
				ephemeral: startParams.ephemeral === true
			})) {
				provisionalCleanupSafe = false;
				throw new CodexAppServerUnsafeSubscriptionError("Codex supervised plugin app attestation cleanup failed", { cause: error });
			}
			await trackPendingSupervisionArtifacts([]);
			throw error;
		}
		if (history.responseItems.length > 0) {
			await params.lifecycleTiming.measure("supervision-history-inject", () => params.client.request("thread/inject_items", {
				threadId: finalThreadId,
				items: history.responseItems
			}, requestOptions));
			params.throwIfAborted();
		}
		const historyCoveredThrough = (/* @__PURE__ */ new Date()).toISOString();
		const bindingModelProvider = await params.normalizeBindingModelProvider(params.attempt.authProfileId, nativeModelProvider);
		let committed = false;
		try {
			committed = await params.bindingStore.mutate(params.bindingIdentity, {
				kind: "commit-pending-supervision-branch",
				expected: pending,
				threadId: finalThreadId,
				patch: {
					...params.bindingPatch,
					model: nativeModel,
					modelProvider: bindingModelProvider,
					reasoningEffort: startResponse.reasoningEffort,
					historyCoveredThrough
				}
			}, params.throwIfAborted, params.authority);
		} catch (error) {
			let current;
			try {
				current = await params.bindingStore.readAsync(params.bindingIdentity);
			} catch (readError) {
				provisionalCleanupSafe = false;
				throw new CodexAppServerUnsafeSubscriptionError(`Supervised Codex branch binding could not be verified: ${finalThreadId}`, { cause: new AggregateError([error, readError]) });
			}
			if (current?.threadId === finalThreadId && current.connectionScope === "supervision" && current.supervisionSourceThreadId === pending.sourceThreadId && current.appServerRuntimeFingerprint === connectionFingerprint && current.pendingSupervisionBranch === void 0 && current.model === nativeModel && current.modelProvider === bindingModelProvider && current.historyCoveredThrough === historyCoveredThrough) committed = true;
			else {
				if (!matchesPendingSupervisionState(current, pending)) {
					provisionalCleanupSafe = false;
					throw new CodexAppServerUnsafeSubscriptionError(`Supervised Codex branch binding changed while commit was uncertain: ${finalThreadId}`, { cause: error });
				}
				throw error;
			}
		}
		if (!committed) throw new CodexThreadBindingConflictError(pending.sourceThreadId, "committing a supervised Codex branch");
		bindingCommitted = true;
		params.lifecycleTiming.mark("thread-ready");
		params.lifecycleTiming.logSummary({
			runId: params.attempt.runId,
			sessionId: params.attempt.sessionId,
			sessionKey: params.attempt.sessionKey,
			threadId: finalThreadId,
			action: "forked"
		});
		return {
			...params.binding,
			...params.bindingPatch,
			threadId: finalThreadId,
			pendingSupervisionBranch: void 0,
			model: nativeModel,
			modelProvider: bindingModelProvider,
			reasoningEffort: startResponse.reasoningEffort,
			historyCoveredThrough,
			admittedModelIdentity: {
				model: startResponse.model,
				modelProvider: startResponse.modelProvider ?? void 0
			},
			preparedOpenClawBaseInstructions: openClawBaseInstructions,
			preparedInstructionSources: startResponse.instructionSources,
			lifecycle: { action: "forked" }
		};
	} catch (error) {
		if (bindingCommitted) throw error;
		if (!provisionalCleanupSafe) {
			await params.abandonClient();
			throw error;
		}
		const remaining = await cleanPendingSupervisionArtifacts(params.client, pending);
		const nextPending = withPendingSupervisionCleanup(pending, remaining);
		let cleanupStateError;
		if (cleanupExpected && !isDeepStrictEqual(cleanupExpected, nextPending)) try {
			await params.bindingStore.mutate(params.bindingIdentity, {
				kind: "patch-pending-supervision-branch",
				expected: cleanupExpected,
				pending: nextPending
			});
		} catch (stateError) {
			cleanupStateError = stateError;
		}
		const unsafeCleanup = remaining.length > 0 || error instanceof CodexAppServerUnsafeSubscriptionError;
		if (unsafeCleanup) await params.abandonClient();
		if (cleanupStateError) {
			const cause = new AggregateError([error, cleanupStateError], "Codex supervised branch cleanup state could not be recorded", { cause: error });
			if (unsafeCleanup) throw new CodexAppServerUnsafeSubscriptionError("Codex supervised branch cleanup state could not be recorded", { cause });
			throw cause;
		}
		if (remaining.length > 0) throw new CodexAppServerUnsafeSubscriptionError(`Codex supervised branch cleanup remains pending: ${remaining.join(", ")}`, { cause: error });
		throw error;
	}
}
function buildPendingSupervisionProbeForkParams(params, pending) {
	const runtimeConfig = buildCodexRuntimeThreadConfigForRun(params.attempt, params.config, params);
	return {
		threadId: pending.sourceThreadId,
		...pending.lastTurnId ? { lastTurnId: pending.lastTurnId } : {},
		cwd: params.cwd,
		approvalPolicy: params.appServer.approvalPolicy,
		approvalsReviewer: resolveCodexThreadApprovalsReviewer(params.appServer, runtimeConfig),
		...codexThreadSandboxOrPermissions(params.appServer),
		...params.appServer.serviceTier !== void 0 ? { serviceTier: params.appServer.serviceTier } : {},
		config: runtimeConfig,
		developerInstructions: params.developerInstructions ?? buildDeveloperInstructions(params.attempt, {
			dynamicTools: params.dynamicTools,
			nativeCodeModeEnabled: params.nativeCodeModeEnabled !== false,
			nativeCodeModeOnlyEnabled: runtimeConfig["features.code_mode_only"] === true
		}),
		ephemeral: true,
		threadSource: "appServer",
		excludeTurns: true
	};
}
function requireNonBlankSupervisionValue(value, label) {
	if (typeof value !== "string" || !value.trim()) throw new Error(`Codex supervision ${label} is missing`);
	return value.trim();
}
function matchesPendingSupervisionState(binding, expected) {
	return binding?.connectionScope === "supervision" && binding.supervisionSourceThreadId === expected.sourceThreadId && matchesPendingSupervisionBranch(binding, expected);
}
function requireDistinctSupervisionThreadId(params) {
	let threadId;
	try {
		threadId = requireNonBlankSupervisionValue(params.threadId, `${params.role} thread id`);
	} catch (error) {
		throw new CodexAppServerUnsafeSubscriptionError(`Codex supervision ${params.role} may have materialized without a safe thread id`, { cause: error });
	}
	if (threadId === params.sourceThreadId || threadId === params.otherThreadId) throw new CodexAppServerUnsafeSubscriptionError(`Codex supervision ${params.role} reused an existing thread: ${threadId}`);
	return threadId;
}
async function recoverPendingSupervisionArtifacts(params, pending) {
	if (!pending.cleanupThreadIds?.length) return pending;
	const remaining = await cleanPendingSupervisionArtifacts(params.client, pending);
	const next = withPendingSupervisionCleanup(pending, remaining);
	const incomplete = remaining.length > 0;
	if (!incomplete || remaining.length !== pending.cleanupThreadIds.length) {
		if (!await params.bindingStore.mutate(params.bindingIdentity, {
			kind: "patch-pending-supervision-branch",
			expected: pending,
			pending: next
		})) throw new CodexThreadBindingConflictError(pending.sourceThreadId, incomplete ? "recording supervised Codex cleanup recovery" : "recovering a supervised Codex branch");
	}
	if (incomplete) throw new Error(`Codex supervised branch cleanup must finish before retry: ${remaining.join(", ")}`);
	return next;
}
// extensions/codex/src/app-server/thread-lifecycle-run.ts
async function startOrResumeThread(input) {
	const incognito = isIncognitoSessionKey(input.params.sessionKey);
	const clientId = input.client.getInstanceId();
	let cleanupWarmBinding;
	const prepare = async (bindingIdentity, saved, authority) => {
		const assert = authority.assertCurrent;
		const params = {
			...input,
			assertCurrent: assert,
			authority
		};
		const expectedOwnership = params.params.expectedSessionRuntimeOwnership;
		let binding = assertReviewedThread(params.params.providerReviewAcknowledgment, saved);
		let selectionBinding = binding;
		const assertReplacementAllowed = (operation) => {
			if (params.params.providerReviewAcknowledgment) throw new Error(`Cannot acknowledge provider review while ${operation}. The reviewed thread is preserved; restore its original tools and runtime configuration, then retry the acknowledgment from the original conversation.`);
			assertCodexBindingMayBeReplaced(binding, operation, expectedOwnership);
		};
		if (hasCodexNativeToolCatalog(binding)) {
			const nativeCatalog = await loadCodexNativeToolCatalog({
				client: params.client,
				binding,
				appServer: params.appServer,
				agentDir: resolveCodexThreadAgentDir(params),
				authority,
				assertCurrent: () => {
					params.signal?.throwIfAborted();
					assert();
				}
			});
			if (!isDeepStrictEqual(params.dynamicTools, nativeCatalog)) throw new Error("Saved Codex declarations changed after tool preparation; retry the turn on its preserved native thread.");
		}
		const preflight = await prepareCodexThreadLifecyclePreflight(params);
		const callerConfig = params.config;
		const { contextEngineBinding, dynamicToolsContainDeferred, dynamicToolsFingerprint, hostSystemAgentActive, legacyDynamicToolsFingerprint, legacyUserMcpServersFingerprint, lifecycleTiming, nativeSkillIsolationFingerprint, networkProxyConfigFingerprint, ringZeroActive, ringZeroClientInstanceId, ringZeroConfigFingerprint, restrictedToolSurface, restrictedToolSurfaceInheritedMcpServerNames, userMcpServersFingerprint, webSearchThreadConfigFingerprint } = preflight;
		let retainBackgroundPredecessor = false;
		let replacementPredecessor;
		const initialBoundThreadId = binding?.threadId;
		const initialBoundClientId = binding?.clientId;
		const initialBoundRestrictedThread = Boolean(binding?.restrictedThreadConfigFingerprint);
		const throwIfAborted = () => throwIfCodexThreadLifecycleAborted(params.signal);
		const turnContext = splitCodexExtraSystemPrompt(params.params).turn;
		let serviceTierAdmission;
		const prepareRequestContext = async () => {
			const context = await prepareCodexThreadRequestContext(params, {
				binding,
				selectionBinding,
				bindingIdentity,
				clientId,
				config: callerConfig,
				preflight,
				serviceTierAdmission,
				assertCurrent: assert,
				throwIfAborted
			});
			serviceTierAdmission = context.serviceTierAdmission;
			if (!params.inferenceRoute) assertCodexNativeContextFallbackAllowed(params.client, binding?.threadId, turnContext, "before-thread-write");
			params.refreshableInstructions = params.inferenceRoute ? input.refreshableInstructions : joinPresentSections(input.refreshableInstructions, input.turnRefreshableInstructions) || void 0;
			params.developerInstructions = params.inferenceRoute || input.developerInstructions === void 0 ? input.developerInstructions : joinPresentSections(input.developerInstructions, turnContext);
			return context;
		};
		const releaseRetainedThread = async (threadId, ownerClientId = initialBoundClientId, assertCurrent, phase = "release") => {
			const wait = phase !== "after-write" && ownerClientId && ownerClientId !== clientId ? params.onPrewriteHandoffWait : void 0;
			wait?.(true);
			const released = await releaseCodexBoundLiveThread({
				client: params.client,
				clientId,
				ownerClientId,
				abandonClient: params.abandonClient,
				lifecycleTiming,
				threadId,
				assertCurrent,
				withCurrent: authority.withCurrent,
				signal: params.signal,
				onHandoffCancelled: phase === "after-write" ? void 0 : params.onPrewriteHandoffCancelled,
				resumeStart: phase === "resume" ? params.appServer.start : void 0
			});
			wait?.(false);
			return released;
		};
		if (binding?.pendingSupervisionBranch) {
			if (params.params.providerReviewAcknowledgment) assertReplacementAllowed("branching the reviewed native thread");
			const requestContext = await prepareRequestContext();
			await releaseRetainedThread(binding.threadId);
			const pendingBinding = binding;
			const pluginThreadConfig = params.pluginThreadConfig?.enabled ? await lifecycleTiming.measure("plugin-config-build", () => params.pluginThreadConfig?.build()) : void 0;
			const finalConfigPatch = await prepareCodexThreadFinalConfigPatch(params, requestContext.nativeModelInputTools);
			const config = lifecycleTiming.measureSync("merge-thread-config", () => buildCodexThreadRequestConfig(params, preflight, pluginThreadConfig?.configPatch, finalConfigPatch.configPatch));
			return publishCodexThreadInferenceBinding(params, await materializePendingSupervisionBranch({
				...params,
				abandonClient: params.abandonClient ?? (() => closeCodexStartupClientBestEffort(params.client)),
				bindingIdentity,
				authority,
				binding: pendingBinding,
				attempt: params.params,
				config,
				hostSystemAgentActive,
				restrictedToolSurface,
				restrictedToolSurfaceInheritedMcpServerNames,
				provisionalAppIds: pluginThreadConfig?.provisionalAppIds,
				throwIfAborted: () => {
					params.assertCurrent?.();
					requestContext.assertInferenceConfig(config);
				},
				lifecycleTiming,
				normalizeBindingModelProvider: requestContext.normalizeBindingModelProvider,
				bindingPatch: {
					cwd: params.cwd,
					...clientId ? { clientId } : {},
					authProfileId: void 0,
					agentWorkspaceDeveloperInstructions: params.agentWorkspaceDeveloperInstructions,
					preserveNativeModel: true,
					...buildCodexThreadBindingPolicy(params, preflight),
					webSearchThreadConfigFingerprint,
					mcpServersFingerprint: params.mcpServersFingerprintEvaluated === true ? params.mcpServersFingerprint : pendingBinding.mcpServersFingerprint,
					nativeHookRelayGeneration: finalConfigPatch.nativeHookRelayGeneration,
					appServerRuntimeFingerprint: buildCodexAppServerConnectionFingerprint(params.appServer, params.params.agentDir),
					pluginAppsFingerprint: pluginThreadConfig?.fingerprint,
					pluginAppsInputFingerprint: pluginThreadConfig?.inputFingerprint,
					pluginAppPolicyContext: pluginThreadConfig?.policyContext,
					conversationSourceTransferComplete: true
				}
			}));
		}
		const stageBindingReplacement = (operation) => {
			const current = binding;
			if (!current?.threadId) return;
			assertReplacementAllowed(operation);
			assert();
			replacementPredecessor = current;
			binding = void 0;
		};
		const rotateStaleBinding = (current, changed, details) => {
			embeddedAgentLog$1.info(`codex app-server ${changed} changed; starting a new thread`, {
				threadId: current.threadId,
				...details
			});
			stageBindingReplacement(`changing ${changed}`);
		};
		const transientDelegationRestriction = params.params.delegationCapability === "report_only" || params.params.delegationCapability === "host_only";
		const persistentWebSearchRestriction = params.webSearchAllowed === false && params.persistentWebSearchAllowed === false;
		const transientNativeToolRestriction = isTransientCodexRestrictedTurn(params.params, hostSystemAgentActive);
		const transientWebSearchRestriction = !ringZeroActive && isTransientWebSearchRestriction(params);
		let preserveExistingBinding = params.ephemeral === true || transientNativeToolRestriction || transientWebSearchRestriction || transientDelegationRestriction || !ringZeroActive && params.nativeProviderWebSearchSupport === "unknown" && !binding?.threadId;
		let restrictedResumeCandidate = false;
		if (binding?.pendingResumeConfiguration) return publishCodexThreadInferenceBinding(params, await resumePendingCodexThread(params, {
			...await prepareRequestContext(),
			binding,
			stageBindingReplacement,
			releaseRetainedThread: (threadId, assertCurrent) => releaseRetainedThread(threadId, initialBoundClientId, assertCurrent, "resume"),
			transientRestriction: transientDelegationRestriction || transientNativeToolRestriction || transientWebSearchRestriction
		}));
		if (binding?.threadId) {
			if (!incognito && !preserveExistingBinding) params.appServerRuntimeFingerprint = matchCodexRemoteResumeRuntimeFingerprint(params, binding) ?? params.appServerRuntimeFingerprint;
			if (binding.nativeSkillIsolationFingerprint !== nativeSkillIsolationFingerprint) {
				embeddedAgentLog$1.debug("codex app-server native skill isolation changed; starting a new thread", { threadId: binding.threadId });
				stageBindingReplacement("rotating stale native skill isolation");
			} else if ((binding.ringZeroConfigFingerprint !== ringZeroConfigFingerprint || binding.ringZeroClientInstanceId !== ringZeroClientInstanceId) && (ringZeroActive || binding.ringZeroConfigFingerprint !== void 0)) {
				embeddedAgentLog$1.debug("codex app-server ring-zero restriction changed; rotating thread", { threadId: binding.threadId });
				stageBindingReplacement("rotating a ring-zero thread binding");
			} else if (shouldRotateCodexAppServerBindingForRuntime({
				connectionClass: params.appServer.connectionClass,
				current: binding.connectionScope === "supervision" ? buildCodexAppServerConnectionFingerprint(params.appServer, params.params.agentDir) : params.appServerRuntimeFingerprint,
				binding: binding.appServerRuntimeFingerprint
			})) rotateStaleBinding(binding, "runtime identity", { connectionClass: params.appServer.connectionClass });
			else if (await shouldRotateCodexMultiAgentBinding({
				client: params.client,
				signal: params.signal,
				binding,
				requestedModel: params.params.modelId
			})) {
				embeddedAgentLog$1.debug("codex app-server multi-agent version changed; starting a new thread", {
					threadId: binding.threadId,
					bindingModel: binding.model,
					requestedModel: params.params.modelId
				});
				stageBindingReplacement("rotating a multi-agent version thread binding");
			}
		}
		selectionBinding = binding;
		if (binding?.threadId && !restrictedToolSurface && binding.nativeToolPolicyRestricted === true) stageBindingReplacement("rotating a host-policy-restricted thread binding");
		if (binding?.threadId && (transientNativeToolRestriction || transientWebSearchRestriction)) {
			assertReplacementAllowed("starting a turn-restricted thread");
			preserveExistingBinding = true;
			binding = void 0;
		}
		let rotatedContextEngineBinding = false;
		let prebuiltPluginThreadConfig;
		const buildLoadedPluginThreadConfig = async (current) => {
			if (!params.pluginThreadConfig?.requiresCurrentPolicyCheck && !shouldRecheckRecoverablePluginBinding({
				binding: current,
				pluginThreadConfig: params.pluginThreadConfig
			})) return;
			try {
				prebuiltPluginThreadConfig = await lifecycleTiming.measure("plugin-config-recovery", () => params.pluginThreadConfig?.build({ threadId: current.threadId }));
			} catch (error) {
				throwIfAborted();
				if (params.pluginThreadConfig?.requiresCurrentPolicyCheck) throw error;
				embeddedAgentLog$1.warn("codex app-server plugin app config recovery check failed", {
					error,
					threadId: current.threadId
				});
				return;
			}
			throwIfAborted();
			return prebuiltPluginThreadConfig;
		};
		const webSearchBindingChanged = binding?.threadId && binding.webSearchThreadConfigFingerprint !== webSearchThreadConfigFingerprint;
		const explicitTransientWebSearchRestriction = params.webSearchAllowed === false && params.persistentWebSearchAllowed !== false && transientWebSearchRestriction;
		const unknownProviderWebSearchSupport = params.nativeProviderWebSearchSupport === "unknown";
		const configuredMcpOwnershipChanged = binding?.threadId && (params.configuredMcpOwnershipVersion === 1 && (binding.configuredMcpOwnershipVersion !== 1 || binding.dynamicToolsFingerprint === void 0 || binding.mcpServersFingerprint !== void 0 || binding.userMcpServersFingerprint !== void 0) || params.configuredMcpOwnershipVersion !== 1 && binding.configuredMcpOwnershipVersion === 1);
		if (configuredMcpOwnershipChanged && binding?.threadId) {
			const predecessorBinding = binding;
			stageBindingReplacement("changing configured MCP ownership");
			embeddedAgentLog$1.debug("codex app-server configured MCP ownership changed; starting a new thread", { threadId: predecessorBinding.threadId });
			preserveExistingBinding = false;
		}
		if (binding?.restrictedThreadConfigFingerprint && params.nativeCodeModeEnabled !== false) stageBindingReplacement("rotating a native-tool-disabled thread binding");
		if (binding?.threadId && params.nativeCodeModeEnabled === false && !ringZeroActive) {
			if (!binding.restrictedThreadConfigFingerprint) stageBindingReplacement("transitioning an unattested restricted binding");
			else restrictedResumeCandidate = true;
		}
		if (binding?.threadId && params.mcpServersFingerprintEvaluated === true && binding.mcpServersFingerprint !== params.mcpServersFingerprint) {
			assertReplacementAllowed("changing MCP configuration");
			if (!ringZeroActive && (transientNativeToolRestriction || webSearchBindingChanged && (explicitTransientWebSearchRestriction || unknownProviderWebSearchSupport))) {
				embeddedAgentLog$1.debug("codex app-server MCP config changed during transient restricted turn; starting transient thread", { threadId: binding.threadId });
				preserveExistingBinding = true;
			} else rotateStaleBinding(binding, "MCP config");
			binding = void 0;
		}
		const disabledWebSearchThreadConfigFingerprint = fingerprintJsonObject(resolveCodexWebSearchPlan({ disableTools: true }).threadConfig);
		const deferLegacyWebSearchRotationToTransientNativeSurface = params.nativeCodeModeEnabled === false && binding?.webSearchThreadConfigFingerprint === void 0 && !persistentWebSearchRestriction;
		const deferLegacyTokenSharingWebSearchRotationToAttestation = restrictedResumeCandidate && isCodexResponsesOAuthRun(params.params) && binding?.webSearchThreadConfigFingerprint === disabledWebSearchThreadConfigFingerprint && !transientWebSearchRestriction;
		if (binding?.threadId && webSearchBindingChanged && !deferLegacyWebSearchRotationToTransientNativeSurface && !deferLegacyTokenSharingWebSearchRotationToAttestation) {
			assertReplacementAllowed("changing web-search configuration");
			if (!ringZeroActive && transientWebSearchRestriction) {
				embeddedAgentLog$1.debug("codex app-server tool surface restricted for turn; starting transient thread", { threadId: binding.threadId });
				preserveExistingBinding = true;
			} else rotateStaleBinding(binding, "web search config");
			binding = void 0;
		}
		if (binding?.threadId && transientDelegationRestriction) {
			assertReplacementAllowed("starting a delegation-restricted turn");
			embeddedAgentLog$1.debug("codex app-server delegation restricted for turn; starting transient thread", { threadId: binding.threadId });
			binding = void 0;
		}
		if (binding?.threadId) {
			if (!(binding.connectionScope === "supervision" && binding.userMcpServersFingerprint === void 0) && !areUserMcpServersFingerprintsCompatible({
				previous: binding.userMcpServersFingerprint,
				next: userMcpServersFingerprint,
				nextLegacy: legacyUserMcpServersFingerprint
			})) rotateStaleBinding(binding, "user MCP config");
			else if (binding.networkProxyConfigFingerprint !== networkProxyConfigFingerprint || binding.networkProxyProfileName !== params.appServer.networkProxy?.profileName) rotateStaleBinding(binding, "network proxy config");
			else if (isCodexPluginThreadBindingStale({
				codexPluginsEnabled: params.pluginThreadConfig?.enabled ?? false,
				bindingFingerprint: binding.pluginAppsFingerprint,
				bindingInputFingerprint: binding.pluginAppsInputFingerprint,
				currentInputFingerprint: params.pluginThreadConfig?.inputFingerprint,
				hasBindingPolicyContext: Boolean(binding.pluginAppPolicyContext)
			})) rotateStaleBinding(binding, "plugin app config");
			else if (binding.dynamicToolsFingerprint && params.dynamicTools.length > 0 && binding.dynamicToolsContainDeferred !== dynamicToolsContainDeferred && (binding.dynamicToolsContainDeferred !== void 0 || !dynamicToolsContainDeferred)) rotateStaleBinding(binding, "dynamic tool loading");
		}
		if (binding?.threadId && (binding.contextEngine || contextEngineBinding)) {
			if (!contextEngineBinding || !isContextEngineBindingCompatible(binding.contextEngine, contextEngineBinding)) {
				const backgroundRetentionReason = await qualifyCodexProjectionBackgroundWork(params, binding, preflight, prepareRequestContext, buildLoadedPluginThreadConfig);
				retainBackgroundPredecessor = backgroundRetentionReason === "retained";
				rotateStaleBinding(binding, "context-engine binding", {
					backgroundRetentionReason,
					engineId: contextEngineBinding?.engineId,
					previousEngineId: binding.contextEngine?.engineId,
					epoch: contextEngineBinding?.projection?.epoch,
					previousEpoch: binding.contextEngine?.projection?.epoch,
					fingerprint: contextEngineBinding?.projection?.fingerprint,
					previousFingerprint: binding.contextEngine?.projection?.fingerprint,
					policyFingerprint: contextEngineBinding?.policyFingerprint,
					previousPolicyFingerprint: binding.contextEngine?.policyFingerprint
				});
				rotatedContextEngineBinding = true;
			}
		}
		if (binding?.threadId) {
			if (binding.dynamicToolsFingerprint && !areCodexDynamicToolFingerprintsCompatible({
				previous: binding.dynamicToolsFingerprint,
				next: dynamicToolsFingerprint,
				nextLegacy: legacyDynamicToolsFingerprint
			})) {
				assertReplacementAllowed("changing the dynamic tool catalog");
				preserveExistingBinding = params.params.pluginHarnessToolPolicyScope !== "conversation" && params.nativeCodeModeEnabled !== false && shouldStartTransientNoToolThread({
					previous: binding.dynamicToolsFingerprint,
					nextHasDynamicTools: params.dynamicTools.length > 0
				});
				if (preserveExistingBinding) embeddedAgentLog$1.debug("codex app-server dynamic tools unavailable for turn; starting transient thread", { threadId: binding.threadId });
				else rotateStaleBinding(binding, "dynamic tool catalog");
			} else {
				const requestContext = await prepareRequestContext();
				const warmReuse = await tryReuseCodexLiveThread({
					...requestContext,
					params,
					binding,
					clientId,
					requireRestrictedThreadConfigFingerprint: restrictedResumeCandidate,
					buildLoadedPluginThreadConfig
				});
				if (warmReuse.kind === "ready") {
					cleanupWarmBinding = warmReuse.cleanupOnFailure;
					await injectCodexHistoryDelta(params, {
						thread: warmReuse.binding,
						context: requestContext,
						bindingIdentity,
						authority
					});
					return publishCodexThreadInferenceBinding(params, warmReuse.binding, true);
				}
				if (incognito || warmReuse.kind === "rotate") {
					throwIfAborted();
					stageBindingReplacement(incognito ? "rotating an unavailable ephemeral thread binding" : "rotating a stale plugin app binding");
				} else {
					const resumeBinding = binding;
					const resumed = await resumeExistingCodexThread(params, {
						...requestContext,
						binding: resumeBinding,
						requireRestrictedThreadConfigFingerprint: restrictedResumeCandidate,
						stageBindingReplacement,
						prebuiltFinalConfigPatch: warmReuse.prebuiltFinalConfigPatch,
						prebuiltPluginThreadConfig,
						buildLoadedPluginThreadConfig,
						prepareResume: () => prepareCodexThreadResume(params, resumeBinding, requestContext),
						releaseRetainedThread: async (assertCurrent) => {
							return await releaseRetainedThread(resumeBinding.threadId, resumeBinding.clientId, assertCurrent, "resume") && (!resumeBinding.clientId || resumeBinding.clientId === clientId);
						}
					});
					if (resumed) {
						await injectCodexHistoryDelta(params, {
							thread: resumed,
							context: requestContext,
							bindingIdentity,
							authority
						});
						return publishCodexThreadInferenceBinding(params, resumed);
					}
				}
			}
		}
		assertReplacementAllowed("starting a fresh native thread");
		const requestContext = await prepareRequestContext();
		if (initialBoundThreadId && !preserveExistingBinding && !configuredMcpOwnershipChanged && !(retainBackgroundPredecessor && isCodexAppServerLiveThreadBackgroundOnly(params.client, initialBoundThreadId))) {
			if (initialBoundRestrictedThread && params.nativeCodeModeEnabled !== false && isCodexAppServerLiveThreadProtected(params.client, initialBoundThreadId) && !isCodexAppServerLiveThreadClaimed(params.client, initialBoundThreadId)) embeddedAgentLog$1.debug("codex app-server retaining a protected restricted predecessor", { threadId: initialBoundThreadId });
			else await releaseRetainedThread(initialBoundThreadId);
		}
		if (preserveExistingBinding || restrictedToolSurface || ringZeroActive) params.appServerRuntimeFingerprint = input.appServerRuntimeFingerprint;
		const started = await startFreshCodexThread(params, {
			...requestContext,
			prebuiltPluginThreadConfig,
			preserveExistingBinding,
			rotatedContextEngineBinding,
			replacementPredecessor
		});
		if (replacementPredecessor && !preserveExistingBinding && configuredMcpOwnershipChanged) await releaseRetainedThread(replacementPredecessor.threadId, replacementPredecessor.clientId, void 0, "after-write");
		return publishCodexThreadInferenceBinding(params, started);
	};
	if (input.ephemeral) {
		if (!input.authority) throw new Error("An ephemeral Codex thread needs the caller's admitted authority");
		return await prepare(sessionBindingIdentity({
			sessionId: input.params.sessionId,
			sessionKey: input.params.sessionKey,
			agentId: input.agentId ?? input.params.agentId,
			config: input.params.config
		}), void 0, input.authority);
	}
	return withCodexThreadLifecycleBinding(input, prepare, async (error) => {
		if (cleanupWarmBinding) try {
			await cleanupWarmBinding();
		} catch (releaseError) {
			throw new AggregateError([error, releaseError], "Codex warm thread preparation and subscription cleanup failed", { cause: releaseError });
		}
		throw error;
	});
}
export { assertScheduledCodexAppAuthorityRuntime as _, reserveCodexHistoryBudget as a, captureScheduledCodexAppAuthority as b, buildCodexThreadModelReport as c, readMirroredSessionHistoryMessages as d, renderCodexSkillsInstructions as f, resolveCodexPluginThreadConfigStartupPolicy as g, prepareCodexPluginThreadConfigStartupProvider as h, prepareCodexContextEngineHistory as i, prepareCodexWatchedSessionsContext as l, retainCodexInstructionSources as m, resolveCodexProjectionStartupBinding as n, buildCodexOpenClawPromptContext as o, resolveCodexDeliveryHintPreservedInputRange as p, isCodexAppServerProfilerEnabled as r, buildCodexSystemPromptReport as s, startOrResumeThread as t, prependCodexOpenClawPromptContext as u, buildLegacyScheduledCodexAppRecoveryPrompt as v, resolveScheduledCodexAppCreatorCaptureDecision as x, buildScheduledCodexAppServerConnectionIdentity as y };
