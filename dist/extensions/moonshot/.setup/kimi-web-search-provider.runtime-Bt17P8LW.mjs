import { MOONSHOT_BASE_URL, MOONSHOT_CN_BASE_URL, isNativeMoonshotBaseUrl } from "../provider-policy-api.js";
import "../provider-catalog.js";
import { asNonArrayRecord, normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
import { sha256Hex } from "openclaw/plugin-sdk/node-crypto-runtime";
import { DEFAULT_SEARCH_COUNT, buildSearchCacheKey, buildUnsupportedSearchFilterResponse, externalContentStamp, mergeScopedSearchConfig, readCachedSearchPayload, readWebSearchApiKey, readWebSearchQueryAndCount, resolveProviderWebSearchPluginConfig, resolveSearchCacheTtlMs, resolveSearchCount, resolveSearchTimeoutSeconds, resolveSiteName, setProviderWebSearchPluginConfigValue, withTrustedWebSearchEndpoint, wrapWebContent, writeCachedSearchPayload } from "openclaw/plugin-sdk/provider-web-search";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
		key = keys[i];
		if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
			get: ((k) => from[k]).bind(null, key),
			enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
		});
	}
	return to;
};
var __reExport = (target, mod, secondTarget) => (__copyProps(target, mod, "default"), secondTarget && __copyProps(secondTarget, mod, "default"));
// packages/ai/src/providers/google-vertex-endpoint.ts
const fixedHosts = /* @__PURE__ */ new Map([
	["global", "aiplatform.googleapis.com"],
	["us", "aiplatform.us.rep.googleapis.com"],
	["eu", "aiplatform.eu.rep.googleapis.com"]
]);
const regionalSuffix = "-aiplatform.googleapis.com";
new Set(fixedHosts.values());
function resolveGoogleVertexOrigin(region) {
	return "https://" + (fixedHosts.get(region) ?? region + regionalSuffix);
}
// \0openclaw:bundled-sdk:openclaw/plugin-sdk/provider-http
var provider_http_exports = /* @__PURE__ */ __exportAll({ resolveGoogleVertexOrigin: () => resolveGoogleVertexOrigin });
import * as import_openclaw_plugin_sdk_provider_http from "openclaw/plugin-sdk/provider-http";
__reExport(provider_http_exports, import_openclaw_plugin_sdk_provider_http);
// extensions/moonshot/src/kimi-web-search-provider.runtime.ts
const DEFAULT_KIMI_BASE_URL = MOONSHOT_BASE_URL;
function resolveKimiBaseUrl(kimi, openClawConfig) {
	const explicitBaseUrl = normalizeOptionalString(kimi?.baseUrl);
	if (explicitBaseUrl) return (0, provider_http_exports.normalizeBaseUrl)(explicitBaseUrl) || DEFAULT_KIMI_BASE_URL;
	const moonshotBaseUrl = openClawConfig?.models?.providers?.moonshot?.baseUrl;
	if (typeof moonshotBaseUrl === "string") {
		const normalizedMoonshotBaseUrl = (0, provider_http_exports.normalizeBaseUrl)(moonshotBaseUrl);
		if (normalizedMoonshotBaseUrl && isNativeMoonshotBaseUrl(normalizedMoonshotBaseUrl)) return normalizedMoonshotBaseUrl;
	}
	return DEFAULT_KIMI_BASE_URL;
}
async function executeKimiWebSearchProviderTool(ctx, args, opts) {
	opts?.signal?.throwIfAborted();
	const searchConfig = mergeScopedSearchConfig(ctx.searchConfig, "kimi", resolveProviderWebSearchPluginConfig(ctx.config, "moonshot"));
	const unsupportedResponse = buildUnsupportedSearchFilterResponse(args, "kimi");
	if (unsupportedResponse) return unsupportedResponse;
	const kimiConfig = asNonArrayRecord(searchConfig?.kimi);
	const apiKey = readWebSearchApiKey(kimiConfig.apiKey, "plugins.entries.moonshot.config.webSearch.apiKey", ["KIMI_API_KEY", "MOONSHOT_API_KEY"]);
	if (!apiKey) return {
		error: "missing_kimi_api_key",
		message: "web_search (kimi) needs a Moonshot API key. Set KIMI_API_KEY or MOONSHOT_API_KEY in the Gateway environment, or configure plugins.entries.moonshot.config.webSearch.apiKey. If you do not want to configure a search API key, use web_fetch for a specific URL or the browser tool for interactive pages.",
		docs: "https://docs.openclaw.ai/tools/web"
	};
	const { query, count: requestedCount } = readWebSearchQueryAndCount(args, searchConfig);
	const count = resolveSearchCount(requestedCount, DEFAULT_SEARCH_COUNT);
	const baseUrl = resolveKimiBaseUrl(kimiConfig, ctx.config);
	const cacheKey = buildSearchCacheKey([
		"kimi",
		sha256Hex(apiKey),
		query,
		baseUrl,
		count
	]);
	const cacheTtlMs = resolveSearchCacheTtlMs(searchConfig);
	const cached = readCachedSearchPayload(cacheKey, cacheTtlMs);
	if (cached) return cached;
	const start = Date.now();
	const timeoutSeconds = resolveSearchTimeoutSeconds(searchConfig);
	const signal = opts?.signal;
	const results = await withTrustedWebSearchEndpoint({
		url: `${baseUrl}/tools/search`,
		timeoutSeconds,
		signal,
		init: {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${apiKey}`
			},
			body: JSON.stringify({
				text_query: query,
				limit: count
			})
		}
	}, async (res) => {
		if (!res.ok) throw await (0, provider_http_exports.createProviderHttpError)(res, "Kimi API error");
		const data = await (0, provider_http_exports.readProviderJsonObjectResponse)(res, "Kimi API error");
		if (!Array.isArray(data.search_results)) throw new Error("Kimi API error: malformed JSON response");
		return data.search_results.slice(0, count).map((entry) => {
			const result = asNonArrayRecord(entry);
			const title = normalizeOptionalString(result.title);
			const url = normalizeOptionalString(result.url) ?? "";
			const description = normalizeOptionalString(result.snippet);
			const date = normalizeOptionalString(result.date);
			return {
				title: title ? wrapWebContent(title, "web_search") : "",
				url,
				description: description ? wrapWebContent(description, "web_search") : "",
				published: date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : void 0,
				siteName: resolveSiteName(url) || void 0
			};
		});
	});
	opts?.signal?.throwIfAborted();
	const payload = {
		query,
		provider: "kimi",
		count: results.length,
		tookMs: Date.now() - start,
		externalContent: externalContentStamp("kimi"),
		results
	};
	writeCachedSearchPayload(cacheKey, payload, cacheTtlMs);
	return payload;
}
async function runKimiSearchProviderSetup(ctx) {
	const existingPluginConfig = resolveProviderWebSearchPluginConfig(ctx.config, "moonshot");
	const normalizedBaseUrl = (0, provider_http_exports.normalizeBaseUrl)(normalizeOptionalString(existingPluginConfig?.baseUrl));
	const isCustomBaseUrl = normalizedBaseUrl && !isNativeMoonshotBaseUrl(normalizedBaseUrl);
	const regionOptions = [];
	if (isCustomBaseUrl) regionOptions.push({
		value: normalizedBaseUrl,
		label: `Keep current (${normalizedBaseUrl})`,
		hint: "custom endpoint"
	});
	regionOptions.push({
		value: MOONSHOT_BASE_URL,
		label: "Moonshot API key (.ai)",
		hint: "api.moonshot.ai"
	}, {
		value: MOONSHOT_CN_BASE_URL,
		label: "Moonshot API key (.cn)",
		hint: "api.moonshot.cn"
	});
	const baseUrl = await ctx.prompter.select({
		message: "Kimi API region",
		options: regionOptions,
		initialValue: normalizedBaseUrl || "https://api.moonshot.ai/v1"
	});
	const next = { ...ctx.config };
	setProviderWebSearchPluginConfigValue(next, "moonshot", "baseUrl", baseUrl);
	return next;
}
export { executeKimiWebSearchProviderTool, runKimiSearchProviderSetup };
