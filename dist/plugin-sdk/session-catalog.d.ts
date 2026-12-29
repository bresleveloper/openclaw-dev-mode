import { $b as SessionUpstreamProbe, Ay as SessionUpstreamLink, G as OpenClawPluginNodeInvokePolicy, Gb as SessionCatalogEntrySnapshot, Hb as SessionCatalogArchiveProviderParams, Jb as SessionCatalogProvider, Kb as SessionCatalogEntrySummary, Qb as SessionUpstreamActivity, Ub as SessionCatalogContinueProviderParams, Wb as SessionCatalogContinueProviderResult, Xb as SessionCatalogStartTerminalProviderParams, Yb as SessionCatalogReadProviderParams, Zb as SessionCatalogTerminalPlan, ax as sessionCatalogAdoptedSessionKey, cl as PluginRuntime, ct as PluginServiceCatalogExports, ex as createSessionCatalogAdoptionCoordinator, ix as normalizeUserText, jy as SessionUpstreamLinkInput, lt as PluginServiceExportCatalog, nx as listAdoptedSessionCatalogSessions, ox as sessionCatalogAdoptedSourceKey, qb as SessionCatalogListProviderParams, rx as listSessionCatalogEntries, st as CatalogExportItem, sx as SessionUpstreamKind, tN as OpenClawStateDatabaseOptions, tx as isExternalUserText } from "../config-contracts-BcohV1Cu.js";
import { t as PluginJsonValue } from "../host-hook-json-e79vApQG.js";
import { At as SessionsCatalogReadResult, Ct as SessionsCatalogArchiveParams, Dt as SessionsCatalogListParams, Et as SessionsCatalogContinueResult, Ft as SessionsCatalogStartTerminalResult, It as SessionCatalogProfileRelation, Lt as SessionCatalogSourceProfileRelation, Mt as SessionsCatalogRouteParams, Nt as SessionsCatalogRouteResult, Ot as SessionsCatalogListResult, Pt as SessionsCatalogStartTerminalParams, St as SessionCatalogTranscriptItem, Tt as SessionsCatalogContinueParams, _t as SessionCatalogLocator, bt as SessionCatalogSession, c as TerminalUploadPathStyle, gt as SessionCatalogHost, ht as SessionCatalogDescriptor, jt as SessionsCatalogResolveResult, kt as SessionsCatalogReadParams, mt as SessionCatalogCapabilities, pt as SessionCatalog, vt as SessionCatalogPullRequestSummary, wt as SessionsCatalogArchiveResult, yt as SessionCatalogRouteMethods } from "../index-gmRP04kK.js";
import { r as OpenClawConfig } from "../types.openclaw-aZt8pS9q.js";
import { n as OpenClawPluginNodeHostCommandAvailabilityContext, t as OpenClawPluginNodeHostCommand } from "../types.node-host-BWwoIbsu.js";
export declare function importSessionCatalogHistory(params: {
  catalogId: string;
  threadId: string;
  read: (params: {
    cursor?: string;
    limit: number;
  }) => Promise<SessionsCatalogReadResult>;
  sessionId: string;
  sessionKey: string;
  agentId: string;
  cwd?: string;
  config: OpenClawConfig;
  continuationNotice?: string;
  commitGuard?: () => void;
}): Promise<void>;
/** @deprecated Await upsertSessionUpstreamLinkAsync. Final compatibility day: 2026-12-31. Removal in the first January 2027 stable release. */
export declare function upsertSessionUpstreamLink(input: SessionUpstreamLinkInput, options?: OpenClawStateDatabaseOptions & {
  now?: number;
  ifAbsent?: true;
  assertCommitAllowed?: () => void;
}): boolean;
/** @deprecated Await deleteSessionUpstreamLinkAsync. Final compatibility day: 2026-12-31. Removal in the first January 2027 stable release. */
export declare function deleteSessionUpstreamLink(sessionKey: string, agentId: string, options?: OpenClawStateDatabaseOptions & {
  expected?: SessionUpstreamLink;
  assertCommitAllowed?: () => void;
}): "deleted" | "absent" | "changed" | undefined;
type UpstreamWriteOptions = Pick<OpenClawStateDatabaseOptions, "env" | "path" | "initializationAgentPaths">;
export declare function upsertSessionUpstreamLinkAsync(input: SessionUpstreamLinkInput, options?: UpstreamWriteOptions & {
  now?: number;
  ifAbsent?: true;
  assertCommitAllowed?: () => void;
}): Promise<boolean>;
export declare function deleteSessionUpstreamLinkAsync(sessionKey: string, agentId: string, options?: UpstreamWriteOptions & {
  expected?: SessionUpstreamLink;
  assertCommitAllowed?: () => void;
}): Promise<ReturnType<typeof deleteSessionUpstreamLink>>;
type ClaudeCliHistoryLineClassification = {
  humanTurn: boolean;
  occurredAt?: number;
  userText?: string;
};
export declare function classifyClaudeCliHistoryLine(params: {
  line: string;
  cliSessionId: string;
  sourceLineNumber: number;
}): ClaudeCliHistoryLineClassification;
export declare function classifyClaudeCliHistoryMessage(params: {
  content: unknown;
  timestamp?: unknown;
  cliSessionId: string;
  sourceLineNumber: number;
}): ClaudeCliHistoryLineClassification;
type SessionCatalogPage = {
  sessions: SessionCatalogSession[];
  nextCursor?: string;
};
type CatalogNode = Awaited<ReturnType<PluginRuntime["nodes"]["list"]>>["nodes"][number];
type MaybePromise<T> = T | Promise<T>;
type SessionCatalogCapabilityProjection = {
  canContinue: boolean;
  canOpenTerminal: boolean;
};
type SessionCatalogFamilyMessages = {
  invalidNodeCursor: string;
  invalidNodeSessionPage: string;
  invalidNodeTranscriptPage: string;
  invalidHostId: string;
  localReadFailed: string;
  nodeInvokeFailed: string;
  nodeReadUnavailable: string;
  nodeTerminalUnavailable: string;
  sessionUnavailable: string;
};
type SessionCatalogTerminalOptions = {
  executable: string;
  uploadPathStyle?: TerminalUploadPathStyle;
  args: (threadId: string) => string[];
  title: (threadId: string) => string;
  requireLocalSession: (threadId: string) => Promise<SessionCatalogSession>;
  unavailableMessage: string;
};
type SessionCatalogContinuationOptions<TResult extends SessionCatalogContinueProviderResult> = {
  resolveAgentId: (requestedAgentId?: string) => string;
  availability: () => MaybePromise<{
    available: true;
  } | {
    available: false;
    message: string;
  }>;
  listAdopted: (agentId?: string, sessionEntries?: SessionCatalogEntrySnapshot) => MaybePromise<ReadonlyMap<string, string>>;
  loadSession: (threadId: string) => Promise<SessionCatalogSession>;
  validateSession: (session: SessionCatalogSession) => void;
  create: (params: {
    agentId: string;
    hostId: string;
    threadId: string;
    session: SessionCatalogSession;
  }) => Promise<{
    sessionKey: string;
  }>;
  complete: (continued: {
    sessionKey: string;
  }, threadId: string) => Promise<TResult>;
  nodeReadOnlyMessage: string;
};
type SessionCatalogFamilyOptions<TResult extends SessionCatalogContinueProviderResult = SessionCatalogContinueProviderResult> = {
  runtime: PluginRuntime;
  local: {
    hostId: string;
    label: string;
    available: (query: SessionCatalogListProviderParams) => MaybePromise<boolean>;
    list: (query: SessionCatalogListProviderParams) => Promise<SessionCatalogPage>;
    read: (request: Parameters<SessionCatalogProvider["read"]>[0]) => Promise<SessionsCatalogReadResult>;
    assertAccess: (hostId: string, allowProcessHomeFallback?: boolean) => void;
  };
  node: {
    listCommand: string;
    readCommand: string;
    terminalCommand: string;
    timeoutMs: number;
    maxHosts: number;
    maxPageLimit: number;
    sessionIdPattern: RegExp;
  };
  capabilities: {
    local: () => MaybePromise<SessionCatalogCapabilityProjection>;
    node: (node: CatalogNode) => SessionCatalogCapabilityProjection;
    project: (session: SessionCatalogSession, capabilities: SessionCatalogCapabilityProjection) => SessionCatalogSession;
  };
  messages: SessionCatalogFamilyMessages;
  continuation: SessionCatalogContinuationOptions<TResult>;
  terminal: SessionCatalogTerminalOptions;
  checkUpstreamActivity: NonNullable<SessionCatalogProvider["checkUpstreamActivity"]>;
};
export declare function createSessionCatalogFamily(options: SessionCatalogFamilyOptions, isExactCursor: (value: unknown) => value is string): Required<Pick<SessionCatalogProvider, "list" | "read" | "continueSession" | "checkUpstreamActivity" | "openTerminal">>;
type SessionCatalogNodeHostBindingsOptions = {
  capability: string;
  listCommand: string;
  readCommand: string;
  terminalCommand: string;
  sessionIdPattern: RegExp;
  executable: string;
  args: (threadId: string) => string[];
  listAvailable: (context: OpenClawPluginNodeHostCommandAvailabilityContext) => boolean;
  terminalAvailable: (context: OpenClawPluginNodeHostCommandAvailabilityContext) => boolean;
  parseParams: (paramsJSON?: string | null) => unknown;
  list: (params: unknown) => Promise<SessionCatalogPage>;
  read: (params: unknown) => Promise<SessionsCatalogReadResult>;
  requireSession: (threadId: string) => Promise<SessionCatalogSession>;
  hasActiveWork?: () => boolean;
  terminalIoRequiredMessage: string;
  terminalUnavailableMessage: string;
  invalidThreadIdMessage: string;
};
export declare function createSessionCatalogNodeHostBindings(options: SessionCatalogNodeHostBindingsOptions): {
  commands: OpenClawPluginNodeHostCommand[];
  policies: OpenClawPluginNodeInvokePolicy[];
};
export declare function publishSessionCatalogHost<T>(params: {
  onHost?: (host: T) => void;
  waitUntil?: (completion: Promise<void>) => void;
}, pendingHost: Promise<T>): void;
type SessionCatalogParameterMessages = {
  listNotObject: string;
  unknownListParameter: (key: string) => string;
  invalidSearchTerm: string;
  readNotObject: string;
  unknownReadParameter: (key: string) => string;
  invalidThreadId: string;
};
type SessionCatalogListParams = {
  profileRelation?: SessionCatalogSourceProfileRelation;
  searchTerm?: string;
  limit: number;
  cursor?: string;
};
type SessionCatalogReadParams = {
  profileRelation?: SessionCatalogSourceProfileRelation;
  threadId: string;
  limit: number;
  cursor?: string;
};
declare function boundedSessionCatalogLimit(value: unknown, fallback?: number): number;
declare function encodeSessionCatalogCursor(offset: number, query?: SessionCatalogSourceProfileRelation): string;
declare function optionalSessionCatalogCursor(value: unknown, maxLength?: number): string | undefined;
declare function parseSessionCatalogListParams(value: unknown, options: {
  searchMaxLength: number;
  supportsProfileRelation?: boolean;
  messages: SessionCatalogParameterMessages;
}): SessionCatalogListParams;
declare function parseSessionCatalogReadParams(value: unknown, options: {
  threadIdMaxLength: number;
  supportsProfileRelation?: boolean;
  threadIdPattern: RegExp;
  cursorMaxLength?: number;
  messages: SessionCatalogParameterMessages;
}): SessionCatalogReadParams;
declare function decodeSessionCatalogCursor(value: unknown, query?: SessionCatalogSourceProfileRelation): number;
declare function encodeScopedCursor(cursor: string, query?: SessionCatalogSourceProfileRelation): string;
declare function decodeScopedCursor(cursor: string | undefined, query?: SessionCatalogSourceProfileRelation): string | undefined;
declare function isExactSessionCatalogCursor(value: unknown, query?: SessionCatalogSourceProfileRelation): value is string;
declare function boundSessionCatalogTranscriptPage(items: SessionCatalogTranscriptItem[], limit: number, offset: number): {
  items: SessionCatalogTranscriptItem[];
  nextCursor?: string;
};
export declare const sessionCatalogPaging: {
  readonly encodeScopedCursor: typeof encodeScopedCursor;
  readonly decodeScopedCursor: typeof decodeScopedCursor;
  readonly boundedLimit: typeof boundedSessionCatalogLimit;
  readonly encodeCursor: typeof encodeSessionCatalogCursor;
  readonly optionalCursor: typeof optionalSessionCatalogCursor;
  readonly parseListParams: typeof parseSessionCatalogListParams;
  readonly parseReadParams: typeof parseSessionCatalogReadParams;
  readonly decodeCursor: typeof decodeSessionCatalogCursor;
  readonly isExactCursor: typeof isExactSessionCatalogCursor;
  readonly boundTranscriptPage: typeof boundSessionCatalogTranscriptPage;
};
export { type CatalogExportItem, type ClaudeCliHistoryLineClassification, type PluginServiceCatalogExports, type PluginServiceExportCatalog, type SessionCatalog, type SessionCatalogArchiveProviderParams, type SessionCatalogCapabilities, type SessionCatalogContinueProviderParams, type SessionCatalogContinueProviderResult, type SessionCatalogDescriptor, type SessionCatalogEntrySnapshot, type SessionCatalogEntrySummary, type SessionCatalogFamilyOptions, type SessionCatalogHost, type SessionCatalogListProviderParams, type SessionCatalogLocator, type SessionCatalogNodeHostBindingsOptions, type SessionCatalogProfileRelation, type SessionCatalogProvider, type SessionCatalogPullRequestSummary, type SessionCatalogReadProviderParams, type SessionCatalogRouteMethods, type SessionCatalogSession, type SessionCatalogSourceProfileRelation, type SessionCatalogStartTerminalProviderParams, type SessionCatalogTerminalPlan, type SessionCatalogTranscriptItem, type SessionUpstreamActivity, type PluginJsonValue as SessionUpstreamJsonValue, type SessionUpstreamKind, type SessionUpstreamProbe, type SessionsCatalogArchiveParams, type SessionsCatalogArchiveResult, type SessionsCatalogContinueParams, type SessionsCatalogContinueResult, type SessionsCatalogListParams, type SessionsCatalogListResult, type SessionsCatalogReadParams, type SessionsCatalogReadResult, type SessionsCatalogResolveResult, type SessionsCatalogRouteParams, type SessionsCatalogRouteResult, type SessionsCatalogStartTerminalParams, type SessionsCatalogStartTerminalResult, createSessionCatalogAdoptionCoordinator, isExternalUserText, listAdoptedSessionCatalogSessions, listSessionCatalogEntries, normalizeUserText, sessionCatalogAdoptedSessionKey, sessionCatalogAdoptedSourceKey };