import { n as discordVoiceTranscriptsSourceProvider } from "./.setup/transcripts-source-XrdnEwH5.mjs";
// extensions/discord/transcripts-source-api.ts
function registerDiscordTranscriptSourceProvider(api) {
	api.registerTranscriptSourceProvider(discordVoiceTranscriptsSourceProvider);
}
export { registerDiscordTranscriptSourceProvider };
