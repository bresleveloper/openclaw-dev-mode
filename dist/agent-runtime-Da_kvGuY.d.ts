import { n as ModelCatalogSnapshot, t as ModelCatalogEntry } from "./model-catalog.types-DL88v2Hz.js";
import { Gd as resolveThinkingDefaultCore, Wd as resolveThinkingDefaultWithRuntimeCatalogCore, kM as PluginMetadataSnapshot, og as PluginRuntimeCore } from "./config-contracts-BcohV1Cu.js";
import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
import "./channel-feedback-BrKQ9aVq.js";
import "./common-DiLZsf-b.js";
type LoadPreparedModelCatalogParams = {
  agentId?: string;
  agentDir?: string;
  config?: OpenClawConfig;
  readOnly?: boolean;
  workspaceDir?: string;
  env?: NodeJS.ProcessEnv;
  providerDiscoveryProviderIds?: readonly string[];
  refreshFullCatalog?: boolean | "wait";
  persistOfflineRefresh?: boolean;
  scopedLiveProviderDiscovery?: boolean;
  allowGatewaySubagentBinding?: boolean;
};
declare function refreshExpiredPreparedModelCatalog(params?: LoadPreparedModelCatalogParams): ModelCatalogSnapshot | undefined;
type AgentAvatarResolution = {
  kind: "none";
  reason: string;
  source?: string;
} | {
  kind: "local";
  filePath: string;
  source: string;
} | {
  kind: "remote";
  url: string;
  source: string;
} | {
  kind: "data";
  url: string;
  source: string;
};
declare function resolveAgentAvatar(cfg: OpenClawConfig, agentId: string): AgentAvatarResolution;
/**
 * @deprecated No model is configured by default anymore. Read the agent's model with
 * `resolveDefaultModelForAgent`, which returns undefined when none is configured. This
 * export remains only the provider assumed for a bare model id during the SDK deprecation window.
 */
declare const DEFAULT_PROVIDER = "openai";
declare function loadPreparedModelCatalog(params?: LoadPreparedModelCatalogParams): Promise<ModelCatalogEntry[]>;
type LoadModelCatalogCompatibilityParams = LoadPreparedModelCatalogParams & {
  /** @deprecated Lifecycle publication owns refreshes; retained for source compatibility. */
  useCache?: boolean;
  /** @deprecated Use getPreparedModelCatalogSnapshot for new nonblocking readers. */
  cacheOnly?: boolean;
  /** @deprecated Plugin metadata belongs to the published lifecycle generation. */
  metadataSnapshot?: Omit<PluginMetadataSnapshot, "owners" | "declaredProviderOwners"> & {
    declaredProviderOwners?: PluginMetadataSnapshot["declaredProviderOwners"];
    owners: Omit<PluginMetadataSnapshot["owners"], "modelIdNormalizationPolicies" | "providerAuthContributions"> & Partial<Pick<PluginMetadataSnapshot["owners"], "modelIdNormalizationPolicies" | "providerAuthContributions">>;
  };
};
/** @deprecated Use loadPreparedModelCatalog or getPreparedModelCatalogSnapshot. */
declare function loadModelCatalog(params?: LoadModelCatalogCompatibilityParams): Promise<ModelCatalogEntry[]>;
declare function resolveThinkingDefaultWithRuntimeCatalog(params: Omit<Parameters<typeof resolveThinkingDefaultWithRuntimeCatalogCore>[0], "loadRuntimeCatalog"> & {
  loadModelCatalog: Parameters<typeof resolveThinkingDefaultWithRuntimeCatalogCore>[0]["loadRuntimeCatalog"];
}): Promise<"adaptive" | "high" | "low" | "max" | "medium" | "minimal" | "off" | "persistent" | "ultra" | "xhigh">;
type SdkThinkingDefaultParams = Parameters<PluginRuntimeCore["agent"]["resolveThinkingDefault"]>[0] & Pick<Parameters<typeof resolveThinkingDefaultCore>[0], "agentId" | "agentRuntime" | "withoutAgentThinkingDefault" | "providerPolicySource" | "catalogResolver">;
declare const resolveThinkingDefault: (params: SdkThinkingDefaultParams) => ReturnType<typeof resolveThinkingDefaultCore>;
export { resolveThinkingDefaultWithRuntimeCatalog as a, refreshExpiredPreparedModelCatalog as c, resolveThinkingDefault as i, loadModelCatalog as n, AgentAvatarResolution as o, loadPreparedModelCatalog as r, resolveAgentAvatar as s, DEFAULT_PROVIDER as t };