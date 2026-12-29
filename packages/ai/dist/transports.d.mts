import { a as buildAnthropicSystemBlocks, c as logAnthropicContextEdits, d as resolveAnthropicPayloadPolicy, f as resolveAnthropicRequestBetaHeader, h as resolveCompletionTokenReservation, i as applyAnthropicRequestCacheControl, l as resolveAnthropicCacheOptions, n as applyAnthropicEphemeralCacheControlMarkers, o as isAnthropicServerToolClearingEnabled, p as supportsAnthropicServerSideFallback, r as applyAnthropicPayloadPolicyToParams, s as isDirectAnthropicModel, t as applyAnthropicContextManagementToRequest, u as resolveAnthropicEphemeralCacheControl } from "./anthropic-payload-policy-D1XPalE2.mjs";
import "./index-CQ973RhE.mjs";
import { prepareFinalModelRequestJson } from "./internal/model-request-body.mjs";
import { a as resolveModelPayloadDebugMode, i as emitModelTransportError, n as formatModelTransportDebugUrl, o as resolveModelSseDebugMode, r as emitModelTransportDebug, t as formatModelTransportDebugBaseUrl } from "./model-transport-url-BNaXfCwv.mjs";
import { a as isNativeOpenAIEndpoint, c as resolveOpenAICompletionsCompat, d as usesNativeOpenAICodexResponsesBackend, i as isKnownOpenAIEndpoint, l as resolveOpenAIPromptCacheKeySupport, n as clearOpenAICompletionsToolFields, o as isOpenAICodexResponsesModel, r as detectOpenAICompletionsCompat, s as resolveCodexEndpointPolicy, t as ResolvedOpenAICompletionsCompat, u as resolveOpenAIRequestReasoningEfforts } from "./openai-completions-compat-zQ0Ki0Ig.mjs";
import "./types-BduJ-sZq.mjs";
import { a as BaseOpenAIStreamOptions, m as OpenAIToolProjection, o as CodeModeToolSurfaceObservation, s as OpenAICompletionsOptions } from "./provider-options-CDCPzmpE.mjs";
import { c as ProviderContext, d as ProviderModel, h as VideoContent } from "./provider-types-CctjoUDE.mjs";
import { n as ReplayableResponseReasoningItem } from "./openai-responses-contracts-Cl7bkxUp.mjs";
import { a as normalizeOpenAIServiceTier, c as readOpenAIRequestServiceTier, d as resolveOpenAIResponsesPayloadPolicy, f as resolveOpenAIResponsesProfileCachePolicy, i as isOpenAIResponsesApi, l as resolveOpenAIRequestTierForPricing, m as resolveOpenAIResponsesRequestServiceTier, n as OpenAIWireServiceTier, o as normalizeOpenAIWireServiceTier, p as resolveOpenAIResponsesRequestContextTokens, r as applyOpenAIResponsesPayloadPolicy, s as readCompatPayloadBoolean, t as OpenAIServiceTier, u as resolveOpenAIResponsesNativePricing } from "./openai-responses-payload-policy-CbCVJnkB.mjs";
import { F as ModelRequestHeaders, M as Model, R as OpenAICompletionsCompat, Yt as ModelDataThinkingFormat, _t as Tool, ct as StreamFn, dt as TextContent, f as Context, gt as ThinkingLevelMap, mt as ThinkingContent, n as Api, o as AssistantMessage, ot as SimpleStreamOptions, st as StopReason, u as CacheRetention, ut as StreamOptions, vt as ToolCall, wt as VercelGatewayRouting, xt as Usage } from "./types-DBx6YwEE.mjs";
import { a as isPromptCachePrewarmRefusal, i as sortPromptCacheToolsByName } from "./prompt-cache-stability-BNyotAGv.mjs";
import { o as AiProviderStreamHookContext } from "./host-BKk46-iS.mjs";
import { n as ApiRegistry } from "./api-registry-BTRkjvST.mjs";
import { C as prepareProviderResponseStream, D as transportAbortError, E as throwIfModelStreamAborted, O as withProviderAcceptanceObserver, S as parseTerminalToolCallArguments, T as sanitizeTransportPayloadText, _ as iterateSseFrames, a as awaitProviderLifecycleCallback, b as notifyProviderHttpResponse, c as copyProviderAcceptanceObserver, d as decodeSseFrames, f as failTransportStream, g as iterateSseEvents, h as iterateModelStream, i as assignTransportErrorDetails, k as withProviderResponseHook, l as createEmptyTransportUsage, m as finalizeTransportStream, n as ProviderAcceptance, o as coalesceSseReadEvents, p as finalizeTerminalToolCallArguments, r as WritableTransportStream, s as coerceTransportToolCallArguments, t as IncompleteToolCallError, u as createWritableTransportEventStream, v as mergeTransportHeaders, w as sanitizeNonEmptyTransportPayloadText, x as notifyProviderStreamOpened, y as notifyProviderHttpMetadata } from "./transport-stream-shared-C8lkZAwC.mjs";
import { i as materializeGoogleVideoSlots, n as GoogleVideoSlots, r as createGoogleVideoPlaceholder, t as GOOGLE_VIDEO_SLOT_OMISSION } from "./google-video-slots-CVH7YjX3.mjs";
import { Part } from "@google/genai";
import { ResponseInputImage } from "openai/resources/responses/responses.js";
import { ChatCompletionChunk } from "openai/resources/chat/completions.js";
export declare function resolveAnthropicMessagesUrl(baseUrl?: string): string;
export declare function createAnthropicMessagesTransportStreamFn(): StreamFn;
export declare function createDeepSeekTextFilter(): {
  push(chunk: string): string[];
  settle(): string[];
  flush(): string[];
};
export declare function googleSupportsXHighThinking(model: {
  thinkingLevelMap?: ThinkingLevelMap | null;
}): boolean;
export declare function googleFlashSupportsMinimalThinking(modelId: string): boolean;
export declare function googleModelSupportsMinimalThinking(model: {
  id: string;
  thinkingLevelMap?: Partial<Record<string, string | null>> | null;
}): boolean;
export declare function quoteUnsafeIntegerLiterals(input: string): string;
export declare function parseJsonPreservingUnsafeIntegers(input: string): unknown;
export declare function parseJsonObjectPreservingUnsafeIntegers(value: unknown): Record<string, unknown> | null;
export declare function resolveMaxTokensParam(params: Record<string, unknown> | undefined): number | undefined;
export declare function canonicalizeMaxTokensParam(params: {
  merged: Record<string, unknown>;
  sources: Array<Record<string, unknown> | undefined>;
}): void;
export declare function hasOpenAICompatibleConversationTurn(messages: unknown): boolean;
type CacheControl = NonNullable<ReturnType<typeof resolveAnthropicEphemeralCacheControl>>;
export declare function applyCompletionsAnthropicCacheControl(payload: Record<string, unknown>, cacheControl?: CacheControl | null, cacheOptOutIndexes?: ReadonlySet<number>, markTools?: boolean, markMessages?: boolean, systemOnly?: boolean, sharedSystemCheckpoint?: boolean): void;
export declare function flattenCompletionMessagesToStringContent(messages: unknown[]): unknown[];
export declare function stripCompletionMessagesToRoleContent(messages: unknown[]): unknown[];
export declare const GEMINI_THOUGHT_SIGNATURE_VALIDATOR_SKIP = "skip_thought_signature_validator";
export declare const log: {
  isEnabled(level: "debug" | "info" | "warn"): boolean;
  debugLazy(build: () => string): void;
  debug(message: string, data?: Record<string, unknown>): void;
  info(message: string, data?: Record<string, unknown>): void;
  warn(message: string, data?: Record<string, unknown>): void;
};
export declare function createResponseModelTracker(enabled?: boolean): {
  begin: (headers?: Headers) => void;
  observeEvent: (event: unknown) => string | undefined;
  resolve: () => string | undefined;
  track(response: Pick<Response, "headers"> | undefined, stream: AsyncIterable<unknown>): AsyncIterable<unknown>;
  terminalOptions: {
    resolveResponseModel: () => string | undefined;
  } | {
    resolveResponseModel?: undefined;
  };
};
export declare function resolveOpenAIClientBaseUrl(model: Pick<Model, "provider" | "baseUrl">, baseUrl?: string | undefined): string | undefined;
export type OpenAICompletionsTextSource = "reasoning_detail" | "refusal";
export type OpenAICompletionsContentDelta = {
  kind: "thinking";
  signature?: string;
  text: string;
} | {
  kind: "text";
  text: string;
  source?: OpenAICompletionsTextSource;
};
type OpenAICompletionsReasoningBatch = {
  readonly deltas: readonly OpenAICompletionsContentDelta[];
  readonly mirroredThinking: readonly string[];
  readonly hasThinking: boolean;
  readonly hasVisibleText: boolean;
};
export declare function readOpenAICompletionsReasoningBatch(delta: Record<string, unknown>, visibleReasoningDetailTypes: ReadonlySet<string>, keepEveryAlias?: boolean): OpenAICompletionsReasoningBatch;
type OpenAIModeCompatInput = Omit<OpenAICompletionsCompat, "thinkingFormat"> & {
  thinkingFormat?: string;
  requiresStringContent?: boolean;
  strictMessageKeys?: boolean;
  toolSchemaProfile?: string;
  unsupportedToolSchemaKeywords?: unknown;
  omitEmptyArrayItems?: unknown;
  visibleReasoningDetailTypes?: string[];
};
export type OpenAIModeModel = Omit<Model, "compat"> & {
  compat?: OpenAIModeCompatInput | null;
};
export type MutableAssistantOutput = Omit<AssistantMessage, "content" | "usage"> & {
  content: Array<TextContent | ThinkingContent | ToolCall>;
  usage: Usage & {
    reasoningTokens?: number;
  };
};
export declare function detachPartialSnapshot<TEvent>(event: TEvent): TEvent;
export declare function parseOpenAICompletionsUsage(rawUsage: NonNullable<ChatCompletionChunk["usage"]> & {
  cost?: unknown;
  is_byok?: unknown;
  cost_details?: {
    upstream_inference_cost?: unknown;
  } | null;
  cache_creation_input_tokens?: number;
  cached_tokens?: number;
  prompt_cache_hit_tokens?: number;
  prompt_tokens_details?: {
    cache_creation_input_tokens?: number;
  };
}, model: Model, options?: {
  includeReasoningTokens?: boolean;
  /** The lifetime the request's Anthropic cache markers asked for; labels the cache write. */
  cacheWriteTtl?: "5m" | "1h";
}): MutableAssistantOutput["usage"];
export declare function createOpenAIResponseHook(onResponse: BaseOpenAIStreamOptions["onResponse"], response: Response, model: Model): (() => void | Promise<void>) | undefined;
export declare function createOpenAIProviderAcceptanceHook(options: Pick<BaseOpenAIStreamOptions, "onResponse" | "signal"> | undefined, response: Response, model: Model): () => Promise<void>;
export declare function withOpenAIErrorResponseHook(fetch: typeof globalThis.fetch, onResponse: BaseOpenAIStreamOptions["onResponse"], model: Model): typeof globalThis.fetch;
export declare function measureUtf8AppendBytes(bufferEndsWithHighSurrogate: boolean, chunk: string): {
  bytes: number;
  endsWithHighSurrogate: boolean;
};
export declare function resolvePromptCacheKey(options: Pick<BaseOpenAIStreamOptions, "promptCacheKey" | "sessionId"> | undefined, cacheRetention: "short" | "long" | "none"): string | undefined;
export declare function isOpenAICompletionsThinkingEnabled(effort: string): boolean;
export declare function readOpenAICompletionsContentDeltas(content: unknown, topLevelRefusal?: unknown, mirroredThinking?: readonly string[]): OpenAICompletionsContentDelta[];
export declare function inlineOpenAIResponsesAudio(payload: unknown, replacement: unknown): unknown;
declare function convertTools(tools: NonNullable<ProviderContext["tools"]>, compat: ResolvedOpenAICompletionsCompat, model: OpenAIModeModel, mode: "direct" | "managed", mutableParameters: boolean): {
  projection: OpenAIToolProjection;
  tools: {
    type: "function";
    function: {
      name: string;
      description: string | undefined;
      parameters: Record<string, unknown>;
      strict?: boolean;
    };
  }[];
};
export declare function buildOpenAICompletionsParams(model: OpenAIModeModel, context: ProviderContext, options: OpenAICompletionsOptions | undefined): CompletionsRequest;
type CompletionsRequest = Record<string, unknown> & {
  model: string;
  messages: unknown[];
  stream: boolean;
  tools?: ReturnType<typeof convertTools>["tools"];
};
export declare function createOpenAICompletionsTransportStreamFn(): StreamFn;
type OpenAIReasoningCompatModel = {
  provider?: string | null;
  id?: string | null;
  compat?: unknown;
};
export declare function resolveOpenAIReasoningEffortMap(model: OpenAIReasoningCompatModel, fallbackMap?: Record<string, string>): Record<string, string>;
export declare function normalizeOpenAIResponsesReasoningReplayItem(item: ReplayableResponseReasoningItem, api: Api): ReplayableResponseReasoningItem;
export declare function replayOpenAIResponsesToolArguments(block: ToolCall, providerStyle: boolean, sameModel: boolean): {
  value: string;
  rewritten: boolean;
};
export declare function normalizeOpenAIResponsesToolArguments(value: unknown, replayed: unknown): unknown;
export declare const OPENAI_RESPONSES_ID_MAX_LENGTH = 64;
export declare const OPENAI_RESPONSES_CALL_ID_RE: RegExp;
export declare const OPENAI_RESPONSES_FUNCTION_CALL_ITEM_ID_RE: RegExp;
export declare function splitOpenAIFunctionCallPairing(id: string): {
  callId: string;
  itemId?: string;
};
export declare function normalizeOpenAIResponsesFunctionCallId(id: string): string;
export declare function shouldNormalizeOpenAIResponsesToolCallId(id: string): boolean;
export declare function createOpenAIResponsesTransportStreamFn(): StreamFn;
export declare function createAzureOpenAIResponsesTransportStreamFn(): StreamFn;
export declare function readCodeModePayloadToolName(tool: unknown): string | undefined;
export declare function filterCodeModePayloadTools(payload: unknown, visibleToolNames: ReadonlySet<string>, allowedHostedToolTypes?: ReadonlySet<string>, observer?: (observation: CodeModeToolSurfaceObservation) => void): void;
export declare function resolveCodeModeResponsesVisibleToolNames(context: Pick<Context, "tools">): ReadonlySet<string>;
export declare function enforceCodeModeResponsesToolSurface(payload: unknown, visibleToolNames: ReadonlySet<string>, allowedHostedToolTypes?: ReadonlySet<string>, observer?: (observation: CodeModeToolSurfaceObservation) => void): void;
export declare function assertCodeModeResponsesToolSurface(payload: unknown, visibleToolNames: ReadonlySet<string>, allowedHostedToolTypes?: ReadonlySet<string>): void;
export declare function buildOpenAIClientHeaders(model: Model, context: Context, optionHeaders?: ModelRequestHeaders, turnHeaders?: ModelRequestHeaders, sessionId?: string, cacheRetention?: CacheRetention): ModelRequestHeaders;
export declare function buildOpenAISdkClientOptions(model: Model): {
  timeout?: number;
  maxRetries: 0;
};
export declare function buildOpenAISdkRequestOptions(model: Model, signal?: AbortSignal, options?: {
  stream?: boolean;
  timeoutMs?: number;
}): {
  signal?: AbortSignal;
  timeout?: number;
  maxRetries: 0;
  headers?: Record<string, string>;
} | undefined;
export declare function getCompat(model: OpenAIModeModel): {
  supportsStore: boolean;
  supportsDeveloperRole: boolean;
  supportsReasoningEffort: boolean;
  supportedReasoningEfforts?: string[];
  supportsUsageInStreaming: boolean;
  maxTokensField: "max_completion_tokens" | "max_tokens";
  requiresToolResultName: boolean;
  requiresAssistantAfterToolResult: boolean;
  requiresThinkingAsText: boolean;
  requiresReasoningContentOnAssistantMessages: boolean;
  thinkingFormat: ModelDataThinkingFormat;
  vercelGatewayRouting: VercelGatewayRouting;
  zaiToolStream: boolean;
  supportsStrictMode: boolean;
  supportsJsonSchemaResponseFormat: boolean;
  supportsPromptCacheKey: boolean;
  supportsLongCacheRetention: boolean;
  emitsDsmlToolCalls: boolean;
  requiresTypedUnionBranches: boolean;
  requiresNonEmptyUserOrAssistantMessage: boolean;
  cacheControlSystemOnly: boolean;
  cacheControlSharedSystem: boolean;
  cacheControlFormat?: OpenAICompletionsCompat["cacheControlFormat"];
  sessionAffinity: "none" | "openai" | "openrouter";
  visibleReasoningDetailTypes: string[];
  configuredSupportsLongCacheRetention?: boolean;
  returnsTruncatedOutput: boolean;
  thinkingOffControlUndeclared: boolean;
  seedField?: "random_seed" | "seed";
  reasoningEffortMap: Record<string, string>;
  openRouterRouting: Record<string, unknown>;
  requiresStringContent: boolean;
  strictMessageKeys: boolean;
};
export declare function resolveOpenAIResponsesPromptCacheLifetimeMs(model: OpenAIModeModel, cacheRetention: CacheRetention, promptCacheTtl?: "30m" | "12h"): number | undefined;
export declare function applyProviderPayloadHook(options: Pick<StreamOptions, "onPayload" | "signal"> | undefined, payload: unknown, model: Model): Promise<unknown>;
type ProviderTransportStreamContext = {
  cfg?: unknown;
  agentDir?: string;
  workspaceDir?: string;
  env?: NodeJS.ProcessEnv;
};
type OutputOptions = Pick<SimpleStreamOptions, "maxTokens" | "reasoning" | "thinkingBudgets" | "responseFormat"> & {
  hasTools?: boolean;
  extraBody?: Readonly<Record<string, unknown>>;
};
/** Only this window is enforced by the encoder. A wrapper may require a smaller one. */
export type TransportOutputClamp = Readonly<{
  contextWindow: number;
  minimumTokens: number;
  fixedTokens?: number;
}>;
type OutputLimit = number | {
  maxTokens: number | null | undefined;
  contextWindow?: number;
  outputClamp?: TransportOutputClamp;
  omitsResponseFormat?: boolean;
  additionalInput?: unknown;
} | null | undefined;
type OutputReservation = (model: Model, options: OutputOptions, transportLimit?: OutputLimit) => OutputLimit | Promise<OutputLimit>;
export type TransportStream = StreamFn & {
  resolveOutputTokens?: OutputReservation;
};
export declare function resolveWrappedOutputReservation(base: OutputReservation | undefined, wrapper: OutputReservation | undefined): OutputReservation | undefined;
declare function createSupportedTransportStreamFn(model: Model, ctx?: ProviderTransportStreamContext): TransportStream | undefined;
export declare function resolvePromptCachePrewarmRefusal(model: Pick<Model, "api" | "baseUrl" | "id" | "provider" | "compat" | "reasoning">, requestParams?: Record<string, unknown>): string | undefined;
export declare function resolveTransportAwareSimpleApi(api: Api): Api | undefined;
export declare function createTransportAwareStreamFnForModel(model: Model, ctx?: ProviderTransportStreamContext): TransportStream | undefined;
export declare function prepareTransportAwareSimpleModel<TApi extends Api>(model: Model<TApi>, ctx?: ProviderTransportStreamContext): Model;
export declare function createProviderWaitObserver(options: Pick<StreamOptions, "onProviderWait" | "signal"> | undefined): {
  start(): void;
  report: (reason: "response" | "slot") => void;
  stop: () => void;
};
type ImageSource = {
  mimeType: string;
  data: string;
};
export declare function isSanitizedFrozenResponsesInput(value: object): boolean;
export declare function buildResponsesInputImage(source: ImageSource): ResponseInputImage;
export declare function sanitizeResponsesImagePayload<T extends Record<string, unknown>>(params: T): T;
export declare function prepareHeadersForSimpleCompletion(model: Pick<Model, "baseUrl" | "headers">, options?: Pick<StreamOptions, "sessionId" | "headers">): ModelRequestHeaders | undefined;
export declare function normalizeCodexResponsesBaseUrlForOpenAISdk(baseUrl?: string): string;
export declare function prepareModelForSimpleCompletion<TApi extends Api>(params: {
  apiRegistry: ApiRegistry;
  model: Model<TApi>;
  cfg?: unknown;
  auth?: AiProviderStreamHookContext["auth"];
  agentId?: string;
  agentDir?: string;
}): Model;
export declare const MALFORMED_STREAMING_FRAGMENT_ERROR_MESSAGE = "OpenClaw transport error: malformed_streaming_fragment";
export declare function isCodeModeModelVisibleToolName(name: string, visibleToolNames: ReadonlySet<string>): boolean;
type GoogleStreamChunk = {
  responseId?: string;
  modelVersion?: string;
  promptFeedback?: {
    blockReason?: string;
    blockReasonMessage?: string;
  };
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
        thought?: boolean;
        thoughtSignature?: string;
        functionCall?: {
          id?: string;
          name?: string;
          args?: Record<string, unknown>;
        };
      }>;
    };
    finishReason?: string;
    continuationToken?: string;
    finishMessage?: string;
  }>;
  usageMetadata?: {
    promptTokenCount?: number;
    cachedContentTokenCount?: number;
    candidatesTokenCount?: number;
    thoughtsTokenCount?: number;
    toolUsePromptTokenCount?: number;
    totalTokenCount?: number;
  };
};
/** @internal Directly tested provider implementation detail. */
export declare function consumeGoogleGenerateContentStream(params: {
  chunks: AsyncIterable<GoogleStreamChunk>;
  model: Model;
  output: AssistantMessage;
  tools?: Tool[];
  stream: WritableTransportStream;
  signal?: AbortSignal;
  nextToolCallId: (name: string | undefined) => string;
  profile?: "sdk" | "managed";
  normalizeModelId?: (id: string) => string;
  resolveStopReason?: (reason: string) => StopReason;
}): Promise<void>;
type GoogleContentPart = Part & Record<string, unknown>;
type GoogleContent = {
  role: string;
  parts: GoogleContentPart[];
};
export declare function requiresGoogleToolCallId(modelId: string): boolean;
export declare function projectGoogleMessages(params: {
  model: Pick<ProviderModel, "id" | "api" | "provider" | "input">;
  messages: ProviderContext["messages"];
  tools?: Tool[];
  replay: "signed-parts" | "managed";
  requiresToolCallSignature: boolean;
  historicalAudio?: WeakSet<object>;
  videoPart?: (video: VideoContent) => GoogleContentPart;
}): GoogleContent[];
export declare const GOOGLE_REQUEST_BYTES_EXCLUSIVE = 20000000;
export declare function assertGoogleRequestSize(bytes: number): void;
export declare function replaceGooglePartWithText(part: Record<string, unknown>, text: string): void;
export declare function fitGoogleAudioHistory(request: {
  contents?: unknown;
}, initialBytes: number, historicalAudio?: WeakSet<object>, originalContents?: unknown): string;
/**
 * Convert tools to Gemini function declarations format.
 * @internal Directly tested provider implementation detail.
 */
