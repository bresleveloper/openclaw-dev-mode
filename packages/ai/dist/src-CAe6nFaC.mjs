import { i as asOptionalRecord } from "./record-coerce-zblOdUzZ.mjs";
import "./diagnostics-BNvOQRz4.mjs";
import "./validation-jTFQGI3h.mjs";
// packages/llm-core/src/model-contracts/anthropic.ts
function readListedClaudeCapability(ref, capability) {
	const listed = ref.params?.claudeCapabilities;
	if (typeof listed !== "object" || listed === null) return;
	const value = Reflect.get(listed, capability);
	return typeof value === "boolean" ? value : void 0;
}
const CLAUDE_FABLE_5_THINKING_PROFILE = {
	levels: [
		{ id: "low" },
		{ id: "medium" },
		{ id: "high" },
		{ id: "xhigh" },
		{ id: "max" }
	],
	defaultLevel: "medium",
	preserveWhenCatalogReasoningFalse: true
};
const CLAUDE_SONNET_5_THINKING_PROFILE = {
	levels: [
		{ id: "off" },
		{ id: "minimal" },
		{ id: "low" },
		{ id: "medium" },
		{ id: "high" },
		{ id: "xhigh" },
		{ id: "adaptive" },
		{ id: "max" }
	],
	defaultLevel: "high"
};
const CLAUDE_OPUS_5_THINKING_PROFILE = CLAUDE_SONNET_5_THINKING_PROFILE;
const CLAUDE_OPUS_55_THINKING_PROFILE = CLAUDE_FABLE_5_THINKING_PROFILE;
const CLAUDE_SONNET_55_THINKING_PROFILE = {
	levels: [
		{ id: "off" },
		{ id: "low" },
		{ id: "medium" },
		{ id: "high" },
		{ id: "xhigh" },
		{ id: "max" }
	],
	defaultLevel: "high"
};
const CLAUDE_HAIKU_55_THINKING_PROFILE = {
	...CLAUDE_SONNET_55_THINKING_PROFILE,
	defaultLevel: "medium"
};
function resolveClaude55Identity(normalized, family) {
	if (normalized === family || normalized === `${family}-5-5`) return `claude-${family}-5-5`;
	return /^claude-(haiku|sonnet|opus)-5-5(?=$|[^a-z0-9])/.exec(normalized)?.[1] === family ? normalized : void 0;
}
function resolveClaudeHaiku55ModelIdentity(ref) {
	return resolveClaude55Identity(resolveClaudeModelIdentity(ref), "haiku");
}
function resolveClaudeModelIdentity(ref) {
	const modelId = ((typeof ref.params?.canonicalModelId === "string" ? ref.params.canonicalModelId : void 0) ?? ref.id)?.trim().toLowerCase() ?? "";
	const normalized = (modelId.startsWith("anthropic/") ? modelId.slice(10) : modelId).replace(/[._\s]+/g, "-");
	const match = /(?:^|[-/])(claude-[^/]+)$/.exec(normalized);
	if (normalized === "opus" || normalized === "sonnet") return `claude-${normalized}-5-6`;
	if (normalized === "opus-5-6" || normalized === "sonnet-5-6") return `claude-${normalized}`;
	return match?.[1] ?? normalized;
}
function matchClaudeModelIdentity(normalized, pattern) {
	const match = pattern.exec(normalized);
	return match ? normalized.slice(match.index + (match[0].startsWith("-") ? 1 : 0)) : void 0;
}
function resolveClaudeFable5ModelIdentity(ref) {
	return matchClaudeModelIdentity(resolveClaudeModelIdentity(ref), /(?:^|-)claude-fable-5(?=$|[^a-z0-9])/);
}
function resolveClaudeMythos5ModelIdentity(ref) {
	return matchClaudeModelIdentity(resolveClaudeModelIdentity(ref), /(?:^|-)claude-mythos-5(?=$|[^a-z0-9])/);
}
function resolveClaudeContractId(ref) {
	const identity = resolveClaudeModelIdentity(ref);
	if (identity.startsWith("claude-")) return identity;
	return resolveClaudeOpus5ModelIdentity(ref) ?? resolveClaudeSonnet5ModelIdentity(ref) ?? resolveClaudeHaiku55ModelIdentity(ref);
}
function release(...ids) {
	return String.raw`(?:${ids.join("|")})(?!-\d(?!\d))`;
}
function releases(...patterns) {
	return new RegExp(String.raw`(?:^|-)(?:${patterns.join("|")})(?=$|[^a-z0-9])`);
}
const PRE_CLAUDE_5 = String.raw`claude-(?:3|(?:opus|sonnet|haiku)-4)`;
const CLAUDE_UNBOUND_THINKING = releases(PRE_CLAUDE_5, release("claude-opus-5", "claude-sonnet-5", "claude-fable-5", "claude-mythos-5"), release("claude-mythos-preview"));
const CLAUDE_OPTIONAL_THINKING = releases(PRE_CLAUDE_5, release("claude-opus-5", "claude-sonnet-5", "claude-sonnet-5-5", "claude-haiku-5-5"));
const CLAUDE_WITHOUT_ADAPTIVE_THINKING = releases(String.raw`claude-(?:3|(?:opus|sonnet|haiku)-4(?:-[0-5](?!\d))?(?!-\d(?!\d)))`);
const CLAUDE_BEFORE_5_CONTRACT = releases(PRE_CLAUDE_5, release("claude-mythos-preview"));
const CLAUDE_ASSISTANT_PREFILL = releases(PRE_CLAUDE_5, release("claude-mythos-preview", "claude-fable-5", "claude-fable-5-1"), release("claude-mythos-5", "claude-mythos-5-1"));
const CLAUDE_WITHOUT_FAST_MODE = releases(release("claude-opus-5-6", "claude-sonnet-5-6"), String.raw`claude-(?:3|haiku-4|sonnet-4|opus-4(?!-8(?!\d)))`, release("claude-sonnet-5", "claude-sonnet-5-5", "claude-haiku-5-5"), release("claude-fable-5", "claude-fable-5-1"), release("claude-mythos-5", "claude-mythos-5-1", "claude-mythos-preview"));
const CLAUDE_SAMPLING_PARAMETERS = releases(String.raw`claude-(?:3|haiku-4|sonnet-4|opus-4(?!-[78](?!\d)))`);
function bindsClaudeThinkingPrefix(ref) {
	const id = resolveClaudeContractId(ref);
	return id !== void 0 && !CLAUDE_UNBOUND_THINKING.test(id);
}
function usesClaude5RequestContract(ref) {
	const id = resolveClaudeContractId(ref);
	return id !== void 0 && !CLAUDE_BEFORE_5_CONTRACT.test(id);
}
function rejectsClaudeAssistantPrefill(ref) {
	const id = resolveClaudeContractId(ref);
	return id !== void 0 && !CLAUDE_ASSISTANT_PREFILL.test(id);
}
function supportsClaudeInHistorySystemMessages(ref) {
	return resolveClaudeHaiku55ModelIdentity(ref) !== void 0 || resolveClaudeOpus5ModelIdentity(ref) !== void 0 || resolveClaudeSonnet5ModelIdentity(ref) !== void 0 || resolveClaudeFable5ModelIdentity(ref) !== void 0 || resolveClaudeMythos5ModelIdentity(ref) !== void 0 || /^claude-opus-4-8(?=$|[^a-z0-9])/.test(resolveClaudeModelIdentity(ref));
}
function requiresClaudeMandatoryAdaptiveThinking(ref) {
	const disabledThinking = readListedClaudeCapability(ref, "disabledThinking");
	if (disabledThinking !== void 0) return !disabledThinking && !requiresClaudeBetweenToolsThinking(ref) && supportsClaudeAdaptiveThinking(ref);
	const id = resolveClaudeContractId(ref);
	return id !== void 0 && !CLAUDE_OPTIONAL_THINKING.test(id);
}
function resolveClaudeOpusSonnet56ModelIdentity(ref) {
	const id = resolveClaudeModelIdentity(ref);
	if (/^claude-opus-5-6(?=$|[^a-z0-9])/.test(id)) return "claude-opus-5-6";
	return /^claude-sonnet-5-6(?=$|[^a-z0-9])/.test(id) ? "claude-sonnet-5-6" : void 0;
}
function resolveClaudeSonnet5ModelIdentity(ref) {
	const normalized = resolveClaudeModelIdentity(ref);
	const sonnet55Identity = resolveClaude55Identity(normalized, "sonnet");
	if (sonnet55Identity) return sonnet55Identity;
	if (normalized === "sonnet-5") return "claude-sonnet-5";
	return matchClaudeModelIdentity(normalized, /(?:^|-)claude-sonnet-5(?=$|[^a-z0-9])/);
}
function resolveClaudeSonnet55ModelIdentity(ref) {
	return resolveClaude55Identity(resolveClaudeModelIdentity(ref), "sonnet");
}
function requiresClaudeBetweenToolsThinking(ref) {
	return resolveClaudeSonnet55ModelIdentity(ref) !== void 0;
}
function resolveClaudeOpus5ModelIdentity(ref) {
	const normalized = resolveClaudeModelIdentity(ref);
	const opus55Identity = resolveClaude55Identity(normalized, "opus");
	if (opus55Identity) return opus55Identity;
	if (normalized === "opus-5") return "claude-opus-5";
	return matchClaudeModelIdentity(normalized, /(?:^|-)claude-opus-5(?=$|[^a-z0-9])/);
}
function resolveClaudeOpus55ModelIdentity(ref) {
	return resolveClaude55Identity(resolveClaudeModelIdentity(ref), "opus");
}
function isReleasedAdaptiveClaudeGeneration(ref) {
	const modelId = resolveClaudeModelIdentity(ref);
	return resolveClaudeHaiku55ModelIdentity(ref) !== void 0 || resolveClaudeOpus5ModelIdentity(ref) !== void 0 || resolveClaudeSonnet5ModelIdentity(ref) !== void 0 || /(?:^|-)claude-(?:fable-5|mythos-(?:5|preview)|opus-4-(?:6|7|8)|sonnet-4-6)(?=$|[^a-z0-9])/.test(modelId);
}
function resolveClaudeMessagesThinkingProfile(ref) {
	if (resolveClaudeOpusSonnet56ModelIdentity(ref)) return CLAUDE_FABLE_5_THINKING_PROFILE;
	if (resolveClaudeHaiku55ModelIdentity(ref)) return CLAUDE_HAIKU_55_THINKING_PROFILE;
	if (resolveClaudeOpus55ModelIdentity(ref)) return CLAUDE_OPUS_55_THINKING_PROFILE;
	if (resolveClaudeSonnet55ModelIdentity(ref)) return CLAUDE_SONNET_55_THINKING_PROFILE;
	if (resolveClaudeFable5ModelIdentity(ref)) return CLAUDE_FABLE_5_THINKING_PROFILE;
}
function supportsClaudeAdaptiveThinking(ref) {
	const listed = readListedClaudeCapability(ref, "adaptiveThinking");
	if (listed !== void 0) return listed;
	const id = resolveClaudeContractId(ref);
	return id !== void 0 && !CLAUDE_WITHOUT_ADAPTIVE_THINKING.test(id);
}
function supportsClaude1MContext(ref) {
	return isReleasedAdaptiveClaudeGeneration(ref);
}
function supportsClaudeFastMode(ref) {
	const id = resolveClaudeContractId(ref);
	return id !== void 0 && !CLAUDE_WITHOUT_FAST_MODE.test(id);
}
function supportsClaudeNativeMaxEffort(ref) {
	const listed = readListedClaudeCapability(ref, "maxEffort");
	if (listed !== void 0) return listed;
	const modelId = resolveClaudeModelIdentity(ref);
	return resolveClaudeHaiku55ModelIdentity(ref) !== void 0 || resolveClaudeOpus5ModelIdentity(ref) !== void 0 || resolveClaudeSonnet5ModelIdentity(ref) !== void 0 || /(?:^|-)claude-(?:fable-5|mythos-5|opus-4-(?:6|7|8)|sonnet-4-6)(?=$|[^a-z0-9])/.test(modelId);
}
function supportsClaudeNativeXhighEffort(ref) {
	const listed = readListedClaudeCapability(ref, "xhighEffort");
	if (listed !== void 0) return listed;
	const modelId = resolveClaudeModelIdentity(ref);
	return resolveClaudeHaiku55ModelIdentity(ref) !== void 0 || resolveClaudeOpus5ModelIdentity(ref) !== void 0 || resolveClaudeSonnet5ModelIdentity(ref) !== void 0 || /(?:^|-)claude-(?:fable-5|mythos-5|opus-4-(?:7|8))(?=$|[^a-z0-9])/.test(modelId);
}
function requiresClaudeDefaultSampling(ref) {
	const id = resolveClaudeContractId(ref);
	return id !== void 0 && !CLAUDE_SAMPLING_PARAMETERS.test(id);
}
function resolveClaudeNativeThinkingLevelMap(ref) {
	if (ref.thinkingLevelMap !== void 0) return ref.thinkingLevelMap;
	if (!supportsClaudeNativeMaxEffort(ref)) return;
	return {
		xhigh: supportsClaudeNativeXhighEffort(ref) ? "xhigh" : null,
		max: "max"
	};
}
// packages/llm-core/src/usage-cost.ts
const sortedPricingTiers = /* @__PURE__ */ new WeakMap();
const finiteOrZero = (value) => typeof value === "number" && Number.isFinite(value) ? value : 0;
function normalizeTieredPricing(raw) {
	if (!raw || raw.length === 0) return;
	const result = [];
	for (const tier of raw) {
		const range = tier.range;
		const start = Array.isArray(range) && typeof range[0] === "number" ? range[0] : NaN;
		if (!Number.isFinite(start)) continue;
		const rawEnd = range.length >= 2 ? range[1] : null;
		const end = typeof rawEnd === "number" && Number.isFinite(rawEnd) && rawEnd > start ? rawEnd : Infinity;
		if (!Number.isFinite(tier.input) || !Number.isFinite(tier.output) || !Number.isFinite(tier.cacheRead) || !Number.isFinite(tier.cacheWrite)) continue;
		result.push({
			input: tier.input,
			output: tier.output,
			cacheRead: tier.cacheRead,
			cacheWrite: tier.cacheWrite,
			range: [start, end]
		});
	}
	return result.length > 0 ? result.toSorted((a, b) => a.range[0] - b.range[0]) : void 0;
}
function normalizeModelCostConfig(cost) {
	const normalizedTiers = normalizeTieredPricing(cost.tieredPricing);
	return {
		input: cost.input,
		output: cost.output,
		cacheRead: cost.cacheRead,
		cacheWrite: cost.cacheWrite,
		...cost.unpriced?.length ? { unpriced: cost.unpriced } : {},
		...normalizedTiers ? { tieredPricing: normalizedTiers } : {}
	};
}
function normalizeResolvedPricing(cost) {
	return normalizeModelCostConfig({
		input: finiteOrZero(cost.input),
		output: finiteOrZero(cost.output),
		cacheRead: finiteOrZero(cost.cacheRead),
		cacheWrite: finiteOrZero(cost.cacheWrite),
		...cost.unpriced?.length ? { unpriced: cost.unpriced } : {},
		...cost.tieredPricing ? { tieredPricing: cost.tieredPricing } : {}
	});
}
function selectPricingRates(cost, promptTokens) {
	const tiers = cost.tieredPricing;
	if (!tiers?.length) return cost;
	let sorted = sortedPricingTiers.get(tiers);
	if (!sorted) {
		sorted = normalizeTieredPricing(tiers) ?? [];
		sortedPricingTiers.set(tiers, sorted);
	}
	if (promptTokens <= 0) return sorted[0] ?? cost;
	return sorted.find((tier) => promptTokens >= tier.range[0] && promptTokens < tier.range[1]) ?? sorted.findLast((tier) => promptTokens >= tier.range[0]) ?? sorted[0] ?? cost;
}
function calculateUsageCost(usage, pricing) {
	const input = finiteOrZero(usage.input);
	const output = finiteOrZero(usage.output);
	const cacheRead = finiteOrZero(usage.cacheRead);
	const cacheWrite = finiteOrZero(usage.cacheWrite);
	const rates = selectPricingRates(pricing, input + cacheRead + cacheWrite);
	const cacheWrite1h = Math.min(cacheWrite, Math.max(0, finiteOrZero(usage.cacheWrite1h)));
	const cacheWrite5m = cacheWrite - cacheWrite1h;
	const unknown = pricing.unpriced;
	const knownInputRate = unknown?.includes("input") ? 0 : rates.input;
	const cost = {
		input: input * knownInputRate / 1e6,
		output: unknown?.includes("output") ? 0 : output * rates.output / 1e6,
		cacheRead: unknown?.includes("cacheRead") ? 0 : cacheRead * rates.cacheRead / 1e6,
		cacheWrite: unknown?.includes("cacheWrite") ? 0 : (cacheWrite5m * rates.cacheWrite + cacheWrite1h * knownInputRate * 2) / 1e6,
		total: 0
	};
	cost.total = cost.input + cost.output + cost.cacheRead + cost.cacheWrite;
	if (unknown?.some((bucket) => finiteOrZero(usage[bucket]) > 0 || bucket === "input" && cacheWrite1h > 0 || (bucket === "cacheRead" || bucket === "cacheWrite") && usage.cacheTelemetry?.state === "unavailable")) cost.status = cost.total > 0 ? "partial" : "unavailable";
	return cost;
}
function extractEmbeddingUsage(payload) {
	const usage = asOptionalRecord(asOptionalRecord(payload)?.usage);
	const promptTokens = normalizeUsageCount(usage?.prompt_tokens);
	const totalTokens = normalizeUsageCount(usage?.total_tokens);
	if (promptTokens === void 0 && totalTokens === void 0) return;
	return {
		promptTokens: promptTokens ?? totalTokens ?? 0,
		totalTokens: totalTokens ?? promptTokens ?? 0
	};
}
function normalizeUsageCount(value) {
	return typeof value === "number" && Number.isSafeInteger(value) && value >= 0 ? value : void 0;
}
export { supportsClaudeFastMode as A, resolveClaudeOpus55ModelIdentity as C, resolveClaudeSonnet5ModelIdentity as D, resolveClaudeSonnet55ModelIdentity as E, supportsClaudeNativeMaxEffort as M, supportsClaudeNativeXhighEffort as N, supportsClaude1MContext as O, usesClaude5RequestContract as P, resolveClaudeNativeThinkingLevelMap as S, resolveClaudeOpusSonnet56ModelIdentity as T, resolveClaudeFable5ModelIdentity as _, CLAUDE_FABLE_5_THINKING_PROFILE as a, resolveClaudeModelIdentity as b, CLAUDE_OPUS_5_THINKING_PROFILE as c, bindsClaudeThinkingPrefix as d, isReleasedAdaptiveClaudeGeneration as f, requiresClaudeMandatoryAdaptiveThinking as g, requiresClaudeDefaultSampling as h, normalizeResolvedPricing as i, supportsClaudeInHistorySystemMessages as j, supportsClaudeAdaptiveThinking as k, CLAUDE_SONNET_55_THINKING_PROFILE as l, requiresClaudeBetweenToolsThinking as m, extractEmbeddingUsage as n, CLAUDE_HAIKU_55_THINKING_PROFILE as o, rejectsClaudeAssistantPrefill as p, normalizeModelCostConfig as r, CLAUDE_OPUS_55_THINKING_PROFILE as s, calculateUsageCost as t, CLAUDE_SONNET_5_THINKING_PROFILE as u, resolveClaudeHaiku55ModelIdentity as v, resolveClaudeOpus5ModelIdentity as w, resolveClaudeMythos5ModelIdentity as x, resolveClaudeMessagesThinkingProfile as y };
