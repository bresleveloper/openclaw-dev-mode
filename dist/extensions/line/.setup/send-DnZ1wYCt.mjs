import { r as resolveLineAccount } from "./accounts-Dm_NoU7R.mjs";
import { _ as withoutLineQuoteTokens, a as runLinePushWithRetries, b as normalizeLineMessagingTarget, d as applyLineQuoteToken, r as findLineHttpError, y as buildLineMediaMessage } from "./channel-DW4qf8B0.mjs";
import { _ as fitsLineFlexBubble, c as cardBox, l as cardText, p as normalizeLineMessage, r as createReceiptCard, v as toFlexMessage } from "./schedule-cards-BdateBfk.mjs";
import { a as provider_http_exports, i as resolveLineChannelAccessToken } from "./probe-BRaYuHv2.mjs";
import { i as createQuickReplyItems, n as createFlexMessage, r as createLocationMessage } from "./template-messages--I5HBCOu.mjs";
import { createMessageReceiptFromOutboundResults } from "openclaw/plugin-sdk/channel-outbound";
import { createChannelPartialDeliveryError } from "openclaw/plugin-sdk/channel-inbound";
import { chunkTextRanges, markdownToIRWithMeta, stripMarkdown } from "openclaw/plugin-sdk/text-chunking";
import { createStaleWhileRevalidateCache } from "openclaw/plugin-sdk/collection-runtime";
import { logVerbose } from "openclaw/plugin-sdk/runtime-env";
import { truncateUtf16Safe } from "openclaw/plugin-sdk/text-utility-runtime";
import { HTTPFetchError, messagingApi } from "@line/bot-sdk";
import { fetchWithRuntimeDispatcherOrMockedGlobal } from "openclaw/plugin-sdk/runtime-fetch";
import { randomUUID } from "node:crypto";
import lineBotSdkPackage from "@line/bot-sdk/package.json" with { type: "json" };
import { recordChannelActivity } from "openclaw/plugin-sdk/channel-activity-runtime";
import { captureEffectAuthority } from "openclaw/plugin-sdk/fetch-runtime";
import { redactToolPayloadText } from "openclaw/plugin-sdk/logging-core";
import { requireRuntimeConfig } from "openclaw/plugin-sdk/plugin-config-runtime";
import { createDedupeCache } from "openclaw/plugin-sdk/dedupe-runtime";
// extensions/line/src/markdown-to-line.ts
function chunkLineText(segment, limit, chunkMarkdown) {
	if (!segment.parts) return chunkMarkdown(segment.text, limit).map((text) => ({ text }));
	const chunks = [];
	let text = "";
	let firstTable = Infinity;
	let lastTable = 0;
	const flush = () => {
		const start = Math.min(text.length - text.trimStart().length, firstTable);
		const end = Math.max(text.trimEnd().length, lastTable);
		const pushText = text.slice(start, end);
		if (pushText) chunks.push(pushText === text.trim() ? { text } : {
			text,
			pushText
		});
		text = "";
		firstTable = Infinity;
		lastTable = 0;
	};
	for (const part of segment.parts) {
		const pieces = part.table ? chunkTextRanges(part.text, {
			limit,
			mode: "preferred"
		}).map(({ start, end }) => part.text.slice(start, end)) : chunkMarkdown(part.text, limit);
		for (const [index, piece] of pieces.entries()) {
			if (!part.table && index > 0 || limit > 0 && text.length + piece.length > limit) flush();
			if (part.table) {
				firstTable = Math.min(firstTable, text.length);
				lastTable = text.length + piece.length;
			}
			text += piece;
		}
	}
	flush();
	return chunks;
}
const LINE_MARKDOWN_OPTIONS = {
	assistantTranscriptRoleHeaders: true,
	autolink: false,
	blockquotePrefix: "",
	headingStyle: "none",
	horizontalRuleText: "",
	linkify: false,
	preserveSourceBlockSpacing: true
};
const TRANSCRIPT_ROLE_PREFIX = "[assistant-authored transcript] ";
const LINE_FLEX_CODE_CARD_MAX_CHARS = 2e3;
function parseLineMarkdown(text, tableMode = "block") {
	return markdownToIRWithMeta(text, {
		...LINE_MARKDOWN_OPTIONS,
		tableMode
	});
}
function rangesOverlap(left, right) {
	return left.start < right.end && right.start < left.end;
}
function linkAddsHref(rawLabel, href) {
	const label = rawLabel.trim();
	return Boolean(href && label && label !== href && `mailto:${label}` !== href);
}
function trimOutsideInlineCode(text, ir, codeSpans) {
	const first = codeSpans[0];
	const last = codeSpans.at(-1);
	if (!first || !last) return text.trim();
	const before = ir.text.slice(0, first.start).replace(/<\/?u>/gi, "");
	const after = ir.text.slice(last.end).replace(/<\/?u>/gi, "");
	const start = Math.min(before.length, text.length - text.trimStart().length);
	const end = text.length - Math.min(after.length, text.length - text.trimEnd().length);
	return text.slice(start, end);
}
function projectPlainText(ir, omitted = [], additionalInsertions = [], onSegment) {
	const insertions = [...additionalInsertions];
	for (const link of ir.links) {
		if (omitted.some((range) => rangesOverlap(range, link))) continue;
		const href = link.href.trim();
		if (linkAddsHref(ir.text.slice(link.start, link.end), href)) insertions.push({
			position: link.end,
			text: ` (${href})`
		});
	}
	for (const annotation of ir.annotations ?? []) if (annotation.type === "assistant_transcript_role" && !omitted.some((range) => rangesOverlap(range, annotation))) insertions.push({
		position: annotation.start,
		text: TRANSCRIPT_ROLE_PREFIX
	});
	const inlineCodeSpans = ir.styles.filter((span) => span.style === "code" && !omitted.some((range) => rangesOverlap(range, span)));
	for (const span of inlineCodeSpans) {
		const code = ir.text.slice(span.start, span.end);
		if (stripMarkdown(code, { assistantTranscriptRoleHeaders: true }).startsWith(TRANSCRIPT_ROLE_PREFIX)) insertions.push({
			position: span.start,
			text: TRANSCRIPT_ROLE_PREFIX
		});
	}
	insertions.sort((left, right) => left.position - right.position);
	const underlineTags = [...ir.text.matchAll(/<\/?u>/gi)].map((match) => ({
		start: match.index,
		end: match.index + match[0].length
	})).filter((tag) => !inlineCodeSpans.some((span) => rangesOverlap(tag, span)) && !omitted.some((span) => rangesOverlap(tag, span)));
	const removed = [...omitted, ...underlineTags].toSorted((left, right) => left.start - right.start);
	let output = "";
	let parts = [];
	const flushText = () => {
		const tail = parts.length ? output.trimEnd() : output.trim();
		if (parts.length && tail) parts.push({ text: tail });
		const text = parts.length ? parts.map((part) => part.text).join("") : tail;
		if (text) onSegment?.({
			type: "text",
			text,
			...parts.some((part) => part.table) ? { parts } : {}
		});
		output = "";
		parts = [];
	};
	let cursor = 0;
	let insertionIndex = 0;
	const appendRange = (end) => {
		while (insertionIndex < insertions.length) {
			const insertion = insertions[insertionIndex];
			if (!insertion || insertion.position > end) break;
			if (insertion.position >= cursor) {
				output += ir.text.slice(cursor, insertion.position);
				if ("text" in insertion) output += insertion.text;
				else if ("tableText" in insertion) {
					output += "\n\n";
					const preceding = parts.length ? output : output.trimStart();
					if (preceding) parts.push({ text: preceding });
					if (insertion.tableText) parts.push({
						text: insertion.tableText,
						table: insertion.preserveTableSpaces
					});
					output = "\n\n";
				} else if (onSegment) {
					flushText();
					onSegment({
						type: "flex",
						message: insertion.message
					});
				}
				cursor = insertion.position;
			}
			insertionIndex += 1;
		}
		output += ir.text.slice(cursor, end);
		cursor = end;
	};
	for (const range of removed) {
		appendRange(range.start);
		cursor = Math.max(cursor, range.end);
		while (insertionIndex < insertions.length && (insertions[insertionIndex]?.position ?? cursor) < cursor) insertionIndex += 1;
	}
	appendRange(ir.text.length);
	if (onSegment) {
		flushText();
		return "";
	}
	return trimOutsideInlineCode(output, ir, inlineCodeSpans);
}
function renderTableCell(cell) {
	if (!cell.text) return {
		text: "-",
		hasMarkup: false
	};
	const codeSpans = cell.styles.filter((span) => span.style === "code");
	const tags = [...cell.text.matchAll(/<\/?u>/gi)].map((match) => ({
		start: match.index,
		end: match.index + match[0].length,
		closing: match[0][1] === "/"
	})).filter((tag) => !codeSpans.some((span) => rangesOverlap(tag, span)));
	const boundaries = /* @__PURE__ */ new Set([0, cell.text.length]);
	for (const style of cell.styles) {
		boundaries.add(style.start);
		boundaries.add(style.end);
	}
	for (const link of cell.links) boundaries.add(link.end);
	for (const tag of tags) {
		boundaries.add(tag.start);
		boundaries.add(tag.end);
	}
	const sortedBoundaries = [...boundaries].toSorted((left, right) => left - right);
	const spans = [];
	let underlineDepth = 0;
	let hasMarkup = false;
	const appendSpan = (span) => {
		const previous = spans.at(-1);
		if (previous && previous.weight === span.weight && previous.style === span.style && previous.decoration === span.decoration) previous.text = `${previous.text ?? ""}${span.text ?? ""}`;
		else spans.push(span);
	};
	for (let index = 0; index < sortedBoundaries.length - 1; index += 1) {
		const start = sortedBoundaries[index];
		const end = sortedBoundaries[index + 1];
		if (start === void 0 || end === void 0) continue;
		const tag = tags.find((candidate) => candidate.start === start);
		if (tag) {
			underlineDepth += tag.closing ? -1 : 1;
			hasMarkup = true;
			continue;
		}
		const text = cell.text.slice(start, end);
		if (text) {
			const active = new Set(cell.styles.filter((style) => style.start <= start && style.end >= end).map((style) => style.style));
			const weight = active.has("bold") ? "bold" : void 0;
			const style = active.has("italic") ? "italic" : void 0;
			const decoration = active.has("strikethrough") ? "line-through" : underlineDepth > 0 ? "underline" : void 0;
			hasMarkup ||= weight !== void 0 || style !== void 0 || decoration !== void 0;
			appendSpan({
				type: "span",
				text,
				weight,
				style,
				decoration
			});
		}
		for (const link of cell.links.filter((candidate) => candidate.end === end)) {
			const href = link.href.trim();
			if (linkAddsHref(cell.text.slice(link.start, link.end), href)) {
				appendSpan({
					type: "span",
					text: ` (${href})`
				});
				hasMarkup = true;
			}
		}
	}
	return {
		text: trimOutsideInlineCode(spans.map((span) => span.text ?? "").join(""), cell, codeSpans) || "-",
		...hasMarkup ? { contents: spans } : {},
		hasMarkup
	};
}
function convertTableToFlexBubble(table) {
	const requiresPlainCells = table.rowCells.length > 10;
	if (requiresPlainCells && (table.headers.length !== 2 || table.rowCells.length > 12)) return;
	let hasInlineMarkup = false;
	const renderCells = (cells) => {
		const rendered = [];
		for (const cell of cells) {
			const prepared = renderTableCell(cell);
			if (requiresPlainCells && prepared.hasMarkup) return;
			hasInlineMarkup ||= prepared.hasMarkup;
			rendered.push(prepared);
		}
		return rendered;
	};
	const headerCells = renderCells(table.headerCells);
	if (!headerCells) return;
	const rowCells = [];
	for (const row of table.rowCells) {
		const cells = renderCells(row);
		if (!cells) return;
		rowCells.push(cells);
	}
	if (table.headers.length === 2 && !hasInlineMarkup) return createReceiptCard({
		title: headerCells.map((cell) => cell.text).join(" / "),
		items: rowCells.map((row) => ({
			name: row[0]?.text ?? "-",
			value: row[1]?.text ?? "-"
		}))
	});
	const renderRow = (cells, textStyle, rowStyle) => cardBox("horizontal", cells.map((cell) => cardText(cell.text, {
		contents: cell.contents,
		...textStyle,
		size: "sm",
		flex: 1,
		wrap: true
	})), rowStyle);
	const headerRow = renderRow(headerCells, {
		weight: "bold",
		color: "#333333"
	}, { paddingBottom: "sm" });
	const dataRows = rowCells.map((row, rowIndex) => renderRow(table.headers.map((_, colIndex) => row[colIndex] ?? {
		text: "-",
		hasMarkup: false
	}), { color: "#666666" }, { margin: rowIndex === 0 ? "md" : "sm" }));
	return {
		type: "bubble",
		body: cardBox("vertical", [
			headerRow,
			{
				type: "separator",
				margin: "sm"
			},
			...dataRows
		], { paddingAll: "lg" })
	};
}
function processLineMessage(text) {
	const { ir, tables } = parseLineMarkdown(text);
	const codeSpans = ir.styles.filter((span) => span.style === "code_block");
	const plainTextInsertions = [];
	for (const table of tables) {
		const bubble = convertTableToFlexBubble(table);
		if (!bubble || !fitsLineFlexBubble(bubble)) {
			const hasPaddedCode = (cell) => cell.styles.some(({ style, start, end }) => style === "code" && /^\s|\s$/u.test(cell.text.slice(start, end)));
			const markdownCell = (cell) => projectPlainText(cell).replace(/[\\|`*_[\]~<>&]/gu, "\\$&").replace(/\r?\n/gu, " ").replace(/^\s+|(?<=\S)\s+$/gu, (edge) => "`" + (/[^ ]/u.test(edge) ? ` ${edge} ` : edge) + "`");
			const markdownRow = (cells) => `| ${cells.map(markdownCell).join(" | ")} |`;
			const markdown = [
				markdownRow(table.headerCells),
				`| ${table.headerCells.map(() => "---").join(" | ")} |`,
				...table.rowCells.map(markdownRow)
			].join("\n");
			plainTextInsertions.push({
				position: table.placeholderOffset,
				tableText: projectPlainText(parseLineMarkdown(markdown, "bullets").ir),
				preserveTableSpaces: table.headerCells.some(hasPaddedCode) || table.rowCells.some((row) => row.some(hasPaddedCode))
			});
			continue;
		}
		const message = toFlexMessage("Table", bubble);
		plainTextInsertions.push({
			position: table.placeholderOffset,
			message
		});
	}
	for (const span of codeSpans) {
		const block = {
			...span.language ? { language: span.language } : {},
			code: ir.text.slice(span.start, span.end).trimEnd()
		};
		if (!block.code.trim()) continue;
		if (block.code.length > LINE_FLEX_CODE_CARD_MAX_CHARS) {
			plainTextInsertions.push({
				position: span.start,
				text: `\n\n${block.code}\n\n`
			});
			continue;
		}
		const titleText = block.language ? `Code (${block.language})` : "Code";
		plainTextInsertions.push({
			position: span.start,
			message: toFlexMessage("Code", {
				type: "bubble",
				body: cardBox("vertical", [cardText(titleText, {
					weight: "bold",
					size: "sm",
					color: "#666666"
				}), cardBox("vertical", [cardText(block.code, {
					size: "xs",
					color: "#333333",
					wrap: true
				})], {
					backgroundColor: "#F5F5F5",
					paddingAll: "md",
					cornerRadius: "md",
					margin: "sm"
				})], { paddingAll: "lg" })
			})
		});
	}
	const segments = [];
	projectPlainText(ir, codeSpans, plainTextInsertions, (segment) => segments.push(segment));
	return segments;
}
// extensions/line/src/outbound-message-log.ts
const RECENT_SENT_LIMIT = 500;
const recentSentByAccount = /* @__PURE__ */ new Map();
function recentSentFor(accountId) {
	const existing = recentSentByAccount.get(accountId);
	if (existing) return existing;
	const created = createDedupeCache({
		ttlMs: 0,
		maxSize: RECENT_SENT_LIMIT
	});
	recentSentByAccount.set(accountId, created);
	return created;
}
function recordLineSentMessages(accountId, messageIds) {
	if (messageIds.length === 0) return;
	const recentSent = recentSentFor(accountId);
	for (const messageId of messageIds) recentSent.check(messageId);
}
function quotesLineBotMessage(accountId, quotedMessageId) {
	return recentSentByAccount.get(accountId)?.peek(quotedMessageId) ?? false;
}
// extensions/line/src/send.ts
const PROFILE_CACHE_TTL_MS = 3e5;
const PROFILE_CACHE_MAX_ENTRIES = 1e3;
const profileCache = createStaleWhileRevalidateCache({
	maxEntries: PROFILE_CACHE_MAX_ENTRIES,
	ttlMs: PROFILE_CACHE_TTL_MS
});
const groupNameCache = createStaleWhileRevalidateCache({
	maxEntries: PROFILE_CACHE_MAX_ENTRIES,
	ttlMs: PROFILE_CACHE_TTL_MS
});
const LINE_PROVIDER_RESPONSE_MAX_BYTES = 16384;
function resolveLineProviderMessageIds(response, operation) {
	const sentMessages = Array.isArray(response?.sentMessages) ? response.sentMessages : [];
	const messageIds = sentMessages.flatMap((entry) => {
		const id = entry && typeof entry === "object" ? entry.id : void 0;
		const messageId = typeof id === "string" ? id.trim() : "";
		return messageId ? [messageId] : [];
	});
	const messageId = messageIds[0];
	if (!messageId || messageIds.length !== sentMessages.length) throw createChannelPartialDeliveryError(/* @__PURE__ */ new Error(`LINE ${operation} response did not include a sent message id`), {
		messageIds,
		visibleReplySent: true
	});
	return {
		messageId,
		messageIds
	};
}
function normalizeTarget(to) {
	const normalized = normalizeLineMessagingTarget(to);
	if (!normalized) throw new Error("Recipient is required for LINE sends");
	if (normalized.length >= 33 && !/^[CUR]/.test(normalized)) throw new Error(`Recipient is not a valid LINE id (case-sensitive; expected leading capital C/U/R): ${truncateUtf16Safe(normalized, 4)}…`);
	return normalized;
}
function resolveLineMessagingAccount(opts) {
	const cfg = requireRuntimeConfig(opts.cfg, "LINE send");
	const account = resolveLineAccount({
		cfg,
		accountId: opts.accountId
	});
	return {
		account,
		token: resolveLineChannelAccessToken(opts.channelAccessToken, account)
	};
}
async function sendLineProviderMessages(operation, token, request, retryKey, authorize, assertDirectAdapterHandoff) {
	try {
		return await postLineProviderMessages(operation, token, request, retryKey, authorize, assertDirectAdapterHandoff);
	} catch (error) {
		const unquoted = findLineHttpError(error)?.status === 400 ? withoutLineQuoteTokens(request.messages) : void 0;
		if (!unquoted) throw error;
		return await postLineProviderMessages(operation, token, {
			...request,
			messages: unquoted
		}, retryKey, authorize, assertDirectAdapterHandoff);
	}
}
async function postLineProviderMessages(operation, token, request, retryKey, authorize, assertDirectAdapterHandoff) {
	const effect = captureEffectAuthority();
	const requestBody = JSON.stringify(request);
	if (authorize) {
		const authorized = authorize();
		if (!(typeof authorized === "boolean" ? authorized : await authorized)) throw new Error("LINE send authorization denied");
	}
	const response = await effect.initiate(() => {
		assertDirectAdapterHandoff?.();
		return fetchWithRuntimeDispatcherOrMockedGlobal(`https://api.line.me/v2/bot/message/${operation}`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${token}`,
				"User-Agent": `@line/bot-sdk/${lineBotSdkPackage.version}`,
				...retryKey ? { "X-Line-Retry-Key": retryKey } : {}
			},
			body: requestBody
		});
	});
	const acceptedRetryConflict = retryKey !== void 0 && response.status === 409;
	if (!response.ok && !acceptedRetryConflict) {
		const body = await (0, provider_http_exports.readResponseTextLimited)(response, LINE_PROVIDER_RESPONSE_MAX_BYTES).catch(() => "");
		const redactedBody = redactToolPayloadText(body);
		throw new HTTPFetchError(`${response.status} - ${response.statusText}`, {
			status: response.status,
			statusText: response.statusText,
			headers: response.headers,
			body: redactedBody
		});
	}
	try {
		return await (0, provider_http_exports.readProviderJsonResponse)(response, `LINE ${operation} response`, { maxBytes: LINE_PROVIDER_RESPONSE_MAX_BYTES });
	} catch (error) {
		throw createChannelPartialDeliveryError(error, {
			messageIds: [],
			visibleReplySent: true
		});
	}
}
function recordLineOutboundActivity(accountId, delivery) {
	recordLineSentMessages(accountId, delivery.messageIds);
	try {
		recordChannelActivity({
			channel: "line",
			accountId,
			direction: "outbound"
		});
	} catch (error) {
		throw createChannelPartialDeliveryError(error, {
			messageIds: delivery.messageIds,
			...delivery.receipt ? { receipt: delivery.receipt } : {},
			visibleReplySent: true
		});
	}
}
function resolveLineReceiptKind(messages) {
	const types = new Set(messages.map((message) => message.type));
	if (types.has("audio")) return "voice";
	if (types.has("image") || types.has("video")) return "media";
	if (types.has("flex") || types.has("template") || types.has("location")) return "card";
	if (types.has("text")) return "text";
	return "unknown";
}
async function pushLineMessages(to, messages, opts) {
	if (messages.length === 0) throw new Error("Message must be non-empty for LINE sends");
	const { account, token } = resolveLineMessagingAccount(opts);
	const chatId = normalizeTarget(to);
	const normalizedMessages = applyLineQuoteToken(messages, opts.quoteToken).map(normalizeLineMessage);
	const retryKey = randomUUID();
	const { messageId, messageIds } = resolveLineProviderMessageIds(await runLinePushWithRetries(() => sendLineProviderMessages("push", token, {
		to: chatId,
		messages: normalizedMessages
	}, retryKey, opts.authorize, opts.assertDirectAdapterHandoff), "line:push"), "push");
	const result = {
		messageId,
		chatId,
		receipt: createMessageReceiptFromOutboundResults({
			results: messageIds.map((providerMessageId) => ({
				channel: "line",
				messageId: providerMessageId,
				chatId,
				conversationId: chatId,
				meta: { messageCount: messages.length }
			})),
			kind: resolveLineReceiptKind(messages)
		})
	};
	recordLineOutboundActivity(account.accountId, {
		messageIds,
		receipt: result.receipt
	});
	return result;
}
async function pushMessageLine(to, text, opts) {
	const chatId = normalizeTarget(to);
	const messages = [];
	const mediaUrl = opts.mediaUrl?.trim();
	if (mediaUrl) messages.push(await buildLineMediaMessage(mediaUrl, opts, chatId));
	if (text?.trim()) messages.push({
		type: "text",
		text: text.trim()
	});
	return pushLineMessages(chatId, messages, opts);
}
async function replyMessageLine(replyToken, messages, opts) {
	const { account, token } = resolveLineMessagingAccount(opts);
	const { messageIds } = resolveLineProviderMessageIds(await sendLineProviderMessages("reply", token, {
		replyToken,
		messages: applyLineQuoteToken(messages, opts.quoteToken).map(normalizeLineMessage)
	}, void 0, opts.authorize, opts.assertDirectAdapterHandoff), "reply");
	recordLineOutboundActivity(account.accountId, { messageIds });
}
async function pushMessagesLine(to, messages, opts) {
	return pushLineMessages(to, messages, opts);
}
async function pushLocationMessage(to, location, opts) {
	return pushLineMessages(to, [createLocationMessage(location)], opts);
}
async function pushFlexMessage(to, altText, contents, opts) {
	return pushLineMessages(to, [createFlexMessage(altText, contents)], opts);
}
async function pushTemplateMessage(to, template, opts) {
	return pushLineMessages(to, [template], opts);
}
async function pushTextMessageWithQuickReplies(to, text, quickReplyLabels, opts) {
	return pushLineMessages(to, [{
		type: "text",
		text,
		quickReply: createQuickReplyItems(quickReplyLabels)
	}], opts);
}
async function showLoadingAnimation(chatId, opts) {
	const { token } = resolveLineMessagingAccount(opts);
	const client = new messagingApi.MessagingApiClient({ channelAccessToken: token });
	try {
		await client.showLoadingAnimation({
			chatId: normalizeTarget(chatId),
			loadingSeconds: 20
		});
	} catch (err) {
		logVerbose(`line: loading animation failed (non-fatal): ${String(err)}`);
	}
}
function lineProfileCacheKey(accountId, userId, scope) {
	const conversation = scope.groupId ? ["group", scope.groupId] : scope.roomId ? ["room", scope.roomId] : ["direct"];
	return JSON.stringify([
		accountId,
		"profile",
		...conversation,
		userId
	]);
}
function fetchLineMemberProfile(client, userId, scope) {
	if (scope.groupId) return client.getGroupMemberProfile(scope.groupId, userId);
	if (scope.roomId) return client.getRoomMemberProfile(scope.roomId, userId);
	return client.getProfile(userId);
}
async function getUserProfile(userId, opts) {
	try {
		const { account, token } = resolveLineMessagingAccount(opts);
		const cacheKey = lineProfileCacheKey(account.accountId, userId, opts);
		const load = async () => {
			try {
				const profile = await fetchLineMemberProfile(new messagingApi.MessagingApiClient({ channelAccessToken: token }), userId, opts);
				return {
					displayName: profile.displayName,
					pictureUrl: profile.pictureUrl
				};
			} catch (err) {
				logVerbose(`line: failed to fetch profile for ${userId}: ${String(err)}`);
				return null;
			}
		};
		return (await profileCache.read(cacheKey, load, { allowStale: false })).value;
	} catch (err) {
		logVerbose(`line: failed to fetch profile for ${userId}: ${String(err)}`);
		return null;
	}
}
async function getUserDisplayName(userId, opts) {
	return (await getUserProfile(userId, opts))?.displayName ?? userId;
}
async function getLineGroupName(groupId, opts) {
	try {
		const { account, token } = resolveLineMessagingAccount(opts);
		const cacheKey = JSON.stringify([
			account.accountId,
			"group",
			groupId
		]);
		return (await groupNameCache.read(cacheKey, async () => {
			try {
				return (await new messagingApi.MessagingApiClient({ channelAccessToken: token }).getGroupSummary(groupId)).groupName.trim() || void 0;
			} catch (err) {
				logVerbose(`line: failed to fetch group summary for ${groupId}: ${String(err)}`);
				return;
			}
		}, { allowStale: false })).value;
	} catch (err) {
		logVerbose(`line: failed to fetch group summary for ${groupId}: ${String(err)}`);
		return;
	}
}
export { pushLocationMessage as a, pushTemplateMessage as c, showLoadingAnimation as d, quotesLineBotMessage as f, pushFlexMessage as i, pushTextMessageWithQuickReplies as l, processLineMessage as m, getUserDisplayName as n, pushMessageLine as o, chunkLineText as p, getUserProfile as r, pushMessagesLine as s, getLineGroupName as t, replyMessageLine as u };
