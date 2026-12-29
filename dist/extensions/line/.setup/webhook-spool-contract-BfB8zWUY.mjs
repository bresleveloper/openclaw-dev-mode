import { isRecord, normalizeNullableString } from "openclaw/plugin-sdk/string-coerce-runtime";
// extensions/line/src/webhook-spool-contract.ts
const LINE_WEBHOOK_SPOOL_INVALID_PAYLOAD_MESSAGE = "LINE webhook spool payload is invalid.";
const LINE_WEBHOOK_SPOOL_INVALID_EVENT_REASON = "invalid-event";
var LineWebhookPayloadError = class extends Error {
	constructor(message, options) {
		super(message, options);
		this.name = "LineWebhookPayloadError";
	}
};
function eventIdFor(event) {
	if (!isRecord(event)) throw new LineWebhookPayloadError("LINE webhook event must be an object.");
	if (event.type === "message") {
		const message = isRecord(event.message) ? event.message : void 0;
		const messageId = normalizeNullableString(message?.id);
		if (messageId) return `message:${messageId}`;
	}
	const webhookEventId = normalizeNullableString(event.webhookEventId);
	if (webhookEventId) return `event:${webhookEventId}`;
	throw new LineWebhookPayloadError("LINE webhook event is missing a stable delivery id.");
}
function legacyEventIdFor(event) {
	if (!isRecord(event)) return null;
	return normalizeNullableString(event.webhookEventId);
}
function laneKeyFor(event, eventId) {
	if (!isRecord(event)) return eventId;
	const source = isRecord(event.source) ? event.source : void 0;
	if (source?.type === "group") {
		const groupId = normalizeNullableString(source.groupId);
		if (groupId) return `group:${groupId}`;
	}
	if (source?.type === "room") {
		const roomId = normalizeNullableString(source.roomId);
		if (roomId) return `room:${roomId}`;
	}
	if (source?.type === "user") {
		const userId = normalizeNullableString(source.userId);
		if (userId) return `user:${userId}`;
	}
	return eventId;
}
export { laneKeyFor as a, eventIdFor as i, LINE_WEBHOOK_SPOOL_INVALID_PAYLOAD_MESSAGE as n, legacyEventIdFor as o, LineWebhookPayloadError as r, LINE_WEBHOOK_SPOOL_INVALID_EVENT_REASON as t };
