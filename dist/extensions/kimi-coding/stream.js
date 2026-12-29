import { KIMI_THINKING_EFFORTS, isKimiCodeEnabledOnlyModelId, isKimiEffortModelId, rejectsKimiDisabledThinking, resolveKimiEffortDefault } from "./provider-policy-api.js";
import { asFiniteNumberInRange, asOptionalObjectRecord, isRecord, parseBooleanValue } from "openclaw/plugin-sdk/string-coerce-runtime";
import { resolveOpenAIRequestReasoning, streamSimple } from "openclaw/plugin-sdk/llm";
import { mapAssistantMessageStream, normalizeOpenAICompatibleReasoningReplay, resolveOpenAICompatibleBodyOverrides, streamWithPayloadPatch, transformProviderStreamMessages } from "openclaw/plugin-sdk/provider-stream-shared";
// extensions/kimi-coding/stream.ts
const TOOL_CALLS_SECTION_BEGIN = "<|tool_calls_section_begin|>";
const TOOL_CALLS_SECTION_END = "<|tool_calls_section_end|>";
const TOOL_CALL_BEGIN = "<|tool_call_begin|>";
const TOOL_CALL_ARGUMENT_BEGIN = "<|tool_call_argument_begin|>";
const TOOL_CALL_END = "<|tool_call_end|>";
const KIMI_ANTHROPIC_THINKING_BUDGETS = {
	minimal: 1024,
	low: 1024,
	medium: 4096,
	high: 8192,
	adaptive: 8192,
	xhigh: 8192,
	max: 8192
};
const KIMI_VISIBLE_OUTPUT_RESERVE_TOKENS = 1024;
const KIMI_MIN_THINKING_OUTPUT_TOKENS = 16e3;
function ensureKimiThinkingMaxTokens(payloadObj, thinkingConfig, field = "max_tokens") {
	if (thinkingConfig.type !== "enabled" || thinkingConfig.budget_tokens === void 0) return;
	const required = Math.max(KIMI_MIN_THINKING_OUTPUT_TOKENS, thinkingConfig.budget_tokens + KIMI_VISIBLE_OUTPUT_RESERVE_TOKENS);
	const current = asFiniteNumberInRange(payloadObj[field], { min: 1 });
	payloadObj[field] = current === void 0 ? required : Math.max(Math.floor(current), required);
}
function normalizeKimiThinkingType(value) {
	if (isRecord(value)) return normalizeKimiThinkingType(value.type);
	const enabled = parseBooleanValue(value, {
		truthy: [
			"enabled",
			"enable",
			"on",
			"true"
		],
		falsy: [
			"disabled",
			"disable",
			"off",
			"false"
		]
	});
	return enabled === void 0 ? void 0 : enabled ? "enabled" : "disabled";
}
function normalizeKimiThinkingConfig(value) {
	const type = normalizeKimiThinkingType(value);
	if (!type) return;
	if (type === "disabled" || !isRecord(value)) return { type };
	const budgetTokens = asFiniteNumberInRange(value.budget_tokens ?? value.budgetTokens, { min: 1024 });
	return budgetTokens === void 0 ? { type: "enabled" } : {
		type: "enabled",
		budget_tokens: Math.floor(budgetTokens)
	};
}
function resolveKimiThinkingConfig(configured, thinkingLevel) {
	const levelBudgetTokens = thinkingLevel && thinkingLevel !== "off" ? KIMI_ANTHROPIC_THINKING_BUDGETS[thinkingLevel] : void 0;
	if (configured) return configured.type === "enabled" && configured.budget_tokens === void 0 ? {
		type: "enabled",
		budget_tokens: levelBudgetTokens ?? 1024
	} : configured;
	if (!thinkingLevel || thinkingLevel === "off") return { type: "disabled" };
	return levelBudgetTokens === void 0 ? { type: "enabled" } : {
		type: "enabled",
		budget_tokens: levelBudgetTokens
	};
}
function parseKimiTaggedToolCalls(text) {
	const trimmed = text.trim();
	if (!trimmed.startsWith(TOOL_CALLS_SECTION_BEGIN) || !trimmed.endsWith(TOOL_CALLS_SECTION_END)) return null;
	let cursor = 28;
	const sectionEndIndex = trimmed.length - 26;
	const toolCalls = [];
	while (cursor < sectionEndIndex) {
		while (cursor < sectionEndIndex && /\s/.test(trimmed[cursor] ?? "")) cursor += 1;
		if (cursor >= sectionEndIndex) break;
		if (!trimmed.startsWith(TOOL_CALL_BEGIN, cursor)) return null;
		const nameStart = cursor + 19;
		const argMarkerIndex = trimmed.indexOf(TOOL_CALL_ARGUMENT_BEGIN, nameStart);
		if (argMarkerIndex < 0 || argMarkerIndex >= sectionEndIndex) return null;
		const rawId = trimmed.slice(nameStart, argMarkerIndex).trim();
		if (!rawId) return null;
		const argsStart = argMarkerIndex + 28;
		const callEndIndex = trimmed.indexOf(TOOL_CALL_END, argsStart);
		if (callEndIndex < 0 || callEndIndex > sectionEndIndex) return null;
		const rawArgs = trimmed.slice(argsStart, callEndIndex).trim();
		let parsedArgs;
		try {
			parsedArgs = JSON.parse(rawArgs);
		} catch {
			return null;
		}
		if (!isRecord(parsedArgs)) return null;
		const name = rawId.replace(/:\d+$/, "");
		if (!name) return null;
		toolCalls.push({
			type: "toolCall",
			id: rawId,
			name,
			arguments: parsedArgs
		});
		cursor = callEndIndex + 17;
	}
	return toolCalls.length > 0 ? toolCalls : null;
}
function rewriteKimiTaggedToolCallsInMessage(message) {
	let changed = false;
	const nextContent = [];
	for (const block of message.content) {
		const parsed = block.type === "text" ? parseKimiTaggedToolCalls(block.text) : null;
		if (!parsed) {
			nextContent.push(block);
			continue;
		}
		nextContent.push(...parsed);
		changed = true;
	}
	if (!changed) return;
	message.content = nextContent;
	if (message.stopReason === "stop") message.stopReason = "toolUse";
}
function wrapKimiProviderStream(ctx) {
	const configured = normalizeKimiThinkingConfig(ctx.extraParams?.thinking);
	const { template: templateKwargs } = resolveOpenAICompatibleBodyOverrides(ctx.extraParams);
	const underlying = ctx.streamFn ?? streamSimple;
	return (model, context, options) => {
		const api = ctx.sourceApi ?? model.api;
		const anthropic = api === "anthropic-messages";
		const anthropicEffort = anthropic && isKimiEffortModelId(model.id);
		const openaiEffort = api === "openai-completions" && isKimiEffortModelId(model.id);
		const enabledOnly = (anthropic || openaiEffort) && isKimiCodeEnabledOnlyModelId(model.id);
		const requestedLevel = options?.reasoning ?? ctx.thinkingLevel ?? (anthropicEffort || openaiEffort && enabledOnly ? resolveKimiEffortDefault(model.id) : void 0);
		const thinkingLevel = enabledOnly && (!requestedLevel || requestedLevel === "off") ? anthropicEffort || openaiEffort ? "high" : "low" : requestedLevel;
		const thinkingConfig = resolveKimiThinkingConfig(enabledOnly && configured?.type === "disabled" && rejectsKimiDisabledThinking(model.id) ? void 0 : configured, thinkingLevel);
		const enabledLevel = thinkingLevel && thinkingLevel !== "off" ? thinkingLevel : anthropicEffort || openaiEffort ? "high" : "low";
		const nativeLevel = enabledLevel === "adaptive" ? "high" : enabledLevel;
		const reasoning = thinkingConfig.type === "disabled" ? "off" : anthropicEffort ? KIMI_THINKING_EFFORTS[nativeLevel] : nativeLevel;
		const runtimeModel = anthropicEffort ? {
			...model,
			compat: {
				...model.compat,
				allowEmptySignature: true
			}
		} : openaiEffort ? {
			...model,
			thinkingLevelMap: {
				...KIMI_THINKING_EFFORTS,
				...model.thinkingLevelMap
			}
		} : model;
		const stream = streamWithPayloadPatch(underlying, runtimeModel, context, {
			...options,
			reasoning
		}, (payloadObj) => {
			delete payloadObj.reasoning;
			delete payloadObj.reasoning_effort;
			delete payloadObj.reasoningEffort;
			stripAnthropicCacheControlMarkers(payloadObj);
			if (anthropicEffort) {
				const outputConfig = isRecord(payloadObj.output_config) ? { ...payloadObj.output_config } : {};
				if (thinkingConfig.type === "disabled") {
					payloadObj.thinking = { type: "disabled" };
					delete outputConfig.effort;
				} else {
					payloadObj.thinking = {
						type: "adaptive",
						display: "summarized"
					};
					outputConfig.effort = reasoning;
					if (enabledOnly) ensureKimiThinkingMaxTokens(payloadObj, thinkingConfig);
				}
				if (Object.keys(outputConfig).length > 0) payloadObj.output_config = outputConfig;
				else delete payloadObj.output_config;
				return;
			}
			payloadObj.thinking = anthropic ? { ...thinkingConfig } : { type: thinkingConfig.type };
			if (anthropic) ensureKimiThinkingMaxTokens(payloadObj, thinkingConfig);
			else {
				if (openaiEffort && reasoning !== "off" && templateKwargs?.reasoning_effort === void 0) {
					const { effort } = resolveOpenAIRequestReasoning(runtimeModel, reasoning);
					if (effort !== void 0) payloadObj.reasoning_effort = effort;
				}
				if (enabledOnly) {
					for (const field of ["max_tokens", "max_completion_tokens"]) if (payloadObj[field] !== void 0) ensureKimiThinkingMaxTokens(payloadObj, thinkingConfig, field);
				}
				normalizeOpenAICompatibleReasoningReplay(payloadObj, {
					thinkingEnabled: thinkingConfig.type === "enabled",
					shouldBackfillAssistantMessage: (message) => Array.isArray(message.tool_calls) && message.tool_calls.length > 0
				});
			}
		});
		return mapAssistantMessageStream(stream, (resolved) => transformProviderStreamMessages(resolved, rewriteKimiTaggedToolCallsInMessage));
	};
}
function stripContentArrayCacheControl(value) {
	if (!Array.isArray(value)) return;
	for (const block of value) {
		const record = asOptionalObjectRecord(block);
		if (!record) continue;
		delete record.cache_control;
		if (record.type === "tool_result") stripContentArrayCacheControl(record.content);
	}
}
function stripAnthropicCacheControlMarkers(payloadObj) {
	stripContentArrayCacheControl(payloadObj.system);
	if (!Array.isArray(payloadObj.messages)) return;
	for (const message of payloadObj.messages) stripContentArrayCacheControl(asOptionalObjectRecord(message)?.content);
}
export { wrapKimiProviderStream };
