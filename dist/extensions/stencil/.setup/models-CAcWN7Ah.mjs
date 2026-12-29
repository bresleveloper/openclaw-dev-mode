import { buildOpenAICompatibleLiveModels } from "openclaw/plugin-sdk/provider-catalog-live-runtime";
import { isRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
import { buildManifestModelProviderConfig, readManifestProviderDefaultModelRef } from "openclaw/plugin-sdk/provider-catalog-shared";
// extensions/stencil/openclaw.plugin.json
var openclaw_plugin_default = {
	id: "stencil",
	categories: ["models"],
	name: "omp pass",
	description: "omp pass models through Stencil Cloud",
	activation: { "onStartup": false },
	enabledByDefault: true,
	providers: ["stencil"],
	providerNames: { "stencil": "omp pass" },
	contracts: { "usageProviders": ["stencil"] },
	providerAuthChoices: [{
		"provider": "stencil",
		"method": "device-code",
		"choiceId": "stencil",
		"appGuidedAuth": "device-code",
		"credentialOnly": true,
		"channelLogin": {},
		"choiceLabel": "omp pass (browser sign-in)",
		"choiceHint": "Approve OpenClaw in your browser",
		"groupId": "stencil",
		"groupLabel": "omp pass",
		"groupHint": "Browser sign-in or API key",
		"onboardingScopes": ["text-inference"]
	}, {
		"provider": "stencil",
		"method": "api-key",
		"choiceId": "stencil-api-key",
		"appGuidedSecret": true,
		"choiceLabel": "omp pass API key",
		"choiceHint": "Claude, GPT, Gemini and DeepSeek on one omp pass",
		"groupId": "stencil",
		"groupLabel": "omp pass",
		"groupHint": "Browser sign-in or API key",
		"optionKey": "stencilApiKey",
		"cliFlag": "--stencil-api-key",
		"cliOption": "--stencil-api-key <key>",
		"cliDescription": "omp pass (Stencil Cloud) API key",
		"onboardingScopes": ["text-inference"]
	}],
	configSchema: {
		"type": "object",
		"additionalProperties": false,
		"properties": {}
	},
	setup: { "providers": [{
		"id": "stencil",
		"authMethods": ["device-code", "api-key"],
		"envVars": ["STENCIL_API_KEY"]
	}] },
	modelCatalog: {
		"providers": { "stencil": {
			"baseUrl": "https://cloud.stencil.so/v1",
			"api": "openai-completions",
			"defaultModel": "deepseek/deepseek-v4.1-flash",
			"models": [
				{
					"id": "deepseek/deepseek-v4.1-flash",
					"name": "DeepSeek V4.1 Flash",
					"reasoning": true,
					"input": ["text", "image"],
					"contextWindow": 1048576,
					"maxTokens": 384e3,
					"cost": {
						"input": .15,
						"output": .6,
						"cacheRead": .003,
						"cacheWrite": 0
					},
					"compat": {
						"codeMode": "capable",
						"supportsReasoningEffort": true,
						"supportedReasoningEfforts": [
							"minimal",
							"low",
							"medium",
							"high",
							"xhigh",
							"max"
						]
					}
				},
				{
					"id": "google/gemini-4-neon",
					"name": "Gemini 4 Neon",
					"reasoning": true,
					"input": ["text", "image"],
					"contextWindow": 1048576,
					"maxTokens": 65536,
					"cost": {
						"input": 3,
						"output": 15,
						"cacheRead": .15,
						"cacheWrite": 3
					},
					"thinkingLevelMap": { "minimal": null },
					"compat": { "codeMode": "preferred" }
				},
				{
					"id": "google/gemini-4-carbon",
					"name": "Gemini 4 Carbon",
					"reasoning": true,
					"input": ["text", "image"],
					"contextWindow": 1048576,
					"maxTokens": 65536,
					"cost": {
						"input": 4,
						"output": 20,
						"cacheRead": .2,
						"cacheWrite": 4
					},
					"thinkingLevelMap": { "minimal": null },
					"compat": { "codeMode": "preferred" }
				},
				{
					"id": "google/gemini-4-hydrogen",
					"name": "Gemini 4 Hydrogen",
					"reasoning": true,
					"input": ["text", "image"],
					"contextWindow": 1048576,
					"maxTokens": 65536,
					"cost": {
						"input": 1.5,
						"output": 7.5,
						"cacheRead": .075,
						"cacheWrite": 1.5
					},
					"thinkingLevelMap": { "minimal": null },
					"compat": { "codeMode": "preferred" }
				},
				{
					"id": "google/gemini-4-helium",
					"name": "Gemini 4 Helium",
					"reasoning": true,
					"input": ["text", "image"],
					"contextWindow": 1048576,
					"maxTokens": 65536,
					"cost": {
						"input": 1.5,
						"output": 7.5,
						"cacheRead": .075,
						"cacheWrite": 1.5
					},
					"thinkingLevelMap": { "minimal": null },
					"compat": { "codeMode": "preferred" }
				},
				{
					"id": "meta/muse-glimmer-1.5",
					"name": "Muse Glimmer 1.5",
					"reasoning": true,
					"input": ["text", "image"],
					"contextWindow": 1048576,
					"maxTokens": 131072,
					"cost": {
						"input": 0,
						"output": 0,
						"cacheRead": 0,
						"cacheWrite": 0
					},
					"thinkingLevelMap": { "minimal": null },
					"compat": {
						"supportsReasoningEffort": true,
						"supportedReasoningEfforts": [
							"low",
							"medium",
							"high",
							"xhigh"
						]
					}
				},
				{
					"id": "anthropic/claude-opus-5-5",
					"name": "Claude Opus 5.5",
					"api": "anthropic-messages",
					"baseUrl": "https://cloud.stencil.so",
					"reasoning": true,
					"input": ["text", "image"],
					"contextWindow": 1e6,
					"maxTokens": 128e3,
					"cost": {
						"input": 4,
						"output": 20,
						"cacheRead": .2,
						"cacheWrite": 5
					},
					"thinkingLevelMap": {
						"minimal": "low",
						"xhigh": "xhigh",
						"max": "max"
					},
					"compat": { "codeMode": "preferred" }
				},
				{
					"id": "anthropic/claude-fable-5-2",
					"name": "Claude Fable 5.2",
					"api": "anthropic-messages",
					"baseUrl": "https://cloud.stencil.so",
					"reasoning": true,
					"input": ["text", "image"],
					"contextWindow": 1e6,
					"maxTokens": 128e3,
					"cost": {
						"input": 8,
						"output": 40,
						"cacheRead": .2,
						"cacheWrite": 10
					},
					"thinkingLevelMap": {
						"minimal": "low",
						"xhigh": "xhigh",
						"max": "max"
					},
					"compat": { "codeMode": "preferred" }
				},
				{
					"id": "anthropic/claude-sonnet-5-5",
					"name": "Claude Sonnet 5.5",
					"api": "anthropic-messages",
					"baseUrl": "https://cloud.stencil.so",
					"reasoning": true,
					"input": ["text", "image"],
					"contextWindow": 1e6,
					"maxTokens": 128e3,
					"cost": {
						"input": 2,
						"output": 10,
						"cacheRead": .1,
						"cacheWrite": 2.5
					},
					"thinkingLevelMap": {
						"minimal": "low",
						"xhigh": "xhigh",
						"max": "max"
					},
					"compat": { "codeMode": "preferred" }
				},
				{
					"id": "anthropic/claude-haiku-5-5",
					"name": "Claude Haiku 5.5",
					"api": "anthropic-messages",
					"baseUrl": "https://cloud.stencil.so",
					"reasoning": true,
					"input": ["text", "image"],
					"contextWindow": 1e6,
					"maxTokens": 128e3,
					"cost": {
						"input": .1,
						"output": .5,
						"cacheRead": .01,
						"cacheWrite": .125
					},
					"thinkingLevelMap": {
						"minimal": "low",
						"xhigh": "xhigh",
						"max": "max"
					},
					"compat": { "codeMode": "capable" }
				},
				{
					"id": "openai/gpt-6.3-astra",
					"name": "GPT-6.3 Astra",
					"api": "openai-responses",
					"reasoning": true,
					"input": ["text", "image"],
					"contextWindow": 105e4,
					"contextTokens": 272e3,
					"maxTokens": 128e3,
					"cost": {
						"input": 8,
						"output": 40,
						"cacheRead": .4,
						"cacheWrite": 10
					},
					"thinkingLevelMap": {
						"off": null,
						"minimal": null,
						"xhigh": "xhigh",
						"max": "max"
					},
					"compat": {
						"defaultThinkingLevel": "medium",
						"thinkingLevels": [
							"low",
							"medium",
							"high",
							"xhigh",
							"max"
						],
						"supportsReasoningEffort": true,
						"supportedReasoningEfforts": [
							"low",
							"medium",
							"high",
							"xhigh",
							"max"
						],
						"supportsTopP": false,
						"supportsTemperature": false
					}
				},
				{
					"id": "openai/gpt-6.2-astra",
					"name": "GPT-6.2 Astra",
					"api": "openai-responses",
					"reasoning": true,
					"input": ["text", "image"],
					"contextWindow": 105e4,
					"contextTokens": 272e3,
					"maxTokens": 128e3,
					"cost": {
						"input": 8,
						"output": 40,
						"cacheRead": .4,
						"cacheWrite": 10
					},
					"thinkingLevelMap": {
						"off": null,
						"minimal": "low",
						"xhigh": "xhigh",
						"max": "max"
					},
					"compat": {
						"defaultThinkingLevel": "medium",
						"supportsReasoningEffort": true,
						"supportedReasoningEfforts": [
							"low",
							"medium",
							"high",
							"xhigh",
							"max"
						],
						"supportsTemperature": false,
						"codeMode": "preferred"
					}
				},
				{
					"id": "openai/gpt-6-astra",
					"name": "GPT-6 Astra",
					"api": "openai-responses",
					"reasoning": true,
					"input": ["text", "image"],
					"contextWindow": 105e4,
					"contextTokens": 272e3,
					"maxTokens": 128e3,
					"cost": {
						"input": 10,
						"output": 50,
						"cacheRead": 1,
						"cacheWrite": 12.5
					},
					"thinkingLevelMap": {
						"off": null,
						"minimal": "low",
						"xhigh": "xhigh",
						"max": "max"
					},
					"compat": {
						"supportsReasoningEffort": true,
						"supportedReasoningEfforts": [
							"low",
							"medium",
							"high",
							"xhigh",
							"max"
						],
						"supportsTemperature": false,
						"codeMode": "preferred"
					}
				},
				{
					"id": "openai/gpt-6.2-sol",
					"name": "GPT-6.2 Sol",
					"api": "openai-responses",
					"reasoning": true,
					"input": ["text", "image"],
					"contextWindow": 105e4,
					"contextTokens": 272e3,
					"maxTokens": 128e3,
					"cost": {
						"input": 2,
						"output": 10,
						"cacheRead": .1,
						"cacheWrite": 2.5
					},
					"thinkingLevelMap": {
						"off": null,
						"minimal": "low",
						"xhigh": "xhigh",
						"max": "max"
					},
					"compat": {
						"defaultThinkingLevel": "medium",
						"supportsReasoningEffort": true,
						"supportedReasoningEfforts": [
							"low",
							"medium",
							"high",
							"xhigh",
							"max"
						],
						"supportsTemperature": false,
						"codeMode": "preferred"
					}
				},
				{
					"id": "openai/gpt-6.1-terra",
					"name": "GPT-6.1 Terra",
					"api": "openai-responses",
					"reasoning": true,
					"input": ["text", "image"],
					"contextWindow": 105e4,
					"contextTokens": 272e3,
					"maxTokens": 128e3,
					"cost": {
						"input": 1,
						"output": 5,
						"cacheRead": .05,
						"cacheWrite": 1.25
					},
					"thinkingLevelMap": {
						"off": "none",
						"minimal": "low",
						"xhigh": "xhigh",
						"max": "max"
					},
					"compat": {
						"defaultThinkingLevel": "medium",
						"supportsReasoningEffort": true,
						"supportedReasoningEfforts": [
							"none",
							"low",
							"medium",
							"high",
							"xhigh",
							"max"
						],
						"supportsTemperature": false
					}
				},
				{
					"id": "openai/gpt-6-luna",
					"name": "GPT-6 Luna",
					"api": "openai-responses",
					"reasoning": true,
					"input": ["text", "image"],
					"contextWindow": 105e4,
					"contextTokens": 272e3,
					"maxTokens": 128e3,
					"cost": {
						"input": .1,
						"output": .5,
						"cacheRead": .01,
						"cacheWrite": .125
					},
					"thinkingLevelMap": {
						"off": "none",
						"minimal": "low",
						"xhigh": "xhigh",
						"max": "max"
					},
					"compat": {
						"supportsReasoningEffort": true,
						"supportedReasoningEfforts": [
							"none",
							"low",
							"medium",
							"high",
							"xhigh",
							"max"
						],
						"supportsTemperature": false,
						"codeMode": "preferred"
					}
				}
			]
		} },
		"discovery": { "stencil": "refreshable" }
	}
};
// extensions/stencil/models.ts
const STENCIL_CATALOG = openclaw_plugin_default.modelCatalog.providers.stencil;
const STENCIL_BASE_URL = STENCIL_CATALOG.baseUrl;
const STENCIL_DEFAULT_MODEL_REF = readManifestProviderDefaultModelRef(openclaw_plugin_default, "stencil");
const STENCIL_ANTHROPIC_BASE_URL = "https://cloud.stencil.so";
const FREE = {
	input: 0,
	output: 0,
	cacheRead: 0,
	cacheWrite: 0
};
const STENCIL_FEATURES = /* @__PURE__ */ new Set([
	"streaming",
	"tools",
	"reasoning",
	"vision",
	"audio",
	"compaction"
]);
function buildStencilProvider() {
	return buildManifestModelProviderConfig({
		providerId: "stencil",
		catalog: STENCIL_CATALOG
	});
}
function readRoute(id) {
	if (id.startsWith("anthropic/")) return {
		api: "anthropic-messages",
		baseUrl: STENCIL_ANTHROPIC_BASE_URL
	};
	return id.startsWith("openai/") ? { api: "openai-responses" } : {};
}
function readListPrice(value) {
	if (!isRecord(value)) return;
	const cost = { ...FREE };
	for (const key of [
		"input",
		"output",
		"cacheRead",
		"cacheWrite"
	]) {
		const price = value[key];
		if (typeof price !== "number" || !Number.isFinite(price) || price < 0) return;
		cost[key] = price;
	}
	return cost;
}
/**
* Projects `GET /v1/models`. The account listing decides which models exist;
* `available: false` rows are hidden. Shared admission keeps bundled metadata and
* chat eligibility; Stencil adds each vendor's route and its live list price.
*/
function projectStencilModels(rows, fallback) {
	const listed = /* @__PURE__ */ new Map();
	for (const row of rows) if (isRecord(row) && typeof row.id === "string" && row.available !== false) listed.set(row.id, row);
	const bundled = new Set(fallback.models.map((model) => model.id));
	const capabilitiesOf = (record) => Array.isArray(record?.capabilities) ? record.capabilities : [];
	return buildOpenAICompatibleLiveModels([...listed.values()].map((row) => Object.assign({}, row, { capabilities: capabilitiesOf(row).filter((capability) => typeof capability !== "string" || !STENCIL_FEATURES.has(capability)) })), fallback, ({ id }) => capabilitiesOf(listed.get(id)).includes("tools")).map((model) => {
		const row = listed.get(model.id);
		const capabilities = capabilitiesOf(row);
		const listPrice = readListPrice(row?.listPrice);
		if (!bundled.has(model.id)) Object.assign(model, readRoute(model.id), {
			reasoning: capabilities.includes("reasoning"),
			input: capabilities.includes("vision") ? ["text", "image"] : ["text"]
		});
		if (listPrice) model.cost = listPrice;
		return model;
	}).toSorted((a, b) => Number(b.id === STENCIL_CATALOG.defaultModel) - Number(a.id === STENCIL_CATALOG.defaultModel));
}
const STENCIL_MODEL_DISCOVERY_OPTIONS = {
	timeoutMs: 1e4,
	ttlMs: 6e4,
	projectRows: projectStencilModels
};
export { openclaw_plugin_default as a, buildStencilProvider as i, STENCIL_DEFAULT_MODEL_REF as n, STENCIL_MODEL_DISCOVERY_OPTIONS as r, STENCIL_BASE_URL as t };
