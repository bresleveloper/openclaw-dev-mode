import { o as AssistantMessage, st as StopReason, ut as StreamOptions, xt as Usage } from "./types-DBx6YwEE.mjs";
import "./types-BduJ-sZq.mjs";
import OpenAI from "openai";
declare function isResponsesOutputLimitToolCallError(message: Pick<AssistantMessage, "stopReason" | "errorCode" | "diagnostics">): boolean;
type ResponsesTerminalUsagePayload = {
  input_tokens?: number | null;
  output_tokens?: number | null;
  total_tokens?: number | null;
  input_tokens_details?: {
    cached_tokens?: number | null;
    cache_write_tokens?: number | null;
    cache_write_tokens_details?: {
      ttl_30m_tokens?: number | null;
      ttl_12h_tokens?: number | null;
    } | null;
  } | null;
  output_tokens_details?: {
    reasoning_tokens?: number | null;
  } | null;
};
declare function mapResponsesTerminalUsage(usage: ResponsesTerminalUsagePayload | undefined | null): Pick<Usage, "input" | "output" | "cacheRead" | "cacheWrite" | "cacheTelemetry" | "contextUsage" | "totalTokens"> | undefined;
declare function applyResponsesCacheWritePricing(usage: Usage, reported: ResponsesTerminalUsagePayload | undefined | null, promptCacheTtl?: StreamOptions["promptCacheTtl"]): void;
declare function readResponsesReasoningTokens(usage: ResponsesTerminalUsagePayload | undefined | null): number | undefined;
declare function resolveResponsesTerminalStopReason(params: {
  status: OpenAI.Responses.ResponseStatus | undefined;
  terminalEventType?: "response.completed" | "response.incomplete";
  incompleteReason?: string;
  hasToolCall: boolean;
}): {
  stopReason: StopReason;
  errorMessage?: string;
};
export { readResponsesReasoningTokens as a, mapResponsesTerminalUsage as i, applyResponsesCacheWritePricing as n, resolveResponsesTerminalStopReason as o, isResponsesOutputLimitToolCallError as r, ResponsesTerminalUsagePayload as t };