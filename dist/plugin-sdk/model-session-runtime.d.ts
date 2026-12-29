import { Gn as prepareAuthProfileProvider, PS as AgentModelPrimaryWriteTarget, Ud as resolveSessionModelRef, hg as ModelVisibilityPolicy, kM as PluginMetadataSnapshot, n as SessionEntry, t as InternalSessionEntry } from "../config-contracts-BcohV1Cu.js";
import { t as ModelCatalogEntry } from "../model-catalog.types-DL88v2Hz.js";
import { r as OpenClawConfig } from "../types.openclaw-aZt8pS9q.js";
import { D as ThinkLevel } from "../commands-registry-CK50AXSL.js";
import "../types-DL8oiY2y.js";
import "../provider-request-config.types-DvRbrDyG.js";
type StickyModelSelectionDispatchOutcome = "requested" | "skipped-immutable";
type SessionModelSelectionRequest = {
  provider: string;
  model: string;
  isDefault: boolean;
  resetToDefault?: true;
  alias?: string;
  profileOverride?: string;
  runtime: {
    kind: "unchanged";
  } | {
    kind: "clear";
  } | {
    kind: "set";
    runtime: string;
  };
};
type ApplySessionModelSelectionParams = {
  cfg: OpenClawConfig;
  agentId: string;
  sessionKey: string;
  storePath?: string;
  sessionEntry: InternalSessionEntry;
  sessionStore: Record<string, InternalSessionEntry>;
  allowCreate?: boolean;
  defaultProvider: string;
  defaultModel: string | undefined;
  currentProvider?: string;
  currentModel?: string;
  modelPolicy?: Omit<ModelVisibilityPolicy, "catalog">;
  modelCatalog: readonly ModelCatalogEntry[];
  thinkingCatalog?: readonly ModelCatalogEntry[];
  canPersistStickyModelSelection?: boolean;
  stickyModelSelectionTarget?: AgentModelPrimaryWriteTarget;
  validateAuthProfileSelection?: () => string | undefined;
  request: SessionModelSelectionRequest;
  patchModel?: string;
  markLiveSwitchPending: true;
};
type ApplySessionModelSelectionResult = {
  status: "applied";
  provider: string;
  model: string;
  effectiveModelRef: string;
  agentRuntime: string;
  changed: boolean;
  contextTokens: number;
  configuredDefaultUpdate?: StickyModelSelectionDispatchOutcome;
  runtimeChange?: {
    kind: "clear";
  } | {
    kind: "set";
    runtime: string;
  };
  /** @deprecated No longer emitted; retained for source compatibility until the next SDK major. */
  thinkingRemap?: {
    from: ThinkLevel;
    to: ThinkLevel;
    provider: string;
    model: string;
  };
} | {
  status: "rejected";
  reason: "locked" | "not-allowed" | "invalid-runtime" | "unknown-provider";
  message: string;
} | {
  status: "conflict";
  message: string;
};
type ChannelMatchSource = "direct" | "parent" | "wildcard";
type ChannelModelOverride = {
  channel: string;
  model: string;
  matchKey?: string;
  matchSource?: ChannelMatchSource;
};
type ChannelModelOverrideParams = {
  cfg: OpenClawConfig;
  channel?: string | null;
  groupId?: string | null;
  groupChatType?: string | null;
  groupChannel?: string | null;
  groupSubject?: string | null;
  parentSessionKey?: string | null;
  directUserIds?: (string | null | undefined)[];
};
export declare function resolveChannelModelOverride(params: ChannelModelOverrideParams): ChannelModelOverride | null;
export declare function resolveAgentMaxConcurrent(cfg?: OpenClawConfig): number;
type SessionRuntimeCompatEntry = Pick<SessionEntry, "agentHarnessId" | "agentRuntimeOverride" | "modelSelectionLocked" | "pluginOwnerId">;
export declare function resolvePersistedSessionRuntimeId(entry?: SessionRuntimeCompatEntry): string | undefined;
export declare const MODEL_SELECTION_LOCKED_MESSAGE = "Model selection is locked for this session.";
export declare class ModelSelectionLockedError extends Error {
  constructor(message?: string);
}
type ModelOverrideSelection = {
  provider: string;
  model: string;
  isDefault?: boolean;
} | {
  provider?: undefined;
  model?: undefined;
  isDefault: true;
};
export declare function isModelSelectionLocked(entry: SessionEntry | undefined): boolean;
export declare function applyModelOverrideToSessionEntry(params: {
  entry: SessionEntry;
  selection: ModelOverrideSelection;
  profileOverride?: string;
  profileOverrideSource?: "auto" | "user";
  preserveAuthProfileOverride?: boolean;
  selectionSource?: "auto" | "user";
  explicitDefaultSelection?: boolean;
  markLiveSwitchPending?: boolean;
}): {
  updated: boolean;
};
type SessionAuthProfilePreservationParams = {
  cfg: OpenClawConfig;
  agentDir: string;
  entry: SessionEntry;
  currentProvider?: string;
  provider: string;
  metadataSnapshot?: Pick<PluginMetadataSnapshot, "plugins">;
  recordedProvider?: {
    provider: string | undefined;
  };
};
export declare function applyModelOverrideWithAuthProfileCompatibility(params: Omit<SessionAuthProfilePreservationParams, "provider"> & Omit<Parameters<typeof applyModelOverrideToSessionEntry>[0], "preserveAuthProfileOverride" | "selection"> & {
  selection: {
    provider: string;
    model: string;
    isDefault?: boolean;
  };
}): {
  updated: boolean;
};
export declare const applySessionModelSelection: (params: ApplySessionModelSelectionParams) => Promise<ApplySessionModelSelectionResult>;
export { type ApplySessionModelSelectionParams, type ApplySessionModelSelectionResult, type SessionModelSelectionRequest, prepareAuthProfileProvider, resolveSessionModelRef };