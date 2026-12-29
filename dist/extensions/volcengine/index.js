import { applyVolcengineToolSchemaCompat } from "./api.js";
import { a as VOLCENGINE_PROVIDER_CATALOG, o as openclaw_plugin_default } from "./.setup/models-DJh9rJlU.mjs";
import { t as buildVolcengineSpeechProvider } from "./.setup/speech-provider-BX31sTsz.mjs";
import { buildOpenAICompatibleProviderFamilyCatalog } from "openclaw/plugin-sdk/provider-catalog-live-runtime";
import { readManifestProviderDefaultModelRef } from "openclaw/plugin-sdk/provider-catalog-shared";
import { defineSingleProviderPluginEntry } from "openclaw/plugin-sdk/provider-entry";
import { ensureModelAllowlistEntry } from "openclaw/plugin-sdk/provider-onboard";
// extensions/volcengine/index.ts
const PROVIDER_ID = "volcengine";
const VOLCENGINE_DEFAULT_MODEL_REF = readManifestProviderDefaultModelRef(openclaw_plugin_default, "volcengine-plan");
var volcengine_default = defineSingleProviderPluginEntry({
	id: PROVIDER_ID,
	name: "Volcengine Provider",
	description: "Bundled Volcengine provider plugin",
	manifest: openclaw_plugin_default,
	provider: {
		label: "Volcengine",
		docsPath: "/concepts/model-providers#volcano-engine-doubao",
		hookAliases: ["volcengine-plan"],
		manifestAuth: {
			defaultModel: VOLCENGINE_DEFAULT_MODEL_REF,
			applyConfig: (cfg) => ensureModelAllowlistEntry({
				cfg,
				modelRef: VOLCENGINE_DEFAULT_MODEL_REF
			})
		},
		...buildOpenAICompatibleProviderFamilyCatalog({
			discoveryMode: "strict",
			credentialProviderId: PROVIDER_ID,
			entries: VOLCENGINE_PROVIDER_CATALOG.entries,
			staticCatalog: VOLCENGINE_PROVIDER_CATALOG.staticCatalog,
			augmentModelCatalog: VOLCENGINE_PROVIDER_CATALOG.augmentModelCatalog
		}),
		normalizeResolvedModel: ({ model }) => applyVolcengineToolSchemaCompat(model)
	},
	register(api) {
		api.registerSpeechProvider(buildVolcengineSpeechProvider());
	}
});
export { volcengine_default as default };
