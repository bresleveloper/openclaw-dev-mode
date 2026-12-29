import { r as OpenClawConfig } from "../../types.openclaw-aZt8pS9q.js";
import "../../config-contracts-BcohV1Cu.js";
type ReviewedSkillUse = {
  name: string;
};
type ExperienceReviewAgentEndEvent = {
  messages: unknown[];
  success: boolean;
  error?: string;
  modelIterations?: number;
  skillsUsed?: readonly ReviewedSkillUse[];
};
type ExperienceReviewSource = {
  agentId: string;
  sessionKey: string;
  sessionId: string;
  entryId: string;
};
type ExperienceReviewAgentContext = {
  readOnly?: boolean;
  runId?: string;
  sessionKey?: string;
  workspaceDir?: string;
  modelProviderId?: string;
  modelId?: string;
  toolNames?: readonly string[];
  trigger?: string;
  agentId: string;
};
type ExperienceReviewCandidate = {
  readOnly?: boolean;
  ctx: Pick<ExperienceReviewAgentContext, "runId">;
  config: OpenClawConfig;
  source: ExperienceReviewSource;
  usedSkills?: ExperienceReviewAgentEndEvent["skillsUsed"];
  turnAborted?: boolean;
};
export declare function runSkillExperienceReview(candidate: ExperienceReviewCandidate, options?: {
  abortSignal?: AbortSignal;
}): Promise<void>;
export {};