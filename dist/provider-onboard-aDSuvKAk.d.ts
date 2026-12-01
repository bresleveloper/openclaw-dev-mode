import { r as OpenClawConfig } from "./types.openclaw-A0y1x1SF.js";
import "./model-input-D1q2pxsy.js";
/** Pair of preset appliers exposed by provider setup modules. */
type ProviderOnboardPresetAppliers<TArgs extends unknown[]> = {
  applyProviderConfig: (cfg: OpenClawConfig, ...args: TArgs) => OpenClawConfig;
  applyConfig: (cfg: OpenClawConfig, ...args: TArgs) => OpenClawConfig;
};
export { ProviderOnboardPresetAppliers as t };