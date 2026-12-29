import { t as __exportAll } from "./rolldown-runtime-nwUcYXjP.mjs";
import { g as resolveSlackBotToken, o as resolveDefaultSlackAccountId, s as resolveSlackAccount } from "./accounts-EaPP0fFY.mjs";
import { $ as validateSlackBlocksArray, A as countSlackTextUtf8Bytes, M as truncateSlackTextByUtf8Bytes, Ot as normalizeSlackOutboundText, St as SLACK_EDIT_TEXT_MAX_BYTES, cn as SLACK_PRIVATE_ACTION_DELIVERY_RESULT, ct as renderSlackBlockFallbackText, it as buildSlackCompleteBlocksFallbackText, k as assertSlackDetachedTargetAllowed, kt as escapeSlackMrkdwn, nt as appendSlackNativeDataPlainTextFallback, rt as buildSlackBlocksFallbackText, st as hasSlackNativeDataBlock, tt as appendSlackNativeDataFallbackText, ut as stripSlackNativeDataBlocks, y as enrichSlackWebApiError } from "./probe-CxfqU0JR.mjs";
import { f as buildSlackNativeDataDeliveryPlan, m as isSlackInvalidBlocksError, t as sendMessageSlack, y as slackComparisonText } from "./send-bhs1T1gW.mjs";
import { c as getSlackWriteClient, d as readLruMapEntry, f as writeLruMapEntry, i as createSlackTokenCacheKey, o as createSlackWriteClient, t as createSlackLookupClient } from "./client-zQIOzq2i.mjs";
import { r as fetchSlackChannelListPage } from "./cursor-pages-DiOrzZtc.mjs";
import { n as formatSlackTarget } from "./target-parsing-qS24bbam.mjs";
import { normalizeAccountId } from "openclaw/plugin-sdk/account-resolution";
import { asOptionalObjectRecord, asOptionalRecord, isRecord, normalizeLowercaseStringOrEmpty, normalizeOptionalLowercaseString, normalizeOptionalString, readNonBlankString } from "openclaw/plugin-sdk/string-coerce-runtime";
import { resolveMarkdownTableMode } from "openclaw/plugin-sdk/markdown-table-runtime";
import { createSubsystemLogger, logVerbose } from "openclaw/plugin-sdk/runtime-env";
import { captureChannelReadAuthority as captureChannelReadAuthority$1 } from "openclaw/plugin-sdk/fetch-runtime";
import { fetchWithRuntimeDispatcher as fetchWithRuntimeDispatcher$1 } from "openclaw/plugin-sdk/runtime-fetch";
import { redactToolPayloadText } from "openclaw/plugin-sdk/logging-core";
import { z } from "zod";
import { requireRuntimeConfig } from "openclaw/plugin-sdk/plugin-config-runtime";
import { formatErrorMessage, toErrorObject } from "openclaw/plugin-sdk/error-runtime";
import fs from "node:fs/promises";
import { runTasksWithConcurrency } from "openclaw/plugin-sdk/concurrency-runtime";
import { normalizeHostname } from "openclaw/plugin-sdk/host-runtime";
import { resolveRequestUrl } from "openclaw/plugin-sdk/request-url";
import { raceWithTimeout } from "openclaw/plugin-sdk/time-runtime";
import { MediaFetchError, saveRemoteMedia, unlinkIfExists } from "openclaw/plugin-sdk/media-runtime";
// extensions/slack/src/conversation-list.ts
async function resolveSlackTokenWorkspaceWithClient(client) {
	const auth = await client.auth.test();
	const teamId = normalizeOptionalString(auth.team_id);
	return {
		...teamId ? { teamId } : {},
		enterpriseInstall: auth.is_enterprise_install === true
	};
}
async function listSlackConversationsWithClient(client, opts) {
	const result = await fetchSlackChannelListPage(client, opts.cursor, {
		types: opts.types.join(","),
		excludeArchived: !opts.includeArchived,
		limit: opts.limit
	}).catch((err) => {
		throw enrichSlackWebApiError(err);
	});
	const conversations = (result.channels ?? []).flatMap((channel) => {
		const id = normalizeOptionalString(channel.id);
		if (!id) return [];
		const name = normalizeOptionalString(channel.name);
		const userId = normalizeOptionalString(channel.user);
		const topic = normalizeOptionalString(channel.topic?.value);
		const purpose = normalizeOptionalString(channel.purpose?.value);
		const type = channel.is_im ? "im" : channel.is_mpim ? "mpim" : channel.is_private || channel.is_group ? "private_channel" : "public_channel";
		return [{
			id,
			...name ? { name } : {},
			type,
			isMember: type === "im" || type === "mpim" || channel.is_member === true,
			isArchived: channel.is_archived === true,
			...userId ? { userId } : {},
			...topic ? { topic } : {},
			...purpose ? { purpose } : {}
		}];
	});
	const nextCursor = normalizeOptionalString(result.response_metadata?.next_cursor);
	return {
		conversations,
		...nextCursor ? { nextCursor } : {}
	};
}
// extensions/slack/src/conversation-open.ts
const slackTeamIdSchema = z.string().trim().regex(/^T[A-Z0-9]+$/i).optional();
function parseSlackConversationOpenInput(userIds, teamId) {
	const users = z.array(z.string().trim().regex(/^[UW][A-Z0-9]+$/)).min(1).max(8).parse(userIds);
	if (new Set(users).size !== users.length) throw new Error("Slack conversation-open requires distinct userIds.");
	return {
		users,
		teamId: slackTeamIdSchema.parse(teamId)
	};
}
async function openSlackConversationWithClient(client, input) {
	const channelId = (await client.conversations.open({ users: input.users.join(",") })).channel?.id?.trim();
	if (!channelId || !/^[CDG][A-Z0-9]+$/i.test(channelId)) throw new Error("Slack conversations.open did not return a valid conversation ID.");
	return {
		channelId,
		target: formatSlackTarget({
			teamId: input.teamId,
			kind: "channel",
			id: channelId,
			explicitKind: true
		})
	};
}
// extensions/slack/src/edit-text.ts
function buildSlackEditTextPayload(content, blocks) {
	const trimmedContent = content.trim();
	const blockText = blocks?.length ? buildSlackCompleteBlocksFallbackText(blocks).trim() : "";
	if (trimmedContent && !blockText) return trimmedContent;
	if (trimmedContent) {
		const nativePlainText = blocks?.length ? appendSlackNativeDataPlainTextFallback("", blocks).trim() : "";
		const fallbackText = Boolean(blockText && trimmedContent.includes(blockText)) || Boolean(nativePlainText && trimmedContent.includes(nativePlainText)) ? trimmedContent : blockText && !blockText.includes(trimmedContent) ? `${trimmedContent}\n\n${blockText}` : blockText || trimmedContent;
		return truncateSlackTextByUtf8Bytes(fallbackText, SLACK_EDIT_TEXT_MAX_BYTES);
	}
	if (blockText) return truncateSlackTextByUtf8Bytes(blockText, SLACK_EDIT_TEXT_MAX_BYTES);
	return " ";
}
// extensions/slack/src/monitor/block-text.ts
function formatSlackForwardedMessage(text, authorName) {
	const author = normalizeOptionalString(authorName);
	return `${author ? `[Forwarded message from ${author}]` : "[Forwarded message]"}\n${text}`;
}
function hasSlackTableBlock(blocks) {
	return blocks?.some((block) => asOptionalRecord(block)?.type === "table") ?? false;
}
function hasSlackMessageTableBlock(message) {
	return hasSlackTableBlock(message.blocks) || message.attachments?.some((attachment) => !isSlackUnfurlAttachment(attachment) && hasSlackTableBlock(attachment.blocks)) === true;
}
function isSlackUnfurlAttachment(attachment) {
	return attachment.is_msg_unfurl === true || attachment.is_app_unfurl === true || typeof attachment.app_unfurl_url === "string" && attachment.app_unfurl_url.trim().length > 0;
}
function resolveSlackBlocksText(blocks) {
	if (!blocks?.length) return;
	const parts = [];
	let hasRichText = false;
	let hasNativeData = false;
	for (const block of blocks) {
		const blockType = asOptionalRecord(block)?.type;
		hasRichText ||= blockType === "rich_text";
		hasNativeData ||= blockType === "data_visualization" || blockType === "data_table" || blockType === "table";
		const text = renderSlackBlockFallbackText(block, {
			nativeDataFormat: "plain",
			nativeReferenceFormat: "plain"
		});
		if (text) parts.push(text);
	}
	return parts.length > 0 ? {
		text: parts.join("\n"),
		hasRichText,
		hasNativeData
	} : void 0;
}
function appendDistinctSlackText(base, addition) {
	if (!base) return addition;
	const comparableBase = `\n${base.replace(/\r\n?/g, "\n")}\n`;
	const comparableAddition = `\n${addition.replace(/\r\n?/g, "\n")}\n`;
	if (comparableBase.includes(comparableAddition)) return base;
	return `${base}\n${addition}`;
}
function resolveSlackAttachmentTableTexts(attachments) {
	const seen = /* @__PURE__ */ new Set();
	const texts = [];
	for (const attachment of attachments ?? []) {
		if (isSlackUnfurlAttachment(attachment)) continue;
		for (const block of attachment.blocks ?? []) {
			if (asOptionalRecord(block)?.type !== "table") continue;
			const text = renderSlackBlockFallbackText(block, { nativeDataFormat: "plain" });
			if (!text || seen.has(text)) continue;
			seen.add(text);
			texts.push(text);
		}
	}
	return texts;
}
function resolveSlackMessageText(message, options = {}) {
	let resolved = chooseSlackPrimaryText({
		messageText: options.preserveMessageTextWhitespace ? readNonBlankString(message.text) : normalizeOptionalString(message.text),
		blocksText: resolveSlackBlocksText(message.blocks)
	});
	for (const tableText of resolveSlackAttachmentTableTexts(message.attachments)) resolved = appendDistinctSlackText(resolved, tableText);
	return resolved;
}
function chooseSlackPrimaryText(params) {
	const { messageText, blocksText } = params;
	if (!blocksText) return messageText;
	if (!messageText) return blocksText.text;
	if (blocksText.hasNativeData) {
		const comparableMessageText = messageText.replace(/\s+/g, " ").trim();
		const comparableBlocksText = blocksText.text.replace(/\s+/g, " ").trim();
		if (comparableMessageText.includes(comparableBlocksText)) return messageText;
		return comparableBlocksText.startsWith(comparableMessageText) ? blocksText.text : `${messageText}\n${blocksText.text}`;
	}
	const preview = messageText.trim();
	return blocksText.text.length > preview.length && (blocksText.hasRichText || blocksText.text.startsWith(preview)) ? blocksText.text : messageText;
}
// extensions/slack/src/file-reference.ts
function formatSlackFileReference(file) {
	const name = normalizeOptionalString(file?.name) ?? "file";
	const mimetype = normalizeOptionalString(file?.mimetype);
	const size = file?.size;
	const fileId = normalizeOptionalString(file?.id);
	const metadata = [
		mimetype,
		typeof size === "number" && Number.isSafeInteger(size) && size >= 0 ? `${size} bytes` : void 0,
		fileId ? `fileId: ${fileId}` : void 0
	].filter((value) => value !== void 0);
	return metadata.length > 0 ? `${name} (${metadata.join(", ")})` : name;
}
function formatSlackFileReferenceList(files) {
	if (!files?.length) return "file";
	return files.map((file) => formatSlackFileReference(file)).join(", ");
}
// extensions/slack/src/monitor/media.runtime.ts
const slackMediaLog = createSubsystemLogger("gateway/channels/slack").child("media");
// extensions/slack/src/monitor/slack-client-kind.ts
function isGovSlackClient(client) {
	const apiUrl = client?.slackApiUrl ? URL.parse(client.slackApiUrl) : null;
	return apiUrl?.protocol === "https:" && !apiUrl.port && normalizeHostname(apiUrl.hostname) === "slack-gov.com";
}
// extensions/slack/src/monitor/media.ts
var media_exports = /* @__PURE__ */ __exportAll({
	SLACK_MEDIA_READ_IDLE_TIMEOUT_MS: () => SLACK_MEDIA_READ_IDLE_TIMEOUT_MS,
	resolveSlackAttachmentContent: () => resolveSlackAttachmentContent,
	resolveSlackMedia: () => resolveSlackMedia
});
function isSlackHostname(hostname, govSlack) {
	const normalized = normalizeHostname(hostname);
	if (!normalized) return false;
	if (govSlack) return normalized === "files.slack-gov.com";
	return [
		"slack.com",
		"slack-edge.com",
		"slack-files.com"
	].some((suffix) => normalized === suffix || normalized.endsWith(`.${suffix}`));
}
function assertSlackFileUrl(rawUrl, govSlack) {
	const parsed = URL.parse(rawUrl);
	if (!parsed) throw new Error(`Invalid Slack file URL: ${rawUrl}`);
	if (parsed.protocol !== "https:") throw new Error(`Refusing Slack file URL with non-HTTPS protocol: ${parsed.protocol}`);
	if (!isSlackHostname(parsed.hostname, govSlack)) throw new Error(`Refusing to send Slack token to non-Slack host "${parsed.hostname}" (url: ${rawUrl})`);
	return parsed;
}
function captureSlackMediaReadGuard(params) {
	const inherited = captureChannelReadAuthority$1();
	const { assertCurrent, abortSignal } = params;
	if (!assertCurrent && !abortSignal) return inherited;
	return () => {
		inherited?.();
		abortSignal?.throwIfAborted();
		assertCurrent?.();
	};
}
function createSlackMediaFetch(govSlack, assertReadAuthority = captureChannelReadAuthority$1()) {
	return async (input, init) => {
		const url = resolveRequestUrl(input);
		if (!url) throw new Error("Unsupported fetch input: expected string, URL, or Request");
		const parsed = assertSlackFileUrl(url, govSlack);
		const fetchImpl = "dispatcher" in (init ?? {}) ? fetchWithRuntimeDispatcher$1 : globalThis.fetch;
		assertReadAuthority?.();
		return fetchImpl(parsed.href, {
			...init,
			redirect: "manual"
		});
	};
}
const SLACK_MEDIA_SSRF_POLICY = {
	allowedHostnames: [
		"*.slack.com",
		"*.slack-edge.com",
		"*.slack-files.com"
	],
	hostnameAllowlist: [
		"*.slack.com",
		"*.slack-edge.com",
		"*.slack-files.com"
	],
	allowRfc2544BenchmarkRange: true
};
const SLACK_GOV_MEDIA_SSRF_POLICY = {
	hostnameAllowlist: ["files.slack-gov.com"],
	allowRfc2544BenchmarkRange: true
};
const SLACK_MEDIA_READ_IDLE_TIMEOUT_MS = 6e4;
const SLACK_MEDIA_TOTAL_TIMEOUT_MS = 12e4;
async function saveSlackMedia(params) {
	const url = assertSlackFileUrl(params.url, params.govSlack).href;
	const totalTimeoutMs = params.totalTimeoutMs ?? SLACK_MEDIA_TOTAL_TIMEOUT_MS;
	const timeoutAbortController = totalTimeoutMs ? new AbortController() : void 0;
	const abortSignals = [params.abortSignal, timeoutAbortController?.signal].filter((signal) => Boolean(signal));
	const signal = abortSignals.length > 1 ? AbortSignal.any(abortSignals) : abortSignals[0];
	const savePromise = saveRemoteMedia({
		url,
		fetchImpl: createSlackMediaFetch(params.govSlack, params.assertReadAuthority),
		beforeRequest: params.assertReadAuthority,
		assertCurrent: params.assertCurrent,
		requestInit: {
			headers: { Authorization: `Bearer ${params.token}` },
			...signal ? { signal } : {}
		},
		...params.file ? {
			filePathHint: params.file.name,
			fallbackContentType: resolveSlackMediaMimetype(params.file)
		} : {},
		maxBytes: params.maxBytes,
		ssrfPolicy: params.govSlack ? SLACK_GOV_MEDIA_SSRF_POLICY : SLACK_MEDIA_SSRF_POLICY,
		readIdleTimeoutMs: params.readIdleTimeoutMs ?? 6e4
	});
	if (!totalTimeoutMs) return await savePromise;
	return await raceWithTimeout(savePromise, totalTimeoutMs, () => {
		timeoutAbortController?.abort();
		throw new Error(`slack media download timed out after ${totalTimeoutMs}ms`);
	}, { ref: false });
}
function resolveSlackMediaMimetype(file, fetchedContentType) {
	const mime = fetchedContentType ?? file.mimetype;
	if (file.subtype === "slack_audio" && mime?.startsWith("video/")) return mime.replace("video/", "audio/");
	return mime;
}
function looksLikeHtmlBuffer(buffer) {
	const head = normalizeLowercaseStringOrEmpty(buffer.subarray(0, 512).toString("utf-8"));
	return head.startsWith("<!doctype html") || head.startsWith("<html");
}
async function looksLikeHtmlFile(filePath) {
	const handle = await fs.open(filePath, "r").catch(() => null);
	if (!handle) return false;
	try {
		const buffer = Buffer.alloc(512);
		const { bytesRead } = await handle.read(buffer, 0, buffer.byteLength, 0);
		return looksLikeHtmlBuffer(buffer.subarray(0, bytesRead));
	} finally {
		await handle.close().catch(() => void 0);
	}
}
const MAX_SLACK_MEDIA_CONCURRENCY = 3;
const MAX_SLACK_FORWARDED_ATTACHMENTS = 8;
const SLACK_MEDIA_LIMIT_REASON = `omitted: 8-file limit`;
async function downloadSlackMediaFile(params) {
	const assertReadAuthority = captureSlackMediaReadGuard(params);
	assertReadAuthority?.();
	const saved = await saveSlackMedia({
		...params,
		assertReadAuthority
	});
	const fileMime = normalizeOptionalLowercaseString(params.file.mimetype);
	const fileName = normalizeLowercaseStringOrEmpty(params.file.name);
	if (!(fileMime === "text/html" || fileName.endsWith(".html") || fileName.endsWith(".htm"))) {
		if (normalizeOptionalLowercaseString(saved.contentType?.split(";")[0]) === "text/html" || await looksLikeHtmlFile(saved.path)) {
			await unlinkIfExists(saved.path);
			throw new Error("blocked: unexpected HTML content");
		}
	}
	const contentType = resolveSlackMediaMimetype(params.file, saved.contentType);
	const label = saved.fileName ?? params.file.name;
	return {
		path: saved.path,
		size: saved.size,
		...contentType ? { contentType } : {},
		...label ? { fileName: label } : {},
		placeholder: `[Slack file: ${formatSlackFileReference({
			...params.file,
			name: label
		})}]`
	};
}
function resolveForwardedAttachmentImageUrl(attachment, govSlack) {
	const rawUrl = attachment.image_url?.trim();
	if (!rawUrl) return null;
	try {
		return assertSlackFileUrl(rawUrl, govSlack).href;
	} catch {
		return null;
	}
}
function resolveOverLimitReason(error, overLimitReason) {
	return error instanceof MediaFetchError && error.code === "max_bytes" ? overLimitReason : void 0;
}
async function resolveSlackMedia(params) {
	const assertCurrent = captureSlackMediaReadGuard(params);
	const govSlack = isGovSlackClient(params.client);
	const files = params.files ?? [];
	const limitedFiles = files.length > 8 ? files.slice(0, 8) : files;
	for (const file of files.slice(8)) params.unavailableFiles?.set(file, SLACK_MEDIA_LIMIT_REASON);
	const refreshFileUrl = async (file) => {
		const { client, isRefreshedFileAllowed } = params;
		if (!file.id || !client) return null;
		const assertRefreshCurrent = captureSlackMediaReadGuard(params);
		try {
			assertRefreshCurrent?.();
			const info = await client.files.info({ file: file.id });
			assertRefreshCurrent?.();
			const freshFile = info.file;
			if (freshFile && isRefreshedFileAllowed?.(freshFile) === false) {
				logVerbose(`slack: refreshed file metadata rejected for file id=${file.id}`);
				return null;
			}
			const freshUrl = freshFile?.url_private_download ?? freshFile?.url_private;
			if (freshUrl) return freshUrl;
			logVerbose(`slack: files.info returned no private URL for file id=${file.id}`);
			return null;
		} catch {
			assertRefreshCurrent?.();
			logVerbose(`slack: files.info failed for file id=${file.id}`);
			return null;
		}
	};
	const { results, hasError, firstError } = await runTasksWithConcurrency({
		tasks: limitedFiles.map((file) => async () => {
			assertCurrent?.();
			const preloaded = params.preloadedMedia?.get(file);
			if (preloaded) return preloaded;
			const eventUrl = file.url_private_download ?? file.url_private;
			let url = eventUrl ?? await refreshFileUrl(file);
			let reason = "no private download URL";
			for (let attempt = 0; url && attempt < 2; attempt += 1) {
				try {
					return await downloadSlackMediaFile({
						...params,
						file,
						url,
						govSlack
					});
				} catch (error) {
					const overLimit = resolveOverLimitReason(error, params.overLimitReason);
					if (overLimit) {
						reason = overLimit;
						break;
					}
					reason = redactToolPayloadText(formatErrorMessage(error)).replace(/\s+/g, " ").slice(0, 200);
				}
				assertCurrent?.();
				url = attempt === 0 && eventUrl ? await refreshFileUrl(file) : null;
			}
			params.unavailableFiles?.set(file, reason);
			slackMediaLog.warn("slack: file unavailable", {
				fileId: file.id,
				reason: reason === "no private download URL" ? "missing-url" : "download-failed"
			});
			return null;
		}),
		limit: MAX_SLACK_MEDIA_CONCURRENCY,
		errorMode: "stop"
	});
	if (hasError) throw toErrorObject(firstError, "Slack media read failed");
	const resolved = results.filter((result) => result !== null);
	return resolved.length > 0 ? resolved : null;
}
async function resolveSlackAttachmentContent(params) {
	const forwardedAttachments = (params.attachments ?? []).filter((attachment) => attachment.is_share === true).slice(0, MAX_SLACK_FORWARDED_ATTACHMENTS);
	const candidates = [...params.files ?? [], ...forwardedAttachments.flatMap((attachment) => attachment.files ?? [])];
	if (forwardedAttachments.length === 0 && candidates.length === 0) return null;
	const fileGroups = /* @__PURE__ */ new Map();
	const allFiles = candidates.filter((file) => {
		const fileId = normalizeOptionalString(file.id);
		if (!fileId) return true;
		const group = fileGroups.get(fileId);
		if (group) {
			group.push(file);
			return false;
		}
		fileGroups.set(fileId, [file]);
		return true;
	}).map((file, index) => {
		if (index >= 8) return file;
		const group = fileGroups.get(normalizeOptionalString(file.id) ?? "");
		const preloaded = group?.find((candidate) => params.preloadedMedia?.has(candidate));
		if (preloaded) return preloaded;
		if (!group || file.url_private_download || file.url_private) return file;
		const downloadable = group.find((candidate) => candidate.url_private_download || candidate.url_private);
		return downloadable ? Object.assign({}, file, downloadable) : file;
	});
	const pendingFiles = new Map(allFiles.slice(0, 8).map((file) => [normalizeOptionalString(file.id) ?? file, file]));
	const unavailableFileReasons = /* @__PURE__ */ new Map();
	const resolveFiles = (files) => resolveSlackMedia({
		...params,
		unavailableFiles: unavailableFileReasons,
		files: files?.flatMap((file) => {
			const key = normalizeOptionalString(file.id) ?? file;
			const selected = pendingFiles.get(key);
			pendingFiles.delete(key);
			return selected ? [selected] : [];
		})
	});
	const textByAttachment = /* @__PURE__ */ new Map();
	let unavailableMediaCount = 0;
	const govSlack = isGovSlackClient(params.client);
	const { results, hasError, firstError } = await runTasksWithConcurrency({
		tasks: [() => resolveFiles(params.files), async () => {
			const attachmentMedia = [];
			for (const att of forwardedAttachments) {
				const textBlocks = [];
				const text = att.text?.trim() || att.fallback?.trim();
				if (text) textBlocks.push(formatSlackForwardedMessage(text, att.author_name));
				const imageUrl = resolveForwardedAttachmentImageUrl(att, govSlack);
				if (imageUrl) try {
					const assertReadAuthority = captureSlackMediaReadGuard(params);
					const saved = await saveSlackMedia({
						...params,
						url: imageUrl,
						govSlack,
						assertReadAuthority
					});
					const label = saved.fileName ?? "forwarded image";
					attachmentMedia.push({
						path: saved.path,
						size: saved.size,
						contentType: saved.contentType,
						...saved.fileName ? { fileName: saved.fileName } : {},
						placeholder: `[Forwarded image: ${label}]`
					});
				} catch (error) {
					const overLimit = resolveOverLimitReason(error, params.overLimitReason);
					if (overLimit) textBlocks.push(`[Forwarded image unavailable (${overLimit})]`);
					unavailableMediaCount += 1;
					slackMediaLog.warn("slack: forwarded image unavailable");
				}
				if (textBlocks.length) textByAttachment.set(att, textBlocks.join("\n\n"));
				attachmentMedia.push(...await resolveFiles(att.files) ?? []);
			}
			return attachmentMedia;
		}],
		limit: 2,
		errorMode: "stop"
	});
	if (hasError) throw toErrorObject(firstError, "Slack attachment read failed");
	const allMedia = results.flatMap((media) => media ?? []);
	const unavailableFiles = allFiles.flatMap((file, index) => {
		const reason = index >= 8 ? SLACK_MEDIA_LIMIT_REASON : unavailableFileReasons.get(file);
		return reason ? [{
			...file,
			reason
		}] : [];
	});
	unavailableMediaCount += unavailableFiles.length;
	if (textByAttachment.size === 0 && allMedia.length === 0 && allFiles.length === 0 && unavailableMediaCount === 0) return null;
	return {
		textByAttachment,
		media: allMedia,
		unavailableMediaCount,
		...unavailableFiles.length > 0 ? { files: unavailableFiles } : {}
	};
}
// extensions/slack/src/user-profiles.ts
const SLACK_USER_PROFILE_CACHE_MAX_ENTRIES = 2048;
const profileCaches = /* @__PURE__ */ new Map();
function accountCache(accountId) {
	let cache = profileCaches.get(accountId);
	if (!cache) {
		cache = /* @__PURE__ */ new Map();
		profileCaches.set(accountId, cache);
	}
	return cache;
}
const cacheKey = (scope, userId) => `${scope.token ? createSlackTokenCacheKey(scope.token) : "client"}\0${scope.teamId ?? ""}\0${userId}`;
function resetSlackUserProfileCache(accountId) {
	profileCaches.set(accountId, /* @__PURE__ */ new Map());
}
function readCachedSlackUserProfile(scope, userId) {
	return readLruMapEntry(accountCache(scope.accountId), cacheKey(scope, userId));
}
async function resolveSlackUserProfile(params) {
	const cached = params.refresh ? void 0 : readCachedSlackUserProfile(params, params.userId);
	if (cached) return cached;
	const { ok, user } = await params.client.users.info({
		...params.token ? { token: params.token } : {},
		user: params.userId
	});
	if (params.refresh && (!ok || user?.id !== params.userId || user.deleted === true)) return { inactive: true };
	const profile = user?.profile;
	const entry = {
		displayName: normalizeOptionalString(profile?.display_name),
		realName: normalizeOptionalString(profile?.real_name),
		handle: normalizeOptionalString(user?.name),
		imageUrl: normalizeOptionalString(profile?.image_192) ?? normalizeOptionalString(profile?.image_512) ?? normalizeOptionalString(profile?.image_72)
	};
	writeLruMapEntry(accountCache(params.accountId), cacheKey(params, params.userId), entry, SLACK_USER_PROFILE_CACHE_MAX_ENTRIES);
	return entry;
}
const MENTION_PATTERN = /<@([UW][A-Z0-9]+)(?:\|[^>]*)?>/g;
function blockMentions(node, ids) {
	if (Array.isArray(node)) node.forEach((child) => blockMentions(child, ids));
	else if (isRecord(node)) {
		if (node.type === "user" && typeof node.user_id === "string") ids.add(node.user_id);
		Object.values(node).forEach((child) => blockMentions(child, ids));
	}
}
function mentionedUsers(message) {
	const ids = /* @__PURE__ */ new Set();
	for (const match of message.text?.matchAll(MENTION_PATTERN) ?? []) ids.add(match[1]);
	blockMentions(message.blocks, ids);
	return ids;
}
async function addSlackUserProfiles(params) {
	const authors = params.messages.flatMap((message) => message.user && !message.user_profile ? [message.user] : []);
	const mentions = new Set(params.messages.flatMap((message) => [...mentionedUsers(message)]));
	const profiles = new Map(await Promise.all([.../* @__PURE__ */ new Set([...authors, ...mentions])].map(async (userId) => {
		try {
			const { displayName, realName, handle } = await resolveSlackUserProfile({
				...params,
				userId
			});
			return [userId, displayName || realName || handle ? {
				display_name: displayName,
				real_name: realName,
				name: handle
			} : void 0];
		} catch (error) {
			logVerbose(`slack read: users.info failed for ${userId}: ${String(error)}`);
			return [userId, void 0];
		}
	})));
	const mentioned = {};
	for (const userId of mentions) {
		const profile = profiles.get(userId);
		if (profile) mentioned[userId] = profile;
	}
	return {
		messages: params.messages.map((message) => {
			const profile = message.user && !message.user_profile ? profiles.get(message.user) : void 0;
			return profile ? {
				...message,
				user_profile: profile
			} : message;
		}),
		mentioned
	};
}
// extensions/slack/src/actions.ts
var actions_exports = /* @__PURE__ */ __exportAll({
	applySlackMessageEdit: () => applySlackMessageEdit,
	createSlackChannel: () => createSlackChannel,
	deleteSlackMessage: () => deleteSlackMessage,
	downloadSlackFile: () => downloadSlackFile,
	editSlackMessage: () => editSlackMessage,
	editSlackRenderedMessage: () => editSlackRenderedMessage,
	getSlackMemberInfo: () => getSlackMemberInfo,
	listSlackConversations: () => listSlackConversations,
	listSlackEmojis: () => listSlackEmojis,
	listSlackPins: () => listSlackPins,
	listSlackReactions: () => listSlackReactions,
	openSlackConversation: () => openSlackConversation,
	parseSlackChannelCreateInput: () => parseSlackChannelCreateInput,
	pinSlackMessage: () => pinSlackMessage,
	reactSlackMessage: () => reactSlackMessage,
	readSlackMessages: () => readSlackMessages,
	removeOwnSlackReactions: () => removeOwnSlackReactions,
	removeSlackReaction: () => removeSlackReaction,
	resolveSlackTokenWorkspace: () => resolveSlackTokenWorkspace,
	sendSlackMessage: () => sendSlackMessage,
	unpinSlackMessage: () => unpinSlackMessage
});
function renderSlackReadMessageText(message) {
	if (!hasSlackMessageTableBlock(message)) return message;
	const text = resolveSlackMessageText(message, { preserveMessageTextWhitespace: true });
	return text && text !== message.text ? {
		...message,
		text
	} : message;
}
function resolveToken(explicit, accountId, cfg) {
	if (explicit?.trim()) {
		const token = resolveSlackBotToken(explicit);
		if (token) return token;
	}
	if (!cfg) throw new Error("Slack actions requires a resolved runtime config. Load and resolve config at the command or gateway boundary, then pass cfg through the runtime path.");
	const resolvedCfg = requireRuntimeConfig(cfg, "Slack actions");
	const account = resolveSlackAccount({
		cfg: resolvedCfg,
		accountId
	});
	const token = resolveSlackBotToken(account.botToken ?? void 0);
	if (!token) {
		logVerbose(`slack actions: missing bot token for account=${account.accountId} explicit=${Boolean(explicit)} source=${account.botTokenSource ?? "unknown"}`);
		throw new Error("SLACK_BOT_TOKEN or channels.slack.botToken is required for Slack actions");
	}
	return token;
}
const SLACK_EMOJI_SKIN_TONE_MODIFIER_RE = /[\u{1F3FB}-\u{1F3FF}]/u;
const SLACK_EMOJI_VARIATION_SELECTOR_RE = /[\uFE0E\uFE0F]/g;
const SLACK_EMOJI_SKIN_TONE_BY_MODIFIER = /* @__PURE__ */ new Map([
	["🏻", 2],
	["🏼", 3],
	["🏽", 4],
	["🏾", 5],
	["🏿", 6]
]);
const SLACK_EMOJI_SHORTNAME_BY_GLYPH = /* @__PURE__ */ new Map([
	["✅", "white_check_mark"],
	["❌", "x"],
	["👍", "thumbsup"],
	["👎", "thumbsdown"],
	["🎉", "tada"],
	["❤", "heart"],
	["😄", "smile"],
	["😂", "joy"],
	["🚀", "rocket"],
	["👀", "eyes"],
	["🙏", "pray"],
	["🔥", "fire"],
	["💯", "100"],
	["⚠", "warning"],
	["➕", "heavy_plus_sign"],
	["➖", "heavy_minus_sign"],
	["🤔", "thinking_face"],
	["👨‍💻", "male-technologist"],
	["👨💻", "male-technologist"],
	["👩‍💻", "female-technologist"],
	["⚡", "zap"],
	["🌐", "globe_with_meridians"],
	["😱", "scream"],
	["🥱", "yawning_face"],
	["😨", "fearful"],
	["⏳", "hourglass_flowing_sand"],
	["✍", "writing_hand"],
	["🗜", "compression"],
	["🧠", "brain"],
	["🛠", "hammer_and_wrench"],
	["💻", "computer"]
]);
function normalizeSlackEmojiName(raw) {
	const trimmed = raw.trim();
	if (!trimmed) throw new Error("Emoji is required for Slack reactions");
	const withoutColons = trimmed.replace(/^:+|:+$/g, "");
	const modifier = withoutColons.match(SLACK_EMOJI_SKIN_TONE_MODIFIER_RE)?.[0];
	const glyphKey = withoutColons.replace(SLACK_EMOJI_SKIN_TONE_MODIFIER_RE, "").replace(SLACK_EMOJI_VARIATION_SELECTOR_RE, "");
	const shortname = SLACK_EMOJI_SHORTNAME_BY_GLYPH.get(glyphKey);
	const skinTone = modifier ? SLACK_EMOJI_SKIN_TONE_BY_MODIFIER.get(modifier) : void 0;
	if (!shortname || !skinTone) return shortname ?? withoutColons;
	return `${shortname}::skin-tone-${skinTone}`;
}
const SLACK_TIMESTAMP_RE = /^\d+(?:\.\d+)?$/;
const ISO_8601_TIMESTAMP_SCHEMA = z.iso.datetime({ offset: true });
function formatEpochSeconds(milliseconds) {
	const seconds = milliseconds / 1e3;
	if (Number.isInteger(seconds)) return String(seconds);
	return seconds.toFixed(3).replace(/0+$/, "").replace(/\.$/, "");
}
function normalizeSlackReadTimestamp(raw, field) {
	if (!raw?.trim()) return;
	const trimmed = raw.trim().replace(/^"(.*)"$/u, "$1");
	if (SLACK_TIMESTAMP_RE.test(trimmed)) return trimmed;
	const parsed = ISO_8601_TIMESTAMP_SCHEMA.safeParse(trimmed).success ? Date.parse(trimmed) : NaN;
	if (!Number.isFinite(parsed)) throw new Error(`Invalid Slack read ${field} timestamp "${trimmed}": expected a Slack timestamp or ISO-8601 date string`);
	return formatEpochSeconds(parsed);
}
function resolveActionAccountId(opts) {
	return opts.cfg ? resolveSlackAccount({
		cfg: requireRuntimeConfig(opts.cfg, "Slack actions"),
		accountId: opts.accountId
	}).accountId : normalizeAccountId(opts.accountId);
}
async function getClient(opts = {}, mode = "read") {
	if (opts.client && !opts.assertDirectAdapterHandoff) return opts.client;
	const accountId = resolveActionAccountId(opts);
	assertSlackDetachedTargetAllowed(accountId, opts.teamId);
	const token = resolveToken(opts.token, opts.accountId, opts.cfg);
	const clientTeamId = opts.omitTeamId ? void 0 : opts.teamId;
	if (mode === "write") {
		if (opts.assertDirectAdapterHandoff) return createSlackWriteClient(token, { teamId: clientTeamId }, opts.assertDirectAdapterHandoff);
		return getSlackWriteClient(token, { teamId: clientTeamId });
	}
	return createSlackLookupClient(token, { teamId: clientTeamId }, opts.assertDirectAdapterHandoff);
}
async function resolveBotUserId(client) {
	const auth = await client.auth.test();
	if (!auth?.user_id) throw new Error("Failed to resolve Slack bot user id");
	return auth.user_id;
}
function parseSlackChannelCreateInput(name, teamId, inviteUserId) {
	return {
		name: z.string().trim().regex(/^[a-z0-9][a-z0-9_-]{0,79}$/).parse(name),
		teamId: slackTeamIdSchema.parse(teamId),
		inviteUserId: inviteUserId === void 0 ? void 0 : z.string().trim().regex(/^[UW][A-Z0-9]+$/i).parse(inviteUserId)
	};
}
async function createSlackChannel(name, opts = {}) {
	const input = parseSlackChannelCreateInput(name, opts.teamId, opts.inviteUserId);
	const result = await (await getClient(opts, "write")).conversations.create({
		name: input.name,
		team_id: input.teamId
	});
	const channelId = result.channel?.id?.trim();
	if (!channelId || !/^C[A-Z0-9]+$/i.test(channelId)) throw new Error("Slack conversations.create did not return a valid public channel ID.");
	let inviteWarning;
	if (input.inviteUserId) try {
		await (await getClient({
			...opts,
			omitTeamId: true
		}, "write")).conversations.invite({
			channel: channelId,
			users: input.inviteUserId
		});
	} catch (error) {
		inviteWarning = `${error instanceof Error && /missing_scope/i.test(error.message) ? "Slack is missing the invitation permission" : "Slack rejected the invitation"}; the requesting user can join the returned public channel, or an operator can reauthorize the Slack app and retry.`;
	}
	return {
		channelId,
		name: result.channel?.name?.trim() || input.name,
		target: formatSlackTarget({
			teamId: input.teamId,
			kind: "channel",
			id: channelId,
			explicitKind: true
		}),
		...input.inviteUserId && !inviteWarning ? { invitedUserId: input.inviteUserId } : {},
		...inviteWarning ? { inviteWarning } : {}
	};
}
function createSlackReactionUpdater(method, unchangedError) {
	return async (channelId, messageId, emoji, opts = {}) => {
		const client = await getClient(opts, "write");
		try {
			await client.reactions[method]({
				channel: channelId,
				timestamp: messageId,
				name: normalizeSlackEmojiName(emoji)
			});
		} catch (err) {
			if (asOptionalObjectRecord(asOptionalObjectRecord(err)?.data)?.error !== unchangedError) throw err;
		}
	};
}
const reactSlackMessage = createSlackReactionUpdater("add", "already_reacted");
const removeSlackReaction = createSlackReactionUpdater("remove", "no_reaction");
async function removeOwnSlackReactions(channelId, messageId, opts = {}) {
	const client = await getClient(opts, "write");
	const userId = await resolveBotUserId(client);
	const reactions = await listSlackReactions(channelId, messageId, { client });
	const toRemove = /* @__PURE__ */ new Set();
	for (const reaction of reactions ?? []) {
		const name = reaction?.name;
		if (!name) continue;
		if ((reaction?.users ?? []).includes(userId)) toRemove.add(name);
	}
	await Promise.all(Array.from(toRemove, (name) => removeSlackReaction(channelId, messageId, name, { client })));
	return Array.from(toRemove);
}
async function listSlackReactions(channelId, messageId, opts = {}) {
	return (await (await getClient(opts)).reactions.get({
		channel: channelId,
		timestamp: messageId,
		full: true
	})).message?.reactions ?? [];
}
async function sendSlackMessage(to, content, opts) {
	const onDeliveryResult = Object.getOwnPropertyDescriptor(opts, SLACK_PRIVATE_ACTION_DELIVERY_RESULT)?.value;
	return await sendMessageSlack(to, content, {
		...opts,
		uploadFileName: opts.uploadFileName || void 0,
		uploadTitle: opts.uploadTitle || void 0,
		onDeliveryResult: typeof onDeliveryResult === "function" ? onDeliveryResult : void 0
	});
}
async function editSlackMessage(channelId, messageId, content, opts = {}) {
	await applySlackMessageEdit(channelId, messageId, content, opts);
}
function slackNativeEditLimitError(options) {
	return new Error(`Slack native chart or table fallback exceeds the ${String(SLACK_EDIT_TEXT_MAX_BYTES)}-byte edit limit. Send a new message instead.`, options);
}
async function editSlackRenderedMessage(channelId, messageId, content, opts = {}) {
	await applySlackMessageEdit(channelId, messageId, content, {
		...opts,
		preparedEditText: content
	});
}
async function applySlackMessageEdit(channelId, messageId, content, opts) {
	let renderedContent = opts.preparedEditText;
	if (renderedContent === void 0) {
		const accountId = opts.accountId ?? (opts.cfg ? resolveDefaultSlackAccountId(opts.cfg) : void 0);
		const tableMode = resolveMarkdownTableMode({
			cfg: opts.cfg,
			channel: "slack",
			accountId
		});
		renderedContent = normalizeSlackOutboundText(content, { tableMode });
	}
	const client = await getClient(opts, "write");
	const blocks = opts.blocks == null ? void 0 : validateSlackBlocksArray(opts.blocks);
	const editText = buildSlackEditTextPayload(renderedContent, blocks);
	const hasNativeData = hasSlackNativeDataBlock(blocks);
	const nativeFallbackText = hasNativeData ? appendSlackNativeDataFallbackText(editText, blocks) : editText;
	if (hasNativeData && countSlackTextUtf8Bytes(nativeFallbackText) > 4e3) throw slackNativeEditLimitError();
	const text = countSlackTextUtf8Bytes(nativeFallbackText) <= 4e3 ? nativeFallbackText : truncateSlackTextByUtf8Bytes(nativeFallbackText, SLACK_EDIT_TEXT_MAX_BYTES);
	const update = {
		channel: channelId,
		ts: messageId,
		text,
		...blocks ? { blocks } : {}
	};
	try {
		const response = await client.chat.update(update);
		return blocks ? text : slackComparisonText(response.message?.text ?? response.text ?? text, renderedContent, content);
	} catch (error) {
		if (!hasNativeData || !isSlackInvalidBlocksError(error)) throw error;
		logVerbose("slack edit: native data block rejected, retrying with text fallback");
		const survivorBlocks = stripSlackNativeDataBlocks(blocks);
		const survivorText = buildSlackBlocksFallbackText(survivorBlocks);
		const authoredEditText = renderedContent.trim();
		const baseText = authoredEditText && !survivorText.includes(authoredEditText) ? authoredEditText : "";
		const fallbackPlan = buildSlackNativeDataDeliveryPlan({
			baseText,
			blocks: blocks ?? []
		});
		if (fallbackPlan.fallbackMessages.length !== 1) throw new Error("Slack native chart or table edit fallback requires multiple messages. Send a new message instead.", { cause: error });
		const fallback = fallbackPlan.fallbackMessages[0];
		if (!fallback || countSlackTextUtf8Bytes(fallback.text) > 4e3) throw slackNativeEditLimitError({ cause: error });
		const fallbackText = fallback.blocks ? escapeSlackMrkdwn(fallback.text) : truncateSlackTextByUtf8Bytes(appendSlackNativeDataFallbackText(editText, blocks), SLACK_EDIT_TEXT_MAX_BYTES);
		if (countSlackTextUtf8Bytes(fallbackText) > 4e3) throw slackNativeEditLimitError({ cause: error });
		await client.chat.update({
			channel: channelId,
			ts: messageId,
			text: fallbackText,
			...fallback.blocks ? { blocks: fallback.blocks } : {}
		});
		return fallbackText;
	}
}
async function deleteSlackMessage(channelId, messageId, opts = {}) {
	await (await getClient(opts, "write")).chat.delete({
		channel: channelId,
		ts: messageId
	});
}
async function openSlackConversation(userIds, opts = {}) {
	const input = parseSlackConversationOpenInput(userIds, opts.teamId);
	return await openSlackConversationWithClient(await getClient({
		...opts,
		teamId: input.teamId
	}, "write"), input);
}
async function readSlackMessages(channelId, opts = {}) {
	const exactMessageId = opts.messageId?.trim();
	const readLimit = exactMessageId ? 1 : opts.limit;
	const exactBounds = exactMessageId ? {
		inclusive: true,
		latest: exactMessageId,
		oldest: exactMessageId
	} : {
		latest: normalizeSlackReadTimestamp(opts.before, "before"),
		oldest: normalizeSlackReadTimestamp(opts.after, "after")
	};
	const client = await getClient(opts);
	const query = {
		channel: channelId,
		limit: readLimit,
		...exactBounds
	};
	const result = opts.threadId ? await client.conversations.replies({
		...query,
		ts: opts.threadId,
		oldest: exactMessageId ? exactMessageId : exactBounds.oldest && Number(exactBounds.oldest) > Number(opts.threadId) ? exactBounds.oldest : opts.threadId
	}) : await client.conversations.history(query);
	const messages = (result.messages ?? []).filter((message) => exactMessageId ? message.ts === exactMessageId : !opts.threadId || message.ts !== opts.threadId).map(renderSlackReadMessageText);
	const hasMore = exactMessageId ? false : Boolean(result.has_more);
	if (!opts.includeUserProfiles) return {
		messages,
		hasMore
	};
	const named = await addSlackUserProfiles({
		accountId: resolveActionAccountId(opts),
		teamId: opts.teamId,
		token: opts.client ? opts.token : resolveToken(opts.token, opts.accountId, opts.cfg),
		client,
		messages
	});
	const mentioned = Object.keys(named.mentioned).length ? { userProfiles: named.mentioned } : {};
	return {
		messages: named.messages,
		hasMore,
		...mentioned
	};
}
async function listSlackConversations(opts) {
	slackTeamIdSchema.parse(opts.teamId);
	return await listSlackConversationsWithClient(await getClient(opts), opts);
}
const resolveSlackTokenWorkspace = async (opts = {}) => await resolveSlackTokenWorkspaceWithClient(await getClient(opts));
async function getSlackMemberInfo(userId, opts = {}) {
	return await (await getClient(opts)).users.info({ user: userId });
}
async function listSlackEmojis(opts = {}) {
	return await (await getClient(opts)).emoji.list();
}
function createSlackPinUpdater(method) {
	return async (channelId, messageId, opts = {}) => {
		await (await getClient(opts, "write")).pins[method]({
			channel: channelId,
			timestamp: messageId
		});
	};
}
const pinSlackMessage = createSlackPinUpdater("add");
const unpinSlackMessage = createSlackPinUpdater("remove");
async function listSlackPins(channelId, opts = {}) {
	return (await (await getClient(opts)).pins.list({ channel: channelId })).items ?? [];
}
function hasSlackScopeProof(params) {
	const channelId = normalizeOptionalString(params.channelId);
	if (!channelId) return false;
	const threadId = normalizeOptionalString(params.threadId);
	const { file } = params;
	if (!threadId && [
		file.channels,
		file.groups,
		file.ims
	].some((group) => Array.isArray(group) && group.some((entry) => normalizeOptionalString(entry) === channelId))) return true;
	if (!isRecord(file.shares)) return false;
	return [file.shares.public, file.shares.private].some((shareMap) => isRecord(shareMap) && Object.entries(shareMap).some(([sharedChannelId, entries]) => normalizeOptionalString(sharedChannelId) === channelId && Array.isArray(entries) && entries.some((entry) => {
		if (!isRecord(entry)) return false;
		const ts = normalizeOptionalString(entry.ts);
		const threadTs = normalizeOptionalString(entry.thread_ts);
		return threadId ? ts === threadId || threadTs === threadId : Boolean(ts || threadTs);
	})));
}
async function downloadSlackFile(fileId, opts) {
	const token = resolveToken(opts.token, opts.accountId, opts.cfg);
	const client = await getClient(opts);
	const canDownloadFile = (file) => {
		if (!file.url_private_download && !file.url_private || !hasSlackScopeProof({
			file,
			channelId: opts.channelId,
			threadId: opts.threadId
		})) return false;
		const size = file.size;
		if (typeof size === "number" && Number.isSafeInteger(size) && size >= 0 && size > opts.maxBytes) {
			opts.onOverLimit?.();
			return false;
		}
		return true;
	};
	const file = (await client.files.info({ file: fileId })).file;
	if (!file || !canDownloadFile(file)) return null;
	const unavailableFiles = /* @__PURE__ */ new Map();
	const media = (await resolveSlackMedia({
		files: [{
			id: file.id,
			name: file.name,
			mimetype: file.mimetype,
			url_private: file.url_private,
			url_private_download: file.url_private_download
		}],
		client,
		isRefreshedFileAllowed: canDownloadFile,
		token,
		maxBytes: opts.maxBytes,
		overLimitReason: opts.overLimitReason,
		unavailableFiles
	}))?.[0];
	if (media) return media;
	if (opts.overLimitReason && unavailableFiles.values().next().value === opts.overLimitReason) opts.onOverLimit?.();
	return null;
}
export { resolveSlackMessageText as A, formatSlackFileReference as C, hasSlackTableBlock as D, hasSlackMessageTableBlock as E, isSlackUnfurlAttachment as O, saveRemoteMedia as S, formatSlackForwardedMessage as T, readCachedSlackUserProfile as _, editSlackRenderedMessage as a, media_exports as b, listSlackPins as c, reactSlackMessage as d, readSlackMessages as f, unpinSlackMessage as g, sendSlackMessage as h, editSlackMessage as i, buildSlackEditTextPayload as j, resolveSlackBlocksText as k, listSlackReactions as l, removeSlackReaction as m, deleteSlackMessage as n, getSlackMemberInfo as o, removeOwnSlackReactions as p, downloadSlackFile as r, listSlackEmojis as s, actions_exports as t, pinSlackMessage as u, resetSlackUserProfileCache as v, formatSlackFileReferenceList as w, isGovSlackClient as x, resolveSlackUserProfile as y };
