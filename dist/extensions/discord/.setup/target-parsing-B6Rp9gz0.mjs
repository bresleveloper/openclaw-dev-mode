import { t as DiscordError } from "./rest-errors-DRzhUqce.mjs";
import { collectErrorGraphCandidates } from "openclaw/plugin-sdk/error-runtime";
import { normalizeOptionalString, normalizeOptionalStringifiedId } from "openclaw/plugin-sdk/string-coerce-runtime";
import { RESTJSONErrorCodes } from "discord-api-types/v10";
import { expectDefined } from "openclaw/plugin-sdk/expect-runtime";
import { buildMessagingTarget, parseMentionPrefixOrAtUserTarget, requireTargetKind } from "openclaw/plugin-sdk/channel-targets";
// extensions/discord/src/send.types.ts
var DiscordSendError = class extends Error {
	constructor(message, opts) {
		super(message);
		this.name = "DiscordSendError";
		Object.assign(this, opts);
	}
	toString() {
		return this.message;
	}
};
const DISCORD_MAX_EMOJI_BYTES = 262144;
const DISCORD_MAX_STICKER_BYTES = 524288;
const DISCORD_MAX_EVENT_COVER_BYTES = 8388608;
// extensions/discord/src/target-parsing.ts
function normalizeDiscordSnowflake(value) {
	const text = normalizeOptionalStringifiedId(value) ?? "";
	if (!/^\d+$/.test(text)) return null;
	return text;
}
function normalizeDiscordHandleKey(raw) {
	let handle = normalizeOptionalString(raw) ?? "";
	if (!handle) return null;
	if (handle.startsWith("@")) handle = normalizeOptionalString(handle.slice(1)) ?? "";
	if (!handle || /\s/.test(handle)) return null;
	return handle.toLowerCase();
}
function formatMention(params) {
	const userId = params.userId == null ? null : normalizeDiscordSnowflake(params.userId);
	const channelId = params.channelId == null ? null : normalizeDiscordSnowflake(params.channelId);
	const mentions = [userId ? `<@${userId}>` : null, channelId ? `<#${channelId}>` : null].filter((entry) => Boolean(entry));
	if (mentions.length !== 1) throw new Error("formatMention requires exactly one of userId or channelId");
	return expectDefined(mentions.at(0), "single Discord mention target");
}
function parseDiscordTarget(raw, options = {}) {
	const trimmed = raw.trim();
	if (!trimmed) return;
	const providerPrefix = /^discord:(channel|user):(.+)$/i.exec(trimmed);
	if (providerPrefix) {
		const kind = providerPrefix[1]?.toLowerCase();
		const id = providerPrefix[2]?.trim();
		if (kind && id) return buildMessagingTarget(kind, id, `${kind}:${id}`);
	}
	const userTarget = parseMentionPrefixOrAtUserTarget({
		raw: trimmed,
		mentionPattern: /^<@!?(\d+)>$/,
		prefixes: [
			{
				prefix: "user:",
				kind: "user"
			},
			{
				prefix: "channel:",
				kind: "channel"
			},
			{
				prefix: "discord:",
				kind: "user"
			}
		],
		atUserPattern: /^\d+$/,
		atUserErrorMessage: "Discord DMs require a user id (use user:<id> or a <@id> mention)"
	});
	if (userTarget) return userTarget;
	if (/^\d+$/.test(trimmed)) {
		if (options.defaultKind) return buildMessagingTarget(options.defaultKind, trimmed, trimmed);
		throw new Error(options.ambiguousMessage ?? `Ambiguous Discord recipient "${trimmed}". For DMs use "user:${trimmed}" or "<@${trimmed}>"; for channels use "channel:${trimmed}".`);
	}
	return buildMessagingTarget("channel", trimmed, trimmed);
}
const DISCORD_USERNAME_REGEX = /^@?[a-z0-9_.]{2,32}$/i;
function resolveDiscordDirectTarget(params) {
	let target;
	try {
		target = parseDiscordTarget(params.senderId, { defaultKind: "user" });
	} catch {
		target = void 0;
	}
	if (target?.kind === "user" && /^\d+$/.test(target.id)) return {
		kind: "direct",
		to: `user:${target.id}`
	};
	const handle = params.senderId.trim();
	return DISCORD_USERNAME_REGEX.test(handle) ? {
		kind: "unreachable",
		reason: `Discord bots cannot open a DM with ${handle} by username; link the numeric Discord user ID.`
	} : void 0;
}
const DISCORD_DIRECT_SEND_REFUSALS = {
	[RESTJSONErrorCodes.CannotSendMessagesToThisUser]: "Discord won't let this bot message you. Allow direct messages from members of a server you share with the bot, or unblock it.",
	[RESTJSONErrorCodes.CannotSendMessagesToThisUserDueToHavingNoMutualGuilds]: "Discord won't let this bot message you because you don't share a server with it. Join a server the bot is in.",
	[RESTJSONErrorCodes.UnknownUser]: "Discord has no user with this ID. Link the numeric Discord user ID."
};
function describeDiscordDirectSendFailure(params) {
	for (const candidate of collectErrorGraphCandidates(params.error, (current) => [current.cause, current.error])) {
		const reason = (candidate instanceof DiscordError || candidate instanceof DiscordSendError) && candidate.discordCode !== void 0 ? DISCORD_DIRECT_SEND_REFUSALS[candidate.discordCode] : void 0;
		if (reason) return reason;
	}
}
function resolveDiscordChannelId(raw) {
	const target = parseDiscordTarget(raw, { defaultKind: "channel" });
	return requireTargetKind({
		platform: "Discord",
		target,
		kind: "channel"
	});
}
export { parseDiscordTarget as a, DISCORD_MAX_EMOJI_BYTES as c, DiscordSendError as d, normalizeDiscordSnowflake as i, DISCORD_MAX_EVENT_COVER_BYTES as l, formatMention as n, resolveDiscordChannelId as o, normalizeDiscordHandleKey as r, resolveDiscordDirectTarget as s, describeDiscordDirectSendFailure as t, DISCORD_MAX_STICKER_BYTES as u };
