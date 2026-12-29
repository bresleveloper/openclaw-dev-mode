import "./types-DL8oiY2y.js";
import { r as LogLevel } from "./subsystem-wnS6DJyq.js";
import "./unhandled-rejections-Nku9Jf8V.js";
import { Logger } from "tslog";
declare function isVerbose(): boolean;
declare function shouldLogVerbose(): boolean;
declare function logVerbose(message: string): void;
type ThemeFormatter = (value: string) => string;
declare const success: ThemeFormatter;
declare const warn: ThemeFormatter;
declare const info: ThemeFormatter;
declare const danger: ThemeFormatter;
declare function sleep(ms: number, signal?: AbortSignal): Promise<void>;
type BackoffPolicy = {
  initialMs: number;
  maxMs: number;
  factor: number;
  jitter: number;
};
declare function computeBackoff(policy: BackoffPolicy, attempt: number): number;
declare function sleepWithAbort(ms: number, abortSignal?: AbortSignal, options?: {
  ref?: boolean;
}): Promise<void>;
type RetryConfig = {
  attempts?: number;
  minDelayMs?: number;
  maxDelayMs?: number;
  jitter?: number | "full";
};
type RetryDelayContext = {
  attempt: number;
  maxAttempts: number;
  err: unknown;
  label?: string;
};
type RetryInfo = RetryDelayContext & {
  delayMs: number;
};
type RetryOptions = RetryConfig & {
  label?: string;
  shouldRetry?: (err: unknown, attempt: number) => boolean;
  retryAfterMs?: (err: unknown) => number | undefined;
  retryAfterMaxDelayMs?: number;
  delayMs?: number | ((context: RetryDelayContext) => number);
  onRetry?: (info: RetryInfo) => unknown;
  random?: () => number;
  sleep?: (ms: number) => Promise<void>;
};
declare const retryAsync: <T>(fn: () => Promise<T>, attemptsOrOptions?: number | RetryOptions, initialDelayMs?: number) => Promise<T>;
type RuntimeDynamicExecutionFeature = "plugins" | "code-mode" | "qa";
declare function noteRuntimeDynamicExecution(feature: RuntimeDynamicExecutionFeature): void;
declare function annotateRuntimeExecutionError(error: unknown, feature: string): unknown;
declare function isTruthyEnvValue(value?: string): boolean;
type ConsoleStyle = "pretty" | "compact" | "json";
type LoggerSettings = {
  level?: LogLevel;
  file?: string;
  maxFileBytes?: number;
  consoleLevel?: LogLevel;
  consoleStyle?: ConsoleStyle;
};
type LogObj = {
  date?: Date;
} & Record<string, unknown>;
type ResolvedSettings = {
  level: LogLevel;
  file: string;
  maxFileBytes: number;
};
type LoggerResolvedSettings = Omit<ResolvedSettings, "file"> & {
  file?: string;
};
declare function getChildLogger(bindings?: Record<string, unknown>, opts?: {
  level?: LogLevel;
}): Logger<LogObj>;
declare function toPinoLikeLogger(logger: Logger<LogObj>, level: LogLevel): PinoLikeLogger;
type PinoLikeLogger = {
  level: string;
  child: (bindings?: Record<string, unknown>) => PinoLikeLogger;
  trace: (...args: unknown[]) => void;
  debug: (...args: unknown[]) => void;
  info: (...args: unknown[]) => void;
  warn: (...args: unknown[]) => void;
  error: (...args: unknown[]) => void;
  fatal: (...args: unknown[]) => void;
};
declare function setLoggerOverride(settings: LoggerSettings | null): void;
declare function resetLogger(): void;
type FormatDurationSecondsOptions = {
  decimals?: number;
  unit?: "s" | "seconds";
};
declare function formatDurationSeconds(ms: number, options?: FormatDurationSecondsOptions): string;
declare function formatDurationPrecise(ms: number, options?: FormatDurationSecondsOptions): string;
declare function ensureGlobalUndiciEnvProxyDispatcher(): void;
declare function isWSL2Sync(): boolean;
export { info as C, warn as D, success as E, isVerbose as O, danger as S, shouldLogVerbose as T, RetryConfig as _, LoggerResolvedSettings as a, sleepWithAbort as b, setLoggerOverride as c, isTruthyEnvValue as d, RuntimeDynamicExecutionFeature as f, BackoffPolicy as g, retryAsync as h, formatDurationSeconds as i, toPinoLikeLogger as l, noteRuntimeDynamicExecution as m, ensureGlobalUndiciEnvProxyDispatcher as n, getChildLogger as o, annotateRuntimeExecutionError as p, formatDurationPrecise as r, resetLogger as s, isWSL2Sync as t, LoggerSettings as u, RetryOptions as v, logVerbose as w, sleep as x, computeBackoff as y };