import { A as QWEN_TOKEN_PLAN_PROVIDER_ID, B as isQwen4MaxModelId, G as isQwenTokenPlanKimiModelId, K as isQwenTokenPlanThinkingOnlyModelId, U as isQwenTokenPlanDeepSeekV4ModelId, W as isQwenTokenPlanGlmModelId, Y as supportsQwenTokenPlanGlmMaxThinking, q as resolveQwenDefault, z as isQwen38ModelId } from "./.setup/models-D1mDs9tj.mjs";
import { clampThinkingLevel, resolveOpenAIModelReasoningEfforts, resolveOpenAIRequestReasoning, streamSimple } from "openclaw/plugin-sdk/llm";
import { normalizeProviderId, resolveProviderEndpoint } from "openclaw/plugin-sdk/provider-model-shared";
import { isOpenAICompatibleThinkingEnabled, normalizeOpenAICompatibleReasoningReplay, resolveOpenAICompatibleEffortTiers, retainOpenAICompatibleReasoningOptions, setQwenChatTemplateThinking, streamWithPayloadPatch, wrapProviderPayloadHook } from "openclaw/plugin-sdk/provider-stream-shared";
import { asOptionalObjectRecord, asOptionalRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
// extensions/qwen/stream.ts
function isTokenPlanEffortContract(contract) {
	return contract?.family === "deepseek-v4" || contract?.family === "glm";
}
function resolveQwenThinking(model, thinkingLevel, options, forceThinking, contract, format, defaultLevel, extraParams) {
	const runtimeOptions = options ?? {};
	const fallback = thinkingLevel ?? defaultLevel;
	const level = normalizeQwenThinkingLevel(runtimeOptions.reasoningEffort ?? runtimeOptions.reasoning, fallback);
	const enabled = forceThinking || isOpenAICompatibleThinkingEnabled({
		thinkingLevel: fallback,
		options
	});
	if (contract?.family === "qwen" && (!format || format === "qwen" || format === "qwen-chat-template")) {
		const tiers = contract.modelGeneration === "3.8" ? [
			"low",
			"medium",
			"xhigh"
		] : [
			"low",
			"high",
			"xhigh"
		];
		const { allowed, mapped, disabled: inferredOff, clearsEffort, configuredSwitch, override, declared, acceptsEdit } = resolveOpenAICompatibleEffortTiers(model, level, tiers, thinkingLevel, extraParams);
		const disabled = inferredOff && configuredSwitch !== true;
		return format ? {
			level,
			enabled: enabled && !disabled,
			format,
			disabled,
			clearsEffort
		} : {
			level: mapped ?? level,
			enabled: enabled && !disabled,
			format,
			allowed,
			disabled,
			acceptsEdit,
			override: declared || tiers.some((tier) => tier === override) ? override : void 0
		};
	}
	if (!isTokenPlanEffortContract(contract)) return {
		level,
		enabled,
		format
	};
	const efforts = resolveOpenAIModelReasoningEfforts({ compat: model.compat });
	const { thinkingLevelMap } = model;
	if (!level || !efforts && !thinkingLevelMap && !asOptionalObjectRecord(model.compat)?.reasoningEffortMap) return {
		level,
		enabled,
		format,
		efforts,
		thinkingLevelMap
	};
	const logicalModel = model.id === contract.modelId ? model : {
		...model,
		id: contract.modelId
	};
	const requested = typeof runtimeOptions.reasoningEffort === "string" ? runtimeOptions.reasoningEffort : level !== "adaptive" && thinkingLevelMap?.[level] === null ? clampThinkingLevel(logicalModel, level) : level;
	const resolved = resolveOpenAIRequestReasoning(logicalModel, requested);
	return {
		level: normalizeQwenThinkingLevel(resolved.effort),
		wireEffort: resolved.effort === void 0 || format === "qwen-chat-template" ? null : tokenPlanWireEffort(contract, resolved.effort),
		enabled: resolved.thinkingEnabled ?? enabled,
		format,
		efforts,
		thinkingLevelMap
	};
}
function normalizeQwenThinkingLevel(raw, fallback) {
	if (typeof raw !== "string") return fallback;
	const normalized = raw.trim().toLowerCase();
	if (normalized === "none") return "off";
	switch (normalized) {
		case "off":
		case "minimal":
		case "low":
		case "medium":
		case "high":
		case "xhigh":
		case "max": return normalized;
		default: return fallback;
	}
}
function isQwenProviderId(providerId) {
	const normalized = normalizeProviderId(providerId);
	return normalized === "qwen" || normalized === "qwen-token-plan" || normalized === "bailian-token-plan" || normalized === "modelstudio" || normalized === "qwencloud" || normalized === "dashscope";
}
function isQwenTokenPlanProviderId(providerId) {
	const normalized = normalizeProviderId(providerId);
	return normalized === "qwen-token-plan" || normalized === "bailian-token-plan";
}
function resolveQwenStreamProviderId(ctx) {
	if (isQwenProviderId(ctx.provider)) return ctx.provider;
	const endpoint = resolveProviderEndpoint(ctx.model?.baseUrl);
	if (endpoint.endpointClass !== "modelstudio-native") return;
	return endpoint.hostname === new URL("https://token-plan.cn-beijing.maas.aliyuncs.com/compatible-mode/v1").hostname || endpoint.hostname === new URL("https://token-plan.ap-southeast-1.maas.aliyuncs.com/compatible-mode/v1").hostname ? QWEN_TOKEN_PLAN_PROVIDER_ID : "qwen";
}
function resolveQwenThinkingContract(providerId, modelId) {
	if (isQwen38ModelId(modelId)) return {
		family: "qwen",
		modelGeneration: "3.8"
	};
	if (isQwen4MaxModelId(modelId)) return {
		family: "qwen",
		modelGeneration: "4"
	};
	if (!providerId || !isQwenTokenPlanProviderId(providerId)) return;
	if (isQwenTokenPlanDeepSeekV4ModelId(modelId)) return {
		family: "deepseek-v4",
		modelId
	};
	if (isQwenTokenPlanKimiModelId(modelId)) return { family: "kimi" };
	if (isQwenTokenPlanGlmModelId(modelId)) return {
		family: "glm",
		modelId,
		supportsMax: supportsQwenTokenPlanGlmMaxThinking(modelId)
	};
}
function patchQwenEffortPayload(payload, thinkingLevel, enableThinking, modelGeneration, allowed, override) {
	delete payload.thinking;
	if (!enableThinking || payload.thinking_budget !== void 0) {
		delete payload.reasoning_effort;
		return;
	}
	if (override && override === payload.reasoning_effort && override !== "none" && override !== "off") return;
	const middle = modelGeneration === "3.8" ? "medium" : "high";
	let effort;
	if (thinkingLevel === "minimal" || thinkingLevel === "low") effort = "low";
	else if (modelGeneration === "3.8") effort = thinkingLevel === "medium" ? "medium" : "xhigh";
	else effort = thinkingLevel === "xhigh" || thinkingLevel === "max" ? "xhigh" : "high";
	const selected = !allowed || allowed.includes(effort) ? effort : effort === "xhigh" && allowed.includes(middle) ? middle : allowed[0];
	if (selected) payload.reasoning_effort = selected;
	else delete payload.reasoning_effort;
}
function tokenPlanWireEffort(contract, rawLevel) {
	if (contract.family === "deepseek-v4") return rawLevel === "xhigh" || rawLevel === "max" ? "max" : "high";
	const effort = rawLevel === "none" ? "none" : normalizeQwenThinkingLevel(rawLevel);
	return effort === "max" && !contract.supportsMax ? "xhigh" : effort;
}
function isExcludedEffort(selection, value) {
	if (!selection.thinkingLevelMap || value === "none") return false;
	const level = normalizeQwenThinkingLevel(value);
	return level !== void 0 && level !== "adaptive" && level !== selection.level && level !== selection.wireEffort && selection.thinkingLevelMap[level] === null;
}
function patchTokenPlanEffortPayload(payload, contract, rawLevel, enableThinking, selection) {
	delete payload.thinking;
	const { efforts, format, wireEffort } = selection;
	const effort = wireEffort !== void 0 && (rawLevel === selection.level || rawLevel === wireEffort) ? wireEffort : tokenPlanWireEffort(contract, rawLevel);
	if (contract.family === "deepseek-v4") normalizeOpenAICompatibleReasoningReplay(payload, { thinkingEnabled: enableThinking });
	if (format === "qwen" || format === "qwen-chat-template" || !enableThinking || isExcludedEffort(selection, rawLevel) || isExcludedEffort(selection, effort) || !effort || effort === "off" || efforts?.includes(effort) === false) delete payload.reasoning_effort;
	else payload.reasoning_effort = effort;
}
function patchTokenPlanKimiPayload(payload, enableThinking) {
	delete payload.thinking;
	delete payload.reasoning_effort;
	if (enableThinking) normalizeOpenAICompatibleReasoningReplay(payload, {
		thinkingEnabled: true,
		shouldBackfillAssistantMessage: (message) => Array.isArray(message.tool_calls) && message.tool_calls.length > 0
	});
}
function readQwenThinkingFormatFromModel(model, sourceApi) {
	if ((sourceApi ?? model.api) !== "openai-completions") return;
	const compat = asOptionalObjectRecord(model.compat);
	return typeof compat?.thinkingFormat === "string" ? compat.thinkingFormat : void 0;
}
function setThinkingEnabled(payload, selection, enabled) {
	if (selection.format === "qwen-chat-template") {
		delete payload.enable_thinking;
		if (payload.chat_template_kwargs === null) return;
		const template = setQwenChatTemplateThinking(payload, enabled);
		if (!enabled || isExcludedEffort(selection, template.reasoning_effort) || selection.efforts && (typeof template.reasoning_effort !== "string" || !selection.efforts.includes(template.reasoning_effort))) delete template.reasoning_effort;
	} else payload.enable_thinking = enabled;
}
function patchQwenThinkingPayload(payloadObj, selection, tokenPlanContract) {
	const { level, enabled, format } = selection;
	setThinkingEnabled(payloadObj, selection, enabled);
	if (tokenPlanContract?.family === "qwen" && format === void 0) patchQwenEffortPayload(payloadObj, level, enabled, tokenPlanContract.modelGeneration, selection.allowed);
	else if (isTokenPlanEffortContract(tokenPlanContract)) patchTokenPlanEffortPayload(payloadObj, tokenPlanContract, level, enabled, selection);
	else if (tokenPlanContract?.family === "kimi") patchTokenPlanKimiPayload(payloadObj, false);
	else if (!selection.clearsEffort?.(payloadObj.reasoning_effort)) delete payloadObj.reasoning_effort;
	delete payloadObj.reasoningEffort;
	delete payloadObj.reasoning;
}
function createQwenThinkingWrapper(baseStreamFn, thinkingLevel, thinkingFormat, forceThinking = false, tokenPlanContract, sourceApi, extraParams) {
	const underlying = baseStreamFn ?? streamSimple;
	return (model, context, options) => {
		if ((sourceApi ?? model.api) !== "openai-completions" || !model.reasoning && !forceThinking) return underlying(model, context, options);
		const contract = tokenPlanContract ?? resolveQwenThinkingContract(void 0, model.id);
		const selection = resolveQwenThinking(model, thinkingLevel, options, forceThinking, contract, thinkingFormat ?? readQwenThinkingFormatFromModel(model, sourceApi), void 0, extraParams);
		return streamWithPayloadPatch(underlying, model, context, options, (payload) => patchQwenThinkingPayload(payload, selection, contract), (payload, restore) => {
			const { reasoning_effort, thinking_budget, reasoning } = payload;
			if (selection.disabled === true || selection.allowed !== void 0 && reasoning_effort !== void 0 && (!selection.enabled || thinking_budget !== void 0 || !selection.acceptsEdit?.(reasoning_effort))) {
				restore();
				retainOpenAICompatibleReasoningOptions(payload, reasoning);
			}
		});
	};
}
function wrapQwenProviderStream(ctx) {
	const sourceApi = ctx.sourceApi ?? ctx.model?.api;
	if (sourceApi && sourceApi !== "openai-completions") return;
	const streamProviderId = resolveQwenStreamProviderId(ctx);
	if (!streamProviderId) return;
	const thinkingFormat = ctx.model ? readQwenThinkingFormatFromModel(ctx.model, sourceApi) : void 0;
	const explicitLegacyThinkingFormat = normalizeProviderId(ctx.provider) === "bailian-token-plan" && thinkingFormat !== void 0;
	if (explicitLegacyThinkingFormat && thinkingFormat !== "qwen-chat-template") return ctx.streamFn;
	const tokenPlanContract = explicitLegacyThinkingFormat ? void 0 : resolveQwenThinkingContract(streamProviderId, ctx.modelId);
	const useWireConstraints = (isQwenTokenPlanProviderId(streamProviderId) || tokenPlanContract?.family === "qwen") && !explicitLegacyThinkingFormat && thinkingFormat === void 0;
	const forceThinking = useWireConstraints && isQwenTokenPlanThinkingOnlyModelId(ctx.modelId);
	if (useWireConstraints || isTokenPlanEffortContract(tokenPlanContract)) {
		const underlying = ctx.streamFn ?? streamSimple;
		const defaultLevel = useWireConstraints && ctx.thinkingLevel === void 0 ? resolveQwenDefault(ctx.provider, ctx.modelId) : void 0;
		const wireSourceApi = ctx.sourceApi;
		return (model, context, options) => {
			if ((wireSourceApi ?? model.api) !== "openai-completions" || !model.reasoning && !forceThinking) return underlying(model, context, options);
			const selection = resolveQwenThinking(model, ctx.thinkingLevel, options, forceThinking, tokenPlanContract, thinkingFormat ?? readQwenThinkingFormatFromModel(model, wireSourceApi), defaultLevel, ctx.extraParams);
			return underlying(model, context, {
				...options,
				onPayload: wrapProviderPayloadHook(options?.onPayload, (originalPayload, value) => {
					const payload = asOptionalRecord(value) ?? asOptionalRecord(originalPayload);
					if (payload) {
						const payloadThinking = selection.format === "qwen-chat-template" ? asOptionalRecord(payload.chat_template_kwargs)?.enable_thinking : payload.enable_thinking;
						const hasPayloadThinking = typeof payloadThinking === "boolean";
						let enableThinking = forceThinking || (hasPayloadThinking ? payloadThinking : selection.enabled);
						const rawThinkingLevel = typeof payload.reasoning_effort === "string" ? payload.reasoning_effort : hasPayloadThinking ? void 0 : selection.level;
						if (!forceThinking && (selection.disabled || rawThinkingLevel === "off" || tokenPlanContract?.family === "qwen" && rawThinkingLevel === "none")) enableThinking = false;
						if (enableThinking && useWireConstraints) {
							const toolChoice = payload.tool_choice;
							const toolChoiceType = asOptionalRecord(toolChoice)?.type;
							if (toolChoiceType === "auto" || toolChoiceType === "none") payload.tool_choice = toolChoiceType;
							else if (!(toolChoice == null || toolChoice === "auto" || toolChoice === "none")) {
								if (!forceThinking && (toolChoiceType === "tool" || toolChoiceType === "function")) enableThinking = false;
								else payload.tool_choice = "auto";
							}
						}
						setThinkingEnabled(payload, selection, enableThinking);
						if (tokenPlanContract?.family === "qwen") patchQwenEffortPayload(payload, normalizeQwenThinkingLevel(rawThinkingLevel), enableThinking, tokenPlanContract.modelGeneration, selection.allowed, payload === originalPayload && selection.acceptsEdit?.(rawThinkingLevel) ? rawThinkingLevel : selection.override);
						else if (isTokenPlanEffortContract(tokenPlanContract)) {
							if (useWireConstraints && tokenPlanContract.family === "glm" && Array.isArray(payload.tools) && payload.tools.length > 0) payload.tool_stream = true;
							patchTokenPlanEffortPayload(payload, tokenPlanContract, rawThinkingLevel, enableThinking, selection);
						} else if (tokenPlanContract?.family === "kimi") patchTokenPlanKimiPayload(payload, enableThinking);
						else {
							delete payload.thinking;
							delete payload.reasoning_effort;
						}
						delete payload.reasoningEffort;
						delete payload.reasoning;
					}
					return value;
				}, (payload) => {
					const payloadObj = asOptionalRecord(payload);
					if (payloadObj) patchQwenThinkingPayload(payloadObj, selection, tokenPlanContract);
				})
			});
		};
	}
	return createQwenThinkingWrapper(ctx.streamFn, ctx.thinkingLevel, thinkingFormat, forceThinking, tokenPlanContract, ctx.sourceApi, ctx.extraParams);
}
export { createQwenThinkingWrapper, wrapQwenProviderStream };
