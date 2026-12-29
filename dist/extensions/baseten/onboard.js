import { c as buildStaticBasetenModels, i as BASETEN_DEFAULT_MODEL_REF, t as BASETEN_BASE_URL } from "./.setup/models-DS51kacd.mjs";
import { createModelCatalogPresetAppliers } from "openclaw/plugin-sdk/provider-onboard";
// extensions/baseten/onboard.ts
const { applyConfig } = createModelCatalogPresetAppliers({
	primaryModelRef: BASETEN_DEFAULT_MODEL_REF,
	resolveParams: (_cfg, catalogModels) => ({
		providerId: "baseten",
		api: "openai-completions",
		baseUrl: BASETEN_BASE_URL,
		catalogModels,
		aliases: [{
			modelRef: BASETEN_DEFAULT_MODEL_REF,
			alias: "DeepSeek V4.1 Flash"
		}]
	})
});
const applyBasetenConfig = (cfg) => applyConfig(cfg, buildStaticBasetenModels());
const applyBasetenSetupConfig = (cfg) => applyConfig(cfg, cfg.models?.mode === "replace" ? buildStaticBasetenModels() : []);
export { applyBasetenConfig, applyBasetenSetupConfig };
