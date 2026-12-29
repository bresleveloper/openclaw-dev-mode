import { c as ModelApi, f as ModelCatalogContextWindowOption, h as ModelCatalogStatus, l as ModelCompatConfig, x as ModelInferenceCapabilities } from "./types.models-Ddzi36YQ.js";
import { E as ThinkingLevelMap, P as ModelDataMediaInputConfig, _ as OpenAIResponsesCompat } from "./types-D14YIUEK.js";
import { t as CyberAccessProgram } from "./sessions-row-DPI8qtAE.js";
type ProviderCatalogOutcome = {
  provider: string;
  profileId?: string;
  rejectionScope?: "catalog";
  status: "ready" | "auth-rejected" | "unavailable";
  modelAudioInput?: {
    api: string;
    baseUrl: string;
    byModel: Readonly<Record<string, boolean>>;
  };
  modelAccessPrograms?: readonly {
    modelId: string;
    runtimeId: string;
    api?: string;
    baseUrl?: string;
    cyber: readonly CyberAccessProgram[];
  }[];
  modelServiceTiers?: readonly {
    modelId: string;
    runtimeId: string;
    api: string;
    baseUrl: string;
    serviceTiers: readonly string[];
  }[];
  modelOrder?: readonly string[];
  listedModelIds?: readonly string[];
  modelIdCatalog?: {
    baseUrl: string;
    modelIds: readonly string[];
    aliases?: readonly string[];
    /** A listed model may have explicitly failed the provider's chat capability check. */
    chatExclusions?: {
      requestScope: string;
      modelIds: readonly string[];
    };
  };
  unlistedConfiguredModelIds?: readonly string[];
};
type ModelServingContextLimit = {
  id: string;
  api: string;
  baseUrl: string;
  tokens: number;
  observedAt?: number;
};
type ModelInputType = "text" | "image" | "audio" | "video" | "document";
type ModelCatalogEntry = {
  nativeRuntime?: string;
  id: string;
  name: string;
  provider: string;
  providerOrder?: number;
  alias?: string;
  api?: ModelApi;
  inference?: ModelInferenceCapabilities;
  baseUrl?: string;
  contextWindow?: number;
  contextWindows?: ModelCatalogContextWindowOption[];
  contextWindowDefault?: string;
  contextTokens?: number;
  servingContextLimit?: ModelServingContextLimit;
  parameterCount?: number;
  family?: string;
  contextCapacitySource?: "unaccepted-starter";
  contextWindowSource?: "synthetic";
  reasoning?: boolean;
  configuredReasoning?: boolean;
  thinkingPolicyProvider?: string;
  thinkingLevelMap?: ThinkingLevelMap;
  catalogReasoningEfforts?: boolean;
  input?: ModelInputType[];
  params?: Record<string, unknown>;
  compat?: ModelCompatConfig & Pick<OpenAIResponsesCompat, "supportedServiceTiers">;
  mediaInput?: ModelDataMediaInputConfig;
  status?: ModelCatalogStatus;
  statusReason?: string;
  replaces?: string[];
  replacedBy?: string;
};
type ModelCatalogSnapshot = {
  entries: ModelCatalogEntry[];
  routeVariants: ModelCatalogEntry[];
  providerOutcomes?: readonly ProviderCatalogOutcome[];
  acceptedDiscoveryOrigins?: readonly Pick<ProviderCatalogOutcome, "provider" | "profileId">[];
  nativeProviderOutcomes?: Readonly<Record<string, readonly ProviderCatalogOutcome[]>>;
  nativeHostRows?: Readonly<Record<string, readonly ModelCatalogEntry[]>>;
  refreshFailed?: boolean;
  refreshFailures?: readonly {
    acquisition: "provider" | "native";
    provider?: string;
  }[];
  pendingProviders?: readonly string[];
  staticEntries?: ModelCatalogEntry[];
  authoritative?: boolean;
};
export { ModelCatalogSnapshot as n, ProviderCatalogOutcome as r, ModelCatalogEntry as t };