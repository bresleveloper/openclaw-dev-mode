import { i as isNativeOpenAIEndpoint } from "./openai-completions-compat-DdWLXsM4.mjs";
// packages/normalization-core/src/code-points.ts
function truncateCodePoints(text, maxCodePoints) {
	const limit = Math.max(0, Math.trunc(maxCodePoints) || 0);
	if (text.length <= limit) return text;
	const prefix = [];
	for (const codePoint of text) {
		if (prefix.length >= limit) break;
		prefix.push(codePoint);
	}
	return prefix.join("");
}
// packages/ai/src/providers/openai-prompt-cache.ts
const EXTENDED_RETENTION_MODELS = /* @__PURE__ */ new Set([
	"gpt-5.5",
	"gpt-5.5-pro",
	"gpt-5.4",
	"gpt-5.2",
	"gpt-5.1-codex-max",
	"gpt-5.1",
	"gpt-5.1-codex",
	"gpt-5.1-codex-mini",
	"gpt-5.1-chat-latest",
	"gpt-5",
	"gpt-5-codex",
	"gpt-4.1"
]);
function resolveOpenAIPromptCacheParams(model, cacheRetention, compat, promptCacheTtl, cachePrewarm) {
	const lifetime = resolveOpenAIPromptCacheLifetimeParams(model, cacheRetention, compat, promptCacheTtl);
	return cachePrewarm ? {
		...lifetime,
		prompt_cache_options: {
			...lifetime.prompt_cache_options,
			prewarm: true
		}
	} : lifetime;
}
function resolveOpenAIPromptCacheLifetimeParams(model, cacheRetention, compat, promptCacheTtl) {
	if (cacheRetention === "none" || !compat.supportsPromptCacheKey || !compat.supportsLongCacheRetention) return {};
	if (isOpenAIPromptCacheOptionsModel(model)) return promptCacheTtl || cacheRetention === "long" ? { prompt_cache_options: { ttl: promptCacheTtl ?? "30m" } } : {};
	if (cacheRetention !== "long") return {};
	const modelId = model.id.replace(/-\d{4}-\d{2}-\d{2}$/, "");
	return !isNativeOpenAIEndpoint(model) || EXTENDED_RETENTION_MODELS.has(modelId) ? { prompt_cache_retention: "24h" } : {};
}
function isOpenAIPromptCacheOptionsModel(model) {
	const version = /^gpt-(\d+)(?:\.(\d+))?(?:-|$)/.exec(model.id);
	return Boolean(version && (Number(version[1]) > 5 || Number(version[1]) === 5 && Number(version[2]) >= 6));
}
function resolveOpenAIPromptCacheLifetimeMs(model, cacheRetention, compat, promptCacheTtl) {
	const ttl = resolveOpenAIPromptCacheLifetimeParams(model, cacheRetention, compat, promptCacheTtl).prompt_cache_options?.ttl;
	if (ttl) return ttl === "12h" ? 432e5 : 18e5;
	return cacheRetention !== "none" && compat.supportsPromptCacheKey && isNativeOpenAIEndpoint(model) && isOpenAIPromptCacheOptionsModel(model) ? 18e5 : void 0;
}
const OPENAI_PROMPT_CACHE_KEY_MAX_LENGTH = 64;
function clampOpenAIPromptCacheKey(key) {
	if (key === void 0) return;
	return truncateCodePoints(key, 64);
}
export { resolveOpenAIPromptCacheParams as i, clampOpenAIPromptCacheKey as n, resolveOpenAIPromptCacheLifetimeMs as r, OPENAI_PROMPT_CACHE_KEY_MAX_LENGTH as t };
