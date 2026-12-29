import { a as resolveWhatsAppAccount, c as resolveMergedWhatsAppAccountConfig, s as resolveWhatsAppMediaMaxBytes } from "./accounts-1TxWaTWJ.mjs";
import { r as resolveDefaultWhatsAppAccountId } from "./account-ids-ENToBTTq.mjs";
import { n as isWhatsAppNewsletterJid } from "./normalize-target-BxCHhEuZ.mjs";
import { r as getWhatsAppConnectionController } from "./connection-controller-runtime-context-BnT2FwBQ.mjs";
import { a as markdownToWhatsAppChunks, c as toWhatsappJid, s as resolveJidToE164 } from "./targets-runtime-ojhmFFN1.mjs";
import { normalizeStringEntries, normalizeUniqueStringEntries, uniqueStrings } from "openclaw/plugin-sdk/string-coerce-runtime";
import path from "node:path";
import { resolveReactionLevel } from "openclaw/plugin-sdk/status-helpers";
import { createMessageReceiptFromOutboundResults, createReplyToFanout, listMessageReceiptPlatformIds, sanitizeForPlainText } from "openclaw/plugin-sdk/channel-outbound";
import { formatCliCommand } from "openclaw/plugin-sdk/cli-runtime";
import { PlatformMessageNotDispatchedError } from "openclaw/plugin-sdk/error-runtime";
import { resolveMarkdownTableMode } from "openclaw/plugin-sdk/markdown-table-runtime";
import { loadOutboundMediaFromUrl } from "openclaw/plugin-sdk/outbound-media";
import { requireRuntimeConfig } from "openclaw/plugin-sdk/plugin-config-runtime";
import { normalizePollInput } from "openclaw/plugin-sdk/poll-runtime";
import { resolveChunkMode, resolveTextChunkLimit } from "openclaw/plugin-sdk/reply-chunking";
import { getChildLogger } from "openclaw/plugin-sdk/runtime-env";
import { AsyncLocalStorage } from "node:async_hooks";
import { recordChannelActivity } from "openclaw/plugin-sdk/channel-activity-runtime";
import { createChannelPartialDeliveryError, isChannelPartialDeliveryError } from "openclaw/plugin-sdk/channel-inbound";
import { extensionForMime, mediaKindFromMime, mimeTypeFromFilePath, normalizeMimeType } from "openclaw/plugin-sdk/media-mime";
import { MEDIA_FFMPEG_MAX_AUDIO_DURATION_SECS, transcodeAudioBufferToOpus } from "openclaw/plugin-sdk/media-runtime";
import { resolveOutboundMediaUrls } from "openclaw/plugin-sdk/reply-payload";
import { sanitizeAssistantVisibleText, sanitizeAssistantVisibleTextWithProfile, stripToolCallXmlTags } from "openclaw/plugin-sdk/text-chunking";
// extensions/whatsapp/src/reaction-level.ts
function resolveWhatsAppReactionLevel(params) {
	const account = resolveMergedWhatsAppAccountConfig({
		cfg: params.cfg,
		accountId: params.accountId
	});
	return resolveReactionLevel({
		value: account.reactionLevel,
		defaultLevel: "minimal",
		invalidFallback: "minimal"
	});
}
// extensions/whatsapp/src/inbound/send-result.ts
function listWhatsAppDeliveredMessageIdentities(results, acceptChannel) {
	const identities = [];
	const seen = /* @__PURE__ */ new Set();
	const add = (params) => {
		if (!acceptChannel(params.channel)) return;
		const messageId = params.messageId?.trim() ?? "";
		const remoteJid = params.toJid?.trim() ?? "";
		const key = `${remoteJid}:${messageId}`;
		if (!messageId || messageId === "unknown" || !remoteJid || seen.has(key)) return;
		seen.add(key);
		identities.push({
			messageId,
			remoteJid
		});
	};
	for (const result of results) {
		if (result.channel !== "whatsapp") continue;
		add(result);
		for (const raw of result.receipt?.raw ?? []) add(raw);
		for (const part of result.receipt?.parts ?? []) add({
			channel: part.raw?.channel,
			messageId: part.raw?.messageId ?? part.platformMessageId,
			toJid: part.raw?.toJid
		});
	}
	return identities;
}
const activityAccountedWhatsAppSendResults = /* @__PURE__ */ new WeakSet();
const logicalWhatsAppDeliveryActivity = new AsyncLocalStorage();
async function withWhatsAppLogicalDeliveryActivity(run) {
	if (logicalWhatsAppDeliveryActivity.getStore()) return await run();
	return await logicalWhatsAppDeliveryActivity.run({ accountedAccountIds: /* @__PURE__ */ new Set() }, run);
}
function resolveWhatsAppReceiptKind(kind) {
	if (kind === "media" || kind === "text") return kind;
	return "unknown";
}
function toReceiptSourceResult(key) {
	return {
		channel: "whatsapp",
		messageId: key.id,
		...key.remoteJid ? { toJid: key.remoteJid } : {},
		meta: {
			fromMe: key.fromMe,
			participant: key.participant
		}
	};
}
function createWhatsAppSendReceipt(kind, keys) {
	return createMessageReceiptFromOutboundResults({
		kind: resolveWhatsAppReceiptKind(kind),
		results: keys.map(toReceiptSourceResult)
	});
}
function mergeWhatsAppReceiptSourceMetadata(sources) {
	const defined = sources.filter((source) => Boolean(source));
	const preferred = defined[0];
	if (!preferred) return;
	const merged = /* @__PURE__ */ new Map();
	const meta = /* @__PURE__ */ new Map();
	for (const source of defined.toReversed()) {
		for (const [key, value] of Object.entries(source)) if (key !== "meta" && value !== void 0) merged.set(key, value);
		for (const [key, value] of Object.entries(source.meta ?? {})) if (value !== void 0) meta.set(key, value);
	}
	const mergedSource = Object.assign({}, preferred, Object.fromEntries(merged));
	if (meta.size > 0) mergedSource.meta = Object.fromEntries(meta);
	else delete mergedSource.meta;
	return mergedSource;
}
function enrichWhatsAppDeliveryReceipt(params) {
	const seenPartIds = /* @__PURE__ */ new Set();
	const parts = params.receipt.parts.flatMap((part) => {
		if (seenPartIds.has(part.platformMessageId)) return [];
		seenPartIds.add(part.platformMessageId);
		const matchingParts = params.sources.flatMap((source) => source.parts.filter((candidate) => candidate.platformMessageId === part.platformMessageId));
		const matchingRawSources = params.sources.flatMap((source) => source.raw?.filter((raw) => raw.messageId === part.platformMessageId) ?? []);
		const raw = mergeWhatsAppReceiptSourceMetadata([
			part.raw,
			...matchingParts.map((candidate) => candidate.raw),
			...matchingRawSources
		]);
		const threadId = part.threadId ?? matchingParts.find((candidate) => candidate.threadId)?.threadId;
		const replyToId = part.replyToId ?? matchingParts.find((candidate) => candidate.replyToId)?.replyToId;
		return [{
			...part,
			...threadId ? { threadId } : {},
			...replyToId ? { replyToId } : {},
			...raw ? { raw } : {}
		}];
	});
	const threadId = params.receipt.threadId ?? params.sources.find((source) => source.threadId)?.threadId;
	const replyToId = params.receipt.replyToId ?? params.sources.find((source) => source.replyToId)?.replyToId;
	const editToken = params.receipt.editToken ?? params.sources.find((source) => source.editToken)?.editToken;
	const deleteToken = params.receipt.deleteToken ?? params.sources.find((source) => source.deleteToken)?.deleteToken;
	return {
		...params.receipt,
		parts,
		raw: parts.map((part) => part.raw ?? {
			channel: "whatsapp",
			messageId: part.platformMessageId
		}),
		...threadId ? { threadId } : {},
		...replyToId ? { replyToId } : {},
		...editToken ? { editToken } : {},
		...deleteToken ? { deleteToken } : {}
	};
}
function normalizeKey(key) {
	const id = typeof key?.id === "string" ? key.id.trim() : "";
	if (!id) return;
	return {
		id,
		remoteJid: key?.remoteJid,
		fromMe: key?.fromMe,
		participant: key?.participant
	};
}
function createWhatsAppProviderNotAcceptedError(kind) {
	const cause = /* @__PURE__ */ new Error("Baileys returned no accepted message key.");
	return new PlatformMessageNotDispatchedError(`WhatsApp ${kind} send was not accepted by the provider: ${cause.message}`, { cause });
}
function normalizeWhatsAppSendResult(result, kind) {
	const key = normalizeKey(result?.key);
	if (!key) throw createWhatsAppProviderNotAcceptedError(kind);
	return {
		kind,
		messageId: key.id,
		receipt: createWhatsAppSendReceipt(kind, [key]),
		keys: [key],
		providerAccepted: true
	};
}
function requireWhatsAppAcceptedSendResult(result) {
	if (result.providerAccepted && result.messageId !== "unknown" && result.keys.some((key) => key.id === result.messageId) && listWhatsAppSendResultMessageIds(result).includes(result.messageId)) return result;
	throw createWhatsAppProviderNotAcceptedError(result.kind);
}
function rememberWhatsAppAcceptedSend(params) {
	const accepted = requireWhatsAppAcceptedSendResult(params.result);
	params.results.push(accepted);
	if (params.results.length === 1) {
		const deliveryActivity = logicalWhatsAppDeliveryActivity.getStore();
		const alreadyAccounted = activityAccountedWhatsAppSendResults.has(accepted) || Boolean(deliveryActivity?.accountedAccountIds.has(params.accountId));
		activityAccountedWhatsAppSendResults.add(accepted);
		if (!alreadyAccounted) {
			deliveryActivity?.accountedAccountIds.add(params.accountId);
			recordChannelActivity({
				channel: "whatsapp",
				accountId: params.accountId,
				direction: "outbound"
			});
		}
	}
	return accepted;
}
function appendUnrecordedPartialReceipt(params) {
	const receipt = params.delivery?.receipt;
	const receiptIds = receipt ? listMessageReceiptPlatformIds(receipt) : [];
	const acceptedIds = uniqueStrings([...receiptIds, ...normalizeStringEntries(params.delivery?.messageIds ?? [])]).filter((id) => id !== "unknown" && !params.recordedIds.has(id));
	const messageId = acceptedIds[0];
	if (receipt && messageId) params.sources.push({
		channel: "whatsapp",
		messageId,
		receipt
	});
	const includedIds = new Set(receiptIds);
	for (const acceptedId of acceptedIds) if (!includedIds.has(acceptedId)) params.sources.push({
		channel: "whatsapp",
		messageId: acceptedId
	});
	return acceptedIds;
}
function rememberWhatsAppPartialSend(params) {
	if (!isChannelPartialDeliveryError(params.error)) return false;
	const receiptSources = [];
	const acceptedIds = appendUnrecordedPartialReceipt({
		delivery: params.error.deliveryResult,
		recordedIds: new Set(params.results.flatMap(listWhatsAppSendResultMessageIds)),
		sources: receiptSources
	});
	const messageId = acceptedIds[0];
	if (!messageId) return false;
	const receipt = createMessageReceiptFromOutboundResults({
		kind: resolveWhatsAppReceiptKind(params.kind),
		results: receiptSources
	});
	const accepted = {
		kind: params.kind,
		messageId,
		receipt,
		keys: acceptedIds.map((id) => ({ id })),
		providerAccepted: true
	};
	activityAccountedWhatsAppSendResults.add(accepted);
	params.results.push(accepted);
	return true;
}
function mergeWhatsAppAcceptedSendError(params) {
	const nested = isChannelPartialDeliveryError(params.error) ? params.error.deliveryResult : void 0;
	const receiptSources = [];
	const recordedIds = /* @__PURE__ */ new Set();
	for (const result of params.results) {
		const resultIds = listWhatsAppSendResultMessageIds(result);
		if (resultIds.every((messageId) => recordedIds.has(messageId))) continue;
		receiptSources.push({
			channel: "whatsapp",
			messageId: result.messageId,
			...result.receipt ? { receipt: result.receipt } : {}
		});
		for (const messageId of resultIds) recordedIds.add(messageId);
	}
	appendUnrecordedPartialReceipt({
		delivery: nested,
		recordedIds,
		sources: receiptSources
	});
	const receipt = enrichWhatsAppDeliveryReceipt({
		receipt: createMessageReceiptFromOutboundResults({
			kind: resolveWhatsAppReceiptKind(params.kind),
			results: receiptSources
		}),
		sources: [...params.results.flatMap((result) => result.receipt ? [result.receipt] : []), ...nested?.receipt ? [nested.receipt] : []]
	});
	const messageIds = listMessageReceiptPlatformIds(receipt);
	if (messageIds.length === 0) return params.error;
	let cause = params.error;
	const visitedPartialErrors = /* @__PURE__ */ new Set();
	while (isChannelPartialDeliveryError(cause) && cause instanceof Error && cause.cause !== void 0 && !visitedPartialErrors.has(cause)) {
		visitedPartialErrors.add(cause);
		cause = cause.cause;
	}
	return createChannelPartialDeliveryError(cause, {
		...nested,
		messageIds,
		receipt,
		visibleReplySent: true
	});
}
function combineWhatsAppSendResults(kind, results) {
	const receipt = createMessageReceiptFromOutboundResults({ results: results.map((result) => ({
		channel: "whatsapp",
		receipt: result.receipt?.platformMessageIds.length ? result.receipt : createWhatsAppSendReceipt(result.kind, result.keys)
	})) });
	const messageId = receipt.primaryPlatformMessageId;
	if (!messageId) throw createWhatsAppProviderNotAcceptedError(kind);
	receipt.parts = receipt.parts.map((part, index) => ({
		...part,
		index
	}));
	receipt.raw = results.flatMap((result) => result.receipt?.raw?.length ? result.receipt.raw : result.keys.map(toReceiptSourceResult));
	const combined = {
		kind,
		messageId,
		receipt,
		keys: results.flatMap((result) => result.keys),
		providerAccepted: results.some((result) => result.providerAccepted)
	};
	if (results.some((result) => activityAccountedWhatsAppSendResults.has(result))) activityAccountedWhatsAppSendResults.add(combined);
	return combined;
}
function listWhatsAppSendResultMessageIds(result) {
	const receiptIds = result.receipt ? listMessageReceiptPlatformIds(result.receipt) : [];
	if (receiptIds.length > 0) return receiptIds;
	return uniqueStrings(normalizeStringEntries(result.keys.map((key) => key.id)));
}
// extensions/whatsapp/src/document-filename.ts
function resolveWhatsAppDocumentFileName(params) {
	const fallbackName = `file${extensionForMime(params.mimetype) ?? ""}`;
	return stripAsciiControlCharacters(params.fileName ?? "").trim() || fallbackName;
}
function stripAsciiControlCharacters(value) {
	let stripped = "";
	for (const char of value) {
		const code = char.charCodeAt(0);
		if (code > 31 && code !== 127) stripped += char;
	}
	return stripped;
}
// extensions/whatsapp/src/outbound-media-contract.ts
const WHATSAPP_VOICE_FILE_NAME = "voice.ogg";
const WHATSAPP_VOICE_SAMPLE_RATE_HZ = 48e3;
const WHATSAPP_VOICE_BITRATE = "64k";
const WHATSAPP_VOICE_MIMETYPE = "audio/ogg; codecs=opus";
function finalizeWhatsAppVisibleText(text) {
	return sanitizeForPlainText(stripToolCallXmlTags(text, { stripFunctionCallsXmlPayloads: true }));
}
function normalizeWhatsAppPayloadText(text) {
	return finalizeWhatsAppVisibleText(sanitizeAssistantVisibleText(text ?? "")).trimStart();
}
function stripLeadingBlankLines(text) {
	return text.replace(/^(?:[ \t]*\r?\n)+/, "");
}
function normalizeWhatsAppPayloadTextPreservingIndentation(text) {
	const normalized = stripLeadingBlankLines(finalizeWhatsAppVisibleText(sanitizeAssistantVisibleTextWithProfile(stripLeadingBlankLines(text ?? ""), "history")));
	return normalized.trim() ? normalized : "";
}
function resolveAdditiveWhatsAppMediaUrls(payload) {
	return normalizeUniqueStringEntries([...payload.mediaUrl ? [payload.mediaUrl] : [], ...payload.mediaUrls ?? []]);
}
function normalizeWhatsAppOutboundPayload(payload, options) {
	const preferredMediaUrls = normalizeUniqueStringEntries(payload.mediaUrls);
	const mediaUrls = normalizeUniqueStringEntries(resolveOutboundMediaUrls({
		mediaUrl: payload.mediaUrl,
		mediaUrls: preferredMediaUrls
	}));
	const normalizeText = options?.normalizeText ?? normalizeWhatsAppPayloadText;
	return {
		...payload,
		text: normalizeText(payload.text),
		mediaUrl: mediaUrls[0],
		mediaUrls: mediaUrls.length > 0 ? mediaUrls : void 0
	};
}
function inferWhatsAppMediaKind(media, resolvedContentType) {
	const isGenericDocument = media.kind === "document" && normalizeMimeType(media.contentType) === "application/octet-stream";
	if (media.kind === "image" || media.kind === "audio" || media.kind === "video" || media.kind === "document" && !isGenericDocument) return media.kind;
	const inferredKind = mediaKindFromMime(normalizeMimeType(resolvedContentType));
	return !inferredKind || inferredKind === "sticker" || inferredKind === "unknown" ? "document" : inferredKind;
}
async function prepareWhatsAppOutboundMedia(media, mediaUrl, options) {
	const filenameMimeType = mimeTypeFromFilePath(media.fileName);
	const normalizedContentType = normalizeMimeType(media.contentType);
	const resolvedContentType = !normalizedContentType || normalizedContentType === "application/octet-stream" ? filenameMimeType ?? normalizedContentType : normalizedContentType;
	const kind = options?.forceDocument ? "document" : inferWhatsAppMediaKind(media, resolvedContentType);
	const nativeVoice = kind === "audio" && isWhatsAppNativeVoiceAudio(media.buffer);
	const mimetype = nativeVoice ? WHATSAPP_VOICE_MIMETYPE : resolvedContentType ?? "application/octet-stream";
	const fileName = kind === "document" ? resolveWhatsAppDocumentFileName({
		fileName: media.fileName ?? deriveWhatsAppDocumentFileName(mediaUrl),
		mimetype
	}) : media.fileName;
	const normalized = {
		buffer: media.buffer,
		kind,
		mimetype,
		...fileName ? { fileName } : {}
	};
	if (kind !== "audio" || nativeVoice) return normalized;
	return {
		buffer: await transcodeAudioBufferToOpus({
			audioBuffer: media.buffer,
			inputFileName: media.fileName ?? deriveWhatsAppDocumentFileName(mediaUrl) ?? "audio",
			tempPrefix: "whatsapp-voice-",
			outputFileName: WHATSAPP_VOICE_FILE_NAME,
			maxDurationSeconds: MEDIA_FFMPEG_MAX_AUDIO_DURATION_SECS,
			sampleRateHz: WHATSAPP_VOICE_SAMPLE_RATE_HZ,
			channels: 1,
			bitrate: WHATSAPP_VOICE_BITRATE
		}),
		kind: "audio",
		mimetype: WHATSAPP_VOICE_MIMETYPE
	};
}
function isWhatsAppNativeVoiceAudio(buffer) {
	const segmentCount = buffer[26];
	if (!segmentCount || buffer.toString("latin1", 0, 4) !== "OggS") return false;
	const packetOffset = 27 + segmentCount;
	return buffer.length >= packetOffset + 19 && buffer.toString("latin1", packetOffset, packetOffset + 8) === "OpusHead";
}
function deriveWhatsAppDocumentFileName(mediaUrl) {
	if (!mediaUrl) return;
	try {
		const parsed = new URL(mediaUrl);
		const fileName = path.posix.basename(parsed.pathname);
		return fileName ? decodeURIComponent(fileName) : void 0;
	} catch {
		return (mediaUrl.split(/[?#]/, 1)[0] ?? "").split(/[\\/]/).pop() || void 0;
	}
}
// extensions/whatsapp/src/send.ts
const OUTBOUND_LISTENER_WAIT_MS = 1e4;
const OUTBOUND_LISTENER_POLL_MS = 100;
async function requireOutboundActiveWebListener(params) {
	const resolvedAccountId = params.accountId?.trim() || resolveDefaultWhatsAppAccountId(params.cfg);
	const deadline = Date.now() + (params.waitForReconnect === false ? 0 : OUTBOUND_LISTENER_WAIT_MS);
	for (;;) {
		const controller = getWhatsAppConnectionController(resolvedAccountId);
		const listener = controller?.getActiveListener() ?? null;
		if (listener) return {
			accountId: resolvedAccountId,
			listener
		};
		if (!controller) {
			const cause = /* @__PURE__ */ new Error(`No active WhatsApp Web listener (account: ${resolvedAccountId}). Start the gateway, then link WhatsApp with: ${formatCliCommand(`openclaw channels login --channel whatsapp --account ${resolvedAccountId}`)}.`);
			throw new PlatformMessageNotDispatchedError(cause.message, {
				cause,
				retryable: "when_connected"
			});
		}
		if (Date.now() >= deadline) {
			const cause = /* @__PURE__ */ new Error(`No active WhatsApp Web listener (account: ${resolvedAccountId}). The connection is reconnecting and did not become ready within ${OUTBOUND_LISTENER_WAIT_MS / 1e3}s.`);
			throw new PlatformMessageNotDispatchedError(cause.message, {
				cause,
				retryable: "when_connected"
			});
		}
		await new Promise((resolve) => {
			setTimeout(resolve, OUTBOUND_LISTENER_POLL_MS);
		});
	}
}
async function resolveSentChatJid(result, fallbackJid, account) {
	const jid = result.keys.find((key) => key.remoteJid?.trim())?.remoteJid?.trim() ?? fallbackJid;
	if (!/(@lid|@hosted\.lid)$/.test(jid)) return jid;
	const phone = await resolveJidToE164(jid, {
		authDir: account.authDir,
		logMissing: false,
		lidLookup: getWhatsAppConnectionController(account.accountId)?.getCurrentSock()?.signalRepository.lidMapping
	});
	return phone ? toWhatsappJid(phone) : jid;
}
async function sendMessageWhatsApp(to, body, options) {
	return await withWhatsAppLogicalDeliveryActivity(async () => {
		let text = options.preserveLeadingWhitespace ? body : normalizeWhatsAppPayloadText(body);
		const jid = toWhatsappJid(to);
		const mediaUrls = resolveAdditiveWhatsAppMediaUrls(options);
		const mediaPayload = options.mediaPayload;
		const primaryMediaUrl = mediaUrls[0] ?? mediaPayload?.fileName;
		const hasMedia = Boolean(mediaPayload || primaryMediaUrl);
		if (!text && !hasMedia) return {
			messageId: "",
			toJid: jid
		};
		const cfg = requireRuntimeConfig(options.cfg, "WhatsApp send");
		const { listener: active, accountId: resolvedAccountId } = await requireOutboundActiveWebListener({
			cfg,
			accountId: options.accountId
		});
		const account = resolveWhatsAppAccount({
			cfg,
			accountId: resolvedAccountId
		});
		const tableMode = resolveMarkdownTableMode({
			cfg,
			channel: "whatsapp",
			accountId: resolvedAccountId
		});
		const requestedLimit = options.formatting?.textLimit ?? Infinity;
		const textLimit = Math.min(requestedLimit > 0 ? requestedLimit : Infinity, resolveTextChunkLimit(cfg, "whatsapp", resolvedAccountId, { fallbackLimit: 4e3 }), 4096);
		const textChunks = markdownToWhatsAppChunks(text, textLimit, tableMode, options.formatting?.chunkMode ?? resolveChunkMode(cfg, "whatsapp", resolvedAccountId));
		text = textChunks.shift() ?? text;
		if (!text && !hasMedia) return {
			messageId: "",
			toJid: jid
		};
		const logger = getChildLogger({
			module: "web-outbound",
			to
		});
		const acceptedResults = [];
		try {
			let mediaBuffer;
			let mediaType;
			let documentFileName;
			let visibleTextAfterVoice;
			let forceDocumentDelivery = false;
			let media;
			if (mediaPayload) media = await prepareWhatsAppOutboundMedia(mediaPayload, primaryMediaUrl, { forceDocument: options.forceDocument });
			else if (primaryMediaUrl) {
				const loadedMedia = await loadOutboundMediaFromUrl(primaryMediaUrl, {
					maxBytes: resolveWhatsAppMediaMaxBytes(account),
					optimizeImages: options.forceDocument ? false : void 0,
					mediaAccess: options.mediaAccess,
					mediaLocalRoots: options.mediaLocalRoots,
					mediaReadFile: options.mediaReadFile
				});
				const mediaWithRequestedType = options.contentType ? {
					...loadedMedia,
					contentType: options.contentType,
					kind: void 0
				} : loadedMedia;
				media = await prepareWhatsAppOutboundMedia(options.fileName ? {
					...mediaWithRequestedType,
					fileName: options.fileName
				} : mediaWithRequestedType, primaryMediaUrl, { forceDocument: options.forceDocument });
			}
			if (media) {
				mediaBuffer = media.buffer;
				mediaType = media.mimetype;
				forceDocumentDelivery = media.kind === "document" && /^(?:audio|image|video)\//u.test(media.mimetype);
				documentFileName = media.kind === "document" ? media.fileName : void 0;
				if (media.kind === "audio" && text) {
					visibleTextAfterVoice = text;
					text = "";
				}
			}
			if (!isWhatsAppNewsletterJid(jid)) {
				await active.assertSendReady?.(to);
				try {
					await active.sendComposingTo(to);
				} catch (err) {
					logger.warn({
						err: String(err),
						jid
					}, "failed to send composing presence; continuing message delivery");
				}
			}
			const accountId = Boolean(options.accountId?.trim()) ? resolvedAccountId : void 0;
			const trailingTextChunks = [visibleTextAfterVoice, ...textChunks].filter((chunk) => Boolean(chunk));
			const reportProgress = trailingTextChunks.length > 0 ? options.onDeliveryResult : void 0;
			const sendOptions = options.gifPlayback || forceDocumentDelivery || accountId || documentFileName ? {
				...options.gifPlayback ? { gifPlayback: true } : {},
				...forceDocumentDelivery ? { asDocument: true } : {},
				...documentFileName ? { fileName: documentFileName } : {},
				accountId
			} : void 0;
			const quotedMessageKey = account.replyToMode === "off" ? void 0 : options.quotedMessageKey;
			const quotedSendOptions = quotedMessageKey ? {
				...sendOptions,
				quotedMessageKey
			} : sendOptions;
			const nextReplyToId = createReplyToFanout({
				replyToId: quotedMessageKey?.id,
				replyToIdSource: options.replyToIdSource,
				replyToMode: options.replyToMode
			});
			const sendPart = async (part, buffer, mime) => {
				await options.onPlatformSendDispatch?.();
				const replyToId = nextReplyToId();
				const partOptions = replyToId ? quotedSendOptions : sendOptions;
				const accepted = requireWhatsAppAcceptedSendResult(partOptions ? await active.sendMessage(to, part, buffer, mime, partOptions) : await active.sendMessage(to, part, buffer, mime));
				acceptedResults.push(accepted);
				const result = {
					messageId: accepted.messageId,
					toJid: await resolveSentChatJid(accepted, jid, account)
				};
				return {
					...result,
					...reportProgress ? { receipt: createMessageReceiptFromOutboundResults({
						results: [{
							channel: "whatsapp",
							...result
						}],
						kind: buffer ? "media" : "text",
						replyToId
					}) } : {}
				};
			};
			const result = await sendPart(text, mediaBuffer, mediaType);
			await reportProgress?.(result);
			for (const trailingText of trailingTextChunks) {
				const trailingResult = await sendPart(trailingText);
				await reportProgress?.(trailingResult);
			}
			return {
				messageId: result.messageId,
				toJid: result.toJid
			};
		} catch (err) {
			logger.error({
				err: String(err),
				to,
				hasMedia
			}, "failed to send via web session");
			const firstAccepted = acceptedResults[0];
			throw mergeWhatsAppAcceptedSendError({
				error: err,
				kind: firstAccepted?.kind ?? (hasMedia ? "media" : "text"),
				results: acceptedResults
			});
		}
	});
}
async function sendTypingWhatsApp(to, options) {
	const { listener: active } = await requireOutboundActiveWebListener({
		cfg: requireRuntimeConfig(options.cfg, "WhatsApp typing send"),
		accountId: options.accountId,
		waitForReconnect: false
	});
	if (!isWhatsAppNewsletterJid(toWhatsappJid(to))) {
		await active.assertSendReady?.(to);
		await active.sendComposingTo(to);
	}
}
async function sendReactionWhatsApp(chatJid, messageId, emoji, options) {
	const { listener: active } = await requireOutboundActiveWebListener({
		cfg: requireRuntimeConfig(options.cfg, "WhatsApp reaction"),
		accountId: options.accountId
	});
	await active.sendReaction(chatJid, messageId, emoji, options.fromMe ?? false, options.participant);
}
async function sendPollWhatsApp(to, poll, options) {
	const cfg = requireRuntimeConfig(options.cfg, "WhatsApp poll");
	const { listener: active, accountId } = await requireOutboundActiveWebListener({
		cfg,
		accountId: options.accountId
	});
	const jid = toWhatsappJid(to);
	const normalized = normalizePollInput(poll, { maxOptions: 12 });
	if (!isWhatsAppNewsletterJid(jid)) await active.assertSendReady?.(to);
	const result = requireWhatsAppAcceptedSendResult(await active.sendPoll(to, normalized));
	return {
		messageId: result.messageId,
		toJid: await resolveSentChatJid(result, jid, resolveWhatsAppAccount({
			cfg,
			accountId
		}))
	};
}
export { resolveWhatsAppReactionLevel as _, normalizeWhatsAppOutboundPayload as a, resolveWhatsAppDocumentFileName as c, listWhatsAppSendResultMessageIds as d, mergeWhatsAppAcceptedSendError as f, withWhatsAppLogicalDeliveryActivity as g, rememberWhatsAppPartialSend as h, sendTypingWhatsApp as i, combineWhatsAppSendResults as l, rememberWhatsAppAcceptedSend as m, sendPollWhatsApp as n, normalizeWhatsAppPayloadTextPreservingIndentation as o, normalizeWhatsAppSendResult as p, sendReactionWhatsApp as r, prepareWhatsAppOutboundMedia as s, sendMessageWhatsApp as t, listWhatsAppDeliveredMessageIdentities as u };
