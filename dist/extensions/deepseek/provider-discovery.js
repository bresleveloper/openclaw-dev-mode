import { buildDeepSeekProvider } from "./provider-catalog.js";
// extensions/deepseek/provider-discovery.ts
const deepSeekProviderDiscovery = {
	id: "deepseek",
	label: "DeepSeek",
	docsPath: "/providers/deepseek",
	auth: [],
	staticCatalog: {
		order: "simple",
		run: async (ctx) => ({ provider: buildDeepSeekProvider(ctx.manifestModelDefaults) })
	}
};
export { deepSeekProviderDiscovery as default };
