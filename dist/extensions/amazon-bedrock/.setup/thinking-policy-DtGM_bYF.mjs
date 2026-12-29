import { resolveClaudeNativeThinkingLevelMap, supportsClaudeNativeMaxEffort, usesClaude5RequestContract } from "openclaw/plugin-sdk/provider-model-shared";
import { resolveClaudeFable5ModelIdentity as resolveClaudeFable5ModelIdentity$1, resolveClaudeMythos5ModelIdentity as resolveClaudeMythos5ModelIdentity$1, resolveClaudeOpus5ModelIdentity as resolveClaudeOpus5ModelIdentity$1, resolveClaudeSonnet5ModelIdentity as resolveClaudeSonnet5ModelIdentity$1, resolveClaudeThinkingProfile } from "openclaw/plugin-sdk/claude-model-runtime";
// extensions/amazon-bedrock/model-profiles/ergo.generated.ts
const AMAZON_BEDROCK_ERGO_DEFAULT_THINKING_LEVEL = "medium";
// extensions/amazon-bedrock/thinking-policy.ts
const AMAZON_ERGO_ID = "amazon.ergo-1.0";
function matchesAmazonErgoProfile(modelId, canonicalModelId) {
	return canonicalModelId === void 0 ? isAmazonErgoModel({ id: modelId }) : canonicalModelId === AMAZON_ERGO_ID;
}
function isAmazonErgoModel(model) {
	return model.id.split("/").at(-1)?.replace(/^(?:us|global)\./, "") === "amazon.ergo-1.0" || model.params?.canonicalModelId === "amazon.ergo-1.0";
}
function isClaude5BedrockModel(model) {
	return usesClaude5RequestContract(model);
}
function supportsBedrockNativeMaxEffort(modelId, params) {
	const modelRef = {
		id: modelId,
		params
	};
	return isClaude5BedrockModel(modelRef) || supportsClaudeNativeMaxEffort(modelRef);
}
function resolveBedrockNativeThinkingLevelMap(modelId, params) {
	const modelRef = {
		id: modelId,
		params
	};
	if (isAmazonErgoModel(modelRef)) return {
		off: null,
		minimal: null,
		xhigh: "xhigh",
		max: "max"
	};
	if (resolveClaudeFable5ModelIdentity$1(modelRef) || resolveClaudeMythos5ModelIdentity$1(modelRef)) return {
		off: "low",
		minimal: "low",
		xhigh: "xhigh",
		max: "max"
	};
	if (resolveClaudeOpus5ModelIdentity$1(modelRef)) return {
		xhigh: "xhigh",
		max: "max"
	};
	if (resolveClaudeSonnet5ModelIdentity$1(modelRef)) return {
		off: "low",
		minimal: "low",
		xhigh: "xhigh",
		max: "max"
	};
	return resolveClaudeNativeThinkingLevelMap(modelRef);
}
const ergoLevels = [
	{ id: "low" },
	{ id: "medium" },
	{ id: "high" },
	{ id: "xhigh" },
	{ id: "max" }
];
function resolveBedrockThinkingProfile(ctx) {
	const { modelId, params } = ctx;
	if (isAmazonErgoModel({
		id: modelId,
		params
	})) {
		const requested = ergoLevels.find(({ id }) => id === ctx.modelProfileDefaultThinkingLevel)?.id;
		const admitted = requested !== void 0 && ctx.provider === "amazon-bedrock" && ctx.agentRuntime === "openclaw" && (ctx.api == null || ctx.api === "bedrock-converse-stream") && matchesAmazonErgoProfile(modelId, params?.canonicalModelId) && ctx.thinkingLevelMap?.[requested] !== null && (ctx.reasoning === true || isAmazonErgoModel({ id: modelId }));
		return {
			levels: ergoLevels,
			defaultLevel: AMAZON_BEDROCK_ERGO_DEFAULT_THINKING_LEVEL,
			...admitted ? { requestedDefaultLevel: requested } : {},
			preserveWhenCatalogReasoningFalse: true
		};
	}
	return resolveClaudeThinkingProfile(modelId.trim(), params, { includeNativeMax: true });
}
export { resolveBedrockNativeThinkingLevelMap as a, matchesAmazonErgoProfile as i, isAmazonErgoModel as n, resolveBedrockThinkingProfile as o, isClaude5BedrockModel as r, supportsBedrockNativeMaxEffort as s, AMAZON_ERGO_ID as t };
