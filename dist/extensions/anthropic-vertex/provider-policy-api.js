import { r as resolveAnthropicVertexRegionFromBaseUrl } from "./.setup/region-endpoint-H7pB4ZXG.mjs";
import { resolveClaudeOpusSonnet56ModelIdentity, resolveClaudeThinkingProfile } from "openclaw/plugin-sdk/claude-model-runtime";
// extensions/anthropic-vertex/provider-policy-api.ts
function supportsVertexFastMode(model) {
	if (resolveClaudeOpusSonnet56ModelIdentity(model) !== "claude-opus-5-6") return false;
	const region = resolveAnthropicVertexRegionFromBaseUrl(model.baseUrl);
	return region === "global" || region === "us" || region === "eu";
}
function resolveFastModeSupport(ctx) {
	return ctx.provider === "anthropic-vertex" && ctx.api === "anthropic-messages" && supportsVertexFastMode({
		id: ctx.modelId,
		params: ctx.modelParams,
		baseUrl: ctx.baseUrl
	});
}
function resolveThinkingProfile(params) {
	if (params.provider.trim().toLowerCase() !== "anthropic-vertex") return null;
	return resolveClaudeThinkingProfile(params.modelId, params.params, { includeNativeMax: true });
}
export { resolveFastModeSupport, resolveThinkingProfile, supportsVertexFastMode };
