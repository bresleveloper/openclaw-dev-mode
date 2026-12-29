import { k as resolveDiscordMessageStickers } from "./transcripts-source-XrdnEwH5.mjs";
import { filterSupplementalContextItems } from "openclaw/plugin-sdk/security-runtime";
// extensions/discord/src/monitor/message-handler.history.ts
function createDiscordHistorySenderProvenance(params) {
	return Object.freeze({
		id: params.sender.id,
		name: params.sender.name,
		tag: params.sender.tag,
		memberRoleIds: Object.freeze([...params.memberRoleIds])
	});
}
function filterDiscordHistoryEntriesForContext(params) {
	if (params.mode === "all") return [...params.entries];
	return filterSupplementalContextItems({
		items: params.entries,
		mode: params.mode,
		kind: "history",
		isSenderAllowed: (entry) => Boolean(entry.senderProvenance) && params.isSenderAllowed(entry.senderProvenance)
	}).items;
}
function resolveDiscordHistoryMediaIds(message) {
	return [...(message.attachments ?? []).map((attachment) => `attachment:${attachment.id}`), ...resolveDiscordMessageStickers(message).map((sticker) => `sticker:${sticker.id}`)];
}
export { filterDiscordHistoryEntriesForContext as n, resolveDiscordHistoryMediaIds as r, createDiscordHistorySenderProvenance as t };
