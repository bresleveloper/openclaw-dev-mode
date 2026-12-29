// extensions/baseten/provider-policy-api.ts
const BASETEN_FLASH_MODEL_ID = "deepseek-ai/DeepSeek-V4.1-Flash";
const BASETEN_GLM_52_MODEL_IDS = ["zai-org/GLM-5.2", "zai-org/GLM-5.2-Fast"];
const BASETEN_NEMOTRON_ID = "nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B";
const profileClasses = new Map([
	[BASETEN_NEMOTRON_ID, "openclaw:baseten-binary-template"],
	[BASETEN_FLASH_MODEL_ID, "openclaw:baseten-deepseek-v4-1-flash"],
	...BASETEN_GLM_52_MODEL_IDS.map((id) => [id, "openclaw:baseten-glm-5-2"])
]);
function basetenProfileClass(provider, modelId, backing) {
	return provider === "baseten" && (backing === void 0 || backing === modelId) ? profileClasses.get(modelId) : void 0;
}
function resolveModelProfileClasses(ctx) {
	if (ctx.task !== "chat" || ctx.runtime !== "embedded") return;
	const id = basetenProfileClass(ctx.provider, ctx.modelId, ctx.catalogCanonicalModelId);
	if (!id) return;
	return ctx.classes.includes(id) ? ctx.classes : [...ctx.classes, id];
}
export { BASETEN_FLASH_MODEL_ID, BASETEN_GLM_52_MODEL_IDS, BASETEN_NEMOTRON_ID, basetenProfileClass, resolveModelProfileClasses };
