import { t as __exportAll } from "./rolldown-runtime-nwUcYXjP.mjs";
import { n as defineCodexBuildState } from "./build-state-CqQpNSiP.mjs";
import { c as newerCodexModelListing, s as mergeCodexAudioInputs } from "./models-BIbQ7v7v.mjs";
import { asOptionalRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
// extensions/codex/src/app-server/access-program.ts
var access_program_exports = /* @__PURE__ */ __exportAll({
	CodexAccessProgramUnavailableError: () => CodexAccessProgramUnavailableError,
	readCodexAccessProgramCatalog: () => readCodexAccessProgramCatalog,
	rememberCodexAccessProgramCatalog: () => rememberCodexAccessProgramCatalog,
	resolveCodexCyberAccessProgram: () => resolveCodexCyberAccessProgram
});
var CodexAccessProgramUnavailableError = class extends Error {};
function resolveCodexCyberAccessProgram(params) {
	const configured = params.runtimePlan?.transport.resolveExtraParams().accessPrograms;
	const programs = asOptionalRecord(configured);
	if (configured !== void 0 && (!programs || Object.keys(programs).some((key) => key !== "cyber") || programs.cyber !== void 0 && programs.cyber !== "standard" && programs.cyber !== "daybreak_blue" && programs.cyber !== "daybreak_red")) throw new Error("OpenAI params.accessPrograms must be {} or { cyber: \"standard\" | \"daybreak_blue\" | \"daybreak_red\" }.");
	const program = params.cyberAccessProgram ?? programs?.cyber;
	return program === "daybreak_blue" ? "daybreakBlue" : program === "daybreak_red" ? "daybreakRed" : program === "standard" ? "standard" : void 0;
}
const accessProgramCatalogs = defineCodexBuildState("openclaw.codexAccessProgramCatalogs", () => /* @__PURE__ */ new WeakMap())();
function rememberCodexAccessProgramCatalog(client, catalog) {
	if (!catalog.isCurrent() || performance.now() - catalog.listedAt >= 3e5) return;
	const previous = readCodexAccessProgramCatalog(client);
	const newest = !previous || newerCodexModelListing(catalog, previous);
	if (!newest && previous.account !== catalog.account) return;
	const audioInputs = mergeCodexAudioInputs(catalog, catalog.models, previous?.account === catalog.account ? previous.audioInputs : void 0);
	accessProgramCatalogs.set(client, {
		...newest ? catalog : previous,
		audioInputs
	});
}
function readCodexAccessProgramCatalog(client) {
	const catalog = accessProgramCatalogs.get(client);
	return catalog?.isCurrent() && performance.now() - catalog.listedAt < 3e5 ? catalog : void 0;
}
export { resolveCodexCyberAccessProgram as a, rememberCodexAccessProgramCatalog as i, access_program_exports as n, readCodexAccessProgramCatalog as r, CodexAccessProgramUnavailableError as t };
