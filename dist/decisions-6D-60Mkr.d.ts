import { b as ModelDecisionCapabilities, y as DecisionAnswerCapabilities } from "./types.models-Ddzi36YQ.js";
import { l as DecisionBatchResultV2, o as DecisionBatch, s as DecisionBatchResult, u as DecisionBatchV2, v as DecisionEntry } from "./provider-context-D54mEaUR.js";
import { ft as supportsDecisionStateType } from "./config-contracts-BcohV1Cu.js";
declare function decisionBatchV1ToV2(batch: unknown): DecisionBatchV2 | undefined;
type V1RepresentableBatch = DecisionBatchV2 & {
  readonly state: {
    readonly type: "text";
    readonly text: string;
  } | {
    readonly type: "json";
    readonly value: Exclude<DecisionEntry, string>;
  };
  readonly questions: DecisionBatch["questions"];
};
declare function isDecisionBatchV1Representable(batch: unknown): batch is V1RepresentableBatch;
declare function decisionBatchV2ToV1(batch: DecisionBatchV2): DecisionBatch | undefined;
declare function decisionResultV1ToV2(batch: DecisionBatch, result: DecisionBatchResult): DecisionBatchResultV2 | undefined;
declare function decisionResultV2ToV1(batch: DecisionBatchV2, result: DecisionBatchResultV2): DecisionBatchResult | undefined;
type DecisionBatchValidationOptions = {
  capabilities: Parameters<typeof supportsDecisionStateType>[0];
};
declare function validateDecisionBatchV2(batch: unknown): batch is DecisionBatchV2;
declare function validateDecisionBatchV2(batch: unknown, options: DecisionBatchValidationOptions): batch is DecisionBatchV2;
declare function validateDecisionResultV2(batch: DecisionBatchV2, value: unknown, capabilities?: DecisionAnswerCapabilities | ModelDecisionCapabilities): value is DecisionBatchResultV2;
declare class DecisionContractError extends Error {
  constructor();
}
declare function encodeSystemOneQuestions(batch: DecisionBatchV2): {
  [k: string]: {
    instructions?: DecisionEntry;
    type: string;
  } | {
    instructions: Exclude<DecisionEntry, null>;
    type: string;
  } | {
    instructions?: DecisionEntry;
    criteria: Readonly<Record<string, DecisionEntry>>;
    type: string;
  } | {
    instructions?: DecisionEntry;
    criteria: Readonly<Record<string, DecisionEntry>>;
    type: string;
  } | {
    instructions?: DecisionEntry;
    criteria: readonly DecisionEntry[];
    type: string;
  } | {
    instructions?: DecisionEntry;
    criteria?: {
      readonly true?: DecisionEntry;
      readonly false?: DecisionEntry;
    } | null;
    type: string;
  };
};
declare function decodeSystemOneResponse(batch: DecisionBatchV2, response: unknown, options?: {
  readonly confidence: "optional";
}): unknown;
export { validateDecisionBatchV2 as a, decisionResultV1ToV2 as c, validateDecisionResultV2 as i, decisionResultV2ToV1 as l, encodeSystemOneQuestions as n, decisionBatchV1ToV2 as o, DecisionContractError as r, decisionBatchV2ToV1 as s, decodeSystemOneResponse as t, isDecisionBatchV1Representable as u };