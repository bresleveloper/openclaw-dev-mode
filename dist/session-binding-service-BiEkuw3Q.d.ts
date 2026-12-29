type BindingTargetKind = "subagent" | "session";
type SessionBindingPlacement = "current" | "child";
type ConversationRef = {
  channel: string;
  accountId: string;
  conversationId: string;
  parentConversationId?: string;
};
type SessionBindingScope = Pick<ConversationRef, "channel" | "accountId">;
type SessionBindingRecord = {
  bindingId: string;
  targetSessionKey: string;
  targetKind: BindingTargetKind;
  conversation: ConversationRef;
  status: "active" | "ending" | "ended";
  boundAt: number;
  expiresAt?: number;
  metadata?: Record<string, unknown>;
};
type SessionBindingInspection = {
  status: "available";
  binding: SessionBindingRecord | null;
} | {
  status: "unavailable";
};
type SessionBindingBindInput = {
  targetSessionKey: string;
  targetKind: BindingTargetKind;
  conversation: ConversationRef;
  placement?: SessionBindingPlacement;
  metadata?: Record<string, unknown>;
  ttlMs?: number;
  assertCurrent?: () => void;
};
type SessionBindingUnbindInput = {
  bindingId?: string;
  targetSessionKey?: string;
  scope?: SessionBindingScope;
  reason: string;
};
type SessionBindingCapabilities = {
  adapterAvailable: boolean;
  bindSupported: boolean;
  unbindSupported: boolean;
  placements: SessionBindingPlacement[];
};
type SessionBindingAdapterCapabilities = {
  placements?: SessionBindingPlacement[];
  bindSupported?: boolean;
  unbindSupported?: boolean;
};
/** @deprecated Implement SessionBindingAdapterV2; final compatibility day: 2026-12-31. Removal in the first January 2027 stable release. */
type SessionBindingAdapter = {
  channel: string;
  accountId: string;
  capabilities?: SessionBindingAdapterCapabilities;
  bind?: (input: SessionBindingBindInput) => Promise<SessionBindingRecord | null>;
  /** @deprecated Use listBySessionAsync; final compatibility day: 2026-12-31. Removal in the first January 2027 stable release. */
  listBySession: (targetSessionKey: string) => SessionBindingRecord[];
  /** @deprecated Use resolveByConversationAsync; final compatibility day: 2026-12-31. Removal in the first January 2027 stable release. */
  resolveByConversation: (ref: ConversationRef) => SessionBindingRecord | null;
  /** @deprecated Use inspectByConversationAsync; final compatibility day: 2026-12-31. Removal in the first January 2027 stable release. */
  inspectByConversation?: (ref: ConversationRef) => SessionBindingRecord | null;
  inspectByConversationAsync?: (ref: ConversationRef) => Promise<SessionBindingRecord | null>;
  resolveByConversationAsync?: (ref: ConversationRef) => Promise<SessionBindingRecord | null>;
  /** @deprecated Use touchAsync; final compatibility day: 2026-12-31. Removal in the first January 2027 stable release. */
  touch?: (bindingId: string, at?: number) => void;
  touchAsync?: (bindingId: string, at?: number) => Promise<void>;
  unbind?: (input: SessionBindingUnbindInput) => Promise<SessionBindingRecord[]>;
};
type SessionBindingService = {
  bind: (input: SessionBindingBindInput) => Promise<SessionBindingRecord>;
  getCapabilities: (params: SessionBindingScope) => SessionBindingCapabilities;
  /** @deprecated Use listBySessionAsync; final compatibility day: 2026-12-31. Removal in the first January 2027 stable release. */
  listBySession: (targetSessionKey: string) => SessionBindingRecord[];
  /** @deprecated Use resolveByConversationAsync; final compatibility day: 2026-12-31. Removal in the first January 2027 stable release. */
  resolveByConversation: (ref: ConversationRef) => SessionBindingRecord | null;
  /** @deprecated Use touchAsync; final compatibility day: 2026-12-31. Removal in the first January 2027 stable release. */
  touch: (bindingId: string, at?: number, scope?: SessionBindingScope) => void;
  unbind: (input: SessionBindingUnbindInput) => Promise<SessionBindingRecord[]>;
};
type AsyncSessionBindingService = SessionBindingService & {
  inspectByConversationAsync: typeof inspectSessionBindingByConversationAsync;
  resolveByConversationAsync: (ref: ConversationRef) => Promise<SessionBindingRecord | null>;
  touchAsync: (bindingId: string, at?: number, scope?: SessionBindingScope) => Promise<void>;
};
type SessionBindingServiceV2 = AsyncSessionBindingService & {
  listBySessionAsync: typeof listSessionBindingsBySessionAsync;
};
/** @deprecated Use registerSessionBindingAdapterV2; final compatibility day: 2026-12-31. Removal in the first January 2027 stable release. */
declare function registerSessionBindingAdapter(adapter: SessionBindingAdapter): void;
declare function unregisterSessionBindingAdapter(params: {
  channel: string;
  accountId: string;
  adapter?: SessionBindingAdapter;
}): void;
declare function listSessionBindingsBySessionAsync(targetSessionKey: string): Promise<SessionBindingRecord[]>;
/** @deprecated Use inspectSessionBindingByConversationAsync; final compatibility day: 2026-12-31. Removal in the first January 2027 stable release. */
declare function inspectSessionBindingByConversation(ref: ConversationRef): SessionBindingInspection;
declare function prepareSessionBindingInspections(refs: readonly ConversationRef[]): Promise<{
  inspect(): SessionBindingInspection[];
  dispose: () => void;
}>;
declare function inspectSessionBindingByConversationAsync(ref: ConversationRef): Promise<ReturnType<typeof inspectSessionBindingByConversation>>;
declare function getSessionBindingService(): SessionBindingServiceV2;
declare const testing: {
  resetSessionBindingAdaptersForTests(): void;
  getRegisteredAdapterKeys(): string[];
};
export { registerSessionBindingAdapter as a, BindingTargetKind as c, SessionBindingBindInput as d, SessionBindingInspection as f, prepareSessionBindingInspections as i, ConversationRef as l, inspectSessionBindingByConversation as n, testing as o, SessionBindingRecord as p, inspectSessionBindingByConversationAsync as r, unregisterSessionBindingAdapter as s, getSessionBindingService as t, SessionBindingAdapter as u };