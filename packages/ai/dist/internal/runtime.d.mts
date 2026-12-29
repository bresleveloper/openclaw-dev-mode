import { I as ModelThinkingLevel, M as Model, Y as ProviderStreamOptions, c as AssistantMessageEventStreamContract, f as Context, n as Api, o as AssistantMessage, ot as SimpleStreamOptions, ut as StreamOptions, xt as Usage } from "../types-DBx6YwEE.mjs";
import { i as getEventStreamCompletion } from "../event-stream-Ee1PFR3V.mjs";
import "../index-CQ973RhE.mjs";
import { a as RegisteredApiProvider, t as ApiProvider } from "../api-registry-BTRkjvST.mjs";
import { n as getEnvApiKey, t as findEnvKeys } from "../env-api-keys-DBw4imeG.mjs";
import "../types-BduJ-sZq.mjs";
import { a as SessionResourceOwner, c as getSessionResourceOwnerId, i as SessionResourceCleanup, l as registerSessionResourceCleanup, n as PROVIDER_STATE_SOURCE, o as claimConversationProviderState, r as ProviderStateScope, s as cleanupSessionResources, t as PROVIDER_STATE_SCOPE } from "../session-resources-DAiEX_Df.mjs";
import { n as isContextOverflow, t as sanitizeSurrogates } from "../sanitize-unicode-BkGuMgX_.mjs";
import { S as parseTerminalToolCallArguments } from "../transport-stream-shared-C8lkZAwC.mjs";
export declare const defaultApiRegistry: {
  registerApiProvider: <TApi extends Api, TOptions extends StreamOptions>(provider: ApiProvider<TApi, TOptions>, sourceId?: string) => void;
  getApiProvider: (api: Api) => RegisteredApiProvider | undefined;
  getApiProviders: () => RegisteredApiProvider[];
  unregisterApiProviders: (sourceId: string) => void;
  clearApiProviders: () => void;
};
export declare const defaultLlmRuntime: {
  registry: {
    registerApiProvider: <TApi extends Api, TOptions extends StreamOptions>(provider: ApiProvider<TApi, TOptions>, sourceId?: string) => void;
    getApiProvider: (api: Api) => RegisteredApiProvider | undefined;
    getApiProviders: () => RegisteredApiProvider[];
    unregisterApiProviders: (sourceId: string) => void;
    clearApiProviders: () => void;
  };
  stream: <TApi extends Api>(model: Model<TApi>, context: Context, options?: ProviderStreamOptions) => AssistantMessageEventStreamContract;
  complete: <TApi extends Api>(model: Model<TApi>, context: Context, options?: ProviderStreamOptions) => Promise<AssistantMessage>;
  streamSimple: <TApi extends Api>(model: Model<TApi>, context: Context, options?: SimpleStreamOptions) => AssistantMessageEventStreamContract;
  completeSimple: <TApi extends Api>(model: Model<TApi>, context: Context, options?: SimpleStreamOptions) => Promise<AssistantMessage>;
  cleanupSessionResources: (sessionId?: string) => void;
};
declare const { getApiProvider, getApiProviders }: {
  registerApiProvider: <TApi extends Api, TOptions extends StreamOptions>(provider: ApiProvider<TApi, TOptions>, sourceId?: string) => void;
  getApiProvider: (api: Api) => RegisteredApiProvider | undefined;
  getApiProviders: () => RegisteredApiProvider[];
  unregisterApiProviders: (sourceId: string) => void;
  clearApiProviders: () => void;
};
declare const { stream, complete, streamSimple, completeSimple }: {
  registry: {
    registerApiProvider: <TApi extends Api, TOptions extends StreamOptions>(provider: ApiProvider<TApi, TOptions>, sourceId?: string) => void;
    getApiProvider: (api: Api) => RegisteredApiProvider | undefined;
    getApiProviders: () => RegisteredApiProvider[];
    unregisterApiProviders: (sourceId: string) => void;
    clearApiProviders: () => void;
  };
  stream: <TApi extends Api>(model: Model<TApi>, context: Context, options?: ProviderStreamOptions) => AssistantMessageEventStreamContract;
  complete: <TApi extends Api>(model: Model<TApi>, context: Context, options?: ProviderStreamOptions) => Promise<AssistantMessage>;
  streamSimple: <TApi extends Api>(model: Model<TApi>, context: Context, options?: SimpleStreamOptions) => AssistantMessageEventStreamContract;
  completeSimple: <TApi extends Api>(model: Model<TApi>, context: Context, options?: SimpleStreamOptions) => Promise<AssistantMessage>;
  cleanupSessionResources: (sessionId?: string) => void;
};
export declare function calculateCost<TApi extends Api>(model: Model<TApi>, usage: Usage): Usage["cost"];
export declare function applyProviderReportedUsageCost(usage: Usage, reportedCost: unknown): void;
export declare function getSupportedThinkingLevels<TApi extends Api>(model: Model<TApi>): ModelThinkingLevel[];
export declare function clampThinkingLevel<TApi extends Api>(model: Model<TApi>, level: ModelThinkingLevel): ModelThinkingLevel;
export declare function modelsAreEqual<TApi extends Api>(a: Model<TApi> | null | undefined, b: Model<TApi> | null | undefined): boolean;
export declare function createDeferredEventBuffer<T>(sink: {
  push(event: T): void;
}): {
  push(event: T): void;
  flush(): void;
  discard(): void;
};
export declare function shortHash(str: string): string;
export declare function headersToRecord(headers: Headers): Record<string, string>;
export declare function repairJson(json: string, options?: {
  preserveValidControlEscapes?: boolean;
}): string;
export declare function parseJsonWithRepair(json: string): unknown;
export declare function parseStreamingJson(partialJson: string | undefined, options?: {
  preserveValidControlEscapes?: boolean;
}): Record<string, unknown>;
export type ToolArgumentPreviewSchedule = (accumulatedChars: number) => boolean;
export declare function createToolArgumentPreviewSchedule(): ToolArgumentPreviewSchedule;
type ActivityListener = (progress: boolean, progressTimeoutMs?: number) => void;
export declare function notifyLlmRequestActivity(signal: AbortSignal | undefined, progress?: boolean, progressTimeoutMs?: number): void;
export declare function onLlmRequestActivity(signal: AbortSignal, listener: ActivityListener): () => void;
declare const OPENAI_CODEX_AUTH_CLAIM = "https://api.openai.com/auth";
export type OpenAICodexJwtPayload = {
  [OPENAI_CODEX_AUTH_CLAIM]?: {
    chatgpt_account_id?: unknown;
  };
  [key: string]: unknown;
};
export declare function decodeOpenAICodexJwtPayload(token: string): OpenAICodexJwtPayload | null;
export declare function resolveOpenAICodexAccountId(token: string): string | null;
export type FirstStreamEventTimeoutContext = {
  provider?: string;
  api?: string;
  model?: string;
  timeoutMs: number;
  stage?: "responses" | "completions";
  hint?: string;
  abort?: (reason: Error) => void;
  onTimeout?: (reason: Error) => void;
};
export type FirstStreamEventInternalOptions = {
  firstEventTimeoutMs?: number;
  abortFirstEventStream?: (reason: Error) => void;
  onFirstEventTimeout?: (reason: Error) => void;
};
export type FirstStreamEventAbortController = {
  signal: AbortSignal;
  abort: (reason: Error) => void;
  dispose: () => void;
};
export declare function getFirstStreamEventTimeoutMs(options: unknown): number | undefined;
export declare function getFirstStreamEventTimeoutHandler(options: unknown): ((reason: Error) => void) | undefined;
export declare function createFirstStreamEventTimeoutError(context: FirstStreamEventTimeoutContext): Error;
export declare function createFirstStreamEventAbortController(parentSignal?: AbortSignal): FirstStreamEventAbortController;
export declare function withFirstStreamEventTimeout<T>(stream: AsyncIterable<T>, context: FirstStreamEventTimeoutContext): AsyncIterable<T>;
export type SseStreamOverflow = {
  size: number;
  maxBytes: number;
};
export type ReadSseStreamWithLimitOptions = {
  maxBytes: number;
  onOverflow?: (params: SseStreamOverflow) => Error;
};
export type SseByteGuard = {
  read(): Promise<ReadableStreamReadResult<Uint8Array>>;
  cancel(reason?: unknown): Promise<void>;
  totalBytes(): number;
  overflowed(): boolean;
  cancelled(): boolean;
};
export declare function createSseByteGuard(reader: ReadableStreamDefaultReader<Uint8Array>, opts: ReadSseStreamWithLimitOptions): SseByteGuard;
export declare function boundResponseBody(response: Response, options: ReadSseStreamWithLimitOptions): Response;
export { PROVIDER_STATE_SCOPE, PROVIDER_STATE_SOURCE, ProviderStateScope, SessionResourceCleanup, SessionResourceOwner, claimConversationProviderState, cleanupSessionResources, complete, completeSimple, findEnvKeys, getApiProvider, getApiProviders, getEnvApiKey, getEventStreamCompletion, getSessionResourceOwnerId, isContextOverflow, parseTerminalToolCallArguments, registerSessionResourceCleanup, sanitizeSurrogates, stream, streamSimple };