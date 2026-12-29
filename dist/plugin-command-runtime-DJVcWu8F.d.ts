import { Sy as NativeSubagentCommandFactory, ag as PluginCommandResult, ig as PluginCommandContext, rg as OpenClawPluginCommandDefinition } from "./config-contracts-BcohV1Cu.js";
import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
declare function projectPluginCommandNativeMetadata(command: OpenClawPluginCommandDefinition, provider?: string): {
  readonly name: string;
  readonly description: string;
  readonly descriptionLocalizations?: Readonly<{
    [x: string]: string;
  }> | undefined;
  readonly acceptsArgs: boolean;
  readonly requireAuth: boolean;
  readonly progressMessage?: string | undefined;
};
declare const pluginCommandDispatchBrand: unique symbol;
type PluginCommandDispatchContext = Readonly<{
  senderId?: string;
  channel: string;
  channelId?: PluginCommandContext["channelId"];
  isAuthorizedSender: boolean;
  senderIsOwner?: boolean;
  assertOwnerCurrent?: () => void;
  gatewayClientScopes?: PluginCommandContext["gatewayClientScopes"];
  agentId?: string;
  sessionKey?: PluginCommandContext["sessionKey"];
  sessionId?: PluginCommandContext["sessionId"];
  sessionTarget?: PluginCommandContext["sessionTarget"];
  sessionFile?: PluginCommandContext["sessionFile"];
  authProfileId?: string;
  commandBody: string;
  config: OpenClawConfig;
  from?: PluginCommandContext["from"];
  to?: PluginCommandContext["to"];
  originatingTo?: string;
  accountId?: PluginCommandContext["accountId"];
  messageThreadId?: PluginCommandContext["messageThreadId"];
  threadParentId?: PluginCommandContext["threadParentId"];
  diagnosticsSessions?: PluginCommandContext["diagnosticsSessions"];
  diagnosticsUploadApproved?: PluginCommandContext["diagnosticsUploadApproved"];
  diagnosticsPreviewOnly?: PluginCommandContext["diagnosticsPreviewOnly"];
  diagnosticsPrivateRouted?: PluginCommandContext["diagnosticsPrivateRouted"];
  runtimeContext?: {
    createDevicePairing?: (assertCurrent: () => void) => NonNullable<PluginCommandContext["runtimeContext"]>["devicePairingV1"];
    createModels?: (params: {
      signal: AbortSignal;
      assertCurrent: () => void;
    }) => NonNullable<PluginCommandContext["runtimeContext"]>["models"];
    createSubagents?: NativeSubagentCommandFactory;
    setPermissionModeV1?: (request: Parameters<NonNullable<NonNullable<PluginCommandContext["runtimeContext"]>["setPermissionModeV1"]>>[0], signal: AbortSignal) => Promise<void>;
    compactCurrent?: (signal?: AbortSignal, assertOwnerCurrent?: () => void) => ReturnType<NonNullable<NonNullable<PluginCommandContext["runtimeContext"]>["compactCurrent"]>>;
  };
}>;
type PluginCommandDispatch = Readonly<{
  kind: "plugin";
  execute: (context: PluginCommandDispatchContext) => Promise<PluginCommandResult>;
  [pluginCommandDispatchBrand]: true;
}>;
type PluginCommandCatalogDecision = PluginCommandDispatch | Readonly<{
  kind: "non-plugin";
}>;
type PluginCommandNativeCandidate = ReturnType<typeof projectPluginCommandNativeMetadata> & {
  readonly prepareDispatch: (rawArgs?: string) => PluginCommandCatalogDecision;
};
type PluginCommandRuntime = Readonly<{
  listNativeCandidates: (provider: string) => readonly PluginCommandNativeCandidate[];
  /** @deprecated Accounts reload automatically; retained for v2026.9.1 callers until the next breaking SDK. */
  retainNativeCatalog: (provider: string) => void;
}>;
declare function pluginCommandResultContinuesAgent(result: PluginCommandResult): boolean;
declare function createPluginCommandRuntime(): PluginCommandRuntime;
export { PluginCommandRuntime as a, PluginCommandNativeCandidate as i, PluginCommandDispatch as n, createPluginCommandRuntime as o, PluginCommandDispatchContext as r, pluginCommandResultContinuesAgent as s, PluginCommandCatalogDecision as t };