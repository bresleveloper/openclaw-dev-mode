import { nt as VideoDescriptionResult } from "./types.openclaw-aZt8pS9q.js";
import { h as VideoDescriptionRequest } from "./image-runtime-PQq2MVNk.js";
import "./openai-compatible-audio-CNJAcy1d.js";
type OpenAiCompatibleVideoPayload = {
  choices?: Array<{
    message?: {
      content?: string | Array<{
        text?: string;
      }>;
      reasoning_content?: string;
    };
  }>;
};
declare function resolveMediaUnderstandingString(value: string | undefined, fallback: string): string;
declare function coerceOpenAiCompatibleVideoText(payload: OpenAiCompatibleVideoPayload): string | null;
declare function buildOpenAiCompatibleVideoRequestBody(params: {
  model: string;
  prompt: string;
  mime: string;
  buffer: Buffer;
}): {
  model: string;
  messages: {
    role: string;
    content: ({
      type: string;
      text: string;
      video_url?: undefined;
    } | {
      text?: undefined;
      type: string;
      video_url: {
        url: string;
      };
    })[];
  }[];
};
declare function describeOpenAiCompatibleVideo(params: VideoDescriptionRequest & {
  defaultBaseUrl: string;
  defaultModel: string;
  defaultPrompt: string;
  provider: string;
  providerLabel: string;
}): Promise<VideoDescriptionResult>;
export { resolveMediaUnderstandingString as a, coerceOpenAiCompatibleVideoText as i, OpenAiCompatibleVideoPayload as n, buildOpenAiCompatibleVideoRequestBody as r, describeOpenAiCompatibleVideo as t };