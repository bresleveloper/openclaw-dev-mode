import { a as writeQrDataUrlToTempFile, c as resolveDefaultZalouserAccountId, i as zalouserSetupContract, l as resolveZalouserAccountSync, n as createZalouserSetupWizardProxy, o as checkZcaAuthenticated, s as listZalouserAccountIds, t as createZalouserPluginBase } from "./shared-BqkJKkva.mjs";
import { t as getZalouserRuntime } from "./runtime-DAny-gS9.mjs";
import { t as resolveZalouserDmSessionScope } from "./session-scope-6Av6wh6a.mjs";
import { normalizeLowercaseStringOrEmpty, normalizeOptionalStringifiedId, uniqueStrings } from "openclaw/plugin-sdk/string-coerce-runtime";
import { DEFAULT_ACCOUNT_ID, normalizeAccountId } from "openclaw/plugin-sdk/account-id";
import { createScopedDmSecurityResolver } from "openclaw/plugin-sdk/channel-config-helpers";
import { createChatChannelPlugin } from "openclaw/plugin-sdk/channel-core";
import { createAccountStatusSink, defineChannelMessageAdapter } from "openclaw/plugin-sdk/channel-outbound";
import { createPairingPrefixStripper } from "openclaw/plugin-sdk/channel-pairing";
import { resolveScopeRequireMention, resolveScopeToolsPolicy } from "openclaw/plugin-sdk/channel-policy";
import { createEmptyChannelResult } from "openclaw/plugin-sdk/channel-send-result";
import { createStaticReplyToModeResolver } from "openclaw/plugin-sdk/conversation-runtime";
import { isDangerousNameMatchingEnabled } from "openclaw/plugin-sdk/dangerous-name-runtime";
import { formatErrorMessage, toStringifiedError } from "openclaw/plugin-sdk/error-runtime";
import { buildPassiveProbedChannelStatusSummary } from "openclaw/plugin-sdk/extension-shared";
import { createLazyRuntimeModule } from "openclaw/plugin-sdk/lazy-runtime";
import { isNumericTargetId, sendPayloadWithChunkedTextAndMedia } from "openclaw/plugin-sdk/reply-payload";
import { createComputedAccountStatusAdapter, createDefaultChannelRuntimeState, standardDmPolicyOpenIssue, standardNotConfiguredIssue } from "openclaw/plugin-sdk/status-helpers";
import { chunkTextForOutbound, sanitizeAssistantVisibleText } from "openclaw/plugin-sdk/text-chunking";
import { textResult } from "openclaw/plugin-sdk/tool-results";
import { normalizeChannelSlug } from "openclaw/plugin-sdk/channel-targets";
import { buildChannelOutboundSessionRoute, stripChannelTargetPrefix } from "openclaw/plugin-sdk/core";
// extensions/zalouser/src/group-policy.ts
const toGroupCandidate = (value) => value?.trim() ?? "";
function buildZalouserGroupCandidates(params) {
	const groupId = toGroupCandidate(params.groupId);
	const groupChannel = toGroupCandidate(params.groupChannel);
	const groupName = toGroupCandidate(params.groupName);
	const candidates = [groupId];
	if (groupId) candidates.push(`group:${groupId}`);
	if (params.allowNameMatching !== false) candidates.push(groupChannel, groupName, normalizeChannelSlug(groupName));
	candidates.push("*");
	return uniqueStrings(candidates.filter(Boolean));
}
function findZalouserGroupEntry(groups, candidates) {
	const { tree, path } = resolveZalouserGroupScope(groups, candidates);
	const key = path[0];
	return key ? tree.scopes[key] : void 0;
}
function resolveZalouserGroupScope(groups, candidates) {
	const tree = { scopes: groups ?? {} };
	const key = candidates.find((candidate) => candidate !== "*" && Object.hasOwn(tree.scopes, candidate)) ?? (candidates.includes("*") && Object.hasOwn(tree.scopes, "*") ? "*" : void 0);
	return {
		tree,
		path: key ? [key] : []
	};
}
function isZalouserGroupEntryAllowed(entry) {
	if (!entry) return false;
	return entry.allow !== false && entry.enabled !== false;
}
// extensions/zalouser/src/message-sid.ts
function parseZalouserMessageSidFull(value) {
	const raw = normalizeOptionalStringifiedId(value) ?? "";
	if (!raw) return null;
	const [msgIdPart, cliMsgIdPart] = raw.split(":").map((entry) => entry.trim());
	if (!msgIdPart || !cliMsgIdPart) return null;
	return {
		msgId: msgIdPart,
		cliMsgId: cliMsgIdPart
	};
}
function resolveZalouserReactionMessageIds(params) {
	const explicitMessageId = normalizeOptionalStringifiedId(params.messageId) ?? "";
	const explicitCliMsgId = normalizeOptionalStringifiedId(params.cliMsgId) ?? "";
	if (explicitMessageId && explicitCliMsgId) return {
		msgId: explicitMessageId,
		cliMsgId: explicitCliMsgId
	};
	const parsedFromCurrent = parseZalouserMessageSidFull(params.currentMessageId);
	if (parsedFromCurrent) return parsedFromCurrent;
	const currentRaw = normalizeOptionalStringifiedId(params.currentMessageId) ?? "";
	if (!currentRaw) return null;
	return {
		msgId: explicitMessageId || currentRaw,
		cliMsgId: explicitCliMsgId || currentRaw
	};
}
function formatZalouserMessageSidFull(params) {
	const msgId = normalizeOptionalStringifiedId(params.msgId) ?? "";
	const cliMsgId = normalizeOptionalStringifiedId(params.cliMsgId) ?? "";
	if (msgId && cliMsgId) return `${msgId}:${cliMsgId}`;
	return msgId || cliMsgId || void 0;
}
function resolveZalouserMessageSid(params) {
	const msgId = normalizeOptionalStringifiedId(params.msgId) ?? "";
	const cliMsgId = normalizeOptionalStringifiedId(params.cliMsgId) ?? "";
	if (msgId || cliMsgId) return msgId || cliMsgId;
	return normalizeOptionalStringifiedId(params.fallback);
}
// extensions/zalouser/src/session-route.ts
function normalizeZalouserTarget(raw) {
	const trimmed = stripChannelTargetPrefix(raw, "zalouser", "zlu");
	if (!trimmed) return;
	const lower = normalizeLowercaseStringOrEmpty(trimmed);
	for (const [prefix, kind] of [
		["group:", "group"],
		["g:", "group"],
		["user:", "user"],
		["dm:", "user"],
		["u:", "user"]
	]) if (lower.startsWith(prefix)) {
		const id = trimmed.slice(prefix.length).trim();
		return id ? `${kind}:${id}` : void 0;
	}
	if (/^g-\S+$/i.test(trimmed)) return `group:${trimmed}`;
	if (/^u-\S+$/i.test(trimmed)) return `user:${trimmed}`;
	return trimmed;
}
function formatZalouserTarget(kind, id) {
	return kind === "group" ? `zalouser:group:${id}` : `zalouser:${id}`;
}
function parseZalouserOutboundTarget(raw) {
	const normalized = normalizeZalouserTarget(raw);
	if (!normalized) throw new Error("Zalouser target is required");
	if (normalized.startsWith("group:")) return {
		threadId: normalized.slice(6),
		isGroup: true
	};
	if (normalized.startsWith("user:")) return {
		threadId: normalized.slice(5),
		isGroup: false
	};
	return {
		threadId: normalized,
		isGroup: false
	};
}
function parseZalouserDirectoryGroupId(raw) {
	const normalized = normalizeZalouserTarget(raw);
	if (!normalized) throw new Error("Zalouser group target is required");
	if (normalized.startsWith("group:")) return normalized.slice(6);
	if (normalized.startsWith("user:")) throw new Error("Zalouser group members lookup requires a group target (group:<id>)");
	return normalized;
}
function resolveZalouserOutboundSessionRoute(params) {
	const normalized = normalizeZalouserTarget(params.target);
	if (!normalized) return null;
	const kind = normalized.startsWith("group:") ? "group" : "direct";
	const peerId = normalized.replace(/^(group|user):/i, "");
	const address = formatZalouserTarget(kind, peerId);
	return buildChannelOutboundSessionRoute({
		cfg: params.cfg,
		agentId: params.agentId,
		channel: "zalouser",
		accountId: params.accountId,
		recipientSessionExact: kind === "group",
		peer: {
			kind,
			id: peerId
		},
		chatType: kind,
		from: address,
		to: address
	});
}
// extensions/zalouser/src/status-issues.ts
function collectZalouserStatusIssues(accounts) {
	const issues = [];
	for (const account of accounts) {
		const { accountId } = account;
		if (account.enabled === false) continue;
		if (account.configured !== true || account.linked === false) {
			issues.push(standardNotConfiguredIssue({
				channel: "zalouser",
				accountId,
				message: "Not authenticated (no saved Zalo session).",
				fix: "Run: openclaw channels login --channel zalouser"
			}));
			continue;
		}
		if (account.dmPolicy === "open") issues.push(standardDmPolicyOpenIssue({
			channel: "zalouser",
			accountId,
			channelLabel: "Zalo Personal",
			configPath: "channels.zalouser"
		}));
	}
	return issues;
}
// extensions/zalouser/src/channel.ts
const ZALOUSER_TEXT_CHUNK_LIMIT = 2e3;
function resolveZalouserQrProfile(accountId) {
	const normalized = normalizeAccountId(accountId);
	if (normalized === DEFAULT_ACCOUNT_ID) return process.env.ZALOUSER_PROFILE?.trim() || process.env.ZCA_PROFILE?.trim() || "default";
	return normalized;
}
function resolveZalouserGroupPolicyScope(params) {
	const account = resolveZalouserAccountSync({
		cfg: params.cfg,
		accountId: params.accountId
	});
	return resolveZalouserGroupScope(account.config.groups, buildZalouserGroupCandidates({
		groupId: params.groupId,
		groupChannel: params.groupChannel,
		allowNameMatching: isDangerousNameMatchingEnabled(account.config)
	}));
}
async function sendZalouserFromContext({ to, text, mediaUrl, accountId, cfg, mediaAccess, mediaLocalRoots, mediaReadFile, signal, assertDirectAdapterHandoff, onPlatformSendDispatch, onDeliveryResult }) {
	const { sendMessageZalouser } = await loadZalouserChannelRuntime();
	const account = resolveZalouserAccountSync({
		cfg,
		accountId
	});
	const target = parseZalouserOutboundTarget(to);
	return await sendMessageZalouser(target.threadId, text, {
		profile: account.profile,
		signal,
		assertDirectAdapterHandoff,
		onPlatformSendDispatch,
		isGroup: target.isGroup,
		mediaUrl,
		mediaAccess,
		mediaLocalRoots,
		mediaReadFile,
		mediaMaxBytes: account.mediaMaxBytes,
		textMode: "markdown",
		textChunkMode: getZalouserRuntime().channel.text.resolveChunkMode(cfg, "zalouser", account.accountId),
		textChunkLimit: getZalouserRuntime().channel.text.resolveTextChunkLimit(cfg, "zalouser", account.accountId, { fallbackLimit: ZALOUSER_TEXT_CHUNK_LIMIT }),
		onDeliveryResult
	});
}
function toZalouserOutboundDeliveryResult(result) {
	return createEmptyChannelResult("zalouser", {
		messageId: result.messageId ?? result.receipt.primaryPlatformMessageId ?? result.receipt.platformMessageIds[0],
		receipt: result.receipt
	});
}
const sendZalouserOutbound = async ({ onDeliveryResult, ...ctx }) => toZalouserOutboundDeliveryResult(await sendZalouserFromContext({
	...ctx,
	onDeliveryResult: onDeliveryResult ? async (result) => {
		await onDeliveryResult(toZalouserOutboundDeliveryResult(result));
	} : void 0
}));
const resolveZalouserDmPolicy = createScopedDmSecurityResolver({
	channelKey: "zalouser",
	resolvePolicy: (account) => account.config.dmPolicy,
	resolveAllowFrom: (account) => account.config.allowFrom,
	policyPathSuffix: "dmPolicy",
	normalizeEntry: (raw) => raw.trim().replace(/^(zalouser|zlu):/i, "")
});
function mapZalouserDirectoryUser(user) {
	return {
		kind: "user",
		id: user.userId,
		name: user.displayName,
		avatarUrl: user.avatar,
		raw: user
	};
}
const loadZalouserChannelRuntime = createLazyRuntimeModule(() => import("./channel.runtime-DJTZ9xGQ.mjs"));
const zalouserSetupWizardProxy = createZalouserSetupWizardProxy(async () => (await import("./setup-surface-BmkYeQsT.mjs").then((n) => n.t)).zalouserSetupWizard);
const zalouserPlugin = createChatChannelPlugin({
	base: {
		...createZalouserPluginBase({
			setupWizard: zalouserSetupWizardProxy,
			setupContract: zalouserSetupContract
		}),
		groups: {
			resolveRequireMention: (params) => resolveScopeRequireMention(resolveZalouserGroupPolicyScope(params)),
			resolveToolPolicy: (params) => resolveScopeToolsPolicy(resolveZalouserGroupPolicyScope(params))
		},
		actions: {
			describeMessageTool: ({ cfg, accountId }) => {
				if ((accountId ? [resolveZalouserAccountSync({
					cfg,
					accountId
				})].filter((account) => account.enabled) : listZalouserAccountIds(cfg).map((resolvedAccountId) => resolveZalouserAccountSync({
					cfg,
					accountId: resolvedAccountId
				})).filter((account) => account.enabled)).length === 0) return null;
				return { actions: ["react"] };
			},
			supportsAction: ({ action }) => action === "react",
			handleAction: async ({ action, channel, params, cfg, accountId, toolContext }) => {
				if (action !== "react") throw new Error(`Zalouser action ${action} not supported`);
				const { sendZaloReaction } = await loadZalouserChannelRuntime();
				const account = resolveZalouserAccountSync({
					cfg,
					accountId
				});
				const explicitTarget = (typeof params.threadId === "string" ? params.threadId.trim() : "") || (typeof params.to === "string" ? params.to.trim() : "") || (typeof params.chatId === "string" ? params.chatId.trim() : "");
				const currentTarget = toolContext?.currentChannelId?.trim() ?? "";
				const rawTarget = explicitTarget || currentTarget;
				if (!rawTarget) throw new Error("Zalouser react requires threadId (or to/chatId).");
				const target = parseZalouserOutboundTarget(rawTarget);
				const isGroup = typeof params.isGroup === "boolean" ? params.isGroup : target.isGroup || rawTarget === currentTarget && toolContext?.currentChannelProvider === channel && toolContext?.currentChatType === "group";
				const emoji = typeof params.emoji === "string" ? params.emoji.trim() : "";
				if (!emoji) throw new Error("Zalouser react requires emoji.");
				const ids = resolveZalouserReactionMessageIds({
					messageId: typeof params.messageId === "string" ? params.messageId : void 0,
					cliMsgId: typeof params.cliMsgId === "string" ? params.cliMsgId : void 0,
					currentMessageId: toolContext?.currentMessageId
				});
				if (!ids) throw new Error("Zalouser react requires messageId + cliMsgId (or a current message context id).");
				try {
					await sendZaloReaction({
						profile: account.profile,
						threadId: target.threadId,
						isGroup,
						msgId: ids.msgId,
						cliMsgId: ids.cliMsgId,
						emoji,
						remove: params.remove === true
					});
				} catch (error) {
					throw toStringifiedError(formatErrorMessage(error) || "Failed to react on Zalo message");
				}
				return textResult(params.remove === true ? `Removed reaction ${emoji} from ${ids.msgId}` : `Reacted ${emoji} on ${ids.msgId}`, {
					messageId: ids.msgId,
					cliMsgId: ids.cliMsgId,
					threadId: target.threadId
				});
			}
		},
		messaging: {
			targetPrefixes: ["zalouser", "zlu"],
			normalizeTarget: normalizeZalouserTarget,
			inferTargetChatType: ({ to }) => {
				try {
					return parseZalouserOutboundTarget(to).isGroup ? "group" : "direct";
				} catch {
					return;
				}
			},
			resolveOutboundSessionRoute: resolveZalouserOutboundSessionRoute,
			targetResolver: {
				looksLikeId: (raw) => {
					const normalized = normalizeZalouserTarget(raw);
					if (!normalized) return false;
					if (/^group:[^\s]+$/i.test(normalized) || /^user:[^\s]+$/i.test(normalized)) return true;
					return isNumericTargetId(normalized);
				},
				hint: "<user:id|group:id>"
			}
		},
		directory: {
			self: async ({ cfg, accountId }) => {
				const { getZaloUserInfo } = await loadZalouserChannelRuntime();
				const parsed = await getZaloUserInfo(resolveZalouserAccountSync({
					cfg,
					accountId
				}).profile);
				if (!parsed?.userId) return null;
				return mapZalouserDirectoryUser(parsed);
			},
			listPeers: async ({ cfg, accountId, query, limit }) => {
				const { listZaloFriendsMatching } = await loadZalouserChannelRuntime();
				const rows = (await listZaloFriendsMatching(resolveZalouserAccountSync({
					cfg,
					accountId
				}).profile, query)).map(mapZalouserDirectoryUser);
				return limit != null && limit > 0 ? rows.slice(0, limit) : rows;
			},
			listGroups: async ({ cfg, accountId, query, limit }) => {
				const { listZaloGroupsMatching } = await loadZalouserChannelRuntime();
				const rows = (await listZaloGroupsMatching(resolveZalouserAccountSync({
					cfg,
					accountId
				}).profile, query, { includeDirectoryId: true })).map((group) => ({
					kind: "group",
					id: `group:${group.groupId}`,
					name: group.name,
					raw: group
				}));
				return limit != null && limit > 0 ? rows.slice(0, limit) : rows;
			},
			listGroupMembers: async ({ cfg, accountId, groupId, limit }) => {
				const { listZaloGroupMembers } = await loadZalouserChannelRuntime();
				const account = resolveZalouserAccountSync({
					cfg,
					accountId: accountId ?? void 0
				});
				const normalizedGroupId = parseZalouserDirectoryGroupId(groupId);
				const rows = (await listZaloGroupMembers(account.profile, normalizedGroupId)).map(mapZalouserDirectoryUser);
				return limit != null && limit > 0 ? rows.slice(0, limit) : rows;
			}
		},
		resolver: { resolveTargets: async ({ cfg, accountId, inputs, kind, runtime }) => {
			const results = [];
			for (const input of inputs) {
				const trimmed = input.trim();
				if (!trimmed) {
					results.push({
						input,
						resolved: false,
						note: "empty input"
					});
					continue;
				}
				if (/^\d+$/.test(trimmed)) {
					results.push({
						input,
						resolved: true,
						id: trimmed
					});
					continue;
				}
				try {
					const runtimeModule = await loadZalouserChannelRuntime();
					const account = resolveZalouserAccountSync({
						cfg,
						accountId: accountId ?? resolveDefaultZalouserAccountId(cfg)
					});
					if (kind === "user") {
						const friends = await runtimeModule.listZaloFriendsMatching(account.profile, trimmed);
						const best = friends[0];
						results.push({
							input,
							resolved: Boolean(best?.userId),
							id: best?.userId,
							name: best?.displayName,
							note: friends.length > 1 ? "multiple matches; chose first" : void 0
						});
					} else {
						const groups = await runtimeModule.listZaloGroupsMatching(account.profile, trimmed);
						const best = groups.find((group) => normalizeLowercaseStringOrEmpty(group.name) === normalizeLowercaseStringOrEmpty(trimmed)) ?? groups[0];
						results.push({
							input,
							resolved: Boolean(best?.groupId),
							id: best?.groupId,
							name: best?.name,
							note: groups.length > 1 ? "multiple matches; chose first" : void 0
						});
					}
				} catch (err) {
					runtime.error?.(`zalouser resolve failed: ${String(err)}`);
					results.push({
						input,
						resolved: false,
						note: "lookup failed"
					});
				}
			}
			return results;
		} },
		auth: { login: async ({ cfg, accountId, runtime }) => {
			const { startZaloQrLogin, waitForZaloQrLogin } = await loadZalouserChannelRuntime();
			const account = resolveZalouserAccountSync({
				cfg,
				accountId: accountId ?? resolveDefaultZalouserAccountId(cfg)
			});
			runtime.log(`Generating QR login for Zalo Personal (account: ${account.accountId}, profile: ${account.profile})...`);
			const started = await startZaloQrLogin({
				profile: account.profile,
				timeoutMs: 35e3
			});
			if (!started.qrDataUrl) throw new Error(started.message || "Failed to start QR login");
			const qrPath = await writeQrDataUrlToTempFile(started.qrDataUrl, account.profile);
			if (qrPath) runtime.log(`Scan QR image: ${qrPath}`);
			else runtime.log("QR generated but could not be written to a temp file.");
			const waited = await waitForZaloQrLogin({
				profile: account.profile,
				timeoutMs: 18e4
			});
			if (!waited.connected) throw new Error(waited.message || "Zalouser login failed");
			runtime.log(waited.message);
		} },
		message: defineChannelMessageAdapter({
			id: "zalouser",
			durableFinal: { capabilities: {
				text: true,
				media: true,
				messageSendingHooks: true
			} },
			send: {
				text: sendZalouserFromContext,
				media: sendZalouserFromContext
			}
		}),
		status: createComputedAccountStatusAdapter({
			defaultRuntime: createDefaultChannelRuntimeState(DEFAULT_ACCOUNT_ID),
			collectStatusIssues: collectZalouserStatusIssues,
			buildChannelSummary: ({ snapshot }) => buildPassiveProbedChannelStatusSummary(snapshot),
			probeAccount: async ({ account, timeoutMs }) => (await loadZalouserChannelRuntime()).probeZalouser(account.profile, timeoutMs),
			resolveAccountSnapshot: ({ account }) => ({
				accountId: account.accountId,
				name: account.name,
				enabled: account.enabled,
				configured: Boolean(account.profile),
				extra: { dmPolicy: account.config.dmPolicy ?? "pairing" }
			})
		}),
		gateway: {
			startAccount: async (ctx) => {
				const { getZaloUserInfo } = await loadZalouserChannelRuntime();
				const account = ctx.account;
				let userLabel = "";
				try {
					const userInfo = await getZaloUserInfo(account.profile);
					if (userInfo?.displayName) userLabel = ` (${userInfo.displayName})`;
					ctx.setStatus({
						accountId: account.accountId,
						profile: userInfo
					});
				} catch {}
				const statusSink = createAccountStatusSink(ctx);
				ctx.log?.info(`[${account.accountId}] starting zalouser provider${userLabel}`);
				const { monitorZalouserProvider } = await import("./monitor-Cl9ekLEE.mjs");
				return monitorZalouserProvider({
					account,
					config: ctx.cfg,
					runtime: ctx.runtime,
					abortSignal: ctx.abortSignal,
					statusSink
				});
			},
			loginWithQrStart: async (params) => {
				const { startZaloQrLogin } = await loadZalouserChannelRuntime();
				return await startZaloQrLogin({
					profile: resolveZalouserQrProfile(params.accountId),
					force: params.force,
					timeoutMs: params.timeoutMs,
					assertCredentialPersistenceCurrent: params.assertCredentialPersistenceCurrent
				});
			},
			loginWithQrWait: async (params) => {
				const { waitForZaloQrLogin } = await loadZalouserChannelRuntime();
				return await waitForZaloQrLogin({
					profile: resolveZalouserQrProfile(params.accountId),
					timeoutMs: params.timeoutMs
				});
			},
			logoutAccount: async (ctx) => await (await loadZalouserChannelRuntime()).logoutZaloProfile(ctx.account.profile || resolveZalouserQrProfile(ctx.accountId))
		}
	},
	security: {
		resolveDmPolicy: resolveZalouserDmPolicy,
		dmRouting: { resolveDmScope: ({ cfg }) => resolveZalouserDmSessionScope(cfg) },
		collectAuditFindings: async (params) => (await loadZalouserChannelRuntime()).collectZalouserSecurityAuditFindings(params)
	},
	threading: { resolveReplyToMode: createStaticReplyToModeResolver("off") },
	pairing: { text: {
		idLabel: "zalouserUserId",
		message: "Your pairing request has been approved.",
		normalizeAllowEntry: createPairingPrefixStripper(/^(zalouser|zlu):/i),
		notify: async ({ cfg, id, message, accountId }) => {
			const { sendMessageZalouser } = await loadZalouserChannelRuntime();
			const account = resolveZalouserAccountSync({
				cfg,
				accountId
			});
			if (!await checkZcaAuthenticated(account.profile)) throw new Error("Zalouser not authenticated");
			await sendMessageZalouser(id, message, { profile: account.profile });
		}
	} },
	outbound: {
		deliveryMode: "direct",
		chunker: chunkTextForOutbound,
		chunkerMode: "markdown",
		sendPayload: async (ctx) => await sendPayloadWithChunkedTextAndMedia({
			ctx,
			sendText: sendZalouserOutbound,
			sendMedia: sendZalouserOutbound,
			emptyResult: createEmptyChannelResult("zalouser")
		}),
		sendText: sendZalouserOutbound,
		sendMedia: sendZalouserOutbound,
		sanitizeText: ({ text }) => sanitizeAssistantVisibleText(text)
	}
});
export { resolveZalouserMessageSid as a, isZalouserGroupEntryAllowed as c, formatZalouserMessageSidFull as i, formatZalouserTarget as n, buildZalouserGroupCandidates as o, parseZalouserOutboundTarget as r, findZalouserGroupEntry as s, zalouserPlugin as t };
