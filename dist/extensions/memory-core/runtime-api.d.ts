import "../../embedding-providers-CbGZczxk.js";
import "../../memory-core-host-engine-foundation-BG2-Ds53.js";
import "../../memory-core-host-engine-storage-B3o9vYTU.js";
import "../../memory-core-host-runtime-files-CtuKk9qr.js";
import "../../database-engine-worker-runtime-CQx-ZXhZ.js";
import { BO as OpenKeyedStoreOptions, KO as PluginStateKeyedStore, _T as MemorySearchManager, aT as MemoryEmbeddingProviderCreateResult, fT as MemoryEmbeddingProvider, gT as MemoryCliSearchParams, hT as AcquireConfiguredProviderLocalService, iT as MemoryEmbeddingProviderCreateOptions, lT as MemoryPluginRuntime, pT as MemoryEmbeddingProviderRuntime, rT as MemoryEmbeddingProviderAdapter, xE as ConversationRecallContext } from "../../config-contracts-BcohV1Cu.js";
import "../../kysely-sync-oa82lq4V.js";
import "../../workspace-files-XBGSK079.js";
import { r as OpenClawConfig$1 } from "../../types.openclaw-aZt8pS9q.js";
import "../../setup-B6i4YL_C.js";
import "../../plugin-state-runtime-zYxuVoB8.js";
import { d as MemorySearchResult, o as MemoryExtraPath, r as MemoryCliSearchResult } from "../../host-hook-json-e79vApQG.js";
import { Kysely } from "kysely";
import { DatabaseSync } from "node:sqlite";
import { Command } from "commander";
type DmScope = "main" | "per-peer" | "per-channel-peer" | "per-account-channel-peer";
type MemoryCitationsMode = "auto" | "on" | "off";
type MemoryConfig = {
  citations?: MemoryCitationsMode;
  search?: MemorySearchConfig;
};
type MemorySearchConfig = {
  enabled?: boolean;
  rememberAcrossConversations?: boolean;
  extraPaths?: MemoryExtraPath[];
};
type AgentContextLimitsConfig = {
  memoryGetMaxChars?: number;
};
type SecretInput = string | {
  source: string;
  provider: string;
  id: string;
};
type AgentConfig = {
  workspace?: string;
  memory?: {
    search?: MemorySearchConfig;
  };
  contextLimits?: AgentContextLimitsConfig;
};
type OpenClawConfig = {
  agents?: {
    ownership?: "explicit";
    defaults?: {
      workspace?: string;
      contextLimits?: AgentContextLimitsConfig;
    };
    entries?: Record<string, AgentConfig>;
  };
  session?: {
    dmScope?: DmScope;
  };
  bindings?: unknown[];
  memory?: MemoryConfig;
  models?: {
    providers?: Record<string, {
      api?: string;
      baseUrl?: string;
      headers?: Record<string, SecretInput>;
    }>;
  };
};
type ResolvedMemoryBackendConfig = {
  backend: "builtin";
  citations: MemoryCitationsMode;
};
declare function resolveMemoryBackendConfig(params: {
  cfg: OpenClawConfig;
  agentId: string;
}): ResolvedMemoryBackendConfig;
type ReloadChange = Parameters<NonNullable<MemoryPluginRuntime["prepareReload"]>>[0];
type ReloadHandle = ReturnType<NonNullable<MemoryPluginRuntime["prepareReload"]>>;
type MemoryReloadState = {
  retireRuntime: boolean;
  adapters: Set<MemoryEmbeddingProviderAdapter>;
};
type MemoryManagerLifecycle = {
  gatewaySignal?: AbortSignal;
  reload?: MemoryReloadState;
  prepare?: (reload: MemoryReloadState) => ReloadHandle["drain"];
};
declare function prepareMemoryManagerReload(change: ReloadChange, lifecycle?: MemoryManagerLifecycle): ReloadHandle;
type ProviderFactory = () => Promise<MemoryEmbeddingProviderCreateResult>;
type MemoryManagerProviderFactory = (adapter: MemoryEmbeddingProviderAdapter, create: ProviderFactory) => Promise<MemoryEmbeddingProviderCreateResult>;
type EmbeddingProviderResult = {
  provider: MemoryEmbeddingProvider | null;
  requestedProvider: string;
  fallbackFrom?: string;
  fallbackReason?: string;
  providerUnavailableReason?: string;
  runtime?: MemoryEmbeddingProviderRuntime;
};
type CreateEmbeddingProviderOptions = Omit<MemoryEmbeddingProviderCreateOptions, "dimensions"> & {
  provider: string;
  fallback: string;
  outputDimensionality?: number;
  createProvider?: MemoryManagerProviderFactory;
  signal?: AbortSignal;
};
export declare function createEmbeddingProvider(options: CreateEmbeddingProviderOptions): Promise<EmbeddingProviderResult>;
type MemoryCoreOpenKeyedStore = <T>(options: OpenKeyedStoreOptions) => PluginStateKeyedStore<T>;
export declare const configureMemoryCoreState: (next: MemoryCoreOpenKeyedStore) => void;
type MemoryCoreRuntimeHost = {
  acquireLocalService?: AcquireConfiguredProviderLocalService;
  openKeyedStore?: MemoryCoreOpenKeyedStore;
  runInBackgroundContext?: <T>(run: () => T) => T;
};
declare function closeAllMemorySearchManagers(): Promise<void>;
type MemorySearchManagerPurpose = "default" | "status" | "cli";
type MemorySearchManagerParams = {
  cfg: OpenClawConfig$1;
  agentId: string;
  purpose?: MemorySearchManagerPurpose;
  inspectSources?: boolean;
  signal?: AbortSignal;
  acquireLocalService?: AcquireConfiguredProviderLocalService;
  runInBackgroundContext?: MemoryCoreRuntimeHost["runInBackgroundContext"];
};
type MemorySearchManagerResult = {
  manager: MemorySearchManager | null;
  error?: string;
  code?: string;
  debug: {
    backend: "builtin";
    purpose: MemorySearchManagerPurpose;
    managerMs: number;
  };
};
export declare function getMemorySearchManager(params: MemorySearchManagerParams): Promise<MemorySearchManagerResult>;
declare function closeMemorySearchManager(params: {
  cfg: OpenClawConfig$1;
  agentId: string;
}): Promise<void>;
export declare function registerMemoryCli(program: Command, hostOptions?: MemoryCoreRuntimeHost): void;
export declare function createMemoryRuntime(host: MemoryCoreRuntimeHost): {
  searchForCli(params: MemoryCliSearchParams): Promise<MemoryCliSearchResult>;
  prepareReload: typeof prepareMemoryManagerReload;
  getMemorySearchManager(params: {
    cfg: OpenClawConfig$1;
    agentId: string;
    purpose?: "default" | "status" | "cli";
    inspectSources?: boolean;
  }): Promise<{
    manager: MemorySearchManager | null;
    error?: string;
    code?: string;
    debug: {
      backend: "builtin";
      purpose: "cli" | "default" | "status";
      managerMs: number;
    };
  }>;
  resolveMemoryBackendConfig: typeof resolveMemoryBackendConfig;
  authorizeSearchHits(params: {
    cfg: OpenClawConfig$1;
    agentId: string;
    requesterSessionKey: string | undefined;
    sandboxed: boolean;
    hits: MemorySearchResult[];
    trustedAgentScope?: boolean;
    conversationRecall?: ConversationRecallContext;
  }): Promise<MemorySearchResult[]>;
  closeAllMemorySearchManagers: typeof closeAllMemorySearchManagers;
  closeMemorySearchManager: typeof closeMemorySearchManager;
};
type Tone = "ok" | "warn" | "muted";
export declare function resolveMemoryVectorState(vector: {
  enabled: boolean;
  available?: boolean;
}): {
  tone: Tone;
  state: "ready" | "unavailable" | "disabled" | "unknown";
};
export declare function resolveMemoryFtsState(fts: {
  enabled: boolean;
  available: boolean;
}): {
  tone: Tone;
  state: "ready" | "unavailable" | "disabled";
};
export declare function resolveMemoryCacheSummary(cache: {
  enabled: boolean;
  entries?: number;
}): {
  tone: Tone;
  text: string;
};
export declare function hasConfiguredMemorySecretInput(value: unknown): boolean;
export type { Tone };