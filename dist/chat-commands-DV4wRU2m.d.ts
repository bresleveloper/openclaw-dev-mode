import { kM as PluginMetadataSnapshot, l_ as ExecPolicyOverrides, n as SessionEntry, u_ as ExecSessionDefaults } from "./config-contracts-BcohV1Cu.js";
import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
import { n as SkillCommandSpec } from "./types-CKUTSQUw.js";
type WorkspaceSkillCommandParams = {
  workspaceDir: string;
  cfg: OpenClawConfig;
  agentId?: string;
  skillFilter?: string[];
  sessionEntry?: ExecSessionDefaults & Pick<SessionEntry, "skillLibrarySelections" | "skillsSnapshot" | "spawnedCwd" | "worktree" | "projectId" | "toolOverrides">;
  sessionKey?: string;
  execOverrides?: ExecPolicyOverrides;
  includeAllowlistHidden?: boolean;
  pluginMetadataSnapshot?: PluginMetadataSnapshot;
  executionWorkspaceDir?: string;
  executionWorkspaceFileHost?: "gateway";
};
/** @deprecated Await prepareSkillCommandsForWorkspace; final compatibility day: 2026-12-31. Removal in the first January 2027 stable release. */
declare function listSkillCommandsForWorkspace(params: WorkspaceSkillCommandParams): SkillCommandSpec[];
declare function prepareSkillCommandsForWorkspace(params: WorkspaceSkillCommandParams, assertCurrent?: () => void): Promise<SkillCommandSpec[]>;
type AgentSkillCommandParams = {
  cfg: OpenClawConfig;
  agentIds?: string[];
  collectReservedNames?: Set<string>;
  sessionEntry?: WorkspaceSkillCommandParams["sessionEntry"];
  sessionKey?: string;
  execOverrides?: ExecPolicyOverrides;
  executionWorkspaceDir?: string;
  executionWorkspaceFileHost?: "gateway";
};
/** @deprecated Await prepareSkillCommandsForAgents; final compatibility day: 2026-12-31. Removal in the first January 2027 stable release. */
declare function listSkillCommandsForAgents(params: AgentSkillCommandParams): SkillCommandSpec[];
declare function prepareSkillCommandsForAgents(params: AgentSkillCommandParams & {
  signal?: AbortSignal;
}): Promise<SkillCommandSpec[]>;
export { prepareSkillCommandsForWorkspace as i, listSkillCommandsForWorkspace as n, prepareSkillCommandsForAgents as r, listSkillCommandsForAgents as t };