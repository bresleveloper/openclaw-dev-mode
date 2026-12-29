import { F as ModelDataRawPricingTier, I as ModelDataThinkingLevelMap, L as ModelRoutingMaxPrice, N as ModelDataCostRates, P as ModelDataMediaInputConfig, R as ModelRoutingPercentiles, b as RawModelCostConfig, g as OpenAICompletionsCompat, z as ModelRoutingSortConfig } from "./types-D14YIUEK.js";
import { n as AgentSandboxSchema } from "./zod-schema.agent-runtime-DhvWCujK.js";
import { t as ConfiguredModelProviderRequest } from "./types.provider-request-CQ4rKimH.js";
import { u as SecretInput } from "./types.secrets-D0q6cnk5.js";
import { p as ModelsConfigSchema } from "./zod-schema.core-CMG-17UA.js";
import { z } from "zod";
declare const AgentRuntimePolicySchema: z.ZodOptional<z.ZodObject<{
  id: z.ZodOptional<z.ZodString>;
}, z.core.$strict>>;
type AgentRuntimePolicyConfig = NonNullable<z.input<typeof AgentRuntimePolicySchema>>;
type AgentSandboxConfig = NonNullable<z.output<typeof AgentSandboxSchema>>;
declare const ModelInferenceCapabilitiesSchema: z.ZodObject<{
  chat: z.ZodBoolean;
  chatEvidence: z.ZodOptional<z.ZodLiteral<"unlikely">>;
  audioInput: z.ZodOptional<z.ZodBoolean>;
  decision: z.ZodOptional<z.ZodObject<{
    questions: z.ZodOptional<z.ZodObject<{
      boolean: z.ZodOptional<z.ZodObject<{
        probabilities: z.ZodEnum<{
          boolean: "boolean";
          categorical: "categorical";
          independent: "independent";
          none: "none";
          "provider-defined": "provider-defined";
        }>;
        abstention: z.ZodBoolean;
        minOptions: z.ZodOptional<z.ZodNumber>;
        maxOptions: z.ZodOptional<z.ZodNumber>;
        maxImageOptions: z.ZodOptional<z.ZodNumber>;
        requiresCriteria: z.ZodOptional<z.ZodBoolean>;
      }, z.core.$strip>>;
      choice: z.ZodOptional<z.ZodObject<{
        probabilities: z.ZodEnum<{
          boolean: "boolean";
          categorical: "categorical";
          independent: "independent";
          none: "none";
          "provider-defined": "provider-defined";
        }>;
        abstention: z.ZodBoolean;
        minOptions: z.ZodOptional<z.ZodNumber>;
        maxOptions: z.ZodOptional<z.ZodNumber>;
        maxImageOptions: z.ZodOptional<z.ZodNumber>;
        requiresCriteria: z.ZodOptional<z.ZodBoolean>;
      }, z.core.$strip>>;
      score: z.ZodOptional<z.ZodObject<{
        probabilities: z.ZodEnum<{
          boolean: "boolean";
          categorical: "categorical";
          independent: "independent";
          none: "none";
          "provider-defined": "provider-defined";
        }>;
        abstention: z.ZodBoolean;
        minOptions: z.ZodOptional<z.ZodNumber>;
        maxOptions: z.ZodOptional<z.ZodNumber>;
        maxImageOptions: z.ZodOptional<z.ZodNumber>;
        requiresCriteria: z.ZodOptional<z.ZodBoolean>;
      }, z.core.$strip>>;
      sort: z.ZodOptional<z.ZodObject<{
        probabilities: z.ZodEnum<{
          boolean: "boolean";
          categorical: "categorical";
          independent: "independent";
          none: "none";
          "provider-defined": "provider-defined";
        }>;
        abstention: z.ZodBoolean;
        minOptions: z.ZodOptional<z.ZodNumber>;
        maxOptions: z.ZodOptional<z.ZodNumber>;
        maxImageOptions: z.ZodOptional<z.ZodNumber>;
        requiresCriteria: z.ZodOptional<z.ZodBoolean>;
      }, z.core.$strip>>;
      tags: z.ZodOptional<z.ZodObject<{
        probabilities: z.ZodEnum<{
          boolean: "boolean";
          categorical: "categorical";
          independent: "independent";
          none: "none";
          "provider-defined": "provider-defined";
        }>;
        abstention: z.ZodBoolean;
        minOptions: z.ZodOptional<z.ZodNumber>;
        maxOptions: z.ZodOptional<z.ZodNumber>;
        maxImageOptions: z.ZodOptional<z.ZodNumber>;
        requiresCriteria: z.ZodOptional<z.ZodBoolean>;
      }, z.core.$strip>>;
      box: z.ZodOptional<z.ZodObject<{
        probabilities: z.ZodEnum<{
          boolean: "boolean";
          categorical: "categorical";
          independent: "independent";
          none: "none";
          "provider-defined": "provider-defined";
        }>;
        abstention: z.ZodBoolean;
        minOptions: z.ZodOptional<z.ZodNumber>;
        maxOptions: z.ZodOptional<z.ZodNumber>;
        maxImageOptions: z.ZodOptional<z.ZodNumber>;
        requiresCriteria: z.ZodOptional<z.ZodBoolean>;
      }, z.core.$strip>>;
    }, z.core.$strip>>;
    confidence: z.ZodOptional<z.ZodEnum<{
      none: "none";
      "provider-specific": "provider-specific";
    }>>;
    protocol: z.ZodString;
    input: z.ZodArray<z.ZodEnum<{
      image: "image";
      text: "text";
    }>>;
    mediaInput: z.ZodOptional<z.ZodObject<{
      audio: z.ZodOptional<z.ZodBoolean>;
      video: z.ZodOptional<z.ZodBoolean>;
      document: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    reasoning: z.ZodOptional<z.ZodObject<{
      modes: z.ZodArray<z.ZodEnum<{
        auto: "auto";
        off: "off";
        on: "on";
      }>>;
      default: z.ZodOptional<z.ZodEnum<{
        auto: "auto";
        off: "off";
        on: "on";
      }>>;
      questionTypes: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        boolean: "boolean";
        box: "box";
        choice: "choice";
        score: "score";
        sort: "sort";
        tags: "tags";
      }>>>;
      metadata: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    grounding: z.ZodOptional<z.ZodObject<{
      webSearch: z.ZodBoolean;
      questionTypes: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        boolean: "boolean";
        box: "box";
        choice: "choice";
        score: "score";
        sort: "sort";
        tags: "tags";
      }>>>;
    }, z.core.$strip>>;
    limits: z.ZodOptional<z.ZodObject<{
      maxQuestions: z.ZodOptional<z.ZodNumber>;
      maxRequestTokens: z.ZodOptional<z.ZodNumber>;
      maxStateAndQuestionTokens: z.ZodOptional<z.ZodNumber>;
      maxInputTokens: z.ZodOptional<z.ZodNumber>;
      inputTokenScope: z.ZodOptional<z.ZodEnum<{
        "encoded-question": "encoded-question";
        "state-plus-each-criterion": "state-plus-each-criterion";
      }>>;
      image: z.ZodOptional<z.ZodObject<{
        maxBytes: z.ZodNumber;
        mimeTypes: z.ZodArray<z.ZodEnum<{
          "image/jpeg": "image/jpeg";
          "image/png": "image/png";
          "image/webp": "image/webp";
        }>>;
        remoteUrls: z.ZodBoolean;
      }, z.core.$strip>>;
    }, z.core.$strip>>;
    billing: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
      unit: z.ZodLiteral<"tokens">;
      source: z.ZodEnum<{
        configured: "configured";
        "provider-catalog": "provider-catalog";
        "provider-docs": "provider-docs";
      }>;
      usdPerMillion: z.ZodOptional<z.ZodObject<{
        input: z.ZodOptional<z.ZodNumber>;
        output: z.ZodOptional<z.ZodNumber>;
      }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
      unit: z.ZodEnum<{
        "decision-units": "decision-units";
        requests: "requests";
      }>;
      source: z.ZodEnum<{
        configured: "configured";
        "provider-catalog": "provider-catalog";
        "provider-docs": "provider-docs";
      }>;
      usdPerMillion: z.ZodOptional<z.ZodNever>;
    }, z.core.$strip>], "unit">>;
  }, z.core.$strip>>;
}, z.core.$strip>;
type ModelInferenceCapabilities = z.infer<typeof ModelInferenceCapabilitiesSchema>;
type ModelDecisionCapabilities = NonNullable<ModelInferenceCapabilities["decision"]>;
declare const DecisionAnswerCapabilitiesSchema: z.ZodObject<{
  questions: z.ZodOptional<z.ZodObject<{
    boolean: z.ZodOptional<z.ZodObject<{
      probabilities: z.ZodEnum<{
        boolean: "boolean";
        categorical: "categorical";
        independent: "independent";
        none: "none";
        "provider-defined": "provider-defined";
      }>;
      abstention: z.ZodBoolean;
      minOptions: z.ZodOptional<z.ZodNumber>;
      maxOptions: z.ZodOptional<z.ZodNumber>;
      maxImageOptions: z.ZodOptional<z.ZodNumber>;
      requiresCriteria: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    choice: z.ZodOptional<z.ZodObject<{
      probabilities: z.ZodEnum<{
        boolean: "boolean";
        categorical: "categorical";
        independent: "independent";
        none: "none";
        "provider-defined": "provider-defined";
      }>;
      abstention: z.ZodBoolean;
      minOptions: z.ZodOptional<z.ZodNumber>;
      maxOptions: z.ZodOptional<z.ZodNumber>;
      maxImageOptions: z.ZodOptional<z.ZodNumber>;
      requiresCriteria: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    score: z.ZodOptional<z.ZodObject<{
      probabilities: z.ZodEnum<{
        boolean: "boolean";
        categorical: "categorical";
        independent: "independent";
        none: "none";
        "provider-defined": "provider-defined";
      }>;
      abstention: z.ZodBoolean;
      minOptions: z.ZodOptional<z.ZodNumber>;
      maxOptions: z.ZodOptional<z.ZodNumber>;
      maxImageOptions: z.ZodOptional<z.ZodNumber>;
      requiresCriteria: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    sort: z.ZodOptional<z.ZodObject<{
      probabilities: z.ZodEnum<{
        boolean: "boolean";
        categorical: "categorical";
        independent: "independent";
        none: "none";
        "provider-defined": "provider-defined";
      }>;
      abstention: z.ZodBoolean;
      minOptions: z.ZodOptional<z.ZodNumber>;
      maxOptions: z.ZodOptional<z.ZodNumber>;
      maxImageOptions: z.ZodOptional<z.ZodNumber>;
      requiresCriteria: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    tags: z.ZodOptional<z.ZodObject<{
      probabilities: z.ZodEnum<{
        boolean: "boolean";
        categorical: "categorical";
        independent: "independent";
        none: "none";
        "provider-defined": "provider-defined";
      }>;
      abstention: z.ZodBoolean;
      minOptions: z.ZodOptional<z.ZodNumber>;
      maxOptions: z.ZodOptional<z.ZodNumber>;
      maxImageOptions: z.ZodOptional<z.ZodNumber>;
      requiresCriteria: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    box: z.ZodOptional<z.ZodObject<{
      probabilities: z.ZodEnum<{
        boolean: "boolean";
        categorical: "categorical";
        independent: "independent";
        none: "none";
        "provider-defined": "provider-defined";
      }>;
      abstention: z.ZodBoolean;
      minOptions: z.ZodOptional<z.ZodNumber>;
      maxOptions: z.ZodOptional<z.ZodNumber>;
      maxImageOptions: z.ZodOptional<z.ZodNumber>;
      requiresCriteria: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
  }, z.core.$strip>>;
  confidence: z.ZodOptional<z.ZodEnum<{
    none: "none";
    "provider-specific": "provider-specific";
  }>>;
}, z.core.$strip>;
type DecisionAnswerCapabilities = z.infer<typeof DecisionAnswerCapabilitiesSchema>;
declare const MODEL_CATALOG_APIS: readonly ["openai-completions", "openai-responses", "openai-chatgpt-responses", "anthropic-messages", "google-generative-ai", "google-interactions", "google-vertex", "github-copilot", "bedrock-converse-stream", "ollama", "pi-messages", "azure-openai-responses"];
type ModelCatalogApi = (typeof MODEL_CATALOG_APIS)[number];
declare const MODEL_CATALOG_THINKING_FORMATS: readonly ["openai", "openrouter", "deepseek", "together", "qwen", "qwen-chat-template", "zai"];
type ModelCatalogThinkingFormat = (typeof MODEL_CATALOG_THINKING_FORMATS)[number];
type ModelCatalogCompatConfig = {
  supportsStore?: boolean;
  supportsDeveloperRole?: boolean;
  supportsReasoningEffort?: boolean;
  supportsTemperature?: boolean;
  supportsTopP?: boolean;
  supportsInstructions?: boolean;
  cachesInstructions?: boolean;
  supportsUsageInStreaming?: boolean;
  supportsStrictMode?: boolean;
  supportsJsonSchemaResponseFormat?: boolean;
  maxTokensField?: "max_completion_tokens" | "max_tokens";
  seedField?: "seed" | "random_seed";
  emitsDsmlToolCalls?: boolean;
  requiresTypedUnionBranches?: boolean;
  requiresNonEmptyUserOrAssistantMessage?: boolean;
  cacheControlSystemOnly?: boolean;
  cacheControlSharedSystem?: boolean;
  requiresToolResultName?: boolean;
  requiresAssistantAfterToolResult?: boolean;
  requiresThinkingAsText?: boolean;
  requiresReasoningContentOnAssistantMessages?: boolean;
  openRouterRouting?: ModelCatalogOpenRouterRouting;
  vercelGatewayRouting?: ModelCatalogVercelGatewayRouting;
  zaiToolStream?: boolean;
  cacheControlFormat?: "anthropic";
  sendSessionAffinityHeaders?: boolean;
  sendSessionIdHeader?: boolean;
  supportsEagerToolInputStreaming?: boolean;
  supportsLongCacheRetention?: boolean;
  supportsPromptCacheKey?: boolean;
  supportsResponsesContinuation?: boolean;
  supportsTools?: boolean;
  codeMode?: "preferred" | "capable";
  requiresStringContent?: boolean;
  strictMessageKeys?: boolean;
  toolSchemaProfile?: string;
  unsupportedToolSchemaKeywords?: string[];
  toolCallArgumentsEncoding?: string;
  requiresOpenAiAnthropicToolPayload?: boolean;
  thinkingFormat?: ModelCatalogThinkingFormat;
  supportedReasoningEfforts?: string[];
  supportedServiceTiers?: string[];
  reasoningEffortMap?: Record<string, string>;
  visibleReasoningDetailTypes?: string[];
  defaultThinkingLevel?: string;
  thinkingLevels?: string[];
  adaptiveThinking?: boolean;
  thinkingRequired?: boolean;
  thinkingLevelLabels?: Record<string, string>;
};
type ModelCatalogOpenRouterRouting = {
  allow_fallbacks?: boolean;
  require_parameters?: boolean;
  data_collection?: "deny" | "allow";
  zdr?: boolean;
  enforce_distillable_text?: boolean;
  order?: string[];
  only?: string[];
  ignore?: string[];
  quantizations?: string[];
  sort?: string | ModelRoutingSortConfig;
  max_price?: ModelRoutingMaxPrice;
  preferred_min_throughput?: number | ModelRoutingPercentiles;
  preferred_max_latency?: number | ModelRoutingPercentiles;
};
type ModelCatalogVercelGatewayRouting = {
  only?: string[];
  order?: string[];
};
type ModelCatalogMediaInputConfig = ModelDataMediaInputConfig;
declare const MODEL_CATALOG_INPUTS: readonly ["text", "image", "video", "document"];
type ModelCatalogInput = (typeof MODEL_CATALOG_INPUTS)[number];
type ModelCatalogThinkingLevelMap = ModelDataThinkingLevelMap;
type ModelCatalogDiscovery = "static" | "refreshable" | "runtime";
declare const MODEL_CATALOG_STATUSES: readonly ["available", "preview", "deprecated", "disabled"];
type ModelCatalogStatus = (typeof MODEL_CATALOG_STATUSES)[number];
type UnifiedModelCatalogKind = "text" | "voice" | "image_generation" | "video_generation" | "music_generation";
type UnifiedModelCatalogSource = "manifest" | "provider-index" | "static" | "live" | "cache" | "configured" | "runtime-refresh";
type UnifiedModelCatalogEntry<TCapabilities = unknown> = {
  kind: UnifiedModelCatalogKind;
  provider: string;
  model: string;
  label?: string;
  source: UnifiedModelCatalogSource;
  default?: boolean;
  configured?: boolean;
  capabilities?: TCapabilities;
  modes?: readonly string[];
  authEnvVars?: readonly string[];
  docsPath?: string;
  fetchedAt?: number;
  expiresAt?: number;
  warnings?: readonly string[];
};
type ModelCatalogTieredCost = ModelDataRawPricingTier;
type ModelCatalogCost = Partial<ModelDataCostRates> & {
  tieredPricing?: ModelCatalogTieredCost[];
};
type ModelCatalogContextWindowOption = {
  id: string;
  label: string;
  contextWindow: number;
};
type ModelCatalogModel = {
  id: string;
  inference?: ModelInferenceCapabilities;
  name?: string;
  api?: ModelCatalogApi;
  baseUrl?: string;
  headers?: Record<string, string>;
  input?: ModelCatalogInput[];
  reasoning?: boolean;
  contextWindow?: number;
  contextWindows?: ModelCatalogContextWindowOption[];
  contextWindowDefault?: string;
  contextTokens?: number;
  parameterCount?: number;
  family?: string;
  maxTokens?: number;
  thinkingLevelMap?: ModelCatalogThinkingLevelMap;
  cost?: ModelCatalogCost;
  compat?: ModelCatalogCompatConfig;
  upstreamModel?: string;
  mediaInput?: ModelCatalogMediaInputConfig;
  status?: ModelCatalogStatus;
  statusReason?: string;
  replaces?: string[];
  replacedBy?: string;
  tags?: string[];
};
type ModelCatalogProvider = {
  authScope?: "agent" | "plugin";
  baseUrl?: string;
  api?: ModelCatalogApi;
  headers?: Record<string, string>;
  family?: string;
  defaultModel?: string;
  defaultUtilityModel?: string;
  defaultUtilityModels?: Record<string, string>;
  recommendedModels?: string[];
  models: ModelCatalogModel[];
};
type ModelCatalogAlias = {
  provider: string;
  api?: ModelCatalogApi;
  baseUrl?: string;
};
type ModelCatalogSuppression = {
  provider: string;
  model: string;
  reason?: string;
  retirement?: {
    replacedBy?: string;
  };
  when?: {
    baseUrlHosts?: string[];
    providerConfigApiIn?: string[];
  };
};
type ModelCatalog = {
  modelsDev?: Record<string, string>;
  providers?: Record<string, ModelCatalogProvider>;
  aliases?: Record<string, ModelCatalogAlias>;
  suppressions?: ModelCatalogSuppression[];
  discovery?: Record<string, ModelCatalogDiscovery>;
  configuredEndpointDiscovery?: string[];
  runtimeAugment?: boolean;
};
declare const ModelCompatSchema: z.ZodOptional<z.ZodObject<{
  supportsStore: z.ZodOptional<z.ZodBoolean>;
  supportsPromptCacheKey: z.ZodOptional<z.ZodBoolean>;
  supportsResponsesContinuation: z.ZodOptional<z.ZodBoolean>;
  supportsDeveloperRole: z.ZodOptional<z.ZodBoolean>;
  supportsReasoningEffort: z.ZodOptional<z.ZodBoolean>;
  supportsTemperature: z.ZodOptional<z.ZodBoolean>;
  supportsInstructions: z.ZodOptional<z.ZodBoolean>;
  cachesInstructions: z.ZodOptional<z.ZodBoolean>;
  supportsUsageInStreaming: z.ZodOptional<z.ZodBoolean>;
  supportsTools: z.ZodOptional<z.ZodBoolean>;
  codeMode: z.ZodOptional<z.ZodEnum<{
    capable: "capable";
    preferred: "preferred";
  }>>;
  supportsStrictMode: z.ZodOptional<z.ZodBoolean>;
  supportsJsonSchemaResponseFormat: z.ZodOptional<z.ZodBoolean>;
  requiresStringContent: z.ZodOptional<z.ZodBoolean>;
  strictMessageKeys: z.ZodOptional<z.ZodBoolean>;
  visibleReasoningDetailTypes: z.ZodOptional<z.ZodArray<z.ZodString>>;
  supportedReasoningEfforts: z.ZodOptional<z.ZodArray<z.ZodString>>;
  reasoningEffortMap: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
  defaultThinkingLevel: z.ZodOptional<z.ZodString>;
  thinkingLevels: z.ZodOptional<z.ZodArray<z.ZodString>>;
  adaptiveThinking: z.ZodOptional<z.ZodBoolean>;
  thinkingRequired: z.ZodOptional<z.ZodBoolean>;
  thinkingLevelLabels: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
  maxTokensField: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"max_completion_tokens">, z.ZodLiteral<"max_tokens">]>>;
  seedField: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"seed">, z.ZodLiteral<"random_seed">]>>;
  emitsDsmlToolCalls: z.ZodOptional<z.ZodBoolean>;
  requiresTypedUnionBranches: z.ZodOptional<z.ZodBoolean>;
  requiresNonEmptyUserOrAssistantMessage: z.ZodOptional<z.ZodBoolean>;
  thinkingFormat: z.ZodOptional<z.ZodEnum<{
    deepseek: "deepseek";
    openai: "openai";
    openrouter: "openrouter";
    qwen: "qwen";
    "qwen-chat-template": "qwen-chat-template";
    together: "together";
    zai: "zai";
  }>>;
  requiresToolResultName: z.ZodOptional<z.ZodBoolean>;
  requiresAssistantAfterToolResult: z.ZodOptional<z.ZodBoolean>;
  requiresThinkingAsText: z.ZodOptional<z.ZodBoolean>;
  requiresReasoningContentOnAssistantMessages: z.ZodOptional<z.ZodBoolean>;
  toolSchemaProfile: z.ZodOptional<z.ZodString>;
  unsupportedToolSchemaKeywords: z.ZodOptional<z.ZodArray<z.ZodString>>;
  toolCallArgumentsEncoding: z.ZodOptional<z.ZodString>;
  requiresOpenAiAnthropicToolPayload: z.ZodOptional<z.ZodBoolean>;
  openRouterRouting: z.ZodOptional<z.ZodObject<{
    allow_fallbacks: z.ZodOptional<z.ZodBoolean>;
    require_parameters: z.ZodOptional<z.ZodBoolean>;
    data_collection: z.ZodOptional<z.ZodEnum<{
      allow: "allow";
      deny: "deny";
    }>>;
    zdr: z.ZodOptional<z.ZodBoolean>;
    enforce_distillable_text: z.ZodOptional<z.ZodBoolean>;
    order: z.ZodOptional<z.ZodArray<z.ZodString>>;
    only: z.ZodOptional<z.ZodArray<z.ZodString>>;
    ignore: z.ZodOptional<z.ZodArray<z.ZodString>>;
    quantizations: z.ZodOptional<z.ZodArray<z.ZodString>>;
    sort: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
      by: z.ZodOptional<z.ZodString>;
      partition: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>]>>;
    max_price: z.ZodOptional<z.ZodObject<{
      prompt: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
      completion: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
      image: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
      audio: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
      request: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
    }, z.core.$strict>>;
    preferred_min_throughput: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
      p50: z.ZodOptional<z.ZodNumber>;
      p75: z.ZodOptional<z.ZodNumber>;
      p90: z.ZodOptional<z.ZodNumber>;
      p99: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>]>>;
    preferred_max_latency: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
      p50: z.ZodOptional<z.ZodNumber>;
      p75: z.ZodOptional<z.ZodNumber>;
      p90: z.ZodOptional<z.ZodNumber>;
      p99: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>]>>;
  }, z.core.$strict>>;
  vercelGatewayRouting: z.ZodOptional<z.ZodObject<{
    only: z.ZodOptional<z.ZodArray<z.ZodString>>;
    order: z.ZodOptional<z.ZodArray<z.ZodString>>;
  }, z.core.$strict>>;
  zaiToolStream: z.ZodOptional<z.ZodBoolean>;
  cacheControlFormat: z.ZodOptional<z.ZodLiteral<"anthropic">>;
  cacheControlSystemOnly: z.ZodOptional<z.ZodBoolean>;
  cacheControlSharedSystem: z.ZodOptional<z.ZodBoolean>;
  sendSessionAffinityHeaders: z.ZodOptional<z.ZodBoolean>;
  sendSessionIdHeader: z.ZodOptional<z.ZodBoolean>;
  supportsEagerToolInputStreaming: z.ZodOptional<z.ZodBoolean>;
  supportsLongCacheRetention: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strict>>;
type ModelCompatConfig = Omit<NonNullable<z.input<typeof ModelCompatSchema>>, "openRouterRouting" | "vercelGatewayRouting"> & Pick<OpenAICompletionsCompat, "openRouterRouting" | "vercelGatewayRouting">;
declare const MODEL_APIS: readonly ["openai-completions", "openai-responses", "openai-chatgpt-responses", "anthropic-messages", "google-generative-ai", "google-interactions", "google-vertex", "github-copilot", "bedrock-converse-stream", "ollama", "pi-messages", "azure-openai-responses"];
type ModelApi = (typeof MODEL_APIS)[number];
type ModelsSchemaInput = NonNullable<z.input<typeof ModelsConfigSchema>>;
type ModelProviderSchemaInput = NonNullable<ModelsSchemaInput["providers"]>[string];
type ModelDefinitionSchemaInput = NonNullable<ModelProviderSchemaInput["models"]>[number];
type ModelMediaInputConfig = ModelDataMediaInputConfig;
type ModelProviderAuthMode = NonNullable<ModelProviderSchemaInput["auth"]>;
type ModelProviderLocalServiceConfig = NonNullable<ModelProviderSchemaInput["localService"]>;
type ModelDefinitionConfig = Omit<ModelDefinitionSchemaInput, "reasoning" | "input" | "cost" | "maxTokens" | "agentRuntime" | "mediaInput" | "compat"> & {
  inference?: ModelInferenceCapabilities;
  parameterCount?: number;
  family?: string;
  reasoning: boolean;
  input: NonNullable<ModelDefinitionSchemaInput["input"]>;
  cost: RawModelCostConfig;
  maxTokens: number;
  agentRuntime?: AgentRuntimePolicyConfig;
  compat?: ModelCompatConfig;
  mediaInput?: ModelMediaInputConfig;
  catalogReasoningEfforts?: boolean;
};
type ModelProviderConfig = Omit<ModelProviderSchemaInput, "baseUrl" | "models" | "apiKey" | "headers" | "request" | "agentRuntime"> & {
  baseUrl: string;
  apiKey?: SecretInput;
  headers?: Record<string, SecretInput>;
  request?: ConfiguredModelProviderRequest;
  agentRuntime?: AgentRuntimePolicyConfig;
  models: ModelDefinitionConfig[];
};
type ModelProviderDeclarationConfig = ModelProviderConfig;
type ModelProviderConfigInput = Partial<ModelProviderConfig>;
type ModelsConfig = Omit<ModelsSchemaInput, "providers"> & {
  providers?: Record<string, ModelProviderConfig>;
};
export { AgentRuntimePolicyConfig as C, ModelInferenceCapabilitiesSchema as S, UnifiedModelCatalogKind as _, ModelProviderDeclarationConfig as a, ModelDecisionCapabilities as b, ModelApi as c, ModelCatalogCompatConfig as d, ModelCatalogContextWindowOption as f, UnifiedModelCatalogEntry as g, ModelCatalogStatus as h, ModelProviderConfigInput as i, ModelCompatConfig as l, ModelCatalogProvider as m, ModelProviderAuthMode as n, ModelProviderLocalServiceConfig as o, ModelCatalogCost as p, ModelProviderConfig as r, ModelsConfig as s, ModelDefinitionConfig as t, ModelCatalog as u, UnifiedModelCatalogSource as v, AgentSandboxConfig as w, ModelInferenceCapabilities as x, DecisionAnswerCapabilities as y };