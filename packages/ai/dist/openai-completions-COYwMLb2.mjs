import { n as __exportAll } from "./rolldown-runtime-DYf_mQCB.mjs";
import { z as clampThinkingLevel } from "./host-rNTtYA72.mjs";
import { n as streamOpenAICompletionsRequest, x as convertMessages } from "./openai-completions-transport-DfN6H4QW.mjs";
import { t as requireApiKey } from "./required-api-key-Bm5ngfIv.mjs";
import { n as buildBaseOptions } from "./simple-options-BE2zMpmG.mjs";
// packages/ai/src/providers/openai-completions.ts
var openai_completions_exports = /* @__PURE__ */ __exportAll({
	convertMessages: () => convertMessages,
	streamOpenAICompletions: () => streamOpenAICompletions,
	streamSimpleOpenAICompletions: () => streamSimpleOpenAICompletions
});
const streamOpenAICompletions = (model, context, options) => streamOpenAICompletionsRequest(model, context, options, "direct");
const streamSimpleOpenAICompletions = (model, context, options) => {
	const apiKey = requireApiKey(model.provider, options?.apiKey);
	const base = buildBaseOptions(model, options, apiKey);
	const clampedReasoning = options?.reasoning ? clampThinkingLevel(model, options.reasoning) : void 0;
	const completionsOptions = options;
	const providerOptions = {
		...base,
		reasoningEffort: clampedReasoning,
		toolChoice: completionsOptions?.toolChoice,
		streaming: completionsOptions?.streaming,
		openclawThinkingExplicit: completionsOptions?.openclawThinkingExplicit ?? options?.reasoning !== void 0
	};
	return streamOpenAICompletionsRequest(model, context, providerOptions, "simple");
};
export { streamOpenAICompletions as n, streamSimpleOpenAICompletions as r, openai_completions_exports as t };
