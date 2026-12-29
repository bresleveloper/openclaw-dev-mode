import { t as ControlUiSettingsPlacement } from "./plugin-control-ui-settings-5SG310yo.js";
import { s as ModelsConfig, u as ModelCatalog, w as AgentSandboxConfig } from "./types.models-Ddzi36YQ.js";
import { _ as ConfigUiHint, f as ChannelConfigRuntimeSchema, g as ConfigUiGroup, h as JsonSchemaObject } from "./zod-schema.implicit-mentions-BaCldYtW.js";
import { t as SchemaContract } from "./schema-contract-CVY-c1S7.js";
import { Ot as MemoryConfig, Q as BroadcastConfig, Tt as ToolsConfig, _ as ChannelsConfig, et as CommandsConfig, ft as TtsConfig, g as OpenClawSchemaShape, h as NodeHostSchema, it as MessagesConfig, kt as MemorySearchConfig, m as McpConfigSchema, r as GatewayConfig, vt as AgentToolsConfig } from "./types.gateway-D8S21s0v.js";
import { j as ConfigSecretInputSchema, y as SsrFPolicyConfigSchema } from "./zod-schema.core-CMG-17UA.js";
import { t as AgentEntrySchema } from "./zod-schema.agent-runtime-DhvWCujK.js";
import { n as AuditConfig } from "./types.base-DWJfwH7G.js";
import { u as SecretInput } from "./types.secrets-D0q6cnk5.js";
import { z } from "zod";
declare const AgentDefaultsSchema: import("zod").ZodOptional<import("zod").ZodObject<{
  params: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodUnknown>>;
  model: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
    primary: import("zod").ZodOptional<import("zod").ZodString>;
    fallbacks: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
  }, import("zod/v4/core").$strict>]>>;
  modelProfile: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"auto">, import("zod").ZodString]>>;
  modelSelectionScope: import("zod").ZodOptional<import("zod").ZodEnum<{
    agent: "agent";
    global: "global";
    session: "session";
  }>>;
  utilityModel: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
    primary: import("zod").ZodOptional<import("zod").ZodString>;
    fallbacks: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
  }, import("zod/v4/core").$strict>]>>;
  decisionModel: import("zod").ZodOptional<import("zod").ZodString>;
  imageModel: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
    primary: import("zod").ZodOptional<import("zod").ZodString>;
    fallbacks: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
    timeoutMs: import("zod").ZodOptional<import("zod").ZodNumber>;
  }, import("zod/v4/core").$strict>]>>;
  mediaModels: import("zod").ZodOptional<import("zod").ZodObject<{
    image: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
      primary: import("zod").ZodOptional<import("zod").ZodString>;
      fallbacks: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
      timeoutMs: import("zod").ZodOptional<import("zod").ZodNumber>;
    }, import("zod/v4/core").$strict>]>>;
    video: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
      primary: import("zod").ZodOptional<import("zod").ZodString>;
      fallbacks: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
      timeoutMs: import("zod").ZodOptional<import("zod").ZodNumber>;
    }, import("zod/v4/core").$strict>]>>;
    music: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
      primary: import("zod").ZodOptional<import("zod").ZodString>;
      fallbacks: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
      timeoutMs: import("zod").ZodOptional<import("zod").ZodNumber>;
    }, import("zod/v4/core").$strict>]>>;
  }, import("zod/v4/core").$strict>>;
  voiceModel: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
    primary: import("zod").ZodOptional<import("zod").ZodString>;
    fallbacks: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
    timeoutMs: import("zod").ZodOptional<import("zod").ZodNumber>;
  }, import("zod/v4/core").$strict>]>>;
  pdfModel: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
    primary: import("zod").ZodOptional<import("zod").ZodString>;
    fallbacks: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
    timeoutMs: import("zod").ZodOptional<import("zod").ZodNumber>;
  }, import("zod/v4/core").$strict>]>>;
  pdfMaxMb: import("zod").ZodOptional<import("zod").ZodNumber>;
  pdfMaxPages: import("zod").ZodOptional<import("zod").ZodNumber>;
  models: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodObject<{
    alias: import("zod").ZodOptional<import("zod").ZodString>;
    params: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodUnknown>>;
    agentRuntime: import("zod").ZodOptional<import("zod").ZodObject<{
      id: import("zod").ZodOptional<import("zod").ZodString>;
    }, import("zod/v4/core").$strict>>;
    pickerRuntimes: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
    codeMode: import("zod").ZodOptional<import("zod").ZodBoolean>;
    streaming: import("zod").ZodOptional<import("zod").ZodBoolean>;
  }, import("zod/v4/core").$strict>>>;
  modelPolicy: import("zod").ZodOptional<import("zod").ZodObject<{
    allow: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
  }, import("zod/v4/core").$strict>>;
  workspace: import("zod").ZodOptional<import("zod").ZodString>;
  workspaceFileMode: import("zod").ZodOptional<import("zod").ZodEnum<{
    "0600": "0600";
    "0620": "0620";
    "0640": "0640";
    "0660": "0660";
  }>>;
  cwd: import("zod").ZodOptional<import("zod").ZodString>;
  skills: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
  silentReply: import("zod").ZodOptional<import("zod").ZodObject<{
    group: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"allow">, import("zod").ZodLiteral<"disallow">]>>;
  }, import("zod/v4/core").$strict>>;
  repoRoot: import("zod").ZodOptional<import("zod").ZodString>;
  skipBootstrap: import("zod").ZodOptional<import("zod").ZodBoolean>;
  skipOptionalBootstrapFiles: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodEnum<{
    "HEARTBEAT.md": "HEARTBEAT.md";
    "IDENTITY.md": "IDENTITY.md";
    "SOUL.md": "SOUL.md";
    "USER.md": "USER.md";
  }>>>;
  contextInjection: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"always">, import("zod").ZodLiteral<"continuation-skip">, import("zod").ZodLiteral<"never">]>>;
  bootstrapMaxChars: import("zod").ZodOptional<import("zod").ZodNumber>;
  bootstrapTotalMaxChars: import("zod").ZodOptional<import("zod").ZodNumber>;
  experimental: import("zod").ZodOptional<import("zod").ZodObject<{
    decisionAssistance: import("zod").ZodOptional<import("zod").ZodBoolean>;
    usageRankedToolIndex: import("zod").ZodOptional<import("zod").ZodBoolean>;
    localModelLean: import("zod").ZodOptional<import("zod").ZodBoolean>;
  }, import("zod/v4/core").$strict>>;
  userTimezone: import("zod").ZodOptional<import("zod").ZodString>;
  startupContext: import("zod").ZodOptional<import("zod").ZodObject<{
    enabled: import("zod").ZodOptional<import("zod").ZodBoolean>;
    applyOn: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"new">, import("zod").ZodLiteral<"reset">]>>>;
    dailyMemoryDays: import("zod").ZodOptional<import("zod").ZodNumber>;
    maxFileBytes: import("zod").ZodOptional<import("zod").ZodNumber>;
    maxFileChars: import("zod").ZodOptional<import("zod").ZodNumber>;
    maxTotalChars: import("zod").ZodOptional<import("zod").ZodNumber>;
  }, import("zod/v4/core").$strict>>;
  contextPruning: import("zod").ZodOptional<import("zod").ZodObject<{
    mode: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"off">, import("zod").ZodLiteral<"cache-ttl">]>>;
    ttl: import("zod").ZodOptional<import("zod").ZodString>;
    tools: import("zod").ZodOptional<import("zod").ZodObject<{
      allow: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
      deny: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
    }, import("zod/v4/core").$strict>>;
    anthropicToolClearing: import("zod").ZodOptional<import("zod").ZodBoolean>;
    hardClear: import("zod").ZodOptional<import("zod").ZodObject<{
      enabled: import("zod").ZodOptional<import("zod").ZodBoolean>;
      placeholder: import("zod").ZodOptional<import("zod").ZodString>;
    }, import("zod/v4/core").$strict>>;
  }, import("zod/v4/core").$strict>>;
  promptCacheKeepWarm: import("zod").ZodOptional<import("zod").ZodBoolean>;
  contextHandoff: import("zod").ZodOptional<import("zod").ZodObject<{
    maxBytes: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>>;
    windowShare: import("zod").ZodOptional<import("zod").ZodNumber>;
  }, import("zod/v4/core").$strict>>;
  compaction: import("zod").ZodOptional<import("zod").ZodObject<{
    enabled: import("zod").ZodOptional<import("zod").ZodBoolean>;
    idle: import("zod").ZodOptional<import("zod").ZodBoolean>;
    keepRecentTokens: import("zod").ZodOptional<import("zod").ZodNumber>;
    postIndexSync: import("zod").ZodOptional<import("zod").ZodEnum<{
      async: "async";
      await: "await";
      off: "off";
    }>>;
    timeoutSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
    memoryFlush: import("zod").ZodOptional<import("zod").ZodObject<{
      enabled: import("zod").ZodOptional<import("zod").ZodBoolean>;
      softThresholdTokens: import("zod").ZodOptional<import("zod").ZodNumber>;
      forceFlushTranscriptBytes: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>>;
    }, import("zod/v4/core").$strict>>;
    maxActiveTranscriptBytes: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodNumber, import("zod").ZodString]>>;
    notifyUser: import("zod").ZodOptional<import("zod").ZodBoolean>;
  }, import("zod/v4/core").$strict>>;
  embeddedAgent: import("zod").ZodOptional<import("zod").ZodObject<{
    projectSettingsPolicy: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"trusted">, import("zod").ZodLiteral<"sanitize">, import("zod").ZodLiteral<"ignore">]>>;
    executionContract: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"default">, import("zod").ZodLiteral<"strict-agentic">]>>;
    cyberFailover: import("zod").ZodOptional<import("zod").ZodObject<{
      mode: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"auto">, import("zod").ZodLiteral<"off">]>>;
      cooloffMs: import("zod").ZodOptional<import("zod").ZodNumber>;
    }, import("zod/v4/core").$strict>>;
  }, import("zod/v4/core").$strict>>;
  thinkingDefault: import("zod").ZodOptional<import("zod").ZodEnum<{
    adaptive: "adaptive";
    high: "high";
    low: "low";
    max: "max";
    medium: "medium";
    minimal: "minimal";
    off: "off";
    persistent: "persistent";
    ultra: "ultra";
    xhigh: "xhigh";
  }>>;
  fastModeDefault: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodBoolean, import("zod").ZodLiteral<"auto">, import("zod").ZodLiteral<"ultrafast">]>>;
  verboseDefault: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"off">, import("zod").ZodLiteral<"on">, import("zod").ZodLiteral<"full">]>>;
  toolProgressDetail: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"explain">, import("zod").ZodLiteral<"raw">]>>;
  reasoningDefault: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"off">, import("zod").ZodLiteral<"on">, import("zod").ZodLiteral<"stream">]>>;
  elevatedDefault: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"off">, import("zod").ZodLiteral<"on">, import("zod").ZodLiteral<"ask">, import("zod").ZodLiteral<"full">]>>;
  blockStreamingDefault: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"off">, import("zod").ZodLiteral<"on">]>>;
  blockStreamingBreak: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"text_end">, import("zod").ZodLiteral<"message_end">]>>;
  timeoutSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
  mediaMaxMb: import("zod").ZodOptional<import("zod").ZodNumber>;
  imageMaxDimensionPx: import("zod").ZodOptional<import("zod").ZodNumber>;
  imageQuality: import("zod").ZodOptional<import("zod").ZodEnum<{
    auto: "auto";
    balanced: "balanced";
    efficient: "efficient";
    high: "high";
  }>>;
  typingIntervalSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
  systemAgent: import("zod").ZodOptional<import("zod").ZodObject<{
    agentId: import("zod").ZodOptional<import("zod").ZodString>;
  }, import("zod/v4/core").$strict>>;
  authInheritance: import("zod").ZodOptional<import("zod").ZodObject<{
    agentId: import("zod").ZodOptional<import("zod").ZodString>;
  }, import("zod/v4/core").$strict>>;
  sessionStore: import("zod").ZodOptional<import("zod").ZodObject<{
    agentId: import("zod").ZodOptional<import("zod").ZodString>;
  }, import("zod/v4/core").$strict>>;
  cliLiveSessionMinFreeMiB: import("zod").ZodOptional<import("zod").ZodNumber>;
  maxConcurrent: import("zod").ZodOptional<import("zod").ZodNumber>;
  subagents: import("zod").ZodOptional<import("zod").ZodObject<{
    delegationMode: import("zod").ZodOptional<import("zod").ZodEnum<{
      prefer: "prefer";
      suggest: "suggest";
    }>>;
    allowAgents: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
    maxConcurrent: import("zod").ZodOptional<import("zod").ZodNumber>;
    maxSpawnDepth: import("zod").ZodOptional<import("zod").ZodNumber>;
    maxChildrenPerAgent: import("zod").ZodOptional<import("zod").ZodNumber>;
    archiveAfterMinutes: import("zod").ZodOptional<import("zod").ZodNumber>;
    model: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodObject<{
      primary: import("zod").ZodOptional<import("zod").ZodString>;
      fallbacks: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
    }, import("zod/v4/core").$strict>]>>;
    thinking: import("zod").ZodOptional<import("zod").ZodString>;
    runTimeoutSeconds: import("zod").ZodOptional<import("zod").ZodNumber>;
    announceTimeoutMs: import("zod").ZodOptional<import("zod").ZodNumber>;
    requireAgentId: import("zod").ZodOptional<import("zod").ZodBoolean>;
  }, import("zod/v4/core").$strict>>;
  contextLimits: import("zod").ZodOptional<import("zod").ZodObject<{
    memoryGetMaxChars: import("zod").ZodOptional<import("zod").ZodNumber>;
  }, import("zod/v4/core").$strict>>;
  blockStreamingChunk: import("zod").ZodOptional<import("zod").ZodObject<{
    minChars: import("zod").ZodOptional<import("zod").ZodNumber>;
    maxChars: import("zod").ZodOptional<import("zod").ZodNumber>;
    breakPreference: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"paragraph">, import("zod").ZodLiteral<"newline">, import("zod").ZodLiteral<"sentence">]>>;
  }, import("zod/v4/core").$strict>>;
  blockStreamingCoalesce: import("zod").ZodOptional<import("zod").ZodObject<{
    minChars: import("zod").ZodOptional<import("zod").ZodNumber>;
    maxChars: import("zod").ZodOptional<import("zod").ZodNumber>;
    idleMs: import("zod").ZodOptional<import("zod").ZodNumber>;
  }, import("zod/v4/core").$strict>>;
  humanDelay: import("zod").ZodOptional<import("zod").ZodObject<{
    mode: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"off">, import("zod").ZodLiteral<"natural">, import("zod").ZodLiteral<"custom">]>>;
    minMs: import("zod").ZodOptional<import("zod").ZodNumber>;
    maxMs: import("zod").ZodOptional<import("zod").ZodNumber>;
  }, import("zod/v4/core").$strict>>;
  typingMode: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"never">, import("zod").ZodLiteral<"instant">, import("zod").ZodLiteral<"thinking">, import("zod").ZodLiteral<"message">]>>;
  sandbox: import("zod").ZodOptional<import("zod").ZodObject<{
    mode: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"off">, import("zod").ZodLiteral<"non-main">, import("zod").ZodLiteral<"all">]>>;
    backend: import("zod").ZodOptional<import("zod").ZodString>;
    dangerous_network_mode: import("zod").ZodOptional<import("zod").ZodBoolean>;
    workspaceAccess: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"none">, import("zod").ZodLiteral<"ro">, import("zod").ZodLiteral<"rw">]>>;
    sessionToolsVisibility: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"spawned">, import("zod").ZodLiteral<"all">]>>;
    scope: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodLiteral<"session">, import("zod").ZodLiteral<"agent">, import("zod").ZodLiteral<"shared">]>>;
    workspaceRoot: import("zod").ZodOptional<import("zod").ZodString>;
    docker: import("zod").ZodOptional<import("zod").ZodObject<{
      image: import("zod").ZodOptional<import("zod").ZodString>;
      containerPrefix: import("zod").ZodOptional<import("zod").ZodString>;
      workdir: import("zod").ZodOptional<import("zod").ZodString>;
      readOnlyRoot: import("zod").ZodOptional<import("zod").ZodBoolean>;
      tmpfs: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
      network: import("zod").ZodOptional<import("zod").ZodString>;
      user: import("zod").ZodOptional<import("zod").ZodString>;
      capDrop: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
      env: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
      setupCommand: import("zod").ZodOptional<import("zod").ZodPipe<import("zod").ZodPipe<import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodArray<import("zod").ZodString>]>, import("zod").ZodTransform<string, string | string[]>>, import("zod").ZodString>>;
      pidsLimit: import("zod").ZodOptional<import("zod").ZodNumber>;
      memory: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodNumber]>>;
      memorySwap: import("zod").ZodOptional<import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodNumber]>>;
      cpus: import("zod").ZodOptional<import("zod").ZodNumber>;
      gpus: import("zod").ZodOptional<import("zod").ZodString>;
      ulimits: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodNumber, import("zod").ZodObject<{
        soft: import("zod").ZodOptional<import("zod").ZodNumber>;
        hard: import("zod").ZodOptional<import("zod").ZodNumber>;
      }, import("zod/v4/core").$strict>]>>>;
      seccompProfile: import("zod").ZodOptional<import("zod").ZodString>;
      apparmorProfile: import("zod").ZodOptional<import("zod").ZodString>;
      dns: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
      extraHosts: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
      binds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
      dangerouslyAllowReservedContainerTargets: import("zod").ZodOptional<import("zod").ZodBoolean>;
      dangerouslyAllowExternalBindSources: import("zod").ZodOptional<import("zod").ZodBoolean>;
      dangerouslyAllowContainerNamespaceJoin: import("zod").ZodOptional<import("zod").ZodBoolean>;
    }, import("zod/v4/core").$strict>>;
    ssh: import("zod").ZodOptional<import("zod").ZodObject<{
      target: import("zod").ZodOptional<import("zod").ZodString>;
      command: import("zod").ZodOptional<import("zod").ZodString>;
      workspaceRoot: import("zod").ZodOptional<import("zod").ZodString>;
      strictHostKeyChecking: import("zod").ZodOptional<import("zod").ZodBoolean>;
      updateHostKeys: import("zod").ZodOptional<import("zod").ZodBoolean>;
      identityFile: import("zod").ZodOptional<import("zod").ZodString>;
      certificateFile: import("zod").ZodOptional<import("zod").ZodString>;
      knownHostsFile: import("zod").ZodOptional<import("zod").ZodString>;
      identityData: import("zod").ZodOptional<ConfigSecretInputSchema>;
      certificateData: import("zod").ZodOptional<ConfigSecretInputSchema>;
      knownHostsData: import("zod").ZodOptional<ConfigSecretInputSchema>;
    }, import("zod/v4/core").$strict>>;
    browser: import("zod").ZodOptional<import("zod").ZodObject<{
      enabled: import("zod").ZodOptional<import("zod").ZodBoolean>;
      image: import("zod").ZodOptional<import("zod").ZodString>;
      containerPrefix: import("zod").ZodOptional<import("zod").ZodString>;
      network: import("zod").ZodOptional<import("zod").ZodString>;
      cdpPort: import("zod").ZodOptional<import("zod").ZodNumber>;
      cdpSourceRange: import("zod").ZodOptional<import("zod").ZodString>;
      vncPort: import("zod").ZodOptional<import("zod").ZodNumber>;
      noVncPort: import("zod").ZodOptional<import("zod").ZodNumber>;
      headless: import("zod").ZodOptional<import("zod").ZodBoolean>;
      noVncEnabled: import("zod").ZodOptional<import("zod").ZodBoolean>;
      allowHostControl: import("zod").ZodOptional<import("zod").ZodBoolean>;
      autoStart: import("zod").ZodOptional<import("zod").ZodBoolean>;
      autoStartTimeoutMs: import("zod").ZodOptional<import("zod").ZodNumber>;
      binds: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
    }, import("zod/v4/core").$strict>>;
    prune: import("zod").ZodOptional<import("zod").ZodObject<{
      idleHours: import("zod").ZodOptional<import("zod").ZodNumber>;
      maxAgeDays: import("zod").ZodOptional<import("zod").ZodNumber>;
    }, import("zod/v4/core").$strict>>;
  }, import("zod/v4/core").$strict>>;
}, import("zod/v4/core").$strict>>;
type SchemaAgentDefaultsConfig = NonNullable<z.input<typeof AgentDefaultsSchema>>;
type SubagentDelegationMode = NonNullable<NonNullable<SchemaAgentDefaultsConfig["subagents"]>["delegationMode"]>;
type AgentModelEntryConfig = NonNullable<SchemaAgentDefaultsConfig["models"]>[string];
type AgentContextLimitsConfig = NonNullable<SchemaAgentDefaultsConfig["contextLimits"]>;
type AgentDefaultsConfig = Omit<SchemaAgentDefaultsConfig, "sandbox"> & {
  /** @deprecated Doctor input only; proactive checks are ordinary automation jobs. */
  heartbeat?: LegacyHeartbeatConfig;
  sandbox?: AgentSandboxConfig;
};
type LegacyHeartbeatConfig = {
  agentId?: string;
  every?: string;
  activeHours?: {
    start?: string;
    end?: string;
    timezone?: string;
  };
  model?: string;
  session?: string;
  target?: string;
  directPolicy?: "allow" | "block";
  to?: string;
  accountId?: string;
  prompt?: string;
  timeoutSeconds?: number;
  lightContext?: boolean;
  isolatedSession?: boolean;
};
declare const BindingsSchema: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
  type: z.ZodOptional<z.ZodLiteral<"route">>;
  agentId: z.ZodString;
  comment: z.ZodOptional<z.ZodString>;
  match: z.ZodObject<{
    channel: z.ZodString;
    accountId: z.ZodOptional<z.ZodString>;
    peer: z.ZodOptional<z.ZodObject<{
      kind: z.ZodUnion<readonly [z.ZodLiteral<"direct">, z.ZodLiteral<"group">, z.ZodLiteral<"channel">]>;
      id: z.ZodString;
    }, z.core.$strict>>;
    guildId: z.ZodOptional<z.ZodString>;
    teamId: z.ZodOptional<z.ZodString>;
    roles: z.ZodOptional<z.ZodArray<z.ZodString>>;
  }, z.core.$strict>;
  session: z.ZodOptional<z.ZodObject<{
    dmScope: z.ZodOptional<z.ZodEnum<{
      main: "main";
      "per-account-channel-peer": "per-account-channel-peer";
      "per-channel-peer": "per-channel-peer";
      "per-peer": "per-peer";
    }>>;
    groupScope: z.ZodOptional<z.ZodEnum<{
      main: "main";
      "per-group": "per-group";
    }>>;
  }, z.core.$strict>>;
}, z.core.$strict>, z.ZodObject<{
  type: z.ZodLiteral<"acp">;
  agentId: z.ZodString;
  comment: z.ZodOptional<z.ZodString>;
  match: z.ZodObject<{
    channel: z.ZodString;
    accountId: z.ZodOptional<z.ZodString>;
    peer: z.ZodOptional<z.ZodObject<{
      kind: z.ZodUnion<readonly [z.ZodLiteral<"direct">, z.ZodLiteral<"group">, z.ZodLiteral<"channel">]>;
      id: z.ZodString;
    }, z.core.$strict>>;
    guildId: z.ZodOptional<z.ZodString>;
    teamId: z.ZodOptional<z.ZodString>;
    roles: z.ZodOptional<z.ZodArray<z.ZodString>>;
  }, z.core.$strict>;
  acp: z.ZodOptional<z.ZodObject<{
    mode: z.ZodOptional<z.ZodEnum<{
      oneshot: "oneshot";
      persistent: "persistent";
    }>>;
    label: z.ZodOptional<z.ZodString>;
    cwd: z.ZodOptional<z.ZodString>;
    backend: z.ZodOptional<z.ZodString>;
  }, z.core.$strict>>;
}, z.core.$strict>]>>>;
type SchemaAgentBinding = NonNullable<z.input<typeof BindingsSchema>>[number];
type AgentRouteBinding = Extract<SchemaAgentBinding, {
  type?: "route";
}>;
type AgentAcpBinding = Extract<SchemaAgentBinding, {
  type: "acp";
}>;
type AgentBinding = AgentRouteBinding | AgentAcpBinding;
type AgentConfig = Omit<z.input<typeof AgentEntrySchema>, "memory" | "tts" | "sandbox" | "tools"> & {
  /** @deprecated Doctor input only; per-agent checks are ordinary automation jobs. */
  heartbeat?: Omit<NonNullable<AgentDefaultsConfig["heartbeat"]>, "agentId">;
  memory?: {
    search?: MemorySearchConfig;
  };
  tts?: TtsConfig & {
    prefsPath?: string;
  };
  sandbox?: AgentSandboxConfig;
  tools?: AgentToolsConfig;
};
type AgentEntryConfig = Omit<AgentConfig, "id">;
type AgentsConfig = {
  ownership?: "explicit";
  defaults?: AgentDefaultsConfig;
  entries?: Record<string, AgentEntryConfig>;
};
type AcpRuntimePromptMode = "prompt" | "steer";
type AcpRuntimeSessionMode = "persistent" | "oneshot";
type AcpSessionUpdateTag = "agent_message_chunk" | "agent_thought_chunk" | "tool_call" | "tool_call_update" | "usage_update" | "available_commands_update" | "current_mode_update" | "config_option_update" | "session_info_update" | "plan" | "compaction_update" | "compaction_summary_chunk" | (string & {});
type AcpRuntimeControl = "session/set_mode" | "session/set_config_option" | "session/status";
type AcpRuntimeHandle = {
  lastRequestId?: string | null;
  sessionKey: string;
  agentId?: string;
  backend: string;
  runtimeSessionName: string;
  cwd?: string;
  acpxRecordId?: string;
  backendSessionId?: string;
  agentSessionId?: string;
  appliedModel?: {
    kind: "applied";
    model: string;
  } | {
    kind: "dropped";
  };
  appliedThinking?: {
    kind: "applied";
    thinking: string;
  } | {
    kind: "dropped";
  };
};
type AcpRuntimeEnsureInput = {
  sessionKey: string;
  agentId?: string;
  persistedHandle?: AcpRuntimeHandle;
  agent: string;
  mode: AcpRuntimeSessionMode;
  resumeSessionId?: string;
  model?: string;
  modelExplicit?: boolean;
  thinking?: string;
  thinkingExplicit?: boolean;
  cwd?: string;
  env?: Record<string, string>;
};
type AcpRuntimeTurnAttachment = {
  mediaType: string;
  data: string;
};
type AcpJsonRpcId = string | number | null;
type AcpElicitationMeta = Record<string, unknown> | null;
type AcpElicitationRequest = {
  mode: string;
  message: string;
  [key: string]: unknown;
};
type AcpElicitationContentValue = string | number | boolean | string[];
type AcpElicitationResponse = {
  action: "accept";
  content?: Record<string, AcpElicitationContentValue> | null;
  _meta?: AcpElicitationMeta;
} | {
  action: "decline";
  _meta?: AcpElicitationMeta;
} | {
  action: "cancel";
  _meta?: AcpElicitationMeta;
};
type AcpElicitationContext = {
  requestId: AcpJsonRpcId;
  signal: AbortSignal;
};
type AcpElicitationHandler = (request: AcpElicitationRequest, context: AcpElicitationContext) => Promise<AcpElicitationResponse>;
type AcpRuntimeApprovalRequest = {
  title: string;
  description: string;
  detail?: string;
  warning?: string;
  toolName: string;
  toolCallId?: string;
  canAllow: boolean;
  signal: AbortSignal;
};
type AcpRuntimeApprovalOutcome = {
  decision: "allow" | "deny";
} | {
  decision: null;
  reason: "no-route" | "expired" | "cancelled" | "unavailable";
};
type AcpRuntimeTurnApprovals = {
  request: (request: AcpRuntimeApprovalRequest) => Promise<AcpRuntimeApprovalOutcome>;
};
/** Which OpenClaw tool selection the backend needs for this turn. */
type AcpRuntimeToolLoopbackRequest = Readonly<{
  tools: "plugin" | "openclaw";
}>;
/**
 * One per-turn OpenClaw MCP server bound to this exact backend attempt. Core
 * owns its grant and closes it when the attempt ends. `stdio` reaches the same
 * server for agents without HTTP MCP.
 */
