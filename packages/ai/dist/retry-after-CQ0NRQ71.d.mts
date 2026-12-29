type HttpDateInstant = {
  timestampMs: number;
  leapSecond: boolean;
};
type RetryAfterTiming = {
  explicitSeconds?: number;
  resetSeconds?: number;
};
declare function parseRetryAfterHeadersSeconds(headers: unknown, nowMs?: number, status?: number): number | undefined;
declare function parseRetryAfterHeadersTiming(headers: unknown, nowMs?: number, status?: number): RetryAfterTiming | undefined;
declare function parseRetryAfterErrorSeconds(error: unknown, nowMs?: number): number | undefined;
declare function parseRetryAfterErrorTiming(error: unknown, nowMs?: number): RetryAfterTiming | undefined;
declare const RETRY_AFTER_TEXT_RE: RegExp;
declare function parseRetryAfterTextSeconds(valueText: string, nowMs?: number): number | undefined;
declare function hasExplicitRetryText(text: unknown, nowMs?: number): boolean;
declare function parseGoogleRetryDelaySeconds(value: unknown): number | undefined;
declare function resolveProviderErrorRetrySeconds(error: unknown, nowMs?: number): number | undefined;
/**
 * Longest wait an HTTP error response asks for, across retry/rate-limit headers,
 * google.rpc.RetryInfo details, and "retry after"/"try again in" prose in the body.
 */
declare function resolveHttpResponseRetryFloorSeconds(params: {
  headers: unknown;
  status?: number;
  bodyText?: string;
  nowMs?: number;
}): number | undefined;
declare function parseRetryAfterHttpDateMs(value: string, nowMs?: number): number | undefined;
declare function parseHttpDateInstant(value: string, nowMs?: number): HttpDateInstant | undefined;
export { parseHttpDateInstant as a, parseRetryAfterHeadersSeconds as c, parseRetryAfterTextSeconds as d, resolveHttpResponseRetryFloorSeconds as f, parseGoogleRetryDelaySeconds as i, parseRetryAfterHeadersTiming as l, RetryAfterTiming as n, parseRetryAfterErrorSeconds as o, resolveProviderErrorRetrySeconds as p, hasExplicitRetryText as r, parseRetryAfterErrorTiming as s, RETRY_AFTER_TEXT_RE as t, parseRetryAfterHttpDateMs as u };