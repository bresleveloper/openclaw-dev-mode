import { isDeepSeekApiUrl } from "./model-credential.js";
import { DEEPSEEK_MODEL_CATALOG } from "./models.js";
import { createDeepSeekV4OpenAICompatibleThinkingWrapper } from "openclaw/plugin-sdk/provider-stream-shared";
// extensions/deepseek/stream.ts
const v4Pro = DEEPSEEK_MODEL_CATALOG.find(({ id }) => id === "deepseek-v4-pro");
function resolveDeepSeekEffort(level) {
	if (level === "minimal" || level === "low") return "low";
	return level === "max" ? "max" : "high";
}
function createDeepSeekV4ThinkingWrapper(baseStreamFn, thinkingLevel, route) {
	return createDeepSeekV4OpenAICompatibleThinkingWrapper({
		baseStreamFn,
		thinkingLevel: thinkingLevel ?? ((model) => {
			if (route?.provider !== "deepseek" || route.modelId !== v4Pro?.id || model.id !== route.modelId || route.sourceApi !== void 0 && route.sourceApi !== "openai-completions" || model.api !== "openai-completions" || !isDeepSeekApiUrl(model.baseUrl)) return;
			const level = v4Pro.compat?.defaultThinkingLevel;
			return level === "off" ? level : resolveDeepSeekEffort(level);
		}),
		shouldPatchModel: (model) => model.provider === "deepseek" && model.reasoning,
		resolveReasoningEffort: resolveDeepSeekEffort
	});
}
export { createDeepSeekV4ThinkingWrapper };
