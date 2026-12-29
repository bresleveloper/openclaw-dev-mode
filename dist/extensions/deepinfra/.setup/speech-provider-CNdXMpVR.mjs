import { DEEPINFRA_BASE_URL, DEEPINFRA_TTS_FALLBACK_MODELS, normalizeDeepInfraModelRef } from "../media-models.js";
import { asOptionalRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
import { createOpenAiCompatibleSpeechProvider } from "openclaw/plugin-sdk/speech-provider";
// extensions/deepinfra/model-profiles/speech.generated.ts
const DEEPINFRA_SPEECH_DEFAULTS = {
	voice: "af_bella",
	outputFormat: "mp3"
};
// extensions/deepinfra/speech-formats.json
var speech_formats_default = [
	"mp3",
	"opus",
	"flac",
	"wav",
	"pcm"
];
// extensions/deepinfra/speech-provider.ts
function buildDeepInfraSpeechProvider(options) {
	const ids = options?.ttsModels && options.ttsModels.length > 0 ? options.ttsModels.map((model) => model.id) : [...DEEPINFRA_TTS_FALLBACK_MODELS];
	const defaultModel = ids[0] ?? DEEPINFRA_TTS_FALLBACK_MODELS[0];
	const defaultVoice = DEEPINFRA_SPEECH_DEFAULTS.voice;
	return createOpenAiCompatibleSpeechProvider({
		id: "deepinfra",
		label: "DeepInfra",
		autoSelectOrder: 45,
		models: ids,
		voices: [defaultVoice],
		defaultModel,
		defaultVoice,
		defaultBaseUrl: DEEPINFRA_BASE_URL,
		defaultTimeoutMs: 12e4,
		envKey: "DEEPINFRA_API_KEY",
		responseFormats: speech_formats_default,
		defaultResponseFormat: DEEPINFRA_SPEECH_DEFAULTS.outputFormat,
		voiceCompatibleResponseFormats: ["mp3", "opus"],
		baseUrlPolicy: { kind: "trim-trailing-slash" },
		normalizeModel: normalizeDeepInfraModelRef,
		apiErrorLabel: "DeepInfra TTS API error",
		missingApiKeyError: "DeepInfra API key missing",
		readExtraConfig: (raw) => ({ extraBody: asOptionalRecord(raw?.extraBody) }),
		extraJsonBodyFields: [{
			configKey: "extraBody",
			requestKey: "extra_body"
		}]
	});
}
export { buildDeepInfraSpeechProvider as t };
