import "../config-contracts-BcohV1Cu.js";
import { at as NativeCommandsSetting } from "../types.gateway-D8S21s0v.js";
import "../types-DL8oiY2y.js";
import { r as OpenClawConfig } from "../types.openclaw-aZt8pS9q.js";
import { g as ChannelId } from "../manifest-registry.types-BNm0oa0q.js";
type NativeCommandSettingParams = {
  providerId: ChannelId;
  providerSetting?: NativeCommandsSetting;
  globalSetting?: NativeCommandsSetting;
  env?: NodeJS.ProcessEnv;
  stateDir?: string;
  workspaceDir?: string;
  config?: OpenClawConfig;
  autoDefault?: boolean;
};
export declare function resolveNativeSkillsEnabled(params: NativeCommandSettingParams): boolean;
export declare function resolveNativeCommandsEnabled(params: NativeCommandSettingParams): boolean;
export declare function isNativeCommandsExplicitlyDisabled(params: {
  providerSetting?: NativeCommandsSetting;
  globalSetting?: NativeCommandsSetting;
}): boolean;
export {};