import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
import { d as SecretRef, i as SecretProviderConfig, t as PluginIntegrationSecretProviderConfig } from "./types.secrets-D0q6cnk5.js";
import { n as PluginManifestRegistry } from "./manifest-registry.types-BNm0oa0q.js";
import "./manifest-registry-D7N4-sy3.js";
import { p as SecretRefResolveCache } from "./runtime-shared-BPsq4FTt.js";
type SecretsPlanTarget = {
  type: string;
  path: string;
  pathSegments?: string[];
  ref: SecretRef;
  agentId?: string;
  providerId?: string;
  accountId?: string;
  authProfileProvider?: string;
};
type SecretsApplyPlan = {
  version: 1;
  protocolVersion: 1;
  generatedAt: string;
  generatedBy: "openclaw secrets configure" | "manual";
  providerUpserts?: Record<string, SecretProviderConfig>;
  providerDeletes?: string[];
  targets: SecretsPlanTarget[];
  options?: {
    scrubEnv?: boolean;
    scrubAuthProfilesForProviderTargets?: boolean;
    scrubLegacyAuthJson?: boolean;
  };
};
type PluginSecretRefProviderMapping = {
  providerId: string;
  secretId: string;
};
type PluginSecretRefConfigTargetMapping = {
  path: string;
  agentId?: string;
  secretId: string;
};
declare function assertValidPluginSecretProviderAlias(value: string): void;
declare function assertValidPluginModelProviderId(label: string, value: string): void;
declare function parsePluginSecretTargetSpecifier(productName: string, value: string): {
  path: string;
  agentId?: string;
};
declare function buildPluginSecretRefSetupPlan(params: {
  productName: string;
  providerAlias: string;
  providerConfig: PluginIntegrationSecretProviderConfig;
  providerSecrets: PluginSecretRefProviderMapping[];
  configTargetSecrets?: PluginSecretRefConfigTargetMapping[];
  generatedAt?: string;
}): SecretsApplyPlan & {
  providerUpserts: Record<string, PluginIntegrationSecretProviderConfig>;
};
declare function resolveTrustedExecutablePath(targetPath: string): Promise<string>;
declare function resolveTrustedPlanDirectoryPath(targetPath: string): Promise<string>;
type ResolveSecretRefOptions = {
  config: OpenClawConfig;
  env?: NodeJS.ProcessEnv;
  cache?: SecretRefResolveCache;
  manifestRegistry?: Pick<PluginManifestRegistry, "plugins">;
};
declare function resolveSecretRefValues(refs: SecretRef[], options: ResolveSecretRefOptions): Promise<Map<string, unknown>>;
type SecretRefSetupCommand = {
  command(name: string): SecretRefSetupCommand;
  description(value: string): SecretRefSetupCommand;
  option(flags: string, description: string, defaultValueOrParser?: string | ((value: string, previous?: string[]) => string[]), defaultValue?: string[]): SecretRefSetupCommand;
  action<TOptions>(fn: (options: TOptions) => void | Promise<void>): SecretRefSetupCommand;
};
type SecretRefProviderStatus = {
  configured: boolean;
  source?: string;
  command?: string;
  pluginIntegration?: {
    pluginId: string;
    integrationId: string;
  };
};
type PluginSecretRefSetupCliParams = {
  productName: string;
  secretIdLabel: string;
  secretIdPlaceholder: string;
  defaultProviderAlias: string;
  pluginIntegration: {
    pluginId: string;
    integrationId: string;
  };
  normalizeSecretId: (label: string, value: string) => string;
  defaultPlanPath: () => string;
  beforeApplyCommands?: readonly string[];
};
declare function writeSecretPlanFile(params: {
  planPath: string;
  content: string;
  platform?: NodeJS.Platform;
  createPrivateWindowsFile?: (filePath: string, content: string) => Promise<void>;
}): Promise<void>;
declare function createPluginSecretRefSetupCli(params: PluginSecretRefSetupCliParams): {
  inspectProvider: (config: OpenClawConfig, requestedAlias?: string) => {
    providerAlias: string;
    provider: SecretRefProviderStatus;
    providerReady: boolean;
  };
  registerSetupCommand: (command: SecretRefSetupCommand) => void;
};
declare const pluginSecretRefSetup: {
  assertValidModelProviderId: typeof assertValidPluginModelProviderId;
  assertValidProviderAlias: typeof assertValidPluginSecretProviderAlias;
  buildPlan: typeof buildPluginSecretRefSetupPlan;
  parseTargetSpecifier: typeof parsePluginSecretTargetSpecifier;
  resolveTrustedDirectoryPath: typeof resolveTrustedPlanDirectoryPath;
  resolveTrustedExecutablePath: typeof resolveTrustedExecutablePath;
  writePlanFile: typeof writeSecretPlanFile;
};
export { pluginSecretRefSetup as n, resolveSecretRefValues as r, createPluginSecretRefSetupCli as t };