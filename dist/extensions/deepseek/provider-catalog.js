import { DEEPSEEK_BASE_URL, DEEPSEEK_MODEL_CATALOG, buildDeepSeekModelCatalog } from "./models.js";
// extensions/deepseek/provider-catalog.ts
function buildDeepSeekProvider(defaults) {
	return {
		baseUrl: DEEPSEEK_BASE_URL,
		api: "openai-completions",
		models: defaults ? buildDeepSeekModelCatalog(defaults) : DEEPSEEK_MODEL_CATALOG
	};
}
export { buildDeepSeekProvider };
