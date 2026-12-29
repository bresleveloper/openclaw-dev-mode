import { f as signalSetupContract, n as createSignalPluginBase, r as signalSetupWizard } from "./channel-5FKXTpq4.mjs";
import "./accounts-aBZbC2Oi.mjs";
import "./identity-slNKMRNm.mjs";
import "./install-signal-cli-Cy-Fic0i.mjs";
import "./monitor-Bcktg2Fp.mjs";
import "./probe-Dx6eFspq.mjs";
import "./send-BiB536He.mjs";
// extensions/signal/src/channel.setup.ts
const signalSetupPlugin = createSignalPluginBase({
	setupWizard: signalSetupWizard,
	setupContract: signalSetupContract
});
export { signalSetupPlugin as t };
