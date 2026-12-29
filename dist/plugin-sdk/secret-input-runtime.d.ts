import { r as OpenClawConfig } from "../types.openclaw-aZt8pS9q.js";
import "../manifest-registry-D7N4-sy3.js";
import { n as PluginManifestRegistry } from "../manifest-registry.types-BNm0oa0q.js";
import { a as coerceSecretRef, c as normalizeSecretInputString, l as resolveSecretInputString, m as isSecretRef, n as SecretInputStringResolution, o as hasConfiguredSecretInput, r as SecretInputStringResolutionMode, s as normalizeResolvedSecretInputString, u as SecretInput } from "../types.secrets-D0q6cnk5.js";
type SecretInputUnresolvedReasonStyle = "generic" | "detailed";
type ConfiguredSecretInputSource = "config" | "secretRef" | "fallback";
type ConfiguredSecretInputParams = {
  config: OpenClawConfig;
  env: NodeJS.ProcessEnv;
  value: unknown;
  path: string;
  manifestRegistry?: Pick<PluginManifestRegistry, "plugins">;
  unresolvedReasonStyle?: SecretInputUnresolvedReasonStyle;
};
declare function resolveCanonicalConfiguredSecretInputString(params: ConfiguredSecretInputParams): Promise<{
  value?: string;
  unresolvedRefReason?: string;
  unresolvedRefCode?: "SECRET_REF_REDACTED_VALUE";
}>;
declare function resolveCanonicalConfiguredSecretInputWithFallback(params: ConfiguredSecretInputParams & {
  readFallback?: () => string | undefined;
}): Promise<{
  value?: string;
  source?: ConfiguredSecretInputSource;
  unresolvedRefReason?: string;
  unresolvedRefCode?: "SECRET_REF_REDACTED_VALUE";
  secretRefConfigured: boolean;
}>;
declare function resolveCanonicalRequiredConfiguredSecretRefInputString(params: ConfiguredSecretInputParams): Promise<string | undefined>;
export declare function getPreparedPluginSecretInput(pluginId: string, path: string): {
  value?: string;
  revision: number;
};
export declare function resolveConfiguredSecretInputString(params: Parameters<typeof resolveCanonicalConfiguredSecretInputString>[0]): ReturnType<typeof resolveCanonicalConfiguredSecretInputString>;
export declare function resolveConfiguredSecretInputWithFallback(params: Parameters<typeof resolveCanonicalConfiguredSecretInputWithFallback>[0]): ReturnType<typeof resolveCanonicalConfiguredSecretInputWithFallback>;
export declare function resolveRequiredConfiguredSecretRefInputString(params: Parameters<typeof resolveCanonicalRequiredConfiguredSecretRefInputString>[0]): ReturnType<typeof resolveCanonicalRequiredConfiguredSecretRefInputString>;
export declare function assertPluginCapabilitySecretAvailable(ownerId: string): void;
export { type SecretInput, type SecretInputStringResolution, type SecretInputStringResolutionMode, coerceSecretRef, hasConfiguredSecretInput, isSecretRef, normalizeResolvedSecretInputString, normalizeSecretInputString, resolveSecretInputString };