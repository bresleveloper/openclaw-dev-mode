import { t as buildFishAudioSpeechProvider } from "./.setup/speech-provider-B9naMBtF.mjs";
import { definePluginEntry } from "openclaw/plugin-sdk/plugin-entry";
// extensions/fish-audio-speech/index.ts
var fish_audio_speech_default = definePluginEntry({
	id: "fish-audio-speech",
	name: "Fish Audio Speech",
	description: "Hosted Fish Audio text-to-speech provider",
	register(api) {
		api.registerSpeechProvider(buildFishAudioSpeechProvider());
	}
});
export { fish_audio_speech_default as default };
