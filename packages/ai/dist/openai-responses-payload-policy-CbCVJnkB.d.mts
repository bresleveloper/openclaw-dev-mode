type ResponsesEndpoint = {
  provider: string;
  api: string;
  baseUrl?: string;
};
declare function resolveOfficialOpenAIResponsesApi(params: ResponsesEndpoint): string | undefined;
declare function supportsNativeOpenAIResponsesEndpoint(params: ResponsesEndpoint): boolean;
declare function hasPersistentReasoningRoute(model: {
  api?: string;
  baseUrl?: string;
  params?: Record<string, unknown>;
}): boolean;
type OpenAIResponsesPayloadModel = {
  api?: unknown;
  baseUrl?: unknown;
  id?: unknown;
  provider?: unknown;
  contextTokens?: unknown;
  contextWindow?: unknown;
  compat?: unknown;
  thinkingLevelMap?: unknown;
};
type OpenAIResponsesPayloadPolicy = {
  allowsServiceTier: boolean;
  defaultManagedReasoningEffort: "none" | undefined;
  explicitContinuationOptIn: boolean;
  explicitStore: boolean | undefined;
  shouldStripDisabledReasoningPayload: boolean;
  shouldStripInputStatus: boolean;
  shouldStripPromptCache: boolean;
  shouldStripStore: boolean;
  usesInstructionsField: boolean;
};
declare function isOpenAIResponsesApi(api: string | null | undefined): boolean;
declare function resolveOpenAIResponsesProfileCachePolicy(model: Parameters<typeof resolveOfficialOpenAIResponsesApi>[0]): boolean;
declare function readCompatPayloadBoolean(compat: unknown, key: "cachesInstructions" | "supportsInstructions" | "supportsPromptCacheKey" | "supportsResponsesContinuation" | "supportsStore" | "supportsTopP"): boolean | undefined;
type OpenAIServiceTier = "auto" | "default" | "flex" | "priority" | "ultrafast";
type OpenAIWireServiceTier = OpenAIServiceTier | "fast";
declare function normalizeOpenAIServiceTier(value: unknown): OpenAIServiceTier | undefined;
declare function normalizeOpenAIWireServiceTier(value: unknown): OpenAIWireServiceTier | undefined;
declare function readOpenAIRequestServiceTier(body: string | Uint8Array): string | undefined;
declare function resolveOpenAIRequestTierForPricing(value: unknown, model: {
  provider: string;
  api: string;
  baseUrl?: string;
}, baseUrl?: string | undefined): OpenAIWireServiceTier | undefined;
declare function resolveOpenAIResponsesNativePricing(model: {
  provider: string;
  api: string;
  baseUrl?: string;
}, baseUrl?: string | undefined): boolean;
declare function resolveOpenAIResponsesRequestServiceTier(model: OpenAIResponsesPayloadModel, extraParams?: Record<string, unknown>): OpenAIServiceTier | undefined;
declare function resolveOpenAIResponsesRequestContextTokens(model: OpenAIResponsesPayloadModel, extraParams?: Record<string, unknown>, serviceTiers?: readonly string[]): number | undefined;
declare function resolveOpenAIResponsesPayloadPolicy(model: OpenAIResponsesPayloadModel, options?: {
  storeMode?: "provider-policy" | "transport-default" | "disable" | "preserve";
  enablePromptCacheStripping?: boolean;
}): OpenAIResponsesPayloadPolicy;
declare function applyOpenAIResponsesPayloadPolicy(payloadObj: Record<string, unknown>, policy: OpenAIResponsesPayloadPolicy): void;
export { normalizeOpenAIServiceTier as a, readOpenAIRequestServiceTier as c, resolveOpenAIResponsesPayloadPolicy as d, resolveOpenAIResponsesProfileCachePolicy as f, supportsNativeOpenAIResponsesEndpoint as g, hasPersistentReasoningRoute as h, isOpenAIResponsesApi as i, resolveOpenAIRequestTierForPricing as l, resolveOpenAIResponsesRequestServiceTier as m, OpenAIWireServiceTier as n, normalizeOpenAIWireServiceTier as o, resolveOpenAIResponsesRequestContextTokens as p, applyOpenAIResponsesPayloadPolicy as r, readCompatPayloadBoolean as s, OpenAIServiceTier as t, resolveOpenAIResponsesNativePricing as u };