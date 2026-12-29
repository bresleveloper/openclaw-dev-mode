import { Yt as SessionsListParams, it as TalkEvent$1 } from "./index-gmRP04kK.js";
import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
import { t as SchemaContract } from "./schema-contract-CVY-c1S7.js";
import { r as GatewayClientId } from "./client-info-C2HwEnn-.js";
import { HeapSpaceInfo } from "node:v8";
declare const EMBEDDED_AGENT_EXECUTION_PHASES: {
  readonly runner_entered: {
    readonly label: "runner-entered";
    readonly startupPhase: "preparing_workspace";
  };
  readonly workspace: {
    readonly label: "workspace";
    readonly startupPhase: "preparing_workspace";
  };
  readonly runtime_plugins: {
    readonly label: "runtime-plugins";
    readonly startupPhase: "preparing_workspace";
  };
  readonly before_agent_reply: {
    readonly label: "before-agent-reply";
    readonly startupPhase: "preparing_context";
  };
  readonly model_resolution: {
    readonly label: "model-resolution";
    readonly startupPhase: "preparing_context";
  };
  readonly auth: {
    readonly label: "auth";
    readonly startupPhase: "preparing_context";
  };
  readonly context_engine: {
    readonly label: "context-engine";
    readonly startupPhase: "preparing_context";
  };
  readonly attempt_dispatch: {
    readonly label: "attempt-dispatch";
    readonly startupPhase: "preparing_context";
  };
  readonly context_assembled: {
    readonly label: "context-assembled";
    readonly startupPhase: "preparing_context";
  };
  readonly turn_accepted: {
    readonly label: "turn-accepted";
    readonly startupPhase: "starting_model";
  };
  readonly process_spawned: {
    readonly label: "process-spawned";
    readonly startupPhase: "starting_model";
  };
  readonly tool_execution_started: {
    readonly label: "tool-execution-started";
    readonly startupPhase: undefined;
  };
  readonly assistant_output_started: {
    readonly label: "assistant-output-started";
    readonly startupPhase: undefined;
  };
  readonly model_call_started: {
    readonly label: "model-call-started";
    readonly startupPhase: "starting_model";
  };
};
type EmbeddedAgentExecutionPhase = keyof typeof EMBEDDED_AGENT_EXECUTION_PHASES;
type EmbeddedAgentExecutionPhaseInfo = {
  phase: EmbeddedAgentExecutionPhase;
  provider?: string;
  model?: string;
  backend?: string;
  source?: string;
  tool?: string;
  toolCallId?: string;
  itemId?: string;
  firstModelCallStarted?: boolean;
};
type GatewayWorkMetricsSnapshot = {
  sessions: {
    running: number;
    queued: number;
  };
  work: {
    agentRuns: number;
    chatRuns: number;
    queuedTurns: number;
  };
};
type SessionRowSelectionKind = "broad" | "agent" | "store" | "exact" | "session-id" | "parent" | "running-candidate";
type SessionRowSelectionMetric = {
  kind: SessionRowSelectionKind;
  task: string;
  calls: number;
  rows: number;
};
declare function getSessionRowSelectionMetrics(): {
  selections: SessionRowSelectionMetric[];
  resets: number;
  partitions: {
    task: string;
    hits: number;
    misses: number;
  }[];
  partitionRevisions: {
    reason: string;
    changes: number;
  }[];
  materialization: {
    created: number;
    reused: number;
    rebuilt: number;
    skipped: number;
    deepComparisons: number;
    sampledFirstDifferences: {
      [x: string]: number;
    };
  };
};
type GcSample = {
  kind: "scavenge" | "mark_sweep_compact" | "incremental" | "weak_processing";
  reason: "none" | "forced" | "synchronous_phantom_processing" | "all_available_garbage" | "all_external_memory" | "schedule_idle" | "construct_retained" | "other";
  durationMs: number;
  reclaimedBytes?: number;
  heapUsedBeforeBytes?: number;
  heapUsedAfterMajorGcBytes?: number;
  heapUsedAfterMajorGcTimestampSeconds?: number;
};
type WorkerMessageKind = "sqlite_request" | "sqlite_reply" | "task_input" | "task_reply" | "task_request" | "task_notification" | "task_consumed" | "admission" | "authority" | "resource" | "lifecycle" | "memory" | "realtime" | "other";
type WorkerMessageDirection = "to_worker" | "from_worker";
type AuthorityComponent = "admission_entry" | "admission_other" | "receipt_entry" | "receipt_events" | "receipt_value" | "receipt_other";
type ComponentSample = {
  bytes: number;
  samples: number;
  unmeasured: number;
};
type WorkerMessageMetric = {
  kind: WorkerMessageKind;
  direction: WorkerMessageDirection;
  messages: number;
  payloadBytes: number;
  payloadBytesByRequestClass?: Record<string, number>;
  unmeasuredMessages: number;
  payloadComponents?: Record<string, Partial<Record<AuthorityComponent, ComponentSample>>>;
};
type WorkerPoolClass = "reader" | "file-reader" | "compute" | "writer" | "singleton";
declare const runtimeProcessEntrypoints: {
  readonly workerThreadLoader: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly launchAgentOperatorDisable: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly daemonRuntimeProbe: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly pluginToolsServe: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly openclawToolsServe: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly mcpLoopbackStdioBridge: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly repositoryPublicationRestore: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly nodeWorkspacePublicationSnapshot: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly nodeWorkspaceManifest: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly nodeWorkspaceGitHistory: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly doctorDatabaseEngineInspection: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly doctorDatabaseBloat: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly backupDatabaseDiscovery: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sqliteHeaderProbe: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly databaseBackup: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly backupGzip: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly managedHandoffEngine: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly updatePostgresState: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly databasePortCommand: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly stallObserver: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly fileLog: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly systemCaWarmup: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly openclawIdTunnel: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly shutdownHardExit: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly packageIntegrityHasher: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly packageLocalOverrides: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly directoryWatchHost: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly directoryWatchParent: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly workspaceQuiescenceAcquire: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly workspaceQuiescenceRenew: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly workspaceQuiescenceRelease: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly packageActivationRecovery: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly managedHandoffPostgresBridge: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly managedHandoffRuntime: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sqliteVector: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly postgresBridge: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly secretEgressProxy: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly codeModeNode: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly cronReadOnly: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly stateRead: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly workerNativeLifecycle: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sharedWorkerHost: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly spawnBroker: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly cronStreamMatcher: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly controlUiFile: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly publicSessionCard: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly nodeBootstrapArtifact: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly workspaceFileHash: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly nativeHookRelayClient: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly computerHost: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly imageProcessor: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly fileToolPlanning: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly fileToolRead: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly attachmentProcessor: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly widgetScriptSyntax: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly gitOperations: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly gitPackCleanup: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly fsSafeCopy: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly execRealpath: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sharedStateStore: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly clientCredentials: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly secretFileRead: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly ttsPreferences: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly authProfileInlineUsage: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly pluginModelCatalogRead: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly pluginModelCatalogCredentials: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly pluginCaptureNativeResource: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly pluginMetadataReaders: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly containerEnvFileResource: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly pluginGenerationPreparation: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly agentDatabaseExecution: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly workspaceMemory: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly localAgentAvatar: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly identityFile: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly workspaceSkills: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly skillsDiscovery: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly boardStore: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly progressCardStore: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sessionSharingStore: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sessionForkDomain: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sessionGoalOperations: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sessionLifecyclePlanningDomain: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sessionMessageRewriteDomain: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sessionDiskBudget: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly contextEngineTurnOutbox: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sqliteStore: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sqliteWriterAdmission: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly agentSchemaInspection: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly stateMigrationSnapshot: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly githubExec: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly shellSnapshotEnvironment: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sqliteReadOnly: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sqliteSnapshotStaging: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sqliteReadOnlyNativeResource: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sqliteSourceRevision: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sqliteIntegrity: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sqliteCloseProbe: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly preparedModelCatalog: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly providerPromptState: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly retiredWorktreeCleanup: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly updateNativeGate: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly updateStateSizes: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly updateRepair: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly immutableBuild: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly updateMigratedFinalize: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly updateConfigProjection: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly updateAutomaticCleanup: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly updateCandidateState: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly doctorLint: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly doctor: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly databaseVerify: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly stateOwnership: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly stateLeaseHeartbeat: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly gatewayStateOwnerHeartbeat: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sessionTranscriptArchive: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sessionTranscript: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly usageOverview: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly workerTranscriptCommit: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sessionManagerMetadata: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sessionTranscriptProjectionPublication: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sessionTranscriptActiveFactsBackfill: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sessionTranscriptReports: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly sessionTranscriptReconcile: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly tailscaleRouteOwner: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly serviceChildRelay: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly terminalPty: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly serviceChildGroupAnchor: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly serviceChildWindowsJobAnchor: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
  readonly bunSqliteLibrary: {
    readonly currentModuleUrl: string;
    readonly sourceModulePath: `src/${string}.mjs` | `src/${string}.mts` | `src/${string}.ts`;
    readonly sourceExtension: ".mjs" | ".mts" | ".ts" | undefined;
    readonly sourceWorkerName: string;
    readonly distWorkerPath: string;
  };
};
declare const standaloneKinds: {
  readonly "catalog-page.worker.js": "catalog";
  readonly "code-mode.worker.js": "codeMode";
  readonly "disk-budget.worker.js": "diskBudget";
  readonly "document-extractor.worker.js": "document";
  readonly "manager-index.worker.js": "memoryIndex";
  readonly "manager-search.worker.js": "memorySearch";
  readonly "memory-index.worker.js": "memoryIndex";
  readonly "memory-search.worker.js": "memorySearch";
  readonly "run.worker.js": "teamReports";
  readonly "session-history.worker.js": "sessionHistory";
};
type WorkerRequestKind = keyof typeof runtimeProcessEntrypoints | (typeof standaloneKinds)[keyof typeof standaloneKinds] | "sqlite_read" | "sqlite_writer" | "extension";
type DiagnosticRuntimeMeasurementFields = {
  type: "gateway.http.cancelled";
  source: "client" | "shutdown";
} | {
  type: "gateway.event_loop.sample";
  intervalMs: number;
  delayMaxMs: number;
} | {
  type: "gateway.main_thread.stall";
  stalls: {
    task: string;
    durationMs: number;
  }[];
  dropped: number;
} | {
  type: "diagnostic.gc";
  heapUsedAfterMajorGcBytes?: number;
  heapUsedAfterMajorGcTimestampSeconds?: number;
  durationMs: number;
  kind?: GcSample["kind"];
  reason?: GcSample["reason"];
  thread?: string;
  workerSlot?: number;
};
type DiagnosticWorkerRequestFields = {
  type: "worker.request";
  kind: WorkerRequestKind;
  requestClass: string;
  phase: "queued" | "started" | "completed";
  queueDepth: number;
  queueWaitMs?: number;
  durationMs?: number;
  timing?: Partial<Record<"enqueued" | "dispatched" | "posted" | "postFinished" | "received" | "backendLoadStarted" | "backendLoadFinished" | "openGrantStarted" | "openGrantFinished" | "factoryStarted" | "factoryFinished" | "inputReady" | "executeStarted" | "executeFinished" | "serialized" | "replied" | "replyReceived" | "walCheckpointOverlapMs" | "walCheckpointMs" | "admissionWaitMs" | "lockWaitMs" | "commitMs" | "nativeCommitMs", number>>;
  lockHolderOperation?: string;
};
type DiagnosticAsyncQueueDroppedFields = {
  type: "diagnostic.async_queue.dropped";
  droppedEvents: number;
  droppedTrustedEvents?: number;
  droppedUntrustedEvents?: number;
  droppedPriorityEvents?: number;
  queueLength: number;
  maxQueueLength: number;
  drainBatchSize: number;
};
declare const DIAGNOSTIC_WORKER_RETAINED_STRUCTURES: readonly ["catalog-config", "catalog-source", "catalog-entries", "catalog-index", "catalog-pricing", "catalog-request", "catalog-metadata", "catalog-static", "catalog-remote", "catalog-auth"];
type DiagnosticWorkerRetainedData = {
  structure: (typeof DIAGNOSTIC_WORKER_RETAINED_STRUCTURES)[number];
  entries: number;
  approximateBytes: number;
  stringBytes?: number;
  objects?: number;
  generations?: number;
  providers?: number;
  accounts?: number;
  truncated?: boolean;
};
type DiagnosticMemoryUsage = {
  rssBytes: number;
  anonymousRssBytes?: number;
  anonymousSwapBytes?: number;
  heapTotalBytes: number;
  heapUsedBytes: number;
  heapSizeLimitBytes?: number;
  oldGenerationAfterGcBytes?: number;
  externalBytes: number;
  arrayBuffersBytes: number;
  heapSpaces?: HeapSpaceInfo[];
  workerCount?: number;
  postgresBridgeCount?: number;
  postgresPoolSelfRootCount?: number;
  workerHeapSampledCount?: number;
  workerHeapTotalBytes?: number;
  workerHeapUsedBytes?: number;
  workerExternalBytes?: number;
  workerArrayBuffersBytes?: number;
  workerArrayBuffersSampledCount?: number;
  workerMemoryScope?: "direct";
  workerMemoryCoverage?: "complete" | "partial" | "unavailable";
  workerMemoryMissing?: {
    script: string;
    threadId: number;
    reason: "pending" | "stale" | "unavailable";
  }[];
  workerHeaps?: {
    script: string;
    heapUsed: number;
    heapTotal: number;
    heapSpaces?: Pick<HeapSpaceInfo, "space_name" | "space_used_size">[];
    retainedData?: readonly DiagnosticWorkerRetainedData[];
    heapSizeLimitBytes?: number;
    oldGenerationAfterGcBytes?: number;
    threadId?: number;
    workerSlot?: number;
    external?: number;
    arrayBuffers?: number;
    sampleAgeMs?: number;
  }[];
  workerLifecycle?: {
    script: string;
    started: number;
    retired: {
      reason: string;
      count: number;
    }[];
  }[];
  workerTaskMetrics?: {
    workerClass: WorkerPoolClass | "other";
    script: string;
    tasksCompleted?: number;
    heapUsedHighWaterBytes: number;
    gc: {
      kind: GcSample["kind"];
      count: number;
      durationMs: number;
      reclaimedBytes: number;
    }[];
  }[];
  workerMessages?: WorkerMessageMetric[];
  workerPoolAdmission?: {
    kind: WorkerRequestKind;
    tasks: number;
    inputBytes: number;
  }[];
  sessionActorReplica?: {
    entries: number;
    estimatedBytes: number;
  };
  sqliteCachedStatements?: number;
  sqliteReaderMetrics?: {
    operation: string;
    count: number;
    readBytes: number;
  }[];
  sessionRowSelections?: ReturnType<typeof getSessionRowSelectionMetrics>;
};
declare const DIAGNOSTIC_MEMORY_PRESSURE_METRICS: readonly ["thresholdBytes", "limitBytes", "usedBytes", "workerThreadId", "rssGrowthBytes", "windowMs"];
type DiagnosticMemoryPressureMetrics = Partial<Record<(typeof DIAGNOSTIC_MEMORY_PRESSURE_METRICS)[number], number>>;
type DiagnosticMemoryPressureFields = DiagnosticMemoryPressureMetrics & {
  type: "diagnostic.memory.pressure";
  level: "warning" | "critical";
  reason: "rss_threshold" | "heap_threshold" | "worker_heap_threshold" | "process_memory_threshold" | "rss_growth";
  memory: DiagnosticMemoryUsage;
};
type DiagnosticChildProcessSpawnFields = {
  type: "diagnostic.child_process.spawn";
  family: string;
  operation?: string;
  transport?: "broker" | `native.${"no-broker" | "ipc" | "independent" | "descriptor" | "inherit" | "stdio"}`;
  thread?: "main" | "worker";
  count: number;
  intervalMs: number;
};
declare const TALK_EVENT_TYPES: readonly ["session.started", "session.ready", "session.closed", "session.error", "session.replaced", "turn.started", "turn.ended", "turn.cancelled", "capture.started", "capture.stopped", "capture.cancelled", "capture.once", "input.audio.delta", "input.audio.committed", "transcript.delta", "transcript.done", "output.text.delta", "output.text.done", "output.audio.started", "output.audio.delta", "output.audio.done", "tool.call", "tool.progress", "tool.result", "tool.error", "usage.metrics", "latency.metrics", "health.changed"];
type TalkEventType = (typeof TALK_EVENT_TYPES)[number];
type TalkMode = TalkEvent$1["mode"];
type TalkTransport = TalkEvent$1["transport"];
type TalkBrain = TalkEvent$1["brain"];
type TalkEventContext = SchemaContract<Pick<TalkEvent$1, "sessionId" | "mode" | "transport" | "brain" | "provider">>;
type TalkEvent<TPayload = unknown> = SchemaContract<Omit<TalkEvent$1, "payload">> & {
  payload: TPayload;
};
type TalkEventInput<TPayload = unknown> = Omit<TalkEvent<TPayload>, keyof TalkEventContext | "id" | "seq" | "timestamp"> & {
  timestamp?: string;
};
type DiagnosticTraceContext = {
  readonly traceId: string;
  readonly spanId?: string;
  readonly parentSpanId?: string;
  readonly traceFlags?: string;
};
type DiagnosticTraceContextInput = Partial<DiagnosticTraceContext> & {
  traceparent?: string;
};
declare function isValidDiagnosticTraceId(value: unknown): value is string;
declare function isValidDiagnosticSpanId(value: unknown): value is string;
declare function isValidDiagnosticTraceFlags(value: unknown): value is string;
declare function normalizeDiagnosticTraceContext(value: unknown): DiagnosticTraceContext | undefined;
declare function parseDiagnosticTraceparent(traceparent: string | undefined): DiagnosticTraceContext | undefined;
declare function formatDiagnosticTraceparent(context: DiagnosticTraceContext | undefined): string | undefined;
declare function createDiagnosticTraceContext(input?: DiagnosticTraceContextInput): DiagnosticTraceContext;
declare function createChildDiagnosticTraceContext(parent: DiagnosticTraceContext, input?: Omit<DiagnosticTraceContextInput, "traceId" | "traceparent">): DiagnosticTraceContext;
declare function createDiagnosticTraceContextFromActiveScope(input?: Omit<DiagnosticTraceContextInput, "traceId" | "traceparent">): DiagnosticTraceContext;
declare function freezeDiagnosticTraceContext(context: DiagnosticTraceContext): DiagnosticTraceContext;
type InternalDiagnosticEventInterest<EventType extends string = string> = Readonly<{
  include?: readonly EventType[];
  exclude?: readonly EventType[];
  includeTrusted?: readonly EventType[];
  includePromptStats?: boolean;
}>;
type DiagnosticBaseEvent = {
  ts: number;
  seq: number;
  trace?: DiagnosticTraceContext;
};
type DiagnosticEventMetadata = Readonly<{
  internal?: boolean;
  trustedTraceContext?: boolean;
  trusted: boolean;
}>;
declare function isInternalDiagnosticEventMetadata(metadata: DiagnosticEventMetadata): boolean;
type DiagnosticRunScopeFields = {
  runId: string;
  sessionKey?: string;
  sessionId?: string;
  agentId?: string;
  provider?: string;
  model?: string;
  trigger?: string;
  channel?: string;
};
type DiagnosticAgentCommentaryFields = DiagnosticRunScopeFields & {
  type: "agent.commentary";
  harnessId: string;
  pluginId?: string;
  itemId?: string;
  sourceSequence: number;
  sourceTimestampMs: number;
  textLength: number;
  contentCaptured: boolean;
  contentTruncated: boolean;
};
type DiagnosticModelCallPromptStats = Readonly<{
  inputMessagesCount?: number;
  inputMessagesChars?: number;
  systemPromptChars?: number;
  toolDefinitionsCount?: number;
  toolDefinitionsChars?: number;
  totalChars?: number;
}>;
type DiagnosticModelCallUsage = Readonly<{
  usageReport?: {
    state: "available" | "unavailable";
  };
  input?: number;
  output?: number;
  cacheRead?: number;
  cacheWrite?: number;
  cacheWrite1h?: number;
  cacheWrite5m?: number;
  reasoningTokens?: number;
  promptTokens?: number;
  total?: number;
}>;
type DiagnosticModelCallTerminalFields = {
  durationMs: number;
  providerProcessingMs?: number;
  providerWaitEstimateMs?: number;
  requestPayloadBytes?: number;
  responseStreamBytes?: number;
  timeToFirstByteMs?: number;
  usage?: DiagnosticModelCallUsage;
  responseModel?: string;
};
type DiagnosticModelCallBaseEvent = DiagnosticBaseEvent & Pick<DiagnosticRunScopeFields, "sessionKey" | "sessionId"> & {
  runId: string;
  agentId?: string;
  callId: string;
  provider: string;
  model: string;
  api?: string;
  transport?: string;
  observationUnit?: "request" | "turn";
  contextTokenBudget?: number;
  contextWindowSource?: "model" | "modelsConfig" | "agentContextTokens" | "default";
  contextWindowReferenceTokens?: number;
  upstreamRequestIdHash?: string;
  promptStats?: DiagnosticModelCallPromptStats;
};
type DiagnosticModelCallStartedEvent = DiagnosticModelCallBaseEvent & {
  type: "model.call.started";
};
type DiagnosticModelCallEndedEvent = DiagnosticModelCallBaseEvent & DiagnosticModelCallTerminalFields;
type DiagnosticModelCallCompletedEvent = DiagnosticModelCallEndedEvent & {
  type: "model.call.completed";
};
type DiagnosticModelCallErrorEvent = DiagnosticModelCallEndedEvent & {
  type: "model.call.error";
  errorCategory: string;
  failureKind?: "aborted" | "connection_closed" | "connection_reset" | "terminated" | "timeout";
  memory?: DiagnosticMemoryUsage;
};
type DiagnosticModelResponseObservedEvent = Omit<DiagnosticModelCallBaseEvent, "observationUnit" | "promptStats" | "upstreamRequestIdHash"> & {
  type: "model.response.observed";
  upstreamRequestIdHash: string;
  timestampSource: "receipt";
  usageSource: "native-normalized";
  usageScope: "response";
  usage?: DiagnosticModelCallUsage;
};
type IsolatedCompletionPurpose = "isolated-completion" | "session-activity-summary" | "session-observer" | "conversation-label" | "composer-prediction" | "progress-narration" | "transcript-summary" | "skill-diet" | "plugin-completion" | "notification-summary";
type DiagnosticModelUsageFields = {
  type: "model.usage";
  channel?: string;
  agentId?: string;
  provider?: string;
  model?: string;
  purpose?: IsolatedCompletionPurpose;
  runtimeKind?: "cli" | "harness";
  completionId?: string;
  attemptId?: string;
  usageReport?: {
    state: "available" | "unavailable";
  };
  usage: {
    input?: number;
    output?: number;
    cacheRead?: number;
    cacheWrite?: number;
    promptTokens?: number;
    total?: number;
  };
  lastCallUsage?: {
    input?: number;
    output?: number;
    cacheRead?: number;
    cacheWrite?: number;
    total?: number;
  };
  context?: {
    limit?: number;
    used?: number;
  };
  costUsd?: number;
  durationMs?: number;
};
type ExecProcessFailureKind = "shell-command-not-found" | "shell-not-executable" | "overall-timeout" | "no-output-timeout" | "memory-limit" | "signal" | "aborted" | "runtime-error";
type SessionEventRowsResetCause = "close" | "delivery-lost" | "generation" | "evicted" | "projection";
type SessionsListBaseMissReason = "unknown-base" | "all-rows-changed";
type ChatHistoryResetReason = "transcript-edit" | "invalid-cursor" | "missing-transcript" | "unsupported" | "too-large" | "history-marker" | "display-refresh" | "pending-error" | "unknown";
type SessionsListAttribution = {
  clientKind: GatewayClientId;
  source: "wire" | "internal";
  callerSource: NonNullable<SessionsListParams["source"]> | "unspecified";
  rowMode: NonNullable<SessionsListParams["rowMode"]> | "full" | "other";
  filter: "search" | "children" | "owner" | "involving" | "active" | "general";
};
type DiagnosticGatewayRpcFields = {
  type: "gateway.rpc";
  method: string;
} & ({
  phase: "received";
  clientKind?: "control-ui" | "macos" | "ios" | "android" | "cli" | "node" | "plugin" | "other";
  cronList?: {
    clientKind: GatewayClientId;
    source: "wire" | "internal";
    scope: "global" | "agent" | "session";
    compact: boolean;
    page: "first" | "append";
  };
  sessionsList?: SessionsListAttribution;
  modelsList?: {
    clientKind: GatewayClientId;
    source: "wire" | "internal";
    view: "default" | "configured" | "provider-config" | "all" | "other";
    scope: "global" | "agent" | "session" | "auth-profile";
    refresh: boolean;
    preparedOnly: boolean;
  };
} | {
  phase: "response";
  outcome: "ok" | "error" | "unavailable" | "suppressed";
  durationMs: number;
  firstResponse?: boolean;
  responseBytes?: number;
  sessionsList?: SessionsListAttribution & {
    rowsOutcome: "unchanged" | "delta" | "full-no-base" | "full-with-base" | "not-sidebar";
    baseMissReason?: SessionsListBaseMissReason;
  };
  chatHistory?: {
    clientKind: GatewayClientId;
    source: "wire" | "internal";
    shape: "cursor" | "older" | "pending" | "receipt" | "anchor" | "tail";
    limitBucket: "<=20" | "<=80" | "<=200" | ">200";
    outcome: "delta" | "reset" | "page";
    resetReason?: ChatHistoryResetReason;
  };
} | {
  phase: "handler";
  outcome: "returned" | "threw";
  durationMs: number;
  admissionMs: number;
  heapDeltaBytes?: number;
} | {
  phase: "dispatch";
  outcome: "returned" | "threw" | "rejected" | "cancelled";
  durationMs: number;
  queueWaitMs?: number;
  response: "none" | "sent" | "unavailable" | "suppressed";
});
type GatewayWsPresenceMode = "delta" | "reset" | "legacy";
type GatewayWsSessionEventAttribution = {
  reason: string;
  delivery: "subscribed" | "roster";
};
type DiagnosticGatewayWsFields = {
  type: "gateway.ws.event";
  event: string;
  count: number;
  bytes: number;
  wireBytes?: number;
  frameBytes?: Record<string, number>;
  sessionEvent?: GatewayWsSessionEventAttribution;
  presenceMode?: GatewayWsPresenceMode;
} | {
  type: "gateway.ws.connections";
  operators: number;
};
type DiagnosticGatewayFields = DiagnosticGatewayRpcFields | DiagnosticGatewayWsFields | {
  type: "sessions.list.baseline.retired";
  cause: "projection-revision" | "config" | "identity" | "selection-reset" | "view-evicted" | "history-evicted";
} | {
  type: "sessions.list.retention";
  views: number;
  refs: number;
  estimatedBytes: number;
} | {
  type: "sessions.projection.retention";
  projections: number;
  entries: number;
  estimatedBytes: number;
  truncatedProjections: number;
} | {
  type: "sessions.event.retention";
  entries: number;
  estimatedBytes: number;
} | {
  type: "sessions.event.rows.reset";
  cause: SessionEventRowsResetCause;
  count: number;
};
type DiagnosticSessionState = "idle" | "processing" | "waiting";
type DiagnosticSessionEvent = DiagnosticBaseEvent & Pick<DiagnosticRunScopeFields, "sessionKey" | "sessionId">;
type DiagnosticUsageEvent = DiagnosticSessionEvent & DiagnosticModelUsageFields;
type DiagnosticFailoverEvent = DiagnosticSessionEvent & {
  type: "model.failover";
  lane?: string;
  fromProvider?: string;
  fromModel?: string;
  toProvider?: string;
  toModel?: string;
  reason: string;
  cascadeDepth?: number;
  suspended?: boolean;
};
type DiagnosticSecurityEventActor = {
  kind: "operator" | "node" | "agent" | "plugin" | "channel_sender" | "system";
  idHash?: string;
  deviceIdHash?: string;
  channel?: string;
  role?: string;
  scopes?: string[];
};
type DiagnosticSecurityEventTarget = {
  kind: "gateway" | "device" | "node" | "tool" | "plugin" | "secret_ref" | "channel" | "config" | "session";
  idHash?: string;
  name?: string;
  owner?: string;
};
type DiagnosticSecurityEventPolicy = {
  id?: string;
  decision?: "allow" | "deny" | "ask" | "auto" | "full" | "not_applicable";
  reason?: string;
};
type DiagnosticSecurityEventControl = {
  id?: string;
  family?: "auth" | "authorization" | "approval" | "sandbox" | "secret" | "supply_chain";
};
type DiagnosticSecurityEvent = DiagnosticBaseEvent & {
  type: "security.event";
  eventId: string;
  category: "auth" | "approval" | "tool" | "plugin" | "secret" | "channel" | "config" | "audit" | "telemetry";
  action: string;
  outcome: "success" | "failure" | "denied" | "error";
  severity: "info" | "low" | "medium" | "high" | "critical";
  actor?: DiagnosticSecurityEventActor;
  target?: DiagnosticSecurityEventTarget;
  policy?: DiagnosticSecurityEventPolicy;
  control?: DiagnosticSecurityEventControl;
  reason?: string;
  attributes?: Record<string, string | number | boolean>;
};
type DiagnosticWebhookReceivedEvent = DiagnosticBaseEvent & {
  type: "webhook.received";
  channel: string;
  updateType?: string;
  chatId?: number | string;
};
type DiagnosticWebhookProcessedEvent = DiagnosticBaseEvent & {
  type: "webhook.processed";
  channel: string;
  updateType?: string;
  chatId?: number | string;
  durationMs?: number;
};
type DiagnosticWebhookErrorEvent = DiagnosticBaseEvent & {
  type: "webhook.error";
  channel: string;
  updateType?: string;
  chatId?: number | string;
  error: string;
};
type DiagnosticMessageQueuedEvent = DiagnosticSessionEvent & {
  type: "message.queued";
  channel?: string;
  source: string;
  queueDepth?: number;
};
type DiagnosticMessageReceivedEvent = DiagnosticSessionEvent & {
  type: "message.received";
  channel?: string;
  messageId?: number | string;
  chatId?: number | string;
  source: string;
};
type DiagnosticMessageDispatchStartedEvent = DiagnosticSessionEvent & {
  type: "message.dispatch.started";
  channel?: string;
  source: string;
};
type DiagnosticMessageDispatchCompletedEvent = DiagnosticSessionEvent & {
  type: "message.dispatch.completed";
  channel?: string;
  source: string;
  durationMs: number;
  outcome: "completed" | "skipped" | "error";
  reason?: string;
  error?: string;
};
type DiagnosticMessageProcessedEvent = DiagnosticSessionEvent & {
  type: "message.processed";
  channel: string;
  messageId?: number | string;
  chatId?: number | string;
  agentId?: string;
  durationMs?: number;
  outcome: "completed" | "skipped" | "error";
  reason?: string;
  error?: string;
};
type DiagnosticMessageDeliveryKind = "text" | "media" | "edit" | "reaction" | "other";
type DiagnosticMessageDeliveryBaseEvent = DiagnosticBaseEvent & {
  channel: string;
  sessionKey?: string;
  deliveryKind: DiagnosticMessageDeliveryKind;
};
type DiagnosticMessageDeliveryStartedEvent = DiagnosticMessageDeliveryBaseEvent & {
  type: "message.delivery.started";
};
type DiagnosticMessageDeliveryCompletedEvent = DiagnosticMessageDeliveryBaseEvent & {
  type: "message.delivery.completed";
  durationMs: number;
  resultCount: number;
};
type DiagnosticMessageDeliveryErrorEvent = DiagnosticMessageDeliveryBaseEvent & {
  type: "message.delivery.error";
  durationMs: number;
  errorCategory: string;
};
type DiagnosticTalkEvent = DiagnosticBaseEvent & {
  type: "talk.event";
  sessionId?: string;
  turnId?: string;
  captureId?: string;
  talkEventType: TalkEventType;
  mode: TalkMode;
  transport: TalkTransport;
  brain: TalkBrain;
  provider?: string;
  final?: boolean;
  durationMs?: number;
  byteLength?: number;
};
type DiagnosticSessionStateEvent = DiagnosticSessionEvent & {
  type: "session.state";
  prevState?: DiagnosticSessionState;
  state: DiagnosticSessionState;
  reason?: string;
  queueDepth?: number;
};
type DiagnosticSessionActiveWorkKind = "embedded_run" | "model_call" | "tool_call";
type DiagnosticSessionAttentionClassification = "long_running" | "blocked_tool_call" | "stalled_agent_run" | "stale_session_state";
type DiagnosticSessionAttentionBaseEvent = DiagnosticSessionEvent & {
  state: DiagnosticSessionState;
  ageMs: number;
  queueDepth?: number;
  reason?: string;
  classification: DiagnosticSessionAttentionClassification;
  activeWorkKind?: DiagnosticSessionActiveWorkKind;
  lastProgressAgeMs?: number;
  lastProgressReason?: string;
  activeToolName?: string;
  activeToolCallId?: string;
  activeToolAgeMs?: number;
  repeatedRequestNoProgressAgeMs?: number;
  terminalProgressStale?: boolean;
};
type DiagnosticSessionLongRunningEvent = DiagnosticSessionAttentionBaseEvent & {
  type: "session.long_running";
  classification: "long_running";
};
type DiagnosticSessionStalledEvent = DiagnosticSessionAttentionBaseEvent & {
  type: "session.stalled";
  classification: "blocked_tool_call" | "stalled_agent_run";
};
type DiagnosticSessionStuckEvent = DiagnosticSessionAttentionBaseEvent & {
  type: "session.stuck";
  classification: "stale_session_state";
};
type DiagnosticSessionRecoveryStatus = "aborted" | "released" | "skipped" | "noop" | "failed";
type DiagnosticSessionRecoveryBaseEvent = DiagnosticSessionEvent & {
  state: DiagnosticSessionState;
  stateGeneration?: number;
  ageMs: number;
  queueDepth?: number;
  reason?: string;
  activeWorkKind?: DiagnosticSessionActiveWorkKind;
  allowActiveAbort?: boolean;
};
type DiagnosticSessionRecoveryRequestedEvent = DiagnosticSessionRecoveryBaseEvent & {
  type: "session.recovery.requested";
};
type DiagnosticSessionRecoveryCompletedEvent = DiagnosticSessionRecoveryBaseEvent & {
  type: "session.recovery.completed";
  status: DiagnosticSessionRecoveryStatus;
  action: string;
  outcomeReason?: string;
  released?: number;
  stale?: boolean;
};
type DiagnosticSessionTurnCreatedEvent = DiagnosticSessionEvent & {
  type: "session.turn.created";
  runId: string;
  agentId?: string;
  channel?: string;
  trigger: "user" | "event" | "heartbeat";
};
type DiagnosticLaneEnqueueEvent = DiagnosticBaseEvent & {
  type: "queue.lane.enqueue";
  lane: string;
  queueSize: number;
};
type DiagnosticLaneDequeueEvent = DiagnosticBaseEvent & {
  type: "queue.lane.dequeue";
  lane: string;
  queueSize: number;
  waitMs: number;
};
type DiagnosticRunAttemptEvent = DiagnosticSessionEvent & {
  type: "run.attempt";
  runId: string;
  attempt: number;
};
type DiagnosticRunProgressEvent = DiagnosticSessionEvent & {
  type: "run.progress";
  runId?: string;
  reason: string;
};
type DiagnosticRunExecutionPhaseEvent = DiagnosticBaseEvent & EmbeddedAgentExecutionPhaseInfo & {
  type: "run.execution_phase";
  sessionKey?: string;
  sessionId: string;
  runId: string;
};
type DiagnosticHeartbeatEvent = DiagnosticBaseEvent & {
  type: "diagnostic.heartbeat";
  webhooks: {
    received: number;
    processed: number;
    errors: number;
  };
  active: number;
  waiting: number;
  queued: number;
};
type DiagnosticLivenessWarningReason = "event_loop_delay" | "event_loop_utilization" | "cpu";
type DiagnosticPhaseDetails = Record<string, string | number | boolean>;
type DiagnosticPhaseSnapshot = {
  name: string;
  startedAt: number;
  endedAt?: number;
  durationMs?: number;
  cpuUserMs?: number;
  cpuSystemMs?: number;
  cpuTotalMs?: number;
  cpuCoreRatio?: number;
  details?: DiagnosticPhaseDetails;
};
type DiagnosticLivenessWarningEvent = DiagnosticBaseEvent & {
  type: "diagnostic.liveness.warning";
  reasons: DiagnosticLivenessWarningReason[];
  intervalMs: number;
  degradedSinceMs?: number;
  eventLoopDelayP99Ms?: number;
  eventLoopDelayMaxMs?: number;
  eventLoopUtilization?: number;
  cpuUserMs?: number;
  cpuSystemMs?: number;
  cpuTotalMs?: number;
  cpuCoreRatio?: number;
  active: number;
  waiting: number;
  queued: number;
  phase?: string;
  recentPhases?: DiagnosticPhaseSnapshot[];
  activeWorkLabels?: string[];
  waitingWorkLabels?: string[];
  queuedWorkLabels?: string[];
};
type DiagnosticPhaseCompletedEvent = DiagnosticBaseEvent & DiagnosticPhaseSnapshot & {
  type: "diagnostic.phase.completed";
};
type DiagnosticToolLoopEvent = DiagnosticSessionEvent & {
  type: "tool.loop";
  agentId?: string;
  toolName: string;
  level: "warning" | "critical";
  action: "warn" | "block";
  detector: "tool_repeat";
  count: number;
  message: string;
  pairedToolName?: string;
};
type DiagnosticToolParamsSummary = {
  kind: "object";
} | {
  kind: "array";
  length: number;
} | {
  kind: "string";
  length: number;
} | {
  kind: "number" | "boolean" | "null" | "undefined" | "other";
};
type DiagnosticToolSource = "channel" | "core" | "mcp" | "plugin";
type DiagnosticToolTerminalReason = "failed" | "cancelled" | "timed_out";
type DiagnosticToolExecutionBaseEvent = DiagnosticSessionEvent & {
  runId?: string;
  agentId?: string;
  sourceTimestampMs?: number;
  toolName: string;
  toolSource?: DiagnosticToolSource;
  toolOwner?: string;
  toolCallId?: string;
  paramsSummary?: DiagnosticToolParamsSummary;
  mutatingAction?: boolean;
};
type DiagnosticToolExecutionStartedEvent = DiagnosticToolExecutionBaseEvent & {
  type: "tool.execution.started";
};
type DiagnosticToolExecutionCompletedEvent = DiagnosticToolExecutionBaseEvent & {
  type: "tool.execution.completed";
  durationMs: number;
};
type DiagnosticToolExecutionErrorEvent = DiagnosticToolExecutionBaseEvent & {
  type: "tool.execution.error";
  durationMs: number;
  errorCategory: string;
  errorCode?: string;
  terminalReason?: DiagnosticToolTerminalReason;
};
type DiagnosticToolExecutionBlockedEvent = DiagnosticToolExecutionBaseEvent & {
  type: "tool.execution.blocked";
  deniedReason: string;
  reason: string;
};
type DiagnosticSkillUsedEvent = DiagnosticSessionEvent & {
  type: "skill.used";
  runId?: string;
  agentId?: string;
  skillName: string;
  skillSource: "bundled" | "unknown" | "workspace";
  activation: "command" | "read";
  skillFingerprint?: string;
  toolName?: string;
  toolCallId?: string;
};
type DiagnosticExecProcessCompletedEvent = DiagnosticBaseEvent & {
  type: "exec.process.completed";
  sessionKey?: string;
  target: "host" | "sandbox";
  mode: "child" | "pty";
  outcome: "completed" | "failed";
  durationMs: number;
  commandLength: number;
  exitCode?: number;
  exitSignal?: string;
  timedOut?: boolean;
  failureKind?: ExecProcessFailureKind;
};
type DiagnosticExecApprovalFollowupSuppressedEvent = DiagnosticBaseEvent & {
  type: "exec.approval.followup_suppressed";
  approvalId: string;
  reason: "session_rebound";
  phase: "direct_delivery" | "gateway_preflight";
};
type DiagnosticRunBaseEvent = DiagnosticBaseEvent & DiagnosticRunScopeFields;
type DiagnosticRunStartedEvent = DiagnosticRunBaseEvent & {
  type: "run.started";
};
type DiagnosticRunCompletedEvent = DiagnosticRunBaseEvent & {
  type: "run.completed";
  durationMs: number;
  outcome: "completed" | "aborted" | "blocked" | "error";
  errorCategory?: string;
  blockedBy?: string;
};
type DiagnosticHarnessRunPhase = "prepare" | "start" | "send" | "resolve" | "cleanup";
type DiagnosticHarnessRunOutcome = "completed" | "aborted" | "timed_out" | "error";
type DiagnosticHarnessRunBaseEvent = DiagnosticBaseEvent & DiagnosticRunScopeFields & {
  harnessId: string;
  pluginId?: string;
};
type DiagnosticHarnessRunStartedEvent = DiagnosticHarnessRunBaseEvent & {
  type: "harness.run.started";
};
type DiagnosticAgentCommentaryEvent = DiagnosticBaseEvent & DiagnosticAgentCommentaryFields;
type DiagnosticHarnessRunCompletedEvent = DiagnosticHarnessRunBaseEvent & {
  type: "harness.run.completed";
  durationMs: number;
  outcome: DiagnosticHarnessRunOutcome;
  errorCategory?: string;
  resultClassification?: "empty" | "reasoning-only" | "planning-only";
  yieldDetected?: boolean;
  itemLifecycle?: {
    startedCount: number;
    completedCount: number;
    activeCount: number;
  };
};
type DiagnosticHarnessRunErrorEvent = DiagnosticHarnessRunBaseEvent & {
  type: "harness.run.error";
  durationMs: number;
  phase: DiagnosticHarnessRunPhase;
  errorCategory: string;
  cleanupFailed?: boolean;
};
type DiagnosticContextAssembledEvent = DiagnosticSessionEvent & {
  type: "context.assembled";
  runId: string;
  provider: string;
  model: string;
  channel?: string;
  trigger?: string;
  messageCount: number;
  historyTextChars: number;
  historyImageBlocks: number;
  maxMessageTextChars: number;
  systemPromptChars: number;
  promptChars: number;
  promptImages: number;
  contextTokenBudget?: number;
  reserveTokens?: number;
};
type DiagnosticMemorySampleEvent = DiagnosticBaseEvent & {
  type: "diagnostic.memory.sample";
  memory: DiagnosticMemoryUsage;
  uptimeMs?: number;
};
type DiagnosticMemoryPressureEvent = DiagnosticBaseEvent & DiagnosticMemoryPressureFields;
type DiagnosticPayloadLargeEvent = DiagnosticBaseEvent & {
  type: "payload.large";
  surface: string;
  action: "rejected" | "truncated" | "chunked";
  bytes?: number;
  limitBytes?: number;
  count?: number;
  channel?: string;
  pluginId?: string;
  reason?: string;
};
type DiagnosticLogRecordEvent = DiagnosticBaseEvent & {
  type: "log.record";
  level: string;
  message: string;
  loggerName?: string;
  loggerParents?: string[];
  attributes?: Record<string, string | number | boolean>;
  code?: {
    line?: number;
    functionName?: string;
  };
};
type DiagnosticTelemetryExporterEvent = DiagnosticBaseEvent & {
  type: "telemetry.exporter";
  exporter: string;
  signal: "traces" | "metrics" | "logs";
  status: "started" | "failure" | "dropped";
  reason?: "configured" | "emit_failed" | "handler_failed" | "queue_full" | "shutdown_failed" | "start_failed" | "unsupported_protocol";
  errorCategory?: string;
};
type DiagnosticEventPayload = (DiagnosticBaseEvent & DiagnosticGatewayFields) | (DiagnosticBaseEvent & DiagnosticRuntimeMeasurementFields) | (DiagnosticBaseEvent & DiagnosticWorkerRequestFields) | DiagnosticUsageEvent | DiagnosticWebhookReceivedEvent | DiagnosticWebhookProcessedEvent | DiagnosticWebhookErrorEvent | DiagnosticMessageQueuedEvent | DiagnosticMessageReceivedEvent | DiagnosticMessageDispatchStartedEvent | DiagnosticMessageDispatchCompletedEvent | DiagnosticMessageProcessedEvent | DiagnosticMessageDeliveryStartedEvent | DiagnosticMessageDeliveryCompletedEvent | DiagnosticMessageDeliveryErrorEvent | DiagnosticTalkEvent | DiagnosticSessionStateEvent | DiagnosticSessionLongRunningEvent | DiagnosticSessionStalledEvent | DiagnosticSessionStuckEvent | DiagnosticSessionRecoveryRequestedEvent | DiagnosticSessionRecoveryCompletedEvent | DiagnosticSessionTurnCreatedEvent | DiagnosticLaneEnqueueEvent | DiagnosticLaneDequeueEvent | DiagnosticRunAttemptEvent | DiagnosticRunProgressEvent | DiagnosticRunExecutionPhaseEvent | DiagnosticHeartbeatEvent | DiagnosticLivenessWarningEvent | DiagnosticPhaseCompletedEvent | DiagnosticToolLoopEvent | DiagnosticToolExecutionStartedEvent | DiagnosticToolExecutionCompletedEvent | DiagnosticToolExecutionErrorEvent | DiagnosticToolExecutionBlockedEvent | DiagnosticSkillUsedEvent | DiagnosticExecProcessCompletedEvent | DiagnosticExecApprovalFollowupSuppressedEvent | DiagnosticRunStartedEvent | DiagnosticRunCompletedEvent | DiagnosticHarnessRunStartedEvent | DiagnosticAgentCommentaryEvent | DiagnosticHarnessRunCompletedEvent | DiagnosticHarnessRunErrorEvent | DiagnosticModelCallStartedEvent | DiagnosticModelCallCompletedEvent | DiagnosticModelCallErrorEvent | DiagnosticModelResponseObservedEvent | (DiagnosticBaseEvent & {
  type: "secret.egress";
  outcome: "forwarded" | "refused";
  substituted: boolean;
}) | (DiagnosticBaseEvent & {
  type: "tool.catalog";
  source: "builtin" | "client";
  mode: "code-mode" | "tool-search";
  toolCount: number;
}) | DiagnosticContextAssembledEvent | DiagnosticMemorySampleEvent | DiagnosticMemoryPressureEvent | (DiagnosticBaseEvent & DiagnosticChildProcessSpawnFields) | DiagnosticPayloadLargeEvent | DiagnosticLogRecordEvent | DiagnosticSecurityEvent | DiagnosticTelemetryExporterEvent | (DiagnosticBaseEvent & DiagnosticAsyncQueueDroppedFields) | DiagnosticFailoverEvent;
type DiagnosticNonSecurityEventPayload = Exclude<DiagnosticEventPayload, DiagnosticSecurityEvent>;
type DiagnosticEventInput = DiagnosticNonSecurityEventPayload extends (infer Event) ? Event extends DiagnosticEventPayload ? Omit<Event, "seq" | "ts"> : never : never;
type DiagnosticModelCallContent = Readonly<{
  inputMessages?: unknown;
  outputMessages?: unknown;
  systemPrompt?: string;
  toolDefinitions?: unknown;
}>;
type DiagnosticToolCallContent = Readonly<{
  toolInput?: unknown;
  toolOutput?: unknown;
}>;
type DiagnosticSkillUsagePrivateData = Readonly<{
  skillFile: string;
}>;
type DiagnosticEventPrivateData = Readonly<{
  errorMessage?: string;
  modelContent?: DiagnosticModelCallContent;
  skillUsage?: DiagnosticSkillUsagePrivateData;
  toolContent?: DiagnosticToolCallContent;
  messageContent?: {
    userPrompt?: string;
    finalResponse?: string;
  };
  harnessContent?: {
    userPrompt?: string;
    finalResponse?: string;
  };
}>;
type DiagnosticEventListener = (evt: DiagnosticEventPayload, metadata: DiagnosticEventMetadata) => void;
type TrustedToolExecutionEvent = Extract<DiagnosticEventPayload, {
  type: "tool.execution.started" | "tool.execution.completed" | "tool.execution.error" | "tool.execution.blocked";
}>;
declare function isDiagnosticsEnabled(config?: OpenClawConfig): boolean;
declare function areDiagnosticsEnabledForProcess(): boolean;
declare function waitForDiagnosticEventsDrained(): Promise<void>;
declare function emitDiagnosticEvent(event: DiagnosticEventInput): void;
declare function emitTrustedDiagnosticEvent(event: DiagnosticEventInput): void;
declare function emitTrustedDiagnosticEventWithPrivateData(event: DiagnosticEventInput, privateData?: DiagnosticEventPrivateData): void;
declare function onInternalDiagnosticEvent(listener: DiagnosticEventListener, filter?: InternalDiagnosticEventInterest<DiagnosticEventPayload["type"]>): () => void;
declare function hasPendingInternalDiagnosticEvent(predicate: (event: DiagnosticEventPayload, metadata: DiagnosticEventMetadata) => boolean): boolean;
declare function onDiagnosticEvent(listener: (evt: DiagnosticEventPayload) => void): () => void;
declare function resetDiagnosticEventsForTest(): void;
export { createDiagnosticTraceContextFromActiveScope as A, TalkEventInput as B, IsolatedCompletionPurpose as C, DiagnosticTraceContext as D, InternalDiagnosticEventInterest as E, isValidDiagnosticTraceId as F, GatewayWorkMetricsSnapshot as G, DiagnosticMemoryUsage as H, normalizeDiagnosticTraceContext as I, EmbeddedAgentExecutionPhase as K, parseDiagnosticTraceparent as L, freezeDiagnosticTraceContext as M, isValidDiagnosticSpanId as N, createChildDiagnosticTraceContext as O, isValidDiagnosticTraceFlags as P, TalkEvent as R, SessionEventRowsResetCause as S, isInternalDiagnosticEventMetadata as T, DiagnosticWorkerRequestFields as U, TalkTransport as V, WorkerRequestKind as W, onInternalDiagnosticEvent as _, DiagnosticModelCallContent as a, GatewayWsPresenceMode as b, DiagnosticToolTerminalReason as c, emitDiagnosticEvent as d, emitTrustedDiagnosticEvent as f, onDiagnosticEvent as g, isDiagnosticsEnabled as h, DiagnosticLivenessWarningReason as i, formatDiagnosticTraceparent as j, createDiagnosticTraceContext as k, TrustedToolExecutionEvent as l, hasPendingInternalDiagnosticEvent as m, DiagnosticEventPayload as n, DiagnosticSessionActiveWorkKind as o, emitTrustedDiagnosticEventWithPrivateData as p, EmbeddedAgentExecutionPhaseInfo as q, DiagnosticEventPrivateData as r, DiagnosticSessionState as s, DiagnosticEventInput as t, areDiagnosticsEnabledForProcess as u, resetDiagnosticEventsForTest as v, DiagnosticEventMetadata as w, GatewayWsSessionEventAttribution as x, waitForDiagnosticEventsDrained as y, TalkEventContext as z };