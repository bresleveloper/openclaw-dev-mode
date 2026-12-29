import { U as AudioTranscriptionResult } from "./types.openclaw-aZt8pS9q.js";
import { d as AudioTranscriptionRequest } from "./image-runtime-PQq2MVNk.js";
declare function transcribeOpenAiCompatibleAudio(params: AudioTranscriptionRequest & {
  defaultBaseUrl: string;
  defaultModel: string;
  provider?: string;
  languageField?: "language" | "languages[]";
  responseFormat?: "json";
}): Promise<AudioTranscriptionResult>;
export { transcribeOpenAiCompatibleAudio as t };