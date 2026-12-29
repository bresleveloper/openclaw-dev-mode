import { t as __exportAll } from "./rolldown-runtime-nwUcYXjP.mjs";
import { h as normalizeDiscordToken, l as resolveDiscordAccount } from "./accounts-DWnuqEiR.mjs";
import { t as DISCORD_DIRECTORY_LOOKUP_TIMEOUT_MS } from "./api-Dom2CZKh.mjs";
import { i as normalizeDiscordSnowflake, r as normalizeDiscordHandleKey } from "./target-parsing-B6Rp9gz0.mjs";
import { n as listGuilds, r as searchDiscordGuildMembers, t as listDiscordGuildChannels } from "./guilds-Bt79d62n.mjs";
import { a as normalizeDiscordDisplaySlug } from "./allow-list-iTPSldk6.mjs";
import { normalizeAccountId } from "openclaw/plugin-sdk/routing";
import { normalizeOptionalLowercaseString } from "openclaw/plugin-sdk/string-coerce-runtime";
import { pruneMapToMaxSize } from "openclaw/plugin-sdk/collection-runtime";
// extensions/discord/src/directory-cache-state.ts
const discordDirectoryCacheState = { handlesByAccount: /* @__PURE__ */ new Map() };
// extensions/discord/src/directory-cache.ts
const DISCORD_DIRECTORY_CACHE_MAX_ENTRIES = 4e3;
const DISCORD_DISCRIMINATOR_SUFFIX = /#\d{4}$/;
function ensureAccountCache(accountId) {
	const cacheKey = normalizeAccountId(accountId);
	const existing = discordDirectoryCacheState.handlesByAccount.get(cacheKey);
	if (existing) return existing;
	const created = /* @__PURE__ */ new Map();
	discordDirectoryCacheState.handlesByAccount.set(cacheKey, created);
	return created;
}
function setCacheEntry(cache, key, userId) {
	const previous = cache.get(key);
	cache.delete(key);
	cache.set(key, previous === void 0 || previous === userId ? userId : null);
	pruneMapToMaxSize(cache, DISCORD_DIRECTORY_CACHE_MAX_ENTRIES);
}
function rememberDiscordDirectoryUser(params) {
	const userId = normalizeDiscordSnowflake(params.userId);
	if (!userId) return;
	const cache = ensureAccountCache(params.accountId);
	for (const candidate of params.handles) {
		if (typeof candidate !== "string") continue;
		const handle = normalizeDiscordHandleKey(candidate);
		if (!handle) continue;
		setCacheEntry(cache, handle, userId);
		const withoutDiscriminator = handle.replace(DISCORD_DISCRIMINATOR_SUFFIX, "");
		if (withoutDiscriminator && withoutDiscriminator !== handle) setCacheEntry(cache, withoutDiscriminator, userId);
	}
}
function resolveDiscordDirectoryUserId(params) {
	const cache = discordDirectoryCacheState.handlesByAccount.get(normalizeAccountId(params.accountId));
	if (!cache) return;
	const handle = normalizeDiscordHandleKey(params.handle);
	if (!handle) return;
	return cache.get(handle) ?? void 0;
}
// extensions/discord/src/directory-live.ts
var directory_live_exports = /* @__PURE__ */ __exportAll({
	listDiscordDirectoryGroupsLive: () => listDiscordDirectoryGroupsLive,
	listDiscordDirectoryPeersLive: () => listDiscordDirectoryPeersLive
});
function resolveDiscordDirectoryAccess(params) {
	const account = resolveDiscordAccount({
		cfg: params.cfg,
		accountId: params.accountId
	});
	const token = normalizeDiscordToken(account.token, "channels.discord.token");
	if (!token) return null;
	return {
		token,
		query: normalizeOptionalLowercaseString(params.query) ?? "",
		accountId: account.accountId
	};
}
async function listDiscordDirectoryLive(params, kind) {
	const access = resolveDiscordDirectoryAccess(params);
	if (!access || kind === "user" && !access.query) return [];
	const { token, query, accountId } = access;
	const channelQuery = normalizeDiscordDisplaySlug(query);
	const guilds = await listGuilds(token, fetch, { timeoutMs: DISCORD_DIRECTORY_LOOKUP_TIMEOUT_MS });
	const rows = [];
	const seenUserIds = /* @__PURE__ */ new Set();
	const limit = kind === "user" && typeof params.limit === "number" && params.limit > 0 ? params.limit : 25;
	for (const guild of guilds) {
		if (!guild.id || !guild.name) continue;
		if (kind === "group") {
			const channels = await listDiscordGuildChannels(token, fetch, guild.id);
			for (const channel of channels) {
				const name = channel.name?.trim();
				if (!name) continue;
				const id = `channel:${channel.id}`;
				const byId = query === channel.id || query === id;
				if (channelQuery && !byId && !normalizeDiscordDisplaySlug(name).includes(channelQuery)) continue;
				rows.push({
					kind: "group",
					id,
					name,
					handle: `#${name}`,
					raw: channel
				});
				if (typeof params.limit === "number" && params.limit > 0 && rows.length >= params.limit) return rows;
			}
		} else {
			const members = await searchDiscordGuildMembers(token, fetch, guild.id, query, Math.min(limit, 100));
			for (const member of members) {
				const user = member.user;
				if (!user?.id) continue;
				rememberDiscordDirectoryUser({
					accountId,
					userId: user.id,
					handles: [
						user.username,
						user.global_name,
						member.nick,
						user.username ? `@${user.username}` : null
					]
				});
				if (seenUserIds.has(user.id)) continue;
				seenUserIds.add(user.id);
				const name = member.nick?.trim() || user.global_name?.trim() || user.username?.trim();
				rows.push({
					kind: "user",
					id: `user:${user.id}`,
					name: name || void 0,
					handle: user.username ? `@${user.username}` : void 0,
					rank: user.bot ? 0 : 1,
					raw: member
				});
				if (rows.length >= limit) return rows;
			}
		}
	}
	return rows;
}
function listDiscordDirectoryGroupsLive(params) {
	return listDiscordDirectoryLive(params, "group");
}
function listDiscordDirectoryPeersLive(params) {
	return listDiscordDirectoryLive(params, "user");
}
export { resolveDiscordDirectoryUserId as a, rememberDiscordDirectoryUser as i, listDiscordDirectoryGroupsLive as n, listDiscordDirectoryPeersLive as r, directory_live_exports as t };
