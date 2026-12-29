import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
import "./types.models-Ddzi36YQ.js";
import "./model-input-oAYZBLmp.js";
type ProviderOnboardPresetAppliers<TArgs extends unknown[]> = {
  applyProviderConfig: (cfg: OpenClawConfig, ...args: TArgs) => OpenClawConfig;
  applyConfig: (cfg: OpenClawConfig, ...args: TArgs) => OpenClawConfig;
};
export { ProviderOnboardPresetAppliers as t };