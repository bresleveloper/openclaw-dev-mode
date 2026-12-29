import { r as getAiTransportHost } from "./host-rNTtYA72.mjs";
import { i as resolveOpenAIPromptCacheParams } from "./openai-prompt-cache-D9iB1_Am.mjs";
import { s as resolveOpenAICompletionsCompat } from "./openai-completions-compat-DdWLXsM4.mjs";
import { n as resolveCacheRetention } from "./github-copilot-headers-hh__Yd9K.mjs";
import { n as resolveOpencodeSessionHeaders, t as hasOpencodeSessionHeader } from "./session-affinity-wP55w4lC.mjs";
import { u as resolveOpenAIResponsesProfileCachePolicy } from "./openai-responses-payload-policy-CXAdf197.mjs";
import { randomUUID } from "node:crypto";
// packages/ai/src/providers/openai-responses-cache-retention.ts
function resolveOpenAIResponsesCacheRetention(model, options, compat) {
	const fallback = options?.cacheRetentionDefault;
	if (options?.cacheRetention !== void 0 || options?.promptCacheTtl !== void 0 || fallback !== "none" && fallback !== "short" && fallback !== "long" || !resolveOpenAIResponsesProfileCachePolicy(model)) return resolveCacheRetention(options?.cacheRetention);
	const capabilities = compat ?? resolveOpenAICompletionsCompat(model);
	if (!capabilities.supportsPromptCacheKey) return resolveCacheRetention(options?.cacheRetention);
	if (fallback === "long") {
		const lifetime = resolveOpenAIPromptCacheParams(model, fallback, capabilities);
		if (!lifetime.prompt_cache_retention && !lifetime.prompt_cache_options?.ttl) return resolveCacheRetention(options?.cacheRetention);
	}
	return resolveCacheRetention(void 0, fallback);
}
// packages/ai/src/transports/provider-transport-turn-state.ts
function resolveProviderTransportTurnState(model, params) {
	const normalizedProvider = model.provider.trim().toLowerCase();
	const allowRuntimePluginLoad = normalizedProvider === "openai" || normalizedProvider === "azure-openai" || normalizedProvider === "azure-openai-responses";
	return getAiTransportHost().plugin.resolveTransportTurnState({
		provider: model.provider,
		modelId: model.id,
		allowRuntimePluginLoad,
		context: {
			provider: model.provider,
			modelId: model.id,
			model,
			sessionId: params.sessionId,
			turnId: params.turnId,
			attempt: params.attempt,
			transport: params.transport
		}
	});
}
function filterProviderTurnHeadersForExplicitOpencodeSession(model, options, turnHeaders) {
	if (!turnHeaders || !hasOpencodeSessionHeader(model, options)) return turnHeaders;
	const filtered = Object.fromEntries(Object.entries(turnHeaders).filter(([name]) => name.toLowerCase() !== "x-opencode-session"));
	return Object.keys(filtered).length > 0 ? filtered : void 0;
}
function resolveProviderSimpleCompletionHeaders(model, options) {
	const optionHeaders = resolveOpencodeSessionHeaders(model, options);
	const turnState = resolveProviderTransportTurnState(model, {
		sessionId: options?.sessionId,
		turnId: randomUUID(),
		attempt: 1,
		transport: "stream"
	});
	return {
		...filterProviderTurnHeadersForExplicitOpencodeSession(model, { headers: optionHeaders }, turnState?.headers),
		...optionHeaders
	};
}
export { resolveOpenAIResponsesCacheRetention as i, resolveProviderSimpleCompletionHeaders as n, resolveProviderTransportTurnState as r, filterProviderTurnHeadersForExplicitOpencodeSession as t };
