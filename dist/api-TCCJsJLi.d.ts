import { r as ModelProviderConfig } from "./types.models-Ddzi36YQ.js";
import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
import { c as Context, m as ModelRequestHeaders, r as AssistantMessage, x as SimpleStreamOptions } from "./types-D14YIUEK.js";
import { Ex as ProviderModel, Tx as ProviderContext, ht as OpenClawPluginApi, ub as ProviderPlugin, wx as ProviderCallStreamOptions } from "./config-contracts-BcohV1Cu.js";
import { n as ProviderRequestTransportOverrides } from "./provider-request-config.types-DvRbrDyG.js";
import { k as StreamFn } from "./common-DiLZsf-b.js";
import { j as PinnedDispatcherPolicy } from "./web-media-Cje1wGde.js";
import "./provider-model-types-Bo3qVVDV.js";
import "./provider-model-shared-Bzre47oW.js";
import { a as GoogleThinkingLevel } from "./provider-stream-shared-BWBNAwYw.js";
import { t as resolveProviderHttpRequestConfig } from "./provider-http-GYItd1U3.js";
import "./provider-onboard-CXXIDGWl.js";
import "@openclaw/ai";
import "@openclaw/ai/internal/shared";
import { GoogleVideoSlots } from "@openclaw/ai/transports";
import { isGoogleGemini3FlashModel, isGoogleGemini3ProModel, isGoogleGemini3ThinkingLevelModel } from "@openclaw/ai/internal/google-model-family";
import "@openclaw/ai/internal/anthropic";
import "@openclaw/ai/internal/google";
declare function normalizeGooglePreviewModelId(id: string): string;
declare function normalizeAntigravityPreviewModelId(id: string): string;
declare function parseGeminiAuth(apiKey: string): {
  headers: Record<string, string>;
};
type GoogleResearchAuthContext = {
  api: OpenClawPluginApi;
  agentId: string;
  signal: AbortSignal;
  assertCurrent: () => void;
};
type GoogleResearchHandle = {
  interactionId: string;
  profileId: string;
};
type GoogleResearchInput = {
  action: "describe";
} | {
  action: "start";
  question: string;
  output?: string;
  asOf?: string;
  profileId: string;
} | {
  action: "poll" | "cancel";
  handle: GoogleResearchHandle;
};
type GoogleResearchContext = GoogleResearchAuthContext & {
  prepareAccount: (identity: string) => Promise<void>;
  recordReceipt: (handle: GoogleResearchHandle) => Promise<void>;
};
type GoogleResearchCitation = {
  url: string;
  title?: string;
  startByte?: number;
  endByte?: number;
};
type GoogleResearchSnapshot = {
  state: "running" | "completed" | "partial" | "failed" | "cancelled" | "blocked" | "indeterminate";
  handle: GoogleResearchHandle;
  report?: string;
  citations: GoogleResearchCitation[];
  usageTokens?: number;
  reason?: string;
  retryAfterMs?: number;
};
declare const googleResearchDescriptor: {
  version: number;
  kind: string;
  provider: string;
  agent: string;
  authModes: string[];
  citationEvidence: string;
  storageRequired: boolean;
  hardBudgets: {
    model: boolean;
    search: boolean;
    tokens: boolean;
  };
  idempotentStart: boolean;
};
declare class GoogleResearchError extends Error {
  readonly state: "blocked" | "failed" | "indeterminate";
  readonly handle?: GoogleResearchHandle | undefined;
  readonly retryAfterMs?: number | undefined;
  readonly httpStatus?: number | undefined;
  constructor(message: string, state: "blocked" | "failed" | "indeterminate", handle?: GoogleResearchHandle | undefined, retryAfterMs?: number | undefined, httpStatus?: number | undefined);
}
declare function executeGoogleResearch(input: GoogleResearchInput, context: GoogleResearchContext): Promise<typeof googleResearchDescriptor | GoogleResearchSnapshot>;
type GoogleContinuationOptions = {
  googleContinuation?: AssistantMessage["providerReplay"];
  authProfileId?: string;
  sessionId?: string;
};
type CanonicalGoogleTransportApi = "google-generative-ai" | "google-vertex";
type GoogleTransportApi = CanonicalGoogleTransportApi | "openclaw-google-generative-ai-transport";
type GoogleTransportModel = ProviderModel<GoogleTransportApi> & {
  headers?: ModelRequestHeaders;
  provider: string;
};
type GoogleTransportOptions = SimpleStreamOptions & ProviderCallStreamOptions & {
  cachedContent?: string;
  topP?: number;
  seed?: number;
  toolChoice?: "auto" | "none" | "any" | "required" | {
    type: "function";
    function: {
      name: string;
    };
  };
  thinking?: {
    enabled: boolean;
    budgetTokens?: number;
    level?: GoogleThinkingLevel;
  };
} & GoogleContinuationOptions;
type GoogleGenerateContentRequest = {
  continuationToken?: string;
  cachedContent?: string;
  contents: Array<Record<string, unknown>>;
  generationConfig?: Record<string, unknown>;
  systemInstruction?: Record<string, unknown>;
  tools?: Array<Record<string, unknown>>;
  toolConfig?: Record<string, unknown>;
};
declare const GOOGLE_GEMINI_DEFAULT_MODEL = "google/gemini-4-carbon";
declare function applyGoogleGeminiModelDefault(cfg: OpenClawConfig): {
  next: OpenClawConfig;
  changed: boolean;
};
declare function buildGoogleGenerativeAiParams(model: GoogleTransportModel, context: Context | ProviderContext, options?: GoogleTransportOptions, videoSlots?: GoogleVideoSlots, historicalAudio?: WeakSet<object>): GoogleGenerateContentRequest;
declare function createGoogleGenerativeAiTransportStreamFn(): StreamFn;
declare const DEFAULT_GOOGLE_API_BASE_URL = "https://generativelanguage.googleapis.com/v1beta";
declare function isGoogleVertexHostname(hostname: string): boolean;
declare function isGoogleVertexBaseUrl(baseUrl?: string | null): boolean;
declare function normalizeGoogleApiBaseUrl(baseUrl?: string): string;
declare function isGoogleGenerativeAiApi(api?: string | null): boolean;
declare function normalizeGoogleGenerativeAiBaseUrl(baseUrl?: string): string | undefined;
type GoogleApiCarrier = {
  api?: string | null;
};
type GoogleProviderConfigLike = GoogleApiCarrier & {
  baseUrl?: string | null;
  models?: ReadonlyArray<GoogleApiCarrier | null | undefined> | null;
};
declare function resolveGoogleGenerativeAiTransport<TApi extends string | null | undefined>(params: {
  provider?: string;
  api: TApi;
  baseUrl?: string;
}): {
  api: TApi | "google-generative-ai" | "google-vertex";
  baseUrl?: string;
};
declare function resolveGoogleGenerativeAiApiOrigin(baseUrl?: string): string;
declare function shouldNormalizeGoogleGenerativeAiProviderConfig(providerKey: string, provider: GoogleProviderConfigLike): boolean;
declare function shouldNormalizeGoogleProviderConfig(providerKey: string, provider: GoogleProviderConfigLike): boolean;
declare function normalizeGoogleProviderConfig(providerKey: string, provider: ModelProviderConfig): ModelProviderConfig;
declare function buildGoogleGeminiCliProvider(): ProviderPlugin;
declare function buildGoogleProvider(): ProviderPlugin;
declare function resolveGoogleGenerativeAiHttpRequestConfig(params: {
  apiKey: string;
  baseUrl?: string;
  headers?: Parameters<typeof resolveProviderHttpRequestConfig>[0]["headers"];
  request?: ProviderRequestTransportOverrides & {
    allowPrivateNetwork?: boolean;
  };
  capability: "image" | "audio" | "video" | "other";
  transport: "http" | "media-understanding";
}): {
  resolveProviderHeaderNames?: (headers: Headers) => string[];
  baseUrl: string;
  allowPrivateNetwork: boolean;
  headers: Headers;
  dispatcherPolicy?: PinnedDispatcherPolicy;
};
export { normalizeGooglePreviewModelId as A, GoogleResearchContext as C, executeGoogleResearch as D, GoogleResearchSnapshot as E, parseGeminiAuth as O, isGoogleGemini3ThinkingLevelModel as S, GoogleResearchHandle as T, GOOGLE_GEMINI_DEFAULT_MODEL as _, resolveGoogleGenerativeAiApiOrigin as a, isGoogleGemini3FlashModel as b, shouldNormalizeGoogleProviderConfig as c, isGoogleVertexBaseUrl as d, isGoogleVertexHostname as f, createGoogleGenerativeAiTransportStreamFn as g, buildGoogleGenerativeAiParams as h, normalizeGoogleProviderConfig as i, normalizeAntigravityPreviewModelId as k, DEFAULT_GOOGLE_API_BASE_URL as l, normalizeGoogleGenerativeAiBaseUrl as m, buildGoogleProvider as n, resolveGoogleGenerativeAiTransport as o, normalizeGoogleApiBaseUrl as p, buildGoogleGeminiCliProvider as r, shouldNormalizeGoogleGenerativeAiProviderConfig as s, resolveGoogleGenerativeAiHttpRequestConfig as t, isGoogleGenerativeAiApi as u, applyGoogleGeminiModelDefault as v, GoogleResearchError as w, isGoogleGemini3ProModel as x, GoogleContinuationOptions as y };