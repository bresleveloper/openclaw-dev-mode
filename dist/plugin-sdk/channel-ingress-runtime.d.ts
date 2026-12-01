import { AO as StableChannelIngressIdentityParams, CO as ChannelIngressRouteAccess, Ch as ChannelIngressMonitorFacts, DO as ResolveChannelMessageIngressParams, EO as CreateChannelIngressResolverParams, Eh as CreateChannelIngressMonitorOptions, FO as ChannelIngressPolicyInput, Gj as meetsIdentifierAuthentication, IO as ChannelIngressState, JO as ResolvedChannelImplicitMentions, LO as ChannelIngressStateInput, MO as ChannelIngressDecision, NO as ChannelIngressEventInput, OO as ResolveStableChannelMessageIngressParams, PO as ChannelIngressIdentifierKind, RO as IngressReasonCode, SO as ChannelIngressResolverMessageParams, Sh as ChannelIngressMonitorDrainOptions, TO as ChannelMessageIngressCommandInput, Th as ChannelIngressMonitorPayloadCodec, Wj as IdentifierAuthentication, Y as channelIngressRoutes, YO as resolveChannelImplicitMentions, _O as ChannelIngressIdentityAlias, bO as ChannelIngressIdentitySubjectInput, dO as readChannelIngressStoreAllowFromForDmPolicy, fO as ChannelIngressAccessGroupMembershipResolver, gO as ChannelIngressEventPresetInput, hO as ChannelIngressContextBinding, jO as AccessGroupMembershipFact, kO as ResolvedChannelMessageIngress, mO as ChannelIngressConfigInput, pO as ChannelIngressCommandPresetInput, vO as ChannelIngressIdentityDescriptor, wO as ChannelIngressRouteDescriptor, wT as PluginHookBeforeChannelIngressContext, wh as ChannelIngressMonitorLifecycle, xO as ChannelIngressResolver, yO as ChannelIngressIdentityField } from "../config-contracts-BcsHtjyP.js";
/** Await enabled ingress policies without materializing a plugin runtime at channel startup. */
export declare function prepareChannelIngressEvent(event: unknown, context: PluginHookBeforeChannelIngressContext): Promise<{
  event: unknown;
  assertCurrent: () => void;
} | undefined>;
/** Build an identity descriptor for channels with one stable id and optional aliases. */
export declare function defineStableChannelIngressIdentity(params?: StableChannelIngressIdentityParams): ChannelIngressIdentityDescriptor;
/** Classify configured entries without needing a sender or granting admission. */
export declare function identityEntryAuthenticationClassifier(identity: ChannelIngressIdentityDescriptor | StableChannelIngressIdentityParams): (raw: string) => IdentifierAuthentication | undefined;
/** Retain the creating instance when adapting a released reusable resolver. */
export declare function createChannelIngressResolver(base: CreateChannelIngressResolverParams): ChannelIngressResolver;
/** Preserve the released helper's trusted attribution within its managed callback. */
export declare function resolveChannelMessageIngress(params: ResolveChannelMessageIngressParams): Promise<ResolvedChannelMessageIngress>;
/** Preserve the released stable-identity helper through the same ingress owner. */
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
/** Version-1 raw events, direct admission wakeups, eight deliveries, and standard retention. */
export declare function createStandardRawEventIngressMonitor<TRaw, TMetadata, TInspection extends ChannelIngressMonitorFacts | null>(options: StandardRawEventIngressOptions<TRaw, TMetadata, TInspection>): {
  receive: (raw: TRaw) => Promise<StandardRawEventAdmission<TInspection>>;
  start: () => void;
  stop: () => Promise<void>;
  waitForIdle: () => Promise<void>;
};
/** Fan one logical inbound turn's ownership lifecycle across its durable claims. */
export declare function fanInChannelIngressLifecycles(inputs: readonly (ChannelIngressLifecycle | undefined)[]): {
  lifecycle: ChannelIngressLifecycle | undefined;
  settle: () => Promise<void>;
  abandon: (error?: unknown) => Promise<void>;
  cancel: () => Promise<void>;
};
export { type AccessGroupMembershipFact, type ChannelIngressAccessGroupMembershipResolver, type ChannelIngressCommandPresetInput, type ChannelIngressConfigInput, type ChannelIngressContextBinding, type ChannelIngressDecision, type ChannelIngressEventInput, type ChannelIngressEventPresetInput, type ChannelIngressIdentifierKind, type ChannelIngressIdentityAlias, type ChannelIngressIdentityDescriptor, type ChannelIngressIdentityField, type ChannelIngressIdentitySubjectInput, type ChannelIngressPolicyInput, type ChannelIngressResolver, type ChannelIngressResolverMessageParams, type ChannelIngressRouteAccess, type ChannelIngressRouteDescriptor, type ChannelIngressState, type ChannelIngressStateInput, type ChannelMessageIngressCommandInput, type CreateChannelIngressResolverParams, type IdentifierAuthentication, type IngressReasonCode, type ResolveChannelMessageIngressParams, type ResolveStableChannelMessageIngressParams, type ResolvedChannelImplicitMentions, type ResolvedChannelMessageIngress, type StableChannelIngressIdentityParams, channelIngressRoutes, meetsIdentifierAuthentication, readChannelIngressStoreAllowFromForDmPolicy, resolveChannelImplicitMentions };