import { t as Result } from "./result-BOlslXyE.js";
import { f as Model, u as MaybePromise } from "./types-D14YIUEK.js";
import { $ as StructuredExtractionInput, G as ImagesDescriptionInput, K as ImagesDescriptionResult, U as AudioTranscriptionResult, W as ImageDescriptionResult, X as MediaUnderstandingProviderMetadata, et as StructuredExtractionResult, nt as VideoDescriptionResult, q as MediaUnderstandingCapability, r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
import { o as ProviderResolveSyntheticAuthContext, p as AuthProfileStore, t as ModelProviderRequestTransportOverrides } from "./provider-request-config.types-DvRbrDyG.js";
import "./index-Cxuh4m5p.js";
type MediaUnderstandingProviderRequestAuth = {
  kind: "api-key";
  apiKey: string;
  source?: string;
} | {
  kind: "none";
  source: string;
};
type AudioTranscriptionRequest = MediaUnderstandingProviderRequest & {
  language?: string;
  query?: Record<string, string | number | boolean | string[]>;
};
type MediaUnderstandingProviderRequest = ImagesDescriptionInput & {
  apiKey: string;
  auth?: MediaUnderstandingProviderRequestAuth;
  baseUrl?: string;
  headers?: Record<string, string>;
  request?: ModelProviderRequestTransportOverrides;
  model?: string;
  prompt?: string;
  timeoutMs: number;
  signal?: AbortSignal;
  fetchFn?: typeof fetch;
};
type VideoDescriptionRequest = MediaUnderstandingProviderRequest;
type MediaUnderstandingProviderAuthResult = {
  kind: "none";
  source: string;
} | {
  kind: "api-key";
  apiKey: string;
  source: string;
  mode?: "api-key";
};
type MediaUnderstandingProviderSyntheticAuthResult = {
  apiKey: string;
  source: string;
  mode: "api-key";
};
type AudioTranscriptionConfigContext = Pick<AudioTranscriptionRequest, "baseUrl" | "headers" | "request" | "model"> & {
  cfg: OpenClawConfig;
  agentDir?: string;
  workspaceDir?: string;
  profile?: string;
  preferredProfile?: string;
};
type AudioTranscriptionContext = Omit<AudioTranscriptionRequest, "apiKey" | "auth"> & AudioTranscriptionConfigContext;
type ImageDescriptionRequest = ImagesDescriptionInput & Omit<ImagesDescriptionRequest, "images">;
type ImagesDescriptionRequest = {
  requestEndpoint?: {
    baseUrl: string;
    headers?: Record<string, string>;
  };
  images: ImagesDescriptionInput[];
  model: string;
  provider: string;
  prompt?: string;
  maxTokens?: number;
  timeoutMs: number;
  signal?: AbortSignal;
  profile?: string;
  preferredProfile?: string;
  authStore?: AuthProfileStore;
  agentId?: string;
  agentDir: string;
  workspaceDir?: string;
  preparedModelRuntime?: Readonly<{
    agentDir: string;
    workspaceDir?: string;
    config: OpenClawConfig;
    createStores: () => unknown;
  }>;
  cfg: OpenClawConfig;
};
type StructuredExtractionRequest = Omit<ImagesDescriptionRequest, "images" | "prompt" | "maxTokens" | "agentId" | "workspaceDir" | "preparedModelRuntime"> & {
  input: StructuredExtractionInput[];
  instructions: string;
  schemaName?: string;
  jsonSchema?: unknown;
  jsonMode?: boolean;
};
type MediaUnderstandingProviderAuthContext = ProviderResolveSyntheticAuthContext;
type MediaUnderstandingProvider = MediaUnderstandingProviderMetadata & {
  id: string;
  autoSelect?: boolean | Partial<Record<MediaUnderstandingCapability, boolean>>;
  inheritConfiguredImageCapability?: boolean;
  sharedEntryCapabilities?: MediaUnderstandingCapability[];
  resolveAuth?: (ctx: MediaUnderstandingProviderAuthContext) => MediaUnderstandingProviderAuthResult | null | undefined;
  /** @deprecated Use resolveAuth. */
  resolveSyntheticAuth?: (ctx: MediaUnderstandingProviderAuthContext) => MediaUnderstandingProviderSyntheticAuthResult | null | undefined;
  transcribeAudio?: (req: AudioTranscriptionRequest) => Promise<AudioTranscriptionResult>;
  isAudioConfigured?: (context: AudioTranscriptionConfigContext) => boolean | Promise<boolean>;
  transcribeAudioWithContext?: (req: AudioTranscriptionContext) => Promise<Result<AudioTranscriptionResult, unknown>>;
  describeVideo?: (req: VideoDescriptionRequest) => Promise<VideoDescriptionResult>;
  describeImage?: (req: ImageDescriptionRequest) => Promise<ImageDescriptionResult>;
  describeImages?: (req: ImagesDescriptionRequest) => Promise<ImagesDescriptionResult>;
  extractStructured?: (req: StructuredExtractionRequest) => Promise<StructuredExtractionResult>;
};
declare const describeImageWithModel: (params: ImageDescriptionRequest) => Promise<{
  text: string;
  model?: string;
}>;
declare const describeImagesWithModel: (params: ImagesDescriptionRequest) => Promise<{
  text: string;
  model?: string;
}>;
declare const describeImageWithModelPayloadTransform: (params: ImageDescriptionRequest, onPayload: ((payload: unknown, model: Model) => MaybePromise<unknown>) | undefined) => Promise<{
  text: string;
  model?: string;
}>;
declare const describeImagesWithModelPayloadTransform: (params: ImagesDescriptionRequest, onPayload: ((payload: unknown, model: Model) => MaybePromise<unknown>) | undefined) => Promise<{
  text: string;
  model?: string;
}>;
export { AudioTranscriptionConfigContext as a, MediaUnderstandingProvider as c, AudioTranscriptionRequest as d, MediaUnderstandingProviderAuthResult as f, VideoDescriptionRequest as h, describeImagesWithModelPayloadTransform as i, MediaUnderstandingProviderAuthContext as l, MediaUnderstandingProviderSyntheticAuthResult as m, describeImageWithModelPayloadTransform as n, ImageDescriptionRequest as o, MediaUnderstandingProviderRequestAuth as p, describeImagesWithModel as r, ImagesDescriptionRequest as s, describeImageWithModel as t, StructuredExtractionRequest as u };