import { l as resolveWhatsAppCommandOwnerKey } from "./normalize-target-BxCHhEuZ.mjs";
// extensions/whatsapp/src/command-policy.ts
const whatsappCommandPolicy = {
	enforceOwnerForCommands: true,
	preferSenderE164ForCommands: true,
	resolveOwnerComparisonKey: resolveWhatsAppCommandOwnerKey,
	skipWhenConfigEmpty: true
};
export { whatsappCommandPolicy as t };
