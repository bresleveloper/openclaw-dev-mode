import { n as RuntimeEnv } from "../runtime-Dz_8Ig7-.js";
import { JN as ProviderModelRef, Xk as mutateConfigFile, Zk as replaceConfigFile, iA as ConfigWriteAfterWrite, nA as readConfigFileSnapshotForWrite, rA as ConfigWriteOptions } from "../config-contracts-BcohV1Cu.js";
import "../defaults-zYxuVoB8.js";
import "../model-input-oAYZBLmp.js";
import { St as AgentModelEntryConfig, r as OpenClawConfig } from "../types.openclaw-aZt8pS9q.js";
type LogConfigUpdatedOptions = {
  path?: string;
  backupPath?: string | false;
  suffix?: string;
};
export declare function logConfigUpdated(runtime: RuntimeEnv, opts?: LogConfigUpdatedOptions): void;
type UpdateConfigContext = {
  runtimeConfig: OpenClawConfig;
  providerRegistryAvailable?: boolean;
  canonicalModelKeys?: ReadonlyMap<string, string | undefined>;
  restoreSourceEntry: (from: string, to: string, entry: AgentModelEntryConfig) => AgentModelEntryConfig;
};
export declare function updateConfig(mutator: (cfg: OpenClawConfig, context: UpdateConfigContext) => OpenClawConfig | Promise<OpenClawConfig>, selectModelRefs?: (cfg: OpenClawConfig, context: UpdateConfigContext) => readonly (ProviderModelRef | undefined)[], beforeCommit?: () => void, writeOptions?: ConfigWriteOptions): Promise<OpenClawConfig>;
export { type ConfigWriteAfterWrite, mutateConfigFile, readConfigFileSnapshotForWrite, replaceConfigFile };