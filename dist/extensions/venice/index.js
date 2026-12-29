import { a as openclaw_plugin_default, i as VENICE_MODEL_DISCOVERY_OPTIONS, t as VENICE_BASE_URL } from "./.setup/models-DQIzID3l.mjs";
import { applyVeniceConfig } from "./onboard.js";
import { buildStaticVeniceProvider } from "./provider-catalog.js";
import { resolveModelProfileClasses } from "./provider-policy-api.js";
import { createVeniceStreamWrapper } from "./stream.js";
import { defineSingleProviderPluginEntry } from "openclaw/plugin-sdk/provider-entry";
import { applyModelCompatPatch } from "openclaw/plugin-sdk/provider-model-shared";
import { buildUsageErrorSnapshot, buildUsageHttpErrorSnapshot, parseProviderUsageNonNegativeNumber, resolveProviderUsageApiKeyAuth } from "openclaw/plugin-sdk/provider-usage";
import { normalizeLowercaseStringOrEmpty } from "openclaw/plugin-sdk/string-coerce-runtime";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
		key = keys[i];
		if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
			get: ((k) => from[k]).bind(null, key),
			enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
		});
	}
	return to;
};
var __reExport = (target, mod, secondTarget) => (__copyProps(target, mod, "default"), secondTarget && __copyProps(secondTarget, mod, "default"));
// packages/ai/src/providers/google-vertex-endpoint.ts
const fixedHosts = /* @__PURE__ */ new Map([
	["global", "aiplatform.googleapis.com"],
	["us", "aiplatform.us.rep.googleapis.com"],
	["eu", "aiplatform.eu.rep.googleapis.com"]
]);
const regionalSuffix = "-aiplatform.googleapis.com";
new Set(fixedHosts.values());
function resolveGoogleVertexOrigin(region) {
	return "https://" + (fixedHosts.get(region) ?? region + regionalSuffix);
}
// \0openclaw:bundled-sdk:openclaw/plugin-sdk/provider-http
var provider_http_exports = /* @__PURE__ */ __exportAll({ resolveGoogleVertexOrigin: () => resolveGoogleVertexOrigin });
import * as import_openclaw_plugin_sdk_provider_http from "openclaw/plugin-sdk/provider-http";
__reExport(provider_http_exports, import_openclaw_plugin_sdk_provider_http);
// extensions/venice/index.ts
const PROVIDER_ID = "venice";
const VENICE_BALANCE_URL = "https://api.venice.ai/api/v1/billing/balance";
const VENICE_USAGE_RESPONSE_MAX_BYTES = 1048576;
const XAI_UNSUPPORTED_SCHEMA_KEYWORDS = [
	"minLength",
	"maxLength",
	"minItems",
	"maxItems",
	"minContains",
	"maxContains"
];
var venice_default = defineSingleProviderPluginEntry({
	id: PROVIDER_ID,
	name: "Venice Provider",
	description: "Bundled Venice provider plugin",
	manifest: openclaw_plugin_default,
	provider: {
		label: "Venice",
		docsPath: "/providers/venice",
		manifestAuth: {
			applyConfig: applyVeniceConfig,
			noteMessage: [
				"Venice AI provides privacy-focused inference with uncensored models.",
				"Get your API key at: https://venice.ai/settings/api",
				"Supports 'private' (fully private) and 'anonymized' (proxy) modes."
			].join("\n"),
			noteTitle: "Venice AI"
		},
		catalog: {
			discoveryMode: "strict",
			buildProvider: buildStaticVeniceProvider,
			liveModelDiscovery: VENICE_MODEL_DISCOVERY_OPTIONS
		},
		resolveModelProfileClasses,
		normalizeResolvedModel: ({ modelId, model }) => {
			const normalized = normalizeLowercaseStringOrEmpty(modelId).includes("grok") ? applyModelCompatPatch(model, {
				toolSchemaProfile: "xai",
				unsupportedToolSchemaKeywords: [...XAI_UNSUPPORTED_SCHEMA_KEYWORDS],
				toolCallArgumentsEncoding: "html-entities"
			}) : model;
			return model.api === "openai-completions" && model.baseUrl?.trim().replace(/\/+$/u, "") === VENICE_BASE_URL ? applyModelCompatPatch(normalized, {
				supportsPromptCacheKey: model.compat?.supportsPromptCacheKey ?? true,
				supportsLongCacheRetention: model.compat?.supportsLongCacheRetention ?? false
			}) : normalized;
		},
		wrapStreamFn: (ctx) => createVeniceStreamWrapper(ctx.streamFn),
		resolveUsageAuth: (ctx) => resolveProviderUsageApiKeyAuth(ctx, [ctx.env.VENICE_API_KEY]),
		fetchUsageSnapshot: async (ctx) => {
			let response;
			try {
				response = await ctx.fetchFn(VENICE_BALANCE_URL, {
					headers: {
						Accept: "application/json",
						Authorization: `Bearer ${ctx.token}`
					},
					signal: AbortSignal.timeout(ctx.timeoutMs)
				});
			} catch {
				return buildUsageErrorSnapshot("venice", "Usage unavailable");
			}
			if (!response.ok) {
				await response.body?.cancel().catch(() => void 0);
				return buildUsageHttpErrorSnapshot({
					provider: "venice",
					status: response.status
				});
			}
			let data;
			try {
				data = await (0, provider_http_exports.readProviderJsonObjectResponse)(response, "Venice usage", {
					maxBytes: VENICE_USAGE_RESPONSE_MAX_BYTES,
					chunkTimeoutMs: ctx.timeoutMs,
					onIdleTimeout: ({ chunkTimeoutMs }) => /* @__PURE__ */ new Error(`Venice usage response stalled for ${chunkTimeoutMs}ms`)
				});
			} catch {
				return buildUsageErrorSnapshot("venice", "Malformed usage response");
			}
			const diem = parseProviderUsageNonNegativeNumber(data.balances?.diem);
			const usd = parseProviderUsageNonNegativeNumber(data.balances?.usd);
			const allocation = parseProviderUsageNonNegativeNumber(data.diemEpochAllocation);
			const windows = [];
			if (diem !== void 0 && allocation !== void 0 && allocation > 0) windows.push({
				label: "DIEM epoch",
				usedPercent: Math.min(100, Math.max(0, (allocation - diem) / allocation * 100))
			});
			const billing = [];
			if (diem !== void 0) billing.push({
				type: "balance",
				label: "DIEM balance",
				amount: diem,
				unit: "DIEM"
			});
			if (usd !== void 0) billing.push({
				type: "balance",
				label: "USD balance",
				amount: usd,
				unit: "USD"
			});
			if (diem !== void 0 && allocation !== void 0 && allocation > 0) billing.push({
				type: "budget",
				label: "DIEM epoch",
				used: Math.max(0, allocation - diem),
				limit: allocation,
				unit: "DIEM",
				period: "epoch"
			});
			const consumptionCurrency = typeof data.consumptionCurrency === "string" ? data.consumptionCurrency.trim().toUpperCase() : "";
			return {
				provider: "venice",
				displayName: "Venice",
				windows,
				...billing.length > 0 ? { billing } : {},
				...consumptionCurrency ? { plan: `${consumptionCurrency} billing` } : {},
				...data.canConsume === false ? { summary: "API consumption unavailable" } : {}
			};
		}
	}
});
export { venice_default as default };
