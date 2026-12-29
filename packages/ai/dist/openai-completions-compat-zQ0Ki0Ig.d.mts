import { M as Model, R as OpenAICompletionsCompat } from "./types-DBx6YwEE.mjs";
import { t as OpenAIApiReasoningEffort } from "./openai-reasoning-effort-B1F5On3z.mjs";
import "./index-CQ973RhE.mjs";
import { a as AiProviderRequestPolicyInput, i as AiProviderRequestCapabilities } from "./host-BKk46-iS.mjs";
type OpenAICompletionsSessionAffinity = "none" | "openai" | "openrouter";
type OpenAICompletionsSeedField = "seed" | "random_seed";
type OpenAICompletionsCompatDefaults = {
  supportsStore: boolean;
  supportsDeveloperRole: boolean;
  supportsReasoningEffort: boolean;
  supportsUsageInStreaming: boolean;
  maxTokensField: "max_completion_tokens" | "max_tokens";
  seedField: OpenAICompletionsSeedField;
  thinkingFormat: "openai" | "openrouter" | "deepseek" | "together" | "zai";
  emitsDsmlToolCalls: boolean;
  visibleReasoningDetailTypes: string[];
  supportsStrictMode: boolean;
  requiresTypedUnionBranches: boolean;
  supportsJsonSchemaResponseFormat: boolean;
  requiresReasoningContentOnAssistantMessages: boolean;
  requiresNonEmptyUserOrAssistantMessage: boolean;
  cacheControlFormat?: OpenAICompletionsCompat["cacheControlFormat"];
  cacheControlSystemOnly: boolean;
  cacheControlSharedSystem: boolean;
  sessionAffinityFormat: Exclude<OpenAICompletionsSessionAffinity, "none">;
  supportsLongCacheRetention: boolean;
  /** Returns a reply cut short by its output cap; OpenAI fails a cut-short reasoning reply (400). */
  returnsTruncatedOutput: boolean;
};
type ResolvedOpenAICompletionsCompat = Omit<Required<OpenAICompletionsCompat>, "supportsTools" | "cacheControlFormat" | "openRouterRouting" | "sendSessionAffinityHeaders" | "reasoningEffortMap" | "supportedReasoningEfforts" | "seedField"> & Pick<OpenAICompletionsCompat, "reasoningEffortMap" | "supportedReasoningEfforts"> & {
  cacheControlFormat?: OpenAICompletionsCompat["cacheControlFormat"];
  openRouterRouting?: OpenAICompletionsCompat["openRouterRouting"];
  sessionAffinity: OpenAICompletionsSessionAffinity;
  visibleReasoningDetailTypes: string[];
  configuredSupportsLongCacheRetention?: boolean;
  returnsTruncatedOutput: boolean;
  thinkingOffControlUndeclared: boolean;
  seedField?: OpenAICompletionsSeedField;
};
declare function isNativeOpenAIEndpoint(model: {
  provider?: string;
  baseUrl?: string;
}): boolean;
declare function isKnownOpenAIEndpoint(model: {
  provider?: string;
  baseUrl?: string;
}): boolean;
declare function resolveOpenAIRequestReasoningEfforts(model: {
  id?: string;
  provider?: string;
  baseUrl?: string;
  api?: string | null;
  compat?: unknown;
}, requested: string): readonly OpenAIApiReasoningEffort[] | undefined;
declare function isOpenAICodexResponsesModel(model: {
  provider?: string;
  api?: string;
  baseUrl?: string;
}): boolean;
declare function resolveCodexEndpointPolicy(baseUrl?: string): {
  native: boolean;
  audioInput: string;
};
declare function usesNativeOpenAICodexResponsesBackend(model: {
  provider?: string;
  api?: string;
  baseUrl?: string;
}): boolean;
declare function resolveOpenAIPromptCacheKeySupport(model: {
  api?: string;
  provider?: string;
  baseUrl?: string;
  compat?: Pick<OpenAICompletionsCompat, "supportsPromptCacheKey" | "supportsLongCacheRetention"> | null;
}): boolean;
declare function detectOpenAICompletionsCompat(model: Pick<Model<"openai-completions">, "provider" | "baseUrl" | "id" | "reasoning"> & {
  compat?: Model["compat"] | null;
}, resolveCapabilities?: (input: AiProviderRequestPolicyInput) => AiProviderRequestCapabilities): {
  capabilities: AiProviderRequestCapabilities;
  defaults: OpenAICompletionsCompatDefaults;
};
declare function resolveOpenAICompletionsCompat(model: Pick<Model<"openai-completions">, "id" | "provider" | "baseUrl" | "compat" | "reasoning" | "thinkingLevelMap">, resolveCapabilities?: (input: AiProviderRequestPolicyInput) => AiProviderRequestCapabilities): ResolvedOpenAICompletionsCompat;
declare function clearOpenAICompletionsToolFields(payload: Record<string, unknown>): void;
export { isNativeOpenAIEndpoint as a, resolveOpenAICompletionsCompat as c, usesNativeOpenAICodexResponsesBackend as d, isKnownOpenAIEndpoint as i, resolveOpenAIPromptCacheKeySupport as l, clearOpenAICompletionsToolFields as n, isOpenAICodexResponsesModel as o, detectOpenAICompletionsCompat as r, resolveCodexEndpointPolicy as s, ResolvedOpenAICompletionsCompat as t, resolveOpenAIRequestReasoningEfforts as u };