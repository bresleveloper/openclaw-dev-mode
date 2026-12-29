import { TSchema } from "typebox";
declare const MODEL_DATA_THINKING_FORMATS: readonly ["openai", "openrouter", "deepseek", "together", "qwen", "qwen-chat-template", "zai"];
type ModelDataThinkingFormat = (typeof MODEL_DATA_THINKING_FORMATS)[number];
declare const MODEL_DATA_THINKING_LEVELS: readonly ["off", "minimal", "low", "medium", "high", "xhigh", "max"];
type ModelDataThinkingLevel = (typeof MODEL_DATA_THINKING_LEVELS)[number];
type ModelDataThinkingLevelMap = Partial<Record<ModelDataThinkingLevel, string | null>>;
type ModelDataImageInputConfig = {
  maxBytes?: number;
  maxPixels?: number;
  maxSidePx?: number;
  preferredSidePx?: number;
  tokenMode?: "tile" | "detail" | "provider";
};
type ModelDataMediaInputConfig = {
  image?: ModelDataImageInputConfig;
};
type ModelDataCostRates = {
  input: number;
  output: number;
  cacheRead: number;
  cacheWrite: number;
};
type ModelDataRawPricingTier = ModelDataCostRates & {
  range: [number, number] | [number];
};
type ModelRoutingSortConfig = {
  by?: string;
  partition?: string | null;
};
type ModelRoutingMaxPrice = {
  prompt?: number | string;
  completion?: number | string;
  image?: number | string;
  audio?: number | string;
  request?: number | string;
};
type ModelRoutingPercentiles = {
  p50?: number;
  p75?: number;
  p90?: number;
  p99?: number;
};
type ProviderRefusalReview = {
  explanation: string;
  continuation?: {
    message: string;
  };
  errorType?: string;
};
declare function readProviderRefusalReview(value: unknown): ProviderRefusalReview | undefined;
interface DiagnosticErrorInfo {
  name?: string;
  message: string;
  stack?: string;
  code?: string | number;
}
interface AssistantMessageDiagnostic {
  type: string;
  timestamp: number;
  error?: DiagnosticErrorInfo;
  details?: Record<string, unknown>;
}
declare function isProviderRefusalAssistantError(message: {
  diagnostics?: AssistantMessageDiagnostic[];
} | null | undefined): boolean;
declare function formatThrownValue(value: unknown): string;
declare function extractDiagnosticError(error: unknown): DiagnosticErrorInfo;
declare function createAssistantMessageDiagnostic(type: string, error: unknown, details?: Record<string, unknown>): AssistantMessageDiagnostic;
declare function appendAssistantMessageDiagnostic(message: {
  diagnostics?: AssistantMessageDiagnostic[];
}, diagnostic: AssistantMessageDiagnostic): void;
declare const REASONING_DISABLED_ERROR_CODE = "reasoning_disabled";
declare function formatReasoningDisabledError(message: Pick<AssistantMessage, "provider" | "model" | "stopReason">): string;
declare function recordSuppressedReasoning(message: AssistantMessage): Error | undefined;
type KnownApi = "openai-completions" | "mistral-conversations" | "openai-responses" | "azure-openai-responses" | "openai-chatgpt-responses" | "anthropic-messages" | "bedrock-converse-stream" | "google-generative-ai" | "google-interactions" | "google-vertex";
type Api = KnownApi | (string & {});
type KnownImagesApi = "openrouter-images";
type ImagesApi = KnownImagesApi | (string & {});
type Provider = string;
type KnownImagesProvider = "openrouter";
type ImagesProvider = string;
type ThinkingLevel = Exclude<ModelDataThinkingLevel, "off">;
type ModelThinkingLevel = ModelDataThinkingLevel;
type ThinkingLevelMap = ModelDataThinkingLevelMap;
interface ThinkingBudgets {
  minimal?: number;
  low?: number;
  medium?: number;
  high?: number;
  max?: number;
}
type CacheRetention = "none" | "short" | "long";
type Transport = "sse" | "websocket" | "websocket-cached" | "auto";
type MaybePromise<T> = T | Promise<T>;
interface ProviderResponse {
  status: number;
  headers: Record<string, string>;
}
type ModelRequestHeaders = Record<string, string | null>;
interface StreamOptions {
  temperature?: number;
  maxTokens?: number;
  responseFormat?: Record<string, unknown>;
  stop?: string[];
  signal?: AbortSignal;
  apiKey?: string;
  transport?: Transport;
  cacheRetention?: CacheRetention;
  cacheRetentionDefault?: CacheRetention;
  promptCacheTtl?: "30m" | "12h";
  cachePrewarm?: true;
  sessionId?: string;
  requestId?: string;
  promptCacheKey?: string;
  onPayload?: (payload: unknown, model: Model) => MaybePromise<unknown>;
  onResponse?: (response: ProviderResponse, model: Model) => void | Promise<void>;
  onProviderWait?: (reason: "response" | "slot" | null) => void;
  onActiveResponse?: (control: {
    steer(messages: readonly UserMessage[]): Promise<boolean>;
    needsContinuation?: () => boolean;
  }) => (() => void) | void;
  asyncToolExecution?: boolean;
  headers?: ModelRequestHeaders;
  timeoutMs?: number;
  /** @deprecated Ignored by built-in text transports; retries are owned by the host runner. */
  maxRetries?: number;
  maxRetryDelayMs?: number;
  metadata?: Record<string, unknown>;
}
type ProviderStreamOptions = StreamOptions & Record<string, unknown>;
interface ImagesOptions {
  signal?: AbortSignal;
  apiKey?: string;
  onPayload?: (payload: unknown, model: ImagesModel) => MaybePromise<unknown>;
  onResponse?: (response: ProviderResponse, model: ImagesModel) => void | Promise<void>;
  headers?: Record<string, string>;
  timeoutMs?: number;
  maxRetries?: number;
  maxRetryDelayMs?: number;
  metadata?: Record<string, unknown>;
}
type ProviderImagesOptions = ImagesOptions & Record<string, unknown>;
interface SimpleStreamOptions extends StreamOptions {
  serviceTier?: "default" | "priority";
  reasoning?: ModelThinkingLevel;
  thinkingBudgets?: ThinkingBudgets;
}
type StreamFunction<TApi extends Api = Api, TOptions extends StreamOptions = StreamOptions> = (model: Model<TApi>, context: Context, options?: TOptions) => AssistantMessageEventStreamContract;
type ImagesFunction<TApi extends ImagesApi = ImagesApi, TOptions extends ImagesOptions = ImagesOptions> = (model: ImagesModel<TApi>, context: ImagesContext, options?: TOptions) => Promise<AssistantImages>;
interface TextSignatureV1 {
  v: 1;
  id: string;
  phase?: "commentary" | "final_answer";
}
interface TextContent {
  type: "text";
  text: string;
  textSignature?: string;
}
interface ThinkingContent {
  type: "thinking";
  thinking: string;
  thinkingSignature?: string;
  redacted?: boolean;
}
interface ProviderReplayState {
  v: 1;
  type: string;
  id?: string;
  data: string;
  replayIndex?: number;
  provider: Provider;
  api: Api;
  model: string;
  baseUrlHash?: string;
  sessionHash?: string;
  authProfileHash?: string;
}
interface ImageContent {
  type: "image";
  data: string;
  mimeType: string;
}
interface ToolCall {
  async?: true;
  type: "toolCall";
  id: string;
  name: string;
  arguments: Record<string, unknown>;
  partialJson?: string;
  argumentsSignature?: {
    value: string;
    raw: string;
  };
  thoughtSignature?: string;
  thoughtSignatureFormat?: "google" | "provider_specific_fields" | "tool_call" | "function";
  executionMode?: "sequential" | "parallel";
  /** Display-only link to the enclosing call, such as a Code Mode script; never sent to providers. */
  parentToolCallId?: string;
}
interface Usage {
  input: number;
  output: number;
  cacheRead: number;
  cacheWrite: number;
  cacheTelemetry?: {
    state: "available" | "unavailable";
  };
  /** Input and writes without a read measurement in a mixed set of calls. */
  cacheUnmeasuredInput?: number;
  cacheWrite1h?: number;
  cacheWrite5m?: number;
  usageReport?: {
    state: "available" | "unavailable";
  };
  generationTokensPerSecond?: number;
  contextUsage?: {
    state: "available";
    promptTokens: number;
    totalTokens: number;
  } | {
    state: "unavailable";
  };
  totalTokens: number;
  cost: {
    input: number;
    output: number;
    cacheRead: number;
    cacheWrite: number;
    total: number;
    status?: "complete" | "partial" | "unavailable";
    totalOrigin?: "provider-billed";
  };
}
type ModelCostRates = ModelDataCostRates;
type PricingTier = ModelCostRates & {
  range: [number, number];
};
type RawPricingTier = ModelDataRawPricingTier;
type ModelCostCoverage = {
  /** Numeric transport placeholders for these buckets do not declare a price. */
  unpriced?: (keyof ModelCostRates)[];
};
/** Normalized pricing used by token accounting and usage summaries. */
type ModelCostConfig = ModelCostRates & ModelCostCoverage & {
  tieredPricing?: PricingTier[];
};
type RawModelCostConfig = ModelCostRates & ModelCostCoverage & {
  tieredPricing?: RawPricingTier[];
};
type StopReason = "stop" | "length" | "toolUse" | "error" | "aborted";
declare const PROVIDER_POST_DISPATCH_AMBIGUITY_ERROR_CODE = "PROVIDER_POST_DISPATCH_AMBIGUITY";
declare const PROVIDER_FAILURE_WITH_OUTPUT_ERROR_CODE = "PROVIDER_FAILURE_WITH_OUTPUT";
declare const REPETITIVE_OUTPUT_ERROR_CODE = "openclaw_repetitive_output";
declare const DEGENERATE_OUTPUT_ERROR_CODE = "degenerate_output";
declare const MALFORMED_TOOL_CALL_ARGUMENTS_ERROR_CODE = "malformed_tool_call_arguments";
declare const OVERSIZED_TOOL_CALL_ARGUMENTS_ERROR_CODE = "oversized_tool_call_arguments";
declare const DEFAULT_MISSING_TOOL_RESULT_TEXT = "Tool call interrupted before a result was recorded; its outcome is unknown. Retry only if the operation is read-only or safe to repeat. If it may have had side effects, verify the current state first instead of repeating it.";
interface UserMessage {
  role: "user";
  synthetic?: true;
  content: string | (TextContent | ImageContent)[];
  timestamp: number;
  runtimeContext?: {
    retained?: boolean;
  };
  /**
   * @deprecated Use `runtimeContext` for text. Workers through v2026.9.35 still
   * need this marker. Remove only after the minimum supported plugin API
   * no longer includes v2026.9.7.
   */
  runtimeContextCarrier?: boolean;
  /**
   * @deprecated Use `runtimeContext.retained`. Keep this flag for legacy
   * readers and remove it with `runtimeContextCarrier`.
   */
  runtimeContextCarrierRetained?: boolean;
  operatorMessage?: {
    turnScoped: boolean;
  };
  cacheCheckpoint?: false;
}
declare const RUNTIME_CONTEXT_CUSTOM_TYPE = "openclaw.runtime-context";
declare const RUNTIME_CONTEXT_BEGIN_MARKER = "<<<BEGIN_OPENCLAW_INTERNAL_CONTEXT>>>";
declare const RUNTIME_CONTEXT_END_MARKER = "<<<END_OPENCLAW_INTERNAL_CONTEXT>>>";
declare const RUNTIME_CONTEXT_HEADER = "OpenClaw runtime context:";
declare const RUNTIME_CONTEXT_FOOTER = "End OpenClaw runtime context.";
declare function hasLegacyRuntimeContextEnvelope(content: string): boolean;
declare function escapeRuntimeContextFooter(content: string): string;
declare function labelRuntimeContextText(content: string): string;
declare function labelRuntimeContextContent(content: string | TextContent[]): string | TextContent[];
declare function runtimeContextContentToText(content: string | TextContent[]): string;
type RuntimeContextMessage = Omit<UserMessage, "content"> & {
  content: string | TextContent[];
} & ({
  runtimeContext: NonNullable<UserMessage["runtimeContext"]>;
} | {
  runtimeContextCarrier: true;
});
declare function hasRuntimeContextMarker(message: {
  role: string;
  runtimeContext?: unknown;
  runtimeContextCarrier?: unknown;
}): boolean;
declare function isRuntimeContextMessage(message: {
  role: string;
  content?: unknown;
  runtimeContext?: unknown;
  runtimeContextCarrier?: unknown;
}): message is RuntimeContextMessage;
declare function readRuntimeContextMetadata(message: RuntimeContextMessage): NonNullable<UserMessage["runtimeContext"]>;
declare function setRuntimeContextRetention(message: RuntimeContextMessage, retained: boolean | undefined): void;
type AssistantDeliveryTtsFacts = {
  tagged: true;
  text?: string;
  directives?: Array<{
    provider?: string;
    values: Record<string, string>;
  }>;
};
interface AssistantMessage {
  role: "assistant";
  content: (TextContent | ThinkingContent | ToolCall)[];
  openclawDelivery?: {
    audioAsVoice?: true;
    mediaUrls?: string[];
    replyToCurrent?: true;
    replyToId?: string;
    sourceMessageId?: string;
    /** @deprecated Ignored; omit this field. Retained until the next Plugin SDK major. */
    textPhaseRequiresTerminal?: true;
    tts?: AssistantDeliveryTtsFacts;
  };
  api: Api;
  provider: Provider;
  model: string;
  responseModel?: string;
  responseAccessProgram?: "standard" | "daybreak_blue" | "daybreak_red" | null;
  responseId?: string;
  providerReplay?: ProviderReplayState;
  turnId?: string;
  diagnostics?: AssistantMessageDiagnostic[];
  usage: Usage;
  stopReason: StopReason;
  endTurn?: boolean;
  errorMessage?: string;
  errorCode?: string;
  itemConflictRecovery?: "deferred" | "recovered" | "failed";
  rejectedEarlierItem?: string;
  errorType?: string;
  errorBody?: string;
  retryAfterMs?: number | null;
  timestamp: number;
}
interface ToolResultMessage<TDetails = unknown> {
  role: "toolResult";
  toolCallId: string;
  toolName: string;
  content: (TextContent | ImageContent)[];
  details?: TDetails;
  isError: boolean;
  timestamp: number;
}
type HistoryUsage = Omit<Usage, "cost"> & {
  cost?: Usage["cost"];
};
type AssistantHistoryMessage = Omit<AssistantMessage, "usage"> & {
  usage: HistoryUsage;
};
type Message = UserMessage | AssistantHistoryMessage | ToolResultMessage;
type ImagesInputContent = TextContent | ImageContent;
type ImagesOutputContent = TextContent | ImageContent;
interface ImagesContext {
  input: ImagesInputContent[];
}
type ImagesStopReason = "stop" | "error" | "aborted";
interface AssistantImages {
  api: ImagesApi;
  provider: ImagesProvider;
  model: string;
  output: ImagesOutputContent[];
  responseId?: string;
  usage?: Usage;
  stopReason: ImagesStopReason;
  errorMessage?: string;
  timestamp: number;
}
interface Tool<TParameters extends TSchema = TSchema> {
  name: string;
  description: string;
  parameters: TParameters;
  async?: false;
}
interface PreparedSystemPrompt {
  readonly text: string;
  readonly stripped: string;
  readonly instructions: string;
  readonly relocation?: Readonly<{
    remainingPrompt: string;
    relocatable: string;
  }> | null;
}
interface Context {
  systemPrompt?: string;
  preparedSystemPrompt?: PreparedSystemPrompt;
  messages: Message[];
  tools?: Tool[];
}
type AssistantMessageEvent = {
  type: "start";
  partial: AssistantMessage;
} | {
  type: "text_start";
  contentIndex: number;
  partial: AssistantMessage;
} | {
  type: "text_delta";
  contentIndex: number;
  delta: string;
  partial?: AssistantMessage;
} | {
  type: "text_end";
  contentIndex: number;
  content: string;
  partial: AssistantMessage;
} | {
  type: "thinking_start";
  contentIndex: number;
  partial: AssistantMessage;
} | {
  type: "thinking_delta";
  contentIndex: number;
  delta: string;
  partial: AssistantMessage;
} | {
  type: "thinking_end";
  contentIndex: number;
  content: string;
  partial: AssistantMessage;
} | {
  type: "toolcall_start";
  contentIndex: number;
  partial: AssistantMessage;
} | {
  type: "toolcall_delta";
  contentIndex: number;
  delta: string;
  partial: AssistantMessage;
} | {
  type: "toolcall_end";
  contentIndex: number;
  toolCall: ToolCall;
  partial: AssistantMessage;
} | {
  type: "done";
  reason: Extract<StopReason, "stop" | "length" | "toolUse">;
  message: AssistantMessage;
} | {
  type: "error";
  reason: Extract<StopReason, "aborted" | "error">;
  error: AssistantMessage;
};
interface AssistantMessageEventStreamContract extends AsyncIterable<AssistantMessageEvent> {
  push(event: AssistantMessageEvent): void;
  end(result?: AssistantMessage): void;
  result(): Promise<AssistantMessage>;
}
interface AssistantMessageEventStreamLike extends AsyncIterable<AssistantMessageEvent> {
  result(): Promise<AssistantMessage>;
}
interface OpenAICompletionsCompat {
  /** Explicit false disables tool schemas, controls and native replay on this model. */
  supportsTools?: boolean;
  supportsStore?: boolean;
  supportsDeveloperRole?: boolean;
  supportsReasoningEffort?: boolean;
  supportedReasoningEfforts?: string[];
  reasoningEffortMap?: Record<string, string>;
  supportsUsageInStreaming?: boolean;
  maxTokensField?: "max_completion_tokens" | "max_tokens";
  requiresToolResultName?: boolean;
  requiresAssistantAfterToolResult?: boolean;
  requiresThinkingAsText?: boolean;
  requiresReasoningContentOnAssistantMessages?: boolean;
  thinkingFormat?: ModelDataThinkingFormat;
  openRouterRouting?: OpenRouterRouting;
  vercelGatewayRouting?: VercelGatewayRouting;
  zaiToolStream?: boolean;
  supportsStrictMode?: boolean;
  supportsJsonSchemaResponseFormat?: boolean;
  cacheControlFormat?: "anthropic";
  sendSessionAffinityHeaders?: boolean;
  supportsPromptCacheKey?: boolean;
  supportsLongCacheRetention?: boolean;
  seedField?: "seed" | "random_seed";
  emitsDsmlToolCalls?: boolean;
  requiresTypedUnionBranches?: boolean;
  requiresNonEmptyUserOrAssistantMessage?: boolean;
  cacheControlSystemOnly?: boolean;
  cacheControlSharedSystem?: boolean;
}
interface OpenAIResponsesCompat {
  supportedServiceTiers?: string[];
  retryOnServiceTierNotAllowed?: boolean;
  supportsStrictMode?: boolean;
  supportsDeveloperRole?: boolean;
  supportsReasoningEffort?: boolean;
  supportedReasoningEfforts?: string[];
  reasoningEffortMap?: Record<string, string>;
  supportsTemperature?: boolean;
  supportsTopP?: boolean;
  sendSessionIdHeader?: boolean;
  supportsPromptCacheKey?: boolean;
  supportsLongCacheRetention?: boolean;
  supportsInstructions?: boolean;
  cachesInstructions?: boolean;
  supportsResponsesContinuation?: boolean;
}
interface AnthropicMessagesCompat {
  supportsTemperature?: boolean;
  /** Explicit false disables tool schemas, controls and native replay on this model. */
  supportsTools?: boolean;
  supportsEagerToolInputStreaming?: boolean;
  supportsLongCacheRetention?: boolean;
  sendSessionAffinityHeaders?: boolean;
  supportsCacheControlOnTools?: boolean;
  allowEmptySignature?: boolean;
  inputTokensIncludeCacheRead?: boolean;
}
interface OpenRouterRouting {
  allow_fallbacks?: boolean;
  require_parameters?: boolean;
  data_collection?: "deny" | "allow";
  zdr?: boolean;
  enforce_distillable_text?: boolean;
  order?: string[];
  only?: string[];
  ignore?: string[];
  quantizations?: string[];
  sort?: string | ModelRoutingSortConfig;
  max_price?: ModelRoutingMaxPrice;
  preferred_min_throughput?: number | ModelRoutingPercentiles;
  preferred_max_latency?: number | ModelRoutingPercentiles;
}
interface VercelGatewayRouting {
  only?: string[];
  order?: string[];
}
interface Model<TApi extends Api = Api> {
  id: string;
  name: string;
  api: TApi;
  provider: Provider;
  baseUrl: string;
  remote?: true;
  reasoning: boolean;
  thinkingLevelMap?: ThinkingLevelMap;
  catalogReasoningEfforts?: boolean;
  input: ("text" | "image")[];
  cost: RawModelCostConfig;
  contextWindow?: number;
  contextTokens?: number;
  parameterCount?: number;
  family?: string;
  maxTokens: number;
  params?: Record<string, unknown>;
  headers?: ModelRequestHeaders;
  authHeader?: boolean;
  compat?: TApi extends "openai-completions" ? OpenAICompletionsCompat : TApi extends "openai-responses" | "azure-openai-responses" | "openai-chatgpt-responses" | "openai-codex-responses" ? OpenAIResponsesCompat : TApi extends "anthropic-messages" ? AnthropicMessagesCompat : never;
  mediaInput?: ModelDataMediaInputConfig;
  imageTokenProfile?: "openai-astra-patches";
}
interface ImagesModel<TApi extends ImagesApi = ImagesApi> extends Omit<Model, "api" | "provider" | "reasoning" | "contextWindow" | "maxTokens" | "compat"> {
  api: TApi;
  provider: ImagesProvider;
  output: ("text" | "image")[];
}
type StreamFn = (model: Model, context: Context, options?: SimpleStreamOptions) => AssistantMessageEventStreamLike | Promise<AssistantMessageEventStreamLike>;
type CompleteSimpleFn = (model: Model, context: Pick<Context, "systemPrompt" | "messages">, options?: SimpleStreamOptions) => Promise<AssistantMessage>;
type ValidateToolArgumentsFn = (tool: Tool, toolCall: ToolCall) => unknown;
type RuntimeContextDataRange = {
  start: number;
  end: number;
};
declare const dataRanges: unique symbol;
type RuntimeContextDataCarrier = {
  content: unknown;
  [dataRanges]?: {
    text: string;
    ranges: readonly RuntimeContextDataRange[];
  };
};
declare function getRuntimeContextDataText(message: RuntimeContextDataCarrier): string | undefined;
declare function setRuntimeContextDataRanges(message: RuntimeContextDataCarrier, ranges: readonly RuntimeContextDataRange[]): void;
declare function getRuntimeContextDataRanges(message: RuntimeContextDataCarrier): readonly RuntimeContextDataRange[] | undefined;
export { RUNTIME_CONTEXT_END_MARKER as $, MaybePromise as A, isRuntimeContextMessage as At, OpenRouterRouting as B, REASONING_DISABLED_ERROR_CODE as Bt, ImagesOutputContent as C, ValidateToolArgumentsFn as Ct, KnownImagesApi as D, getRuntimeContextDataText as Dt, KnownApi as E, getRuntimeContextDataRanges as Et, ModelRequestHeaders as F, setRuntimeContextDataRanges as Ft, Provider as G, formatThrownValue as Gt, PROVIDER_POST_DISPATCH_AMBIGUITY_ERROR_CODE as H, createAssistantMessageDiagnostic as Ht, ModelThinkingLevel as I, setRuntimeContextRetention as It, ProviderResponse as J, recordSuppressedReasoning as Jt, ProviderImagesOptions as K, isProviderRefusalAssistantError as Kt, OVERSIZED_TOOL_CALL_ARGUMENTS_ERROR_CODE as L, AssistantMessageDiagnostic as Lt, Model as M, labelRuntimeContextText as Mt, ModelCostConfig as N, readRuntimeContextMetadata as Nt, KnownImagesProvider as O, hasLegacyRuntimeContextEnvelope as Ot, ModelCostRates as P, runtimeContextContentToText as Pt, RUNTIME_CONTEXT_CUSTOM_TYPE as Q, OpenAICompletionsCompat as R, DiagnosticErrorInfo as Rt, ImagesOptions as S, UserMessage as St, ImagesStopReason as T, escapeRuntimeContextFooter as Tt, PreparedSystemPrompt as U, extractDiagnosticError as Ut, PROVIDER_FAILURE_WITH_OUTPUT_ERROR_CODE as V, appendAssistantMessageDiagnostic as Vt, PricingTier as W, formatReasoningDisabledError as Wt, REPETITIVE_OUTPUT_ERROR_CODE as X, ProviderStreamOptions as Y, ModelDataThinkingFormat as Yt, RUNTIME_CONTEXT_BEGIN_MARKER as Z, ImagesApi as _, Tool as _t, AssistantImages as a, RuntimeContextMessage as at, ImagesInputContent as b, Transport as bt, AssistantMessageEventStreamContract as c, StreamFn as ct, CompleteSimpleFn as d, TextContent as dt, RUNTIME_CONTEXT_FOOTER as et, Context as f, TextSignatureV1 as ft, ImageContent as g, ThinkingLevelMap as gt, HistoryUsage as h, ThinkingLevel as ht, AssistantHistoryMessage as i, RuntimeContextDataRange as it, Message as j, labelRuntimeContextContent as jt, MALFORMED_TOOL_CALL_ARGUMENTS_ERROR_CODE as k, hasRuntimeContextMarker as kt, AssistantMessageEventStreamLike as l, StreamFunction as lt, DEGENERATE_OUTPUT_ERROR_CODE as m, ThinkingContent as mt, Api as n, RawModelCostConfig as nt, AssistantMessage as o, SimpleStreamOptions as ot, DEFAULT_MISSING_TOOL_RESULT_TEXT as p, ThinkingBudgets as pt, ProviderReplayState as q, readProviderRefusalReview as qt, AssistantDeliveryTtsFacts as r, RawPricingTier as rt, AssistantMessageEvent as s, StopReason as st, AnthropicMessagesCompat as t, RUNTIME_CONTEXT_HEADER as tt, CacheRetention as u, StreamOptions as ut, ImagesContext as v, ToolCall as vt, ImagesProvider as w, VercelGatewayRouting as wt, ImagesModel as x, Usage as xt, ImagesFunction as y, ToolResultMessage as yt, OpenAIResponsesCompat as z, ProviderRefusalReview as zt };