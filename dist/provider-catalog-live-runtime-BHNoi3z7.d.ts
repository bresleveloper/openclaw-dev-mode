import { a as ModelProviderDeclarationConfig, t as ModelDefinitionConfig } from "./types.models-Ddzi36YQ.js";
import "./bundled-model-identity-facts-OQTgMZK_.js";
import "./provider-model-types-Bo3qVVDV.js";
import { A as LookupFn, N as SsrFPolicy } from "./web-media-Cje1wGde.js";
import { Yu as fetchWithSsrFGuard } from "./config-contracts-BcohV1Cu.js";
import "./agent-runtime-Da_kvGuY.js";
import "./types.openclaw-aZt8pS9q.js";
import "./provider-catalog-live-normalize.internal-l4_80Mjt.js";
import "./provider-model-shared-Bzre47oW.js";
import "./ssrf-runtime-dvERPHVE.js";
import "./provider-catalog-shared-CU1ySexn.js";
import "./model-catalog.types-DL88v2Hz.js";
type LiveModelCatalogFetchGuard = typeof fetchWithSsrFGuard;
type LiveModelCatalogHeaderContext = {
  apiKey?: string;
  discoveryApiKey?: string;
};
type FetchLiveProviderModelIdsParams = {
  providerId: string;
  endpoint: string;
  apiKey?: string;
  discoveryApiKey?: string;
  fetchGuard?: LiveModelCatalogFetchGuard;
  signal?: AbortSignal;
  timeoutMs?: number;
  auditContext?: string;
  policy?: SsrFPolicy;
  lookupFn?: LookupFn;
  requireHttps?: boolean;
  readRows?: (body: unknown) => readonly unknown[];
  readModelId?: (row: unknown) => string | undefined;
  buildRequestHeaders?: (ctx: LiveModelCatalogHeaderContext) => HeadersInit;
};
type FetchLiveProviderModelRowsParams = Omit<FetchLiveProviderModelIdsParams, "readModelId">;
type LiveModelRowProjection<T extends ModelDefinitionConfig = ModelDefinitionConfig> = (rows: readonly unknown[], fallback: ModelProviderDeclarationConfig) => readonly T[];
type OpenAICompatibleModelDiscoveryOptions = {
  authentication?: "none";
  endpointUrl?: {
    url: string;
    requireBaseUrl: string;
  };
  endpointPath?: string;
  readRows?: FetchLiveProviderModelRowsParams["readRows"];
  projectRows?: LiveModelRowProjection;
  timeoutMs?: number;
  ttlMs?: number;
  buildRequestHeaders?: FetchLiveProviderModelRowsParams["buildRequestHeaders"];
  acceptUnknownModel?: (params: {
    id: string;
    record: Record<string, unknown>;
  }) => boolean;
  unknownModelChatEvidence?: "unlikely";
};
export { OpenAICompatibleModelDiscoveryOptions as t };