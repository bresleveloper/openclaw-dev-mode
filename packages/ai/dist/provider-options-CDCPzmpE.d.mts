import { ut as StreamOptions } from "./types-DBx6YwEE.mjs";
import { c as ProviderContext, d as ProviderModel, p as ProviderStreamOptions } from "./provider-types-CctjoUDE.mjs";
import { n as OpenAIReasoningEffort } from "./openai-reasoning-effort-B1F5On3z.mjs";
import "./types-BduJ-sZq.mjs";
import Anthropic from "@anthropic-ai/sdk";
import OpenAI from "openai";
import { ResponseCreateParamsStreaming } from "openai/resources/responses/responses.js";
type OpenAIToolDescriptor = {
  readonly name?: unknown;
  readonly description?: unknown;
  readonly parameters: unknown;
};
type OpenAIProjectedTool = {
  readonly toolIndex: number;
  readonly name: string;
  readonly description?: string;
  readonly parameters: Record<string, unknown>;
};
type OpenAIToolProjectionDiagnostic = {
  readonly toolIndex: number;
  readonly toolName?: string;
  readonly violations: readonly string[];
};
type OpenAIToolProjection = {
  readonly inputToolCount: number;
  readonly tools: readonly OpenAIProjectedTool[];
  readonly diagnostics: readonly OpenAIToolProjectionDiagnostic[];
};
type OpenAIResponsesToolChoice = ResponseCreateParamsStreaming["tool_choice"];
type OpenAICompletionsSdkToolChoice = OpenAI.Chat.Completions.ChatCompletionCreateParamsStreaming["tool_choice"];
type OpenAICompletionsToolChoice = Exclude<OpenAICompletionsSdkToolChoice, {
  type: "custom";
}>;
declare function projectOpenAITools(tools: readonly OpenAIToolDescriptor[]): OpenAIToolProjection;
declare function reconcileOpenAIResponsesToolChoice(choice: OpenAIResponsesToolChoice, projection: OpenAIToolProjection): OpenAIResponsesToolChoice | undefined;
declare function reconcileOpenAICompletionsToolChoice(choice: OpenAICompletionsSdkToolChoice, projection: OpenAIToolProjection): OpenAICompletionsSdkToolChoice | undefined;
type CodeModeToolSurfaceObservation = {
  beforeToolIdentities: readonly string[];
  afterToolIdentities: readonly string[];
};
type RequestModelIdentity = Pick<ProviderModel, "provider" | "id" | "api"> & {
  baseUrl?: string;
};
declare const measuredRequestPressure: {
  set(model: RequestModelIdentity, context: ProviderContext, tokens: number | undefined): void;
  get(model: RequestModelIdentity, context: ProviderContext): number | undefined;
};
declare const providerToolResultKey: unique symbol;
type ProviderToolResultObserver = (result: {
  toolName: string;
  resultContentSource: "network";
}) => void;
type ProviderToolResultCarrier = object & {
  [providerToolResultKey]?: ProviderToolResultObserver;
};
declare const providerToolResultObserver: {
  get(owner: ProviderToolResultCarrier | undefined): ProviderToolResultObserver | undefined;
  set<T extends ProviderToolResultCarrier>(owner: T, observer: ProviderToolResultObserver | undefined): T;
  copy(source: ProviderToolResultCarrier | undefined, target: ProviderToolResultCarrier): void;
};
type CodeModeToolSurfaceObserver = (observation: CodeModeToolSurfaceObservation) => void;
declare function markStrictReasoningTagText(options: object): void;
declare function isStrictReasoningTagText(options: object | undefined): boolean;
declare const codeModeToolSurfaceObserver: {
  set(options: object, observer: CodeModeToolSurfaceObserver, collector?: CodeModeToolSurfaceObserver): void;
  get(options: object | undefined): CodeModeToolSurfaceObserver | undefined;
  getCollector(options: object | undefined): CodeModeToolSurfaceObserver | undefined;
};
declare const reasoningTagTextPolicy: {
  markStrict: typeof markStrictReasoningTagText;
  isStrict: typeof isStrictReasoningTagText;
  copy(source: object | undefined, target: object): void;
};
declare const preparedRequestSuffix: {
  mark(context: object, toolCallIds: ReadonlySet<string>): void;
  has(context: object): boolean;
  hasToolCall(context: object, id: string): boolean;
  toolCallId(context: object, id: string, normalized: string): string;
};
type AnthropicEffort = "low" | "medium" | "high" | "xhigh" | "max";
type AnthropicThinkingDisplay = "summarized" | "omitted";
type AnthropicContextManagementOptions = {
  cacheTtlPruning?: {
    tools?: {
      allow?: string[];
      deny?: string[];
    };
  };
};
interface AnthropicOptions extends StreamOptions, AnthropicContextManagementOptions {
  onClaudeCodeVersionRequired?: (version: string) => void;
  onFastModeUnsupported?: (modelId: string) => void;
  thinkingEnabled?: boolean;
  thinkingBudgetTokens?: number;
  effort?: AnthropicEffort;
  thinkingDisplay?: AnthropicThinkingDisplay;
  interleavedThinking?: boolean;
  toolChoice?: "auto" | "any" | "none" | {
    type: "tool";
    name: string;
  };
  /**
   * Builds the SDK client for providers that need another Anthropic SDK class or auth
   * (for example Vertex or Bedrock Mantle). Core passes its guarded model fetch, so
   * requests keep proxy, SSRF and redirect policy plus model-fetch tracing.
   */
  createClient?: (options: AnthropicClientFactoryOptions) => Anthropic | Promise<Anthropic>;
  /**
   * @deprecated Use `createClient`. A prebuilt client bypasses the guarded model fetch
   * (proxy, SSRF and redirect policy). Kept only so already-published provider plugins
   * keep working; removed once @openclaw/anthropic-vertex-provider and
   * @openclaw/amazon-bedrock-mantle-provider ship with `createClient`.
   */
  client?: Anthropic;
}
type AnthropicClientFactoryOptions = {
  baseURL: string;
  fetch: typeof globalThis.fetch | undefined;
  maxRetries: 0;
};
type BaseOpenAIStreamOptions = ProviderStreamOptions & {
  topP?: number;
  authProfileId?: string;
  firstEventTimeoutMs?: number;
  onFirstEventTimeout?: (reason: Error) => void;
  openclawCodeModeToolSurface?: boolean;
  openclawCodeModeAllowedHostedToolTypes?: Set<string>;
  frequencyPenalty?: number;
  presencePenalty?: number;
  seed?: number;
};
type OpenAICompletionsOptions = BaseOpenAIStreamOptions & {
  streaming?: boolean;
  toolChoice?: OpenAICompletionsToolChoice;
  reasoning?: OpenAIReasoningEffort | "off";
  reasoningEffort?: OpenAIReasoningEffort | "off";
};
export { reconcileOpenAIResponsesToolChoice as _, BaseOpenAIStreamOptions as a, codeModeToolSurfaceObserver as c, providerToolResultObserver as d, reasoningTagTextPolicy as f, reconcileOpenAICompletionsToolChoice as g, projectOpenAITools as h, AnthropicThinkingDisplay as i, measuredRequestPressure as l, OpenAIToolProjection as m, AnthropicEffort as n, CodeModeToolSurfaceObservation as o, OpenAICompletionsToolChoice as p, AnthropicOptions as r, OpenAICompletionsOptions as s, AnthropicContextManagementOptions as t, preparedRequestSuffix as u };