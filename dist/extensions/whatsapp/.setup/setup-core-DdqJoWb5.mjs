import { defineChannelSetupContract } from "openclaw/plugin-sdk/channel-setup";
import { createPatchedAccountSetupAdapter } from "openclaw/plugin-sdk/setup";
const whatsappSetupAdapter = {
	...createPatchedAccountSetupAdapter({
		channelKey: "whatsapp",
		alwaysUseAccounts: true,
		buildPatch: (input) => input.authDir ? { authDir: input.authDir } : {}
	}),
	configPromotion: "preserve-root",
	singleAccountKeysToMove: ["authDir"]
};
const whatsappSetupContract = defineChannelSetupContract({
	fields: { authDir: {
		kind: "string",
		cli: {
			flags: "--auth-dir <path>",
			description: "WhatsApp auth directory override"
		}
	} },
	legacyAdapter: whatsappSetupAdapter
});
export { whatsappSetupContract as n, whatsappSetupAdapter as t };
