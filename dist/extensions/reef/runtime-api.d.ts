import { cl as PluginRuntime } from "../../config-contracts-BcohV1Cu.js";
import "../../flow-1uStqNhy.js";
declare const { setRuntime: setReefRuntime, tryGetRuntime: getOptionalReefRuntime, getRuntime: getReefRuntime }: {
  setRuntime: (next: PluginRuntime) => void;
  clearRuntime: () => void;
  tryGetRuntime: () => PluginRuntime | null;
  getRuntime: () => PluginRuntime;
};
export { setReefRuntime };