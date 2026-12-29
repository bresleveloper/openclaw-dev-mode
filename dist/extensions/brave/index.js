import { t as createBraveWebSearchProvider } from "./.setup/brave-web-search-provider-C5vTV2qo.mjs";
import { definePluginEntry } from "openclaw/plugin-sdk/plugin-entry";
// extensions/brave/index.ts
var brave_default = definePluginEntry({
	id: "brave",
	name: "Brave Plugin",
	description: "Bundled Brave plugin",
	register(api) {
		api.registerWebSearchProvider(createBraveWebSearchProvider());
	}
});
export { brave_default as default };
