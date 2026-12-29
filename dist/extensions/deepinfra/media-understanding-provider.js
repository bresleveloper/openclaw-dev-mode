import { t as provider_http_exports } from "./.setup/provider-http-1G6RJPb4.mjs";
import { DEEPINFRA_BASE_URL, DEEPINFRA_STT_FALLBACK_MODELS, DEEPINFRA_VLM_FALLBACK_MODELS } from "./media-models.js";
import { describeImageWithModel, describeImagesWithModel } from "openclaw/plugin-sdk/media-understanding";
// extensions/deepinfra/media-understanding-provider.ts
const deepinfraMediaUnderstandingProvider = {
	id: "deepinfra",
	capabilities: ["image", "audio"],
	defaultModels: {
		image: DEEPINFRA_VLM_FALLBACK_MODELS[0],
		audio: DEEPINFRA_STT_FALLBACK_MODELS[0]
	},
	autoPriority: {
		image: 45,
		audio: 45
	},
	transcribeAudio: (params) => (0, provider_http_exports.transcribeOpenAiCompatibleAudio)({
		...params,
		provider: "deepinfra",
		defaultBaseUrl: DEEPINFRA_BASE_URL,
		defaultModel: DEEPINFRA_STT_FALLBACK_MODELS[0]
	}),
	describeImage: describeImageWithModel,
	describeImages: describeImagesWithModel
};
export { deepinfraMediaUnderstandingProvider };
