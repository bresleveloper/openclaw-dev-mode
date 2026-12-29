import { _ as SecretProviderSchema, v as SecretsConfigSchema } from "./zod-schema.core-CMG-17UA.js";
import { z } from "zod";
type SecretRefSource = "env" | "file" | "exec" | "store";
type SecretRef = {
  source: SecretRefSource;
  provider: string;
  id: string;
};
type SecretInput = string | SecretRef;
declare function isSecretRef(value: unknown): value is SecretRef;
type SecretRefDefaultsCarrier = {
  secrets?: {
    defaults?: {
      env?: string;
      file?: string;
      exec?: string;
      store?: string;
    };
    providers?: Record<string, {
      source?: string;
    }>;
  };
};
declare function resolveDefaultSecretProviderAlias(config: SecretRefDefaultsCarrier, source: SecretRefSource, options?: {
  preferFirstProviderForSource?: boolean;
}): string;
declare function isBuiltInDefaultSecretProviderRef(config: SecretRefDefaultsCarrier, ref: SecretRef): boolean;
declare function isValidSecretRef(ref: SecretRef): boolean;
type SecretInputStringResolutionMode = "strict" | "inspect";
type SecretInputStringResolution = {
  status: "available";
  value: string;
  ref: null;
} | {
  status: "configured_unavailable";
  value: undefined;
  ref: SecretRef;
} | {
  status: "missing";
  value: undefined;
  ref: null;
};
type SecretDefaults = SecretsConfig["defaults"];
declare function coerceSecretRef(value: unknown, defaults?: SecretDefaults): SecretRef | null;
declare function hasConfiguredSecretInput(value: unknown, defaults?: SecretDefaults): boolean;
declare function normalizeSecretInputString(value: unknown): string | undefined;
declare function assertSecretInputResolved(params: Omit<Parameters<typeof resolveSecretInputString>[0], "mode">): void;
declare function resolveSecretInputString(params: {
  value: unknown;
  refValue?: unknown;
  defaults?: SecretDefaults;
  path: string;
  mode?: SecretInputStringResolutionMode;
}): SecretInputStringResolution;
declare function normalizeResolvedSecretInputString(params: Parameters<typeof assertSecretInputResolved>[0]): string | undefined;
type SecretProviderConfig = z.input<typeof SecretProviderSchema>;
type ExecSecretProviderConfig = Extract<SecretProviderConfig, {
  source: "exec";
}>;
type ManualExecSecretProviderConfig = Extract<ExecSecretProviderConfig, {
  command: string;
}>;
type PluginIntegrationSecretProviderConfig = Exclude<ExecSecretProviderConfig, ManualExecSecretProviderConfig>;
type SecretsConfig = NonNullable<z.input<typeof SecretsConfigSchema>>;
export { coerceSecretRef as a, normalizeSecretInputString as c, SecretRef as d, SecretRefSource as f, resolveDefaultSecretProviderAlias as g, isValidSecretRef as h, SecretProviderConfig as i, resolveSecretInputString as l, isSecretRef as m, SecretInputStringResolution as n, hasConfiguredSecretInput as o, isBuiltInDefaultSecretProviderRef as p, SecretInputStringResolutionMode as r, normalizeResolvedSecretInputString as s, PluginIntegrationSecretProviderConfig as t, SecretInput as u };