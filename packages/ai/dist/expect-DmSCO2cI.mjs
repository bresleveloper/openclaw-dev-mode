// packages/normalization-core/src/expect.ts
function expectDefined(value, context) {
	if (value === null || value === void 0) throw new Error("expected " + context + " to be defined");
	return value;
}
export { expectDefined as t };
