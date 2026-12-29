import { n as __exportAll } from "./rolldown-runtime-DYf_mQCB.mjs";
import { n as getEnvApiKey } from "./env-api-keys-TTirlqMD.mjs";
import { a as supportsResponsesAudioInput, t as createAssistantOutput } from "./assistant-output-Blcg61op.mjs";
import { PROVIDER_MODEL_INPUT, resolveProviderContext } from "./provider-types.mjs";
import { s as resolveOpenAICompletionsCompat } from "./openai-completions-compat-DdWLXsM4.mjs";
import { W as convertProviderResponsesMessages, a as applyResponsesServiceTierPricing, g as resolveOpenAISimpleReasoningEffort, i as applyCommonResponsesParams, o as runResponsesStreamLifecycle, r as formatResponsesJsonSseData } from "./openai-responses-request-fetch-KPKQ4-YE.mjs";
import { i as resolveOpenAIResponsesCacheRetention, n as resolveProviderSimpleCompletionHeaders } from "./provider-transport-turn-state-DLzFkdKd.mjs";
import { t as AssistantMessageEventStream } from "./event-stream-CDR7Sa9j.mjs";
import { t as requireApiKey } from "./required-api-key-Bm5ngfIv.mjs";
import { t as buildCopilotDynamicHeaders } from "./github-copilot-headers-hh__Yd9K.mjs";
import { i as resolveOpenAIPromptCacheParams, n as clampOpenAIPromptCacheKey } from "./openai-prompt-cache-D9iB1_Am.mjs";
import { n as buildBaseOptions } from "./simple-options-BE2zMpmG.mjs";
// packages/ai/src/providers/openai-responses.ts
var openai_responses_exports = /* @__PURE__ */ __exportAll({
	streamOpenAIResponses: () => streamOpenAIResponses,
	streamSimpleOpenAIResponses: () => streamSimpleOpenAIResponses
});
const OPENAI_TOOL_CALL_PROVIDERS = /* @__PURE__ */ new Set(["openai", "opencode"]);
const streamOpenAIResponses = (model, context, options) => {
	const stream = new AssistantMessageEventStream();
	const output = createAssistantOutput(model);
	let requestContext;
	runResponsesStreamLifecycle({
		stream,
		model,
		output,
		context,
		options,
		createClient: async () => {
			const apiKey = options?.apiKey || getEnvApiKey(model.provider) || "";
			const cacheSessionId = resolveOpenAIResponsesCacheRetention(model, options) === "none" ? void 0 : options?.sessionId;
			if (!apiKey) throw new Error(`No API key for provider: ${model.provider}`);
			const headers = { ...model.headers };
			if (model.provider === "github-copilot") Object.assign(headers, buildCopilotDynamicHeaders(context.messages));
			if (cacheSessionId) {
				if (model.compat?.sendSessionIdHeader ?? true) headers.session_id = cacheSessionId;
				headers["x-client-request-id"] = cacheSessionId;
			}
			const { createOpenAIProviderClient } = await import("./openai-provider-client-C25V8kH7.mjs");
			return createOpenAIProviderClient(model, apiKey, headers, resolveProviderSimpleCompletionHeaders(model, options), options?.onResponse, { formatJsonSseData: formatResponsesJsonSseData });
		},
		buildParams: async (_requestModel, replayMode) => {
			requestContext ??= supportsResponsesAudioInput(model.api, options?.[PROVIDER_MODEL_INPUT]) ? await resolveProviderContext(context, options) : context;
			const messages = convertProviderResponsesMessages(model, requestContext, OPENAI_TOOL_CALL_PROVIDERS, {
				providerInput: options?.[PROVIDER_MODEL_INPUT],
				replayResponsesItemIds: options?.replayResponsesItemIds ?? false,
				sessionId: options?.sessionId,
				mutableInput: Boolean(options?.onPayload),
				replayMode
			});
			const compat = resolveOpenAICompletionsCompat(model);
			const cacheRetention = resolveOpenAIResponsesCacheRetention(model, options, compat);
			const params = {
				model: model.id,
				input: messages,
				stream: true,
				prompt_cache_key: cacheRetention === "none" || !compat.supportsPromptCacheKey ? void 0 : clampOpenAIPromptCacheKey(options?.promptCacheKey ?? options?.sessionId),
				...resolveOpenAIPromptCacheParams(model, cacheRetention, compat, options?.promptCacheTtl, options?.cachePrewarm),
				store: false
			};
			if (options?.serviceTier !== void 0) params.service_tier = options.serviceTier;
			applyCommonResponsesParams(params, model, context, options, { setDefaultReasoningOff: model.provider !== "github-copilot" });
			return params;
		},
		processStreamOptions: (baseUrl) => ({
			serviceTier: options?.serviceTier,
			applyServiceTierPricing: (usage, serviceTier) => applyResponsesServiceTierPricing(usage, serviceTier, model, baseUrl)
		})
	});
	return stream;
};
const streamSimpleOpenAIResponses = (model, context, options) => {
	const apiKey = requireApiKey(model.provider, options?.apiKey);
	const base = buildBaseOptions(model, options, apiKey);
	const replayOptions = options;
	return streamOpenAIResponses(model, context, {
		...base,
		authProfileId: replayOptions?.authProfileId,
		openclawCodeModeToolSurface: replayOptions?.openclawCodeModeToolSurface,
		openclawCodeModeAllowedHostedToolTypes: replayOptions?.openclawCodeModeAllowedHostedToolTypes,
		reasoningEffort: resolveOpenAISimpleReasoningEffort(model, options?.reasoning),
		replayResponsesItemIds: replayOptions?.replayResponsesItemIds
	});
};
export { streamOpenAIResponses as n, streamSimpleOpenAIResponses as r, openai_responses_exports as t };
