import { r as OpenClawConfig } from "../types.openclaw-aZt8pS9q.js";
import { n as SkillCommandSpec } from "../types-CKUTSQUw.js";
export declare function buildHelpMessage(cfg?: OpenClawConfig): string;
type CommandsMessageOptions = {
  page?: number;
  surface?: string;
  forcePaginatedList?: boolean;
};
type CommandsMessageResult = {
  text: string;
  totalPages: number;
  currentPage: number;
  hasNext: boolean;
  hasPrev: boolean;
};
export declare function buildCommandsMessage(cfg?: OpenClawConfig, skillCommands?: SkillCommandSpec[], options?: CommandsMessageOptions): string;
export declare function buildCommandsMessagePaginated(cfg?: OpenClawConfig, skillCommands?: SkillCommandSpec[], options?: CommandsMessageOptions): CommandsMessageResult;
export type { CommandsMessageOptions, CommandsMessageResult };