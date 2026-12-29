import { t as openclaw_plugin_default } from "./.setup/openclaw.plugin-Dlju5H9I.mjs";
import { defineSingleProviderPluginEntry } from "openclaw/plugin-sdk/provider-entry";
import { createPayloadPatchStreamWrapper } from "openclaw/plugin-sdk/provider-stream-shared";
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
// extensions/groq/index.ts
const DEFAULT_GROQ_AUDIO_BASE_URL = "https://api.groq.com/openai/v1";
const DEFAULT_GROQ_AUDIO_MODEL = "whisper-large-v3-turbo";
function wrapGroqParsedReasoning(streamFn) {
	return createPayloadPatchStreamWrapper(streamFn, ({ model, payload }) => {
		if (model.id.startsWith("qwen/") && model.reasoning && payload.reasoning_effort !== "none") payload.reasoning_format = "parsed";
	});
}
var groq_default = defineSingleProviderPluginEntry({
	id: "groq",
	name: "Groq Provider",
	description: "Bundled Groq provider plugin",
	manifest: openclaw_plugin_default,
	provider: {
		label: "Groq",
		docsPath: "/providers/groq",
		catalog: {
			liveModelDiscovery: true,
			discoveryMode: "strict"
		},
		resolveRequestOutputTokens: (_model, _options, transportLimit) => transportLimit,
		wrapStreamFn: (ctx) => wrapGroqParsedReasoning(ctx.streamFn),
		wrapSimpleCompletionStreamFn: (ctx) => wrapGroqParsedReasoning(ctx.streamFn)
	},
	register(api) {
		api.registerMediaUnderstandingProvider({
			id: "groq",
			capabilities: ["audio"],
			defaultModels: { audio: DEFAULT_GROQ_AUDIO_MODEL },
			autoPriority: { audio: 20 },
			transcribeAudio: (req) => (0, provider_http_exports.transcribeOpenAiCompatibleAudio)({
				...req,
				defaultBaseUrl: DEFAULT_GROQ_AUDIO_BASE_URL,
				defaultModel: DEFAULT_GROQ_AUDIO_MODEL
			})
		});
	}
});
export { groq_default as default };
