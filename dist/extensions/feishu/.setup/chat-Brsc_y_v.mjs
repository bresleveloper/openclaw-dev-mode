import { c as normalizeFeishuExternalKey, d as listEnabledFeishuAccounts, f as listFeishuAccountIds, g as resolveFeishuRuntimeAccount, h as resolveFeishuAccount, m as resolveDefaultFeishuAccountId } from "./doctor-contract-B_9Go2U1.mjs";
import { c as captureFeishuSendAuthority, l as runBeforeFeishuMessageDispatch, r as createFeishuClient, u as withFeishuMessageDispatch } from "./client-DTgruQ1n.mjs";
import { l as normalizeFeishuTarget, s as detectIdType, u as resolveReceiveIdType } from "./conversation-id-N6q3vKm-.mjs";
import { t as getFeishuRuntime } from "./runtime-6V3uDMw5.mjs";
import { t as resolveFeishuSessionConversation } from "./session-conversation-DLgXP0-H.mjs";
import { t as raceWithTimeoutAndAbort } from "./async-WkOXCAZ1.mjs";
import { normalizeAccountId, normalizeOptionalAccountId, resolveMergedAccountConfig } from "openclaw/plugin-sdk/account-resolution";
import { compileAllowlist, resolveAllowlistMatchByCandidates } from "openclaw/plugin-sdk/allow-from";
import { ToolAuthorizationError, optionalPositiveIntegerSchema } from "openclaw/plugin-sdk/channel-actions";
import { normalizeChannelDmPolicy } from "openclaw/plugin-sdk/channel-config-helpers";
import { createMessageReceiptFromOutboundResults } from "openclaw/plugin-sdk/channel-outbound";
import { resolveChannelGroupToolsPolicy, resolveChannelGroups } from "openclaw/plugin-sdk/channel-policy";
import { PlatformMessageNotDispatchedError, formatErrorMessage } from "openclaw/plugin-sdk/error-runtime";
import { agentControlText, legacyInteractiveReplyToPresentation, normalizeLegacyInteractiveReply, normalizeMessagePresentation, renderMessagePresentationChartFallbackText, renderMessagePresentationFallbackText, renderMessagePresentationTableFallbackText, renderPresentationForDelivery, resolveLegacyInteractiveTextFallback } from "openclaw/plugin-sdk/interactive-runtime";
import { parseStrictNonNegativeInteger, timestampMsToIsoString } from "openclaw/plugin-sdk/number-runtime";
import { isRecord, normalizeLowercaseStringOrEmpty, normalizeOptionalLowercaseString, normalizeOptionalString, normalizeStringEntries, normalizeTrimmedStringList, readStringValue } from "openclaw/plugin-sdk/string-coerce-runtime";
import { convertMarkdownTables, markdownToIRWithMeta } from "openclaw/plugin-sdk/text-chunking";
import { jsonResult } from "openclaw/plugin-sdk/tool-results";
import { resolveAllowlistProviderRuntimeGroupPolicy, resolveDefaultGroupPolicy } from "openclaw/plugin-sdk/runtime-group-policy";
import { defineStableChannelIngressIdentity } from "openclaw/plugin-sdk/channel-ingress-runtime";
import { evaluateSupplementalContextVisibility } from "openclaw/plugin-sdk/context-visibility-runtime";
import path from "node:path";
import { fromMarkdown } from "mdast-util-from-markdown";
import { gfmTableFromMarkdown } from "mdast-util-gfm-table";
import { gfmTable } from "micromark-extension-gfm-table";
import { chunkMarkdownTextWithMode } from "openclaw/plugin-sdk/reply-chunking";
import { readPositiveIntegerParam } from "openclaw/plugin-sdk/param-readers";
import { createAcceptedChannelDeliveryResult, createChannelCommandSource, createChannelPartialDeliveryError, joinChannelCommandSources, projectChannelCommandText, replaceChannelCommandSource, trimChannelCommandSource } from "openclaw/plugin-sdk/channel-inbound";
import { resolveMarkdownTableMode } from "openclaw/plugin-sdk/markdown-table-runtime";
import { wrapExternalContent, writeExternalFileWithinRoot } from "openclaw/plugin-sdk/security-runtime";
import { isTransientNetworkError, retryAsync } from "openclaw/plugin-sdk/retry-runtime";
import { Type } from "typebox";
import { isBlockedHostnameOrIp, resolvePinnedHostnameWithPolicy } from "openclaw/plugin-sdk/ssrf-runtime";
import { containsAsciiControlCharacter } from "openclaw/plugin-sdk/string-normalization-runtime";
import { detectMime, mediaKindFromMime } from "openclaw/plugin-sdk/media-mime";
import { MEDIA_FFMPEG_MAX_AUDIO_DURATION_SECS, buildOutboundMediaLoadOptions, runFfmpeg, runFfprobe, transcodeAudioBufferToOpus } from "openclaw/plugin-sdk/media-runtime";
import { resolvePreferredOpenClawTmpDir, withTempWorkspace } from "openclaw/plugin-sdk/temp-path";
import { logVerbose } from "openclaw/plugin-sdk/runtime-env";
import { raceWithTimeout } from "openclaw/plugin-sdk/time-runtime";
import { saveMediaStream } from "openclaw/plugin-sdk/media-store";
import { pruneMapToMaxSize } from "openclaw/plugin-sdk/collection-runtime";
import { escapeHtml, escapeRegExp, truncateUtf16Safe } from "openclaw/plugin-sdk/text-utility-runtime";
import { normalizeCommandBody } from "openclaw/plugin-sdk/command-surface";
import { randomUUID } from "node:crypto";
// extensions/feishu/src/comment-target.ts
const FEISHU_COMMENT_FILE_TYPES = [
	"doc",
	"docx",
	"file",
	"sheet",
	"slides",
	"bitable"
];
function normalizeCommentFileType(value) {
	return typeof value === "string" && FEISHU_COMMENT_FILE_TYPES.includes(value) ? value : void 0;
}
function buildFeishuCommentTarget(params) {
	return `comment:${params.fileType}:${params.fileToken}:${params.commentId}`;
}
function parseFeishuCommentTarget(raw) {
	const trimmed = raw?.trim();
	if (!trimmed?.startsWith("comment:")) return null;
	const parts = trimmed.split(":");
	if (parts.length !== 4) return null;
	const fileType = normalizeCommentFileType(parts[1]);
	const fileToken = parts[2]?.trim();
	const commentId = parts[3]?.trim();
	if (!fileType || !fileToken || !commentId) return null;
	return {
		fileType,
		fileToken,
		commentId
	};
}
// extensions/feishu/src/threading-reply.ts
function normalizeFeishuNativeMessageId(value) {
	if (value == null) return;
	const id = typeof value === "number" ? String(value) : value.trim();
	return id.startsWith("om_") ? id : void 0;
}
function resolveFeishuReplyTransport({ replyToId, threadId }) {
	return {
		replyToId: normalizeFeishuNativeMessageId(replyToId) ?? null,
		threadId: threadId ?? null
	};
}
// extensions/feishu/src/api-response.ts
function assertFeishuApiSuccess(response, errorPrefix) {
	if (response.code !== 0) throw new Error(errorPrefix === void 0 ? response.msg : `${errorPrefix}: ${response.msg || `code ${response.code}`}`);
}
// extensions/feishu/src/configured-client.ts
function createConfiguredFeishuClient(params) {
	const account = resolveFeishuRuntimeAccount(params);
	if (!account.configured) throw new Error(`Feishu account "${account.accountId}" not configured`);
	return createFeishuClient(account);
}
// extensions/feishu/src/card-interaction.ts
const FEISHU_CARD_INTERACTION_VERSION = "ocf1";
function isInteractionKind(value) {
	return value === "button" || value === "quick" || value === "meta";
}
function isMetadataValue(value) {
	return value === null || value === void 0 || typeof value === "string" || typeof value === "number" || typeof value === "boolean";
}
function createFeishuCardInteractionEnvelope(envelope) {
	return {
		oc: FEISHU_CARD_INTERACTION_VERSION,
		...envelope
	};
}
function buildFeishuCardActionTextFallback(event) {
	const actionValue = event.action.value;
	if (isRecord(actionValue)) {
		if (typeof actionValue.text === "string") return actionValue.text;
		if (typeof actionValue.command === "string") return actionValue.command;
		return JSON.stringify(actionValue);
	}
	return String(actionValue);
}
function decodeFeishuCardAction(event) {
	const actionValue = event.action.value;
	if (!isRecord(actionValue) || actionValue.oc !== "ocf1") return {
		kind: "legacy",
		text: buildFeishuCardActionTextFallback(event)
	};
	if (!isInteractionKind(actionValue.k) || typeof actionValue.a !== "string" || !actionValue.a) return {
		kind: "invalid",
		reason: "malformed"
	};
	if (actionValue.q !== void 0 && typeof actionValue.q !== "string") return {
		kind: "invalid",
		reason: "malformed"
	};
	if (actionValue.m !== void 0 && (!isRecord(actionValue.m) || !Object.values(actionValue.m).every(isMetadataValue))) return {
		kind: "invalid",
		reason: "malformed"
	};
	if (actionValue.c !== void 0) {
		if (!isRecord(actionValue.c)) return {
			kind: "invalid",
			reason: "malformed"
		};
		if (actionValue.c.u !== void 0 && typeof actionValue.c.u !== "string" || actionValue.c.h !== void 0 && typeof actionValue.c.h !== "string" || actionValue.c.s !== void 0 && typeof actionValue.c.s !== "string") return {
			kind: "invalid",
			reason: "malformed"
		};
		if (actionValue.c.e !== void 0 && !Number.isFinite(actionValue.c.e)) return {
			kind: "invalid",
			reason: "malformed"
		};
		if (actionValue.c.t !== void 0 && actionValue.c.t !== "p2p" && actionValue.c.t !== "group") return {
			kind: "invalid",
			reason: "malformed"
		};
		if (typeof actionValue.c.e === "number" && actionValue.c.e < Date.now()) return {
			kind: "invalid",
			reason: "stale"
		};
		const expectedUser = actionValue.c.u?.trim();
		if (expectedUser && expectedUser !== (event.operator.open_id ?? "").trim()) return {
			kind: "invalid",
			reason: "wrong_user"
		};
		const expectedChat = actionValue.c.h?.trim();
		if (expectedChat && expectedChat !== (event.context.chat_id ?? "").trim()) return {
			kind: "invalid",
			reason: "wrong_conversation"
		};
	}
	return {
		kind: "structured",
		envelope: actionValue
	};
}
// extensions/feishu/src/chat-type.ts
function normalizeFeishuChatType(value) {
	if (value === "group" || value === "topic_group") return "group";
	if (value === "p2p") return "p2p";
}
function normalizeFeishuChatMode(value) {
	return value === "topic" ? "group" : normalizeFeishuChatType(value);
}
function resolveFeishuChatType(chat) {
	return normalizeFeishuChatMode(chat.chat_mode) ?? normalizeFeishuChatType(chat.chat_type);
}
// extensions/feishu/src/policy.ts
const FEISHU_PROVIDER_PREFIX_RE = /^(feishu|lark):/i;
const FEISHU_TYPED_PREFIX_RE = /^(chat|group|channel|user|dm|open_id):/i;
const feishuIngressIdentity = defineStableChannelIngressIdentity({
	key: "feishu-id",
	authentication: "verified",
	normalize: normalizeFeishuAllowEntry,
	sensitivity: "pii",
	aliases: [{
		key: "feishu-alt-id",
		kind: "plugin:feishu-id",
		normalizeEntry: normalizeFeishuAllowEntry,
		normalizeSubject: normalizeFeishuAllowEntry,
		sensitivity: "pii"
	}],
	isWildcardEntry: (entry) => normalizeFeishuAllowEntry(entry) === "*",
	resolveEntryId: ({ entryIndex }) => `feishu-entry-${entryIndex + 1}`
});
function normalizeFeishuAllowEntry(raw) {
	const trimmed = raw.trim();
	if (!trimmed) return "";
	if (trimmed === "*") return "*";
	let withoutProviderPrefix = trimmed;
	while (FEISHU_PROVIDER_PREFIX_RE.test(withoutProviderPrefix)) withoutProviderPrefix = withoutProviderPrefix.replace(FEISHU_PROVIDER_PREFIX_RE, "").trim();
	if (withoutProviderPrefix === "*") return "*";
	const lowered = normalizeOptionalLowercaseString(withoutProviderPrefix) ?? "";
	if (!lowered) return "";
	const prefixed = lowered.match(FEISHU_TYPED_PREFIX_RE);
	if (prefixed?.[1]) {
		const kind = [
			"chat",
			"group",
			"channel"
		].includes(prefixed[1]) ? "chat" : "user";
		const value = withoutProviderPrefix.slice(prefixed[0].length).trim();
		return value === "*" ? "*" : value ? `${kind}:${value}` : "";
	}
	const detectedType = detectIdType(withoutProviderPrefix);
	if (detectedType === "chat_id") return `chat:${withoutProviderPrefix}`;
	if (detectedType === "open_id" || detectedType === "user_id") return `user:${withoutProviderPrefix}`;
	return "";
}
function normalizeFeishuGroupPolicy(policy) {
	return policy === "allowall" ? "open" : policy;
}
function createFeishuIngressSubject(params) {
	const ids = [params.primaryId, ...params.alternateIds ?? []].map((value) => value?.trim()).filter((value) => Boolean(value));
	return {
		stableId: ids[0],
		...!params.primaryId?.trim() && { authentication: {
			"feishu-id": "asserted",
			"feishu-alt-id": "asserted"
		} },
		aliases: { "feishu-alt-id": ids[1] }
	};
}
function createFeishuIngressResolver(params) {
	return getFeishuRuntime().channel.inbound.ingress.createResolver({
		channelId: "feishu",
		accountId: normalizeAccountId(params.accountId) ?? "default",
		identity: feishuIngressIdentity,
		cfg: params.cfg,
		...params.readAllowFromStore ? { readStoreAllowFrom: params.readAllowFromStore } : {}
	});
}
async function resolveFeishuDmIngressAccess(params) {
	return await createFeishuIngressResolver(params).message({
		subject: createFeishuIngressSubject({
			primaryId: params.senderOpenId,
			alternateIds: [params.senderUserId]
		}),
		conversation: {
			kind: "direct",
			id: params.conversationId
		},
		...params.contextBinding ? { contextBinding: params.contextBinding } : {},
		event: { mayPair: params.mayPair },
		dmPolicy: normalizeChannelDmPolicy(params.dmPolicy ?? void 0) ?? "pairing",
		groupPolicy: "disabled",
		allowFrom: params.allowFrom ?? [],
		...params.command ? { command: params.command } : {}
	});
}
async function resolveFeishuGroupConversationIngressAccess(params) {
	const groupPolicy = normalizeFeishuGroupPolicy(params.groupPolicy);
	const groupAllowFrom = groupPolicy === "allowlist" && params.groupExplicitlyConfigured ? [...params.groupAllowFrom ?? [], params.chatId] : params.groupAllowFrom ?? [];
	return await createFeishuIngressResolver(params).message({
		subject: createFeishuIngressSubject({ primaryId: params.chatId }),
		conversation: {
			kind: "group",
			id: params.chatId
		},
		dmPolicy: "disabled",
		groupPolicy,
		groupAllowFrom
	});
}
async function resolveFeishuGroupSenderActivationIngressAccess(params) {
	const groupAllowFrom = params.allowFrom ?? [];
	return await createFeishuIngressResolver(params).message({
		subject: createFeishuIngressSubject({
			primaryId: params.senderOpenId,
			alternateIds: [params.senderUserId]
		}),
		conversation: {
			kind: "group",
			id: params.chatId,
			parentId: params.parentId,
			threadId: params.threadId
		},
		...params.contextBinding ? { contextBinding: params.contextBinding } : {},
		dmPolicy: "disabled",
		groupPolicy: groupAllowFrom.length > 0 ? "allowlist" : "open",
		groupAllowFrom,
		mentionFacts: {
			canDetectMention: true,
			wasMentioned: params.mentionedBot
		},
		policy: { activation: {
			requireMention: params.requireMention,
			allowTextCommands: false
		} },
		...params.command ? { command: params.command } : {}
	});
}
function resolveFeishuExplicitGroupConfigKey(params) {
	const groups = params.cfg?.groups ?? {};
	const groupId = params.groupId?.trim();
	if (!groupId || groupId === "*") return;
	if (Object.hasOwn(groups, groupId)) return groupId;
	const lowered = normalizeOptionalLowercaseString(groupId) ?? "";
	return Object.keys(groups).find((key) => key !== "*" && normalizeOptionalLowercaseString(key) === lowered);
}
function resolveFeishuGroupConfig(params) {
	if (!params.groupId?.trim()) return;
	const groups = params.cfg?.groups ?? {};
	const key = resolveFeishuExplicitGroupConfigKey(params);
	return key ? groups[key] : groups["*"];
}
function hasExplicitFeishuGroupConfig(params) {
	return resolveFeishuExplicitGroupConfigKey(params) !== void 0;
}
function hasFeishuGroupToolLists(tools) {
	return Array.isArray(tools?.allow) || Array.isArray(tools?.deny);
}
function resolveFeishuGroupToolPolicy(params) {
	const groupId = params.groupId?.trim();
	if (!groupId) return;
	const rootCfg = params.cfg.channels?.feishu;
	const accountId = resolveFeishuAccount(params).accountId;
	const groups = resolveChannelGroups(params.cfg, "feishu", accountId);
	const accountOverride = groups !== rootCfg?.groups;
	const conversation = resolveFeishuSessionConversation({
		kind: "group",
		rawId: groupId
	});
	const groupIds = [.../* @__PURE__ */ new Set([
		groupId,
		conversation?.id ?? groupId,
		...conversation?.parentConversationCandidates ?? []
	])];
	const accountCfg = { groups };
	const explicitGroupId = accountOverride ? groupIds.find((id) => resolveFeishuExplicitGroupConfigKey({
		cfg: accountCfg,
		groupId: id
	})) : void 0;
	if (accountOverride) {
		const tools = resolveFeishuGroupConfig({
			cfg: accountCfg,
			groupId: explicitGroupId ?? groupId
		})?.tools;
		if (hasFeishuGroupToolLists(tools)) return tools;
	}
	for (const candidate of groupIds) {
		const tools = resolveFeishuGroupConfig({
			cfg: rootCfg,
			groupId: candidate
		})?.tools;
		if (hasFeishuGroupToolLists(tools)) return tools;
	}
	if (!accountOverride) return;
	const tools = resolveChannelGroupToolsPolicy({
		...params,
		channel: "feishu",
		accountId,
		groupId,
		groupIdCandidates: groupIds.slice(1)
	});
	if (hasFeishuGroupToolLists(tools)) return tools;
	return explicitGroupId ? { allow: [] } : void 0;
}
function resolveFeishuReplyPolicy(params) {
	const feishuCfg = params.cfg.channels?.feishu;
	const resolvedCfg = resolveMergedAccountConfig({
		channelConfig: feishuCfg,
		accounts: feishuCfg?.accounts,
		accountId: normalizeAccountId(params.accountId),
		normalizeAccountId,
		omitKeys: ["defaultAccount"]
	});
	return { requireMention: resolveFeishuGroupConfig({
		cfg: resolvedCfg,
		groupId: params.groupId
	})?.requireMention ?? resolvedCfg.requireMention ?? params.groupPolicy !== "open" };
}
async function shouldIncludeFetchedGroupContextMessage(params) {
	let senderAllowed = !params.isGroup || params.allowFrom.length === 0 || params.senderType === "app";
	const senderId = params.senderId?.trim();
	if (!senderAllowed && senderId) senderAllowed = (await resolveFeishuGroupSenderActivationIngressAccess({
		cfg: params.cfg,
		accountId: params.accountId,
		chatId: params.chatId,
		allowFrom: params.allowFrom,
		senderOpenId: senderId,
		senderUserId: senderId,
		requireMention: false,
		mentionedBot: true
	})).senderAccess.decision === "allow";
	return evaluateSupplementalContextVisibility({
		mode: params.mode,
		kind: params.kind,
		senderAllowed
	}).include;
}
// extensions/feishu/src/read-policy.ts
function isActionContext(ctx) {
	return "toolContext" in ctx;
}
function normalizeChatId(raw) {
	if (!raw) return "";
	return normalizeFeishuTarget(raw) ?? raw.trim();
}
function normalizeFeishuAllowlist(entries) {
	return (entries ?? []).map((entry) => normalizeFeishuAllowEntry(String(entry))).filter(Boolean);
}
function readContextFields(ctx) {
	if (isActionContext(ctx)) return {
		accountId: normalizeOptionalString(ctx.accountId),
		currentChannelId: normalizeOptionalString(ctx.toolContext?.currentChannelId),
		currentProvider: normalizeOptionalString(ctx.toolContext?.currentChannelProvider),
		requesterAccountId: normalizeOptionalString(ctx.requesterAccountId),
		requesterSenderId: normalizeOptionalString(ctx.requesterSenderId),
		directOperator: ctx.conversationReadOrigin === "direct-operator"
	};
	return {
		accountId: normalizeOptionalString(ctx.agentAccountId),
		currentChannelId: normalizeOptionalString(ctx.nativeChannelId),
		currentProvider: normalizeOptionalString(ctx.messageChannel ?? ctx.deliveryContext?.channel),
		requesterAccountId: normalizeOptionalString(ctx.deliveryContext?.accountId),
		requesterSenderId: normalizeOptionalString(ctx.requesterSenderId),
		directOperator: ctx.conversationReadOrigin === "direct-operator"
	};
}
function isCurrentChat(params) {
	const context = readContextFields(params.ctx);
	return context.currentProvider?.toLowerCase() === "feishu" && context.requesterAccountId === params.account.accountId && (context.accountId ?? params.account.accountId) === params.account.accountId && normalizeChatId(context.currentChannelId) === normalizeChatId(params.chatId);
}
function resolveFeishuReadGroupPolicy(cfg, account) {
	return resolveAllowlistProviderRuntimeGroupPolicy({
		providerConfigPresent: cfg.channels?.feishu !== void 0,
		groupPolicy: account.config.groupPolicy,
		defaultGroupPolicy: resolveDefaultGroupPolicy(cfg)
	}).groupPolicy;
}
function isFeishuGroupReadAllowed(cfg, account, chatId, current) {
	const policy = resolveFeishuReadGroupPolicy(cfg, account);
	if (policy === "disabled") return false;
	if (resolveFeishuGroupConfig({
		cfg: account.config,
		groupId: chatId
	})?.enabled === false) return false;
	if (current || policy === "open") return true;
	const explicitlyConfigured = hasExplicitFeishuGroupConfig({
		cfg: account.config,
		groupId: chatId
	});
	const normalizedChatId = normalizeFeishuAllowEntry(chatId);
	return explicitlyConfigured || resolveAllowlistMatchByCandidates({
		allowList: normalizeFeishuAllowlist(account.config.groupAllowFrom),
		candidates: [{
			value: normalizedChatId,
			source: "id"
		}]
	}).allowed;
}
function isFeishuGroupReadEnabled(cfg, account, chatId) {
	return isFeishuGroupReadAllowed(cfg, account, chatId, true);
}
function canEnumerateAllFeishuPeers(account) {
	return compileAllowlist(normalizeFeishuAllowlist(account.config.allowFrom)).wildcard;
}
function assertFeishuChatReadAllowed(params) {
	const authorization = resolveFeishuChatReadPreliminaryAuthorization(params);
	if (authorization.decision !== "allow") throw new ToolAuthorizationError("Feishu read target is not allowed.");
	return authorization.chatId;
}
function resolveFeishuChatReadPreliminaryAuthorization(params) {
	const chatId = normalizeChatId(params.chatId);
	const resolvedChatType = normalizeFeishuChatType(params.chatType);
	const knownGroup = resolvedChatType === "group" || params.chatType === void 0 && hasExplicitFeishuGroupConfig({
		cfg: params.account.config,
		groupId: chatId
	});
	const knownDm = resolvedChatType === "p2p";
	const current = isCurrentChat({
		account: params.account,
		chatId,
		ctx: params.ctx
	});
	const directOperator = readContextFields(params.ctx).directOperator;
	const groupAllowed = directOperator ? isFeishuGroupReadEnabled(params.cfg, params.account, chatId) : isFeishuGroupReadAllowed(params.cfg, params.account, chatId, current);
	const dmAllowed = directOperator || current || canEnumerateAllFeishuPeers(params.account);
	if (knownGroup) return {
		chatId,
		decision: groupAllowed ? "allow" : "deny"
	};
	if (knownDm) return {
		chatId,
		decision: dmAllowed ? "allow" : "deny"
	};
	if (groupAllowed === dmAllowed) return {
		chatId,
		decision: groupAllowed ? "allow" : "deny"
	};
	return {
		chatId,
		decision: "needs-metadata"
	};
}
async function readFeishuChatInfoWithAuthorization(params, readChatInfo) {
	let chat;
	try {
		chat = await readChatInfo(params.preliminary.chatId);
	} catch (error) {
		if (params.preliminary.decision === "needs-metadata") assertFeishuChatReadAllowed({
			...params,
			chatId: params.preliminary.chatId
		});
		throw error;
	}
	assertFeishuChatReadAllowed({
		...params,
		chatId: params.preliminary.chatId,
		chatType: resolveFeishuChatType(chat)
	});
	return chat;
}
function authorizeFeishuChatMemberRead(params) {
	const chatId = assertFeishuChatReadAllowed(params);
	const chatType = normalizeFeishuChatType(params.chatType);
	if (chatType === "group") return {
		kind: "group",
		chatId
	};
	if (chatType !== "p2p") throw new ToolAuthorizationError("Feishu chat member reads require a known chat type.");
	if (!isCurrentChat({
		account: params.account,
		chatId,
		ctx: params.ctx
	})) throw new ToolAuthorizationError("Feishu direct-chat member reads require the current conversation.");
	const requesterSenderId = normalizeChatId(readContextFields(params.ctx).requesterSenderId);
	if (!requesterSenderId) throw new ToolAuthorizationError("Feishu direct-chat member identity is unavailable.");
	const requesterSenderIdType = detectIdType(requesterSenderId);
	if (requesterSenderIdType !== "open_id" && requesterSenderIdType !== "user_id") throw new ToolAuthorizationError("Feishu direct-chat member identity type is unavailable.");
	if (params.memberIdType && params.memberIdType !== requesterSenderIdType) throw new ToolAuthorizationError("Feishu direct-chat member identifier type must match the current sender.");
	if (params.memberId && normalizeChatId(params.memberId) !== requesterSenderId) throw new ToolAuthorizationError("Feishu direct-chat member reads are limited to the current sender.");
	return {
		kind: "direct",
		chatId,
		memberId: requesterSenderId,
		memberIdType: requesterSenderIdType
	};
}
function canEnumerateAllFeishuGroups(cfg, account) {
	const policy = resolveFeishuReadGroupPolicy(cfg, account);
	return policy === "open" || policy === "allowlist" && compileAllowlist(normalizeFeishuAllowlist(account.config.groupAllowFrom)).wildcard;
}
// extensions/feishu/src/markdown.ts
const FEISHU_POST_MAX_BYTES = 30720;
function shouldUseFeishuCard(text) {
	return /```[\s\S]*?```/.test(text) || /\|.+\|[\r\n]+\|[-:| ]+\|/.test(text);
}
function parseFeishuMarkdown(text) {
	return fromMarkdown(text, {
		extensions: [gfmTable()],
		mdastExtensions: [gfmTableFromMarkdown()]
	});
}
function visitFeishuMarkdown(root, visitor) {
	const pending = [root];
	while (pending.length > 0) {
		const node = pending.pop();
		if (!node) continue;
		visitor(node);
		for (let index = (node.children?.length ?? 0) - 1; index >= 0; index -= 1) {
			const child = node.children?.[index];
			if (child) pending.push(child);
		}
	}
}
function buildFeishuPostMentionElements(mentions) {
	if (!mentions?.length) return [];
	const elements = [];
	for (const mention of mentions) {
		const userId = mention.openId.trim();
		if (!userId) continue;
		const userName = mention.name.trim();
		elements.push({
			tag: "at",
			user_id: userId,
			...userName ? { user_name: userName } : {}
		});
	}
	return elements;
}
function buildFeishuPostMessageContent(params) {
	const content = [...buildFeishuPostMentionElements(params.mentions), {
		tag: "md",
		text: params.messageText
	}];
	return JSON.stringify({ zh_cn: { content: [content] } });
}
function assertFeishuPostWithinEnvelope(content, label) {
	if (Buffer.byteLength(content, "utf8") > FEISHU_POST_MAX_BYTES) throw new Error(`${label} exceeds the 30 KB rich-post API limit`);
}
function collectSoftBreakOffsets(text) {
	const root = parseFeishuMarkdown(text);
	const offsets = [];
	visitFeishuMarkdown(root, (node) => {
		if (node.type !== "text") return;
		const start = node.position?.start.offset;
		const end = node.position?.end.offset;
		if (start === void 0 || end === void 0) return;
		for (let offset = start; offset < end; offset += 1) {
			const char = text[offset];
			if (char === "\n") {
				if (text[offset - 1] !== "\r") offsets.push(offset);
				continue;
			}
			if (char === "\r") {
				offsets.push(offset);
				if (text[offset + 1] === "\n") offset += 1;
			}
		}
	});
	return offsets.toSorted((left, right) => left - right);
}
function materializeFeishuPostMarkdownSoftBreaks(text) {
	if (!text.includes("\n") && !text.includes("\r")) return text;
	const softBreakOffsets = collectSoftBreakOffsets(text);
	if (softBreakOffsets.length === 0) return text;
	const parts = [];
	let cursor = 0;
	for (const offset of softBreakOffsets) {
		const lineEnding = text[offset] === "\r" ? text[offset + 1] === "\n" ? "\r\n" : "\r" : "\n";
		parts.push(text.slice(cursor, offset), "  ", lineEnding);
		cursor = offset + lineEnding.length;
	}
	parts.push(text.slice(cursor));
	return parts.join("");
}
function chunkFeishuMarkdown(text, limit) {
	return chunkMarkdownTextWithMode(text, limit, "length");
}
function postContentBytes(messageText, mentions) {
	return Buffer.byteLength(buildFeishuPostMessageContent({
		messageText,
		mentions
	}), "utf8");
}
function chunkFeishuPostMarkdown(params) {
	return chunkFeishuMarkdownByEnvelope({
		...params,
		contentBytes: (text, isFirst) => postContentBytes(text, [...params.chunkMentions ?? [], ...isFirst ? params.firstChunkMentions ?? [] : []])
	});
}
function chunkFeishuMarkdownByEnvelope(params) {
	const { text } = params;
	if (!text) return [];
	const requestedLimit = Number.isFinite(params.limit) && params.limit > 0 ? Math.floor(params.limit) : text.length;
	const initialChunks = params.initialChunks ?? chunkMarkdownTextWithMode(text, requestedLimit, params.mode ?? "length");
	const output = [];
	for (const initialChunk of initialChunks) {
		if (params.contentBytes(initialChunk, output.length === 0) <= FEISHU_POST_MAX_BYTES) {
			output.push(initialChunk);
			continue;
		}
		let adaptiveLimit = Math.max(1, Math.min(requestedLimit, initialChunk.length));
		while (true) {
			const chunks = chunkMarkdownTextWithMode(initialChunk, adaptiveLimit, params.mode ?? "length");
			let largestContentBytes = 0;
			let oversizedChunk;
			for (const [index, chunk] of chunks.entries()) {
				const contentBytes = params.contentBytes(chunk, output.length === 0 && index === 0);
				largestContentBytes = Math.max(largestContentBytes, contentBytes);
				if (contentBytes > FEISHU_POST_MAX_BYTES && oversizedChunk === void 0) oversizedChunk = chunk;
			}
			if (oversizedChunk === void 0) {
				output.push(...chunks);
				break;
			}
			if (adaptiveLimit === 1) throw new Error("Feishu Markdown chunk exceeds the 30 KB API limit");
			adaptiveLimit = Math.max(1, Math.min(adaptiveLimit - 1, Math.floor(adaptiveLimit * FEISHU_POST_MAX_BYTES / largestContentBytes) - 1));
		}
	}
	return output;
}
// extensions/feishu/src/native-card.ts
const FEISHU_CARD_TEMPLATES = /* @__PURE__ */ new Set([
	"blue",
	"green",
	"red",
	"orange",
	"purple",
	"indigo",
	"wathet",
	"turquoise",
	"yellow",
	"grey",
	"carmine",
	"violet",
	"lime"
]);
function resolveFeishuCardTemplate(template) {
	const normalized = normalizeOptionalLowercaseString(template);
	if (!normalized || !FEISHU_CARD_TEMPLATES.has(normalized)) return;
	return normalized;
}
function escapeFeishuCardMarkdownText(text) {
	return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
function escapeFeishuCardPlainText(text) {
	return escapeFeishuCardMarkdownText(text).replace(/([\\`*_{}[\]()#+\-!|>~])/g, "\\$1");
}
function resolveSafeFeishuButtonUrl(url) {
	const trimmed = typeof url === "string" ? url.trim() : "";
	const parsed = URL.parse(trimmed);
	return parsed?.protocol === "https:" || parsed?.protocol === "http:" ? trimmed : void 0;
}
function sanitizeNativeFeishuButtonBehavior(behavior) {
	if (!isRecord(behavior)) return;
	if (behavior.type === "open_url") {
		const safeUrl = resolveSafeFeishuButtonUrl(behavior.default_url) ?? resolveSafeFeishuButtonUrl(behavior.url);
		return safeUrl ? {
			type: "open_url",
			default_url: safeUrl
		} : void 0;
	}
	if (behavior.type === "callback" && isRecord(behavior.value) && behavior.value.oc === "ocf1") return {
		type: "callback",
		value: behavior.value
	};
}
function resolveFeishuButtonType(style) {
	return style === "primary" || style === "success" ? "primary" : style === "danger" ? "danger" : "default";
}
function sanitizeNativeFeishuCardButton(button) {
	if (!isRecord(button)) return;
	const text = isRecord(button.text) && typeof button.text.content === "string" ? button.text.content : void 0;
	if (!text?.trim()) return;
	const behaviors = Array.isArray(button.behaviors) ? button.behaviors.map(sanitizeNativeFeishuButtonBehavior).filter((behavior) => Boolean(behavior)) : [];
	const rootSafeUrl = resolveSafeFeishuButtonUrl(button.url);
	if (rootSafeUrl) behaviors.push({
		type: "open_url",
		default_url: rootSafeUrl
	});
	if (isRecord(button.value) && button.value.oc === "ocf1") behaviors.push({
		type: "callback",
		value: button.value
	});
	if (behaviors.length === 0) return;
	return {
		tag: "button",
		text: {
			tag: "plain_text",
			content: text
		},
		type: resolveFeishuButtonType(button.type),
		behaviors
	};
}
function sanitizeNativeFeishuCardElements(element) {
	if (!isRecord(element) || typeof element.tag !== "string") return [];
	if (element.tag === "hr") return [{ tag: "hr" }];
	if (element.tag === "markdown" && typeof element.content === "string") return [{
		tag: "markdown",
		content: escapeFeishuCardMarkdownText(element.content)
	}];
	if (element.tag === "div" && isRecord(element.text)) {
		const text = element.text;
		if ((text.tag === "lark_md" || text.tag === "plain_text") && typeof text.content === "string") return [{
			tag: "markdown",
			content: (text.tag === "plain_text" ? escapeFeishuCardPlainText : escapeFeishuCardMarkdownText)(text.content)
		}];
		return [];
	}
	if (element.tag === "button") {
		const button = sanitizeNativeFeishuCardButton(element);
		return button ? [button] : [];
	}
	if (element.tag === "action" && Array.isArray(element.actions)) return element.actions.map(sanitizeNativeFeishuCardButton).filter((action) => Boolean(action));
	return [];
}
function sanitizeNativeFeishuCard(card) {
	const normalizedCard = card.type === "interactive" && isRecord(card.card) ? card.card : card;
	const body = isRecord(normalizedCard.body) ? normalizedCard.body : void 0;
	const elements = (Array.isArray(body?.elements) ? body.elements : Array.isArray(normalizedCard.elements) ? normalizedCard.elements : []).flatMap(sanitizeNativeFeishuCardElements);
	if (elements.length === 0) return;
	const header = isRecord(normalizedCard.header) ? normalizedCard.header : void 0;
	const title = isRecord(header?.title) && typeof header.title.content === "string" ? header.title.content : void 0;
	return {
		schema: "2.0",
		config: { width_mode: "fill" },
		...title?.trim() ? { header: {
			title: {
				tag: "plain_text",
				content: title
			},
			template: resolveFeishuCardTemplate(typeof header?.template === "string" ? header.template : void 0) ?? "blue"
		} } : {},
		body: { elements }
	};
}
function readNativeFeishuCardJson(text, options) {
	let trimmed = text?.trim();
	const responsePrefix = options?.responsePrefix;
	if (trimmed && responsePrefix && trimmed.startsWith(responsePrefix)) {
		const suffix = trimmed.slice(responsePrefix.length);
		if (/^\s+\{/.test(suffix)) trimmed = suffix.trimStart();
	}
	if (!trimmed?.startsWith("{") || !trimmed.endsWith("}")) return;
	try {
		const parsed = JSON.parse(trimmed);
		return isRecord(parsed) ? sanitizeNativeFeishuCard(parsed) : void 0;
	} catch {
		return;
	}
}
// extensions/feishu/src/comment-shared.ts
var FeishuReplyCommentError = class extends Error {
	constructor(params) {
		super(params.message);
		this.name = "FeishuReplyCommentError";
		this.feishuCode = params.feishuCode;
		this.feishuLogId = params.feishuLogId;
	}
};
function encodeQuery(params) {
	const query = new URLSearchParams();
	for (const [key, value] of Object.entries(params)) {
		const trimmed = value?.trim();
		if (trimmed) query.set(key, trimmed);
	}
	const queryString = query.toString();
	return queryString ? `?${queryString}` : "";
}
function extractFeishuApiErrorMeta(error) {
	if (!isRecord(error)) return { message: typeof error === "string" ? error : JSON.stringify(error) };
	const response = isRecord(error.response) ? error.response : void 0;
	const responseData = isRecord(response?.data) ? response?.data : void 0;
	const nestedError = isRecord(responseData?.error) ? responseData.error : void 0;
	return {
		message: typeof error.message === "string" ? error.message : JSON.stringify(error),
		code: readStringValue(error.code),
		config: isRecord(error.config) ? error.config : void 0,
		httpStatus: typeof response?.status === "number" ? response.status : void 0,
		feishuCode: typeof responseData?.code === "number" ? responseData.code : readStringValue(responseData?.code),
		feishuMsg: readStringValue(responseData?.msg),
		feishuLogId: readStringValue(responseData?.log_id),
		nestedErrorLogId: readStringValue(nestedError?.log_id),
		troubleshooter: readStringValue(responseData?.troubleshooter) || readStringValue(nestedError?.troubleshooter)
	};
}
function formatFeishuApiError(error, options = {}) {
	if (!isRecord(error)) return typeof error === "string" ? error : JSON.stringify(error);
	const meta = extractFeishuApiErrorMeta(error);
	return JSON.stringify({
		message: meta.message,
		code: meta.code,
		method: readStringValue(meta.config?.method),
		url: readStringValue(meta.config?.url),
		...options.includeConfigParams ? { params: meta.config?.params } : {},
		http_status: meta.httpStatus,
		feishu_code: meta.feishuCode,
		feishu_msg: meta.feishuMsg,
		feishu_log_id: meta.feishuLogId || (options.includeNestedErrorLogId ? meta.nestedErrorLogId : void 0),
		feishu_troubleshooter: meta.troubleshooter
	});
}
const FEISHU_SEND_RATE_LIMIT_CODES = /* @__PURE__ */ new Set([230020, 11232]);
function isRetryableFeishuResponse(response, retryTransient = false) {
	return isRecord(response) && typeof response.code === "number" && (FEISHU_SEND_RATE_LIMIT_CODES.has(response.code) || retryTransient && response.code === 230049);
}
async function requestFeishuApi(request, errorPrefix, options = {}) {
	const assertSendAuthority = captureFeishuSendAuthority();
	try {
		return await retryAsync(async () => {
			assertSendAuthority?.();
			const result = await request();
			if (isRetryableFeishuResponse(result, options.retryTransient)) throw Object.assign(/* @__PURE__ */ new Error("Request fulfilled with a retryable Feishu error"), { response: {
				status: 200,
				data: result
			} });
			return result;
		}, {
			attempts: 3,
			minDelayMs: 500,
			shouldRetry: (error) => {
				if (!isRecord(error) || error.retryable === false) return false;
				const response = isRecord(error.response) ? error.response : void 0;
				const status = response?.status;
				return status === 429 || isRetryableFeishuResponse(response?.data, options.retryTransient) || options.retryTransient === true && (isTransientNetworkError(error) || error.code === "ERR_NETWORK" || typeof status === "number" && (status === 408 || status === 425 || status >= 500 && status <= 599));
			}
		});
	} catch (error) {
		const details = formatFeishuApiError(error, options);
		throw new Error(`${errorPrefix}: ${details || "unknown error"}`, { cause: error });
	}
}
function readDocsLinkUrl(element) {
	const docsLink = isRecord(element.docs_link) ? element.docs_link : void 0;
	return normalizeOptionalString(docsLink?.url) || normalizeOptionalString(docsLink?.link) || normalizeOptionalString(element.url) || normalizeOptionalString(element.link);
}
function readMentionUserId(element) {
	const mention = isRecord(element.mention) ? element.mention : void 0;
	const person = isRecord(element.person) ? element.person : void 0;
	return normalizeOptionalString(person?.user_id) || normalizeOptionalString(mention?.user_id) || normalizeOptionalString(mention?.open_id) || normalizeOptionalString(element.mention_user) || normalizeOptionalString(element.user_id);
}
function readMentionDisplayText(element, userId) {
	const mention = isRecord(element.mention) ? element.mention : void 0;
	const mentionName = normalizeOptionalString(mention?.name) || normalizeOptionalString(mention?.display_name) || normalizeOptionalString(element.name);
	return mentionName ? `@${mentionName}` : `@${userId}`;
}
function readElementTextPreservingWhitespace(element) {
	return (isRecord(element.text_run) ? readStringValue(element.text_run.content) || readStringValue(element.text_run.text) : void 0) || readStringValue(element.text) || readStringValue(element.content) || readStringValue(element.name) || void 0;
}
const FEISHU_LINK_TOKEN_MIN_LENGTH = 22;
const FEISHU_LINK_TOKEN_MAX_LENGTH = 28;
const COMMENT_LINK_KIND_ALIASES = /* @__PURE__ */ new Map([
	["doc", "doc"],
	["docs", "doc"],
	["docx", "docx"],
	["sheet", "sheet"],
	["sheets", "sheet"],
	["slide", "slides"],
	["slides", "slides"],
	["file", "file"],
	["files", "file"],
	["wiki", "wiki"],
	["mindnote", "mindnote"],
	["mindnotes", "mindnote"],
	["bitable", "bitable"],
	["base", "base"]
]);
function isReasonableFeishuLinkToken(token) {
	return typeof token === "string" && token.length >= FEISHU_LINK_TOKEN_MIN_LENGTH && token.length <= FEISHU_LINK_TOKEN_MAX_LENGTH;
}
function parseCommentLinkedDocumentPath(pathname) {
	const segments = normalizeStringEntries(pathname.split("/"));
	const offset = segments[0]?.toLowerCase() === "space" ? 1 : 0;
	const kind = COMMENT_LINK_KIND_ALIASES.get(segments[offset]?.toLowerCase() ?? "");
	const token = segments[offset + 1];
	if (!kind || !isReasonableFeishuLinkToken(token)) return null;
	return {
		urlKind: kind,
		token
	};
}
function resolveCommentLinkedDocumentFromUrl(params) {
	const parsed = URL.parse(params.rawUrl);
	const parsedPath = parsed && parseCommentLinkedDocumentPath(parsed.pathname);
	if (!parsedPath) return;
	const { urlKind, token } = parsedPath;
	const link = {
		rawUrl: params.rawUrl,
		urlKind
	};
	if (urlKind === "wiki") link.wikiNodeToken = token;
	else {
		link.resolvedObjType = urlKind;
		link.resolvedObjToken = token;
	}
	if (link.resolvedObjType && link.resolvedObjToken && normalizeCommentFileType(link.resolvedObjType)) link.isCurrentDocument = params.currentDocument?.fileType === link.resolvedObjType && params.currentDocument.fileToken === link.resolvedObjToken;
	return link;
}
function parseCommentContentElements(params) {
	const elements = Array.isArray(params.elements) ? params.elements : [];
	const plainTextParts = [];
	const semanticTextParts = [];
	const mentions = [];
	const linkedDocuments = [];
	const botIds = new Set(normalizeTrimmedStringList(Array.from(params.botOpenIds ?? [])));
	const linkedDocumentKeys = /* @__PURE__ */ new Set();
	let botMentioned = false;
	for (const rawElement of elements) {
		if (!isRecord(rawElement)) continue;
		const element = rawElement;
		const type = normalizeOptionalString(element.type);
		if (type === "mention" || type === "mention_user" || type === "person") {
			const userId = readMentionUserId(element);
			if (userId) {
				const displayText = readMentionDisplayText(element, userId);
				const isBotMention = botIds.has(userId);
				mentions.push({
					userId,
					displayText,
					isBotMention
				});
				plainTextParts.push(displayText);
				if (!isBotMention) semanticTextParts.push(displayText);
				else botMentioned = true;
				continue;
			}
		}
		if (type === "docs_link" || type === "link") {
			const rawUrl = readDocsLinkUrl(element);
			if (rawUrl) {
				plainTextParts.push(rawUrl);
				semanticTextParts.push(rawUrl);
				const linkedDocument = resolveCommentLinkedDocumentFromUrl({
					rawUrl,
					currentDocument: params.currentDocument
				});
				if (linkedDocument) {
					const key = [
						linkedDocument.rawUrl,
						linkedDocument.urlKind,
						linkedDocument.resolvedObjType,
						linkedDocument.resolvedObjToken,
						linkedDocument.wikiNodeToken
					].join(":");
					if (!linkedDocumentKeys.has(key)) {
						linkedDocumentKeys.add(key);
						linkedDocuments.push(linkedDocument);
					}
				}
				continue;
			}
		}
		const text = readElementTextPreservingWhitespace(element);
		if (text) {
			plainTextParts.push(text);
			semanticTextParts.push(text);
		}
	}
	return {
		plainText: normalizeOptionalString(plainTextParts.join("")),
		semanticText: normalizeOptionalString(semanticTextParts.join("").replace(/\s+/g, " ")),
		mentions,
		linkedDocuments,
		botMentioned
	};
}
function extractReplyText(reply) {
	if (!reply || !isRecord(reply.content)) return;
	return parseCommentContentElements({ elements: Array.isArray(reply.content.elements) ? reply.content.elements : [] }).plainText;
}
// extensions/feishu/src/comment-reaction.ts
const COMMENT_TYPING_REACTION_TYPE = "Typing";
const COMMENT_REACTION_TIMEOUT_MS = 3e4;
const activeCommentTypingReactions = /* @__PURE__ */ new Set();
function buildCommentTypingReactionKey(params) {
	return `${params.fileType}:${params.fileToken}:${params.replyId}`;
}
async function requestCommentTypingReactionWithClient(params) {
	try {
		const response = await params.client.request({
			method: "POST",
			url: `/open-apis/drive/v2/files/${encodeURIComponent(params.fileToken)}/comments/reaction` + encodeQuery({ file_type: params.fileType }),
			data: {
				action: params.action,
				reply_id: params.replyId,
				reaction_type: COMMENT_TYPING_REACTION_TYPE
			},
			timeout: COMMENT_REACTION_TIMEOUT_MS
		});
		if (response.code === 0) return true;
		params.runtime?.log(`${params.logPrefix ?? "[feishu]"}: comment typing reaction ${params.action} failed reply=${params.replyId} file=${params.fileType}:${params.fileToken} code=${response.code ?? "unknown"} msg=${response.msg ?? "unknown"} log_id=${response.log_id ?? response.error?.log_id ?? "unknown"}`);
	} catch (error) {
		params.runtime?.log(`${params.logPrefix ?? "[feishu]"}: comment typing reaction ${params.action} threw reply=${params.replyId} file=${params.fileType}:${params.fileToken} error=${formatFeishuApiError(error, { includeNestedErrorLogId: true })}`);
	}
	return false;
}
async function requestCommentTypingReaction(params) {
	const account = resolveFeishuRuntimeAccount({
		cfg: params.cfg,
		accountId: params.accountId
	});
	if (!account.configured || !account.config.typingIndicator) return false;
	return requestCommentTypingReactionWithClient({
		client: createFeishuClient(account),
		fileToken: params.fileToken,
		fileType: params.fileType,
		replyId: params.replyId,
		action: params.action,
		runtime: params.runtime,
		logPrefix: `feishu[${account.accountId}]`
	});
}
async function cleanupCommentTypingReactionByKey(params) {
	if (!activeCommentTypingReactions.delete(params.key)) return false;
	return await params.performDelete();
}
async function cleanupAmbientCommentTypingReaction(params) {
	const deliveryContext = params.deliveryContext;
	if (deliveryContext?.channel && deliveryContext.channel !== "feishu" && deliveryContext.channel !== "feishu-comment") return false;
	const target = parseFeishuCommentTarget(deliveryContext?.to);
	const replyId = typeof deliveryContext?.threadId === "string" || typeof deliveryContext?.threadId === "number" ? String(deliveryContext.threadId).trim() : "";
	if (!target || !replyId) return false;
	return cleanupCommentTypingReactionByKey({
		key: buildCommentTypingReactionKey({
			...target,
			replyId
		}),
		performDelete: () => requestCommentTypingReactionWithClient({
			...target,
			client: params.client,
			replyId,
			action: "delete",
			logPrefix: "[feishu]"
		})
	});
}
function createCommentTypingReactionLifecycle(params) {
	const replyId = params.replyId?.trim();
	const key = replyId ? buildCommentTypingReactionKey({
		...params,
		replyId
	}) : void 0;
	return {
		start: async () => {
			if (!key || !replyId || activeCommentTypingReactions.has(key)) return;
			if (await requestCommentTypingReaction({
				...params,
				replyId,
				action: "add"
			})) activeCommentTypingReactions.add(key);
		},
		cleanup: async () => {
			if (!key || !replyId) return;
			await cleanupCommentTypingReactionByKey({
				key,
				performDelete: () => requestCommentTypingReaction({
					...params,
					replyId,
					action: "delete"
				})
			});
		}
	};
}
// extensions/feishu/src/tools-config.ts
const DEFAULT_TOOLS_CONFIG = {
	doc: true,
	chat: true,
	wiki: true,
	drive: true,
	perm: false,
	scopes: true,
	bitable: true
};
function resolveToolsConfig(cfg) {
	return {
		...DEFAULT_TOOLS_CONFIG,
		...cfg
	};
}
// extensions/feishu/src/tool-account.ts
function resolveImplicitToolAccountId(params) {
	const explicitAccountId = normalizeOptionalString(params.executeParams?.accountId);
	if (explicitAccountId) {
		const normalizedAccountId = normalizeOptionalAccountId(explicitAccountId);
		if (!normalizedAccountId) throw new Error(`Invalid Feishu account ID "${explicitAccountId}"`);
		const listedAccountId = listFeishuAccountIds(params.cfg).find((accountId) => normalizeOptionalAccountId(accountId) === normalizedAccountId) ?? (() => {
			const defaultAccountId = resolveDefaultFeishuAccountId(params.cfg);
			return normalizeOptionalAccountId(defaultAccountId) === normalizedAccountId ? defaultAccountId : void 0;
		})();
		if (!listedAccountId) throw new Error(`Unknown Feishu account "${explicitAccountId}"`);
		if (!resolveFeishuAccount({
			cfg: params.cfg,
			accountId: listedAccountId
		}).enabled) throw new Error(`Feishu account "${listedAccountId}" is disabled`);
		return listedAccountId;
	}
	const contextualAccountId = normalizeOptionalAccountId(params.defaultAccountId);
	const contextualAccountKey = contextualAccountId ? listFeishuAccountIds(params.cfg).find((accountId) => normalizeOptionalAccountId(accountId) === contextualAccountId) : void 0;
	if (contextualAccountKey !== void 0) {
		if (resolveFeishuAccount({
			cfg: params.cfg,
			accountId: contextualAccountKey
		}).enabled) return contextualAccountKey;
	}
	const configuredDefaultAccountId = normalizeOptionalString((params.cfg.channels?.feishu)?.defaultAccount);
	if (configuredDefaultAccountId && resolveFeishuAccount({
		cfg: params.cfg,
		accountId: configuredDefaultAccountId
	}).enabled) return configuredDefaultAccountId;
	for (const accountId of listFeishuAccountIds(params.cfg)) {
		const account = resolveFeishuAccount({
			cfg: params.cfg,
			accountId
		});
		if (account.enabled && account.configured && resolveToolsConfig(account.config.tools)[params.requiredTool.family]) return accountId;
	}
	throw new Error(`No usable Feishu account has ${params.requiredTool.label} tools enabled`);
}
function resolveFeishuToolAccount(params) {
	const account = resolveFeishuRuntimeAccount({
		cfg: params.cfg,
		accountId: resolveImplicitToolAccountId(params)
	});
	if (!resolveToolsConfig(account.config.tools)[params.requiredTool.family]) throw new Error(`Feishu ${params.requiredTool.label} tools are disabled for account "${account.accountId}"`);
	return account;
}
function createFeishuToolClient(params) {
	return createFeishuClient(resolveFeishuToolAccount(params));
}
// extensions/feishu/src/tool-result.ts
function feishuExternalToolResult(details) {
	return {
		content: [{
			type: "text",
			text: wrapExternalContent(JSON.stringify(details), {
				source: "api",
				includeWarning: false
			})
		}],
		details
	};
}
function unknownToolActionResult(action) {
	return jsonResult({ error: `Unknown action: ${String(action)}` });
}
function toolExecutionErrorResult(error) {
	let message = formatErrorMessage(error);
	const response = isRecord(error) && isRecord(error.response) ? error.response : void 0;
	if (isRecord(response?.data) ? response.data : void 0) {
		const meta = extractFeishuApiErrorMeta({
			message,
			response
		});
		message = formatErrorMessage(JSON.stringify({
			message,
			http_status: meta.httpStatus,
			feishu_code: meta.feishuCode,
			feishu_msg: meta.feishuMsg,
			feishu_log_id: meta.feishuLogId || meta.nestedErrorLogId
		}));
	}
	return feishuExternalToolResult({ error: message });
}
// extensions/feishu/src/tool-registration.ts
function registerFeishuTool(api, tool) {
	api.registerTool((ctx) => {
		const cfg = ctx.runtimeConfig ?? ctx.config ?? api.config;
		if (!listEnabledFeishuAccounts(cfg).some((account) => resolveToolsConfig(account.config.tools)[tool.family])) return null;
		const execute = tool.createExecute(ctx, cfg, (params, label) => createFeishuToolClient({
			cfg,
			executeParams: params,
			defaultAccountId: ctx.agentAccountId,
			requiredTool: {
				family: tool.family,
				label
			}
		}));
		return {
			name: tool.name,
			label: tool.label,
			description: tool.description,
			parameters: tool.parameters,
			resultContentSource: "network",
			async execute(_toolCallId, params) {
				try {
					return await execute(params);
				} catch (error) {
					return (tool.onError ?? toolExecutionErrorResult)(error);
				}
			}
		};
	}, {
		name: tool.name,
		...tool.workspaceAccess !== void 0 ? { workspaceAccess: tool.workspaceAccess } : {}
	});
}
// extensions/feishu/src/drive.ts
const FileType = Type.Union([
	Type.Literal("doc"),
	Type.Literal("docx"),
	Type.Literal("sheet"),
	Type.Literal("bitable"),
	Type.Literal("folder"),
	Type.Literal("file"),
	Type.Literal("mindnote"),
	Type.Literal("shortcut")
]);
const DriveCommentFileType = Type.Union([
	Type.Literal("doc"),
	Type.Literal("docx"),
	Type.Literal("sheet"),
	Type.Literal("file"),
	Type.Literal("slides"),
	Type.Literal("bitable")
]);
const FeishuDriveSchema = Type.Union([
	Type.Object({
		action: Type.Literal("list"),
		folder_token: Type.Optional(Type.String({ description: "Folder token (optional, omit for root directory)" })),
		page_size: Type.Optional(Type.Integer({
			minimum: 1,
			maximum: 200,
			description: "Items per folder page (1-200; requires folder_token)"
		})),
		page_token: Type.Optional(Type.String({ description: "Continuation token from a prior list result (requires the same folder_token)" }))
	}),
	Type.Object({
		action: Type.Literal("info"),
		file_token: Type.String({ description: "File or folder token" }),
		type: FileType
	}),
	Type.Object({
		action: Type.Literal("create_folder"),
		name: Type.String({ description: "Folder name" }),
		folder_token: Type.Optional(Type.String({ description: "Parent folder token (optional, omit for root)" }))
	}),
	Type.Object({
		action: Type.Literal("move"),
		file_token: Type.String({ description: "File token to move" }),
		type: FileType,
		folder_token: Type.String({ description: "Target folder token" })
	}),
	Type.Object({
		action: Type.Literal("delete"),
		file_token: Type.String({ description: "File token to delete" }),
		type: FileType
	}),
	Type.Object({
		action: Type.Literal("list_comments"),
		file_token: Type.String({ description: "Document token" }),
		file_type: Type.Optional(DriveCommentFileType),
		page_size: Type.Optional(Type.Integer({
			minimum: 1,
			maximum: 100,
			description: "Page size"
		})),
		page_token: Type.Optional(Type.String({ description: "Comment page token" }))
	}),
	Type.Object({
		action: Type.Literal("list_comment_replies"),
		file_token: Type.String({ description: "Document token" }),
		file_type: Type.Optional(DriveCommentFileType),
		comment_id: Type.String({ description: "Comment id" }),
		page_size: Type.Optional(Type.Integer({
			minimum: 1,
			maximum: 100,
			description: "Page size"
		})),
		page_token: Type.Optional(Type.String({ description: "Reply page token" }))
	}),
	Type.Object({
		action: Type.Literal("add_comment"),
		file_token: Type.String({ description: "Document token" }),
		file_type: Type.Optional(Type.Union([Type.Literal("doc"), Type.Literal("docx")], { description: "Document type. Defaults to docx when omitted." })),
		content: Type.String({ description: "Comment text content" }),
		block_id: Type.Optional(Type.String({ description: "Optional docx block id for a local comment. Omit to create a full-document comment." }))
	}),
	Type.Object({
		action: Type.Literal("reply_comment"),
		file_token: Type.String({ description: "Document token" }),
		file_type: Type.Optional(DriveCommentFileType),
		comment_id: Type.String({ description: "Comment id" }),
		content: Type.String({ description: "Reply text content" })
	})
]);
const FEISHU_DRIVE_REQUEST_TIMEOUT_MS = 3e4;
function requestDriveApi(params) {
	return params.client.request({
		method: params.method,
		url: params.url,
		params: params.query ?? {},
		data: params.data ?? {},
		timeout: FEISHU_DRIVE_REQUEST_TIMEOUT_MS
	});
}
function assertDriveApiSuccess(response) {
	if (response.code !== 0) throw new Error(response.msg ?? "Feishu Drive API request failed");
	return response;
}
function normalizeCommentReply(reply) {
	return {
		reply_id: reply.reply_id,
		user_id: reply.user_id,
		create_time: reply.create_time,
		update_time: reply.update_time,
		text: extractReplyText(reply)
	};
}
function normalizeCommentCard(comment) {
	const replies = comment.reply_list?.replies ?? [];
	const rootReply = replies[0];
	return {
		comment_id: comment.comment_id,
		user_id: comment.user_id,
		create_time: comment.create_time,
		update_time: comment.update_time,
		is_solved: comment.is_solved,
		is_whole: comment.is_whole,
		quote: comment.quote,
		text: extractReplyText(rootReply),
		has_more_replies: comment.has_more,
		replies_page_token: comment.page_token,
		replies: replies.slice(1).map(normalizeCommentReply)
	};
}
function normalizeCommentPageSize(pageSize) {
	if (typeof pageSize !== "number" || !Number.isFinite(pageSize)) return;
	return String(Math.min(Math.max(Math.floor(pageSize), 1), 100));
}
function resolveDriveCommentParams(params, context) {
	const { action } = params;
	const delivery = context.deliveryContext;
	const ambient = delivery?.channel && delivery.channel !== "feishu" ? null : parseFeishuCommentTarget(delivery?.to);
	let resolved = params;
	if (ambient && (action !== "add_comment" || ambient.fileType === "doc" || ambient.fileType === "docx")) resolved = {
		...params,
		file_token: params.file_token?.trim() || ambient.fileToken,
		file_type: params.file_type ?? ambient.fileType,
		...action !== "add_comment" && { comment_id: params.comment_id?.trim() || ambient.commentId }
	};
	const fileType = resolved.file_type ?? "docx";
	if (!resolved.file_type) console.info(`[feishu_drive] ${action} missing file_type; defaulting to docx file_token=${resolved.file_token ?? "unknown"}`);
	return {
		...resolved,
		file_type: fileType
	};
}
async function listFolder(client, params = {}) {
	const folderToken = typeof params.folder_token === "string" ? params.folder_token.trim() : void 0;
	const validFolderToken = folderToken && folderToken !== "0" ? folderToken : void 0;
	const pageSize = readPositiveIntegerParam(params, "page_size", {
		max: 200,
		message: "page_size must be a positive integer between 1 and 200"
	});
	const pageToken = typeof params.page_token === "string" ? params.page_token.trim() : void 0;
	const listParams = validFolderToken ? {
		folder_token: validFolderToken,
		...pageSize ? { page_size: pageSize } : {},
		...pageToken ? { page_token: pageToken } : {}
	} : {};
	const res = await client.drive.file.list({ params: listParams });
	assertFeishuApiSuccess(res);
	return {
		files: res.data?.files?.map((f) => ({
			token: f.token,
			name: f.name,
			type: f.type,
			url: f.url,
			created_time: f.created_time,
			modified_time: f.modified_time,
			owner_id: f.owner_id
		})) ?? [],
		next_page_token: res.data?.next_page_token
	};
}
async function getRootFileInfo(client, fileToken) {
	const { files } = await listFolder(client);
	const file = files.find((candidate) => candidate.token === fileToken);
	if (!file) throw new Error(`File not found: ${fileToken}`);
	return file;
}
async function createFolder(client, name, folderToken) {
	const parentToken = folderToken && folderToken !== "0" ? folderToken : assertDriveApiSuccess(await requestDriveApi({
		client,
		method: "GET",
		url: "/open-apis/drive/explorer/v2/root_folder/meta"
	})).data.token;
	const res = await client.drive.file.createFolder({ data: {
		name,
		folder_token: parentToken
	} });
	assertFeishuApiSuccess(res);
	return {
		token: res.data?.token,
		url: res.data?.url
	};
}
async function addComment(client, params) {
	const blockId = params.block_id?.trim();
	if (blockId && params.file_type !== "docx") throw new Error("block_id is only supported for docx comments");
	return {
		success: true,
		...assertDriveApiSuccess(await withFeishuMessageDispatch(() => requestDriveApi({
			client,
			method: "POST",
			url: `/open-apis/drive/v1/files/${encodeURIComponent(params.file_token)}/new_comments`,
			data: {
				file_type: params.file_type,
				reply_elements: [{
					type: "text",
					text: params.content
				}],
				...blockId ? { anchor: { block_id: blockId } } : {}
			}
		}))).data
	};
}
async function deliverCommentThreadText(client, params) {
	let isWholeComment = params.is_whole_comment;
	if (isWholeComment === void 0) try {
		isWholeComment = (assertDriveApiSuccess(await requestDriveApi({
			client,
			method: "POST",
			url: `/open-apis/drive/v1/files/${encodeURIComponent(params.file_token)}/comments/batch_query` + encodeQuery({
				file_type: params.file_type,
				user_id_type: "open_id"
			}),
			data: { comment_ids: [params.comment_id] }
		})).data?.items?.find((item) => item.comment_id?.trim() === params.comment_id))?.is_whole === true;
	} catch (error) {
		console.warn(`[feishu_drive] comment metadata preflight failed comment=${params.comment_id} file_type=${params.file_type} error=${formatErrorMessage(error)}`);
		isWholeComment = false;
	}
	if (isWholeComment) {
		if (params.file_type !== "doc" && params.file_type !== "docx") throw new Error(`Whole-document comment follow-ups are only supported for doc/docx (got ${params.file_type})`);
		console.info(`[feishu_drive] whole-comment compatibility path comment=${params.comment_id} file_type=${params.file_type} mode=add_comment`);
	} else try {
		const url = `/open-apis/drive/v1/files/${encodeURIComponent(params.file_token)}/comments/${encodeURIComponent(params.comment_id)}/replies`;
		const query = { file_type: params.file_type };
		try {
			const response = await withFeishuMessageDispatch(() => requestDriveApi({
				client,
				method: "POST",
				url,
				query,
				data: { content: { elements: [{
					type: "text_run",
					text_run: { text: params.content }
				}] } }
			}));
			if (response.code === 0) return {
				delivery_mode: "reply_comment",
				success: true,
				...response.data
			};
			console.warn(`[feishu_drive] replyComment failed comment=${params.comment_id} file_type=${params.file_type} code=${response.code ?? "unknown"} msg=${response.msg ?? "unknown"} log_id=${response.log_id ?? "unknown"}`);
			throw new FeishuReplyCommentError({
				message: response.msg ?? "Feishu Drive reply comment failed",
				feishuCode: response.code,
				feishuLogId: response.log_id
			});
		} catch (error) {
			if (error instanceof FeishuReplyCommentError || error instanceof PlatformMessageNotDispatchedError) throw error;
			const meta = extractFeishuApiErrorMeta(error);
			console.warn(`[feishu_drive] replyComment threw comment=${params.comment_id} file_type=${params.file_type} error=${formatFeishuApiError(error, { includeConfigParams: true })}`);
			throw new FeishuReplyCommentError(meta);
		}
	} catch (error) {
		if (!(error instanceof FeishuReplyCommentError) || error.feishuCode !== 1069302) throw error;
		if (params.file_type !== "doc" && params.file_type !== "docx") throw error;
		console.info(`[feishu_drive] reply-not-allowed compatibility path comment=${params.comment_id} file_type=${params.file_type} mode=add_comment log_id=${error.feishuLogId ?? "unknown"}`);
	}
	return {
		delivery_mode: "add_comment",
		...await addComment(client, {
			file_token: params.file_token,
			file_type: params.file_type,
			content: params.content
		})
	};
}
function registerFeishuDriveTools(api) {
	registerFeishuTool(api, {
		family: "drive",
		name: "feishu_drive",
		label: "Feishu Drive",
		description: "Feishu cloud storage operations. Actions: list, info, create_folder, move, delete, list_comments, list_comment_replies, add_comment, reply_comment",
		parameters: FeishuDriveSchema,
		createExecute(ctx, _cfg, createClient) {
			return async (p) => {
				const client = createClient(p, "Drive");
				switch (p.action) {
					case "list": return feishuExternalToolResult(await listFolder(client, p));
					case "info": {
						const { file_token: fileToken, type } = p;
						if (type === "shortcut") return feishuExternalToolResult(await getRootFileInfo(client, fileToken));
						let res;
						try {
							res = await client.drive.meta.batchQuery({ data: {
								request_docs: [{
									doc_token: fileToken,
									doc_type: type
								}],
								with_url: true
							} });
						} catch (error) {
							if (extractFeishuApiErrorMeta(error).feishuCode === 99991672) return feishuExternalToolResult(await getRootFileInfo(client, fileToken));
							throw error;
						}
						if (res.code === 99991672) return feishuExternalToolResult(await getRootFileInfo(client, fileToken));
						assertFeishuApiSuccess(res);
						const file = res.data?.metas?.find((meta) => meta.doc_token === fileToken || meta.request_doc_info?.doc_token === fileToken);
						if (!file) throw new Error(`File not found: ${fileToken}`);
						return feishuExternalToolResult({
							token: file.doc_token,
							name: file.title,
							type: file.doc_type,
							url: file.url,
							created_time: file.create_time,
							modified_time: file.latest_modify_time,
							owner_id: file.owner_id
						});
					}
					case "create_folder": return feishuExternalToolResult(await createFolder(client, p.name, p.folder_token));
					case "move":
					case "delete": {
						const path = { file_token: p.file_token };
						const res = p.action === "move" ? await client.drive.file.move({
							path,
							data: {
								type: p.type,
								folder_token: p.folder_token
							}
						}) : await client.drive.file.delete({
							path,
							params: { type: p.type }
						});
						assertFeishuApiSuccess(res);
						return feishuExternalToolResult({
							success: true,
							task_id: res.data?.task_id
						});
					}
					case "list_comments":
					case "list_comment_replies": {
						const resolved = resolveDriveCommentParams(p, ctx);
						const filePath = `/open-apis/drive/v1/files/${encodeURIComponent(resolved.file_token)}/comments`;
						const isReplies = resolved.action === "list_comment_replies";
						const response = assertDriveApiSuccess(await requestDriveApi({
							client,
							method: "GET",
							url: (isReplies ? `${filePath}/${encodeURIComponent(resolved.comment_id)}/replies` : filePath) + encodeQuery({
								file_type: resolved.file_type,
								page_size: normalizeCommentPageSize(resolved.page_size),
								page_token: resolved.page_token,
								user_id_type: "open_id"
							})
						}));
						return feishuExternalToolResult({
							has_more: response.data?.has_more ?? false,
							page_token: response.data?.page_token,
							...isReplies ? { replies: (response.data?.items ?? []).map(normalizeCommentReply) } : { comments: (response.data?.items ?? []).map(normalizeCommentCard) }
						});
					}
					case "add_comment":
					case "reply_comment": {
						const resolved = resolveDriveCommentParams(p, ctx);
						try {
							return feishuExternalToolResult(await (resolved.action === "add_comment" ? addComment(client, resolved) : deliverCommentThreadText(client, resolved)));
						} finally {
							cleanupAmbientCommentTypingReaction({
								client,
								deliveryContext: ctx.deliveryContext
							});
						}
					}
					default: return unknownToolActionResult(p.action);
				}
			};
		}
	});
}
// extensions/feishu/src/identity-header.ts
const emojiSegmenter = new Intl.Segmenter(void 0, { granularity: "grapheme" });
const keycapEmojiPattern = /^[0-9#*]\uFE0F?\u20E3$/u;
const emojiLikeSegmentPattern = /[\p{Emoji_Presentation}\p{Extended_Pictographic}\p{Regional_Indicator}]/u;
function isEmojiSegment(segment) {
	return keycapEmojiPattern.test(segment) || emojiLikeSegmentPattern.test(segment);
}
function resolveFeishuIdentityEmoji(raw) {
	const trimmed = raw?.trim();
	if (!trimmed) return;
	return Array.from(emojiSegmenter.segment(trimmed), (segment) => segment.segment).filter(isEmojiSegment).join("") || void 0;
}
function resolveFeishuIdentityHeaderTitle(identity) {
	if (!identity) return "";
	const name = identity.name?.trim() ?? "";
	const emoji = resolveFeishuIdentityEmoji(identity.emoji);
	return (emoji ? `${emoji} ${name}` : name).trim();
}
function resolveCardHeader(agentId, identity) {
	const name = identity?.name?.trim() || (agentId === "main" ? "" : agentId);
	const emoji = resolveFeishuIdentityEmoji(identity?.emoji);
	const title = (emoji ? `${emoji} ${name}` : name).trim();
	if (!title) return;
	return {
		title,
		template: identity?.theme ?? "blue"
	};
}
function resolveCardNote(agentId, identity, prefixCtx) {
	const parts = [`Agent: ${identity?.name?.trim() || agentId}`];
	if (prefixCtx.model) parts.push(`Model: ${prefixCtx.model}`);
	if (prefixCtx.provider) parts.push(`Provider: ${prefixCtx.provider}`);
	return parts.join(" | ");
}
// extensions/feishu/src/media-fallback.ts
const FEISHU_MEDIA_UPLOAD_FAILURE_FALLBACK_TEXT = "Media upload failed. Please try again.";
async function resolvePublicFeishuMediaReference(value) {
	const raw = value?.trim();
	if (!raw || containsAsciiControlCharacter(raw)) return;
	try {
		const parsed = new URL(raw);
		if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return;
		if (parsed.username || parsed.password || isBlockedHostnameOrIp(parsed.hostname)) return;
		await resolvePinnedHostnameWithPolicy(parsed.hostname);
		return parsed.href;
	} catch {
		return;
	}
}
async function buildFeishuMediaFallbackText(params) {
	const mediaUrl = await resolvePublicFeishuMediaReference(params.mediaUrl);
	const attachmentText = mediaUrl ? `${params.mediaLinkStyle === "plain" ? "" : "📎 "}${mediaUrl}` : FEISHU_MEDIA_UPLOAD_FAILURE_FALLBACK_TEXT;
	return [params.text?.trim(), attachmentText].filter(Boolean).join("\n\n");
}
// extensions/feishu/src/media-chunk-idle.ts
async function saveMediaStreamWithIdleTimeout(stream, contentType, maxBytes, fileName, chunkTimeoutMs) {
	let teardownAttempted = false;
	const teardownSource = () => {
		if (teardownAttempted) return;
		teardownAttempted = true;
		try {
			const s = stream;
			if (typeof s.destroy === "function") s.destroy();
		} catch {}
	};
	try {
		return await saveMediaStream({ async *[Symbol.asyncIterator]() {
			const iterator = stream[Symbol.asyncIterator]();
			let exhausted = false;
			try {
				while (true) {
					const nextPromise = iterator.next();
					let result;
					try {
						result = await raceWithTimeout(nextPromise, chunkTimeoutMs, () => {
							throw Object.assign(/* @__PURE__ */ new Error(`Feishu media download stalled: no data received for ${chunkTimeoutMs}ms`), { name: "FeishuInboundMediaTimeoutError" });
						});
					} catch (error) {
						teardownSource();
						throw error;
					}
					if (result.done) {
						exhausted = true;
						return;
					}
					yield result.value;
				}
			} finally {
				if (!exhausted && typeof iterator.return === "function") iterator.return().catch(() => void 0);
			}
		} }, contentType, "inbound", maxBytes, fileName);
	} catch (error) {
		teardownSource();
		throw error;
	}
}
// extensions/feishu/src/send-target.ts
function resolveFeishuSendTarget(params) {
	const target = params.to.trim();
	const client = createConfiguredFeishuClient(params);
	const receiveId = normalizeFeishuTarget(target);
	if (!receiveId) throw new Error(`Invalid Feishu target: ${params.to}`);
	const withoutProviderPrefix = target.replace(/^(feishu|lark):/i, "");
	return {
		client,
		receiveId,
		receiveIdType: resolveReceiveIdType(withoutProviderPrefix)
	};
}
// extensions/feishu/src/bot-sender-name.ts
const STALE_CONTACT_SCOPE = "contact:contact.base:readonly";
const FEISHU_USER_LOOKUP_UNAUTHORIZED_CODE = 41050;
const SENDER_NAME_TTL_MS = 6e5;
const SENDER_NAME_NEGATIVE_TTL_MS = 18e5;
const SENDER_NAME_CACHE_MAX_SIZE = 500;
const senderNameCache = /* @__PURE__ */ new Map();
function extractPermissionError(feishuErr) {
	if (feishuErr?.code !== 99991672) return null;
	return { grantUrl: feishuErr.message.match(/https:\/\/[^\s,]+\/app\/[^\s,]+/)?.[0]?.replaceAll(encodeURIComponent(STALE_CONTACT_SCOPE), encodeURIComponent("contact:user.base:readonly")).replaceAll(STALE_CONTACT_SCOPE, "contact:user.base:readonly") };
}
function writeSenderNameCache(key, entry) {
	senderNameCache.delete(key);
	senderNameCache.set(key, entry);
	pruneMapToMaxSize(senderNameCache, SENDER_NAME_CACHE_MAX_SIZE);
}
async function resolveFeishuSenderName(params) {
	const { account, senderId, log } = params;
	if (!account.configured) return {};
	const normalizedSenderId = senderId.trim();
	if (!normalizedSenderId) return {};
	const cacheKey = `${account.accountId}:${normalizedSenderId}`;
	const cached = senderNameCache.get(cacheKey);
	if (cached && cached.expireAt > performance.now()) return cached.kind === "resolved" ? { name: cached.name } : {};
	if (cached) senderNameCache.delete(cacheKey);
	try {
		const client = createFeishuClient(account);
		const userIdType = normalizedSenderId.startsWith("ou_") ? "open_id" : normalizedSenderId.startsWith("on_") ? "union_id" : "user_id";
		const user = (await client.contact.user.get({
			path: { user_id: normalizedSenderId },
			params: { user_id_type: userIdType }
		})).data?.user;
		const name = user?.name ?? user?.nickname ?? user?.en_name;
		if (name) {
			writeSenderNameCache(cacheKey, {
				kind: "resolved",
				name,
				expireAt: performance.now() + SENDER_NAME_TTL_MS
			});
			return { name };
		}
		return {};
	} catch (err) {
		const { feishuCode: code, feishuMsg: message = "" } = extractFeishuApiErrorMeta(err);
		const feishuErr = typeof code === "number" ? {
			code,
			message
		} : null;
		const permErr = extractPermissionError(feishuErr);
		if (permErr) {
			if (normalizeLowercaseStringOrEmpty(message).includes(STALE_CONTACT_SCOPE)) {
				log(`feishu: ignoring stale permission scope error: ${message}`);
				return {};
			}
			log(`feishu: permission error resolving sender name: code=${code}`);
			return { permissionError: permErr };
		}
		if (feishuErr?.code === FEISHU_USER_LOOKUP_UNAUTHORIZED_CODE) {
			writeSenderNameCache(cacheKey, {
				kind: "unavailable",
				expireAt: performance.now() + SENDER_NAME_NEGATIVE_TTL_MS
			});
			return {};
		}
		log(`feishu: failed to resolve sender name for ${normalizedSenderId}: ${String(err)}`);
		return {};
	}
}
// extensions/feishu/src/post.ts
const FALLBACK_POST_TEXT = "[Rich text message]";
const MARKDOWN_SPECIAL_CHARS = /([\\`*_{}[\]()#+\-!|>~])/g;
function toStringOrEmpty(value) {
	return typeof value === "string" ? value : "";
}
function escapeMarkdownText(text) {
	return text.replace(MARKDOWN_SPECIAL_CHARS, "\\$1");
}
function wrapInlineCode(text) {
	const maxRun = Math.max(0, ...(text.match(/`+/g) ?? []).map((run) => run.length));
	const fence = "`".repeat(maxRun + 1);
	return `${fence}${text.startsWith("`") || text.endsWith("`") ? ` ${text} ` : text}${fence}`;
}
function applyInlineStyles(text, style) {
	const content = text.trim();
	if (!content || !Array.isArray(style)) return text;
	let rendered = content;
	if (style.includes("bold")) rendered = `**${rendered}**`;
	if (style.includes("italic")) rendered = `*${rendered}*`;
	if (style.includes("underline")) rendered = `<u>${rendered}</u>`;
	if (style.includes("lineThrough")) rendered = `~~${rendered}~~`;
	return text.replace(content, () => rendered);
}
function renderLinkElement(element) {
	const href = toStringOrEmpty(element.href).trim();
	const text = toStringOrEmpty(element.text) || href;
	if (!text) return "";
	if (!href) return escapeMarkdownText(text);
	return `[${escapeMarkdownText(text)}](${href.replace(/[\\()<>\s]/gu, (character) => character === "(" || character === ")" ? `\\${character}` : encodeURIComponent(character))})`;
}
function renderMentionElement(element) {
	const mention = toStringOrEmpty(element.user_name) || toStringOrEmpty(element.user_id) || toStringOrEmpty(element.open_id);
	if (!mention) return "";
	return `@${escapeMarkdownText(mention)}`;
}
function renderElement(element, attachments, mentionedOpenIds, renderMediaPlaceholders) {
	if (!isRecord(element)) return escapeMarkdownText(toStringOrEmpty(element));
	switch (normalizeLowercaseStringOrEmpty(element.tag)) {
		case "text": return applyInlineStyles(escapeMarkdownText(toStringOrEmpty(element.text)), element.style);
		case "a": return applyInlineStyles(renderLinkElement(element), element.style);
		case "at":
			{
				const mentioned = toStringOrEmpty(element.open_id) || toStringOrEmpty(element.user_id);
				const normalizedMention = normalizeFeishuExternalKey(mentioned);
				if (normalizedMention) mentionedOpenIds.push(normalizedMention);
			}
			return applyInlineStyles(renderMentionElement(element), element.style);
		case "img": {
			const imageKey = normalizeFeishuExternalKey(element.image_key);
			if (imageKey) attachments.push({
				kind: "image",
				key: imageKey
			});
			return renderMediaPlaceholders ? "![image]" : "";
		}
		case "media": {
			const fileKey = normalizeFeishuExternalKey(element.file_key);
			if (fileKey) {
				const fileName = toStringOrEmpty(element.file_name) || void 0;
				attachments.push({
					kind: "file",
					key: fileKey,
					...fileName ? { fileName } : {}
				});
			}
			return renderMediaPlaceholders ? "[media]" : "";
		}
		case "emotion": return escapeMarkdownText(toStringOrEmpty(element.emoji) || toStringOrEmpty(element.text) || toStringOrEmpty(element.emoji_type));
		case "md":
		case "lark_md": return toStringOrEmpty(element.text) || toStringOrEmpty(element.content);
		case "br": return "\n";
		case "hr": return "\n\n---\n\n";
		case "code": {
			const code = toStringOrEmpty(element.text) || toStringOrEmpty(element.content);
			return code ? wrapInlineCode(code) : "";
		}
		case "code_block":
		case "pre": {
			const language = (toStringOrEmpty(element.language) || toStringOrEmpty(element.lang)).trim().replace(/[^A-Za-z0-9_+#.-]/g, "");
			const code = (toStringOrEmpty(element.text) || toStringOrEmpty(element.content)).replace(/\r\n/g, "\n");
			const trailingNewline = code.endsWith("\n") ? "" : "\n";
			let fenceLength = 3;
			for (const run of code.matchAll(/`+/g)) fenceLength = Math.max(fenceLength, run[0].length + 1);
			const fence = "`".repeat(fenceLength);
			return `${fence}${language}\n${code}${trailingNewline}${fence}`;
		}
		default: return escapeMarkdownText(toStringOrEmpty(element.text));
	}
}
function appendTopLevelPostFiles(attachments, files) {
	if (!Array.isArray(files)) return;
	const seenFileKeys = new Set(attachments.filter((attachment) => attachment.kind === "file").map((attachment) => attachment.key));
	for (const entry of files) {
		if (!isRecord(entry) || entry.is_folder === true) continue;
		const fileKey = normalizeFeishuExternalKey(entry.file_key);
		if (!fileKey || seenFileKeys.has(fileKey)) continue;
		seenFileKeys.add(fileKey);
		const fileName = toStringOrEmpty(entry.file_name) || void 0;
		attachments.push({
			kind: "file",
			key: fileKey,
			origin: "top-level",
			...fileName ? { fileName } : {}
		});
	}
}
function toPostPayload(candidate) {
	if (!isRecord(candidate) || !Array.isArray(candidate.content)) return null;
	return {
		title: toStringOrEmpty(candidate.title),
		content: candidate.content,
		...Array.isArray(candidate.files) ? { files: candidate.files } : {}
	};
}
function resolveLocalePayload(candidate) {
	const direct = toPostPayload(candidate);
	if (direct) return direct;
	if (!isRecord(candidate)) return null;
	for (const value of Object.values(candidate)) {
		const localePayload = toPostPayload(value);
		if (localePayload) return localePayload;
	}
	return null;
}
function parsePostContent(content, options = {}) {
	try {
		return renderPostContent(JSON.parse(content), options);
	} catch {
		return {
			textContent: FALLBACK_POST_TEXT,
			attachments: [],
			mentionedOpenIds: []
		};
	}
}
function renderPostContent(parsed, options = {}) {
	try {
		const payload = toPostPayload(parsed) ?? (isRecord(parsed) ? resolveLocalePayload(parsed.post) ?? resolveLocalePayload(parsed) : null);
		if (!payload) return {
			textContent: FALLBACK_POST_TEXT,
			attachments: [],
			mentionedOpenIds: []
		};
		const attachments = [];
		const mentionedOpenIds = [];
		const paragraphs = [];
		for (const paragraph of payload.content) {
			if (!Array.isArray(paragraph)) continue;
			const renderedParagraph = [];
			for (const element of paragraph) {
				const rendered = renderElement(element, attachments, mentionedOpenIds, options.renderMediaPlaceholders !== false);
				renderedParagraph.push(isRecord(element) && normalizeLowercaseStringOrEmpty(element.tag) === "at" ? createChannelCommandSource(rendered, [{
					start: 0,
					end: rendered.length
				}]) : rendered);
			}
			paragraphs.push(joinChannelCommandSources(renderedParagraph));
		}
		if (options.includeTopLevelFiles !== false) {
			appendTopLevelPostFiles(attachments, payload.files);
			if (isRecord(parsed)) appendTopLevelPostFiles(attachments, parsed.files);
		}
		const title = escapeMarkdownText(payload.title.trim());
		const body = trimChannelCommandSource(joinChannelCommandSources(paragraphs, "\n"));
		const commandSource = joinChannelCommandSources([...title ? [title] : [], ...body.text ? [body] : []], "\n\n");
		const textContent = commandSource.text;
		return {
			textContent: textContent || (options.emptyTextFallback ?? FALLBACK_POST_TEXT),
			...options.includeCommandSource && textContent ? { commandSource } : {},
			attachments,
			mentionedOpenIds
		};
	} catch {
		return {
			textContent: FALLBACK_POST_TEXT,
			attachments: [],
			mentionedOpenIds: []
		};
	}
}
// extensions/feishu/src/interactive-message-content.ts
const INTERACTIVE_CARD_FALLBACK_TEXT = "[Interactive Card]";
const POST_FALLBACK_TEXT = "[Rich text message]";
function normalizeCardTemplateVariable(value) {
	if (typeof value === "string") return value;
	if (typeof value === "number" || typeof value === "boolean" || typeof value === "bigint") return String(value);
}
function applyCardTemplateVariables(text, variables) {
	if (variables.size === 0) return text;
	return text.replace(/\$\{([A-Za-z0-9_.-]+)\}|\{\{\s*([A-Za-z0-9_.-]+)\s*\}\}/g, (match, a, b) => {
		const variableName = typeof a === "string" ? a : b;
		return variables.get(variableName) ?? match;
	});
}
function normalizeInteractiveValue(value, variables) {
	const scalar = normalizeCardTemplateVariable(value);
	if (scalar !== void 0) return applyCardTemplateVariables(scalar, variables);
	if (Array.isArray(value)) return value.map((entry) => normalizeInteractiveValue(entry, variables)).filter(Boolean).join(", ");
	if (!isRecord(value)) return "";
	for (const key of [
		"content",
		"text",
		"label",
		"name",
		"display_name",
		"user_name",
		"user_id",
		"open_id",
		"id",
		"value"
	]) {
		const text = normalizeInteractiveValue(value[key], variables);
		if (text) return text;
	}
	return "";
}
function extractInteractiveElementText(element, variables) {
	if (!isRecord(element)) return;
	const tag = typeof element.tag === "string" ? element.tag : "";
	const text = isRecord(element.text) ? element.text : void 0;
	if (tag === "div") {
		const parts = [normalizeInteractiveValue(element.text, variables)];
		if (Array.isArray(element.fields)) parts.push(extractInteractiveElementsText(element.fields, variables));
		return parts.filter(Boolean).join("\n") || void 0;
	}
	if ((tag === "markdown" || tag === "lark_md" || tag === "plain_text") && typeof element.content === "string") return applyCardTemplateVariables(element.content, variables);
	if ((tag === "text" || tag === "a" || tag === "button") && element.text !== void 0) return normalizeInteractiveValue(element.text, variables) || void 0;
	if (tag === "at") {
		const mention = normalizeInteractiveValue(element.user_name ?? element.user_id, variables);
		return mention ? mention.startsWith("@") ? mention : `@${mention}` : void 0;
	}
	if (tag === "table") {
		if (!Array.isArray(element.columns) || !Array.isArray(element.rows)) return;
		const columns = element.columns.flatMap((column) => {
			if (!isRecord(column) || typeof column.name !== "string") return [];
			return [{
				name: column.name,
				title: typeof column.display_name === "string" ? column.display_name : column.name
			}];
		});
		if (columns.length === 0) return;
		const lines = [columns.map((column) => applyCardTemplateVariables(column.title, variables)).join(" | ")];
		for (const row of element.rows) {
			if (!isRecord(row)) continue;
			const cells = columns.map((column) => normalizeInteractiveValue(row[column.name], variables));
			if (cells.some(Boolean)) lines.push(cells.join(" | "));
		}
		return lines.join("\n");
	}
	return [
		element.elements,
		element.columns,
		element.children,
		element.fields,
		element.actions
	].filter(Array.isArray).map((children) => extractInteractiveElementsText(children, variables)).filter(Boolean).join("\n") || (typeof text?.content === "string" ? text.content : void 0);
}
function extractInteractiveElementsText(elements, variables) {
	const texts = [];
	for (const element of elements) {
		if (Array.isArray(element)) {
			const row = element.map((part) => extractInteractiveElementText(part, variables)).filter((part) => Boolean(part)).join(" ").trim();
			if (row) texts.push(row);
			continue;
		}
		const text = extractInteractiveElementText(element, variables);
		if (text !== void 0) texts.push(text);
	}
	return texts.join("\n").trim();
}
function parseInteractiveCardContent(parsed) {
	if (!isRecord(parsed)) return INTERACTIVE_CARD_FALLBACK_TEXT;
	const variables = /* @__PURE__ */ new Map();
	for (const source of [parsed.template_variable, parsed.template_variables]) {
		if (!isRecord(source)) continue;
		for (const [key, value] of Object.entries(source)) {
			const normalized = normalizeCardTemplateVariable(value);
			if (normalized !== void 0) variables.set(key, normalized);
		}
	}
	let title;
	if (typeof parsed.title === "string") title = applyCardTemplateVariables(parsed.title, variables).trim();
	else {
		const header = isRecord(parsed.header) ? parsed.header : void 0;
		const headerTitle = isRecord(header?.title) ? header.title : void 0;
		title = typeof headerTitle?.content === "string" ? applyCardTemplateVariables(headerTitle.content, variables).trim() : "";
	}
	const body = isRecord(parsed.body) ? parsed.body : void 0;
	const elementArrays = [
		parsed.elements,
		body?.elements,
		...[parsed.i18n_elements, body?.i18n_elements].flatMap((candidate) => isRecord(candidate) ? Object.values(candidate) : [])
	].filter(Array.isArray);
	for (const elements of elementArrays) {
		const text = extractInteractiveElementsText(elements, variables);
		if (text) return title ? `${title}\n${text}` : text;
	}
	const postText = renderPostContent(parsed).textContent;
	if (postText && postText !== POST_FALLBACK_TEXT) return postText;
	return title || INTERACTIVE_CARD_FALLBACK_TEXT;
}
// extensions/feishu/src/types.ts
function normalizeFeishuEventChatType(value) {
	return value === "group" || value === "topic_group" || value === "private" || value === "p2p" ? value : void 0;
}
function isFeishuGroupChatType(chatType) {
	return chatType === "group" || chatType === "topic_group";
}
// extensions/feishu/src/mention.ts
function normalizeFeishuMentionSource(source, mentions) {
	if (!mentions || mentions.length === 0) return source;
	const escapeName = (value) => value.replace(/</g, "&lt;").replace(/>/g, "&gt;");
	const replacements = /* @__PURE__ */ new Map();
	for (const mention of mentions) {
		const mentionId = typeof mention.id === "string" ? mention.id : mention.id.open_id;
		const replacement = mentionId ? `<at user_id="${mentionId}">${escapeName(mention.name)}</at>` : `@${mention.name}`;
		replacements.set(mention.key, replacement);
	}
	const keys = [...replacements.keys()].toSorted((a, b) => b.length - a.length).map(escapeRegExp);
	return trimChannelCommandSource(replaceChannelCommandSource(source, new RegExp(keys.join("|"), "g"), (match) => {
		if (source.ranges.some(({ start, end }) => start < match.index + match[0].length && end > match.index)) return match[0];
		const rendered = replacements.get(match[0]);
		return createChannelCommandSource(rendered, [{
			start: 0,
			end: rendered.length
		}]);
	}));
}
function normalizeMentions(text, mentions) {
	return normalizeFeishuMentionSource(createChannelCommandSource(text), mentions).text;
}
function isFeishuBroadcastMention(mention) {
	const normalizedKey = mention.key?.trim().toLowerCase();
	if (normalizedKey === "@all" || normalizedKey === "@_all") return true;
	return [
		mention.id?.open_id,
		mention.id?.user_id,
		mention.id?.union_id
	].some((id) => id?.trim().toLowerCase() === "all");
}
function extractMentionTargets(event, botOpenId) {
	return (event.message.mentions ?? []).filter((m) => !isFeishuBroadcastMention(m) && m.id.open_id !== botOpenId && Boolean(m.id.open_id)).map((m) => ({
		openId: m.id.open_id,
		name: m.name,
		key: m.key
	}));
}
function isMentionForwardRequest(event, botOpenId) {
	const mentions = event.message.mentions ?? [];
	if (mentions.length === 0) return false;
	const normalizedBotOpenId = botOpenId?.trim();
	if (!normalizedBotOpenId) return false;
	const isDirectMessage = !isFeishuGroupChatType(event.message.chat_type);
	const userMentions = mentions.filter((m) => !isFeishuBroadcastMention(m));
	return userMentions.some((m) => m.id.open_id !== normalizedBotOpenId) && (isDirectMessage || userMentions.some((m) => m.id.open_id === normalizedBotOpenId));
}
function buildMentionedCardContent(targets, message) {
	if (targets.length === 0) return message;
	return `${targets.map((target) => `<at id=${target.openId}></at>`).join(" ")} ${message}`;
}
// extensions/feishu/src/message-content.ts
function parseFeishuMessageEvent(event, botOpenId, preparedContent, preparedCommandSource) {
	const mentionedBot = checkBotMentioned(event, botOpenId);
	const hasAnyMention = (event.message.mentions?.length ?? 0) > 0;
	const commandSource = preparedCommandSource ?? (preparedContent !== void 0 ? createChannelCommandSource(preparedContent) : resolveFeishuMessageCommandSource(event));
	const content = commandSource.text;
	const senderOpenId = event.sender.sender_id.open_id?.trim();
	const senderUserId = event.sender.sender_id.user_id?.trim();
	const senderFallbackId = senderOpenId || senderUserId || "";
	const ctx = {
		chatId: event.message.chat_id,
		messageId: event.message.message_id,
		replyTargetMessageId: event.message.reply_target_message_id?.trim() || void 0,
		typingTargetMessageId: event.message.typing_target_message_id?.trim() || void 0,
		suppressReplyTarget: event.message.suppress_reply_target === true,
		senderId: senderUserId || senderOpenId || "",
		senderOpenId: senderFallbackId,
		senderType: event.sender.sender_type === "bot" ? "bot" : "user",
		chatType: event.message.chat_type,
		mentionedBot,
		hasAnyMention,
		rootId: event.message.root_id || void 0,
		parentId: event.message.parent_id || void 0,
		threadId: event.message.thread_id || void 0,
		content,
		commandSource,
		contentType: event.message.message_type
	};
	const mentionForwardBotOpenId = botOpenId?.trim();
	if (mentionForwardBotOpenId && isMentionForwardRequest(event, mentionForwardBotOpenId)) {
		const mentionTargets = extractMentionTargets(event, mentionForwardBotOpenId);
		if (mentionTargets.length > 0) ctx.mentionTargets = mentionTargets;
	}
	return ctx;
}
function resolveFeishuMessageCommandSource(event) {
	const post = event.message.message_type === "post" ? parsePostContent(event.message.content, {
		renderMediaPlaceholders: false,
		emptyTextFallback: "",
		includeCommandSource: true
	}) : void 0;
	return normalizeFeishuMentionSource(post?.commandSource ?? createChannelCommandSource(post?.textContent ?? parseMessageContent(event.message.content, event.message.message_type)), event.message.mentions);
}
function projectFeishuCommandSource(source) {
	const projected = projectChannelCommandText(source);
	return projected.trimStart().startsWith("/") ? normalizeCommandBody(projected, { preserveArguments: true }) : normalizeFeishuCommandProbeBody(projected);
}
function parseMessageContent(content, messageType) {
	if (messageType === "post") return parsePostContent(content, {
		renderMediaPlaceholders: false,
		emptyTextFallback: ""
	}).textContent;
	try {
		const parsed = JSON.parse(content);
		if (messageType === "text") return parsed.text || "";
		if (FEISHU_MEDIA_MESSAGE_TYPES.has(messageType)) return formatFeishuMediaContent(parsed, messageType);
		if (messageType === "share_chat") {
			if (parsed && typeof parsed === "object") {
				const share = parsed;
				const text = normalizeOptionalString(share.body) ?? normalizeOptionalString(share.summary);
				if (text) return text;
				const sharedChatId = normalizeOptionalString(share.share_chat_id);
				if (sharedChatId) return `[Forwarded message: ${sharedChatId}]`;
			}
			return "[Forwarded message]";
		}
		if (messageType === "merge_forward") return "[Merged and Forwarded Message - loading...]";
		if (messageType === "interactive") return parseInteractiveCardContent(parsed);
		return content;
	} catch {
		return FEISHU_MEDIA_MESSAGE_TYPES.has(messageType) ? "" : content;
	}
}
const FEISHU_MEDIA_MESSAGE_TYPES = /* @__PURE__ */ new Set([
	"image",
	"file",
	"audio",
	"video",
	"media",
	"sticker"
]);
/**
* Users write text and post messages and record media; bots also write the cards they send.
* Anything else (a card a user forwards, a shared chat, a merged forward) renders text
* somebody else wrote: it is prompt content, never the sender's commands.
*/
function isFeishuSenderAuthoredContent(ctx) {
	return ctx.contentType === "text" || ctx.contentType === "post" || FEISHU_MEDIA_MESSAGE_TYPES.has(ctx.contentType) || ctx.contentType === "interactive" && ctx.senderType === "bot";
}
function checkBotMentioned(event, botOpenId) {
	if (!botOpenId) return false;
	const mentions = event.message.mentions ?? [];
	if (mentions.length > 0) return mentions.some((mention) => !isFeishuBroadcastMention(mention) && mention.id.open_id === botOpenId);
	if (event.message.message_type === "post") return parsePostContent(event.message.content).mentionedOpenIds.some((id) => id.trim().toLowerCase() !== "all" && id === botOpenId);
	return false;
}
function normalizeFeishuCommandProbeSource(source) {
	const body = trimChannelCommandSource(replaceChannelCommandSource(source, /<at\b[^<>]*>[^<]*<\/at>/giu, () => " "));
	return body.text.startsWith("/") && /[\r\n]/.test(body.text) ? body : replaceChannelCommandSource(body, /\s+/g, () => " ");
}
function normalizeFeishuCommandProbeBody(text) {
	return normalizeFeishuCommandProbeSource(createChannelCommandSource(text)).text;
}
function formatFeishuMediaContent(parsed, messageType) {
	if (messageType === "sticker") {
		const fileKey = normalizeFeishuExternalKey(parsed?.file_key);
		return fileKey ? `<sticker key="${escapeHtml(fileKey)}"/>` : "[Sticker]";
	}
	const speechToText = messageType === "audio" && typeof parsed.speech_to_text === "string" ? parsed.speech_to_text.trim() : "";
	if (speechToText) return speechToText;
	return "";
}
function formatSubMessageContent(content, contentType, mentions) {
	try {
		const parsed = JSON.parse(content);
		switch (contentType) {
			case "text": return normalizeMentions(parsed.text || content, mentions);
			case "post": return renderPostContent(parsed).textContent;
			case "interactive": return parseInteractiveCardContent(parsed);
			case "image": return "[Image]";
			case "file": return `[File: ${parsed.file_name || "unknown"}]`;
			case "audio": return "[Audio]";
			case "video": return "[Video]";
			case "sticker": return formatFeishuMediaContent(parsed, contentType);
			case "merge_forward": return "[Nested Merged Forward]";
			default: return `[${contentType}]`;
		}
	} catch {
		return content;
	}
}
async function parseMergeForwardContent(items, resolveSenderName) {
	const maxMessages = 50;
	if (items.length === 0) return "[Merged and Forwarded Message - no sub-messages]";
	const container = items.find((item) => item.msg_type === "merge_forward" && !item.upper_message_id);
	const subMessages = container ? items.filter((item) => item !== container) : items.filter((item) => item.upper_message_id);
	if (subMessages.length === 0) return "[Merged and Forwarded Message - no sub-messages found]";
	subMessages.sort((a, b) => (parseStrictNonNegativeInteger(a.create_time) ?? 0) - (parseStrictNonNegativeInteger(b.create_time) ?? 0));
	const lines = ["[Merged and Forwarded Messages]"];
	const senderNames = /* @__PURE__ */ new Map();
	for (const item of subMessages.slice(0, maxMessages)) {
		const body = formatSubMessageContent(item.body?.content || "", item.msg_type || "text", item.mentions);
		const ms = parseStrictNonNegativeInteger(item.create_time);
		const timestamp = ms === void 0 ? void 0 : timestampMsToIsoString(ms);
		const senderId = item.sender?.id;
		if (senderId && resolveSenderName && !senderNames.has(senderId)) senderNames.set(senderId, await resolveSenderName(senderId) ?? senderId);
		const sender = senderId ? senderNames.get(senderId) ?? senderId : void 0;
		lines.push(`- ${timestamp ? `[${timestamp}] ` : ""}${sender ? `${sender}: ` : ""}${body}`);
	}
	if (subMessages.length > maxMessages) lines.push(`... and ${subMessages.length - maxMessages} more messages`);
	const rendered = lines.join("\n");
	return rendered.length <= 2e4 ? rendered : `${truncateUtf16Safe(rendered, 19961).trimEnd()}
... [Merged-forward content truncated]`;
}
// extensions/feishu/src/message-send.ts
function sendFeishuMessage(target, params, errorPrefix) {
	const data = {
		content: params.content,
		msg_type: params.msgType,
		uuid: randomUUID()
	};
	return requestFeishuApi(() => withFeishuMessageDispatch(() => params.replyToMessageId ? target.client.im.message.reply({
		path: { message_id: params.replyToMessageId },
		data: {
			...data,
			...params.replyInThread ? { reply_in_thread: true } : {}
		}
	}) : target.client.im.message.create({
		params: { receive_id_type: target.receiveIdType },
		data: {
			...data,
			receive_id: target.receiveId,
			...params.rootId ? { root_id: params.rootId } : {}
		}
	})), errorPrefix, {
		includeNestedErrorLogId: true,
		retryTransient: true
	});
}
// extensions/feishu/src/send-result.ts
function resolveFeishuReceiptKind(msgType) {
	switch (msgType) {
		case "audio": return "voice";
		case "image":
		case "media":
		case "file":
		case "sticker": return "media";
		case "interactive": return "card";
		case "post":
		case "text": return "text";
		default: return "unknown";
	}
}
function createFeishuSendReceipt(params) {
	const messageId = params.messageId?.trim();
	const chatId = params.chatId.trim();
	return createMessageReceiptFromOutboundResults({
		results: messageId ? [{
			channel: "feishu",
			messageId,
			chatId,
			conversationId: chatId
		}] : [],
		replyToId: params.replyToId?.trim() || void 0,
		kind: params.kind ?? "unknown"
	});
}
function toFeishuSendResult(response, chatId, kind, errorPrefix = "Feishu send failed", replyToId) {
	const messageId = response.data?.message_id?.trim();
	if (!messageId) throw createChannelPartialDeliveryError(/* @__PURE__ */ new Error(`${errorPrefix}: no message_id returned`), {
		messageIds: [],
		visibleReplySent: true
	});
	return {
		messageId,
		chatId,
		receipt: createFeishuSendReceipt({
			messageId,
			chatId,
			kind,
			replyToId
		})
	};
}
// extensions/feishu/src/send.ts
const WITHDRAWN_REPLY_ERROR_CODES = /* @__PURE__ */ new Set([230011, 231003]);
function shouldFallbackFromReplyTarget(response) {
	if (response.code !== void 0 && WITHDRAWN_REPLY_ERROR_CODES.has(response.code)) return true;
	const msg = normalizeLowercaseStringOrEmpty(response.msg);
	return msg.includes("withdrawn") || msg.includes("not found");
}
function isWithdrawnReplyError(err) {
	if (typeof err !== "object" || err === null) return false;
	const code = err.code;
	if (typeof code === "number" && WITHDRAWN_REPLY_ERROR_CODES.has(code)) return true;
	const response = err.response;
	if (typeof response?.data?.code === "number" && WITHDRAWN_REPLY_ERROR_CODES.has(response.data.code)) return true;
	const cause = err.cause;
	if (cause && cause !== err) return isWithdrawnReplyError(cause);
	return false;
}
async function sendReplyOrFallbackDirect(target, params) {
	const { receiveId } = target;
	const sendDirect = async () => {
		const response = await sendFeishuMessage(target, {
			...params,
			replyToMessageId: void 0
		}, params.directErrorPrefix);
		assertFeishuApiSuccess(response, params.directErrorPrefix);
		return toFeishuSendResult(response, receiveId, resolveFeishuReceiptKind(params.msgType), params.directErrorPrefix);
	};
	if (!params.replyToMessageId) return sendDirect();
	const replyTargetFallbackError = params.replyInThread && params.allowTopLevelReplyFallback !== true ? /* @__PURE__ */ new Error("Feishu thread reply failed: reply target is unavailable and cannot safely fall back to a top-level send.") : null;
	let response;
	try {
		response = await sendFeishuMessage(target, params, params.replyErrorPrefix);
	} catch (err) {
		if (!isWithdrawnReplyError(err)) throw err;
		if (replyTargetFallbackError) throw replyTargetFallbackError;
		return sendDirect();
	}
	if (shouldFallbackFromReplyTarget(response)) {
		if (replyTargetFallbackError) throw replyTargetFallbackError;
		return sendDirect();
	}
	assertFeishuApiSuccess(response, params.replyErrorPrefix);
	return toFeishuSendResult(response, receiveId, resolveFeishuReceiptKind(params.msgType), params.replyErrorPrefix, params.replyToMessageId);
}
function parseFeishuMessageContent(rawContent, msgType, messageId) {
	if (!rawContent) return "";
	let parsed;
	try {
		parsed = JSON.parse(rawContent);
	} catch {
		const safeId = messageId ? ` (id: ${messageId})` : "";
		logVerbose(`feishu message content parse failed for ${msgType} message${safeId}`);
		return rawContent;
	}
	if (msgType === "text") {
		const text = parsed?.text;
		return typeof text === "string" ? text : "[Text message]";
	}
	if (msgType === "post") return renderPostContent(parsed).textContent;
	if (msgType === "interactive") return parseInteractiveCardContent(parsed);
	if (typeof parsed === "string") return parsed;
	const genericText = parsed?.text;
	if (typeof genericText === "string" && genericText.trim()) return genericText;
	const genericTitle = parsed?.title;
	if (typeof genericTitle === "string" && genericTitle.trim()) return genericTitle;
	return `[${msgType || "unknown"} message]`;
}
function parseFeishuMessageItem(item, fallbackMessageId) {
	const msgType = item.msg_type ?? "text";
	const content = parseFeishuMessageContent(item.body?.content ?? "", msgType, item.message_id);
	return {
		messageId: item.message_id ?? fallbackMessageId ?? "",
		chatId: item.chat_id ?? "",
		chatType: normalizeFeishuEventChatType(item.chat_type),
		senderId: item.sender?.id,
		senderOpenId: item.sender?.id_type === "open_id" ? item.sender?.id : void 0,
		senderType: item.sender?.sender_type,
		content: msgType === "text" ? normalizeMentions(content, item.mentions) : content,
		contentType: msgType,
		createTime: parseStrictNonNegativeInteger(item.create_time),
		...item.root_id ? { rootId: item.root_id } : {},
		threadId: item.thread_id || void 0
	};
}
async function getMessageFeishu(params) {
	const { cfg, messageId, accountId } = params;
	const client = createConfiguredFeishuClient({
		cfg,
		accountId
	});
	try {
		const response = await client.im.message.get({
			params: { card_msg_content_type: "user_card_content" },
			path: { message_id: messageId }
		});
		if (response.code !== 0) return null;
		const responseItems = response.data?.items;
		const rawItem = responseItems?.find((item) => item.msg_type === "merge_forward" && !item.upper_message_id) ?? responseItems?.[0] ?? response.data;
		const item = rawItem && (rawItem.body !== void 0 || rawItem.message_id !== void 0) ? rawItem : null;
		if (!item) return null;
		const parsedItem = parseFeishuMessageItem(item, messageId);
		if (parsedItem.contentType === "merge_forward" && responseItems) {
			const account = resolveFeishuRuntimeAccount({
				cfg,
				accountId
			});
			return {
				...parsedItem,
				content: await parseMergeForwardContent(responseItems, account.config.resolveSenderNames ? async (senderId) => (await resolveFeishuSenderName({
					account,
					senderId,
					log: (...args) => logVerbose(args.map(String).join(" "))
				})).name : void 0)
			};
		}
		return parsedItem;
	} catch {
		return null;
	}
}
async function listFeishuThreadMessages(params) {
	const { cfg, threadId, currentMessageId, rootMessageId, limit = 20, accountId } = params;
	const client = createConfiguredFeishuClient({
		cfg,
		accountId
	});
	const results = [];
	const seenMessageIds = /* @__PURE__ */ new Set();
	const seenPageTokens = /* @__PURE__ */ new Set();
	let pageToken;
	while (results.length < limit) {
		const response = await client.im.message.list({ params: {
			container_id_type: "thread",
			container_id: threadId,
			sort_type: "ByCreateTimeDesc",
			page_size: Math.min(limit + 1, 50),
			...pageToken ? { page_token: pageToken } : {},
			card_msg_content_type: "user_card_content"
		} });
		if (response.code !== 0) throw new Error(`Feishu thread list failed: code=${response.code} msg=${response.msg ?? "unknown"}`);
		for (const item of response.data?.items ?? []) {
			if (currentMessageId && item.message_id === currentMessageId || rootMessageId && item.message_id === rootMessageId || item.message_id && seenMessageIds.has(item.message_id)) continue;
			const parsed = parseFeishuMessageItem(item);
			if (parsed.messageId) seenMessageIds.add(parsed.messageId);
			results.push({
				messageId: parsed.messageId,
				senderId: parsed.senderId,
				senderType: parsed.senderType,
				content: parsed.content,
				contentType: parsed.contentType,
				createTime: parsed.createTime
			});
			if (results.length >= limit) break;
		}
		if (results.length >= limit || response.data?.has_more !== true) break;
		const nextPageToken = response.data.page_token?.trim();
		if (!nextPageToken || seenPageTokens.has(nextPageToken)) throw new Error(`Feishu thread history pagination returned a ${nextPageToken ? "repeated" : "missing"} page token`);
		seenPageTokens.add(nextPageToken);
		pageToken = nextPageToken;
	}
	results.reverse();
	return results;
}
async function sendMessageFeishu(params) {
	const { cfg, text, preparedPostText, mentions } = params;
	const target = resolveFeishuSendTarget(params);
	let messageText = text;
	if (!preparedPostText) {
		const tableMode = resolveMarkdownTableMode({
			cfg,
			channel: "feishu"
		});
		messageText = materializeFeishuPostMarkdownSoftBreaks(convertMarkdownTables(text ?? "", tableMode));
	}
	const content = buildFeishuPostMessageContent({
		messageText,
		mentions
	});
	assertFeishuPostWithinEnvelope(content, "Feishu post");
	return sendReplyOrFallbackDirect(target, {
		...params,
		content,
		msgType: "post",
		directErrorPrefix: "Feishu send failed",
		replyErrorPrefix: "Feishu reply failed"
	});
}
async function sendCardFeishu(params) {
	return sendReplyOrFallbackDirect(resolveFeishuSendTarget(params), {
		...params,
		content: JSON.stringify(params.card),
		msgType: "interactive",
		directErrorPrefix: "Feishu card send failed",
		replyErrorPrefix: "Feishu card reply failed"
	});
}
async function editMessageFeishu(params) {
	const { cfg, messageId, text, card, accountId } = params;
	const account = resolveFeishuRuntimeAccount({
		cfg,
		accountId
	});
	if (!account.configured) throw new Error(`Feishu account "${account.accountId}" not configured`);
	if (Boolean(text?.trim()) === Boolean(card)) throw new Error("Feishu edit requires exactly one of text or card.");
	const client = createFeishuClient(account);
	if (card) {
		const content = JSON.stringify(card);
		assertFeishuApiSuccess(await client.im.message.patch({
			path: { message_id: messageId },
			data: { content }
		}), "Feishu message edit failed");
		return {
			messageId,
			contentType: "interactive"
		};
	}
	const tableMode = resolveMarkdownTableMode({
		cfg,
		channel: "feishu"
	});
	const content = buildFeishuPostMessageContent({ messageText: materializeFeishuPostMarkdownSoftBreaks(convertMarkdownTables(text, tableMode)) });
	assertFeishuPostWithinEnvelope(content, "Feishu message edit");
	assertFeishuApiSuccess(await client.im.message.update({
		path: { message_id: messageId },
		data: {
			msg_type: "post",
			content
		}
	}), "Feishu message edit failed");
	return {
		messageId,
		contentType: "post"
	};
}
function buildStructuredCard(text, options) {
	const elements = [{
		tag: "markdown",
		content: options?.mentions?.length ? buildMentionedCardContent(options.mentions, text) : text
	}];
	if (options?.note) {
		elements.push({ tag: "hr" });
		elements.push({
			tag: "markdown",
			content: `<font color='grey'>${options.note}</font>`
		});
	}
	const card = {
		schema: "2.0",
		config: { width_mode: "fill" },
		body: { elements }
	};
	if (options?.header) card.header = {
		title: {
			tag: "plain_text",
			content: options.header.title
		},
		template: resolveFeishuCardTemplate(options.header.template) ?? "blue"
	};
	return card;
}
function chunkFeishuCardMarkdown(params) {
	return chunkFeishuMarkdownByEnvelope({
		...params,
		contentBytes: (text, isFirst) => Buffer.byteLength(JSON.stringify(buildStructuredCard(text, {
			header: params.header,
			note: params.note,
			mentions: [...params.chunkMentions ?? [], ...isFirst ? params.firstChunkMentions ?? [] : []]
		})), "utf8")
	});
}
async function sendStructuredCardFeishu(params) {
	return sendCardFeishu({
		...params,
		card: buildStructuredCard(params.text, params)
	});
}
// extensions/feishu/src/media.ts
const FEISHU_MEDIA_HTTP_TIMEOUT_MS = 12e4;
const FEISHU_MAX_FILE_UPLOAD_BYTES = 31457280;
const FEISHU_MAX_IMAGE_UPLOAD_BYTES = 10485760;
const FEISHU_VOICE_FILE_NAME = "voice.ogg";
const FEISHU_SUPPORTED_IMAGE_CONTENT_TYPES = /* @__PURE__ */ new Set([
	"image/jpeg",
	"image/jpg",
	"image/png",
	"image/gif",
	"image/webp",
	"image/bmp",
	"image/x-ms-bmp",
	"image/tiff",
	"image/tif",
	"image/heic",
	"image/x-icon",
	"image/ico",
	"image/vnd.microsoft.icon"
]);
const FEISHU_TRANSCODABLE_AUDIO_EXTS = /* @__PURE__ */ new Set([
	".aac",
	".aiff",
	".alac",
	".amr",
	".caf",
	".flac",
	".m4a",
	".mp3",
	".oga",
	".wav",
	".webm",
	".wma"
]);
function createConfiguredFeishuMediaClient(params, httpTimeoutMs = FEISHU_MEDIA_HTTP_TIMEOUT_MS) {
	const account = resolveFeishuRuntimeAccount({
		cfg: params.cfg,
		accountId: params.accountId
	});
	if (!account.configured) throw new Error(`Feishu account "${account.accountId}" not configured`);
	return createFeishuClient({
		...account,
		httpTimeoutMs
	});
}
function asHeaderMap(value) {
	if (!value) return;
	const entries = Object.entries(value);
	if (entries.every(([, entry]) => typeof entry === "string" || Array.isArray(entry))) return Object.fromEntries(entries);
}
function readHeaderValue(headers, name) {
	if (!headers) return;
	for (const [key, value] of Object.entries(headers)) {
		if (normalizeLowercaseStringOrEmpty(key) !== normalizeLowercaseStringOrEmpty(name)) continue;
		if (typeof value === "string" && value.trim()) return value.trim();
		if (Array.isArray(value)) {
			const first = value.find((entry) => typeof entry === "string" && entry.trim());
			if (typeof first === "string") return first.trim();
		}
	}
}
function readHttpStatusFromError(error) {
	if (!error || typeof error !== "object") return;
	const response = error.response;
	if (response && typeof response === "object") {
		const status = response.status;
		if (typeof status === "number") return status;
	}
	const status = error.status;
	return typeof status === "number" ? status : void 0;
}
function containsEastAsianScript(value) {
	return /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(value);
}
function recoverUtf8FileNameFromLatin1Header(value) {
	const recovered = Buffer.from(value, "latin1").toString("utf8");
	if (recovered !== value && !recovered.includes("�") && containsEastAsianScript(recovered)) return recovered;
	return value;
}
function findDispositionParameter(value, name) {
	let start = 0;
	let quoted = false;
	let escaped = false;
	for (let index = 0; index <= value.length; index++) {
		const char = value[index];
		if (index === value.length || char === ";" && !quoted) {
			const parameter = value.slice(start, index).trim();
			const separator = parameter.indexOf("=");
			if (separator >= 0 && parameter.slice(0, separator).trim().toLowerCase() === name) return parameter.slice(separator + 1).trim();
			start = index + 1;
			continue;
		}
		if (quoted && escaped) escaped = false;
		else if (quoted && char === "\\") escaped = true;
		else if (char === "\"") quoted = !quoted;
	}
}
function decodeDispositionFileName(value) {
	const utf8Match = findDispositionParameter(value, "filename*")?.match(/^UTF-8''(.+)$/i);
	if (utf8Match?.[1]) try {
		return decodeURIComponent(utf8Match[1].trim().replace(/^"(.*)"$/, "$1"));
	} catch {
		return utf8Match[1].trim().replace(/^"(.*)"$/, "$1");
	}
	const plainValue = findDispositionParameter(value, "filename");
	let plainFileName;
	if (plainValue?.startsWith("\"")) plainFileName = plainValue.match(/^"((?:\\.|[^"\\])*)"$/s)?.[1]?.replace(/\\(.)/gs, "$1").trim();
	else if (plainValue && /^[^";]*$/.test(plainValue)) plainFileName = plainValue.trim();
	return plainFileName ? recoverUtf8FileNameFromLatin1Header(plainFileName) : void 0;
}
async function saveMessageResourceWithType(params) {
	const response = await params.client.im.messageResource.get({
		path: {
			message_id: params.messageId,
			file_key: params.fileKey
		},
		params: { type: params.type }
	});
	const headers = asHeaderMap(response.headers);
	const contentType = readHeaderValue(headers, "content-type");
	const disposition = readHeaderValue(headers, "content-disposition");
	const fileName = disposition ? decodeDispositionFileName(disposition) : void 0;
	return await saveMediaStreamWithIdleTimeout(response.getReadableStream(), contentType, params.maxBytes, fileName ?? (params.originalFilename ? recoverUtf8FileNameFromLatin1Header(params.originalFilename) : void 0), FEISHU_MEDIA_HTTP_TIMEOUT_MS);
}
async function saveMessageResourceFeishu(params) {
	const { cfg, messageId, fileKey, type, accountId, maxBytes, originalFilename } = params;
	const normalizedFileKey = normalizeFeishuExternalKey(fileKey);
	if (!normalizedFileKey) throw new Error("Feishu message resource download failed: invalid file_key");
	const request = {
		client: createConfiguredFeishuMediaClient({
			cfg,
			accountId
		}),
		messageId,
		fileKey: normalizedFileKey,
		type,
		maxBytes,
		originalFilename
	};
	try {
		return await saveMessageResourceWithType(request);
	} catch (err) {
		if (type !== "file" || readHttpStatusFromError(err) !== 502) throw err;
		try {
			return await saveMessageResourceWithType({
				...request,
				type: "media"
			});
		} catch {
			throw err;
		}
	}
}
function sanitizeFileNameForUpload(fileName) {
	return fileName.replace(/[\p{Cc}"\\]/gu, "_");
}
async function sendUploadedMediaFeishu(params, media, msgType) {
	const target = resolveFeishuSendTarget(params);
	const label = msgType === "image" ? "image" : "file";
	return sendReplyOrFallbackDirect(target, {
		...params,
		content: JSON.stringify(media),
		msgType,
		directErrorPrefix: `Feishu ${label} send failed`,
		replyErrorPrefix: `Feishu ${label} reply failed`
	});
}
function sendStickerFeishu(params) {
	return sendUploadedMediaFeishu(params, { file_key: params.fileKey }, "sticker");
}
function detectFileType(fileName) {
	switch (normalizeLowercaseStringOrEmpty(path.extname(fileName))) {
		case ".pdf": return "pdf";
		case ".doc":
		case ".docx": return "doc";
		case ".xls":
		case ".xlsx": return "xls";
		case ".ppt":
		case ".pptx": return "ppt";
		default: return "stream";
	}
}
async function resolveFeishuOutboundMediaKind(params) {
	const { buffer, fileName, contentType } = params;
	const ext = normalizeLowercaseStringOrEmpty(path.extname(fileName));
	const detectedContentType = await detectMime({ buffer }) ?? "";
	if (FEISHU_SUPPORTED_IMAGE_CONTENT_TYPES.has(detectedContentType)) return { msgType: "image" };
	if (isOggOpusAudio(buffer)) return {
		fileType: "opus",
		msgType: "audio"
	};
	if ([
		".mp4",
		".mov",
		".avi"
	].includes(ext) || contentType === "video/mp4" || contentType === "video/quicktime" || contentType === "video/x-msvideo") return {
		fileType: "mp4",
		msgType: "media"
	};
	return {
		fileType: detectFileType(fileName),
		msgType: "file"
	};
}
function assertFeishuUploadWithinEnvelope(params) {
	if (params.buffer.byteLength === 0) throw new Error("Feishu attachments cannot be empty");
	const maxBytes = params.msgType === "image" ? Math.min(params.mediaMaxBytes, FEISHU_MAX_IMAGE_UPLOAD_BYTES) : params.mediaMaxBytes;
	if (params.buffer.byteLength > maxBytes) {
		const label = params.msgType === "image" ? "image" : "file";
		throw new Error(`Feishu ${label} exceeds its ${String(maxBytes)}-byte upload limit`);
	}
}
function isOggOpusAudio(buffer) {
	const segmentCount = buffer[26];
	if (!segmentCount || buffer.toString("latin1", 0, 4) !== "OggS") return false;
	const packetOffset = 27 + segmentCount;
	return buffer.length >= packetOffset + 19 && buffer.toString("latin1", packetOffset, packetOffset + 8) === "OpusHead";
}
function isFeishuNativeVoiceAudio(params) {
	const ext = normalizeLowercaseStringOrEmpty(path.extname(params.fileName));
	const contentType = normalizeLowercaseStringOrEmpty(params.contentType);
	return ext === ".opus" || ext === ".ogg" || contentType === "audio/ogg" || contentType === "audio/opus";
}
function normalizeMediaNameForExtension(raw) {
	try {
		return new URL(raw).pathname;
	} catch {
		return raw.split(/[?#]/, 1)[0] ?? raw;
	}
}
function shouldSuppressFeishuTextForVoiceMedia(params) {
	if (params.ttsSupplement) return params.ttsSupplement.visibleTextAlreadyDelivered === true;
	if (params.audioAsVoice === true) return true;
	if (params.fileName && isFeishuNativeVoiceAudio({
		fileName: params.fileName,
		contentType: params.contentType
	})) return true;
	if (!params.mediaUrl) return false;
	return isFeishuNativeVoiceAudio({
		fileName: normalizeMediaNameForExtension(params.mediaUrl),
		contentType: params.contentType
	});
}
async function probeMediaDurationMs(params) {
	try {
		return await withTempWorkspace({
			rootDir: resolvePreferredOpenClawTmpDir(),
			prefix: "feishu-media-probe-"
		}, async (workspace) => {
			const ext = normalizeLowercaseStringOrEmpty(path.extname(params.fileName));
			const inferredExt = ext && ext.length <= 12 ? ext : mediaKindFromMime(params.contentType) === "video" ? ".mp4" : ".ogg";
			const inputPath = await workspace.write(`input${inferredExt}`, params.buffer);
			const stdout = await runFfprobe([
				"-v",
				"error",
				"-show_entries",
				"format=duration",
				"-of",
				"csv=p=0",
				inputPath
			], { timeoutMs: 5e3 });
			const seconds = Number.parseFloat(stdout.trim());
			if (!Number.isFinite(seconds) || seconds <= 0) return;
			return Math.max(1, Math.round(seconds * 1e3));
		});
	} catch (err) {
		console.warn("[feishu] failed to check media duration; upload will omit it:", err);
		return;
	}
}
async function prepareVideoCover(buffer, maxBytes, uploadImage) {
	try {
		const cover = await withTempWorkspace({
			rootDir: resolvePreferredOpenClawTmpDir(),
			prefix: "feishu-video-cover-"
		}, async (workspace) => {
			const input = await workspace.write("video", buffer);
			await writeExternalFileWithinRoot({
				rootDir: workspace.dir,
				path: "cover.jpg",
				write: async (output) => {
					await runFfmpeg([
						"-y",
						"-i",
						input,
						"-frames:v",
						"1",
						"-vf",
						"scale=1280:720:force_original_aspect_ratio=decrease",
						"-c:v",
						"mjpeg",
						"-f",
						"image2",
						"-fs",
						String(maxBytes + 1),
						output
					], { timeoutMs: 5e3 });
				}
			});
			return workspace.read("cover.jpg");
		});
		if (!cover.length || cover.length > maxBytes) throw new Error("Video cover is empty or exceeds the image upload limit");
		const result = await raceWithTimeoutAndAbort(uploadImage(cover), { timeoutMs: 5e3 });
		if (result.status !== "resolved") throw new Error("Video cover upload timed out");
		return result.value;
	} catch (err) {
		console.warn("[feishu] video cover unavailable; sending file:", String(err));
		return;
	}
}
async function sendMediaFeishu(params) {
	const { cfg, mediaUrl, mediaBuffer, fileName, accountId, mediaLocalRoots, audioAsVoice } = params;
	const account = await runBeforeFeishuMessageDispatch(() => {
		const resolved = resolveFeishuRuntimeAccount({
			cfg,
			accountId
		});
		if (!resolved.configured) throw new Error(`Feishu account "${resolved.accountId}" not configured`);
		return resolved;
	});
	const mediaMaxBytes = Math.min((account.config?.mediaMaxMb ?? 30) * 1024 * 1024, FEISHU_MAX_FILE_UPLOAD_BYTES);
	const loaded = await runBeforeFeishuMessageDispatch(async () => {
		if (mediaBuffer) return {
			buffer: mediaBuffer,
			fileName: fileName ?? "file",
			contentType: void 0
		};
		if (mediaUrl) {
			const media = await getFeishuRuntime().media.loadWebMedia(mediaUrl, buildOutboundMediaLoadOptions({
				maxBytes: mediaMaxBytes,
				mediaAccess: params.mediaAccess,
				mediaLocalRoots,
				mediaReadFile: params.mediaReadFile,
				optimizeImages: false
			}));
			return {
				buffer: media.buffer,
				fileName: fileName ?? media.fileName ?? "file",
				contentType: media.contentType
			};
		}
		throw new Error("Either mediaUrl or mediaBuffer must be provided");
	});
	const loadedRouting = await runBeforeFeishuMessageDispatch(() => resolveFeishuOutboundMediaKind(loaded));
	await runBeforeFeishuMessageDispatch(() => assertFeishuUploadWithinEnvelope({
		buffer: loaded.buffer,
		mediaMaxBytes,
		msgType: loadedRouting.msgType
	}));
	const prepared = await runBeforeFeishuMessageDispatch(async () => {
		if (isOggOpusAudio(loaded.buffer) || audioAsVoice !== true) return loaded;
		const ext = normalizeLowercaseStringOrEmpty(path.extname(loaded.fileName));
		const contentType = normalizeLowercaseStringOrEmpty(loaded.contentType);
		if (!FEISHU_TRANSCODABLE_AUDIO_EXTS.has(ext) && mediaKindFromMime(contentType) !== "audio") return loaded;
		try {
			return {
				buffer: await transcodeAudioBufferToOpus({
					audioBuffer: loaded.buffer,
					inputFileName: loaded.fileName,
					tempPrefix: "feishu-voice-",
					outputFileName: FEISHU_VOICE_FILE_NAME,
					sampleRateHz: 48e3,
					bitrate: "64k",
					channels: 1,
					maxDurationSeconds: MEDIA_FFMPEG_MAX_AUDIO_DURATION_SECS
				}),
				fileName: FEISHU_VOICE_FILE_NAME,
				contentType: "audio/ogg"
			};
		} catch (err) {
			console.warn(`[feishu] audioAsVoice transcode failed; sending ${loaded.fileName} as a file attachment:`, err);
			return loaded;
		}
	});
	const { buffer, fileName: name, contentType } = prepared;
	const routing = prepared.buffer === loaded.buffer && prepared.fileName === loaded.fileName && prepared.contentType === loaded.contentType ? loadedRouting : await runBeforeFeishuMessageDispatch(() => resolveFeishuOutboundMediaKind({
		buffer,
		fileName: name,
		contentType
	}));
	const voiceIntentDegradedToFile = routing.msgType !== "audio" && shouldSuppressFeishuTextForVoiceMedia({
		mediaUrl,
		audioAsVoice
	});
	await runBeforeFeishuMessageDispatch(() => assertFeishuUploadWithinEnvelope({
		buffer,
		mediaMaxBytes,
		msgType: routing.msgType
	}));
	const durationMs = routing.msgType === "audio" || routing.msgType === "media" ? await probeMediaDurationMs({
		buffer,
		fileName: name,
		contentType
	}) : void 0;
	const upload = (uploadBuffer, isImage, httpTimeoutMs) => runBeforeFeishuMessageDispatch(async () => {
		const client = createConfiguredFeishuMediaClient({
			cfg,
			accountId
		}, httpTimeoutMs);
		const errorPrefix = `Feishu ${isImage ? "image" : "file"} upload failed`;
		const response = await requestFeishuApi(() => isImage ? client.im.image.create({ data: {
			image_type: "message",
			image: uploadBuffer
		} }) : client.im.file.create({ data: {
			file_type: routing.fileType ?? "stream",
			file_name: sanitizeFileNameForUpload(name),
			file: uploadBuffer,
			...durationMs !== void 0 ? { duration: durationMs } : {}
		} }), errorPrefix, { includeNestedErrorLogId: true });
		const keyName = isImage ? "image_key" : "file_key";
		if (!response) throw new Error(`${errorPrefix}: empty response`);
		const wrappedResponse = response;
		if (wrappedResponse.code !== void 0 && wrappedResponse.code !== 0) throw new Error(`${errorPrefix}: ${wrappedResponse.msg || `code ${wrappedResponse.code}`}`);
		const key = wrappedResponse[keyName] ?? wrappedResponse.data?.[keyName];
		if (!key) throw new Error(`${errorPrefix}: no ${keyName} returned`);
		return key;
	});
	const key = await upload(buffer, routing.msgType === "image");
	const imageKey = routing.msgType === "media" ? await prepareVideoCover(buffer, Math.min(mediaMaxBytes, FEISHU_MAX_IMAGE_UPLOAD_BYTES), (image) => upload(image, true, 5e3)) : void 0;
	return {
		...await sendUploadedMediaFeishu(params, routing.msgType === "image" ? { image_key: key } : {
			file_key: key,
			...imageKey ? { image_key: imageKey } : {}
		}, routing.msgType === "media" && !imageKey ? "file" : routing.msgType),
		...voiceIntentDegradedToFile ? { voiceIntentDegradedToFile: true } : {}
	};
}
// extensions/feishu/src/presentation-card.ts
const RENDERED_FEISHU_CARD = Symbol("openclaw.renderedFeishuCard");
const FEISHU_PRESENTATION_FALLBACK_MARKER = "__openclawPresentationFallback";
const FEISHU_PRESENTATION_CAPABILITIES = {
	supported: true,
	buttons: true,
	selects: false,
	context: true,
	divider: true,
	limits: {
		actions: {
			maxActions: 20,
			maxActionsPerRow: 5,
			maxLabelLength: 40,
			maxValueBytes: 1024
		},
		text: {
			maxLength: 4e3,
			encoding: "characters",
			markdownDialect: "markdown"
		}
	}
};
const FEISHU_CARD_MAX_BYTES = 30720;
const FEISHU_CARD_MAX_ELEMENTS = 200;
function resolveFeishuRichReply(payload) {
	const interactive = normalizeLegacyInteractiveReply(payload.interactive);
	return {
		interactive,
		presentation: normalizeMessagePresentation(payload.presentation) ?? (interactive ? legacyInteractiveReplyToPresentation(interactive) : void 0)
	};
}
function buildFeishuPresentationFallback(params) {
	const fallbackText = renderFeishuPresentationFallbackText(params, params.textFormat);
	const fallbackHasCommand = params.fallbackHasCommand === true || params.presentation?.blocks.some((block) => block.type === "select" ? block.options.some(({ action }) => action?.type === "command") : block.type === "buttons" && block.buttons.some(({ action, disabled }) => !disabled && action?.type === "command")) === true;
	return {
		fallbackText,
		fallbackHasCommand,
		commentText: fallbackHasCommand ? `${fallbackText}\n\n> Interactive buttons are unavailable in Feishu document comments. You can type the command shown above manually.` : fallbackText
	};
}
function countFeishuCardElements(value) {
	if (Array.isArray(value)) return value.reduce((count, entry) => count + countFeishuCardElements(entry), 0);
	if (!isRecord(value)) return 0;
	let count = typeof value.tag === "string" ? 1 : 0;
	for (const entry of Object.values(value)) {
		count += countFeishuCardElements(entry);
		if (count > FEISHU_CARD_MAX_ELEMENTS) break;
	}
	return count;
}
function isFeishuCardWithinEnvelope(card) {
	try {
		return Buffer.byteLength(JSON.stringify(card), "utf8") <= FEISHU_CARD_MAX_BYTES && countFeishuCardElements(card) <= FEISHU_CARD_MAX_ELEMENTS;
	} catch {
		return false;
	}
}
function assertFeishuCardWithinEnvelope(card) {
	if (!isFeishuCardWithinEnvelope(card)) throw new Error("Feishu native card exceeds the 30 KB or 200-element API limit.");
}
const FEISHU_CARD_TABLE_LIMIT = 5;
function countMarkdownTables(text) {
	return text.includes("|") ? markdownToIRWithMeta(text, { tableMode: "block" }).tables.length : 0;
}
function withinCardTableLimit(text) {
	return countMarkdownTables(text) <= FEISHU_CARD_TABLE_LIMIT;
}
function feishuCardWithinTableLimit(card) {
	let remaining = FEISHU_CARD_TABLE_LIMIT;
	const visit = (value) => {
		if (Array.isArray(value)) return value.every(visit);
		if (!isRecord(value)) return true;
		if (value.tag === "markdown" && typeof value.content === "string") remaining -= countMarkdownTables(value.content);
		return remaining >= 0 && Object.values(value).every(visit);
	};
	return visit(card);
}
function resolveFeishuButtonUrl(button) {
	if (button.action?.type === "url" || button.action?.type === "web-app") return button.action.url;
	if (button.action) return;
	return button.url ?? button.webApp?.url ?? button.web_app?.url;
}
function resolveFeishuCommandButtonValue(button) {
	if (button.action?.type === "command") return button.action.command;
	if (button.action?.type === "callback" && agentControlText(button.action.value)) return button.action.value;
	if (button.action) return;
	return button.value;
}
function renderFeishuPresentationFallbackText(params, textFormat = "plain") {
	const presentation = params.presentation;
	return renderMessagePresentationFallbackText({
		...params,
		presentation: presentation && {
			...presentation,
			blocks: presentation.blocks.map((block) => block.type === "buttons" ? {
				type: block.type,
				buttons: block.buttons.map((button) => {
					const url = resolveFeishuButtonUrl(button);
					return {
						...button,
						...textFormat === "markdown" ? { label: escapeFeishuCardPlainText(button.label) } : {},
						...url && !resolveSafeFeishuButtonUrl(url) ? { disabled: true } : {}
					};
				})
			} : block)
		}
	});
}
function buildFeishuPayloadButton(button) {
	const url = resolveSafeFeishuButtonUrl(resolveFeishuButtonUrl(button));
	const value = resolveFeishuCommandButtonValue(button);
	if (button.disabled || !url && !value) return {
		tag: "markdown",
		content: `- ${escapeFeishuCardPlainText(button.label)}`
	};
	const behaviors = [];
	if (url) behaviors.push({
		type: "open_url",
		default_url: url
	});
	if (value) behaviors.push({
		type: "callback",
		value: createFeishuCardInteractionEnvelope({
			k: "quick",
			a: "feishu.payload.button",
			q: value
		})
	});
	return {
		tag: "button",
		text: {
			tag: "plain_text",
			content: button.label
		},
		type: resolveFeishuButtonType(button.style),
		behaviors
	};
}
function buildFeishuCardElementsForBlock(block) {
	if (block.type === "divider") return [{ tag: "hr" }];
	if (block.type === "buttons") return block.buttons.map(buildFeishuPayloadButton);
	let text;
	switch (block.type) {
		case "text":
		case "context":
			text = block.text;
			break;
		case "chart":
			text = renderMessagePresentationChartFallbackText(block);
			break;
		case "table":
			text = renderMessagePresentationTableFallbackText(block);
			break;
		default: text = renderMessagePresentationFallbackText({ presentation: { blocks: [block] } });
	}
	const content = escapeFeishuCardMarkdownText(text);
	return [{
		tag: "markdown",
		content: block.type === "context" ? `<font color='grey'>${content}</font>` : content
	}];
}
function resolvePresentationHeaderTemplate(tone) {
	if (tone === "danger") return "red";
	if (tone === "warning") return "orange";
	if (tone === "success") return "green";
	return "blue";
}
function buildFeishuPresentationCardElements(params) {
	const elements = [];
	const fallbackText = params.fallbackText?.trim();
	if (fallbackText) elements.push({
		tag: "markdown",
		content: escapeFeishuCardMarkdownText(fallbackText)
	});
	for (const block of params.presentation.blocks) elements.push(...buildFeishuCardElementsForBlock(block));
	if (elements.length > 0) return elements;
	return [{
		tag: "markdown",
		content: ""
	}];
}
function buildFeishuPresentationCard(params) {
	return {
		schema: "2.0",
		config: { width_mode: "fill" },
		...params.presentation.title ? { header: {
			title: {
				tag: "plain_text",
				content: params.presentation.title
			},
			template: resolvePresentationHeaderTemplate(params.presentation.tone)
		} } : {},
		body: { elements: buildFeishuPresentationCardElements(params) }
	};
}
function markRenderedFeishuCard(card) {
	Object.defineProperty(card, RENDERED_FEISHU_CARD, {
		value: true,
		enumerable: false
	});
	return card;
}
function readNativeFeishuCard(payload) {
	const feishuData = payload.channelData?.feishu;
	if (!isRecord(feishuData)) return;
	const card = feishuData.card ?? feishuData.interactiveCard;
	if (!isRecord(card)) return;
	const rendered = card;
	if (rendered[RENDERED_FEISHU_CARD] === true) return rendered;
	const sanitizedCard = sanitizeNativeFeishuCard(card);
	return sanitizedCard ? markRenderedFeishuCard(sanitizedCard) : void 0;
}
function consumeFeishuPresentationFallbackMarker(payload) {
	const feishuData = isRecord(payload.channelData?.feishu) ? payload.channelData.feishu : void 0;
	const presentationFallback = feishuData?.[FEISHU_PRESENTATION_FALLBACK_MARKER];
	if (!isRecord(presentationFallback) || typeof presentationFallback.hasVisibleContent !== "boolean") return { payload };
	const nextFeishuData = { ...feishuData };
	delete nextFeishuData[FEISHU_PRESENTATION_FALLBACK_MARKER];
	const nextChannelData = { ...payload.channelData };
	if (Object.keys(nextFeishuData).length > 0) nextChannelData.feishu = nextFeishuData;
	else delete nextChannelData.feishu;
	return {
		payload: {
			...payload,
			channelData: Object.keys(nextChannelData).length > 0 ? nextChannelData : void 0
		},
		presentationFallback: { hasVisibleContent: presentationFallback.hasVisibleContent }
	};
}
function buildFeishuPayloadCard(params) {
	const nativeCard = readNativeFeishuCard(params.payload);
	const rawText = params.text ?? params.payload.text;
	const textCard = readNativeFeishuCardJson(rawText);
	const { interactive, presentation } = resolveFeishuRichReply(params.payload);
	let card = nativeCard ?? (!presentation ? textCard : void 0);
	const isNativeCard = card !== void 0;
	if (!card && presentation) card = buildFeishuPresentationCard({
		presentation: {
			...presentation,
			title: presentation.title ?? resolveFeishuIdentityHeaderTitle(params.identity)
		},
		fallbackText: textCard ? void 0 : resolveLegacyInteractiveTextFallback({
			text: rawText,
			interactive
		})
	});
	if (!card) return;
	if (params.mentions?.length) card = {
		...card,
		body: {
			...card.body,
			elements: [{
				tag: "markdown",
				content: buildMentionedCardContent(params.mentions, "").trimEnd()
			}, ...card.body.elements]
		}
	};
	if (isNativeCard) {
		assertFeishuCardWithinEnvelope(card);
		return markRenderedFeishuCard(card);
	}
	return isFeishuCardWithinEnvelope(card) && feishuCardWithinTableLimit(card) ? markRenderedFeishuCard(card) : void 0;
}
function renderFeishuPresentationPayload({ payload, presentation, sourcePresentation, ctx }) {
	const card = buildFeishuPayloadCard({
		payload,
		text: payload.text,
		identity: ctx.identity,
		mentions: ctx.mentions
	});
	const isComment = Boolean(parseFeishuCommentTarget(ctx.to));
	const fallbackPresentation = !card || isComment ? sourcePresentation ?? presentation : presentation;
	const { fallbackText, fallbackHasCommand } = buildFeishuPresentationFallback({
		text: readNativeFeishuCardJson(payload.text) ? void 0 : payload.text,
		presentation: fallbackPresentation,
		textFormat: isComment ? "plain" : "markdown"
	});
	const existingFeishuData = isRecord(payload.channelData?.feishu) ? payload.channelData.feishu : void 0;
	return {
		...payload,
		text: fallbackText,
		channelData: {
			...payload.channelData,
			feishu: {
				...existingFeishuData,
				...card ? { card } : { [FEISHU_PRESENTATION_FALLBACK_MARKER]: { hasVisibleContent: Boolean(renderFeishuPresentationFallbackText({ presentation: fallbackPresentation }).trim()) } },
				...fallbackHasCommand ? { fallbackHasCommand: true } : {}
			}
		}
	};
}
async function renderFeishuReplyPayload(payload, ctx) {
	const { presentation } = resolveFeishuRichReply(payload);
	if (!presentation) return { payload };
	const { interactive: _interactive, ...withoutInteractive } = await renderPresentationForDelivery({
		presentationCapabilities: FEISHU_PRESENTATION_CAPABILITIES,
		renderPresentation: (adapted, sourcePresentation) => renderFeishuPresentationPayload({
			payload: adapted,
			presentation: adapted.presentation,
			sourcePresentation,
			ctx
		})
	}, {
		...payload,
		presentation
	});
	return {
		payload: withoutInteractive,
		card: readNativeFeishuCard(withoutInteractive)
	};
}
// extensions/feishu/src/reply-delivery-result.ts
const noVisibleFeishuReplyDelivery = { visibleReplySent: false };
function shouldSendNoVisibleReplyFallback(dispatchResult) {
	const emptyEligibleDispatch = dispatchResult.noVisibleReplyFallbackEligible === true && dispatchResult.settledReceipt?.anyVisibleDelivered !== true;
	const finalFailedBeforeSend = (dispatchResult.settledReceipt?.counts.final.failedBeforeSend ?? 0) > 0;
	return dispatchResult.sendPolicyDenied !== true && dispatchResult.sourceReplyDeliveryMode !== "message_tool_only" && (emptyEligibleDispatch || finalFailedBeforeSend);
}
function hasProviderIdentity(result) {
	return Boolean(result && (result.messageId?.trim() || result.receipt?.primaryPlatformMessageId?.trim() || result.receipt?.platformMessageIds.length));
}
function createFeishuReplyDeliveryResult(params) {
	const results = params.visibleReplySent ? (params.results ?? []).filter(hasProviderIdentity) : [];
	if (results.length === 0) return {
		visibleReplySent: params.visibleReplySent,
		...params.content === void 0 ? {} : { content: params.content }
	};
	return createAcceptedChannelDeliveryResult({
		results,
		kind: params.kind,
		content: params.content
	});
}
function mergeFeishuReplyDeliveryResults(results, content) {
	const visible = results.filter((result) => result.visibleReplySent === true);
	const acceptedContent = visible.flatMap((result) => result.content === void 0 ? [] : [result.content]);
	return createFeishuReplyDeliveryResult({
		results: visible,
		visibleReplySent: visible.length > 0,
		content: content ?? (acceptedContent.length > 0 ? acceptedContent.join("\n\n") : void 0)
	});
}
function createFeishuPartialReplyDeliveryError(cause, result) {
	if (result.visibleReplySent !== true) return cause instanceof Error ? cause : new Error(formatErrorMessage(cause), { cause });
	return createChannelPartialDeliveryError(cause, {
		...result,
		visibleReplySent: true
	});
}
// extensions/feishu/src/chat.ts
const CHAT_ACTION_VALUES = [
	"members",
	"info",
	"member_info"
];
const MEMBER_ID_TYPE_VALUES = [
	"open_id",
	"user_id",
	"union_id"
];
function buildFeishuDirectChatMembers(authorization) {
	return {
		chat_id: authorization.chatId,
		has_more: false,
		page_token: void 0,
		members: [{
			member_id: authorization.memberId,
			name: void 0,
			tenant_key: void 0,
			member_id_type: authorization.memberIdType
		}]
	};
}
async function getChatInfo(client, chatId) {
	const res = await client.im.chat.get({ path: { chat_id: chatId } });
	assertFeishuApiSuccess(res);
	const chat = res.data;
	return {
		chat_id: chatId,
		name: chat?.name,
		description: chat?.description,
		owner_id: chat?.owner_id,
		tenant_key: chat?.tenant_key,
		user_count: chat?.user_count,
		chat_mode: chat?.chat_mode,
		chat_type: chat?.chat_type,
		join_message_visibility: chat?.join_message_visibility,
		leave_message_visibility: chat?.leave_message_visibility,
		membership_approval: chat?.membership_approval,
		moderation_permission: chat?.moderation_permission,
		avatar: chat?.avatar
	};
}
async function getChatMembers(client, chatId, pageSize, pageToken, memberIdType) {
	const page_size = pageSize ? Math.max(1, Math.min(100, pageSize)) : 50;
	const res = await client.im.chatMembers.get({
		path: { chat_id: chatId },
		params: {
			page_size,
			page_token: pageToken,
			member_id_type: memberIdType ?? "open_id"
		}
	});
	assertFeishuApiSuccess(res);
	return {
		chat_id: chatId,
		has_more: res.data?.has_more,
		page_token: res.data?.page_token,
		members: res.data?.items?.map((item) => ({
			member_id: item.member_id,
			name: item.name,
			tenant_key: item.tenant_key,
			member_id_type: item.member_id_type
		})) ?? []
	};
}
async function assertFeishuChatMember(client, chatId, memberId, memberIdType = "open_id") {
	let pageToken;
	const seenPageTokens = /* @__PURE__ */ new Set();
	while (true) {
		const members = await getChatMembers(client, chatId, 100, pageToken, memberIdType);
		if (members.members.some((member) => member.member_id === memberId)) return;
		if (!members.has_more || !members.page_token) break;
		if (seenPageTokens.has(members.page_token)) throw new Error(`Feishu chat member pagination repeated token for chat ${chatId}`);
		seenPageTokens.add(members.page_token);
		pageToken = members.page_token;
	}
	throw new Error(`Member ${memberId} is not a member of chat ${chatId}`);
}
async function getFeishuMemberInfo(client, memberId, memberIdType = "open_id") {
	const res = await client.contact.user.get({
		path: { user_id: memberId },
		params: {
			user_id_type: memberIdType,
			department_id_type: "open_department_id"
		}
	});
	assertFeishuApiSuccess(res);
	const user = res.data?.user;
	return {
		member_id: memberId,
		member_id_type: memberIdType,
		open_id: user?.open_id,
		user_id: user?.user_id,
		union_id: user?.union_id,
		name: user?.name,
		en_name: user?.en_name,
		nickname: user?.nickname,
		email: user?.email,
		enterprise_email: user?.enterprise_email,
		mobile: user?.mobile,
		mobile_visible: user?.mobile_visible,
		status: user?.status,
		avatar: user?.avatar,
		department_ids: user?.department_ids,
		department_path: user?.department_path,
		leader_user_id: user?.leader_user_id,
		city: user?.city,
		country: user?.country,
		work_station: user?.work_station,
		join_time: user?.join_time,
		is_tenant_manager: user?.is_tenant_manager,
		employee_no: user?.employee_no,
		employee_type: user?.employee_type,
		description: user?.description,
		job_title: user?.job_title,
		geo: user?.geo
	};
}
function registerFeishuChatTools(api) {
	registerFeishuTool(api, {
		family: "chat",
		name: "feishu_chat",
		label: "Feishu Chat",
		description: "Feishu chat operations. Actions: members, info, member_info",
		parameters: Type.Object({
			action: Type.Enum(CHAT_ACTION_VALUES, {
				type: "string",
				description: "Action to run: members | info | member_info"
			}),
			chat_id: Type.Optional(Type.String({ description: "Chat ID (from URL or event payload)" })),
			member_id: Type.Optional(Type.String({ description: "Member ID for member_info lookups" })),
			page_size: optionalPositiveIntegerSchema({
				maximum: 100,
				description: "Page size (1-100, default 50)"
			}),
			page_token: Type.Optional(Type.String({ description: "Pagination token" })),
			member_id_type: Type.Optional(Type.Enum(MEMBER_ID_TYPE_VALUES, {
				type: "string",
				description: "Member ID type (default: open_id)"
			}))
		}),
		createExecute(ctx, cfg) {
			return async (p) => {
				const account = resolveFeishuToolAccount({
					cfg,
					defaultAccountId: ctx.agentAccountId,
					requiredTool: {
						family: "chat",
						label: "chat"
					}
				});
				const client = createFeishuClient(account);
				switch (p.action) {
					case "members":
					case "info":
					case "member_info": break;
					default: return feishuExternalToolResult({ error: `Unknown action: ${String(p.action)}` });
				}
				if (p.action === "member_info" && !p.member_id) return feishuExternalToolResult({ error: "member_id is required for action member_info" });
				if (!p.chat_id) return feishuExternalToolResult({ error: `chat_id is required for action ${p.action}` });
				const readContext = {
					cfg,
					account,
					ctx
				};
				const preliminary = resolveFeishuChatReadPreliminaryAuthorization({
					...readContext,
					chatId: p.chat_id
				});
				if (preliminary.decision === "deny") assertFeishuChatReadAllowed({
					...readContext,
					chatId: preliminary.chatId
				});
				const chat = await readFeishuChatInfoWithAuthorization({
					...readContext,
					preliminary
				}, (chatId) => getChatInfo(client, chatId));
				if (p.action === "info") return feishuExternalToolResult(chat);
				const authorization = authorizeFeishuChatMemberRead({
					...readContext,
					chatId: p.chat_id,
					chatType: resolveFeishuChatType(chat),
					memberId: p.action === "member_info" ? p.member_id : void 0,
					memberIdType: p.member_id_type
				});
				if (p.action === "members") return feishuExternalToolResult(authorization.kind === "direct" ? buildFeishuDirectChatMembers(authorization) : await getChatMembers(client, p.chat_id, readPositiveIntegerParam(p, "page_size", {
					max: 100,
					message: "page_size must be a positive integer between 1 and 100"
				}), p.page_token, p.member_id_type));
				if (authorization.kind === "group") {
					const memberIdType = p.member_id_type ?? "open_id";
					await assertFeishuChatMember(client, p.chat_id, p.member_id, memberIdType);
					return feishuExternalToolResult(await getFeishuMemberInfo(client, p.member_id, memberIdType));
				}
				return feishuExternalToolResult(await getFeishuMemberInfo(client, authorization.memberId, authorization.memberIdType));
			};
		},
		onError: (err) => feishuExternalToolResult({ error: formatFeishuApiError(err, { includeNestedErrorLogId: true }) })
	});
}
export { resolveCardNote as $, shouldSuppressFeishuTextForVoiceMedia as A, normalizeFeishuAllowEntry as At, normalizeFeishuCommandProbeBody as B, FEISHU_CARD_INTERACTION_VERSION as Bt, renderFeishuPresentationPayload as C, canEnumerateAllFeishuGroups as Ct, saveMessageResourceFeishu as D, readFeishuChatInfoWithAuthorization as Dt, withinCardTableLimit as E, isFeishuGroupReadEnabled as Et, sendCardFeishu as F, resolveFeishuGroupToolPolicy as Ft, isMentionForwardRequest as G, normalizeFeishuNativeMessageId as Gt, parseFeishuMessageEvent as H, decodeFeishuCardAction as Ht, sendMessageFeishu as I, resolveFeishuReplyPolicy as It, normalizeFeishuEventChatType as J, normalizeCommentFileType as Jt, normalizeMentions as K, resolveFeishuReplyTransport as Kt, sendStructuredCardFeishu as L, shouldIncludeFetchedGroupContextMessage as Lt, editMessageFeishu as M, resolveFeishuGroupConfig as Mt, getMessageFeishu as N, resolveFeishuGroupConversationIngressAccess as Nt, sendMediaFeishu as O, resolveFeishuChatReadPreliminaryAuthorization as Ot, listFeishuThreadMessages as P, resolveFeishuGroupSenderActivationIngressAccess as Pt, resolveCardHeader as Q, sendFeishuMessage as R, normalizeFeishuChatType as Rt, renderFeishuPresentationFallbackText as S, authorizeFeishuChatMemberRead as St, resolveFeishuRichReply as T, isFeishuGroupReadAllowed as Tt, projectFeishuCommandSource as U, createConfiguredFeishuClient as Ut, normalizeFeishuCommandProbeSource as V, createFeishuCardInteractionEnvelope as Vt, isFeishuBroadcastMention as W, assertFeishuApiSuccess as Wt, resolveFeishuSenderName as X, parsePostContent as Y, parseFeishuCommentTarget as Yt, buildFeishuMediaFallbackText as Z, consumeFeishuPresentationFallbackMarker as _, materializeFeishuPostMarkdownSoftBreaks as _t, getFeishuMemberInfo as a, unknownToolActionResult as at, markRenderedFeishuCard as b, visitFeishuMarkdown as bt, createFeishuReplyDeliveryResult as c, createCommentTypingReactionLifecycle as ct, shouldSendNoVisibleReplyFallback as d, formatFeishuApiError as dt, resolveFeishuIdentityHeaderTitle as et, FEISHU_PRESENTATION_CAPABILITIES as f, parseCommentContentElements as ft, buildFeishuPresentationFallback as g, chunkFeishuPostMarkdown as gt, buildFeishuPresentationCard as h, chunkFeishuMarkdown as ht, getChatMembers as i, feishuExternalToolResult as it, chunkFeishuCardMarkdown as j, resolveFeishuDmIngressAccess as jt, sendStickerFeishu as k, hasExplicitFeishuGroupConfig as kt, mergeFeishuReplyDeliveryResults as l, encodeQuery as lt, buildFeishuPayloadCard as m, resolveFeishuCardTemplate as mt, buildFeishuDirectChatMembers as n, registerFeishuDriveTools as nt, registerFeishuChatTools as o, resolveFeishuToolAccount as ot, assertFeishuCardWithinEnvelope as p, readNativeFeishuCardJson as pt, isFeishuGroupChatType as q, buildFeishuCommentTarget as qt, getChatInfo as r, registerFeishuTool as rt, createFeishuPartialReplyDeliveryError as s, cleanupAmbientCommentTypingReaction as st, assertFeishuChatMember as t, deliverCommentThreadText as tt, noVisibleFeishuReplyDelivery as u, extractFeishuApiErrorMeta as ut, feishuCardWithinTableLimit as v, parseFeishuMarkdown as vt, renderFeishuReplyPayload as w, canEnumerateAllFeishuPeers as wt, readNativeFeishuCard as x, assertFeishuChatReadAllowed as xt, isFeishuCardWithinEnvelope as y, shouldUseFeishuCard as yt, isFeishuSenderAuthoredContent as z, resolveFeishuChatType as zt };
