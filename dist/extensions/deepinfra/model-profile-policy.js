// extensions/deepinfra/model-profile-policy.ts
const ANTHROPIC_CLASS = "openclaw:deepinfra-anthropic";
function isAnthropicModel(modelId) {
	return modelId.toLowerCase().startsWith("anthropic/");
}
function resolveModelProfileClasses(ctx) {
	if (ctx.provider !== "deepinfra" || ctx.runtime !== "embedded" || !isAnthropicModel(ctx.modelId) || ctx.classes.includes("openclaw:gpt-5-prompt")) return;
	return ctx.classes.includes(ANTHROPIC_CLASS) ? ctx.classes : [...ctx.classes, ANTHROPIC_CLASS];
}
export { isAnthropicModel, resolveModelProfileClasses };
