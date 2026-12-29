declare const ENABLED_REASONING_EFFORTS: readonly ["minimal", "low", "medium", "high", "xhigh", "max"];
type OpenAIReasoningEffort = "none" | (typeof ENABLED_REASONING_EFFORTS)[number];
type OpenAIApiReasoningEffort = OpenAIReasoningEffort | (string & {});
type OpenAIReasoningModel = {
  provider?: unknown;
  id?: unknown;
  name?: unknown;
  api?: unknown;
  baseUrl?: unknown;
  compat?: unknown;
  thinkingLevelMap?: unknown;
};
declare function isOpenAIGpt54MiniModel(model: OpenAIReasoningModel): boolean;
declare function isOpenAIGpt55Model(model: OpenAIReasoningModel): boolean;
declare function isOpenAIGpt56Model(model: OpenAIReasoningModel): boolean;
declare function applyOpenAICompletionsToolReasoning(payload: Record<string, unknown>, model: {
  id: string;
  name?: string;
}): void;
declare function isOpenAIGpt6Model(model: OpenAIReasoningModel): boolean;
declare function normalizeOpenAIReasoningEffort(effort: string): string;
declare function resolveOpenAISupportedReasoningEfforts(model: OpenAIReasoningModel): readonly OpenAIApiReasoningEffort[];
declare function resolveOpenAIModelReasoningEfforts(model: OpenAIReasoningModel): readonly OpenAIApiReasoningEffort[] | undefined;
declare function supportsOpenAITemperature(model: OpenAIReasoningModel): boolean;
declare function supportsOpenAIReasoningEffort(model: OpenAIReasoningModel, effort: string): boolean;
declare function resolveOpenAIReasoningEffortMapping(effort: string, mapping: Record<string, string> | undefined): string | undefined;
declare function resolveOpenAIReasoningEffortForModel(params: {
  model: OpenAIReasoningModel;
  effort: string;
  fallbackMap?: Record<string, string>;
}): OpenAIApiReasoningEffort | undefined;
export { isOpenAIGpt55Model as a, normalizeOpenAIReasoningEffort as c, resolveOpenAIReasoningEffortMapping as d, resolveOpenAISupportedReasoningEfforts as f, isOpenAIGpt54MiniModel as i, resolveOpenAIModelReasoningEfforts as l, supportsOpenAITemperature as m, OpenAIReasoningEffort as n, isOpenAIGpt56Model as o, supportsOpenAIReasoningEffort as p, applyOpenAICompletionsToolReasoning as r, isOpenAIGpt6Model as s, OpenAIApiReasoningEffort as t, resolveOpenAIReasoningEffortForModel as u };