import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
import { l as GatewayTailscaleConfig, t as GatewayAuthConfig } from "./types.gateway-D8S21s0v.js";
import { Cd as GatewayPublicationReaderV1, Ed as GatewayRequestHandlerOptions, Fd as GitHubPublicationRequestOptions, GD as GatewayClient, KD as GatewayClientOptions$1, Kd as RespondFn, Ld as GitHubPublicationRequesterV2, Md as PersonalGitHubSessionActionV2, YN as ResolvedGatewayAuth, a as ChannelAccountSnapshot, qD as GatewayClientOptions, qN as AdmittedRunOperatorAuthority, sM as SessionMutationTarget, wd as prepareGatewayPublicationReaderV1$1 } from "./config-contracts-BcohV1Cu.js";
import "./index-gmRP04kK.js";
import "./gateway-rpc-DHMFcnWZ.js";
type DeviceIdentity = {
  deviceId: string;
  publicKeyPem: string;
  privateKeyPem: string;
};
type Request = Pick<GatewayRequestHandlerOptions, "client" | "context" | "signal">;
declare function preparePersonalGitHubSessionActionV2$1(options: Request & GitHubPublicationRequestOptions, target: SessionMutationTarget): Promise<{
  action: PersonalGitHubSessionActionV2;
  release: () => void;
}>;
declare function redactSensitiveUrlLikeString(value: string): string;
type HostSource = string | null | undefined;
type HostedPluginSurfaceUrlParams = {
  port?: number;
  hostOverride?: HostSource;
  forwardedHost?: HostSource | HostSource[];
  requestHost?: HostSource;
  forwardedProto?: HostSource | HostSource[];
  localAddress?: HostSource;
  scheme?: "http" | "https";
};
declare function resolveHostedPluginSurfaceUrl(params: HostedPluginSurfaceUrlParams): string | undefined;
type NodeCommandPolicyNode = {
  platform?: string;
  deviceFamily?: string;
  caps?: string[];
  commands?: string[];
  connId?: string;
  nodeId?: string;
  approvedCommands?: readonly string[];
};
declare function resolveNodeCommandAllowlist(cfg: OpenClawConfig, node?: NodeCommandPolicyNode): Set<string>;
declare function isNodeCommandAllowed(params: {
  command: string;
  declaredCommands?: readonly string[];
  allowlist: Set<string>;
}): {
  ok: true;
} | {
  ok: false;
  reason: string;
};
type NodeMatchCandidate = {
  nodeId: string;
  displayName?: string;
  remoteIp?: string;
  connected?: boolean;
  clientId?: string;
};
type ResolveNodeFromListOptions<TNode extends NodeMatchCandidate> = {
  allowDefault?: boolean;
  allowCompactDisplayName?: boolean;
  pickDefaultNode?: (nodes: TNode[]) => TNode | null;
};
declare function resolveNodeFromNodeList<TNode extends NodeMatchCandidate>(nodes: TNode[], query?: string, options?: ResolveNodeFromListOptions<TNode>): TNode;
declare function parseGatewayPayload(value: string | null | undefined): unknown;
declare const respondUnavailableOnNodeInvokeError: <T extends {
  ok: boolean;
  error?: unknown;
}>(respond: RespondFn, res: T) => res is T & {
  ok: true;
};
declare function ensureGatewayStartupAuth(params: {
  cfg: OpenClawConfig;
  env?: NodeJS.ProcessEnv;
  authOverride?: GatewayAuthConfig;
  tailscaleOverride?: GatewayTailscaleConfig;
  warn?: (message: string) => void;
  persist?: boolean;
  baseHash?: string;
}): Promise<{
  cfg: OpenClawConfig;
  auth: ResolvedGatewayAuth;
  generatedToken?: string;
  persistedGeneratedToken: boolean;
}>;
type EventLoopReadyResult = {
  ready: boolean;
  elapsedMs: number;
  maxDriftMs: number;
  checks: number;
  aborted: boolean;
};
type GatewayClientStartable = {
  start(): void;
};
type GatewayClientStartReadinessOptions = {
  timeoutMs?: number;
  clientOptions?: Pick<GatewayClientOptions, "connectChallengeTimeoutMs" | "env" | "preauthHandshakeTimeoutMs">;
  signal?: AbortSignal;
};
declare function startGatewayClientWhenEventLoopReady(client: GatewayClientStartable, options?: GatewayClientStartReadinessOptions): Promise<EventLoopReadyResult>;
declare function createOperatorApprovalsGatewayClient(params: Pick<GatewayClientOptions$1, "clientDisplayName" | "onClose" | "onConnectError" | "onEvent" | "onHelloOk" | "onReconnectPaused"> & {
  config: OpenClawConfig;
  gatewayUrl?: string;
}): Promise<GatewayClient>;
declare function captureLocalStateMutationGuard(expectedOwnerId: string, options: GatewayRequestHandlerOptions, target?: {
  path: string;
  identity: string;
}): () => void;
declare function runWithLocalStateMutationOwner<T>(expectedOwnerId: string, options: GatewayRequestHandlerOptions, run: (assertCurrent: () => void) => Promise<T>): Promise<T>;
type ReadyChannelStatusPatch = {
  running: true;
  connected: true;
  lifecycle: "ready";
  lastConnectedAt: number;
  lastError: null;
  terminalDisconnect: undefined;
};
type BlockedChannelStatusPatch = {
  lifecycle: "blocked";
  terminalDisconnect: true;
  lastError: string;
};
type StoppedChannelStatusPatch = {
  running: false;
  connected: false;
  lifecycle: "stopped";
};
type ReadyChannelStatusExtras = Partial<Omit<ChannelAccountSnapshot, keyof ReadyChannelStatusPatch>> & {
  lastConnectedAt?: number;
};
type BlockedChannelStatusExtras = Partial<Omit<ChannelAccountSnapshot, keyof BlockedChannelStatusPatch>>;
type StoppedChannelStatusExtras = Partial<Omit<ChannelAccountSnapshot, keyof StoppedChannelStatusPatch>>;
declare function createConnectedChannelStatusPatch(at?: number): {
  connected: true;
  lastConnectedAt: number;
  lastEventAt: number;
};
declare function createTransportActivityStatusPatch(at?: number): {
  lastTransportActivityAt: number;
};
declare function channelReadyPatch(): ReadyChannelStatusPatch;
declare function channelReadyPatch<TExtras extends ReadyChannelStatusExtras>(extras: TExtras): ReadyChannelStatusPatch & TExtras;
declare function channelBlockedPatch(lastError: string): BlockedChannelStatusPatch;
declare function channelBlockedPatch<TExtras extends BlockedChannelStatusExtras>(lastError: string, extras: TExtras): BlockedChannelStatusPatch & TExtras;
declare function channelStoppedPatch(): StoppedChannelStatusPatch;
declare function channelStoppedPatch<TExtras extends StoppedChannelStatusExtras>(extras: TExtras): StoppedChannelStatusPatch & TExtras;
declare function parseTimeoutMsWithFallback(raw: unknown, fallbackMs: number, options?: {
  invalidType?: "fallback" | "error";
  flagName?: string;
}): number;
declare function prepareGitHubPublicationRequesterV2(options: GitHubPublicationRequestOptions, session: {
  agentId: string;
  sessionKey: string;
}): Promise<{
  requester: GitHubPublicationRequesterV2;
  release: () => void;
  authority: AdmittedRunOperatorAuthority | undefined;
}>;
declare function preparePersonalGitHubSessionActionV2(...args: Parameters<typeof preparePersonalGitHubSessionActionV2$1>): ReturnType<typeof preparePersonalGitHubSessionActionV2$1>;
declare function prepareGatewayPublicationReaderV1(...args: Parameters<typeof prepareGatewayPublicationReaderV1$1>): Promise<GatewayPublicationReaderV1>;
declare function loadGatewayReaderIdentityV1(identityKey: string): Promise<DeviceIdentity>;
export { resolveHostedPluginSurfaceUrl as C, HostedPluginSurfaceUrlParams as S, parseGatewayPayload as _, parseTimeoutMsWithFallback as a, isNodeCommandAllowed as b, channelStoppedPatch as c, captureLocalStateMutationGuard as d, runWithLocalStateMutationOwner as f, respondUnavailableOnNodeInvokeError as g, ensureGatewayStartupAuth as h, preparePersonalGitHubSessionActionV2 as i, createConnectedChannelStatusPatch as l, startGatewayClientWhenEventLoopReady as m, prepareGatewayPublicationReaderV1 as n, channelBlockedPatch as o, createOperatorApprovalsGatewayClient as p, prepareGitHubPublicationRequesterV2 as r, channelReadyPatch as s, loadGatewayReaderIdentityV1 as t, createTransportActivityStatusPatch as u, resolveNodeFromNodeList as v, redactSensitiveUrlLikeString as w, resolveNodeCommandAllowlist as x, NodeMatchCandidate as y };