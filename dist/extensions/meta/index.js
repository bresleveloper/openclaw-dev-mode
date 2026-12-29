import { runMuseLogin } from "./muse-login.js";
import { applyMetaConnectionConfig } from "./onboard.js";
import { a as openclaw_plugin_default, n as META_MODEL_CATALOG } from "./.setup/provider-catalog-BD6XFdPu.mjs";
import { wrapMetaProviderStream } from "./stream.js";
import { resolveOpenAIReasoningEffortMapping } from "openclaw/plugin-sdk/llm";
import { defineSingleProviderPluginEntry } from "openclaw/plugin-sdk/provider-entry";
import { buildProviderReplayFamilyHooks } from "openclaw/plugin-sdk/provider-model-shared";
// extensions/meta/model-profiles/embedded-max-capable.generated.ts
const META_EMBEDDED_MAX_CAPABLE_DEFAULT_THINKING_LEVELS = /* @__PURE__ */ new Map([["muse-spark-1.3", "high"], ["muse-wonder-1.0", "high"]]);
// extensions/meta/model-profiles/embedded-spark-standard.generated.ts
const META_EMBEDDED_SPARK_STANDARD_DEFAULT_THINKING_LEVELS = /* @__PURE__ */ new Map([
	["muse-spark-1.3-contributor", "high"],
	["muse-spark-1.2", "high"],
	["muse-spark-1.2-contributor", "high"],
	["muse-spark-1.1", "high"]
]);
// extensions/meta/index.ts
const META_REASONING_MODELS = new Map(META_MODEL_CATALOG.filter((model) => model.reasoning).map((model) => [model.id.toLowerCase(), model]));
const META_THINKING_PROFILE = {
	levels: [
		"off",
		"minimal",
		"low",
		"medium",
		"high",
		"xhigh"
	].map((id) => ({ id })),
	defaultLevel: "high"
};
const META_MAX_THINKING_PROFILE = {
	...META_THINKING_PROFILE,
	levels: [...META_THINKING_PROFILE.levels, { id: "max" }]
};
const PROVIDER_ID = "meta";
var meta_default = defineSingleProviderPluginEntry({
	id: PROVIDER_ID,
	name: "Meta Provider",
	description: "Meta provider plugin",
	manifest: openclaw_plugin_default,
	provider: {
		label: "Meta",
		docsPath: "/providers/meta",
		manifestAuth: {
			applyConfig: applyMetaConnectionConfig,
			noteMessage: "Meta provides Responses API inference.",
			noteTitle: "Meta"
		},
		extraAuth: [{
			id: "muse-code",
			label: "Muse Code",
			kind: "device_code",
			starterModel: "meta/muse-spark-1.3",
			run: runMuseLogin
		}],
		catalog: {
			discoveryMode: "strict",
			liveModelDiscovery: true
		},
		...buildProviderReplayFamilyHooks({ family: "openai-compatible" }),
		wrapSimpleCompletionStreamFn: wrapMetaProviderStream,
		wrapStreamFn: wrapMetaProviderStream,
		resolveThinkingProfile: (context) => {
			const catalogModel = META_REASONING_MODELS.get(context.modelId.toLowerCase());
			if (!(context.reasoning ?? catalogModel?.reasoning)) return;
			const efforts = context.compat?.supportedReasoningEfforts ?? catalogModel?.compat.supportedReasoningEfforts;
			const profile = context.thinkingLevelMap?.max !== null && efforts?.includes("max") ? META_MAX_THINKING_PROFILE : META_THINKING_PROFILE;
			const embeddedDefault = context.agentRuntime === "openclaw" && context.provider === PROVIDER_ID && context.compat?.supportsReasoningEffort !== false && (!context.api || context.api === "openai-responses") && (context.params?.canonicalModelId === void 0 || context.params.canonicalModelId === context.modelId) ? META_EMBEDDED_SPARK_STANDARD_DEFAULT_THINKING_LEVELS.get(context.modelId) ?? META_EMBEDDED_MAX_CAPABLE_DEFAULT_THINKING_LEVELS.get(context.modelId) : void 0;
			const fallback = embeddedDefault === void 0 ? profile : {
				...profile,
				defaultLevel: embeddedDefault
			};
			const requested = (context.agentRuntime === "muse" || embeddedDefault !== void 0) && context.modelProfileDefaultThinkingLevel !== void 0 ? profile.levels.find(({ id }) => id === context.modelProfileDefaultThinkingLevel)?.id : void 0;
			if (requested === void 0 || context.thinkingLevelMap?.[requested] === null) return fallback;
			const requestedEffort = (embeddedDefault !== void 0 ? resolveOpenAIReasoningEffortMapping(requested, context.compat?.reasoningEffortMap) ?? context.thinkingLevelMap?.[requested] : void 0) ?? (requested === "off" ? catalogModel?.thinkingLevelMap.off : requested);
			return efforts?.some((effort) => effort === requestedEffort) ? {
				...fallback,
				requestedDefaultLevel: requested
			} : fallback;
		}
	}
});
export { meta_default as default };