export declare function convertGoogleTools(tools: Tool[]): {
  functionDeclarations: Record<string, unknown>[];
}[] | undefined;
export { GOOGLE_VIDEO_SLOT_OMISSION, type GoogleStreamChunk, type GoogleVideoSlots, IncompleteToolCallError, type OpenAICompletionsOptions, OpenAIServiceTier, OpenAIWireServiceTier, ProviderAcceptance, ResolvedOpenAICompletionsCompat, WritableTransportStream, applyAnthropicContextManagementToRequest, applyAnthropicEphemeralCacheControlMarkers, applyAnthropicPayloadPolicyToParams, applyAnthropicRequestCacheControl, applyOpenAIResponsesPayloadPolicy, assignTransportErrorDetails, awaitProviderLifecycleCallback, buildAnthropicSystemBlocks, createTransportAwareStreamFnForModel as buildTransportAwareSimpleStreamFn, clearOpenAICompletionsToolFields, coalesceSseReadEvents, coerceTransportToolCallArguments, copyProviderAcceptanceObserver, createSupportedTransportStreamFn as createBoundaryAwareStreamFnForModel, createSupportedTransportStreamFn as createOpenClawTransportStreamFnForModel, createEmptyTransportUsage, createGoogleVideoPlaceholder, createWritableTransportEventStream, decodeSseFrames, detectOpenAICompletionsCompat, emitModelTransportDebug, emitModelTransportError, failTransportStream, finalizeTerminalToolCallArguments, finalizeTransportStream, formatModelTransportDebugBaseUrl, formatModelTransportDebugUrl, isAnthropicServerToolClearingEnabled, isDirectAnthropicModel, isKnownOpenAIEndpoint, isNativeOpenAIEndpoint, isOpenAICodexResponsesModel, isOpenAIResponsesApi, isPromptCachePrewarmRefusal, iterateModelStream, iterateSseEvents, iterateSseFrames, logAnthropicContextEdits, materializeGoogleVideoSlots, mergeTransportHeaders, normalizeOpenAIServiceTier, normalizeOpenAIWireServiceTier, notifyProviderHttpMetadata, notifyProviderHttpResponse, notifyProviderStreamOpened, parseTerminalToolCallArguments, prepareFinalModelRequestJson, prepareProviderResponseStream, readCompatPayloadBoolean, readOpenAIRequestServiceTier, resolveAnthropicCacheOptions, resolveAnthropicEphemeralCacheControl, resolveAnthropicPayloadPolicy, resolveAnthropicRequestBetaHeader, resolveCodexEndpointPolicy, resolveCompletionTokenReservation, resolveModelPayloadDebugMode, resolveModelSseDebugMode, resolveOpenAICompletionsCompat, resolveOpenAIPromptCacheKeySupport, resolveOpenAIRequestReasoningEfforts, resolveOpenAIRequestTierForPricing, resolveOpenAIResponsesNativePricing, resolveOpenAIResponsesPayloadPolicy, resolveOpenAIResponsesProfileCachePolicy, resolveOpenAIResponsesRequestContextTokens, resolveOpenAIResponsesRequestServiceTier, sanitizeNonEmptyTransportPayloadText, sanitizeTransportPayloadText, sortPromptCacheToolsByName as sortTransportToolsByName, supportsAnthropicServerSideFallback, throwIfModelStreamAborted, transportAbortError, usesNativeOpenAICodexResponsesBackend, withProviderAcceptanceObserver, withProviderResponseHook };