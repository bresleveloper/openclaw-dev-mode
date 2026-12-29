import { a as ModelProviderDeclarationConfig, l as ModelCompatConfig, t as ModelDefinitionConfig } from "../../types.models-Ddzi36YQ.js";
import { r as OpenClawConfig } from "../../types.openclaw-aZt8pS9q.js";
import { f as Model, t as Api } from "../../types-D14YIUEK.js";
import "../../provider-model-shared-Bzre47oW.js";
import "../../provider-catalog-live-runtime-BHNoi3z7.js";
import "../../provider-onboard-CXXIDGWl.js";
import "../../image-generation-B3SKF3oA.js";
import "../../index-Cxuh4m5p.js";
import { qc as ProviderResolveDynamicModelContext, xT as ProviderRuntimeModel, zO as ImageGenerationProvider } from "../../config-contracts-BcohV1Cu.js";
export declare function normalizeXaiModelId(id: string): string;
export declare const XAI_TOOL_SCHEMA_PROFILE: string;
export declare const HTML_ENTITY_TOOL_CALL_ARGUMENTS_ENCODING: "html-entities";
export declare function applyXaiModelCompat<T extends {
  compat?: ModelCompatConfig;
}>(model: T): T;
export declare function buildXaiProvider(api?: ModelProviderDeclarationConfig["api"], authMode?: "oauth" | "token"): ModelProviderDeclarationConfig;
export declare const XAI_DEFAULT_MODEL_REF = "xai/grok-4.7";
export declare function applyXaiProviderConfig(cfg: OpenClawConfig): OpenClawConfig;
export declare function applyXaiConfig(cfg: OpenClawConfig): OpenClawConfig;
export declare function buildXaiImageGenerationProvider(): ImageGenerationProvider;
export declare const XAI_BASE_URL: string;
export declare const XAI_DEFAULT_IMAGE_MODEL = "grok-imagine-image";
export declare const XAI_IMAGE_MODELS: readonly ["grok-imagine-image", "grok-imagine-image-2.0", "grok-imagine-image-quality"];
export declare const XAI_DEFAULT_CONTEXT_WINDOW = 1000000;
export declare const XAI_DEFAULT_MAX_TOKENS = 64000;
export declare const XAI_DEFAULT_MODEL_ID = "grok-4.7";
export declare function resolveXaiCatalogEntry(modelId: string): ModelDefinitionConfig | undefined;
export declare function buildXaiModelDefinition(): ModelDefinitionConfig;
export declare function buildXaiCatalogModels(): ModelDefinitionConfig[];
export declare function isModernXaiModel(modelId: string): boolean;
export declare function resolveXaiForwardCompatModel(params: {
  providerId: string;
  ctx: ProviderResolveDynamicModelContext;
}): (Model<Api> & {
  compat: ModelCompatConfig;
  thinkingLevelMap: Partial<Record<"high" | "low" | "medium" | "minimal" | "off" | "xhigh", string | null>>;
}) | undefined;
type XaiRuntimeModelCompat = Pick<ProviderRuntimeModel, "id" | "reasoning"> & Partial<Pick<ProviderRuntimeModel, "api" | "baseUrl" | "compat">> & {
  thinkingLevelMap?: XaiThinkingLevelMap;
};
type XaiThinkingLevelMap = Partial<Record<"off" | "minimal" | "low" | "medium" | "high" | "xhigh", string | null>>;
export declare function applyXaiRuntimeModelCompat<T extends XaiRuntimeModelCompat>(model: T): T & {
  compat: ModelCompatConfig;
  thinkingLevelMap: XaiThinkingLevelMap;
};
export declare function resolveXaiTransport(params: {
  provider: string;
  api?: unknown;
  baseUrl?: unknown;
}): {
  api: "openai-responses";
  baseUrl?: string;
} | undefined;
export {};