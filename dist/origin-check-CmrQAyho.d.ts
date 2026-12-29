import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
import { o as GatewayOperatorRoleDefinition } from "./types.gateway-D8S21s0v.js";
import { n as UserProfile$1 } from "./users-Blj1xs7-.js";
import "./openclaw-state-db.generated-Bvrv5cgg.js";
import { SqlBool } from "kysely";
import { IncomingMessage } from "node:http";
type GenerationLineage = {
  v: 2;
  clawId: string;
  generation: string;
};
type RootLineage = {
  clawId: string;
  rootPub: string;
};
type ScheduleLineage = RootLineage | GenerationLineage;
type Ed25519PublicKey = `ed25519:${string}`;
type IrohEndpointKey = `iroh:${string}`;
type KeyFingerprint = `fp:${string}`;
declare const SUPPORTED_STATEMENT_VERSIONS: readonly [1];
type StatementVersion = (typeof SUPPORTED_STATEMENT_VERSIONS)[number];
declare const STATEMENT_TYPES: readonly ["OwnerDeviceCert", "ServerBinding", "InviteCap", "MembershipChange", "Revocation", "MembershipSnapshot", "InviteRedemption", "RootReset", "NodeInviteCap", "NodeRedemption", "ClawUnlink"];
type StatementType = (typeof STATEMENT_TYPES)[number];
type UnixSeconds = number;
declare const ROOT_EPOCH = 1;
declare const OWNER_CAPABILITIES: readonly ["approve_device", "bind", "invite", "manage_members"];
type OwnerCapability = (typeof OWNER_CAPABILITIES)[number];
type MemberRole = string;
type OwnerDeviceCertBody = {
  device_pub: Ed25519PublicKey;
  peer_keys: IrohEndpointKey[];
  label: string;
  scope: "owner";
  caps: OwnerCapability[];
  issued_at: UnixSeconds;
  expires_at: UnixSeconds | null;
  root_epoch: number;
};
type ServerBindingBody = {
  claw_id: string;
  hostname: string;
  k_srv: IrohEndpointKey;
  k_gw: Ed25519PublicKey;
  binding_seq: number;
  root_epoch: number;
  issued_at: UnixSeconds;
};
type InviteAudience = {
  kind: "account_id";
  value: string;
} | {
  kind: "email";
  value: string;
};
type InviteCapBody = {
  claw_id: string;
  invite_id: string;
  role: MemberRole;
  audience: InviteAudience;
  label: string;
  created_at: UnixSeconds;
  expires_at: UnixSeconds;
  single_use: boolean;
  secret_hash: string;
};
type MembershipTarget = {
  op: "add";
  account_id: string;
  role: MemberRole;
  peer_keys: IrohEndpointKey[];
  invite_id: string | null;
} | {
  op: "add_member_device";
  account_id: string;
  peer_key: IrohEndpointKey;
  device_pub: Ed25519PublicKey;
  label: string;
} | {
  op: "set_member_recovery_kit";
  account_id: string;
  device_pub: Ed25519PublicKey | null;
} | {
  op: "add_node";
  peer_key: IrohEndpointKey;
  label: string;
  invite_id: string;
} | {
  op: "remove_node";
  peer_key: IrohEndpointKey;
} | {
  op: "remove";
  account_id: string;
} | {
  op: "set_role";
  account_id: string;
  role: MemberRole;
} | {
  op: "revoke_device";
  peer_key: IrohEndpointKey;
} | {
  op: "add_owner_device";
  cert: SignedStatement<"OwnerDeviceCert">;
  node?: OwnerDeviceNode;
} | {
  op: "deny_invite";
  invite_id: string;
};
type MembershipChangeBody = {
  claw_id: string;
  seq: number;
  target: MembershipTarget;
  issued_at: UnixSeconds;
};
declare const REVOCATION_KINDS: readonly ["owner_device", "peer_key"];
type RevocationKind = (typeof REVOCATION_KINDS)[number];
type RevocationBody = {
  claw_id: string;
  seq: number;
  target_fp: KeyFingerprint;
  target_kind: RevocationKind;
  reason: string;
  root_epoch: number;
  issued_at: UnixSeconds;
};
type SnapshotOwnerDevice = {
  device_pub: Ed25519PublicKey;
  caps: OwnerCapability[];
};
type SnapshotMember = {
  account_id: string;
  role: MemberRole;
  peer_keys: IrohEndpointKey[];
};
type ProtocolVersions = {
  statement: number[];
  descriptor: number[];
};
type MembershipSnapshotBody = {
  claw_id: string;
  seq: number;
  binding_seq: number;
  owner_devices: SnapshotOwnerDevice[];
  owner_peer_keys: IrohEndpointKey[];
  members: SnapshotMember[];
  protocols: ProtocolVersions;
  node_peer_keys: IrohEndpointKey[];
  issued_at: UnixSeconds;
};
type InviteRedemptionBody = {
  label: string;
  claw_id: string;
  invite_id: string;
  account_id: string;
  device_pub: Ed25519PublicKey;
  peer_key: IrohEndpointKey;
  proof: string;
  requested_at: UnixSeconds;
};
type RootResetBody = {
  claw_id: string;
  new_root_pub: Ed25519PublicKey;
  binding_seq: number;
  issued_at: UnixSeconds;
};
type ClawUnlinkBody = {
  claw_id: string;
  binding_seq: number;
};
type NodeInviteCapBody = Pick<InviteCapBody, "claw_id" | "invite_id" | "label" | "created_at" | "expires_at" | "secret_hash">;
type NodeDescription = {
  display_name: string;
  platform: string;
  commands: string[];
  caps: string[];
};
type OwnerDeviceNode = {
  peer_key: IrohEndpointKey;
  label: string;
  description: NodeDescription;
};
type NodeRedemptionBody = {
  description: NodeDescription;
  claw_id: string;
  invite_id: string;
  peer_key: IrohEndpointKey;
  proof: string;
  requested_at: UnixSeconds;
};
type StatementBodies = {
  OwnerDeviceCert: OwnerDeviceCertBody;
  ServerBinding: ServerBindingBody;
  InviteCap: InviteCapBody;
  MembershipChange: MembershipChangeBody;
  Revocation: RevocationBody;
  MembershipSnapshot: MembershipSnapshotBody;
  InviteRedemption: InviteRedemptionBody;
  RootReset: RootResetBody;
  NodeInviteCap: NodeInviteCapBody;
  NodeRedemption: NodeRedemptionBody;
  ClawUnlink: ClawUnlinkBody;
};
type SignedStatement<T extends StatementType = StatementType> = {
  v: StatementVersion;
  type: T;
  body: StatementBodies[T];
  signer: Ed25519PublicKey;
  alg: "ed25519";
  sig: string;
};
type Listing = {
  clawId: string;
  rootPub: string;
  listedSeq: number;
  ownerDevice?: string;
};
type ClientAuthority = Listing | (GenerationLineage & {
  grantId: string;
});
type OpenClawIdTunnelPrincipal = {
  kind: "owner";
  peerKey: string;
  authority?: ClientAuthority;
} | {
  kind: "node";
  peerKey: string;
  authority?: ClientAuthority;
} | {
  kind: "member";
  peerKey: string;
  accountId: string;
  role: MemberRole;
  authority?: ClientAuthority;
};
declare const accessCauses: {
  readonly "access-record-inactive": false;
  readonly "profile-invalidated": false;
  readonly "plugin-lifetime-retired": true;
  readonly "policy-unavailable": true;
  readonly "policy-set-changed": true;
  readonly "policy-check-failed": false;
  readonly "grant-revoked": false;
};
type GatewayOperatorAccessCause = keyof typeof accessCauses;
type GatewayAccessGrantRef = Readonly<{
  pluginId: string;
  grantId: string;
}>;
type PluginGatewayAccessAuthority = Readonly<{
  grantId?: string;
  assertCurrent: () => void;
  signal: AbortSignal;
  readonly failureCause?: GatewayOperatorAccessCause;
}>;
type GatewayAccessPolicyContext = {
  config: OpenClawConfig;
  requiredByRole: boolean;
  profile: {
    profileId: string;
    emails: readonly string[];
    githubAccountIds?: readonly number[];
    assignedRole: string | null;
  };
};
type PluginGatewayAccessPolicy = {
  version?: 1;
  authorize: (context: GatewayAccessPolicyContext) => PluginGatewayAccessAuthority | undefined;
  resume?: (context: GatewayAccessPolicyContext & {
    grantId: string;
  }) => PluginGatewayAccessAuthority | undefined;
};
type GatewayAccessGrantTerminationResult = Readonly<{
  status: "stopped";
}> | Readonly<{
  status: "unconfirmed";
  workerIds?: readonly string[];
}>;
type PluginGatewayAccessPolicyLifetimeV1 = Readonly<{
  version: 1;
  terminateGrant: (grantId: string) => Promise<GatewayAccessGrantTerminationResult>;
}>;
type PluginGatewayAccessPolicyV2 = Omit<PluginGatewayAccessPolicy, "version"> & {
  version: 2;
  bindLifetime: (lifetime: PluginGatewayAccessPolicyLifetimeV1) => void;
};
type UserProfile = Omit<UserProfile$1, "emails" | "githubIdentity" | "gitCoauthorAvailable" | "gitCoauthorIdentity" | "hasAvatar" | "effectiveRole" | "roleSource">;
type UserProfileOwnerErrorCode = "merge" | "role" | "repair-required";
type UserProfileDisplay = Pick<UserProfile$1, "id" | "displayName" | "hasAvatar" | "invitePending"> & {
  avatarRevision: string;
};
type UserProfileAuthority = {
  profileId: string;
  openclawIdAccountIds?: readonly string[];
  role: string | null;
  githubLogin?: string | null;
  aliases: string[];
  display: UserProfileDisplay;
};
type CachedGitHubIdentity = {
  profileId: string;
  updatedAt: number;
};
type UserChannelAuthorizationReference = Readonly<{
  version: 1;
  id: string;
}>;
type UserChannelIdentity = {
  channelId: string;
  accountId: string;
  senderId: string;
};
type UserProfileIdentity = Omit<UserProfileAuthority, "aliases" | "display"> & {
  aliases: ReadonlySet<string>;
};
type GatewayControlUiIngressErrorCode = "unsupported-auth" | "invalid-options" | "unavailable" | "closed" | "limit-exceeded" | "forbidden";
declare class GatewayControlUiIngressError extends Error {
  readonly code: GatewayControlUiIngressErrorCode;
  constructor(code: GatewayControlUiIngressErrorCode, message: string);
}
type GatewayIngressPrincipal = {
  kind: "owner";
} | {
  kind: "person";
  profileId: string;
} | {
  kind: "delegated-person";
  profileId: string;
  admission: string;
};
type GatewayIngressPrincipalOptionsV1 = {
  audienceId: string;
  principal: GatewayIngressPrincipal;
  operatorScopeCeiling: readonly string[];
  signal: AbortSignal;
  assertCurrent: () => void;
};
type GatewayControlUiIngressPresentationOptionsV1 = {
  publicOrigin: string;
  sandboxOrigin: string;
  frameAncestors: readonly string[];
};
type GatewayControlUiIngressOpenOptionsV2 = GatewayIngressPrincipalOptionsV1 & GatewayControlUiIngressPresentationOptionsV1;
type GatewayIngressRequestOptionsV1 = {
  signal?: AbortSignal;
};
interface GatewayIngressPrincipalBindingV1 {
  request<T = unknown>(method: string, params: Record<string, unknown>, options?: GatewayIngressRequestOptionsV1): Promise<T>;
  openControlUi(options: GatewayControlUiIngressPresentationOptionsV1): Promise<GatewayControlUiIngressV2>;
  close(): Promise<void>;
}
type GatewayIngressPrincipalRecovery = (audienceId: string) => Promise<(GatewayIngressPrincipalOptionsV1 & {
  recoveryId: string;
}) | undefined>;
interface GatewayControlUiIngressFactoryV2 {
  readonly capabilityVersion: 2;
  registerPrincipalRecovery?(resume: GatewayIngressPrincipalRecovery): Promise<void>;
  open(options: GatewayControlUiIngressOpenOptionsV2): Promise<GatewayControlUiIngressV2>;
  bindPrincipal(options: GatewayIngressPrincipalOptionsV1): Promise<GatewayIngressPrincipalBindingV1>;
}
type GatewayIngressMessage = {
  kind: "text";
  text: string;
} | {
  kind: "binary";
  bytes: Uint8Array;
};
interface GatewayIngressSocketV1 {
  send(message: GatewayIngressMessage): Promise<void>;
  readonly messages: AsyncIterable<GatewayIngressMessage>;
  readonly closed: Promise<{
    code: number;
    reason: string;
  }>;
  close(code?: number, reason?: string): void;
}
type GatewayControlUiIngressRequestV1 = {
  surface: "control-ui" | "sandbox";
  method: string;
  pathAndQuery: string;
  headers: readonly (readonly [string, string])[];
  body?: ReadableStream<Uint8Array>;
  signal: AbortSignal;
};
type GatewayControlUiIngressWebSocketRequestV1 = {
  pathAndQuery: string;
  origin: string;
  protocols: readonly string[];
  signal: AbortSignal;
};
interface GatewayPluginReadCookieV1 {
  name: string;
  value: string;
  path: string;
  maxAgeSeconds: number;
  kind: "native-assets" | "iframe-read";
}
interface GatewayControlUiIngressV2 {
  readonly presentation: {
    readonly basePath: string;
    readonly publicOrigin: string;
    readonly sandboxOrigin: string;
    readonly operatorScopeCeiling: readonly string[];
  };
  request(input: GatewayControlUiIngressRequestV1): Promise<{
    response: Response;
    pluginReadCookies: readonly GatewayPluginReadCookieV1[];
  }>;
  openWebSocket(input: GatewayControlUiIngressWebSocketRequestV1): Promise<{
    protocol?: string;
    socket: GatewayIngressSocketV1;
  }>;
  requestGateway: GatewayIngressPrincipalBindingV1["request"];
  close(): Promise<void>;
}
type GatewayOperatorAccessAuthority = PluginGatewayAccessAuthority & {
  readonly requiredPolicyPlugin?: string;
  readonly gatewayAccessGrant?: GatewayAccessGrantRef | null;
};
type GatewayOperatorRoleActor = {
  kind: "system";
} | {
  kind: "operator";
  profileId: string;
};
type GatewayAuthenticatedUserProfile = {
  profileId: string;
  displayName: string | null;
  avatarRevision: string;
  hasAvatar: boolean;
  updatedAt: number;
};
type RemoteIngressPrincipalIdentity = Readonly<{
  bindingId: string;
  pluginId: string;
  audienceId: string;
  principal: GatewayIngressPrincipal;
}>;
type RemoteIngressPrincipalSnapshot = RemoteIngressPrincipalIdentity & Readonly<{
  admission?: string;
  openclawIdPrincipal?: OpenClawIdTunnelPrincipal;
  recoverySource?: Readonly<{
    pluginId: string;
    audienceId: string;
    recoveryId: string;
  }>;
  authenticatedUserProfile: GatewayAuthenticatedUserProfile;
  preparedSessionProfile: UserProfileIdentity;
  operatorRoleActor: GatewayOperatorRoleActor;
  operatorRolePolicy?: GatewayOperatorRoleDefinition;
  operatorAccessAuthority?: GatewayOperatorAccessAuthority | null;
  scopes: string[];
  signal: AbortSignal;
  assertCurrent(): void;
}>;
type RemoteControlUiIngressContext = Readonly<{
  pluginId: string;
  audienceId: string;
  publicOrigin: string;
  sandboxOrigin: string;
  principal: GatewayIngressPrincipal;
  operatorScopeCeiling: readonly string[];
  resolvePrincipal(): RemoteIngressPrincipalSnapshot;
  frameAncestors: readonly string[];
  signal: AbortSignal;
  assertCurrent(): void;
}>;
type GatewayWsBrowserOrigin = {
  requestHost?: string;
  origin?: string;
  isLocalClient?: boolean;
  remoteControlUiIngress?: RemoteControlUiIngressContext;
  openclawIdTunnel?: boolean;
  managedTailscaleServe?: boolean;
};
declare function resolveAcceptedBrowserOrigin(params: {
  req: IncomingMessage;
  cfg?: OpenClawConfig;
}): string | undefined;
export { UserProfileIdentity as A, NodeDescription as B, GatewayIngressSocketV1 as C, UserChannelIdentity as D, UserChannelAuthorizationReference as E, PluginGatewayAccessPolicyV2 as F, SignedStatement as G, NodeRedemptionBody as H, OpenClawIdTunnelPrincipal as I, IrohEndpointKey as J, UnixSeconds as K, InviteAudience as L, GatewayAccessGrantRef as M, GatewayAccessGrantTerminationResult as N, UserProfile as O, PluginGatewayAccessPolicy as P, ScheduleLineage as Q, InviteCapBody as R, GatewayIngressRequestOptionsV1 as S, CachedGitHubIdentity as T, OwnerCapability as U, NodeInviteCapBody as V, ROOT_EPOCH as W, GenerationLineage as X, KeyFingerprint as Y, RootLineage as Z, GatewayIngressMessage as _, RemoteIngressPrincipalIdentity as a, GatewayIngressPrincipalOptionsV1 as b, GatewayOperatorAccessAuthority as c, GatewayControlUiIngressFactoryV2 as d, GatewayControlUiIngressOpenOptionsV2 as f, GatewayControlUiIngressWebSocketRequestV1 as g, GatewayControlUiIngressV2 as h, RemoteControlUiIngressContext as i, UserProfileOwnerErrorCode as j, UserProfileDisplay as k, GatewayControlUiIngressError as l, GatewayControlUiIngressRequestV1 as m, GatewayAuthenticatedUserProfile as n, RemoteIngressPrincipalSnapshot as o, GatewayControlUiIngressPresentationOptionsV1 as p, Ed25519PublicKey as q, GatewayWsBrowserOrigin as r, GatewayOperatorRoleActor as s, resolveAcceptedBrowserOrigin as t, GatewayControlUiIngressErrorCode as u, GatewayIngressPrincipal as v, GatewayPluginReadCookieV1 as w, GatewayIngressPrincipalRecovery as x, GatewayIngressPrincipalBindingV1 as y, MemberRole as z };