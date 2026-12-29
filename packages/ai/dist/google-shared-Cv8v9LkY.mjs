import { o as isRecord } from "./record-coerce-zblOdUzZ.mjs";
import { isGoogleGemini25ThinkingBudgetModel, isGoogleThinkingLevelModel } from "./internal/google-model-family.mjs";
import { z as clampThinkingLevel } from "./host-rNTtYA72.mjs";
import { o as transformProviderMessages } from "./assistant-output-Blcg61op.mjs";
import { a as projectGoogleMessages, c as consumeGoogleGenerateContentStream, f as googleModelSupportsMinimalThinking, i as fitGoogleAudioHistory, p as googleSupportsXHighThinking, r as convertGoogleTools, s as requiresGoogleToolCallId } from "./google-messages-DSx3GJ0L.mjs";
import { T as transportAbortError, r as awaitProviderLifecycleCallback, u as failTransportStream, y as notifyProviderStreamOpened } from "./transport-stream-shared-DQu35HIO.mjs";
import { C as prepareSystemPrompt, t as adjustMaxTokensForThinking } from "./simple-options-BE2zMpmG.mjs";
import { FunctionCallingConfigMode, ThinkingLevel } from "@google/genai";
// packages/ai/src/providers/google-shared.ts
function mergeGoogleWireBody(body, overrides) {
	const merged = {
		...body,
		...overrides
	};
	for (const [key, value] of Object.entries(overrides)) {
		const prior = body[key];
		if (isRecord(prior) && isRecord(value)) merged[key] = mergeGoogleWireBody(prior, value);
	}
	return merged;
}
function toGoogleSdkWireEnvelope(requestParams) {
	const { abortSignal: _abortSignal, httpOptions, systemInstruction, tools, toolConfig, cachedContent, safetySettings, labels, ...generationConfig } = requestParams.config ?? {};
	const extraBody = httpOptions?.extraBody;
	const wire = { contents: requestParams.contents };
	if (systemInstruction !== void 0) {
		if (isRecord(systemInstruction) && Array.isArray(systemInstruction.parts)) wire.systemInstruction = systemInstruction;
		else wire.systemInstruction = {
			role: "user",
			parts: (Array.isArray(systemInstruction) ? systemInstruction : [systemInstruction]).map((part) => typeof part === "string" ? { text: part } : part)
		};
	}
	if (tools !== void 0) wire.tools = tools;
	if (toolConfig !== void 0) wire.toolConfig = toolConfig;
	if (cachedContent !== void 0) wire.cachedContent = cachedContent;
	if (safetySettings !== void 0) wire.safetySettings = safetySettings;
	if (labels !== void 0) wire.labels = labels;
	if (requestParams.config !== void 0) wire.generationConfig = generationConfig;
	return isRecord(extraBody) ? mergeGoogleWireBody(wire, extraBody) : wire;
}
function enforceGoogleSdkAudioBudget(requestParams, historicalAudio, originalContents) {
	const wireRequest = toGoogleSdkWireEnvelope(requestParams);
	const encodedBytes = Buffer.byteLength(JSON.stringify(wireRequest));
	if (encodedBytes >= 2e7) fitGoogleAudioHistory(wireRequest, encodedBytes, historicalAudio, originalContents);
}
async function runGoogleGenerateContentLifecycle(params) {
	const { stream, model, output, options } = params;
	try {
		const client = params.createClient();
		let requestParams = await params.buildParams();
		const originalContents = requestParams.contents;
		const nextParams = await awaitProviderLifecycleCallback(options?.onPayload ? () => options.onPayload?.(requestParams, model) : void 0, options?.signal);
		if (nextParams !== void 0) requestParams = nextParams;
		if (params.historicalAudio) enforceGoogleSdkAudioBudget(requestParams, params.historicalAudio, originalContents);
		const googleIterator = (await client.models.generateContentStream(requestParams))[Symbol.asyncIterator]();
		await notifyProviderStreamOpened({
			options,
			cancelStream: async () => {
				await googleIterator.return?.();
			}
		});
		await consumeGoogleGenerateContentStream({
			chunks: { [Symbol.asyncIterator]: () => googleIterator },
			model,
			output,
			tools: params.tools,
			stream,
			signal: options?.signal,
			nextToolCallId: params.nextToolCallId
		});
	} catch (error) {
		const failure = options?.signal?.aborted ? transportAbortError(options.signal) : error;
		failTransportStream({
			stream,
			output,
			error: failure,
			signal: options?.signal
		});
	}
}
function buildGoogleGenerateContentParams(model, context, options = {}, historicalAudio) {
	const trackedHistoricalAudio = historicalAudio ?? (model.input.includes("audio") ? /* @__PURE__ */ new WeakSet() : void 0);
	const contents = projectGoogleMessages({
		model,
		messages: transformProviderMessages(context.messages, model, (id) => requiresGoogleToolCallId(model.id) ? id.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 64) : id),
		tools: context.tools,
		replay: "signed-parts",
		historicalAudio: trackedHistoricalAudio,
		requiresToolCallSignature: model.provider !== "google-gemini-cli"
	});
	const prompt = context.systemPrompt ? prepareSystemPrompt(context.systemPrompt, context.preparedSystemPrompt) : void 0;
	const relocation = prompt?.relocation;
	if (relocation) contents.unshift({
		role: "user",
		parts: [{ text: relocation.relocatable }]
	});
	const config = {
		...options.temperature !== void 0 && { temperature: options.temperature },
		...options.topP !== void 0 && { topP: options.topP },
		...options.seed !== void 0 && { seed: options.seed },
		...buildGoogleGenerationConfig(model, options.thinking, options.maxTokens),
		...options.stop !== void 0 && options.stop.length > 0 && { stopSequences: options.stop },
		...prompt && { systemInstruction: relocation?.remainingPrompt ?? prompt.instructions },
		...context.tools && context.tools.length > 0 && { tools: convertGoogleTools(context.tools) }
	};
	if (context.tools && context.tools.length > 0 && options.toolChoice) {
		const choice = options.toolChoice;
		config.toolConfig = { functionCallingConfig: { mode: choice === "none" ? FunctionCallingConfigMode.NONE : choice === "any" ? FunctionCallingConfigMode.ANY : FunctionCallingConfigMode.AUTO } };
	} else config.toolConfig = void 0;
	if (options.signal) {
		if (options.signal.aborted) throw new Error("Request aborted");
		config.abortSignal = options.signal;
	}
	const requestParams = {
		model: model.id,
		contents,
		config
	};
	if (trackedHistoricalAudio && !historicalAudio) enforceGoogleSdkAudioBudget(requestParams, trackedHistoricalAudio);
	return requestParams;
}
function buildGoogleGenerationConfig(model, thinking, maxTokens) {
	let thinkingConfig;
	if (model.reasoning && thinking) {
		if (thinking.enabled) {
			thinkingConfig = { includeThoughts: true };
			if (thinking.level !== void 0) {
				const level = {
					MINIMAL: "minimal",
					LOW: "low",
					MEDIUM: "medium",
					HIGH: "high",
					XHIGH: "xhigh",
					THINKING_LEVEL_UNSPECIFIED: void 0
				}[thinking.level];
				thinkingConfig.thinkingLevel = level ? getGoogleThinkingLevel(level, model) : ThinkingLevel.THINKING_LEVEL_UNSPECIFIED;
			} else if (thinking.budgetTokens !== void 0) {
				if (isGoogleThinkingLevelModel(model) && thinking.budgetTokens >= 0) {
					const budget = thinking.budgetTokens;
					thinkingConfig.thinkingLevel = getGoogleThinkingLevel(budget === 0 ? "minimal" : budget <= 2048 ? "low" : budget <= 8192 ? "medium" : "high", model);
				} else thinkingConfig.thinkingBudget = thinking.budgetTokens;
			}
		} else thinkingConfig = getDisabledGoogleThinkingConfig(model);
		if (model.id.toLowerCase().includes("gemini-2.5-pro") && thinkingConfig.thinkingBudget === 0) delete thinkingConfig.thinkingBudget;
	}
	let maxOutputTokens = maxTokens;
	if (maxTokens !== void 0 && model.reasoning) {
		if (model.id.toLowerCase().includes("gemini-2.5-pro") && thinking?.enabled === false) thinkingConfig = { thinkingBudget: 128 };
		else if (model.id.toLowerCase().includes("gemini-2.5-pro") && thinking?.budgetTokens === 0 && thinkingConfig) thinkingConfig.thinkingBudget = 128;
		const budget = thinkingConfig?.thinkingBudget;
		if (thinkingConfig && budget !== void 0 && budget >= 0) {
			const adjusted = adjustMaxTokensForThinking(maxTokens, model.maxTokens, "low", { low: budget });
			maxOutputTokens = adjusted.maxTokens;
			thinkingConfig.thinkingBudget = adjusted.thinkingBudget;
		}
	}
	return {
		...maxOutputTokens !== void 0 && { maxOutputTokens },
		...thinkingConfig && Object.keys(thinkingConfig).length > 0 && { thinkingConfig }
	};
}
function isAdaptiveGoogleReasoningLevel(value) {
	return value === "adaptive";
}
function buildGoogleThinking(model, options, interactions) {
	const disabled = () => {
		const level = interactions && model.reasoning ? getDisabledGoogleThinkingConfig(model).thinkingLevel : void 0;
		return {
			enabled: false,
			...level ? { level } : {}
		};
	};
	if (!options?.reasoning || options.reasoning === "off") return disabled();
	if (isAdaptiveGoogleReasoningLevel(options.reasoning)) {
		if (!model.reasoning) return { enabled: false };
		if (isGoogleGemini25ThinkingBudgetModel(model.id)) return {
			enabled: true,
			budgetTokens: -1
		};
	}
	const clampedReasoning = clampThinkingLevel(model, isAdaptiveGoogleReasoningLevel(options.reasoning) ? "medium" : options.reasoning);
	if (clampedReasoning === "off") return disabled();
	if (interactions && model.thinkingLevelMap?.[clampedReasoning] === "xhigh") return {
		enabled: true,
		level: ThinkingLevel.XHIGH
	};
	const levelEffort = clampedReasoning === "max" ? "high" : clampedReasoning;
	if (interactions || isGoogleThinkingLevelModel(model) || isGemma4Model(model)) return {
		enabled: true,
		level: getGoogleThinkingLevel(levelEffort, model)
	};
	const effort = levelEffort === "xhigh" ? "high" : levelEffort;
	const customBudgets = options.thinkingBudgets;
	let budgetTokens;
	if (customBudgets?.[effort] !== void 0) budgetTokens = customBudgets[effort];
	else {
		const isPro = model.id.includes("2.5-pro");
		if (isPro || model.id.includes("2.5-flash")) budgetTokens = {
			minimal: !isPro && model.id.includes("2.5-flash-lite") ? 512 : 128,
			low: 2048,
			medium: 8192,
			high: isPro ? 32768 : 24576
		}[effort];
	}
	return {
		enabled: true,
		budgetTokens
	};
}
function buildGoogleSimpleThinking(model, options) {
	return buildGoogleThinking(model, options, false);
}
function buildGoogleInteractionsSimpleThinking(model, options) {
	return buildGoogleThinking(model, options, true);
}
function getDisabledGoogleThinkingConfig(model) {
	if (isGoogleThinkingLevelModel(model)) return { thinkingLevel: googleModelSupportsMinimalThinking(model) ? ThinkingLevel.MINIMAL : ThinkingLevel.LOW };
	if (isGemma4Model(model) || model.id.toLowerCase().includes("gemini-2.5-pro")) return {};
	return { thinkingBudget: 0 };
}
/** @internal Directly tested provider implementation detail. */
function isGemma4Model(model) {
	return /gemma-?4/.test(model.id.toLowerCase());
}
function getGoogleThinkingLevel(effort, model) {
	if (effort === "xhigh" && isGoogleThinkingLevelModel(model) && googleSupportsXHighThinking(model)) return ThinkingLevel.XHIGH;
	if (isGemma4Model(model)) return effort === "minimal" || effort === "low" ? ThinkingLevel.MINIMAL : ThinkingLevel.HIGH;
	switch (effort) {
		case "minimal": return googleModelSupportsMinimalThinking(model) ? ThinkingLevel.MINIMAL : ThinkingLevel.LOW;
		case "low": return ThinkingLevel.LOW;
		case "medium": return ThinkingLevel.MEDIUM;
		case "high":
		case "xhigh": return ThinkingLevel.HIGH;
	}
	return ThinkingLevel.HIGH;
}
export { runGoogleGenerateContentLifecycle as a, buildGoogleSimpleThinking as i, buildGoogleGenerationConfig as n, buildGoogleInteractionsSimpleThinking as r, buildGoogleGenerateContentParams as t };
