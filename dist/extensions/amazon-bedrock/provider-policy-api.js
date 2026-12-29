import { o as resolveBedrockThinkingProfile } from "./.setup/thinking-policy-DtGM_bYF.mjs";
import { i as resolveModelProfileClasses } from "./.setup/bedrock-options-aiKIUHlb.mjs";
import { normalizeProviderId } from "openclaw/plugin-sdk/model-ref-parse";
// extensions/amazon-bedrock/provider-policy-api.ts
function resolveThinkingProfile(params) {
	if (normalizeProviderId(params.provider) !== "amazon-bedrock") return null;
	return resolveBedrockThinkingProfile(params);
}
export { resolveModelProfileClasses, resolveThinkingProfile };
