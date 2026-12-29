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
type KnownApi = "openai-completions" | "mistral-conversations" | "openai-responses" | "azure-openai-responses" | "openai-chatgpt-responses" | "anthropic-messages" | "bedrock-converse-stream" | "google-generative-ai" | "google-interactions" | "google-vertex";
type Api = KnownApi | (string & {});
type Provider = string;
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
interface SimpleStreamOptions extends StreamOptions {
  serviceTier?: "default" | "priority";
  reasoning?: ModelThinkingLevel;
  thinkingBudgets?: ThinkingBudgets;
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
type StreamFn = (model: Model, context: Context, options?: SimpleStreamOptions) => AssistantMessageEventStreamLike | Promise<AssistantMessageEventStreamLike>;
type CompleteSimpleFn = (model: Model, context: Pick<Context, "systemPrompt" | "messages">, options?: SimpleStreamOptions) => Promise<AssistantMessage>;
export { Usage as A, StreamFn as C, Tool as D, ThinkingLevelMap as E, ModelDataRawPricingTier as F, ModelDataThinkingLevelMap as I, ModelRoutingMaxPrice as L, ProviderRefusalReview as M, ModelDataCostRates as N, ToolResultMessage as O, ModelDataMediaInputConfig as P, ModelRoutingPercentiles as R, StopReason as S, ThinkingBudgets as T, OpenAIResponsesCompat as _, AssistantMessageEventStreamContract as a, RawModelCostConfig as b, Context as c, Message as d, Model as f, OpenAICompletionsCompat as g, ModelThinkingLevel as h, AssistantMessageEvent as i, VercelGatewayRouting as j, Transport as k, ImageContent as l, ModelRequestHeaders as m, AssistantHistoryMessage as n, CacheRetention as o, ModelCostConfig as p, AssistantMessage as r, CompleteSimpleFn as s, Api as t, MaybePromise as u, OpenRouterRouting as v, TextContent as w, SimpleStreamOptions as x, PreparedSystemPrompt as y, ModelRoutingSortConfig as z };