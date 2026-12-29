import { i as zalouserSetupContract, t as createZalouserPluginBase } from "./shared-BqkJKkva.mjs";
import { n as zalouserSetupWizard } from "./setup-surface-BmkYeQsT.mjs";
// extensions/zalouser/src/channel.setup.ts
const zalouserSetupPlugin = { ...createZalouserPluginBase({
	setupWizard: zalouserSetupWizard,
	setupContract: zalouserSetupContract
}) };
export { zalouserSetupPlugin as t };
