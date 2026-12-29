import { t as EmbeddingUsage } from "./usage-cost-kW86x4Ko.js";
declare const EMBEDDING_DEADLINE_CONTROL: unique symbol;
type EmbeddingDeadlineControlAction = "pause" | "resume";
type EmbeddingDeadlineControl = {
  report: (action: EmbeddingDeadlineControlAction) => void;
  subscribe: (listener: (action: EmbeddingDeadlineControlAction) => void) => () => void;
};
type EmbeddingDeadlineControlOptions = {
  [EMBEDDING_DEADLINE_CONTROL]?: EmbeddingDeadlineControl;
};
type EmbeddingInput = string | {
  text: string;
  parts?: Array<{
    type: "text";
    text: string;
  } | {
    type: "inline-data";
    mimeType: string;
    data: string;
  }>;
};
type EmbeddingProviderCallOptions = {
  signal?: AbortSignal;
  inputType?: "query" | "document" | "semantic" | "classification" | "clustering";
  queryInstructionApplied?: boolean;
  documentFormatApplied?: boolean;
  onUsage?: (usage: EmbeddingUsage | undefined) => void;
} & EmbeddingDeadlineControlOptions;
type EmbeddingProviderRuntime = {
  id: string;
  cacheKeyData?: Record<string, unknown>;
  indexIdentityAliases?: Array<{
    model: string;
    cacheKeyData: Record<string, unknown>;
  }>;
  inlineQueryTimeoutMs?: number;
  inlineBatchTimeoutMs?: number;
  inlineIndexConcurrency?: number;
} & Partial<EmbeddingProviderBatchRuntime>;
type EmbeddingProviderIndexIdentity = {
  model: string;
  cacheKeyData: Record<string, unknown>;
  aliases?: Array<{
    model: string;
    cacheKeyData: Record<string, unknown>;
  }>;
};
type EmbeddingProvider = {
  weightsSha256?: string;
  weightsChanged?: AbortSignal;
  id: string;
  model: string;
  dimensions?: number;
  maxInputTokens?: number;
  maxInputsPerRequest?: number;
  embed: (input: EmbeddingInput, options?: EmbeddingProviderCallOptions) => Promise<number[]>;
  embedBatch: (inputs: EmbeddingInput[], options?: EmbeddingProviderCallOptions) => Promise<number[][]>;
  close?: () => Promise<void> | void;
};
type EmbeddingBatchChunk = {
  text: string;
};
type EmbeddingBatchOptions = {
  signal?: AbortSignal;
  agentId: string;
  chunks: EmbeddingBatchChunk[];
  documentFormatApplied?: boolean;
  wait: boolean;
  concurrency: number;
  pollIntervalMs: number;
  timeoutMs: number;
  debug: (message: string, data?: Record<string, unknown>) => void;
};
type EmbeddingProviderBatchRuntime = {
  batchEmbed: (options: EmbeddingBatchOptions) => Promise<number[][] | null>;
  sourceWideBatchEmbed?: boolean;
};
export { EmbeddingProvider as a, EmbeddingProviderRuntime as c, EmbeddingInput as i, EmbeddingBatchOptions as n, EmbeddingProviderBatchRuntime as o, EmbeddingDeadlineControlOptions as r, EmbeddingProviderIndexIdentity as s, EmbeddingBatchChunk as t };