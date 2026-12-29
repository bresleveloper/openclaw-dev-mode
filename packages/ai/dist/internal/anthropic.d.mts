import { A as supportsClaudeNativeXhighEffort, C as resolveClaudeSonnet55ModelIdentity, E as supportsClaudeAdaptiveThinking, S as resolveClaudeOpusSonnet56ModelIdentity, _ as resolveClaudeModelIdentity, b as resolveClaudeOpus55ModelIdentity, c as bindsClaudeThinkingPrefix, d as requiresClaudeBetweenToolsThinking, f as requiresClaudeDefaultSampling, h as resolveClaudeHaiku55ModelIdentity, k as supportsClaudeNativeMaxEffort, m as resolveClaudeFable5ModelIdentity, p as requiresClaudeMandatoryAdaptiveThinking, v as resolveClaudeMythos5ModelIdentity, w as resolveClaudeSonnet5ModelIdentity, x as resolveClaudeOpus5ModelIdentity, y as resolveClaudeNativeThinkingLevelMap } from "../observe-async-iterator-DypAoiyo.mjs";
import { F as ModelRequestHeaders, Lt as AssistantMessageDiagnostic, M as Model, dt as TextContent, f as Context, lt as StreamFunction, ot as SimpleStreamOptions, st as StopReason, t as AnthropicMessagesCompat, xt as Usage } from "../types-DBx6YwEE.mjs";
import { i as AnthropicThinkingDisplay, n as AnthropicEffort, r as AnthropicOptions, t as AnthropicContextManagementOptions } from "../provider-options-CDCPzmpE.mjs";
import "../types-BduJ-sZq.mjs";
import "../index-CQ973RhE.mjs";
import { a as prepareAnthropicInputSchema, c as resolveOriginalAnthropicToolName, i as normalizeAnthropicToolChoice, l as toClaudeCodeToolName, n as AnthropicToolProjection, o as projectAnthropicTools, r as normalizeAnthropicToolCallId, s as reconcileAnthropicToolChoice, t as AnthropicProjectedToolChoice } from "../anthropic-tool-projection-XUuK7Yc_.mjs";
import { a as buildAnthropicSystemBlocks, m as applyAnthropicThinkingOptions, s as isDirectAnthropicModel } from "../anthropic-payload-policy-D1XPalE2.mjs";
import { MessageCreateParams } from "@anthropic-ai/sdk/resources/messages.js";
type AnthropicStreamOptions = AnthropicOptions & {
  authProfileId?: string;
};
export declare const streamAnthropic: StreamFunction<"anthropic-messages", AnthropicStreamOptions>;
export declare const streamSimpleAnthropic: StreamFunction<"anthropic-messages", SimpleStreamOptions & AnthropicContextManagementOptions & {
  authProfileId?: string;
  toolChoice?: AnthropicStreamOptions["toolChoice"];
  thinkingDisplay?: AnthropicOptions["thinkingDisplay"];
  onClaudeCodeVersionRequired?: AnthropicOptions["onClaudeCodeVersionRequired"];
  onFastModeUnsupported?: AnthropicOptions["onFastModeUnsupported"];
}>;
export declare function isAnthropicOAuthApiKey(apiKey: unknown): boolean;
export declare function usesFoundryBearerAuth(model: {
  provider?: string;
  authHeader?: boolean;
  headers?: ModelRequestHeaders;
}): boolean;
export declare function omitFoundryBearerCredentialHeaders(headers?: ModelRequestHeaders): ModelRequestHeaders | undefined;
export declare const ANTHROPIC_CLAUDE_CODE_VERSION = "2.1.280";
export declare function readRequiredClaudeCodeVersion(error: unknown): string | undefined;
export declare function raiseClaudeCodeVersionFloor(required: string): boolean;
export declare function resetLearnedClaudeCodeVersionForTest(): void;
export declare function isUnsupportedClaudeFastModeError(error: unknown): boolean;
export declare function buildAnthropicClaudeCodeIdentity(betaHeader: string | undefined, ...headerSources: (ModelRequestHeaders | undefined)[]): {
  headers: Record<string, string>;
  version: string;
};
type ReplayModelRef = {
  provider?: string;
  api?: string;
  modelId?: string;
  responseModelId?: string;
  modelParams?: Record<string, unknown>;
};
export declare function usesClaudeFable5MessagesContract(model: {
  id?: string;
  params?: Record<string, unknown>;
  api?: string;
}): boolean;
export declare function usesClaudeStreamingRefusalContract(model: {
  id?: string;
  params?: Record<string, unknown>;
  api?: string;
}): boolean;
export declare function requiresClaudeAdaptiveThinking(model: {
  id?: string;
  params?: Record<string, unknown>;
  api?: string;
}): boolean;
export declare function defaultsClaudeAdaptiveThinking(model: {
  id?: string;
  params?: Record<string, unknown>;
  api?: string;
}): boolean;
export declare function resolveAnthropicThinkingEffort(model: Model<"anthropic-messages">, level: SimpleStreamOptions["reasoning"]): AnthropicEffort;
export declare function mapAnthropicStopReason(reason: string | undefined): StopReason;
export declare function prepareClaudeNoPrefillRequestContext(model: Model, context: Context): Context;
export declare function applyClaudeRequestContract(params: {
  temperature?: unknown;
  top_p?: unknown;
  top_k?: unknown;
  service_tier?: unknown;
}, model: {
  id?: string;
  params?: Record<string, unknown>;
  api?: string;
}): void;
export declare function prepareModelBoundThinkingReplay(target: Pick<Model, "api" | "provider" | "id" | "params">): (source: ReplayModelRef) => "default" | "preserve" | "drop";
export declare function withoutAnthropicProgressUpdateSignature(block: TextContent): TextContent;
export declare function applyAnthropicRefusal(output: {
  stopReason: string;
  errorMessage?: string;
  diagnostics?: AssistantMessageDiagnostic[];
}, stopDetails: unknown, provider: string): void;
export declare const ANTHROPIC_SERVER_SIDE_FALLBACK_BETA = "server-side-fallback-2026-07-01";
export declare const ANTHROPIC_SERVER_SIDE_FALLBACKS: "default";
export declare const CLAUDE_OPUS_FALLBACK_MODEL_COST: {
  readonly input: 5;
  readonly output: 25;
  readonly cacheRead: 0.5;
  readonly cacheWrite: 6.25;
};
export type AnthropicFallbackBoundary = {
  fromModel: string | null;
  toModel: string | null;
};
export declare function resolveAnthropicBillingModel<T extends Model>(model: T, speed: MessageCreateParams["speed"]): T;
export declare function resolveAnthropicFallbackServingModelCost(params: {
  requestedModelId: string;
  servingModelId: string | null;
  requestedCost: Model["cost"];
}): Model["cost"];
export declare function readAnthropicFallbackBoundary(block: unknown): AnthropicFallbackBoundary | null;
export declare function applyAnthropicFallbackBoundary(params: {
  output: {
    content: Array<{
      type: string;
    }>;
    responseModel?: string;
    diagnostics?: AssistantMessageDiagnostic[];
  };
  boundary: AnthropicFallbackBoundary;
  provider: string;
}): void;
export declare const ANTHROPIC_OMITTED_REASONING_TEXT = "[assistant reasoning omitted]";
export declare function applyAnthropicThinkingBindingControls(params: {
  thinking?: unknown;
}, directApiKeyBetaHeader: string | undefined): {
  "anthropic-beta": string;
} | undefined;
export declare function readAnthropicInputTransformations(event: unknown): unknown[] | undefined;
export declare function logAnthropicThinkingDrops(transformations: unknown[] | undefined): void;
export declare function findActiveAnthropicToolTurnAssistantIndex(messages: readonly unknown[]): number;
export declare function applyAnthropicFastModePricing<T extends Model>(model: T): T;
type AnthropicUsagePayload = {
  input_tokens?: unknown;
  output_tokens?: unknown;
  cache_read_input_tokens?: unknown;
  cache_creation_input_tokens?: unknown;
  cache_creation?: unknown;
  iterations?: unknown;
};
export type AnthropicCacheWriteUsage = {
  cacheWrite5m?: number;
  cacheWrite1h?: number;
};
export type AnthropicPromptUsageSnapshot = {
  input: number;
  cacheRead: number;
  cacheWrite: number;
};
export type AnthropicIterationUsageSnapshot = {
  contextPromptTokens: number;
  totalTokens: number;
};
export type AnthropicIterationUsageResult = {
  state: "absent";
} | {
  state: "invalid";
} | {
  state: "valid";
  usage: AnthropicIterationUsageSnapshot;
};
export declare function readAnthropicUsageTokenCount(value: unknown): number | undefined;
export declare function readAnthropicCacheWriteUsage(usage: AnthropicUsagePayload): AnthropicCacheWriteUsage;
export declare function readAnthropicPromptUsageSnapshot(usage: AnthropicUsagePayload): AnthropicPromptUsageSnapshot | undefined;
export declare function readLastAnthropicIterationUsage(usage: AnthropicUsagePayload): AnthropicIterationUsageResult;
export declare function applyAnthropicMessageStartUsage(target: Usage, reportedPayload: AnthropicUsagePayload, model?: {
  compat?: AnthropicMessagesCompat;
}): AnthropicPromptUsageSnapshot | undefined;
export declare function applyAnthropicMessageDeltaUsage(target: Usage, reportedUsage: AnthropicUsagePayload | undefined, messageStartPromptUsage: AnthropicPromptUsageSnapshot | undefined, model?: {
  compat?: AnthropicMessagesCompat;
}): void;
export { type AnthropicEffort, type AnthropicOptions, AnthropicProjectedToolChoice, type AnthropicThinkingDisplay, AnthropicToolProjection, applyAnthropicThinkingOptions, bindsClaudeThinkingPrefix, buildAnthropicSystemBlocks, isDirectAnthropicModel, normalizeAnthropicToolCallId, normalizeAnthropicToolChoice, prepareAnthropicInputSchema, projectAnthropicTools, reconcileAnthropicToolChoice, requiresClaudeBetweenToolsThinking, requiresClaudeDefaultSampling, requiresClaudeMandatoryAdaptiveThinking, resolveClaudeFable5ModelIdentity, resolveClaudeHaiku55ModelIdentity, resolveClaudeModelIdentity, resolveClaudeMythos5ModelIdentity, resolveClaudeNativeThinkingLevelMap, resolveClaudeOpus55ModelIdentity, resolveClaudeOpus5ModelIdentity, resolveClaudeOpusSonnet56ModelIdentity, resolveClaudeSonnet55ModelIdentity, resolveClaudeSonnet5ModelIdentity, resolveOriginalAnthropicToolName, supportsClaudeAdaptiveThinking, supportsClaudeNativeMaxEffort, supportsClaudeNativeXhighEffort, toClaudeCodeToolName };