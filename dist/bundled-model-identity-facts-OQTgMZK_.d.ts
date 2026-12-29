import { t as ModelDefinitionConfig } from "./types.models-Ddzi36YQ.js";
type VendorModelRow = Pick<ModelDefinitionConfig, "id" | "reasoning" | "input" | "contextWindow" | "maxTokens" | "compat" | "mediaInput"> & {
  provider: string;
  api: string;
  thinkingLevelMap?: Record<string, string | null>;
};
declare function createVendorModelRowResolver(): (route: {
  provider?: string;
  modelId: string;
}) => VendorModelRow | undefined;
declare function resolveVendorModelRow(route: Parameters<ReturnType<typeof createVendorModelRowResolver>>[0]): VendorModelRow | undefined;
export { resolveVendorModelRow as n, VendorModelRow as t };