import { t as __exportAll } from "./rolldown-runtime-nwUcYXjP.mjs";
import { createLazyRuntimeModule } from "openclaw/plugin-sdk/lazy-runtime";
import { AgentHarnessPreflightError } from "openclaw/plugin-sdk/agent-harness-registration";
import { createPluginRuntimeStore } from "openclaw/plugin-sdk/runtime-store";
// extensions/codex/src/app-server/binding-connection.ts
var binding_connection_exports = /* @__PURE__ */ __exportAll({
	assertCodexSessionRuntimeOwnership: () => assertCodexSessionRuntimeOwnership,
	codexBindingConnectionSelection: () => codexBindingConnectionSelection,
	requireCodexSupervisionModelSelection: () => requireCodexSupervisionModelSelection,
	resolveCodexBindingAppServerConnection: () => resolveCodexBindingAppServerConnection,
	setCodexCatalogConnectionHomeResolver: () => setCodexCatalogConnectionHomeResolver
});
const loadBindingConnectionRuntime = createLazyRuntimeModule(() => import("./binding-connection.runtime-sQzlIO5y.mjs"));
const catalogHomes = createPluginRuntimeStore({
	key: "codex:catalog-home-resolver",
	errorMessage: "Codex catalog homes are unavailable"
});
const setCodexCatalogConnectionHomeResolver = catalogHomes.setRuntime;
function codexBindingConnectionSelection(binding) {
	return binding ? [
		binding.threadId,
		binding.cwd.trim(),
		binding.connectionScope,
		binding.pendingSupervisionBranch?.connectionFingerprint ?? binding.appServerRuntimeFingerprint,
		binding.authProfileId,
		binding.preserveNativeModel === true
	] : void 0;
}
function assertCodexSessionRuntimeOwnership(binding, expected) {
	if (!expected) return;
	const auth = binding?.connectionScope === "supervision" ? "native" : "host";
	const hostModelChanged = expected.auth === "host" && (!expected.modelRef || binding?.model !== expected.modelRef.model || binding?.modelProvider !== expected.modelRef.provider);
	if (binding?.preserveNativeModel !== true || auth !== expected.auth || hostModelChanged) throw new AgentHarnessPreflightError("Codex native session ownership is missing or changed. Reattach the original native session or create a new chat with a concrete model; no replacement thread was started.");
}
function requireCodexSupervisionModelSelection(binding) {
	const model = binding.model?.trim();
	const modelProvider = binding.modelProvider?.trim();
	if (binding.connectionScope !== "supervision" || !model || !modelProvider) throw new Error("Codex supervised binding is missing its native model and provider; refusing request selection");
	return {
		model,
		modelProvider
	};
}
async function resolveCodexBindingAppServerConnection(params) {
	return (await loadBindingConnectionRuntime()).resolveCodexBindingAppServerConnection(params, catalogHomes.tryGetRuntime());
}
export { setCodexCatalogConnectionHomeResolver as a, resolveCodexBindingAppServerConnection as i, binding_connection_exports as n, requireCodexSupervisionModelSelection as r, assertCodexSessionRuntimeOwnership as t };
