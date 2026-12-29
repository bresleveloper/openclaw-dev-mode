import { $N as ReplyPayload, Ih as ChannelQuestionCaller, z as readAskUserQuestionId } from "../config-contracts-BcohV1Cu.js";
import { r as OpenClawConfig } from "../types.openclaw-aZt8pS9q.js";
import { U as MessagePresentation } from "../approval-handler-runtime-types-60LLcnFY.js";
import "../index-gmRP04kK.js";
type ResolveQuestionOverGatewayResult = {
  status: "answered";
  questionId: string;
  optionValue: string;
} | {
  status: "custom-input";
  questionId: string;
} | {
  status: "already-terminal";
  reason: "already-terminal" | "not-found";
};
type QuestionResolutionAuthorizer = () => boolean | Promise<boolean>;
type ResolveQuestionOverGatewayDenial = {
  status: "denied";
};
type QuestionResolutionBase = {
  cfg: OpenClawConfig;
  questionId: string;
  clientDisplayName?: string;
};
type QuestionResolutionChoice = {
  optionValue: string;
  optionIndex?: never;
  customInput?: never;
} | {
  optionIndex: number;
  optionValue?: never;
  customInput?: never;
} | {
  customInput: true;
  optionIndex?: never;
  optionValue?: never;
};
type ResolveQuestionOverGatewayParams = QuestionResolutionBase & QuestionResolutionChoice & {
  senderId?: string | null;
  gatewayUrl?: string;
  version?: never;
  caller?: never;
};
type ResolveQuestionOverGatewayParamsV2 = QuestionResolutionBase & QuestionResolutionChoice & {
  version: 2;
  caller: ChannelQuestionCaller;
  authorize?: QuestionResolutionAuthorizer;
  senderId?: never;
  gatewayUrl?: never;
};
type AuthorizedResolveQuestionOverGatewayParams = ResolveQuestionOverGatewayParams & {
  authorize: QuestionResolutionAuthorizer;
};
declare function resolveQuestionOverGateway(params: ResolveQuestionOverGatewayParamsV2): Promise<ResolveQuestionOverGatewayResult | ResolveQuestionOverGatewayDenial>;
declare function resolveQuestionOverGateway(params: AuthorizedResolveQuestionOverGatewayParams): Promise<ResolveQuestionOverGatewayResult | ResolveQuestionOverGatewayDenial>;
declare function resolveQuestionOverGateway(params: ResolveQuestionOverGatewayParams): Promise<ResolveQuestionOverGatewayResult>;
declare const registerQuestionChannelDelivery: ({ questionId, deliveryId, finalize }: {
  questionId: string;
  deliveryId: string;
  finalize: (statusLine: string) => void | Promise<void>;
}) => void;
type QuestionReactionBinding = {
  questionId: string;
  optionValues: string[];
};
declare function readQuestionReactionBinding(payload: Pick<ReplyPayload, "channelData">): QuestionReactionBinding | undefined;
declare function resolveQuestionReactionIndex(reaction: string): number | undefined;
declare function prepareQuestionReactionPayloadForDelivery(params: {
  payload: ReplyPayload;
  presentation?: MessagePresentation;
}): ReplyPayload | null;
declare function resolveQuestionReactionOverGateway(params: ResolveQuestionOverGatewayParams): Promise<ResolveQuestionOverGatewayResult | null>;
export declare function createQuestionReactionTargetStore<TIdentity, TMetadata = undefined>(params: {
  channel: string;
  channelDisplayName: string;
  ttlMs?: number;
  buildKey: (identity: TIdentity) => string | null | undefined;
  identityMatches?: (stored: TMetadata | undefined, incoming: TMetadata | undefined) => boolean;
  registerChannelDelivery?: typeof registerQuestionChannelDelivery;
  resolveReaction?: typeof resolveQuestionReactionOverGateway;
}): {
  register(binding: {
    questionId: string;
    optionValues: string[];
  }, identity: TIdentity, metadata?: TMetadata): boolean;
  has(identities: readonly TIdentity[]): boolean;
  resolve(resolveParams: {
    identities: readonly TIdentity[];
    optionIndex: number;
    cfg: Parameters<typeof resolveQuestionReactionOverGateway>[0]["cfg"];
    senderId: string;
    gatewayUrl?: string;
    metadata?: TMetadata;
    logDebug?: (message: string) => void;
  }): Promise<boolean>;
};
export declare const questionGatewayRuntime: {
  resolveOption: typeof resolveQuestionOverGateway;
  reactionEmojis: readonly ["1️⃣", "2️⃣", "3️⃣", "4️⃣"];
  prepareReactionPayloadForDelivery: typeof prepareQuestionReactionPayloadForDelivery;
  readAskUserQuestionId: typeof readAskUserQuestionId;
  readReactionBinding: typeof readQuestionReactionBinding;
  resolveReactionIndex: typeof resolveQuestionReactionIndex;
  resolveReaction: typeof resolveQuestionReactionOverGateway;
  registerChannelDelivery: ({ questionId, deliveryId, finalize }: {
    questionId: string;
    deliveryId: string;
    finalize: (statusLine: string) => void | Promise<void>;
  }) => void;
};
export type { ResolveQuestionOverGatewayParamsV2 };