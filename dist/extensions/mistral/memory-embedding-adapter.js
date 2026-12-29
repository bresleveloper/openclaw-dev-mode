import { MISTRAL_BASE_URL } from "./model-definitions.js";
import { createRemoteEmbeddingProvider, embeddingProviderOwnsDestination, normalizeEmbeddingModelWithPrefixes, resolveRemoteEmbeddingClient, sanitizeEmbeddingCacheHeaders } from "openclaw/plugin-sdk/memory-core-host-engine-embeddings";
// extensions/mistral/memory-embedding-adapter.ts
const DEFAULT_MISTRAL_EMBEDDING_MODEL = "mistral-embed";
const EXCLUDED_EMBEDDING_HEADERS = [
	"authorization",
	"content-type",
	"x-api-key",
	"api-key"
];
const normalizeMistralIndexModel = (model) => normalizeEmbeddingModelWithPrefixes({
	model,
	defaultModel: DEFAULT_MISTRAL_EMBEDDING_MODEL,
	prefixes: ["mistral/"]
});
const mistralMemoryEmbeddingProviderAdapter = {
	id: "mistral",
	defaultModel: DEFAULT_MISTRAL_EMBEDDING_MODEL,
	transport: "remote",
	authProviderId: "mistral",
	autoSelectPriority: 50,
	resolveIndexModel: normalizeMistralIndexModel,
	create: async (options) => {
		const preparedOptions = {
			...options,
			provider: "mistral",
			fallback: "none"
		};
		const client = await resolveRemoteEmbeddingClient({
			provider: "mistral",
			options: preparedOptions,
			defaultBaseUrl: MISTRAL_BASE_URL,
			normalizeModel: normalizeMistralIndexModel
		});
		const provider = createRemoteEmbeddingProvider({
			id: "mistral",
			client,
			errorPrefix: "mistral embeddings failed"
		});
		const headers = sanitizeEmbeddingCacheHeaders(client.headers, EXCLUDED_EMBEDDING_HEADERS);
		const usesDefaultIdentity = headers.length === 0 && embeddingProviderOwnsDestination({
			baseUrl: client.baseUrl,
			providerBaseUrl: MISTRAL_BASE_URL
		});
		return {
			provider,
			runtime: {
				id: "mistral",
				cacheKeyData: {
					provider: "mistral",
					model: client.model,
					...usesDefaultIdentity ? {} : {
						baseUrl: client.baseUrl,
						headers
					}
				}
			}
		};
	}
};
export { mistralMemoryEmbeddingProviderAdapter };
