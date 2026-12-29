import { a as ModelProviderDeclarationConfig, t as ModelDefinitionConfig } from "../../types.models-Ddzi36YQ.js";
import { r as OpenClawConfig } from "../../types.openclaw-aZt8pS9q.js";
import "../../provider-model-shared-Bzre47oW.js";
import "../../config-contracts-BcohV1Cu.js";
import "../../provider-onboard-CXXIDGWl.js";
export declare function buildMinimaxProvider(env?: NodeJS.ProcessEnv): ModelProviderDeclarationConfig;
export declare const DEFAULT_MINIMAX_BASE_URL = "https://api.minimax.io/v1";
export declare const MINIMAX_API_BASE_URL = "https://api.minimax.io/anthropic";
export declare const MINIMAX_CN_API_BASE_URL = "https://api.minimaxi.com/anthropic";
export declare const MINIMAX_HOSTED_MODEL_ID = "MiniMax-M3";
export declare const MINIMAX_HOSTED_MODEL_REF = "minimax/MiniMax-M3";
export declare const MINIMAX_API_COST: {
  input: number;
  output: number;
  cacheRead: number;
  cacheWrite: number;
};
export declare const MINIMAX_HOSTED_COST: {
  input: number;
  output: number;
  cacheRead: number;
  cacheWrite: number;
};
export declare const MINIMAX_LM_STUDIO_COST: {
  input: number;
  output: number;
  cacheRead: number;
  cacheWrite: number;
};
type MinimaxTextModelDefinition = Omit<ModelDefinitionConfig, "input"> & {
  input: Array<"text" | "image">;
};
export declare function buildMinimaxModelDefinition(params: {
  id: string;
  name?: string;
  reasoning?: boolean;
  cost: ModelDefinitionConfig["cost"];
  contextWindow: number;
  maxTokens: number;
}): MinimaxTextModelDefinition;
export declare function buildMinimaxApiModelDefinition(modelId: string): MinimaxTextModelDefinition;
export declare const MINIMAX_DEFAULT_MODEL_ID = "MiniMax-M3";
export declare const MINIMAX_DEFAULT_MODEL_REF = "minimax/MiniMax-M3";
export declare const MINIMAX_TEXT_MODEL_ORDER: readonly ["MiniMax-M4", "MiniMax-M3", "MiniMax-M3.1-Flash", "MiniMax-M3.1-Flash-Preview"];
export declare const MINIMAX_TEXT_MODEL_CATALOG: {
  readonly "MiniMax-M4": {
    readonly reasoning: true;
    readonly input: readonly ["text", "image"];
    readonly contextWindow: 1000000;
    readonly name: "MiniMax M4";
    readonly maxTokens: 131072;
    readonly compat: {
      readonly codeMode: "preferred";
      readonly supportsTemperature: false;
      readonly thinkingLevels: ("high" | "low" | "max" | "medium" | "xhigh")[];
      readonly supportedReasoningEfforts: ("high" | "low" | "max" | "medium" | "xhigh")[];
      readonly defaultThinkingLevel: "max";
    };
  };
  readonly "MiniMax-M3.1-Flash": {
    readonly reasoning: true;
    readonly input: readonly ["text", "image"];
    readonly contextWindow: 1000000;
    readonly compat: {
      readonly codeMode: "preferred";
      readonly supportsTemperature: false;
    };
    readonly name: "MiniMax M3.1 Flash";
  };
  readonly "DeepSeek-Flash": {
    readonly name: "DeepSeek Flash";
    readonly reasoning: true;
    readonly input: readonly ["text", "image"];
    readonly contextWindow: 1000000;
    readonly maxTokens: 393216;
  };
  readonly "MiniMax-M3.1-Flash-Preview": {
    readonly reasoning: true;
    readonly input: readonly ["text", "image"];
    readonly contextWindow: 1000000;
    readonly compat: {
      readonly codeMode: "preferred";
      readonly supportsTemperature: false;
    };
    readonly name: "MiniMax M3.1 Flash Preview";
  };
  readonly "MiniMax-M3": {
    readonly reasoning: true;
    readonly input: readonly ["text", "image"];
    readonly contextWindow: 1000000;
    readonly compat: {
      readonly codeMode: "preferred";
      readonly supportsTemperature: false;
    };
    readonly name: "MiniMax M3";
  };
};
export declare const MINIMAX_TEXT_MODEL_REFS: string[];
export declare function isMiniMaxModernModelId(modelId: string): boolean;
export declare const applyMinimaxApiProviderConfig: (cfg: OpenClawConfig, modelId?: string) => OpenClawConfig;
export declare const applyMinimaxApiConfig: (cfg: OpenClawConfig, modelId?: string) => OpenClawConfig;
export declare const applyMinimaxApiProviderConfigCn: (cfg: OpenClawConfig, modelId?: string) => OpenClawConfig;
export declare const applyMinimaxApiConfigCn: (cfg: OpenClawConfig, modelId?: string) => OpenClawConfig;
export {};