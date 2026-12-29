type SubsystemLogger = {
  isEnabled?(level: "debug" | "info" | "warn"): boolean;
  info(message: string): void;
  debug(message: string): void;
  debugLazy?(build: () => string): void;
};
type ModelTransportDebugEnv = NodeJS.ProcessEnv;
declare function resolveModelPayloadDebugMode(env?: ModelTransportDebugEnv): "off" | "summary" | "tools" | "full-redacted";
declare function resolveModelSseDebugMode(env?: ModelTransportDebugEnv): "off" | "events" | "peek";
declare function emitModelTransportDebug(log: SubsystemLogger, message: string | (() => string)): void;
declare function emitModelTransportError(log: SubsystemLogger & {
  warn(message: string): void;
}, label: string, detail: string | (() => string), signal?: AbortSignal): void;
declare function formatModelTransportDebugUrl(rawUrl: string): string;
declare function formatModelTransportDebugBaseUrl(rawUrl: string | undefined): string;
export { resolveModelPayloadDebugMode as a, emitModelTransportError as i, formatModelTransportDebugUrl as n, resolveModelSseDebugMode as o, emitModelTransportDebug as r, formatModelTransportDebugBaseUrl as t };