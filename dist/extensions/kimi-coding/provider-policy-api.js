import { t as openclaw_plugin_default } from "./.setup/openclaw.plugin-CmN7FDHv.mjs";
// extensions/kimi-coding/provider-policy-api.ts
const MODELS = openclaw_plugin_default.modelCatalog.providers.kimi.models;
const MODEL_ALIASES = Object.entries(openclaw_plugin_default.modelIdNormalization.providers.kimi.aliases);
const KIMI_CODING_MODEL_ID = openclaw_plugin_default.modelCatalog.providers.kimi.defaultModel;
const KIMI_CODING_HIGHSPEED_MODEL_ID = "kimi-for-coding-highspeed";
const KIMI_CODING_ON = "low";
function withAliases(modelIds) {
	const ids = new Set(modelIds);
	for (const [alias, modelId] of MODEL_ALIASES) if (ids.has(modelId)) ids.add(alias);
	return ids;
}
const KIMI_ENABLED_ONLY_MODEL_IDS = withAliases([...MODELS.flatMap((row) => row.thinkingLevelMap && "off" in row.thinkingLevelMap && row.thinkingLevelMap.off === null ? [row.id] : []), KIMI_CODING_HIGHSPEED_MODEL_ID]);
const KIMI_DISABLED_OVERRIDE_MODEL_IDS = withAliases([KIMI_CODING_MODEL_ID, KIMI_CODING_HIGHSPEED_MODEL_ID]);
const KIMI_THINKING_EFFORTS = {
	minimal: "low",
	low: "low",
	medium: "high",
	high: "high",
	xhigh: "max",
	max: "max"
};
const KIMI_THINKING_LEVELS = [
	{ id: "off" },
	{ id: "minimal" },
	{ id: "low" },
	{ id: "medium" },
	{ id: "high" },
	{ id: "adaptive" },
	{ id: "xhigh" },
	{ id: "max" }
];
const KIMI_EFFORT_DEFAULTS = new Map(MODELS.flatMap(({ id, compat }) => {
	if (!compat?.supportedReasoningEfforts) return [];
	return [[id, KIMI_THINKING_LEVELS.find((entry) => entry.id === compat.defaultThinkingLevel)?.id]];
}));
for (const [alias, modelId] of MODEL_ALIASES) if (KIMI_EFFORT_DEFAULTS.has(modelId)) KIMI_EFFORT_DEFAULTS.set(alias, KIMI_EFFORT_DEFAULTS.get(modelId));
KIMI_EFFORT_DEFAULTS.set("kimi-k3", "high");
function isKimiEffortModelId(modelId) {
	return KIMI_EFFORT_DEFAULTS.has(modelId.trim().toLowerCase());
}
function resolveKimiEffortDefault(modelId) {
	return KIMI_EFFORT_DEFAULTS.get(modelId.trim().toLowerCase());
}
function isKimiCodeEnabledOnlyModelId(modelId) {
	return KIMI_ENABLED_ONLY_MODEL_IDS.has(modelId.trim().toLowerCase());
}
function rejectsKimiDisabledThinking(modelId) {
	return isKimiCodeEnabledOnlyModelId(modelId) && !KIMI_DISABLED_OVERRIDE_MODEL_IDS.has(modelId.trim().toLowerCase());
}
function resolveThinkingProfile(ctx) {
	const { modelId } = ctx;
	const normalized = modelId.trim().toLowerCase();
	if (KIMI_EFFORT_DEFAULTS.has(normalized)) return {
		levels: isKimiCodeEnabledOnlyModelId(modelId) ? KIMI_THINKING_LEVELS.filter(({ id }) => id !== "off") : KIMI_THINKING_LEVELS,
		defaultLevel: normalized === "kimi-k3" ? "off" : KIMI_EFFORT_DEFAULTS.get(normalized),
		preserveWhenCatalogReasoningFalse: true
	};
	if (isKimiCodeEnabledOnlyModelId(modelId)) return {
		levels: [{
			id: "low",
			label: "on"
		}],
		defaultLevel: "low",
		...modelId === KIMI_CODING_HIGHSPEED_MODEL_ID && openclaw_plugin_default.providers.includes(ctx.provider) && ctx.agentRuntime === "openclaw" && (ctx.api === "anthropic-messages" || ctx.api === "openai-completions") && ctx.modelProfileId === "openclaw/kimi-coding" && ctx.modelProfileDefaultThinkingLevel === "low" && ctx.thinkingLevelMap?.["low"] !== null ? { requestedDefaultLevel: ctx.modelProfileDefaultThinkingLevel } : {}
	};
	return {
		levels: [{
			id: "off",
			label: "off"
		}, {
			id: "low",
			label: "on"
		}],
		defaultLevel: "off"
	};
}
export { KIMI_CODING_ON, KIMI_THINKING_EFFORTS, isKimiCodeEnabledOnlyModelId, isKimiEffortModelId, rejectsKimiDisabledThinking, resolveKimiEffortDefault, resolveThinkingProfile };
