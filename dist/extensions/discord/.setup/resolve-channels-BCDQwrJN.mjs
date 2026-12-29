import { t as __exportAll } from "./rolldown-runtime-nwUcYXjP.mjs";
import { n as DiscordApiError, r as fetchDiscord, t as DISCORD_DIRECTORY_LOOKUP_TIMEOUT_MS } from "./api-Dom2CZKh.mjs";
import { C as isDiscordThreadChannelType, a as normalizeDiscordDisplaySlug, o as normalizeDiscordSlug } from "./allow-list-iTPSldk6.mjs";
import { n as listGuilds, t as listDiscordGuildChannels } from "./guilds-Bt79d62n.mjs";
import { n as parseDiscordAllowlistInput, r as resolveDiscordAllowlistToken, t as filterDiscordGuilds } from "./resolve-allowlist-common-CvOx5ulk.mjs";
// extensions/discord/src/resolve-channels.ts
var resolve_channels_exports = /* @__PURE__ */ __exportAll({ resolveDiscordChannelAllowlist: () => resolveDiscordChannelAllowlist });
async function listGuildChannels(token, fetcher, guildId) {
	return (await listDiscordGuildChannels(token, fetcher, guildId)).map((channel) => {
		const archived = channel.thread_metadata?.archived;
		return {
			id: typeof channel.id === "string" ? channel.id : "",
			name: typeof channel.name === "string" ? channel.name : "",
			guildId,
			type: channel.type,
			archived
		};
	}).filter((channel) => Boolean(channel.id) && Boolean(channel.name));
}
async function fetchChannel(token, fetcher, channelId) {
	let raw;
	try {
		raw = await fetchDiscord(`/channels/${channelId}`, token, fetcher, { timeoutMs: DISCORD_DIRECTORY_LOOKUP_TIMEOUT_MS });
	} catch (err) {
		if (err instanceof DiscordApiError && err.status === 403) return { status: "forbidden" };
		if (err instanceof DiscordApiError && err.status === 404) return { status: "not-found" };
		throw err;
	}
	if (!raw || typeof raw.guild_id !== "string" || typeof raw.id !== "string") return { status: "invalid" };
	return {
		status: "found",
		channel: {
			id: raw.id,
			name: typeof raw.name === "string" ? raw.name : "",
			guildId: raw.guild_id,
			type: raw.type
		}
	};
}
function preferActiveMatch(candidates) {
	const scored = candidates.map((channel) => {
		const isThread = isDiscordThreadChannelType(channel.type);
		return {
			channel,
			score: (Boolean(channel.archived) ? 0 : 2) + (isThread ? 0 : 1)
		};
	});
	scored.sort((a, b) => b.score - a.score);
	return scored[0]?.channel ?? candidates[0];
}
function resolvedChannelResult(input, channel, guildName) {
	return {
		input,
		resolved: true,
		guildId: channel.guildId,
		guildName,
		channelId: channel.id,
		channelName: channel.name,
		archived: channel.archived
	};
}
async function resolveDiscordChannelAllowlist(params) {
	const token = resolveDiscordAllowlistToken(params.token);
	if (!token) return params.entries.map((input) => ({
		input,
		resolved: false
	}));
	const fetcher = params.fetcher ?? fetch;
	const guilds = await listGuilds(token, fetcher, {
		allPages: params.entries.some((input) => Boolean(parseDiscordAllowlistInput(input, "channel").guild)),
		timeoutMs: DISCORD_DIRECTORY_LOOKUP_TIMEOUT_MS
	});
	const channelsByGuild = /* @__PURE__ */ new Map();
	const getChannels = (guildId) => {
		const existing = channelsByGuild.get(guildId);
		if (existing) return existing;
		const promise = listGuildChannels(token, fetcher, guildId);
		channelsByGuild.set(guildId, promise);
		return promise;
	};
	async function matchingChannels(guildId, query, matchId = false) {
		const channels = await getChannels(guildId);
		if (matchId && /^\d+$/.test(query)) {
			const ids = channels.filter((channel) => channel.id === query);
			if (ids.length) return ids;
		}
		const slug = normalizeDiscordDisplaySlug(query);
		if (!slug) return [];
		const matchSlug = normalizeDiscordSlug(query) === slug ? normalizeDiscordSlug : normalizeDiscordDisplaySlug;
		return channels.filter((channel) => matchSlug(channel.name) === slug);
	}
	const resolveEntry = async (input) => {
		const parsed = parseDiscordAllowlistInput(input, "channel");
		const unresolved = {
			input,
			resolved: false
		};
		const guildScoped = Boolean(parsed.guildId || parsed.guild);
		const matches = guildScoped ? filterDiscordGuilds(guilds, {
			allMatches: true,
			guildId: parsed.guildId,
			guildName: parsed.guild
		}) : [];
		if (matches.length > 1) return {
			...unresolved,
			ambiguousGuildIds: matches.map((match) => match.id),
			note: "multiple servers match; configure a server ID"
		};
		const scopedGuild = matches[0];
		if (parsed.guildOnly) {
			const guild = scopedGuild;
			return {
				input,
				resolved: Boolean(guild),
				guildId: guild ? guild.id : parsed.guildId,
				guildName: guild ? guild.name : parsed.guild
			};
		}
		if (parsed.id) {
			const channelId = parsed.id;
			const result = await fetchChannel(token, fetcher, channelId);
			if (result.status === "found") {
				const channel = result.channel;
				const guild = guilds.find((entry) => entry.id === channel.guildId);
				if (parsed.guildId && parsed.guildId !== channel.guildId) return {
					...unresolved,
					guildId: parsed.guildId,
					guildName: guilds.find((entry) => entry.id === parsed.guildId)?.name,
					channelId,
					channelName: channel.name,
					note: guild?.name ? `channel belongs to guild ${guild.name}` : "channel belongs to a different guild"
				};
				return resolvedChannelResult(input, channel, guild?.name);
			}
			if (result.status === "not-found" && parsed.guildId) {
				const guild = guilds.find((entry) => entry.id === parsed.guildId);
				const match = guild && preferActiveMatch(await matchingChannels(guild.id, channelId));
				if (match) return resolvedChannelResult(input, match, guild?.name);
			}
			return {
				...unresolved,
				guildId: parsed.guildId,
				channelId
			};
		}
		const guild = scopedGuild;
		const channelName = guildScoped ? parsed.name?.trim() : input.trim().replace(/^#/, "");
		if (guildScoped && (!guild || !channelName)) return {
			...unresolved,
			guildId: parsed.guildId,
			guildName: parsed.guild,
			channelName: channelName ?? parsed.name
		};
		if (!channelName) return {
			...unresolved,
			channelName
		};
		let candidates = [];
		for (const candidateGuild of guild ? [guild] : guilds) candidates = candidates.concat(await matchingChannels(candidateGuild.id, channelName, guildScoped));
		const match = preferActiveMatch(candidates);
		if (match) {
			const matchedGuild = guild ?? guilds.find((entry) => entry.id === match.guildId);
			return {
				...resolvedChannelResult(input, match, matchedGuild?.name),
				...!guildScoped ? { note: candidates.length > 1 && matchedGuild?.name ? `matched multiple; chose ${matchedGuild.name}` : void 0 } : {}
			};
		}
		return guild ? {
			...unresolved,
			guildId: guild.id,
			guildName: guild.name,
			channelName: parsed.name,
			note: `channel not found in guild ${guild.name}`
		} : {
			...unresolved,
			channelName
		};
	};
	const results = [];
	for (const input of params.entries) results.push(await resolveEntry(input));
	return results;
}
export { resolve_channels_exports as n, resolveDiscordChannelAllowlist as t };
