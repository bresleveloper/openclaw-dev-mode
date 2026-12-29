export declare function isGoogleGemini25ThinkingBudgetModel(modelId: string): boolean;
export declare function isGoogleGemini3ProModel(modelId: string): boolean;
export declare function isGoogleGemini3FlashModel(modelId: string): boolean;
export declare function isGoogleGemini4Model(modelId: string): boolean;
export declare function isGoogleGemini3ThinkingLevelModel(modelId: string): boolean;
export declare function isGoogleThinkingLevelModel(model: {
  id: string;
  thinkingLevelMap?: Partial<Record<string, string | null>> | null;
}): boolean;
export declare function resolveRemovedGoogleAdaptiveThinkingLevel(params: {
  provider?: string | null;
  modelId?: string | null;
  api?: string | null;
  baseUrl?: string | null;
  thinkingLevelMap?: Partial<Record<string, string | null>> | null;
}): "minimal" | "medium" | "high" | undefined;