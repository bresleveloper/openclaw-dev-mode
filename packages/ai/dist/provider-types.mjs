import { PROVIDER_STATE_SCOPE, PROVIDER_STATE_SOURCE } from "./internal/session-resources.mjs";
// packages/ai/src/provider-types.ts
const PROVIDER_CONTEXT_HANDOFF = Symbol("providerContextHandoff");
const PROVIDER_MODEL_INPUT = Symbol("providerModelInput");
const PROVIDER_DEFERRED_TOOL_NAMES = Symbol("providerDeferredToolNames");
const NATIVE_HISTORICAL_TOOL_CALL = Symbol("nativeHistoricalToolCall");
function isMediaUserMessage(message) {
	return message.role === "user" && !message.runtimeContextCarrier && !message.runtimeContext && !message.operatorMessage;
}
const mediaByApi = /* @__PURE__ */ new Map([
	["openai-responses", { audio: "responses" }],
	["openai-chatgpt-responses", { audio: "responses" }],
	["openclaw-openai-chatgpt-responses-transport", { audio: "responses" }],
	["openclaw-openai-responses-transport", { audio: "responses" }],
	["azure-openai-responses", { audio: "responses" }],
	["openclaw-azure-openai-responses-transport", { audio: "responses" }],
	["openai-completions", {
		audio: "blocks",
		video: "configured"
	}],
	["google-generative-ai", { audio: "blocks" }],
	["openclaw-google-generative-ai-transport", { audio: "blocks" }],
	["google-vertex", { audio: "blocks" }],
	["google-interactions", {
		audio: "blocks",
		video: "declared"
	}],
	["mistral-conversations", { audio: "blocks" }]
]);
function transportMedia(api) {
	return api ? mediaByApi.get(api) : void 0;
}
function acceptsAudioBlocks(api) {
	return transportMedia(api)?.audio !== void 0;
}
async function resolveProviderContext(context, options) {
	return options?.[PROVIDER_CONTEXT_HANDOFF]?.() ?? context;
}
export { NATIVE_HISTORICAL_TOOL_CALL, PROVIDER_CONTEXT_HANDOFF, PROVIDER_DEFERRED_TOOL_NAMES, PROVIDER_MODEL_INPUT, PROVIDER_STATE_SCOPE, PROVIDER_STATE_SOURCE, acceptsAudioBlocks, isMediaUserMessage, resolveProviderContext, transportMedia };
