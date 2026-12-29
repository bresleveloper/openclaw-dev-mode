import { M as Model, St as UserMessage, U as PreparedSystemPrompt, f as Context, ht as ThinkingLevel, i as AssistantHistoryMessage, j as Message, n as Api, ot as SimpleStreamOptions, pt as ThinkingBudgets, vt as ToolCall } from "../types-DBx6YwEE.mjs";
import { a as readAssistantThinkingAppend } from "../event-stream-Ee1PFR3V.mjs";
import { p as ProviderStreamOptions } from "../provider-types-CctjoUDE.mjs";
import "../types-BduJ-sZq.mjs";
import { _ as iterateSseFrames } from "../transport-stream-shared-C8lkZAwC.mjs";
import { i as sortPromptCacheToolsByName, n as normalizePromptCapabilityIds, o as promptCachePrewarmRefusal, r as normalizeStructuredPromptSection, t as isToolChoiceCacheNeutral } from "../prompt-cache-stability-BNyotAGv.mjs";
import { serializeModelRequestBody } from "./model-request-body.mjs";
import "../index-CQ973RhE.mjs";
import { c as AiTransportHost } from "../host-BKk46-iS.mjs";
import { i as projectPreparedDiagnosticValue, n as isCredentialFieldName } from "../credential-redaction-D8tcFChC.mjs";
import { a as projectProviderError } from "../provider-error-CRPQ5hqQ.mjs";
import { r as matchesContextOverflowMessage, t as sanitizeSurrogates } from "../sanitize-unicode-BkGuMgX_.mjs";
import { d as providerToolResultObserver, u as preparedRequestSuffix } from "../provider-options-CDCPzmpE.mjs";
type FirstEventStreamOptions = {
  firstEventTimeoutMs?: number;
  onFirstEventTimeout?: (reason: Error) => void;
};
export declare function buildBaseOptions(model: Model, options?: SimpleStreamOptions & ProviderStreamOptions, apiKey?: string): ProviderStreamOptions & FirstEventStreamOptions & Pick<SimpleStreamOptions, "serviceTier">;
export declare function clampMaxTokensToModel(model: Model, requestedMaxTokens: number): number;
export declare function clampMaxTokensToModel(model: Model, requestedMaxTokens: number | undefined): number | undefined;
export declare function clampReasoning(effort: ThinkingLevel): Exclude<ThinkingLevel, "xhigh">;
export declare function clampReasoning(effort: ThinkingLevel | undefined): Exclude<ThinkingLevel, "xhigh"> | undefined;
export declare function adjustMaxTokensForThinking(baseMaxTokens: number | undefined, modelMaxTokens: number, reasoningLevel: ThinkingLevel, customBudgets?: ThinkingBudgets): {
  maxTokens: number;
  thinkingBudget: number;
};
export declare function describeToolResultMediaPlaceholder(blocks: readonly unknown[]): string | undefined;
export declare function extractToolResultBlockText(block: unknown): string | undefined;
export declare function extractToolResultText(blocks: readonly unknown[], options?: {
  includeStructured?: boolean;
}): string;
export declare function describeUnsupportedToolResultMedia(blocks: readonly unknown[], support: {
  images: boolean;
  audio: boolean;
}): string | undefined;
export declare function formatReplayToolCall(call: ToolCall): string;
export declare function formatReplayToolResult(id: string, name: string, content: string, missing?: boolean): string;
export declare function formatReplayToolResults(records: string[]): string;
export declare function formatToolResultText(params: {
  text: string;
  mediaPlaceholder?: string;
  omittedMediaPlaceholder?: string;
  isError: boolean;
}): string;
export declare function hasMediaPayload(block: unknown): block is Record<string, unknown> & {
  data: string;
};
export declare function isImageWithMediaPayload<T>(block: T): block is T & {
  type: "image";
  data: string;
};
export declare function projectLegacyRuntimeContextMessage(message: UserMessage, immutable?: AiTransportHost["immutableData"]): UserMessage;
export declare function transformMessages<TApi extends Api>(messages: Message[], model: Model<TApi>, replay?: ((id: string, model: Model<TApi>, source: AssistantHistoryMessage) => string) | {
  preserveUnsignedThinkingForApi: TApi;
}, toolResultOrder?: "adjacent" | "recorded", toolArgumentReplay?: "normalized" | "raw", immutable?: AiTransportHost["immutableData"]): Message[];
type AssistantTurnLike = {
  role?: unknown;
  stopReason?: unknown;
  errorCode?: unknown;
  content?: unknown;
};
export declare function hasOnlyAssistantReasoningContent(message: AssistantTurnLike): boolean;
export declare function isReasoningOnlyLengthAssistantTurn(message: AssistantTurnLike): boolean;
export declare const STREAM_ERROR_FALLBACK_TEXT = "[assistant turn failed before producing content]";
export declare function isStreamErrorFallbackContent(content: unknown): boolean;
export declare const FAILED_ASSISTANT_REPLAY_TEXT = "[This turn failed before it completed. Do not redo its work without confirming with the user first.]";
export declare function resolveFailedAssistantReplay(message: AssistantTurnLike, options: {
  pairingAware: boolean;
}): "keep" | "drop" | "marker";
export declare function boundToolCallArgumentsForReplay(block: ToolCall): ToolCall;
export declare function resolveCompactionThreshold(params: {
  contextWindowTokens: number;
  reserveTokensFloor: number;
  minimumThresholdTokens?: number;
}): number;
export declare const SYSTEM_PROMPT_CACHE_BOUNDARY = "\n<!-- OPENCLAW_CACHE_BOUNDARY -->\n";
export declare const SYSTEM_PROMPT_RELOCATABLE_BOUNDARY = "\n<!-- OPENCLAW-RELOCATABLE-BOUNDARY -->\n";
export declare const SYSTEM_PROMPT_RELOCATABLE_BOUNDARY_END = "\n<!-- /OPENCLAW-RELOCATABLE-BOUNDARY -->";
export declare function prepareSystemPrompt(text: string, previous?: PreparedSystemPrompt): PreparedSystemPrompt;
export declare function createSystemPromptCacheBoundaryStripper(): <T extends Pick<Context, "systemPrompt" | "preparedSystemPrompt">>(context: T) => T;
export declare function stripSystemPromptCacheBoundary(text: string): string;
export declare function splitSystemPromptRelocatableBoundary(text: string): {
  remainingPrompt: string;
  relocatable: string;
} | undefined;
export declare function ensureSystemPromptCacheBoundary(systemPrompt: string): string;
export declare function splitSystemPromptCacheBoundary(text: string): {
  stablePrefix: string;
  dynamicSuffix: string;
} | undefined;
export declare function splitSystemPromptCacheBoundaryForWire(text: string): {
  stablePrefix: string;
  dynamicSuffix: string;
} | undefined;
export declare function stripSystemPromptRelocatableBoundary(text: string): string;
export declare function prependSystemPromptAdditionAfterCacheBoundary(params: {
  systemPrompt: string;
  systemPromptAddition?: string;
}): string;
export declare function projectCopilotRequestFacts(messages: readonly {
  role: string;
  content: unknown;
  runtimeContext?: unknown;
  runtimeContextCarrier?: unknown;
}[], contentMode: "direct" | "nested", hasImages?: boolean): {
  initiator: "user" | "agent";
  hasImages: boolean;
};
export { isCredentialFieldName, isToolChoiceCacheNeutral, iterateSseFrames, matchesContextOverflowMessage, normalizePromptCapabilityIds, normalizeStructuredPromptSection, preparedRequestSuffix, projectPreparedDiagnosticValue, projectProviderError, promptCachePrewarmRefusal, providerToolResultObserver, readAssistantThinkingAppend, sanitizeSurrogates, serializeModelRequestBody, sortPromptCacheToolsByName };