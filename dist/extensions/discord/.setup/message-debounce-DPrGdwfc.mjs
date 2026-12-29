import { a as normalizeDiscordDisplaySlug, f as resolveDiscordGuildEntry, h as resolveDiscordMentionPolicy, l as resolveDiscordChannelConfigWithFallback, o as normalizeDiscordSlug } from "./allow-list-iTPSldk6.mjs";
import { h as Message, k as getChannelMessage, t as discord_exports } from "./discord-JO6hgSby.mjs";
import { a as hasRawDiscordUserMention, c as matchesActiveDiscordMentionPatterns, l as resolveDiscordMentionState, n as loadDiscordThreadingRuntime, t as resolveDiscordPreflightPluralKitInfo } from "./message-handler.preflight-pluralkit-qM1p4W1Y.mjs";
import { A as resolveDiscordReferencedReplyMessage, C as resolveDiscordMessageText, S as resolveDiscordMessageMentionDocuments, _ as resolveDiscordChannelInfo, k as resolveDiscordMessageStickers } from "./transcripts-source-XrdnEwH5.mjs";
import { m as buildDiscordRoutePeer } from "./outbound-session-route-Dmz64S03.mjs";
import { n as resolveDiscordChannelNameSafe } from "./channel-access-DhJhVrdZ.mjs";
import { a as resolveDiscordPreflightRoute } from "./provider-ic2-zRuj.mjs";
import { n as resolveDiscordWebhookId, t as resolveDiscordSenderIdentity } from "./sender-identity-CQARPa6y.mjs";
import { logVerbose } from "openclaw/plugin-sdk/runtime-env";
import { MessageReferenceType, MessageType } from "discord-api-types/v10";
import { buildMentionRegexes, resolveGroupThreadMentionFacts, resolveInboundMentionDecision } from "openclaw/plugin-sdk/channel-inbound";
// extensions/discord/src/monitor/message-address.ts
function discordRouteMentionRegexes(params, agentId, messageChannelId) {
	return buildMentionRegexes(params.cfg, agentId, {
		provider: "discord",
		conversationId: messageChannelId,
		providerPolicy: params.discordConfig?.mentionPatterns
	});
}
function resolveDiscordMessageAddress(params) {
	const { hydratedSources, requiresActiveBotMention, mentionRegexes, transcript: preflightTranscript, senderIsPluralKit, mentionPolicy, allowTextCommands, hasControlCommand: hasControlCommandInMessage, commandAuthorized } = params;
	const { messageChannelId, threadParentId, isDirectMessage, isGroupDm, isGuildMessage } = params.location;
	const { cfg, botUserId: botId } = params.preflight;
	const { boundSessionKey, effectiveRoute, configuredBinding } = params.route;
	const { author } = params;
	const groupContext = {
		cfg,
		channel: "discord",
		peerId: isDirectMessage ? buildDiscordRoutePeer({
			isDirectMessage,
			isGroupDm,
			directUserId: author.id,
			conversationId: messageChannelId
		}).id : cfg.broadcast?.[`discord:${messageChannelId}`] !== void 0 ? messageChannelId : threadParentId ?? messageChannelId,
		sessionKey: boundSessionKey || effectiveRoute.sessionKey,
		acpBinding: Boolean(configuredBinding)
	};
	const mentionSources = hydratedSources.map(({ message: source, kind }) => {
		const documents = resolveDiscordMessageMentionDocuments(source);
		const hasRawMention = (kind === "unavailable" || requiresActiveBotMention && source.type === discord_exports.MessageType.Reply) && documents.some((text) => hasRawDiscordUserMention(text, botId));
		const explicitlyMentioned = Boolean(botId && (source.mentionedUsers?.some((user) => user.id === botId) || kind === "unavailable" && hasRawMention));
		const hasAnyMention = !isDirectMessage && ((source.mentionedUsers?.length ?? 0) > 0 || (source.mentionedRoles?.length ?? 0) > 0 || source.mentionedEveryone && (!author.bot || senderIsPluralKit));
		const mentionText = source.content?.trim() ? resolveDiscordMessageText(source, { includeForwarded: false }) : "";
		const { wasMentioned, implicitMentionKinds } = resolveDiscordMentionState({
			botId,
			authorIsBot: Boolean(author.bot),
			hasAnyMention,
			isDirectMessage,
			isExplicitlyMentioned: explicitlyMentioned,
			mentionRegexes,
			mentionText,
			mentionedEveryone: source.mentionedEveryone,
			referencedAuthorId: source.referencedMessage?.author?.id,
			senderIsPluralKit,
			transcript: preflightTranscript
		});
		return {
			wasMentioned,
			implicitMentionKinds,
			hasAnyMention,
			activeBotMention: requiresActiveBotMention && !isDirectMessage && (explicitlyMentioned && (source.type !== discord_exports.MessageType.Reply || hasRawMention) || documents.some((text) => matchesActiveDiscordMentionPatterns(text, mentionRegexes)) || matchesActiveDiscordMentionPatterns(preflightTranscript ?? "", mentionRegexes)),
			groupThread: resolveGroupThreadMentionFacts({
				...groupContext,
				text: mentionText || preflightTranscript || ""
			})
		};
	});
	const wasNormallyMentioned = mentionSources.some((source) => source.wasMentioned);
	const hasAnyMention = mentionSources.some((source) => source.hasAnyMention);
	const hasActiveBotMention = mentionSources.some((source) => source.activeBotMention);
	const implicitMentionKinds = mentionSources.flatMap((source) => source.implicitMentionKinds);
	const groupThread = mentionSources[0]?.groupThread;
	if (groupThread && mentionSources.length > 1) {
		const mentioned = new Set(mentionSources.flatMap((source) => source.groupThread?.mentionedAgentIds ?? []));
		groupThread.mentionedAgentIds = groupThread.group.agents.filter((id) => mentioned.has(id));
	}
	const wasMentioned = wasNormallyMentioned || hasActiveBotMention || Boolean(groupThread?.mentionedAgentIds.length);
	const canDetectMention = Boolean(groupThread) || Boolean(botId) || mentionRegexes.length > 0;
	const mentionDecision = resolveInboundMentionDecision({
		facts: {
			canDetectMention,
			wasMentioned,
			hasAnyMention,
			implicitMentionKinds
		},
		policy: {
			isGroup: isGuildMessage,
			requireMention: mentionPolicy.requireMention,
			allowedImplicitMentionKinds: mentionPolicy.allowedImplicitMentionKinds,
			allowTextCommands,
			hasControlCommand: hasControlCommandInMessage,
			commandAuthorized
		}
	});
	return {
		groupThread,
		hasAnyMention,
		meetsBotMentionRequirement: !requiresActiveBotMention || isDirectMessage || hasActiveBotMention || mentionDecision.matchedImplicitMentionKinds.some((kind) => kind !== "reply_to_bot"),
		wasMentioned,
		canDetectMention,
		mentionDecision
	};
}
// extensions/discord/src/monitor/message-handler.hydration.ts
function shouldHydrateDiscordMessagePayload(message) {
	let currentText;
	try {
		currentText = resolveDiscordMessageText(message, { includeForwarded: true });
	} catch {
		return true;
	}
	if (!currentText) return true;
	if ((message.mentionedUsers?.length ?? 0) > 0 || (message.mentionedRoles?.length ?? 0) > 0 || message.mentionedEveryone) return false;
	return /<@!?\d+>|<@&\d+>|@everyone|@here/u.test(currentText);
}
function resolveReferencedMessagePayloadState(message) {
	const reference = message.messageReference;
	if (!reference?.message_id) return "complete";
	if (reference.type != null && reference.type !== MessageReferenceType.Default) return "complete";
	if (message.type != null && message.type !== MessageType.Reply) return "complete";
	const rawData = message.rawData;
	if (!Object.hasOwn(rawData, "referenced_message")) return "missing";
	const referenced = rawData.referenced_message;
	if (referenced == null) return "complete";
	if (typeof referenced !== "object" || referenced.id !== reference.message_id) return "invalid";
	const reply = message.referencedMessage;
	return reply?.author && (resolveDiscordMessageText(reply, { includeForwarded: true }) || reply.attachments.length > 0 || resolveDiscordMessageStickers(reply).length > 0) ? "complete" : "missing";
}
async function hydrateDiscordReplyReference(params) {
	const payloadState = resolveReferencedMessagePayloadState(params.message);
	if (payloadState === "complete") return params.message;
	const reference = params.message.messageReference;
	const referencedMessageId = reference?.message_id;
	if (!referencedMessageId) return params.message;
	const referencedChannelId = reference.channel_id ?? params.messageChannelId;
	try {
		const referenced = await getChannelMessage(params.client.rest, referencedChannelId, referencedMessageId);
		return new Message(params.client, {
			...params.message.rawData,
			referenced_message: referenced
		});
	} catch (err) {
		logVerbose(`discord: failed to hydrate referenced message ${referencedMessageId}: ${String(err)}`);
		if (payloadState === "invalid") return new Message(params.client, {
			...params.message.rawData,
			referenced_message: null
		});
		return params.message;
	}
}
async function hydrateDiscordMessageIfNeeded(params) {
	let hydrated = params.message;
	if (shouldHydrateDiscordMessagePayload(params.message)) try {
		const fetched = await getChannelMessage(params.client.rest, params.messageChannelId, params.message.id);
		hydrated = new Message(params.client, {
			...params.message.partial ? {} : params.message.rawData,
			...fetched
		});
	} catch (err) {
		logVerbose(`discord: failed to hydrate message ${params.message.id}: ${String(err)}`);
		return {
			kind: "unavailable",
			message: params.message
		};
	}
	return {
		kind: "authoritative",
		message: await hydrateDiscordReplyReference({
			client: params.client,
			message: hydrated,
			messageChannelId: params.messageChannelId
		})
	};
}
// extensions/discord/src/monitor/message-handler.preflight-channel-context.ts
function resolveDiscordPreflightChannelContext(params) {
	const threadName = params.threadChannel?.name;
	const displayChannelName = threadName ?? params.channelName;
	const displayChannelSlug = displayChannelName ? normalizeDiscordDisplaySlug(displayChannelName) : "";
	const guildSlug = params.guildInfo?.slug || (params.guildName ? normalizeDiscordSlug(params.guildName) : "");
	const threadChannelSlug = params.channelName ? normalizeDiscordSlug(params.channelName) : "";
	const channelConfig = params.isGuildMessage ? resolveDiscordChannelConfigWithFallback({
		guildInfo: params.guildInfo,
		channelId: params.messageChannelId,
		channelName: params.channelName,
		channelSlug: threadChannelSlug,
		parentId: params.threadParentId,
		parentName: params.threadParentName,
		scope: params.threadChannel ? "thread" : "channel"
	}) : null;
	return {
		threadName,
		displayChannelName,
		displayChannelSlug,
		guildSlug,
		channelConfig,
		ignoreOtherMentions: channelConfig?.ignoreOtherMentions ?? params.guildInfo?.ignoreOtherMentions ?? false
	};
}
// extensions/discord/src/monitor/message-handler.preflight-thread.ts
async function resolveDiscordMessageLocation(params, message, messageChannelId) {
	const isGuildMessage = Boolean(params.data.guild_id);
	const channelInfo = await resolveDiscordChannelInfo(params.client, messageChannelId);
	if (params.abortSignal?.aborted) return null;
	const isGroupDm = channelInfo?.type === discord_exports.ChannelType.GroupDM;
	const isDirectMessage = channelInfo?.type === discord_exports.ChannelType.DM || !isGuildMessage && !isGroupDm && channelInfo?.type == null;
	const channelName = channelInfo?.name ?? (isGuildMessage || isGroupDm ? resolveDiscordChannelNameSafe("channel" in message ? message.channel : void 0) : void 0);
	const { resolveDiscordThreadChannel, resolveDiscordThreadParentInfo } = await loadDiscordThreadingRuntime();
	const threadChannel = resolveDiscordThreadChannel({
		isGuildMessage,
		message,
		messageChannelId,
		channelInfo
	});
	const parent = threadChannel ? await resolveDiscordThreadParentInfo({
		client: params.client,
		threadChannel,
		channelInfo
	}) : void 0;
	return {
		channelInfo,
		isGuildMessage,
		isDirectMessage,
		isGroupDm,
		channelName,
		messageChannelId,
		threadChannel,
		threadParentId: parent?.id,
		threadParentName: parent?.name,
		threadParentType: parent?.type
	};
}
// extensions/discord/src/monitor/message-debounce.ts
function hasDiscordOtherAddress(message, botId) {
	const users = message.mentionedUsers ?? [];
	const referenced = resolveDiscordReferencedReplyMessage(message);
	return users.some((user) => user.id !== botId) || (message.mentionedRoles?.length ?? 0) > 0 || Boolean(botId && referenced?.author?.bot && referenced.author.id !== botId && !resolveDiscordWebhookId(referenced));
}
async function prepareDiscordDebounceSource(params, messageChannelId, replyTargetId) {
	const { data, author, botUserId } = params;
	const guildInfo = resolveDiscordGuildEntry({
		guild: data.guild,
		guildId: data.guild_id,
		guildEntries: params.guildEntries
	});
	const botMentionMode = author.bot === true && params.discordConfig?.allowBots === "mentions";
	if (!botMentionMode && !guildInfo?.ignoreOtherMentions && !Object.values(guildInfo?.channels ?? {}).some((channel) => channel.ignoreOtherMentions)) return;
	const source = await hydrateDiscordMessageIfNeeded({
		client: params.client,
		message: data.message,
		messageChannelId
	});
	params.abortSignal?.throwIfAborted();
	const otherAddress = hasDiscordOtherAddress(source.message, botUserId);
	if (!otherAddress && (!botMentionMode || replyTargetId)) return {
		source,
		separate: false
	};
	const location = await resolveDiscordMessageLocation(params, source.message, messageChannelId);
	if (!location) return {
		source,
		separate: false
	};
	const { ignoreOtherMentions, channelConfig } = resolveDiscordPreflightChannelContext({
		...location,
		guildInfo
	});
	if (!ignoreOtherMentions && !botMentionMode) return {
		source,
		separate: false
	};
	const message = source.message;
	const route = await resolveDiscordPreflightRoute({
		preflight: params,
		author,
		...location,
		earlyThreadParentId: location.threadParentId,
		memberRoleIds: data.rawMember?.roles ?? []
	});
	const pluralkitInfo = await resolveDiscordPreflightPluralKitInfo({
		message,
		webhookId: resolveDiscordWebhookId(message),
		config: params.discordConfig?.pluralkit,
		abortSignal: params.abortSignal
	});
	const { isPluralKit: senderIsPluralKit } = resolveDiscordSenderIdentity({
		author,
		member: data.member,
		pluralkitInfo
	});
	const { mentionDecision, meetsBotMentionRequirement } = resolveDiscordMessageAddress({
		preflight: params,
		location,
		route,
		author,
		hydratedSources: [source],
		senderIsPluralKit,
		requiresActiveBotMention: botMentionMode && !senderIsPluralKit,
		mentionRegexes: discordRouteMentionRegexes(params, route.effectiveRoute.agentId, messageChannelId),
		mentionPolicy: resolveDiscordMentionPolicy({
			isGuildMessage: location.isGuildMessage,
			isThread: Boolean(location.threadChannel),
			botId: botUserId,
			threadOwnerId: location.threadChannel?.ownerId ?? location.channelInfo?.ownerId,
			channelConfig,
			guildInfo
		}),
		allowTextCommands: false,
		hasControlCommand: false,
		commandAuthorized: false
	});
	return {
		source,
		separate: !meetsBotMentionRequirement || otherAddress && ignoreOtherMentions && !mentionDecision.effectiveWasMentioned
	};
}
export { resolveDiscordMessageAddress as a, hasDiscordOtherAddress, discordRouteMentionRegexes as i, resolveDiscordPreflightChannelContext as n, prepareDiscordDebounceSource, hydrateDiscordMessageIfNeeded as r, resolveDiscordMessageLocation as t };
