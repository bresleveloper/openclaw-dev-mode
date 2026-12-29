// packages/llm-core/src/types.ts
const PROVIDER_POST_DISPATCH_AMBIGUITY_ERROR_CODE = "PROVIDER_POST_DISPATCH_AMBIGUITY";
const PROVIDER_FAILURE_WITH_OUTPUT_ERROR_CODE = "PROVIDER_FAILURE_WITH_OUTPUT";
const REPETITIVE_OUTPUT_ERROR_CODE = "openclaw_repetitive_output";
const DEGENERATE_OUTPUT_ERROR_CODE = "degenerate_output";
const MALFORMED_TOOL_CALL_ARGUMENTS_ERROR_CODE = "malformed_tool_call_arguments";
const OVERSIZED_TOOL_CALL_ARGUMENTS_ERROR_CODE = "oversized_tool_call_arguments";
const DEFAULT_MISSING_TOOL_RESULT_TEXT = "Tool call interrupted before a result was recorded; its outcome is unknown. Retry only if the operation is read-only or safe to repeat. If it may have had side effects, verify the current state first instead of repeating it.";
const RUNTIME_CONTEXT_CUSTOM_TYPE = "openclaw.runtime-context";
const RUNTIME_CONTEXT_BEGIN_MARKER = "<<<BEGIN_OPENCLAW_INTERNAL_CONTEXT>>>";
const RUNTIME_CONTEXT_END_MARKER = "<<<END_OPENCLAW_INTERNAL_CONTEXT>>>";
const RUNTIME_CONTEXT_HEADER = "OpenClaw runtime context:";
const RUNTIME_CONTEXT_FOOTER = "End OpenClaw runtime context.";
const ESCAPED_RUNTIME_CONTEXT_FOOTER = "[[RUNTIME_CONTEXT_FOOTER_ESCAPED]]";
function hasLegacyRuntimeContextEnvelope(content) {
	return content.startsWith(`<<<BEGIN_OPENCLAW_INTERNAL_CONTEXT>>>\n`) && content.endsWith(`\n<<<END_OPENCLAW_INTERNAL_CONTEXT>>>`);
}
function escapeRuntimeContextFooter(content) {
	return content.replaceAll(RUNTIME_CONTEXT_FOOTER, ESCAPED_RUNTIME_CONTEXT_FOOTER);
}
function labelRuntimeContextText(content) {
	return `${RUNTIME_CONTEXT_HEADER}\n${escapeRuntimeContextFooter(content)}\n${RUNTIME_CONTEXT_FOOTER}`;
}
function labelRuntimeContextContent(content) {
	if (typeof content === "string") return labelRuntimeContextText(content);
	if (content.length === 0) return [{
		type: "text",
		text: `${RUNTIME_CONTEXT_HEADER}\n${RUNTIME_CONTEXT_FOOTER}`
	}];
	return content.map((block, index) => ({
		...block,
		text: [
			...index === 0 ? [RUNTIME_CONTEXT_HEADER] : [],
			escapeRuntimeContextFooter(block.text),
			...index === content.length - 1 ? [RUNTIME_CONTEXT_FOOTER] : []
		].join("\n")
	}));
}
function runtimeContextContentToText(content) {
	return typeof content === "string" ? content : content.map((block) => block.text).join("\n");
}
function hasRuntimeContextMarker(message) {
	return message.role === "user" && (message.runtimeContext !== void 0 || message.runtimeContextCarrier === true);
}
function isRuntimeContextMessage(message) {
	return (typeof message.content === "string" || Array.isArray(message.content) && message.content.every((part) => typeof part === "object" && part !== null && "type" in part && part.type === "text" && "text" in part && typeof part.text === "string")) && hasRuntimeContextMarker(message);
}
function readRuntimeContextMetadata(message) {
	if (message.runtimeContext !== void 0) return message.runtimeContext;
	return message.runtimeContextCarrierRetained === void 0 ? {} : { retained: message.runtimeContextCarrierRetained };
}
function setRuntimeContextRetention(message, retained) {
	message.runtimeContext = {
		...readRuntimeContextMetadata(message),
		retained
	};
	message.runtimeContextCarrier = true;
	message.runtimeContextCarrierRetained = retained;
}
const dataRanges = Symbol("openclaw.runtimeContextDataRanges");
function getRuntimeContextDataText(message) {
	const { content } = message;
	if (typeof content === "string") return content;
	if (Array.isArray(content) && content.length === 1 && content[0]?.type === "text") {
		const text = content[0].text;
		return typeof text === "string" ? text : void 0;
	}
}
function setRuntimeContextDataRanges(message, ranges) {
	const text = getRuntimeContextDataText(message);
	if (text !== void 0 && ranges.length) message[dataRanges] = {
		text,
		ranges
	};
	else delete message[dataRanges];
}
function getRuntimeContextDataRanges(message) {
	const binding = message[dataRanges];
	return binding && binding.text === getRuntimeContextDataText(message) ? binding.ranges : void 0;
}
export { setRuntimeContextDataRanges as C, runtimeContextContentToText as S, hasRuntimeContextMarker as _, PROVIDER_FAILURE_WITH_OUTPUT_ERROR_CODE as a, labelRuntimeContextText as b, RUNTIME_CONTEXT_BEGIN_MARKER as c, RUNTIME_CONTEXT_FOOTER as d, RUNTIME_CONTEXT_HEADER as f, hasLegacyRuntimeContextEnvelope as g, getRuntimeContextDataText as h, OVERSIZED_TOOL_CALL_ARGUMENTS_ERROR_CODE as i, RUNTIME_CONTEXT_CUSTOM_TYPE as l, getRuntimeContextDataRanges as m, DEGENERATE_OUTPUT_ERROR_CODE as n, PROVIDER_POST_DISPATCH_AMBIGUITY_ERROR_CODE as o, escapeRuntimeContextFooter as p, MALFORMED_TOOL_CALL_ARGUMENTS_ERROR_CODE as r, REPETITIVE_OUTPUT_ERROR_CODE as s, DEFAULT_MISSING_TOOL_RESULT_TEXT as t, RUNTIME_CONTEXT_END_MARKER as u, isRuntimeContextMessage as v, setRuntimeContextRetention as w, readRuntimeContextMetadata as x, labelRuntimeContextContent as y };
