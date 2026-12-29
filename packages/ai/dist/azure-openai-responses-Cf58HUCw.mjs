import OpenAI, { t as AzureOpenAI } from "./openai-DpJm7Lyx.mjs";
import { n as getEnvApiKey } from "./env-api-keys-TTirlqMD.mjs";
import { PROVIDER_CONTEXT_HANDOFF, PROVIDER_MODEL_INPUT, resolveProviderContext } from "./provider-types.mjs";
import { t as buildGuardedModelFetch } from "./host-policy-DF61Oy5o.mjs";
import { Ln as resolvePromptCacheKey, Rn as withOpenAIErrorResponseHook, W as convertProviderResponsesMessages, g as resolveOpenAISimpleReasoningEffort, i as applyCommonResponsesParams, o as runResponsesStreamLifecycle, r as formatResponsesJsonSseData } from "./openai-responses-request-fetch-KPKQ4-YE.mjs";
import { t as createAssistantOutput } from "./assistant-output-Blcg61op.mjs";
import { t as AssistantMessageEventStream } from "./event-stream-CDR7Sa9j.mjs";
import { t as requireApiKey } from "./required-api-key-Bm5ngfIv.mjs";
import { n as resolveAzureDeploymentNameFromMap } from "./azure-deployment-map-CI95xQGi.mjs";
import { n as isTraditionalAzureOpenAIHost, t as isOpenAICompatibleAzureResponsesBaseUrl } from "./azure-openai-responses-client-compat-DLsS6V6z.mjs";
import { n as buildBaseOptions } from "./simple-options-BE2zMpmG.mjs";
// packages/ai/src/providers/azure-openai-responses.ts
const DEFAULT_AZURE_API_VERSION = "v1";
const AZURE_TOOL_CALL_PROVIDERS = /* @__PURE__ */ new Set([
	"openai",
	"opencode",
	"azure-openai-responses"
]);
const streamAzureOpenAIResponses = (model, context, options) => {
	const stream = new AssistantMessageEventStream();
	const output = createAssistantOutput(model, "azure-openai-responses");
	let requestContext;
	runResponsesStreamLifecycle({
		stream,
		model,
		output,
		context,
		options,
		resolveRequestModel: (requestModel) => {
			const { baseUrl } = resolveAzureConfig(requestModel, options);
			if (options?.[PROVIDER_MODEL_INPUT]?.includes("audio") && (!requestModel.baseUrl || baseUrl !== normalizeAzureBaseUrl(requestModel.baseUrl)) && options[PROVIDER_CONTEXT_HANDOFF] && options[PROVIDER_CONTEXT_HANDOFF].hasAudio?.() !== false) throw new Error("Azure OpenAI endpoint changed after recording admission. Select the model again before sending audio.");
			return baseUrl === requestModel.baseUrl ? requestModel : {
				...requestModel,
				baseUrl
			};
		},
		createClient: (requestModel) => {
			const apiKey = (options?.apiKey || getEnvApiKey(model.provider) || "").trim();
			if (!apiKey) throw new Error("Azure OpenAI API key is required. Set AZURE_OPENAI_API_KEY environment variable or pass it as an argument.");
			const headers = { ...requestModel.headers };
			if (options?.headers) Object.assign(headers, options.headers);
			const { baseUrl, apiVersion } = resolveAzureConfig(requestModel, options);
			const clientOptions = {
				apiKey,
				dangerouslyAllowBrowser: true,
				defaultHeaders: headers,
				baseURL: baseUrl,
				fetch: withOpenAIErrorResponseHook(buildGuardedModelFetch({
					...requestModel,
					baseUrl
				}, void 0, { formatJsonSseData: formatResponsesJsonSseData }), options?.onResponse, requestModel),
				maxRetries: 0
			};
			return isOpenAICompatibleAzureResponsesBaseUrl(baseUrl) ? new OpenAI(clientOptions) : new AzureOpenAI({
				...clientOptions,
				apiVersion
			});
		},
		buildParams: async (requestModel, replayMode) => {
			const deploymentName = options?.azureDeploymentName ? options.azureDeploymentName : resolveAzureDeploymentNameFromMap({
				modelId: model.id,
				deploymentMap: process.env.AZURE_OPENAI_DEPLOYMENT_NAME_MAP
			});
			requestContext ??= options?.[PROVIDER_MODEL_INPUT]?.includes("audio") ? await resolveProviderContext(context, options) : context;
			const params = {
				model: deploymentName,
				input: convertProviderResponsesMessages(requestModel, requestContext, AZURE_TOOL_CALL_PROVIDERS, {
					providerInput: options?.[PROVIDER_MODEL_INPUT],
					sessionId: options?.sessionId,
					mutableInput: Boolean(options?.onPayload),
					replayMode
				}),
				stream: true,
				prompt_cache_key: resolvePromptCacheKey(requestModel.compat?.supportsPromptCacheKey === false ? void 0 : options, options?.cacheRetention ?? "short"),
				store: false
			};
			applyCommonResponsesParams(params, requestModel, context, options);
			return params;
		}
	});
	return stream;
};
const streamSimpleAzureOpenAIResponses = (model, context, options) => {
	const apiKey = requireApiKey(model.provider, options?.apiKey);
	const base = buildBaseOptions(model, options, apiKey);
	const authProfileId = options?.authProfileId;
	return streamAzureOpenAIResponses(model, context, {
		...base,
		authProfileId,
		reasoningEffort: resolveOpenAISimpleReasoningEffort(model, options?.reasoning)
	});
};
function normalizeAzureBaseUrl(baseUrl) {
	const trimmed = baseUrl.trim().replace(/\/+$/, "");
	const url = URL.parse(trimmed);
	if (!url) throw new Error(`Invalid Azure OpenAI base URL: ${baseUrl}`);
	const normalizedPath = url.pathname.replace(/\/+$/, "");
	if (isTraditionalAzureOpenAIHost(url.hostname) && (normalizedPath === "" || normalizedPath === "/" || normalizedPath === "/openai")) {
		url.pathname = "/openai/v1";
		url.search = "";
	}
	return url.toString().replace(/\/+$/, "");
}
function resolveAzureConfig(model, options) {
	const apiVersion = options?.azureApiVersion || process.env.AZURE_OPENAI_API_VERSION || DEFAULT_AZURE_API_VERSION;
	const baseUrl = options?.azureBaseUrl?.trim() || process.env.AZURE_OPENAI_BASE_URL?.trim() || void 0;
	const resourceName = options?.azureResourceName || process.env.AZURE_OPENAI_RESOURCE_NAME;
	if (!baseUrl && resourceName && !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(resourceName)) throw new Error("Invalid Azure OpenAI resource name: expected a single DNS label");
	const resolvedBaseUrl = baseUrl || (resourceName ? `https://${resourceName}.openai.azure.com/openai/v1` : model.baseUrl);
	if (!resolvedBaseUrl) throw new Error("Azure OpenAI base URL is required. Set AZURE_OPENAI_BASE_URL or AZURE_OPENAI_RESOURCE_NAME, or pass azureBaseUrl, azureResourceName, or model.baseUrl.");
	return {
		baseUrl: normalizeAzureBaseUrl(resolvedBaseUrl),
		apiVersion
	};
}
export { streamAzureOpenAIResponses, streamSimpleAzureOpenAIResponses };
