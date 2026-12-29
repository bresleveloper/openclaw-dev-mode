import { runAnthropicVertexCatalog } from "./provider-catalog-runtime.js";
import { normalizeAnthropicVertexResolvedModel, resolveAnthropicVertexDynamicModel } from "./provider-catalog.js";
import { anthropicVertexProviderDiscovery } from "./provider-discovery.js";
import { resolveFastModeSupport, resolveThinkingProfile, supportsVertexFastMode } from "./provider-policy-api.js";
import { definePluginEntry } from "openclaw/plugin-sdk/plugin-entry";
import { readConfiguredProviderCatalogEntries } from "openclaw/plugin-sdk/provider-catalog-shared";
import { buildProviderReplayFamilyHooks } from "openclaw/plugin-sdk/provider-model-shared";
// extensions/anthropic-vertex/index.ts
const PROVIDER_ID = "anthropic-vertex";
var anthropic_vertex_default = definePluginEntry({
	id: PROVIDER_ID,
	name: "Anthropic Vertex Provider",
	description: "Bundled Anthropic Vertex provider plugin",
	register(api) {
		api.registerProvider({
			...anthropicVertexProviderDiscovery,
			catalog: {
				order: "simple",
				run: runAnthropicVertexCatalog
			},
			resolveDynamicModel: ({ provider, modelId, modelRegistry, providerConfig }) => modelRegistry.find(provider, modelId) ?? resolveAnthropicVertexDynamicModel(modelId, providerConfig?.baseUrl),
			...buildProviderReplayFamilyHooks({ family: "native-anthropic-by-model" }),
			normalizeResolvedModel: ({ modelId, model }) => normalizeAnthropicVertexResolvedModel(modelId, model),
			async resolveRequestOutputTokens(model, options) {
				const { resolveAnthropicVertexOptions } = await import("./stream-runtime.js");
				return resolveAnthropicVertexOptions(model, options).opts.maxTokens;
			},
			resolveThinkingProfile,
			resolveFastModeSupport,
			wrapStreamFn: ({ streamFn, extraParams }) => {
				if (!streamFn || extraParams?.fastMode === void 0 && extraParams?.fast_mode === void 0) return streamFn;
				return async (model, context, options) => {
					if (!supportsVertexFastMode(model)) return streamFn(model, context, options);
					const { resolveAnthropicFastMode, streamWithPayloadPatch } = await import("openclaw/plugin-sdk/provider-stream-shared");
					return resolveAnthropicFastMode(extraParams) ? streamWithPayloadPatch(streamFn, model, context, options, (payload) => {
						payload.speed = "fast";
					}) : streamFn(model, context, options);
				};
			},
			augmentModelCatalog: ({ config }) => readConfiguredProviderCatalogEntries({
				config,
				providerId: PROVIDER_ID
			})
		});
	}
});
export { anthropic_vertex_default as default };
