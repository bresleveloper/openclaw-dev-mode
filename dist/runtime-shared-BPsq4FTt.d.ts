import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
import { d as SecretRef } from "./types.secrets-D0q6cnk5.js";
import { n as PluginManifestRegistry } from "./manifest-registry.types-BNm0oa0q.js";
import "./manifest-registry-D7N4-sy3.js";
type SecretRefResolveCache = {
  resolvedByRefKey?: Map<string, Promise<unknown>>;
  filePayloadByProvider?: Map<string, Promise<unknown>>;
};
type SecretOwnerKind = "account" | "capability" | "gateway" | "provider" | "route" | "unknown";
type SecretAssignmentDisposition = "fail-closed" | "isolate";
type RuntimeWebDiagnosticCode = "WEB_SEARCH_PROVIDER_INVALID_AUTODETECT" | "WEB_SEARCH_AUTODETECT_SELECTED" | "WEB_SEARCH_KEY_UNRESOLVED_FALLBACK_USED" | "WEB_SEARCH_KEY_UNRESOLVED_NO_FALLBACK" | "WEB_FETCH_PROVIDER_INVALID_AUTODETECT" | "WEB_FETCH_AUTODETECT_SELECTED" | "WEB_FETCH_PROVIDER_KEY_UNRESOLVED_FALLBACK_USED" | "WEB_FETCH_PROVIDER_KEY_UNRESOLVED_NO_FALLBACK";
type RuntimeWebDiagnostic = {
  code: RuntimeWebDiagnosticCode;
  message: string;
  path?: string;
};
type RuntimeWebSearchMetadata = RuntimeWebFetchMetadata & {
  perplexityTransport?: "search_api" | "chat_completions";
};
type RuntimeWebFetchMetadata = {
  providerConfigured?: string;
  providerSource: "configured" | "auto-detect" | "none";
  selectedProvider?: string;
  selectedProviderKeySource?: "config" | "secretRef" | "env" | "missing";
  diagnostics: RuntimeWebDiagnostic[];
};
type SecretResolverWarningCode = RuntimeWebDiagnosticCode | "SECRETS_REF_OVERRIDES_PLAINTEXT" | "SECRETS_REF_IGNORED_INACTIVE_SURFACE" | "SECRETS_OWNER_UNAVAILABLE";
type SecretResolverWarning = {
  code: SecretResolverWarningCode;
  path: string;
  message: string;
};
type SecretAssignment = {
  ref: SecretRef;
  path: string;
  expected: "string" | "string-or-object";
  ownerKind: SecretOwnerKind;
  ownerId: string;
  requiredForGateway: boolean;
  disposition: SecretAssignmentDisposition;
  ownerContractDigest?: string;
  apply: (value: unknown) => void;
  applyUnavailable?: () => void;
};
type SecretAssignmentOwner = Pick<SecretAssignment, "ownerKind" | "ownerId" | "requiredForGateway" | "disposition"> & {
  contract?: unknown;
};
type ResolverContext = {
  sourceConfig: OpenClawConfig;
  env: NodeJS.ProcessEnv;
  cache: SecretRefResolveCache;
  manifestRegistry?: Pick<PluginManifestRegistry, "plugins">;
  managedSyntheticAuthProviders?: ReadonlySet<string>;
  warnings: SecretResolverWarning[];
  warningKeys: Set<string>;
  assignments: SecretAssignment[];
};
type SecretDefaults = NonNullable<OpenClawConfig["secrets"]>["defaults"];
declare function createResolverContext(params: {
  sourceConfig: OpenClawConfig;
  env: NodeJS.ProcessEnv;
  manifestRegistry?: Pick<PluginManifestRegistry, "plugins">;
}): ResolverContext;
declare function pushAssignment(context: ResolverContext, assignment: SecretAssignment): void;
declare function pushWarning(context: ResolverContext, warning: SecretResolverWarning): void;
declare function pushInactiveSurfaceWarning(params: {
  context: ResolverContext;
  path: string;
  details?: string;
}): void;
declare function collectCanonicalSecretInputAssignment(params: {
  value: unknown;
  path: string;
  expected: SecretAssignment["expected"];
  defaults: SecretDefaults | undefined;
  context: ResolverContext;
  active?: boolean;
  inactiveReason?: string;
  owner?: SecretAssignmentOwner;
  apply: (value: unknown) => void;
  applyUnavailable?: () => void;
}): void;
declare function collectSecretInputAssignment(params: Parameters<typeof collectCanonicalSecretInputAssignment>[0]): void;
declare function applyResolvedAssignments(params: {
  assignments: SecretAssignment[];
  resolved: Map<string, unknown>;
}): void;
declare function hasOwnProperty(record: Record<string, unknown>, key: string): boolean;
declare function isEnabledFlag(value: unknown): boolean;
export { createResolverContext as a, pushAssignment as c, RuntimeWebFetchMetadata as d, RuntimeWebSearchMetadata as f, collectSecretInputAssignment as i, pushInactiveSurfaceWarning as l, SecretDefaults as n, hasOwnProperty as o, SecretRefResolveCache as p, applyResolvedAssignments as r, isEnabledFlag as s, ResolverContext as t, pushWarning as u };