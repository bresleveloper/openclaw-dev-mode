import { externalContentStamp, readCachedSearchPayload, resolveSearchCacheTtlMs, resolveSiteName, writeCachedSearchPayload } from "openclaw/plugin-sdk/provider-web-search";
import { sha256Hex } from "openclaw/plugin-sdk/node-crypto-runtime";
import { asNonNegativeFiniteNumber, asPositiveFiniteNumber, parseDateStringTimestampMs, parseFiniteNumber, resolveIntegerOption } from "openclaw/plugin-sdk/number-runtime";
import { resolvePluginConfigObject } from "openclaw/plugin-sdk/plugin-config-runtime";
import { markdownToText, readResponseText, resolvePositiveTimeoutSeconds, truncateText, withSelfHostedWebToolsEndpoint, withStrictWebToolsEndpoint } from "openclaw/plugin-sdk/provider-web-fetch";
import { resolveProviderWebSearchPluginConfig } from "openclaw/plugin-sdk/provider-web-search-config-contract";
import { normalizeSecretInput } from "openclaw/plugin-sdk/secret-input";
import { resolveReadOnlyEnvSecretRef } from "openclaw/plugin-sdk/secret-ref-readonly";
import { truncateSanitizedExternalContent, wrapExternalContent, wrapWebContent } from "openclaw/plugin-sdk/security-runtime";
import { SsrFBlockedError, isBlockedHostnameOrIp, isPrivateIpAddress, resolvePinnedHostnameWithPolicy } from "openclaw/plugin-sdk/ssrf-runtime";
import { asBoolean, asOptionalObjectRecord, asOptionalRecord, asRecord, normalizeOptionalString, readStringField } from "openclaw/plugin-sdk/string-coerce-runtime";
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
// extensions/firecrawl/src/firecrawl-client.ts
var firecrawl_client_exports = /* @__PURE__ */ __exportAll({
	runFirecrawlScrape: () => runFirecrawlScrape,
	runFirecrawlSearch: () => runFirecrawlSearch
});
const DEFAULT_FIRECRAWL_BASE_URL = "https://api.firecrawl.dev";
const DEFAULT_FIRECRAWL_SEARCH_TIMEOUT_SECONDS = 30;
const DEFAULT_FIRECRAWL_SCRAPE_TIMEOUT_SECONDS = 60;
const DEFAULT_FIRECRAWL_MAX_AGE_MS = 1728e5;
const FIRECRAWL_API_KEY_ENV_VAR = "FIRECRAWL_API_KEY";
const DEFAULT_SEARCH_COUNT = 5;
const FIRECRAWL_SEARCH_MAX_RESULTS = 100;
const FIRECRAWL_SEARCH_MAX_CONTENT_CHARS = 2e4;
const DEFAULT_SCRAPE_MAX_CHARS = 5e4;
const FIRECRAWL_SCRAPE_METADATA_MAX_CHARS = 4e3;
const FIRECRAWL_RESULT_URL_MAX_CHARS = 2048;
const FIRECRAWL_SCRAPE_RESPONSE_MAX_BYTES = 67108864;
const ALLOWED_FIRECRAWL_HOSTS = /* @__PURE__ */ new Set(["api.firecrawl.dev"]);
const FIRECRAWL_PUBLISHED_DATE_RE = /^\d{4}-\d{2}-\d{2}(?:[T ][\d:.+Z-]{0,20})?$/u;
const FIRECRAWL_SELF_HOSTED_PRIVATE_ERROR = "Firecrawl custom baseUrl must target a private or internal self-hosted endpoint.";
const FIRECRAWL_HTTP_PRIVATE_ERROR = "Firecrawl HTTP baseUrl must target a private or internal self-hosted endpoint. Use https:// for public hosts.";
function firecrawlUnresolvableHostError(hostname, cause) {
	return new Error(`Unable to resolve Firecrawl baseUrl host: ${hostname}. Verify the hostname or DNS configuration.`, { cause });
}
function resolveFirecrawlFetchConfig(cfg) {
	return asOptionalRecord(resolvePluginConfigObject(cfg, "firecrawl")?.webFetch);
}
function resolveFirecrawlConnection(cfg, scope) {
	const scopes = {
		webSearch: resolveProviderWebSearchPluginConfig(cfg, "firecrawl"),
		webFetch: resolveFirecrawlFetchConfig(cfg)
	};
	const primary = scopes[scope];
	const selectedScope = primary?.apiKey === void 0 && !normalizeOptionalString(primary?.baseUrl) ? scope === "webSearch" ? "webFetch" : "webSearch" : scope;
	const connection = scopes[selectedScope];
	const resolved = resolveReadOnlyEnvSecretRef({
		value: connection?.apiKey,
		path: `plugins.entries.firecrawl.config.${selectedScope}.apiKey`,
		cfg,
		expectedEnvId: FIRECRAWL_API_KEY_ENV_VAR,
		normalizeValue: normalizeSecretInput
	});
	return {
		apiKey: resolved.status === "available" ? resolved.value : resolved.status === "blocked" ? void 0 : normalizeSecretInput(process.env[FIRECRAWL_API_KEY_ENV_VAR]) || void 0,
		baseUrl: normalizeOptionalString(connection?.baseUrl) || normalizeSecretInput(process.env.FIRECRAWL_BASE_URL) || DEFAULT_FIRECRAWL_BASE_URL
	};
}
function assertFirecrawlScrapeTargetAllowed(url) {
	let parsed;
	try {
		parsed = new URL(url);
	} catch {
		throw new SsrFBlockedError("Invalid URL supplied to Firecrawl scrape");
	}
	if (parsed.protocol !== "http:" && parsed.protocol !== "https:") throw new SsrFBlockedError(`Blocked non-HTTP(S) protocol in Firecrawl scrape URL: ${parsed.protocol}`);
	if (isBlockedHostnameOrIp(parsed.hostname)) throw new SsrFBlockedError(`Blocked hostname or private/internal IP in Firecrawl scrape URL: ${parsed.hostname}`);
}
function isOfficialFirecrawlEndpoint(url) {
	return url.protocol === "https:" && ALLOWED_FIRECRAWL_HOSTS.has(url.hostname);
}
async function firecrawlEndpointTargetsPrivateNetwork(url) {
	if (isBlockedHostnameOrIp(url.hostname)) return true;
	try {
		return (await resolvePinnedHostnameWithPolicy(url.hostname, { policy: { allowPrivateNetwork: true } })).addresses.every((address) => isPrivateIpAddress(address));
	} catch (error) {
		throw firecrawlUnresolvableHostError(url.hostname, error);
	}
}
async function validateFirecrawlBaseUrl(url) {
	if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error("Firecrawl baseUrl must use http:// or https://.");
	if (isOfficialFirecrawlEndpoint(url)) return "strict";
	if (await firecrawlEndpointTargetsPrivateNetwork(url)) return "selfHosted";
	if (url.protocol === "http:") throw new Error(FIRECRAWL_HTTP_PRIVATE_ERROR);
	throw new Error(`${FIRECRAWL_SELF_HOSTED_PRIVATE_ERROR} Host: ${url.hostname}`);
}
async function resolveEndpoint(baseUrl, pathname) {
	const url = new URL(baseUrl.trim() || DEFAULT_FIRECRAWL_BASE_URL);
	const mode = await validateFirecrawlBaseUrl(url);
	url.username = "";
	url.password = "";
	url.search = "";
	url.hash = "";
	url.pathname = pathname;
	return {
		url: url.toString(),
		mode
	};
}
function readFirecrawlErrorDetail(payload, fallback) {
	return typeof payload.error === "string" ? payload.error : typeof payload.message === "string" ? payload.message : fallback;
}
async function postFirecrawlJson(params, parse) {
	const apiKey = normalizeSecretInput(params.apiKey);
	const result = await (params.mode === "selfHosted" ? withSelfHostedWebToolsEndpoint : withStrictWebToolsEndpoint)({
		url: params.url,
		timeoutSeconds: params.timeoutSeconds,
		...params.signal ? { signal: params.signal } : {},
		init: {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				...apiKey ? { Authorization: `Bearer ${apiKey}` } : {}
			},
			body: JSON.stringify(params.body)
		}
	}, async ({ response }) => {
		if (!response.ok) {
			let detail = response.statusText.trim() || "request failed";
			const errorBody = await readResponseText(response, { maxBytes: 64e3 });
			let payload;
			try {
				payload = asOptionalRecord(JSON.parse(errorBody.text));
			} catch {}
			if (payload) detail = readFirecrawlErrorDetail(payload, detail);
			else if (errorBody.text) detail = errorBody.text;
			const safeDetail = wrapWebContent(truncateSanitizedExternalContent(detail, 1e3).text, "web_fetch");
			throw new provider_http_exports.ProviderHttpError(`${params.errorLabel} API error (${response.status}): ${safeDetail}`, { status: response.status });
		}
		return await parse(response);
	});
	params.signal?.throwIfAborted();
	return result;
}
function normalizeFirecrawlResultUrl(value) {
	if (typeof value !== "string" || value.length > FIRECRAWL_RESULT_URL_MAX_CHARS) return;
	try {
		const url = new URL(value);
		if (url.protocol !== "http:" && url.protocol !== "https:" || url.href.length > FIRECRAWL_RESULT_URL_MAX_CHARS) return;
		return url.href === `${value}/` ? value : url.href;
	} catch {
		return;
	}
}
function isValidFirecrawlPublishedDate(value) {
	if (!FIRECRAWL_PUBLISHED_DATE_RE.test(value)) return false;
	const calendarDate = value.slice(0, 10);
	const timestamp = parseDateStringTimestampMs(calendarDate);
	return timestamp !== void 0 && new Date(timestamp).toISOString().startsWith(calendarDate);
}
function resolveSearchItems(payload, count) {
	const nestedData = asOptionalRecord(payload.data);
	const envelopeCandidates = [
		payload.data,
		payload.results,
		nestedData?.results,
		nestedData?.data
	];
	const sourceCandidates = [
		nestedData?.web,
		nestedData?.news,
		nestedData?.images
	];
	const legacyWebResults = asOptionalRecord(payload.web)?.results;
	const isArray = (candidate) => Array.isArray(candidate);
	const sourceItems = sourceCandidates.flatMap((candidate) => isArray(candidate) ? candidate : []);
	const rawItems = envelopeCandidates.find(isArray) ?? (sourceItems.length > 0 ? sourceItems : void 0) ?? sourceCandidates.find(isArray) ?? (isArray(legacyWebResults) ? legacyWebResults : void 0);
	if (!rawItems) return [];
	const items = [];
	let inspectedObjects = 0;
	for (const rawItem of rawItems) {
		if (inspectedObjects >= FIRECRAWL_SEARCH_MAX_RESULTS || items.length >= count) break;
		const entry = asOptionalRecord(rawItem);
		if (!entry) continue;
		inspectedObjects += 1;
		const metadata = asOptionalRecord(entry.metadata);
		const url = normalizeFirecrawlResultUrl(readStringField(entry, "url") || readStringField(entry, "sourceURL") || readStringField(entry, "sourceUrl") || readStringField(metadata, "sourceURL") || "");
		if (!url) continue;
		const title = readStringField(entry, "title") || readStringField(metadata, "title") || "";
		const description = readStringField(entry, "description") || readStringField(entry, "snippet") || readStringField(entry, "summary") || void 0;
		const content = readStringField(entry, "markdown") || readStringField(entry, "content") || readStringField(entry, "text") || void 0;
		const rawPublished = readStringField(entry, "publishedDate") || readStringField(entry, "published") || readStringField(metadata, "publishedTime") || readStringField(metadata, "publishedDate") || void 0;
		const published = rawPublished && isValidFirecrawlPublishedDate(rawPublished) ? rawPublished : void 0;
		items.push({
			title,
			url,
			description,
			content,
			published,
			siteName: resolveSiteName(url)?.replace(/^www\./, "")
		});
	}
	return items;
}
async function runFirecrawlSearch(params) {
	params.signal?.throwIfAborted();
	const keyless = params.access === "keyless";
	const providerId = keyless ? "firecrawl-free" : "firecrawl";
	const connection = resolveFirecrawlConnection(params.cfg, "webSearch");
	const apiKey = keyless ? void 0 : connection.apiKey;
	if (!apiKey && !keyless) throw new Error("web_search (firecrawl) needs a Firecrawl API key. Set FIRECRAWL_API_KEY in the Gateway environment, or configure plugins.entries.firecrawl.config.webSearch.apiKey.");
	const count = resolveIntegerOption(params.count, DEFAULT_SEARCH_COUNT, {
		min: 1,
		max: 100
	});
	const timeoutSeconds = resolvePositiveTimeoutSeconds(params.timeoutSeconds, DEFAULT_FIRECRAWL_SEARCH_TIMEOUT_SECONDS);
	const scrapeResults = params.scrapeResults === true;
	const sources = params.sources?.filter(Boolean) ?? [];
	const categories = params.categories?.filter(Boolean) ?? [];
	const includeDomains = params.includeDomains?.filter(Boolean) ?? [];
	const excludeDomains = params.excludeDomains?.filter(Boolean) ?? [];
	if (includeDomains.length > 0 && excludeDomains.length > 0) throw new Error("Firecrawl search accepts includeDomains or excludeDomains, not both.");
	const tbs = normalizeOptionalString(params.tbs);
	const location = normalizeOptionalString(params.location);
	const country = normalizeOptionalString(params.country);
	const baseUrl = connection.baseUrl;
	const cacheKey = JSON.stringify({
		type: "firecrawl-search",
		provider: providerId,
		credential: apiKey ? sha256Hex(apiKey) : void 0,
		q: params.query,
		count,
		baseUrl,
		sources,
		categories,
		includeDomains,
		excludeDomains,
		tbs,
		location,
		country,
		scrapeResults
	});
	const cacheTtlMs = resolveSearchCacheTtlMs(params.cfg?.tools?.web?.search);
	const cached = readCachedSearchPayload(cacheKey, cacheTtlMs);
	if (cached) return cached;
	const body = {
		query: params.query,
		limit: count,
		...sources.length > 0 ? { sources } : {},
		...categories.length > 0 ? { categories } : {},
		...includeDomains.length > 0 ? { includeDomains } : {},
		...excludeDomains.length > 0 ? { excludeDomains } : {},
		...tbs ? { tbs } : {},
		...location ? { location } : {},
		...country ? { country } : {},
		...scrapeResults ? { scrapeOptions: { formats: ["markdown"] } } : {}
	};
	const start = Date.now();
	const endpoint = await resolveEndpoint(baseUrl, "/v2/search");
	const items = resolveSearchItems(await postFirecrawlJson({
		url: endpoint.url,
		mode: endpoint.mode,
		timeoutSeconds,
		apiKey,
		body,
		errorLabel: "Firecrawl Search",
		...params.signal ? { signal: params.signal } : {}
	}, async (response) => {
		const payloadValue = await (0, provider_http_exports.readProviderJsonObjectResponse)(response, "Firecrawl Search API error");
		if (payloadValue.success === false) {
			const error = readFirecrawlErrorDetail(payloadValue, "unknown error");
			const safeError = wrapWebContent(truncateSanitizedExternalContent(error, 1e3).text, "web_search");
			throw new Error(`Firecrawl Search API error: ${safeError}`);
		}
		return payloadValue;
	}), count);
	const tookMs = Date.now() - start;
	let remainingContentChars = FIRECRAWL_SEARCH_MAX_CONTENT_CHARS;
	let truncated = false;
	const wrapBoundedContent = (value) => {
		const bounded = truncateSanitizedExternalContent(value, remainingContentChars);
		truncated ||= bounded.truncated;
		remainingContentChars -= bounded.text.length;
		return wrapWebContent(bounded.text, "web_search");
	};
	const results = items.map((entry) => ({
		title: entry.title ? wrapBoundedContent(entry.title) : "",
		url: entry.url,
		description: entry.description ? wrapBoundedContent(entry.description) : "",
		...entry.published ? { published: entry.published } : {},
		...entry.siteName ? { siteName: entry.siteName } : {},
		...scrapeResults && entry.content ? { content: wrapBoundedContent(entry.content) } : {}
	}));
	const result = {
		query: params.query,
		provider: providerId,
		count: items.length,
		tookMs,
		externalContent: externalContentStamp(providerId),
		results,
		...truncated ? { truncated: true } : {}
	};
	writeCachedSearchPayload(cacheKey, result, cacheTtlMs);
	return result;
}
async function runFirecrawlScrape(params) {
	params.signal?.throwIfAborted();
	assertFirecrawlScrapeTargetAllowed(params.url);
	const { apiKey, baseUrl } = resolveFirecrawlConnection(params.cfg, "webFetch");
	if (!apiKey && params.access !== "keyless") throw new Error("firecrawl_scrape needs a Firecrawl API key. Set FIRECRAWL_API_KEY in the Gateway environment, or configure plugins.entries.firecrawl.config.webFetch.apiKey.");
	const fetch = resolveFirecrawlFetchConfig(params.cfg);
	const timeoutSeconds = resolvePositiveTimeoutSeconds(params.timeoutSeconds, resolvePositiveTimeoutSeconds(fetch?.timeoutSeconds, DEFAULT_FIRECRAWL_SCRAPE_TIMEOUT_SECONDS));
	const onlyMainContent = asBoolean(params.onlyMainContent) ?? asBoolean(fetch?.onlyMainContent) ?? true;
	const maxAgeMs = Math.floor(asNonNegativeFiniteNumber(params.maxAgeMs) ?? asNonNegativeFiniteNumber(fetch?.maxAgeMs) ?? DEFAULT_FIRECRAWL_MAX_AGE_MS);
	const proxy = params.proxy ?? "auto";
	const storeInCache = params.storeInCache ?? true;
	const maxChars = Math.floor(Math.min(asPositiveFiniteNumber(params.maxChars) ?? DEFAULT_SCRAPE_MAX_CHARS, asPositiveFiniteNumber(params.cfg?.tools?.web?.fetch?.maxCharsCap) ?? DEFAULT_SCRAPE_MAX_CHARS));
	const endpoint = await resolveEndpoint(baseUrl, "/v2/scrape");
	const payload = await postFirecrawlJson({
		url: endpoint.url,
		mode: endpoint.mode,
		timeoutSeconds,
		apiKey,
		errorLabel: "Firecrawl",
		...params.signal ? { signal: params.signal } : {},
		body: {
			url: params.url,
			formats: ["markdown"],
			onlyMainContent,
			timeout: timeoutSeconds * 1e3,
			maxAge: maxAgeMs,
			proxy,
			storeInCache
		}
	}, async (response) => {
		const data = await (0, provider_http_exports.readProviderJsonObjectResponse)(response, "Firecrawl fetch failed", { maxBytes: FIRECRAWL_SCRAPE_RESPONSE_MAX_BYTES });
		if (data.success === false) {
			const detail = readFirecrawlErrorDetail(data, response.statusText);
			throw new Error(`Firecrawl fetch failed (${response.status}): ${wrapWebContent(truncateSanitizedExternalContent(detail, FIRECRAWL_SCRAPE_METADATA_MAX_CHARS).text, "web_fetch")}`.trim());
		}
		return data;
	});
	const data = asRecord(payload.data);
	const metadata = asOptionalObjectRecord(data.metadata);
	const rawStatus = parseFiniteNumber(metadata?.statusCode) ?? parseFiniteNumber(data.statusCode);
	const status = rawStatus === void 0 ? void 0 : Math.floor(rawStatus);
	if (status !== void 0 && (status < 200 || status >= 300)) throw new Error(`Firecrawl fetch failed (${status}): target returned an unsuccessful HTTP status.`);
	const markdown = typeof data.markdown === "string" && data.markdown || typeof data.content === "string" && data.content || "";
	if (!markdown) throw new Error("Firecrawl scrape returned no content.");
	const rawText = params.extractMode === "text" ? markdownToText(markdown) : markdown;
	const page = {
		url: params.url,
		finalUrl: normalizeFirecrawlResultUrl(metadata?.url) ?? normalizeFirecrawlResultUrl(metadata?.sourceURL) ?? normalizeFirecrawlResultUrl(data.url) ?? params.url,
		...status !== void 0 ? { status } : {},
		extractor: "firecrawl",
		extractMode: params.extractMode,
		rawLength: rawText.length
	};
	const title = typeof metadata?.title === "string" ? metadata.title : void 0;
	const warning = typeof payload.warning === "string" ? payload.warning : void 0;
	if (params.sourceMaxChars !== void 0) return {
		...page,
		title,
		warning,
		...truncateText(rawText, params.sourceMaxChars)
	};
	const boundedText = truncateSanitizedExternalContent(rawText, maxChars);
	let truncated = boundedText.truncated;
	let remainingMetadataChars = FIRECRAWL_SCRAPE_METADATA_MAX_CHARS;
	const wrapBoundedMetadata = (value) => {
		const bounded = truncateSanitizedExternalContent(value, remainingMetadataChars);
		truncated ||= bounded.truncated;
		remainingMetadataChars -= bounded.text.length;
		return wrapExternalContent(bounded.text, {
			source: "web_fetch",
			includeWarning: false
		});
	};
	const wrappedText = wrapExternalContent(boundedText.text, {
		source: "web_fetch",
		includeWarning: false
	});
	return {
		...page,
		...title ? { title: wrapBoundedMetadata(title) } : {},
		...warning ? { warning: wrapBoundedMetadata(warning) } : {},
		externalContent: {
			untrusted: true,
			source: "web_fetch",
			wrapped: true
		},
		truncated,
		length: wrappedText.length,
		text: wrappedText
	};
}
export { runFirecrawlScrape as n, runFirecrawlSearch as r, firecrawl_client_exports as t };
