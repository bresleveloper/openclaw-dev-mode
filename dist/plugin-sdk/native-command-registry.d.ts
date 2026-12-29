import { r as OpenClawConfig } from "../types.openclaw-aZt8pS9q.js";
import { C as CommandArgs, S as CommandArgValues, _ as ChatCommandDefinition, a as listNativeCommandSpecs, c as parseCommandArgs, d as resolveCommandArgMenuAsync, f as serializeCommandArgs, h as listChatCommands, i as formatCommandArgMenuTitle, l as resolveCommandArgChoices, o as listNativeCommandSpecsForConfig, r as findCommandByNativeName, s as mergeNativeCommandSpecs, t as buildCommandTextFromArgs, u as resolveCommandArgMenu, v as CommandArgDefinition, x as NativeCommandSpec } from "../commands-registry-CK50AXSL.js";
import { t as ModelCatalogEntry } from "../model-catalog.types-DL88v2Hz.js";
import "../types-DL8oiY2y.js";
export declare function loadCommandArgMenuModelCatalog(params: {
  cfg: OpenClawConfig;
  agentId?: string;
}): Promise<ModelCatalogEntry[]>;
export { type ChatCommandDefinition, type CommandArgDefinition, type CommandArgValues, type CommandArgs, type NativeCommandSpec, buildCommandTextFromArgs, findCommandByNativeName, formatCommandArgMenuTitle, listChatCommands, listNativeCommandSpecs, listNativeCommandSpecsForConfig, mergeNativeCommandSpecs, parseCommandArgs, resolveCommandArgChoices, resolveCommandArgMenu, resolveCommandArgMenuAsync, serializeCommandArgs };