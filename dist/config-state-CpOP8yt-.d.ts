import { o as PluginEntryConfig, p as PluginInstallRecord, r as OpenClawConfig, v as PluginDiagnostic } from "./types.openclaw-aZt8pS9q.js";
import { t as SchemaContract } from "./schema-contract-CVY-c1S7.js";
import { c as OpenClawPackageBuild, l as PluginPackageChannel, s as PluginOrigin, t as PluginManifestRecord, u as PluginPackageInstall } from "./manifest-registry.types-BNm0oa0q.js";
import { z } from "zod";
import "semver";
type PluginCompatRecord<Code extends string = string> = {
  code: Code;
  status: "active" | "deprecated" | "removal-pending" | "removed";
  owner: "agent-runtime" | "channel" | "config" | "core" | "plugin-execution" | "provider" | "sdk" | "setup";
  introduced?: string;
  deprecated?: string;
  warningStarts?: string;
  removeAfter?: string;
  removalGate?: "stable-deprecation-period";
  replacement?: string;
  docsPath: string;
  surfaces: readonly string[];
  diagnostics: readonly string[];
  tests?: readonly string[];
  releaseNote?: string;
};
declare const PLUGIN_COMPAT_RECORDS: readonly PluginCompatRecord<"acp-session-metadata-released-signatures" | "acp-session-sync-read" | "activation-agent-harness-hint" | "activation-capability-hint" | "activation-channel-hint" | "activation-command-hint" | "activation-config-path-hint" | "activation-provider-hint" | "activation-route-hint" | "agent-end-sync-side-effects" | "agent-execution-preparation-released-signature" | "agent-harness-credential-prompt-string-argument" | "agent-harness-sdk-alias" | "agent-harness-sync-tool-construction" | "agent-harness-terminal-result-aliases" | "agent-harness-tool-argument-redaction" | "agent-list-runtime-projection" | "api.capture.runtime-registrars" | "approval-event-sync-publication" | "approval-routing-sync-preparation" | "assistant-text-phase-terminal-hint" | "auth-profile-sync-operations" | "bundled-plugin-allowlist" | "bundled-plugin-enablement" | "channel-explicit-target-parser" | "channel-inbound-sync-envelope-timestamps" | "channel-messaging-targets-subpath" | "channel-pairing-sync-allowlist" | "channel-policy-sync-preparation" | "channel-prepared-tool-policy" | "channel-webhook-listener-config-inputs" | "channel.runtime.envelope-config-metadata" | "codex-app-server-standalone-extension-runner" | "codex-transcript-sync-validation" | "context-engine-legacy-host-param-default" | "conversation-binding-sync-mutations" | "conversation-binding-sync-persistence" | "cron-store-sync-path" | "debug-proxy-sync-capture" | "deprecated-memory-embedding-provider-api" | "deprecated-session-store-beta5-api" | "embedded-pi-agent-sdk-aliases" | "extension-session-sync-persistence" | "gateway-placement-sync-results" | "generated-bundled-channel-config-fallback" | "github-publication-native-callbacks" | "hook-only-plugin-shape" | "hook.before_tool_call.terminal-block-approval" | "hook.llm-observer.privacy-payload" | "legacy-deactivate-hook-alias" | "legacy-subagent-spawning-hook" | "media-legacy-projection" | "memory-host-compatibility-aliases" | "memory-manager-sync-status" | "memory-read-result-statusless-success" | "memory-session-released-signatures" | "memory-session-sync-inventory" | "memory-session-sync-metadata" | "mention-inbox-sync-persistence" | "message-presentation-legacy-bridges" | "model-account-connect-sync-persistence" | "native-approval-commit-guard" | "native-session-binding-sync-persistence" | "native-session-deletion-unbound-callbacks" | "native-session-generation-sync-authority" | "node-workspace-sync-acquisition" | "official-plugin-export-aliases" | "pending-input-sync-completion" | "plugin-provider-manifest-compat-aliases" | "plugin-runtime-api-compat-aliases" | "plugin-runtime-api-unused-flat-aliases" | "plugin-sdk-advertised-lan-host" | "plugin-sdk-agent-config-primitives-subpath" | "plugin-sdk-allowlist-resolution-entry-mapper" | "plugin-sdk-broad-runtime-barrels" | "plugin-sdk-channel-lifecycle-subpath" | "plugin-sdk-channel-logging-subpath" | "plugin-sdk-channel-message-subpath" | "plugin-sdk-channel-reply-pipeline-subpath" | "plugin-sdk-channel-secret-runtime-subpath" | "plugin-sdk-channel-setup-input-fields" | "plugin-sdk-channel-streaming-subpath" | "plugin-sdk-command-auth-subpath" | "plugin-sdk-computer-use-validator-compiler" | "plugin-sdk-config-runtime-subpath" | "plugin-sdk-discord-subpath" | "plugin-sdk-focused-compat-aliases" | "plugin-sdk-group-access-subpath" | "plugin-sdk-heartbeat-agent-harness-runtime" | "plugin-sdk-heartbeat-reply-runtime" | "plugin-sdk-implicit-default-model" | "plugin-sdk-inbound-reply-dispatch-subpath" | "plugin-sdk-infra-runtime-subpath" | "plugin-sdk-json-file-fallback-reader" | "plugin-sdk-matrix-subpath" | "plugin-sdk-media-understanding-public-demotion" | "plugin-sdk-memory-host-core-public-demotion" | "plugin-sdk-persistent-dedupe-legacy-json-migration" | "plugin-sdk-plugin-config-runtime-public-demotion" | "plugin-sdk-private-runtime-shipped-exports" | "plugin-sdk-provider-auth-copilot-helpers" | "plugin-sdk-provider-owned-helper-shims" | "plugin-sdk-reply-silence-parsers" | "plugin-sdk-secret-input-mode-normalizer" | "plugin-sdk-session-agent-resolution-aliases" | "plugin-sdk-session-header-link" | "plugin-sdk-shipped-channel-setup-exports" | "plugin-sdk-stoppable-passive-monitor" | "plugin-sdk-telegram-account-subpath" | "plugin-sdk-text-runtime-subpath" | "plugin-sdk-tool-plugin-public-demotion" | "plugin-sdk-zod-subpath" | "plugin-state-sync-keyed-store" | "plugin-unused-registration-capabilities" | "provider-model-capabilities-sync-read" | "provider-replay-sync-persistence" | "removed-global-api-provider-publication" | "removed-session-transcript-file-api" | "removed-skill-proposal-hooks" | "reply-dispatch-progress-receipt-handoff" | "reply-run-start-unprepared-transcript" | "reply-tool-authority-sync-preparation" | "runtime-config-sync-load" | "sdk-untrusted-context-identifier-aliases" | "session-catalog-sync-preparation" | "session-manager-sync-context-read" | "session-manager-sync-persistence" | "session-observer-progress-sync-reads" | "session-reset-freshness-sync-read" | "session-store-opaque-mutations" | "session-store-sync-listing" | "session-store-sync-readers" | "session-transcript-sync-statistics" | "session-transcript-sync-view" | "session-upstream-links-sync-persistence" | "setup-runtime-fallback" | "skill-command-discovery-sync" | "sqlite-runtime-native-access" | "transcript-lock-sync-message-preparation" | "transcript-session-key-sync-resolution" | "transcript-strict-sync-message-preparation" | "tts-preferences-sync-resolution" | "watched-sessions-sync-harness-context" | "web-search-sync-provider-list" | "whatsapp-web-inbound-admission-top-level-fields" | "whatsapp-web-inbound-flat-message-aliases" | "workspace-mutation-guard-callback">[];
type PluginCompatCode = (typeof PLUGIN_COMPAT_RECORDS)[number]["code"];
type ParsedRegistryNpmSpec = {
  name: string;
  raw: string;
  selector?: string;
  selectorKind: "none" | "exact-version" | "tag";
  selectorIsPrerelease: boolean;
};
type PluginInstallSourceWarning = "invalid-clawhub-spec" | "invalid-npm-spec" | "invalid-default-choice" | "default-choice-missing-source" | "clawhub-spec-floating" | "npm-integrity-without-source" | "npm-spec-floating" | "npm-spec-missing-integrity" | "npm-spec-package-name-mismatch";
type PluginInstallNpmSourceInfo = {
  spec: string;
  packageName: string;
  expectedPackageName?: string;
  selector?: string;
  selectorKind: ParsedRegistryNpmSpec["selectorKind"];
  exactVersion: boolean;
  expectedIntegrity?: string;
  pinState: "exact-with-integrity" | "exact-without-integrity" | "floating-with-integrity" | "floating-without-integrity";
};
type PluginInstallClawHubSourceInfo = {
  spec: string;
  packageName: string;
  version?: string;
  exactVersion: boolean;
};
type PluginInstallSourceInfo = {
  defaultChoice?: PluginPackageInstall["defaultChoice"];
  clawhub?: PluginInstallClawHubSourceInfo;
  npm?: PluginInstallNpmSourceInfo;
  local?: {
    path: string;
  };
  warnings: readonly PluginInstallSourceWarning[];
};
type InstalledPluginFileSignature = {
  size: number;
  mtimeMs: number;
  ctimeMs?: number;
};
declare const SourceAdmissionReceiptSchema: z.ZodObject<{
  signature: z.ZodString;
  sourceDigest: z.ZodString;
  nativeArtifacts: z.ZodRecord<z.ZodString, z.ZodObject<{
    sourceIdentity: z.ZodString;
    contentHash: z.ZodString;
    sizeBytes: z.ZodNumber;
    capturedPath: z.ZodString;
    namespace: z.ZodString;
    capturedIdentity: z.ZodString;
  }, z.core.$strip>>;
  nativeNamespaces: z.ZodRecord<z.ZodString, z.ZodObject<{
    sourceDirectory: z.ZodString;
    capturedRoot: z.ZodString;
    managed: z.ZodBoolean;
    referenceRoot: z.ZodOptional<z.ZodString>;
    members: z.ZodRecord<z.ZodString, z.ZodObject<{
      source: z.ZodString;
      sourceIdentity: z.ZodString;
      capturedIdentity: z.ZodString;
      boundaryChecked: z.ZodBoolean;
      contentHash: z.ZodOptional<z.ZodString>;
      sizeBytes: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
  }, z.core.$strip>>;
}, z.core.$strip>;
type PluginSourceAdmissionReceipt = SchemaContract<z.infer<typeof SourceAdmissionReceiptSchema>>;
type PluginSourceSnapshotWarning = {
  artifactPath: string;
  message: string;
};
declare const INSTALLED_PLUGIN_INDEX_VERSION = 1;
declare const INSTALLED_PLUGIN_INDEX_MIGRATION_VERSION = 1;
type InstalledPluginIndexRefreshReason = "missing" | "stale-manifest" | "stale-package" | "source-changed" | "policy-changed" | "migration" | "host-contract-changed" | "compat-registry-changed" | "manual";
type InstalledPluginStartupInfo = {
  sidecar: boolean;
  memory: boolean;
  agentHarnesses: readonly string[];
  configPaths?: readonly string[];
};
type InstalledPluginContributionInfo = {
  channels: readonly string[];
  channelConfigs: readonly string[];
  providers: readonly string[];
  modelCatalogProviders: readonly string[];
  modelSupportPrefixes: readonly string[];
  modelSupportPatterns: readonly string[];
  autoEnableProviderIds: readonly string[];
  commandAliases: readonly string[];
  contracts: Readonly<Record<string, readonly string[]>>;
};
type InstalledPluginInstallRecordInfo = PluginInstallRecord;
type InstalledPluginPackageChannelInfo = PluginPackageChannel;
type InstalledPluginIndexRecord = {
  pluginId: string;
  contextEngineIds?: readonly string[];
  packageName?: string;
  packageVersion?: string;
  installRecordHash?: string;
  sourceAdmissions?: Record<string, PluginSourceAdmissionReceipt>;
  sourceSnapshot?: unknown;
  sourceSnapshotWarning?: PluginSourceSnapshotWarning;
  packageInstall?: PluginInstallSourceInfo;
  packageChannel?: InstalledPluginPackageChannelInfo;
  packageBuild?: OpenClawPackageBuild;
  manifestPath: string;
  manifestHash: string;
  doctorContractHash?: string;
  doctorContractFile?: InstalledPluginFileSignature;
  manifestFile?: InstalledPluginFileSignature;
  format?: PluginManifestRecord["format"];
  bundleFormat?: PluginManifestRecord["bundleFormat"];
  source?: string;
  setupSource?: string;
  packageJson?: {
    path: string;
    hash: string;
    fileSignature?: InstalledPluginFileSignature;
  };
  rootDir: string;
  origin: PluginManifestRecord["origin"];
  enabled: boolean;
  enabledByDefault?: boolean;
  enabledByDefaultOnPlatforms?: readonly string[];
  syntheticAuthRefs?: readonly string[];
  startup: InstalledPluginStartupInfo;
  contributions?: InstalledPluginContributionInfo;
  compat: readonly PluginCompatCode[];
};
type InstalledPluginIndex = {
  version: typeof INSTALLED_PLUGIN_INDEX_VERSION;
  warning?: string;
  hostContractVersion: string;
  compatRegistryVersion: string;
  migrationVersion: typeof INSTALLED_PLUGIN_INDEX_MIGRATION_VERSION;
  policyHash: string;
  generatedAtMs: number;
  workspaceDir?: string;
  refreshReason?: InstalledPluginIndexRefreshReason;
  installRecords: Readonly<Record<string, InstalledPluginInstallRecordInfo>>;
  retiredSourceSnapshots?: readonly unknown[];
  plugins: readonly InstalledPluginIndexRecord[];
  diagnostics: readonly PluginDiagnostic[];
};
type NormalizedPluginsConfig$1 = {
  contextEngineOwnerId?: string | null;
  enabled: boolean;
  allow: string[];
  deny: string[];
  loadPaths: string[];
  slots: {
    memory?: string | null;
    contextEngine?: string | null;
  };
  entries: Record<string, {
    enabled?: boolean;
    allowMetrics?: boolean;
    memoryBackend?: boolean;
    hooks?: SchemaContract<NonNullable<PluginEntryConfig["hooks"]>>;
    subagent?: SchemaContract<NonNullable<PluginEntryConfig["subagent"]>> & {
      hasAllowedModelsConfig?: boolean;
    };
    llm?: SchemaContract<NonNullable<PluginEntryConfig["llm"]>> & {
      hasAllowedModelsConfig?: boolean;
      hasAllowedCompletionModelsConfig?: boolean;
    };
    config?: unknown;
  }>;
};
type PluginActivationSource = "disabled" | "explicit" | "auto" | "default";
type PluginActivationStateLike = {
  enabled: boolean;
  activated: boolean;
  explicitlyEnabled: boolean;
  source: PluginActivationSource;
  reason?: string;
};
type PluginActivationConfigSourceLike = {
  plugins: NormalizedPluginsConfig$1;
  rootConfig?: OpenClawConfig;
};
type PluginActivationState = PluginActivationStateLike;
type PluginActivationConfigSource = PluginActivationConfigSourceLike;
type NormalizedPluginsConfig = NormalizedPluginsConfig$1;
declare const createNormalizedPluginsConfig: (config?: OpenClawConfig["plugins"]) => NormalizedPluginsConfig;
declare function resolvePluginConfigObject(config: OpenClawConfig | undefined, pluginId: string): Record<string, unknown> | undefined;
declare function resolveEffectivePluginActivationState(params: {
  id: string;
  origin: PluginOrigin;
  config?: NormalizedPluginsConfig;
  rootConfig?: OpenClawConfig;
  enabledByDefault?: boolean;
  activationSource?: PluginActivationConfigSource;
  autoEnabledReason?: string;
  channelIds?: readonly string[];
}): PluginActivationState;
declare const resolveEffectiveEnableState: (params: Omit<Parameters<typeof resolveEffectivePluginActivationState>[0], "autoEnabledReason">) => {
  enabled: boolean;
  reason?: string;
};
export { InstalledPluginIndex as a, PluginActivationSource as i, resolveEffectiveEnableState as n, PluginCompatCode as o, resolvePluginConfigObject as r, createNormalizedPluginsConfig as t };