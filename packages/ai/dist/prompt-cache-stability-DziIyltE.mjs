import { r as normalizeLowercaseStringOrEmpty } from "./string-coerce-D3Lb6m8f.mjs";
import { t as sanitizeSurrogates } from "./sanitize-unicode-BLMKjmov.mjs";
// packages/ai/src/utils/prompt-cache-stability.ts
const TOOL_CHOICE_CACHE_NEUTRAL = {
	"openai-responses": true,
	"anthropic-messages": true
};
function isToolChoiceCacheNeutral(api) {
	return TOOL_CHOICE_CACHE_NEUTRAL[api] === true;
}
function sortPromptCacheToolsByName(tools) {
	const compareText = (left, right) => {
		const leftText = left ?? "";
		const rightText = right ?? "";
		return leftText < rightText ? -1 : leftText > rightText ? 1 : 0;
	};
	return tools.toSorted((left, right) => compareText(left.wireName ?? left.name, right.wireName ?? right.name) || compareText(left.description, right.description));
}
function normalizeStructuredPromptSection(text) {
	return sanitizeSurrogates(text).replace(/\r\n?/g, "\n").replace(/[ \t]+$/gm, "").trim();
}
function normalizePromptCapabilityIds(capabilities) {
	const seen = /* @__PURE__ */ new Set();
	for (const capability of capabilities) {
		const value = normalizeLowercaseStringOrEmpty(normalizeStructuredPromptSection(capability));
		if (value) seen.add(value);
	}
	return [...seen].toSorted((left, right) => left.localeCompare(right));
}
export { sortPromptCacheToolsByName as i, normalizePromptCapabilityIds as n, normalizeStructuredPromptSection as r, isToolChoiceCacheNeutral as t };
