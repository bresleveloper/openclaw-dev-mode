import { l as resolveGoogleChatAccount } from "./channel-base-DjVHuLDF.mjs";
import { g as normalizeGoogleChatTarget, h as isGoogleChatUserTarget } from "./channel.adapters-BBdtH-mi.mjs";
import { createChannelApprovalAuth } from "openclaw/plugin-sdk/approval-auth-runtime";
import { normalizeLowercaseStringOrEmpty } from "openclaw/plugin-sdk/string-coerce-runtime";
// extensions/googlechat/src/approval-auth.ts
function normalizeGoogleChatApproverId(value) {
	const normalized = normalizeGoogleChatTarget(String(value));
	if (!normalized || !isGoogleChatUserTarget(normalized)) return;
	const suffix = normalizeLowercaseStringOrEmpty(normalized.slice(6));
	if (!suffix || suffix.includes("@")) return;
	return `users/${suffix}`;
}
function resolveGoogleChatDirectTarget(params) {
	const to = normalizeGoogleChatApproverId(params.senderId);
	return to ? {
		kind: "direct",
		to
	} : void 0;
}
const googleChatApproval = createChannelApprovalAuth({
	channelLabel: "Google Chat",
	resolveInputs: ({ cfg, accountId }) => {
		const account = resolveGoogleChatAccount({
			cfg,
			accountId
		}).config;
		return {
			allowFrom: account.allowFrom,
			defaultTo: account.defaultTo
		};
	},
	normalizeApprover: normalizeGoogleChatApproverId
});
const getGoogleChatApprovalApprovers = googleChatApproval.resolveApprovers;
const googleChatApprovalAuth = googleChatApproval.approvalAuth;
export { googleChatApprovalAuth as n, resolveGoogleChatDirectTarget as r, getGoogleChatApprovalApprovers as t };
