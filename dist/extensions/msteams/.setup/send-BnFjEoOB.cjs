const require_bot_framework_service_url = require("./bot-framework-service-url-CgVuKiIR.cjs");
const require_token_config = require("./token-config-7K6UbNCo.cjs");
const require_resolve_allowlist = require("./resolve-allowlist-Dc_BnhPP.cjs");
const require_runtime = require("./runtime-CbKazLGv.cjs");
require("../runtime-api.cjs");
const require_presentation = require("./presentation-jgjPRHyN.cjs");
const require_channel_setup = require("./channel.setup-PrElmCN5.cjs");
const require_conversation_store_state = require("./conversation-store-state-DaH7SIM3.cjs");
let openclaw_plugin_sdk_channel_outbound = require("openclaw/plugin-sdk/channel-outbound");
let openclaw_plugin_sdk_string_coerce_runtime = require("openclaw/plugin-sdk/string-coerce-runtime");
let openclaw_plugin_sdk_account_id = require("openclaw/plugin-sdk/account-id");
let openclaw_plugin_sdk_error_runtime = require("openclaw/plugin-sdk/error-runtime");
let openclaw_plugin_sdk_channel_inbound = require("openclaw/plugin-sdk/channel-inbound");
let openclaw_plugin_sdk_markdown_table_runtime = require("openclaw/plugin-sdk/markdown-table-runtime");
let openclaw_plugin_sdk_account_helpers = require("openclaw/plugin-sdk/account-helpers");
let openclaw_plugin_sdk_outbound_media = require("openclaw/plugin-sdk/outbound-media");
// extensions/msteams/src/send-context.ts
async function resolveMSTeamsSendContext(params) {
	const accountId = (0, openclaw_plugin_sdk_account_id.normalizeAccountId)(params.accountId ?? require_resolve_allowlist.resolveDefaultMSTeamsAccountId(params.cfg));
	const account = require_resolve_allowlist.resolveMSTeamsAccount({
		cfg: params.cfg,
		accountId
	});
	const msteamsCfg = account.config;
	if (!account.enabled) throw new Error("msteams provider is not enabled");
	if (account.tokenStatus === "configured_unavailable") throw new Error("msteams credential file is configured but unavailable");
	if (!account.configured) throw new Error("msteams credentials not configured");
	const creds = require_token_config.resolveMSTeamsCredentials(msteamsCfg, {
		allowEnvFallback: accountId === openclaw_plugin_sdk_account_id.DEFAULT_ACCOUNT_ID,
		pathPrefix: require_resolve_allowlist.resolveMSTeamsAccountConfigPath(params.cfg, accountId)
	});
	if (!creds) throw new Error("msteams credentials not configured");
	const store = require_conversation_store_state.createMSTeamsConversationStoreState({ accountId });
	const recipient = (() => {
		const trimmed = params.to.trim();
		const finalize = (type, id) => {
			const normalized = id.trim();
			if (!normalized) throw new Error(`Invalid target value: missing ${type} id`);
			if (type === "conversation") {
				const threadId = require_resolve_allowlist.extractMSTeamsConversationMessageId(normalized);
				const normalizedConversationId = require_resolve_allowlist.normalizeMSTeamsConversationId(normalized);
				const slashIndex = normalizedConversationId.indexOf("/");
				const graphChannelId = slashIndex > 0 ? normalizedConversationId.slice(slashIndex + 1) : void 0;
				return {
					type,
					id: graphChannelId && (graphChannelId.startsWith("19:") || graphChannelId.includes("@thread")) ? graphChannelId : normalizedConversationId,
					...threadId ? { threadId } : {}
				};
			}
			return {
				type,
				id: normalized
			};
		};
		if (trimmed.startsWith("conversation:")) return finalize("conversation", trimmed.slice(13));
		if (trimmed.startsWith("user:")) return finalize("user", trimmed.slice(5));
		if (trimmed.startsWith("19:") || trimmed.includes("@thread")) return finalize("conversation", trimmed);
		return finalize("user", trimmed);
	})();
	const sdkCloudOptions = require_resolve_allowlist.resolveMSTeamsSdkCloudOptions(msteamsCfg);
	const { app } = await require_resolve_allowlist.loadMSTeamsSdkWithAuth(creds, sdkCloudOptions);
	const found = await (async () => {
		if (recipient.type === "conversation") {
			const ref = await store.get(recipient.id);
			return ref ? {
				conversationId: recipient.id,
				ref
			} : null;
		}
		const preferred = await store.findPreferredDmByUserId(recipient.id);
		if (preferred) return {
			conversationId: preferred.conversationId,
			ref: preferred.reference
		};
		const serviceUrl = (sdkCloudOptions.serviceUrl ? [sdkCloudOptions.serviceUrl] : [...(await store.list()).map((entry) => entry.reference.serviceUrl), require_resolve_allowlist.PUBLIC_MSTEAMS_SERVICE_URL]).find((candidate) => {
			try {
				require_resolve_allowlist.validateMSTeamsProactiveServiceUrlBoundary({
					cloud: sdkCloudOptions.cloud,
					conversationId: `user:${recipient.id}`,
					storedServiceUrl: candidate,
					configuredServiceUrl: sdkCloudOptions.serviceUrl
				});
				return true;
			} catch {
				return false;
			}
		});
		if (!serviceUrl) return null;
		const tenantId = creds.tenantId;
		const connectorUrl = require_bot_framework_service_url.normalizeBotFrameworkServiceUrl(serviceUrl);
		const created = await require_conversation_store_state.createMSTeamsPersonalConversation(app, {
			serviceUrl: connectorUrl,
			userId: recipient.id,
			tenantId
		}, { assertDirectAdapterHandoff: params.assertDirectAdapterHandoff });
		const aadObjectId = recipient.id.includes(":") ? void 0 : recipient.id;
		const ref = {
			user: {
				id: recipient.id,
				...aadObjectId ? { aadObjectId } : {}
			},
			agent: { id: `28:${creds.appId}` },
			conversation: {
				id: created.id,
				conversationType: "personal",
				tenantId
			},
			tenantId,
			...aadObjectId ? { aadObjectId } : {},
			channelId: "msteams",
			serviceUrl: connectorUrl
		};
		await store.upsert(created.id, ref);
		return {
			conversationId: created.id,
			ref
		};
	})();
	if (!found) throw new Error(`No conversation reference found for ${recipient.type}:${recipient.id}. The bot must receive a message from this conversation before it can send proactively.`);
	const conversationId = found.conversationId;
	const ref = recipient.threadId ? {
		...found.ref,
		threadId: recipient.threadId
	} : found.ref;
	const log = require_runtime.getMSTeamsRuntime().logging.getChildLogger({ name: "msteams:send" });
	if (ref.serviceUrl && !require_bot_framework_service_url.isAllowedBotFrameworkServiceUrl(ref.serviceUrl)) {
		try {
			await store.remove(conversationId);
		} catch (err) {
			log.warn?.("failed to remove blocked msteams conversation reference", {
				conversationId,
				error: require_channel_setup.formatUnknownError(err)
			});
		}
		throw new Error(`Stored Microsoft Teams conversation reference has blocked serviceUrl host: ${require_bot_framework_service_url.describeBotFrameworkServiceUrlHost(ref.serviceUrl)}. The bot must receive a new message from this conversation before it can send proactively.`);
	}
	const safeRef = ref.serviceUrl ? {
		...ref,
		serviceUrl: require_bot_framework_service_url.normalizeBotFrameworkServiceUrl(ref.serviceUrl)
	} : ref;
	if (recipient.type === "user") {
		const resolvedType = (0, openclaw_plugin_sdk_string_coerce_runtime.normalizeLowercaseStringOrEmpty)(safeRef.conversation?.conversationType ?? "");
		if (resolvedType && resolvedType !== "personal") throw new Error(`Conversation reference for user:${recipient.id} resolved to a ${resolvedType} conversation (${conversationId}) instead of a personal DM. The bot must receive a DM from this user before it can send proactively.`);
	}
	require_resolve_allowlist.validateMSTeamsProactiveServiceUrlBoundary({
		cloud: sdkCloudOptions.cloud,
		conversationId,
		storedServiceUrl: safeRef.serviceUrl,
		configuredServiceUrl: sdkCloudOptions.serviceUrl
	});
	const tokenProvider = require_resolve_allowlist.createMSTeamsTokenProvider(app);
	const storedConversationType = (0, openclaw_plugin_sdk_string_coerce_runtime.normalizeLowercaseStringOrEmpty)(safeRef.conversation?.conversationType ?? "");
	const conversationType = storedConversationType === "personal" || storedConversationType === "channel" ? storedConversationType : "groupChat";
	const replyTarget = recipient.threadId && conversationType === "channel" ? {
		replyStyle: "thread",
		threadActivityId: recipient.threadId
	} : (() => {
		const threadRootId = safeRef.threadId ?? safeRef.activityId;
		if (conversationType !== "channel" || !threadRootId) return { replyStyle: "top-level" };
		const routeConfig = require_presentation.resolveMSTeamsRouteConfig({
			cfg: msteamsCfg,
			teamId: safeRef.teamId,
			conversationId,
			allowNameMatching: false
		});
		const { replyStyle } = require_presentation.resolveMSTeamsReplyPolicy({
			isDirectMessage: false,
			globalConfig: msteamsCfg,
			teamConfig: routeConfig.teamConfig,
			channelConfig: routeConfig.channelConfig
		});
		return replyStyle === "thread" ? {
			replyStyle,
			threadActivityId: threadRootId
		} : { replyStyle };
	})();
	const mediaMaxBytes = (0, openclaw_plugin_sdk_account_helpers.resolveChannelMediaMaxBytes)({
		cfg: params.cfg,
		resolveChannelLimitMb: () => msteamsCfg.mediaMaxMb
	});
	return {
		accountId,
		conversationId,
		ref: safeRef,
		app,
		log,
		conversationType,
		...replyTarget,
		sdkCloudOptions,
		tokenProvider,
		sharePointSiteId: msteamsCfg.sharePointSiteId,
		mediaMaxBytes
	};
}
// extensions/msteams/src/send.ts
function createMSTeamsSendError(errorPrefix, error) {
	if (error instanceof Error && (error instanceof openclaw_plugin_sdk_error_runtime.PlatformMessageNotDispatchedError || (0, openclaw_plugin_sdk_channel_inbound.isChannelPartialDeliveryError)(error))) return error;
	const classification = require_channel_setup.classifyMSTeamsSendError(error);
	const hint = require_channel_setup.formatMSTeamsSendErrorHint(classification);
	const status = classification.statusCode ? ` (HTTP ${classification.statusCode})` : "";
	return new Error(`${errorPrefix} failed${status}: ${require_channel_setup.formatUnknownError(error)}${hint ? ` (${hint})` : ""}`, { cause: error });
}
function createMSTeamsPartialSendError(error, receipt) {
	return (0, openclaw_plugin_sdk_channel_inbound.createChannelPartialDeliveryError)(error, {
		visibleReplySent: true,
		messageIds: receipt.platformMessageIds,
		receipt
	});
}
async function finishMSTeamsSend(result, settle) {
	try {
		await settle();
	} catch (error) {
		throw createMSTeamsPartialSendError(error, result.receipt);
	}
	return result;
}
function createMSTeamsSendReceipt(params) {
	const receipt = (0, openclaw_plugin_sdk_channel_outbound.createMessageReceiptFromOutboundResults)({
		kind: params.kind,
		results: params.platformMessageIds.map((messageId) => ({
			channel: "msteams",
			messageId,
			conversationId: params.conversationId
		}))
	});
	if (params.kinds) for (const [index, part] of receipt.parts.entries()) part.kind = params.kinds[index] ?? params.kind;
	return receipt;
}
function createMSTeamsSendResult(params) {
	const platformMessageId = params.messageId.trim();
	return {
		messageId: params.messageId,
		conversationId: params.conversationId,
		receipt: createMSTeamsSendReceipt({
			conversationId: params.conversationId,
			platformMessageIds: platformMessageId && platformMessageId !== "unknown" ? [platformMessageId] : [],
			kind: params.kind
		}),
		...params.pendingUploadId ? { pendingUploadId: params.pendingUploadId } : {}
	};
}
function resolveMSTeamsMarkdownTableMode(cfg, accountId) {
	return (0, openclaw_plugin_sdk_markdown_table_runtime.resolveMarkdownTableMode)({
		cfg: {
			...cfg,
			channels: {
				...cfg.channels,
				msteams: require_resolve_allowlist.resolveMSTeamsAccountConfig(cfg, accountId)
			}
		},
		channel: "msteams"
	});
}
/** Proactive delivery requires a conversation reference captured from an earlier inbound turn. */
async function sendMessageMSTeams(params) {
	require_resolve_allowlist.assertMSTeamsSendHandoff(params);
	const { cfg, accountId, to, text, mediaUrl, filename, mediaAccess, mediaLocalRoots, mediaReadFile } = params;
	const tableMode = resolveMSTeamsMarkdownTableMode(cfg, accountId);
	const messageText = require_conversation_store_state.formatMSTeamsMarkdown(text ?? "", tableMode);
	const ctx = await resolveMSTeamsSendContext({
		cfg,
		accountId,
		to,
		assertDirectAdapterHandoff: params.assertDirectAdapterHandoff
	});
	const { conversationId, conversationType, tokenProvider, sharePointSiteId } = ctx;
	if (mediaUrl) {
		const mediaMaxBytes = ctx.mediaMaxBytes ?? 104857600;
		const media = await (0, openclaw_plugin_sdk_outbound_media.loadOutboundMediaFromUrl)(mediaUrl, {
			maxBytes: mediaMaxBytes,
			mediaAccess,
			mediaLocalRoots,
			mediaReadFile
		});
		const isImage = media.contentType?.startsWith("image/") ?? false;
		const fallbackFileName = await require_conversation_store_state.extractFilename(mediaUrl);
		const fileName = filename?.trim() || media.fileName || fallbackFileName;
		if (require_conversation_store_state.requiresFileConsent({
			conversationType,
			contentType: media.contentType,
			bufferSize: media.buffer.length
		})) {
			require_resolve_allowlist.assertMSTeamsSendHandoff(params);
			const { activity, uploadId } = await require_conversation_store_state.prepareFileConsentActivityFs({
				media: {
					buffer: media.buffer,
					filename: fileName,
					contentType: media.contentType
				},
				conversationId,
				description: messageText || void 0
			});
			const messageId = await sendProactiveActivity({
				ctx,
				activity,
				errorPrefix: "msteams consent card send",
				assertDirectAdapterHandoff: params.assertDirectAdapterHandoff,
				onPlatformSendDispatch: params.onPlatformSendDispatch
			});
			const result = createMSTeamsSendResult({
				messageId,
				conversationId,
				kind: "card",
				pendingUploadId: uploadId
			});
			return finishMSTeamsSend(result, async () => {
				require_conversation_store_state.setPendingUploadActivityId(uploadId, messageId);
				try {
					await params.onDeliveryResult?.(result);
				} finally {
					await require_conversation_store_state.setPendingUploadActivityIdFs(uploadId, messageId);
				}
			});
		}
		if (conversationType === "personal" || isImage && !sharePointSiteId) {
			const base64 = media.buffer.toString("base64");
			return sendTextWithMedia(ctx, messageText, `data:${media.contentType};base64,${base64}`, params);
		}
		try {
			const siteId = await require_conversation_store_state.resolveMSTeamsSharePointSiteId({
				siteId: sharePointSiteId,
				accountId: ctx.accountId,
				app: ctx.app,
				conversationRef: ctx.ref,
				tokenProvider,
				serviceUrlBoundary: ctx.sdkCloudOptions,
				assertDirectAdapterHandoff: params.assertDirectAdapterHandoff
			});
			const uploaded = await require_conversation_store_state.uploadAndShareSharePoint({
				assertDirectAdapterHandoff: params.assertDirectAdapterHandoff,
				buffer: media.buffer,
				filename: fileName,
				contentType: media.contentType,
				tokenProvider,
				siteId,
				chatId: conversationId,
				usePerUserSharing: conversationType === "groupChat"
			});
			const driveItem = await require_conversation_store_state.getDriveItemProperties({
				assertDirectAdapterHandoff: params.assertDirectAdapterHandoff,
				siteId,
				itemId: uploaded.itemId,
				tokenProvider
			});
			const fileCardAttachment = require_conversation_store_state.buildTeamsFileInfoCard(driveItem);
			const result = createMSTeamsSendResult({
				messageId: await sendProactiveActivityRaw({
					ctx,
					activity: {
						...require_conversation_store_state.buildMSTeamsMessageActivity(messageText || void 0),
						attachments: [fileCardAttachment]
					},
					assertDirectAdapterHandoff: params.assertDirectAdapterHandoff,
					onPlatformSendDispatch: params.onPlatformSendDispatch
				}),
				conversationId,
				kind: "media"
			});
			return await finishMSTeamsSend(result, async () => {
				await params.onDeliveryResult?.(result);
			});
		} catch (err) {
			throw createMSTeamsSendError("msteams file send", err);
		}
	}
	return sendTextWithMedia(ctx, messageText, void 0, params);
}
async function sendTextWithMedia(ctx, text, mediaUrl, options) {
	const { app, conversationId, ref, log, tokenProvider, sharePointSiteId, mediaMaxBytes, replyStyle } = ctx;
	const messages = text && mediaUrl ? [{ text }, { mediaUrl }] : [{
		text: text || void 0,
		mediaUrl
	}];
	let platformMessageIds;
	const acceptedIds = [];
	const acceptedKinds = [];
	try {
		platformMessageIds = await require_conversation_store_state.sendMSTeamsMessages({
			accountId: ctx.accountId,
			assertDirectAdapterHandoff: options.assertDirectAdapterHandoff,
			onPlatformSendDispatch: options.onPlatformSendDispatch,
			onMessageSent: async (messageId, messageIndex) => {
				const kind = messages[messageIndex]?.mediaUrl ? "media" : "text";
				acceptedIds.push(messageId);
				acceptedKinds.push(kind);
				await options.onDeliveryResult?.(createMSTeamsSendResult({
					conversationId,
					messageId,
					kind
				}));
			},
			replyStyle,
			app,
			conversationRef: ref,
			messages,
			onRetry: (event) => {
				log.debug?.("retrying send", {
					conversationId,
					...event
				});
			},
			tokenProvider,
			sharePointSiteId,
			mediaMaxBytes,
			serviceUrlBoundary: ctx.sdkCloudOptions
		});
	} catch (err) {
		const error = createMSTeamsSendError("msteams send", err);
		if (acceptedIds.length > 0) throw createMSTeamsPartialSendError(error, createMSTeamsSendReceipt({
			conversationId,
			platformMessageIds: acceptedIds,
			kind: mediaUrl ? "media" : "text",
			kinds: acceptedKinds
		}));
		throw error;
	}
	return {
		messageId: platformMessageIds[0] ?? "unknown",
		conversationId,
		receipt: createMSTeamsSendReceipt({
			conversationId,
			platformMessageIds,
			kind: mediaUrl ? "media" : "text",
			...text && mediaUrl ? { kinds: ["text", "media"] } : {}
		})
	};
}
async function sendProactiveActivityRaw({ ctx, activity, assertDirectAdapterHandoff, onPlatformSendDispatch }) {
	const baseRef = require_conversation_store_state.buildConversationReference(ctx.ref);
	const response = await require_conversation_store_state.sendMSTeamsActivityWithReference(ctx.app, baseRef, activity, {
		accountId: ctx.accountId,
		assertDirectAdapterHandoff,
		onPlatformSendDispatch,
		...ctx.threadActivityId ? { threadActivityId: ctx.threadActivityId } : {},
		serviceUrlBoundary: ctx.sdkCloudOptions
	});
	return require_conversation_store_state.extractMessageId(response) ?? "unknown";
}
async function sendProactiveActivity(params) {
	try {
		return await sendProactiveActivityRaw(params);
	} catch (err) {
		throw createMSTeamsSendError(params.errorPrefix, err);
	}
}
async function sendPollMSTeams(params) {
	require_resolve_allowlist.assertMSTeamsSendHandoff(params);
	const { cfg, accountId, to, question, options, maxSelections } = params;
	const ctx = await resolveMSTeamsSendContext({
		cfg,
		accountId,
		to,
		assertDirectAdapterHandoff: params.assertDirectAdapterHandoff
	});
	const { conversationId } = ctx;
	const pollCard = require_conversation_store_state.buildMSTeamsPollCard({
		question,
		options,
		maxSelections
	});
	const activity = require_conversation_store_state.buildMSTeamsAdaptiveCardActivity(pollCard.card);
	const pollStore = require_conversation_store_state.createMSTeamsPollStoreState({ accountId: ctx.accountId });
	require_resolve_allowlist.assertMSTeamsSendHandoff(params);
	await pollStore.createPoll({
		id: pollCard.pollId,
		question,
		options,
		maxSelections: maxSelections ?? 1,
		createdAt: (/* @__PURE__ */ new Date()).toISOString(),
		conversationId
	}, { pendingPublication: true });
	let messageId;
	try {
		messageId = await sendProactiveActivityRaw({
			ctx,
			activity,
			assertDirectAdapterHandoff: params.assertDirectAdapterHandoff,
			onPlatformSendDispatch: params.onPlatformSendDispatch
		});
	} catch (error) {
		const { kind } = require_channel_setup.classifyMSTeamsSendError(error);
		if (error instanceof openclaw_plugin_sdk_error_runtime.PlatformMessageNotDispatchedError || kind === "auth" || kind === "permanent" || kind === "replay-safe") await pollStore.discardPoll(pollCard.pollId);
		throw createMSTeamsSendError("msteams poll send", error);
	}
	await finishMSTeamsSend(createMSTeamsSendResult({
		conversationId,
		messageId,
		kind: "poll"
	}), () => pollStore.setPollMessageId(pollCard.pollId, messageId));
	return {
		pollId: pollCard.pollId,
		messageId,
		conversationId
	};
}
async function sendAdaptiveCardMSTeams(params) {
	require_resolve_allowlist.assertMSTeamsSendHandoff(params);
	const { cfg, accountId, to, card } = params;
	const ctx = await resolveMSTeamsSendContext({
		cfg,
		accountId,
		to,
		assertDirectAdapterHandoff: params.assertDirectAdapterHandoff
	});
	const { conversationId } = ctx;
	const result = createMSTeamsSendResult({
		messageId: await sendProactiveActivity({
			ctx,
			activity: require_conversation_store_state.buildMSTeamsAdaptiveCardActivity(card),
			errorPrefix: "msteams card send",
			assertDirectAdapterHandoff: params.assertDirectAdapterHandoff,
			onPlatformSendDispatch: params.onPlatformSendDispatch
		}),
		conversationId,
		kind: "card"
	});
	return finishMSTeamsSend(result, async () => {
		await params.onDeliveryResult?.(result);
	});
}
async function editMessageMSTeams(params) {
	return mutateMSTeamsMessageActivity({
		...params,
		activity: {
			...require_conversation_store_state.buildMSTeamsMessageActivity(require_conversation_store_state.formatMSTeamsMarkdown(params.text, resolveMSTeamsMarkdownTableMode(params.cfg, params.accountId))),
			id: params.activityId
		}
	});
}
async function editAdaptiveCardMSTeams(params) {
	return mutateMSTeamsMessageActivity({
		...params,
		activity: {
			...require_conversation_store_state.buildMSTeamsAdaptiveCardActivity(params.card),
			id: params.activityId
		}
	});
}
async function deleteMessageMSTeams(params) {
	return mutateMSTeamsMessageActivity(params);
}
async function mutateMSTeamsMessageActivity(params) {
	const { cfg, accountId, to, activityId, activity } = params;
	const { app, conversationId, ref, sdkCloudOptions } = await resolveMSTeamsSendContext({
		cfg,
		accountId,
		to
	});
	const operation = activity ? "edit" : "delete";
	try {
		const baseRef = require_conversation_store_state.buildConversationReference(ref);
		const options = { serviceUrlBoundary: sdkCloudOptions };
		if (activity) await require_conversation_store_state.updateMSTeamsActivityWithReference(app, baseRef, activityId, activity, options);
		else await require_conversation_store_state.deleteMSTeamsActivityWithReference(app, baseRef, activityId, options);
	} catch (err) {
		throw createMSTeamsSendError(`msteams ${operation}`, err);
	}
	return { conversationId };
}
Object.defineProperty(exports, "deleteMessageMSTeams", {
	enumerable: true,
	get: function() {
		return deleteMessageMSTeams;
	}
});
Object.defineProperty(exports, "editAdaptiveCardMSTeams", {
	enumerable: true,
	get: function() {
		return editAdaptiveCardMSTeams;
	}
});
Object.defineProperty(exports, "editMessageMSTeams", {
	enumerable: true,
	get: function() {
		return editMessageMSTeams;
	}
});
Object.defineProperty(exports, "sendAdaptiveCardMSTeams", {
	enumerable: true,
	get: function() {
		return sendAdaptiveCardMSTeams;
	}
});
Object.defineProperty(exports, "sendMessageMSTeams", {
	enumerable: true,
	get: function() {
		return sendMessageMSTeams;
	}
});
Object.defineProperty(exports, "sendPollMSTeams", {
	enumerable: true,
	get: function() {
		return sendPollMSTeams;
	}
});
