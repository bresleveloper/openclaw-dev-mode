import { A as Model, a as AssistantMessage } from "./types-kXBsLTOL.mjs";
import "./index-CElw8sr0.mjs";
import "./provider-options-B-_Fynnu.mjs";
import { d as OpenAIResponsesCompactionOutput, i as ReplayableResponseCompactionItem, r as OpenAIResponsesReasoningReplayMetadata } from "./openai-responses-contracts-BBWzwyEE.mjs";
import "openai/resources/responses/responses.js";
declare function captureOpenAIResponsesCompaction(output: Pick<AssistantMessage, "providerReplay">, item: ReplayableResponseCompactionItem, boundary: number | "retained-users", model: Model, captureMetadata?: OpenAIResponsesReasoningReplayMetadata, compactedOutput?: OpenAIResponsesCompactionOutput, outputTokens?: number): void;
export { captureOpenAIResponsesCompaction as t };