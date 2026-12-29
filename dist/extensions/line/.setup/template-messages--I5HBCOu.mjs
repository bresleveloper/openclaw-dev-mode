import { f as messageAction, g as uriAction, m as postbackAction } from "./schedule-cards-BdateBfk.mjs";
import { truncateUtf16Safe } from "openclaw/plugin-sdk/text-utility-runtime";
// packages/normalization-core/src/utf16-slice.ts
function isHighSurrogate(codeUnit) {
	return codeUnit >= 55296 && codeUnit <= 56319;
}
function isLowSurrogate(codeUnit) {
	return codeUnit >= 56320 && codeUnit <= 57343;
}
function avoidTrailingHighSurrogateBreak(text, start, end) {
	if (end <= start || end >= text.length || !isHighSurrogate(text.charCodeAt(end - 1)) || !isLowSurrogate(text.charCodeAt(end))) return end;
	const adjusted = end - 1;
	return adjusted > start ? adjusted : end + 1;
}
// packages/normalization-core/src/grapheme.ts
let graphemeSegmenter;
function getGraphemeSegmenter() {
	graphemeSegmenter ??= new Intl.Segmenter(void 0, { granularity: "grapheme" });
	return graphemeSegmenter;
}
function findGraphemeChunkEnd(text, start, maxEnd, preferredEnd = maxEnd, allowPartial = true) {
	return graphemeChunkEndFinder(text, false)(start, maxEnd, preferredEnd, allowPartial);
}
function indexGraphemeBoundaries(text) {
	const starts = new Uint32Array(Math.ceil(text.length / 32));
	for (const { index } of getGraphemeSegmenter().segment(text)) {
		const word = Math.floor(index / 32);
		starts[word] = (starts[word] ?? 0) | 1 << index % 32;
	}
	const preceding = new Uint32Array(starts.length);
	let last = 0;
	for (const [word, bits] of starts.entries()) {
		preceding[word] = last;
		if (bits !== 0) last = word * 32 + 31 - Math.clz32(bits);
	}
	return (offset) => {
		const word = Math.floor(offset / 32);
		const throughOffset = 4294967295 >>> 31 - (offset & 31);
		const bits = (starts[word] ?? 0) & throughOffset;
		return bits === 0 ? preceding[word] ?? 0 : word * 32 + 31 - Math.clz32(bits);
	};
}
function graphemeChunkEndFinder(text, reuse) {
	let lastBoundary = 0;
	let indexed;
	return (start, maxEnd, preferredEnd = maxEnd, allowPartial = true) => {
		const hardEnd = Math.min(maxEnd, text.length);
		if (hardEnd <= start) return start;
		const preferred = Number.isInteger(preferredEnd) && preferredEnd > start && preferredEnd <= hardEnd ? preferredEnd : hardEnd;
		if (preferred === text.length) return preferred;
		const before = text.charCodeAt(preferred - 1);
		const after = text.charCodeAt(preferred);
		if (Number.isInteger(preferred) && before <= 127 && after <= 127 && !(before === 13 && after === 10)) {
			lastBoundary = preferred;
			return preferred;
		}
		const from = start === 0 ? 0 : lastBoundary ?? 0;
		if (reuse && start !== 0 && (lastBoundary === void 0 || from > start || start - from > hardEnd - start)) indexed ??= indexGraphemeBoundaries(text);
		const segments = indexed ? void 0 : getGraphemeSegmenter().segment(text.slice(from, hardEnd + 2));
		const boundaryAt = indexed ?? ((position) => from + (segments?.containing(position - from)?.index ?? position - from));
		let end = boundaryAt(preferred);
		if (end <= start && preferred < hardEnd) end = hardEnd === text.length ? hardEnd : boundaryAt(hardEnd);
		if (end > start) {
			lastBoundary = end;
			return end;
		}
		if (allowPartial) {
			lastBoundary = void 0;
			return avoidTrailingHighSurrogateBreak(text, start, hardEnd);
		}
		return start;
	};
}
// extensions/line/src/template-messages.ts
const COMPACT_TEMPLATE_TEXT_LIMIT = 60;
const TEMPLATE_ALT_TEXT_LIMIT = 1500;
const LINE_FLEX_ALT_TEXT_LIMIT = 1500;
const LINE_LOCATION_LABEL_LIMIT = 100;
function buildTemplatePayloadAction(action) {
	if (action.type === "uri" && action.uri) return uriAction(action.label, action.uri);
	if (action.type === "postback" && action.data) return postbackAction(action.label, action.data, action.label);
	return messageAction(action.label, action.data ?? action.label);
}
function buildInferredTemplateAction(label, data) {
	return data.startsWith("http") ? uriAction(label, data) : data.includes("=") ? postbackAction(label, data, label) : messageAction(label, data);
}
function resolveTemplateTextLimit(title, thumbnailImageUrl, textOnlyLimit) {
	return title !== void 0 || thumbnailImageUrl !== void 0 ? COMPACT_TEMPLATE_TEXT_LIMIT : textOnlyLimit;
}
function truncateTemplateText(text, limit) {
	const end = findGraphemeChunkEnd(text, 0, limit, limit, false);
	return end > 0 ? text.slice(0, end) : truncateUtf16Safe(text, limit);
}
function resolveTemplateAltText(value, fallback) {
	return truncateTemplateText(value ?? fallback, TEMPLATE_ALT_TEXT_LIMIT);
}
function createLocationMessage(location) {
	if (!location.title.trim() || !location.address.trim()) return {
		type: "text",
		text: [...[location.title, location.address].map((label) => truncateUtf16Safe(label.trim(), LINE_LOCATION_LABEL_LIMIT)).filter(Boolean), `${location.latitude}, ${location.longitude}`].join("\n")
	};
	return {
		type: "location",
		title: truncateUtf16Safe(location.title, LINE_LOCATION_LABEL_LIMIT),
		address: truncateUtf16Safe(location.address, LINE_LOCATION_LABEL_LIMIT),
		latitude: location.latitude,
		longitude: location.longitude
	};
}
function createFlexMessage(altText, contents) {
	return {
		type: "flex",
		altText: truncateUtf16Safe(altText, LINE_FLEX_ALT_TEXT_LIMIT),
		contents
	};
}
function createQuickReplyItems(labels) {
	return { items: labels.map((label) => label.trim()).filter(Boolean).slice(0, 13).map((label) => ({
		type: "action",
		action: messageAction(label, label)
	})) };
}
function buildTemplateMessageFromPayload(payload) {
	switch (payload.type) {
		case "confirm": return {
			type: "template",
			altText: resolveTemplateAltText(payload.altText, payload.text),
			template: {
				type: "confirm",
				text: truncateTemplateText(payload.text, 240),
				actions: [buildInferredTemplateAction(payload.confirmLabel, payload.confirmData), buildInferredTemplateAction(payload.cancelLabel, payload.cancelData)]
			}
		};
		case "buttons": {
			const title = payload.title || void 0;
			const textLimit = resolveTemplateTextLimit(title, payload.thumbnailImageUrl, 160);
			return {
				type: "template",
				altText: resolveTemplateAltText(payload.altText, title ? `${title}: ${payload.text}` : payload.text),
				template: {
					type: "buttons",
					...title ? { title: truncateTemplateText(title, 40) } : {},
					text: truncateTemplateText(payload.text, textLimit),
					actions: payload.actions.slice(0, 4).map(buildTemplatePayloadAction),
					thumbnailImageUrl: payload.thumbnailImageUrl,
					imageAspectRatio: "rectangle",
					imageSize: "cover",
					imageBackgroundColor: void 0,
					defaultAction: void 0
				}
			};
		}
		case "carousel": {
			const visibleColumns = payload.columns.map((column) => {
				const title = column.title || void 0;
				const textLimit = resolveTemplateTextLimit(title, column.thumbnailImageUrl, 120);
				return {
					title: title === void 0 ? void 0 : truncateTemplateText(title, 40),
					text: truncateTemplateText(column.text, textLimit),
					actions: column.actions.map(buildTemplatePayloadAction).filter((action) => action.label !== void 0 && action.label !== "").slice(0, 3),
					thumbnailImageUrl: column.thumbnailImageUrl,
					imageBackgroundColor: void 0,
					defaultAction: void 0
				};
			}).slice(0, 10);
			const first = visibleColumns[0];
			if (!first || visibleColumns.some((column) => column.text === "" || column.actions.length === 0 || column.title === void 0 !== (first.title === void 0) || column.actions.length !== first.actions.length)) {
				const text = [...payload.altText ? [truncateTemplateText(payload.altText, TEMPLATE_ALT_TEXT_LIMIT)] : [], ...visibleColumns.map((column) => {
					const body = column.title ? `${column.title}: ${column.text}` : column.text;
					const labels = column.actions.map((action) => action.label).filter((label) => label !== void 0 && label !== "");
					return labels.length > 0 ? `${body} (${labels.join(" / ")})` : body;
				}).filter((line) => line !== "")].join("\n");
				return text ? {
					type: "text",
					text
				} : null;
			}
			return {
				type: "template",
				altText: resolveTemplateAltText(payload.altText, "View carousel"),
				template: {
					type: "carousel",
					columns: visibleColumns,
					imageAspectRatio: "rectangle",
					imageSize: "cover"
				}
			};
		}
		default: return null;
	}
}
export { createQuickReplyItems as i, createFlexMessage as n, createLocationMessage as r, buildTemplateMessageFromPayload as t };
