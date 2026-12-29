import { r as OpenClawConfig } from "../../types.openclaw-aZt8pS9q.js";
import { c as MemoryProviderStatus, g as MemorySyncProgressUpdate } from "../../host-hook-json-e79vApQG.js";
import "../../config-contracts-BcohV1Cu.js";
import "../../memory-core-host-engine-foundation-BG2-Ds53.js";
import { t as MemoryEmbeddingProbeResult } from "../../memory-core-host-engine-storage-B3o9vYTU.js";
import { t as filterMemorySearchHitsBySessionVisibility } from "../../session-search-visibility-Cb2fd8OT.js";
import { c as HealthCheck, d as HealthFinding } from "../../health-B1agmbnL.js";
export declare function prewarmMemorySearchWorker(cfg: OpenClawConfig): Promise<void>;
export declare function captureMemoryRebuildNotice(status: MemoryProviderStatus): () => string | undefined;
export declare function inspectMemoryIndexPresence(databasePath: string, agentId?: string): Promise<boolean>;
type ProviderFailure = {
  provider: string;
  reason: string;
  requirement?: string;
  fixHint?: string;
};
type InspectConfiguredProvider = (params: {
  config: OpenClawConfig;
  agentId: string;
  env: NodeJS.ProcessEnv;
}) => Promise<ProviderFailure | null>;
declare function collectVectorProviderFindings(params: {
  config: OpenClawConfig;
  env: NodeJS.ProcessEnv;
  stateDir: string;
  shouldInspectAgent: (agentId: string) => boolean;
}, inspectProvider: InspectConfiguredProvider): Promise<HealthFinding[]>;
export declare const MEMORY_MANAGED_LOCAL_EMBEDDING_SETUP_CHECK_ID = "memory-core/managed-local-embedding-setup";
export declare const pluginStateIsolatedDoctorCheckIds: readonly ["memory-core/managed-local-embedding-setup"];
type InspectManagedLocalEmbeddingSetup = (params: {
  config: Parameters<typeof collectVectorProviderFindings>[0]["config"];
  env: NodeJS.ProcessEnv;
  agentId: string;
  provider: string;
}) => ProviderFailure | null | undefined | Promise<ProviderFailure | null | undefined>;
type MemoryCoreDoctorRegistrationHost = {
  registerHealthCheck: (check: HealthCheck) => void;
  getHealthCheck: (id: string) => HealthCheck | undefined;
  inspectEmbeddingProviderSetup: InspectManagedLocalEmbeddingSetup;
  memoryCoreActive: boolean;
};
export declare function registerMemoryCoreDoctorChecks(host: MemoryCoreDoctorRegistrationHost): void;
export declare const MISSING_LOCAL_MEMORY_EMBEDDING_PROVIDER_MESSAGE: string;
export { type MemoryEmbeddingProbeResult, type MemoryProviderStatus, type MemorySyncProgressUpdate, type OpenClawConfig, filterMemorySearchHitsBySessionVisibility };