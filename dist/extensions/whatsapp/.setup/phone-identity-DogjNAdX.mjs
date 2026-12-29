import { normalizeE164 } from "openclaw/plugin-sdk/text-utility-runtime";
// extensions/whatsapp/src/phone-identity.ts
const BRAZIL_NINTH_DIGIT_MOBILE_RE = /^\+55(\d{2})9([6-9]\d{7})$/;
const WHATSAPP_LID_RE = /@(lid|hosted\.lid)$/i;
function normalizeDeviceScopedJid(jid) {
	return jid ? jid.replace(/:\d+/, "") : null;
}
function isLidJid(jid) {
	return Boolean(jid && WHATSAPP_LID_RE.test(jid));
}
function normalizeWhatsAppIngressPhone(value) {
	const trimmed = value.trim();
	if (!trimmed || isLidJid(normalizeDeviceScopedJid(trimmed))) return null;
	const e164 = normalizeE164(trimmed);
	const brazilMobile = BRAZIL_NINTH_DIGIT_MOBILE_RE.exec(e164);
	return brazilMobile ? `+55${brazilMobile[1]}${brazilMobile[2]}` : e164;
}
export { normalizeDeviceScopedJid as n, normalizeWhatsAppIngressPhone as r, isLidJid as t };
