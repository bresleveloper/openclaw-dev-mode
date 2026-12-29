import { r as fetchDiscord, t as DISCORD_DIRECTORY_LOOKUP_TIMEOUT_MS } from "./api-Dom2CZKh.mjs";
import { o as normalizeDiscordSlug } from "./allow-list-iTPSldk6.mjs";
// extensions/discord/src/guilds.ts
function listDiscordGuildChannels(token, fetcher, guildId) {
	return fetchDiscord(`/guilds/${guildId}/channels`, token, fetcher, { timeoutMs: DISCORD_DIRECTORY_LOOKUP_TIMEOUT_MS });
}
function searchDiscordGuildMembers(token, fetcher, guildId, query, limit) {
	const params = new URLSearchParams({
		query,
		limit: String(limit)
	});
	return fetchDiscord(`/guilds/${guildId}/members/search?${params.toString()}`, token, fetcher, { timeoutMs: DISCORD_DIRECTORY_LOOKUP_TIMEOUT_MS });
}
async function listGuilds(token, fetcher, options) {
	const guilds = [];
	let after;
	for (;;) {
		const page = await fetchDiscord(after ? `/users/@me/guilds?after=${encodeURIComponent(after)}` : "/users/@me/guilds", token, fetcher, options);
		for (const guild of page) if (typeof guild.id === "string" && typeof guild.name === "string") guilds.push({
			id: guild.id,
			name: guild.name,
			slug: normalizeDiscordSlug(guild.name)
		});
		if (!options?.allPages || page.length < 200) return guilds;
		const cursor = page.at(-1)?.id;
		if (!cursor || cursor === after) throw new Error("Discord returned an incomplete server directory.");
		after = cursor;
	}
}
export { listGuilds as n, searchDiscordGuildMembers as r, listDiscordGuildChannels as t };
