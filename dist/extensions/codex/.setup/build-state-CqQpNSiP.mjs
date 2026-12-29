// extensions/codex/package.json
var version = "2026.12.22";
// extensions/codex/src/build-state.ts
function codexBuildSymbol(name, version$1 = version) {
	return Symbol.for(`${name}@${version$1}`);
}
function defineCodexBuildState(name, create) {
	const key = codexBuildSymbol(name);
	const globalState = globalThis;
	return () => globalState[key] ??= create();
}
export { defineCodexBuildState as n, codexBuildSymbol as t };
