import { r as OpenClawConfig } from "../types.openclaw-aZt8pS9q.js";
import "../types-DL8oiY2y.js";
import { n as resolveEffectiveEnableState, r as resolvePluginConfigObject, t as createNormalizedPluginsConfig } from "../config-state-CpOP8yt-.js";
type DeepMergeOptions = {
  arrays?: "replace" | "concat";
  undefinedValues?: "skip" | "replace";
};
export declare function mergeDeep(base: unknown, override: unknown, options?: DeepMergeOptions): unknown;
export declare function createPluginConfigParser<T>(pluginId: string, parse: (value: unknown) => T): (value: unknown) => T;
export declare function requireRuntimeConfig(config: OpenClawConfig, context: string): OpenClawConfig;
export declare function resolveLivePluginConfigObject(runtimeConfigLoader: (() => OpenClawConfig | undefined) | undefined, pluginId: string, startupPluginConfig?: Record<string, unknown>): Record<string, unknown> | undefined;
export { createNormalizedPluginsConfig as normalizePluginsConfig, resolveEffectiveEnableState, resolvePluginConfigObject };