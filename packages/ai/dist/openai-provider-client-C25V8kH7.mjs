import OpenAI, { t as AzureOpenAI } from "./openai-DpJm7Lyx.mjs";
import { t as buildGuardedModelFetch } from "./host-policy-DF61Oy5o.mjs";
import { In as resolveOpenAIClientBaseUrl, R as resolveAzureOpenAIApiVersion, Rn as withOpenAIErrorResponseHook, b as buildOpenAISdkClientOptions } from "./openai-responses-request-fetch-KPKQ4-YE.mjs";
import { t as isOpenAICompatibleAzureResponsesBaseUrl } from "./azure-openai-responses-client-compat-DLsS6V6z.mjs";
import { n as resolveCloudflareBaseUrl, t as isCloudflareProvider } from "./cloudflare-BICiuVpJ.mjs";
// packages/ai/src/providers/openai-provider-client.ts
function createOpenAIProviderClient(model, apiKey, headers, optionsHeaders, onResponse, fetchOptions) {
	if (optionsHeaders) Object.assign(headers, optionsHeaders);
	const defaultHeaders = model.provider === "cloudflare-ai-gateway" ? {
		...headers,
		Authorization: headers.Authorization ?? null,
		"cf-aig-authorization": `Bearer ${apiKey}`
	} : headers;
	const baseUrl = isCloudflareProvider(model.provider) ? resolveCloudflareBaseUrl(model) : model.baseUrl;
	return new OpenAI({
		apiKey,
		baseURL: resolveOpenAIClientBaseUrl(model, baseUrl),
		dangerouslyAllowBrowser: true,
		defaultHeaders,
		maxRetries: 0,
		fetch: withOpenAIErrorResponseHook(buildGuardedModelFetch(model, void 0, fetchOptions), onResponse, model)
	});
}
function createOpenAIResponsesClient(model, apiKey, defaultHeaders, fetchOverride) {
	return new OpenAI({
		apiKey,
		baseURL: resolveOpenAIClientBaseUrl(model),
		dangerouslyAllowBrowser: true,
		defaultHeaders,
		fetch: fetchOverride ?? buildGuardedModelFetch(model),
		...buildOpenAISdkClientOptions(model)
	});
}
function createAzureOpenAIClient(model, apiKey, defaultHeaders, fetchOverride) {
	const baseURL = model.baseUrl.replace(/\/+$/, "");
	const clientOptions = {
		apiKey,
		dangerouslyAllowBrowser: true,
		defaultHeaders,
		baseURL,
		fetch: fetchOverride ?? buildGuardedModelFetch(model),
		...buildOpenAISdkClientOptions(model)
	};
	if (isOpenAICompatibleAzureResponsesBaseUrl(baseURL)) return new OpenAI(clientOptions);
	return new AzureOpenAI({
		...clientOptions,
		apiVersion: resolveAzureOpenAIApiVersion()
	});
}
export { createAzureOpenAIClient, createOpenAIProviderClient, createOpenAIResponsesClient };
