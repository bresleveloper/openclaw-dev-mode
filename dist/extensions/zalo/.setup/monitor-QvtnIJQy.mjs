import { a as getUpdates, c as sendMessage, d as ZALO_OUTBOUND_MEDIA_TTL_MS, i as deleteWebhook, l as sendPhoto, n as resolveZaloProxyFetch, o as getWebhookInfo, r as ZaloApiError, s as sendChatAction, u as setWebhook } from "./channel.runtime-P-ISgbwW.mjs";
import { n as zaloIngressIdentity, t as resolveZaloRuntimeGroupPolicy } from "./group-access-D7uYbM2I.mjs";
import { t as getZaloRuntime } from "./runtime-DPa2Wy0g.mjs";
import { n as formatZaloTarget } from "./channel-BvD3-jK0.mjs";
import { createMessageReceiptFromOutboundResults } from "openclaw/plugin-sdk/channel-outbound";
import { deliverTextOrMediaReply, resolveSendableOutboundReplyParts } from "openclaw/plugin-sdk/reply-payload";
import { normalizeOptionalString, normalizeStringEntries } from "openclaw/plugin-sdk/string-coerce-runtime";
import { resolveAgentRoute } from "openclaw/plugin-sdk/routing";
import { resolveDefaultGroupPolicy, warnMissingProviderGroupPolicyFallbackOnce } from "openclaw/plugin-sdk/runtime-group-policy";
import { resolveExpiresAtMsFromDurationMs } from "openclaw/plugin-sdk/number-runtime";
import { logTypingFailure } from "openclaw/plugin-sdk/channel-feedback";
import { createChannelInboundEnvelopeBuilderAsync, createChannelPartialDeliveryError, formatInboundMediaUnavailableText } from "openclaw/plugin-sdk/channel-inbound";
import { createChannelPairingController } from "openclaw/plugin-sdk/channel-pairing";
import { isAbortRequestText } from "openclaw/plugin-sdk/command-primitives-runtime";
import { channelReadyPatch } from "openclaw/plugin-sdk/gateway-runtime";
import { createHostedOutboundMediaStore, resolveOutboundMediaAccessForConfig } from "openclaw/plugin-sdk/outbound-media";
import { sleepWithAbort, waitForAbortSignal } from "openclaw/plugin-sdk/runtime-env";
import { registerPluginHttpRoute, resolveWebhookPath } from "openclaw/plugin-sdk/webhook-ingress";
import { safeEqualSecret } from "openclaw/plugin-sdk/security-runtime";
// extensions/zalo/src/outbound-media.ts
const ZALO_OUTBOUND_MEDIA_SEGMENT = "media";
const ZALO_OUTBOUND_MEDIA_PREFIX = `/${ZALO_OUTBOUND_MEDIA_SEGMENT}/`;
const ZALO_OUTBOUND_MEDIA_ID_RE = /^[a-f0-9]{24}$/;
const ZALO_OUTBOUND_MEDIA_NAMESPACE = "hosted-outbound-media";
const ZALO_OUTBOUND_MEDIA_CHUNKS_NAMESPACE = "hosted-outbound-media-chunks";
const ZALO_OUTBOUND_MEDIA_MAX_ENTRIES = 64;
const ZALO_OUTBOUND_MEDIA_MAX_CHUNK_ROWS = ZALO_OUTBOUND_MEDIA_MAX_ENTRIES * 256;
let hostedZaloMediaStore;
let hostedZaloMediaRuntime;
function getHostedZaloMediaStore() {
	const runtime = getZaloRuntime();
	if (hostedZaloMediaStore && hostedZaloMediaRuntime === runtime) return hostedZaloMediaStore;
	hostedZaloMediaStore = createHostedOutboundMediaStore({
		metadataStore: runtime.state.openKeyedStore({
			namespace: ZALO_OUTBOUND_MEDIA_NAMESPACE,
			maxEntries: 80
		}),
		chunkStore: runtime.state.openKeyedStore({
			namespace: ZALO_OUTBOUND_MEDIA_CHUNKS_NAMESPACE,
			maxEntries: ZALO_OUTBOUND_MEDIA_MAX_CHUNK_ROWS
		}),
		ttlMs: ZALO_OUTBOUND_MEDIA_TTL_MS,
		maxEntries: ZALO_OUTBOUND_MEDIA_MAX_ENTRIES,
		maxChunkRows: ZALO_OUTBOUND_MEDIA_MAX_CHUNK_ROWS,
		resolveExpiresAtMs: (ttlMs) => resolveExpiresAtMsFromDurationMs(ttlMs)
	});
	hostedZaloMediaRuntime = runtime;
	return hostedZaloMediaStore;
}
function resolveHostedZaloMediaRoutePrefix(params) {
	const webhookRoutePath = resolveWebhookPath({
		webhookPath: params.webhookPath,
		webhookUrl: params.webhookUrl,
		defaultPath: null
	});
	if (!webhookRoutePath) throw new Error("Zalo webhookPath could not be derived for outbound media hosting");
	return webhookRoutePath === "/" ? `/${ZALO_OUTBOUND_MEDIA_SEGMENT}` : `${webhookRoutePath}/${ZALO_OUTBOUND_MEDIA_SEGMENT}`;
}
async function prepareHostedZaloMediaUrl(params) {
	const routePath = `${resolveHostedZaloMediaRoutePrefix({
		webhookUrl: params.webhookUrl,
		webhookPath: params.webhookPath
	})}/`;
	const publicBaseUrl = new URL(params.webhookUrl).origin;
	return await getHostedZaloMediaStore().prepareUrl({
		mediaUrl: params.mediaUrl,
		routePath,
		publicBaseUrl,
		maxBytes: params.maxBytes,
		mediaAccess: params.mediaAccess,
		...params.proxyUrl ? { proxyUrl: params.proxyUrl } : {}
	});
}
async function tryHandleHostedZaloMediaRequest(req, res) {
	const store = getHostedZaloMediaStore();
	const method = req.method ?? "GET";
	if (method !== "GET" && method !== "HEAD") return false;
	let url;
	try {
		url = new URL(req.url ?? "/", "http://localhost");
	} catch {
		return false;
	}
	const mediaPath = url.pathname;
	const prefixIndex = mediaPath.lastIndexOf(ZALO_OUTBOUND_MEDIA_PREFIX);
	if (prefixIndex < 0) return false;
	const routePath = mediaPath.slice(0, prefixIndex + ZALO_OUTBOUND_MEDIA_PREFIX.length);
	const id = mediaPath.slice(prefixIndex + ZALO_OUTBOUND_MEDIA_PREFIX.length);
	if (!id || !ZALO_OUTBOUND_MEDIA_ID_RE.test(id)) {
		res.statusCode = 404;
		res.end("Not Found");
		return true;
	}
	const now = Date.now();
	const metadata = await store.readMetadata(id, now);
	if (!metadata || metadata.routePath !== routePath) {
		res.statusCode = 404;
		res.end("Not Found");
		return true;
	}
	const token = url.searchParams.get("token");
	if (!safeEqualSecret(token, metadata.token)) {
		res.statusCode = 401;
		res.end("Unauthorized");
		return true;
	}
	let servedMetadata = metadata;
	let body;
	if (method === "GET") {
		const entry = await store.read(id, now);
		if (!entry || entry.metadata.routePath !== routePath || !safeEqualSecret(token, entry.metadata.token)) {
			res.statusCode = 404;
			res.end("Not Found");
			return true;
		}
		servedMetadata = entry.metadata;
		body = entry.buffer;
	}
	if (servedMetadata.contentType) res.setHeader("Content-Type", servedMetadata.contentType);
	res.setHeader("Cache-Control", "no-store");
	res.setHeader("X-Content-Type-Options", "nosniff");
	res.setHeader("Content-Length", String(servedMetadata.byteLength));
	res.statusCode = 200;
	res.end(body);
	if (method === "HEAD") return true;
	await store.delete(id);
	return true;
}
// extensions/zalo/src/monitor.ts
const ZALO_MEDIA_READ_IDLE_TIMEOUT_MS = 3e4;
const ZALO_MEDIA_RESPONSE_HEADER_TIMEOUT_MS = 12e4;
const ZALO_TEXT_LIMIT = 2e3;
const DEFAULT_MEDIA_MAX_MB = 5;
const WEBHOOK_CLEANUP_TIMEOUT_MS = 5e3;
const ZALO_TYPING_TIMEOUT_MS = 5e3;
const UNIX_MILLISECONDS_THRESHOLD = 0xe8d4a51000;
function resolveZaloTimestampMs(date) {
	if (!date) return;
	return date >= UNIX_MILLISECONDS_THRESHOLD ? date : date * 1e3;
}
function formatZaloError(error) {
	if (error instanceof Error) return error.stack ?? `${error.name}: ${error.message}`;
	return String(error);
}
function describeWebhookTarget(rawUrl) {
	try {
		const parsed = new URL(rawUrl);
		return `${parsed.origin}${parsed.pathname}`;
	} catch {
		return rawUrl;
	}
}
function logVerbose(core, runtime, message) {
	if (core.logging.shouldLogVerbose()) runtime.log?.(`[zalo] ${message}`);
}
function withZaloRouteFallback(handle) {
	return async (req, res) => {
		if (!await handle(req, res) && !res.headersSent) {
			res.statusCode = 404;
			res.setHeader("Content-Type", "text/plain; charset=utf-8");
			res.end("Not Found");
		}
	};
}
async function processUpdate(params) {
	const { update, ...sharedContext } = params;
	const { account, core, runtime } = sharedContext;
	const { event_name, message } = update;
	if (!message) return;
	switch (event_name) {
		case "message.text.received":
		case "message.unsupported.received":
			if (message.text?.trim()) await processMessageWithPipeline({
				message,
				text: message.text,
				...sharedContext
			});
			else if (event_name === "message.unsupported.received") runtime.log?.(`[${account.accountId}] Zalo unsupported message has no recoverable text; ask the sender to resend as plain text.`);
			break;
		case "message.image.received":
			await handleImageMessage({
				message,
				...sharedContext
			});
			break;
		case "message.sticker.received": logVerbose(core, runtime, `[${account.accountId}] Received sticker from ${message.from.id}`);
	}
}
async function handleImageMessage(params) {
	const { message, mediaMaxMb, account, core, runtime } = params;
	const { photo_url, caption } = message;
	const authorization = await authorizeZaloMessage({
		...params,
		text: caption,
		mediaKind: "image"
	});
	if (!authorization) return;
	let mediaPath;
	let mediaType;
	if (photo_url) try {
		const maxBytes = mediaMaxMb * 1024 * 1024;
		const saved = await core.channel.media.saveRemoteMedia({
			url: photo_url,
			maxBytes,
			responseHeaderTimeoutMs: ZALO_MEDIA_RESPONSE_HEADER_TIMEOUT_MS,
			readIdleTimeoutMs: ZALO_MEDIA_READ_IDLE_TIMEOUT_MS
		});
		mediaPath = saved.path;
		mediaType = saved.contentType;
	} catch {
		runtime.error?.(`[${account.accountId}] Failed to download Zalo image`);
	}
	const agentBody = mediaPath ? authorization.rawBody : formatInboundMediaUnavailableText({
		body: authorization.rawBody,
		notice: "[zalo image attachment unavailable]"
	});
	await processMessageWithPipeline({
		...params,
		authorization,
		agentBody,
		mediaKind: "image",
		text: caption,
		mediaPath,
		mediaType
	});
}
async function authorizeZaloMessage(params) {
	const { message, account, config, runtime, core, text, token, statusSink, fetcher } = params;
	const pairing = createChannelPairingController({
		core,
		channel: "zalo",
		accountId: account.accountId
	});
	const { from, chat } = message;
	const isGroup = chat.chat_type === "GROUP";
	const chatId = chat.id;
	const senderId = from.id;
	const senderName = from.display_name ?? from.name;
	const dmPolicy = account.config.dmPolicy ?? "pairing";
	const defaultGroupPolicy = resolveDefaultGroupPolicy(config);
	const rawBody = text?.trim() ?? "";
	const { groupPolicy, providerMissingFallbackApplied } = resolveZaloRuntimeGroupPolicy({
		providerConfigPresent: config.channels?.zalo !== void 0,
		groupPolicy: account.config.groupPolicy,
		defaultGroupPolicy
	});
	const shouldComputeAuth = core.channel.commands.shouldComputeCommandAuthorized(rawBody, config);
	const resolveChannelIngress = async (contextBinding) => await core.channel.inbound.ingress.resolveStable({
		channelId: "zalo",
		accountId: account.accountId,
		identity: zaloIngressIdentity,
		cfg: config,
		readStoreAllowFrom: async () => await pairing.readAllowFromStore(),
		subject: { stableId: senderId },
		conversation: {
			kind: isGroup ? "group" : "direct",
			id: chatId
		},
		contextBinding,
		providerMissingFallbackApplied,
		dmPolicy,
		groupPolicy,
		policy: { groupAllowFromFallbackToAllowFrom: true },
		allowFrom: normalizeStringEntries(account.config.allowFrom),
		groupAllowFrom: normalizeStringEntries(account.config.groupAllowFrom),
		command: shouldComputeAuth ? {} : void 0
	});
	const senderAccess = (await resolveChannelIngress()).senderAccess;
	if (isGroup) {
		warnMissingProviderGroupPolicyFallbackOnce({
			providerMissingFallbackApplied: senderAccess.providerMissingFallbackApplied,
			providerKey: "zalo",
			accountId: account.accountId,
			log: (messageValue) => logVerbose(core, runtime, messageValue)
		});
		if (!senderAccess.allowed) {
			if (senderAccess.reasonCode === "group_policy_disabled") logVerbose(core, runtime, `zalo: drop group ${chatId} (groupPolicy=disabled)`);
			else if (senderAccess.reasonCode === "group_policy_empty_allowlist") logVerbose(core, runtime, `zalo: drop group ${chatId} (groupPolicy=allowlist, no groupAllowFrom)`);
			else if (senderAccess.reasonCode === "group_policy_not_allowlisted") logVerbose(core, runtime, `zalo: drop group sender ${senderId} (groupPolicy=allowlist)`);
			return;
		}
	}
	if (!isGroup && senderAccess.decision === "block" && senderAccess.reasonCode === "dm_policy_disabled") {
		logVerbose(core, runtime, `Blocked zalo DM from ${senderId} (dmPolicy=disabled)`);
		return;
	}
	if (!isGroup && senderAccess.decision !== "allow") {
		if (dmPolicy === "pairing") await pairing.issueChallenge({
			senderId,
			senderIdLine: `Your Zalo user id: ${senderId}`,
			meta: { name: senderName },
			onCreated: () => {
				logVerbose(core, runtime, `zalo pairing request sender=${senderId}`);
			},
			sendPairingReply: async (textLocal) => {
				await sendMessage(token, {
					chat_id: chatId,
					text: textLocal
				}, fetcher);
				statusSink?.({ lastOutboundAt: Date.now() });
			},
			onReplyError: (err) => {
				logVerbose(core, runtime, `zalo pairing reply failed for ${senderId}: ${String(err)}`);
			}
		});
		else logVerbose(core, runtime, `Blocked unauthorized zalo sender ${senderId} (dmPolicy=${dmPolicy})`);
		return;
	}
	return {
		resolveChannelIngress,
		chatId,
		isGroup,
		rawBody,
		senderId,
		senderName
	};
}
async function processMessageWithPipeline(params) {
	const { message, token, account, config, runtime, core, mediaPath, mediaKind, mediaType, statusSink, fetcher, agentBody: agentBodyOverride, authorization: authorizationOverride } = params;
	const { message_id, date } = message;
	const authorization = authorizationOverride ?? await authorizeZaloMessage(params);
	if (!authorization) return;
	const { isGroup, chatId, senderId, senderName, rawBody } = authorization;
	const agentBody = agentBodyOverride ?? rawBody;
	const chatKind = isGroup ? "group" : "direct";
	const replyTo = formatZaloTarget(chatKind, chatId);
	const route = resolveAgentRoute({
		cfg: config,
		channel: "zalo",
		accountId: account.accountId,
		peer: {
			kind: chatKind,
			id: chatId
		}
	});
	const channelIngress = await authorization.resolveChannelIngress({
		agentId: route.agentId,
		sessionKey: route.sessionKey,
		messageId: message_id,
		inboundEventKind: "user_request"
	});
	if (!channelIngress.senderAccess.allowed) {
		logVerbose(core, runtime, `zalo: authorization changed before dispatch for ${senderId}`);
		return;
	}
	const commandAuthorized = channelIngress.commandAccess.requested ? channelIngress.commandAccess.authorized : void 0;
	if (isGroup && core.channel.commands.isControlCommandMessage(rawBody, config) && commandAuthorized !== true) {
		logVerbose(core, runtime, `zalo: drop control command from unauthorized sender ${senderId}`);
		return;
	}
	const fromLabel = isGroup ? `group:${chatId}` : senderName || `user:${senderId}`;
	const timestamp = resolveZaloTimestampMs(date);
	const body = (await createChannelInboundEnvelopeBuilderAsync({
		cfg: config,
		route
	}))({
		channel: "Zalo",
		from: fromLabel,
		timestamp,
		body: agentBody
	});
	const ctxPayload = core.channel.inbound.buildContext({
		channelIngress,
		channel: "zalo",
		accountId: route.accountId,
		messageId: message_id,
		timestamp,
		from: isGroup ? replyTo : formatZaloTarget("direct", senderId),
		sender: {
			id: senderId,
			name: senderName || void 0
		},
		conversation: {
			kind: chatKind,
			id: chatId,
			label: fromLabel
		},
		route: {
			agentId: route.agentId,
			dmScope: route.dmScope,
			accountId: route.accountId,
			routeSessionKey: route.sessionKey
		},
		reply: { to: replyTo },
		message: {
			body,
			bodyForAgent: agentBody,
			rawBody,
			commandBody: rawBody
		},
		media: mediaKind || mediaPath || mediaType ? [{
			path: mediaPath,
			url: mediaPath,
			contentType: mediaType,
			kind: mediaKind ?? void 0
		}] : void 0,
		extra: {
			CommandAuthorized: commandAuthorized,
			GroupSubject: void 0
		}
	});
	const tableMode = core.channel.text.resolveMarkdownTableMode({
		cfg: config,
		channel: "zalo",
		accountId: account.accountId
	});
	await core.channel.inbound.dispatch({
		cfg: config,
		channel: "zalo",
		accountId: account.accountId,
		route: {
			agentId: route.agentId,
			dmScope: route.dmScope,
			sessionKey: route.sessionKey
		},
		ctxPayload,
		delivery: {
			preparePayload: (payload) => {
				if (!payload.text) return payload;
				return {
					...payload,
					text: core.channel.text.convertMarkdownTables(payload.text, tableMode)
				};
			},
			durable: (payload, info) => {
				if (info.kind !== "final") return false;
				const reply = resolveSendableOutboundReplyParts(payload);
				if (reply.hasMedia || !reply.hasText) return false;
				return { to: replyTo };
			},
			deliver: async (payload) => {
				const { webhookUrl, webhookPath, canHostMedia } = params;
				const proxyUrl = account.config.proxy;
				const mediaMaxBytes = params.mediaMaxMb * 1024 * 1024;
				const accountId = account.accountId;
				const reply = resolveSendableOutboundReplyParts(payload);
				const chunkMode = core.channel.text.resolveChunkMode(config, "zalo", accountId);
				const acceptedMessageIds = [];
				let visibleReplySent = false;
				const recordAcceptedSend = (result) => {
					const messageId = result.result?.message_id;
					if (messageId) acceptedMessageIds.push(messageId);
					visibleReplySent = true;
					statusSink?.({ lastOutboundAt: Date.now() });
				};
				try {
					await deliverTextOrMediaReply({
						payload,
						text: reply.text,
						chunkText: (value) => core.channel.text.chunkMarkdownTextWithMode(value, ZALO_TEXT_LIMIT, chunkMode),
						sendText: async (chunk) => {
							recordAcceptedSend(await sendMessage(token, {
								chat_id: chatId,
								text: chunk
							}, fetcher));
						},
						sendMedia: async ({ mediaUrl, caption }) => {
							const sendableMediaUrl = canHostMedia && webhookUrl && webhookPath ? await prepareHostedZaloMediaUrl({
								mediaUrl,
								webhookUrl,
								webhookPath,
								maxBytes: mediaMaxBytes,
								mediaAccess: resolveOutboundMediaAccessForConfig(config),
								proxyUrl
							}) : mediaUrl;
							recordAcceptedSend(await sendPhoto(token, {
								chat_id: chatId,
								photo: sendableMediaUrl,
								caption
							}, fetcher));
						}
					});
				} catch (error) {
					if (!visibleReplySent) throw error;
					const receipt = createMessageReceiptFromOutboundResults({
						results: acceptedMessageIds.map((messageId) => ({
							channel: "zalo",
							messageId
						})),
						kind: reply.hasMedia ? "media" : "text"
					});
					throw createChannelPartialDeliveryError(error, {
						messageIds: acceptedMessageIds,
						receipt,
						visibleReplySent: true
					});
				}
			},
			onDelivered: (_payload, _info, result) => {
				if (result?.visibleReplySent !== false) statusSink?.({ lastOutboundAt: Date.now() });
			},
			onError: (err, info) => {
				runtime.error?.(`[${account.accountId}] Zalo ${info.kind} reply failed: ${String(err)}`);
			}
		},
		replyPipeline: { typing: {
			start: async () => {
				await sendChatAction(token, {
					chat_id: chatId,
					action: "typing"
				}, fetcher, ZALO_TYPING_TIMEOUT_MS);
			},
			onStartError: (err) => {
				logTypingFailure({
					log: (messageLocal) => logVerbose(core, runtime, messageLocal),
					channel: "zalo",
					action: "start",
					target: chatId,
					error: err
				});
			}
		} },
		record: { onRecordError: (err) => {
			runtime.error?.(`zalo: failed updating session meta: ${String(err)}`);
		} },
		...params.turnAdoptionLifecycle ? { turnAdoptionLifecycle: params.turnAdoptionLifecycle } : {}
	});
}
async function monitorZaloProvider(options) {
	const { token, account, config, runtime, abortSignal, useWebhook, webhookUrl, webhookSecret, webhookPath, statusSink, fetcher: fetcherOverride } = options;
	const core = getZaloRuntime();
	const configuredMediaMaxMb = account.config.mediaMaxMb;
	const effectiveMediaMaxMb = configuredMediaMaxMb !== void 0 && configuredMediaMaxMb > 0 ? configuredMediaMaxMb : DEFAULT_MEDIA_MAX_MB;
	const fetcher = fetcherOverride ?? resolveZaloProxyFetch(account.config.proxy);
	const mode = useWebhook ? "webhook" : "polling";
	const effectiveWebhookUrl = normalizeOptionalString(webhookUrl ?? account.config.webhookUrl);
	const effectiveWebhookPath = effectiveWebhookUrl || webhookPath?.trim() || account.config.webhookPath?.trim() ? resolveWebhookPath({
		webhookPath: webhookPath ?? account.config.webhookPath,
		webhookUrl: effectiveWebhookUrl,
		defaultPath: null
	}) ?? void 0 : void 0;
	const canHostMedia = Boolean(effectiveWebhookUrl && effectiveWebhookPath);
	const hostedMediaRoutePath = canHostMedia && effectiveWebhookUrl ? resolveHostedZaloMediaRoutePrefix({
		webhookUrl: effectiveWebhookUrl,
		webhookPath: effectiveWebhookPath
	}) : void 0;
	const stopHandlers = [];
	let stopIngress;
	let cleanupWebhook;
	const stop = () => {
		for (const handler of stopHandlers.splice(0)) handler();
	};
	const stopOnAbort = () => {
		if (!useWebhook) stop();
	};
	if (abortSignal.aborted) {
		stopOnAbort();
		return;
	}
	abortSignal.addEventListener("abort", stopOnAbort, { once: true });
	runtime.log?.(`[${account.accountId}] Zalo provider init mode=${mode} mediaMaxMb=${String(effectiveMediaMaxMb)}`);
	const processingContext = {
		token,
		account,
		config,
		runtime,
		core,
		mediaMaxMb: effectiveMediaMaxMb,
		canHostMedia,
		webhookUrl: effectiveWebhookUrl,
		webhookPath: effectiveWebhookPath,
		statusSink,
		fetcher
	};
	try {
		if (hostedMediaRoutePath) {
			const unregisterHostedMediaRoute = registerPluginHttpRoute({
				auth: "plugin",
				match: "prefix",
				path: hostedMediaRoutePath,
				pluginId: "zalo",
				source: "zalo-hosted-media",
				log: runtime.log,
				reuseExistingSameOwner: true,
				throwOnFailure: true,
				handler: withZaloRouteFallback(tryHandleHostedZaloMediaRequest)
			});
			stopHandlers.push(unregisterHostedMediaRoute);
		}
		const startIngress = async () => {
			const { createZaloWebhookIngress } = (await import("./webhook-spool-D_W9TYld.mjs")).zaloWebhookIngressRuntime;
			const ingress = createZaloWebhookIngress({
				accountId: account.accountId,
				mode,
				runtime,
				deliver: async (update, turnAdoptionLifecycle) => {
					if (useWebhook) statusSink?.({ lastInboundAt: Date.now() });
					await processUpdate({
						...processingContext,
						update,
						turnAdoptionLifecycle
					});
				}
			});
			ingress.start();
			stopIngress = ingress.stop;
			return ingress;
		};
		if (useWebhook) {
			const { registerZaloWebhookTarget, handleZaloWebhookRequest } = (await import("./monitor.webhook-QmKXraCG.mjs")).zaloWebhookRuntime;
			if (!effectiveWebhookUrl || !webhookSecret) throw new Error("Zalo webhookUrl and webhookSecret are required for webhook mode");
			if (!effectiveWebhookUrl.startsWith("https://")) throw new Error("Zalo webhook URL must use HTTPS");
			if (webhookSecret.length < 8 || webhookSecret.length > 256) throw new Error("Zalo webhook secret must be 8-256 characters");
			const path = effectiveWebhookPath;
			if (!path) throw new Error("Zalo webhookPath could not be derived");
			runtime.log?.(`[${account.accountId}] Zalo configuring webhook path=${path} target=${describeWebhookTarget(effectiveWebhookUrl)}`);
			const unregister = registerZaloWebhookTarget({
				account,
				config,
				runtime,
				path,
				secret: webhookSecret,
				acceptWebhook: (await startIngress()).accept
			}, { route: {
				auth: "plugin",
				match: "exact",
				pluginId: "zalo",
				source: "zalo-webhook",
				accountId: account.accountId,
				log: runtime.log,
				throwOnFailure: true,
				handler: withZaloRouteFallback(handleZaloWebhookRequest)
			} });
			stopHandlers.push(unregister);
			await setWebhook(token, {
				url: effectiveWebhookUrl,
				secret_token: webhookSecret
			}, fetcher);
			statusSink?.(channelReadyPatch());
			cleanupWebhook = async () => {
				runtime.log?.(`[${account.accountId}] Zalo stopping; deleting webhook`);
				try {
					await deleteWebhook(token, fetcher, WEBHOOK_CLEANUP_TIMEOUT_MS);
					runtime.log?.(`[${account.accountId}] Zalo webhook deleted`);
				} catch (err) {
					const detail = err instanceof Error && err.name === "AbortError" ? `timed out after ${String(WEBHOOK_CLEANUP_TIMEOUT_MS)}ms` : formatZaloError(err);
					runtime.error?.(`[${account.accountId}] Zalo webhook delete failed: ${detail}`);
				}
			};
			runtime.log?.(`[${account.accountId}] Zalo webhook registered path=${path}`);
			await waitForAbortSignal(abortSignal);
			return;
		}
		runtime.log?.(`[${account.accountId}] Zalo polling mode: clearing webhook before startup`);
		try {
			const currentWebhookUrl = normalizeOptionalString((await getWebhookInfo(token, fetcher)).result?.url);
			if (!currentWebhookUrl) runtime.log?.(`[${account.accountId}] Zalo polling mode ready (no webhook configured)`);
			else {
				runtime.log?.(`[${account.accountId}] Zalo polling mode disabling existing webhook ${describeWebhookTarget(currentWebhookUrl)}`);
				await deleteWebhook(token, fetcher);
				runtime.log?.(`[${account.accountId}] Zalo polling mode ready (webhook disabled)`);
			}
		} catch (err) {
			if (err instanceof ZaloApiError && err.errorCode === 404) runtime.log?.(`[${account.accountId}] Zalo polling mode webhook inspection unavailable; continuing without webhook cleanup`);
			else runtime.error?.(`[${account.accountId}] Zalo polling startup could not clear webhook: ${formatZaloError(err)}`);
		}
		const ingress = await startIngress();
		let lastReceipt = 0;
		const pollTimeout = 30;
		runtime.log?.(`[${account.accountId}] Zalo polling loop started timeout=${String(pollTimeout)}s`);
		const poll = async () => {
			if (abortSignal.aborted) return;
			try {
				const response = await getUpdates(token, {
					timeout: pollTimeout,
					signal: abortSignal
				}, fetcher);
				if (abortSignal.aborted) return;
				if (response.ok) statusSink?.(channelReadyPatch());
				if (response.ok && response.result) {
					statusSink?.({ lastInboundAt: Date.now() });
					const update = response.result;
					if ((update.event_name === "message.text.received" || update.event_name === "message.unsupported.received") && isAbortRequestText(update.message?.text)) await ingress.dispatchDirect(() => processUpdate({
						...processingContext,
						update
					}));
					else if (update.message) {
						lastReceipt = Math.max(Date.now(), lastReceipt + 1);
						await ingress.accept(JSON.stringify(update), lastReceipt);
					}
				}
			} catch (err) {
				if (!(err instanceof ZaloApiError && err.isPollingTimeout) && !abortSignal.aborted) {
					const error = formatZaloError(err);
					runtime.error?.(`[${account.accountId}] Zalo polling error: ${error}`);
					statusSink?.({
						connected: false,
						lifecycle: "recovering",
						lastError: error
					});
					await sleepWithAbort(5e3, abortSignal).catch(() => void 0);
				}
			}
			if (!abortSignal.aborted) setImmediate(() => {
				poll();
			});
		};
		poll();
		await waitForAbortSignal(abortSignal);
	} catch (err) {
		const error = formatZaloError(err);
		runtime.error?.(`[${account.accountId}] Zalo provider startup failed mode=${mode}: ${error}`);
		statusSink?.({
			connected: false,
			lifecycle: "recovering",
			lastError: error
		});
		throw err;
	} finally {
		abortSignal.removeEventListener("abort", stopOnAbort);
		await cleanupWebhook?.();
		stop();
		await stopIngress?.();
		runtime.log?.(`[${account.accountId}] Zalo provider stopped mode=${mode}`);
	}
}
export { monitorZaloProvider };
