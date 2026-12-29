import { A as resolveOpenAIReasoningEffortMapping, M as supportsOpenAIReasoningEffort, O as resolveOpenAIModelReasoningEfforts, R as resolveOpenAIThinkingApi } from "./openai-responses-contracts-DbcCqclz.mjs";
import { r as normalizeLowercaseStringOrEmpty } from "./string-coerce-D3Lb6m8f.mjs";
import { o as isRecord } from "./record-coerce-zblOdUzZ.mjs";
import { a as resolveProviderRequestCapabilities, i as resolveProviderEndpoint } from "./host-policy-DF61Oy5o.mjs";
// packages/model-catalog-core/src/provider-model-id-normalize.ts
function normalizeOpenRouterModelFamilyId(modelId) {
	if (typeof modelId !== "string") return;
	return normalizeLowercaseStringOrEmpty(modelId).replace(/^openrouter\//, "").replace(/^~/, "");
}
// packages/ai/src/providers/openai-response-format.ts
const JSON_SCHEMA_RESPONSE_FORMAT_NAME = "openclaw_response";
const OLLAMA_CLOUD_ORIGIN = "https://ollama.com";
function lacksOpenAIJsonSchemaSupport(rawModelId) {
	if (typeof rawModelId !== "string") return true;
	const modelId = rawModelId.startsWith("ft:") ? rawModelId.split(":")[1] ?? "" : rawModelId;
	if (/^(?:gpt-3\.5|gpt-4(?:-|$)|o1-mini|o1-preview|chatgpt-|gpt-4o-(?:mini-)?(?:audio|realtime|search))/i.test(modelId)) return true;
	const [, mini, snapshot] = /^gpt-4o(-mini)?-(\d{4}-\d{2}-\d{2})$/i.exec(modelId) ?? [];
	return snapshot !== void 0 && snapshot < (mini ? "2024-07-18" : "2024-08-06");
}
function shouldOmitOllamaCompatResponseFormat(params) {
	if (!params.provider.includes("ollama")) return false;
	if (params.hasTools()) return true;
	return URL.parse(params.baseUrl)?.origin === OLLAMA_CLOUD_ORIGIN;
}
function resolveOpenAICompletionsResponseFormat(responseFormat, supportsJsonSchemaResponseFormat) {
	if (!responseFormat) return;
	if (responseFormat.type === "json_object" || responseFormat.type === "text" || responseFormat.type === "json_schema" && isRecord(responseFormat.json_schema)) return responseFormat;
	if (!supportsJsonSchemaResponseFormat) return;
	return {
		type: "json_schema",
		json_schema: {
			name: JSON_SCHEMA_RESPONSE_FORMAT_NAME,
			schema: responseFormat
		}
	};
}
function resolveOpenAIResponsesTextFormat(responseFormat) {
	if (responseFormat.type === "json_schema") return {
		...isRecord(responseFormat.json_schema) ? responseFormat.json_schema : responseFormat,
		type: "json_schema"
	};
	if (responseFormat.type === "json_object" || responseFormat.type === "text") return {
		...responseFormat,
		type: responseFormat.type
	};
	return {
		type: "json_schema",
		name: JSON_SCHEMA_RESPONSE_FORMAT_NAME,
		schema: responseFormat
	};
}
// packages/ai/src/transports/openai-completions-host.ts
function isAzureOpenAICompatibleHost(hostname) {
	return hostname.endsWith(".openai.azure.com") || hostname.endsWith(".services.ai.azure.com") || hostname.endsWith(".cognitiveservices.azure.com");
}
// packages/ai/src/transports/openai-completions-compat.ts
function isDefaultRouteProvider(provider, ...ids) {
	return provider !== void 0 && ids.includes(provider);
}
function isNativeOpenAIEndpoint(model) {
	const baseUrl = model.baseUrl?.trim();
	if (!baseUrl) return model.provider === "openai";
	const endpoint = URL.parse(baseUrl);
	return endpoint?.protocol === "https:" && (endpoint.hostname === "api.openai.com" || endpoint.hostname.endsWith(".api.openai.com"));
}
function isKnownOpenAIEndpoint(model) {
	if (!model.baseUrl?.trim() || isNativeOpenAIEndpoint(model)) return true;
	const endpointClass = resolveProviderEndpoint(model).endpointClass;
	if (endpointClass === "openai-public" || endpointClass === "azure-openai") return true;
	const endpoint = URL.parse(model.baseUrl);
	return endpoint !== null && isAzureOpenAICompatibleHost(endpoint.hostname.toLowerCase());
}
function resolveOpenAIRequestReasoningEfforts(model, requested) {
	return resolveOpenAIModelReasoningEfforts((requested === "off" || requested === "none") && resolveOpenAIThinkingApi(model.api) !== "openai-chatgpt-responses" && !isKnownOpenAIEndpoint(model) ? { compat: model.compat } : model);
}
function isOpenAICodexResponsesModel(model) {
	return model.provider === "openai" && (model.api === "openai-chatgpt-responses" || model.api === "openclaw-openai-chatgpt-responses-transport");
}
function isNativeOpenAICodexResponsesBaseUrl(baseUrl) {
	const trimmed = typeof baseUrl === "string" ? baseUrl.trim() : "";
	const url = URL.parse(trimmed);
	if (!url || url.protocol !== "http:" && url.protocol !== "https:") return false;
	if (url.hostname.toLowerCase() !== "chatgpt.com") return false;
	const pathname = url.pathname.replace(/\/+$/u, "").toLowerCase();
	return [
		"/backend-api",
		"/backend-api/v1",
		"/backend-api/codex",
		"/backend-api/codex/v1",
		"/backend-api/codex/responses"
	].includes(pathname);
}
function resolveCodexEndpointPolicy(baseUrl) {
	const native = isNativeOpenAICodexResponsesBaseUrl(baseUrl);
	return {
		native,
		audioInput: native || !baseUrl?.trim() ? "audio_url" : "input_audio"
	};
}
function usesNativeOpenAICodexResponsesBackend(model) {
	return isOpenAICodexResponsesModel(model) && resolveCodexEndpointPolicy(model.baseUrl).native;
}
function resolveOpenAIPromptCacheKeySupport(model) {
	return model.compat?.supportsPromptCacheKey ?? (isNativeOpenAIEndpoint(model) || usesNativeOpenAICodexResponsesBackend(model));
}
function detectOpenAICompletionsCompat(model, resolveCapabilities) {
	const capabilities = (resolveCapabilities ?? ((input) => resolveProviderRequestCapabilities(input, model)))({
		provider: model.provider,
		api: "openai-completions",
		baseUrl: model.baseUrl,
		capability: "llm",
		transport: "stream",
		modelId: model.id,
		compat: model.compat ?? void 0
	});
	const { provider, modelId, reasoning, baseUrl, endpointClass, knownProviderFamily, supportsNativeStreamingUsageCompat, supportsOpenAICompletionsStreamingUsageCompat, usesExplicitProxyLikeEndpoint } = {
		provider: model.provider,
		modelId: model.id,
		reasoning: model.reasoning,
		baseUrl: model.baseUrl,
		...capabilities
	};
	const isDefaultRoute = endpointClass === "default";
	const publicOpenAIRoute = endpointClass === "openai-public" || isDefaultRoute && isDefaultRouteProvider(provider, "openai");
	const usesConfiguredNonOpenAIEndpoint = endpointClass !== "default" && endpointClass !== "openai-public";
	const isMoonshot = knownProviderFamily === "moonshot" || endpointClass === "moonshot-native";
	const isMoonshotLike = isMoonshot || knownProviderFamily === "modelstudio" || endpointClass === "modelstudio-native";
	const isModelStudioLike = knownProviderFamily === "modelstudio" || endpointClass === "modelstudio-native" || isDefaultRoute && isDefaultRouteProvider(provider, "dashscope", "modelstudio", "qwen");
	const isZai = endpointClass === "zai-native" || isDefaultRoute && isDefaultRouteProvider(provider, "zai");
	const isDeepSeek = endpointClass === "deepseek-native" || isDefaultRoute && isDefaultRouteProvider(provider, "deepseek");
	const isTogether = knownProviderFamily === "together" || baseUrl?.includes("api.together.ai") || baseUrl?.includes("api.together.xyz") || isDefaultRoute && isDefaultRouteProvider(provider, "together");
	const isCloudflareAiGateway = provider === "cloudflare-ai-gateway" || baseUrl?.includes("gateway.ai.cloudflare.com");
	const isXiaomi = endpointClass === "xiaomi-native" || isDefaultRoute && isDefaultRouteProvider(provider, "xiaomi");
	const isNonStandard = endpointClass === "cerebras-native" || endpointClass === "chutes-native" || endpointClass === "deepseek-native" || endpointClass === "mistral-public" || endpointClass === "opencode-native" || endpointClass === "opencode-go-native" || endpointClass === "xai-native" || isXiaomi || isZai || isDefaultRoute && isDefaultRouteProvider(provider, "cerebras", "chutes", "deepseek", "opencode", "xai");
	const isOpenRouterLike = provider === "openrouter" || endpointClass === "openrouter";
	const openRouterModelId = normalizeOpenRouterModelFamilyId(modelId);
	const isVerifiedOpenRouterRoute = endpointClass === "openrouter" || isDefaultRoute && provider === "openrouter";
	const isOpenRouterGemini = isVerifiedOpenRouterRoute && openRouterModelId?.startsWith("google/gemini") === true;
	const isOpenRouterAnthropic = isVerifiedOpenRouterRoute && openRouterModelId?.startsWith("anthropic/") === true;
	const isLocalEndpoint = endpointClass === "local";
	const isMistral = knownProviderFamily === "mistral" || endpointClass === "mistral-public";
	const modelStudioEndpoint = isModelStudioLike ? URL.parse(baseUrl ?? "") : null;
	const usesMaxTokens = endpointClass === "chutes-native" || endpointClass === "novita-native" || isMistral || isMoonshot || isCloudflareAiGateway || isZai || isTogether || modelStudioEndpoint && /(?:^|\.)(?:dashscope(?:-[^.]+)?|maas)\.aliyuncs\.com$/i.test(modelStudioEndpoint.hostname) && /^\/compatible-mode(?:\/|$)/i.test(modelStudioEndpoint.pathname) || isDefaultRoute && isDefaultRouteProvider(provider, "chutes");
	return {
		capabilities,
		defaults: {
			supportsStore: !isNonStandard && !isMistral && !usesExplicitProxyLikeEndpoint,
			supportsDeveloperRole: !isNonStandard && !isMoonshotLike && !usesConfiguredNonOpenAIEndpoint,
			supportsReasoningEffort: !isZai && !isTogether && !isMistral && endpointClass !== "xai-native" && (!usesExplicitProxyLikeEndpoint || reasoning),
			supportsUsageInStreaming: supportsOpenAICompletionsStreamingUsageCompat || !isNonStandard && (isLocalEndpoint || !usesConfiguredNonOpenAIEndpoint || supportsNativeStreamingUsageCompat),
			maxTokensField: usesMaxTokens ? "max_tokens" : "max_completion_tokens",
			seedField: isMistral ? "random_seed" : "seed",
			emitsDsmlToolCalls: isDeepSeek || isXiaomi || /(?:^|\/)deepseek(?:[-/]|$)/i.test(modelId ?? ""),
			thinkingFormat: isDeepSeek || isXiaomi ? "deepseek" : isZai ? "zai" : isTogether ? "together" : isOpenRouterLike ? "openrouter" : "openai",
			visibleReasoningDetailTypes: isOpenRouterLike ? ["response.output_text", "response.text"] : [],
			supportsStrictMode: publicOpenAIRoute || endpointClass === "azure-openai" || endpointClass === "openrouter",
			requiresTypedUnionBranches: isMoonshot,
			supportsJsonSchemaResponseFormat: publicOpenAIRoute && !lacksOpenAIJsonSchemaSupport(modelId),
			requiresReasoningContentOnAssistantMessages: isDeepSeek || isXiaomi,
			requiresNonEmptyUserOrAssistantMessage: isModelStudioLike,
			cacheControlFormat: isOpenRouterGemini || isModelStudioLike && endpointClass !== "custom" || isOpenRouterAnthropic || openRouterModelId?.startsWith("anthropic/") === true && provider === "deepinfra" ? "anthropic" : void 0,
			cacheControlSystemOnly: isOpenRouterGemini,
			cacheControlSharedSystem: isOpenRouterAnthropic,
			sessionAffinityFormat: isOpenRouterLike ? "openrouter" : "openai",
			returnsTruncatedOutput: usesConfiguredNonOpenAIEndpoint || isDefaultRoute && !isDefaultRouteProvider(provider, "openai"),
			supportsLongCacheRetention: !isOpenRouterGemini && !isModelStudioLike && provider !== "cloudflare-workers-ai" && provider !== "cloudflare-ai-gateway" && knownProviderFamily !== "together" && !baseUrl?.includes("api.cloudflare.com") && !baseUrl?.includes("gateway.ai.cloudflare.com") && !baseUrl?.includes("api.together.ai") && !baseUrl?.includes("api.together.xyz")
		}
	};
}
function resolveSessionAffinity(model, detectedFormat) {
	if (model.compat?.sendSessionAffinityHeaders !== true) return "none";
	if (detectedFormat === "openrouter" || model.compat.thinkingFormat === "openrouter" || model.compat.openRouterRouting !== void 0) return "openrouter";
	return "openai";
}
function resolveOpenAICompletionsCompat(model, resolveCapabilities) {
	const { defaults, capabilities } = detectOpenAICompletionsCompat(model, resolveCapabilities);
	const configured = model.compat;
	const thinkingFormat = configured?.thinkingFormat ?? defaults.thinkingFormat;
	const thinkingOffControlUndeclared = capabilities.usesExplicitProxyLikeEndpoint && thinkingFormat === "zai" && configured?.thinkingFormat === void 0 && !supportsOpenAIReasoningEffort({ compat: configured }, "none") && !supportsOpenAIReasoningEffort({ compat: configured }, "off") && resolveOpenAIReasoningEffortMapping("off", configured?.reasoningEffortMap) === void 0 && typeof model.thinkingLevelMap?.off !== "string";
	return {
		supportsStore: configured?.supportsStore ?? defaults.supportsStore,
		supportsDeveloperRole: configured?.supportsDeveloperRole ?? defaults.supportsDeveloperRole,
		supportsReasoningEffort: configured?.supportsReasoningEffort ?? defaults.supportsReasoningEffort,
		supportedReasoningEfforts: configured?.supportedReasoningEfforts,
		reasoningEffortMap: configured?.reasoningEffortMap,
		thinkingOffControlUndeclared,
		supportsUsageInStreaming: configured?.supportsUsageInStreaming ?? defaults.supportsUsageInStreaming,
		maxTokensField: configured?.maxTokensField ?? defaults.maxTokensField,
		seedField: configured?.seedField ?? defaults.seedField,
		requiresToolResultName: configured?.requiresToolResultName ?? false,
		requiresAssistantAfterToolResult: configured?.requiresAssistantAfterToolResult ?? false,
		requiresThinkingAsText: configured?.requiresThinkingAsText ?? false,
		requiresReasoningContentOnAssistantMessages: configured?.requiresReasoningContentOnAssistantMessages ?? defaults.requiresReasoningContentOnAssistantMessages,
		thinkingFormat,
		emitsDsmlToolCalls: configured?.emitsDsmlToolCalls ?? (configured?.thinkingFormat === "deepseek" || defaults.emitsDsmlToolCalls),
		openRouterRouting: configured?.openRouterRouting,
		vercelGatewayRouting: configured?.vercelGatewayRouting ?? {},
		zaiToolStream: configured?.zaiToolStream ?? false,
		supportsStrictMode: configured?.supportsStrictMode ?? defaults.supportsStrictMode,
		requiresTypedUnionBranches: configured?.requiresTypedUnionBranches ?? defaults.requiresTypedUnionBranches,
		supportsJsonSchemaResponseFormat: configured?.supportsJsonSchemaResponseFormat ?? defaults.supportsJsonSchemaResponseFormat,
		cacheControlFormat: configured?.cacheControlFormat ?? defaults.cacheControlFormat,
		cacheControlSystemOnly: configured?.cacheControlSystemOnly ?? defaults.cacheControlSystemOnly,
		cacheControlSharedSystem: configured?.cacheControlSharedSystem ?? defaults.cacheControlSharedSystem,
		sessionAffinity: resolveSessionAffinity(model, defaults.sessionAffinityFormat),
		supportsPromptCacheKey: resolveOpenAIPromptCacheKeySupport(model),
		supportsLongCacheRetention: configured?.supportsLongCacheRetention ?? (usesNativeOpenAICodexResponsesBackend(model) ? false : defaults.supportsLongCacheRetention),
		configuredSupportsLongCacheRetention: configured?.supportsLongCacheRetention,
		returnsTruncatedOutput: defaults.returnsTruncatedOutput,
		visibleReasoningDetailTypes: configured && "visibleReasoningDetailTypes" in configured ? configured.visibleReasoningDetailTypes ?? defaults.visibleReasoningDetailTypes : defaults.visibleReasoningDetailTypes,
		requiresNonEmptyUserOrAssistantMessage: configured?.requiresNonEmptyUserOrAssistantMessage ?? defaults.requiresNonEmptyUserOrAssistantMessage
	};
}
function clearOpenAICompletionsToolFields(payload) {
	delete payload.tools;
	delete payload.tool_choice;
	delete payload.parallel_tool_calls;
	delete payload.tool_stream;
	delete payload.functions;
	delete payload.function_call;
}
export { isOpenAICodexResponsesModel as a, resolveOpenAIPromptCacheKeySupport as c, isAzureOpenAICompatibleHost as d, resolveOpenAICompletionsResponseFormat as f, isNativeOpenAIEndpoint as i, resolveOpenAIRequestReasoningEfforts as l, shouldOmitOllamaCompatResponseFormat as m, detectOpenAICompletionsCompat as n, resolveCodexEndpointPolicy as o, resolveOpenAIResponsesTextFormat as p, isKnownOpenAIEndpoint as r, resolveOpenAICompletionsCompat as s, clearOpenAICompletionsToolFields as t, usesNativeOpenAICodexResponsesBackend as u };
