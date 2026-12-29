import { b as DecisionReasoning, r as ProviderDecisionOutcomeV2, u as DecisionBatchV2 } from "../provider-context-D54mEaUR.js";
import { _t as DecisionProviderV2 } from "../config-contracts-BcohV1Cu.js";
export declare function supportsOpenAIDecisionBatch(batch: DecisionBatchV2, reasoning: DecisionReasoning | undefined): batch is DecisionBatchV2 & {
  state: Extract<DecisionBatchV2["state"], {
    type: "text" | "json" | "image";
  }>;
};
type Context = Parameters<DecisionProviderV2["evaluate"]>[1];
export declare function evaluateOpenAICompatibleDecision(batch: DecisionBatchV2, context: Context, route: {
  provider: string;
  baseUrl: string;
  modelId?: string;
}): Promise<ProviderDecisionOutcomeV2>;
export {};