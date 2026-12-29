// packages/ai/src/utils/sanitize-unicode.ts
function sanitizeSurrogates(text) {
	if (text.isWellFormed()) return text;
	return text.replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g, "");
}
export { sanitizeSurrogates as t };
