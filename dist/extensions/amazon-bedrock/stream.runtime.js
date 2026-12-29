import { createBedrockStreamClient, getConfiguredBedrockRegion } from "./bedrock-client.js";
import { formatBedrockError, readBedrockRejectedEarlierItem } from "./bedrock-error.js";
import { n as resolveBedrockCacheRetention, r as resolveBedrockPromptCachePolicy, t as resolveBedrockCachePoint } from "./.setup/bedrock-options-aiKIUHlb.mjs";
import { buildBedrockSystemPrompt } from "./prompt-cache.runtime.js";
import { n as isAmazonErgoModel, o as resolveBedrockThinkingProfile, s as supportsBedrockNativeMaxEffort } from "./.setup/thinking-policy-DtGM_bYF.mjs";
import { AssistantMessageEventStream, adjustMaxTokensForThinking, buildBaseOptions, calculateCost, clampReasoning, createToolArgumentPreviewSchedule, hasRuntimeContextMarker, parseStreamingJson, sanitizeSurrogates, transformMessages } from "openclaw/plugin-sdk/llm";
import { bindsClaudeThinkingPrefix, requiresClaudeMandatoryAdaptiveThinking, resolveClaudeFable5ModelIdentity, resolveClaudeModelIdentity, resolveClaudeOpus5ModelIdentity, resolveClaudeSonnet5ModelIdentity, supportsClaudeAdaptiveThinking, supportsClaudeNativeXhighEffort, usesClaude5RequestContract } from "openclaw/plugin-sdk/provider-model-shared";
import { applyAnthropicRefusal, applyAnthropicThinkingBindingControls, createDeferredEventBuffer, notifyLlmRequestActivity } from "openclaw/plugin-sdk/provider-stream-shared";
import { applyProviderPayloadHook, buildAssistantMessage, coerceTransportToolCallArguments, createEmptyTransportUsage, describeToolResultMediaPlaceholder, failTransportStream, finalizeTerminalToolCallArguments, notifyProviderHttpMetadata, sortPromptCacheToolsByName } from "openclaw/plugin-sdk/provider-transport-runtime";
import { asOptionalRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
import { CacheTTL, ConversationRole, ConverseStreamCommand, ImageFormat, StopReason, ToolResultStatus } from "@aws-sdk/client-bedrock-runtime";
import { expectDefined } from "openclaw/plugin-sdk/expect-runtime";
import { canonicalizeBase64 } from "openclaw/plugin-sdk/media-runtime";
// extensions/amazon-bedrock/stream.runtime.ts
function readBedrockStopDetails(fields) {
	const record = asOptionalRecord(fields);
	return record?.stop_details ?? record?.stopDetails;
}
function normalizeAdaptiveClaudeToolChoice(toolChoice) {
	if (toolChoice === "any" || typeof toolChoice === "object" && toolChoice?.type === "tool") return "auto";
	return toolChoice;
}
const OPENCLAW_FALLBACK_MODEL_MAX_TOKENS = /* @__PURE__ */ new Set([
	4096,
	8192,
	16384
]);
function resolveAdaptiveBedrockMaxTokens(model, baseMaxTokens) {
	if (baseMaxTokens !== void 0) return baseMaxTokens;
	return OPENCLAW_FALLBACK_MODEL_MAX_TOKENS.has(model.maxTokens) ? void 0 : model.maxTokens;
}
function streamBedrock(model, context, options = {}, transport) {
	const stream = new AssistantMessageEventStream();
	(async () => {
		const output = buildAssistantMessage({
			model: {
				api: "bedrock-converse-stream",
				provider: model.provider,
				id: model.id
			},
			content: [],
			usage: {
				...createEmptyTransportUsage(),
				contextUsage: { state: "unavailable" }
			},
			stopReason: "stop"
		});
		const blocks = output.content;
		const fable5 = resolveClaudeFable5ModelIdentity(model) !== void 0;
		const refusalBuffer = usesClaude5RequestContract(model) ? createDeferredEventBuffer(stream) : void 0;
		const eventSink = refusalBuffer ?? stream;
		const toolArgumentPreviewSchedules = /* @__PURE__ */ new WeakMap();
		const redactedReasoningChunks = /* @__PURE__ */ new Map();
		const pendingToolCallEnds = [];
		function handleContentBlockStart(event) {
			const index = event.contentBlockIndex;
			const start = event.start;
			if (start?.toolUse) {
				const block = {
					type: "toolCall",
					id: start.toolUse.toolUseId || "",
					name: start.toolUse.name || "",
					arguments: {},
					partialJson: "",
					index
				};
				toolArgumentPreviewSchedules.set(block, createToolArgumentPreviewSchedule());
				output.content.push(block);
				eventSink.push({
					type: "toolcall_start",
					contentIndex: blocks.length - 1,
					partial: output
				});
			}
		}
		function handleContentBlockDelta(event) {
			const contentBlockIndex = event.contentBlockIndex;
			const delta = event.delta;
			let index = blocks.findIndex((b) => b.index === contentBlockIndex);
			let block = blocks[index];
			if (delta?.text !== void 0) {
				if (!block) {
					const newBlock = {
						type: "text",
						text: "",
						index: contentBlockIndex
					};
					output.content.push(newBlock);
					index = blocks.length - 1;
					block = newBlock;
					eventSink.push({
						type: "text_start",
						contentIndex: index,
						partial: output
					});
				}
				if (block.type === "text") {
					block.text += delta.text;
					eventSink.push({
						type: "text_delta",
						contentIndex: index,
						delta: delta.text,
						partial: output
					});
				}
			} else if (delta?.toolUse && block?.type === "toolCall") {
				block.partialJson = (block.partialJson || "") + (delta.toolUse.input || "");
				if (toolArgumentPreviewSchedules.get(block)?.(block.partialJson.length)) block.arguments = parseStreamingJson(block.partialJson);
				eventSink.push({
					type: "toolcall_delta",
					contentIndex: index,
					delta: delta.toolUse.input || "",
					partial: output
				});
			} else if (delta?.reasoningContent) {
				if (!block) {
					block = {
						type: "thinking",
						thinking: "",
						thinkingSignature: "",
						index: contentBlockIndex
					};
					output.content.push(block);
					index = blocks.length - 1;
					eventSink.push({
						type: "thinking_start",
						contentIndex: index,
						partial: output
					});
				}
				if (block.type === "thinking") {
					if (delta.reasoningContent.text) {
						block.thinking += delta.reasoningContent.text;
						eventSink.push({
							type: "thinking_delta",
							contentIndex: index,
							delta: delta.reasoningContent.text,
							partial: output
						});
					}
					if (delta.reasoningContent.signature) block.thinkingSignature = (block.thinkingSignature || "") + delta.reasoningContent.signature;
					if (delta.reasoningContent.redactedContent) {
						const chunks = redactedReasoningChunks.get(contentBlockIndex);
						if (chunks) chunks.push(delta.reasoningContent.redactedContent);
						else redactedReasoningChunks.set(contentBlockIndex, [delta.reasoningContent.redactedContent]);
						block.thinking = "[Reasoning redacted]";
						block.redacted = true;
					}
				}
			}
		}
		function handleMetadata(event) {
			if (event.usage) {
				output.usage.input = event.usage.inputTokens || 0;
				output.usage.output = event.usage.outputTokens || 0;
				output.usage.cacheRead = event.usage.cacheReadInputTokens || 0;
				output.usage.cacheWrite = event.usage.cacheWriteInputTokens || 0;
				const promptTokens = output.usage.input + output.usage.cacheRead + output.usage.cacheWrite;
				output.usage.totalTokens = Math.max(event.usage.totalTokens || 0, promptTokens + output.usage.output);
				output.usage.contextUsage = {
					state: "available",
					promptTokens,
					totalTokens: promptTokens + output.usage.output
				};
				const cacheWrites = {};
				for (const detail of event.usage.cacheDetails ?? []) {
					const key = detail.ttl === CacheTTL.ONE_HOUR ? "cacheWrite1h" : detail.ttl === CacheTTL.FIVE_MINUTES ? "cacheWrite5m" : void 0;
					if (key && detail.inputTokens !== void 0) cacheWrites[key] = (cacheWrites[key] ?? 0) + detail.inputTokens;
				}
				Object.assign(output.usage, cacheWrites);
				calculateCost(model, output.usage);
			}
		}
		function handleContentBlockStop(event) {
			const index = blocks.findIndex((b) => b.index === event.contentBlockIndex);
			const block = blocks[index];
			if (!block) return;
			switch (block.type) {
				case "text":
					delete block.index;
					eventSink.push({
						type: "text_end",
						contentIndex: index,
						content: block.text,
						partial: output
					});
					break;
				case "thinking":
					delete block.index;
					if (block.redacted) {
						const chunks = redactedReasoningChunks.get(event.contentBlockIndex);
						if (chunks) {
							let opaqueReasoning = "";
							for (const chunk of chunks) for (const byte of chunk) opaqueReasoning += String.fromCharCode(byte);
							block.thinkingSignature = btoa(opaqueReasoning);
							redactedReasoningChunks.delete(event.contentBlockIndex);
						}
					}
					eventSink.push({
						type: "thinking_end",
						contentIndex: index,
						content: block.thinking,
						partial: output
					});
					break;
				case "toolCall":
					delete block.index;
					pendingToolCallEnds.push({
						block,
						contentIndex: index
					});
			}
		}
		function flushPendingBedrockToolCalls() {
			if (blocks.some((block) => block.type === "toolCall" && block.index !== void 0)) throw new Error("Provider completed stream with an incomplete tool call");
			finalizeTerminalToolCallArguments(pendingToolCallEnds.map(({ block }) => block), (block) => block.partialJson && block.partialJson.length > 0 ? block.partialJson : block.arguments);
			for (const toolCall of pendingToolCallEnds) {
				delete toolCall.block.partialJson;
				eventSink.push({
					type: "toolcall_end",
					contentIndex: toolCall.contentIndex,
					toolCall: toolCall.block,
					partial: output
				});
			}
		}
		let client;
		let sentMessages = 0;
		try {
			options.signal?.throwIfAborted();
			client = await createBedrockStreamClient(model, options, transport);
			const cachePolicy = resolveBedrockPromptCachePolicy(model);
			const cacheRetention = resolveBedrockCacheRetention(cachePolicy, options, transport ? void 0 : model);
			const cachePoint = resolveBedrockCachePoint(cachePolicy, cacheRetention);
			const additionalModelRequestFields = buildAdditionalModelRequestFields(model, options);
			const sendsAdaptiveThinking = asOptionalRecord(asOptionalRecord(additionalModelRequestFields)?.thinking)?.type === "adaptive";
			const toolConfig = convertToolConfig(context.tools, fable5 || sendsAdaptiveThinking ? normalizeAdaptiveClaudeToolChoice(options.toolChoice) : options.toolChoice);
			let commandInput = {
				modelId: model.id,
				messages: convertMessages(context, model, cachePoint, toolConfig !== void 0),
				system: buildBedrockSystemPrompt(context.systemPrompt, cacheRetention, cachePoint),
				inferenceConfig: {
					...options.maxTokens !== void 0 && { maxTokens: options.maxTokens },
					...options.temperature !== void 0 && !sendsAdaptiveThinking && model.id !== "us.xai.grok-4.6" && model.id !== "global.xai.grok-4.6" && { temperature: options.temperature }
				},
				toolConfig,
				additionalModelRequestFields,
				...usesClaude5RequestContract(model) ? { additionalModelResponseFieldPaths: ["/stop_details"] } : {},
				...options.requestMetadata !== void 0 && { requestMetadata: options.requestMetadata }
			};
			commandInput = await applyProviderPayloadHook(options, commandInput, model);
			sentMessages = commandInput.messages?.length ?? 0;
			const command = new ConverseStreamCommand(commandInput);
			const response = await client.send(command, { abortSignal: options.signal });
			const responseIterator = response.stream[Symbol.asyncIterator]();
			if (response.$metadata.httpStatusCode !== void 0) {
				const responseHeaders = {};
				if (response.$metadata.requestId) responseHeaders["x-amzn-requestid"] = response.$metadata.requestId;
				await notifyProviderHttpMetadata({
					options,
					response: {
						status: response.$metadata.httpStatusCode,
						headers: responseHeaders
					},
					model,
					cancelStream: async () => {
						await responseIterator.return?.();
					}
				});
			}
			let sawMessageStop = false;
			for await (const item of { [Symbol.asyncIterator]: () => responseIterator }) {
				notifyLlmRequestActivity(options.signal);
				if (item.messageStart) {
					if (item.messageStart.role !== ConversationRole.ASSISTANT) throw new Error("Unexpected assistant message start but got user message start instead");
					eventSink.push({
						type: "start",
						partial: output
					});
				} else if (item.contentBlockStart) handleContentBlockStart(item.contentBlockStart);
				else if (item.contentBlockDelta) handleContentBlockDelta(item.contentBlockDelta);
				else if (item.contentBlockStop) handleContentBlockStop(item.contentBlockStop);
				else if (item.messageStop) {
					sawMessageStop = true;
					if (item.messageStop.stopReason === "refusal") applyAnthropicRefusal(output, readBedrockStopDetails(item.messageStop.additionalModelResponseFields), model.provider);
					else {
						const reason = item.messageStop.stopReason;
						switch (reason) {
							case StopReason.END_TURN:
							case StopReason.STOP_SEQUENCE:
								output.stopReason = "stop";
								break;
							case StopReason.MAX_TOKENS:
							case StopReason.MODEL_CONTEXT_WINDOW_EXCEEDED:
								output.stopReason = "length";
								break;
							case StopReason.TOOL_USE:
								output.stopReason = "toolUse";
								break;
							default:
								output.stopReason = "error";
								if (reason) output.errorMessage = reason;
						}
					}
				} else if (item.metadata) handleMetadata(item.metadata);
				else if (item.internalServerException) throw item.internalServerException;
				else if (item.modelStreamErrorException) throw item.modelStreamErrorException;
				else if (item.validationException) throw item.validationException;
				else if (item.throttlingException) throw item.throttlingException;
				else if (item.serviceUnavailableException) throw item.serviceUnavailableException;
			}
			if (!sawMessageStop) throw new Error("Bedrock stream ended before messageStop");
			if (options.signal?.aborted) throw new Error("Request was aborted");
			if (output.stopReason === "error" || output.stopReason === "aborted") throw new Error(output.errorMessage ?? "An unknown error occurred");
			for (const block of blocks) if (block.index !== void 0 && block.type !== "toolCall") handleContentBlockStop({ contentBlockIndex: block.index });
			flushPendingBedrockToolCalls();
			refusalBuffer?.flush();
			stream.push({
				type: "done",
				reason: output.stopReason,
				message: output
			});
			stream.end();
		} catch (error) {
			failTransportStream({
				stream,
				output,
				signal: options.signal,
				error,
				cleanup: () => {
					output.content = output.content.filter((block) => block.type !== "toolCall");
					for (const block of output.content) delete block.index;
					if (refusalBuffer) {
						refusalBuffer.discard();
						output.content = [];
					}
					output.errorMessage = formatBedrockError(error);
					const rejectedEarlierItem = output.stopReason === "error" ? readBedrockRejectedEarlierItem(output.errorMessage, sentMessages) : void 0;
					if (rejectedEarlierItem) output.rejectedEarlierItem = rejectedEarlierItem;
				}
			});
		} finally {
			client?.destroy();
		}
	})();
	return stream;
}
const streamSimpleBedrock = (model, context, options) => streamSimpleBedrockWithTransport(model, context, options);
function createConverseStreamFn(transport) {
	return (model, context, options) => {
		if (model.api !== "bedrock-converse-stream") throw new Error("Converse transport requires the bedrock-converse-stream API");
		return streamSimpleBedrockWithTransport(model, context, options, transport);
	};
}
function streamSimpleBedrockWithTransport(model, context, options, transport) {
	return streamBedrock(model, context, resolveBedrockOptions(model, options), transport);
}
function resolveBedrockOptions(model, options) {
	const base = {
		...options,
		...buildBaseOptions(model, options, void 0)
	};
	if (requiresMandatoryAdaptiveThinking(model)) {
		base.maxTokens = resolveAdaptiveBedrockMaxTokens(model, base.maxTokens);
		base.reasoning = options?.reasoning;
		base.thinkingBudgets = options?.thinkingBudgets;
		return base;
	}
	if (!options?.reasoning || options.reasoning === "off") {
		base.reasoning = options?.reasoning === "off" ? "off" : resolveClaudeOpus5ModelIdentity(model) !== void 0 ? "high" : void 0;
		if (base.reasoning === "high" || supportsAdaptiveThinking(model)) base.maxTokens = resolveAdaptiveBedrockMaxTokens(model, base.maxTokens);
		return base;
	}
	base.reasoning = options.reasoning;
	base.thinkingBudgets = options.thinkingBudgets;
	if (isAnthropicClaudeModel(model)) {
		if (supportsAdaptiveThinking(model)) base.maxTokens = resolveAdaptiveBedrockMaxTokens(model, base.maxTokens);
		else {
			const adjusted = adjustMaxTokensForThinking(base.maxTokens, model.maxTokens, options.reasoning, options.thinkingBudgets);
			base.maxTokens = adjusted.maxTokens;
			if (adjusted.thinkingBudget < 1024) base.reasoning = "off";
			else base.thinkingBudgets = {
				...options.thinkingBudgets,
				[clampReasoning(options.reasoning)]: adjusted.thinkingBudget
			};
		}
	}
	return base;
}
function isClaudeMythosPreviewModelId(modelId) {
	return /(?:^|-)claude-mythos-preview(?=$|[^a-z0-9])/.test(modelId?.trim().toLowerCase().replace(/[\s_.:]+/g, "-") ?? "");
}
function supportsAdaptiveThinking(model) {
	return supportsClaudeAdaptiveThinking(model) || isClaudeMythosPreviewModelId(resolveClaudeModelIdentity(model));
}
function requiresMandatoryAdaptiveThinking(model) {
	return requiresClaudeMandatoryAdaptiveThinking(model) || isClaudeMythosPreviewModelId(resolveClaudeModelIdentity(model)) || resolveClaudeSonnet5ModelIdentity(model) !== void 0;
}
function resolveMandatoryAdaptiveDefault(model) {
	const defaultLevel = resolveBedrockThinkingProfile({
		provider: model.provider,
		modelId: model.id,
		params: model.params
	}).defaultLevel;
	switch (defaultLevel) {
		case "minimal":
		case "low":
		case "medium":
		case "high":
		case "xhigh":
		case "max": return defaultLevel;
		default: return "high";
	}
}
function supportsNativeXhighEffort(model) {
	return supportsClaudeNativeXhighEffort(model);
}
function supportsNativeMaxEffort(model) {
	return supportsBedrockNativeMaxEffort(model.id, model.params);
}
function mapThinkingLevelToEffort(model, level) {
	const mapped = level ? model.thinkingLevelMap?.[level] : void 0;
	if (typeof mapped === "string") return mapped;
	if ((level === "xhigh" || level === "max") && mapped === null) return "high";
	switch (level) {
		case "minimal":
		case "low": return "low";
		case "medium": return "medium";
		case "high": return "high";
		case "xhigh": return supportsNativeXhighEffort(model) ? "xhigh" : "high";
		case "max": return supportsNativeMaxEffort(model) ? "max" : "high";
		default: return "high";
	}
}
function isAnthropicClaudeModel(model) {
	if (resolveClaudeModelIdentity(model).startsWith("claude-")) return true;
	const id = model.id.toLowerCase();
	const name = model.name.toLowerCase();
	return id.includes("anthropic.claude") || id.includes("anthropic/claude") || name.includes("anthropic.claude") || name.includes("anthropic/claude") || name.includes("claude");
}
function normalizeToolCallId(id) {
	return id.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 64);
}
function convertTextImageContent(blocks, skipEmptyImages) {
	const content = [];
	for (const block of blocks) {
		if (block.type === "text") {
			content.push({ text: sanitizeSurrogates(block.text) });
			continue;
		}
		if (block.type === "image" && (!skipEmptyImages || describeToolResultMediaPlaceholder([block]))) content.push({ image: createImageBlock(block.mimeType, block.data) });
	}
	return content;
}
function createBedrockToolResultContent(message) {
	const content = convertTextImageContent(message.content, true);
	if (content.length === 0) content.push({ text: describeToolResultMediaPlaceholder(message.content) ?? "(no output)" });
	return content;
}
function createBedrockToolResult(message) {
	return { toolResult: {
		toolUseId: message.toolCallId,
		content: createBedrockToolResultContent(message),
		status: message.isError ? ToolResultStatus.ERROR : ToolResultStatus.SUCCESS
	} };
}
function formatToolCallReplayText(call) {
	const args = JSON.stringify(coerceTransportToolCallArguments(call.arguments));
	return `[Assistant tool call]: ${call.name}(${args})`;
}
function formatToolResultReplayHeader(message) {
	return `[Tool result: ${message.toolName}${message.isError ? " (error)" : ""}]:`;
}
function convertMessages(context, model, cachePoint, includeToolBlocks) {
	const result = [];
	let firstVolatileMessageIndex;
	const transformedMessages = transformMessages(context.messages, model, normalizeToolCallId);
	for (let i = 0; i < transformedMessages.length; i++) {
		const m = expectDefined(transformedMessages[i], "message conversion index is in bounds");
		switch (m.role) {
			case "user": {
				const content = typeof m.content === "string" ? [{ text: sanitizeSurrogates(m.content) }] : convertTextImageContent(m.content, false);
				if (content.length === 0) continue;
				if (hasRuntimeContextMarker(m) && !bindsClaudeThinkingPrefix(model) && firstVolatileMessageIndex === void 0) firstVolatileMessageIndex = result.length;
				result.push({
					role: ConversationRole.USER,
					content
				});
				break;
			}
			case "assistant": {
				if (m.content.length === 0) continue;
				const contentBlocks = [];
				for (const c of m.content) switch (c.type) {
					case "text":
						if (c.text.trim().length === 0) continue;
						contentBlocks.push({ text: sanitizeSurrogates(c.text) });
						break;
					case "toolCall":
						contentBlocks.push(includeToolBlocks ? { toolUse: {
							toolUseId: c.id,
							name: c.name,
							input: coerceTransportToolCallArguments(c.arguments)
						} } : { text: formatToolCallReplayText(c) });
						break;
					case "thinking": {
						if (c.redacted) {
							if (!isAnthropicClaudeModel(model)) continue;
							if (!c.thinkingSignature) throw new Error("Bedrock redacted reasoning block is missing its opaque signature");
							contentBlocks.push({ reasoningContent: { redactedContent: decodeBedrockBase64(c.thinkingSignature, "Bedrock redacted reasoning block has a malformed opaque signature") } });
							break;
						}
						const thinkingSignature = c.thinkingSignature;
						const normalizedThinkingSignature = thinkingSignature?.trim();
						const supportsSignature = isAnthropicClaudeModel(model);
						const hasNativeThinkingSignature = supportsSignature && Boolean(normalizedThinkingSignature) && normalizedThinkingSignature !== "reasoning_content";
						if (c.thinking.trim().length === 0 && !hasNativeThinkingSignature) continue;
						if (supportsSignature && normalizedThinkingSignature === "reasoning_content") continue;
						if (hasNativeThinkingSignature) contentBlocks.push({ reasoningContent: { reasoningText: {
							text: c.thinking,
							signature: thinkingSignature
						} } });
						else contentBlocks.push({ text: sanitizeSurrogates(c.thinking) });
						break;
					}
					default: continue;
				}
				if (contentBlocks.length === 0) continue;
				result.push({
					role: ConversationRole.ASSISTANT,
					content: contentBlocks
				});
				break;
			}
			case "toolResult": {
				const group = [m];
				let j = i + 1;
				while (true) {
					const nextMsg = transformedMessages.at(j);
					if (nextMsg?.role !== "toolResult") break;
					group.push(nextMsg);
					j++;
				}
				i = j - 1;
				if (!includeToolBlocks) {
					const replayContent = [];
					for (const resultMessage of group) {
						replayContent.push({ text: formatToolResultReplayHeader(resultMessage) });
						replayContent.push(...createBedrockToolResultContent(resultMessage));
					}
					result.push({
						role: ConversationRole.USER,
						content: replayContent
					});
					break;
				}
				const toolResults = group.map((resultMessage) => createBedrockToolResult(resultMessage));
				const attachedImages = [];
				const userContent = !isAnthropicClaudeModel(model) ? toolResults.map((block) => {
					const images = [];
					const content = (block.toolResult.content ?? []).filter((part) => {
						if (part.image) {
							images.push({ image: part.image });
							return false;
						}
						return true;
					});
					if (images.length === 0) return block;
					const label = `Images from tool result ${block.toolResult.toolUseId}`;
					attachedImages.push({ text: `${label}:` }, ...images);
					return { toolResult: {
						...block.toolResult,
						content: [...content, { text: `(see attached images labeled "${label}")` }]
					} };
				}) : toolResults;
				userContent.push(...attachedImages);
				result.push({
					role: ConversationRole.USER,
					content: userContent
				});
				break;
			}
			default: continue;
		}
	}
	if (cachePoint && result.at(-1)?.role === ConversationRole.USER) {
		let remaining = 2;
		for (let index = (firstVolatileMessageIndex ?? result.length) - 1; index >= 0; index--) {
			const message = result[index];
			if (message?.role === ConversationRole.USER && message.content) {
				message.content.push({ cachePoint });
				if (--remaining === 0) break;
			}
		}
	}
	return result;
}
function convertToolConfig(tools, toolChoice) {
	if (!tools?.length || toolChoice === "none") return;
	const bedrockTools = sortPromptCacheToolsByName(tools).map((tool) => ({ toolSpec: {
		name: tool.name,
		description: tool.description,
		inputSchema: { json: { ...tool.parameters } }
	} }));
	let bedrockToolChoice;
	switch (toolChoice) {
		case "auto":
			bedrockToolChoice = { auto: {} };
			break;
		case "any":
			bedrockToolChoice = { any: {} };
			break;
		default: if (typeof toolChoice === "object" && toolChoice?.type === "tool") bedrockToolChoice = { tool: { name: toolChoice.name } };
	}
	return {
		tools: bedrockTools,
		toolChoice: bedrockToolChoice
	};
}
function isGovCloudBedrockTarget(model, options) {
	if (getConfiguredBedrockRegion(options)?.toLowerCase().startsWith("us-gov-")) return true;
	const modelId = model.id.toLowerCase();
	return modelId.startsWith("us-gov.") || modelId.startsWith("arn:aws-us-gov:");
}
function buildAdditionalModelRequestFields(model, options) {
	if (isAmazonErgoModel(model)) {
		const effort = options.reasoning;
		return effort ? { reasoning_config: effort === "off" || effort === "minimal" ? "low" : effort } : void 0;
	}
	const mandatoryAdaptiveThinking = requiresMandatoryAdaptiveThinking(model);
	const reasoning = options.reasoning === "off" ? mandatoryAdaptiveThinking ? "low" : "off" : options.reasoning ?? (mandatoryAdaptiveThinking ? resolveMandatoryAdaptiveDefault(model) : void 0);
	if (reasoning === "off") return;
	if (!reasoning || !model.reasoning && resolveClaudeFable5ModelIdentity(model) === void 0 && !supportsAdaptiveThinking(model)) return;
	if (isAnthropicClaudeModel(model)) {
		const govCloud = isGovCloudBedrockTarget(model, options);
		const display = govCloud ? void 0 : options.thinkingDisplay ?? "summarized";
		if (supportsAdaptiveThinking(model)) {
			const fields = {
				thinking: {
					type: "adaptive",
					...display !== void 0 ? { display } : {}
				},
				output_config: { effort: mapThinkingLevelToEffort(model, reasoning) }
			};
			const binding = govCloud ? void 0 : applyAnthropicThinkingBindingControls(fields, "");
			return binding ? {
				...fields,
				anthropic_beta: binding["anthropic-beta"].split(",")
			} : fields;
		}
		const defaultBudgets = {
			minimal: 1024,
			low: 2048,
			medium: 8192,
			high: 16384,
			xhigh: 16384,
			max: 16384
		};
		const level = reasoning === "xhigh" ? "high" : reasoning;
		return {
			thinking: {
				type: "enabled",
				budget_tokens: options.thinkingBudgets?.[level] ?? defaultBudgets[reasoning],
				...display !== void 0 ? { display } : {}
			},
			...options.interleavedThinking ?? true ? { anthropic_beta: ["interleaved-thinking-2025-05-14"] } : {}
		};
	}
}
const BEDROCK_IMAGE_FORMATS = /* @__PURE__ */ new Map([
	["image/jpeg", ImageFormat.JPEG],
	["image/jpg", ImageFormat.JPEG],
	["image/png", ImageFormat.PNG],
	["image/gif", ImageFormat.GIF],
	["image/webp", ImageFormat.WEBP]
]);
function createImageBlock(mimeType, data) {
	const format = BEDROCK_IMAGE_FORMATS.get(mimeType);
	if (!format) throw new Error(`Unknown image type: ${mimeType}`);
	return {
		source: { bytes: decodeBedrockBase64(data, "Amazon Bedrock image content has malformed base64") },
		format
	};
}
function decodeBedrockBase64(data, errorMessage) {
	const canonicalBase64 = canonicalizeBase64(data);
	if (!canonicalBase64) throw new Error(errorMessage);
	const binaryString = atob(canonicalBase64);
	const bytes = new Uint8Array(binaryString.length);
	for (let i = 0; i < binaryString.length; i++) bytes[i] = binaryString.charCodeAt(i);
	return bytes;
}
export { createConverseStreamFn, resolveBedrockOptions, streamSimpleBedrock };
