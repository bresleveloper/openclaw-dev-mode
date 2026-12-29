import { C as CommandArgs, S as CommandArgValues, _ as ChatCommandDefinition, a as listNativeCommandSpecs, c as parseCommandArgs, d as resolveCommandArgMenuAsync, f as serializeCommandArgs, h as listChatCommands, i as formatCommandArgMenuTitle, l as resolveCommandArgChoices, m as normalizeCommandBody, n as canResolveCommandArgMenu, o as listNativeCommandSpecsForConfig, p as maybeResolveTextAlias, r as findCommandByNativeName, t as buildCommandTextFromArgs, u as resolveCommandArgMenu, v as CommandArgDefinition, x as NativeCommandSpec, y as CommandArgsParsing } from "../commands-registry-CK50AXSL.js";
import { $u as hasControlCommand, Cy as resolveEffectiveAgentRuntime, HM as formatFastModeCurrentStatus, Hd as resolveStoredModelOverrideAsync, Iu as resolveCommandAuthorizedFromAuthorizers, Jg as resolveFastModeState, Lu as resolveControlCommandGate, UM as formatFastModeSourceSuffix, VM as formatFastModeCommandOptions, Vd as resolveStoredModelOverride, WM as formatFastModeStatusValue, _M as MsgContext, td as shouldComputeCommandAuthorized, y as ChannelMessagingAdapter } from "../config-contracts-BcohV1Cu.js";
import { g as ChannelId } from "../manifest-registry.types-BNm0oa0q.js";
import { r as OpenClawConfig } from "../types.openclaw-aZt8pS9q.js";
import { n as ModelsProviderData } from "../commands-models-catalog-BBAjOBtp.js";
import { r as prepareSkillCommandsForAgents, t as listSkillCommandsForAgents } from "../chat-commands-DV4wRU2m.js";
import { n as listProviderPluginCommandSpecs } from "../command-specs-Cgfxuurx.js";
export declare function resolveNativeCommandSessionTargets(params: {
  agentId: string;
  sessionPrefix: string;
  userId: string;
  targetSessionKey: string;
  boundSessionKey?: string;
  sessionKeyCase?: NonNullable<ChannelMessagingAdapter["targetIdComparison"]>;
}): {
  sessionKey: string;
  commandTargetSessionKey: string;
};
type CommandAuthorization = {
  providerId?: ChannelId;
  ownerList: string[];
  senderId?: string;
  senderIsOwner: boolean;
  /**
   * @deprecated Never set. The owner decision is fixed when the command is admitted; kept
   * only so published plugin SDK readers still compile. Remove with the next SDK break.
   */
  assertOwnerCurrent?: () => void;
  isAuthorizedSender: boolean;
  assertAuthorizedCurrent?: () => void;
  from?: string;
  to?: string;
};
type CommandAuthorizationParams = {
  ctx: MsgContext;
  cfg: OpenClawConfig;
  commandAuthorized: boolean;
};
/** @deprecated Await resolveCommandAuthorizationAsync for worker-owned channel allowlists. Supported through 2026-12-31. Removal in the first January 2027 stable release. */
export declare function resolveCommandAuthorization(params: CommandAuthorizationParams): CommandAuthorization;
export declare function resolveCommandAuthorizationAsync(params: CommandAuthorizationParams): Promise<CommandAuthorization>;
export { type ChatCommandDefinition, type CommandArgDefinition, type CommandArgValues, type CommandArgs, type CommandArgsParsing, type CommandAuthorization, type ModelsProviderData, type NativeCommandSpec, buildCommandTextFromArgs, canResolveCommandArgMenu, findCommandByNativeName, formatCommandArgMenuTitle, formatFastModeCommandOptions, formatFastModeCurrentStatus, formatFastModeSourceSuffix, formatFastModeStatusValue, hasControlCommand, listChatCommands, listNativeCommandSpecs, listNativeCommandSpecsForConfig, listProviderPluginCommandSpecs, listSkillCommandsForAgents, maybeResolveTextAlias, normalizeCommandBody, parseCommandArgs, prepareSkillCommandsForAgents, resolveCommandArgChoices, resolveCommandArgMenu, resolveCommandArgMenuAsync, resolveCommandAuthorizedFromAuthorizers, resolveControlCommandGate, resolveEffectiveAgentRuntime, resolveFastModeState, resolveStoredModelOverride, resolveStoredModelOverrideAsync, serializeCommandArgs, shouldComputeCommandAuthorized };