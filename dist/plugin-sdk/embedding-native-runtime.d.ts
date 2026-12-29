import { i as EmbeddingInput } from "../embedding-provider-runtime-types-CPFFoIAh.js";
export declare const DEFAULT_GEMINI_EMBEDDING_MODEL = "gemini-embedding-001";
export declare const GEMINI_MAX_INPUT_TOKENS: Record<string, number>;
type GeminiTaskType = string;
type GeminiEmbeddingRequest = {
  content: {
    parts: Array<{
      text: string;
    } | {
      inlineData: {
        mimeType: string;
        data: string;
      };
    }>;
  };
  taskType?: GeminiTaskType;
  outputDimensionality?: number;
  model?: string;
};
export declare function isValidGeminiEmbeddingValues(value: unknown): value is number[];
export declare function readGeminiEmbeddingValues(embedding: unknown): number[];
export declare function readGeminiBatchEmbeddings(payload: Record<string, unknown>, expectedCount: number): number[][];
export declare function buildGeminiEmbeddingRequest(params: {
  input: EmbeddingInput;
  model: string;
  role: "query" | "document";
  queryInstructionApplied?: boolean;
  documentFormatApplied?: boolean;
  taskType: GeminiTaskType;
  outputDimensionality?: number;
  modelPath?: string;
}): GeminiEmbeddingRequest;
export declare function isGeminiEmbedding2Model(model: string): boolean;
export declare function resolveGeminiOutputDimensionality(model: string, requested?: number): number | undefined;
export declare function normalizeGeminiModel(model: string): string;
export declare function sanitizeGeminiEmbedding(values: number[], expectedDimensions?: number): number[];
type BedrockEmbeddingFamily = "titan-image" | "titan-v1" | "titan-v2" | "cohere-v3" | "cohere-v4" | "nova" | "marengo-2" | "marengo-3";
interface BedrockEmbeddingSpec {
  maxTokens: number;
  dims: number;
  validDims?: number[];
  family: BedrockEmbeddingFamily;
}
export declare function stripInferenceProfilePrefix(modelId: string): string;
export declare function resolveBedrockEmbeddingSpec(modelId: string): BedrockEmbeddingSpec | undefined;
export declare function buildCohereEmbeddingBody(family: "cohere-v3" | "cohere-v4", texts: string[], inputType: "search_query" | "search_document", dimensions?: number): Record<string, unknown>;
export declare function buildBedrockEmbeddingBody(family: BedrockEmbeddingFamily, text: string, dims?: number): string;
export declare function readBedrockSingleEmbedding(family: BedrockEmbeddingFamily, raw: Uint8Array | undefined): number[];
export declare function readCohereEmbeddingBatch(family: BedrockEmbeddingFamily, raw: Uint8Array | undefined): number[][];
export declare function voyageEmbeddingRequestFields(kind: "query" | "document", dimensions?: number): {
  input_type: "document" | "query";
  output_dimension?: number | undefined;
};
export type { BedrockEmbeddingFamily, BedrockEmbeddingSpec, GeminiEmbeddingRequest };