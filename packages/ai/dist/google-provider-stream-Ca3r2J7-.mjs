import "./src-CAe6nFaC.mjs";
import { a as asRecord } from "./record-coerce-zblOdUzZ.mjs";
import { t as omitNullRequestHeaders } from "./request-headers-C24egiHS.mjs";
import { t as AssistantMessageEventStream } from "./event-stream-CDR7Sa9j.mjs";
import { a as resolveAiTransportHeaderSentinels, r as getAiTransportHost } from "./host-rNTtYA72.mjs";
import { n as buildManagedModelFetch } from "./host-policy-DF61Oy5o.mjs";
import { n as buildBaseOptions } from "./simple-options-BE2zMpmG.mjs";
import { g as mergeTransportHeaders } from "./transport-stream-shared-DQu35HIO.mjs";
import { PROVIDER_MODEL_INPUT, resolveProviderContext } from "./provider-types.mjs";
import { t as createAssistantOutput } from "./assistant-output-Blcg61op.mjs";
import { a as runGoogleGenerateContentLifecycle, i as buildGoogleSimpleThinking, t as buildGoogleGenerateContentParams } from "./google-shared-Cv8v9LkY.mjs";
import { ResourceScope } from "@google/genai";
// packages/ai/src/providers/google-http-options.ts
function buildGoogleHttpOptions(model, optionsHeaders, profile) {
	const httpOptions = {};
	const fetcher = buildManagedModelFetch(model);
	if (fetcher) httpOptions.fetch = fetcher;
	if (profile === "vertex") {
		const baseUrl = model.baseUrl.trim();
		if (baseUrl && !baseUrl.includes("{location}")) {
			httpOptions.baseUrl = baseUrl;
			httpOptions.baseUrlResourceScope = ResourceScope.COLLECTION;
			const url = URL.parse(baseUrl);
			if (url ? url.pathname.split("/").some((part) => /^v\d+(?:beta\d*)?$/.test(part)) : /(?:^|\/)v\d+(?:beta\d*)?(?:\/|$)/.test(baseUrl)) httpOptions.apiVersion = "";
		}
	} else if (model.baseUrl) {
		httpOptions.baseUrl = model.baseUrl;
		httpOptions.apiVersion = "";
	} else httpOptions.apiVersion = "v1beta";
	const headers = profile === "vertex" ? mergeTransportHeaders(model.headers, optionsHeaders) : getAiTransportHost().resolveProviderRequestHeaders({
		provider: model.provider,
		api: model.api,
		baseUrl: model.baseUrl,
		callerHeaders: mergeTransportHeaders(model.headers, optionsHeaders),
		precedence: "caller-wins",
		model
	});
	if (headers) httpOptions.headers = omitNullRequestHeaders(resolveAiTransportHeaderSentinels(headers));
	return Object.keys(httpOptions).length > 0 ? httpOptions : void 0;
}
// packages/ai/src/providers/google-provider-stream.ts
function createGoogleGenerateContentStreams(api, createClient, resolveSimpleApiKey) {
	let toolCallCounter = 0;
	const stream = (model, context, options) => {
		const events = new AssistantMessageEventStream();
		const input = options?.[PROVIDER_MODEL_INPUT] ?? model.input;
		const historicalAudio = input.includes("audio") ? /* @__PURE__ */ new WeakSet() : void 0;
		runGoogleGenerateContentLifecycle({
			stream: events,
			model,
			tools: context.tools,
			output: createAssistantOutput(model, api),
			options,
			historicalAudio,
			createClient: () => createClient(model, options),
			buildParams: async () => {
				const requestModel = input === model.input ? model : {
					...model,
					input
				};
				const requestContext = input.includes("audio") ? await resolveProviderContext(context, options) : context;
				return buildGoogleGenerateContentParams(requestModel, requestContext, options, historicalAudio);
			},
			nextToolCallId: (name) => `${name}_${Date.now()}_${++toolCallCounter}`
		});
		return events;
	};
	return {
		stream,
		streamSimple: (model, context, options) => {
			const { topP, seed } = asRecord(options);
			return stream(model, context, {
				...buildBaseOptions(model, options, resolveSimpleApiKey?.(model, options)),
				...typeof topP === "number" ? { topP } : {},
				...typeof seed === "number" ? { seed } : {},
				thinking: buildGoogleSimpleThinking(model, options)
			});
		}
	};
}
export { buildGoogleHttpOptions as n, createGoogleGenerateContentStreams as t };
