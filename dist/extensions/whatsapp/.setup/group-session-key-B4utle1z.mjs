import { a as resolveWhatsAppAccount } from "./accounts-1TxWaTWJ.mjs";
import { r as normalizeWhatsAppIngressPhone } from "./phone-identity-DogjNAdX.mjs";
import { c as normalizeWhatsAppTarget, t as isWhatsAppGroupJid } from "./normalize-target-BxCHhEuZ.mjs";
import { i as getWhatsAppRuntime } from "./runtime-C5kM4SuW.mjs";
import { n as isSelfChatMode, r as jidToE164 } from "./targets-runtime-ojhmFFN1.mjs";
import { M as getSenderIdentity, j as getSelfIdentity } from "./auth-store-D0q3N0tV.mjs";
import { normalizeE164 } from "openclaw/plugin-sdk/text-utility-runtime";
import { createPluginRuntimeStore } from "openclaw/plugin-sdk/runtime-store";
import { formatMediaPlaceholderText } from "openclaw/plugin-sdk/channel-inbound";
import { createChannelApprovalAuth } from "openclaw/plugin-sdk/approval-auth-runtime";
import { resolveChannelGroupPolicy, resolveChannelGroupRequireMention } from "openclaw/plugin-sdk/channel-policy";
import { resolveDefaultGroupPolicy, resolveOpenProviderRuntimeGroupPolicy } from "openclaw/plugin-sdk/runtime-group-policy";
import { resolveGroupSessionKey } from "openclaw/plugin-sdk/session-store-runtime";
import { DEFAULT_ACCOUNT_ID, normalizeAccountId, resolveThreadSessionKeys } from "openclaw/plugin-sdk/routing";
import { isHostedLidUser, isHostedPnUser, isLidUser, isPnUser } from "baileys";
import { pruneMapToMaxSize } from "openclaw/plugin-sdk/collection-runtime";
// extensions/whatsapp/src/inbound/group-conversation.ts
function resolveWhatsAppGroupConversationId(conversationId) {
	return resolveGroupSessionKey({
		From: conversationId,
		ChatType: "group",
		Provider: "whatsapp"
	})?.id ?? conversationId;
}
// extensions/whatsapp/src/inbound-policy.ts
function resolveWhatsAppInboundPolicy(params) {
	const account = resolveWhatsAppAccount({
		cfg: params.cfg,
		accountId: params.accountId
	});
	const configuredAllowFrom = account.allowFrom ?? [];
	const dmPolicy = account.dmPolicy ?? "pairing";
	const dmAllowFrom = configuredAllowFrom.length > 0 ? configuredAllowFrom : params.selfE164 ? [params.selfE164] : [];
	const groupAllowFrom = account.groupAllowFrom?.length ? account.groupAllowFrom : configuredAllowFrom;
	const defaultGroupPolicy = resolveDefaultGroupPolicy(params.cfg);
	const { groupPolicy, providerMissingFallbackApplied } = resolveOpenProviderRuntimeGroupPolicy({
		providerConfigPresent: params.cfg.channels?.whatsapp !== void 0,
		groupPolicy: account.groupPolicy,
		defaultGroupPolicy
	});
	const resolvedGroupCfg = { channels: { whatsapp: {
		groupPolicy,
		groups: account.groups
	} } };
	const isSamePhone = (value) => value != null && value === params.selfE164;
	return {
		account,
		dmPolicy,
		groupPolicy,
		configuredAllowFrom,
		dmAllowFrom,
		groupAllowFrom,
		isSelfChat: account.selfChatMode ?? isSelfChatMode(params.selfE164, configuredAllowFrom),
		providerMissingFallbackApplied,
		isSamePhone,
		resolveConversationGroupPolicy: (conversationId) => resolveChannelGroupPolicy({
			cfg: resolvedGroupCfg,
			channel: "whatsapp",
			groupId: resolveWhatsAppGroupConversationId(conversationId),
			hasGroupAllowFrom: groupAllowFrom.length > 0
		}),
		resolveConversationRequireMention: (conversationId) => resolveChannelGroupRequireMention({
			cfg: resolvedGroupCfg,
			channel: "whatsapp",
			groupId: resolveWhatsAppGroupConversationId(conversationId)
		})
	};
}
async function resolveWhatsAppIngressAccess(params) {
	return await getWhatsAppRuntime().channel.inbound.ingress.resolveStable({
		channelId: "whatsapp",
		accountId: params.policy.account.accountId,
		identity: {
			key: "whatsapp-sender-phone",
			authentication: "verified",
			normalize: normalizeWhatsAppIngressPhone,
			sensitivity: "pii",
			entryIdPrefix: "whatsapp-entry"
		},
		cfg: params.cfg,
		useDefaultPairingStore: true,
		subject: { stableId: params.senderId ?? "" },
		conversation: {
			kind: params.isGroup ? "group" : "direct",
			id: params.conversationId
		},
		contextBinding: params.contextBinding,
		dmPolicy: params.policy.dmPolicy,
		groupPolicy: params.policy.groupPolicy,
		policy: { groupAllowFromFallbackToAllowFrom: false },
		providerMissingFallbackApplied: params.policy.providerMissingFallbackApplied,
		allowFrom: !params.isGroup && params.policy.account.selfChatMode !== false && params.senderId && params.policy.isSamePhone(params.senderId) ? [...params.policy.dmAllowFrom, params.senderId] : params.policy.dmAllowFrom,
		groupAllowFrom: params.policy.groupAllowFrom,
		command: params.includeCommand === true ? {} : void 0
	});
}
async function resolveWhatsAppCommandAuthorized(params) {
	const self = getSelfIdentity(params.msg, params.authDir);
	const admission = params.msg.admission;
	const policy = params.policy ?? resolveWhatsAppInboundPolicy({
		cfg: params.cfg,
		accountId: admission.accountId,
		selfE164: self.e164 ?? null
	});
	const isGroup = admission.conversation.kind === "group";
	const sender = getSenderIdentity(params.msg, params.authDir);
	const dmSender = sender.e164 ?? admission.conversation.id;
	const groupSender = sender.e164 ?? "";
	if (!normalizeE164(isGroup ? groupSender : dmSender)) return false;
	return (await resolveWhatsAppIngressAccess({
		cfg: params.cfg,
		policy,
		isGroup,
		conversationId: admission.conversation.id,
		senderId: isGroup ? groupSender : dmSender,
		includeCommand: true
	})).commandAccess.authorized;
}
// extensions/whatsapp/src/approval-auth.ts
function normalizeWhatsAppApproverId(value) {
	const normalized = normalizeWhatsAppTarget(String(value));
	if (!normalized || normalized.endsWith("@g.us")) return;
	return normalized;
}
function normalizeWhatsAppApproverEntry(value) {
	return String(value).trim() === "*" ? "*" : normalizeWhatsAppApproverId(value);
}
const whatsappApproval = createChannelApprovalAuth({
	channelLabel: "WhatsApp",
	resolveInputs: ({ cfg, accountId }) => {
		return { allowFrom: resolveWhatsAppAccount({
			cfg,
			accountId
		}).allowFrom };
	},
	normalizeApprover: normalizeWhatsAppApproverEntry,
	normalizeSenderId: normalizeWhatsAppApproverId,
	isWildcardAuthorized: ({ purpose, approvers }) => purpose === "action" && approvers.includes("*")
});
const getWhatsAppApprovalApprovers = whatsappApproval.resolveApprovers;
function approvalConversation(input) {
	return input.conversationId ?? (input.request?.request.turnSourceChannel === "whatsapp" ? input.request.request.turnSourceTo ?? void 0 : void 0);
}
function groupDenial(input) {
	return {
		authorized: false,
		reason: `❌ You are not authorized to approve ${input.approvalKind} requests in this WhatsApp group. Ask an authorized group approver to review the pending request.`
	};
}
const whatsappApprovalAuth = {
	authorizeActorAction(input) {
		const conversationId = approvalConversation(input);
		return conversationId && isWhatsAppGroupJid(conversationId) ? groupDenial(input) : whatsappApproval.approvalAuth.authorizeActorAction(input);
	},
	async authorizeActorActionAsync(input) {
		const approver = whatsappApproval.approvalAuth.authorizeActorAction(input);
		const conversationId = approvalConversation(input);
		if (!approver.authorized || !conversationId || !isWhatsAppGroupJid(conversationId)) return approver;
		return (await resolveWhatsAppIngressAccess({
			cfg: input.cfg,
			policy: resolveWhatsAppInboundPolicy(input),
			isGroup: true,
			conversationId,
			senderId: input.senderId ? normalizeWhatsAppApproverId(input.senderId) : void 0
		})).senderAccess.decision === "allow" ? approver : groupDenial(input);
	}
};
// extensions/whatsapp/src/quoted-message.ts
const CACHE_TTL_MS = 6e5;
const cacheStore = createPluginRuntimeStore("WhatsApp quote cache not initialized");
function getCache() {
	let cache = cacheStore.tryGetRuntime();
	if (!cache) {
		cache = /* @__PURE__ */ new Map();
		cacheStore.setRuntime(cache);
	}
	return cache;
}
function makeCacheKey(accountId, remoteJid, messageId) {
	return `${accountId}:${remoteJid}:${messageId}`;
}
function cacheInboundMessageMeta(accountId, remoteJid, messageId, meta) {
	if (!accountId || !messageId || !remoteJid) return;
	const cache = getCache();
	pruneMapToMaxSize(cache, 499);
	cache.set(makeCacheKey(accountId, remoteJid, messageId), {
		meta,
		ts: Date.now()
	});
}
function lookupInboundMessageMeta(accountId, remoteJid, messageId) {
	return readCachedMessageMeta(makeCacheKey(accountId, remoteJid, messageId));
}
function cacheInboundMessageEdit(accountId, remoteJid, messageId, edit) {
	if (!edit) {
		getCache().delete(makeCacheKey(accountId, remoteJid, messageId));
		return;
	}
	cacheInboundMessageMeta(accountId, remoteJid, messageId, {
		...lookupInboundMessageMeta(accountId, remoteJid, messageId),
		...edit
	});
}
function readCachedMessageMeta(cacheKey) {
	const cache = getCache();
	const entry = cache.get(cacheKey);
	if (!entry) return;
	if (Date.now() - entry.ts > CACHE_TTL_MS) {
		cache.delete(cacheKey);
		return;
	}
	return entry.meta;
}
function normalizeComparableJid(jid) {
	return jid?.trim().replace(/:\d+/, "").toLowerCase() || void 0;
}
function isGroupJid(jid) {
	return Boolean(jid && jid.endsWith("@g.us"));
}
function areComparableE164sEqual(left, right) {
	const normalizedLeft = left?.trim();
	const normalizedRight = right?.trim();
	if (!normalizedLeft || !normalizedRight) return false;
	return normalizedLeft === normalizedRight;
}
function areComparableJidsEqual(left, right) {
	const normalizedLeft = normalizeComparableJid(left);
	const normalizedRight = normalizeComparableJid(right);
	if (!normalizedLeft || !normalizedRight) return false;
	if (normalizedLeft === normalizedRight) return true;
	const leftE164 = jidToE164(normalizedLeft);
	const rightE164 = jidToE164(normalizedRight);
	return Boolean(leftE164 && rightE164 && leftE164 === rightE164);
}
function matchesQuotedConversationTarget(targetJid, candidate) {
	if (areComparableJidsEqual(targetJid, candidate.remoteJid)) return true;
	if (isGroupJid(targetJid) || isGroupJid(candidate.remoteJid)) return false;
	return areComparableJidsEqual(targetJid, candidate.participant) || areComparableE164sEqual(jidToE164(targetJid) ?? void 0, candidate.participantE164);
}
function lookupInboundMessageMetaForTarget(accountId, targetJid, messageId) {
	if (!accountId || !messageId || !targetJid) return;
	const exact = lookupInboundMessageMeta(accountId, targetJid, messageId);
	if (exact) return {
		remoteJid: targetJid,
		...exact
	};
	const prefix = `${accountId}:`;
	const suffix = `:${messageId}`;
	let matched;
	for (const cacheKey of getCache().keys()) {
		if (!cacheKey.startsWith(prefix) || !cacheKey.endsWith(suffix)) continue;
		const remoteJid = cacheKey.slice(prefix.length, cacheKey.length - suffix.length);
		const meta = readCachedMessageMeta(cacheKey);
		if (!meta) continue;
		const candidate = {
			remoteJid,
			...meta
		};
		if (!matchesQuotedConversationTarget(targetJid, candidate)) continue;
		if (matched) return;
		matched = candidate;
	}
	return matched;
}
function buildQuotedMessageOptions(params) {
	const id = params.messageId?.trim();
	const quotedRemoteJid = params.remoteJid?.trim();
	const previewText = [params.messageText, formatMediaPlaceholderText(params.media ? [params.media] : [])].filter(Boolean).join("\n");
	if (!id || !quotedRemoteJid || !previewText) return;
	let remoteJid = quotedRemoteJid;
	const destinationJid = params.destinationJid?.trim();
	const requestedJid = params.requestedJid?.trim();
	const lookupTargetJid = params.lookupTargetJid?.trim();
	if (destinationJid && requestedJid && (quotedRemoteJid === requestedJid || lookupTargetJid === requestedJid)) {
		const destinationIsPn = isPnUser(destinationJid) || isHostedPnUser(destinationJid);
		const destinationIsLid = isLidUser(destinationJid) || isHostedLidUser(destinationJid);
		const quotedIsPn = isPnUser(quotedRemoteJid) || isHostedPnUser(quotedRemoteJid);
		const quotedIsLid = isLidUser(quotedRemoteJid) || isHostedLidUser(quotedRemoteJid);
		if (destinationIsPn && quotedIsLid || destinationIsLid && quotedIsPn) remoteJid = destinationJid;
	}
	return { quoted: {
		key: {
			remoteJid,
			id,
			fromMe: params.fromMe ?? false,
			participant: params.participant
		},
		message: { conversation: previewText }
	} };
}
// extensions/whatsapp/src/group-session-key.ts
function resolveWhatsAppGroupSessionKey(params) {
	const accountId = normalizeAccountId(params.accountId);
	if (accountId === DEFAULT_ACCOUNT_ID || !params.sessionKey.includes(":group:")) return params.sessionKey;
	return resolveThreadSessionKeys({
		baseSessionKey: params.sessionKey,
		threadId: `whatsapp-account-${accountId}`
	}).sessionKey;
}
function resolveWhatsAppGroupSessionRoute(route) {
	const sessionKey = resolveWhatsAppGroupSessionKey(route);
	if (sessionKey === route.sessionKey) return route;
	return {
		...route,
		sessionKey
	};
}
export { cacheInboundMessageMeta as a, getWhatsAppApprovalApprovers as c, resolveWhatsAppInboundPolicy as d, resolveWhatsAppIngressAccess as f, cacheInboundMessageEdit as i, whatsappApprovalAuth as l, resolveWhatsAppGroupSessionRoute as n, lookupInboundMessageMeta as o, resolveWhatsAppGroupConversationId as p, buildQuotedMessageOptions as r, lookupInboundMessageMetaForTarget as s, resolveWhatsAppGroupSessionKey as t, resolveWhatsAppCommandAuthorized as u };
