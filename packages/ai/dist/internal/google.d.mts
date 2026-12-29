import { F as ModelRequestHeaders, M as Model, ot as SimpleStreamOptions } from "../types-DBx6YwEE.mjs";
import "../provider-types-CctjoUDE.mjs";
import "../types-BduJ-sZq.mjs";
import "../event-stream-DY1PieVz.mjs";
import "../google-video-slots-CVH7YjX3.mjs";
import { GenerateContentConfig, ThinkingLevel } from "@google/genai";
type GoogleThinkingOptions = {
  enabled: boolean;
  budgetTokens?: number;
  level?: `${ThinkingLevel}`;
};
export declare function buildGoogleGenerationConfig(model: Pick<Model, "id" | "reasoning" | "maxTokens" | "thinkingLevelMap">, thinking: GoogleThinkingOptions | undefined, maxTokens: number | undefined): Pick<GenerateContentConfig, "maxOutputTokens" | "thinkingConfig">;
export declare function buildGoogleSimpleThinking(model: Model, options: SimpleStreamOptions | undefined): GoogleThinkingOptions;
export declare function buildGooglePerUserQuotaRequest(params: {
  baseUrl: string;
  accessToken: string;
  headers: ModelRequestHeaders;
  userAgent: string | null;
}): {
  url: string;
  headers: ModelRequestHeaders;
};
export declare function readGooglePlanErrorCode(errorText: string, status: number, modelId: string): "google_plan_not_on_plan" | "google_plan_region_unsupported" | "google_plan_allowance_exhausted" | "google_plan_unavailable" | "google_plan_permission_propagating" | undefined;
export {};