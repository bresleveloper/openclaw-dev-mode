import { resolveDeepSeekModelKeyFallback } from "./model-credential.js";
import { createHash } from "node:crypto";
import { DEFAULT_SEARCH_COUNT, MAX_SEARCH_COUNT, buildSearchCacheKey, mergeScopedSearchConfig, postTrustedWebToolsJson, readCachedSearchPayload, readConfiguredSecretString, readPositiveIntegerParam, readProviderEnvValue, readStringParam, resolveProviderWebSearchPluginConfig, resolveSearchCacheTtlMs, resolveSearchCount, resolveSearchTimeoutSeconds, writeCachedSearchPayload } from "openclaw/plugin-sdk/provider-web-search";
import { asNonArrayRecord, normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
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
// extensions/deepseek/web-search-provider.runtime.ts
const SEARCH_URL = "https://api.deepseek.com/v1/tools/search";
async function executeDeepSeekSearch(ctx, args, signal) {
	signal?.throwIfAborted();
	const query = readStringParam(args, "query", { required: true });
	if (Array.from(query).length > 128) return {
		error: "invalid_query",
		message: "DeepSeek search queries must contain 1 to 128 Unicode characters. Shorten the query; it has not been sent."
	};
	const unsupported = [
		"country",
		"language",
		"freshness",
		"date_after",
		"date_before",
		"search_lang",
		"ui_lang",
		"domain_filter",
		"max_tokens",
		"max_tokens_per_page"
	].find((key) => args[key] !== void 0);
	if (unsupported) return {
		error: "unsupported_filter",
		message: `DeepSeek does not support the ${unsupported} parameter. Put site:, -site:, lang:, after:, or before: operators directly in query instead.`
	};
	const searchConfig = mergeScopedSearchConfig(ctx.searchConfig, "deepseek", resolveProviderWebSearchPluginConfig(ctx.config, "deepseek"));
	const deepseek = asNonArrayRecord(searchConfig?.deepseek);
	const modelKey = resolveDeepSeekModelKeyFallback(ctx.config);
	const apiKey = readConfiguredSecretString(deepseek.apiKey, "plugins.entries.deepseek.config.webSearch.apiKey") ?? readProviderEnvValue(["DEEPSEEK_API_KEY"]) ?? (modelKey ? readConfiguredSecretString(modelKey.value, modelKey.path) : void 0);
	if (!apiKey) return {
		error: "missing_deepseek_api_key",
		message: "web_search (deepseek) needs a DeepSeek API key. Configure plugins.entries.deepseek.config.webSearch.apiKey or set DEEPSEEK_API_KEY; for chat, DEEPSEEK_API_KEY outranks models.providers.deepseek.apiKey unless models.providers.deepseek.auth is \"api-key\". models.providers.deepseek.apiKey is reused only while that provider and its models use https://api.deepseek.com. Use web_fetch for a specific URL if you do not want to configure search.",
		docs: "https://docs.openclaw.ai/providers/deepseek#web-search"
	};
	const count = resolveSearchCount(readPositiveIntegerParam(args, "count", {
		max: MAX_SEARCH_COUNT,
		message: "count must be an integer from 1 to 10."
	}) ?? searchConfig?.maxResults, DEFAULT_SEARCH_COUNT);
	const credentialScope = createHash("sha256").update(apiKey).digest("hex");
	const cacheKey = buildSearchCacheKey(["deepseek", JSON.stringify([
		query,
		count,
		credentialScope
	])]);
	const ttlMs = resolveSearchCacheTtlMs(searchConfig);
	const cached = readCachedSearchPayload(cacheKey, ttlMs);
	if (cached) return cached;
	const start = Date.now();
	let omittedResults = false;
	const results = await postTrustedWebToolsJson({
		url: SEARCH_URL,
		apiKey,
		timeoutSeconds: resolveSearchTimeoutSeconds(searchConfig),
		signal,
		body: {
			query,
			count,
			need_content: false
		},
		errorLabel: "DeepSeek"
	}, async (response) => {
		const data = await (0, provider_http_exports.readProviderJsonObjectResponse)(response, "DeepSeek API error");
		if (!Array.isArray(data.results)) throw new Error("DeepSeek API error: malformed JSON response");
		return data.results.slice(0, count).flatMap((entry) => {
			const result = asNonArrayRecord(entry);
			const url = normalizeOptionalString(result.url);
			const parsed = url && url.length <= 2048 ? URL.parse(url) : null;
			if (!parsed || !["http:", "https:"].includes(parsed.protocol) || parsed.href.length > 2048) {
				omittedResults = true;
				return [];
			}
			return [{
				title: normalizeOptionalString(result.title) ?? "",
				url: parsed.href,
				snippet: normalizeOptionalString(result.summary) ?? normalizeOptionalString(result.snippet),
				published: normalizeOptionalString(result.date),
				siteName: normalizeOptionalString(result.site_name)
			}];
		});
	});
	signal?.throwIfAborted();
	const payload = {
		query,
		provider: "deepseek",
		count: results.length,
		results,
		tookMs: Date.now() - start,
		...omittedResults ? { truncated: true } : {}
	};
	writeCachedSearchPayload(cacheKey, payload, ttlMs);
	return payload;
}
export { executeDeepSeekSearch };
