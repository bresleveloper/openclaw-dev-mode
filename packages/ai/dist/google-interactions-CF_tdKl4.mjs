import "./src-BE-VYroz.mjs";
import { a as asRecord, c as readStringField, i as asOptionalRecord } from "./record-coerce-BgUo6bj4.mjs";
import { t as omitNullRequestHeaders } from "./request-headers-DJ4QrMC_.mjs";
import { t as AssistantMessageEventStream } from "./event-stream-Bf6cK7-d.mjs";
import { M as calculateCost, a as resolveAiTransportHeaderSentinels, r as getAiTransportHost } from "./host-BVnJhCP4.mjs";
import { a as streamFragmentError } from "./transport-utils-B1idNKZ-.mjs";
import { t as buildGuardedModelFetch } from "./host-policy-DCWNoGgl.mjs";
import { t as sanitizeSurrogates } from "./sanitize-unicode-B3kUqQ-q.mjs";
import { n as buildBaseOptions, w as stripSystemPromptCacheBoundary } from "./simple-options-DOqnKTYY.mjs";
import { E as parseJsonPreservingUnsafeIntegers, S as transportAbortError, _ as notifyProviderStreamOpened, g as notifyProviderHttpResponse, l as failTransportStream, p as iterateSseFrames, r as awaitProviderLifecycleCallback, v as parseTerminalToolCallArguments } from "./transport-stream-shared-D-9-tP6v.mjs";
import { n as getEnvApiKey } from "./env-api-keys-DlUbTgKq.mjs";
import { t as transformProviderMessages } from "./provider-transcript-transform-BDfvlyKv.mjs";
import { PROVIDER_MODEL_INPUT, resolveProviderContext } from "./provider-types.mjs";
import { t as createAssistantOutput } from "./assistant-output-sJvyWoEE.mjs";
import { a as googleToolParameters, o as mapGoogleToolArguments } from "./google-messages-CQNrXoL8.mjs";
import { n as createGoogleVideoPlaceholder, r as materializeGoogleVideoSlots, t as GOOGLE_VIDEO_SLOT_OMISSION } from "./google-video-slots-CzdrKzrO.mjs";
import { r as buildGoogleInteractionsSimpleThinking } from "./google-shared-C1JK0Sau.mjs";
// packages/ai/package.json
var version = "2026.11.13";
// packages/ai/src/providers/google-interactions-request.ts
let packageVersionMemo;
function resolveGoogleApiClientHeaders(params) {
	const hostHeaders = getAiTransportHost().resolveProviderRequestHeaders({
		provider: "google",
		api: "google-generative-ai",
		baseUrl: params.baseUrl,
		model: params.model
	});
	if (hostHeaders?.["x-goog-api-client"]) return hostHeaders;
	return {
		...hostHeaders,
		"x-goog-api-client": `openclaw/${packageVersionMemo ||= typeof process !== "undefined" && process.env?.OPENCLAW_VERSION || version}`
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
					text: sanitizeSurrogates(item.text)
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
/** Maps the shared tool-choice vocabulary (as GenerateContent does) to Interactions. */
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
	return {
		model: model.id,
		input: convertMessages({
			...model,
			input: options[PROVIDER_MODEL_INPUT] ?? model.input
		}, context, videoSlots),
		...context.systemPrompt ? { system_instruction: sanitizeSurrogates(stripSystemPromptCacheBoundary(context.systemPrompt)) } : {},
		...tools && tools.length > 0 ? { tools } : {},
		...Object.keys(generationConfig).length > 0 ? { generation_config: generationConfig } : {},
		store: false,
		stream: true
	};
}
// packages/ai/src/providers/google-interactions.ts
/**
* Gemini Interactions API adapter and lifecycle for OpenClaw.
* POST /v1beta/interactions
*/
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
function joinTextParts(value) {
	return Array.isArray(value) ? value.map((content) => readStringField(asOptionalRecord(content), "text") ?? "").join("") : "";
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
			const providerContext = (options?.[PROVIDER_MODEL_INPUT] ?? model.input).includes("video") ? await resolveProviderContext(context, options) : context;
			const videoSlots = /* @__PURE__ */ new Map();
			let body = buildGoogleInteractionsParams(model, providerContext, options, videoSlots);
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
			let baseUrl = (model.baseUrl || "https://generativelanguage.googleapis.com/v1beta").trim().replace(/\/+$/, "");
			if (/^https:\/\/generativelanguage\.googleapis\.com$/i.test(baseUrl)) baseUrl = "https://generativelanguage.googleapis.com/v1beta";
			const url = `${baseUrl}/interactions?alt=sse`;
			const googleClientHeaders = resolveGoogleApiClientHeaders({
				baseUrl,
				model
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
			logGoogleInteractionsDebug("request", {
				method: "POST",
				url,
				model: model.id,
				inputSteps: body.input.length,
				tools: body.tools?.length ?? 0
			});
			const response = await buildGuardedModelFetch({
				...model,
				baseUrl
			}, options?.timeoutMs, { sanitizeSse: true })(url, {
				method: "POST",
				headers: omitNullRequestHeaders(headers),
				body: JSON.stringify(body),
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
				const errorText = await response.text();
				logGoogleInteractionsDebug("request failed", { status: response.status });
				throw new Error(`Google Interactions API error HTTP ${response.status}: ${errorText}`);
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
			let latestUsage;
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
			let sawCompletion = false;
			for await (const { frame, terminated } of iterateSseFrames(reader.read.bind(reader))) {
				if (!terminated && !/[\r\n]$/.test(frame)) continue;
				const dataStr = frame.split(/\r\n|\r|\n/).filter((line) => line.startsWith("data:")).map((line) => line.slice(5)).join("\n").trim();
				if (!dataStr) continue;
				if (dataStr === "[DONE]") break;
				let event;
				try {
					event = asRecord(parseJsonPreservingUnsafeIntegers(dataStr));
				} catch (error) {
					throw streamFragmentError(error);
				}
				const eventType = event.event_type || event.type;
				logGoogleInteractionsDebug("stream event", { eventType: typeof eventType === "string" ? eventType : "unknown" });
				if (eventType === "error") {
					const providerError = asOptionalRecord(event.error);
					const message = readStringField(providerError, "message") ?? "Google Interactions stream failed";
					throw Object.assign(new Error(message), {
						code: readStringField(providerError, "code"),
						type: "google_interactions_stream_error"
					});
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
					latestUsage = asOptionalRecord(event.usage) ?? latestUsage;
					endCurrentBlock();
				} else if (eventType === "interaction.completed" || eventType === "interaction.complete") {
					sawCompletion = true;
					const interaction = asOptionalRecord(event.interaction) ?? event;
					const interactionUsage = asOptionalRecord(interaction.usage);
					const usage = interactionUsage ?? latestUsage ?? {};
					const promptTokens = Number(usage.total_input_tokens ?? 0);
					const cacheRead = Number(usage.total_cached_tokens ?? 0);
					const candidatesTokens = Number(usage.total_output_tokens ?? 0);
					const thoughtTokens = Number(usage.total_thought_tokens ?? 0);
					const toolUseTokens = Number(usage.total_tool_use_tokens ?? 0);
					const outputTokens = candidatesTokens + thoughtTokens;
					const totalTokens = Number(usage.total_tokens ?? promptTokens + outputTokens + toolUseTokens);
					const measured = typeof usage.total_input_tokens === "number" && typeof usage.total_output_tokens === "number";
					const contextPromptTokens = promptTokens + toolUseTokens;
					output.usage = {
						usageReport: { state: measured ? "available" : "unavailable" },
						input: Math.max(0, promptTokens - cacheRead) + toolUseTokens,
						output: outputTokens,
						cacheRead,
						cacheWrite: 0,
						cacheTelemetry: { state: "available" },
						contextUsage: interactionUsage && measured && promptTokens > 0 ? {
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
					if (model.cost) {
						calculateCost(model, output.usage);
						applyGoogleServiceTierPricing(output.usage.cost, response.headers.get("x-gemini-service-tier") ?? readStringField(interaction, "service_tier") ?? body.service_tier);
					}
					const status = typeof interaction.status === "string" ? interaction.status : "completed";
					if (status === "failed" || status === "cancelled" || status === "budget_exceeded") throw new Error(`Google Interactions API completed with status: ${status}`);
					if (status === "incomplete") output.stopReason = "length";
					else {
						const hasToolCalls = output.content.some((b) => b.type === "toolCall");
						output.stopReason = hasToolCalls ? "toolUse" : "stop";
					}
				}
			}
			endCurrentBlock();
			if (!sawCompletion) throw Object.assign(/* @__PURE__ */ new Error("Google Interactions stream ended before a terminal event"), {
				code: "STREAM_INCOMPLETE",
				type: "google_incomplete_stream"
			});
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
		...typeof record.topP === "number" ? { topP: record.topP } : {},
		...typeof record.seed === "number" ? { seed: record.seed } : {},
		thinking: buildGoogleInteractionsSimpleThinking(model, options),
		...toolChoice ? { toolChoice } : {},
		...videoMetadata !== void 0 ? { videoMetadata } : {}
	});
};
export { streamGoogleInteractions, streamSimpleGoogleInteractions };
