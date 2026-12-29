import { f as Context, lt as StreamFunction, ot as SimpleStreamOptions, st as StopReason } from "../types-DBx6YwEE.mjs";
import { _ as reconcileOpenAIResponsesToolChoice, a as BaseOpenAIStreamOptions, c as codeModeToolSurfaceObserver, f as reasoningTagTextPolicy, g as reconcileOpenAICompletionsToolChoice, h as projectOpenAITools, l as measuredRequestPressure, m as OpenAIToolProjection, o as CodeModeToolSurfaceObservation, p as OpenAICompletionsToolChoice, s as OpenAICompletionsOptions } from "../provider-options-CDCPzmpE.mjs";
import "../types-BduJ-sZq.mjs";
import { c as ProviderContext, d as ProviderModel } from "../provider-types-CctjoUDE.mjs";
import { t as ResolvedOpenAICompletionsCompat } from "../openai-completions-compat-zQ0Ki0Ig.mjs";
import { i as resolveOpenAIPromptCacheParams, n as clampOpenAIPromptCacheKey, r as resolveOpenAIPromptCacheLifetimeMs, t as OPENAI_PROMPT_CACHE_KEY_MAX_LENGTH } from "../openai-prompt-cache-mSxhW47E.mjs";
import { a as isOpenAIGpt55Model, c as normalizeOpenAIReasoningEffort, d as resolveOpenAIReasoningEffortMapping, f as resolveOpenAISupportedReasoningEfforts, i as isOpenAIGpt54MiniModel, l as resolveOpenAIModelReasoningEfforts, m as supportsOpenAITemperature, n as OpenAIReasoningEffort, o as isOpenAIGpt56Model, p as supportsOpenAIReasoningEffort, r as applyOpenAICompletionsToolReasoning, s as isOpenAIGpt6Model, t as OpenAIApiReasoningEffort, u as resolveOpenAIReasoningEffortForModel } from "../openai-reasoning-effort-B1F5On3z.mjs";
import { a as responsesPromptObserver, c as PersistentResponsesTurn, i as ResponsesServiceTierObservation, l as readResponsesInputReplayState, o as responsesServiceTierObserver, r as ResponsesPromptObservation, s as OpenAIRequestReasoningEffort, u as restoreCompactedResponsesDeadline } from "../openai-responses-contracts-Cl7bkxUp.mjs";
import { a as readResponsesReasoningTokens, i as mapResponsesTerminalUsage, n as applyResponsesCacheWritePricing, o as resolveResponsesTerminalStopReason, r as isResponsesOutputLimitToolCallError, t as ResponsesTerminalUsagePayload } from "../openai-responses-terminal-usage-BTQTZp_l.mjs";
import "../index-CQ973RhE.mjs";
import { encodedModelRequestBodyStream, modelRequestBodyState } from "./model-request-body.mjs";
import { ResponseCreateParamsStreaming, ResponseInput } from "openai/resources/responses/responses.js";
import { ChatCompletionMessageParam } from "openai/resources/chat/completions.js";
export declare function parseAzureDeploymentNameMap(value: string | undefined): Map<string, string>;
export declare function resolveAzureDeploymentNameFromMap(params: {
  modelId: string;
  deploymentMap?: string;
}): string;
export declare function isTraditionalAzureOpenAIHost(hostname: string): boolean;
export declare function isOpenAICompatibleAzureResponsesBaseUrl(baseUrl: string): boolean;
export declare function convertMessages(model: ProviderModel, context: ProviderContext, compat: ResolvedOpenAICompletionsCompat, options?: {
  cacheOptOutIndexes?: Set<number>;
  replayMistralThinking?: boolean;
  googleEndpoint?: boolean;
  preserveSystemPromptCacheBoundary?: boolean;
  supportsTools?: boolean;
  strictMessageKeys?: boolean;
  declaredToolNames?: ReadonlySet<string>;
}): ChatCompletionMessageParam[];
export declare const streamOpenAICompletions: StreamFunction<"openai-completions", OpenAICompletionsOptions>;
export declare const streamSimpleOpenAICompletions: StreamFunction<"openai-completions", SimpleStreamOptions>;
export declare function resolveOpenAICompletionsResponseFormat(responseFormat: Record<string, unknown> | undefined, supportsJsonSchemaResponseFormat: boolean): Record<string, unknown> | undefined;
export interface OpenAIResponsesOptions extends BaseOpenAIStreamOptions {
  reasoningEffort?: OpenAIRequestReasoningEffort;
  reasoningSummary?: "auto" | "detailed" | "concise" | null;
  replayResponsesItemIds?: boolean;
  serviceTier?: ResponseCreateParamsStreaming["service_tier"];
}
export declare const streamOpenAIResponses: StreamFunction<"openai-responses", OpenAIResponsesOptions>;
export declare const streamSimpleOpenAIResponses: StreamFunction<"openai-responses", SimpleStreamOptions>;
export declare const OPENAI_RESPONSES_OUTPUT_TEXT_CONTENT_PART_TYPE = "output_text";
export declare const AZURE_RESPONSES_TEXT_CONTENT_PART_TYPE = "text";
export declare const OPENAI_RESPONSES_OUTPUT_TEXT_DELTA_EVENT_TYPE = "response.output_text.delta";
export declare const AZURE_RESPONSES_TEXT_DELTA_EVENT_TYPE = "response.text.delta";
export type ResponsesTextContentPartType = typeof OPENAI_RESPONSES_OUTPUT_TEXT_CONTENT_PART_TYPE | typeof AZURE_RESPONSES_TEXT_CONTENT_PART_TYPE;
export type ResponsesTextDeltaEventType = typeof OPENAI_RESPONSES_OUTPUT_TEXT_DELTA_EVENT_TYPE | typeof AZURE_RESPONSES_TEXT_DELTA_EVENT_TYPE;
export type AzureResponsesTextContentPart = {
  type: typeof AZURE_RESPONSES_TEXT_CONTENT_PART_TYPE;
  text: string;
};
export type AzureResponsesTextDeltaEvent = {
  type: typeof AZURE_RESPONSES_TEXT_DELTA_EVENT_TYPE;
  delta: string;
};
export declare function isResponsesTextContentPartType(type: unknown): type is ResponsesTextContentPartType;
export declare function isResponsesTextDeltaEventType(type: unknown): type is ResponsesTextDeltaEventType;
export declare function isAzureResponsesTextDeltaEventType(type: unknown): type is typeof AZURE_RESPONSES_TEXT_DELTA_EVENT_TYPE;
export declare function isAzureResponsesTextDeltaEvent(event: {
  type?: unknown;
  delta?: unknown;
}): event is AzureResponsesTextDeltaEvent;
export type ResponsesMessageSnapshotCollapse = {
  kind: "extend";
  text: string;
} | {
  kind: "keep";
};
export declare function resolveResponsesMessageSnapshotCollapse(params: {
  prior: {
    text: string;
    phase: string | undefined;
  } | null;
  nextText: string;
  nextPhase: string | undefined;
}): ResponsesMessageSnapshotCollapse;
export type ResponsesToolCallIdentity = {
  itemId?: string;
  callId?: string;
};
export type ResponsesToolCallState = ResponsesToolCallIdentity & {
  argumentStreamReliable: boolean;
  argumentsStreamed: boolean;
  outputIndex?: number;
};
type ResponsesToolCallEvent = {
  output_index?: unknown;
  item_id?: unknown;
};
export declare function readResponsesToolCallItemIdentity(item: {
  id?: unknown;
  call_id?: unknown;
}): ResponsesToolCallIdentity;
export declare function createResponsesToolCallTracker<TState extends ResponsesToolCallState>(): {
  register(event: ResponsesToolCallEvent, state: TState): void;
  resolve(event: ResponsesToolCallEvent, identity?: ResponsesToolCallIdentity, allowUnmatchedIdentity?: boolean): TState | undefined;
  forget(toolCall: TState): void;
  markArgumentsUnreliable(): void;
  hasActive(): boolean;
  values(): TState[];
  hasExactlyActive(expected: readonly TState[]): boolean;
};
export type OpenAIStopReasonResult = {
  stopReason: StopReason;
  errorMessage?: string;
};
export declare function mapOpenAIStopReason(reason: string | null, options?: {
  allowSingularToolCall?: boolean;
}): OpenAIStopReasonResult;
export declare function hasResponsesWebSearchTool(tools: unknown): boolean;
type ResponsesRequestLifecycle = {
  beforeDispatch(signal?: AbortSignal): Promise<void>;
  assertCurrent(): void;
  accepted(responseId: string, signal?: AbortSignal): Promise<void>;
  settle(): Promise<void>;
};
export declare const responsesRequestLifecycle: {
  set(options: object, lifecycle: ResponsesRequestLifecycle): void;
  get(options: object | undefined): ResponsesRequestLifecycle | undefined;
};
export declare function bindResponsesInputMessage(source: Extract<Context["messages"][number], {
  role: "user";
}>): (input: unknown) => boolean;
export { type CodeModeToolSurfaceObservation, OPENAI_PROMPT_CACHE_KEY_MAX_LENGTH, OpenAIApiReasoningEffort, type OpenAICompletionsOptions, type OpenAICompletionsToolChoice, OpenAIReasoningEffort, type OpenAIToolProjection, PersistentResponsesTurn, type ResponsesPromptObservation, type ResponsesServiceTierObservation, ResponsesTerminalUsagePayload, applyOpenAICompletionsToolReasoning, applyResponsesCacheWritePricing, clampOpenAIPromptCacheKey, codeModeToolSurfaceObserver, encodedModelRequestBodyStream, isOpenAIGpt54MiniModel, isOpenAIGpt55Model, isOpenAIGpt56Model, isOpenAIGpt6Model, isResponsesOutputLimitToolCallError, mapResponsesTerminalUsage, measuredRequestPressure, modelRequestBodyState, normalizeOpenAIReasoningEffort, projectOpenAITools, readResponsesInputReplayState, readResponsesReasoningTokens, reasoningTagTextPolicy, reconcileOpenAICompletionsToolChoice, reconcileOpenAIResponsesToolChoice, resolveOpenAIModelReasoningEfforts, resolveOpenAIPromptCacheLifetimeMs, resolveOpenAIPromptCacheParams, resolveOpenAIReasoningEffortForModel, resolveOpenAIReasoningEffortMapping, resolveOpenAISupportedReasoningEfforts, resolveResponsesTerminalStopReason, responsesPromptObserver, responsesServiceTierObserver, restoreCompactedResponsesDeadline, supportsOpenAIReasoningEffort, supportsOpenAITemperature };