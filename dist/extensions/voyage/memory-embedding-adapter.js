import { t as runVoyageEmbeddingBatches } from "./.setup/embedding-batch-CR1-FdEj.mjs";
import { voyageEmbeddingRequestFields } from "openclaw/plugin-sdk/embedding-native-runtime";
import { mapBatchEmbeddingsByIndex, sanitizeEmbeddingCacheHeaders } from "openclaw/plugin-sdk/embedding-provider-adapter";
import { createRemoteEmbeddingProvider, normalizeEmbeddingModelWithPrefixes, resolveRemoteEmbeddingClient } from "openclaw/plugin-sdk/memory-core-host-engine-embeddings";
// extensions/voyage/memory-embedding-adapter.ts
const DEFAULT_VOYAGE_EMBEDDING_MODEL = "voyage-4-large";
const DEFAULT_VOYAGE_BASE_URL = "https://api.voyageai.com/v1";
const normalizeVoyageIndexModel = (model) => normalizeEmbeddingModelWithPrefixes({
	model,
	defaultModel: DEFAULT_VOYAGE_EMBEDDING_MODEL,
	prefixes: ["voyage/"]
});
const VOYAGE_MAX_INPUT_TOKENS = {
	"voyage-3": 32e3,
	"voyage-3-lite": 16e3,
	"voyage-code-3": 32e3
};
const voyageMemoryEmbeddingProviderAdapter = {
	id: "voyage",
	defaultModel: DEFAULT_VOYAGE_EMBEDDING_MODEL,
	transport: "remote",
	authProviderId: "voyage",
	autoSelectPriority: 40,
	resolveIndexModel: normalizeVoyageIndexModel,
	create: async (options) => {
		const { dimensions } = options;
		const preparedOptions = {
			...options,
			provider: "voyage",
			fallback: "none"
		};
		const client = await resolveRemoteEmbeddingClient({
			provider: "voyage",
			options: preparedOptions,
			defaultBaseUrl: DEFAULT_VOYAGE_BASE_URL,
			normalizeModel: normalizeVoyageIndexModel
		});
		const provider = createRemoteEmbeddingProvider({
			id: "voyage",
			client,
			errorPrefix: "voyage embeddings failed",
			buildRequestFields: (kind) => voyageEmbeddingRequestFields(kind, dimensions)
		});
		if (dimensions !== void 0) provider.dimensions = dimensions;
		provider.maxInputTokens = VOYAGE_MAX_INPUT_TOKENS[client.model];
		return {
			provider,
			runtime: {
				id: "voyage",
				cacheKeyData: {
					provider: "voyage",
					baseUrl: client.baseUrl,
					model: client.model,
					...dimensions === void 0 ? {} : { outputDimensionality: dimensions },
					headers: sanitizeEmbeddingCacheHeaders(client.headers, ["authorization"])
				},
				batchEmbed: async (batch) => {
					const byCustomId = await runVoyageEmbeddingBatches({
						...batch,
						client,
						dimensions,
						requests: batch.chunks.map((chunk, index) => ({
							custom_id: String(index),
							body: { input: chunk.text }
						}))
					});
					return mapBatchEmbeddingsByIndex(byCustomId, batch.chunks.length);
				}
			}
		};
	}
};
export { voyageMemoryEmbeddingProviderAdapter };
