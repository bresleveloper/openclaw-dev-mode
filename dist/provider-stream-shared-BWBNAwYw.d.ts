import { zb as ProviderWrapStreamFnContext$1 } from "./config-contracts-BcohV1Cu.js";
import { E as ThinkingLevelMap, h as ModelThinkingLevel } from "./types-D14YIUEK.js";
import "./index-Cxuh4m5p.js";
import "./types.models-Ddzi36YQ.js";
import { k as StreamFn } from "./common-DiLZsf-b.js";
import "./moonshot-thinking-zYxuVoB8.js";
import "@openclaw/ai/internal/runtime";
import "@openclaw/ai/internal/shared";
import "@openclaw/ai/transports";
import "@openclaw/ai/internal/openai";
import "@openclaw/ai/internal/google-model-family";
import "@openclaw/ai/internal/anthropic";
/** @deprecated Google provider-owned stream helper; do not use from third-party plugins. */
type GoogleThinkingLevel = "MINIMAL" | "LOW" | "MEDIUM" | "HIGH";
/** @deprecated Google provider-owned stream helper; do not use from third-party plugins. */
type GoogleThinkingInputLevel = ModelThinkingLevel | "adaptive";
/** @deprecated Google provider-owned stream helper; do not use from third-party plugins. */
declare function isGoogleThinkingRequiredModel(modelId: string): boolean;
/**
 * Maps legacy numeric/semantic thinking input onto Gemini 3 and 4's provider enum.
 * @deprecated Google provider-owned stream helper; do not use from third-party plugins.
 */
declare function resolveGoogleGemini3ThinkingLevel(params: {
  modelId?: string;
  thinkingLevel?: GoogleThinkingInputLevel;
  thinkingBudget?: number;
  thinkingLevelMap?: Partial<Record<string, string | null>> | null;
}): GoogleThinkingLevel | undefined;
/**
 * Removes `thinkingBudget=0` only for Gemini models that reject disabled thinking.
 * @deprecated Google provider-owned stream helper; do not use from third-party plugins.
 */
declare function stripInvalidGoogleThinkingBudget(params: {
  thinkingConfig: Record<string, unknown>;
  modelId?: string;
}): boolean;
/**
 * Normalizes Google thinking config across SDK payload shapes before provider transport.
 * @deprecated Google provider-owned stream helper; do not use from third-party plugins.
 */
declare function sanitizeGoogleThinkingPayload(params: {
  payload: unknown;
  modelId?: string;
  thinkingLevel?: GoogleThinkingInputLevel;
  /** Catalog row map; `xhigh: "xhigh"` keeps xhigh/max at Google's XHIGH. */
  thinkingLevelMap?: ThinkingLevelMap | null;
}): void;
type ProviderWrapStreamFnContext = ProviderWrapStreamFnContext$1;
declare function resolveAnthropicFastMode(extraParams: Record<string, unknown> | undefined): boolean | undefined;
/** @deprecated Google provider-owned stream helper; do not use from third-party plugins. */
declare function createGoogleThinkingPayloadWrapper(baseStreamFn: StreamFn | undefined, thinkingLevel?: GoogleThinkingInputLevel): StreamFn;
/** @deprecated Google provider-owned stream helper; do not use from third-party plugins. */
declare function createGoogleThinkingStreamWrapper(ctx: ProviderWrapStreamFnContext): NonNullable<ProviderWrapStreamFnContext["streamFn"]>;
export { GoogleThinkingLevel as a, sanitizeGoogleThinkingPayload as c, GoogleThinkingInputLevel as i, stripInvalidGoogleThinkingBudget as l, createGoogleThinkingStreamWrapper as n, isGoogleThinkingRequiredModel as o, resolveAnthropicFastMode as r, resolveGoogleGemini3ThinkingLevel as s, createGoogleThinkingPayloadWrapper as t };