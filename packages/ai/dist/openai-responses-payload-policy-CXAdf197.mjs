import { L as resolveModelServiceTierContextTokens, M as supportsOpenAIReasoningEffort, i as OPENAI_RESPONSES_APIS } from "./openai-responses-contracts-DbcCqclz.mjs";
import { a as normalizeOptionalLowercaseString, l as readStringValue, n as normalizeFastMode } from "./string-coerce-D3Lb6m8f.mjs";
import { readSerializedModelRequestProperty } from "./internal/model-request-body.mjs";
import { o as isRecord } from "./record-coerce-zblOdUzZ.mjs";
// packages/ai/src/transports/openai-responses-endpoint.ts
function isOfficialOpenAIResponsesBaseUrl(baseUrl) {
	if (!baseUrl) return false;
	const url = URL.parse(baseUrl);
	return url !== null && url.origin === "https://api.openai.com" && url.username === "" && url.password === "" && url.search === "" && url.hash === "" && url.pathname.replace(/\/+$/, "") === "/v1";
}
function resolveOfficialOpenAIResponsesApi(params) {
	return params.provider.trim().toLowerCase() === "openai" && isOfficialOpenAIResponsesBaseUrl(params.baseUrl) ? params.api : void 0;
}
function supportsNativeOpenAIResponsesEndpoint(params) {
	return resolveOfficialOpenAIResponsesApi(params) === "openai-responses";
}
function hasPersistentReasoningRoute(model) {
	const route = model.params?.persistentReasoning;
	return isRecord(route) && route.deadline === "24h" && route.api === model.api && route.baseUrl === model.baseUrl;
}
// packages/ai/src/transports/openai-responses-payload-policy.ts
const OPENAI_RESPONSES_PROVIDERS = /* @__PURE__ */ new Set([
	"openai",
	"azure-openai",
	"azure-openai-responses"
]);
function resolveUrlHostname(value) {
	const trimmed = readStringValue(value)?.trim();
	if (!trimmed) return;
	return (URL.parse(trimmed) ?? URL.parse(`https://${trimmed}`))?.hostname.toLowerCase();
}
function resolveOpenAIResponsesEndpointClass(baseUrl) {
	const trimmed = readStringValue(baseUrl)?.trim();
	if (!trimmed) return "default";
	const host = resolveUrlHostname(trimmed);
	if (!host) return "custom";
	switch (host) {
		case "api.openai.com": return "openai-public";
		case "chatgpt.com": return "openai";
		case "api.x.ai": return "xai-native";
	}
	if ([
		".openai.azure.com",
		".cognitiveservices.azure.com",
		".services.ai.azure.com",
		".api.cognitive.microsoft.com"
	].some((suffix) => host.endsWith(suffix))) return "azure-openai";
	return "custom";
}
function isOpenAIResponsesApi(api) {
	return api != null && OPENAI_RESPONSES_APIS.has(api);
}
function isPlatformResponsesApi(api) {
	return api === "openai-responses" || api === "openclaw-openai-responses-transport";
}
function resolveOpenAIResponsesProfileCachePolicy(model) {
	return isPlatformResponsesApi(resolveOfficialOpenAIResponsesApi(model));
}
function readCompatPayloadBoolean(compat, key) {
	if (!compat || typeof compat !== "object") return;
	const value = compat[key];
	return typeof value === "boolean" ? value : void 0;
}
function resolveOpenAIResponsesPayloadCapabilities(model) {
	const provider = normalizeOptionalLowercaseString(model.provider);
	const api = normalizeOptionalLowercaseString(model.api);
	const isOpenAIProvider = provider === "openai";
	const platformResponses = isPlatformResponsesApi(api);
	const endpointClass = resolveOpenAIResponsesEndpointClass(model.baseUrl);
	const isResponsesApi = isOpenAIResponsesApi(api);
	const usesConfiguredBaseUrl = endpointClass !== "default";
	const usesKnownNativeOpenAIEndpoint = endpointClass === "openai-public" || endpointClass === "openai" || endpointClass === "azure-openai";
	const usesKnownNativeOpenAIRoute = endpointClass === "default" ? isOpenAIProvider : usesKnownNativeOpenAIEndpoint;
	const usesExplicitProxyLikeEndpoint = usesConfiguredBaseUrl && !usesKnownNativeOpenAIEndpoint;
	const usesVerifiedNativeOpenAIRoute = endpointClass === "default" ? isOpenAIProvider : endpointClass === "openai-public" || endpointClass === "openai";
	const usesVerifiedInstructionsEndpoint = usesVerifiedNativeOpenAIRoute || endpointClass === "xai-native";
	const promptCacheKeySupport = readCompatPayloadBoolean(model.compat, "supportsPromptCacheKey");
	const shouldStripResponsesPromptCache = promptCacheKeySupport === true ? false : promptCacheKeySupport === false ? isResponsesApi : isResponsesApi && usesExplicitProxyLikeEndpoint;
	const supportsResponsesStoreField = readCompatPayloadBoolean(model.compat, "supportsStore") !== false && isResponsesApi;
	const explicitContinuationOptIn = platformResponses && supportsResponsesStoreField && provider !== "azure-openai" && provider !== "azure-openai-responses" && readCompatPayloadBoolean(model.compat, "supportsResponsesContinuation") === true;
	return {
		allowsOpenAIServiceTier: isOpenAIProvider && platformResponses || isOpenAIProvider && (api === "openai-chatgpt-responses" || api === "openclaw-openai-chatgpt-responses-transport") && endpointClass === "openai",
		allowsResponsesStore: supportsResponsesStoreField && api !== "openai-chatgpt-responses" && api !== "openclaw-openai-chatgpt-responses-transport" && provider !== void 0 && OPENAI_RESPONSES_PROVIDERS.has(provider) && usesKnownNativeOpenAIEndpoint,
		explicitContinuationOptIn,
		isResponsesApi,
		shouldStripResponsesPromptCache,
		supportsResponsesStoreField,
		usesKnownNativeOpenAIRoute,
		usesVerifiedNativeOpenAIRoute,
		usesVerifiedInstructionsEndpoint
	};
}
function normalizeOpenAIServiceTier(value) {
	const normalized = normalizeOptionalLowercaseString(value);
	return normalized === "auto" || normalized === "default" || normalized === "flex" || normalized === "priority" || normalized === "ultrafast" ? normalized : void 0;
}
function normalizeOpenAIWireServiceTier(value) {
	return value === "fast" ? value : normalizeOpenAIServiceTier(value);
}
function readOpenAIRequestServiceTier(body) {
	const json = typeof body === "string" ? body : new TextDecoder().decode(body);
	const tier = readSerializedModelRequestProperty(json, "service_tier");
	return typeof tier === "string" ? tier : void 0;
}
function resolveOpenAIRequestTierForPricing(value, model, baseUrl = model.baseUrl) {
	const tier = normalizeOpenAIWireServiceTier(value);
	if (tier !== "fast") return tier;
	return resolveOpenAIResponsesNativePricing(model, baseUrl) ? tier : void 0;
}
function resolveOpenAIResponsesNativePricing(model, baseUrl = model.baseUrl) {
	if (resolveOpenAIResponsesPayloadCapabilities({
		...model,
		baseUrl
	}).usesVerifiedNativeOpenAIRoute) return true;
	const url = URL.parse(baseUrl?.trim() ?? "");
	return url?.protocol === "https:" && url.hostname.endsWith(".api.openai.com");
}
function resolveOpenAIRequestedServiceTier(extraParams, serviceTiers) {
	const explicitTier = normalizeOpenAIServiceTier(extraParams?.serviceTier ?? extraParams?.service_tier);
	const rawFastMode = extraParams?.fastMode ?? extraParams?.fast_mode;
	const fastMode = normalizeFastMode(typeof rawFastMode === "function" ? rawFastMode() : rawFastMode);
	return fastMode === void 0 || fastMode === "auto" ? explicitTier : fastMode === "ultrafast" && (!serviceTiers || serviceTiers.includes("ultrafast")) ? "ultrafast" : fastMode ? "priority" : explicitTier ? "default" : void 0;
}
function resolveOpenAIResponsesRequestServiceTier(model, extraParams) {
	return resolveOpenAIResponsesPayloadCapabilities(model).allowsOpenAIServiceTier ? resolveOpenAIRequestedServiceTier(extraParams) : void 0;
}
function resolveOpenAIResponsesRequestContextTokens(model, extraParams, serviceTiers) {
	return resolveOpenAIResponsesPayloadCapabilities(model).allowsOpenAIServiceTier ? resolveModelServiceTierContextTokens(normalizeOptionalLowercaseString(model.provider), resolveOpenAIRequestedServiceTier(extraParams, serviceTiers)) : void 0;
}
function stripDisabledOpenAIReasoningPayload(payloadObj) {
	const reasoning = payloadObj.reasoning;
	if (reasoning === "none") {
		delete payloadObj.reasoning;
		return;
	}
	if (!reasoning || typeof reasoning !== "object" || Array.isArray(reasoning)) return;
	if (reasoning.effort === "none") delete payloadObj.reasoning;
}
function stripInputItemStatuses(input) {
	if (!Array.isArray(input)) return;
	for (let index = 0; index < input.length; index++) {
		const item = input[index];
		if (item && typeof item === "object" && !Array.isArray(item) && "status" in item) {
			const { status: _, ...rest } = item;
			input[index] = rest;
		}
	}
}
function resolveOpenAIResponsesPayloadPolicy(model, options = {}) {
	const capabilities = resolveOpenAIResponsesPayloadCapabilities(model);
	const storeMode = options.storeMode ?? "provider-policy";
	const explicitStore = storeMode === "preserve" ? void 0 : storeMode === "disable" || storeMode === "transport-default" && !capabilities.explicitContinuationOptIn ? capabilities.supportsResponsesStoreField ? false : void 0 : capabilities.allowsResponsesStore || capabilities.explicitContinuationOptIn ? true : void 0;
	const { isResponsesApi } = capabilities;
	const shouldStripDisabledReasoningPayload = isResponsesApi && !supportsOpenAIReasoningEffort(capabilities.usesKnownNativeOpenAIRoute ? model : {
		compat: model.compat,
		thinkingLevelMap: model.thinkingLevelMap
	}, "none");
	const shouldStripInputStatus = isResponsesApi && !capabilities.usesKnownNativeOpenAIRoute;
	const instructionsCompat = readCompatPayloadBoolean(model.compat, "supportsInstructions");
	const embedForNativeCache = readCompatPayloadBoolean(model.compat, "cachesInstructions") === false && supportsNativeOpenAIResponsesEndpoint({
		provider: readStringValue(model.provider) ?? "",
		api: readStringValue(model.api) ?? "",
		baseUrl: readStringValue(model.baseUrl)
	});
	const usesInstructionsField = (instructionsCompat ?? capabilities.usesVerifiedInstructionsEndpoint) && !embedForNativeCache;
	return {
		allowsServiceTier: capabilities.allowsOpenAIServiceTier,
		defaultManagedReasoningEffort: capabilities.usesKnownNativeOpenAIRoute && !shouldStripDisabledReasoningPayload && model.provider !== "github-copilot" ? "none" : void 0,
		explicitContinuationOptIn: capabilities.explicitContinuationOptIn,
		explicitStore,
		shouldStripDisabledReasoningPayload,
		shouldStripInputStatus,
		shouldStripPromptCache: options.enablePromptCacheStripping === true && capabilities.shouldStripResponsesPromptCache,
		shouldStripStore: explicitStore !== true && readCompatPayloadBoolean(model.compat, "supportsStore") === false && isResponsesApi,
		usesInstructionsField
	};
}
function applyOpenAIResponsesPayloadPolicy(payloadObj, policy) {
	if (policy.explicitStore !== void 0) payloadObj.store = policy.explicitStore;
	if (policy.shouldStripStore) delete payloadObj.store;
	if (policy.shouldStripPromptCache) {
		delete payloadObj.prompt_cache_key;
		delete payloadObj.prompt_cache_retention;
	}
	if (policy.shouldStripDisabledReasoningPayload) stripDisabledOpenAIReasoningPayload(payloadObj);
	if (policy.shouldStripInputStatus) stripInputItemStatuses(payloadObj.input);
}
export { readCompatPayloadBoolean as a, resolveOpenAIResponsesNativePricing as c, resolveOpenAIResponsesRequestContextTokens as d, resolveOpenAIResponsesRequestServiceTier as f, supportsNativeOpenAIResponsesEndpoint as h, normalizeOpenAIWireServiceTier as i, resolveOpenAIResponsesPayloadPolicy as l, isOfficialOpenAIResponsesBaseUrl as m, isOpenAIResponsesApi as n, readOpenAIRequestServiceTier as o, hasPersistentReasoningRoute as p, normalizeOpenAIServiceTier as r, resolveOpenAIRequestTierForPricing as s, applyOpenAIResponsesPayloadPolicy as t, resolveOpenAIResponsesProfileCachePolicy as u };
