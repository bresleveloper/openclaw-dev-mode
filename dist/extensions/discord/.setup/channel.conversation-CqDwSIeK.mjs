import { c as normalizeDiscordMessagingTarget } from "./send.receipt-N42OvzoG.mjs";
import { a as parseDiscordTarget } from "./target-parsing-B6Rp9gz0.mjs";
import { v as resolveDiscordCurrentConversationIdentity } from "./outbound-session-route-Dmz64S03.mjs";
import { normalizeLowercaseStringOrEmpty, normalizeOptionalString, normalizeOptionalStringifiedId } from "openclaw/plugin-sdk/string-coerce-runtime";
// extensions/discord/src/active-turn-thread-route.ts
const activeRoutes = /* @__PURE__ */ new Map();
function findSourceRoute(params) {
	const key = normalizeOptionalString(params.sessionKey ?? void 0);
	const sourceChannelId = normalizeOptionalString(params.sourceChannelId);
	const sourceMessageId = normalizeOptionalString(params.sourceMessageId);
	if (key && sourceChannelId && sourceMessageId) return Array.from(activeRoutes.get(key) ?? []).find((candidate) => sourceChannelId === candidate.sourceChannelId && sourceMessageId === candidate.sourceMessageId && (!candidate.accountId || !params.accountId || candidate.accountId === params.accountId));
}
function resolveDiscordAdoptedReplyThread(params) {
	return findSourceRoute(params)?.adoptedThreadId;
}
function beginDiscordActiveTurnThreadRoute(sessionKey, route) {
	const key = normalizeOptionalString(sessionKey);
	if (!key) return () => {};
	const routes = activeRoutes.get(key) ?? /* @__PURE__ */ new Set();
	routes.add(route);
	activeRoutes.set(key, routes);
	return () => {
		routes.delete(route);
		if (routes.size === 0 && activeRoutes.get(key) === routes) activeRoutes.delete(key);
	};
}
async function notifyDiscordActiveTurnThreadCreated(params) {
	const threadId = normalizeOptionalString(params.threadId);
	const route = findSourceRoute(params);
	if (!route || !threadId) return;
	route.adoptedThreadId = threadId;
	try {
		await route.onThreadAdopted(threadId);
	} catch (error) {
		route.onThreadAdoptionError?.(error);
	}
}
function notifyDiscordActiveTurnThreadReplyDelivered(params) {
	const key = normalizeOptionalString(params.sessionKey ?? void 0);
	const threadId = normalizeOptionalString(params.threadId);
	if (!key || !threadId) return false;
	const route = Array.from(activeRoutes.get(key) ?? []).find((candidate) => candidate.adoptedThreadId === threadId && (!candidate.accountId || !params.accountId || candidate.accountId === params.accountId));
	if (!route) return false;
	route.onThreadReplyDelivered?.(threadId);
	return true;
}
// extensions/discord/src/channel.conversation.ts
function resolveDiscordAttachedOutboundTarget(params) {
	if (params.threadId == null) return params.to;
	const threadId = normalizeOptionalStringifiedId(params.threadId) ?? "";
	return threadId ? `channel:${threadId}` : params.to;
}
function resolveDiscordConversationIdFromTargets(targets) {
	for (const raw of targets) {
		if (!raw) continue;
		try {
			const target = parseDiscordTarget(raw, { defaultKind: "channel" });
			if (target?.normalized) return target.normalized;
		} catch {}
	}
}
function parseDiscordParentChannelFromSessionKey(raw) {
	const match = normalizeLowercaseStringOrEmpty(raw).match(/(?:^|:)channel:([^:]+)$/);
	return match?.[1] ? `channel:${match[1]}` : void 0;
}
function resolveDiscordCommandConversation(params) {
	const threadConversation = resolveDiscordThreadConversationRef(params);
	if (threadConversation) return threadConversation;
	const conversationId = resolveDiscordCurrentConversationIdentity({
		from: params.from,
		chatType: params.chatType,
		originatingTo: params.originatingTo,
		commandTo: params.commandTo,
		fallbackTo: params.fallbackTo
	});
	return conversationId ? { conversationId } : null;
}
function resolveDiscordThreadConversationRef(params) {
	const threadId = normalizeOptionalStringifiedId(params.threadId);
	if (!threadId) return null;
	const targets = [
		params.originatingTo ?? params.to,
		params.commandTo,
		params.fallbackTo ?? params.conversationId
	];
	const parentConversationId = normalizeDiscordMessagingTarget(normalizeOptionalStringifiedId(params.threadParentId) ?? "") || parseDiscordParentChannelFromSessionKey(params.parentSessionKey) || resolveDiscordConversationIdFromTargets(targets);
	return {
		conversationId: threadId,
		...parentConversationId && parentConversationId !== threadId ? { parentConversationId } : {}
	};
}
function resolveDiscordInboundConversation(params) {
	const threadConversation = resolveDiscordThreadConversationRef({
		to: params.to,
		conversationId: params.conversationId,
		threadId: params.threadId,
		threadParentId: params.threadParentId
	});
	if (threadConversation) return threadConversation;
	const conversationId = resolveDiscordCurrentConversationIdentity({
		from: params.from,
		chatType: params.isGroup ? "group" : "direct",
		originatingTo: params.to,
		fallbackTo: params.conversationId
	});
	return conversationId ? { conversationId } : null;
}
export { notifyDiscordActiveTurnThreadCreated as a, beginDiscordActiveTurnThreadRoute as i, resolveDiscordCommandConversation as n, notifyDiscordActiveTurnThreadReplyDelivered as o, resolveDiscordInboundConversation as r, resolveDiscordAdoptedReplyThread as s, resolveDiscordAttachedOutboundTarget as t };
