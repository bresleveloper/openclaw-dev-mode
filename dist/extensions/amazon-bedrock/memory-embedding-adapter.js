import { DEFAULT_BEDROCK_EMBEDDING_MODEL, createBedrockEmbeddingProvider, hasAwsCredentials, normalizeBedrockEmbeddingModel } from "./embedding-provider.js";
// extensions/amazon-bedrock/memory-embedding-adapter.ts
const bedrockMemoryEmbeddingProviderAdapter = {
	id: "bedrock",
	defaultModel: DEFAULT_BEDROCK_EMBEDDING_MODEL,
	transport: "remote",
	authProviderId: "amazon-bedrock",
	autoSelectPriority: 60,
	resolveIndexModel: normalizeBedrockEmbeddingModel,
	create: async (options) => {
		if (!await hasAwsCredentials()) throw new Error("No API key found for provider \"bedrock\". AWS credentials are not available. Set AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY, AWS_PROFILE, or AWS_BEARER_TOKEN_BEDROCK, configure an EC2/ECS/EKS role, or set memory.search.provider to another provider.");
		const { provider, client } = await createBedrockEmbeddingProvider({
			...options,
			provider: "bedrock",
			fallback: "none"
		});
		return {
			provider,
			runtime: {
				id: "bedrock",
				cacheKeyData: {
					provider: "bedrock",
					region: client.region,
					model: client.model,
					dimensions: client.dimensions,
					...client.endpoint ? { endpoint: client.endpoint } : {}
				}
			}
		};
	}
};
export { bedrockMemoryEmbeddingProviderAdapter };
