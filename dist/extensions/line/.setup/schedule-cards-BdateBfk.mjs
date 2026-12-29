import { n as isHttpsUrl } from "./media-url-DWueM60W.mjs";
import { hasNonEmptyString, isRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
import { truncateUtf16Safe } from "openclaw/plugin-sdk/text-utility-runtime";
// extensions/line/src/flex-templates/message.ts
const LINE_FLEX_BUBBLE_MAX_BYTES = 3e4;
const LINE_FLEX_CAROUSEL_MAX_BYTES = 5e4;
function fitsLineFlexBubble(bubble) {
	return Buffer.byteLength(JSON.stringify(bubble), "utf8") <= LINE_FLEX_BUBBLE_MAX_BYTES;
}
function toFlexMessage(altText, contents) {
	return {
		type: "flex",
		altText,
		contents
	};
}
// extensions/line/src/actions.ts
const LINE_ACTION_LABEL_LIMIT = 20;
const LINE_QUICK_REPLY_ITEM_LIMIT = 13;
const lineActionUriProtocols = /* @__PURE__ */ new Set([
	"http:",
	"https:",
	"line:",
	"tel:"
]);
const linePostbackInputOptions = /* @__PURE__ */ new Set([
	"closeRichMenu",
	"openRichMenu",
	"openKeyboard",
	"openVoice"
]);
const LINE_ACTION_DATA_LIMIT = 300;
const LINE_ACTION_URI_LIMIT = 1e3;
const LINE_CLIPBOARD_TEXT_LIMIT = 1e3;
const LINE_RICH_MENU_ALIAS_LIMIT = 32;
const LINE_IMAGEMAP_ACTION_LABEL_LIMIT = 100;
const LINE_IMAGEMAP_MESSAGE_TEXT_LIMIT = 400;
const LINE_IMAGEMAP_EXTERNAL_LINK_LABEL_LIMIT = 30;
const LINE_IMAGEMAP_ACTION_LIMIT = 50;
const graphemeSegmenter = new Intl.Segmenter(void 0, { granularity: "grapheme" });
function isValidLineUri(value, icon = false) {
	if (typeof value !== "string" || value.length > (icon ? 2e3 : LINE_ACTION_URI_LIMIT)) return false;
	try {
		const protocol = new URL(value).protocol;
		return icon ? protocol === "https:" : lineActionUriProtocols.has(protocol);
	} catch {
		return false;
	}
}
function invalidLineUriReason(value) {
	return typeof value === "string" && value.length > LINE_ACTION_URI_LIMIT ? "URL exceeds LINE's limit." : "URL scheme is not supported by LINE.";
}
function isValidLinePickerValue(value, mode) {
	if (mode === "time") return /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);
	const match = /^(\d{4})-(\d{2})-(\d{2})(?:[Tt]((?:[01]\d|2[0-3]):[0-5]\d))?$/.exec(value);
	if (!match || mode === "datetime" !== (match[4] !== void 0)) return false;
	const year = Number(match[1]);
	const month = Number(match[2]);
	const day = Number(match[3]);
	const date = new Date(Date.UTC(year, month - 1, day));
	return year >= 1900 && year <= 2100 && date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}
