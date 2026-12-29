import { MISTRAL_BASE_URL, MISTRAL_DEFAULT_MODEL_ID, MISTRAL_DEFAULT_MODEL_REF, buildMistralModelDefinition } from "./model-definitions.js";
import { a as resolveMistralReasoningCompat, i as MISTRAL_SMALL_LATEST_ID, n as MISTRAL_MEDIUM_3_5_ID, r as MISTRAL_SMALL_4_ID, t as ENABLED_THINKING_LEVELS } from "./.setup/provider-policy-api-DQ09EAwc.mjs";
import { buildMistralProvider } from "./provider-catalog.js";
import { applyMistralConfig, applyMistralProviderConfig } from "./onboard.js";
import { MISTRAL_MODEL_TRANSPORT_PATCH } from "openclaw/plugin-sdk/provider-model-shared";
import { clampThinkingLevel } from "openclaw/plugin-sdk/llm";
import { asOptionalObjectRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
// extensions/mistral/api.ts
function completeEffortMap(efforts) {
	const thinkingLevelMap = { off: null };
	for (const level of ENABLED_THINKING_LEVELS) thinkingLevelMap[level] = efforts[level] ?? null;
	const listed = {
		id: "mistral-effort-map",
		name: "mistral-effort-map",
		provider: "mistral",
		api: "openai-completions",
		baseUrl: MISTRAL_BASE_URL,
		reasoning: true,
		input: ["text"],
		cost: {
			input: 0,
			output: 0,
			cacheRead: 0,
			cacheWrite: 0
		},
		contextWindow: 0,
		maxTokens: 0,
		thinkingLevelMap
	};
	const completed = { ...efforts };
	const unlisted = [];
	for (const level of ENABLED_THINKING_LEVELS) {
		if (efforts[level] !== void 0) continue;
		const nearest = clampThinkingLevel(listed, level);
		const effort = nearest === "off" ? void 0 : thinkingLevelMap[nearest];
		if (typeof effort === "string") completed[level] = effort;
		else unlisted.push(level);
	}
	return {
		completed,
		unlisted
	};
}
function sameValue(left, right) {
	const leftRecord = asOptionalObjectRecord(left);
	const rightRecord = asOptionalObjectRecord(right);
	if (!leftRecord || !rightRecord) return left === right;
	const keys = Object.keys(leftRecord);
	return keys.length === Object.keys(rightRecord).length && keys.every((key) => leftRecord[key] === rightRecord[key]);
}
function resolveMistralModelPatch(model) {
	const { reasoningEffortMap, ...reasoning } = resolveMistralReasoningCompat(model);
	const accepted = asOptionalObjectRecord(model.compat)?.supportedReasoningEfforts;
	const effortMap = reasoningEffortMap && !Array.isArray(accepted) ? completeEffortMap(reasoningEffortMap) : void 0;
	return {
		compat: {
			...MISTRAL_MODEL_TRANSPORT_PATCH,
			...reasoning,
			...reasoningEffortMap ? { reasoningEffortMap: effortMap?.completed ?? reasoningEffortMap } : {}
		},
		unlisted: effortMap?.unlisted ?? []
	};
}
function resolveMistralCompatPatch(model) {
	return resolveMistralModelPatch(model).compat;
}
function applyMistralModelCompat(model) {
	const compat = asOptionalObjectRecord(model.compat);
	const thinkingLevelMap = asOptionalObjectRecord(model.thinkingLevelMap);
	const patch = resolveMistralModelPatch(model);
	if (Object.entries(patch.compat).every(([key, value]) => sameValue(compat?.[key], value)) && patch.unlisted.every((level) => thinkingLevelMap?.[level] === null)) return model;
	return {
		...model,
		compat: {
			...compat,
			...patch.compat
		},
		...patch.unlisted.length > 0 ? { thinkingLevelMap: {
			...thinkingLevelMap,
			...Object.fromEntries(patch.unlisted.map((level) => [level, null]))
		} } : {}
	};
}
export { MISTRAL_BASE_URL, MISTRAL_DEFAULT_MODEL_ID, MISTRAL_DEFAULT_MODEL_REF, MISTRAL_MEDIUM_3_5_ID, MISTRAL_MODEL_TRANSPORT_PATCH, MISTRAL_SMALL_4_ID, MISTRAL_SMALL_LATEST_ID, applyMistralConfig, applyMistralModelCompat, applyMistralProviderConfig, buildMistralModelDefinition, buildMistralProvider, resolveMistralCompatPatch };
