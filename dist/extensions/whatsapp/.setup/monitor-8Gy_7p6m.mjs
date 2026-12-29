import { n as __reExport, t as __exportAll } from "./rolldown-runtime-782esTHO.mjs";
import { a as resolveWhatsAppAccount, s as resolveWhatsAppMediaMaxBytes } from "./accounts-1TxWaTWJ.mjs";
import { A as getReplyContext, D as getIdentityAliasIds, E as getComparableIdentityValues, M as getSenderIdentity, N as identitiesOverlap, O as getMentionIdentities, P as resolveComparableIdentity, _ as readWebSelfIdentityForDecision, h as readWebSelfId, j as getSelfIdentity, k as getPrimaryIdentityId, o as getWebAuthAgeMs, r as WhatsAppAuthUnstableError } from "./auth-store-D0q3N0tV.mjs";
import { n as WHATSAPP_WATCHDOG_TIMEOUT_ERROR, r as WhatsAppConnectionController } from "./connection-controller-CNsiUGcw.mjs";
import { a as cacheInboundMessageMeta, d as resolveWhatsAppInboundPolicy, f as resolveWhatsAppIngressAccess, i as cacheInboundMessageEdit, n as resolveWhatsAppGroupSessionRoute, o as lookupInboundMessageMeta, p as resolveWhatsAppGroupConversationId, r as buildQuotedMessageOptions, u as resolveWhatsAppCommandAuthorized } from "./group-session-key-B4utle1z.mjs";
import { n as maybeResolveWhatsAppApprovalReaction } from "./approval-reactions-BCPTxiCu.mjs";
import { n as resolveWhatsAppGroupsConfigPath } from "./group-config-path-Bxll6ut6.mjs";
import { _ as resolveInboundMediaMimetype, a as addWhatsAppImagePreviewFields, c as extractContextInfo, d as extractMediaKind, f as extractMentionedJids, g as projectWhatsAppInboundMessage, h as hasInboundUserContent, i as resolveWhatsAppOutboundMentions, l as extractExternalAdReplyContext, n as addWhatsAppOutboundMentionsToContent, o as describeReplyContext, p as extractText, r as mayContainWhatsAppOutboundMention, s as extractContactContext, t as createWebSendApi, u as extractLocationData } from "./send-api-DsQ-eCyo.mjs";
import { a as DEFAULT_RECONNECT_POLICY, c as resolveHeartbeatSeconds, d as DEFAULT_WHATSAPP_SOCKET_TIMING, f as createWhatsAppSocketOperationTimeoutAdapter, g as withWhatsAppSocketOperationTimeout, h as resolveWhatsAppSocketTiming, i as waitForWaConnection, l as resolveReconnectPolicy, m as resolveWhatsAppSocketOperationTimeoutMs, o as computeBackoff, p as isWhatsAppSocketOperationTimeoutError, r as createWaSocket, s as newConnectionId, u as sleepWithAbort$1 } from "./socket-close-BtthxH9R.mjs";
import { i as getWhatsAppRuntime } from "./runtime-C5kM4SuW.mjs";
import { t as BufferJSON } from "./session.runtime-D2ul-Hh1.mjs";
import { i as setupFailureDetail, n as getStatusCode, r as isWhatsApp5xx, t as formatError } from "./session-errors-De3-tpwY.mjs";
import { u as resolveWhatsAppPhoneTarget } from "./normalize-target-BxCHhEuZ.mjs";
import { r as normalizeWhatsAppIngressPhone, t as isLidJid } from "./phone-identity-DogjNAdX.mjs";
import { a as markdownToWhatsAppChunks, c as toWhatsappJid, l as toWhatsappJidWithLid, n as isSelfChatMode, o as resolveEquivalentWhatsAppDirectChatJids, r as jidToE164, s as resolveJidToE164 } from "./targets-runtime-ojhmFFN1.mjs";
import { _ as resolveWhatsAppReactionLevel, a as normalizeWhatsAppOutboundPayload, d as listWhatsAppSendResultMessageIds, f as mergeWhatsAppAcceptedSendError, g as withWhatsAppLogicalDeliveryActivity, h as rememberWhatsAppPartialSend, m as rememberWhatsAppAcceptedSend, o as normalizeWhatsAppPayloadTextPreservingIndentation, p as normalizeWhatsAppSendResult, r as sendReactionWhatsApp, s as prepareWhatsAppOutboundMedia } from "./send-n8ZQ75w2.mjs";
import { r as getWhatsAppConnectionController } from "./connection-controller-runtime-context-BnT2FwBQ.mjs";
import { isRecord, normalizeLowercaseStringOrEmpty, normalizeOptionalString, normalizeStringEntries, uniqueStrings } from "openclaw/plugin-sdk/string-coerce-runtime";
import { normalizeE164 } from "openclaw/plugin-sdk/account-core";
import { createAckReactionHandle, createStatusReactionController, shouldAckReaction } from "openclaw/plugin-sdk/channel-feedback";
import { normalizeE164 as normalizeE164$1, normalizeE164 as normalizeE164$2 } from "openclaw/plugin-sdk/text-utility-runtime";
import { bindIngressLifecycleToReplyOptions, createChannelIngressMonitor, createChannelMessageReplyPipeline, createMessageReceiptFromOutboundResults, listMessageReceiptPlatformIds, resolveChannelMessageSourceReplyDeliveryMode, resolveChannelStreamingBlockEnabled } from "openclaw/plugin-sdk/channel-outbound";
import { formatCliCommand } from "openclaw/plugin-sdk/cli-runtime";
import { PlatformMessageNotDispatchedError, formatUncaughtError } from "openclaw/plugin-sdk/error-runtime";
import { resolveMarkdownTableMode as resolveMarkdownTableMode$1 } from "openclaw/plugin-sdk/markdown-table-runtime";
import { resolveOutboundMediaAccessForConfig } from "openclaw/plugin-sdk/outbound-media";
import { createSubsystemLogger, defaultRuntime, formatDurationPrecise, getChildLogger, logVerbose, logVerbose as logVerbose$1, registerUnhandledRejectionHandler, shouldLogVerbose as shouldLogVerbose$1, warn } from "openclaw/plugin-sdk/runtime-env";
import { registerChannelRuntimeContext } from "openclaw/plugin-sdk/channel-runtime-context";
import { recordChannelActivity } from "openclaw/plugin-sdk/channel-activity-runtime";
import { createChannelPartialDeliveryError, filterChannelInboundQuoteContext, formatInboundEnvelope, formatInboundEnvelope as formatInboundEnvelope$1, formatInboundMediaUnavailableText, formatLocationText, formatMediaPlaceholderText, hasVisibleInboundReplyDispatch, isChannelPartialDeliveryError, readAgentRunTerminalOutcome, resolveGroupThreadConfig, resolveGroupThreadMentionFacts, resolveInboundSessionEnvelopeContextAsync, resolveInboundSupplementalSenderAllowed, runChannelInboundEvent, runGroupThread, shouldDebounceTextInbound, toInboundMediaFactsWithMetadata, toLocationContext } from "openclaw/plugin-sdk/channel-inbound";
import { buildOutboundMediaLoadOptions, getAgentScopedMediaLocalRoots, resolveFfmpegBin } from "openclaw/plugin-sdk/media-runtime";
import { copyReplyPayloadMetadata, isReasoningReplyPayload, resolveSendableOutboundReplyParts, resolveTextChunksWithFallback, sendMediaWithLeadingCaption } from "openclaw/plugin-sdk/reply-payload";
import { findCodeRegions, isInsideCode } from "openclaw/plugin-sdk/text-chunking";
import { warnMissingProviderGroupPolicyFallbackOnce } from "openclaw/plugin-sdk/runtime-group-policy";
import { getSessionEntryAsync, resolveStorePath, resolveStorePath as resolveStorePath$1, updateLastRoute } from "openclaw/plugin-sdk/session-store-runtime";
import { DEFAULT_MAIN_KEY, buildAgentMainSessionKey, buildAgentSessionKey, buildGroupHistoryKey, deriveLastRoutePolicy, resolveAgentRoute, resolveInboundLastRouteSessionKey } from "openclaw/plugin-sdk/routing";
import { parseStrictFiniteNumber, resolvePromptHistoryLimit } from "openclaw/plugin-sdk/number-runtime";
import { resolvePinnedMainDmOwnerFromAllowlist, shouldIncludeSupplementalContext } from "openclaw/plugin-sdk/security-runtime";
import { raceWithTimeout } from "openclaw/plugin-sdk/time-runtime";
import { DisconnectReason, WAMessageStubType, downloadMediaMessage, generateMessageIDV2, isHostedLidUser, isHostedPnUser, isJidGroup, isJidGroup as isJidGroup$1, jidDecode, jidEncode, jidNormalizedUser, normalizeMessageContent, normalizeMessageContent as normalizeMessageContent$1, proto } from "baileys";
import { pruneMapToMaxSize } from "openclaw/plugin-sdk/collection-runtime";
import { createChannelPairingChallengeIssuer } from "openclaw/plugin-sdk/channel-pairing";
import { createDeferred } from "openclaw/plugin-sdk/extension-shared";
import { sha256Hex } from "openclaw/plugin-sdk/node-crypto-runtime";
import { resolveChunkMode, resolveTextChunkLimit } from "openclaw/plugin-sdk/reply-runtime";
import { CHANNEL_APPROVAL_NATIVE_RUNTIME_CONTEXT_CAPABILITY } from "openclaw/plugin-sdk/approval-handler-runtime";
import { drainPendingDeliveries } from "openclaw/plugin-sdk/delivery-queue-runtime";
import { enqueueSystemEvent } from "openclaw/plugin-sdk/system-event-runtime";
import { createInboundDebouncer, resolveInboundDebounceMs } from "openclaw/plugin-sdk/channel-inbound-debounce";
import { createSubsystemLogger as createSubsystemLogger$1, getChildLogger as getChildLogger$1 } from "openclaw/plugin-sdk/logging-core";
import { createDedupeCache } from "openclaw/plugin-sdk/dedupe-runtime";
import { fanInChannelIngressLifecycles } from "openclaw/plugin-sdk/channel-ingress-runtime";
import { saveMediaStream } from "openclaw/plugin-sdk/media-store";
import { upsertChannelPairingRequest } from "openclaw/plugin-sdk/conversation-runtime";
import { readRuntimeConfig as getRuntimeConfig } from "openclaw/plugin-sdk/runtime-config-snapshot";
import { resolveChannelContextVisibilityMode } from "openclaw/plugin-sdk/context-visibility-runtime";
import { channelReadyPatch, channelStoppedPatch, createTransportActivityStatusPatch } from "openclaw/plugin-sdk/gateway-runtime";
import { hasControlCommand, isControlCommandMessage, shouldComputeCommandAuthorized } from "openclaw/plugin-sdk/command-detection";
import { ensureConfiguredBindingRouteReady, resolveConfiguredBindingRoute } from "openclaw/plugin-sdk/conversation-binding-runtime";
import { normalizeGroupActivation, parseActivationCommand } from "openclaw/plugin-sdk/group-activation";
import { formatAudioTranscriptForAgent } from "openclaw/plugin-sdk/media-understanding-runtime";
import { buildHistoryContextFromEntries, buildInboundHistoryFromEntries, createChannelHistoryWindow } from "openclaw/plugin-sdk/reply-history";
import { createInternalHookEvent, deriveInboundMessageHookContext, fireAndForgetBoundedHook, toInternalMessageReceivedContext, toPluginMessageContext, toPluginMessageReceivedEvent, triggerInternalHook } from "openclaw/plugin-sdk/hook-runtime";
import { getGlobalHookRunner } from "openclaw/plugin-sdk/plugin-runtime";
import { hasExplicitReplyTarget, isSingleUseReplyToMode, resolveBatchedReplyThreadingPolicy } from "openclaw/plugin-sdk/reply-reference";
import { loadWebMedia } from "openclaw/plugin-sdk/web-media";
import { resolveIdentityNamePrefix } from "openclaw/plugin-sdk/agent-runtime";
// extensions/whatsapp/src/inbound/baileys-cache.ts
const WHATSAPP_BAILEYS_CACHE_MAX_ENTRIES = 500;
function rememberWhatsAppBaileysCacheEntry(cache, key, value, ttlMs) {
	if (!cache) return;
	cache.delete(key);
	cache.set(key, {
		expiresAt: performance.now() + ttlMs,
		value
	});
	pruneMapToMaxSize(cache, WHATSAPP_BAILEYS_CACHE_MAX_ENTRIES);
}
function readWhatsAppBaileysCacheEntry(cache, key) {
	const entry = cache.get(key);
	if (!entry) return;
	if (entry.expiresAt <= performance.now()) {
		cache.delete(key);
		return;
	}
	cache.delete(key);
	cache.set(key, entry);
	return entry.value;
}
// extensions/whatsapp/src/auto-reply/loggers.ts
const whatsappLog = createSubsystemLogger("gateway/channels/whatsapp");
const whatsappInboundLog = whatsappLog.child("inbound");
const whatsappOutboundLog = whatsappLog.child("outbound");
const whatsappHeartbeatLog = whatsappLog.child("heartbeat");
function logWhatsAppVerbose(enabled, message) {
	if (enabled) defaultRuntime.log(message);
}
// extensions/whatsapp/src/auto-reply/monitor/group-registry-warning.ts
const groupDropWarned$1 = createDedupeCache({
	ttlMs: 0,
	maxSize: 100
});
function warnWhatsAppGroupNotRegistered(params) {
	const { cfg, accountId, conversationId } = params;
	if (groupDropWarned$1.check(JSON.stringify([
		accountId,
		conversationId,
		"group registry"
	]))) return;
	const groupsPath = resolveWhatsAppGroupsConfigPath({
		cfg,
		accountId
	});
	params.warn({
		conversationId,
		accountId,
		groupsPath
	}, `WhatsApp group ${conversationId} not in ${groupsPath} — inbound dropped. Add the group JID to ${groupsPath} (or add "*" there to admit all groups). Sender authorization still applies.`);
}
// extensions/whatsapp/src/inbound/durable-payload.ts
var WhatsAppIngressPermanentError = class extends Error {
	constructor(reason, message, options) {
		super(message, options);
		this.reason = reason;
		this.name = "WhatsAppIngressPermanentError";
	}
};
function serializeWhatsAppDurableInboundMessage(message) {
	const timestamp = message.messageTimestamp;
	let serializedMessage = message;
	if (timestamp != null && typeof timestamp === "object") try {
		const numericTimestamp = Number(timestamp);
		if (Number.isFinite(numericTimestamp)) serializedMessage = {
			...message,
			messageTimestamp: numericTimestamp
		};
	} catch {}
	return JSON.parse(JSON.stringify(serializedMessage, BufferJSON.replacer));
}
function deserializeWhatsAppDurableInboundMessage(message) {
	try {
		return JSON.parse(JSON.stringify(message), BufferJSON.reviver);
	} catch (error) {
		throw new WhatsAppIngressPermanentError("invalid-payload", "WhatsApp ingress row contains an invalid serialized message", { cause: error });
	}
}
// extensions/whatsapp/src/inbound/durable-receive.ts
const WHATSAPP_DURABLE_INBOUND_PAYLOAD_VERSION = 1;
function createWhatsAppDurableInboundMessageId(params) {
	return sha256Hex(`${params.remoteJid}\n${params.id}`);
}
function inspectWhatsAppIngressMessage(message) {
	const remoteJid = message.key?.remoteJid?.trim();
	const id = message.key?.id?.trim();
	if (!remoteJid || !id) throw new WhatsAppIngressPermanentError("missing-message-key", "WhatsApp ingress message is missing key.remoteJid or key.id");
	return {
		eventId: createWhatsAppDurableInboundMessageId({
			remoteJid,
			id
		}),
		laneKey: remoteJid
	};
}
function createWhatsAppDurableInboundQueue(accountId) {
	return getWhatsAppRuntime().state.openChannelIngressQueue({
		accountId: sha256Hex(accountId).slice(0, 24),
		stateDir: getWhatsAppRuntime().state.resolveStateDir()
	});
}
function resolveWhatsAppIngressNonRetryableFailure(error) {
	return error instanceof WhatsAppIngressPermanentError ? {
		reason: error.reason,
		message: error.message
	} : null;
}
function createWhatsAppIngressMonitor(params) {
	const refreshClaim = params.queue.refreshClaim?.bind(params.queue);
	let lastNewId;
	return createChannelIngressMonitor({
		queue: params.queue,
		onDurableAdmission: (_, { facts, isNew }) => {
			lastNewId = isNew ? facts.eventId : void 0;
		},
		inspect: (admission) => inspectWhatsAppIngressMessage(admission.message),
		payload: {
			version: WHATSAPP_DURABLE_INBOUND_PAYLOAD_VERSION,
			serialize: (admission, { receivedAt }) => ({
				...admission,
				message: serializeWhatsAppDurableInboundMessage(admission.message),
				receivedAt
			}),
			deserialize: (payload) => ({
				...payload,
				message: deserializeWhatsAppDurableInboundMessage(payload.message)
			}),
			encode: ({ body }) => body,
			decode: (payload) => ({
				version: WHATSAPP_DURABLE_INBOUND_PAYLOAD_VERSION,
				body: payload
			}),
			createClaimError: (kind) => new WhatsAppIngressPermanentError(kind === "invalid-version" ? "invalid-payload" : "event-id-mismatch", kind === "invalid-version" ? "WhatsApp ingress row has an invalid payload version" : "WhatsApp ingress row identity does not match its transport message key")
		},
		deliver: async (admission, lifecycle, claim) => {
			let restored = claim.metadata;
			if (claim.id === lastNewId) lastNewId = void 0;
			else if (isJidGroup$1(admission.message.key.remoteJid ?? "") && restored?.groupHistoryIngressIds?.at(-1) !== claim.id) restored = (params.queue.listUnsettled ? (await params.queue.listUnsettled({ laneKey: claim.laneKey })).pending : await params.queue.listPending({ limit: "all" })).find((row) => {
				const ids = row.metadata?.groupHistoryIngressIds;
				return row.laneKey === claim.laneKey && ids?.at(-1) === row.id && ids.includes(claim.id);
			})?.metadata ?? restored;
			let metadata = claim.metadata ?? {};
			let pending = Promise.resolve();
			let adopted = false;
			const settle = async (action) => {
				try {
					await pending;
				} finally {
					await action();
				}
			};
			return params.dispatch(admission, {
				...lifecycle,
				groupHistory: {
					ingressId: claim.id,
					restoredIngressIds: restored?.groupHistoryIngressIds,
					replayPollMs: Math.max(1, params.pollIntervalMs),
					read: (sessionKey) => restored?.groupHistory?.[sessionKey],
					capture: (sessionKey, snapshot, batchIds, membership) => {
						if (adopted || !refreshClaim || !batchIds && !snapshot.entries.length && !snapshot.truncated && !snapshot.replyTarget && !metadata.groupHistory?.[sessionKey]) return pending;
						const ingressIds = batchIds ?? [claim.id];
						const next = {
							...metadata,
							groupHistoryIngressIds: ingressIds
						};
						if (ingressIds.at(-1) === claim.id) next.groupHistory = {
							...metadata.groupHistory,
							[sessionKey]: structuredClone(snapshot)
						};
						metadata = next;
						pending = Promise.allSettled([pending, membership]).then(async ([, link]) => {
							if (link.status === "rejected") throw link.reason;
							if (!await refreshClaim(claim, { metadata: next })) throw new Error("WhatsApp group history lost its ingress claim");
						});
						return pending;
					},
					settled: () => pending
				},
				onAdopted: async () => {
					await pending;
					await lifecycle.onAdopted();
					adopted = true;
				},
				onAbandoned: () => settle(lifecycle.onAbandoned),
				onCancelled: () => settle(() => lifecycle.onCancelled?.()),
				onFailed: (error) => settle(() => lifecycle.onFailed?.(error)),
				onDropped: (reason) => settle(() => lifecycle.onDropped?.(reason))
			});
		},
		pollIntervalMs: params.pollIntervalMs,
		retention: {
			completedTtlMs: 6048e5,
			completedMaxEntries: 5e3,
			failedMaxEntries: 450
		},
		drain: {
			deferredLaneOccupancy: "release",
			receiveOrder: (payload) => payload?.receiveOrder ?? 0,
			omitMetadataKeysOnFailure: ["groupHistory", "groupHistoryIngressIds"],
			resolveNonRetryableFailure: resolveWhatsAppIngressNonRetryableFailure,
			deriveLaneKey: (record) => {
				try {
					return inspectWhatsAppIngressMessage(deserializeWhatsAppDurableInboundMessage(record.payload.message)).laneKey;
				} catch {
					return record.id;
				}
			},
			...params.onLog ? { onLog: params.onLog } : {}
		},
		admissionMode: "while-running",
		createStoppedError: () => /* @__PURE__ */ new Error("WhatsApp ingress monitor is stopped."),
		...params.onError ? { onError: params.onError } : {},
		...params.onActivityChange ? { onActivityChange: params.onActivityChange } : {}
	});
}
// extensions/whatsapp/src/inbound/ingress-lifecycle.ts
const ingressLifecycleKey = Symbol("whatsappIngressLifecycle");
function attachWhatsAppIngressLifecycle(message, lifecycle) {
	if (lifecycle) message[ingressLifecycleKey] = lifecycle;
	return message;
}
function resolveWhatsAppIngressLifecycle(message) {
	return message[ingressLifecycleKey];
}
// extensions/whatsapp/src/inbound/types.ts
function groupText(payload, body = payload.body) {
	return {
		body,
		structuredContext: payload.channelStructuredContext?.filter((entry) => entry.type === "contact" || entry.type === "contacts")
	};
}
// extensions/whatsapp/src/inbound/message-debounce.ts
function byReceipt(a, b) {
	return (a.receiveOrder ?? 0) - (b.receiveOrder ?? 0);
}
function createWhatsAppInboundMessageDebouncer(options) {
	const pendingKeys = /* @__PURE__ */ new Map();
	const activeFlushes = /* @__PURE__ */ new Set();
	const workWaiters = /* @__PURE__ */ new Set();
	const notifyWork = () => {
		const waiters = [...workWaiters];
		workWaiters.clear();
		for (const resolve of waiters) resolve();
	};
	const buildKey = (msg) => {
		const admission = msg.admission;
		return `${admission.accountId}:${admission.conversation.id}`;
	};
	const isHistoryOnlyEdit = (msg) => Boolean(msg.event.revision) && msg.wasMentioned === false;
	const matchesBufferedEdit = (original, edit) => !original.event.revision && Boolean(edit.event.id) && original.event.id === edit.event.id && identitiesOverlap(original.platform.sender, edit.platform.sender);
	const shouldDebounce = (msg) => Boolean(msg.event.revision) || (options.shouldDebounce?.(msg) ?? true);
	const applyBufferedEdits = async (entries) => {
		const messages = [];
		for (const entry of entries) {
			if (!entry.event.revision) {
				messages.push(entry);
				continue;
			}
			const id = entry.event.id;
			const index = messages.findIndex((msg) => matchesBufferedEdit(msg, entry));
			const original = messages[index];
			if (original && id && entry.admission.ingress.admission === "dispatch") {
				if (entry.event.revision === "revoke") {
					messages.splice(index, 1);
					cacheInboundMessageEdit(original.admission.accountId, original.platform.chatJid, id, null);
					continue;
				}
				original.payload = entry.payload;
				original.quote = entry.quote;
				if (original.admission.conversation.kind === "group") original.group = {
					...original.group,
					mentions: entry.group?.mentions,
					mentionText: isHistoryOnlyEdit(entry) ? "" : entry.payload.commandBody ?? entry.payload.body
				};
				cacheInboundMessageEdit(original.admission.accountId, original.platform.chatJid, id, {
					body: entry.payload.body,
					participant: entry.platform.senderJid
				});
			} else if (!entry.replayId && entry.admission.conversation.kind === "group") await options.onMessage(entry);
		}
		return messages;
	};
	const senderKey = (message) => [message.admission.conversation.kind === "group" ? getPrimaryIdentityId(message.platform.sender ?? null) ?? message.platform.senderJid ?? message.platform.senderE164 ?? message.platform.senderName ?? message.admission.sender.id : message.admission.conversation.id, ...getIdentityAliasIds(message.platform.sender ?? null) ?? []].join(",");
	const splitTurns = (entries) => {
		const turns = [];
		const turn = [];
		const ordered = entries.toSorted((a, b) => (a.event.timestamp ?? 0) - (b.event.timestamp ?? 0) || byReceipt(a, b));
		for (const entry of ordered) {
			if (entry.event.revision && !entry.replayId && entry.admission.conversation.kind === "group" && !turn.some((msg) => matchesBufferedEdit(msg, entry))) {
				turns.push([entry]);
				continue;
			}
			turn.push(entry);
		}
		if (turn.length) turns.push(turn);
		return turns;
	};
	const flushTurns = (flushTurn) => (entries, createFlush) => {
		for (const entry of entries) {
			if (!entry.debounceKey || entry.debounceKeyTracked !== true) continue;
			const pending = pendingKeys.get(entry.debounceKey);
			if (pending && pending.count > 1) pending.count -= 1;
			else pendingKeys.delete(entry.debounceKey);
		}
		const turns = entries.length > 1 ? splitTurns(entries) : void 0;
		let { admission, completion } = flushTurn(turns?.[0] ?? entries, createFlush);
		if (turns) for (let i = 1; i < turns.length; i++) {
			const next = admission.then(() => flushTurn(turns[i], createFlush));
			admission = next.then((flush) => flush.admission);
			completion = Promise.all([completion.catch(options.onError), next.then((flush) => flush.completion)]).then(() => {});
		}
		activeFlushes.add(completion);
		options.onPendingWorkChanged();
		notifyWork();
		const cleanup = () => {
			activeFlushes.delete(completion);
			options.onPendingWorkChanged();
		};
		completion.then(cleanup, cleanup);
		return {
			admission,
			completion
		};
	};
	const hasUnsettledReplayMembers = async (entries) => {
		const replay = entries.find((entry) => entry.replayId);
		if (!replay) return false;
		const missing = new Set(entries.flatMap((entry) => entry.turnAdoptionLifecycle?.groupHistory?.restoredIngressIds ?? []));
		for (const entry of entries) {
			const id = entry.turnAdoptionLifecycle?.groupHistory?.ingressId;
			if (id) missing.delete(id);
		}
		if (!missing.size) return false;
		return (await replay.turnAdoptionLifecycle?.readLaneBacklog?.({ includeRetryBackoff: true }))?.some((row) => missing.has(row.id)) ?? false;
	};
	const debouncer = createInboundDebouncer({
		debounceMs: options.resolveDebounceMs(),
		resolveDebounceMs: (entry, pending) => !entry.replayId && entry.event.revision && (!pending || !isHistoryOnlyEdit(entry) && !pending.some((msg) => matchesBufferedEdit(msg, entry))) ? 0 : entry.debounceMs,
		buildKey: (msg) => msg.debounceKey ?? buildKey(msg),
		shouldDebounce: (msg) => Boolean(msg.replayId) || shouldDebounce(msg),
		maxWaitMs: (entry) => entry.replayId ? entry.turnAdoptionLifecycle?.deferredHeartbeatIntervalMs : void 0,
		shouldHoldFlush: hasUnsettledReplayMembers,
		onFlush: flushTurns((deliveries, createFlush) => {
			const lifecycles = (deliveries.length > 1 ? deliveries.toSorted(byReceipt) : deliveries).map((entry) => entry.turnAdoptionLifecycle);
			const first = lifecycles[0];
			const owner = lifecycles.at(-1)?.groupHistory;
			let groupHistory = owner;
			const firstHistory = first?.groupHistory;
			if (first && firstHistory && owner && lifecycles.length > 1) {
				lifecycles[0] = {
					...first,
					onAdopted: async () => {
						await owner.settled();
						await first.onAdopted();
					}
				};
				groupHistory = {
					...owner,
					capture: (sessionKey, snapshot) => {
						const ids = lifecycles.flatMap((item) => item?.groupHistory?.ingressId ?? []);
						const membership = firstHistory.capture(sessionKey, snapshot, ids);
						return owner.capture(sessionKey, snapshot, ids, membership);
					}
				};
			}
			const { lifecycle, settle, abandon, cancel } = fanInChannelIngressLifecycles(lifecycles);
			return createFlush({
				lifecycle,
				dispatch: async (admissionLifecycle) => {
					try {
						if (admissionLifecycle.abortSignal.aborted) {
							await cancel();
							return;
						}
						if (deliveries[0]?.replayId && await hasUnsettledReplayMembers(deliveries)) {
							await abandon();
							return;
						}
						const orderedEntries = deliveries.some((entry) => entry.event.revision) && (deliveries.length > 1 || (groupHistory?.restoredIngressIds?.length ?? 0) > 1 || deliveries[0]?.admission.conversation.kind === "direct") ? await applyBufferedEdits(deliveries) : deliveries;
						const last = orderedEntries.at(-1);
						if (!last) {
							await settle();
							await Promise.all(deliveries.map((entry) => options.markRead(entry.readReceipt)));
							return;
						}
						const turnLifecycle = admissionLifecycle;
						turnLifecycle.onCancelled = lifecycle?.onCancelled;
						turnLifecycle.groupHistory = groupHistory;
						let message = last;
						if (orderedEntries.length > 1) {
							const mentioned = /* @__PURE__ */ new Set();
							for (const entry of orderedEntries) for (const jid of entry.group?.mentions?.jids ?? []) mentioned.add(jid);
							const combinedMentions = mentioned.size > 0 ? {
								...last.group?.mentions,
								jids: Array.from(mentioned)
							} : last.group?.mentions;
							const earlierContext = orderedEntries.slice(0, -1).flatMap(({ payload }) => payload.channelStructuredContext?.filter((context) => context.type === "contact" || context.type === "contacts" || context.type === "external_ad_reply") ?? []);
							message = {
								...last,
								turnAdoptionLifecycle: turnLifecycle,
								payload: {
									...last.payload,
									channelStructuredContext: earlierContext.length ? [...earlierContext, ...last.payload.channelStructuredContext ?? []] : last.payload.channelStructuredContext,
									body: orderedEntries.map((entry) => entry.payload.body).filter(Boolean).join("\n"),
									commandBody: orderedEntries.map((entry) => entry.payload.commandBody ?? entry.payload.body).filter(Boolean).join("\n")
								},
								group: last.admission.conversation.kind === "group" ? {
									...last.group,
									mentions: combinedMentions,
									mentionText: orderedEntries.map((entry) => entry.group?.mentionText ?? entry.payload.commandBody ?? entry.payload.body).filter(Boolean).join("\n"),
									batchedMessages: orderedEntries.map(({ event, payload }) => {
										const { body, structuredContext } = groupText(payload);
										return {
											id: event.id,
											timestamp: event.timestamp,
											body,
											structuredContext
										};
									})
								} : last.group,
								event: {
									...last.event,
									isBatched: true
								}
							};
						}
						await options.onMessage(attachWhatsAppIngressLifecycle(message, turnLifecycle));
						await settle();
						await Promise.all(deliveries.map((entry) => options.markRead(entry.readReceipt)));
					} catch (error) {
						await abandon();
						throw error;
					}
				}
			});
		}),
		onError: options.onError
	});
	const enqueue = async (input) => {
		const history = input.turnAdoptionLifecycle?.groupHistory;
		const ids = history?.restoredIngressIds;
		const key = buildKey(input);
		let pending = pendingKeys.get(key);
		const replayId = ids?.at(-1) ?? (history && pending?.members?.has(history.ingressId) ? pending.replayId : void 0);
		const message = {
			...input,
			debounceKey: key,
			replayId,
			debounceMs: replayId ? history?.replayPollMs ?? 0 : options.resolveDebounceMs()
		};
		if (pending && (pending.replayId !== replayId || !replayId && !message.event.revision && pending.senderKey !== senderKey(message))) {
			await debouncer.flushKey(key);
			pending = pendingKeys.get(key);
		}
		if (message.debounceMs > 0 && debouncer.shouldBuffer(message)) {
			message.debounceKeyTracked = true;
			const batch = pending ?? {
				count: 0,
				senderKey: senderKey(message),
				replayId
			};
			batch.count++;
			if (ids) batch.members ??= new Set(ids);
			pendingKeys.set(key, batch);
			options.onPendingWorkChanged();
			notifyWork();
		}
		await debouncer.enqueue(message);
		const batch = replayId && pendingKeys.get(key);
		if (batch && batch.count === batch.members?.size) await debouncer.flushKey(key);
	};
	const hasPendingWork = () => pendingKeys.size > 0 || activeFlushes.size > 0;
	const pendingWorkCount = () => pendingKeys.size + activeFlushes.size;
	const waitForWorkOrIdle = (handlers, handlersIdle) => {
		if (hasPendingWork() || handlersIdle) return Promise.resolve();
		return new Promise((resolve) => {
			const finish = () => {
				workWaiters.delete(finish);
				resolve();
			};
			workWaiters.add(finish);
			Promise.allSettled(handlers).then(finish);
		});
	};
	const drain = async () => {
		while (hasPendingWork()) {
			const keys = Array.from(pendingKeys.keys());
			if (keys.length > 0) await Promise.all(keys.map((key) => debouncer.flushKey(key)));
			await debouncer.drain();
			await Promise.resolve();
		}
	};
	return {
		enqueue,
		drain,
		hasPendingWork,
		pendingWorkCount,
		waitForWorkOrIdle
	};
}
// extensions/whatsapp/src/inbound/media.ts
const NON_MEDIA_URL_HOSTS = /* @__PURE__ */ new Set(["a.whatsapp.net", "web.whatsapp.net"]);
const INBOUND_MEDIA_DOWNLOAD_TIMEOUT_MS = 24e4;
async function downloadInboundMedia(msg, sock, maxBytes = 52428800, normalizedMessage) {
	const message = normalizedMessage ?? normalizeMessageContent$1(msg.message);
	if (!message) return;
	const mimetype = resolveInboundMediaMimetype(message);
	const fileName = message.documentMessage?.fileName ?? void 0;
	const media = message.imageMessage ?? message.videoMessage ?? message.ptvMessage ?? message.documentMessage ?? message.audioMessage ?? message.stickerMessage;
	if (!media) return;
	const urlHost = media.url ? URL.parse(media.url)?.hostname : void 0;
	const timeoutError = /* @__PURE__ */ new Error(`WhatsApp media download did not finish within ${INBOUND_MEDIA_DOWNLOAD_TIMEOUT_MS}ms`);
	timeoutError.name = "TimeoutError";
	let stream;
	let expired = false;
	return await raceWithTimeout(async () => {
		stream = await downloadMediaMessage(msg, "stream", urlHost && NON_MEDIA_URL_HOSTS.has(urlHost) ? { host: sock.getMediaHost() } : {}, {
			reuploadRequest: sock.updateMediaMessage,
			logger: sock.logger
		});
		if (expired) {
			stream.destroy();
			throw timeoutError;
		}
		return {
			saved: await saveMediaStream(stream, mimetype, "inbound", maxBytes, fileName),
			mimetype,
			fileName
		};
	}, INBOUND_MEDIA_DOWNLOAD_TIMEOUT_MS, () => {
		expired = true;
		stream?.destroy();
		throw timeoutError;
	});
}
async function downloadQuotedInboundMedia(msg, sock, maxBytes = 52428800) {
	const message = normalizeMessageContent$1(msg.message);
	const contextInfo = extractContextInfo(message);
	if (!contextInfo?.quotedMessage) return;
	const quotedMessage = contextInfo.quotedMessage;
	const self = sock.user;
	const quotedFromMe = identitiesOverlap({ jid: contextInfo.participant }, {
		jid: self?.id,
		lid: self?.lid,
		e164: self?.phoneNumber
	});
	return downloadInboundMedia({
		key: {
			id: contextInfo?.stanzaId || void 0,
			remoteJid: contextInfo.remoteJid ?? msg.key?.remoteJid ?? void 0,
			participant: contextInfo?.participant ?? void 0,
			fromMe: quotedFromMe
		},
		message: quotedMessage,
		messageTimestamp: msg.messageTimestamp
	}, sock, maxBytes);
}
// extensions/whatsapp/src/inbound/message-enrichment.ts
const inboundMediaLogger = createSubsystemLogger$1("gateway/channels/whatsapp").child("inbound");
function logMediaMaterializationFailure(params) {
	const errorName = params.error instanceof Error ? params.error.name : void 0;
	const errorClass = errorName && [
		"AbortError",
		"TimeoutError",
		"TypeError",
		"RangeError",
		"SyntaxError"
	].includes(errorName) ? errorName : "Error";
	const statusCode = getStatusCode(params.error);
	const failureDetails = [
		`stage=${params.failureStage}`,
		`class=${errorClass}`,
		...params.mediaKind ? [`kind=${params.mediaKind}`] : [],
		...typeof statusCode === "number" ? [`status=${statusCode}`] : []
	].join(" ");
	inboundMediaLogger.warn("WhatsApp inbound media materialization failed", {
		channel: "whatsapp",
		messageId: params.messageId ?? void 0,
		mediaKind: params.mediaKind,
		mimeType: params.mimeType,
		failureStage: params.failureStage,
		errorClass,
		...typeof statusCode === "number" ? { statusCode } : {},
		consoleMessage: `WhatsApp inbound media materialization failed (${failureDetails})`
	});
}
async function enrichWhatsAppInboundMessage(params) {
	const { msg, sock, authDir } = params;
	const messageProjection = projectWhatsAppInboundMessage(msg.message ?? void 0);
	const location = extractLocationData(messageProjection);
	const locationText = location ? formatLocationText(location) : void 0;
	const contactContext = extractContactContext(messageProjection);
	const externalAdReplyContext = extractExternalAdReplyContext(messageProjection);
	let mediaKind = extractMediaKind(messageProjection);
	let body = extractText(messageProjection);
	if (locationText) body = [body, locationText].filter(Boolean).join("\n").trim();
	if (!body && !mediaKind && !params.revoke) return null;
	body = body ?? "";
	const commandBody = body;
	const replyContext = describeReplyContext(messageProjection, { authDir });
	let mediaPath;
	let mediaType = mediaKind ? resolveInboundMediaMimetype(msg.message) : void 0;
	const nativeMedia = mediaKind ? {
		contentType: mediaType,
		kind: mediaKind
	} : void 0;
	let mediaFileName;
	let savedContentType;
	const maxBytes = resolveWhatsAppMediaMaxBytes(params);
	const saveInboundMedia = (inboundMedia) => {
		if (!inboundMedia) return;
		mediaPath = inboundMedia.saved.path;
		mediaType = inboundMedia.mimetype;
		mediaFileName = inboundMedia.fileName;
		savedContentType = inboundMedia.saved.contentType;
	};
	try {
		saveInboundMedia(await downloadInboundMedia(msg, sock, maxBytes, messageProjection[0]));
	} catch (error) {
		logMediaMaterializationFailure({
			messageId: msg.key?.id,
			mediaKind,
			mimeType: mediaType,
			failureStage: "direct",
			error
		});
		body = formatInboundMediaUnavailableText({
			body,
			notice: "[whatsapp attachment unavailable]"
		});
	}
	if (!mediaPath && !mediaKind && replyContext?.media) try {
		saveInboundMedia(await downloadQuotedInboundMedia(msg, sock, maxBytes));
		mediaKind = replyContext.media.kind ?? void 0;
		mediaType = mediaType ?? replyContext.media.contentType ?? void 0;
	} catch (error) {
		logMediaMaterializationFailure({
			messageId: msg.key?.id,
			mediaKind: replyContext.media.kind ?? void 0,
			mimeType: replyContext.media.contentType ?? void 0,
			failureStage: "quoted",
			error
		});
		body = formatInboundMediaUnavailableText({
			body,
			notice: "[whatsapp quoted attachment unavailable]"
		});
	}
	if (mediaKind === "document" && savedContentType?.startsWith("image/")) mediaKind = "image";
	return {
		body,
		commandBody,
		location: location ?? void 0,
		contactContext,
		externalAdReplyContext,
		replyContext,
		mediaPath,
		mediaType,
		mediaFileName,
		mediaKind,
		nativeMedia,
		mentionedJids: extractMentionedJids(messageProjection)
	};
}
// extensions/whatsapp/src/inbound/admission.ts
const ingressResolverByAdmission = /* @__PURE__ */ new WeakMap();
function buildWhatsAppInboundAdmission(params) {
	const { accountId, name, enabled, sendReadReceipts, selfChatMode, replyToMode } = params.policy.account;
	const admission = {
		channelIngress: params.channelIngress,
		accountId: params.policy.account.accountId,
		isSelfChat: params.policy.isSelfChat,
		account: {
			accountId,
			name,
			enabled,
			sendReadReceipts,
			selfChatMode,
			replyToMode
		},
		conversation: {
			kind: params.isGroup ? "group" : "direct",
			id: params.conversationId,
			groupSessionId: resolveWhatsAppGroupConversationId(params.conversationId)
		},
		sender: {
			id: params.senderId,
			isSamePhone: params.policy.isSamePhone(params.senderId)
		},
		ingress: {
			admission: params.access.ingress.admission,
			decision: params.access.ingress.decision,
			decisiveGateId: params.access.ingress.decisiveGateId,
			reasonCode: params.access.ingress.reasonCode
		},
		senderAccess: {
			allowed: params.access.senderAccess.allowed,
			decision: params.access.senderAccess.decision,
			reasonCode: params.access.senderAccess.reasonCode,
			providerMissingFallbackApplied: params.access.senderAccess.providerMissingFallbackApplied
		},
		commandAccess: {
			requested: params.access.commandAccess.requested,
			authorized: params.access.commandAccess.authorized,
			shouldBlockControlCommand: params.access.commandAccess.shouldBlockControlCommand,
			reasonCode: params.access.commandAccess.reasonCode
		},
		activationAccess: {
			ran: params.access.activationAccess.ran,
			allowed: params.access.activationAccess.allowed,
			shouldSkip: params.access.activationAccess.shouldSkip,
			reasonCode: params.access.activationAccess.reasonCode
		}
	};
	if (params.resolveChannelIngress) ingressResolverByAdmission.set(admission, params.resolveChannelIngress);
	return admission;
}
async function resolveWhatsAppAdmissionChannelIngress(admission, contextBinding) {
	return await ingressResolverByAdmission.get(admission)?.(contextBinding);
}
// extensions/whatsapp/src/inbound/dedupe.ts
const recentOutboundMessages = createDedupeCache({
	ttlMs: 12e5,
	maxSize: 5e3
});
function buildMessageKey(params) {
	const accountId = params.accountId.trim();
	const rawRemoteJid = params.remoteJid.trim();
	const hostedPhone = isHostedPnUser(rawRemoteJid);
	let remoteJid;
	if (hostedPhone || isHostedLidUser(rawRemoteJid)) {
		const decodedJid = jidDecode(rawRemoteJid);
		if (!decodedJid) return null;
		remoteJid = jidEncode(decodedJid.user, hostedPhone ? "s.whatsapp.net" : "lid");
	} else remoteJid = jidNormalizedUser(rawRemoteJid);
	const messageId = params.messageId.trim();
	if (!accountId || !remoteJid || !messageId || messageId === "unknown") return null;
	return `${accountId}:${remoteJid}:${messageId}`;
}
function resetWebInboundDedupe() {
	recentOutboundMessages.clear();
}
function rememberRecentOutboundMessage(params) {
	const key = buildMessageKey(params);
	if (!key) return;
	recentOutboundMessages.check(key);
}
function isRecentOutboundMessage(params) {
	const key = buildMessageKey(params);
	if (!key) return false;
	if (recentOutboundMessages.peek(key)) return true;
	if (!params.alternateRemoteJid || isJidGroup(params.remoteJid)) return false;
	const alternateKey = buildMessageKey({
		...params,
		remoteJid: params.alternateRemoteJid
	});
	return alternateKey !== null && recentOutboundMessages.peek(alternateKey);
}
// extensions/whatsapp/src/inbound/message-normalization.ts
const PAIRING_REPLY_HISTORY_GRACE_MS = 3e4;
function createWhatsAppInboundMessageNormalizer(options) {
	const { socketSession, groupMetadata } = options;
	const lidLookups = createDedupeCache({
		ttlMs: DEFAULT_WHATSAPP_SOCKET_TIMING.defaultQueryTimeoutMs,
		maxSize: 1
	});
	const resolveAllowedLid = async (jid) => {
		const account = resolveWhatsAppAccount({
			cfg: options.loadConfig?.() ?? options.cfg,
			accountId: options.accountId
		});
		const allowFrom = normalizeStringEntries(account.allowFrom ?? []);
		if (account.dmPolicy === "disabled" || account.dmPolicy === "open" || allowFrom.includes("*")) return null;
		const phones = allowFrom.flatMap((entry) => {
			const phone = resolveWhatsAppPhoneTarget(entry);
			return phone ? [toWhatsappJid(phone)] : [];
		});
		const key = phones.join(",");
		const mapping = socketSession.getCurrentSock()?.signalRepository.lidMapping;
		if (!mapping || !key || lidLookups.peek(key)) return null;
		lidLookups.check(key);
		try {
			await mapping.getLIDsForPNs(phones);
		} catch (error) {
			lidLookups.delete(key);
			throw error;
		}
		return await socketSession.resolveInboundJid(jid);
	};
	const denialLogs = createDedupeCache({
		ttlMs: 6e4,
		maxSize: 32
	});
	const logAccessDenial = (reasonCode) => {
		if (denialLogs.peek(reasonCode)) return;
		denialLogs.check(reasonCode);
		whatsappInboundLog.info(`Inbound message blocked (reason=${reasonCode})`);
	};
	const shouldSkipRecentOutboundEcho = (msg) => {
		const id = msg.key?.id ?? void 0;
		const remoteJid = msg.key?.remoteJid;
		if (!msg.key?.fromMe || !id || !remoteJid || !isRecentOutboundMessage({
			accountId: options.accountId,
			remoteJid,
			alternateRemoteJid: msg.key?.remoteJidAlt,
			messageId: id
		})) return false;
		return true;
	};
	const normalize = async (msg, phase = "prepare") => {
		const id = msg.key?.id ?? void 0;
		const remoteJid = msg.key?.remoteJid;
		if (!remoteJid || remoteJid.endsWith("@status") || remoteJid.endsWith("@broadcast")) return null;
		const group = isJidGroup$1(remoteJid) === true;
		if (shouldSkipRecentOutboundEcho(msg)) return null;
		let revision;
		if (!hasInboundUserContent(msg.message ?? void 0)) {
			const protocol = normalizeMessageContent(msg.message ?? void 0)?.protocolMessage;
			if (!protocol?.key?.id) return null;
			const type = proto.Message.ProtocolMessage.fromObject({ type: protocol.type }).type;
			if (type === proto.Message.ProtocolMessage.Type.REVOKE) revision = {
				id: protocol.key.id,
				message: null
			};
			else if (type === proto.Message.ProtocolMessage.Type.MESSAGE_EDIT && protocol.editedMessage && hasInboundUserContent(protocol.editedMessage)) revision = {
				id: protocol.key.id,
				message: protocol.editedMessage
			};
			else return null;
		}
		const participantJid = msg.key?.participant ?? void 0;
		let from = group ? remoteJid : await socketSession.resolveInboundJid(remoteJid) ?? await socketSession.resolveInboundJid(msg.key?.remoteJidAlt);
		if (!from && isLidJid(remoteJid)) {
			if (phase === "delivery" && !msg.key?.fromMe) from = await resolveAllowedLid(remoteJid);
			if (!from) throw new Error("WhatsApp inbound LID identity unavailable");
		}
		if (!from) return null;
		const senderE164 = group ? participantJid ? await socketSession.resolveInboundJid(participantJid) : null : from;
		const alternateJids = (group ? [msg.key?.participantAlt] : [remoteJid, msg.key?.remoteJidAlt]).filter((jid) => Boolean(jid));
		const sender = resolveComparableIdentity({
			jid: participantJid,
			e164: senderE164,
			alternateJids
		}, void 0, false);
		let groupSubject;
		let groupParticipants;
		if (group) {
			const meta = await groupMetadata.get(remoteJid);
			groupSubject = meta.subject;
			groupParticipants = meta.participants;
		}
		const messageTimestampSeconds = options.parseTimestampSeconds(msg.messageTimestamp);
		const messageTimestampMs = messageTimestampSeconds !== void 0 ? messageTimestampSeconds * 1e3 : void 0;
		const cfg = options.loadConfig?.() ?? options.cfg;
		const selfE164 = socketSession.self.e164 ?? null;
		const isFromMe = Boolean(msg.key?.fromMe);
		const connectedAtMs = socketSession.connectedAtMs;
		const policy = resolveWhatsAppInboundPolicy({
			cfg,
			accountId: options.accountId,
			selfE164
		});
		const suppressPairingReply = messageTimestampMs !== void 0 && messageTimestampMs < connectedAtMs - PAIRING_REPLY_HISTORY_GRACE_MS;
		warnMissingProviderGroupPolicyFallbackOnce({
			providerMissingFallbackApplied: policy.providerMissingFallbackApplied,
			providerKey: "whatsapp",
			accountId: policy.account.accountId,
			log: (message) => logWhatsAppVerbose(options.verbose, message)
		});
		const conversationId = group ? remoteJid : from;
		const accessSenderId = group ? sender.e164 ?? sender.lid : from;
		const admissionSenderId = group ? senderE164 ?? participantJid ?? from : from;
		const resolveChannelIngress = async (contextBinding) => {
			const admissionCfg = contextBinding ? options.loadConfig?.() ?? options.cfg : cfg;
			const admissionPolicy = contextBinding ? resolveWhatsAppInboundPolicy({
				cfg: admissionCfg,
				accountId: options.accountId,
				selfE164
			}) : policy;
			return await resolveWhatsAppIngressAccess({
				cfg: admissionCfg,
				policy: admissionPolicy,
				isGroup: group,
				conversationId,
				senderId: accessSenderId,
				contextBinding
			});
		};
		if (!group && isFromMe && (policy.account.selfChatMode === false || !policy.isSamePhone(from))) {
			logWhatsAppVerbose(options.verbose, "Skipping outbound DM (fromMe); no pairing reply needed.");
			return null;
		}
		const ingressAccess = await resolveChannelIngress();
		const { senderAccess } = ingressAccess;
		if (group && senderAccess.decision !== "allow") {
			logAccessDenial(senderAccess.reasonCode);
			return null;
		}
		if (!group) {
			if (senderAccess.decision === "block" && senderAccess.reasonCode === "dm_policy_disabled") {
				logAccessDenial(senderAccess.reasonCode);
				return null;
			}
			if (senderAccess.decision === "pairing" && !policy.isSamePhone(from)) {
				if (revision) return null;
				const candidate = from;
				if (suppressPairingReply) logWhatsAppVerbose(options.verbose, `Skipping pairing reply for historical DM from ${candidate}.`);
				else await createChannelPairingChallengeIssuer({
					channel: "whatsapp",
					accountId: policy.account.accountId,
					upsertPairingRequest: async ({ id: pairingId, meta }) => await upsertChannelPairingRequest({
						channel: "whatsapp",
						id: pairingId,
						accountId: policy.account.accountId,
						meta
					})
				})({
					senderId: candidate,
					senderIdLine: `Your WhatsApp phone number: ${candidate}`,
					meta: { name: (msg.pushName ?? "").trim() || void 0 },
					onCreated: () => {
						logWhatsAppVerbose(options.verbose, `whatsapp pairing request sender=${candidate} name=${msg.pushName ?? "unknown"}`);
					},
					sendPairingReply: async (text) => {
						await socketSession.sendTrackedMessage(remoteJid, { text });
					},
					onReplyError: (err) => {
						logWhatsAppVerbose(options.verbose, `whatsapp pairing reply failed for ${candidate}: ${String(err)}`);
					}
				});
				return null;
			}
			if (senderAccess.decision !== "allow") {
				logAccessDenial(senderAccess.reasonCode);
				return null;
			}
		}
		const access = {
			isSelfChat: policy.isSelfChat,
			admission: buildWhatsAppInboundAdmission({
				policy,
				access: ingressAccess,
				channelIngress: ingressAccess,
				resolveChannelIngress,
				isGroup: group,
				conversationId,
				senderId: admissionSenderId
			})
		};
		return {
			revision,
			id,
			remoteJid,
			group,
			participantJid,
			sender,
			from,
			senderE164,
			groupSubject,
			groupParticipants,
			messageTimestampMs,
			access
		};
	};
	return {
		normalize,
		shouldSkipRecentOutboundEcho
	};
}
// extensions/whatsapp/src/inbound/message-delivery.ts
const INBOUND_CLOSE_DRAIN_TIMEOUT_MS = 5e3;
const WHATSAPP_INGRESS_DRAIN_INTERVAL_MS = 1e3;
const WHATSAPP_APPEND_REPLY_MAX_AGE_MS = 12e5;
function parseWhatsAppTimestampSeconds(value) {
	if (value == null) return;
	if (typeof value === "string") return parseStrictFiniteNumber(value);
	const parsed = Number(value);
	return Number.isFinite(parsed) ? parsed : void 0;
}
function recordAcceptedInboundActivity(accountId) {
	recordChannelActivity({
		channel: "whatsapp",
		accountId,
		direction: "inbound"
	});
}
function createWhatsAppMessageDeliveryCoordinator(options) {
	const inboundLogger = getChildLogger$1({ module: "web-inbound" });
	const inboundConsoleLog = createSubsystemLogger("gateway/channels/whatsapp").child("inbound");
	const sock = options.sock;
	const socketSession = options.socketSession;
	const groupMetadata = options.groupMetadata;
	const { connectedAtMs, self, getCurrentSock, resolveInboundJid, resolveReactionTargetJids, rememberBaileysMessage, assertCanSendToJid, sendTrackedMessage, socketOperations } = socketSession;
	const rememberOwnBaileysMessage = (msg) => {
		if (msg.key?.fromMe) rememberBaileysMessage(msg.key.remoteJid, msg.key.id, msg.message);
	};
	const durableInboundQueue = options.durableInboundQueue ?? createWhatsAppDurableInboundQueue(options.accountId);
	const pendingMessageHandlers = /* @__PURE__ */ new Set();
	let durableIngressActive = false;
	let nextReceiveOrder = 0;
	const publishPendingWorkState = (at = Date.now()) => {
		options.onPendingWorkChanged?.(pendingMessageHandlers.size + messageDebouncer.pendingWorkCount() + (durableIngressActive ? 1 : 0), at);
	};
	const messageNormalizer = createWhatsAppInboundMessageNormalizer({
		cfg: options.cfg,
		loadConfig: options.loadConfig,
		accountId: options.accountId,
		verbose: options.verbose,
		socketSession,
		groupMetadata,
		parseTimestampSeconds: parseWhatsAppTimestampSeconds
	});
	const normalizeInboundMessage = messageNormalizer.normalize;
	const shouldSkipRecentOutboundEcho = messageNormalizer.shouldSkipRecentOutboundEcho;
	const buildReadReceiptTarget = (inbound) => inbound.id ? {
		remoteJid: inbound.remoteJid,
		id: inbound.id,
		...inbound.participantJid ? { participant: inbound.participantJid } : {}
	} : void 0;
	const maybeMarkInboundAsRead = async (target) => {
		if (!target || options.sendReadReceipts === false) return;
		const { id, remoteJid, participant } = target;
		try {
			await socketSession.markRead(target);
			const suffix = participant ? ` (participant ${participant})` : "";
			logWhatsAppVerbose(options.verbose, `Marked message ${id} as read for ${remoteJid}${suffix}`);
		} catch (err) {
			logWhatsAppVerbose(options.verbose, `Failed to mark message ${id} read: ${String(err)}`);
		}
	};
	const maybeMarkNonSelfChatReadReceipt = async (inbound, target) => {
		if (inbound.access.isSelfChat) {
			if (target?.id) logWhatsAppVerbose(options.verbose, `Self-chat mode: skipping read receipt for ${target.id}`);
			return;
		}
		await maybeMarkInboundAsRead(target);
	};
	const messageDebouncer = createWhatsAppInboundMessageDebouncer({
		resolveDebounceMs: () => resolveInboundDebounceMs({
			cfg: options.loadConfig?.() ?? options.cfg,
			channel: "whatsapp",
			overrideMs: options.debounceMs
		}),
		onMessage: async (msg) => {
			if (msg.event.revision !== "revoke" || options.receiveGroupRevokes) await options.onMessage(msg);
		},
		shouldDebounce: options.shouldDebounce,
		markRead: maybeMarkInboundAsRead,
		onPendingWorkChanged: publishPendingWorkState,
		onError: (error) => {
			inboundLogger.error({ error: String(error) }, "failed handling inbound web message");
			inboundConsoleLog.error(`Failed handling inbound web message: ${String(error)}`);
		}
	});
	const appendReplyMaxAgeMs = socketSession.hasSyncedHistory ? options.appendReplyMaxAgeMs ?? 12e5 : void 0;
	const shouldSkipStaleAppend = (msg, upsertType) => {
		if (upsertType !== "append") return false;
		const APPEND_RECENT_GRACE_MS = 6e4;
		const msgTsSeconds = parseWhatsAppTimestampSeconds(msg.messageTimestamp);
		return (msgTsSeconds !== void 0 ? msgTsSeconds * 1e3 : 0) < (appendReplyMaxAgeMs !== void 0 ? Date.now() - appendReplyMaxAgeMs : connectedAtMs - APPEND_RECENT_GRACE_MS);
	};
	const preparedInboundByDurableId = /* @__PURE__ */ new Map();
	const resolveApprovalReaction = (msg) => maybeResolveWhatsAppApprovalReaction({
		cfg: options.loadConfig?.() ?? options.cfg,
		accountId: options.accountId,
		msg,
		selfJid: self.jid,
		selfLid: self.lid,
		resolveInboundJid,
		resolveReactionTargetJids,
		logVerboseMessage: (message) => logWhatsAppVerbose(options.verbose, message)
	});
	const isExcludedByGroupRegistry = (inbound) => {
		const cfg = options.loadConfig?.() ?? options.cfg;
		const policy = resolveWhatsAppInboundPolicy({
			cfg,
			accountId: options.accountId,
			selfE164: self.e164 ?? null
		});
		const conversationId = inbound.access.admission.conversation.id;
		const groupPolicy = policy.resolveConversationGroupPolicy(conversationId);
		if (!groupPolicy.allowlistEnabled || groupPolicy.allowed) return false;
		warnWhatsAppGroupNotRegistered({
			cfg,
			accountId: policy.account.accountId,
			conversationId,
			warn: inboundLogger.warn.bind(inboundLogger)
		});
		logWhatsAppVerbose(options.verbose, `Skipping media download for message from unregistered WhatsApp group ${inbound.remoteJid}.`);
		return true;
	};
	const processDurableInboundMessage = async (admission, lifecycle) => {
		const { message: msg, ...context } = admission;
		rememberOwnBaileysMessage(msg);
		const remoteJid = msg.key?.remoteJid;
		const id = msg.key?.id;
		const durableId = remoteJid && id ? createWhatsAppDurableInboundMessageId({
			remoteJid,
			id
		}) : void 0;
		const preparation = durableId ? preparedInboundByDurableId.get(durableId) : void 0;
		if (durableId) preparedInboundByDurableId.delete(durableId);
		if (context.skipRecentOutboundEcho === true) return "completed";
		if (await resolveApprovalReaction(msg)) return "completed";
		const prepared = await preparation;
		if (prepared === null) return "completed";
		const inbound = prepared ?? await normalizeInboundMessage(msg, context.skipStaleAppend ? "prepare" : "delivery");
		if (!inbound) return "completed";
		const readReceipt = buildReadReceiptTarget(inbound);
		const deliveryReadReceipt = inbound.access.isSelfChat ? void 0 : readReceipt;
		if (context.skipStaleAppend === true) {
			await maybeMarkNonSelfChatReadReceipt(inbound, readReceipt);
			return "completed";
		}
		if (inbound.group && isExcludedByGroupRegistry(inbound)) {
			await maybeMarkNonSelfChatReadReceipt(inbound, deliveryReadReceipt);
			return "completed";
		}
		const enriched = await enrichWhatsAppInboundMessage({
			msg: inbound.revision ? {
				...msg,
				message: inbound.revision.message
			} : msg,
			sock,
			revoke: inbound.revision?.message === null,
			mediaMaxMb: options.mediaMaxMb,
			authDir: options.authDir
		});
		if (!enriched) {
			await maybeMarkNonSelfChatReadReceipt(inbound, deliveryReadReceipt);
			return "completed";
		}
		recordAcceptedInboundActivity(options.accountId);
		const chatJid = inbound.remoteJid;
		const sendComposing = async () => {
			const currentSock = getCurrentSock();
			if (!currentSock) return;
			try {
				await assertCanSendToJid(chatJid, currentSock);
				await socketOperations.sendPresenceUpdate("composing", chatJid);
			} catch (err) {
				logWhatsAppVerbose(options.verbose, `Presence update failed: ${String(err)}`);
			}
		};
		const reply = async (text, optionsResult) => {
			const resolved = await groupMetadata.resolveOutboundMentions(chatJid, text);
			const result = await sendTrackedMessage(chatJid, addWhatsAppOutboundMentionsToContent({ text: resolved.text }, resolved.mentionedJids), optionsResult);
			return normalizeWhatsAppSendResult(result, "text");
		};
		const sendMedia = async (payload, optionsValue) => {
			const previewPayload = await addWhatsAppImagePreviewFields(payload);
			const result = await sendTrackedMessage(chatJid, await groupMetadata.applyOutboundMentions(chatJid, previewPayload), optionsValue);
			return normalizeWhatsAppSendResult(result, "media");
		};
		const timestamp = inbound.messageTimestampMs;
		const mentionedJids = enriched.mentionedJids;
		const senderName = msg.pushName ?? void 0;
		inboundLogger.info({
			from: inbound.from,
			to: self.e164 ?? "me",
			messageId: inbound.id,
			textLength: enriched.body.length,
			mediaType: enriched.mediaType,
			timestamp
		}, "inbound message");
		const media = enriched.mediaPath || enriched.mediaType || enriched.mediaFileName || enriched.mediaKind ? {
			path: enriched.mediaPath,
			type: enriched.mediaType,
			fileName: enriched.mediaFileName,
			kind: enriched.mediaKind
		} : void 0;
		const groupMentions = mentionedJids ? { jids: mentionedJids } : void 0;
		const group = inbound.group && (inbound.groupSubject || inbound.groupParticipants?.length || groupMentions) ? {
			subject: inbound.groupSubject,
			participants: inbound.groupParticipants,
			mentions: groupMentions
		} : void 0;
		const channelStructuredContext = [
			[
				"WhatsApp media",
				"media",
				enriched.nativeMedia
			],
			[
				"WhatsApp contact",
				enriched.contactContext?.kind,
				enriched.contactContext
			],
			[
				"WhatsApp external ad reply",
				"external_ad_reply",
				enriched.externalAdReplyContext
			]
		].flatMap(([label, type, payload]) => payload ? [{
			label,
			source: "whatsapp",
			type,
			payload
		}] : []);
		const revision = inbound.revision ? inbound.revision.message === null ? "revoke" : "edit" : void 0;
		const inboundMessage = {
			admission: inbound.access.admission,
			event: {
				id: inbound.revision?.id ?? inbound.id,
				revision,
				...revision === "edit" ? { isEdit: true } : {},
				timestamp
			},
			payload: {
				body: enriched.body,
				commandBody: enriched.commandBody,
				location: enriched.location ?? void 0,
				channelStructuredContext: channelStructuredContext.length > 0 ? channelStructuredContext : void 0,
				media
			},
			platform: {
				chatJid: inbound.remoteJid,
				recipientJid: self.e164 ?? "me",
				pushName: senderName,
				sender: resolveComparableIdentity({
					...inbound.sender,
					name: senderName
				}),
				senderJid: inbound.participantJid,
				senderE164: inbound.senderE164 ?? void 0,
				senderName,
				self,
				selfJid: self.jid ?? void 0,
				selfLid: self.lid ?? void 0,
				selfE164: self.e164 ?? void 0,
				fromMe: Boolean(msg.key?.fromMe),
				sendComposing,
				reply,
				sendMedia
			},
			quote: enriched.replyContext ? {
				context: enriched.replyContext,
				id: enriched.replyContext.id,
				body: enriched.replyContext.body,
				media: enriched.replyContext.media,
				sender: {
					displayName: enriched.replyContext.sender?.label ?? void 0,
					jid: enriched.replyContext.sender?.jid ?? void 0,
					e164: enriched.replyContext.sender?.e164 ?? void 0
				}
			} : void 0,
			group,
			turnAdoptionLifecycle: lifecycle,
			readReceipt: deliveryReadReceipt,
			receiveOrder: context.receiveOrder ?? context.receivedAt
		};
		if (inbound.revision) inboundMessage.wasMentioned = mentionedJids?.some((jid) => identitiesOverlap({ jid }, self, options.authDir)) ?? false;
		else if (inbound.id) {
			const messageAdmission = inboundMessage.admission;
			cacheInboundMessageMeta(messageAdmission.accountId, inboundMessage.platform.chatJid, inbound.id, {
				participant: inboundMessage.platform.senderJid,
				participantE164: messageAdmission.conversation.kind === "direct" ? inboundMessage.platform.senderE164 : void 0,
				body: inboundMessage.payload.body,
				media: enriched.nativeMedia,
				fromMe: inboundMessage.platform.fromMe
			});
		}
		await messageDebouncer.enqueue(inboundMessage);
		return "deferred";
	};
	const durableInboundMonitor = createWhatsAppIngressMonitor({
		queue: durableInboundQueue,
		dispatch: async (admission, lifecycle) => ({ kind: await processDurableInboundMessage(admission, lifecycle) }),
		pollIntervalMs: WHATSAPP_INGRESS_DRAIN_INTERVAL_MS,
		onLog: (message) => inboundLogger.warn({ message }, "whatsapp ingress drain"),
		onError: (error) => inboundLogger.error({ error: formatError(error) }, "whatsapp durable inbound drain failed"),
		onActivityChange: (active) => {
			durableIngressActive = active;
			publishPendingWorkState();
		}
	});
	const handleMessagesUpsert = async (upsert) => {
		if (upsert.type !== "notify" && upsert.type !== "append") return;
		for (const msg of upsert.messages ?? []) {
			if (!msg.message && msg.messageStubType === WAMessageStubType.CIPHERTEXT) continue;
			rememberOwnBaileysMessage(msg);
			const receiveOrder = nextReceiveOrder++;
			const skipRecentOutboundEcho = shouldSkipRecentOutboundEcho(msg);
			let approvalReactionResolved = false;
			try {
				approvalReactionResolved = !skipRecentOutboundEcho && await resolveApprovalReaction(msg);
			} catch (error) {
				inboundLogger.warn({ error: formatError(error) }, "whatsapp approval reaction resolution failed; admitting reaction for durable replay");
			}
			if (approvalReactionResolved) continue;
			const receivedAt = Date.now();
			const skipStaleAppend = shouldSkipStaleAppend(msg, upsert.type);
			const remoteJid = msg.key?.remoteJid;
			const id = msg.key?.id;
			const durableId = remoteJid && id ? createWhatsAppDurableInboundMessageId({
				remoteJid,
				id
			}) : void 0;
			let resolvePrepared;
			if (durableId && !preparedInboundByDurableId.has(durableId)) {
				pruneMapToMaxSize(preparedInboundByDurableId, 999);
				const prepared = createDeferred();
				resolvePrepared = prepared.resolve;
				preparedInboundByDurableId.set(durableId, prepared.promise);
			}
			const finishPreparation = (inbound, keepForDrain = false) => {
				resolvePrepared?.(inbound);
				if (!keepForDrain && durableId && resolvePrepared) preparedInboundByDurableId.delete(durableId);
			};
			let result;
			try {
				result = await durableInboundMonitor.admit({
					message: msg,
					upsertType: upsert.type,
					skipStaleAppend,
					skipRecentOutboundEcho,
					receivedAt,
					receiveOrder
				}, { receivedAt });
			} catch (error) {
				finishPreparation(void 0);
				const formattedError = formatError(error);
				inboundLogger.error({ error: formattedError }, "failed persisting durable WhatsApp inbound after retries; message dropped");
				inboundConsoleLog.error(`Failed persisting durable WhatsApp inbound after retries; message dropped: ${formattedError}`);
				continue;
			}
			if (result.kind === "durable" && result.queueResult.kind === "completed") {
				finishPreparation(void 0);
				const inbound = await normalizeInboundMessage(msg).catch((error) => {
					inboundLogger.warn({ error: formatError(error) }, "failed preparing read receipt for completed WhatsApp inbound");
					return null;
				});
				if (inbound) await maybeMarkNonSelfChatReadReceipt(inbound, buildReadReceiptTarget(inbound));
			} else if (result.kind === "durable" && result.queueResult.kind === "accepted") {
				if (skipRecentOutboundEcho) finishPreparation(null);
				else try {
					finishPreparation(await normalizeInboundMessage(msg), true);
				} catch (error) {
					finishPreparation(void 0);
					inboundLogger.warn({ error: formatError(error) }, "failed preparing WhatsApp inbound identity; durable drain will normalize again");
				}
			} else finishPreparation(void 0);
		}
	};
	const handleMessagesUpsertEvent = (upsert) => {
		const task = handleMessagesUpsert(upsert).catch((err) => {
			inboundLogger.error({ error: String(err) }, "messages.upsert handler error");
			inboundConsoleLog.error(`Messages upsert handler error: ${String(err)}`);
		});
		pendingMessageHandlers.add(task);
		publishPendingWorkState();
		task.finally(() => {
			pendingMessageHandlers.delete(task);
			publishPendingWorkState();
		});
	};
	const drainInboundBeforeSocketClose = async () => {
		for (;;) {
			await messageDebouncer.drain();
			if (pendingMessageHandlers.size === 0) break;
			const handlers = Array.from(pendingMessageHandlers);
			await Promise.race([Promise.allSettled(handlers), messageDebouncer.waitForWorkOrIdle(handlers, pendingMessageHandlers.size === 0)]);
			if (pendingMessageHandlers.size === 0 && !messageDebouncer.hasPendingWork()) break;
		}
		await messageDebouncer.drain();
		for (;;) {
			await durableInboundMonitor.waitForIdle();
			if (!messageDebouncer.hasPendingWork()) break;
			await messageDebouncer.drain();
		}
		await durableInboundMonitor.stop();
	};
	const drainInboundBeforeSocketCloseWithTimeout = async () => {
		try {
			await raceWithTimeout(drainInboundBeforeSocketClose(), INBOUND_CLOSE_DRAIN_TIMEOUT_MS, () => {
				throw new Error(`Timed out draining WhatsApp inbound debounce after ${INBOUND_CLOSE_DRAIN_TIMEOUT_MS}ms`);
			}, { ref: false });
		} finally {
			durableInboundMonitor.stop();
		}
	};
	let detachMessagesUpsert;
	const start = () => {
		if (detachMessagesUpsert) return;
		detachMessagesUpsert = socketSession.listen("messages.upsert", handleMessagesUpsertEvent);
		durableInboundMonitor.start();
	};
	const stopIntake = () => {
		detachMessagesUpsert?.();
		detachMessagesUpsert = void 0;
	};
	return {
		start,
		stopIntake,
		drain: drainInboundBeforeSocketCloseWithTimeout
	};
}
// extensions/whatsapp/src/inbound/group-metadata-cache.ts
const GROUP_META_TTL_MS = 3e5;
const WHATSAPP_GROUP_METADATA_CACHE_MAX_ENTRIES = 500;
function rememberGroupMetadataCacheEntry(cache, jid, entry) {
	cache.delete(jid);
	cache.set(jid, entry);
	pruneMapToMaxSize(cache, WHATSAPP_GROUP_METADATA_CACHE_MAX_ENTRIES);
}
function readGroupMetadataCacheEntry(cache, jid) {
	const entry = cache.get(jid);
	if (!entry) return null;
	if (entry.expires <= performance.now()) {
		cache.delete(jid);
		return null;
	}
	cache.delete(jid);
	cache.set(jid, entry);
	return entry;
}
function createWhatsAppGroupMetadataCacheOwner(params) {
	const reconnectCache = params.reconnectCache ?? /* @__PURE__ */ new Map();
	const localCache = /* @__PURE__ */ new Map();
	const detachListeners = [];
	let cacheRevision = 0;
	let closed = false;
	let started = false;
	const summarize = async (meta) => {
		const participantEntries = await Promise.all(meta.participants?.map(async (participant) => {
			const mapped = await params.resolveInboundJid(participant.id);
			return {
				display: mapped ?? participant.id,
				mention: {
					id: participant.id,
					lid: participant.lid,
					phoneNumber: participant.phoneNumber,
					e164: mapped
				}
			};
		}) ?? []);
		return {
			subject: meta.subject,
			participants: participantEntries.map((entry) => entry.display).filter(Boolean),
			mentionParticipants: participantEntries.map((entry) => entry.mention),
			expires: performance.now() + GROUP_META_TTL_MS
		};
	};
	const summarizeForReconnect = (meta) => ({
		subject: meta.subject,
		expires: performance.now() + GROUP_META_TTL_MS
	});
	const rememberFullUpdate = (jid, meta) => {
		if (closed) return;
		cacheRevision++;
		rememberWhatsAppBaileysCacheEntry(params.baileysCache, jid, meta, GROUP_META_TTL_MS);
		rememberGroupMetadataCacheEntry(reconnectCache, jid, summarizeForReconnect(meta));
		localCache.delete(jid);
	};
	const forgetFullMetadata = (jid) => {
		cacheRevision++;
		params.baileysCache?.delete(jid);
		reconnectCache.delete(jid);
		localCache.delete(jid);
	};
	const get = async (jid) => {
		if (closed) return { expires: performance.now() + GROUP_META_TTL_MS };
		const cached = readGroupMetadataCacheEntry(localCache, jid);
		if (cached) return cached;
		const revision = cacheRevision;
		try {
			const hydratedEntry = params.baileysCache?.get(jid);
			const providerMetadata = params.baileysCache ? readWhatsAppBaileysCacheEntry(params.baileysCache, jid) : void 0;
			const hydratedMetadata = providerMetadata?.participants?.length ? providerMetadata : void 0;
			const meta = hydratedMetadata ?? await (params.getCurrentSock() ?? params.sock).groupMetadata(jid);
			const entry = await summarize(meta);
			if (closed) return { expires: performance.now() + GROUP_META_TTL_MS };
			if (revision !== cacheRevision) return entry;
			if (hydratedMetadata && hydratedEntry) entry.expires = hydratedEntry.expiresAt;
			else rememberWhatsAppBaileysCacheEntry(params.baileysCache, jid, meta, GROUP_META_TTL_MS);
			rememberGroupMetadataCacheEntry(reconnectCache, jid, {
				subject: entry.subject,
				expires: entry.expires
			});
			rememberGroupMetadataCacheEntry(localCache, jid, entry);
			return entry;
		} catch (error) {
			const hydrated = !closed && readGroupMetadataCacheEntry(reconnectCache, jid);
			if (hydrated) {
				rememberGroupMetadataCacheEntry(localCache, jid, hydrated);
				params.logVerbose(`Using cached group metadata for ${jid} after fetch failure: ${String(error)}`);
				return hydrated;
			}
			params.logVerbose(`Failed to fetch group metadata for ${jid}: ${String(error)}`);
			return { expires: performance.now() + GROUP_META_TTL_MS };
		}
	};
	const resolveOutboundMentions = async (jid, text) => {
		if (isJidGroup$1(jid) !== true || !mayContainWhatsAppOutboundMention(text)) return {
			text,
			mentionedJids: []
		};
		const meta = await get(jid);
		return resolveWhatsAppOutboundMentions({
			chatJid: jid,
			text,
			participants: meta.mentionParticipants
		});
	};
	const applyOutboundMentions = async (jid, content) => {
		const field = "text" in content && typeof content.text === "string" ? "text" : "caption";
		const text = content[field];
		if (typeof text !== "string") return content;
		const resolved = await resolveOutboundMentions(jid, text);
		return addWhatsAppOutboundMentionsToContent({
			...content,
			[field]: resolved.text
		}, resolved.mentionedJids);
	};
	const start = () => {
		if (started || closed) return;
		started = true;
		const listen = (event, listener) => {
			detachListeners.push(params.listen(event, listener));
		};
		listen("groups.upsert", (groups) => {
			for (const group of groups) if (group.id) rememberFullUpdate(group.id, group);
		});
		listen("groups.update", (updates) => {
			for (const update of updates) {
				if (!update.id) continue;
				if (typeof update.subject === "string" && Array.isArray(update.participants)) {
					rememberFullUpdate(update.id, update);
					continue;
				}
				forgetFullMetadata(update.id);
			}
		});
		listen("group-participants.update", (update) => {
			forgetFullMetadata(update.id);
		});
		(async () => {
			const revision = cacheRevision;
			try {
				const groups = await params.sock.groupFetchAllParticipating();
				if (closed || revision !== cacheRevision) return;
				for (const [jid, meta] of Object.entries(groups ?? {})) if (meta) {
					rememberGroupMetadataCacheEntry(reconnectCache, jid, summarizeForReconnect(meta));
					rememberWhatsAppBaileysCacheEntry(params.baileysCache, jid, meta, GROUP_META_TTL_MS);
				}
			} catch (error) {
				const formatted = String(error);
				params.logHydrationWarning(formatted);
				params.logVerbose(`Failed to hydrate participating groups on connect: ${formatted}`);
			}
		})();
	};
	const close = () => {
		closed = true;
		for (const detach of detachListeners.splice(0)) detach();
	};
	return {
		start,
		close,
		get,
		resolveOutboundMentions,
		applyOutboundMentions
	};
}
// extensions/whatsapp/src/inbound/lifecycle.ts
function attachEmitterListener(emitter, event, listener) {
	emitter.on(event, listener);
	return () => emitter.off(event, listener);
}
function closeInboundMonitorSocket(sock) {
	sock.end(/* @__PURE__ */ new Error("OpenClaw WhatsApp listener close"));
}
// extensions/whatsapp/src/inbound/socket-send.ts
const RECONNECT_IN_PROGRESS_ERROR = "no active socket - reconnection in progress";
function disconnectedBeforeSend() {
	const cause = /* @__PURE__ */ new Error(RECONNECT_IN_PROGRESS_ERROR);
	return new PlatformMessageNotDispatchedError(cause.message, {
		cause,
		retryable: "when_connected"
	});
}
function isDirectUserJid(jid) {
	return /^(\d+)(?::\d+)?@(s\.whatsapp\.net|c\.us|lid|hosted|hosted\.lid)$/i.test(jid.trim());
}
function getActiveReachoutTimelock(state) {
	if (state?.isActive !== true) return;
	const endsAt = state.timeEnforcementEnds?.getTime();
	return endsAt === void 0 || !Number.isFinite(endsAt) || endsAt > Date.now() ? state : void 0;
}
function formatReachoutTimelockError(state) {
	const details = [state.enforcementType ? `type=${state.enforcementType}` : void 0, state.timeEnforcementEnds instanceof Date && Number.isFinite(state.timeEnforcementEnds.getTime()) ? `until=${state.timeEnforcementEnds.toISOString()}` : void 0].filter(Boolean);
	return `WhatsApp reachout timelock is active; direct messages are temporarily blocked${details.length ? ` (${details.join(", ")})` : ""}`;
}
function isRetryableSendDisconnectError(error) {
	if (isWhatsAppSocketOperationTimeoutError(error)) return false;
	return /closed|reset|timed\s*out|disconnect|no active socket/i.test(formatError(error));
}
const BAILEYS_MEDIA_UPLOAD_FAILED = "Media upload failed on all hosts";
function markMediaUploadNotDispatched(error, earlierSendMayHaveRelayed) {
	return !earlierSendMayHaveRelayed && error instanceof Error && error.message === BAILEYS_MEDIA_UPLOAD_FAILED ? new PlatformMessageNotDispatchedError(`WhatsApp ${BAILEYS_MEDIA_UPLOAD_FAILED}`, { cause: error }) : error;
}
function shouldClearSocketRefAfterSendFailure(error) {
	return /closed|reset|disconnect|no active socket/i.test(formatError(error));
}
function createWhatsAppSocketSender(options, session) {
	const { getCurrentSock, rememberOutboundMessage, sendOperationTimeoutMs } = session;
	const shouldRetryDisconnect = () => options.shouldRetryDisconnect?.() === true;
	const disconnectRetryPolicy = options.disconnectRetryPolicy ?? DEFAULT_RECONNECT_POLICY;
	const sendRetryMaxAttempts = disconnectRetryPolicy.maxAttempts > 0 ? disconnectRetryPolicy.maxAttempts : DEFAULT_RECONNECT_POLICY.maxAttempts;
	const trackLateAcceptedSend = (jid, promise) => {
		promise.then((result) => {
			rememberOutboundMessage(jid, result);
		}, () => {});
	};
	const currentSocketOperations = (currentSock, send) => createWhatsAppSocketOperationTimeoutAdapter(currentSock, sendOperationTimeoutMs, {
		assertCurrent: () => {
			if (getCurrentSock() !== currentSock) throw send && !send.mayHaveRelayed ? disconnectedBeforeSend() : /* @__PURE__ */ new Error(RECONNECT_IN_PROGRESS_ERROR);
			if (send) send.mayHaveRelayed = true;
		},
		onSendMessageTimeout: ({ jid, promise }) => trackLateAcceptedSend(jid, promise)
	});
	let reachoutTimeLock;
	let reachoutTimeLockFetch;
	let verifiedSendReady;
	const rememberReachoutTimeLock = (state) => {
		reachoutTimeLock = state;
		verifiedSendReady = void 0;
	};
	const fetchReachoutTimeLock = async (currentSock) => {
		if (!reachoutTimeLockFetch) reachoutTimeLockFetch = currentSock.fetchAccountReachoutTimelock().then((state) => {
			rememberReachoutTimeLock(state);
			return state;
		}).catch((error) => {
			options.logVerbose(`Failed fetching WhatsApp reachout timelock before send: ${formatError(error)}`);
		}).finally(() => {
			reachoutTimeLockFetch = void 0;
		});
		return await reachoutTimeLockFetch;
	};
	const assertCanSendToJid = async (jid, currentSock, readinessOptions) => {
		if (!isDirectUserJid(jid)) return;
		if (readinessOptions?.useVerifiedReady && verifiedSendReady?.jid === jid && verifiedSendReady.sock === currentSock) {
			verifiedSendReady = void 0;
			return;
		}
		const state = getActiveReachoutTimelock(reachoutTimeLock) ?? await fetchReachoutTimeLock(currentSock);
		const activeState = getActiveReachoutTimelock(state);
		if (activeState) {
			const error = new Error(formatReachoutTimelockError(activeState));
			throw readinessOptions?.rememberReady ? new PlatformMessageNotDispatchedError(error.message, { cause: error }) : error;
		}
		if (readinessOptions?.rememberReady && state) verifiedSendReady = {
			jid,
			sock: currentSock
		};
	};
	const assertSendReady = async (to) => {
		const currentSock = getCurrentSock();
		if (!currentSock) throw disconnectedBeforeSend();
		const jid = options.authDir ? toWhatsappJidWithLid(to, { authDir: options.authDir }) : toWhatsappJid(to);
		await assertCanSendToJid(jid, currentSock, { rememberReady: true });
	};
	const sendTrackedMessage = async (jid, content, sendOptions) => {
		const trackedOptions = {
			...sendOptions,
			messageId: sendOptions?.messageId || generateMessageIDV2(getCurrentSock()?.user?.id)
		};
		let lastError;
		const send = { mayHaveRelayed: false };
		for (let attempt = 1;; attempt += 1) {
			const currentSock = getCurrentSock();
			if (currentSock) {
				const earlierSendMayHaveRelayed = send.mayHaveRelayed;
				try {
					await assertCanSendToJid(jid, currentSock, { useVerifiedReady: true });
					const result = await currentSocketOperations(currentSock, send).sendMessage(jid, content, trackedOptions);
					rememberOutboundMessage(jid, result);
					return result;
				} catch (error) {
					if (!shouldRetryDisconnect() || !isRetryableSendDisconnectError(error)) throw markMediaUploadNotDispatched(error, earlierSendMayHaveRelayed);
					lastError = error;
					if (shouldClearSocketRefAfterSendFailure(error) && options.socketRef?.current === currentSock) options.socketRef.current = null;
				}
			} else {
				lastError ??= disconnectedBeforeSend();
				if (!shouldRetryDisconnect()) throw lastError;
			}
			if (attempt >= sendRetryMaxAttempts) throw lastError;
			const delayMs = computeBackoff(disconnectRetryPolicy, attempt);
			options.logVerbose(`Waiting ${delayMs}ms for WhatsApp reconnect before retrying send to ${jid}: ${formatError(lastError)}`);
			try {
				await sleepWithAbort$1(delayMs, options.disconnectRetryAbortSignal);
			} catch {
				throw lastError;
			}
		}
	};
	return {
		rememberReachoutTimeLock,
		assertCanSendToJid,
		assertSendReady,
		sendTrackedMessage,
		socketOperations: {
			sendMessage: sendTrackedMessage,
			sendPresenceUpdate: async (presenceLocal, jid) => {
				const currentSock = getCurrentSock();
				if (!currentSock) throw new Error(RECONNECT_IN_PROGRESS_ERROR);
				return await currentSocketOperations(currentSock).sendPresenceUpdate(presenceLocal, jid);
			}
		}
	};
}
// extensions/whatsapp/src/inbound/socket-session.ts
const LOGGED_OUT_STATUS = DisconnectReason.loggedOut;
const BAILEYS_MESSAGE_TTL_MS = 6e5;
async function createWhatsAppAttachedSocketSession(options) {
	const { sock } = options;
	const connectedAtMs = Date.now();
	const hasSyncedHistory = sock.authState.creds.accountSyncCounter > 0;
	if (options.socketRef) options.socketRef.current = sock;
	const sendOperationTimeoutMs = resolveWhatsAppSocketOperationTimeoutMs(options.socketTiming.defaultQueryTimeoutMs);
	const { promise: onClose, resolve: resolveClose } = createDeferred();
	const presence = options.selfChatMode ? "unavailable" : "available";
	try {
		await createWhatsAppSocketOperationTimeoutAdapter(sock, sendOperationTimeoutMs).sendPresenceUpdate(presence);
	} catch (error) {
		options.logVerbose(`Failed to send '${presence}' presence on connect: ${String(error)}`);
	}
	const selfIdentity = await readWebSelfIdentityForDecision(options.authDir, sock.user);
	if (selfIdentity.outcome === "unstable") throw new WhatsAppAuthUnstableError("WhatsApp auth state is still stabilizing; retrying inbox attach.");
	const self = selfIdentity.identity;
	const getCurrentSock = () => {
		if (!options.socketRef) return sock;
		if (options.socketRef.current) return options.socketRef.current;
		if (!self.e164 && !self.jid && !self.lid) return null;
		const successor = getWhatsAppConnectionController(options.accountId);
		if (!successor) return null;
		const successorIdentity = successor.getSelfIdentity();
		if (!successorIdentity || !identitiesOverlap(self, successorIdentity)) return null;
		return successor.getCurrentSock();
	};
	const lidLookup = sock.signalRepository?.lidMapping;
	const resolveInboundJid = async (jid) => resolveJidToE164(jid, {
		authDir: options.authDir,
		lidLookup
	});
	const resolveReactionTargetJids = async (jid) => resolveEquivalentWhatsAppDirectChatJids(jid, {
		authDir: options.authDir,
		lidLookup
	});
	const rememberBaileysMessage = (remoteJid, messageId, message) => {
		if (!options.recentMessageKeys || !remoteJid || !messageId || !message) return;
		rememberWhatsAppBaileysCacheEntry(options.recentMessageKeys, `${remoteJid}:${messageId}`, message, BAILEYS_MESSAGE_TTL_MS);
	};
	const rememberOutboundMessage = (remoteJid, result) => {
		const messageId = result?.key?.id;
		if (!messageId) return;
		rememberRecentOutboundMessage({
			accountId: options.accountId,
			remoteJid,
			messageId
		});
		const message = result?.message;
		rememberBaileysMessage(remoteJid, messageId, message);
		cacheInboundMessageMeta(options.accountId, remoteJid, messageId, {
			fromMe: true,
			body: extractText(message ?? void 0)
		});
	};
	const sender = createWhatsAppSocketSender(options, {
		getCurrentSock,
		rememberOutboundMessage,
		sendOperationTimeoutMs
	});
	const markRead = async (target) => {
		const { id, remoteJid, participant } = target;
		await withWhatsAppSocketOperationTimeout("readMessages", (getCurrentSock() ?? sock).readMessages([{
			remoteJid,
			id,
			participant,
			fromMe: false
		}]), sendOperationTimeoutMs);
	};
	const attachSockListener = (event, listener) => attachEmitterListener(sock.ev, event, listener);
	const handleConnectionUpdate = (update) => {
		try {
			if ("reachoutTimeLock" in update) sender.rememberReachoutTimeLock(update.reachoutTimeLock);
			if (update.connection === "close") {
				if (options.socketRef?.current === sock) options.socketRef.current = null;
				const status = getStatusCode(update.lastDisconnect?.error);
				resolveClose({
					status,
					isLoggedOut: status === LOGGED_OUT_STATUS,
					error: update.lastDisconnect?.error
				});
			}
		} catch (error) {
			options.logConnectionError(error);
			resolveClose({
				status: void 0,
				isLoggedOut: false,
				error
			});
		}
	};
	let detachConnectionUpdate;
	const start = () => {
		detachConnectionUpdate ??= attachSockListener("connection.update", handleConnectionUpdate);
	};
	const stop = () => {
		detachConnectionUpdate?.();
		detachConnectionUpdate = void 0;
	};
	const closeSocket = () => {
		try {
			closeInboundMonitorSocket(sock);
		} catch (error) {
			options.logVerbose(`Socket close failed: ${String(error)}`);
		}
	};
	return {
		connectedAtMs,
		hasSyncedHistory,
		self,
		onClose,
		signalClose: (reason) => {
			resolveClose(reason ?? {
				status: void 0,
				isLoggedOut: false,
				error: "closed"
			});
		},
		start,
		stop,
		closeSocket,
		listen: attachSockListener,
		getCurrentSock,
		resolveInboundJid,
		resolveReactionTargetJids,
		rememberBaileysMessage,
		assertCanSendToJid: sender.assertCanSendToJid,
		assertSendReady: sender.assertSendReady,
		sendTrackedMessage: sender.sendTrackedMessage,
		socketOperations: sender.socketOperations,
		markRead
	};
}
// extensions/whatsapp/src/inbound/monitor.ts
async function attachWebInboxToSocket(options) {
	const inboundLogger = getChildLogger$1({ module: "web-inbound" });
	const inboundConsoleLog = createSubsystemLogger("gateway/channels/whatsapp").child("inbound");
	const socketSession = await createWhatsAppAttachedSocketSession({
		...options,
		logVerbose: (message) => logWhatsAppVerbose(options.verbose, message),
		logConnectionError: (error) => {
			inboundLogger.error({ error: String(error) }, "connection.update handler error");
		}
	});
	const groupMetadata = createWhatsAppGroupMetadataCacheOwner({
		sock: options.sock,
		getCurrentSock: socketSession.getCurrentSock,
		resolveInboundJid: socketSession.resolveInboundJid,
		reconnectCache: options.groupMetadataCache,
		baileysCache: options.baileysGroupMetaCache,
		listen: socketSession.listen,
		logVerbose: (message) => logWhatsAppVerbose(options.verbose, message),
		logHydrationWarning: (error) => {
			inboundLogger.warn({ error }, "failed hydrating participating groups on connect");
			inboundConsoleLog.warn(`Failed hydrating participating groups on connect: ${error}`);
		}
	});
	const delivery = createWhatsAppMessageDeliveryCoordinator({
		...options,
		socketSession,
		groupMetadata
	});
	const sendApi = createWebSendApi({
		sock: socketSession.socketOperations,
		defaultAccountId: options.accountId,
		resolveOutboundMentions: ({ jid, text }) => groupMetadata.resolveOutboundMentions(jid, text),
		authDir: options.authDir
	});
	delivery.start();
	socketSession.start();
	groupMetadata.start();
	return {
		close: async () => {
			delivery.stopIntake();
			socketSession.stop();
			groupMetadata.close();
			try {
				await delivery.drain();
			} catch (error) {
				logWhatsAppVerbose(options.verbose, `Inbound close drain failed: ${String(error)}`);
			} finally {
				socketSession.closeSocket();
			}
		},
		onClose: socketSession.onClose,
		signalClose: socketSession.signalClose,
		assertSendReady: socketSession.assertSendReady,
		sendComposingTo: sendApi.sendComposingTo,
		sendMessage: sendApi.sendMessage,
		sendPoll: sendApi.sendPoll,
		sendReaction: sendApi.sendReaction
	};
}
async function monitorWebInbox(options) {
	const socketTiming = options.socketTiming ?? resolveWhatsAppSocketTiming();
	const recentMessageKeys = options.recentMessageKeys ?? /* @__PURE__ */ new Map();
	const baileysGroupMetaCache = options.baileysGroupMetaCache ?? /* @__PURE__ */ new Map();
	const sock = await createWaSocket(false, options.verbose, {
		authDir: options.authDir,
		...socketTiming,
		getMessage: async (key) => key.id && key.remoteJid ? readWhatsAppBaileysCacheEntry(recentMessageKeys, `${key.remoteJid}:${key.id}`) : void 0,
		cachedGroupMetadata: async (jid) => {
			const meta = readWhatsAppBaileysCacheEntry(baileysGroupMetaCache, jid);
			return meta?.participants?.length ? meta : void 0;
		}
	});
	try {
		await waitForWaConnection(sock, { timeoutMs: socketTiming.connectTimeoutMs });
	} catch (error) {
		closeInboundMonitorSocket(sock);
		throw error;
	}
	return attachWebInboxToSocket({
		...options,
		socketTiming,
		sock,
		recentMessageKeys,
		baileysGroupMetaCache
	});
}
// extensions/whatsapp/src/auto-reply/monitor-state.ts
const LIFECYCLE_BY_HEALTH_STATE = {
	starting: "starting",
	healthy: "ready",
	stale: "recovering",
	reconnecting: "recovering",
	conflict: "blocked",
	"logged-out": "blocked",
	stopped: "blocked"
};
function isTerminalHealthState(healthState) {
	return healthState === "conflict" || healthState === "logged-out" || healthState === "stopped";
}
function createWebChannelStatusController(statusSink) {
	let lastDisconnectWasWatchdogRecovery = false;
	const status = {
		running: true,
		connected: false,
		reconnectAttempts: 0,
		lastConnectedAt: null,
		lastDisconnect: null,
		lastInboundAt: null,
		lastDirectDispatchAt: null,
		lastMessageAt: null,
		lastEventAt: null,
		lastError: null,
		busy: false,
		lastRunActivityAt: null,
		healthState: "starting",
		lifecycle: "starting"
	};
	const emit = () => {
		statusSink?.({ ...status });
	};
	return {
		emit,
		noteConnected(at = Date.now()) {
			Object.assign(status, channelReadyPatch({
				lastConnectedAt: at,
				lastEventAt: at
			}));
			Object.assign(status, createTransportActivityStatusPatch(at));
			if (lastDisconnectWasWatchdogRecovery) {
				status.lastDisconnect = null;
				status.reconnectAttempts = 0;
				lastDisconnectWasWatchdogRecovery = false;
			}
			status.healthState = "healthy";
			emit();
		},
		noteInbound(at = Date.now()) {
			status.lastInboundAt = at;
			status.lastMessageAt = at;
			status.lastEventAt = at;
			Object.assign(status, createTransportActivityStatusPatch(at));
			if (status.connected) {
				status.healthState = "healthy";
				status.lifecycle = "ready";
			}
			emit();
		},
		noteDirectDispatch(at = Date.now()) {
			status.lastDirectDispatchAt = at;
			emit();
		},
		noteTransportActivity(at, authAgeMs) {
			if (status.lastTransportActivityAt === at && status.authAgeMs === authAgeMs) return;
			Object.assign(status, createTransportActivityStatusPatch(at));
			status.authAgeMs = authAgeMs;
			emit();
		},
		noteBusy(busy, at = Date.now()) {
			if (status.busy === busy && status.lastRunActivityAt === at) return;
			status.busy = busy;
			status.lastRunActivityAt = at;
			if (status.connected && busy) {
				status.healthState = "healthy";
				status.lifecycle = "ready";
			}
			emit();
		},
		noteWatchdogStale(at = Date.now()) {
			status.lastEventAt = at;
			if (status.connected) {
				status.healthState = "stale";
				status.lifecycle = "recovering";
			}
			emit();
		},
		noteReconnectAttempts(reconnectAttempts) {
			status.reconnectAttempts = reconnectAttempts;
			emit();
		},
		noteClose(params) {
			const at = params.at ?? Date.now();
			lastDisconnectWasWatchdogRecovery = params.watchdogRecovery === true;
			status.connected = false;
			status.lastEventAt = at;
			status.lastDisconnect = {
				at,
				status: params.statusCode,
				error: params.error,
				loggedOut: Boolean(params.loggedOut)
			};
			status.lastError = params.error ?? null;
			status.reconnectAttempts = params.reconnectAttempts;
			status.healthState = params.healthState;
			status.lifecycle = LIFECYCLE_BY_HEALTH_STATE[params.healthState];
			emit();
		},
		markStopped(at = Date.now()) {
			const terminalDisconnect = status.lifecycle === "blocked";
			if (!isTerminalHealthState(status.healthState)) {
				Object.assign(status, channelStoppedPatch({
					lastEventAt: at,
					terminalDisconnect
				}));
				status.healthState = "stopped";
			} else Object.assign(status, {
				running: false,
				connected: false,
				lastEventAt: at,
				terminalDisconnect
			});
			emit();
		}
	};
}
// extensions/whatsapp/src/auto-reply/monitor/config.ts
function resolveWebMonitorConfigSnapshot(params) {
	const account = resolveWhatsAppAccount({
		cfg: params.cfg,
		accountId: params.accountId
	});
	return {
		cfg: {
			...params.cfg,
			channels: {
				...params.cfg.channels,
				whatsapp: {
					...params.cfg.channels?.whatsapp,
					responsePrefix: account.messagePrefix,
					allowFrom: account.allowFrom,
					groupAllowFrom: account.groupAllowFrom,
					groupPolicy: account.groupPolicy,
					textChunkLimit: account.textChunkLimit,
					streaming: account.streaming,
					mediaMaxMb: account.mediaMaxMb,
					groups: account.groups
				}
			}
		},
		account
	};
}
// src/channels/mention-gating.ts
function resolveBotThreadMentionPolicy(params) {
	if (!params.isBotOwnedThread || params.requireMentionInBotThreads === void 0) return {
		requireMention: params.requireMention,
		implicitMentionKinds: params.implicitMentionKinds
	};
	return {
		requireMention: params.requireMentionInBotThreads,
		implicitMentionKinds: params.requireMentionInBotThreads ? params.implicitMentionKinds?.filter((kind) => kind === "native") : params.implicitMentionKinds
	};
}
// \0openclaw:bundled-sdk:openclaw/plugin-sdk/channel-mention-gating
var channel_mention_gating_exports = /* @__PURE__ */ __exportAll({ resolveBotThreadMentionPolicy: () => resolveBotThreadMentionPolicy });
import * as import_openclaw_plugin_sdk_channel_mention_gating from "openclaw/plugin-sdk/channel-mention-gating";
__reExport(channel_mention_gating_exports, import_openclaw_plugin_sdk_channel_mention_gating);
// extensions/whatsapp/src/dev-mode/echo-guard.ts
const SELF_CHAT_REASONING_ECHO_RE = /^(?:\[[^\]\n]*\]\s*)?(?:💭\s*)?Reasoning:/u;
/** True when a dev-mode self-chat inbound is our own reasoning message bouncing back. */
function isDevModeSelfChatReasoningEcho(msg, conversationId) {
	if (process.env.OPENCLAW_DEV_MODE !== "1" || conversationId !== msg.platform.recipientJid) return false;
	if (!SELF_CHAT_REASONING_ECHO_RE.test(msg.payload.body.trimStart())) return false;
	whatsappInboundLog.info(`Dropped self-chat reasoning echo (dev-mode safety net) for ${conversationId}`);
	return true;
}
// extensions/whatsapp/src/auto-reply/mentions.ts
function buildMentionConfig(cfg, agentId, options) {
	return {
		mentionRegexes: (0, channel_mention_gating_exports.buildMentionRegexes)(cfg, agentId, options),
		allowFrom: cfg.channels?.whatsapp?.allowFrom
	};
}
function isBotMentioned(msg, mentionCfg, authDir) {
	const normalizedMentions = getMentionIdentities(msg, authDir);
	const self = getSelfIdentity(msg, authDir);
	const isGroupConversation = msg.admission.conversation.kind === "group";
	const isSelfChat = mentionCfg.isSelfChat ?? (isSelfChatMode(self.e164, mentionCfg.allowFrom) && !isGroupConversation);
	const hasNativeMentionsOutsideSelfChat = normalizedMentions.length > 0 && !isSelfChat;
	if (!isSelfChat && normalizedMentions.some((mention) => identitiesOverlap(self, mention))) return true;
	const bodyClean = (0, channel_mention_gating_exports.normalizeMentionText)(msg.payload.body);
	if (mentionCfg.mentionRegexes.some((re) => re.test(bodyClean))) return true;
	if (hasNativeMentionsOutsideSelfChat) return false;
	const selfDigits = self.e164?.replace(/\D/g, "");
	return Boolean(selfDigits && new RegExp(`(?<![\\p{L}\\p{N}\\p{M}_@])@\\+?${selfDigits}(?![\\p{L}\\p{N}\\p{M}_@])`, "u").test(msg.payload.body));
}
function resolveOwnerList(mentionCfg, selfE164) {
	const allowFrom = mentionCfg.allowFrom;
	return (allowFrom?.length ? allowFrom : selfE164 ? [selfE164] : []).filter((entry) => entry && entry !== "*").map((entry) => normalizeWhatsAppIngressPhone(String(entry))).filter((entry) => Boolean(entry));
}
// extensions/whatsapp/src/auto-reply/monitor/group-activation.ts
async function resolveGroupActivationFor(params) {
	const storePath = resolveStorePath(params.cfg.session?.store, { agentId: params.agentId });
	const entry = await getSessionEntryAsync({
		storePath,
		agentId: params.agentId,
		sessionKey: params.sessionKey
	});
	const defaultActivation = !resolveWhatsAppInboundPolicy({
		cfg: params.cfg,
		accountId: params.accountId
	}).resolveConversationRequireMention(params.conversationId) ? "always" : "mention";
	return normalizeGroupActivation(entry?.groupActivation) ?? defaultActivation;
}
// extensions/whatsapp/src/auto-reply/monitor/reaction-eligibility.ts
const DISABLED_REACTION = { status: "disabled" };
async function resolveWhatsAppReactionEligibility(params) {
	const messageId = params.msg.event.id;
	if (!messageId) return DISABLED_REACTION;
	const admission = params.msg.admission;
	const accountId = admission.accountId;
	if (resolveWhatsAppReactionLevel({
		cfg: params.cfg,
		accountId
	}).level === "off") return DISABLED_REACTION;
	const scope = params.cfg.messages?.ackReactionScope ?? "group-mentions";
	const emoji = params.cfg.messages?.ackReaction?.trim();
	if (!emoji || scope === "off" || scope === "none") return DISABLED_REACTION;
	const isGroup = admission.conversation.kind === "group";
	const activation = isGroup ? await resolveGroupActivationFor({
		cfg: params.cfg,
		accountId,
		agentId: params.agentId,
		sessionKey: params.sessionKey,
		conversationId: admission.conversation.id
	}) : null;
	if (!shouldAckReaction({
		scope,
		isDirect: admission.conversation.kind === "direct",
		isGroup,
		isMentionableGroup: isGroup,
		canDetectMention: isGroup,
		effectiveWasMentioned: (params.msg.groupMention?.wasMentioned ?? params.msg.wasMentioned) === true,
		shouldBypassMention: activation === "always"
	})) return DISABLED_REACTION;
	const sender = getSenderIdentity(params.msg);
	const participant = sender.jid ?? sender.lid ?? void 0;
	return {
		status: "prepared",
		chatId: params.msg.platform.chatJid,
		messageId,
		emoji,
		reactionOptions: {
			verbose: params.verbose,
			fromMe: params.msg.platform.fromMe === true,
			...participant ? { participant } : {},
			accountId,
			cfg: params.cfg
		}
	};
}
// extensions/whatsapp/src/auto-reply/monitor/ack-reaction.ts
async function maybeSendAckReaction(params) {
	const eligibility = await resolveWhatsAppReactionEligibility(params);
	if (eligibility.status === "disabled") return null;
	const { chatId, messageId, emoji, reactionOptions } = eligibility;
	return createAckReactionHandle({
		ackReactionValue: emoji,
		send: () => sendReactionWhatsApp(chatId, messageId, emoji, reactionOptions),
		remove: () => sendReactionWhatsApp(chatId, messageId, "", reactionOptions),
		onSendError: (err) => {
			params.warn({
				error: formatError(err),
				chatId,
				messageId
			}, "failed to send ack reaction");
		}
	});
}
// extensions/whatsapp/src/auto-reply/monitor/audio-preflight.ts
function hasWhatsAppAudioBody(msg) {
	return (msg.payload.media?.kind === "audio" || msg.payload.media?.type?.startsWith("audio/") === true) && !msg.payload.body.trim();
}
async function transcribeWhatsAppAudioMessage(cfg, msg, route) {
	const { transcribeFirstAudio } = await import("./audio-preflight.runtime-DOv4YzLh.mjs");
	const media = msg.payload.media;
	const conversationId = msg.admission.conversation.id;
	return await transcribeFirstAudio({
		ctx: {
			media: [{
				path: media?.path,
				contentType: media?.type,
				kind: media?.kind ?? void 0
			}],
			From: conversationId,
			To: msg.platform.recipientJid,
			Provider: "whatsapp",
			Surface: "whatsapp",
			OriginatingChannel: "whatsapp",
			OriginatingTo: conversationId,
			AccountId: route.accountId,
			ChatType: msg.admission.conversation.kind,
			SessionKey: route.sessionKey
		},
		cfg
	});
}
// extensions/whatsapp/src/auto-reply/monitor/group-members.ts
function noteGroupMember(groupMemberNames, conversationId, e164, name) {
	if (!e164 || !name) return;
	const key = normalizeE164$1(e164);
	if (!key) return;
	let roster = groupMemberNames.get(conversationId);
	if (!roster) {
		roster = /* @__PURE__ */ new Map();
		groupMemberNames.set(conversationId, roster);
	}
	roster.set(key, name);
}
function formatGroupMembers(params) {
	const { participants, roster, fallbackE164 } = params;
	const ordered = uniqueStrings([...participants ?? [], ...roster?.keys() ?? []].map(normalizeE164$1).filter(Boolean));
	if (ordered.length === 0 && fallbackE164) {
		const normalized = normalizeE164$1(fallbackE164);
		if (normalized) ordered.push(normalized);
	}
	if (ordered.length === 0) return;
	return ordered.map((entry) => {
		const name = roster?.get(entry);
		return name ? `${name} (${entry})` : entry;
	}).join(", ");
}
// extensions/whatsapp/src/auto-reply/monitor/inbound-context.ts
const inFlightHistory = /* @__PURE__ */ new WeakSet();
const historyOwners = /* @__PURE__ */ new WeakMap();
function formatReplyCaption(body, media) {
	return [body, formatMediaPlaceholderText(media ? [media] : [])].filter(Boolean).join("\n");
}
function groupHistoryScope(histories, key, authDir, entries, visible, replyTarget, savedReplyTarget) {
	const scope = JSON.stringify([key, authDir]);
	let owner = historyOwners.get(histories);
	if (!owner) {
		owner = {
			id: Symbol("whatsapp-group-history"),
			sources: /* @__PURE__ */ new WeakMap(),
			windows: /* @__PURE__ */ new Map()
		};
		historyOwners.set(histories, owner);
	}
	const { id, sources, windows } = owner;
	const senders = new WeakMap(entries.map((entry, i) => {
		sources.set(entry, visible[i].entry);
		return [entry, visible[i].senderIds];
	}));
	const replyId = replyTarget?.id;
	const targetIndex = replyId ? visible.findIndex(({ entry }) => matchesGroupHistoryEdit(entry, {
		messageId: replyId,
		sender: replyTarget?.sender,
		authDir
	})) : -1;
	const target = visible[targetIndex]?.entry;
	const selectedCaption = target?.batchedMessages ? target.batchedMessages.find((part) => part.id === replyId) : target?.id === replyId ? target : void 0;
	const originalCaption = replyTarget?.body;
	const senderIds = replyId ? getComparableIdentityValues(replyTarget?.sender, authDir) : void 0;
	const restored = senderIds && savedReplyTarget && savedReplyTarget.messageId === replyId && savedReplyTarget.senderIds.some((sender) => senderIds.includes(sender)) ? savedReplyTarget : void 0;
	const quoteSource = replyId && replyTarget && senderIds?.length ? {
		quoteOnly: true,
		id: restored?.body === null ? void 0 : replyId,
		sender: replyTarget.sender?.label ?? replyTarget.sender?.e164 ?? "unknown sender",
		senderJid: replyTarget.sender?.jid ?? replyTarget.sender?.lid ?? void 0,
		senderE164: replyTarget.sender?.e164 ?? void 0,
		body: restored?.body === null ? "" : restored?.body ?? (replyTarget.rawBody === "[quoted message unavailable]" && !selectedCaption?.omission ? selectedCaption?.body : void 0) ?? replyTarget.rawBody
	} : void 0;
	const quoteEntry = quoteSource ? {
		messageId: replyId,
		sender: quoteSource.sender,
		body: quoteSource.body
	} : void 0;
	if (quoteEntry && quoteSource) sources.set(quoteEntry, quoteSource);
	return {
		owner: id,
		key: scope,
		senders,
		replyTarget: quoteSource && quoteEntry && replyId && replyTarget && senderIds ? {
			entry: entries[targetIndex] ?? quoteEntry,
			retainedEntry: quoteEntry,
			snapshot() {
				const body = quoteSource.id ? quoteSource.body : null;
				return body === replyTarget.rawBody ? void 0 : {
					messageId: replyId,
					senderIds,
					body
				};
			},
			readNewerCaption() {
				const body = quoteSource.id ? formatReplyCaption(quoteSource.body, replyTarget.media) : "";
				return body === originalCaption ? void 0 : {
					body,
					historyWithoutCaption: joinGroupText(target?.batchedMessages?.filter((part) => part.id !== replyId) ?? []).body
				};
			}
		} : void 0,
		parts: (entry) => sources.get(entry)?.batchedMessages,
		retainQueuedRows(pending, until, onEdit) {
			const active = windows.get(scope) ?? /* @__PURE__ */ new Map();
			windows.set(scope, active);
			active.set(pending, onEdit);
			until.addEventListener("abort", () => {
				active.delete(pending);
				if (!active.size) windows.delete(scope);
			}, { once: true });
			return (entry) => {
				const source = sources.get(entry);
				if (!source) return entry.body;
				entry.structuredContext = source.structuredContext;
				if (source.batchedMessages && source.id !== entry.messageId) {
					entry.messageId = source.id;
					entry.timestamp = source.timestamp;
					delete entry.media;
				}
				return source.body;
			};
		}
	};
}
function restoreGroupHistory(saved) {
	return saved.entries.map(({ sender, timestamp, mediaType, parts, senderIds }) => ({
		sender,
		timestamp,
		id: parts.at(-1)?.id,
		media: mediaType ? [{ contentType: mediaType }] : void 0,
		...joinGroupText(parts),
		batchedMessages: parts.map((part) => ({ ...part })),
		senderJid: senderIds.find((value) => value.includes("@"))
	}));
}
function matchesGroupHistoryEdit(row, { messageId, sender, authDir }, withdrawing = false) {
	return (withdrawing && row.pendingWithdrawals?.has(messageId) || (row.batchedMessages ? row.batchedMessages.some((part) => part.id === messageId) : row.id === messageId)) && identitiesOverlap({
		jid: row.senderJid,
		e164: row.senderE164
	}, sender, authDir);
}
async function editGroupHistory(histories, key, edit, replacement) {
	const { messageId, authDir } = edit;
	const matches = (row) => matchesGroupHistoryEdit(row, edit, replacement === null);
	const rows = new Set(histories.get(key)?.filter((row) => !inFlightHistory.has(row) && matches(row)));
	const writes = /* @__PURE__ */ new Set();
	const owner = historyOwners.get(histories);
	for (const [pending, onEdit] of owner?.windows.get(JSON.stringify([key, authDir])) ?? []) for (const entry of pending()) {
		const row = owner?.sources.get(entry);
		if (row && matches(row)) {
			rows.add(row);
			if (onEdit) {
				if (replacement === null) (row.pendingWithdrawals ??= /* @__PURE__ */ new Set()).add(messageId);
				writes.add(onEdit);
			}
		}
	}
	let matchedHistory = false;
	for (const row of rows) {
		matchedHistory ||= !row.quoteOnly;
		if (replacement !== null) editGroupHistoryEntry(row, messageId, replacement);
		else {
			const siblings = row.batchedMessages?.filter((part) => part.id !== messageId) ?? [];
			if (row.id === messageId) delete row.media;
			row.batchedMessages = siblings;
			Object.assign(row, joinGroupText(siblings));
			const last = siblings.at(-1);
			if (last) {
				row.id = last.id;
				row.timestamp = last.timestamp;
			} else {
				delete row.id;
				delete row.timestamp;
				const current = histories.get(key);
				if (current?.includes(row)) histories.set(key, current.filter((entry) => entry !== row));
			}
		}
	}
	for (const write of writes) await write();
	if (replacement === null) for (const row of rows) row.pendingWithdrawals?.delete(messageId);
	return rows.size ? matchedHistory ? "history" : "quote" : void 0;
}
function joinGroupText(parts) {
	const gap = parts.find((part) => part.omission);
	return {
		body: parts.map((part) => (part === gap && part.omission === "hidden" ? "…[omitted]…" : "") + part.body).join("\n"),
		structuredContext: parts.flatMap((part) => part.structuredContext ?? [])
	};
}
function editGroupHistoryEntry(entry, messageId, replacement) {
	if (!entry.batchedMessages) {
		Object.assign(entry, replacement);
		return;
	}
	for (const part of entry.batchedMessages) if (part.id === messageId) {
		Object.assign(part, replacement);
		delete part.omission;
	}
	Object.assign(entry, joinGroupText(entry.batchedMessages));
}
function snapshotGroupHistory(histories, key, reserve, edit) {
	const entries = histories.get(key)?.filter((entry) => !reserve || !inFlightHistory.has(entry)) ?? [];
	let contextEntries = entries;
	const rowIndex = edit ? entries.findIndex((row) => matchesGroupHistoryEdit(row, edit)) : -1;
	if (edit && rowIndex >= 0) {
		const { messageId } = edit;
		const row = entries[rowIndex];
		const siblings = row.batchedMessages?.filter((part) => part.id !== messageId) ?? [];
		const lastSibling = siblings.at(-1);
		contextEntries = lastSibling ? entries.with(rowIndex, {
			...row,
			...lastSibling,
			...joinGroupText(siblings),
			batchedMessages: siblings
		}) : entries.toSpliced(rowIndex, 1);
	}
	if (reserve) for (const entry of entries) inFlightHistory.add(entry);
	let consumed = false;
	let unread;
	return {
		entries: contextEntries,
		keepUnread(rows, limit) {
			const local = new Set(contextEntries);
			const restored = rows.filter((row) => !local.has(row));
			if (restored.length) unread = {
				rows: [...entries, ...restored],
				limit
			};
		},
		markConsumed: () => {
			consumed = true;
		},
		[Symbol.dispose]() {
			if (reserve) for (const entry of entries) inFlightHistory.delete(entry);
			const current = histories.get(key);
			if (consumed && current || unread) {
				const read = new Set(entries);
				const remaining = current?.filter((entry) => !read.has(entry)) ?? [];
				histories.set(key, !consumed && unread ? [...unread.rows, ...remaining].slice(-unread.limit) : remaining);
			}
		}
	};
}
function isWhatsAppContextSenderAllowed(params, isGroup, senderIds) {
	return resolveInboundSupplementalSenderAllowed({
		isGroup,
		groupPolicy: params.groupPolicy,
		allowFrom: params.groupAllowFrom,
		isSenderAllowed: (allowFrom) => {
			if (allowFrom.includes("*")) return true;
			const senderValues = new Set(senderIds());
			if (senderValues.size === 0) return false;
			for (const entry of allowFrom) {
				const rawEntry = entry.trim();
				if (!rawEntry) continue;
				const normalizedEntry = normalizeE164$1(rawEntry);
				if (normalizedEntry && senderValues.has(normalizedEntry) || senderValues.has(rawEntry)) return true;
			}
			return false;
		}
	});
}
function isWhatsAppGroupHistorySenderVisible(params, senderIds) {
	return shouldIncludeSupplementalContext({
		mode: params.mode,
		kind: "history",
		senderAllowed: isWhatsAppContextSenderAllowed(params, true, () => senderIds)
	});
}
function resolveVisibleWhatsAppGroupHistory(params) {
	const needsSender = !isWhatsAppGroupHistorySenderVisible(params, []);
	return params.history.flatMap((entry) => {
		const senderIds = getComparableIdentityValues(entry.senderJid ? {
			jid: entry.senderJid,
			e164: needsSender ? void 0 : entry.senderE164
		} : null, params.authDir, needsSender);
		return isWhatsAppGroupHistorySenderVisible(params, senderIds) ? [{
			entry,
			senderIds
		}] : [];
	});
}
function resolveVisibleWhatsAppReplyContext(params) {
	const replyTo = getReplyContext(params.msg, params.authDir);
	if (!replyTo) return null;
	const admission = params.msg.admission;
	const previewBody = formatReplyCaption(replyTo.body, replyTo.media);
	const senderAllowed = isWhatsAppContextSenderAllowed(params, admission.conversation.kind === "group", () => getComparableIdentityValues(replyTo.sender, params.authDir));
	const visible = filterChannelInboundQuoteContext(params.mode, {
		id: replyTo.id,
		body: previewBody,
		sender: replyTo.sender?.label ?? void 0,
		senderAllowed
	});
	return visible ? {
		...replyTo,
		body: visible.body ?? "",
		rawBody: replyTo.body
	} : null;
}
// extensions/whatsapp/src/auto-reply/monitor/last-route.ts
function trackBackgroundTask(backgroundTasks, task) {
	backgroundTasks.add(task);
	const cleanup = () => {
		backgroundTasks.delete(task);
	};
	task.then(cleanup, cleanup);
}
function updateLastRouteInBackground(params) {
	const storePath = resolveStorePath$1(params.cfg.session?.store, { agentId: params.storeAgentId });
	const task = updateLastRoute({
		storePath,
		sessionKey: params.sessionKey,
		deliveryContext: {
			channel: "whatsapp",
			to: params.to,
			accountId: params.accountId
		},
		ctx: params.ctx
	}).catch((err) => {
		params.warn({
			error: formatError(err),
			storePath,
			sessionKey: params.sessionKey,
			to: params.to
		}, "failed updating last route");
	});
	trackBackgroundTask(params.backgroundTasks, task);
}
// extensions/whatsapp/src/dev-mode/reasoning.ts
const REASONING_PREAMBLE_RE = /^(?:>[ \t]?)*(?:reasoning:|thinking\.{0,3})[ \t]*(?:\r?\n|$)/iu;
const THINK_TAG_RE = /<\s*\/?\s*(?:(?:antml:|mm:)?(?:think|thinking|thought|reasoning)|antthinking)(?=[\s/>])[^<>]*>/giu;
/**
* Everything in a 💭 message is reasoning, so think tags in it are only markers: drop them
* and keep their text; an opening tag without a closing one counts as closed at the end.
* kimi-k2.7-code via Ollama starts its thinking with a bare "<think>"; left in, the
* sanitizer hid everything after it and the phone got an empty 💭. Literal tags inside
* inline code stay, because the sanitizer leaves those alone.
*/
function unwrapThinkTags(body) {
	let inlineCode;
	return body.replace(THINK_TAG_RE, (tag, index) => {
		inlineCode ??= findCodeRegions(body).filter((region) => !region.block);
		return isInsideCode(index, inlineCode) ? tag : "";
	});
}
function italicizeLines(body) {
	return body.split("\n").map((line) => {
		const trimmed = line.trim();
		if (!trimmed || trimmed.startsWith("_") && trimmed.endsWith("_")) return trimmed;
		return `_${trimmed}_`;
	}).join("\n");
}
/** Returns the payload rewritten as a visible 💭 message, or undefined when it is not reasoning. */
function formatDevModeReasoningPayload(payload, responsePrefix) {
	if (process.env.OPENCLAW_DEV_MODE !== "1" || typeof payload.text !== "string") return;
	let text = payload.text.trim();
	if (responsePrefix && text.startsWith(responsePrefix)) text = text.slice(responsePrefix.length).trimStart();
	const preamble = REASONING_PREAMBLE_RE.exec(text);
	if (payload.isReasoning !== true && !preamble) return;
	const body = unwrapThinkTags(preamble ? text.slice(preamble[0].length) : text).trim();
	if (!body) return;
	return {
		...payload,
		isReasoning: void 0,
		text: `💭 Reasoning:\n${italicizeLines(body)}`
	};
}
// extensions/whatsapp/src/auto-reply/reply-delivery-results.ts
function resolveWhatsAppReceiptKind(results) {
	if (results.length > 0 && results.every((result) => result.kind === "text")) return "text";
	if (results.length > 0 && results.every((result) => result.kind === "media")) return "media";
	return "unknown";
}
function createWhatsAppReplyDeliveryReceipt(results) {
	const receiptResultsById = /* @__PURE__ */ new Map();
	for (const result of results) {
		const parts = result.receipt?.parts.length ? result.receipt.parts : listWhatsAppSendResultMessageIds(result).map((platformMessageId) => ({
			platformMessageId,
			raw: void 0
		}));
		for (const part of parts) receiptResultsById.set(part.platformMessageId, {
			...part.raw ?? {
				channel: "whatsapp",
				messageId: part.platformMessageId
			},
			meta: {
				...part.raw?.meta,
				kind: result.kind,
				providerAccepted: result.providerAccepted
			}
		});
	}
	return createMessageReceiptFromOutboundResults({
		results: [...receiptResultsById.values()],
		kind: resolveWhatsAppReceiptKind(results)
	});
}
function createReplyDeliveryResults(accountId, onMediaAccepted) {
	const sendResults = [];
	const acceptedMediaUrls = /* @__PURE__ */ new Set();
	const recordMediaAccepted = (mediaUrl) => {
		acceptedMediaUrls.add(mediaUrl);
		onMediaAccepted?.(mediaUrl);
	};
	const finishDelivery = () => {
		const receipt = createWhatsAppReplyDeliveryReceipt(sendResults);
		return {
			results: sendResults,
			receipt,
			providerAccepted: sendResults.some((accepted) => accepted.providerAccepted)
		};
	};
	const preserveAcceptedDeliveryError = (error, kind, mediaUrl) => {
		const sendKind = kind ?? sendResults[0]?.kind ?? "text";
		if (isChannelPartialDeliveryError(error)) {
			if (rememberWhatsAppPartialSend({
				error,
				kind: sendKind,
				results: sendResults
			}) && mediaUrl) recordMediaAccepted(mediaUrl);
		}
		return mergeWhatsAppAcceptedSendError({
			error,
			kind: sendKind,
			results: sendResults
		});
	};
	const rememberSendResult = (result, mediaUrl) => {
		if (!result) return;
		try {
			rememberWhatsAppAcceptedSend({
				accountId,
				result,
				results: sendResults
			});
		} catch (error) {
			if (sendResults.some((accepted) => accepted.providerAccepted)) throw preserveAcceptedDeliveryError(error, result.kind);
			throw error;
		} finally {
			if (mediaUrl && sendResults.includes(result)) recordMediaAccepted(mediaUrl);
		}
	};
	const send = async (fn, kind, mediaUrl) => {
		let result;
		try {
			result = await fn();
		} catch (error) {
			if (isChannelPartialDeliveryError(error) || sendResults.some((accepted) => accepted.providerAccepted)) throw preserveAcceptedDeliveryError(error, kind, mediaUrl);
			throw error;
		}
		rememberSendResult(result, mediaUrl);
	};
	return {
		send,
		finishDelivery,
		hasAcceptedSend: () => sendResults.length > 0,
		hasAcceptedMedia: (url) => acceptedMediaUrls.has(url),
		preserveAcceptedDeliveryError
	};
}
// extensions/whatsapp/src/auto-reply/deliver-reply.ts
function createWhatsAppReplyTransportContext(msg) {
	const admission = msg.admission;
	return {
		accountId: admission.accountId,
		replyToMode: admission.account.replyToMode,
		conversationId: admission.conversation.id,
		conversationKind: admission.conversation.kind,
		chatJid: msg.platform.chatJid,
		senderJid: msg.platform.senderJid,
		recipientJid: msg.platform.recipientJid,
		correlationId: msg.event.id,
		reply: msg.platform.reply,
		sendMedia: msg.platform.sendMedia
	};
}
async function deliverWebReply(params) {
	return await withWhatsAppLogicalDeliveryActivity(() => deliverWebReplyInActivityScope(params));
}
async function deliverWebReplyInActivityScope(params) {
	const { transport, maxMediaBytes, textLimit, replyLogger, connectionId } = params;
	const replyResult = formatDevModeReasoningPayload(params.replyResult) ?? params.replyResult;
	const conversationId = transport.conversationId;
	const isGroupConversation = transport.conversationKind === "group";
	const replyStarted = Date.now();
	const { send, finishDelivery, hasAcceptedSend, hasAcceptedMedia, preserveAcceptedDeliveryError } = createReplyDeliveryResults(transport.accountId, params.onMediaAccepted);
	if (isReasoningReplyPayload(replyResult)) {
		whatsappOutboundLog.debug(`Suppressed reasoning payload to ${conversationId}`);
		return finishDelivery();
	}
	const tableMode = params.tableMode ?? "code";
	const chunkMode = params.chunkMode ?? "length";
	const normalizedReply = params.normalizedReplyResult ?? normalizeWhatsAppOutboundPayload(replyResult, { normalizeText: normalizeWhatsAppPayloadTextPreservingIndentation });
	const text = normalizedReply.text ?? "";
	const textChunks = resolveTextChunksWithFallback(text, markdownToWhatsAppChunks(text, textLimit, tableMode, chunkMode));
	const mediaList = normalizedReply.mediaUrls ?? [];
	const quoteFirstOnly = isSingleUseReplyToMode(transport.replyToMode ?? "off") && !hasExplicitReplyTarget(replyResult);
	const getQuote = () => {
		if (!replyResult.replyToId || quoteFirstOnly && hasAcceptedSend()) return;
		const cached = lookupInboundMessageMeta(transport.accountId, transport.chatJid, replyResult.replyToId);
		return buildQuotedMessageOptions({
			messageId: replyResult.replyToId,
			remoteJid: transport.chatJid,
			fromMe: cached?.fromMe ?? false,
			participant: cached?.participant ?? (isGroupConversation ? transport.senderJid : void 0),
			messageText: cached?.body ?? "",
			media: cached?.media
		});
	};
	const sendText = async (chunk) => {
		await send(() => transport.reply(chunk, getQuote()), "text");
	};
	if (mediaList.length === 0 && textChunks.length) {
		for (const chunk of textChunks) await sendText(chunk);
		const delivery = finishDelivery();
		const logPayload = {
			correlationId: transport.correlationId ?? newConnectionId(),
			connectionId: connectionId ?? null,
			to: conversationId,
			from: transport.recipientJid,
			textLength: text.length,
			mediaSizeBytes: null,
			mediaKind: null,
			durationMs: Date.now() - replyStarted
		};
		if (delivery.providerAccepted) replyLogger.info(logPayload, "auto-reply sent (text)");
		else replyLogger.warn(logPayload, "auto-reply text was not accepted by WhatsApp provider");
		return delivery;
	}
	const remainingText = [...textChunks];
	const leadingCaption = remainingText.shift() || "";
	let mediaStep = "loading";
	await sendMediaWithLeadingCaption({
		mediaUrls: mediaList,
		caption: leadingCaption,
		send: async ({ mediaUrl, caption }) => {
			mediaStep = "loading";
			const loaded = await loadWebMedia(mediaUrl, {
				maxBytes: maxMediaBytes,
				localRoots: params.mediaLocalRoots,
				ssrfPolicy: buildOutboundMediaLoadOptions({ mediaAccess: params.mediaAccess }).ssrfPolicy
			});
			mediaStep = "preparing";
			const media = await prepareWhatsAppOutboundMedia(loaded, mediaUrl);
			mediaStep = "uploading";
			const mediaContent = media.kind === "image" ? {
				image: media.buffer,
				caption
			} : media.kind === "audio" ? {
				audio: media.buffer,
				ptt: true
			} : media.kind === "video" ? {
				video: media.buffer,
				caption
			} : {
				document: media.buffer,
				fileName: media.fileName,
				caption
			};
			await send(() => transport.sendMedia({
				...mediaContent,
				mimetype: media.mimetype
			}, getQuote()), "media", mediaUrl);
			if (media.kind === "audio" && caption) await sendText(caption);
			replyLogger.info({
				correlationId: transport.correlationId ?? newConnectionId(),
				connectionId: connectionId ?? null,
				to: conversationId,
				from: transport.recipientJid,
				textLength: caption?.length ?? 0,
				mediaSizeBytes: media.buffer.length,
				mediaKind: media.kind,
				durationMs: Date.now() - replyStarted
			}, "auto-reply sent (media)");
		},
		onError: async ({ error, mediaUrl, caption, isFirst }) => {
			if (hasAcceptedMedia(mediaUrl)) throw preserveAcceptedDeliveryError(error);
			const ffmpegHint = mediaStep === "preparing" ? missingFfmpegHint() : void 0;
			whatsappOutboundLog.error(`Failed sending web media to ${conversationId} while ${mediaStep}${ffmpegHint ? `: ${ffmpegHint}` : ""}`);
			replyLogger.warn({
				to: conversationId,
				step: mediaStep
			}, "failed to send web media reply");
			const fallbackText = isFirst ? [caption ?? "", "⚠️ Media failed."].filter(Boolean).join("\n") : "⚠️ Media unavailable.";
			try {
				await sendText(fallbackText);
			} catch (fallbackError) {
				if (mediaStep !== "uploading" || isChannelPartialDeliveryError(fallbackError)) throw fallbackError;
				const failure = new AggregateError([error, fallbackError], "WhatsApp media and text fallback failed", { cause: fallbackError });
				if (error instanceof PlatformMessageNotDispatchedError && fallbackError instanceof PlatformMessageNotDispatchedError) throw new PlatformMessageNotDispatchedError(failure.message, {
					cause: failure,
					retryable: error.retryWhenConnected && fallbackError.retryWhenConnected ? "when_connected" : error.retryable && fallbackError.retryable
				});
				throw failure;
			}
			whatsappOutboundLog.warn(isFirst ? `Media skipped; sent text-only to ${conversationId}` : `Trailing media failed; sent warning to ${conversationId}`);
		}
	});
	for (const chunk of remainingText) await sendText(chunk);
	return finishDelivery();
}
function missingFfmpegHint() {
	try {
		resolveFfmpegBin();
		return;
	} catch (error) {
		return error instanceof Error ? error.message : String(error);
	}
}
// extensions/whatsapp/src/auto-reply/util.ts
function markWhatsAppVisibleDeliveryError(error) {
	if (isRecord(error)) try {
		Object.assign(error, {
			sentBeforeError: true,
			visibleReplySent: true
		});
		return error;
	} catch {}
	const visibleError = new Error("visible WhatsApp reply delivery failed", { cause: error });
	Object.assign(visibleError, {
		sentBeforeError: true,
		visibleReplySent: true
	});
	return visibleError;
}
function isLikelyWhatsAppCryptoError(reason) {
	const haystack = normalizeLowercaseStringOrEmpty(formatUncaughtError(reason));
	if (!(haystack.includes("unsupported state or unable to authenticate data") || haystack.includes("bad mac"))) return false;
	return haystack.includes("baileys") || haystack.includes("noise-handler") || haystack.includes("aesdecryptgcm");
}
// extensions/whatsapp/src/auto-reply/monitor/reply-quoting.ts
function createWhatsAppReplyQuoting(context, { correlationId, replyToMode }) {
	const sourceId = normalizeOptionalString(correlationId);
	const swipeReplyTarget = normalizeOptionalString(context.ReplyToId) || normalizeOptionalString(context.ReplyToIdFull) ? sourceId : void 0;
	const queuedMode = replyToMode ?? (swipeReplyTarget ? "first" : void 0);
	return {
		durableTarget(payload, kind) {
			return replyToMode === "off" || payload.replyToId === null ? null : normalizeOptionalString(payload.replyToId) ?? (kind === "final" && replyToMode !== "batched" ? swipeReplyTarget : void 0) ?? null;
		},
		queuedOriginReply: sourceId && (queuedMode === "first" || queuedMode === "all") ? {
			source: "implicit",
			replyToId: sourceId,
			mode: queuedMode
		} : void 0
	};
}
// extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts
function normalizeErrForLog(err) {
	if (err instanceof Error) return {
		...Object.fromEntries(Object.entries(err)),
		type: err.name,
		message: err.message,
		stack: err.stack
	};
	return err;
}
function isWhatsAppVisibleDeliveryError(error) {
	return isRecord(error) && error.visibleReplySent === true || isChannelPartialDeliveryError(error) && error.deliveryResult.visibleReplySent;
}
function resolveWhatsAppDeliverablePayload(payload, info) {
	if (payload.isReasoning === true || payload.isCompactionNotice === true) return null;
	if (payload.isError === true && info.kind !== "final") return null;
	if (info.kind === "tool") {
		if (!resolveSendableOutboundReplyParts(payload).hasMedia) return null;
		return {
			...payload,
			text: void 0
		};
	}
	return payload;
}
function shouldDeferWhatsAppMediaOnlyPayload(params) {
	return params.info.kind !== "final" && params.reply.hasMedia && !params.reply.text.trim() && params.mediaUrls.size > 0;
}
function buildWhatsAppInboundTransportContext(msg) {
	return {
		...createWhatsAppReplyTransportContext(msg),
		sendComposing: msg.platform.sendComposing
	};
}
function resolveNativeMentionFacts(msg, authDir) {
	const mentions = getMentionIdentities(msg, authDir);
	if (mentions.length === 0) return {};
	const self = getSelfIdentity(msg, authDir);
	return {
		explicitlyMentionedBot: mentions.some((mention) => identitiesOverlap(self, mention)),
		mentionedUserIds: mentions.flatMap((mention) => getPrimaryIdentityId(mention) ?? [])
	};
}
async function prepareWhatsAppInboundContext(params) {
	const admission = params.msg.admission;
	const conversationId = admission.conversation.id;
	const conversationKind = admission.conversation.kind;
	const eventId = params.msg.event.id ?? `${conversationId}:${newConnectionId()}`;
	const channelIngress = await resolveWhatsAppAdmissionChannelIngress(admission, {
		agentId: params.route.agentId,
		sessionKey: params.route.sessionKey,
		messageId: eventId,
		inboundEventKind: "user_request"
	}) ?? admission.channelIngress;
	const wasMentioned = params.msg.groupMention?.wasMentioned ?? params.msg.wasMentioned;
	const inboundHistory = conversationKind === "group" ? buildInboundHistoryFromEntries({
		entries: (params.groupHistory ?? []).map((entry) => ({
			sender: entry.sender,
			body: entry.body,
			timestamp: entry.timestamp,
			messageId: entry.id,
			media: entry.media,
			structuredContext: entry.structuredContext
		})),
		limit: params.groupHistory?.length ?? 1
	}) : void 0;
	const media = await toInboundMediaFactsWithMetadata(params.msg.payload.media ? [{
		path: params.msg.payload.media?.path,
		url: params.msg.payload.media?.url ?? params.msg.payload.media?.path,
		contentType: params.msg.payload.media?.type,
		kind: params.msg.payload.media?.kind
	}] : void 0, { transcribed: (_entry, index) => params.mediaTranscribedIndexes?.includes(index) === true });
	const mentions = wasMentioned !== void 0 ? {
		canDetectMention: conversationKind === "group",
		wasMentioned,
		requireMention: params.msg.groupMention?.requireMention,
		...resolveNativeMentionFacts(params.msg, params.authDir)
	} : void 0;
	const commands = params.command?.authorized !== void 0 ? { authorized: params.command.authorized } : void 0;
	const quotedContact = params.visibleReplyTo?.contact;
	const isSelf = params.msg.platform.fromMe === true;
	const senderName = normalizeOptionalString(params.sender.name);
	const conversationLabel = conversationKind === "direct" && !isSelf ? senderName ?? conversationId : conversationId;
	const inbound = {
		channelIngress,
		channel: "whatsapp",
		supplemental: {
			quote: params.visibleReplyTo ? {
				id: params.visibleReplyTo.id,
				body: params.visibleReplyTo.body,
				sender: params.visibleReplyTo.sender?.label ?? void 0,
				structuredContext: quotedContact ? [{
					label: "WhatsApp contact",
					source: "whatsapp",
					type: quotedContact.kind,
					payload: quotedContact
				}] : void 0
			} : void 0,
			groupSystemPrompt: params.groupSystemPrompt,
			channelStructuredContext: params.msg.payload.channelStructuredContext
		},
		media,
		messageId: eventId,
		timestamp: params.msg.event.timestamp,
		from: conversationId,
		sender: {
			id: params.sender.id ?? params.sender.e164,
			aliases: params.sender.aliases,
			name: params.sender.name,
			isSelf
		},
		conversation: {
			kind: conversationKind,
			id: conversationId,
			label: conversationLabel
		},
		route: {
			agentId: params.route.agentId,
			dmScope: params.route.dmScope,
			accountId: params.route.accountId,
			routeSessionKey: params.route.sessionKey
		},
		reply: {
			to: params.msg.platform.recipientJid,
			originatingTo: conversationId,
			replyToId: params.visibleReplyTo?.id
		},
		message: {
			body: params.combinedBody,
			bodyForAgent: params.bodyForAgent ?? params.msg.payload.body,
			inboundHistory,
			rawBody: params.rawBody ?? params.msg.payload.body,
			commandBody: params.command?.body ?? params.msg.payload.body
		},
		sessionTranscript: { historyLimit: conversationKind === "group" ? params.groupHistoryLimit ?? params.groupHistory?.length ?? 0 : 0 },
		access: mentions || commands ? {
			mentions,
			commands
		} : void 0,
		command: params.command,
		extra: {
			Transcript: params.transcript,
			GroupSubject: params.msg.group?.subject ?? void 0,
			GroupMembers: formatGroupMembers({
				participants: params.msg.group?.participants,
				roster: params.groupMemberRoster,
				fallbackE164: params.sender.e164
			}),
			SenderE164: params.sender.e164,
			ReplyThreading: params.replyThreading,
			SuppressMessageReceivedHooks: Boolean(params.suppressMessageReceivedHooks),
			...params.msg.payload.location ? toLocationContext(params.msg.payload.location) : {}
		}
	};
	return {
		inbound,
		turnInput: {
			id: eventId,
			timestamp: inbound.timestamp,
			rawText: inbound.message.rawBody,
			textForAgent: inbound.message.bodyForAgent,
			textForCommands: inbound.message.commandBody,
			raw: inbound
		},
		ctxPayload: params.buildContext(inbound)
	};
}
function resolveWhatsAppDmRouteTarget(params) {
	const admission = params.msg.admission;
	const conversationId = admission.conversation.id;
	if (admission.conversation.kind === "group") return;
	if (params.senderE164) return params.normalizeE164(params.senderE164) ?? void 0;
	if (conversationId.includes("@")) return jidToE164(conversationId) ?? void 0;
	return params.normalizeE164(conversationId) ?? void 0;
}
function updateWhatsAppMainLastRoute(params) {
	const shouldUpdateMainLastRoute = !params.pinnedMainDmRecipient || params.pinnedMainDmRecipient === params.dmRouteTarget;
	const inboundLastRouteSessionKey = resolveInboundLastRouteSessionKey({
		route: params.route,
		sessionKey: params.route.sessionKey
	});
	if (!params.dmRouteTarget || inboundLastRouteSessionKey !== params.route.mainSessionKey) return;
	if (shouldUpdateMainLastRoute) {
		params.updateLastRoute({
			cfg: params.cfg,
			backgroundTasks: params.backgroundTasks,
			storeAgentId: params.route.agentId,
			sessionKey: params.route.mainSessionKey,
			to: params.dmRouteTarget,
			accountId: params.route.accountId,
			ctx: params.ctx,
			warn: params.warn
		});
		return;
	}
	if (params.pinnedMainDmRecipient) logVerbose$1(`Skipping main-session last route update for ${params.dmRouteTarget} (pinned owner ${params.pinnedMainDmRecipient})`);
}
function createWhatsAppReplyPlan(params) {
	const conversationId = params.conversationId;
	const quoting = createWhatsAppReplyQuoting(params.context, params.transport);
	const statusReactionController = params.statusReactionController ?? null;
	const textLimit = resolveTextChunkLimit(params.cfg, "whatsapp", params.route.accountId);
	const chunkMode = resolveChunkMode(params.cfg, "whatsapp", params.route.accountId);
	const tableMode = resolveMarkdownTableMode$1({
		cfg: params.cfg,
		channel: "whatsapp",
		accountId: params.route.accountId
	});
	const mediaLocalRoots = getAgentScopedMediaLocalRoots(params.cfg, params.route.agentId);
	const mediaAccess = resolveOutboundMediaAccessForConfig(params.cfg);
	const sourceReplyDeliveryMode = params.context.ChatType === "group" || params.context.ChatType === "channel" ? resolveChannelMessageSourceReplyDeliveryMode({
		cfg: params.cfg,
		ctx: params.context
	}) : void 0;
	const sourceRepliesAreToolOnly = sourceReplyDeliveryMode === "message_tool_only";
	const blockStreamingEnabled = resolveChannelStreamingBlockEnabled(params.cfg.channels?.whatsapp);
	let didSendReply = false;
	let reactionDeferred = false;
	let agentRunOutcome;
	let queuedDeliveryOutcome;
	let reactionFinished = false;
	const finalizeStatusReaction = async (outcome) => {
		if (!statusReactionController || reactionFinished) return;
		reactionFinished = outcome !== void 0;
		if (outcome === "neutral") {
			await statusReactionController.clear();
			return;
		}
		if (outcome === "failed") await statusReactionController.setError();
		else if (outcome === "completed") await statusReactionController.setDone();
		await statusReactionController.restoreInitial();
	};
	const onAgentRunTerminalOutcome = (outcome) => {
		agentRunOutcome = outcome;
		if (outcome === "failed") finalizeStatusReaction(outcome);
	};
	const deliverNormalizedPayload = async (normalizedDeliveryPayload, info, options) => {
		const reply = resolveSendableOutboundReplyParts(normalizedDeliveryPayload);
		if (!reply.hasMedia && !reply.text.trim()) return { visibleReplySent: false };
		let delivery;
		try {
			delivery = await params.deliverReply({
				replyResult: normalizedDeliveryPayload,
				normalizedReplyResult: normalizedDeliveryPayload,
				transport: params.transport,
				mediaLocalRoots,
				mediaAccess,
				maxMediaBytes: params.maxMediaBytes,
				textLimit,
				chunkMode,
				replyLogger: params.replyLogger,
				connectionId: params.connectionId,
				tableMode,
				onMediaAccepted: options?.onMediaAccepted
			});
		} catch (error) {
			if (isWhatsAppVisibleDeliveryError(error) && !isChannelPartialDeliveryError(error)) throw createChannelPartialDeliveryError(error, {
				content: reply.text,
				visibleReplySent: true
			});
			throw error;
		}
		const messageIds = listMessageReceiptPlatformIds(delivery.receipt);
		const result = {
			receipt: delivery.receipt,
			...messageIds.length > 0 ? { messageIds } : {},
			content: reply.text,
			visibleReplySent: delivery.providerAccepted
		};
		if (!result.visibleReplySent) {
			params.replyLogger.warn({
				correlationId: params.transport.correlationId ?? null,
				connectionId: params.connectionId,
				conversationId,
				chatId: params.transport.chatJid,
				to: conversationId,
				from: params.transport.recipientJid,
				replyKind: info.kind
			}, "auto-reply was not accepted by WhatsApp provider");
			return result;
		}
		if (options?.recordDelivery !== false) didSendReply = true;
		return result;
	};
	const pendingMediaOnlyPayloads = [];
	const flushWhere = async (shouldFlush) => {
		let delivered = 0;
		const candidates = [];
		const retained = [];
		for (const pending of pendingMediaOnlyPayloads.splice(0)) if (shouldFlush(pending)) candidates.push(pending);
		else retained.push(pending);
		pendingMediaOnlyPayloads.push(...retained);
		for (const [index, candidate] of candidates.entries()) try {
			const delivery = await deliverNormalizedPayload(candidate.payload, candidate.info);
			candidate.resolveFinalization(delivery);
			if (delivery.visibleReplySent) delivered += 1;
		} catch (error) {
			const visibleError = delivered === 0 || isWhatsAppVisibleDeliveryError(error) ? error : markWhatsAppVisibleDeliveryError(new Error("deferred WhatsApp media delivery failed after an earlier visible send", { cause: error }));
			candidate.rejectFinalization(error);
			for (const remaining of candidates.slice(index + 1)) remaining.rejectFinalization(new Error("deferred WhatsApp media delivery was not attempted", { cause: error }));
			throw visibleError;
		}
		return delivered;
	};
	const mediaOnlyCoalescer = {
		defer(pending) {
			const finalization = createDeferred();
			pendingMediaOnlyPayloads.push({
				...pending,
				resolveFinalization: finalization.resolve,
				rejectFinalization: finalization.reject
			});
			return finalization.promise;
		},
		flushNonDuplicateMedia: (mediaUrls) => flushWhere((pending) => !Array.from(mediaUrls).some((url) => pending.mediaUrls.has(url))),
		supersedeMedia(mediaUrl) {
			const retained = [];
			for (const pending of pendingMediaOnlyPayloads.splice(0)) {
				if (pending.mediaUrls.delete(mediaUrl)) {
					const mediaUrls = [...pending.mediaUrls];
					pending.payload = copyReplyPayloadMetadata(pending.payload, {
						...pending.payload,
						mediaUrl: mediaUrls[0],
						mediaUrls
					});
				}
				if (pending.mediaUrls.size === 0) {
					pending.resolveFinalization({ visibleReplySent: false });
					continue;
				}
				retained.push(pending);
			}
			pendingMediaOnlyPayloads.push(...retained);
		},
		flushAll: () => flushWhere(() => true)
	};
	return {
		afterRecord: () => {
			if (statusReactionController) statusReactionController.setThinking();
		},
		dispatcherOptions: {
			...params.replyPipeline,
			onSettled: async () => {
				const delivered = await mediaOnlyCoalescer.flushAll();
				return { visibleReplySent: didSendReply || delivered > 0 };
			},
			onReplyStart: params.transport.sendComposing
		},
		delivery: {
			observeMessageSent: true,
			preparePayload: async (payload, info) => {
				const deliveryPayload = resolveWhatsAppDeliverablePayload(formatDevModeReasoningPayload(payload, params.replyPipeline.responsePrefix) ?? payload, info);
				if (!deliveryPayload) return null;
				const normalizedOutboundPayload = normalizeWhatsAppOutboundPayload(deliveryPayload, { normalizeText: normalizeWhatsAppPayloadTextPreservingIndentation });
				if (params.transport.replyToMode === "off") {
					normalizedOutboundPayload.replyToId = void 0;
					normalizedOutboundPayload.replyToTag = false;
					normalizedOutboundPayload.replyToCurrent = false;
				}
				const normalizedDeliveryPayload = deliveryPayload.text === void 0 ? {
					...normalizedOutboundPayload,
					text: void 0
				} : normalizedOutboundPayload;
				const reply = resolveSendableOutboundReplyParts(normalizedDeliveryPayload);
				if (!reply.hasMedia && !reply.text.trim()) return normalizedDeliveryPayload;
				const mediaUrls = new Set(normalizedDeliveryPayload.mediaUrls);
				if (!reply.hasMedia) await mediaOnlyCoalescer.flushAll();
				else if (!shouldDeferWhatsAppMediaOnlyPayload({
					info,
					mediaUrls,
					reply
				})) await mediaOnlyCoalescer.flushNonDuplicateMedia(mediaUrls);
				return normalizedDeliveryPayload;
			},
			durable: (payload, info) => {
				const reply = resolveSendableOutboundReplyParts(payload);
				if (reply.hasMedia || !reply.text.trim()) return false;
				return {
					prepareRuntimeHandoff: (cfg) => resolveWebMonitorConfigSnapshot({
						cfg,
						accountId: params.route.accountId
					}).cfg,
					to: conversationId,
					replyToId: quoting.durableTarget(payload, info.kind),
					replyToMode: params.transport.replyToMode,
					formatting: {
						textLimit,
						tableMode,
						chunkMode
					}
				};
			},
			deliver: async (payload, info) => {
				const normalizedDeliveryPayload = payload;
				const reply = resolveSendableOutboundReplyParts(normalizedDeliveryPayload);
				if (!reply.hasMedia && !reply.text.trim()) return { visibleReplySent: false };
				if (!reply.hasMedia) return await deliverNormalizedPayload(normalizedDeliveryPayload, info, { recordDelivery: false });
				const mediaUrls = new Set(normalizedDeliveryPayload.mediaUrls);
				if (shouldDeferWhatsAppMediaOnlyPayload({
					info,
					mediaUrls,
					reply
				})) return {
					visibleReplySent: false,
					finalization: mediaOnlyCoalescer.defer({
						info,
						mediaUrls,
						payload: normalizedDeliveryPayload
					})
				};
				return await deliverNormalizedPayload(normalizedDeliveryPayload, info, { onMediaAccepted: (mediaUrl) => {
					didSendReply = true;
					mediaOnlyCoalescer.supersedeMedia(mediaUrl);
				} });
			},
			onDelivered: (payload, _info, result) => {
				if (!resolveSendableOutboundReplyParts(payload).hasMedia && result?.visibleReplySent === true) didSendReply = true;
			},
			onError: (err, info) => {
				if (didSendReply) markWhatsAppVisibleDeliveryError(err);
				params.replyLogger.error({
					err: normalizeErrForLog(err),
					replyKind: info.kind,
					correlationId: params.transport.correlationId ?? null,
					connectionId: params.connectionId,
					conversationId: params.transport.conversationId,
					chatId: params.transport.chatJid,
					to: params.transport.conversationId,
					from: params.transport.recipientJid
				}, "auto-reply delivery failed");
			}
		},
		replyOptions: {
			...params.turnAdoptionLifecycle ? { turnAdoptionLifecycle: params.turnAdoptionLifecycle } : {},
			suppressTyping: sourceRepliesAreToolOnly && params.context.ChatType === "group" && params.context.WasMentioned !== true,
			disableBlockStreaming: sourceRepliesAreToolOnly ? true : typeof blockStreamingEnabled === "boolean" ? !blockStreamingEnabled : void 0,
			...process.env.OPENCLAW_DEV_MODE === "1" ? { reasoningPayloadsEnabled: true } : {},
			...sourceReplyDeliveryMode ? { sourceReplyDeliveryMode } : {},
			queuedOriginReply: quoting.queuedOriginReply,
			onModelSelected: params.onModelSelected,
			...statusReactionController ? {
				onAgentRunTerminalOutcome,
				onFollowupQueueDisposition: () => onAgentRunTerminalOutcome("failed"),
				queuedDeliveryCorrelations: [{ begin: () => (settlement) => {
					if (!settlement) return;
					queuedDeliveryOutcome = settlement.failed ? "failed" : settlement.visibleReplySent ? "completed" : settlement.transportPending ? "neutral" : "failed";
					if (reactionDeferred) finalizeStatusReaction(queuedDeliveryOutcome);
				} }],
				onToolStart: async (payload) => {
					const toolName = payload.name?.trim();
					if (toolName) await statusReactionController.setTool(toolName);
					return false;
				},
				onCompactionStart: async () => {
					await statusReactionController.setCompacting();
					return false;
				},
				onCompactionEnd: async () => {
					statusReactionController.cancelPending();
					await statusReactionController.setThinking();
					return false;
				}
			} : {}
		},
		replyResolver: params.replyResolver,
		finalize: (dispatchResult) => {
			const didQueueVisibleReply = hasVisibleInboundReplyDispatch(dispatchResult);
			const didDeliverVisibleReply = didSendReply || dispatchResult.observedReplyDelivery === true;
			reactionDeferred = dispatchResult.deferredToActiveRun !== void 0;
			finalizeStatusReaction(reactionDeferred ? agentRunOutcome === "failed" ? "failed" : queuedDeliveryOutcome : agentRunOutcome === "failed" || readAgentRunTerminalOutcome(dispatchResult) === "failed" ? "failed" : readAgentRunTerminalOutcome(dispatchResult) === "aborted" ? "neutral" : didDeliverVisibleReply ? "completed" : "failed");
			if (!didQueueVisibleReply && !didDeliverVisibleReply) logVerbose$1("Skipping auto-reply: silent token or no text/media returned from resolver");
			return didDeliverVisibleReply;
		}
	};
}
// extensions/whatsapp/src/auto-reply/monitor/status-reaction.ts
async function createWhatsAppStatusReactionController(params) {
	if ((params.cfg.messages?.statusReactions)?.enabled !== true) return null;
	const eligibility = await resolveWhatsAppReactionEligibility(params);
	if (eligibility.status === "disabled") return null;
	const { chatId, messageId, emoji: initialEmoji, reactionOptions } = eligibility;
	return createStatusReactionController({
		enabled: true,
		adapter: {
			setReaction: (emoji) => sendReactionWhatsApp(chatId, messageId, emoji, reactionOptions),
			clearReaction: () => sendReactionWhatsApp(chatId, messageId, "", reactionOptions)
		},
		initialEmoji,
		emojis: void 0,
		onError: (err) => {
			logVerbose(`WhatsApp status-reaction error for chat ${chatId}/${messageId}: ${String(err)}`);
		}
	});
}
// extensions/whatsapp/src/auto-reply/monitor/process-message.ts
const WHATSAPP_MESSAGE_RECEIVED_HOOK_LIMITS = {
	maxConcurrency: 8,
	maxQueue: 128,
	timeoutMs: 2e3
};
function mapWhatsAppIngressToTurnAdmission(ingress) {
	const reason = ingress.reasonCode;
	if (ingress.admission === "dispatch") return {
		kind: "dispatch",
		reason
	};
	if (ingress.admission === "observe") return {
		kind: "observeOnly",
		reason
	};
	if (ingress.admission === "skip") return {
		kind: "handled",
		reason
	};
	return {
		kind: "drop",
		reason,
		recordHistory: false
	};
}
async function processMessage(params) {
	const admission = params.msg.admission;
	if (admission.ingress.admission !== "dispatch" && admission.ingress.admission !== "observe") return false;
	const ingressLifecycle = resolveWhatsAppIngressLifecycle(params.msg);
	const ingressHistory = ingressLifecycle?.groupHistory;
	const admittedGroupHistory = params.groupHistory !== null ? ingressHistory?.read(params.route.sessionKey) : void 0;
	const conversationId = admission.conversation.id;
	const conversationKind = admission.conversation.kind;
	const self = getSelfIdentity(params.msg);
	const inboundPolicy = resolveWhatsAppInboundPolicy({
		cfg: params.cfg,
		accountId: params.route.accountId ?? admission.accountId,
		selfE164: self.e164 ?? null
	});
	const account = inboundPolicy.account;
	const contextVisibilityMode = resolveChannelContextVisibilityMode({
		cfg: params.cfg,
		channel: "whatsapp",
		accountId: account.accountId
	});
	const { storePath, envelopeOptions, previousTimestamp } = await resolveInboundSessionEnvelopeContextAsync({
		cfg: params.cfg,
		agentId: params.route.agentId,
		sessionKey: params.route.sessionKey
	});
	let audioTranscript = params.preflightAudioTranscript ?? void 0;
	if (params.preflightAudioTranscript === void 0 && hasWhatsAppAudioBody(params.msg) && params.msg.payload.media?.path) try {
		audioTranscript = await transcribeWhatsAppAudioMessage(params.cfg, params.msg, params.route);
	} catch {
		if (shouldLogVerbose$1()) logVerbose$1("whatsapp: audio preflight transcription failed, keeping structured audio");
	}
	const msgForAgent = audioTranscript !== void 0 ? {
		...params.msg,
		payload: {
			...params.msg.payload,
			body: formatAudioTranscriptForAgent(audioTranscript)
		}
	} : params.msg;
	const visibleReplyTo = resolveVisibleWhatsAppReplyContext({
		msg: params.msg,
		authDir: account.authDir,
		mode: contextVisibilityMode,
		groupPolicy: inboundPolicy.groupPolicy,
		groupAllowFrom: inboundPolicy.groupAllowFrom
	});
	let replyContext = null;
	if (visibleReplyTo?.body) replyContext = `[Replying to ${visibleReplyTo.sender?.label ?? visibleReplyTo.sender?.e164 ?? "unknown sender"}${visibleReplyTo.id ? ` id:${visibleReplyTo.id}` : ""}]\n${visibleReplyTo.body}\n[/Replying]`;
	const envelopeSender = getSenderIdentity(msgForAgent);
	let combinedBody = formatInboundEnvelope({
		channel: "WhatsApp",
		from: conversationKind === "group" ? conversationId : conversationId.replace(/^whatsapp:/, ""),
		timestamp: msgForAgent.event.timestamp,
		body: `${msgForAgent.payload.body}${replyContext ? `\n\n${replyContext}` : ""}`,
		chatType: conversationKind,
		sender: {
			name: envelopeSender.name ?? void 0,
			e164: envelopeSender.e164 ?? void 0,
			id: getPrimaryIdentityId(envelopeSender) ?? void 0
		},
		previousTimestamp,
		envelope: envelopeOptions,
		fromMe: msgForAgent.platform.fromMe
	});
	using snapshot = conversationKind === "group" && params.groupHistory === void 0 ? snapshotGroupHistory(params.groupHistories, params.groupHistoryKey, admission.ingress.admission === "dispatch") : void 0;
	const historySnapshot = params.groupHistory ?? snapshot;
	const unread = historySnapshot?.entries ?? [];
	const historyLimit = params.groupHistoryLimit ?? 0;
	const historyVisibility = {
		mode: contextVisibilityMode,
		groupPolicy: inboundPolicy.groupPolicy,
		groupAllowFrom: [...inboundPolicy.groupAllowFrom],
		authDir: account.authDir
	};
	const eligibleRows = conversationKind === "group" && historyLimit > 0 ? resolveVisibleWhatsAppGroupHistory({
		history: admittedGroupHistory ? [...unread, ...restoreGroupHistory(admittedGroupHistory)] : unread,
		...historyVisibility
	}) : [];
	const visibleRows = conversationKind === "group" ? eligibleRows.slice(-historyLimit) : void 0;
	const visibleGroupHistory = visibleRows?.map(({ entry }) => entry);
	if (conversationKind === "group") {
		const history = visibleGroupHistory ?? [];
		if (history.length > 0) combinedBody = buildHistoryContextFromEntries({
			entries: history,
			currentMessage: combinedBody,
			excludeLast: false,
			formatEntry: (entry) => {
				return formatInboundEnvelope$1({
					channel: "WhatsApp",
					from: conversationId,
					timestamp: entry.timestamp,
					body: [entry.body, formatMediaPlaceholderText(entry.media ?? [])].filter(Boolean).join("\n"),
					chatType: "group",
					senderLabel: entry.sender,
					envelope: envelopeOptions
				});
			}
		});
	}
	const statusReactionController = params.statusReactionController ?? (params.cfg.messages?.statusReactions?.enabled === true && !params.ackAlreadySent ? await createWhatsAppStatusReactionController({
		cfg: params.cfg,
		msg: params.msg,
		agentId: params.route.agentId,
		sessionKey: params.route.sessionKey,
		verbose: params.verbose
	}) : null);
	if (statusReactionController && !params.statusReactionController) statusReactionController.setQueued();
	if (!statusReactionController && !params.ackReaction && params.ackAlreadySent !== true) await maybeSendAckReaction({
		cfg: params.cfg,
		msg: params.msg,
		agentId: params.route.agentId,
		sessionKey: params.route.sessionKey,
		verbose: params.verbose,
		warn: params.replyLogger.warn.bind(params.replyLogger)
	});
	const kindLabel = params.msg.payload.media?.type ? `, ${params.msg.payload.media?.type}` : "";
	whatsappInboundLog.info(`Inbound message ${conversationId} -> ${params.msg.platform.recipientJid} (${conversationKind}${kindLabel}, ${combinedBody.length} chars)`);
	const sender = getSenderIdentity(params.msg);
	const commandBody = params.msg.payload.commandBody ?? params.msg.payload.body;
	const dmRouteTarget = resolveWhatsAppDmRouteTarget({
		msg: params.msg,
		senderE164: sender.e164 ?? void 0,
		normalizeE164: normalizeE164$2
	});
	const shouldCheckCommandAuth = shouldComputeCommandAuthorized(commandBody, params.cfg);
	const isTextCommand = isControlCommandMessage(commandBody, params.cfg);
	const commandAuthorized = shouldCheckCommandAuth ? await resolveWhatsAppCommandAuthorized({
		cfg: params.cfg,
		msg: params.msg,
		policy: inboundPolicy,
		authDir: account.authDir
	}) : void 0;
	const { onModelSelected, ...replyPipeline } = createChannelMessageReplyPipeline({
		cfg: params.cfg,
		agentId: params.route.agentId,
		channel: "whatsapp",
		accountId: params.route.accountId
	});
	const configuredResponsePrefix = params.cfg.messages?.responsePrefix;
	const responsePrefix = replyPipeline.responsePrefix ?? (configuredResponsePrefix === "auto" ? resolveIdentityNamePrefix(params.cfg, params.route.agentId) : configuredResponsePrefix) ?? (conversationKind !== "group" && inboundPolicy.isSelfChat ? resolveIdentityNamePrefix(params.cfg, params.route.agentId) : void 0);
	const replyThreading = resolveBatchedReplyThreadingPolicy(account.replyToMode ?? "off", params.msg.event.isBatched === true);
	const conversationPrompts = conversationKind === "group" ? account.groups : account.direct;
	const promptTargetId = conversationKind === "group" ? conversationId : dmRouteTarget ?? conversationId;
	const conversationSystemPrompt = (promptTargetId ? conversationPrompts?.[promptTargetId]?.systemPrompt ?? conversationPrompts?.["*"]?.systemPrompt : void 0)?.trim() || void 0;
	const { inbound, turnInput, ctxPayload } = await prepareWhatsAppInboundContext({
		authDir: account.authDir,
		bodyForAgent: msgForAgent.payload.body,
		combinedBody,
		command: {
			kind: isTextCommand ? "text-slash" : "normal",
			body: commandBody,
			...commandAuthorized !== void 0 ? { authorized: commandAuthorized } : {}
		},
		groupHistory: visibleGroupHistory,
		groupHistoryLimit: params.groupHistoryLimit,
		groupMemberRoster: params.groupMemberNames.get(params.groupHistoryKey),
		groupSystemPrompt: conversationSystemPrompt,
		msg: params.msg,
		rawBody: commandBody,
		route: params.route,
		buildContext: params.buildContext,
		sender: {
			id: getPrimaryIdentityId(sender) ?? void 0,
			aliases: getIdentityAliasIds(sender),
			name: sender.name ?? void 0,
			e164: sender.e164 ?? void 0
		},
		...audioTranscript !== void 0 ? { transcript: audioTranscript } : {},
		...audioTranscript !== void 0 ? { mediaTranscribedIndexes: [0] } : {},
		replyThreading,
		visibleReplyTo: visibleReplyTo ?? void 0,
		suppressMessageReceivedHooks: true
	});
	const turnAdmission = mapWhatsAppIngressToTurnAdmission(inbound.channelIngress?.ingress ?? admission.ingress);
	const transport = buildWhatsAppInboundTransportContext(params.msg);
	const turnAdoptionLifecycle = ingressLifecycle ? bindIngressLifecycleToReplyOptions(ingressLifecycle).turnAdoptionLifecycle : void 0;
	const hookConfig = params.cfg;
	const hookAccountId = params.route.accountId;
	const hookSessionKey = params.route.sessionKey;
	const channelConfig = hookConfig.channels?.whatsapp;
	if ((hookAccountId ? channelConfig?.accounts?.[hookAccountId] : void 0)?.pluginHooks?.messageReceived ?? channelConfig?.pluginHooks?.messageReceived ?? false) {
		const canonical = deriveInboundMessageHookContext(ctxPayload);
		const hookRunner = getGlobalHookRunner();
		if (hookRunner?.hasHooks("message_received")) fireAndForgetBoundedHook(() => hookRunner.runMessageReceived(toPluginMessageReceivedEvent(canonical), toPluginMessageContext(canonical)), "whatsapp: message_received plugin hook failed", void 0, WHATSAPP_MESSAGE_RECEIVED_HOOK_LIMITS);
		fireAndForgetBoundedHook(() => triggerInternalHook(createInternalHookEvent("message", "received", hookSessionKey, toInternalMessageReceivedContext(canonical))), "whatsapp: message_received internal hook failed", void 0, WHATSAPP_MESSAGE_RECEIVED_HOOK_LIMITS);
	}
	const pinnedMainDmRecipient = resolvePinnedMainDmOwnerFromAllowlist({
		dmScope: params.cfg.session?.dmScope,
		allowFrom: inboundPolicy.configuredAllowFrom,
		normalizeEntry: normalizeE164$2
	});
	updateWhatsAppMainLastRoute({
		backgroundTasks: params.backgroundTasks,
		cfg: params.cfg,
		ctx: ctxPayload,
		dmRouteTarget,
		pinnedMainDmRecipient,
		route: params.route,
		updateLastRoute: updateLastRouteInBackground,
		warn: params.replyLogger.warn.bind(params.replyLogger)
	});
	let finalizeReply;
	const turnResult = await runChannelInboundEvent({
		channel: "whatsapp",
		accountId: params.route.accountId,
		raw: inbound,
		...turnAdoptionLifecycle ? { turnAdoptionLifecycle } : {},
		adapter: {
			ingest: () => turnInput,
			preflight: () => ({ admission: turnAdmission }),
			onFinalize: async (result) => {
				await ingressHistory?.settled();
				if (!result.dispatched || turnAdmission.kind !== "dispatch") return;
				const dispatch = result.dispatchResult;
				if (dispatch.commandReply || dispatch.queueCapRejected || dispatch.collaborativeSteeringRefused || dispatch.beforeAgentRunBlocked) {
					if (admittedGroupHistory && visibleGroupHistory?.length) historySnapshot?.keepUnread(visibleGroupHistory, historyLimit);
					return;
				}
				historySnapshot?.markConsumed();
			},
			resolveTurn: () => {
				const { finalize, ...replyPlan } = createWhatsAppReplyPlan({
					cfg: params.cfg,
					connectionId: params.connectionId,
					context: ctxPayload,
					deliverReply: deliverWebReply,
					maxMediaBytes: params.maxMediaBytes,
					conversationId,
					onModelSelected,
					replyLogger: params.replyLogger,
					replyPipeline: {
						...replyPipeline,
						responsePrefix
					},
					replyResolver: params.replyResolver,
					route: params.route,
					statusReactionController,
					transport,
					turnAdoptionLifecycle
				});
				finalizeReply = finalize;
				return {
					cfg: params.cfg,
					channel: "whatsapp",
					accountId: params.route.accountId,
					route: {
						agentId: params.route.agentId,
						sessionKey: params.route.sessionKey
					},
					ctxPayload,
					dispatchReplyFromConfig: params.dispatchReplyFromConfig,
					record: {
						onRecordError: (err) => {
							params.replyLogger.warn({
								error: formatError(err),
								storePath,
								sessionKey: params.route.sessionKey
							}, "failed updating session meta");
						},
						trackSessionMetaTask: (task) => {
							trackBackgroundTask(params.backgroundTasks, task);
						}
					},
					...replyPlan,
					replyOptions: {
						...replyPlan.replyOptions,
						...params.groupHistory !== null && visibleRows && turnAdmission.kind === "dispatch" && (historyLimit > 0 || ingressHistory !== void 0 || visibleReplyTo !== null) ? { pendingGroupHistory: {
							...groupHistoryScope(params.groupHistories, params.groupHistoryKey, account.authDir, inbound.message.inboundHistory ?? [], visibleRows, visibleReplyTo, admittedGroupHistory?.replyTarget),
							truncated: admittedGroupHistory && historyLimit > 0 && (admittedGroupHistory.truncated || eligibleRows.length > historyLimit),
							limit: historyLimit,
							capture: ingressHistory ? (history) => {
								const checkpoint = ingressHistory.capture(params.route.sessionKey, history, params.msg.event.revision ? [ingressHistory.ingressId] : void 0);
								trackBackgroundTask(params.backgroundTasks, checkpoint);
								return checkpoint;
							} : void 0,
							rowCount: visibleRows.length,
							includesSender: isWhatsAppGroupHistorySenderVisible.bind(null, historyVisibility)
						} } : {}
					}
				};
			}
		}
	});
	if (!turnResult.dispatched) return false;
	if (turnResult.admission.kind === "dispatch" && conversationKind === "direct") params.onDirectDispatch?.();
	return finalizeReply?.(turnResult.dispatchResult) ?? false;
}
// extensions/whatsapp/src/auto-reply/monitor/on-message.ts
function resolvePeerId(msg) {
	const admission = msg.admission;
	if (admission.conversation.kind === "group") return admission.conversation.id;
	const sender = getSenderIdentity(msg);
	if (sender.e164) return sender.e164;
	const conversationId = admission.conversation.id;
	if (conversationId.includes("@")) return jidToE164(conversationId) ?? conversationId;
	return normalizeE164(conversationId);
}
const groupDropWarned = createDedupeCache({
	ttlMs: 0,
	maxSize: 100
});
function createWebOnMessageHandler(params) {
	const withDirectSenderPeer = (msg, peerId) => {
		if (msg.admission.conversation.kind === "group" || msg.platform.sender?.e164 || msg.platform.senderE164 || !peerId.startsWith("+")) return msg;
		const normalized = normalizeE164(peerId);
		if (!normalized) return msg;
		return {
			...msg,
			platform: {
				...msg.platform,
				sender: {
					...msg.platform.sender,
					e164: normalized
				},
				senderE164: normalized
			}
		};
	};
	const processForRoute = async (cfg, msg, route, groupHistoryKey, opts) => {
		return processMessage({
			...params,
			cfg,
			msg,
			route,
			groupHistoryKey,
			buildContext: params.buildContext,
			...opts
		});
	};
	return async (normalizedMsg) => {
		const canRunDirectEarlyAudioPreflight = normalizedMsg.admission.ingress.decision === "allow";
		const cfg = params.loadConfig?.() ?? params.cfg;
		const peerId = resolvePeerId(normalizedMsg);
		const msg = withDirectSenderPeer(normalizedMsg, peerId);
		const admission = msg.admission;
		if (admission.ingress.admission !== "dispatch" && admission.ingress.admission !== "observe") return;
		const conversationId = admission.conversation.id;
		const conversationKind = admission.conversation.kind;
		const baseRoute = resolveAgentRoute({
			cfg,
			channel: "whatsapp",
			accountId: admission.accountId,
			peer: {
				kind: conversationKind,
				id: peerId
			}
		});
		const baseConversationRoute = conversationKind === "group" ? resolveWhatsAppGroupSessionRoute(baseRoute) : baseRoute;
		const routeAccountId = baseConversationRoute.accountId ?? admission.accountId;
		const account = resolveWhatsAppAccount({
			cfg,
			accountId: routeAccountId
		});
		const baseMentionConfig = buildMentionConfig(cfg);
		if (isDevModeSelfChatReasoningEcho(msg, conversationId)) return;
		const configuredRoute = resolveConfiguredBindingRoute({
			cfg,
			route: baseConversationRoute,
			channel: "whatsapp",
			accountId: routeAccountId,
			conversationId: peerId
		});
		const route = configuredRoute.route;
		const groupHistoryKey = conversationKind === "group" ? buildGroupHistoryKey({
			channel: "whatsapp",
			accountId: route.accountId,
			peerKind: "group",
			peerId
		}) : route.sessionKey;
		const resolveGroupAccess = (config) => {
			const self = getSelfIdentity(msg, account.authDir);
			const inboundPolicy = resolveWhatsAppInboundPolicy({
				cfg: config,
				accountId: admission.accountId,
				selfE164: self.e164 ?? null
			});
			const conversationGroupPolicy = inboundPolicy.resolveConversationGroupPolicy(conversationId);
			if (conversationGroupPolicy.allowlistEnabled && !conversationGroupPolicy.allowed) {
				warnWhatsAppGroupNotRegistered({
					cfg: config,
					accountId: inboundPolicy.account.accountId,
					conversationId,
					warn: params.replyLogger.warn.bind(params.replyLogger)
				});
				logVerbose(`Dropping message from unregistered WhatsApp group ${conversationId}. Add the group JID to channels.whatsapp.groups, or add "*" there to admit all groups. Sender authorization still applies.`);
				return;
			}
			return {
				self,
				inboundPolicy
			};
		};
		const revision = msg.event.revision ?? (msg.event.isEdit ? "edit" : void 0);
		const revisionId = revision ? msg.event.id : void 0;
		let groupConfig = cfg;
		if (revision) {
			if (!revisionId || conversationKind !== "group" || admission.ingress.admission !== "dispatch") return;
			if (((await resolveWhatsAppAdmissionChannelIngress(admission, {
				agentId: route.agentId,
				sessionKey: route.sessionKey,
				messageId: revisionId,
				inboundEventKind: "user_request"
			}) ?? admission.channelIngress)?.ingress ?? admission.ingress).admission !== "dispatch") return;
			groupConfig = params.loadConfig?.() ?? cfg;
		}
		const groupAccess = conversationKind === "group" ? resolveGroupAccess(groupConfig) : void 0;
		if (conversationKind === "group" && !groupAccess) return;
		function broadcastRoute(agentId) {
			const sessionKey = buildAgentSessionKey({
				agentId,
				channel: "whatsapp",
				accountId: route.accountId,
				peer: {
					kind: conversationKind,
					id: peerId
				},
				dmScope: cfg.session?.dmScope,
				identityLinks: cfg.session?.identityLinks
			});
			const mainSessionKey = buildAgentMainSessionKey({
				agentId,
				mainKey: DEFAULT_MAIN_KEY
			});
			const agentRoute = {
				...route,
				agentId,
				sessionKey,
				mainSessionKey,
				lastRoutePolicy: deriveLastRoutePolicy({
					sessionKey,
					mainSessionKey
				})
			};
			return conversationKind === "group" ? resolveWhatsAppGroupSessionRoute(agentRoute) : agentRoute;
		}
		const resolveBroadcast = () => configuredRoute.bindingResolution ? void 0 : resolveGroupThreadConfig({
			cfg,
			channel: "whatsapp",
			peerId
		});
		let recoveredBroadcast;
		const edit = revisionId ? {
			messageId: revisionId,
			sender: getSenderIdentity(msg, account.authDir),
			authDir: account.authDir
		} : void 0;
		if (edit) {
			const revoked = revision === "revoke";
			const history = resolveWhatsAppIngressLifecycle(msg)?.groupHistory;
			if (history?.restoredIngressIds && msg.wasMentioned && !revoked) {
				recoveredBroadcast = resolveBroadcast();
				if (recoveredBroadcast) {
					recoveredBroadcast.agents = recoveredBroadcast.agents.filter((agentId) => history.read(broadcastRoute(agentId).sessionKey));
					if (recoveredBroadcast.agents.length === 0) return;
				} else if (!history.read(route.sessionKey)) return;
			} else {
				const matched = await editGroupHistory(params.groupHistories, groupHistoryKey, edit, revoked ? null : groupText(msg.payload));
				if (!matched) return;
				cacheInboundMessageEdit(admission.accountId, msg.platform.chatJid, edit.messageId, revoked ? null : {
					body: msg.payload.body,
					participant: msg.platform.senderJid
				});
				if (revoked || msg.wasMentioned === false || matched === "quote") return;
			}
		}
		const snapshotHistory = () => snapshotGroupHistory(params.groupHistories, groupHistoryKey, admission.ingress.admission === "dispatch", edit);
		using editHistory = edit ? snapshotHistory() : void 0;
		let preflightAudioTranscript;
		const hasAudioBody = hasWhatsAppAudioBody(msg);
		const canRunEarlyAudioPreflight = conversationKind === "group" || canRunDirectEarlyAudioPreflight;
		let ackAlreadySent = false;
		let ackReaction = null;
		let statusReactionController = null;
		let recordAcceptedConfiguredGroupRoute = null;
		const clearPreDispatchReaction = async () => {
			try {
				if (statusReactionController) {
					const controller = statusReactionController;
					statusReactionController = null;
					controller.cancelPending();
					await controller.clear();
					return;
				}
				if (ackReaction && await ackReaction.ackReactionPromise) await ackReaction.remove();
			} catch (err) {
				params.replyLogger.warn({ error: String(err) }, "whatsapp: failed to clear pre-dispatch reaction after pre-dispatch rejection");
			}
		};
		const transcribeAudioOnce = async () => {
			if (preflightAudioTranscript !== void 0 || !hasAudioBody || !msg.payload.media?.path) return;
			try {
				preflightAudioTranscript = await transcribeWhatsAppAudioMessage(cfg, msg, route) ?? null;
			} catch {
				preflightAudioTranscript = null;
			}
		};
		const runAudioPreflightOnce = async () => {
			if (preflightAudioTranscript !== void 0 || !canRunEarlyAudioPreflight || !hasAudioBody || !msg.payload.media?.path) return;
			if (cfg.messages?.statusReactions?.enabled === true) {
				statusReactionController = await createWhatsAppStatusReactionController({
					cfg,
					msg,
					agentId: route.agentId,
					sessionKey: route.sessionKey,
					verbose: params.verbose
				});
				if (statusReactionController) await statusReactionController.setQueued();
			} else {
				ackReaction = await maybeSendAckReaction({
					cfg,
					msg,
					agentId: route.agentId,
					sessionKey: route.sessionKey,
					verbose: params.verbose,
					warn: params.replyLogger.warn.bind(params.replyLogger)
				});
				ackAlreadySent = ackReaction !== null;
			}
			await transcribeAudioOnce();
		};
		if (groupAccess) {
			const { self, inboundPolicy } = groupAccess;
			const groupSender = getSenderIdentity(msg, account.authDir);
			const metaCtx = {
				From: conversationId,
				To: msg.platform.recipientJid,
				SessionKey: route.sessionKey,
				AccountId: route.accountId,
				ChatType: conversationKind,
				ConversationLabel: conversationId,
				GroupSubject: msg.group?.subject,
				SenderName: groupSender.name ?? void 0,
				SenderId: getPrimaryIdentityId(groupSender) ?? void 0,
				SenderE164: groupSender.e164 ?? void 0,
				Provider: "whatsapp",
				Surface: "whatsapp",
				OriginatingChannel: "whatsapp",
				OriginatingTo: conversationId
			};
			const recordGroupRoute = () => updateLastRouteInBackground({
				cfg,
				backgroundTasks: params.backgroundTasks,
				storeAgentId: route.agentId,
				sessionKey: route.sessionKey,
				to: conversationId,
				accountId: route.accountId,
				ctx: metaCtx,
				warn: params.replyLogger.warn.bind(params.replyLogger)
			});
			recordAcceptedConfiguredGroupRoute = recordGroupRoute;
			function skipGroupMessageAndStoreHistory(verboseMessage, body) {
				logVerbose(verboseMessage);
				if (revision) return { shouldProcess: false };
				const senderIdentity = groupSender;
				const sender = senderIdentity.name && senderIdentity.e164 ? `${senderIdentity.name} (${senderIdentity.e164})` : senderIdentity.name ?? senderIdentity.e164 ?? getPrimaryIdentityId(senderIdentity) ?? "Unknown";
				createChannelHistoryWindow({ historyMap: params.groupHistories }).record({
					historyKey: groupHistoryKey,
					limit: params.groupHistoryLimit,
					entry: {
						sender,
						...msg.group?.batchedMessages ? { batchedMessages: msg.group.batchedMessages } : {},
						...groupText(msg.payload, body),
						timestamp: msg.event.timestamp,
						id: msg.event.id,
						senderJid: senderIdentity.jid ?? msg.platform.senderJid,
						...senderIdentity.lid && senderIdentity.e164 ? { senderE164: senderIdentity.e164 } : {},
						...msg.payload.media ? { media: [{
							path: msg.payload.media.path,
							url: msg.payload.media.url ?? msg.payload.media.path,
							contentType: msg.payload.media.type,
							kind: msg.payload.media.kind ?? void 0
						}] } : {}
					}
				});
				return { shouldProcess: false };
			}
			const applyGroupGating = async (mentionText, deferMissingMention = false) => {
				const sender = getSenderIdentity(msg);
				noteGroupMember(params.groupMemberNames, groupHistoryKey, sender.e164 ?? void 0, sender.name ?? void 0);
				const ownerMentionConfig = {
					...baseMentionConfig,
					allowFrom: inboundPolicy.configuredAllowFrom
				};
				const mentionConfig = {
					...buildMentionConfig(cfg, route.agentId, {
						provider: "whatsapp",
						conversationId,
						providerPolicy: account.mentionPatterns
					}),
					allowFrom: inboundPolicy.configuredAllowFrom
				};
				const mentionMsg = {
					...msg,
					payload: {
						...msg.payload,
						body: mentionText ?? msg.group?.mentionText ?? msg.payload.commandBody ?? msg.payload.body
					}
				};
				let commandBody = mentionMsg.payload.body;
				const mentionRegexes = mentionConfig.mentionRegexes;
				const selfE164 = self.e164;
				for (const re of mentionRegexes) commandBody = commandBody.replace(re, " ");
				if (selfE164) {
					const digits = selfE164.replace(/\D/g, "");
					if (digits) {
						const pattern = new RegExp(`\\+?${digits}`, "g");
						commandBody = commandBody.replace(pattern, " ");
					}
				}
				commandBody = commandBody.replace(/\s+/g, " ").trim();
				const activationCommand = parseActivationCommand(commandBody);
				const ownerSender = normalizeWhatsAppIngressPhone(getSenderIdentity(msg, account.authDir).e164 ?? "");
				const owner = Boolean(ownerSender && resolveOwnerList(ownerMentionConfig, selfE164).includes(ownerSender));
				const shouldBypassMention = owner && hasControlCommand(commandBody, cfg);
				if (activationCommand.hasCommand && !owner) return skipGroupMessageAndStoreHistory(`Ignoring /activation from non-owner in group ${conversationId}`);
				const wasMentioned = isBotMentioned(mentionMsg, mentionConfig, account.authDir);
				const requireMention = await resolveGroupActivationFor({
					cfg,
					accountId: inboundPolicy.account.accountId,
					agentId: route.agentId,
					sessionKey: route.sessionKey,
					conversationId
				}) !== "always";
				const replyContext = getReplyContext(msg, account.authDir);
				const implicitReplyToSelf = account.selfChatMode === true && identitiesOverlap(self, sender);
				const implicitMentionKinds = (0, channel_mention_gating_exports.implicitMentionKindWhen)("quoted_bot", !implicitReplyToSelf && identitiesOverlap(self, replyContext?.sender));
				const mentionDecision = (0, channel_mention_gating_exports.resolveInboundMentionDecision)({
					facts: {
						canDetectMention: true,
						wasMentioned,
						implicitMentionKinds
					},
					policy: {
						isGroup: true,
						requireMention,
						allowTextCommands: false,
						hasControlCommand: false,
						commandAuthorized: false
					}
				});
				const effectiveWasMentioned = mentionDecision.effectiveWasMentioned || shouldBypassMention;
				msg.groupMention = {
					wasMentioned: effectiveWasMentioned,
					requireMention
				};
				if (!shouldBypassMention && requireMention && mentionDecision.shouldSkip) {
					if (deferMissingMention) {
						logVerbose(`Deferring group mention skip until audio preflight completes in ${conversationId}`);
						return {
							shouldProcess: false,
							needsMentionText: true
						};
					}
					const accountId = inboundPolicy.account.accountId;
					if (!groupDropWarned.check(JSON.stringify([
						accountId,
						conversationId,
						"no mention"
					]))) {
						const groupsPath = resolveWhatsAppGroupsConfigPath({
							cfg,
							accountId
						});
						params.replyLogger.warn({
							conversationId,
							accountId,
							groupsPath
						}, `WhatsApp group ${conversationId}: skipping messages without a mention. Mention patterns can be derived from the agent identity name. Use /activation always for this session, or set ${groupsPath}[${JSON.stringify(conversationId)}].requireMention=false for the default. Preserve existing groups entries; when adding the first groups map, include "*": {} to keep other chats admitted.`);
					}
					const pendingHistoryBody = mentionText === void 0 ? void 0 : formatAudioTranscriptForAgent(mentionText);
					return skipGroupMessageAndStoreHistory(`Group message stored for context (no mention detected) in ${conversationId}`, pendingHistoryBody);
				}
				return { shouldProcess: true };
			};
			let gating = await applyGroupGating(void 0, hasAudioBody && Boolean(msg.payload.media?.path));
			if (!gating.shouldProcess && "needsMentionText" in gating && gating.needsMentionText === true) {
				await runAudioPreflightOnce();
				gating = await applyGroupGating(typeof preflightAudioTranscript === "string" ? preflightAudioTranscript : void 0);
			}
			if (!gating.shouldProcess) {
				await clearPreDispatchReaction();
				return;
			}
		}
		if (configuredRoute.bindingResolution) {
			const ensured = await ensureConfiguredBindingRouteReady({
				cfg,
				bindingResolution: configuredRoute.bindingResolution
			});
			if (!ensured.ok) {
				params.replyLogger.warn(`whatsapp: configured ACP binding unavailable for conversation ${configuredRoute.bindingResolution.record.conversation.conversationId}: ${ensured.error}`);
				await clearPreDispatchReaction();
				return;
			}
		}
		if (recordAcceptedConfiguredGroupRoute && !configuredRoute.bindingResolution) {
			recordAcceptedConfiguredGroupRoute();
			recordAcceptedConfiguredGroupRoute = null;
		}
		await runAudioPreflightOnce();
		const broadcastGroup = recoveredBroadcast ?? resolveBroadcast();
		const hasBroadcastTargets = broadcastGroup !== void 0;
		if (hasBroadcastTargets && statusReactionController) await clearPreDispatchReaction();
		if (hasBroadcastTargets && !canRunEarlyAudioPreflight) await transcribeAudioOnce();
		if (broadcastGroup) {
			const broadcastAckAlreadySent = conversationKind !== "group" && (ackAlreadySent || Boolean(statusReactionController));
			whatsappInboundLog.info(`Broadcasting message to ${broadcastGroup.agents.length} agents (${broadcastGroup.strategy})`);
			using snapshot = admission.conversation.kind === "group" && !editHistory ? snapshotHistory() : void 0;
			const text = [msg.payload.body, preflightAudioTranscript].filter(Boolean).join("\n");
			await runGroupThread({
				cfg,
				group: broadcastGroup,
				channel: "whatsapp",
				accountId: route.accountId,
				peerId,
				messageId: msg.event.id,
				text,
				mentionedAgentIds: recoveredBroadcast?.mentionGating ? resolveGroupThreadMentionFacts({
					cfg,
					channel: "whatsapp",
					peerId,
					text
				})?.mentionedAgentIds : void 0,
				onError: (err, turn) => {
					whatsappInboundLog.error(`Broadcast agent ${turn.agentId} failed: ${formatError(err)}`);
				},
				runTurn: async (turn) => {
					const agentRoute = broadcastRoute(turn.agentId);
					return processForRoute(cfg, msg, agentRoute, groupHistoryKey, {
						groupHistory: turn.round === 1 ? editHistory ?? snapshot ?? null : null,
						...preflightAudioTranscript !== void 0 ? { preflightAudioTranscript } : {},
						...broadcastAckAlreadySent || turn.round > 1 ? { ackAlreadySent: true } : {},
						...ackReaction && conversationKind !== "group" && turn.round === 1 ? { ackReaction } : {}
					});
				}
			});
			return;
		}
		recordAcceptedConfiguredGroupRoute?.();
		await processForRoute(cfg, msg, route, groupHistoryKey, {
			groupHistory: editHistory,
			...preflightAudioTranscript !== void 0 ? { preflightAudioTranscript } : {},
			...ackAlreadySent ? { ackAlreadySent: true } : {},
			...ackReaction ? { ackReaction } : {},
			...statusReactionController ? { statusReactionController } : {}
		});
	};
}
// extensions/whatsapp/src/auto-reply/monitor.ts
function isNonRetryableWebCloseStatus(statusCode) {
	return statusCode === 440;
}
function isNoListenerReconnectError(lastError) {
	return typeof lastError === "string" && /No active WhatsApp Web listener/i.test(lastError);
}
function normalizeReconnectAccountId(accountId) {
	return (accountId ?? "").trim() || "default";
}
function isRetryableAuthUnstableError(error) {
	return error instanceof WhatsAppAuthUnstableError || typeof error === "object" && error !== null && "code" in error && error.code === "whatsapp-auth-unstable";
}
const DEFAULT_TRANSPORT_TIMEOUT_MS = 3e5;
async function monitorWebChannel(verbose, listenerFactory = attachWebInboxToSocket, keepAlive = true, replyResolver, runtime = defaultRuntime, abortSignal, tuning = {}) {
	const activeReplyResolver = replyResolver ?? (await import("./reply-resolver.runtime-Byxo9w3l.mjs")).getReplyFromConfig;
	const runId = newConnectionId();
	const replyLogger = getChildLogger({
		module: "web-auto-reply",
		runId
	});
	const heartbeatLogger = getChildLogger({
		module: "web-heartbeat",
		runId
	});
	const reconnectLogger = getChildLogger({
		module: "web-reconnect",
		runId
	});
	const { cfg, account } = resolveWebMonitorConfigSnapshot({
		cfg: getRuntimeConfig(),
		accountId: tuning.accountId
	});
	const loadCurrentMonitorConfig = () => resolveWebMonitorConfigSnapshot({
		cfg: getRuntimeConfig(),
		accountId: account.accountId
	}).cfg;
	const maxMediaBytes = resolveWhatsAppMediaMaxBytes(account);
	const heartbeatSeconds = resolveHeartbeatSeconds(tuning.heartbeatSeconds);
	const reconnectPolicy = resolveReconnectPolicy(tuning.reconnect);
	const socketTiming = resolveWhatsAppSocketTiming(tuning.socketTiming);
	const groupHistoryLimit = resolvePromptHistoryLimit(account.historyLimit ?? cfg.channels?.whatsapp?.historyLimit ?? cfg.messages?.groupChat?.historyLimit);
	const groupHistories = /* @__PURE__ */ new Map();
	const groupMemberNames = /* @__PURE__ */ new Map();
	const groupMetadataCache = /* @__PURE__ */ new Map();
	const recentMessageKeys = /* @__PURE__ */ new Map();
	const baileysGroupMetaCache = /* @__PURE__ */ new Map();
	const sleep = tuning.sleep ?? ((ms, signal) => sleepWithAbort$1(ms, signal ?? abortSignal));
	const stopRequested = () => abortSignal?.aborted === true;
	const currentMaxListeners = process.getMaxListeners?.() ?? 10;
	if (process.setMaxListeners && currentMaxListeners < 50) process.setMaxListeners(50);
	let sigintStop = false;
	const handleSigint = () => {
		sigintStop = true;
	};
	process.once("SIGINT", handleSigint);
	const transportTimeoutMs = tuning.transportTimeoutMs ?? DEFAULT_TRANSPORT_TIMEOUT_MS;
	const messageTimeoutMs = tuning.messageTimeoutMs ?? 18e5;
	const appendReplyMaxAgeMs = Math.min(Math.max(messageTimeoutMs, 6e4), WHATSAPP_APPEND_REPLY_MAX_AGE_MS);
	const watchdogCheckMs = tuning.watchdogCheckMs ?? 6e4;
	const controller = new WhatsAppConnectionController({
		accountId: account.accountId,
		authDir: account.authDir,
		verbose,
		keepAlive,
		heartbeatSeconds,
		transportTimeoutMs,
		messageTimeoutMs,
		watchdogCheckMs,
		reconnectPolicy,
		socketTiming,
		abortSignal,
		sleep,
		isNonRetryableStatus: isNonRetryableWebCloseStatus
	});
	const statusController = createWebChannelStatusController(tuning.statusSink);
	statusController.emit();
	try {
		while (true) {
			if (stopRequested()) break;
			const connectionId = newConnectionId();
			const shouldDebounce = (msg) => shouldDebounceTextInbound({
				text: msg.payload.commandBody ?? msg.payload.body,
				cfg,
				hasMedia: Boolean(msg.payload.media?.path || msg.payload.media?.type),
				allowDebounce: !(msg.payload.location || msg.quote?.id || msg.quote?.body)
			});
			let connection;
			try {
				connection = await controller.openConnection({
					connectionId,
					getMessage: async (key) => key.id && key.remoteJid ? readWhatsAppBaileysCacheEntry(recentMessageKeys, `${key.remoteJid}:${key.id}`) : void 0,
					cachedGroupMetadata: async (jid) => {
						const meta = readWhatsAppBaileysCacheEntry(baileysGroupMetaCache, jid);
						return meta?.participants?.length ? meta : void 0;
					},
					createListener: async ({ sock, connection: connectionLocal }) => {
						const pluginChannelRuntime = tuning.channelRuntime;
						const onMessage = createWebOnMessageHandler({
							cfg,
							loadConfig: loadCurrentMonitorConfig,
							verbose,
							connectionId,
							maxMediaBytes,
							groupHistoryLimit,
							groupHistories,
							groupMemberNames,
							backgroundTasks: connectionLocal.backgroundTasks,
							replyResolver: activeReplyResolver,
							replyLogger,
							buildContext: pluginChannelRuntime.inbound.buildContext,
							dispatchReplyFromConfig: pluginChannelRuntime?.reply?.dispatchReplyFromConfig,
							onDirectDispatch: () => statusController.noteDirectDispatch()
						});
						return await (listenerFactory ?? attachWebInboxToSocket)({
							cfg,
							loadConfig: loadCurrentMonitorConfig,
							verbose,
							accountId: account.accountId,
							authDir: account.authDir,
							mediaMaxMb: account.mediaMaxMb,
							selfChatMode: account.selfChatMode,
							sendReadReceipts: account.sendReadReceipts,
							socketTiming,
							debounceMs: tuning.debounceMs,
							appendReplyMaxAgeMs,
							shouldDebounce,
							socketRef: controller.socketRef,
							shouldRetryDisconnect: () => !sigintStop && controller.shouldRetryDisconnect(),
							disconnectRetryPolicy: reconnectPolicy,
							disconnectRetryAbortSignal: controller.getDisconnectRetryAbortSignal(),
							groupMetadataCache,
							recentMessageKeys,
							baileysGroupMetaCache,
							receiveGroupRevokes: true,
							onMessage: async (msg) => {
								const inboundAt = Date.now();
								controller.noteInbound(inboundAt);
								statusController.noteInbound(inboundAt);
								await onMessage(msg);
							},
							onPendingWorkChanged: (pendingWorkCount, at) => {
								statusController.noteBusy(pendingWorkCount > 0, at);
							},
							sock
						});
					},
					onHeartbeat: (snapshot) => {
						const authAgeMs = getWebAuthAgeMs(account.authDir);
						const minutesSinceLastMessage = snapshot.lastInboundAt ? Math.floor((Date.now() - snapshot.lastInboundAt) / 6e4) : null;
						const logData = {
							connectionId: snapshot.connectionId,
							reconnectAttempts: snapshot.reconnectAttempts,
							messagesHandled: snapshot.handledMessages,
							lastInboundAt: snapshot.lastInboundAt,
							lastTransportActivityAt: snapshot.lastTransportActivityAt,
							authAgeMs,
							uptimeMs: snapshot.uptimeMs,
							...minutesSinceLastMessage !== null && minutesSinceLastMessage > 30 ? { minutesSinceLastMessage } : {}
						};
						statusController.noteTransportActivity(snapshot.lastTransportActivityAt, authAgeMs);
						if (minutesSinceLastMessage && minutesSinceLastMessage > 30) heartbeatLogger.warn(logData, "⚠️ web gateway heartbeat - no messages in 30+ minutes");
						else heartbeatLogger.info(logData, "web gateway heartbeat");
					},
					onWatchdogTimeout: (snapshot) => {
						const now = Date.now();
						const transportSilentMs = now - snapshot.lastTransportActivityAt;
						const appBaselineAt = snapshot.lastInboundAt ?? snapshot.startedAt;
						const minutesSinceTransportActivity = Math.floor(transportSilentMs / 6e4);
						const minutesSinceAppActivity = Math.floor((now - appBaselineAt) / 6e4);
						const watchdogReason = transportSilentMs > transportTimeoutMs ? "transport-inactive" : "app-silent";
						statusController.noteWatchdogStale();
						heartbeatLogger.warn({
							connectionId: snapshot.connectionId,
							watchdogReason,
							minutesSinceTransportActivity,
							minutesSinceAppActivity,
							lastInboundAt: snapshot.lastInboundAt ? new Date(snapshot.lastInboundAt) : null,
							lastTransportActivityAt: new Date(snapshot.lastTransportActivityAt),
							messagesHandled: snapshot.handledMessages
						}, "WhatsApp watchdog timeout detected - forcing reconnect");
						whatsappHeartbeatLog.warn(`WhatsApp watchdog timeout (${watchdogReason}) - restarting connection`);
					}
				});
			} catch (error) {
				const setupDecision = controller.resolveSetupErrorDecision(error);
				if (setupDecision === "aborted") {
					await controller.shutdown();
					break;
				}
				const authError = !setupDecision && isRetryableAuthUnstableError(error) ? error : void 0;
				if (!setupDecision && !authError) throw error;
				const decision = setupDecision ?? controller.consumeReconnectAttempt();
				const normalized = setupDecision?.normalized;
				const setup5xx = isWhatsApp5xx(normalized?.statusCode);
				const detail = setup5xx ? setupFailureDetail(error) : void 0;
				const setupStatus = `status ${normalized?.statusLabel}${detail ? `: ${detail}` : ""}`;
				statusController.noteReconnectAttempts(decision.reconnectAttempts);
				statusController.noteClose({
					...normalized ? { statusCode: normalized.statusCode } : {},
					error: detail ?? (setupDecision ? formatError(error) : authError?.message),
					reconnectAttempts: decision.reconnectAttempts,
					healthState: decision.healthState
				});
				const logData = {
					connectionId,
					...normalized ? { status: normalized.statusLabel } : {},
					...detail ? { error: detail } : {},
					reconnectAttempts: decision.reconnectAttempts
				};
				if (decision.action === "stop") {
					if (decision.healthState === "stopped") reconnectLogger.warn({
						...logData,
						maxAttempts: reconnectPolicy.maxAttempts
					}, normalized ? "web reconnect: setup status error; max attempts reached" : "web reconnect: auth state stayed unstable; max attempts reached");
					else reconnectLogger.warn(logData, "web reconnect: non-retryable setup status; stopping monitor");
					if (!normalized) runtime.error(`WhatsApp auth state is still stabilizing after ${decision.reconnectAttempts}/${reconnectPolicy.maxAttempts} attempts. Stopping web monitoring.`);
					else if (decision.healthState === "logged-out") runtime.error(`WhatsApp session logged out during setup. Run \`${formatCliCommand("openclaw channels login --channel whatsapp")}\` to relink.`);
					else if (decision.healthState === "conflict") runtime.error(`WhatsApp Web connection closed during setup (status ${normalized.statusLabel}: session conflict). Resolve conflicting WhatsApp Web sessions, then restart the channel. To force a fresh QR, run \`${formatCliCommand("openclaw channels logout --channel whatsapp")}\` before \`${formatCliCommand("openclaw channels login --channel whatsapp")}\`. Stopping web monitoring.`);
					else runtime.error(`WhatsApp Web connection closed during setup (${setupStatus}) after ${decision.reconnectAttempts}/${reconnectPolicy.maxAttempts} attempts. ` + (setup5xx ? "Restart the channel and check the disconnect reason if it fails again." : `Relink with \`${formatCliCommand("openclaw channels login --channel whatsapp")}\` if the issue persists.`));
					await controller.shutdown();
					break;
				}
				reconnectLogger.info({
					...logData,
					delayMs: decision.delayMs
				}, normalized ? "web reconnect: setup status error; retrying" : "web reconnect: auth state still stabilizing during inbox attach; retrying");
				runtime.error(normalized ? `WhatsApp Web connection closed during setup (${setupStatus}). Retry ${decision.reconnectAttempts}/${reconnectPolicy.maxAttempts || "∞"} in ${formatDurationPrecise(decision.delayMs ?? 0)}.` : `WhatsApp auth state is still stabilizing. Retry ${decision.reconnectAttempts}/${reconnectPolicy.maxAttempts || "∞"} for inbox attach in ${formatDurationPrecise(decision.delayMs ?? 0)}.`);
				try {
					await controller.waitBeforeRetry(decision.delayMs ?? 0);
				} catch {
					break;
				}
				continue;
			}
			statusController.noteConnected();
			const approvalContextLease = registerChannelRuntimeContext({
				channelRuntime: tuning.channelRuntime,
				channelId: "whatsapp",
				accountId: account.accountId,
				capability: CHANNEL_APPROVAL_NATIVE_RUNTIME_CONTEXT_CAPABILITY,
				context: { accountId: account.accountId },
				abortSignal
			});
			controller.setUnhandledRejectionCleanup(registerUnhandledRejectionHandler((reason) => {
				if (!isLikelyWhatsAppCryptoError(reason)) return false;
				const errorStr = formatError(reason);
				reconnectLogger.warn({
					connectionId: connection.connectionId,
					error: errorStr
				}, "web reconnect: unhandled rejection from WhatsApp socket; forcing reconnect");
				controller.forceClose({
					status: 499,
					isLoggedOut: false,
					error: reason
				});
				return true;
			}));
			const { e164: selfE164 } = readWebSelfId(account.authDir);
			const connectRoute = resolveAgentRoute({
				cfg,
				channel: "whatsapp",
				accountId: account.accountId
			});
			const normalizedAccountId = normalizeReconnectAccountId(account.accountId);
			const connectionNotice = {
				sessionKey: connectRoute.sessionKey,
				contextKey: `whatsapp:connection:${normalizedAccountId}`,
				replace: true
			};
			enqueueSystemEvent(`WhatsApp gateway connected${selfE164 ? ` as ${selfE164}` : ""}.`, connectionNotice);
			const drainDeliveries = (mode) => {
				drainPendingDeliveries({
					drainKey: `whatsapp:${normalizedAccountId}`,
					logLabel: `WhatsApp ${mode} drain`,
					cfg,
					log: reconnectLogger,
					selectEntry: (entry) => ({
						match: entry.channel === "whatsapp" && normalizeReconnectAccountId(entry.accountId) === normalizedAccountId,
						bypassBackoff: mode === "reconnect" && (entry.connectionRetryAt !== void 0 || isNoListenerReconnectError(entry.lastError))
					})
				}).catch((err) => {
					reconnectLogger.warn({
						connectionId: connection.connectionId,
						error: String(err)
					}, `${mode} drain failed`);
				});
			};
			drainDeliveries("reconnect");
			const periodicDrainInterval = setInterval(() => drainDeliveries("periodic"), 3e4);
			const inboundPolicy = resolveWhatsAppInboundPolicy({
				cfg,
				accountId: account.accountId,
				selfE164: selfE164 ?? null
			});
			let groupScope;
			if (inboundPolicy.groupPolicy === "disabled") groupScope = "groups disabled by groupPolicy";
			else if (inboundPolicy.groupPolicy === "allowlist" && !inboundPolicy.groupAllowFrom.length) groupScope = "group inbound blocked by empty groupPolicy allowlist";
			else {
				const groups = inboundPolicy.account.groups ?? {};
				if (Object.keys(groups).length === 0) groupScope = `all groups; ${inboundPolicy.groupPolicy === "allowlist" ? "sender allowlist configured" : "no group allowlist configured"}`;
				else if (Object.hasOwn(groups, "*")) groupScope = "all groups; wildcard configured";
				else {
					const explicitGroupCount = Object.keys(groups).length;
					groupScope = `${explicitGroupCount} configured ${explicitGroupCount === 1 ? "group" : "groups"}`;
				}
			}
			whatsappLog.info(`Listening for WhatsApp inbound messages (DM + ${groupScope}).`);
			if (process.stdout.isTTY || process.stderr.isTTY) whatsappLog.raw("Ctrl+C to stop.");
			if (!keepAlive) {
				clearInterval(periodicDrainInterval);
				approvalContextLease?.dispose();
				await controller.shutdown();
				return;
			}
			const reason = await controller.waitForClose().finally(() => {
				clearInterval(periodicDrainInterval);
				approvalContextLease?.dispose();
			});
			if (stopRequested() || sigintStop || reason === "aborted") {
				await controller.shutdown();
				break;
			}
			const decision = controller.resolveCloseDecision(reason);
			if (decision === "aborted") {
				await controller.shutdown();
				break;
			}
			statusController.noteReconnectAttempts(controller.getReconnectAttempts());
			reconnectLogger.info({
				connectionId: connection.connectionId,
				status: decision.normalized.statusLabel,
				loggedOut: decision.normalized.isLoggedOut,
				reconnectAttempts: decision.reconnectAttempts,
				error: decision.normalized.errorText
			}, "web reconnect: connection closed");
			enqueueSystemEvent(`WhatsApp gateway disconnected (status ${decision.normalized.statusLabel})`, connectionNotice);
			if (decision.action === "stop") {
				await controller.closeCurrentConnection();
				statusController.noteClose({
					statusCode: decision.normalized.statusCode,
					loggedOut: decision.normalized.isLoggedOut,
					error: decision.normalized.errorText,
					reconnectAttempts: decision.reconnectAttempts,
					healthState: decision.healthState
				});
				if (decision.healthState === "logged-out") runtime.error(`WhatsApp session logged out. Run \`${formatCliCommand("openclaw channels login --channel whatsapp")}\` to relink.`);
				else if (decision.healthState === "conflict") {
					reconnectLogger.warn({
						connectionId: connection.connectionId,
						status: decision.normalized.statusLabel,
						error: decision.normalized.errorText
					}, "web reconnect: non-retryable close status; stopping monitor");
					runtime.error(`WhatsApp Web connection closed (status ${decision.normalized.statusLabel}: session conflict). Resolve conflicting WhatsApp Web sessions, then restart the channel. To force a fresh QR, run \`${formatCliCommand("openclaw channels logout --channel whatsapp")}\` before \`${formatCliCommand("openclaw channels login --channel whatsapp")}\`. Stopping web monitoring.`);
				} else {
					reconnectLogger.warn({
						connectionId: connection.connectionId,
						status: decision.normalized.statusLabel,
						reconnectAttempts: decision.reconnectAttempts,
						maxAttempts: reconnectPolicy.maxAttempts
					}, "web reconnect: max attempts reached; continuing in degraded mode");
					runtime.error(`WhatsApp Web reconnect: max attempts reached (${decision.reconnectAttempts}/${reconnectPolicy.maxAttempts}). Stopping web monitoring.`);
				}
				await controller.shutdown();
				break;
			}
			const isWatchdogRecoveryReconnect = decision.normalized.error === WHATSAPP_WATCHDOG_TIMEOUT_ERROR;
			statusController.noteClose({
				statusCode: decision.normalized.statusCode,
				error: decision.normalized.errorText,
				reconnectAttempts: decision.reconnectAttempts,
				healthState: decision.healthState,
				watchdogRecovery: isWatchdogRecoveryReconnect
			});
			reconnectLogger.info({
				connectionId: connection.connectionId,
				status: decision.normalized.statusLabel,
				reconnectAttempts: decision.reconnectAttempts,
				maxAttempts: reconnectPolicy.maxAttempts || "unlimited",
				delayMs: decision.delayMs
			}, "web reconnect: scheduling retry");
			const reconnectMessage = isWatchdogRecoveryReconnect ? `WhatsApp Web watchdog is recovering a stale connection (status ${decision.normalized.statusLabel}). Retry ${decision.reconnectAttempts}/${reconnectPolicy.maxAttempts || "∞"} in ${formatDurationPrecise(decision.delayMs ?? 0)}.` : `WhatsApp Web connection closed (status ${decision.normalized.statusLabel}). Retry ${decision.reconnectAttempts}/${reconnectPolicy.maxAttempts || "∞"} in ${formatDurationPrecise(decision.delayMs ?? 0)}… (${decision.normalized.errorText})`;
			if (isWatchdogRecoveryReconnect) runtime.log(warn(reconnectMessage));
			else runtime.error(reconnectMessage);
			await controller.closeCurrentConnection();
			try {
				await controller.waitBeforeRetry(decision.delayMs ?? 0);
			} catch {
				break;
			}
		}
	} finally {
		statusController.markStopped();
		process.removeListener("SIGINT", handleSigint);
		await controller.shutdown();
	}
}
export { monitorWebInbox as n, resetWebInboundDedupe as r, monitorWebChannel as t };
