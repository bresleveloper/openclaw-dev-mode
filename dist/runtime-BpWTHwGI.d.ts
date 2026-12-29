import { cl as PluginRuntime } from "./config-contracts-BcohV1Cu.js";
declare const { setRuntime: setA2aChannelRuntime, getRuntime: getA2aChannelRuntime }: {
  setRuntime: (next: PluginRuntime) => void;
  clearRuntime: () => void;
  tryGetRuntime: () => PluginRuntime | null;
  getRuntime: () => PluginRuntime;
};
export { setA2aChannelRuntime as n, getA2aChannelRuntime as t };