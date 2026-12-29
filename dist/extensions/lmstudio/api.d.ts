import { C as LMSTUDIO_DEFAULT_MODEL_ID, D as LMSTUDIO_MODEL_PLACEHOLDER, E as LMSTUDIO_LOCAL_API_KEY_PLACEHOLDER, O as LMSTUDIO_PROVIDER_ID, S as LMSTUDIO_DEFAULT_LOAD_CONTEXT_LENGTH, T as LMSTUDIO_DOCKER_HOST_INFERENCE_BASE_URL, _ as resolveLoadedContextWindow, a as resolveLmstudioRuntimeApiKey, b as LMSTUDIO_DEFAULT_EMBEDDING_MODEL, c as buildLmstudioModelName, d as normalizeLmstudioConfiguredCatalogEntries, f as normalizeLmstudioProviderConfig, g as resolveLmstudioServerBase, h as resolveLmstudioReasoningCompat, i as resolveLmstudioRequestContext, k as LMSTUDIO_PROVIDER_LABEL, l as mapLmstudioWireEntry, m as resolveLmstudioReasoningCapability, n as resolveLmstudioConfiguredApiKey, o as LmstudioModelBase, p as resolveLmstudioInferenceBase, r as resolveLmstudioProviderHeaders, s as LmstudioModelWire, t as buildLmstudioAuthHeaders, u as mapLmstudioWireModelsToConfig, v as LMSTUDIO_DEFAULT_API_KEY_ENV_VAR, w as LMSTUDIO_DOCKER_HOST_BASE_URL, x as LMSTUDIO_DEFAULT_INFERENCE_BASE_URL, y as LMSTUDIO_DEFAULT_BASE_URL } from "../../runtime-Ckk2BcZu.js";
import { $A as WizardPrompter, Eb as ProviderCatalogResult, Hc as ProviderPrepareDynamicModelContext, Tb as ProviderCatalogContext, el as ProviderAppGuidedSetupContext, il as ProviderAuthResult, rl as ProviderAuthMethodNonInteractiveContext, tD as SecretInputMode, xT as ProviderRuntimeModel } from "../../config-contracts-BcohV1Cu.js";
import "../../provider-auth-56RfyuSX.js";
import { r as OpenClawConfig } from "../../types.openclaw-aZt8pS9q.js";
import "../../provider-catalog-shared-CU1ySexn.js";
import { a as ModelProviderDeclarationConfig } from "../../types.models-Ddzi36YQ.js";
import "../../provider-catalog-live-normalize.internal-l4_80Mjt.js";
import "../../provider-model-shared-Bzre47oW.js";
import "../../setup-B6i4YL_C.js";
type ProviderPromptText = (params: {
  message: string;
  initialValue?: string;
  placeholder?: string;
  validate?: (value: string | undefined) => string | undefined;
}) => Promise<string | undefined>;
type ProviderPromptNote = (message: string, title?: string) => Promise<void> | void;
export declare function discoverLmstudioProvider(ctx: ProviderCatalogContext): Promise<{
  provider: ModelProviderDeclarationConfig;
} | null>;
export declare function discoverLmstudioProvider(ctx: ProviderCatalogContext, options: {
  discoveryMode: "strict";
}): Promise<ProviderCatalogResult>;
export declare function prepareAppGuidedLmstudioSetup(ctx: ProviderAppGuidedSetupContext & {
  modelRef?: string;
}): Promise<ProviderAuthResult | null>;
export declare function detectAppGuidedLmstudioAvailability(ctx: ProviderAppGuidedSetupContext): Promise<boolean>;
export declare function promptAndConfigureLmstudioInteractive(params: {
  config: OpenClawConfig;
  agentDir?: string;
  workspaceDir?: string;
  prompter?: WizardPrompter;
  secretInputMode?: SecretInputMode;
  allowSecretRefPrompt?: boolean;
  isRemote?: boolean;
  signal?: AbortSignal;
  suppliedApiKey?: string;
  requestedModelId?: string;
  promptText?: ProviderPromptText;
  note?: ProviderPromptNote;
}): Promise<ProviderAuthResult>;
export declare function configureLmstudioNonInteractive(ctx: ProviderAuthMethodNonInteractiveContext): Promise<OpenClawConfig | null>;
export declare function prepareLmstudioDynamicModel(ctx: ProviderPrepareDynamicModelContext): Promise<ProviderRuntimeModel | undefined>;
export { LMSTUDIO_DEFAULT_API_KEY_ENV_VAR, LMSTUDIO_DEFAULT_BASE_URL, LMSTUDIO_DEFAULT_EMBEDDING_MODEL, LMSTUDIO_DEFAULT_INFERENCE_BASE_URL, LMSTUDIO_DEFAULT_LOAD_CONTEXT_LENGTH, LMSTUDIO_DEFAULT_MODEL_ID, LMSTUDIO_DOCKER_HOST_BASE_URL, LMSTUDIO_DOCKER_HOST_INFERENCE_BASE_URL, LMSTUDIO_LOCAL_API_KEY_PLACEHOLDER, LMSTUDIO_MODEL_PLACEHOLDER, LMSTUDIO_PROVIDER_ID, LMSTUDIO_PROVIDER_LABEL, type LmstudioModelBase, type LmstudioModelWire, buildLmstudioAuthHeaders, buildLmstudioModelName, mapLmstudioWireEntry, mapLmstudioWireModelsToConfig, normalizeLmstudioConfiguredCatalogEntries, normalizeLmstudioProviderConfig, resolveLmstudioConfiguredApiKey, resolveLmstudioInferenceBase, resolveLmstudioProviderHeaders, resolveLmstudioReasoningCapability, resolveLmstudioReasoningCompat, resolveLmstudioRequestContext, resolveLmstudioRuntimeApiKey, resolveLmstudioServerBase, resolveLoadedContextWindow };