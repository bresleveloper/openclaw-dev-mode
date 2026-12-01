import { t as __exportAll } from "./rolldown-runtime-nwUcYXjP.mjs";
import { a as mergeSlackAccountConfig, c as resolveSlackAccountAllowFrom, g as resolveSlackBotToken, h as resolveSlackAppToken, l as resolveSlackAccountDmPolicy, m as formatSlackBotTokenIdentityWarning, o as resolveDefaultSlackAccountId, p as resolveSlackReplyToMode, s as resolveSlackAccount } from "./accounts-EaPP0fFY.mjs";
import { a as parseSlackTarget, n as formatSlackTarget } from "./target-parsing-DwYAP3ts.mjs";
import { $t as isSlackExecApprovalAuthorizedSender, C as resolveSlackConversationBindingRouteAsync, Gt as normalizeSlackSlug, J as isSlackCallbackActionId, Kt as resolveSlackAllowListMatch, Ot as escapeSlackMrkdwn, Q as decodeSlackQuestionAction, R as truncateSlackText, Ut as allowListMatches, Vt as isSlackPluginApprovalAuthorizedSender, Wt as normalizeSlackAllowOwnerEntry, X as isSlackQuestionActionId, Zt as registerSlackInstallationState, b as resolveSlackAgentRoute, c as slackIngressIdentity, ct as buildSlackCompleteBlocksFallbackText, et as resolveSlackQuestionAction, g as formatSlackError, i as setSlackSessionStatus, kt as isSlackAnyNativeApprovalClientEnabled, l as buildSlackChannelIdCandidates, m as setSlackChannelPolicyBindings, nt as decodeSlackApprovalAction, o as createSlackIngressSubject, q as isSlackApprovalActionId, qt as resolveSlackUserAllowListForTeam, r as renameSlackSession, v as qualifySlackConversationId, wt as SLACK_TEXT_LIMIT, x as normalizeSlackRouteBindingConfig, y as qualifySlackRoutePeerId } from "./probe-BHqvMbno.mjs";
import { a as createSlackStartupAuthClient, b as resolveSlackWebClientOptions, d as getOrCreateWeakOwnerMap, f as pruneExpiredMapEntries, l as getSlackListenerWriteClient, m as writeLruMapEntry, p as readLruMapEntry, s as createSlackWebClient, t as collectSlackCursorPages, v as resolveSlackLookupClientOptions, y as resolveSlackMonitorDispatchers } from "./cursor-pages-jVn3Vkfi.mjs";
import { t as DEFAULT_SLACK_SUGGESTED_PROMPTS } from "./channel-meta-C5vsCo3a.mjs";
import { C as hasSlackTableBlock, E as resolveSlackMessageText$1, S as hasSlackMessageTableBlock, T as resolveSlackBlocksText, f as readSlackMessages, v as isGovSlackClient, w as isSlackUnfurlAttachment, x as formatSlackFileReferenceList, y as saveRemoteMedia } from "./actions-BNOabmV6.mjs";
import { f as requireSlackPostMessageTimestamp, p as buildSlackMessageIdentityPayload, r as setSlackDefaultSendIdentity } from "./send-kGJWQtLk.mjs";
import { n as getSlackRuntime, t as getOptionalSlackRuntime } from "./runtime-C6HKn7Av.mjs";
import { t as normalizeSlackWebhookPath } from "./paths-CQZI_5WY.mjs";
import { n as resolveSlackChannelConfig, r as resolveSlackChannelLabel, t as isSlackChannelAllowedByPolicy } from "./policy-klXrk5vE.mjs";
import { t as resolveSlackChannelAllowlist } from "./resolve-channels-CF2JME9q.mjs";
import { t as resolveSlackUserAllowlist } from "./resolve-users-DDcCAjH1.mjs";
import { n as runSlackApprovalMessageUpdate, t as hasSlackApprovalControl } from "./approval-message-updates-Bx2u_5-z.mjs";
import { normalizeAccountId } from "openclaw/plugin-sdk/account-resolution";
import { normalizeResolvedSecretInputString } from "openclaw/plugin-sdk/secret-input";
import { asNonArrayRecord, asOptionalObjectRecord, asOptionalRecord, isRecord, normalizeLowercaseStringOrEmpty, normalizeOptionalLowercaseString, normalizeOptionalString, normalizeStringEntries, normalizeUniqueTrimmedStringList, readNonBlankString } from "openclaw/plugin-sdk/string-coerce-runtime";
import { normalizeAccountId as normalizeAccountId$1, normalizeMainKey, resolveAccountEntry, resolveAgentIdFromSessionKey, resolveAgentRoute, resolveThreadSessionKeys } from "openclaw/plugin-sdk/routing";
import { createChannelIngressError, createChannelIngressMonitor, waitUntilAbort } from "openclaw/plugin-sdk/channel-outbound";
import { createChannelPairingChallengeIssuer } from "openclaw/plugin-sdk/channel-pairing";
import { createLazyRuntimeModule, createLazyRuntimeSurface } from "openclaw/plugin-sdk/lazy-runtime";
import { computeBackoff, createNonExitingRuntime, createSubsystemLogger, danger, getChildLogger, logVerbose, shouldLogVerbose, sleepWithAbort, warn } from "openclaw/plugin-sdk/runtime-env";
import { chunkItems } from "openclaw/plugin-sdk/text-chunking";
import { CHANNEL_APPROVAL_NATIVE_RUNTIME_CONTEXT_CAPABILITY } from "openclaw/plugin-sdk/approval-handler-adapter-runtime";
import { normalizeStringEntriesLower } from "openclaw/plugin-sdk/string-normalization-runtime";
import { addAllowlistUserEntriesFromConfigEntry, buildAllowlistResolutionSummary, formatAllowlistMatchMeta, mergeAllowlist, patchAllowlistUsersInConfigEntries, summarizeMapping } from "openclaw/plugin-sdk/allow-from";
import { createStaleWhileRevalidateCache, pruneMapToMaxSize } from "openclaw/plugin-sdk/collection-runtime";
import { asFiniteNumberInRange, parseStrictFiniteNumber, resolvePromptHistoryLimit, timestampMsToIsoString } from "openclaw/plugin-sdk/number-runtime";
import { parseExecApprovalCommandText } from "openclaw/plugin-sdk/approval-reply-runtime";
import { truncateUtf16Safe, withTimeout } from "openclaw/plugin-sdk/text-utility-runtime";
import { WebAPIHTTPError, WebAPIPlatformError, WebAPIRateLimitedError, WebAPIRequestError, WebClient } from "@slack/web-api";
import { classifyTransientNetworkErrorCode } from "openclaw/plugin-sdk/retry-runtime";
import { resolveRuntimeConversationBindingRouteAsync } from "openclaw/plugin-sdk/conversation-binding-runtime";
import { readChannelIngressStoreAllowFromForDmPolicy } from "openclaw/plugin-sdk/channel-ingress-runtime";
import { collectErrorGraphCandidates, extractErrorCode, formatErrorMessage, isApprovalNotFoundError, readErrorName, toErrorObject } from "openclaw/plugin-sdk/error-runtime";
import { resolveTextChunkLimit } from "openclaw/plugin-sdk/reply-chunking";
import { buildChannelMetadata } from "openclaw/plugin-sdk/security-runtime";
import { createDeferred } from "openclaw/plugin-sdk/extension-shared";
import { createDedupeCache } from "openclaw/plugin-sdk/dedupe-runtime";
import { buildPluginBindingResolvedText, parsePluginBindingApprovalCustomId, resolvePluginConversationBindingApproval, upsertChannelPairingRequest } from "openclaw/plugin-sdk/conversation-runtime";
import { resolveNativeCommandsEnabled, resolveNativeSkillsEnabled } from "openclaw/plugin-sdk/native-command-config-runtime";
import { resolveDefaultGroupPolicy, resolveOpenProviderRuntimeGroupPolicy, warnMissingProviderGroupPolicyFallbackOnce } from "openclaw/plugin-sdk/runtime-group-policy";
import { captureRuntimeConfigAsyncReader, createRuntimeConfigReader } from "openclaw/plugin-sdk/runtime-config-snapshot";
import { registerChannelRuntimeContext } from "openclaw/plugin-sdk/channel-runtime-context";
import { isDangerousNameMatchingEnabled } from "openclaw/plugin-sdk/dangerous-name-runtime";
import { channelBlockedPatch, channelReadyPatch } from "openclaw/plugin-sdk/gateway-runtime";
import { getConversationSessionAsync, getSessionEntryAsync, resolveStorePath } from "openclaw/plugin-sdk/session-store-runtime";
import { enqueueRoutedSystemEvent } from "openclaw/plugin-sdk/system-event-runtime";
import { resolveChannelConfigWrites } from "openclaw/plugin-sdk/channel-config-writes";
import { mutateConfigFile, readConfigFileSnapshotForWrite } from "openclaw/plugin-sdk/config-mutation";
import { agentControlText } from "openclaw/plugin-sdk/agent-control-runtime";
import { resolveApprovalOverGateway } from "openclaw/plugin-sdk/approval-gateway-runtime";
import { formatApprovalDecisionLabel } from "openclaw/plugin-sdk/approval-runtime";
import { buildCommandTextFromArgs, findCommandByNativeName, formatCommandArgMenuTitle, listNativeCommandSpecsForConfig, parseCommandArgs, prepareSkillCommandsForAgents, resolveCommandArgMenuAsync, resolveCommandAuthorizationAsync, resolveEffectiveAgentRuntime, resolveNativeCommandSessionTargets, resolveStoredModelOverrideAsync } from "openclaw/plugin-sdk/command-auth-native";
import { createChannelInteractiveDispatcher } from "openclaw/plugin-sdk/plugin-runtime";
import { reportChannelRoomJoin } from "openclaw/plugin-sdk/channel-join-intro-runtime";
import { captureSessionEntryCurrentCheckAsync } from "openclaw/plugin-sdk/session-binding-runtime";
import { loadCommandArgMenuModelCatalog } from "openclaw/plugin-sdk/command-surface";
import { mergeNativeCommandSpecs } from "openclaw/plugin-sdk/native-command-registry";
import { generateSecureToken } from "openclaw/plugin-sdk/secure-random-runtime";
import { resolveDefaultModelForAgent } from "openclaw/plugin-sdk/agent-runtime";
import { finished } from "node:stream/promises";
import { beginWebhookRequestPipelineOrReject, createWebhookInFlightLimiter, readWebhookBodyOrReject } from "openclaw/plugin-sdk/webhook-request-guards";
import { registerPluginHttpRoute } from "openclaw/plugin-sdk/webhook-targets";
import { createChannelInboundDebouncer, resolveInboundDebounceMs, shouldDebounceTextInbound } from "openclaw/plugin-sdk/channel-inbound";
import { createChannelReplayGuard, runClaimableDedupeClaimLoop } from "openclaw/plugin-sdk/persistent-dedupe";
// extensions/slack/src/monitor/commands.ts
/**
* Strip Slack mentions (<@U123>, <@U123|name>) so command detection works on
* normalized text. Use in both prepare and debounce gate for consistency.
*/
function stripSlackMentionsForCommandDetection(text) {
	const body = text.replace(/<@[^>]+>/g, " ").trim();
	return body.startsWith("/") && /[\r\n]/.test(body) ? body : body.replace(/\s+/g, " ");
}
function normalizeSlackSlashCommandName(raw) {
	return raw.replace(/^\/+/, "");
}
function resolveSlackSlashCommandConfig(raw) {
	const name = normalizeSlackSlashCommandName(normalizeOptionalString(raw?.name) ?? "openclaw") || "openclaw";
	return {
		enabled: raw?.enabled === true,
		name,
		sessionPrefix: normalizeOptionalString(raw?.sessionPrefix) ?? "slack:slash",
		ephemeral: raw?.ephemeral !== false
	};
}
function buildSlackSlashCommandMatcher(name) {
	const escaped = normalizeSlackSlashCommandName(name).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	return new RegExp(`^/?${escaped}$`);
}
// extensions/slack/src/monitor/approval-runtime-context.ts
function registerSlackApprovalRuntimeContext(params) {
	const approvalContext = {
		app: params.app,
		config: params.config,
		resolveClient: params.resolveClient,
		...params.identity.kind === "workspace" ? { workspaceTeamId: params.identity.teamId } : {},
		...params.identity.kind === "enterprise" ? { enterprise: { enterpriseId: params.identity.enterpriseId } } : {}
	};
	registerChannelRuntimeContext({
		channelRuntime: params.channelRuntime,
		channelId: "slack",
		accountId: params.accountId,
		capability: CHANNEL_APPROVAL_NATIVE_RUNTIME_CONTEXT_CAPABILITY,
		context: approvalContext,
		abortSignal: params.abortSignal
	});
}
// extensions/slack/src/monitor/assistant-thread-context.ts
const SLACK_ASSISTANT_THREAD_CONTEXT_METADATA_EVENT = "assistant_thread_context";
const SLACK_ASSISTANT_CONTEXT_TTL_MS = 864e5;
const SLACK_ASSISTANT_CONTEXT_CLEANUP_INTERVAL_MS = 6e5;
function buildSlackAssistantThreadMetadata(context) {
	const eventPayload = {};
	if (context.channelId) eventPayload.channel_id = context.channelId;
	if (context.teamId) eventPayload.team_id = context.teamId;
	if (context.enterpriseId) eventPayload.enterprise_id = context.enterpriseId;
	return {
		event_type: SLACK_ASSISTANT_THREAD_CONTEXT_METADATA_EVENT,
		event_payload: eventPayload
	};
}
function parseSlackAssistantThreadMetadata(value) {
	const metadata = asOptionalRecord(value);
	if (metadata?.event_type !== SLACK_ASSISTANT_THREAD_CONTEXT_METADATA_EVENT) return;
	const payload = asOptionalRecord(metadata.event_payload);
	if (!payload) return;
	return {
		channelId: normalizeOptionalString(payload.channel_id),
		teamId: normalizeOptionalString(payload.team_id),
		enterpriseId: normalizeOptionalString(payload.enterprise_id)
	};
}
async function readSlackAssistantThreadContext(params) {
	const response = await params.client.conversations.replies({
		channel: params.channelId,
		ts: params.threadTs,
		include_all_metadata: true,
		limit: 4
	});
	for (const message of response.messages ?? []) {
		const context = parseSlackAssistantThreadMetadata(message.metadata);
		if (context) return {
			assistantChannelId: params.channelId,
			threadTs: params.threadTs,
			...context
		};
	}
}
function createSlackAssistantThreadContextStore(params) {
	const contexts = /* @__PURE__ */ new Map();
	let lastCleanupAt = Date.now();
	const get = (channelId, threadTs, eventScope) => {
		if (!channelId || !threadTs) return;
		const key = buildContextKey(params.accountId, channelId, threadTs, eventScope);
		const entry = contexts.get(key);
		if (!entry) return;
		if (Date.now() - entry.updatedAt > SLACK_ASSISTANT_CONTEXT_TTL_MS) {
			contexts.delete(key);
			return;
		}
		return entry;
	};
	const save = (context, eventScope) => {
		const now = Date.now();
		if (now - lastCleanupAt >= SLACK_ASSISTANT_CONTEXT_CLEANUP_INTERVAL_MS) {
			lastCleanupAt = now;
			const cutoff = now - SLACK_ASSISTANT_CONTEXT_TTL_MS;
			for (const [key, entry] of contexts) if (entry.updatedAt < cutoff) contexts.delete(key);
		}
		contexts.set(buildContextKey(params.accountId, context.assistantChannelId, context.threadTs, eventScope), {
			...context,
			updatedAt: now
		});
	};
	return {
		get,
		save
	};
}
function buildContextKey(accountId, channelId, threadTs, eventScope) {
	const key = `${channelId}:${threadTs}`;
	return eventScope ? `${accountId}:${eventScope.teamId}:${key}` : key;
}
// extensions/slack/src/monitor/channel-type.ts
function inferSlackChannelType(channelId) {
	const trimmed = channelId?.trim();
	if (!trimmed) return;
	if (trimmed.startsWith("D")) return "im";
	if (trimmed.startsWith("C")) return "channel";
	if (trimmed.startsWith("G")) return "group";
}
function parseSlackChannelType(channelType) {
	const normalized = normalizeOptionalLowercaseString(channelType);
	if (normalized === "im" || normalized === "mpim" || normalized === "channel" || normalized === "group") return normalized;
}
function normalizeSlackChannelType(channelType, channelId) {
	const normalized = parseSlackChannelType(channelType);
	const inferred = inferSlackChannelType(channelId);
	if (normalized && inferred !== "im") return normalized;
	return inferred ?? "channel";
}
function resolveSlackChatType(channelType) {
	if (channelType === "im") return "direct";
	if (channelType === "mpim") return "group";
	return "channel";
}
// extensions/slack/src/monitor/enterprise-install.ts
const SLACK_CHANNEL_ID_RE = /^[CDG][A-Z0-9]{8,}$/;
const SLACK_USER_ID_RE = /^[BUW][A-Z0-9]{8,}$/;
function isWorkspaceScopedSlackChannelEntry(value, options) {
	if (typeof value !== "string") return false;
	const normalized = value.trim();
	if (normalized === "*") return options?.allowWildcard === true;
	return isWorkspaceQualifiedSlackTarget(normalized, "channel");
}
function isStableSlackAllowlistUserEntry(value) {
	if (typeof value !== "string") return false;
	const normalized = value.trim();
	if (normalized === "*") return true;
	if (isWorkspaceQualifiedSlackTarget(normalized, "user")) return true;
	const prefixed = /^(?:slack|user):([BUW][A-Z0-9]{8,})$/.exec(normalized);
	return Boolean(prefixed?.[1]) || SLACK_USER_ID_RE.test(normalized);
}
function isStableSlackToolsBySenderEntry(value) {
	if (typeof value !== "string") return false;
	const normalized = value.trim();
	if (normalized === "*") return true;
	const senderId = /^(?:id:|channel:slack:)(.+)$/.exec(normalized)?.[1];
	return senderId !== void 0 && SLACK_USER_ID_RE.test(senderId);
}
function assertStableEntries(params) {
	const invalid = params.values?.find((value) => !params.predicate(value));
	if (invalid !== void 0) throw new Error(`Slack Enterprise Grid org installs require stable Slack IDs in ${params.path}; invalid entry ${JSON.stringify(invalid)}`);
}
function isWorkspaceQualifiedSlackTarget(value, kind) {
	if (typeof value !== "string") return false;
	try {
		const target = parseSlackTarget(value);
		const idPattern = kind === "channel" ? SLACK_CHANNEL_ID_RE : SLACK_USER_ID_RE;
		return target?.kind === kind && /^T[A-Z0-9]{8,}$/.test(target.teamId ?? "") && idPattern.test(target.id);
	} catch {
		return false;
	}
}
/** Validate every policy surface that would otherwise require name resolution. */
function assertEnterpriseSlackPolicyConfig(params) {
	const { config, accountId } = params;
	if (config.dangerouslyAllowNameMatching === true) throw new Error(`Slack Enterprise Grid org account "${accountId}" cannot use dangerouslyAllowNameMatching`);
	assertStableEntries({
		values: config.mentionPatterns?.allowIn,
		path: `channels.slack.accounts.${accountId}.mentionPatterns.allowIn`,
		predicate: (value) => isWorkspaceQualifiedSlackTarget(value, "channel")
	});
	assertStableEntries({
		values: config.mentionPatterns?.denyIn,
		path: `channels.slack.accounts.${accountId}.mentionPatterns.denyIn`,
		predicate: (value) => isWorkspaceQualifiedSlackTarget(value, "channel")
	});
	assertStableEntries({
		values: config.allowFrom,
		path: `channels.slack.accounts.${accountId}.allowFrom`,
		predicate: isStableSlackAllowlistUserEntry
	});
	assertStableEntries({
		values: config.dm?.groupChannels,
		path: `channels.slack.accounts.${accountId}.dm.groupChannels`,
		predicate: (value) => isWorkspaceScopedSlackChannelEntry(value)
	});
	if (config.reactionNotifications === "allowlist") assertStableEntries({
		values: config.reactionAllowlist,
		path: `channels.slack.accounts.${accountId}.reactionAllowlist`,
		predicate: isStableSlackAllowlistUserEntry
	});
	for (const [channelKey, channel] of Object.entries(config.channels ?? {})) {
		if (!isWorkspaceScopedSlackChannelEntry(channelKey, { allowWildcard: true })) throw new Error(`Slack Enterprise Grid org installs require stable Slack channel IDs with workspace scope; invalid channels key ${JSON.stringify(channelKey)}`);
		assertStableEntries({
			values: channel?.users,
			path: `channels.slack.accounts.${accountId}.channels.${channelKey}.users`,
			predicate: isStableSlackAllowlistUserEntry
		});
		assertStableEntries({
			values: Object.keys(channel?.toolsBySender ?? {}),
			path: `channels.slack.accounts.${accountId}.channels.${channelKey}.toolsBySender`,
			predicate: isStableSlackToolsBySenderEntry
		});
	}
}
function assertEnterpriseSlackBindingsAreWorkspaceQualified(params) {
	const accountId = normalizeAccountId(params.accountId);
	const defaultAccountId = normalizeAccountId(resolveDefaultSlackAccountId(params.cfg));
	const configured = params.cfg.bindings?.filter((binding) => {
		if (binding.match.channel.trim().toLowerCase() !== "slack") return false;
		const bindingAccountId = binding.match.accountId?.trim();
		return bindingAccountId === "*" || (bindingAccountId ? normalizeAccountId(bindingAccountId) === accountId : accountId === defaultAccountId);
	});
	for (const binding of configured ?? []) {
		if (binding.type === "acp") throw new Error(`Slack Enterprise Grid org account "${params.accountId}" cannot use configured ACP bindings because current-conversation bindings are not workspace-qualified`);
		const peerId = binding.match.peer?.id.trim();
		if (!peerId || peerId === "*") {
			if (/^T[A-Z0-9]{8,}$/.test(binding.match.teamId?.trim() ?? "")) continue;
			throw new Error(`Slack Enterprise Grid org account "${params.accountId}" requires match.teamId on configured Slack bindings without a workspace-qualified peer`);
		}
		let target;
		try {
			target = parseSlackTarget(peerId);
		} catch {
			target = void 0;
		}
		const expectedKind = binding.match.peer?.kind === "direct" ? "user" : "channel";
		if (!target?.teamId || !isWorkspaceQualifiedSlackTarget(peerId, expectedKind)) throw new Error(`Slack Enterprise Grid org account "${params.accountId}" requires configured Slack binding peers to use team:<team-id>:channel:<channel-id> or team:<team-id>:user:<user-id>`);
		const matchTeamId = binding.match.teamId?.trim();
		if (matchTeamId && matchTeamId.toLowerCase() !== target.teamId.toLowerCase()) throw new Error(`Slack Enterprise Grid org account "${params.accountId}" has conflicting workspace IDs in configured Slack binding match.teamId and peer.id`);
	}
}
function resolveSlackInstallationIdentity(params) {
	const auth = params.auth;
	if (!auth) return {
		kind: "degraded",
		reason: "auth_test_failed"
	};
	const isEnterpriseInstall = auth.is_enterprise_install === true;
	const apiAppId = normalizeOptionalString(auth.app_id);
	const enterpriseId = normalizeOptionalString(auth.enterprise_id);
	const transportApiAppId = normalizeOptionalString(params.transportApiAppId);
	if (isEnterpriseInstall) {
		if (!enterpriseId) throw new Error("Slack org-wide auth.test returned no enterprise_id");
		if (apiAppId && transportApiAppId && apiAppId !== transportApiAppId) throw new Error(`Slack token mismatch: bot token app_id=${apiAppId} but transport app_id=${transportApiAppId}`);
		const effectiveApiAppId = apiAppId ?? transportApiAppId;
		return {
			kind: "enterprise",
			...effectiveApiAppId ? { apiAppId: effectiveApiAppId } : {},
			enterpriseId
		};
	}
	const teamId = normalizeOptionalString(auth.team_id);
	if (!teamId) throw new Error("Slack workspace auth.test returned no team_id");
	const teamName = normalizeOptionalString(auth.team);
	const workspaceApiAppId = apiAppId ?? transportApiAppId;
	return {
		kind: "workspace",
		teamId,
		...teamName ? { teamName } : {},
		...workspaceApiAppId ? { apiAppId: workspaceApiAppId } : {},
		...enterpriseId ? { enterpriseId } : {}
	};
}
function resolveSlackIdentityHealth(params) {
	const lastError = normalizeOptionalString(params.authTestError) ?? normalizeOptionalString(params.authIdentityWarning) ?? (params.installationIdentity.kind === "degraded" || !params.botUserId.trim() ? "slack bot identity unavailable" : void 0);
	return lastError ? {
		lifecycle: "blocked",
		lastError
	} : {
		lifecycle: "ready",
		lastError: null
	};
}
// extensions/slack/src/monitor/reconnect-policy.ts
const SLACK_AUTH_ERROR_RE = /account_inactive|invalid_auth|token_revoked|token_expired|not_authed|org_login_required|team_access_not_granted|user_removed_from_team|team_disabled|missing_scope|cannot_find_service|invalid_token/i;
const SLACK_DEFINITIVE_AUTH_ERROR_RE = /account_inactive|token_revoked|token_expired|not_authed|org_login_required|team_access_not_granted|user_removed_from_team|team_disabled|missing_scope|cannot_find_service|invalid_token/i;
/** Consecutive isolated invalid_auth failures before the channel turns terminal. */
const SLACK_ISOLATED_INVALID_AUTH_TERMINAL_LIMIT = 3;
const SLACK_SOCKET_RECONNECT_POLICY = {
	initialMs: 2e3,
	maxMs: 3e4,
	factor: 1.8,
	jitter: .25
};
const SLACK_SOCKET_SHARED_CONNECTION_DOCS_URL = "https://docs.slack.dev/apis/events-api/using-socket-mode#using-multiple-connections";
const SLACK_SOCKET_HELLO_MARKER = Buffer.from("\"hello\"");
function isBufferArray(value) {
	return Array.isArray(value) && value.every((entry) => Buffer.isBuffer(entry));
}
function resolveSlackSocketModeConnectionCount(message) {
	const buffer = typeof message === "string" ? Buffer.from(message) : Buffer.isBuffer(message) ? message : message instanceof ArrayBuffer ? Buffer.from(message) : isBufferArray(message) ? Buffer.concat(message) : void 0;
	if (!buffer?.includes(SLACK_SOCKET_HELLO_MARKER)) return;
	let payload;
	try {
		payload = JSON.parse(buffer.toString("utf8"));
	} catch {
		return;
	}
	const count = isRecord(payload) && payload.type === "hello" ? payload.num_connections : void 0;
	return typeof count === "number" && Number.isSafeInteger(count) && count >= 0 ? count : void 0;
}
function formatSlackSocketModeSharedConnectionWarning(activeConnections) {
	return [
		`slack socket mode reports ${activeConnections} active connections for this Slack app`,
		"Slack may deliver each event to any one connection",
		"check that every OpenClaw gateway sharing this app has equivalent routing and authorization, or use a separate Slack app per gateway, one relay ingress, or HTTP Request URLs behind a load balancer",
		`See ${SLACK_SOCKET_SHARED_CONNECTION_DOCS_URL}`
	].join("; ");
}
function registerSlackSocketModeConnectionDiagnostics(params) {
	const emitter = params.client;
	let hasWarned = false;
	const listener = (message, isBinary) => {
		if (isBinary === true || hasWarned) return;
		const activeConnections = resolveSlackSocketModeConnectionCount(message);
		if (activeConnections === void 0 || activeConnections <= 1) return;
		hasWarned = true;
		params.onSharedConnection(activeConnections);
	};
	emitter.on("ws_message", listener);
	return () => {
		emitter.off("ws_message", listener);
	};
}
function waitForSlackSocketDisconnect(emitter, abortSignal) {
	return new Promise((resolve) => {
		const disconnectListener = () => resolveOnce({ event: "disconnect" });
		const startFailListener = (error) => resolveOnce({
			event: "unable_to_socket_mode_start",
			error
		});
		const abortListener = () => resolveOnce({ event: "disconnect" });
		const cleanup = () => {
			emitter.off("disconnected", disconnectListener);
			emitter.off("unable_to_socket_mode_start", startFailListener);
			abortSignal?.removeEventListener("abort", abortListener);
		};
		const resolveOnce = (value) => {
			cleanup();
			resolve(value);
		};
		emitter.on("disconnected", disconnectListener);
		emitter.on("unable_to_socket_mode_start", startFailListener);
		abortSignal?.addEventListener("abort", abortListener, { once: true });
	});
}
/**
* Detect permanent Slack account and credential failures.
* Transient request and HTTP failures stay in OpenClaw's reconnect loop.
*/
function isNonRecoverableSlackAuthError(error) {
	return SLACK_AUTH_ERROR_RE.test(formatSlackError(error, ""));
}
/** Terminal, retryable-isolated, or undefined (not auth-shaped) for this failure. */
function nextSlackAuthFailureState(error, consecutiveInvalidAuth) {
	if (error && isIsolatedInvalidAuthSlackError(error)) {
		const next = consecutiveInvalidAuth + 1;
		return next >= SLACK_ISOLATED_INVALID_AUTH_TERMINAL_LIMIT ? {
			decision: "terminal",
			consecutiveInvalidAuth: next
		} : {
			decision: "retry-isolated",
			consecutiveInvalidAuth: next
		};
	}
	return {
		decision: error && isNonRecoverableSlackAuthError(error) ? "terminal" : void 0,
		consecutiveInvalidAuth
	};
}
/** Isolated invalid_auth: auth-shaped, but not a definitive credential verdict. */
function isIsolatedInvalidAuthSlackError(error) {
	const text = formatSlackError(error, "");
	return /invalid_auth/i.test(text) && !SLACK_DEFINITIVE_AUTH_ERROR_RE.test(text);
}
// extensions/slack/src/monitor/provider-support.ts
const OPENCLAW_SLACK_CLIENT_PING_TIMEOUT_MS = 15e3;
const OPENCLAW_SLACK_SOCKET_START_FAILED_EVENT = "unable_to_socket_mode_start";
const SLACK_SOCKET_PONG_TIMEOUT_WARNING_PREFIX = "A pong wasn't received from the server";
const SLACK_SOCKET_PING_TIMEOUT_WARNING_PREFIX = "A ping wasn't received from the server";
const SLACK_SOCKET_LOG_LEVEL_IGNORED_WARNING_RE = /^The logLevel given to .+ was ignored as you also gave logger$/;
const SLACK_SOCKET_FOREIGN_DIAGNOSTICS_WARNING_RE = /^Received unexpected (?:ping|pong) diagnostics message format$/;
function isConstructorFunction(value) {
	return typeof value === "function";
}
function installSlackNativeReconnectFailureObserver(receiver) {
	const client = receiver.client;
	const start = Reflect.get(client, "start");
	const receiverStart = Reflect.get(receiver, "start");
	let receiverStarting = false;
	Reflect.set(receiver, "start", function startReceiver() {
		receiverStarting = true;
		try {
			return receiverStart.call(this);
		} finally {
			receiverStarting = false;
		}
	});
	Reflect.set(client, "start", function startSocket() {
		const attempt = start.call(this);
		if (receiverStarting) return attempt;
		return attempt.catch((error) => {
			if (!Reflect.get(this, "shuttingDown")) this.emit(OPENCLAW_SLACK_SOCKET_START_FAILED_EVENT, error);
		});
	});
	Reflect.set(client, "delayReconnectAttempt", function patchedDelayReconnectAttempt(callback, signal) {
		const nextFailureCount = Number(Reflect.get(this, "numOfConsecutiveReconnectionFailures") ?? 0) + 1;
		Reflect.set(this, "numOfConsecutiveReconnectionFailures", nextFailureCount);
		const pingTimeoutMs = Number(Reflect.get(this, "clientPingTimeoutMS"));
		const delayMs = (Number.isFinite(pingTimeoutMs) && pingTimeoutMs >= 0 ? pingTimeoutMs : OPENCLAW_SLACK_CLIENT_PING_TIMEOUT_MS) * nextFailureCount;
		return new Promise((resolve, reject) => {
			const cancel = () => {
				clearTimeout(Reflect.get(this, "reconnectionTimer"));
				if (signal || callback === Reflect.get(this, "start")) resolve(void 0);
				else reject(/* @__PURE__ */ new Error("Slack Socket Mode stopped during reconnect"));
			};
			if (Reflect.get(this, "shuttingDown")) {
				cancel();
				return;
			}
			this.once("disconnecting", cancel);
			const reconnectTimer = setTimeout(() => {
				this.off("disconnecting", cancel);
				Reflect.set(this, "reconnectionTimer", void 0);
				this.emit("reconnecting");
				callback.call(this).then(resolve, (error) => {
					reject(toErrorObject(error, "Non-Error rejection"));
				});
			}, delayMs);
			Reflect.set(this, "reconnectionTimer", reconnectTimer);
		});
	});
}
function createSlackRelayReceiver() {
	return {
		init() {},
		start: () => Promise.resolve(void 0),
		stop: () => Promise.resolve(void 0)
	};
}
function resolveSlackBoltModule(value) {
	if (!value || typeof value !== "object") return null;
	const app = Reflect.get(value, "App");
	const httpReceiver = Reflect.get(value, "HTTPReceiver");
	const socketModeReceiver = Reflect.get(value, "SocketModeReceiver");
	if (!isConstructorFunction(app) || !isConstructorFunction(httpReceiver) || !isConstructorFunction(socketModeReceiver)) return null;
	return {
		App: app,
		HTTPReceiver: httpReceiver,
		SocketModeReceiver: socketModeReceiver
	};
}
function resolveSlackBoltInterop(namespaceImport) {
	const namespace = asOptionalObjectRecord(namespaceImport);
	const defaultImport = namespace?.default;
	const nestedDefault = asOptionalObjectRecord(defaultImport)?.default;
	const namespaceReceiver = namespace?.HTTPReceiver;
	const namespaceSocketModeReceiver = namespace?.SocketModeReceiver;
	const directModule = resolveSlackBoltModule(defaultImport) ?? resolveSlackBoltModule(nestedDefault) ?? resolveSlackBoltModule(namespaceImport);
	if (directModule) return directModule;
	if (isConstructorFunction(defaultImport) && isConstructorFunction(namespaceReceiver) && isConstructorFunction(namespaceSocketModeReceiver)) return {
		App: defaultImport,
		HTTPReceiver: namespaceReceiver,
		SocketModeReceiver: namespaceSocketModeReceiver
	};
	throw new TypeError("Unable to resolve @slack/bolt App/HTTPReceiver exports");
}
function publishSlackConnectedStatus(setStatus, identityHealth = {
	lifecycle: "ready",
	lastError: null
}) {
	if (!setStatus) return;
	const lastConnectedAt = Date.now();
	setStatus(identityHealth.lifecycle === "blocked" ? channelBlockedPatch(identityHealth.lastError, {
		connected: true,
		lastConnectedAt
	}) : channelReadyPatch({ lastConnectedAt }));
}
function trackSlackAuthFailure(failure, phase, setStatus, logError, state) {
	const auth = nextSlackAuthFailureState(failure, state.consecutiveInvalidAuth);
	state.consecutiveInvalidAuth = auth.consecutiveInvalidAuth;
	if (auth.decision !== "terminal") return;
	publishSlackBlockedStatus(setStatus, failure);
	logError(`slack ${phase} (${formatSlackError(failure)})`);
	throw failure instanceof Error ? failure : new Error(formatSlackError(failure));
}
function publishSlackBlockedStatus(setStatus, error) {
	if (!setStatus) return;
	setStatus(channelBlockedPatch(formatSlackError(error), { connected: false }));
}
function publishSlackDisconnectedStatus(setStatus, error, at = Date.now()) {
	if (!setStatus) return;
	const message = error ? formatSlackError(error) : void 0;
	setStatus({
		connected: false,
		lifecycle: "recovering",
		lastDisconnect: message ? {
			at,
			error: message
		} : { at },
		lastError: message ?? null
	});
}
function isSlackSocketNoiseWarning(args) {
	const message = args[0];
	return typeof message === "string" && (message.startsWith(SLACK_SOCKET_PONG_TIMEOUT_WARNING_PREFIX) || message.startsWith(SLACK_SOCKET_PING_TIMEOUT_WARNING_PREFIX) || SLACK_SOCKET_LOG_LEVEL_IGNORED_WARNING_RE.test(message) || SLACK_SOCKET_FOREIGN_DIAGNOSTICS_WARNING_RE.test(message));
}
function formatSlackSdkLogArgs(args) {
	return args.map((arg) => formatSlackError(arg, "")).filter(Boolean).join(" ");
}
function createSlackSocketModeLogger() {
	let level = "info";
	let name = "socket-mode";
	const prefix = () => `socket-mode:${name}`;
	let lastMessage;
	const remember = (args) => {
		const message = formatSlackSdkLogArgs([prefix(), ...args]);
		if (message) lastMessage = message;
	};
	return {
		debug: () => {},
		info: () => {},
		warn: (...args) => {
			if (isSlackSocketNoiseWarning(args)) return;
			remember(args);
			console.warn(prefix(), ...args);
		},
		error: (...args) => {
			remember(args);
			console.error(prefix(), ...args);
		},
		setLevel: (nextLevel) => {
			level = nextLevel;
		},
		getLevel: () => level,
		setName: (nextName) => {
			name = nextName;
		},
		getLastMessage: () => lastMessage
	};
}
function shouldSkipOpenClawSlackSelfEvent(args) {
	const botId = args.context?.botId;
	const botUserId = args.context?.botUserId;
	const message = asOptionalRecord(args.message);
	if (message?.subtype === "bot_message" && botId && message.bot_id === botId) return true;
	const event = asOptionalRecord(args.event);
	if (event?.type === "message" && event.subtype === "message_changed" && event.user === botUserId) return false;
	const eventsWhichShouldBeKept = /* @__PURE__ */ new Set(["member_joined_channel", "member_left_channel"]);
	return Boolean(botUserId && event && event.user === botUserId && typeof event.type === "string" && !eventsWhichShouldBeKept.has(event.type));
}
function createSlackBoltApp(params) {
	const socketModeLogger = createSlackSocketModeLogger();
	const socketModeReceiverOptions = {
		appToken: params.appToken ?? "",
		autoReconnectEnabled: true,
		clientPingTimeout: OPENCLAW_SLACK_CLIENT_PING_TIMEOUT_MS,
		logger: socketModeLogger,
		...params.dispatcher ? { dispatcher: params.dispatcher } : {},
		installerOptions: { clientOptions: params.clientOptions },
		...params.wrapReceiver ? { processEventErrorHandler: async () => false } : {}
	};
	let receiver;
	let socketClient;
	if (params.slackMode === "socket") {
		const socketReceiver = new params.interop.SocketModeReceiver(socketModeReceiverOptions);
		const client = socketReceiver.client;
		socketClient = client;
		const send = Reflect.get(client, "send");
		if (typeof send !== "function") throw new Error("Slack Socket Mode client requires the SDK acknowledgement sender.");
		const acknowledge = async (envelopeId) => {
			await send.call(client, envelopeId);
		};
		const dispatchers = client.listeners("ws_message");
		for (const dispatch of dispatchers) client.off("ws_message", dispatch);
		client.on("ws_message", (data, isBinary) => {
			if (!isBinary) {
				let envelope;
				try {
					envelope = asOptionalRecord(JSON.parse(typeof data === "string" ? data : new TextDecoder().decode(data)));
				} catch {}
				const payload = asOptionalRecord(envelope?.payload);
				const event = asOptionalRecord(payload?.event);
				if (envelope?.type === "events_api" && !normalizeOptionalString(event?.type)) {
					socketModeLogger.warn(payload?.type === "app_rate_limited" ? "Slack Events API delivery is rate limited; acknowledging the control notification." : "Ignoring a Slack Events API envelope without an event type.");
					const envelopeId = normalizeOptionalString(envelope.envelope_id);
					if (envelopeId) acknowledge(envelopeId).catch(() => {
						socketModeLogger.warn("Could not acknowledge the event-less Slack envelope; Slack may retry.");
					});
					return;
				}
			}
			for (const dispatch of dispatchers) dispatch.call(client, data, isBinary);
		});
		installSlackNativeReconnectFailureObserver(socketReceiver);
		receiver = socketReceiver;
	} else if (params.slackMode === "http") receiver = new params.interop.HTTPReceiver({
		signingSecret: params.signingSecret ?? "",
		endpoints: params.slackWebhookPath,
		...params.wrapReceiver ? { processEventErrorHandler: async () => false } : {}
	});
	else receiver = createSlackRelayReceiver();
	const appReceiver = params.wrapReceiver ? params.wrapReceiver(receiver) : receiver;
	const app = new params.interop.App({
		token: params.token,
		clientOptions: params.clientOptions,
		ignoreSelf: false,
		tokenVerificationEnabled: false,
		receiver: appReceiver
	});
	app.use(async (args) => {
		await params.onContextIdentity?.({
			...args.context,
			apiAppId: normalizeOptionalString(asOptionalRecord(args.body)?.api_app_id)
		});
		if (shouldSkipOpenClawSlackSelfEvent(args)) return;
		await args.next();
	});
	return {
		app,
		receiver,
		socketClient,
		socketModeLogger
	};
}
async function startSlackSocketAndWaitForDisconnect(params) {
	const waiterAbortController = new AbortController();
	const relayAbort = () => waiterAbortController.abort();
	let disconnect;
	params.abortSignal?.addEventListener("abort", relayAbort, { once: true });
	const disconnected = waitForSlackSocketDisconnect(params.socketClient, waiterAbortController.signal).then((value) => {
		disconnect = value;
		return value;
	});
	try {
		await params.app.start();
		if (params.abortSignal?.aborted) return null;
		await params.onStarted?.();
		return await disconnected;
	} catch (err) {
		await Promise.resolve();
		if (isMissingSocketStartErrorDetail(err) && disconnect?.error !== void 0) throw toErrorObject(disconnect.error, "Non-Error thrown");
		if (isMissingSocketStartErrorDetail(err)) {
			const suffix = disconnect ? ` after ${disconnect.event}` : "";
			throw new Error(`Slack Socket Mode start failed${suffix} without error detail`, { cause: err });
		}
		throw err;
	} finally {
		waiterAbortController.abort();
		params.abortSignal?.removeEventListener("abort", relayAbort);
	}
}
function isMissingSocketStartErrorDetail(err) {
	return err === void 0 || err === null || err === "" || err instanceof Error && err.message === "";
}
async function gracefulStopSlackApp(app, socketClient) {
	if (socketClient) Reflect.set(socketClient, "shuttingDown", true);
	await Promise.resolve(app.stop()).catch(() => void 0);
}
function formatSlackResolvedLabel(params) {
	const extras = params.extra?.filter(Boolean) ?? [];
	const display = params.name ?? params.id;
	if (params.input === params.id && !params.name && extras.length === 0) return null;
	const details = [...params.input === params.id || display === params.id ? [] : [`id:${params.id}`], ...extras];
	const suffix = details.length > 0 ? ` (${details.join(", ")})` : "";
	return `${params.input}→${display}${suffix}`;
}
function formatSlackChannelResolved(entry) {
	const id = entry.id ?? entry.input;
	return formatSlackResolvedLabel({
		input: entry.input,
		id,
		name: entry.name,
		extra: entry.archived ? ["archived"] : []
	});
}
function formatSlackUserResolved(entry) {
	const id = entry.id ?? entry.input;
	return formatSlackResolvedLabel({
		input: entry.input,
		id,
		name: entry.name,
		extra: entry.note ? [entry.note] : []
	});
}
// extensions/slack/src/monitor/system-event-session.ts
function createSlackSystemEventRouteResolver(params) {
	return async (event) => {
		const channelId = normalizeOptionalString(event.channelId) ?? "";
		const senderId = normalizeOptionalString(event.senderId) ?? "";
		const channelType = normalizeSlackChannelType(event.channelType ?? params.recallSlackChannelType(channelId, event.eventScope), channelId);
		const isDirectMessage = channelType === "im";
		if (!channelId && (!isDirectMessage || !senderId)) return {
			agentId: resolveAgentRoute({
				cfg: params.cfg,
				channel: "slack",
				accountId: params.accountId,
				teamId: event.eventScope?.teamId ?? params.getTeamId()
			}).agentId,
			sessionKey: params.mainKey
		};
		const peerId = isDirectMessage ? senderId : channelId;
		if (!peerId) throw new Error("Slack system event route requires a peer");
		const route = resolveSlackAgentRoute({
			cfg: params.cfg,
			accountId: params.accountId,
			teamId: event.eventScope?.teamId ?? params.getTeamId(),
			peer: {
				kind: resolveSlackChatType(channelType),
				id: peerId
			},
			eventScope: event.eventScope
		});
		const threadTs = normalizeOptionalString(event.threadTs);
		const baseConversationId = qualifySlackConversationId(isDirectMessage ? `user:${senderId}` : channelId, event.eventScope);
		const threadBindingRoute = !event.eventScope && threadTs ? await resolveRuntimeConversationBindingRouteAsync({
			route,
			conversation: {
				channel: "slack",
				accountId: params.accountId,
				conversationId: threadTs,
				parentConversationId: baseConversationId
			}
		}) : null;
		const runtimeRoute = event.eventScope ? {
			route,
			bindingRecord: null,
			boundSessionKey: void 0
		} : threadBindingRoute?.boundSessionKey || threadBindingRoute?.bindingRecord ? threadBindingRoute : await resolveRuntimeConversationBindingRouteAsync({
			route,
			conversation: {
				channel: "slack",
				accountId: params.accountId,
				conversationId: baseConversationId
			}
		});
		if (runtimeRoute.boundSessionKey) return runtimeRoute.route;
		const sessionKey = resolveThreadSessionKeys({
			baseSessionKey: runtimeRoute.route.sessionKey,
			threadId: threadTs,
			parentSessionKey: threadTs && params.threadInheritParent ? runtimeRoute.route.sessionKey : void 0
		}).sessionKey;
		return {
			agentId: runtimeRoute.route.agentId,
			sessionKey
		};
	};
}
// extensions/slack/src/monitor/runtime-policy.ts
function resolveSlackMonitorPolicy(cfg, accountId, runtime) {
	const slack = mergeSlackAccountConfig(cfg, accountId);
	const { groupPolicy, providerMissingFallbackApplied } = resolveOpenProviderRuntimeGroupPolicy({
		providerConfigPresent: cfg.channels?.slack !== void 0,
		groupPolicy: slack.groupPolicy,
		defaultGroupPolicy: resolveDefaultGroupPolicy(cfg)
	});
	warnMissingProviderGroupPolicyFallbackOnce({
		providerMissingFallbackApplied,
		providerKey: "slack",
		accountId,
		log: (message) => runtime?.log?.(warn(message))
	});
	return {
		historyLimit: resolvePromptHistoryLimit(slack.historyLimit ?? cfg.messages?.groupChat?.historyLimit),
		dmHistoryLimit: resolvePromptHistoryLimit(slack.dmHistoryLimit, 0),
		sessionScope: cfg.session?.scope ?? "per-sender",
		mainKey: normalizeMainKey(cfg.session?.mainKey),
		dmEnabled: slack.dm?.enabled ?? true,
		dmPolicy: resolveSlackAccountDmPolicy({
			cfg,
			accountId
		}) ?? "pairing",
		allowFrom: normalizeStringEntries(resolveSlackAccountAllowFrom({
			cfg,
			accountId
		})),
		allowNameMatching: isDangerousNameMatchingEnabled(slack),
		groupDmEnabled: slack.dm?.groupEnabled ?? false,
		groupDmChannels: normalizeStringEntries(slack.dm?.groupChannels),
		defaultRequireMention: slack.requireMention ?? true,
		channelsConfig: slack.channels,
		channelsConfigKeys: Object.keys(slack.channels ?? {}),
		groupPolicy,
		useAccessGroups: true,
		reactionMode: slack.reactionNotifications ?? "own",
		reactionAllowlist: slack.reactionAllowlist ?? [],
		replyToMode: slack.replyToMode ?? "off",
		threadHistoryScope: slack.thread?.historyScope ?? "thread",
		threadInheritParent: slack.thread?.inheritParent ?? false,
		textLimit: resolveTextChunkLimit(cfg, "slack", accountId, { fallbackLimit: SLACK_TEXT_LIMIT }),
		typingReaction: slack.typingReaction?.trim() ?? ""
	};
}
function createSlackRuntimeContextReader(ctx, lookupToken) {
	const readConfig = createRuntimeConfigReader(ctx.cfg);
	let current;
	return async () => {
		for (;;) {
			const cfg = readConfig();
			const identity = ctx.installationIdentity;
			if (!current || current.cfg !== cfg || current.identity !== identity) {
				const next = Object.create(ctx);
				const mutableNext = next;
				Object.assign(next, { cfg }, resolveSlackMonitorPolicy(cfg, ctx.accountId, ctx.runtime));
				mutableNext.resolveSlackSystemEventRoute = createSlackSystemEventRouteResolver({
					cfg,
					accountId: ctx.accountId,
					getTeamId: () => ctx.teamId,
					mainKey: next.mainKey,
					threadInheritParent: next.threadInheritParent,
					recallSlackChannelType: ctx.recallSlackChannelType
				});
				mutableNext.readRuntimeContext = async () => next;
				mutableNext.isRuntimePolicyCurrent = () => readConfig() === cfg && ctx.installationIdentity === identity;
				current = {
					cfg,
					identity,
					pending: resolveWorkspacePolicy(next, lookupToken).then(() => next)
				};
			}
			try {
				const resolved = await current.pending;
				if (resolved.isRuntimePolicyCurrent()) return resolved;
			} catch (error) {
				if (readConfig() === cfg && ctx.installationIdentity === identity) throw error;
			}
		}
	};
}
function resolveStableSlackUserIdEntry(raw) {
	const trimmed = raw.trim();
	if (!trimmed) return;
	const mention = /^<@([A-Z][A-Z0-9]+)>$/i.exec(trimmed);
	if (mention) return mention[1]?.toUpperCase();
	const prefixed = /^(?:slack:|user:)([A-Z][A-Z0-9]+)$/i.exec(trimmed);
	if (prefixed) return prefixed[1]?.toUpperCase();
	return /^[UW][A-Z0-9]+$/i.test(trimmed) ? trimmed.toUpperCase() : void 0;
}
async function resolveWorkspacePolicy(ctx, resolveToken) {
	const channelBindings = /* @__PURE__ */ new Map();
	if (ctx.installationIdentity.kind !== "workspace") setSlackChannelPolicyBindings(ctx.accountId, channelBindings);
	if (ctx.installationIdentity.kind === "enterprise") {
		assertEnterpriseSlackPolicyConfig({
			config: mergeSlackAccountConfig(ctx.cfg, ctx.accountId),
			accountId: ctx.accountId
		});
		return;
	}
	const runtime = ctx.runtime;
	const allowNameMatching = ctx.allowNameMatching;
	const allowFrom = ctx.allowFrom;
	let channelsConfig = ctx.channelsConfig;
	if (ctx.installationIdentity.kind !== "workspace") return;
	if (channelsConfig && Object.keys(channelsConfig).length > 0) try {
		const entries = Object.keys(channelsConfig).filter((key) => key !== "*");
		if (entries.length > 0) {
			const resolved = await resolveSlackChannelAllowlist({
				token: resolveToken,
				entries
			});
			const nextChannels = { ...channelsConfig };
			const mapping = [];
			const unresolved = [];
			for (const entry of resolved) {
				const source = channelsConfig?.[entry.input];
				if (!source) continue;
				if (!entry.resolved || !entry.id) {
					unresolved.push(entry.input);
					continue;
				}
				const resolvedLabel = formatSlackChannelResolved(entry);
				if (resolvedLabel) mapping.push(resolvedLabel);
				const existing = nextChannels[entry.id] ?? {};
				nextChannels[entry.id] = {
					...source,
					...existing
				};
				channelBindings.set(entry.input, entry.id);
			}
			channelsConfig = nextChannels;
			ctx.channelsConfig = nextChannels;
			summarizeMapping("slack channels", mapping, unresolved, runtime);
		}
	} catch (err) {
		runtime.log?.(`slack channel resolve failed; using config entries. ${formatSlackError(err)}`);
	}
	if (ctx.isRuntimePolicyCurrent()) setSlackChannelPolicyBindings(ctx.accountId, channelBindings);
	const dmEntries = new Set(allowFrom.filter((entry) => entry !== "*"));
	const userEntries = new Set(dmEntries);
	for (const channel of Object.values(channelsConfig ?? {})) addAllowlistUserEntriesFromConfigEntry(userEntries, channel);
	const entries = [...userEntries];
	const resolved = entries.flatMap((input) => {
		const id = resolveStableSlackUserIdEntry(input);
		return id ? [{
			input,
			resolved: true,
			id
		}] : [];
	});
	if (allowNameMatching && entries.length > 0) try {
		resolved.push(...await resolveSlackUserAllowlist({
			token: resolveToken,
			entries
		}));
	} catch (err) {
		runtime.log?.(`slack user resolve failed; using config entries. ${formatSlackError(err)}`);
	}
	const { additions } = buildAllowlistResolutionSummary(resolved.filter((entry) => dmEntries.has(entry.input)), { formatResolved: formatSlackUserResolved });
	ctx.allowFrom = mergeAllowlist({
		existing: allowFrom,
		additions
	});
	const { resolvedMap, mapping, unresolved } = buildAllowlistResolutionSummary(resolved, { formatResolved: formatSlackUserResolved });
	if (channelsConfig) ctx.channelsConfig = patchAllowlistUsersInConfigEntries({
		entries: channelsConfig,
		resolvedMap
	});
	summarizeMapping("slack users", mapping, unresolved, runtime);
	ctx.channelsConfigKeys = Object.keys(ctx.channelsConfig ?? {});
}
// extensions/slack/src/monitor/transient-api-error.ts
function isTransientSlackApiError(error) {
	if (error instanceof WebAPIRateLimitedError) return true;
	if (error instanceof WebAPIHTTPError) return error.statusCode === 408 || error.statusCode === 429 || error.statusCode >= 500 && error.statusCode < 600;
	if (error instanceof WebAPIPlatformError) return error.data.error === "internal_error" || error.data.error === "service_unavailable";
	if (error instanceof Error && error.name === "Error" && /^Retry header did not contain a valid timeout \(url: https?:\/\/\S+, retry-after header: [^\r\n]*\)$/.test(error.message)) return true;
	if (!(error instanceof WebAPIRequestError)) return false;
	if (/^A rate limit was exceeded \(url: .+, retry-after: \d+\)$/.test(error.original.message)) return true;
	return collectErrorGraphCandidates(error.original, (current) => [
		current.cause,
		current.error,
		current.original
	]).some((candidate) => classifyTransientNetworkErrorCode(extractErrorCode(candidate)) || readErrorName(candidate) === "TimeoutError");
}
// extensions/slack/src/monitor/suggested-prompts.ts
async function updateSlackSuggestedPrompts(params) {
	const prompts = params.prompts.map(({ title, message }) => ({
		title: title.trim(),
		message: message.trim()
	})).filter((prompt) => prompt.title && prompt.message).slice(0, 4);
	if (prompts.length === 0) {
		logVerbose(`slack suggested prompts update failed for channel ${params.channelId}: failed (no prompts)`);
		return "failed";
	}
	try {
		await params.client.assistant.threads.setSuggestedPrompts({
			token: params.botToken,
			channel_id: params.channelId,
			...params.threadTs ? { thread_ts: params.threadTs } : {},
			...params.title?.trim() ? { title: params.title.trim() } : {},
			prompts
		});
		return "accepted";
	} catch (error) {
		const code = error instanceof WebAPIPlatformError ? error.data.error : void 0;
		if (params.retryTransientErrors && (params.threadTs || code !== "internal_error") && isTransientSlackApiError(error)) throw error;
		const outcome = code === "not_agent_app" || code === "missing_scope" ? "rejected" : code === "internal_error" ? "internal_error" : "failed";
		logVerbose(`slack suggested prompts update failed for channel ${params.channelId}: ${outcome}: ${formatSlackError(error)}`);
		return outcome;
	}
}
// extensions/slack/src/monitor/context.ts
const SLACK_AGENT_VIEW_STATE_NAMESPACE = "agent-view-workspaces";
const SLACK_AGENT_VIEW_THREAD_STATE_NAMESPACE = "agent-view-threads";
const SLACK_AGENT_VIEW_STATE_MAX_ENTRIES = 4096;
const SLACK_AGENT_VIEW_THREAD_STATE_MAX_ENTRIES = 4096;
const SLACK_MANAGED_THREAD_CACHE_MAX_ENTRIES = 4096;
function classifySlackChannelLookupFailure(error) {
	if (error instanceof WebAPIRateLimitedError) return "rate_limited";
	if (error instanceof WebAPIHTTPError) return error.statusCode === 429 ? "rate_limited" : error.statusCode === 404 ? "not_found" : "other";
	if (error instanceof WebAPIPlatformError) {
		if (error.data.error === "ratelimited") return "rate_limited";
		if (error.data.error === "channel_not_found" || error.data.error === "not_found") return "not_found";
		if (error.data.error === "missing_scope" || error.data.error === "not_in_channel") return "permission";
	}
	if (error instanceof WebAPIRequestError) return /^A rate limit was exceeded \(url: .+, retry-after: \d+\)$/.test(error.original.message) ? "rate_limited" : "network";
	return "other";
}
const SLACK_CHANNEL_CACHE_MAX_ENTRIES = 1024;
const SLACK_USER_CACHE_MAX_ENTRIES = 2048;
const SLACK_AVATAR_CACHE_MAX_ENTRIES = 128;
const SLACK_AVATAR_MAX_BYTES = 262144;
const SLACK_AVATAR_SSRF_POLICY = {
	allowedHostnames: ["avatars.slack-edge.com", "*.slack-edge.com"],
	hostnameAllowlist: ["avatars.slack-edge.com", "*.slack-edge.com"]
};
const SLACK_CHANNEL_DENIAL_WARNING_TTL_MS = 3e5;
const SLACK_CHANNEL_DENIAL_WARNING_MAX_ENTRIES = 1024;
function createSlackMonitorContextFields(params) {
	let identity = {
		teamId: params.teamId,
		apiAppId: params.apiAppId
	};
	const logger = getChildLogger({ module: "slack-auto-reply" });
	const channelCache = /* @__PURE__ */ new Map();
	const userCache = /* @__PURE__ */ new Map();
	const avatarCache = /* @__PURE__ */ new Map();
	const pendingAvatars = /* @__PURE__ */ new Set();
	const channelDenialWarnings = createDedupeCache({
		ttlMs: SLACK_CHANNEL_DENIAL_WARNING_TTL_MS,
		maxSize: SLACK_CHANNEL_DENIAL_WARNING_MAX_ENTRIES
	});
	const assistantThreadContextStore = createSlackAssistantThreadContextStore({ accountId: params.accountId });
	const agentViewAccountId = params.accountId;
	let enabled = false;
	let loaded = false;
	let persisted = false;
	let warned = false;
	const managedThreads = /* @__PURE__ */ new Map();
	const warnOnce = (action, error) => {
		if (warned) return;
		warned = true;
		logger.warn({ error: formatSlackError(error) }, `Slack Agent View state failed to ${action}`);
	};
	const createStoreOpener = (namespace, maxEntries) => {
		let store;
		return () => {
			if (store) return store;
			const runtime = getOptionalSlackRuntime();
			if (!runtime) return;
			try {
				store = runtime.state.openKeyedStore({
					namespace,
					maxEntries
				});
				return store;
			} catch (error) {
				warnOnce("open", error);
				return;
			}
		};
	};
	const openWorkspaceStore = createStoreOpener(SLACK_AGENT_VIEW_STATE_NAMESPACE, SLACK_AGENT_VIEW_STATE_MAX_ENTRIES);
	const openThreadStore = createStoreOpener(SLACK_AGENT_VIEW_THREAD_STATE_NAMESPACE, SLACK_AGENT_VIEW_THREAD_STATE_MAX_ENTRIES);
	const resolveStateKey = (thread) => {
		const apiAppId = identity.apiAppId;
		return apiAppId ? JSON.stringify([
			thread ? "thread" : "workspace",
			agentViewAccountId,
			identity.teamId,
			apiAppId,
			...thread ?? []
		]) : void 0;
	};
	const record = async () => {
		enabled = true;
		loaded = true;
		const stateKey = resolveStateKey();
		if (persisted || !stateKey) return;
		const openedStore = openWorkspaceStore();
		if (!openedStore) return;
		try {
			await openedStore.register(stateKey, {
				experience: "agent",
				observedAt: Date.now()
			});
			persisted = true;
		} catch (error) {
			warnOnce("persist", error);
		}
	};
	const isEnabled = async () => {
		if (enabled) return true;
		if (loaded) return false;
		const stateKey = resolveStateKey();
		if (!stateKey) return false;
		const openedStore = openWorkspaceStore();
		if (!openedStore) return false;
		try {
			const stored = await openedStore.lookup(stateKey);
			loaded = true;
			enabled = stored?.experience === "agent";
			persisted = enabled;
			return enabled;
		} catch (error) {
			warnOnce("load", error);
			return false;
		}
	};
	const managedThreadKey = (channelId, threadTs) => JSON.stringify([channelId, threadTs]);
	const rememberManagedThread = (key) => {
		writeLruMapEntry(managedThreads, key, true, SLACK_MANAGED_THREAD_CACHE_MAX_ENTRIES);
	};
	const recordManagedThread = async (channelId, threadTs) => {
		const key = managedThreadKey(channelId, threadTs);
		rememberManagedThread(key);
		const stateKey = resolveStateKey([channelId, threadTs]);
		const openedStore = stateKey ? openThreadStore() : void 0;
		if (!openedStore || !stateKey) return;
		try {
			await openedStore.register(stateKey, {
				experience: "managed-thread",
				observedAt: Date.now()
			});
		} catch (error) {
			warnOnce("persist", error);
		}
	};
	const isManagedThread = async (channelId, threadTs) => {
		const key = managedThreadKey(channelId, threadTs);
		if (managedThreads.has(key)) return true;
		const stateKey = resolveStateKey([channelId, threadTs]);
		const openedStore = stateKey ? openThreadStore() : void 0;
		if (!openedStore || !stateKey) return false;
		try {
			const found = (await openedStore.lookup(stateKey))?.experience === "managed-thread";
			if (found) rememberManagedThread(key);
			return found;
		} catch (error) {
			warnOnce("load", error);
			return false;
		}
	};
	const scopedKey = (key, eventScope) => eventScope ? `${params.accountId}:${eventScope.teamId}:${key}` : key;
	const rememberSlackChannelType = (channelId, channelType, eventScope) => {
		const id = normalizeOptionalString(channelId);
		const normalizedType = parseSlackChannelType(channelType);
		if (!id || !normalizedType) return;
		const cacheKey = scopedKey(id, eventScope);
		const cached = readLruMapEntry(channelCache, cacheKey);
		const type = normalizeSlackChannelType(normalizedType, id);
		if (cached?.info.type === type) return;
		writeLruMapEntry(channelCache, cacheKey, {
			info: {
				...cached?.info,
				type
			},
			metadataLoaded: cached?.metadataLoaded ?? false
		}, SLACK_CHANNEL_CACHE_MAX_ENTRIES);
	};
	const recallSlackChannelType = (channelId, eventScope) => {
		const id = normalizeOptionalString(channelId);
		return id ? readLruMapEntry(channelCache, scopedKey(id, eventScope))?.info.type : void 0;
	};
	const resolveSlackSystemEventRoute = createSlackSystemEventRouteResolver({
		cfg: params.cfg,
		accountId: params.accountId,
		getTeamId: () => identity.teamId,
		mainKey: params.mainKey,
		threadInheritParent: params.threadInheritParent,
		recallSlackChannelType
	});
	const resolveChannelName = async (channelId, eventScope) => {
		const cacheKey = scopedKey(channelId, eventScope);
		const cached = readLruMapEntry(channelCache, cacheKey);
		if (cached?.metadataLoaded) return cached.info;
		try {
			const info = await (eventScope?.client ?? params.app.client).conversations.info({
				token: params.botToken,
				channel: channelId
			});
			const name = info.channel && "name" in info.channel ? info.channel.name : void 0;
			const channel = info.channel ?? void 0;
			const type = channel?.is_im ? "im" : channel?.is_mpim ? "mpim" : channel?.is_channel ? "channel" : channel?.is_group ? "group" : void 0;
			const topic = channel && "topic" in channel ? channel.topic?.value ?? void 0 : void 0;
			const purpose = channel && "purpose" in channel ? channel.purpose?.value ?? void 0 : void 0;
			const entry = {
				info: {
					name,
					type: cached?.info.type ?? type,
					topic,
					purpose
				},
				metadataLoaded: true
			};
			writeLruMapEntry(channelCache, cacheKey, entry, SLACK_CHANNEL_CACHE_MAX_ENTRIES);
			return entry.info;
		} catch (error) {
			return {
				...cached?.info,
				lookupFailureCategory: classifySlackChannelLookupFailure(error)
			};
		}
	};
	const resolveUserName = async (userId, eventScope) => {
		const cacheKey = scopedKey(userId, eventScope);
		const cached = readLruMapEntry(userCache, cacheKey);
		if (cached) return cached;
		try {
			const info = await (eventScope?.client ?? params.app.client).users.info({
				token: params.botToken,
				user: userId
			});
			const profile = info.user?.profile;
			const entry = {
				name: profile?.display_name || profile?.real_name || info.user?.name || void 0,
				imageUrl: normalizeOptionalString(profile?.image_192) ?? normalizeOptionalString(profile?.image_512) ?? normalizeOptionalString(profile?.image_72)
			};
			writeLruMapEntry(userCache, cacheKey, entry, SLACK_USER_CACHE_MAX_ENTRIES);
			return entry;
		} catch (error) {
			return { error };
		}
	};
	const resolveUserAvatar = (userId, eventScope) => {
		const client = eventScope?.client ?? params.app.client;
		if (isGovSlackClient(client)) return;
		const imageUrl = readLruMapEntry(userCache, scopedKey(userId, eventScope))?.imageUrl;
		if (!imageUrl) return;
		const cacheKey = scopedKey(`${userId}\0${imageUrl}`, eventScope);
		const cached = readLruMapEntry(avatarCache, cacheKey);
		if (cached) return cached;
		if (pendingAvatars.has(cacheKey) || pendingAvatars.size >= SLACK_AVATAR_CACHE_MAX_ENTRIES) return;
		pendingAvatars.add(cacheKey);
		saveRemoteMedia({
			url: imageUrl,
			filePathHint: "conversation-avatar.png",
			maxBytes: SLACK_AVATAR_MAX_BYTES,
			ssrfPolicy: SLACK_AVATAR_SSRF_POLICY
		}).then((media) => {
			writeLruMapEntry(avatarCache, cacheKey, media.path, SLACK_AVATAR_CACHE_MAX_ENTRIES);
		}).catch((error) => {
			logger.debug({
				error: formatSlackError(error),
				userId
			}, "Slack conversation avatar download failed");
		}).finally(() => {
			pendingAvatars.delete(cacheKey);
		});
	};
	const sessionTitles = /* @__PURE__ */ new Map();
	const recordSlackSessionTitle = (p) => {
		writeLruMapEntry(sessionTitles, scopedKey(`${p.channelId}:${p.threadTs}`, p.eventScope), truncateUtf16Safe(p.title, 200), 1024);
	};
	const updateSessionStatus = async (p) => {
		const key = scopedKey(`${p.channelId}:${p.threadTs}`, p.eventScope);
		const previousTitle = readLruMapEntry(sessionTitles, key);
		const client = p.eventScope?.client ?? params.app.client;
		const updated = await setSlackSessionStatus({
			...p,
			client,
			token: params.botToken,
			runtime: params.runtime
		});
		if (!updated.ok || p.status !== "processing" || !p.threadTs || p.title === void 0) return updated.ok;
		const title = truncateUtf16Safe(p.title, 200);
		if (readLruMapEntry(sessionTitles, key) !== previousTitle) return true;
		if (updated.title === title || previousTitle !== title && await renameSlackSession({
			client,
			token: params.botToken,
			channelId: p.channelId,
			threadTs: p.threadTs,
			title
		})) {
			if (readLruMapEntry(sessionTitles, key) === previousTitle) recordSlackSessionTitle({
				...p,
				threadTs: p.threadTs,
				title
			});
		}
		return true;
	};
	const setSlackSuggestedPrompts = (input) => updateSlackSuggestedPrompts({
		...input,
		botToken: params.botToken,
		client: params.app.client
	});
	function isChannelAllowed(p) {
		const channelType = normalizeSlackChannelType(p.channelType, p.channelId);
		const isDirectMessage = channelType === "im";
		const isGroupDm = channelType === "mpim";
		const isRoom = channelType === "channel" || channelType === "group";
		if (isDirectMessage && !this.dmEnabled) return false;
		if (isGroupDm && !this.groupDmEnabled) return false;
		if (isGroupDm && this.groupDmChannels.length > 0) {
			const groupDmChannelsLower = new Set(normalizeStringEntriesLower(this.groupDmChannels).map((entry) => entry.replace(/^channel:/, "")));
			const candidates = [
				...buildSlackChannelIdCandidates(p.channelId, p.teamId, { allowUnscoped: this.installationIdentity?.kind !== "enterprise" }),
				p.channelName ? `#${p.channelName}` : void 0,
				p.channelName,
				p.channelName ? normalizeSlackSlug(p.channelName) : void 0
			].filter((value) => Boolean(value)).map((value) => normalizeLowercaseStringOrEmpty(value));
			if (!(groupDmChannelsLower.has("*") || candidates.some((candidate) => groupDmChannelsLower.has(candidate)))) return false;
		}
		if (isRoom && p.channelId) {
			const channelConfig = resolveSlackChannelConfig({
				teamId: p.teamId,
				allowUnscoped: this.installationIdentity?.kind !== "enterprise",
				channelId: p.channelId,
				channelName: p.channelName,
				channels: this.channelsConfig,
				channelKeys: this.channelsConfigKeys,
				defaultRequireMention: this.defaultRequireMention,
				allowNameMatching: this.allowNameMatching
			});
			const channelMatchMeta = formatAllowlistMatchMeta(channelConfig);
			const channelAllowed = channelConfig?.allowed !== false;
			const channelAllowlistConfigured = this.channelsConfigKeys.length > 0;
			const allowedByPolicy = isSlackChannelAllowedByPolicy({
				groupPolicy: this.groupPolicy,
				channelAllowlistConfigured,
				channelAllowed
			});
			const explicitlyDisabled = this.groupPolicy !== "disabled" && channelConfig?.allowed === false && channelConfig.matchSource !== void 0;
			if (!allowedByPolicy || this.groupPolicy === "open" && explicitlyDisabled) {
				if (explicitlyDisabled) {
					const reason = "channel_not_allowed";
					const warningKey = `${this.accountId}:${p.teamId ? `${p.teamId}:` : ""}${p.channelId}:${reason}`;
					if (!channelDenialWarnings.peek(warningKey)) {
						channelDenialWarnings.check(warningKey);
						logger.warn({
							provider: "slack",
							accountId: this.accountId,
							channelId: p.channelId,
							reason,
							cause: "channel_disabled",
							groupPolicy: this.groupPolicy,
							matchSource: channelConfig.matchSource,
							matchKey: channelConfig.matchKey
						}, "Slack channel denied by configuration");
					}
				}
				logVerbose(`slack: drop channel ${p.channelId} (groupPolicy=${this.groupPolicy}, ${channelMatchMeta})`);
				return false;
			}
			logVerbose(`slack: allow channel ${p.channelId} (${channelMatchMeta})`);
		}
		return true;
	}
	const shouldDropMismatchedSlackEvent = (body) => {
		if (!body || typeof body !== "object") return false;
		const raw = body;
		const incomingApiAppId = typeof raw.api_app_id === "string" ? raw.api_app_id : "";
		const incomingTeamId = typeof raw.team_id === "string" ? raw.team_id : typeof raw.team?.id === "string" ? raw.team.id : "";
		if (identity.apiAppId && incomingApiAppId && incomingApiAppId !== identity.apiAppId) {
			logVerbose(`slack: drop event with api_app_id=${incomingApiAppId} (expected ${identity.apiAppId})`);
			return true;
		}
		if (identity.teamId && incomingTeamId && incomingTeamId !== identity.teamId) {
			logVerbose(`slack: drop event with team_id=${incomingTeamId} (expected ${identity.teamId})`);
			return true;
		}
		return false;
	};
	const channelRuntime = params.channelRuntime;
	return {
		fields: {
			...params,
			buildContext: channelRuntime?.inbound.buildContext,
			dispatchReplyFromConfig: channelRuntime?.reply?.dispatchReplyFromConfig,
			installationIdentity: params.installationIdentity ?? {
				kind: "degraded",
				reason: "auth_test_failed"
			},
			logger,
			shouldDropMismatchedSlackEvent,
			resolveSlackSystemEventRoute,
			isChannelAllowed,
			resolveChannelName,
			rememberSlackChannelType,
			recallSlackChannelType,
			resolveUserName,
			resolveUserAvatar,
			setSlackSessionStatus: updateSessionStatus,
			recordSlackSessionTitle,
			getSlackAssistantThreadContext: assistantThreadContextStore.get,
			saveSlackAssistantThreadContext: assistantThreadContextStore.save,
			setSlackSuggestedPrompts,
			recordSlackAgentView: record,
			isSlackAgentView: isEnabled,
			recordSlackManagedViewThread: recordManagedThread,
			isSlackManagedViewThread: isManagedThread
		},
		bindIdentity(next) {
			identity = next;
		}
	};
}
function createSlackMonitorContext(params) {
	const { lookupToken, ...contextParams } = params;
	const built = createSlackMonitorContextFields(contextParams);
	const ctx = {
		...built.fields,
		readRuntimeContext: async () => ctx,
		isRuntimePolicyCurrent: () => false
	};
	built.bindIdentity(ctx);
	ctx.readRuntimeContext = createSlackRuntimeContextReader(ctx, lookupToken ?? params.botToken);
	return ctx;
}
// extensions/slack/src/streaming.ts
/**
* Thrown when Slack definitively rejects a stream flush/finalize while text
* remains buffered locally by the Slack SDK. Carries the pending text so the
* caller can deliver it via the normal Slack reply path.
*/
var SlackStreamNotDeliveredError = class extends Error {
	constructor(pendingText, slackCode) {
		super(`slack-stream: finalize failed with ${slackCode} before buffered text reached Slack (${pendingText.length} chars pending)`);
		this.name = "SlackStreamNotDeliveredError";
		this.pendingText = pendingText;
		this.slackCode = slackCode;
	}
};
/**
* Slack rejected an append or stop with `msg_too_long`: the message already
* holds as much as Slack allows. Nothing from the rejected call landed and the
* stream stays open; discard the text the SDK kept
* ({@link discardSlackStreamPendingText}) before stopping it.
*/
var SlackStreamMessageTooLongError = class extends SlackStreamNotDeliveredError {
	constructor(pendingText) {
		super(pendingText, "msg_too_long");
		this.name = "SlackStreamMessageTooLongError";
	}
};
const streamsByClient = /* @__PURE__ */ new WeakMap();
const stateBySession = /* @__PURE__ */ new WeakMap();
const SLACK_STOPPED_STREAMS_MAX = 1024;
function getSlackClientStreams(client) {
	let state = streamsByClient.get(client);
	if (!state) {
		state = {
			sessions: /* @__PURE__ */ new Set(),
			stopped: /* @__PURE__ */ new Map()
		};
		streamsByClient.set(client, state);
	}
	return state;
}
function releaseSlackStream(session) {
	stateBySession.get(session)?.sessions.delete(session);
}
function applySlackStreamStop(session) {
	if (session.stoppedBySlack) return true;
	const state = stateBySession.get(session);
	const ts = session.streamer.ts;
	if (!ts || !state?.stopped.delete(`${session.channel}:${ts}`)) return false;
	session.stopped = true;
	session.stoppedBySlack = true;
	releaseSlackStream(session);
	return true;
}
/** Record streams Slack already halted; never flush their locally buffered tail. */
function markSlackStreamsStopped(client, channelId, streamingMessageTs) {
	const state = getSlackClientStreams(client);
	for (const ts of streamingMessageTs) state.stopped.set(`${channelId}:${ts}`, true);
	for (const session of state.sessions) applySlackStreamStop(session);
	pruneMapToMaxSize(state.stopped, SLACK_STOPPED_STREAMS_MAX);
}
async function startSlackStream(params) {
	const { client, channel, threadTs, text, chunks, taskDisplayMode, teamId, userId, identity } = params;
	const writeClient = getSlackListenerWriteClient({
		listenerClient: client,
		clientOptions: params.clientOptions,
		teamId: params.clientOptions?.teamId
	});
	if (!writeClient) throw new Error("Slack streaming requires an authenticated client with matching workspace scope");
	const session = {
		streamer: writeClient.chatStream({
			channel,
			thread_ts: threadTs,
			...taskDisplayMode ? { task_display_mode: taskDisplayMode } : {},
			...teamId ? { recipient_team_id: teamId } : {},
			...userId ? { recipient_user_id: userId } : {},
			...buildSlackMessageIdentityPayload(identity)
		}),
		channel,
		threadTs,
		stopped: false,
		delivered: false,
		pendingText: ""
	};
	const state = getSlackClientStreams(client);
	state.sessions.add(session);
	stateBySession.set(session, state);
	await appendSlackStream({
		session,
		text,
		chunks
	});
	return session;
}
async function appendSlackStream(params) {
	const { session, text, chunks } = params;
	if (applySlackStreamStop(session) || session.stopped) return;
	if (!text && !chunks?.length) return;
	if (text) session.pendingText += text;
	try {
		if (await session.streamer.append({
			...text ? { markdown_text: text } : {},
			...chunks ? { chunks } : {}
		})) {
			session.delivered = true;
			session.pendingText = "";
		}
		applySlackStreamStop(session);
	} catch (err) {
		if (applySlackStreamStop(session)) return;
		releaseSlackStream(session);
		throwSlackStreamFailure(session, err);
	}
}
async function stopSlackStream(params) {
	const { session, chunks, metadata } = params;
	if (applySlackStreamStop(session) || session.stopped) return {};
	session.stopped = true;
	try {
		const stopResponse = await session.streamer.stop(chunks?.length || metadata ? {
			...chunks?.length ? { chunks } : {},
			...metadata ? { metadata } : {}
		} : void 0);
		if (applySlackStreamStop(session)) return {};
		session.delivered = true;
		session.pendingText = "";
		const messageId = stopResponse?.ts ?? stopResponse?.message?.ts;
		return messageId ? { messageId } : {};
	} catch (err) {
		if (applySlackStreamStop(session)) return {};
		const code = extractSlackErrorCode(err) ?? "unknown";
		if (!session.pendingText && session.delivered && BENIGN_SLACK_FINALIZE_ERROR_CODES.has(code)) {
			logVerbose(`slack-stream: finalize rejected by Slack (${code}); prior appends delivered, treating stream as stopped`);
			return {};
		}
		return throwSlackStreamFailure(session, err);
	} finally {
		releaseSlackStream(session);
	}
}
const BENIGN_SLACK_FINALIZE_ERROR_CODES = /* @__PURE__ */ new Set([
	"user_not_found",
	"team_not_found",
	"missing_recipient_user_id",
	"missing_recipient_team_id",
	"message_not_in_streaming_state",
	"method_not_supported_for_channel_type",
	"channel_type_not_supported",
	"enterprise_is_restricted"
]);
function throwSlackStreamFailure(session, err) {
	const code = extractSlackErrorCode(err) ?? "unknown";
	if (code === "msg_too_long") {
		if (session.delivered || session.streamer.ts) stateBySession.get(session)?.sessions.add(session);
		throw new SlackStreamMessageTooLongError(session.pendingText);
	}
	if (session.pendingText && (BENIGN_SLACK_FINALIZE_ERROR_CODES.has(code) || code === "missing_scope")) throw new SlackStreamNotDeliveredError(session.pendingText, code);
	session.stopped = true;
	throw err;
}
function extractSlackErrorCode(err) {
	if (!err || typeof err !== "object") return;
	const record = err;
	if (record.data && typeof record.data === "object") {
		const inner = record.data.error;
		if (typeof inner === "string") return inner;
	}
	return (typeof record.message === "string" ? record.message : "").match(/An API error occurred:\s*([a-z_][a-z0-9_]*)/i)?.[1];
}
function markSlackStreamFallbackDelivered(session) {
	if (applySlackStreamStop(session)) return;
	const nativeStreamWasStarted = session.delivered || Boolean(session.streamer.ts);
	session.pendingText = "";
	session.streamer.buffer = "";
	session.stopped = !nativeStreamWasStarted;
	if (session.stopped) releaseSlackStream(session);
	else stateBySession.get(session)?.sessions.add(session);
}
// extensions/slack/src/monitor/auth.ts
const slackChannelMembersCache = /* @__PURE__ */ new WeakMap();
const CHANNEL_MEMBERS_CACHE_TTL_MS = 6e4;
const CHANNEL_MEMBERS_CACHE_MAX = 512;
const SLACK_CHANNEL_ID = "slack";
var SlackSystemEventAuthRetryError = class extends Error {};
function createSlackIngressResolver(ctx) {
	return getSlackRuntime().channel.inbound.ingress.createResolver({
		channelId: SLACK_CHANNEL_ID,
		accountId: ctx.accountId,
		identity: slackIngressIdentity,
		cfg: ctx.cfg
	});
}
async function resolveSlackEffectiveAllowFrom(ctx, options) {
	const teamId = options?.eventScope?.teamId ?? ctx.teamId;
	const base = resolveSlackUserAllowListForTeam({
		allowList: ctx.allowFrom,
		teamId
	});
	if (options?.includePairingStore !== true) return base;
	const storeAllowFrom = await readChannelIngressStoreAllowFromForDmPolicy({
		provider: "slack",
		accountId: ctx.accountId,
		dmPolicy: ctx.dmPolicy
	});
	return resolveSlackUserAllowListForTeam({
		allowList: [...base, ...storeAllowFrom],
		teamId
	});
}
async function fetchSlackChannelMemberIds(ctx, channelId, eventScope) {
	const members = await collectSlackCursorPages({
		fetchPage: (cursor) => (eventScope?.client ?? ctx.app.client).conversations.members({
			token: ctx.botToken,
			channel: channelId,
			limit: 999,
			...cursor ? { cursor } : {}
		}),
		collectPageItems: (response) => normalizeStringEntriesLower(response.members)
	});
	return new Set(members);
}
async function resolveSlackChannelMemberIds(ctx, channelId, eventScope) {
	const cache = getOrCreateWeakOwnerMap(slackChannelMembersCache, ctx);
	const key = `${ctx.accountId}:${eventScope ? `${eventScope.teamId}:` : ""}${channelId}`;
	const nowMs = Date.now();
	const cached = cache.get(key);
	if (cached?.members) {
		if (cached.expiresAtMs >= nowMs) return cached.members;
		cache.delete(key);
	}
	if (cached?.pending) return await cached.pending;
	const pending = fetchSlackChannelMemberIds(ctx, channelId, eventScope);
	cache.set(key, {
		expiresAtMs: nowMs + CHANNEL_MEMBERS_CACHE_TTL_MS,
		pending
	});
	pruneMapToMaxSize(cache, CHANNEL_MEMBERS_CACHE_MAX);
	try {
		const members = await pending;
		cache.set(key, {
			expiresAtMs: Date.now() + CHANNEL_MEMBERS_CACHE_TTL_MS,
			members
		});
		pruneMapToMaxSize(cache, CHANNEL_MEMBERS_CACHE_MAX);
		return members;
	} finally {
		if (cache.get(key)?.pending === pending) cache.delete(key);
	}
}
function resolveExplicitSlackOwnerIds(allowFromLower) {
	const ownerIds = /* @__PURE__ */ new Set();
	for (const entry of allowFromLower) {
		const ownerId = normalizeSlackAllowOwnerEntry(entry);
		if (ownerId) ownerIds.add(ownerId);
	}
	return [...ownerIds];
}
async function authorizeSlackBotRoomMessage(params) {
	const channelUserAllowList = normalizeStringEntriesLower(params.channelUsers).filter((entry) => entry !== "*");
	if (channelUserAllowList.length > 0 && allowListMatches({
		allowList: channelUserAllowList,
		teamId: params.eventScope?.teamId ?? params.ctx.teamId,
		id: params.senderId,
		name: params.senderName,
		allowNameMatching: params.ctx.allowNameMatching
	})) return true;
	const explicitOwnerIds = resolveExplicitSlackOwnerIds(params.allowFromLower);
	if (explicitOwnerIds.length === 0) {
		logVerbose(`slack: drop bot message ${params.senderId} in ${params.channelId} (no explicit owner id for presence check)`);
		return false;
	}
	try {
		const channelMemberIds = await resolveSlackChannelMemberIds(params.ctx, params.channelId, params.eventScope);
		if (explicitOwnerIds.some((ownerId) => channelMemberIds.has(ownerId))) return true;
		logVerbose(`slack: drop bot message ${params.senderId} in ${params.channelId} (no owner present)`);
	} catch (error) {
		logVerbose(`slack: drop bot message ${params.senderId} in ${params.channelId} (owner presence lookup failed: ${formatErrorMessage(error)})`);
	}
	return false;
}
function wildcardWhenOpen(entries) {
	return entries.length > 0 ? [...entries] : ["*"];
}
async function resolveSlackCommandIngress(params) {
	const isDirectMessage = params.channelType === "im";
	const isGroupDm = params.channelType === "mpim";
	const teamId = params.teamId ?? params.ctx.teamId;
	const ownerAllowFrom = resolveSlackUserAllowListForTeam({
		allowList: params.ownerAllowFromLower,
		teamId
	});
	const channelUsers = resolveSlackUserAllowListForTeam({
		allowList: params.channelUsers,
		teamId
	});
	const channelUsersConfigured = !isDirectMessage && !isGroupDm && normalizeStringEntriesLower(params.channelUsers).length > 0;
	const groupAllowFrom = isGroupDm ? ownerAllowFrom : channelUsersConfigured ? channelUsers : [];
	return await createSlackIngressResolver(params.ctx).message({
		subject: createSlackIngressSubject({
			senderId: params.senderId,
			senderAuthentication: params.senderAuthentication,
			senderName: params.senderName,
			teamId
		}),
		conversation: {
			kind: resolveSlackChatType(params.channelType),
			id: params.channelId,
			threadId: params.threadId
		},
		contextBinding: params.contextBinding,
		event: {
			kind: params.eventKind ?? "message",
			authMode: "inbound",
			mayPair: false
		},
		dmPolicy: isDirectMessage ? "open" : "disabled",
		groupPolicy: isGroupDm || channelUsersConfigured ? "allowlist" : "open",
		policy: {
			groupAllowFromFallbackToAllowFrom: false,
			mutableIdentifierMatching: params.ctx.allowNameMatching ? "enabled" : "disabled",
			...params.activation ? { activation: params.activation } : {}
		},
		mentionFacts: params.mentionFacts,
		allowFrom: isDirectMessage ? ["*"] : ownerAllowFrom,
		groupAllowFrom,
		command: {
			allowTextCommands: params.allowTextCommands,
			hasControlCommand: params.hasControlCommand,
			modeWhenAccessGroupsOff: params.modeWhenAccessGroupsOff,
			...isDirectMessage ? { commandOwnerAllowFrom: ownerAllowFrom } : {}
		}
	});
}
async function authorizeSlackSystemEventSender(params) {
	const senderId = params.senderId?.trim();
	if (!senderId) return {
		allowed: false,
		reason: "missing-sender"
	};
	const expectedSenderId = params.expectedSenderId?.trim();
	if (expectedSenderId && expectedSenderId !== senderId) return {
		allowed: false,
		reason: "sender-mismatch"
	};
	if (params.interactiveEvent && !expectedSenderId) return {
		allowed: false,
		reason: "missing-expected-sender"
	};
	const channelId = params.channelId?.trim();
	let channelType = normalizeSlackChannelType(params.channelType, channelId);
	let channelName;
	if (channelId) {
		const info = await params.ctx.resolveChannelName(channelId, params.eventScope).catch(() => ({}));
		channelName = info.name;
		const resolvedTypeSource = params.channelType ?? info.type;
		channelType = normalizeSlackChannelType(resolvedTypeSource, channelId);
		if (!params.ctx.isChannelAllowed({
			teamId: params.eventScope?.teamId ?? params.ctx.teamId,
			channelId,
			channelName,
			channelType
		})) return {
			allowed: false,
			reason: "channel-not-allowed",
			channelType,
			channelName
		};
		if (inferSlackChannelType(channelId) !== "im" && !parseSlackChannelType(resolvedTypeSource)) return {
			allowed: false,
			reason: "ambiguous-channel-type",
			channelType,
			channelName
		};
	}
	const senderInfo = params.retryNameLookup ? void 0 : await params.ctx.resolveUserName(senderId, params.eventScope);
	const ingressChannelType = channelType ?? "channel";
	if (ingressChannelType === "im") {
		if (!params.ctx.dmEnabled || params.ctx.dmPolicy === "disabled") return {
			allowed: false,
			reason: "dm-disabled",
			channelType,
			channelName
		};
	}
	const allowFromLower = await resolveSlackEffectiveAllowFrom(params.ctx, {
		includePairingStore: ingressChannelType === "im",
		eventScope: params.eventScope
	});
	const channelConfig = channelId ? resolveSlackChannelConfig({
		teamId: params.eventScope?.teamId ?? params.ctx.teamId,
		allowUnscoped: params.ctx.installationIdentity?.kind !== "enterprise",
		channelId,
		channelName,
		channels: params.ctx.channelsConfig,
		channelKeys: params.ctx.channelsConfigKeys,
		defaultRequireMention: params.ctx.defaultRequireMention,
		allowNameMatching: params.ctx.allowNameMatching
	}) : null;
	const channelUsersAllowlistConfigured = (channelConfig?.users?.length ?? 0) > 0;
	if ((await (async () => {
		const systemInteractiveEvent = params.interactiveEvent === true;
		const systemRetryNameLookup = params.retryNameLookup && params.ctx.allowNameMatching;
		const isDirectMessage = ingressChannelType === "im";
		const isGroupDm = ingressChannelType === "mpim";
		const teamId = params.eventScope?.teamId ?? params.ctx.teamId;
		const normalizedOwnerAllowFromLower = resolveSlackUserAllowListForTeam({
			allowList: allowFromLower,
			teamId
		});
		const normalizedChannelUsers = resolveSlackUserAllowListForTeam({
			allowList: channelConfig?.users,
			teamId
		});
		const normalizedChannelUsersConfigured = !isDirectMessage && !isGroupDm && normalizeStringEntriesLower(channelConfig?.users).length > 0;
		const ownerAllowFrom = systemInteractiveEvent && normalizedChannelUsersConfigured ? normalizedOwnerAllowFromLower.filter((entry) => entry !== "*") : normalizedOwnerAllowFromLower;
		const hasAnyCommandAllowlist = ownerAllowFrom.length > 0 || normalizedChannelUsersConfigured;
		const groupAllowFrom = (() => {
			if (isDirectMessage) return [];
			if (isGroupDm) return ownerAllowFrom;
			if (systemInteractiveEvent && hasAnyCommandAllowlist) return normalizedChannelUsersConfigured ? normalizedChannelUsers : [];
			if (normalizedChannelUsersConfigured) return normalizedChannelUsers;
			return channelId ? ["*"] : wildcardWhenOpen(normalizedOwnerAllowFromLower);
		})();
		const subject = (senderName) => createSlackIngressSubject({
			senderId,
			senderName,
			teamId
		});
		const resolver = createSlackIngressResolver(params.ctx);
		const input = {
			subject: subject(senderInfo?.name),
			conversation: {
				kind: resolveSlackChatType(ingressChannelType),
				id: channelId ?? "slack-system"
			},
			event: {
				kind: systemInteractiveEvent ? "button" : "system",
				authMode: systemInteractiveEvent && hasAnyCommandAllowlist ? "command" : "inbound",
				mayPair: false
			},
			dmPolicy: isDirectMessage ? "open" : "disabled",
			groupPolicy: isGroupDm ? "allowlist" : systemInteractiveEvent && hasAnyCommandAllowlist ? "open" : normalizedChannelUsersConfigured || !channelId && normalizedOwnerAllowFromLower.length > 0 ? "allowlist" : "open",
			policy: {
				groupAllowFromFallbackToAllowFrom: false,
				mutableIdentifierMatching: params.ctx.allowNameMatching ? "enabled" : "disabled"
			},
			allowFrom: isDirectMessage ? wildcardWhenOpen(normalizedOwnerAllowFromLower) : ownerAllowFrom,
			groupAllowFrom,
			command: systemInteractiveEvent && hasAnyCommandAllowlist ? {
				useAccessGroups: true,
				allowTextCommands: true,
				modeWhenAccessGroupsOff: "configured",
				commandOwnerAllowFrom: ownerAllowFrom
			} : void 0
		};
		const result = await resolver.message(input);
		if (result.ingress.decision !== "allow" && systemRetryNameLookup && result.state.allowlists[isDirectMessage ? "dm" : "group"].normalizedEntries.some((entry) => entry.kind === "plugin:slack-user-name")) {
			const lookup = await params.ctx.resolveUserName(senderId, params.eventScope);
			if (lookup.error && isTransientSlackApiError(lookup.error)) throw new SlackSystemEventAuthRetryError(formatErrorMessage(lookup.error));
			if (lookup.name) return (await resolver.message({
				...input,
				subject: subject(lookup.name)
			})).ingress;
		}
		return result.ingress;
	})()).decision === "allow") return {
		allowed: true,
		channelType,
		channelName
	};
	if (channelType === "im" || !channelId) return {
		allowed: false,
		reason: "sender-not-allowlisted",
		...channelId ? {
			channelType,
			channelName
		} : {}
	};
	return {
		allowed: false,
		reason: params.interactiveEvent && channelUsersAllowlistConfigured && allowFromLower.length > 0 ? "sender-not-authorized" : channelUsersAllowlistConfigured ? "sender-not-channel-allowed" : "sender-not-allowlisted",
		channelType,
		channelName
	};
}
// extensions/slack/src/monitor/event-scope.ts
function resolveSlackMonitorEventScope(params) {
	const identity = params.ctx.installationIdentity;
	const clientOptions = params.ctx.app.webClientOptions;
	const onDrop = params.onDrop ?? ((reason) => logVerbose(`slack: drop listener event (${reason})`));
	const drop = (reason) => {
		onDrop(reason);
		return null;
	};
	const context = params.context ?? {};
	if (identity.kind !== "enterprise") return context.isEnterpriseInstall === true ? drop("enterprise_event_for_workspace_account") : void 0;
	const body = params.body && typeof params.body === "object" ? params.body : {};
	const apiAppId = normalizeOptionalString(body.api_app_id);
	if (apiAppId && identity.apiAppId && apiAppId !== identity.apiAppId) return drop("wrong_app");
	if (context.isEnterpriseInstall !== true) return drop("not_enterprise_install");
	const enterpriseId = normalizeOptionalString(context.enterpriseId);
	if (!enterpriseId) return drop("missing_enterprise_id");
	if (enterpriseId !== identity.enterpriseId) return drop("wrong_enterprise");
	const teamId = normalizeOptionalString(context.teamId);
	if (!teamId) return drop("missing_team_id");
	if (!params.client) return drop("missing_listener_client");
	const writeClient = getSlackListenerWriteClient({
		listenerClient: params.client,
		teamId,
		clientOptions
	});
	return {
		teamId,
		client: params.client,
		...writeClient ? { writeClient } : {}
	};
}
function resolveSlackInteractionEventScope(ctx, args, kind) {
	const eventScope = resolveSlackMonitorEventScope({
		ctx,
		body: args.body,
		context: args.context,
		client: args.client,
		onDrop: (reason) => ctx.runtime.log?.(`slack:interaction drop ${kind} ${reason}`)
	});
	if (eventScope === null) return null;
	if (ctx.shouldDropMismatchedSlackEvent?.(args.body)) {
		ctx.runtime.log?.(`slack:interaction drop ${kind === "action" ? "block action" : kind} payload (mismatched app/team)`);
		return null;
	}
	return eventScope;
}
// extensions/slack/src/types.ts
function parseSlackMessageEvent(value) {
	const record = asOptionalRecord(value);
	return record?.type === "message" && typeof record.channel === "string" ? {
		...record,
		type: "message",
		channel: record.channel
	} : void 0;
}
function requireSlackMessageEvent(value) {
	const event = parseSlackMessageEvent(value);
	if (!event) throw new TypeError("Invalid persisted Slack message event");
	return event;
}
// extensions/slack/src/monitor/ingress.ts
const SLACK_INGRESS_PAYLOAD_VERSION = 1;
const SLACK_INGRESS_POLL_INTERVAL_MS = 1e3;
const SLACK_BOLT_AUTHORIZATION_ERROR = "slack_bolt_authorization_error";
const SLACK_INGRESS_LIFECYCLE_CONTEXT_KEY = "openclawIngressLifecycle";
const SLACK_NATIVE_INGRESS_CONTEXT_KEY = "openclawSlackNativeIngress";
const nativeIngress = Symbol("slack-native-ingress");
function resolveSlackRelayIngressEventId(event) {
	const ts = event.message.ts?.trim();
	if (!event.message.channel?.trim() || !ts) return `relay:${event.deliveryId}`;
	const team = event.message.team?.trim();
	return `message:${team ? `${team}:` : ""}${event.message.channel.trim()}:${ts}`;
}
const SlackIngressPayloadError = createChannelIngressError("SlackIngressPayloadError");
function resolveSlackEventId(body) {
	return normalizeOptionalString(asOptionalRecord(body)?.event_id) ?? null;
}
function resolveSlackIngressLane(body, eventId) {
	const envelope = asOptionalRecord(body);
	const event = asOptionalRecord(envelope?.event);
	const item = asOptionalRecord(event?.item);
	const assistantThread = asOptionalRecord(event?.assistant_thread);
	const team = asOptionalRecord(envelope?.team);
	const teamId = [
		envelope?.team_id,
		team?.id,
		event?.team
	].map(normalizeOptionalString).find(Boolean) ?? "workspace";
	const channelId = [
		event?.channel,
		event?.channel_id,
		event?.new_channel_id,
		item?.channel,
		assistantThread?.channel_id
	].map(normalizeOptionalString).find(Boolean);
	if (channelId) return `team:${teamId}:conversation:${channelId}`;
	const userId = [event?.user, event?.user_id].map(normalizeOptionalString).find(Boolean);
	return userId ? `team:${teamId}:user:${userId}` : `event:${eventId}`;
}
function isSlackEventCallback(body) {
	return asOptionalRecord(body)?.type === "event_callback";
}
function decodeSlackIngressPayload(payload, eventId) {
	if (payload.kind === "relay") {
		if (!parseSlackMessageEvent(payload.message)) throw new SlackIngressPayloadError(`Slack relay ingress payload ${eventId} was invalid.`);
		return {
			version: payload.version,
			body: payload
		};
	}
	if (payload.kind !== "events-api" || !asOptionalRecord(payload.body) || resolveSlackEventId(payload.body) !== eventId) throw new SlackIngressPayloadError(`Slack ingress payload ${eventId} was invalid.`);
	return {
		version: payload.version,
		body: payload
	};
}
function inspectSlackIngress(raw) {
	if (raw.kind === "relay") {
		const eventId = resolveSlackRelayIngressEventId({
			deliveryId: raw.deliveryId,
			message: raw.message
		});
		return {
			eventId,
			laneKey: resolveSlackIngressLane({ event: raw.message }, eventId)
		};
	}
	const eventId = resolveSlackEventId(raw.body);
	if (!eventId) throw new SlackIngressPayloadError("Slack Events API envelope missing event_id.");
	return {
		eventId,
		laneKey: resolveSlackIngressLane(raw.body, eventId)
	};
}
function resolveSlackIngressNonRetryableFailure(error) {
	const candidates = collectErrorGraphCandidates(error, (current) => [
		current.cause,
		current.error,
		current.original
	]);
	const transientAuthorizationFailure = candidates.some(isTransientSlackApiError);
	for (const candidate of candidates) {
		if (candidate instanceof SlackIngressPayloadError || candidate instanceof SyntaxError) return {
			reason: "invalid-event",
			message: formatErrorMessage(candidate)
		};
		if (extractErrorCode(candidate) === SLACK_BOLT_AUTHORIZATION_ERROR && !transientAuthorizationFailure || isNonRecoverableSlackAuthError(candidate)) return {
			reason: "slack-auth",
			message: formatErrorMessage(candidate)
		};
	}
	return null;
}
function resolveSlackIngressTurnLifecycle(context) {
	const candidate = asOptionalRecord(context)?.[SLACK_INGRESS_LIFECYCLE_CONTEXT_KEY];
	if (!candidate || typeof candidate !== "object") return null;
	const lifecycle = candidate;
	return typeof lifecycle.onAdopted === "function" && lifecycle.abortSignal instanceof AbortSignal ? lifecycle : null;
}
function resolveSlackSenderAuthentication(context) {
	return asOptionalRecord(context)?.[SLACK_NATIVE_INGRESS_CONTEXT_KEY] === nativeIngress ? "verified" : "asserted";
}
function createSlackDurableIngress(options) {
	let app;
	let relayDispatch;
	const activeSessionTurns = /* @__PURE__ */ new Map();
	const activeChannelTurns = /* @__PURE__ */ new Map();
	const monitor = createChannelIngressMonitor({
		queue: options.queue ?? (() => getSlackRuntime().state.openChannelIngressQueue({ accountId: options.accountId })),
		inspect: inspectSlackIngress,
		payload: {
			version: SLACK_INGRESS_PAYLOAD_VERSION,
			serialize: (raw, { receivedAt }) => raw.kind === "relay" ? {
				kind: "relay",
				receivedAt,
				message: raw.message
			} : {
				kind: "events-api",
				receivedAt,
				body: raw.body,
				...raw.retryNum === void 0 ? {} : { retryNum: raw.retryNum },
				...raw.retryReason === void 0 ? {} : { retryReason: raw.retryReason }
			},
			deserialize: (body, { claim }) => body.kind === "relay" ? {
				kind: "relay",
				deliveryId: claim.id.startsWith("relay:") ? claim.id.slice(6) : claim.id,
				message: body.message
			} : {
				kind: "events-api",
				body: body.body,
				...body.retryNum === void 0 ? {} : { retryNum: body.retryNum },
				...body.retryReason === void 0 ? {} : { retryReason: body.retryReason }
			},
			encode: ({ body }) => ({
				version: SLACK_INGRESS_PAYLOAD_VERSION,
				...body
			}),
			decode: (payload, { claim }) => decodeSlackIngressPayload(payload, claim.id),
			createClaimError: (_kind, claim) => new SlackIngressPayloadError(`Slack ingress payload ${claim.id} was invalid.`)
		},
		onDurableAdmission: async (raw) => {
			if (raw.kind === "events-api") await raw.afterDurableAdmission?.();
		},
		deliver: async (raw, lifecycle, claim) => {
			const laneKey = claim.laneKey ?? inspectSlackIngress(raw).laneKey;
			let releaseSession;
			let releaseChannel;
			let routedSession;
			let adoptOnCompletion = false;
			const settleSession = () => {
				adoptOnCompletion = false;
				releaseSession?.();
			};
			const settleTurn = () => {
				settleSession();
				releaseChannel?.();
				lifecycle.abortSignal.removeEventListener("abort", settleTurn);
			};
			const settleRoutedTurn = async (settle) => {
				try {
					await settle();
				} finally {
					settleTurn();
				}
			};
			const retainChannelTurn = () => {
				if (releaseChannel) return;
				const channelTurn = createDeferred();
				const channelTurns = activeChannelTurns.get(laneKey) ?? /* @__PURE__ */ new Set();
				channelTurns.add(channelTurn.promise);
				activeChannelTurns.set(laneKey, channelTurns);
				releaseChannel = () => channelTurn.resolve();
				channelTurn.promise.then(() => {
					channelTurns.delete(channelTurn.promise);
					if (channelTurns.size === 0 && activeChannelTurns.get(laneKey) === channelTurns) activeChannelTurns.delete(laneKey);
				});
				lifecycle.abortSignal.addEventListener("abort", settleTurn, { once: true });
			};
			const routedLifecycle = {
				...lifecycle,
				onDispatchWaiting: () => {
					lifecycle.abortSignal.throwIfAborted();
					retainChannelTurn();
					adoptOnCompletion = true;
					lifecycle.onDeferred();
					lifecycle.onAdoptionFinalizing();
					monitor.requestDrain();
				},
				onSessionRouted: async (sessionKey) => {
					if (routedSession !== void 0) {
						if (routedSession !== sessionKey) throw new Error("Slack ingress session ownership changed after routing.");
						return;
					}
					lifecycle.abortSignal.throwIfAborted();
					routedSession = sessionKey;
					adoptOnCompletion = true;
					const previousTurn = activeSessionTurns.get(sessionKey);
					const releasedCurrentTurn = createDeferred();
					const currentTurn = previousTurn ? previousTurn.then(() => releasedCurrentTurn.promise) : releasedCurrentTurn.promise;
					activeSessionTurns.set(sessionKey, currentTurn);
					retainChannelTurn();
					currentTurn.then(() => {
						if (activeSessionTurns.get(sessionKey) === currentTurn) activeSessionTurns.delete(sessionKey);
					});
					releaseSession = () => releasedCurrentTurn.resolve();
					lifecycle.onDeferred();
					if (previousTurn) lifecycle.onAdoptionFinalizing();
					monitor.requestDrain();
					await previousTurn;
					lifecycle.abortSignal.throwIfAborted();
				},
				onAdopted: () => settleRoutedTurn(() => lifecycle.onAdopted()),
				onDeferred: () => {
					lifecycle.onDeferred();
					settleSession();
					monitor.requestDrain();
				},
				onAbandoned: () => settleRoutedTurn(() => lifecycle.onAbandoned()),
				onDropped: (reason) => settleRoutedTurn(() => lifecycle.onDropped ? lifecycle.onDropped(reason) : lifecycle.onAbandoned())
			};
			try {
				const event = raw.kind === "events-api" ? asOptionalRecord(raw.body)?.event : void 0;
				if (asOptionalRecord(event)?.type === "channel_id_changed") {
					const channelTurns = activeChannelTurns.get(laneKey);
					if (channelTurns && channelTurns.size > 0) {
						adoptOnCompletion = true;
						lifecycle.onAdoptionFinalizing();
						await Promise.all(channelTurns);
						lifecycle.abortSignal.throwIfAborted();
					}
				}
				if (raw.kind === "relay") {
					if (!relayDispatch) throw new Error("Slack relay ingress dispatcher is not attached.");
					await relayDispatch(raw.message, routedLifecycle);
				} else {
					if (!app) throw new Error("Slack ingress receiver is not attached to a Bolt app.");
					await app.processEvent({
						body: raw.body,
						ack: async () => {},
						...raw.retryNum === void 0 ? {} : { retryNum: raw.retryNum },
						...raw.retryReason === void 0 ? {} : { retryReason: raw.retryReason },
						customProperties: {
							[SLACK_INGRESS_LIFECYCLE_CONTEXT_KEY]: routedLifecycle,
							[SLACK_NATIVE_INGRESS_CONTEXT_KEY]: nativeIngress
						}
					});
				}
				if (adoptOnCompletion) await routedLifecycle.onAdopted();
			} catch (error) {
				try {
					await lifecycle.onFailed?.(error);
				} finally {
					settleTurn();
				}
				throw error;
			}
		},
		deferredClaims: "wait-on-stop",
		pollIntervalMs: options.pollIntervalMs ?? SLACK_INGRESS_POLL_INTERVAL_MS,
		retention: "standard",
		appendRetryDelaysMs: [0],
		drain: {
			resolveNonRetryableFailure: resolveSlackIngressNonRetryableFailure,
			deferredLaneOccupancy: "release",
			deriveLaneKey: (record) => record.payload.kind === "relay" ? resolveSlackIngressLane({ event: record.payload.message }, record.id) : resolveSlackIngressLane(record.payload.body, record.id),
			adoptionStallTimeoutMs: options.adoptionStallTimeoutMs,
			...options.onLog ? { onLog: options.onLog } : {}
		},
		...options.abortSignal ? { abortSignal: options.abortSignal } : {},
		onError: (error) => options.onLog?.(`slack ingress drain failed: ${formatErrorMessage(error)}`)
	});
	const acceptReceiverEvent = async (event) => {
		if (!isSlackEventCallback(event.body)) {
			const receiverApp = app;
			if (!receiverApp) throw new Error("Slack ingress receiver is not attached to a Bolt app.");
			await monitor.dispatchDirect(() => receiverApp.processEvent({
				...event,
				customProperties: {
					...event.customProperties,
					[SLACK_NATIVE_INGRESS_CONTEXT_KEY]: nativeIngress
				}
			}));
			return;
		}
		await monitor.admit({
			kind: "events-api",
			body: event.body,
			...event.retryNum === void 0 ? {} : { retryNum: event.retryNum },
			...event.retryReason === void 0 ? {} : { retryReason: event.retryReason },
			afterDurableAdmission: () => event.ack()
		});
	};
	const acceptRelayEvent = async (event) => {
		await monitor.admit({
			kind: "relay",
			deliveryId: event.deliveryId,
			message: event.message
		});
	};
	return {
		wrapReceiver: (receiver) => ({
			init: (nextApp) => {
				app = nextApp;
				receiver.init({ processEvent: acceptReceiverEvent });
			},
			start: (...args) => receiver.start(...args),
			stop: (...args) => receiver.stop(...args)
		}),
		acceptRelayEvent,
		attachRelayDispatch: (dispatch) => {
			relayDispatch = dispatch;
		},
		start: monitor.start,
		stop: monitor.stop,
		waitForIdle: monitor.waitForIdle
	};
}
// extensions/slack/src/monitor/events/assistant.ts
function registerSlackAssistantEvents(params) {
	const { ctx, trackEvent } = params;
	for (const eventName of ["assistant_thread_started", "assistant_thread_context_changed"]) ctx.app.event(eventName, async ({ event, body, context }) => {
		if (ctx.shouldDropMismatchedSlackEvent(body)) return;
		trackEvent?.();
		const getPrevious = ctx.getSlackAssistantThreadContext;
		const assistantEvent = event;
		const thread = assistantEvent.assistant_thread;
		if (!thread) {
			logVerbose(`slack ${eventName} dropped: missing assistant thread channel/thread`);
			return;
		}
		const channelId = thread.channel_id?.trim();
		const threadTs = thread.thread_ts?.trim();
		if (!channelId || !threadTs) {
			logVerbose(`slack ${eventName} dropped: missing assistant thread channel/thread`);
			return;
		}
		const previous = getPrevious?.(channelId, threadTs);
		const threadContext = thread.context;
		const eventContext = assistantEvent.context;
		const resolveContextString = (key, previousValue) => threadContext?.[key]?.trim() || eventContext?.[key]?.trim() || previousValue;
		const enterpriseContext = threadContext && "enterprise_id" in threadContext ? threadContext : eventContext;
		const assistantThread = {
			assistantChannelId: channelId,
			threadTs,
			channelId: resolveContextString("channel_id", previous?.channelId),
			teamId: resolveContextString("team_id", previous?.teamId),
			enterpriseId: enterpriseContext?.enterprise_id === null ? null : enterpriseContext?.enterprise_id?.trim() || previous?.enterpriseId
		};
		ctx.saveSlackAssistantThreadContext(assistantThread);
		if (eventName === "assistant_thread_started") await ctx.setSlackSuggestedPrompts({
			...resolveSlackIngressTurnLifecycle(context) ? { retryTransientErrors: true } : {},
			channelId: assistantThread.assistantChannelId,
			threadTs: assistantThread.threadTs,
			title: "Try asking",
			prompts: DEFAULT_SLACK_SUGGESTED_PROMPTS
		});
		else {
			const initialMessage = ((await ctx.app.client.conversations.replies({
				token: ctx.botToken,
				channel: assistantThread.assistantChannelId,
				ts: assistantThread.threadTs,
				include_all_metadata: true,
				limit: 4
			})).messages ?? []).find((message) => !message.subtype && message.user === ctx.botUserId && message.ts);
			if (!initialMessage?.ts) return;
			await ctx.app.client.chat.update({
				token: ctx.botToken,
				channel: assistantThread.assistantChannelId,
				ts: initialMessage.ts,
				text: initialMessage.text ?? "",
				blocks: Array.isArray(initialMessage.blocks) ? initialMessage.blocks : [],
				metadata: buildSlackAssistantThreadMetadata(assistantThread)
			});
		}
	});
}
// extensions/slack/src/channel-migration.ts
function migrateSlackChannelConfig(params) {
	let migrated = false;
	let skippedExisting = false;
	for (const channels of [params.accountId ? resolveAccountEntry(params.cfg.channels?.slack?.accounts, normalizeAccountId$1(params.accountId))?.channels : void 0, params.cfg.channels?.slack?.channels]) {
		const { oldChannelId, newChannelId } = params;
		if (!channels || oldChannelId === newChannelId || !Object.hasOwn(channels, oldChannelId)) continue;
		if (Object.hasOwn(channels, newChannelId)) {
			skippedExisting = true;
			continue;
		}
		const channelConfig = channels[oldChannelId];
		if (!channelConfig) continue;
		channels[newChannelId] = channelConfig;
		delete channels[oldChannelId];
		migrated = true;
	}
	return {
		migrated,
		skippedExisting
	};
}
// extensions/slack/src/monitor/events/channels.ts
function registerSlackChannelEvents(params) {
	const { ctx, trackEvent } = params;
	for (const [eventName, kind] of [["channel_created", "created"], ["channel_rename", "renamed"]]) ctx.app.event(eventName, async (args) => {
		const { event, body, context, client } = args;
		const eventScope = resolveSlackMonitorEventScope({
			ctx,
			body,
			context,
			client
		});
		if (eventScope === null || ctx.shouldDropMismatchedSlackEvent(body)) return;
		trackEvent?.();
		const channel = event.channel;
		const channelId = channel?.id;
		const channelName = kind === "renamed" ? channel?.name_normalized ?? channel?.name : channel?.name;
		const eventId = body.event_id;
		const runtimeContext = await params.ctx.readRuntimeContext();
		if (!runtimeContext.isChannelAllowed({
			teamId: eventScope?.teamId ?? runtimeContext.teamId,
			channelId,
			channelName,
			channelType: "channel"
		})) return;
		const label = resolveSlackChannelLabel({
			channelId,
			channelName
		});
		const route = await runtimeContext.resolveSlackSystemEventRoute({
			channelId,
			channelType: "channel",
			eventScope
		});
		enqueueRoutedSystemEvent(`Slack channel ${kind}: ${label}.`, route, { contextKey: `slack:channel:${eventScope ? `${eventScope.teamId}:` : ""}${kind}:${channelId ?? channelName ?? "unknown"}:${eventId}` });
	});
}
function registerSlackChannelIdChangedEvent(params) {
	const { ctx, trackEvent } = params;
	ctx.app.event("channel_id_changed", async ({ event, body, context }) => {
		const turnAdoptionLifecycle = resolveSlackIngressTurnLifecycle(context);
		try {
			if (ctx.shouldDropMismatchedSlackEvent(body)) return;
			trackEvent?.();
			const payload = event;
			const oldChannelId = payload.old_channel_id;
			const newChannelId = payload.new_channel_id;
			if (!oldChannelId || !newChannelId) return;
			const channelInfo = await ctx.resolveChannelName(newChannelId);
			const label = resolveSlackChannelLabel({
				channelId: newChannelId,
				channelName: channelInfo?.name
			});
			ctx.runtime.log?.(warn(`[slack] Channel ID changed: ${oldChannelId} → ${newChannelId} (${label})`));
			if (!resolveChannelConfigWrites({
				cfg: ctx.cfg,
				channelId: "slack",
				accountId: ctx.accountId
			})) {
				ctx.runtime.log?.(warn("[slack] Config writes disabled; skipping channel config migration."));
				return;
			}
			const { snapshot } = await readConfigFileSnapshotForWrite();
			const preview = migrateSlackChannelConfig({
				cfg: structuredClone(snapshot.sourceConfig),
				accountId: ctx.accountId,
				oldChannelId,
				newChannelId
			});
			if (preview.migrated) {
				if ((await mutateConfigFile({
					baseHash: snapshot.hash ?? void 0,
					afterWrite: { mode: "auto" },
					mutate: (draft) => migrateSlackChannelConfig({
						cfg: draft,
						accountId: ctx.accountId,
						oldChannelId,
						newChannelId
					})
				})).result?.migrated) ctx.runtime.log?.(warn("[slack] Channel config migrated and saved successfully."));
			} else if (preview.skippedExisting) ctx.runtime.log?.(warn(`[slack] Channel config already exists for ${newChannelId}; leaving ${oldChannelId} unchanged`));
			else ctx.runtime.log?.(warn(`[slack] No config found for old channel ID ${oldChannelId}; migration logged only`));
		} catch (err) {
			ctx.runtime.error?.(danger(`slack channel_id_changed handler failed: ${formatErrorMessage(err)}`));
			if (turnAdoptionLifecycle) throw err;
		}
	});
}
// extensions/slack/src/monitor/deferred-action-routing.ts
function resolveSlackDeferredActionTarget(params) {
	if (!params.id) throw new Error("Slack deferred action is missing a target ID");
	if (!params.eventScope) return {
		peerId: params.id,
		target: `${params.kind}:${params.id}`
	};
	const target = `team:${encodeURIComponent(params.eventScope.teamId)}:${params.kind}:${encodeURIComponent(params.id)}`;
	return {
		peerId: target,
		target
	};
}
// extensions/slack/src/monitor/events/interaction-event.ts
const SLACK_INTERACTION_EVENT_PREFIX = "Slack interaction: ";
const REDACTED_INTERACTION_VALUE = "[redacted]";
const SLACK_INTERACTION_EVENT_MAX_CHARS = 2400;
const SLACK_INTERACTION_STRING_MAX_CHARS = 160;
const SLACK_INTERACTION_ARRAY_MAX_ITEMS = 64;
const SLACK_INTERACTION_COMPACT_INPUTS_MAX_ITEMS = 3;
const SLACK_INTERACTION_REDACTED_KEYS = /* @__PURE__ */ new Set([
	"triggerId",
	"responseUrl",
	"workflowTriggerUrl",
	"privateMetadata",
	"viewHash"
]);
function sanitizeSlackInteractionPayloadValue(value, key) {
	if (value === void 0) return;
	if (key && SLACK_INTERACTION_REDACTED_KEYS.has(key)) {
		if (typeof value !== "string" || value.trim().length === 0) return;
		return REDACTED_INTERACTION_VALUE;
	}
	if (typeof value === "string") return truncateSlackText(value, SLACK_INTERACTION_STRING_MAX_CHARS);
	if (Array.isArray(value)) {
		const sanitized = value.slice(0, SLACK_INTERACTION_ARRAY_MAX_ITEMS).map((entry) => sanitizeSlackInteractionPayloadValue(entry)).filter((entry) => entry !== void 0);
		if (value.length > SLACK_INTERACTION_ARRAY_MAX_ITEMS) sanitized.push(`…+${value.length - SLACK_INTERACTION_ARRAY_MAX_ITEMS} more`);
		return sanitized;
	}
	if (!value || typeof value !== "object") return value;
	const output = {};
	for (const [entryKey, entryValue] of Object.entries(value)) {
		const sanitized = sanitizeSlackInteractionPayloadValue(entryValue, entryKey);
		if (sanitized === void 0) continue;
		if (typeof sanitized === "string" && sanitized.length === 0) continue;
		if (Array.isArray(sanitized) && sanitized.length === 0) continue;
		output[entryKey] = sanitized;
	}
	return output;
}
function buildCompactSlackInteractionPayload(payload) {
	const rawInputs = Array.isArray(payload.inputs) ? payload.inputs : [];
	const compactInputs = rawInputs.slice(0, SLACK_INTERACTION_COMPACT_INPUTS_MAX_ITEMS).flatMap((entry) => {
		const typed = asOptionalObjectRecord(entry);
		if (!typed) return [];
		return [{
			actionId: typed.actionId,
			blockId: typed.blockId,
			actionType: typed.actionType,
			inputKind: typed.inputKind,
			selectedValues: typed.selectedValues,
			selectedLabels: typed.selectedLabels,
			inputValue: typed.inputValue,
			inputNumber: typed.inputNumber,
			selectedDate: typed.selectedDate,
			selectedTime: typed.selectedTime,
			selectedDateTime: typed.selectedDateTime,
			richTextPreview: typed.richTextPreview
		}];
	});
	return {
		interactionType: payload.interactionType,
		actionId: payload.actionId,
		callbackId: payload.callbackId,
		actionType: payload.actionType,
		actionTs: payload.actionTs,
		userId: payload.userId,
		teamId: payload.teamId,
		channelId: payload.channelId ?? payload.routedChannelId,
		messageTs: payload.messageTs,
		threadTs: payload.threadTs,
		messageUserId: payload.messageUserId,
		messageText: payload.messageText,
		viewId: payload.viewId,
		isCleared: payload.isCleared,
		selectedValues: payload.selectedValues,
		selectedLabels: payload.selectedLabels,
		selectedDate: payload.selectedDate,
		selectedTime: payload.selectedTime,
		selectedDateTime: payload.selectedDateTime,
		workflowId: payload.workflowId,
		routedChannelType: payload.routedChannelType,
		pluginHandled: payload.pluginHandled,
		pluginNamespace: payload.pluginNamespace,
		pluginDuplicate: payload.pluginDuplicate,
		pluginSystemEvent: payload.pluginSystemEvent,
		inputs: compactInputs.length > 0 ? compactInputs : void 0,
		inputsOmitted: rawInputs.length > SLACK_INTERACTION_COMPACT_INPUTS_MAX_ITEMS ? rawInputs.length - SLACK_INTERACTION_COMPACT_INPUTS_MAX_ITEMS : void 0,
		payloadTruncated: true
	};
}
function formatSlackInteractionSystemEvent(payload) {
	const toEventText = (value) => `${SLACK_INTERACTION_EVENT_PREFIX}${JSON.stringify(value)}`;
	const sanitizedPayload = sanitizeSlackInteractionPayloadValue(payload) ?? {};
	let eventText = toEventText(sanitizedPayload);
	if (eventText.length <= SLACK_INTERACTION_EVENT_MAX_CHARS) return eventText;
	eventText = toEventText(sanitizeSlackInteractionPayloadValue(buildCompactSlackInteractionPayload(sanitizedPayload)));
	if (eventText.length <= SLACK_INTERACTION_EVENT_MAX_CHARS) return eventText;
	return toEventText({
		interactionType: sanitizedPayload.interactionType,
		actionId: sanitizedPayload.actionId ?? "unknown",
		userId: sanitizedPayload.userId,
		channelId: sanitizedPayload.channelId ?? sanitizedPayload.routedChannelId,
		payloadTruncated: true
	});
}
async function captureSlackInteractionEventRoute(route, log) {
	try {
		const expectedTarget = await getSlackRuntime().system.captureSessionEventTarget(route.agentId, route.sessionKey);
		return {
			agentId: route.agentId,
			sessionKey: route.sessionKey,
			expectedTarget
		};
	} catch (error) {
		log?.(`slack:interaction follow-up capture refused: ${String(error)}`);
		return;
	}
}
async function enqueueSlackInteractionEvent(payload, route, options, log) {
	try {
		const receipt = getSlackRuntime().system.enqueueSessionEvent(typeof payload === "string" ? payload : formatSlackInteractionSystemEvent(payload), {
			...options,
			createIfMissing: true,
			expectedTarget: route.expectedTarget,
			agentId: route.agentId,
			sessionKey: route.sessionKey
		});
		const accepted = await receipt.accepted;
		if (!accepted.ok) {
			log?.(`slack:interaction follow-up refused: ${accepted.error}`);
			return false;
		}
		receipt.settled.then((outcome) => {
			if (outcome.status !== "completed") log?.(`slack:interaction follow-up ${outcome.status}: ${outcome.error ?? "cancelled"}`);
		});
		return true;
	} catch (error) {
		log?.(`slack:interaction follow-up refused: ${String(error)}`);
		return false;
	}
}
// extensions/slack/src/interactive-dispatch.ts
const dispatchSlackInteractive = createChannelInteractiveDispatcher({
	channel: "slack",
	interactiveKey: "interaction"
});
async function dispatchSlackPluginInteractiveHandler(params) {
	const senderId = params.ctx.senderId?.trim();
	const rawBaseConversationId = params.channelType === "im" ? senderId ? `user:${senderId}` : "" : params.ctx.conversationId.trim();
	const threadId = params.ctx.threadId?.trim() || void 0;
	const qualify = (value) => params.teamId ? `team:${encodeURIComponent(params.teamId)}:${value}` : value;
	const baseConversationId = qualify(rawBaseConversationId);
	const qualifiedThreadId = threadId ? qualify(threadId) : void 0;
	const qualifiedParentConversationId = params.ctx.parentConversationId ? qualify(params.ctx.parentConversationId) : void 0;
	return await dispatchSlackInteractive({
		...params,
		dedupeId: qualify(params.interactionId),
		conversation: {
			channel: "slack",
			accountId: params.ctx.accountId,
			conversationId: qualifiedThreadId ?? baseConversationId,
			parentConversationId: qualifiedThreadId ? qualifiedParentConversationId ?? baseConversationId : qualifiedParentConversationId,
			threadId: qualifiedThreadId
		}
	});
}
// extensions/slack/src/monitor/events/interactions.approval-sender.ts
function resolveSlackPluginApprovalSender(params) {
	const senderId = formatSlackTarget({
		kind: "user",
		id: params.userId,
		teamId: params.eventScope?.teamId ?? params.ctx.teamId
	});
	return {
		senderId,
		authorized: isSlackPluginApprovalAuthorizedSender({
			cfg: params.ctx.cfg,
			accountId: params.ctx.accountId,
			senderId
		})
	};
}
// extensions/slack/src/monitor/events/modal-input-summary.ts
function readOptionValues(options, read) {
	if (!Array.isArray(options)) return [];
	return options.map((option) => option && typeof option === "object" ? read(option) : void 0);
}
function collectRichTextFragments(value, out) {
	const typed = asOptionalObjectRecord(value);
	if (!typed) return;
	if (typeof typed.text === "string") out.push(typed.text);
	if (Array.isArray(typed.elements)) for (const child of typed.elements) collectRichTextFragments(child, out);
}
function summarizeRichTextPreview(value) {
	const fragments = [];
	collectRichTextFragments(value, fragments);
	const joined = fragments.join(" ").replace(/\s+/g, " ").trim();
	return joined ? truncateSlackText(joined, 120) : void 0;
}
function summarizeAction(action) {
	const typed = action;
	const actionType = typed.type;
	const selectedUsers = normalizeUniqueTrimmedStringList([...typed.selected_user ? [typed.selected_user] : [], ...Array.isArray(typed.selected_users) ? typed.selected_users : []]);
	const selectedChannels = normalizeUniqueTrimmedStringList([...typed.selected_channel ? [typed.selected_channel] : [], ...Array.isArray(typed.selected_channels) ? typed.selected_channels : []]);
	const selectedConversations = normalizeUniqueTrimmedStringList([...typed.selected_conversation ? [typed.selected_conversation] : [], ...Array.isArray(typed.selected_conversations) ? typed.selected_conversations : []]);
	const selectedValues = normalizeUniqueTrimmedStringList([
		...typed.selected_option?.value ? [typed.selected_option.value] : [],
		...readOptionValues(typed.selected_options, (option) => option.value),
		...selectedUsers,
		...selectedChannels,
		...selectedConversations
	]);
	const selectedLabels = normalizeUniqueTrimmedStringList([...typed.selected_option?.text?.text ? [typed.selected_option.text.text] : [], ...readOptionValues(typed.selected_options, (option) => option.text?.text)]);
	const inputValue = typeof typed.value === "string" ? typed.value : void 0;
	const inputNumber = actionType === "number_input" && inputValue != null ? parseStrictFiniteNumber(inputValue) : void 0;
	const inputEmail = actionType === "email_text_input" && inputValue?.includes("@") ? inputValue : void 0;
	const inputUrl = actionType === "url_text_input" && inputValue ? URL.parse(inputValue)?.toString() : void 0;
	const richTextValue = actionType === "rich_text_input" ? typed.rich_text_value : void 0;
	const richTextPreview = summarizeRichTextPreview(richTextValue);
	return {
		actionType,
		inputKind: actionType === "number_input" ? "number" : actionType === "email_text_input" ? "email" : actionType === "url_text_input" ? "url" : actionType === "rich_text_input" ? "rich_text" : inputValue != null ? "text" : void 0,
		value: typed.value,
		selectedValues: selectedValues.length > 0 ? selectedValues : void 0,
		selectedUsers: selectedUsers.length > 0 ? selectedUsers : void 0,
		selectedChannels: selectedChannels.length > 0 ? selectedChannels : void 0,
		selectedConversations: selectedConversations.length > 0 ? selectedConversations : void 0,
		selectedLabels: selectedLabels.length > 0 ? selectedLabels : void 0,
		selectedDate: typed.selected_date,
		selectedTime: typed.selected_time,
		selectedDateTime: typeof typed.selected_date_time === "number" ? typed.selected_date_time : void 0,
		inputValue,
		inputNumber,
		inputEmail,
		inputUrl,
		richTextValue,
		richTextPreview,
		workflowTriggerUrl: typed.workflow?.trigger_url,
		workflowId: typed.workflow?.workflow_id
	};
}
function summarizeSlackViewState(values) {
	const blocks = asOptionalObjectRecord(values);
	if (!blocks) return [];
	const entries = [];
	for (const [blockId, blockValue] of Object.entries(blocks)) {
		const actions = asOptionalObjectRecord(blockValue);
		if (!actions) continue;
		for (const [actionId, rawAction] of Object.entries(actions)) {
			const action = asOptionalObjectRecord(rawAction);
			if (!action) continue;
			const actionSummary = summarizeAction(action);
			entries.push({
				blockId,
				actionId,
				...actionSummary
			});
		}
	}
	return entries;
}
function formatInteractionSelectionLabel(params) {
	if (params.summary.actionType === "button" && params.buttonText?.trim()) return params.buttonText.trim();
	const selected = params.summary.selectedLabels?.length ? params.summary.selectedLabels : params.summary.selectedValues;
	if (selected?.length) return selected.length <= 3 ? selected.join(", ") : `${selected.slice(0, 3).join(", ")} +${selected.length - 3}`;
	if (params.summary.selectedDate) return params.summary.selectedDate;
	if (params.summary.selectedTime) return params.summary.selectedTime;
	if (typeof params.summary.selectedDateTime === "number") {
		const selectedDateTime = timestampMsToIsoString(params.summary.selectedDateTime * 1e3);
		if (selectedDateTime) return selectedDateTime;
	}
	if (params.summary.richTextPreview) return params.summary.richTextPreview;
	return normalizeOptionalString(params.summary.value) ?? params.actionId;
}
// extensions/slack/src/monitor/events/interactions.block-actions.context.ts
function resolveSlackActionValue(summary) {
	return normalizeOptionalString(summary.value) ?? summary.selectedValues?.[0];
}
function buildSlackPluginInteractionData(params) {
	const actionId = normalizeOptionalString(params.actionId) ?? "";
	if (!actionId) return null;
	const payload = resolveSlackActionValue(params.summary) ?? "";
	if (isSlackReplyActionId(actionId) || isSlackCallbackActionId(actionId)) return payload || null;
	return payload ? `${actionId}:${payload}` : actionId;
}
function isSlackReplyActionId(actionId) {
	return actionId === "openclaw:reply_button" || actionId === "openclaw:reply_select" || actionId.startsWith(`openclaw:reply_button:`) || actionId.startsWith(`openclaw:reply_select:`);
}
function isSlackReplyLinkAction(parsed) {
	if (parsed.actionId.replace(/:\d+$/u, "") === "openclaw:session_link") return true;
	if (parsed.actionId === "openclaw:reply_link" || parsed.actionId.startsWith(`openclaw:reply_link:`)) return true;
	const legacyUrl = normalizeOptionalString(parsed.typedAction.url);
	return Boolean(legacyUrl && isSlackReplyActionId(parsed.actionId));
}
function buildSlackPluginInteractionId(parsed) {
	return [
		normalizeOptionalString(parsed.userId) ?? "",
		normalizeOptionalString(parsed.channelId) ?? "",
		normalizeOptionalString(parsed.messageTs) ?? "",
		normalizeOptionalString(parsed.typedBody.trigger_id) ?? "",
		normalizeOptionalString(parsed.actionId) ?? "",
		resolveSlackActionValue(parsed.actionSummary) ?? ""
	].join(":");
}
function parseSlackBlockAction(params) {
	const typedBody = params.body;
	const typedAction = asOptionalRecord(params.action);
	if (!typedAction) {
		params.log?.(`slack:interaction malformed action payload channel=${typedBody.channel?.id ?? typedBody.container?.channel_id ?? "unknown"} user=${typedBody.user?.id ?? "unknown"}`);
		return null;
	}
	const typedActionWithText = typedAction;
	return {
		typedBody,
		typedAction,
		typedActionWithText,
		actionId: typeof typedActionWithText.action_id === "string" ? typedActionWithText.action_id : "unknown",
		blockId: typedActionWithText.block_id,
		userId: typedBody.user?.id ?? "unknown",
		channelId: typedBody.channel?.id ?? typedBody.container?.channel_id,
		messageTs: typedBody.message?.ts ?? typedBody.container?.message_ts,
		threadTs: typedBody.container?.thread_ts ?? typedBody.message?.thread_ts,
		actionSummary: summarizeAction(typedAction)
	};
}
// extensions/slack/src/monitor/events/interactions.block-actions.ts
async function respondEphemeral(respond, text) {
	if (!respond) return;
	try {
		await respond({
			text,
			response_type: "ephemeral",
			replace_original: false
		});
	} catch {}
}
async function updateSlackInteractionMessage(params, message) {
	const { channelId, messageTs } = params.parsed;
	if (!channelId || !messageTs) return;
	await (params.eventScope?.client ?? params.ctx.app.client).chat.update({
		channel: channelId,
		ts: messageTs,
		text: message.text,
		...message.blocks ? { blocks: message.blocks } : {}
	});
}
function resolveSlackApprovalTerminalLabel(approval) {
	if (approval.status === "allowed" || approval.status === "denied") return formatApprovalDecisionLabel(approval.decision);
	return approval.status === "expired" ? "Expired" : "Cancelled";
}
function removeSlackApprovalControls(blocks) {
	return blocks.flatMap((block) => {
		if (!block || typeof block !== "object" || Array.isArray(block)) return [block];
		const typedBlock = block;
		if (typedBlock.type !== "actions" || !Array.isArray(typedBlock.elements)) return [block];
		const elements = typedBlock.elements.filter((element) => typeof element.action_id !== "string" || !isSlackApprovalActionId(element.action_id));
		return elements.length > 0 ? [{
			...block,
			elements
		}] : [];
	});
}
async function authorizeSlackBlockAction(params) {
	const auth = await authorizeSlackSystemEventSender({
		ctx: params.ctx,
		eventScope: params.eventScope,
		senderId: params.parsed.userId,
		channelId: params.parsed.channelId,
		channelType: params.parsed.channelId ? void 0 : "im",
		expectedSenderId: params.parsed.userId,
		interactiveEvent: true
	});
	if (auth.allowed) return auth;
	params.ctx.runtime.log?.(`slack:interaction drop action=${params.parsed.actionId} user=${params.parsed.userId} channel=${params.parsed.channelId ?? "unknown"} reason=${auth.reason ?? "unauthorized"}`);
	await respondEphemeral(params.respond, "You are not authorized to use this control.");
	return { allowed: false };
}
async function handleSlackPluginBindingApproval(params) {
	const pluginBindingApproval = parsePluginBindingApprovalCustomId(params.pluginInteractionData);
	if (!pluginBindingApproval) return false;
	const resolved = await resolvePluginConversationBindingApproval({
		approvalId: pluginBindingApproval.approvalId,
		decision: pluginBindingApproval.decision,
		senderId: params.parsed.userId
	});
	try {
		await updateSlackInteractionMessage(params, {
			text: params.parsed.typedBody.message?.text ?? "",
			blocks: []
		});
	} catch {}
	await respondEphemeral(params.respond, buildPluginBindingResolvedText(resolved));
	return true;
}
async function handleSlackApprovalInteraction(params) {
	const pluginSender = resolveSlackPluginApprovalSender({
		ctx: params.ctx,
		eventScope: params.eventScope,
		userId: params.parsed.userId
	});
	const execApprovalAuthorizedSender = isSlackExecApprovalAuthorizedSender({
		cfg: params.ctx.cfg,
		accountId: params.ctx.accountId,
		senderId: params.parsed.userId
	});
	if (!(params.approval.approvalKind === "plugin" ? pluginSender.authorized : execApprovalAuthorizedSender)) {
		params.ctx.runtime.log?.(`slack:interaction drop ${params.approval.approvalKind} approval user=${params.parsed.userId} (not authorized)`);
		await respondEphemeral(params.respond, "You are not authorized to approve this request.");
		return true;
	}
	try {
		const result = await resolveApprovalOverGateway({
			cfg: params.ctx.cfg,
			approvalId: params.approval.approvalId,
			approvalKind: params.approval.approvalKind,
			decision: params.approval.decision,
			channel: "slack",
			accountId: params.ctx.accountId,
			senderId: params.approval.approvalKind === "plugin" ? pluginSender.senderId : params.parsed.userId
		});
		const terminalLabel = resolveSlackApprovalTerminalLabel(result.approval);
		const prefix = result.applied ? "Resolved" : "Already resolved";
		const { channelId, messageTs } = params.parsed;
		let terminalized = false;
		if (channelId && messageTs) try {
			terminalized = await runSlackApprovalMessageUpdate({
				accountId: params.ctx.accountId,
				channelId,
				messageTs
			}, async () => {
				const { readSlackMessages } = await import("./actions-BNOabmV6.mjs").then((n) => n.t);
				const { messages } = await readSlackMessages(channelId, {
					client: params.eventScope?.client ?? params.ctx.app.client,
					messageId: messageTs,
					threadId: params.parsed.threadTs
				});
				const current = messages[0];
				if (!hasSlackApprovalControl(current?.blocks, params.approval)) return false;
				const blocks = removeSlackApprovalControls(current?.blocks ?? []).filter((block) => {
					const blockId = block.block_id;
					return !(block.type === "section" && blockId === "openclaw_approval_header");
				});
				await updateSlackInteractionMessage(params, {
					text: truncateSlackText(`${prefix}: ${terminalLabel}`, 4e3),
					blocks: [{
						type: "section",
						text: {
							type: "mrkdwn",
							text: `*${prefix}: ${terminalLabel}*`
						}
					}, ...blocks]
				});
				return true;
			});
		} catch {}
		if (!terminalized || !result.applied) await respondEphemeral(params.respond, result.applied ? `Approval resolved: ${terminalLabel}.` : `This approval was already resolved: ${terminalLabel}.`);
	} catch (error) {
		params.ctx.runtime.log?.(`slack:interaction approval resolve failed id=${params.approval.approvalId}: ${String(error)}`);
		if (isApprovalNotFoundError(error)) {
			await respondEphemeral(params.respond, "This approval is no longer pending.");
			return true;
		}
		await respondEphemeral(params.respond, "Could not reach the Gateway to resolve this approval. Try again.");
		throw error;
	}
	return true;
}
async function handleSlackLegacyApprovalInteraction(params) {
	const parsedApproval = parseExecApprovalCommandText(params.pluginInteractionData);
	if (!parsedApproval) return false;
	const pluginSender = resolveSlackPluginApprovalSender({
		ctx: params.ctx,
		eventScope: params.eventScope,
		userId: params.parsed.userId
	});
	const execAuthorized = isSlackExecApprovalAuthorizedSender({
		cfg: params.ctx.cfg,
		accountId: params.ctx.accountId,
		senderId: params.parsed.userId
	});
	const resolveMethods = [];
	if (execAuthorized) resolveMethods.push("exec");
	if (pluginSender.authorized) resolveMethods.push("plugin");
	if (resolveMethods.length === 0) {
		params.ctx.runtime.log?.(`slack:interaction drop legacy approval user=${params.parsed.userId} (not authorized)`);
		await respondEphemeral(params.respond, "You are not authorized to approve this request.");
		return true;
	}
	for (const [index, resolveMethod] of resolveMethods.entries()) try {
		await resolveApprovalOverGateway({
			cfg: params.ctx.cfg,
			approvalId: parsedApproval.approvalId,
			decision: parsedApproval.decision,
			channel: "slack",
			accountId: params.ctx.accountId,
			senderId: resolveMethod === "plugin" ? pluginSender.senderId : params.parsed.userId,
			resolveMethod
		});
		try {
			await updateSlackInteractionMessage(params, {
				text: params.parsed.typedBody.message?.text ?? "",
				blocks: []
			});
		} catch {}
		return true;
	} catch (error) {
		if (index + 1 < resolveMethods.length && isApprovalNotFoundError(error)) continue;
		params.ctx.runtime.log?.(`slack:interaction legacy approval resolve failed id=${parsedApproval.approvalId}: ${String(error)}`);
		throw error;
	}
	return true;
}
async function resolveSlackBlockActionCommandAuthorized(params) {
	const commandsAllowFrom = params.ctx.cfg.commands?.allowFrom;
	if (commandsAllowFrom != null && typeof commandsAllowFrom === "object" && (Array.isArray(commandsAllowFrom.slack) || Array.isArray(commandsAllowFrom["*"]))) return (await resolveCommandAuthorizationAsync({
		ctx: {
			Provider: "slack",
			Surface: "slack",
			OriginatingChannel: "slack",
			AccountId: params.ctx.accountId,
			ChatType: params.auth.channelType === "im" ? "direct" : "group",
			From: params.parsed.channelId ? `slack:${params.parsed.channelId}` : "slack",
			SenderId: params.parsed.userId
		},
		cfg: params.ctx.cfg,
		commandAuthorized: false
	})).isAuthorizedSender;
	const isDirectMessage = params.auth.channelType === "im";
	const isRoom = params.auth.channelType === "channel" || params.auth.channelType === "group";
	const allowFromLower = await resolveSlackEffectiveAllowFrom(params.ctx, {
		includePairingStore: isDirectMessage,
		eventScope: params.eventScope
	});
	const senderName = (await params.ctx.resolveUserName(params.parsed.userId, params.eventScope).catch(() => void 0))?.name;
	let channelUsers = [];
	if (isRoom && params.parsed.channelId) channelUsers = resolveSlackChannelConfig({
		teamId: params.eventScope?.teamId ?? params.ctx.teamId,
		allowUnscoped: params.ctx.installationIdentity?.kind !== "enterprise",
		channelId: params.parsed.channelId,
		channelName: params.auth.channelName,
		channels: params.ctx.channelsConfig,
		channelKeys: params.ctx.channelsConfigKeys,
		defaultRequireMention: params.ctx.defaultRequireMention,
		allowNameMatching: params.ctx.allowNameMatching
	})?.users ?? [];
	return (await resolveSlackCommandIngress({
		ctx: params.ctx,
		teamId: params.eventScope?.teamId ?? params.ctx.teamId,
		senderId: params.parsed.userId,
		senderName,
		channelType: params.auth.channelType ?? "channel",
		channelId: params.parsed.channelId ?? "slack-interaction",
		ownerAllowFromLower: allowFromLower,
		channelUsers,
		allowTextCommands: false,
		hasControlCommand: true,
		eventKind: "button",
		modeWhenAccessGroupsOff: "configured"
	})).commandAccess.authorized;
}
async function updateSlackLegacyBlockAction(params) {
	const originalBlocks = params.parsed.typedBody.message?.blocks;
	if (!Array.isArray(originalBlocks) || !params.parsed.channelId || !params.parsed.messageTs || !params.parsed.blockId) return;
	try {
		const selectedLabel = formatInteractionSelectionLabel({
			actionId: params.parsed.actionId,
			summary: params.parsed.actionSummary,
			buttonText: params.parsed.typedActionWithText.text?.text
		});
		const userId = normalizeOptionalString(params.parsed.userId);
		const actor = userId ? ` by <@${userId}>` : "";
		await updateSlackInteractionMessage(params, {
			text: params.parsed.typedBody.message?.text ?? "",
			blocks: originalBlocks.map((block) => {
				const typedBlock = block;
				if (typedBlock.type === "actions" && typedBlock.block_id === params.parsed.blockId) return {
					type: "context",
					elements: [{
						type: "mrkdwn",
						text: `:white_check_mark: *${escapeSlackMrkdwn(selectedLabel)}* selected${actor}`
					}]
				};
				return block;
			})
		});
	} catch {
		await respondEphemeral(params.respond, `Button "${params.parsed.actionId}" clicked!`);
	}
}
function registerSlackBlockActionHandler(params) {
	params.ctx.app.action(/.+/, async (args) => {
		const { ack, body, action, respond } = args;
		await ack();
		const runtimeContext = await params.ctx.readRuntimeContext();
		const eventScope = resolveSlackInteractionEventScope(runtimeContext, args, "action");
		if (eventScope === null) return;
		const parsed = parseSlackBlockAction({
			body,
			action,
			log: runtimeContext.runtime.log
		});
		if (!parsed) return;
		if (isSlackReplyLinkAction(parsed)) return;
		params.trackEvent?.();
		const actionContext = {
			ctx: runtimeContext,
			eventScope,
			parsed,
			respond
		};
		if (isSlackApprovalActionId(parsed.actionId)) {
			const approval = decodeSlackApprovalAction(resolveSlackActionValue(parsed.actionSummary));
			if (!approval) {
				runtimeContext.runtime.log?.(`slack:interaction drop malformed approval action user=${parsed.userId} channel=${parsed.channelId ?? "unknown"}`);
				await respondEphemeral(respond, "This approval action is invalid or expired.");
				return;
			}
			await handleSlackApprovalInteraction({
				...actionContext,
				approval
			});
			return;
		}
		if (isSlackQuestionActionId(parsed.actionId)) {
			const question = decodeSlackQuestionAction(parsed.actionSummary.value);
			if (!question) {
				await respondEphemeral(respond, "This question action is invalid or expired.");
				return;
			}
			if (!(await authorizeSlackBlockAction(actionContext)).allowed) return;
			await resolveSlackQuestionAction({
				action: question,
				cfg: runtimeContext.cfg,
				accountId: runtimeContext.accountId,
				userId: parsed.userId,
				respond: async (text) => await respondEphemeral(respond, text)
			});
			return;
		}
		const pluginInteractionData = buildSlackPluginInteractionData({
			actionId: parsed.actionId,
			summary: parsed.actionSummary
		});
		if (pluginInteractionData && isSlackReplyActionId(parsed.actionId)) {
			if (await handleSlackLegacyApprovalInteraction({
				...actionContext,
				pluginInteractionData
			})) return;
		}
		const auth = await authorizeSlackBlockAction(actionContext);
		if (!auth.allowed) return;
		const route = await captureSlackInteractionEventRoute(await runtimeContext.resolveSlackSystemEventRoute({
			channelId: parsed.channelId,
			channelType: auth.channelType,
			senderId: parsed.userId,
			threadTs: parsed.threadTs,
			eventScope
		}), runtimeContext.runtime.log);
		if (!runtimeContext.isRuntimePolicyCurrent()) return;
		if (pluginInteractionData && isSlackReplyActionId(parsed.actionId)) {
			if (await handleSlackPluginBindingApproval({
				...actionContext,
				pluginInteractionData
			})) return;
		} else if (pluginInteractionData) {
			const isAuthorizedSender = await resolveSlackBlockActionCommandAuthorized({
				...actionContext,
				auth
			});
			if (!runtimeContext.isRuntimePolicyCurrent()) return;
			const pluginInteractionId = buildSlackPluginInteractionId(parsed);
			if (await handleSlackPluginBindingApproval({
				...actionContext,
				pluginInteractionData
			})) return;
			const reply = async ({ text, responseType }) => {
				if (text) await respond?.({
					text,
					response_type: responseType ?? "ephemeral"
				});
			};
			const pluginResult = await dispatchSlackPluginInteractiveHandler({
				data: pluginInteractionData,
				interactionId: pluginInteractionId,
				teamId: eventScope?.teamId,
				channelType: auth.channelType,
				ctx: {
					accountId: runtimeContext.accountId,
					interactionId: pluginInteractionId,
					conversationId: parsed.channelId ?? "",
					parentConversationId: void 0,
					threadId: parsed.threadTs,
					senderId: parsed.userId,
					senderUsername: void 0,
					auth: { isAuthorizedSender },
					interaction: {
						kind: parsed.actionSummary.actionType === "button" ? "button" : "select",
						actionId: parsed.actionId,
						blockId: parsed.blockId,
						messageTs: parsed.messageTs,
						threadTs: parsed.threadTs,
						value: parsed.actionSummary.value,
						selectedValues: parsed.actionSummary.selectedValues,
						selectedLabels: parsed.actionSummary.selectedLabels,
						triggerId: parsed.typedBody.trigger_id,
						responseUrl: parsed.typedBody.response_url
					}
				},
				respond: {
					acknowledge: async () => {},
					reply,
					followUp: reply,
					editMessage: async ({ text, blocks }) => {
						await updateSlackInteractionMessage(actionContext, {
							text: text ?? parsed.typedBody.message?.text ?? "",
							blocks: Array.isArray(blocks) ? blocks : void 0
						});
					}
				}
			});
			if (pluginResult.matched && pluginResult.handled) return;
		}
		if (!route || !runtimeContext.isRuntimePolicyCurrent()) return;
		const teamId = args.context.teamId;
		const targetKind = auth.channelType === "im" ? "user" : "channel";
		const targetId = targetKind === "user" ? parsed.userId : parsed.channelId;
		const deferredTarget = targetId ? resolveSlackDeferredActionTarget({
			eventScope,
			kind: targetKind,
			id: targetId
		}) : void 0;
		const eventPayload = {
			interactionType: "block_action",
			actionId: parsed.actionId,
			blockId: parsed.blockId,
			...parsed.actionSummary,
			userId: parsed.userId,
			teamId,
			triggerId: parsed.typedBody.trigger_id,
			responseUrl: parsed.typedBody.response_url,
			channelId: parsed.channelId,
			messageTs: parsed.messageTs,
			threadTs: parsed.threadTs
		};
		runtimeContext.runtime.log?.(`slack:interaction action=${parsed.actionId} type=${parsed.actionSummary.actionType ?? "unknown"} user=${parsed.userId} channel=${parsed.channelId}`);
		const contextParts = [
			"slack:interaction",
			teamId,
			parsed.channelId,
			parsed.messageTs,
			parsed.actionId,
			normalizeOptionalString(parsed.typedActionWithText.action_ts) ?? parsed.typedBody.trigger_id
		].filter(Boolean);
		if (await enqueueSlackInteractionEvent(agentControlText(pluginInteractionData) ?? eventPayload, route, {
			contextKey: contextParts.join(":"),
			deliveryContext: {
				channel: "slack",
				to: deferredTarget?.target,
				accountId: runtimeContext.accountId,
				threadId: parsed.threadTs
			}
		}, runtimeContext.runtime.log) && runtimeContext.isRuntimePolicyCurrent()) await updateSlackLegacyBlockAction(actionContext);
	});
}
// extensions/slack/src/modal-metadata.ts
function parseSlackModalPrivateMetadata(raw) {
	if (typeof raw !== "string" || raw.trim().length === 0) return {};
	try {
		const parsed = JSON.parse(raw);
		return {
			sessionKey: normalizeOptionalString(parsed.sessionKey),
			channelId: normalizeOptionalString(parsed.channelId),
			channelType: normalizeOptionalString(parsed.channelType),
			userId: normalizeOptionalString(parsed.userId),
			pluginInteractiveData: normalizeOptionalString(parsed.pluginInteractiveData)
		};
	} catch {
		return {};
	}
}
// extensions/slack/src/monitor/events/interactions.modal.ts
const OPENCLAW_MODAL_CALLBACK_PREFIX = "openclaw:";
function resolveSlackPluginSystemEventPayload(result) {
	const systemEvent = result?.systemEvent;
	if (!systemEvent) return;
	const output = {
		...systemEvent.summary?.trim() ? { summary: systemEvent.summary } : {},
		...systemEvent.reference?.trim() ? { reference: systemEvent.reference } : {},
		...systemEvent.data ? { data: systemEvent.data } : {}
	};
	return Object.keys(output).length > 0 ? output : void 0;
}
function registerModalLifecycleHandler(params) {
	params.ctx.app.view({
		callback_id: /.*/,
		type: params.interactionType
	}, async (args) => {
		const { ack, body } = args;
		const typedBody = body;
		const metadata = parseSlackModalPrivateMetadata(typedBody.view?.private_metadata);
		if (!typedBody.view?.callback_id?.startsWith(OPENCLAW_MODAL_CALLBACK_PREFIX) && !metadata.pluginInteractiveData) return;
		await ack();
		const eventScope = resolveSlackInteractionEventScope(params.ctx, args, params.interactionType);
		if (eventScope === null) return;
		params.trackEvent?.();
		const runtimeCtx = await params.ctx.readRuntimeContext();
		const teamId = args.context.teamId;
		const interactionType = params.interactionType;
		const callbackId = typedBody.view?.callback_id ?? "unknown";
		const userId = typedBody.user?.id ?? "unknown";
		const viewId = typedBody.view?.id;
		const inputs = summarizeSlackViewState(typedBody.view?.state?.values);
		const resolveModalSessionRouting = async () => {
			const metadataAgentId = metadata.sessionKey ? resolveAgentIdFromSessionKey(metadata.sessionKey) : void 0;
			if (metadata.sessionKey && metadataAgentId && !eventScope) return {
				agentId: metadataAgentId,
				sessionKey: metadata.sessionKey,
				channelId: metadata.channelId,
				channelType: metadata.channelType
			};
			const routing = {
				...await runtimeCtx.resolveSlackSystemEventRoute({
					...metadata.channelId ? {
						channelId: metadata.channelId,
						channelType: metadata.channelType
					} : { channelType: "im" },
					senderId: userId,
					eventScope
				}),
				...metadata.channelId ? {
					channelId: metadata.channelId,
					channelType: metadata.channelType
				} : { channelType: eventScope ? "im" : void 0 }
			};
			if (metadata.sessionKey && (metadata.sessionKey === routing.sessionKey || metadata.sessionKey.startsWith(`${routing.sessionKey}:thread:`))) return {
				...routing,
				sessionKey: metadata.sessionKey
			};
			return routing;
		};
		const sessionRouting = await resolveModalSessionRouting();
		const route = await captureSlackInteractionEventRoute(sessionRouting, runtimeCtx.runtime.log);
		if (!runtimeCtx.isRuntimePolicyCurrent()) return;
		const stateValues = typedBody.view?.state?.values;
		const payload = {
			actionId: `view:${callbackId}`,
			callbackId,
			viewId,
			userId,
			teamId,
			rootViewId: typedBody.view?.root_view_id,
			previousViewId: typedBody.view?.previous_view_id,
			externalId: typedBody.view?.external_id,
			viewHash: typedBody.view?.hash,
			isStackedView: Boolean(typedBody.view?.previous_view_id),
			privateMetadata: typedBody.view?.private_metadata,
			routedChannelId: sessionRouting.channelId,
			routedChannelType: sessionRouting.channelType,
			inputs
		};
		const pluginInteractiveData = metadata.pluginInteractiveData || (callbackId.startsWith(OPENCLAW_MODAL_CALLBACK_PREFIX) ? callbackId.slice(9).trim() || void 0 : void 0);
		const isViewClosed = interactionType === "view_closed";
		const isCleared = typedBody.is_cleared === true;
		const eventPayload = {
			interactionType,
			...payload,
			...isViewClosed ? { isCleared } : {}
		};
		if (isViewClosed) runtimeCtx.runtime.log?.(`slack:interaction view_closed callback=${callbackId} user=${userId} cleared=${isCleared}`);
		else runtimeCtx.runtime.log?.(`slack:interaction view_submission callback=${callbackId} user=${userId} inputs=${payload.inputs.length}`);
		const dispatchPlugin = async (isAuthorizedSender, channelType) => {
			try {
				if (!pluginInteractiveData) return;
				if (!runtimeCtx.isRuntimePolicyCurrent()) return;
				const interactionId = [
					interactionType,
					payload.callbackId,
					payload.viewId,
					payload.userId
				].filter(Boolean).join(":");
				const result = await dispatchSlackPluginInteractiveHandler({
					data: pluginInteractiveData,
					interactionId,
					teamId: eventScope?.teamId,
					channelType,
					ctx: {
						accountId: runtimeCtx.accountId,
						interactionId,
						conversationId: sessionRouting.channelId ?? "",
						parentConversationId: void 0,
						threadId: void 0,
						senderId: payload.userId,
						senderUsername: void 0,
						auth: { isAuthorizedSender },
						interaction: {
							kind: interactionType,
							callbackId: payload.callbackId,
							viewId: payload.viewId,
							rootViewId: payload.rootViewId,
							previousViewId: payload.previousViewId,
							externalId: payload.externalId,
							isStackedView: payload.isStackedView,
							isCleared: isViewClosed ? typedBody.is_cleared === true : void 0,
							inputs: payload.inputs,
							stateValues,
							triggerId: typedBody.trigger_id
						}
					},
					respond: {
						acknowledge: async () => {},
						reply: async () => {},
						followUp: async () => {},
						editMessage: async () => {}
					}
				});
				return {
					...result,
					namespace: result.matched ? pluginInteractiveData.split(":", 1)[0] : void 0,
					systemEvent: result.matched ? resolveSlackPluginSystemEventPayload(result.result) : void 0
				};
			} catch (error) {
				runtimeCtx.runtime.log?.(`slack:interaction modal plugin dispatch failed callback=${callbackId} error=${error instanceof Error ? error.message : String(error)}`);
				return;
			}
		};
		if (!metadata.userId) {
			if (pluginInteractiveData) await dispatchPlugin(false);
			runtimeCtx.runtime.log?.(`slack:interaction drop modal callback=${callbackId} user=${userId} reason=missing-expected-user`);
			return;
		}
		const auth = await authorizeSlackSystemEventSender({
			ctx: runtimeCtx,
			eventScope,
			senderId: userId,
			channelId: sessionRouting.channelId,
			channelType: sessionRouting.channelType,
			expectedSenderId: metadata.userId,
			interactiveEvent: true
		});
		if (!auth.allowed) {
			runtimeCtx.runtime.log?.(`slack:interaction drop modal callback=${callbackId} user=${userId} reason=${auth.reason ?? "unauthorized"}`);
			return;
		}
		const pluginDispatch = await dispatchPlugin(auth.allowed, auth.channelType);
		const pluginEventFields = pluginDispatch?.matched === true ? {
			pluginHandled: pluginDispatch.handled,
			pluginNamespace: pluginDispatch.namespace,
			pluginDuplicate: pluginDispatch.duplicate || void 0,
			pluginSystemEvent: pluginDispatch.systemEvent
		} : {};
		const targetKind = auth.channelType === "im" ? "user" : "channel";
		const targetId = targetKind === "user" ? userId : sessionRouting.channelId;
		const deferredTarget = targetId ? resolveSlackDeferredActionTarget({
			eventScope,
			kind: targetKind,
			id: targetId
		}) : void 0;
		if (!route || !runtimeCtx.isRuntimePolicyCurrent()) return;
		await enqueueSlackInteractionEvent({
			...eventPayload,
			...pluginEventFields
		}, route, {
			contextKey: [
				isViewClosed ? "slack:interaction:view-closed" : "slack:interaction:view",
				teamId,
				callbackId,
				viewId,
				userId
			].filter(Boolean).join(":"),
			deliveryContext: {
				channel: "slack",
				...deferredTarget ? { to: deferredTarget.target } : {},
				accountId: runtimeCtx.accountId
			}
		}, runtimeCtx.runtime.log);
	});
}
// extensions/slack/src/monitor/events/interactions.ts
function registerSlackInteractionEvents(params) {
	const { ctx, trackEvent } = params;
	registerSlackBlockActionHandler(params);
	params.ctx.app.shortcut(/.+/, async (args) => {
		const { ack, body } = args;
		await ack();
		const runtimeContext = await params.ctx.readRuntimeContext();
		const eventScope = resolveSlackInteractionEventScope(runtimeContext, args, "shortcut");
		if (eventScope === null) return;
		const callbackId = body.callback_id?.trim();
		const userId = body.user?.id?.trim();
		if (!callbackId || !userId) {
			runtimeContext.runtime.log?.("slack:interaction drop shortcut reason=invalid-payload");
			return;
		}
		params.trackEvent?.();
		const isMessageShortcut = body.type === "message_action";
		const messageBody = isMessageShortcut ? body : void 0;
		const channelId = messageBody?.channel.id?.trim() || void 0;
		if (isMessageShortcut && !channelId) {
			runtimeContext.runtime.log?.(`slack:interaction drop shortcut callback=${callbackId} user=${userId} reason=missing-channel`);
			return;
		}
		const threadTs = normalizeOptionalString(messageBody?.message.thread_ts);
		const auth = await authorizeSlackSystemEventSender({
			ctx: runtimeContext,
			eventScope,
			senderId: userId,
			channelId,
			channelType: isMessageShortcut ? void 0 : "im",
			expectedSenderId: userId,
			interactiveEvent: true
		});
		if (!auth.allowed) {
			runtimeContext.runtime.log?.(`slack:interaction drop shortcut callback=${callbackId} user=${userId} reason=${auth.reason ?? "unauthorized"}`);
			return;
		}
		const interactionType = isMessageShortcut ? "message_shortcut" : "global_shortcut";
		const messageTs = messageBody?.message.ts || messageBody?.message_ts;
		const teamId = args.context.teamId;
		const deferredTarget = resolveSlackDeferredActionTarget({
			eventScope,
			kind: auth.channelType === "im" ? "user" : "channel",
			id: auth.channelType === "im" ? userId : channelId ?? ""
		});
		const eventPayload = {
			interactionType,
			actionId: `shortcut:${callbackId}`,
			callbackId,
			userId,
			teamId,
			triggerId: body.trigger_id,
			actionTs: body.action_ts,
			channelId,
			channelName: messageBody?.channel.name,
			messageTs,
			threadTs,
			messageUserId: messageBody?.message.user,
			messageText: messageBody?.message.text,
			responseUrl: messageBody?.response_url
		};
		const route = await captureSlackInteractionEventRoute(await runtimeContext.resolveSlackSystemEventRoute({
			channelId,
			channelType: auth.channelType,
			senderId: userId,
			threadTs,
			eventScope
		}), runtimeContext.runtime.log);
		if (!route || !runtimeContext.isRuntimePolicyCurrent()) return;
		const contextKey = [
			"slack:interaction:shortcut",
			interactionType,
			teamId,
			callbackId,
			channelId,
			messageTs,
			body.action_ts
		].filter(Boolean).join(":");
		runtimeContext.runtime.log?.(`slack:interaction ${interactionType} callback=${callbackId} user=${userId} channel=${channelId ?? "direct"}`);
		await enqueueSlackInteractionEvent(eventPayload, route, {
			contextKey,
			deliveryContext: {
				channel: "slack",
				to: deferredTarget.target,
				accountId: runtimeContext.accountId,
				threadId: threadTs
			}
		}, runtimeContext.runtime.log);
	});
	for (const interactionType of ["view_submission", "view_closed"]) registerModalLifecycleHandler({
		ctx,
		trackEvent,
		interactionType
	});
}
// extensions/slack/src/monitor/events/system-event-context.ts
async function authorizeAndResolveSlackSystemEventContext(params) {
	const { senderId, channelId, channelType, eventKind } = params;
	const ctx = await params.ctx.readRuntimeContext();
	const auth = await authorizeSlackSystemEventSender({
		ctx,
		senderId,
		channelId,
		channelType,
		eventScope: params.eventScope,
		retryNameLookup: eventKind.startsWith("member-")
	});
	if (!auth.allowed) {
		logVerbose(`slack: drop ${eventKind} sender ${senderId ?? "unknown"} channel=${channelId ?? "unknown"} reason=${auth.reason ?? "unauthorized"}`);
		return;
	}
	return {
		channelLabel: resolveSlackChannelLabel({
			channelId,
			channelName: auth.channelName
		}),
		route: await ctx.resolveSlackSystemEventRoute({
			channelId,
			channelType: auth.channelType,
			senderId,
			threadTs: auth.channelType === "im" ? void 0 : params.threadTs,
			eventScope: params.eventScope
		})
	};
}
// extensions/slack/src/monitor/events/members.ts
function registerSlackMemberEvents(params) {
	const { ctx, trackEvent } = params;
	for (const verb of ["joined", "left"]) ctx.app.event(`member_${verb}_channel`, async (args) => {
		const { event, body, context, client } = args;
		const eventId = body.event_id;
		try {
			const runtimeContext = await params.ctx.readRuntimeContext();
			const eventScope = resolveSlackMonitorEventScope({
				ctx: runtimeContext,
				body,
				context,
				client
			});
			if (eventScope === null) return;
			if (runtimeContext.shouldDropMismatchedSlackEvent(body)) return;
			trackEvent?.();
			const payload = event;
			const channelId = payload.channel;
			const channelInfo = channelId ? await runtimeContext.resolveChannelName(channelId, eventScope) : {};
			const channelType = channelInfo.type ?? payload.channel_type;
			if (verb === "joined" && payload.user === runtimeContext.botUserId && channelId) {
				const roomType = channelInfo.type;
				if (!roomType) {
					runtimeContext.runtime.log?.(`slack join introduction skipped: channel=${channelId} reason=channel-type-unavailable`);
					return;
				}
				if (roomType === "channel" || roomType === "group") {
					const roomAllowed = runtimeContext.isChannelAllowed({
						teamId: eventScope?.teamId ?? runtimeContext.teamId,
						channelId,
						channelName: channelInfo.name,
						channelType: roomType
					});
					const inviterLabel = roomAllowed && payload.inviter ? (await runtimeContext.resolveUserName(payload.inviter, eventScope)).name ?? payload.inviter : void 0;
					await reportChannelRoomJoin({
						cfg: runtimeContext.cfg,
						channel: "slack",
						accountId: runtimeContext.accountId,
						conversationId: qualifySlackConversationId(channelId, eventScope),
						deliverTo: qualifySlackConversationId(`channel:${channelId}`, eventScope),
						route: await runtimeContext.resolveSlackSystemEventRoute({
							channelId,
							channelType: roomType,
							eventScope
						}),
						inviterLabel,
						roomAllowed,
						resolveRoomContext: async ({ messageLimit }) => {
							const purpose = [channelInfo.purpose, channelInfo.topic].filter((value) => Boolean(value?.trim())).join("\n");
							const roomContext = {
								title: channelInfo.name ? `#${channelInfo.name}` : void 0,
								purpose: purpose || void 0
							};
							try {
								const { messages } = await readSlackMessages(channelId, {
									limit: messageLimit,
									client: eventScope?.client ?? runtimeContext.app.client
								});
								return {
									...roomContext,
									recentMessages: messages.toReversed().flatMap(({ user, text }) => text?.trim() ? [{
										sender: user,
										text
									}] : [])
								};
							} catch {
								return roomContext;
							}
						}
					});
					return;
				}
			}
			const ingressContext = await authorizeAndResolveSlackSystemEventContext({
				ctx: runtimeContext,
				senderId: payload.user,
				channelId,
				channelType,
				eventKind: `member-${verb}`,
				eventScope
			});
			if (!ingressContext) return;
			const userLabel = (payload.user ? await runtimeContext.resolveUserName(payload.user, eventScope) : {})?.name ?? payload.user ?? "someone";
			enqueueRoutedSystemEvent(`Slack: ${userLabel} ${verb} ${ingressContext.channelLabel}.`, ingressContext.route, { contextKey: `slack:member:${eventScope ? `${eventScope.teamId}:` : ""}${verb}:${channelId ?? "unknown"}:${payload.user ?? "unknown"}:${eventId}` });
		} catch (err) {
			ctx.runtime.error?.(danger(`slack ${verb} handler failed: ${formatErrorMessage(err)}`));
			if (err instanceof SlackSystemEventAuthRetryError) throw err;
		}
	});
}
// extensions/slack/src/draft-message-boundaries.ts
const activeDraftsByConversation = /* @__PURE__ */ new Map();
function conversationKey(conversation) {
	return [
		conversation.accountId ?? "default",
		conversation.teamId ?? "",
		conversation.channelId,
		conversation.threadTs ?? ""
	].join(":");
}
function isLaterSlackMessage(candidate, current) {
	const candidateTimestamp = Number(candidate);
	const currentTimestamp = Number(current);
	return Number.isFinite(candidateTimestamp) && Number.isFinite(currentTimestamp) && candidateTimestamp > currentTimestamp;
}
/** Keeps a live preview attached to its actual place in the Slack conversation. */
function trackSlackDraftMessage(conversation) {
	const key = conversationKey(conversation);
	const activeDraft = {
		messageTs: conversation.messageTs,
		onInterveningMessage: conversation.onInterveningMessage
	};
	const drafts = activeDraftsByConversation.get(key) ?? /* @__PURE__ */ new Set();
	drafts.add(activeDraft);
	activeDraftsByConversation.set(key, drafts);
	const stop = () => {
		const currentDrafts = activeDraftsByConversation.get(key);
		currentDrafts?.delete(activeDraft);
		if (currentDrafts?.size === 0) activeDraftsByConversation.delete(key);
	};
	return {
		setMessageTs: (messageTs) => {
			activeDraft.messageTs = messageTs;
			if (activeDraft.latestHumanMessageTs && isLaterSlackMessage(activeDraft.latestHumanMessageTs, messageTs)) activeDraft.onInterveningMessage();
		},
		stop
	};
}
/** A later human message means subsequent assistant output belongs below it. */
function noteSlackDraftConversationMessage(conversation) {
	if (!conversation.messageTs || !conversation.userId || conversation.userId === conversation.botUserId || conversation.botId || conversation.subtype === "bot_message") return;
	const drafts = activeDraftsByConversation.get(conversationKey(conversation));
	if (!drafts) return;
	for (const draft of drafts) {
		if (!draft.messageTs) {
			if (!draft.latestHumanMessageTs || isLaterSlackMessage(conversation.messageTs, draft.latestHumanMessageTs)) draft.latestHumanMessageTs = conversation.messageTs;
			continue;
		}
		if (isLaterSlackMessage(conversation.messageTs, draft.messageTs)) draft.onInterveningMessage();
	}
}
// extensions/slack/src/monitor/message-handler/timestamp.ts
const SLACK_TIMESTAMP_RE = /^\d+(?:\.\d+)?$/;
const MAX_SAFE_SLACK_TIMESTAMP_SECONDS = Number.MAX_SAFE_INTEGER / 1e3;
function resolveSlackTimestampMs(ts) {
	const trimmed = ts?.trim();
	if (!trimmed || !SLACK_TIMESTAMP_RE.test(trimmed)) return;
	const seconds = asFiniteNumberInRange(parseStrictFiniteNumber(trimmed), {
		min: 0,
		max: MAX_SAFE_SLACK_TIMESTAMP_SECONDS
	});
	return seconds === void 0 ? void 0 : Math.round(seconds * 1e3);
}
// extensions/slack/src/monitor/thread.ts
const threadStarterCache = createStaleWhileRevalidateCache({
	maxEntries: 2e3,
	maxPending: Number.POSITIVE_INFINITY,
	ttlMs: 216e5,
	cacheable: (starter) => starter !== null
});
function formatSlackFilePlaceholder(files) {
	return `[attached: ${formatSlackFileReferenceList(files)}]`;
}
function pushUniqueText(parts, value, options = {}) {
	const text = options.preserveWhitespace ? readNonBlankString(value) : normalizeOptionalString(value);
	if (text && !parts.includes(text)) parts.push(text);
}
function resolveSlackAttachmentFallbackText(attachments) {
	if (!Array.isArray(attachments) || attachments.length === 0) return;
	const parts = [];
	for (const attachment of attachments) {
		const excludeTableBlocks = isSlackUnfurlAttachment(attachment);
		const fallbackBlocks = (blocks) => excludeTableBlocks ? blocks?.filter((block) => !hasSlackTableBlock([block])) : blocks;
		pushUniqueText(parts, attachment.pretext);
		pushUniqueText(parts, attachment.title);
		pushUniqueText(parts, attachment.text);
		if (!(hasSlackTableBlock(attachment.blocks) && normalizeOptionalString(attachment.fallback) === "[no preview available]")) pushUniqueText(parts, attachment.fallback);
		for (const field of attachment.fields ?? []) {
			pushUniqueText(parts, field.title);
			pushUniqueText(parts, field.value);
		}
		pushUniqueText(parts, resolveSlackBlocksText(fallbackBlocks(attachment.blocks))?.text, { preserveWhitespace: true });
		pushUniqueText(parts, resolveSlackBlocksText(fallbackBlocks(attachment.message_blocks))?.text, { preserveWhitespace: true });
	}
	return parts.length > 0 ? parts.join("\n") : void 0;
}
function resolveSlackMessageText(message) {
	const messageText = normalizeOptionalString(message.text) ?? resolveSlackAttachmentFallbackText(message.attachments) ?? (message.attachments?.some((attachment) => attachment.is_share === true && (normalizeOptionalString(attachment.image_url) || attachment.files?.length)) ? "[Slack media attachment]" : void 0);
	return resolveSlackMessageText$1({
		...message,
		text: messageText
	}, { preserveMessageTextWhitespace: true });
}
function threadStarterKey(params) {
	return JSON.stringify([
		params.workspaceScope.accountId,
		params.workspaceScope.teamId,
		params.channelId,
		params.threadTs
	]);
}
function invalidateSlackThreadStarter(params) {
	threadStarterCache.delete(threadStarterKey(params));
}
async function resolveSlackThreadStarter(params) {
	try {
		const { value } = await threadStarterCache.read(threadStarterKey(params), async () => {
			const message = (await params.client.conversations.replies({
				channel: params.channelId,
				ts: params.threadTs,
				limit: 1,
				inclusive: true
			}))?.messages?.[0];
			const text = message ? resolveSlackMessageText(message) : void 0;
			const files = message?.files?.length ? message.files : void 0;
			if (!message || !text && !files) return null;
			return {
				text: text || formatSlackFilePlaceholder(files),
				userId: message.user,
				botId: message.bot_id,
				ts: message.ts,
				files
			};
		}, {
			allowStale: false,
			refresh: params.refresh
		});
		return value;
	} catch (err) {
		logVerbose(`slack thread starter fetch failed channel=${params.channelId} ts=${params.threadTs}: ${formatErrorMessage(err)}`);
		return null;
	}
}
const SLACK_THREAD_HISTORY_MAX_PAGES = 3;
function toSlackHistoryMessage(message, text) {
	return {
		text: text ?? formatSlackFilePlaceholder(message.files),
		userId: message.user,
		botId: message.bot_id,
		ts: message.ts,
		files: message.files,
		attachments: message.attachments
	};
}
/**
* Fetches the most recent messages in a Slack thread (excluding the current message).
* Used to populate thread context when a new thread session starts.
*
* Uses cursor pagination and keeps only the latest N retained messages when the full
* thread fits in the bounded fetch window.
*/
async function resolveSlackThreadHistory(params) {
	const maxMessages = params.limit ?? 20;
	if (!Number.isFinite(maxMessages) || maxMessages <= 0) return [];
	const fetchLimit = 200;
	const retained = [];
	let cursor;
	let pagesFetched = 0;
	try {
		do {
			pagesFetched += 1;
			params.assertCurrent?.();
			const response = await params.client.conversations.replies({
				channel: params.channelId,
				ts: params.threadTs,
				limit: fetchLimit,
				inclusive: false,
				...params.currentMessageTs ? { latest: params.currentMessageTs } : {},
				...params.oldest ? { oldest: params.oldest } : {},
				...cursor ? { cursor } : {}
			});
			params.assertCurrent?.();
			for (const msg of response.messages ?? []) {
				const timestamp = resolveSlackTimestampMs(msg.ts);
				const text = resolveSlackMessageText(msg);
				if (!text && !msg.files?.length) continue;
				if (!msg.ts || msg.ts === params.currentMessageTs || params.currentMessageTs && timestamp !== void 0 && Number(msg.ts) >= Number(params.currentMessageTs) || params.oldest && (timestamp === void 0 || Number(msg.ts) <= Number(params.oldest)) || params.excludedMessageIds?.has(msg.ts)) continue;
				if (retained.some(([entry]) => entry.ts === msg.ts)) continue;
				retained.push([msg, text]);
			}
			if (retained.length > maxMessages) retained.splice(0, retained.length - maxMessages);
			cursor = normalizeOptionalString(response.response_metadata?.next_cursor);
			if (response.has_more && !cursor) {
				params.onOmission?.("Slack returned an incomplete thread page without a cursor");
				return [];
			}
		} while (cursor && pagesFetched < SLACK_THREAD_HISTORY_MAX_PAGES);
		if (cursor) {
			logVerbose(`slack thread history capped channel=${params.channelId} ts=${params.threadTs} pages=${SLACK_THREAD_HISTORY_MAX_PAGES}`);
			params.onOmission?.("Slack thread exceeds the three-page automatic history budget");
			return [];
		}
		return retained.map(([message, text]) => toSlackHistoryMessage(message, text));
	} catch (err) {
		params.assertCurrent?.();
		params.onOmission?.(formatErrorMessage(err));
		logVerbose(`slack thread history fetch failed channel=${params.channelId} ts=${params.threadTs}: ${formatErrorMessage(err)}`);
		return [];
	}
}
/** Slack channel history is newest first, unlike chronological thread replies. */
async function resolveSlackChannelHistory(params) {
	if (!Number.isFinite(params.limit) || params.limit <= 0) return [];
	const messages = [];
	const seen = /* @__PURE__ */ new Set();
	let cursor;
	let scanned = 0;
	const maxPages = Math.ceil(params.limit / 200);
	for (let page = 0; page < maxPages; page += 1) {
		params.assertCurrent?.();
		const response = await params.client.conversations.history({
			channel: params.channelId,
			latest: params.currentMessageTs,
			...params.oldest ? { oldest: params.oldest } : {},
			inclusive: false,
			limit: Math.min(200, params.limit - scanned),
			...cursor ? { cursor } : {}
		});
		params.assertCurrent?.();
		for (const message of response.messages ?? []) {
			scanned += 1;
			if (!message.ts || Number(message.ts) >= Number(params.currentMessageTs) || params.oldest && Number(message.ts) <= Number(params.oldest) || params.excludedMessageIds.has(message.ts) || seen.has(message.ts)) continue;
			seen.add(message.ts);
			const text = resolveSlackMessageText(message);
			if (!text && !message.files?.length) continue;
			messages.push(toSlackHistoryMessage(message, text));
		}
		cursor = response.response_metadata?.next_cursor?.trim() || void 0;
		if (!cursor || scanned >= params.limit) break;
	}
	return messages.slice(0, params.limit).reverse();
}
// extensions/slack/src/threading.ts
function resolveSlackThreadContext(params) {
	const incomingThreadTs = params.message.thread_ts;
	const eventTs = params.message.event_ts;
	const messageTs = params.message.ts ?? eventTs;
	const hasThreadTs = typeof incomingThreadTs === "string" && incomingThreadTs.length > 0;
	const isThreadReply = hasThreadTs && (incomingThreadTs !== messageTs || Boolean(params.message.parent_user_id));
	const replyToId = isThreadReply ? incomingThreadTs : void 0;
	const isAssistantDmThreadRoot = hasThreadTs && !isThreadReply && params.isDirectMessage === true;
	return {
		incomingThreadTs,
		messageTs,
		isThreadReply,
		replyToId,
		messageThreadId: isThreadReply || isAssistantDmThreadRoot ? incomingThreadTs : params.replyToMode === "all" ? messageTs : void 0
	};
}
// extensions/slack/src/monitor/events/message-subtype-handlers.ts
function resolveSlackMessageSubtypeHandler(event) {
	const subtype = event.subtype;
	if (subtype !== "message_changed" && subtype !== "message_deleted") return;
	const changed = event;
	const message = changed.message?.thread_ts ? changed.message : changed.previous_message;
	const isChanged = subtype === "message_changed";
	const senderId = isChanged ? changed.message?.user ?? changed.previous_message?.user ?? changed.message?.bot_id ?? changed.previous_message?.bot_id : changed.previous_message?.user ?? changed.previous_message?.bot_id;
	const messageId = isChanged ? changed.message?.ts ?? changed.previous_message?.ts ?? changed.event_ts : event.deleted_ts ?? event.event_ts;
	return {
		eventKind: subtype,
		describe: (channelLabel) => `Slack message ${isChanged ? "edited" : "deleted"} in ${channelLabel}.`,
		contextKey: `slack:message:${isChanged ? "changed" : "deleted"}:${event.channel ?? "unknown"}:${messageId ?? "unknown"}`,
		senderId,
		threadTs: message ? resolveSlackThreadContext({
			message: {
				type: "message",
				channel: event.channel,
				...message
			},
			replyToMode: "off"
		}).replyToId : void 0
	};
}
// extensions/slack/src/monitor/events/messages.ts
const slackInboundLog = createSubsystemLogger("gateway/channels/slack").child("inbound");
function isBotAuthoredEnterpriseEvent(event) {
	return Boolean(normalizeOptionalString(event.bot_id)) || event.subtype === "bot_message";
}
function resolveAssistantMessageChangedSender(params) {
	const payload = asOptionalRecord(asOptionalRecord(params.message?.metadata)?.event_payload);
	if (!payload) return;
	const candidates = /* @__PURE__ */ new Set();
	for (const key of [
		"user",
		"user_id",
		"actor_user_id",
		"author_user_id",
		"slack_user_id"
	]) {
		const id = normalizeOptionalString(payload[key]);
		if (id && id !== params.botUserId && /^[UW][A-Z0-9]+$/.test(id)) candidates.add(id);
	}
	return candidates.size === 1 ? [...candidates][0] : void 0;
}
function isSelfAttributedMessageChange(params) {
	const topUser = normalizeOptionalString(params.event.user);
	const messageUser = normalizeOptionalString(params.message?.user);
	const messageBotId = normalizeOptionalString(params.message?.bot_id);
	return Boolean(params.ctx.botUserId) && (topUser === params.ctx.botUserId || messageUser === params.ctx.botUserId) || Boolean(params.ctx.botId) && messageBotId === params.ctx.botId;
}
function resolveAssistantMessageChangedInbound(params) {
	if (params.event.subtype !== "message_changed") return;
	const changed = params.event;
	const message = asOptionalRecord(changed.message);
	if (!message || !isSelfAttributedMessageChange({
		event: changed,
		message,
		ctx: params.ctx
	})) return;
	if (normalizeSlackChannelType(normalizeOptionalString(changed.channel_type), changed.channel) !== "im") return;
	const senderId = resolveAssistantMessageChangedSender({
		message,
		botUserId: params.ctx.botUserId
	});
	if (!senderId) {
		if (shouldLogVerbose()) logVerbose(`slack: assistant_app_thread message_changed in DM channel=${changed.channel} dropped: no sender resolved from metadata`);
		return;
	}
	return {
		type: "message",
		channel: changed.channel ?? params.event.channel,
		channel_type: "im",
		user: senderId,
		text: normalizeOptionalString(message.text),
		ts: normalizeOptionalString(message.ts) ?? normalizeOptionalString(changed.event_ts),
		thread_ts: normalizeOptionalString(message.thread_ts),
		event_ts: changed.event_ts,
		assistant_thread: asOptionalRecord(message.assistant_thread) ?? asOptionalRecord(changed.assistant_thread),
		files: Array.isArray(message.files) ? message.files : void 0,
		attachments: Array.isArray(message.attachments) ? message.attachments : void 0,
		blocks: Array.isArray(message.blocks) ? message.blocks : void 0
	};
}
function registerSlackMessageEvents(params) {
	const { ctx, handleSlackMessage } = params;
	const noteConversationMessage = (message, eventScope) => {
		noteSlackDraftConversationMessage({
			accountId: ctx.accountId,
			teamId: eventScope?.teamId,
			channelId: message.channel,
			threadTs: message.thread_ts,
			messageTs: message.ts ?? message.event_ts,
			userId: normalizeOptionalString(message.user),
			botUserId: ctx.botUserId,
			botId: normalizeOptionalString(message.bot_id),
			subtype: "subtype" in message ? normalizeOptionalString(message.subtype) : void 0
		});
	};
	for (const source of ["message", "app_mention"]) ctx.app.event(source, async ({ event, body, context, client }) => {
		const turnAdoptionLifecycle = resolveSlackIngressTurnLifecycle(context);
		try {
			const eventScope = resolveSlackMonitorEventScope({
				ctx,
				body,
				context,
				client,
				onDrop: (reason) => logVerbose(`slack: drop event (${reason})`)
			});
			if (eventScope === null || ctx.shouldDropMismatchedSlackEvent(body)) return;
			const message = event;
			let assistantChangedInbound;
			if (source === "message") {
				ctx.rememberSlackChannelType(message.channel, message.channel_type, eventScope);
				if (event.type === "message" && event.subtype === "message_changed") {
					const editedTs = event.message?.ts ?? event.previous_message?.ts;
					if (editedTs) invalidateSlackThreadStarter({
						channelId: message.channel,
						threadTs: editedTs,
						workspaceScope: {
							accountId: ctx.accountId,
							teamId: eventScope?.teamId ?? ctx.teamId
						}
					});
				}
				assistantChangedInbound = resolveAssistantMessageChangedInbound({
					event: message,
					ctx
				});
				if (!assistantChangedInbound && message.subtype === "message_changed" && isSelfAttributedMessageChange({
					event: message,
					message: asOptionalRecord(message.message),
					ctx
				})) return;
				const subtypeHandler = assistantChangedInbound ? void 0 : resolveSlackMessageSubtypeHandler(message);
				if (subtypeHandler) {
					const ingressContext = await authorizeAndResolveSlackSystemEventContext({
						ctx,
						senderId: subtypeHandler.senderId,
						channelId: message.channel,
						threadTs: subtypeHandler.threadTs,
						eventKind: subtypeHandler.eventKind,
						eventScope
					});
					if (!ingressContext) return;
					enqueueRoutedSystemEvent(subtypeHandler.describe(ingressContext.channelLabel), ingressContext.route, { contextKey: `${subtypeHandler.contextKey}:${body.event_id}` });
					return;
				}
			} else {
				const mention = event;
				if (eventScope && isBotAuthoredEnterpriseEvent(mention)) {
					logVerbose("slack: drop enterprise bot-authored app_mention");
					return;
				}
				const { type: channelType, lookupFailureCategory } = await (async () => {
					const explicitType = normalizeOptionalString(mention.channel_type);
					if (explicitType) return { type: normalizeSlackChannelType(explicitType, mention.channel) };
					const rememberedType = ctx.recallSlackChannelType(mention.channel, eventScope);
					if (rememberedType) return { type: normalizeSlackChannelType(rememberedType, mention.channel) };
					const resolved = await ctx.resolveChannelName(mention.channel, eventScope);
					return {
						type: resolved.type ? normalizeSlackChannelType(resolved.type, mention.channel) : void 0,
						lookupFailureCategory: resolved.lookupFailureCategory
					};
				})();
				if (!channelType) {
					const channelId = /^[CDG][A-Z0-9]{1,32}$/.test(mention.channel) ? mention.channel : "unrecognized";
					const category = lookupFailureCategory ?? "missing_type";
					slackInboundLog.info(`Slack app_mention skipped: conversation type unresolved; channelId=${channelId} lookupFailureCategory=${category}; waiting for message event`, {
						channelId,
						lookupFailureCategory: category
					});
					return;
				}
				if (channelType === "im" || channelType === "mpim") return;
				const from = `slack:${eventScope?.teamId ?? ctx.teamId}:channel:${mention.channel}:user:${normalizeOptionalString(mention.user) ?? "unknown"}`;
				slackInboundLog.info(`Inbound app_mention ${from} -> bot:${ctx.botUserId} (${channelType}, ${normalizeOptionalString(mention.text)?.length ?? 0} chars)`);
			}
			const inbound = assistantChangedInbound ?? message;
			noteConversationMessage(inbound, eventScope);
			await handleSlackMessage(inbound, {
				source,
				senderAuthentication: assistantChangedInbound ? void 0 : resolveSlackSenderAuthentication(context),
				...source === "app_mention" ? { wasMentioned: true } : {},
				eventScope,
				...turnAdoptionLifecycle ? { turnAdoptionLifecycle } : {},
				...eventScope || turnAdoptionLifecycle ? { awaitDispatch: true } : {}
			});
		} catch (err) {
			if (turnAdoptionLifecycle) throw err;
			const handler = source === "app_mention" ? "mention handler" : "handler";
			ctx.runtime.error?.(danger(`slack ${handler} failed: ${formatErrorMessage(err)}`));
		}
	});
}
// extensions/slack/src/monitor/session-run-targets.ts
async function captureSlackSessionTargetGuard(ctx, route, isActive) {
	return captureSessionEntryCurrentCheckAsync({
		agentId: route.agentId,
		sessionKey: route.sessionKey,
		storePath: resolveStorePath(ctx.cfg.session?.store, { agentId: route.agentId }),
		isActive
	});
}
const runs = /* @__PURE__ */ new WeakMap();
function addressKey(address) {
	return JSON.stringify([
		address.eventScope?.teamId ?? "",
		address.channelId,
		address.threadTs
	]);
}
/** Registers the exact publisher before status/output; the dispatch owner must release it. */
function registerSlackSessionRun(ctx, address, route) {
	if (!address.threadTs) return () => {};
	const byAddress = runs.get(ctx.app) ?? /* @__PURE__ */ new Map();
	runs.set(ctx.app, byAddress);
	const key = addressKey(address);
	const targets = byAddress.get(key) ?? /* @__PURE__ */ new Set();
	byAddress.set(key, targets);
	const target = {
		route,
		isActive: () => targets.has(target)
	};
	targets.add(target);
	return () => {
		targets.delete(target);
		if (targets.size === 0 && byAddress.get(key) === targets) byAddress.delete(key);
	};
}
function getSlackSessionRuns(ctx, address) {
	const targets = [...runs.get(ctx.app)?.get(addressKey(address)) ?? []];
	return [...new Map(targets.map((target) => [target.route.sessionKey, target])).values()].map((target) => ({
		route: target.route,
		isActive: () => targets.some((candidate) => candidate.route.sessionKey === target.route.sessionKey && candidate.isActive())
	}));
}
// extensions/slack/src/monitor/message-handler/prepare-routing.ts
async function resolveSlackRoutingContext(params) {
	const { ctx, account, message, chatType, channelConfig, seedTopLevelRoomThread, assistantThreadTs, agentViewThreadTs, eventScope } = params;
	const isDirectMessage = chatType === "direct";
	const isRoom = chatType === "channel";
	const replyToMode = channelConfig?.replyToMode ?? resolveSlackReplyToMode(account, chatType);
	const threadContext = resolveSlackThreadContext({
		message,
		replyToMode,
		isDirectMessage
	});
	const threadTs = threadContext.incomingThreadTs;
	const isThreadReply = threadContext.isThreadReply;
	const seedCandidateThreadId = threadContext.incomingThreadTs ?? threadContext.messageTs;
	const routedThreadId = isDirectMessage ? assistantThreadTs ?? agentViewThreadTs : (isThreadReply && threadTs ? threadTs : void 0) ?? (!isThreadReply && isRoom && seedTopLevelRoomThread && replyToMode !== "off" && seedCandidateThreadId ? seedCandidateThreadId : void 0);
	const baseConversationId = qualifySlackConversationId(isDirectMessage ? `user:${message.user ?? "unknown"}` : message.channel, eventScope);
	const runtimeBindingThreadId = routedThreadId ?? (isDirectMessage && isThreadReply ? threadTs : void 0);
	const bindingRoute = await resolveSlackConversationBindingRouteAsync({
		cfg: ctx.cfg,
		resolveRoute: ({ boundAgentId, bindingOwnerAvailable }) => resolveSlackAgentRoute({
			cfg: boundAgentId || !bindingOwnerAvailable ? { session: ctx.cfg.session } : normalizeSlackRouteBindingConfig(ctx.cfg),
			defaultAgentId: boundAgentId,
			accountId: account.accountId,
			teamId: eventScope?.teamId || ctx.teamId || void 0,
			peer: {
				kind: chatType,
				id: isDirectMessage ? message.user ?? "unknown" : message.channel
			},
			eventScope
		}),
		accountId: account.accountId,
		baseConversationId,
		runtimeBindingThreadId,
		bindingsEnabled: !eventScope
	});
	const runtimeRoute = bindingRoute.runtimeRoute;
	const configuredBinding = bindingRoute.configuredRoute?.bindingResolution ?? null;
	const configuredBindingSessionKey = bindingRoute.configuredRoute?.boundSessionKey ?? "";
	const route = bindingRoute.route;
	const threadKeys = runtimeRoute.boundSessionKey || configuredBindingSessionKey ? {
		sessionKey: route.sessionKey,
		parentSessionKey: void 0
	} : resolveThreadSessionKeys({
		baseSessionKey: route.sessionKey,
		threadId: routedThreadId,
		parentSessionKey: routedThreadId && ctx.threadInheritParent ? route.sessionKey : void 0
	});
	const sessionKey = threadKeys.sessionKey;
	return {
		route,
		runtimeBinding: runtimeRoute.bindingRecord,
		runtimeBoundSessionKey: runtimeRoute.boundSessionKey,
		configuredBinding,
		configuredBindingSessionKey,
		chatType,
		replyToMode,
		threadContext,
		threadTs,
		isThreadReply,
		threadKeys,
		sessionKey
	};
}
async function resolveSlackSessionEventRoutingContext(params) {
	const { ctx, message, eventScope } = params;
	const threadTs = message.thread_ts;
	const routing = await resolveSlackRoutingContext(params);
	const address = {
		agentId: routing.route.agentId,
		storePath: resolveStorePath(ctx.cfg.session?.store, { agentId: routing.route.agentId }),
		channel: "slack",
		accountId: params.account.accountId,
		kind: routing.chatType,
		peerId: qualifySlackRoutePeerId({
			id: params.chatType === "direct" ? message.user ?? "unknown" : message.channel,
			kind: params.chatType === "direct" ? "user" : "channel",
			eventScope
		})
	};
	const threadAddress = {
		...address,
		threadId: threadTs
	};
	const liveAddress = {
		channelId: message.channel,
		threadTs,
		eventScope
	};
	let allowDirectParent = false;
	const readOwner = async () => {
		const recorded = await getConversationSessionAsync(threadAddress);
		if (recorded) return {
			route: {
				...routing.route,
				sessionKey: recorded.sessionKey
			},
			source: "recorded"
		};
		const live = getSlackSessionRuns(ctx, liveAddress).at(-1);
		if (live) return {
			route: live.route,
			source: "live",
			isActive: live.isActive
		};
		const parent = allowDirectParent ? await getConversationSessionAsync(address) : void 0;
		return parent ? {
			route: {
				...routing.route,
				sessionKey: parent.sessionKey
			},
			source: "parent"
		} : void 0;
	};
	let owner = await readOwner();
	if (!owner && params.chatType === "direct" && threadTs) {
		const assistantContext = ctx.getSlackAssistantThreadContext(message.channel, threadTs, eventScope);
		const managedThread = !eventScope && (await ctx.isSlackManagedViewThread(message.channel, threadTs) || await ctx.isSlackAgentView());
		allowDirectParent = !(assistantContext ?? (managedThread ? void 0 : await readSlackAssistantThreadContext({
			client: eventScope?.client ?? ctx.app.client,
			channelId: message.channel,
			threadTs
		}))) && !managedThread;
		owner = await readOwner();
	}
	if (!owner) throw new Error("No recorded session owns this Slack conversation");
	const { route } = owner;
	const ownerAddress = {
		...address,
		agentId: route.agentId,
		storePath: resolveStorePath(ctx.cfg.session?.store, { agentId: route.agentId })
	};
	const ownerThreadAddress = {
		...ownerAddress,
		threadId: threadTs
	};
	if (owner.source === "live" && params.chatType === "direct") allowDirectParent = (await getConversationSessionAsync(ownerAddress))?.sessionKey === route.sessionKey;
	const readLiveOwner = () => getSlackSessionRuns(ctx, liveAddress).at(-1);
	const current = await captureSessionEntryCurrentCheckAsync({
		agentId: route.agentId,
		sessionKey: route.sessionKey,
		storePath: ownerAddress.storePath,
		isActive: params.intent === "stop" ? owner.isActive : void 0,
		matchGeneration: params.intent === "stop",
		errorMessage: params.intent === "title" ? "Slack conversation owner changed before the title update" : "The selected session changed before it could be stopped.",
		alternatives: [
			{ conversations: [{
				...ownerThreadAddress,
				sessionKey: route.sessionKey
			}] },
			{
				conversations: [{
					...ownerThreadAddress,
					sessionKey: null
				}],
				isActive: () => readLiveOwner()?.route.sessionKey === route.sessionKey
			},
			...allowDirectParent ? [{
				conversations: [{
					...ownerThreadAddress,
					sessionKey: null
				}, {
					...ownerAddress,
					sessionKey: route.sessionKey
				}],
				isActive: () => !readLiveOwner()
			}] : []
		]
	});
	return {
		...routing,
		route,
		sessionKey: route.sessionKey,
		isCurrentSession: current.isCurrent,
		sessionSource: current.source,
		release: current.release
	};
}
// extensions/slack/src/monitor/dm-auth.ts
async function authorizeSlackDirectMessage(params) {
	if (!params.ctx.dmEnabled || params.ctx.dmPolicy === "disabled") {
		await params.onDisabled();
		return false;
	}
	if (params.ctx.dmPolicy === "open" && params.allowFromLower.includes("*")) return true;
	const senderName = (await params.resolveSenderName(params.senderId)).name;
	const allowMatch = resolveSlackAllowListMatch({
		allowList: params.allowFromLower,
		teamId: params.eventScope?.teamId ?? params.ctx.teamId,
		id: params.senderId,
		name: senderName,
		allowNameMatching: params.ctx.allowNameMatching
	});
	const allowMatchMeta = formatAllowlistMatchMeta(allowMatch);
	if (allowMatch.allowed) return true;
	if (params.ctx.dmPolicy === "pairing") {
		const pairingSenderId = formatSlackTarget({
			teamId: params.eventScope?.teamId,
			kind: "user",
			id: params.senderId
		});
		await createChannelPairingChallengeIssuer({
			channel: "slack",
			accountId: params.accountId,
			upsertPairingRequest: async ({ id, meta }) => await upsertChannelPairingRequest({
				channel: "slack",
				id,
				accountId: params.accountId,
				meta
			})
		})({
			senderId: pairingSenderId,
			senderIdLine: `Your Slack user id: ${params.senderId}`,
			meta: {
				name: senderName,
				teamId: params.eventScope?.teamId,
				senderId: params.senderId
			},
			sendPairingReply: params.sendPairingReply,
			onCreated: () => {
				params.log(`slack pairing request sender=${params.senderId} name=${senderName ?? "unknown"} (${allowMatchMeta})`);
			},
			onReplyError: (err) => {
				params.log(`slack pairing reply failed for ${params.senderId}: ${formatErrorMessage(err)}`);
			}
		});
		return false;
	}
	await params.onUnauthorized({
		allowMatchMeta,
		senderName
	});
	return false;
}
// extensions/slack/src/monitor/external-arg-menu-store.ts
const SLACK_EXTERNAL_ARG_MENU_TOKEN_BYTES = 18;
const SLACK_EXTERNAL_ARG_MENU_TOKEN_PATTERN = new RegExp(`^[A-Za-z0-9_-]{${Math.ceil(24)}}$`);
const SLACK_EXTERNAL_ARG_MENU_TTL_MS = 6e5;
const SLACK_EXTERNAL_ARG_MENU_PREFIX = "openclaw_cmdarg_ext:";
function createSlackExternalArgMenuToken(store) {
	let token;
	do
		token = generateSecureToken(SLACK_EXTERNAL_ARG_MENU_TOKEN_BYTES);
	while (store.has(token));
	return token;
}
function createSlackExternalArgMenuStore() {
	const store = /* @__PURE__ */ new Map();
	return {
		create(params, now = Date.now()) {
			pruneExpiredMapEntries(store, now);
			const token = createSlackExternalArgMenuToken(store);
			store.set(token, {
				choices: params.choices,
				userId: params.userId,
				expiresAt: now + SLACK_EXTERNAL_ARG_MENU_TTL_MS
			});
			return token;
		},
		readToken(raw) {
			if (typeof raw !== "string" || !raw.startsWith("openclaw_cmdarg_ext:")) return;
			const token = raw.slice(20).trim();
			return SLACK_EXTERNAL_ARG_MENU_TOKEN_PATTERN.test(token) ? token : void 0;
		},
		get(token, now = Date.now()) {
			pruneExpiredMapEntries(store, now);
			return store.get(token);
		}
	};
}
// extensions/slack/src/monitor/response-url-budget.ts
const SLACK_RESPONSE_URL_MAX_CALLS = 5;
var SlackResponseAlreadyReportedError = class extends Error {};
/** Count every response_url attempt, including requests Slack rejects. */
function createSlackResponseUrlBudget(respond) {
	let remaining = SLACK_RESPONSE_URL_MAX_CALLS;
	return {
		remaining: () => remaining,
		respond: async (payload) => {
			if (remaining <= 0) throw new Error("Slack response_url cannot be used more than 5 times.");
			remaining -= 1;
			return await respond(payload);
		}
	};
}
// extensions/slack/src/monitor/room-context.ts
function resolveSlackRoomContextHints(params) {
	return {
		channelMetadata: params.isRoomish ? buildChannelMetadata({
			source: "slack",
			label: "Slack channel description",
			entries: [params.channelInfo?.topic, params.channelInfo?.purpose]
		}) : void 0,
		groupSystemPrompt: params.isRoomish ? normalizeOptionalString(params.channelConfig?.systemPrompt) : void 0
	};
}
// extensions/slack/src/monitor/slash-menu-model-context.ts
async function resolveSlackCommandMenuModelContext(params) {
	if (!params.sessionKey.trim()) return {};
	try {
		const defaultModel = resolveDefaultModelForAgent({
			cfg: params.cfg,
			agentId: params.agentId
		});
		const storePath = resolveStorePath(params.cfg.session?.store, { agentId: params.agentId });
		const entry = await getSessionEntryAsync({
			agentId: params.agentId,
			storePath,
			sessionKey: params.sessionKey
		});
		let provider;
		let model;
		if (entry?.modelOverrideSource === "auto" && normalizeOptionalString(entry.modelOverride)) {
			provider = defaultModel.provider;
			model = defaultModel.model;
		} else {
			const override = await resolveStoredModelOverrideAsync({
				sessionEntry: entry,
				sessionKey: params.sessionKey,
				defaultProvider: defaultModel.provider,
				loadSessionEntry: (sessionKey) => getSessionEntryAsync({
					agentId: params.agentId,
					storePath,
					sessionKey
				})
			});
			provider = override?.model ? override.provider || defaultModel.provider : normalizeOptionalString(entry?.providerOverride) ?? normalizeOptionalString(entry?.modelProvider);
			model = override?.model ? override.model : normalizeOptionalString(entry?.modelOverride) ?? normalizeOptionalString(entry?.model);
		}
		return {
			...provider ? { provider } : {},
			...model ? { model } : {},
			agentRuntime: resolveEffectiveAgentRuntime({
				cfg: params.cfg,
				provider: provider ?? defaultModel.provider,
				modelId: model ?? defaultModel.model,
				agentId: params.agentId,
				sessionKey: params.sessionKey,
				sessionEntry: entry
			})
		};
	} catch {
		return {};
	}
}
// extensions/slack/src/monitor/slash.ts
const SLACK_COMMAND_ARG_ACTION_ID = "openclaw_cmdarg";
const SLACK_COMMAND_ARG_ACTION_LISTENER = /^openclaw_cmdarg/;
const SLACK_COMMAND_ARG_VALUE_PREFIX = "cmdarg";
const SLACK_COMMAND_ARG_BUTTON_ROW_SIZE = 5;
const SLACK_COMMAND_ARG_OVERFLOW_MIN = 3;
const SLACK_COMMAND_ARG_OVERFLOW_MAX = 5;
const SLACK_COMMAND_ARG_SELECT_OPTIONS_MAX = 100;
const SLACK_COMMAND_ARG_SELECT_OPTION_TEXT_MAX = 75;
const SLACK_COMMAND_ARG_SELECT_OPTION_VALUE_MAX = 150;
const SLACK_COMMAND_ARG_BUTTON_TEXT_MAX = 75;
const SLACK_COMMAND_ARG_BUTTON_VALUE_MAX = 2e3;
const SLACK_COMMAND_ARG_CONFIRM_TEXT_MAX = 300;
const SLACK_HEADER_TEXT_MAX = 150;
const SLACK_COMMAND_ARG_ACTION_BLOCKS_MAX = 47;
const loadSlashDispatchRuntime = createLazyRuntimeModule(() => import("./slash-dispatch.runtime-ojZXDu3u.mjs"));
const loadPluginCommandRuntime = createLazyRuntimeModule(() => import("openclaw/plugin-sdk/plugin-command-runtime"));
const slackExternalArgMenuStore = createSlackExternalArgMenuStore();
function buildSlackArgMenuConfirm(params) {
	const command = escapeSlackMrkdwn(params.command);
	const arg = escapeSlackMrkdwn(params.arg);
	return {
		title: {
			type: "plain_text",
			text: "Confirm selection"
		},
		text: {
			type: "mrkdwn",
			text: truncateSlackText(`Run */${command}* with *${arg}* set to this value?`, SLACK_COMMAND_ARG_CONFIRM_TEXT_MAX)
		},
		confirm: {
			type: "plain_text",
			text: "Run command"
		},
		deny: {
			type: "plain_text",
			text: "Cancel"
		}
	};
}
function encodeSlackCommandArgValue(parts) {
	return [
		SLACK_COMMAND_ARG_VALUE_PREFIX,
		encodeURIComponent(parts.command),
		encodeURIComponent(parts.arg),
		encodeURIComponent(parts.value),
		encodeURIComponent(parts.userId)
	].join("|");
}
function parseSlackCommandArgValue(raw) {
	if (!raw) return null;
	const parts = raw.split("|");
	if (parts.length !== 5 || parts[0] !== SLACK_COMMAND_ARG_VALUE_PREFIX) return null;
	try {
		const [command, arg, value, userId] = parts.slice(1).map(decodeURIComponent);
		return command && arg && value && userId ? {
			command,
			arg,
			value,
			userId
		} : null;
	} catch {
		return null;
	}
}
function buildSlackArgMenuOptions(choices) {
	return choices.map((choice) => ({
		text: {
			type: "plain_text",
			text: truncateSlackText(choice.label, SLACK_COMMAND_ARG_SELECT_OPTION_TEXT_MAX)
		},
		value: choice.value
	}));
}
function buildSlackCommandArgMenuBlocks(params) {
	const encodedChoices = params.choices.map((choice) => ({
		label: choice.label,
		value: encodeSlackCommandArgValue({
			command: params.command,
			arg: params.arg,
			value: choice.value,
			userId: params.userId
		})
	}));
	const canUseStaticSelect = encodedChoices.every((choice) => choice.value.length <= SLACK_COMMAND_ARG_SELECT_OPTION_VALUE_MAX);
	const canUseOverflow = canUseStaticSelect && encodedChoices.length >= SLACK_COMMAND_ARG_OVERFLOW_MIN && encodedChoices.length <= SLACK_COMMAND_ARG_OVERFLOW_MAX;
	const canUseExternalSelect = params.supportsExternalSelect && canUseStaticSelect && encodedChoices.length > SLACK_COMMAND_ARG_SELECT_OPTIONS_MAX;
	const confirm = buildSlackArgMenuConfirm({
		command: params.command,
		arg: params.arg
	});
	const selectElement = {
		action_id: SLACK_COMMAND_ARG_ACTION_ID,
		confirm
	};
	const rows = canUseOverflow ? [{ elements: [{
		...selectElement,
		type: "overflow",
		options: buildSlackArgMenuOptions(encodedChoices)
	}] }] : canUseExternalSelect ? [{
		block_id: `${SLACK_EXTERNAL_ARG_MENU_PREFIX}${params.createExternalMenuToken(encodedChoices)}`,
		elements: [{
			...selectElement,
			type: "external_select",
			min_query_length: 0,
			placeholder: {
				type: "plain_text",
				text: `Search ${params.arg}`
			}
		}]
	}] : encodedChoices.length <= SLACK_COMMAND_ARG_BUTTON_ROW_SIZE || !canUseStaticSelect ? chunkItems(encodedChoices.filter((choice) => choice.value.length <= SLACK_COMMAND_ARG_BUTTON_VALUE_MAX), SLACK_COMMAND_ARG_BUTTON_ROW_SIZE).map((choices, rowIndex) => ({ elements: choices.map((choice, colIndex) => ({
		type: "button",
		action_id: `${SLACK_COMMAND_ARG_ACTION_ID}_${rowIndex}_${colIndex}`,
		text: {
			type: "plain_text",
			text: truncateSlackText(choice.label, SLACK_COMMAND_ARG_BUTTON_TEXT_MAX)
		},
		value: choice.value,
		confirm
	})) })) : chunkItems(encodedChoices, SLACK_COMMAND_ARG_SELECT_OPTIONS_MAX).map((choices, index) => ({ elements: [{
		...selectElement,
		type: "static_select",
		placeholder: {
			type: "plain_text",
			text: index === 0 ? `Choose ${params.arg}` : `Choose ${params.arg} (${index + 1})`
		},
		options: buildSlackArgMenuOptions(choices)
	}] }));
	const headerText = truncateSlackText(`/${params.command}: choose ${params.arg}`, SLACK_HEADER_TEXT_MAX);
	const sectionText = truncateSlackText(params.title, 3e3);
	const contextText = truncateSlackText(`Select one option to continue /${params.command} (${params.arg})`, 3e3);
	const visibleRows = rows.slice(0, SLACK_COMMAND_ARG_ACTION_BLOCKS_MAX);
	return [
		{
			type: "header",
			text: {
				type: "plain_text",
				text: headerText
			}
		},
		{
			type: "section",
			text: {
				type: "mrkdwn",
				text: sectionText
			}
		},
		{
			type: "context",
			elements: [{
				type: "mrkdwn",
				text: contextText
			}]
		},
		...visibleRows.map((row) => Object.assign({ type: "actions" }, row))
	];
}
const NON_PLUGIN_COMMAND_DISPATCH = Object.freeze({ kind: "non-plugin" });
function createSlackCommandHandler(params) {
	const { ctx: monitor, account: startupAccount, trackEvent } = params;
	const runtime = monitor.runtime;
	const slashCommand = resolveSlackSlashCommandConfig(monitor.slashCommand ?? startupAccount.config.slashCommand);
	return async (p) => {
		const { command, ack, respond: respondWithoutBudget, body, eventScope, prompt, commandArgs, commandDefinition, pluginCommandReplyOptions } = p;
		const responseBudget = p.responseTransport === "web-api" ? {
			respond: respondWithoutBudget,
			remaining: () => void 0
		} : createSlackResponseUrlBudget(respondWithoutBudget);
		const respond = responseBudget.respond;
		const respondEphemeral = (text) => respond({
			text,
			response_type: "ephemeral"
		});
		let cfg = monitor.cfg;
		let releaseSessionTarget;
		try {
			if (monitor.shouldDropMismatchedSlackEvent?.(body)) {
				await ack();
				runtime.log?.(`slack: drop slash command from user=${command.user_id ?? "unknown"} channel=${command.channel_id ?? "unknown"} (mismatched app/team)`);
				return false;
			}
			trackEvent?.();
			if (!prompt.trim()) {
				await ack({
					text: "Message required.",
					response_type: "ephemeral"
				});
				return false;
			}
			await ack();
			const ctx = await monitor.readRuntimeContext();
			cfg = ctx.cfg;
			const account = resolveSlackAccount({
				cfg,
				accountId: params.account.accountId
			});
			if (ctx.botUserId && command.user_id === ctx.botUserId) return false;
			const channelInfo = await ctx.resolveChannelName(command.channel_id, eventScope);
			const channelType = normalizeSlackChannelType(channelInfo?.type ?? (command.channel_name === "directmessage" ? "im" : void 0), command.channel_id);
			const chatType = resolveSlackChatType(channelType);
			const isDirectMessage = channelType === "im";
			const isGroupDm = channelType === "mpim";
			const isRoom = channelType === "channel" || channelType === "group";
			const isRoomish = isRoom || isGroupDm;
			if (!ctx.isChannelAllowed({
				teamId: eventScope?.teamId ?? ctx.teamId,
				channelId: command.channel_id,
				channelName: channelInfo?.name,
				channelType
			})) {
				await respondEphemeral("This channel is not allowed.");
				return false;
			}
			const effectiveAllowFromLower = await resolveSlackEffectiveAllowFrom(ctx, {
				includePairingStore: isDirectMessage,
				eventScope
			});
			let channelConfig = null;
			if (isDirectMessage) {
				if (!await authorizeSlackDirectMessage({
					ctx,
					accountId: ctx.accountId,
					senderId: command.user_id,
					eventScope,
					allowFromLower: effectiveAllowFromLower,
					resolveSenderName: (userId) => ctx.resolveUserName(userId, eventScope),
					sendPairingReply: async (text) => {
						await respondEphemeral(text);
					},
					onDisabled: async () => {
						await respondEphemeral("Slack DMs are disabled.");
					},
					onUnauthorized: async ({ allowMatchMeta }) => {
						logVerbose(`slack: blocked slash sender ${command.user_id} (dmPolicy=${ctx.dmPolicy}, ${allowMatchMeta})`);
						await respondEphemeral("You are not authorized to use this command.");
					},
					log: logVerbose
				})) return false;
			}
			if (isRoom) channelConfig = resolveSlackChannelConfig({
				teamId: eventScope?.teamId ?? ctx.teamId,
				allowUnscoped: ctx.installationIdentity?.kind !== "enterprise",
				channelId: command.channel_id,
				channelName: channelInfo?.name,
				channels: ctx.channelsConfig,
				channelKeys: ctx.channelsConfigKeys,
				defaultRequireMention: ctx.defaultRequireMention,
				allowNameMatching: ctx.allowNameMatching
			});
			const senderName = (await ctx.resolveUserName(command.user_id, eventScope))?.name ?? command.user_name ?? command.user_id;
			const slashIngress = await resolveSlackCommandIngress({
				ctx,
				teamId: eventScope?.teamId ?? ctx.teamId,
				senderId: command.user_id,
				senderAuthentication: p.senderAuthentication,
				senderName,
				channelType: channelType ?? "channel",
				channelId: command.channel_id,
				threadId: p.threadTs,
				ownerAllowFromLower: effectiveAllowFromLower,
				channelUsers: isRoom ? channelConfig?.users : void 0,
				allowTextCommands: false,
				hasControlCommand: false,
				eventKind: "slash-command",
				modeWhenAccessGroupsOff: "configured"
			});
			const senderGate = slashIngress.senderAccess.gate;
			if (isRoomish && senderGate?.allowed === false) {
				await respondEphemeral("You are not authorized to use this command here.");
				return false;
			}
			const commandAuthorized = slashIngress.commandAccess.authorized;
			if (isRoomish && ctx.useAccessGroups && !commandAuthorized) {
				await respondEphemeral("You are not authorized to use this command.");
				return false;
			}
			const routeTarget = resolveSlackDeferredActionTarget({
				eventScope,
				kind: isDirectMessage ? "user" : "channel",
				id: isDirectMessage ? command.user_id : command.channel_id
			});
			const routingTeamId = (eventScope?.teamId ?? ctx.teamId) || void 0;
			let resolvedSlashRoute;
			const sessionTarget = { isCurrent: p.isSessionTargetCurrent };
			const resolveSlashRoute = async () => {
				if (resolvedSlashRoute) return resolvedSlashRoute;
				if (p.threadTs) {
					if (p.sessionTarget) {
						resolvedSlashRoute = p.sessionTarget;
						const current = await captureSlackSessionTargetGuard(ctx, p.sessionTarget, p.isSessionTargetCurrent);
						sessionTarget.isCurrent = current.isCurrent;
						sessionTarget.source = current.source;
						releaseSessionTarget = current.release;
						return resolvedSlashRoute;
					}
					const routing = await resolveSlackSessionEventRoutingContext({
						intent: "stop",
						ctx,
						account,
						message: {
							type: "message",
							channel: command.channel_id,
							user: command.user_id,
							ts: p.eventTs,
							thread_ts: p.threadTs
						},
						chatType,
						channelConfig,
						eventScope
					});
					resolvedSlashRoute = routing.route;
					sessionTarget.isCurrent = routing.isCurrentSession;
					sessionTarget.source = routing.sessionSource;
					releaseSessionTarget = routing.release;
					return resolvedSlashRoute;
				}
				const { resolveAgentRoute } = await loadSlashDispatchRuntime();
				resolvedSlashRoute = resolveAgentRoute({
					cfg,
					channel: "slack",
					accountId: account.accountId,
					teamId: routingTeamId,
					peer: {
						kind: isDirectMessage ? "direct" : isRoom ? "channel" : "group",
						id: routeTarget.peerId
					}
				});
				return resolvedSlashRoute;
			};
			if (commandDefinition) {
				const menuNeedsModelContext = !(commandArgs?.raw && !commandArgs.values) && commandDefinition.args?.some((arg) => typeof arg.choices === "function" && commandArgs?.values?.[arg.name] == null);
				const menuRoute = menuNeedsModelContext || commandDefinition.key === "verbose" ? await resolveSlashRoute() : void 0;
				const menuModelContext = menuNeedsModelContext && menuRoute ? await resolveSlackCommandMenuModelContext({
					cfg,
					agentId: menuRoute.agentId,
					sessionKey: menuRoute.sessionKey
				}) : {};
				const menuModelCatalog = commandDefinition.key === "think" && menuNeedsModelContext ? await loadCommandArgMenuModelCatalog({
					cfg,
					...menuRoute ? { agentId: menuRoute.agentId } : {}
				}) : void 0;
				const menu = await resolveCommandArgMenuAsync({
					command: commandDefinition,
					args: commandArgs,
					cfg,
					session: menuRoute,
					...menuModelContext,
					catalog: menuModelCatalog
				});
				if (menu) {
					const route = menuRoute ?? await resolveSlashRoute();
					const commandLabel = commandDefinition.nativeName ?? commandDefinition.key;
					const title = formatCommandArgMenuTitle({
						command: commandDefinition,
						menu
					});
					const blocks = buildSlackCommandArgMenuBlocks({
						title,
						command: commandLabel,
						arg: menu.arg.name,
						choices: menu.choices,
						userId: command.user_id,
						supportsExternalSelect: params.supportsExternalArgMenus?.() ?? false,
						createExternalMenuToken: (choices) => slackExternalArgMenuStore.create({
							choices,
							userId: command.user_id
						})
					});
					await respond({
						text: title,
						blocks,
						response_type: "ephemeral"
					});
					const commandId = p.eventTs ?? command.trigger_id;
					if (commandId) {
						const { recordDeliveredCommandExchange } = await loadSlashDispatchRuntime();
						await recordDeliveredCommandExchange({
							config: cfg,
							agentId: route.agentId,
							sessionKey: route.sessionKey,
							assertCurrent: sessionTarget.source,
							commandText: prompt,
							commandId: `slack:${account.accountId}:${routeTarget.peerId}:${commandId}`,
							replyId: "argument-menu",
							replyText: buildSlackCompleteBlocksFallbackText(blocks, {
								includeSelectOptions: true,
								nativeDataFormat: "plain"
							})
						});
					}
					return false;
				}
			}
			const channelName = channelInfo?.name;
			const roomLabel = channelName ? `#${channelName}` : `#${command.channel_id}`;
			const { deliverSlackSlashReplies, dispatchChannelInboundTurn, finalizeInboundContext, isChannelPartialDeliveryError, resolveChunkMode, resolveConversationLabel, resolveMarkdownTableMode, sanitizeSlackMonitorReplyPayload } = await loadSlashDispatchRuntime();
			const route = await resolveSlashRoute();
			const { channelMetadata, groupSystemPrompt } = resolveSlackRoomContextHints({
				isRoomish,
				channelInfo,
				channelConfig
			});
			const slashUserTarget = resolveSlackDeferredActionTarget({
				eventScope,
				kind: "user",
				id: command.user_id
			});
			const { sessionKey, commandTargetSessionKey } = resolveNativeCommandSessionTargets({
				agentId: route.agentId,
				sessionPrefix: slashCommand.sessionPrefix,
				userId: slashUserTarget.peerId,
				targetSessionKey: route.sessionKey,
				sessionKeyCase: "lowercase"
			});
			const slashReplyTarget = resolveSlackDeferredActionTarget({
				eventScope,
				kind: !slashCommand.ephemeral && isRoomish ? "channel" : "user",
				id: !slashCommand.ephemeral && isRoomish ? command.channel_id : command.user_id
			}).target;
			const from = isDirectMessage ? `slack:${routeTarget.peerId}` : isRoom ? `slack:channel:${routeTarget.peerId}` : `slack:group:${routeTarget.peerId}`;
			const ctxPayload = finalizeInboundContext({
				Body: prompt,
				BodyForAgent: prompt,
				RawBody: prompt,
				CommandBody: prompt,
				CommandArgs: commandArgs,
				From: from,
				To: `slash:${slashUserTarget.peerId}`,
				ChatType: chatType,
				ConversationLabel: resolveConversationLabel({
					ChatType: chatType,
					SenderName: senderName,
					GroupSubject: isRoomish ? roomLabel : void 0,
					From: from
				}) ?? (isDirectMessage ? senderName : roomLabel),
				GroupSubject: isRoomish ? roomLabel : void 0,
				GroupSpace: routingTeamId,
				GroupSystemPrompt: groupSystemPrompt,
				ChannelPromptContext: channelMetadata ? [channelMetadata] : void 0,
				SenderName: senderName,
				SenderId: command.user_id,
				Provider: "slack",
				Surface: "slack",
				WasMentioned: true,
				MessageSid: p.eventTs ?? command.trigger_id,
				MessageThreadId: p.threadTs,
				Timestamp: Date.now(),
				SessionKey: sessionKey,
				CommandTargetSessionKey: commandTargetSessionKey,
				AccountId: route.accountId,
				CommandSource: "native",
				CommandAuthorized: commandAuthorized,
				OriginatingChannel: "slack",
				OriginatingTo: p.threadTs ? resolveSlackDeferredActionTarget({
					eventScope,
					kind: "channel",
					id: command.channel_id
				}).target : slashReplyTarget
			});
			const messageSentHookTarget = ctxPayload.OriginatingTo ?? ctxPayload.To ?? slashReplyTarget;
			const deliverSlashPayloads = async (replies, onReplySettled) => {
				await deliverSlackSlashReplies({
					replies,
					respond,
					ephemeral: p.threadTs ? false : slashCommand.ephemeral,
					textLimit: ctx.textLimit,
					messageSentHookTarget,
					accountId: route.accountId,
					sessionKeyForInternalHooks: ctxPayload.SessionKey ?? route.sessionKey,
					isGroup: isRoomish,
					groupId: isRoomish ? command.channel_id : void 0,
					chunkMode: resolveChunkMode(cfg, "slack", route.accountId),
					tableMode: resolveMarkdownTableMode({
						cfg,
						channel: "slack",
						accountId: route.accountId
					}),
					responseBudget,
					onReplySettled
				});
			};
			const pendingSlashReplies = [];
			const shouldDeliverBlockImmediately = commandDefinition?.key === "login";
			const builtInDispatch = p.builtInCommand ? { [(await loadPluginCommandRuntime()).PLUGIN_COMMAND_DISPATCH]: NON_PLUGIN_COMMAND_DISPATCH } : void 0;
			if (commandAuthorized) {
				if (await sessionTarget.isCurrent?.() === false || p.onAdmitted?.() === false) {
					await respondEphemeral("The selected run has already finished.");
					return false;
				}
			}
			await dispatchChannelInboundTurn({
				cfg,
				channel: "slack",
				accountId: route.accountId,
				route: {
					agentId: route.agentId,
					sessionKey: ctxPayload.SessionKey ?? route.sessionKey
				},
				ctxPayload,
				dispatchReplyFromConfig: ctx.dispatchReplyFromConfig,
				replyPipeline: { transformReplyPayload: sanitizeSlackMonitorReplyPayload },
				dispatcherOptions: { onSettled: async () => {
					if (pendingSlashReplies.length === 0) return;
					const pending = pendingSlashReplies.splice(0);
					try {
						await deliverSlashPayloads(pending.map((entry) => entry.payload), ({ replyIndex, visibleReplySent, error }) => {
							const entry = pending[replyIndex];
							if (!entry) return;
							if (error !== void 0) {
								entry.finalization.reject(error);
								return;
							}
							entry.finalization.resolve({ visibleReplySent });
						});
					} catch (error) {
						const unsettledError = isChannelPartialDeliveryError(error) ? error.cause ?? error : error;
						for (const entry of pending) entry.finalization.reject(unsettledError);
						throw error;
					}
				} },
				delivery: {
					deliver: async (payload, info) => {
						if (info.kind === "block" && shouldDeliverBlockImmediately) {
							let visibleReplySent = false;
							await deliverSlashPayloads([payload], (settlement) => {
								visibleReplySent = settlement.visibleReplySent;
							});
							return visibleReplySent ? { visibleReplySent: true } : {
								visibleReplySent: false,
								suppression: { reason: "no_visible_result" }
							};
						}
						const finalization = createDeferred();
						pendingSlashReplies.push({
							payload,
							finalization
						});
						return {
							visibleReplySent: false,
							finalization: finalization.promise
						};
					},
					onError: (err, info) => {
						runtime.error?.(danger(`slack slash ${info.kind} reply failed: ${formatSlackError(err)}`));
					}
				},
				replyOptions: {
					isCommandTargetCurrent: sessionTarget.isCurrent,
					skillFilter: channelConfig?.skills,
					...pluginCommandReplyOptions,
					...builtInDispatch
				}
			});
			return true;
		} catch (err) {
			runtime.error?.(danger(`slack slash handler failed: ${formatErrorMessage(err)}`));
			if (!(err instanceof SlackResponseAlreadyReportedError) && responseBudget.remaining() !== 0) await respondEphemeral("Sorry, something went wrong handling that command.");
		} finally {
			releaseSessionTarget?.();
		}
		return false;
	};
}
async function registerSlackMonitorSlashCommands(params) {
	const { ctx, account, trackEvent } = params;
	const startupCfg = ctx.cfg;
	const runtime = ctx.runtime;
	const resolveEventScope = (args) => resolveSlackMonitorEventScope({
		...args,
		ctx,
		onDrop: (reason) => runtime.log?.(`slack: drop slash payload (${reason})`)
	});
	let supportsExternalArgMenus = true;
	const slashCommand = resolveSlackSlashCommandConfig(ctx.slashCommand ?? account.config.slashCommand);
	const handleSlashCommand = createSlackCommandHandler({
		ctx,
		account,
		trackEvent,
		supportsExternalArgMenus: () => supportsExternalArgMenus
	});
	const registerCommand = (matcher, prepareCommand = (command) => ({ prompt: command.text?.trim() ?? "" })) => {
		ctx.app.command(matcher, async (args) => {
			const { command, ack, respond, body } = args;
			const eventScope = resolveEventScope(args);
			if (eventScope === null) {
				await ack({
					text: "This Slack workspace is unavailable.",
					response_type: "ephemeral"
				});
				return;
			}
			const input = prepareCommand(command);
			await handleSlashCommand({
				command,
				ack,
				respond: createSlackSlashResponderWithFallback({
					respond,
					client: args.client,
					command,
					runtime
				}),
				body,
				eventScope,
				senderAuthentication: resolveSlackSenderAuthentication(args.context),
				...input
			});
		});
	};
	if (slashCommand.enabled) {
		registerCommand(buildSlackSlashCommandMatcher(slashCommand.name));
		return {
			mode: "single",
			name: slashCommand.name
		};
	}
	if (!resolveNativeCommandsEnabled({
		providerId: "slack",
		providerSetting: account.config.commands?.native,
		globalSetting: startupCfg.commands?.native
	})) {
		logVerbose("slack: slash commands disabled");
		return { mode: "disabled" };
	}
	const skillCommands = resolveNativeSkillsEnabled({
		providerId: "slack",
		providerSetting: account.config.commands?.nativeSkills,
		globalSetting: startupCfg.commands?.nativeSkills
	}) ? await prepareSkillCommandsForAgents({ cfg: startupCfg }) : [];
	const coreCommands = listNativeCommandSpecsForConfig(startupCfg, {
		skillCommands,
		provider: "slack"
	});
	const pluginCommandRuntimeModule = await loadPluginCommandRuntime();
	const pluginCommandRuntime = pluginCommandRuntimeModule.createPluginCommandRuntime();
	const nativeCommands = mergeNativeCommandSpecs({
		primary: coreCommands,
		secondary: pluginCommandRuntime.listNativeCandidates("slack")
	});
	if (nativeCommands.length === 0) {
		logVerbose("slack: slash commands disabled");
		return { mode: "disabled" };
	}
	for (const command of nativeCommands) {
		const pluginCommandCandidate = "prepareDispatch" in command ? command : void 0;
		registerCommand(`/${command.name}`, (cmd) => {
			const commandDefinition = pluginCommandCandidate ? void 0 : findCommandByNativeName(command.name, "slack");
			const rawText = cmd.text?.trim() ?? "";
			const pluginCommandDispatch = pluginCommandCandidate?.prepareDispatch(rawText) ?? NON_PLUGIN_COMMAND_DISPATCH;
			const commandArgs = commandDefinition ? parseCommandArgs(commandDefinition, rawText) : rawText ? { raw: rawText } : void 0;
			return {
				prompt: commandDefinition ? buildCommandTextFromArgs(commandDefinition, commandArgs) : rawText ? `/${command.name} ${rawText}` : `/${command.name}`,
				commandArgs,
				commandDefinition: commandDefinition ?? void 0,
				pluginCommandReplyOptions: { [pluginCommandRuntimeModule.PLUGIN_COMMAND_DISPATCH]: pluginCommandDispatch }
			};
		});
	}
	try {
		ctx.app.options(SLACK_COMMAND_ARG_ACTION_ID, async (args) => {
			const { ack, body } = args;
			if (resolveEventScope(args) === null) {
				await ack({ options: [] });
				return;
			}
			if (ctx.shouldDropMismatchedSlackEvent?.(body)) {
				await ack({ options: [] });
				runtime.log?.("slack: drop slash arg options payload (mismatched app/team)");
				return;
			}
			trackEvent?.();
			const typedBody = body;
			const blockId = typedBody.actions?.[0]?.block_id ?? typedBody.block_id;
			const token = slackExternalArgMenuStore.readToken(blockId);
			if (!token) {
				await ack({ options: [] });
				return;
			}
			const entry = slackExternalArgMenuStore.get(token);
			if (!entry) {
				await ack({ options: [] });
				return;
			}
			const requesterUserId = typedBody.user?.id?.trim();
			if (!requesterUserId || requesterUserId !== entry.userId) {
				await ack({ options: [] });
				return;
			}
			const query = normalizeLowercaseStringOrEmpty(typedBody.value);
			await ack({ options: buildSlackArgMenuOptions(entry.choices.filter((choice) => !query || normalizeLowercaseStringOrEmpty(choice.label).includes(query)).slice(0, SLACK_COMMAND_ARG_SELECT_OPTIONS_MAX)) });
		});
	} catch (err) {
		supportsExternalArgMenus = false;
		runtime.log?.(warn("slack: external arg-menu registration failed; falling back to static slash command menus. Enable verbose logs for details."));
		logVerbose(`slack: external arg-menu registration failed, falling back to static menus: ${formatErrorMessage(err)}`);
	}
	ctx.app.action(SLACK_COMMAND_ARG_ACTION_LISTENER, async (args) => {
		const { ack, body, respond } = args;
		const action = args.action;
		await ack();
		const eventScope = resolveEventScope(args);
		if (eventScope === null) return;
		if (ctx.shouldDropMismatchedSlackEvent?.(body)) {
			runtime.log?.("slack: drop slash arg action payload (mismatched app/team)");
			return;
		}
		const respondFn = respond ?? (async (message) => {
			if (!body.channel?.id || !body.user?.id) return new Response(null, { status: 204 });
			return await deliverSlackSlashResponseWithWebApi({
				client: args.client,
				token: ctx.botToken,
				command: {
					channel_id: body.channel.id,
					user_id: body.user.id
				},
				threadTs: body.container?.thread_ts ?? body.message?.thread_ts,
				message: {
					...typeof message === "string" ? { text: message } : message,
					response_type: "ephemeral"
				}
			});
		});
		const parsed = parseSlackCommandArgValue(action?.value ?? action?.selected_option?.value);
		if (!parsed) {
			await respondFn({
				text: "Sorry, that button is no longer valid.",
				response_type: "ephemeral"
			});
			return;
		}
		if (body.user?.id && parsed.userId !== body.user.id) {
			await respondFn({
				text: "That menu is for another user.",
				response_type: "ephemeral"
			});
			return;
		}
		const commandDefinition = findCommandByNativeName(parsed.command, "slack");
		const commandArgs = { values: { [parsed.arg]: parsed.value } };
		const prompt = commandDefinition ? buildCommandTextFromArgs(commandDefinition, commandArgs) : `/${parsed.command} ${parsed.value}`;
		const user = body.user;
		const userName = user && "name" in user && user.name ? user.name : user && "username" in user && user.username ? user.username : user?.id ?? "";
		const triggerId = "trigger_id" in body ? body.trigger_id : void 0;
		const commandPayload = {
			user_id: user?.id ?? "",
			user_name: userName,
			channel_id: body.channel?.id ?? "",
			channel_name: body.channel?.name ?? body.channel?.id ?? "",
			trigger_id: triggerId
		};
		await handleSlashCommand({
			command: commandPayload,
			ack: async () => {},
			respond: respondFn,
			responseTransport: respond ? "response-url" : "web-api",
			body,
			eventScope,
			senderAuthentication: resolveSlackSenderAuthentication(args.context),
			prompt,
			commandArgs,
			commandDefinition: commandDefinition ?? void 0,
			pluginCommandReplyOptions: { [pluginCommandRuntimeModule.PLUGIN_COMMAND_DISPATCH]: NON_PLUGIN_COMMAND_DISPATCH }
		});
	});
	return { mode: "native" };
}
function createSlackSlashResponderWithFallback(params) {
	return async (message) => {
		try {
			return await params.respond(message);
		} catch (error) {
			if (!isSlackBoltRespondError(error)) throw error;
			params.runtime.log?.(warn(`slack slash response_url failed; falling back to Web API: ${formatErrorMessage(error)}`));
			return await deliverSlackSlashResponseWithWebApi({
				client: params.client,
				command: params.command,
				message
			});
		}
	};
}
async function deliverSlackSlashResponseWithWebApi(params) {
	const payload = typeof params.message === "string" ? { text: params.message } : params.message;
	const text = payload.text ?? "";
	const blocks = "blocks" in payload && Array.isArray(payload.blocks) ? payload.blocks : void 0;
	const mrkdwn = "mrkdwn" in payload && typeof payload.mrkdwn === "boolean" ? payload.mrkdwn : void 0;
	const message = {
		...params.token !== void 0 ? { token: params.token } : {},
		channel: params.command.channel_id,
		...params.threadTs ? { thread_ts: params.threadTs } : {},
		text,
		...blocks ? { blocks } : {},
		...mrkdwn !== void 0 ? { mrkdwn } : {}
	};
	if (payload.response_type === "in_channel") {
		const response = await params.client.chat.postMessage.bind(params.client.chat)(message);
		requireSlackPostMessageTimestamp(response);
	} else await params.client.chat.postEphemeral({
		...message,
		user: params.command.user_id
	});
	return new Response(null, { status: 200 });
}
function isSlackBoltRespondError(error) {
	return Boolean(error) && typeof error === "object" && error.code === "slack_bolt_respond_error";
}
// extensions/slack/src/monitor/events.ts
function buildSlackHomeView(slashCommandName) {
	return {
		type: "home",
		callback_id: "openclaw:home",
		blocks: [
			{
				type: "header",
				text: {
					type: "plain_text",
					text: "OpenClaw"
				}
			},
			{
				type: "section",
				text: {
					type: "mrkdwn",
					text: slashCommandName ? `Send a DM, mention OpenClaw in a channel, or use \`/${slashCommandName}\` to start a session.` : "Send a DM or mention OpenClaw in a channel to start a session."
				}
			},
			{
				type: "context",
				elements: [{
					type: "mrkdwn",
					text: "This Home tab is safe to show to any workspace member who opens the app."
				}]
			}
		]
	};
}
function registerSlackCommonEvents(params) {
	const { ctx, trackEvent } = params;
	registerSlackMessageEvents({
		ctx,
		handleSlackMessage: params.handleSlackMessage
	});
	{
		const resolveUserName = (userId, eventScope) => eventScope ? ctx.resolveUserName(userId, eventScope) : ctx.resolveUserName(userId);
		for (const action of ["added", "removed"]) ctx.app.event(`reaction_${action}`, async (args) => {
			const { body, context, client } = args;
			const event = args.event;
			const eventScope = resolveSlackMonitorEventScope({
				ctx,
				body,
				context,
				client
			});
			if (eventScope === null || ctx.shouldDropMismatchedSlackEvent(body)) return;
			const eventId = body.event_id;
			try {
				const runtimeContext = await params.ctx.readRuntimeContext();
				const item = event.item;
				if (!item || item.type !== "message") return;
				if (runtimeContext.reactionMode === "off") return;
				if (runtimeContext.reactionMode === "own" && (!runtimeContext.botUserId || event.item_user !== runtimeContext.botUserId)) return;
				trackEvent?.();
				const ingressContext = await authorizeAndResolveSlackSystemEventContext({
					ctx: runtimeContext,
					senderId: event.user,
					channelId: item.channel,
					eventKind: "reaction",
					eventScope
				});
				if (!ingressContext) return;
				const [actorInfo, authorInfo] = await Promise.all([event.user, event.item_user].map((userId) => userId ? resolveUserName(userId, eventScope) : Promise.resolve(void 0)));
				if (runtimeContext.reactionMode === "allowlist") {
					const allowList = normalizeStringEntriesLower(runtimeContext.reactionAllowlist);
					if (allowList.length === 0 || !allowListMatches({
						allowList,
						teamId: eventScope?.teamId ?? runtimeContext.teamId,
						id: event.user,
						name: actorInfo?.name,
						allowNameMatching: runtimeContext.allowNameMatching
					})) return;
				}
				const actorLabel = actorInfo?.name ?? event.user;
				const emojiLabel = event.reaction ?? "emoji";
				const authorLabel = authorInfo?.name ?? event.item_user;
				const baseText = `Slack reaction ${action}: :${emojiLabel}: by ${actorLabel} in ${ingressContext.channelLabel} msg ${item.ts}`;
				const text = authorLabel ? `${baseText} from ${authorLabel}` : baseText;
				enqueueRoutedSystemEvent(text, ingressContext.route, { contextKey: `slack:reaction:${eventScope ? `${eventScope.teamId}:` : ""}${action}:${item.channel}:${item.ts}:${event.user}:${emojiLabel}:${eventId}` });
			} catch (err) {
				ctx.runtime.error?.(danger(`slack reaction handler failed: ${formatErrorMessage(err)}`));
			}
		});
	}
	for (const contextKeySuffix of ["added", "removed"]) {
		const action = contextKeySuffix === "added" ? "pinned" : "unpinned";
		ctx.app.event(`pin_${contextKeySuffix}`, async (args) => {
			const { event, body, context, client } = args;
			try {
				const eventScope = resolveSlackMonitorEventScope({
					ctx,
					body,
					context,
					client
				});
				if (eventScope === null) return;
				if (ctx.shouldDropMismatchedSlackEvent(body)) return;
				trackEvent?.();
				const payload = event;
				const channelId = payload.channel_id;
				const ingressContext = await authorizeAndResolveSlackSystemEventContext({
					ctx,
					senderId: payload.user,
					channelId,
					eventKind: "pin",
					eventScope
				});
				if (!ingressContext) return;
				const userLabel = (payload.user ? await (eventScope ? ctx.resolveUserName(payload.user, eventScope) : ctx.resolveUserName(payload.user)) : {})?.name ?? payload.user ?? "someone";
				const itemType = payload.item?.type ?? "item";
				const messageId = payload.item?.message?.ts ?? payload.event_ts;
				enqueueRoutedSystemEvent(`Slack: ${userLabel} ${action} a ${itemType} in ${ingressContext.channelLabel}.`, ingressContext.route, { contextKey: `slack:pin:${eventScope ? `${eventScope.teamId}:` : ""}${contextKeySuffix}:${channelId ?? "unknown"}:${messageId ?? "unknown"}:${body.event_id}` });
			} catch (err) {
				ctx.runtime.error?.(danger(`slack pin ${contextKeySuffix} handler failed: ${formatErrorMessage(err)}`));
			}
		});
	}
	registerSlackMemberEvents({
		ctx,
		trackEvent
	});
	registerSlackChannelEvents({
		ctx,
		trackEvent
	});
	registerSlackInteractionEvents({
		ctx,
		trackEvent
	});
}
function registerSlackWorkspaceEvents(params) {
	const { ctx, trackEvent } = params;
	const slashCommandName = params.appHomeSlashCommandName;
	registerSlackChannelIdChangedEvent({
		ctx,
		trackEvent
	});
	ctx.app.event("app_home_opened", async ({ event, body, context }) => {
		if (ctx.shouldDropMismatchedSlackEvent(body)) return;
		trackEvent?.();
		const payload = event;
		if (!payload.user) return;
		if (payload.tab === "messages") {
			if (!payload.channel) return;
			const outcome = await ctx.setSlackSuggestedPrompts({
				...resolveSlackIngressTurnLifecycle(context) ? { retryTransientErrors: true } : {},
				channelId: payload.channel,
				title: "Try asking",
				prompts: DEFAULT_SLACK_SUGGESTED_PROMPTS
			});
			if (outcome === "accepted" || outcome === "internal_error") await ctx.recordSlackAgentView();
			return;
		}
		await ctx.app.client.views.publish({
			token: ctx.botToken,
			user_id: payload.user,
			view: buildSlackHomeView(slashCommandName)
		});
	});
	const handleCommand = createSlackCommandHandler({
		ctx,
		account: resolveSlackAccount({
			cfg: ctx.cfg,
			accountId: ctx.accountId
		}),
		trackEvent
	});
	ctx.app.event("app_context_changed", async ({ body }) => {
		if (ctx.shouldDropMismatchedSlackEvent(body)) return;
		trackEvent?.();
		await ctx.recordSlackAgentView();
	});
	ctx.app.event("agent_session_stopped", async ({ event, body, context, client }) => {
		if (ctx.shouldDropMismatchedSlackEvent(body)) return;
		const eventScope = resolveSlackMonitorEventScope({
			ctx,
			body,
			context,
			client
		});
		if (eventScope === null) return;
		const slackClient = eventScope?.client ?? ctx.app.client;
		const command = {
			user_id: event.user,
			user_name: event.user,
			channel_id: event.channel,
			channel_name: event.channel
		};
		const address = {
			channelId: event.channel,
			threadTs: event.thread_ts,
			eventScope
		};
		const targets = getSlackSessionRuns(ctx, address);
		const responses = [];
		const results = [];
		for (const target of targets.length > 0 ? targets : [void 0]) results.push(await handleCommand({
			command,
			ack: async () => {},
			respond: async (message) => {
				responses.push(message);
			},
			responseTransport: "web-api",
			body,
			eventScope,
			senderAuthentication: resolveSlackSenderAuthentication(context),
			prompt: "/stop",
			builtInCommand: "stop",
			sessionTarget: target?.route,
			isSessionTargetCurrent: target?.isActive,
			onAdmitted: () => {
				if (target && !target.isActive()) return false;
				markSlackStreamsStopped(slackClient, event.channel, event.streaming_message_ts);
				return true;
			},
			threadTs: event.thread_ts,
			eventTs: event.event_ts
		}));
		for (const message of responses) await deliverSlackSlashResponseWithWebApi({
			client: slackClient,
			command,
			threadTs: event.thread_ts,
			message
		});
		if (!results.every(Boolean) || getSlackSessionRuns(ctx, address).length > 0) return;
		await ctx.setSlackSessionStatus({
			channelId: event.channel,
			threadTs: event.thread_ts,
			status: "active",
			eventScope
		});
	});
	ctx.app.event("agent_session_title_changed", async ({ event, body, context, client }) => {
		const runtimeContext = await ctx.readRuntimeContext();
		const runtimeAccount = resolveSlackAccount({
			cfg: runtimeContext.cfg,
			accountId: runtimeContext.accountId
		});
		if (runtimeContext.shouldDropMismatchedSlackEvent(body)) return;
		const eventScope = resolveSlackMonitorEventScope({
			ctx: runtimeContext,
			body,
			context,
			client
		});
		if (eventScope === null) return;
		trackEvent?.();
		try {
			const auth = await authorizeSlackSystemEventSender({
				ctx: runtimeContext,
				senderId: event.user,
				channelId: event.channel,
				eventScope
			});
			if (!auth.allowed) return;
			const routing = await resolveSlackSessionEventRoutingContext({
				intent: "title",
				ctx: runtimeContext,
				account: runtimeAccount,
				message: {
					type: "message",
					channel: event.channel,
					user: event.user,
					ts: event.event_ts,
					thread_ts: event.thread_ts
				},
				chatType: resolveSlackChatType(auth.channelType),
				eventScope
			});
			try {
				if (!await getSlackRuntime().agent.session.prepareSessionEntryPatch({
					agentId: routing.route.agentId,
					storePath: resolveStorePath(runtimeContext.cfg.session?.store, { agentId: routing.route.agentId }),
					sessionKey: routing.sessionKey,
					preserveActivity: true,
					authority: {
						kind: "source",
						source: routing.sessionSource
					},
					prepare: () => ({ displayName: event.title })
				})) throw new Error("Slack conversation session disappeared before the title update");
				runtimeContext.recordSlackSessionTitle({
					channelId: event.channel,
					threadTs: event.thread_ts,
					title: event.title,
					eventScope
				});
			} finally {
				routing.release();
			}
		} catch (error) {
			runtimeContext.runtime.error?.(`slack session title update failed: ${formatErrorMessage(error)}`);
		}
	});
	registerSlackAssistantEvents({
		ctx,
		trackEvent
	});
}
// extensions/slack/src/monitor/http-handler.ts
const SLACK_WEBHOOK_MAX_BODY_BYTES = 1048576;
const SLACK_WEBHOOK_BODY_TIMEOUT_MS = 3e4;
function registerSlackHttpHandler(params) {
	return registerPluginHttpRoute({
		...params,
		auth: "plugin",
		pluginId: "slack",
		source: "slack-webhook",
		handler: async (req, res) => {
			if (new URL(req.url ?? "/", "http://localhost").pathname !== params.path) return false;
			return params.handler(req, res);
		}
	});
}
function createSlackHttpRequestHandler(params) {
	const inFlightLimiter = createWebhookInFlightLimiter();
	const inFlightKey = `slack:${params.accountId}`;
	return async (req, res) => {
		const lifecycle = beginWebhookRequestPipelineOrReject({
			req,
			res,
			allowMethods: ["POST"],
			inFlightLimiter,
			inFlightKey
		});
		if (!lifecycle.ok) return;
		try {
			const body = await readWebhookBodyOrReject({
				req,
				res,
				maxBytes: SLACK_WEBHOOK_MAX_BODY_BYTES,
				timeoutMs: SLACK_WEBHOOK_BODY_TIMEOUT_MS,
				profile: "pre-auth"
			});
			if (!body.ok) return;
			Object.assign(req, { rawBody: Buffer.from(body.value) });
			params.receiver.requestListener(req, res);
			await finished(res, { cleanup: true }).catch(() => void 0);
		} finally {
			lifecycle.release();
		}
	};
}
// extensions/slack/src/monitor/message-dispatch-dedupe.ts
const SLACK_MESSAGE_DISPATCH_DEDUPE_TTL_MS = 864e5;
const SLACK_MESSAGE_DISPATCH_DEDUPE_MEMORY_MAX_ENTRIES = 2e4;
const SLACK_MESSAGE_DISPATCH_DEDUPE_STATE_MAX_ENTRIES = 2e4;
const SLACK_MESSAGE_DISPATCH_DEDUPE_NAMESPACE = "global";
const SLACK_MESSAGE_DISPATCH_DEDUPE_NAMESPACE_PREFIX = "slack.message-dispatch-dedupe";
const SLACK_MESSAGE_DISPATCH_DEDUPE_STATE_PLUGIN_ID = "slack-message-dispatch-dedupe";
var SlackMessageDispatchRetryError = class extends Error {
	constructor(cause) {
		super("Slack dispatch owner released while its twin was waiting", { cause });
	}
};
function buildSlackMessageDispatchReplayKey(params) {
	const channelId = params.channelId?.trim();
	const ts = params.ts?.trim();
	if (!channelId || !ts) return null;
	const teamId = params.teamId?.trim();
	return JSON.stringify([
		"message",
		params.accountId,
		teamId ?? "",
		channelId,
		ts
	]);
}
function createSlackMessageDispatchReplayGuard(params = {}) {
	return createChannelReplayGuard({
		dedupe: {
			ttlMs: SLACK_MESSAGE_DISPATCH_DEDUPE_TTL_MS,
			memoryMaxSize: SLACK_MESSAGE_DISPATCH_DEDUPE_MEMORY_MAX_ENTRIES,
			pluginId: SLACK_MESSAGE_DISPATCH_DEDUPE_STATE_PLUGIN_ID,
			namespacePrefix: SLACK_MESSAGE_DISPATCH_DEDUPE_NAMESPACE_PREFIX,
			stateMaxEntries: SLACK_MESSAGE_DISPATCH_DEDUPE_STATE_MAX_ENTRIES,
			...params.onDiskError ? { onDiskError: params.onDiskError } : {}
		},
		buildReplayKey: (event) => event.keys,
		namespace: () => SLACK_MESSAGE_DISPATCH_DEDUPE_NAMESPACE
	});
}
/** Claim one logical message key; an in-flight sibling claim settles to duplicate. */
async function claimSlackMessageDispatchReplay(params) {
	const claim = await runClaimableDedupeClaimLoop(async () => {
		const next = await params.guard.claim({ keys: [params.key] });
		if (next.kind === "inflight") params.onWaiting();
		return next;
	}, (error) => {
		throw new SlackMessageDispatchRetryError(error);
	});
	return claim.kind === "claimed" ? {
		kind: "claimed",
		handle: claim.handle
	} : { kind: "duplicate" };
}
// extensions/slack/src/monitor/message-handler/debounce-key.ts
function resolveSlackSenderId(message) {
	return message.user ?? message.bot_id ?? null;
}
function buildTopLevelSlackConversationKey(message, accountId, teamId) {
	if (message.thread_ts || message.parent_user_id) return null;
	const senderId = resolveSlackSenderId(message);
	if (!senderId) return null;
	return `slack:${accountId}:${teamId ? `${teamId}:` : ""}${message.channel}:${senderId}`;
}
function buildSlackDebounceKey(message, accountId, teamId) {
	const senderId = resolveSlackSenderId(message);
	if (!senderId) return null;
	const messageTs = message.ts ?? message.event_ts;
	const threadKey = message.thread_ts ? `${message.channel}:${message.thread_ts}` : message.parent_user_id && messageTs ? `${message.channel}:maybe-thread:${messageTs}` : messageTs && !message.channel.startsWith("D") ? `${message.channel}:${messageTs}` : message.channel;
	return `slack:${accountId}:${teamId ? `${teamId}:` : ""}${threadKey}:${senderId}`;
}
// extensions/slack/src/monitor/thread-resolution.ts
const DEFAULT_THREAD_TS_CACHE_TTL_MS = 6e4;
const DEFAULT_THREAD_TS_CACHE_MAX = 500;
const markAmbiguousThreadReply = (message) => ({
	...message,
	_ambiguousThreadReply: true
});
function createSlackThreadTsResolver(params) {
	const cache = createStaleWhileRevalidateCache({
		maxEntries: DEFAULT_THREAD_TS_CACHE_MAX,
		maxPending: Number.POSITIVE_INFINITY,
		ttlMs: DEFAULT_THREAD_TS_CACHE_TTL_MS
	});
	return { resolve: async (request) => {
		const { message } = request;
		const messageTs = message.ts;
		if (!message.parent_user_id || message.thread_ts || !messageTs) return message;
		const cacheKey = `${message.channel}:${messageTs}`;
		let resolved;
		try {
			({value: resolved} = await cache.read(cacheKey, async () => {
				if (shouldLogVerbose()) logVerbose(`slack inbound: missing thread_ts for thread reply channel=${message.channel} ts=${message.ts} source=${request.source}`);
				try {
					const response = await params.client.conversations.history({
						channel: message.channel,
						latest: messageTs,
						oldest: messageTs,
						inclusive: true,
						limit: 1
					});
					const historyMessage = response.messages?.find((entry) => entry.ts === messageTs) ?? response.messages?.[0];
					return normalizeOptionalString(historyMessage?.thread_ts) ?? null;
				} catch (err) {
					if (shouldLogVerbose()) logVerbose(`slack inbound: failed to resolve thread_ts via conversations.history for channel=${message.channel} ts=${message.ts}: ${formatSlackError(err)}`);
					if (isTransientSlackApiError(err)) throw err;
					return null;
				}
			}, { allowStale: false }));
		} catch (err) {
			if (request.turnAdoptionLifecycle) throw err;
			return markAmbiguousThreadReply(message);
		}
		if (resolved) return {
			...message,
			thread_ts: resolved
		};
		if (shouldLogVerbose()) logVerbose(`slack inbound: could not resolve missing thread_ts channel=${message.channel} ts=${message.ts}; marking reply ambiguous`);
		return markAmbiguousThreadReply(message);
	} };
}
// extensions/slack/src/monitor/message-handler.ts
const loadSlackMessagePipeline = createLazyRuntimeModule(() => import("./pipeline.runtime-DgtV8vvw.mjs"));
const RETRYABLE_FLUSH_MAX_ATTEMPTS = 3;
function shouldDebounceSlackMessage(message, cfg) {
	const textForCommandDetection = stripSlackMentionsForCommandDetection(message.text ?? "");
	return shouldDebounceTextInbound({
		text: textForCommandDetection,
		cfg,
		hasMedia: Boolean(message.files && message.files.length > 0) || hasSlackMessageTableBlock(message)
	});
}
function createSlackMessageHandler(params) {
	const { ctx, trackEvent, onPrepared } = params;
	const readConfig = createRuntimeConfigReader(ctx.cfg);
	const dispatchReplayGuard = createSlackMessageDispatchReplayGuard({ onDiskError: (error) => ctx.runtime.error?.(`slack message dispatch dedupe persistence failed: ${formatErrorMessage(error)}`) });
	const { debouncer } = createChannelInboundDebouncer({
		cfg: ctx.cfg,
		channel: "slack",
		serializeImmediate: true,
		resolveDebounceMs: (entry) => entry.debounceMs,
		buildKey: (entry) => buildSlackDebounceKey(entry.message, ctx.accountId, entry.opts.eventScope?.teamId),
		shouldDebounce: (entry) => !entry.retry && !entry.opts.eventScope && shouldDebounceSlackMessage(entry.message, ctx.cfg),
		onFlush: (entries, createFlush) => createFlush({
			lifecycle: { abortSignal: AbortSignal.any([params.abortSignal, ...entries.map((entry) => entry.opts.turnAdoptionLifecycle?.abortSignal)].filter((signal) => signal !== void 0)) },
			dispatch: async (admissionLifecycle) => {
				const completions = entries.map((entry) => entry.opts.dispatchCompletion).filter((completion) => completion !== void 0);
				const retry = entries.find((entry) => entry.retry)?.retry;
				let admittedContext = retry?.runtimeContext;
				try {
					const runtimeContext = admittedContext ??= await ctx.readRuntimeContext();
					admissionLifecycle.abortSignal.throwIfAborted();
					await (async () => {
						const flushedEntry = entries.at(-1);
						if (flushedEntry) {
							const teamId = flushedEntry.opts.eventScope?.teamId;
							const flushedKey = buildSlackDebounceKey(flushedEntry.message, ctx.accountId, teamId);
							const topLevelConversationKey = buildTopLevelSlackConversationKey(flushedEntry.message, ctx.accountId, teamId);
							if (flushedKey && topLevelConversationKey) {
								const pendingKeys = pendingTopLevelDebounceKeys.get(topLevelConversationKey);
								if (pendingKeys) {
									pendingKeys.delete(flushedKey);
									if (pendingKeys.size === 0) pendingTopLevelDebounceKeys.delete(topLevelConversationKey);
								}
							}
						}
						const claims = [];
						const releaseClaims = (error) => {
							for (const handle of claims) handle.release(error === void 0 ? {} : { error });
						};
						const claimedKeys = /* @__PURE__ */ new Map();
						const surviving = [];
						let latestSurviving;
						for (const entry of entries) {
							const replayKey = buildSlackMessageDispatchReplayKey({
								accountId: ctx.accountId,
								channelId: entry.message.channel,
								ts: entry.message.ts,
								teamId: entry.opts.eventScope?.teamId
							});
							if (!replayKey) {
								surviving.push(entry);
								latestSurviving = entry;
								continue;
							}
							const existingIndex = claimedKeys.get(replayKey);
							if (existingIndex !== void 0) {
								const existing = surviving[existingIndex];
								const merged = {
									...entry,
									opts: {
										...entry.opts,
										...existing?.opts.source === "app_mention" ? { source: "app_mention" } : {},
										...existing?.opts.wasMentioned ? { wasMentioned: true } : {}
									}
								};
								surviving[existingIndex] = merged;
								latestSurviving = merged;
								continue;
							}
							const claim = await claimSlackMessageDispatchReplay({
								guard: dispatchReplayGuard,
								key: replayKey,
								onWaiting: () => {
									entry.opts.turnAdoptionLifecycle?.onDispatchWaiting?.();
									admissionLifecycle.onDeferred();
								}
							}).catch((error) => {
								releaseClaims(error);
								throw error;
							});
							if (claim.kind === "claimed") {
								claims.push(claim.handle);
								claimedKeys.set(replayKey, surviving.length);
								surviving.push(entry);
								latestSurviving = entry;
							}
						}
						const commitClaims = async () => {
							for (const handle of claims) await handle.commit();
						};
						const last = latestSurviving;
						if (!last) {
							releaseClaims();
							return;
						}
						const combinedText = surviving.length === 1 ? last.message.text ?? "" : surviving.map((entry) => entry.message.text ?? "").filter(Boolean).join("\n");
						const combinedMentioned = surviving.some((entry) => Boolean(entry.opts.wasMentioned));
						const syntheticMessage = {
							...last.message,
							text: combinedText
						};
						const sourceMessageIds = surviving.flatMap((entry) => entry.message.ts ? [entry.message.ts] : []);
						const { dispatchCompletion: _completion, awaitDispatch: _awaitDispatch, turnAdoptionLifecycle, ...lastOpts } = last.opts;
						let visibleDrop = false;
						let settlementHandedOff = false;
						try {
							admissionLifecycle.abortSignal.throwIfAborted();
							const { prepareSlackMessage, dispatchPreparedSlackMessage } = await loadSlackMessagePipeline();
							admissionLifecycle.abortSignal.throwIfAborted();
							const prepared = await prepareSlackMessage({
								ctx: runtimeContext,
								account: resolveSlackAccount({
									cfg: runtimeContext.cfg,
									accountId: ctx.accountId
								}),
								message: syntheticMessage,
								opts: {
									...lastOpts,
									senderAuthentication: surviving.every((entry) => entry.opts.senderAuthentication === "verified") ? "verified" : "asserted",
									wasMentioned: combinedMentioned || last.opts.wasMentioned,
									sourceMessageIds,
									abortSignal: admissionLifecycle.abortSignal,
									isRuntimePolicyCurrent: runtimeContext.isRuntimePolicyCurrent,
									onVisibleDrop: () => {
										visibleDrop = true;
									}
								}
							});
							if (!prepared) {
								if (visibleDrop) {
									await commitClaims();
									return;
								}
								releaseClaims();
								return;
							}
							await turnAdoptionLifecycle?.onSessionRouted?.(prepared.route.sessionKey);
							const deferredHeartbeatIntervals = [turnAdoptionLifecycle?.deferredHeartbeatIntervalMs, admissionLifecycle.deferredHeartbeatIntervalMs].filter((interval) => interval !== void 0 && Number.isFinite(interval) && interval > 0);
							prepared.turnAdoptionLifecycle = {
								...turnAdoptionLifecycle,
								admission: turnAdoptionLifecycle?.admission ?? "exclusive",
								abortSignal: turnAdoptionLifecycle?.abortSignal ?? admissionLifecycle.abortSignal,
								onAdopted: async () => {
									settlementHandedOff = true;
									await commitClaims();
									await turnAdoptionLifecycle?.onAdopted();
									await admissionLifecycle.onAdopted();
								},
								onDeferred: () => {
									turnAdoptionLifecycle?.onDeferred();
									if (admissionLifecycle.onDeferred() === false) return false;
									settlementHandedOff = true;
								},
								onDeferredHeartbeat: () => {
									turnAdoptionLifecycle?.onDeferredHeartbeat?.();
									admissionLifecycle.onDeferredHeartbeat?.();
								},
								...deferredHeartbeatIntervals.length > 0 ? { deferredHeartbeatIntervalMs: Math.min(...deferredHeartbeatIntervals) } : {},
								onAbandoned: () => {
									settlementHandedOff = true;
									releaseClaims();
									turnAdoptionLifecycle?.onAbandoned();
									admissionLifecycle.onAbandoned();
								},
								onDropped: turnAdoptionLifecycle?.onDropped ? async (reason) => {
									settlementHandedOff = true;
									const failure = (await Promise.allSettled([turnAdoptionLifecycle, admissionLifecycle].map(async (lifecycle) => lifecycle?.onDropped ? lifecycle.onDropped(reason) : lifecycle?.onAbandoned?.()))).find((result) => result.status === "rejected");
									if (failure?.status === "rejected") {
										releaseClaims(failure.reason);
										throw failure.reason;
									}
									await commitClaims();
								} : void 0
							};
							onPrepared?.(prepared);
							if (surviving.length > 1 && sourceMessageIds.length > 0) {
								prepared.ctxPayload.MessageSids = sourceMessageIds;
								prepared.ctxPayload.MessageSidFirst = sourceMessageIds[0];
								prepared.ctxPayload.MessageSidLast = sourceMessageIds.at(-1);
							}
							await dispatchPreparedSlackMessage(prepared);
							if (!turnAdoptionLifecycle && !settlementHandedOff) await commitClaims();
							else if (!settlementHandedOff) releaseClaims();
						} catch (error) {
							releaseClaims(error);
							throw error;
						}
					})();
					for (const completion of completions) completion.resolve();
				} catch (error) {
					const runtimeContext = admittedContext;
					if (runtimeContext && (retry?.attempt ?? 0) < RETRYABLE_FLUSH_MAX_ATTEMPTS && error instanceof SlackMessageDispatchRetryError && !entries.some((entry) => entry.opts.eventScope || entry.opts.dispatchCompletion)) {
						await Promise.all(entries.map((entry) => debouncer.enqueue({
							...entry,
							retry: {
								attempt: (retry?.attempt ?? 0) + 1,
								runtimeContext
							}
						})));
						return;
					}
					for (const completion of completions) completion.reject(error);
					throw error;
				}
			}
		}),
		onError: (err) => {
			ctx.runtime.error?.(`slack inbound debounce flush failed: ${formatErrorMessage(err)}`);
		}
	});
	const threadTsResolvers = /* @__PURE__ */ new WeakMap();
	const pendingTopLevelDebounceKeys = /* @__PURE__ */ new Map();
	async function enqueueSlackMessage(message, opts) {
		if (opts.source === "message" && message.type !== "message") return;
		if (opts.source === "message" && message.subtype && message.subtype !== "file_share" && message.subtype !== "bot_message" && message.subtype !== "thread_broadcast") return;
		ctx.rememberSlackChannelType(message.channel, message.channel_type, opts.eventScope);
		trackEvent?.();
		const client = opts.eventScope?.client ?? ctx.app.client;
		let threadTsResolver = threadTsResolvers.get(client);
		if (!threadTsResolver) {
			threadTsResolver = createSlackThreadTsResolver({ client });
			threadTsResolvers.set(client, threadTsResolver);
		}
		const resolvedMessage = await threadTsResolver.resolve({
			message,
			source: opts.source,
			...opts.turnAdoptionLifecycle ? { turnAdoptionLifecycle: opts.turnAdoptionLifecycle } : {}
		});
		const teamId = opts.eventScope?.teamId;
		const debounceKey = buildSlackDebounceKey(resolvedMessage, ctx.accountId, teamId);
		const conversationKey = buildTopLevelSlackConversationKey(resolvedMessage, ctx.accountId, teamId);
		const debounceMs = resolveInboundDebounceMs({
			cfg: readConfig(),
			channel: "slack"
		});
		const canDebounce = !opts.eventScope && debounceMs > 0 && shouldDebounceSlackMessage(resolvedMessage, ctx.cfg);
		if (!canDebounce && conversationKey) {
			const pendingKeys = pendingTopLevelDebounceKeys.get(conversationKey);
			if (pendingKeys && pendingKeys.size > 0) {
				const keysToFlush = Array.from(pendingKeys);
				for (const pendingKey of keysToFlush) await debouncer.flushKey(pendingKey);
			}
		}
		if (canDebounce && debounceKey && conversationKey) {
			const pendingKeys = pendingTopLevelDebounceKeys.get(conversationKey) ?? /* @__PURE__ */ new Set();
			pendingKeys.add(debounceKey);
			pendingTopLevelDebounceKeys.set(conversationKey, pendingKeys);
		}
		const dispatchCompletion = opts.awaitDispatch ? createDeferred() : void 0;
		await debouncer.enqueue({
			debounceMs,
			message: resolvedMessage,
			opts: {
				...opts,
				...dispatchCompletion ? { dispatchCompletion: {
					resolve: dispatchCompletion.resolve,
					reject: dispatchCompletion.reject
				} } : {}
			}
		});
		return dispatchCompletion;
	}
	return async (message, opts) => {
		await (await enqueueSlackMessage(message, opts))?.promise;
	};
}
// extensions/slack/src/monitor/presence-monitor.ts
const SLACK_PRESENCE_GREETING_COOLDOWN_MS = 288e5;
const SLACK_PRESENCE_REQUEST_TIMEOUT_MS = 3e4;
const SLACK_PRESENCE_POLL_INTERVAL_MS = 6e4;
const SLACK_PRESENCE_AUTO_MAX_PARTICIPANTS = 8;
const SLACK_PRESENCE_TARGET_TTL_MS = 864e5;
const SLACK_PRESENCE_MAX_POLLS_PER_INTERVAL = 45;
const SLACK_PRESENCE_MAX_TARGETS = 2e3;
const DEFAULT_SLACK_PRESENCE_EVENT_PROMPT = ["Before greeting, retrieve relevant memory and wiki context for this immutable user_id, including a known timezone when available. Use their local time; if their timezone is unknown, do not guess.", "Send at most one short, natural greeting in this Slack conversation. Do not reveal private memory. If no greeting is appropriate, stay silent."];
function resolveMode(channelConfig, accountConfig) {
	return channelConfig?.mode ?? accountConfig?.mode ?? "off";
}
function hasSlackPresenceEventsEnabled(params) {
	if (resolveMode(void 0, params.account) !== "off") return true;
	return Object.values(params.channels ?? {}).some((entry) => resolveMode(entry?.presenceEvents, void 0) !== "off");
}
function isTargetEligible(target) {
	if (target.mode === "on") return true;
	return target.participants.size <= SLACK_PRESENCE_AUTO_MAX_PARTICIPANTS;
}
function formatSlackPresenceEvent(target, userId, awayObservation) {
	const { observedAwayAtMs, observedActiveAtMs } = awayObservation;
	const observedAwayDurationMs = Math.max(0, observedActiveAtMs - observedAwayAtMs);
	const promptLines = target.prompt === void 0 ? DEFAULT_SLACK_PRESENCE_EVENT_PROMPT : target.prompt.length > 0 ? [target.prompt] : [];
	return [
		"Slack presence event:",
		`A human participant became active on Slack after being observed away: user_id=${JSON.stringify(userId)}${target.teamId ? ` team_id=${JSON.stringify(target.teamId)}` : ""} channel_id=${JSON.stringify(target.channelId)}${target.threadId ? ` thread_ts=${JSON.stringify(target.threadId)}` : ""}.`,
		`observed_away_at_ms=${observedAwayAtMs} observed_active_at_ms=${observedActiveAtMs} observed_away_duration_ms=${observedAwayDurationMs}`,
		...promptLines
	].join("\n");
}
function resolveObservedTarget(params) {
	const { prepared } = params;
	const userId = prepared.message.user?.trim();
	if (!userId || prepared.message.bot_id || prepared.message.subtype === "bot_message") return null;
	const mode = resolveMode(prepared.channelConfig?.presenceEvents, params.accountConfig);
	if (mode === "off") return null;
	const channelId = prepared.message.channel;
	const rawThreadId = prepared.ctxPayload.MessageThreadId ?? prepared.ctxPayload.TransportThreadId ?? void 0;
	const threadId = rawThreadId === void 0 ? void 0 : String(rawThreadId);
	const channelType = prepared.message.channel_type;
	const autoEligibleKind = prepared.isDirectMessage ? "direct" : channelType === "mpim" ? "group" : threadId ? "thread" : "channel";
	if (mode === "auto" && autoEligibleKind === "channel") return null;
	const targetSuffix = threadId ? `:thread:${threadId}` : ":top";
	const teamId = prepared.eventScope?.teamId;
	const targetKind = prepared.isDirectMessage ? "user" : "channel";
	const targetId = prepared.isDirectMessage ? userId : channelId;
	return {
		key: `${teamId ? `team:${teamId}:` : ""}${channelId}${targetSuffix}`,
		...teamId ? { teamId } : {},
		mode,
		prompt: prepared.channelConfig?.presenceEvents?.prompt ?? params.accountConfig?.prompt,
		channelId,
		threadId,
		to: formatSlackTarget({
			teamId,
			kind: targetKind,
			id: targetId,
			explicitKind: true
		}),
		sessionKey: prepared.route.sessionKey,
		agentId: prepared.route.agentId,
		isPolicyCurrent: prepared.ctx.isRuntimePolicyCurrent,
		participants: /* @__PURE__ */ new Map([[userId, params.nowMs]]),
		lastActivityAtMs: params.nowMs
	};
}
function createSlackPresenceMonitor(params) {
	const targets = /* @__PURE__ */ new Map();
	const presenceByUser = /* @__PURE__ */ new Map();
	const nowMs = params.scheduler.now;
	let pollOffset = 0;
	const scheduler = params.scheduler.scope();
	let started = false;
	const rateLimitedUntilByWorkspace = /* @__PURE__ */ new Map();
	const collectEligibleSubjects = () => {
		const subjects = /* @__PURE__ */ new Map();
		for (const target of targets.values()) {
			if (!isTargetEligible(target)) continue;
			for (const userId of target.participants.keys()) {
				const subject = {
					teamId: target.teamId,
					userId
				};
				subjects.set(presenceSubjectKey(subject), subject);
			}
		}
		return subjects;
	};
	const pruneTargets = (now) => {
		for (const [key, target] of targets) if (!target.isPolicyCurrent() || now - target.lastActivityAtMs >= SLACK_PRESENCE_TARGET_TTL_MS) targets.delete(key);
		pruneMapToMaxSize(targets, SLACK_PRESENCE_MAX_TARGETS);
		const eligibleSubjects = collectEligibleSubjects();
		for (const userId of presenceByUser.keys()) if (!eligibleSubjects.has(userId)) presenceByUser.delete(userId);
		return eligibleSubjects;
	};
	const observe = (prepared) => {
		const now = nowMs();
		pruneTargets(now);
		const observed = resolveObservedTarget({
			prepared,
			accountConfig: params.accountConfig,
			nowMs: now
		});
		if (scheduler.signal.aborted || !observed || !observed.isPolicyCurrent()) return;
		const current = targets.get(observed.key);
		if (current) {
			for (const [participant, observedAt] of observed.participants) current.participants.set(participant, observedAt);
			observed.participants = current.participants;
		}
		targets.delete(observed.key);
		targets.set(observed.key, observed);
		pruneMapToMaxSize(targets, SLACK_PRESENCE_MAX_TARGETS);
	};
	const emitTransition = async (subject, awayObservation) => {
		const { teamId, userId } = subject;
		const resolveTarget = () => Array.from(targets.values()).filter((candidate) => candidate.teamId === teamId && candidate.participants.has(userId) && isTargetEligible(candidate)).toSorted((a, b) => (b.participants.get(userId) ?? 0) - (a.participants.get(userId) ?? 0))[0];
		const target = resolveTarget();
		if (!target) return;
		let expectedTarget;
		try {
			expectedTarget = await params.system.captureSessionEventTarget(target.agentId, target.sessionKey);
		} catch (error) {
			params.error?.(`slack presence follow-up capture refused: ${String(error)}`);
			return;
		}
		pruneTargets(nowMs());
		if (scheduler.signal.aborted || resolveTarget() !== target) return;
		const workspaceKey = teamId ?? "workspace";
		const cooldownKey = `${params.accountId}:${workspaceKey}:${userId}`;
		const now = awayObservation.observedActiveAtMs;
		let reserved;
		try {
			reserved = await params.cooldownStore.registerIfAbsent(cooldownKey, now, { ttlMs: SLACK_PRESENCE_GREETING_COOLDOWN_MS });
		} catch (err) {
			params.error?.(`slack presence cooldown persistence failed: ${String(err)}`);
			return;
		}
		if (!reserved) return;
		pruneTargets(nowMs());
		if (scheduler.signal.aborted || resolveTarget() !== target) {
			await params.cooldownStore.deleteIfEqual?.(cooldownKey, now);
			return;
		}
		try {
			const receipt = params.system.enqueueSessionEvent(formatSlackPresenceEvent(target, userId, awayObservation), {
				agentId: target.agentId,
				sessionKey: target.sessionKey,
				expectedTarget,
				abortSignal: scheduler.signal,
				contextKey: `slack:presence-active:${params.accountId}:${workspaceKey}:${userId}`,
				deliveryContext: {
					channel: "slack",
					to: target.to,
					accountId: params.accountId,
					threadId: target.threadId
				}
			});
			const accepted = await receipt.accepted;
			if (!accepted.ok) throw new Error(accepted.error);
			receipt.settled.then((outcome) => {
				if (outcome.status !== "completed") params.error?.(`slack presence follow-up ${outcome.status}: ${outcome.error ?? "cancelled"}`);
			});
		} catch (error) {
			await params.cooldownStore.deleteIfEqual?.(cooldownKey, now);
			params.error?.(`slack presence follow-up refused: ${String(error)}`);
		}
	};
	const performPoll = async () => {
		const now = nowMs();
		const candidates = Array.from(pruneTargets(now).entries()).toSorted(([left], [right]) => left.localeCompare(right)).map(([, subject]) => subject);
		if (candidates.length === 0) return;
		const count = Math.min(candidates.length, SLACK_PRESENCE_MAX_POLLS_PER_INTERVAL);
		const selected = Array.from({ length: count }, (_, index) => candidates[(pollOffset + index) % candidates.length]).filter((subject) => Boolean(subject));
		for (const subject of selected) {
			if (scheduler.signal.aborted) return;
			const { teamId, userId } = subject;
			const workspaceKey = teamId ?? "workspace";
			const rateLimitedUntilMs = rateLimitedUntilByWorkspace.get(workspaceKey) ?? 0;
			if (rateLimitedUntilMs > now) continue;
			rateLimitedUntilByWorkspace.delete(workspaceKey);
			let consumed = false;
			try {
				const client = params.resolveClient(teamId);
				const response = await withTimeout(client.getPresence({ user: userId }), SLACK_PRESENCE_REQUEST_TIMEOUT_MS, { message: `Slack presence request timed out after ${SLACK_PRESENCE_REQUEST_TIMEOUT_MS}ms` });
				if (scheduler.signal.aborted) return;
				consumed = true;
				const next = response.presence === "active" || response.presence === "away" ? response.presence : void 0;
				if (!next) continue;
				const subjectKey = presenceSubjectKey(subject);
				const previous = presenceByUser.get(subjectKey);
				const observedAtMs = nowMs();
				const observation = next === "away" ? previous?.presence === "away" ? previous : {
					presence: "away",
					firstObservedAtMs: observedAtMs
				} : { presence: "active" };
				presenceByUser.set(subjectKey, observation);
				if (previous?.presence === "away" && next === "active") await emitTransition(subject, {
					observedAwayAtMs: previous.firstObservedAtMs,
					observedActiveAtMs: observedAtMs
				});
			} catch (err) {
				if (scheduler.signal.aborted) return;
				if (err instanceof WebAPIRateLimitedError) {
					rateLimitedUntilByWorkspace.set(workspaceKey, Math.max(rateLimitedUntilMs, nowMs() + Math.max(0, err.retryAfter) * 1e3));
					params.error?.(`slack presence polling rate limited; retrying after ${err.retryAfter}s`);
					continue;
				}
				consumed = true;
				params.error?.(`slack presence poll failed for workspace ${workspaceKey} user ${userId}: ${String(err)}`);
			} finally {
				if (consumed) pollOffset = (pollOffset + 1) % candidates.length;
			}
		}
	};
	return {
		observe,
		start: () => {
			if (started || scheduler.signal.aborted) return;
			started = true;
			params.log?.(`slack presence polling enabled for account ${params.accountId}`);
			scheduler.schedule({
				id: "presence",
				delayMs: SLACK_PRESENCE_POLL_INTERVAL_MS,
				everyMs: SLACK_PRESENCE_POLL_INTERVAL_MS,
				run: performPoll
			});
		},
		stop: () => scheduler.stop()
	};
}
function presenceSubjectKey(subject) {
	return `${subject.teamId ?? "workspace"}:${subject.userId}`;
}
// extensions/slack/src/monitor/presence-cooldown-store.ts
const SLACK_PRESENCE_COOLDOWN_MAX_ENTRIES = 25e3;
function openSlackPresenceCooldownStore() {
	return getSlackRuntime().state.openKeyedStore({
		namespace: "presence-greeting-cooldowns",
		maxEntries: SLACK_PRESENCE_COOLDOWN_MAX_ENTRIES,
		overflowPolicy: "reject-new",
		defaultTtlMs: SLACK_PRESENCE_GREETING_COOLDOWN_MS
	});
}
// extensions/slack/src/monitor/provider-workspace-client.ts
function withSlackPresenceLifecycleSignal(fetchImpl, lifecycleSignal) {
	return async (input, init) => await fetchImpl(input, {
		...init,
		signal: init?.signal ? AbortSignal.any([init.signal, lifecycleSignal]) : lifecycleSignal
	});
}
function createSlackWorkspaceClientResolver(params) {
	if (params.installationIdentity.kind !== "enterprise") return () => params.appClient;
	const clients = /* @__PURE__ */ new Map();
	return (teamId) => {
		if (!teamId || !/^T[A-Z0-9]+$/.test(teamId)) throw new Error("Slack Enterprise Grid workspace client requires a valid teamId");
		const cached = clients.get(teamId);
		if (cached) return cached;
		const client = createSlackWebClient(params.token, {
			...params.clientOptions,
			teamId
		});
		clients.set(teamId, client);
		return client;
	};
}
// extensions/slack/src/monitor/provider.ts
const getSlackBoltInterop = createLazyRuntimeSurface(() => import("@slack/bolt"), resolveSlackBoltInterop);
const loadSlackRelaySource = createLazyRuntimeModule(() => import("./relay-source-CQz_TYul.mjs"));
function resolveSlackRuntimeIdentity(params) {
	const botUserId = normalizeOptionalString(params.botUserId);
	const botId = normalizeOptionalString(params.botId);
	if (!botUserId || params.identity === "bot" && !botId) return;
	return {
		botUserId,
		...botId ? { botId } : {}
	};
}
function applySlackInstallationIdentity(ctx, identity) {
	ctx.installationIdentity = identity;
	ctx.teamId = identity.kind === "workspace" ? identity.teamId : "";
	ctx.apiAppId = identity.kind === "degraded" ? "" : identity.apiAppId ?? "";
}
function adoptSlackIdentity(params) {
	if (params.ctx.identityHealth.lifecycle !== "blocked" || params.installationIdentity.kind === "degraded") return false;
	const resolved = resolveSlackRuntimeIdentity(params);
	if (!resolved) return false;
	applySlackInstallationIdentity(params.ctx, params.installationIdentity);
	params.ctx.botUserId = resolved.botUserId;
	params.ctx.botId = resolved.botId;
	params.ctx.identityHealth = resolveSlackIdentityHealth({
		installationIdentity: params.installationIdentity,
		botUserId: resolved.botUserId
	});
	return true;
}
function resolveSlackRelayConfig(params) {
	const relay = asNonArrayRecord(params.relay);
	const url = normalizeOptionalString(relay.url);
	const authToken = normalizeResolvedSecretInputString({
		value: relay.authToken,
		path: `channels.slack.accounts.${params.accountId}.relay.authToken`
	});
	const gatewayId = normalizeOptionalString(relay.gatewayId);
	if (!url || !authToken || !gatewayId) throw new Error(`Slack relay mode requires relay.url, relay.authToken, and relay.gatewayId for account "${params.accountId}".`);
	return {
		url,
		authToken,
		gatewayId
	};
}
async function monitorSlackProvider(opts) {
	const { scheduler } = opts;
	const cfg = opts.config ?? await captureRuntimeConfigAsyncReader()();
	const runtime = opts.runtime ?? createNonExitingRuntime();
	const account = resolveSlackAccount({
		cfg,
		accountId: opts.accountId
	});
	if (!account.enabled) {
		runtime.log?.(`[${account.accountId}] slack account disabled; monitor startup skipped`);
		await waitUntilAbort(opts.abortSignal);
		return;
	}
	const slackMode = opts.mode ?? account.config.mode ?? "socket";
	const slackWebhookPath = normalizeSlackWebhookPath(account.config.webhookPath);
	const signingSecret = slackMode === "http" ? normalizeResolvedSecretInputString({
		value: account.config.signingSecret,
		path: `channels.slack.accounts.${account.accountId}.signingSecret`
	}) : void 0;
	const botToken = resolveSlackBotToken(opts.botToken ?? account.botToken);
	const userToken = account.userToken;
	const appToken = resolveSlackAppToken(opts.appToken ?? account.appToken);
	const relayConfig = slackMode === "relay" ? resolveSlackRelayConfig({
		relay: account.config.relay,
		accountId: account.accountId
	}) : void 0;
	let token;
	if (account.identity === "user") {
		if (!userToken) throw new Error(`Slack user token missing for account "${account.accountId}" (set channels.slack.accounts.${account.accountId}.userToken or SLACK_USER_TOKEN for default).`);
		if (slackMode === "socket" && !appToken) throw new Error(`Slack app token missing for user-identity socket mode account "${account.accountId}" (set channels.slack.accounts.${account.accountId}.appToken or SLACK_APP_TOKEN for default).`);
		if (slackMode === "http" && !signingSecret) throw new Error(`Slack signing secret missing for user-identity HTTP mode account "${account.accountId}" (set channels.slack.signingSecret or channels.slack.accounts.${account.accountId}.signingSecret).`);
		token = userToken;
	} else {
		if (!botToken || slackMode === "socket" && !appToken) {
			const missing = slackMode === "socket" ? `Slack bot + app tokens missing for account "${account.accountId}" (set channels.slack.accounts.${account.accountId}.botToken/appToken or SLACK_BOT_TOKEN/SLACK_APP_TOKEN for default).` : `Slack bot token missing for account "${account.accountId}" (set channels.slack.accounts.${account.accountId}.botToken or SLACK_BOT_TOKEN for default).`;
			throw new Error(missing);
		}
		if (slackMode === "http" && !signingSecret) throw new Error(`Slack signing secret missing for account "${account.accountId}" (set channels.slack.signingSecret or channels.slack.accounts.${account.accountId}.signingSecret).`);
		token = botToken;
	}
	const slackCfg = account.config;
	const slashCommand = resolveSlackSlashCommandConfig(opts.slashCommand ?? slackCfg.slashCommand);
	const mediaMaxBytes = (opts.mediaMaxMb ?? slackCfg.mediaMaxMb ?? 20) * 1024 * 1024;
	const slackDispatchers = resolveSlackMonitorDispatchers(slackMode);
	const clientOptions = resolveSlackWebClientOptions({}, slackDispatchers.webApi);
	const durableIngress = createSlackDurableIngress({
		accountId: account.accountId,
		...runtime.log ? { onLog: runtime.log } : {},
		...opts.abortSignal ? { abortSignal: opts.abortSignal } : {}
	});
	const monitorContextRef = {};
	const { app, receiver, socketClient, socketModeLogger } = createSlackBoltApp({
		interop: await getSlackBoltInterop(),
		slackMode,
		token,
		appToken: slackMode === "socket" ? appToken ?? void 0 : void 0,
		signingSecret: signingSecret ?? void 0,
		slackWebhookPath,
		clientOptions,
		dispatcher: slackDispatchers.socketMode,
		wrapReceiver: durableIngress.wrapReceiver,
		onContextIdentity: async (identity) => {
			const current = monitorContextRef.current;
			if (!current) return;
			const recovered = current.identityHealth.lifecycle === "blocked" ? await recoverSlackIdentity() : false;
			const contextTeamId = normalizeOptionalString(identity.teamId);
			const contextEnterpriseId = normalizeOptionalString(identity.enterpriseId);
			const contextInstallationIdentity = identity.isEnterpriseInstall === false && contextTeamId ? {
				kind: "workspace",
				teamId: contextTeamId,
				...contextEnterpriseId ? { enterpriseId: contextEnterpriseId } : {}
			} : void 0;
			const adopted = current.identityHealth.lifecycle === "blocked" && contextInstallationIdentity !== void 0 && adoptSlackIdentity({
				ctx: current,
				identity: account.identity,
				installationIdentity: contextInstallationIdentity,
				botUserId: identity.botUserId,
				botId: identity.botId
			});
			if (adopted && contextInstallationIdentity) {
				installationState.update(contextInstallationIdentity.kind, contextInstallationIdentity.teamId);
				await installSlackRuntimeForIdentity(contextInstallationIdentity);
			}
			if (!current.apiAppId && identity.apiAppId && current.installationIdentity.kind !== "degraded") {
				applySlackInstallationIdentity(current, {
					...current.installationIdentity,
					apiAppId: identity.apiAppId
				});
				runtime.log?.(`[${account.accountId}] slack app id ${identity.apiAppId} learned from signed event`);
			}
			if (recovered || adopted) publishSlackConnectedStatus(opts.setStatus, current.identityHealth);
		}
	});
	const slackHttpHandler = slackMode === "http" && receiver ? createSlackHttpRequestHandler({
		receiver,
		accountId: account.accountId
	}) : null;
	let unregisterHttpHandler = null;
	const unregisterSocketModeConnectionDiagnostics = socketClient ? registerSlackSocketModeConnectionDiagnostics({
		client: socketClient,
		onSharedConnection: (activeConnections) => {
			runtime.log?.(warn(formatSlackSocketModeSharedConnectionWarning(activeConnections)));
		}
	}) : () => {};
	let botUserId = "";
	let botId = "";
	const expectedApiAppIdFromAppToken = slackMode === "socket" ? /^xapp-\d-([a-z0-9]+)-/i.exec(appToken?.trim() ?? "")?.[1]?.toUpperCase() : void 0;
	let authTestError;
	let authIdentityWarning;
	let authTestIdentity;
	try {
		const auth = await createSlackStartupAuthClient(token, clientOptions).auth.test();
		const authUserId = normalizeOptionalString(auth.user_id) ?? "";
		const resolvedIdentity = resolveSlackRuntimeIdentity({
			identity: account.identity,
			botUserId: authUserId,
			botId: auth.bot_id
		});
		botUserId = resolvedIdentity?.botUserId ?? "";
		botId = resolvedIdentity?.botId ?? "";
		authTestIdentity = auth;
		if (account.identity === "bot") authIdentityWarning = formatSlackBotTokenIdentityWarning({
			auth,
			accountId: account.accountId
		});
		if (!authUserId) authTestError = "auth.test returned no user_id";
	} catch (err) {
		authTestError = err instanceof Error ? err.message : String(err);
	}
	const assertSlackInstallationPolicy = (identity) => {
		if (identity.kind === "degraded") {
			if (slackMode === "relay") throw new Error(`Slack relay account "${account.accountId}" requires a successful auth.test before startup`);
			return;
		}
		if (identity.kind !== "enterprise") return;
		if (slackMode === "relay") throw new Error(`Slack Enterprise Grid org account "${account.accountId}" requires direct socket or HTTP delivery; relay mode is unsupported`);
		assertEnterpriseSlackPolicyConfig({
			config: account.config,
			accountId: account.accountId
		});
		assertEnterpriseSlackBindingsAreWorkspaceQualified({
			cfg,
			accountId: account.accountId
		});
	};
	const installationIdentity = resolveSlackInstallationIdentity({
		auth: authTestError === void 0 ? authTestIdentity : void 0,
		transportApiAppId: expectedApiAppIdFromAppToken
	});
	assertSlackInstallationPolicy(installationIdentity);
	const teamId = installationIdentity.kind === "workspace" ? installationIdentity.teamId : "";
	const apiAppId = installationIdentity.kind === "degraded" ? "" : installationIdentity.apiAppId ?? "";
	if (authTestError !== void 0) {
		const identityFailureDetail = account.identity === "user" ? "explicit self-mention detection will be disabled while the user identity is unresolved" : "explicit bot-mention detection will be disabled while the bot identity is unresolved";
		runtime.log?.(warn(`[${account.accountId}] slack auth.test failed at boot (${authTestError}); ${identityFailureDetail}; required-mention channels will ignore messages without another trusted activation signal`));
	}
	if (authIdentityWarning) runtime.log?.(warn(authIdentityWarning));
	const identityHealth = resolveSlackIdentityHealth({
		installationIdentity,
		botUserId,
		authTestError,
		authIdentityWarning
	});
	if (apiAppId && expectedApiAppIdFromAppToken && apiAppId !== expectedApiAppIdFromAppToken) {
		const identityTokenLabel = account.identity === "user" ? "user token" : "bot token";
		runtime.error?.(`slack token mismatch: ${identityTokenLabel} app_id=${apiAppId} but app token looks like app_id=${expectedApiAppIdFromAppToken}`);
	}
	const ctx = createSlackMonitorContext({
		cfg,
		accountId: account.accountId,
		botToken: token,
		lookupToken: account.userToken || botToken,
		app,
		runtime,
		channelRuntime: opts.channelRuntime,
		botUserId,
		botId,
		identityHealth,
		teamId,
		apiAppId,
		installationIdentity,
		...resolveSlackMonitorPolicy(cfg, account.accountId, runtime),
		slashCommand,
		mediaMaxBytes
	});
	monitorContextRef.current = ctx;
	const trackEvent = opts.setStatus ? () => {
		opts.setStatus({
			lastEventAt: Date.now(),
			lastInboundAt: Date.now()
		});
	} : void 0;
	const presenceEventsEnabled = hasSlackPresenceEventsEnabled({
		account: slackCfg.presenceEvents,
		channels: slackCfg.channels
	});
	let presenceRequestAbort;
	let presenceMonitor;
	let runtimeStarted = false;
	const installSlackPresenceRuntime = (identity) => {
		if (!presenceEventsEnabled || presenceMonitor || identity.kind === "degraded" || opts.abortSignal?.aborted) return;
		presenceRequestAbort = new AbortController();
		const options = resolveSlackLookupClientOptions({
			...clientOptions,
			timeout: SLACK_PRESENCE_REQUEST_TIMEOUT_MS
		}, slackDispatchers.webApi);
		options.fetch = withSlackPresenceLifecycleSignal(options.fetch ?? globalThis.fetch, presenceRequestAbort.signal);
		const resolveClient = createSlackWorkspaceClientResolver({
			appClient: new WebClient(token, options),
			token,
			clientOptions: options,
			installationIdentity: identity
		});
		presenceMonitor = createSlackPresenceMonitor({
			scheduler,
			system: getSlackRuntime().system,
			accountId: account.accountId,
			accountConfig: slackCfg.presenceEvents,
			resolveClient: (workspaceTeamId) => resolveClient(workspaceTeamId).users,
			cooldownStore: openSlackPresenceCooldownStore(),
			log: runtime.log,
			error: runtime.error
		});
		if (runtimeStarted) presenceMonitor.start();
	};
	const handleSlackMessage = createSlackMessageHandler({
		ctx,
		abortSignal: opts.abortSignal,
		trackEvent,
		onPrepared: (prepared) => presenceMonitor?.observe(prepared)
	});
	registerSlackCommonEvents({
		ctx,
		handleSlackMessage,
		trackEvent
	});
	const commandRegistration = await registerSlackMonitorSlashCommands({
		ctx,
		account,
		trackEvent
	});
	const appHomeSlashCommandName = commandRegistration.mode === "single" ? commandRegistration.name : void 0;
	let workspaceRuntimePromise;
	const installSlackWorkspaceRuntime = async () => {
		workspaceRuntimePromise ??= (async () => {
			registerSlackWorkspaceEvents({
				ctx,
				appHomeSlashCommandName,
				trackEvent
			});
			ctx.readRuntimeContext();
			if (runtimeStarted) presenceMonitor?.start();
		})();
		return await workspaceRuntimePromise;
	};
	let approvalRuntimeInstalled = false;
	function installSlackApprovalRuntime(identity) {
		if (approvalRuntimeInstalled || identity.kind === "degraded" || !isSlackAnyNativeApprovalClientEnabled({
			cfg,
			accountId: account.accountId
		})) return;
		const resolveClient = createSlackWorkspaceClientResolver({
			appClient: app.client,
			token,
			clientOptions,
			installationIdentity: identity
		});
		registerSlackApprovalRuntimeContext({
			app,
			config: slackCfg.execApprovals ?? {},
			resolveClient,
			identity,
			channelRuntime: opts.channelRuntime,
			accountId: account.accountId,
			abortSignal: opts.abortSignal
		});
		approvalRuntimeInstalled = true;
	}
	async function installSlackRuntimeForIdentity(identity) {
		installSlackApprovalRuntime(identity);
		installSlackPresenceRuntime(identity);
		if (identity.kind === "workspace") await installSlackWorkspaceRuntime();
	}
	let identityRecoveryPromise;
	async function recoverSlackIdentity() {
		if (ctx.identityHealth.lifecycle !== "blocked") return false;
		if (identityRecoveryPromise) return await identityRecoveryPromise;
		const recovery = (async () => {
			try {
				const auth = await createSlackStartupAuthClient(token, clientOptions).auth.test();
				const recoveredInstallationIdentity = resolveSlackInstallationIdentity({
					auth,
					transportApiAppId: expectedApiAppIdFromAppToken
				});
				assertSlackInstallationPolicy(recoveredInstallationIdentity);
				if (!adoptSlackIdentity({
					ctx,
					identity: account.identity,
					installationIdentity: recoveredInstallationIdentity,
					botUserId: auth.user_id,
					botId: auth.bot_id
				})) return false;
				installationState.update(recoveredInstallationIdentity.kind, recoveredInstallationIdentity.kind === "workspace" ? recoveredInstallationIdentity.teamId : void 0);
				await installSlackRuntimeForIdentity(recoveredInstallationIdentity);
				return true;
			} catch (err) {
				ctx.identityHealth = {
					lifecycle: "blocked",
					lastError: formatSlackError(err)
				};
				return false;
			}
		})();
		identityRecoveryPromise = recovery;
		try {
			return await recovery;
		} finally {
			if (identityRecoveryPromise === recovery) identityRecoveryPromise = void 0;
		}
	}
	const stopOnAbort = () => {
		if (opts.abortSignal?.aborted && slackMode === "socket") gracefulStopSlackApp(app, socketClient);
	};
	opts.abortSignal?.addEventListener("abort", stopOnAbort, { once: true });
	const installationState = registerSlackInstallationState(account.accountId, installationIdentity.kind, installationIdentity.kind === "workspace" ? installationIdentity.teamId : void 0);
	try {
		await installSlackRuntimeForIdentity(installationIdentity);
		durableIngress.start();
		runtimeStarted = true;
		presenceMonitor?.start();
		if (slackMode === "http" && slackHttpHandler) {
			unregisterHttpHandler = registerSlackHttpHandler({
				path: slackWebhookPath,
				handler: slackHttpHandler,
				log: runtime.log,
				accountId: account.accountId
			});
			publishSlackConnectedStatus(opts.setStatus, ctx.identityHealth);
		}
		if (socketClient) {
			let reconnectAttempts = 0;
			let disconnectedAt;
			const authState = { consecutiveInvalidAuth: 0 };
			const logError = (message) => runtime.error?.(message);
			let hasLoggedSocketConnected = false;
			while (!opts.abortSignal?.aborted) {
				let delayMs;
				try {
					const disconnect = await startSlackSocketAndWaitForDisconnect({
						app,
						socketClient,
						abortSignal: opts.abortSignal,
						onStarted: async () => {
							reconnectAttempts = 0;
							disconnectedAt = void 0;
							authState.consecutiveInvalidAuth = 0;
							await recoverSlackIdentity();
							publishSlackConnectedStatus(opts.setStatus, ctx.identityHealth);
							if (!hasLoggedSocketConnected) {
								hasLoggedSocketConnected = true;
								runtime.log?.(ctx.identityHealth.lifecycle === "blocked" ? "slack socket mode connected (degraded identity)" : "slack socket mode connected");
							}
						}
					});
					if (!disconnect) break;
					if (opts.abortSignal?.aborted) break;
					publishSlackDisconnectedStatus(opts.setStatus, disconnect.error, disconnectedAt ??= Date.now());
					trackSlackAuthFailure(disconnect.error, "auth: disconnected, skipping channel", opts.setStatus, logError, authState);
					reconnectAttempts += 1;
					delayMs = computeBackoff(SLACK_SOCKET_RECONNECT_POLICY, reconnectAttempts);
					if (runtime.log) {
						const suffix = disconnect.error ? ` (${formatSlackError(disconnect.error)})` : "";
						runtime.log(warn(`slack socket disconnected (${disconnect.event}); reconnecting in ${Math.round(delayMs / 1e3)}s (attempt ${reconnectAttempts}/∞)${suffix}`));
					}
					await gracefulStopSlackApp(app, socketClient);
				} catch (err) {
					trackSlackAuthFailure(err, "auth: start failed, skipping channel", opts.setStatus, logError, authState);
					publishSlackDisconnectedStatus(opts.setStatus, err, disconnectedAt ??= Date.now());
					reconnectAttempts += 1;
					delayMs = computeBackoff(SLACK_SOCKET_RECONNECT_POLICY, reconnectAttempts);
					if (runtime.error) {
						const lastSdkMessage = socketModeLogger.getLastMessage();
						const reason = formatSlackError(err, "Slack Socket Mode start failed without error detail");
						const sdkContext = lastSdkMessage?.trim() ? `; last SDK log: ${lastSdkMessage.trim()}` : "";
						runtime.error(`slack socket mode failed to start; retry ${reconnectAttempts}/∞ in ${Math.round(delayMs / 1e3)}s reason="${reason}${sdkContext}"`);
					}
				}
				try {
					await sleepWithAbort(delayMs, opts.abortSignal);
				} catch {
					break;
				}
			}
		} else if (slackMode === "relay" && relayConfig) {
			const relaySource = await loadSlackRelaySource();
			runtime.log?.(`slack relay mode connecting to ${relayConfig.url} gateway_id:${relayConfig.gatewayId}`);
			durableIngress.attachRelayDispatch(async (message, turnAdoptionLifecycle) => {
				await handleSlackMessage(relaySource.requireSlackMessageEvent(message), {
					source: "message",
					wasMentioned: true,
					awaitDispatch: true,
					turnAdoptionLifecycle
				});
			});
			await relaySource.monitorSlackRelaySource({
				config: relayConfig,
				acceptRelayEvent: durableIngress.acceptRelayEvent,
				runtime,
				abortSignal: opts.abortSignal,
				identityHealth: ctx.identityHealth,
				setStatus: opts.setStatus,
				setIdentity: (identity) => setSlackDefaultSendIdentity(account.accountId, identity)
			});
		} else {
			runtime.log?.(`slack http mode listening at ${slackWebhookPath}`);
			await waitUntilAbort(opts.abortSignal);
		}
	} finally {
		installationState.release();
		runtimeStarted = false;
		presenceRequestAbort?.abort();
		await presenceMonitor?.stop();
		if (slackMode === "relay") setSlackDefaultSendIdentity(account.accountId, void 0);
		opts.abortSignal?.removeEventListener("abort", stopOnAbort);
		unregisterSocketModeConnectionDiagnostics();
		unregisterHttpHandler?.();
		await durableIngress.stop();
		await gracefulStopSlackApp(app, socketClient);
		await slackDispatchers.close();
	}
}
// extensions/slack/src/monitor.ts
var monitor_exports = /* @__PURE__ */ __exportAll({
	buildSlackSlashCommandMatcher: () => buildSlackSlashCommandMatcher,
	isSlackChannelAllowedByPolicy: () => isSlackChannelAllowedByPolicy,
	monitorSlackProvider: () => monitorSlackProvider
});
export { readSlackAssistantThreadContext as A, markSlackStreamFallbackDelivered as C, normalizeSlackChannelType as D, SLACK_SOCKET_RECONNECT_POLICY as E, resolveSlackChatType as O, appendSlackStream as S, stopSlackStream as T, authorizeSlackBotRoomMessage as _, createSlackResponseUrlBudget as a, SlackStreamMessageTooLongError as b, registerSlackSessionRun as c, resolveSlackThreadHistory as d, resolveSlackThreadStarter as f, requireSlackMessageEvent as g, parseSlackMessageEvent as h, SlackResponseAlreadyReportedError as i, stripSlackMentionsForCommandDetection as j, buildSlackAssistantThreadMetadata as k, resolveSlackThreadContext as l, trackSlackDraftMessage as m, monitorSlackProvider as n, authorizeSlackDirectMessage as o, resolveSlackTimestampMs as p, resolveSlackRoomContextHints as r, resolveSlackRoutingContext as s, monitor_exports as t, resolveSlackChannelHistory as u, resolveSlackCommandIngress as v, startSlackStream as w, SlackStreamNotDeliveredError as x, resolveSlackEffectiveAllowFrom as y };
