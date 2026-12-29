import { $N as ReplyPayload, DE as ReplyDispatcherWithTypingOptions, EE as ReplyDispatcherOptions, TE as ReplyDispatcher, _M as MsgContext, _y as InternalGetReplyOptions, dd as DispatchFromConfigResult, fd as DispatchReplyFromConfig, gM as FinalizedMsgContext, gy as InternalGetReplyFromConfig, ud as PublicReplyParams, wM as GetReplyOptions, xy as CommandSessionMetadataChange } from "./config-contracts-BcohV1Cu.js";
import { y as ReplyToMode } from "./types.base-DWJfwH7G.js";
import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
import { t as getReplyFromConfig } from "./get-reply-CjlfaTkp.js";
import "./btw-command-ByntqKFJ.js";
import "./types-DL8oiY2y.js";
declare const SILENT_REPLY_TOKEN = "NO_REPLY";
declare function isSilentReplyText(text?: string): boolean;
type InternalDispatchReplyOptions = Omit<InternalGetReplyOptions, "onBlockReply" | "onPreparedBlockReply">;
type ReplyPayloadRunState = {
  runId?: string;
};
type DispatchInboundResult = DispatchFromConfigResult;
declare function dispatchInboundMessage(params: {
  ctx: MsgContext | FinalizedMsgContext;
  cfg: OpenClawConfig;
  dispatcher: ReplyDispatcher;
  toolsAllow?: string[];
  replyOptions?: InternalDispatchReplyOptions;
  replyResolver?: InternalGetReplyFromConfig;
  dispatchReplyFromConfig?: DispatchReplyFromConfig;
  onSessionMetadataChanges?: (changes: CommandSessionMetadataChange[]) => void;
  replyPayloadRunState?: ReplyPayloadRunState;
  outboundHooks?: "enabled" | "disabled";
  onSettled?: () => void | Promise<void>;
}): Promise<DispatchInboundResult>;
type BufferedInboundDispatcherParams = Omit<Parameters<typeof dispatchInboundMessage>[0], "dispatcher" | "replyPayloadRunState" | "outboundHooks" | "onSettled"> & {
  dispatcherOptions: ReplyDispatcherWithTypingOptions;
};
declare function dispatchInboundMessageWithBufferedDispatcher(params: BufferedInboundDispatcherParams): Promise<DispatchInboundResult>;
type PlainInboundDispatcherParams = Omit<BufferedInboundDispatcherParams, "dispatcherOptions" | "dispatchReplyFromConfig"> & {
  dispatcherOptions: ReplyDispatcherOptions;
};
declare function dispatchInboundMessageWithDispatcher(params: Omit<PlainInboundDispatcherParams, "onSessionMetadataChanges">): Promise<DispatchInboundResult>;
declare function dispatchInboundMessageForSdk(params: PublicReplyParams<Parameters<typeof dispatchInboundMessage>[0]>): Promise<DispatchFromConfigResult>;
declare function dispatchInboundMessageWithBufferedDispatcherForSdk(params: PublicReplyParams<Parameters<typeof dispatchInboundMessageWithBufferedDispatcher>[0]>): Promise<DispatchFromConfigResult>;
declare function dispatchInboundMessageWithDispatcherForSdk(params: PublicReplyParams<Parameters<typeof dispatchInboundMessageWithDispatcher>[0]>): Promise<DispatchFromConfigResult>;
declare function getReplyFromConfigForSdk(ctx: Parameters<typeof getReplyFromConfig>[0], opts?: GetReplyOptions, config?: Parameters<typeof getReplyFromConfig>[2]): Promise<ReplyPayload[] | ReplyPayload | undefined>;
type GroupActivationMode = "mention" | "always";
declare function normalizeGroupActivation(raw?: string | null): GroupActivationMode | undefined;
declare function parseActivationCommand(raw?: string): {
  hasCommand: boolean;
  mode?: GroupActivationMode;
};
declare function resetInboundDedupe(): void;
declare function isReplySessionInitConflictError(error: unknown): boolean;
declare function createReplyReferencePlanner(options: {
  replyToMode: ReplyToMode;
  existingId?: string;
  startId?: string;
  allowReference?: boolean;
  hasReplied?: boolean;
}): {
  peek: () => string | undefined;
  use(): string | undefined;
  markSent(): void;
  hasReplied: () => boolean;
};
export { parseActivationCommand as a, dispatchInboundMessageWithDispatcherForSdk as c, isSilentReplyText as d, normalizeGroupActivation as i, getReplyFromConfigForSdk as l, isReplySessionInitConflictError as n, dispatchInboundMessageForSdk as o, resetInboundDedupe as r, dispatchInboundMessageWithBufferedDispatcherForSdk as s, createReplyReferencePlanner as t, SILENT_REPLY_TOKEN as u };