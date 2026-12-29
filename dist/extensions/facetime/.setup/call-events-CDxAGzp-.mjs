import { asBoolean, asFiniteNumber, asRecord, normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
// extensions/facetime/src/call-events.ts
const TU_CALL_STATUS = {
	outgoingCreated: 0,
	active: 1,
	outgoingRinging: 3,
	incomingRinging: 4,
	disconnected: 6
};
function readFiniteNumber(value) {
	return asFiniteNumber(typeof value === "string" ? Number(value) : value);
}
function readInteger(value) {
	const number = readFiniteNumber(value);
	return Number.isInteger(number) ? number : void 0;
}
function normalizeCallTransport(value) {
	const transport = asRecord(value);
	const base = {
		classifierVersion: "tu-provider-v1",
		service: readFiniteNumber(transport.service),
		faceTimeTransportType: readFiniteNumber(transport.facetime_transport_type ?? transport.faceTimeTransportType),
		providerClassified: asBoolean(transport.provider_classified ?? transport.providerClassified),
		providerIsFaceTime: asBoolean(transport.provider_is_facetime ?? transport.providerIsFaceTime),
		providerIsTelephony: asBoolean(transport.provider_is_telephony ?? transport.providerIsTelephony),
		isUsingBaseband: asBoolean(transport.is_using_baseband ?? transport.isUsingBaseband),
		isWifiCall: asBoolean(transport.is_wifi_call ?? transport.isWifiCall),
		isVoip: asBoolean(transport.is_voip ?? transport.isVoip),
		isEmergency: asBoolean(transport.is_emergency ?? transport.isEmergency)
	};
	return {
		kind: transport.kind === "facetime" && (transport.classifier_version === "tu-provider-v1" || transport.classifierVersion === "tu-provider-v1") && (base.service === 2 || base.service === 3) && base.providerClassified === true && base.providerIsFaceTime === true && base.providerIsTelephony === false && base.isUsingBaseband === false && base.isWifiCall === false && base.isVoip === true && base.isEmergency === false ? "facetime" : transport.kind === "cellular" ? "cellular" : "unknown",
		classifierVersion: base.classifierVersion,
		...base.service !== void 0 ? { service: base.service } : {},
		...base.faceTimeTransportType !== void 0 ? { faceTimeTransportType: base.faceTimeTransportType } : {},
		...base.providerClassified !== void 0 ? { providerClassified: base.providerClassified } : {},
		...base.providerIsFaceTime !== void 0 ? { providerIsFaceTime: base.providerIsFaceTime } : {},
		...base.providerIsTelephony !== void 0 ? { providerIsTelephony: base.providerIsTelephony } : {},
		...base.isUsingBaseband !== void 0 ? { isUsingBaseband: base.isUsingBaseband } : {},
		...base.isWifiCall !== void 0 ? { isWifiCall: base.isWifiCall } : {},
		...base.isVoip !== void 0 ? { isVoip: base.isVoip } : {},
		...base.isEmergency !== void 0 ? { isEmergency: base.isEmergency } : {}
	};
}
const handleValueKeys = /* @__PURE__ */ new Set([
	"address",
	"email",
	"emailAddress",
	"handle",
	"normalizedValue",
	"phoneNumber",
	"unformattedPhoneNumber",
	"value"
]);
function collectHandleCandidates(value, candidates = [], seen = /* @__PURE__ */ new Set()) {
	const direct = normalizeOptionalString(value);
	if (direct) {
		candidates.push(direct);
		return candidates;
	}
	if (!value || typeof value !== "object" || seen.has(value)) return candidates;
	seen.add(value);
	const record = asRecord(value);
	for (const [key, nested] of Object.entries(record)) if (handleValueKeys.has(key) || nested && typeof nested === "object") collectHandleCandidates(nested, candidates, seen);
	return candidates;
}
function normalizeFaceTimeHandle(value) {
	return collectHandleCandidates(value)[0];
}
function canonicalizeFaceTimeHandle(value) {
	const stripped = value.trim().toLowerCase().replace(/^mailto:/, "").replace(/^tel:/, "").replace(/^facetime-audio:/, "").replace(/^facetime:/, "");
	return stripped.includes("@") ? stripped : stripped.replace(/[^\d+]/g, "");
}
function faceTimeSenderId(handle) {
	return `facetime:${canonicalizeFaceTimeHandle(handle)}`;
}
function normalizeFaceTimeCallEvent(value) {
	const record = asRecord(value);
	if (record.event !== "ft-call-status-changed") return;
	const data = asRecord(record.data);
	const callUUID = normalizeOptionalString(data.call_uuid);
	const proxyIdentifier = normalizeOptionalString(data.proxy_identifier);
	const conversationUUID = normalizeOptionalString(data.conversation_uuid);
	const conversationGroupUUID = normalizeOptionalString(data.conversation_group_uuid);
	const status = readInteger(data.call_status);
	if (!callUUID || status === void 0) return;
	return {
		event: "ft-call-status-changed",
		data: {
			...data,
			call_uuid: callUUID,
			proxy_identifier: proxyIdentifier,
			call_status: status,
			conversation_uuid: conversationUUID,
			conversation_group_uuid: conversationGroupUUID,
			conversation_audio_enabled: data.conversation_audio_enabled === true,
			conversation_video_enabled: data.conversation_video_enabled === true,
			conversation_av_mode: readInteger(data.conversation_av_mode),
			conversation_resolved_audio_video_mode: readInteger(data.conversation_resolved_audio_video_mode),
			is_outgoing: data.is_outgoing === true,
			has_ended: data.has_ended === true,
			is_sending_audio: data.is_sending_audio === true,
			is_sending_transmission: data.is_sending_transmission === true,
			is_sending_video: data.is_sending_video === true,
			is_uplink_muted: data.is_uplink_muted === true,
			local_meter_level: readFiniteNumber(data.local_meter_level),
			remote_meter_level: readFiniteNumber(data.remote_meter_level),
			transport: normalizeCallTransport(data.transport)
		}
	};
}
function resolveAuthorizedFaceTimeCaller(params) {
	if (!isVerifiedFaceTimeTransport(params.event)) return;
	const allowed = new Set(params.allowedCallers.map(canonicalizeFaceTimeHandle).filter(Boolean));
	const handle = collectHandleCandidates(params.event.data.handle).map(canonicalizeFaceTimeHandle).find((candidate) => allowed.has(candidate));
	return handle ? { senderId: faceTimeSenderId(handle) } : void 0;
}
function isVerifiedFaceTimeTransport(event) {
	return event.data.transport?.kind === "facetime";
}
function isVerifiedFaceTimeTransportEvidence(value) {
	return normalizeCallTransport(value).kind === "facetime";
}
function isAuthorizedFaceTimeHandle(params) {
	const canonicalHandle = canonicalizeFaceTimeHandle(params.handle);
	return canonicalHandle.length > 0 && params.allowedCallers.some((entry) => canonicalizeFaceTimeHandle(entry) === canonicalHandle);
}
function isIncomingRingingCall(event) {
	return event.data.call_status === TU_CALL_STATUS.incomingRinging && event.data.is_outgoing !== true;
}
function isActiveCall(event) {
	return event.data.call_status === TU_CALL_STATUS.active;
}
function isOutgoingRingingCall(event) {
	return (event.data.call_status === TU_CALL_STATUS.outgoingCreated || event.data.call_status === TU_CALL_STATUS.outgoingRinging) && event.data.is_outgoing === true;
}
function isEndedCall(event) {
	return event.data.has_ended === true || event.data.call_status === TU_CALL_STATUS.disconnected;
}
function isUnknownCallStatus(event) {
	return !isIncomingRingingCall(event) && !isOutgoingRingingCall(event) && !isActiveCall(event) && !isEndedCall(event);
}
export { isIncomingRingingCall as a, isVerifiedFaceTimeTransport as c, normalizeFaceTimeHandle as d, resolveAuthorizedFaceTimeCaller as f, isEndedCall as i, isVerifiedFaceTimeTransportEvidence as l, isActiveCall as n, isOutgoingRingingCall as o, isAuthorizedFaceTimeHandle as r, isUnknownCallStatus as s, faceTimeSenderId as t, normalizeFaceTimeCallEvent as u };
