import { a as prepareAnthropicInputSchema } from "../anthropic-tool-projection-XUuK7Yc_.mjs";
import { TSchema } from "typebox";
export declare const GEMINI_UNSUPPORTED_SCHEMA_KEYWORDS: Set<string>;
export type GeminiToolSchemaPolicy = "native" | "strict";
export declare function resolveGeminiUnsupportedSchemaKeywords(policy?: GeminiToolSchemaPolicy): ReadonlySet<string>;
export declare function cleanSchemaForGemini(schema: unknown, toolName?: string, policy?: GeminiToolSchemaPolicy): TSchema;
export type ToolSchemaModelCompat = {
  toolSchemaProfile?: string;
  geminiToolSchema?: GeminiToolSchemaPolicy;
  unsupportedToolSchemaKeywords?: string[];
  omitEmptyArrayItems?: boolean;
};
export declare function extractToolSchemaModelCompat(modelOrCompat: {
  compat?: unknown;
} | ToolSchemaModelCompat | undefined): ToolSchemaModelCompat | undefined;
export declare function resolveUnsupportedToolSchemaKeywords(modelOrCompat: {
  compat?: unknown;
} | ToolSchemaModelCompat | undefined): ReadonlySet<string>;
export declare function shouldOmitEmptyArrayItems(modelOrCompat: {
  compat?: unknown;
} | ToolSchemaModelCompat | undefined): boolean;
export type ToolParameterSchemaOptions = {
  toolName?: string;
  modelProvider?: string;
  modelId?: string;
  modelCompat?: ToolSchemaModelCompat;
};
export declare function prepareToolParameterSchemaNormalizer(options?: ToolParameterSchemaOptions): (schema: unknown, toolName?: string | undefined) => TSchema;
export declare function normalizeToolParameterSchema(schema: unknown, options?: ToolParameterSchemaOptions): TSchema;
export declare const LLAMACPP_GBNF_MAX_REPETITION_THRESHOLD = 2000;
export declare function cleanSchemaForLlamacppGbnf(schema: unknown, toolName?: string): unknown;
export declare function findLlamacppGbnfSchemaViolations(schema: unknown, path: string): string[];
export declare function normalizeOpenAIStrictCompatSchema(schema: unknown, toolName?: string): TSchema;
export declare function findCompatClosedObjectPaths(schema: unknown, path: string): string[];
export declare function findOpenAIStrictSchemaViolations(schema: unknown, path: string, options?: {
  requireObjectRoot?: boolean;
}): string[];
type ToolSchemaCompatInput = {
  toolSchemaProfile?: unknown;
  unsupportedToolSchemaKeywords?: unknown;
  omitEmptyArrayItems?: unknown;
};
export declare function prepareOpenAIToolParameterNormalizer(modelCompat?: ToolSchemaCompatInput | null, mode?: "direct" | "managed"): <T>(schema: T) => T;
export declare function resolveOpenAIStrictToolSetting(compat: {
  supportsStrictMode?: boolean;
}): false | undefined;
type OpenAIFunctionDescriptor = {
  name: string;
  description: string | undefined;
  parameters: Record<string, unknown>;
  strict?: boolean;
};
export declare function prepareOpenAIFunctionTool(name: string, description: string | undefined, parameters: Record<string, unknown>, strict: boolean | undefined, mutableParameters?: boolean): {
  responses: OpenAIFunctionDescriptor & {
    type: "function";
  };
  completions: {
    type: "function";
    function: OpenAIFunctionDescriptor;
  };
};
export declare function stripUnsupportedSchemaKeywords(schema: unknown, unsupportedKeywords: ReadonlySet<string>): unknown;
export declare const MAX_TOOL_SCHEMA_DEPTH = 128;
export type ToolSchemaPosition = {
  kind: "schema" | "map" | "array" | "dependencies";
  depth: number;
};
export declare function toolSchemaChildPosition(position: ToolSchemaPosition | undefined, parent: object, key: string, child: unknown): ToolSchemaPosition | undefined;
export declare function wasToolSchemaTruncated(schema: unknown): boolean;
export declare function inheritToolSchemaTruncation<T>(source: unknown, result: T, truncated?: boolean): T;
export declare function reportToolSchemaTruncation(schema: unknown, toolName?: string): void;
export declare function truncateToolSchemaDepth(schema: unknown, toolName?: string): unknown;
export declare const SCHEMA_MAP_KEYS: Set<string>;
export declare const SCHEMA_NESTED_KEYS: Set<string>;
type RuntimeToolInputSchemaJson = null | boolean | number | string | RuntimeToolInputSchemaJson[] | {
  [key: string]: RuntimeToolInputSchemaJson;
};
type RuntimeToolInputSchemaProjection = {
  readonly schema: RuntimeToolInputSchemaJson;
  readonly violations: readonly string[];
};
type PublishedSchemaCache = {
  get(json: string): RuntimeToolInputSchemaProjection | undefined;
  set(json: string, projection: RuntimeToolInputSchemaProjection): void;
};
type PublishedRuntimeToolInputSchema = {
  readonly projection: RuntimeToolInputSchemaProjection;
  readonly json: string;
  readonly fingerprint: string;
  readonly canonicalFingerprint: string;
  readonly compactHints: {
    input?: string;
    completeInput?: string | null;
    output?: string | null;
  };
};
export declare function getPublishedRuntimeToolInputSchema(schema: unknown): PublishedRuntimeToolInputSchema | undefined;
export declare function publishRuntimeToolInputSchema(schema: unknown, path?: string, toolName?: string, cache?: PublishedSchemaCache): RuntimeToolInputSchemaProjection;
export declare function projectRuntimeToolInputSchema(schema: unknown, path?: string, toolName?: string): RuntimeToolInputSchemaProjection;
export { type RuntimeToolInputSchemaJson, type RuntimeToolInputSchemaProjection, prepareAnthropicInputSchema };