function truncateLineActionText(text, limit) {
	let result = "";
	let count = 0;
	for (const { segment } of graphemeSegmenter.segment(text)) {
		const codePointCount = Array.from(segment).length;
		if (count + codePointCount > limit) break;
		result += segment;
		count += codePointCount;
	}
	return result;
}
function truncateLineActionLabel(label, limit = LINE_ACTION_LABEL_LIMIT) {
	return truncateLineActionText(label, limit) || (label ? "…" : "");
}
const UNDELIVERABLE_IMAGE_WARNING = "Image unavailable: URL must use HTTPS.";
function flexWarning(text) {
	return {
		type: "text",
		text,
		wrap: true,
		size: "sm",
		color: "#B45309",
		margin: "md"
	};
}
const unavailableActionMarker = Symbol("lineUnavailableAction");
function unavailableAction(kind, reason) {
	const action = {
		type: "message",
		label: "Unavailable",
		text: `${kind} unavailable: ${reason}`
	};
	Object.defineProperty(action, unavailableActionMarker, { value: true });
	return action;
}
const actionTypes = /* @__PURE__ */ new Set([
	"camera",
	"cameraRoll",
	"clipboard",
	"datetimepicker",
	"location",
	"message",
	"postback",
	"richmenuswitch",
	"uri"
]);
function isLineAction(value) {
	return isRecord(value) && typeof value.type === "string" && actionTypes.has(value.type);
}
function isUnavailableAction(action) {
	return action[unavailableActionMarker] === true;
}
function hasRequiredActionFields(action) {
	switch (action.type) {
		case "message": return typeof action.text === "string";
		case "uri": return hasNonEmptyString(action.uri);
		case "postback": return typeof action.data === "string";
		case "datetimepicker": return typeof action.data === "string" && (action.mode === "date" || action.mode === "time" || action.mode === "datetime");
		case "clipboard": return typeof action.clipboardText === "string" && action.clipboardText.length > 0;
		default: return true;
	}
}
function normalizeMessageSurfaceAction(value, labelLimit, surface, requireLabel) {
	if (!isLineAction(value)) return unavailableAction("Action", "action type is not supported by LINE.");
	if (requireLabel && !hasNonEmptyString(value.label)) return unavailableAction("Action", "action label is missing.");
	if (value.type === "richmenuswitch") return unavailableAction("Action", "rich menu switching is only available in rich menus.");
	if (surface !== "quick-reply" && (value.type === "camera" || value.type === "cameraRoll" || value.type === "location")) return unavailableAction("Action", "this action is only available in quick replies.");
	if (surface === "quick-reply" && value.type === "postback" && value.text !== void 0) {
		const { text, ...postback } = value;
		return normalizeLineAction({
			...postback,
			displayText: postback.displayText ?? text
		}, labelLimit);
	}
	return normalizeLineAction(value, labelLimit);
}
function normalizeNestedContent(value, labelLimit, warnings, surface = "flex") {
	if (Array.isArray(value)) return value.map((item) => normalizeNestedContent(item, labelLimit, warnings, surface)).filter((item) => item !== void 0);
	if (!isRecord(value)) return value;
	if (warnings && (value.type === "image" || value.type === "icon") && !isHttpsUrl(value.url)) {
		warnings.push(UNDELIVERABLE_IMAGE_WARNING);
		return;
	}
	const normalized = { ...value };
	for (const [key, nested] of Object.entries(value)) if ((key === "action" || key === "defaultAction") && nested !== void 0) {
		const action = normalizeMessageSurfaceAction(nested, labelLimit, surface, surface === "template" || value.type === "button");
		if (key === "defaultAction" && isUnavailableAction(action)) {
			delete normalized[key];
			continue;
		}
		if (warnings && key === "action" && (value.type === "video" && action.type !== "uri" || value.type !== "button" && isUnavailableAction(action))) {
			delete normalized[key];
			warnings.push(isUnavailableAction(action) ? action.text ?? "Action unavailable." : "Action unavailable in this video.");
		} else normalized[key] = action;
	} else if (key === "actions" && Array.isArray(nested)) normalized[key] = nested.map((action) => normalizeMessageSurfaceAction(action, labelLimit, surface, surface === "template"));
	else {
		const content = normalizeNestedContent(nested, labelLimit, warnings, surface);
		if (content === void 0) delete normalized[key];
		else normalized[key] = content;
	}
	if (warnings && value.type === "video") {
		const altContent = normalized.altContent ?? {
			type: "box",
			layout: "vertical",
			contents: [flexWarning(UNDELIVERABLE_IMAGE_WARNING)]
		};
		if (!isHttpsUrl(value.url) || !isHttpsUrl(value.previewUrl)) {
			warnings.push("Video unavailable: video and preview URLs must use HTTPS.");
			return altContent;
		}
		normalized.altContent = altContent;
	}
	return normalized;
}
function normalizeFlexBubble(value, maxBytes = LINE_FLEX_BUBBLE_MAX_BYTES) {
	if (!isRecord(value) || value.type !== "bubble") return normalizeNestedContent(value, 40);
	const warnings = [];
	const normalized = normalizeNestedContent(value, 40, warnings);
	if (!isRecord(normalized) || warnings.length === 0) return normalized;
	const warning = flexWarning([...new Set(warnings)].join("\n"));
	const body = normalized.body;
	const withWarning = {
		...normalized,
		body: isRecord(body) && Array.isArray(body.contents) ? {
			...body,
			contents: [...body.contents, warning]
		} : {
			type: "box",
			layout: "vertical",
			contents: [warning]
		}
	};
	return Buffer.byteLength(JSON.stringify(withWarning), "utf8") <= Math.min(maxBytes, 3e4) ? withWarning : normalized;
}
function normalizeFlexContainer(value) {
	if (!isRecord(value)) return value;
	if (value.type === "bubble") return normalizeFlexBubble(value);
	if (value.type === "carousel" && Array.isArray(value.contents)) {
		let remainingBytes = LINE_FLEX_CAROUSEL_MAX_BYTES - Buffer.byteLength(JSON.stringify(value), "utf8");
		return {
			...value,
			contents: value.contents.map((bubble) => {
				const originalBytes = Buffer.byteLength(JSON.stringify(bubble), "utf8");
				const normalized = normalizeFlexBubble(bubble, originalBytes + remainingBytes);
				remainingBytes += originalBytes - Buffer.byteLength(JSON.stringify(normalized), "utf8");
				return normalized;
			})
		};
	}
	return normalizeNestedContent(value, 40);
}
function unavailableImagemapAction(kind, reason, area) {
	return {
		type: "message",
		label: "Unavailable",
		text: `${kind} unavailable: ${reason}`,
		area
	};
}
function normalizeImagemapAction(action) {
	const label = action.label === void 0 ? void 0 : truncateLineActionText(action.label, LINE_IMAGEMAP_ACTION_LABEL_LIMIT);
	if (action.type === "uri") {
		if (!isValidLineUri(action.linkUri)) return unavailableImagemapAction("Link", invalidLineUriReason(action.linkUri), action.area);
		return {
			...action,
			label
		};
	}
	if (action.type === "message") {
		if (typeof action.text !== "string") return unavailableImagemapAction("Action", "message text is missing.", action.area);
		if (action.text.length > LINE_IMAGEMAP_MESSAGE_TEXT_LIMIT) return unavailableImagemapAction("Action", "message text exceeds LINE's limit.", action.area);
		return {
			...action,
			label
		};
	}
	if (typeof action.clipboardText !== "string" || action.clipboardText.length === 0) return unavailableImagemapAction("Action", "clipboard text must not be empty.", action.area);
	if (action.clipboardText.length > LINE_CLIPBOARD_TEXT_LIMIT) return unavailableImagemapAction("Action", "clipboard text exceeds LINE's limit.", action.area);
	return {
		...action,
		label
	};
}
function normalizeImagemapVideo(video) {
	const externalLink = video.externalLink;
	if (externalLink === void 0) return { video };
	if (!isRecord(externalLink) || !isValidLineUri(externalLink.linkUri) || !hasNonEmptyString(externalLink.label)) {
		const normalizedVideo = { ...video };
		delete normalizedVideo.externalLink;
		return {
			video: normalizedVideo,
			fallbackAction: video.area === void 0 ? void 0 : unavailableImagemapAction("Link", "video link URL or label is invalid.", video.area)
		};
	}
	const label = truncateUtf16Safe(externalLink.label, LINE_IMAGEMAP_EXTERNAL_LINK_LABEL_LIMIT) || "…";
	return { video: {
		...video,
		externalLink: {
			...externalLink,
			label
		}
	} };
}
function normalizeLineMessage(message) {
	let normalized;
	if (message.type === "flex") normalized = {
		...message,
		contents: normalizeFlexContainer(message.contents)
	};
	else if (message.type === "template") {
		const labelLimit = message.template.type === "image_carousel" ? 12 : 20;
		const template = normalizeNestedContent(message.template, labelLimit, void 0, message.template.type === "image_carousel" ? "image-carousel" : "template");
		const columns = template.type === "carousel" ? template.columns : template.type === "buttons" ? [template] : [];
		if (columns.some((column) => !isHttpsUrl(column.thumbnailImageUrl))) for (const column of columns) delete column.thumbnailImageUrl;
		normalized = {
			...message,
			template
		};
	} else if (message.type === "imagemap") {
		const actions = message.actions.map(normalizeImagemapAction);
		const videoResult = message.video ? normalizeImagemapVideo(message.video) : void 0;
		if (videoResult?.fallbackAction) {
			if (actions.length < LINE_IMAGEMAP_ACTION_LIMIT) actions.push(videoResult.fallbackAction);
		}
		normalized = {
			...message,
			actions,
			video: videoResult?.video
		};
	} else normalized = { ...message };
	if (message.quickReply) {
		const items = [];
		for (const item of Array.isArray(message.quickReply.items) ? message.quickReply.items : []) {
			if (!isRecord(item) || !isLineAction(item.action) || !hasNonEmptyString(item.action.label) || !hasRequiredActionFields(item.action)) continue;
			const { imageUrl, ...rest } = item;
			items.push({
				...rest,
				...isValidLineUri(imageUrl, true) ? { imageUrl } : {},
				type: "action",
				action: normalizeMessageSurfaceAction(item.action, 20, "quick-reply", true)
			});
			if (items.length === LINE_QUICK_REPLY_ITEM_LIMIT) break;
		}
		if (items.length) normalized.quickReply = { items };
		else delete normalized.quickReply;
	}
	return normalized;
}
function normalizeLineAction(action, labelLimit = LINE_ACTION_LABEL_LIMIT) {
	if (isUnavailableAction(action)) return action;
	const label = action.label === void 0 ? void 0 : truncateLineActionLabel(action.label, labelLimit);
	if (action.type === "uri") {
		if (!isValidLineUri(action.uri)) return unavailableAction("Link", invalidLineUriReason(action.uri));
		const normalized = {
			...action,
			label
		};
		if (action.altUri !== void 0 && (!isRecord(action.altUri) || !isValidLineUri(action.altUri.desktop))) delete normalized.altUri;
		return normalized;
	}
	if (action.type === "postback" || action.type === "datetimepicker") {
		if (!hasRequiredActionFields(action)) return unavailableAction("Action", "callback data or picker mode is missing.");
		if (action.data !== void 0 && action.data.length > LINE_ACTION_DATA_LIMIT) return unavailableAction("Action", "callback data exceeds LINE's limit.");
		if (action.type === "datetimepicker") {
			const normalized = {
				...action,
				label
			};
			for (const field of [
				"initial",
				"min",
				"max"
			]) {
				const value = normalized[field];
				if (value !== void 0 && !isValidLinePickerValue(value, action.mode)) delete normalized[field];
			}
			if (normalized.min !== void 0 && normalized.max !== void 0 && normalized.min.toUpperCase() >= normalized.max.toUpperCase()) {
				delete normalized.min;
				delete normalized.max;
			}
			return normalized;
		}
		const { text: legacyText, ...postback } = action;
		const chosenText = action.displayText === void 0 ? legacyText : void 0;
		const text = chosenText === void 0 ? void 0 : truncateLineActionText(chosenText, LINE_ACTION_DATA_LIMIT);
		const keyboardText = action.inputOption === "openKeyboard" ? action.fillInText : void 0;
		const fillInText = keyboardText === void 0 ? void 0 : truncateLineActionText(keyboardText, LINE_ACTION_DATA_LIMIT);
		if (text !== chosenText || fillInText !== keyboardText) return unavailableAction("Action", "message text exceeds LINE's limit.");
		const normalized = {
			...postback,
			label,
			displayText: action.displayText === void 0 ? void 0 : truncateLineActionText(action.displayText, LINE_ACTION_DATA_LIMIT),
			text,
			fillInText
		};
		if (normalized.inputOption !== void 0 && !linePostbackInputOptions.has(normalized.inputOption)) delete normalized.inputOption;
		if (normalized.inputOption !== "openKeyboard") delete normalized.fillInText;
		return normalized;
	}
	if (action.type === "message") {
		if (!hasRequiredActionFields(action)) return unavailableAction("Action", "message text is missing.");
		const text = action.text === void 0 ? void 0 : truncateLineActionText(action.text, LINE_ACTION_DATA_LIMIT);
		if (text !== action.text) return unavailableAction("Action", "message text exceeds LINE's limit.");
		return {
			...action,
			label,
			text
		};
	}
	if (action.type === "clipboard") {
		if (!hasRequiredActionFields(action)) return unavailableAction("Action", "clipboard text must not be empty.");
		if (action.clipboardText.length > LINE_CLIPBOARD_TEXT_LIMIT) return unavailableAction("Action", "clipboard text exceeds LINE's limit.");
		return {
			...action,
			label
		};
	}
	if (action.type === "richmenuswitch") {
		const dataTooLong = action.data !== void 0 && action.data.length > LINE_ACTION_DATA_LIMIT;
		const aliasTooLong = action.richMenuAliasId !== void 0 && action.richMenuAliasId.length > LINE_RICH_MENU_ALIAS_LIMIT;
		if (dataTooLong || aliasTooLong) return unavailableAction("Action", "rich menu data exceeds LINE's limit.");
		return {
			...action,
			label
		};
	}
	return action.label === label ? action : {
		...action,
		label
	};
}
function messageAction(label, text) {
	return normalizeLineAction({
		type: "message",
		label,
		text: text ?? label
	});
}
function uriAction(label, uri) {
	return normalizeLineAction({
		type: "uri",
		label,
		uri
	});
}
function postbackAction(label, data, displayText) {
	return normalizeLineAction({
		type: "postback",
		label,
		data,
		displayText
	});
}
// extensions/line/src/flex-templates/common.ts
function cardText(text, style) {
	return {
		type: "text",
		text,
		...style
	};
}
function cardBox(layout, contents, style = {}) {
	return {
		type: "box",
		layout,
		contents,
		...style
	};
}
function createCardTitle(text) {
	return {
		type: "text",
		text,
		weight: "bold",
		size: "xl",
		color: "#111111",
		wrap: true
	};
}
function createCardListItem(title, subtitle, subtitleSize) {
	const contents = [cardText(title, {
		size: "md",
		weight: "bold",
		color: "#1a1a1a",
		wrap: true
	})];
	if (subtitle) contents.push(cardText(subtitle, {
		size: subtitleSize,
		color: "#888888",
		wrap: true,
		margin: "xs"
	}));
	return contents;
}
function createCardBubble(bodyContents, footer) {
	const bubble = {
		type: "bubble",
		size: "mega",
		body: cardBox("vertical", bodyContents, {
			paddingAll: "xl",
			backgroundColor: "#FFFFFF"
		})
	};
	if (footer) bubble.footer = cardBox("vertical", [cardText(footer, {
		size: "xs",
		color: "#AAAAAA",
		wrap: true,
		align: "center"
	})], {
		paddingAll: "lg",
		backgroundColor: "#FAFAFA"
	});
	return bubble;
}
// extensions/line/src/flex-templates/basic-cards.ts
function createInfoCard(title, body, footer) {
	return createCardBubble([cardBox("horizontal", [cardBox("vertical", [], {
		width: "4px",
		backgroundColor: "#06C755",
		cornerRadius: "2px"
	}), {
		...createCardTitle(title),
		flex: 1,
		margin: "lg"
	}]), ...body ? [cardBox("vertical", [cardText(body, {
		size: "md",
		color: "#444444",
		wrap: true,
		lineSpacing: "6px"
	})], {
		margin: "xl",
		paddingAll: "lg",
		backgroundColor: "#F8F9FA",
		cornerRadius: "lg"
	})] : []], footer);
}
function createListCard(title, items) {
	const itemContents = items.slice(0, 8).map((item, index) => {
		return cardBox("horizontal", [cardBox("vertical", [cardBox("vertical", [], {
			width: "8px",
			height: "8px",
			backgroundColor: index === 0 ? "#06C755" : "#DDDDDD",
			cornerRadius: "4px"
		})], {
			width: "20px",
			alignItems: "center",
			paddingTop: "sm"
		}), cardBox("vertical", createCardListItem(item.title, item.subtitle, "sm"), { flex: 1 })], { margin: index > 0 ? "lg" : void 0 });
	});
	return createCardBubble([
		createCardTitle(title),
		{
			type: "separator",
			margin: "lg",
			color: "#EEEEEE"
		},
		cardBox("vertical", itemContents, { margin: "lg" })
	]);
}
function createTitleBody(title, body) {
	const box = cardBox("vertical", [cardText(title, {
		weight: "bold",
		size: "xl",
		wrap: true
	})], { paddingAll: "lg" });
	if (body) box.contents.push(cardText(body, {
		size: "md",
		wrap: true,
		margin: "md",
		color: "#666666"
	}));
	return box;
}
function createImageCard(imageUrl, title, body) {
	return {
		type: "bubble",
		hero: {
			type: "image",
			url: imageUrl,
			size: "full",
			aspectRatio: "20:13",
			aspectMode: "cover",
			action: void 0
		},
		body: createTitleBody(title, body)
	};
}
function createActionCard(title, body, actions, options) {
	const bubble = {
		type: "bubble",
		body: createTitleBody(title, body),
		footer: cardBox("vertical", actions.slice(0, 4).map((action, index) => ({
			type: "button",
			action: normalizeLineAction(action, 40),
			style: index === 0 ? "primary" : "secondary",
			margin: index > 0 ? "sm" : void 0
		})), { paddingAll: "md" })
	};
	if (options?.imageUrl) bubble.hero = {
		type: "image",
		url: options.imageUrl,
		size: "full",
		aspectRatio: "20:13",
		aspectMode: "cover"
	};
	return bubble;
}
// extensions/line/src/flex-templates/schedule-cards.ts
function buildCardHeaderSections(headerContents) {
	return [cardBox("vertical", headerContents, { paddingBottom: "lg" }), {
		type: "separator",
		color: "#EEEEEE"
	}];
}
function createReceiptCard(params) {
	const { title, items, total, footer } = params;
	const itemRows = items.slice(0, 12).map((item, index) => cardBox("horizontal", [cardText(item.name, {
		size: "sm",
		color: "#666666",
		weight: "regular",
		flex: 3,
		wrap: true
	}), ...item.value ? [cardText(item.value, {
		size: "sm",
		color: "#333333",
		weight: "regular",
		flex: 2,
		align: "end",
		wrap: true
	})] : []], {
		paddingAll: "md",
		backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#FAFAFA"
	}));
	const bodyContents = [...buildCardHeaderSections([createCardTitle(title)]), cardBox("vertical", itemRows, {
		margin: "md",
		cornerRadius: "md",
		borderWidth: "light",
		borderColor: "#EEEEEE"
	})];
	if (total) bodyContents.push(cardBox("horizontal", [cardText(total.label, {
		size: "lg",
		weight: "bold",
		color: "#111111",
		flex: 2
	}), cardText(total.value, {
		size: "xl",
		weight: "bold",
		color: "#06C755",
		flex: 2,
		align: "end"
	})], {
		margin: "xl",
		paddingAll: "lg",
		backgroundColor: "#F0FDF4",
		cornerRadius: "lg"
	}));
	return createCardBubble(bodyContents, footer);
}
function createEventCard(params) {
	const { title, date, time, location, description, calendar, isAllDay, action } = params;
	const dateBlock = cardBox("vertical", [cardText(date.toUpperCase(), {
		size: "sm",
		weight: "bold",
		color: "#06C755",
		wrap: true
	}), cardText(isAllDay ? "ALL DAY" : time ?? "", {
		size: "xxl",
		weight: "bold",
		color: "#111111",
		wrap: true,
		margin: "xs"
	})], {
		paddingBottom: "lg",
		borderWidth: "none"
	});
	if (!time && !isAllDay) dateBlock.contents = [cardText(date, {
		size: "xl",
		weight: "bold",
		color: "#111111",
		wrap: true
	})];
	const bodyContents = [dateBlock, cardBox("horizontal", [cardBox("vertical", [], {
		width: "4px",
		backgroundColor: "#06C755",
		cornerRadius: "2px"
	}), cardBox("vertical", [cardText(title, {
		size: "lg",
		weight: "bold",
		color: "#1a1a1a",
		wrap: true
	}), ...calendar ? [cardText(calendar, {
		size: "xs",
		color: "#888888",
		margin: "sm",
		wrap: true
	})] : []], {
		flex: 1,
		paddingStart: "lg"
	})], {
		paddingTop: "lg",
		paddingBottom: "lg",
		borderWidth: "light",
		borderColor: "#EEEEEE"
	})];
	if (location || description) {
		const detailItems = [];
		if (location) detailItems.push(cardBox("horizontal", [cardText("📍", {
			size: "sm",
			flex: 0
		}), cardText(location, {
			size: "sm",
			color: "#444444",
			margin: "md",
			flex: 1,
			wrap: true
		})], { alignItems: "flex-start" }));
		if (description) detailItems.push(cardText(description, {
			size: "sm",
			color: "#666666",
			wrap: true,
			margin: location ? "lg" : "none"
		}));
		bodyContents.push(cardBox("vertical", detailItems, {
			margin: "lg",
			paddingAll: "lg",
			backgroundColor: "#F8F9FA",
			cornerRadius: "lg"
		}));
	}
	const bubble = createCardBubble(bodyContents);
	bubble.body.action = action === void 0 ? void 0 : normalizeLineAction(action, 40);
	return bubble;
}
function createAgendaCard(params) {
	const { title, subtitle, events, footer } = params;
	const headerContents = [createCardTitle(title)];
	if (subtitle) headerContents.push(cardText(subtitle, {
		size: "sm",
		color: "#888888",
		margin: "sm",
		wrap: true
	}));
	const eventItems = events.slice(0, 6).map((event, index) => {
		const isActive = event.isNow || index === 0;
		const accentColor = isActive ? "#06C755" : "#E5E5E5";
		return cardBox("horizontal", [
			cardBox("vertical", [cardText(event.time ?? "—", {
				size: "sm",
				weight: isActive ? "bold" : "regular",
				color: isActive ? "#06C755" : "#666666",
				align: "end",
				wrap: true
			})], {
				width: "65px",
				justifyContent: "flex-start"
			}),
			cardBox("vertical", [cardBox("vertical", [], {
				width: "10px",
				height: "10px",
				backgroundColor: accentColor,
				cornerRadius: "5px"
			})], {
				width: "24px",
				alignItems: "center",
				justifyContent: "flex-start",
				paddingTop: "xs"
			}),
			cardBox("vertical", createCardListItem(event.title, [event.location, event.calendar].filter(Boolean).join(" · "), "xs"), { flex: 1 })
		], {
			margin: index > 0 ? "xl" : void 0,
			alignItems: "flex-start"
		});
	});
	return createCardBubble([...buildCardHeaderSections(headerContents), cardBox("vertical", eventItems, { paddingTop: "xl" })], footer);
}
export { fitsLineFlexBubble as _, createImageCard as a, cardBox as c, createCardTitle as d, messageAction as f, uriAction as g, truncateLineActionLabel as h, createActionCard as i, cardText as l, postbackAction as m, createEventCard as n, createInfoCard as o, normalizeLineMessage as p, createReceiptCard as r, createListCard as s, createAgendaCard as t, createCardBubble as u, toFlexMessage as v };
