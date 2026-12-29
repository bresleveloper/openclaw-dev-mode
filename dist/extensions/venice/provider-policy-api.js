// extensions/venice/provider-policy-api.ts
const GPT5_PROMPT_CLASS = "openclaw:gpt-5-prompt";
function resolveModelProfileClasses(ctx) {
	if (ctx.provider !== "venice" || ctx.runtime !== "embedded" || ctx.modelId !== "openai-gpt-56-sol" || ctx.classes.includes(GPT5_PROMPT_CLASS)) return;
	return [...ctx.classes, GPT5_PROMPT_CLASS];
}
export { resolveModelProfileClasses };
