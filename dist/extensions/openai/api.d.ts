import "../../provider-onboard-CXXIDGWl.js";
import "../../media-understanding-Odm-4WRz.js";
import { Cx as OAuthCredentials, Dc as createProviderHttpError, MO as RealtimeVoiceGatewayControl, NO as RealtimeVoiceProviderCapabilities, OO as RealtimeVoiceBridge, Oc as readProviderJsonResponse, Pc as resolveProviderRequestHeaders, TO as RealtimeVoiceBrowserSessionCreateRequest, Tc as redactSensitiveText, Wm as formatErrorMessage, Yu as fetchWithSsrFGuard, aD as resolveAgentDir, cf as PluginLogger, eO as RealtimeTranscriptionProviderPlugin, jO as RealtimeVoiceBrowserSession, kc as readProviderTextResponse, nD as createRealtimeTranscriptionWebSocketSession, nO as SpeechProviderPlugin, tO as RealtimeVoiceProviderPlugin, tl as ProviderAuthContext, ub as ProviderPlugin } from "../../config-contracts-BcohV1Cu.js";
import "../../provider-auth-56RfyuSX.js";
import "../../provider-model-shared-Bzre47oW.js";
import { u as AuthProfileCredential } from "../../provider-request-config.types-DvRbrDyG.js";
import "../../directive-number-zYxuVoB8.js";
import "../../index-gmRP04kK.js";
import { c as MediaUnderstandingProvider } from "../../image-runtime-PQq2MVNk.js";
import "../../origin-check-CmrQAyho.js";
import { r as OpenClawConfig } from "../../types.openclaw-aZt8pS9q.js";
import { i as RealtimeVoiceAgentConsultTranscriptEntry } from "../../realtime-session-harness-D1QkUR_p.js";
import "../../diagnostic-events-BdI2TEta.js";
import "../../error-runtime-dyiVA_Ur.js";
import "../../provider-http-GYItd1U3.js";
import { b as createDebugProxyWebSocketAgent, l as captureWsEventAsync, x as resolveDebugProxySettings } from "../../proxy-capture-Bmyhx8Hf.js";
import "../../security-runtime-DUsB8PZw.js";
import "../../ssrf-runtime-dvERPHVE.js";
import "../../ws-BmGt_ZbZ.js";
import { IncomingMessage, ServerResponse } from "node:http";
import WebSocket$1 from "ws";
export declare const OPENAI_DEFAULT_MODEL = "openai/gpt-6-astra";
export declare const OPENAI_CODEX_DEFAULT_MODEL = "openai/gpt-6-astra";
export declare const OPENAI_DEFAULT_IMAGE_MODEL = "gpt-image-2";
export declare const OPENAI_DEFAULT_TTS_MODEL = "gpt-4o-mini-tts";
export declare const OPENAI_DEFAULT_TTS_VOICE = "alloy";
export declare const OPENAI_DEFAULT_AUDIO_TRANSCRIPTION_MODEL = "gpt-transcribe";
export declare const OPENAI_DEFAULT_EMBEDDING_MODEL = "text-embedding-3-small";
export declare function applyOpenAIProviderConfig(cfg: OpenClawConfig): OpenClawConfig;
export declare function applyOpenAIConfig(cfg: OpenClawConfig): OpenClawConfig;
export declare const openaiMediaUnderstandingProvider: MediaUnderstandingProvider;
export declare function loginOpenAICodexOAuth(params: {
  prompter: ProviderAuthContext["prompter"];
  runtime: ProviderAuthContext["runtime"];
  oauth: ProviderAuthContext["oauth"];
  isRemote: boolean;
  openUrl: (url: string) => Promise<void>;
  signal?: AbortSignal;
  assertCurrent?: () => void;
  onManualCodeInput?: () => Promise<string>;
  localBrowserMessage?: string;
}): Promise<OAuthCredentials | null>;
declare function refreshOpenAICodexToken$1(refreshToken: string): Promise<OAuthCredentials>;
export declare function refreshOpenAICodexToken(...args: Parameters<typeof refreshOpenAICodexToken$1>): Promise<Awaited<ReturnType<typeof refreshOpenAICodexToken$1>>>;
export declare function buildOpenAIProvider(): ProviderPlugin;
export declare function buildOpenAISpeechProvider(): SpeechProviderPlugin;
export declare function buildOpenAIRealtimeTranscriptionProvider(): RealtimeTranscriptionProviderPlugin;
declare const openAIRealtimeHost: {
  resolveAgentDir: typeof resolveAgentDir;
  isProviderAuthProfileConfigured: (params: {
    provider: string;
    cfg?: OpenClawConfig;
    agentDir?: string;
    profileTypes?: readonly AuthProfileCredential["type"][];
    capability?: string;
    allowKeychainPrompt?: boolean;
    includeExternalCliAuth?: boolean;
  }) => boolean;
  isProviderAuthProfileConfiguredAsync: (params: {
    provider: string;
    cfg?: OpenClawConfig;
    agentDir?: string;
    profileTypes?: readonly AuthProfileCredential["type"][];
    capability?: string;
    allowKeychainPrompt?: boolean;
    includeExternalCliAuth?: boolean;
  }) => Promise<boolean>;
  resolveProviderAuthProfileApiKey: (params: {
    provider: string;
    cfg?: OpenClawConfig;
    agentDir?: string;
    profileTypes?: readonly AuthProfileCredential["type"][];
    capability?: string;
    allowKeychainPrompt?: boolean;
    includeExternalCliAuth?: boolean;
  }) => Promise<string | undefined>;
  resolveProviderRequestHeaders: typeof resolveProviderRequestHeaders;
  createRealtimeTranscriptionWebSocketSession: typeof createRealtimeTranscriptionWebSocketSession;
  captureWsEventAsync: typeof captureWsEventAsync;
  createDebugProxyWebSocketAgent: typeof createDebugProxyWebSocketAgent;
  resolveDebugProxySettings: typeof resolveDebugProxySettings;
  fetchWithSsrFGuard: typeof fetchWithSsrFGuard;
  createProviderHttpError: typeof createProviderHttpError;
  readProviderJsonResponse: typeof readProviderJsonResponse;
  readProviderTextResponse: typeof readProviderTextResponse;
  formatErrorMessage: typeof formatErrorMessage;
  warn: (value: string) => string;
  redactSensitiveText: typeof redactSensitiveText;
};
type OpenAIRealtimeHost = typeof openAIRealtimeHost;
type OpenAIQuicksilverAuth = {
  type: "api-key";
  token: string;
} | {
  type: "oauth";
  token: string;
  accountId: string;
};
type OpenAIQuicksilverSessionRequest = {
  initialItems?: RealtimeVoiceAgentConsultTranscriptEntry[];
  ownerConnId?: string;
} & ((RealtimeVoiceBrowserSessionCreateRequest & {
  gaSession?: Record<string, unknown> & {
    model: string;
  };
  gaSideband?: never;
}) | (Omit<RealtimeVoiceBrowserSessionCreateRequest, "clientControl" | "gatewayControl"> & {
  clientControl: {
    owner: "gateway";
  };
  gatewayControl: RealtimeVoiceGatewayControl;
  gaSession: Record<string, unknown> & {
    model: string;
  };
  gaSideband: {
    createBridge: (params: {
      apiKey: string;
      callId: string;
      onTerminal: () => void;
    }) => RealtimeVoiceBridge;
  };
}));
type OpenAIQuicksilverBrowserSessionBroker = {
  capabilities: Partial<RealtimeVoiceProviderCapabilities> & {
    handlesAgentConsult: true;
  };
  createBrowserSession: (request: OpenAIQuicksilverSessionRequest, auth: OpenAIQuicksilverAuth) => Promise<RealtimeVoiceBrowserSession>;
  cancelBrowserSession: (session: RealtimeVoiceBrowserSession) => Promise<void> | void;
};
declare function buildOpenAIRealtimeVoiceProvider$1(context: OpenAIRealtimeHost, options?: {
  quicksilverBrowserSessionBroker?: OpenAIQuicksilverBrowserSessionBroker;
  logger?: Pick<PluginLogger, "debug" | "warn">;
}): RealtimeVoiceProviderPlugin;
export declare function buildOpenAIRealtimeVoiceProvider(options?: Parameters<typeof buildOpenAIRealtimeVoiceProvider$1>[1]): RealtimeVoiceProviderPlugin;
export {};