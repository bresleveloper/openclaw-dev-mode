import { n as detectBinary, r as formatCliCommand, t as formatDocsLink } from "../links-B-oECQ28.js";
import { s as extractArchive } from "../archive-BPB49886.js";
import { t as CONFIG_DIR } from "../utils-BlKhr86P.js";
type BrewResolutionOptions = {
  homeDir?: string;
  /**
   * @deprecated No-op compatibility field for plugin SDK callers. Homebrew
   * env vars are ignored for resolution because workspace env can be untrusted.
   */
  env?: NodeJS.ProcessEnv;
};
export declare function resolveBrewExecutable(opts?: BrewResolutionOptions): string | undefined;
export { CONFIG_DIR, detectBinary, extractArchive, formatCliCommand, formatDocsLink };