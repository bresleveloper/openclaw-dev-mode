import { M as Model, U as PreparedSystemPrompt, ot as SimpleStreamOptions } from "./types-DBx6YwEE.mjs";
import "./index-CQ973RhE.mjs";
import { r as AnthropicOptions, t as AnthropicContextManagementOptions } from "./provider-options-CDCPzmpE.mjs";
import { TextBlockParam } from "@anthropic-ai/sdk/resources/messages.js";
declare function applyAnthropicThinkingOptions(model: Model<"anthropic-messages">, resolved: Pick<AnthropicOptions, "thinkingEnabled" | "thinkingBudgetTokens" | "effort"> & {
  maxTokens: number;
}, options: Pick<SimpleStreamOptions, "reasoning" | "thinkingBudgets"> | undefined, profile: "provider" | "transport"): SimpleStreamOptions["reasoning"];
declare function resolveCompletionTokenReservation(model: Model, maxTokens: number, reasoning: SimpleStreamOptions["reasoning"]): number;
/** @deprecated Anthropic-family provider payload helper; do not use from third-party plugins. */
type AnthropicServiceTier = "auto" | "standard_only";
/** @deprecated Anthropic-family provider payload helper; do not use from third-party plugins. */
type AnthropicEphemeralCacheControl = {
  type: "ephemeral";
  ttl?: "1h" | "5m";
};
type AnthropicPayloadPolicyInput = {
  api?: string;
  baseUrl?: string;
  cacheRetention?: "short" | "long" | "none";
  cacheTtlPruning?: AnthropicContextManagementOptions["cacheTtlPruning"];
  contextWindow?: unknown;
  enableCacheControl?: boolean;
  provider?: string;
  serviceTier?: AnthropicServiceTier;
};
/** @deprecated Anthropic-family provider payload helper; do not use from third-party plugins. */
type AnthropicPayloadPolicy = ReturnType<typeof resolveAnthropicPayloadPolicy>;
declare function isDirectAnthropicModel(model: {
  provider?: unknown;
  baseUrl?: string;
}, env?: {
  ANTHROPIC_BASE_URL?: string;
}): boolean;
declare function supportsAnthropicServerSideFallback(model: Model<"anthropic-messages">): boolean;
declare function isAnthropicServerToolClearingEnabled(model: {
  provider?: unknown;
  api?: unknown;
  baseUrl?: string;
}, apiKey?: string): boolean;
declare function resolveAnthropicEphemeralCacheControl(baseUrl: string | undefined, cacheRetention: AnthropicPayloadPolicyInput["cacheRetention"]): AnthropicEphemeralCacheControl | undefined;
declare function resolveAnthropicCacheOptions(model: Model<"anthropic-messages">, cacheRetention?: "short" | "long" | "none"): {
  cacheControl: AnthropicEphemeralCacheControl | undefined;
  supportsCacheControlOnTools: boolean;
};
declare function buildAnthropicSystemBlocks(systemPrompt: string | undefined, isOAuthToken: boolean, cacheControl: AnthropicEphemeralCacheControl | undefined, claudeCodeVersion?: string, preparedSystemPrompt?: PreparedSystemPrompt): TextBlockParam[] | undefined;
declare function applyAnthropicRequestCacheControl(payload: {
  system?: unknown;
  tools?: unknown;
  messages?: unknown;
}, cacheControl: AnthropicEphemeralCacheControl | undefined, supportsCacheControlOnTools: boolean, cacheBreakpointOptOutMessageIndexes?: ReadonlySet<number>): void;
/** @deprecated Anthropic-family provider payload helper; do not use from third-party plugins. */
declare function resolveAnthropicPayloadPolicy(input: AnthropicPayloadPolicyInput, model?: Model): {
  allowsServiceTier: boolean;
  cacheControl: AnthropicEphemeralCacheControl | undefined;
  serviceTier: AnthropicServiceTier | undefined;
  toolClearing?: {
    trigger: number;
    clearAtLeast: number;
    tools: {
      allow?: string[];
      deny?: string[];
    } | undefined;
  } | undefined;
};
type AnthropicContextManagementPayload = {
  context_management?: unknown;
  tools?: unknown;
  messages?: unknown;
};
declare function applyAnthropicContextManagementToRequest(payload: AnthropicContextManagementPayload, model: Model, options: AnthropicContextManagementOptions | undefined, directApiKeyBetaHeader: string | undefined): void;
declare function resolveAnthropicRequestBetaHeader(payload: AnthropicContextManagementPayload & {
  fallbacks?: unknown;
}, directApiKeyBetaHeader: string | undefined): string | undefined;
declare function logAnthropicContextEdits(event: unknown): void;
/** @deprecated Anthropic-family provider payload helper; do not use from third-party plugins. */
declare function applyAnthropicPayloadPolicyToParams(payloadObj: Record<string, unknown>, policy: AnthropicPayloadPolicy, cacheBreakpointOptOutMessageIndexes: ReadonlySet<number>): void;
/** @deprecated Anthropic-family provider payload helper; do not use from third-party plugins. */
declare function applyAnthropicEphemeralCacheControlMarkers(payloadObj: Record<string, unknown>, cacheControl?: AnthropicEphemeralCacheControl | null): void;
export { buildAnthropicSystemBlocks as a, logAnthropicContextEdits as c, resolveAnthropicPayloadPolicy as d, resolveAnthropicRequestBetaHeader as f, resolveCompletionTokenReservation as h, applyAnthropicRequestCacheControl as i, resolveAnthropicCacheOptions as l, applyAnthropicThinkingOptions as m, applyAnthropicEphemeralCacheControlMarkers as n, isAnthropicServerToolClearingEnabled as o, supportsAnthropicServerSideFallback as p, applyAnthropicPayloadPolicyToParams as r, isDirectAnthropicModel as s, applyAnthropicContextManagementToRequest as t, resolveAnthropicEphemeralCacheControl as u };