import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
import "./types-DL8oiY2y.js";
declare function getDefaultMediaLocalRoots(): readonly string[];
declare function getAgentScopedMediaLocalRoots(cfg: OpenClawConfig, agentId?: string, sessionWorkspaceDir?: string): readonly string[];
declare function getAgentScopedMediaLocalRootsForSources(params: {
  cfg: OpenClawConfig;
  agentId?: string;
  mediaSources?: readonly string[];
  sessionWorkspaceDir?: string;
  workspaceOnly?: boolean;
}): readonly string[];
export { getAgentScopedMediaLocalRootsForSources as n, getDefaultMediaLocalRoots as r, getAgentScopedMediaLocalRoots as t };