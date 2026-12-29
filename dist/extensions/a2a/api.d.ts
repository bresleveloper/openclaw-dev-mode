import { t as DEFAULT_ACCOUNT_ID } from "../../account-id-Dn0dJeta.js";
import { r as OpenClawConfig } from "../../types.openclaw-aZt8pS9q.js";
import { BA as ChannelPlugin } from "../../config-contracts-BcohV1Cu.js";
import "../../zod-schema.implicit-mentions-BaCldYtW.js";
import { n as setA2aChannelRuntime, t as getA2aChannelRuntime } from "../../runtime-BpWTHwGI.js";
import { z } from "zod";
declare const a2aPeerConfigSchema: z.ZodObject<{
  token: z.ZodString;
  url: z.ZodOptional<z.ZodIntersection<z.ZodString, z.ZodString>>;
  outboundToken: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
declare const a2aChannelConfigSchema: z.ZodObject<{
  enabled: z.ZodOptional<z.ZodBoolean>;
  configWrites: z.ZodOptional<z.ZodBoolean>;
  advertisedUrl: z.ZodOptional<z.ZodIntersection<z.ZodString, z.ZodString>>;
  replyTimeoutMs: z.ZodOptional<z.ZodNumber>;
  rateLimitPerMinute: z.ZodOptional<z.ZodNumber>;
  exposeAgents: z.ZodOptional<z.ZodArray<z.ZodString>>;
  peers: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
    token: z.ZodString;
    url: z.ZodOptional<z.ZodIntersection<z.ZodString, z.ZodString>>;
    outboundToken: z.ZodOptional<z.ZodString>;
  }, z.core.$strict>>>;
}, z.core.$strict>;
type A2aPeerConfig = z.input<typeof a2aPeerConfigSchema>;
type A2aChannelConfig = z.input<typeof a2aChannelConfigSchema>;
type A2aCoreConfig = OpenClawConfig & {
  channels?: OpenClawConfig["channels"] & {
    a2a?: A2aChannelConfig;
  };
};
type ResolvedA2aChannelAccount = {
  accountId: string;
  enabled: boolean;
  configured: boolean;
  config: A2aChannelConfig;
  unresolvedPeers: string[];
  unresolvedOutboundPeers: string[];
};
export declare function listA2aChannelAccountIds(cfg: OpenClawConfig): string[];
export declare function resolveDefaultA2aChannelAccountId(): string;
export declare function resolveA2aChannelAccount(params: {
  cfg: OpenClawConfig;
  accountId?: string | null;
}): ResolvedA2aChannelAccount;
export declare const a2aChannelPlugin: ChannelPlugin<ResolvedA2aChannelAccount>;
export { type A2aChannelConfig, type A2aCoreConfig, type A2aPeerConfig, DEFAULT_ACCOUNT_ID, type ResolvedA2aChannelAccount, getA2aChannelRuntime, setA2aChannelRuntime };