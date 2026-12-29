import { F as ModelRequestHeaders, N as ModelCostConfig, nt as RawModelCostConfig, o as AssistantMessage, xt as Usage } from "./types-DBx6YwEE.mjs";
import "./event-stream-Ee1PFR3V.mjs";
import "./validation-BHHx85E5.mjs";
declare function normalizeModelCostConfig(cost: RawModelCostConfig): ModelCostConfig;
declare function normalizeResolvedPricing(cost: Partial<RawModelCostConfig>): ModelCostConfig;
declare function calculateUsageCost(usage: Partial<Pick<Usage, "input" | "output" | "cacheRead" | "cacheWrite" | "cacheWrite1h" | "cacheTelemetry">>, pricing: RawModelCostConfig): Usage["cost"];
type EmbeddingUsage = {
  promptTokens: number;
  totalTokens: number;
};
declare function extractEmbeddingUsage(payload: unknown): EmbeddingUsage | undefined;
declare function appendTextDeltaToAssistantMessage(message: AssistantMessage, contentIndex: number, delta: string): AssistantMessage;
declare function omitNullRequestHeaders(headers: ModelRequestHeaders | undefined): Record<string, string> | undefined;
export { extractEmbeddingUsage as a, calculateUsageCost as i, appendTextDeltaToAssistantMessage as n, normalizeModelCostConfig as o, EmbeddingUsage as r, normalizeResolvedPricing as s, omitNullRequestHeaders as t };