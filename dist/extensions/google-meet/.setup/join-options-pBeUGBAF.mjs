import { normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
// extensions/google-meet/src/join-options.ts
var InvalidGoogleMeetRequest = class extends Error {};
function normalizeTransport(value) {
	return value === "chrome" || value === "chrome-node" || value === "twilio" ? value : void 0;
}
function normalizeMode(value) {
	if (value === "realtime") return "agent";
	return value === "agent" || value === "bidi" || value === "transcribe" ? value : void 0;
}
function requireChoice(value, parsed, expected) {
	if (value !== void 0 && parsed === void 0) throw new InvalidGoogleMeetRequest(`${expected}; received ${typeof value === "string" ? value : typeof value}`);
	return parsed;
}
function parseGoogleMeetMode(value) {
	return requireChoice(value, value === "realtime" ? value : normalizeMode(value), "mode must be agent, bidi, transcribe, or realtime");
}
function parseGoogleMeetTransport(value) {
	return requireChoice(value, normalizeTransport(value), "transport must be chrome, chrome-node, or twilio");
}
function parseGoogleMeetJoinRoute(raw) {
	return {
		transport: parseGoogleMeetTransport(raw.transport),
		mode: parseGoogleMeetMode(raw.mode)
	};
}
function readGoogleMeetJoinOptions(raw, route = parseGoogleMeetJoinRoute(raw)) {
	return {
		...route,
		message: normalizeOptionalString(raw.message),
		dialInNumber: normalizeOptionalString(raw.dialInNumber),
		pin: normalizeOptionalString(raw.pin),
		dtmfSequence: normalizeOptionalString(raw.dtmfSequence),
		requesterSessionKey: normalizeOptionalString(raw.requesterSessionKey),
		agentId: normalizeOptionalString(raw.agentId)
	};
}
export { parseGoogleMeetMode as a, parseGoogleMeetJoinRoute as i, normalizeMode as n, parseGoogleMeetTransport as o, normalizeTransport as r, readGoogleMeetJoinOptions as s, InvalidGoogleMeetRequest as t };
