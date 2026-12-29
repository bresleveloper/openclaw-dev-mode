import { cl as PluginRuntime, dT as SessionDiscussionProvider } from "../config-contracts-BcohV1Cu.js";
import { _ as SessionDiscussionInfo, v as SessionDiscussionState } from "../index-gmRP04kK.js";
type ControlUiSessionNamespace = "chat" | "dashboard";
export declare function buildControlUiSessionPath(params: {
  namespace: ControlUiSessionNamespace;
  sessionKey: string;
  fallbackAgentId?: string;
  basePath?: string;
  displayName?: string;
  exactKey?: boolean;
  mainKey?: string;
  shortIdLength?: number;
}): string | null;
type ControlUiSessionPathTarget = {
  namespace: "chat" | "dashboard";
  kind: "main";
  agentId: string;
} | {
  namespace: "chat" | "dashboard";
  kind: "short";
  agentId: string;
  shortId: string;
  literalSessionKey: string;
  slugHint?: string;
} | {
  namespace: "chat" | "dashboard";
  kind: "literal";
  agentId: string;
  sessionKey: string;
  slugCandidate?: string;
};
export declare function parseControlUiSessionPath(pathname: string, basePath?: string, mainKey?: string): ControlUiSessionPathTarget | null;
export declare function registerSessionDiscussionProvider(provider: SessionDiscussionProvider): void;
export declare function prepareStoredSessionControlUiPathResolver(): Promise<(params: {
  config: ReturnType<PluginRuntime["config"]["current"]>;
  agentId: string;
  sessionKey: string;
}) => string | undefined>;
export type { SessionDiscussionInfo, SessionDiscussionProvider, SessionDiscussionState };