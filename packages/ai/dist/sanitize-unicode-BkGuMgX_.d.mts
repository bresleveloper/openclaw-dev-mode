import { i as AssistantHistoryMessage } from "./types-DBx6YwEE.mjs";
import "./types-BduJ-sZq.mjs";
declare const CONTEXT_OVERFLOW_PATTERN_SCOPES: {
  readonly "assistant-error": RegExp[];
  readonly "failover-explicit": RegExp[];
  readonly "provider-fallback": RegExp[];
  readonly "failover-hint": readonly [RegExp];
  readonly "context-window-too-small": readonly [RegExp];
  readonly "request-body-too-large": readonly [RegExp];
  readonly "tpm-rate-limit-hint": readonly [RegExp];
  readonly "rate-limit-hint": readonly [RegExp];
};
type ContextOverflowMessageScope = keyof typeof CONTEXT_OVERFLOW_PATTERN_SCOPES;
declare function matchesContextOverflowMessage(errorMessage: string, scope: ContextOverflowMessageScope): boolean;
declare function isContextOverflow(message: AssistantHistoryMessage, contextWindow?: number): boolean;
declare function sanitizeSurrogates(text: string): string;
export { isContextOverflow as n, matchesContextOverflowMessage as r, sanitizeSurrogates as t };