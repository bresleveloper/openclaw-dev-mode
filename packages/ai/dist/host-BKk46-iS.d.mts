import { F as ModelRequestHeaders, M as Model, ct as StreamFn, f as Context, n as Api } from "./types-DBx6YwEE.mjs";
import "./index-CQ973RhE.mjs";
import { n as ApiRegistry } from "./api-registry-BTRkjvST.mjs";
interface AiProviderRequestCapabilities {
  endpointClass: string;
  knownProviderFamily: string;
  supportsNativeStreamingUsageCompat: boolean;
  supportsOpenAICompletionsStreamingUsageCompat: boolean;
  usesExplicitProxyLikeEndpoint: boolean;
  allowsAnthropicServiceTier: boolean;
}
interface AiProviderRequestPolicyInput {
  provider?: string;
  api?: string;
  baseUrl?: string;
  capability?: "llm" | "audio" | "image" | "video" | "other";
  transport?: "stream" | "websocket" | "http" | "media-understanding";
  modelId?: string | null;
  compat?: unknown;
  model?: object;
}
interface AiProviderStreamHookContext {
  config?: unknown;
  agentId?: string;
  agentDir?: string;
  workspaceDir?: string;
  auth?: {
    mode: string;
    authFlow?: string;
  };
  provider: string;
  modelId: string;
  model: Model;
  sourceApi?: Api;
}
interface AiTransportPluginHost {
  resolveProviderStream(this: void, params: {
    provider: string;
    config?: unknown;
    workspaceDir?: string;
    env?: NodeJS.ProcessEnv;
    allowRuntimePluginLoad?: boolean;
    context: AiProviderStreamHookContext;
  }): StreamFn | undefined;
  resolveTransportTurnState(this: void, params: {
    provider: string;
    modelId?: string | null;
    config?: unknown;
    workspaceDir?: string;
    env?: NodeJS.ProcessEnv;
    allowRuntimePluginLoad?: boolean;
    context: {
      provider: string;
      modelId: string;
      model?: Model;
      sessionId?: string;
      turnId: string;
      attempt: number;
      transport: "stream" | "websocket";
    };
  }): {
    headers?: Record<string, string>;
    metadata?: Record<string, string>;
    websocket?: {
      headers?: Record<string, string>;
      degradeCooldownMs?: number;
    };
  } | undefined;
  wrapSimpleCompletionStream(this: void, params: {
    provider: string;
    config?: unknown;
    context: AiProviderStreamHookContext & {
      streamFn: StreamFn;
    };
  }): StreamFn | undefined;
  createAnthropicVertexStream(this: void, model: Pick<Model, "baseUrl">, env?: NodeJS.ProcessEnv): StreamFn;
}
type AiTransformTransportMessages = (messages: Context["messages"], model: Model, normalizeToolCallId?: (id: string, targetModel: Model, source: {
  provider: string;
  api: Api;
  model: string;
}) => string, options?: {
  normalizeSameModelToolCallIds?: boolean;
  preserveCrossModelToolCallThoughtSignature?: boolean;
  preserveUnframedToolResults?: boolean;
  toolArgumentReplay?: "normalized" | "raw";
}) => Context["messages"];
type AiInlineTextBlock = {
  type: "text";
  text: string;
};
type AiInlineImageBlock = {
  type: "image";
  data: string;
  mimeType: string;
};
type AiInlineContentBlock = AiInlineTextBlock | AiInlineImageBlock;
type AnthropicInlineContentNormalizer = (content: readonly AiInlineContentBlock[]) => Promise<AiInlineContentBlock[]>;
type ModelFetchOptions = {
  sanitizeSse?: boolean;
  onSseComment?: () => void;
  formatJsonSseData?: (data: string) => string;
};
interface AiTransportHost {
  runInDetachedAsyncContext<T>(run: () => T): T;
  observePendingProviderWork?: (pending: Promise<unknown>) => void;
  buildModelFetch(model: Model, timeoutMs?: number, options?: ModelFetchOptions): typeof fetch | undefined;
  resolveSecretSentinel(value: string): string;
  unwrapModelTransportSentinels?<T extends Model>(model: T, boundary: string): T;
  redactToolPayloadText(text: string): string;
  normalizeAnthropicInlineContentBlocks?: AnthropicInlineContentNormalizer;
  plugin: AiTransportPluginHost;
  buildCopilotDynamicHeaders(messages: Context["messages"]): Record<string, string>;
  resolveProviderRequestCapabilities(input: AiProviderRequestPolicyInput): AiProviderRequestCapabilities;
  resolveProviderRequestHeaders(input: {
    provider?: string;
    api?: string;
    baseUrl?: string;
    providerHeaders?: ModelRequestHeaders;
    callerHeaders?: ModelRequestHeaders;
    precedence?: "caller-wins" | "defaults-win";
    model?: object;
  }): ModelRequestHeaders | undefined;
  isLocalGenerationModel?(model: Model, responseModel?: string): boolean;
  resolveModelRequestTimeoutMs(model: Model): number | undefined;
  requiresManagedTransport(model: Model, scope?: "fetch"): boolean;
  inheritManagedTransport(source: Model, target: Model): Model;
  immutableData?: {
    isPlainData?(this: void, value: unknown): boolean;
    isDeeplyFrozenPlainData(value: unknown): boolean;
    freezeJsonSnapshot<T>(value: T): T;
  };
  transformTransportMessages: AiTransformTransportMessages;
  registerCustomApi(registry: ApiRegistry, api: Api, streamFn: StreamFn): boolean;
  isLogEnabled?(subsystem: string, level: "debug" | "info" | "warn"): boolean;
  logDebug(subsystem: string, build: () => {
    message: string;
    data?: Record<string, unknown>;
  } | null): void;
  logInfo(subsystem: string, message: string, data?: Record<string, unknown>): void;
  logWarn(subsystem: string, message: string, data?: Record<string, unknown>): void;
}
type ActiveAiTransportHost = Omit<AiTransportHost, "normalizeAnthropicInlineContentBlocks"> & {
  normalizeAnthropicInlineContentBlocks: AnthropicInlineContentNormalizer;
};
declare function supportsScopedAiTransportHosts(): boolean;
declare function createAiTransportHost(host?: Partial<AiTransportHost>): ActiveAiTransportHost;
declare function runWithAiTransportHost<T>(host: ActiveAiTransportHost, run: () => T): T;
declare function getDefaultAiTransportHost(): ActiveAiTransportHost;
declare function configureAiTransportHost(host: Partial<AiTransportHost>): void;
declare function getAiTransportHost(): ActiveAiTransportHost;
declare function resolveAiTransportHeaderSentinels(headers: ModelRequestHeaders | undefined): ModelRequestHeaders | undefined;
export { supportsScopedAiTransportHosts as _, AiProviderRequestPolicyInput as a, AiTransportHost as c, configureAiTransportHost as d, createAiTransportHost as f, runWithAiTransportHost as g, resolveAiTransportHeaderSentinels as h, AiProviderRequestCapabilities as i, AiTransportPluginHost as l, getDefaultAiTransportHost as m, AiInlineImageBlock as n, AiProviderStreamHookContext as o, getAiTransportHost as p, AiInlineTextBlock as r, AiTransformTransportMessages as s, AiInlineContentBlock as t, ModelFetchOptions as u };