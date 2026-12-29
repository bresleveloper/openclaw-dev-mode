import { c as resolveDefaultDiscordAccountId } from "./accounts-DWnuqEiR.mjs";
import { resolveCommandOwnerEntries } from "openclaw/plugin-sdk/channel-config-helpers";
// extensions/discord/src/command-owners.ts
function resolveDiscordCommandOwnerEntries(cfg, accountId) {
	const entries = resolveCommandOwnerEntries({
		cfg,
		channelId: "discord",
		accountId: accountId ?? resolveDefaultDiscordAccountId(cfg)
	}).map((entry) => entry.trim()).filter((entry) => entry && (/^(discord|user|pk):/i.test(entry) || !entry.includes(":")));
	return entries.length > 0 ? entries : void 0;
}
function resolveDiscordCommandOwnerAllowFrom(cfg, accountId) {
	return resolveDiscordCommandOwnerEntries(cfg, accountId)?.map((entry) => entry.replace(/^discord:/i, "").trim()).filter(Boolean);
}
export { resolveDiscordCommandOwnerEntries as n, resolveDiscordCommandOwnerAllowFrom as t };
