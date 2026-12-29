import { n as __exportAll } from "./rolldown-runtime-DYf_mQCB.mjs";
import "./src-CAe6nFaC.mjs";
import { r as asNonNegativeInteger } from "./number-coercion-6oMkiEUS.mjs";
import { t as omitNullRequestHeaders } from "./request-headers-C24egiHS.mjs";
import { a as asRecord, c as readStringField, i as asOptionalRecord } from "./record-coerce-zblOdUzZ.mjs";
import { n as getEnvApiKey } from "./env-api-keys-TTirlqMD.mjs";
import { L as applyProviderReportedUsageCost, R as calculateCost, a as resolveAiTransportHeaderSentinels, r as getAiTransportHost } from "./host-rNTtYA72.mjs";
import { PROVIDER_MODEL_INPUT, resolveProviderContext } from "./provider-types.mjs";
import { o as transformProviderMessages, t as createAssistantOutput } from "./assistant-output-Blcg61op.mjs";
import { r as resolveModelRequestTimeoutMs, t as buildGuardedModelFetch } from "./host-policy-DF61Oy5o.mjs";
import { T as transportAbortError, b as parseTerminalToolCallArguments, i as coalesceSseReadEvents, k as parseJsonPreservingUnsafeIntegers, l as decodeSseFrames, m as iterateSseEvents, r as awaitProviderLifecycleCallback, u as failTransportStream, v as notifyProviderHttpResponse, y as notifyProviderStreamOpened } from "./transport-stream-shared-DQu35HIO.mjs";
import { prepareFinalModelRequestJson } from "./internal/model-request-body.mjs";
import { a as streamFragmentError, r as readProviderErrorSnippet } from "./transport-utils-BkUZSROv.mjs";
import { t as AssistantMessageEventStream } from "./event-stream-CDR7Sa9j.mjs";
import { t as sanitizeSurrogates } from "./sanitize-unicode-BLMKjmov.mjs";
import { C as prepareSystemPrompt, n as buildBaseOptions } from "./simple-options-BE2zMpmG.mjs";
import { r as buildGoogleInteractionsSimpleThinking } from "./google-shared-Cv8v9LkY.mjs";
import { l as googleToolParameters, u as mapGoogleToolArguments } from "./google-messages-DSx3GJ0L.mjs";
import { n as createGoogleVideoPlaceholder, r as materializeGoogleVideoSlots, t as GOOGLE_VIDEO_SLOT_OMISSION } from "./google-video-slots-BsinkS_m.mjs";
// packages/ai/package.json
var version = "2026.12.22";
// packages/ai/src/providers/google-interactions-request.ts
let packageVersionMemo;
function resolveGoogleApiClientHeaders(params) {
	const hostHeaders = getAiTransportHost().resolveProviderRequestHeaders({
		provider: "google",
		api: "google-generative-ai",
		baseUrl: params.baseUrl,
		model: params.model
	});
	const version$1 = packageVersionMemo ||= typeof process !== "undefined" && process.env?.OPENCLAW_VERSION || version;
	return {
		...hostHeaders,
		"x-goog-api-client": hostHeaders?.["x-goog-api-client"] ?? `openclaw/${version$1}`,
		...params.perUserQuota ? { "User-Agent": `openclaw/${version$1}` } : {}
	};
}
function convertMessages(model, context, videoSlots) {
	const steps = [];
	const messages = transformProviderMessages(context.messages, model);
	for (const message of messages) {
		if (message.role === "user") {
			const sourceContent = message.content;
			const content = (typeof sourceContent === "string" ? [{
				type: "text",
				text: sourceContent
			}] : sourceContent).map((item) => {
				if (item.type === "text") return {
					type: "text",
					text: sanitizeSurrogates(item.text) || " "
				};
				if (item.type === "audio") return {
					type: "audio",
					mime_type: item.mimeType === "audio/wav" ? "audio/wav" : "audio/mp3",
					data: item.data
				};
				if (item.type === "video") return createGoogleVideoPlaceholder(item, videoSlots, {
					type: "text",
					text: GOOGLE_VIDEO_SLOT_OMISSION
				});
				return {
					type: "image",
					mime_type: item.mimeType,
					data: item.data
				};
			});
			steps.push({
				type: "user_input",
				content: content.length > 0 ? content : [{
					type: "text",
					text: " "
				}]
			});
			continue;
		}
		if (message.role === "toolResult") {
			steps.push({
				type: "function_result",
				call_id: message.toolCallId,
				name: message.toolName || "tool",
				result: message.content.map((item) => item.type === "image" ? {
					type: "image",
					mime_type: item.mimeType,
					data: item.data
				} : {
					type: "text",
					text: sanitizeSurrogates(item.text) || " "
				}),
				is_error: message.isError
			});
			continue;
		}
		if (message.stopReason === "error") continue;
		if (message.content.length === 1 && message.content[0]?.type === "text" && message.content[0].text.includes("[assistant turn failed before producing content]")) continue;
		let pendingText = [];
		const flushText = () => {
			if (pendingText.length === 0) return;
			steps.push({
				type: "model_output",
				content: [{
					type: "text",
					text: pendingText.join("\n\n")
				}]
			});
			pendingText = [];
		};
		for (const block of message.content) {
			if (block.type === "thinking") {
				flushText();
				if (block.thinkingSignature) steps.push({
					type: "thought",
					signature: block.thinkingSignature,
					...block.thinking.trim() ? { summary: [{
						type: "text",
						text: sanitizeSurrogates(block.thinking)
					}] } : {}
				});
				continue;
			}
			if (block.type === "text") {
				if (block.text.trim()) pendingText.push(sanitizeSurrogates(block.text));
				continue;
			}
			flushText();
			if (block.thoughtSignature && block.thoughtSignature !== "skip_thought_signature_validator" && !message.content.some((candidate) => candidate.type === "thinking")) steps.push({
				type: "thought",
				signature: block.thoughtSignature
			});
			steps.push({
				type: "function_call",
				id: block.id,
				name: block.name,
				arguments: mapGoogleToolArguments(context.tools, block.name, block.arguments, "encode")
			});
		}
		flushText();
	}
	return steps;
}
function normalizeGoogleInteractionsToolChoice(choice) {
	if (choice === "auto" || choice === "none" || choice === "any") return choice;
	if (choice === "required") return "any";
	const name = asRecord(asRecord(choice).function).name;
	return asRecord(choice).type === "function" && typeof name === "string" && name ? { allowed_tools: {
		mode: "any",
		tools: [name]
	} } : void 0;
}
function buildGoogleInteractionsParams(model, context, options = {}, videoSlots) {
	const generationConfig = {};
	if (options.temperature !== void 0) generationConfig.temperature = options.temperature;
	if (options.topP !== void 0) generationConfig.top_p = options.topP;
	if (options.seed !== void 0) generationConfig.seed = options.seed;
	if (options.maxTokens !== void 0) generationConfig.max_output_tokens = options.maxTokens;
	if (options.stop && options.stop.length > 0) generationConfig.stop_sequences = options.stop;
	if (options.thinking) {
		generationConfig.thinking_summaries = options.thinking.enabled ? "auto" : "none";
		const thinkingLevel = options.thinking.level ?? (options.thinking.enabled ? void 0 : buildGoogleInteractionsSimpleThinking(model, { reasoning: "off" }).level);
		if (thinkingLevel) generationConfig.thinking_level = thinkingLevel.toLowerCase();
	}
	if (options.toolChoice) generationConfig.tool_choice = options.toolChoice;
	const tools = context.tools?.map((tool) => ({
		type: "function",
		name: tool.name,
		description: tool.description || "",
		parameters: googleToolParameters(tool.parameters)
	}));
	if (options.streamFunctionCallArguments && tools?.length && options.toolChoice !== "none") generationConfig.stream_function_call_arguments = true;
	const input = convertMessages({
		...model,
		input: options[PROVIDER_MODEL_INPUT] ?? model.input
	}, context, videoSlots);
	const prompt = context.systemPrompt ? prepareSystemPrompt(context.systemPrompt, context.preparedSystemPrompt) : void 0;
	const relocation = prompt?.relocation;
	if (relocation) input.unshift({
		type: "user_input",
		content: [{
			type: "text",
			text: relocation.relocatable
		}]
	});
	return {
		model: model.id,
		input,
		...prompt ? { system_instruction: relocation?.remainingPrompt ?? prompt.instructions } : {},
		...tools && tools.length > 0 ? { tools } : {},
		...Object.keys(generationConfig).length > 0 ? { generation_config: generationConfig } : {},
		store: false,
		stream: true
	};
}
// packages/ai/src/providers/google-interactions.ts
var google_interactions_exports = /* @__PURE__ */ __exportAll({
	buildGooglePerUserQuotaRequest: () => buildGooglePerUserQuotaRequest,
	readGooglePlanErrorCode: () => readGooglePlanErrorCode,
	streamGoogleInteractions: () => streamGoogleInteractions,
	streamSimpleGoogleInteractions: () => streamSimpleGoogleInteractions
});
let toolCallCounter = 0;
function resolveGoogleInteractionsApiKey(model, options) {
	return options?.apiKey || getEnvApiKey(model.provider) || process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "";
}
function logGoogleInteractionsDebug(message, data) {
	getAiTransportHost().logDebug("google-interactions", () => ({
		message,
		data
	}));
}
function parseGoogleInteractionsSseFrame(frame, terminated) {
	if (!terminated && !/[\r\n]$/.test(frame)) return null;
	const data = frame.split(/\r\n|\r|\n/).filter((line) => line.startsWith("data:")).map((line) => line.slice(5)).join("\n").trim();
	if (!data || data === "[DONE]") return data === "[DONE]" ? "done" : null;
	let event;
	try {
		event = asRecord(parseJsonPreservingUnsafeIntegers(data));
	} catch (error) {
		throw streamFragmentError(error);
	}
	const eventType = event.event_type || event.type;
	logGoogleInteractionsDebug("stream event", { eventType: typeof eventType === "string" ? eventType : "unknown" });
	return {
		event,
		eventType,
		data
	};
}
function isGoogleInteractionsSseTextDelta(record) {
	if (!record || record === "done" || record.eventType !== "step.delta") return false;
	const delta = asOptionalRecord(record.event.delta);
	return delta?.type === "text" && typeof delta.text === "string";
}
function mergeGoogleInteractionsSseTextDeltas(previous, current) {
	const a = previous.event;
	const b = current.event;
	if (a.index !== b.index || a.step_index !== b.step_index || a.step_id !== b.step_id || a.content_index !== b.content_index || a.item_id !== b.item_id) return false;
	a.delta.text += b.delta.text;
	return true;
}
function joinTextParts(value) {
	return Array.isArray(value) ? value.map((content) => readStringField(asOptionalRecord(content), "text") ?? "").join("") : "";
}
function readInteractionModelObservation(wireEvent) {
	let interaction;
	try {
		interaction = asOptionalRecord(asOptionalRecord(JSON.parse(wireEvent))?.interaction);
	} catch {
		return;
	}
	if (!interaction) return;
	const { id, model } = interaction;
	if (id !== void 0 && typeof id !== "string" || model !== void 0 && typeof model !== "string") return;
	return {
		id: id?.trim() ? id : void 0,
		model: model?.trim() || void 0
	};
}
function isGoogleInteractionsRequestBody(value) {
	const record = asOptionalRecord(value);
	if (!record) return false;
	return typeof record.model === "string" && Array.isArray(record.input) && typeof record.store === "boolean" && typeof record.stream === "boolean";
}
function applyGoogleServiceTierPricing(cost, tier) {
	const multiplier = tier === "priority" ? 1.8 : tier === "flex" ? .5 : 1;
	if (multiplier === 1) return;
	cost.input *= multiplier;
	cost.output *= multiplier;
	cost.cacheRead *= multiplier;
	cost.cacheWrite *= multiplier;
	cost.total = cost.input + cost.output + cost.cacheRead + cost.cacheWrite;
}
function normalizeGoogleInteractionsBaseUrl(baseUrl) {
	const normalized = baseUrl.trim().replace(/\/+$/, "");
	return /^https:\/\/generativelanguage\.googleapis\.com$/i.test(normalized) ? "https://generativelanguage.googleapis.com/v1beta" : normalized;
}
function buildGooglePerUserQuotaRequest(params) {
	const { headers } = params;
	for (const name of Object.keys(headers)) if ([
		"x-goog-api-key",
		"x-goog-user-project",
		"dpop",
		"authorization",
		"content-type",
		"user-agent"
	].includes(name.toLowerCase())) delete headers[name];
	headers.Authorization = `Bearer ${params.accessToken}`;
	headers["Content-Type"] = "application/json";
	headers["User-Agent"] = params.userAgent;
	return {
		url: `${normalizeGoogleInteractionsBaseUrl(params.baseUrl)}/interactions:createPerUserQuota`,
		headers
	};
}
function readGooglePlanErrorCode(errorText, status, modelId) {
	if (status === 503 || status === 504) return "google_plan_unavailable";
	if (status === 403 && /\bpropagation of the new permission may take a few minutes\b/i.test(errorText) && !/ACCESS_TOKEN_SCOPE_INSUFFICIENT|insufficient authentication scopes|SERVICE_DISABLED|OAuth client is not authorized/i.test(errorText)) return "google_plan_permission_propagating";
	if (status !== 400 && status !== 429) return;
	let error;
	try {
		const json = errorText.trimStart();
		const parsed = parseJsonPreservingUnsafeIntegers(json.startsWith("{") || json.startsWith("[") ? json : /^data:\s*(.+)$/m.exec(json)?.[1] ?? json);
		const envelope = asOptionalRecord(Array.isArray(parsed) ? parsed[0] : parsed);
		error = asOptionalRecord(envelope?.error) ?? envelope;
	} catch {
		error = void 0;
	}
	if (status === 400) {
		const message = readStringField(error, "message");
		if (error?.code === "invalid_request" && message === `Model ${modelId} is not supported for per-user quota requests.`) return "google_plan_not_on_plan";
		if ((error?.code === "invalid_request" || error?.code === "failed_precondition" || error?.code === 400) && (message === "User location is not supported" || message === "User location is not supported for the API use.")) return "google_plan_region_unsupported";
		return;
	}
	let minuteQuota = false;
	let monthlyQuota = false;
	let zeroQuota = false;
	for (const value of Array.isArray(error?.details) ? error.details : []) {
		const detail = asOptionalRecord(value);
		let identifiers = [];
		if (detail?.["@type"] === "type.googleapis.com/google.rpc.QuotaFailure") identifiers = (Array.isArray(detail.violations) ? detail.violations : []).flatMap((violation) => {
			const quota = asOptionalRecord(violation);
			zeroQuota ||= quota?.quotaValue === 0 || quota?.quotaValue === "0";
			return [quota?.quotaId, quota?.quotaMetric];
		});
		else if (detail?.["@type"] === "type.googleapis.com/google.rpc.ErrorInfo") {
			const metadata = asOptionalRecord(detail.metadata);
			identifiers = [
				detail.reason,
				metadata?.quota_limit,
				metadata?.quota_metric
			];
		}
		for (const identifier of identifiers) {
			if (typeof identifier !== "string") continue;
			if (/month|per[_-]?30[_-]?days/i.test(identifier)) monthlyQuota = true;
			minuteQuota ||= /per[_-]?minute/i.test(identifier);
		}
	}
	if (zeroQuota) return "google_plan_not_on_plan";
	return monthlyQuota || !minuteQuota && /\bmonthly\b.*\b(?:allowance|limit)\b|\b(?:allowance|limit)\b.*\bmonthly\b|\bAI Ultra\b.*\ballowance\b/i.test(readStringField(error, "message") ?? errorText) ? "google_plan_allowance_exhausted" : void 0;
}
const streamGoogleInteractions = (model, context, options) => {
	const stream = new AssistantMessageEventStream();
	const output = createAssistantOutput(model, "google-interactions");
	(async () => {
		let reader;
		try {
			const host = getAiTransportHost();
			const unresolvedApiKey = resolveGoogleInteractionsApiKey(model, options);
			const apiKey = host.resolveSecretSentinel(unresolvedApiKey);
			if (!apiKey.trim()) throw new Error(`No API key for provider: ${model.provider}`);
			const providerInput = options?.[PROVIDER_MODEL_INPUT] ?? model.input;
			const providerContext = providerInput.includes("video") || providerInput.includes("audio") ? await resolveProviderContext(context, options) : context;
			const videoSlots = /* @__PURE__ */ new Map();
			let body = buildGoogleInteractionsParams(model, providerContext, options, videoSlots);
			const finalJson = prepareFinalModelRequestJson(options);
			const nextBody = await awaitProviderLifecycleCallback(options?.onPayload ? () => options.onPayload?.(body, model) : void 0, options?.signal);
			if (nextBody !== void 0) {
				if (!isGoogleInteractionsRequestBody(nextBody)) throw new Error("Google Interactions onPayload returned an invalid request body");
				body = nextBody;
			}
			const optionRecord = asRecord(options);
			const metadata = asRecord(optionRecord.videoMetadata ?? optionRecord.video_metadata);
			const processing = {};
			for (const [camel, snake] of [
				["startOffset", "start_offset"],
				["endOffset", "end_offset"],
				["fps", "fps"]
			]) {
				const value = metadata[camel] ?? metadata[snake];
				if (value !== void 0) processing[snake] = value;
			}
			materializeGoogleVideoSlots(body, videoSlots, (slot, video) => {
				Object.assign(slot, {
					type: "video",
					mime_type: video.mimeType,
					data: video.data,
					...Object.keys(processing).length > 0 ? { processing: {
						type: "static",
						...processing
					} } : {}
				});
			}, (part) => {
				if (part.type === "video") {
					Object.keys(part).forEach((key) => Reflect.deleteProperty(part, key));
					Object.assign(part, {
						type: "text",
						text: GOOGLE_VIDEO_SLOT_OMISSION
					});
				}
			});
			const baseUrl = normalizeGoogleInteractionsBaseUrl(model.baseUrl || "https://generativelanguage.googleapis.com/v1beta");
			const googleClientHeaders = resolveGoogleApiClientHeaders({
				baseUrl,
				model,
				perUserQuota: options?.perUserQuota
			});
			const headers = resolveAiTransportHeaderSentinels({
				"Content-Type": "application/json",
				"x-goog-api-key": apiKey,
				"Api-Revision": "2026-05-20",
				...googleClientHeaders,
				...model.headers,
				...options?.headers
			}) ?? {
				"Content-Type": "application/json",
				"x-goog-api-key": apiKey
			};
			const request = options?.perUserQuota ? buildGooglePerUserQuotaRequest({
				baseUrl,
				accessToken: apiKey,
				headers,
				userAgent: googleClientHeaders["User-Agent"] ?? null
			}) : {
				url: `${baseUrl}/interactions?alt=sse`,
				headers
			};
			const { url } = request;
			logGoogleInteractionsDebug("request", {
				method: "POST",
				url,
				model: model.id,
				inputSteps: body.input.length,
				tools: body.tools?.length ?? 0
			});
			const timeoutMs = options?.perUserQuota ? resolveModelRequestTimeoutMs(model, options?.timeoutMs) ?? 36e5 : options?.timeoutMs;
			const response = await buildGuardedModelFetch({
				...model,
				baseUrl
			}, timeoutMs, { sanitizeSse: true })(url, {
				method: "POST",
				headers: omitNullRequestHeaders(request.headers),
				body: finalJson ? await finalJson(JSON.stringify(body)) : JSON.stringify(body),
				signal: options?.signal
			});
			await notifyProviderHttpResponse({
				options,
				response,
				model
			});
			logGoogleInteractionsDebug("response", {
				status: response.status,
				statusText: response.statusText
			});
			if (!response.ok) {
				const errorText = await readProviderErrorSnippet(response, "Google Interactions API") ?? "";
				logGoogleInteractionsDebug("request failed", { status: response.status });
				const planErrorCode = options?.perUserQuota ? readGooglePlanErrorCode(errorText, response.status, model.id) : void 0;
				throw Object.assign(/* @__PURE__ */ new Error(`Google Interactions API error HTTP ${response.status}: ${errorText}`), {
					status: response.status,
					headers: response.headers,
					...planErrorCode ? {
						code: planErrorCode,
						...planErrorCode === "google_plan_allowance_exhausted" ? { type: "usage_limit_reached" } : {}
					} : {}
				});
			}
			if (!response.body) throw new Error("Google Interactions API returned empty response body");
			reader = response.body.getReader();
			await notifyProviderStreamOpened({
				options,
				cancelStream: () => reader?.cancel()
			});
			stream.push({
				type: "start",
				partial: output
			});
			let currentBlock = null;
			let currentBlockIndex = -1;
			let latestThoughtSignature;
			const usage = {};
			const updateUsage = (next) => {
				if (!next) return;
				for (const key of [
					"total_input_tokens",
					"total_output_tokens",
					"total_thought_tokens",
					"total_tool_use_tokens",
					"total_cached_tokens",
					"total_tokens"
				]) {
					const value = asNonNegativeInteger(next[key]);
					if (value === void 0 || usage[key] === value) continue;
					if (key !== "total_cached_tokens" && key !== "total_tokens") usage.total_tokens = void 0;
					usage[key] = value;
				}
			};
			const endCurrentBlock = () => {
				if (!currentBlock) return;
				if (currentBlock.type === "toolCall") {
					if (currentBlock.partialJson?.trim()) currentBlock.arguments = parseTerminalToolCallArguments(currentBlock.partialJson);
					currentBlock.arguments = mapGoogleToolArguments(providerContext.tools, currentBlock.name, currentBlock.arguments, "decode");
					delete currentBlock.partialJson;
					stream.push({
						type: "toolcall_end",
						contentIndex: currentBlockIndex,
						toolCall: currentBlock,
						partial: output
					});
				} else {
					if (currentBlock.type === "thinking") {
						if (!currentBlock.thinkingSignature && latestThoughtSignature) currentBlock.thinkingSignature = latestThoughtSignature;
						latestThoughtSignature = void 0;
					}
					stream.push({
						type: currentBlock.type === "text" ? "text_end" : "thinking_end",
						contentIndex: currentBlockIndex,
						content: currentBlock.type === "text" ? currentBlock.text : currentBlock.thinking,
						partial: output
					});
				}
				currentBlock = null;
			};
			const startTextBlock = (type, text = "") => {
				endCurrentBlock();
				currentBlockIndex = output.content.length;
				const block = type === "text" ? {
					type,
					text
				} : {
					type,
					thinking: text,
					...latestThoughtSignature ? { thinkingSignature: latestThoughtSignature } : {}
				};
				output.content.push(block);
				stream.push({
					type: type === "text" ? "text_start" : "thinking_start",
					contentIndex: currentBlockIndex,
					partial: output
				});
				if (text) stream.push({
					type: type === "text" ? "text_delta" : "thinking_delta",
					contentIndex: currentBlockIndex,
					delta: text,
					partial: output
				});
				return block;
			};
			const appendTextDelta = (type, text) => {
				if (!text) return;
				const block = currentBlock?.type === type ? currentBlock : startTextBlock(type);
				currentBlock = block;
				if (block.type === "text") block.text += text;
				else block.thinking += text;
				stream.push({
					type: type === "text" ? "text_delta" : "thinking_delta",
					contentIndex: currentBlockIndex,
					delta: text,
					partial: output
				});
			};
			const startToolCallBlock = (source, args = {}) => {
				endCurrentBlock();
				currentBlockIndex = output.content.length;
				const name = readStringField(source, "name") ?? "tool";
				const toolCall = {
					type: "toolCall",
					id: readStringField(source, "id") ?? `${name}_${Date.now()}_${++toolCallCounter}`,
					name,
					arguments: args,
					partialJson: Object.keys(args).length > 0 ? JSON.stringify(args) : ""
				};
				output.content.push(toolCall);
				stream.push({
					type: "toolcall_start",
					contentIndex: currentBlockIndex,
					partial: output
				});
				return toolCall;
			};
			let sawCreation = false;
			let sawCompletion = false;
			let ambiguousInteraction = false;
			let creationModel;
			let completionModel;
			const events = coalesceSseReadEvents(decodeSseFrames(parseGoogleInteractionsSseFrame), isGoogleInteractionsSseTextDelta, mergeGoogleInteractionsSseTextDeltas);
			for await (const record of iterateSseEvents(reader.read.bind(reader), events)) {
				if (!record) continue;
				if (record === "done") break;
				const { event, eventType, data: dataStr } = record;
				if (eventType === "error") {
					const providerError = asOptionalRecord(event.error);
					const message = readStringField(providerError, "message") ?? "Google Interactions stream failed";
					throw Object.assign(new Error(message), {
						code: readStringField(providerError, "code"),
						type: "google_interactions_stream_error"
					});
				} else if (eventType === "interaction.created") {
					ambiguousInteraction ||= sawCreation || sawCompletion;
					sawCreation = true;
					creationModel = readInteractionModelObservation(dataStr);
				} else if (eventType === "step.delta") {
					const delta = asOptionalRecord(event.delta);
					const deltaType = delta?.type;
					if (deltaType === "text") appendTextDelta("text", readStringField(delta, "text") ?? "");
					else if (deltaType === "thought" || deltaType === "thought_summary" || deltaType === "raw_thought") {
						let thinkingText = "";
						if (typeof delta?.text === "string") thinkingText = delta.text;
						else if (typeof delta?.content === "string") thinkingText = delta.content;
						else if (Array.isArray(delta?.content)) thinkingText = joinTextParts(delta.content);
						else thinkingText = readStringField(asOptionalRecord(delta?.content), "text") ?? "";
						appendTextDelta("thinking", thinkingText);
					} else if (deltaType === "thought_signature" || delta && typeof delta.signature === "string" && !delta.text) {
						const signature = readStringField(delta, "signature") ?? "";
						if (signature) {
							latestThoughtSignature = signature;
							if (currentBlock?.type === "thinking") currentBlock.thinkingSignature = signature;
							else {
								const lastThinking = output.content.findLast((block) => block.type === "thinking");
								if (lastThinking && !lastThinking.thinkingSignature) lastThinking.thinkingSignature = signature;
								else if (!lastThinking) output.content.push({
									type: "thinking",
									thinking: "",
									thinkingSignature: signature
								});
							}
						}
					} else if (deltaType === "arguments" || deltaType === "arguments_delta") {
						const argText = readStringField(delta, "arguments") ?? readStringField(delta, "text") ?? "";
						if (currentBlock?.type !== "toolCall") currentBlock = startToolCallBlock(delta);
						const streamedToolName = readStringField(delta, "name");
						if (streamedToolName && (!currentBlock.name || currentBlock.name === "tool")) currentBlock.name = streamedToolName;
						const streamedToolCallId = readStringField(delta, "id");
						if (streamedToolCallId) currentBlock.id = streamedToolCallId;
						currentBlock.partialJson = (currentBlock.partialJson ?? "") + argText;
						stream.push({
							type: "toolcall_delta",
							contentIndex: currentBlockIndex,
							delta: argText,
							partial: output
						});
					}
				} else if (eventType === "step.start") {
					const step = asOptionalRecord(event.step);
					if (step?.type === "thought") {
						const stepSignature = readStringField(step, "signature");
						if (stepSignature) latestThoughtSignature = stepSignature;
						const initialThinking = joinTextParts(step.summary);
						if (currentBlock?.type !== "thinking") currentBlock = startTextBlock("thinking", initialThinking);
					} else if (step?.type === "model_output") currentBlock = startTextBlock("text", joinTextParts(step.content));
					else if (step?.type === "function_call") currentBlock = startToolCallBlock(step, asRecord(step.arguments));
				} else if (eventType === "step.stop") {
					updateUsage(asOptionalRecord(event.usage));
					endCurrentBlock();
				} else if (eventType === "interaction.completed" || eventType === "interaction.complete") {
					ambiguousInteraction ||= sawCompletion;
					sawCompletion = true;
					completionModel = readInteractionModelObservation(dataStr);
					const interaction = asOptionalRecord(event.interaction) ?? event;
					const interactionUsage = asOptionalRecord(interaction.usage);
					updateUsage(interactionUsage);
					const promptTokens = usage.total_input_tokens ?? 0;
					const cacheRead = usage.total_cached_tokens ?? 0;
					const candidatesTokens = usage.total_output_tokens ?? 0;
					const thoughtTokens = usage.total_thought_tokens ?? 0;
					const toolUseTokens = usage.total_tool_use_tokens ?? 0;
					const outputTokens = candidatesTokens + thoughtTokens;
					const totalTokens = usage.total_tokens ?? promptTokens + outputTokens + toolUseTokens;
					const measured = typeof usage.total_input_tokens === "number" && typeof usage.total_output_tokens === "number";
					const contextPromptTokens = promptTokens + toolUseTokens;
					output.usage = {
						usageReport: { state: measured ? "available" : "unavailable" },
						input: Math.max(0, promptTokens - cacheRead) + toolUseTokens,
						output: outputTokens,
						cacheRead,
						cacheWrite: 0,
						cacheTelemetry: { state: usage.total_cached_tokens === void 0 ? "unavailable" : "available" },
						contextUsage: asNonNegativeInteger(interactionUsage?.total_input_tokens) !== void 0 && asNonNegativeInteger(interactionUsage?.total_output_tokens) !== void 0 && promptTokens > 0 ? {
							state: "available",
							promptTokens: contextPromptTokens,
							totalTokens: contextPromptTokens + outputTokens
						} : { state: "unavailable" },
						totalTokens,
						cost: {
							input: 0,
							output: 0,
							cacheRead: 0,
							cacheWrite: 0,
							total: 0
						}
					};
					if (options?.perUserQuota) applyProviderReportedUsageCost(output.usage, 0);
					else if (model.cost) {
						calculateCost(model, output.usage);
						applyGoogleServiceTierPricing(output.usage.cost, response.headers.get("x-gemini-service-tier") ?? readStringField(interaction, "service_tier") ?? body.service_tier);
					}
					const status = typeof interaction.status === "string" ? interaction.status : "completed";
					if (status === "incomplete") output.stopReason = "length";
					else if (status === "completed" || status === "requires_action") {
						const hasToolCalls = output.content.some((b) => b.type === "toolCall");
						output.stopReason = hasToolCalls ? "toolUse" : "stop";
					} else throw new Error(`Google Interactions API completed with status: ${status}`);
				}
			}
			endCurrentBlock();
			if (!sawCompletion) throw Object.assign(/* @__PURE__ */ new Error("Google Interactions stream ended before a terminal event"), {
				code: "STREAM_INCOMPLETE",
				type: "google_incomplete_stream"
			});
			if (!ambiguousInteraction && completionModel && (!sawCreation || creationModel && creationModel.id === completionModel.id)) {
				const created = creationModel?.model;
				const completed = completionModel.model;
				const reported = completed ?? created;
				if (reported && (created === completed || completionModel.id && (!created || !completed))) output.responseModel = reported;
			}
			if (latestThoughtSignature) {
				for (const block of output.content) if (block.type === "thinking" && !block.thinkingSignature) block.thinkingSignature = latestThoughtSignature;
			}
			if (output.stopReason === "aborted" || output.stopReason === "error") throw new Error("An unknown error occurred");
			stream.push({
				type: "done",
				reason: output.stopReason,
				message: output
			});
			stream.end();
		} catch (error) {
			const failure = options?.signal?.aborted ? transportAbortError(options.signal) : error;
			for (const block of output.content) if (block.type === "toolCall") delete block.partialJson;
			failTransportStream({
				stream,
				output,
				signal: options?.signal,
				error: failure
			});
		} finally {
			if (reader) {
				const cancellation = reader.cancel().catch(() => void 0);
				reader.releaseLock();
				getAiTransportHost().observePendingProviderWork?.(cancellation);
			}
		}
	})();
	return stream;
};
const streamSimpleGoogleInteractions = (model, context, options) => {
	const apiKey = resolveGoogleInteractionsApiKey(model, options);
	if (!apiKey) throw new Error(`No API key for provider: ${model.provider}`);
	const base = buildBaseOptions(model, options, apiKey);
	const record = asRecord(options);
	const toolChoice = normalizeGoogleInteractionsToolChoice(record.toolChoice);
	const videoMetadata = record.videoMetadata ?? record.video_metadata;
	return streamGoogleInteractions(model, context, {
		...base,
		...typeof record.perUserQuota === "boolean" ? { perUserQuota: record.perUserQuota } : {},
		...typeof record.streamFunctionCallArguments === "boolean" ? { streamFunctionCallArguments: record.streamFunctionCallArguments } : {},
		...typeof record.topP === "number" ? { topP: record.topP } : {},
		...typeof record.seed === "number" ? { seed: record.seed } : {},
		thinking: buildGoogleInteractionsSimpleThinking(model, options),
		...toolChoice ? { toolChoice } : {},
		...videoMetadata !== void 0 ? { videoMetadata } : {}
	});
};
export { google_interactions_exports as n, readGooglePlanErrorCode as r, buildGooglePerUserQuotaRequest as t };
