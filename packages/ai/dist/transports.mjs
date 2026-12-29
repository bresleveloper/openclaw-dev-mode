import { C as resolveAnthropicRequestCache, E as resolveAnthropicMessagesUrl, H as omitFoundryBearerCredentialHeaders, S as resolveAnthropicRequestBetaHeader, T as resolveAnthropicBaseUrl, U as usesFoundryBearerAuth, V as isAnthropicOAuthApiKey, _ as isDirectAnthropicModel, b as resolveAnthropicEphemeralCacheControl, d as applyAnthropicContextManagementToRequest, f as applyAnthropicEphemeralCacheControlMarkers, g as isAnthropicServerToolClearingEnabled, h as buildAnthropicSystemBlocks, i as resolveCompletionTokenReservation, m as applyAnthropicRequestCacheControl, p as applyAnthropicPayloadPolicyToParams, r as resolveAnthropicTransportOptions, t as runAnthropicStreamLifecycle, v as logAnthropicContextEdits, w as supportsAnthropicServerSideFallback, x as resolveAnthropicPayloadPolicy, y as resolveAnthropicCacheOptions } from "./anthropic-stream-lifecycle-CIjwVlRv.mjs";
import { k as supportsClaudeAdaptiveThinking } from "./src-CAe6nFaC.mjs";
import { t as omitNullRequestHeaders } from "./request-headers-C24egiHS.mjs";
import { S as toErrorObject, a as resolveModelPayloadDebugMode, i as emitModelTransportError, n as formatModelTransportDebugUrl, o as resolveModelSseDebugMode, r as emitModelTransportDebug, t as formatModelTransportDebugBaseUrl } from "./diagnostics-tYzvzZvM.mjs";
import { o as isRecord } from "./record-coerce-zblOdUzZ.mjs";
import { r as normalizeLowercaseStringOrEmpty } from "./string-coerce-D3Lb6m8f.mjs";
import { c as redactDiagnosticText, d as truncateUtf16Safe } from "./provider-error-Dd_IMKOn.mjs";
import { A as quoteUnsafeIntegerLiterals, C as sanitizeTransportPayloadText, D as withProviderResponseHook, E as withProviderAcceptanceObserver, I as createAbortError, L as racePromiseWithAbortSignal, O as parseJsonObjectPreservingUnsafeIntegers, S as sanitizeNonEmptyTransportPayloadText, T as transportAbortError, _ as notifyProviderHttpMetadata, a as coerceTransportToolCallArguments, b as parseTerminalToolCallArguments, c as createWritableTransportEventStream, d as finalizeTerminalToolCallArguments, f as finalizeTransportStream, g as mergeTransportHeaders, h as iterateSseFrames, i as coalesceSseReadEvents, k as parseJsonPreservingUnsafeIntegers, l as decodeSseFrames, m as iterateSseEvents, n as assignTransportErrorDetails, o as copyProviderAcceptanceObserver, p as iterateModelStream, r as awaitProviderLifecycleCallback, s as createEmptyTransportUsage, t as IncompleteToolCallError, u as failTransportStream, v as notifyProviderHttpResponse, w as throwIfModelStreamAborted, x as prepareProviderResponseStream, y as notifyProviderStreamOpened } from "./transport-stream-shared-DQu35HIO.mjs";
import { n as getEnvApiKey } from "./env-api-keys-TTirlqMD.mjs";
import { C as buildAnthropicClaudeCodeIdentity, D as prepareClaudeNoPrefillRequestContext, a as resolveAiTransportHeaderSentinels, r as getAiTransportHost } from "./host-rNTtYA72.mjs";
import { t as buildGuardedModelFetch } from "./host-policy-DF61Oy5o.mjs";
import { prepareFinalModelRequestJson, withModelRequestBodyBytes } from "./internal/model-request-body.mjs";
import { n as resolveOpencodeSessionHeaders } from "./session-affinity-wP55w4lC.mjs";
import { i as sortPromptCacheToolsByName } from "./prompt-cache-stability-DziIyltE.mjs";
import { a as streamFragmentError, i as resolveModelHeaderSentinels, n as isCodeModeModelVisibleToolName, r as readProviderErrorSnippet, t as MALFORMED_STREAMING_FRAGMENT_ERROR_MESSAGE } from "./transport-utils-BkUZSROv.mjs";
import { C as stripCompletionMessagesToRoleContent, D as resolveMaxTokensParam, E as canonicalizeMaxTokensParam, O as createDeepSeekTextFilter, S as flattenCompletionMessagesToStringContent, T as hasOpenAICompatibleConversationTurn, _ as sanitizeOpenAICodexResponsesParams, b as resolveManagedCompletionsOutput, d as OPENAI_RESPONSES_FUNCTION_CALL_ITEM_ID_RE, f as OPENAI_RESPONSES_ID_MAX_LENGTH, g as resolveResponsesMaxTokens, h as splitOpenAIFunctionCallPairing, i as createOpenAIResponsesTransportStreamFn, m as shouldNormalizeOpenAIResponsesToolCallId, p as normalizeOpenAIResponsesFunctionCallId, r as createAzureOpenAIResponsesTransportStreamFn, t as createOpenAICompletionsTransportStreamFn, u as OPENAI_RESPONSES_CALL_ID_RE, w as applyCompletionsAnthropicCacheControl, y as buildOpenAICompletionsParams } from "./openai-completions-transport-DfN6H4QW.mjs";
import { a as projectGoogleMessages, c as consumeGoogleGenerateContentStream, d as googleFlashSupportsMinimalThinking, f as googleModelSupportsMinimalThinking, i as fitGoogleAudioHistory, n as assertGoogleRequestSize, o as replaceGooglePartWithText, p as googleSupportsXHighThinking, r as convertGoogleTools, s as requiresGoogleToolCallId, t as GOOGLE_REQUEST_BYTES_EXCLUSIVE } from "./google-messages-DSx3GJ0L.mjs";
import { a as isOpenAICodexResponsesModel, c as resolveOpenAIPromptCacheKeySupport, i as isNativeOpenAIEndpoint, l as resolveOpenAIRequestReasoningEfforts, n as detectOpenAICompletionsCompat, o as resolveCodexEndpointPolicy, r as isKnownOpenAIEndpoint, s as resolveOpenAICompletionsCompat, t as clearOpenAICompletionsToolFields, u as usesNativeOpenAICodexResponsesBackend } from "./openai-completions-compat-DdWLXsM4.mjs";
import { r as isPromptCachePrewarmRefusal } from "./anthropic-prewarm-1ZsWA-Xo.mjs";
import { P as resolveOpenAIReasoningEffortMap, i as OPENAI_RESPONSES_APIS } from "./openai-responses-contracts-DbcCqclz.mjs";
import { a as readCompatPayloadBoolean, c as resolveOpenAIResponsesNativePricing, d as resolveOpenAIResponsesRequestContextTokens, f as resolveOpenAIResponsesRequestServiceTier, i as normalizeOpenAIWireServiceTier, l as resolveOpenAIResponsesPayloadPolicy, n as isOpenAIResponsesApi, o as readOpenAIRequestServiceTier, r as normalizeOpenAIServiceTier, s as resolveOpenAIRequestTierForPricing, t as applyOpenAIResponsesPayloadPolicy, u as resolveOpenAIResponsesProfileCachePolicy } from "./openai-responses-payload-policy-CXAdf197.mjs";
import { An as isOpenAICompletionsThinkingEnabled, C as filterCodeModePayloadTools, D as resolveOpenAIResponsesPromptCacheLifetimeMs, Dn as createResponseModelTracker, E as resolveCodeModeResponsesVisibleToolNames, En as createOpenAIResponseHook, Fn as readOpenAICompletionsReasoningBatch, In as resolveOpenAIClientBaseUrl, J as normalizeOpenAIResponsesToolArguments, Ln as resolvePromptCacheKey, Mn as measureUtf8AppendBytes, Nn as parseOpenAICompletionsUsage, On as detachPartialSnapshot, Pn as readOpenAICompletionsContentDeltas, Rn as withOpenAIErrorResponseHook, S as enforceCodeModeResponsesToolSurface, T as readCodeModePayloadToolName, Tn as createOpenAIProviderAcceptanceHook, Y as replayOpenAIResponsesToolArguments, _t as isSanitizedFrozenResponsesInput, b as buildOpenAISdkClientOptions, gt as buildResponsesInputImage, ht as sanitizeResponsesImagePayload, jn as log, kn as inlineOpenAIResponsesAudio, q as normalizeOpenAIResponsesReasoningReplayItem, v as assertCodeModeResponsesToolSurface, w as getCompat, wn as GEMINI_THOUGHT_SIGNATURE_VALIDATOR_SKIP, x as buildOpenAISdkRequestOptions, y as buildOpenAIClientHeaders } from "./openai-responses-request-fetch-KPKQ4-YE.mjs";
import { C as sha256Hex } from "./tool-schema-json-projection-CwhTfTNS.mjs";
import { n as createGoogleVideoPlaceholder, r as materializeGoogleVideoSlots, t as GOOGLE_VIDEO_SLOT_OMISSION } from "./google-video-slots-BsinkS_m.mjs";
import { randomUUID } from "node:crypto";
// packages/ai/src/transports/anthropic-transport-stream.ts
const ANTHROPIC_MESSAGES_ERROR_BODY_MAX_CHARS = 400;
const ANTHROPIC_MESSAGES_SSE_PENDING_BUFFER_MAX_CHARS = 16777216;
function withEffectiveAnthropicBaseUrl(model) {
	const baseUrl = resolveAnthropicBaseUrl(model.baseUrl);
	return baseUrl === model.baseUrl ? model : {
		...model,
		baseUrl
	};
}
function parseAnthropicSseEventData(data) {
	try {
		return JSON.parse(data);
	} catch (error) {
		throw streamFragmentError(error);
	}
}
const ignoredAnthropicFrame = Symbol("ignored Anthropic SSE frame");
function isAnthropicSseTextDelta(event) {
	if (!isRecord(event) || event.type !== "content_block_delta" || !Number.isSafeInteger(event.index)) return false;
	const delta = event.delta;
	return isRecord(delta) && delta.type === "text_delta" && typeof delta.text === "string" && delta.reasoning_content === void 0;
}
async function* parseAnthropicSseBody(body, signal) {
	const reader = body.getReader();
	let completed = false;
	const frames = decodeSseFrames((frame, terminated) => {
		const data = (terminated ? frame : frame.trim()).split(/\r\n|\n|\r/).filter((line) => line.startsWith("data:")).map((line) => line.slice(5).trimStart()).join("\n");
		return data && data !== "[DONE]" ? parseAnthropicSseEventData(data) : ignoredAnthropicFrame;
	}, {
		max: ANTHROPIC_MESSAGES_SSE_PENDING_BUFFER_MAX_CHARS,
		unit: "characters",
		message: `Anthropic Messages SSE response exceeded max pending buffer size (${ANTHROPIC_MESSAGES_SSE_PENDING_BUFFER_MAX_CHARS} chars) without event boundary`
	});
	const events = coalesceSseReadEvents(frames, isAnthropicSseTextDelta, (previous, current) => {
		if (previous.index !== current.index) return false;
		previous.delta.text += current.delta.text;
		return true;
	});
	try {
		for await (const event of iterateSseEvents(async () => {
			const chunk = await (signal ? racePromiseWithAbortSignal(() => reader.read().catch((error) => {
				throw toErrorObject(error, "Non-Error rejection");
			}), signal, (abortedSignal) => {
				const reason = abortedSignal.reason;
				if (reason instanceof Error) return reason;
				return createAbortError("Request was aborted", reason === void 0 ? void 0 : { cause: reason });
			}) : reader.read());
			completed = chunk.done;
			return chunk;
		}, events)) if (event !== ignoredAnthropicFrame) yield event;
	} finally {
		if (!completed) {
			const cancellation = reader.cancel(signal?.reason).catch(() => void 0);
			if (signal?.aborted) getAiTransportHost().observePendingProviderWork?.(cancellation);
			else await cancellation;
		}
		reader.releaseLock();
	}
}
async function readAnthropicMessagesErrorBody(response) {
	try {
		const text = await readProviderErrorSnippet(response, "Anthropic Messages") ?? "";
		try {
			return JSON.parse(text);
		} catch {
			const redacted = redactDiagnosticText(text.replace(/\s+/g, " "));
			return redacted.length > ANTHROPIC_MESSAGES_ERROR_BODY_MAX_CHARS ? `${truncateUtf16Safe(redacted, ANTHROPIC_MESSAGES_ERROR_BODY_MAX_CHARS)}…` : redacted;
		}
	} catch (error) {
		if (error instanceof Error && error.message.startsWith("Anthropic Messages error response stalled:")) return error.message;
		return "";
	}
}
function createAnthropicMessagesTransportStreamFn() {
	return (rawModel, context, rawOptions) => {
		const model = withEffectiveAnthropicBaseUrl(rawModel);
		const options = rawOptions;
		const { eventStream, stream } = createWritableTransportEventStream();
		runAnthropicStreamLifecycle({
			model,
			stream,
			options,
			profile: "transport",
			prepare: () => {
				const apiKey = options?.apiKey ?? getEnvApiKey(model.provider) ?? "";
				if (!apiKey) throw new Error(`No API key for provider: ${model.provider}`);
				const transportOptions = resolveAnthropicTransportOptions(model, options, apiKey);
				const requestContext = prepareClaudeNoPrefillRequestContext(model, context);
				const optionHeaders = resolveOpencodeSessionHeaders(model, transportOptions);
				const needsInterleavedBeta = (transportOptions.interleavedThinking ?? true) && !supportsClaudeAdaptiveThinking(model);
				const fetch = withModelRequestBodyBytes(options, /^kimi(?:-|$)/.test(normalizeLowercaseStringOrEmpty(model.provider ?? "")) && transportOptions.thinkingEnabled === true ? buildGuardedModelFetch(model, void 0, { sanitizeSse: false }) : buildGuardedModelFetch(model));
				const copilot = model.provider === "github-copilot";
				const bearerAuth = copilot || usesFoundryBearerAuth(resolveModelHeaderSentinels(model));
				const isOAuthToken = !bearerAuth && isAnthropicOAuthApiKey(apiKey);
				let defaultHeaders;
				let claudeCodeVersion;
				let directApiKeyBetaHeader;
				if (bearerAuth) defaultHeaders = mergeTransportHeaders({
					accept: "application/json",
					"anthropic-dangerous-direct-browser-access": "true",
					...needsInterleavedBeta ? { "anthropic-beta": "interleaved-thinking-2025-05-14" } : {}
				}, copilot ? model.headers : omitFoundryBearerCredentialHeaders(model.headers), copilot ? getAiTransportHost().buildCopilotDynamicHeaders(requestContext.messages) : void 0, optionHeaders);
				else {
					const betaFeatures = ["fine-grained-tool-streaming-2025-05-14"];
					if (needsInterleavedBeta) betaFeatures.push("interleaved-thinking-2025-05-14");
					const betaHeader = !isDirectAnthropicModel(model) ? void 0 : isOAuthToken ? `claude-code-20250219,oauth-2025-04-20,${betaFeatures.join(",")}` : betaFeatures.join(",");
					if (isOAuthToken) {
						const identity = buildAnthropicClaudeCodeIdentity(betaHeader, model.headers, optionHeaders);
						defaultHeaders = identity.headers;
						claudeCodeVersion = identity.version;
					} else {
						defaultHeaders = mergeTransportHeaders({
							accept: "application/json",
							"anthropic-dangerous-direct-browser-access": "true",
							...betaHeader ? { "anthropic-beta": betaHeader } : {},
							...transportOptions.sessionId && model.compat?.sendSessionAffinityHeaders === true && resolveAnthropicRequestCache(model, transportOptions, "transport").cacheControl ? { "x-session-affinity": transportOptions.sessionId } : {}
						}, model.headers, optionHeaders, getAiTransportHost().resolveProviderRequestHeaders({
							provider: model.provider,
							api: model.api,
							baseUrl: model.baseUrl,
							model
						}));
						directApiKeyBetaHeader = isDirectAnthropicModel(model) ? new Headers(omitNullRequestHeaders(defaultHeaders)).get("anthropic-beta") ?? "" : void 0;
					}
				}
				const url = resolveAnthropicMessagesUrl(model.baseUrl);
				return {
					context: requestContext,
					options: transportOptions,
					isOAuthToken,
					serverSideFallback: !isOAuthToken && supportsAnthropicServerSideFallback(model),
					claudeCodeVersion,
					directApiKeyBetaHeader,
					request: async (_body, requestHeaders, encodeBody) => {
						const headers = new Headers(omitNullRequestHeaders(mergeTransportHeaders({
							"content-type": "application/json",
							"anthropic-version": "2023-06-01",
							...bearerAuth || isOAuthToken ? { authorization: `Bearer ${apiKey}` } : { "x-api-key": apiKey }
						}, defaultHeaders)));
						for (const [name, value] of Object.entries(requestHeaders ?? {})) headers.set(name, value);
						const response = await fetch(url, {
							method: "POST",
							headers,
							body: encodeBody(),
							signal: transportOptions.signal
						});
						return {
							response,
							events: response.body ? parseAnthropicSseBody(response.body, transportOptions.signal) : []
						};
					},
					checkResponse: async (response) => {
						if (!response.ok) {
							const errorBody = await readAnthropicMessagesErrorBody(response);
							throw Object.assign(/* @__PURE__ */ new Error(`${response.status} status code (no body)`), {
								status: response.status,
								headers: response.headers,
								errorBody
							});
						}
					}
				};
			}
		});
		return eventStream;
	};
}
// packages/ai/src/transports/provider-payload-hook.ts
async function applyProviderPayloadHook(options, payload, model) {
	const onPayload = options?.onPayload;
	const replacement = await awaitProviderLifecycleCallback(onPayload ? () => onPayload(payload, model) : void 0, options?.signal);
	return replacement === void 0 ? payload : replacement;
}
// packages/ai/src/transports/provider-transport-stream.ts
const SIMPLE_TRANSPORT_API_ALIAS = {
	"openai-completions": "openclaw-openai-completions-transport",
	"anthropic-messages": "openclaw-anthropic-messages-transport",
	"google-generative-ai": "openclaw-google-generative-ai-transport"
};
function createProviderOwnedGoogleTransportStreamFn(model, ctx) {
	const resolveStream = (provider) => getAiTransportHost().plugin.resolveProviderStream({
		provider,
		config: ctx?.cfg,
		workspaceDir: ctx?.workspaceDir,
		env: ctx?.env,
		context: {
			config: ctx?.cfg,
			agentDir: ctx?.agentDir,
			workspaceDir: ctx?.workspaceDir,
			provider: model.provider,
			modelId: model.id,
			model
		}
	});
	const streamFn = resolveStream(model.provider) ?? resolveStream("google");
	if (!streamFn) return;
	const wrapped = (requestModel, context, options) => streamFn(requestModel, context, {
		...options,
		headers: resolveOpencodeSessionHeaders(requestModel, options)
	});
	wrapped.resolveOutputTokens = streamFn.resolveOutputTokens;
	return wrapped;
}
function resolveWrappedOutputReservation(base, wrapper) {
	if (!base || wrapper === base) return wrapper;
	return async (model, options) => {
		const limit = await base(model, options);
		const resolved = await wrapper?.(model, options, limit);
		if (limit && typeof limit === "object" && limit.contextWindow !== void 0) {
			if (resolved && typeof resolved === "object") {
				const result = {
					...resolved,
					contextWindow: Math.min(limit.contextWindow, resolved.contextWindow ?? limit.contextWindow)
				};
				if (result.maxTokens !== limit.maxTokens && result.outputClamp === limit.outputClamp) delete result.outputClamp;
				return result;
			}
			return {
				maxTokens: resolved,
				contextWindow: limit.contextWindow
			};
		}
		return resolved;
	};
}
const reserveResponses = (model, options) => sanitizeOpenAICodexResponsesParams(model, { max_output_tokens: resolveResponsesMaxTokens(model, options) }).max_output_tokens;
const responsesTransport = {
	create: createOpenAIResponsesTransportStreamFn,
	reserveOutput: reserveResponses
};
const TRANSPORT_STREAM_FACTORIES = /* @__PURE__ */ new Map([
	["openai-responses", responsesTransport],
	["openai-chatgpt-responses", responsesTransport],
	["openai-completions", {
		create: createOpenAICompletionsTransportStreamFn,
		reserveOutput: (model, options) => resolveManagedCompletionsOutput(model, options.maxTokens, options.extraBody, options.hasTools, options.responseFormat)
	}],
	["azure-openai-responses", {
		...responsesTransport,
		create: createAzureOpenAIResponsesTransportStreamFn
	}],
	["anthropic-messages", {
		create: createAnthropicMessagesTransportStreamFn,
		reserveOutput(model, options) {
			return resolveAnthropicTransportOptions(model, options).maxTokens;
		}
	}],
	["google-generative-ai", { create: createProviderOwnedGoogleTransportStreamFn }]
]);
/**
* How each API's transport sends `StreamOptions.cachePrewarm`, a read of the cached prefix: with no
* output (Anthropic `max_tokens: 0`, OpenAI Responses `prompt_cache_options.prewarm`) or with a
* one-token output cap where the API has no zero-output request. Other APIs would answer the
* prewarm as an ordinary request.
*/
const PROMPT_CACHE_PREWARM_FORMS = /* @__PURE__ */ new Map([
	["openai-responses", "no output"],
	["openai-chatgpt-responses", "no output"],
	["azure-openai-responses", "no output"],
	["anthropic-messages", "no output"],
	["openai-completions", "one output token"]
]);
function createSupportedTransportStreamFn(model, ctx) {
	const dispatch = TRANSPORT_STREAM_FACTORIES.get(model.api);
	return dispatch && createTransportStream(dispatch, model, ctx);
}
function createTransportStream(dispatch, model, ctx) {
	const stream = dispatch.create(model, ctx);
	return stream && dispatch.reserveOutput ? Object.assign(stream, { resolveOutputTokens: dispatch.reserveOutput }) : stream;
}
function resolvePromptCachePrewarmRefusal(model, requestParams) {
	const form = PROMPT_CACHE_PREWARM_FORMS.get(model.api);
	if (requestParams?.cacheRetention === "none" || !form) return "no known warmable lifetime";
	if (form === "one output token" && !resolveOpenAICompletionsCompat(model).returnsTruncatedOutput) return "prewarm unsupported on this route";
	return resolveOpenAIResponsesRequestServiceTier(model, requestParams) === "ultrafast" ? "prewarm unsupported on the ultrafast tier" : void 0;
}
function resolveTransportAwareSimpleApi(api) {
	if (OPENAI_RESPONSES_APIS.has(api)) {
		const alias = `openclaw-${api}-transport`;
		return OPENAI_RESPONSES_APIS.has(alias) ? alias : void 0;
	}
	return SIMPLE_TRANSPORT_API_ALIAS[api];
}
function createTransportAwareStreamFnForModel(model, ctx) {
	if (!getAiTransportHost().requiresManagedTransport(model)) return;
	const dispatch = TRANSPORT_STREAM_FACTORIES.get(model.api);
	if (!dispatch) throw new Error(`Model-provider request.proxy/request.tls/localService is not yet supported for api "${model.api}"`);
	const streamFn = createTransportStream(dispatch, model, ctx);
	if (!streamFn) throw new Error(`Managed transport stream is unavailable for api "${model.api}"`);
	return streamFn;
}
function prepareTransportAwareSimpleModel(model, ctx) {
	const streamFn = createTransportAwareStreamFnForModel(model, ctx);
	const alias = resolveTransportAwareSimpleApi(model.api);
	if (!streamFn || !alias) return model;
	return getAiTransportHost().inheritManagedTransport(model, {
		...model,
		api: alias
	});
}
// packages/ai/src/transports/provider-wait.ts
function createProviderWaitObserver(options) {
	let timer;
	let started = false;
	let stopped = false;
	let shown;
	const signal = options?.signal;
	const notify = options?.onProviderWait;
	const report = (reason) => {
		if (!started || stopped || !notify || shown === reason) return;
		shown = reason;
		notify(reason);
	};
	const stop = () => {
		if (stopped) return;
		stopped = true;
		clearTimeout(timer);
		signal?.removeEventListener("abort", stop);
		if (shown) {
			shown = void 0;
			notify?.(null);
		}
	};
	return {
		start() {
			if (started || stopped || !notify || signal?.aborted) return;
			started = true;
			signal?.addEventListener("abort", stop, { once: true });
			timer = setTimeout(() => {
				if (!shown) report("response");
			}, 1e3);
			timer.unref?.();
		},
		report,
		stop
	};
}
// packages/ai/src/transports/simple-completion-transport.ts
function prepareHeadersForSimpleCompletion(model, options) {
	return resolveOpencodeSessionHeaders(model, {
		...options,
		sessionId: options?.sessionId || randomUUID()
	});
}
const PROVIDER_SIMPLE_COMPLETION_API_PREFIX = "openclaw-provider-simple:";
const PROVIDER_STREAM_API_PREFIX = "openclaw-provider-stream:";
const INVALID_CODEX_BASE_URL_MESSAGE = "OpenAI Codex Responses baseUrl must not include query parameters or fragments";
function registerCustomApi(registry, api, streamFn) {
	getAiTransportHost().registerCustomApi(registry, api, streamFn);
	return registry.getApiProvider(api) !== void 0;
}
function projectModel(model, patch) {
	return getAiTransportHost().inheritManagedTransport(model, {
		...model,
		...patch
	});
}
const PREPARED_STREAM = Symbol.for("openclaw.ai.simpleCompletionStream");
const dispatchPreparedStream = (runtimeModel, context, options) => {
	const { [PREPARED_STREAM]: binding, ...model } = runtimeModel;
	if (!binding || binding.api !== model.api) throw new Error("Simple completion is missing its prepared stream. Prepare the model before sending.");
	return binding.stream(getAiTransportHost().inheritManagedTransport(runtimeModel, model), context, options);
};
function bindPreparedStream(registry, model, api, stream) {
	if (!registerCustomApi(registry, api, dispatchPreparedStream)) return;
	return Object.assign(projectModel(model, { api }), { [PREPARED_STREAM]: {
		api,
		stream
	} });
}
function resolveAnthropicVertexSimpleApi(baseUrl) {
	return `openclaw-anthropic-vertex-simple:${baseUrl?.trim() ? encodeURIComponent(baseUrl.trim()) : "default"}`;
}
function normalizeCodexResponsesBaseUrlForOpenAISdk(baseUrl) {
	const normalized = baseUrl?.trim() || "https://chatgpt.com/backend-api";
	const parsed = URL.parse(normalized);
	const pathname = parsed?.pathname.replace(/\/+$/u, "") ?? "";
	const path = pathname.toLowerCase();
	if (parsed?.hostname.toLowerCase() === "chatgpt.com" && [
		"/backend-api",
		"/backend-api/v1",
		"/backend-api/codex",
		"/backend-api/codex/v1",
		"/backend-api/codex/responses"
	].includes(path)) {
		parsed.pathname = "/backend-api/codex";
		parsed.search = "";
		parsed.hash = "";
		return parsed.toString().replace(/\/$/u, "");
	}
	if (normalized.includes("?") || normalized.includes("#")) throw new Error(INVALID_CODEX_BASE_URL_MESSAGE);
	if (parsed) {
		parsed.pathname = path.endsWith("/codex/responses") ? pathname.slice(0, -10) : path.endsWith("/codex") ? pathname : `${pathname}/codex`;
		return parsed.toString();
	}
	const customPath = normalized.replace(/\/+$/u, "");
	if (customPath.endsWith("/codex/responses")) return customPath.slice(0, -10);
	return customPath.endsWith("/codex") ? customPath : `${customPath}/codex`;
}
function resolveProviderStreamApi(model) {
	const parts = [
		model.provider,
		model.id,
		model.api,
		model.baseUrl || "default"
	];
	return `${PROVIDER_STREAM_API_PREFIX}${parts.map((part) => encodeURIComponent(part)).join(":")}`;
}
function resolveModelTransportSentinels(model, boundary) {
	const host = getAiTransportHost();
	if (host.unwrapModelTransportSentinels) return host.unwrapModelTransportSentinels(model, boundary);
	const headers = resolveAiTransportHeaderSentinels(model.headers);
	return headers === model.headers ? model : projectModel(model, { headers });
}
function wrapPluginProviderStream(streamFn) {
	return (model, context, options) => {
		const host = getAiTransportHost();
		const apiKey = options?.apiKey ? host.resolveSecretSentinel(options.apiKey) : options?.apiKey;
		const headers = resolveAiTransportHeaderSentinels(options?.headers);
		return streamFn(resolveModelTransportSentinels(model, "plugin simple-completion stream egress"), context, apiKey === options?.apiKey && headers === options?.headers ? options : {
			...options,
			apiKey,
			headers
		});
	};
}
function prepareModelForSimpleCompletion(params) {
	const { apiRegistry, model, cfg, auth, agentId, agentDir } = params;
	const wrap = (prepared, selected) => {
		const hookSourceApi = model.api;
		if (prepared.api.startsWith(PROVIDER_SIMPLE_COMPLETION_API_PREFIX)) return prepared;
		const source = selected ?? apiRegistry.getApiProvider(prepared.api)?.streamSimple;
		if (!source) return prepared;
		const sourceStreamFn = selected ?? ((runtimeModel, context, options) => source(projectModel(runtimeModel, { api: prepared.api }), context, options));
		const streamFn = getAiTransportHost().plugin.wrapSimpleCompletionStream({
			provider: prepared.provider,
			config: cfg,
			context: {
				config: cfg,
				provider: prepared.provider,
				modelId: prepared.id,
				model: prepared,
				sourceApi: hookSourceApi,
				auth,
				agentId,
				agentDir,
				streamFn: sourceStreamFn
			}
		});
		if (!streamFn) return selected ? bindPreparedStream(apiRegistry, model, prepared.api, selected) ?? model : prepared;
		const registeredStreamFn = (runtimeModel, context, options) => streamFn(projectModel(runtimeModel, { api: hookSourceApi }), context, options);
		const parts = [
			prepared.provider,
			prepared.id,
			prepared.api,
			prepared.baseUrl || "default"
		];
		if (auth) parts.push(auth.mode, auth.authFlow ?? "");
		if (agentId) parts.push("agent", agentId);
		if (agentDir) parts.push("agent-dir", sha256Hex(agentDir));
		const api = `${PROVIDER_SIMPLE_COMPLETION_API_PREFIX}${parts.map((part) => encodeURIComponent(part)).join(":")}`;
		return bindPreparedStream(apiRegistry, prepared, api, registeredStreamFn) ?? (selected ? model : prepared);
	};
	const pluginModel = resolveModelTransportSentinels(model, "plugin simple-completion stream construction");
	const providerStreamFn = getAiTransportHost().plugin.resolveProviderStream({
		provider: model.provider,
		config: cfg,
		context: {
			config: cfg,
			provider: model.provider,
			modelId: model.id,
			model: pluginModel
		}
	});
	const transportFallback = providerStreamFn ? void 0 : createTransportAwareStreamFnForModel(model.api === "google-generative-ai" ? pluginModel : model, { cfg });
	const streamFn = providerStreamFn ? wrapPluginProviderStream(providerStreamFn) : transportFallback && model.api === "google-generative-ai" ? wrapPluginProviderStream(transportFallback) : transportFallback;
	if (streamFn) {
		const api = apiRegistry.getApiProvider(model.api) ? resolveProviderStreamApi(model) : model.api;
		const sourceApi = model.api;
		const sourceStreamFn = (runtimeModel, context, options) => streamFn(projectModel(runtimeModel, { api: sourceApi }), context, options);
		return wrap(api === model.api ? model : projectModel(model, { api }), sourceStreamFn);
	}
	if (model.provider === "openai" && model.api === "openai-chatgpt-responses") {
		const transportModel = projectModel(model, { baseUrl: normalizeCodexResponsesBaseUrlForOpenAISdk(model.baseUrl) });
		const api = resolveTransportAwareSimpleApi(model.api);
		const codexStreamFn = createSupportedTransportStreamFn(transportModel, { cfg });
		if (api && codexStreamFn && registerCustomApi(apiRegistry, api, codexStreamFn)) return wrap(projectModel(transportModel, { api }));
	}
	const transportAwareModel = prepareTransportAwareSimpleModel(model, { cfg });
	if (transportAwareModel !== model) {
		const transportStreamFn = createTransportAwareStreamFnForModel(model, { cfg });
		if (transportStreamFn && registerCustomApi(apiRegistry, transportAwareModel.api, transportStreamFn)) return wrap(transportAwareModel);
	}
	if (model.provider === "anthropic-vertex") {
		const api = resolveAnthropicVertexSimpleApi(model.baseUrl);
		if (registerCustomApi(apiRegistry, api, getAiTransportHost().plugin.createAnthropicVertexStream(model))) return wrap(projectModel(model, { api }));
	}
	return wrap(model);
}
export { GEMINI_THOUGHT_SIGNATURE_VALIDATOR_SKIP, GOOGLE_REQUEST_BYTES_EXCLUSIVE, GOOGLE_VIDEO_SLOT_OMISSION, IncompleteToolCallError, MALFORMED_STREAMING_FRAGMENT_ERROR_MESSAGE, OPENAI_RESPONSES_CALL_ID_RE, OPENAI_RESPONSES_FUNCTION_CALL_ITEM_ID_RE, OPENAI_RESPONSES_ID_MAX_LENGTH, applyAnthropicContextManagementToRequest, applyAnthropicEphemeralCacheControlMarkers, applyAnthropicPayloadPolicyToParams, applyAnthropicRequestCacheControl, applyCompletionsAnthropicCacheControl, applyOpenAIResponsesPayloadPolicy, applyProviderPayloadHook, assertCodeModeResponsesToolSurface, assertGoogleRequestSize, assignTransportErrorDetails, awaitProviderLifecycleCallback, buildAnthropicSystemBlocks, buildOpenAIClientHeaders, buildOpenAICompletionsParams, buildOpenAISdkClientOptions, buildOpenAISdkRequestOptions, buildResponsesInputImage, createTransportAwareStreamFnForModel as buildTransportAwareSimpleStreamFn, createTransportAwareStreamFnForModel, canonicalizeMaxTokensParam, clearOpenAICompletionsToolFields, coalesceSseReadEvents, coerceTransportToolCallArguments, consumeGoogleGenerateContentStream, convertGoogleTools, copyProviderAcceptanceObserver, createAnthropicMessagesTransportStreamFn, createAzureOpenAIResponsesTransportStreamFn, createSupportedTransportStreamFn as createBoundaryAwareStreamFnForModel, createSupportedTransportStreamFn as createOpenClawTransportStreamFnForModel, createDeepSeekTextFilter, createEmptyTransportUsage, createGoogleVideoPlaceholder, createOpenAICompletionsTransportStreamFn, createOpenAIProviderAcceptanceHook, createOpenAIResponseHook, createOpenAIResponsesTransportStreamFn, createProviderWaitObserver, createResponseModelTracker, createWritableTransportEventStream, decodeSseFrames, detachPartialSnapshot, detectOpenAICompletionsCompat, emitModelTransportDebug, emitModelTransportError, enforceCodeModeResponsesToolSurface, failTransportStream, filterCodeModePayloadTools, finalizeTerminalToolCallArguments, finalizeTransportStream, fitGoogleAudioHistory, flattenCompletionMessagesToStringContent, formatModelTransportDebugBaseUrl, formatModelTransportDebugUrl, getCompat, googleFlashSupportsMinimalThinking, googleModelSupportsMinimalThinking, googleSupportsXHighThinking, hasOpenAICompatibleConversationTurn, inlineOpenAIResponsesAudio, isAnthropicServerToolClearingEnabled, isCodeModeModelVisibleToolName, isDirectAnthropicModel, isKnownOpenAIEndpoint, isNativeOpenAIEndpoint, isOpenAICodexResponsesModel, isOpenAICompletionsThinkingEnabled, isOpenAIResponsesApi, isPromptCachePrewarmRefusal, isSanitizedFrozenResponsesInput, iterateModelStream, iterateSseEvents, iterateSseFrames, log, logAnthropicContextEdits, materializeGoogleVideoSlots, measureUtf8AppendBytes, mergeTransportHeaders, normalizeCodexResponsesBaseUrlForOpenAISdk, normalizeOpenAIResponsesFunctionCallId, normalizeOpenAIResponsesReasoningReplayItem, normalizeOpenAIResponsesToolArguments, normalizeOpenAIServiceTier, normalizeOpenAIWireServiceTier, notifyProviderHttpMetadata, notifyProviderHttpResponse, notifyProviderStreamOpened, parseJsonObjectPreservingUnsafeIntegers, parseJsonPreservingUnsafeIntegers, parseOpenAICompletionsUsage, parseTerminalToolCallArguments, prepareFinalModelRequestJson, prepareHeadersForSimpleCompletion, prepareModelForSimpleCompletion, prepareProviderResponseStream, prepareTransportAwareSimpleModel, projectGoogleMessages, quoteUnsafeIntegerLiterals, readCodeModePayloadToolName, readCompatPayloadBoolean, readOpenAICompletionsContentDeltas, readOpenAICompletionsReasoningBatch, readOpenAIRequestServiceTier, replaceGooglePartWithText, replayOpenAIResponsesToolArguments, requiresGoogleToolCallId, resolveAnthropicCacheOptions, resolveAnthropicEphemeralCacheControl, resolveAnthropicMessagesUrl, resolveAnthropicPayloadPolicy, resolveAnthropicRequestBetaHeader, resolveCodeModeResponsesVisibleToolNames, resolveCodexEndpointPolicy, resolveCompletionTokenReservation, resolveMaxTokensParam, resolveModelPayloadDebugMode, resolveModelSseDebugMode, resolveOpenAIClientBaseUrl, resolveOpenAICompletionsCompat, resolveOpenAIPromptCacheKeySupport, resolveOpenAIReasoningEffortMap, resolveOpenAIRequestReasoningEfforts, resolveOpenAIRequestTierForPricing, resolveOpenAIResponsesNativePricing, resolveOpenAIResponsesPayloadPolicy, resolveOpenAIResponsesProfileCachePolicy, resolveOpenAIResponsesPromptCacheLifetimeMs, resolveOpenAIResponsesRequestContextTokens, resolveOpenAIResponsesRequestServiceTier, resolvePromptCacheKey, resolvePromptCachePrewarmRefusal, resolveTransportAwareSimpleApi, resolveWrappedOutputReservation, sanitizeNonEmptyTransportPayloadText, sanitizeResponsesImagePayload, sanitizeTransportPayloadText, shouldNormalizeOpenAIResponsesToolCallId, sortPromptCacheToolsByName as sortTransportToolsByName, splitOpenAIFunctionCallPairing, stripCompletionMessagesToRoleContent, supportsAnthropicServerSideFallback, throwIfModelStreamAborted, transportAbortError, usesNativeOpenAICodexResponsesBackend, withOpenAIErrorResponseHook, withProviderAcceptanceObserver, withProviderResponseHook };
