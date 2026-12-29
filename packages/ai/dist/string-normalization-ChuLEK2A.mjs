import { o as normalizeOptionalString } from "./string-coerce-D3Lb6m8f.mjs";
// packages/normalization-core/src/string-normalization.ts
function filterStringEntries(value) {
	return Array.isArray(value) ? value.filter((entry) => typeof entry === "string") : [];
}
function normalizeStringEntries(list) {
	return (list ?? []).map((entry) => String(entry).trim()).filter(Boolean);
}
function uniqueValues(values) {
	return [...new Set(values)];
}
function uniqueStrings(values) {
	return uniqueValues(values);
}
function normalizeTrimmedStringList(value) {
	if (!Array.isArray(value)) return [];
	return value.flatMap((entry) => {
		const normalized = normalizeOptionalString(entry);
		return normalized ? [normalized] : [];
	});
}
function normalizeUniqueTrimmedStringList(value) {
	return uniqueStrings(normalizeTrimmedStringList(value));
}
export { uniqueValues as i, normalizeStringEntries as n, normalizeUniqueTrimmedStringList as r, filterStringEntries as t };
