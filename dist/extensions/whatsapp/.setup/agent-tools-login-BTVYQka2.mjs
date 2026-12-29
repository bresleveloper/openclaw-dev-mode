import { startWebLoginWithQr, waitForWebLogin } from "../login-qr-runtime.js";
import "../login-qr-api.js";
import { ToolAuthorizationError, optionalPositiveIntegerSchema, readPositiveIntegerParam } from "openclaw/plugin-sdk/channel-actions";
import { asBoolean, asRecord, readNonBlankString } from "openclaw/plugin-sdk/string-coerce-runtime";
import { textResult } from "openclaw/plugin-sdk/tool-results";
import { Type } from "typebox";
// extensions/whatsapp/src/agent-tools-login.ts
const WhatsAppLoginParameters = Type.Object({
	action: Type.Enum(["start", "wait"], { type: "string" }),
	timeoutMs: optionalPositiveIntegerSchema(),
	force: Type.Optional(Type.Boolean()),
	accountId: Type.Optional(Type.String()),
	currentQrDataUrl: Type.Optional(Type.String({
		maxLength: 16384,
		pattern: "^data:image/png;base64,.+$"
	}))
});
var WhatsAppToolInputError = class extends Error {
	constructor(message) {
		super(message);
		this.status = 400;
		this.name = "ToolInputError";
	}
};
const OWNER_ONLY_REFUSAL = "OpenClaw didn’t run WhatsApp login. This turn doesn’t have Gateway owner authority. Ask the Gateway owner to run it. Do not retry whatsapp_login.";
function createWhatsAppLoginTool(context) {
	return {
		label: "WhatsApp Login",
		name: "whatsapp_login",
		description: "Generate a WhatsApp QR code for linking, or wait for the scan to complete. Only the Gateway owner can run it.",
		parameters: WhatsAppLoginParameters,
		execute: async (_toolCallId, args, signal) => {
			if (context.senderIsOwner !== true) throw new ToolAuthorizationError(OWNER_ONLY_REFUSAL);
			const beforeCredentialPersistence = async () => {
				context.assertInvocationCurrent?.();
				if (!signal || signal.aborted) throw new Error("WhatsApp login was stopped. Start a new login to retry.");
			};
			const renderReply = (params, noQrDetails) => {
				if (!params.qrDataUrl) return textResult(params.message, noQrDetails);
				const text = [
					params.message,
					"",
					"Open WhatsApp → Linked Devices and scan:",
					"",
					`![whatsapp-qr](${params.qrDataUrl})`
				].join("\n");
				return textResult(text, {
					connected: params.connected ?? false,
					qr: true
				});
			};
			const rawAction = args?.action;
			const action = rawAction === void 0 ? "start" : rawAction;
			if (action !== "start" && action !== "wait") throw new WhatsAppToolInputError("Unknown WhatsApp login action. Expected \"start\" or \"wait\".");
			const accountId = readNonBlankString(args.accountId);
			const timeoutMs = readPositiveIntegerParam(args, "timeoutMs");
			if (action === "wait") {
				const result = await waitForWebLogin({
					accountId,
					timeoutMs,
					currentQrDataUrl: readNonBlankString(args.currentQrDataUrl)
				});
				return renderReply(result, { connected: result.connected });
			}
			await beforeCredentialPersistence();
			return renderReply(await startWebLoginWithQr({
				accountId,
				timeoutMs,
				beforeCredentialPersistence,
				force: asBoolean(asRecord(args).force) ?? false
			}), { qr: false });
		}
	};
}
function registerWhatsAppLoginTool(api) {
	api.registerTool({
		contextVersion: 2,
		create: (context) => createWhatsAppLoginTool(context)
	}, { name: "whatsapp_login" });
}
export { registerWhatsAppLoginTool as n, createWhatsAppLoginTool as t };
