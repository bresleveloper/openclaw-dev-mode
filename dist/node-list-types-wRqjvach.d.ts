import { a as RuntimeTargetIssue, g as NodeHostStatsPayload, m as WorkerSlotSummary, v as NodePluginToolDescriptor } from "./environments-Cgc4L55m.js";
import { c as ComputerUseCapabilityDescriptor } from "./computer-use-contract-BZQ3M6np.js";
type NodeHostStats = NodeHostStatsPayload & {
  updatedAtMs: number;
};
type NodeWorkerBundleStatus = {
  status: "installed";
  version: string;
} | {
  status: "missing";
};
type NodeIdentityMetadata = {
  nodeId: string;
  displayName?: string;
  platform?: string;
  version?: string;
  coreVersion?: string;
  uiVersion?: string;
  remoteIp?: string;
};
type NodeListNode = NodeIdentityMetadata & {
  clientId?: string;
  clientMode?: string;
  gatewayLocal?: boolean;
  deviceFamily?: string;
  modelIdentifier?: string;
  pathEnv?: string;
  caps?: string[];
  commands?: string[];
  computerUse?: ComputerUseCapabilityDescriptor;
  sessionHost?: boolean;
  workerHost?: {
    deviceFolders?: true;
    requesterProcessStop?: boolean;
  };
  workerSlots?: WorkerSlotSummary;
  hostStats?: NodeHostStats;
  workerBundle?: NodeWorkerBundleStatus;
  issues?: readonly RuntimeTargetIssue[];
  nodePluginTools?: NodePluginToolDescriptor[];
  permissions?: Record<string, boolean>;
  approvalState?: "approved" | "pending-approval" | "pending-reapproval" | "unapproved";
  pendingRequestId?: string;
  pendingDeclaredCaps?: string[];
  pendingDeclaredCommands?: string[];
  pendingDeclaredPermissions?: Record<string, boolean>;
  paired?: boolean;
  connected?: boolean;
  connectedAtMs?: number;
  lastConnectedAtMs?: number;
  lastDisconnectedAtMs?: number;
  lastActiveAtMs?: number;
  presenceUpdatedAtMs?: number;
  active?: boolean;
  lastSeenAtMs?: number;
  lastSeenReason?: string;
  approvedAtMs?: number;
};
export { NodeWorkerBundleStatus as n, NodeHostStats as r, NodeListNode as t };