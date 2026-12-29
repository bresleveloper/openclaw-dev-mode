import { n as resolveDefaultLineAccountId, r as resolveLineAccount, t as listLineAccountIds } from "./accounts-Dm_NoU7R.mjs";
import { i as hasLineCredentials, o as normalizeLineAllowEntry, r as lineSetupContract, t as lineSetupWizard } from "./setup-surface-bWAW66FK.mjs";
import { t as getLineRuntime } from "./runtime-C9ldw-V4.mjs";
import { n as isHttpsUrl, r as isLocalLineMediaSource } from "./media-url-DWueM60W.mjs";
import { _ as fitsLineFlexBubble, c as cardBox, d as createCardTitle, f as messageAction, h as truncateLineActionLabel, i as createActionCard, l as cardText, m as postbackAction, n as createEventCard, t as createAgendaCard, u as createCardBubble } from "./schedule-cards-BdateBfk.mjs";
import { r as readLineAccountMessageQuota } from "./probe-BRaYuHv2.mjs";
import { buildDmGroupAccountAllowlistAdapter, createFlatAllowlistOverrideResolver } from "openclaw/plugin-sdk/allowlist-config-edit";
import { buildChannelOutboundSessionRoute, createChatChannelPlugin } from "openclaw/plugin-sdk/channel-core";
import { createPairingPrefixStripper } from "openclaw/plugin-sdk/channel-pairing";
import { buildChannelGroupsScopeTree, createRestrictSendersChannelSecurity, resolveScopeRequireMention } from "openclaw/plugin-sdk/channel-policy";
import { createChannelDirectoryAdapter, createResolvedDirectoryEntriesLister } from "openclaw/plugin-sdk/directory-runtime";
import { createLazyRuntimeModule } from "openclaw/plugin-sdk/lazy-runtime";
import { describeWebhookAccountSnapshot } from "openclaw/plugin-sdk/account-helpers";
import { DEFAULT_ACCOUNT_ID, normalizeAccountId } from "openclaw/plugin-sdk/account-id";
import { clearAccountFieldsFromConfigSection, createScopedChannelConfigAdapter } from "openclaw/plugin-sdk/channel-config-helpers";
import { isRecord, normalizeLowercaseStringOrEmpty, normalizeOptionalString, normalizeStringEntries, readStringValue } from "openclaw/plugin-sdk/string-coerce-runtime";
import { ChannelDeliveryStreamingConfigSchema, DmPolicySchema, GroupPolicySchema, buildChannelConfigSchema, buildGroupEntrySchema, buildMultiAccountChannelSchema, requireOpenAllowFrom } from "openclaw/plugin-sdk/channel-config-schema";
import { requireChannelOpenAllowFrom } from "openclaw/plugin-sdk/extension-shared";
import { z } from "zod";
import { parseAccessGroupAllowFromEntry } from "openclaw/plugin-sdk/access-groups";
import { firstDefined } from "openclaw/plugin-sdk/allow-from";
import { createAccountStatusSink, createChannelMessageAdapterFromOutbound } from "openclaw/plugin-sdk/channel-outbound";
import { buildTokenChannelStatusSummary, collectIssuesForEnabledAccounts, createComputedAccountStatusAdapter, createDefaultChannelRuntimeState, createDependentCredentialStatusIssueCollector } from "openclaw/plugin-sdk/status-helpers";
import { createAcceptedChannelDeliveryResult, createChannelPartialDeliveryError, isChannelPartialDeliveryError } from "openclaw/plugin-sdk/channel-inbound";
import { createAttachedChannelResultAdapter, createEmptyChannelResult } from "openclaw/plugin-sdk/channel-send-result";
import { PlatformMessageNotDispatchedError, collectErrorGraphCandidates, extractErrorCode } from "openclaw/plugin-sdk/error-runtime";
import { resolveOutboundMediaAccess } from "openclaw/plugin-sdk/outbound-media";
import { resolveAskUserQuestionOptionIndex, resolveAskUserQuestionOptionIndices, resolveOutboundMediaUrls } from "openclaw/plugin-sdk/reply-payload";
import { sanitizeAssistantVisibleText } from "openclaw/plugin-sdk/text-chunking";
import { resolveGatewayPublicOrigin } from "openclaw/plugin-sdk/config-contracts";
import { getFileExtension, mimeTypeFromFilePath } from "openclaw/plugin-sdk/media-mime";
import { resolvePinnedHostnameWithPolicy } from "openclaw/plugin-sdk/ssrf-runtime";
import { pruneMapToMaxSize } from "openclaw/plugin-sdk/collection-runtime";
import { logVerbose } from "openclaw/plugin-sdk/runtime-env";
import { normalizeMessagePresentation, renderMessagePresentationFallbackText, renderPresentationForDelivery, resolveMessagePresentationButtonAction, resolveMessagePresentationOptionAction } from "openclaw/plugin-sdk/interactive-runtime";
import { Type } from "typebox";
import { HTTPFetchError } from "@line/bot-sdk";
import { classifyTransientNetworkErrorCode, createChannelApiRetryRunner } from "openclaw/plugin-sdk/retry-runtime";
// extensions/line/src/config-adapter.ts
const lineConfigAdapter = createScopedChannelConfigAdapter({
	sectionKey: "line",
	listAccountIds: listLineAccountIds,
	resolveAccount: (cfg, accountId) => resolveLineAccount({
		cfg,
		accountId: accountId ?? void 0
	}),
	defaultAccountId: resolveDefaultLineAccountId,
	clearBaseFields: [
		"channelAccessToken",
		"channelSecret",
		"tokenFile",
		"secretFile",
		"name"
	],
	resolveAllowFrom: (account) => account.config.allowFrom,
	formatAllowFrom: (allowFrom) => normalizeStringEntries(allowFrom).map(normalizeLineAllowEntry)
});
// extensions/line/src/config-schema.ts
const ThreadBindingsSchema = z.object({
	enabled: z.boolean().optional(),
	idleHours: z.number().optional(),
	maxAgeHours: z.number().optional(),
	spawnSessions: z.boolean().optional(),
	defaultSpawnContext: z.enum(["isolated", "fork"]).optional()
}).strict();
const LineReplyToModeSchema = z.enum([
	"off",
	"first",
	"all"
]);
const LineCommonConfigSchemaBase = z.object({
	enabled: z.boolean().optional(),
	configWrites: z.boolean().optional(),
	joinIntro: z.boolean().optional(),
	historyLimit: z.number().int().min(0).optional(),
	channelAccessToken: z.string().optional(),
	channelSecret: z.string().optional(),
	tokenFile: z.string().optional(),
	secretFile: z.string().optional(),
	name: z.string().optional(),
	allowFrom: z.array(z.union([z.string(), z.number()])).optional(),
	groupAllowFrom: z.array(z.union([z.string(), z.number()])).optional(),
	dmPolicy: DmPolicySchema.optional().default("pairing"),
	groupPolicy: GroupPolicySchema.optional().default("allowlist"),
	responsePrefix: z.string().optional(),
	replyToMode: LineReplyToModeSchema.optional(),
	streaming: ChannelDeliveryStreamingConfigSchema.optional(),
	mediaMaxMb: z.number().optional(),
	webhookPath: z.string().optional(),
	threadBindings: ThreadBindingsSchema.optional()
});
const LineGroupConfigSchema = buildGroupEntrySchema().omit({
	tools: true,
	toolsBySender: true
});
const LineAccountConfigSchema = LineCommonConfigSchemaBase.extend({ groups: z.record(z.string(), LineGroupConfigSchema.optional()).optional() }).strict();
const LineConfigSchema = buildMultiAccountChannelSchema(LineAccountConfigSchema, {
	optionalAccount: true,
	refine: (value, ctx) => {
		requireChannelOpenAllowFrom({
			channel: "line",
			policy: value.dmPolicy,
			allowFrom: value.allowFrom,
			ctx,
			requireOpenAllowFrom
		});
	}
});
const lineChannelPluginCommon = {
	meta: {
		id: "line",
		label: "LINE",
		selectionLabel: "LINE (Messaging API)",
		detailLabel: "LINE Bot",
		docsPath: "/channels/line",
		docsLabel: "line",
		blurb: "LINE Messaging API bot for Japan/Taiwan/Thailand markets.",
		systemImage: "message.fill",
		quickstartAllowFrom: true
	},
	capabilities: {
		chatTypes: ["direct", "group"],
		reactions: false,
		threads: false,
		media: true,
		nativeCommands: false,
		blockStreaming: true
	},
	reload: { configPrefixes: ["channels.line"] },
	configSchema: buildChannelConfigSchema(LineConfigSchema, { uiHints: { joinIntro: {
		label: "LINE Group Join Introduction",
		help: "Post one brief introduction when the bot joins an allowed LINE group or multi-person room (default: true). Account settings override the channel-wide setting."
	} } }),
	config: {
		...lineConfigAdapter,
		isConfigured: (account) => hasLineCredentials(account),
		describeAccount: (account) => describeWebhookAccountSnapshot({
			account,
			configured: hasLineCredentials(account),
			extra: {
				tokenSource: account.tokenSource,
				signingSecretSource: account.signingSecretSource,
				tokenStatus: account.tokenStatus,
				signingSecretStatus: account.signingSecretStatus
			}
		})
	}
};
// extensions/line/src/group-keys.ts
function resolveLineGroupLookupIds(groupId) {
	const normalized = groupId?.trim();
	if (!normalized) return [];
	if (normalized.startsWith("group:") || normalized.startsWith("room:")) {
		const rawId = normalized.split(":").slice(1).join(":");
		return rawId ? [rawId, normalized] : [normalized];
	}
	return [
		normalized,
		`group:${normalized}`,
		`room:${normalized}`
	];
}
function resolveLineGroupConfigEntry(groups, params) {
	if (!groups) return;
	const defaults = groups["*"];
	for (const candidate of [...resolveLineGroupLookupIds(params.groupId), ...resolveLineGroupLookupIds(params.roomId)]) {
		const hit = groups[candidate];
		if (hit) return defaults && defaults !== hit ? {
			...defaults,
			...hit
		} : hit;
	}
	return defaults;
}
function resolveExactLineGroupConfigKey(params) {
	const { groups } = params;
	if (!groups) return;
	return resolveLineGroupLookupIds(params.groupId).find((candidate) => Object.hasOwn(groups, candidate));
}
// extensions/line/src/doctor.ts
const GROUP_DEFAULTS_KEY = "*";
function classifyAllowFrom(values) {
	const entries = Array.isArray(values) ? values.map(normalizeLineAllowEntry).filter(Boolean) : [];
	return {
		covered: entries.some((entry) => parseAccessGroupAllowFromEntry(entry) === null),
		referenced: entries.some((entry) => parseAccessGroupAllowFromEntry(entry) !== null)
	};
}
function readLineGroupCoverage(params) {
	const { account, parent } = params;
	const groupAllowFrom = firstDefined(account.groupAllowFrom, parent?.groupAllowFrom);
	const empty = {
		group: [],
		defaults: [],
		channel: []
	};
	const sourceGroups = isRecord(account.groups) ? account.groups : parent?.groups;
	const entries = isRecord(sourceGroups) ? Object.entries(sourceGroups).filter((entry) => isRecord(entry[1])) : [];
	const groups = Object.fromEntries(entries);
	const defaults = groups[GROUP_DEFAULTS_KEY];
	const defaultCoverage = classifyAllowFrom(firstDefined(defaults?.allowFrom, groupAllowFrom));
	let covered = defaults?.enabled !== false && defaultCoverage.covered;
	const referenceBacked = defaults?.enabled !== false && defaultCoverage.referenced ? [GROUP_DEFAULTS_KEY] : [];
	const uncovered = [];
	for (const [id, group] of entries) {
		if (id === GROUP_DEFAULTS_KEY) continue;
		const groupId = resolveLineGroupLookupIds(id)[0];
		if (resolveExactLineGroupConfigKey({
			groups,
			groupId
		}) !== id) continue;
		const effectiveGroup = resolveLineGroupConfigEntry(groups, { groupId });
		if (effectiveGroup?.enabled === false) continue;
		const allowlist = classifyAllowFrom(firstDefined(effectiveGroup?.allowFrom, groupAllowFrom));
		if (allowlist.referenced) referenceBacked.push(id);
		if (allowlist.covered) covered = true;
		else if (allowlist.referenced) continue;
		else if (group.allowFrom !== void 0) empty.group.push(id);
		else if (defaults?.allowFrom !== void 0) empty.defaults.push(id);
		else if (groupAllowFrom !== void 0) empty.channel.push(id);
		else uncovered.push(id);
	}
	return {
		covered,
		referenceBacked,
		uncovered,
		empty
	};
}
function isLineGroupAllowlistScope(params) {
	return params.channelName === "line" && (readStringValue(params.account.groupPolicy) ?? readStringValue(params.parent?.groupPolicy)) === "allowlist";
}
function formatGroupIds(ids) {
	return ids.map((id) => `"${id}"`).join(", ");
}
function collectLineEmptyAllowlistExtraWarnings(params) {
	if (!isLineGroupAllowlistScope(params)) return [];
	const { covered, referenceBacked, uncovered, empty } = readLineGroupCoverage(params);
	const warnings = [];
	if (referenceBacked.length > 0) {
		const single = referenceBacked.length === 1;
		warnings.push(`- ${params.prefix}.groups: ${single ? "group" : "groups"} ${formatGroupIds(referenceBacked)} ${single ? "uses" : "use"} access-group references. Doctor cannot verify their LINE sender membership here. Check the referenced access groups before relying on group access.`);
	}
	const dropped = (ids) => `- ${params.prefix}.groups: ${ids.length === 1 ? "group" : "groups"} ${formatGroupIds(ids)} ${ids.length === 1 ? "resolves" : "resolve"} to an empty sender allowlist — messages there are silently dropped.`;
	if (empty.group.length > 0) warnings.push(`${dropped(empty.group)} The empty list is authored on ${empty.group.length === 1 ? "that entry" : "those entries"} and overrides every wider list, so add sender IDs there, or remove the allowFrom key to inherit.`);
	if (empty.defaults.length > 0) warnings.push(`${dropped(empty.defaults)} The empty list comes from ${params.prefix}.groups."*".allowFrom, so add sender IDs to that entry, or give ${empty.defaults.length === 1 ? "the group" : "each group"} its own allowFrom.`);
	if (empty.channel.length > 0) warnings.push(`${dropped(empty.channel)} The empty list comes from ${params.prefix}.groupAllowFrom, so add sender IDs there, or give ${empty.channel.length === 1 ? "the group" : "each group"} its own allowFrom.`);
	if ((covered || referenceBacked.length > 0) && uncovered.length > 0) {
		const single = uncovered.length === 1;
		const otherGroups = referenceBacked.length > 0 ? "" : " while your other groups keep working";
		warnings.push(`- ${params.prefix}.groups: ${single ? "group" : "groups"} ${formatGroupIds(uncovered)} ${single ? "has" : "have"} no sender allowlist — messages there are silently dropped${otherGroups}. Add sender IDs under ${params.prefix}.groups.<id>.allowFrom, or under ${params.prefix}.groups."*".allowFrom to cover every group, or to ${params.prefix}.groupAllowFrom.`);
	}
	return warnings;
}
const lineDoctor = {
	collectEmptyAllowlistExtraWarnings: collectLineEmptyAllowlistExtraWarnings,
	shouldSkipDefaultEmptyGroupAllowlistWarning: (params) => {
		if (!isLineGroupAllowlistScope(params)) return false;
		const { covered, referenceBacked } = readLineGroupCoverage(params);
		return covered || referenceBacked.length > 0;
	}
};
// extensions/line/src/status.ts
const collectLineCredentialIssues = createDependentCredentialStatusIssueCollector({
	channel: "line",
	dependencySourceKey: "tokenSource",
	missingPrimaryMessage: "LINE channel access token not configured",
	missingDependentMessage: "LINE channel secret not configured"
});
function readProbeWebhookState(probe) {
	if (!isRecord(probe) || !isRecord(probe.webhook)) return;
	const { status } = probe.webhook;
	return status === "active" || status === "disabled" || status === "unset" ? { status } : void 0;
}
function describeLineWebhookDelivery(params) {
	const { webhook } = params;
	if (!webhook || webhook.status === "active") return;
	const consoleTab = "the channel's Messaging API tab in the LINE Developers Console";
	return webhook.status === "disabled" ? {
		message: "LINE is not delivering webhook events: this channel's webhook URL is registered but switched off.",
		fix: `turn Use webhook on in ${consoleTab}`
	} : {
		message: "LINE is not delivering webhook events: this channel has no webhook URL registered.",
		fix: `register your gateway's public HTTPS URL for the route in channels.line.webhookPath (default /line/webhook) in ${consoleTab}, then turn Use webhook on`
	};
}
const lineStatusAdapter = createComputedAccountStatusAdapter({
	defaultRuntime: createDefaultChannelRuntimeState(DEFAULT_ACCOUNT_ID),
	collectStatusIssues: (accounts) => [...collectLineCredentialIssues(accounts), ...collectIssuesForEnabledAccounts({
		accounts,
		readAccount: (account) => account.configured === false ? null : account,
		collectIssues: ({ account, accountId, issues }) => {
			const delivery = describeLineWebhookDelivery({ webhook: readProbeWebhookState(account.probe) });
			if (delivery) issues.push({
				channel: "line",
				accountId,
				kind: "config",
				...delivery
			});
		}
	})],
	buildChannelSummary: ({ snapshot }) => buildTokenChannelStatusSummary(snapshot),
	probeAccount: async ({ account, timeoutMs }) => await (await import("./probe-BRaYuHv2.mjs").then((n) => n.n)).probeLineBot(account.channelAccessToken, timeoutMs),
	resolveAccountSnapshot: ({ account, probe }) => ({
		accountId: account.accountId,
		name: account.name,
		enabled: account.enabled,
		configured: hasLineCredentials(account),
		extra: {
			tokenSource: account.tokenSource,
			signingSecretSource: account.signingSecretSource,
			tokenStatus: account.tokenStatus,
			signingSecretStatus: account.signingSecretStatus,
			mode: "webhook",
			...probe?.quota ? { quota: probe.quota } : {}
		}
	})
});
// extensions/line/src/gateway.ts
const lineGatewayAdapter = {
	startAccount: async (ctx) => {
		const account = ctx.account;
		const statusSink = createAccountStatusSink({
			accountId: account.accountId,
			setStatus: ctx.setStatus
		});
		const token = account.channelAccessToken.trim();
		const secret = account.channelSecret.trim();
		if (!token) throw new Error(`LINE webhook mode requires a non-empty channel access token for account "${account.accountId}".`);
		if (!secret) throw new Error(`LINE webhook mode requires a non-empty channel secret for account "${account.accountId}".`);
		statusSink({ lifecycle: "starting" });
		let lineBotLabel = "";
		try {
			const probe = await (await import("./probe-BRaYuHv2.mjs").then((n) => n.n)).probeLineBot(token, 2500);
			const displayName = probe.ok ? probe.bot?.displayName?.trim() : null;
			if (displayName) lineBotLabel = ` (${displayName})`;
			const delivery = describeLineWebhookDelivery({ webhook: probe.ok ? probe.webhook : void 0 });
			if (delivery) ctx.log?.warn(`[${account.accountId}] ${delivery.message} Fix: ${delivery.fix}.`);
		} catch (err) {
			if (getLineRuntime().logging.shouldLogVerbose()) ctx.log?.debug?.(`[${account.accountId}] bot check failed: ${String(err)}`);
		}
		ctx.log?.info(`[${account.accountId}] starting LINE provider${lineBotLabel}`);
		const { monitorLineProvider } = await import("./monitor-DNYksSiA.mjs");
		return await monitorLineProvider({
			channelAccessToken: token,
			channelSecret: secret,
			accountId: account.accountId,
			config: ctx.cfg,
			runtime: ctx.runtime,
			abortSignal: ctx.abortSignal,
			webhookPath: account.config.webhookPath,
			statusSink
		});
	},
	logoutAccount: async ({ accountId, cfg }) => {
		const envToken = process.env.LINE_CHANNEL_ACCESS_TOKEN?.trim() ?? "";
		const { nextConfig, changed, cleared } = clearAccountFieldsFromConfigSection({
			cfg,
			sectionKey: "line",
			accountId,
			fields: [
				"channelAccessToken",
				"channelSecret",
				"tokenFile",
				"secretFile"
			],
			markClearedOnFieldPresence: true
		});
		if (changed) await getLineRuntime().config.replaceConfigFile({
			nextConfig,
			afterWrite: { mode: "auto" }
		});
		const loggedOut = resolveLineAccount({
			cfg: nextConfig,
			accountId
		}).tokenSource === "none";
		return {
			cleared,
			envToken: Boolean(envToken),
			loggedOut
		};
	}
};
// extensions/line/src/messaging-target.ts
function normalizeLineMessagingTarget(target) {
	const trimmed = target.trim();
	if (!trimmed) return;
	return trimmed.replace(/^line:(group|room|user):/i, "").replace(/^line:/i, "");
}
function inferLineTargetChatType(target) {
	const normalized = normalizeLineMessagingTarget(target);
	if (!normalized) return;
	if (/^U[a-f0-9]{32}$/i.test(normalized)) return "direct";
	return /^[CR][a-f0-9]{32}$/i.test(normalized) ? "group" : void 0;
}
// extensions/line/src/outbound-media.ts
const LINE_PREVIEW_MAX_BYTES = 1e6;
const LINE_OUTBOUND_MEDIA_SSRF_POLICY = { allowPrivateNetwork: false };
async function validateLineMediaUrl(url) {
	const parsed = URL.parse(url);
	if (!parsed) throw new Error("LINE outbound media URL must be a valid URL");
	if (parsed.protocol !== "https:") throw new Error("LINE outbound media URL must use HTTPS");
	if (url.length > 2e3) throw new Error(`LINE outbound media URL must be 2000 chars or less (got ${url.length})`);
	await resolvePinnedHostnameWithPolicy(parsed.hostname, { policy: LINE_OUTBOUND_MEDIA_SSRF_POLICY });
}
const LINE_MEDIA_KIND_BY_MIME = {
	"image/jpeg": "image",
	"image/png": "image",
	"video/mp4": "video",
	"audio/mpeg": "audio",
	"audio/x-m4a": "audio"
};
function detectLineMediaKindFromUrl(url) {
	const mimeType = mimeTypeFromFilePath(url);
	if (mimeType === void 0) return getFileExtension(url) === void 0 ? void 0 : "unsupported";
	return LINE_MEDIA_KIND_BY_MIME[mimeType] ?? "unsupported";
}
function resolveLineMediaKind(url, opts, loadedKind) {
	if (opts.mediaKind !== void 0) return {
		mediaKind: opts.mediaKind,
		kindSource: "declared"
	};
	if (opts.durationMs !== void 0) return {
		mediaKind: "audio",
		kindSource: "metadata"
	};
	if (opts.trackingId?.trim()) return {
		mediaKind: "video",
		kindSource: "metadata"
	};
	const detected = loadedKind ?? detectLineMediaKindFromUrl(url);
	return detected === void 0 ? {
		mediaKind: "image",
		kindSource: "fallback"
	} : {
		mediaKind: detected,
		kindSource: "url"
	};
}
function isLineUserTarget(target) {
	const normalized = target.trim().replace(/^line:(group|room|user):/i, "").replace(/^line:/i, "");
	return /^U/i.test(normalized);
}
async function buildLineMediaMessage(mediaUrl, opts, target) {
	let loadedKind;
	let needsImagePreview = false;
	const prepareUrl = async (source, preview = false) => {
		if (isHttpsUrl(source)) {
			await validateLineMediaUrl(source);
			return source;
		}
		if (!isLocalLineMediaSource(source)) throw new Error("LINE outbound media URL must use HTTPS");
		const cfg = opts.cfg;
		const publicBaseUrl = resolveGatewayPublicOrigin(cfg);
		if (!cfg || !publicBaseUrl || !isHttpsUrl(publicBaseUrl)) throw new Error("LINE local media requires gateway.publicOrigin to be a public HTTPS origin");
		await validateLineMediaUrl(publicBaseUrl);
		const { prepareHostedLineMedia } = await import("./hosted-media-BpxftPvQ.mjs");
		const maxBytes = (resolveLineAccount({
			cfg,
			accountId: opts.accountId
		}).config.mediaMaxMb ?? 10) * 1024 * 1024;
		return await prepareHostedLineMedia({
			mediaUrl: source,
			publicBaseUrl,
			maxBytes: preview ? Math.min(maxBytes, LINE_PREVIEW_MAX_BYTES) : maxBytes,
			mediaAccess: opts.mediaAccess,
			validateBeforePersist: ({ contentType, buffer }) => {
				const kind = contentType ? LINE_MEDIA_KIND_BY_MIME[contentType] : void 0;
				if (!kind || preview && kind !== "image") throw new Error(preview ? "LINE video previews require a JPEG or PNG image" : "LINE local media must be JPEG, PNG, MP4, MP3, or M4A");
				if (!preview) {
					loadedKind = kind;
					needsImagePreview = kind === "image" && buffer.length > LINE_PREVIEW_MAX_BYTES;
				}
			}
		});
	};
	const trimmedUrl = await prepareUrl(mediaUrl.trim());
	const preview = opts.previewImageUrl?.trim();
	const previewImageUrl = preview ? await prepareUrl(preview, true) : void 0;
	const { mediaKind, kindSource } = resolveLineMediaKind(trimmedUrl, opts, loadedKind);
	switch (mediaKind) {
		case "unsupported": return {
			type: "text",
			text: trimmedUrl
		};
		case "video":
			if (previewImageUrl) return {
				type: "video",
				originalContentUrl: trimmedUrl,
				previewImageUrl,
				...isLineUserTarget(target) && opts.trackingId ? { trackingId: opts.trackingId } : {}
			};
			if (kindSource !== "url") throw new Error("LINE video messages require previewImageUrl to reference an image URL");
			return {
				type: "text",
				text: trimmedUrl
			};
		case "audio": return {
			type: "audio",
			originalContentUrl: trimmedUrl,
			duration: opts.durationMs ?? 6e4
		};
		default: return {
			type: "image",
			originalContentUrl: trimmedUrl,
			previewImageUrl: previewImageUrl || (needsImagePreview ? await prepareUrl(mediaUrl.trim(), true) : trimmedUrl)
		};
	}
}
// extensions/line/src/quick-reply-fallback.ts
function buildLineQuickReplyFallbackText(labels) {
	const normalized = normalizeStringEntries(labels).slice(0, 13);
	if (normalized.length === 0) return "Choose an option.";
	return `Options:\n${normalized.map((label) => `- ${label}`).join("\n")}`;
}
// extensions/line/src/quote-tokens.ts
const QUOTE_TOKEN_LIMIT = 500;
const quoteTokensByAccount = /* @__PURE__ */ new Map();
function quoteTokenKey(chatId, messageId) {
	const chat = normalizeLineMessagingTarget(chatId);
	const message = messageId.trim();
	return chat && message ? `${chat}|${message}` : void 0;
}
function readLineQuoteToken(message) {
	return message.type === "text" || message.type === "image" || message.type === "video" || message.type === "sticker" ? message.quoteToken : void 0;
}
function recordLineQuoteToken(params) {
	const quoteToken = params.quoteToken;
	if (!quoteToken) return;
	const key = quoteTokenKey(params.chatId, params.messageId);
	if (!key) return;
	const tokens = quoteTokensByAccount.get(params.accountId) ?? /* @__PURE__ */ new Map();
	quoteTokensByAccount.set(params.accountId, tokens);
	tokens.delete(key);
	tokens.set(key, quoteToken);
	pruneMapToMaxSize(tokens, QUOTE_TOKEN_LIMIT);
}
function resolveLineQuoteToken(params) {
	const key = params.messageId ? quoteTokenKey(params.chatId, params.messageId) : void 0;
	if (!key) return;
	const accountId = normalizeAccountId(params.accountId ?? resolveDefaultLineAccountId(params.cfg));
	const quoteToken = quoteTokensByAccount.get(accountId)?.get(key);
	if (!quoteToken) logVerbose(`line: account ${accountId} remembers no quote token for ${key}; sending the reply unquoted`);
	return quoteToken;
}
const QUOTABLE_OUTBOUND_TYPES = /* @__PURE__ */ new Set([
	"text",
	"textV2",
	"sticker"
]);
function canCarryLineQuoteToken(message) {
	return QUOTABLE_OUTBOUND_TYPES.has(message.type);
}
function reportLineQuoteCarrierMissing(chatId) {
	logVerbose(`line: nothing in this reply to ${chatId} can carry a quote; sending it unquoted`);
}
function applyLineQuoteToken(messages, quoteToken) {
	const target = quoteToken ? messages.findIndex(canCarryLineQuoteToken) : -1;
	return target < 0 ? messages : messages.map((message, index) => index === target ? {
		...message,
		quoteToken
	} : message);
}
function withoutLineQuoteTokens(messages) {
	if (!messages.some((message) => "quoteToken" in message)) return;
	return messages.map((message) => "quoteToken" in message ? {
		...message,
		quoteToken: void 0
	} : message);
}
// extensions/line/src/question-postback.ts
const QUESTION_ID_PARAM = "line.question";
const OPTION_INDEX_PARAM = "line.option";
const POSTBACK_DATA_MAX_BYTES = 300;
function buildLineQuestionPostbackData(callback) {
	const questionId = normalizeOptionalString(callback.questionId);
	if (!questionId) return;
	const params = new URLSearchParams({ [QUESTION_ID_PARAM]: questionId });
	if (!Number.isInteger(callback.optionIndex) || callback.optionIndex < 0) return;
	params.set(OPTION_INDEX_PARAM, String(callback.optionIndex));
	const data = params.toString();
	return Buffer.byteLength(data, "utf8") <= POSTBACK_DATA_MAX_BYTES ? data : void 0;
}
function parseLineQuestionPostbackData(data) {
	if (!data.includes(QUESTION_ID_PARAM)) return;
	const params = new URLSearchParams(data);
	const questionId = normalizeOptionalString(params.get(QUESTION_ID_PARAM));
	if (!questionId) return;
	const rawIndex = normalizeOptionalString(params.get(OPTION_INDEX_PARAM));
	if (!rawIndex || !/^\d+$/.test(rawIndex)) return;
	const optionIndex = Number(rawIndex);
	if (!Number.isSafeInteger(optionIndex)) return;
	return {
		questionId,
		optionIndex
	};
}
function isLineQuestionPostbackData(data) {
	return new URLSearchParams(data).has(QUESTION_ID_PARAM);
}
async function resolveLineQuestionPostback(params) {
	try {
		const { questionGatewayRuntime } = await import("openclaw/plugin-sdk/question-gateway-runtime");
		const result = await questionGatewayRuntime.resolveOption({
			cfg: params.cfg,
			questionId: params.callback.questionId,
			version: 2,
			caller: {
				channelId: "line",
				accountId: params.accountId,
				senderId: params.senderId ?? null
			},
			clientDisplayName: `LINE question (${params.accountId})`,
			optionIndex: params.callback.optionIndex,
			authorize: params.authorize
		});
		if (result.status === "answered" || result.status === "already-terminal" || result.status === "denied") return { status: result.status };
		return { status: "failed" };
	} catch {
		return { status: "failed" };
	}
}
// extensions/line/src/rich-message-schema.ts
const nonempty = () => Type.String({ minLength: 1 });
const closed = (properties) => Type.Object(properties, { additionalProperties: false });
const lineCardSchema = Type.Union([
	closed({
		type: Type.Literal("media_player"),
		title: nonempty(),
		artist: Type.Optional(nonempty()),
		source: Type.Optional(nonempty()),
		imageUrl: Type.Optional(Type.String({ pattern: "^https://" })),
		status: Type.Optional(Type.Union([Type.Literal("playing"), Type.Literal("paused")]))
	}),
	closed({
		type: Type.Literal("event"),
		title: nonempty(),
		date: nonempty(),
		time: Type.Optional(nonempty()),
		location: Type.Optional(nonempty()),
		description: Type.Optional(nonempty())
	}),
	closed({
		type: Type.Literal("agenda"),
		title: nonempty(),
		events: Type.Array(closed({
			title: nonempty(),
			time: Type.Optional(nonempty()),
			location: Type.Optional(nonempty())
		}), {
			minItems: 1,
			maxItems: 6
		})
	}),
	closed({
		type: Type.Literal("device"),
		name: nonempty(),
		deviceType: Type.Optional(nonempty()),
		status: Type.Optional(nonempty()),
		controls: Type.Optional(Type.Array(closed({
			label: nonempty(),
			action: nonempty()
		}), { maxItems: 6 }))
	}),
	closed({
		type: Type.Literal("appletv_remote"),
		name: Type.Optional(nonempty()),
		status: Type.Optional(nonempty())
	})
]);
const lineChannelDataSchema = Type.Optional(closed({ line: closed({
	location: Type.Optional(closed({
		title: nonempty(),
		address: nonempty(),
		latitude: Type.Number({
			minimum: -90,
			maximum: 90
		}),
		longitude: Type.Number({
			minimum: -180,
			maximum: 180
		})
	})),
	card: Type.Optional(lineCardSchema),
	mediaKind: Type.Optional(Type.Union([
		Type.Literal("image"),
		Type.Literal("video"),
		Type.Literal("audio")
	])),
	previewImageUrl: Type.Optional(nonempty()),
	durationMs: Type.Optional(Type.Integer({ minimum: 1 })),
	trackingId: Type.Optional(nonempty())
}) }));
// extensions/line/src/rich-messages.ts
const lineMessageActions = {
	resolveExecutionMode: ({ action, args }) => {
		if (action !== "send") return "local";
		const channelData = args?.channelData;
		const lineData = isRecord(channelData) && isRecord(channelData.line) ? channelData.line : void 0;
		return [
			args?.media,
			args?.mediaUrl,
			...Array.isArray(args?.mediaUrls) ? args.mediaUrls : [],
			lineData?.previewImageUrl
		].filter((source) => typeof source === "string" && source.trim().length > 0).some((source) => isLocalLineMediaSource(source.trim())) || typeof args?.buffer === "string" && args.buffer.trim() ? "gateway" : "local";
	},
	describeMessageTool: ({ cfg, accountId }) => {
		const account = resolveLineAccount({
			cfg,
			accountId: accountId ?? void 0
		});
		return account.enabled && hasLineCredentials(account) ? {
			actions: ["send"],
			capabilities: ["presentation"],
			mediaSourceParams: { send: ["channelData.line.previewImageUrl"] },
			schema: {
				actions: ["send"],
				properties: { channelData: lineChannelDataSchema }
			}
		} : {
			actions: [],
			capabilities: [],
			schema: null
		};
	},
	prepareSendPayload: ({ payload }) => payload
};
const LINE_QUICK_REPLY_LIMIT = 13;
const LINE_PRESENTATION_CAPABILITIES = {
	supported: true,
	buttons: true,
	selects: true,
	context: true,
	limits: {
		actions: {
			maxActions: 4,
			maxActionsPerRow: 1,
			maxRows: 4,
			maxLabelLength: 40
		},
		selects: {
			maxOptions: LINE_QUICK_REPLY_LIMIT,
			maxValueBytes: 300
		},
		text: { markdownDialect: "plain" }
	}
};
function toLineAction(label, normalized, questionOptionIndices) {
	if (normalized?.type === "question") {
		if ("intent" in normalized) return;
		const optionIndex = resolveAskUserQuestionOptionIndex({
			questionOptionIndices,
			questionId: normalized.questionId,
			optionValue: normalized.optionValue
		});
		const data = optionIndex === void 0 ? void 0 : buildLineQuestionPostbackData({
			questionId: normalized.questionId,
			optionIndex
		});
		if (!data) return;
		return {
			type: "postback",
			label,
			data,
			displayText: label
		};
	}
	if (normalized?.type === "command") return {
		type: "message",
		label,
		text: normalized.command
	};
	if (normalized?.type === "callback") return {
		type: "postback",
		label,
		data: normalized.value,
		displayText: label
	};
	if (normalized?.type === "url") return {
		type: "uri",
		label,
		uri: normalized.url
	};
	if (normalized?.type === "web-app" && normalized.url) return {
		type: "uri",
		label,
		uri: normalized.url
	};
}
function renderLinePresentation(payload, presentation, to, sourcePresentation = presentation) {
	const hasQuestion = sourcePresentation.blocks.some((block) => block.type === "buttons" && block.buttons.some((button) => resolveMessagePresentationButtonAction(button)?.type === "question"));
	const hasAuthoredPrompt = Boolean(sourcePresentation.title?.trim()) || sourcePresentation.blocks.some((block) => (block.type === "text" || block.type === "context") && block.text.trim());
	if (hasQuestion && !hasAuthoredPrompt) return null;
	if (inferLineTargetChatType(to ?? "") !== "direct" && hasQuestion) return null;
	const hasCard = presentation.blocks.some((block) => block.type === "buttons" && block.buttons.length > 0);
	const buttons = [];
	const quickReplyItems = [];
	const carriedBlocks = [];
	const cardBody = [];
	const omittedControlLabels = [];
	const questionLabels = /* @__PURE__ */ new Set();
	const questionOptionIndices = resolveAskUserQuestionOptionIndices(payload);
	for (const block of presentation.blocks) if (block.type === "buttons") for (const button of block.buttons) {
		const normalized = resolveMessagePresentationButtonAction(button);
		if (normalized?.type === "question" && "intent" in normalized && normalized.intent === "custom-input") {
			omittedControlLabels.push(button.label);
			continue;
		}
		const action = toLineAction(button.label, normalized, questionOptionIndices);
		if (!action) return null;
		if (normalized?.type === "question") {
			if (questionLabels.has(button.label)) return null;
			questionLabels.add(button.label);
		}
		buttons.push(action);
	}
	else if (block.type === "select") {
		const overflow = [];
		for (const option of block.options) {
			const action = resolveMessagePresentationOptionAction(option);
			if (!action) return null;
			if (quickReplyItems.length < LINE_QUICK_REPLY_LIMIT) quickReplyItems.push({
				label: option.label,
				action
			});
			else overflow.push(option);
		}
		if (overflow.length > 0) carriedBlocks.push({
			...block,
			options: overflow
		});
		else if (block.placeholder) carriedBlocks.push({
			type: "context",
			text: block.placeholder
		});
	} else if (!hasCard) carriedBlocks.push(block);
	else if (block.type === "text" || block.type === "context") cardBody.push(block.text);
	if (buttons.length === 0 && quickReplyItems.length === 0) return null;
	if (hasCard && omittedControlLabels.length > 0) cardBody.push(`Actions:\n${omittedControlLabels.map((label) => `- ${label}`).join("\n")}`);
	const lineData = isRecord(payload.channelData?.line) ? payload.channelData.line : {};
	const title = presentation.title || "Choose an option";
	const altText = presentation.title || cardBody[0] || title;
	const flexMessage = hasCard ? {
		altText,
		contents: createActionCard(title, cardBody.join("\n") || "Choose an option.", buttons)
	} : void 0;
	if (flexMessage && !fitsLineFlexBubble(flexMessage.contents)) return null;
	const text = renderMessagePresentationFallbackText({
		text: payload.text,
		presentation: {
			title: hasCard ? void 0 : presentation.title,
			blocks: carriedBlocks
		}
	});
	return {
		...payload,
		...text ? { text } : {},
		channelData: {
			...payload.channelData,
			line: {
				...lineData,
				...flexMessage ? { flexMessage } : {},
				quickReplyItems
			}
		}
	};
}
async function prepareLineReplyPayload(payload, to) {
	if (!normalizeMessagePresentation(payload.presentation)) return payload;
	const usesFallbackText = payload.presentationTextMode === "fallback" && Boolean(payload.text?.trim());
	return renderPresentationForDelivery({
		presentationCapabilities: LINE_PRESENTATION_CAPABILITIES,
		renderPresentation: (adapted, sourcePresentation) => {
			const rendered = renderLinePresentation(adapted, adapted.presentation, to, sourcePresentation);
			return rendered && usesFallbackText && rendered.channelData.line.flexMessage === void 0 ? {
				...rendered,
				text: payload.text
			} : rendered;
		}
	}, {
		...payload,
		presentationTextMode: usesFallbackText ? "fallback" : void 0
	});
}
const toSlug = (value) => normalizeLowercaseStringOrEmpty(value).replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "device";
const lineActionData = (action, device) => `line.action=${encodeURIComponent(action)}&line.device=${encodeURIComponent(device)}`;
function createControlButton(label, data, style = "secondary") {
	return {
		type: "button",
		action: postbackAction(label, data),
		style,
		height: "sm",
		flex: 1
	};
}
function renderLineCard(card) {
	if (card.type === "media_player") {
		const device = toSlug(card.source || card.title);
		const isPlaying = card.status ? card.status === "playing" : void 0;
		const trackInfo = [createCardTitle(card.title)];
		if (card.artist) trackInfo.push(cardText(card.artist, {
			size: "md",
			color: "#666666",
			wrap: true,
			margin: "sm"
		}));
		const statusItems = [];
		if (isPlaying !== void 0) statusItems.push(cardBox("horizontal", [cardBox("vertical", [], {
			width: "8px",
			height: "8px",
			backgroundColor: isPlaying ? "#06C755" : "#CCCCCC",
			cornerRadius: "4px"
		}), cardText(isPlaying ? "Now Playing" : "Paused", {
			size: "xs",
			color: isPlaying ? "#06C755" : "#888888",
			weight: "bold",
			margin: "sm"
		})], { alignItems: "center" }));
		if (card.source) statusItems.push(cardText(card.source, {
			size: "xs",
			color: "#AAAAAA",
			margin: statusItems.length > 0 ? "lg" : void 0
		}));
		const bodyContents = [cardBox("vertical", trackInfo)];
		if (statusItems.length > 0) bodyContents.push(cardBox("horizontal", statusItems, {
			margin: "lg",
			alignItems: "center"
		}));
		const bubble = createCardBubble(bodyContents);
		if (card.imageUrl) bubble.hero = {
			type: "image",
			url: card.imageUrl,
			size: "full",
			aspectRatio: "1:1",
			aspectMode: "cover"
		};
		const controlButtons = [];
		for (const [key, label, style] of [
			[
				"previous",
				"⏮",
				"secondary"
			],
			[
				"play",
				"▶",
				isPlaying ? "secondary" : "primary"
			],
			[
				"pause",
				"⏸",
				isPlaying ? "primary" : "secondary"
			],
			[
				"next",
				"⏭",
				"secondary"
			]
		]) {
			const button = createControlButton(label, lineActionData(key, device), style);
			if (key !== "previous") button.margin = "md";
			controlButtons.push(button);
		}
		bubble.footer = cardBox("vertical", [cardBox("horizontal", controlButtons)], {
			paddingAll: "lg",
			backgroundColor: "#FAFAFA"
		});
		return {
			altText: `🎵 ${card.title}${card.artist ? ` - ${card.artist}` : ""}`,
			contents: bubble
		};
	}
	if (card.type === "event") return {
		altText: `📅 ${card.title} - ${card.date}${card.time ? ` ${card.time}` : ""}`,
		contents: createEventCard(card)
	};
	if (card.type === "agenda") return {
		altText: `📋 ${card.title} (${card.events.length} events)`,
		contents: createAgendaCard(card)
	};
	const device = toSlug(card.type === "device" ? card.name : card.name || "apple_tv");
	if (card.type === "device") {
		const headerContents = [cardBox("horizontal", [cardBox("vertical", [], {
			width: "10px",
			height: "10px",
			backgroundColor: "#06C755",
			cornerRadius: "5px"
		}), {
			...createCardTitle(card.name),
			flex: 1,
			margin: "md"
		}], { alignItems: "center" })];
		if (card.deviceType) headerContents.push(cardText(card.deviceType, {
			size: "sm",
			color: "#888888",
			margin: "sm"
		}));
		if (card.status) headerContents.push(cardBox("vertical", [cardText(card.status, {
			size: "sm",
			color: "#444444",
			wrap: true
		})], {
			margin: "lg",
			paddingAll: "md",
			backgroundColor: "#F8F9FA",
			cornerRadius: "md"
		}));
		const bubble = createCardBubble(headerContents);
		const controls = card.controls ?? [];
		if (controls.length > 0) {
			const rows = [];
			const limitedControls = controls.slice(0, 6);
			for (let i = 0; i < limitedControls.length; i += 2) {
				const rowButtons = [];
				for (const [offset, ctrl] of limitedControls.slice(i, i + 2).entries()) rowButtons.push({
					...createControlButton(truncateLineActionLabel(ctrl.label, 18), lineActionData(ctrl.action, device)),
					margin: offset > 0 ? "md" : void 0
				});
				if (rowButtons.length === 1) rowButtons.push({ type: "filler" });
				rows.push(cardBox("horizontal", rowButtons, { margin: i > 0 ? "md" : void 0 }));
			}
			bubble.footer = cardBox("vertical", rows, {
				paddingAll: "lg",
				backgroundColor: "#FAFAFA"
			});
		}
		return {
			altText: `📱 ${card.name}${card.status ? `: ${card.status}` : ""}`,
			contents: bubble
		};
	}
	const headerContents = [createCardTitle(card.name || "Apple TV")];
	if (card.status) headerContents.push(cardText(card.status, {
		size: "sm",
		color: "#666666",
		wrap: true,
		margin: "sm"
	}));
	const controlRows = [
		[void 0, [
			null,
			["↑", "up"],
			null
		]],
		["md", [
			["←", "left"],
			["OK", "select"],
			["→", "right"]
		]],
		["md", [
			null,
			["↓", "down"],
			null
		]],
		["lg", [["Menu", "menu"], ["Home", "home"]]],
		["md", [["Play", "play"], ["Pause", "pause"]]],
		["md", [
			["Vol +", "volume_up"],
			["Mute", "mute"],
			["Vol -", "volume_down"]
		]]
	].map(([margin, buttons]) => cardBox("horizontal", buttons.map((button) => button ? createControlButton(button[0], lineActionData(button[1], device), button[1] === "select" ? "primary" : "secondary") : { type: "filler" }), margin ? { margin } : {}));
	return {
		altText: `📺 ${card.name || "Apple TV"} Remote`,
		contents: createCardBubble([
			cardBox("vertical", headerContents),
			{
				type: "separator",
				margin: "lg",
				color: "#EEEEEE"
			},
			...controlRows
		])
	};
}
function createLineQuickReply(items) {
	return { items: items.slice(0, LINE_QUICK_REPLY_LIMIT).map((item) => ({
		type: "action",
		action: item.action.type === "command" ? messageAction(item.label, item.action.command) : postbackAction(item.label, item.action.value, item.label)
	})) };
}
// extensions/line/src/send-retry.ts
function findLineHttpError(error) {
	return collectErrorGraphCandidates(error, (candidate) => [candidate.cause, candidate.error]).find((candidate) => candidate instanceof HTTPFetchError);
}
function resolveAttemptNonDispatchRetryable(error) {
	const status = findLineHttpError(error)?.status;
	if (status === 429) return true;
	if (status === 409) return;
	return status !== void 0 && status >= 400 && status < 500 && status !== 408 ? false : void 0;
}
const pushErrorsWithAmbiguousAttempt = /* @__PURE__ */ new WeakSet();
function resolveLineNonDispatchRetryable(error) {
	if (collectErrorGraphCandidates(error, (candidate) => [candidate.cause, candidate.error]).some((candidate) => typeof candidate === "object" && candidate !== null && pushErrorsWithAmbiguousAttempt.has(candidate))) return;
	return resolveAttemptNonDispatchRetryable(error);
}
function isRetryableLinePushError(error) {
	const httpError = findLineHttpError(error);
	if (httpError) return httpError.status >= 500;
	return collectErrorGraphCandidates(error, (candidate) => [candidate.cause, candidate.error]).some((candidate) => classifyTransientNetworkErrorCode(extractErrorCode(candidate)) !== void 0);
}
const runLinePushAttempts = createChannelApiRetryRunner({
	shouldRetry: isRetryableLinePushError,
	strictShouldRetry: true,
	verbose: true
});
const runLinePushWithRetries = (fn, label) => {
	let sawAmbiguousAttempt = false;
	return runLinePushAttempts(async () => {
		try {
			return await fn();
		} catch (error) {
			sawAmbiguousAttempt ||= resolveAttemptNonDispatchRetryable(error) === void 0;
			throw error;
		}
	}, label).catch((error) => {
		if (sawAmbiguousAttempt && typeof error === "object" && error !== null) pushErrorsWithAmbiguousAttempt.add(error);
		throw error;
	});
};
async function explainLineRefusal(params) {
	const retryable = resolveLineNonDispatchRetryable(params.error);
	const quota = retryable === true && findLineHttpError(params.error)?.status === 429 ? await readLineAccountMessageQuota(params) : void 0;
	const exhausted = quota?.kind === "limited" && quota.used >= quota.limit;
	return {
		retryable: exhausted ? false : retryable,
		reason: exhausted ? `LINE refused the push: ${quota.used}/${quota.limit} monthly messages used. Check the account allowance or plan before retrying.` : params.error instanceof Error ? params.error.message : "LINE rejected the message"
	};
}
// extensions/line/src/outbound.ts
const loadLineOutboundRuntime = createLazyRuntimeModule(() => import("./outbound.runtime-CmlNB5Fb.mjs"));
function quotedOption(quoteToken) {
	return quoteToken ? { quoteToken } : {};
}
const lineOutboundAdapter = {
	deliveryMode: "direct",
	chunker: (text, limit) => getLineRuntime().channel.text.chunkMarkdownText(text, limit),
	textChunkLimit: 5e3,
	sanitizeText: ({ text }) => sanitizeAssistantVisibleText(text),
	presentationCapabilities: LINE_PRESENTATION_CAPABILITIES,
	renderPresentation: ({ payload, presentation, sourcePresentation, ctx }) => renderLinePresentation(payload, presentation, ctx.to, sourcePresentation),
	sendPayload: async ({ to, payload, accountId, cfg, mediaAccess, mediaLocalRoots, mediaReadFile, replyToId, onDeliveryResult, assertDirectAdapterHandoff }) => {
		const runtime = getLineRuntime();
		const outboundRuntime = await loadLineOutboundRuntime();
		const rawLineData = payload.channelData?.line ?? {};
		const lineData = rawLineData.card && !rawLineData.flexMessage ? {
			...rawLineData,
			flexMessage: renderLineCard(rawLineData.card)
		} : rawLineData;
		const location = lineData.location;
		const locationMessage = location ? outboundRuntime.createLocationMessage(location) : null;
		const { pushMessageLine: sendText, pushMessagesLine: sendBatch, pushFlexMessage: sendFlex, pushTemplateMessage: sendTemplate, pushLocationMessage: sendLocation, pushTextMessageWithQuickReplies: sendQuickReplies, buildTemplateMessageFromPayload: buildTemplate } = outboundRuntime;
		const authorize = assertDirectAdapterHandoff ? () => {
			assertDirectAdapterHandoff();
			return true;
		} : void 0;
		const sendOptions = {
			cfg,
			mediaAccess: resolveOutboundMediaAccess({
				mediaAccess,
				mediaLocalRoots,
				mediaReadFile
			}),
			accountId: accountId ?? void 0,
			authorize,
			assertDirectAdapterHandoff
		};
		const acceptedResults = [];
		const recordResult = async (resultPromise) => {
			let result;
			try {
				result = await resultPromise;
			} catch (error) {
				if (acceptedResults.length > 0) {
					const partial = isChannelPartialDeliveryError(error) ? error : void 0;
					throw createChannelPartialDeliveryError(partial?.cause ?? error, {
						...partial?.deliveryResult,
						...createAcceptedChannelDeliveryResult({
							results: acceptedResults,
							deliveryResults: partial ? [partial.deliveryResult] : void 0
						})
					});
				}
				const refusal = isChannelPartialDeliveryError(error) ? void 0 : await explainLineRefusal({
					error,
					cfg,
					accountId
				});
				throw refusal?.retryable !== void 0 ? new PlatformMessageNotDispatchedError(refusal.reason, {
					cause: error,
					retryable: refusal.retryable
				}) : error;
			}
			acceptedResults.push(result);
			try {
				await onDeliveryResult?.(createEmptyChannelResult("line", { ...result }));
			} catch (error) {
				throw createChannelPartialDeliveryError(error, createAcceptedChannelDeliveryResult({ results: acceptedResults }));
			}
			return result;
		};
		const quickReplies = lineData.quickReplies ?? [];
		const quickReplyItems = lineData.quickReplyItems ?? [];
		const hasQuickReplies = quickReplies.length > 0 || quickReplyItems.length > 0;
		const quickReply = quickReplyItems.length ? createLineQuickReply(quickReplyItems) : quickReplies.length ? outboundRuntime.createQuickReplyItems(quickReplies) : void 0;
		const quickReplyLabels = quickReplyItems.length ? quickReplyItems.map((item) => item.label) : quickReplies;
		const sendMessageBatch = async (messages) => {
			for (let i = 0; i < messages.length; i += 5) {
				const batch = messages.slice(i, i + 5);
				await recordResult(sendBatch(to, batch, sendOptions));
			}
		};
		let replyQuoteToken = resolveLineQuoteToken({
			cfg,
			accountId,
			chatId: to,
			messageId: replyToId
		});
		const sendTextWithQuickReply = async (text, quoteToken) => {
			if (quickReplyItems.length > 0 && quickReply) {
				await sendMessageBatch([{
					type: "text",
					text,
					quickReply,
					...quotedOption(quoteToken)
				}]);
				return;
			}
			await recordResult(sendQuickReplies(to, text, quickReplies, {
				...sendOptions,
				...quotedOption(quoteToken)
			}));
		};
		const processed = payload.text ? outboundRuntime.processLineMessage(payload.text) : [];
		const chunkLimit = runtime.channel.text.resolveTextChunkLimit(cfg, "line", accountId ?? void 0, { fallbackLimit: 5e3 });
		const tablePushText = /* @__PURE__ */ new Map();
		const orderedMessages = processed.flatMap((segment) => {
			if (segment.type === "flex") return [segment.message];
			return outboundRuntime.chunkLineText(segment, chunkLimit, runtime.channel.text.chunkMarkdownText).map(({ text, pushText }) => {
				const message = {
					type: "text",
					text
				};
				if (pushText !== void 0) tablePushText.set(message, pushText);
				return message;
			});
		});
		const hasText = orderedMessages.some((message) => message.type === "text");
		const mediaUrls = resolveOutboundMediaUrls(payload);
		const mediaOptions = {
			...sendOptions,
			mediaKind: lineData.mediaKind,
			previewImageUrl: lineData.previewImageUrl,
			durationMs: lineData.durationMs,
			trackingId: lineData.trackingId
		};
		const shouldSendQuickRepliesInline = !hasText && hasQuickReplies;
		const sendMediaMessages = async () => {
			for (const url of mediaUrls) {
				const trimmed = url?.trim();
				if (!trimmed) continue;
				await recordResult(sendText(to, "", {
					...mediaOptions,
					mediaUrl: trimmed
				}));
			}
		};
		if (!shouldSendQuickRepliesInline) {
			if (lineData.flexMessage) {
				const flexContents = lineData.flexMessage.contents;
				await recordResult(sendFlex(to, lineData.flexMessage.altText, flexContents, sendOptions));
			}
			if (lineData.templateMessage) {
				const template = buildTemplate(lineData.templateMessage);
				if (template?.type === "template") await recordResult(sendTemplate(to, template, sendOptions));
				else if (template) {
					await recordResult(sendText(to, template.text, {
						...sendOptions,
						...quotedOption(replyQuoteToken)
					}));
					replyQuoteToken = void 0;
				}
			}
			if (location) await recordResult(sendLocation(to, location, sendOptions));
		}
		const sendMediaAfterText = !(hasQuickReplies && hasText);
		if (mediaUrls.length > 0 && !shouldSendQuickRepliesInline && !sendMediaAfterText) await sendMediaMessages();
		if (!shouldSendQuickRepliesInline) {
			const quotedIndex = orderedMessages.findIndex(canCarryLineQuoteToken);
			if (replyQuoteToken && orderedMessages.length > 0 && quotedIndex < 0) reportLineQuoteCarrierMissing(to);
			for (const [index, message] of orderedMessages.entries()) {
				const isLast = index === orderedMessages.length - 1;
				const quoteToken = index === quotedIndex ? replyQuoteToken : void 0;
				if (message.type === "flex") {
					if (isLast && quickReply) await sendMessageBatch([{
						...message,
						quickReply
					}]);
					else await recordResult(sendFlex(to, message.altText, message.contents, sendOptions));
				} else if (isLast && hasQuickReplies) await sendTextWithQuickReply(message.text, quoteToken);
				else {
					const pushText = tablePushText.get(message);
					if (pushText !== void 0) await sendMessageBatch([{
						...message,
						text: pushText,
						...quotedOption(quoteToken)
					}]);
					else await recordResult(sendText(to, message.text, {
						...sendOptions,
						...quotedOption(quoteToken)
					}));
				}
			}
		} else {
			const quickReplyMessages = [];
			if (lineData.flexMessage) quickReplyMessages.push(outboundRuntime.createFlexMessage(lineData.flexMessage.altText, lineData.flexMessage.contents));
			if (lineData.templateMessage) {
				const template = buildTemplate(lineData.templateMessage);
				if (template) quickReplyMessages.push(template.type === "text" ? {
					...template,
					...quotedOption(replyQuoteToken)
				} : template);
			}
			if (locationMessage) quickReplyMessages.push(locationMessage);
			quickReplyMessages.push(...orderedMessages);
			for (const url of mediaUrls) {
				const trimmed = url?.trim();
				if (!trimmed) continue;
				quickReplyMessages.push(await buildLineMediaMessage(trimmed, mediaOptions, to));
			}
			const lastMessage = quickReplyMessages.at(-1);
			if (lastMessage && quickReply) {
				const lastIndex = quickReplyMessages.length - 1;
				quickReplyMessages[lastIndex] = {
					...lastMessage,
					quickReply
				};
				await sendMessageBatch(quickReplyMessages);
			} else if (quickReply) await sendTextWithQuickReply(buildLineQuickReplyFallbackText(quickReplyLabels), replyQuoteToken);
		}
		if (mediaUrls.length > 0 && !shouldSendQuickRepliesInline && sendMediaAfterText) await sendMediaMessages();
		const completedResult = acceptedResults.at(-1);
		if (!completedResult) throw new Error("Message must be non-empty for LINE sends");
		return createEmptyChannelResult("line", { ...completedResult });
	},
	...createAttachedChannelResultAdapter({
		channel: "line",
		sendText: async (ctx) => await lineOutboundAdapter.sendPayload({
			...ctx,
			payload: { text: ctx.text }
		}),
		sendMedia: async ({ cfg, to, text, mediaUrl, mediaAccess, mediaLocalRoots, mediaReadFile, accountId, replyToId, assertDirectAdapterHandoff }) => await (await loadLineOutboundRuntime()).pushMessageLine(to, text, {
			mediaUrl,
			cfg,
			mediaAccess: resolveOutboundMediaAccess({
				mediaAccess,
				mediaLocalRoots,
				mediaReadFile
			}),
			accountId: accountId ?? void 0,
			assertDirectAdapterHandoff,
			authorize: assertDirectAdapterHandoff ? () => {
				assertDirectAdapterHandoff();
				return true;
			} : void 0,
			quoteToken: resolveLineQuoteToken({
				cfg,
				accountId,
				chatId: to,
				messageId: replyToId
			})
		})
	})
};
const lineMessageAdapter = createChannelMessageAdapterFromOutbound({
	id: "line",
	capabilities: {
		text: true,
		media: true,
		replyTo: true,
		messageSendingHooks: true
	},
	outbound: {
		sendText: (ctx) => lineOutboundAdapter.sendPayload({
			...ctx,
			payload: { text: ctx.text }
		}),
		sendMedia: (ctx) => lineOutboundAdapter.sendPayload({
			...ctx,
			payload: {
				text: ctx.text,
				mediaUrl: ctx.mediaUrl
			}
		})
	},
	receive: {
		defaultAckPolicy: "after_receive_record",
		supportedAckPolicies: ["after_receive_record"]
	}
});
// extensions/line/src/channel.ts
const loadLineChannelRuntime = createLazyRuntimeModule(() => import("./channel.runtime-F1zxjaUn.mjs"));
const lineSecurityAdapter = createRestrictSendersChannelSecurity({
	channelKey: "line",
	resolveDmPolicy: (account) => account.config.dmPolicy,
	resolveDmAllowFrom: (account) => account.config.allowFrom,
	resolveGroupPolicy: (account) => account.config.groupPolicy,
	surface: "LINE groups",
	openScope: "any member in groups",
	groupPolicyPath: "channels.line.groupPolicy",
	groupAllowFromPath: "channels.line.groupAllowFrom",
	mentionGated: false,
	findingTitle: "LINE security warning",
	policyPathSuffix: "dmPolicy",
	approveHint: "openclaw pairing approve line <code>",
	normalizeDmEntry: (raw) => raw.replace(/^line:(?:user:)?/i, "")
});
function normalizeLineConversationId(raw) {
	const trimmed = raw?.trim() ?? "";
	if (!trimmed) return null;
	return (trimmed.match(/^line:(?:(?:user|group|room):)?(.+)$/i)?.[1] ?? trimmed).trim() || null;
}
function normalizeLineDirectoryId(entry, kind) {
	const id = normalizeLineMessagingTarget(entry);
	return id && inferLineTargetChatType(id) === kind ? id : null;
}
const linePlugin = createChatChannelPlugin({
	base: {
		id: "line",
		...lineChannelPluginCommon,
		setupWizard: lineSetupWizard,
		groups: { resolveRequireMention: (params) => {
			const tree = buildChannelGroupsScopeTree(params.cfg, "line", params.accountId);
			const matchedKey = resolveExactLineGroupConfigKey({
				groups: tree.scopes,
				groupId: params.groupId
			});
			return resolveScopeRequireMention({
				tree,
				path: matchedKey ? [matchedKey] : []
			});
		} },
		allowlist: buildDmGroupAccountAllowlistAdapter({
			channelId: "line",
			resolveAccount: ({ cfg, accountId }) => resolveLineAccount({
				cfg,
				accountId: accountId ?? void 0
			}),
			normalize: ({ cfg, accountId, values }) => lineConfigAdapter.formatAllowFrom({
				cfg,
				accountId,
				allowFrom: values
			}),
			resolveDmAllowFrom: (account) => account.config.allowFrom,
			resolveGroupAllowFrom: (account) => account.config.groupAllowFrom,
			resolveDmPolicy: (account) => account.config.dmPolicy,
			resolveGroupPolicy: (account) => account.config.groupPolicy,
			resolveGroupOverrides: createFlatAllowlistOverrideResolver({
				resolveRecord: (account) => account.config.groups,
				label: (groupId) => groupId,
				resolveEntries: (groupCfg) => groupCfg?.allowFrom
			})
		}),
		messaging: {
			targetPrefixes: ["line"],
			normalizeTarget: normalizeLineMessagingTarget,
			inferTargetChatType: ({ to }) => inferLineTargetChatType(to),
			resolveOutboundSessionRoute: ({ cfg, agentId, accountId, target }) => {
				const peerId = normalizeLineMessagingTarget(target);
				const chatType = inferLineTargetChatType(target);
				if (!peerId || !chatType) return null;
				const isRoom = peerId.startsWith("R");
				return buildChannelOutboundSessionRoute({
					cfg,
					agentId,
					channel: "line",
					accountId,
					recipientSessionExact: true,
					peer: {
						kind: chatType,
						id: peerId
					},
					chatType,
					from: chatType === "direct" ? `line:${peerId}` : isRoom ? `line:room:${peerId}` : `line:group:${peerId}`,
					to: peerId
				});
			},
			resolveInboundConversation: (params) => {
				const conversationId = normalizeLineConversationId(params.conversationId) ?? normalizeLineConversationId(params.to);
				return conversationId ? { conversationId } : null;
			},
			targetResolver: {
				looksLikeId: (id) => {
					const trimmed = id?.trim();
					if (!trimmed) return false;
					return /^[UCR][a-f0-9]{32}$/i.test(trimmed) || /^line:/i.test(trimmed);
				},
				hint: "<userId|groupId|roomId>"
			}
		},
		directory: createChannelDirectoryAdapter({
			listPeers: createResolvedDirectoryEntriesLister({
				kind: "user",
				resolveAccount: (cfg, accountId) => resolveLineAccount({
					cfg,
					accountId: accountId ?? void 0
				}),
				resolveSources: ({ config }) => [
					config.allowFrom ?? [],
					config.groupAllowFrom ?? [],
					...Object.values(config.groups ?? {}).map((group) => group?.allowFrom ?? [])
				],
				normalizeId: (entry) => normalizeLineDirectoryId(entry, "direct")
			}),
			listGroups: createResolvedDirectoryEntriesLister({
				kind: "group",
				resolveAccount: (cfg, accountId) => resolveLineAccount({
					cfg,
					accountId: accountId ?? void 0
				}),
				resolveSources: ({ config }) => [Object.keys(config.groups ?? {})],
				normalizeId: (entry) => normalizeLineDirectoryId(resolveLineGroupLookupIds(entry)[0] ?? "", "group")
			})
		}),
		setupContract: lineSetupContract,
		status: lineStatusAdapter,
		doctor: lineDoctor,
		gateway: lineGatewayAdapter,
		heartbeat: { sendTyping: async ({ cfg, to, accountId }) => {
			const chatId = normalizeLineMessagingTarget(to);
			if (!chatId || inferLineTargetChatType(chatId) !== "direct") return;
			const { showLoadingAnimation } = await loadLineChannelRuntime();
			await showLoadingAnimation(chatId, {
				cfg,
				accountId: accountId ?? void 0
			});
		} },
		message: lineMessageAdapter,
		actions: lineMessageActions,
		bindings: {
			compileConfiguredBinding: ({ conversationId }) => {
				const normalized = normalizeLineConversationId(conversationId);
				return normalized ? { conversationId: normalized } : null;
			},
			matchInboundConversation: ({ compiledBinding, conversationId }) => {
				const normalizedIncoming = normalizeLineConversationId(conversationId);
				if (!normalizedIncoming || compiledBinding.conversationId !== normalizedIncoming) return null;
				return {
					conversationId: normalizedIncoming,
					matchPriority: 2
				};
			},
			resolveCommandConversation: (params) => {
				const conversationId = normalizeLineConversationId(params.originatingTo) ?? normalizeLineConversationId(params.commandTo) ?? normalizeLineConversationId(params.fallbackTo);
				return conversationId ? { conversationId } : null;
			}
		},
		conversationBindings: { defaultTopLevelPlacement: "current" },
		agentPrompt: {
			messageToolCapabilities: () => ["inlineButtons"],
			messageToolHints: () => [
				"",
				"### LINE structured output",
				"Use `presentation.blocks` for buttons, yes/no choices, and selectable options; LINE maps them to Flex controls or quick replies.",
				"Use `channelData.line.location` for a location pin and `channelData.line.card` for one LINE-specific card. Supported card types are `media_player`, `event`, `agenda`, `device`, and `appletv_remote`.",
				"Send rich output with the structured message fields. Double-bracket marker text has no special meaning."
			]
		}
	},
	pairing: { text: {
		idLabel: "lineUserId",
		message: "OpenClaw: your access has been approved.",
		normalizeAllowEntry: createPairingPrefixStripper(/^line:(?:user:)?/i),
		notify: async ({ cfg, id, message, accountId }) => {
			const account = resolveLineAccount({
				cfg,
				accountId
			});
			if (!account.channelAccessToken) throw new Error("LINE channel access token not configured");
			const { pushMessageLine } = await loadLineChannelRuntime();
			await pushMessageLine(id, message, {
				cfg,
				accountId: account.accountId,
				channelAccessToken: account.channelAccessToken
			});
		}
	} },
	security: lineSecurityAdapter,
	threading: { scopedAccountReplyToMode: {
		resolveAccount: (cfg, accountId) => resolveLineAccount({
			cfg,
			accountId: accountId ?? void 0
		}),
		resolveReplyToMode: (account) => account.config.replyToMode,
		fallback: "off"
	} },
	outbound: lineOutboundAdapter
});
export { lineChannelPluginCommon as S, withoutLineQuoteTokens as _, runLinePushWithRetries as a, normalizeLineMessagingTarget as b, isLineQuestionPostbackData as c, applyLineQuoteToken as d, canCarryLineQuoteToken as f, resolveLineQuoteToken as g, reportLineQuoteCarrierMissing as h, resolveLineNonDispatchRetryable as i, parseLineQuestionPostbackData as l, recordLineQuoteToken as m, explainLineRefusal as n, createLineQuickReply as o, readLineQuoteToken as p, findLineHttpError as r, prepareLineReplyPayload as s, linePlugin as t, resolveLineQuestionPostback as u, buildLineQuickReplyFallbackText as v, resolveLineGroupConfigEntry as x, buildLineMediaMessage as y };
