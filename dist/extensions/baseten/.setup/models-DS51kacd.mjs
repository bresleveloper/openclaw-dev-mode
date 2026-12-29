import { BASETEN_GLM_52_MODEL_IDS, BASETEN_NEMOTRON_ID } from "../provider-policy-api.js";
import { buildManifestModelProviderConfig, readManifestProviderDefaultModelRef } from "openclaw/plugin-sdk/provider-catalog-shared";
import { resolveDefaultModelMaxTokens } from "openclaw/plugin-sdk/provider-model-shared";
import { asNonArrayRecord, asOptionalRecord, asPositiveSafeInteger, filterStringEntries, normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
// extensions/baseten/openclaw.plugin.json
var openclaw_plugin_default = {
	id: "baseten",
	categories: ["models"],
	name: "Baseten",
	description: "OpenClaw Baseten provider plugin.",
	activation: { "onStartup": false },
	enabledByDefault: true,
	contracts: { "decisionProviders": ["baseten"] },
	providers: ["baseten"],
	providerNames: { "baseten": "Baseten" },
	providerRequest: { "providers": { "baseten": {
		"family": "baseten",
		"openAICompletions": { "supportsStreamingUsage": true }
	} } },
	modelCatalog: {
		"modelsDev": { "baseten": "baseten" },
		"providers": { "baseten": {
			"baseUrl": "https://inference.baseten.co/v1",
			"api": "openai-completions",
			"defaultModel": "deepseek-ai/DeepSeek-V4.1-Flash",
			"models": [
				{
					"id": "decision-models/baseten-elephant-9b-latest",
					"name": "elephant-1 (9B)",
					"inference": {
						"chat": false,
						"decision": {
							"protocol": "baseten-systemone",
							"input": ["text"],
							"reasoning": { "modes": ["auto"] },
							"questions": {
								"boolean": {
									"probabilities": "boolean",
									"abstention": false
								},
								"choice": {
									"probabilities": "categorical",
									"abstention": false,
									"minOptions": 2
								},
								"score": {
									"probabilities": "categorical",
									"abstention": false,
									"minOptions": 2
								}
							},
							"confidence": "provider-specific"
						}
					}
				},
				{
					"id": "decision-models/baseten-mammoth-27b-latest",
					"name": "mammoth-1 (27B)",
					"inference": {
						"chat": false,
						"decision": {
							"protocol": "baseten-systemone",
							"input": ["text"],
							"reasoning": { "modes": ["auto"] },
							"questions": {
								"boolean": {
									"probabilities": "boolean",
									"abstention": false
								},
								"choice": {
									"probabilities": "categorical",
									"abstention": false,
									"minOptions": 2
								},
								"score": {
									"probabilities": "categorical",
									"abstention": false,
									"minOptions": 2
								}
							},
							"confidence": "provider-specific"
						}
					}
				},
				{
					"id": "decision-models/baseten-joey-2b-latest",
					"name": "joey-1 (2B)",
					"inference": {
						"chat": false,
						"decision": {
							"protocol": "baseten-systemone",
							"input": ["text"],
							"reasoning": { "modes": ["auto"] },
							"questions": {
								"boolean": {
									"probabilities": "boolean",
									"abstention": false
								},
								"choice": {
									"probabilities": "categorical",
									"abstention": false,
									"minOptions": 2,
									"maxOptions": 255
								},
								"score": {
									"probabilities": "categorical",
									"abstention": false,
									"minOptions": 2,
									"maxOptions": 10
								}
							},
							"confidence": "provider-specific",
							"limits": {
								"maxInputTokens": 16384,
								"inputTokenScope": "encoded-question"
							}
						}
					}
				},
				{
					"id": "deepseek-ai/DeepSeek-V4.1-Flash",
					"name": "DeepSeek V4.1 Flash",
					"reasoning": true,
					"input": ["text", "image"],
					"contextWindow": 1048576,
					"maxTokens": 262144,
					"cost": {
						"input": .3,
						"output": 1.2,
						"cacheRead": .007,
						"cacheWrite": 0
					},
					"compat": {
						"supportsReasoningEffort": true,
						"supportedReasoningEfforts": [
							"none",
							"low",
							"high",
							"max"
						],
						"reasoningEffortMap": {
							"off": "none",
							"none": "none",
							"adaptive": "max"
						},
						"codeMode": "capable"
					}
				},
				{
					"id": "deepseek-ai/DeepSeek-V4-Pro-0813",
					"name": "DeepSeek V4 Pro 0813",
					"reasoning": true,
					"input": ["text"],
					"contextWindow": 1048576,
					"maxTokens": 262144,
					"cost": {
						"input": 1.32,
						"output": 3.96,
						"cacheRead": .132,
						"cacheWrite": 0
					},
					"compat": {
						"supportsReasoningEffort": true,
						"supportedReasoningEfforts": [
							"none",
							"low",
							"high",
							"max"
						],
						"reasoningEffortMap": {
							"off": "none",
							"none": "none",
							"adaptive": "max"
						}
					}
				},
				{
					"id": "zai-org/GLM-5.2",
					"name": "GLM 5.2",
					"reasoning": true,
					"input": ["text", "image"],
					"contextWindow": 1048e3,
					"maxTokens": 262e3,
					"cost": {
						"input": 1.4,
						"output": 4.4,
						"cacheRead": .14,
						"cacheWrite": 0
					},
					"compat": {
						"codeMode": "capable",
						"supportsReasoningEffort": true,
						"supportedReasoningEfforts": [
							"none",
							"high",
							"max"
						],
						"reasoningEffortMap": {
							"off": "none",
							"none": "none",
							"minimal": "high",
							"low": "high",
							"medium": "high",
							"xhigh": "high",
							"adaptive": "max"
						}
					}
				},
				{
					"id": "zai-org/GLM-5.2-Fast",
					"name": "GLM 5.2 Fast",
					"reasoning": true,
					"input": ["text", "image"],
					"contextWindow": 1048e3,
					"maxTokens": 262e3,
					"cost": {
						"input": 2.1,
						"output": 6.6,
						"cacheRead": .21,
						"cacheWrite": 0
					},
					"compat": {
						"supportsReasoningEffort": true,
						"supportedReasoningEfforts": [
							"none",
							"high",
							"max"
						],
						"reasoningEffortMap": {
							"off": "none",
							"none": "none",
							"minimal": "high",
							"low": "high",
							"medium": "high",
							"xhigh": "high",
							"adaptive": "max"
						}
					}
				},
				{
					"id": "nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B",
					"name": "Nemotron Ultra",
					"reasoning": true,
					"input": ["text"],
					"contextWindow": 202e3,
					"maxTokens": 202e3,
					"cost": {
						"input": .6,
						"output": 2.4,
						"cacheRead": .12,
						"cacheWrite": 0
					}
				},
				{
					"id": "openai/gpt-oss-120b",
					"name": "GPT OSS 120B",
					"reasoning": true,
					"input": ["text"],
					"contextWindow": 128e3,
					"maxTokens": 128e3,
					"cost": {
						"input": .1,
						"output": .5,
						"cacheRead": .1,
						"cacheWrite": 0
					},
					"compat": {
						"supportsReasoningEffort": true,
						"supportedReasoningEfforts": [
							"none",
							"minimal",
							"low",
							"medium",
							"high",
							"xhigh",
							"max"
						],
						"reasoningEffortMap": {
							"off": "none",
							"none": "none",
							"adaptive": "max"
						}
					}
				}
			]
		} },
		"discovery": { "baseten": "refreshable" }
	},
	setup: { "providers": [{
		"id": "baseten",
		"envVars": ["BASETEN_API_KEY"]
	}] },
	providerAuthChoices: [{
		"provider": "baseten",
		"method": "api-key",
		"choiceId": "baseten-api-key",
		"appGuidedSecret": true,
		"choiceLabel": "Baseten API key",
		"groupId": "baseten",
		"groupLabel": "Baseten",
		"groupHint": "Hosted Model APIs",
		"optionKey": "basetenApiKey",
		"cliFlag": "--baseten-api-key",
		"cliOption": "--baseten-api-key <key>",
		"cliDescription": "Baseten API key"
	}],
	configSchema: {
		"type": "object",
		"additionalProperties": false,
		"properties": {}
	}
};
// extensions/baseten/models.ts
const declaredCatalog = openclaw_plugin_default.modelCatalog.providers.baseten;
const BASETEN_DECISION_MODEL_IDS = new Set(declaredCatalog.models.filter((model) => model.inference?.chat === false).map((model) => model.id));
const BASETEN_MANIFEST_CATALOG = {
	...declaredCatalog,
	models: declaredCatalog.models.filter((model) => model.inference?.chat !== false)
};
const BASETEN_MODEL_COMPAT = new Map(buildManifestModelProviderConfig({
	providerId: "baseten",
	catalog: BASETEN_MANIFEST_CATALOG
}).models.map(({ id, compat }) => [id, compat]));
const DEFAULT_CONTEXT_WINDOW = 128e3;
const BINARY_TEMPLATE_MODEL_IDS = /* @__PURE__ */ new Set([
	"zai-org/glm-4.7",
	"moonshotai/kimi-k2.6",
	"moonshotai/kimi-k2.7-code",
	BASETEN_NEMOTRON_ID.toLowerCase()
]);
const GLM_52_IDS = new Set(BASETEN_GLM_52_MODEL_IDS.map((id) => id.toLowerCase()));
const BINARY_PROFILE = {
	levels: [{ id: "off" }, {
		id: "low",
		label: "on"
	}],
	defaultLevel: "off"
};
const GLM_52_PROFILE = {
	levels: [
		{ id: "off" },
		{ id: "high" },
		{ id: "max" }
	],
	defaultLevel: "off"
};
const BASE_COMPAT = {
	supportsStore: false,
	supportsDeveloperRole: false,
	supportsReasoningEffort: false,
	supportsUsageInStreaming: true,
	supportsStrictMode: true,
	supportsTools: true,
	maxTokensField: "max_tokens"
};
const BASETEN_BASE_URL = BASETEN_MANIFEST_CATALOG.baseUrl;
const BASETEN_DEFAULT_MODEL_ID = BASETEN_MANIFEST_CATALOG.defaultModel;
const BASETEN_DEFAULT_MODEL_REF = readManifestProviderDefaultModelRef(openclaw_plugin_default, "baseten");
const BASETEN_MODEL_CATALOG = BASETEN_MANIFEST_CATALOG.models;
function basetenChatTemplateProfile(modelId) {
	const id = modelId.trim().toLowerCase();
	if (GLM_52_IDS.has(id)) return GLM_52_PROFILE;
	return BINARY_TEMPLATE_MODEL_IDS.has(id) ? BINARY_PROFILE : void 0;
}
function usesBasetenChatTemplateThinking(modelId) {
	return basetenChatTemplateProfile(modelId) !== void 0;
}
function buildBasetenModelCompat(modelId) {
	return {
		...BASE_COMPAT,
		...BASETEN_MODEL_COMPAT.get(modelId)
	};
}
function buildStaticBasetenModels() {
	return buildManifestModelProviderConfig({
		providerId: "baseten",
		catalog: BASETEN_MANIFEST_CATALOG
	}).models.map((model) => Object.assign(model, { compat: buildBasetenModelCompat(model.id) }));
}
function readPerTokenPrice(value) {
	if (typeof value !== "number" && (typeof value !== "string" || !value.trim())) return;
	const number = typeof value === "number" ? value : Number(value);
	return Number.isFinite(number) && number >= 0 ? Number((number * 1e6).toFixed(9)) : void 0;
}
function projectLiveModel(row, fallback) {
	if (row.object !== void 0 && row.object !== "model") return;
	const id = normalizeOptionalString(row.id);
	if (!id || id.startsWith("decision-models/")) return;
	const hasLiveFeatures = Array.isArray(row.supported_features);
	const features = new Set(filterStringEntries(row.supported_features));
	const pricing = asNonArrayRecord(row.pricing);
	const inputPrice = readPerTokenPrice(pricing.prompt);
	const outputPrice = readPerTokenPrice(pricing.completion);
	const cacheReadPrice = readPerTokenPrice(pricing.input_cache_read);
	const contextWindow = asPositiveSafeInteger(Number(row.context_length)) ?? fallback?.contextWindow ?? DEFAULT_CONTEXT_WINDOW;
	const hasDocumentedSparseFeatures = ["deepseek-ai/DeepSeek-V4.1-Flash", "deepseek-ai/DeepSeek-V4-Pro-0813"].includes(id) && [
		"tools",
		"reasoning",
		"json_mode",
		"structured_outputs"
	].every((feature) => features.has(feature));
	const fallbackCompat = fallback?.compat ?? buildBasetenModelCompat(id);
	const supportsReasoningEffort = features.has("reasoning_effort") || hasDocumentedSparseFeatures && fallbackCompat.supportsReasoningEffort === true;
	let compat = fallbackCompat;
	if (hasLiveFeatures) {
		compat = {
			...fallbackCompat,
			supportsReasoningEffort
		};
		if (!supportsReasoningEffort) {
			delete compat.supportedReasoningEfforts;
			delete compat.reasoningEffortMap;
		}
	}
	return {
		id,
		name: normalizeOptionalString(row.name) ?? fallback?.name ?? id,
		reasoning: hasLiveFeatures ? features.has("reasoning") || supportsReasoningEffort : fallback?.reasoning ?? false,
		input: hasLiveFeatures ? features.has("vision") || hasDocumentedSparseFeatures && fallback?.input.includes("image") ? ["text", "image"] : ["text"] : fallback?.input ?? ["text"],
		cost: {
			input: inputPrice ?? fallback?.cost.input ?? 0,
			output: outputPrice ?? fallback?.cost.output ?? 0,
			cacheRead: cacheReadPrice ?? fallback?.cost.cacheRead ?? 0,
			cacheWrite: fallback?.cost.cacheWrite ?? 0
		},
		contextWindow,
		maxTokens: asPositiveSafeInteger(Number(row.max_completion_tokens)) ?? fallback?.maxTokens ?? resolveDefaultModelMaxTokens(contextWindow),
		compat
	};
}
function projectBasetenLiveModels(rows) {
	const fallbacks = new Map(buildStaticBasetenModels().map((model) => [model.id, model]));
	const seen = /* @__PURE__ */ new Set();
	const models = [];
	for (const value of rows) {
		const row = asOptionalRecord(value);
		if (!row) continue;
		const model = projectLiveModel(row, fallbacks.get(String(row.id)));
		if (!model || seen.has(model.id)) continue;
		seen.add(model.id);
		models.push(model);
	}
	return models;
}
function resolveBasetenDynamicModel(modelId) {
	const id = modelId.trim();
	if (!id || id.startsWith("decision-models/") || BASETEN_MODEL_CATALOG.some((model) => model.id === id)) return;
	return {
		id,
		name: id,
		provider: "baseten",
		api: "openai-completions",
		baseUrl: BASETEN_BASE_URL,
		reasoning: false,
		input: ["text"],
		cost: {
			input: 0,
			output: 0,
			cacheRead: 0,
			cacheWrite: 0
		},
		contextWindow: DEFAULT_CONTEXT_WINDOW,
		maxTokens: resolveDefaultModelMaxTokens(DEFAULT_CONTEXT_WINDOW),
		compat: buildBasetenModelCompat(id)
	};
}
export { BASETEN_MODEL_CATALOG as a, buildStaticBasetenModels as c, usesBasetenChatTemplateThinking as d, openclaw_plugin_default as f, BASETEN_DEFAULT_MODEL_REF as i, projectBasetenLiveModels as l, BASETEN_DECISION_MODEL_IDS as n, basetenChatTemplateProfile as o, BASETEN_DEFAULT_MODEL_ID as r, buildBasetenModelCompat as s, BASETEN_BASE_URL as t, resolveBasetenDynamicModel as u };
