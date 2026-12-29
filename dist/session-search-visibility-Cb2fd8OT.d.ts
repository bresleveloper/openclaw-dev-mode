import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
import { d as MemorySearchResult } from "./host-hook-json-e79vApQG.js";
import "./memory-core-host-runtime-files-CtuKk9qr.js";
import { $d as OpenClawPluginToolContext } from "./config-contracts-BcohV1Cu.js";
type ConversationRecallContext = NonNullable<OpenClawPluginToolContext["conversationRecall"]>;
declare function filterMemorySearchHitsBySessionVisibility(params: {
  cfg: OpenClawConfig;
  agentId?: string;
  requesterSessionKey: string | undefined;
  sandboxed: boolean;
  hits: MemorySearchResult[];
  conversationRecall?: ConversationRecallContext;
  trustedAgentScope?: boolean;
}): Promise<MemorySearchResult[]>;
export { filterMemorySearchHitsBySessionVisibility as t };