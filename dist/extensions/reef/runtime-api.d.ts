import { J as PluginRuntime } from "../../config-contracts-BcsHtjyP.js";
import "../../flow-DTAo7hXn.js";
declare const { setRuntime: setReefRuntime, tryGetRuntime: getOptionalReefRuntime, getRuntime: getReefRuntime }: {
  setRuntime: (next: PluginRuntime) => void;
  clearRuntime: () => void;
  tryGetRuntime: () => PluginRuntime | null;
  getRuntime: () => PluginRuntime;
};
export { setReefRuntime };