type AcpRuntimeToolLoopback = Readonly<{
  url: string;
  headers: Readonly<Record<string, string>>;
  stdio: Readonly<{
    command: string;
    args: readonly string[];
    env: Readonly<Record<string, string>>;
  }>;
  toolNames: readonly string[];
}>;
type AcpRuntimeTurnHost = Readonly<{
  approvals?: AcpRuntimeTurnApprovals;
  openToolLoopback?: (request: AcpRuntimeToolLoopbackRequest) => Promise<AcpRuntimeToolLoopback | undefined>;
}>;
type AcpRuntimeTurnInput = {
  handle: AcpRuntimeHandle;
  text: string;
  attachments?: AcpRuntimeTurnAttachment[];
  mode: AcpRuntimePromptMode;
  requestId: string;
  signal?: AbortSignal;
  onElicitation?: AcpElicitationHandler;
  host?: AcpRuntimeTurnHost;
};
type AcpRuntimeCapabilities = {
  controls: AcpRuntimeControl[];
  configOptionKeys?: string[];
};
type AcpRuntimeConfigOptionResult = {
  configOptions: Array<{
    id: string;
    category?: string | null;
    currentValue: string | boolean;
    options?: Array<{
      value: string;
    }> | Array<{
      options: Array<{
        value: string;
      }>;
    }>;
  }>;
};
type AcpRuntimeStatus = {
  lastRequestId?: string;
  summary?: string;
  acpxRecordId?: string;
  backendSessionId?: string;
  agentSessionId?: string;
  details?: Record<string, unknown>;
};
type AcpRuntimeDoctorReport = {
  ok: boolean;
  code?: string;
  message: string;
  installCommand?: string;
  details?: string[];
};
type AcpRuntimeEvent = {
  type: "text_delta";
  text: string;
  stream?: "output" | "thought";
  tag?: AcpSessionUpdateTag;
} | {
  type: "status";
  text: string;
  tag?: AcpSessionUpdateTag;
  used?: number;
  size?: number;
  compaction?: {
    compactionId: string;
    status?: string;
    summary?: string;
    error?: string;
  };
} | {
  type: "tool_call";
  text: string;
  tag?: AcpSessionUpdateTag;
  toolCallId?: string;
  status?: string;
  title?: string;
  kind?: "read" | "edit" | "delete" | "move" | "search" | "execute" | "fetch" | "switch_mode" | "think" | "other";
} | {
  type: "done";
  status?: "completed" | "cancelled";
  stopReason?: string;
} | ({
  type: "error";
} & AcpRuntimeTurnResultError);
type AcpRuntimeTurnResultError = {
  message: string;
  code?: string;
  detailCode?: string;
  retryable?: boolean;
};
type AcpRuntimeTurnResult = {
  status: "completed";
  stopReason?: string;
} | {
  status: "cancelled";
  stopReason?: string;
} | {
  status: "failed";
  error: AcpRuntimeTurnResultError;
};
interface AcpRuntimeTurn {
  readonly requestId: string;
  readonly promptStarted?: Promise<void>;
  readonly events: AsyncIterable<AcpRuntimeEvent>;
  readonly result: Promise<AcpRuntimeTurnResult>;
  cancel(input?: {
    reason?: string;
  }): Promise<void>;
  closeStream(input?: {
    reason?: string;
  }): Promise<void>;
}
interface AcpRuntime {
  readonly ownerAwareSessions?: 1;
  ensureSession(input: AcpRuntimeEnsureInput): Promise<AcpRuntimeHandle>;
  startTurn?(input: AcpRuntimeTurnInput): AcpRuntimeTurn;
  runTurn(input: AcpRuntimeTurnInput): AsyncIterable<AcpRuntimeEvent>;
  getCapabilities?(input: {
    handle?: AcpRuntimeHandle;
  }): Promise<AcpRuntimeCapabilities> | AcpRuntimeCapabilities;
  getStatus?(input: {
    handle: AcpRuntimeHandle;
    signal?: AbortSignal;
  }): Promise<AcpRuntimeStatus>;
  setMode?(input: {
    handle: AcpRuntimeHandle;
    mode: string;
  }): Promise<void>;
  setConfigOption?(input: {
    handle: AcpRuntimeHandle;
    key: string;
    value: string;
    retainConnection?: boolean;
  }): Promise<AcpRuntimeConfigOptionResult | void>;
  doctor?(): Promise<AcpRuntimeDoctorReport>;
  prepareFreshSession?(input: {
    sessionKey: string;
    agentId?: string;
    persistedHandle?: AcpRuntimeHandle;
  }): Promise<void>;
  cancel(input: {
    handle: AcpRuntimeHandle;
    reason?: string;
  }): Promise<void>;
  close(input: {
    handle: AcpRuntimeHandle;
    reason: string;
    discardPersistentState?: boolean;
  }): Promise<void>;
}
type SchemaAcpConfig = NonNullable<z.input<typeof OpenClawSchemaShape.acp>>;
type AcpStreamConfig = Omit<NonNullable<SchemaAcpConfig["stream"]>, "tagVisibility"> & {
  tagVisibility?: Partial<Record<AcpSessionUpdateTag, boolean>>;
};
type AcpConfig = Omit<SchemaAcpConfig, "stream"> & {
  stream?: AcpStreamConfig;
};
type SsrFPolicyConfig = z.input<typeof SsrFPolicyConfigSchema>;
type BrowserSchemaInput = NonNullable<z.input<typeof OpenClawSchemaShape.browser>>;
type BrowserProfileConfig = NonNullable<BrowserSchemaInput["profiles"]>[string] & {
  /** @deprecated Doctor-only legacy input; canonical schema rejects this field. */
  color?: string;
};
type BrowserSsrFPolicyConfig = SsrFPolicyConfig;
type BrowserConfig = Omit<BrowserSchemaInput, "profiles" | "ssrfPolicy"> & {
  /** @deprecated Doctor-only legacy input; canonical schema rejects this field. */
  color?: string;
  profiles?: Record<string, BrowserProfileConfig>;
  ssrfPolicy?: BrowserSsrFPolicyConfig;
};
declare const MODEL_PRICING_SOURCES: readonly [{
  readonly id: "openCode";
  readonly label: "OpenCode";
  readonly url: "https://models.opencode.ai/api.json";
  readonly authoritative: true;
}, {
  readonly id: "venice";
  readonly label: "Venice";
  readonly url: "https://api.venice.ai/api/v1/models";
  readonly authoritative: true;
}, {
  readonly id: "chutes";
  readonly label: "Chutes";
  readonly url: "https://llm.chutes.ai/v1/models";
  readonly authoritative: true;
}, {
  readonly id: "cerebras";
  readonly label: "Cerebras";
  readonly url: "https://api.cerebras.ai/public/v1/models";
  readonly authoritative: true;
}, {
  readonly id: "deepinfra";
  readonly label: "DeepInfra";
  readonly url: "https://api.deepinfra.com/models/list";
  readonly authoritative: true;
}, {
  readonly id: "modelsDev";
  readonly label: "models.dev";
  readonly url: "https://models.opencode.ai/api.json";
  readonly authoritative: false;
}, {
  readonly id: "openRouter";
  readonly label: "OpenRouter";
  readonly url: "https://openrouter.ai/api/v1/models";
  readonly authoritative: false;
}, {
  readonly id: "liteLLM";
  readonly label: "LiteLLM";
  readonly url: "https://raw.githubusercontent.com/BerriAI/litellm/main/model_prices_and_context_window.json";
  readonly authoritative: false;
}];
type ModelPricingSourceId = (typeof MODEL_PRICING_SOURCES)[number]["id"];
type ModelPricingSource = {
  provider?: string;
  passthroughProviderModel?: boolean;
  modelIdTransforms?: "version-dots"[];
};
type ModelPricingProvider = {
  external?: boolean;
  priceAs?: string;
} & Partial<Record<ModelPricingSourceId, ModelPricingSource | false>>;
type ManifestModelIdNormalizationProvider = {
  aliases?: Record<string, string>;
  stripPrefixes?: string[];
  prefixWhenBare?: string;
  prefixWhenBareAfterAliasStartsWith?: {
    modelPrefix: string;
    prefix: string;
  }[];
};
declare const PLUGIN_UI_CAPABILITIES: readonly ["page", "navigation", "panel", "action", "accessory", "widget", "inline", "replacement", "link-reader"];
type PluginUiCapability = (typeof PLUGIN_UI_CAPABILITIES)[number];
type MediaUnderstandingKind = "audio.transcription" | "video.description" | "image.description";
type MediaUnderstandingCapability = "image" | "audio" | "video";
type MediaUnderstandingProviderMetadata = {
  capabilities?: MediaUnderstandingCapability[];
  defaultModels?: Partial<Record<MediaUnderstandingCapability, string>>;
  autoPriority?: Partial<Record<MediaUnderstandingCapability, number>>;
  nativeDocumentInputs?: Array<"pdf">;
  documentModels?: Partial<Record<"pdf", {
    textExtraction?: string;
    image?: string | false;
  }>>;
};
type MediaUnderstandingOutput = {
  kind: MediaUnderstandingKind;
  attachmentIndex: number;
  text: string;
  provider: string;
  model?: string;
  requestedBackend?: string;
  observedBackend?: string;
};
type MediaUnderstandingModelDecision = {
  provider?: string;
  model?: string;
  requestedBackend?: string;
  observedBackend?: string;
  type: "provider" | "cli";
  outcome: "success" | "skipped" | "failed";
  reason?: string;
};
type MediaAttachmentDisposition = {
  kind: "handled";
} | {
  kind: "handed-to-native-vision";
} | {
  kind: "not-selected";
} | {
  kind: "capability-disabled";
} | {
  kind: "no-model";
} | {
  kind: "scope-denied";
} | {
  kind: "failed";
  reason?: string;
  status?: number;
  code?: string;
  apiKeyRequired?: string;
};
type MediaAttachmentProcessing = "completed" | "omitted";
type MediaUnderstandingDecision = {
  capability: MediaUnderstandingCapability;
  outcome: "success" | "failed" | "skipped" | "disabled" | "no-attachment" | "scope-deny";
  attachments: {
    attachmentIndex: number;
    attempts: MediaUnderstandingModelDecision[];
    chosen?: MediaUnderstandingModelDecision;
  }[];
  attachmentDispositions?: Record<number, MediaAttachmentDisposition>;
  attachmentProcessing?: Record<number, MediaAttachmentProcessing>;
  nativeVisionActive?: boolean;
};
type RunMediaUnderstandingFileResult = {
  text: string | undefined;
  provider?: string;
  model?: string;
  output?: MediaUnderstandingOutput;
  decision?: MediaUnderstandingDecision;
};
type MediaUnderstandingTextResult = {
  text: string;
  model?: string;
};
type AudioTranscriptionResult = MediaUnderstandingTextResult;
type VideoDescriptionResult = MediaUnderstandingTextResult;
type ImagesDescriptionInput = {
  buffer: Buffer;
  fileName: string;
  mime?: string;
};
type ImageDescriptionResult = MediaUnderstandingTextResult;
type ImagesDescriptionResult = ImageDescriptionResult;
type StructuredExtractionTextInput = {
  type: "text";
  text: string;
};
type StructuredExtractionImageInput = ImagesDescriptionInput & {
  type: "image";
};
type StructuredExtractionInput = StructuredExtractionTextInput | StructuredExtractionImageInput;
type StructuredExtractionResult = {
  text: string;
  parsed?: unknown;
  model?: string;
  provider?: string;
  contentType?: "json" | "text";
};
declare const ACCEPTED_PLUGIN_CATEGORY_SLUGS: readonly ["channels", "models", "agent-runtimes", "memory", "context", "voice", "web", "computer-use", "media", "security", "integrations", "developer-tools", "infrastructure", "documents-files", "inbox-collaboration", "productivity", "scheduling", "finance-payments", "sales-marketing", "data-analytics", "agent-orchestration", "research", "other", "tools", "runtime", "gateway"];
type PluginCategorySlug = (typeof ACCEPTED_PLUGIN_CATEGORY_SLUGS)[number];
type ChannelAccountKeyPolicy = {
  canonicalAliasesRequireOwnField: string;
};
type ChannelAccountKeyPolicyInput = (ChannelAccountKeyPolicy & {
  canonicalAliases?: never;
}) | {
  canonicalAliases: "always";
  canonicalAliasesRequireOwnField?: never;
};
declare function resolveAccountEntry<T>(accounts: Record<string, T> | undefined, accountId: string): T | undefined;
declare function resolveNormalizedAccountEntry<T>(accounts: Record<string, T> | undefined, accountId: string, normalizeAccountId: (accountId: string) => string, policy?: ChannelAccountKeyPolicyInput): T | undefined;
declare function resolveAccountKey<T>(accounts: Record<string, T> | undefined, accountId: string, normalizeAccountId?: (accountId: string) => string, policy?: ChannelAccountKeyPolicyInput, options?: {
  allowMissing?: boolean;
  channelId?: string;
}): string | undefined;
type DoctorSessionRouteStateOwner = {
  id: string;
  label: string;
  providerIds?: readonly string[];
  runtimeIds?: readonly string[];
  cliSessionKeys?: readonly string[];
  authProfilePrefixes?: readonly string[];
};
type PluginManifestCommandAlias = {
  name: string;
  kind?: "runtime-slash";
  cliCommand?: string;
};
declare const PLUGIN_MANIFEST_CONTRACT_KEYS: readonly ["codeModeExecutors", "agentToolResultMiddleware", "trustedToolPolicies", "externalAuthProviders", "decisionProviders", "embeddingProviders", "speechProviders", "realtimeTranscriptionProviders", "selectDictationOnInstall", "downloadDictationModelOnInstall", "realtimeVoiceProviders", "mediaUnderstandingProviders", "transcriptSourceProviders", "documentExtractors", "imageGenerationProviders", "videoGenerationProviders", "musicGenerationProviders", "webContentExtractors", "webFetchProviders", "webSearchProviders", "workerProviders", "workerProfileSuggestions", "storageProviders", "usageProviders", "migrationProviders", "gatewayMethodDispatch", "commandRuntimeCapabilities", "sessionScheduledTurns", "subagentProfiles", "repositoryIntegrations", "conversationAccess", "tools"];
declare const TRANSCRIPT_SOURCE_LOCATOR_FIELDS: readonly ["accountId", "guildId", "channelId", "meetingUrl"];
type PluginKind = "memory" | "context-engine";
type PluginConfigUiHint = Pick<ConfigUiHint, "label" | "help" | "tags" | "advanced" | "sensitive" | "placeholder" | "presentation" | "multiline">;
type PluginManifestTheme = {
  id: string;
  name: string;
  description: string;
  source: string;
  icons?: Record<string, string>;
  hats?: Record<string, string>;
  critters?: Record<string, {
    source: string;
    title?: string;
    crossMs?: number;
  }>;
  backgrounds?: Partial<Record<"light" | "dark", string>>;
};
type PluginFormat = "openclaw" | "bundle";
type PluginBundleFormat = "agent" | "codex" | "claude" | "cursor";
type PluginDiagnosticCode = "backup-resource-declaration-invalid" | "channel-setup-failure" | "configured-plugin-path-inspection-failed" | "configured-plugin-path-unavailable" | "dashboard-declaration-invalid" | "explicit-config-plugin-selection" | "plugin-discovery-inspection-failed" | "plugin-install-path-missing" | "plugin-manifest-inspection-failed" | "plugin-state-migration" | "plugin-source-snapshot-invalid" | "plugin-verification" | "sdk-incompatible" | "workspace-scope-omitted";
type PluginDiagnostic = {
  level: "info" | "warn" | "error";
  message: string;
  pluginId?: string;
  source?: string;
  code?: PluginDiagnosticCode;
  configDisposition?: "preserve";
  errorCode?: string;
  fixHint?: string;
  sdkCompatibility?: {
    seam: string;
    coreVersion: string;
    builtWithOpenClawVersion?: string;
    nestedSdk: boolean;
  };
};
type PluginManifestChannelConfig = {
  schema: JsonSchemaObject;
  uiHints?: Record<string, PluginConfigUiHint>;
  runtime?: ChannelConfigRuntimeSchema;
  label?: string;
  description?: string;
  preferOver?: string[];
  commands?: PluginManifestChannelCommandDefaults;
};
type PluginManifestChannelCommandDefaults = {
  nativeCommandsAutoEnabled?: boolean;
  nativeSkillsAutoEnabled?: boolean;
};
type PluginManifestModelSupport = {
  modelPrefixes?: string[];
  modelPatterns?: string[];
};
type PluginManifestModelPricing = {
  providers?: Record<string, ModelPricingProvider>;
};
type PluginManifestModelIdNormalizationProvider = ManifestModelIdNormalizationProvider;
type PluginManifestModelIdNormalization = {
  providers?: Record<string, PluginManifestModelIdNormalizationProvider>;
};
type PluginManifestProviderEndpoint = {
  endpointClass: string;
  hosts?: string[];
  hostSuffixes?: string[];
  baseUrls?: string[];
  googleVertexRegion?: string;
  googleVertexRegionHostSuffix?: string;
};
type PluginManifestProviderRequestProvider = {
  family?: string;
  compatibilityFamily?: "moonshot";
  modelParamsSchema?: JsonSchemaObject;
  openAICompletions?: {
    supportsStreamingUsage?: boolean;
  };
};
type PluginManifestProviderRequest = {
  providers?: Record<string, PluginManifestProviderRequestProvider>;
};
type PluginManifestSecretProviderIntegration = {
  providerAlias?: string;
  displayName?: string;
  description?: string;
  source: "exec";
  command: "${node}";
  args?: string[];
  timeoutMs?: number;
  noOutputTimeoutMs?: number;
  maxOutputBytes?: number;
  jsonOnly?: boolean;
  env?: Record<string, string>;
  passEnv?: string[];
};
type PluginManifestActivationCapability = "provider" | "channel" | "tool" | "hook";
type PluginManifestActivation = {
  onStartup?: boolean;
  onProviders?: string[];
  onAgentHarnesses?: string[];
  agentHarnessesUseProviderId?: true;
  onCommands?: string[];
  onChannels?: string[];
  onRoutes?: string[];
  onConfigPaths?: string[];
  onCapabilities?: PluginManifestActivationCapability[];
};
type PluginManifestCliCommand = {
  name: string;
  description: string;
  hasSubcommands: boolean;
};
type PluginManifestDefaultPlatform = NodeJS.Platform;
type PluginManifestSetupProvider = {
  id: string;
  authMethods?: string[];
  envVars?: string[];
  authEvidence?: PluginManifestSetupProviderAuthEvidence[];
};
type PluginManifestSetupProviderAuthEvidence = {
  type: "local-file-with-env";
  fileEnvVar?: string;
  fallbackPaths?: string[];
  requiresAnyEnv?: string[];
  requiresAllEnv?: string[];
  credentialMarker: string;
  source?: string;
};
type PluginManifestNativeSessionCatalogSetup = {
  label: string;
  description?: string;
  nodeCommands?: string[];
  legacyDefaultEnabled?: boolean;
};
type PluginManifestSetup = {
  providers?: PluginManifestSetupProvider[];
  cliBackends?: string[];
  configMigrations?: string[];
  nativeSessionCatalog?: PluginManifestNativeSessionCatalogSetup;
  requiresRuntime?: boolean;
};
type PluginManifestDoctorContract = {
  recoveryCli?: string[][];
  configRepair?: boolean;
  resolveSessionStoreAgentIds?: boolean;
  /**
   * @deprecated Declare static ownership in top-level sessionRouteStateOwners instead.
   * Removal plan: remove the module fallback in OpenClaw 2027.1 after external plugins migrate.
   */
  sessionRouteStateOwners?: boolean;
  stateMigrations?: boolean | Array<{
    id: string;
    doctorOnly?: true;
    phase?: "after-session-repair";
  }>;
};
type PluginManifestQaRunner = {
  commandName: string;
  description?: string;
};
type PluginManifestDashboardDataBinding = {
  id: string;
  method: string;
  description: string;
};
type PluginManifestDashboardActionVerb = {
  id: string;
  method: string;
  description: string;
  paramShape?: JsonSchemaObject;
};
type PluginManifestDashboard = {
  dataBindings?: PluginManifestDashboardDataBinding[];
  actionVerbs?: PluginManifestDashboardActionVerb[];
};
type PluginManifestControlUi = {
  entry: string;
  styles?: string[];
  panelIcon?: string;
  navigationIcon?: string;
  activation?: "settings-only";
  settingsViews?: PluginManifestControlUiSettingsView[];
};
type PluginManifestControlUiSettingsView = ControlUiSettingsPlacement & {
  settings: Readonly<Record<string, {
    readonly label: string;
  }>>;
};
type PluginManifestMcpServer = Record<string, unknown> & {
  enabledByConfig?: string[];
};
type PluginManifestConfigLiteral = string | number | boolean | null;
type PluginManifestDangerousConfigFlag = {
  path: string;
  equals: PluginManifestConfigLiteral;
};
type PluginManifestSecretInputPath = {
  path: string;
  expected?: "string";
  ownerKind?: "capability" | "route";
};
type PluginManifestSecretInputContracts = {
  bundledDefaultEnabled?: boolean;
  paths: PluginManifestSecretInputPath[];
};
type PluginManifestConfigArgvPath = string | {
  path: string;
  normalization: "trim-drop-empty";
};
type PluginManifestConfigContracts = {
  argvPaths?: PluginManifestConfigArgvPath[];
  compatibilityMigrationPaths?: string[];
  compatibilityRuntimePaths?: string[];
  dangerousFlags?: PluginManifestDangerousConfigFlag[];
  secretInputs?: PluginManifestSecretInputContracts;
};
type PluginManifestCatalog = {
  featured?: boolean;
  order?: number;
  sidebar?: boolean;
};
type PluginManifestTranscriptSource = {
  name?: string;
  autoStart?: Partial<Record<(typeof TRANSCRIPT_SOURCE_LOCATOR_FIELDS)[number], "optional" | "required">>;
};
type PluginManifestRecipe = {
  kind: string;
  version: number;
  id: string;
  spec: Record<string, unknown>;
};
type PluginManifestBackupResource = {
  disposition: "include" | "regenerable";
  scope: "state" | "agent";
  relativePath: string;
  profile?: "local-companion";
  databaseFamily?: "state";
};
type DecisionProviderCapabilities = {
  questionTypes: ("boolean" | "choice" | "score")[];
  maxQuestions?: number;
  maxChoiceAlternatives?: number;
  maxScoreLevels?: number;
  maxInputTokens?: number;
  inputTokenScope?: "encoded-question" | "state-plus-each-criterion";
  requiresBooleanCriteria?: boolean;
  confidence?: "provider-specific" | "none";
};
type PluginManifestDecisionModel = {
  provider: string;
  id: string;
  name: string;
  capabilities?: DecisionProviderCapabilities;
};
type PluginManifestReload = {
  turnHandover?: boolean;
};
type PluginManifest = {
  id: string;
  configSchema: JsonSchemaObject;
  categories?: PluginCategorySlug[];
  backupResources?: PluginManifestBackupResource[];
  requiresPlugins?: string[];
  enabledByDefault?: boolean;
  enabledByDefaultOnPlatforms?: PluginManifestDefaultPlatform[];
  generationOverlap?: boolean;
  legacyPluginIds?: string[];
  autoEnableWhenConfiguredProviders?: string[];
  kind?: PluginKind | PluginKind[];
  memoryBackends?: boolean;
  contextEngineIds?: string[];
  reload?: PluginManifestReload;
  channels?: string[];
  channelAccountKeyPolicies?: Record<string, ChannelAccountKeyPolicyInput>;
  providers?: string[];
  providerNames?: Record<string, string>;
  managesOwnAvailability?: boolean;
  providerCatalogEntry?: string;
  capabilityCatalogEntry?: string;
  modelSupport?: PluginManifestModelSupport;
  modelCatalog?: ModelCatalog;
  modelPricing?: PluginManifestModelPricing;
  modelIdNormalization?: PluginManifestModelIdNormalization;
  providerEndpoints?: PluginManifestProviderEndpoint[];
  providerRequest?: PluginManifestProviderRequest;
  secretProviderIntegrations?: Record<string, PluginManifestSecretProviderIntegration>;
  cliBackends?: string[];
  syntheticAuthRefs?: string[];
  nonSecretAuthMarkers?: string[];
  commandAliases?: PluginManifestCommandAlias[];
  cliCommands?: PluginManifestCliCommand[];
  providerUsageAuthEnvVars?: Record<string, string[]>;
  providerAuthAliases?: Record<string, string | {
    provider: string;
    baseUrls: string[];
  }>;
  providerAuthChoices?: PluginManifestProviderAuthChoice[];
  activation?: PluginManifestActivation;
  setup?: PluginManifestSetup;
  doctorContract?: PluginManifestDoctorContract;
  doctorHealthChecks?: boolean;
  sessionRouteStateOwners?: DoctorSessionRouteStateOwner[];
  qaRunners?: PluginManifestQaRunner[];
  dashboard?: PluginManifestDashboard;
  controlUi?: PluginManifestControlUi;
  uiCapabilities?: PluginUiCapability[];
  themes?: PluginManifestTheme[];
  mcpServers?: Record<string, PluginManifestMcpServer>;
  skills?: string[];
  agentSkillsDir?: string;
  name?: string;
  description?: string;
  recommendedPrompts?: string[];
  catalog?: PluginManifestCatalog;
  version?: string;
  uiHints?: Record<string, PluginConfigUiHint>;
  configGroups?: ConfigUiGroup[];
  contracts?: PluginManifestContracts;
  decisionModels?: PluginManifestDecisionModel[];
  transcriptSources?: Record<string, PluginManifestTranscriptSource>;
  recipes?: PluginManifestRecipe[];
  mediaUnderstandingProviderMetadata?: Record<string, MediaUnderstandingProviderMetadata>;
  imageGenerationProviderMetadata?: Record<string, PluginManifestCapabilityProviderMetadata>;
  videoGenerationProviderMetadata?: Record<string, PluginManifestCapabilityProviderMetadata>;
  musicGenerationProviderMetadata?: Record<string, PluginManifestCapabilityProviderMetadata>;
  toolMetadata?: Record<string, PluginManifestToolMetadata>;
  configContracts?: PluginManifestConfigContracts;
  channelConfigs?: Record<string, PluginManifestChannelConfig>;
};
type PluginManifestContracts = Partial<Record<(typeof PLUGIN_MANIFEST_CONTRACT_KEYS)[number], string[]>>;
type PluginManifestProviderBaseUrlGuard = {
  provider: string;
  defaultBaseUrl?: string;
  allowedBaseUrls: string[];
};
type PluginManifestCapabilityProviderAuthSignal = {
  provider: string;
  providerBaseUrl?: PluginManifestProviderBaseUrlGuard;
};
type PluginManifestCapabilityProviderModeConfigSignal = {
  path?: string;
  default?: string;
  allowed?: string[];
  disallowed?: string[];
};
type PluginManifestCapabilityProviderConfigSignal = {
  rootPath: string;
  overlayPath?: string;
  overlayMapPath?: string;
  required?: string[];
  requiredAny?: string[];
  mode?: PluginManifestCapabilityProviderModeConfigSignal;
};
type PluginManifestCapabilityProviderMetadata = {
  aliases?: string[];
  authProviders?: string[];
  authSignals?: PluginManifestCapabilityProviderAuthSignal[];
  configSignals?: PluginManifestCapabilityProviderConfigSignal[];
  referenceAudioInputs?: boolean;
};
type PluginManifestToolMetadata = PluginManifestCapabilityProviderMetadata & {
  optional?: boolean;
  profiles?: PluginManifestToolProfile[];
  replaySafe?: boolean;
  sideEffecting?: boolean;
  loading?: "always" | "deferred";
  policyOperations?: string[];
  readOnlyActions?: string[];
};
type PluginManifestToolProfile = "minimal" | "coding" | "messaging" | "full";
type PluginManifestProviderAuthChoice = {
  provider: string;
  method: string;
  choiceId: string;
  modelTarget?: "utility";
  platforms?: NodeJS.Platform[];
  choiceLabel?: string;
  choiceHint?: string;
  icon?: string;
  website?: string;
  docsUrl?: string;
  assistantPriority?: number;
  assistantVisibility?: "visible" | "manual-only" | "detected-only";
  deprecatedChoiceIds?: string[];
  groupId?: string;
  groupLabel?: string;
  groupHint?: string;
  onboardingFeatured?: boolean;
  optionKey?: string;
  cliFlag?: string;
  cliOption?: string;
  cliDescription?: string;
  appGuidedSecret?: boolean;
  personalAccount?: boolean;
  appGuidedActionLabel?: string;
  appGuidedAuth?: "oauth" | "device-code";
  credentialOnly?: boolean;
  channelLogin?: {
    aliases?: string[];
  };
  onboardingScopes?: PluginManifestOnboardingScope[];
  appGuidedDiscovery?: boolean;
};
type PluginManifestOnboardingScope = "text-inference" | "image-generation" | "music-generation";
type TranscriptsConfig = SchemaContract<NonNullable<z.input<typeof OpenClawSchemaShape.transcripts>>>;
type ConfigIncludeOwnership = {
  path: readonly string[];
  kind: "single" | "multiple";
  hasSiblingOverrides: boolean;
  hasArrayAncestor?: boolean;
  targetPath?: string;
  targetPaths?: readonly string[];
};
type CronSchemaInput = NonNullable<z.input<typeof OpenClawSchemaShape.cron>>;
type CronConfig = Omit<CronSchemaInput, "webhookToken" | "webhookSsrfPolicy"> & {
  webhookToken?: SecretInput;
  webhookSsrfPolicy?: SsrFPolicyConfig;
};
declare const HookMappingSchema: z.ZodOptional<z.ZodObject<{
  id: z.ZodOptional<z.ZodString>;
  match: z.ZodOptional<z.ZodObject<{
    path: z.ZodOptional<z.ZodString>;
    source: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
  action: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"wake">, z.ZodLiteral<"agent">]>>;
  wakeMode: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"now">, z.ZodLiteral<"next-heartbeat">]>>;
  name: z.ZodOptional<z.ZodString>;
  agentId: z.ZodOptional<z.ZodString>;
  sessionKey: z.ZodOptional<z.ZodString>;
  sessionMode: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"isolated">, z.ZodLiteral<"persistent">]>>;
  messageTemplate: z.ZodOptional<z.ZodString>;
  textTemplate: z.ZodOptional<z.ZodString>;
  forEach: z.ZodOptional<z.ZodString>;
  deliver: z.ZodOptional<z.ZodBoolean>;
  allowUnsafeExternalContent: z.ZodOptional<z.ZodBoolean>;
  channel: z.ZodOptional<z.ZodString>;
  to: z.ZodOptional<z.ZodString>;
  model: z.ZodOptional<z.ZodString>;
  thinking: z.ZodOptional<z.ZodString>;
  timeoutSeconds: z.ZodOptional<z.ZodNumber>;
  transform: z.ZodOptional<z.ZodObject<{
    module: z.ZodString;
    export: z.ZodOptional<z.ZodString>;
  }, z.core.$strict>>;
}, z.core.$strict>>;
type HookMappingConfigInput = NonNullable<z.input<typeof HookMappingSchema>>;
declare const StrictPluginInstallRecordSchema: z.ZodObject<{
  spec: z.ZodOptional<z.ZodString>;
  sourcePath: z.ZodOptional<z.ZodString>;
  installPath: z.ZodOptional<z.ZodString>;
  version: z.ZodOptional<z.ZodString>;
  resolvedName: z.ZodOptional<z.ZodString>;
  resolvedVersion: z.ZodOptional<z.ZodString>;
  resolvedSpec: z.ZodOptional<z.ZodString>;
  integrity: z.ZodOptional<z.ZodString>;
  shasum: z.ZodOptional<z.ZodString>;
  resolvedAt: z.ZodOptional<z.ZodString>;
  installedAt: z.ZodOptional<z.ZodString>;
  clawhubUrl: z.ZodOptional<z.ZodString>;
  clawhubPackage: z.ZodOptional<z.ZodString>;
  clawhubFamily: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"code-plugin">, z.ZodLiteral<"bundle-plugin">]>>;
  clawhubChannel: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"official">, z.ZodLiteral<"community">, z.ZodLiteral<"private">]>>;
  clawhubTrustDisposition: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"clean">, z.ZodLiteral<"review-recommended">, z.ZodLiteral<"review-required">, z.ZodLiteral<"blocked">]>>;
  clawhubTrustScanStatus: z.ZodOptional<z.ZodString>;
  clawhubTrustModerationState: z.ZodOptional<z.ZodString>;
  clawhubTrustReasons: z.ZodOptional<z.ZodArray<z.ZodString>>;
  clawhubTrustPending: z.ZodOptional<z.ZodBoolean>;
  clawhubTrustStale: z.ZodOptional<z.ZodBoolean>;
  clawhubTrustCheckedAt: z.ZodOptional<z.ZodString>;
  clawhubTrustAcknowledgedAt: z.ZodOptional<z.ZodString>;
  artifactKind: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"legacy-zip">, z.ZodLiteral<"npm-pack">]>>;
  artifactFormat: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"zip">, z.ZodLiteral<"tgz">]>>;
  npmIntegrity: z.ZodOptional<z.ZodString>;
  npmShasum: z.ZodOptional<z.ZodString>;
  npmTarballName: z.ZodOptional<z.ZodString>;
  clawpackSha256: z.ZodOptional<z.ZodString>;
  clawpackSpecVersion: z.ZodOptional<z.ZodNumber>;
  clawpackManifestSha256: z.ZodOptional<z.ZodString>;
  clawpackSize: z.ZodOptional<z.ZodNumber>;
  gitUrl: z.ZodOptional<z.ZodString>;
  gitRef: z.ZodOptional<z.ZodString>;
  gitCommit: z.ZodOptional<z.ZodString>;
  source: z.ZodUnion<readonly [z.ZodUnion<readonly [z.ZodLiteral<"npm">, z.ZodLiteral<"archive">, z.ZodLiteral<"path">, z.ZodLiteral<"clawhub">, z.ZodLiteral<"git">]>, z.ZodLiteral<"marketplace">]>;
  contextEngineIdsByPlugin: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodString>>>;
  marketplaceName: z.ZodOptional<z.ZodString>;
  marketplaceSource: z.ZodOptional<z.ZodString>;
  marketplacePlugin: z.ZodOptional<z.ZodString>;
  acceptedSurface: z.ZodOptional<z.ZodObject<{
    channels: z.ZodArray<z.ZodString>;
    providers: z.ZodArray<z.ZodString>;
    tools: z.ZodArray<z.ZodString>;
    contracts: z.ZodArray<z.ZodString>;
    hooks: z.ZodArray<z.ZodString>;
    mcpServers: z.ZodArray<z.ZodString>;
    cliCommands: z.ZodArray<z.ZodString>;
    cliBackends: z.ZodArray<z.ZodString>;
    skills: z.ZodArray<z.ZodString>;
    dangerousConfigFlags: z.ZodArray<z.ZodString>;
  }, z.core.$strict>>;
  acceptedSurfaceHash: z.ZodOptional<z.ZodString>;
  acceptedSurfaceAt: z.ZodOptional<z.ZodString>;
  acceptedSurfaceIntegrity: z.ZodOptional<z.ZodString>;
  sourceSnapshotDigests: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodPipe<z.ZodCustom<Record<string, unknown>, Record<string, unknown>>, z.ZodTransform<[string, unknown][], Record<string, unknown>>>, z.ZodArray<z.ZodTuple<[z.ZodString, z.ZodObject<{
    contentDigest: z.ZodString;
    dependencyClosureDigest: z.ZodString;
  }, z.core.$strict>], null>>>, z.ZodTransform<{
    [k: string]: {
      contentDigest: string;
      dependencyClosureDigest: string;
    };
  }, [string, {
    contentDigest: string;
    dependencyClosureDigest: string;
  }][]>>>;
}, z.core.$strip>;
type PluginInstallRecord = z.infer<typeof StrictPluginInstallRecordSchema>;
type HookMappingConfig = Omit<HookMappingConfigInput, "channel"> & {
  channel?: "last" | (string & {});
};
type HooksSchemaInput = NonNullable<z.input<typeof OpenClawSchemaShape.hooks>>;
type HooksConfig = Omit<HooksSchemaInput, "mappings"> & {
  mappings?: HookMappingConfig[];
};
declare const McpServerSchema: z.ZodObject<{
  enabled: z.ZodOptional<z.ZodBoolean>;
  command: z.ZodOptional<z.ZodString>;
  args: z.ZodOptional<z.ZodArray<z.ZodString>>;
  env: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>;
  cwd: z.ZodOptional<z.ZodString>;
  url: z.ZodOptional<z.ZodString>;
  transport: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"stdio">, z.ZodLiteral<"sse">, z.ZodLiteral<"streamable-http">]>>;
  headers: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>;
  connectionTimeoutMs: z.ZodOptional<z.ZodNumber>;
  requestTimeoutMs: z.ZodOptional<z.ZodNumber>;
  supportsParallelToolCalls: z.ZodOptional<z.ZodBoolean>;
  auth: z.ZodOptional<z.ZodLiteral<"oauth">>;
  oauth: z.ZodOptional<z.ZodObject<{
    identity: z.ZodOptional<z.ZodEnum<{
      "per-requester": "per-requester";
      shared: "shared";
    }>>;
    authProfileId: z.ZodOptional<z.ZodString>;
    scope: z.ZodOptional<z.ZodString>;
    redirectUrl: z.ZodOptional<z.ZodString>;
    clientMetadataUrl: z.ZodOptional<z.ZodString>;
  }, z.core.$strict>>;
  sslVerify: z.ZodOptional<z.ZodBoolean>;
  clientCert: z.ZodOptional<z.ZodString>;
  clientKey: z.ZodOptional<z.ZodString>;
  toolFilter: z.ZodOptional<z.ZodObject<{
    include: z.ZodOptional<z.ZodArray<z.ZodString>>;
    exclude: z.ZodOptional<z.ZodArray<z.ZodString>>;
  }, z.core.$strict>>;
  codex: z.ZodOptional<z.ZodObject<{
    agents: z.ZodOptional<z.ZodArray<z.ZodString>>;
    defaultToolsApprovalMode: z.ZodOptional<z.ZodEnum<{
      approve: "approve";
      auto: "auto";
      prompt: "prompt";
    }>>;
  }, z.core.$strict>>;
}, z.core.$catchall<z.ZodUnknown>>;
type McpServerConfigInput = z.input<typeof McpServerSchema>;
type McpServerConfig = McpServerConfigInput;
type McpServerCodexConfig = NonNullable<McpServerConfigInput["codex"]>;
type McpCodexToolApprovalMode = NonNullable<McpServerCodexConfig["defaultToolsApprovalMode"]>;
type McpServerToolFilterConfig = NonNullable<McpServerConfigInput["toolFilter"]>;
type McpConfigSchemaInput = NonNullable<z.input<typeof McpConfigSchema>>;
type McpConfig = Omit<McpConfigSchemaInput, "servers"> & {
  servers?: Record<string, McpServerConfig>;
};
type NodeHostSchemaInput = NonNullable<z.input<typeof NodeHostSchema>>;
type NodeHostConfig = Omit<NodeHostSchemaInput, "mcp"> & {
  mcp?: {
    servers?: Record<string, McpServerConfig>;
  };
};
type PluginsSchemaInput = NonNullable<z.input<typeof OpenClawSchemaShape.plugins>>;
type PluginEntryConfig = NonNullable<PluginsSchemaInput["entries"]>[string];
type PluginsConfig = PluginsSchemaInput & {
  installs?: Record<string, PluginInstallRecord>;
};
type SkillsSchemaInput = NonNullable<z.input<typeof OpenClawSchemaShape.skills>>;
type SkillConfig = Omit<NonNullable<SkillsSchemaInput["entries"]>[string], "apiKey"> & {
  apiKey?: SecretInput;
};
type SkillsConfig = Omit<SkillsSchemaInput, "entries"> & {
  entries?: Record<string, SkillConfig>;
};
declare const ProxyConfigSchema: z.ZodOptional<z.ZodObject<{
  enabled: z.ZodOptional<z.ZodBoolean>;
  proxyUrl: z.ZodOptional<z.ZodURL>;
  tls: z.ZodOptional<z.ZodObject<{
    caFile: z.ZodOptional<z.ZodString>;
  }, z.core.$strict>>;
  loopbackMode: z.ZodOptional<z.ZodEnum<{
    block: "block";
    "gateway-only": "gateway-only";
    proxy: "proxy";
  }>>;
}, z.core.$strict>>;
type ProxyConfig = z.infer<typeof ProxyConfigSchema>;
type SchemaConfig = { [K in keyof typeof OpenClawSchemaShape]?: NonNullable<z.input<(typeof OpenClawSchemaShape)[K]>>; };
type ConfigAuthoringOverrides = {
  /** @deprecated Doctor-only legacy input. */
  audit?: AuditConfig;
  acp?: AcpConfig;
  env?: {
    shellEnv?: {
      enabled?: boolean;
      timeoutMs?: number;
    };
    vars?: Record<string, string>;
    [key: string]: string | Record<string, string> | {
      enabled?: boolean;
      timeoutMs?: number;
    } | undefined;
  };
  browser?: BrowserConfig;
  skills?: SkillsConfig;
  plugins?: PluginsConfig;
  models?: ModelsConfig;
  nodeHost?: NodeHostConfig;
  agents?: AgentsConfig;
  tools?: ToolsConfig;
  bindings?: AgentBinding[];
  broadcast?: BroadcastConfig;
  messages?: MessagesConfig;
  tts?: TtsConfig;
  commands?: CommandsConfig;
  channels?: ChannelsConfig;
  cron?: CronConfig;
  transcripts?: TranscriptsConfig;
  hooks?: HooksConfig;
  gateway?: GatewayConfig;
  memory?: MemoryConfig;
  mcp?: McpConfig;
  proxy?: ProxyConfig;
};
type OpenClawConfig = Omit<SchemaConfig, keyof ConfigAuthoringOverrides> & ConfigAuthoringOverrides;
declare const openClawConfigStateBrand: unique symbol;
type BrandedConfigState<TState extends string> = OpenClawConfig & {
  readonly [openClawConfigStateBrand]?: TState;
};
type ResolvedSourceConfig = BrandedConfigState<"resolved-source">;
type RuntimeConfig = BrandedConfigState<"runtime">;
type ConfigValidationIssue = {
  errorCode?: string;
  fixHint?: string;
  code?: PluginDiagnosticCode;
  source?: string;
  path: string;
  pathSegments?: Array<string | number>;
  unknownSettings?: {
    keys: readonly string[];
    pluginId?: string;
  };
  message: string;
  allowedValues?: string[];
  allowedValuesHiddenCount?: number;
};
type LegacyConfigIssue = Pick<ConfigValidationIssue, "path" | "message"> & {
  reviewOnly?: true;
};
type ConfigFileSnapshot = {
  path: string;
  includedPaths?: string[];
  includeProvenance?: readonly ConfigIncludeOwnership[];
  agentRosterIncludeOwned?: boolean;
  bindingsIncludeOwned?: boolean;
  exists: boolean;
  raw: string | null;
  parsed: unknown;
  authoredConfig?: OpenClawConfig;
  sourceConfigBeforeMigrations?: ResolvedSourceConfig;
  sourceConfig: ResolvedSourceConfig;
  resolved: ResolvedSourceConfig;
  valid: boolean;
  runtimeConfig: RuntimeConfig;
  /** @deprecated Prefer runtimeConfig. */
  config: RuntimeConfig;
  hash?: string;
  readError?: {
    code: string | null;
  };
  issues: ConfigValidationIssue[];
  warnings: ConfigValidationIssue[];
  legacyIssues: LegacyConfigIssue[];
};
export { StructuredExtractionInput as $, PluginManifestMcpServer as A, resolveAccountEntry as B, PluginManifestChannelCommandDefaults as C, SubagentDelegationMode as Ct, PluginManifestDashboard as D, PluginManifestControlUi as E, PluginManifestProviderRequestProvider as F, ImagesDescriptionInput as G, resolveNormalizedAccountEntry as H, PluginManifestSetupProvider as I, MediaUnderstandingDecision as J, ImagesDescriptionResult as K, PluginKind as L, PluginManifestNativeSessionCatalogSetup as M, PluginManifestOnboardingScope as N, PluginManifestDashboardActionVerb as O, PluginManifestProviderEndpoint as P, StructuredExtractionImageInput as Q, ChannelAccountKeyPolicy as R, PluginManifestBackupResource as S, AgentModelEntryConfig as St, PluginManifestContracts as T, AudioTranscriptionResult as U, resolveAccountKey as V, ImageDescriptionResult as W, MediaUnderstandingProviderMetadata as X, MediaUnderstandingOutput as Y, RunMediaUnderstandingFileResult as Z, PluginConfigUiHint as _, AgentConfig as _t, SkillsConfig as a, AcpConfig as at, PluginManifest as b, AgentContextLimitsConfig as bt, NodeHostConfig as c, AcpRuntimeDoctorReport as ct, McpServerToolFilterConfig as d, AcpRuntimeHandle as dt, StructuredExtractionResult as et, HooksConfig as f, AcpRuntimeSessionMode as ft, PluginBundleFormat as g, AgentBinding as gt, TranscriptsConfig as h, AcpSessionUpdateTag as ht, ProxyConfig as i, BrowserProfileConfig as it, PluginManifestModelIdNormalizationProvider as j, PluginManifestDashboardDataBinding as k, McpCodexToolApprovalMode as l, AcpRuntimeEnsureInput as lt, CronConfig as m, AcpRuntimeTurnInput as mt, ConfigValidationIssue as n, VideoDescriptionResult as nt, PluginEntryConfig as o, AcpRuntime as ot, PluginInstallRecord as p, AcpRuntimeStatus as pt, MediaUnderstandingCapability as q, OpenClawConfig as r, BrowserConfig as rt, PluginsConfig as s, AcpRuntimeCapabilities as st, ConfigFileSnapshot as t, StructuredExtractionTextInput as tt, McpConfig as u, AcpRuntimeEvent as ut, PluginDiagnostic as v, AgentEntryConfig as vt, PluginManifestCliCommand as w, PluginManifestActivation as x, AgentDefaultsConfig as xt, PluginFormat as y, AgentsConfig as yt, ChannelAccountKeyPolicyInput as z };