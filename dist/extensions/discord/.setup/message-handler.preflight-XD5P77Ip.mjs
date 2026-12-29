import { t as discord_exports } from "./discord-JO6hgSby.mjs";
import { S as formatDiscordUserTag, f as resolveDiscordGuildEntry, h as resolveDiscordMentionPolicy, p as resolveDiscordMemberAccessState } from "./allow-list-iTPSldk6.mjs";
import { a as resolveDiscordMessageAddress, hasDiscordOtherAddress, i as discordRouteMentionRegexes, n as resolveDiscordPreflightChannelContext, r as hydrateDiscordMessageIfNeeded, t as resolveDiscordMessageLocation } from "./message-debounce-DPrGdwfc.mjs";
import { T as resolveMediaList, b as resolveDiscordMessageBatchCommandSource, k as resolveDiscordMessageStickers, v as resolveDiscordMessageChannelId, w as resolveDiscordMessageBatchMedia, x as resolveDiscordMessageBatchText, y as formatDiscordMessageHistoryText } from "./transcripts-source-XrdnEwH5.mjs";
import { A as resolveDiscordTextCommandAccess, E as createDiscordLivePolicyReader, T as handleDiscordDmCommandDecision, a as resolveDiscordPreflightRoute, k as resolveDiscordDmCommandAccess } from "./provider-ic2-zRuj.mjs";
import { t as resolveDiscordPreflightChannelAccess } from "./message-handler.preflight-channel-access-BmS8B7DB.mjs";
import { i as loadSystemEventsRuntime, o as isBoundThreadBotSystemMessage, r as loadPreflightAudioRuntime, s as isDiscordThreadChannelMessage, t as resolveDiscordPreflightPluralKitInfo, u as shouldIgnoreBoundThreadWebhookMessage } from "./message-handler.preflight-pluralkit-qM1p4W1Y.mjs";
import { r as resolveDiscordHistoryMediaIds, t as createDiscordHistorySenderProvenance } from "./message-handler.history-K17-ya3f.mjs";
import { n as resolveDiscordWebhookId, t as resolveDiscordSenderIdentity } from "./sender-identity-CQARPa6y.mjs";
import { n as DISCORD_ATTACHMENT_TOTAL_TIMEOUT_MS, t as DISCORD_ATTACHMENT_IDLE_TIMEOUT_MS } from "./timeouts-CT9hnmo4.mjs";
import { createLazyRuntimeModule } from "openclaw/plugin-sdk/lazy-runtime";
import { getChildLogger, logVerbose } from "openclaw/plugin-sdk/runtime-env";
import { parseDateStringTimestampMs } from "openclaw/plugin-sdk/number-runtime";
import { formatAllowlistMatchMeta } from "openclaw/plugin-sdk/allow-from";
import { recordChannelActivity } from "openclaw/plugin-sdk/channel-activity-runtime";
import { classifyChannelInboundEvent, projectChannelCommandText, recordChannelBotPairLoopAndCheckSuppression, resolveUnmentionedGroupInboundPolicy, toHistoryMediaEntries, toInboundMediaFactsWithMetadata } from "openclaw/plugin-sdk/channel-inbound";
import { isRecentOutboundMessageIdentity } from "openclaw/plugin-sdk/channel-outbound";
import { mimeTypeFromFilePath } from "openclaw/plugin-sdk/media-mime";
import { isDangerousNameMatchingEnabled } from "openclaw/plugin-sdk/dangerous-name-runtime";
import { enqueueRoutedSystemEvent } from "openclaw/plugin-sdk/system-event-runtime";
import { hasControlCommand } from "openclaw/plugin-sdk/command-detection";
import { isAbortRequestText } from "openclaw/plugin-sdk/command-primitives-runtime";
import { normalizeCommandBody, shouldHandleTextCommands } from "openclaw/plugin-sdk/command-surface";
import { createChannelHistoryWindow } from "openclaw/plugin-sdk/reply-history";
// extensions/discord/src/monitor/message-handler.admission.ts
async function resolveDiscordMessageAccess(facts, policy, options) {
	if (facts.isDirectMessage && !policy.dmEnabled || facts.isGroupDm && !policy.groupDmEnabled) {
		logVerbose("discord: drop message (direct/group dms disabled)");
		return null;
	}
	const guildInfo = facts.isGuildMessage ? resolveDiscordGuildEntry({
		guild: facts.guild ?? void 0,
		guildId: facts.guildId,
		guildEntries: policy.guildEntries
	}) : null;
	if (facts.isGuildMessage && Object.keys(policy.guildEntries ?? {}).length > 0 && !guildInfo) {
		logVerbose(`Blocked discord guild ${facts.guildId ?? "unknown"} (not in discord.guilds)`);
		return null;
	}
	const channel = resolveDiscordPreflightChannelContext({
		...facts,
		guildName: facts.guild?.name,
		guildInfo
	});
	if (!resolveDiscordPreflightChannelAccess({
		...facts,
		...channel,
		guildInfo,
		groupPolicy: policy.groupPolicy,
		groupDmChannels: policy.groupDmChannels,
		channelMatchMeta: formatAllowlistMatchMeta(channel.channelConfig)
	})) return null;
	const member = resolveDiscordMemberAccessState({
		channelConfig: channel.channelConfig,
		guildInfo,
		sender: facts.sender,
		memberRoleIds: facts.memberRoleIds,
		allowNameMatching: policy.allowNameMatching
	});
	if (facts.isGuildMessage && member.hasAccessRestrictions && !member.memberAllowed) {
		logVerbose("Blocked discord guild sender (not in users/roles allowlist)");
		return null;
	}
	const common = {
		...options,
		accountId: policy.accountId,
		cfg: policy.cfg,
		sender: {
			id: facts.sender.id,
			name: facts.sender.name,
			tag: facts.sender.tag,
			isPluralKit: facts.sender.isPluralKit,
			authorKind: facts.authorIsBot ? "bot" : "user"
		},
		allowNameMatching: policy.allowNameMatching,
		conversationId: facts.messageChannelId
	};
	const allowTextCommands = shouldHandleTextCommands({
		cfg: policy.cfg,
		surface: "discord"
	});
	const ingress = facts.isDirectMessage ? await resolveDiscordDmCommandAccess({
		...common,
		eventKind: "message",
		dmPolicy: policy.dmPolicy,
		configuredAllowFrom: policy.allowFrom ?? []
	}) : await resolveDiscordTextCommandAccess({
		...common,
		isGroupDm: facts.isGroupDm,
		ownerAllowFrom: policy.allowFrom,
		memberAccessConfigured: member.hasAccessRestrictions,
		memberAllowed: member.memberAllowed,
		allowTextCommands,
		hasControlCommand: facts.hasControlCommand
	});
	return {
		...channel,
		guildInfo,
		ingress,
		allowTextCommands,
		allowed: facts.isDirectMessage ? ingress.senderAccess.allowed : !ingress.commandAccess.shouldBlockControlCommand
	};
}
async function prepareDiscordMessageAccess(preflight, facts) {
	const receiptPolicy = {
		...preflight,
		allowNameMatching: isDangerousNameMatchingEnabled(preflight.discordConfig)
	};
	const options = {
		token: preflight.token,
		rest: preflight.client.rest
	};
	const access = await resolveDiscordMessageAccess(facts, receiptPolicy, options);
	if (!access) return null;
	const readPolicy = preflight.readPolicy ?? createDiscordLivePolicyReader({
		...preflight,
		discordConfig: {
			...preflight.discordConfig,
			dmPolicy: preflight.dmPolicy,
			allowFrom: preflight.allowFrom,
			guilds: preflight.guildEntries,
			dm: {
				...preflight.discordConfig?.dm,
				enabled: preflight.dmEnabled,
				groupEnabled: preflight.groupDmEnabled,
				groupChannels: preflight.groupDmChannels
			}
		},
		resolvedAllowlist: {
			guildEntries: preflight.guildEntries,
			allowFrom: preflight.allowFrom
		}
	});
	const assertCurrent = () => preflight.abortSignal?.throwIfAborted();
	return {
		...access,
		resolveChannelIngress: async (contextBinding, conversation) => {
			const resolved = await resolveDiscordMessageAccess(facts, receiptPolicy, {
				...options,
				contextBinding,
				conversationParentId: conversation?.parentId,
				conversationThreadId: conversation?.threadId,
				childSessionPublication: {
					assertCurrent,
					prepare: async () => (await resolveDiscordMessageAccess(facts, await readPolicy(), options))?.allowed ? assertCurrent : null
				}
			});
			if (!resolved) throw new Error("Discord source access changed during context construction");
			return resolved.ingress;
		}
	};
}
// extensions/discord/src/monitor/message-handler.dm-preflight.ts
const loadConversationRuntime = createLazyRuntimeModule(() => import("openclaw/plugin-sdk/conversation-binding-runtime"));
const loadDiscordSendRuntime = createLazyRuntimeModule(() => import("./send-BMp4ymPR.mjs").then((n) => n.t));
async function resolveDiscordDmPreflightAccess(params) {
	const access = await prepareDiscordMessageAccess(params.preflight, {
		sender: params.sender,
		authorIsBot: params.author.bot === true,
		memberRoleIds: [],
		messageChannelId: params.conversationId,
		isGuildMessage: false,
		isDirectMessage: true,
		isGroupDm: false,
		threadChannel: null,
		hasControlCommand: false
	});
	if (!access) return null;
	const dmAccess = access.ingress;
	if (params.preflight.isPolicyCurrent?.() === false) return null;
	if (access.allowed) return access;
	await handleDiscordDmCommandDecision({
		senderAccess: dmAccess.senderAccess,
		accountId: params.preflight.accountId,
		sender: {
			id: params.sender.isPluralKit ? `pk:${params.sender.id}` : params.sender.id,
			tag: params.sender.tag ?? formatDiscordUserTag(params.author),
			name: params.sender.name ?? params.author.username ?? void 0
		},
		onPairingCreated: async (code) => {
			logVerbose(`discord pairing request sender=${params.author.id} tag=${formatDiscordUserTag(params.author)} reason=${dmAccess.senderAccess.reasonCode}`);
			try {
				const conversationRuntime = await loadConversationRuntime();
				const { sendMessageDiscord } = await loadDiscordSendRuntime();
				await sendMessageDiscord(`user:${params.author.id}`, conversationRuntime.buildPairingReply({
					channel: "discord",
					idLine: `Your Discord user id: ${params.author.id}`,
					code
				}), {
					cfg: params.preflight.cfg,
					token: params.preflight.token,
					rest: params.preflight.client.rest,
					accountId: params.preflight.accountId
				});
			} catch (err) {
				logVerbose(`discord pairing reply failed for ${params.author.id}: ${String(err)}`);
			}
		},
		onUnauthorized: async () => {
			logVerbose(`Blocked unauthorized discord sender ${params.sender.id} (dmPolicy=${params.preflight.dmPolicy}, reason=${dmAccess.senderAccess.reasonCode})`);
		}
	});
	return null;
}
// extensions/discord/src/monitor/message-handler.preflight-history.ts
function buildDiscordPreflightHistoryEntry(params) {
	const textForHistory = formatDiscordMessageHistoryText(params.message, params.messageText);
	return params.isGuildMessage && params.historyLimit > 0 && textForHistory ? {
		sender: params.senderLabel,
		body: textForHistory,
		timestamp: parseDateStringTimestampMs(params.message.timestamp),
		messageId: params.message.id,
		mediaIds: resolveDiscordHistoryMediaIds(params.message),
		senderProvenance: createDiscordHistorySenderProvenance(params)
	} : void 0;
}
// extensions/discord/src/monitor/message-handler.preflight.ts
const DISCORD_HISTORY_MEDIA_MAX_ATTACHMENTS = 4;
const DISCORD_HISTORY_MEDIA_MAX_BYTES = 10485760;
const DISCORD_HISTORY_MEDIA_IDLE_TIMEOUT_MS = 1e3;
const DISCORD_HISTORY_MEDIA_TOTAL_TIMEOUT_MS = 3e3;
function isDiscordImageAttachmentCandidate(attachment) {
	if ((attachment.content_type?.split(";")[0]?.trim().toLowerCase())?.startsWith("image/")) return true;
	return Boolean(mimeTypeFromFilePath(attachment.filename)?.startsWith("image/") || mimeTypeFromFilePath(attachment.url)?.startsWith("image/"));
}
async function resolveDiscordHistoryMediaForPendingRecord(params) {
	const imageAttachments = (params.message.attachments ?? []).filter(isDiscordImageAttachmentCandidate).slice(0, DISCORD_HISTORY_MEDIA_MAX_ATTACHMENTS);
	const stickers = resolveDiscordMessageStickers(params.message).slice(0, Math.max(0, DISCORD_HISTORY_MEDIA_MAX_ATTACHMENTS - imageAttachments.length));
	if (imageAttachments.length === 0 && stickers.length === 0) return [];
	const mediaList = await resolveMediaList({
		attachments: imageAttachments,
		stickers
	}, Math.min(params.preflight.mediaMaxBytes, DISCORD_HISTORY_MEDIA_MAX_BYTES), {
		fetchImpl: params.preflight.discordRestFetch,
		ssrfPolicy: params.preflight.cfg.browser?.ssrfPolicy,
		readIdleTimeoutMs: DISCORD_HISTORY_MEDIA_IDLE_TIMEOUT_MS,
		totalTimeoutMs: DISCORD_HISTORY_MEDIA_TOTAL_TIMEOUT_MS,
		abortSignal: params.preflight.abortSignal
	});
	return (await toInboundMediaFactsWithMetadata(mediaList, { messageId: params.message.id })).map((media) => Object.assign({}, media, { kind: media.kind ?? "image" }));
}
async function preflightDiscordMessage(params) {
	if (params.abortSignal?.aborted || params.isPolicyCurrent?.() === false) return null;
	const logger = getChildLogger({ module: "discord-auto-reply" });
	let message = params.data.message;
	const author = params.data.author;
	if (!author) return null;
	const messageChannelId = resolveDiscordMessageChannelId({
		message,
		eventChannelId: params.data.channel_id
	});
	if (!messageChannelId) {
		logVerbose(`discord: drop message ${message.id} (missing channel id)`);
		return null;
	}
	const allowBotsSetting = params.discordConfig?.allowBots ?? true;
	const allowBotsMode = allowBotsSetting === "mentions" ? "mentions" : allowBotsSetting ? "all" : "off";
	if (params.botUserId && author.id === params.botUserId) return null;
	const hydratedSources = [];
	for (const source of params.batch ?? [{
		message,
		kind: void 0
	}]) {
		hydratedSources.push(source.kind ? source : await hydrateDiscordMessageIfNeeded({
			client: params.client,
			message: source.message,
			messageChannelId
		}));
		if (params.abortSignal?.aborted || params.isPolicyCurrent?.() === false) return null;
	}
	const messages = hydratedSources.map((source) => source.message);
	message = messages.at(-1);
	const pluralkitConfig = params.discordConfig?.pluralkit;
	const webhookId = resolveDiscordWebhookId(message);
	if (isRecentOutboundMessageIdentity({
		channel: "discord",
		accountId: params.accountId,
		conversationId: messageChannelId,
		messageId: message.id,
		...webhookId ? { sourceId: webhookId } : {}
	})) {
		logVerbose(`discord: drop recent outbound echo message ${message.id}`);
		return null;
	}
	const location = await resolveDiscordMessageLocation(params, message, messageChannelId);
	if (!location || params.abortSignal?.aborted || params.isPolicyCurrent?.() === false) return null;
	const { isGuildMessage, channelInfo, isGroupDm, isDirectMessage, channelName, threadChannel, threadParentId, threadParentName, threadParentType } = location;
	const messageText = resolveDiscordMessageBatchText(messages, { includeForwarded: true });
	const injectedBoundThreadBinding = !isDirectMessage && !isGroupDm && (webhookId || author.bot) ? params.threadBindings.getByThreadId?.(messageChannelId) : void 0;
	const ignoreBoundThreadMessage = (threadBinding, isBoundThreadSession) => {
		let reason;
		if (shouldIgnoreBoundThreadWebhookMessage({
			threadId: messageChannelId,
			webhookId,
			threadBinding
		})) reason = "webhook echo";
		else if (isBoundThreadBotSystemMessage({
			isBoundThreadSession: isBoundThreadSession(),
			isBotAuthor: Boolean(author.bot),
			text: messageText
		})) reason = "bot system";
		else return false;
		logVerbose(`discord: drop bound-thread ${reason} message ${message.id}`);
		return true;
	};
	if (ignoreBoundThreadMessage(injectedBoundThreadBinding, () => Boolean(injectedBoundThreadBinding) && isDiscordThreadChannelMessage({
		isGuildMessage,
		channelInfo
	}))) return null;
	const pluralkitInfo = await resolveDiscordPreflightPluralKitInfo({
		message,
		webhookId,
		config: pluralkitConfig,
		abortSignal: params.abortSignal
	});
	if (params.abortSignal?.aborted || params.isPolicyCurrent?.() === false) return null;
	const sender = resolveDiscordSenderIdentity({
		author,
		member: params.data.member,
		pluralkitInfo
	});
	if (author.bot && allowBotsMode === "off" && !sender.isPluralKit) {
		logVerbose("discord: drop bot message (allowBots=false)");
		return null;
	}
	const data = message === params.data.message ? params.data : {
		...params.data,
		message
	};
	let messageAccess = null;
	if (isDirectMessage) {
		const access = await resolveDiscordDmPreflightAccess({
			preflight: params,
			author,
			sender,
			conversationId: messageChannelId
		});
		if (params.abortSignal?.aborted || params.isPolicyCurrent?.() === false) return null;
		if (!access) return null;
		messageAccess = access;
	}
	const botId = params.botUserId;
	const commandSource = resolveDiscordMessageBatchCommandSource(messages);
	const baseText = commandSource.text;
	const commandBody = normalizeCommandBody(projectChannelCommandText(commandSource), { preserveArguments: true });
	recordChannelActivity({
		channel: "discord",
		accountId: params.accountId,
		direction: "inbound"
	});
	const memberRoleIds = Array.isArray(params.data.rawMember?.roles) ? params.data.rawMember.roles : [];
	const routeState = await resolveDiscordPreflightRoute({
		preflight: params,
		author,
		isDirectMessage,
		isGroupDm,
		messageChannelId,
		memberRoleIds,
		earlyThreadParentId: threadParentId
	});
	if (params.isPolicyCurrent?.() === false) return null;
	const { conversationRuntime, threadBinding, configuredBinding, boundSessionKey, effectiveRoute, baseSessionKey } = routeState;
	const isBoundThreadSession = Boolean(threadBinding && threadChannel);
	if (ignoreBoundThreadMessage(threadBinding, () => isBoundThreadSession)) return null;
	const mentionRegexes = discordRouteMentionRegexes(params, effectiveRoute.agentId, messageChannelId);
	const requiresActiveBotMention = author.bot === true && !sender.isPluralKit && allowBotsMode === "mentions";
	if (isGuildMessage && (message.type === discord_exports.MessageType.ChatInputCommand || message.type === discord_exports.MessageType.ContextMenuCommand)) {
		logVerbose("discord: drop channel command message");
		return null;
	}
	const hasControlCommandInMessage = hasControlCommand(commandBody, params.cfg);
	messageAccess ??= await prepareDiscordMessageAccess(params, {
		sender,
		authorIsBot: author.bot === true,
		memberRoleIds,
		messageChannelId,
		channelName,
		guild: params.data.guild,
		guildId: params.data.guild_id ?? void 0,
		isGuildMessage,
		isDirectMessage,
		isGroupDm,
		threadChannel,
		threadParentId,
		threadParentName,
		hasControlCommand: hasControlCommandInMessage
	});
	if (!messageAccess?.allowed) return null;
	const { threadName, displayChannelSlug, guildSlug, channelConfig, guildInfo, allowTextCommands } = messageAccess;
	const commandAuthorized = messageAccess.ingress.commandAccess.authorized;
	const historyEntry = buildDiscordPreflightHistoryEntry({
		isGuildMessage,
		historyLimit: params.historyLimit,
		message,
		messageText,
		senderLabel: sender.label,
		sender,
		memberRoleIds
	});
	const recordPendingHistoryEntry = async () => {
		if (!historyEntry || params.historyLimit <= 0) return;
		await createChannelHistoryWindow({ historyMap: params.guildHistories }).recordWithMedia({
			historyKey: messageChannelId,
			entry: historyEntry,
			limit: params.historyLimit,
			mediaLimit: DISCORD_HISTORY_MEDIA_MAX_ATTACHMENTS,
			messageId: message.id,
			shouldRecord: () => !params.abortSignal?.aborted && params.isPolicyCurrent?.() !== false,
			media: async () => toHistoryMediaEntries(await resolveDiscordHistoryMediaForPendingRecord({
				preflight: params,
				message
			}), { messageId: message.id })
		});
	};
	const mentionPolicy = resolveDiscordMentionPolicy({
		isGuildMessage,
		isThread: Boolean(threadChannel),
		botId,
		threadOwnerId: threadChannel ? threadChannel.ownerId ?? channelInfo?.ownerId : void 0,
		channelConfig,
		guildInfo
	});
	const shouldRequireMentionByConfig = mentionPolicy.requireMention;
	const shouldRequireMention = shouldRequireMentionByConfig && !isBoundThreadSession;
	const { resolveDiscordPreflightAudioMentionContext } = await loadPreflightAudioRuntime();
	if (params.isPolicyCurrent?.() === false) return null;
	const { transcript: preflightTranscript } = await resolveDiscordPreflightAudioMentionContext({
		message: messages.length === 1 ? message : { content: baseText },
		chatType: isGroupDm ? "group" : isDirectMessage ? "direct" : "channel",
		sessionKey: boundSessionKey || effectiveRoute.sessionKey,
		shouldRequireMention: shouldRequireMention || requiresActiveBotMention,
		mentionRegexes,
		cfg: params.cfg,
		abortSignal: params.abortSignal
	});
	if (params.abortSignal?.aborted || params.isPolicyCurrent?.() === false) return null;
	const hasAbortRequest = isAbortRequestText(commandBody);
	const { groupThread, hasAnyMention, meetsBotMentionRequirement, wasMentioned, canDetectMention, mentionDecision } = resolveDiscordMessageAddress({
		preflight: params,
		location,
		author,
		hydratedSources,
		route: routeState,
		senderIsPluralKit: sender.isPluralKit,
		requiresActiveBotMention,
		mentionRegexes,
		transcript: preflightTranscript,
		mentionPolicy: {
			...mentionPolicy,
			requireMention: shouldRequireMention
		},
		allowTextCommands,
		hasControlCommand: hasControlCommandInMessage,
		commandAuthorized
	});
	const effectiveWasMentioned = mentionDecision.effectiveWasMentioned;
	const inboundEventKind = classifyChannelInboundEvent({
		conversation: { kind: isDirectMessage ? "direct" : isGroupDm ? "group" : "channel" },
		unmentionedGroupPolicy: resolveUnmentionedGroupInboundPolicy({
			cfg: params.cfg,
			agentId: effectiveRoute.agentId
		}),
		wasMentioned: effectiveWasMentioned,
		hasControlCommand: hasControlCommandInMessage,
		hasAbortRequest
	});
	if (isGuildMessage && shouldRequireMention && mentionDecision.shouldSkip) {
		logger.info({
			channelId: messageChannelId,
			reason: "no-mention"
		}, "discord: skipping guild message");
		await recordPendingHistoryEntry();
		return null;
	}
	if (!meetsBotMentionRequirement) {
		logVerbose("discord: drop bot message (allowBots=mentions, missing mention)");
		return null;
	}
	if (isGuildMessage && messageAccess.ignoreOtherMentions && hasDiscordOtherAddress(message, botId) && !wasMentioned && !mentionDecision.implicitMention) {
		logVerbose(`discord: drop guild message (addressed to another identity, ignoreOtherMentions=true, botId=${botId})`);
		await recordPendingHistoryEntry();
		return null;
	}
	const systemGuild = params.data.guild;
	const systemChannelName = channelName ?? messageChannelId;
	const systemLocation = isDirectMessage ? "DM" : isGroupDm ? `Group DM #${systemChannelName}` : systemGuild?.name ? `${systemGuild.name} #${systemChannelName}` : `#${systemChannelName}`;
	const { resolveDiscordSystemEvent } = await loadSystemEventsRuntime();
	if (params.isPolicyCurrent?.() === false) return null;
	const systemText = resolveDiscordSystemEvent(message, systemLocation);
	if (systemText) {
		enqueueRoutedSystemEvent(systemText, effectiveRoute, { contextKey: `discord:system:${messageChannelId}:${message.id}` });
		return null;
	}
	const hasNativeMedia = (message.attachments?.length ?? 0) > 0 || resolveDiscordMessageStickers(message).length > 0;
	if (!messageText && !hasNativeMedia) {
		logVerbose(`discord: drop message ${message.id} (empty content)`);
		return null;
	}
	if (configuredBinding) {
		const ensured = await conversationRuntime.ensureConfiguredBindingRouteReady({
			cfg: params.cfg,
			bindingResolution: configuredBinding
		});
		if (params.isPolicyCurrent?.() === false) return null;
		if (!ensured.ok) {
			logVerbose(`discord: configured ACP binding unavailable for channel ${configuredBinding.record.conversation.conversationId}: ${ensured.error}`);
			return null;
		}
	}
	if (author.bot && !sender.isPluralKit && params.botUserId) {
		const botLoopResult = recordChannelBotPairLoopAndCheckSuppression({
			scopeId: params.accountId,
			conversationId: messageChannelId,
			senderId: author.id,
			receiverId: params.botUserId,
			config: params.discordConfig?.botLoopProtection,
			defaultsConfig: params.cfg.channels?.defaults?.botLoopProtection,
			defaultEnabled: true,
			nowMs: parseDateStringTimestampMs(message.timestamp)
		});
		if (botLoopResult.suppressed) {
			logVerbose(`discord: bot-to-bot loop detected before media download, suppressing for ${Math.max(0, Math.ceil((botLoopResult.cooldownUntilMs - Date.now()) / 1e3))}s`);
			return null;
		}
	}
	const guildId = isGuildMessage ? data.guild?.id ?? data.guild_id ?? message.guild_id : void 0;
	const conversationAvatar = isDirectMessage || guildId ? params.avatarResolver?.resolve({
		client: params.client,
		conversationId: messageChannelId,
		author,
		...guildId ? { guildId } : {}
	}) : void 0;
	const mediaResolveOptions = {
		fetchImpl: params.discordRestFetch,
		ssrfPolicy: params.cfg.browser?.ssrfPolicy,
		readIdleTimeoutMs: DISCORD_ATTACHMENT_IDLE_TIMEOUT_MS,
		totalTimeoutMs: DISCORD_ATTACHMENT_TOTAL_TIMEOUT_MS,
		abortSignal: params.abortSignal
	};
	const preparedMedia = await resolveDiscordMessageBatchMedia(messages, params.mediaMaxBytes, mediaResolveOptions);
	if (params.abortSignal?.aborted) return null;
	return {
		cfg: params.cfg,
		client: params.client,
		discordConfig: params.discordConfig,
		accountId: params.accountId,
		token: params.token,
		runtime: params.runtime,
		buildContext: params.buildContext,
		botUserId: params.botUserId,
		abortSignal: params.abortSignal,
		isPolicyCurrent: params.isPolicyCurrent,
		guildHistories: params.guildHistories,
		historyLimit: params.historyLimit,
		mediaMaxBytes: params.mediaMaxBytes,
		textLimit: params.textLimit,
		replyToMode: params.replyToMode,
		ackReactionScope: params.ackReactionScope,
		groupPolicy: params.groupPolicy,
		turnAdoptionLifecycle: params.turnAdoptionLifecycle,
		threadBindings: params.threadBindings,
		discordRestFetch: params.discordRestFetch,
		groupThread,
		data,
		message,
		sourceMessageIds: messages.map((source) => source.id),
		messageChannelId,
		author,
		sender,
		canonicalMessageId: pluralkitInfo?.original?.trim() || void 0,
		memberRoleIds,
		channelInfo,
		channelName,
		isGuildMessage,
		isDirectMessage,
		isGroupDm,
		commandAuthorized,
		resolveChannelIngress: messageAccess.resolveChannelIngress,
		baseText,
		commandSource,
		commandBody,
		messageText,
		...preflightTranscript !== void 0 ? { preflightAudioTranscript: preflightTranscript } : {},
		preparedMedia,
		conversationAvatar,
		route: effectiveRoute,
		threadBinding,
		boundSessionKey: boundSessionKey || void 0,
		guildInfo,
		guildSlug,
		threadChannel,
		threadParentId,
		threadParentName,
		threadParentType,
		threadName,
		displayChannelSlug,
		baseSessionKey,
		channelConfig,
		shouldRequireMention,
		groupRequireMention: shouldRequireMentionByConfig,
		hasAnyMention,
		hasControlCommand: hasControlCommandInMessage,
		shouldBypassMention: mentionDecision.shouldBypassMention,
		effectiveWasMentioned,
		inboundEventKind,
		canDetectMention
	};
}
export { preflightDiscordMessage };
