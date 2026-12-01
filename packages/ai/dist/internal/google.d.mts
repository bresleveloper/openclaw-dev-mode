import { A as Model, nt as SimpleStreamOptions } from "../types-kXBsLTOL.mjs";
import "../types-Bmi3fP_U.mjs";
import "../event-stream-BISbtlqP.mjs";
import { GenerateContentConfig, ThinkingLevel } from "@google/genai";
type GoogleThinkingOptions = {
  enabled: boolean;
  budgetTokens?: number;
  level?: `${ThinkingLevel}`;
};
/** Shared wire policy for the Gemini API and Vertex, with or without the Google SDK. */
export declare function buildGoogleGenerationConfig(model: Pick<Model, "id" | "reasoning" | "maxTokens">, thinking: GoogleThinkingOptions | undefined, maxTokens: number | undefined): Pick<GenerateContentConfig, "maxOutputTokens" | "thinkingConfig">;
export declare function buildGoogleSimpleThinking(model: Model, options: SimpleStreamOptions | undefined): GoogleThinkingOptions;
export {};