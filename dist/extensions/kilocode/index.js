import { applyKilocodeConfig } from "./onboard.js";
import { f as openclaw_plugin_default, s as KILOCODE_DEFAULT_MODEL_REF } from "./.setup/provider-models-CqKvTuLU.mjs";
import { buildKilocodeProvider, buildKilocodeProviderWithDiscovery } from "./provider-catalog.js";
import { clampThinkingLevel, resolveOpenAIRequestReasoning } from "openclaw/plugin-sdk/llm";
import { readConfiguredProviderCatalogEntries } from "openclaw/plugin-sdk/provider-catalog-shared";
import { defineSingleProviderPluginEntry } from "openclaw/plugin-sdk/provider-entry";
import { buildProviderReplayFamilyHooks, isProxyReasoningUnsupportedModelHint } from "openclaw/plugin-sdk/provider-model-shared";
import { wrapProviderPayloadHook } from "openclaw/plugin-sdk/provider-stream-shared";
import { asOptionalRecord, normalizeOptionalLowercaseString } from "openclaw/plugin-sdk/string-coerce-runtime";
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
// extensions/kilocode/index.ts
const PROVIDER_ID = "kilocode";
function finishKilocodePayload(value, fallbackPayload, injected) {
	const payload = asOptionalRecord(value) ?? fallbackPayload;
	if (injected && payload?.reasoning_effort !== void 0 && payload.reasoning === injected.target && injected.target.effort === injected.effort) {
		delete injected.target.effort;
		if (!Object.keys(injected.target).length) delete payload.reasoning;
	}
	if (typeof payload?.stop === "string") payload.stop = [payload.stop];
	return value;
}
function wrapKilocodeStream(ctx) {
	if (normalizeOptionalLowercaseString(ctx.provider) !== PROVIDER_ID || !ctx.streamFn) return;
	const underlying = ctx.streamFn;
	const skipEffort = ctx.modelId === "kilo-auto/balanced" || isProxyReasoningUnsupportedModelHint(ctx.modelId);
	return (model, context, options) => {
		const headers = (0, provider_http_exports.resolveProviderRequestHeaders)({
			provider: model.provider,
			api: model.api,
			baseUrl: model.baseUrl,
			capability: "llm",
			transport: "stream",
			callerHeaders: options?.headers,
			defaultHeaders: { "X-KILOCODE-FEATURE": process.env.KILOCODE_FEATURE?.trim() || "openclaw" },
			precedence: "defaults-win"
		});
		const compat = asOptionalRecord(model.compat);
		const level = options?.reasoning ?? ctx.thinkingLevel;
		const direct = typeof asOptionalRecord(options)?.reasoningEffort === "string";
		let injected;
		return underlying(model, context, {
			...options,
			headers,
			onPayload: wrapProviderPayloadHook(options?.onPayload, (payload, result) => finishKilocodePayload(result, asOptionalRecord(payload), injected), (payload) => {
				injected = void 0;
				const body = asOptionalRecord(payload);
				if (!body) return;
				const scalar = body.reasoning_effort;
				delete body.reasoning_effort;
				const nested = asOptionalRecord(body.reasoning);
				if (skipEffort || !model.reasoning || compat?.supportsReasoningEffort === false || body.reasoning !== void 0 && (!nested || "max_tokens" in nested || "effort" in nested)) return;
				let effort = scalar;
				if (!direct) {
					if (!level || options?.reasoning !== void 0 && scalar === void 0) return;
					if (options?.reasoning === void 0 || scalar !== level) {
						const requested = clampThinkingLevel(model, level === "adaptive" ? "medium" : level);
						effort = resolveOpenAIRequestReasoning(model, requested).effort;
					}
				}
				if (typeof effort === "string") {
					const target = {
						...nested,
						effort
					};
					body.reasoning = target;
					injected = {
						target,
						effort
					};
				}
			})
		});
	};
}
var kilocode_default = defineSingleProviderPluginEntry({
	id: PROVIDER_ID,
	name: "Kilo Gateway Provider",
	description: "Bundled Kilo Gateway provider plugin",
	manifest: openclaw_plugin_default,
	provider: {
		label: "Kilo Gateway",
		docsPath: "/providers/kilocode",
		manifestAuth: {
			defaultModel: KILOCODE_DEFAULT_MODEL_REF,
			applyConfig: applyKilocodeConfig
		},
		catalog: {
			discoveryMode: "strict",
			buildProvider: () => buildKilocodeProviderWithDiscovery({ discoveryMode: "strict" }),
			buildStaticProvider: buildKilocodeProvider
		},
		augmentModelCatalog: ({ config }) => readConfiguredProviderCatalogEntries({
			config,
			providerId: PROVIDER_ID
		}),
		...buildProviderReplayFamilyHooks({ family: "passthrough-gemini" }),
		wrapStreamFn: wrapKilocodeStream,
		wrapSimpleCompletionStreamFn: wrapKilocodeStream,
		isCacheTtlEligible: (ctx) => ctx.modelId.startsWith("anthropic/")
	}
});
export { kilocode_default as default };
