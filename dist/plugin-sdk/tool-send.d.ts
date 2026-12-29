import { E as ChannelToolSend } from "../config-contracts-BcohV1Cu.js";
export declare function extractToolSend(args: Record<string, unknown>, expectedAction?: string): {
  to: string;
  accountId?: string;
  threadId?: string;
  threadSuppressed?: boolean;
} | null;
export type { ChannelToolSend };