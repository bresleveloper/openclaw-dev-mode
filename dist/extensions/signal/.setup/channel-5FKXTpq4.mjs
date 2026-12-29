import { a as resolveSignalAccountConfig, i as resolveSignalAccount, n as listSignalAccountIds, o as resolveSignalReplyToMode, r as resolveDefaultSignalAccountId, s as resolveSignalTransport, t as listEnabledSignalAccounts } from "./accounts-aBZbC2Oi.mjs";
import { a as resolveSignalTarget, n as signalApprovalAuth, r as listSignalAliasDirectoryEntries, t as getSignalApprovalApprovers } from "./approval-auth-BQICc1GA.mjs";
import { c as resolveSignalRecipient, d as looksLikeSignalTargetId, f as normalizeSignalMessagingTarget, l as resolveSignalSender, o as normalizeSignalAllowRecipient, p as normalizeSignalReactionRecipient, s as resolveSignalPeerId, u as looksLikeUuid } from "./identity-slNKMRNm.mjs";
import { c as containerRpcRequest, i as streamSignalEvents$1, l as streamContainerEvents, n as signalCheck$1, r as signalRpcRequest$1, s as containerCheck } from "./client-BthWLf0i.mjs";
import { t as getOptionalSignalRuntime } from "./runtime-B_1v-nzc.mjs";
import { c as resolveSignalAccountEntry, l as resolveSignalAccountKey, o as normalizeSignalTransportHost, r as assertSignalSocketTransport, s as normalizeSignalTransportUrl } from "./legacy-transport-CQjr_5Rc.mjs";
import { a as migrateLegacySignalTransportConfig, i as clearLegacySignalTransportFieldsForAccount, n as normalizeCompatibilityConfig, r as repairSignalAccountKeys } from "./doctor-contract-api-WXxN-4dZ.mjs";
import { a as isSignalManagedNativeConnectionUrlForBind, c as resolveLocalSignalTransportPort, i as assignSignalManagedNativePort, o as isValidSignalManagedNativePort, r as allocateSignalManagedNativePort, s as reserveSignalTransportPorts } from "./transport-policy-CdoPkGYk.mjs";
import { t as detectSignalTransport } from "./transport-detection-SY7bQoqG.mjs";
import { t as SignalChannelConfigSchema } from "./config-schema-CB3BFzlb.mjs";
import { describeAccountSnapshot, resolveChannelMediaMaxBytes } from "openclaw/plugin-sdk/account-helpers";
import { DEFAULT_ACCOUNT_ID } from "openclaw/plugin-sdk/account-id";
import { buildDmGroupAccountAllowlistAdapter } from "openclaw/plugin-sdk/allowlist-config-edit";
import { createChatChannelPlugin } from "openclaw/plugin-sdk/channel-core";
import { createAccountStatusSink, createReplyToFanout, defineChannelMessageAdapter, resolveOutboundSendDep } from "openclaw/plugin-sdk/channel-outbound";
import { createPairingPrefixStripper } from "openclaw/plugin-sdk/channel-pairing";
import { attachChannelToResult } from "openclaw/plugin-sdk/channel-send-result";
import { PAIRING_APPROVED_MESSAGE } from "openclaw/plugin-sdk/channel-status";
import { createLazyRuntimeModule } from "openclaw/plugin-sdk/lazy-runtime";
import { resolveMarkdownTableMode } from "openclaw/plugin-sdk/markdown-table-runtime";
import { chunkText, resolveChunkMode, resolveTextChunkLimit } from "openclaw/plugin-sdk/reply-chunking";
import { buildOutboundBaseSessionKey, parseAgentSessionKey } from "openclaw/plugin-sdk/routing";
import { buildBaseChannelStatusSummary, collectStatusIssuesFromLastError, createComputedAccountStatusAdapter, createDefaultChannelRuntimeState, resolveReactionLevel } from "openclaw/plugin-sdk/status-helpers";
import { asPositiveSafeInteger, normalizeLowercaseStringOrEmpty, normalizeOptionalString, normalizeStringifiedEntries } from "openclaw/plugin-sdk/string-coerce-runtime";
import { FormatCapabilityProfile, markdownToIR, renderMarkdownIRChunksWithinLimit, renderMarkdownWithAttributedRanges, sanitizeAssistantVisibleText, sliceMarkdownIR } from "openclaw/plugin-sdk/text-chunking";
import { normalizeAccountId as normalizeAccountId$1 } from "openclaw/plugin-sdk/account-resolution";
import { createApproverRestrictedNativeApprovalCapabilityFromForwardingRoutesAsync } from "openclaw/plugin-sdk/approval-delivery-runtime";
import { createLazyChannelApprovalNativeRuntimeAdapterAsync } from "openclaw/plugin-sdk/approval-handler-adapter-runtime";
import { shouldSuppressLocalNativeExecApprovalPrompt } from "openclaw/plugin-sdk/approval-native-runtime";
import { buildApprovalReactionPendingContentForRequest } from "openclaw/plugin-sdk/approval-reaction-runtime";
import { normalizeE164 } from "openclaw/plugin-sdk/text-utility-runtime";
import { formatInboundMediaUnavailableText, formatMediaPlaceholderText } from "openclaw/plugin-sdk/channel-inbound";
import { kindFromMime } from "openclaw/plugin-sdk/media-runtime";
import { createActionGate, jsonResult, readStringParam, resolveReactionMessageId } from "openclaw/plugin-sdk/channel-actions";
import { parseStrictNonNegativeInteger } from "openclaw/plugin-sdk/number-runtime";
import { requireRuntimeConfig } from "openclaw/plugin-sdk/plugin-config-runtime";
import { formatErrorMessage } from "openclaw/plugin-sdk/error-runtime";
import { createChannelPluginBase, getChatChannelMeta } from "openclaw/plugin-sdk/core";
import { parseAllowFromEntries } from "openclaw/plugin-sdk/allow-from";
import { getExecApprovalReplyMetadata } from "openclaw/plugin-sdk/approval-reply-runtime";
import { isMessagePresentationInteractiveBlock, normalizeMessagePresentation, renderMessagePresentationFallbackText } from "openclaw/plugin-sdk/interactive-runtime";
import { pruneMapToMaxSize } from "openclaw/plugin-sdk/collection-runtime";
import { KeyedAsyncQueue } from "openclaw/plugin-sdk/keyed-async-queue";
import { createSubsystemLogger } from "openclaw/plugin-sdk/runtime-env";
import { createChannelDmPolicy } from "openclaw/plugin-sdk/channel-dm-policy";
import { defineChannelSetupContract } from "openclaw/plugin-sdk/channel-setup";
import { patchTopLevelChannelConfigSection } from "openclaw/plugin-sdk/setup";
import { DEFAULT_ACCOUNT_ID as DEFAULT_ACCOUNT_ID$2, createCliPathTextInput, createDelegatedSetupWizardProxy, createDelegatedTextInputShouldPrompt, createPatchedAccountSetupAdapter, createSetupInputPresenceValidator, createSetupTranslator as createSetupTranslator$1, patchChannelConfigForAccount, promptParsedAllowFromForAccount, setAccountAllowFromForChannel, setSetupChannelEnabled as setSetupChannelEnabled$1 } from "openclaw/plugin-sdk/setup-runtime";
import { formatCliCommand, formatDocsLink } from "openclaw/plugin-sdk/setup-tools";
import { adaptScopedAccountAccessor, createScopedChannelConfigAdapter } from "openclaw/plugin-sdk/channel-config-helpers";
import { createRestrictSendersChannelSecurity } from "openclaw/plugin-sdk/channel-policy";
// extensions/signal/src/approval-native.ts
function isSignalApprovalTransportEnabled(params) {
	return resolveSignalAccount({
		cfg: params.cfg,
		accountId: params.accountId
	}).enabled;
}
const signalApproval = createApproverRestrictedNativeApprovalCapabilityFromForwardingRoutesAsync({
	channel: "signal",
	channelLabel: "Signal",
	authorizeActorAction: (params) => signalApprovalAuth.authorizeActorAction(params),
	routing: {
		defaultForwardingMode: "session",
		isTransportEnabled: isSignalApprovalTransportEnabled,
		listAccountIds: listSignalAccountIds,
		resolveDefaultAccountId: resolveDefaultSignalAccountId,
		normalizeTo: normalizeSignalMessagingTarget,
		resolveApprovers: getSignalApprovalApprovers,
		suppressExplicitTargetFallback: false,
		isOriginTargetAllowed: ({ cfg, accountId, target }) => !isSignalGroupTarget(target.to) || getSignalApprovalApprovers({
			cfg,
			accountId
		}).length > 0
	},
	describeExecApprovalSetup: ({ accountId }) => {
		return `Signal supports native exec approvals for this account when \`approvals.exec.enabled\` is true and the route allows Signal. Link Signal and keep the gateway running; configure \`${accountId && accountId !== "default" ? `channels.signal.accounts.${accountId}` : "channels.signal"}.allowFrom\` to restrict approvers.`;
	},
	render: {
		exec: { buildPendingPayload: ({ request, nowMs }) => buildApprovalReactionPendingContentForRequest({
			request,
			nowMs
		}).manualFallbackPayload },
		plugin: { buildPendingPayload: ({ request, nowMs }) => buildApprovalReactionPendingContentForRequest({
			request,
			nowMs
		}).manualFallbackPayload }
	},
	createNativeRuntime: (routing) => createLazyChannelApprovalNativeRuntimeAdapterAsync({
		capabilityBoundary: true,
		eventKinds: [
			"exec",
			"plugin",
			"system-agent"
		],
		isConfigured: ({ cfg, accountId, context }) => Boolean(context) && routing.isNativeApprovalHandlerConfigured({
			cfg,
			accountId
		}),
		shouldHandle: async ({ cfg, accountId, context, approvalKind, request }) => Boolean(context) && routing.shouldHandleApprovalRequest({
			cfg,
			accountId,
			approvalKind,
			request
		}),
		load: async () => (await import("./approval-handler.runtime-DX1PAin3.mjs")).signalApprovalNativeRuntime
	})
});
const signalApprovalRouting = signalApproval.routing;
function isSignalNativeApprovalHandlerConfigured(params) {
	return signalApprovalRouting.isNativeApprovalHandlerConfigured(params);
}
function resolveSignalSessionTargetFromSessionKey(sessionKey) {
	const rest = parseAgentSessionKey(sessionKey)?.rest ?? normalizeOptionalString(sessionKey);
	if (!rest || !normalizeLowercaseStringOrEmpty(rest).startsWith("signal:")) return null;
	return normalizeSignalMessagingTarget(rest.slice(7)) ?? null;
}
function shouldSuppressLocalSignalExecApprovalPrompt(params) {
	return shouldSuppressLocalNativeExecApprovalPrompt({
		...params,
		isTransportEnabled: isSignalApprovalTransportEnabled,
		isSessionRouteEligible: ({ cfg, accountId, metadata }) => {
			if (getSignalApprovalApprovers({
				cfg,
				accountId
			}).length > 0) return true;
			const sessionTarget = resolveSignalSessionTargetFromSessionKey(metadata.sessionKey);
			return Boolean(sessionTarget && !isSignalGroupTarget(sessionTarget));
		}
	});
}
function isSignalGroupTarget(to) {
	return normalizeLowercaseStringOrEmpty(to).startsWith("group:");
}
const signalApprovalCapability = signalApproval.capability;
// extensions/signal/src/format.ts
const SIGNAL_STYLE_MAP = {
	bold: "BOLD",
	italic: "ITALIC",
	strikethrough: "STRIKETHROUGH",
	code: "MONOSPACE",
	code_block: "MONOSPACE",
	spoiler: "SPOILER"
};
const SIGNAL_FORMAT_PROFILE = FormatCapabilityProfile.define({
	mechanism: "ranges",
	constructs: {
		underline: "strip",
		codeLanguage: "fallback",
		linkLabel: "fallback",
		heading: "fallback",
		bulletList: "fallback",
		orderedList: "fallback",
		taskList: "fallback",
		table: "fallback",
		blockquote: "fallback",
		image: "fallback",
		mention: "strip"
	},
	chunk: {
		limit: 4e3,
		unit: "chars"
	}
});
function decodeLinkHref(href) {
	try {
		const decoded = decodeURI(href.replace(/%25/gi, "%2525"));
		return /[\s\p{Cc}]/u.test(decoded) ? href : decoded;
	} catch {
		return href;
	}
}
function renderSignalText(ir) {
	const codeEnd = ir.styles.findLast((span) => span.style === "code")?.end ?? 0;
	const keepCodeTail = codeEnd > 0 && codeEnd > ir.text.trimEnd().length;
	const retained = sliceMarkdownIR(ir, 0, keepCodeTail ? codeEnd : ir.text.length);
	const normalize = (value, preserveSuffixCase) => {
		const stripped = value.trim().replace(/^(?:https?:\/\/)?(?:www\.)?/i, "");
		const normalized = /[?#]/.test(stripped) ? stripped : stripped.replace(/\/+$/, "");
		return preserveSuffixCase ? normalized.replace(/^[^/?#]+/, (host) => host.toLowerCase()) : normalizeLowercaseStringOrEmpty(normalized);
	};
	retained.links = retained.links.filter((link) => {
		const label = retained.text.slice(link.start, link.end);
		const href = link.href.trim();
		const preserveSuffixCase = /^https?:\/\//i.test(href);
		const comparableHref = href.replace(/^mailto:/, "");
		const normalizedLabel = normalize(label, preserveSuffixCase);
		return normalize(comparableHref, preserveSuffixCase) !== normalizedLabel && normalize(decodeLinkHref(comparableHref), preserveSuffixCase) !== normalizedLabel;
	});
	const rendered = renderMarkdownWithAttributedRanges(retained, {
		styleMap: SIGNAL_STYLE_MAP,
		annotationStyleMap: { assistant_transcript_role: "MONOSPACE" },
		blockquotePrefix: "> ",
		trimEnd: !keepCodeTail
	}, SIGNAL_FORMAT_PROFILE);
	return {
		text: rendered.text,
		styles: rendered.ranges
	};
}
function markdownToSignalIR(markdown, options) {
	return markdownToIR(markdown ?? "", {
		assistantTranscriptRoleHeaders: true,
		linkify: true,
		enableSpoilers: true,
		headingStyle: "rich",
		tableMode: options.tableMode
	});
}
function markdownToSignalText(markdown, options = {}) {
	return renderSignalText(markdownToSignalIR(markdown, options));
}
function chunkSignalIRByParagraph(ir, limit) {
	const codeSpans = ir.styles.filter((span) => span.style === "code" || span.style === "code_block");
	const paragraphs = [];
	let start = 0;
	for (const match of ir.text.matchAll(/\n[\t ]*\n+/g)) {
		const end = match.index + match[0].length;
		if (codeSpans.some((span) => span.start <= match.index && end <= span.end)) continue;
		if (match.index > start) paragraphs.push({
			start,
			end: match.index
		});
		start = end;
	}
	if (start < ir.text.length) paragraphs.push({
		start,
		end: ir.text.length
	});
	const chunks = [];
	let pending;
	for (const paragraph of paragraphs) if (pending && renderSignalText(sliceMarkdownIR(ir, pending.start, paragraph.end)).text.length <= limit) pending.end = paragraph.end;
	else {
		if (pending) chunks.push(sliceMarkdownIR(ir, pending.start, pending.end));
		pending = paragraph;
	}
	if (pending) chunks.push(sliceMarkdownIR(ir, pending.start, pending.end));
	return chunks;
}
function markdownToSignalTextChunks(markdown, limit, options = {}) {
	const ir = markdownToSignalIR(markdown, options);
	if (ir.listItems && ir.text.length > limit) ir.listItems = ir.listItems.map((item) => ({ ...item }));
	return (options.chunkMode === "newline" ? chunkSignalIRByParagraph(ir, limit) : [ir]).flatMap((chunk) => renderMarkdownIRChunksWithinLimit({
		ir: chunk,
		limit,
		assistantTranscriptRoleMessageBoundaries: true,
		renderChunk: renderSignalText,
		measureRendered: (rendered) => rendered.text.length
	}).map(({ rendered }) => rendered));
}
// extensions/signal/src/media-text.ts
function formatSignalUnavailableMediaText(params) {
	const { body, viewOnce, unavailableAttachmentCount: count } = params;
	if (!viewOnce && count === 0) return body;
	const attachmentLabel = count === 1 ? "attachment" : "attachments";
	return formatInboundMediaUnavailableText({
		body,
		notice: viewOnce ? "[signal view-once media not shown]" : `[signal ${count > 1 ? `${count} ` : ""}${attachmentLabel} unavailable]`
	});
}
function formatSignalMediaText(media) {
	if (media.length <= 1) return formatMediaPlaceholderText(media);
	const kindCounts = /* @__PURE__ */ new Map();
	for (const entry of media) {
		const kind = entry.kind && entry.kind !== "unknown" ? entry.kind : kindFromMime(entry.contentType) ?? "attachment";
		kindCounts.set(kind, (kindCounts.get(kind) ?? 0) + 1);
	}
	return `[${[...kindCounts.entries()].map(([kind, count]) => `${count} ${kind === "attachment" ? "file" : kind}${count > 1 ? "s" : ""}`).join(" + ")} attached]`;
}
// extensions/signal/src/reaction-level.ts
function resolveSignalReactionLevel(params) {
	const account = resolveSignalAccount({
		cfg: params.cfg,
		accountId: params.accountId
	});
	return resolveReactionLevel({
		value: account.config.reactionLevel,
		defaultLevel: "minimal",
		invalidFallback: "minimal"
	});
}
// extensions/signal/src/client-adapter.ts
const DEFAULT_TIMEOUT_MS = 1e4;
async function signalRpcRequest(method, params, opts) {
	return opts.transportKind === "container" ? containerRpcRequest(method, params, opts) : signalRpcRequest$1(method, params, opts);
}
async function signalCheck(baseUrl, timeoutMs = DEFAULT_TIMEOUT_MS, options = {}) {
	try {
		return options.transportKind === "container" ? await containerCheck(baseUrl, timeoutMs, options.account) : await signalCheck$1(baseUrl, timeoutMs);
	} catch (error) {
		return {
			ok: false,
			status: null,
			error: formatErrorMessage(error)
		};
	}
}
async function streamSignalEvents(params) {
	if (params.transportKind === "container") return streamContainerEvents({
		...params,
		onEvent: (event) => params.onEvent({
			event: "receive",
			data: JSON.stringify(event)
		})
	});
	return streamSignalEvents$1(params);
}
// extensions/signal/src/rpc-context.ts
function resolveSignalRpcContext(opts, accountInfo) {
	const baseUrlOverride = opts.baseUrl?.trim();
	const accountOverride = opts.account?.trim();
	const baseUrl = baseUrlOverride || accountInfo.baseUrl;
	if (!baseUrl) throw new Error("Signal base URL is required");
	return {
		baseUrl,
		account: accountOverride || accountInfo.config.account?.trim() || void 0
	};
}
// extensions/signal/src/send-reactions.ts
function createSignalReactionSender(remove) {
	return async (recipient, targetTimestamp, emoji, opts) => {
		const cfg = requireRuntimeConfig(opts.cfg, "Signal reactions");
		const accountInfo = resolveSignalAccount({
			cfg,
			accountId: opts.accountId
		});
		const { baseUrl, account } = resolveSignalRpcContext(opts, accountInfo);
		const normalizedRecipient = normalizeSignalReactionRecipient(recipient);
		const groupId = opts.groupId?.trim();
		const operation = `Signal reaction${remove ? " removal" : ""}`;
		if (!normalizedRecipient && !groupId) throw new Error(`Recipient or groupId is required for ${operation}`);
		if (!Number.isFinite(targetTimestamp) || targetTimestamp <= 0) throw new Error(`Valid targetTimestamp is required for ${operation}`);
		const normalizedEmoji = emoji?.trim();
		if (!normalizedEmoji) throw new Error(`Emoji is required for ${operation}`);
		const targetAuthor = [
			opts.targetAuthor,
			opts.targetAuthorUuid,
			normalizedRecipient
		].map((candidate) => normalizeSignalReactionRecipient(candidate ?? "")).find(Boolean);
		if (groupId && !targetAuthor) throw new Error(`targetAuthor is required for group reaction${remove ? " removal" : "s"}`);
		const requestParams = {
			emoji: normalizedEmoji,
			targetTimestamp,
			...remove ? { remove: true } : {},
			...targetAuthor ? { targetAuthor } : {}
		};
		if (normalizedRecipient) requestParams.recipients = [normalizedRecipient];
		if (groupId) requestParams.groupIds = [groupId];
		if (account) requestParams.account = account;
		return {
			ok: true,
			timestamp: (await signalRpcRequest("sendReaction", requestParams, {
				baseUrl,
				timeoutMs: opts.timeoutMs,
				transportKind: opts.transportKind ?? accountInfo.transport.kind,
				assertDirectAdapterHandoff: opts.assertDirectAdapterHandoff
			}))?.timestamp
		};
	};
}
const sendReactionSignal = createSignalReactionSender(false);
const removeReactionSignal = createSignalReactionSender(true);
// extensions/signal/src/message-actions.ts
const providerId = "signal";
const GROUP_PREFIX = "group:";
const signalMessageActions = {
	describeMessageTool: ({ cfg, accountId }) => {
		const configuredAccounts = accountId ? [resolveSignalAccount({
			cfg,
			accountId
		})].filter((account) => account.enabled && account.configured) : listEnabledSignalAccounts(cfg).filter((account) => account.configured);
		if (configuredAccounts.length === 0) return null;
		if (!configuredAccounts.some((account) => createActionGate(account.config.actions)("reactions"))) return { actions: ["send"] };
		return {
			actions: ["send", "react"],
			schema: {
				actions: ["react"],
				visibility: "all-configured",
				properties: {
					targetAuthor: { type: "string" },
					targetAuthorUuid: { type: "string" }
				}
			}
		};
	},
	supportsAction: ({ action }) => action === "react",
	prepareSendPayload: ({ ctx, payload, replyToId, replyToIdSource }) => {
		if (ctx.action !== "send") return null;
		const normalizedReplyToId = replyToId?.trim();
		if (!normalizedReplyToId) return payload;
		return replyToIdSource === "implicit" ? payload : {
			...payload,
			replyToId: normalizedReplyToId
		};
	},
	handleAction: async ({ action, params, cfg, accountId, toolContext, assertDirectAdapterHandoff }) => {
		if (action === "send") throw new Error("Send should be handled by outbound, not actions handler.");
		if (action === "react") {
			const account = resolveSignalAccount({
				cfg,
				accountId
			});
			if (!account.enabled) throw new Error(`Signal account "${account.accountId}" is disabled.`);
			if (!account.configured) throw new Error(`Signal account "${account.accountId}" is not configured.`);
			const reactionLevelInfo = resolveSignalReactionLevel({
				cfg,
				accountId: account.accountId
			});
			if (!reactionLevelInfo.agentReactionsEnabled) throw new Error(`Signal agent reactions disabled (reactionLevel="${reactionLevelInfo.level}"). Set channels.signal.reactionLevel to "minimal" or "extensive" to enable.`);
			if (!createActionGate(account.config.actions)("reactions")) throw new Error("Signal reactions are disabled via actions.reactions.");
			const recipientTarget = readStringParam(params, "to", {
				required: true,
				label: "recipient (UUID, phone number, or group)"
			}).trim().replace(/^signal:/i, "").trim();
			const isGroup = normalizeLowercaseStringOrEmpty(recipientTarget).startsWith(GROUP_PREFIX);
			const groupId = isGroup ? recipientTarget.slice(6).trim() : void 0;
			const recipient = !isGroup && recipientTarget ? normalizeSignalReactionRecipient(recipientTarget) : void 0;
			if (!recipient && !groupId) throw new Error("recipient or group required");
			const messageIdRaw = resolveReactionMessageId({
				args: params,
				toolContext
			});
			const messageId = messageIdRaw != null ? String(messageIdRaw) : void 0;
			if (!messageId) throw new Error("messageId (timestamp) required. Provide messageId explicitly or react to the current inbound message.");
			const targetAuthor = readStringParam(params, "targetAuthor");
			const targetAuthorUuid = readStringParam(params, "targetAuthorUuid");
			if (groupId && !targetAuthor && !targetAuthorUuid) throw new Error("targetAuthor or targetAuthorUuid required for group reactions.");
			const emoji = readStringParam(params, "emoji", { allowEmpty: true });
			const remove = typeof params.remove === "boolean" ? params.remove : void 0;
			const timestamp = parseStrictNonNegativeInteger(messageId);
			if (timestamp === void 0) throw new Error(`Invalid messageId: ${messageId}. Expected numeric timestamp.`);
			if (!emoji) throw new Error(`Emoji required to ${remove ? "remove" : "add"} reaction.`);
			await (remove ? removeReactionSignal : sendReactionSignal)(recipient ?? "", timestamp, emoji, {
				cfg,
				accountId: account.accountId,
				groupId,
				targetAuthor,
				targetAuthorUuid,
				...assertDirectAdapterHandoff ? { assertDirectAdapterHandoff } : {}
			});
			return jsonResult({
				ok: true,
				[remove ? "removed" : "added"]: emoji
			});
		}
		throw new Error(`Action ${action} not supported for ${providerId}.`);
	}
};
// extensions/signal/src/outbound-session.ts
function resolveSignalOutboundTarget(target) {
	const normalized = normalizeSignalMessagingTarget(target);
	if (!normalized) return null;
	if (normalized.startsWith("group:")) {
		const groupId = normalized.slice(6);
		return {
			peer: {
				kind: "group",
				id: groupId
			},
			chatType: "group",
			from: `group:${groupId}`,
			to: `group:${groupId}`
		};
	}
	const recipient = normalized;
	const sender = recipient.startsWith("username:") ? null : resolveSignalSender(looksLikeUuid(recipient) ? { sourceUuid: recipient } : { sourceNumber: recipient });
	const peerId = sender ? resolveSignalPeerId(sender) : recipient;
	const displayRecipient = sender ? resolveSignalRecipient(sender) : recipient;
	return {
		peer: {
			kind: "direct",
			id: peerId
		},
		chatType: "direct",
		from: `signal:${displayRecipient}`,
		to: `signal:${displayRecipient}`
	};
}
// extensions/signal/src/presentation-fallback.ts
function materializeSignalPresentationFallback(payload, presentationOverride) {
	const presentation = presentationOverride ?? normalizeMessagePresentation(payload.presentation);
	if (!presentation) return payload;
	const currentText = payload.text?.trim() ?? "";
	const fallbackPresentation = Boolean(getExecApprovalReplyMetadata(payload) && currentText) ? {
		...presentation,
		blocks: presentation.blocks.filter((block) => !isMessagePresentationInteractiveBlock(block))
	} : presentation;
	const presentationFallback = renderMessagePresentationFallbackText({ presentation: fallbackPresentation });
	const text = currentText.includes(presentationFallback) ? currentText : [currentText, presentationFallback].filter(Boolean).join("\n\n");
	const { presentation: _presentation, ...withoutPresentation } = payload;
	return {
		...withoutPresentation,
		text
	};
}
// extensions/signal/src/reply-authors-state.ts
const signalReplyAuthorState = { memoryReplyContexts: /* @__PURE__ */ new Map() };
// extensions/signal/src/reply-authors.ts
const PERSISTENT_NAMESPACE = "signal.reply-authors.v1";
const PERSISTENT_MAX_ENTRIES = 5e3;
const DEFAULT_REPLY_AUTHOR_TTL_MS = 6048e5;
const { memoryReplyContexts } = signalReplyAuthorState;
const replyContextWrites = new KeyedAsyncQueue();
const replyAuthorLog = createSubsystemLogger("signal/reply-author-state");
function openSignalReplyAuthorStore() {
	const runtime = getOptionalSignalRuntime();
	try {
		return runtime?.state.openKeyedStoreV2({
			namespace: PERSISTENT_NAMESPACE,
			maxEntries: PERSISTENT_MAX_ENTRIES,
			defaultTtlMs: DEFAULT_REPLY_AUTHOR_TTL_MS
		});
	} catch (error) {
		replyAuthorLog.warn("Signal persistent reply author state unavailable", { error: String(error) });
		return;
	}
}
function resolveSignalReplyIdentity(params) {
	const conversationKey = normalizeSignalMessagingTarget(params.to);
	const replyToId = normalizeOptionalString(params.replyToId);
	if (!conversationKey || !replyToId) return;
	const accountKey = normalizeLowercaseStringOrEmpty(normalizeOptionalString(params.accountId) ?? DEFAULT_ACCOUNT_ID);
	return {
		key: `account=${accountKey}|to=${conversationKey}|id=${replyToId}`,
		accountId: accountKey,
		conversationKey,
		replyToId
	};
}
function pruneMemoryReplyContexts(now = Date.now()) {
	for (const [key, record] of memoryReplyContexts) if (record.expiresAt <= now) memoryReplyContexts.delete(key);
	pruneMapToMaxSize(memoryReplyContexts, PERSISTENT_MAX_ENTRIES);
}
function resolveReplyContext(record) {
	if (!record) return;
	if (record.kind === "ambiguous") return { ambiguous: true };
	const author = normalizeOptionalString(record.author);
	if (!author) return;
	const body = normalizeOptionalString(record.body);
	const media = record.media;
	return {
		author,
		...body ? { body } : {},
		...media?.length ? { media } : {},
		...record.sentByOpenClaw === true ? { sentByOpenClaw: true } : {}
	};
}
function mergeReplyContext(current, next) {
	if (!current) return next;
	if (current.kind === "ambiguous") return current;
	if (next.kind === "ambiguous") return next;
	if (current.author !== next.author) {
		const { author: _author, body: _body, media: _media, sentByOpenClaw: _sent, ...identity } = next;
		return {
			...identity,
			kind: "ambiguous"
		};
	}
	const latest = next.sourceTimestamp >= current.sourceTimestamp ? next : current;
	return current.sentByOpenClaw || next.sentByOpenClaw ? {
		...latest,
		sentByOpenClaw: true
	} : latest;
}
async function registerSignalReplyContext(params) {
	const store = openSignalReplyAuthorStore();
	const identity = resolveSignalReplyIdentity(params);
	const author = normalizeOptionalString(params.author);
	const body = normalizeOptionalString(params.body);
	const media = params.media?.map((entry) => {
		const contentType = normalizeOptionalString(entry.contentType);
		return {
			...contentType ? { contentType } : {},
			...entry.kind != null ? { kind: entry.kind } : {}
		};
	});
	const sourceTimestamp = asPositiveSafeInteger(params.sourceTimestamp) ?? Date.now();
	if (!identity || !author) return;
	const { key, ...replyIdentity } = identity;
	const registeredAt = Date.now();
	const record = {
		kind: "resolved",
		author,
		...body ? { body } : {},
		...media?.length ? { media } : {},
		...params.sentByOpenClaw ? { sentByOpenClaw: true } : {},
		...replyIdentity,
		sourceTimestamp,
		registeredAt
	};
	const expiresAt = registeredAt + DEFAULT_REPLY_AUTHOR_TTL_MS;
	await replyContextWrites.enqueue(key, async () => {
		const cached = memoryReplyContexts.get(key);
		let next = mergeReplyContext(cached && cached.expiresAt > registeredAt ? cached : void 0, record);
		try {
			if (store) {
				next = mergeReplyContext(await store.lookup(key), next);
				await store.register(key, next);
			}
		} catch (error) {
			replyAuthorLog.warn("Signal persistent reply author state failed", { error: String(error) });
		}
		memoryReplyContexts.set(key, {
			...next,
			expiresAt
		});
		pruneMemoryReplyContexts(registeredAt);
	});
}
async function resolveSignalReplyContextWithPersistence(params) {
	const store = openSignalReplyAuthorStore();
	const key = resolveSignalReplyIdentity(params)?.key;
	if (!key) return;
	pruneMemoryReplyContexts();
	const memoryContext = resolveReplyContext(memoryReplyContexts.get(key));
	if (!store || memoryContext) return memoryContext;
	try {
		return resolveReplyContext(await store.lookup(key));
	} catch (error) {
		replyAuthorLog.warn("Signal persistent reply author lookup failed", { error: String(error) });
		return;
	}
}
// extensions/signal/src/setup-transport.ts
function normalizeTransport(transport) {
	if (transport.kind === "managed-native") {
		assertSignalSocketTransport(transport);
		return {
			...transport,
			...transport.url ? { url: normalizeSignalTransportUrl(transport.url) } : {},
			...transport.httpHost ? { httpHost: normalizeSignalTransportHost(transport.httpHost) } : {}
		};
	}
	return {
		...transport,
		url: normalizeSignalTransportUrl(transport.url)
	};
}
function resolveConfiguredSignalTransport(cfg, accountId) {
	const signal = cfg.channels?.signal;
	const normalizedAccountId = normalizeAccountId$1(accountId);
	return normalizedAccountId === DEFAULT_ACCOUNT_ID$2 ? signal?.transport ?? resolveSignalAccountEntry(signal?.accounts, normalizedAccountId)?.transport : resolveSignalAccountEntry(signal?.accounts, normalizedAccountId)?.transport;
}
function prepareSignalManagedNativeTransport(params) {
	const existing = resolveConfiguredSignalTransport(params.cfg, params.accountId);
	const existingManaged = existing?.kind === "managed-native" ? existing : void 0;
	const socketCandidate = {
		kind: "managed-native",
		...existingManaged,
		...params.overrides
	};
	if (socketCandidate.socketPath !== void 0) {
		assertSignalSocketTransport(socketCandidate);
		return socketCandidate;
	}
	const preferredPort = params.overrides?.httpPort ?? existingManaged?.httpPort;
	const prepared = {
		kind: "managed-native",
		...existingManaged,
		...params.overrides,
		httpHost: params.overrides?.httpHost ?? existingManaged?.httpHost ?? "127.0.0.1"
	};
	const portsByAccountId = /* @__PURE__ */ new Map();
	const implicitManagedAccountIds = [];
	for (const accountId of listSignalAccountIds(params.cfg)) {
		const normalizedAccountId = normalizeAccountId$1(accountId);
		const accountConfig = resolveSignalAccountConfig(params.cfg, accountId);
		if (!normalizeOptionalString(accountConfig.account) && !accountConfig.transport) continue;
		const accountPorts = portsByAccountId.get(normalizedAccountId) ?? /* @__PURE__ */ new Set();
		portsByAccountId.set(normalizedAccountId, accountPorts);
		if (reserveSignalTransportPorts(accountConfig.transport, accountPorts)) implicitManagedAccountIds.push(normalizedAccountId);
	}
	const currentReservedPorts = /* @__PURE__ */ new Set();
	for (const accountPorts of portsByAccountId.values()) for (const httpPort of accountPorts) currentReservedPorts.add(httpPort);
	for (const accountId of implicitManagedAccountIds) {
		const accountPorts = portsByAccountId.get(accountId);
		if (!accountPorts) continue;
		const httpPort = allocateSignalManagedNativePort({ reservedPorts: currentReservedPorts });
		currentReservedPorts.add(httpPort);
		accountPorts.add(httpPort);
	}
	const targetAccountId = normalizeAccountId$1(params.accountId);
	const reservedPorts = /* @__PURE__ */ new Set();
	for (const [accountId, accountPorts] of portsByAccountId) {
		if (accountId === targetAccountId) continue;
		for (const httpPort of accountPorts) reservedPorts.add(httpPort);
	}
	if (prepared.url && (params.overrides?.url !== void 0 ? !isSignalManagedNativeConnectionUrlForBind(prepared) : Boolean(existingManaged?.url && !isSignalManagedNativeConnectionUrlForBind(existingManaged))) && prepared.url) {
		const localConnectionPort = resolveLocalSignalTransportPort(prepared.url);
		if (localConnectionPort !== void 0) reservedPorts.add(localConnectionPort);
	}
	if (params.overrides?.httpPort !== void 0 && reservedPorts.has(params.overrides.httpPort)) throw new Error(`Signal managed native port ${params.overrides.httpPort} is already reserved by another account or local transport endpoint.`);
	const httpPort = allocateSignalManagedNativePort({
		reservedPorts,
		preferredPort
	});
	if (params.overrides?.url !== void 0 || !existingManaged?.url || !isSignalManagedNativeConnectionUrlForBind(existingManaged)) return assignSignalManagedNativePort(prepared, httpPort);
	const connectionUrl = new URL(existingManaged.url);
	connectionUrl.port = String(httpPort);
	const alignedPortUrl = normalizeSignalTransportUrl(connectionUrl.toString());
	const next = {
		...prepared,
		url: alignedPortUrl,
		httpPort
	};
	if (isSignalManagedNativeConnectionUrlForBind(next)) return next;
	const bindHost = prepared.httpHost ?? "127.0.0.1";
	const connectionHost = bindHost === "0.0.0.0" ? "127.0.0.1" : bindHost === "::" ? "::1" : bindHost;
	connectionUrl.hostname = connectionHost.includes(":") ? `[${connectionHost}]` : connectionHost;
	return {
		...next,
		url: normalizeSignalTransportUrl(connectionUrl.toString())
	};
}
async function probeSignalTransport(params) {
	const timeoutMs = params.timeoutMs ?? 1e4;
	const transport = params.transport.kind === "managed-native" ? prepareSignalManagedNativeTransport({
		cfg: params.cfg,
		accountId: params.accountId,
		overrides: params.transport
	}) : params.transport;
	const resolved = resolveSignalTransport(transport);
	if (resolved.kind === "container") return (params.probeContainer ?? (await import("./transport-probes.runtime-D7xrKIqk.mjs")).containerCheck)(resolved.baseUrl, timeoutMs, params.account);
	return (params.probeNative ?? (await import("./transport-probes.runtime-D7xrKIqk.mjs")).nativeCheck)(resolved.baseUrl, timeoutMs);
}
function writeSignalAccountTransport(params) {
	const transport = normalizeTransport(params.transport);
	function assertSignalContainerTransportHasAccount() {
		if (transport.kind !== "container" || params.cfg.channels?.signal?.enabled === false) return;
		const account = resolveSignalAccountConfig(params.cfg, normalizeAccountId$1(params.accountId));
		if (account.enabled === false || normalizeOptionalString(account.account)) return;
		throw new Error("Signal container transport requires an account number for an enabled account.");
	}
	assertSignalContainerTransportHasAccount();
	function assertSignalLocalEndpointDoesNotConflictWithManagedSibling() {
		if (transport.kind === "managed-native") return;
		const localPort = resolveLocalSignalTransportPort(transport.url);
		if (localPort === void 0) return;
		const targetAccountId = normalizeAccountId$1(params.accountId);
		for (const accountId of listSignalAccountIds(params.cfg)) {
			if (normalizeAccountId$1(accountId) === targetAccountId) continue;
			if (resolveSignalAccountEntry(params.cfg.channels?.signal?.accounts, accountId)?.enabled === false) continue;
			const siblingAccount = resolveSignalAccount({
				cfg: params.cfg,
				accountId
			});
			if (!siblingAccount.configured) continue;
			const siblingTransport = siblingAccount.transport;
			if (siblingTransport?.kind !== "managed-native" || siblingTransport.socketPath !== void 0 || siblingTransport.httpPort !== localPort) continue;
			throw new Error(`Signal ${transport.kind} account "${targetAccountId}" uses local port ${localPort}, which conflicts with managed native account "${accountId}". Choose a distinct transport URL.`);
		}
	}
	assertSignalLocalEndpointDoesNotConflictWithManagedSibling();
	const next = patchChannelConfigForAccount({
		cfg: params.cfg,
		channel: "signal",
		accountId: params.accountId,
		patch: { transport }
	});
	const canonical = clearLegacySignalTransportFieldsForAccount({
		cfg: next,
		accountId: params.accountId
	});
	if (transport.kind === "managed-native") resolveSignalAccount({
		cfg: canonical,
		accountId: params.accountId
	});
	return canonical;
}
// extensions/signal/src/setup-core.ts
const t = createSetupTranslator$1();
const channel = "signal";
const signalSetupFields = {
	signalNumber: {
		kind: "string",
		cli: {
			flags: "--signal-number <e164>",
			description: "Signal account number (E.164)"
		}
	},
	signalTransport: {
		kind: "choice",
		choices: ["external-native", "container"],
		cli: {
			flags: "--signal-transport <kind>",
			description: "Signal HTTP transport (external-native or container)"
		}
	},
	cliPath: {
		kind: "string",
		cli: {
			flags: "--cli-path <path>",
			description: "signal-cli executable path"
		}
	},
	httpUrl: {
		kind: "string",
		cli: {
			flags: "--http-url <url>",
			description: "Signal HTTP service URL"
		}
	},
	httpHost: {
		kind: "string",
		cli: {
			flags: "--http-host <host>",
			description: "Signal HTTP daemon host"
		}
	},
	httpPort: {
		kind: "string",
		cli: {
			flags: "--http-port <port>",
			description: "Signal HTTP daemon port"
		}
	}
};
const MIN_E164_DIGITS = 5;
const MAX_E164_DIGITS = 15;
const DIGITS_ONLY = /^\d+$/;
const INVALID_SIGNAL_ACCOUNT_ERROR = "Invalid E.164 phone number (must start with + and country code, e.g. +15555550123)";
function normalizeSignalAccountInput(value) {
	const trimmed = normalizeOptionalString(value);
	if (!trimmed) return null;
	const phoneInput = trimmed.replace(/^signal:/i, "").trim();
	const plusCount = phoneInput.match(/\+/g)?.length ?? 0;
	if (plusCount > 1 || plusCount === 1 && !phoneInput.startsWith("+")) return null;
	const digits = normalizeE164(phoneInput).slice(1);
	if (!DIGITS_ONLY.test(digits)) return null;
	if (digits.length < MIN_E164_DIGITS || digits.length > MAX_E164_DIGITS) return null;
	return `+${digits}`;
}
function managedTransportOverridesFromSetupInput(input) {
	return {
		...input.cliPath ? { cliPath: input.cliPath } : {},
		...input.httpHost ? { httpHost: input.httpHost } : {},
		...input.httpPort ? { httpPort: Number(input.httpPort) } : {}
	};
}
function resolveSignalSetupAccount(params) {
	const accountId = normalizeAccountId$1(params.accountId ?? resolveDefaultSignalAccountId(params.cfg));
	const signal = params.cfg.channels?.signal;
	return resolveSignalAccountEntry(signal?.accounts, accountId)?.account ?? signal?.account;
}
const signalDmPolicy = createChannelDmPolicy({
	label: "Signal",
	channel,
	resolveAccount: (cfg, accountId) => resolveSignalAccount({
		cfg,
		accountId: accountId ?? resolveDefaultSignalAccountId(cfg)
	}),
	setupSurface: () => signalSetupAdapter,
	promptAllowFrom: async (params) => promptParsedAllowFromForAccount({
		cfg: params.cfg,
		accountId: params.accountId,
		defaultAccountId: resolveDefaultSignalAccountId(params.cfg),
		prompter: params.prompter,
		noteTitle: t("wizard.signal.allowlistTitle"),
		noteLines: [
			t("wizard.signal.allowlistIntro"),
			t("wizard.signal.examples"),
			"- +15555550123",
			"- uuid:123e4567-e89b-12d3-a456-426614174000",
			t("wizard.signal.multipleEntries"),
			`Docs: ${formatDocsLink("/channels/signal", "signal")}`
		],
		message: t("wizard.signal.allowFromPrompt"),
		placeholder: "+15555550123, uuid:123e4567-e89b-12d3-a456-426614174000",
		parseEntries: (raw) => parseAllowFromEntries(raw, (entry) => {
			if (normalizeLowercaseStringOrEmpty(entry).startsWith("uuid:")) {
				const id = entry.slice(5).trim();
				if (!id) return { error: "Invalid uuid entry" };
				return { value: `uuid:${id}` };
			}
			if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(entry)) return { value: `uuid:${entry}` };
			const normalized = normalizeSignalAccountInput(entry);
			if (!normalized) return { error: `Invalid entry: ${entry}` };
			return { value: normalized };
		}),
		getExistingAllowFrom: ({ cfg, accountId }) => resolveSignalAccount({
			cfg,
			accountId
		}).config.allowFrom ?? [],
		applyAllowFrom: ({ cfg, accountId, allowFrom }) => setAccountAllowFromForChannel({
			cfg,
			channel,
			accountId,
			allowFrom,
			setupSurface: signalSetupAdapter
		})
	})
});
function createSignalCliPathTextInput(shouldPrompt) {
	return createCliPathTextInput({
		inputKey: "cliPath",
		message: "signal-cli path",
		resolvePath: (params) => {
			const transport = resolveSignalAccount({
				cfg: params.cfg,
				accountId: params.accountId
			}).transport;
			if (transport.kind !== "managed-native") return;
			return typeof params.credentialValues.cliPath === "string" ? params.credentialValues.cliPath : transport.cliPath;
		},
		shouldPrompt
	});
}
const signalNumberTextInput = {
	inputKey: "signalNumber",
	message: t("wizard.signal.botNumberPrompt"),
	currentValue: ({ cfg, accountId }) => normalizeSignalAccountInput(resolveSignalAccount({
		cfg,
		accountId
	}).config.account) ?? void 0,
	keepPrompt: (value) => t("wizard.signal.accountKeep", { value }),
	validate: ({ value }) => normalizeSignalAccountInput(value) ? void 0 : INVALID_SIGNAL_ACCOUNT_ERROR,
	normalizeValue: ({ value }) => normalizeSignalAccountInput(value) ?? value
};
const signalCompletionNote = {
	title: t("wizard.signal.nextStepsTitle"),
	lines: [
		t("wizard.signal.nextLinkDevice"),
		t("wizard.signal.nextScanQr"),
		`Then run: ${formatCliCommand("openclaw channels status --probe")}`,
		`Docs: ${formatDocsLink("/channels/signal", "signal")}`
	]
};
const signalSetupAdapterBase = createPatchedAccountSetupAdapter({
	channelKey: channel,
	validateInput: createSetupInputPresenceValidator({ validate: ({ cfg, accountId, input }) => {
		if (input.signalTransport && input.signalTransport !== "external-native" && input.signalTransport !== "container") return "Signal --signal-transport must be external-native or container.";
		if (input.signalTransport && !input.httpUrl) return "Signal --signal-transport requires --http-url.";
		if (input.httpPort !== void 0 && !isValidSignalManagedNativePort(Number(input.httpPort))) return "Signal --http-port must be an integer between 1 and 65535.";
		if (input.httpHost) try {
			normalizeSignalTransportHost(input.httpHost);
		} catch {
			return "Signal --http-host must be a hostname or IP address.";
		}
		if (input.signalNumber !== void 0 && !normalizeSignalAccountInput(input.signalNumber)) return INVALID_SIGNAL_ACCOUNT_ERROR;
		if (input.signalTransport === "container" && !normalizeSignalAccountInput(input.signalNumber) && !normalizeSignalAccountInput(resolveSignalSetupAccount({
			cfg,
			accountId
		}))) return "Signal container transport requires --signal-number or an existing account.";
		if (!input.signalNumber && !input.httpUrl && !input.httpHost && !input.httpPort && !input.cliPath) return "Signal requires --signal-number or --http-url/--http-host/--http-port/--cli-path.";
		return null;
	} }),
	buildPatch: (input) => {
		const account = normalizeSignalAccountInput(input.signalNumber);
		const transport = input.httpUrl ? {
			kind: input.signalTransport ?? "external-native",
			url: normalizeSignalTransportUrl(input.httpUrl)
		} : input.cliPath || input.httpHost || input.httpPort ? {
			kind: "managed-native",
			...managedTransportOverridesFromSetupInput(input)
		} : void 0;
		return {
			...account ? { account } : {},
			...transport ? { transport } : {}
		};
	}
});
function restorePromotedSignalDefaultAccount(cfg) {
	const signal = cfg.channels?.signal;
	const promotedKey = resolveSignalAccountKey(signal?.accounts, DEFAULT_ACCOUNT_ID$2);
	const promoted = promotedKey === void 0 ? void 0 : signal?.accounts?.[promotedKey];
	if (!signal?.transport || signal.account || !promoted?.account || promotedKey === void 0) return cfg;
	const { account, transport: _shadowedTransport, ...remainingDefault } = promoted;
	const accounts = { ...signal.accounts };
	delete accounts[promotedKey];
	accounts[DEFAULT_ACCOUNT_ID$2] = remainingDefault;
	return patchTopLevelChannelConfigSection({
		cfg,
		channel,
		patch: {
			account,
			accounts
		}
	});
}
const signalSetupAdapter = {
	...signalSetupAdapterBase,
	namedAccountPromotionKeys: [],
	prepareAccountConfigInput: async (params) => {
		if (!params.input.httpUrl || params.input.signalTransport) return params.input;
		const account = normalizeSignalAccountInput(params.input.signalNumber) ?? normalizeSignalAccountInput(resolveSignalSetupAccount({
			cfg: params.cfg,
			accountId: params.accountId
		})) ?? void 0;
		try {
			const detected = await detectSignalTransport({
				url: params.input.httpUrl,
				...account ? { account } : {}
			});
			return {
				...params.input,
				signalTransport: detected.kind === "container" ? "container" : "external-native"
			};
		} catch {
			const existing = resolveConfiguredSignalTransport(params.cfg, params.accountId);
			if (existing?.kind === "container" || existing?.kind === "external-native") return params.input;
			throw new Error("Signal could not detect the HTTP transport; start the endpoint or pass --signal-transport external-native|container.");
		}
	},
	singleAccountKeysToMove: [
		"signalNumber",
		"account",
		"cliPath",
		"httpUrl",
		"httpHost",
		"httpPort"
	],
	applyAccountConfig: (params) => {
		const accountId = normalizeAccountId$1(params.accountId);
		const cfg = restorePromotedSignalDefaultAccount(params.cfg);
		const previousTransport = resolveConfiguredSignalTransport(cfg, accountId);
		const next = signalSetupAdapterBase.applyAccountConfig?.({
			...params,
			cfg,
			accountId
		}) ?? cfg;
		const configuredTransport = resolveConfiguredSignalTransport(next, accountId);
		if (configuredTransport && configuredTransport.kind !== "managed-native") return writeSignalAccountTransport({
			cfg: next,
			accountId,
			transport: params.input.httpUrl && !params.input.signalTransport && (previousTransport?.kind === "container" || previousTransport?.kind === "external-native") ? {
				...configuredTransport,
				kind: previousTransport.kind
			} : configuredTransport
		});
		return writeSignalAccountTransport({
			cfg: next,
			accountId,
			transport: prepareSignalManagedNativeTransport({
				cfg,
				accountId,
				overrides: managedTransportOverridesFromSetupInput(params.input)
			})
		});
	}
};
const signalSetupContract = defineChannelSetupContract({
	fields: signalSetupFields,
	adapter: signalSetupAdapter
});
function createSignalSetupWizardProxy(loadWizard) {
	return createDelegatedSetupWizardProxy({
		channel,
		loadWizard,
		status: {
			configuredLabel: t("wizard.channels.statusConfigured"),
			unconfiguredLabel: t("wizard.channels.statusNeedsSetup"),
			configuredHint: t("wizard.channels.statusSignalCliFound"),
			unconfiguredHint: t("wizard.channels.statusSignalCliMissing"),
			configuredScore: 1,
			unconfiguredScore: 0
		},
		delegatePrepare: true,
		credentials: [],
		textInputs: [createSignalCliPathTextInput(createDelegatedTextInputShouldPrompt({
			loadWizard,
			inputKey: "cliPath"
		})), signalNumberTextInput],
		completionNote: signalCompletionNote,
		dmPolicy: signalDmPolicy,
		disable: (cfg) => setSetupChannelEnabled$1(cfg, channel, false)
	});
}
// extensions/signal/src/daemon-env.ts
const SIGNAL_CLI_INHERITED_ENV_KEYS = /* @__PURE__ */ new Set([
	"PATH",
	"HOME",
	"USER",
	"LOGNAME",
	"LANG",
	"LANGUAGE",
	"TZ",
	"TMPDIR",
	"TMP",
	"TEMP",
	"JAVA_HOME",
	"JAVA_OPTS",
	"JAVA_TOOL_OPTIONS",
	"JDK_JAVA_OPTIONS",
	"_JAVA_OPTIONS",
	"SIGNAL_CLI_OPTS",
	"SIGNAL_CLI_CONFIG",
	"SIGNAL_CLI_USER_AGENT",
	"LD_LIBRARY_PATH",
	"DYLD_LIBRARY_PATH",
	"DYLD_FALLBACK_LIBRARY_PATH",
	"SYSTEMROOT",
	"SYSTEMDRIVE",
	"WINDIR",
	"COMSPEC",
	"PATHEXT",
	"USERPROFILE",
	"USERNAME",
	"HOMEDRIVE",
	"HOMEPATH",
	"APPDATA",
	"LOCALAPPDATA",
	"PROGRAMDATA",
	"PROGRAMFILES",
	"PROGRAMFILES(X86)",
	"PROGRAMW6432",
	"ALLUSERSPROFILE",
	"PUBLIC",
	"OS",
	"PROCESSOR_ARCHITECTURE",
	"NUMBER_OF_PROCESSORS"
]);
const SIGNAL_CLI_INHERITED_ENV_PREFIXES = ["LC_", "XDG_"];
const SIGNAL_CLI_DROPPED_ENV_HINT_KEYS = /* @__PURE__ */ new Set([
	"HTTP_PROXY",
	"HTTPS_PROXY",
	"NO_PROXY",
	"ALL_PROXY",
	"SSL_CERT_FILE",
	"SSL_CERT_DIR",
	"REQUESTS_CA_BUNDLE",
	"CURL_CA_BUNDLE",
	"NODE_EXTRA_CA_CERTS"
]);
const SIGNAL_MANAGED_DAEMON_ENV_DOCS_URL = "https://docs.openclaw.ai/channels/signal#managed-daemon-environment";
function isSignalDaemonEnvKeyInherited(name) {
	return SIGNAL_CLI_INHERITED_ENV_KEYS.has(name) || SIGNAL_CLI_INHERITED_ENV_PREFIXES.some((prefix) => name.startsWith(prefix));
}
function buildSignalDaemonEnv(source = process.env, platform = process.platform) {
	const env = {};
	const retainedWindowsKeys = /* @__PURE__ */ new Map();
	for (const [key, value] of Object.entries(source)) {
		if (typeof value !== "string") continue;
		const name = platform === "win32" ? key.toUpperCase() : key;
		if (!isSignalDaemonEnvKeyInherited(name)) continue;
		if (platform === "win32") {
			const previousKey = retainedWindowsKeys.get(name);
			if (previousKey !== void 0) delete env[previousKey];
			retainedWindowsKeys.set(name, key);
		}
		env[key] = value;
	}
	return env;
}
function listSignalDaemonDroppedEnvHints(source = process.env) {
	const names = /* @__PURE__ */ new Set();
	for (const [key, value] of Object.entries(source)) if (typeof value === "string" && value.trim() && SIGNAL_CLI_DROPPED_ENV_HINT_KEYS.has(key.toUpperCase())) names.add(key);
	return [...names].toSorted();
}
function formatSignalDaemonDroppedEnvNotice(names) {
	return `The managed signal-cli daemon does not inherit ${names.join(", ")} from the OpenClaw process environment. signal-cli's JVM takes proxy and trust-store settings from Java system properties: pass them in JAVA_TOOL_OPTIONS (for example -Dhttps.proxyHost=<host> -Dhttps.proxyPort=<port>, or -Djavax.net.ssl.trustStore=<path> for a private CA), set the variables inside a transport.cliPath wrapper script, or run the daemon yourself with transport.kind external-native. See ${SIGNAL_MANAGED_DAEMON_ENV_DOCS_URL}`;
}
// extensions/signal/src/doctor.ts
function usesManagedSignalDaemon(cfg) {
	if (!cfg.channels?.signal) return false;
	return listSignalAccountIds(cfg).some((accountId) => {
		try {
			const account = resolveSignalAccount({
				cfg,
				accountId
			});
			return account.enabled && account.configured && account.transport.kind === "managed-native";
		} catch {
			return false;
		}
	});
}
const signalDoctor = {
	normalizeCompatibilityConfig,
	runConfigSequence: ({ cfg, env }) => {
		const result = {
			changeNotes: [],
			warningNotes: []
		};
		if (!usesManagedSignalDaemon(cfg)) return result;
		const names = listSignalDaemonDroppedEnvHints(env ?? process.env);
		if (names.length > 0) result.warningNotes.push(`- channels.signal: ${formatSignalDaemonDroppedEnvNotice(names)}`);
		return result;
	},
	cleanStaleConfig: async ({ cfg }) => {
		const { detectSignalTransport } = await import("./transport-detection-SY7bQoqG.mjs").then((n) => n.n);
		const transport = await migrateLegacySignalTransportConfig({
			cfg,
			detect: detectSignalTransport
		});
		return {
			...transport,
			warnings: [...repairSignalAccountKeys({ cfg: transport.config }).warnings ?? [], ...transport.warnings ?? []]
		};
	}
};
// extensions/signal/src/shared.ts
const SIGNAL_CHANNEL = "signal";
const signalSetupWizard = createSignalSetupWizardProxy(async () => (await import("./setup-surface-Bh6wvspL.mjs")).signalSetupWizard);
const signalConfigAdapter = {
	...createScopedChannelConfigAdapter({
		sectionKey: SIGNAL_CHANNEL,
		listAccountIds: listSignalAccountIds,
		resolveAccount: adaptScopedAccountAccessor(resolveSignalAccount),
		defaultAccountId: resolveDefaultSignalAccountId,
		clearBaseFields: [
			"account",
			"accountUuid",
			"transport",
			"name"
		],
		resolveAllowFrom: (account) => account.config.allowFrom,
		formatAllowFrom: (allowFrom) => normalizeStringifiedEntries(allowFrom).flatMap((entry) => {
			const normalized = entry === "*" ? "*" : normalizeSignalAllowRecipient(entry)?.toLowerCase();
			return normalized ? [normalized] : [];
		})
	}),
	resolveDefaultTo({ cfg, accountId }) {
		const raw = resolveSignalAccount({
			cfg,
			accountId
		}).config.defaultTo?.trim();
		if (!raw) return;
		try {
			return resolveSignalTarget({
				cfg,
				accountId,
				input: raw
			})?.to ?? raw;
		} catch {
			return raw;
		}
	}
};
const signalSecurityAdapter = createRestrictSendersChannelSecurity({
	channelKey: SIGNAL_CHANNEL,
	resolveDmPolicy: (account) => account.config.dmPolicy,
	resolveDmAllowFrom: (account) => account.config.allowFrom,
	resolveGroupPolicy: (account) => account.config.groupPolicy,
	surface: "Signal groups",
	openScope: "any member",
	groupPolicyPath: "channels.signal.groupPolicy",
	groupAllowFromPath: "channels.signal.groupAllowFrom",
	mentionGated: false,
	findingTitle: "Signal security warning",
	policyPathSuffix: "dmPolicy",
	normalizeDmEntry: (raw) => normalizeSignalAllowRecipient(raw)?.toLowerCase() ?? ""
});
function createSignalPluginBase(params) {
	return {
		...createChannelPluginBase({
			id: SIGNAL_CHANNEL,
			meta: { ...getChatChannelMeta(SIGNAL_CHANNEL) },
			setupWizard: params.setupWizard,
			streaming: { blockStreamingCoalesceDefaults: {
				minChars: 1500,
				idleMs: 1e3
			} },
			reload: {
				configPrefixes: ["channels.signal"],
				noopPrefixes: ["messages.inbound", "messages.ackReactionScope"]
			},
			configSchema: SignalChannelConfigSchema,
			doctor: signalDoctor,
			security: signalSecurityAdapter,
			setupContract: params.setupContract
		}),
		capabilities: {
			chatTypes: ["direct", "group"],
			media: true,
			reactions: true
		},
		config: {
			...signalConfigAdapter,
			isConfigured: (account) => account.configured,
			describeAccount: (account) => describeAccountSnapshot({
				account,
				configured: account.configured,
				extra: { baseUrl: account.baseUrl }
			})
		},
		messaging: { defaultMarkdownTableMode: "bullets" }
	};
}
// extensions/signal/src/channel.ts
const loadSignalMonitorModule = createLazyRuntimeModule(() => import("./monitor-Bcktg2Fp.mjs").then((n) => n.n));
const loadSignalProbeModule = createLazyRuntimeModule(() => import("./probe-Dx6eFspq.mjs").then((n) => n.n));
const loadSignalSendRuntime = createLazyRuntimeModule(() => import("./send-BiB536He.mjs").then((n) => n.i));
const loadSignalApprovalReactionsModule = createLazyRuntimeModule(() => import("./approval-reactions-DBQxCNgT.mjs").then((n) => n.n));
async function createSignalOutboundSender(params) {
	const send = resolveOutboundSendDep(params.deps, "signal") ?? (await loadSignalSendRuntime()).sendMessageSignal;
	const maxBytes = resolveChannelMediaMaxBytes({
		cfg: params.cfg,
		resolveChannelLimitMb: () => resolveSignalAccount(params).config.mediaMaxMb
	});
	return async (to, text, { replyToId, ...options }) => {
		const normalizedReplyToId = normalizeOptionalString(replyToId);
		let replyOptions = {};
		if (normalizedReplyToId) {
			const accountId = resolveSignalAccount({
				cfg: params.cfg,
				accountId: params.accountId
			}).accountId;
			const persistedContext = await resolveSignalReplyContextWithPersistence({
				accountId,
				to,
				replyToId: normalizedReplyToId
			});
			const replyToAuthor = persistedContext?.ambiguous === true ? void 0 : persistedContext?.author;
			const replyToBody = persistedContext?.ambiguous === true ? "" : [persistedContext?.body, formatSignalMediaText(persistedContext?.media ?? [])].filter(Boolean).join("\n");
			replyOptions = {
				replyToId: normalizedReplyToId,
				...replyToAuthor ? { replyToAuthor } : {},
				...replyToBody ? { replyToBody } : {}
			};
		}
		return await send(to, text, {
			cfg: params.cfg,
			...options,
			maxBytes,
			accountId: params.accountId ?? void 0,
			assertDirectAdapterHandoff: params.assertDirectAdapterHandoff,
			...replyOptions
		});
	};
}
function resolveSignalSendTarget(params) {
	return resolveSignalTarget({
		cfg: params.cfg,
		accountId: params.accountId,
		input: params.to
	})?.to ?? params.to.trim();
}
async function sendSignalOutbound(params) {
	return await (await createSignalOutboundSender(params))(resolveSignalSendTarget(params), params.text, {
		replyToId: params.replyToId,
		...params.mediaUrl ? { mediaUrl: params.mediaUrl } : {},
		...params.mediaAccess ? { mediaAccess: params.mediaAccess } : {},
		...params.mediaLocalRoots?.length ? { mediaLocalRoots: params.mediaLocalRoots } : {},
		...params.mediaReadFile ? { mediaReadFile: params.mediaReadFile } : {}
	});
}
function inferSignalTargetChatType(rawTo) {
	const to = rawTo.trim().replace(/^signal:/i, "").trim();
	if (!to) return;
	if (normalizeLowercaseStringOrEmpty(to).startsWith("group:")) return "group";
	return "direct";
}
function attachSignalVisibleText(result, visibleText) {
	const meta = "meta" in result && result.meta && typeof result.meta === "object" ? result.meta : {};
	return {
		...result,
		meta: {
			...meta,
			visibleText,
			signalVisibleText: visibleText
		}
	};
}
const signalMessageAdapter = defineChannelMessageAdapter({
	id: "signal",
	durableFinal: { capabilities: {
		text: true,
		media: true,
		payload: true,
		replyTo: true,
		messageSendingHooks: true
	} },
	send: {
		text: sendSignalOutbound,
		media: sendSignalOutbound
	}
});
const signalPlugin = createChatChannelPlugin({
	base: {
		...createSignalPluginBase({
			setupWizard: signalSetupWizard,
			setupContract: signalSetupContract
		}),
		actions: signalMessageActions,
		approvalCapability: signalApprovalCapability,
		allowlist: buildDmGroupAccountAllowlistAdapter({
			channelId: "signal",
			resolveAccount: resolveSignalAccount,
			normalize: ({ cfg, accountId, values }) => signalConfigAdapter.formatAllowFrom({
				cfg,
				accountId,
				allowFrom: values
			}),
			resolveDmAllowFrom: (account) => account.config.allowFrom,
			resolveGroupAllowFrom: (account) => account.config.groupAllowFrom,
			resolveDmPolicy: (account) => account.config.dmPolicy,
			resolveGroupPolicy: (account) => account.config.groupPolicy
		}),
		agentPrompt: { reactionGuidance: ({ cfg, accountId }) => {
			const level = resolveSignalReactionLevel({
				cfg,
				accountId: accountId ?? void 0
			}).agentReactionGuidance;
			return level ? {
				level,
				channelLabel: "Signal"
			} : void 0;
		} },
		messaging: {
			targetPrefixes: ["signal"],
			normalizeTarget: normalizeSignalMessagingTarget,
			inferTargetChatType: ({ to }) => inferSignalTargetChatType(to),
			resolveOutboundSessionRoute: (params) => {
				const target = params.resolvedTarget?.to ?? params.target;
				const resolved = resolveSignalOutboundTarget(target);
				if (!resolved) return null;
				const normalizedTarget = target.replace(/^signal:/i, "").trim();
				const recipientSessionExact = resolved.chatType === "group" || /^\+?\d{3,15}$/.test(normalizedTarget) ? true : "direct-alias";
				const baseSessionKey = buildOutboundBaseSessionKey({
					channel: "signal",
					cfg: params.cfg,
					agentId: params.agentId,
					accountId: params.accountId,
					peer: resolved.peer
				});
				return {
					sessionKey: baseSessionKey,
					baseSessionKey,
					recipientSessionExact,
					...resolved
				};
			},
			targetResolver: {
				looksLikeId: looksLikeSignalTargetId,
				hint: "<E.164|uuid:ID|group:ID|signal:group:ID|signal:+E.164>",
				resolveTarget: async ({ cfg, accountId, input }) => {
					let target;
					try {
						target = resolveSignalTarget({
							cfg,
							accountId,
							input
						});
					} catch {
						return null;
					}
					if (!target) return null;
					return {
						to: target.to,
						kind: target.kind,
						display: target.source === "alias" ? target.alias : void 0,
						source: target.source === "alias" ? "directory" : "normalized"
					};
				}
			}
		},
		directory: {
			listPeers: async ({ cfg, accountId, query, limit }) => listSignalAliasDirectoryEntries({
				cfg,
				accountId,
				query,
				limit,
				kind: "user"
			}),
			listGroups: async ({ cfg, accountId, query, limit }) => listSignalAliasDirectoryEntries({
				cfg,
				accountId,
				query,
				limit,
				kind: "group"
			})
		},
		heartbeat: {
			sendTyping: async ({ cfg, to, accountId }) => {
				await (await loadSignalSendRuntime()).sendTypingSignal(to, {
					cfg,
					...accountId ? { accountId } : {}
				});
			},
			clearTyping: async ({ cfg, to, accountId }) => {
				await (await loadSignalSendRuntime()).sendTypingSignal(to, {
					cfg,
					...accountId ? { accountId } : {},
					stop: true
				});
			}
		},
		status: createComputedAccountStatusAdapter({
			defaultRuntime: createDefaultChannelRuntimeState(DEFAULT_ACCOUNT_ID),
			collectStatusIssues: (accounts) => collectStatusIssuesFromLastError("signal", accounts),
			buildChannelSummary: ({ snapshot }) => buildBaseChannelStatusSummary(snapshot, {
				baseUrl: snapshot.baseUrl ?? null,
				probe: snapshot.probe,
				lastProbeAt: snapshot.lastProbeAt ?? null
			}),
			probeAccount: async ({ account, timeoutMs }) => {
				const { probeSignalAccount } = await loadSignalProbeModule();
				return await probeSignalAccount({
					baseUrl: account.baseUrl,
					timeoutMs,
					transportKind: account.transport.kind,
					account: account.config.account
				});
			},
			formatCapabilitiesProbe: ({ probe }) => probe?.version ? [{ text: `Signal daemon: ${probe.version}` }] : [],
			resolveAccountSnapshot: ({ account }) => ({
				accountId: account.accountId,
				name: account.name,
				enabled: account.enabled,
				configured: account.configured,
				extra: { baseUrl: account.baseUrl }
			})
		}),
		gateway: { startAccount: async (ctx) => {
			const account = ctx.account;
			const statusSink = createAccountStatusSink({
				accountId: account.accountId,
				setStatus: ctx.setStatus
			});
			statusSink({ baseUrl: account.baseUrl });
			ctx.log?.info(`[${account.accountId}] starting provider (${account.baseUrl})`);
			const { monitorSignalProvider } = await loadSignalMonitorModule();
			return await monitorSignalProvider({
				accountId: account.accountId,
				config: ctx.cfg,
				runtime: ctx.runtime,
				channelRuntime: ctx.channelRuntime,
				abortSignal: ctx.abortSignal,
				mediaMaxMb: account.config.mediaMaxMb,
				statusSink
			});
		} },
		message: signalMessageAdapter
	},
	pairing: { text: {
		idLabel: "signalNumber",
		message: PAIRING_APPROVED_MESSAGE,
		normalizeAllowEntry: createPairingPrefixStripper(/^signal:/i),
		notify: async ({ cfg, id, message, accountId }) => {
			await (await loadSignalSendRuntime()).sendMessageSignal(id, message, {
				cfg,
				accountId
			});
		}
	} },
	security: signalSecurityAdapter,
	threading: {
		resolveReplyToMode: resolveSignalReplyToMode,
		matchesToolContextTarget: ({ target, toolContext }) => {
			const normalizedTarget = normalizeSignalMessagingTarget(target);
			if (!normalizedTarget) return false;
			return [toolContext.currentMessagingTarget, toolContext.currentChannelId].some((currentTarget) => currentTarget != null && normalizeSignalMessagingTarget(currentTarget) === normalizedTarget);
		},
		buildToolContext: ({ cfg, accountId, context, hasRepliedRef }) => {
			const currentMessagingTarget = normalizeOptionalString(context.To);
			const currentChatType = context.ChatType === "direct" || context.ChatType === "group" ? context.ChatType : void 0;
			return {
				currentChannelId: normalizeOptionalString(context.NativeChannelId) ?? currentMessagingTarget,
				currentChatType,
				currentMessagingTarget,
				currentMessageId: context.ReplyToId ?? context.CurrentMessageId,
				replyToMode: resolveSignalReplyToMode({
					cfg,
					accountId,
					chatType: currentChatType
				}),
				hasRepliedRef
			};
		}
	},
	outbound: {
		base: {
			deliveryMode: "direct",
			resolveTarget: ({ cfg, to, accountId }) => {
				const raw = to?.trim();
				if (!raw) return {
					ok: false,
					error: /* @__PURE__ */ new Error("Signal target is required")
				};
				let target;
				try {
					target = resolveSignalTarget({
						cfg: cfg ?? {},
						accountId,
						input: raw
					});
				} catch (error) {
					return {
						ok: false,
						error: error instanceof Error ? error : new Error(String(error))
					};
				}
				if (!target) return {
					ok: false,
					error: /* @__PURE__ */ new Error(`Unknown Signal alias or target "${raw}". Configure channels.signal.aliases.${raw.replace(/^signal:/i, "")} or use E.164, uuid:<id>, username:<name>, or group:<id>.`)
				};
				return {
					ok: true,
					to: target.to
				};
			},
			chunker: chunkText,
			chunkerMode: "text",
			textChunkLimit: 4e3,
			sanitizeText: ({ text }) => sanitizeAssistantVisibleText(text),
			shouldSuppressLocalPayloadPrompt: ({ cfg, accountId, payload, hint }) => shouldSuppressLocalSignalExecApprovalPrompt({
				cfg,
				accountId,
				payload,
				hint
			}),
			afterDeliverPayload: async (params) => {
				const account = resolveSignalAccount({
					cfg: params.cfg,
					accountId: params.target.accountId ?? void 0
				});
				const targetAuthor = normalizeOptionalString(account.config.account);
				const targetAuthorUuid = normalizeOptionalString(account.config.accountUuid);
				if (!targetAuthor && !targetAuthorUuid) return;
				const { registerSignalApprovalReactionTargetForDeliveredPayload } = await loadSignalApprovalReactionsModule();
				await registerSignalApprovalReactionTargetForDeliveredPayload({
					cfg: params.cfg,
					target: {
						...params.target,
						accountId: account.accountId
					},
					payload: params.payload,
					results: params.results,
					targetAuthor,
					targetAuthorUuid
				});
			},
			renderPresentation: async (params) => {
				const account = resolveSignalAccount({
					cfg: params.ctx.cfg,
					accountId: params.ctx.accountId ?? void 0
				});
				const targetAuthor = normalizeOptionalString(account.config.account);
				const targetAuthorUuid = normalizeOptionalString(account.config.accountUuid);
				if (!targetAuthor && !targetAuthorUuid) return null;
				const { addSignalApprovalReactionHintToStructuredPayload } = await loadSignalApprovalReactionsModule();
				const payload = materializeSignalPresentationFallback(params.payload, params.presentation);
				return addSignalApprovalReactionHintToStructuredPayload({
					cfg: params.ctx.cfg,
					accountId: params.ctx.accountId ?? void 0,
					to: params.ctx.to,
					payload,
					targetAuthor,
					targetAuthorUuid
				});
			},
			sendFormattedText: async (ctx) => {
				const send = await createSignalOutboundSender(ctx);
				const limit = resolveTextChunkLimit(ctx.cfg, "signal", ctx.accountId ?? void 0, { fallbackLimit: 4e3 });
				const to = resolveSignalSendTarget(ctx);
				const tableMode = resolveMarkdownTableMode({
					cfg: ctx.cfg,
					channel: "signal",
					accountId: ctx.accountId ?? void 0
				});
				let chunks = markdownToSignalTextChunks(ctx.text, limit ?? Number.POSITIVE_INFINITY, {
					tableMode,
					chunkMode: ctx.formatting?.chunkMode ?? resolveChunkMode(ctx.cfg, "signal", ctx.accountId)
				}).filter((chunk) => chunk.text.trim());
				if (chunks.length === 0 && ctx.text) chunks = [{
					text: ctx.text,
					styles: []
				}];
				const effectiveReplyToMode = ctx.replyToMode ?? resolveSignalReplyToMode({
					cfg: ctx.cfg,
					accountId: ctx.accountId,
					chatType: inferSignalTargetChatType(to)
				});
				const nextReplyToId = createReplyToFanout({
					replyToId: ctx.replyToId,
					replyToIdSource: ctx.replyToIdSource,
					replyToMode: effectiveReplyToMode
				});
				const results = [];
				for (const chunk of chunks) {
					ctx.abortSignal?.throwIfAborted();
					const result = await send(to, chunk.text, {
						replyToId: nextReplyToId(),
						textMode: "plain",
						textStyles: chunk.styles
					});
					const deliveryResult = attachChannelToResult("signal", attachSignalVisibleText(result, chunk.text));
					results.push(deliveryResult);
					await ctx.onDeliveryResult?.(deliveryResult);
				}
				return results;
			},
			sendFormattedMedia: async (ctx) => {
				ctx.abortSignal?.throwIfAborted();
				const send = await createSignalOutboundSender(ctx);
				const to = resolveSignalSendTarget(ctx);
				const tableMode = resolveMarkdownTableMode({
					cfg: ctx.cfg,
					channel: "signal",
					accountId: ctx.accountId ?? void 0
				});
				const formatted = markdownToSignalTextChunks(ctx.text, Number.POSITIVE_INFINITY, { tableMode })[0] ?? {
					text: ctx.text,
					styles: []
				};
				const result = await send(to, formatted.text, {
					replyToId: ctx.replyToId,
					mediaUrl: ctx.mediaUrl,
					...ctx.mediaAccess ? { mediaAccess: ctx.mediaAccess } : {},
					mediaLocalRoots: ctx.mediaLocalRoots,
					...ctx.mediaReadFile ? { mediaReadFile: ctx.mediaReadFile } : {},
					textMode: "plain",
					textStyles: formatted.styles
				});
				return attachChannelToResult("signal", attachSignalVisibleText(result, formatted.text));
			}
		},
		attachedResults: {
			channel: "signal",
			sendText: sendSignalOutbound,
			sendMedia: sendSignalOutbound
		}
	}
});
export { markdownToSignalText as A, resolveSignalRpcContext as C, resolveSignalReactionLevel as D, streamSignalEvents as E, isSignalNativeApprovalHandlerConfigured as M, formatSignalMediaText as O, sendReactionSignal as S, signalRpcRequest as T, resolveSignalReplyContextWithPersistence as _, formatSignalDaemonDroppedEnvNotice as a, signalMessageActions as b, normalizeSignalAccountInput as c, signalNumberTextInput as d, signalSetupContract as f, registerSignalReplyContext as g, writeSignalAccountTransport as h, buildSignalDaemonEnv as i, markdownToSignalTextChunks as j, formatSignalUnavailableMediaText as k, signalCompletionNote as l, probeSignalTransport as m, createSignalPluginBase as n, listSignalDaemonDroppedEnvHints as o, prepareSignalManagedNativeTransport as p, signalSetupWizard as r, createSignalCliPathTextInput as s, signalPlugin as t, signalDmPolicy as u, materializeSignalPresentationFallback as v, signalCheck as w, removeReactionSignal as x, resolveSignalOutboundTarget as y };
