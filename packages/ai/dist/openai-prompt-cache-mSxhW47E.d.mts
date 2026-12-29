import { M as Model, R as OpenAICompletionsCompat, u as CacheRetention, ut as StreamOptions } from "./types-DBx6YwEE.mjs";
import "./types-BduJ-sZq.mjs";
declare function resolveOpenAIPromptCacheParams(model: Pick<Model, "id" | "provider" | "baseUrl">, cacheRetention: CacheRetention, compat: Required<Pick<OpenAICompletionsCompat, "supportsPromptCacheKey" | "supportsLongCacheRetention">>, promptCacheTtl?: StreamOptions["promptCacheTtl"], cachePrewarm?: StreamOptions["cachePrewarm"]): {
  prompt_cache_retention?: "24h";
  prompt_cache_options?: {
    ttl?: "30m" | "12h";
    prewarm?: boolean;
  };
};
declare function resolveOpenAIPromptCacheLifetimeMs(model: Pick<Model, "id" | "provider" | "baseUrl">, cacheRetention: CacheRetention, compat: Required<Pick<OpenAICompletionsCompat, "supportsPromptCacheKey" | "supportsLongCacheRetention">>, promptCacheTtl?: StreamOptions["promptCacheTtl"]): number | undefined;
declare const OPENAI_PROMPT_CACHE_KEY_MAX_LENGTH = 64;
declare function clampOpenAIPromptCacheKey(key: string | undefined): string | undefined;
export { resolveOpenAIPromptCacheParams as i, clampOpenAIPromptCacheKey as n, resolveOpenAIPromptCacheLifetimeMs as r, OPENAI_PROMPT_CACHE_KEY_MAX_LENGTH as t };