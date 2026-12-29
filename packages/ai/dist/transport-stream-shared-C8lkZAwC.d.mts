import { F as ModelRequestHeaders, J as ProviderResponse, M as Model, o as AssistantMessage, ut as StreamOptions, xt as Usage } from "./types-DBx6YwEE.mjs";
import "./index-CQ973RhE.mjs";
import { r as createAssistantMessageEventStream, t as AssistantMessageEventStream } from "./event-stream-Ee1PFR3V.mjs";
import "./event-stream-DY1PieVz.mjs";
import { n as ProviderErrorProjection } from "./provider-error-CRPQ5hqQ.mjs";
declare function decodeSseFrames<T>(projectFrame: (frame: string, terminated: boolean) => T, limit?: {
  max: number;
  unit: "characters" | "bytes";
  message: string;
}): Generator<T | undefined, void, ReadableStreamReadResult<Uint8Array>>;
declare function iterateSseFrames(read: () => Promise<ReadableStreamReadResult<Uint8Array>>, limit?: Parameters<typeof decodeSseFrames>[1]): AsyncGenerator<{
  frame: string;
  terminated: boolean;
}>;
declare function iterateSseEvents<T>(read: () => Promise<ReadableStreamReadResult<Uint8Array>>, decoder: Generator<T | undefined, void, ReadableStreamReadResult<Uint8Array>>): AsyncGenerator<T>;
declare function coalesceSseReadEvents<T, TDelta extends T>(source: Generator<T | undefined, void, ReadableStreamReadResult<Uint8Array>>, isTextDelta: (event: T) => event is TDelta, merge: (previous: TDelta, current: TDelta) => boolean): Generator<T | undefined, void, ReadableStreamReadResult<Uint8Array>>;
type WritableTransportStream = Pick<ReturnType<typeof createAssistantMessageEventStream>, "push" | "end">;
declare function sanitizeTransportPayloadText(text: string): string;
declare function sanitizeNonEmptyTransportPayloadText(text: string, fallback?: string): string;
declare function coerceTransportToolCallArguments(argumentsValue: unknown): Record<string, unknown>;
declare class IncompleteToolCallError extends Error {
  readonly code = "incomplete_tool_call";
}
declare function parseTerminalToolCallArguments(value: unknown, errorMessage?: string, options?: {
  repairStringLiterals?: boolean;
}): Record<string, unknown>;
declare function finalizeTerminalToolCallArguments<T extends {
  arguments: Record<string, unknown>;
}>(calls: readonly T[], readArguments: (call: T) => unknown, errorMessage?: string, options?: {
  repairStringLiterals?: boolean;
}): void;
declare function mergeTransportHeaders(...headerSources: Array<ModelRequestHeaders | undefined>): ModelRequestHeaders | undefined;
declare function createEmptyTransportUsage(): Pick<Usage, "input" | "output" | "cacheRead" | "cacheWrite" | "contextUsage" | "totalTokens"> & {
  cost: Pick<Usage["cost"], "input" | "output" | "cacheRead" | "cacheWrite" | "total">;
};
declare function createWritableTransportEventStream(): {
  eventStream: AssistantMessageEventStream;
  stream: AssistantMessageEventStream;
};
declare function transportAbortError(signal?: AbortSignal): Error;
declare function throwIfModelStreamAborted(signal?: AbortSignal): void;
declare function iterateModelStream<T>(events: AsyncIterable<T> | Iterable<T>, signal?: AbortSignal): AsyncGenerator<T>;
type ProviderAcceptance = {
  kind: "http_response";
  status: number;
  headers: Record<string, string>;
} | {
  kind: "provider_stream_opened";
};
type ProviderAcceptanceObserver = (acceptance: ProviderAcceptance) => unknown;
type ProviderAcceptanceOptions = Pick<StreamOptions, "onResponse" | "signal">;
type ProviderStreamCancel = (reason: Error) => void | Promise<void>;
declare function withProviderAcceptanceObserver<T extends object>(options: T, observer: ProviderAcceptanceObserver): T;
declare function copyProviderAcceptanceObserver<T extends object>(source: unknown, target: T): T;
declare function awaitProviderLifecycleCallback<T>(callback: (() => T | Promise<T>) | undefined, signal?: AbortSignal): Promise<T | undefined>;
declare function notifyProviderHttpMetadata(params: {
  options?: ProviderAcceptanceOptions;
  response: ProviderResponse;
  model: Model;
  cancelStream: ProviderStreamCancel;
  signal?: AbortSignal;
}): Promise<void>;
declare function notifyProviderHttpResponse(params: {
  options?: ProviderAcceptanceOptions;
  response: Response;
  model: Model;
  cancelStream?: ProviderStreamCancel;
  signal?: AbortSignal;
}): Promise<void>;
declare function notifyProviderStreamOpened(params: {
  options?: Pick<StreamOptions, "signal">;
  cancelStream: ProviderStreamCancel;
  signal?: AbortSignal;
}): Promise<void>;
declare function prepareProviderResponseStream(params: {
  signal: AbortSignal;
  abort: (reason: Error) => void;
  hook?: () => void | Promise<void>;
  onReady?: () => void;
}): Promise<void>;
declare function withProviderResponseHook<T = never>(params: {
  stream?: AsyncIterable<T>;
} & Parameters<typeof prepareProviderResponseStream>[0]): AsyncIterable<T>;
declare function finalizeTransportStream(params: {
  stream: WritableTransportStream;
  output: AssistantMessage;
  signal?: AbortSignal;
}): void;
type TransportFailureDiagnostic = {
  abortReason?: string;
  incompleteReason?: string;
};
declare function assignTransportErrorDetails(output: AssistantMessage, error: unknown, signal?: AbortSignal, diagnostic?: TransportFailureDiagnostic): ProviderErrorProjection;
declare function failTransportStream(params: {
  stream: WritableTransportStream;
  output: AssistantMessage;
  signal?: AbortSignal;
  error: unknown;
  diagnostic?: TransportFailureDiagnostic;
  cleanup?: () => void;
}): void;
export { prepareProviderResponseStream as C, transportAbortError as D, throwIfModelStreamAborted as E, withProviderAcceptanceObserver as O, parseTerminalToolCallArguments as S, sanitizeTransportPayloadText as T, iterateSseFrames as _, awaitProviderLifecycleCallback as a, notifyProviderHttpResponse as b, copyProviderAcceptanceObserver as c, decodeSseFrames as d, failTransportStream as f, iterateSseEvents as g, iterateModelStream as h, assignTransportErrorDetails as i, withProviderResponseHook as k, createEmptyTransportUsage as l, finalizeTransportStream as m, ProviderAcceptance as n, coalesceSseReadEvents as o, finalizeTerminalToolCallArguments as p, WritableTransportStream as r, coerceTransportToolCallArguments as s, IncompleteToolCallError as t, createWritableTransportEventStream as u, mergeTransportHeaders as v, sanitizeNonEmptyTransportPayloadText as w, notifyProviderStreamOpened as x, notifyProviderHttpMetadata as y };