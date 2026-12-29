import { i as matchesAmazonErgoProfile } from "./thinking-policy-DtGM_bYF.mjs";
import { resolveClaudeModelIdentity } from "openclaw/plugin-sdk/claude-model-runtime";
// extensions/amazon-bedrock/bedrock-options.ts
function isCacheableClaudeVersion(id) {
	return /^claude-[a-z]+-\d+(?:[.-]\d)?(?:-\d{8})?(?:-v\d+(?::\d+)?)?$/i.test(id) && resolveBedrockClaudeCachePolicy(id) === "claude";
}
function isNamedBedrockCacheModel(id, canonicalModelId) {
	const name = /^(?:(?:us|us-gov|eu|ap|apac|au|jp|global)\.)?anthropic\.(.+)$/i.exec(id.trim())?.[1];
	return name !== void 0 && isCacheableClaudeVersion(name) && (typeof canonicalModelId !== "string" || isCacheableClaudeVersion(resolveClaudeModelIdentity({ id: canonicalModelId })));
}
function resolveModelProfileClasses(ctx) {
	if (ctx.provider !== "amazon-bedrock" || ctx.runtime !== "embedded" || ctx.classes.includes("openclaw:gpt-5-prompt")) return;
	const classId = matchesAmazonErgoProfile(ctx.modelId, ctx.catalogCanonicalModelId) ? "openclaw:amazon-bedrock-ergo" : isNamedBedrockCacheModel(ctx.modelId, ctx.catalogCanonicalModelId) ? "openclaw:amazon-bedrock-claude-cache" : void 0;
	if (!classId) return;
	return ctx.classes.includes(classId) ? ctx.classes : [...ctx.classes, classId];
}
function resolveBedrockCacheRetention(policy, options, nativeModel) {
	if (options.cacheRetention) return options.cacheRetention;
	if (policy === "nova") return "none";
	if (typeof process !== "undefined" && process.env.OPENCLAW_CACHE_RETENTION === "long") return "long";
	if (policy === "claude" && nativeModel?.provider === "amazon-bedrock" && nativeModel.api === "bedrock-converse-stream" && isNamedBedrockCacheModel(nativeModel.id, nativeModel.params?.canonicalModelId)) return options.cacheRetentionDefault ?? "short";
	return "short";
}
function resolveBedrockPromptCachePolicy(model) {
	const modelId = model.id.trim().toLowerCase().replace(/^arn:aws(?:-cn|-us-gov)?:bedrock:[^:]+:[^:]*:(?:foundation-model|inference-profile)\//, "").replace(/^(?:us|eu|apac|jp|global)\./, "");
	if (/^amazon\.nova-(?:micro|lite|pro|premier|2-lite)-v1:0$/.test(modelId)) return "nova";
	return resolveBedrockClaudeCachePolicy(resolveClaudeModelIdentity(model), model.name);
}
function resolveBedrockCachePoint(policy, retention) {
	if (!policy || retention === "none") return;
	return {
		type: "default",
		...policy === "claude" && retention === "long" ? { ttl: "1h" } : {}
	};
}
function resolveBedrockClaudeCachePolicy(modelId, modelName) {
	const candidates = [modelId, modelName].map((id) => resolveClaudeModelIdentity({ id }));
	if (!candidates.some((s) => s.includes("claude"))) return typeof process !== "undefined" && process.env.AWS_BEDROCK_FORCE_CACHE === "1" ? "claude-short" : void 0;
	if (candidates.some((candidate) => /^claude-(?:haiku-(?:4-5|5-5)|sonnet-(?:4-[56]|5(?:-[56])?)|opus-(?:4-[5-8]|5(?:-[56])?)|(?:fable|mythos)-5(?:-1)?)(?:$|-v\d|-\d{8}(?:-|$))/.test(candidate))) return "claude";
	return candidates.some((candidate) => candidate.includes("-4-") || /^claude-(?:fable-5|mythos-5|opus-5|sonnet-5|haiku-5|3-7-sonnet|3-5-haiku)/.test(candidate)) ? "claude-short" : void 0;
}
export { resolveModelProfileClasses as i, resolveBedrockCacheRetention as n, resolveBedrockPromptCachePolicy as r, resolveBedrockCachePoint as t };
