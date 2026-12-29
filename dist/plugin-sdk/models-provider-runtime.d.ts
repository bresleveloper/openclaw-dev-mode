import { a as getModelsRuntimeChoices, i as buildPreparedModelsProviderData, n as ModelsProviderData, o as ModelsProviderMenu, r as ModelsRuntimeChoice, t as ModelsCommandSessionEntry } from "../commands-models-catalog-BBAjOBtp.js";
import { r as OpenClawConfig } from "../types.openclaw-aZt8pS9q.js";
import { $N as ReplyPayload } from "../config-contracts-BcohV1Cu.js";
import "../index-gmRP04kK.js";
import "../types-CKUTSQUw.js";
import "../approval-types-9dAAZKho.js";
import "../model-catalog.types-DL88v2Hz.js";
import "../provider-model-types-Bo3qVVDV.js";
import "../commands-registry-CK50AXSL.js";
import "../types.gateway-D8S21s0v.js";
export declare const MODEL_PICKER_CHANGED_MESSAGE = "Available models changed. Open /models and choose again.";
/** @deprecated Use formatModelsAvailableHeaderAsync. Supported through 2026-12-31. Removal in the first January 2027 stable release. */
export declare function formatModelsAvailableHeader(params: {
  provider: string;
  total: number;
  cfg: OpenClawConfig;
  agentId?: string;
  agentDir?: string;
  workspaceDir?: string;
  sessionEntry?: ModelsCommandSessionEntry;
  availability?: ModelsProviderMenu;
}): string;
export declare function formatModelsAvailableHeaderAsync(params: Parameters<typeof formatModelsAvailableHeader>[0]): Promise<string>;
type ModelsCommandReplyParams = {
  cfg: OpenClawConfig;
  commandBodyNormalized: string;
  surface?: string;
  currentModel?: string;
  agentId?: string;
  agentDir?: string;
  workspaceDir?: string;
  sessionEntry?: ModelsCommandSessionEntry;
};
export declare function resolveModelsCommandReply(params: ModelsCommandReplyParams): Promise<ReplyPayload | null>;
export declare function buildModelsProviderData(...args: Parameters<typeof buildPreparedModelsProviderData>): Promise<ModelsProviderData>;
export { type ModelsProviderData, type ModelsRuntimeChoice, buildPreparedModelsProviderData, getModelsRuntimeChoices };