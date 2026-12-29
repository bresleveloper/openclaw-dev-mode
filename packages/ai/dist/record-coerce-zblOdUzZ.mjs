// packages/normalization-core/src/record-coerce.ts
function isRecord(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}
function isStringArray(value) {
	return Array.isArray(value) && value.every((entry) => typeof entry === "string");
}
function asRecord(value) {
	return asOptionalObjectRecord(value) ?? {};
}
function readStringField(record, key) {
	const value = record?.[key];
	return typeof value === "string" ? value : void 0;
}
function asOptionalRecord(value) {
	return isRecord(value) ? value : void 0;
}
function asNonArrayRecord(value) {
	return asOptionalRecord(value) ?? {};
}
function asNullableRecord(value) {
	return isRecord(value) ? value : null;
}
function asOptionalObjectRecord(value) {
	return value && typeof value === "object" ? value : void 0;
}
export { asRecord as a, readStringField as c, asOptionalRecord as i, asNullableRecord as n, isRecord as o, asOptionalObjectRecord as r, isStringArray as s, asNonArrayRecord as t };
