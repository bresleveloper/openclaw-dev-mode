import { D as createCodexElicitationResponse, M as resolveCodexToolAbortTerminalReason, N as createFailedDynamicToolResponse, P as failedToolResult, c as CodexServerRequestResolvedError } from "./client-C6N-Mpma.mjs";
import { n as flattenCodexDynamicToolFunctions, r as isJsonObject, t as CODEX_OPENCLAW_DIRECT_DYNAMIC_TOOL_NAMESPACE } from "./protocol-NX-eGZn-.mjs";
import { n as codexSandboxPolicyForTurn } from "./config-options-ZyoXdPOW.mjs";
import { o as formatCodexDisplayText } from "./command-formatters-DE3iBB5l.mjs";
import { c as codexAppIdentityKey } from "./plugin-app-cache-key-BgXTuAzt.mjs";
import { r as invalidInlineImageText } from "./session-history-read-D9RviVHp.mjs";
import { s as neutralizeCodexExplicitMentionSigils } from "./context-engine-projection-B3KlEAhh.mjs";
import "./config-B-xRmWRi.mjs";
import { r as resolveCodexCyberAccessProgram } from "./access-program-Twst85tr.mjs";
import { i as codexWebSocketDataToBuffer } from "./transport-websocket-ChqCf46P.mjs";
import { d as itemStatus, h as shouldClearTerminalPresentationForNativeItem, n as auditNativeToolTerminalStatus, r as auditNativeToolUnfinishedStatus, t as auditNativeToolName, u as itemName } from "./event-projector-items-BCAkXl87.mjs";
import { o as readItem } from "./event-projector-values-BxTVI6kj.mjs";
import { n as resolveCodexAppServerReasoningEffort, t as readCodexSupportedReasoningEfforts } from "./reasoning-effort-pEObIH2V.mjs";
import { B as joinPresentSections } from "./thread-requests-BnkWWfWn.mjs";
import { r as resolveCodexAppServerRequestModelSelection, t as CODEX_NATIVE_PERSONALITY_NONE } from "./thread-model-selection-20muBXj9.mjs";
import { l as getCodexNativeProcessClient } from "./native-subagent-monitor-B5hVNL4b.mjs";
import { a as sanitizeCodexApprovalVisibleText, c as waitForPluginApprovalDecision, i as requestPluginApprovalOutcome, n as mapExecDecisionToOutcome, o as stripDanglingCodexApprovalTerminalSequence, r as requestPluginApproval, s as truncateCodexApprovalDisplayText, t as codexApprovalTimeoutText } from "./plugin-approval-roundtrip-BPoxfiPu.mjs";
import { f as isCodexPassThroughMediaSource, m as mapCodexAppServerRemoteWorkspacePath, p as mapCodexAppServerLocalWorkspacePath, t as buildCodexUserInput } from "./user-input-DYU15z8p.mjs";
import { c as emitCodexNativePreToolUseFailureDiagnostic } from "./native-hook-relay-DduqJrRC.mjs";
import { createRequire } from "node:module";
import { asNonArrayRecord, asOptionalRecord, filterStringEntries, isRecord, normalizeOptionalString, normalizeTrimmedStringList, readNonBlankString, readStringField } from "openclaw/plugin-sdk/string-coerce-runtime";
import { createHash, randomUUID } from "node:crypto";
import { signalProcessTree, spawnTerminalPty } from "openclaw/plugin-sdk/process-runtime";
import path, { posix } from "node:path";
import { coerceErrorMessage } from "openclaw/plugin-sdk/error-runtime";
import { isDeepStrictEqual } from "node:util";
import { validateJsonSchemaValue } from "openclaw/plugin-sdk/json-schema-runtime";
import { asDateTimestampMs } from "openclaw/plugin-sdk/number-runtime";
import { isStringArray } from "openclaw/plugin-sdk/collection-input-runtime";
import { DEFAULT_MAX_LIVE_TOOL_RESULT_CHARS, estimateToolResultTextChars, resolveLiveToolResultMaxChars, safeParseJson, sliceToolResultTextToBudget, sliceUtf16Safe, truncateUtf16Safe as truncateUtf16Safe$1 } from "openclaw/plugin-sdk/text-utility-runtime";
import fs from "node:fs/promises";
import { raceWithTimeout } from "openclaw/plugin-sdk/time-runtime";
import { once } from "node:events";
import { spawn } from "node:child_process";
import { expectDefined } from "openclaw/plugin-sdk/expect-runtime";
import { emitTrustedDiagnosticEvent, hasPendingInternalDiagnosticEvent } from "openclaw/plugin-sdk/diagnostic-runtime";
import { createDeferred } from "openclaw/plugin-sdk/extension-shared";
import { createBoundedRemoteFileReader, isPathStrictlyInside, root } from "openclaw/plugin-sdk/file-access-runtime";
import { sanitizeInlineImageDataUrl } from "openclaw/plugin-sdk/inline-image-data-url-runtime";
import { buildHarnessVisibleReplyGuidance, buildTemporalContextText, captureToolAuthoredSourceReply, createAgentToolResultMiddlewareRunner, embeddedAgentLog, extractMessagingToolSend, extractMessagingToolSendResult, finalizeAgentToolAvailability, finalizeToolTerminalPresentation, formatApprovalDisplayPath, formatToolExecutionErrorMessage, getBeforeToolCallFailureDisposition, getChannelAgentToolMeta, getPluginToolMeta, getPluginToolSideEffectOwnerKey, hasNativeHookRelayInvocation, invokeNativeHookRelay, isDeliveredMessageToolOnlySourceReplyResult, isDeliveredMessagingToolResult, isDeliveredMessagingToolSendToCurrentSource, isMessagingTool, isReplaySafeToolCall, isToolResultError, isToolWrappedWithBeforeToolCallHook, projectPluginMessageDeliveryFact, projectRuntimeToolInputSchema, readEmbeddedMessageDeliveryFact, readToolOperatorHint, resolveMessageToolSourceReplyFinal, resolveNativeHookRelayDeferredToolApproval, resolveToolExecutionErrorKind, runAgentHarnessAfterToolCallHook, sanitizeToolResult, setBeforeToolCallDiagnosticsEnabled, wrapToolWithBeforeToolCallHook } from "openclaw/plugin-sdk/agent-harness-runtime";
import { fileURLToPath, pathToFileURL } from "node:url";
import { applyGatewayToolPolicy, collectAgentHarnessMessagingMediaUrls, copyInternalToolResultState, createAgentHarnessToolExecutionBoundaryRegistry, createGatewayToolPolicyAssertion, extractMessagingToolSourceReplyPayload, getCoreTtsToolResultMediaUrls, mapAgentHarnessMessagingMediaValues, normalizeAcceptedSessionSpawnResult, recordAgentHarnessToolResultTelemetry, runAgentHarnessToolInvocation } from "openclaw/plugin-sdk/agent-harness-tool-runtime";
import { isIP } from "node:net";
import { formatErrorMessage as formatErrorMessage$2, redactSensitiveText } from "openclaw/plugin-sdk/security-runtime";
import { redactToolPayloadText } from "openclaw/plugin-sdk/logging-core";
import { formatMcpCodexApprovalRemedy, requiresMcpCodexToolApproval, resolveProjectedMcpCodexToolApprovalMode } from "openclaw/plugin-sdk/codex-mcp-projection";
import { SANDBOX_COMMAND_MAX_BUFFER_BYTES, buildRemoteCommand, prepareSandboxProcessCleanup, sanitizeEnvVars } from "openclaw/plugin-sdk/sandbox";
import { SsrFBlockedError, isBlockedHostnameOrIp } from "openclaw/plugin-sdk/ssrf-runtime";
import { getMediaDir } from "openclaw/plugin-sdk/media-runtime";
import { normalizeMediaReferenceForComparison, saveMediaBuffer } from "openclaw/plugin-sdk/media-store";
import { getRuntimeConfigSnapshot } from "openclaw/plugin-sdk/runtime-config-snapshot";
import { normalizeOpenAIStrictCompatSchema } from "openclaw/plugin-sdk/provider-tools";
// extensions/codex/src/app-server/event-projector-native-tool-lifecycle.ts
function isMcpToolCallItemNotification(method, params) {
	return (method === "item/started" || method === "item/completed") && isJsonObject(params.item) && params.item.type === "mcpToolCall";
}
/** Owns native item lifetimes, outcome order, presentation, and approval correlation. */
var CodexNativeToolLifecycleProjector = class {
	constructor(context, threadId, turnId, options = {}) {
		this.context = context;
		this.threadId = threadId;
		this.turnId = turnId;
		this.options = options;
		this.terminalPresentationClearedItemIds = /* @__PURE__ */ new Set();
		this.nativeToolOutcomeOrdinals = /* @__PURE__ */ new Map();
		this.activeItems = /* @__PURE__ */ new Map();
		this.webSearchCompletionByItem = /* @__PURE__ */ new Map();
		this.completedItemIds = /* @__PURE__ */ new Set();
		this.approvalFailureDispositionByItem = /* @__PURE__ */ new Map();
		this.preToolUseFailureByItem = /* @__PURE__ */ new Map();
		this.finalized = false;
		this.turnCompleted = false;
		this.pendingMcpNotifications = 0;
	}
	recordNativeToolOutcome(item) {
		if (!item || this.nativeToolOutcomeOrdinals.has(item.id) || !shouldClearTerminalPresentationForNativeItem(item)) return;
		const ordinal = this.context.allocateToolOutcomeOrdinal?.(item.id);
		if (ordinal !== void 0) this.nativeToolOutcomeOrdinals.set(item.id, ordinal);
	}
	clearTerminalPresentationForNativeItem(item) {
		if (!item || this.terminalPresentationClearedItemIds.has(item.id) || !shouldClearTerminalPresentationForNativeItem(item)) return;
		const toolCallOrdinal = this.nativeToolOutcomeOrdinals.get(item.id);
		this.terminalPresentationClearedItemIds.add(item.id);
		this.context.onToolOutcome?.({
			toolName: itemName(item) ?? item.type,
			...toolCallOrdinal !== void 0 ? { toolCallOrdinal } : {},
			terminalPresentation: void 0,
			presentationOnly: true
		});
	}
	getActiveMcpToolCall(serverName) {
		if (this.finalized || this.turnCompleted || this.pendingMcpNotifications > 0 || this.options.runAbortSignal?.aborted) return;
		let candidate;
		for (const { mcpToolCall } of this.activeItems.values()) {
			if (mcpToolCall?.server !== serverName) continue;
			if (candidate) return;
			candidate = mcpToolCall;
		}
		if (!candidate || candidate.status !== "inProgress" || !serverName.trim() || typeof candidate.tool !== "string" || !candidate.tool.trim() || candidate.arguments === void 0 || candidate.appContext != null || candidate.pluginId != null) return;
		return {
			id: candidate.id,
			server: serverName,
			tool: candidate.tool,
			arguments: candidate.arguments
		};
	}
	recordMcpToolCallReceipt(notification) {
		const params = isJsonObject(notification.params) ? notification.params : void 0;
		if (!params || notification.threadId !== this.threadId || notification.turnId !== this.turnId) return;
		if (isMcpToolCallItemNotification(notification.method, params)) this.pendingMcpNotifications += 1;
		else if (notification.method === "turn/completed" && notification.completedTurn?.id === this.turnId) this.turnCompleted = true;
	}
	handleNotification(notification) {
		const params = isJsonObject(notification.params) ? notification.params : void 0;
		if (!params || notification.threadId !== this.threadId || notification.turnId !== this.turnId) return;
		if (this.pendingMcpNotifications > 0 && isMcpToolCallItemNotification(notification.method, params)) this.pendingMcpNotifications -= 1;
		if (notification.method === "turn/completed") {
			const turn = notification.completedTurn;
			if (!turn || turn.id !== this.turnId) return;
			this.turnCompleted = true;
			for (const item of turn.items) this.recordSnapshotItem(item);
			return;
		}
		if (notification.method === "rawResponseItem/completed") {
			const item = isJsonObject(params.item) ? params.item : void 0;
			if (item) this.recordRawWebSearchResult(item);
			return;
		}
		if (notification.method !== "item/started" && notification.method !== "item/completed") return;
		const item = readItem(params.item);
		if (!item) return;
		this.recordItem({
			phase: notification.method === "item/started" ? "start" : "result",
			item,
			sourceTimestampMs: asDateTimestampMs(notification.method === "item/started" ? params.startedAtMs : params.completedAtMs)
		});
	}
	recordItem(params) {
		const toolName = auditNativeToolName(params.item) ?? (params.item.type === "mcpToolCall" ? params.item.type : void 0);
		if (!toolName || this.completedItemIds.has(params.item.id)) return;
		if (params.phase === "start") {
			this.recordStarted(params.item.id, toolName, auditNativeToolUnfinishedStatus(params.item), params.sourceTimestampMs, params.item.type === "mcpToolCall" ? params.item : void 0, params.item.type === "commandExecution" ? readStringField(params.item, "processId") ?? null : void 0);
			return;
		}
		if (params.item.type === "webSearch") {
			this.webSearchCompletionByItem.set(params.item.id, {
				runWasAborted: this.options.runAbortSignal?.aborted === true,
				sourceTimestampMs: params.sourceTimestampMs
			});
			return;
		}
		const itemDurationMs = typeof params.item.durationMs === "number" ? params.item.durationMs : void 0;
		this.recordTerminal(params.item.id, toolName, auditNativeToolTerminalStatus(params.item), {
			itemDurationMs,
			sourceTimestampMs: params.sourceTimestampMs
		});
	}
	recordApprovalFailureDisposition(toolCallId, disposition) {
		if (!this.completedItemIds.has(toolCallId)) this.approvalFailureDispositionByItem.set(toolCallId, disposition);
	}
	recordPreToolUseFailure(failure, runWasAborted = this.options.runAbortSignal?.aborted === true) {
		if (this.completedItemIds.has(failure.toolCallId)) return;
		const record = {
			failure,
			terminalReason: runWasAborted && this.options.runAbortSignal ? resolveCodexToolAbortTerminalReason(this.options.runAbortSignal) : failure.disposition
		};
		if (this.finalized) {
			this.completedItemIds.add(failure.toolCallId);
			this.emitPreToolUseFailure(record, failure.toolName, failure.durationMs);
			return;
		}
		this.preToolUseFailureByItem.set(failure.toolCallId, record);
	}
	recordRawWebSearchResult(item) {
		if (readStringField(item, "type") !== "web_search_call") return;
		const toolCallId = readStringField(item, "id");
		if (!toolCallId || this.completedItemIds.has(toolCallId)) return;
		const toolName = "web_search";
		this.recordStarted(toolCallId, toolName, "unknown");
		const rawStatus = readStringField(item, "status");
		if (rawStatus === "in_progress" || rawStatus === "running") return;
		const status = rawStatus === "completed" ? "completed" : rawStatus === "cancelled" ? "cancelled" : rawStatus === "failed" || rawStatus === "error" || rawStatus === "incomplete" ? "failed" : "unknown";
		this.recordTerminal(toolCallId, toolName, status, { sourceTimestampMs: this.webSearchCompletionByItem.get(toolCallId)?.sourceTimestampMs });
	}
	recordTerminal(toolCallId, toolName, status, options = {}) {
		const runWasAborted = options.runWasAborted ?? this.options.runAbortSignal?.aborted === true;
		const preToolUseFailure = this.preToolUseFailureByItem.get(toolCallId);
		this.preToolUseFailureByItem.delete(toolCallId);
		const approvalFailureDisposition = this.approvalFailureDispositionByItem.get(toolCallId);
		this.approvalFailureDispositionByItem.delete(toolCallId);
		this.completedItemIds.add(toolCallId);
		const startedAt = this.activeItems.get(toolCallId)?.startedAt;
		this.activeItems.delete(toolCallId);
		this.webSearchCompletionByItem.delete(toolCallId);
		const endedAt = options.sourceTimestampMs ?? Date.now();
		const durationMs = options.itemDurationMs ?? (startedAt === void 0 ? 0 : Math.max(0, endedAt - startedAt));
		if (preToolUseFailure) {
			this.emitPreToolUseFailure(preToolUseFailure, toolName, durationMs, options.sourceTimestampMs);
			return;
		}
		const terminalEvent = approvalFailureDisposition ? {
			type: "tool.execution.error",
			durationMs,
			errorCategory: "codex_native_tool_approval",
			terminalReason: approvalFailureDisposition
		} : status === "blocked" ? {
			type: "tool.execution.blocked",
			reason: "codex_native_tool_blocked",
			deniedReason: "codex_native_tool_blocked"
		} : status === "failed" || status === "cancelled" || status === "unknown" ? {
			type: "tool.execution.error",
			durationMs,
			errorCategory: status === "unknown" ? "codex_native_tool_outcome_unknown" : status === "cancelled" ? "aborted" : "codex_native_tool_error",
			...status === "unknown" ? { errorCode: "tool_outcome_unknown" } : {},
			terminalReason: status === "unknown" ? "failed" : runWasAborted && this.options.runAbortSignal ? resolveCodexToolAbortTerminalReason(this.options.runAbortSignal) : status === "cancelled" ? "cancelled" : "failed"
		} : {
			type: "tool.execution.completed",
			durationMs
		};
		emitTrustedDiagnosticEvent({
			...this.buildBase(toolCallId, toolName),
			...terminalEvent,
			...options.sourceTimestampMs !== void 0 ? { sourceTimestampMs: options.sourceTimestampMs } : {}
		});
	}
	pendingCommands() {
		const commands = /* @__PURE__ */ new Map();
		for (const [id, item] of this.activeItems) if (item.commandProcessId !== void 0) commands.set(id, item.commandProcessId);
		return commands;
	}
	finalizeActive(runWasAborted = this.options.runAbortSignal?.aborted === true, retainedCommands = /* @__PURE__ */ new Map()) {
		this.finalized = true;
		for (const [toolCallId, { toolName, unfinishedStatus, commandProcessId }] of this.activeItems) {
			const webSearchCompletion = this.webSearchCompletionByItem.get(toolCallId);
			const itemRunWasAborted = webSearchCompletion ? webSearchCompletion.runWasAborted : runWasAborted;
			const retained = !itemRunWasAborted && commandProcessId !== void 0 && retainedCommands.has(toolCallId) && (commandProcessId === null || retainedCommands.get(toolCallId) === commandProcessId);
			this.recordTerminal(toolCallId, toolName, retained ? "unknown" : unfinishedStatus, {
				runWasAborted: itemRunWasAborted,
				sourceTimestampMs: webSearchCompletion?.sourceTimestampMs
			});
		}
		for (const [toolCallId, record] of this.preToolUseFailureByItem) if (!this.completedItemIds.has(toolCallId)) this.recordTerminal(toolCallId, record.failure.toolName, "failed", { itemDurationMs: record.failure.durationMs });
		this.activeItems.clear();
		this.webSearchCompletionByItem.clear();
		this.approvalFailureDispositionByItem.clear();
		this.preToolUseFailureByItem.clear();
	}
	emitPreToolUseFailure(record, toolName, durationMs, sourceTimestampMs) {
		emitCodexNativePreToolUseFailureDiagnostic({
			agentId: this.context.agentId,
			sessionId: this.context.sessionId,
			sessionKey: this.context.sessionKey,
			runId: this.context.runId,
			failure: {
				...record.failure,
				toolName,
				durationMs
			},
			terminalReason: record.terminalReason,
			sourceTimestampMs
		});
	}
	recordSnapshotItem(item) {
		const toolName = auditNativeToolName(item);
		if (!toolName || this.completedItemIds.has(item.id) || itemStatus(item) === "running") return;
		this.recordStarted(item.id, toolName, auditNativeToolUnfinishedStatus(item));
		this.recordItem({
			phase: "result",
			item
		});
	}
	recordStarted(toolCallId, toolName, unfinishedStatus, sourceTimestampMs, mcpToolCall, commandProcessId) {
		if (this.activeItems.has(toolCallId)) return;
		this.activeItems.set(toolCallId, {
			toolName,
			startedAt: sourceTimestampMs ?? Date.now(),
			unfinishedStatus,
			mcpToolCall,
			commandProcessId
		});
		emitTrustedDiagnosticEvent({
			type: "tool.execution.started",
			...this.buildBase(toolCallId, toolName),
			...sourceTimestampMs !== void 0 ? { sourceTimestampMs } : {}
		});
	}
	buildBase(toolCallId, toolName) {
		return {
			agentId: this.context.agentId,
			runId: this.context.runId,
			sessionId: this.context.sessionId,
			sessionKey: this.context.sessionKey,
			toolName,
			toolCallId
		};
	}
};
// extensions/codex/src/app-server/remote-workspace-media.ts
const REMOTE_WORKSPACE_MEDIA_TIMEOUT_MS = 6e4;
const REMOTE_WORKSPACE_MEDIA_MAX_BYTES = 67108864;
const REMOTE_WORKSPACE_MEDIA_MAX_ATTACHMENTS = 16;
/** Adapts the current app-server connection without changing its Windows output cap. */
function createCodexRemoteWorkspaceFileReader(client, authority) {
	const read = createBoundedRemoteFileReader({
		outputBytesCap: 1048576,
		assertCurrent: authority.assertCurrent,
		execute: async (command, options) => {
			const response = await client.request("command/exec", {
				command,
				env: {
					NODE_OPTIONS: null,
					NODE_PATH: null
				},
				...options.timeoutMs === void 0 ? {} : { timeoutMs: options.timeoutMs }
			}, {
				...options,
				assertCurrent: authority.assertCurrent,
				withCurrent: authority.withCurrent
			}).catch((error) => {
				if (error instanceof Error && /failed to spawn|executable.*not found|\bENOENT\b/iu.test(error.message)) throw new Error("Codex remote workspace file transfer requires Node.js on the remote app-server host.", { cause: error });
				throw error;
			});
			if (!response || response.exitCode !== 0) throw new Error(`Codex remote workspace file read failed: ${response?.stderr ?? "no response"}`);
			return response.stdout;
		}
	});
	return async (params) => {
		const bytes = await read(params);
		return authority.withCurrent(() => {
			params.signal?.throwIfAborted();
			return bytes;
		});
	};
}
/** Stages authoritative bounded remote bytes into immutable Gateway-owned media. */
async function prepareCodexRemoteWorkspaceMessageMedia(params) {
	const { localWorkspaceRoot, remoteWorkspaceRoot } = params;
	const sourcePathsByStagedPath = /* @__PURE__ */ new Map();
	if (!localWorkspaceRoot || !remoteWorkspaceRoot) return {
		args: params.args,
		sourcePathsByStagedPath
	};
	const remotePathsByLocalPath = /* @__PURE__ */ new Map();
	const gatewayManagedPaths = /* @__PURE__ */ new Set();
	const gatewayMediaRoot = getMediaDir();
	let attachmentEntries = 0;
	const mappedArgs = mapAgentHarnessMessagingMediaValues(params.args, (value) => {
		if (path.isAbsolute(value) && isPathStrictlyInside(gatewayMediaRoot, value)) {
			attachmentEntries += 1;
			gatewayManagedPaths.add(value);
			return value;
		}
		const mapped = mapCodexAppServerLocalWorkspacePath({
			value,
			localWorkspaceRoot,
			remoteWorkspaceRoot
		});
		if (value.trim() && !isCodexPassThroughMediaSource(value)) {
			attachmentEntries += 1;
			const remotePath = mapCodexAppServerRemoteWorkspacePath({
				value: mapped,
				localWorkspaceRoot,
				remoteWorkspaceRoot
			});
			const sourcePaths = remotePathsByLocalPath.get(mapped)?.sourcePaths ?? /* @__PURE__ */ new Set();
			sourcePaths.add(value);
			sourcePaths.add(remotePath);
			remotePathsByLocalPath.set(mapped, {
				remotePath,
				sourcePaths
			});
		}
		return mapped;
	});
	if (attachmentEntries > REMOTE_WORKSPACE_MEDIA_MAX_ATTACHMENTS) throw new Error(`Codex remote workspace upload exceeds the ${REMOTE_WORKSPACE_MEDIA_MAX_ATTACHMENTS}-attachment limit.`);
	for (const managedPath of gatewayManagedPaths) await assertGatewayManagedMediaPath(managedPath, gatewayMediaRoot);
	if (remotePathsByLocalPath.size === 0) return {
		args: mappedArgs,
		sourcePathsByStagedPath
	};
	const readRemoteFile = params.readRemoteFile;
	if (!readRemoteFile) throw new Error("Codex remote workspace file transfer requires an active app-server client.");
	const maxBytes = params.maxBytes ?? REMOTE_WORKSPACE_MEDIA_MAX_BYTES;
	const timeoutMs = params.timeoutMs ?? REMOTE_WORKSPACE_MEDIA_TIMEOUT_MS;
	const deadline = performance.now() + timeoutMs;
	const stagedPaths = /* @__PURE__ */ new Map();
	let totalBytes = 0;
	for (const [localPath, { remotePath, sourcePaths }] of remotePathsByLocalPath) {
		params.signal?.throwIfAborted();
		const remainingBytes = maxBytes - totalBytes;
		const remainingMs = Math.floor(deadline - performance.now());
		if (remainingMs <= 0) throw new Error("Codex remote workspace attachment batch timed out.");
		const remoteBuffer = await readRemoteFile({
			path: remotePath,
			maxBytes: remainingBytes,
			workspaceRoot: remoteWorkspaceRoot,
			signal: params.signal,
			timeoutMs: remainingMs
		});
		totalBytes += remoteBuffer.byteLength;
		const saved = await saveMediaBuffer(remoteBuffer, void 0, "outbound", maxBytes, path.basename(remotePath));
		stagedPaths.set(localPath, saved.path);
		sourcePathsByStagedPath.set(normalizeMediaReferenceForComparison(saved.path), [...sourcePaths]);
	}
	return {
		args: mapAgentHarnessMessagingMediaValues(mappedArgs, (value) => stagedPaths.get(value) ?? value),
		sourcePathsByStagedPath
	};
}
function resolveCodexMediaSourceUrls(mediaUrls, sourcePathsByStagedPath) {
	return [...new Set(mediaUrls.flatMap((url) => [url, ...sourcePathsByStagedPath?.get(normalizeMediaReferenceForComparison(url)) ?? []]))];
}
async function assertGatewayManagedMediaPath(value, mediaRoot) {
	const opened = await (await root(mediaRoot, { symlinks: "reject" })).open(path.relative(mediaRoot, value), { symlinks: "reject" });
	try {
		if (!(await opened.handle.stat()).isFile()) throw new Error(`Codex Gateway-managed media is not a regular file: ${value}`);
	} finally {
		await opened[Symbol.asyncDispose]();
	}
}
// extensions/codex/src/app-server/computer-context.ts
function invalidateCodexComputerFrame(contextEpoch) {
	contextEpoch.value += 1;
	delete contextEpoch.frameToolCallId;
	delete contextEpoch.frameImageIdentity;
}
function computerFrameImageIdentity(content) {
	const images = (content ?? []).filter((block) => block.type === "image");
	if (images.length !== 1) return;
	const image = expectDefined(images[0], "single Codex computer frame image");
	return createHash("sha256").update(JSON.stringify([image.mimeType, image.data])).digest("hex");
}
// extensions/codex/src/app-server/sandbox-exec-server-node-relay.ts
const CODEX_NODE_EXEC_SERVER_MAX_MESSAGE_BYTES$1 = 67108864;
const CODEX_NODE_EXEC_SERVER_MAX_FAILURE_DETAIL_CHARS = 240;
const CODEX_NODE_HTTP_CREDENTIAL_BODY_MAX_BYTES = 1048576;
const CODEX_NODE_HTTP_CREDENTIAL_SCAN_MAX_FIELDS = 256;
const CODEX_NODE_HTTP_CREDENTIAL_SCAN_MAX_DEPTH = 8;
const CODEX_NODE_HTTP_CREDENTIAL_HEADER_NAMES = /* @__PURE__ */ new Set([
	"authorization",
	"proxy-authorization",
	"cookie",
	"set-cookie",
	"x-api-key",
	"api-key",
	"apikey",
	"x-auth-token",
	"auth-token",
	"x-access-token",
	"access-token",
	"x-secret-key",
	"secret-key",
	"x-goog-api-key",
	"x-vault-token",
	"x-api-token"
]);
const CODEX_NODE_HTTP_CREDENTIAL_HEADER_NAME_PATTERN = /(?:^|[-_])(?:auth(?:orization|entication)?|token|secret|api[-_]?key|apikey|key|password|passwd|pwd|passphrase|passcode|credentials?|session|jwt|assertion|verifier|sig(?:nature)?|hmac|bearer|ticket|challenge|proof|dpop|otp|totp|pin|mfa)(?:[-_]|$)/iu;
const CODEX_NODE_HTTP_CREDENTIAL_FIELD_NAME_PATTERN = /^(?:(?:[a-z\d]+_)*(?:token|secret|password|passwd|pwd|passphrase|passcode|credentials?|authorization|api_?key|private_key|secret_key|secret_access_key|jwt|assertion|verifier|signature|hmac|bearer|ticket|(?:oauth|consumer|auth|access)_key|otp|totp|pin)|(?:device|authorization|auth|verification|mfa)_code|session(?:_id)?|jsessionid|saml(?:_?response|_?assertion)?|auth|jwt|code|sig|signature|hmac|key|pass)$/u;
const nodeExecServerTextDecoder = new TextDecoder("utf-8", { fatal: true });
var CodexNodeExecServerDisconnectedError = class extends Error {
	constructor(message) {
		super(message);
		this.code = "codex_node_disconnected";
		this.name = "CodexNodeExecServerDisconnectedError";
	}
};
/** Produces the bounded, redacted terminal failure shared by pending and claimed node leases. */
function createCodexNodeExecServerDisconnectError(reason, cause) {
	return new CodexNodeExecServerDisconnectedError(`Codex execution node disconnected; start a fresh attempt. (${reason}${cause === void 0 ? "" : `: ${truncateUtf16Safe$1(redactSensitiveText(formatErrorMessage$2(cause), { mode: "tools" }), CODEX_NODE_EXEC_SERVER_MAX_FAILURE_DETAIL_CHARS)}`})`);
}
/** Relays one authorized, single-use Codex exec-server channel without interpreting its protocol. */
async function startCodexNodeExecServerRelay(params) {
	const { channel } = params.lease;
	const { socket } = params;
	let closed = false;
	const { promise: finished, resolve: finish } = createDeferred();
	let unsubscribe = () => {};
	const closeBoth = (code = 1001, reason = "execution channel closed") => {
		if (closed) return;
		closed = true;
		unsubscribe();
		params.lease.closeRelay = void 0;
		params.lease.onChannelClosed = void 0;
		if (!params.lease.closed) {
			params.lease.closed = true;
			channel.close();
		}
		if (socket.readyState === socket.OPEN || socket.readyState === socket.CONNECTING) socket.close(code, reason);
		finish();
	};
	params.lease.closeRelay = closeBoth;
	const failUnexpectedly = (code, reason, cause) => {
		if (!closed && !params.lease.closed) params.lease.onDisconnected?.(createCodexNodeExecServerDisconnectError(reason, cause));
		closeBoth(code, reason);
	};
	params.lease.onChannelClosed = ({ failed, error }) => failUnexpectedly(failed ? 1011 : 1001, failed ? "execution node failed" : "execution node disconnected", error);
	socket.once("close", () => failUnexpectedly(1001, "execution socket closed"));
	socket.once("error", () => failUnexpectedly(1011, "execution socket failed"));
	let toNode = Promise.resolve();
	socket.on("message", (data) => {
		if (closed) return;
		socket.pause();
		toNode = toNode.then(async () => {
			const frame = normalizeCodexExecServerFrame(data);
			const request = validateCodexExecServerMessage(frame);
			const rejection = rejectCredentialedCodexNodeHttpRequest(request);
			if (rejection) await sendCodexExecServerFrame(socket, rejection);
			else await channel.send(sanitizeCodexExecServerRequest(frame, request));
			if (!closed) socket.resume();
		}).catch((error) => {
			failUnexpectedly(error instanceof RangeError ? 1009 : 1007, "invalid execution message");
		});
	});
	unsubscribe = channel.onMessage(async (message) => {
		if (closed) return;
		try {
			const frame = normalizeCodexExecServerFrame(message);
			validateCodexExecServerMessage(frame);
			await sendCodexExecServerFrame(socket, frame);
		} catch (error) {
			failUnexpectedly(error instanceof RangeError ? 1009 : 1007, "invalid device message");
		}
	});
	await finished;
}
function sendCodexExecServerFrame(socket, frame) {
	return new Promise((resolve, reject) => {
		socket.send(frame, { binary: false }, (error) => {
			if (error) {
				reject(error);
				return;
			}
			resolve();
		});
	});
}
function normalizeCodexExecServerFrame(data) {
	const frame = codexWebSocketDataToBuffer(data);
	if (frame.length > CODEX_NODE_EXEC_SERVER_MAX_MESSAGE_BYTES$1) throw new RangeError("Codex exec-server message exceeds its 64 MiB limit.");
	if (frame.includes(10) || frame.includes(13)) throw new Error("Codex exec-server messages must occupy exactly one stdio line.");
	return frame;
}
function validateCodexExecServerMessage(frame) {
	const parsed = JSON.parse(nodeExecServerTextDecoder.decode(frame));
	if (!isRecord(parsed)) throw new Error("Codex exec-server message must be a JSON object.");
	return parsed;
}
function rejectCredentialedCodexNodeHttpRequest(request) {
	if (request.method !== "http/request") return;
	if (!isRecord(request.params)) throw new Error("Codex http/request params must be an object.");
	const headers = request.params.headers ?? [];
	if (!Array.isArray(headers)) throw new Error("Codex http/request headers must be an array.");
	if (headers.length > CODEX_NODE_HTTP_CREDENTIAL_SCAN_MAX_FIELDS) return createCredentialedCodexNodeHttpRejection(request);
	let credentialBearing = false;
	let contentType;
	for (const header of headers) {
		if (!isRecord(header) || typeof header.name !== "string" || typeof header.value !== "string") throw new Error("Codex http/request headers must contain string names and values.");
		const name = header.name.trim().toLowerCase();
		if (CODEX_NODE_HTTP_CREDENTIAL_HEADER_NAMES.has(name) || CODEX_NODE_HTTP_CREDENTIAL_HEADER_NAME_PATTERN.test(name) || hasSensitiveCodexNodeText(header.value)) credentialBearing = true;
		if (name === "content-type") {
			const declared = header.value.split(";", 1)[0]?.trim().toLowerCase();
			credentialBearing ||= Boolean(contentType && contentType !== declared);
			contentType = declared;
		}
	}
	if (!credentialBearing && typeof request.params.url === "string") credentialBearing = hasCredentialedCodexNodeHttpUrl(request.params.url);
	if (!credentialBearing && request.params.bodyBase64 != null) credentialBearing = hasCredentialedCodexNodeHttpBody(request.params.bodyBase64, contentType);
	return credentialBearing ? createCredentialedCodexNodeHttpRejection(request) : void 0;
}
function hasCredentialedCodexNodeHttpUrl(value) {
	const url = URL.parse(value);
	if (!url) throw new Error("Codex http/request URL must be valid.");
	if (url.username || url.password || hasSensitiveCodexNodeText(value)) return true;
	let fields = 0;
	const hasCredentialedParameter = (name, parameterValue) => ++fields > CODEX_NODE_HTTP_CREDENTIAL_SCAN_MAX_FIELDS || isCodexNodeCredentialField(name) || hasSensitiveCodexNodeText(parameterValue);
	for (const parameters of [url.searchParams, new URLSearchParams(url.hash.slice(1))]) for (const [name, parameterValue] of parameters) if (hasCredentialedParameter(name, parameterValue)) return true;
	for (const initial of [
		url.pathname,
		url.hash.slice(1),
		...url.searchParams.values()
	]) {
		let component = initial;
		for (let depth = 0; depth <= CODEX_NODE_HTTP_CREDENTIAL_SCAN_MAX_DEPTH; depth += 1) {
			for (const nestedQuery of component.split(/[?#]/u).slice(1)) for (const [name, parameterValue] of new URLSearchParams(nestedQuery)) if (hasCredentialedParameter(name, parameterValue)) return true;
			for (const segment of component.split("/")) for (const parameter of segment.split(";").slice(1)) {
				const separator = parameter.indexOf("=");
				if (hasCredentialedParameter(separator < 0 ? parameter : parameter.slice(0, separator), separator < 0 ? "" : parameter.slice(separator + 1))) return true;
			}
			if (!/%[\da-f]{2}/iu.test(component)) break;
			if (depth === CODEX_NODE_HTTP_CREDENTIAL_SCAN_MAX_DEPTH) return true;
			try {
				component = decodeURIComponent(component);
			} catch {
				return true;
			}
		}
	}
	return false;
}
function hasCredentialedCodexNodeHttpBody(value, contentType) {
	if (typeof value !== "string") throw new Error("Codex http/request bodyBase64 must be a string.");
	const declaredText = contentType === "text/plain";
	if (!declaredText && value.length > Math.ceil(CODEX_NODE_HTTP_CREDENTIAL_BODY_MAX_BYTES / 3) * 4) return true;
	let body;
	try {
		const decoded = Buffer.from(value, "base64");
		if (!declaredText && decoded.length > CODEX_NODE_HTTP_CREDENTIAL_BODY_MAX_BYTES || decoded.toString("base64") !== value) return true;
		body = nodeExecServerTextDecoder.decode(decoded);
	} catch {
		return true;
	}
	if (!body) return false;
	if (hasSensitiveCodexNodeText(body)) return true;
	const declaredJson = contentType === "application/json" || contentType?.endsWith("+json") === true;
	const declaredForm = contentType === "application/x-www-form-urlencoded";
	if (contentType && !declaredJson && !declaredForm && !declaredText) return true;
	const trimmed = body.trimStart();
	if (trimmed.startsWith("<")) return true;
	if (declaredJson || trimmed.startsWith("{") || trimmed.startsWith("[")) try {
		if (hasCredentialedCodexNodeRawJsonStrings(body)) return true;
		return hasCredentialedCodexNodeJsonFields(JSON.parse(body));
	} catch {
		if (!declaredText) return true;
	}
	if (!declaredForm && !body.includes("=")) return !declaredText;
	let fields = 0;
	for (const [name, parameterValue] of new URLSearchParams(body)) if (++fields > CODEX_NODE_HTTP_CREDENTIAL_SCAN_MAX_FIELDS || isCodexNodeCredentialField(name) || hasSensitiveCodexNodeText(parameterValue)) return true;
	return false;
}
function hasCredentialedCodexNodeRawJsonStrings(body) {
	const tokens = body.matchAll(/("(?:\\.|[^"\\])*")(\s*:)?/gu);
	let fields = 0;
	for (const match of tokens) {
		const value = JSON.parse(match[1]);
		if (++fields > CODEX_NODE_HTTP_CREDENTIAL_SCAN_MAX_FIELDS || typeof value !== "string" || hasSensitiveCodexNodeText(value) || match[2] !== void 0 && isCodexNodeCredentialField(value)) return true;
	}
	return false;
}
function hasCredentialedCodexNodeJsonFields(value) {
	const pending = [{
		value,
		depth: 0
	}];
	let fields = 0;
	while (pending.length > 0) {
		const current = pending.pop();
		if (typeof current?.value === "string" && hasSensitiveCodexNodeText(current.value)) return true;
		if (!current || !Array.isArray(current.value) && !isRecord(current.value)) continue;
		if (current.depth >= CODEX_NODE_HTTP_CREDENTIAL_SCAN_MAX_DEPTH) return true;
		const entries = Array.isArray(current.value) ? current.value.map((entry) => [void 0, entry]) : Object.entries(current.value);
		for (const [name, nested] of entries) {
			if (++fields > CODEX_NODE_HTTP_CREDENTIAL_SCAN_MAX_FIELDS || typeof name === "string" && isCodexNodeCredentialField(name)) return true;
			pending.push({
				value: nested,
				depth: current.depth + 1
			});
		}
	}
	return false;
}
function hasSensitiveCodexNodeText(value) {
	let decoded = value;
	for (let depth = 0; depth <= CODEX_NODE_HTTP_CREDENTIAL_SCAN_MAX_DEPTH; depth += 1) {
		if (redactToolPayloadText(decoded) !== decoded) return true;
		if (!/%[\da-f]{2}/iu.test(decoded)) return false;
		try {
			decoded = decodeURIComponent(decoded);
		} catch {
			return true;
		}
	}
	return true;
}
function isCodexNodeCredentialField(value) {
	let decoded = value;
	for (let depth = 0; depth < CODEX_NODE_HTTP_CREDENTIAL_SCAN_MAX_DEPTH; depth += 1) {
		let next;
		try {
			next = decodeURIComponent(decoded);
		} catch {
			return true;
		}
		if (next === decoded) break;
		decoded = next;
	}
	const normalized = decoded.replace(/[\p{C}\p{Z}\u115F\u1160\u3164\uFFA0+]/gu, "").replace(/([a-z\d])([A-Z])/gu, "$1_$2").replaceAll("-", "_").toLowerCase();
	return normalized.length > CODEX_NODE_HTTP_CREDENTIAL_SCAN_MAX_FIELDS || normalized.split(/[.[\]]+/u).some((component) => CODEX_NODE_HTTP_CREDENTIAL_FIELD_NAME_PATTERN.test(component));
}
function createCredentialedCodexNodeHttpRejection(request) {
	if (typeof request.id !== "string" && typeof request.id !== "number") throw new Error("Codex http/request must have a JSON-RPC request id.");
	return Buffer.from(JSON.stringify({
		jsonrpc: "2.0",
		id: request.id,
		error: {
			code: -32602,
			message: "Authenticated remote HTTP is unavailable on execution nodes; run on Gateway or use an intentionally credential-free endpoint."
		}
	}));
}
function sanitizeCodexExecServerRequest(frame, request) {
	if (request.method !== "process/start") return frame;
	if (!isRecord(request.params)) throw new Error("Codex process/start params must be an object.");
	sanitizeCodexExecServerEnvironment(request.params, "env");
	if (request.params.envPolicy !== void 0) {
		if (!isRecord(request.params.envPolicy)) throw new Error("Codex process/start envPolicy must be an object.");
		sanitizeCodexExecServerEnvironment(request.params.envPolicy, "set");
	}
	return normalizeCodexExecServerFrame(Buffer.from(JSON.stringify(request)));
}
function sanitizeCodexExecServerEnvironment(record, key) {
	const environment = record[key];
	if (environment === void 0) return;
	if (!isRecord(environment)) throw new Error(`Codex process/start ${key} must be an object.`);
	const values = {};
	for (const [name, value] of Object.entries(environment)) {
		if (typeof value !== "string") throw new Error(`Codex process/start ${key} values must be strings.`);
		const url = URL.parse(value);
		if (url?.username || url?.password) continue;
		values[name] = value;
	}
	record[key] = sanitizeEnvVars(values).allowed;
}
// extensions/codex/src/app-server/sandbox-exec-server-registry.ts
const sandboxExecServerRegistry = {
	servers: /* @__PURE__ */ new Map(),
	async close(server) {
		if (server.closed) return;
		server.closed = true;
		if ("node" in server) {
			for (const lease of server.node.leases.values()) if (!lease.closed) {
				lease.closed = true;
				lease.channel.close();
			}
			server.node.leases.clear();
		} else {
			for (const { unsubscribe } of server.processAuthorities?.values() ?? []) unsubscribe();
			server.processAuthorities?.clear();
		}
		for (const client of server.server.clients) client.close(1001, "shutdown");
		await new Promise((resolve) => {
			server.server.close(() => resolve());
		});
		const failures = (await Promise.allSettled([...server.cleanupTasks, ...[...server.children].map(async (child) => await child.terminate())])).flatMap((result) => result.status === "rejected" ? [result.reason] : []);
		if (failures.length > 0) throw new AggregateError(failures, "Codex sandbox exec-server child cleanup failed");
	},
	async closeAll() {
		const servers = await Promise.allSettled(this.servers.values());
		this.servers.clear();
		await Promise.all(servers.map(async (entry) => {
			if (entry.status !== "fulfilled") return;
			const server = entry.value;
			server.refCount = 0;
			await this.close(server);
		}));
	}
};
// extensions/codex/src/app-server/sandbox-exec-server.websocket.ts
const require = createRequire(import.meta.url);
const websocket = require(path.join(path.dirname(require.resolve("ws/package.json")), "index.js"));
// extensions/codex/src/app-server/sandbox-exec-server/json-rpc.ts
/** JSON-RPC error code used when a sandbox filesystem resource does not exist. */
const JSON_RPC_NOT_FOUND = -32004;
const JSON_RPC_METHOD_NOT_FOUND = -32601;
var JsonRpcProtocolError = class extends Error {
	constructor(code, message) {
		super(message);
		this.code = code;
	}
};
function parseRequest(text) {
	return requireObject(JSON.parse(text), "JSON-RPC request");
}
function requireObject(value, label) {
	if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error(`${label} must be an object.`);
	return value;
}
function requireString(value, label) {
	if (typeof value !== "string" || !value) throw new Error(`${label} must be a non-empty string.`);
	return value;
}
function requireNumber(value, label) {
	if (typeof value !== "number" || !Number.isFinite(value)) throw new Error(`${label} must be a finite number.`);
	return value;
}
function requireStringArray(value, label) {
	if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) throw new Error(`${label} must be a string array.`);
	if (value.length === 0) throw new Error(`${label} must not be empty.`);
	return value;
}
function readHttpHeaders(value) {
	if (!Array.isArray(value)) return [];
	return value.map((entry, index) => {
		const record = requireObject(entry, `header ${index}`);
		return {
			name: requireString(record.name, "header name"),
			value: requireString(record.value, "header value")
		};
	});
}
function sendResult(send, id, result) {
	send({
		jsonrpc: "2.0",
		id,
		result
	});
}
function sendError(send, id, code, message) {
	send({
		jsonrpc: "2.0",
		id: id ?? null,
		error: {
			code,
			message
		}
	});
}
// extensions/codex/src/app-server/sandbox-exec-server/path-uri.ts
const WINDOWS_DRIVE_PATH_RE = /^\/[A-Za-z]:(?:\/|$)/u;
/** Resolves one Codex exec-server PathUri into a POSIX sandbox path. */
function resolveExecServerPath(rawPath, label) {
	const pathUrl = parseSandboxPath(() => new URL(rawPath), `${label} must be a valid file URI`);
	if (pathUrl.protocol !== "file:") throw new Error(`${label} URI must use the file scheme, received ${pathUrl.protocol.slice(0, -1)}.`);
	if (pathUrl.search || pathUrl.hash) throw new Error(`${label} file URI must not include a query or fragment.`);
	const resolved = parseSandboxPath(() => fileURLToPath(pathUrl, { windows: false }), `${label} file URI is not valid for the sandbox`);
	if (WINDOWS_DRIVE_PATH_RE.test(resolved)) throw new Error(`${label} Windows file URI is not supported by the sandbox.`);
	if (resolved.includes("\0")) throw new Error(`${label} file URI must not contain a null byte.`);
	return resolved;
}
function parseSandboxPath(parse, message) {
	try {
		return parse();
	} catch (error) {
		throw new Error(`${message}: ${error instanceof Error ? error.message : String(error)}`, { cause: error });
	}
}
// extensions/codex/src/app-server/sandbox-exec-server/fs-policy.ts
const FS_ACCESS_RANK = {
	read: 0,
	write: 1,
	none: 2
};
/** Parses a Codex managed filesystem sandbox context into normalized access entries. */
function resolveFsSandboxPolicy(execServer, record) {
	if (record.sandbox === void 0 || record.sandbox === null) return;
	const sandbox = requireObject(record.sandbox, "fs sandbox context");
	const permissions = requireObject(sandbox.permissions, "fs sandbox permissions");
	const permissionType = requireString(permissions.type, "fs sandbox permissions type");
	if (permissionType === "disabled" || permissionType === "external") return {
		unrestricted: true,
		entries: []
	};
	if (permissionType !== "managed") throw new Error(`Unsupported Codex fs sandbox permission type: ${permissionType}`);
	const fileSystem = requireObject(permissions.file_system, "fs sandbox file system permissions");
	const fileSystemType = requireString(fileSystem.type, "fs sandbox file system permissions type");
	if (fileSystemType === "unrestricted") return {
		unrestricted: true,
		entries: []
	};
	if (fileSystemType !== "restricted") throw new Error(`Unsupported Codex fs sandbox file system type: ${fileSystemType}`);
	if (!Array.isArray(fileSystem.entries)) throw new Error("fs sandbox file system entries must be an array.");
	const cwd = readFsSandboxCwd(execServer, sandbox);
	return {
		unrestricted: false,
		entries: fileSystem.entries.flatMap((entry, index) => {
			const resolved = resolveFsSandboxEntry(requireObject(entry, `fs sandbox entry ${index}`), cwd);
			return resolved ? [resolved] : [];
		})
	};
}
function readFsSandboxCwd(execServer, sandbox) {
	if (sandbox.cwd === void 0 || sandbox.cwd === null) return normalizeSandboxAbsolutePath(execServer.sandbox.containerWorkdir, "sandbox cwd");
	return normalizeSandboxAbsolutePath(resolveExecServerPath(requireString(sandbox.cwd, "sandbox cwd"), "sandbox cwd"), "sandbox cwd");
}
function resolveFsSandboxEntry(entry, cwd) {
	const access = readFsAccessMode(entry.access);
	const pathSpec = requireObject(entry.path, "fs sandbox entry path");
	const pathType = requireString(pathSpec.type, "fs sandbox entry path type");
	if (pathType === "path" || pathType === "special") {
		const path = pathType === "path" ? normalizeSandboxAbsolutePath(resolveExecServerPath(requireString(pathSpec.path, "fs sandbox path"), "fs sandbox path"), "fs sandbox path") : resolveFsSpecialPath(requireObject(pathSpec.value, "fs sandbox special path"), cwd);
		return path === void 0 ? void 0 : {
			kind: "path",
			path,
			access
		};
	}
	if (pathType === "glob_pattern") {
		const pattern = requireString(pathSpec.pattern, "fs sandbox glob pattern");
		const absolutePattern = normalizeSandboxGlobPattern(pattern.startsWith("/") ? pattern : posix.join(cwd, pattern));
		return {
			kind: "glob",
			pattern: absolutePattern,
			matcher: compileSandboxGlobMatcher(absolutePattern),
			literalPrefix: sandboxGlobLiteralPrefix(absolutePattern),
			access
		};
	}
	throw new Error(`Unsupported Codex fs sandbox path type: ${pathType}`);
}
function readFsAccessMode(value) {
	if (value === "read" || value === "write" || value === "none") return value;
	if (value === "deny") return "none";
	throw new Error("fs sandbox entry access must be read, write, none, or deny.");
}
function resolveFsSpecialPath(value, cwd) {
	const kind = requireString(value.kind, "fs sandbox special path kind");
	if (kind === "minimal" || kind === "unknown") return;
	if (kind === "root") return "/";
	if (kind === "project_roots" || kind === "current_working_directory") {
		const subpath = value.subpath === void 0 || value.subpath === null ? void 0 : requireString(value.subpath, "fs sandbox project roots subpath");
		return normalizeSandboxAbsolutePath(subpath ? posix.join(cwd, subpath) : cwd, "fs sandbox project roots path");
	}
	if (kind === "slash_tmp" || kind === "tmpdir") return "/tmp";
	throw new Error(`Unsupported Codex fs sandbox special path: ${kind}`);
}
/** Asserts access against an already resolved filesystem sandbox policy. */
function assertResolvedFsSandboxAccess(policy, requests) {
	if (!policy?.unrestricted && policy) for (const request of requests) {
		const access = resolveFsAccess(policy, request.path);
		if (request.access === "read" ? access === "none" : access !== "write") throw new Error(`Codex fs sandbox denied ${request.access} access to ${request.path}`);
	}
}
function resolveFsAccess(policy, rawPath) {
	const target = normalizeSandboxAbsolutePath(rawPath, "fs path");
	let selected;
	for (const entry of policy.entries) {
		if (!(entry.kind === "path" ? pathContains(entry.path, target) : entry.matcher(target))) continue;
		const candidate = {
			specificity: (entry.kind === "path" ? entry.path : entry.literalPrefix).split("/").filter(Boolean).length,
			rank: FS_ACCESS_RANK[entry.access],
			access: entry.access
		};
		if (!selected || candidate.specificity > selected.specificity || candidate.specificity === selected.specificity && candidate.rank > selected.rank) selected = candidate;
	}
	return selected?.access ?? "none";
}
/** Rejects recursive writes/removes that would cross protected read-only descendants. */
function assertNoReadOnlyDescendant(policy, rawPath, operation) {
	if (!policy || policy.unrestricted) return;
	const target = normalizeSandboxAbsolutePath(rawPath, "fs path");
	const protectedDescendant = policy.entries.find((entry) => {
		if (entry.access === "write") return false;
		if (entry.kind === "glob") return pathContains(target, entry.literalPrefix) || pathContains(entry.literalPrefix, target);
		const protectedPath = entry.path;
		return pathContains(target, protectedPath) && target !== protectedPath && protectedPath && resolveFsAccess(policy, protectedPath) !== "write";
	});
	if (protectedDescendant) {
		const protectedPath = protectedDescendant.kind === "path" ? protectedDescendant.path : protectedDescendant.pattern;
		throw new Error(`Codex fs sandbox denied recursive ${operation} of ${rawPath} because ${protectedPath} is not writable.`);
	}
}
/** Normalizes and validates an absolute POSIX path inside the sandbox namespace. */
function normalizeSandboxAbsolutePath(rawPath, label) {
	if (!rawPath || rawPath.includes("\0") || !rawPath.startsWith("/")) throw new Error(`${label} must be an absolute sandbox path.`);
	return posix.normalize(rawPath);
}
function pathContains(root, target) {
	return root === "/" || target === root || target.startsWith(`${root}/`);
}
function normalizeSandboxGlobPattern(pattern) {
	if (!pattern || pattern.includes("\0") || !pattern.startsWith("/")) throw new Error("fs sandbox glob pattern must be absolute.");
	return pattern.replace(/\/{2,}/gu, "/");
}
function compileSandboxGlobLiteral(text) {
	const points = Array.from(text);
	const fallback = Array.from({ length: points.length }, () => 0);
	let matched = 0;
	for (let index = 1; index < points.length; index += 1) {
		while (matched > 0 && points[index] !== points[matched]) matched = fallback[matched - 1] ?? 0;
		if (points[index] === points[matched]) matched += 1;
		fallback[index] = matched;
	}
	return {
		kind: "literal",
		points,
		fallback
	};
}
function tokenizeSandboxGlobPattern(pattern) {
	const tokens = [];
	let literal = "";
	const flushLiteral = () => {
		if (literal) {
			tokens.push(compileSandboxGlobLiteral(literal));
			literal = "";
		}
	};
	for (let index = 0; index < pattern.length; index += 1) {
		const char = pattern[index];
		const next = pattern[index + 1];
		if (char === "*" && next === "*" && pattern[index + 2] === "/") {
			flushLiteral();
			tokens.push({ kind: "globstarSlash" });
			index += 2;
		} else if (char === "*" && next === "*") {
			flushLiteral();
			tokens.push({ kind: "globstar" });
			index += 1;
		} else if (char === "*") {
			flushLiteral();
			tokens.push({ kind: "star" });
		} else if (char === "?") {
			flushLiteral();
			tokens.push({
				kind: "single",
				matches: (targetChar) => targetChar !== "/"
			});
		} else if (char === "[") {
			flushLiteral();
			const compiledClass = compileSandboxGlobCharacterClass(pattern, index);
			const classPattern = new RegExp(compiledClass.source, "u");
			tokens.push({
				kind: "single",
				matches: (targetChar) => classPattern.test(targetChar)
			});
			index = compiledClass.endIndex;
		} else literal += char ?? "";
	}
	flushLiteral();
	return tokens;
}
function isSandboxGlobLineTerminator(point) {
	return point === "\n" || point === "\r" || point === "\u2028" || point === "\u2029";
}
function firstLineTerminatorAtOrAfter(target, index) {
	let low = 0;
	let high = target.lineTerminators.length;
	while (low < high) {
		const mid = low + high >> 1;
		if ((target.lineTerminators[mid] ?? 0) < index) low = mid + 1;
		else high = mid;
	}
	return low < target.lineTerminators.length ? target.lineTerminators[low] ?? 0 : target.points.length;
}
function createSandboxGlobTarget(url) {
	const points = Array.from(url);
	const slashFollows = [];
	const lineTerminators = [];
	for (let index = 0; index < points.length; index += 1) {
		const point = points[index] ?? "";
		if (point === "/") slashFollows.push(index + 1);
		else if (isSandboxGlobLineTerminator(point)) lineTerminators.push(index);
	}
	const slashFollowRanges = [];
	for (const follow of slashFollows) {
		const last = slashFollowRanges.at(-1);
		if (last !== void 0 && follow === last.end + 1) last.end = follow;
		else slashFollowRanges.push({
			start: follow,
			end: follow
		});
	}
	return {
		points,
		slashFollowRanges,
		lineTerminators
	};
}
function mergeSortedSandboxGlobRanges(left, right) {
	const merged = [];
	let leftIndex = 0;
	let rightIndex = 0;
	while (leftIndex < left.length || rightIndex < right.length) {
		const leftRange = left[leftIndex];
		const rightRange = right[rightIndex];
		const range = rightRange === void 0 || leftRange !== void 0 && (leftRange.start < rightRange.start || leftRange.start === rightRange.start && leftRange.end <= rightRange.end) ? leftRange : rightRange;
		if (range === void 0) break;
		if (range === leftRange) leftIndex += 1;
		else rightIndex += 1;
		const last = merged.at(-1);
		if (last !== void 0 && range.start <= last.end + 1) {
			if (range.end > last.end) last.end = range.end;
		} else merged.push({
			start: range.start,
			end: range.end
		});
	}
	return merged;
}
function mergeSandboxGlobRanges(ranges) {
	if (ranges.length === 0) return [];
	const sorted = ranges.toSorted((left, right) => left.start - right.start || left.end - right.end);
	const merged = [];
	for (const range of sorted) {
		const last = merged.at(-1);
		if (last !== void 0 && range.start <= last.end + 1) {
			if (range.end > last.end) last.end = range.end;
			continue;
		}
		merged.push({
			start: range.start,
			end: range.end
		});
	}
	return merged;
}
function literalSandboxGlobRanges(target, literal, ranges) {
	const next = [];
	const first = ranges[0];
	const last = ranges.at(-1);
	if (!first || !last) return next;
	const limit = Math.min(target.points.length, last.end + literal.points.length);
	let matched = 0;
	let rangeIndex = 0;
	for (let pos = first.start; pos < limit; pos += 1) {
		const point = target.points[pos];
		while (matched > 0 && point !== literal.points[matched]) matched = literal.fallback[matched - 1] ?? 0;
		if (point === literal.points[matched]) matched += 1;
		if (matched !== literal.points.length) continue;
		const start = pos + 1 - matched;
		matched = literal.fallback[matched - 1] ?? 0;
		while (rangeIndex < ranges.length && (ranges[rangeIndex]?.end ?? -1) < start) rangeIndex += 1;
		const range = ranges[rangeIndex];
		if (!range || start < range.start) continue;
		const previous = next.at(-1);
		if (previous && previous.end === pos) previous.end = pos + 1;
		else next.push({
			start: pos + 1,
			end: pos + 1
		});
	}
	return next;
}
function starSandboxGlobRanges(points, ranges) {
	const next = [];
	let coveredThrough = -1;
	for (const range of mergeSandboxGlobRanges(ranges.map((item) => ({
		start: item.start,
		end: item.end
	})))) {
		let cursor = range.start;
		if (cursor <= coveredThrough) cursor = coveredThrough + 1;
		while (cursor <= range.end) {
			let far = cursor;
			while (far < points.length && points[far] !== "/") far += 1;
			next.push({
				start: cursor,
				end: far
			});
			coveredThrough = far;
			if (far >= range.end) break;
			cursor = far + 1;
		}
	}
	return mergeSandboxGlobRanges(next);
}
function globstarSandboxGlobRanges(target, ranges) {
	const next = [];
	for (const range of ranges) next.push({
		start: range.start,
		end: firstLineTerminatorAtOrAfter(target, range.end)
	});
	return mergeSandboxGlobRanges(next);
}
function globstarSlashSandboxGlobRanges(target, ranges) {
	const follows = target.slashFollowRanges;
	const next = [];
	const emitted = [];
	let followIndex = 0;
	const sortedRanges = ranges.toSorted((left, right) => left.start - right.start || left.end - right.end);
	for (const range of sortedRanges) {
		next.push({
			start: range.start,
			end: range.end
		});
		const bound = firstLineTerminatorAtOrAfter(target, range.end);
		while (followIndex < follows.length) {
			const follow = follows[followIndex];
			if (follow === void 0 || follow.start > range.start) break;
			followIndex += 1;
		}
		while (followIndex < follows.length) {
			const follow = follows[followIndex];
			if (follow === void 0 || follow.start > bound) break;
			emitted.push({
				start: follow.start,
				end: follow.end
			});
			followIndex += 1;
		}
	}
	return mergeSortedSandboxGlobRanges(next, emitted);
}
function singleSandboxGlobRanges(points, ranges, matches) {
	const next = [];
	for (const range of ranges) {
		let runStart = -1;
		let runEnd = -1;
		const last = Math.min(range.end, points.length - 1);
		for (let pos = range.start; pos <= last; pos += 1) {
			const point = points[pos];
			if (point === void 0 || !matches(point)) continue;
			const at = pos + 1;
			if (runStart < 0) {
				runStart = at;
				runEnd = at;
			} else if (at === runEnd + 1) runEnd = at;
			else {
				next.push({
					start: runStart,
					end: runEnd
				});
				runStart = at;
				runEnd = at;
			}
		}
		if (runStart >= 0) next.push({
			start: runStart,
			end: runEnd
		});
	}
	return mergeSandboxGlobRanges(next);
}
function matchSandboxGlobTokens(url, tokens) {
	const target = createSandboxGlobTarget(url);
	let ranges = [{
		start: 0,
		end: 0
	}];
	for (let index = 0; index < tokens.length; index += 1) {
		const token = tokens[index];
		if (token === void 0) break;
		if (token.kind === "literal") ranges = literalSandboxGlobRanges(target, token, ranges);
		else if (token.kind === "star") ranges = starSandboxGlobRanges(target.points, ranges);
		else if (token.kind === "globstar") ranges = globstarSandboxGlobRanges(target, ranges);
		else if (token.kind === "globstarSlash") {
			ranges = globstarSlashSandboxGlobRanges(target, ranges);
			while (tokens[index + 1]?.kind === "globstarSlash") index += 1;
		} else ranges = singleSandboxGlobRanges(target.points, ranges, token.matches);
		if (ranges.length === 0) return false;
	}
	return ranges.some((range) => range.start <= target.points.length && target.points.length <= range.end);
}
/**
* Compiles a Codex sandbox glob into a linear matcher. The sandbox context is
* model-session output and the target path is model-requested, so the matcher
* must stay free of catastrophic backtracking: each token advances cursor
* ranges in one pass instead of letting a regex retry overlapping quantifiers.
*/
function compileSandboxGlobMatcher(pattern) {
	const tokens = tokenizeSandboxGlobPattern(pattern);
	return (target) => matchSandboxGlobTokens(target, tokens);
}
function compileSandboxGlobCharacterClass(pattern, startIndex) {
	let index = startIndex + 1;
	if (index >= pattern.length) throw new Error("fs sandbox glob character class must be closed.");
	const negated = pattern[index] === "!" || pattern[index] === "^";
	if (negated) index += 1;
	let body = "";
	for (; index < pattern.length; index += 1) {
		const char = pattern[index];
		if (char === "]" && body) return {
			source: `[${negated ? "^" : ""}${body}]`,
			endIndex: index
		};
		if (!char || char === "/") throw new Error("fs sandbox glob character class cannot match path separators.");
		body += char === "\\" || char === "]" || body.length === 0 && char === "^" ? `\\${char}` : char;
	}
	throw new Error("fs sandbox glob character class must be closed.");
}
function sandboxGlobLiteralPrefix(pattern) {
	const wildcardIndex = pattern.search(/[*?[]/u);
	const prefix = wildcardIndex === -1 ? pattern : pattern.slice(0, wildcardIndex);
	const slash = prefix.lastIndexOf("/");
	if (slash <= 0) return "/";
	return normalizeSandboxAbsolutePath(prefix.slice(0, slash), "fs sandbox glob prefix");
}
/** Safely joins a single directory entry name onto a sandbox parent path. */
function joinSandboxChildPath(parent, child) {
	if (!child || child === "." || child === ".." || child.includes("/") || child.includes("\0")) throw new Error(`Invalid sandbox directory entry name: ${child}`);
	return parent.endsWith("/") ? `${parent}${child}` : `${parent}/${child}`;
}
// extensions/codex/src/app-server/sandbox-exec-server/sandbox-child.ts
/** Owns one sandbox subprocess tree through close, reaping, and backend finalization. */
const SANDBOX_CHILD_TERM_GRACE_MS = 1e3;
const SANDBOX_CHILD_REAP_TIMEOUT_MS = 4500;
const SANDBOX_CHILD_INTERRUPT_POLL_MS = 50;
async function spawnSandboxChild(params) {
	const [command, ...args] = params.argv;
	const finalize = async (status, exitCode) => await params.finalizeExec?.({
		status,
		exitCode,
		timedOut: false,
		token: params.finalizeToken
	});
	if (!command) {
		await finalize("failed", null).catch(params.onFinalizeError);
		throw new Error("OpenClaw sandbox exec spec did not provide a command.");
	}
	let child;
	let pty;
	let exitOutcome;
	let outcome;
	let escalation;
	const ready = createDeferred();
	const exited = createDeferred();
	const closed = createDeferred();
	const recordExit = (exitCode, signal) => {
		if (!exitOutcome) {
			clearTimeout(escalation);
			exited.resolve(exitOutcome = {
				exitCode,
				signal
			});
		}
	};
	const recordClose = (exitCode, signal) => {
		recordExit(exitCode, signal);
		closed.resolve(outcome = {
			exitCode,
			signal
		});
	};
	let startFailed = false;
	let startupPending = true;
	let terminationRequested = false;
	let terminationCleanup;
	let terminationError;
	let settlementStarted = false;
	const interruptions = /* @__PURE__ */ new Set();
	const localSignals = [];
	const settled = closed.promise.then(async (result) => {
		settlementStarted = true;
		await terminationCleanup;
		if (interruptions.size > 0) await Promise.allSettled(interruptions);
		await Promise.all(localSignals);
		child?.stdin?.destroy();
		await finalize(startFailed ? "failed" : params.finalizeStatus(result), startFailed ? null : result.exitCode);
		return result;
	});
	settled.catch(params.onFinalizeError);
	const assertCurrent = () => {
		params.assertCurrent?.();
		if (terminationRequested) throw new Error("Sandbox child process start cancelled");
	};
	let terminationPromise;
	const owner = {
		prepareCurrent: params.prepareCurrent,
		assertCurrent,
		exited: exited.promise,
		closed: closed.promise,
		settled,
		terminate: () => terminationPromise ??= (async () => {
			terminationRequested = true;
			if (startupPending) await ready.promise;
			if (startFailed || settlementStarted) return await settled;
			child?.stdin?.destroy();
			terminationCleanup = params.terminateRemote?.().catch((error) => {
				terminationError = error instanceof Error ? error : new Error(String(error));
			});
			await terminationCleanup;
			if (!outcome) {
				const signalLocal = (signal) => {
					if (exitOutcome) return;
					if (pty) pty.kill(signal);
					else if (child?.pid) {
						const pid = child.pid;
						localSignals.push(new Promise((resolve) => {
							signalProcessTree(pid, signal, {
								detached: process.platform !== "win32",
								onComplete: resolve
							});
						}));
					} else child?.kill(signal);
				};
				signalLocal("SIGTERM");
				if (!exitOutcome) {
					escalation = setTimeout(() => signalLocal("SIGKILL"), SANDBOX_CHILD_TERM_GRACE_MS);
					escalation.unref?.();
				}
				const reaped = await raceWithTimeout(closed.promise.then(() => true), SANDBOX_CHILD_REAP_TIMEOUT_MS, () => false, { ref: false }).finally(() => clearTimeout(escalation));
				await Promise.all(localSignals);
				if (!reaped) throw new Error(`Sandbox child process tree ${pty?.pid ?? child?.pid ?? "unknown"} survived SIGKILL; tear down the sandbox environment and inspect the surviving process tree before retrying.`);
			}
			const result = await settled;
			if (terminationError) throw terminationError;
			return result;
		})()
	};
	params.owners.add(owner);
	const releaseOwner = () => params.owners.delete(owner);
	settled.then(releaseOwner, releaseOwner);
	const interrupt = async () => {
		await ready.promise;
		const interruptRemote = params.interruptRemote;
		if (exitOutcome || terminationRequested || !interruptRemote) return;
		const interruption = (async () => {
			const deadline = performance.now() + SANDBOX_CHILD_REAP_TIMEOUT_MS;
			while (true) {
				if (exitOutcome || terminationRequested) return;
				const remainingMs = Math.ceil(deadline - performance.now());
				if (remainingMs <= 0) throw new Error("Sandbox process interrupt timed out waiting for remote process admission");
				await params.prepareCurrent?.();
				assertCurrent();
				if (await interruptRemote(remainingMs)) return;
				await raceWithTimeout(exited.promise, Math.min(SANDBOX_CHILD_INTERRUPT_POLL_MS, Math.max(0, deadline - performance.now())), () => void 0, { ref: false });
			}
		})();
		interruptions.add(interruption);
		try {
			await interruption;
		} finally {
			interruptions.delete(interruption);
		}
	};
	try {
		if (params.usePty) {
			const env = Object.fromEntries(Object.entries(params.env).filter((entry) => entry[1] !== void 0));
			pty = await spawnTerminalPty({
				file: command,
				args,
				cwd: params.cwd,
				env,
				cols: 80,
				rows: 24
			}, {
				assertCurrent,
				prepareCurrent: params.prepareCurrent
			});
			pty.onExit(({ exitCode, signal }) => {
				recordClose(signal ? 1 : exitCode, signal || null);
			});
			return {
				...owner,
				pty,
				interrupt
			};
		}
		await params.prepareCurrent?.();
		assertCurrent();
		child = spawn(command, args, {
			detached: process.platform !== "win32",
			env: params.env,
			cwd: params.cwd,
			stdio: [
				"pipe",
				"pipe",
				"pipe"
			]
		});
		child.once("exit", (code, signal) => recordExit(code ?? 1, signal));
		child.once("close", (code, signal) => recordClose(code ?? 1, signal));
		const markStartFailed = () => {
			startFailed = true;
		};
		child.once("error", markStartFailed);
		try {
			await once(child, "spawn");
		} finally {
			child.off("error", markStartFailed);
		}
		return {
			...owner,
			process: child,
			interrupt
		};
	} catch (error) {
		startFailed = true;
		if (!child) recordClose(1, null);
		await settled.catch(() => void 0);
		throw error;
	} finally {
		startupPending = false;
		ready.resolve();
	}
}
// extensions/codex/src/app-server/sandbox-exec-server/http.ts
const SANDBOX_HTTP_STREAM_LINE_MAX_CHARS = 262144;
async function httpRequest(execServer, notifications, params, operations) {
	const record = requireObject(params, "http/request params");
	const requestId = requireString(record.requestId, "requestId");
	const url = requireString(record.url, "url");
	const redirectPolicy = record.redirectPolicy ?? "follow";
	if (redirectPolicy !== "follow" && redirectPolicy !== "stop") throw new Error("http/request redirectPolicy must be follow or stop");
	assertSandboxHttpRequestTargetAllowed(url);
	const request = {
		method: requireString(record.method, "method"),
		url,
		headers: readHttpHeaders(record.headers),
		bodyBase64: typeof record.bodyBase64 === "string" ? record.bodyBase64 : void 0,
		timeoutMs: typeof record.timeoutMs === "number" && record.timeoutMs > 0 ? Math.floor(record.timeoutMs) : void 0,
		redirectPolicy,
		streamResponse: record.streamResponse === true
	};
	const response = createDeferred();
	const operation = runSandboxHttpRequest(execServer, notifications, requestId, request, response);
	operations.add(operation);
	operation.then(() => operations.delete(operation), (error) => {
		operations.delete(operation);
		response.reject(error);
	});
	return await response.promise;
}
function assertSandboxHttpRequestTargetAllowed(url) {
	let parsed;
	try {
		parsed = new URL(url);
	} catch {
		throw new SsrFBlockedError("Invalid URL supplied to sandbox http/request");
	}
	if (parsed.protocol !== "http:" && parsed.protocol !== "https:") throw new SsrFBlockedError(`Blocked non-HTTP(S) protocol in sandbox http/request: ${parsed.protocol}`);
	if (isBlockedHostnameOrIp(parsed.hostname)) throw new SsrFBlockedError(`Blocked hostname or private/internal IP in sandbox http/request: ${parsed.hostname}`);
}
async function runSandboxHttpRequest(execServer, notifications, requestId, params, response) {
	const lifecycle = { failed: false };
	let owner;
	try {
		notifications.signal.throwIfAborted();
		const backend = execServer.backend;
		const remoteExec = prepareSandboxProcessCleanup(backend, {});
		const execSpec = await backend.buildExecSpec({
			command: SANDBOX_HTTP_REQUEST_SCRIPT,
			workdir: execServer.sandbox.containerWorkdir,
			env: remoteExec.env,
			usePty: false
		});
		owner = await spawnSandboxChild({
			argv: execSpec.argv,
			env: execSpec.env,
			cwd: execSpec.cwd,
			prepareCurrent: execSpec.prepareCurrent,
			assertCurrent: () => {
				notifications.signal.throwIfAborted();
				execSpec.assertCurrent?.();
			},
			finalizeExec: backend.finalizeExec,
			finalizeToken: execSpec.finalizeToken,
			finalizeStatus: (outcome) => lifecycle.failed || outcome.exitCode !== 0 ? "failed" : "completed",
			onFinalizeError: (error) => {
				embeddedAgentLog.warn("codex sandbox http/request finalize failed", { error });
			},
			owners: execServer.children,
			terminateRemote: remoteExec.terminate
		});
	} catch (error) {
		response.reject(error);
		return;
	}
	const child = owner.process;
	const completion = createDeferred();
	owner.settled.then(() => completion.resolve(), completion.reject);
	let termination;
	const terminate = () => {
		if (!termination) {
			termination = owner.terminate().then(() => void 0);
			termination.then(completion.resolve, completion.reject);
		}
		return termination;
	};
	const cleanup = () => terminate().catch((error) => {
		embeddedAgentLog.warn("codex sandbox http/request cleanup failed", { error });
	});
	const abortOnSessionClose = () => {
		lifecycle.failed = true;
		cleanup();
	};
	notifications.signal.addEventListener("abort", abortOnSessionClose, { once: true });
	child.once("close", () => {
		notifications.signal.removeEventListener("abort", abortOnSessionClose);
	});
	child.stdin.on("error", (error) => {
		if (error.code === "EPIPE" || error.code === "ERR_STREAM_DESTROYED") return;
		embeddedAgentLog.warn("codex sandbox http/request stdin write failed", { error });
	});
	const { streamResponse } = params;
	new Promise((resolve, reject) => {
		let headerResolved = false;
		let failed = false;
		let childFailure = null;
		let lastBodySeq = 0;
		let stdoutBuffer = "";
		let stderr = "";
		const buffered = {
			stdout: {
				chunks: [],
				bytes: 0
			},
			stderr: {
				chunks: [],
				bytes: 0
			}
		};
		const fail = (message) => {
			if (failed) return;
			failed = true;
			lifecycle.failed = true;
			cleanup();
			if (headerResolved) {
				notifications.send("http/request/bodyDelta", {
					requestId,
					seq: lastBodySeq + 1,
					deltaBase64: "",
					done: true,
					error: message
				});
				return;
			}
			reject(new Error(message));
		};
		const bufferOutput = (stream, chunk) => {
			const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
			const output = buffered[stream];
			output.bytes += buffer.byteLength;
			if (output.bytes > SANDBOX_COMMAND_MAX_BUFFER_BYTES) {
				fail(`sandbox http/request ${stream} exceeded ${SANDBOX_COMMAND_MAX_BUFFER_BYTES} bytes`);
				return;
			}
			output.chunks.push(buffer);
		};
		for (const stream of ["stdout", "stderr"]) {
			if (streamResponse) child[stream].setEncoding("utf8");
			child[stream].on("data", (chunk) => {
				if (failed) return;
				if (!streamResponse) {
					bufferOutput(stream, chunk);
					return;
				}
				const text = typeof chunk === "string" ? chunk : chunk.toString("utf8");
				if (stream === "stderr") {
					stderr = sliceUtf16Safe(`${stderr}${text}`, -4096);
					return;
				}
				stdoutBuffer += text;
				let newline = stdoutBuffer.indexOf("\n");
				while (newline >= 0) {
					const line = stdoutBuffer.slice(0, newline).trim();
					stdoutBuffer = stdoutBuffer.slice(newline + 1);
					if (line) try {
						const message = requireObject(JSON.parse(line), "http stream message");
						const type = requireString(message.type, "http stream message type");
						if (type === "headers") {
							headerResolved = true;
							resolve({
								status: requireNumber(message.status, "http status"),
								headers: readHttpHeaders(message.headers),
								bodyBase64: ""
							});
						} else if (type === "bodyDelta") {
							const seq = requireNumber(message.seq, "http body sequence");
							lastBodySeq = Math.max(lastBodySeq, seq);
							notifications.send("http/request/bodyDelta", {
								requestId,
								seq,
								deltaBase64: typeof message.deltaBase64 === "string" ? message.deltaBase64 : "",
								done: message.done === true,
								error: typeof message.error === "string" ? message.error : null
							});
						}
					} catch (error) {
						fail(error instanceof Error ? error.message : String(error));
					}
					newline = stdoutBuffer.indexOf("\n");
				}
				if (stdoutBuffer.length > SANDBOX_HTTP_STREAM_LINE_MAX_CHARS) fail(`sandbox http/request produced an unterminated stdout line longer than ${SANDBOX_HTTP_STREAM_LINE_MAX_CHARS} characters`);
			});
		}
		child.once("error", (error) => {
			childFailure ??= error.message;
			lifecycle.failed = true;
		});
		child.once("close", (code) => {
			const exitCode = code ?? 1;
			if (failed) return;
			if (childFailure) {
				fail(childFailure);
				return;
			}
			if (exitCode === 0) {
				if (!streamResponse) {
					try {
						const parsed = JSON.parse(Buffer.concat(buffered.stdout.chunks).toString("utf8"));
						if (typeof parsed.status !== "number" || !Array.isArray(parsed.headers)) throw new Error("sandbox http/request returned an invalid response envelope");
						resolve({
							status: parsed.status,
							headers: readHttpHeaders(parsed.headers),
							bodyBase64: typeof parsed.bodyBase64 === "string" ? parsed.bodyBase64 : ""
						});
					} catch (error) {
						fail(error instanceof Error ? error.message : String(error));
					}
					return;
				}
				if (!headerResolved) {
					lifecycle.failed = true;
					reject(/* @__PURE__ */ new Error("sandbox http/request exited before returning headers"));
				}
				return;
			}
			if (!streamResponse) stderr = Buffer.concat(buffered.stderr.chunks).toString("utf8");
			fail(stderr.trim() || `sandbox http/request failed with code ${exitCode}`);
		});
	}).then(response.resolve, response.reject);
	try {
		if (notifications.signal.aborted) abortOnSessionClose();
		else {
			await owner.prepareCurrent?.();
			owner.assertCurrent();
			child.stdin.end(JSON.stringify(params));
		}
		await completion.promise;
		await termination;
	} catch (error) {
		lifecycle.failed = true;
		response.reject(error);
		await cleanup();
		throw error;
	} finally {
		notifications.signal.removeEventListener("abort", abortOnSessionClose);
	}
}
const SANDBOX_HTTP_REQUEST_SCRIPT = String.raw`
tmp=$(mktemp "$TMPDIR/openclaw-http.XXXXXX.py" 2>/dev/null || mktemp "/tmp/openclaw-http.XXXXXX.py") || exit 1
trap 'rm -f "$tmp"' EXIT
cat > "$tmp" <<'PY'
import base64
import json
import ipaddress
import socket
import sys
import urllib.error
import urllib.parse
import urllib.request

def emit(payload):
    print(json.dumps(payload, separators=(",", ":")), flush=True)

BLOCKED_HOSTNAMES = {
    "localhost",
    "localhost.localdomain",
    "metadata.google.internal",
}
CLOUD_METADATA_IP_ADDRESSES = {
    "100.100.100.200",
    "fd00:ec2::254",
}
BLOCKED_IPV4_NETWORKS = tuple(
    ipaddress.ip_network(network)
    for network in (
        "100.64.0.0/10",
        "198.18.0.0/15",
    )
)
BLOCKED_IPV6_NETWORKS = tuple(
    ipaddress.ip_network(network)
    for network in (
        "100::/64",
        "2001:2::/48",
        "2001:20::/28",
        "2001:db8::/32",
        "fec0::/10",
    )
)
PINNED_ADDRESSES = {}

def normalize_hostname(hostname):
    return (hostname or "").strip("[]").rstrip(".").lower()

def is_blocked_hostname(hostname):
    normalized = normalize_hostname(hostname)
    return (
        normalized in BLOCKED_HOSTNAMES
        or normalized.endswith((".localhost", ".local", ".internal"))
    )

def is_blocked_ip(address):
    try:
        parsed = ipaddress.ip_address(address)
    except ValueError:
        return False
    embedded_ipv4 = extract_embedded_ipv4(parsed)
    if embedded_ipv4 is not None and is_blocked_ip(str(embedded_ipv4)):
        return True
    if str(parsed).lower() in CLOUD_METADATA_IP_ADDRESSES:
        return True
    networks = BLOCKED_IPV4_NETWORKS if isinstance(parsed, ipaddress.IPv4Address) else BLOCKED_IPV6_NETWORKS
    if any(parsed in network for network in networks):
        return True
    return (
        parsed.is_loopback
        or parsed.is_private
        or parsed.is_link_local
        or parsed.is_multicast
        or parsed.is_reserved
        or parsed.is_unspecified
    )

def ipv4_from_int(value):
    return ipaddress.IPv4Address(value & 0xffffffff)

def extract_embedded_ipv4(address):
    if not isinstance(address, ipaddress.IPv6Address):
        return None
    if address.ipv4_mapped is not None:
        return address.ipv4_mapped
    value = int(address)
    hextets = [(value >> shift) & 0xffff for shift in range(112, -1, -16)]
    if hextets[:6] == [0, 0, 0, 0, 0, 0]:
        return ipv4_from_int(value)
    if hextets[:6] == [0x64, 0xff9b, 0, 0, 0, 0]:
        return ipv4_from_int(value)
    if hextets[:6] == [0x64, 0xff9b, 1, 0, 0, 0]:
        return ipv4_from_int(value)
    if hextets[0] == 0x2002:
        return ipv4_from_int((hextets[1] << 16) | hextets[2])
    if hextets[0] == 0x2001 and hextets[1] == 0:
        return ipv4_from_int(((hextets[6] << 16) | hextets[7]) ^ 0xffffffff)
    if (hextets[4] & 0xfcff) == 0 and hextets[5] == 0x5efe:
        return ipv4_from_int((hextets[6] << 16) | hextets[7])
    return None

def assert_url_allowed(url):
    parsed = urllib.parse.urlparse(url)
    if parsed.scheme not in ("http", "https"):
        raise ValueError("http/request only supports http and https URLs")
    hostname = normalize_hostname(parsed.hostname)
    if not hostname or is_blocked_hostname(hostname) or is_blocked_ip(hostname):
        raise ValueError("Blocked hostname or private/internal/special-use IP address")
    try:
        results = socket.getaddrinfo(hostname, parsed.port, proto=socket.IPPROTO_TCP)
    except socket.gaierror as error:
        raise ValueError(f"Unable to resolve hostname: {hostname}") from error
    addresses = {entry[4][0] for entry in results if entry[4]}
    if not addresses or any(is_blocked_ip(address) for address in addresses):
        raise ValueError("Blocked: resolves to private/internal/special-use IP address")
    PINNED_ADDRESSES[hostname] = sorted(addresses)

class GuardedRedirectHandler(urllib.request.HTTPRedirectHandler):
    # Python 3.9 lacks the 308 dispatch alias; use the same guarded redirect path.
    http_error_308 = urllib.request.HTTPRedirectHandler.http_error_302

    def __init__(self, redirect_policy):
        self.redirect_policy = redirect_policy

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        if self.redirect_policy == "stop":
            return None
        assert_url_allowed(newurl)
        method = req.get_method()
        drop_body = code == 303 or (code in (301, 302) and method == "POST")
        next_headers = dict(req.headers)
        if drop_body:
            if method != "HEAD":
                method = "GET"
            for name in ("content-type", "content-length", "content-encoding", "transfer-encoding"):
                next_headers.pop(name.capitalize(), None)
        redirected = urllib.request.Request(
            newurl,
            data=None if drop_body else req.data,
            headers=next_headers,
            method=method,
            origin_req_host=req.origin_req_host,
            unverifiable=True,
        )
        previous = urllib.parse.urlsplit(req.full_url)
        target = urllib.parse.urlsplit(newurl)
        previous_port = previous.port or (443 if previous.scheme == "https" else 80)
        target_port = target.port or (443 if target.scheme == "https" else 80)
        if (previous.scheme, previous.hostname, previous_port) != (
            target.scheme, target.hostname, target_port
        ):
            # Match Codex's route-aware client: cross-origin hops never inherit secrets.
            for name in ("authorization", "cookie", "proxy-authorization", "www-authenticate", "cookie2"):
                redirected.remove_header(name.capitalize())
        return redirected

def pinned_getaddrinfo(original_getaddrinfo):
    def getaddrinfo(host, port, family=0, type=0, proto=0, flags=0):
        pinned = PINNED_ADDRESSES.get(normalize_hostname(host))
        if not pinned:
            return original_getaddrinfo(host, port, family, type, proto, flags)
        results = []
        for address in pinned:
            results.extend(original_getaddrinfo(address, port, family, type, proto, flags))
        return results
    return getaddrinfo

def handle_response(input_data, response):
    headers = [{"name": name, "value": value} for name, value in response.headers.items()]
    status = int(getattr(response, "status", getattr(response, "code", 0)))
    if input_data.get("streamResponse"):
        emit({"type": "headers", "status": status, "headers": headers})
        seq = 1
        while True:
            chunk = response.read(65536)
            if not chunk:
                break
            emit({
                "type": "bodyDelta",
                "seq": seq,
                "deltaBase64": base64.b64encode(chunk).decode("ascii"),
                "done": False,
            })
            seq += 1
        emit({"type": "bodyDelta", "seq": seq, "deltaBase64": "", "done": True})
        return
    body = response.read()
    emit({
        "status": status,
        "headers": headers,
        "bodyBase64": base64.b64encode(body).decode("ascii"),
    })

def main():
    input_data = json.load(sys.stdin)
    url = str(input_data.get("url", ""))
    assert_url_allowed(url)
    body_base64 = input_data.get("bodyBase64")
    data = base64.b64decode(body_base64) if isinstance(body_base64, str) else None
    request = urllib.request.Request(
        url,
        data=data,
        method=str(input_data.get("method", "GET")),
    )
    for header in input_data.get("headers") or []:
        request.add_header(str(header.get("name", "")), str(header.get("value", "")))
    timeout_ms = input_data.get("timeoutMs")
    timeout = None
    if isinstance(timeout_ms, (int, float)) and timeout_ms > 0:
        timeout = timeout_ms / 1000
    redirect_handler = GuardedRedirectHandler(input_data.get("redirectPolicy", "follow"))
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}), redirect_handler)
    original_getaddrinfo = socket.getaddrinfo
    socket.getaddrinfo = pinned_getaddrinfo(original_getaddrinfo)
    try:
        with opener.open(request, timeout=timeout) as response:
            handle_response(input_data, response)
    except urllib.error.HTTPError as response:
        handle_response(input_data, response)
    finally:
        socket.getaddrinfo = original_getaddrinfo

if __name__ == "__main__":
    main()
PY
python3 "$tmp"
`.trim();
// extensions/codex/src/app-server/sandbox-exec-server/processes.ts
const ENV_KEY_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;
const RETAINED_PROCESS_OUTPUT_BYTES = 1048576;
const CLOSED_PROCESS_EVICTION_MS = 6e4;
async function startProcess(execServer, processes, notify, params, processAuthority) {
	const record = requireObject(params, "process/start params");
	const processId = requireString(record.processId, "processId");
	if (processes.has(processId)) throw new Error(`process already exists: ${processId}`);
	const argv = requireStringArray(record.argv, "argv");
	const cwd = resolveExecServerPath(requireString(record.cwd, "cwd"), "process cwd");
	if (record.arg0 !== void 0 && record.arg0 !== null) throw new Error(typeof record.arg0 === "string" ? "Codex sandbox exec-server does not support arg0 overrides." : "arg0 must be a string or null.");
	assertSupportedProcessSandbox(execServer, record);
	const env = readProcessEnv(record);
	const managed = {
		processId,
		chunks: [],
		retainedOutputBytes: 0,
		nextSeq: 1,
		exited: false,
		exitCode: null,
		closed: false,
		failure: null,
		tty: record.tty === true,
		pipeStdin: record.pipeStdin === true,
		terminationRequested: false,
		child: null,
		waiters: [],
		emitNotification: notify,
		evictProcess: () => {
			if (managed.evictionTimer) return;
			managed.evictionTimer = setTimeout(() => {
				if (processes.get(processId) === managed && managed.closed) processes.delete(processId);
			}, CLOSED_PROCESS_EVICTION_MS);
			managed.evictionTimer.unref?.();
		}
	};
	const source = processAuthority?.claim(record.metadata, async () => {
		await terminateManagedProcess(managed);
	});
	processes.set(processId, managed);
	const startPromise = runProcess(execServer, managed, {
		argv,
		cwd,
		env,
		source
	});
	managed.startPromise = startPromise;
	startPromise.catch(() => void 0).then(async () => {
		await managed.child?.settled;
		await managed.inputTail;
		if (managed.terminationRequested) await managed.child?.terminate();
		source?.settle();
	}).catch((error) => {
		source?.fail(error);
		embeddedAgentLog.warn("codex sandbox process settlement failed", {
			processId,
			error: coerceErrorMessage(error)
		});
	});
	try {
		await startPromise;
	} catch (error) {
		managed.failure = coerceErrorMessage(error);
		await managed.child?.terminate().catch((cleanupError) => {
			embeddedAgentLog.warn("codex sandbox failed-start cleanup failed", {
				processId,
				error: coerceErrorMessage(cleanupError)
			});
		});
		processes.delete(processId);
		managed.exitCode = null;
		managed.exited = true;
		managed.closed = true;
		notifyProcessWaiters(managed);
		throw error;
	} finally {
		managed.startPromise = void 0;
	}
	return {
		processId,
		sandboxType: "none"
	};
}
function assertSupportedProcessSandbox(execServer, record) {
	if (record.networkProxy !== void 0 && record.networkProxy !== null) throw new Error("Codex sandbox exec-server network proxy launch is not supported.");
	if (record.enforceManagedNetwork === true || record.managedNetwork !== void 0 && record.managedNetwork !== null) throw new Error("Codex managed network restrictions cannot be enforced by the sandbox backend.");
	if (resolveFsSandboxPolicy(execServer, record)?.unrestricted === false) throw new Error("Codex process filesystem sandbox restrictions cannot be enforced by the backend.");
	if (record.sandbox === void 0 || record.sandbox === null) return;
	if (requireObject(requireObject(record.sandbox, "process sandbox context").permissions, "process sandbox permissions").network === "restricted" && !execServer.networkIsolated) throw new Error("Codex network restrictions cannot be enforced by the sandbox backend.");
}
async function runProcess(execServer, managed, params) {
	const backend = execServer.backend;
	params.source?.assertAdmission();
	throwIfProcessStartCancelled(managed);
	const remoteExec = prepareSandboxProcessCleanup(backend, params.env);
	const execSpec = await backend.buildExecSpec({
		command: `exec ${buildRemoteCommand(params.argv)}`,
		workdir: params.cwd,
		env: remoteExec.env,
		usePty: managed.tty
	});
	if (managed.terminationRequested) {
		await backend.finalizeExec?.({
			status: "failed",
			exitCode: null,
			timedOut: false,
			token: execSpec.finalizeToken
		});
		throw new Error("process start cancelled");
	}
	let spawned = false;
	const owner = await spawnSandboxChild({
		argv: execSpec.argv,
		env: execSpec.env,
		cwd: execSpec.cwd,
		usePty: managed.tty,
		prepareCurrent: execSpec.prepareCurrent,
		assertCurrent: () => {
			if (spawned) params.source?.assertCurrent();
			else params.source?.assertAdmission();
			execSpec.assertCurrent?.();
			throwIfProcessStartCancelled(managed);
		},
		finalizeExec: backend.finalizeExec,
		finalizeToken: execSpec.finalizeToken,
		finalizeStatus: () => managed.failure ? "failed" : "completed",
		onFinalizeError: (error) => {
			const message = coerceErrorMessage(error);
			managed.failure ??= message;
			embeddedAgentLog.warn("codex sandbox exec-server finalize failed", {
				processId: managed.processId,
				error: message
			});
		},
		owners: execServer.children,
		terminateRemote: remoteExec.terminate,
		interruptRemote: remoteExec.interrupt
	});
	spawned = true;
	managed.child = owner;
	owner.exited.then(({ exitCode }) => emitProcessExited(managed, exitCode));
	owner.closed.then(({ exitCode }) => emitProcessClosed(managed, exitCode));
	if ("pty" in owner) {
		owner.pty.onData((chunk) => appendProcessChunk(managed, "pty", Buffer.from(chunk)));
		return;
	}
	const child = owner.process;
	child.stdout.on("data", (chunk) => appendProcessChunk(managed, "stdout", chunk));
	child.stderr.on("data", (chunk) => appendProcessChunk(managed, "stderr", chunk));
	const onError = (error) => {
		managed.failure ??= error.message;
		notifyProcessWaiters(managed);
	};
	child.once("error", onError);
	child.stdin.on("error", onError);
	await owner.prepareCurrent?.();
	owner.assertCurrent();
	if (!managed.tty && !managed.pipeStdin) child.stdin.end();
}
function throwIfProcessStartCancelled(managed) {
	if (managed.terminationRequested) throw new Error("process start cancelled");
}
function appendProcessChunk(managed, stream, data) {
	if (data.length === 0) return;
	const chunk = {
		seq: managed.nextSeq,
		stream,
		chunk: data.toString("base64")
	};
	managed.chunks.push(chunk);
	managed.retainedOutputBytes += data.length;
	while (managed.retainedOutputBytes > RETAINED_PROCESS_OUTPUT_BYTES && managed.chunks.length > 1) {
		const removed = managed.chunks.shift();
		if (!removed) break;
		managed.retainedOutputBytes -= Buffer.from(removed.chunk, "base64").byteLength;
	}
	managed.nextSeq += 1;
	managed.emitNotification("process/output", {
		processId: managed.processId,
		seq: chunk.seq,
		stream: chunk.stream,
		chunk: chunk.chunk
	});
	notifyProcessWaiters(managed);
}
function emitProcessExited(managed, exitCode) {
	if (!managed.exited) {
		const exitSeq = managed.nextSeq;
		managed.nextSeq += 1;
		managed.exitCode = exitCode;
		managed.exited = true;
		if (exitCode !== null) managed.emitNotification("process/exited", {
			processId: managed.processId,
			seq: exitSeq,
			exitCode,
			sandboxDenied: false
		});
	}
	notifyProcessWaiters(managed);
}
function emitProcessClosed(managed, exitCode) {
	emitProcessExited(managed, exitCode);
	if (!managed.closed) {
		const closeSeq = managed.nextSeq;
		managed.nextSeq += 1;
		managed.closed = true;
		managed.emitNotification("process/closed", {
			processId: managed.processId,
			seq: closeSeq
		});
	}
	managed.evictProcess();
	notifyProcessWaiters(managed);
}
async function readProcess(processes, params) {
	const record = requireObject(params, "process/read params");
	const processId = requireString(record.processId, "processId");
	const managed = processes.get(processId);
	if (!managed) throw new Error(`unknown process: ${processId}`);
	const afterSeq = typeof record.afterSeq === "number" ? record.afterSeq : 0;
	const waitMs = typeof record.waitMs === "number" && record.waitMs > 0 ? record.waitMs : 0;
	if (!managed.closed && managed.nextSeq - 1 <= afterSeq && waitMs > 0) await waitForProcessUpdate(managed, waitMs);
	const maxBytes = typeof record.maxBytes === "number" && record.maxBytes > 0 ? record.maxBytes : void 0;
	const chunks = [];
	let retainedBytes = 0;
	for (const chunk of managed.chunks) {
		if (!(chunk.seq > afterSeq)) continue;
		const byteLength = maxBytes ? Buffer.from(chunk.chunk, "base64").byteLength : 0;
		if (maxBytes && chunks.length > 0 && retainedBytes + byteLength > maxBytes) break;
		chunks.push(chunk);
		retainedBytes += byteLength;
		if (maxBytes && retainedBytes >= maxBytes) break;
	}
	const lastChunk = chunks.at(-1);
	return {
		chunks,
		nextSeq: lastChunk ? lastChunk.seq + 1 : managed.nextSeq,
		exited: managed.exited,
		exitCode: managed.exitCode,
		closed: managed.closed,
		failure: managed.failure
	};
}
async function writeProcess(processes, params) {
	const record = requireObject(params, "process/write params");
	const processId = requireString(record.processId, "processId");
	const managed = processes.get(processId);
	if (!managed) return { status: "unknownProcess" };
	const chunk = Buffer.from(requireString(record.chunk, "chunk"), "base64");
	if (!managed.tty && !managed.pipeStdin || managed.closed || !managed.child) return { status: "stdinClosed" };
	const child = managed.child;
	const write = (managed.inputTail ?? Promise.resolve()).then(async () => {
		await child.prepareCurrent?.();
		child.assertCurrent();
		if (managed.closed || managed.terminationRequested) return { status: "stdinClosed" };
		if ("pty" in child) child.pty.write(chunk);
		else {
			if (!child.process.stdin.writable) return { status: "stdinClosed" };
			child.process.stdin.write(chunk);
		}
		return { status: "accepted" };
	});
	managed.inputTail = write.then(() => {}, () => {});
	return write;
}
async function signalProcess(processes, params) {
	const record = requireObject(params, "process/signal params");
	const processId = requireString(record.processId, "processId");
	if (record.signal !== "interrupt") throw new Error("process/signal only supports interrupt");
	const managed = processes.get(processId);
	if (managed && !managed.exited) {
		await managed.startPromise;
		managed.child?.assertCurrent();
		await managed.child?.interrupt();
	}
	return {};
}
/** Requests process termination and reports whether it was running at call time. */
async function terminateProcess(processes, params) {
	const processId = requireString(requireObject(params, "process/terminate params").processId, "processId");
	const managed = processes.get(processId);
	return managed ? await terminateManagedProcess(managed) : { running: false };
}
async function terminateManagedProcess(managed) {
	const running = !managed.exited;
	managed.terminationRequested = true;
	await managed.startPromise?.catch(() => void 0);
	if (managed.child) await managed.child.terminate();
	else if (running && !managed.closed) emitProcessClosed(managed, null);
	await managed.inputTail;
	return { running };
}
function waitForProcessUpdate(managed, waitMs) {
	return new Promise((resolve) => {
		const timer = setTimeout(done, Math.min(waitMs, 3e4));
		function done() {
			clearTimeout(timer);
			managed.waiters = managed.waiters.filter((waiter) => waiter !== done);
			resolve();
		}
		managed.waiters.push(done);
	});
}
function notifyProcessWaiters(managed) {
	const waiters = managed.waiters;
	managed.waiters = [];
	for (const waiter of waiters) waiter();
}
function readEnv(value) {
	if (!value || typeof value !== "object" || Array.isArray(value)) return {};
	const env = {};
	for (const [key, rawValue] of Object.entries(value)) if (typeof rawValue === "string" && ENV_KEY_RE.test(key)) env[key] = rawValue;
	return env;
}
function readProcessEnv(record) {
	const value = record.envPolicy;
	const policy = value && typeof value === "object" && !Array.isArray(value) ? value : void 0;
	const inheritedEnv = readEnv(policy?.set);
	const includeOnly = filterStringEntries(policy?.includeOnly);
	if (includeOnly.length > 0) {
		const regexes = includeOnly.map(wildcardPatternToRegex);
		for (const key of Object.keys(inheritedEnv)) if (!regexes.some((regex) => regex.test(key))) delete inheritedEnv[key];
	}
	return sanitizeEnvVars({
		...inheritedEnv,
		...readEnv(record.env)
	}).allowed;
}
function wildcardPatternToRegex(pattern) {
	const escaped = pattern.replace(/[.+^${}()|[\]\\]/gu, "\\$&");
	return new RegExp(`^${escaped.replaceAll("*", ".*").replaceAll("?", ".")}$`, "iu");
}
// extensions/codex/src/app-server/sandbox-exec-server/session.ts
/** Owns the JSON-RPC protocol and resources of one sandbox execution connection. */
const CODEX_SANDBOX_EXEC_SERVER_MAX_READ_FILE_BYTES = 536870912;
const CODEX_SANDBOX_EXEC_SERVER_MAX_OPEN_FILE_READS = 128;
const CODEX_SANDBOX_EXEC_SERVER_MAX_BUFFERED_FILE_READ_BYTES = 67108864;
const CODEX_SANDBOX_EXEC_SERVER_MAX_READ_BLOCK_BYTES = 1048576;
const CODEX_SANDBOX_EXEC_SERVER_MAX_FILE_READ_HANDLE_ID_BYTES = 32;
function requireFileReadHandleId(value) {
	const handleId = requireString(value, "handleId");
	if (Buffer.byteLength(handleId, "utf8") > CODEX_SANDBOX_EXEC_SERVER_MAX_FILE_READ_HANDLE_ID_BYTES) throw new JsonRpcProtocolError(-32600, `file read handle ID must not exceed ${CODEX_SANDBOX_EXEC_SERVER_MAX_FILE_READ_HANDLE_ID_BYTES} bytes`);
	return handleId;
}
function decodeFileData(value) {
	if (typeof value !== "string") throw new Error("dataBase64 must be a string.");
	return Buffer.from(value, "base64");
}
async function authorizePhysicalReadPath(fsBridge, policy, filePath, signal) {
	if (!policy || policy.unrestricted || !fsBridge.resolveReadPolicyPath) return {};
	const expectedPolicyPath = await fsBridge.resolveReadPolicyPath({
		filePath,
		signal
	});
	assertResolvedFsSandboxAccess(policy, [{
		path: expectedPolicyPath,
		access: "read"
	}]);
	return { expectedPolicyPath };
}
function assertSandboxFileReadWithinLimit(stat) {
	if (stat.type === "file" && stat.size > CODEX_SANDBOX_EXEC_SERVER_MAX_READ_FILE_BYTES) throw new Error(`file is too large to read through Codex sandbox exec-server: ${stat.size} bytes`);
}
/** Connection-local execution state; closing it never enables session resumption. */
var CodexSandboxExecSession = class {
	constructor(execServer, transport, processAuthority) {
		this.execServer = execServer;
		this.transport = transport;
		this.processAuthority = processAuthority;
		this.processes = /* @__PURE__ */ new Map();
		this.fileReads = /* @__PURE__ */ new Map();
		this.httpRequests = /* @__PURE__ */ new Set();
		this.closeController = new AbortController();
		this.notifications = {
			signal: this.closeController.signal,
			send: (method, params) => {
				if (transport.isOpen()) transport.send({
					jsonrpc: "2.0",
					method,
					params
				});
			}
		};
	}
	async handleRequest(request) {
		const method = request.method;
		if (!method) {
			sendError(this.transport.send, request.id, -32600, "Invalid Request");
			return;
		}
		if (request.id === void 0) {
			if (method !== "initialized") sendError(this.transport.send, -1, -32600, `Unexpected notification: ${method}`);
			return;
		}
		try {
			const result = await this.dispatchRequest(method, request.params);
			sendResult(this.transport.send, request.id, result);
		} catch (error) {
			sendError(this.transport.send, request.id, error instanceof JsonRpcProtocolError ? error.code : -32603, error instanceof Error ? error.message : String(error));
		}
	}
	close() {
		if (!this.cleanup) {
			this.closeController.abort();
			this.closeAllFileReads();
			this.cleanup = Promise.allSettled([...this.httpRequests, ...[...this.processes.keys()].map(async (processId) => terminateProcess(this.processes, { processId }))]).then((results) => {
				const failures = results.flatMap((result) => result.status === "rejected" ? [result.reason] : []);
				if (failures.length > 0) throw new AggregateError(failures, "Codex sandbox execution cleanup failed");
			});
		}
		return this.cleanup;
	}
	async dispatchRequest(method, params) {
		switch (method) {
			case "initialize": return { sessionId: randomUUID() };
			case "environment/info": return {
				shell: {
					name: "sh",
					path: "/bin/sh"
				},
				cwd: pathToFileURL(this.execServer.sandbox.containerWorkdir, { windows: false }).href,
				capabilities: { networkProxyLaunch: false }
			};
			case "environment/status": return { status: "ready" };
			case "process/start": return startProcess(this.execServer, this.processes, this.notifications.send, params, this.processAuthority);
			case "process/read": return await readProcess(this.processes, params);
			case "process/write": return writeProcess(this.processes, params);
			case "process/signal": return await signalProcess(this.processes, params);
			case "process/terminate": return await terminateProcess(this.processes, params);
			case "fs/open": return await this.openFile(params);
			case "fs/readBlock": return this.readFileBlock(params);
			case "fs/close": return this.closeFile(params);
			case "fs/readFile":
			case "fs/getMetadata": return await this.readFileOrMetadata(params, method);
			case "fs/writeFile":
			case "fs/createDirectory":
				await this.writeFileOrDirectory(params, method);
				return {};
			case "fs/readDirectory": return await this.readDirectory(params);
			case "fs/remove":
				await this.removePath(params);
				return {};
			case "fs/copy":
				await this.copyPath(params);
				return {};
			case "http/request": return await httpRequest(this.execServer, this.notifications, params, this.httpRequests);
			default: throw new JsonRpcProtocolError(JSON_RPC_METHOD_NOT_FOUND, `Unsupported OpenClaw sandbox exec-server method: ${method}`);
		}
	}
	/** Opens a policy-checked sandbox file under a bounded, connection-owned handle. */
	async openFile(params) {
		const record = requireObject(params, "fs/open params");
		const handleId = requireFileReadHandleId(record.handleId);
		if (this.fileReads.closed) throw new JsonRpcProtocolError(JSON_RPC_NOT_FOUND, `unknown file read handle \`${handleId}\``);
		if (this.fileReads.has(handleId)) throw new JsonRpcProtocolError(-32600, `file read handle \`${handleId}\` already exists`);
		if (this.fileReads.size >= CODEX_SANDBOX_EXEC_SERVER_MAX_OPEN_FILE_READS) throw new JsonRpcProtocolError(-32600, `at most ${CODEX_SANDBOX_EXEC_SERVER_MAX_OPEN_FILE_READS} file reads may be open per connection`);
		const filePath = resolveExecServerPath(requireString(record.path, "path"), "read path");
		const fsSandboxPolicy = resolveFsSandboxPolicy(this.execServer, record);
		assertResolvedFsSandboxAccess(fsSandboxPolicy, [{
			path: filePath,
			access: "read"
		}]);
		const fsBridge = this.execServer.fsBridge;
		const handle = {
			abortController: new AbortController(),
			closeRequested: false,
			reservedBytes: 0
		};
		this.fileReads.set(handleId, handle);
		const assertCurrent = () => {
			if (this.fileReads.get(handleId) !== handle || handle.closeRequested || this.fileReads.closed) throw new JsonRpcProtocolError(JSON_RPC_NOT_FOUND, `unknown file read handle \`${handleId}\``);
		};
		try {
			const readPolicy = await authorizePhysicalReadPath(fsBridge, fsSandboxPolicy, filePath, handle.abortController.signal);
			const stat = await fsBridge.stat({
				filePath,
				signal: handle.abortController.signal,
				...readPolicy
			});
			assertCurrent();
			if (!stat) throw new JsonRpcProtocolError(JSON_RPC_NOT_FOUND, "file not found");
			if (stat.type !== "file") throw new JsonRpcProtocolError(-32600, "file read handle requires a regular file");
			if (!Number.isSafeInteger(stat.size) || stat.size < 0) throw new JsonRpcProtocolError(-32600, "file size must be a non-negative safe integer");
			if (stat.size > CODEX_SANDBOX_EXEC_SERVER_MAX_BUFFERED_FILE_READ_BYTES - this.bufferedFileReadBytes()) throw new JsonRpcProtocolError(-32600, "sandbox file read exceeds the per-connection buffered file limit");
			handle.reservedBytes = stat.size;
			const data = await fsBridge.readFile({
				filePath,
				maxBytes: handle.reservedBytes,
				signal: handle.abortController.signal,
				...readPolicy
			});
			assertCurrent();
			if (data.byteLength > handle.reservedBytes) throw new JsonRpcProtocolError(-32600, "sandbox file read exceeds the per-connection buffered file limit");
			handle.reservedBytes = data.byteLength;
			handle.data = data;
			return { handleId };
		} catch (error) {
			if (this.fileReads.get(handleId) === handle) this.fileReads.delete(handleId);
			throw error;
		}
	}
	/** Reads a bounded base64 block from a handle belonging to this connection. */
	readFileBlock(params) {
		const record = requireObject(params, "fs/readBlock params");
		const handleId = requireFileReadHandleId(record.handleId);
		const handle = this.fileReads.get(handleId);
		if (!handle?.data) throw new JsonRpcProtocolError(JSON_RPC_NOT_FOUND, `unknown file read handle \`${handleId}\``);
		const offset = requireNumber(record.offset, "offset");
		const length = requireNumber(record.len, "len");
		if (!Number.isSafeInteger(offset) || offset < 0) throw new JsonRpcProtocolError(-32600, "file read offset must be a non-negative safe integer");
		if (!Number.isSafeInteger(length) || length < 1 || length > CODEX_SANDBOX_EXEC_SERVER_MAX_READ_BLOCK_BYTES) throw new JsonRpcProtocolError(-32600, `file read block length must be between 1 and ${CODEX_SANDBOX_EXEC_SERVER_MAX_READ_BLOCK_BYTES}`);
		const chunk = handle.data.subarray(offset, Math.min(offset + length, handle.data.byteLength));
		return {
			chunk: chunk.toString("base64"),
			eof: offset + chunk.byteLength >= handle.data.byteLength
		};
	}
	/** Closes one connection-owned file handle; repeated closes are harmless. */
	closeFile(params) {
		const record = requireObject(params, "fs/close params");
		this.closeFileReadHandle(requireFileReadHandleId(record.handleId));
		return {};
	}
	/** Cancels a disconnected socket without releasing unsettled read reservations. */
	closeAllFileReads() {
		this.fileReads.closed = true;
		for (const handleId of this.fileReads.keys()) this.closeFileReadHandle(handleId);
	}
	closeFileReadHandle(handleId) {
		const handle = this.fileReads.get(handleId);
		if (!handle) return;
		handle.closeRequested = true;
		if (handle.data !== void 0) {
			this.fileReads.delete(handleId);
			return;
		}
		handle.abortController.abort();
	}
	bufferedFileReadBytes() {
		let total = 0;
		for (const handle of this.fileReads.values()) total += handle.reservedBytes;
		return total;
	}
	async readFileOrMetadata(params, method) {
		const record = requireObject(params, `${method} params`);
		const metadataOnly = method === "fs/getMetadata";
		const filePath = resolveExecServerPath(requireString(record.path, "path"), metadataOnly ? "metadata path" : "read path");
		const fsSandboxPolicy = resolveFsSandboxPolicy(this.execServer, record);
		assertResolvedFsSandboxAccess(fsSandboxPolicy, [{
			path: filePath,
			access: "read"
		}]);
		const fsBridge = this.execServer.fsBridge;
		const readPolicy = await authorizePhysicalReadPath(fsBridge, fsSandboxPolicy, filePath);
		const stat = await (metadataOnly ? this.execServer.fsBridge : fsBridge).stat({
			filePath,
			...readPolicy
		});
		if (!stat) throw new JsonRpcProtocolError(JSON_RPC_NOT_FOUND, "file not found");
		if (metadataOnly) return {
			isDirectory: stat.type === "directory",
			isFile: stat.type === "file",
			isSymlink: false,
			size: stat.size,
			createdAtMs: 0,
			modifiedAtMs: stat.mtimeMs ?? 0
		};
		assertSandboxFileReadWithinLimit(stat);
		return { dataBase64: (await fsBridge.readFile({
			filePath,
			maxBytes: CODEX_SANDBOX_EXEC_SERVER_MAX_READ_FILE_BYTES,
			...readPolicy
		})).toString("base64") };
	}
	async writeFileOrDirectory(params, method) {
		const record = requireObject(params, `${method} params`);
		const directory = method === "fs/createDirectory";
		const filePath = resolveExecServerPath(requireString(record.path, "path"), directory ? "create-directory path" : "write path");
		const fsBridge = this.execServer.fsBridge;
		const canonicalDestination = await fsBridge.resolvePinnedMutationTarget?.({
			filePath,
			action: directory ? "mkdir" : "write"
		});
		assertResolvedFsSandboxAccess(resolveFsSandboxPolicy(this.execServer, record), [{
			path: filePath,
			access: "write"
		}, ...canonicalDestination ? [{
			path: canonicalDestination.policyPath,
			access: "write"
		}] : []]);
		if (!directory || record.recursive === false) {
			if ((await fsBridge.stat({ filePath: posix.dirname(filePath) }))?.type !== "directory") throw new JsonRpcProtocolError(JSON_RPC_NOT_FOUND, "parent directory not found");
		}
		if (directory) await fsBridge.mkdirp({
			filePath,
			pinnedPath: canonicalDestination?.pinnedPath
		});
		else await fsBridge.writeFile({
			filePath,
			data: decodeFileData(record.dataBase64),
			mkdir: false,
			pinnedPath: canonicalDestination?.pinnedPath
		});
	}
	async readDirectory(params) {
		const record = requireObject(params, "fs/readDirectory params");
		const filePath = resolveExecServerPath(requireString(record.path, "path"), "read-directory path");
		const fsSandboxPolicy = resolveFsSandboxPolicy(this.execServer, record);
		return { entries: await this.listDirectoryEntries(filePath, fsSandboxPolicy) };
	}
	async listDirectoryEntries(filePath, fsSandboxPolicy) {
		assertResolvedFsSandboxAccess(fsSandboxPolicy, [{
			path: filePath,
			access: "read"
		}]);
		const resolved = this.execServer.fsBridge.resolvePath({ filePath });
		if (!resolved) throw new Error(`Cannot resolve sandbox path: ${filePath}`);
		const result = await this.execServer.backend.runShellCommand({
			script: "find \"$1\" -mindepth 1 -maxdepth 1 -exec sh -c 'for path do name=${path##*/}; if [ -L \"$path\" ]; then kind=o; elif [ -d \"$path\" ]; then kind=d; elif [ -f \"$path\" ]; then kind=f; else kind=o; fi; printf \"%s%s\\000\" \"$kind\" \"$name\"; done' sh {} +",
			args: [resolved.containerPath],
			allowFailure: true
		});
		if (result.code !== 0) {
			const stderr = result.stderr.toString("utf8").trim();
			throw new Error(stderr || `sandbox directory listing failed with code ${result.code}`);
		}
		return result.stdout.toString("utf8").split("\0").filter(Boolean).map((entry) => ({
			fileName: entry.slice(1),
			isDirectory: entry[0] === "d",
			isFile: entry[0] === "f"
		}));
	}
	async removePath(params) {
		const record = requireObject(params, "fs/remove params");
		const filePath = resolveExecServerPath(requireString(record.path, "path"), "remove path");
		const fsSandboxPolicy = resolveFsSandboxPolicy(this.execServer, record);
		const canonicalDestination = await this.execServer.fsBridge.resolvePinnedMutationTarget?.({
			filePath,
			action: "remove"
		});
		assertResolvedFsSandboxAccess(fsSandboxPolicy, [{
			path: filePath,
			access: "write"
		}, ...canonicalDestination ? [{
			path: canonicalDestination.policyPath,
			access: "write"
		}] : []]);
		if (record.recursive !== false) {
			assertNoReadOnlyDescendant(fsSandboxPolicy, filePath, "remove");
			if (canonicalDestination) assertNoReadOnlyDescendant(fsSandboxPolicy, canonicalDestination.policyPath, "remove");
		}
		await this.execServer.fsBridge.remove({
			filePath,
			recursive: record.recursive !== false,
			force: record.force !== false,
			pinnedPath: canonicalDestination?.pinnedPath
		});
	}
	async copyPath(params) {
		const record = requireObject(params, "fs/copy params");
		const sourcePath = resolveExecServerPath(requireString(record.sourcePath ?? record.source, "sourcePath"), "copy source path");
		const destinationPath = resolveExecServerPath(requireString(record.destinationPath ?? record.destination, "destinationPath"), "copy destination path");
		const fsSandboxPolicy = resolveFsSandboxPolicy(this.execServer, record);
		await this.copySandboxPath({
			sourcePath,
			destinationPath,
			recursive: record.recursive === true,
			fsSandboxPolicy
		});
	}
	async copySandboxPath(params) {
		const fsBridge = this.execServer.fsBridge;
		assertResolvedFsSandboxAccess(params.fsSandboxPolicy, [{
			path: params.sourcePath,
			access: "read"
		}, {
			path: params.destinationPath,
			access: "write"
		}]);
		const sourceStat = await fsBridge.stat({ filePath: params.sourcePath });
		if (!sourceStat) throw new JsonRpcProtocolError(JSON_RPC_NOT_FOUND, "file not found");
		const canonicalDestination = await fsBridge.resolvePinnedMutationTarget?.({
			filePath: params.destinationPath,
			action: sourceStat.type === "directory" ? "mkdir" : "copy-destination"
		});
		const canonicalPolicyEntries = canonicalDestination ? [{
			path: canonicalDestination.policyPath,
			access: "write"
		}] : [];
		assertResolvedFsSandboxAccess(params.fsSandboxPolicy, canonicalPolicyEntries);
		if (sourceStat.type === "directory") {
			if (!params.recursive) throw new Error(`Cannot copy directory without recursive=true: ${params.sourcePath}`);
			if (pathContains(normalizeSandboxAbsolutePath((await fsBridge.resolvePinnedMutationTarget?.({
				filePath: params.sourcePath,
				action: "mkdir"
			}))?.policyPath ?? params.sourcePath, "copy source path"), normalizeSandboxAbsolutePath(canonicalDestination?.policyPath ?? params.destinationPath, "copy destination path"))) throw new Error("Cannot recursively copy a directory into itself.");
			await fsBridge.mkdirp({
				filePath: params.destinationPath,
				pinnedPath: canonicalDestination?.pinnedPath
			});
			for (const entry of await this.listDirectoryEntries(params.sourcePath, params.fsSandboxPolicy)) {
				if (!entry.isDirectory && !entry.isFile) throw new Error(`Cannot copy unsupported filesystem entry: ${entry.fileName}`);
				await this.copySandboxPath({
					sourcePath: joinSandboxChildPath(params.sourcePath, entry.fileName),
					destinationPath: joinSandboxChildPath(params.destinationPath, entry.fileName),
					recursive: true,
					fsSandboxPolicy: params.fsSandboxPolicy
				});
			}
			return;
		}
		if (sourceStat.type === "file" && fsBridge.copyFile) {
			await fsBridge.copyFile({
				sourcePath: params.sourcePath,
				destinationPath: params.destinationPath,
				mkdir: true,
				pinnedPath: canonicalDestination?.pinnedPath
			});
			return;
		}
		assertSandboxFileReadWithinLimit(sourceStat);
		const data = await fsBridge.readFile({
			filePath: params.sourcePath,
			maxBytes: CODEX_SANDBOX_EXEC_SERVER_MAX_READ_FILE_BYTES
		});
		await fsBridge.writeFile({
			filePath: params.destinationPath,
			data,
			mkdir: true,
			pinnedPath: canonicalDestination?.pinnedPath
		});
	}
};
// extensions/codex/src/app-server/sandbox-exec-server.ts
/**
* Hosts the local OpenClaw sandbox exec-server that Codex app-server native
* execution can register as an external environment.
*/
const CODEX_SANDBOX_EXEC_SERVER_MAX_INBOUND_MESSAGE_BYTES = 104857600;
const CODEX_NODE_EXEC_SERVER_MAX_MESSAGE_BYTES = 67108864;
const codexNodeExecServerLeases = /* @__PURE__ */ new WeakMap();
async function ensureCodexSandboxExecServerEnvironment(params) {
	if (!params.sandbox?.enabled) return;
	const placementNodeId = readCodexPlacementNodeId(params.sandbox);
	if (!params.sandbox.backend && !placementNodeId) return;
	if (placementNodeId && !params.runtime) throw new Error("Codex node execution requires its active plugin runtime.");
	if (!canExposeLocalExecServerToAppServer(params.appServerStartOptions)) throw new Error("OpenClaw Codex exec-server uses a local loopback URL and cannot be registered with a remote Codex app-server.");
	const { server: execServer, nodeLease } = await acquireOpenClawExecServer({
		...params,
		sandbox: params.sandbox
	});
	const processAuthority = params.requireProcessAuthority && !("node" in execServer) ? getCodexNativeProcessClient(params.client) : void 0;
	if (processAuthority && !("node" in execServer)) {
		const authorities = execServer.processAuthorities ??= /* @__PURE__ */ new Map();
		if (!authorities.has(processAuthority.authPath)) {
			const unsubscribe = params.client.addCloseHandler(() => {
				unsubscribe();
				authorities.delete(processAuthority.authPath);
			});
			authorities.set(processAuthority.authPath, {
				authority: processAuthority,
				unsubscribe
			});
		}
	}
	const environmentId = nodeLease ? `openclaw-node-${nodeLease.id}` : processAuthority ? `${execServer.environmentId}-${processAuthority.id}` : execServer.environmentId;
	try {
		const execServerUrl = nodeLease ? `${execServer.url}?lease=${nodeLease.id}` : processAuthority ? new URL(processAuthority.authPath, execServer.url).href : execServer.url;
		await params.client.request("environment/add", {
			environmentId,
			execServerUrl
		}, {
			timeoutMs: params.timeoutMs,
			signal: params.signal
		});
	} catch (error) {
		if (nodeLease && "node" in execServer) closeCodexNodeExecServerLease(execServer, nodeLease);
		await releaseOpenClawExecServer(execServer);
		throw error;
	}
	const environment = {
		environmentId,
		cwd: params.sandbox.containerWorkdir
	};
	if (nodeLease) codexNodeExecServerLeases.set(environment, nodeLease);
	return environment;
}
async function releaseCodexSandboxExecServerEnvironment(sandbox, environment) {
	if (!sandbox?.enabled) return;
	const server = await sandboxExecServerRegistry.servers.get(sandbox.runtimeId)?.catch(() => void 0);
	if (server) {
		const nodeLease = environment && codexNodeExecServerLeases.get(environment);
		if (nodeLease && "node" in server) {
			codexNodeExecServerLeases.delete(environment);
			closeCodexNodeExecServerLease(server, nodeLease);
		}
		await releaseOpenClawExecServer(server);
	}
}
function canExposeLocalExecServerToAppServer(startOptions) {
	if (!startOptions || startOptions.transport !== "websocket") return true;
	if (typeof startOptions.url !== "string") return false;
	const host = URL.parse(startOptions.url)?.hostname.toLowerCase();
	if (!host) return false;
	const ipHost = host.startsWith("[") && host.endsWith("]") ? host.slice(1, -1) : host;
	return host === "localhost" || ipHost === "::1" || isIP(ipHost) === 4 && ipHost.split(".")[0] === "127";
}
async function acquireOpenClawExecServer(params) {
	const { sandbox, runtime, signal, onExecutionDisconnect } = params;
	const key = sandbox.runtimeId;
	while (true) {
		let promise = sandboxExecServerRegistry.servers.get(key);
		if (!promise) {
			const created = startOpenClawExecServer(sandbox);
			const createdKey = sandbox.runtimeId;
			sandboxExecServerRegistry.servers.set(createdKey, created);
			created.catch(() => {
				if (sandboxExecServerRegistry.servers.get(createdKey) === created) sandboxExecServerRegistry.servers.delete(createdKey);
			});
			promise = created;
		}
		const server = await promise;
		if (!server.closed && sandboxExecServerRegistry.servers.get(key) === promise) {
			server.refCount += 1;
			if (!("node" in server)) return { server };
			if (!runtime || !signal) {
				await releaseOpenClawExecServer(server);
				throw new Error("Codex node execution requires an active runtime and attempt.");
			}
			try {
				const placementIdentity = readCodexPlacementWorkspaceIdentity(sandbox);
				const channel = await runtime.nodes.openDuplex({
					nodeId: server.node.id,
					command: "codex.exec-server.stdio.v1",
					params: {
						cwd: sandbox.containerWorkdir,
						...placementIdentity
					},
					sessionKey: sandbox.sessionKey,
					timeoutMs: 0,
					maxMessageBytes: CODEX_NODE_EXEC_SERVER_MAX_MESSAGE_BYTES,
					maxOutstandingDeliveryBytes: 69206016,
					signal
				});
				if (signal.aborted || server.closed || sandboxExecServerRegistry.servers.get(key) !== promise) {
					channel.close();
					throw new Error("Codex node execution retired before its channel was ready.");
				}
				const nodeLease = {
					id: randomUUID(),
					channel,
					claimed: false,
					closed: false,
					onDisconnected: onExecutionDisconnect
				};
				server.node.leases.set(nodeLease.id, nodeLease);
				channel.closed.then(() => handleClosedCodexNodeExecServerLease(server, nodeLease, { failed: false }), (error) => handleClosedCodexNodeExecServerLease(server, nodeLease, {
					failed: true,
					error
				})).catch((error) => {
					embeddedAgentLog.warn("codex paired-device exec-server lease cleanup failed", { error: error instanceof Error ? error.message : String(error) });
				});
				return {
					server,
					nodeLease
				};
			} catch (error) {
				await releaseOpenClawExecServer(server);
				throw error;
			}
		}
	}
}
async function startOpenClawExecServer(sandbox) {
	const backend = sandbox.backend;
	const fsBridge = sandbox.fsBridge;
	const placementNodeId = readCodexPlacementNodeId(sandbox);
	let connection;
	if (placementNodeId) connection = {
		kind: "node",
		id: placementNodeId
	};
	else {
		if (!backend) throw new Error("OpenClaw sandbox backend is unavailable.");
		if (!fsBridge) throw new Error("Sandbox filesystem bridge is unavailable.");
		connection = {
			kind: "sandbox",
			backend,
			fsBridge
		};
	}
	const server = new websocket.WebSocketServer({
		host: "127.0.0.1",
		port: 0,
		maxPayload: connection.kind === "node" ? CODEX_NODE_EXEC_SERVER_MAX_MESSAGE_BYTES : CODEX_SANDBOX_EXEC_SERVER_MAX_INBOUND_MESSAGE_BYTES
	});
	await once(server, "listening");
	const address = server.address();
	if (!address || typeof address === "string") throw new Error("OpenClaw Codex exec-server did not bind to a TCP port.");
	const environmentId = `openclaw-sandbox-${createHash("sha256").update(sandbox.runtimeId).digest("hex").slice(0, 16)}`;
	const authPath = `/openclaw-${randomUUID()}`;
	const common = {
		authPath,
		closed: false,
		environmentId,
		refCount: 0,
		url: `ws://127.0.0.1:${address.port}${authPath}`,
		sandbox,
		server,
		children: /* @__PURE__ */ new Set(),
		cleanupTasks: /* @__PURE__ */ new Set()
	};
	const execServer = connection.kind === "node" ? {
		...common,
		node: {
			id: connection.id,
			leases: /* @__PURE__ */ new Map()
		}
	} : {
		...common,
		backend: connection.backend,
		fsBridge: connection.fsBridge,
		networkIsolated: (connection.backend.id === "docker" || connection.backend.id === "podman") && sandbox.docker.network.trim().toLowerCase() === "none"
	};
	server.on("connection", (socket, request) => {
		socket.on("error", (error) => {
			embeddedAgentLog.debug("codex sandbox exec-server websocket failed", { error });
		});
		const requestUrl = new URL(request.url ?? "", "ws://127.0.0.1");
		if (requestUrl.pathname !== execServer.authPath && ("node" in execServer || !execServer.processAuthorities?.has(requestUrl.pathname))) {
			socket.close(1008, "unauthorized");
			return;
		}
		if ("node" in execServer) {
			handleNodeConnection(execServer, socket, requestUrl);
			return;
		}
		handleConnection(execServer, socket, execServer.processAuthorities?.get(requestUrl.pathname)?.authority);
	});
	embeddedAgentLog.info("codex sandbox exec-server started", {
		environmentId,
		runtimeId: sandbox.runtimeId,
		backendId: sandbox.backendId
	});
	return execServer;
}
async function releaseOpenClawExecServer(execServer) {
	if (execServer.closed) return;
	execServer.refCount = Math.max(0, execServer.refCount - 1);
	if (execServer.refCount > 0) return;
	const current = await sandboxExecServerRegistry.servers.get(execServer.sandbox.runtimeId)?.catch(() => void 0);
	if (execServer.refCount > 0 || execServer.closed) return;
	if (current === execServer) sandboxExecServerRegistry.servers.delete(execServer.sandbox.runtimeId);
	await sandboxExecServerRegistry.close(execServer);
}
function readCodexPlacementNodeId(sandbox) {
	if (!("placementExecutionMode" in sandbox) || sandbox.placementExecutionMode !== "remote-exec" || !("placementNodeId" in sandbox) || typeof sandbox.placementNodeId !== "string" || !sandbox.placementNodeId) return;
	return sandbox.placementNodeId;
}
function readCodexPlacementWorkspaceIdentity(sandbox) {
	if (!("placementEnvironmentId" in sandbox) || !isWorkspaceIdentityString(sandbox.placementEnvironmentId) || !("placementSessionId" in sandbox) || !isWorkspaceIdentityString(sandbox.placementSessionId) || !("placementOwnerEpoch" in sandbox) || typeof sandbox.placementOwnerEpoch !== "number" || !Number.isSafeInteger(sandbox.placementOwnerEpoch) || sandbox.placementOwnerEpoch < 1 || !sandbox.sessionKey || sandbox.sessionKey.trim() !== sandbox.sessionKey) throw new Error("Codex node execution requires its exact placement workspace identity.");
	return {
		environmentId: sandbox.placementEnvironmentId,
		sessionId: sandbox.placementSessionId,
		ownerEpoch: sandbox.placementOwnerEpoch,
		sessionKey: sandbox.sessionKey
	};
}
function isWorkspaceIdentityString(value) {
	return typeof value === "string" && value.length > 0 && value.trim() === value;
}
function handleNodeConnection(execServer, socket, requestUrl) {
	const leaseId = requestUrl.searchParams.get("lease");
	const lease = leaseId ? execServer.node.leases.get(leaseId) : void 0;
	if (!lease || lease.claimed || lease.closed) {
		socket.close(1008, "execution channel unavailable");
		return;
	}
	lease.claimed = true;
	trackExecServerCleanup(execServer, startCodexNodeExecServerRelay({
		lease,
		socket
	}), "codex paired-device exec-server relay failed");
}
function closeCodexNodeExecServerLease(execServer, lease) {
	execServer.node.leases.delete(lease.id);
	if (!lease.closed) {
		lease.closed = true;
		lease.closeRelay?.();
		lease.channel.close();
	}
}
function handleClosedCodexNodeExecServerLease(execServer, lease, result) {
	if (lease.closed) return;
	if (lease.onChannelClosed) {
		lease.onChannelClosed(result);
		return;
	}
	try {
		lease.onDisconnected?.(createCodexNodeExecServerDisconnectError(result.failed ? "execution node failed" : "execution node disconnected", result.error));
	} finally {
		closeCodexNodeExecServerLease(execServer, lease);
	}
}
function handleConnection(execServer, socket, processAuthority) {
	const session = new CodexSandboxExecSession(execServer, {
		isOpen: () => socket.readyState === socket.OPEN,
		send: (message) => socket.send(JSON.stringify(message))
	}, processAuthority);
	socket.on("message", (data) => {
		handleMessage(session, data).catch((error) => {
			embeddedAgentLog.warn("codex sandbox exec-server message failed", { error });
		});
	});
	socket.on("close", () => {
		trackExecServerCleanup(execServer, session.close(), "codex sandbox exec-server socket cleanup failed");
	});
}
function trackExecServerCleanup(execServer, cleanup, failureMessage) {
	execServer.cleanupTasks.add(cleanup);
	cleanup.then(() => execServer.cleanupTasks.delete(cleanup), (error) => {
		execServer.cleanupTasks.delete(cleanup);
		embeddedAgentLog.warn(failureMessage, { error: error instanceof Error ? error.message : String(error) });
	});
}
async function handleMessage(session, data) {
	await session.handleRequest(parseRequest(codexWebSocketDataToBuffer(data).toString("utf8")));
}
// extensions/codex/src/app-server/turn-params.ts
const CODEX_CURRENT_SENDER_FIELD_MAX_CHARS = 256;
function readCodexCurrentSender(params) {
	const metadata = asOptionalRecord(asOptionalRecord(params.userTurnTranscriptRecorder?.message)?.["__openclaw"]);
	const fields = [
		"senderId",
		"senderName",
		"senderUsername"
	];
	const recorded = fields.map((key) => normalizeOptionalString(metadata?.[key]));
	const [id, name, username] = recorded.some(Boolean) ? recorded : fields.map((key) => normalizeOptionalString(params[key]));
	if (!id && !name && !username) return;
	const bound = (value) => truncateUtf16Safe$1(value, CODEX_CURRENT_SENDER_FIELD_MAX_CHARS);
	return {
		...id ? { id: bound(id) } : {},
		...name ? { name: bound(name) } : {},
		...username ? { username: bound(username) } : {}
	};
}
function buildCodexHistoryProvenancePrefix(params) {
	const sender = readCodexCurrentSender(params);
	return sender?.id ? neutralizeCodexExplicitMentionSigils(`[OpenClaw conversation info: sender=${JSON.stringify(sender)}]\n`) : void 0;
}
async function buildTurnStartParams(params, options) {
	const modelSelection = options.preserveNativeTurnSettings ? void 0 : await resolveCodexAppServerRequestModelSelection({
		homeScope: options.appServer.start.homeScope,
		model: options.model ?? params.modelId,
		modelProvider: options.modelProvider,
		authProfileId: params.authProfileId,
		authProfileStore: params.authProfileStore,
		agentDir: params.agentDir,
		config: params.config
	});
	const collaborationMode = modelSelection ? buildTurnCollaborationMode(params, { model: modelSelection.model }) : void 0;
	if (collaborationMode && options.parentLocalEgress) collaborationMode.settings.developer_instructions = null;
	const useThreadPermissionProfile = options.appServer.networkProxy && !options.sandboxPolicy;
	const currentSender = params.trigger === "user" ? readCodexCurrentSender(params) : void 0;
	const additionalContext = {
		...buildCodexTemporalAdditionalContext(params, { sessionStatusAvailable: options.sessionStatusAvailable === true }),
		openclaw_active_computer: {
			kind: "application",
			value: params.hostCapabilities.activeComputerContext?.() ?? "Current active computer: active_node=unknown (host presence unavailable)"
		},
		openclaw_source_delivery: {
			kind: "application",
			value: ["Current source-delivery policy for this turn (replaces earlier source-delivery guidance):", buildHarnessVisibleReplyGuidance({
				sourceReplyDeliveryMode: params.sourceReplyDeliveryMode,
				messageToolAvailable: options.messageToolAvailable === true,
				currentConversation: {
					agentSessionKey: params.sessionKey,
					currentChannelProvider: params.messageChannel ?? params.messageProvider,
					currentChannelId: params.currentChannelId,
					currentMessagingTarget: params.currentMessagingTarget
				},
				requireExplicitMessageTarget: options.requireExplicitMessageTarget,
				messageToolFinalByDefault: params.messageToolFinalByDefault
			})].join("\n")
		}
	};
	if (currentSender) additionalContext.openclaw_current_sender = {
		kind: "untrusted",
		value: JSON.stringify({ sender: currentSender })
	};
	if (params.permissionChange?.notice) additionalContext.openclaw_permission_change = {
		kind: "application",
		value: params.permissionChange.notice
	};
	const cyberAccessProgram = resolveCodexCyberAccessProgram(params);
	return {
		threadId: options.threadId,
		...cyberAccessProgram !== void 0 ? { cyberAccessProgram } : {},
		...params.trigger ? { turnTrigger: params.trigger } : {},
		input: [...buildCodexUserInput(options.promptText ?? params.prompt, params.images, options.contextImageGroups, options.historyProvenancePrefix ?? (params.trigger === "user" ? buildCodexHistoryProvenancePrefix(params) : void 0)), ...options.explicitSkillInputs ?? []],
		additionalContext,
		cwd: options.cwd,
		...options.appServer.sessionRoot ? { runtimeWorkspaceRoots: [options.appServer.sessionRoot] } : {},
		approvalPolicy: options.appServer.approvalPolicy,
		approvalsReviewer: options.appServer.approvalsReviewer,
		...useThreadPermissionProfile ? {} : { sandboxPolicy: options.sandboxPolicy ?? codexSandboxPolicyForTurn(options.appServer.sandbox, options.appServer.sessionRoot ?? options.cwd, options.appServer.start?.args) },
		...modelSelection ? {
			model: modelSelection.model,
			personality: CODEX_NATIVE_PERSONALITY_NONE
		} : {},
		...options.appServer.serviceTier !== void 0 ? { serviceTier: options.appServer.serviceTier } : options.clearInheritedServiceTier ? { serviceTier: null } : {},
		...collaborationMode ? {
			effort: collaborationMode.settings.reasoning_effort,
			collaborationMode
		} : {},
		...params.requireWorkspaceOnly === true ? { environments: [] } : options.environmentSelection ? { environments: options.environmentSelection } : {}
	};
}
function buildCodexTemporalAdditionalContext(params, options) {
	return { openclaw_temporal_context: {
		kind: "application",
		value: buildTemporalContextText({
			configuredTimezone: params.config?.agents?.defaults?.userTimezone,
			sessionStatusAvailable: options.sessionStatusAvailable
		})
	} };
}
function buildTurnCollaborationMode(params, options = {}) {
	const model = options.model ?? params.modelId;
	return {
		mode: "default",
		settings: {
			model,
			reasoning_effort: resolveCodexAppServerReasoningEffort({
				thinkLevel: params.thinkLevel,
				modelId: model,
				supportedReasoningEfforts: readCodexSupportedReasoningEfforts(params.model?.compat)
			}),
			developer_instructions: params.trigger === "cron" ? CRON_COLLABORATION_INSTRUCTIONS : null
		}
	};
}
function buildCodexParentLocalInstructions(params, options = {}) {
	const contextInstructions = joinPresentSections(options.personaInstructions, options.skillsInstructions, options.memoryInstructions);
	if (params.trigger === "cron") return joinPresentSections(CRON_COLLABORATION_INSTRUCTIONS, contextInstructions);
	return contextInstructions || null;
}
const CRON_COLLABORATION_INSTRUCTIONS = [
	"This is an OpenClaw cron automation turn. Apply these instructions only to this scheduled job; ordinary chat turns should stay in Codex Default mode.",
	"Execute the cron payload directly. If it asks you to run an exact command, run that command before doing any investigation, planning, memory review, or workspace bootstrap.",
	"Use context already provided by the runtime, but do not spend time loading or re-reading workspace bootstrap, memory, or project-doc files before executing the cron payload. Inspect those files only if the payload asks for them or the command fails and they are needed to diagnose it.",
	"Keep output concise and automation-oriented. Prefer the final command result or a short failure summary over status narration."
].join("\n\n");
// extensions/codex/src/app-server/native-pre-tool-use-failures.ts
/** Holds failures until a projector or terminal diagnostic owns their delivery. */
function createCodexNativePreToolUseFailureBuffer(params) {
	const pending = [];
	let fallback;
	const emit = (failure) => emitCodexNativePreToolUseFailureDiagnostic({
		...params,
		failure,
		...fallback ? { terminalReason: fallback.terminalReason ?? failure.disposition } : {}
	});
	const flush = () => {
		for (const failure of pending.splice(0)) emit(failure);
	};
	return {
		pending,
		get active() {
			return fallback !== void 0;
		},
		record(failure) {
			if (fallback) emit(failure);
			else pending.push(failure);
		},
		activateFallback(wasAborted) {
			fallback ??= { terminalReason: wasAborted ? resolveCodexToolAbortTerminalReason(params.signal) : void 0 };
			flush();
		},
		flush
	};
}
// extensions/codex/src/app-server/native-command-approval.ts
const PERSISTENT_APPROVAL_TARGET_MAX_LENGTH = 256;
function resolveCommandApproval(requestParams, outcome) {
	if (outcome === "cancelled") return {
		scope: "cancelled",
		decision: "cancel"
	};
	if (outcome === "denied" || outcome === "unavailable") return {
		scope: "denied",
		decision: "decline"
	};
	const capabilities = commandApprovalCapabilities(requestParams);
	if (outcome === "approved-session" && capabilities.repeated) return capabilities.repeated;
	return capabilities.once ? {
		scope: "once",
		decision: "accept"
	} : {
		scope: "denied",
		decision: "decline"
	};
}
function commandApprovalAllowedDecisions(requestParams, requiresOneShot) {
	if (!Array.isArray(requestParams?.availableDecisions)) return;
	const capabilities = commandApprovalCapabilities(requestParams);
	const decisions = [];
	if (capabilities.once) decisions.push("allow-once");
	if (!requiresOneShot && capabilities.repeated) decisions.push("allow-always");
	decisions.push("deny");
	return decisions;
}
function commandApprovalCapabilities(requestParams) {
	const available = requestParams?.availableDecisions;
	if (!Array.isArray(available)) return {
		once: true,
		repeated: {
			scope: "session",
			decision: "acceptForSession"
		}
	};
	return {
		once: available.includes("accept"),
		repeated: available.includes("acceptForSession") ? {
			scope: "session",
			decision: "acceptForSession"
		} : findAvailableCommandPersistentApproval(available)
	};
}
function findAvailableCommandPersistentApproval(available) {
	for (const decision of available) {
		if (!isJsonObject(decision)) continue;
		const exec = decision.acceptWithExecpolicyAmendment;
		const network = decision.applyNetworkPolicyAmendment;
		const prefix = isJsonObject(exec) ? exec.execpolicy_amendment : void 0;
		const amendment = isJsonObject(network) ? network.network_policy_amendment : void 0;
		let target;
		if (isStringArray(prefix) && prefix.length > 0) target = `Command prefix: ${JSON.stringify(prefix)}`;
		else if (isJsonObject(amendment) && amendment.action === "allow" && typeof amendment.host === "string" && amendment.host.length > 0) target = `Network host: ${JSON.stringify(amendment.host)}`;
		else continue;
		if (target.length > PERSISTENT_APPROVAL_TARGET_MAX_LENGTH || sanitizeCodexApprovalVisibleText(target) !== target) continue;
		return {
			scope: "persistent",
			decision,
			description: `Allow Always requests a persistent allow rule for future sessions.\n${target}`
		};
	}
}
// extensions/codex/src/app-server/approval-bridge.ts
const PERMISSION_DESCRIPTION_MAX_LENGTH = 700;
const PERMISSION_SAMPLE_LIMIT = 2;
const PERMISSION_VALUE_MAX_LENGTH = 48;
const COMMAND_PREVIEW_WITH_DETAILS_MAX_LENGTH = 80;
const APPROVAL_PREVIEW_SCAN_MAX_LENGTH = 4096;
const APPROVAL_PREVIEW_OMITTED = "[preview truncated or unsafe content omitted]";
const CONCRETE_TOOL_AUTO_APPROVAL_METHODS = /* @__PURE__ */ new Set(["item/commandExecution/requestApproval", "item/fileChange/requestApproval"]);
async function handleCodexAppServerApprovalRequest(params) {
	const requestParams = isJsonObject(params.requestParams) ? params.requestParams : void 0;
	if (readStringField(requestParams, "threadId") !== params.threadId || readStringField(requestParams, "turnId") !== params.turnId) return;
	const context = buildApprovalContext({
		method: params.method,
		requestParams
	});
	const emitEvent = (data) => {
		params.paramsForRun.onAgentEvent?.({
			stream: "approval",
			data: {
				kind: context.kind,
				title: context.title,
				...context.eventDetails,
				...data
			}
		});
	};
	const finishApproval = (outcome, { message, ...details }) => {
		emitEvent({
			phase: "resolved",
			...details,
			...params.method === "item/permissions/requestApproval" ? { scope: outcome === "approved-session" ? "session" : "turn" } : {},
			message
		});
		return buildApprovalResponse(params.method, requestParams, outcome);
	};
	if (params.signal?.aborted) {
		if (params.signal.reason instanceof CodexServerRequestResolvedError) return;
		recordNativeToolFailureDisposition(params, context, "cancelled");
		return buildApprovalResponse(params.method, requestParams, "cancelled");
	}
	let revalidateMutableFileApproval;
	let mutableFileApprovalRequiresOneShot = false;
	let approvalId;
	const resolvePolicyApproval = async (outcome, message = approvalResolutionMessage(outcome), resolvedApprovalId) => {
		let resolvedOutcome = outcome;
		let resolvedMessage = message;
		if (outcome !== "denied" && revalidateMutableFileApproval) {
			const binding = await revalidateMutableFileApproval();
			if (!binding.ok) {
				resolvedOutcome = "denied";
				resolvedMessage = binding.message;
			}
		}
		if (resolvedOutcome === "approved-session" && mutableFileApprovalRequiresOneShot) {
			resolvedOutcome = "approved-once";
			resolvedMessage = "Codex app-server approval granted for this byte-bound command only.";
		}
		if (params.method === "item/commandExecution/requestApproval" && resolvedOutcome !== "denied") {
			const resolution = resolveCommandApproval(requestParams, resolvedOutcome);
			if (resolution.scope === "denied") {
				resolvedOutcome = "denied";
				resolvedMessage = "Codex app-server request does not offer the approved scope.";
			} else if (resolvedOutcome === "approved-session" && resolution.scope === "once") {
				resolvedOutcome = "approved-once";
				resolvedMessage = approvalResolutionMessage(resolvedOutcome);
			} else if (resolution.scope === "persistent") resolvedMessage = "Codex app-server approval granted; persistent policy amendment requested for future sessions.";
		}
		params.signal?.throwIfAborted();
		if (resolvedOutcome !== "denied") params.paramsForRun.hostCapabilities.assertActive();
		return finishApproval(resolvedOutcome, {
			status: resolvedOutcome === "denied" ? "denied" : "approved",
			...resolvedApprovalId ? {
				approvalId: resolvedApprovalId,
				approvalSlug: resolvedApprovalId
			} : {},
			message: resolvedMessage
		});
	};
	try {
		if (params.method === "item/commandExecution/requestApproval" && !readNetworkApprovalContext(requestParams)) {
			const command = readPolicyCommand(requestParams);
			const cwd = readStringField(requestParams, "cwd") ?? params.paramsForRun.workspaceDir;
			const prepareMutableFileApproval = params.paramsForRun.hostCapabilities.prepareMutableFileApproval;
			if (!prepareMutableFileApproval) return await resolvePolicyApproval("denied", "SYSTEM_RUN_DENIED: mutable file approval binding is unavailable");
			const prepared = await prepareMutableFileApproval({
				command: command ?? "",
				cwd
			});
			if (!prepared.ok) {
				params.signal?.throwIfAborted();
				embeddedAgentLog.warn("codex app-server command approval could not bind the command", {
					itemId: context.itemId,
					reason: prepared.message
				});
				recordNativeToolFailureDisposition(params, context, "failed");
				return finishApproval("denied", {
					status: "unavailable",
					message: `Approval could not bind this command, so no approval was requested (${prepared.message}). Retry with a simpler command (for example, without shell operators) or ask an operator.`
				});
			}
			mutableFileApprovalRequiresOneShot = prepared.requiresOneShot;
			revalidateMutableFileApproval = prepared.revalidate;
		}
		const policyOutcome = await runOpenClawToolPolicyForApprovalRequest({
			method: params.method,
			requestParams,
			paramsForRun: params.paramsForRun,
			context,
			nativeHookRelay: params.nativeHookRelay,
			autoApprove: params.autoApprove,
			signal: params.signal
		});
		params.signal?.throwIfAborted();
		if (policyOutcome?.outcome === "denied") {
			recordNativeToolFailureDisposition(params, context, policyOutcome.failureDisposition);
			return await resolvePolicyApproval("denied", policyOutcome.reason);
		}
		if (policyOutcome?.outcome === "approved-once") return await resolvePolicyApproval(policyOutcome.outcome);
		if (CONCRETE_TOOL_AUTO_APPROVAL_METHODS.has(params.method) && !readNetworkApprovalContext(requestParams) && params.autoApprove === true) return await resolvePolicyApproval("approved-once", "Codex app-server approval auto-approved by runtime policy.");
		const allowedDecisions = nativeApprovalAllowedDecisions({
			method: params.method,
			requestParams,
			requiresOneShot: mutableFileApprovalRequiresOneShot
		});
		const repeatedApproval = params.method === "item/commandExecution/requestApproval" && allowedDecisions?.includes("allow-always") ? commandApprovalCapabilities(requestParams).repeated : void 0;
		const requestResult = await requestPluginApproval({
			hostCapabilities: params.paramsForRun.hostCapabilities,
			signal: params.signal,
			title: context.title,
			description: repeatedApproval?.scope === "persistent" ? `${repeatedApproval.description}\n${context.description}` : context.description,
			severity: context.severity,
			toolName: context.toolName,
			toolCallId: context.approvalId,
			allowedDecisions
		});
		approvalId = requestResult?.id;
		params.signal?.throwIfAborted();
		if (!approvalId) {
			recordNativeToolFailureDisposition(params, context, "failed");
			return finishApproval("denied", {
				status: "unavailable",
				message: "Codex app-server approval route unavailable."
			});
		}
		emitEvent({
			phase: "requested",
			status: "pending",
			approvalId,
			approvalSlug: approvalId,
			message: "Codex app-server approval requested."
		});
		const approvalResult = requestResult?.decision === null ? void 0 : await waitForPluginApprovalDecision({
			approvalId,
			signal: params.signal,
			hostCapabilities: params.paramsForRun.hostCapabilities
		});
		params.signal?.throwIfAborted();
		const approvalTimedOut = approvalResult?.terminalReason === "timeout";
		const outcome = mapExecDecisionToOutcome(approvalResult?.decision);
		if (approvalTimedOut) recordNativeToolFailureDisposition(params, context, "timed_out", context.approvalKind);
		else if (outcome === "unavailable") recordNativeToolFailureDisposition(params, context, "failed");
		if (outcome === "approved-once" || outcome === "approved-session") return await resolvePolicyApproval(outcome, approvalResolutionMessage(outcome), approvalId);
		return finishApproval(outcome, {
			status: outcome,
			approvalId,
			approvalSlug: approvalId,
			message: approvalTimedOut ? codexApprovalTimeoutText(context.approvalKind) : approvalResolutionMessage(outcome)
		});
	} catch (error) {
		if (params.signal?.reason instanceof CodexServerRequestResolvedError) return;
		const cancelled = params.signal?.aborted === true;
		recordNativeToolFailureDisposition(params, context, cancelled && params.signal ? resolveCodexToolAbortTerminalReason(params.signal) : "failed");
		return finishApproval(cancelled ? "cancelled" : "denied", {
			status: cancelled ? "failed" : "unavailable",
			...approvalId ? {
				approvalId,
				approvalSlug: approvalId
			} : {},
			message: cancelled ? "Codex app-server approval cancelled because the run stopped." : `Codex app-server approval route failed: ${formatCodexDisplayText(coerceErrorMessage(error))}`
		});
	}
}
function recordNativeToolFailureDisposition(params, context, disposition, approvalKind) {
	if (!context.itemId || !disposition) return;
	try {
		const resolvedDisposition = params.signal?.aborted ? resolveCodexToolAbortTerminalReason(params.signal) : disposition;
		params.onNativeToolFailureDisposition?.(context.itemId, resolvedDisposition, ...resolvedDisposition === "timed_out" && approvalKind ? [approvalKind] : []);
	} catch {}
}
function buildApprovalResponse(method, requestParams, outcome) {
	if (method === "item/commandExecution/requestApproval") return { decision: resolveCommandApproval(requestParams, outcome).decision };
	if (method === "item/fileChange/requestApproval") return { decision: {
		cancelled: "cancel",
		denied: "decline",
		unavailable: "decline",
		"approved-session": "acceptForSession",
		"approved-once": "accept"
	}[outcome] };
	if (method === "item/permissions/requestApproval") return {
		permissions: outcome === "approved-session" || outcome === "approved-once" ? requestedPermissions(requestParams) : {},
		scope: outcome === "approved-session" ? "session" : "turn"
	};
	return {
		decision: "decline",
		reason: "OpenClaw codex app-server bridge does not grant native approvals yet."
	};
}
function buildApprovalContext(params) {
	const itemId = readStringField(params.requestParams, "itemId") ?? readStringField(params.requestParams, "callId") ?? readStringField(params.requestParams, "approvalId");
	const approvalId = readStringField(params.requestParams, "approvalId") ?? itemId;
	const commandDetailLines = params.method === "item/commandExecution/requestApproval" ? describeCommandApprovalDetails(params.requestParams) : [];
	const commandPreview = sanitizeApprovalPreview(readJoinedPreview(readCommandActions(params.requestParams), " && ") ?? readCommandPreview(params.requestParams), commandDetailLines.length > 0 ? COMMAND_PREVIEW_WITH_DETAILS_MAX_LENGTH : 180);
	const reasonPreview = sanitizeApprovalPreview(readStringPreview(params.requestParams, "reason"), 180);
	const command = commandPreview.text;
	const reason = reasonPreview.text;
	const networkApproval = params.method === "item/commandExecution/requestApproval" ? readNetworkApprovalContext(params.requestParams) : void 0;
	const approvalKind = params.method.includes("commandExecution") ? "command" : params.method.includes("fileChange") ? "file-change" : params.method.includes("permissions") ? "permissions" : "other";
	const kind = approvalKind === "command" ? "exec" : approvalKind === "other" ? "unknown" : "plugin";
	const permissionLines = params.method === "item/permissions/requestApproval" ? describePermissionProfile(requestedPermissions(params.requestParams), "Permissions") : [];
	const approvalType = networkApproval ? "network" : kind === "exec" ? "command" : params.method === "item/permissions/requestApproval" ? "permission" : kind === "plugin" ? "file" : void 0;
	const title = `Codex app-server ${approvalType ? `${approvalType} ` : ""}approval`;
	const subject = (networkApproval ? `Network: ${sanitizeCodexApprovalVisibleText(networkApproval.protocol)}://${sanitizePermissionHostValue(networkApproval.host)}` : void 0) ?? permissionLines[0] ?? (command ? `Command: ${formatApprovalPreviewSubject(command, commandPreview.omitted)}` : commandPreview.omitted ? `Command: ${APPROVAL_PREVIEW_OMITTED}` : reason ? `Reason: ${formatApprovalPreviewSubject(reason, reasonPreview.omitted)}` : reasonPreview.omitted ? `Reason: ${APPROVAL_PREVIEW_OMITTED}` : `Request method: ${params.method}`);
	return {
		approvalKind,
		kind,
		title,
		description: permissionLines.length > 0 ? joinDescriptionLinesWithinLimit(permissionLines, PERMISSION_DESCRIPTION_MAX_LENGTH) : [subject, ...commandDetailLines].join("\n"),
		severity: kind === "exec" ? "warning" : "info",
		toolName: `codex_${approvalType ?? "file"}_approval`,
		itemId,
		approvalId,
		eventDetails: {
			...itemId ? { itemId } : {},
			...command ? { command } : {},
			...commandPreview.omitted ? { commandPreviewOmitted: true } : {},
			...reason ? { reason } : {},
			...reasonPreview.omitted ? { reasonPreviewOmitted: true } : {}
		}
	};
}
async function runOpenClawToolPolicyForApprovalRequest(params) {
	const policyRequest = buildOpenClawToolPolicyRequest(params.method, params.requestParams);
	if (!policyRequest) return;
	const cwd = readStringField(params.requestParams, "cwd") ?? params.paramsForRun.workspaceDir;
	const assertActive = params.paramsForRun.hostCapabilities.assertActive;
	const nativeRelayOutcome = await runNativeRelayPolicy(policyRequest.params);
	if (nativeRelayOutcome) return nativeRelayOutcome;
	const outcome = await params.paramsForRun.hostCapabilities.runBeforeToolCall({
		toolName: policyRequest.toolName,
		params: policyRequest.params,
		...cwd ? { nativeOperation: { cwd } } : {},
		...params.context.approvalId ? { toolCallId: params.context.approvalId } : {},
		signal: params.signal
	});
	if (outcome.blocked) return {
		outcome: "denied",
		reason: outcome.reason,
		...outcome.kind === "failure" && outcome.disposition !== "blocked" ? { failureDisposition: outcome.disposition } : {}
	};
	if (!isDeepStrictEqual(policyRequest.params, outcome.params, { skipPrototype: true })) return {
		outcome: "denied",
		reason: "OpenClaw tool policy rewrote Codex app-server approval params; refusing original request."
	};
	if (outcome.approvalResolution) return { outcome: "approved-once" };
	return { outcome: "allowed" };
	async function runNativeRelayPolicy(toolParams) {
		const nativeHookRelay = params.nativeHookRelay;
		if (params.method !== "item/commandExecution/requestApproval" || !nativeHookRelay?.allowedEvents.includes("pre_tool_use")) return;
		const command = readStringField(toolParams, "command");
		if (!command) return;
		const turnId = readStringField(params.requestParams, "turnId");
		const payload = {
			hook_event_name: "PreToolUse",
			session_id: readStringField(params.requestParams, "threadId") ?? "",
			openclaw_approval_mode: "report",
			tool_name: "exec_command",
			...params.context.approvalId ? { tool_use_id: params.context.approvalId } : {},
			...cwd ? { cwd } : {},
			...turnId ? { turn_id: turnId } : {},
			tool_input: {
				...toolParams,
				command,
				cmd: command
			}
		};
		const resolveDeferredApproval = async () => {
			const approvalOutcome = await resolveNativeHookRelayDeferredToolApproval({
				relayId: nativeHookRelay.relayId,
				toolUseId: params.context.approvalId,
				signal: params.signal
			});
			assertActive();
			if (approvalOutcome?.outcome === "denied") return {
				outcome: "denied",
				reason: approvalOutcome.reason,
				...approvalOutcome.failureDisposition ? { failureDisposition: approvalOutcome.failureDisposition } : {}
			};
			return approvalOutcome?.outcome === "approved-once" ? { outcome: approvalOutcome.outcome } : { outcome: "allowed" };
		};
		if (hasNativeHookRelayInvocation({
			relayId: nativeHookRelay.relayId,
			event: "pre_tool_use",
			toolUseId: params.context.approvalId
		})) return resolveDeferredApproval();
		try {
			const denial = readNativeRelayPreToolUseDenial(await invokeNativeHookRelay({
				provider: "codex",
				relayId: nativeHookRelay.relayId,
				generation: nativeHookRelay.generation,
				event: "pre_tool_use",
				rawPayload: payload,
				requireGeneration: true
			}));
			if (denial) return denial;
			return await resolveDeferredApproval();
		} catch (error) {
			if (params.autoApprove === true && !hasNativeHookRelayInvocation({
				relayId: nativeHookRelay.relayId,
				event: "pre_tool_use",
				toolUseId: params.context.approvalId
			})) return;
			return {
				outcome: "denied",
				reason: `OpenClaw native hook relay unavailable for Codex app-server approval: ${formatCodexDisplayText(coerceErrorMessage(error))}`,
				failureDisposition: "failed"
			};
		}
	}
}
function readNativeRelayPreToolUseDenial(response) {
	if (!response || response.exitCode !== 0) return {
		outcome: "denied",
		reason: sanitizeRelayDecisionReason(response?.stderr) || sanitizeRelayDecisionReason(response?.stdout) || "OpenClaw native hook relay failed for Codex app-server approval.",
		failureDisposition: response?.failureDisposition ?? "failed"
	};
	const stdout = response.stdout?.trim();
	if (!stdout) return;
	const parsed = safeParseJson(stdout);
	const output = isJsonObject(parsed) && isJsonObject(parsed.hookSpecificOutput) ? parsed.hookSpecificOutput : void 0;
	if (output?.permissionDecision === "deny") return {
		outcome: "denied",
		reason: readStringField(output, "permissionDecisionReason") || "OpenClaw native hook policy denied Codex app-server approval.",
		...response.failureDisposition ? { failureDisposition: response.failureDisposition } : {}
	};
	return {
		outcome: "denied",
		reason: output ? "OpenClaw native hook relay returned a non-deny Codex app-server approval decision." : "OpenClaw native hook relay returned an unreadable Codex app-server approval result.",
		failureDisposition: "failed"
	};
}
function sanitizeRelayDecisionReason(value) {
	return sanitizeApprovalPreview(value ? {
		value,
		clipped: false
	} : void 0, 240).text;
}
function buildOpenClawToolPolicyRequest(method, requestParams) {
	if (method === "item/commandExecution/requestApproval") {
		if (readNetworkApprovalContext(requestParams)) return {
			toolName: "codex_network_approval",
			params: { approval: requestParams ?? {} }
		};
		const command = readPolicyCommand(requestParams);
		return {
			toolName: "exec",
			params: {
				...command ? { command } : {},
				...readStringField(requestParams, "cwd") ? { cwd: readStringField(requestParams, "cwd") } : {},
				approval: requestParams ?? {}
			}
		};
	}
	if (method === "item/fileChange/requestApproval") return {
		toolName: "apply_patch",
		params: requestParams ?? {}
	};
	if (method === "item/permissions/requestApproval") return {
		toolName: "codex_permission_approval",
		params: requestParams ?? {}
	};
}
function nativeApprovalAllowedDecisions(params) {
	if (params.method === "item/fileChange/requestApproval") return [
		"allow-once",
		"allow-always",
		"deny"
	];
	return params.method === "item/commandExecution/requestApproval" ? commandApprovalAllowedDecisions(params.requestParams, params.requiresOneShot) : void 0;
}
function requestedPermissions(requestParams) {
	const permissions = isJsonObject(requestParams?.permissions) ? requestParams.permissions : {};
	return Object.fromEntries(["network", "fileSystem"].flatMap((key) => isJsonObject(permissions[key]) ? [[key, permissions[key]]] : []));
}
function describeCommandApprovalDetails(requestParams) {
	const additionalPermissions = isJsonObject(requestParams?.additionalPermissions) ? requestParams.additionalPermissions : void 0;
	return [
		...additionalPermissions ? describePermissionProfile(additionalPermissions, "Additional permissions") : [],
		summarizeExecPolicyAmendment(requestParams?.proposedExecpolicyAmendment),
		summarizePermissionTargets(requestParams?.proposedNetworkPolicyAmendments, { kind: "network" })
	].filter((line) => Boolean(line));
}
function describePermissionProfile(permissions, label) {
	const lines = [];
	const risks = /* @__PURE__ */ new Set();
	const kinds = ["network", "fileSystem"].filter((kind) => isJsonObject(permissions[kind]));
	if (kinds.length > 0) lines.push(`${label}: ${kinds.join(", ")}`);
	let networkSummary;
	if (isJsonObject(permissions.network)) {
		const summaries = [summarizeNetworkEnabledPermission(permissions.network, risks), summarizePermissionArray(permissions.network.allowHosts, "allowHosts", risks, {
			sanitize: sanitizePermissionHostValue,
			risksFor: permissionHostRisks
		})].filter((summary) => Boolean(summary));
		networkSummary = summaries.length > 0 ? summaries.join("; ") : void 0;
	}
	let fileSystemSummary;
	const fileSystem = permissions.fileSystem;
	if (isJsonObject(fileSystem)) {
		const summaries = [...[
			"read",
			"write",
			"roots",
			"readPaths",
			"writePaths"
		].map((key) => summarizePermissionArray(fileSystem[key], key, risks, {
			sanitize: sanitizePermissionPathValue,
			risksFor: permissionPathRisks
		})), summarizePermissionTargets(fileSystem.entries, {
			kind: "file-system",
			risks
		})].filter((summary) => Boolean(summary));
		fileSystemSummary = summaries.length > 0 ? summaries.join("; ") : void 0;
	}
	if (risks.size > 0) lines.push(`High-risk targets: ${[...risks].join(", ")}`);
	if (networkSummary) lines.push(`Network ${networkSummary}`);
	if (fileSystemSummary) lines.push(`File system ${fileSystemSummary}`);
	return lines;
}
function summarizeNetworkEnabledPermission(permission, risks) {
	const enabled = permission.enabled;
	if (typeof enabled !== "boolean") return;
	if (enabled) risks.add("network access");
	return `enabled: ${enabled}`;
}
function summarizePermissionTargets(entries, format) {
	if (!Array.isArray(entries)) return;
	const fileSystem = format.kind === "file-system";
	const sanitizeTarget = fileSystem ? sanitizePermissionPathValue : sanitizePermissionHostValue;
	const samples = [];
	let count = 0;
	for (const entry of entries) {
		const item = isJsonObject(entry) ? entry : void 0;
		const rawTarget = item?.[fileSystem ? "path" : "host"];
		const rawAction = item?.[fileSystem ? "access" : "action"];
		const target = typeof rawTarget === "string" ? fileSystem ? rawTarget.trim() : rawTarget : "";
		const action = typeof rawAction === "string" ? fileSystem ? rawAction.trim() : rawAction : "";
		if (!target || !action) continue;
		count += 1;
		if (format.kind === "file-system" && action !== "none") for (const risk of permissionPathRisks(target)) format.risks.add(risk);
		if (samples.length < PERMISSION_SAMPLE_LIMIT) samples.push(`${sanitizeCodexApprovalVisibleText(action)} ${sanitizeTarget(target)}`);
	}
	return formatPermissionSamples(fileSystem ? "entries" : "Proposed network policy", samples, count);
}
function summarizePermissionArray(input, label, risks, format) {
	const values = normalizeTrimmedStringList(input);
	if (values.length === 0) return;
	for (const value of values) for (const risk of format.risksFor(value)) risks.add(risk);
	return formatPermissionSamples(label, values.slice(0, PERMISSION_SAMPLE_LIMIT).map(format.sanitize).filter(Boolean), values.length);
}
function summarizeExecPolicyAmendment(value) {
	if (!Array.isArray(value)) return;
	const values = value.filter((entry) => typeof entry === "string").map((entry) => sanitizeCodexApprovalVisibleText(entry)).filter(Boolean);
	return formatPermissionSamples("Proposed exec policy", values.slice(0, PERMISSION_SAMPLE_LIMIT), values.length);
}
function formatPermissionSamples(label, samples, count) {
	if (count === 0) return;
	if (samples.length === 0) return `${label}: ${count}`;
	const remaining = count - samples.length;
	const remainderSuffix = remaining > 0 ? ` (+${remaining} more)` : "";
	return `${label}: ${samples.join(", ")}${remainderSuffix}`;
}
function sanitizePermissionHostValue(value) {
	const withoutScheme = sanitizeCodexApprovalVisibleText(value).toLowerCase().replace(/^[a-z][a-z0-9+.-]*:\/\//, "");
	const authority = withoutScheme.split(/[/?#]/, 1)[0] ?? withoutScheme;
	const withoutUserInfo = authority.includes("@") ? authority.slice(authority.lastIndexOf("@") + 1) : authority;
	return truncateCodexApprovalDisplayText(withoutUserInfo, PERMISSION_VALUE_MAX_LENGTH);
}
function sanitizePermissionPathValue(value) {
	return truncateCodexApprovalDisplayText(formatApprovalDisplayPath(sanitizeCodexApprovalVisibleText(value)), PERMISSION_VALUE_MAX_LENGTH);
}
function permissionHostRisks(value) {
	const normalized = value.trim().toLowerCase();
	if (!normalized.includes("*")) return [];
	return isPrivateNetworkHostPattern(normalized) ? ["wildcard hosts", "private-network wildcards"] : ["wildcard hosts"];
}
function permissionPathRisks(value) {
	const normalized = sanitizeCodexApprovalVisibleText(value);
	return normalized === "/" || normalized === "\\" || /^[A-Za-z]:[\\/]*$/.test(normalized) ? ["filesystem root"] : [];
}
function isPrivateNetworkHostPattern(value) {
	const wildcardStripped = value.toLowerCase().replace(/^\*\./, "");
	if (wildcardStripped === "localhost" || [
		"local",
		"internal",
		"lan",
		"home",
		"corp",
		"private"
	].some((suffix) => wildcardStripped === suffix || wildcardStripped.endsWith(`.${suffix}`))) return true;
	return [
		"10.",
		"127.",
		"192.168.",
		"169.254."
	].some((prefix) => wildcardStripped.startsWith(prefix)) || /^172\.(1[6-9]|2\d|3[0-1])\./.test(wildcardStripped);
}
function approvalResolutionMessage(outcome) {
	return {
		"approved-session": "Codex app-server approval granted for the session.",
		"approved-once": "Codex app-server approval granted for this turn.",
		cancelled: "Codex app-server approval cancelled.",
		unavailable: "Codex app-server approval unavailable.",
		denied: "Codex app-server approval denied."
	}[outcome];
}
function readPolicyCommand(record) {
	const command = record?.command;
	if (typeof command === "string") return command;
	if (isStringArray(command)) return command.join(" ");
	return readCommandActions(record).join(" && ") || void 0;
}
function readNetworkApprovalContext(record) {
	const context = isJsonObject(record?.networkApprovalContext) ? record.networkApprovalContext : void 0;
	const host = readStringField(context, "host");
	const protocol = readStringField(context, "protocol");
	return host && protocol ? {
		host,
		protocol
	} : void 0;
}
function readCommandActions(record) {
	const actions = record?.commandActions;
	if (!Array.isArray(actions)) return [];
	return actions.map((action) => isJsonObject(action) ? readStringField(action, "command") : void 0).filter((command) => Boolean(command));
}
function readCommandPreview(record) {
	const command = record?.command;
	if (typeof command === "string") return previewSource(command);
	return Array.isArray(command) ? readJoinedPreview(command, " ") : void 0;
}
function readJoinedPreview(parts, separator) {
	let source;
	for (const part of parts) {
		if (typeof part !== "string") return;
		source = previewSource(`${source?.value ? `${source.value}${separator}` : ""}${part}`);
		if (source.clipped) break;
	}
	return source;
}
function readStringPreview(record, key) {
	const value = readStringField(record, key);
	return value === void 0 ? void 0 : previewSource(value);
}
function previewSource(value) {
	return {
		value: sliceUtf16Safe(value, 0, APPROVAL_PREVIEW_SCAN_MAX_LENGTH),
		clipped: value.length > APPROVAL_PREVIEW_SCAN_MAX_LENGTH
	};
}
function sanitizeApprovalPreview(source, maxLength) {
	if (!source || !source.value) return { omitted: false };
	const rawPreview = stripDanglingCodexApprovalTerminalSequence(source.value);
	const sanitized = sanitizeCodexApprovalVisibleText(rawPreview);
	if (!sanitized) return { omitted: true };
	return {
		text: formatCodexDisplayText(truncateCodexApprovalDisplayText(sanitized, maxLength)),
		omitted: source.clipped
	};
}
function formatApprovalPreviewSubject(text, omitted) {
	return omitted ? `${text} ${APPROVAL_PREVIEW_OMITTED}` : text;
}
function joinDescriptionLinesWithinLimit(lines, maxLength) {
	let description = "";
	for (const line of lines) {
		const prefix = description ? "\n" : "";
		const next = `${description}${prefix}${line}`;
		if (next.length <= maxLength) {
			description = next;
			continue;
		}
		const remaining = maxLength - description.length - prefix.length;
		if (remaining < 3) break;
		description += `${prefix}${truncateCodexApprovalDisplayText(line, remaining)}`;
		break;
	}
	return description;
}
// extensions/codex/src/app-server/dynamic-tool-diagnostics.ts
function diagnosticToolIdentity(params) {
	return {
		agentId: params.agentId,
		runId: params.runId,
		sessionId: params.sessionId,
		sessionKey: params.sessionKey,
		toolName: params.call.tool,
		toolCallId: params.call.callId
	};
}
function createCodexDynamicToolDiagnostics(params) {
	const matchesTerminal = (event) => {
		if (event.type !== "tool.execution.completed" && event.type !== "tool.execution.error" && event.type !== "tool.execution.blocked" || event.toolCallId !== params.call.callId || event.toolName !== params.call.tool) return false;
		if (params.runId !== void 0) return event.runId === params.runId;
		if (params.sessionId !== void 0) return event.sessionId === params.sessionId;
		if (params.sessionKey !== void 0) return event.sessionKey === params.sessionKey;
		return event.runId === void 0 && event.sessionId === void 0 && event.sessionKey === void 0;
	};
	const error = (durationMs, terminalReason = "failed") => {
		emitTrustedDiagnosticEvent({
			type: "tool.execution.error",
			...diagnosticToolIdentity(params),
			durationMs,
			errorCategory: "codex_dynamic_tool_error",
			terminalReason
		});
	};
	return {
		matchesTerminal,
		hasPendingTerminal: () => hasPendingInternalDiagnosticEvent(matchesTerminal),
		started() {
			emitTrustedDiagnosticEvent({
				type: "tool.execution.started",
				...diagnosticToolIdentity(params)
			});
		},
		error,
		terminal(response, durationMs) {
			const type = response.diagnosticTerminalType ?? (response.success ? "completed" : "error");
			if (type === "completed") emitTrustedDiagnosticEvent({
				type: "tool.execution.completed",
				...diagnosticToolIdentity(params),
				durationMs
			});
			else if (type === "blocked") emitTrustedDiagnosticEvent({
				type: "tool.execution.blocked",
				...diagnosticToolIdentity(params),
				deniedReason: "plugin-before-tool-call",
				reason: "Tool call blocked"
			});
			else error(durationMs, response.diagnosticTerminalReason ?? "failed");
		}
	};
}
// extensions/codex/src/app-server/elicitation-bridge.ts
const MCP_TOOL_APPROVAL_KIND = "mcp_tool_call";
const MCP_TOOL_APPROVAL_KIND_KEY = "codex_approval_kind";
const MCP_TOOL_APPROVAL_CONNECTOR_NAME_KEY = "connector_name";
const MCP_TOOL_APPROVAL_TOOL_TITLE_KEY = "tool_title";
const MCP_TOOL_APPROVAL_TOOL_DESCRIPTION_KEY = "tool_description";
const MCP_TOOL_APPROVAL_TOOL_PARAMS_DISPLAY_KEY = "tool_params_display";
const MCP_TOOL_APPROVAL_SOURCE_KEY = "source";
const MCP_TOOL_APPROVAL_CONNECTOR_SOURCE = "connector";
const CODEX_APPS_SERVER_NAME = "codex_apps";
const COMPUTER_USE_APPROVAL_TITLE = "Computer Use approval";
const EMPTY_OBJECT_SCHEMA = {
	type: "object",
	properties: {}
};
const PLUGIN_APP_ID_META_KEYS = [
	"app_id",
	"appId",
	"codex_app_id",
	"codexAppId"
];
const PLUGIN_CONNECTOR_ID_META_KEYS = ["connector_id", "connectorId"];
const PLUGIN_NAME_META_KEYS = [
	"plugin_name",
	"pluginName",
	"codex_plugin_name",
	"codexPluginName"
];
const PLUGIN_CONFIG_KEY_META_KEYS = [
	"config_key",
	"configKey",
	"codex_config_key"
];
const PLUGIN_MARKETPLACE_NAME_META_KEYS = [
	"marketplace_name",
	"marketplaceName",
	"codex_marketplace_name",
	"codexMarketplaceName"
];
const MAX_DISPLAY_PARAM_ENTRIES = 8;
const MAX_DISPLAY_PARAM_VALUE_LENGTH = 120;
const MAX_DISPLAY_VALUE_ARRAY_ITEMS = 8;
const MAX_DISPLAY_VALUE_OBJECT_KEYS = 8;
const MAX_DISPLAY_VALUE_DEPTH = 3;
const DISPLAY_TEXT_SCAN_MAX_LENGTH = 4096;
async function routeCodexAppServerElicitationRequest(params) {
	const requestParams = isJsonObject(params.requestParams) ? params.requestParams : void 0;
	if (!requestParams || readNonBlankString(requestParams.threadId) !== params.threadId) return { kind: "not-mine" };
	const requestTurnId = requestParams.turnId;
	if (requestTurnId !== null && requestTurnId !== void 0 && requestTurnId !== params.turnId) return { kind: "not-mine" };
	if (!((isJsonObject(requestParams["_meta"]) ? requestParams["_meta"] : void 0)?.[MCP_TOOL_APPROVAL_KIND_KEY] === MCP_TOOL_APPROVAL_KIND || params.computerUseMcpServerName !== void 0 && readNonBlankString(requestParams.serverName) === params.computerUseMcpServerName)) return { kind: "not-mine" };
	if (params.signal?.aborted) return handled(createCodexElicitationResponse("cancel"));
	const pluginResolution = resolvePluginElicitation({
		requestParams,
		pluginAppPolicyContext: params.pluginAppPolicyContext
	});
	if (pluginResolution.kind !== "not_plugin") {
		if (params.paramsForRun.trigger === "cron" && params.paramsForRun.scheduledRuntimeAuthority) {
			logPluginElicitationDecline("scheduled_authority_non_interactive", requestParams);
			return handled(createCodexElicitationResponse("decline"));
		}
		if (pluginResolution.kind === "decline") {
			logPluginElicitationDecline(pluginResolution.reason, requestParams);
			return handled(createCodexElicitationResponse("decline"));
		}
		if (requestTurnId !== params.turnId) {
			logPluginElicitationDecline("missing_active_turn", requestParams);
			return handled(createCodexElicitationResponse("decline"));
		}
		return handled(await buildPluginPolicyElicitationResponse({
			entry: pluginResolution.entry,
			requestParams,
			paramsForRun: params.paramsForRun,
			signal: params.signal
		}));
	}
	const serverName = readNonBlankString(requestParams.serverName);
	const computerUsePrompt = serverName && serverName === params.computerUseMcpServerName ? readApprovalElicitation(requestParams, { kind: "computer-use" }) : void 0;
	const approvalPrompt = computerUsePrompt ?? readApprovalElicitation(requestParams, { kind: "mcp" });
	if (!approvalPrompt) return handled(createCodexElicitationResponse("decline"));
	let persistence;
	if (!computerUsePrompt) {
		const server = serverName ? params.paramsForRun.config?.mcp?.servers?.[serverName] : void 0;
		const mode = serverName ? resolveProjectedMcpCodexToolApprovalMode(serverName, server ?? {}, params.projectedMcpServers?.[serverName]) : void 0;
		if (!requiresMcpCodexToolApproval({
			mode,
			fullPermission: params.autoApproveMcpTools
		})) {
			params.paramsForRun.hostCapabilities.assertActive();
			return handled(buildElicitationResponse(approvalPrompt, "approved-once"));
		}
		if (mode === "prompt") approvalPrompt.allowedDecisions = ["allow-once", "deny"];
		else if (serverName && serverName !== CODEX_APPS_SERVER_NAME && Object.hasOwn(params.paramsForRun.config?.mcp?.servers ?? {}, serverName) && requestTurnId === params.turnId && readPersistHints(approvalPrompt.meta, "explicit").includes("always")) {
			const resolveItem = () => {
				const item = params.getActiveMcpToolCall?.(serverName);
				return item?.server === serverName && matchesMcpApprovalDisplay(item, approvalPrompt.meta) ? item : void 0;
			};
			const item = resolveItem();
			if (item) persistence = {
				mcpTool: {
					server: serverName,
					tool: item.tool
				},
				toolCallId: item.id,
				isMcpToolApprovalActive: () => {
					const current = resolveItem();
					return current?.id === item.id && current.tool === item.tool;
				}
			};
		}
	}
	return handled(buildElicitationResponse(approvalPrompt, await requestPluginApprovalOutcome({
		hostCapabilities: params.paramsForRun.hostCapabilities,
		title: approvalPrompt.title,
		description: approvalPrompt.description,
		allowedDecisions: approvalPrompt.allowedDecisions,
		toolName: "codex_mcp_tool_approval",
		...persistence,
		signal: params.signal
	})));
}
function matchesMcpApprovalDisplay(item, meta) {
	if (!Object.hasOwn(meta, MCP_TOOL_APPROVAL_TOOL_PARAMS_DISPLAY_KEY)) return true;
	const display = meta[MCP_TOOL_APPROVAL_TOOL_PARAMS_DISPLAY_KEY];
	if (!Array.isArray(display)) return false;
	const args = item.arguments;
	return display.every((param) => {
		if (!isJsonObject(param) || typeof param.name !== "string" || !isJsonObject(args)) return false;
		if (!Object.hasOwn(args, param.name)) return false;
		const value = args[param.name];
		return typeof param.value !== "string" || param.value === (typeof value === "string" ? value : JSON.stringify(value));
	});
}
function handled(response) {
	return {
		kind: "handled",
		response
	};
}
function resolvePluginElicitation(params) {
	const requestParams = params.requestParams;
	const meta = isJsonObject(requestParams["_meta"]) ? requestParams["_meta"] : {};
	const context = params.pluginAppPolicyContext;
	const entries = context ? Object.values(context.apps) : [];
	const pluginEntries = entries.filter(isPluginAppPolicyContextEntry);
	const readIdentity = (keys) => readFirstString(meta, keys) ?? readFirstString(requestParams, keys);
	const appId = readIdentity(PLUGIN_APP_ID_META_KEYS);
	const connectorId = readFirstString(meta, PLUGIN_CONNECTOR_ID_META_KEYS);
	const isCodexConnectorApproval = isCodexConnectorApprovalElicitation(requestParams, meta);
	if (isCodexConnectorApproval && appId && connectorId && codexAppIdentityKey(appId) !== codexAppIdentityKey(connectorId)) return {
		kind: "decline",
		reason: "app_id_connector_id_mismatch"
	};
	const matchedAppId = appId ?? (isCodexConnectorApproval ? connectorId : void 0);
	if (matchedAppId) {
		if (!context) return {
			kind: "decline",
			reason: "missing_policy_context"
		};
		const matches = Object.entries(context.apps).filter(([id]) => codexAppIdentityKey(id) === codexAppIdentityKey(matchedAppId)).map(([, entry]) => entry);
		if (matches.some((entry) => entry.source === "account") && !isCodexConnectorApproval) return {
			kind: "decline",
			reason: "account_app_source_mismatch"
		};
		return uniquePluginMatch(matches, appId ? "app_id" : "connector_id");
	}
	const serverName = readNonBlankString(requestParams.serverName);
	if (serverName && context) {
		const matches = entries.filter((entry) => entry.mcpServerNames.includes(serverName));
		if (matches.length > 0) return uniquePluginMatch(matches, "server_name");
	}
	const pluginName = readIdentity(PLUGIN_NAME_META_KEYS);
	const configKey = readIdentity(PLUGIN_CONFIG_KEY_META_KEYS);
	const marketplaceName = readIdentity(PLUGIN_MARKETPLACE_NAME_META_KEYS);
	if (pluginName || configKey) {
		if (!context) return {
			kind: "decline",
			reason: "missing_policy_context"
		};
		return uniquePluginMatch(pluginEntries.filter((entry) => (!marketplaceName || entry.marketplaceName === marketplaceName) && (!pluginName || entry.pluginName === pluginName) && (!configKey || entry.configKey === configKey)), "metadata");
	}
	if (context && hasDisplayNameOnlyPluginMatch(meta, entries)) return {
		kind: "decline",
		reason: "display_name_only"
	};
	return { kind: "not_plugin" };
}
function isCodexConnectorApprovalElicitation(requestParams, meta) {
	return readNonBlankString(requestParams.serverName) === CODEX_APPS_SERVER_NAME && readNonBlankString(meta[MCP_TOOL_APPROVAL_KIND_KEY]) === MCP_TOOL_APPROVAL_KIND && readNonBlankString(meta[MCP_TOOL_APPROVAL_SOURCE_KEY]) === MCP_TOOL_APPROVAL_CONNECTOR_SOURCE;
}
function uniquePluginMatch(matches, source) {
	if (matches.length === 1 && matches[0]) return {
		kind: "matched",
		entry: matches[0]
	};
	return {
		kind: "decline",
		reason: matches.length === 0 ? `${source}_not_enabled` : `${source}_ambiguous`
	};
}
function hasDisplayNameOnlyPluginMatch(meta, entries) {
	const connectorName = readNonBlankString(meta[MCP_TOOL_APPROVAL_CONNECTOR_NAME_KEY]);
	if (!connectorName) return false;
	const normalized = normalizePluginIdentityText(connectorName);
	return entries.some((entry) => normalizePluginIdentityText(appPolicyDisplayName(entry)) === normalized || isPluginAppPolicyContextEntry(entry) && normalizePluginIdentityText(entry.configKey) === normalized);
}
function isPluginAppPolicyContextEntry(entry) {
	return entry.source !== "account";
}
function appPolicyDisplayName(entry) {
	return isPluginAppPolicyContextEntry(entry) ? entry.pluginName : entry.appName;
}
function normalizePluginIdentityText(value) {
	return value.toLowerCase().replace(/[^a-z0-9]+/g, "");
}
async function buildPluginPolicyElicitationResponse(params) {
	const mode = params.entry.destructiveApprovalMode ?? (params.entry.allowDestructiveActions ? "allow" : "deny");
	const meta = isJsonObject(params.requestParams._meta) ? params.requestParams._meta : {};
	if (mode === "deny" && !isCodexConnectorApprovalElicitation(params.requestParams, meta)) {
		logPluginElicitationDecline("destructive_actions_disabled", params.requestParams);
		return createCodexElicitationResponse("decline");
	}
	const approvalPrompt = readApprovalElicitation(params.requestParams, {
		kind: "plugin",
		displayName: appPolicyDisplayName(params.entry)
	});
	if (!approvalPrompt) {
		logPluginElicitationDecline("unsupported_schema", params.requestParams);
		return createCodexElicitationResponse("decline");
	}
	const response = buildElicitationResponse(approvalPrompt, "approved-once");
	if (response.action !== "accept") {
		logPluginElicitationDecline("unmappable_schema", params.requestParams);
		return createCodexElicitationResponse("decline");
	}
	if (mode === "allow") return response;
	const allowedDecisions = approvalPrompt.allowedDecisions ?? ["allow-once", "deny"];
	return buildElicitationResponse(approvalPrompt, await requestPluginApprovalOutcome({
		hostCapabilities: params.paramsForRun.hostCapabilities,
		title: approvalPrompt.title,
		description: approvalPrompt.description,
		allowedDecisions: mode === "ask" ? allowedDecisions.filter((decision) => decision !== "allow-always") : allowedDecisions,
		toolName: "codex_mcp_tool_approval",
		signal: params.signal
	}));
}
function readApprovalElicitation(requestParams, source) {
	if (readNonBlankString(requestParams.mode) !== "form" || source.kind === "mcp" && (!isJsonObject(requestParams._meta) || requestParams._meta[MCP_TOOL_APPROVAL_KIND_KEY] !== MCP_TOOL_APPROVAL_KIND)) return;
	const requestedSchema = isJsonObject(requestParams.requestedSchema) ? requestParams.requestedSchema : source.kind === "computer-use" ? EMPTY_OBJECT_SCHEMA : void 0;
	if (!requestedSchema || readNonBlankString(requestedSchema.type) !== "object" || !isJsonObject(requestedSchema.properties)) return;
	const meta = isJsonObject(requestParams["_meta"]) ? requestParams["_meta"] : {};
	const title = sanitizeDisplayText(readNonBlankString(requestParams.message) ?? "") || (source.kind === "plugin" ? "Codex plugin approval" : source.kind === "mcp" ? "Codex MCP tool approval" : COMPUTER_USE_APPROVAL_TITLE);
	const serverName = readNonBlankString(requestParams.serverName);
	const descriptionMeta = source.kind === "plugin" ? { ...meta } : meta;
	if (source.kind === "plugin" && !readNonBlankString(descriptionMeta[MCP_TOOL_APPROVAL_CONNECTOR_NAME_KEY])) descriptionMeta[MCP_TOOL_APPROVAL_CONNECTOR_NAME_KEY] = source.displayName;
	return {
		title,
		description: buildApprovalDescription({
			title,
			meta: descriptionMeta,
			requestedSchema,
			serverName: sanitizeOptionalDisplayText(serverName),
			remedy: source.kind === "mcp" && serverName ? formatMcpCodexApprovalRemedy(serverName) : void 0
		}),
		requestedSchema,
		meta,
		...source.kind !== "computer-use" ? {
			persistHintsMode: "explicit",
			allowedDecisions: canMapPersistentApproval(requestedSchema, meta, source.kind === "mcp") ? [
				"allow-once",
				"allow-always",
				"deny"
			] : ["allow-once", "deny"]
		} : {}
	};
}
function canMapPersistentApproval(requestedSchema, meta, allowSession) {
	const persistHints = readPersistHints(meta, "explicit");
	if (allowSession) return choosePersistHint(persistHints) !== void 0;
	if (persistHints.length > 0) return persistHints.includes("always");
	return readApprovalProperties(isJsonObject(requestedSchema.properties) ? requestedSchema.properties : {}).some((property) => isPersistField(property) && chooseAlwaysPersistOptionValue(readEnumOptions(property.schema)) !== void 0);
}
function logPluginElicitationDecline(reason, requestParams) {
	embeddedAgentLog.debug("codex plugin elicitation declined", {
		reason,
		serverName: readNonBlankString(requestParams?.serverName),
		mode: readNonBlankString(requestParams?.mode)
	});
}
function buildApprovalDescription(params) {
	const connectorName = sanitizeOptionalDisplayText(readNonBlankString(params.meta[MCP_TOOL_APPROVAL_CONNECTOR_NAME_KEY]));
	const toolTitle = sanitizeOptionalDisplayText(readNonBlankString(params.meta[MCP_TOOL_APPROVAL_TOOL_TITLE_KEY]));
	const toolDescription = sanitizeOptionalDisplayText(readNonBlankString(params.meta[MCP_TOOL_APPROVAL_TOOL_DESCRIPTION_KEY]));
	const summaryLines = [
		connectorName && `App: ${connectorName}`,
		toolTitle && `Tool: ${toolTitle}`,
		params.serverName && `MCP server: ${params.serverName}`,
		params.remedy,
		toolDescription
	].filter((line) => Boolean(line));
	const paramLines = readDisplayParamLines(params.meta);
	const propertyLines = readPropertyDescriptionLines(params.requestedSchema);
	return [
		params.title,
		summaryLines.join("\n"),
		paramLines.length > 0 ? ["Parameters:", ...paramLines].join("\n") : "",
		propertyLines.length > 0 ? ["Fields:", ...propertyLines].join("\n") : ""
	].filter(Boolean).join("\n\n");
}
function readPropertyDescriptionLines(requestedSchema) {
	return readApprovalProperties(isJsonObject(requestedSchema.properties) ? requestedSchema.properties : {}).map(({ name, schema }) => {
		const propTitle = sanitizeDisplayText(readNonBlankString(schema.title) ?? "") || sanitizeDisplayText(name) || "field";
		const description = sanitizeOptionalDisplayText(readNonBlankString(schema.description));
		return description ? `- ${propTitle}: ${description}` : `- ${propTitle}`;
	});
}
function readApprovalProperties(properties) {
	return Object.entries(properties).flatMap(([name, schema]) => isJsonObject(schema) ? [{
		name,
		schema
	}] : []);
}
function readDisplayParamLines(meta) {
	const displayParams = meta[MCP_TOOL_APPROVAL_TOOL_PARAMS_DISPLAY_KEY];
	if (!Array.isArray(displayParams)) return [];
	const lines = displayParams.slice(0, MAX_DISPLAY_PARAM_ENTRIES).flatMap((param) => {
		if (!isJsonObject(param)) return [];
		const name = sanitizeOptionalDisplayText(readNonBlankString(param.display_name)) ?? sanitizeOptionalDisplayText(readNonBlankString(param.name));
		return name ? [`- ${name}: ${formatDisplayParamValue(param.value)}`] : [];
	});
	const remaining = displayParams.length - MAX_DISPLAY_PARAM_ENTRIES;
	return remaining > 0 ? [...lines, `- Additional parameters: ${remaining} more`] : lines;
}
function formatDisplayParamValue(value) {
	const formatted = typeof value === "string" ? value : formatDisplayJsonValue(value ?? null);
	return truncateCodexApprovalDisplayText(sanitizeDisplayText(formatted), MAX_DISPLAY_PARAM_VALUE_LENGTH);
}
function formatDisplayJsonValue(value, depth = MAX_DISPLAY_VALUE_DEPTH) {
	if (value === null) return "null";
	if (typeof value === "string") return JSON.stringify(truncateCodexApprovalDisplayText(sanitizeDisplayText(value), 80));
	if (typeof value === "number" || typeof value === "boolean") return String(value);
	if (Array.isArray(value)) {
		if (depth <= 0) return "[truncated]";
		const parts = [];
		const limit = Math.min(value.length, MAX_DISPLAY_VALUE_ARRAY_ITEMS);
		for (let i = 0; i < limit; i += 1) parts.push(formatDisplayJsonValue(value[i] ?? null, depth - 1));
		if (value.length > MAX_DISPLAY_VALUE_ARRAY_ITEMS) parts.push("...");
		return `[${parts.join(",")}]`;
	}
	if (typeof value === "object") {
		if (depth <= 0) return "{truncated}";
		const parts = [];
		for (const key in value) {
			if (!Object.hasOwn(value, key)) continue;
			if (parts.length >= MAX_DISPLAY_VALUE_OBJECT_KEYS) {
				parts.push("...");
				break;
			}
			const safeKey = truncateCodexApprovalDisplayText(sanitizeDisplayText(key), 80);
			parts.push(`${JSON.stringify(safeKey)}:${formatDisplayJsonValue(value[key] ?? null, depth - 1)}`);
		}
		return `{${parts.join(",")}}`;
	}
	return "null";
}
function sanitizeOptionalDisplayText(value) {
	return (value === void 0 ? "" : sanitizeDisplayText(value)) || void 0;
}
function sanitizeDisplayText(value) {
	const scanned = sliceUtf16Safe(value, 0, DISPLAY_TEXT_SCAN_MAX_LENGTH);
	const clipped = value.length > DISPLAY_TEXT_SCAN_MAX_LENGTH;
	const sanitized = sanitizeCodexApprovalVisibleText(scanned, { stripDanglingTerminalSequence: true });
	const escaped = sanitized ? formatCodexDisplayText(sanitized) : "";
	return clipped && escaped ? `${escaped}...` : escaped;
}
function buildElicitationResponse(approvalPrompt, outcome) {
	const { requestedSchema, meta } = approvalPrompt;
	if (outcome === "cancelled") return createCodexElicitationResponse("cancel");
	if (outcome === "timed-out" || outcome === "denied" || outcome === "unavailable") return createCodexElicitationResponse("decline");
	const content = buildAcceptedContent(approvalPrompt, outcome);
	if (!content && !hasNoSchemaProperties(requestedSchema)) {
		embeddedAgentLog.warn("codex MCP approval elicitation approved without a mappable response", {
			approvalKind: meta[MCP_TOOL_APPROVAL_KIND_KEY],
			fields: Object.keys(requestedSchema.properties ?? {}),
			outcome
		});
		return createCodexElicitationResponse("decline");
	}
	return createCodexElicitationResponse("accept", content ?? null, buildAcceptedMeta(meta, outcome, approvalPrompt.persistHintsMode ?? "legacy"));
}
function buildAcceptedContent(approvalPrompt, outcome) {
	const { requestedSchema, meta } = approvalPrompt;
	const properties = isJsonObject(requestedSchema.properties) ? requestedSchema.properties : void 0;
	if (!properties) return;
	const required = Array.isArray(requestedSchema.required) ? new Set(requestedSchema.required.filter((entry) => typeof entry === "string")) : /* @__PURE__ */ new Set();
	const content = {};
	let sawApprovalField = false;
	const persist = choosePersistHint(readPersistHints(meta, approvalPrompt.persistHintsMode));
	for (const property of readApprovalProperties(properties)) {
		const next = readAcceptedPropertyValue(property, outcome, persist, approvalPrompt.persistHintsMode ?? "legacy");
		if (isApprovalField(property)) sawApprovalField = true;
		if (next === void 0) {
			if (required.has(property.name)) return;
			continue;
		}
		content[property.name] = next;
	}
	return sawApprovalField ? content : void 0;
}
function readAcceptedPropertyValue(property, outcome, persist, persistHintsMode) {
	if (isApprovalField(property)) {
		if (readNonBlankString(property.schema.type) === "boolean") return true;
		const options = readEnumOptions(property.schema);
		const choice = (outcome === "approved-session" ? options.find((option) => isPersistentApprovalOption(option, persist)) : void 0) ?? options.find(isPositiveApprovalOption);
		if (choice) return choice.value;
	}
	if (!isPersistField(property)) return property.schema.default;
	if (outcome === "approved-once") return;
	const options = readEnumOptions(property.schema);
	return (persist ? options.find((option) => option.value === persist || option.label === persist)?.value : persistHintsMode === "explicit" ? chooseAlwaysPersistOptionValue(options) : void 0) ?? property.schema.default;
}
function isApprovalField(property) {
	const haystack = propertyText(property).toLowerCase();
	return /\b(approve|approval|allow|accept|decision)\b/.test(haystack);
}
function isPersistField(property) {
	const haystack = propertyText(property).toLowerCase();
	return /\b(persist|session|always|scope)\b/.test(haystack);
}
function propertyText(property) {
	return [
		property.name,
		readNonBlankString(property.schema.title),
		readNonBlankString(property.schema.description)
	].filter(Boolean).join(" ");
}
function readPersistHints(meta, mode = "legacy") {
	const raw = meta.persist;
	if (typeof raw === "string") return [raw];
	if (Array.isArray(raw)) return raw.filter((entry) => typeof entry === "string");
	return mode === "legacy" ? ["session", "always"] : [];
}
function buildAcceptedMeta(meta, outcome, persistHintsMode) {
	if (outcome !== "approved-session") return null;
	const persist = choosePersistHint(readPersistHints(meta, persistHintsMode));
	return persist ? { persist } : null;
}
function choosePersistHint(persistHints) {
	return ["always", "session"].find((hint) => persistHints.includes(hint));
}
function chooseAlwaysPersistOptionValue(options) {
	return options.find((option) => option.value.toLowerCase() === "always" || option.label.toLowerCase() === "always")?.value;
}
function hasNoSchemaProperties(requestedSchema) {
	const properties = isJsonObject(requestedSchema.properties) ? requestedSchema.properties : {};
	return Object.keys(properties).length === 0;
}
function readEnumOptions(schema) {
	if (Array.isArray(schema.enum)) {
		const values = schema.enum.filter((entry) => typeof entry === "string");
		const labels = Array.isArray(schema.enumNames) ? schema.enumNames.filter((entry) => typeof entry === "string") : [];
		return values.map((value, index) => ({
			value,
			label: labels[index] ?? value
		}));
	}
	if (Array.isArray(schema.oneOf)) return schema.oneOf.flatMap((entry) => {
		const option = isJsonObject(entry) ? entry : void 0;
		const value = readNonBlankString(option?.const);
		return value ? [{
			value,
			label: readNonBlankString(option?.title) ?? value
		}] : [];
	});
	return [];
}
function isPositiveApprovalOption(option) {
	const haystack = `${option.value} ${option.label}`.toLowerCase();
	return /\b(allow|approve|accept|yes|continue|proceed|true)\b/.test(haystack);
}
function isPersistentApprovalOption(option, persist) {
	const haystack = `${option.value} ${option.label}`.toLowerCase();
	return (persist === "always" ? /\b(always|persistent)\b|\bdon't ask me again\b/.test(haystack) : persist === "session" && /\bsession\b/.test(haystack)) && /\b(allow|approve|accept)\b/.test(haystack);
}
function readFirstString(record, keys) {
	for (const key of keys) {
		const value = readNonBlankString(record?.[key]);
		if (value) return value;
	}
}
// extensions/codex/src/app-server/dynamic-tool-automations-allowlist.ts
function createCodexAutomationsToolsAllowResolver(specs) {
	const names = /* @__PURE__ */ new Set();
	const qualifiedNames = /* @__PURE__ */ new Map();
	for (const spec of specs) {
		if (spec.type === "function") {
			names.add(spec.name);
			continue;
		}
		for (const tool of spec.tools) {
			names.add(tool.name);
			const separator = spec.name.endsWith("_") || tool.name.startsWith("_") ? "" : "__";
			qualifiedNames.set(`${spec.name}${separator}${tool.name}`, tool.name);
		}
	}
	function resolveList(value) {
		const resolved = value.map((name) => typeof name !== "string" || names.has(name) ? name : qualifiedNames.get(name) ?? name);
		return resolved.every((name, index) => name === value[index]) ? value : resolved;
	}
	function resolvePayload(value) {
		if (!isJsonObject(value) || !Array.isArray(value.toolsAllow)) return value;
		const toolsAllow = resolveList(value.toolsAllow);
		return toolsAllow === value.toolsAllow ? value : {
			...value,
			toolsAllow
		};
	}
	function resolveJobFields(value, paddedKeys) {
		let resolved = value;
		for (const [key, entry] of Object.entries(value)) {
			const field = paddedKeys ? key.trim() : key;
			if (key !== field && Object.hasOwn(value, field)) continue;
			const next = field === "toolsAllow" && Array.isArray(entry) ? resolveList(entry) : field === "payload" || field === "namePayload" ? resolvePayload(entry) : entry;
			if (next !== entry) {
				if (resolved === value) resolved = { ...value };
				resolved[key] = next;
			}
		}
		return resolved;
	}
	return (args) => {
		if (!isJsonObject(args)) return args;
		const job = args.job;
		if (!job || isJsonObject(job) && Object.keys(job).length === 0) return resolveJobFields(args, false);
		if (!isJsonObject(job)) return args;
		const wrapper = isJsonObject(job.data) ? "data" : isJsonObject(job.job) ? "job" : void 0;
		const wrapped = wrapper ? job[wrapper] : void 0;
		const resolved = wrapper && isJsonObject(wrapped) ? {
			...job,
			[wrapper]: resolveJobFields(wrapped, true)
		} : resolveJobFields(job, true);
		return resolved === job ? args : {
			...args,
			job: resolved
		};
	};
}
// extensions/codex/src/app-server/dynamic-tool-catalog.ts
const CODEX_OPENCLAW_DYNAMIC_TOOL_NAMESPACE = "openclaw";
const CODEX_DYNAMIC_TOOL_NAME_MAX_CHARS = 128;
const CODEX_DYNAMIC_TOOL_NAME_PATTERN = /^[a-zA-Z0-9_-]+$/u;
const ALWAYS_DIRECT_DYNAMIC_TOOL_NAMES = /* @__PURE__ */ new Set([
	"agents_list",
	"agents_wait",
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
/**
* The dynamic-tool watchdog consumes per-call timeoutMs/timeoutSeconds. A closed schema that does
* not declare them would reject the call after hooks ran, so only declared fields reach the tool.
* External MCP tools skip that validation and keep receiving their arguments unchanged.
*/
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
/** Prepare the actual executable set, then reproject only changed owner definitions. */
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
// extensions/codex/src/app-server/dynamic-tool-content.ts
/** One bridge's weighted output budget and its skill-result presentation. */
function createCodexToolResultPresentation(context) {
	const contextWindowTokens = context?.contextWindowTokens;
	const maxChars = contextWindowTokens !== void 0 && contextWindowTokens > 0 ? Math.max(1, resolveLiveToolResultMaxChars({ contextWindowTokens })) : DEFAULT_MAX_LIVE_TOOL_RESULT_CHARS;
	const presentSkillResult = async (toolName, result) => enforceWholeSkillResult(toolName, await withoutGatewayOnlySkillLocation(toolName, result, context?.gatewayOnlySkillDirs), maxChars);
	return {
		maxChars,
		presentSkillResult
	};
}
/** Results for Gateway-only skills name no path that the remote reader would try to open. */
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
function enforceWholeSkillResult(toolName, result, maxChars) {
	if (toolName !== "skills_read" || isToolResultError(result)) return result;
	return result.content.reduce((total, item) => total + (item.type === "text" ? estimateToolResultTextChars(item.text) : 0), 0) <= maxChars ? result : failedToolResult(`This Codex turn cannot deliver the whole skill within its ${maxChars}-character weighted output budget. No instructions were returned; use a harness with a larger instruction budget.`);
}
function convertToolContents(rawContent, maxChars) {
	const content = rawContent;
	const totalTextChars = content.reduce((total, item) => total + (item.type === "text" ? item.text.length : 0), 0);
	if (content.reduce((total, item) => total + (item.type === "text" ? estimateToolResultTextChars(item.text) : 0), 0) <= maxChars) return content.map(convertToolContent);
	const noticeText = `...(OpenClaw truncated dynamic tool result: original ${totalTextChars} chars, weighted budget ${maxChars}; rerun with narrower args.)`;
	const notice = `\n${noticeText}`;
	const noticeChars = estimateToolResultTextChars(notice);
	let remainingTextBudget = Math.max(0, maxChars - noticeChars);
	let appendedNotice = false;
	const output = [];
	for (const item of content) {
		if (item.type !== "text") {
			output.push(convertToolContent(item));
			continue;
		}
		if (appendedNotice) continue;
		if (noticeChars >= maxChars) {
			output.push({
				type: "inputText",
				text: sliceToolResultTextToBudget(noticeText, maxChars)
			});
			appendedNotice = true;
			continue;
		}
		const text = sliceToolResultTextToBudget(item.text, remainingTextBudget);
		remainingTextBudget -= estimateToolResultTextChars(text);
		if (remainingTextBudget <= 0 || text.length < item.text.length) {
			output.push({
				type: "inputText",
				text: `${text.trimEnd()}${notice}`
			});
			appendedNotice = true;
		} else if (text.length > 0) output.push({
			type: "inputText",
			text
		});
	}
	if (!appendedNotice) output.push({
		type: "inputText",
		text: sliceToolResultTextToBudget(noticeText, maxChars)
	});
	return output;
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
// extensions/codex/src/app-server/dynamic-tool-executable-projection.ts
function projectCodexExecutableDynamicToolSurface(tools, hookContext) {
	const { tools: projectedTools, quarantinedTools } = projectCodexDynamicTools(tools, { config: hookContext?.config });
	const wrappedTools = [];
	for (const entry of projectedTools) try {
		if (isToolWrappedWithBeforeToolCallHook(entry.tool)) {
			setBeforeToolCallDiagnosticsEnabled(entry.tool, false);
			wrappedTools.push(entry);
			continue;
		}
		wrappedTools.push({
			...entry,
			tool: wrapToolWithBeforeToolCallHook(entry.tool, hookContext, { emitDiagnostics: false })
		});
	} catch {
		quarantinedTools.push({
			tool: entry.name,
			violations: [`${entry.name} could not be wrapped for before-tool-call hooks`]
		});
	}
	return {
		tools: wrappedTools,
		quarantinedTools: [...new Map(quarantinedTools.map((tool) => [tool.tool, tool])).values()]
	};
}
// extensions/codex/src/app-server/dynamic-tool-source-reply.ts
function applyCurrentMessageProvider(toolName, args, currentProvider) {
	const hasProvider = typeof args.provider === "string" && args.provider.trim().length > 0 || typeof args.channel === "string" && args.channel.trim().length > 0;
	const provider = currentProvider?.trim();
	if (toolName !== "message" || hasProvider || !provider) return args;
	return {
		...args,
		provider
	};
}
/**
* Resolves the source-reply facts of one Codex dynamic tool result and records whether
* it ends the Codex turn on `response`. A final reply
* authored by a `canDeliverSourceReply` tool, read from the result after middleware and
* extensions, stays on the response until batch settlement. The host delivers it
* and writes its transcript row after the send. Only calls in the model-only
* namespace qualify: Codex never exposes that namespace to Code Mode programs,
* so a program's intermediate call
* cannot end the turn or reach the conversation.
*/
function resolveCodexToolResultSourceReply(params) {
	const messageTool = params.toolName === "message";
	const toolConfirmed = messageTool && !params.resultIsError && (params.rawResult.terminate === true || params.result.terminate === true);
	const confirmed = messageTool && (toolConfirmed || params.deliveredSourceReply);
	const final = confirmed ? resolveMessageToolSourceReplyFinal(params.executedArgs, params.finalByDefault) : void 0;
	const payload = params.canDeliverSourceReply === true && !params.resultIsError && params.call.namespace === "openclaw_direct" ? captureToolAuthoredSourceReply({
		result: params.result,
		toolCallId: params.call.callId,
		idempotencyScope: params.runId ?? params.call.turnId
	}) : void 0;
	const toolAuthoredFinal = Boolean(payload);
	const continuesSourceReplyProgress = confirmed && final === false;
	const terminate = toolAuthoredFinal || (params.rawResult.terminate === true || params.result.terminate === true) && !continuesSourceReplyProgress || [params.rawResult, params.result].some(({ details }) => isRecord(details) && typeof details.status === "string" && details.status.trim().toLowerCase() === "yielded") || confirmed && final === true || void 0;
	params.response.terminate = terminate;
	params.response.finalSourceReplyDelivered = params.deliveredSourceReply && final === true || void 0;
	if (payload) params.response.toolAuthoredSourceReply = {
		...payload,
		toolAuthoredForTurnId: params.call.turnId
	};
	return {
		toolConfirmed,
		final
	};
}
// extensions/codex/src/app-server/dynamic-tools.ts
function createCodexDynamicToolBridge(params) {
	const toolResultHookContext = toToolResultHookContext(params.hookContext);
	const { maxChars: toolResultMaxChars, presentSkillResult } = createCodexToolResultPresentation(params.hookContext);
	const availableProjection = projectCodexExecutableDynamicToolSurface(params.tools, params.hookContext);
	const registeredProjection = params.registeredTools ? projectCodexDynamicTools(params.registeredTools, { config: params.hookContext?.config }) : availableProjection;
	const inheritedSpecs = params.registeredSpecs ? [...params.registeredSpecs] : void 0;
	const inheritedNames = inheritedSpecs ? new Set(flattenCodexDynamicToolFunctions(inheritedSpecs).map((tool) => tool.name)) : void 0;
	const registrationNames = inheritedNames ?? new Set(registeredProjection.tools.map((entry) => entry.name));
	const finalized = finalizeCodexToolAvailability(availableProjection.tools.filter((entry) => registrationNames.has(entry.name)), params.requireExactRegisteredDefinitions ? inheritedSpecs : void 0);
	const availableTools = finalized.tools;
	const pluginLocalMediaTrustByToolName = /* @__PURE__ */ new Map();
	for (const { name, tool } of availableTools) {
		const pluginMeta = getPluginToolMeta(tool);
		if (pluginMeta) pluginLocalMediaTrustByToolName.set(name, new Set(pluginMeta.trustedLocalMedia === true ? [name] : []));
	}
	availableProjection.quarantinedTools.push(...finalized.quarantinedTools);
	const toolMap = new Map(availableTools.map((entry) => [entry.name, {
		...entry,
		assertGatewayToolPolicy: createGatewayToolPolicyAssertion(entry.tool, params.hookContext?.config)
	}]));
	const quarantinedAvailableToolNames = new Set(availableProjection.quarantinedTools.map((tool) => tool.tool));
	const registeredSpecTools = (params.registeredTools ? registeredProjection.tools : availableTools).filter((entry) => !quarantinedAvailableToolNames.has(entry.name)).map((entry) => finalized.preparedNames.has(entry.name) ? toolMap.get(entry.name) ?? entry : entry);
	const registeredToolNames = inheritedNames ?? new Set(registeredSpecTools.map((entry) => entry.name));
	const quarantinedTools = dedupeQuarantinedDynamicTools([...availableProjection.quarantinedTools, ...registeredProjection.quarantinedTools]);
	reportQuarantinedDynamicTools({
		tools: quarantinedTools,
		availableToolCount: availableTools.length,
		registeredToolCount: registeredSpecTools.length,
		hookContext: params.hookContext
	});
	const telemetry = {
		didSendViaMessagingTool: false,
		didDeliverSourceReplyViaMessageTool: false,
		messagingToolSentTexts: [],
		messagingToolSentMediaUrls: [],
		messagingToolSentTargets: [],
		messagingToolSourceReplyPayloads: [],
		confirmedMediaDeliveries: [],
		toolMediaUrls: [],
		toolAutoDeliveryMediaUrls: [],
		coreTtsToolResults: [],
		toolAudioAsVoice: false,
		acceptedSessionSpawns: [],
		quarantinedTools
	};
	const middlewareRunner = createAgentToolResultMiddlewareRunner({
		runtime: "codex",
		...toolResultHookContext
	});
	const isReplaySafeToolInstance = (tool) => {
		const pluginMeta = getPluginToolMeta(tool);
		if (pluginMeta) return pluginMeta.replaySafe === true;
		return getChannelAgentToolMeta(tool) === void 0;
	};
	const executionBoundaries = createAgentHarnessToolExecutionBoundaryRegistry();
	const directToolNames = params.directToolNames;
	const specs = inheritedSpecs ?? createCodexDynamicToolSpecs({
		entries: registeredSpecTools,
		loading: params.loading ?? "searchable",
		directToolNames,
		functionToolsOnly: params.functionToolsOnly
	});
	const hasGatewayToolPolicy = Boolean(params.hookContext?.config?.tools?.gatewayPolicy || getRuntimeConfigSnapshot()?.tools?.gatewayPolicy);
	const availableInheritedFunction = (spec) => {
		const entry = toolMap.get(spec.name);
		return entry ? [hasGatewayToolPolicy ? {
			...spec,
			inputSchema: entry.inputSchema
		} : spec] : [];
	};
	const resolveAutomationsToolsAllow = createCodexAutomationsToolsAllowResolver(specs);
	let readRemoteWorkspaceFile;
	return {
		availableTools: availableTools.map((entry) => entry.tool),
		availableSpecs: inheritedSpecs ? inheritedSpecs.flatMap((spec) => {
			if (spec.type === "function") return availableInheritedFunction(spec);
			const tools = spec.tools.flatMap(availableInheritedFunction);
			return tools.length ? [{
				...spec,
				tools
			}] : [];
		}) : createCodexDynamicToolSpecs({
			entries: availableTools,
			loading: params.loading ?? "searchable",
			directToolNames,
			functionToolsOnly: params.functionToolsOnly
		}),
		specs,
		resultContentSourceForTool: (toolName) => toolMap.get(toolName)?.tool.resultContentSource,
		sideEffectOwnerKeyForTool: (toolName) => {
			const tool = toolMap.get(toolName)?.tool;
			return tool ? getPluginToolSideEffectOwnerKey(tool) : void 0;
		},
		hideFromChannelProgressForTool: (toolName) => toolMap.get(toolName)?.tool.hideFromChannelProgress,
		telemetry,
		setRemoteWorkspaceFileReader: (reader) => {
			readRemoteWorkspaceFile = reader;
		},
		consumeToolExecutionSnapshot: executionBoundaries.consume,
		handleToolCall: async (call, options) => {
			const presentTerminal = (toolName, result, isError) => finalizeToolTerminalPresentation({
				toolCallId: call.callId,
				runId: toolResultHookContext.runId,
				result,
				isError,
				observer: params.hookContext?.onToolOutcome,
				toolName,
				toolCallOrdinal: options?.toolCallOrdinal
			});
			const toolEntry = toolMap.get(call.tool);
			if (!toolEntry) {
				const executedArguments = asNonArrayRecord(call.arguments);
				const message = registeredToolNames.has(call.tool) ? `OpenClaw tool is not available for this turn: ${call.tool}` : `Unknown OpenClaw tool: ${call.tool}`;
				const result = failedToolResult(message);
				presentTerminal(call.tool, result, true);
				notifyAgentToolResult(options?.onAgentToolResult, call.tool, result, true);
				return createFailedDynamicToolResponse(message, {
					executedArguments,
					unknownTool: true
				});
			}
			const { tool, name: toolName } = toolEntry;
			const callArguments = omitUndeclaredTimeoutArguments(toolEntry, call.arguments);
			const rawArguments = toolName === "automations" ? resolveAutomationsToolsAllow(callArguments) : callArguments;
			const args = asNonArrayRecord(rawArguments);
			const invocationStartedAt = Date.now();
			const signal = options?.signal ? AbortSignal.any([params.signal, options.signal]) : params.signal;
			let preparedMessageMedia;
			let messagingContext;
			let messagingFacts;
			let rawIsErrorForPresentation = false;
			let finalSourceReplyDelivered = false;
			let telemetryRawResultForPresentation;
			let presentationIsError = false;
			return runAgentHarnessToolInvocation({
				tool,
				call: {
					toolCallId: call.callId,
					toolName,
					arguments: rawArguments,
					threadId: call.threadId,
					turnId: call.turnId
				},
				runId: toolResultHookContext.runId,
				startedAt: invocationStartedAt,
				signal,
				assertCurrent: params.assertCurrent,
				boundaries: executionBoundaries,
				retainExecutionSnapshot: options?.retainExecutionSnapshot,
				initialArguments: args,
				prepareArguments: (toolArgs, nativeArgumentsPrepared) => {
					const toolArgsRecord = nativeArgumentsPrepared ? toolArgs : args;
					if (toolName === "message" && isRecord(toolArgsRecord)) return prepareCodexRemoteWorkspaceMessageMedia({
						args: toolArgsRecord,
						localWorkspaceRoot: params.hookContext?.workspaceDir,
						remoteWorkspaceRoot: params.hookContext?.remoteWorkspaceRoot,
						readRemoteFile: readRemoteWorkspaceFile,
						timeoutMs: params.hookContext?.remoteWorkspaceRequestTimeoutMs,
						signal
					}).then((prepared) => {
						preparedMessageMedia = prepared;
						return prepared.args;
					});
					return toolArgsRecord;
				},
				beforeExecute: async () => {
					await params.assertCurrentAsync?.();
					messagingContext = {
						config: params.hookContext?.config,
						currentChannelId: params.hookContext?.currentChannelId,
						currentMessagingTarget: params.hookContext?.currentMessagingTarget,
						currentThreadId: params.hookContext?.currentThreadId,
						replyToMode: params.hookContext?.replyToMode,
						hasRepliedRef: params.hookContext?.hasRepliedRef ? { value: params.hookContext.hasRepliedRef.value } : void 0
					};
				},
				validateArguments: (value) => {
					toolEntry.assertGatewayToolPolicy(value);
					if (getPluginToolMeta(tool)?.mcp?.operation === "tool") return;
					assertCodexDynamicToolInputMatchesSchema({
						toolName,
						schema: toolEntry.inputSchema,
						value
					});
				},
				beforeSnapshotResult: ({ rawResult, rawIsError, executedArguments: executedArgs }) => {
					rawIsErrorForPresentation = rawIsError;
					const messageDelivery = readEmbeddedMessageDeliveryFact(asOptionalRecord(asOptionalRecord(rawResult)?.details)?.messageDelivery);
					const messagingDelivered = isMessagingTool(toolName) && (messageDelivery ? messageDelivery.status === "settled" && (!rawIsError || messageDelivery.partialDelivery) : isDeliveredMessagingToolResult({
						toolName,
						args: executedArgs,
						result: rawResult,
						isError: rawIsError
					}));
					const mediaDelivery = messagingDelivered ? messageDelivery ?? projectPluginMessageDeliveryFact(rawResult) : void 0;
					const mediaDeliveryConfirmed = messagingDelivered && !rawIsError && executedArgs.dryRun !== true && mediaDelivery?.status === "settled" && !mediaDelivery.partialDelivery;
					const messagingTelemetryArgs = applyCurrentMessageProvider(toolName, executedArgs, params.hookContext?.currentChannelProvider);
					const messagingTarget = isMessagingTool(toolName) ? extractMessagingToolSend(toolName, messagingTelemetryArgs, messagingContext) : void 0;
					const confirmedMessagingTarget = messagingDelivered && messagingTarget ? extractMessagingToolSendResult(messagingTarget, rawResult) : messagingTarget;
					const deliveredSourceReply = messagingDelivered && isDeliveredMessageToolOnlySourceReplyResult({
						sourceReplyDeliveryMode: params.hookContext?.sourceReplyDeliveryMode,
						toolName,
						args: executedArgs,
						result: rawResult,
						isError: rawIsError,
						deliveryConfirmed: true,
						allowExplicitSourceRoute: isDeliveredMessagingToolSendToCurrentSource({
							send: confirmedMessagingTarget,
							config: params.hookContext?.config,
							currentProvider: params.hookContext?.currentChannelProvider,
							currentAccountId: params.hookContext?.turnSourceAccountId,
							currentChannelId: params.hookContext?.currentChannelId,
							currentMessagingTarget: params.hookContext?.currentMessagingTarget,
							currentThreadId: params.hookContext?.currentThreadId,
							sessionKey: params.hookContext?.sessionKey,
							deliveredPayload: rawResult
						})
					});
					finalSourceReplyDelivered = deliveredSourceReply && resolveMessageToolSourceReplyFinal(executedArgs, params.hookContext?.messageToolFinalByDefault);
					telemetry.finalSourceReplyDelivered ||= finalSourceReplyDelivered || void 0;
					if (toolName === "message" && messageDelivery?.sourceReplyDelivered) telemetry.sourceReplyDelivered = true;
					messagingFacts = {
						messagingDelivered,
						mediaDeliveryConfirmed,
						confirmedMessagingTarget,
						deliveredSourceReply
					};
				},
				snapshotResult: (rawResult) => {
					telemetryRawResultForPresentation = sanitizeToolResult(rawResult);
					return telemetryRawResultForPresentation;
				},
				applyMiddleware: async (event) => {
					const middlewareResult = await middlewareRunner.applyToolResultMiddleware({
						threadId: call.threadId,
						turnId: call.turnId,
						toolCallId: call.callId,
						toolName,
						args: event.args,
						isError: rawIsErrorForPresentation,
						result: event.result
					});
					const result = await presentSkillResult(toolName, middlewareResult);
					presentationIsError = rawIsErrorForPresentation || isToolResultError(result);
					const acceptedSessionSpawn = toolName === "sessions_spawn" && !rawIsErrorForPresentation ? normalizeAcceptedSessionSpawnResult(telemetryRawResultForPresentation) : null;
					if (acceptedSessionSpawn) telemetry.acceptedSessionSpawns.push(acceptedSessionSpawn);
					return result;
				},
				onResult: ({ boundary: executionBoundary, startedAt, executedArguments: executedArgs, rawResult, rawResultSnapshot: telemetryRawResult, result, observerResult, failureKind: resultFailureKind }) => {
					const resultIsError = presentationIsError;
					const { messagingDelivered, mediaDeliveryConfirmed, confirmedMessagingTarget, deliveredSourceReply } = messagingFacts;
					notifyAgentToolResult(options?.onAgentToolResult, toolName, observerResult, resultIsError);
					runAgentHarnessAfterToolCallHook({
						toolName,
						toolCallId: call.callId,
						...toolResultHookContext,
						startArgs: executedArgs,
						result,
						startedAt
					});
					presentTerminal(toolName, result, resultIsError);
					const terminalType = resultFailureKind === "blocked" ? "blocked" : resultIsError || resultFailureKind ? "error" : "completed";
					const contentItems = convertToolContents(result.content, toolResultMaxChars);
					const deliveredFrameImages = contentItems.filter((item) => item.type === "inputImage");
					const finalFrameImageIdentity = computerFrameImageIdentity(result.content);
					if (toolName === "computer" && params.computerContextEpoch?.frameToolCallId === call.callId && (deliveredFrameImages.length !== 1 || finalFrameImageIdentity === void 0 || finalFrameImageIdentity !== params.computerContextEpoch.frameImageIdentity)) invalidateCodexComputerFrame(params.computerContextEpoch);
					const response = {
						contentItems,
						success: !resultIsError,
						diagnosticTerminalType: terminalType,
						diagnosticTerminalReason: resultFailureKind === "blocked" ? void 0 : resultFailureKind,
						transcriptDetails: asOptionalRecord(sanitizeToolResult(result))?.details
					};
					const sourceReply = resolveCodexToolResultSourceReply({
						canDeliverSourceReply: toolEntry.tool.canDeliverSourceReply,
						toolName,
						call,
						resultIsError,
						rawResult,
						result,
						deliveredSourceReply,
						executedArgs,
						finalByDefault: params.hookContext?.messageToolFinalByDefault,
						runId: toolResultHookContext.runId,
						response
					});
					const autoDeliveryTtsMediaUrls = getCoreTtsToolResultMediaUrls(rawResult);
					recordAgentHarnessToolResultTelemetry({
						extractSourceReplyPayload: extractMessagingToolSourceReplyPayload,
						collectMessagingMediaUrls: collectAgentHarnessMessagingMediaUrls,
						resolveMessagingMediaSourceUrls: (mediaUrls) => resolveCodexMediaSourceUrls(mediaUrls, preparedMessageMedia?.sourcePathsByStagedPath),
						toolName,
						args: executedArgs,
						result,
						mediaTrustResult: telemetryRawResult,
						telemetry,
						signal,
						isError: resultIsError,
						messagingDelivered,
						mediaDeliveryConfirmed,
						autoDeliveryTtsMediaUrls,
						coreTtsToolResult: autoDeliveryTtsMediaUrls?.length ? rawResult : void 0,
						messagingTarget: confirmedMessagingTarget,
						sourceReplyFinal: sourceReply.final,
						trustedLocalMediaToolNames: pluginLocalMediaTrustByToolName.get(toolName)
					});
					if (deliveredSourceReply || sourceReply.toolConfirmed) telemetry.didDeliverSourceReplyViaMessageTool = true;
					const asyncStarted = isAsyncStartedToolResult(rawResult) || isAsyncStartedToolResult(result);
					response.asyncStarted = asyncStarted || void 0;
					const replaySafe = executionBoundary.executionPrevented || !asyncStarted && isReplaySafeToolInstance(toolEntry.tool) && isReplaySafeToolCall(toolName, executedArgs);
					copyInternalToolResultState(rawResult, response);
					response.executedArguments = executedArgs;
					response.executionStarted = executionBoundary.executionStarted;
					response.replaySafe = replaySafe;
					response.sideEffectEvidence = !replaySafe || void 0;
					return response;
				},
				onError: ({ error, boundary: executionBoundary, executedArguments: executedArgs, startedAt }) => {
					if (toolName === "computer" && params.computerContextEpoch?.frameToolCallId === call.callId) invalidateCodexComputerFrame(params.computerContextEpoch);
					const executionDisposition = getBeforeToolCallFailureDisposition(error) ?? (signal.aborted ? resolveCodexToolAbortTerminalReason(signal) : resolveToolExecutionErrorKind(error));
					const errorMessage = formatToolExecutionErrorMessage(error, "OpenClaw dynamic tool call failed.");
					const operatorHint = readToolOperatorHint(error);
					if (operatorHint) embeddedAgentLog.error(`[tools] ${toolName} failed: ${operatorHint}`);
					executionBoundary.consumeBlocked();
					const failedResult = failedToolResult(errorMessage, executionDisposition);
					presentTerminal(toolName, failedResult, true);
					notifyAgentToolResult(options?.onAgentToolResult, toolName, failedResult, true);
					runAgentHarnessAfterToolCallHook({
						toolName,
						toolCallId: call.callId,
						...toolResultHookContext,
						startArgs: executedArgs,
						error: errorMessage,
						startedAt
					});
					const replaySafe = !executionBoundary.didStartExecution || executionBoundary.executionPrevented || isReplaySafeToolInstance(toolEntry.tool) && isReplaySafeToolCall(toolName, executedArgs);
					return {
						contentItems: [{
							type: "inputText",
							text: errorMessage
						}],
						success: false,
						diagnosticTerminalType: executionDisposition === "blocked" ? "blocked" : "error",
						diagnosticTerminalReason: executionDisposition === "blocked" ? void 0 : executionDisposition,
						executedArguments: executedArgs,
						executionStarted: executionBoundary.executionStarted,
						replaySafe,
						sideEffectEvidence: executionBoundary.didStartExecution && !replaySafe || void 0,
						terminate: finalSourceReplyDelivered || void 0,
						finalSourceReplyDelivered: finalSourceReplyDelivered || void 0
					};
				}
			});
		}
	};
}
/** Applies the exact schema and hook-wrapper projection used by the executable Codex bridge. */
function projectCodexExecutableDynamicTools(params) {
	return { availableTools: finalizeCodexToolAvailability(projectCodexExecutableDynamicToolSurface(params.tools, params.hookContext).tools).tools.map((entry) => entry.tool) };
}
function notifyAgentToolResult(observer, toolName, result, isError) {
	try {
		observer?.({
			toolName,
			result: sanitizeToolResult(result),
			isError
		});
	} catch (error) {
		const message = formatToolExecutionErrorMessage(error, "Unknown error");
		embeddedAgentLog.warn(`onAgentToolResult handler failed: tool=${toolName} error=${message}`);
	}
}
function reportQuarantinedDynamicTools(params) {
	if (params.tools.length === 0) return;
	embeddedAgentLog.warn(`codex app-server quarantined ${params.tools.length} unsupported dynamic tool ${params.tools.length === 1 ? "definition" : "definitions"}: ${params.tools.map((tool) => tool.tool).join(", ")}; retained ${params.availableToolCount} available and ${params.registeredToolCount} registered tools`, {
		tools: params.tools.map(({ tool, violations }) => ({
			tool,
			violations
		})),
		availableToolCount: params.availableToolCount,
		registeredToolCount: params.registeredToolCount
	});
	for (const tool of params.tools) emitTrustedDiagnosticEvent({
		type: "tool.execution.blocked",
		agentId: params.hookContext?.agentId,
		runId: params.hookContext?.runId,
		sessionId: params.hookContext?.sessionId,
		sessionKey: params.hookContext?.sessionKey,
		toolName: tool.tool,
		deniedReason: "unsupported_tool_schema",
		reason: tool.violations.join(", ")
	});
}
function toToolResultHookContext(ctx) {
	const { agentId, sessionId, sessionKey, runId, channelId } = ctx ?? {};
	return {
		...agentId && { agentId },
		...sessionId && { sessionId },
		...sessionKey && { sessionKey },
		...runId && { runId },
		...channelId && { channelId }
	};
}
function isAsyncStartedToolResult(result) {
	const details = result.details;
	return isRecord(details) && details.async === true && details.status === "started";
}
export { CodexNativeToolLifecycleProjector as _, handleCodexAppServerApprovalRequest as a, buildCodexParentLocalInstructions as c, buildTurnStartParams as d, ensureCodexSandboxExecServerEnvironment as f, createCodexRemoteWorkspaceFileReader as g, invalidateCodexComputerFrame as h, createCodexDynamicToolDiagnostics as i, buildCodexTemporalAdditionalContext as l, releaseCodexSandboxExecServerEnvironment as m, projectCodexExecutableDynamicTools as n, createCodexNativePreToolUseFailureBuffer as o, readCodexPlacementWorkspaceIdentity as p, routeCodexAppServerElicitationRequest as r, buildCodexHistoryProvenancePrefix as s, createCodexDynamicToolBridge as t, buildTurnCollaborationMode as u };
