import "./origin-check-CmrQAyho.js";
import { IncomingMessage, ServerResponse } from "node:http";
import { Duplex } from "node:stream";
declare const DEFAULT_WEBHOOK_MAX_BODY_BYTES: number;
type RequestBodyLimitErrorCode = "PAYLOAD_TOO_LARGE" | "REQUEST_BODY_TIMEOUT" | "CONNECTION_CLOSED";
declare class RequestBodyLimitError extends Error {
  readonly code: RequestBodyLimitErrorCode;
  readonly statusCode: number;
  constructor(init: {
    code: RequestBodyLimitErrorCode;
  });
}
declare function isRequestBodyLimitError(error: unknown, code?: RequestBodyLimitErrorCode): error is RequestBodyLimitError;
declare function requestBodyErrorToText(code: RequestBodyLimitErrorCode): string;
type ReadRequestBodyOptions = {
  maxBytes: number;
  timeoutMs?: number;
  encoding?: BufferEncoding;
  destroyOnLimit?: boolean;
};
declare function readRequestBodyWithLimit(req: IncomingMessage, options: ReadRequestBodyOptions): Promise<string>;
type ReadJsonBodyResult = {
  ok: true;
  value: unknown;
} | {
  ok: false;
  error: string;
  code: RequestBodyLimitErrorCode | "INVALID_JSON";
};
type ReadJsonBodyOptions = ReadRequestBodyOptions & {
  emptyObjectOnEmpty?: boolean;
};
declare function readJsonBodyWithLimit(req: IncomingMessage, options: ReadJsonBodyOptions): Promise<ReadJsonBodyResult>;
declare function installRequestBodyLimitGuard(req: IncomingMessage, res: ServerResponse, options: {
  maxBytes: number;
  timeoutMs?: number;
  responseFormat?: "json" | "text";
  responseText?: Partial<Record<RequestBodyLimitErrorCode, string>>;
}): {
  dispose: () => void;
  isTripped: () => boolean;
  code: () => RequestBodyLimitErrorCode | null;
};
type FixedWindowRateLimiter = {
  isRateLimited: (key: string, nowMs?: number) => boolean;
  size: () => number;
  clear: () => void;
};
type BoundedCounter = {
  increment: (key: string, nowMs?: number) => number;
  size: () => number;
  clear: () => void;
};
declare const WEBHOOK_RATE_LIMIT_DEFAULTS: Readonly<{
  windowMs: 60000;
  maxRequests: 120;
  maxTrackedKeys: 4096;
}>;
declare const WEBHOOK_ANOMALY_COUNTER_DEFAULTS: Readonly<{
  maxTrackedKeys: 4096;
  ttlMs: number;
  logEvery: 25;
}>;
declare const WEBHOOK_ANOMALY_STATUS_CODES: readonly number[];
type WebhookAnomalyTracker = {
  record: (params: {
    key: string;
    statusCode: number;
    message: (count: number) => string;
    log?: (message: string) => void;
    nowMs?: number;
  }) => number;
  size: () => number;
  clear: () => void;
};
declare function createFixedWindowRateLimiter(options: {
  windowMs: number;
  maxRequests: number;
  maxTrackedKeys: number;
  pruneIntervalMs?: number;
}): FixedWindowRateLimiter;
declare function createBoundedCounter(options: {
  maxTrackedKeys: number;
  ttlMs?: number;
  pruneIntervalMs?: number;
}): BoundedCounter;
declare function createWebhookAnomalyTracker(options?: {
  maxTrackedKeys?: number;
  ttlMs?: number;
  logEvery?: number;
  trackedStatusCodes?: readonly number[];
}): WebhookAnomalyTracker;
declare function runHttpConnectionRequest(req: IncomingMessage, run: () => Promise<void>, response?: ServerResponse | "upgrade"): Promise<void>;
declare function sendHttpRequestRejection(req: IncomingMessage, res: ServerResponse, statusCode: number, body: string, contentType?: string): Promise<void>;
type WebhookBodyReadProfile = "pre-auth" | "post-auth";
declare const WEBHOOK_BODY_READ_DEFAULTS: Readonly<{
  preAuth: {
    maxBytes: number;
    timeoutMs: number;
  };
  postAuth: {
    maxBytes: number;
    timeoutMs: number;
  };
  postAuthResponseFirst: {
    maxBytes: number;
    timeoutMs: number;
    destroyOnLimit: boolean;
  };
}>;
declare const WEBHOOK_IN_FLIGHT_DEFAULTS: Readonly<{
  maxInFlightPerKey: 8;
  maxTrackedKeys: 4096;
}>;
type WebhookInFlightLimiter = {
  tryAcquire: (key: string) => boolean;
  release: (key: string) => void;
  size: () => number;
  clear: () => void;
};
declare function createWebhookInFlightLimiter(options?: {
  maxInFlightPerKey?: number;
  maxTrackedKeys?: number;
}): WebhookInFlightLimiter;
declare function isJsonContentType(value: string | string[] | undefined): boolean;
declare function applyBasicWebhookRequestGuards(params: {
  req: IncomingMessage;
  res: ServerResponse;
  allowMethods?: readonly string[];
  rateLimiter?: FixedWindowRateLimiter;
  rateLimitKey?: string;
  nowMs?: number;
  requireJsonContentType?: boolean;
}): boolean;
declare function beginWebhookRequestPipelineOrReject(params: Parameters<typeof applyBasicWebhookRequestGuards>[0] & {
  inFlightLimiter?: WebhookInFlightLimiter;
  inFlightKey?: string;
  inFlightLimitStatusCode?: number;
  inFlightLimitMessage?: string;
}): {
  ok: true;
  release: () => void;
} | {
  ok: false;
};
declare function runDetachedWebhookWork<T>(run: () => Promise<T>): Promise<T>;
declare function readWebhookBodyOrReject(params: {
  req: IncomingMessage;
  res: ServerResponse;
  maxBytes?: number;
  timeoutMs?: number;
  profile?: WebhookBodyReadProfile;
  invalidBodyMessage?: string;
}): Promise<{
  ok: true;
  value: string;
} | {
  ok: false;
}>;
declare function readJsonWebhookBodyOrReject(params: {
  req: IncomingMessage;
  res: ServerResponse;
  maxBytes?: number;
  timeoutMs?: number;
  profile?: WebhookBodyReadProfile;
  emptyObjectOnEmpty?: boolean;
  invalidJsonMessage?: string;
  invalidJsonStatusCode?: number;
}): Promise<{
  ok: true;
  value: unknown;
} | {
  ok: false;
}>;
export { DEFAULT_WEBHOOK_MAX_BODY_BYTES as C, readRequestBodyWithLimit as D, readJsonBodyWithLimit as E, requestBodyErrorToText as O, createWebhookAnomalyTracker as S, isRequestBodyLimitError as T, WEBHOOK_ANOMALY_STATUS_CODES as _, applyBasicWebhookRequestGuards as a, createBoundedCounter as b, isJsonContentType as c, runDetachedWebhookWork as d, runHttpConnectionRequest as f, WEBHOOK_ANOMALY_COUNTER_DEFAULTS as g, FixedWindowRateLimiter as h, WebhookInFlightLimiter as i, readJsonWebhookBodyOrReject as l, BoundedCounter as m, WEBHOOK_IN_FLIGHT_DEFAULTS as n, beginWebhookRequestPipelineOrReject as o, sendHttpRequestRejection as p, WebhookBodyReadProfile as r, createWebhookInFlightLimiter as s, WEBHOOK_BODY_READ_DEFAULTS as t, readWebhookBodyOrReject as u, WEBHOOK_RATE_LIMIT_DEFAULTS as v, installRequestBodyLimitGuard as w, createFixedWindowRateLimiter as x, WebhookAnomalyTracker as y };