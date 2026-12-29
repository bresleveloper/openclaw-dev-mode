import { c as ModelApi } from "./types.models-Ddzi36YQ.js";
import "./types.openclaw-aZt8pS9q.js";
import { t as AgentToolSurfacePresentation } from "./worker-gateway-tool-B_Cpfcyj.js";
import { AgentProfileV2Origin, AgentProfileV2Resolved } from "agentprofiles";
type CodeModeConfig = Omit<AgentToolSurfacePresentation["codeMode"], "enabled"> & {
  enabled: boolean | "auto";
};
type ModelProfileToolSearchDefaults = {
  enabled: boolean;
  mode: "tools" | "directory";
  searchDefaultLimit: number;
  maxSearchLimit: number;
};
type ToolDefaultsProjection<T> = Readonly<{
  defaults: Readonly<Partial<T>>;
  origins: Readonly<Partial<Record<keyof T, AgentProfileV2Origin>>>;
}>;
type ModelProfileWorkspaceContext = Readonly<{
  totalMaxChars: number;
  files: Readonly<Record<"AGENTS.md" | "SOUL.md" | "IDENTITY.md" | "USER.md", number>>;
}>;
type PreparedModelProfile = Readonly<{
  resolved: AgentProfileV2Resolved;
  toolCatalog?: Readonly<{
    mode: "compact";
    origin: AgentProfileV2Origin;
  }>;
  workspaceContext?: Readonly<{
    defaults: ModelProfileWorkspaceContext;
    origin: AgentProfileV2Origin;
  }>;
  toolSearch?: ToolDefaultsProjection<ModelProfileToolSearchDefaults>;
  codeMode?: ToolDefaultsProjection<CodeModeConfig>;
}>;
type ProviderModelProfileClassesContext = Readonly<{
  provider: string;
  modelId: string;
  catalogCanonicalModelId?: string;
  runtime: string;
  task: "chat";
  classes: readonly string[];
}>;
type ProviderModelProfileExtraParamsContext = Readonly<{
  defaults?: Readonly<{
    generation?: Readonly<{
      verbosity?: "low" | "medium" | "high";
    }>;
    tools?: Readonly<{
      parallelCalls?: boolean;
    }>;
  }>;
  extraParams: Readonly<Record<string, unknown>>;
}>;
type ProviderModelProfilePolicy = {
  resolveModelProfileClasses?: (ctx: ProviderModelProfileClassesContext) => readonly string[] | undefined;
  prepareModelProfileExtraParams?: (ctx: ProviderModelProfileExtraParamsContext) => Record<string, unknown>;
};
type ModelProfileSelection = Readonly<{
  agent?: string;
  defaults?: string;
}>;
type PreparedCandidateModelProfile = Readonly<{
  modelProfile: PreparedModelProfile;
  selection?: ModelProfileSelection;
  catalogCanonicalModelId?: string;
  policy: ProviderModelProfilePolicy | undefined;
}>;
type ProviderFastModePolicyContext = {
  provider: string;
  modelId: string;
  api?: string;
  baseUrl?: string;
  authMode?: string;
  runtimeId?: string;
  supportedServiceTiers?: readonly string[];
  modelParams?: Record<string, unknown>;
  params?: Record<string, unknown>;
  requestCapabilities: {
    endpointClass: string;
    allowsAnthropicServiceTier: boolean;
  };
};
type ProviderModelRouteSource = {
  api?: ModelApi | null;
  baseUrl?: unknown;
};
type ProviderModelRouteAuthRequirement = "api-key" | "subscription";
type ProviderRouteOverridePresence = "none" | "present";
type ProviderModelRouteRuntimePolicy = {
  compatibleIds: readonly string[];
};
type ProviderResolveModelRoutesContext = {
  provider: string;
  modelId?: string;
  capability?: string;
  requestTransportOverrides?: ProviderRouteOverridePresence;
  configuredModel?: ProviderModelRouteSource;
  configuredProvider?: ProviderModelRouteSource;
  routeIntent?: {
    runtimeId?: string;
    authRequirement?: ProviderModelRouteAuthRequirement;
    source: "explicit" | "inherited";
  };
  env?: Readonly<Record<string, string | undefined>>;
  observedRoutes?: readonly ProviderModelRouteSource[];
};
type ProviderToolSearchPolicyContext = {
  provider: string;
  modelId: string;
  api: string;
  baseUrl?: string;
};
export { ProviderResolveModelRoutesContext as a, ModelProfileWorkspaceContext as c, ProviderModelProfileClassesContext as d, ProviderModelProfileExtraParamsContext as f, ProviderModelRouteSource as i, PreparedCandidateModelProfile as l, ProviderModelRouteAuthRequirement as n, ProviderRouteOverridePresence as o, ProviderModelProfilePolicy as p, ProviderModelRouteRuntimePolicy as r, ProviderToolSearchPolicyContext as s, ProviderFastModePolicyContext as t, PreparedModelProfile as u };