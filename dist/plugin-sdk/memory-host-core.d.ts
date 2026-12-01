import { Cf as registerMemoryCorpusSupplement, EE as resolveSessionTranscriptsDirForAgent, Ko as resolveSessionAgentIdCompatibility, Sf as registerMemoryCapability, bE as resolveDefaultAgentId, bf as getMemoryCapabilityRegistration, vf as buildMemoryPromptSection, xf as listActiveMemoryPublicArtifacts, yf as clearMemoryPluginState } from "../config-contracts-BcsHtjyP.js";
import { r as OpenClawConfig } from "../types.openclaw-A0y1x1SF.js";
import { _ as MemoryPromptSectionBuilder, d as MemoryPluginCapability, p as MemoryPluginPublicArtifact } from "../registry-contribution-types-BwkrfA7P.js";
/** Lists public memory artifacts across all configured memory workspaces. */
export declare function listMemoryHostPublicArtifacts(params: {
  cfg: OpenClawConfig;
}): Promise<MemoryPluginPublicArtifact[]>;
export { type MemoryPluginCapability, type MemoryPluginPublicArtifact, type MemoryPromptSectionBuilder, buildMemoryPromptSection as buildActiveMemoryPromptSection, clearMemoryPluginState, getMemoryCapabilityRegistration, listActiveMemoryPublicArtifacts, registerMemoryCapability, registerMemoryCorpusSupplement, resolveDefaultAgentId, resolveSessionAgentIdCompatibility as resolveSessionAgentId, resolveSessionTranscriptsDirForAgent };