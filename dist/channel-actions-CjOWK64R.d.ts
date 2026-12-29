import "./types.openclaw-aZt8pS9q.js";
import { B as HumanMention, Ln as SessionParticipantIdentity } from "./index-gmRP04kK.js";
import { C as AgentToolResult, y as AgentMessage } from "./common-DiLZsf-b.js";
import { i as GatewayClientInfo } from "./client-info-C2HwEnn-.js";
import { t as ChatType } from "./chat-type-DBcotDjI.js";
import { t as FastMode } from "./string-coerce-DEFdSZMh.js";
import { r as MediaFactInput } from "./media-facts-B8KOBQCQ.js";
import { TOptional, TString, Type } from "typebox";
type RequesterOrigin = Readonly<{
  sessionKey: string;
  operatorProfileId?: string;
  delegatedCreatorProfileId?: string | null;
  messageProvider?: string | null;
  accountId?: string | null;
  chatType?: ChatType;
  conversationId?: string | null;
  messageThreadId?: string | number | null;
  groupId?: string | null;
  groupParentId?: string | null;
  groupChannel?: string | null;
  groupSpace?: string | null;
  senderId?: string | null;
  senderAliases?: readonly string[];
  senderName?: string | null;
  senderUsername?: string | null;
  senderE164?: string | null;
}>;
declare class ToolInputError extends Error {
  readonly status: number;
  constructor(message: string);
}
declare class ToolAuthorizationError extends ToolInputError {
  readonly status = 403;
  constructor(message: string);
}
declare const INPUT_PROVENANCE_KIND_VALUES: readonly ["external_user", "inter_session", "internal_system"];
type InputProvenanceKind = (typeof INPUT_PROVENANCE_KIND_VALUES)[number];
type InputProvenance = {
  kind: InputProvenanceKind;
  originSessionId?: string;
  sourceSessionKey?: string;
  sourceChannel?: string;
  sourceTool?: string;
  internalPluginId?: string;
  sourceRole?: "subagent";
  sourceRelation?: "parent";
  sourcePromptPrefix?: string;
  sourceSummary?: string;
  jobId?: string;
  runId?: string;
  completedToolCall?: {
    id: string;
    result: string;
  };
};
type PollInput = {
  question: string;
  options: string[];
  maxSelections?: number;
  durationSeconds?: number;
  durationHours?: number;
};
type NormalizedPollInput = {
  question: string;
  options: string[];
  maxSelections: number;
  durationSeconds?: number;
  durationHours?: number;
};
type NormalizePollOptions = {
  maxOptions?: number;
};
declare function resolvePollMaxSelections(optionCount: number, allowMultiselect: boolean | undefined): number;
declare function normalizePollInput(input: PollInput, options?: NormalizePollOptions): NormalizedPollInput;
declare function normalizePollDurationHours(value: number | undefined, options: {
  defaultHours: number;
  maxHours: number;
}): number;
type ChatAppContextAttachment = {
  title: string;
  uri?: string;
  icon?: string;
  description?: string;
};
type MessageClientSource = Pick<GatewayClientInfo, "id" | "mode" | "displayName">;
type TranscriptSenderIdentity = Extract<SessionParticipantIdentity, {
  type: "profile" | "remote" | "observation";
}>;
declare const CHAT_WORK_CONTEXT_LIMITS: {
  readonly page: 64;
  readonly title: 96;
  readonly sessionKey: 192;
  readonly sessionId: 64;
  readonly agentId: 64;
  readonly workspace: 224;
  readonly file: 224;
  readonly selection: 640;
};
type ChatWorkContext = {
  page: string;
  detail?: Readonly<Record<string, string>>;
} & Partial<Record<Exclude<keyof typeof CHAT_WORK_CONTEXT_LIMITS, "page">, string>>;
type AttachedChatWorkContext = {
  snapshot: ChatWorkContext;
  text: string;
};
type SubagentCompletion = {
  runId: string;
  sessionKey: string;
  label?: string;
  outcome?: SubagentCompletionOutcome;
};
declare const SUBAGENT_COMPLETION_OUTCOMES: readonly ["failed", "interrupted", "killed", "timeout"];
type SubagentCompletionOutcome = (typeof SUBAGENT_COMPLETION_OUTCOMES)[number];
type PersistedUserTurnMediaInput = Pick<MediaFactInput, "audioCaption" | "nativeAudio" | "audioUpload" | "contentType" | "durationMs" | "fileName" | "origin" | "height" | "hydrationSuppressed" | "messageId" | "path" | "sizeBytes" | "transcribed" | "url" | "width"> & {
  kind?: string | null;
  workspaceDir?: string | null;
};
type PersistedUserTurnMessage = Extract<AgentMessage, {
  role: "user";
}> & {
  display?: false;
  excludeFromContext?: true;
  idempotencyKey?: string;
  provenance?: InputProvenance;
  __openclaw?: Record<string, unknown> & {
    humanMentions?: readonly HumanMention[];
    humanAddressed?: true;
    widgetPrompt?: true;
    chatSendDelivery?: {
      deliver?: boolean;
      originatingChannel?: string;
      originatingTo?: string;
      originatingAccountId?: string;
      originatingThreadId?: string;
    };
    chatSendRuntime?: {
      recordingRevision?: string;
      thinking?: string;
      fastMode?: FastMode;
      fastAutoOnSeconds?: number;
      timeoutMs?: number;
    };
    requesterOrigin?: RequesterOrigin;
  };
};
type UserTurnInput = Pick<PersistedUserTurnMessage, "display" | "excludeFromContext"> & {
  subagentCompletions?: readonly SubagentCompletion[];
  text?: string | null;
  appContext?: ChatAppContextAttachment[];
  workContext?: AttachedChatWorkContext;
  mentions?: readonly HumanMention[];
  humanAddressed?: true;
  suggestedBy?: {
    id: string;
    name?: string;
  };
  media?: readonly PersistedUserTurnMediaInput[] | null;
  mediaImageLayout?: {
    slots: readonly {
      kind: "inline" | "offloaded";
      factIndex?: number;
    }[];
    suppressedFactIndexes?: readonly number[];
  } | null;
  timestamp?: number;
  idempotencyKey?: string;
  replyToId?: string;
  replyToPreview?: {
    text: string;
    senderLabel?: string | null;
  } | null;
  senderIsOwner?: boolean;
  requesterOrigin?: RequesterOrigin;
  provenance?: InputProvenance;
  sender?: {
    id?: string | null;
    name?: string | null;
    username?: string | null;
    identity?: TranscriptSenderIdentity;
    forwarded?: boolean;
  } | null;
  transport?: {
    clients?: readonly MessageClientSource[];
    senderTimeZone?: string | null;
    channel?: string;
    conversationRef?: string;
    messageId?: string;
    messageIds?: readonly string[];
    replyToId?: string;
    threadId?: string;
  };
};
type StringEnumOptions<T extends readonly string[]> = {
  description?: string;
  title?: string;
  default?: T[number];
  deprecated?: boolean;
};
declare function stringEnum<T extends readonly string[]>(values: T, options?: StringEnumOptions<T>): Type.TEnum<T[number][]> | Type.TUnsafe<T[number]>;
declare function optionalStringEnum<T extends readonly string[]>(values: T, options?: StringEnumOptions<T>): Type.TOptional<Type.TEnum<T[number][]> | Type.TUnsafe<T[number]>>;
declare function channelTargetSchema(options?: {
  description?: string;
}): TString;
declare function channelTargetsSchema(options?: {
  description?: string;
}): Type.TArray<TString>;
type IntegerSchemaOptions = {
  description?: string;
  maximum?: number;
};
type NumberSchemaOptions = {
  description?: string;
  deprecated?: boolean;
  minimum?: number;
  maximum?: number;
  exclusiveMinimum?: number;
  exclusiveMaximum?: number;
};
declare function optionalFiniteNumberSchema(options?: NumberSchemaOptions): TOptional<Type.TNumber>;
declare function optionalPositiveIntegerSchema(options?: IntegerSchemaOptions): TOptional<Type.TInteger>;
declare function optionalNonNegativeIntegerSchema(options?: IntegerSchemaOptions): TOptional<Type.TInteger>;
declare function buildTemporalContextText(params: {
  configuredTimezone?: string;
  sessionStatusAvailable: boolean;
  userMessage?: PersistedUserTurnMessage;
}): string;
declare function withNormalizedTimestamp<T extends Record<string, unknown>>(value: T, rawTimestamp: unknown): T & {
  timestampMs?: number;
  timestampUtc?: string;
};
type ImageSanitizationLimits = {
  maxDimensionPx?: number;
  maxBytes?: number;
};
declare function imageResultFromFile(params: {
  label: string;
  path: string;
  extraText?: string;
  details?: Record<string, unknown>;
  imageSanitization?: ImageSanitizationLimits;
}): Promise<AgentToolResult<unknown>>;
type OptionalDefaultGate<TKey extends string> = (key: TKey, defaultValue?: boolean) => boolean;
type TokenSourcedAccount = {
  tokenSource?: string | null;
};
declare function listTokenSourcedAccounts<TAccount extends TokenSourcedAccount>(accounts: readonly TAccount[]): TAccount[];
declare function createUnionActionGate<TAccount, TKey extends string>(accounts: readonly TAccount[], createGate: (account: TAccount) => OptionalDefaultGate<TKey>): OptionalDefaultGate<TKey>;
declare function resolveReactionMessageId(params: {
  args: Record<string, unknown>;
  toolContext?: {
    currentMessageId?: string | number;
  };
}): string | number | undefined;
declare function assertMediaNotDataUrl(media: string): void;
export { resolvePollMaxSelections as C, RequesterOrigin as D, ToolInputError as E, normalizePollInput as S, ToolAuthorizationError as T, UserTurnInput as _, imageResultFromFile as a, PollInput as b, withNormalizedTimestamp as c, optionalFiniteNumberSchema as d, optionalNonNegativeIntegerSchema as f, PersistedUserTurnMessage as g, stringEnum as h, listTokenSourcedAccounts as i, channelTargetSchema as l, optionalStringEnum as m, resolveReactionMessageId as n, ImageSanitizationLimits as o, optionalPositiveIntegerSchema as p, createUnionActionGate as r, buildTemporalContextText as s, assertMediaNotDataUrl as t, channelTargetsSchema as u, SubagentCompletion as v, InputProvenance as w, normalizePollDurationHours as x, TranscriptSenderIdentity as y };