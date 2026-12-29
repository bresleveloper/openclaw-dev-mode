import { bedrockCredentialDefaultProvider } from "./aws-credential-refresh.js";
import { normalizeLowercaseStringOrEmpty, normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
import { buildBedrockEmbeddingBody, buildCohereEmbeddingBody, readBedrockSingleEmbedding, readCohereEmbeddingBatch, resolveBedrockEmbeddingSpec, stripInferenceProfilePrefix } from "openclaw/plugin-sdk/embedding-native-runtime";
import { debugEmbeddingsLog, normalizeEmbeddingModelWithPrefixes, sanitizeAndNormalizeEmbedding } from "openclaw/plugin-sdk/memory-core-host-engine-embeddings";
// extensions/amazon-bedrock/embedding-provider.ts
const DEFAULT_BEDROCK_EMBEDDING_MODEL = "amazon.titan-embed-text-v2:0";
function normalizeBedrockEmbeddingModel(model) {
	return normalizeEmbeddingModelWithPrefixes({
		model,
		defaultModel: DEFAULT_BEDROCK_EMBEDDING_MODEL,
		prefixes: [
			"bedrock/",
			"amazon-bedrock/",
			"aws/"
		]
	});
}
function inferFamily(modelId) {
	const id = normalizeLowercaseStringOrEmpty(stripInferenceProfilePrefix(modelId));
	if (id.startsWith("amazon.titan-embed-text-v2")) return "titan-v2";
	if (id.startsWith("amazon.titan-embed")) return "titan-v1";
	if (id.startsWith("amazon.nova")) return "nova";
	if (id.startsWith("cohere.embed-v4")) return "cohere-v4";
	if (id.startsWith("cohere.embed")) return "cohere-v3";
	if (id.startsWith("twelvelabs.")) return "marengo-3";
	return "titan-v1";
}
let credentialProviderPromise = null;
function loadDefaultCredentialProvider() {
	return credentialProviderPromise ??= import("@aws-sdk/credential-provider-node").then(({ defaultProvider }) => defaultProvider).catch(() => null);
}
const REGION_RE = /bedrock-runtime(?:-fips)?\.([a-z0-9-]+)\./;
function regionFromUrl(url) {
	return url?.trim() ? REGION_RE.exec(url)?.[1] : void 0;
}
async function createBedrockEmbeddingProvider(options) {
	const { BedrockRuntimeClient, InvokeModelCommand } = await import("@aws-sdk/client-bedrock-runtime").catch(() => {
		throw new Error("No API key found for provider bedrock: @aws-sdk/client-bedrock-runtime is not installed. Install it with: npm install @aws-sdk/client-bedrock-runtime");
	});
	const client = resolveBedrockEmbeddingClient(options, BedrockRuntimeClient);
	const spec = resolveBedrockEmbeddingSpec(client.model);
	const family = spec?.family ?? inferFamily(client.model);
	debugEmbeddingsLog("memory embeddings: bedrock client", {
		region: client.region,
		model: client.model,
		dimensions: client.dimensions,
		family
	});
	let credentialProvider;
	const credentialDefaultProvider = (init) => {
		const shared = credentialProvider ??= bedrockCredentialDefaultProvider(init);
		return (credentialOptions) => shared({
			...credentialOptions,
			forceRefresh: true
		});
	};
	const invoke = async (body, signal) => {
		const sdk = new BedrockRuntimeClient({
			credentialDefaultProvider,
			region: client.region,
			endpoint: client.endpoint,
			useFipsEndpoint: client.useFipsEndpoint,
			useDualstackEndpoint: client.useDualstackEndpoint
		});
		try {
			return (await sdk.send(new InvokeModelCommand({
				modelId: client.model,
				body,
				contentType: "application/json",
				accept: "application/json"
			}), signal ? { abortSignal: signal } : void 0)).body;
		} finally {
			sdk.destroy();
		}
	};
	const isCohere = family === "cohere-v3" || family === "cohere-v4";
	const embedSingle = async (text, signal) => {
		const raw = await invoke(buildBedrockEmbeddingBody(family, text, client.dimensions), signal);
		return sanitizeAndNormalizeEmbedding(readBedrockSingleEmbedding(family, raw));
	};
	const embedCohere = async (texts, inputType, signal) => {
		if (family !== "cohere-v3" && family !== "cohere-v4") throw new Error("Expected a Cohere embedding family");
		const body = buildCohereEmbeddingBody(family, texts, inputType, client.dimensions);
		const raw = await invoke(JSON.stringify(body), signal);
		return readCohereEmbeddingBatch(family, raw);
	};
	const embedQuery = async (text, signal) => {
		if (!text.trim()) return [];
		if (isCohere) return (await embedCohere([text], "search_query", signal))[0] ?? [];
		return embedSingle(text, signal);
	};
	const embedBatch = async (inputs, optionsLocal) => {
		const texts = inputs.map((input) => typeof input === "string" ? input : input.text);
		if (texts.length === 0) return [];
		if (optionsLocal?.inputType === "query") return await Promise.all(texts.map((text) => embedQuery(text, optionsLocal.signal)));
		if (isCohere) return embedCohere(texts, "search_document", optionsLocal?.signal);
		return Promise.all(texts.map((t) => t.trim() ? embedSingle(t, optionsLocal?.signal) : Promise.resolve([])));
	};
	return {
		provider: {
			id: "bedrock",
			model: client.model,
			dimensions: spec ? client.dimensions : void 0,
			maxInputTokens: spec?.maxTokens,
			embed: async (input, optionsValue) => {
				const text = typeof input === "string" ? input : input.text;
				if (optionsValue?.inputType === "query") return await embedQuery(text, optionsValue.signal);
				return (await embedBatch([text], {
					...optionsValue,
					inputType: "document"
				}))[0] ?? [];
			},
			embedBatch
		},
		client
	};
}
function resolveBedrockEmbeddingClient(options, BedrockRuntimeClient) {
	const model = normalizeBedrockEmbeddingModel(options.model);
	const spec = resolveBedrockEmbeddingSpec(model);
	const providerConfig = options.config.models?.providers?.["amazon-bedrock"];
	let endpoint = normalizeOptionalString(options.remote?.baseUrl) ?? normalizeOptionalString(providerConfig?.baseUrl);
	let useFipsEndpoint;
	let useDualstackEndpoint;
	const region = regionFromUrl(options.remote?.baseUrl) ?? regionFromUrl(providerConfig?.baseUrl) ?? normalizeOptionalString(process.env.AWS_REGION) ?? normalizeOptionalString(process.env.AWS_DEFAULT_REGION) ?? "us-east-1";
	if (endpoint) {
		const sdk = new BedrockRuntimeClient({ region });
		try {
			const normalizedEndpoint = new URL(endpoint).href;
			for (const fips of [false, true]) {
				for (const dualstack of [false, true]) {
					const endpointModes = {
						Region: region,
						UseFIPS: fips,
						UseDualStack: dualstack
					};
					try {
						if (sdk.config.endpointProvider(endpointModes).url.href !== normalizedEndpoint) continue;
					} catch {
						continue;
					}
					endpoint = void 0;
					useFipsEndpoint = fips || void 0;
					useDualstackEndpoint = dualstack || void 0;
					break;
				}
				if (!endpoint) break;
			}
		} finally {
			sdk.destroy();
		}
	}
	let dimensions;
	if (options.dimensions != null) {
		const validDims = spec?.family === "cohere-v4" && spec.validDims ? [
			...spec.validDims,
			384,
			768
		].toSorted((a, b) => a - b) : spec?.validDims ?? (spec ? [spec.dims] : void 0);
		if (validDims && !validDims.includes(options.dimensions)) throw new Error(`Invalid dimensions ${options.dimensions} for ${model}. Valid values: ${validDims.join(", ")}`);
		dimensions = options.dimensions;
	} else dimensions = spec?.dims;
	return {
		region,
		model,
		dimensions,
		...endpoint ? { endpoint } : {},
		...useFipsEndpoint ? { useFipsEndpoint } : {},
		...useDualstackEndpoint ? { useDualstackEndpoint } : {}
	};
}
async function hasAwsCredentials(env = process.env, loadCredentialProvider = loadDefaultCredentialProvider) {
	if (env.AWS_ACCESS_KEY_ID?.trim() && env.AWS_SECRET_ACCESS_KEY?.trim()) return true;
	if (env.AWS_BEARER_TOKEN_BEDROCK?.trim()) return true;
	const defaultProvider = await loadCredentialProvider();
	if (!defaultProvider) return false;
	try {
		const credentials = await defaultProvider({
			ignoreCache: true,
			timeout: 1e3,
			maxRetries: 0
		})();
		return typeof credentials.accessKeyId === "string" && credentials.accessKeyId.trim().length > 0;
	} catch {
		return false;
	}
}
export { DEFAULT_BEDROCK_EMBEDDING_MODEL, createBedrockEmbeddingProvider, hasAwsCredentials, normalizeBedrockEmbeddingModel };
