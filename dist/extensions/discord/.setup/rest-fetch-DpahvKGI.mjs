import { t as __exportAll } from "./rolldown-runtime-nwUcYXjP.mjs";
import { r as withValidatedDiscordProxy } from "./proxy-fetch-B8cK6FLQ.mjs";
import { formatErrorMessage } from "openclaw/plugin-sdk/error-runtime";
import { danger } from "openclaw/plugin-sdk/runtime-env";
import { normalizeLowercaseStringOrEmpty } from "openclaw/plugin-sdk/string-coerce-runtime";
import { createHttp1Agent, createHttp1EnvHttpProxyAgent, createHttp1ProxyAgent, resolveEnvHttpProxyAgentOptions, wrapFetchWithAbortSignal } from "openclaw/plugin-sdk/fetch-runtime";
import { resolvePinnedHostnameWithPolicy } from "openclaw/plugin-sdk/ssrf-runtime";
import { randomUUID } from "node:crypto";
import { captureHttpExchangeAsync, resolveEffectiveDebugProxyUrl } from "openclaw/plugin-sdk/proxy-capture";
import { resolveRequestUrl } from "openclaw/plugin-sdk/request-url";
import { fetchWithRuntimeDispatcher } from "openclaw/plugin-sdk/runtime-fetch";
import * as dns from "node:dns";
// extensions/discord/src/network-config.ts
const DISCORD_DNS_HOSTS = [
	"discord.com",
	"discord.gg",
	"gateway.discord.gg"
];
function isDiscordTransportHostname(hostname) {
	const normalized = normalizeLowercaseStringOrEmpty(hostname);
	return DISCORD_DNS_HOSTS.some((target) => normalized === target || normalized.endsWith(`.${target}`));
}
function createDiscordDnsLookup() {
	return (hostname, options, callback) => {
		if (!isDiscordTransportHostname(hostname)) return dns.lookup(hostname, options, callback);
		const lookupOptions = typeof options === "number" ? { family: options } : { ...options };
		if (lookupOptions.family === 4 || lookupOptions.family === 6) return dns.lookup(hostname, lookupOptions, callback);
		dns.lookup(hostname, {
			...lookupOptions,
			all: true
		}, (err, addresses) => {
			if (err) {
				callback(err, "", 4);
				return;
			}
			const reordered = addresses.length < 2 ? addresses : [...addresses.filter((entry) => entry.family === 4), ...addresses.filter((entry) => entry.family === 6)];
			if (lookupOptions.all === true) {
				callback(null, reordered);
				return;
			}
			const first = reordered[0];
			if (!first) {
				callback(/* @__PURE__ */ new Error("No Discord DNS addresses resolved"), "", 4);
				return;
			}
			callback(null, first.address, first.family);
		});
	};
}
function createDiscordEndpointDnsLookup(endpointHostname) {
	const normalizedEndpointHostname = normalizeLowercaseStringOrEmpty(endpointHostname);
	if (!normalizedEndpointHostname) throw new Error("Discord endpoint Gateway hostname is required");
	const policy = {
		allowedHostnames: [normalizedEndpointHostname],
		hostnameAllowlist: [normalizedEndpointHostname]
	};
	return (hostname, options, callback) => {
		resolvePinnedHostnameWithPolicy(hostname, { policy }).then((pinned) => pinned.lookup(pinned.hostname, options, callback), (error) => {
			callback(error instanceof Error ? error : new Error(String(error)), "", 4);
		});
	};
}
// extensions/discord/src/monitor/rest-fetch.ts
var rest_fetch_exports = /* @__PURE__ */ __exportAll({ resolveDiscordRestFetch: () => resolveDiscordRestFetch });
const discordDnsLookup = createDiscordDnsLookup();
function createDiscordRestFetchWithDispatcher(dispatcher) {
	return wrapFetchWithAbortSignal(((input, init) => fetchWithRuntimeDispatcher(input, {
		...init,
		dispatcher
	}).then((response) => {
		captureHttpExchangeAsync({
			url: resolveRequestUrl(input),
			method: init?.method ?? "GET",
			requestHeaders: init?.headers,
			requestBody: init?.body ?? null,
			response,
			flowId: randomUUID(),
			meta: { subsystem: "discord-rest" }
		}).catch(() => {});
		return response;
	})));
}
function resolveDiscordRestFetch(proxyUrl, runtime) {
	const effectiveProxyUrl = resolveEffectiveDebugProxyUrl(proxyUrl);
	if (effectiveProxyUrl) {
		const fetcher = withValidatedDiscordProxy(effectiveProxyUrl, runtime, (proxy) => createDiscordRestFetchWithDispatcher(createHttp1ProxyAgent({ uri: proxy })));
		if (!fetcher) return fetch;
		runtime.log?.("discord: rest proxy enabled");
		return fetcher;
	}
	let dispatcher;
	const envProxyOptions = resolveEnvHttpProxyAgentOptions();
	if (envProxyOptions) try {
		dispatcher = createHttp1EnvHttpProxyAgent({
			...envProxyOptions,
			connect: { lookup: discordDnsLookup }
		});
	} catch (err) {
		runtime.error?.(danger(`discord: env proxy unavailable for REST fetch; using direct dispatcher: ${formatErrorMessage(err)}`));
	}
	return createDiscordRestFetchWithDispatcher(dispatcher ?? createHttp1Agent({ connect: { lookup: discordDnsLookup } }));
}
export { createDiscordEndpointDnsLookup as i, rest_fetch_exports as n, createDiscordDnsLookup as r, resolveDiscordRestFetch as t };
