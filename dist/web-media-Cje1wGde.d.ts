import { r as MediaKind } from "./constants-6JP6JS-y.js";
import "./types.openclaw-aZt8pS9q.js";
import "./fs-safe-CiATS1Os.js";
import "./local-roots-DR0BXCrJ.js";
import "./openclaw-state-db.generated-Bvrv5cgg.js";
import "./sessions-row-DPI8qtAE.js";
import "./worker-admission-o762xxkt.js";
import "./types-D14YIUEK.js";
import "./websocket-CiKwk27s.js";
import { z } from "zod";
import { Selectable } from "kysely";
import { LookupAddress, lookup } from "node:dns";
import { Dispatcher } from "undici";
import { Writable } from "node:stream";
import "execa";
import { ImageMetadata } from "rastermill";
declare function hasProxyEnvConfigured(env?: NodeJS.ProcessEnv): boolean;
type EnvHttpProxyAgentProxyOptions = {
  httpProxy?: string;
  httpsProxy?: string;
  noProxy?: string;
};
declare class SsrFBlockedError extends Error {
  constructor(message: string);
}
type LookupFn = (hostname: string, options: {
  all: true;
}) => Promise<LookupAddress[]>;
type SsrFPolicy = {
  allowPrivateNetwork?: boolean;
  dangerouslyAllowPrivateNetwork?: boolean;
  allowRfc2544BenchmarkRange?: boolean;
  allowIpv6UniqueLocalRange?: boolean;
  allowedHostnames?: string[];
  allowedOrigins?: string[];
  hostnameAllowlist?: string[];
  blockedHostnames?: string[];
};
declare function mergeSsrFPolicies(...policies: Array<SsrFPolicy | undefined>): SsrFPolicy | undefined;
declare function ssrfPolicyFromHttpBaseUrlAllowedHostname(baseUrl: string): SsrFPolicy | undefined;
declare function ssrfPolicyFromHttpBaseUrlAllowedOrigin(baseUrl: string): SsrFPolicy | undefined;
declare function isPrivateNetworkAllowedByPolicy(policy?: SsrFPolicy): boolean;
declare function resolveSsrFPolicyForUrl(url: URL, policy?: SsrFPolicy): SsrFPolicy | undefined;
declare function matchesHostnameAllowlist(hostname: string, allowlist: string[]): boolean;
declare function isPrivateIpAddress(address: string, policy?: SsrFPolicy): boolean;
declare function isBlockedHostnameOrIp(hostname: string, policy?: SsrFPolicy): boolean;
type PinnedHostname = {
  hostname: string;
  addresses: string[];
  lookup: typeof lookup;
};
type PinnedHostnameOverride = {
  hostname: string;
  addresses: string[];
};
type PinnedDispatcherPolicy = {
  mode: "direct";
  connect?: Record<string, unknown>;
  pinnedHostname?: PinnedHostnameOverride;
} | {
  mode: "env-proxy";
  connect?: Record<string, unknown>;
  proxyTls?: Record<string, unknown>;
  pinnedHostname?: PinnedHostnameOverride;
} | {
  mode: "explicit-proxy";
  proxyUrl: string;
  allowPrivateProxy?: boolean;
  proxyTls?: Record<string, unknown>;
  pinnedHostname?: PinnedHostnameOverride;
};
declare function resolvePinnedHostnameWithPolicy(hostname: string, params?: {
  lookupFn?: LookupFn;
  policy?: SsrFPolicy;
  signal?: AbortSignal;
}): Promise<PinnedHostname>;
declare function resolvePinnedHostname(hostname: string, lookupFn?: LookupFn): Promise<PinnedHostname>;
declare function createPinnedDispatcher(pinned: PinnedHostname, policy?: PinnedDispatcherPolicy, ssrfPolicy?: SsrFPolicy, timeoutMs?: number, streamTimeoutMs?: number, envProxyOptions?: EnvHttpProxyAgentProxyOptions): Dispatcher;
declare function closeDispatcher(dispatcher?: Dispatcher | null): Promise<void>;
type OutboundMediaReadFile = (filePath: string) => Promise<Buffer>;
type OutboundMediaAccess = {
  localRoots?: readonly string[];
  readFile?: OutboundMediaReadFile;
  workspaceDir?: string;
  blockedHostnames?: readonly string[];
};
type OutboundMediaLoadParams = {
  maxBytes?: number;
  mediaAccess?: OutboundMediaAccess;
  mediaLocalRoots?: readonly string[] | "any";
  mediaReadFile?: OutboundMediaReadFile;
  proxyUrl?: string;
  fetchImpl?: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;
  requestInit?: RequestInit;
  trustExplicitProxyDns?: boolean;
  optimizeImages?: boolean;
  workspaceDir?: string;
};
type OutboundMediaLoadOptions = Omit<OutboundMediaLoadParams, "mediaAccess" | "mediaLocalRoots" | "mediaReadFile"> & {
  localRoots?: readonly string[] | "any";
  readFile?: OutboundMediaReadFile;
  hostReadCapability?: boolean;
  ssrfPolicy?: SsrFPolicy;
};
declare function buildOutboundMediaLoadOptions(params?: OutboundMediaLoadParams): OutboundMediaLoadOptions;
type ProcessExecutionIntent = "agent-tool" | "gateway-internal";
type RuntimeContextFragment = {
  kind: "runtime-instruction" | "conversation-data" | "heartbeat-outcome";
  text: string;
};
type CurrentInboundPromptContext = {
  text: string;
  fragments?: RuntimeContextFragment[];
  participationAssessed?: {
    text: string;
    fragments: RuntimeContextFragment[];
  };
  resumableText?: string;
  promptJoiner?: "\n\n" | "\n" | " ";
  injectedGoalContexts?: string[];
};
type SteeringInboundContext = CurrentInboundPromptContext & {
  consumeForSubmission?: () => CurrentInboundPromptContext;
};
declare function isOpenClawRuntimeContextCustomMessage(message: unknown): boolean;
type FileIdentity = {
  dev: bigint;
  ino: bigint;
};
type CommandStdinFileSource = FileIdentity & {
  path: string;
};
type CommandStdinFile = {
  fd: number;
  source: CommandStdinFileSource;
};
type CommandInputOptions = {
  input?: string | Uint8Array;
  stdinFileDescriptor?: number;
  stdinFile?: CommandStdinFile;
};
type CommandOutputCaptureMode = "head" | "tail" | "discard";
type CommandOutputStream = "stdout" | "stderr";
type CommandOutputCaptureOption = CommandOutputCaptureMode | {
  stdout?: CommandOutputCaptureMode;
  stderr?: CommandOutputCaptureMode;
};
type CommandOutputLimitOption = boolean | {
  stdout?: boolean;
  stderr?: boolean;
  combined?: boolean;
};
type CommandOutputErrorOption = boolean | {
  stdout?: boolean;
  stderr?: boolean;
};
type PreserveOutputLine = (line: string, stream: CommandOutputStream) => boolean;
type SpawnResult = {
  pid?: number;
  stdout: string;
  stderr: string;
  stdoutTruncatedBytes?: number;
  stderrTruncatedBytes?: number;
  preservedStdoutLines?: string[];
  preservedStderrLines?: string[];
  code: number | null;
  signal: NodeJS.Signals | null;
  killed: boolean;
  killIssuedByAbort?: boolean;
  cleanup?: "normal" | "cooperative" | "forced" | "uncertain";
  termination: "exit" | "timeout" | "no-output-timeout" | "signal";
  noOutputTimedOut?: boolean;
  outputLimitExceeded?: boolean;
  outputErrorStream?: "stdout" | "stderr";
};
type WorkerComputerLaunchDescriptor = z.infer<typeof ComputerLaunchSchema>;
declare const ComputerLaunchSchema: z.ZodPipe<z.ZodCustom<Record<string, unknown>, Record<string, unknown>>, z.ZodObject<{
  nodeId: z.ZodString;
  computerUse: z.ZodCustom<{
    contractVersion: 2;
    provider: {
      id: string;
      label: string;
      generation: string;
    };
    actions: ("bring_to_front" | "browser_click" | "browser_dialog" | "browser_download" | "browser_navigate" | "browser_pointer" | "browser_prepare" | "browser_set_input_files" | "browser_type" | "double_click" | "escalate_scope" | "get_accessibility_tree" | "get_browser_state" | "get_cursor_position" | "get_recording_state" | "get_window_state" | "hold_key" | "invoke_menu" | "key" | "kill_app" | "launch_app" | "left_click" | "left_click_drag" | "left_mouse_down" | "left_mouse_up" | "list_apps" | "list_windows" | "middle_click" | "mouse_move" | "replay_trajectory" | "right_click" | "run_steps" | "screenshot" | "scroll" | "set_value" | "start_recording" | "stop_recording" | "triple_click" | "type" | "wait" | "zoom")[];
    targets: ("browser" | "element" | "screen" | "window")[];
    deliveryModes: ("background" | "foreground")[];
    observations: ("accessibility" | "browser" | "image")[];
    features: {
      recording: boolean;
      agentCursor: boolean;
      multiDisplay: boolean;
    };
  }, {
    contractVersion: 2;
    provider: {
      id: string;
      label: string;
      generation: string;
    };
    actions: ("bring_to_front" | "browser_click" | "browser_dialog" | "browser_download" | "browser_navigate" | "browser_pointer" | "browser_prepare" | "browser_set_input_files" | "browser_type" | "double_click" | "escalate_scope" | "get_accessibility_tree" | "get_browser_state" | "get_cursor_position" | "get_recording_state" | "get_window_state" | "hold_key" | "invoke_menu" | "key" | "kill_app" | "launch_app" | "left_click" | "left_click_drag" | "left_mouse_down" | "left_mouse_up" | "list_apps" | "list_windows" | "middle_click" | "mouse_move" | "replay_trajectory" | "right_click" | "run_steps" | "screenshot" | "scroll" | "set_value" | "start_recording" | "stop_recording" | "triple_click" | "type" | "wait" | "zoom")[];
    targets: ("browser" | "element" | "screen" | "window")[];
    deliveryModes: ("background" | "foreground")[];
    observations: ("accessibility" | "browser" | "image")[];
    features: {
      recording: boolean;
      agentCursor: boolean;
      multiDisplay: boolean;
    };
  }>;
}, z.core.$strip>>;
type HostBoundTree = "release-on-success" | "require-extinction";
type CommandOptions = CommandInputOptions & {
  hostBoundTree?: HostBoundTree;
  executionIntent?: ProcessExecutionIntent;
  executionScopeKey?: string;
  timeoutMs?: number;
  cwd?: string;
  beforeInput?: (pid: number, argv?: readonly string[]) => void;
  prepareInput?: (pid: number, argv?: readonly string[]) => Promise<void>;
  stdinSocket?: string;
  joinBrokerCleanup?: true;
  baseEnv?: NodeJS.ProcessEnv;
  env?: NodeJS.ProcessEnv;
  preparedEnv?: NodeJS.ProcessEnv;
  windowsVerbatimArguments?: boolean;
  noOutputTimeoutMs?: number;
  signal?: AbortSignal;
  maxOutputBytes?: number | {
    stdout?: number;
    stderr?: number;
  };
  maxCombinedOutputBytes?: number;
  outputCapture?: CommandOutputCaptureOption;
  onOutputChunk?: (chunk: Buffer, stream: CommandOutputStream) => boolean | void;
  writeStdoutChunk?: (chunk: Buffer) => Promise<void>;
  tolerateOutputError?: {
    stdout?: boolean;
    stderr?: boolean;
  };
  terminateOnOutputError?: CommandOutputErrorOption;
  terminateOnOutputLimit?: CommandOutputLimitOption;
  maxPreservedOutputLines?: number;
  preserveOutputLine?: PreserveOutputLine;
  killProcessTree?: boolean;
  requireProcessTreeExtinction?: boolean;
  killSignal?: NodeJS.Signals | number;
  killGraceMs?: number;
};
declare function runCommandWithTimeout(argv: string[], optionsOrTimeout: number | CommandOptions): Promise<SpawnResult>;
type RunExecOptions = CommandInputOptions & {
  joinBrokerCleanup?: true;
  timeoutMs?: number;
  maxBuffer?: number;
  logOutput?: boolean;
  cwd?: string;
  baseEnv?: NodeJS.ProcessEnv;
  env?: NodeJS.ProcessEnv;
  signal?: AbortSignal;
  onOutputChunk?: (chunk: Buffer, stream: CommandOutputStream) => void;
};
declare function runExec(command: string, args: string[], opts?: number | RunExecOptions): Promise<{
  stdout: string;
  stderr: string;
}>;
type LocalMediaAccessErrorCode = "path-not-allowed" | "invalid-root" | "invalid-file-url" | "network-path-not-allowed" | "unsafe-bypass" | "unsupported-media-type" | "not-found" | "invalid-path" | "not-file";
declare class LocalMediaAccessError extends Error {
  code: LocalMediaAccessErrorCode;
  constructor(code: LocalMediaAccessErrorCode, message: string, options?: ErrorOptions);
}
type MediaExecOptions = Pick<RunExecOptions, "stdinFile" | "stdinFileDescriptor"> & {
  timeoutMs?: number;
  maxBufferBytes?: number;
  input?: Buffer | string;
};
declare function resolveFfmpegBin(): string;
declare function runFfprobe(args: string[], options?: MediaExecOptions): Promise<string>;
declare function runFfmpeg(args: string[], options?: MediaExecOptions): Promise<string>;
declare function parseFfprobeCodecAndSampleRate(stdout: string): {
  codec: string | null;
  sampleRateHz: number | null;
};
type ResizeToJpegParams = {
  buffer: Buffer;
  maxSide: number;
  quality: number;
  withoutEnlargement?: boolean;
  maxInputPixels?: number;
};
declare const IMAGE_REDUCE_QUALITY_STEPS: readonly [85, 75, 65, 55, 45, 35];
declare function isImageProcessorUnavailableError(err: unknown): boolean;
declare function buildImageResizeSideGrid(maxSide: number, sideStart: number): number[];
declare function getImageMetadata(buffer: Buffer): Promise<ImageMetadata | null>;
declare function resizeToJpeg(params: ResizeToJpegParams): Promise<Buffer>;
declare function optimizeImageToPng(buffer: Buffer, maxBytes: number, options?: {
  sides?: readonly number[];
}): Promise<{
  buffer: Buffer;
  optimizedSize: number;
  resizeSide: number;
  compressionLevel: number;
}>;
type WebMediaResult = {
  buffer: Buffer;
  contentType?: string;
  kind: MediaKind | undefined;
  fileName?: string;
  trustedGeneratedHtmlSource?: boolean;
};
type WebMediaOptions = {
  maxBytes?: number;
  optimizeImages?: boolean;
  imageCompression?: ImageCompressionPolicy;
  ssrfPolicy?: SsrFPolicy;
  proxyUrl?: string;
  fetchImpl?: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;
  requestInit?: RequestInit;
  readIdleTimeoutMs?: number;
  bodyTimeoutMs?: number;
  trustExplicitProxyDns?: boolean;
  workspaceDir?: string;
  localRoots?: readonly string[] | "any";
  inboundRoots?: readonly string[];
  sourceRoot?: string;
  sandboxValidated?: boolean;
  readFile?: OutboundMediaReadFile;
  hostReadCapability?: boolean;
  htmlPublication?: "explicit";
};
type ImageQualityPreference = "auto" | "efficient" | "balanced" | "high";
type ImageCompressionModelPolicy = {
  maxBytes?: number;
  maxPixels?: number;
  maxSidePx?: number;
  preferredSidePx?: number;
};
type ImageCompressionPolicy = {
  quality?: ImageQualityPreference;
  models?: ImageCompressionModelPolicy[];
  imageCount?: number;
};
declare function loadWebMedia(mediaUrl: string, maxBytesOrOptions?: number | WebMediaOptions, options?: {
  ssrfPolicy?: SsrFPolicy;
  localRoots?: readonly string[] | "any";
}): Promise<WebMediaResult>;
declare function loadWebMediaRaw(mediaUrl: string, maxBytesOrOptions?: number | WebMediaOptions, options?: {
  ssrfPolicy?: SsrFPolicy;
  localRoots?: readonly string[] | "any";
}): Promise<WebMediaResult>;
declare function optimizeImageToJpeg(buffer: Buffer, maxBytes: number, opts?: {
  contentType?: string;
  fileName?: string;
  imageCompression?: ImageCompressionPolicy;
}): Promise<{
  buffer: Buffer;
  optimizedSize: number;
  resizeSide: number;
  quality: number;
}>;
export { LookupFn as A, mergeSsrFPolicies as B, RuntimeContextFragment as C, OutboundMediaAccess as D, ProcessExecutionIntent as E, createPinnedDispatcher as F, ssrfPolicyFromHttpBaseUrlAllowedOrigin as G, resolvePinnedHostnameWithPolicy as H, isBlockedHostnameOrIp as I, hasProxyEnvConfigured as K, isPrivateIpAddress as L, SsrFBlockedError as M, SsrFPolicy as N, OutboundMediaReadFile as O, closeDispatcher as P, isPrivateNetworkAllowedByPolicy as R, CurrentInboundPromptContext as S, isOpenClawRuntimeContextCustomMessage as T, resolveSsrFPolicyForUrl as U, resolvePinnedHostname as V, ssrfPolicyFromHttpBaseUrlAllowedHostname as W, runExec as _, IMAGE_REDUCE_QUALITY_STEPS as a, WorkerComputerLaunchDescriptor as b, isImageProcessorUnavailableError as c, parseFfprobeCodecAndSampleRate as d, resolveFfmpegBin as f, LocalMediaAccessErrorCode as g, LocalMediaAccessError as h, optimizeImageToJpeg as i, PinnedDispatcherPolicy as j, buildOutboundMediaLoadOptions as k, optimizeImageToPng as l, runFfprobe as m, loadWebMedia as n, buildImageResizeSideGrid as o, runFfmpeg as p, loadWebMediaRaw as r, getImageMetadata as s, WebMediaResult as t, resizeToJpeg as u, CommandOptions as v, SteeringInboundContext as w, SpawnResult as x, runCommandWithTimeout as y, matchesHostnameAllowlist as z };