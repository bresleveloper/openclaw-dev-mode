import { n as __exportAll } from "./rolldown-runtime-DYf_mQCB.mjs";
import { k as supportsClaudeAdaptiveThinking } from "./src-CAe6nFaC.mjs";
import { n as getEnvApiKey } from "./env-api-keys-TTirlqMD.mjs";
import { C as buildAnthropicClaudeCodeIdentity, D as prepareClaudeNoPrefillRequestContext, a as resolveAiTransportHeaderSentinels, r as getAiTransportHost } from "./host-rNTtYA72.mjs";
import { C as resolveAnthropicRequestCache, H as omitFoundryBearerCredentialHeaders, U as usesFoundryBearerAuth, V as isAnthropicOAuthApiKey, _ as isDirectAnthropicModel, n as applyAnthropicThinkingOptions, t as runAnthropicStreamLifecycle, w as supportsAnthropicServerSideFallback } from "./anthropic-stream-lifecycle-CIjwVlRv.mjs";
import { withModelRequestBodyBytes } from "./internal/model-request-body.mjs";
import { n as resolveOpencodeSessionHeaders } from "./session-affinity-wP55w4lC.mjs";
import { a as streamFragmentError } from "./transport-utils-BkUZSROv.mjs";
import { t as AssistantMessageEventStream } from "./event-stream-CDR7Sa9j.mjs";
import { N as parseJsonWithRepair } from "./transport-stream-shared-DQu35HIO.mjs";
import { t as notifyLlmRequestActivity } from "./llm-request-activity-v1liRqNt.mjs";
import { t as requireApiKey } from "./required-api-key-Bm5ngfIv.mjs";
import { n as resolveCloudflareBaseUrl } from "./cloudflare-BICiuVpJ.mjs";
import { t as buildCopilotDynamicHeaders } from "./github-copilot-headers-hh__Yd9K.mjs";
import { n as buildBaseOptions, r as clampMaxTokensToModel } from "./simple-options-BE2zMpmG.mjs";
// packages/ai/src/providers/anthropic.ts
var anthropic_exports = /* @__PURE__ */ __exportAll({
	streamAnthropic: () => streamAnthropic,
	streamSimpleAnthropic: () => streamSimpleAnthropic
});
const FINE_GRAINED_TOOL_STREAMING_BETA = "fine-grained-tool-streaming-2025-05-14";
const INTERLEAVED_THINKING_BETA = "interleaved-thinking-2025-05-14";
const ANTHROPIC_MIN_THINKING_BUDGET_TOKENS = 1024;
let anthropicSdkModule;
function getAnthropicCompat(model) {
	const isFireworks = model.provider === "fireworks";
	const isCloudflareAiGatewayAnthropic = model.provider === "cloudflare-ai-gateway" && model.baseUrl.includes("anthropic");
	return {
		supportsEagerToolInputStreaming: model.compat?.supportsEagerToolInputStreaming ?? !isFireworks,
		sendSessionAffinityHeaders: model.compat?.sendSessionAffinityHeaders ?? (isFireworks || isCloudflareAiGatewayAnthropic)
	};
}
const ANTHROPIC_MESSAGE_EVENTS = /* @__PURE__ */ new Set([
	"message_start",
	"message_delta",
	"message_stop",
	"content_block_start",
	"content_block_delta",
	"content_block_stop"
]);
async function* iterateAnthropicEvents(response, decoder, signal) {
	if (!response.body) throw new Error("Attempted to iterate over an Anthropic response with no body");
	for await (const sse of decoder.rawEvents(response)) {
		if (sse.event === "error") throw new Error(sse.data);
		notifyLlmRequestActivity(signal);
		if (!ANTHROPIC_MESSAGE_EVENTS.has(sse.event ?? "")) continue;
		try {
			yield parseJsonWithRepair(sse.data);
		} catch (error) {
			throw streamFragmentError(error);
		}
	}
}
const streamAnthropic = (model, context, options) => {
	const stream = new AssistantMessageEventStream();
	const requestContext = prepareClaudeNoPrefillRequestContext(model, context);
	let requestOptions = options;
	if (options?.thinkingEnabled === true && !supportsClaudeAdaptiveThinking(model)) {
		const budgetTokens = options.thinkingBudgetTokens ?? ANTHROPIC_MIN_THINKING_BUDGET_TOKENS;
		const maxTokens = options.maxTokens ?? model.maxTokens;
		if (!(budgetTokens >= ANTHROPIC_MIN_THINKING_BUDGET_TOKENS && budgetTokens < maxTokens)) requestOptions = {
			...options,
			thinkingEnabled: false,
			thinkingBudgetTokens: void 0
		};
	}
	runAnthropicStreamLifecycle({
		model,
		stream,
		options: requestOptions,
		profile: "provider",
		prepare: async () => {
			let client = requestOptions?.client;
			let isOAuthToken = false;
			let serverSideFallback = false;
			let directApiKeyBetaHeader;
			let claudeCodeVersion;
			if (!client && requestOptions?.createClient) {
				const modelFetch = getAiTransportHost().buildModelFetch(model);
				client = await requestOptions.createClient({
					baseURL: model.baseUrl,
					fetch: modelFetch ? withModelRequestBodyBytes(requestOptions, modelFetch) : void 0,
					maxRetries: 0
				});
				requestOptions = {
					...requestOptions,
					client
				};
			}
			if (!client) {
				const apiKey = requestOptions?.apiKey ?? getEnvApiKey(model.provider) ?? "";
				const dynamicHeaders = model.provider === "github-copilot" ? buildCopilotDynamicHeaders(requestContext.messages) : void 0;
				const thinkingEnabled = requestOptions?.thinkingEnabled === true;
				const interleavedThinking = requestOptions?.interleavedThinking ?? true;
				const useFineGrainedToolStreamingBeta = Boolean(requestContext.tools?.length) && !getAnthropicCompat(model).supportsEagerToolInputStreaming;
				const optionsHeaders = resolveOpencodeSessionHeaders(model, requestOptions);
				const needsInterleavedBeta = interleavedThinking && !supportsClaudeAdaptiveThinking(model);
				const betaFeatures = [];
				if (useFineGrainedToolStreamingBeta) betaFeatures.push(FINE_GRAINED_TOOL_STREAMING_BETA);
				if (needsInterleavedBeta) betaFeatures.push(INTERLEAVED_THINKING_BETA);
				const fetchOptions = /^kimi(?:-|$)/.test(model.provider) && thinkingEnabled ? { sanitizeSse: false } : void 0;
				const modelFetch = getAiTransportHost().buildModelFetch(model, void 0, fetchOptions);
				const clientOptions = {
					baseURL: model.baseUrl,
					dangerouslyAllowBrowser: true,
					fetch: modelFetch ? withModelRequestBodyBytes(requestOptions, modelFetch) : void 0,
					maxRetries: 0
				};
				const baseHeaders = {
					accept: "application/json",
					"anthropic-dangerous-direct-browser-access": "true",
					...betaFeatures.length > 0 ? { "anthropic-beta": betaFeatures.join(",") } : {}
				};
				let configuredApiKey = apiKey;
				let authToken = null;
				let defaultHeaders;
				const isCopilot = model.provider === "github-copilot";
				if (model.provider === "cloudflare-ai-gateway") {
					clientOptions.baseURL = resolveCloudflareBaseUrl(model);
					defaultHeaders = Object.assign({}, baseHeaders, { Authorization: null }, model.headers, optionsHeaders);
				} else if (isCopilot || usesFoundryBearerAuth({
					...model,
					headers: resolveAiTransportHeaderSentinels(model.headers)
				})) {
					configuredApiKey = null;
					authToken = apiKey;
					defaultHeaders = Object.assign({}, baseHeaders, isCopilot ? model.headers : omitFoundryBearerCredentialHeaders(model.headers), dynamicHeaders, optionsHeaders);
				} else if (isAnthropicOAuthApiKey(apiKey)) {
					const identity = buildAnthropicClaudeCodeIdentity([
						"claude-code-20250219",
						"oauth-2025-04-20",
						...betaFeatures
					].join(","), model.headers, optionsHeaders);
					configuredApiKey = null;
					authToken = apiKey;
					defaultHeaders = identity.headers;
					isOAuthToken = true;
					claudeCodeVersion = identity.version;
				} else {
					serverSideFallback = model.provider === "anthropic" && supportsAnthropicServerSideFallback(model);
					defaultHeaders = Object.assign({}, baseHeaders, requestOptions?.sessionId && getAnthropicCompat(model).sendSessionAffinityHeaders && resolveAnthropicRequestCache(model, requestOptions, "provider").cacheControl ? { "x-session-affinity": requestOptions.sessionId } : {}, model.headers, optionsHeaders);
					if (isDirectAnthropicModel(model)) directApiKeyBetaHeader = Object.entries(defaultHeaders).findLast(([name]) => name.toLowerCase() === "anthropic-beta")?.[1] ?? "";
				}
				const { default: Anthropic } = await (anthropicSdkModule ??= import("@anthropic-ai/sdk"));
				client = new Anthropic({
					...clientOptions,
					apiKey: configuredApiKey,
					authToken,
					defaultHeaders
				});
			}
			const { Stream } = await import("@anthropic-ai/sdk/core/streaming.js");
			return {
				isOAuthToken,
				serverSideFallback,
				directApiKeyBetaHeader,
				claudeCodeVersion,
				context: requestContext,
				options: requestOptions,
				request: async (body, headers) => {
					const response = await client.messages.create(body, {
						...requestOptions?.signal ? { signal: requestOptions.signal } : {},
						...requestOptions?.timeoutMs !== void 0 ? { timeout: requestOptions.timeoutMs } : {},
						maxRetries: 0,
						headers
					}).asResponse();
					return {
						response,
						events: iterateAnthropicEvents(response, Stream, requestOptions?.signal)
					};
				}
			};
		}
	});
	return stream;
};
const streamSimpleAnthropic = (model, context, options) => {
	const apiKey = requireApiKey(model.provider, options?.apiKey);
	const base = {
		...buildBaseOptions(model, options, apiKey),
		cacheTtlPruning: options?.cacheTtlPruning,
		onClaudeCodeVersionRequired: options?.onClaudeCodeVersionRequired,
		onFastModeUnsupported: options?.onFastModeUnsupported,
		authProfileId: options?.authProfileId,
		maxTokens: clampMaxTokensToModel(model, options?.maxTokens ?? model.maxTokens),
		toolChoice: options?.toolChoice,
		thinkingDisplay: options?.thinkingDisplay
	};
	applyAnthropicThinkingOptions(model, base, options, "provider");
	return streamAnthropic(model, context, base);
};
export { streamAnthropic as n, streamSimpleAnthropic as r, anthropic_exports as t };
