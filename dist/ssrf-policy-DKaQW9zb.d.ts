import { A as LookupFn, N as SsrFPolicy } from "./web-media-Cje1wGde.js";
import { jj as ChannelDoctorLegacyConfigRule, kj as ChannelDoctorConfigMutation } from "./config-contracts-BcohV1Cu.js";
import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
declare function hasLegacyFlatAllowPrivateNetworkAlias(value: unknown): boolean;
declare function migrateLegacyFlatAllowPrivateNetworkAlias(params: {
  entry: Record<string, unknown>;
  pathPrefix: string;
  changes: string[];
}): {
  entry: Record<string, unknown>;
  changed: boolean;
};
declare function createLegacyPrivateNetworkDoctorContract(params: {
  channelKey: string;
}): {
  legacyConfigRules: ChannelDoctorLegacyConfigRule[];
  normalizeCompatibilityConfig: (params: {
    cfg: OpenClawConfig;
  }) => ChannelDoctorConfigMutation;
};
type PrivateNetworkOptInInput = boolean | null | undefined | Pick<SsrFPolicy, "allowPrivateNetwork" | "dangerouslyAllowPrivateNetwork"> | {
  dangerouslyAllowPrivateNetwork?: boolean | null;
  /** @deprecated Compatibility alias; prefer dangerouslyAllowPrivateNetwork. */
  allowPrivateNetwork?: boolean | null;
  network?: Pick<SsrFPolicy, "allowPrivateNetwork" | "dangerouslyAllowPrivateNetwork"> | null | undefined;
};
declare function isPrivateNetworkOptInEnabled(input: PrivateNetworkOptInInput): boolean;
declare function ssrfPolicyFromPrivateNetworkOptIn(input: PrivateNetworkOptInInput): SsrFPolicy | undefined;
declare function ssrfPolicyFromDangerouslyAllowPrivateNetwork(dangerouslyAllowPrivateNetwork: boolean | null | undefined): SsrFPolicy | undefined;
/** @deprecated Use `ssrfPolicyFromDangerouslyAllowPrivateNetwork`. */
declare function ssrfPolicyFromAllowPrivateNetwork(allowPrivateNetwork: boolean | null | undefined): SsrFPolicy | undefined;
declare function assertHttpUrlTargetsPrivateNetwork(url: string, params?: {
  dangerouslyAllowPrivateNetwork?: boolean | null;
  allowPrivateNetwork?: boolean | null;
  lookupFn?: LookupFn;
  signal?: AbortSignal;
  errorMessage?: string;
}): Promise<void>;
declare function normalizeHostnameSuffixAllowlist(input?: readonly string[], defaults?: readonly string[]): string[];
declare function isHttpsUrlAllowedByHostnameSuffixAllowlist(url: string, allowlist: readonly string[]): boolean;
declare function buildHostnameAllowlistPolicyFromSuffixAllowlist(allowHosts?: readonly string[]): SsrFPolicy | undefined;
export { isPrivateNetworkOptInEnabled as a, ssrfPolicyFromDangerouslyAllowPrivateNetwork as c, hasLegacyFlatAllowPrivateNetworkAlias as d, migrateLegacyFlatAllowPrivateNetworkAlias as f, isHttpsUrlAllowedByHostnameSuffixAllowlist as i, ssrfPolicyFromPrivateNetworkOptIn as l, assertHttpUrlTargetsPrivateNetwork as n, normalizeHostnameSuffixAllowlist as o, buildHostnameAllowlistPolicyFromSuffixAllowlist as r, ssrfPolicyFromAllowPrivateNetwork as s, PrivateNetworkOptInInput as t, createLegacyPrivateNetworkDoctorContract as u };