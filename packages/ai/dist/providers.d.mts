import { n as ApiRegistry } from "./api-registry-BTRkjvST.mjs";
import { n as clampOpenAIPromptCacheKey, t as OPENAI_PROMPT_CACHE_KEY_MAX_LENGTH } from "./openai-prompt-cache-mSxhW47E.mjs";
export declare const BUILT_IN_API_PROVIDER_SOURCE_ID = "core:built-in";
export declare function registerBuiltInApiProviders(registry: ApiRegistry): void;
export declare function resetApiProviders(registry: ApiRegistry): void;
export { OPENAI_PROMPT_CACHE_KEY_MAX_LENGTH, clampOpenAIPromptCacheKey };