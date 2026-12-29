import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
import { rg as OpenClawPluginCommandDefinition } from "./config-contracts-BcohV1Cu.js";
type PluginCommandSpecOptions = {
  env?: NodeJS.ProcessEnv;
  stateDir?: string;
  workspaceDir?: string;
  config?: OpenClawConfig;
};
type PluginCommandSpec = ReturnType<typeof serializePluginCommandSpec>;
declare function getPluginCommandSpecs(provider?: string, options?: PluginCommandSpecOptions): PluginCommandSpec[];
declare function listProviderPluginCommandSpecs(provider?: string): PluginCommandSpec[];
declare function serializePluginCommandSpec(cmd: OpenClawPluginCommandDefinition, provider?: string): {
  name: string;
  description: string;
  acceptsArgs: boolean;
  descriptionLocalizations?: {
    [x: string]: string;
  } | undefined;
};
export { listProviderPluginCommandSpecs as n, getPluginCommandSpecs as t };