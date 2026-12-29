import { d as resolveSlackMarkdownOptions, o as resolveDefaultSlackAccountId } from "./accounts-EaPP0fFY.mjs";
import { A as countSlackTextUtf8Bytes, C as qualifySlackRoutePeerId, Kt as normalizeSlackAllowOwnerEntry, M as truncateSlackTextByUtf8Bytes, Ot as normalizeSlackOutboundText, St as SLACK_EDIT_TEXT_MAX_BYTES, Tt as SLACK_TEXT_LIMIT, Xt as resolveSlackUserAllowed, Yt as resolveSlackUserAllowListForTeam, b as formatSlackError, it as buildSlackCompleteBlocksFallbackText, j as truncateSlackText, kt as escapeSlackMrkdwn, rt as buildSlackBlocksFallbackText, st as hasSlackNativeDataBlock, x as getSlackWebApiErrorData, z as SLACK_SESSION_LINK_ACTION_ID } from "./probe-CxfqU0JR.mjs";
import { a as emitSlackMessageSentHooks, i as sanitizeSlackMonitorReplyPayload, n as deliverReplies, t as createSlackReplyDeliveryPlan } from "./replies-BQhvstrA.mjs";
import { c as resolveSlackReplyRenderPlan, i as prepareSlackReply, o as resolveSlackReplyBlocks } from "./reply-blocks-CtnCm8fB.mjs";
import { a as clearSlackThreadFailureNotice, c as hasSlackThreadParticipation, d as recordSlackThreadParticipation, f as buildSlackNativeDataDeliveryPlan, l as hasSlackThreadParticipationWithPersistence, s as hasSlackThreadFailureNotice, t as sendMessageSlack, u as recordSlackThreadFailureNotice, x as hasSlackMessageIdentity } from "./send-bhs1T1gW.mjs";
import { n as resolveSlackReplyThreadTs } from "./thread-ts-47Au2-Yn.mjs";
import { A as startSlackStream, C as resolveSlackCommandIngress, D as appendSlackStream, E as SlackStreamNotDeliveredError, F as buildSlackAssistantThreadMetadata, I as readSlackAssistantThreadContext, L as resolveSlackCommandSource, N as normalizeSlackChannelType, O as discardSlackStreamPendingText, P as resolveSlackChatType, R as stripSlackMentionsForCommandDetection, S as authorizeSlackBotRoomMessage, T as SlackStreamMessageTooLongError, _ as slackInboundLog, a as resolveSlackRoomContextHints, c as authorizeSlackDirectMessage, d as registerSlackSessionRun, f as resolveSlackThreadContext, g as resolveSlackTimestampMs, h as resolveSlackThreadStarter, i as normalizeSlackAppContextEntities, j as stopSlackStream, k as markSlackStreamFallbackDelivered, l as resolveSlackRoutingContext, m as resolveSlackThreadHistory, p as resolveSlackChannelHistory, r as isSlackAppContext, u as hasAddressedSlackSessionRun, v as trackSlackDraftMessage, w as resolveSlackEffectiveAllowFrom, x as slackBatch } from "./monitor-HXtE3TDA.mjs";
import { d as readLruMapEntry, f as writeLruMapEntry, l as getOrCreateWeakOwnerMap, t as createSlackLookupClient } from "./client-zQIOzq2i.mjs";
import { A as resolveSlackMessageText, C as formatSlackFileReference, a as editSlackRenderedMessage, d as reactSlackMessage, i as editSlackMessage, j as buildSlackEditTextPayload, m as removeSlackReaction, n as deleteSlackMessage } from "./actions-BZBqVEzh.mjs";
import { n as formatSlackTarget } from "./target-parsing-qS24bbam.mjs";
import { n as resolveSlackChannelConfig } from "./policy-BjeAZ7uR.mjs";
import { asOptionalRecord, normalizeLowercaseStringOrEmpty, normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
import { resolveMarkdownTableMode } from "openclaw/plugin-sdk/markdown-table-runtime";
import { resolveInboundLastRouteSessionKey } from "openclaw/plugin-sdk/routing";
import { buildChannelProgressDraftLine, buildChannelProgressDraftLineForEntry, compactChannelProgressDraftLine, createChannelMessageReplyPipeline, createChannelProgressDraftCompositor, createChannelProgressWorkCounter, createDraftStreamLoop, createFinalizableDraftLifecycle, createLivePreviewLifecycle, createMessageReceiptFromOutboundResults, resolveAgentOutboundIdentity, resolveChannelMessageSourceReplyDeliveryMode, resolveChannelProgressDraftConfig, resolveChannelProgressDraftMaxLineChars, resolveChannelProgressDraftMaxLines, resolveChannelStreamingBlockEnabled, resolveChannelStreamingPreviewToolProgress, selectPlanChecklistSteps } from "openclaw/plugin-sdk/channel-outbound";
import { createLazyRuntimeModule } from "openclaw/plugin-sdk/lazy-runtime";
import { danger, logVerbose, shouldLogVerbose, warn } from "openclaw/plugin-sdk/runtime-env";
import { sanitizeAssistantVisibleText, stripInlineDirectiveTagsForDelivery } from "openclaw/plugin-sdk/text-chunking";
import { stripImplicitReplyToId } from "openclaw/plugin-sdk/reply-reference";
import { normalizeStringEntriesLower } from "openclaw/plugin-sdk/string-normalization-runtime";
import { resolvePromptHistoryLimit } from "openclaw/plugin-sdk/number-runtime";
import { buildTtsSupplementMediaPayload, getReplyPayloadTtsSupplement, isHostNoticePayload, isReplyPayloadNonTerminalToolErrorWarning, isReplyPayloadTerminalContent, resolveSendableOutboundReplyParts } from "openclaw/plugin-sdk/reply-payload";
import { truncateUtf16Safe } from "openclaw/plugin-sdk/text-utility-runtime";
import { hash } from "node:crypto";
import { WebAPIRateLimitedError } from "@slack/web-api";
import { resolveChannelImplicitMentions } from "openclaw/plugin-sdk/channel-ingress-runtime";
import { formatErrorMessage, toErrorObject } from "openclaw/plugin-sdk/error-runtime";
import { mimeTypeFromFilePath, normalizeMimeType } from "openclaw/plugin-sdk/media-mime";
import fs from "node:fs/promises";
import { runTasksWithConcurrency } from "openclaw/plugin-sdk/concurrency-runtime";
import { filterSupplementalContextItems, resolvePinnedMainDmOwnerFromAllowlist, shouldIncludeSupplementalContext } from "openclaw/plugin-sdk/security-runtime";
import { ensureConfiguredBindingRouteReady, resolveConversationLabel } from "openclaw/plugin-sdk/conversation-runtime";
import { formatChannelMediaLimitExceeded } from "openclaw/plugin-sdk/media-store";
import { mergePairLoopGuardConfig } from "openclaw/plugin-sdk/pair-loop-guard-runtime";
import { buildMentionRegexes, classifyChannelInboundEvent, dispatchChannelInboundTurn, formatInboundEnvelope, formatInboundMediaUnavailableText, hasVisibleInboundReplyDispatch, isGroupThreadRouteExclusive, matchesMentionWithExplicit, projectChannelCommandText, readAgentRunTerminalOutcome, resolveEnvelopeFormatOptions, resolveGroupThreadConfig, resolveGroupThreadMentionFacts, resolveInboundMentionDecision, resolveUnmentionedGroupInboundPolicy, toInboundMediaFactsWithMetadata } from "openclaw/plugin-sdk/channel-inbound";
import { getSessionEntryAsync, readSessionUpdatedAtAsync, resolveChannelResetConfig, resolveStorePath } from "openclaw/plugin-sdk/session-store-runtime";
import { enqueueRoutedSystemEvent } from "openclaw/plugin-sdk/system-event-runtime";
import { getGlobalHookRunner } from "openclaw/plugin-sdk/plugin-runtime";
import { resolveHumanDelayConfig } from "openclaw/plugin-sdk/agent-runtime";
import { resolveGatewayPublicOrigin } from "openclaw/plugin-sdk/config-contracts";
import { buildControlUiSessionPath } from "openclaw/plugin-sdk/session-discussion";
import { createStatusReactionController, logAckFailure, logTypingFailure, resolveAckReaction, shouldAckReaction } from "openclaw/plugin-sdk/channel-feedback";
import { hasControlCommand } from "openclaw/plugin-sdk/command-detection";
import { isAbortRequestText } from "openclaw/plugin-sdk/command-primitives-runtime";
import { normalizeCommandBody, shouldHandleTextCommands } from "openclaw/plugin-sdk/command-surface";
import { resolveChannelContextVisibilityMode } from "openclaw/plugin-sdk/context-visibility-runtime";
import { DEFAULT_GROUP_HISTORY_LIMIT, buildHistoryContextFromEntries, buildInboundHistoryFromEntries } from "openclaw/plugin-sdk/reply-history";
import { createChannelPreflightAudio, formatAudioTranscriptForAgent } from "openclaw/plugin-sdk/media-understanding-runtime";
// extensions/slack/src/stream-size.ts
const SLACK_STREAM_MESSAGE_BUDGET_UNITS = 10500;
const SLACK_STREAM_MESSAGE_ROW_BUDGET_UNITS = 7e3;
const SLACK_STREAM_MESSAGE_TEXT_BUDGET_UNITS = 9600;
const SLACK_PLAN_BLOCK_UNITS = 58;
const SLACK_TASK_ROW_UNITS = 49;
const SLACK_RICH_FIELD_UNITS = 132;
const SLACK_TEXT_EMOJI_UNITS = 20;
const SLACK_RICH_TEXT_EMOJI_UNITS = 80;
const EMOJI_RE = /\p{Extended_Pictographic}/u;
const SLACK_STREAM_MESSAGE_MAX_AGE_MS = 48e4;
const SLACK_STREAM_MESSAGE_BUDGET = {
	units: SLACK_STREAM_MESSAGE_BUDGET_UNITS,
	rowUnits: SLACK_STREAM_MESSAGE_ROW_BUDGET_UNITS,
	textUnits: SLACK_STREAM_MESSAGE_TEXT_BUDGET_UNITS,
	tasks: 50
};
function countSlackJsonStringUnits(text) {
	const value = text ?? "";
	let units = 0;
	for (let index = 0; index < value.length; index += 1) {
		const code = value.charCodeAt(index);
		units += code >= 128 || code < 32 ? 6 : code === 34 || code === 92 || code === 47 ? 2 : 1;
	}
	return units;
}
function countSlackRichTextUnits(text) {
	let units = 0;
	for (const char of text ?? "") units += EMOJI_RE.test(char) ? SLACK_RICH_TEXT_EMOJI_UNITS : countSlackJsonStringUnits(char);
	return units;
}
function countSlackTextUnits(text) {
	let units = 0;
	for (const char of text ?? "") units += EMOJI_RE.test(char) ? SLACK_TEXT_EMOJI_UNITS : 1;
	return units;
}
function appendRichField(current, text) {
	const units = countSlackRichTextUnits(text);
	return units === 0 ? current : current + (current === 0 ? SLACK_RICH_FIELD_UNITS : 0) + units;
}
var SlackStreamMessageLedger = class SlackStreamMessageLedger {
	constructor(taskLimit = 50) {
		this.rows = /* @__PURE__ */ new Map();
		this.text = 0;
		this.startedAt = Date.now();
		this.taskLimit = Math.max(1, Math.min(Math.floor(taskLimit), 50));
	}
	get expiring() {
		return Date.now() - this.startedAt >= SLACK_STREAM_MESSAGE_MAX_AGE_MS;
	}
	get size() {
		return this.rowSize + this.text;
	}
	get rowSize() {
		if (this.planTitle === void 0 && this.rows.size === 0) return 0;
		let total = SLACK_PLAN_BLOCK_UNITS + (this.planTitle ?? 0);
		for (const row of this.rows.values()) total += row.task + row.details + row.output;
		return total;
	}
	get textSize() {
		return this.text;
	}
	get taskCount() {
		return this.rows.size;
	}
	get isEmpty() {
		return this.rows.size === 0 && this.planTitle === void 0 && this.text === 0;
	}
	hasTask(id) {
		return this.rows.has(id);
	}
	fresh() {
		return new SlackStreamMessageLedger(this.taskLimit);
	}
	clone() {
		const copy = new SlackStreamMessageLedger(this.taskLimit);
		for (const [id, row] of this.rows) copy.rows.set(id, { ...row });
		copy.planTitle = this.planTitle;
		copy.text = this.text;
		return copy;
	}
	recordText(text) {
		this.text += countSlackTextUnits(text);
	}
	recordChunk(chunk) {
		if (chunk.type === "plan_update") {
			this.planTitle = countSlackJsonStringUnits(chunk.title);
			return;
		}
		if (chunk.type === "markdown_text") {
			this.text += countSlackTextUnits(chunk.text);
			return;
		}
		if (chunk.type !== "task_update") return;
		const row = this.rows.get(chunk.id) ?? {
			task: 0,
			details: 0,
			output: 0
		};
		row.task = SLACK_TASK_ROW_UNITS + countSlackJsonStringUnits(chunk.id) + countSlackJsonStringUnits(chunk.title);
		row.details = appendRichField(row.details, chunk.details);
		row.output = appendRichField(row.output, chunk.output);
		this.rows.set(chunk.id, row);
	}
	record(update) {
		this.recordText(update.text);
		for (const chunk of update.chunks ?? []) this.recordChunk(chunk);
	}
};
function planSlackStreamUpdateFit(ledger, update, budget = SLACK_STREAM_MESSAGE_BUDGET) {
	const empty = ledger.isEmpty;
	const base = ledger.clone();
	const incoming = [];
	for (const chunk of update.chunks ?? []) if (chunk.type === "task_update" && !ledger.hasTask(chunk.id)) incoming.push(chunk);
	else base.recordChunk(chunk);
	const textUnits = countSlackTextUnits(update.text);
	const textFits = textUnits === 0 || empty || base.size + textUnits <= budget.units && base.textSize + textUnits <= budget.textUnits;
	if (textFits) base.recordText(update.text);
	const admittedTaskIds = /* @__PURE__ */ new Set();
	const deferredTaskIds = /* @__PURE__ */ new Set();
	for (const chunk of incoming) {
		if (chunk.type !== "task_update") continue;
		if (deferredTaskIds.size > 0) {
			deferredTaskIds.add(chunk.id);
			continue;
		}
		const next = base.clone();
		next.recordChunk(chunk);
		if (next.taskCount <= Math.min(budget.tasks, ledger.taskLimit) && next.rowSize <= budget.rowUnits && next.size <= budget.units || empty && base.taskCount === 0) {
			admittedTaskIds.add(chunk.id);
			base.recordChunk(chunk);
			continue;
		}
		deferredTaskIds.add(chunk.id);
	}
	return {
		fits: textFits && deferredTaskIds.size === 0,
		textFits,
		admittedTaskIds,
		deferredTaskIds
	};
}
// extensions/slack/src/monitor/message-handler/dispatch-helpers.ts
function resolveSlackBotLoopProtection(prepared) {
	const senderBotId = prepared.message.bot_id;
	if (!senderBotId) return;
	const receiverBotId = prepared.ctx.botId || prepared.ctx.botUserId;
	if (!receiverBotId || senderBotId === prepared.ctx.botId || prepared.message.user === prepared.ctx.botUserId) return;
	return {
		scopeId: prepared.route.accountId,
		conversationId: prepared.message.channel,
		senderId: senderBotId,
		receiverId: receiverBotId,
		config: mergePairLoopGuardConfig(prepared.account.config.botLoopProtection, prepared.channelConfig?.botLoopProtection),
		defaultsConfig: prepared.ctx.cfg.channels?.defaults?.botLoopProtection,
		defaultEnabled: true,
		nowMs: resolveSlackTimestampMs(prepared.message.event_ts ?? prepared.message.ts)
	};
}
function isSlackStreamingEnabled(params) {
	if (params.mode === "partial") return params.nativeStreaming;
	if (params.mode === "progress") return params.nativeStreaming && params.nativeProgressTaskCards === true;
	return false;
}
function resolveExplicitSlackProgressTitle(entry) {
	const label = resolveChannelProgressDraftConfig(entry).label;
	if (typeof label !== "string") return;
	const trimmed = label.trim();
	return trimmed && trimmed.toLowerCase() !== "auto" ? trimmed : void 0;
}
function resolveSlackNativeMessageRowLimit(entry) {
	if (resolveChannelProgressDraftConfig(entry).maxLines === void 0) return 50;
	const maxLines = resolveChannelProgressDraftMaxLines(entry, 50);
	return Math.max(2, Math.min(maxLines, 50));
}
function resolveSlackProgressStyle(entry, hasReplyThread) {
	const progress = entry?.streaming?.progress;
	if (!hasReplyThread && !Object.entries(progress ?? {}).some(([key, value]) => key !== "nativeTaskCards" || value !== true)) return "none";
	return progress?.style ?? (progress?.toolProgress === false ? "compact" : "card");
}
function resolveSlackNativeProgressTaskCards(entry, style) {
	if (style !== "card") return false;
	return entry?.streaming?.progress?.nativeTaskCards !== false;
}
const SLACK_STREAM_RECIPIENT_TEAM_CACHE_MAX = 2e3;
const slackStreamRecipientTeamCaches = /* @__PURE__ */ new WeakMap();
function buildSlackEventDeliveryKey(params, preparedReply = prepareSlackReply(params.payload)) {
	const reply = resolveSendableOutboundReplyParts(params.payload, { text: params.textOverride });
	const renderPlan = preparedReply.resolvePreview(params.textOverride);
	const plannedBlocks = renderPlan.mode === "single" ? renderPlan.blocks : renderPlan.blockPart?.blocks;
	const slackBlocks = resolveSlackReplyBlocks(params.payload) ?? plannedBlocks;
	const renderedText = renderPlan.mode === "single" ? renderPlan.text : renderPlan.fallbackText;
	if (!reply.hasContent && !slackBlocks?.length && !renderedText.trim()) return null;
	return JSON.stringify({
		kind: params.kind,
		threadTs: params.threadTs ?? "",
		replyToId: params.payload.replyToId ?? null,
		text: renderedText || reply.trimmedText,
		mediaUrls: reply.mediaUrls,
		blocks: slackBlocks ?? null
	});
}
async function resolveSlackStreamRecipientTeamId(params) {
	const cacheKey = params.fallbackTeamId && params.userId ? `${params.fallbackTeamId}:${params.userId}` : void 0;
	const cache = cacheKey ? getOrCreateWeakOwnerMap(slackStreamRecipientTeamCaches, params.client) : void 0;
	const cachedTeamId = cache && cacheKey ? readLruMapEntry(cache, cacheKey) : void 0;
	if (cachedTeamId) return cachedTeamId;
	if (params.userId) try {
		const info = await params.client.users.info({
			token: params.token,
			user: params.userId
		});
		const teamId = info.user?.team_id ?? info.user?.profile?.team;
		if (teamId) {
			if (cache && cacheKey) writeLruMapEntry(cache, cacheKey, teamId, SLACK_STREAM_RECIPIENT_TEAM_CACHE_MAX);
			return teamId;
		}
	} catch (err) {
		logVerbose(`slack-stream: users.info team lookup failed (${formatErrorMessage(err)})`);
	}
	return params.fallbackTeamId;
}
// extensions/slack/src/draft-stream.ts
const DEFAULT_THROTTLE_MS = 1e3;
function createSlackDraftStream(params) {
	const maxChars = Math.min(params.maxChars ?? 8e3, SLACK_TEXT_LIMIT);
	const throttleMs = Math.max(250, params.throttleMs ?? DEFAULT_THROTTLE_MS);
	let streamMessage;
	let lastSentKey = "";
	let preserveHumanReplies = false;
	const streamState = {
		stopped: false,
		final: false
	};
	const normalizeUpdate = (update) => typeof update === "string" ? { text: update } : update;
	const clearMessageId = () => {
		streamMessage = void 0;
		lastSentKey = "";
	};
	const editPreview = (message, update) => (update.textIsSlackMrkdwn ? editSlackRenderedMessage : editSlackMessage)(message.channelId, message.messageId, update.text, {
		cfg: params.cfg,
		token: params.token,
		accountId: params.accountId,
		...params.eventScope ? { client: params.eventScope.client } : {},
		...update.blocks ? { blocks: update.blocks } : {}
	});
	const sendOrEditStreamMessage = async (pending) => {
		const update = normalizeUpdate(pending);
		const trimmed = update.text.trimEnd();
		if (!trimmed) return;
		if (!streamMessage && update.allowNewMessage === false) return;
		if (trimmed.length > maxChars) {
			streamState.stopped = true;
			params.warn?.(`slack stream preview stopped (text length ${trimmed.length} > ${maxChars})`);
			return;
		}
		const visibleUpdate = {
			text: update.escapeMentions ? normalizeSlackOutboundText(trimmed, {
				mentions: "escape-controls",
				tableMode: resolveMarkdownTableMode({
					cfg: params.cfg,
					channel: "slack",
					accountId: params.accountId ?? resolveDefaultSlackAccountId(params.cfg)
				})
			}) : trimmed,
			...update.blocks ? { blocks: update.blocks } : {},
			...update.escapeMentions ? { textIsSlackMrkdwn: true } : {}
		};
		const sentKey = JSON.stringify(visibleUpdate);
		if (sentKey === lastSentKey) return;
		lastSentKey = sentKey;
		try {
			if (streamMessage) {
				await editPreview(streamMessage, visibleUpdate);
				return;
			}
			const threadTs = params.resolveThreadTs?.();
			await lifecycle.createMessage(async () => {
				const sent = await sendMessageSlack(params.target, visibleUpdate.text, {
					cfg: params.cfg,
					token: params.token,
					accountId: params.accountId,
					threadTs,
					identity: params.identity,
					eventScope: params.eventScope,
					...visibleUpdate.textIsSlackMrkdwn ? { textIsSlackMrkdwn: true } : {},
					...params.metadata ? { metadata: params.metadata } : {},
					...visibleUpdate.blocks ? { blocks: visibleUpdate.blocks } : {}
				});
				return sent.channelId && sent.messageId ? {
					channelId: sent.channelId,
					messageId: sent.messageId
				} : void 0;
			}, (sentMessage) => {
				if (!sentMessage) {
					streamState.stopped = true;
					params.warn?.("slack stream preview stopped (missing identifiers from sendMessage)");
					return false;
				}
				const { channelId, messageId } = sentMessage;
				streamMessage = sentMessage;
				sentMessage.stopTracking = trackSlackDraftMessage({
					accountId: params.accountId,
					teamId: params.eventScope?.teamId,
					channelId,
					threadTs,
					messageTs: messageId,
					onInterveningMessage: () => {
						if (streamMessage === sentMessage && (!streamState.stopped || params.replyRootSessionKey)) forceNewMessage("human");
					},
					onThreadReply: () => {
						sentMessage.retained = true;
						return params.replyRootSessionKey;
					}
				}).stop;
				return true;
			}, { defer: true });
		} catch (err) {
			stopTrackingConversationBoundary();
			streamState.stopped = true;
			params.warn?.(`slack stream preview failed: ${formatSlackError(err)}`);
		}
	};
	const lifecycle = createFinalizableDraftLifecycle({
		throttleMs,
		coalesceInFlight: true,
		state: streamState,
		sendOrEditStreamMessage,
		emptyValue: "",
		isEmpty: (value) => !normalizeUpdate(value).text.trim(),
		readMessageId: () => streamMessage,
		clearMessageId,
		isValidMessageId: (value) => typeof value === "object" && value !== null,
		deleteMessage: async (message) => {
			message.stopTracking?.();
			if (!message.retained && !(preserveHumanReplies && message.detachedByHuman)) await deleteSlackMessage(message.channelId, message.messageId, {
				token: params.token,
				accountId: params.accountId,
				...params.eventScope ? { client: params.eventScope.client } : {}
			});
			return true;
		},
		warn: params.warn,
		warnPrefix: "slack stream preview cleanup failed"
	});
	const { loop, update, discardPending, seal } = lifecycle;
	const stopTrackingConversationBoundary = () => {
		if (!params.replyRootSessionKey) streamMessage?.stopTracking?.();
	};
	const dropDetachedMessages = () => lifecycle.cleanupPending(() => {
		preserveHumanReplies = false;
	});
	const stop = async () => {
		await discardPending();
		streamMessage?.stopTracking?.();
	};
	const clear = async (options) => {
		await lifecycle.clearWithStop(async () => {
			await stop();
			preserveHumanReplies = options?.preserveHumanReplies === true;
		});
	};
	const forceNewMessage = (reason = "turn") => {
		stopTrackingConversationBoundary();
		if (streamMessage && (!streamMessage.retained || params.replyRootSessionKey)) {
			streamMessage.detachedByHuman = reason === "human";
			lifecycle.retire(streamMessage, { defer: true });
		}
		if (reason === "turn") lifecycle.reset("discard", "keep");
		else {
			streamState.final = false;
			lifecycle.resetMessage("keep");
		}
	};
	const finalizeMessage = async (messageId, editFinal) => {
		const currentMessage = streamMessage;
		if (!currentMessage || currentMessage.messageId !== messageId) return false;
		await editFinal();
		currentMessage.retained = true;
		currentMessage.stopTracking?.();
		return true;
	};
	return {
		update,
		flush: loop.flush,
		clear,
		discardPending,
		stop,
		seal,
		forceNewMessage,
		dropDetachedMessages,
		finalizeMessage,
		messageId: () => streamMessage?.messageId,
		channelId: () => streamMessage?.channelId
	};
}
// extensions/slack/src/progress-reasoning.ts
const SLACK_REASONING_CARD_CHARS = 240;
const SLACK_REASONING_CARD_LINE_ID_PREFIX = "reasoning:";
const SLACK_REASONING_CARD_TEXT_PREFIX = "🧠 ";
const SLACK_REASONING_CONTINUED_TITLE = "Thinking, continued";
function createSlackReasoningCardState() {
	return {
		sealed: [],
		open: "",
		openSealedPrefix: "",
		toolCalls: 0
	};
}
function isSlackReasoningCardLine(line) {
	return line.id?.startsWith(SLACK_REASONING_CARD_LINE_ID_PREFIX) === true;
}
function normalizeReasoningText(text) {
	return text.replace(/\s+/gu, " ").trim();
}
function segmentReasoningText(text, maxChars = SLACK_REASONING_CARD_CHARS) {
	const chars = Array.from(normalizeReasoningText(text));
	return segmentReasoningChars(chars, maxChars).map((segment) => chars.slice(segment.start, segment.end).join("").trim());
}
function segmentReasoningChars(chars, maxChars) {
	if (chars.length === 0) return [];
	const offsets = [0];
	for (const char of chars) offsets.push((offsets.at(-1) ?? 0) + char.length);
	const units = (from, to) => (offsets[to] ?? 0) - (offsets[from] ?? 0);
	const segments = [];
	let start = 0;
	while (units(start, chars.length) > maxChars) {
		let end = start;
		while (end < chars.length && units(start, end + 1) <= maxChars) end += 1;
		let cut = end;
		for (let index = end; units(start, index) > Math.floor(maxChars / 2); index -= 1) if (chars[index] === " ") {
			cut = index;
			break;
		}
		segments.push({
			start,
			end: cut
		});
		start = cut;
		while (chars[start] === " ") start += 1;
	}
	if (start < chars.length) segments.push({
		start,
		end: chars.length
	});
	return segments;
}
function resolveOpenReasoningWindow(state) {
	const chars = Array.from(normalizeReasoningText(state.open));
	const prefix = Array.from(state.openSealedPrefix);
	let start = 0;
	while (start < prefix.length && start < chars.length && chars[start] === prefix[start]) start += 1;
	while (chars[start] === " ") start += 1;
	return {
		chars,
		start
	};
}
function resolveOpenReasoningText(state) {
	const { chars, start } = resolveOpenReasoningWindow(state);
	return chars.slice(start).join("").trim();
}
function sealSlackReasoningCards(state) {
	state.sealed.push(...segmentReasoningText(resolveOpenReasoningText(state)));
	state.open = "";
	state.openSealedPrefix = "";
}
function rolloverSlackReasoningCards(state, throughCard) {
	const openCards = throughCard - state.sealed.length;
	if (openCards <= 0) return;
	const { chars, start } = resolveOpenReasoningWindow(state);
	const remainder = chars.slice(start);
	const windows = segmentReasoningChars(remainder, SLACK_REASONING_CARD_CHARS);
	state.sealed.push(...windows.slice(0, openCards).map((window) => remainder.slice(window.start, window.end).join("").trim()));
	const nextOpen = windows[openCards];
	state.openSealedPrefix = chars.slice(0, nextOpen ? start + nextOpen.start : chars.length).join("");
}
function reasoningCardLine(id, text, done) {
	return {
		id,
		kind: "item",
		text: `${SLACK_REASONING_CARD_TEXT_PREFIX}${text}`,
		label: "Reasoning",
		prefix: false,
		...done ? { status: "completed" } : {}
	};
}
function planSlackReasoningCards(state) {
	const openSegments = segmentReasoningText(resolveOpenReasoningText(state));
	const segments = [...state.sealed, ...openSegments];
	const openIndex = openSegments.length > 0 ? segments.length - 1 : -1;
	return segments.map((segment, index) => reasoningCardLine(`${SLACK_REASONING_CARD_LINE_ID_PREFIX}${index + 1}`, segment, index !== openIndex));
}
function formatReasoningSummaryTitle(params) {
	return `Thought for ${Math.max(1, Math.round(params.elapsedMs / 1e3))}s${params.toolCalls > 0 ? `, ${params.toolCalls} tool call${params.toolCalls === 1 ? "" : "s"}` : ""}`;
}
// extensions/slack/src/stream-mode.ts
function resolveSlackStreamingConfig(params) {
	return {
		mode: params.streaming?.mode ?? "progress",
		nativeStreaming: params.streaming?.nativeTransport ?? true
	};
}
function applyAppendOnlyStreamUpdate(params) {
	const incoming = params.incoming.trimEnd();
	if (!incoming) return {
		rendered: params.rendered,
		source: params.source,
		changed: false
	};
	if (!params.rendered) return {
		rendered: incoming,
		source: incoming,
		changed: true
	};
	if (incoming === params.source) return {
		rendered: params.rendered,
		source: params.source,
		changed: false
	};
	if (incoming.startsWith(params.rendered)) return {
		rendered: incoming,
		source: incoming,
		changed: incoming !== params.rendered
	};
	if (incoming.startsWith(params.source)) {
		const delta = incoming.slice(params.source.length);
		return {
			rendered: `${params.rendered}${delta}`,
			source: incoming,
			changed: delta.length > 0
		};
	}
	if (params.source.startsWith(incoming)) return {
		rendered: params.rendered,
		source: params.source,
		changed: false
	};
	const separator = params.separator ?? (params.rendered.endsWith("\n") ? "" : "\n");
	return {
		rendered: `${params.rendered}${separator}${incoming}`,
		source: incoming,
		changed: true
	};
}
// extensions/slack/src/progress-blocks.ts
const SLACK_PROGRESS_FIELD_MAX = 1800;
const DEFAULT_SLACK_PROGRESS_DETAIL_MAX_CHARS = 120;
const DEFAULT_SLACK_PROGRESS_TASK_DETAIL_MAX_CHARS = 48;
const SLACK_PROGRESS_CHUNK_TEXT_MAX = 256;
const SLACK_PROGRESS_TASK_TITLE_MAX = 120;
const SLACK_PROGRESS_REASONING_TITLE_MAX = 250;
const SLACK_PROGRESS_PLAN_FALLBACK_TITLE = "Thinking";
const SLACK_PROGRESS_LINE_DELTA_RE = /(?:^|\s)\+(\d+)\s+[−-](\d+)(?=\s|$)/u;
const SLACK_ATTENTION_TASK_PREFIX = "openclaw-attention-";
const SLACK_SUMMARY_TASK_ID = "openclaw_summary";
function field(text) {
	return {
		type: "mrkdwn",
		text: truncateSlackText(text, SLACK_PROGRESS_FIELD_MAX)
	};
}
function progressTextSection(value, style) {
	if (value.format === "plain") return {
		type: "section",
		text: {
			type: "plain_text",
			text: truncateSlackText(value.text, SLACK_PROGRESS_FIELD_MAX),
			emoji: false
		}
	};
	const rendered = renderProgressCardText(value.text, style);
	const marker = style === "italic" ? "_" : "";
	return {
		type: "section",
		text: field(`${marker}${rendered}${marker}`)
	};
}
function buildSlackProgressTextBlocks(blocks) {
	return blocks.map((block) => progressTextSection({
		text: block.text,
		format: block.format === "plain" ? "plain" : void 0
	}));
}
function resolveMaxLineChars(value, fallback) {
	return value && value > 0 ? Math.floor(value) : fallback;
}
function compactDetail(value, maxChars) {
	const normalized = value.replace(/\s+/g, " ").trim();
	const chars = Array.from(normalized);
	if (chars.length <= maxChars) return normalized;
	if (maxChars <= 1) return "…";
	const keepStart = Math.max(1, Math.ceil((maxChars - 1) * .45));
	const keepEnd = Math.max(1, maxChars - keepStart - 1);
	return `${chars.slice(0, keepStart).join("").trimEnd()}…${chars.slice(-keepEnd).join("").trimStart()}`;
}
function compactTitle(value, maxChars = SLACK_PROGRESS_TASK_TITLE_MAX) {
	return truncateSlackText(value.replace(/\s+/g, " ").trim(), maxChars);
}
function renderProgressCardText(text, enclosingStyle) {
	return normalizeSlackOutboundText(text, {
		mentions: "escape",
		enclosingStyle
	});
}
function lineDetailParts(line) {
	return [line.detail, line.status && line.status !== "completed" && !line.detail?.includes(line.status) ? line.status : void 0].map((part) => part?.trim()).filter((part) => Boolean(part));
}
function isSlackCommentaryLine(line) {
	return line.id?.startsWith("commentary:") === true;
}
function lineTaskTitle(line) {
	if (isSlackReasoningCardLine(line) || isSlackCommentaryLine(line)) return compactTitle(line.text, SLACK_PROGRESS_REASONING_TITLE_MAX);
	const label = line.label.replace(/\s+/g, " ").trim() || line.toolName || line.kind || "Update";
	const fallback = line.text.replace(/\s+/g, " ").trim();
	if (fallback && fallback !== label) return compactTitle(lineDetailParts(line).length > 0 || line.status ? label : fallback);
	return compactTitle(label);
}
function lineTaskOutput(line) {
	const match = line.detail ? SLACK_PROGRESS_LINE_DELTA_RE.exec(line.detail) : null;
	if (match) return `+${match[1]} −${match[2]}`;
	const status = line.status?.replace(/\s+/g, " ").trim();
	return status && lineTaskStatus(line) === "error" ? status : void 0;
}
function lineTaskStatus(line) {
	const normalized = line.status?.replace(/\s+/g, " ").trim().toLowerCase();
	if (!normalized) return "in_progress";
	if (normalized === "complete" || normalized === "completed" || normalized === "done" || normalized === "ok" || normalized === "success" || normalized === "succeeded" || normalized === "successful" || normalized === "exit 0") return "complete";
	if (normalized === "error" || normalized === "failed" || normalized === "failure" || normalized.startsWith("exit ")) return "error";
	return "in_progress";
}
function stableTaskIdPart(value, slugValue = value) {
	const slug = slugValue.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
	const suffix = hash("sha256", value, "hex").slice(0, 8);
	return `${(slug || "task").slice(0, 48)}_${suffix}`;
}
function resolveSlackNativeLineTaskId(line) {
	return line.id?.trim() ? stableTaskIdPart(line.id) : void 0;
}
function resolveSlackReasoningTaskIndex(id) {
	const match = /^reasoning_(\d+)_[0-9a-f]{8}$/u.exec(id);
	return match ? Number(match[1]) : void 0;
}
function resolveLineTaskIdentity(line, contentIdOccurrences) {
	const ownId = resolveSlackNativeLineTaskId(line);
	if (ownId) return ownId;
	const id = stableTaskIdPart([
		line.kind,
		line.toolName,
		line.label,
		line.text
	].join("\0"), line.toolName ?? line.kind ?? line.label);
	const occurrence = (contentIdOccurrences.get(id) ?? 0) + 1;
	contentIdOccurrences.set(id, occurrence);
	return `${id}_${occurrence}`;
}
const finalStates = {
	complete: {
		title: "Completed",
		status: "complete"
	},
	error: {
		title: "Failed",
		status: "error"
	},
	stopped: {
		title: "Stopped",
		status: "complete"
	},
	waiting: {
		title: "Waiting for results",
		status: "pending"
	},
	silent: {
		title: "No final reply",
		status: "complete"
	}
};
function isSlackUnansweredTitle(title) {
	return title === finalStates.waiting.title || title === finalStates.silent.title;
}
function formatProgressAttentionTitle(line, finalStatus) {
	if (line.kind === "approval") return line.status === "requested" && finalStatus === void 0 ? compactTitle(`Approval required: ${line.detail || line.label}`) : void 0;
	if (lineTaskStatus(line) !== "error") return;
	const title = [...new Set([
		line.label,
		line.detail,
		line.status
	].filter(Boolean))].join(" — ");
	return compactTitle(finalStatus === "complete" ? `Recovered: ${title}` : title);
}
const SLACK_ACTIVITY_ELAPSED_MIN_MS = 3e4;
const SLACK_ACTIVITY_ELAPSED_STEP_SECONDS = 15;
function formatSlackActivityElapsed(elapsedMs) {
	const seconds = Math.floor(elapsedMs / 1e3 / SLACK_ACTIVITY_ELAPSED_STEP_SECONDS) * SLACK_ACTIVITY_ELAPSED_STEP_SECONDS;
	const minutes = Math.floor(seconds / 60);
	if (minutes === 0) return `${seconds}s`;
	if (minutes < 60) return seconds % 60 ? `${minutes}m ${seconds % 60}s` : `${minutes}m`;
	return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}
function withSlackActivityElapsed(title, elapsedMs, maxChars) {
	if (elapsedMs < SLACK_ACTIVITY_ELAPSED_MIN_MS) return compactTitle(title, maxChars);
	const suffix = ` · ${formatSlackActivityElapsed(elapsedMs)}`;
	return `${compactTitle(title, maxChars - suffix.length)}${suffix}`;
}
function formatSlackSummaryActivity(activity, maxLineChars) {
	const { line } = activity;
	const detail = line?.detail ? compactDetail(line.detail, maxLineChars) : void 0;
	return withSlackActivityElapsed(line ? detail ? `${lineTaskTitle(line)} — ${detail}` : lineTaskTitle(line) : SLACK_PROGRESS_PLAN_FALLBACK_TITLE, activity.elapsedMs, SLACK_PROGRESS_TASK_TITLE_MAX);
}
function buildSlackProgressStreamChunks(params) {
	const approvals = params.lines.filter((line) => line.kind === "approval");
	const taskLines = params.lines.filter((line) => line.kind !== "approval" && (!params.summaryRow || isSlackReasoningCardLine(line) || isSlackCommentaryLine(line)));
	const tasks = (params.plan ?? []).map((entry, index) => ({
		id: `plan_step_${index + 1}`,
		title: compactTitle(entry.step),
		status: entry.status === "completed" ? "complete" : entry.status
	}));
	const maxLineChars = resolveMaxLineChars(params.maxLineChars, DEFAULT_SLACK_PROGRESS_TASK_DETAIL_MAX_CHARS);
	const taskContentIdOccurrences = /* @__PURE__ */ new Map();
	const reasoningTaskIds = /* @__PURE__ */ new Set();
	const commentaryTaskIds = [];
	for (const line of taskLines) {
		const id = resolveLineTaskIdentity(line, taskContentIdOccurrences);
		const task = {
			id,
			title: lineTaskTitle(line),
			status: lineTaskStatus(line)
		};
		if (isSlackReasoningCardLine(line)) reasoningTaskIds.add(id);
		if (isSlackCommentaryLine(line)) {
			commentaryTaskIds.push(id);
			if (task.title !== line.text) task.details = line.text;
		}
		const detail = line.detail?.replace(SLACK_PROGRESS_LINE_DELTA_RE, "").replace(/\s+·\s*$/u, "").trim();
		const details = detail && detail !== line.status?.trim() ? compactDetail(detail, maxLineChars) : void 0;
		const output = lineTaskOutput(line);
		if (details) task.details = details;
		if (output) task.output = output;
		tasks.push(task);
	}
	const contentIdOccurrences = /* @__PURE__ */ new Map();
	const attention = [];
	for (const line of approvals) {
		const title = formatProgressAttentionTitle(line, params.finalInProgressStatus);
		if (title !== void 0) attention.push({
			id: `${SLACK_ATTENTION_TASK_PREFIX}${resolveLineTaskIdentity(line, contentIdOccurrences)}`,
			title,
			status: "pending"
		});
	}
	const status = params.finalInProgressStatus;
	const final = status && finalStates[status];
	const summaryTitle = final?.title ?? (params.summaryRow ? "Working" : "Completed");
	const closedTaskStatus = final?.status;
	const headline = status === "waiting" || status === "silent" ? summaryTitle : params.title?.trim();
	const newest = params.summaryRow && params.finalInProgressStatus ? void 0 : tasks.findLast((task) => !reasoningTaskIds.has(task.id) && !commentaryTaskIds.includes(task.id));
	const title = compactTitle(headline || (newest?.details ? `${newest.title} — ${newest.details}` : newest?.title) || (params.summaryRow ? summaryTitle : attention.at(-1)?.title) || params.fallbackTitle || SLACK_PROGRESS_PLAN_FALLBACK_TITLE, SLACK_PROGRESS_CHUNK_TEXT_MAX);
	const currentCommentary = tasks.find((task) => task.id === commentaryTaskIds.at(-1));
	if (currentCommentary?.status === "in_progress" && params.summaryActivity) currentCommentary.title = withSlackActivityElapsed(currentCommentary.title, params.summaryActivity.elapsedMs, SLACK_PROGRESS_REASONING_TITLE_MAX);
	const summaryAlias = tasks.find((task) => task.id === params.summaryAliasTaskId);
	if (summaryAlias && params.summaryRow) summaryAlias.id = SLACK_SUMMARY_TASK_ID;
	const diffOutput = params.diffStat && (params.diffStat.added > 0 || params.diffStat.removed > 0) ? `+${params.diffStat.added} −${params.diffStat.removed}` : void 0;
	if (!(params.summaryRow ? tasks.some((task) => !reasoningTaskIds.has(task.id)) : tasks.length > 0) && (params.summaryRow || params.sessionLinks?.length || diffOutput)) tasks.unshift({
		id: SLACK_SUMMARY_TASK_ID,
		title: params.summaryRow ? params.summaryActivity && !params.finalInProgressStatus ? formatSlackSummaryActivity(params.summaryActivity, maxLineChars) : compactTitle(title) : summaryTitle,
		status: closedTaskStatus ?? (params.summaryRow ? "in_progress" : "complete")
	});
	tasks.push(...attention);
	if (params.finalInProgressStatus === "error" && !tasks.some((task) => task.status === "in_progress" || task.status === "error")) tasks.push({
		id: "openclaw_attention",
		title: "Failed",
		status: "error"
	});
	if (!headline && tasks.length === 0) return;
	const finalTaskIndex = tasks.length - 1;
	const taskChunks = tasks.map((task, index) => {
		const recovered = params.finalInProgressStatus === "complete" && task.status === "error";
		const chunk = Object.assign({ type: "task_update" }, task);
		chunk.title = recovered ? compactTitle(`Recovered: ${task.title}`) : task.title;
		chunk.status = recovered ? "complete" : task.status === "in_progress" ? closedTaskStatus ?? task.status : task.status;
		if (index === finalTaskIndex && diffOutput) chunk.output = [task.output, diffOutput].filter(Boolean).join(" · ");
		if (index === finalTaskIndex && params.sessionLinks?.length) chunk.sources = params.sessionLinks.map((link) => ({
			type: "url_source",
			...link
		}));
		return chunk;
	});
	return [{
		type: "plan_update",
		title
	}, ...taskChunks];
}
function joinRecentProgressRows(rows) {
	const rendered = [];
	let length = 0;
	for (const row of rows.toReversed()) {
		const nextLength = length + row.length + (rendered.length > 0 ? 1 : 0);
		if (nextLength > SLACK_PROGRESS_FIELD_MAX) break;
		rendered.push(row);
		length = nextLength;
	}
	return rendered.toReversed().join("\n");
}
function buildSlackProgressCardBlocks(params) {
	const maxLineChars = resolveMaxLineChars(params.maxLineChars, DEFAULT_SLACK_PROGRESS_DETAIL_MAX_CHARS);
	const selected = selectPlanChecklistSteps(params.detailed ? params.plan ?? [] : [], { maxLines: 50 });
	const planLines = [...selected.summary ? [selected.summary] : [], ...selected.steps.map(({ step, status }) => `${status === "completed" ? "✓" : status === "in_progress" ? "▸" : "▢"} ${step}`)].map((line) => compactChannelProgressDraftLine(line, maxLineChars));
	const narration = /* @__PURE__ */ new Map();
	for (const part of params.narration ?? []) {
		const text = part.text.replace(/\s+/g, " ").trim();
		if (text) narration.set(text, part.format ?? narration.get(text));
	}
	const lines = params.lines.filter((line) => line.kind === "item" && !line.toolName ? !narration.has(line.text.replace(/^_(.*)_$/gmu, "$1").replace(/\s+/g, " ").trim()) : params.detailed || line.kind === "approval");
	const { diffStat: diff, toolCalls, elapsedSeconds } = params;
	const diffStat = diff && (diff.files || diff.added || diff.removed) ? [
		`${diff.files} ${diff.files === 1 ? "file" : "files"}`,
		...diff.added > 0 ? [`+${diff.added}`] : [],
		...diff.removed > 0 ? [`−${diff.removed}`] : []
	].join(" ") : void 0;
	const workingFooter = [
		...toolCalls && toolCalls > 0 ? [`${toolCalls} ${toolCalls === 1 ? "tool" : "tools"}`] : [],
		...diffStat ? [diffStat] : [],
		...elapsedSeconds && elapsedSeconds > 0 ? [`${elapsedSeconds}s`] : []
	].join(" · ");
	const footer = params.state === "working" ? workingFooter : diffStat;
	const finalStatus = params.state === "working" ? void 0 : params.state === "success" ? "complete" : "error";
	const attention = lines.flatMap((line) => {
		const title = formatProgressAttentionTitle(line, finalStatus);
		return title === void 0 ? [] : [escapeSlackMrkdwn(title)];
	});
	const sections = [
		planLines.map((line) => renderProgressCardText(line)).join("\n"),
		joinRecentProgressRows(lines.filter((line) => line.kind !== "approval" && lineTaskStatus(line) !== "error").slice(-50).map((line) => {
			if (line.kind === "item" && !line.toolName) return `_${renderProgressCardText(compactDetail(line.text.replace(/^_(.*)_$/su, "$1"), maxLineChars), "italic")}_`;
			const detail = compactDetail(lineDetailParts(line).join(" · "), maxLineChars);
			return escapeSlackMrkdwn(detail ? `${line.label} — ${detail}` : line.label);
		})),
		joinRecentProgressRows(attention)
	];
	const title = params.title?.trim();
	const blocks = [
		...params.state === "error" ? [progressTextSection({
			text: "Failed",
			format: "plain"
		})] : [],
		...title ? [progressTextSection({
			text: title,
			format: "plain"
		})] : [],
		...[...narration].map(([text, format]) => progressTextSection({
			text,
			format
		}, "italic")),
		...sections.filter(Boolean).map((text) => ({
			type: "section",
			text: field(text)
		}))
	];
	if (params.detailed && footer) blocks.push({
		type: "context",
		elements: [field(footer)]
	});
	if (params.state !== "working" && params.sessionLinks?.length) blocks.push({
		type: "actions",
		elements: params.sessionLinks.map((link, index) => ({
			type: "button",
			action_id: index === 0 ? SLACK_SESSION_LINK_ACTION_ID : `${SLACK_SESSION_LINK_ACTION_ID}:${index}`,
			text: {
				type: "plain_text",
				text: link.text
			},
			url: link.url
		}))
	});
	return blocks.slice(0, 50);
}
const EMPTY_SLACK_NATIVE_STREAM_SNAPSHOT = { tasks: /* @__PURE__ */ new Map() };
const SLACK_TASK_FIELD_SEPARATOR = " · ";
function resolveTaskFieldDelta(previous, incoming) {
	if (!incoming) return {
		field: previous,
		delta: void 0
	};
	if (previous?.rendered.includes(incoming)) return {
		field: {
			rendered: previous.rendered,
			source: incoming
		},
		delta: void 0
	};
	const next = applyAppendOnlyStreamUpdate({
		incoming,
		rendered: previous?.rendered ?? "",
		source: previous?.source ?? "",
		separator: SLACK_TASK_FIELD_SEPARATOR
	});
	const delta = next.changed ? next.rendered.slice(previous?.rendered.length ?? 0) : void 0;
	return {
		field: {
			rendered: next.rendered,
			source: next.source
		},
		delta
	};
}
function reconcileSlackNativeTaskChunks(params) {
	const nextTasks = /* @__PURE__ */ new Map();
	let planTitle = params.previous.planTitle;
	const emitted = [];
	if (!params.chunks?.length && planTitle && planTitle !== SLACK_PROGRESS_PLAN_FALLBACK_TITLE) {
		planTitle = SLACK_PROGRESS_PLAN_FALLBACK_TITLE;
		emitted.push({
			type: "plan_update",
			title: planTitle
		});
	}
	for (const chunk of params.chunks ?? []) {
		if (chunk.type === "plan_update") {
			if (chunk.title !== planTitle) {
				planTitle = chunk.title;
				emitted.push(chunk);
			}
			continue;
		}
		if (chunk.type !== "task_update") {
			emitted.push(chunk);
			continue;
		}
		const previousRow = params.previous.tasks.get(chunk.id);
		const row = {
			title: chunk.title,
			status: chunk.status
		};
		const update = {
			type: "task_update",
			id: chunk.id,
			title: chunk.title,
			status: chunk.status
		};
		let fieldsChanged = false;
		for (const key of ["details", "output"]) {
			const { field: nextField, delta } = resolveTaskFieldDelta(previousRow?.[key], chunk[key]);
			if (nextField) row[key] = nextField;
			if (delta) {
				update[key] = delta;
				fieldsChanged = true;
			}
		}
		const sourcesChanged = Boolean(chunk.sources) && !previousRow?.sourcesSent;
		if (sourcesChanged || previousRow?.sourcesSent) row.sourcesSent = true;
		nextTasks.set(chunk.id, row);
		if (!(!previousRow || previousRow.title !== chunk.title || previousRow.status !== chunk.status || fieldsChanged || sourcesChanged)) continue;
		if (sourcesChanged) update.sources = chunk.sources;
		emitted.push(update);
	}
	for (const [id, row] of params.previous.tasks) {
		if (nextTasks.has(id)) continue;
		const recovered = row.status === "error" && params.finalStatus === "complete";
		if (row.status === "complete" || row.status === "error" && !recovered) {
			nextTasks.set(id, row);
			continue;
		}
		const title = recovered ? compactTitle(`Recovered: ${row.title}`) : row.title;
		nextTasks.set(id, {
			...row,
			title,
			status: "complete"
		});
		emitted.push({
			type: "task_update",
			id,
			title,
			status: "complete"
		});
	}
	return {
		chunks: emitted.length > 0 ? emitted : void 0,
		snapshot: {
			...planTitle ? { planTitle } : {},
			tasks: nextTasks
		}
	};
}
// extensions/slack/src/monitor/message-handler/dispatch-progress-render.ts
function resolveStructuredProgressLines(lines) {
	return lines.map((line) => {
		if (typeof line !== "string") return line;
		const reasoning = line.startsWith("🧠 ");
		const text = line.replace(/^(?:🧠|💬)\s+/u, "").replace(/^_(.*)_$/su, "$1").trim();
		return {
			...reasoning ? { id: "reasoning" } : {},
			kind: "item",
			text,
			label: reasoning ? "Reasoning" : "Update",
			prefix: false
		};
	});
}
const isCommentaryLine = (line) => line.id?.startsWith("commentary:") === true;
function plainCommentaryText(text) {
	return text.split("\n").map((line) => line.trim().replace(/^_(.*)_$/su, "$1")).join("\n").trim();
}
function resolveNativeProgressLines(snapshot, options) {
	const structured = resolveStructuredProgressLines(snapshot.lines).filter((line) => line.id !== "reasoning" && (options.commentaryRows || !isCommentaryLine(line)));
	const newestCommentary = structured.findLast(isCommentaryLine);
	const lines = options.commentaryRows ? structured.flatMap((line) => {
		if (!isCommentaryLine(line)) return [line];
		const text = plainCommentaryText(line.text).replace(/\s+/gu, " ");
		return text ? [{
			id: line.id,
			kind: "item",
			label: "Commentary",
			text,
			prefix: false,
			...line === newestCommentary ? {} : { status: "completed" }
		}] : [];
	}) : structured;
	if (snapshot.plan?.length || !snapshot.planExplanation) return lines;
	const explanationLine = buildChannelProgressDraftLine({
		event: "plan",
		phase: "update",
		explanation: snapshot.planExplanation
	});
	return explanationLine ? [...lines, explanationLine] : lines;
}
function resolveNativeProgressNarration(snapshot, options) {
	if (options.commentaryRows) return;
	const paragraphs = resolveStructuredProgressLines(snapshot.lines).filter(isCommentaryLine).map((line) => plainCommentaryText(line.text)).filter((text, index, values) => Boolean(text) && values.indexOf(text) === index);
	return paragraphs.length > 0 ? paragraphs.join("\n\n") : void 0;
}
function combineProgressHeadlineAndExplanation(headline, explanation) {
	return headline && explanation && headline !== explanation ? `${headline} — ${explanation}` : headline ?? explanation;
}
function normalizeProgressText(text) {
	return text?.replace(/\s+/gu, " ").trim() ?? "";
}
function isSlackProgressTitleText(text, snapshot, explicitTitle) {
	const candidate = normalizeProgressText(text);
	if (!candidate) return false;
	const title = normalizeProgressText(combineProgressHeadlineAndExplanation(explicitTitle ?? (snapshot.statusHeadlineFormat === "plain" ? void 0 : snapshot.statusHeadline), snapshot.planExplanationFormat === "plain" ? void 0 : snapshot.planExplanation));
	return title.length > 0 && title.includes(candidate);
}
// extensions/slack/src/monitor/message-handler/preview-finalize.ts
function blocksMatch(expected, actual) {
	if (!expected?.length) return !actual?.length;
	if (!actual?.length) {
		if (!hasSlackNativeDataBlock(expected)) return false;
		return buildSlackNativeDataDeliveryPlan({ blocks: expected }).fallbackMessages.every((message) => !message.blocks?.length);
	}
	if (JSON.stringify(expected) === JSON.stringify(actual)) return true;
	if (!hasSlackNativeDataBlock(expected)) return false;
	try {
		const fallbackPlan = buildSlackNativeDataDeliveryPlan({ blocks: expected });
		const fallbackBlocks = fallbackPlan.fallbackMessages.flatMap((message) => message.blocks ?? []);
		if (JSON.stringify(fallbackBlocks) === JSON.stringify(actual)) return true;
		const fallbackText = fallbackPlan.fallbackMessages.map((message) => message.text).filter(Boolean).join("\n\n");
		const actualText = buildSlackBlocksFallbackText(actual);
		return normalizeSlackOutboundText(actualText) === normalizeSlackOutboundText(fallbackText);
	} catch {
		return false;
	}
}
async function finalizeSlackPreviewEdit(params) {
	try {
		await editSlackRenderedMessage(params.channelId, params.messageId, params.text, {
			token: params.token,
			accountId: params.accountId,
			client: params.client,
			...params.blocks?.length ? { blocks: params.blocks } : {}
		});
	} catch (err) {
		try {
			const query = {
				token: params.token,
				channel: params.channelId,
				latest: params.messageId,
				oldest: params.messageId,
				inclusive: true,
				limit: 1
			};
			const result = params.threadTs ? await params.client.conversations.replies({
				...query,
				ts: params.threadTs
			}) : await params.client.conversations.history(query);
			const message = params.threadTs ? result.messages?.find((entry) => entry?.ts === params.messageId) : result.messages?.[0];
			const readback = message?.ts && message.ts === params.messageId ? message : null;
			if (readback) {
				const trimmedText = params.text.trim();
				const expectedText = trimmedText ? normalizeSlackOutboundText(trimmedText) : params.blocks?.length ? normalizeSlackOutboundText(buildSlackBlocksFallbackText(params.blocks)) : " ";
				const acceptedTexts = /* @__PURE__ */ new Set([
					expectedText,
					normalizeSlackOutboundText(truncateSlackTextByUtf8Bytes(expectedText, SLACK_EDIT_TEXT_MAX_BYTES)),
					normalizeSlackOutboundText(buildSlackEditTextPayload(params.text, params.blocks))
				]);
				if (params.blocks?.length && hasSlackNativeDataBlock(params.blocks)) {
					const fallbackPlan = buildSlackNativeDataDeliveryPlan({
						baseText: params.text,
						blocks: params.blocks
					});
					for (const fallbackMessage of fallbackPlan.fallbackMessages) acceptedTexts.add(normalizeSlackOutboundText(fallbackMessage.text));
				}
				const actualText = normalizeSlackOutboundText((readback.text ?? "").trim());
				if (params.blocks?.length ? acceptedTexts.has(actualText) && blocksMatch(params.blocks, readback.blocks) : actualText === expectedText) {
					logVerbose(`slack: preview final edit response failed but readback matched message ${params.channelId}/${params.messageId}; suppressing duplicate fallback send`);
					return;
				}
			}
		} catch (readbackErr) {
			logVerbose(`slack: preview final edit readback failed (${String(readbackErr)})`);
		}
		throw err;
	}
}
// extensions/slack/src/monitor/message-handler/dispatch-progress-card.ts
const MAX_VISIBLE_WORK_LINKS = 5;
function createSlackDraftProgressCardRuntime(params) {
	const { cfg, prepared, slackClient } = params.setup;
	const { account, ctx } = prepared;
	let finalStatus;
	const visibleWorkSessions = /* @__PURE__ */ new Map();
	const resolveSessionLinks = () => {
		if (visibleWorkSessions.size > 0) return [...visibleWorkSessions.values()].slice(0, MAX_VISIBLE_WORK_LINKS).map((session, index) => {
			const label = session.label?.replace(/\s+/g, " ").trim();
			return {
				url: session.url,
				text: visibleWorkSessions.size === 1 ? "Open work session" : truncateSlackText(label ? `Open ${label}` : `Open work session ${index + 1}`, 75)
			};
		});
		if (cfg.gateway?.controlUi?.enabled === false) return [];
		const publicOrigin = resolveGatewayPublicOrigin(cfg);
		if (!publicOrigin) return [];
		const url = new URL(publicOrigin);
		const path = buildControlUiSessionPath({
			namespace: "chat",
			sessionKey: prepared.ctxPayload.SessionKey ?? prepared.route.sessionKey,
			fallbackAgentId: prepared.route.agentId,
			mainKey: cfg.session?.mainKey,
			basePath: cfg.gateway?.controlUi?.basePath
		});
		if (!path) return [];
		url.pathname = path;
		return [{
			url: url.toString(),
			text: "Open in OpenClaw"
		}];
	};
	const resolvePresentation = (snapshot, state) => {
		const narration = [{
			text: snapshot.statusHeadline ?? "",
			format: snapshot.statusHeadlineFormat
		}, {
			text: snapshot.planExplanation ?? "",
			format: snapshot.planExplanationFormat
		}];
		return buildSlackProgressCardBlocks({
			state,
			detailed: params.detailed,
			title: params.explicitTitle,
			narration,
			plan: snapshot.plan,
			lines: resolveStructuredProgressLines(snapshot.lines),
			maxLineChars: params.maxLineChars,
			diffStat: snapshot.diffStat,
			toolCalls: params.progressWorkCounter?.toolCalls,
			elapsedSeconds: params.progressWorkCounter?.elapsedSeconds,
			sessionLinks: state === "working" ? [] : resolveSessionLinks()
		});
	};
	const resolveCardText = (blocks) => truncateSlackText(buildSlackCompleteBlocksFallbackText(blocks), Math.min(ctx.textLimit, SLACK_TEXT_LIMIT));
	const finalize = async (status, options = {}) => {
		if (!params.draftStream || !params.enabled && !options.postIfMissing) return false;
		await params.draftStream.dropDetachedMessages();
		const terminalStatus = finalStatus === "error" || status === "error" ? "error" : "success";
		if (finalStatus === terminalStatus) return true;
		await params.draftStream.flush();
		const snapshot = options.snapshot ?? params.getSnapshot();
		let channelId = params.draftStream.channelId();
		let messageId = params.draftStream.messageId();
		const blocks = resolvePresentation(snapshot, terminalStatus);
		if ((!channelId || !messageId) && terminalStatus === "error" && options.postIfMissing) {
			params.draftStream.update({
				text: resolveCardText(blocks),
				blocks
			});
			await params.draftStream.flush();
			channelId = params.draftStream.channelId();
			messageId = params.draftStream.messageId();
		}
		if (!channelId || !messageId) return false;
		if (blocks.length === 0) {
			await params.draftStream.clear();
			finalStatus = terminalStatus;
			return true;
		}
		await params.draftStream.seal();
		try {
			const finalized = await params.draftStream.finalizeMessage(messageId, async () => {
				await finalizeSlackPreviewEdit({
					client: slackClient,
					token: ctx.botToken,
					accountId: account.accountId,
					channelId,
					messageId,
					text: resolveCardText(blocks),
					blocks,
					threadTs: params.getThreadTs()
				});
			});
			if (finalized) finalStatus = terminalStatus;
			return finalized;
		} catch (err) {
			logVerbose(`slack: progress card final edit failed (${formatSlackError(err)})`);
			return false;
		}
	};
	return {
		resolveSessionLinks,
		onVisibleWorkSessions: (sessions) => {
			for (const session of sessions) if (!visibleWorkSessions.has(session.sessionKey)) visibleWorkSessions.set(session.sessionKey, session);
		},
		resolvePresentation,
		resolveCardText,
		finalize,
		get hasTerminalized() {
			return finalStatus !== void 0;
		},
		reset() {
			finalStatus = void 0;
			visibleWorkSessions.clear();
		}
	};
}
function formatSlackProgressDraftLine(line) {
	if (/^(?:🧠|💬)\s/u.test(line)) return line;
	const italicCommentary = /^_(.*)_$/su.exec(line);
	if (!italicCommentary) return escapeSlackMrkdwn(line);
	return `_${normalizeSlackOutboundText(italicCommentary[1], {
		mentions: "escape",
		enclosingStyle: "italic"
	})}_`;
}
// extensions/slack/src/monitor/message-handler/dispatch-progress-native.ts
function createSlackNativeProgressTransport(params) {
	const { replyPlan } = params.setup;
	const { delivery } = params;
	const markDelivered = (threadTs) => {
		if (!delivery.streamSession?.delivered) return false;
		delivery.observedReplyDelivery = true;
		if (threadTs) delivery.rememberDeliveredThreadTs("block", threadTs);
		return true;
	};
	const waitForStart = async () => {
		if (delivery.streamSession || !delivery.nativeProgressStreamStartPromise) return true;
		try {
			await delivery.nativeProgressStreamStartPromise;
		} catch {
			delivery.streamFailed = true;
			return false;
		}
		return !delivery.streamFailed;
	};
	const start = async (update, retainedThreadTs) => {
		const streamThreadTs = retainedThreadTs ?? replyPlan.nextThreadTs();
		if (!streamThreadTs) {
			logVerbose("slack-stream: no reply thread target for native progress stream start, falling back");
			delivery.streamFailed = true;
			return false;
		}
		delivery.nativeProgressStreamThreadTs = streamThreadTs;
		const startPromise = delivery.startStream({
			threadTs: streamThreadTs,
			...update.text ? { text: update.text } : {},
			...update.chunks ? { chunks: update.chunks } : {},
			taskDisplayMode: "plan"
		});
		delivery.nativeProgressStreamStartPromise = startPromise;
		try {
			await startPromise;
			const delivered = markDelivered(streamThreadTs);
			return update.chunks ? delivered : true;
		} finally {
			delivery.nativeProgressStreamStartPromise = null;
		}
	};
	const append = async (update) => {
		if (await delivery.rotateInterruptedStream()) return "rotated";
		const session = delivery.streamSession;
		if (!session) return false;
		delivery.streamLedger.record(update);
		await appendSlackStream({
			session,
			...update.text ? { text: update.text } : {},
			...update.chunks?.length ? { chunks: update.chunks } : {}
		});
		const delivered = markDelivered(delivery.nativeProgressStreamThreadTs);
		return update.chunks?.length ? delivered : true;
	};
	return {
		append,
		start,
		waitForStart
	};
}
// extensions/slack/src/monitor/message-handler/dispatch-progress-reasoning.ts
const SLACK_REASONING_CARDS_WINDOW_LINES = Number.MAX_SAFE_INTEGER;
async function pushSlackReasoningPreview(compositor, payload, previewEnabled) {
	if (!previewEnabled) return false;
	const normalized = compositor.mergeReasoningProgress(payload.text, { snapshot: payload.isReasoningSnapshot === true }).replace(/^_(.*)_$/su, "$1").trim();
	if (!normalized) return false;
	const visible = await compositor.pushToolProgress({
		id: "reasoning",
		kind: "item",
		text: normalized,
		label: "Reasoning"
	});
	compositor.mergeReasoningProgress(normalized, { snapshot: true });
	return visible;
}
function withSlackReasoningCardsWindow(entry, unbounded) {
	const progress = entry.streaming?.progress;
	return {
		...entry,
		streaming: {
			...entry.streaming,
			progress: {
				...progress,
				get maxLines() {
					return unbounded() ? SLACK_REASONING_CARDS_WINDOW_LINES : progress?.maxLines;
				}
			}
		}
	};
}
function createSlackReasoningCardsRuntime(params) {
	const enabled = params.nativeCard;
	const now = params.now ?? Date.now;
	let state = createSlackReasoningCardState();
	let pushedKeys = /* @__PURE__ */ new Map();
	let startedAt;
	const cardKey = (line) => `${line.status ?? ""} ${line.text}`;
	let queuedLines = [];
	const holdsLine = (id) => params.compositor().getSnapshot().lines.some((line) => typeof line === "object" && line.id === id);
	const render = async () => {
		let visible = false;
		const plan = planSlackReasoningCards(state);
		queuedLines = [];
		for (const [index, line] of plan.entries()) {
			const key = cardKey(line);
			const pushed = pushedKeys.get(line.id);
			if (pushed === key) continue;
			if (pushed === void 0 && !params.admits(line)) {
				queuedLines = plan.slice(index).filter((later) => !pushedKeys.has(later.id));
				params.noteQueued();
				break;
			}
			pushedKeys.set(line.id, key);
			visible = await params.compositor().pushToolProgress(line, { reasoningLine: true }) || visible;
			if (pushed === void 0 && !holdsLine(line.id)) {
				pushedKeys.delete(line.id);
				queuedLines = plan.slice(index).filter((later) => !pushedKeys.has(later.id));
				return;
			}
		}
		return visible;
	};
	const seal = async () => {
		if (!enabled || !state.open) return false;
		sealSlackReasoningCards(state);
		params.compositor().resetReasoningProgress();
		return await render() === true;
	};
	return {
		enabled,
		compositorEntry: enabled ? withSlackReasoningCardsWindow(params.entry, () => params.toolRows || params.commentaryRows || startedAt !== void 0) : params.entry,
		reset() {
			state = createSlackReasoningCardState();
			pushedKeys = /* @__PURE__ */ new Map();
			queuedLines = [];
			startedAt = void 0;
		},
		async push(payload) {
			const normalized = params.compositor().mergeReasoningProgress(payload.text, { snapshot: payload.isReasoningSnapshot === true });
			if (!normalized) return false;
			startedAt ??= now();
			state.open = normalized;
			return await render() === true;
		},
		seal,
		async noteToolCall() {
			if (!enabled) return false;
			state.toolCalls += 1;
			const visible = await seal();
			if (queuedLines.length > 0) await params.flushQueued();
			return visible;
		},
		rollover(throughCard) {
			if (enabled) rolloverSlackReasoningCards(state, throughCard);
		},
		pendingRows: () => queuedLines.length,
		release: async () => enabled ? await render() : false,
		peekPendingLines: () => [...queuedLines],
		markPlaced(lineIds) {
			const placed = new Set(lineIds);
			for (const line of queuedLines) if (placed.has(line.id)) pushedKeys.set(line.id, cardKey(line));
			queuedLines = queuedLines.filter((line) => !placed.has(line.id));
		},
		summaryTitle() {
			return enabled && params.toolRows && startedAt !== void 0 ? formatReasoningSummaryTitle({
				elapsedMs: now() - startedAt,
				toolCalls: state.toolCalls
			}) : void 0;
		}
	};
}
// extensions/slack/src/monitor/message-handler/dispatch-progress-stream-order.ts
function createSlackNativeStreamOrder() {
	let tail = Promise.resolve();
	let depth = 0;
	let flushesPending = 0;
	let flushesSettled = Promise.resolve();
	let settleFlushes;
	let loopSendInFlight = false;
	const run = (task) => {
		const ordered = async () => {
			depth += 1;
			try {
				return await task();
			} finally {
				depth -= 1;
			}
		};
		const next = tail.then(ordered, ordered);
		tail = next.catch(() => void 0);
		return next;
	};
	return {
		run,
		runLoopSend: (task) => run(async () => {
			loopSendInFlight = true;
			try {
				return await task();
			} finally {
				loopSendInFlight = false;
			}
		}),
		get inTask() {
			return depth > 0;
		},
		async trackFlush(flush) {
			flushesPending += 1;
			if (flushesPending === 1) flushesSettled = new Promise((resolve) => {
				settleFlushes = resolve;
			});
			try {
				await flush();
			} finally {
				flushesPending -= 1;
				if (flushesPending === 0) {
					settleFlushes?.();
					settleFlushes = void 0;
				}
			}
		},
		async waitForFlushes() {
			if (flushesPending > 0) {
				if (loopSendInFlight) return false;
				await flushesSettled;
			}
			return true;
		}
	};
}
// extensions/slack/src/monitor/message-handler/dispatch-progress-stream-rows.ts
function isSlackTurnScopedTaskId(id) {
	return isSlackPlanStepTaskId(id) || id.startsWith("openclaw");
}
function isSlackPlanStepTaskId(id) {
	return id.startsWith("plan_step_");
}
function isTaskUpdate(chunk) {
	return chunk.type === "task_update";
}
function resolveSlackPlanStepRendering(row) {
	return JSON.stringify([
		row.title,
		row.status,
		row.details ?? "",
		row.output ?? ""
	]);
}
function isSlackPlanStepUnshown(row, shown) {
	return shown.get(row.id) !== resolveSlackPlanStepRendering(row);
}
function buildSlackPlanRows(plan) {
	return (buildSlackProgressStreamChunks({
		lines: [],
		...plan
	}) ?? []).filter((chunk) => isTaskUpdate(chunk) && isSlackPlanStepTaskId(chunk.id));
}
function prioritizeSlackPlanRows(rows, shown) {
	const rank = (row) => row.status === "in_progress" ? 0 : row.status === "complete" ? 2 : 1;
	return rows.map((row, index) => ({
		row,
		index
	})).filter((entry) => isSlackPlanStepUnshown(entry.row, shown)).toSorted((left, right) => rank(left.row) - rank(right.row) || Number(shown.has(left.row.id)) - Number(shown.has(right.row.id)) || left.index - right.index).map((entry) => entry.row);
}
function budgetSlackContinuationOpening(open) {
	const planRows = [];
	const otherRows = [];
	const rest = [];
	for (const chunk of open.chunks) if (!isTaskUpdate(chunk)) rest.push(chunk);
	else if (isSlackPlanStepTaskId(chunk.id)) planRows.push(chunk);
	else otherRows.push(chunk);
	const present = new Set(open.chunks.flatMap((chunk) => isTaskUpdate(chunk) ? [chunk.id] : []));
	const reserved = open.reserveFor.filter((chunk) => isTaskUpdate(chunk) && !present.has(chunk.id));
	const fresh = new SlackStreamMessageLedger(open.taskLimit);
	fresh.recordText(open.text);
	const workFit = planSlackStreamUpdateFit(fresh, { chunks: [
		...rest,
		...otherRows,
		...reserved
	] });
	const fit = planSlackStreamUpdateFit(fresh, { chunks: [
		...rest,
		...otherRows.filter((row) => workFit.admittedTaskIds.has(row.id)),
		...reserved.filter((row) => workFit.admittedTaskIds.has(row.id)),
		...prioritizeSlackPlanRows(planRows, open.shownPlanSteps)
	] });
	const admittedPlan = planRows.filter((row) => fit.admittedTaskIds.has(row.id));
	return {
		chunks: [
			...rest,
			...admittedPlan,
			...otherRows.filter((row) => workFit.admittedTaskIds.has(row.id))
		],
		planStepIds: new Set(admittedPlan.map((row) => row.id)),
		deferred: otherRows.some((row) => workFit.deferredTaskIds.has(row.id))
	};
}
function planSlackRolloverCloseout(roll) {
	const kept = [{
		type: "plan_update",
		title: roll.title
	}];
	for (const chunk of roll.full ?? []) if (chunk.type === "task_update" && (roll.previous.tasks.has(chunk.id) || roll.admittedTaskIds?.has(chunk.id))) kept.push(chunk.status === "in_progress" ? {
		...chunk,
		status: "complete"
	} : chunk);
	return reconcileSlackNativeTaskChunks({
		previous: roll.previous,
		finalStatus: "complete",
		chunks: kept
	});
}
function resolveSlackRollReason(roll, ledger) {
	const unrecorded = [...roll.admittedTaskIds ?? []].filter((id) => !ledger.hasTask(id)).length;
	return roll.reason === "budget" && ledger.taskCount + unrecorded >= ledger.taskLimit ? "rows" : roll.reason;
}
function resolveSlackFrozenRowState(chunk) {
	return chunk.type === "task_update" ? JSON.stringify([
		chunk.status,
		chunk.details ?? "",
		chunk.output ?? ""
	]) : void 0;
}
function resolveThawedSlackRows(params) {
	const frozenLines = params.lines.filter((line) => {
		const id = resolveSlackNativeLineTaskId(line);
		return id !== void 0 && params.frozenRows.has(id);
	});
	if (frozenLines.length === 0) return [];
	const thawed = [];
	for (const chunk of buildSlackProgressStreamChunks({
		lines: frozenLines,
		maxLineChars: params.maxLineChars,
		summaryRow: params.summaryRow
	}) ?? []) {
		if (chunk.type !== "task_update") continue;
		const frozen = params.frozenRows.get(chunk.id);
		if (frozen !== void 0 && frozen !== resolveSlackFrozenRowState(chunk)) thawed.push(chunk.id);
	}
	return thawed;
}
var SlackChainPlanSteps = class {
	constructor() {
		this.shown = /* @__PURE__ */ new Map();
	}
	admits(id) {
		return !this.onMessage || !isSlackPlanStepTaskId(id) || this.onMessage.has(id);
	}
	retire(tasks) {
		for (const [id, task] of tasks) if (isSlackPlanStepTaskId(id)) this.shown.set(id, resolveSlackPlanStepRendering({
			title: task.title,
			status: task.status,
			details: task.details?.source,
			output: task.output?.source
		}));
	}
	countOwed(source) {
		const onMessage = this.onMessage;
		return onMessage ? buildSlackPlanRows(source).filter((row) => !onMessage.has(row.id) && isSlackPlanStepUnshown(row, this.shown)).length : 0;
	}
	admitUnshown(source) {
		const onMessage = this.onMessage;
		const candidates = onMessage ? buildSlackPlanRows(source).filter((row) => !onMessage.has(row.id)) : [];
		if (!onMessage || candidates.length === 0) return;
		const plan = prioritizeSlackPlanRows(candidates, this.shown);
		if (plan.length === 0) return;
		const fit = planSlackStreamUpdateFit(source.ledger, {
			...source.reserveText ? { text: source.reserveText } : {},
			chunks: [...source.reserveFor ?? [], ...plan]
		});
		for (const row of plan) if (fit.admittedTaskIds.has(row.id)) onMessage.add(row.id);
	}
};
function planSlackMessageRetirement(retire) {
	const onMessage = retire.chunksRejected ? retire.previous : retire.finished;
	const overflowing = (retire.full ?? []).some((chunk) => chunk.type === "task_update" && !isSlackTurnScopedTaskId(chunk.id) && !onMessage.tasks.has(chunk.id));
	const carried = /* @__PURE__ */ new Set();
	const frozenRows = /* @__PURE__ */ new Map();
	const intended = [];
	const intendedIds = /* @__PURE__ */ new Set();
	for (const chunk of retire.full ?? []) {
		if (chunk.type !== "task_update") continue;
		if (chunk.status === "in_progress" && resolveSlackReasoningTaskIndex(chunk.id) === void 0) {
			if (!overflowing) carried.add(chunk.id);
			else if (onMessage.tasks.has(chunk.id)) frozenRows.set(chunk.id, resolveSlackFrozenRowState(chunk) ?? "");
		}
		if (retire.chunksRejected && retire.previous.tasks.has(chunk.id)) {
			intended.push(chunk);
			intendedIds.add(chunk.id);
		}
	}
	if (retire.chunksRejected) {
		const changes = reconcileSlackNativeTaskChunks({
			previous: retire.previous,
			chunks: intended
		});
		for (const chunk of changes.chunks ?? []) if (chunk.type === "task_update" && intendedIds.has(chunk.id)) carried.add(chunk.id);
	}
	const retiredTaskIds = [];
	let rolledThroughCard = 0;
	for (const id of onMessage.tasks.keys()) {
		if (isSlackTurnScopedTaskId(id) || carried.has(id)) continue;
		retiredTaskIds.push(id);
		const card = resolveSlackReasoningTaskIndex(id);
		if (card !== void 0) rolledThroughCard = Math.max(rolledThroughCard, card);
	}
	return {
		retiredTaskIds,
		frozenRows,
		rolledThroughCard
	};
}
function planSlackMessageOpening(open) {
	const text = open.text ?? open.reserveText;
	const budgeted = open.continuation ? budgetSlackContinuationOpening({
		chunks: open.chunks ?? [],
		reserveFor: open.reserveFor ?? [],
		...text ? { text } : {},
		shownPlanSteps: open.shownPlanSteps,
		taskLimit: open.taskLimit
	}) : void 0;
	const chunks = budgeted?.chunks ?? open.chunks;
	const fresh = new SlackStreamMessageLedger(open.taskLimit);
	fresh.recordText(text);
	const fit = planSlackStreamUpdateFit(fresh, { chunks });
	const opening = reconcileSlackNativeTaskChunks({
		previous: EMPTY_SLACK_NATIVE_STREAM_SNAPSHOT,
		finalStatus: open.finalStatus,
		chunks: chunks?.filter((chunk) => chunk.type !== "task_update" || fit.admittedTaskIds.has(chunk.id))
	});
	const textSent = Boolean(open.text);
	const sent = opening.chunks?.length ? opening.chunks : textSent ? void 0 : [{
		type: "plan_update",
		title: SLACK_REASONING_CONTINUED_TITLE
	}];
	return {
		update: {
			...textSent && open.text ? { text: open.text } : {},
			chunks: sent ?? []
		},
		snapshot: opening.chunks?.length ? opening.snapshot : {
			planTitle: SLACK_REASONING_CONTINUED_TITLE,
			tasks: /* @__PURE__ */ new Map()
		},
		textSent,
		admittedTaskIds: fit.admittedTaskIds,
		deferred: budgeted ? budgeted.deferred : fit.deferredTaskIds.size > 0,
		planStepIds: budgeted?.planStepIds
	};
}
// extensions/slack/src/monitor/message-handler/dispatch-progress-stream.ts
const SLACK_STREAM_ROLLOVER_BASE_ROUNDS = 4;
const SLACK_STREAM_DRAIN_PASSES = 3;
function createSlackNativeProgressStream(params) {
	const { delivery, transport, replyPlan, runtime } = params;
	let snapshot = EMPTY_SLACK_NATIVE_STREAM_SNAPSHOT;
	let snapshotSession = delivery.streamSession;
	let narration = {
		rendered: "",
		source: ""
	};
	let completionSent = false;
	let rolledTaskIds = /* @__PURE__ */ new Set();
	let frozenRows = /* @__PURE__ */ new Map();
	let summaryAliasTaskId;
	let planSteps = new SlackChainPlanSteps();
	let rolledMessages = 0;
	const resolveNarrationUpdate = (incoming) => {
		const next = applyAppendOnlyStreamUpdate({
			incoming: incoming ?? "",
			...narration
		});
		return {
			next,
			delta: next.changed ? next.rendered.slice(narration.rendered.length) : ""
		};
	};
	const commitNarration = (next) => {
		if (next.changed) narration = next;
	};
	const resolveCurrentMessageLines = (draft) => {
		const lines = resolveNativeProgressLines(draft, { commentaryRows: params.summaryRow });
		if (frozenRows.size > 0) for (const id of resolveThawedSlackRows({
			lines,
			frozenRows,
			maxLineChars: params.maxLineChars,
			summaryRow: params.summaryRow
		})) {
			frozenRows.delete(id);
			rolledTaskIds.delete(id);
		}
		if (rolledTaskIds.size === 0) return lines;
		return lines.filter((line) => {
			const id = resolveSlackNativeLineTaskId(line);
			return !id || !rolledTaskIds.has(id);
		});
	};
	const buildCurrentMessageChunks = (build) => {
		const { draft } = build;
		const lines = resolveCurrentMessageLines(draft);
		if (params.summaryRow && !summaryAliasTaskId && snapshot.tasks.has("openclaw_summary")) {
			const firstCommentary = lines.find((line) => line.id?.startsWith("commentary:"));
			summaryAliasTaskId = firstCommentary && resolveSlackNativeLineTaskId(firstCommentary);
		}
		const chunks = buildSlackProgressStreamChunks({
			title: params.resolveTitle(draft, build.completed),
			lines,
			...summaryAliasTaskId ? { summaryAliasTaskId } : {},
			plan: draft.plan,
			maxLineChars: params.maxLineChars,
			summaryRow: params.summaryRow,
			...params.summaryRow && !build.completed && !build.finalInProgressStatus ? { summaryActivity: params.resolveSummaryActivity() } : {},
			...build.finalInProgressStatus ? {
				finalInProgressStatus: build.finalInProgressStatus,
				diffStat: draft.diffStat,
				sessionLinks: params.resolveSessionLinks()
			} : {},
			...rolledMessages > 0 ? { fallbackTitle: SLACK_REASONING_CONTINUED_TITLE } : {}
		});
		if (rolledTaskIds.size === 0 && !planSteps.onMessage) return chunks;
		return chunks?.filter((chunk) => chunk.type !== "task_update" || !rolledTaskIds.has(chunk.id) && planSteps.admits(chunk.id));
	};
	const pendingCardChunks = () => {
		const lines = params.peekPendingLines();
		return lines.length === 0 ? [] : buildSlackProgressStreamChunks({
			lines,
			maxLineChars: params.maxLineChars,
			summaryRow: params.summaryRow
		}) ?? [];
	};
	const admitUnshownPlanRows = (reserveText, reserveFor) => {
		if (delivery.streamSession) planSteps.admitUnshown({
			plan: params.getSnapshot().plan,
			ledger: delivery.streamLedger,
			...reserveText ? { reserveText } : {},
			...reserveFor?.length ? { reserveFor } : {},
			maxLineChars: params.maxLineChars,
			summaryRow: params.summaryRow
		});
	};
	const buildRunningChunks = (draft) => buildCurrentMessageChunks({ draft });
	const countOwedRows = () => params.pendingRows() + (params.rollover && delivery.streamSession ? planSteps.countOwed({
		plan: params.getSnapshot().plan,
		maxLineChars: params.maxLineChars,
		summaryRow: params.summaryRow
	}) : 0);
	const buildCompletionChunks = (finalInProgressStatus) => {
		const draft = params.getSnapshot();
		const lines = resolveCurrentMessageLines(draft);
		const narrationUpdate = resolveNarrationUpdate(resolveNativeProgressNarration(draft, { commentaryRows: params.summaryRow }));
		const hasRetirableNativeTasks = [...snapshot.tasks.values()].some((task) => task.status !== "complete" && task.status !== "error");
		if (lines.length === 0 && !draft.plan?.length && !hasRetirableNativeTasks && !draft.diffStat && !narrationUpdate.delta && params.resolveSessionLinks().length === 0) return;
		const completion = reconcileSlackNativeTaskChunks({
			previous: snapshot,
			finalStatus: finalInProgressStatus,
			chunks: buildCurrentMessageChunks({
				draft,
				completed: true,
				finalInProgressStatus
			})
		}).chunks;
		return narrationUpdate.delta ? [{
			type: "markdown_text",
			text: narrationUpdate.delta
		}, ...completion ?? []] : completion;
	};
	const reportFailure = (err) => {
		runtime.error?.(danger(`slack-stream: native progress stream failed: ${formatSlackError(err)}, falling back`));
		delivery.streamFailed = true;
	};
	const forgetCurrentMessage = () => {
		rolledMessages += 1;
		snapshot = EMPTY_SLACK_NATIVE_STREAM_SNAPSHOT;
		planSteps.onMessage = void 0;
		summaryAliasTaskId = void 0;
	};
	const retireMessage = (retire) => {
		const plan = planSlackMessageRetirement(retire);
		for (const id of plan.retiredTaskIds) rolledTaskIds.add(id);
		if (summaryAliasTaskId && !retire.chunksRejected) rolledTaskIds.add(summaryAliasTaskId);
		planSteps.retire((retire.chunksRejected ? retire.previous : retire.finished).tasks);
		for (const [id, state] of plan.frozenRows) frozenRows.set(id, state);
		params.onRolled(plan.rolledThroughCard);
		forgetCurrentMessage();
	};
	const openMessage = async (open) => {
		const planned = planSlackMessageOpening({
			...open,
			continuation: rolledMessages > 0,
			shownPlanSteps: planSteps.shown,
			taskLimit: delivery.streamRowLimit
		});
		const retainedThreadTs = delivery.interruptedThreadTs;
		const refused = {
			accepted: false,
			textSent: false,
			admittedTaskIds: /* @__PURE__ */ new Set(),
			deferred: false
		};
		try {
			if (!await transport.start(planned.update, retainedThreadTs)) return refused;
		} catch (err) {
			reportFailure(err);
			return refused;
		}
		if (!retainedThreadTs) replyPlan.markSent();
		snapshot = planned.snapshot;
		snapshotSession = delivery.streamSession;
		planSteps.onMessage = planned.planStepIds;
		return {
			accepted: true,
			textSent: planned.textSent,
			admittedTaskIds: planned.admittedTaskIds,
			deferred: planned.deferred
		};
	};
	const rollMessage = async (roll) => {
		if (!delivery.streamSession) return { rolled: false };
		const finish = planSlackRolloverCloseout({
			...roll,
			title: params.explicitTitle ?? "Thinking, continued below"
		});
		const finishChunks = [...roll.text ? [{
			type: "markdown_text",
			text: roll.text
		}] : [], ...finish.chunks ?? []];
		const { size, taskCount } = delivery.streamLedger;
		const sealed = await delivery.sealStream(finishChunks);
		if (!sealed || delivery.streamFailed) return { rolled: false };
		retireMessage({
			previous: roll.previous,
			full: roll.full,
			finished: finish.snapshot,
			chunksRejected: sealed.chunksRejected
		});
		logVerbose(`slack-stream: native progress message ${rolledMessages} rolled (${resolveSlackRollReason(roll, delivery.streamLedger)}; ${size} size units, ${taskCount} rows${sealed.chunksRejected ? "; closeout rejected, carried over" : ""}); continuing in a new message`);
		return {
			rolled: true,
			closeoutDelivered: !sealed.chunksRejected
		};
	};
	const send = async () => {
		let sent = false;
		let tooLongRetried = false;
		const unsentRows = params.rollover ? (buildRunningChunks(params.getSnapshot()) ?? []).filter((chunk) => chunk.type === "task_update" && !snapshot.tasks.has(chunk.id)).length : 0;
		const maxRounds = SLACK_STREAM_ROLLOVER_BASE_ROUNDS + 2 * (countOwedRows() + unsentRows);
		for (let round = 0; round < maxRounds; round += 1) {
			if (delivery.streamSession?.stoppedBySlack) return {
				sent,
				settled: true
			};
			await delivery.rotateInterruptedStream();
			if (snapshotSession !== delivery.streamSession) snapshot = EMPTY_SLACK_NATIVE_STREAM_SNAPSHOT;
			const released = params.rollover ? await params.releasePending() : false;
			const draft = params.getSnapshot();
			const narrationUpdate = resolveNarrationUpdate(resolveNativeProgressNarration(draft, { commentaryRows: params.summaryRow }));
			let text = narrationUpdate.delta;
			if (text) delivery.pendingTextIsProgress = true;
			const commitText = () => {
				commitNarration(narrationUpdate.next);
				text = "";
			};
			const hadSession = Boolean(delivery.streamSession);
			if (params.rollover) admitUnshownPlanRows(text, pendingCardChunks());
			const previous = snapshot;
			const full = buildRunningChunks(draft);
			const reconciled = reconcileSlackNativeTaskChunks({
				previous,
				chunks: full
			});
			const chunks = reconciled.chunks;
			const pending = params.rollover ? params.pendingRows() : 0;
			if (params.rollover && hadSession && delivery.streamLedger.expiring) {
				if (!(await rollMessage({
					previous,
					full,
					reason: "age"
				})).rolled) return {
					sent,
					settled: false
				};
				sent = true;
				continue;
			}
			if (!chunks?.length && !text) {
				const owed = params.rollover ? countOwedRows() : 0;
				if (!hadSession || owed === pending && (pending === 0 || released === void 0)) return {
					sent,
					settled: owed === 0
				};
				if (!(await rollMessage({
					previous,
					full,
					reason: "budget"
				})).rolled) return {
					sent,
					settled: false
				};
				sent = true;
				continue;
			}
			if (params.rollover && !hadSession) {
				const opened = await openMessage({
					chunks: full,
					...text ? { text } : {},
					reserveFor: pendingCardChunks()
				});
				if (!opened.accepted) return {
					sent,
					settled: false
				};
				if (opened.textSent) commitText();
				sent = true;
				if (countOwedRows() === 0 && !opened.deferred) return {
					sent: true,
					settled: true
				};
				continue;
			}
			const update = {
				...text ? { text } : {},
				...chunks?.length ? { chunks } : {}
			};
			const fit = params.rollover ? planSlackStreamUpdateFit(delivery.streamLedger, update) : void 0;
			if (fit && !fit.fits) {
				const roll = await rollMessage({
					previous,
					full,
					admittedTaskIds: fit.admittedTaskIds,
					...fit.textFits && text ? { text } : {},
					reason: "budget"
				});
				if (!roll.rolled) return {
					sent,
					settled: false
				};
				if (fit.textFits && roll.closeoutDelivered) commitText();
				sent = true;
				continue;
			}
			try {
				const retainedThreadTs = delivery.interruptedThreadTs;
				const accepted = hadSession ? await transport.append(update) : await transport.start(update, retainedThreadTs);
				if (accepted === "rotated") continue;
				if (!accepted) return {
					sent,
					settled: false
				};
				if (!hadSession && !retainedThreadTs) replyPlan.markSent();
				snapshotSession = delivery.streamSession;
				commitText();
				if (chunks?.length) snapshot = reconciled.snapshot;
				sent = true;
				if (!params.rollover || countOwedRows() === 0) return {
					sent: true,
					settled: true
				};
			} catch (err) {
				if (params.rollover && !tooLongRetried && err instanceof SlackStreamMessageTooLongError) {
					tooLongRetried = true;
					runtime.log?.(warn(`slack-stream: Slack rejected a progress update with msg_too_long at ${delivery.streamLedger.size} size units; continuing in a new message`));
					if (delivery.streamSession) discardSlackStreamPendingText(delivery.streamSession);
					if (!(await rollMessage({
						previous,
						full,
						reason: "msg_too_long"
					})).rolled) return {
						sent,
						settled: false
					};
					continue;
				}
				const lost = delivery.streamSession;
				if (params.rollover && hadSession && lost?.stopped && !lost.stoppedBySlack) {
					runtime.log?.(warn(`slack-stream: native progress stream ended mid-turn (${formatSlackError(err)}); continuing in a new message`));
					discardSlackStreamPendingText(lost);
					if (!(await rollMessage({
						previous,
						full,
						reason: "stream lost"
					})).rolled) return {
						sent,
						settled: false
					};
					continue;
				}
				reportFailure(err);
				return {
					sent,
					settled: false
				};
			}
		}
		return {
			sent,
			settled: false
		};
	};
	const rollForNarration = async (reserveText, rejected) => {
		if (rejected) discardSlackStreamPendingText(rejected);
		const draft = params.getSnapshot();
		if (!(await rollMessage({
			previous: snapshot,
			full: buildRunningChunks(draft),
			reason: rejected ? "msg_too_long" : delivery.streamLedger.expiring ? "age" : "budget"
		})).rolled) return false;
		return (await openMessage({
			chunks: buildRunningChunks(draft),
			reserveText,
			reserveFor: pendingCardChunks()
		})).accepted;
	};
	const finishBeforeAnswer = async (rejected) => {
		if (!delivery.streamSession) return false;
		if (rejected) discardSlackStreamPendingText(rejected);
		const draft = params.getSnapshot();
		const previous = snapshot;
		const finalStatus = params.answerStatus();
		const completion = completionSent ? void 0 : buildCompletionChunks(finalStatus);
		const size = delivery.streamLedger.size;
		const reason = rejected ? "msg_too_long" : delivery.streamLedger.expiring ? "age" : "budget";
		const sealed = await delivery.sealStream(completion);
		if (!sealed || delivery.streamFailed) return false;
		if (completion?.length && sealed.chunksRejected) {
			retireMessage({
				previous,
				full: buildRunningChunks(draft),
				finished: previous,
				chunksRejected: true
			});
			const narrationUpdate = resolveNarrationUpdate(resolveNativeProgressNarration(draft, { commentaryRows: params.summaryRow }));
			const opened = await openMessage({
				chunks: buildCurrentMessageChunks({
					draft,
					completed: true,
					finalInProgressStatus: finalStatus
				}),
				...narrationUpdate.delta ? { text: narrationUpdate.delta } : {},
				finalStatus
			});
			if (!opened.accepted) return false;
			if (opened.textSent) commitNarration(narrationUpdate.next);
			completionSent = true;
			logVerbose(`slack-stream: native progress message finished at ${size} size units (${reason}); Slack rejected its closeout, carried to the message that streams the answer`);
			return true;
		}
		if (completion?.length) completionSent = true;
		forgetCurrentMessage();
		logVerbose(`slack-stream: native progress message finished at ${size} size units (${reason}); streaming the answer as a new message`);
		return true;
	};
	const placePendingRemainder = async () => {
		let guard = params.pendingRows() + 1;
		while (params.pendingRows() > 0 && guard-- > 0 && !delivery.streamFailed && !delivery.streamSession?.stoppedBySlack) {
			const lines = params.peekPendingLines();
			const draft = params.getSnapshot();
			if (delivery.streamSession && !(await rollMessage({
				previous: snapshot,
				full: buildRunningChunks(draft),
				reason: "budget"
			})).rolled) return;
			const opened = await openMessage({ chunks: buildRunningChunks({
				...draft,
				lines: [...draft.lines, ...lines]
			}) });
			if (!opened.accepted) return;
			const placed = [];
			for (const id of opened.admittedTaskIds) {
				const card = resolveSlackReasoningTaskIndex(id);
				if (card !== void 0) placed.push(`reasoning:${card}`);
			}
			if (placed.length === 0) return;
			params.markPendingPlaced(placed);
		}
	};
	const drain = async () => {
		if (!params.rollover || !delivery.streamSession) return;
		for (let pass = 0; pass < SLACK_STREAM_DRAIN_PASSES; pass += 1) if (delivery.streamFailed || delivery.streamSession?.stoppedBySlack || (await send()).settled) return;
		await placePendingRemainder();
	};
	return {
		get snapshot() {
			return snapshot;
		},
		get narrationRenderedText() {
			return narration.rendered;
		},
		get completionSent() {
			return completionSent;
		},
		set completionSent(value) {
			completionSent = value;
		},
		resolveNarrationUpdate,
		commitNarration,
		buildCompletionChunks,
		send,
		reset() {
			snapshot = EMPTY_SLACK_NATIVE_STREAM_SNAPSHOT;
			summaryAliasTaskId = void 0;
			narration = {
				rendered: "",
				source: ""
			};
			completionSent = false;
			rolledTaskIds = /* @__PURE__ */ new Set();
			frozenRows = /* @__PURE__ */ new Map();
			planSteps = new SlackChainPlanSteps();
			rolledMessages = 0;
		},
		async ensureRoomForNarration(delta) {
			if (!params.rollover || !delivery.streamSession || delivery.streamFailed || !delivery.streamLedger.expiring && planSlackStreamUpdateFit(delivery.streamLedger, { text: delta }).textFits) return true;
			return await rollForNarration(delta);
		},
		retryNarrationOnNewMessage: async (rejected) => {
			runtime.log?.(warn(`slack-stream: Slack rejected streamed text with msg_too_long at ${delivery.streamLedger.size} size units; retrying in a new message`));
			return await rollForNarration(rejected.pendingText, rejected);
		},
		admitsRow(line) {
			if (!params.rollover) return true;
			const draft = params.getSnapshot();
			const chunks = buildRunningChunks({
				...draft,
				lines: [...draft.lines, line]
			});
			return planSlackStreamUpdateFit(delivery.streamSession ? delivery.streamLedger : delivery.streamLedger.fresh(), { chunks }).fits;
		},
		async drainBeforeClose() {
			await drain();
			admitUnshownPlanRows();
		},
		async prepareForAnswer(payload) {
			if (!params.rollover || !delivery.streamSession || delivery.streamSession.stoppedBySlack) return;
			const answer = `\n${resolveSendableOutboundReplyParts(payload).trimmedText}`;
			const answerFits = () => planSlackStreamUpdateFit(delivery.streamLedger, {
				text: answer,
				chunks: buildCompletionChunks(params.answerStatus())
			}).fits;
			if (params.pendingRows() > 0) await drain();
			admitUnshownPlanRows(answer);
			if (!delivery.streamSession || delivery.streamFailed) return;
			if (delivery.streamLedger.expiring) {
				await finishBeforeAnswer();
				return;
			}
			if (answerFits()) return;
			await drain();
			admitUnshownPlanRows(answer);
			if (delivery.streamSession && !delivery.streamFailed && !answerFits()) await finishBeforeAnswer();
		},
		retryAnswerOnNewMessage: async (rejected) => {
			runtime.log?.(warn(`slack-stream: Slack rejected the answer with msg_too_long at ${delivery.streamLedger.size} size units; retrying as a new message`));
			return await finishBeforeAnswer(rejected);
		}
	};
}
// extensions/slack/src/monitor/message-handler/dispatch-progress.ts
const SLACK_NATIVE_PROGRESS_TICK_MS = 15e3;
function createSlackProgressRuntime(runtimeParams) {
	const { setup, delivery } = runtimeParams;
	const { cfg, hasSlackCustomIdentity, prepared, replyPlan, runtime, slackIdentity, slackStreaming, slackProgressStyle, quietProgress, shouldUseDraftStream, useStreaming } = setup;
	const { account, ctx, message, slackMessageMetadata } = prepared;
	const isProgressMode = slackStreaming.mode === "progress";
	const useNativeProgressStreaming = useStreaming && isProgressMode;
	const progressDraftActive = shouldUseDraftStream || useNativeProgressStreaming;
	const draftStream = progressDraftActive ? createSlackDraftStream({
		target: prepared.replyTarget,
		cfg,
		token: ctx.botToken,
		accountId: account.accountId,
		eventScope: prepared.eventScope,
		replyRootSessionKey: isProgressMode && prepared.isRoomish && prepared.replyToMode === "off" && !setup.streamThreadHint ? prepared.ctxPayload.SessionKey : void 0,
		...!hasSlackCustomIdentity && slackIdentity ? { identity: slackIdentity } : {},
		...slackMessageMetadata ? { metadata: slackMessageMetadata } : {},
		maxChars: Math.min(ctx.textLimit, SLACK_TEXT_LIMIT),
		resolveThreadTs: () => {
			const ts = replyPlan.peekThreadTs();
			if (ts) delivery.usedReplyThreadTs ??= ts;
			return ts;
		},
		warn: logVerbose
	}) : void 0;
	const previewToolProgressEnabled = progressDraftActive && resolveChannelStreamingPreviewToolProgress(account.config, !isProgressMode, slackStreaming.mode);
	let appendState = {
		rendered: "",
		source: ""
	};
	let cardPostRequested = false;
	let nativeProgressTerminalStatus = "silent";
	const nativeStreamOrder = createSlackNativeStreamOrder();
	const withNativeStreamOrder = nativeStreamOrder.run;
	const progressWorkCounter = createChannelProgressWorkCounter();
	const runningTools = /* @__PURE__ */ new Map();
	let thinkingSince = Date.now();
	let commentaryNotes = [];
	const noteCommentary = (payload) => {
		if (payload.phase === "start" || payload.phase === "update") return;
		const text = stripInlineDirectiveTagsForDelivery(payload.progressText ?? "").text.replace(/\s+/gu, " ").trim();
		const id = payload.itemId ?? text;
		const existing = commentaryNotes.find((note) => note.id === id);
		if (!text) commentaryNotes = commentaryNotes.filter((note) => note !== existing);
		else if (existing) existing.text = text;
		else {
			const newest = progressDraft.getSnapshot().lines.at(-1);
			commentaryNotes.push({
				id,
				text,
				...typeof newest === "object" && newest.id ? { afterLineId: newest.id } : {}
			});
		}
	};
	const withCommentaryNotes = (snapshot) => {
		if (commentaryNotes.length === 0) return snapshot;
		const lines = [...snapshot.lines];
		const isCommentary = (line) => typeof line === "object" && line.id?.startsWith("commentary:") === true;
		for (const note of commentaryNotes) {
			let index = note.afterLineId ? lines.findIndex((line) => typeof line === "object" && line.id === note.afterLineId) + 1 : 0;
			if (note.afterLineId && index === 0) index = lines.length;
			while (index < lines.length && isCommentary(lines[index])) index += 1;
			lines.splice(index, 0, {
				id: `commentary:${note.id}`,
				kind: "item",
				label: "Commentary",
				text: note.text,
				prefix: false
			});
		}
		return {
			...snapshot,
			lines
		};
	};
	const noteItemActivity = (payload) => {
		if (payload.kind === "preamble") {
			if (commentaryNotesEnabled) noteCommentary(payload);
			return;
		}
		const id = payload.itemId ?? payload.toolCallId;
		if (!id) return;
		if (payload.phase === "end" || payload.status && payload.status !== "running") {
			if (runningTools.delete(id) && runningTools.size === 0) thinkingSince = Date.now();
			return;
		}
		const { kind: itemKind, ...input } = payload;
		const line = buildChannelProgressDraftLineForEntry(account.config, {
			event: "item",
			...input,
			itemKind
		});
		if (line?.toolName) runningTools.set(id, {
			line,
			startedAt: runningTools.get(id)?.startedAt ?? Date.now()
		});
	};
	const resolveSummaryActivity = () => {
		const running = [...runningTools.values()].at(-1);
		return running ? {
			line: running.line,
			elapsedMs: Date.now() - running.startedAt
		} : { elapsedMs: Date.now() - thinkingSince };
	};
	const progressSeed = `${account.accountId}:${message.channel}`;
	const compactProgress = isProgressMode && slackProgressStyle === "compact";
	const preambleOnlyProgress = compactProgress && !previewToolProgressEnabled;
	const useDraftProgressCard = shouldUseDraftStream && isProgressMode && slackProgressStyle === "card";
	const useProgressCard = useDraftProgressCard || useNativeProgressStreaming;
	const explicitProgressTitle = resolveExplicitSlackProgressTitle(account.config);
	const commentaryRows = useNativeProgressStreaming && !previewToolProgressEnabled;
	const reasoningCards = createSlackReasoningCardsRuntime({
		entry: account.config,
		nativeCard: useNativeProgressStreaming,
		toolRows: previewToolProgressEnabled,
		commentaryRows,
		compositor: () => progressDraft,
		admits: (line) => nativeStream.admitsRow(line),
		flushQueued: () => withNativeStreamOrder(() => nativeStream.drainBeforeClose()),
		noteQueued: () => nativeUpdates.update(true)
	});
	const useStreamRollover = useNativeProgressStreaming;
	const progressDraftMaxLineChars = resolveChannelProgressDraftMaxLineChars(account.config);
	const progressCard = createSlackDraftProgressCardRuntime({
		setup,
		draftStream,
		enabled: useDraftProgressCard,
		detailed: previewToolProgressEnabled,
		progressWorkCounter: previewToolProgressEnabled ? progressWorkCounter : void 0,
		explicitTitle: explicitProgressTitle,
		maxLineChars: progressDraftMaxLineChars,
		getSnapshot: () => progressDraft.getSnapshot(),
		getThreadTs: () => delivery.usedReplyThreadTs
	});
	const nativeTransport = createSlackNativeProgressTransport({
		setup,
		delivery
	});
	const dropDetachedProgressCards = async () => {
		if (!useDraftProgressCard) return;
		await draftStream?.dropDetachedMessages();
	};
	const appendNativeProgressCompletion = async () => {
		const session = delivery.streamSession;
		if (!session || delivery.streamFailed || nativeStream.completionSent) return;
		const chunks = buildNativeProgressCompletionChunks(nativeProgressTerminalStatus);
		if (!chunks?.length) return;
		const narrationUpdate = nativeStream.resolveNarrationUpdate(resolveNativeProgressNarration(progressDraft.getSnapshot(), { commentaryRows: !previewToolProgressEnabled }));
		try {
			delivery.streamLedger.record({ chunks });
			await appendSlackStream({
				session,
				chunks
			});
			nativeStream.commitNarration(narrationUpdate.next);
			nativeStream.completionSent = true;
			delivery.observedReplyDelivery ||= session.delivered;
		} catch (err) {
			delivery.streamFailed = true;
			if (session.stopped) await delivery.recoverRejectedCompletion(session, chunks, err);
			runtime.error?.(danger(`slack-stream: native progress completion failed: ${formatSlackError(err)}`));
		}
	};
	const resolveNativeProgressTitle = (snapshot, completed = false) => {
		if (completed && !previewToolProgressEnabled) return explicitProgressTitle;
		const headline = snapshot.statusHeadline?.replace(/\s+/gu, " ").trim();
		const headlineIsNote = headline !== void 0 && commentaryNotes.some((note) => note.text.includes(headline) || headline.includes(note.text));
		return combineProgressHeadlineAndExplanation(explicitProgressTitle ?? (completed ? reasoningCards.summaryTitle() : void 0) ?? (headlineIsNote ? void 0 : snapshot.statusHeadline), snapshot.planExplanation);
	};
	const nativeStream = createSlackNativeProgressStream({
		delivery,
		transport: nativeTransport,
		replyPlan,
		runtime,
		rollover: useStreamRollover,
		explicitTitle: explicitProgressTitle,
		maxLineChars: progressDraftMaxLineChars,
		summaryRow: !previewToolProgressEnabled,
		resolveSummaryActivity,
		getSnapshot: () => withCommentaryNotes(progressDraft.getSnapshot()),
		resolveTitle: resolveNativeProgressTitle,
		answerStatus: () => nativeProgressTerminalStatus,
		resolveSessionLinks: () => progressCard.resolveSessionLinks(),
		onRolled: (throughCard) => reasoningCards.rollover(throughCard),
		pendingRows: () => reasoningCards.pendingRows(),
		releasePending: async () => await nativeStreamOrder.waitForFlushes() ? await reasoningCards.release() : void 0,
		peekPendingLines: () => reasoningCards.peekPendingLines(),
		markPendingPlaced: (lineIds) => reasoningCards.markPlaced(lineIds)
	});
	const buildNativeProgressCompletionChunks = nativeStream.buildCompletionChunks;
	const terminalChunks = (outcome, delivered = false) => {
		if (nativeStream.completionSent) return;
		if (outcome === "failed" || nativeProgressTerminalStatus === "error") return buildNativeProgressCompletionChunks("error");
		if (outcome === "aborted") return buildNativeProgressCompletionChunks("stopped");
		return buildNativeProgressCompletionChunks(delivered && nativeProgressTerminalStatus === "silent" ? "complete" : nativeProgressTerminalStatus);
	};
	const drainNativeProgressBeforeClose = async () => {
		if (useNativeProgressStreaming && !nativeStream.completionSent) await withNativeStreamOrder(() => nativeStream.drainBeforeClose());
	};
	const updateNativeProgressStreamNow = async () => {
		if (!useNativeProgressStreaming || delivery.streamFailed || nativeUpdatesStopped) return false;
		if (!await nativeTransport.waitForStart()) return false;
		const { sent } = await nativeStream.send();
		if (delivery.streamSession && !nativeUpdatesStopped && !livenessTick) {
			livenessTick = setInterval(() => {
				const session = delivery.streamSession;
				if (session && !session.stopped && !nativeStreamOrder.inTask) nativeUpdates.update(true);
			}, SLACK_NATIVE_PROGRESS_TICK_MS);
			livenessTick.unref?.();
		}
		return sent;
	};
	let nativeUpdatesStopped = false;
	let livenessTick;
	const nativeUpdates = createDraftStreamLoop({
		throttleMs: 1e3,
		coalesceInFlight: true,
		emptyValue: false,
		isEmpty: (pending) => !pending,
		isStopped: () => nativeUpdatesStopped,
		sendOrEditStreamMessage: () => nativeStreamOrder.runLoopSend(updateNativeProgressStreamNow),
		onBackgroundFlushError: (err) => runtime.error?.(danger(`slack-stream: progress update failed: ${formatSlackError(err)}`))
	});
	const cancelNativeUpdates = async () => {
		nativeUpdatesStopped = true;
		clearInterval(livenessTick);
		livenessTick = void 0;
		nativeUpdates.stop();
		await nativeUpdates.waitForInFlight();
	};
	const appendNativeNarration = (payload, kind) => withNativeStreamOrder(async () => {
		if (isSlackProgressTitleText(payload.text, progressDraft.getSnapshot(), explicitProgressTitle)) return { visibleReplySent: false };
		const narrationUpdate = nativeStream.resolveNarrationUpdate(payload.text?.trimEnd());
		if (!narrationUpdate.delta || !await nativeStream.ensureRoomForNarration(narrationUpdate.delta)) return { visibleReplySent: false };
		const result = await delivery.deliverWithStreaming({
			payload,
			kind,
			streamText: narrationUpdate.delta,
			appendSeparator: false,
			taskDisplayMode: "plan",
			onMessageTooLong: nativeStream.retryNarrationOnNewMessage
		});
		if (result.visibleReplySent && !delivery.streamFailed) nativeStream.commitNarration(narrationUpdate.next);
		return result;
	});
	const resetProgressTurnState = () => {
		progressWorkCounter.reset();
		cardPostRequested = false;
		reasoningCards.reset();
		nativeStream.reset();
		runningTools.clear();
		thinkingSince = Date.now();
		commentaryNotes = [];
	};
	const clearDraft = async () => {
		cardPostRequested = false;
		await draftStream?.clear();
		draftStream?.forceNewMessage();
	};
	const progressDraft = createChannelProgressDraftCompositor({
		preparedItems: true,
		entry: reasoningCards.compositorEntry,
		mode: slackStreaming.mode,
		active: progressDraftActive,
		seed: progressSeed,
		formatLine: formatSlackProgressDraftLine,
		reasoningLinePrefix: "🧠 ",
		reasoningGate: !preambleOnlyProgress,
		updateOnLineChange: useProgressCard || preambleOnlyProgress,
		update: async (previewText, { snapshot, flush }) => {
			if (useNativeProgressStreaming && !delivery.streamFailed) {
				const priorSnapshot = nativeStream.snapshot;
				const priorNarration = nativeStream.narrationRenderedText;
				nativeUpdates.update(true);
				if (nativeStreamOrder.inTask) return false;
				if (flush) await nativeStreamOrder.trackFlush(() => nativeUpdates.flush());
				else await nativeUpdates.waitForInFlight();
				if (!delivery.streamFailed) return priorSnapshot !== nativeStream.snapshot || priorNarration !== nativeStream.narrationRenderedText;
			}
			if (!draftStream || delivery.streamSession?.stoppedBySlack) return false;
			const latestLine = snapshot.lines.at(-1);
			if (preambleOnlyProgress && typeof latestLine === "object" && latestLine.complete === false) return false;
			const cardBlocks = useProgressCard ? progressCard.resolvePresentation(snapshot, "working") : void 0;
			if (cardBlocks?.length === 0) {
				if (cardPostRequested || draftStream.messageId()) await clearDraft();
				return false;
			}
			if (cardBlocks) {
				draftStream.update({
					text: progressCard.resolveCardText(cardBlocks),
					blocks: cardBlocks
				});
				cardPostRequested = true;
			} else if (compactProgress || snapshot.preparedBlocks) draftStream.update({
				text: previewText,
				...compactProgress ? { escapeMentions: true } : {},
				...preambleOnlyProgress ? { allowNewMessage: true } : {},
				...snapshot.preparedBlocks ? { blocks: buildSlackProgressTextBlocks(snapshot.preparedBlocks) } : {}
			});
			else draftStream.update(previewText);
			if (flush) await draftStream.flush();
			return Boolean(draftStream.messageId() && draftStream.channelId());
		},
		deleteCurrent: async () => {
			if (useNativeProgressStreaming && !delivery.streamFailed) {
				nativeUpdates.update(true);
				await nativeUpdates.flush();
			} else await clearDraft();
		}
	});
	const previewLifecycle = createLivePreviewLifecycle({
		draft: draftStream && !useDraftProgressCard ? {
			flush: draftStream.flush,
			discardPending: draftStream.discardPending,
			seal: draftStream.seal,
			id: () => {
				const channelId = draftStream.channelId();
				const messageId = draftStream.messageId();
				return channelId && messageId ? {
					channelId,
					messageId
				} : void 0;
			},
			clear: async () => {
				await draftStream.clear({ preserveHumanReplies: !isProgressMode && previewLifecycle.finalDelivered });
			}
		} : void 0,
		cleanupUndelivered: true,
		onFinalStarted: () => {
			if (!useNativeProgressStreaming) progressDraft.markFinalReplyStarted();
		},
		onFinalDelivered: () => progressDraft.markFinalReplyDelivered(),
		onCleanupFailure: (error) => logVerbose(`slack: progress preview cleanup failed (${formatSlackError(error)})`)
	});
	const commentaryProgressEnabled = !commentaryRows && progressDraft.commentaryProgressEnabled;
	const commentaryNotesEnabled = commentaryRows && account.config.streaming?.progress?.commentary === void 0;
	let nativeFinalDelivery;
	const deliverNativeFinal = async (payload, kind) => {
		const run = cancelNativeUpdates().then(() => withNativeStreamOrder(() => deliverNativeFinalNow(payload, kind)));
		nativeFinalDelivery = run.catch(() => void 0);
		return await run;
	};
	const deliverNativeFinalNow = async (payload, kind) => {
		const streamReady = await nativeTransport.waitForStart();
		await delivery.rotateInterruptedStream();
		const finalThreadTs = delivery.nativeFinalThreadTs();
		const canFinishInStream = delivery.canFinishNativeFinal(payload, streamReady);
		if (payload.isError) nativeProgressTerminalStatus = "error";
		else if (nativeProgressTerminalStatus === "silent") nativeProgressTerminalStatus = "complete";
		if (canFinishInStream) await nativeStream.prepareForAnswer(payload);
		else await nativeStream.drainBeforeClose();
		progressDraft.markFinalReplyStarted();
		if (canFinishInStream) {
			await appendNativeProgressCompletion();
			return await delivery.deliverWithStreaming({
				payload,
				kind,
				onMessageTooLong: nativeStream.retryAnswerOnNewMessage
			});
		}
		const result = await delivery.deliverNormally({
			payload,
			kind,
			forcedThreadTs: finalThreadTs,
			supersedesProgress: true
		});
		await appendNativeProgressCompletion();
		return result;
	};
	const finishNativeProgressTurn = async (completionChunks) => {
		if (delivery.nativeProgressStreamStartPromise) await delivery.nativeProgressStreamStartPromise.catch(() => null);
		const closeout = await delivery.finishStream(completionChunks);
		if (completionChunks?.length && closeout.landed) nativeStream.completionSent = true;
		await previewLifecycle.cleanup();
		draftStream?.forceNewMessage();
		delivery.streamSession = null;
		delivery.nativeProgressStreamStartPromise = null;
		delivery.nativeProgressStreamThreadTs = void 0;
		delivery.streamFailed = false;
	};
	const pushPlanProgress = async (steps, explanation, explanationFormat) => {
		if (compactProgress) return false;
		return await progressDraft.pushPlanProgress(steps, {
			explanation,
			explanationFormat
		});
	};
	const updateDraftFromPartial = (text) => {
		if (isProgressMode) return false;
		const trimmed = text && sanitizeAssistantVisibleText(text).trimEnd();
		if (!trimmed) return false;
		progressDraft.resetActivity({ suppressed: true });
		if (slackStreaming.mode === "block") {
			const next = applyAppendOnlyStreamUpdate({
				incoming: trimmed,
				...appendState
			});
			appendState = next;
			if (next.changed) draftStream?.update(next.rendered);
		} else draftStream?.update(trimmed);
		return false;
	};
	const pushReasoningProgress = async (payload) => {
		if (!payload?.text) return false;
		if (!isProgressMode) return await pushSlackReasoningPreview(progressDraft, payload, previewToolProgressEnabled);
		if (reasoningCards.enabled) return await reasoningCards.push(payload);
		return await progressDraft.pushReasoningProgress(payload.text, { snapshot: payload.isReasoningSnapshot === true });
	};
	const resetDraftDeliveryState = () => {
		appendState = {
			rendered: "",
			source: ""
		};
	};
	const beginNewProgressTurn = async (options) => {
		if (useNativeProgressStreaming) {
			if (options?.force !== true) {
				if (!nativeUpdatesStopped) return false;
				await nativeFinalDelivery;
			}
			await cancelNativeUpdates();
			await drainNativeProgressBeforeClose();
		}
		const priorSnapshot = progressDraft.getSnapshot();
		const completionChunks = useNativeProgressStreaming ? terminalChunks() : void 0;
		if (!progressDraft.beginNewTurn(options)) return false;
		if (useNativeProgressStreaming) await finishNativeProgressTurn(completionChunks);
		else {
			await progressCard.finalize("success", { snapshot: priorSnapshot });
			await previewLifecycle.cleanup();
			draftStream?.forceNewMessage();
			await dropDetachedProgressCards();
		}
		resetProgressTurnState();
		nativeProgressTerminalStatus = "silent";
		nativeUpdatesStopped = false;
		nativeUpdates.resetThrottleWindow();
		progressCard.reset();
		previewLifecycle.reset();
		delivery.resetDeliveryTracker();
		return true;
	};
	const onDraftBoundary = draftStream ? async () => {
		if (isProgressMode) await beginNewProgressTurn();
		else resetDraftDeliveryState();
		progressDraft.beginAssistantMessage();
	} : void 0;
	const onQueuedFollowupAdmitted = draftStream ? async () => {
		await draftStream.flush();
		if (isProgressMode) {
			await beginNewProgressTurn({ force: true });
			return;
		}
		await previewLifecycle.cleanup();
		previewLifecycle.reset();
		draftStream.forceNewMessage();
		delivery.resetDeliveryTracker();
		resetDraftDeliveryState();
		progressDraft.reset();
	} : void 0;
	const onQueuedFollowupSettled = draftStream ? async (outcome, delivered) => {
		if (useDraftProgressCard) {
			if (!progressCard.hasTerminalized) await draftStream.clear();
			await dropDetachedProgressCards();
			return;
		}
		progressDraft.markFinalReplyStarted();
		if (useNativeProgressStreaming) {
			await cancelNativeUpdates();
			await drainNativeProgressBeforeClose();
			await finishNativeProgressTurn(terminalChunks(outcome, delivered));
		} else {
			await draftStream.stop();
			await previewLifecycle.cleanup();
		}
	} : void 0;
	return {
		draftStream,
		previewLifecycle,
		useDraftProgressCard,
		useNativeProgressStreaming,
		progressDraftActive,
		canRenderPlanProgress: progressDraftActive && !compactProgress,
		preambleOnlyProgress,
		suppressDefaultToolProgressMessages: quietProgress || progressDraft.suppressDefaultToolProgressMessages,
		progressDraft,
		progressWorkCounter,
		commentaryProgressEnabled,
		async cancel() {
			progressDraft.cancel();
			await cancelNativeUpdates();
		},
		markNativeProgressCompletionSent() {
			nativeStream.completionSent = true;
		},
		onReplyPending: () => {
			if (nativeProgressTerminalStatus === "silent") nativeProgressTerminalStatus = "waiting";
		},
		get nativeProgressTerminalStatus() {
			return nativeProgressTerminalStatus;
		},
		appendNativeNarration,
		noteItemActivity,
		terminalChunks,
		deliverNativeFinal,
		drainNativeProgressBeforeClose,
		dropDetachedProgressCards,
		finalizeDraftProgressCard: progressCard.finalize,
		onVisibleWorkSessions: progressCard.onVisibleWorkSessions,
		onDraftBoundary,
		onQueuedFollowupAdmitted,
		onQueuedFollowupSettled,
		pushPlanProgress,
		pushReasoningProgress,
		reasoningCards,
		updateDraftFromPartial
	};
}
// extensions/slack/src/monitor/message-handler/dispatch-setup.ts
async function createSlackDispatchSetup(prepared) {
	const { ctx, account, message, route } = prepared;
	const slackClient = prepared.eventScope?.client ?? ctx.app.client;
	const slackClientOptions = {
		...ctx.app.webClientOptions,
		...prepared.eventScope ? { teamId: prepared.eventScope.teamId } : {}
	};
	const slackStreamFallbackTeamId = prepared.eventScope?.teamId ?? ctx.teamId;
	const cfg = ctx.cfg;
	const runtime = ctx.runtime;
	const outboundIdentity = resolveAgentOutboundIdentity(cfg, route.agentId);
	const slackIdentity = outboundIdentity ? {
		username: outboundIdentity.name,
		iconUrl: outboundIdentity.avatarUrl,
		iconEmoji: outboundIdentity.emoji
	} : prepared.relayIdentity;
	const { forcedReplyThreadTs, replyToMode: replyDeliveryMode } = prepared;
	const threadContext = resolveSlackThreadContext({
		message,
		replyToMode: replyDeliveryMode
	});
	const statusThreadTs = forcedReplyThreadTs ?? threadContext.messageThreadId;
	const isThreadReply = threadContext.isThreadReply;
	const sourceReplyDeliveryMode = resolveChannelMessageSourceReplyDeliveryMode({
		cfg,
		ctx: prepared.ctxPayload
	});
	const sourceRepliesAreToolOnly = sourceReplyDeliveryMode === "message_tool_only";
	const suppressRoomEventTyping = prepared.ctxPayload.InboundEventKind === "room_event";
	const messageSentHookTarget = prepared.ctxPayload.OriginatingTo ?? prepared.ctxPayload.To ?? prepared.replyTarget;
	const messageSentHookContext = {
		sessionKeyForInternalHooks: prepared.ctxPayload.SessionKey ?? route.sessionKey,
		isGroup: prepared.isRoomish,
		groupId: prepared.isRoomish ? message.channel : void 0
	};
	const reactionMessageTs = prepared.ackReactionMessageTs;
	const messageTs = message.ts ?? message.event_ts;
	const incomingThreadTs = message.thread_ts;
	let didSetStatus = false;
	let statusWasSet = false;
	let didAddTypingReaction = false;
	const statusReactionsEnabled = prepared.ctxPayload.InboundEventKind !== "room_event" && Boolean(prepared.ackReactionPromise) && Boolean(reactionMessageTs) && cfg.messages?.statusReactions?.enabled === true;
	const updateReaction = (send, targetTs, emoji) => send(message.channel, targetTs, emoji, {
		token: ctx.botToken,
		client: slackClient
	});
	const statusReactions = createStatusReactionController({
		enabled: statusReactionsEnabled,
		adapter: {
			setReaction: async (emoji) => {
				await updateReaction(reactSlackMessage, reactionMessageTs ?? "", emoji);
			},
			removeReaction: async (emoji) => {
				await updateReaction(removeSlackReaction, reactionMessageTs ?? "", emoji);
			}
		},
		initialEmoji: prepared.ackReactionValue || "eyes",
		presentation: "acknowledgement",
		onError: (err) => {
			logAckFailure({
				log: logVerbose,
				channel: "slack",
				target: `${message.channel}/${message.ts}`,
				error: err
			});
		}
	});
	if (statusReactionsEnabled) statusReactions.setQueued();
	const hasRepliedRef = { value: false };
	const replyPlan = createSlackReplyDeliveryPlan({
		replyToMode: replyDeliveryMode,
		incomingThreadTs: forcedReplyThreadTs ?? incomingThreadTs,
		messageTs,
		hasRepliedRef,
		isThreadReply: Boolean(forcedReplyThreadTs) || isThreadReply
	});
	const slackStreaming = resolveSlackStreamingConfig({ streaming: account.config.streaming });
	const streamThreadHint = forcedReplyThreadTs ?? replyPlan.peekThreadTs();
	const slackProgressStyle = resolveSlackProgressStyle(account.config, Boolean(streamThreadHint));
	const quietProgress = slackStreaming.mode === "progress" && slackProgressStyle === "none";
	const typingTarget = statusThreadTs ? `${message.channel}/${statusThreadTs}` : message.channel;
	const typingReaction = quietProgress && account.config.typingReaction === void 0 ? "hourglass_flowing_sand" : ctx.typingReaction;
	const threadStatusGate = { hasVisibleOutput: () => false };
	const onTypingError = (action, error) => {
		logTypingFailure({
			log: (messageValue) => runtime.error?.(danger(messageValue)),
			channel: "slack",
			action,
			target: typingTarget,
			error
		});
	};
	const { onModelSelected, ...replyPipeline } = createChannelMessageReplyPipeline({
		cfg,
		agentId: route.agentId,
		channel: "slack",
		accountId: route.accountId,
		transformReplyPayload: sanitizeSlackMonitorReplyPayload,
		typing: {
			start: async () => {
				if (!didSetStatus && !threadStatusGate.hasVisibleOutput()) {
					didSetStatus = true;
					statusWasSet = await ctx.setSlackSessionStatus({
						channelId: message.channel,
						threadTs: statusThreadTs,
						status: "processing",
						title: prepared.sessionDisplayName ?? prepared.ctxPayload.ThreadLabel,
						eventScope: prepared.eventScope
					});
				}
				if (typingReaction && message.ts) {
					didAddTypingReaction = true;
					await updateReaction(reactSlackMessage, message.ts, typingReaction).catch((err) => {
						logVerbose(`slack send: typing reaction failed: ${formatSlackError(err)}`);
					});
				}
			},
			stop: async () => {
				if (didSetStatus) {
					didSetStatus = false;
					const reportFailure = statusWasSet;
					statusWasSet = false;
					const restored = await ctx.setSlackSessionStatus({
						channelId: message.channel,
						threadTs: statusThreadTs,
						status: "active",
						eventScope: prepared.eventScope
					});
					if (reportFailure && !restored) runtime.error?.("Slack session status could not return to active after processing. Enable verbose logging to inspect the Slack API failure.");
				}
				if (didAddTypingReaction && typingReaction && message.ts) {
					didAddTypingReaction = false;
					await updateReaction(removeSlackReaction, message.ts, typingReaction).catch((err) => {
						logVerbose(`slack send: typing reaction removal failed: ${formatSlackError(err)}`);
					});
				}
			},
			onStartError: (err) => onTypingError("start", err),
			onStopError: (err) => onTypingError("stop", err)
		}
	});
	const hookRunner = getGlobalHookRunner();
	const modifyingHooksRegistered = (hookRunner?.hasHooks("reply_payload_sending") ?? false) || (hookRunner?.hasHooks("message_sending") ?? false);
	const allowPreHookProviderStreaming = !prepared.ctxPayload.GroupThread && !modifyingHooksRegistered;
	const previewStreamingEnabled = allowPreHookProviderStreaming && !sourceRepliesAreToolOnly && !quietProgress && slackStreaming.mode !== "off";
	const hasSlackCustomIdentity = hasSlackMessageIdentity(slackIdentity);
	const streamingEnabled = !prepared.ctxPayload.GroupThread && !sourceRepliesAreToolOnly && (allowPreHookProviderStreaming || slackStreaming.mode !== "progress") && isSlackStreamingEnabled({
		mode: slackStreaming.mode,
		nativeStreaming: slackStreaming.nativeStreaming,
		nativeProgressTaskCards: resolveSlackNativeProgressTaskCards(account.config, slackProgressStyle)
	});
	const useStreaming = streamingEnabled && Boolean(streamThreadHint);
	if (streamingEnabled && !streamThreadHint) logVerbose("slack-stream: streaming disabled — no reply thread target available");
	const shouldUseDraftStream = previewStreamingEnabled && !useStreaming;
	const blockStreamingEnabled = resolveChannelStreamingBlockEnabled(account.config);
	return {
		prepared,
		slackClient,
		slackClientOptions,
		slackStreamFallbackTeamId,
		cfg,
		runtime,
		slackIdentity,
		statusThreadTs,
		isThreadReply,
		replyDeliveryMode,
		sourceReplyDeliveryMode,
		suppressRoomEventTyping,
		messageSentHookTarget,
		messageSentHookContext,
		statusReactionsEnabled,
		statusReactions,
		hasRepliedRef,
		threadStatusGate,
		replyPlan,
		onModelSelected,
		replyPipeline,
		slackStreaming,
		slackProgressStyle,
		quietProgress,
		streamThreadHint,
		previewStreamingEnabled,
		hasSlackCustomIdentity,
		shouldUseDraftStream,
		disableBlockStreaming: sourceRepliesAreToolOnly || quietProgress || useStreaming || shouldUseDraftStream ? true : typeof blockStreamingEnabled === "boolean" ? !blockStreamingEnabled : void 0,
		useStreaming
	};
}
// extensions/slack/src/monitor/message-handler/dispatch-streaming.ts
function createSlackStreamingDeliveryRuntime(setup) {
	const { isThreadReply, messageSentHookContext, messageSentHookTarget, prepared, replyDeliveryMode, replyPlan, runtime, slackClient, slackClientOptions, slackIdentity, slackStreamFallbackTeamId } = setup;
	const { account, ctx, forcedReplyThreadTs, message, slackMessageMetadata } = prepared;
	const markdownOptions = resolveSlackMarkdownOptions({
		cfg: ctx.cfg,
		accountId: account.accountId
	});
	const boundaryState = {
		streamBoundary: null,
		interruptedThreadTs: void 0
	};
	const streamRowLimit = resolveSlackNativeMessageRowLimit(account.config);
	const state = {
		streamSession: null,
		streamRowLimit,
		streamLedger: new SlackStreamMessageLedger(streamRowLimit),
		...boundaryState,
		streamInterrupted: false,
		nativeProgressStreamStartPromise: null,
		nativeProgressStreamThreadTs: void 0,
		streamFailed: false,
		pendingTextIsProgress: false,
		usedReplyThreadTs: void 0,
		usedBlockReplyThreadTs: void 0,
		observedReplyDelivery: false
	};
	const startStream = async (params) => {
		const boundary = trackSlackDraftMessage({
			accountId: account.accountId,
			teamId: prepared.eventScope?.teamId,
			channelId: message.channel,
			threadTs: message.thread_ts,
			deliveryThreadTs: params.threadTs,
			onInterveningMessage: () => {
				state.streamInterrupted = true;
			}
		});
		state.streamBoundary = boundary;
		try {
			const session = await startSlackStream({
				client: slackClient,
				clientOptions: slackClientOptions,
				channel: message.channel,
				...params,
				...slackIdentity ? { identity: slackIdentity } : {},
				teamId: await resolveSlackStreamRecipientTeamId({
					client: slackClient,
					token: ctx.botToken,
					userId: message.user,
					fallbackTeamId: slackStreamFallbackTeamId
				}),
				userId: message.user
			});
			state.streamSession = session;
			state.streamLedger = new SlackStreamMessageLedger(streamRowLimit);
			state.streamLedger.record(params);
			state.interruptedThreadTs = void 0;
			if (session.streamer.ts) boundary.setMessageTs(session.streamer.ts);
			return session;
		} catch (error) {
			boundary.stop();
			if (state.streamBoundary === boundary) state.streamBoundary = null;
			throw error;
		}
	};
	const deliverPreparedReply = (reply, replyThreadTs, deferMessageSentHooks = false) => deliverReplies({
		cfg: ctx.cfg,
		replies: [reply],
		target: prepared.replyTarget,
		token: ctx.botToken,
		accountId: account.accountId,
		runtime,
		textLimit: ctx.textLimit,
		mediaMaxBytes: ctx.mediaMaxBytes,
		replyThreadTs,
		replyToMode: replyDeliveryMode,
		...slackIdentity ? { identity: slackIdentity } : {},
		...slackMessageMetadata ? { metadata: slackMessageMetadata } : {},
		...messageSentHookContext,
		messageSentHookTarget,
		...deferMessageSentHooks ? { deferMessageSentHooks: true } : {},
		eventScope: prepared.eventScope
	});
	const emitStreamedDelivery = (content, result) => {
		emitSlackMessageSentHooks({
			...messageSentHookContext,
			to: messageSentHookTarget,
			accountId: account.accountId,
			content,
			...result
		});
	};
	const deliveredKeys = /* @__PURE__ */ new Set();
	const markDelivered = (key) => {
		if (key) deliveredKeys.add(key);
	};
	const markPreviewPayloadDelivered = (params) => {
		const preparedReply = prepareSlackReply(params.payload, markdownOptions);
		markDelivered(buildSlackEventDeliveryKey(params, preparedReply));
		const nextThreadTs = replyPlan.peekThreadTs();
		if (nextThreadTs !== params.threadTs) markDelivered(buildSlackEventDeliveryKey({
			...params,
			threadTs: nextThreadTs
		}, preparedReply));
	};
	const resolveDeliveryThreadTs = (params) => {
		const plannedThreadTs = params.forcedThreadTs ? void 0 : replyPlan.nextThreadTs();
		return params.forcedThreadTs ?? plannedThreadTs ?? (params.kind === "block" ? state.usedBlockReplyThreadTs : void 0);
	};
	const rememberDeliveredThreadTs = (kind, deliveredThreadTs) => {
		if (!deliveredThreadTs) return;
		state.usedReplyThreadTs ??= deliveredThreadTs;
		if (kind === "block") state.usedBlockReplyThreadTs = deliveredThreadTs;
	};
	const stopStream = (session, chunks) => stopSlackStream({
		session,
		...chunks?.length ? { chunks } : {},
		...slackMessageMetadata ? { metadata: slackMessageMetadata } : {}
	});
	const deliverRejectedText = async (session, fallbackError) => {
		if (session.stoppedBySlack) return;
		const fallbackText = fallbackError.pendingText.trim();
		if (!fallbackText) return;
		const sent = await deliverPreparedReply(prepareSlackReply({ text: fallbackText }, markdownOptions), session.threadTs, true);
		if (!sent?.receipt.platformMessageIds.length) return;
		state.observedReplyDelivery = true;
		state.usedReplyThreadTs ??= session.threadTs;
		logVerbose(`slack-stream: streamed delivery failed (${fallbackError.slackCode}); delivered ${fallbackText.length} chars via deliverReplies fallback`);
		return {
			visibleReplySent: true,
			messageIds: sent.receipt.platformMessageIds,
			receipt: sent.receipt,
			threadId: sent.threadTs ?? session.threadTs
		};
	};
	const deliverPendingStreamFallback = async (session, err) => {
		if (session.stoppedBySlack) return;
		let fallbackError = err;
		if (!session.stopped && !(err instanceof SlackStreamMessageTooLongError)) try {
			const stopResult = await stopStream(session);
			if (session.stoppedBySlack) return;
			state.observedReplyDelivery = true;
			state.usedReplyThreadTs ??= session.threadTs;
			return {
				visibleReplySent: session.delivered,
				...stopResult.messageId ? { messageIds: [stopResult.messageId] } : {},
				threadId: session.threadTs
			};
		} catch (stopErr) {
			if (stopErr instanceof SlackStreamNotDeliveredError) fallbackError = stopErr;
			else throw stopErr;
		}
		const result = await deliverRejectedText(session, fallbackError);
		if (!result) return;
		if (fallbackError.slackCode !== "message_not_in_streaming_state") markSlackStreamFallbackDelivered(session);
		if (!session.stopped) try {
			await stopStream(session);
		} catch (finalizeErr) {
			runtime.error?.(danger(`slack-stream: failed to finalize native stream after fallback delivery: ${formatSlackError(finalizeErr)}`));
		}
		return result;
	};
	const unansweredTitle = (chunks) => {
		const title = chunks?.find((chunk) => chunk.type === "plan_update");
		return title && isSlackUnansweredTitle(title.title) ? title : void 0;
	};
	const recoverRejectedCompletion = async (session, chunks, error) => {
		if (session.stoppedBySlack) return;
		const title = unansweredTitle(chunks);
		if (error instanceof SlackStreamNotDeliveredError) await deliverPendingStreamFallback(session, error).catch((err) => {
			state.streamFailed = true;
			runtime.error?.(danger(`slack-stream: buffered delivery failed: ${formatSlackError(err)}`));
		});
		else if (error !== null && getSlackWebApiErrorData(error)?.error !== "message_not_in_streaming_state") return;
		if (title && !session.stoppedBySlack) await deliverPreparedReply(prepareSlackReply({ text: title.title }, markdownOptions), session.threadTs).catch((err) => {
			state.streamFailed = true;
			runtime.error?.(danger(`slack-stream: status delivery failed: ${formatSlackError(err)}`));
		});
	};
	const finishStream = async (chunks, continuing = false) => {
		state.streamBoundary?.stop();
		state.streamBoundary = null;
		const session = state.streamSession;
		let landed = false;
		if (session && !session.stopped) {
			const finalChunks = continuing ? void 0 : chunks;
			const unanswered = unansweredTitle(finalChunks);
			let rejection = null;
			try {
				try {
					landed = !(await stopStream(session, chunks)).rejected;
				} catch (error) {
					if (error instanceof SlackStreamMessageTooLongError && chunks?.length) {
						if (session.stoppedBySlack) return {
							landed: false,
							chunksRejected: true
						};
						if (error.pendingText.trim()) {
							if (!await deliverRejectedText(session, error).catch((err) => {
								runtime.error?.(danger(`slack-stream: buffered delivery failed: ${formatSlackError(err)}`));
							})) {
								state.streamFailed = true;
								await recoverRejectedCompletion(session, finalChunks, null);
								return {
									landed: false,
									chunksRejected: true
								};
							}
						}
						markSlackStreamFallbackDelivered(session);
						if (unanswered && chunks.length > 1) try {
							landed = !(await stopStream(session, [unanswered])).rejected;
						} catch (retryError) {
							if (!(retryError instanceof SlackStreamMessageTooLongError)) throw retryError;
							markSlackStreamFallbackDelivered(session);
						}
						if (!landed && !session.stopped && !session.stoppedBySlack) await stopStream(session);
					} else if (error instanceof SlackStreamNotDeliveredError) rejection = error;
					else throw error;
				}
				state.observedReplyDelivery ||= session.delivered;
				if (!landed) await recoverRejectedCompletion(session, finalChunks, rejection);
			} catch (error) {
				state.streamFailed = true;
				runtime.error?.(danger(`slack-stream: failed to stop stream: ${formatSlackError(error)}`));
			}
		}
		landed &&= !session?.stoppedBySlack;
		return {
			landed,
			chunksRejected: Boolean(chunks?.length) && !landed
		};
	};
	const sealStream = async (chunks) => {
		const threadTs = state.streamSession?.threadTs ?? state.nativeProgressStreamThreadTs;
		const finished = await finishStream(chunks, true);
		if (state.streamSession?.stoppedBySlack) return;
		state.streamSession = null;
		state.interruptedThreadTs = threadTs;
		return {
			threadTs,
			chunksRejected: finished.chunksRejected
		};
	};
	const rotateInterruptedStream = async () => {
		if (!state.streamInterrupted) return;
		await state.nativeProgressStreamStartPromise?.catch(() => null);
		if (!state.streamInterrupted) return;
		state.streamInterrupted = false;
		if (state.streamSession?.stoppedBySlack) {
			state.streamBoundary?.stop();
			state.streamBoundary = null;
			return;
		}
		return (await sealStream())?.threadTs;
	};
	const deliverNormally = async (params) => {
		if (state.streamSession?.stoppedBySlack) return { visibleReplySent: false };
		await rotateInterruptedStream();
		if (state.streamSession?.stoppedBySlack) return { visibleReplySent: false };
		const replyThreadTs = params.forcedThreadTs ?? state.interruptedThreadTs ?? resolveDeliveryThreadTs(params);
		const deliveryReplyThreadTs = replyDeliveryMode === "off" && !forcedReplyThreadTs && !isThreadReply ? void 0 : replyThreadTs;
		const preparedReply = prepareSlackReply(params.payload, markdownOptions);
		const deliveryKey = buildSlackEventDeliveryKey({
			kind: params.kind,
			payload: params.payload,
			threadTs: deliveryReplyThreadTs
		}, preparedReply);
		if (deliveryKey && deliveredKeys.has(deliveryKey)) return { visibleReplySent: false };
		const session = state.streamSession;
		const discardProgress = params.supersedesProgress && state.pendingTextIsProgress;
		const sent = await deliverPreparedReply(preparedReply, deliveryReplyThreadTs);
		if (!sent?.receipt.platformMessageIds.length) return { visibleReplySent: false };
		if (discardProgress && session?.pendingText && !session.stopped) markSlackStreamFallbackDelivered(session);
		state.observedReplyDelivery = true;
		const deliveredThreadTs = resolveSlackReplyThreadTs({
			replyToMode: replyDeliveryMode,
			replyToId: params.payload.replyToId,
			threadId: deliveryReplyThreadTs,
			replyToCurrent: params.payload.replyToCurrent
		});
		rememberDeliveredThreadTs(params.kind, deliveredThreadTs);
		replyPlan.markSent();
		markDelivered(deliveryKey);
		return {
			visibleReplySent: true,
			messageIds: sent.receipt.platformMessageIds,
			receipt: sent.receipt,
			threadId: sent.threadTs ?? deliveredThreadTs
		};
	};
	const isStreamingEligible = (payload, options) => {
		const reply = resolveSendableOutboundReplyParts(payload);
		const renderPlan = resolveSlackReplyRenderPlan(payload, payload.text, markdownOptions);
		const plannedBlocks = renderPlan.mode === "single" ? renderPlan.blocks : renderPlan.blockPart?.blocks;
		const previewThreadTs = state.streamSession?.threadTs ?? state.interruptedThreadTs ?? state.nativeProgressStreamThreadTs;
		const finalThreadTs = resolveSlackReplyThreadTs({
			replyToMode: replyDeliveryMode,
			replyToId: payload.replyToId,
			threadId: previewThreadTs,
			replyToCurrent: payload.replyToCurrent
		});
		return !state.streamFailed && (!previewThreadTs || finalThreadTs === previewThreadTs) && !reply.hasMedia && renderPlan.mode !== "split" && !renderPlan.textIsSlackPlainText && !plannedBlocks?.length && !resolveSlackReplyBlocks(payload)?.length && reply.hasText && (!options?.maxTextBytes || countSlackTextUtf8Bytes(reply.trimmedText) <= options.maxTextBytes);
	};
	const deliverWithStreaming = async (params) => {
		if (state.streamSession?.stoppedBySlack) return { visibleReplySent: false };
		if (!isStreamingEligible(params.payload)) return await deliverNormally({
			payload: params.payload,
			kind: params.kind,
			forcedThreadTs: state.streamSession?.threadTs ?? state.nativeProgressStreamThreadTs
		});
		if (!state.streamSession && state.nativeProgressStreamStartPromise) await state.nativeProgressStreamStartPromise;
		await rotateInterruptedStream();
		if (state.streamSession?.stoppedBySlack) return { visibleReplySent: false };
		let session = state.streamSession;
		const threadTs = resolveSlackReplyThreadTs({
			replyToMode: replyDeliveryMode,
			replyToId: params.payload.replyToId,
			threadId: session?.threadTs ?? state.interruptedThreadTs ?? replyPlan.nextThreadTs(),
			replyToCurrent: params.payload.replyToCurrent
		});
		if (state.streamFailed || !threadTs) {
			state.streamFailed = true;
			return await deliverNormally({
				payload: params.payload,
				kind: params.kind,
				forcedThreadTs: threadTs ?? state.nativeProgressStreamThreadTs
			});
		}
		const hookContent = resolveSendableOutboundReplyParts(params.payload).trimmedText;
		const text = params.streamText ?? hookContent;
		const deliveryKey = buildSlackEventDeliveryKey({
			...params,
			threadTs,
			textOverride: text
		}, prepareSlackReply(params.payload, markdownOptions));
		if (deliveryKey && deliveredKeys.has(deliveryKey)) return { visibleReplySent: false };
		let messageId;
		let fallbackDelivery;
		state.pendingTextIsProgress = false;
		const sendText = async () => {
			if (session) {
				const streamText = `${params.appendSeparator === false ? "" : "\n"}${text}`;
				state.streamLedger.record({ text: streamText });
				await appendSlackStream({
					session,
					text: streamText,
					chunks: []
				});
			} else session = await startStream({
				threadTs,
				text,
				chunks: [],
				...params.taskDisplayMode ? { taskDisplayMode: params.taskDisplayMode } : {}
			});
			messageId = session.streamer.ts;
		};
		try {
			try {
				await sendText();
			} catch (error) {
				if (!(error instanceof SlackStreamMessageTooLongError) || !session || !await params.onMessageTooLong?.(session)) throw error;
				session = state.streamSession;
				await sendText();
			}
		} catch (error) {
			state.streamFailed = true;
			if (!(error instanceof SlackStreamNotDeliveredError)) {
				emitStreamedDelivery(hookContent, {
					success: false,
					error: formatErrorMessage(error)
				});
				throw error;
			}
			if (!session) return await deliverNormally({
				payload: params.payload,
				kind: params.kind,
				forcedThreadTs: threadTs
			});
			try {
				const fallback = await deliverPendingStreamFallback(session, error);
				if (!fallback && !session.stoppedBySlack) throw error;
				fallbackDelivery = fallback;
				messageId = fallback?.receipt ? void 0 : fallback?.messageIds?.[0];
			} catch (fallbackError) {
				emitStreamedDelivery(hookContent, {
					success: false,
					error: formatErrorMessage(fallbackError)
				});
				throw fallbackError;
			}
		}
		if (!session) return { visibleReplySent: false };
		if (session.stoppedBySlack && session.pendingText) {
			emitStreamedDelivery(hookContent, {
				success: false,
				error: "Stopped by Slack user"
			});
			return { visibleReplySent: false };
		}
		if (!fallbackDelivery?.visibleReplySent && (!session.delivered || session.pendingText)) return { visibleReplySent: false };
		state.observedReplyDelivery = true;
		rememberDeliveredThreadTs(params.kind, threadTs);
		replyPlan.markSent();
		markDelivered(deliveryKey);
		emitStreamedDelivery(hookContent, {
			success: true,
			...messageId ? { messageId } : {}
		});
		return fallbackDelivery ?? {
			visibleReplySent: true,
			...messageId ? { messageIds: [messageId] } : {},
			threadId: threadTs
		};
	};
	const nativeFinalThreadTs = () => state.streamSession?.threadTs ?? state.interruptedThreadTs ?? state.nativeProgressStreamThreadTs;
	const canFinishNativeFinal = (payload, streamReady) => payload.isError !== true && streamReady && Boolean(state.streamSession || state.interruptedThreadTs) && isStreamingEligible(payload, { maxTextBytes: 4e3 });
	return Object.assign(state, {
		canFinishNativeFinal,
		recoverRejectedCompletion,
		sealStream,
		deliverNormally,
		deliverWithStreaming,
		finishStream,
		isStreamingEligible,
		markPreviewPayloadDelivered,
		nativeFinalThreadTs,
		rememberDeliveredThreadTs,
		rotateInterruptedStream,
		startStream,
		resetDeliveryTracker: () => deliveredKeys.clear()
	});
}
// extensions/slack/src/monitor/message-handler/failure-notice.ts
function isSlackTurnExplicitlyAddressed(context) {
	return context.ExplicitlyMentionedBot === true || context.MentionSource === "explicit_bot" || context.MentionSource === "subteam" || context.MentionSource === "mention_pattern" || context.MentionSource === "command_bypass" || context.CommandTurn?.kind !== void 0 && context.CommandTurn.kind !== "normal" && context.CommandTurn.authorized;
}
function createSlackFailureNoticePolicy(params, hasVisibleReply) {
	const { context, accountId, channelId, failureNoticeThreadTs, failureNoticeTeamId, statusThreadTs } = params;
	let sawTerminalFailurePayload = false;
	let pendingFailureNotice;
	const filterPassiveThreadFailure = (payload) => {
		if (payload.isError !== true || context.ChatType !== "channel" || isReplyPayloadNonTerminalToolErrorWarning(payload)) return payload;
		sawTerminalFailurePayload = true;
		if (hasVisibleReply()) return payload;
		const explicitlyAddressed = isSlackTurnExplicitlyAddressed(context);
		const noticeThreadTs = failureNoticeThreadTs ?? (explicitlyAddressed ? statusThreadTs : void 0);
		const notice = {
			accountId,
			channelId,
			...noticeThreadTs ? { threadTs: noticeThreadTs } : {},
			failureText: payload.text ?? "",
			...failureNoticeTeamId ? { teamId: failureNoticeTeamId } : {}
		};
		if (failureNoticeThreadTs && !explicitlyAddressed && context.MentionSource !== "implicit_thread" && !hasSlackThreadParticipation(notice.accountId, notice.channelId, failureNoticeThreadTs, failureNoticeTeamId)) {
			logVerbose("slack: suppressed passive failure before thread participation");
			return null;
		}
		if (!explicitlyAddressed && hasSlackThreadFailureNotice(notice)) {
			logVerbose("slack: suppressed repeated passive channel or thread failure");
			return null;
		}
		pendingFailureNotice = notice;
		return payload;
	};
	return {
		filter: filterPassiveThreadFailure,
		recordDelivered(payload) {
			if (pendingFailureNotice && (!payload || payload.isError === true && !isReplyPayloadNonTerminalToolErrorWarning(payload) && (payload.text ?? "") === pendingFailureNotice.failureText)) {
				recordSlackThreadFailureNotice(pendingFailureNotice);
				pendingFailureNotice = void 0;
			}
		},
		complete() {
			if (!sawTerminalFailurePayload && context.ChatType === "channel") clearSlackThreadFailureNotice({
				accountId,
				channelId,
				...failureNoticeThreadTs ? { threadTs: failureNoticeThreadTs } : {},
				...failureNoticeTeamId ? { teamId: failureNoticeTeamId } : {}
			});
		}
	};
}
function createSlackQueuedFailureNoticePolicy(params, beginSessionRun) {
	let visibleReplySent = false;
	let policy = createSlackFailureNoticePolicy(params, () => visibleReplySent);
	return {
		begin() {
			visibleReplySent = false;
			policy = createSlackFailureNoticePolicy(params, () => visibleReplySent);
			const release = beginSessionRun();
			return (settlement) => {
				if (settlement?.completed && !settlement.failed && !settlement.transportPending) policy.complete();
				release();
			};
		},
		shouldSuppressReply: (payload) => policy.filter(payload) === null,
		onReplyDelivered(payload) {
			policy.recordDelivered(payload);
			visibleReplySent = true;
		}
	};
}
// extensions/slack/src/monitor/message-handler/dispatch.ts
function formatSlackGroupThreadReply(text, participant) {
	return `**${participant.name.replace(/[\\`*_{}[\]()<>#!|]/g, "\\$&").replace(/\s+/g, " ")}**\n${text}`;
}
async function dispatchPreparedSlackMessage(prepared) {
	const setup = await createSlackDispatchSetup(prepared);
	const explicitlyAddressed = prepared.ctxPayload.ChatType === "channel" && isSlackTurnExplicitlyAddressed(prepared.ctxPayload);
	const beginSessionRun = (addressed = explicitlyAddressed) => registerSlackSessionRun(prepared.ctx, {
		channelId: prepared.message.channel,
		threadTs: setup.streamThreadHint,
		requestRootTs: (prepared.ctxPayload.ChatType === "group" || prepared.ctxPayload.ChatType === "channel") && !setup.isThreadReply ? prepared.message.ts : void 0,
		eventScope: prepared.eventScope
	}, {
		...prepared.route,
		sessionKey: prepared.ctxPayload.SessionKey ?? prepared.route.sessionKey
	}, addressed);
	const upstreamLifecycle = prepared.turnAdoptionLifecycle;
	const { ThreadStarterBody, ThreadHistoryBodyForReusedSession, ThreadHistoryBody } = prepared.ctxPayload;
	const queuedBody = ThreadStarterBody ?? ThreadHistoryBodyForReusedSession?.body ?? ThreadHistoryBody;
	let releaseDeferred;
	const turnAdoptionLifecycle = upstreamLifecycle && {
		...upstreamLifecycle,
		queuedThreadStarter: prepared.readQueuedThreadStarter && queuedBody ? {
			body: queuedBody,
			history: !ThreadStarterBody,
			label: prepared.ctxPayload.ThreadLabel,
			read: prepared.readQueuedThreadStarter
		} : void 0,
		onDeferred: () => {
			const accepted = upstreamLifecycle.onDeferred?.();
			if (accepted !== false) releaseDeferred ??= beginSessionRun(false);
			return accepted;
		},
		onSettled: () => {
			releaseDeferred?.();
			return upstreamLifecycle.onSettled?.();
		}
	};
	const release = beginSessionRun();
	await dispatchSlackMessageWithSetup(setup, beginSessionRun, turnAdoptionLifecycle).finally(release);
}
async function dispatchSlackMessageWithSetup(setup, beginSessionRun, turnAdoptionLifecycle) {
	const { prepared } = setup;
	const { account, ctx, message, route } = prepared;
	const markdownOptions = resolveSlackMarkdownOptions({
		cfg: ctx.cfg,
		accountId: account.accountId
	});
	const { cfg, disableBlockStreaming, hasSlackCustomIdentity, hasRepliedRef, messageSentHookContext, messageSentHookTarget, onModelSelected, previewStreamingEnabled, replyPipeline, replyPlan, runtime, slackClient, slackStreaming, sourceReplyDeliveryMode, statusReactions, statusReactionsEnabled, statusThreadTs, suppressRoomEventTyping, useStreaming } = setup;
	let dispatchError;
	const delivery = createSlackStreamingDeliveryRuntime(setup);
	const progress = createSlackProgressRuntime({
		setup,
		delivery
	});
	let shouldYieldDraftProgress = async () => false;
	let turnCommentaryVisible = false;
	const { draftStream, previewLifecycle } = progress;
	setup.threadStatusGate.hasVisibleOutput = () => delivery.observedReplyDelivery || previewLifecycle.previewFinalized || Boolean(draftStream?.messageId());
	const failurePolicyParams = {
		context: prepared.ctxPayload,
		accountId: account.accountId,
		channelId: message.channel,
		failureNoticeThreadTs: message.thread_ts,
		failureNoticeTeamId: prepared.eventScope?.teamId,
		statusThreadTs
	};
	const failurePolicy = createSlackFailureNoticePolicy(failurePolicyParams, () => delivery.observedReplyDelivery || previewLifecycle.previewFinalized);
	const deliverSlackPayload = async (incomingPayload, info) => {
		let payload = setup.replyDeliveryMode === "first" ? stripImplicitReplyToId(incomingPayload) : incomingPayload;
		if (info.participant && (payload.text || payload.mediaUrl || payload.mediaUrls?.length)) payload = {
			...payload,
			text: formatSlackGroupThreadReply(payload.text ?? "", info.participant)
		};
		if (info.kind === "final" && slackStreaming.mode === "progress" && (!progress.useNativeProgressStreaming || incomingPayload.isError === true || isReplyPayloadTerminalContent(incomingPayload) && !isHostNoticePayload(incomingPayload))) {
			const supplement = getReplyPayloadTtsSupplement(payload);
			const finalPayload = !progress.useDraftProgressCard && !progress.useNativeProgressStreaming && supplement && !supplement.visibleTextAlreadyDelivered && !payload.text?.trim() ? {
				...payload,
				text: supplement.spokenText
			} : payload;
			return (await previewLifecycle.deliver({
				kind: info.kind,
				payload: finalPayload,
				isError: payload.isError === true,
				deliverNormally: (reply) => progress.useNativeProgressStreaming ? progress.deliverNativeFinal(reply, info.kind) : delivery.deliverNormally({
					payload: reply,
					kind: info.kind,
					forcedThreadTs: setup.replyDeliveryMode === "first" ? void 0 : delivery.usedReplyThreadTs
				}),
				onNormalDelivered: progress.useDraftProgressCard ? async () => {
					if (!await progress.finalizeDraftProgressCard(payload.isError === true ? "error" : "success")) await draftStream?.clear();
				} : void 0
			})).deliveryResult ?? { visibleReplySent: false };
		}
		if (progress.useNativeProgressStreaming) {
			if (info.kind !== "final" && payload.isError !== true && delivery.isStreamingEligible(payload)) return await progress.appendNativeNarration(payload, info.kind);
			return await delivery.deliverNormally({
				payload,
				kind: info.kind,
				forcedThreadTs: delivery.streamSession?.threadTs ?? delivery.nativeProgressStreamThreadTs
			});
		}
		if (useStreaming) return (await previewLifecycle.deliver({
			kind: info.kind,
			payload,
			isError: payload.isError === true,
			deliverNormally: (reply) => delivery.deliverWithStreaming({
				payload: reply,
				kind: info.kind
			})
		})).deliveryResult ?? { visibleReplySent: false };
		const reply = resolveSendableOutboundReplyParts(payload);
		const ttsSupplement = getReplyPayloadTtsSupplement(payload);
		const replySourceText = payload.text ?? ttsSupplement?.spokenText;
		const replyRenderPlan = resolveSlackReplyRenderPlan(payload, replySourceText, markdownOptions);
		const slackBlocks = replyRenderPlan.mode === "single" ? replyRenderPlan.blocks : replyRenderPlan.blockPart?.blocks;
		const requiresSeparateFallbackDelivery = replyRenderPlan.mode === "split" || replyRenderPlan.textIsSlackPlainText === true;
		const trimmedFinalText = replyRenderPlan.mode === "single" ? replyRenderPlan.text.trim() : replyRenderPlan.fallbackText.trim();
		const previewFinalText = replyRenderPlan.mode === "single" && replyRenderPlan.textIsSlackMrkdwn ? trimmedFinalText : normalizeSlackOutboundText((replySourceText ?? "").trim(), markdownOptions);
		const previewFinalTextFitsEdit = countSlackTextUtf8Bytes(previewFinalText) <= SLACK_EDIT_TEXT_MAX_BYTES;
		const shouldRestoreTtsSupplementTextForPreviewFallback = Boolean(ttsSupplement) && ttsSupplement?.visibleTextAlreadyDelivered !== true && Boolean(draftStream) && !previewLifecycle.previewFinalized && !previewLifecycle.finalDelivered && previewStreamingEnabled && !payload.text?.trim();
		let ttsPreviewFinalization;
		return (await previewLifecycle.deliver({
			kind: info.kind,
			payload,
			isError: payload.isError === true,
			adapter: {
				buildFinalEdit: () => {
					const threadTs = delivery.usedReplyThreadTs ?? statusThreadTs;
					const finalThreadTs = resolveSlackReplyThreadTs({
						replyToMode: setup.replyDeliveryMode,
						replyToId: payload.replyToId,
						threadId: replyPlan.peekThreadTs(),
						replyToCurrent: payload.replyToCurrent
					});
					if (hasSlackCustomIdentity || finalThreadTs !== threadTs || !previewStreamingEnabled || reply.hasMedia && !ttsSupplement || payload.isError || requiresSeparateFallbackDelivery || !previewFinalTextFitsEdit || trimmedFinalText.length === 0 && !slackBlocks?.length) return;
					return {
						text: previewFinalText,
						blocks: slackBlocks,
						threadTs
					};
				},
				editFinal: async (preview, edit) => {
					if (ttsSupplement) ttsPreviewFinalization = { threadTs: edit.threadTs };
					if (!await draftStream?.finalizeMessage(preview.messageId, async () => {
						await finalizeSlackPreviewEdit({
							client: slackClient,
							token: ctx.botToken,
							accountId: account.accountId,
							channelId: preview.channelId,
							messageId: preview.messageId,
							text: edit.text,
							...edit.blocks?.length ? { blocks: edit.blocks } : {},
							threadTs: edit.threadTs
						});
					})) throw new Error("Slack preview moved below a newer conversation message");
				},
				createPreviewReceipt: (preview, edit) => createMessageReceiptFromOutboundResults({
					results: [{
						channel: "slack",
						channelId: preview.channelId,
						messageId: preview.messageId
					}],
					threadId: edit.threadTs,
					kind: "text"
				}),
				onPreviewFinalized: (preview) => {
					const finalThreadTs = delivery.usedReplyThreadTs ?? statusThreadTs;
					delivery.observedReplyDelivery = true;
					replyPlan.markSent();
					if (!ttsSupplement) {
						delivery.markPreviewPayloadDelivered({
							kind: info.kind,
							payload,
							threadTs: finalThreadTs
						});
						emitSlackMessageSentHooks({
							...messageSentHookContext,
							to: messageSentHookTarget,
							accountId: account.accountId,
							content: trimmedFinalText,
							success: true,
							messageId: preview.messageId
						});
					}
				},
				buildSupplementalPayload: () => ttsSupplement ? buildTtsSupplementMediaPayload(payload) : void 0,
				deliverSupplemental: async (supplementalPayload) => {
					const previewThreadTs = delivery.usedReplyThreadTs ?? statusThreadTs;
					const supplementalResult = await delivery.deliverNormally({
						payload: supplementalPayload,
						kind: info.kind,
						forcedThreadTs: previewThreadTs
					});
					if (supplementalResult.visibleReplySent) delivery.markPreviewPayloadDelivered({
						kind: info.kind,
						payload,
						threadTs: supplementalResult.threadId
					});
					return supplementalResult;
				},
				logPreviewEditFailure: (err) => {
					logVerbose(`slack: preview final edit failed; falling back to standard send (${formatSlackError(err)})`);
				}
			},
			deliverNormally: async (normalPayload) => {
				return await delivery.deliverNormally({
					payload: normalPayload === payload && (shouldRestoreTtsSupplementTextForPreviewFallback || ttsPreviewFinalization && !payload.text?.trim()) ? {
						...normalPayload,
						text: ttsSupplement?.spokenText
					} : normalPayload,
					kind: info.kind,
					...ttsPreviewFinalization?.threadTs ? { forcedThreadTs: ttsPreviewFinalization.threadTs } : {}
				});
			}
		})).deliveryResult ?? { visibleReplySent: false };
	};
	let agentRunOutcome;
	let settledDispatchResult;
	try {
		const turnResult = await dispatchChannelInboundTurn({
			cfg,
			channel: "slack",
			accountId: route.accountId,
			route: {
				agentId: route.agentId,
				sessionKey: route.sessionKey
			},
			ctxPayload: prepared.ctxPayload,
			dispatchReplyFromConfig: ctx.dispatchReplyFromConfig,
			dispatcherOptions: {
				...replyPipeline,
				transformReplyPayload: (payload) => {
					const transformed = replyPipeline.transformReplyPayload ? replyPipeline.transformReplyPayload(payload) : payload;
					return transformed ? failurePolicy.filter(transformed) : null;
				},
				humanDelay: resolveHumanDelayConfig(cfg, route.agentId)
			},
			delivery: {
				deliver: deliverSlackPayload,
				onError: (err, info) => {
					dispatchError ??= err;
					runtime.error?.(danger(`slack ${info.kind} reply failed: ${formatSlackError(err)}`));
					replyPipeline.typingCallbacks?.onIdle?.();
				}
			},
			record: prepared.turn.record,
			botLoopProtection: resolveSlackBotLoopProtection(prepared),
			replyOptions: {
				onVisibleWorkSessions: progress.onVisibleWorkSessions,
				groupThreadReplyFormatter: formatSlackGroupThreadReply,
				queuedDeliveryCorrelations: [createSlackQueuedFailureNoticePolicy(failurePolicyParams, beginSessionRun)],
				...turnAdoptionLifecycle ? { turnAdoptionLifecycle } : {},
				skillFilter: prepared.channelConfig?.skills,
				sourceReplyDeliveryMode,
				suppressTyping: suppressRoomEventTyping ? true : void 0,
				hasRepliedRef,
				disableBlockStreaming,
				onModelSelected,
				suppressDefaultToolProgressMessages: progress.suppressDefaultToolProgressMessages ? true : void 0,
				commentaryProgressEnabled: progress.commentaryProgressEnabled ? true : void 0,
				progressPreambleEnabled: progress.progressDraftActive && slackStreaming.mode === "progress" ? true : void 0,
				commentaryPayloadsEnabled: progress.commentaryProgressEnabled ? true : void 0,
				shouldDeliverCommentaryPayloads: progress.commentaryProgressEnabled ? () => turnCommentaryVisible : void 0,
				onVerboseProgressVisibilityAsync: progress.commentaryProgressEnabled ? async (isActive) => {
					shouldYieldDraftProgress = isActive;
					turnCommentaryVisible = await isActive();
				} : void 0,
				allowProgressCallbacksWhenSourceDeliverySuppressed: sourceReplyDeliveryMode === "message_tool_only" && statusReactionsEnabled ? true : void 0,
				allowToolLifecycleWhenProgressHidden: statusReactionsEnabled ? true : void 0,
				onPartialReply: !useStreaming && previewStreamingEnabled ? async (payload) => progress.updateDraftFromPartial(payload.text) : void 0,
				onAssistantMessageStart: progress.onDraftBoundary ? async () => {
					await progress.onDraftBoundary?.();
					return false;
				} : void 0,
				onReasoningEnd: async () => {
					await progress.reasoningCards.seal();
					await progress.onDraftBoundary?.();
					return false;
				},
				onReplyPending: progress.onReplyPending,
				onQueuedFollowupAdmitted: progress.onQueuedFollowupAdmitted,
				onQueuedFollowupSettled: progress.onQueuedFollowupSettled,
				onReasoningStream: async (payload) => {
					const visible = await progress.pushReasoningProgress(payload);
					if (statusReactionsEnabled) await statusReactions.setThinking();
					return visible;
				},
				onToolStart: async (payload) => {
					if (statusReactionsEnabled) await statusReactions.setTool(payload.name);
					if (payload.phase === "start") await progress.reasoningCards.noteToolCall();
					return await progress.progressDraft.pushToolEvent(payload);
				},
				onItemEvent: async (payload) => {
					if (payload.hideFromChannelProgress || payload.suppressChannelProgress) return progress.preambleOnlyProgress ? false : progress.progressDraft.pushItemEvent(payload);
					if (payload.kind === "preamble" && await shouldYieldDraftProgress()) return false;
					if (prepared.turnAdoptionLifecycle?.abortSignal?.aborted) return false;
					progress.progressWorkCounter.noteItem(payload);
					progress.noteItemActivity(payload);
					return progress.preambleOnlyProgress && payload.kind !== "preamble" && payload.kind !== "model-wait" ? await progress.progressDraft.noteActivity() : await progress.progressDraft.pushItemEvent(payload);
				},
				onPlanUpdate: progress.canRenderPlanProgress ? async (payload) => {
					if (payload.phase !== "update") return false;
					return await progress.pushPlanProgress(payload.steps, payload.explanation, payload.explanationFormat);
				} : void 0,
				onApprovalEvent: (payload) => progress.progressDraft.pushApprovalEvent(payload)
			}
		});
		if (turnResult.dispatched) {
			const result = turnResult.dispatchResult;
			settledDispatchResult = result;
			agentRunOutcome = readAgentRunTerminalOutcome(result);
			if (agentRunOutcome === "completed") failurePolicy.complete();
		}
	} catch (err) {
		dispatchError ??= err;
	} finally {
		await progress.cancel();
		if (!progress.useDraftProgressCard) await draftStream?.stop();
	}
	await progress.drainNativeProgressBeforeClose();
	const agentRunFailed = agentRunOutcome === "failed";
	const completionChunks = progress.useNativeProgressStreaming ? progress.terminalChunks(dispatchError ? "failed" : agentRunOutcome, settledDispatchResult?.observedReplyDelivery === true) : void 0;
	const closedSession = delivery.streamSession;
	const closeout = await delivery.finishStream(completionChunks);
	if (completionChunks?.length && closeout.landed) progress.markNativeProgressCompletionSent();
	const nativeCardLeftRunning = Boolean(completionChunks?.length) && Boolean(closedSession) && !closeout.landed && !closedSession?.stoppedBySlack;
	const anyReplyDelivered = hasVisibleInboundReplyDispatch(settledDispatchResult, { observedReplyDelivery: delivery.observedReplyDelivery || previewLifecycle.finalDelivered });
	if (anyReplyDelivered && !previewLifecycle.finalStarted && !dispatchError && !agentRunFailed) {
		if (hasVisibleInboundReplyDispatch(settledDispatchResult)) await previewLifecycle.observeDelivery({ visibleReplySent: true });
		if (progress.useDraftProgressCard) await progress.finalizeDraftProgressCard("success");
	}
	await previewLifecycle.cleanup({ failed: Boolean(dispatchError || agentRunFailed) });
	if (anyReplyDelivered) failurePolicy.recordDelivered();
	if (dispatchError || agentRunFailed || nativeCardLeftRunning && progress.nativeProgressTerminalStatus === "error") await progress.finalizeDraftProgressCard("error", { postIfMissing: progress.useNativeProgressStreaming ? nativeCardLeftRunning : !anyReplyDelivered });
	await progress.dropDetachedProgressCards();
	if (statusReactionsEnabled) {
		if (dispatchError || agentRunFailed) {
			await statusReactions.setError();
			statusReactions.restoreInitial();
		} else if (anyReplyDelivered) {
			await statusReactions.setDone();
			statusReactions.restoreInitial();
		} else await statusReactions.restoreInitial();
	}
	const participationThreadTs = delivery.usedReplyThreadTs ?? statusThreadTs;
	if (anyReplyDelivered && participationThreadTs) recordSlackThreadParticipation(account.accountId, message.channel, participationThreadTs, {
		agentId: route.agentId,
		teamId: prepared.eventScope?.teamId
	});
	if (dispatchError) throw toErrorObject(dispatchError, "Slack dispatch failed");
	if (!anyReplyDelivered && !previewLifecycle.previewFinalized && !(agentRunFailed && progress.useDraftProgressCard)) {
		if (progress.useDraftProgressCard) await draftStream?.clear();
	}
}
// extensions/slack/src/monitor/message-handler/preflight-audio.ts
function isSlackAudioFile(file) {
	if (file.subtype === "slack_audio") return true;
	if ((file.mimetype?.split(";")[0]?.trim().toLowerCase())?.startsWith("audio/")) return true;
	return Boolean(mimeTypeFromFilePath(file.name)?.startsWith("audio/"));
}
const slackPreflightAudio = createChannelPreflightAudio({
	channel: "slack",
	isAudio: isSlackAudioFile
});
function findSlackPreflightAudioFile(message, options = {}) {
	if (!options.allowCaptioned && message.text?.trim()) return;
	return message.files?.slice(0, 8).find(isSlackAudioFile);
}
function formatSlackAudioTranscriptForAgent(params) {
	return [formatAudioTranscriptForAgent(params.transcript), params.rawBody].filter(Boolean).join("\n");
}
async function resolveSlackPreflightAudioTranscript(params) {
	const mediaIndex = params.media.findIndex((entry) => entry.contentType?.toLowerCase().startsWith("audio/"));
	if (mediaIndex < 0) return null;
	const transcript = await slackPreflightAudio.resolve({ request: {
		ctx: {
			media: [...params.media],
			Provider: "slack",
			Surface: "slack",
			OriginatingChannel: "slack",
			OriginatingTo: params.originatingTo,
			AccountId: params.accountId,
			MessageThreadId: params.messageThreadId,
			ChatType: params.chatType,
			SessionKey: params.sessionKey
		},
		cfg: params.cfg
	} });
	return transcript ? {
		transcript,
		mediaIndex
	} : null;
}
const sendSlackPreflightAudioTranscriptEcho = slackPreflightAudio.send.bind(slackPreflightAudio);
async function discardSlackPreflightMedia(media) {
	await Promise.allSettled((media ?? []).map((entry) => fs.rm(entry.path, { force: true })));
}
// extensions/slack/src/monitor/message-handler/prepare-content.ts
const SLACK_MENTION_RESOLUTION_CONCURRENCY = 4;
const SLACK_MENTION_RESOLUTION_MAX_LOOKUPS_PER_MESSAGE = 20;
const SLACK_USER_MENTION_RE$1 = /<@([A-Z0-9]+)(?:\|[^>]+)?>/gi;
const MAX_SLACK_UNAVAILABLE_FILE_TEXT_CHARS = 2e3;
const loadSlackMediaModule$2 = createLazyRuntimeModule(() => import("./actions-BZBqVEzh.mjs").then((n) => n.b));
function formatSlackUnavailableMedia(params) {
	let fileReferences = params.files?.map((file) => `${formatSlackFileReference(file)} unavailable (${file.reason})`).join(", ");
	if (fileReferences && fileReferences.length > MAX_SLACK_UNAVAILABLE_FILE_TEXT_CHARS) fileReferences = `${truncateUtf16Safe(fileReferences, MAX_SLACK_UNAVAILABLE_FILE_TEXT_CHARS)}; … (file references truncated)`;
	const fileBlock = fileReferences ? `[Slack file: ${fileReferences}]` : void 0;
	const body = [params.body, fileBlock].filter(Boolean).join("\n");
	if (params.unavailableMediaCount === 0) return body;
	const notice = `[slack ${params.unavailableMediaCount > 1 ? `${params.unavailableMediaCount} attachments` : "attachment"} unavailable]`;
	return params.prependUnavailable ? [
		notice,
		fileBlock,
		params.body
	].filter(Boolean).join("\n") : formatInboundMediaUnavailableText({
		body,
		notice
	});
}
function collectUniqueSlackMentionIds(texts) {
	const seen = /* @__PURE__ */ new Set();
	for (const text of texts) {
		if (!text) continue;
		for (const match of text.matchAll(SLACK_USER_MENTION_RE$1)) {
			const userId = match[1];
			if (userId) seen.add(userId);
		}
	}
	return [...seen];
}
async function resolveSlackMessageContent(params) {
	let ownFiles = params.message.files;
	const { isThreadReply, threadStarter } = params;
	if (isThreadReply && ownFiles?.length && threadStarter?.files?.length) {
		const starterFileIds = new Set(threadStarter.files.map((file) => file.id));
		const filtered = ownFiles.filter((file) => !file.id || !starterFileIds.has(file.id));
		ownFiles = filtered.length > 0 ? filtered : void 0;
	}
	const attachmentContent = ownFiles?.length || params.message.attachments?.length ? await loadSlackMediaModule$2().then(({ resolveSlackAttachmentContent }) => resolveSlackAttachmentContent({
		files: ownFiles,
		attachments: params.message.attachments,
		client: params.client,
		token: params.botToken,
		maxBytes: params.mediaLimit.maxBytes,
		overLimitReason: formatChannelMediaLimitExceeded(params.mediaLimit),
		preloadedMedia: params.preloadedMedia
	})) : null;
	const effectiveDirectMedia = attachmentContent?.media.length ? attachmentContent.media : null;
	const mediaPlaceholder = effectiveDirectMedia?.map((item) => item.placeholder).join(" ");
	let botAttachmentText;
	if (params.isBotMessage) botAttachmentText = (params.message.attachments ?? []).filter((attachment) => attachment.is_share !== true).map((attachment) => normalizeOptionalString(attachment.text) ?? normalizeOptionalString(attachment.fallback)).filter(Boolean).join("\n") || void 0;
	const forwards = attachmentContent?.textByAttachment;
	const batch = params.message[slackBatch];
	const textParts = batch && forwards?.size ? batch.flatMap(({ text, attachments }) => [text, attachments?.map((attachment) => forwards.get(attachment)).filter(Boolean).join("\n\n")]) : [resolveSlackMessageText(params.message), forwards && [...forwards.values()].join("\n\n")];
	textParts.push(botAttachmentText);
	const { renderedMentions, render } = await resolveSlackUserMentions(textParts, params.resolveUserName);
	const commandSource = resolveSlackCommandSource(normalizeOptionalString(params.message.text) ?? "", renderedMentions);
	const commandSourceText = commandSource.text;
	const rawBody = formatSlackUnavailableMedia({
		body: [...textParts.map(render), mediaPlaceholder].filter(Boolean).join("\n"),
		files: attachmentContent?.files,
		unavailableMediaCount: attachmentContent?.unavailableMediaCount ?? 0
	});
	const mentionStripPatterns = [...renderedMentions.values()].flatMap((rendered) => rendered ? [rendered] : []);
	return rawBody ? {
		rawBody,
		effectiveDirectMedia,
		commandSourceText,
		commandSource,
		mentionStripPatterns
	} : null;
}
async function resolveSlackUserMentions(textParts, resolveUserName) {
	const renderedMentions = /* @__PURE__ */ new Map();
	if (resolveUserName) {
		const mentionIds = collectUniqueSlackMentionIds(textParts);
		const lookupIds = mentionIds.slice(0, SLACK_MENTION_RESOLUTION_MAX_LOOKUPS_PER_MESSAGE);
		const skippedLookups = mentionIds.length - lookupIds.length;
		if (skippedLookups > 0) logVerbose(`slack: skipping ${skippedLookups} mention lookup(s) beyond per-message cap (${SLACK_MENTION_RESOLUTION_MAX_LOOKUPS_PER_MESSAGE})`);
		const { results } = await runTasksWithConcurrency({
			tasks: lookupIds.map((userId) => async () => {
				const user = await resolveUserName(userId);
				const renderedName = normalizeOptionalString(user?.name);
				return {
					userId,
					rendered: renderedName ? `<@${userId}> (${renderedName})` : null
				};
			}),
			limit: SLACK_MENTION_RESOLUTION_CONCURRENCY
		});
		for (const result of results) {
			if (!result) continue;
			renderedMentions.set(result.userId, result.rendered);
		}
	}
	return {
		renderedMentions,
		render: (text = "") => renderedMentions.size ? resolveSlackCommandSource(text, renderedMentions).text : text
	};
}
// extensions/slack/src/monitor/message-handler/prepare-dm-history.ts
function resolveSlackDmHistoryLimit(params) {
	const override = params.userId ? params.account.config.dms?.[params.userId]?.historyLimit : void 0;
	return resolvePromptHistoryLimit(override ?? params.defaultLimit, 0);
}
async function resolveSlackDmHistoryContext(params) {
	const maxMessages = params.limit;
	if (maxMessages <= 0) return {
		body: void 0,
		inboundHistory: void 0
	};
	try {
		const messages = ((await (params.eventScope?.client ?? params.ctx.app.client).conversations.history({
			token: params.ctx.botToken,
			channel: params.channelId,
			...params.currentMessageTs ? {
				latest: params.currentMessageTs,
				inclusive: true
			} : {},
			limit: maxMessages + 1
		})).messages ?? []).flatMap((message) => {
			if (params.currentMessageTs && message.ts === params.currentMessageTs) return [];
			const body = resolveSlackMessageText(message);
			return body ? [{
				message,
				body
			}] : [];
		}).slice(0, maxMessages).reverse();
		if (messages.length === 0) return {
			body: void 0,
			inboundHistory: void 0
		};
		const isCurrentBot = (message) => params.ctx.botUserId && message.user === params.ctx.botUserId || params.ctx.botId && message.bot_id === params.ctx.botId;
		const userIds = [...new Set(messages.flatMap(({ message }) => !isCurrentBot(message) && message.user ? [message.user] : []))];
		const users = await runTasksWithConcurrency({
			tasks: userIds.map((userId) => async () => {
				const user = await params.ctx.resolveUserName(userId, params.eventScope);
				return [userId, normalizeOptionalString(user.name) ?? userId];
			}),
			limit: 4,
			errorMode: "stop"
		});
		if (users.hasError) throw users.firstError;
		const userNames = new Map(users.results);
		const entries = [];
		const formatted = [];
		for (const { message, body } of messages) {
			const currentBot = isCurrentBot(message);
			const role = currentBot || message.bot_id ? "assistant" : "user";
			const sender = `${currentBot ? "Assistant" : message.user ? userNames.get(message.user) : normalizeOptionalString(message.username) ?? (message.bot_id ? "Bot" : "Unknown")} (${role})`;
			const timestamp = resolveSlackTimestampMs(message.ts);
			entries.push({
				sender,
				body,
				timestamp
			});
			formatted.push(formatInboundEnvelope({
				channel: "Slack",
				from: sender,
				timestamp,
				body: `${body}\n[slack message id: ${message.ts ?? "unknown"} channel: ${params.channelId}]`,
				chatType: "direct",
				envelope: params.envelopeOptions
			}));
		}
		return {
			body: formatted.join("\n\n"),
			inboundHistory: entries
		};
	} catch (err) {
		logVerbose(`slack: failed to fetch DM history for channel ${params.channelId}: ${formatErrorMessage(err)}`);
		return {
			body: void 0,
			inboundHistory: void 0
		};
	}
}
// extensions/slack/src/monitor/message-handler/prepare-thread-context-root.ts
function isSlackThreadAuthorCurrentBot(params) {
	const { identity, author } = params;
	if (identity.botUserId && author.userId && author.userId === identity.botUserId) return true;
	if (identity.botId && author.botId && author.botId === identity.botId) return true;
	return false;
}
// extensions/slack/src/monitor/message-handler/prepare-room-history.ts
const SLACK_HISTORY_MEDIA_MAX_ATTACHMENTS = 4;
const SLACK_HISTORY_MEDIA_MAX_BYTES = 10485760;
const SLACK_HISTORY_MEDIA_IDLE_TIMEOUT_MS = 1e3;
const SLACK_HISTORY_MEDIA_TOTAL_TIMEOUT_MS = 3e3;
const loadSlackMediaModule$1 = createLazyRuntimeModule(() => import("./actions-BZBqVEzh.mjs").then((n) => n.b));
async function resolveSlackRoomHistory(params) {
	if (params.ctx.historyLimit <= 0 || !params.message.ts) return [];
	const warnOmission = (reason) => {
		params.ctx.logger.warn({
			accountId: params.ctx.accountId,
			teamId: params.eventScope?.teamId ?? params.ctx.teamId,
			channelId: params.message.channel,
			threadTs: params.threadTs,
			reason
		}, "Slack automatic history omitted");
	};
	try {
		params.assertCurrent();
		const request = {
			channelId: params.message.channel,
			client: params.eventScope?.client ?? params.ctx.app.client,
			currentMessageTs: params.message.ts,
			oldest: params.oldest,
			excludedMessageIds: params.excludedMessageIds,
			limit: Math.max(DEFAULT_GROUP_HISTORY_LIMIT, params.ctx.historyLimit),
			assertCurrent: params.assertCurrent
		};
		const messages = params.threadTs ? await resolveSlackThreadHistory({
			...request,
			threadTs: params.threadTs,
			onOmission: warnOmission
		}) : await resolveSlackChannelHistory(request);
		params.assertCurrent();
		const history = messages.filter((message) => !isSlackThreadAuthorCurrentBot({
			identity: params.ctx,
			author: message
		}));
		const userIds = [...new Set(history.flatMap((message) => message.userId ? [message.userId] : []))];
		const users = await runTasksWithConcurrency({
			tasks: userIds.map((userId) => async () => {
				params.assertCurrent();
				const user = await params.ctx.resolveUserName(userId, params.eventScope);
				params.assertCurrent();
				return [userId, user];
			}),
			limit: 4,
			errorMode: "stop"
		});
		if (users.hasError) throw users.firstError;
		const userNames = new Map(users.results);
		const permitted = [];
		for (const message of history) {
			const user = message.userId ? userNames.get(message.userId) : void 0;
			params.assertCurrent();
			const senderAllowed = resolveSlackUserAllowed({
				allowList: params.allowFromLower,
				teamId: params.eventScope?.teamId ?? params.ctx.teamId,
				userId: message.userId ?? message.botId,
				userName: user?.name,
				allowNameMatching: params.ctx.allowNameMatching
			});
			if (!shouldIncludeSupplementalContext({
				mode: params.contextVisibilityMode,
				kind: "history",
				senderAllowed
			})) continue;
			permitted.push({
				message,
				sender: user?.name ?? message.userId ?? `Bot (${message.botId ?? "unknown"})`
			});
		}
		const entries = [];
		const resolveHistoryMedia = createSlackHistoryMediaResolver(params);
		for (const { message, sender } of permitted.slice(-params.ctx.historyLimit)) {
			const media = await toInboundMediaFactsWithMetadata(await resolveHistoryMedia(message), {
				kind: "image",
				messageId: message.ts
			});
			params.assertCurrent();
			const { render } = await resolveSlackUserMentions([message.text], (id) => params.ctx.resolveUserName(id, params.eventScope, "cache-only"));
			params.assertCurrent();
			entries.push({
				sender,
				body: render(message.text),
				timestamp: resolveSlackTimestampMs(message.ts),
				messageId: message.ts,
				...media.length > 0 ? { media } : {}
			});
		}
		return entries;
	} catch (error) {
		warnOmission(formatErrorMessage(error));
		return [];
	}
}
function createSlackHistoryMediaResolver(params) {
	let mediaRemaining = SLACK_HISTORY_MEDIA_MAX_ATTACHMENTS;
	return async (message) => {
		if (mediaRemaining <= 0) return [];
		const { ctx, eventScope, assertCurrent, abortSignal } = params;
		const files = sliceSlackImageFileCandidates(message.files, mediaRemaining);
		const attachments = [];
		let remaining = Math.max(0, mediaRemaining - files.length);
		if (remaining > 0 && message.attachments?.length) for (const attachment of message.attachments) {
			if (attachment.is_share !== true) continue;
			const hasImageUrl = Boolean(normalizeOptionalString(attachment.image_url));
			const attachmentFiles = sliceSlackImageFileCandidates(attachment.files, remaining - (hasImageUrl ? 1 : 0));
			if (!hasImageUrl && attachmentFiles.length === 0) continue;
			attachments.push({
				...attachment,
				files: attachmentFiles
			});
			remaining -= (hasImageUrl ? 1 : 0) + attachmentFiles.length;
			if (remaining <= 0) break;
		}
		mediaRemaining = remaining;
		if (files.length === 0 && attachments.length === 0) return [];
		const { resolveSlackAttachmentContent } = await loadSlackMediaModule$1();
		return (await resolveSlackAttachmentContent({
			files,
			attachments,
			client: eventScope?.client ?? ctx.app.client,
			token: ctx.botToken,
			maxBytes: Math.min(ctx.mediaLimit.maxBytes, SLACK_HISTORY_MEDIA_MAX_BYTES),
			readIdleTimeoutMs: SLACK_HISTORY_MEDIA_IDLE_TIMEOUT_MS,
			totalTimeoutMs: SLACK_HISTORY_MEDIA_TOTAL_TIMEOUT_MS,
			assertCurrent,
			abortSignal
		}))?.media ?? [];
	};
}
function isSlackImageFileCandidate(file) {
	return Boolean(normalizeMimeType(file.mimetype)?.startsWith("image/") || mimeTypeFromFilePath(file.name)?.startsWith("image/"));
}
function sliceSlackImageFileCandidates(files, limit) {
	if (limit <= 0 || !files?.length) return [];
	return files.filter(isSlackImageFileCandidate).slice(0, limit);
}
// extensions/slack/src/monitor/message-handler/prepare-session-presentation.ts
function resolveSlackGroupSessionSubject(params) {
	const channelName = normalizeOptionalString(params.channelName);
	const workspaceName = normalizeOptionalString(params.installationIdentity?.kind === "workspace" && params.installationIdentity.teamId === params.workspaceId ? params.installationIdentity.teamName : void 0);
	if (channelName && workspaceName) return `${workspaceName} #${channelName}`;
	return `Slack Channel (Workspace ID: ${params.workspaceId}, Channel ID: ${params.channelId})`;
}
// extensions/slack/src/monitor/message-handler/prepare-thread-context.ts
const loadSlackMediaModule = createLazyRuntimeModule(() => import("./actions-BZBqVEzh.mjs").then((n) => n.b));
const SLACK_THREAD_CONTEXT_USER_LOOKUP_CONCURRENCY = 4;
function formatSlackThreadLabelSnippet(text) {
	return truncateUtf16Safe(text.replace(/\s+/g, " "), 80);
}
function formatSlackThreadLabel(roomLabel, body) {
	const snippet = formatSlackThreadLabelSnippet(body);
	return `Slack thread ${roomLabel}${snippet ? `: ${snippet}` : ""}`;
}
async function resolveSlackThreadContextData(params) {
	const botIdentity = {
		botUserId: params.ctx.botUserId,
		botId: params.ctx.botId
	};
	const isCurrentBotAuthor = (author) => isSlackThreadAuthorCurrentBot({
		identity: botIdentity,
		author
	});
	const resolveThreadUserMap = async (messages) => {
		const uniqueUserIds = /* @__PURE__ */ new Set();
		for (const message of messages) if (message.userId && !isCurrentBotAuthor(message)) uniqueUserIds.add(message.userId);
		const { results } = await runTasksWithConcurrency({
			tasks: Array.from(uniqueUserIds, (id) => async () => {
				const user = await params.ctx.resolveUserName(id, params.eventScope);
				return user ? [id, user] : null;
			}),
			limit: SLACK_THREAD_CONTEXT_USER_LOOKUP_CONCURRENCY
		});
		return new Map(results.flatMap((result) => result ? [result] : []));
	};
	let threadStarterBody;
	let threadHistoryBody;
	let threadHistoryBodyForReusedSession;
	let renderQueuedHistory;
	const threadHistoryMedia = [];
	let threadLabel;
	let threadStarterMedia = null;
	const threadSessionFreshness = params.isThreadReply && params.threadTs ? await params.ctx.channelRuntime?.session?.resolveEntryResetFreshnessAsync?.({
		agentId: params.agentId,
		storePath: params.storePath,
		sessionKey: params.sessionKey,
		sessionCfg: params.ctx.cfg.session,
		resetType: "thread",
		resetOverride: resolveChannelResetConfig({
			sessionCfg: params.ctx.cfg.session,
			channel: "slack"
		})
	}) : void 0;
	params.assertHistoryCurrent?.();
	const threadSessionPreviousTimestamp = params.isThreadReply && params.threadTs && !threadSessionFreshness ? await readSessionUpdatedAtAsync({
		storePath: params.storePath,
		sessionKey: params.sessionKey
	}) : void 0;
	const isMissingThreadSession = threadSessionFreshness ? threadSessionFreshness.state === "missing" : threadSessionPreviousTimestamp === void 0;
	const isOutboundOnlyThreadSession = threadSessionFreshness !== void 0 && threadSessionFreshness.state !== "missing" && threadSessionFreshness.entry.lastInteractionAt === void 0 && threadSessionFreshness.entry.updatedAt !== 0;
	const shouldSeedInitialThreadContext = Boolean(params.isThreadReply && params.threadTs && (threadSessionFreshness ? threadSessionFreshness.state !== "fresh" || isOutboundOnlyThreadSession : threadSessionPreviousTimestamp === void 0));
	const shouldLoadInitialThreadHistory = shouldSeedInitialThreadContext || params.forceInitialHistory === true;
	const readThreadContextData = () => ({
		threadStarterBody,
		threadHistoryBody,
		threadHistoryBodyForReusedSession,
		renderQueuedHistory,
		threadHistoryMedia,
		shouldSeedInitialThreadContext,
		threadLabel,
		threadStarterMedia
	});
	if (!params.isThreadReply || !params.threadTs) return readThreadContextData();
	const starter = params.threadStarter;
	const starterSenderName = params.allowNameMatching && params.allowFromLower.length > 0 && starter?.userId ? (await params.ctx.resolveUserName(starter.userId, params.eventScope))?.name : void 0;
	params.assertHistoryCurrent?.();
	const starterIsCurrentBot = Boolean(starter && isCurrentBotAuthor(starter));
	const starterAllowed = !starter || !starterIsCurrentBot && resolveSlackUserAllowed({
		allowList: params.allowFromLower,
		teamId: params.eventScope?.teamId ?? params.ctx.teamId,
		allowNameMatching: params.allowNameMatching,
		userId: starter.userId ?? starter.botId,
		userName: starterSenderName
	});
	const includeStarterContext = !starter || !starterIsCurrentBot && shouldIncludeSupplementalContext({
		mode: params.contextVisibilityMode,
		kind: "thread",
		senderAllowed: starterAllowed
	});
	if (starter?.text && includeStarterContext) {
		threadStarterBody = starter.text;
		threadLabel = formatSlackThreadLabel(params.roomLabel, starter.text);
		if (shouldSeedInitialThreadContext && !params.effectiveDirectMedia && (starter.files?.length || starter.attachments?.length)) {
			const { resolveSlackAttachmentContent } = await loadSlackMediaModule();
			params.assertHistoryCurrent?.();
			const attachmentContent = await resolveSlackAttachmentContent({
				files: starter.files,
				attachments: starter.attachments,
				client: params.eventScope?.client ?? params.ctx.app.client,
				token: params.ctx.botToken,
				maxBytes: params.ctx.mediaLimit.maxBytes,
				overLimitReason: formatChannelMediaLimitExceeded(params.ctx.mediaLimit),
				assertCurrent: params.assertHistoryCurrent,
				abortSignal: params.abortSignal
			});
			params.assertHistoryCurrent?.();
			threadStarterMedia = attachmentContent?.media.length ? attachmentContent.media : null;
			if (attachmentContent) threadStarterBody = formatSlackUnavailableMedia({
				body: threadStarterBody,
				files: attachmentContent.files,
				unavailableMediaCount: attachmentContent.unavailableMediaCount,
				prependUnavailable: true
			});
		}
	} else threadLabel = `Slack thread ${params.roomLabel}`;
	const includeBotStarterAsRootContext = Boolean(starter?.text && starterIsCurrentBot && shouldLoadInitialThreadHistory);
	if (starter?.text && starterIsCurrentBot && !includeBotStarterAsRootContext) logVerbose("slack: omitted current-bot thread starter from context");
	else if (starter?.text && !includeStarterContext && !starterIsCurrentBot) logVerbose(`slack: omitted thread starter from context (mode=${params.contextVisibilityMode}, sender_allowed=${starterAllowed ? "yes" : "no"})`);
	else if (includeBotStarterAsRootContext) {
		const snippet = formatSlackThreadLabelSnippet(starter?.text ?? "").trim();
		threadLabel = `Slack thread ${params.roomLabel}${snippet ? ` (assistant root): ${snippet}` : ""}`;
	}
	const threadInitialHistoryLimit = Math.min(params.account.config?.thread?.initialHistoryLimit ?? 20, params.historyLimit ?? Number.POSITIVE_INFINITY);
	const includeRoomBotRoot = params.historyLimit !== void 0 && includeBotStarterAsRootContext;
	if (shouldLoadInitialThreadHistory && (threadInitialHistoryLimit > 0 || includeRoomBotRoot)) {
		const currentBotRootTs = starter?.ts ?? params.threadTs;
		let historyOmitted = false;
		const threadHistory = await resolveSlackThreadHistory({
			channelId: params.message.channel,
			threadTs: params.threadTs,
			client: params.eventScope?.client ?? params.ctx.app.client,
			currentMessageTs: params.message.ts,
			limit: threadInitialHistoryLimit,
			excludedMessageIds: params.excludedMessageIds,
			assertCurrent: params.assertHistoryCurrent,
			onOmission: (reason) => {
				historyOmitted = true;
				params.ctx.logger.warn({
					channelId: params.message.channel,
					threadTs: params.threadTs,
					teamId: params.eventScope?.teamId ?? params.ctx.teamId,
					accountId: params.account.accountId,
					reason
				}, "Slack automatic thread history omitted");
			}
		});
		if (historyOmitted && !includeRoomBotRoot) return readThreadContextData();
		const enrichedStarter = threadStarterBody && threadStarterBody !== starter?.text;
		const includeRoomStarter = params.historyLimit !== void 0 && threadStarterBody && threadHistory.length > 0 && !params.excludedMessageIds?.has(currentBotRootTs);
		const rootContext = starter && (includeBotStarterAsRootContext || enrichedStarter || includeRoomStarter) ? {
			...starter,
			ts: currentBotRootTs
		} : null;
		const threadHistoryWithRoot = rootContext && !threadHistory.some((entry) => entry.ts === currentBotRootTs) ? [rootContext, ...enrichedStarter && threadHistory.length >= threadInitialHistoryLimit ? threadHistory.slice(1) : threadHistory] : threadHistory;
		if (threadHistoryWithRoot.length > 0) {
			const retainCurrentBotHistory = params.isGroupDm && (isMissingThreadSession || isOutboundOnlyThreadSession);
			const threadHistoryWithoutCurrentBot = threadHistoryWithRoot.filter((entry) => !isCurrentBotAuthor(entry) || retainCurrentBotHistory || includeBotStarterAsRootContext && entry.ts === currentBotRootTs);
			const omittedCurrentBotHistoryCount = threadHistoryWithRoot.length - threadHistoryWithoutCurrentBot.length;
			const userMapForFilter = params.contextVisibilityMode !== "all" && params.allowNameMatching && params.allowFromLower.length > 0 ? await resolveThreadUserMap(threadHistoryWithoutCurrentBot) : void 0;
			params.assertHistoryCurrent?.();
			const { items: visibleThreadHistory, omitted: omittedHistoryCount } = params.contextVisibilityMode === "all" ? {
				items: threadHistoryWithoutCurrentBot,
				omitted: 0
			} : filterSupplementalContextItems({
				items: threadHistoryWithoutCurrentBot,
				mode: params.contextVisibilityMode,
				kind: "thread",
				isSenderAllowed: (historyMsg) => {
					if (isCurrentBotAuthor(historyMsg)) return true;
					const msgUser = historyMsg.userId ? userMapForFilter?.get(historyMsg.userId) : null;
					return resolveSlackUserAllowed({
						allowList: params.allowFromLower,
						teamId: params.eventScope?.teamId ?? params.ctx.teamId,
						allowNameMatching: params.allowNameMatching,
						userId: historyMsg.userId ?? historyMsg.botId,
						userName: msgUser?.name
					});
				}
			});
			const historyBody = (entry) => entry.ts === currentBotRootTs && threadStarterBody ? threadStarterBody : entry.text;
			let remainingMessageIds;
			let excludedBotRootTs;
			if (params.forceInitialHistory && visibleThreadHistory.length > 0) {
				const { filterAnsweredChannelHistory, shouldRecoverSessionContextRecord } = await import("openclaw/plugin-sdk/session-transcript-runtime");
				const botRoot = visibleThreadHistory.find((entry) => entry.ts === currentBotRootTs && isCurrentBotAuthor(entry));
				const history = [];
				for (const entry of visibleThreadHistory) {
					if (entry === botRoot) continue;
					const body = historyBody(entry);
					const { render } = await resolveSlackUserMentions([body], (id) => params.ctx.resolveUserName(id, params.eventScope));
					history.push({
						sender: entry.userId ?? entry.botId ?? "",
						messageId: entry.ts,
						timestamp: resolveSlackTimestampMs(entry.ts),
						body: render(body)
					});
				}
				const remaining = await filterAnsweredChannelHistory({
					agentId: params.agentId,
					sessionKey: params.sessionKey,
					storePath: params.storePath,
					history
				});
				remainingMessageIds = new Set(remaining.map((entry) => entry.messageId));
				if (botRoot) {
					const rootTimestamp = resolveSlackTimestampMs(botRoot.ts);
					if (rootTimestamp !== void 0 && params.sessionStartedAt !== void 0 && rootTimestamp < params.sessionStartedAt && await shouldRecoverSessionContextRecord({
						agentId: params.agentId,
						sessionKey: params.sessionKey,
						storePath: params.storePath,
						record: `[slack message id: ${botRoot.ts} channel: ${params.message.channel}]`,
						timestamp: rootTimestamp,
						cfg: params.ctx.cfg,
						accountId: params.account.accountId,
						signal: params.abortSignal
					})) remainingMessageIds.add(botRoot.ts);
					else excludedBotRootTs = botRoot.ts;
				}
			}
			const userMap = userMapForFilter ?? await resolveThreadUserMap(visibleThreadHistory);
			params.assertHistoryCurrent?.();
			if (omittedHistoryCount > 0 || omittedCurrentBotHistoryCount > 0) logVerbose(`slack: omitted ${omittedHistoryCount + omittedCurrentBotHistoryCount} thread message(s) from context (mode=${params.contextVisibilityMode})`);
			const historyParts = [];
			const reusedHistoryParts = [];
			const resolveHistoryMedia = params.historyLimit !== void 0 && params.ctx.threadHistoryScope === "thread" && !params.effectiveDirectMedia && !threadStarterMedia ? createSlackHistoryMediaResolver({
				ctx: params.ctx,
				eventScope: params.eventScope,
				assertCurrent: params.assertHistoryCurrent,
				abortSignal: params.abortSignal
			}) : void 0;
			for (const historyMsg of visibleThreadHistory) {
				const msgUser = historyMsg.userId ? userMap.get(historyMsg.userId) : null;
				const isCurrentBot = isCurrentBotAuthor(historyMsg);
				const role = isCurrentBot || historyMsg.botId ? "assistant" : "user";
				const msgSenderName = isCurrentBot ? "Bot (this assistant)" : msgUser?.name ?? (historyMsg.botId ? `Bot (${historyMsg.botId})` : "Unknown");
				if (resolveHistoryMedia && historyMsg.ts !== currentBotRootTs) threadHistoryMedia.push(...await resolveHistoryMedia(historyMsg));
				const format = (body) => formatInboundEnvelope({
					channel: "Slack",
					from: `${msgSenderName} (${role})`,
					timestamp: resolveSlackTimestampMs(historyMsg.ts),
					body: `${body}\n[slack message id: ${historyMsg.ts ?? "unknown"} channel: ${params.message.channel}]`,
					chatType: "channel",
					envelope: params.envelopeOptions
				});
				const formatted = format(historyBody(historyMsg));
				historyParts.push(formatted);
				if ((excludedBotRootTs === void 0 || historyMsg.ts !== excludedBotRootTs) && (historyMsg.files?.length || historyMsg.attachments?.length || remainingMessageIds?.has(historyMsg.ts))) {
					const index = reusedHistoryParts.push(formatted) - 1;
					if (params.forceInitialHistory && historyMsg.ts === params.threadTs) renderQueuedHistory = (text) => {
						return (text === null ? reusedHistoryParts.toSpliced(index, 1) : reusedHistoryParts.with(index, format(text))).join("\n\n") || null;
					};
				}
			}
			if (historyParts.length > 0) {
				threadHistoryBody = historyParts.join("\n\n");
				if (remainingMessageIds && reusedHistoryParts.length < historyParts.length) threadHistoryBodyForReusedSession = reusedHistoryParts.join("\n\n");
			}
		}
	}
	return readThreadContextData();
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
// extensions/slack/src/monitor/message-handler/prepare-thread-mentions.ts
async function resolveSlackThreadMentionPolicy(params) {
	const { ctx, account, message, conversation, thread } = params;
	const { isRoom, isDirectMessage, channelConfig } = conversation;
	const implicitMentions = resolveChannelImplicitMentions({
		cfg: ctx.cfg,
		channel: "slack",
		accountId: account.accountId
	});
	const requireMentionInBotThreads = channelConfig?.requireMentionInBotThreads ?? account.config.requireMentionInBotThreads;
	const broadcastRoot = message.subtype === "thread_broadcast" ? message.root : void 0;
	const parentUserId = normalizeOptionalString(message.parent_user_id) ?? normalizeOptionalString(broadcastRoot?.user);
	const repliesToBot = parentUserId ? parentUserId === ctx.botUserId : Boolean(ctx.botId && broadcastRoot?.bot_id === ctx.botId);
	let isBotOwnedThread = false;
	if (isRoom && thread.isThreadReply && requireMentionInBotThreads !== void 0) {
		if (parentUserId || repliesToBot) isBotOwnedThread = repliesToBot;
		else {
			const starter = await params.getThreadStarter();
			isBotOwnedThread = Boolean(starter && starter.ts === thread.threadTs && isSlackThreadAuthorCurrentBot({
				identity: ctx,
				author: starter
			}));
		}
	}
	const implicitMentionKinds = [];
	if (!isDirectMessage && message.thread_ts && !params.wasMentioned && !(isBotOwnedThread && requireMentionInBotThreads)) {
		if (repliesToBot) implicitMentionKinds.push("reply_to_bot");
		if (implicitMentions.threadParticipation && !(repliesToBot && implicitMentions.replyToBot) && (hasAddressedSlackSessionRun(ctx, {
			channelId: message.channel,
			threadTs: message.thread_ts,
			eventScope: params.teamId ? { teamId: params.teamId } : void 0
		}) || await hasSlackThreadParticipationWithPersistence({
			accountId: account.accountId,
			channelId: message.channel,
			threadTs: message.thread_ts,
			teamId: params.teamId
		}))) implicitMentionKinds.push("bot_thread_participant");
	}
	return {
		implicitMentions,
		...resolveBotThreadMentionPolicy({
			isBotOwnedThread,
			requireMentionInBotThreads,
			requireMention: isRoom ? channelConfig?.requireMention ?? ctx.defaultRequireMention : false,
			implicitMentionKinds
		})
	};
}
// extensions/slack/src/monitor/message-handler/subteam-mentions.ts
const SUBTEAM_MENTION_RE = /<!subteam\^([A-Z0-9]+)(?:\|[^>]*)?>/gi;
const SUBTEAM_MEMBER_CACHE_TTL_MS = 3e5;
const subteamMemberCache = /* @__PURE__ */ new WeakMap();
const subteamRateLimitedUntil = /* @__PURE__ */ new WeakMap();
function normalizeSlackId(value) {
	return normalizeOptionalString(value)?.toUpperCase();
}
function collectSlackMentionIds(text, regex) {
	const ids = /* @__PURE__ */ new Set();
	regex.lastIndex = 0;
	for (const match of (text ?? "").matchAll(regex)) {
		const id = normalizeSlackId(match[1]);
		if (id) ids.add(id);
	}
	return [...ids];
}
async function isSlackSubteamMentionForBot(params) {
	const botUserId = normalizeSlackId(params.botUserId);
	if (!botUserId) return false;
	const subteamIds = collectSlackMentionIds(params.text, SUBTEAM_MENTION_RE);
	if (subteamIds.length === 0) return false;
	const { client, log, signal } = params;
	const teamId = normalizeOptionalString(params.teamId);
	const teamKey = normalizeSlackId(teamId) ?? "";
	const cacheOwner = params.cacheOwner ?? client;
	const bySubteam = getOrCreateWeakOwnerMap(subteamMemberCache, cacheOwner);
	const rateLimitedUntil = getOrCreateWeakOwnerMap(subteamRateLimitedUntil, cacheOwner);
	for (const subteamId of subteamIds) {
		signal?.throwIfAborted();
		const now = Date.now();
		const cacheKey = `${teamKey}:${subteamId}`;
		const cached = bySubteam.get(cacheKey);
		if (cached) {
			if (cached.expiresAt > now) {
				if (cached.users.has(botUserId)) return true;
				continue;
			}
			bySubteam.delete(cacheKey);
		}
		const retryAfterMs = (rateLimitedUntil.get(teamKey) ?? 0) - now;
		if (retryAfterMs > 0) throw new WebAPIRateLimitedError(Math.ceil(retryAfterMs / 1e3));
		let users;
		try {
			const response = await client.usergroups.users.list({
				usergroup: subteamId,
				...teamId ? { team_id: teamId } : {}
			});
			signal?.throwIfAborted();
			if (!response.ok) {
				log?.(`slack: failed to resolve user-group mention ${subteamId}: ${response.error ?? "unknown_error"}`);
				continue;
			}
			users = new Set((response.users ?? []).map(normalizeSlackId).filter((userId) => userId !== void 0));
			bySubteam.set(cacheKey, {
				expiresAt: Date.now() + SUBTEAM_MEMBER_CACHE_TTL_MS,
				users
			});
		} catch (err) {
			signal?.throwIfAborted();
			if (err instanceof WebAPIRateLimitedError) {
				rateLimitedUntil.set(teamKey, Math.max(rateLimitedUntil.get(teamKey) ?? 0, Date.now() + Math.max(0, err.retryAfter) * 1e3));
				throw err;
			}
			log?.(`slack: failed to resolve user-group mention ${subteamId}: ${formatErrorMessage(err)}`);
			continue;
		}
		if (users.has(botUserId)) return true;
	}
	return false;
}
// extensions/slack/src/monitor/message-handler/prepare.ts
const mentionRegexCache = /* @__PURE__ */ new WeakMap();
const SLACK_ANY_MENTION_RE = /<@[^>]+>|<!subteam\^[^>]+>/;
const SLACK_USER_MENTION_RE = /<@([^>|]+)(?:\|[^>]+)?>/g;
const SLACK_SUBTEAM_MENTION_RE = /<!subteam\^([^>|]+)(?:\|[^>]+)?>/g;
const SLACK_SUBTEAM_MENTION_MARKER = "<!subteam^";
const SLACK_CHANNEL_ACCESS_DOCS_URL = "https://docs.openclaw.ai/channels/slack#access-control-and-routing";
function hasSlackAssistantThreadMetadata(context) {
	return Boolean(context?.channelId || context?.teamId || context?.enterpriseId !== void 0);
}
function resolveSlackMessageAssistantThreadContext(message) {
	const thread = asOptionalRecord(message.assistant_thread);
	if (!thread) return;
	const context = asOptionalRecord(thread.context);
	const assistantChannelId = normalizeOptionalString(thread.channel_id) ?? message.channel;
	const threadTs = normalizeOptionalString(thread.thread_ts) ?? message.thread_ts ?? message.ts;
	if (!assistantChannelId || !threadTs) return;
	return {
		assistantChannelId,
		threadTs,
		channelId: normalizeOptionalString(context?.channel_id),
		teamId: normalizeOptionalString(context?.team_id),
		enterpriseId: context?.enterprise_id === null ? null : normalizeOptionalString(context?.enterprise_id)
	};
}
async function restoreSlackAssistantThreadContextFromMetadata(params) {
	const threadTs = params.message.thread_ts;
	const parentUserId = params.message.parent_user_id?.trim();
	if (!params.message.channel || !threadTs || !parentUserId || parentUserId !== params.ctx.botUserId && parentUserId !== params.ctx.botId) return;
	try {
		return await readSlackAssistantThreadContext({
			client: params.eventScope?.client ?? params.ctx.app.client,
			channelId: params.message.channel,
			threadTs
		});
	} catch (err) {
		logVerbose(`slack assistant context restore failed channel=${params.message.channel} ts=${threadTs}: ${formatErrorMessage(err)}`);
	}
}
function resolveCachedMentionRegexes(ctx, agentId, options) {
	const key = [
		normalizeOptionalString(agentId) ?? "__default__",
		normalizeOptionalString(options?.provider),
		normalizeOptionalString(options?.conversationId ?? void 0),
		options?.providerPolicy ? JSON.stringify(options.providerPolicy) : ""
	].join("");
	const byAgent = getOrCreateWeakOwnerMap(mentionRegexCache, ctx);
	const cached = byAgent.get(key);
	if (cached) return cached;
	const built = buildMentionRegexes(ctx.cfg, agentId, options);
	byAgent.set(key, built);
	return built;
}
async function prepareSlackMessage(params) {
	const { ctx, account, message, opts } = params;
	const { eventScope, onVisibleDrop, abortSignal, isRuntimePolicyCurrent } = opts;
	const teamId = eventScope?.teamId ?? ctx.teamId;
	const drop = (reason, parentUserId) => {
		slackInboundLog.info(`Slack inbound dropped: reason=${reason} source=${opts.source} channel=${message.channel} ts=${message.ts}`, {
			accountId: account.accountId,
			teamId,
			channelId: message.channel,
			messageTs: message.ts,
			source: opts.source,
			reason,
			...parentUserId ? { parentUserId } : {}
		});
		return null;
	};
	const slackClient = eventScope?.client ?? ctx.app.client;
	const cfg = ctx.cfg;
	let channelInfo = {};
	let resolvedChannelType = normalizeSlackChannelType(message.channel_type, message.channel);
	if (resolvedChannelType !== "im") {
		channelInfo = await ctx.resolveChannelName(message.channel, eventScope);
		resolvedChannelType = normalizeSlackChannelType(message.channel_type ?? channelInfo.type ?? ctx.recallSlackChannelType(message.channel, eventScope), message.channel);
	}
	const channelName = channelInfo.name;
	const chatType = resolveSlackChatType(resolvedChannelType);
	const isDirectMessage = chatType === "direct";
	const isGroupDm = chatType === "group";
	const isRoom = chatType === "channel";
	const isRoomish = !isDirectMessage;
	const channelConfig = isRoom ? resolveSlackChannelConfig({
		teamId,
		allowUnscoped: ctx.installationIdentity?.kind !== "enterprise",
		channelId: message.channel,
		channelName,
		channels: ctx.channelsConfig,
		channelKeys: ctx.channelsConfigKeys,
		defaultRequireMention: ctx.defaultRequireMention,
		allowNameMatching: ctx.allowNameMatching
	}) : null;
	const allowBotsSetting = channelConfig?.allowBots ?? account.config?.allowBots ?? cfg.channels?.slack?.allowBots ?? true;
	const isBotMessage = Boolean(message.bot_id);
	const messageText = message.text ?? "";
	if (isBotMessage) {
		if (ctx.botUserId && message.user === ctx.botUserId || ctx.botId && message.bot_id === ctx.botId) return null;
		if (!allowBotsSetting) return drop("bot-disabled");
	}
	if (isDirectMessage && !message.user) return drop("missing-user");
	const senderId = message.user ?? message.bot_id;
	if (!senderId) return drop("missing-sender");
	const resolveUserName = (userId) => ctx.resolveUserName(userId, eventScope);
	const mentionedUserIds = collectSlackMentionIds(messageText, SLACK_USER_MENTION_RE);
	const normalizedBotUserId = normalizeSlackId(ctx.botUserId);
	const explicitBotMention = opts.source === "app_mention" || Boolean(normalizedBotUserId && mentionedUserIds.includes(normalizedBotUserId));
	if (!ctx.isChannelAllowed({
		teamId,
		channelId: message.channel,
		channelName,
		channelType: resolvedChannelType
	})) {
		if (isRoom && ctx.groupPolicy === "allowlist" && explicitBotMention && !isBotMessage) {
			let subject = "This OpenClaw bot";
			if (ctx.botUserId) try {
				const botIdentity = await resolveUserName(ctx.botUserId);
				const botName = normalizeOptionalString(botIdentity?.name);
				if (botName) subject = escapeSlackMrkdwn(botName);
			} catch (error) {
				logVerbose(`slack allowlist denial bot-name lookup failed: ${formatSlackError(error)}`);
			}
			try {
				await slackClient.chat.postEphemeral({
					token: ctx.botToken,
					channel: message.channel,
					user: senderId,
					text: `${subject} can’t reply here because this channel isn’t in its OpenClaw channel allowlist. Ask the OpenClaw owner to allow this channel. <${SLACK_CHANNEL_ACCESS_DOCS_URL}|Learn how to configure Slack channel access.>`
				});
				onVisibleDrop?.();
			} catch (error) {
				ctx.runtime.error?.(`slack allowlist denial notice failed for channel ${message.channel}: ${formatSlackError(error)}`);
			}
		}
		return drop("channel-not-allowed");
	}
	const allowFromLower = await resolveSlackEffectiveAllowFrom(ctx, {
		includePairingStore: isDirectMessage,
		eventScope
	});
	if (isDirectMessage) {
		let dropReason = "dm-unauthorized";
		if (!await authorizeSlackDirectMessage({
			ctx,
			accountId: account.accountId,
			senderId,
			eventScope,
			allowFromLower,
			resolveSenderName: resolveUserName,
			sendPairingReply: async (text) => {
				await sendMessageSlack(message.channel, text, {
					cfg,
					token: ctx.botToken,
					client: slackClient,
					accountId: account.accountId,
					eventScope
				});
			},
			onDisabled: () => {
				dropReason = "dm-disabled";
			},
			onUnauthorized: ({ allowMatchMeta }) => {
				logVerbose(`Blocked unauthorized slack sender ${message.user} (dmPolicy=${ctx.dmPolicy}, ${allowMatchMeta})`);
			},
			log: logVerbose
		})) return drop(dropReason);
	}
	let resolvedSenderName = normalizeOptionalString(message.username);
	const resolveSenderName = async () => {
		if (!resolvedSenderName) {
			const sender = message.user ? await resolveUserName(message.user) : void 0;
			resolvedSenderName = normalizeOptionalString(sender?.name) ?? senderId;
		}
		return resolvedSenderName;
	};
	const senderNameForAuth = ctx.allowNameMatching ? await resolveSenderName() : void 0;
	const allowTextCommands = shouldHandleTextCommands({
		cfg,
		surface: "slack"
	});
	const textForCommandDetection = stripSlackMentionsForCommandDetection(messageText);
	const hasControlCommandInMessage = hasControlCommand(textForCommandDetection, cfg);
	const hasAbortRequest = isAbortRequestText(textForCommandDetection);
	const commandIngressParams = {
		ctx,
		teamId,
		senderId,
		senderAuthentication: message.user ? opts.senderAuthentication : void 0,
		senderName: senderNameForAuth,
		channelType: resolvedChannelType ?? "channel",
		channelId: message.channel,
		ownerAllowFromLower: allowFromLower,
		channelUsers: channelConfig?.users,
		allowTextCommands,
		hasControlCommand: hasControlCommandInMessage
	};
	const { senderAccess, commandAccess } = await resolveSlackCommandIngress(commandIngressParams);
	if (isRoomish && senderAccess.gate?.allowed === false) return drop("unauthorized-sender");
	if (isRoom && isBotMessage && !await authorizeSlackBotRoomMessage({
		ctx,
		channelId: message.channel,
		senderId,
		senderName: senderNameForAuth,
		channelUsers: channelConfig?.users,
		allowFromLower,
		eventScope
	})) return drop("unauthorized-bot");
	const commandAuthorized = commandAccess.authorized;
	if (isRoomish && commandAccess.shouldBlockControlCommand) return drop("control-command-unauthorized");
	const mentionedSubteamIds = collectSlackMentionIds(messageText, SLACK_SUBTEAM_MENTION_RE);
	const hasAnyMention = SLACK_ANY_MENTION_RE.test(messageText);
	const messageAssistantThreadContext = resolveSlackMessageAssistantThreadContext(message);
	const assistantContextLookupChannelId = messageAssistantThreadContext?.assistantChannelId ?? message.channel;
	const assistantContextLookupThreadTs = messageAssistantThreadContext?.threadTs ?? message.thread_ts ?? message.ts;
	const cachedAssistantThreadContext = isDirectMessage ? ctx.getSlackAssistantThreadContext(assistantContextLookupChannelId, assistantContextLookupThreadTs, eventScope) : void 0;
	const restoredAssistantThreadContextPromise = isDirectMessage && !cachedAssistantThreadContext && !hasSlackAssistantThreadMetadata(messageAssistantThreadContext) ? restoreSlackAssistantThreadContextFromMetadata({
		ctx,
		message,
		eventScope
	}) : Promise.resolve(void 0);
	const subteamToken = slackClient.token?.trim();
	const subteamLookupClient = ctx.botUserId && messageText.includes(SLACK_SUBTEAM_MENTION_MARKER) && !explicitBotMention && subteamToken ? createSlackLookupClient(subteamToken, {
		fetch: ctx.app.webClientOptions?.fetch,
		slackApiUrl: slackClient.slackApiUrl,
		teamId
	}) : void 0;
	const explicitlyMentionedBotSubteam = subteamLookupClient !== void 0 && await isSlackSubteamMentionForBot({
		client: subteamLookupClient,
		cacheOwner: slackClient,
		text: messageText,
		botUserId: ctx.botUserId,
		teamId,
		signal: abortSignal,
		log: logVerbose
	});
	const explicitlyMentioned = explicitBotMention || explicitlyMentionedBotSubteam;
	const restoredAssistantThreadContext = await restoredAssistantThreadContextPromise;
	const primary = messageAssistantThreadContext;
	const fallback = cachedAssistantThreadContext ?? restoredAssistantThreadContext;
	const assistantThreadContext = primary && fallback ? {
		...primary,
		channelId: primary.channelId ?? fallback.channelId,
		teamId: primary.teamId ?? fallback.teamId,
		enterpriseId: primary.enterpriseId !== void 0 ? primary.enterpriseId : fallback.enterpriseId
	} : primary ?? fallback;
	if (assistantThreadContext && (primary || restoredAssistantThreadContext)) ctx.saveSlackAssistantThreadContext(assistantThreadContext, eventScope);
	const canUseManagedView = isDirectMessage && !eventScope && !assistantThreadContext;
	const hasAgentViewMessageSignal = canUseManagedView && isSlackAppContext(message.app_context);
	if (hasAgentViewMessageSignal) await ctx.recordSlackAgentView();
	const managedViewThreadTs = message.thread_ts;
	const isManagedViewRoot = canUseManagedView && !message.parent_user_id && managedViewThreadTs && managedViewThreadTs === message.ts;
	if (isManagedViewRoot) await ctx.recordSlackManagedViewThread(message.channel, managedViewThreadTs);
	const isAgentViewMessage = canUseManagedView && (hasAgentViewMessageSignal || isManagedViewRoot || managedViewThreadTs && await ctx.isSlackManagedViewThread(message.channel, managedViewThreadTs) || await ctx.isSlackAgentView());
	const agentViewThreadTs = isAgentViewMessage ? message.thread_ts ?? message.ts : void 0;
	const seedTopLevelRoomThreadBySource = opts.wasMentioned === true || explicitlyMentioned || isRoom && !(channelConfig?.requireMention ?? ctx.defaultRequireMention);
	const resolveMessageRouting = (seedTopLevelRoomThread) => resolveSlackRoutingContext({
		ctx,
		account,
		message,
		chatType,
		channelConfig,
		seedTopLevelRoomThread,
		assistantThreadTs: assistantThreadContext?.threadTs,
		agentViewThreadTs,
		eventScope
	});
	let routing = await resolveMessageRouting(seedTopLevelRoomThreadBySource);
	const routePeerId = qualifySlackRoutePeerId({
		id: isDirectMessage ? senderId : message.channel,
		kind: isDirectMessage ? "user" : "channel",
		eventScope
	});
	const groupThreadPeerId = isDirectMessage ? routePeerId : message.channel;
	const groupThreadConfigured = !isGroupThreadRouteExclusive({
		sessionKey: routing.sessionKey,
		acpBinding: Boolean(routing.configuredBinding)
	}) && resolveGroupThreadConfig({
		cfg,
		channel: "slack",
		peerId: groupThreadPeerId
	})?.qualified === true;
	let groupThread;
	let preflightAudioTranscript;
	const resolveWasMentioned = (mentionRegexes) => Boolean(groupThread?.mentionedAgentIds.length) || (opts.wasMentioned ?? (!isDirectMessage && matchesMentionWithExplicit({
		text: messageText,
		mentionRegexes,
		explicit: {
			hasAnyMention,
			isExplicitlyMentioned: explicitlyMentioned,
			canResolveExplicit: Boolean(ctx.botUserId)
		},
		transcript: preflightAudioTranscript
	})));
	const buildPolicyMentionRegexes = (agentId) => resolveCachedMentionRegexes(ctx, agentId, {
		provider: "slack",
		conversationId: formatSlackTarget({
			teamId: eventScope?.teamId,
			kind: "channel",
			id: message.channel
		}),
		providerPolicy: account.config.mentionPatterns
	});
	let mentionRegexes = buildPolicyMentionRegexes(routing.route.agentId);
	let wasMentioned = resolveWasMentioned(mentionRegexes);
	const hasBoundSession = Boolean(routing.runtimeBoundSessionKey || routing.configuredBindingSessionKey);
	const forcedReplyThreadTs = agentViewThreadTs ?? (routing.isThreadReply || isDirectMessage && messageAssistantThreadContext || routing.replyToMode !== "off" ? assistantThreadContext?.threadTs : void 0);
	const useRoomHistory = isRoomish && ctx.historyLimit > 0;
	let threadStarterPromise;
	const readThreadStarter = (refresh, signal) => routing.isThreadReply && routing.threadTs ? resolveSlackThreadStarter({
		channelId: message.channel,
		threadTs: routing.threadTs,
		client: slackClient,
		workspaceScope: {
			accountId: account.accountId,
			teamId
		},
		refresh,
		signal
	}) : Promise.resolve(null);
	const getThreadStarter = () => {
		threadStarterPromise ??= readThreadStarter(useRoomHistory, abortSignal);
		return threadStarterPromise;
	};
	const resolveMessageContent = (contentMessage, threadStarter, preloadedMedia) => resolveSlackMessageContent({
		message: contentMessage,
		isThreadReply: routing.isThreadReply,
		threadStarter,
		isBotMessage,
		botToken: ctx.botToken,
		client: slackClient,
		mediaLimit: ctx.mediaLimit,
		resolveUserName,
		preloadedMedia
	});
	let preloadedDirectMedia;
	const { requireMention: shouldRequireMention, implicitMentionKinds, implicitMentions } = await resolveSlackThreadMentionPolicy({
		ctx,
		account,
		message,
		conversation: {
			isRoom,
			isDirectMessage,
			channelConfig
		},
		thread: routing,
		wasMentioned,
		teamId: eventScope?.teamId,
		getThreadStarter
	});
	abortSignal?.throwIfAborted();
	if (isRuntimePolicyCurrent?.() === false) return drop("final-route-denied");
	if (message["_ambiguousThreadReply"]) return drop("ambiguous-thread", message.parent_user_id);
	let canDetectMention = groupThreadConfigured || Boolean(ctx.botUserId) || mentionRegexes.length > 0;
	const mentionFacts = () => ({
		canDetectMention,
		wasMentioned,
		hasAnyMention,
		implicitMentionKinds
	});
	const activation = {
		requireMention: shouldRequireMention,
		allowTextCommands,
		implicitMentions
	};
	const threadContextAllowFromLower = isDirectMessage ? allowFromLower : normalizeStringEntriesLower(channelConfig?.users);
	const contextVisibilityMode = resolveChannelContextVisibilityMode({
		cfg,
		channel: "slack",
		accountId: account.accountId
	});
	const replyTargetScope = {
		teamId: eventScope?.teamId,
		explicitKind: true
	};
	const sourceChannelTarget = formatSlackTarget({
		...replyTargetScope,
		kind: "channel",
		id: message.channel
	});
	const replyRouteTarget = isDirectMessage ? formatSlackTarget({
		...replyTargetScope,
		kind: "user",
		id: senderId
	}) : sourceChannelTarget;
	const canSeedMentionedRoomThread = !seedTopLevelRoomThreadBySource && isRoom && !routing.isThreadReply && !hasBoundSession;
	let seededMentionRouting;
	const getSeededMentionRouting = async () => {
		seededMentionRouting ??= await resolveMessageRouting(true);
		return seededMentionRouting;
	};
	const resolveMentionDecision = () => resolveInboundMentionDecision({
		facts: mentionFacts(),
		policy: {
			...activation,
			isGroup: isRoom,
			hasControlCommand: hasControlCommandInMessage,
			commandAuthorized
		}
	});
	let preflightAudioMedia;
	const preflightAudioFile = findSlackPreflightAudioFile(message, { allowCaptioned: groupThreadConfigured });
	if (preflightAudioFile && !isBotMessage && cfg.tools?.media?.audio?.enabled !== false && (groupThreadConfigured || mentionRegexes.length > 0 && resolveMentionDecision().shouldSkip)) {
		const preflightRouting = canSeedMentionedRoomThread ? await getSeededMentionRouting() : routing;
		const preflightMedia = (await resolveMessageContent({
			...message,
			files: [preflightAudioFile],
			attachments: void 0,
			blocks: void 0
		}, await getThreadStarter()))?.effectiveDirectMedia;
		const downloadedAudioMedia = preflightMedia?.[0];
		if (downloadedAudioMedia) preloadedDirectMedia = /* @__PURE__ */ new Map([[preflightAudioFile, downloadedAudioMedia]]);
		const preflightResult = preflightMedia ? await resolveSlackPreflightAudioTranscript({
			media: preflightMedia,
			cfg,
			chatType,
			accountId: account.accountId,
			originatingTo: sourceChannelTarget,
			sessionKey: preflightRouting.sessionKey,
			messageThreadId: preflightRouting.threadContext.messageThreadId
		}) : null;
		if (preflightResult) {
			preflightAudioTranscript = preflightResult.transcript;
			preflightAudioMedia = preflightMedia?.[preflightResult.mediaIndex];
		}
		if (!preflightAudioTranscript) {
			await discardSlackPreflightMedia(preflightMedia);
			preloadedDirectMedia = void 0;
		}
	}
	groupThread = resolveGroupThreadMentionFacts({
		cfg,
		channel: "slack",
		peerId: groupThreadPeerId,
		text: [messageText, preflightAudioTranscript].filter(Boolean).join("\n"),
		sessionKey: routing.sessionKey,
		acpBinding: Boolean(routing.configuredBinding)
	});
	wasMentioned = resolveWasMentioned(mentionRegexes);
	if (canSeedMentionedRoomThread && wasMentioned) {
		routing = await getSeededMentionRouting();
		if (isGroupThreadRouteExclusive({
			sessionKey: routing.sessionKey,
			acpBinding: Boolean(routing.configuredBinding)
		})) groupThread = void 0;
		mentionRegexes = buildPolicyMentionRegexes(routing.route.agentId);
		wasMentioned = resolveWasMentioned(mentionRegexes);
		canDetectMention = Boolean(groupThread) || Boolean(ctx.botUserId) || mentionRegexes.length > 0;
	}
	if (preflightAudioTranscript && !wasMentioned) {
		await discardSlackPreflightMedia(preloadedDirectMedia ? [...preloadedDirectMedia.values()] : void 0);
		preloadedDirectMedia = void 0;
		preflightAudioTranscript = void 0;
		preflightAudioMedia = void 0;
	}
	const { route, runtimeBinding, configuredBinding, threadContext, threadTs, isThreadReply, threadKeys, sessionKey } = routing;
	const replyToMode = forcedReplyThreadTs ? "off" : routing.replyToMode;
	const directThreadRoutedToDmSession = !assistantThreadContext && !agentViewThreadTs && isDirectMessage && isThreadReply && threadTs && runtimeBinding?.conversation.conversationId !== threadTs;
	const { effectiveWasMentioned, shouldBypassMention, matchedImplicitMentionKinds, shouldSkip } = resolveMentionDecision();
	const mentionSource = explicitBotMention ? "explicit_bot" : explicitlyMentionedBotSubteam ? "subteam" : shouldBypassMention ? "command_bypass" : wasMentioned ? "mention_pattern" : matchedImplicitMentionKinds.length > 0 ? "implicit_thread" : "none";
	if (isBotMessage && allowBotsSetting === "mentions" && isRoomish && !effectiveWasMentioned) return drop("bot-missing-mention");
	if (shouldRequireMention && !canDetectMention && !effectiveWasMentioned) return drop("mention-detection-unavailable");
	if (channelConfig?.ignoreOtherMentions && ctx.botUserId && hasAnyMention && !wasMentioned) return drop("other-mention");
	if (shouldSkip) return drop("missing-mention");
	if (configuredBinding) {
		const ensured = await ensureConfiguredBindingRouteReady({
			cfg,
			bindingResolution: configuredBinding
		});
		if (!ensured.ok) {
			if (shouldLogVerbose()) logVerbose(`slack: configured ACP binding unavailable for ${configuredBinding.record.conversation.conversationId}: ${ensured.error}`);
			return drop("configured-binding-unavailable");
		}
	}
	const inboundEventKind = classifyChannelInboundEvent({
		conversation: { kind: chatType },
		unmentionedGroupPolicy: resolveUnmentionedGroupInboundPolicy({
			cfg,
			agentId: route.agentId
		}),
		wasMentioned: effectiveWasMentioned,
		hasControlCommand: hasControlCommandInMessage,
		hasAbortRequest
	});
	const threadStarter = await getThreadStarter();
	const resolvedMessageContent = await resolveMessageContent(message, threadStarter, preloadedDirectMedia);
	abortSignal?.throwIfAborted();
	if (isRuntimePolicyCurrent?.() === false) return drop("final-route-denied");
	if (!resolvedMessageContent) return drop("empty-content");
	const { rawBody, effectiveDirectMedia, commandSourceText, commandSource, mentionStripPatterns } = resolvedMessageContent;
	const bodyForAgent = preflightAudioTranscript ? formatSlackAudioTranscriptForAgent({
		transcript: preflightAudioTranscript,
		rawBody
	}) : rawBody;
	const ackReactionValue = resolveAckReaction(cfg, route.agentId, {
		channel: "slack",
		accountId: account.accountId
	}) ?? "";
	const sourceRepliesAreToolOnly = resolveChannelMessageSourceReplyDeliveryMode({
		cfg,
		ctx: {
			ChatType: chatType,
			InboundEventKind: inboundEventKind
		}
	}) === "message_tool_only";
	const isRoomEvent = inboundEventKind === "room_event";
	const ackReactionMessageTs = message.ts;
	let ackReactionPromise = null;
	if (ackReactionMessageTs && ackReactionValue && (!sourceRepliesAreToolOnly || effectiveWasMentioned || isRoomEvent) && shouldAckReaction({
		scope: cfg.messages?.ackReactionScope,
		inboundEventKind,
		isDirect: isDirectMessage,
		isGroup: isRoomish,
		isMentionableGroup: isRoom,
		canDetectMention,
		effectiveWasMentioned,
		shouldBypassMention
	})) ackReactionPromise = !isRoomEvent && cfg.messages?.statusReactions?.enabled === true ? Promise.resolve(true) : reactSlackMessage(message.channel, ackReactionMessageTs, ackReactionValue, {
		token: ctx.botToken,
		client: slackClient
	}).then(() => true, (err) => {
		logVerbose(`slack react failed for channel ${message.channel}: ${formatSlackError(err)}`);
		return false;
	});
	const roomLabel = `#${channelName || message.channel}`;
	const workspaceId = eventScope?.teamId || ctx.teamId;
	const groupSessionSubject = isRoomish ? resolveSlackGroupSessionSubject({
		channelId: message.channel,
		channelName,
		workspaceId,
		installationIdentity: ctx.installationIdentity
	}) : void 0;
	const senderName = await resolveSenderName();
	const conversationAvatar = isDirectMessage ? ctx.resolveUserAvatar(senderId, eventScope) : void 0;
	const inboundLabel = isDirectMessage ? `Slack DM from ${senderName}` : `Slack message in ${roomLabel} from ${senderName}`;
	const slackFrom = isDirectMessage ? `slack:${senderId}` : `slack:${chatType}:${message.channel}`;
	enqueueRoutedSystemEvent(inboundLabel, {
		...route,
		sessionKey
	}, { contextKey: `slack:message:${message.channel}:${message.ts ?? "unknown"}` });
	const envelopeFrom = resolveConversationLabel({
		ChatType: chatType,
		SenderName: senderName,
		GroupSubject: isRoomish ? roomLabel : void 0,
		From: slackFrom
	}) ?? (isDirectMessage ? senderName : roomLabel);
	const threadInfo = isThreadReply && threadTs ? ` thread_ts: ${threadTs}${message.parent_user_id ? ` parent_user_id: ${message.parent_user_id}` : ""}` : "";
	const textWithId = `${bodyForAgent}\n[slack message id: ${message.ts} channel: ${message.channel}${threadInfo}]`;
	const storePath = resolveStorePath(cfg.session?.store, { agentId: route.agentId });
	const envelopeOptions = resolveEnvelopeFormatOptions(cfg);
	const effectiveMessageThreadId = assistantThreadContext?.threadTs ?? agentViewThreadTs ?? threadContext.messageThreadId;
	const boundMessageThreadId = directThreadRoutedToDmSession ? void 0 : effectiveMessageThreadId;
	const messageIngress = await resolveSlackCommandIngress({
		...commandIngressParams,
		threadId: boundMessageThreadId,
		mentionFacts: mentionFacts(),
		activation,
		contextBinding: {
			agentId: route.agentId,
			sessionKey,
			nativeChannelId: message.channel,
			messageId: threadContext.messageTs,
			inboundEventKind
		}
	});
	if (messageIngress.ingress.admission !== "dispatch") return drop("final-route-denied");
	const sessionEntry = await getSessionEntryAsync({
		storePath,
		sessionKey
	});
	const previousTimestamp = sessionEntry?.updatedAt;
	const excludedMessageIds = new Set(opts.sourceMessageIds);
	if (message.ts) excludedMessageIds.add(message.ts);
	const assertHistoryCurrent = () => {
		abortSignal?.throwIfAborted();
		if (isRuntimePolicyCurrent?.() === false) throw new Error("Slack history policy changed during recovery");
	};
	const dmHistoryLimit = isDirectMessage ? resolveSlackDmHistoryLimit({
		account,
		userId: senderId,
		defaultLimit: ctx.dmHistoryLimit
	}) : 0;
	const timestamp = resolveSlackTimestampMs(message.ts);
	let combinedBody = formatInboundEnvelope({
		channel: "Slack",
		from: envelopeFrom,
		timestamp,
		body: textWithId,
		chatType,
		sender: {
			name: senderName,
			id: senderId
		},
		previousTimestamp,
		envelope: envelopeOptions
	});
	const dmHistoryContext = !assistantThreadContext && !agentViewThreadTs && !isThreadReply && dmHistoryLimit > 0 && !previousTimestamp ? await resolveSlackDmHistoryContext({
		ctx,
		channelId: message.channel,
		currentMessageTs: [...excludedMessageIds].toSorted((a, b) => Number(a) - Number(b))[0],
		limit: dmHistoryLimit,
		envelopeOptions,
		eventScope
	}) : {
		body: void 0,
		inboundHistory: void 0
	};
	if (dmHistoryContext.body) combinedBody = `${dmHistoryContext.body}\n\n${combinedBody}`;
	const { channelMetadata, groupSystemPrompt } = resolveSlackRoomContextHints({
		isRoomish,
		channelInfo,
		channelConfig
	});
	const threadContextData = await resolveSlackThreadContextData({
		ctx,
		agentId: route.agentId,
		account,
		message,
		isGroupDm,
		isThreadReply,
		threadTs,
		threadStarter,
		roomLabel,
		storePath,
		sessionKey,
		forceInitialHistory: Boolean(directThreadRoutedToDmSession),
		sessionStartedAt: sessionEntry?.sessionStartedAt,
		allowFromLower: threadContextAllowFromLower,
		allowNameMatching: ctx.allowNameMatching,
		contextVisibilityMode,
		envelopeOptions,
		effectiveDirectMedia,
		eventScope,
		historyLimit: isRoomish ? ctx.historyLimit : void 0,
		excludedMessageIds,
		assertHistoryCurrent,
		abortSignal
	});
	const { threadLabel, threadStarterMedia, threadStarterBody, threadHistoryBody, threadHistoryBodyForReusedSession, renderQueuedHistory, shouldSeedInitialThreadContext } = threadContextData;
	const threadScopedHistory = isThreadReply && ctx.threadHistoryScope === "thread";
	let roomHistory = [];
	if (useRoomHistory && (!threadScopedHistory || !shouldSeedInitialThreadContext) && sessionEntry?.updatedAt !== 0) {
		if (threadTs && threadStarterBody && !shouldSeedInitialThreadContext) excludedMessageIds.add(threadTs);
		roomHistory = await resolveSlackRoomHistory({
			ctx,
			message,
			threadTs: threadScopedHistory ? threadTs : void 0,
			oldest: sessionEntry?.sessionStartedAt ? (sessionEntry.sessionStartedAt / 1e3).toFixed(6) : void 0,
			excludedMessageIds,
			allowFromLower: threadContextAllowFromLower,
			contextVisibilityMode,
			eventScope,
			assertCurrent: assertHistoryCurrent,
			abortSignal
		});
	}
	const effectiveMedia = effectiveDirectMedia ?? threadStarterMedia ?? threadContextData.threadHistoryMedia;
	const inboundMedia = await toInboundMediaFactsWithMetadata(effectiveMedia, { transcribed: (entry) => effectiveMedia === effectiveDirectMedia && entry === preflightAudioMedia });
	abortSignal?.throwIfAborted();
	if (isRuntimePolicyCurrent?.() === false) return drop("final-route-denied");
	combinedBody = buildHistoryContextFromEntries({
		entries: roomHistory,
		currentMessage: combinedBody,
		historyKind: "recent",
		excludeLast: false,
		formatEntry: (entry) => formatInboundEnvelope({
			channel: "Slack",
			from: roomLabel,
			timestamp: entry.timestamp,
			body: `${entry.body} [id:${entry.messageId} channel:${message.channel}]`,
			chatType: "channel",
			senderLabel: entry.sender,
			envelope: envelopeOptions
		})
	});
	const inboundHistory = useRoomHistory ? buildInboundHistoryFromEntries({
		entries: roomHistory,
		limit: ctx.historyLimit
	}) : dmHistoryContext.inboundHistory;
	const executableText = stripSlackMentionsForCommandDetection(projectChannelCommandText(commandSource));
	const commandBody = executableText.startsWith("/") ? normalizeCommandBody(executableText, { preserveArguments: true }) : executableText;
	const supplementalThreadHistoryBody = directThreadRoutedToDmSession && !threadHistoryBody ? threadStarterBody : threadHistoryBody;
	const agentContextEntities = isAgentViewMessage ? normalizeSlackAppContextEntities(message.app_context) : [];
	const ctxPayload = ctx.buildContext({
		channelIngress: messageIngress,
		channel: "slack",
		accountId: route.accountId,
		messageId: threadContext.messageTs,
		timestamp,
		from: slackFrom,
		sender: {
			id: senderId,
			name: senderName,
			displayLabel: senderName,
			isBot: isBotMessage || void 0
		},
		conversation: {
			kind: chatType,
			id: message.channel,
			routePeer: {
				kind: chatType,
				id: routePeerId
			},
			label: envelopeFrom,
			spaceId: workspaceId || void 0,
			threadId: boundMessageThreadId,
			nativeChannelId: message.channel,
			avatar: conversationAvatar
		},
		route: {
			...route,
			routeSessionKey: route.sessionKey,
			dispatchSessionKey: sessionKey,
			parentSessionKey: threadKeys.parentSessionKey
		},
		reply: {
			to: replyRouteTarget,
			deliveryTarget: isDirectMessage ? sourceChannelTarget : void 0,
			replyToId: threadContext.replyToId,
			messageThreadId: boundMessageThreadId,
			nativeChannelId: message.channel
		},
		message: {
			inboundEventKind,
			body: combinedBody,
			bodyForAgent,
			rawBody: inboundMedia?.some((fact) => fact.kind === "audio" || fact.contentType?.startsWith("audio/")) ? resolveSlackMessageText(message, { preserveMessageTextWhitespace: true }) ?? "" : rawBody,
			commandBody,
			inboundHistory
		},
		sessionTranscript: {
			historyLimit: isRoomish ? ctx.historyLimit : dmHistoryLimit,
			historyKind: isRoomish ? "recent" : "pending"
		},
		access: {
			mentions: {
				canDetectMention: isRoomish,
				wasMentioned: effectiveWasMentioned,
				hasAnyMention: explicitlyMentioned || mentionedSubteamIds.length > 0,
				implicitMentionKinds: matchedImplicitMentionKinds,
				requireMention: shouldRequireMention,
				effectiveWasMentioned
			},
			commands: { authorized: commandAuthorized }
		},
		media: inboundMedia,
		supplemental: {
			thread: {
				starterBody: !directThreadRoutedToDmSession && (isRoomish || shouldSeedInitialThreadContext) ? threadStarterBody : void 0,
				historyBody: supplementalThreadHistoryBody,
				label: directThreadRoutedToDmSession ? void 0 : threadLabel
			},
			groupSystemPrompt
		},
		channelContext: { chat: {
			commandSourceText,
			commandSource,
			commandInvocationText: textForCommandDetection.trim(),
			mentionStripPatterns
		} },
		extra: {
			...threadHistoryBodyForReusedSession === void 0 ? {} : { ThreadHistoryBodyForReusedSession: {
				sessionKey,
				body: threadHistoryBodyForReusedSession
			} },
			GroupThread: groupThread,
			GroupSubject: groupSessionSubject,
			ChannelPromptContext: channelMetadata ? [channelMetadata] : void 0,
			ChannelStructuredContext: agentContextEntities.length > 0 ? [{
				label: "Slack active context",
				source: "slack",
				type: "active_view",
				payload: { entities: agentContextEntities }
			}] : void 0,
			TransportThreadId: directThreadRoutedToDmSession ? threadContext.messageThreadId : void 0,
			ReplyThreading: isThreadReply ? { implicitCurrentMessage: "deny" } : void 0,
			SlackAssistantThread: assistantThreadContext ? true : void 0,
			SlackAgentThread: agentViewThreadTs ? true : void 0,
			SlackAssistantThreadContextChannelId: assistantThreadContext?.channelId,
			SlackAssistantThreadContextTeamId: assistantThreadContext?.teamId,
			SlackAssistantThreadContextEnterpriseId: assistantThreadContext?.enterpriseId ?? void 0,
			Transcript: preflightAudioTranscript,
			IsFirstThreadTurn: isThreadReply && threadTs && !directThreadRoutedToDmSession && shouldSeedInitialThreadContext ? true : void 0,
			...isRoomish ? {
				WasMentioned: effectiveWasMentioned,
				ExplicitlyMentionedBot: explicitlyMentioned,
				MentionedUserIds: mentionedUserIds.length > 0 ? mentionedUserIds : void 0,
				MentionedSubteamIds: mentionedSubteamIds.length > 0 ? mentionedSubteamIds : void 0,
				ImplicitMentionKinds: matchedImplicitMentionKinds.length > 0 ? [...matchedImplicitMentionKinds] : void 0,
				MentionSource: mentionSource
			} : {}
		}
	});
	ctxPayload.ReplyToMode = replyToMode;
	const refreshStarter = directThreadRoutedToDmSession ? threadStarterBody && (!threadHistoryBody || renderQueuedHistory) : ctxPayload.ThreadStarterBody && !shouldSeedInitialThreadContext;
	const pinnedMainDmOwner = isDirectMessage ? resolvePinnedMainDmOwnerFromAllowlist({
		dmScope: cfg.session?.dmScope,
		allowFrom: resolveSlackUserAllowListForTeam({
			allowList: ctx.allowFrom,
			teamId
		}),
		normalizeEntry: normalizeSlackAllowOwnerEntry
	}) : null;
	const replyTarget = `channel:${message.channel}`;
	if (preflightAudioTranscript) await sendSlackPreflightAudioTranscriptEcho({
		transcript: preflightAudioTranscript,
		cfg,
		accountId: account.accountId,
		originatingTo: sourceChannelTarget,
		messageThreadId: threadContext.messageThreadId
	});
	const updateLastRouteSessionKey = resolveInboundLastRouteSessionKey({
		route,
		sessionKey
	});
	slackInboundLog.info(`Slack inbound admitted: source=${opts.source} channel=${message.channel} ts=${message.ts} chat=${chatType} mention=${mentionSource}`);
	return {
		ctx,
		account,
		message,
		...opts.relayIdentity ? { relayIdentity: opts.relayIdentity } : {},
		eventScope,
		route,
		channelConfig,
		replyTarget,
		ctxPayload,
		readQueuedThreadStarter: threadStarter && refreshStarter ? async (signal) => {
			const latest = await readThreadStarter(false, signal);
			if (latest?.deleted) return {
				body: renderQueuedHistory?.(null) ?? null,
				label: formatSlackThreadLabel(roomLabel, "")
			};
			if (!latest || latest.text === threadStarter.text || latest.ts !== threadTs || latest.userId !== threadStarter.userId || latest.botId !== threadStarter.botId) return;
			return {
				body: renderQueuedHistory?.(latest.text) ?? latest.text,
				label: formatSlackThreadLabel(roomLabel, latest.text)
			};
		} : void 0,
		sessionDisplayName: sessionEntry?.displayName,
		turn: { record: {
			updateLastRoute: isDirectMessage || eventScope ? {
				sessionKey: updateLastRouteSessionKey,
				channel: "slack",
				to: replyRouteTarget,
				accountId: route.accountId,
				threadId: effectiveMessageThreadId,
				mainDmOwnerPin: pinnedMainDmOwner && updateLastRouteSessionKey === route.mainSessionKey ? {
					ownerRecipient: pinnedMainDmOwner,
					senderRecipient: normalizeLowercaseStringOrEmpty(senderId),
					onSkip: ({ ownerRecipient, senderRecipient }) => {
						logVerbose(`slack: skip main-session last route for ${senderRecipient} (pinned owner ${ownerRecipient})`);
					}
				} : void 0
			} : void 0,
			onRecordError: (err) => {
				ctx.logger.warn({
					error: formatErrorMessage(err),
					storePath,
					sessionKey
				}, "failed updating session meta");
			}
		} },
		replyToMode,
		...forcedReplyThreadTs ? { forcedReplyThreadTs } : {},
		...assistantThreadContext ? { slackMessageMetadata: buildSlackAssistantThreadMetadata(assistantThreadContext) } : {},
		isDirectMessage,
		isRoomish,
		ackReactionMessageTs,
		ackReactionValue,
		ackReactionPromise
	};
}
export { dispatchPreparedSlackMessage, prepareSlackMessage };
