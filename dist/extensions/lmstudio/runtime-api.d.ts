import { t as ModelDefinitionConfig } from "../../types.models-Ddzi36YQ.js";
import { N as SsrFPolicy } from "../../web-media-Cje1wGde.js";
import { C as LMSTUDIO_DEFAULT_MODEL_ID, D as LMSTUDIO_MODEL_PLACEHOLDER, E as LMSTUDIO_LOCAL_API_KEY_PLACEHOLDER, O as LMSTUDIO_PROVIDER_ID, S as LMSTUDIO_DEFAULT_LOAD_CONTEXT_LENGTH, _ as resolveLoadedContextWindow, a as resolveLmstudioRuntimeApiKey, b as LMSTUDIO_DEFAULT_EMBEDDING_MODEL, f as normalizeLmstudioProviderConfig, g as resolveLmstudioServerBase, i as resolveLmstudioRequestContext, k as LMSTUDIO_PROVIDER_LABEL, l as mapLmstudioWireEntry, m as resolveLmstudioReasoningCapability, n as resolveLmstudioConfiguredApiKey, o as LmstudioModelBase, p as resolveLmstudioInferenceBase, r as resolveLmstudioProviderHeaders, s as LmstudioModelWire, t as buildLmstudioAuthHeaders, u as mapLmstudioWireModelsToConfig, v as LMSTUDIO_DEFAULT_API_KEY_ENV_VAR, x as LMSTUDIO_DEFAULT_INFERENCE_BASE_URL, y as LMSTUDIO_DEFAULT_BASE_URL } from "../../runtime-Ckk2BcZu.js";
import "../../provider-model-shared-Bzre47oW.js";
import "../../ssrf-runtime-dvERPHVE.js";
export declare function fetchLmstudioModels(params: {
  baseUrl?: string;
  apiKey?: string;
  headers?: Record<string, string>;
  ssrfPolicy?: SsrFPolicy;
  timeoutMs?: number;
  signal?: AbortSignal;
  fetchImpl?: typeof fetch;
}): Promise<{
  reachable: boolean;
  status?: number;
  models: LmstudioModelWire[];
  invalidModelList?: boolean;
  error?: unknown;
}>;
export declare function discoverLmstudioModels(params: {
  onListedModels?: (models: LmstudioModelWire[]) => void;
  modelKey?: string;
  baseUrl: string;
  apiKey: string;
  headers?: Record<string, string>;
  quiet: boolean;
  discoveryMode?: "strict";
  fetchImpl?: typeof fetch;
}): Promise<ModelDefinitionConfig[]>;
type LmstudioModelLoadParams = {
  baseUrl?: string;
  apiKey?: string;
  headers?: Record<string, string>;
  ssrfPolicy?: SsrFPolicy;
  modelKey: string;
  preferredInstanceId?: string;
  requestedContextLength?: number;
  timeoutMs?: number;
  signal?: AbortSignal;
  fetchImpl?: typeof fetch;
};
export declare function ensureLmstudioModelLoaded(params: LmstudioModelLoadParams): Promise<string>;
export { LMSTUDIO_DEFAULT_API_KEY_ENV_VAR, LMSTUDIO_DEFAULT_BASE_URL, LMSTUDIO_DEFAULT_EMBEDDING_MODEL, LMSTUDIO_DEFAULT_INFERENCE_BASE_URL, LMSTUDIO_DEFAULT_LOAD_CONTEXT_LENGTH, LMSTUDIO_DEFAULT_MODEL_ID, LMSTUDIO_LOCAL_API_KEY_PLACEHOLDER, LMSTUDIO_MODEL_PLACEHOLDER, LMSTUDIO_PROVIDER_ID, LMSTUDIO_PROVIDER_LABEL, type LmstudioModelBase, type LmstudioModelWire, buildLmstudioAuthHeaders, mapLmstudioWireEntry, mapLmstudioWireModelsToConfig, normalizeLmstudioProviderConfig, resolveLmstudioConfiguredApiKey, resolveLmstudioInferenceBase, resolveLmstudioProviderHeaders, resolveLmstudioReasoningCapability, resolveLmstudioRequestContext, resolveLmstudioRuntimeApiKey, resolveLmstudioServerBase, resolveLoadedContextWindow };