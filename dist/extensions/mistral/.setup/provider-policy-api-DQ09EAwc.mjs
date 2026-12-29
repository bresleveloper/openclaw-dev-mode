import { t as openclaw_plugin_default } from "./openclaw.plugin-BuWkyTl6.mjs";
import { asOptionalObjectRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
import { resolveEffortThinkingProfile } from "openclaw/plugin-sdk/provider-thinking-runtime";
// extensions/mistral/model-profiles/api-reasoning.generated.ts
const MISTRAL_API_REASONING_DEFAULT_THINKING_LEVELS = /* @__PURE__ */ new Map([["zai-glm-5-4", "high"], ["deepseek-v4-1-flash-1017", "high"]]);
// extensions/mistral/provider-policy-api.ts
const MISTRAL_SMALL_LATEST_ID = "mistral-small-latest";
const MISTRAL_SMALL_4_ID = "mistral-small-2603";
const MISTRAL_MEDIUM_3_5_ID = "mistral-medium-3-5";
const ADAPTIVE_EFFORT = "high";
const ENABLED_THINKING_LEVELS = [
	"minimal",
	"low",
	"medium",
	"high",
	"xhigh",
	"max"
];
const canonicalLevels = /* @__PURE__ */ new Set([
	"off",
	...ENABLED_THINKING_LEVELS,
	"adaptive"
]);
function readEffortMap(value) {
	const record = asOptionalObjectRecord(value);
	if (!record) return;
	const efforts = /* @__PURE__ */ new Map();
	for (const [key, effort] of Object.entries(record)) {
		if (typeof effort !== "string" || !effort.trim()) continue;
		const normalized = key.trim().toLowerCase();
		const level = canonicalLevels.has(normalized) ? normalized : key;
		if (key === level || !efforts.has(level)) efforts.set(level, effort.trim());
	}
	return efforts.size ? Object.fromEntries(efforts) : void 0;
}
const BUNDLED_REASONING_EFFORT_MAPS = new Map(openclaw_plugin_default.modelCatalog.providers.mistral.models.flatMap((row) => {
	const map = readEffortMap(row.thinkingLevelMap);
	if (!map) return [];
	const levels = row.compat?.adaptiveThinking === true ? {
		...map,
		adaptive: ADAPTIVE_EFFORT
	} : map;
	return [[row.id, levels]];
}));
function readSupportedReasoningEfforts(compat) {
	const efforts = compat?.supportedReasoningEfforts;
	return Array.isArray(efforts) && efforts.length > 0 ? efforts : void 0;
}
function resolveMistralReasoningCompat(model) {
	const compat = asOptionalObjectRecord(model.compat);
	if (compat?.supportsReasoningEffort === false || Array.isArray(compat?.supportedReasoningEfforts) && compat.supportedReasoningEfforts.length === 0) return { supportsReasoningEffort: false };
	const bundled = model.id === void 0 ? void 0 : BUNDLED_REASONING_EFFORT_MAPS.get(model.id);
	const rowLevels = readEffortMap(model.thinkingLevelMap);
	const authored = readEffortMap(compat?.reasoningEffortMap);
	if (rowLevels || authored) {
		const levels = {
			...bundled,
			...rowLevels,
			...authored
		};
		if (compat?.adaptiveThinking === true && levels.adaptive === void 0) levels.adaptive = ADAPTIVE_EFFORT;
		return {
			supportsReasoningEffort: true,
			reasoningEffortMap: levels
		};
	}
	const accepted = readSupportedReasoningEfforts(compat);
	if (accepted) {
		const levels = Object.entries(bundled ?? {}).filter(([level, effort]) => accepted.includes(effort) && (level !== "off" || effort === "none"));
		return levels.length ? {
			supportsReasoningEffort: true,
			reasoningEffortMap: Object.fromEntries(levels)
		} : { supportsReasoningEffort: true };
	}
	if (bundled) return {
		supportsReasoningEffort: true,
		reasoningEffortMap: bundled
	};
	return { supportsReasoningEffort: compat?.supportsReasoningEffort === true };
}
function resolveThinkingProfile(context) {
	if (context.agentRuntime && !["auto", "openclaw"].includes(context.agentRuntime)) return;
	const { supportsReasoningEffort, reasoningEffortMap } = resolveMistralReasoningCompat({
		id: context.modelId,
		compat: context.compat,
		thinkingLevelMap: context.thinkingLevelMap
	});
	if (supportsReasoningEffort) {
		const accepted = context.compat?.supportedReasoningEfforts?.map((effort) => effort.trim()).filter(Boolean);
		const bundled = openclaw_plugin_default.modelCatalog.providers.mistral.models.find((row) => row.id === context.modelId)?.compat;
		const bundledMap = BUNDLED_REASONING_EFFORT_MAPS.get(context.modelId);
		if (bundledMap) {
			const fallback = MISTRAL_API_REASONING_DEFAULT_THINKING_LEVELS.get(context.modelId);
			const defaultLevel = bundled?.defaultThinkingLevel ?? fallback;
			const configured = readEffortMap(context.compat?.reasoningEffortMap);
			const mapping = reasoningEffortMap ?? bundledMap;
			const adaptive = context.compat?.adaptiveThinking ?? bundled?.adaptiveThinking;
			const levels = [
				"off",
				...ENABLED_THINKING_LEVELS,
				"adaptive"
			].filter((level) => {
				if (level === "adaptive" ? !adaptive : context.thinkingLevelMap?.[level] === null) return false;
				if (bundled?.thinkingLevels && !bundled.thinkingLevels.includes(level) && !configured?.[level]) return false;
				const effort = level === "adaptive" ? mapping?.high : mapping?.[level];
				if (level === "adaptive" && (context.thinkingLevelMap?.high === null || context.thinkingLevelMap?.medium === null || mapping?.medium !== effort || mapping?.adaptive !== void 0 && mapping.adaptive !== effort)) return false;
				return effort !== void 0 && (!accepted?.length || accepted.includes(effort));
			}).map((id) => ({ id }));
			if (!levels.length) return {
				levels: [{ id: "off" }],
				defaultLevel: "off"
			};
			const requested = context.modelProfileDefaultThinkingLevel;
			return {
				levels,
				defaultLevel: levels.find(({ id }) => id === defaultLevel)?.id ?? levels.at(-1)?.id,
				...fallback !== void 0 && requested !== void 0 && levels.some(({ id }) => id === requested) ? { requestedDefaultLevel: requested } : {}
			};
		}
		if (accepted?.length) {
			const mapping = reasoningEffortMap ?? {};
			const levels = [...accepted, ...Object.keys(mapping)].filter((level) => accepted.includes(mapping[level] ?? level));
			const profile = levels.length ? resolveEffortThinkingProfile(levels) : void 0;
			if (!profile) return {
				levels: [{ id: "off" }],
				defaultLevel: "off"
			};
			return profile;
		}
		if (!reasoningEffortMap || ENABLED_THINKING_LEVELS.some((level) => reasoningEffortMap[level])) return;
	}
	return {
		levels: [{ id: "off" }],
		defaultLevel: "off"
	};
}
function resolveModelRoutes(context) {
	const { baseUrl } = openclaw_plugin_default.modelCatalog.providers.mistral;
	const api = "openai-completions";
	if (context.provider !== "mistral" || context.capability || context.requestTransportOverrides === "present" || [
		context.configuredModel,
		context.configuredProvider,
		...context.observedRoutes ?? []
	].some((route) => route?.api != null && route.api !== api || route?.baseUrl != null && (typeof route.baseUrl !== "string" || route.baseUrl.trim().replace(/\/+$/, "") !== baseUrl))) return null;
	return {
		kind: "routes",
		routes: [{
			api,
			baseUrl,
			authRequirement: "api-key",
			requestTransportOverrides: "none",
			runtimePolicy: { compatibleIds: ["openclaw", "acp-vibe"] }
		}]
	};
}
export { resolveMistralReasoningCompat as a, MISTRAL_SMALL_LATEST_ID as i, MISTRAL_MEDIUM_3_5_ID as n, resolveModelRoutes as o, MISTRAL_SMALL_4_ID as r, resolveThinkingProfile as s, ENABLED_THINKING_LEVELS as t };
