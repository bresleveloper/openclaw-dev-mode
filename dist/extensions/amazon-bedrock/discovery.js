import { loadBedrockControlPlaneSdk, runBedrockControlPlaneRequest } from "./control-plane.js";
import { a as resolveBedrockNativeThinkingLevelMap, r as isClaude5BedrockModel, t as AMAZON_ERGO_ID } from "./.setup/thinking-policy-DtGM_bYF.mjs";
import { resolveAwsSdkEnvVarName } from "openclaw/plugin-sdk/provider-auth-runtime";
import { LiveModelCatalogHttpError } from "openclaw/plugin-sdk/provider-catalog-live-runtime";
import { resolveClaudeModelIdentity, supportsClaude1MContext, supportsClaudeAdaptiveThinking } from "openclaw/plugin-sdk/provider-model-shared";
import { asOptionalRecord, normalizeLowercaseStringOrEmpty, normalizeOptionalLowercaseString, normalizeOptionalString, normalizeSortedUniqueTrimmedStringList } from "openclaw/plugin-sdk/string-coerce-runtime";
// extensions/amazon-bedrock/discovery.ts
const DEFAULT_REFRESH_INTERVAL_SECONDS = 3600;
const DEFAULT_CONTEXT_WINDOW = 32e3;
const DEFAULT_MAX_TOKENS = 4096;
const KNOWN_CONTEXT_WINDOWS = {
	"anthropic.claude-3-7-sonnet-20250219-v1:0": 2e5,
	"anthropic.claude-sonnet-4-5-20250929-v1:0": 2e5,
	"anthropic.claude-sonnet-4-20250514-v1:0": 2e5,
	"anthropic.claude-opus-4-5-20251101-v1:0": 2e5,
	"anthropic.claude-opus-4-1-20250805-v1:0": 2e5,
	"anthropic.claude-haiku-4-5-20251001-v1:0": 2e5,
	"anthropic.claude-3-5-haiku-20241022-v1:0": 2e5,
	"anthropic.claude-3-haiku-20240307-v1:0": 2e5,
	[AMAZON_ERGO_ID]: 1048568,
	"amazon.nova-premier-v1:0": 1e6,
	"amazon.nova-pro-v1:0": 3e5,
	"amazon.nova-lite-v1:0": 3e5,
	"amazon.nova-micro-v1:0": 128e3,
	"amazon.nova-2-lite-v1:0": 3e5,
	"minimax.minimax-m2.5": 1e6,
	"minimax.minimax-m2.1": 1e6,
	"minimax.minimax-m2": 1e6,
	"meta.llama4-maverick-17b-instruct-v1:0": 1e6,
	"meta.llama4-scout-17b-instruct-v1:0": 512e3,
	"meta.llama3-3-70b-instruct-v1:0": 128e3,
	"meta.llama3-2-90b-instruct-v1:0": 128e3,
	"meta.llama3-2-11b-instruct-v1:0": 128e3,
	"meta.llama3-2-3b-instruct-v1:0": 128e3,
	"meta.llama3-2-1b-instruct-v1:0": 128e3,
	"meta.llama3-1-405b-instruct-v1:0": 128e3,
	"meta.llama3-1-70b-instruct-v1:0": 128e3,
	"meta.llama3-1-8b-instruct-v1:0": 128e3,
	"nvidia.nemotron-super-3-120b": 256e3,
	"nvidia.nemotron-nano-3-30b": 128e3,
	"nvidia.nemotron-nano-12b-v2": 128e3,
	"nvidia.nemotron-nano-9b-v2": 128e3,
	"mistral.mistral-large-3-675b-instruct": 128e3,
	"mistral.mistral-large-2407-v1:0": 128e3,
	"mistral.mistral-small-2402-v1:0": 32e3,
	"deepseek.r1-v1:0": 128e3,
	"deepseek.v3.2": 128e3,
	"cohere.command-r-plus-v1:0": 128e3,
	"cohere.command-r-v1:0": 128e3,
	"ai21.jamba-1-5-large-v1:0": 256e3,
	"ai21.jamba-1-5-mini-v1:0": 256e3,
	"google.gemma-3-27b-it": 128e3,
	"google.gemma-3-12b-it": 128e3,
	"google.gemma-3-4b-it": 128e3,
	"zai.glm-5": 128e3,
	"zai.glm-4.7": 128e3,
	"zai.glm-4.7-flash": 128e3,
	"qwen.qwen3-coder-next": 256e3,
	"qwen.qwen3-coder-30b-a3b-v1:0": 256e3,
	"qwen.qwen3-32b-v1:0": 128e3,
	"qwen.qwen3-vl-235b-a22b": 128e3,
	"xai.grok-4.6": 5e5
};
function resolveKnownContextWindow(modelId) {
	const candidates = [modelId, modelId.replace(/^(?:us|eu|ap|apac|au|jp|global)\./, "")];
	for (const candidate of candidates) {
		if (isClaude5BedrockModel({ id: candidate }) || supportsClaude1MContext({ id: candidate })) return 1e6;
		if (KNOWN_CONTEXT_WINDOWS[candidate] !== void 0) return KNOWN_CONTEXT_WINDOWS[candidate];
		const withoutVersionSuffix = candidate.replace(/:0$/, "");
		if (withoutVersionSuffix !== candidate && KNOWN_CONTEXT_WINDOWS[withoutVersionSuffix] !== void 0) return KNOWN_CONTEXT_WINDOWS[withoutVersionSuffix];
	}
}
function isKnownClaudeMythosPreviewModelId(modelId) {
	return [modelId, modelId.replace(/^(?:us|eu|ap|apac|au|jp|global)\./, "")].some((candidate) => /(?:^|[/.:])anthropic\.claude-mythos-preview(?:$|[-.:/])/i.test(candidate));
}
const DEFAULT_COST = {
	input: 0,
	output: 0,
	cacheRead: 0,
	cacheWrite: 0
};
const BEDROCK_COSTS = /* @__PURE__ */ new Map([
	["anthropic.claude-opus-5-6", {
		input: 4,
		output: 20,
		cacheRead: .2,
		cacheWrite: 5
	}],
	["us.anthropic.claude-opus-5-6", {
		input: 4.4,
		output: 22,
		cacheRead: .22,
		cacheWrite: 5.5
	}],
	["anthropic.claude-sonnet-5-6", {
		input: 2,
		output: 10,
		cacheRead: .1,
		cacheWrite: 2.5
	}],
	["us.anthropic.claude-sonnet-5-6", {
		input: 2.2,
		output: 11,
		cacheRead: .11,
		cacheWrite: 2.75
	}],
	["global.amazon.ergo-1.0", {
		input: 1,
		output: 3,
		cacheRead: .03,
		cacheWrite: 1.25
	}],
	["us.amazon.ergo-1.0", {
		input: 1.1,
		output: 3.3,
		cacheRead: .033,
		cacheWrite: 1.375
	}]
]);
const discoveryCache = /* @__PURE__ */ new Map();
function supportsOnDemandInference(inferenceTypes) {
	return !inferenceTypes?.length || inferenceTypes.includes("ON_DEMAND");
}
async function fetchInferenceProfileSummaries(client, createListInferenceProfilesCommand) {
	const profiles = [];
	let nextToken;
	do {
		const command = createListInferenceProfilesCommand({ nextToken });
		const response = await runBedrockControlPlaneRequest({
			operation: "Bedrock ListInferenceProfiles",
			send: (options) => client.send(command, options)
		});
		for (const summary of response.inferenceProfileSummaries ?? []) profiles.push(summary);
		nextToken = response.nextToken;
	} while (nextToken);
	return profiles;
}
async function discoverBedrockModels(params) {
	const refreshIntervalSeconds = Math.max(0, Math.floor(params.config?.refreshInterval ?? DEFAULT_REFRESH_INTERVAL_SECONDS));
	const providerFilter = normalizeSortedUniqueTrimmedStringList(params.config?.providerFilter?.map(normalizeOptionalLowercaseString));
	const contextWindow = Math.floor(params.config?.defaultContextWindow ?? DEFAULT_CONTEXT_WINDOW);
	const maxTokens = Math.floor(params.config?.defaultMaxTokens ?? DEFAULT_MAX_TOKENS);
	const defaultContextWindow = contextWindow > 0 ? contextWindow : DEFAULT_CONTEXT_WINDOW;
	const defaultMaxTokens = maxTokens > 0 ? maxTokens : DEFAULT_MAX_TOKENS;
	function foundationDefinition(id, summary) {
		const input = (summary?.inputModalities ?? []).map(normalizeOptionalLowercaseString).filter((modality) => modality === "text" || modality === "image");
		const hint = summary ? normalizeLowercaseStringOrEmpty(`${id} ${summary.modelName ?? ""}`) : "";
		const thinkingLevelMap = resolveBedrockNativeThinkingLevelMap(id);
		const claude5 = isClaude5BedrockModel({ id });
		const ergo = id === AMAZON_ERGO_ID;
		return {
			id,
			name: summary?.modelName?.trim() || id,
			reasoning: ergo || supportsClaudeAdaptiveThinking({ id }) || hint.includes("reasoning") || hint.includes("thinking"),
			input: input.length ? [...new Set(input)] : !summary && claude5 ? ["text", "image"] : ["text"],
			cost: BEDROCK_COSTS.get(id) ?? DEFAULT_COST,
			contextWindow: resolveKnownContextWindow(id) ?? defaultContextWindow,
			maxTokens: ergo ? 131072 : claude5 ? 128e3 : defaultMaxTokens,
			...thinkingLevelMap ? { thinkingLevelMap } : {}
		};
	}
	const cacheKey = JSON.stringify({
		region: params.region,
		discoveryMode: params.discoveryMode,
		providerFilter,
		refreshIntervalSeconds,
		defaultContextWindow,
		defaultMaxTokens
	});
	const now = Date.now();
	if (refreshIntervalSeconds > 0) {
		const cached = discoveryCache.get(cacheKey);
		if (cached && cached.expiresAt > now) return cached.result;
		discoveryCache.delete(cacheKey);
	}
	const sdk = await loadBedrockControlPlaneSdk();
	const client = sdk.createClient(params.region);
	const discoveryPromise = (async () => {
		try {
			const foundationCommand = sdk.createListFoundationModelsCommand();
			const [foundationResponse, profileSummaries] = await Promise.all([runBedrockControlPlaneRequest({
				operation: "Bedrock ListFoundationModels",
				send: (options) => client.send(foundationCommand, options)
			}), fetchInferenceProfileSummaries(client, (input) => sdk.createListInferenceProfilesCommand(input)).catch((error) => {
				if (params.discoveryMode === "strict") throw error;
				discoveryCache.delete(cacheKey);
				return [];
			})]);
			const discovered = [];
			const seenIds = /* @__PURE__ */ new Set();
			const foundationModels = /* @__PURE__ */ new Map();
			for (const summary of foundationResponse.modelSummaries ?? []) {
				if (!summary.modelId?.trim()) continue;
				if (providerFilter.length > 0) {
					const providerName = summary.providerName ?? summary.modelId.split(".")[0];
					const provider = normalizeOptionalLowercaseString(providerName);
					if (!provider || !providerFilter.includes(provider)) continue;
				}
				if (summary.responseStreamingSupported !== true || isKnownClaudeMythosPreviewModelId(summary.modelId) || !(summary.outputModalities ?? []).some((entry) => normalizeOptionalLowercaseString(entry) === "text") || typeof summary.modelLifecycle?.status !== "string" || summary.modelLifecycle.status.toUpperCase() !== "ACTIVE") continue;
				const def = foundationDefinition(summary.modelId.trim(), summary);
				const normalizedId = normalizeLowercaseStringOrEmpty(def.id);
				foundationModels.set(normalizedId, def);
				if (!supportsOnDemandInference(summary.inferenceTypesSupported)) continue;
				discovered.push(def);
				seenIds.add(normalizedId);
			}
			for (const profile of profileSummaries) {
				if (!profile.inferenceProfileId?.trim()) continue;
				if (profile.status !== "ACTIVE") continue;
				if (providerFilter.length > 0) {
					if (!(profile.models ?? []).some((m) => {
						const provider = m.modelArn?.split("/")?.[1]?.split(".")?.[0];
						return provider ? providerFilter.includes(normalizeOptionalLowercaseString(provider) ?? "") : false;
					})) continue;
				}
				const baseModelId = /foundation-model\/(.+)$/.exec(profile.models?.[0]?.modelArn ?? "")?.[1] ?? (profile.type === "SYSTEM_DEFINED" ? /^(?:us|eu|ap|apac|au|jp|global)\.(.+)$/i.exec(profile.inferenceProfileId ?? "")?.[1] : void 0);
				if (isKnownClaudeMythosPreviewModelId(baseModelId ?? profile.inferenceProfileId)) continue;
				const baseModel = foundationModels.get(normalizeLowercaseStringOrEmpty(baseModelId)) ?? foundationDefinition(baseModelId ?? profile.inferenceProfileId);
				const canonicalModelId = baseModelId === "amazon.ergo-1.0" ? baseModelId : resolveClaudeModelIdentity({ id: baseModelId });
				const definition = {
					...baseModel,
					id: profile.inferenceProfileId,
					name: profile.inferenceProfileName?.trim() || profile.inferenceProfileId,
					cost: BEDROCK_COSTS.get(profile.inferenceProfileId) ?? baseModel.cost,
					...canonicalModelId === "amazon.ergo-1.0" || canonicalModelId.startsWith("claude-") ? { params: { canonicalModelId } } : {}
				};
				const normalizedId = normalizeLowercaseStringOrEmpty(definition.id);
				if (!seenIds.has(normalizedId)) {
					discovered.push(definition);
					seenIds.add(normalizedId);
				}
			}
			return discovered.toSorted((a, b) => {
				const aGlobal = a.id.startsWith("global.") ? 0 : 1;
				const bGlobal = b.id.startsWith("global.") ? 0 : 1;
				if (aGlobal !== bGlobal) return aGlobal - bGlobal;
				return a.name.localeCompare(b.name);
			});
		} catch (error) {
			const status = asOptionalRecord(asOptionalRecord(error)?.$metadata)?.httpStatusCode;
			if (typeof status === "number") throw new LiveModelCatalogHttpError("amazon-bedrock", status);
			throw error;
		} finally {
			client.destroy();
		}
	})().catch((error) => {
		discoveryCache.delete(cacheKey);
		if (params.discoveryMode === "strict") throw error;
		return [];
	});
	if (refreshIntervalSeconds > 0) discoveryCache.set(cacheKey, {
		expiresAt: now + refreshIntervalSeconds * 1e3,
		result: discoveryPromise
	});
	return discoveryPromise;
}
async function resolveImplicitBedrockProvider(params) {
	const env = params.env ?? process.env;
	const discoveryConfig = params.pluginConfig?.discovery;
	const enabled = discoveryConfig?.enabled;
	const hasAwsCreds = resolveAwsSdkEnvVarName(env) !== void 0;
	if (enabled === false) return null;
	if (enabled !== true && !hasAwsCreds) return null;
	const region = discoveryConfig?.region ?? normalizeOptionalString(env.AWS_REGION) ?? normalizeOptionalString(env.AWS_DEFAULT_REGION) ?? "us-east-1";
	const models = await discoverBedrockModels({
		region,
		discoveryMode: params.discoveryMode,
		config: discoveryConfig
	});
	if (models.length === 0 && params.discoveryMode !== "strict") return null;
	return {
		baseUrl: `https://bedrock-runtime.${region}.amazonaws.com`,
		api: "bedrock-converse-stream",
		auth: "aws-sdk",
		models
	};
}
export { discoverBedrockModels, resolveImplicitBedrockProvider };
