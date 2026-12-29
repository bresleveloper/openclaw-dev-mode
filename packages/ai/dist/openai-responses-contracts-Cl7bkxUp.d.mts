import "./index-CQ973RhE.mjs";
import "./session-resources-DAiEX_Df.mjs";
import { a as BaseOpenAIStreamOptions } from "./provider-options-CDCPzmpE.mjs";
import { F as ModelRequestHeaders, I as ModelThinkingLevel, M as Model, f as Context, i as AssistantHistoryMessage, j as Message, n as Api } from "./types-DBx6YwEE.mjs";
import { n as OpenAIReasoningEffort, t as OpenAIApiReasoningEffort } from "./openai-reasoning-effort-B1F5On3z.mjs";
import "./types-BduJ-sZq.mjs";
import { FunctionTool, Response, ResponseCreateParamsStreaming, ResponseInput, ResponseOutputItem, ResponseReasoningItem } from "openai/resources/responses/responses.js";
declare function readResponsesInputReplayState(message: AssistantHistoryMessage): Record<string, unknown> | undefined;
type DialogueIdentity = {
  readonly user: boolean;
  readonly key: string;
  readonly shape: string;
  readonly completed?: string;
};
type CompactedDeadlineEvidence = {
  readonly timingIds: ReadonlySet<string>;
  readonly dialogue: readonly DialogueIdentity[];
};
declare function restoreCompactedResponsesDeadline(context: Context, model: Model, sessionId: string, readHistory: (responseId: string) => readonly AssistantHistoryMessage[] | undefined, discardsTiming?: (timingIds: ReadonlySet<string>) => boolean): Context;
declare function responsesInputOptions(model: Model, options: OpenAIResponsesOptions | undefined, payloadPolicy?: {
  allowsServiceTier: boolean;
  defaultManagedReasoningEffort: "none" | undefined;
  explicitContinuationOptIn: boolean;
  explicitStore: boolean | undefined;
  shouldStripDisabledReasoningPayload: boolean;
  shouldStripInputStatus: boolean;
  shouldStripPromptCache: boolean;
  shouldStripStore: boolean;
  usesInstructionsField: boolean;
}): {
  providerInput: ("audio" | "image" | "text" | "video")[] | undefined;
  includeSystemPrompt: boolean;
  replayResponsesItemIds: boolean;
  authProfileId: string | undefined;
  mutableInput: boolean;
  sessionId: string | undefined;
};
type TakeCompactedInput = (model: Model, context: Context, options: ReturnType<typeof responsesInputOptions>, onItemRecovery?: () => void) => ResponseInput | undefined;
type ResponsesConfigurationUpdate = {
  type: "configuration_update";
  reasoning: {
    effort: string;
  };
};
type ResponsesContinuationRequest = Record<string, unknown> & Pick<OpenAIResponsesRequestParams, "service_tier" | "max_output_tokens"> & {
  input?: Array<ResponseInput[number] | ResponsesConfigurationUpdate>;
  previous_response_id?: string;
};
type ContinuationResponse = {
  id: string;
  output: ResponseOutputItem[];
  store?: boolean | null;
};
type HttpContinuationIdentity = {
  apiKey: string;
  baseUrl: string;
  headers: ModelRequestHeaders;
};
declare class PersistentResponsesTurn {
  #private;
  readonly reasoning: {
    effort?: never;
    experimental: {
      persistent: {
        deadline: "24h";
      };
    };
  };
  restoreCompactedContext(model: Model, context: Context, sessionId: string, readHistory: Parameters<typeof restoreCompactedResponsesDeadline>[3], options: OpenAIResponsesOptions): {
    context: Context;
    missingDeadline: CompactedDeadlineEvidence | undefined;
    takeCompactedInput: TakeCompactedInput | undefined;
  };
  wireRequest(request: OpenAIResponsesRequestParams, missingDeadline?: CompactedDeadlineEvidence): OpenAIResponsesRequestParams;
  recordCompaction(messages: readonly Message[]): void;
  prepare(params: HttpContinuationIdentity & {
    request: ResponsesContinuationRequest;
    resumingTool: boolean;
    messages: readonly Message[];
    missingDeadline?: CompactedDeadlineEvidence;
  }): {
    request: {
      previous_response_id?: string;
      input: unknown[];
      max_output_tokens?: number;
      service_tier?: import("openai/resources/responses/responses.js").ResponseCreateParamsStreaming["service_tier"];
    } | ResponsesContinuationRequest | undefined;
    commit: (response: ContinuationResponse) => boolean;
  };
}
type OpenAIRequestReasoningEffort = ModelThinkingLevel | "none";
declare const OPENAI_RESPONSES_REASONING_REPLAY_META_KEY = "__openclaw_replay";
declare const OPENAI_RESPONSES_APIS: ReadonlySet<Api>;
type OpenAIResponsesReasoningReplayMetadata = {
  v: 1;
  source: "openai-responses";
  provider: string;
  api: Api;
  model: string;
  baseUrlHash?: string;
  sessionHash?: string;
  authProfileHash?: string;
};
type ReplayableResponseReasoningItem = Omit<ResponseReasoningItem, "id"> & {
  id?: string;
  [OPENAI_RESPONSES_REASONING_REPLAY_META_KEY]?: OpenAIResponsesReasoningReplayMetadata;
};
type OpenAIResponsesOptions = BaseOpenAIStreamOptions & {
  persistentReasoning?: PersistentResponsesTurn;
  missingCompactedDeadline?: CompactedDeadlineEvidence;
  takeCompactedInput?: TakeCompactedInput;
  reasoning?: OpenAIRequestReasoningEffort;
  reasoningEffort?: OpenAIReasoningEffort;
  reasoningSummary?: "auto" | "detailed" | "concise" | null;
  replayResponsesItemIds?: boolean;
  serviceTier?: ResponseCreateParamsStreaming["service_tier"];
  toolChoice?: ResponseCreateParamsStreaming["tool_choice"];
};
type ResponsesPromptObservation = {
  egress: "responses-sdk" | "responses-websocket" | "native-codex-websocket" | "native-codex-sse";
  payloadVariant: "initial" | "reasoning-stripped" | "items-reanchored" | "continuation-rejected";
  promptSource: "instructions" | "input.developer" | "input.system" | "missing";
  expectedChars: number;
  observedChars: number;
  matchesAssembledPrompt: boolean;
};
type ResponsesPromptObserver = (observation: ResponsesPromptObservation) => void;
declare const responsesPromptObserver: {
  set(options: object, observer: ResponsesPromptObserver): void;
  get(options: object): ResponsesPromptObserver | undefined;
  copy(source: object | undefined, target: object): void;
};
type ResponsesServiceTierObservation = {
  requestedTier: string;
  responseTier: string;
  rejected?: false;
  responseId?: string;
  responseModel?: string;
  inputTokens?: number;
  cachedTokens?: number;
} | {
  requestedTier: string;
  rejected: true;
};
type ResponsesServiceTierObserver = (observation: ResponsesServiceTierObservation) => void;
declare const responsesServiceTierObserver: {
  set(options: object, observer: ResponsesServiceTierObserver): void;
  get(options: object): ResponsesServiceTierObserver | undefined;
  copy(source: object | undefined, target: object): void;
  reject(options: object | undefined, requestedTier: string): void;
  observe(options: object | undefined, requestedTier: unknown, responseTier: unknown, response?: Pick<Response, "id" | "model" | "usage">): void;
};
type OpenAIResponsesRequestParams = {
  model: string;
  input: ResponseInput;
  stream: true;
  instructions?: string;
  prompt_cache_key?: string;
  prompt_cache_retention?: "24h";
  prompt_cache_options?: {
    ttl?: "30m" | "12h";
    prewarm?: boolean;
  };
  metadata?: Record<string, string>;
  previous_response_id?: string;
  store?: boolean;
  max_output_tokens?: number;
  temperature?: number;
  top_p?: number;
  text?: ResponseCreateParamsStreaming["text"];
  service_tier?: ResponseCreateParamsStreaming["service_tier"];
  tools?: Array<FunctionTool & {
    async?: boolean;
  }>;
  multi_agent?: {
    enabled?: boolean;
  };
  tool_choice?: ResponseCreateParamsStreaming["tool_choice"];
  reasoning?: {
    effort: OpenAIApiReasoningEffort;
  } | {
    effort: OpenAIApiReasoningEffort;
    summary: NonNullable<OpenAIResponsesOptions["reasoningSummary"]>;
  };
  include?: string[];
};
export { responsesPromptObserver as a, PersistentResponsesTurn as c, ResponsesServiceTierObservation as i, readResponsesInputReplayState as l, ReplayableResponseReasoningItem as n, responsesServiceTierObserver as o, ResponsesPromptObservation as r, OpenAIRequestReasoningEffort as s, OPENAI_RESPONSES_APIS as t, restoreCompactedResponsesDeadline as u };