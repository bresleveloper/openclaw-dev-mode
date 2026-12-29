import { matchesExactOrPrefix, resolveClaudeThinkingProfile } from "openclaw/plugin-sdk/provider-model-shared";
import { normalizeLowercaseStringOrEmpty } from "openclaw/plugin-sdk/string-coerce-runtime";
import { resolveVendorModelRow } from "openclaw/plugin-sdk/vendor-model-row-runtime";
import { resolveEffortThinkingProfile } from "openclaw/plugin-sdk/provider-thinking-runtime";
// extensions/vercel-ai-gateway/thinking.ts
const UPSTREAM_OPENAI_PREFIX = "openai/";
const UPSTREAM_ANTHROPIC_PREFIX = "anthropic/";
const BASE_OPENAI_THINKING_LEVELS = [
	{ id: "off" },
	{ id: "minimal" },
	{ id: "low" },
	{ id: "medium" },
	{ id: "high" }
];
const VERCEL_OPENAI_XHIGH_MODEL_IDS = [
	"gpt-5.5",
	"gpt-5.5-pro",
	"gpt-5.4",
	"gpt-5.4-pro",
	"gpt-5.4-mini",
	"gpt-5.4-nano",
	"gpt-5.3-codex",
	"gpt-5.2",
	"gpt-5.2-codex",
	"gpt-5.1-codex"
];
function stripTrustedUpstreamPrefix(modelId, prefix) {
	const normalized = normalizeLowercaseStringOrEmpty(modelId);
	if (!normalized.startsWith(prefix)) return null;
	return normalized.slice(prefix.length).trim() || null;
}
function resolveVercelAiGatewayThinkingProfile(modelId, params) {
	const openAiModelId = stripTrustedUpstreamPrefix(modelId, UPSTREAM_OPENAI_PREFIX);
	if (openAiModelId) {
		const vendorProfile = resolveEffortThinkingProfile(resolveVendorModelRow({
			provider: "vercel-ai-gateway",
			modelId
		})?.compat?.supportedReasoningEfforts);
		if (vendorProfile) return {
			...vendorProfile,
			levels: vendorProfile.levels.filter((level) => level.id !== "max")
		};
		return matchesExactOrPrefix(openAiModelId, VERCEL_OPENAI_XHIGH_MODEL_IDS) ? { levels: [...BASE_OPENAI_THINKING_LEVELS, { id: "xhigh" }] } : void 0;
	}
	const anthropicModelId = stripTrustedUpstreamPrefix(modelId, UPSTREAM_ANTHROPIC_PREFIX);
	if (anthropicModelId) {
		const profile = resolveClaudeThinkingProfile(anthropicModelId, params);
		return profile.defaultLevel || profile.levels.some((level) => level.id === "adaptive" || level.id === "xhigh" || level.id === "max") ? profile : void 0;
	}
}
export { resolveVercelAiGatewayThinkingProfile };
