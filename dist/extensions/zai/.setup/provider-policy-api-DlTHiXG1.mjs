// extensions/zai/model-profiles/glm-5-2.generated.ts
const ZAI_GLM_52_DEFAULT_THINKING_LEVELS = /* @__PURE__ */ new Map([["glm-5.2", "off"]]);
// extensions/zai/model-profiles/glm-5-3.generated.ts
const ZAI_GLM_53_DEFAULT_THINKING_LEVELS = /* @__PURE__ */ new Map([
	["glm-5.3", "max"],
	["glm-5.3-flash", "max"],
	["glm-5.3-flashx", "max"],
	["glm-5.3-flashx-legal", "max"]
]);
// extensions/zai/model-profiles/glm-binary.generated.ts
const ZAI_GLM_BINARY_DEFAULT_THINKING_LEVELS = /* @__PURE__ */ new Map([
	["glm-5-turbo", "off"],
	["glm-5v-turbo", "off"],
	["glm-5.1", "off"]
]);
// extensions/zai/provider-policy-api.ts
const ZAI_REASONING_EFFORT_MAPS = {
	"5.2": {
		low: "high",
		medium: "high",
		high: "high",
		adaptive: "high",
		xhigh: "max",
		max: "max"
	},
	"5.3": {
		off: "low",
		minimal: "low",
		low: "low",
		medium: "high",
		high: "high",
		xhigh: "max",
		adaptive: "max",
		max: "max"
	}
};
function resolveGlmReasoningEffortVersion(modelId) {
	const normalized = modelId.trim().toLowerCase();
	if (normalized.startsWith("glm-5.3")) return "5.3";
	return normalized.startsWith("glm-5.2") ? "5.2" : void 0;
}
function resolveZaiReasoningEffort(modelId, thinkingLevel) {
	const version = resolveGlmReasoningEffortVersion(modelId);
	return version && thinkingLevel ? ZAI_REASONING_EFFORT_MAPS[version][thinkingLevel] : void 0;
}
function zaiReasoningEffortTiers(modelId) {
	return resolveGlmReasoningEffortVersion(modelId) === "5.3" ? [
		"low",
		"high",
		"max"
	] : ["high", "max"];
}
function resolveThinkingProfile(ctx) {
	const version = resolveGlmReasoningEffortVersion(ctx.modelId);
	if (version === "5.3") {
		const profileLevel = ZAI_GLM_53_DEFAULT_THINKING_LEVELS.get(ctx.modelId);
		const requestedDefaultLevel = ctx.modelId.trim().toLowerCase() === "glm-5.3" || profileLevel !== void 0 && !(ctx.modelProfileDefaultThinkingLevel === "max" && ctx.thinkingLevelMap?.max === null) ? ctx.modelProfileDefaultThinkingLevel : void 0;
		return {
			levels: [
				{
					id: "low",
					label: "low"
				},
				{
					id: "high",
					label: "high"
				},
				{
					id: "max",
					label: "max"
				}
			],
			defaultLevel: profileLevel ?? "max",
			...requestedDefaultLevel !== void 0 ? { requestedDefaultLevel } : {}
		};
	}
	if (version === "5.2") {
		const requestedDefaultLevel = ctx.modelId.trim().toLowerCase() === "glm-5.2" ? ctx.modelProfileDefaultThinkingLevel : void 0;
		return {
			levels: [
				{
					id: "off",
					label: "off"
				},
				{
					id: "low",
					label: "low"
				},
				{
					id: "high",
					label: "high"
				},
				{
					id: "max",
					label: "max"
				}
			],
			defaultLevel: ZAI_GLM_52_DEFAULT_THINKING_LEVELS.get(ctx.modelId) ?? "off",
			...requestedDefaultLevel !== void 0 ? { requestedDefaultLevel } : {}
		};
	}
	const profileLevel = ctx.provider === "zai" ? ZAI_GLM_BINARY_DEFAULT_THINKING_LEVELS.get(ctx.modelId) : void 0;
	const requested = ctx.modelProfileDefaultThinkingLevel;
	const canRequest = profileLevel !== void 0 && (requested === "off" || requested === "low") && ctx.thinkingLevelMap?.[requested] !== null;
	return {
		levels: [{
			id: "off",
			label: "off"
		}, {
			id: "low",
			label: "on"
		}],
		defaultLevel: profileLevel ?? "off",
		...canRequest ? { requestedDefaultLevel: requested } : {}
	};
}
export { resolveZaiReasoningEffort as n, zaiReasoningEffortTiers as r, resolveThinkingProfile as t };
