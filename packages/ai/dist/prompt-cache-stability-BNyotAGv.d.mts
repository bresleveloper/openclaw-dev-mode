import "@anthropic-ai/sdk/resources/messages.js";
/** A prewarm the request's own settings rule out, refused before anything is sent. */
declare function promptCachePrewarmRefusal(reason: string): Error;
/**
 * Whether a failed prewarm was refused before sending. It reaches the caller as the message of a
 * failed run, so the message carries the mark: no provider was contacted, nothing to back off.
 */
declare function isPromptCachePrewarmRefusal(error: unknown): boolean;
declare function isToolChoiceCacheNeutral(api: string): boolean;
declare function sortPromptCacheToolsByName<T extends {
  readonly name?: string;
  readonly wireName?: string;
  readonly description?: string;
}>(tools: readonly T[]): T[];
declare function normalizeStructuredPromptSection(text: string): string;
declare function normalizePromptCapabilityIds(capabilities: ReadonlyArray<string>): string[];
export { isPromptCachePrewarmRefusal as a, sortPromptCacheToolsByName as i, normalizePromptCapabilityIds as n, promptCachePrewarmRefusal as o, normalizeStructuredPromptSection as r, isToolChoiceCacheNeutral as t };