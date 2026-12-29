import { r as OpenClawConfig } from "../types.openclaw-aZt8pS9q.js";
import { n as GatewayClientCap } from "../client-info-C2HwEnn-.js";
import "../types-DL8oiY2y.js";
import { Nn as GatewayRequestFunction, QN as OperatorScope, cx as DatabasePortRecoveryIntent } from "../config-contracts-BcohV1Cu.js";
type LocalMutationScope = {
  env: NodeJS.ProcessEnv;
  config: OpenClawConfig;
  signal: AbortSignal;
  assertCurrent: () => void;
  localGatewayAbsent?: true;
};
type OwnerRequest = <R>(method: string, params: Record<string, unknown>, options?: {
  expectFinal?: boolean;
  signal?: AbortSignal;
}) => Promise<R>;
export declare function runWithLocalStateOwner<T>(params: {
  method: string;
  params: Record<string, unknown> | ((signal: AbortSignal) => Promise<Record<string, unknown>>);
  target: string;
  recoveryCommand?: string;
  onlineAlternative?: string;
  databasePortRecovery?: DatabasePortRecoveryIntent;
  databasePortMaintenance?: true;
  databaseEngine?: "configured";
  databaseAccess?: "none";
  requiredCapabilities?: readonly string[];
  clientCaps?: GatewayClientCap[];
  scopes?: readonly OperatorScope[];
  timeoutMs?: number | null;
  expectFinal?: boolean;
  requireLocalBackendSharedAuth?: boolean;
  onGatewayResponse?: (request: GatewayRequestFunction, signal: AbortSignal) => Promise<void>;
  onGatewaySignalAbort?: (request: GatewayRequestFunction) => Promise<void>;
  onForeignOwner?: "refuse" | ((scope: Omit<LocalMutationScope, "config"> & {
    requestOwner: OwnerRequest;
  }) => Promise<T>);
  assertTargetCurrent?: () => void;
  runLocal: (scope: LocalMutationScope) => Promise<T>;
  signal?: AbortSignal;
}): Promise<T>;
export {};