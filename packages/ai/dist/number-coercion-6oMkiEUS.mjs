import { o as normalizeOptionalString } from "./string-coerce-D3Lb6m8f.mjs";
// packages/normalization-core/src/number-coercion.ts
function asFiniteNumber(value) {
	return typeof value === "number" && Number.isFinite(value) ? value : void 0;
}
function asPositiveFiniteNumber(value) {
	const number = asFiniteNumber(value);
	return number && number > 0 ? number : void 0;
}
function floorPositiveFiniteNumber(value) {
	const number = asPositiveFiniteNumber(value);
	return number === void 0 ? void 0 : Math.floor(number);
}
function asNonNegativeFiniteNumber(value) {
	const number = asFiniteNumber(value);
	return number && number < 0 ? void 0 : number;
}
function parseStrictInteger(value) {
	if (typeof value === "number") return Number.isSafeInteger(value) ? value : void 0;
	const normalized = normalizeOptionalString(value);
	if (!normalized || !/^[+-]?\d+$/.test(normalized)) return;
	const parsed = Number(normalized);
	return Number.isSafeInteger(parsed) ? parsed : void 0;
}
function parseStrictFiniteNumber(value) {
	if (typeof value === "number") return asFiniteNumber(value);
	const normalized = normalizeOptionalString(value);
	if (!normalized || !/^[+-]?(?:(?:\d+\.?\d*)|(?:\.\d+))(?:e[+-]?\d+)?$/i.test(normalized)) return;
	return asFiniteNumber(Number(normalized));
}
function asNonNegativeInteger(value) {
	return typeof value === "number" && Number.isInteger(value) && value >= 0 ? value : void 0;
}
const MAX_TIMER_TIMEOUT_MS = 2147e6;
function clampTimerTimeoutMs(valueMs, minMs = 1) {
	const value = asFiniteNumber(valueMs);
	if (value === void 0) return;
	return Math.min(Math.max(Math.floor(value), Math.max(1, Math.floor(minMs))), MAX_TIMER_TIMEOUT_MS);
}
function clampPositiveTimerTimeoutMs(valueMs) {
	const value = asFiniteNumber(valueMs);
	if (value === void 0 || value <= 0) return;
	return clampTimerTimeoutMs(value);
}
function parseStrictPositiveInteger(value) {
	const parsed = parseStrictInteger(value);
	return parsed !== void 0 && parsed > 0 ? parsed : void 0;
}
export { clampPositiveTimerTimeoutMs as a, parseStrictFiniteNumber as c, asPositiveFiniteNumber as i, parseStrictPositiveInteger as l, asNonNegativeFiniteNumber as n, clampTimerTimeoutMs as o, asNonNegativeInteger as r, floorPositiveFiniteNumber as s, asFiniteNumber as t };
