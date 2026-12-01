import { ek as loadConfig } from "./config-contracts-BcsHtjyP.js";
import { r as OpenClawConfig } from "./types.openclaw-A0y1x1SF.js";
/** @deprecated Use readRuntimeConfig after awaiting captureRuntimeConfigAsyncReader()(). Final compatibility day: 2026-12-31. Removal in the first January 2027 stable release. */
declare function getRuntimeConfig(options?: Parameters<typeof loadConfig>[0]): OpenClawConfig;
export { getRuntimeConfig as t };