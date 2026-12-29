import { Ak as StableChannelIngressIdentityParams, Bv as CreateChannelIngressMonitorOptions, Ck as ChannelIngressRouteAccess, Dk as ResolveChannelMessageIngressParams, Ek as CreateChannelIngressResolverParams, Fk as ChannelIngressPolicyInput, Fu as channelIngressRoutes, Ik as ChannelIngressState, Iv as ChannelIngressMonitorDrainOptions, Jk as ResolvedChannelImplicitMentions, Lk as ChannelIngressStateInput, Lv as ChannelIngressMonitorFacts, Mk as ChannelIngressDecision, Nk as ChannelIngressEventInput, Ok as ResolveStableChannelMessageIngressParams, Pk as ChannelIngressIdentifierKind, Rk as IngressReasonCode, Rv as ChannelIngressMonitorLifecycle, Sk as ChannelIngressResolverMessageParams, Tk as ChannelMessageIngressCommandInput, Yk as resolveChannelImplicitMentions, _k as ChannelIngressIdentityAlias, bk as ChannelIngressIdentitySubjectInput, cE as PluginHookBeforeChannelIngressContext, dk as readChannelIngressStoreAllowFromForDmPolicy, fk as ChannelIngressAccessGroupMembershipResolver, gk as ChannelIngressEventPresetInput, hk as ChannelIngressContextBinding, jk as AccessGroupMembershipFact, kk as ResolvedChannelMessageIngress, mA as meetsIdentifierAuthentication, mk as ChannelIngressConfigInput, pA as IdentifierAuthentication, pk as ChannelIngressCommandPresetInput, vk as ChannelIngressIdentityDescriptor, wk as ChannelIngressRouteDescriptor, xk as ChannelIngressResolver, yk as ChannelIngressIdentityField, zv as ChannelIngressMonitorPayloadCodec } from "../config-contracts-BcohV1Cu.js";
export declare function prepareChannelIngressEvent(event: unknown, context: PluginHookBeforeChannelIngressContext): Promise<{
  event: unknown;
  assertCurrent: () => void;
} | undefined>;
export declare function defineStableChannelIngressIdentity(params?: StableChannelIngressIdentityParams): ChannelIngressIdentityDescriptor;
export declare function identityEntryAuthenticationClassifier(identity: ChannelIngressIdentityDescriptor | StableChannelIngressIdentityParams): (raw: string) => IdentifierAuthentication | undefined;
export declare function createChannelIngressResolver(base: CreateChannelIngressResolverParams): ChannelIngressResolver;
export declare function resolveChannelMessageIngress(params: ResolveChannelMessageIngressParams): Promise<ResolvedChannelMessageIngress>;
export declare function resolveStableChannelMessageIngress(params: ResolveStableChannelMessageIngressParams): Promise<ResolvedChannelMessageIngress>;
type ChannelIngressLifecycle = Omit<ChannelIngressMonitorLifecycle, "admission">;
type StandardRawEventPayload = {
  version: 1;
  rawEvent: string;
};
type StandardRawEventAdmission<TInspection> = {
  kind: "invalid";
  message: string;
} | {
  kind: "durable" | (null extends TInspection ? "ignored" : never);
};
type StandardRawEventIngressOptions<TRaw, TMetadata, TInspection> = Omit<CreateChannelIngressMonitorOptions<TRaw, string, StandardRawEventPayload, TMetadata>, "admissionMode" | "drain" | "inspect" | "inspectAsync" | "payload" | "pollIntervalMs" | "retention"> & {
  inspect: (raw: TRaw) => TInspection;
  payload: Omit<ChannelIngressMonitorPayloadCodec<TRaw, string, StandardRawEventPayload, TMetadata>, "storage" | "version">;
  pollIntervalMs?: number;
  drain?: Omit<ChannelIngressMonitorDrainOptions<StandardRawEventPayload, TMetadata>, "startLimit">;
  classifyAdmissionError: (error: unknown) => string | undefined;
};
export declare function createStandardRawEventIngressMonitor<TRaw, TMetadata, TInspection extends ChannelIngressMonitorFacts | null>(options: StandardRawEventIngressOptions<TRaw, TMetadata, TInspection>): {
  receive: (raw: TRaw) => Promise<StandardRawEventAdmission<TInspection>>;
  start: () => void;
  stop: () => Promise<void>;
  waitForIdle: () => Promise<void>;
};
export declare function fanInChannelIngressLifecycles(inputs: readonly (ChannelIngressLifecycle | undefined)[]): {
  lifecycle: ChannelIngressLifecycle | undefined;
  settle: () => Promise<void>;
  abandon: (error?: unknown) => Promise<void>;
  cancel: () => Promise<void>;
};
export { type AccessGroupMembershipFact, type ChannelIngressAccessGroupMembershipResolver, type ChannelIngressCommandPresetInput, type ChannelIngressConfigInput, type ChannelIngressContextBinding, type ChannelIngressDecision, type ChannelIngressEventInput, type ChannelIngressEventPresetInput, type ChannelIngressIdentifierKind, type ChannelIngressIdentityAlias, type ChannelIngressIdentityDescriptor, type ChannelIngressIdentityField, type ChannelIngressIdentitySubjectInput, type ChannelIngressPolicyInput, type ChannelIngressResolver, type ChannelIngressResolverMessageParams, type ChannelIngressRouteAccess, type ChannelIngressRouteDescriptor, type ChannelIngressState, type ChannelIngressStateInput, type ChannelMessageIngressCommandInput, type CreateChannelIngressResolverParams, type IdentifierAuthentication, type IngressReasonCode, type ResolveChannelMessageIngressParams, type ResolveStableChannelMessageIngressParams, type ResolvedChannelImplicitMentions, type ResolvedChannelMessageIngress, type StableChannelIngressIdentityParams, channelIngressRoutes, meetsIdentifierAuthentication, readChannelIngressStoreAllowFromForDmPolicy, resolveChannelImplicitMentions };