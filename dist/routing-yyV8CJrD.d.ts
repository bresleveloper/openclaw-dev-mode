import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
import { t as Result } from "./result-BOlslXyE.js";
import { r as RoutePeer } from "./resolve-route-BM9Bf0Qq.js";
declare function normalizeAgentId(value: string | undefined | null): string;
declare function normalizeAgentIdStrict(value: string | undefined | null): Result<string, "unrepresentable">;
declare function normalizeMessageChannel(raw?: string | null): string | undefined;
declare function resolveGatewayMessageChannel(raw?: string | null): string | undefined;
declare function listBoundAccountIds(cfg: OpenClawConfig, channelId: string): string[];
declare function resolveDefaultAgentBoundAccountId(cfg: OpenClawConfig, channelId: string): string | null;
declare function formatSetExplicitDefaultInstruction(channelKey: string): string;
declare function formatSetExplicitDefaultToConfiguredInstruction(params: {
  channelKey: string;
}): string;
declare function buildOutboundBaseSessionKey(params: {
  cfg: OpenClawConfig;
  agentId: string;
  channel: string;
  accountId?: string | null;
  peer: RoutePeer;
}): string;
declare function normalizeOutboundThreadId(value?: string | number | null): string | undefined;
export { listBoundAccountIds as a, normalizeMessageChannel as c, formatSetExplicitDefaultToConfiguredInstruction as i, normalizeAgentId as l, buildOutboundBaseSessionKey as n, resolveDefaultAgentBoundAccountId as o, formatSetExplicitDefaultInstruction as r, resolveGatewayMessageChannel as s, normalizeOutboundThreadId as t, normalizeAgentIdStrict as u };