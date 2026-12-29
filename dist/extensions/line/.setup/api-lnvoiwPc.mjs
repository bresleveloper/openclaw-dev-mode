import { S as lineChannelPluginCommon } from "./channel-DW4qf8B0.mjs";
import { r as lineSetupContract, t as lineSetupWizard } from "./setup-surface-bWAW66FK.mjs";
// extensions/line/src/channel.setup.ts
const lineSetupPlugin = {
	id: "line",
	...lineChannelPluginCommon,
	setupWizard: lineSetupWizard,
	setupContract: lineSetupContract
};
export { lineSetupPlugin as t };
