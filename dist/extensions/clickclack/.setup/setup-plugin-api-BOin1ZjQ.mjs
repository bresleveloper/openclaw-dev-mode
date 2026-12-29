import { d as clickClackSecurity, l as clickClackConfigAdapter, n as clickClackSetupContract, s as clickClackConfigSchema, t as clickClackSetupWizard, u as clickClackMeta } from "./setup-surface-BYymqBgN.mjs";
// extensions/clickclack/src/channel.setup.ts
const clickClackSetupPlugin = {
	id: "clickclack",
	meta: clickClackMeta,
	capabilities: {
		chatTypes: ["direct", "group"],
		threads: true,
		blockStreaming: true
	},
	reload: { configPrefixes: ["channels.clickclack"] },
	configSchema: clickClackConfigSchema,
	config: clickClackConfigAdapter,
	security: clickClackSecurity,
	setupContract: clickClackSetupContract,
	setupWizard: clickClackSetupWizard
};
export { clickClackSetupPlugin as t };
