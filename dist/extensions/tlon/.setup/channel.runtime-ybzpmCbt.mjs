import { i as __reExport, r as __exportAll } from "./doctor-contract-CfYeTj9o.mjs";
import { createDedupeCache, createLoggerBackedRuntime } from "../runtime-api.js";
import { c as resolveTlonAccount, d as normalizeShip, f as parseChannelNest, l as TLON_CLUB_ID_RE, o as validateUrbitBaseUrl, p as parseTlonTarget, u as formatTargetHint } from "./setup-core-B5UNhQkj.mjs";
import { n as TlonClubPolicySchema, r as TlonClubRulesSchema } from "./channel-DsLUbmul.mjs";
import { t as getTlonRuntime } from "./runtime-ReERXJF_.mjs";
import { t as tlonSetupWizard } from "./setup-surface-DI-cEHqR.mjs";
import { fetchWithSsrFGuard, ssrfPolicyFromDangerouslyAllowPrivateNetwork } from "openclaw/plugin-sdk/ssrf-runtime";
import { bindIngressLifecycleToReplyOptions, createArmableStallWatchdog, createChannelIngressError, createChannelIngressMonitor, createMessageReceiptFromOutboundResults, waitUntilAbort } from "openclaw/plugin-sdk/channel-outbound";
import { expectDefined } from "openclaw/plugin-sdk/expect-runtime";
import { asBoolean, asFiniteNumber, asNullableRecord, filterStringEntries, normalizeLowercaseStringOrEmpty, normalizeNullableString, readStringField, uniqueStrings } from "openclaw/plugin-sdk/string-coerce-runtime";
import crypto, { randomBytes, randomUUID } from "node:crypto";
import { escapeRegExp, runChannelProbe, sliceUtf16Safe } from "openclaw/plugin-sdk/text-utility-runtime";
import { resolveHumanDelayConfig } from "openclaw/plugin-sdk/agent-runtime";
import { createChannelInboundEnvelopeBuilderAsync, formatAgentEnvelope, formatInboundMediaUnavailableText, resolveEnvelopeFormatOptions } from "openclaw/plugin-sdk/channel-inbound";
import { collectErrorGraphCandidates, formatErrorMessage } from "openclaw/plugin-sdk/error-runtime";
import { retryAsync } from "openclaw/plugin-sdk/retry-runtime";
import { sleepWithAbort } from "openclaw/plugin-sdk/runtime-env";
import { readProviderJsonResponse, readResponseTextLimited } from "openclaw/plugin-sdk/provider-http";
import { redactToolPayloadText } from "openclaw/plugin-sdk/logging-core";
import { da, scot } from "@urbit/aura";
import { Readable } from "node:stream";
import { resolveAllowlistMatchByCandidates } from "openclaw/plugin-sdk/allow-from";
import { MAX_IMAGE_BYTES, buildOutboundMediaLoadOptions, readRemoteMediaBuffer, saveRemoteMedia } from "openclaw/plugin-sdk/media-runtime";
import { resolveChannelImplicitMentions } from "openclaw/plugin-sdk/channel-ingress-runtime";
import { bufferToBlobPart } from "openclaw/plugin-sdk/blob-runtime";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { extensionForMime } from "openclaw/plugin-sdk/media-mime";
// extensions/tlon/src/settings.ts
const SETTINGS_DESK = "moltbot";
const SETTINGS_BUCKET = "tlon";
function parseJsonSetting(value) {
	if (typeof value !== "string") return value;
	try {
		return JSON.parse(value);
	} catch {
		return;
	}
}
function parseChannelRules(value) {
	const parsed = parseJsonSetting(value);
	return isChannelRulesObject(parsed) ? parsed : void 0;
}
/**
* Parse settings from the raw Urbit settings-store response.
* The response shape is: { [bucket]: { [key]: value } }
*/
function parseSettingsResponse(raw) {
	if (!raw || typeof raw !== "object") return {};
	const bucket = raw[SETTINGS_BUCKET];
	if (!bucket || typeof bucket !== "object") return {};
	const settings = bucket;
	return {
		groupChannels: Array.isArray(settings.groupChannels) ? filterStringEntries(settings.groupChannels) : void 0,
		dmAllowlist: Array.isArray(settings.dmAllowlist) ? filterStringEntries(settings.dmAllowlist) : void 0,
		clubPolicy: TlonClubPolicySchema.safeParse(settings.clubPolicy).data,
		clubRules: TlonClubRulesSchema.safeParse(parseJsonSetting(settings.clubRules)).data,
		autoDiscoverChannels: asBoolean(settings.autoDiscoverChannels),
		showModelSig: asBoolean(settings.showModelSig),
		autoAcceptDmInvites: asBoolean(settings.autoAcceptDmInvites),
		autoAcceptGroupInvites: asBoolean(settings.autoAcceptGroupInvites),
		groupInviteAllowlist: Array.isArray(settings.groupInviteAllowlist) ? filterStringEntries(settings.groupInviteAllowlist) : void 0,
		channelRules: parseChannelRules(settings.channelRules),
		defaultAuthorizedShips: Array.isArray(settings.defaultAuthorizedShips) ? filterStringEntries(settings.defaultAuthorizedShips) : void 0,
		ownerShip: typeof settings.ownerShip === "string" ? settings.ownerShip : void 0,
		pendingApprovals: parsePendingApprovals(settings.pendingApprovals)
	};
}
function isChannelRulesObject(val) {
	if (!val || typeof val !== "object" || Array.isArray(val)) return false;
	return Object.values(val).every((rule) => rule && typeof rule === "object");
}
function parsePendingApprovals(value) {
	const parsed = parseJsonSetting(value);
	if (!Array.isArray(parsed)) return;
	return parsed.filter((item) => {
		if (!item || typeof item !== "object") return false;
		const obj = item;
		return typeof obj.id === "string" && (obj.type === "dm" || obj.type === "channel" || obj.type === "group" || obj.type === "club" && typeof obj.clubId === "string" && TLON_CLUB_ID_RE.test(obj.clubId) && (obj.clubMode === "once" || obj.clubMode === "message")) && typeof obj.requestingShip === "string" && typeof obj.timestamp === "number" && (obj.clubId === void 0 || typeof obj.clubId === "string") && (obj.verifiedDirect === void 0 || typeof obj.verifiedDirect === "boolean");
	});
}
function parseSettingsEvent(event) {
	const record = asNullableRecord(event);
	if (!record) return null;
	const evt = asNullableRecord(record["settings-event"]) ?? record;
	const operation = evt["put-entry"] ? "put-entry" : "del-entry";
	const entry = asNullableRecord(evt[operation]);
	if (!entry || entry.desk !== SETTINGS_DESK || entry["bucket-key"] !== SETTINGS_BUCKET) return null;
	return {
		key: typeof entry["entry-key"] === "string" ? entry["entry-key"] : "",
		value: operation === "put-entry" ? entry.value : void 0
	};
}
function applySettingsUpdate(current, key, value) {
	const parsed = parseSettingsResponse({ [SETTINGS_BUCKET]: { [key]: value } });
	return Object.hasOwn(parsed, key) ? {
		...current,
		[key]: parsed[key]
	} : { ...current };
}
async function putTlonSetting(api, key, value) {
	await api.poke({
		app: "settings",
		mark: "settings-event",
		json: { "put-entry": {
			desk: SETTINGS_DESK,
			"bucket-key": SETTINGS_BUCKET,
			"entry-key": key,
			value
		} }
	});
}
function createSettingsManager(api, logger) {
	let current = {};
	return {
		async load() {
			try {
				const deskData = (await api.scry("/settings/all.json"))?.all?.[SETTINGS_DESK];
				current = parseSettingsResponse(deskData ?? {});
				logger?.log?.("[settings] Loaded");
				return current;
			} catch (err) {
				logger?.log?.(`[settings] No settings found (using defaults): ${String(err)}`);
				current = {};
				return current;
			}
		},
		async startSubscription(onChange) {
			await api.subscribe({
				app: "settings",
				path: "/desk/moltbot",
				event: (event) => {
					const update = parseSettingsEvent(event);
					if (!update) return;
					logger?.log?.(`[settings] Update: ${update.key}`);
					current = applySettingsUpdate(current, update.key, update.value);
					try {
						onChange(current);
					} catch (err) {
						logger?.error?.(`[settings] Listener error: ${String(err)}`);
					}
				},
				err: (error) => {
					logger?.error?.(`[settings] Subscription error: ${String(error)}`);
				},
				quit: () => {
					logger?.log?.("[settings] Subscription ended");
				}
			});
			logger?.log?.("[settings] Subscribed to settings updates");
		}
	};
}
// extensions/tlon/src/urbit/redact.ts
const URBIT_COOKIE_REFLECTION_RE = /\burbauth-[a-z0-9~-]+=[^\s"'(),;]+/gi;
function redactUrbitErrorText(text) {
	return redactToolPayloadText(text).replace(URBIT_COOKIE_REFLECTION_RE, "***");
}
// extensions/tlon/src/urbit/errors.ts
var UrbitUrlError = class extends Error {
	constructor(message) {
		super(message);
		this.name = "UrbitUrlError";
	}
};
var UrbitHttpError = class extends Error {
	constructor(params) {
		const bodyText = params.bodyText ? redactUrbitErrorText(params.bodyText) : void 0;
		const suffix = bodyText ? ` - ${bodyText}` : "";
		super(`${params.operation} failed: ${params.status}${suffix}`);
		this.name = "UrbitHttpError";
		this.status = params.status;
	}
};
var UrbitAuthError = class extends Error {
	constructor(message) {
		super(message);
		this.name = "UrbitAuthError";
	}
};
// extensions/tlon/src/urbit/fetch.ts
async function urbitFetch(params) {
	const validated = validateUrbitBaseUrl(params.baseUrl);
	if (!validated.ok) throw new UrbitUrlError(validated.error);
	const url = new URL(params.path, validated.baseUrl).toString();
	const guarded = await fetchWithSsrFGuard({
		url,
		beforeRequest: params.beforeRequest,
		init: params.init,
		timeoutMs: params.timeoutMs,
		maxRedirects: params.maxRedirects,
		signal: params.signal,
		policy: params.ssrfPolicy,
		auditContext: params.auditContext
	});
	return {
		...guarded,
		release: async () => {
			if (!guarded.response.bodyUsed) guarded.response.body?.cancel().catch(() => void 0);
			await guarded.release();
		}
	};
}
// extensions/tlon/src/urbit/auth.ts
const MAX_AUTH_BODY_DRAIN_BYTES = 65536;
async function authenticate(url, code, options = {}) {
	const { response, release } = await urbitFetch({
		baseUrl: url,
		path: "/~/login",
		init: {
			method: "POST",
			headers: { "Content-Type": "application/x-www-form-urlencoded" },
			body: new URLSearchParams({ password: code }).toString()
		},
		ssrfPolicy: options.ssrfPolicy,
		beforeRequest: options.beforeRequest,
		timeoutMs: 15e3,
		maxRedirects: 3,
		auditContext: "tlon-urbit-login"
	});
	try {
		if (!response.ok) throw new UrbitAuthError(`Login failed with status ${response.status}`);
		await readResponseTextLimited(response, MAX_AUTH_BODY_DRAIN_BYTES).catch(() => void 0);
		const cookie = response.headers.get("set-cookie");
		if (!cookie) throw new UrbitAuthError("No authentication cookie received");
		return cookie;
	} finally {
		await release();
	}
}
// extensions/tlon/src/urbit/context.ts
function normalizeUrbitCookie(cookie) {
	return cookie.split(";")[0] ?? cookie;
}
function getUrbitContext(url, ship) {
	const validated = validateUrbitBaseUrl(url);
	if (!validated.ok) throw new UrbitUrlError(validated.error);
	return {
		baseUrl: validated.baseUrl,
		ship: (ship?.replace(/^~/, "") ?? validated.hostname.split(".")[0] ?? validated.hostname).trim()
	};
}
// extensions/tlon/src/urbit/story.ts
function matchMarkdownDestination(text, image) {
	const prefix = (image ? /^!\[([^\]]*)\]\(/ : /^\[([^\]]+)\]\(/).exec(text);
	if (!prefix) return null;
	const start = prefix[0].length;
	let depth = 0;
	for (let end = start; end < text.length; end++) if (text[end] === "\\") end++;
	else if (text[end] === "(") depth++;
	else if (text[end] === ")") {
		if (depth === 0) return end > start ? [
			text.slice(0, end + 1),
			prefix[1],
			text.slice(start, end)
		] : null;
		depth--;
	}
	return null;
}
function matchBareUrl(text) {
	let url = /^https?:\/\/[^\s<>"\]]+/.exec(text)?.[0];
	if (!url) return null;
	let unbalanced = url.split(")").length - url.split("(").length;
	while (/[.,;:!?(]$/.test(url) || url.endsWith(")") && unbalanced > 0) {
		unbalanced += url.endsWith(")") ? -1 : url.endsWith("(") ? 1 : 0;
		url = url.slice(0, -1);
	}
	return /^https?:\/\/./.test(url) ? [url, url] : null;
}
const INLINE_MARKDOWN_RULES = [
	{
		pattern: /^(~[a-z][-a-z0-9]*)/,
		render: (match) => ({ ship: expectDefined(match[1], "ship mention capture") })
	},
	{
		pattern: /^\*\*(.+?)\*\*|^__(.+?)__/,
		render: (match) => ({ bold: parseInlineMarkdown(expectDefined(match[1] ?? match[2], "bold body capture")) })
	},
	{
		pattern: /^\*([^*]+?)\*|^_([^_]+?)_(?![a-zA-Z0-9])/,
		render: (match) => ({ italics: parseInlineMarkdown(expectDefined(match[1] ?? match[2], "italic body capture")) })
	},
	{
		pattern: /^~~(.+?)~~/,
		render: (match) => ({ strike: parseInlineMarkdown(expectDefined(match[1], "strikethrough body capture")) })
	},
	{
		pattern: /^`([^`]+)`/,
		render: (match) => ({ "inline-code": expectDefined(match[1], "inline code capture") })
	},
	{
		pattern: (text) => matchMarkdownDestination(text, false),
		render: (match) => ({ link: {
			href: expectDefined(match[2], "link URL capture"),
			content: expectDefined(match[1], "link text capture")
		} })
	},
	{
		pattern: (text) => matchMarkdownDestination(text, true),
		render: (match) => ({ imageBlock: {
			src: expectDefined(match[2], "image URL capture"),
			alt: expectDefined(match[1], "image alt capture")
		} })
	},
	{
		pattern: matchBareUrl,
		render: (match) => {
			const url = expectDefined(match[1], "plain URL capture");
			return { link: {
				href: url,
				content: url
			} };
		}
	},
	{
		pattern: /^(?:(?!https?:\/\/)[^*_`~[#\n!])+/,
		render: (match) => expectDefined(match[0], "plain text match")
	}
];
function parseInlineMarkdown(text) {
	const result = [];
	let remaining = text;
	while (remaining.length > 0) {
		let consumed = 1;
		let inline = remaining.charAt(0);
		for (const rule of INLINE_MARKDOWN_RULES) {
			const match = typeof rule.pattern === "function" ? rule.pattern(remaining) : remaining.match(rule.pattern);
			if (match) {
				inline = rule.render(match);
				consumed = match[0].length;
				break;
			}
		}
		result.push(inline);
		remaining = remaining.slice(consumed);
	}
	return mergeAdjacentStrings(result);
}
const HEADING_TAGS = [
	"h1",
	"h2",
	"h3",
	"h4",
	"h5",
	"h6"
];
function mergeAdjacentStrings(inlines) {
	const result = [];
	for (const item of inlines) {
		const last = result.at(-1);
		if (typeof item === "string" && typeof last === "string") result.splice(-1, 1, last + item);
		else result.push(item);
	}
	return result;
}
function createImageBlock(src, alt = "") {
	return { block: { image: {
		src,
		height: 0,
		width: 0,
		alt
	} } };
}
function isImageUrl(url) {
	const imageExtensions = /\.(jpg|jpeg|png|gif|webp|svg|bmp|ico)$/i;
	let path = url.split(/[?#]/, 1)[0] ?? url;
	try {
		path = new URL(url).pathname;
	} catch {}
	return imageExtensions.test(path);
}
function hoistImageBlocks(inlines, imageBlocks) {
	const wrap = (content, make) => content.length > 0 ? [make(content)] : [];
	return mergeAdjacentStrings(inlines.flatMap((inline) => {
		if (typeof inline !== "object") return [inline];
		if ("imageBlock" in inline) {
			imageBlocks.push(createImageBlock(inline.imageBlock.src, inline.imageBlock.alt));
			return [];
		}
		if ("bold" in inline) return wrap(hoistImageBlocks(inline.bold, imageBlocks), (bold) => ({ bold }));
		if ("italics" in inline) return wrap(hoistImageBlocks(inline.italics, imageBlocks), (italics) => ({ italics }));
		if ("strike" in inline) return wrap(hoistImageBlocks(inline.strike, imageBlocks), (strike) => ({ strike }));
		if ("blockquote" in inline) return wrap(hoistImageBlocks(inline.blockquote, imageBlocks), (blockquote) => ({ blockquote }));
		return [inline];
	}));
}
function parseInlinesWithBreaks(text) {
	const withBreaks = [];
	const imageBlocks = [];
	for (const inline of hoistImageBlocks(parseInlineMarkdown(text), imageBlocks)) {
		if (typeof inline !== "string" || !inline.includes("\n")) {
			withBreaks.push(inline);
			continue;
		}
		const parts = inline.split("\n");
		for (const [index, part] of parts.entries()) {
			if (part) withBreaks.push(part);
			if (index < parts.length - 1) withBreaks.push({ break: null });
		}
	}
	return {
		inlines: withBreaks,
		imageBlocks
	};
}
const MARKDOWN_LIST_ITEM_PATTERN = /^([ \t]*)([-+*]|\d{1,9}[.)])(?:([ \t]+)(.*))?$/;
function isMarkdownThematicBreak(text) {
	return /^(?:(?:\*\s*){3,}|(?:-\s*){3,}|(?:_\s*){3,})$/.test(text);
}
function whitespaceColumns(text, startColumn = 0) {
	let column = startColumn;
	for (const char of text) column += char === "	" ? 4 - column % 4 : 1;
	return column;
}
function parseMarkdownListItem(line) {
	const match = line.match(MARKDOWN_LIST_ITEM_PATTERN);
	if (!match || isMarkdownThematicBreak(line.trim())) return;
	const marker = expectDefined(match[2], "list marker capture");
	const markerType = /^\d/.test(marker) ? "ordered" : "unordered";
	const padding = match[3] ?? " ";
	const sourceBody = match[4] ?? "";
	let body = sourceBody;
	const task = body.match(/^\[([\t xX])\](?:\s+(.*))?$/);
	let checked;
	if (task) {
		checked = expectDefined(task[1], "task state capture").toLowerCase() === "x";
		body = task[2] ?? "";
	}
	const { inlines, imageBlocks } = parseInlinesWithBreaks(body);
	const indent = whitespaceColumns(expectDefined(match[1], "list indent capture"));
	const markerEnd = indent + marker.length;
	const contentIndent = whitespaceColumns(padding, markerEnd);
	return {
		indent,
		contentIndent,
		markerType,
		markerKey: markerType === "ordered" ? marker.slice(-1) : marker,
		...markerType === "ordered" ? { orderedStart: Number.parseInt(marker, 10) } : {},
		hasSourceBody: sourceBody.length > 0,
		hasBlockBody: sourceBody.length > 0 && (contentIndent - markerEnd >= 5 || /^(`{3,}|~{3,})/.test(sourceBody) || sourceBody.startsWith(">") || /^#{1,6}(?:\s|$)/.test(sourceBody) || isMarkdownThematicBreak(sourceBody) || /^(?:[-+*]|\d{1,9}[.)])(?:\s|$)/.test(sourceBody)),
		hasImages: imageBlocks.length > 0,
		content: inlines,
		...checked === void 0 ? {} : { checked }
	};
}
function lineIndent(line) {
	return whitespaceColumns(line.match(/^[ \t]*/)?.[0] ?? "");
}
function startsTopLevelStoryBlock(line) {
	return /^(#{1,6})\s+(.+)$/.test(line) || line.startsWith("```") || line.startsWith("> ") || /^(-{3,}|\*{3,})$/.test(line.trim());
}
function listItemContent(item) {
	return item.checked === void 0 ? item.content : [{ task: {
		checked: item.checked,
		content: item.content
	} }];
}
function canInterruptWithListItem(item) {
	return item.hasSourceBody && (item.markerType === "unordered" || item.orderedStart === 1);
}
function parseListingBlock(lines, startIndex, first) {
	if (!first || first.indent >= 4 || first.markerType === "ordered" && first.orderedStart !== 1) return;
	function parseLevel(index, minIndent, firstItem) {
		const items = [];
		const markerKey = firstItem.markerKey;
		const markerType = firstItem.markerType;
		let allTasks = true;
		let cursor = index;
		while (cursor < lines.length) {
			const item = cursor === index ? firstItem : parseMarkdownListItem(expectDefined(lines[cursor], "list line index"));
			if (!item || item.indent < minIndent || item.indent > minIndent + 3 || item.markerKey !== markerKey) break;
			if (item.hasBlockBody || item.hasImages) return;
			allTasks &&= item.checked !== void 0;
			cursor++;
			while (cursor < lines.length) {
				const continuationLine = expectDefined(lines[cursor], "continuation line index");
				if (continuationLine.trim() === "") {
					let nextContentIndex = cursor + 1;
					while (lines[nextContentIndex]?.trim() === "") nextContentIndex++;
					const nextContent = lines.at(nextContentIndex);
					if (nextContent === void 0) break;
					if (parseMarkdownListItem(nextContent)) {
						cursor = nextContentIndex;
						continue;
					}
					if (lineIndent(nextContent) > item.indent) return;
					break;
				}
				if (parseMarkdownListItem(continuationLine)) break;
				if (lineIndent(continuationLine) <= item.indent && startsTopLevelStoryBlock(continuationLine)) break;
				return;
			}
			const childLine = lines.at(cursor);
			const child = childLine === void 0 ? void 0 : parseMarkdownListItem(childLine);
			if (child !== void 0 && child.markerKey === markerKey && child.indent >= minIndent && child.indent <= minIndent + 3 && child.indent < item.contentIndent) {
				items.push({ item: listItemContent(item) });
				continue;
			}
			if (child && child.markerKey !== markerKey && !canInterruptWithListItem(child)) return;
			if (child && child.indent >= item.contentIndent && !canInterruptWithListItem(child)) return;
			if (child && child.indent > item.indent) {
				if (child.indent < item.contentIndent || child.indent >= item.contentIndent + 4) return;
				const nested = parseLevel(cursor, item.contentIndent, child);
				if (!nested) return;
				items.push({ list: {
					type: nested.type,
					contents: listItemContent(item),
					items: nested.items
				} });
				cursor = nested.nextIndex;
				const strandedChildLine = lines.at(cursor);
				const strandedChild = strandedChildLine === void 0 ? void 0 : parseMarkdownListItem(strandedChildLine);
				if (!(strandedChild !== void 0 && strandedChild.markerKey === markerKey && strandedChild.indent >= minIndent && strandedChild.indent <= minIndent + 3 && strandedChild.indent < item.contentIndent) && strandedChild && strandedChild.indent > item.indent) return;
				let trailingIndex = cursor;
				while (lines[trailingIndex]?.trim() === "") trailingIndex++;
				const trailingLine = lines.at(trailingIndex);
				if (trailingLine !== void 0 && !parseMarkdownListItem(trailingLine) && lineIndent(trailingLine) > item.indent) return;
			} else items.push({ item: listItemContent(item) });
		}
		return {
			type: markerType === "unordered" && allTasks && items.length > 0 ? "tasklist" : markerType,
			items,
			nextIndex: cursor
		};
	}
	const parsed = parseLevel(startIndex, 0, first);
	if (!parsed) return;
	return {
		verses: [{ block: { listing: { list: {
			type: parsed.type,
			contents: [],
			items: parsed.items
		} } } }],
		nextIndex: parsed.nextIndex
	};
}
function markdownToStory(markdown) {
	const story = [];
	const lines = markdown.split("\n");
	let i = 0;
	let preservedListMarkerKey;
	while (i < lines.length) {
		const line = expectDefined(lines[i], "Markdown line index is in bounds");
		const lineListItem = parseMarkdownListItem(line);
		if (line.trim() !== "" && preservedListMarkerKey !== void 0 && (lineListItem !== void 0 ? lineListItem.markerKey !== preservedListMarkerKey : lineIndent(line) === 0)) preservedListMarkerKey = void 0;
		if (line.startsWith("```")) {
			const lang = line.slice(3).trim() || "plaintext";
			const codeLines = [];
			i++;
			while (true) {
				const codeLine = lines.at(i);
				if (codeLine === void 0 || codeLine.startsWith("```")) break;
				codeLines.push(codeLine);
				i++;
			}
			story.push({ block: { code: {
				code: codeLines.join("\n"),
				lang
			} } });
			i++;
			continue;
		}
		const headerMatch = line.match(/^(#{1,6})\s+(.+)$/);
		if (headerMatch) {
			const tag = HEADING_TAGS[expectDefined(headerMatch[1], "header marker capture").length - 1] ?? "h6";
			const imageBlocks = [];
			const content = hoistImageBlocks(parseInlineMarkdown(expectDefined(headerMatch[2], "header body capture")), imageBlocks);
			if (content.length > 0) story.push({ block: { header: {
				tag,
				content
			} } });
			story.push(...imageBlocks);
			i++;
			continue;
		}
		if (/^(-{3,}|\*{3,})$/.test(line.trim())) {
			story.push({ block: { rule: null } });
			i++;
			continue;
		}
		if (line.startsWith("> ")) {
			const quoteLines = [];
			while (true) {
				const quoteLine = lines.at(i);
				if (quoteLine === void 0 || !quoteLine.startsWith("> ")) break;
				quoteLines.push(quoteLine.slice(2));
				i++;
			}
			const quoteText = quoteLines.join("\n");
			const imageBlocks = [];
			const inline = hoistImageBlocks([{ blockquote: parseInlineMarkdown(quoteText) }], imageBlocks);
			if (inline.length > 0) story.push({ inline });
			story.push(...imageBlocks);
			continue;
		}
		if (line.trim() === "") {
			i++;
			continue;
		}
		const preservesLooseList = preservedListMarkerKey !== void 0 && lineListItem?.markerKey === preservedListMarkerKey;
		const listing = preservesLooseList ? void 0 : parseListingBlock(lines, i, lineListItem);
		if (listing) {
			story.push(...listing.verses);
			i = listing.nextIndex;
			preservedListMarkerKey = void 0;
			continue;
		}
		if (lineListItem) preservedListMarkerKey = lineListItem.markerKey;
		let preserveListText = preservesLooseList || MARKDOWN_LIST_ITEM_PATTERN.test(line);
		const paragraphLines = [];
		while (true) {
			const paragraphLine = lines.at(i);
			if (paragraphLine === void 0 || paragraphLine.trim() === "" || startsTopLevelStoryBlock(paragraphLine)) break;
			if (!preserveListText && MARKDOWN_LIST_ITEM_PATTERN.test(paragraphLine)) {
				const item = parseMarkdownListItem(paragraphLine);
				const candidate = parseListingBlock(lines, i, item);
				if (item?.hasSourceBody === true && candidate) break;
				preserveListText = true;
				if (item) preservedListMarkerKey = item.markerKey;
			}
			paragraphLines.push(paragraphLine);
			i++;
		}
		if (paragraphLines.length > 0) {
			const { inlines, imageBlocks } = parseInlinesWithBreaks(paragraphLines.join("\n"));
			if (inlines.length > 0) story.push({ inline: inlines });
			story.push(...imageBlocks);
		}
	}
	return story;
}
// extensions/tlon/src/urbit/send.ts
function createTlonSendReceipt(params) {
	return createMessageReceiptFromOutboundResults({
		results: [{
			channel: "tlon",
			messageId: params.messageId,
			conversationId: params.conversationId
		}],
		threadId: params.conversationId,
		kind: params.kind
	});
}
async function sendDm({ text, ...params }) {
	return sendDmWithStory({
		...params,
		story: markdownToStory(text),
		kind: "text"
	});
}
async function sendDmWithStory({ toShip, ...params }) {
	return sendChatWithStory({
		...params,
		target: {
			kind: "dm",
			ship: toShip
		}
	});
}
async function sendClubMessage({ text, ...params }) {
	return sendClubMessageWithStory({
		...params,
		story: markdownToStory(text),
		kind: "text"
	});
}
async function sendClubMessageWithStory({ clubId, ...params }) {
	return sendChatWithStory({
		...params,
		target: {
			kind: "club",
			clubId
		}
	});
}
async function sendChatWithStory({ api, fromShip, target, story, kind = "unknown" }) {
	const sentAt = Date.now();
	const id = `${fromShip}/${scot("ud", da.fromUnix(sentAt))}`;
	const diff = {
		id,
		delta: { add: {
			memo: {
				content: story,
				author: fromShip,
				sent: sentAt
			},
			kind: null,
			time: null
		} }
	};
	const conversationId = target.kind === "dm" ? target.ship : `club:${target.clubId}`;
	await api.poke({
		app: "chat",
		mark: target.kind === "dm" ? "chat-dm-action" : "chat-club-action",
		json: target.kind === "dm" ? {
			ship: target.ship,
			diff
		} : {
			id: target.clubId,
			diff: {
				uid: "0v0",
				delta: { writ: diff }
			}
		}
	});
	return {
		channel: "tlon",
		messageId: id,
		receipt: createTlonSendReceipt({
			messageId: id,
			conversationId,
			kind
		})
	};
}
async function sendGroupMessage({ text, ...params }) {
	return sendGroupMessageWithStory({
		...params,
		story: markdownToStory(text),
		kind: "text"
	});
}
async function sendGroupMessageWithStory({ api, fromShip, hostShip, channelName, story, replyToId, kind = "unknown" }) {
	const sentAt = Date.now();
	let formattedReplyId = replyToId;
	if (replyToId && /^\d+$/.test(replyToId)) formattedReplyId = scot("ud", BigInt(replyToId));
	const memo = {
		content: story,
		author: fromShip,
		sent: sentAt
	};
	const action = { channel: {
		nest: `chat/${hostShip}/${channelName}`,
		action: { post: formattedReplyId ? { reply: {
			id: formattedReplyId,
			action: { add: memo }
		} } : { add: {
			...memo,
			kind: "/chat",
			blob: null,
			meta: null
		} } }
	} };
	await api.poke({
		app: "channels",
		mark: "channel-action-1",
		json: action
	});
	const messageId = `${fromShip}/${sentAt}`;
	return {
		channel: "tlon",
		messageId,
		receipt: createTlonSendReceipt({
			messageId,
			conversationId: `${hostShip}/${channelName}`,
			kind
		})
	};
}
function buildMediaStory(text, mediaUrl) {
	const story = [];
	const cleanText = text?.trim() ?? "";
	const cleanUrl = mediaUrl?.trim() ?? "";
	if (cleanText) story.push(...markdownToStory(cleanText));
	if (cleanUrl && isImageUrl(cleanUrl)) story.push(createImageBlock(cleanUrl, ""));
	else if (cleanUrl) story.push({ inline: [{ link: {
		href: cleanUrl,
		content: cleanUrl
	} }] });
	return story.length > 0 ? story : [{ inline: [""] }];
}
// extensions/tlon/src/urbit/channel-ops.ts
async function putUrbitChannel(deps, params) {
	return await urbitFetch({
		baseUrl: deps.baseUrl,
		path: `/~/channel/${deps.channelId}`,
		init: {
			method: "PUT",
			headers: {
				"Content-Type": "application/json",
				Cookie: deps.cookie
			},
			body: JSON.stringify(params.body)
		},
		ssrfPolicy: deps.ssrfPolicy,
		timeoutMs: params.timeoutMs,
		auditContext: params.auditContext,
		beforeRequest: params.beforeRequest
	});
}
const TLON_ERROR_BODY_LIMIT_BYTES = 16384;
async function pokeUrbitChannel(deps, params) {
	const pokeId = Date.now();
	const { response, release } = await putUrbitChannel(deps, {
		body: [{
			id: pokeId,
			action: "poke",
			ship: deps.ship,
			app: params.app,
			mark: params.mark,
			json: params.json
		}],
		auditContext: params.auditContext,
		timeoutMs: params.timeoutMs,
		beforeRequest: params.beforeRequest
	});
	try {
		if (!response.ok && response.status !== 204) {
			const errorText = await readResponseTextLimited(response, TLON_ERROR_BODY_LIMIT_BYTES).catch(() => "");
			throw new UrbitHttpError({
				operation: "Poke",
				status: response.status,
				bodyText: errorText || void 0
			});
		}
		return pokeId;
	} finally {
		await release();
	}
}
async function scryUrbitPath(deps, params) {
	const scryPath = `/~/scry${params.path}`;
	const { response, release } = await urbitFetch({
		baseUrl: deps.baseUrl,
		path: scryPath,
		init: {
			method: "GET",
			headers: { Cookie: deps.cookie }
		},
		ssrfPolicy: deps.ssrfPolicy,
		beforeRequest: deps.beforeRequest,
		timeoutMs: 3e4,
		auditContext: params.auditContext
	});
	try {
		if (!response.ok) throw new UrbitHttpError({
			operation: `Scry for path ${params.path}`,
			status: response.status
		});
		return await readProviderJsonResponse(response, `Tlon scry response for path ${params.path}`);
	} finally {
		await release();
	}
}
async function openUrbitChannelStep(deps, params) {
	const { response, release } = await putUrbitChannel(deps, {
		...params,
		timeoutMs: 3e4
	});
	try {
		if (!response.ok && response.status !== 204) throw new UrbitHttpError({
			operation: params.operation,
			status: response.status
		});
	} finally {
		await release();
	}
}
async function ensureUrbitChannelOpen(deps, params) {
	await openUrbitChannelStep(deps, {
		body: params.createBody,
		auditContext: params.createAuditContext,
		operation: "Channel creation",
		beforeRequest: params.beforeRequest
	});
	await openUrbitChannelStep(deps, {
		body: [{
			id: Date.now(),
			action: "poke",
			ship: deps.ship,
			app: "hood",
			mark: "helm-hi",
			json: "Opening API channel"
		}],
		auditContext: "tlon-urbit-channel-wake",
		operation: "Channel activation",
		beforeRequest: params.beforeRequest
	});
}
// extensions/tlon/src/urbit/sse-client.ts
const MAX_SSE_PAYLOAD_BYTES = 16777216;
const MAX_RECONNECT_ATTEMPTS = 10;
const SSE_STALL_TIMEOUT_MS = 6e4;
function parseUrbitSsePayload(data) {
	if (Buffer.byteLength(data, "utf8") > MAX_SSE_PAYLOAD_BYTES) throw new Error("Tlon Urbit SSE payload exceeds 16 MiB limit");
	try {
		return JSON.parse(data);
	} catch (cause) {
		throw new Error("Tlon Urbit SSE event was malformed JSON", { cause });
	}
}
function parseUrbitSseEventId(value) {
	const trimmed = value.trim();
	if (!/^\d+$/.test(trimmed)) return null;
	const parsed = Number(trimmed);
	return Number.isSafeInteger(parsed) ? parsed : null;
}
var UrbitSSEClient = class {
	constructor(url, cookie, options = {}) {
		this.subscriptions = [];
		this.eventHandlers = /* @__PURE__ */ new Map();
		this.aborted = false;
		this.streamController = null;
		this.reconnectAttempts = 0;
		this.isConnected = false;
		this.streamRelease = null;
		this.lastHeardEventId = -1;
		this.lastAcknowledgedEventId = -1;
		this.ackThreshold = 20;
		this.reconnectAbortController = new AbortController();
		const ctx = getUrbitContext(url, options.ship);
		this.url = ctx.baseUrl;
		this.cookie = normalizeUrbitCookie(cookie);
		this.ship = ctx.ship;
		this.channelId = `${Math.floor(Date.now() / 1e3)}-${randomUUID()}`;
		this.onReconnect = options.onReconnect ?? null;
		this.logger = options.logger ?? {};
		this.ssrfPolicy = options.ssrfPolicy;
	}
	channelRequestContext() {
		return {
			baseUrl: this.url,
			cookie: this.cookie,
			ship: this.ship,
			channelId: this.channelId,
			ssrfPolicy: this.ssrfPolicy
		};
	}
	resetChannelIdentity() {
		this.channelId = `${Math.floor(Date.now() / 1e3)}-${randomUUID()}`;
		this.lastHeardEventId = -1;
		this.lastAcknowledgedEventId = -1;
	}
	async createCurrentChannel() {
		await ensureUrbitChannelOpen(this.channelRequestContext(), {
			createBody: this.subscriptions,
			createAuditContext: "tlon-urbit-channel-create",
			beforeRequest: () => this.reconnectAbortController.signal.throwIfAborted()
		});
	}
	async subscribe(params) {
		const subId = this.subscriptions.length + 1;
		const subscription = {
			id: subId,
			action: "subscribe",
			ship: this.ship,
			app: params.app,
			path: params.path
		};
		this.subscriptions.push(subscription);
		this.eventHandlers.set(subId, {
			event: params.event,
			err: params.err,
			quit: params.quit
		});
		if (this.isConnected) try {
			await this.sendSubscription(subscription);
		} catch (error) {
			this.eventHandlers.get(subId)?.err?.(error);
		}
		return subId;
	}
	async sendSubscription(subscription) {
		const { response, release } = await putUrbitChannel(this.channelRequestContext(), {
			body: [subscription],
			timeoutMs: 3e4,
			auditContext: "tlon-urbit-subscribe"
		});
		try {
			if (!response.ok && response.status !== 204) {
				const errorText = await readResponseTextLimited(response, 16384).catch(() => "");
				const detail = errorText ? redactUrbitErrorText(errorText) : "";
				throw new Error(`Subscribe failed: ${response.status}${detail ? ` - ${detail}` : ""}`);
			}
		} finally {
			await release();
		}
	}
	async connect() {
		this.lastHeardEventId = -1;
		this.lastAcknowledgedEventId = -1;
		await this.createCurrentChannel();
		await this.openStream();
		this.isConnected = true;
		this.reconnectAttempts = 0;
	}
	async openStream() {
		const controller = new AbortController();
		const timeoutId = setTimeout(() => controller.abort(), 6e4);
		this.streamController = controller;
		let stream;
		try {
			stream = await urbitFetch({
				baseUrl: this.url,
				path: `/~/channel/${this.channelId}`,
				init: {
					method: "GET",
					headers: {
						Accept: "text/event-stream",
						Cookie: this.cookie
					}
				},
				ssrfPolicy: this.ssrfPolicy,
				signal: AbortSignal.any([controller.signal, this.reconnectAbortController.signal]),
				beforeRequest: () => this.reconnectAbortController.signal.throwIfAborted(),
				auditContext: "tlon-urbit-sse-stream"
			});
		} finally {
			clearTimeout(timeoutId);
		}
		const { response, release } = stream;
		if (this.reconnectAbortController.signal.aborted) {
			await release();
			this.reconnectAbortController.signal.throwIfAborted();
		}
		this.streamRelease = release;
		if (!response.ok || !response.body) {
			this.streamRelease = null;
			await release();
			if (!response.ok) throw new UrbitHttpError({
				operation: "Stream connection",
				status: response.status
			});
			return;
		}
		this.processStream(response.body).catch((error) => {
			if (!this.aborted) {
				this.logger.error?.(`Stream error: ${String(error)}`);
				for (const { err } of this.eventHandlers.values()) err?.(error);
			}
		});
	}
	async processStream(body) {
		if (!body) return;
		const stream = body instanceof ReadableStream ? Readable.fromWeb(body) : body;
		const streamController = this.streamController;
		const watchdog = createArmableStallWatchdog({
			label: "tlon-sse",
			timeoutMs: SSE_STALL_TIMEOUT_MS,
			onTimeout: ({ idleMs }) => {
				const error = /* @__PURE__ */ new Error(`Tlon Urbit SSE stream stalled: no data for ${Math.round(idleMs / 1e3)}s`);
				streamController?.abort(error);
				if (stream instanceof Readable) stream.destroy(error);
			}
		});
		watchdog.arm();
		const decoder = new TextDecoder();
		let buffer = "";
		let bufferBytes = 0;
		let pendingDelimiterNewline = false;
		let pendingCarriageReturn = false;
		const appendPending = (text) => {
			const previousCodeUnit = buffer.charCodeAt(buffer.length - 1);
			const firstCodeUnit = text.charCodeAt(0);
			const joinsSurrogatePair = previousCodeUnit >= 55296 && previousCodeUnit <= 56319 && firstCodeUnit >= 56320 && firstCodeUnit <= 57343;
			const nextBytes = bufferBytes + Buffer.byteLength(text, "utf8") - (joinsSurrogatePair ? 2 : 0);
			if (nextBytes > MAX_SSE_PAYLOAD_BYTES) throw new Error("Tlon Urbit SSE stream buffer exceeded 16 MiB limit");
			buffer += text;
			bufferBytes = nextBytes;
		};
		const consumeText = async (rawText) => {
			if (rawText.length === 0) return;
			const startsWithPendingLineFeed = pendingCarriageReturn && rawText.startsWith("\n");
			pendingCarriageReturn = rawText.endsWith("\r");
			const text = (startsWithPendingLineFeed ? rawText.slice(1) : rawText).replace(/\r\n?/g, "\n");
			let offset = 0;
			if (pendingDelimiterNewline && text.length > 0) {
				pendingDelimiterNewline = false;
				if (text.startsWith("\n")) {
					await this.processEvent(buffer);
					buffer = "";
					bufferBytes = 0;
					offset = 1;
				} else appendPending("\n");
			}
			while (offset < text.length) {
				const eventEnd = text.indexOf("\n\n", offset);
				if (eventEnd === -1) {
					const endsWithNewline = text.endsWith("\n");
					appendPending(text.slice(offset, endsWithNewline ? -1 : void 0));
					pendingDelimiterNewline = endsWithNewline;
					return;
				}
				appendPending(text.slice(offset, eventEnd));
				await this.processEvent(buffer);
				buffer = "";
				bufferBytes = 0;
				offset = eventEnd + 2;
			}
		};
		try {
			for await (const chunk of stream) {
				if (this.aborted) break;
				watchdog.disarm();
				if (typeof chunk === "string") {
					await consumeText(decoder.decode());
					await consumeText(chunk);
				} else await consumeText(decoder.decode(chunk, { stream: true }));
				watchdog.arm();
			}
			await consumeText(decoder.decode());
		} finally {
			watchdog.stop();
			if (this.streamRelease) {
				const release = this.streamRelease;
				this.streamRelease = null;
				await release();
			}
			this.streamController = null;
			if (!this.aborted) {
				this.isConnected = false;
				this.logger.log?.("[SSE] Stream ended, attempting reconnection...");
				await this.attemptReconnect();
			}
		}
	}
	async processEvent(eventData) {
		const lines = eventData.split(/\r\n|\r|\n/);
		const dataLines = [];
		let eventId = null;
		for (const line of lines) {
			if (line.startsWith("id:")) eventId = parseUrbitSseEventId(line.slice(3).trim());
			if (line.startsWith("data:")) {
				const value = line.slice(5);
				dataLines.push(value.startsWith(" ") ? value.slice(1) : value);
			}
		}
		const data = dataLines.join("\n");
		if (!data) return;
		let parsed;
		try {
			parsed = parseUrbitSsePayload(data);
		} catch (error) {
			this.logger.error?.(`Error parsing SSE event: ${String(error)}`);
			await this.acknowledgeHandledEventIfNeeded(eventId);
			return;
		}
		if (parsed.response === "quit") {
			if (parsed.id) {
				const handlers = this.eventHandlers.get(parsed.id);
				if (handlers?.quit) handlers.quit();
			}
		} else if (parsed.id && this.eventHandlers.has(parsed.id)) {
			const { event } = this.eventHandlers.get(parsed.id) ?? {};
			if (event && parsed.json) await event(parsed.json);
		} else if (parsed.json) {
			for (const { event } of this.eventHandlers.values()) if (event) await event(parsed.json);
		}
		await this.acknowledgeHandledEventIfNeeded(eventId);
	}
	async acknowledgeHandledEventIfNeeded(eventId) {
		if (eventId === null || eventId <= this.lastAcknowledgedEventId) return;
		this.lastHeardEventId = Math.max(this.lastHeardEventId, eventId);
		if (this.lastHeardEventId - this.lastAcknowledgedEventId <= this.ackThreshold) return;
		await this.ack(this.lastHeardEventId);
	}
	async poke(params) {
		return await pokeUrbitChannel(this.channelRequestContext(), {
			...params,
			auditContext: "tlon-urbit-poke",
			timeoutMs: 3e4
		});
	}
	async scry(path, beforeRequest) {
		return await scryUrbitPath({
			...this.channelRequestContext(),
			beforeRequest
		}, {
			path,
			auditContext: "tlon-urbit-scry"
		});
	}
	updateCookie(newCookie) {
		this.cookie = normalizeUrbitCookie(newCookie);
	}
	async ack(eventId) {
		const ackData = {
			id: Date.now(),
			action: "ack",
			"event-id": eventId
		};
		const { response, release } = await putUrbitChannel(this.channelRequestContext(), {
			body: [ackData],
			timeoutMs: 1e4,
			auditContext: "tlon-urbit-ack"
		});
		try {
			if (!response.ok) throw new Error(`Ack failed with status ${response.status}`);
			this.lastAcknowledgedEventId = eventId;
		} finally {
			await release();
		}
	}
	async attemptReconnect() {
		if (this.aborted) {
			this.logger.log?.("[SSE] Reconnection aborted or disabled");
			return;
		}
		if (this.reconnectAttempts >= MAX_RECONNECT_ATTEMPTS) {
			this.logger.log?.(`[SSE] Max reconnection attempts (${MAX_RECONNECT_ATTEMPTS}) reached. Waiting 10s before resetting...`);
			if (!await this.waitForReconnectDelay(1e4) || this.aborted) return;
			this.reconnectAttempts = 0;
			this.logger.log?.("[SSE] Reconnection attempts reset, resuming reconnection...");
		}
		this.reconnectAttempts += 1;
		const delay = Math.min(1e3 * 2 ** (this.reconnectAttempts - 1), 3e4);
		this.logger.log?.(`[SSE] Reconnection attempt ${this.reconnectAttempts}/${MAX_RECONNECT_ATTEMPTS} in ${delay}ms...`);
		if (!await this.waitForReconnectDelay(delay) || this.aborted) return;
		try {
			if (this.onReconnect) await this.onReconnect(this);
			try {
				await this.openStream();
			} catch (error) {
				if (!(error instanceof UrbitHttpError) || error.status !== 404) throw error;
				this.resetChannelIdentity();
				await this.createCurrentChannel();
				await this.openStream();
			}
			this.isConnected = true;
			this.reconnectAttempts = 0;
			this.logger.log?.("[SSE] Reconnection successful!");
		} catch (error) {
			if (this.aborted) return;
			this.logger.error?.(`[SSE] Reconnection failed: ${String(error)}`);
			await this.attemptReconnect();
		}
	}
	stopReceiving() {
		this.aborted = true;
		this.isConnected = false;
		this.reconnectAbortController.abort();
		this.streamController?.abort();
	}
	async close() {
		this.stopReceiving();
		try {
			const { response, release } = await putUrbitChannel(this.channelRequestContext(), {
				body: [{ action: "delete" }],
				timeoutMs: 3e4,
				auditContext: "tlon-urbit-channel-close"
			});
			try {
				if (!response.ok) throw new UrbitHttpError({
					operation: "Channel close",
					status: response.status
				});
			} finally {
				await release();
			}
		} catch (error) {
			this.logger.error?.(`Error closing channel: ${String(error)}`);
		}
		if (this.streamRelease) {
			const release = this.streamRelease;
			this.streamRelease = null;
			await release();
		}
	}
	async waitForReconnectDelay(delayMs) {
		try {
			await sleepWithAbort(delayMs, this.reconnectAbortController.signal);
			return true;
		} catch (error) {
			if (this.reconnectAbortController.signal.aborted) return false;
			throw error;
		}
	}
};
// extensions/tlon/src/monitor/approval.ts
function createPendingApproval(params) {
	const timestamp = Date.now();
	return {
		id: `${params.type}-${timestamp}-${randomBytes(3).toString("hex")}`,
		type: params.type,
		requestingShip: params.requestingShip,
		...params.clubId !== void 0 ? { clubId: params.clubId } : {},
		...params.clubMode !== void 0 ? { clubMode: params.clubMode } : {},
		...params.verifiedDirect === true ? { verifiedDirect: true } : {},
		channelNest: params.channelNest,
		groupFlag: params.groupFlag,
		messagePreview: params.messagePreview != null ? sliceUtf16Safe(params.messagePreview, 0, 100) : void 0,
		originalMessage: params.originalMessage,
		timestamp
	};
}
function truncate(text, maxLength) {
	if (text.length <= maxLength) return text;
	return sliceUtf16Safe(text, 0, maxLength - 3) + "...";
}
function formatApprovalInstructions(id) {
	return `Reply "approve", "deny", or "block" if this is the only pending request. If multiple are pending, reply "approve ${id}", "deny ${id}", or "block ${id}".`;
}
function formatApprovalRequest(approval) {
	const preview = approval.messagePreview ? `\n"${truncate(approval.messagePreview, 100)}"` : "";
	switch (approval.type) {
		case "club":
		case "dm":
			if (approval.clubId !== void 0) {
				const permission = approval.type === "club" && approval.clubMode === "once" ? "Approving enables this club for automatic replies, including future messages." : "Approving permits this saved message only; it does not enable future messages.";
				const replayLine = approval.originalMessage ? "The reply goes to the club, using its own conversation." : "No message was saved; approval only dismisses this request.";
				return `Group DM ${approval.clubId}: claimed author ${approval.requestingShip} (unverified).${preview}\n\n${permission} Tlon does not authenticate club authors or participants. Input delivered under this club ID can use the agent's normal permitted tools.\n${replayLine} No direct-DM access or owner authority is granted. ` + (approval.type === "club" ? "Deny or block disables this club; no ship is blocked.\n" : "Blocking only dismisses this legacy request; no ship is blocked.\n") + formatApprovalInstructions(approval.id);
			}
			return `New DM request from ${approval.requestingShip}:${preview}\n\n` + formatApprovalInstructions(approval.id);
		case "channel": return `${approval.requestingShip} mentioned you in ${approval.channelNest}:${preview}\n\n` + formatApprovalInstructions(approval.id);
		case "group": return `Group invite from ${approval.requestingShip} to join ${approval.groupFlag}\n\n` + formatApprovalInstructions(approval.id);
	}
	throw new Error("Unsupported approval type");
}
function parseApprovalResponse(text) {
	const match = normalizeLowercaseStringOrEmpty(text).match(/^(approve|deny|block)(?:\s+(.+))?$/);
	if (!match) return null;
	return {
		action: match[1],
		id: match[2]?.trim()
	};
}
function findPendingApproval(pendingApprovals, id) {
	return id ? pendingApprovals.find((approval) => approval.id === id) : pendingApprovals.length === 1 ? pendingApprovals[0] : void 0;
}
function removePendingApproval(pendingApprovals, id) {
	return pendingApprovals.filter((a) => a.id !== id);
}
/**
* DM requests saved before sender provenance was recorded cannot be told apart from unverified
* group DM claims, so their stored message is never replayed; the sender must send it again.
*/
function requiresResendAfterApproval(approval) {
	return approval.type === "dm" && approval.originalMessage !== void 0 && approval.clubId === void 0 && approval.verifiedDirect !== true;
}
function formatApprovalConfirmation(approval, action) {
	if (approval.clubId !== void 0) {
		if (approval.type !== "club") return `Resolved legacy group DM request ${approval.id}. No standing club or direct-DM access was granted; no ship was blocked.`;
		if (action !== "approve") return `Disabled group DM ${approval.clubId}. No ship was blocked. Set its clubRules entry to "allow" to enable it again.`;
		return approval.clubMode === "once" ? `Enabled group DM ${approval.clubId} for automatic replies from unverified input. No direct-DM access or owner authority was granted.` : `Approved this group DM message only. No standing club or direct-DM access was granted.`;
	}
	if (action === "block") return `Blocked ${approval.requestingShip}. They will no longer be able to contact the bot.`;
	const actionText = action === "approve" ? "Approved" : "Denied";
	switch (approval.type) {
		case "club":
		case "dm":
			if (action === "approve") {
				if (requiresResendAfterApproval(approval)) return `${actionText} DM access for ${approval.requestingShip}. They can now message the bot.\nTheir earlier message was saved before this version and its sender cannot be verified, so it was not processed. Ask ${approval.requestingShip} to send it again.`;
				return `${actionText} DM access for ${approval.requestingShip}. They can now message the bot.`;
			}
			return `${actionText} DM request from ${approval.requestingShip}.`;
		case "channel":
			if (action === "approve") return `${actionText} ${approval.requestingShip} for ${approval.channelNest}. They can now interact in this channel.`;
			return `${actionText} ${approval.requestingShip} for ${approval.channelNest}.`;
		case "group":
			if (action === "approve") return `${actionText} group invite from ${approval.requestingShip} to ${approval.groupFlag}. Joining group...`;
			return `${actionText} group invite from ${approval.requestingShip} to ${approval.groupFlag}.`;
	}
	throw new Error("Unsupported approval type");
}
function parseAdminCommand(text) {
	const trimmed = normalizeLowercaseStringOrEmpty(text);
	if (trimmed === "blocked") return { type: "blocked" };
	if (trimmed === "pending") return { type: "pending" };
	const unblockMatch = trimmed.match(/^unblock\s+(~[\w-]+)$/);
	if (unblockMatch) return {
		type: "unblock",
		ship: expectDefined(unblockMatch[1], "unblock ship capture")
	};
	return null;
}
function formatBlockedList(ships) {
	if (ships.length === 0) return "No ships are currently blocked.";
	return `Blocked ships (${ships.length}):\n${ships.map((s) => `• ${s}`).join("\n")}`;
}
function formatPendingList(approvals) {
	if (approvals.length === 0) return "No pending approval requests.";
	return `Pending approvals (${approvals.length}):\n${approvals.map((a) => a.clubId !== void 0 ? `• ${a.id}: group DM ${a.clubId} (unverified)` : `• ${a.id}: ${a.type} from ${a.requestingShip}`).join("\n")}`;
}
// extensions/tlon/src/monitor/approval-runtime.ts
function createTlonApprovalRuntime(params) {
	const { api, runtime, botShipName, state, processApprovedMessage, refreshWatchedChannels } = params;
	let approvalOverflowNoticeSent = false;
	let approvalOverflowNoticeAttempts = 0;
	const savePendingApprovals = async (required = false) => {
		try {
			await putTlonSetting(api, "pendingApprovals", JSON.stringify(state.pendingApprovals));
		} catch (err) {
			runtime.error?.(`[tlon] Failed to save pending approvals: ${String(err)}`);
			if (required) throw err;
		}
	};
	const addToDmAllowlist = async (ship) => {
		const normalizedShip = normalizeShip(ship);
		const nextAllowlist = state.effectiveDmAllowlist.includes(normalizedShip) ? state.effectiveDmAllowlist : [...state.effectiveDmAllowlist, normalizedShip];
		state.effectiveDmAllowlist = nextAllowlist;
		try {
			await putTlonSetting(api, "dmAllowlist", nextAllowlist);
			runtime.log?.(`[tlon] Added ${normalizedShip} to dmAllowlist`);
		} catch (err) {
			runtime.error?.(`[tlon] Failed to update dmAllowlist: ${String(err)}`);
		}
	};
	const addToChannelAllowlist = async (ship, channelNest) => {
		const normalizedShip = normalizeShip(ship);
		const currentSettings = state.currentSettings;
		const channelRules = currentSettings.channelRules ?? {};
		const rule = channelRules[channelNest] ?? {
			mode: "restricted",
			allowedShips: []
		};
		const allowedShips = [...rule.allowedShips ?? []];
		if (!allowedShips.includes(normalizedShip)) allowedShips.push(normalizedShip);
		const updatedRules = {
			...channelRules,
			[channelNest]: {
				...rule,
				allowedShips
			}
		};
		state.currentSettings = {
			...currentSettings,
			channelRules: updatedRules
		};
		try {
			await putTlonSetting(api, "channelRules", JSON.stringify(updatedRules));
			runtime.log?.(`[tlon] Added ${normalizedShip} to ${channelNest} allowlist`);
		} catch (err) {
			runtime.error?.(`[tlon] Failed to update channelRules: ${String(err)}`);
		}
	};
	const setClubRule = async (clubId, rule) => {
		const clubRules = {
			...state.effectiveClubRules,
			[clubId]: rule
		};
		await putTlonSetting(api, "clubRules", JSON.stringify(clubRules));
		state.effectiveClubRules = clubRules;
		state.currentSettings = {
			...state.currentSettings,
			clubRules
		};
	};
	const setShipBlocked = async (ship, blocked) => {
		const normalizedShip = normalizeShip(ship);
		const action = blocked ? "block" : "unblock";
		try {
			await api.poke({
				app: "chat",
				mark: `chat-${action}-ship`,
				json: { ship: normalizedShip }
			});
			runtime.log?.(`[tlon] ${blocked ? "Blocked" : "Unblocked"} ship ${normalizedShip}`);
			return true;
		} catch (err) {
			runtime.error?.(`[tlon] Failed to ${action} ship ${normalizedShip}: ${String(err)}`);
			return false;
		}
	};
	const isShipBlocked = async (ship) => {
		const normalizedShip = normalizeShip(ship);
		try {
			const blocked = await api.scry("/chat/blocked.json");
			return Array.isArray(blocked) && blocked.some((item) => normalizeShip(item) === normalizedShip);
		} catch (err) {
			runtime.log?.(`[tlon] Failed to check blocked list: ${String(err)}`);
			return false;
		}
	};
	const getBlockedShips = async () => {
		try {
			const blocked = await api.scry("/chat/blocked.json");
			return Array.isArray(blocked) ? blocked : [];
		} catch (err) {
			runtime.log?.(`[tlon] Failed to get blocked list: ${String(err)}`);
			return [];
		}
	};
	const sendOwnerNotification = async (message) => {
		const ownerShip = state.effectiveOwnerShip;
		if (!ownerShip) {
			runtime.log?.("[tlon] No ownerShip configured, cannot send notification");
			return false;
		}
		try {
			await sendDm({
				api,
				fromShip: botShipName,
				toShip: ownerShip,
				text: message
			});
			runtime.log?.(`[tlon] Sent notification to owner ${ownerShip}`);
			return true;
		} catch (err) {
			runtime.error?.(`[tlon] Failed to send notification to owner: ${String(err)}`);
			return false;
		}
	};
	const queueApprovalRequestUnqueued = async (approval) => {
		if (approval.clubId === void 0 && await isShipBlocked(approval.requestingShip)) {
			runtime.log?.(`[tlon] Ignoring request from blocked ship ${approval.requestingShip}`);
			return false;
		}
		const approvals = state.pendingApprovals;
		const existing = approvals.find((item) => {
			if (approval.type === "club") return item.type === "club" && item.clubId === approval.clubId && item.clubMode === approval.clubMode && (approval.clubMode === "once" || item.originalMessage?.messageId === approval.originalMessage?.messageId);
			return item.type === approval.type && item.requestingShip === approval.requestingShip && item.clubId === approval.clubId && (approval.type !== "channel" || item.channelNest === approval.channelNest) && (approval.type !== "group" || item.groupFlag === approval.groupFlag);
		});
		if (existing) {
			if (approval.type === "club") return true;
			if (approval.originalMessage) {
				existing.originalMessage = approval.originalMessage;
				existing.messagePreview = approval.messagePreview;
				if (approval.verifiedDirect === true) existing.verifiedDirect = true;
				else delete existing.verifiedDirect;
			}
			runtime.log?.(`[tlon] Updated existing approval for ${approval.requestingShip} (${approval.type}) - re-sending notification`);
			await savePendingApprovals(true);
			await sendOwnerNotification(formatApprovalRequest(existing));
			return true;
		}
		if (approvals.length >= 100) {
			runtime.log?.(`[tlon] Pending approval limit reached; ignoring ${approval.type} request from ${approval.requestingShip}`);
			if (!approvalOverflowNoticeSent && approvalOverflowNoticeAttempts < 3) {
				approvalOverflowNoticeAttempts += 1;
				approvalOverflowNoticeSent = await sendOwnerNotification(`Pending approval queue is full (${approvals.length}). Resolve existing requests by replying with approve, deny, or block followed by the request ID before asking rejected requesters to retry.`);
			}
			return false;
		}
		approvalOverflowNoticeSent = false;
		approvalOverflowNoticeAttempts = 0;
		const nextApprovals = [...approvals, approval];
		await putTlonSetting(api, "pendingApprovals", JSON.stringify(nextApprovals));
		state.pendingApprovals = nextApprovals;
		await sendOwnerNotification(formatApprovalRequest(approval));
		runtime.log?.(`[tlon] Queued approval request: ${approval.id} (${approval.type} from ${approval.requestingShip})`);
		return true;
	};
	let pendingRequestWrite = Promise.resolve();
	const queueApprovalRequest = (approval) => {
		const result = pendingRequestWrite.then(() => queueApprovalRequestUnqueued(approval));
		pendingRequestWrite = result.then(() => {}, () => {});
		return result;
	};
	const handleApprovalResponse = async (text) => {
		const parsed = parseApprovalResponse(text);
		if (!parsed) return false;
		const approval = findPendingApproval(state.pendingApprovals, parsed.id);
		if (!approval) {
			await sendOwnerNotification(parsed.id ? `No pending approval found for ID: ${parsed.id}` : state.pendingApprovals.length > 1 ? `Multiple approvals are pending. Include an approval ID with your decision.\n\n${formatPendingList(state.pendingApprovals)}` : "No pending approval found.");
			return true;
		}
		if (approval.clubId !== void 0 && (state.effectiveClubPolicy === "disabled" || state.effectiveClubRules[approval.clubId] === "deny")) {
			await sendOwnerNotification(`Group DM ${approval.clubId} is disabled. No message was processed.`);
			state.pendingApprovals = removePendingApproval(state.pendingApprovals, approval.id);
			await savePendingApprovals();
			return true;
		}
		if (parsed.action === "approve") switch (approval.type) {
			case "club":
				if (approval.clubId && approval.clubMode === "once" && state.effectiveClubPolicy === "approve-once") await setClubRule(approval.clubId, "allow");
				else if (approval.clubMode === "once") {
					await sendOwnerNotification("The club policy changed. Send a new club message to request approval under the current policy.");
					state.pendingApprovals = removePendingApproval(state.pendingApprovals, approval.id);
					await savePendingApprovals();
					return true;
				}
				if (approval.originalMessage) await processApprovedMessage(approval);
				break;
			case "dm":
				if (approval.clubId === void 0) await addToDmAllowlist(approval.requestingShip);
				if (requiresResendAfterApproval(approval)) runtime.log?.(`[tlon] Not replaying pre-upgrade DM request from ${approval.requestingShip}: sender provenance unknown; owner told to request a resend`);
				else if (approval.originalMessage) {
					runtime.log?.(`[tlon] Processing original message from ${approval.requestingShip} after approval`);
					await processApprovedMessage(approval);
				}
				break;
			case "channel":
				if (approval.channelNest) {
					await addToChannelAllowlist(approval.requestingShip, approval.channelNest);
					if (approval.originalMessage) {
						runtime.log?.(`[tlon] Processing original message from ${approval.requestingShip} in ${approval.channelNest} after approval`);
						await processApprovedMessage(approval);
					}
				}
				break;
			case "group": if (approval.groupFlag) try {
				await api.poke({
					app: "groups",
					mark: "group-join",
					json: {
						flag: approval.groupFlag,
						"join-all": true
					}
				});
				runtime.log?.(`[tlon] Joined group ${approval.groupFlag} after approval`);
				setTimeout(() => {
					(async () => {
						try {
							const newCount = await refreshWatchedChannels();
							if (newCount > 0) runtime.log?.(`[tlon] Discovered ${newCount} new channel(s) after joining group`);
						} catch (err) {
							runtime.log?.(`[tlon] Channel discovery after group join failed: ${String(err)}`);
						}
					})();
				}, 2e3);
			} catch (err) {
				runtime.error?.(`[tlon] Failed to join group ${approval.groupFlag}: ${String(err)}`);
			}
		}
		else if (approval.type === "club" && approval.clubId) await setClubRule(approval.clubId, "deny");
		else if (parsed.action === "block" && approval.clubId === void 0) await setShipBlocked(approval.requestingShip, true);
		await sendOwnerNotification(formatApprovalConfirmation(approval, parsed.action));
		state.pendingApprovals = removePendingApproval(state.pendingApprovals, approval.id);
		await savePendingApprovals();
		return true;
	};
	const handleAdminCommand = async (text) => {
		const command = parseAdminCommand(text);
		if (!command) return false;
		switch (command.type) {
			case "blocked": {
				const blockedShips = await getBlockedShips();
				await sendOwnerNotification(formatBlockedList(blockedShips));
				runtime.log?.(`[tlon] Owner requested blocked ships list (${blockedShips.length} ships)`);
				return true;
			}
			case "pending":
				await sendOwnerNotification(formatPendingList(state.pendingApprovals));
				runtime.log?.(`[tlon] Owner requested pending approvals list (${state.pendingApprovals.length} pending)`);
				return true;
			case "unblock": {
				const shipToUnblock = command.ship;
				if (!await isShipBlocked(shipToUnblock)) {
					await sendOwnerNotification(`${shipToUnblock} is not blocked.`);
					return true;
				}
				const success = await setShipBlocked(shipToUnblock, false);
				await sendOwnerNotification(success ? `Unblocked ${shipToUnblock}.` : `Failed to unblock ${shipToUnblock}.`);
				return true;
			}
		}
		throw new Error("Unsupported Tlon admin command");
	};
	return {
		queueApprovalRequest,
		handleApprovalResponse,
		handleAdminCommand
	};
}
// extensions/tlon/src/monitor/authorization.ts
function resolveChannelAuthorization(cfg, channelNest, settings) {
	const tlonConfig = cfg.channels?.tlon;
	const fileRules = tlonConfig?.authorization?.channelRules ?? {};
	const settingsRules = settings?.channelRules ?? {};
	const fileRule = fileRules[channelNest];
	const settingsRule = settingsRules[channelNest];
	const rule = settingsRule ?? fileRule;
	const defaultShips = settings?.defaultAuthorizedShips ?? tlonConfig?.defaultAuthorizedShips ?? [];
	const requireMentionInBotThreads = typeof settingsRule?.requireMentionInBotThreads === "boolean" ? settingsRule.requireMentionInBotThreads : fileRule?.requireMentionInBotThreads;
	return {
		mode: rule?.mode ?? "restricted",
		allowedShips: rule?.allowedShips ?? defaultShips,
		requireMentionInBotThreads: typeof requireMentionInBotThreads === "boolean" ? requireMentionInBotThreads : void 0
	};
}
// extensions/tlon/src/monitor/utils.ts
function formatModelName(modelString) {
	if (!modelString) return "AI";
	const modelName = modelString.includes("/") ? expectDefined(modelString.split("/").at(1), "provider/model second segment") : modelString;
	const modelMappings = {
		"claude-opus-4-5": "Claude Opus 4.5",
		"claude-sonnet-4-5": "Claude Sonnet 4.5",
		"claude-sonnet-3-5": "Claude Sonnet 3.5",
		"gpt-4o": "GPT-4o",
		"gpt-4-turbo": "GPT-4 Turbo",
		"gpt-4": "GPT-4",
		"gemini-2.0-flash": "Gemini 2.0 Flash",
		"gemini-pro": "Gemini Pro"
	};
	const mappedName = Object.hasOwn(modelMappings, modelName) ? modelMappings[modelName] : void 0;
	if (mappedName !== void 0) return mappedName;
	return modelName.replace(/-/g, " ").split(" ").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}
function isBotMentioned(messageText, botShipName, nickname) {
	if (!messageText || !botShipName) return false;
	if (/@all\b/i.test(messageText)) return true;
	const normalizedBotShip = normalizeShip(botShipName);
	const escapedShip = escapeRegExp(normalizedBotShip);
	if (new RegExp(`(^|[\\s*~])${escapedShip}(?=$|[\\s*~,.!?;:])`, "i").test(messageText)) return true;
	if (nickname) {
		const escapedNickname = escapeRegExp(nickname);
		if (new RegExp(`(^|[\\s*~])${escapedNickname}(?=$|[\\s*~,.!?;:])`, "i").test(messageText)) return true;
	}
	return false;
}
function stripBotMention(messageText, botShipName) {
	if (!messageText || !botShipName) return messageText;
	return messageText.replace(normalizeShip(botShipName), "").trim();
}
function extractDmPartnerShip(whom) {
	const raw = typeof whom === "string" ? whom : whom && typeof whom === "object" && "ship" in whom && typeof whom.ship === "string" ? whom.ship : "";
	const normalized = normalizeShip(raw);
	return /^~?[a-z-]+$/i.test(normalized) ? normalized : "";
}
const tlonIngressIdentity = {
	key: "sender-ship",
	normalize: normalizeShip,
	sensitivity: "pii",
	isWildcardEntry: () => false,
	entryIdPrefix: "tlon-entry"
};
async function isDmAllowedWithIngress(senderShip, allowlist) {
	return (await resolveTlonMessageIngress({
		senderShip,
		allowFrom: allowlist ?? [],
		conversation: {
			kind: "direct",
			id: "direct"
		}
	})).senderAccess.allowed;
}
async function resolveTlonMessageIngress(params) {
	return await getTlonRuntime().channel.inbound.ingress.resolveStable({
		channelId: "tlon",
		accountId: params.accountId ?? "default",
		identity: tlonIngressIdentity,
		subject: { stableId: params.senderShip },
		conversation: params.conversation,
		contextBinding: params.contextBinding,
		dmPolicy: "allowlist",
		groupPolicy: params.groupPolicy ?? "open",
		allowFrom: params.allowFrom,
		groupAllowFrom: params.allowFrom
	});
}
async function resolveTlonCommandAuthorizationWithIngress(params) {
	const normalizedOwner = params.ownerShip ? normalizeShip(params.ownerShip) : null;
	return await getTlonRuntime().channel.inbound.ingress.resolveStable({
		channelId: "tlon",
		accountId: "default",
		identity: tlonIngressIdentity,
		useAccessGroups: true,
		subject: { stableId: params.senderShip },
		conversation: {
			kind: "direct",
			id: "command"
		},
		event: {
			authMode: "none",
			mayPair: false
		},
		dmPolicy: "allowlist",
		groupPolicy: "open",
		allowFrom: normalizedOwner ? [normalizedOwner] : [],
		command: {}
	});
}
function isGroupInviteAllowed(inviterShip, allowlist) {
	const normalizedInviter = normalizeShip(inviterShip);
	return resolveAllowlistMatchByCandidates({
		allowList: (allowlist ?? []).map((ship) => normalizeShip(ship)),
		candidates: [{
			value: normalizedInviter,
			source: "ship"
		}]
	}).allowed;
}
const MAX_INLINE_DEPTH = 100;
function renderInlineItem(item, topLevel = false, depth = 0, omitCode = false) {
	if (typeof item === "string") return item;
	const record = asNullableRecord(item);
	if (!record) return "";
	const ship = readStringField(record, "ship");
	if (ship) return ship;
	if ("sect" in record) {
		const sect = record.sect;
		if (typeof sect === "string") return `@${sect || "all"}`;
		if (sect === null) return "@all";
	}
	if (topLevel && "break" in record) return "\n";
	const code = readStringField(record, "inline-code") || readStringField(record, "code");
	if (code) return omitCode ? " " : `\`${code}\``;
	const link = asNullableRecord(record.link);
	const linkHref = link ? readStringField(link, "href") : void 0;
	if (link && linkHref) {
		const linkContent = readStringField(link, "content");
		return topLevel ? linkHref : linkContent || linkHref;
	}
	const task = asNullableRecord(record.task);
	if (task && Array.isArray(task.content)) return depth >= MAX_INLINE_DEPTH ? "" : `[${task.checked === true ? "x" : " "}] ${extractInlineText(task.content, depth + 1, omitCode)}`;
	const bold = Array.isArray(record.bold) ? record.bold : void 0;
	const italics = Array.isArray(record.italics) ? record.italics : void 0;
	const strike = Array.isArray(record.strike) ? record.strike : void 0;
	const blockquote = topLevel && Array.isArray(record.blockquote) ? record.blockquote : void 0;
	const nested = bold ?? italics ?? strike ?? blockquote;
	if (!nested) return "";
	if (depth >= MAX_INLINE_DEPTH) return "";
	const inner = extractInlineText(nested, depth + 1, omitCode);
	if (bold) return `**${inner}**`;
	if (italics) return `*${inner}*`;
	if (strike) return `~~${inner}~~`;
	return `> ${inner}`;
}
function extractInlineText(items, depth, omitCode) {
	return items.map((item) => renderInlineItem(item, false, depth, omitCode)).join("");
}
function renderListing(value, depth, omitCode) {
	const listing = asNullableRecord(value);
	if (!listing) return "";
	if (Array.isArray(listing.item)) return extractInlineText(listing.item, depth, omitCode);
	const list = asNullableRecord(listing.list);
	if (!list || depth >= MAX_INLINE_DEPTH) return "";
	return [Array.isArray(list.contents) ? extractInlineText(list.contents, depth + 1, omitCode) : "", ...(Array.isArray(list.items) ? list.items : []).map((item, index) => {
		const text = renderListing(item, depth + 1, omitCode);
		const marker = list.type === "ordered" ? `${index + 1}. ` : "- ";
		return text ? `${marker}${text.replace(/\n/g, `\n${" ".repeat(marker.length)}`)}` : "";
	})].filter(Boolean).join("\n");
}
function extractMessageText(content, omitCode = false) {
	if (!Array.isArray(content)) return "";
	return content.map((verse) => {
		const verseRecord = asNullableRecord(verse);
		if (!verseRecord) return "";
		if (Array.isArray(verseRecord.inline)) return verseRecord.inline.map((item) => renderInlineItem(item, true, 0, omitCode)).join("");
		const block = asNullableRecord(verseRecord.block);
		if (block) {
			const image = asNullableRecord(block.image);
			if (image) {
				const imageSrc = readStringField(image, "src");
				if (imageSrc) {
					const altText = readStringField(image, "alt");
					return `\n${imageSrc}${altText ? ` (${altText})` : ""}\n`;
				}
			}
			const codeBlock = asNullableRecord(block.code);
			if (codeBlock && !omitCode) {
				const lang = readStringField(codeBlock, "lang") ?? "";
				const code = readStringField(codeBlock, "code") ?? "";
				let fenceLength = 3;
				for (const match of code.matchAll(/`+/g)) fenceLength = Math.max(fenceLength, match[0].length + 1);
				const fence = "`".repeat(fenceLength);
				return `\n${fence}${lang}\n${code}\n${fence}\n`;
			}
			if (block.listing) return renderListing(block.listing, 0, omitCode);
			const header = asNullableRecord(block.header);
			if (header) return `\n## ${(Array.isArray(header.content) ? header.content : []).map((item) => typeof item === "string" ? item : "").join("")}\n`;
			const cite = asNullableRecord(block.cite);
			if (cite) {
				const chanCite = asNullableRecord(cite.chan);
				if (chanCite) {
					const nest = readStringField(chanCite, "nest");
					const whereMatch = readStringField(chanCite, "where")?.match(/\/msg\/(~[a-z-]+)\/(.+)/);
					if (whereMatch) {
						const [, author, _postId] = whereMatch;
						return `\n> [quoted: ${author} in ${nest}]\n`;
					}
					return `\n> [quoted from ${nest}]\n`;
				}
				const group = readStringField(cite, "group");
				if (group) return `\n> [ref: group ${group}]\n`;
				const desk = asNullableRecord(cite.desk);
				if (desk) {
					const flag = readStringField(desk, "flag");
					if (flag) return `\n> [ref: ${flag}]\n`;
				}
				const bait = asNullableRecord(cite.bait);
				if (bait) {
					const graph = readStringField(bait, "graph");
					const groupName = readStringField(bait, "group");
					if (graph && groupName) return `\n> [ref: ${graph} in ${groupName}]\n`;
				}
				return `\n> [quoted message]\n`;
			}
		}
		return "";
	}).join("\n").trim();
}
function isSummarizationRequest(messageText) {
	return [
		/summarize\s+(this\s+)?(channel|chat|conversation)/i,
		/what\s+did\s+i\s+miss/i,
		/catch\s+me\s+up/i,
		/channel\s+summary/i,
		/tldr/i
	].some((pattern) => pattern.test(messageText));
}
/**
* Formats channel history for a summarization request. Each entry is rendered
* through the shared inbound envelope so timestamps honor the configured user
* timezone instead of the host process zone (matches Mattermost/Feishu).
*/
function formatSummarizationHistoryText(history, cfg) {
	const envelopeOptions = resolveEnvelopeFormatOptions(cfg);
	return history.map((msg) => formatAgentEnvelope({
		channel: "Tlon",
		from: msg.author,
		timestamp: msg.timestamp,
		body: msg.content,
		envelope: envelopeOptions
	})).join("\n");
}
// extensions/tlon/src/monitor/cites.ts
const CITE_PATH_SEGMENT_RE = /^[A-Za-z0-9._~-]+$/;
const CITE_PATH_NORMALIZATION_BASE = "https://tlon.invalid";
const CITATION_SCOPE_SKIP_LOG = "[tlon] Skipping cited post: citation is outside the configured citation scope";
var CitationScopeChangedError = class extends Error {};
function isSafeCitePathSegment(segment) {
	if (segment === "." || segment === "..") return false;
	return CITE_PATH_SEGMENT_RE.test(segment);
}
/**
* Build the channel-post scry path for a citation, or return null when the cited
* identifiers cannot address exactly that resource. The normalization check is the
* boundary guarantee: `scryUrbitPath` prefixes `/~/scry` and `urbitFetch` resolves the
* result through `new URL`, so a path that changes under normalization would leave the
* channel-post namespace while still carrying the Urbit auth cookie.
*/
function buildCitedPostScryPath(nest, postId) {
	const nestSegments = nest.split("/");
	if (nestSegments.length !== 3 || !nestSegments.every(isSafeCitePathSegment)) return null;
	if (!isSafeCitePathSegment(postId)) return null;
	const scryPath = `/channels/v4/${nest}/posts/post/${postId}.json`;
	if (new URL(scryPath, CITE_PATH_NORMALIZATION_BASE).pathname !== scryPath) return null;
	return scryPath;
}
/**
* Auto-discovery admits any channel the bot ship can read; otherwise only explicit channels.
* With cross-channel citations off, the cited channel must also be the one posted in.
*/
function isCitedNestInScope(nest, scope, crossChannel, sourceNest) {
	return (crossChannel || nest === sourceNest) && (scope.effectiveAutoDiscoverChannels || scope.explicitChannels.includes(nest));
}
async function resolveTlonCitations(content, canExpandNest, api, runtime) {
	if (!Array.isArray(content)) return "";
	const resolved = [];
	for (const verse of content) {
		const block = asNullableRecord(asNullableRecord(verse)?.block);
		const chan = asNullableRecord(asNullableRecord(block?.cite)?.chan);
		const nest = readStringField(chan, "nest");
		const whereMatch = readStringField(chan, "where")?.match(/\/msg\/(~[a-z-]+)\/(.+)/);
		const postId = whereMatch?.[2];
		if (!nest || !postId) continue;
		if (!canExpandNest(nest)) {
			runtime.log?.(CITATION_SCOPE_SKIP_LOG);
			continue;
		}
		const scryPath = buildCitedPostScryPath(nest, postId);
		if (!scryPath) {
			runtime.log?.("[tlon] Skipping cited post: citation does not name a channel post");
			continue;
		}
		try {
			runtime.log?.(`[tlon] Fetching cited post: ${scryPath}`);
			const data = asNullableRecord(await api.scry(scryPath, () => {
				if (!canExpandNest(nest)) throw new CitationScopeChangedError();
			}));
			if (!canExpandNest(nest)) {
				runtime.log?.(CITATION_SCOPE_SKIP_LOG);
				continue;
			}
			const essay = asNullableRecord(data?.essay);
			const text = essay?.content ? extractMessageText(essay.content) : "";
			if (text) resolved.push(`> ${whereMatch?.[1] || "unknown"} wrote: ${text}`);
		} catch (err) {
			if (err instanceof CitationScopeChangedError) {
				runtime.log?.(CITATION_SCOPE_SKIP_LOG);
				continue;
			}
			runtime.log?.(`[tlon] Failed to fetch cited post: ${String(err)}`);
		}
	}
	return resolved.length > 0 ? `${resolved.join("\n")}\n\n` : "";
}
// extensions/tlon/src/monitor/discovery.ts
/**
* Fetch groups-ui init data, returning channels and foreigns.
* This is a single scry that provides both channel discovery and pending invites.
*/
async function fetchInitData(api, runtime) {
	try {
		runtime.log?.("[tlon] Fetching groups-ui init data...");
		const initData = asNullableRecord(await api.scry("/groups-ui/v6/init.json"));
		const channels = Object.values(asNullableRecord(initData?.groups) ?? {}).flatMap((group) => Object.keys(asNullableRecord(asNullableRecord(group)?.channels) ?? {}).filter((nest) => nest.startsWith("chat/")));
		if (channels.length > 0) runtime.log?.(`[tlon] Auto-discovered ${channels.length} chat channel(s)`);
		else runtime.log?.("[tlon] No chat channels found via auto-discovery");
		const foreignsValue = asNullableRecord(initData?.foreigns);
		const foreigns = foreignsValue ? foreignsValue : null;
		if (foreigns) {
			const pendingCount = Object.values(foreigns).filter((f) => f.invites?.some((i) => i.valid)).length;
			if (pendingCount > 0) runtime.log?.(`[tlon] Found ${pendingCount} pending group invite(s)`);
		}
		return {
			channels,
			foreigns
		};
	} catch (error) {
		runtime.log?.(`[tlon] Init data fetch failed: ${formatErrorMessage(error)}`);
		return {
			channels: [],
			foreigns: null
		};
	}
}
// extensions/tlon/src/monitor/history.ts
/**
* Format a number as @ud (with dots every 3 digits from the right)
* e.g., 170141184507799509469114119040828178432 -> 170.141.184.507.799.509.469.114.119.040.828.178.432
*/
function formatUd(id) {
	const str = String(id).replace(/\./g, "");
	const chunks = [];
	for (let end = str.length; end > 0; end -= 3) chunks.push(str.slice(Math.max(0, end - 3), end));
	return chunks.toReversed().join(".");
}
function createHistoryEntryFromMemo(params) {
	const { memo } = params;
	return {
		author: typeof memo?.author === "string" ? memo.author : "unknown",
		content: extractMessageText(memo?.content || []),
		timestamp: typeof memo?.sent === "number" ? memo.sent : Date.now()
	};
}
const MAX_CACHED_MESSAGES = 100;
async function fetchChannelHistory(api, channelNest, runtime) {
	try {
		const scryPath = `/channels/v4/${channelNest}/posts/newest/50/outline.json`;
		runtime?.log?.(`[tlon] Fetching history: ${scryPath}`);
		const data = await api.scry(scryPath);
		if (!data) return [];
		const dataRecord = asNullableRecord(data);
		const messages = (Array.isArray(data) ? data : Object.values(asNullableRecord(dataRecord?.posts) ?? dataRecord ?? {})).map((item) => {
			const itemRecord = asNullableRecord(item);
			const replyPost = asNullableRecord(itemRecord?.["r-post"]);
			const replyPostSet = asNullableRecord(replyPost?.set);
			return createHistoryEntryFromMemo({ memo: asNullableRecord(itemRecord?.essay) ?? asNullableRecord(replyPostSet?.essay) });
		}).filter((msg) => msg.content);
		runtime?.log?.(`[tlon] Extracted ${messages.length} messages from history`);
		return messages;
	} catch (error) {
		runtime?.log?.(`[tlon] Error fetching channel history: ${formatErrorMessage(error)}`);
		return [];
	}
}
function createChannelHistoryCache() {
	const messageCache = /* @__PURE__ */ new Map();
	return {
		cacheMessage(channelNest, message) {
			const cache = messageCache.get(channelNest) ?? [];
			cache.unshift(message);
			if (cache.length > MAX_CACHED_MESSAGES) cache.pop();
			messageCache.set(channelNest, cache);
		},
		async getChannelHistory(api, channelNest, runtime) {
			const cache = messageCache.get(channelNest) ?? [];
			if (cache.length >= 50) {
				runtime?.log?.(`[tlon] Using cached messages (${cache.length} available)`);
				return cache.slice(0, 50);
			}
			runtime?.log?.(`[tlon] Cache has ${cache.length} messages, need 50, fetching from scry...`);
			return await fetchChannelHistory(api, channelNest, runtime);
		}
	};
}
async function fetchThreadRootAuthor(api, channelNest, parentId, runtime) {
	if (!/^chat\/~?[a-z-]+\/[a-z0-9-]+$/i.test(channelNest) || !/^\d+(?:\.\d{3})*$/.test(parentId)) return null;
	try {
		const data = asNullableRecord(await api.scry(`/channels/v4/${channelNest}/posts/post/id/${formatUd(parentId)}.json`));
		const essay = asNullableRecord(data?.essay);
		return typeof essay?.author === "string" ? essay.author : null;
	} catch (error) {
		runtime?.log?.(`[tlon] Could not identify thread root author: ${formatErrorMessage(error)}`);
		return null;
	}
}
async function fetchThreadHistory(api, channelNest, parentId, runtime) {
	try {
		const formattedParentId = formatUd(parentId);
		runtime?.log?.(`[tlon] Thread history - parentId: ${parentId} -> formatted: ${formattedParentId}`);
		const scryPath = `/channels/v4/${channelNest}/posts/post/id/${formattedParentId}/replies/newest/20.json`;
		runtime?.log?.(`[tlon] Fetching thread history: ${scryPath}`);
		const data = await api.scry(scryPath);
		if (!data) {
			runtime?.log?.(`[tlon] No thread history data returned`);
			return [];
		}
		let replies = [];
		if (Array.isArray(data)) replies = data;
		else {
			const dataRecord = asNullableRecord(data);
			const replyValue = dataRecord?.replies;
			if (Array.isArray(replyValue)) replies = replyValue;
			else if (typeof replyValue === "object" && replyValue) replies = Object.values(replyValue);
			else if (dataRecord) replies = Object.values(dataRecord);
		}
		const messages = replies.map((item) => {
			const itemRecord = asNullableRecord(item);
			const replyRecord = asNullableRecord(itemRecord?.["r-reply"]);
			const replySet = asNullableRecord(replyRecord?.set);
			return createHistoryEntryFromMemo({ memo: asNullableRecord(itemRecord?.memo) ?? asNullableRecord(replySet?.memo) ?? itemRecord });
		}).filter((msg) => msg.content);
		runtime?.log?.(`[tlon] Extracted ${messages.length} thread replies from history`);
		return messages;
	} catch (error) {
		runtime?.log?.(`[tlon] Error fetching thread history: ${formatErrorMessage(error)}`);
		try {
			const altPath = `/channels/v4/${channelNest}/posts/post/id/${formatUd(parentId)}.json`;
			runtime?.log?.(`[tlon] Trying alternate path: ${altPath}`);
			const data = asNullableRecord(await api.scry(altPath));
			const dataSeal = asNullableRecord(data?.seal);
			const dataMeta = asNullableRecord(dataSeal?.meta);
			const repliesValue = data?.replies;
			if (typeof dataMeta?.replyCount === "number" && dataMeta.replyCount > 0 && repliesValue) {
				const messages = (Array.isArray(repliesValue) ? repliesValue : Object.values(repliesValue)).map((reply) => {
					const replyRecord = asNullableRecord(reply);
					return createHistoryEntryFromMemo({ memo: asNullableRecord(replyRecord?.memo) });
				}).filter((msg) => msg.content);
				runtime?.log?.(`[tlon] Extracted ${messages.length} replies from post data`);
				return messages;
			}
		} catch (altError) {
			runtime?.log?.(`[tlon] Alternate path also failed: ${formatErrorMessage(altError)}`);
		}
		return [];
	}
}
// extensions/tlon/src/monitor/ingress.ts
const TLON_INGRESS_PAYLOAD_VERSION = 1;
const TlonIngressPermanentError = createChannelIngressError("TlonIngressPermanentError", { withReason: true });
var TlonIngressUnserializableEventError = class extends Error {
	constructor(cause) {
		super("Tlon firehose event is too deeply nested to store.", { cause });
		this.name = "TlonIngressUnserializableEventError";
	}
};
function serializeTlonIngressEvent(event) {
	try {
		return JSON.stringify(event);
	} catch (error) {
		if (error instanceof RangeError) throw new TlonIngressUnserializableEventError(error);
		throw error;
	}
}
function decodeTlonChannelsEvent(event) {
	const envelope = asNullableRecord(event);
	const nest = readStringField(envelope, "nest");
	const post = asNullableRecord(asNullableRecord(envelope?.response)?.post);
	const rPost = asNullableRecord(post?.["r-post"]);
	const set = asNullableRecord(rPost?.set);
	const reply = asNullableRecord(rPost?.reply);
	const replySet = asNullableRecord(asNullableRecord(reply?.["r-reply"])?.set);
	const memo = asNullableRecord(replySet?.memo);
	const content = memo ?? asNullableRecord(set?.essay);
	const messageId = readStringField(memo ? reply : post, "id");
	if (!nest || !messageId || !content) return null;
	return {
		nest,
		messageId,
		content,
		isThreadReply: Boolean(memo),
		messageSet: memo ? replySet : set
	};
}
function decodeTlonChatEvent(event) {
	const envelope = asNullableRecord(event);
	const messageId = readStringField(envelope, "id");
	const essay = asNullableRecord(asNullableRecord(asNullableRecord(envelope?.response)?.add)?.essay);
	return envelope && messageId && essay ? {
		messageId,
		whom: envelope.whom,
		essay
	} : null;
}
function decodeTlonIngressPayload(payload, claimedId) {
	if (payload.source !== "channels" && payload.source !== "chat" || typeof payload.rawEvent !== "string") throw new TlonIngressPermanentError("invalid-event", `Tlon ingress row ${claimedId} has an invalid payload.`);
	return {
		version: payload.version,
		body: {
			receivedAt: payload.receivedAt,
			source: payload.source,
			rawEvent: payload.rawEvent
		}
	};
}
function deserializeTlonIngressEvent(body, claimedId) {
	let event;
	try {
		event = JSON.parse(body.rawEvent);
	} catch (error) {
		throw new TlonIngressPermanentError("invalid-event", `Tlon ingress row ${claimedId} contains invalid JSON.`, { cause: error });
	}
	return {
		source: body.source,
		event
	};
}
function resolveTlonIngressNonRetryableFailure(error) {
	if (error instanceof TlonIngressPermanentError) return {
		reason: error.reason,
		message: error.message
	};
	for (const candidate of collectErrorGraphCandidates(error, (current) => [current.cause])) if (candidate instanceof UrbitAuthError || candidate instanceof UrbitHttpError && (candidate.status === 401 || candidate.status === 403)) return {
		reason: "tlon-auth",
		message: formatErrorMessage(candidate)
	};
	return null;
}
function createTlonIngressMonitor(options) {
	const monitor = createChannelIngressMonitor({
		queue: () => getTlonRuntime().state.openChannelIngressQueue({ accountId: options.accountId }),
		inspect: ({ source, event }) => {
			if (source === "channels") {
				const message = decodeTlonChannelsEvent(event);
				const eventId = normalizeNullableString(message?.messageId);
				const nest = normalizeNullableString(message?.nest);
				return eventId && nest ? {
					eventId,
					laneKey: `group:${nest}`
				} : null;
			}
			const message = decodeTlonChatEvent(event);
			const eventId = normalizeNullableString(message?.messageId);
			if (!message || !eventId) return null;
			const whom = normalizeNullableString(asNullableRecord(message.whom)?.ship);
			const peer = normalizeNullableString(message.whom) ?? whom ?? normalizeNullableString(message.essay.author);
			return {
				eventId,
				laneKey: peer ? `direct:${peer}` : `event:${eventId}`
			};
		},
		payload: {
			version: TLON_INGRESS_PAYLOAD_VERSION,
			serialize: (raw, { receivedAt }) => ({
				receivedAt,
				source: raw.source,
				rawEvent: serializeTlonIngressEvent(raw.event)
			}),
			deserialize: (body, { claim }) => deserializeTlonIngressEvent(body, claim.id),
			encode: ({ body }) => ({
				version: TLON_INGRESS_PAYLOAD_VERSION,
				...body
			}),
			decode: (payload, { claim }) => decodeTlonIngressPayload(payload, claim.id),
			createClaimError: (kind, claim) => new TlonIngressPermanentError("invalid-event", kind === "invalid-version" ? `Tlon ingress row ${claim.id} has an invalid payload.` : `Tlon ingress row ${claim.id} has invalid message identity.`)
		},
		deliver: (raw, lifecycle) => options.dispatch(raw.source, raw.event, lifecycle),
		pollIntervalMs: 1e3,
		retention: {
			completedTtlMs: void 0,
			completedMaxEntries: 2e3,
			failedMaxEntries: 2e3
		},
		appendRetryDelaysMs: [0],
		drain: {
			resolveNonRetryableFailure: resolveTlonIngressNonRetryableFailure,
			onLog: (message) => options.runtime.log?.(`tlon ${message}`)
		},
		...options.abortSignal ? { abortSignal: options.abortSignal } : {},
		createStoppedError: () => /* @__PURE__ */ new Error("Tlon ingress stopped before dispatch adoption."),
		onError: (error) => options.runtime.error?.(`tlon ingress drain failed: ${formatErrorMessage(error)}`)
	});
	return {
		receive: async ({ source, event }) => {
			try {
				return { kind: (await monitor.admit({
					source,
					event
				})).kind === "durable" ? "accepted" : "ignored" };
			} catch (error) {
				if (error instanceof TlonIngressUnserializableEventError) {
					options.runtime.log?.(`tlon dropped ${source} event: ${error.message}`);
					return { kind: "dropped" };
				}
				throw error;
			}
		},
		start: monitor.start,
		stop: monitor.stop,
		waitForIdle: monitor.waitForIdle
	};
}
// extensions/tlon/src/media-fetch-timeouts.ts
const TLON_MEDIA_FETCH_TIMEOUTS = {
	timeoutMs: 18e4,
	responseHeaderTimeoutMs: 12e4,
	readIdleTimeoutMs: 3e4
};
// extensions/tlon/src/monitor/media.ts
const MAX_IMAGES_PER_MESSAGE = 8;
/** Keeps Tlon's shipped path-duplicating prompt bytes paired with ordered facts. */
function buildTlonInboundMediaPrompt(messageText, media) {
	if (media.length === 0) return {
		body: messageText,
		media
	};
	return {
		body: `${media.map((attachment) => `[media attached: ${attachment.path} (${attachment.contentType}) | ${attachment.path}]`).join("\n")}\n${messageText}`,
		media
	};
}
async function downloadMessageImages(content, maxBytes, abortSignal) {
	const images = [];
	const attachments = [];
	let unavailableCount = 0;
	if (Array.isArray(content)) {
		for (const verse of content) if (verse?.block?.image?.src) {
			if (images.length >= MAX_IMAGES_PER_MESSAGE) {
				unavailableCount++;
				continue;
			}
			images.push(verse.block.image.src);
		}
	}
	for (const url of images) try {
		const parsedUrl = new URL(url);
		if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
			console.warn("[tlon-media] Rejected non-http(s) media URL");
			unavailableCount++;
			continue;
		}
		const saved = await saveRemoteMedia({
			url,
			maxBytes: Math.min(maxBytes ?? MAX_IMAGE_BYTES, MAX_IMAGE_BYTES),
			...TLON_MEDIA_FETCH_TIMEOUTS,
			ssrfPolicy: void 0,
			requestInit: {
				method: "GET",
				...abortSignal ? { signal: abortSignal } : {}
			}
		});
		attachments.push({
			path: saved.path,
			contentType: saved.contentType ?? "application/octet-stream"
		});
	} catch {
		console.error("[tlon-media] Error downloading inbound media");
		unavailableCount++;
	}
	return {
		attachments,
		unavailableCount
	};
}
// src/channels/mention-gating.ts
function resolveBotThreadMentionPolicy(params) {
	if (!params.isBotOwnedThread || params.requireMentionInBotThreads === void 0) return {
		requireMention: params.requireMention,
		implicitMentionKinds: params.implicitMentionKinds
	};
	return {
		requireMention: params.requireMentionInBotThreads,
		implicitMentionKinds: params.requireMentionInBotThreads ? params.implicitMentionKinds?.filter((kind) => kind === "native") : params.implicitMentionKinds
	};
}
// \0openclaw:bundled-sdk:openclaw/plugin-sdk/channel-mention-gating
var channel_mention_gating_exports = /* @__PURE__ */ __exportAll({ resolveBotThreadMentionPolicy: () => resolveBotThreadMentionPolicy });
import * as import_openclaw_plugin_sdk_channel_mention_gating from "openclaw/plugin-sdk/channel-mention-gating";
__reExport(channel_mention_gating_exports, import_openclaw_plugin_sdk_channel_mention_gating);
// extensions/tlon/src/monitor/mentions.ts
async function prepareTlonGroupAdmission(params) {
	const { cfg, account, channelNest, botShipName, runtime } = params;
	const parentId = readStringField(params.messageSeal, "parent-id") ?? readStringField(params.messageSeal, "parent") ?? null;
	const mentioned = isBotMentioned(extractMessageText(params.messageContent, true), botShipName, params.botNickname ?? void 0);
	const configuredThreadMention = resolveChannelAuthorization(cfg, channelNest, params.getSettings()).requireMentionInBotThreads ?? account.requireMentionInBotThreads;
	const botParticipatedInThread = Boolean(params.isThreadReply && parentId && params.hasParticipatedInThread(parentId));
	const threadRootAuthor = !mentioned && params.isThreadReply && parentId && (configuredThreadMention !== void 0 || botParticipatedInThread) ? await fetchThreadRootAuthor(params.api, channelNest, parentId, runtime) : null;
	const isBotOwnedThread = Boolean(threadRootAuthor && normalizeShip(threadRootAuthor) === botShipName);
	const resolveCurrentAdmission = () => {
		const authorization = resolveChannelAuthorization(cfg, channelNest, params.getSettings());
		const senderAllowed = params.isOwner(params.senderShip) || authorization.mode === "open" || authorization.allowedShips.some((ship) => normalizeShip(ship) === params.senderShip);
		const implicitMentions = resolveChannelImplicitMentions({
			cfg,
			channel: "tlon",
			accountId: account.accountId
		});
		const threadPolicy = resolveBotThreadMentionPolicy({
			isBotOwnedThread,
			requireMentionInBotThreads: authorization.requireMentionInBotThreads ?? account.requireMentionInBotThreads,
			requireMention: true,
			implicitMentionKinds: (0, channel_mention_gating_exports.implicitMentionKindWhen)("bot_thread_participant", botParticipatedInThread)
		});
		const decision = (0, channel_mention_gating_exports.resolveInboundMentionDecision)({
			facts: {
				canDetectMention: true,
				wasMentioned: mentioned,
				implicitMentionKinds: threadPolicy.implicitMentionKinds
			},
			policy: {
				isGroup: true,
				requireMention: threadPolicy.requireMention,
				implicitMentions,
				allowTextCommands: false,
				hasControlCommand: false,
				commandAuthorized: false
			}
		});
		return {
			...authorization,
			senderAllowed,
			mentionDecision: decision
		};
	};
	const admission = resolveCurrentAdmission();
	const { mentionDecision } = admission;
	if (mentionDecision.implicitMention && !mentioned && !mentionDecision.shouldSkip) runtime.log?.(`[tlon] Responding to thread we participated in (no mention): ${parentId}`);
	return {
		...admission,
		parentId,
		isAdmissionAllowed: () => {
			const current = resolveCurrentAdmission();
			return current.senderAllowed && !current.mentionDecision.shouldSkip;
		}
	};
}
// extensions/tlon/src/monitor/settings-helpers.ts
function buildTlonSettingsMigrations(account, currentSettings) {
	const configuredClubRules = Object.keys(account.clubRules).length > 0 ? JSON.stringify(account.clubRules) : void 0;
	return [...[
		"dmAllowlist",
		"clubPolicy",
		"clubRules",
		"groupInviteAllowlist",
		"groupChannels",
		"defaultAuthorizedShips",
		"autoDiscoverChannels",
		"autoAcceptDmInvites",
		"autoAcceptGroupInvites"
	].map((key) => ({
		key,
		fileValue: key === "clubRules" ? configuredClubRules : account[key],
		settingsValue: currentSettings[key]
	})), {
		key: "showModelSig",
		fileValue: account.showModelSignature,
		settingsValue: currentSettings.showModelSig
	}];
}
function shouldMigrateTlonSetting(fileValue, settingsValue) {
	return (Array.isArray(fileValue) ? fileValue.length > 0 : fileValue != null) && !(settingsValue != null);
}
function applyTlonSettingsOverrides(params) {
	const { account, currentSettings: settings, log } = params;
	if (settings.defaultAuthorizedShips?.length) log?.(`[tlon] Using defaultAuthorizedShips from settings store: ${settings.defaultAuthorizedShips.join(", ")}`);
	for (const key of [
		"autoDiscoverChannels",
		"dmAllowlist",
		"autoAcceptDmInvites",
		"autoAcceptGroupInvites",
		"groupInviteAllowlist"
	]) {
		const value = settings[key];
		if (value !== void 0) log?.(`[tlon] Using ${key} from settings store: ${Array.isArray(value) ? value.join(", ") : value}`);
	}
	const effectiveOwnerShip = settings.ownerShip ? normalizeShip(settings.ownerShip) : account.ownerShip ? normalizeShip(account.ownerShip) : null;
	if (settings.ownerShip) log?.(`[tlon] Using ownerShip from settings store: ${effectiveOwnerShip}`);
	if (settings.pendingApprovals?.length) log?.(`[tlon] Loaded ${settings.pendingApprovals.length} pending approval(s) from settings`);
	return {
		effectiveDmAllowlist: settings.dmAllowlist ?? account.dmAllowlist,
		effectiveClubPolicy: settings.clubPolicy ?? account.clubPolicy ?? "approve-once",
		effectiveClubRules: settings.clubRules ?? account.clubRules,
		effectiveShowModelSig: settings.showModelSig ?? account.showModelSignature ?? false,
		effectiveAutoAcceptDmInvites: settings.autoAcceptDmInvites ?? account.autoAcceptDmInvites ?? false,
		effectiveAutoAcceptGroupInvites: settings.autoAcceptGroupInvites ?? account.autoAcceptGroupInvites ?? false,
		effectiveGroupInviteAllowlist: settings.groupInviteAllowlist ?? account.groupInviteAllowlist,
		explicitChannels: mergeUniqueStrings(account.groupChannels, settings.groupChannels),
		effectiveAutoDiscoverChannels: settings.autoDiscoverChannels ?? account.autoDiscoverChannels ?? false,
		effectiveOwnerShip,
		pendingApprovals: settings.pendingApprovals?.length ? settings.pendingApprovals : [],
		currentSettings: settings
	};
}
function mergeUniqueStrings(base, next) {
	return uniqueStrings([...base, ...next ?? []]);
}
function createTlonSettingsInstaller(state, account, log) {
	return (currentSettings, preserveApprovalState = false) => {
		const pendingApprovals = state.pendingApprovals;
		const effectiveDmAllowlist = state.effectiveDmAllowlist;
		const effectiveClubRules = state.effectiveClubRules;
		Object.assign(state, applyTlonSettingsOverrides({
			account,
			currentSettings,
			log
		}));
		if (preserveApprovalState) {
			state.pendingApprovals = pendingApprovals;
			state.effectiveDmAllowlist = effectiveDmAllowlist;
			state.effectiveClubRules = effectiveClubRules;
		}
	};
}
// extensions/tlon/src/monitor/tracking.ts
function createParticipatedThreadTracker() {
	const cache = createDedupeCache({
		ttlMs: 0,
		maxSize: 2e3
	});
	return {
		add: (parentId) => {
			cache.check(parentId);
		},
		has: (parentId) => {
			if (!cache.peek(parentId)) return false;
			cache.check(parentId);
			return true;
		}
	};
}
function createActiveSnapshotTracker() {
	const processed = /* @__PURE__ */ new Set();
	return {
		beginSnapshot: (keys) => {
			const active = new Set(keys);
			for (const key of processed) if (!active.has(key)) processed.delete(key);
			return active;
		},
		has: (key) => processed.has(key),
		add: (key) => processed.add(key),
		addIfAccepted: (key, accepted) => accepted && processed.add(key)
	};
}
// extensions/tlon/src/monitor/index.ts
/** Identity for an unverified group DM (club) author claim; never matches a bare ship. */
function clubSenderId(clubId, claimedShip) {
	return `club:${clubId}:${claimedShip}`;
}
async function monitorTlonProvider(opts) {
	const discoveryScheduler = opts.scheduler.scope();
	const core = getTlonRuntime();
	const cfg = core.config.current();
	if (cfg.channels?.tlon?.enabled === false) return;
	const logger = core.logging.getChildLogger({ module: "tlon-auto-reply" });
	const runtime = opts.runtime ?? createLoggerBackedRuntime({ logger });
	const account = resolveTlonAccount(cfg, opts.accountId);
	if (!account.enabled) return;
	if (!account.configured || !account.ship || !account.url || !account.code) throw new Error("Tlon account not configured (ship/url/code required)");
	const botShipName = normalizeShip(account.ship);
	runtime.log?.(`[tlon] Starting monitor for ${botShipName}`);
	const ssrfPolicy = ssrfPolicyFromDangerouslyAllowPrivateNetwork(account.dangerouslyAllowPrivateNetwork);
	const accountUrl = account.url;
	const accountCode = account.code;
	async function authenticateWithRetry(maxAttempts = 10) {
		let authAttempt = 0;
		return await retryAsync(async () => {
			authAttempt += 1;
			if (opts.abortSignal?.aborted) throw new Error("Aborted while waiting to authenticate");
			try {
				runtime.log?.(`[tlon] Attempting authentication to ${accountUrl}...`);
				return await authenticate(accountUrl, accountCode, { ssrfPolicy });
			} catch (error) {
				runtime.error?.(`[tlon] Failed to authenticate (attempt ${authAttempt}): ${formatErrorMessage(error)}`);
				throw error;
			}
		}, {
			attempts: Math.max(1, maxAttempts),
			minDelayMs: 0,
			shouldRetry: () => !opts.abortSignal?.aborted,
			delayMs: ({ attempt }) => Math.min(3e4, 1e3 * 2 ** (attempt - 1)),
			onRetry: ({ delayMs }) => {
				runtime.log?.(`[tlon] Retrying authentication in ${delayMs}ms...`);
			},
			sleep: (delayMs) => sleepWithAbort(delayMs, opts.abortSignal)
		});
	}
	const cookie = await authenticateWithRetry();
	const api = new UrbitSSEClient(account.url, cookie, {
		ship: botShipName,
		ssrfPolicy,
		logger: {
			log: (message) => runtime.log?.(message),
			error: (message) => runtime.error?.(message)
		},
		onReconnect: async (client) => {
			runtime.log?.("[tlon] Re-authenticating on SSE reconnect...");
			const newCookie = await authenticateWithRetry(5);
			client.updateCookie(newCookie);
			runtime.log?.("[tlon] Re-authentication successful");
		}
	});
	let groupChannels = [];
	let botNickname = null;
	const settingsManager = createSettingsManager(api, {
		log: (msg) => runtime.log?.(msg),
		error: (msg) => runtime.error?.(msg)
	});
	const settingsState = applyTlonSettingsOverrides({
		account,
		currentSettings: {}
	});
	const installSettings = createTlonSettingsInstaller(settingsState, account, (message) => runtime.log?.(message));
	const participatedThreads = createParticipatedThreadTracker();
	const channelHistory = createChannelHistoryCache();
	const dmSendersBySession = /* @__PURE__ */ new Map();
	let sharedSessionWarningSent = false;
	try {
		const selfProfile = await api.scry("/contacts/v1/self.json");
		if (selfProfile && typeof selfProfile === "object") {
			botNickname = selfProfile.nickname?.value || null;
			if (botNickname) runtime.log?.(`[tlon] Bot nickname: ${botNickname}`);
		}
	} catch (error) {
		runtime.log?.(`[tlon] Could not fetch nickname: ${formatErrorMessage(error)}`);
	}
	let initForeigns = null;
	settingsState.currentSettings = await settingsManager.load();
	const migrations = buildTlonSettingsMigrations(account, settingsState.currentSettings);
	for (const { key, fileValue, settingsValue } of migrations) if (shouldMigrateTlonSetting(fileValue, settingsValue)) try {
		await putTlonSetting(api, key, fileValue);
		runtime.log?.(`[tlon] Migrated ${key} from config to settings store`);
	} catch (err) {
		runtime.log?.(`[tlon] Failed to migrate ${key}: ${String(err)}`);
	}
	installSettings(settingsState.currentSettings);
	runtime.log?.("[tlon] Group DMs require club enablement; dmAllowlist applies only to verified 1:1 DMs. Approve an enablement request or configure clubRules.");
	if (settingsState.effectiveAutoDiscoverChannels) {
		const initData = await fetchInitData(api, runtime);
		if (initData.channels.length > 0) groupChannels = initData.channels;
		initForeigns = initData.foreigns;
	}
	if (account.groupChannels.length > 0) {
		groupChannels = mergeUniqueStrings(groupChannels, account.groupChannels);
		runtime.log?.(`[tlon] Added ${account.groupChannels.length} manual groupChannels to monitoring`);
	}
	groupChannels = mergeUniqueStrings(groupChannels, settingsState.currentSettings.groupChannels);
	if (groupChannels.length > 0) runtime.log?.(`[tlon] Monitoring ${groupChannels.length} group channel(s): ${groupChannels.join(", ")}`);
	else runtime.log?.("[tlon] No group channels to monitor (DMs only)");
	function isOwner(ship) {
		if (!settingsState.effectiveOwnerShip) return false;
		return normalizeShip(ship) === settingsState.effectiveOwnerShip;
	}
	const processMessage = async (params) => {
		const { messageId, senderShip, isGroup, channelNest, timestamp, parentId, isThreadReply, isAdmissionAllowed, messageContent, turnAdoptionLifecycle, resolveChannelIngress } = params;
		let messageText = params.messageText;
		const clubId = params.clubId;
		const senderId = clubId === void 0 ? senderShip : clubSenderId(clubId, senderShip);
		const groupConversation = isGroup || clubId !== void 0;
		const conversationId = isGroup ? channelNest ?? senderShip : clubId !== void 0 ? `club:${clubId}` : senderShip;
		const { attachments, unavailableCount: unavailableMediaCount } = await downloadMessageImages(messageContent, account.mediaMaxBytes, turnAdoptionLifecycle?.abortSignal);
		if (attachments.length > 0) runtime.log?.(`[tlon] Downloaded ${attachments.length} image(s) from message`);
		if (isThreadReply && parentId && channelNest) {
			const threadHistory = await fetchThreadHistory(api, channelNest, parentId, runtime);
			if (threadHistory.length > 0) {
				const threadContext = threadHistory.slice(-10).map((msg) => `${msg.author}: ${msg.content}`).join("\n");
				messageText = `${`[Thread conversation - ${threadHistory.length} previous replies. You are participating in this thread. Only respond if relevant or helpful - you don't need to reply to every message.]`}\n\n[Previous messages]\n${threadContext}\n\n[Current message]\n${messageText}`;
				runtime?.log?.(`[tlon] Added thread context (${threadHistory.length} replies) to message`);
			}
		}
		const groupTarget = isGroup && channelNest ? parseChannelNest(channelNest) : null;
		const groupSendContext = groupTarget && {
			api,
			fromShip: botShipName,
			...groupTarget
		};
		if (isGroup && channelNest && isSummarizationRequest(messageText)) try {
			const history = await channelHistory.getChannelHistory(api, channelNest, runtime);
			if (history.length === 0) {
				const noHistoryMsg = "I couldn't fetch any messages for this channel. It might be empty or there might be a permissions issue.";
				if (groupSendContext && isAdmissionAllowed?.() !== false) await sendGroupMessage({
					...groupSendContext,
					text: noHistoryMsg
				});
				return;
			}
			const historyText = formatSummarizationHistoryText(history, cfg);
			messageText = `Please summarize this channel conversation (${history.length} recent messages):\n\n${historyText}\n\nProvide a concise summary highlighting:
1. Main topics discussed
2. Key decisions or conclusions
3. Action items if any
4. Notable participants`;
		} catch (error) {
			const errorMsg = `Sorry, I encountered an error while fetching the channel history: ${formatErrorMessage(error)}`;
			if (groupSendContext && isAdmissionAllowed?.() !== false) await sendGroupMessage({
				...groupSendContext,
				text: errorMsg
			});
			return;
		}
		const route = core.channel.routing.resolveAgentRoute({
			cfg,
			channel: "tlon",
			accountId: opts.accountId,
			peer: {
				kind: groupConversation ? "group" : "direct",
				id: conversationId
			}
		});
		const channelIngress = await resolveChannelIngress({
			agentId: route.agentId,
			sessionKey: route.sessionKey,
			messageId,
			inboundEventKind: "user_request"
		});
		if (!channelIngress.senderAccess.allowed) {
			runtime.log?.(`[tlon] Authorization changed before dispatch for ${senderShip}`);
			return;
		}
		if (!groupConversation) {
			const sessionKey = route.sessionKey;
			if (!dmSendersBySession.has(sessionKey)) dmSendersBySession.set(sessionKey, /* @__PURE__ */ new Set());
			const senders = dmSendersBySession.get(sessionKey);
			if (senders.size > 0 && !senders.has(senderShip)) {
				runtime.log?.("[tlon] ⚠️ SECURITY: Multiple users sharing DM session. Configure \"session.dmScope: per-channel-peer\" in OpenClaw config.");
				if (!sharedSessionWarningSent && settingsState.effectiveOwnerShip) {
					sharedSessionWarningSent = true;
					sendDm({
						api,
						fromShip: botShipName,
						toShip: settingsState.effectiveOwnerShip,
						text: "⚠️ Security Warning: Multiple users are sharing a DM session with this bot. This can leak conversation context between users.\n\nFix: Add to your OpenClaw config:\nsession:\n  dmScope: \"per-channel-peer\"\n\nDocs: https://docs.openclaw.ai/concepts/session#dm-isolation"
					}).catch((err) => runtime.error?.(`[tlon] Failed to send security warning to owner: ${formatErrorMessage(err)}`));
				}
			}
			senders.add(senderShip);
		}
		const senderRole = clubId === void 0 && isOwner(senderShip) ? "owner" : "user";
		const fromLabel = isGroup ? `${senderShip} [${senderRole}] in ${channelNest}` : clubId !== void 0 ? `${senderShip} (unverified) [${senderRole}] in group DM ${clubId}` : `${senderShip} [${senderRole}]`;
		const shouldComputeAuth = core.channel.commands.shouldComputeCommandAuthorized(messageText, cfg);
		let commandAuthorized = false;
		if (shouldComputeAuth && clubId === void 0) {
			commandAuthorized = (await resolveTlonCommandAuthorizationWithIngress({
				senderShip: senderId,
				ownerShip: settingsState.effectiveOwnerShip
			})).commandAccess.authorized;
			if (!commandAuthorized) console.log(`[tlon] Command attempt denied: ${senderShip} is not owner (owner=${settingsState.effectiveOwnerShip ?? "not configured"})`);
		}
		const promptMedia = buildTlonInboundMediaPrompt(messageText, attachments);
		const body = (await createChannelInboundEnvelopeBuilderAsync({
			cfg,
			route
		}))({
			channel: "Tlon",
			from: fromLabel,
			timestamp,
			body: promptMedia.body
		});
		const commandBody = isGroup ? stripBotMention(messageText, botShipName) : messageText;
		const bodyForAgent = unavailableMediaCount > 0 ? formatInboundMediaUnavailableText({
			body: commandBody,
			notice: `[tlon ${unavailableMediaCount > 1 ? `${unavailableMediaCount} attachments` : "attachment"} unavailable]`
		}) : commandBody;
		const ctxPayload = core.channel.inbound.buildContext({
			channel: "tlon",
			accountId: route.accountId,
			messageId,
			timestamp,
			from: isGroup ? `tlon:group:${channelNest}` : clubId !== void 0 ? `tlon:club:${clubId}` : `tlon:${senderId}`,
			sender: {
				id: senderId,
				name: clubId === void 0 ? senderShip : senderId,
				roles: [senderRole]
			},
			conversation: {
				kind: groupConversation ? "group" : "direct",
				id: conversationId,
				label: fromLabel
			},
			route: {
				agentId: route.agentId,
				dmScope: route.dmScope,
				accountId: route.accountId,
				routeSessionKey: route.sessionKey
			},
			reply: {
				to: `tlon:${botShipName}`,
				originatingTo: `tlon:${groupConversation ? conversationId : botShipName}`,
				replyToId: parentId ?? void 0
			},
			message: {
				body,
				bodyForAgent,
				rawBody: messageText,
				commandBody
			},
			channelIngress,
			extra: {
				GroupSubject: void 0,
				SenderRole: senderRole,
				CommandAuthorized: commandAuthorized,
				CommandSource: "text",
				...attachments.length > 0 && { Attachments: attachments },
				...groupConversation && { ReplyThreading: { implicitCurrentMessage: "deny" } },
				...parentId && { ThreadId: parentId }
			}
		});
		const dispatchStartTime = Date.now();
		const humanDelay = resolveHumanDelayConfig(cfg, route.agentId);
		const deliveryTarget = conversationId;
		const prepareReplyPayload = (payload) => {
			const replyText = payload.text;
			if (!replyText || !settingsState.effectiveShowModelSig) return payload;
			const extPayload = payload;
			const defaultModel = cfg.agents?.defaults?.model;
			const modelInfo = extPayload.metadata?.model || extPayload.model || (typeof defaultModel === "string" ? defaultModel : defaultModel?.primary);
			return {
				...payload,
				text: `${replyText}\n\n_[Generated by ${formatModelName(modelInfo)}]_`
			};
		};
		const replyOptions = {
			...turnAdoptionLifecycle ? bindIngressLifecycleToReplyOptions(turnAdoptionLifecycle) : {},
			...promptMedia.media.length > 0 ? { media: promptMedia.media } : {}
		};
		if (isAdmissionAllowed?.() === false) return;
		await core.channel.inbound.dispatch({
			channel: "tlon",
			accountId: route.accountId,
			cfg,
			route: {
				agentId: route.agentId,
				dmScope: route.dmScope,
				sessionKey: route.sessionKey
			},
			ctxPayload,
			replyPipeline: {},
			delivery: {
				preparePayload: prepareReplyPayload,
				durable: deliveryTarget ? () => ({
					to: deliveryTarget,
					replyToId: parentId ?? void 0,
					threadId: parentId ?? void 0
				}) : false,
				deliver: async (payload) => {
					const replyText = payload.text;
					if (!replyText) return { visibleReplySent: false };
					if (isGroup && channelNest) {
						if (!groupSendContext) return { visibleReplySent: false };
						await sendGroupMessage({
							...groupSendContext,
							text: replyText,
							replyToId: parentId
						});
						return {
							visibleReplySent: true,
							replyToId: parentId ?? void 0
						};
					}
					if (clubId !== void 0) await sendClubMessage({
						api,
						fromShip: botShipName,
						clubId,
						text: replyText
					});
					else await sendDm({
						api,
						fromShip: botShipName,
						toShip: senderShip,
						text: replyText
					});
					return { visibleReplySent: true };
				},
				onDelivered: (_payload, _info, result) => {
					if (isGroup && channelNest && parentId && result?.visibleReplySent !== false) {
						participatedThreads.add(parentId);
						runtime.log?.(`[tlon] Now tracking thread for future replies: ${parentId}`);
					}
				},
				onError: (err, info) => {
					runtime.error?.(`[tlon] ${info.kind} reply failed after ${Date.now() - dispatchStartTime}ms: ${String(err)}`);
				}
			},
			dispatcherOptions: { humanDelay },
			...turnAdoptionLifecycle || promptMedia.media.length > 0 ? { replyOptions } : {},
			record: { onRecordError: (err) => {
				runtime.error?.(`[tlon] failed updating session meta: ${String(err)}`);
			} }
		});
	};
	const watchedChannels = new Set(groupChannels);
	const citationScope = (sourceNest) => (nest) => isCitedNestInScope(nest, settingsState, account.crossChannelCitations !== false, sourceNest);
	const addWatchedChannels = (channels, logPrefix) => {
		const previousCount = watchedChannels.size;
		for (const channelNest of channels) if (!watchedChannels.has(channelNest)) {
			watchedChannels.add(channelNest);
			if (logPrefix) runtime.log?.(`${logPrefix}${channelNest}`);
		}
		return watchedChannels.size - previousCount;
	};
	const { queueApprovalRequest, handleApprovalResponse, handleAdminCommand } = createTlonApprovalRuntime({
		api,
		runtime,
		botShipName,
		state: settingsState,
		processApprovedMessage: async (approval) => {
			if (!approval.originalMessage || approval.type === "group") return;
			const isGroup = approval.type === "channel";
			const conversationId = isGroup ? approval.channelNest ?? "" : approval.clubId !== void 0 ? `club:${approval.clubId}` : approval.requestingShip;
			if (isGroup && !conversationId) return;
			const clubId = !isGroup ? approval.clubId : void 0;
			if (!isGroup && clubId === void 0 && approval.verifiedDirect !== true) {
				runtime.log?.(`[tlon] Not replaying pre-upgrade DM request from ${approval.requestingShip}: sender provenance unknown`);
				return;
			}
			const replaySenderId = clubId === void 0 ? approval.requestingShip : clubSenderId(clubId, approval.requestingShip);
			await processMessage({
				messageId: approval.originalMessage.messageId,
				senderShip: approval.requestingShip,
				clubId,
				messageText: approval.originalMessage.messageText,
				messageContent: approval.originalMessage.messageContent,
				timestamp: approval.originalMessage.timestamp,
				isGroup,
				...isGroup ? {
					channelNest: conversationId,
					parentId: approval.originalMessage.parentId,
					isThreadReply: approval.originalMessage.isThreadReply
				} : {},
				resolveChannelIngress: async (contextBinding) => await resolveTlonMessageIngress({
					senderShip: replaySenderId,
					accountId: account.accountId,
					conversation: {
						kind: isGroup || clubId !== void 0 ? "group" : "direct",
						id: conversationId
					},
					allowFrom: [replaySenderId],
					...isGroup || clubId !== void 0 ? { groupPolicy: "allowlist" } : {},
					contextBinding
				})
			});
		},
		refreshWatchedChannels: async () => {
			const { channels: discoveredChannels } = await fetchInitData(api, runtime);
			return addWatchedChannels(discoveredChannels);
		}
	});
	const handleChannelsFirehose = async (event, turnAdoptionLifecycle) => {
		try {
			const message = decodeTlonChannelsEvent(event);
			if (!message || !watchedChannels.has(message.nest)) return;
			const { nest, messageId, content, isThreadReply, messageSet } = message;
			const senderShip = normalizeShip(readStringField(content, "author") ?? "");
			if (!senderShip || senderShip === botShipName) return;
			let rawText;
			try {
				rawText = extractMessageText(content.content);
			} catch (error) {
				runtime.log?.(`[tlon] Failed to extract message text: ${formatErrorMessage(error)}`);
				return;
			}
			if (!rawText.trim()) return;
			const sentAt = asFiniteNumber(content?.sent) ?? Date.now();
			channelHistory.cacheMessage(nest, {
				author: senderShip,
				content: rawText,
				timestamp: sentAt
			});
			const { allowedShips, senderAllowed, mentionDecision, parentId, isAdmissionAllowed } = await prepareTlonGroupAdmission({
				cfg,
				account,
				api,
				channelNest: nest,
				senderShip,
				isOwner,
				botShipName,
				botNickname,
				messageContent: content.content,
				messageSeal: asNullableRecord(messageSet?.seal),
				isThreadReply,
				hasParticipatedInThread: participatedThreads.has,
				getSettings: () => settingsState.currentSettings,
				runtime
			});
			if (mentionDecision.shouldSkip) return;
			if (!senderAllowed) {
				if (settingsState.effectiveOwnerShip) {
					const approval = createPendingApproval({
						type: "channel",
						requestingShip: senderShip,
						channelNest: nest,
						messagePreview: rawText,
						originalMessage: {
							messageId,
							messageText: rawText,
							messageContent: content.content,
							timestamp: sentAt,
							parentId: parentId ?? void 0,
							isThreadReply
						}
					});
					await queueApprovalRequest(approval);
				} else runtime.log?.(`[tlon] Access denied: ${senderShip} in ${nest} (allowed: ${allowedShips.join(", ")})`);
				return;
			}
			const messageText = await resolveTlonCitations(content.content, citationScope(nest), api, runtime) + rawText;
			await processMessage({
				messageId,
				senderShip,
				messageText,
				messageContent: content.content,
				isGroup: true,
				channelNest: nest,
				timestamp: sentAt,
				parentId,
				isThreadReply,
				turnAdoptionLifecycle,
				isAdmissionAllowed,
				resolveChannelIngress: async (contextBinding) => {
					const { mode, allowedShips: currentAllowedShips } = resolveChannelAuthorization(cfg, nest, settingsState.currentSettings);
					return await resolveTlonMessageIngress({
						senderShip,
						accountId: account.accountId,
						conversation: {
							kind: "group",
							id: nest
						},
						allowFrom: [...currentAllowedShips.map(normalizeShip), ...settingsState.effectiveOwnerShip ? [normalizeShip(settingsState.effectiveOwnerShip)] : []],
						groupPolicy: mode === "restricted" ? "allowlist" : "open",
						contextBinding
					});
				}
			});
		} catch (error) {
			runtime.error?.(`[tlon] Error handling channel firehose event: ${formatErrorMessage(error)}`);
			throw error;
		}
	};
	const processedDmInvites = createActiveSnapshotTracker();
	const handleChatFirehose = async (event, turnAdoptionLifecycle) => {
		try {
			if (Array.isArray(event)) {
				const ships = processedDmInvites.beginSnapshot(event.map((invite) => normalizeShip(invite.ship || "")).filter(Boolean));
				for (const ship of ships) {
					if (processedDmInvites.has(ship)) continue;
					const ownerInvite = isOwner(ship);
					const allowed = ownerInvite || await isDmAllowedWithIngress(ship, settingsState.effectiveDmAllowlist);
					if (ownerInvite || settingsState.effectiveAutoAcceptDmInvites && allowed) {
						await api.poke({
							app: "chat",
							mark: "chat-dm-rsvp",
							json: {
								ship,
								ok: true
							}
						});
						processedDmInvites.add(ship);
						runtime.log?.(ownerInvite ? `[tlon] Auto-accepted DM invite from owner ${ship}` : `[tlon] Auto-accepted DM invite from ${ship}`);
						continue;
					}
					if (settingsState.effectiveOwnerShip && !allowed) {
						const approval = createPendingApproval({
							type: "dm",
							requestingShip: ship,
							messagePreview: "(DM invite - no message yet)"
						});
						processedDmInvites.addIfAccepted(ship, await queueApprovalRequest(approval));
					}
				}
				return;
			}
			const message = decodeTlonChatEvent(event);
			if (!message) return;
			const { whom, messageId, essay } = message;
			const authorShip = normalizeShip(readStringField(essay, "author") ?? "");
			const partnerShip = extractDmPartnerShip(whom);
			const senderShip = partnerShip || authorShip;
			const clubId = partnerShip ? void 0 : typeof whom === "string" && TLON_CLUB_ID_RE.test(whom) ? whom : void 0;
			if (!partnerShip && clubId === void 0) {
				runtime.log?.("[tlon] Dropped chat event without a valid DM peer or club ID");
				return;
			}
			const senderId = clubId !== void 0 ? clubSenderId(clubId, senderShip) : senderShip;
			if (authorShip === botShipName) return;
			if (!senderShip || senderShip === botShipName) return;
			if (authorShip && partnerShip && authorShip !== partnerShip) runtime.log?.(`[tlon] DM ship mismatch (author=${authorShip}, partner=${partnerShip}) - routing to partner`);
			let rawText;
			try {
				rawText = extractMessageText(essay.content);
			} catch (error) {
				runtime.log?.(`[tlon] Failed to extract message text: ${formatErrorMessage(error)}`);
				return;
			}
			if (!rawText.trim()) return;
			if (clubId !== void 0) {
				const policy = settingsState.effectiveClubPolicy;
				const rule = settingsState.effectiveClubRules[clubId];
				if (policy === "disabled" || rule === "deny") {
					runtime.log?.(`[tlon] Dropped disabled group DM ${clubId}`);
					return;
				}
				if (policy === "approve-each" || rule !== "allow") {
					if (settingsState.effectiveOwnerShip) await queueApprovalRequest(createPendingApproval({
						type: "club",
						clubId,
						clubMode: policy === "approve-each" ? "message" : "once",
						requestingShip: senderShip,
						messagePreview: rawText,
						originalMessage: {
							messageId,
							messageText: rawText,
							messageContent: essay.content,
							timestamp: asFiniteNumber(essay.sent) ?? Date.now()
						}
					}));
					else runtime.log?.(`[tlon] Group DM ${clubId} needs enablement: set channels.tlon.clubRules["${clubId}"] to "allow", or configure ownerShip for approval`);
					return;
				}
				await processMessage({
					messageId,
					senderShip,
					clubId,
					messageText: await resolveTlonCitations(essay.content, citationScope(), api, runtime) + rawText,
					messageContent: essay.content,
					timestamp: asFiniteNumber(essay.sent) ?? Date.now(),
					isGroup: false,
					turnAdoptionLifecycle,
					resolveChannelIngress: async (contextBinding) => resolveTlonMessageIngress({
						senderShip: senderId,
						accountId: account.accountId,
						conversation: {
							kind: "group",
							id: `club:${clubId}`
						},
						allowFrom: [],
						groupPolicy: "open",
						contextBinding
					})
				});
				return;
			}
			const ownerDm = isOwner(senderShip);
			if (ownerDm && await handleApprovalResponse(rawText)) {
				runtime.log?.("[tlon] Processed approval response from owner");
				return;
			}
			if (ownerDm && await handleAdminCommand(rawText)) {
				runtime.log?.("[tlon] Processed admin command from owner");
				return;
			}
			const resolveChannelIngress = async (contextBinding) => await resolveTlonMessageIngress({
				senderShip: senderId,
				accountId: account.accountId,
				conversation: {
					kind: "direct",
					id: senderShip
				},
				allowFrom: ownerDm ? [senderShip] : settingsState.effectiveDmAllowlist,
				contextBinding
			});
			if (!ownerDm && !(await resolveChannelIngress()).senderAccess.allowed) {
				if (settingsState.effectiveOwnerShip) {
					const approval = createPendingApproval({
						type: "dm",
						requestingShip: senderShip,
						messagePreview: rawText,
						verifiedDirect: true,
						originalMessage: {
							messageId,
							messageText: rawText,
							messageContent: essay.content,
							timestamp: asFiniteNumber(essay.sent) ?? Date.now()
						}
					});
					await queueApprovalRequest(approval);
				} else runtime.log?.(`[tlon] Blocked DM from ${senderShip}: not in allowlist`);
				return;
			}
			const can = (nest) => isOwner(senderShip) || citationScope()(nest), agentText = await resolveTlonCitations(essay.content, can, api, runtime) + rawText;
			if (ownerDm) runtime.log?.(`[tlon] Processing DM from owner ${senderShip}`);
			await processMessage({
				messageText: agentText,
				messageId,
				senderShip,
				clubId,
				messageContent: essay.content,
				isGroup: false,
				timestamp: asFiniteNumber(essay?.sent) ?? Date.now(),
				turnAdoptionLifecycle,
				resolveChannelIngress
			});
		} catch (error) {
			runtime.error?.(`[tlon] Error handling chat firehose event: ${formatErrorMessage(error)}`);
			throw error;
		}
	};
	const ingress = createTlonIngressMonitor({
		accountId: account.accountId,
		runtime,
		abortSignal: opts.abortSignal,
		dispatch: async (source, event, turnAdoptionLifecycle) => {
			if (source === "channels") {
				await handleChannelsFirehose(event, turnAdoptionLifecycle);
				return;
			}
			await handleChatFirehose(event, turnAdoptionLifecycle);
		}
	});
	const subscriptionLogHandlers = (errorLabel, endedLabel) => ({
		err: (error) => {
			runtime.error?.(`[tlon] ${errorLabel} error: ${String(error)}`);
		},
		quit: () => {
			runtime.log?.(`[tlon] ${endedLabel} ended`);
		}
	});
	try {
		runtime.log?.("[tlon] Subscribing to firehose updates...");
		for (const [source, path, label, handleEvent] of [[
			"channels",
			"/v2",
			"Channels",
			handleChannelsFirehose
		], [
			"chat",
			"/v3",
			"Chat",
			handleChatFirehose
		]]) {
			await api.subscribe({
				app: source,
				path,
				event: async (event) => {
					if ((await ingress.receive({
						source,
						event
					})).kind === "ignored") await handleEvent(event);
				},
				...subscriptionLogHandlers(`${label} firehose`, `${label} firehose subscription`)
			});
			runtime.log?.(`[tlon] Subscribed to ${source} firehose (${path})`);
		}
		await api.subscribe({
			app: "contacts",
			path: "/v1/news",
			event: (event) => {
				try {
					const eventRecord = asNullableRecord(event);
					if (eventRecord?.self) {
						const selfUpdate = asNullableRecord(eventRecord.self);
						const contact = asNullableRecord(selfUpdate?.contact);
						const nickname = asNullableRecord(contact?.nickname);
						if (nickname && "value" in nickname) {
							const newNickname = readStringField(nickname, "value") ?? null;
							if (newNickname !== botNickname) {
								botNickname = newNickname;
								runtime.log?.(`[tlon] Nickname updated: ${botNickname}`);
							}
						}
					}
				} catch (error) {
					runtime.error?.(`[tlon] Error handling contacts event: ${formatErrorMessage(error)}`);
				}
			},
			...subscriptionLogHandlers("Contacts subscription", "Contacts subscription")
		});
		runtime.log?.("[tlon] Subscribed to contacts updates (/v1/news)");
		try {
			await settingsManager.startSubscription((newSettings) => {
				addWatchedChannels(newSettings.groupChannels ?? [], "[tlon] Settings: now watching channel ");
				installSettings(newSettings);
			});
		} catch (err) {
			runtime.log?.(`[tlon] Settings subscription not available: ${String(err)}`);
		}
		try {
			await api.subscribe({
				app: "groups",
				path: "/groups/ui",
				event: async (event) => {
					try {
						const eventRecord = asNullableRecord(event);
						if (!eventRecord) return;
						const join = asNullableRecord(eventRecord.join);
						const joinedChannels = Array.isArray(join?.channels) ? join.channels : [];
						const discoveredChannels = mergeUniqueStrings(Object.keys(asNullableRecord(eventRecord.channels) ?? {}), joinedChannels.filter((channel) => typeof channel === "string")).filter((channel) => channel.startsWith("chat/"));
						addWatchedChannels(discoveredChannels, "[tlon] Auto-detected new channel: ");
						if (!settingsState.effectiveAutoAcceptGroupInvites) return;
						const settingsSnapshot = settingsState.currentSettings;
						const currentChannels = settingsSnapshot.groupChannels ?? [];
						const unpersistedChannels = discoveredChannels.filter((channel) => !currentChannels.includes(channel));
						if (unpersistedChannels.length === 0) return;
						const updatedChannels = mergeUniqueStrings(currentChannels, unpersistedChannels);
						await putTlonSetting(api, "groupChannels", updatedChannels);
						if (settingsState.currentSettings === settingsSnapshot) installSettings({
							...settingsSnapshot,
							groupChannels: updatedChannels
						}, true);
						runtime.log?.(`[tlon] Persisted ${unpersistedChannels.join(", ")} to settings store`);
					} catch (error) {
						runtime.error?.(`[tlon] Error handling groups-ui event: ${formatErrorMessage(error)}`);
						throw error;
					}
				},
				...subscriptionLogHandlers("Groups-ui subscription", "Groups-ui subscription")
			});
			runtime.log?.("[tlon] Subscribed to groups-ui for real-time channel detection");
		} catch (err) {
			runtime.log?.(`[tlon] Groups-ui subscription failed (will rely on polling): ${String(err)}`);
		}
		{
			const processedGroupInvites = /* @__PURE__ */ new Set();
			const processPendingInvites = async (foreigns, propagateWriteFailures = false) => {
				if (!foreigns || typeof foreigns !== "object") return;
				let firstWriteError;
				for (const [groupFlag, foreign] of Object.entries(foreigns)) {
					const validInvite = foreign.invites?.find((invite) => invite.valid);
					if (foreign.progress === "done" || !validInvite) {
						processedGroupInvites.delete(groupFlag);
						continue;
					}
					if (processedGroupInvites.has(groupFlag)) continue;
					const inviterShip = validInvite.from;
					const ownerInvite = isOwner(inviterShip);
					if (ownerInvite || settingsState.effectiveAutoAcceptGroupInvites && isGroupInviteAllowed(inviterShip, settingsState.effectiveGroupInviteAllowlist)) {
						try {
							await api.poke({
								app: "groups",
								mark: "group-join",
								json: {
									flag: groupFlag,
									"join-all": true
								}
							});
							processedGroupInvites.add(groupFlag);
							runtime.log?.(ownerInvite ? `[tlon] Auto-accepted group invite from owner: ${groupFlag}` : `[tlon] Auto-accepted group invite: ${groupFlag} (from ${inviterShip})`);
						} catch (err) {
							runtime.error?.(ownerInvite ? `[tlon] Failed to accept group invite from owner: ${String(err)}` : `[tlon] Failed to auto-accept group ${groupFlag}: ${String(err)}`);
							if (propagateWriteFailures && firstWriteError === void 0) firstWriteError = err instanceof Error ? err : new Error(formatErrorMessage(err));
						}
						continue;
					}
					if (settingsState.effectiveOwnerShip) {
						const approval = createPendingApproval({
							type: "group",
							requestingShip: inviterShip,
							groupFlag
						});
						if (await queueApprovalRequest(approval)) processedGroupInvites.add(groupFlag);
						continue;
					}
					if (settingsState.effectiveAutoAcceptGroupInvites) {
						runtime.log?.(`[tlon] Rejected group invite from ${inviterShip} (not in groupInviteAllowlist): ${groupFlag}`);
						processedGroupInvites.add(groupFlag);
					}
				}
				if (firstWriteError !== void 0) throw firstWriteError;
			};
			if (initForeigns) try {
				await processPendingInvites(initForeigns);
			} catch (error) {
				runtime.error?.(`[tlon] Error handling initial foreigns: ${formatErrorMessage(error)}`);
			}
			try {
				await api.subscribe({
					app: "groups",
					path: "/v1/foreigns",
					event: async (data) => {
						try {
							await processPendingInvites(data, true);
						} catch (error) {
							runtime.error?.(`[tlon] Error handling foreigns event: ${formatErrorMessage(error)}`);
							throw error;
						}
					},
					...subscriptionLogHandlers("Foreigns subscription", "Foreigns subscription")
				});
				runtime.log?.("[tlon] Subscribed to foreigns (/v1/foreigns) for auto-accepting group invites");
			} catch (err) {
				runtime.log?.(`[tlon] Foreigns subscription failed: ${String(err)}`);
			}
		}
		if (settingsState.effectiveAutoDiscoverChannels) {
			const { channels: discoveredChannels } = await fetchInitData(api, runtime);
			addWatchedChannels(discoveredChannels);
			runtime.log?.(`[tlon] Watching ${watchedChannels.size} channel(s)`);
		}
		for (const channelNest of watchedChannels) runtime.log?.(`[tlon] Watching channel: ${channelNest}`);
		runtime.log?.("[tlon] All subscriptions registered, connecting to SSE stream...");
		await api.connect();
		if (discoveryScheduler.signal.aborted) return;
		ingress.start();
		runtime.log?.("[tlon] Connected! Firehose subscriptions active");
		discoveryScheduler.schedule({
			id: "channel-discovery",
			delayMs: 12e4,
			everyMs: 12e4,
			run: async () => {
				if (!settingsState.effectiveAutoDiscoverChannels) return;
				const { channels: discoveredChannels } = await fetchInitData(api, runtime);
				if (discoveryScheduler.signal.aborted) return;
				addWatchedChannels(discoveredChannels, "[tlon] Now watching new channel: ");
			}
		});
		await waitUntilAbort(opts.abortSignal);
	} finally {
		discoveryScheduler.beginClose();
		api.stopReceiving();
		await discoveryScheduler.stop();
		await ingress.stop();
		try {
			await api.close();
		} catch (error) {
			runtime.error?.(`[tlon] Cleanup error: ${formatErrorMessage(error)}`);
		}
	}
}
// extensions/tlon/src/tlon-api.ts
const MEMEX_BASE_URL = "https://memex.tlon.network";
/** Max bytes to read from the Memex upload JSON response. */
const MEMEX_UPLOAD_RESPONSE_MAX_BYTES = 65536;
/** Total deadline for the Memex upload URL lookup, including DNS and response reading. */
const TLON_MEMEX_UPLOAD_URL_TIMEOUT_MS = 3e4;
/** Total deadline for Memex and custom S3 PUTs, including DNS and the full upload. */
const TLON_UPLOAD_TIMEOUT_MS = 3e5;
async function releaseUploadResponse(guarded) {
	if (!guarded) return;
	try {
		if (!guarded.response.bodyUsed) await guarded.response.body?.cancel();
	} catch {} finally {
		await guarded.release();
	}
}
function hasCustomS3Creds(credentials) {
	return Boolean(credentials?.accessKeyId && credentials?.endpoint && credentials?.secretAccessKey);
}
function isStorageCredentials(value) {
	if (!value || typeof value !== "object") return false;
	const record = value;
	return typeof record.endpoint === "string" && typeof record.accessKeyId === "string" && typeof record.secretAccessKey === "string";
}
function hostnameMatchesDomainBoundary(hostname, domain) {
	return hostname === domain || hostname.endsWith(`.${domain}`);
}
function isHostedShipUrl(shipUrl) {
	const trimmed = shipUrl.trim();
	if (!trimmed) return false;
	const normalized = /^[a-zA-Z][\w+.-]*:\/\//.test(trimmed) ? trimmed : `https://${trimmed}`;
	try {
		return isHostedTlonHostname(new URL(normalized).hostname);
	} catch {
		return false;
	}
}
function isHostedTlonHostname(hostname) {
	return hostnameMatchesDomainBoundary(hostname, "tlon.network") || hostnameMatchesDomainBoundary(hostname, "test.tlon.systems");
}
function assertTrustedMemexUploadUrl(rawUrl, label) {
	let parsed;
	try {
		parsed = new URL(rawUrl);
	} catch {
		throw new Error(`${label} must be a valid https URL`);
	}
	if (parsed.protocol !== "https:") throw new Error(`${label} must use https`);
	if (!isHostedTlonHostname(parsed.hostname)) throw new Error(`${label} must target a trusted hosted Tlon domain`);
	if (parsed.port && parsed.port !== "443") throw new Error(`${label} must not specify a non-standard port`);
	return parsed.toString();
}
function assertSafeUploadResultUrl(rawUrl, label) {
	let parsed;
	try {
		parsed = new URL(rawUrl);
	} catch {
		throw new Error(`${label} must be a valid http(s) URL`);
	}
	if (parsed.protocol !== "http:" && parsed.protocol !== "https:") throw new Error(`${label} must use http or https`);
	return parsed.toString();
}
function prefixEndpoint(endpoint) {
	return /https?:\/\//.test(endpoint) ? endpoint : `https://${endpoint}`;
}
function sanitizeFileName(fileName) {
	return fileName.split(/[/\\]/).pop() || fileName;
}
/** Join a storage object key onto publicUrlBase without treating #/? as URL delimiters. */
function buildCustomS3PublicUrl(publicUrlBase, fileKey) {
	const base = publicUrlBase.endsWith("/") ? publicUrlBase : `${publicUrlBase}/`;
	const encodedKey = fileKey.split("/").map((segment) => encodeURIComponent(segment)).join("/");
	return new URL(encodedKey, base).toString();
}
async function scryJson(config, cookie, path) {
	return await scryUrbitPath({
		baseUrl: config.shipUrl,
		cookie,
		ssrfPolicy: ssrfPolicyFromDangerouslyAllowPrivateNetwork(config.dangerouslyAllowPrivateNetwork),
		beforeRequest: config.assertDirectAdapterHandoff
	}, {
		path,
		auditContext: "tlon-storage-scry"
	});
}
async function uploadFile(params, clientConfig) {
	const config = {
		...clientConfig,
		shipName: clientConfig.shipName.replace(/^~/, "")
	};
	const cookie = await authenticate(config.shipUrl, await config.getCode(), {
		ssrfPolicy: ssrfPolicyFromDangerouslyAllowPrivateNetwork(config.dangerouslyAllowPrivateNetwork),
		beforeRequest: config.assertDirectAdapterHandoff
	});
	const privateNetworkPolicy = ssrfPolicyFromDangerouslyAllowPrivateNetwork(config.dangerouslyAllowPrivateNetwork);
	async function getStorageConfiguration() {
		const result = await scryJson(config, cookie, "/storage/configuration.json");
		if ("storage-update" in result && result["storage-update"]?.configuration) return result["storage-update"].configuration;
		if ("currentBucket" in result) return result;
		throw new Error("Invalid storage configuration response");
	}
	async function getStorageCredentials() {
		const result = await scryJson(config, cookie, "/storage/credentials.json");
		if ("storage-update" in result) return result["storage-update"]?.credentials ?? null;
		if (isStorageCredentials(result)) return result;
		return null;
	}
	const [storageConfig, credentials] = await Promise.all([getStorageConfiguration(), getStorageCredentials()]);
	const contentType = params.contentType || params.blob.type || "application/octet-stream";
	const extension = extensionForMime(contentType) || ".jpg";
	const fileName = sanitizeFileName(params.fileName || `upload${extension}`);
	const fileKey = `${config.shipName}/${Date.now()}-${crypto.randomUUID()}-${fileName}`;
	const useMemex = isHostedShipUrl(config.shipUrl) && (storageConfig.service === "presigned-url" || !hasCustomS3Creds(credentials));
	const uploadBlob = async (url, headers) => {
		let guarded;
		try {
			guarded = await fetchWithSsrFGuard({
				url,
				init: {
					method: "PUT",
					body: params.blob,
					headers
				},
				auditContext: useMemex ? "tlon-memex-upload" : "tlon-custom-s3-upload",
				capture: false,
				maxRedirects: 0,
				...useMemex ? {} : { policy: privateNetworkPolicy },
				timeoutMs: TLON_UPLOAD_TIMEOUT_MS,
				beforeRequest: config.assertDirectAdapterHandoff
			});
			if (useMemex) assertTrustedMemexUploadUrl(guarded.finalUrl, "Memex final upload URL");
			if (!guarded.response.ok) throw new Error(`Upload failed: ${guarded.response.status}`);
		} finally {
			await releaseUploadResponse(guarded);
		}
	};
	async function getMemexUploadUrl() {
		const contentLength = params.blob.size;
		const token = await scryJson(config, cookie, "/genuine/secret.json");
		const resolvedToken = typeof token === "string" ? token : token.secret;
		if (!resolvedToken) throw new Error("Missing genuine secret");
		const endpoint = `${MEMEX_BASE_URL}/v1/${config.shipName}/upload`;
		let guarded;
		try {
			guarded = await fetchWithSsrFGuard({
				url: endpoint,
				init: {
					method: "PUT",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({
						token: resolvedToken,
						contentLength,
						contentType,
						fileName: fileKey
					})
				},
				auditContext: "tlon-memex-upload-url",
				capture: false,
				maxRedirects: 0,
				timeoutMs: TLON_MEMEX_UPLOAD_URL_TIMEOUT_MS,
				beforeRequest: config.assertDirectAdapterHandoff
			});
			if (!guarded.response.ok) throw new Error(`Memex upload request failed: ${guarded.response.status}`);
			const data = await readProviderJsonResponse(guarded.response, "Memex upload", { maxBytes: MEMEX_UPLOAD_RESPONSE_MAX_BYTES });
			if (!data?.url || !data.filePath) throw new Error("Invalid response from Memex");
			return {
				hostedUrl: data.filePath,
				uploadUrl: data.url
			};
		} finally {
			await releaseUploadResponse(guarded);
		}
	}
	if (useMemex) {
		const { hostedUrl, uploadUrl } = await getMemexUploadUrl();
		await uploadBlob(assertTrustedMemexUploadUrl(uploadUrl, "Memex upload URL"), {
			"Cache-Control": "public, max-age=3600",
			"Content-Type": contentType
		});
		return { url: assertTrustedMemexUploadUrl(hostedUrl, "Memex hosted URL") };
	}
	if (!hasCustomS3Creds(credentials)) throw new Error("No storage credentials configured");
	const client = new S3Client({
		endpoint: prefixEndpoint(credentials.endpoint),
		region: storageConfig.region || "us-east-1",
		credentials: {
			accessKeyId: credentials.accessKeyId,
			secretAccessKey: credentials.secretAccessKey
		},
		forcePathStyle: true
	});
	const headers = {
		"Cache-Control": "public, max-age=3600",
		"Content-Type": contentType,
		"x-amz-acl": "public-read"
	};
	const command = new PutObjectCommand({
		Bucket: storageConfig.currentBucket,
		Key: fileKey,
		ContentType: headers["Content-Type"],
		CacheControl: headers["Cache-Control"],
		ACL: "public-read"
	});
	const signedUrl = await getSignedUrl(client, command, { expiresIn: 3600 });
	await uploadBlob(signedUrl, signedUrl.includes("digitaloceanspaces.com") ? headers : void 0);
	return { url: assertSafeUploadResultUrl(storageConfig.publicUrlBase ? buildCustomS3PublicUrl(storageConfig.publicUrlBase, fileKey) : expectDefined(signedUrl.split("?").at(0), "signed URL base segment"), "Upload result URL") };
}
// extensions/tlon/src/urbit/upload.ts
/**
* Fetch an image from a URL and upload it to Tlon storage.
* Falls back to the original URL on error, but only after a bounded download when a cap is set.
*/
async function uploadImageFromUrl(imageUrl, clientConfig, maxBytes, mediaAccess) {
	let sourceSizeVerified = false;
	const assertCurrent = clientConfig.assertDirectAdapterHandoff;
	let authorityRejection;
	const beforeRequest = assertCurrent ? () => {
		try {
			return assertCurrent();
		} catch (error) {
			authorityRejection ??= { error };
			throw error;
		}
	} : void 0;
	try {
		const url = new URL(imageUrl);
		if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error("Tlon image URL must use HTTP or HTTPS");
		const fetched = await readRemoteMediaBuffer({
			url: imageUrl,
			maxBytes: Math.min(maxBytes ?? MAX_IMAGE_BYTES, MAX_IMAGE_BYTES),
			...TLON_MEDIA_FETCH_TIMEOUTS,
			ssrfPolicy: buildOutboundMediaLoadOptions({ mediaAccess }).ssrfPolicy,
			beforeRequest,
			requestInit: { method: "GET" }
		});
		sourceSizeVerified = true;
		const contentType = fetched.contentType || "image/png";
		return (await uploadFile({
			blob: new Blob([bufferToBlobPart(fetched.buffer)], { type: contentType }),
			fileName: fetched.fileName?.trim() || url.pathname.split("/").pop()?.trim() || `upload-${Date.now()}.png`,
			contentType
		}, {
			...clientConfig,
			assertDirectAdapterHandoff: beforeRequest
		})).url;
	} catch (err) {
		if (authorityRejection) throw authorityRejection.error;
		assertCurrent?.();
		if (maxBytes !== void 0 && !sourceSizeVerified) throw err;
		console.warn(`[tlon] Failed to upload image, using original URL: ${String(err)}`);
		return imageUrl;
	}
}
// extensions/tlon/src/channel.runtime.ts
function resolveReplyId(replyToId, threadId) {
	return replyToId ?? threadId ? String(replyToId ?? threadId) : void 0;
}
async function sendTlonOutbound(params, kind) {
	const { cfg, to, text, accountId, replyToId, threadId, assertDirectAdapterHandoff } = params;
	const resolvedAccount = resolveTlonAccount(cfg, accountId);
	if (!resolvedAccount.configured || !resolvedAccount.ship || !resolvedAccount.url || !resolvedAccount.code) {
		const missingFields = [
			resolvedAccount.ship ? void 0 : "ship",
			resolvedAccount.url ? void 0 : "url",
			resolvedAccount.code ? void 0 : "code"
		].filter((field) => field !== void 0);
		throw new Error(`Tlon account ${resolvedAccount.accountId} not configured (missing ${missingFields.join(", ")})`);
	}
	const parsed = parseTlonTarget(to);
	if (!parsed) throw new Error(`Invalid Tlon target. Use ${formatTargetHint()}`);
	const account = resolvedAccount;
	let uploadedUrl;
	if (kind === "media") {
		const { mediaUrl } = params;
		uploadedUrl = mediaUrl ? await uploadImageFromUrl(mediaUrl, {
			shipUrl: account.url,
			shipName: account.ship,
			getCode: async () => account.code,
			dangerouslyAllowPrivateNetwork: account.dangerouslyAllowPrivateNetwork ?? void 0,
			assertDirectAdapterHandoff
		}, account.mediaMaxBytes, params.mediaAccess) : void 0;
	}
	const { url, ship, code, dangerouslyAllowPrivateNetwork } = account;
	const onPlatformSendDispatch = params.onPlatformSendDispatch;
	const ssrfPolicy = ssrfPolicyFromDangerouslyAllowPrivateNetwork(dangerouslyAllowPrivateNetwork ?? void 0);
	const cookie = await authenticate(url, code, {
		ssrfPolicy,
		beforeRequest: assertDirectAdapterHandoff
	});
	const channelId = `${Math.floor(Date.now() / 1e3)}-${crypto.randomUUID()}`;
	const shipName = ship.replace(/^~/, "");
	const api = { poke: async (pokeParams) => {
		assertDirectAdapterHandoff?.();
		await onPlatformSendDispatch?.();
		return await pokeUrbitChannel({
			baseUrl: url,
			channelId,
			ship: shipName,
			cookie: normalizeUrbitCookie(cookie),
			ssrfPolicy
		}, {
			...pokeParams,
			auditContext: "tlon-poke",
			beforeRequest: assertDirectAdapterHandoff
		});
	} };
	const fromShip = normalizeShip(account.ship);
	const story = kind === "media" ? buildMediaStory(text, uploadedUrl) : markdownToStory(text);
	if (parsed.kind === "dm") return await sendDmWithStory({
		api,
		fromShip,
		toShip: parsed.ship,
		story,
		kind
	});
	if (parsed.kind === "club") return await sendClubMessageWithStory({
		api,
		fromShip,
		clubId: parsed.clubId,
		story,
		kind
	});
	return await sendGroupMessageWithStory({
		api,
		fromShip,
		hostShip: parsed.hostShip,
		channelName: parsed.channelName,
		story,
		replyToId: resolveReplyId(replyToId, threadId),
		kind
	});
}
const tlonRuntimeOutbound = {
	sendText: (params) => sendTlonOutbound(params, "text"),
	sendMedia: (params) => sendTlonOutbound(params, "media")
};
async function probeTlonAccount(account, timeoutMs) {
	return await runChannelProbe(timeoutMs, async () => {
		const ssrfPolicy = ssrfPolicyFromDangerouslyAllowPrivateNetwork(account.dangerouslyAllowPrivateNetwork);
		const cookie = await authenticate(account.url, account.code, { ssrfPolicy });
		const { response, release } = await urbitFetch({
			baseUrl: account.url,
			path: "/~/name",
			init: {
				method: "GET",
				headers: { Cookie: cookie }
			},
			ssrfPolicy,
			timeoutMs: 3e4,
			auditContext: "tlon-probe-account"
		});
		try {
			if (!response.ok) return {
				ok: false,
				error: `Name request failed: ${response.status}`
			};
			return { ok: true };
		} finally {
			await release();
		}
	}, (error) => ({
		ok: false,
		error: error?.message ?? String(error)
	}));
}
async function startTlonGatewayAccount(ctx) {
	const account = ctx.account;
	ctx.setStatus({
		accountId: account.accountId,
		ship: account.ship,
		url: account.url
	});
	ctx.log?.info(`[${account.accountId}] starting Tlon provider for ${account.ship ?? "tlon"}`);
	return monitorTlonProvider({
		scheduler: ctx.scheduler,
		runtime: ctx.runtime,
		abortSignal: ctx.abortSignal,
		accountId: account.accountId
	});
}
export { probeTlonAccount, startTlonGatewayAccount, tlonRuntimeOutbound, tlonSetupWizard };
