import { t as createCodexWebSearchProviderBase } from "./.setup/web-search-provider.shared-DyiOz__F.mjs";
// extensions/codex/web-search-contract-api.ts
function createCodexWebSearchProvider() {
	return {
		...createCodexWebSearchProviderBase(),
		createTool: () => null
	};
}
export { createCodexWebSearchProvider };
