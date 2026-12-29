import { LiveModelCatalogHttpError } from "openclaw/plugin-sdk/provider-catalog-live-runtime";
import { createSubsystemLogger } from "openclaw/plugin-sdk/core";
import { formatErrorMessage } from "openclaw/plugin-sdk/error-runtime";
import { isFutureDateTimestampMs, resolveExpiresAtMsFromDurationMs } from "openclaw/plugin-sdk/number-runtime";
import { fetchWithSsrFGuard } from "openclaw/plugin-sdk/ssrf-runtime";
import { normalizeLowercaseStringOrEmpty, normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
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
// extensions/amazon-bedrock-mantle/discovery.ts
const log = createSubsystemLogger("bedrock-mantle-discovery");
const DEFAULT_COST = {
	input: 0,
	output: 0,
	cacheRead: 0,
	cacheWrite: 0
};
const DEFAULT_CONTEXT_WINDOW = 32e3;
const DEFAULT_MAX_TOKENS = 4096;
const DEFAULT_REFRESH_INTERVAL_SECONDS = 3600;
const MANTLE_DISCOVERY_TIMEOUT_MS = 3e4;
const MANTLE_DISCOVERY_RESPONSE_MAX_BYTES = 4194304;
const SONNET_5_STANDARD_PRICING_START_MS = Date.UTC(2026, 8, 1);
const SONNET_5_PROMOTIONAL_COST = {
	input: 2,
	output: 10,
	cacheRead: .2,
	cacheWrite: 2.5
};
const SONNET_5_STANDARD_COST = {
	input: 3,
	output: 15,
	cacheRead: .3,
	cacheWrite: 3.75
};
const MANTLE_IAM_TOKEN_MARKER = "__amazon_bedrock_mantle_iam__";
function resolveMantleSonnet5Cost(nowMs = Date.now()) {
	return nowMs >= SONNET_5_STANDARD_PRICING_START_MS ? SONNET_5_STANDARD_COST : SONNET_5_PROMOTIONAL_COST;
}
const MANTLE_SUPPORTED_REGIONS = [
	"us-east-1",
	"us-east-2",
	"us-west-2",
	"ap-northeast-1",
	"ap-south-1",
	"ap-southeast-3",
	"eu-central-1",
	"eu-west-1",
	"eu-west-2",
	"eu-south-1",
	"eu-north-1",
	"sa-east-1"
];
function mantleEndpoint(region) {
	return `https://bedrock-mantle.${region}.api.aws`;
}
function resolveMantleBearerToken(env = process.env) {
	return env.AWS_BEARER_TOKEN_BEDROCK?.trim() || void 0;
}
const iamTokenCache = /* @__PURE__ */ new Map();
const iamTokenFailureDetailByRegion = /* @__PURE__ */ new Map();
const IAM_TOKEN_TTL_MS = 72e5;
function resolveMantleRegion(env) {
	return normalizeOptionalString(env.AWS_REGION) ?? normalizeOptionalString(env.AWS_DEFAULT_REGION) ?? "us-east-1";
}
function getCachedIamTokenEntry(region, now = Date.now()) {
	const cached = iamTokenCache.get(region);
	if (cached && isFutureDateTimestampMs(cached.expiresAt, { nowMs: now })) return cached;
	iamTokenCache.delete(region);
}
async function generateBearerTokenFromIam(params) {
	const now = Date.now();
	const cached = getCachedIamTokenEntry(params.region, now);
	if (cached) return cached.token;
	try {
		const { getTokenProvider } = await import("@aws/bedrock-token-generator");
		const token = await getTokenProvider({
			region: params.region,
			expiresInSeconds: 7200
		})();
		const expiresAt = resolveExpiresAtMsFromDurationMs(IAM_TOKEN_TTL_MS, { nowMs: now });
		if (expiresAt !== void 0) iamTokenCache.set(params.region, {
			token,
			expiresAt
		});
		iamTokenFailureDetailByRegion.delete(params.region);
		return token;
	} catch (error) {
		if (log.isEnabled("debug")) {
			const errorMessage = formatErrorMessage(error);
			if (iamTokenFailureDetailByRegion.get(params.region) !== errorMessage) {
				iamTokenFailureDetailByRegion.set(params.region, errorMessage);
				log.debug("Mantle IAM token generation unavailable", {
					region: params.region,
					error: errorMessage
				});
			}
		}
		return;
	}
}
async function resolveMantleRuntimeBearerToken(params) {
	if (params.apiKey !== "__amazon_bedrock_mantle_iam__" && params.authMode !== "aws-sdk") return { apiKey: params.apiKey };
	const now = Date.now();
	const region = resolveMantleRegion(params.env ?? process.env);
	const token = await generateBearerTokenFromIam({ region });
	if (!token) return;
	const refreshed = getCachedIamTokenEntry(region, now);
	const expiresAt = refreshed?.expiresAt ?? resolveExpiresAtMsFromDurationMs(IAM_TOKEN_TTL_MS, { nowMs: now });
	return {
		apiKey: refreshed?.token ?? token,
		...expiresAt === void 0 ? {} : { expiresAt }
	};
}
const REASONING_PATTERNS = [
	"thinking",
	"reasoner",
	"reasoning",
	"deepseek.r",
	"gpt-oss-120b",
	"gpt-oss-safeguard-120b"
];
function inferReasoningSupport(modelId) {
	const lower = normalizeLowercaseStringOrEmpty(modelId);
	return REASONING_PATTERNS.some((p) => lower.includes(p));
}
async function readMantleModelDiscoveryJson(response) {
	const body = await (0, provider_http_exports.readProviderJsonResponse)(response, "Mantle model discovery", {
		maxBytes: MANTLE_DISCOVERY_RESPONSE_MAX_BYTES,
		chunkTimeoutMs: MANTLE_DISCOVERY_TIMEOUT_MS,
		onIdleTimeout: ({ chunkTimeoutMs }) => /* @__PURE__ */ new Error(`Mantle model discovery response stalled: no data received for ${chunkTimeoutMs}ms`)
	});
	if (!body || typeof body !== "object" || !("data" in body) || !Array.isArray(body.data)) throw new Error("Mantle model discovery response must contain a data array");
	return body;
}
const discoveryCache = /* @__PURE__ */ new Map();
async function discoverMantleModels(params) {
	const { region, bearerToken } = params;
	const cached = discoveryCache.get(region);
	if (cached?.bearerToken === bearerToken && performance.now() - cached.fetchedAt < DEFAULT_REFRESH_INTERVAL_SECONDS * 1e3) return cached.models;
	if (cached?.bearerToken !== bearerToken) discoveryCache.delete(region);
	const endpoint = `${mantleEndpoint(region)}/v1/models`;
	try {
		const { response, release } = await fetchWithSsrFGuard({
			url: endpoint,
			timeoutMs: MANTLE_DISCOVERY_TIMEOUT_MS,
			requireHttps: true,
			auditContext: "amazon-bedrock-mantle.discovery",
			init: {
				method: "GET",
				headers: {
					Authorization: `Bearer ${bearerToken}`,
					Accept: "application/json"
				}
			}
		});
		try {
			if (!response.ok) throw new LiveModelCatalogHttpError("amazon-bedrock-mantle", response.status);
			const models = (await readMantleModelDiscoveryJson(response)).data.filter((model) => model.id?.trim()).map((model) => {
				const definition = {
					id: model.id,
					name: model.id,
					reasoning: inferReasoningSupport(model.id),
					input: ["text"],
					cost: DEFAULT_COST,
					contextWindow: DEFAULT_CONTEXT_WINDOW,
					maxTokens: DEFAULT_MAX_TOKENS
				};
				if (/^openai\.gpt-\d/.test(model.id)) {
					definition.api = "openai-responses";
					definition.baseUrl = `${mantleEndpoint(region)}/openai/v1`;
				}
				return definition;
			}).toSorted((left, right) => left.id.localeCompare(right.id));
			discoveryCache.set(region, {
				bearerToken,
				models,
				fetchedAt: performance.now()
			});
			return models;
		} finally {
			await release();
		}
	} catch (error) {
		if (params.discoveryMode === "strict") throw error;
		return cached?.bearerToken === bearerToken ? cached.models : [];
	}
}
async function resolveImplicitMantleProvider(params) {
	const env = params.env ?? process.env;
	if (params.pluginConfig?.discovery?.enabled === false) return null;
	const region = resolveMantleRegion(env);
	const explicitBearerToken = resolveMantleBearerToken(env);
	if (!MANTLE_SUPPORTED_REGIONS.some((supported) => supported === region)) {
		log.debug?.("Mantle not available in region", { region });
		return null;
	}
	const bearerToken = explicitBearerToken ?? await generateBearerTokenFromIam({ region });
	if (!bearerToken) return null;
	const models = await discoverMantleModels({
		region,
		bearerToken,
		discoveryMode: params.discoveryMode
	});
	if (models.length === 0 && params.discoveryMode !== "strict") return null;
	log.debug?.("Mantle provider resolved", {
		region,
		modelCount: models.length
	});
	const claudeModels = [
		...models.flatMap(({ id }) => {
			if (id !== "anthropic.claude-opus-5-6" && id !== "anthropic.claude-sonnet-5-6") return [];
			const opus = id === "anthropic.claude-opus-5-6";
			return [{
				id,
				name: opus ? "Claude Opus 5.6" : "Claude Sonnet 5.6",
				params: { canonicalModelId: id.slice(10) },
				reasoning: true,
				mediaInput: { image: {
					maxSidePx: 2576,
					preferredSidePx: 2576,
					tokenMode: "provider"
				} },
				cost: opus ? {
					input: 4,
					output: 20,
					cacheRead: .2,
					cacheWrite: 5
				} : {
					input: 2,
					output: 10,
					cacheRead: .1,
					cacheWrite: 2.5
				},
				thinkingLevelMap: {
					minimal: "low",
					xhigh: "xhigh",
					max: "max"
				}
			}];
		}),
		{
			id: "anthropic.claude-opus-5",
			name: "Claude Opus 5",
			reasoning: true,
			params: { canonicalModelId: "claude-opus-5" },
			mediaInput: { image: {
				maxSidePx: 2576,
				preferredSidePx: 2576,
				tokenMode: "provider"
			} },
			cost: {
				input: 5,
				output: 25,
				cacheRead: .5,
				cacheWrite: 6.25
			},
			thinkingLevelMap: {
				xhigh: "xhigh",
				max: "max"
			}
		},
		{
			id: "anthropic.claude-sonnet-5",
			name: "Claude Sonnet 5",
			reasoning: true,
			params: { canonicalModelId: "claude-sonnet-5" },
			mediaInput: { image: {
				maxSidePx: 2576,
				preferredSidePx: 2576,
				tokenMode: "provider"
			} },
			cost: resolveMantleSonnet5Cost(),
			thinkingLevelMap: {
				off: "low",
				minimal: "low",
				xhigh: "xhigh",
				max: "max"
			}
		},
		{
			id: "anthropic.claude-opus-4-7",
			name: "Claude Opus 4.7",
			reasoning: true,
			params: { canonicalModelId: "claude-opus-4-7" },
			cost: {
				input: 5,
				output: 25,
				cacheRead: .5,
				cacheWrite: 6.25
			}
		},
		{
			id: "anthropic.claude-mythos-5",
			name: "Claude Mythos 5",
			reasoning: true,
			params: { canonicalModelId: "claude-mythos-5" },
			cost: {
				input: 10,
				output: 50,
				cacheRead: 1,
				cacheWrite: 12.5
			},
			thinkingLevelMap: {
				off: "low",
				minimal: "low",
				xhigh: "xhigh",
				max: "max"
			}
		},
		{
			id: "anthropic.claude-mythos-preview",
			name: "Claude Mythos Preview",
			reasoning: true,
			params: { canonicalModelId: "claude-mythos-preview" },
			cost: {
				input: 0,
				output: 0,
				cacheRead: 0,
				cacheWrite: 0
			}
		}
	].map((model) => Object.assign(model, {
		api: "anthropic-messages",
		input: ["text", "image"],
		contextWindow: 1e6,
		maxTokens: 128e3
	}));
	const exactClaudeModelIds = new Set(claudeModels.map((model) => model.id));
	const allModels = [...models.filter((model) => !exactClaudeModelIds.has(model.id)), ...claudeModels];
	return {
		baseUrl: `${mantleEndpoint(region)}/v1`,
		api: "openai-completions",
		auth: "api-key",
		apiKey: explicitBearerToken ? "env:AWS_BEARER_TOKEN_BEDROCK" : MANTLE_IAM_TOKEN_MARKER,
		models: models.length === 0 ? [] : allModels
	};
}
export { resolveMantleBearerToken as a, resolveImplicitMantleProvider as i, discoverMantleModels as n, resolveMantleRuntimeBearerToken as o, generateBearerTokenFromIam as r, resolveMantleSonnet5Cost as s, MANTLE_IAM_TOKEN_MARKER as t };
