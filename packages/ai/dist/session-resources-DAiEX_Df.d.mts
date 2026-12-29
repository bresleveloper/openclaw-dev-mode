import { m as getDefaultAiTransportHost } from "./host-BKk46-iS.mjs";
type SessionResourceOwner = ReturnType<typeof getDefaultAiTransportHost>;
type SessionResourceCleanup = (sessionId?: string, owner?: SessionResourceOwner) => void;
declare function getSessionResourceOwnerId(owner: SessionResourceOwner): number;
declare function registerSessionResourceCleanup(cleanup: SessionResourceCleanup): () => void;
declare function cleanupSessionResources(sessionId?: string, owner?: SessionResourceOwner): void;
declare const providerStateBrand: unique symbol;
type ProviderStateScope = {
  readonly sessionId: string;
  readonly [providerStateBrand]: true;
};
declare const PROVIDER_STATE_SCOPE: unique symbol;
declare const PROVIDER_STATE_SOURCE: unique symbol;
declare function claimConversationProviderState(sessionId: string): ProviderStateScope;
export { SessionResourceOwner as a, getSessionResourceOwnerId as c, SessionResourceCleanup as i, registerSessionResourceCleanup as l, PROVIDER_STATE_SOURCE as n, claimConversationProviderState as o, ProviderStateScope as r, cleanupSessionResources as s, PROVIDER_STATE_SCOPE as t };