import "../node-list-types-wRqjvach.js";
import { Command } from "commander";
export declare function getNodesTheme(): {
  rich: boolean;
  heading: (value: string) => string;
  ok: (value: string) => string;
  warn: (value: string) => string;
  muted: (value: string) => string;
  error: (value: string) => string;
};
export declare function runNodesCommand(label: string, action: () => Promise<void>): Promise<void>;
export declare const nodesCallOpts: (cmd: Command, defaults?: {
  timeoutMs?: number;
}) => Command;
export declare function buildNodeInvokeParams(params: {
  nodeId: string;
  command: string;
  params?: unknown;
  timeoutMs?: number;
  idempotencyKey?: string;
}): Record<string, unknown>;