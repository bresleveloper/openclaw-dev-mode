import { C as StreamFn$1, D as Tool, O as ToolResultMessage, d as Message, f as Model, h as ModelThinkingLevel, i as AssistantMessageEvent, l as ImageContent, r as AssistantMessage, w as TextContent, x as SimpleStreamOptions, y as PreparedSystemPrompt } from "./types-D14YIUEK.js";
import "./index-Cxuh4m5p.js";
import { Static, TSchema } from "typebox";
type AgentToolPendingInput = {
  hasPending: (kind?: "wait") => boolean;
  subscribe: (listener: () => void) => () => void;
};
type InterruptibleToolCall = {
  toolCallId: string;
  toolName: string;
};
type ToolInterruptionStatus = {
  interruptible: InterruptibleToolCall[];
  blocked: InterruptibleToolCall[];
};
type ToolInterruptionResult = {
  status: "interrupted" | "idle" | "blocked";
  tools: InterruptibleToolCall[];
};
declare class ToolInterruptions {
  private readonly calls;
  private readonly listeners;
  subscribe(listener: () => void): () => void;
  private publish;
  register(call: {
    id: string;
    name: string;
  }, supported: boolean, runSignal?: AbortSignal): {
    run: <T>(execute: () => T) => T;
    ready: (safe: boolean, args: unknown, input?: AgentToolPendingInput) => void;
    signal: AbortSignal | undefined;
    readonly interrupted: boolean;
    dispose: () => void;
  };
  status(): ToolInterruptionStatus;
  interrupt(timing?: "after-tool"): ToolInterruptionResult;
}
/** @internal Streak for one accepted user input, kept across Agent.continue() retries. */
type ToolRepeatState = {
  key?: string;
  count: number;
  exactKey?: string;
  exactCount: number;
};
type ToolRepeatVerdict = {
  kind: "note" | "stop";
  toolCallId: string;
  toolName: string;
  count: number;
};
type StreamFn = StreamFn$1;
type ToolExecutionMode = "sequential" | "parallel";
type QueueMode = "all" | "one-at-a-time";
type AgentToolCall = Extract<AssistantMessage["content"][number], {
  type: "toolCall";
}>;
interface BeforeToolCallResult {
  block?: boolean;
  reason?: string;
}
interface DeferredToolCallContext {
  assistantMessage: AssistantMessage;
  toolCall: AgentToolCall;
  context: AgentContext;
}
interface AfterToolCallResult {
  content?: (TextContent | ImageContent)[];
  details?: unknown;
  isError?: boolean;
  terminate?: boolean;
}
interface BeforeToolCallContext extends DeferredToolCallContext {
  args: unknown;
}
interface AfterToolCallContext extends BeforeToolCallContext {
  result: AgentToolResult<unknown>;
  isError: boolean;
}
type ToolPreExecutionErrorKind = "argument-validation" | "unknown-tool";
interface AfterToolOutcomeContext extends AfterToolCallContext {
  executionStarted: boolean;
  errorKind?: ToolPreExecutionErrorKind;
}
interface ShouldStopAfterTurnContext {
  message: AssistantMessage;
  toolResults: ToolResultMessage[];
  context: AgentContext;
  newMessages: AgentMessage[];
}
type AgentLoopContinuationUpdate = Pick<AgentContext, "systemPrompt" | "tools">;
interface AgentLoopTurnUpdate {
  stop?: boolean;
  prepareContinuation?: (context: AgentContext) => AgentLoopContinuationUpdate | Promise<AgentLoopContinuationUpdate>;
  context?: AgentContext;
  model?: Model;
  thinkingLevel?: ThinkingLevel;
}
interface PrepareNextTurnContext extends ShouldStopAfterTurnContext {}
interface AgentLoopConfig extends SimpleStreamOptions {
  repetitionGuard?: "standard" | "aggressive";
  /** @internal Call-scoped cancellation owned by the active Agent. */
  toolInterruptions?: ToolInterruptions;
  model: Model;
  thinkingLevel?: ThinkingLevel;
  convertToLlm: (messages: AgentMessage[]) => Message[] | Promise<Message[]>;
  transformContext?: (messages: AgentMessage[], signal?: AbortSignal) => Promise<AgentMessage[]>;
  getApiKey?: (provider: string) => Promise<string | undefined> | string | undefined;
  shouldStopAfterTurn?: (context: ShouldStopAfterTurnContext) => boolean | Promise<boolean>;
  prepareNextTurn?: (context: PrepareNextTurnContext) => AgentLoopTurnUpdate | undefined | Promise<AgentLoopTurnUpdate | undefined>;
  getSteeringMessages?: () => Promise<AgentMessage[]>;
  getFollowUpMessages?: () => Promise<AgentMessage[]>;
  consumeQueuedMessageCancellation?: (message: AgentMessage) => boolean;
  toolExecution?: ToolExecutionMode;
  beforeToolCall?: (context: BeforeToolCallContext, signal?: AbortSignal) => Promise<BeforeToolCallResult | undefined>;
  /**
   * @internal OpenClaw-owned turn completion. Runs once after every tool call from one
   * assistant message has settled; returning true ends the turn even when not every
   * result asked to terminate. Not a plugin or session SDK hook.
   */
  completesToolTurn?: (context: {
    message: AssistantMessage;
    toolResults: ToolResultMessage[];
    terminalToolCallIds: ReadonlySet<string>;
    inputScope: object;
  }) => boolean;
  toolRepeatGuard?: boolean;
  /** @internal Preserves the repeat streak across Agent.continue() retries. */
  toolRepeatState?: ToolRepeatState;
  /** @internal Host diagnostics for each repeat note or stop. */
  onToolRepeat?: (verdict: ToolRepeatVerdict) => void;
  resolveDeferredTool?: (context: DeferredToolCallContext, signal?: AbortSignal) => Promise<AgentTool | undefined> | AgentTool | undefined;
  afterToolCall?: (context: AfterToolCallContext, signal?: AbortSignal) => Promise<AfterToolCallResult | undefined>;
  afterToolOutcome?: (context: AfterToolOutcomeContext, signal?: AbortSignal) => Promise<AfterToolCallResult | undefined>;
}
type ThinkingLevel = ModelThinkingLevel;
interface BashExecutionMessage {
  role: "bashExecution";
  command: string;
  output: string;
  exitCode: number | undefined;
  cancelled: boolean;
  truncated: boolean;
  fullOutputPath?: string;
  timestamp: number;
  excludeFromContext?: boolean;
}
interface CustomMessage<T = unknown> {
  role: "custom";
  customType: string;
  content: string | (TextContent | ImageContent)[];
  display: boolean;
  excludeFromContext?: boolean;
  details?: T;
  timestamp: number;
}
interface BranchSummaryMessage {
  role: "branchSummary";
  summary: string;
  fromId: string;
  timestamp: number;
}
interface CompactionSummaryMessage {
  role: "compactionSummary";
  summary: string;
  tokensBefore: number;
  timestamp: number | string;
  tokensAfter?: number;
  firstKeptEntryId?: string;
  details?: unknown;
}
interface CustomAgentMessages {
  bashExecution: BashExecutionMessage;
  custom: CustomMessage;
  branchSummary: BranchSummaryMessage;
  compactionSummary: CompactionSummaryMessage;
}
type AgentMessage = Message | CustomAgentMessages[keyof CustomAgentMessages];
interface AgentState {
  systemPrompt: string;
  model: Model;
  thinkingLevel: ThinkingLevel;
  set tools(tools: AgentTool[]);
  get tools(): AgentTool[];
  set messages(messages: AgentMessage[]);
  get messages(): AgentMessage[];
  readonly isStreaming: boolean;
  readonly streamingMessage?: AgentMessage;
  readonly pendingToolCalls: ReadonlySet<string>;
  readonly errorMessage?: string;
}
interface AgentToolProgress {
  text: string;
  visibility: "channel";
  privacy: "public";
  id?: string;
}
interface AgentToolResult<T> {
  content: (TextContent | ImageContent)[];
  details: T;
  progress?: AgentToolProgress;
  terminate?: boolean;
}
type AgentToolUpdateCallback<T = unknown> = (partialResult: AgentToolResult<T>) => void;
type ToolResultContentSource = "network";
interface AgentTool<TParameters extends TSchema = TSchema, TDetails = unknown> extends Tool<TParameters> {
  label: string;
  outputSchema?: TSchema;
  hideFromChannelProgress?: boolean;
  resultContentSource?: ToolResultContentSource;
  prepareArguments?: (args: unknown) => Static<TParameters>;
  execute: (toolCallId: string, params: Static<TParameters>, signal?: AbortSignal, onUpdate?: AgentToolUpdateCallback<TDetails>) => Promise<AgentToolResult<TDetails>>;
  executionMode?: ToolExecutionMode;
  interruptible?: true | ((args: unknown) => boolean);
  repeatable?: ToolRepeatable;
}
type ToolRepeatableTarget = true | {
  readonly actions: readonly string[];
};
type ToolRepeatable = ToolRepeatableTarget | {
  readonly dispatch: {
    readonly targets: Readonly<Record<string, ToolRepeatableTarget>>;
    readonly aliases: Readonly<Record<string, string>>;
  };
};
interface AgentContext {
  systemPrompt: string;
  preparedSystemPrompt?: PreparedSystemPrompt;
  messages: AgentMessage[];
  tools?: AgentTool[];
}
type AgentEvent = {
  type: "agent_start";
} | {
  type: "agent_end";
  messages: AgentMessage[];
} | {
  type: "turn_start";
} | {
  type: "turn_end";
  message: AssistantMessage;
  toolResults: ToolResultMessage[];
} | {
  type: "message_start";
  message: AgentMessage;
} | {
  type: "message_update";
  message: AssistantMessage;
  assistantMessageEvent: AssistantMessageEvent;
} | {
  type: "message_end";
  message: AgentMessage;
} | {
  type: "tool_execution_start";
  toolCallId: string;
  toolName: string;
  args: unknown;
  hideFromChannelProgress?: boolean;
} | {
  type: "tool_execution_update";
  toolCallId: string;
  toolName: string;
  args: unknown;
  partialResult: unknown;
  hideFromChannelProgress?: boolean;
} | {
  type: "tool_execution_end";
  toolCallId: string;
  assistantTurnId?: string;
  toolName: string;
  result: unknown;
  isError: boolean;
  executionStarted?: boolean;
  errorKind?: ToolPreExecutionErrorKind;
  hideFromChannelProgress?: boolean;
};
declare function textResult<TDetails>(text: string, details: TDetails): AgentToolResult<TDetails>;
declare function jsonResult<TDetails>(payload: TDetails): AgentToolResult<TDetails>;
type AgentToolWithMeta<TParameters extends TSchema, TResult> = AgentTool<TParameters, TResult> & {
  displaySummary?: string;
  catalogMode?: "direct-only" | /** @deprecated Treated as an ordinary deferred catalog tool; never changes the tool list. */ "on-demand";
  requiredClientCaps?: string[];
  canDeliverSourceReply?: boolean;
  getExecutionTimeoutMs?: (args: unknown, context?: {
    parentTimeoutMs: number;
  }) => number | undefined;
  prepareBeforeToolCallParams?: (params: unknown, ctx: {
    toolCallId?: string;
    hookContext?: unknown;
    signal?: AbortSignal;
  }) => unknown;
  finalizeBeforeToolCallParams?: (params: unknown, preparedParams: unknown) => unknown;
};
type ErasedAgentToolExecute<TDetails> = {
  execute(this: void, toolCallId: string, params: unknown, signal?: AbortSignal, onUpdate?: AgentToolUpdateCallback<TDetails>): Promise<AgentToolResult<TDetails>>;
};
type AnyAgentTool<TDetails = unknown> = Omit<AgentToolWithMeta<TSchema, TDetails>, "execute"> & ErasedAgentToolExecute<TDetails>;
type StringParamOptions = {
  required?: boolean;
  trim?: boolean;
  label?: string;
  allowEmpty?: boolean;
};
type ActionGate<T extends Record<string, boolean | undefined>> = (key: keyof T, defaultValue?: boolean) => boolean;
declare function createActionGate<T extends Record<string, boolean | undefined>>(actions: T | undefined): ActionGate<T>;
declare function readToolStringParam(params: Record<string, unknown>, key: string, options: StringParamOptions & {
  required: true;
}): string;
declare function readToolStringParam(params: Record<string, unknown>, key: string, options?: StringParamOptions): string | undefined;
declare function readStringOrNumberParam(params: Record<string, unknown>, key: string, options?: {
  required?: boolean;
  label?: string;
}): string | undefined;
declare function readNumberParam(params: Record<string, unknown>, key: string, options?: {
  required?: boolean;
  label?: string;
  integer?: boolean;
  strict?: boolean;
  positiveInteger?: boolean;
  nonNegativeInteger?: boolean;
}): number | undefined;
declare function readPositiveIntegerParam(params: Record<string, unknown>, key: string, options?: {
  message?: string;
  max?: number;
}): number | undefined;
declare function readNonNegativeIntegerParam(params: Record<string, unknown>, key: string, options?: {
  message?: string;
  max?: number;
}): number | undefined;
declare function readFiniteNumberParam(params: Record<string, unknown>, key: string, options?: {
  message?: string;
  min?: number;
  max?: number;
  minExclusive?: boolean;
  maxExclusive?: boolean;
}): number | undefined;
declare function readStringArrayParam(params: Record<string, unknown>, key: string, options: StringParamOptions & {
  required: true;
}): string[];
declare function readStringArrayParam(params: Record<string, unknown>, key: string, options?: StringParamOptions): string[] | undefined;
type ReactionParams = {
  emoji: string;
  remove: boolean;
  isEmpty: boolean;
};
declare function readReactionParams(params: Record<string, unknown>, options: {
  emojiKey?: string;
  removeKey?: string;
  removeErrorMessage: string;
}): ReactionParams;
type AvailableTag = {
  id?: string;
  name: string;
  moderated?: boolean;
  emoji_id?: string | null;
  emoji_name?: string | null;
};
declare function parseAvailableTags(raw: unknown): AvailableTag[] | undefined;
export { ThinkingLevel as A, AgentToolResult as C, PrepareNextTurnContext as D, CustomMessage as E, ToolInterruptionResult as M, ToolInterruptionStatus as N, QueueMode as O, AgentToolProgress as S, BashExecutionMessage as T, AgentLoopConfig as _, readFiniteNumberParam as a, AgentState as b, readPositiveIntegerParam as c, readStringOrNumberParam as d, readToolStringParam as f, AgentEvent as g, AfterToolCallResult as h, parseAvailableTags as i, ToolExecutionMode as j, StreamFn as k, readReactionParams as l, textResult as m, AnyAgentTool as n, readNonNegativeIntegerParam as o, jsonResult as p, createActionGate as r, readNumberParam as s, ActionGate as t, readStringArrayParam as u, AgentLoopTurnUpdate as v, AgentToolUpdateCallback as w, AgentTool as x, AgentMessage as y };