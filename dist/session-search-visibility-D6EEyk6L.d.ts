import { Ri as OpenClawPluginToolContext } from "./config-contracts-BcsHtjyP.js";
import { r as OpenClawConfig } from "./types.openclaw-A0y1x1SF.js";
import { u as MemorySearchResult } from "./types-D2yUynI0.js";
import "./memory-core-host-runtime-core-Ce8OZfkv.js";
type ConversationRecallContext = NonNullable<OpenClawPluginToolContext["conversationRecall"]>;
declare function filterMemorySearchHitsBySessionVisibility(params: {
  cfg: OpenClawConfig;
  agentId?: string;
  requesterSessionKey: string | undefined;
  sandboxed: boolean;
  hits: MemorySearchResult[];
  conversationRecall?: ConversationRecallContext;
  /** Trusted control-plane calls may authorize only hits already scoped to this agent. */
  trustedAgentScope?: boolean;
}): Promise<MemorySearchResult[]>;
export { filterMemorySearchHitsBySessionVisibility as t };