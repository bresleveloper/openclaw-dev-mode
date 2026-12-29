import { $t as getSlackInstallationTeamId, Q as parseSlackBlocksInput, Qt as getSlackInstallationKind, _ as resolveSlackBoundChannelEntries, cn as SLACK_PRIVATE_ACTION_DELIVERY_RESULT, d as hasPotentialSlackNamedPolicy, k as assertSlackDetachedTargetAllowed, l as buildSlackChannelIdCandidates, st as hasSlackNativeDataBlock, un as resolveSlackThreadTsFromContext } from "./probe-CxfqU0JR.mjs";
import { n as resolveSlackChannelConfig, t as isSlackChannelAllowedByPolicy } from "./policy-BjeAZ7uR.mjs";
import { t as slackContextTargetsMatch } from "./targets-c8M8gmVl.mjs";
import { t as SLACK_CONVERSATION_LIST_TYPES } from "./cursor-pages-DiOrzZtc.mjs";
import { a as parseSlackTarget, n as formatSlackTarget, o as resolveSlackChannelId } from "./target-parsing-qS24bbam.mjs";
import { a as slackPostMutationResult, i as slackActionSendResult } from "./send-results-BfLy9IDB.mjs";
import { normalizeAccountId } from "openclaw/plugin-sdk/account-resolution";
import { normalizeOptionalLowercaseString } from "openclaw/plugin-sdk/string-coerce-runtime";
import { createLazyRuntimeMethodBinder, createLazyRuntimeModule } from "openclaw/plugin-sdk/lazy-runtime";
import { readBooleanParam } from "openclaw/plugin-sdk/boolean-param";
import { createActionGate, imageResultFromFile, jsonResult, readPositiveIntegerParam, readReactionParams, readStringParam, withNormalizedTimestamp } from "openclaw/plugin-sdk/channel-actions";
import { resolveOpenProviderRuntimeGroupPolicy } from "openclaw/plugin-sdk/runtime-group-policy";
import { formatChannelMediaLimitExceeded, resolveChannelMediaLimit } from "openclaw/plugin-sdk/media-store";
// extensions/slack/src/action-read-policy.ts
const loadSlackAccountsRuntime$1 = createLazyRuntimeModule(() => import("./accounts-EaPP0fFY.mjs").then((n) => n.t));
function resolveSlackDmReadAllowed(account) {
	const dmPolicy = account.config.dmPolicy ?? "pairing";
	return account.config.dm?.enabled !== false && dmPolicy !== "disabled";
}
function normalizeConfiguredSlackDmUserId(value) {
	const target = parseSlackTarget(String(value), { defaultKind: "user" });
	if (target?.kind !== "user") return;
	const userId = target.id.trim().toLowerCase();
	return /^[uw][a-z0-9]+$/i.test(userId) ? userId : void 0;
}
async function isSlackDmTargetConfigured(params) {
	const defaultTo = params.account.config.defaultTo?.trim();
	if (defaultTo && slackContextTargetsMatch(params.channelId, { currentChannelId: defaultTo })) return true;
	const userId = normalizeConfiguredSlackDmUserId(params.userId);
	if (!userId) return false;
	const { resolveSlackAccountAllowFrom } = await loadSlackAccountsRuntime$1();
	return [
		...resolveSlackAccountAllowFrom({
			cfg: params.cfg,
			accountId: params.account.accountId
		}) ?? [],
		...Object.keys(params.account.config.dms ?? {}),
		...defaultTo ? [defaultTo] : []
	].some((entry) => normalizeConfiguredSlackDmUserId(entry) === userId);
}
function hasSlackRequesterAccount(account, context) {
	const requesterAccountId = context?.requesterAccountId?.trim();
	return Boolean(normalizeOptionalLowercaseString(context?.currentChannelProvider) === "slack" && requesterAccountId && normalizeAccountId(requesterAccountId) === normalizeAccountId(account.accountId));
}
function resolveSlackChannelReadPolicy(params) {
	const channels = resolveSlackBoundChannelEntries(params.account.accountId, params.account.config.channels);
	const channelKeys = Object.keys(channels ?? {});
	const channelConfig = resolveSlackChannelConfig({
		teamId: params.teamId,
		allowUnscoped: getSlackInstallationKind(params.account.accountId) !== "enterprise",
		channelId: params.channelId,
		channelName: params.channelName,
		channels,
		channelKeys,
		allowNameMatching: params.account.config.dangerouslyAllowNameMatching,
		defaultRequireMention: params.account.config.requireMention
	});
	const channelAllowed = channelConfig?.allowed !== false;
	const channelExplicitlyDisabled = !channelAllowed && channelConfig?.matchSource === "direct";
	const channelWildcardDisabled = !channelAllowed && channelConfig?.matchSource === "wildcard";
	const { groupPolicy } = resolveOpenProviderRuntimeGroupPolicy({
		providerConfigPresent: params.cfg.channels?.slack !== void 0,
		groupPolicy: params.account.config.groupPolicy,
		defaultGroupPolicy: params.cfg.channels?.defaults?.groupPolicy
	});
	const delegatedChannelAllowed = isSlackChannelAllowedByPolicy({
		groupPolicy,
		channelAllowlistConfigured: channelKeys.length > 0,
		channelAllowed
	}) && !(!channelAllowed && (groupPolicy !== "open" || channelConfig?.matchSource));
	const directChannelAllowed = groupPolicy !== "disabled" && !channelExplicitlyDisabled && !channelWildcardDisabled;
	const baseChannelAllowed = params.conversationReadOrigin === "direct-operator" || params.currentConversation ? directChannelAllowed : delegatedChannelAllowed;
	const allowNameMatching = params.account.config.dangerouslyAllowNameMatching;
	const shouldResolveName = !params.metadataResolved && !params.channelName && (baseChannelAllowed && channelConfig?.matchSource !== "direct" && hasPotentialSlackNamedPolicy({
		channels,
		allowNameMatching,
		decision: "deny"
	}) || !baseChannelAllowed && groupPolicy !== "disabled" && !channelExplicitlyDisabled && hasPotentialSlackNamedPolicy({
		channels,
		allowNameMatching,
		decision: "allow"
	}));
	return {
		channelAllowed: baseChannelAllowed,
		channelExplicitlyDisabled,
		groupDmAllowed: params.account.config.dm?.enabled !== false && params.account.config.dm?.groupEnabled === true && (params.currentConversation || isSlackGroupDmTargetConfigured(params.account, params.channelId, params.teamId)),
		shouldResolveName
	};
}
async function isSlackResolvedReadTargetAllowed(params) {
	const { info } = params;
	const resolved = resolveSlackChannelReadPolicy({
		...params,
		channelName: info.name,
		metadataResolved: true
	});
	if (resolved.channelExplicitlyDisabled) return false;
	if (info.type === "dm") return resolveSlackDmReadAllowed(params.account) && (params.conversationReadOrigin === "direct-operator" || params.currentConversation || await isSlackDmTargetConfigured({
		...params,
		userId: info.user
	}));
	return info.type === "channel" ? resolved.channelAllowed : info.type === "group" ? resolved.groupDmAllowed : resolved.channelAllowed && resolved.groupDmAllowed;
}
function isSlackGroupDmTargetConfigured(account, channelId, teamId) {
	const entries = account.config.dm?.groupChannels ?? [];
	if (entries.length === 0) return true;
	const candidates = new Set(buildSlackChannelIdCandidates(channelId, teamId, { allowUnscoped: getSlackInstallationKind(account.accountId) !== "enterprise" }).map((candidate) => candidate.toLowerCase()));
	const target = channelId.trim().toLowerCase();
	return entries.some((entry) => {
		const candidate = String(entry).trim().toLowerCase();
		return candidate === "*" || candidates.has(candidate) || candidate === target || candidate === `slack:${target}` || candidate === `channel:${target}` || candidate === `group:${target}` || candidate === `mpim:${target}`;
	});
}
function hasSlackTeamScopedPolicy(account) {
	return [...Object.keys(account.config.channels ?? {}), ...(account.config.dm?.groupChannels ?? []).map(String)].some((key) => /^team:/i.test(key.trim()));
}
// extensions/slack/src/action-read-params.ts
const SLACK_CONVERSATION_LIST_DEFAULT_LIMIT = 200;
const SLACK_CONVERSATION_LIST_MAX_LIMIT = 1e3;
function resolveSlackReadAsToken(account, params) {
	const readAs = readStringParam(params, "readAs");
	if (readAs === void 0) return;
	if (readAs !== "bot" && readAs !== "user") throw new Error("Slack readAs must be \"bot\" or \"user\".");
	const token = readAs === "bot" ? account.botToken?.trim() : account.userToken?.trim();
	if (!token) throw new Error(`Slack readAs "${readAs}" requires a configured ${readAs} token for account "${account.accountId}".`);
	return token;
}
async function resolveSlackTokenPolicyTeamId(params) {
	const { account, requestedTeamId } = params;
	const monitorToken = account.identity === "user" ? account.userToken : account.botToken;
	const installTeamId = params.selectedToken && params.selectedToken === monitorToken?.trim() ? getSlackInstallationTeamId(account.accountId) : void 0;
	const workspace = installTeamId ? {
		teamId: installTeamId,
		enterpriseInstall: false
	} : await params.lookup();
	if (requestedTeamId && workspace.teamId && !workspace.enterpriseInstall && workspace.teamId.toLowerCase() !== requestedTeamId.toLowerCase()) throw new Error(`Slack teamId ${requestedTeamId} does not match workspace ${workspace.teamId} of the selected token.`);
	return requestedTeamId ?? workspace.teamId;
}
async function resolveSlackReadPolicyTeamId(params) {
	return params.targetTeamId ?? (hasSlackTeamScopedPolicy(params.account) ? await resolveSlackTokenPolicyTeamId(params) : void 0);
}
function readSlackConversationListParams(params) {
	return {
		types: readSlackConversationListTypes(params.types),
		includeArchived: readBooleanParam(params, "includeArchived") === true,
		limit: Math.min(readPositiveIntegerParam(params, "limit", { message: "limit must be a positive integer." }) ?? SLACK_CONVERSATION_LIST_DEFAULT_LIMIT, SLACK_CONVERSATION_LIST_MAX_LIMIT),
		cursor: readStringParam(params, "pageToken")
	};
}
function readSlackConversationListTypes(value) {
	if (value === void 0) return SLACK_CONVERSATION_LIST_TYPES.filter((type) => type.endsWith("_channel"));
	const requested = typeof value === "string" ? value.split(",") : value;
	const known = new Set(SLACK_CONVERSATION_LIST_TYPES);
	if (!Array.isArray(requested) || requested.length === 0 || requested.some((entry) => !known.has(typeof entry === "string" ? entry.trim() : entry))) throw new Error(`Slack channel-list types must be one or more of: ${SLACK_CONVERSATION_LIST_TYPES.join(", ")}.`);
	return SLACK_CONVERSATION_LIST_TYPES.filter((type) => requested.some((entry) => typeof entry === "string" && entry.trim() === type));
}
// extensions/slack/src/action-channel-list.ts
async function listSlackReadableConversations(params) {
	const { account, context } = params;
	const membersOnly = !params.readToken || params.readToken !== account.userToken?.trim();
	const teamId = await resolveSlackTokenPolicyTeamId({
		account,
		selectedToken: params.readToken,
		requestedTeamId: params.requestedTeamId,
		lookup: params.lookupWorkspace
	});
	const page = await params.listConversations(readSlackConversationListParams(params.params));
	const requesterAccount = hasSlackRequesterAccount(account, context);
	const channels = [];
	for (const conversation of page.conversations) {
		if (membersOnly && !conversation.isMember) continue;
		const target = formatSlackTarget({
			teamId: params.requestedTeamId,
			kind: "channel",
			id: conversation.id
		});
		if (await isSlackResolvedReadTargetAllowed({
			account,
			cfg: params.cfg,
			channelId: conversation.id,
			teamId,
			conversationReadOrigin: context?.conversationReadOrigin,
			info: {
				type: conversation.type === "im" ? "dm" : conversation.type === "mpim" ? "group" : "channel",
				name: conversation.name,
				user: conversation.userId
			},
			currentConversation: Boolean(requesterAccount && context && slackContextTargetsMatch(target, context))
		})) channels.push(conversation);
	}
	return {
		ok: true,
		...teamId ? { teamId } : {},
		channels,
		...page.nextCursor ? { nextPageToken: page.nextCursor } : {}
	};
}
// extensions/slack/src/action-runtime.ts
const messagingActions = /* @__PURE__ */ new Set([
	"openConversation",
	"sendMessage",
	"uploadFile",
	"editMessage",
	"deleteMessage",
	"readMessages",
	"downloadFile"
]);
const reactionsActions = /* @__PURE__ */ new Set(["react", "reactions"]);
const pinActions = /* @__PURE__ */ new Set([
	"pinMessage",
	"unpinMessage",
	"listPins"
]);
const SLACK_REACTION_RESULT_LIMIT = 100;
const SLACK_INLINE_IMAGE_MAX_BYTES = 20971520;
function readSlackResultLimit(params) {
	return Math.min(readPositiveIntegerParam(params, "limit", { message: "limit must be a positive integer." }) ?? SLACK_REACTION_RESULT_LIMIT, SLACK_REACTION_RESULT_LIMIT);
}
const loadSlackActionsRuntime = createLazyRuntimeModule(() => import("./actions-BZBqVEzh.mjs").then((n) => n.t));
const bindSlackAction = createLazyRuntimeMethodBinder(loadSlackActionsRuntime);
const loadSlackAccountsRuntime = createLazyRuntimeModule(() => import("./accounts-EaPP0fFY.mjs").then((n) => n.t));
const loadSlackChannelTypeRuntime = createLazyRuntimeModule(() => import("./channel-type-CjXngiMR.mjs").then((n) => n.t));
const bindSlackChannelType = createLazyRuntimeMethodBinder(loadSlackChannelTypeRuntime);
const slackActionRuntime = {
	createSlackChannel: bindSlackAction((runtime) => runtime.createSlackChannel),
	deleteSlackMessage: bindSlackAction((runtime) => runtime.deleteSlackMessage),
	downloadSlackFile: bindSlackAction((runtime) => runtime.downloadSlackFile),
	applySlackMessageEdit: bindSlackAction((runtime) => runtime.applySlackMessageEdit),
	getSlackMemberInfo: bindSlackAction((runtime) => runtime.getSlackMemberInfo),
	listSlackConversations: bindSlackAction((runtime) => runtime.listSlackConversations),
	resolveSlackTokenWorkspace: bindSlackAction((runtime) => runtime.resolveSlackTokenWorkspace),
	listSlackEmojis: bindSlackAction((runtime) => runtime.listSlackEmojis),
	listSlackPins: bindSlackAction((runtime) => runtime.listSlackPins),
	listSlackReactions: bindSlackAction((runtime) => runtime.listSlackReactions),
	openSlackConversation: bindSlackAction((runtime) => runtime.openSlackConversation),
	parseSlackBlocksInput,
	pinSlackMessage: bindSlackAction((runtime) => runtime.pinSlackMessage),
	reactSlackMessage: bindSlackAction((runtime) => runtime.reactSlackMessage),
	readSlackMessages: bindSlackAction((runtime) => runtime.readSlackMessages),
	removeOwnSlackReactions: bindSlackAction((runtime) => runtime.removeOwnSlackReactions),
	removeSlackReaction: bindSlackAction((runtime) => runtime.removeSlackReaction),
	resolveSlackConversationInfo: bindSlackChannelType((runtime) => runtime.resolveSlackConversationInfo),
	sendSlackMessage: bindSlackAction((runtime) => runtime.sendSlackMessage),
	unpinSlackMessage: bindSlackAction((runtime) => runtime.unpinSlackMessage)
};
function assertSlackMemberInfoAllowed(params) {
	if (params.context?.conversationReadOrigin === "direct-operator") return;
	const requesterSenderId = normalizeOptionalLowercaseString(params.context?.requesterSenderId);
	if (!hasSlackRequesterAccount(params.account, params.context) || !requesterSenderId || requesterSenderId !== normalizeOptionalLowercaseString(params.userId)) throw new Error("Delegated Slack member info is limited to the current requester.");
}
async function assertSlackReadTargetAllowed(params) {
	const policy = {
		...params,
		teamId: params.policyTeamId ?? params.teamId
	};
	const deny = () => {
		throw new Error("Slack read target channel is not allowed.");
	};
	const target = formatSlackTarget({
		teamId: params.teamId,
		kind: "channel",
		id: params.channelId
	});
	const currentConversation = Boolean(hasSlackRequesterAccount(params.account, params.context) && params.context && slackContextTargetsMatch(target, params.context));
	const directOperator = params.conversationReadOrigin === "direct-operator";
	if (/^D/i.test(params.channelId)) {
		if (!resolveSlackDmReadAllowed(params.account)) deny();
		if (directOperator || currentConversation) return;
		const info = await slackActionRuntime.resolveSlackConversationInfo({
			cfg: params.cfg,
			accountId: params.account.accountId,
			channelId: params.channelId,
			teamId: params.teamId,
			operation: "read",
			...params.token ? { token: params.token } : {},
			assertDirectAdapterHandoff: params.context?.assertDirectAdapterHandoff
		});
		if (info.type !== "dm" || !await isSlackDmTargetConfigured({
			...params,
			userId: info.user
		})) deny();
		return;
	}
	const preliminary = resolveSlackChannelReadPolicy({
		...policy,
		currentConversation
	});
	if (preliminary.channelExplicitlyDisabled) deny();
	if (!(preliminary.shouldResolveName || preliminary.channelAllowed !== preliminary.groupDmAllowed)) {
		if (!preliminary.channelAllowed) deny();
		return;
	}
	const info = await slackActionRuntime.resolveSlackConversationInfo({
		cfg: params.cfg,
		accountId: params.account.accountId,
		channelId: params.channelId,
		teamId: params.teamId,
		operation: "read",
		...params.token ? { token: params.token } : {},
		...preliminary.shouldResolveName ? { requireFreshName: true } : {},
		assertDirectAdapterHandoff: params.context?.assertDirectAdapterHandoff
	});
	if (preliminary.shouldResolveName && (info.type === "channel" || info.type === "unknown") && !info.name) deny();
	if (!await isSlackResolvedReadTargetAllowed({
		...policy,
		info,
		currentConversation
	})) deny();
}
function resolveTrustedCurrentSlackTeamId(params) {
	if (!hasSlackRequesterAccount(params.account, params.context)) return;
	const matchingTeams = /* @__PURE__ */ new Map();
	for (const raw of [params.context?.currentChannelId, params.context?.currentMessagingTarget]) {
		if (!raw) continue;
		const current = parseSlackTarget(raw);
		if (current?.teamId && (!params.target || current.kind === params.target.kind && current.id.toLowerCase() === params.target.id.toLowerCase())) matchingTeams.set(current.teamId.toLowerCase(), current.teamId);
	}
	return matchingTeams.size === 1 ? matchingTeams.values().next().value : void 0;
}
function resolveSlackActionTarget(account, raw, context) {
	const parsed = parseSlackTarget(raw, { defaultKind: "channel" });
	if (!parsed) throw new Error("Slack target is required.");
	const teamId = parsed.teamId ?? resolveTrustedCurrentSlackTeamId({
		account,
		target: parsed,
		context
	});
	assertSlackDetachedTargetAllowed(account.accountId, teamId);
	return {
		routingTarget: teamId ? formatSlackTarget({
			teamId,
			kind: parsed.kind,
			id: parsed.id
		}) : raw,
		teamId
	};
}
function resolveSlackActionChannelTarget(account, raw, context) {
	const resolved = resolveSlackActionTarget(account, raw, context);
	return {
		channelId: resolveSlackChannelId(raw),
		teamId: resolved.teamId
	};
}
async function handleSlackAction(params, cfg, context) {
	const action = readStringParam(params, "action", { required: true });
	const accountId = readStringParam(params, "accountId");
	const { resolveSlackAccount, resolveSlackOperationToken } = await loadSlackAccountsRuntime();
	const account = resolveSlackAccount({
		cfg,
		accountId
	});
	const resolveChannelTarget = () => resolveSlackActionChannelTarget(account, readStringParam(params, "channelId", { required: true }), context);
	const actionConfig = account.actions ?? cfg.channels?.slack?.actions;
	const isActionEnabled = createActionGate(actionConfig);
	const botToken = account.botToken?.trim();
	if (action === "createChannel" && !isActionEnabled("channels", false)) throw new Error("Slack channel creation is disabled.");
	const buildActionOpts = (operation, teamId, readToken) => {
		const token = readToken ?? resolveSlackOperationToken(account, operation);
		if (!token && account.identity === "user") throw new Error(`Slack operation token missing for account "${account.accountId}".`);
		const tokenOverride = token && token !== botToken ? token : void 0;
		return {
			cfg,
			...accountId ? { accountId } : {},
			...tokenOverride ? { token: tokenOverride } : {},
			teamId,
			assertDirectAdapterHandoff: context?.assertDirectAdapterHandoff
		};
	};
	const assertReadTargetAllowed = async (target, token) => {
		await assertSlackReadTargetAllowed({
			account,
			cfg,
			channelId: target.channelId,
			teamId: target.teamId,
			policyTeamId: target.policyTeamId,
			conversationReadOrigin: context?.conversationReadOrigin,
			context,
			token
		});
	};
	if (action === "createChannel") {
		const teamId = readStringParam(params, "teamId") ?? resolveTrustedCurrentSlackTeamId({
			account,
			context
		});
		const inviteUserId = normalizeOptionalLowercaseString(context?.currentChannelProvider) === "slack" && context?.requesterAccountId && normalizeAccountId(context.requesterAccountId) === normalizeAccountId(account.accountId) ? context?.requesterSenderId : void 0;
		assertSlackDetachedTargetAllowed(account.accountId, teamId);
		const result = await slackActionRuntime.createSlackChannel(readStringParam(params, "name", { required: true }), {
			...buildActionOpts("write", teamId),
			inviteUserId
		});
		return jsonResult({
			ok: true,
			...result
		});
	}
	if (reactionsActions.has(action)) {
		if (!isActionEnabled("reactions")) throw new Error("Slack reactions are disabled.");
		const target = resolveChannelTarget();
		const { channelId } = target;
		const readOpts = buildActionOpts("read", target.teamId);
		const writeOpts = buildActionOpts("write", target.teamId);
		const messageId = readStringParam(params, "messageId", { required: true });
		if (action === "react") {
			const { emoji, remove, isEmpty } = readReactionParams(params, { removeErrorMessage: "Emoji is required to remove a Slack reaction." });
			await assertReadTargetAllowed(target);
			if (remove) {
				await slackActionRuntime.removeSlackReaction(channelId, messageId, emoji, writeOpts);
				return jsonResult({
					ok: true,
					removed: emoji
				});
			}
			if (isEmpty) {
				const removed = await slackActionRuntime.removeOwnSlackReactions(channelId, messageId, writeOpts);
				return jsonResult({
					ok: true,
					removed
				});
			}
			await slackActionRuntime.reactSlackMessage(channelId, messageId, emoji, writeOpts);
			return jsonResult({
				ok: true,
				added: emoji
			});
		}
		await assertReadTargetAllowed(target);
		const limit = readSlackResultLimit(params);
		const reactions = await slackActionRuntime.listSlackReactions(channelId, messageId, readOpts);
		return jsonResult({
			ok: true,
			reactions: reactions?.map((reaction) => reaction.users ? Object.assign({}, reaction, { users: reaction.users.slice(0, limit) }) : reaction)
		});
	}
	if (messagingActions.has(action)) {
		if (!isActionEnabled("messages")) throw new Error("Slack messages are disabled.");
		const sentResults = [];
		const buildSendOpts = (destination, forceDocument) => {
			const threadTs = resolveSlackThreadTsFromContext(readStringParam(params, "threadTs"), destination, context, { suppressImplicitThread: params.topLevel === true || params.threadTs === null });
			return {
				...buildActionOpts("write"),
				mediaAccess: context?.mediaAccess,
				mediaLocalRoots: context?.mediaLocalRoots,
				mediaReadFile: context?.mediaReadFile,
				threadTs,
				...forceDocument ? { forceDocument: true } : {}
			};
		};
		const sendSlackMessage = async (target, content, options) => {
			const replyReference = context?.hasRepliedRef && slackContextTargetsMatch(target, context) ? context.hasRepliedRef : void 0;
			const result = await slackActionRuntime.sendSlackMessage(target, content, {
				...options,
				...replyReference ? { [SLACK_PRIVATE_ACTION_DELIVERY_RESULT]: () => {
					replyReference.value = true;
				} } : {}
			});
			if (replyReference) replyReference.value = true;
			sentResults.push(result);
			return result;
		};
		switch (action) {
			case "openConversation": {
				const teamId = readStringParam(params, "teamId") ?? resolveTrustedCurrentSlackTeamId({
					account,
					context
				});
				assertSlackDetachedTargetAllowed(account.accountId, teamId);
				const result = await slackActionRuntime.openSlackConversation(params.userIds, buildActionOpts("write", teamId));
				return jsonResult({
					ok: true,
					...result
				});
			}
			case "sendMessage": {
				const destination = resolveSlackActionTarget(account, readStringParam(params, "to", { required: true }), context).routingTarget;
				const content = readStringParam(params, "content", { allowEmpty: true });
				const mediaUrl = readStringParam(params, "mediaUrl");
				const blocks = slackActionRuntime.parseSlackBlocksInput(params.blocks);
				const replyBroadcast = readBooleanParam(params, "replyBroadcast");
				const textIsSlackMrkdwn = readBooleanParam(params, "textIsSlackMrkdwn");
				const textIsSlackPlainText = readBooleanParam(params, "textIsSlackPlainText");
				const forceDocument = readBooleanParam(params, "forceDocument") === true;
				const preparedMessages = context?.preparedMessages;
				const authoredTextPlacement = readStringParam(params, "authoredTextPlacement");
				if (authoredTextPlacement && authoredTextPlacement !== "none" && authoredTextPlacement !== "blocks" && authoredTextPlacement !== "outside-blocks") throw new Error("Slack authoredTextPlacement is invalid.");
				const nativeDataFallbackBaseText = readStringParam(params, "nativeDataFallbackBaseText", { allowEmpty: true });
				if (!content && !mediaUrl && !blocks && !preparedMessages?.length) throw new Error("Slack sendMessage requires content, blocks, or mediaUrl.");
				if (replyBroadcast && mediaUrl) throw new Error("Slack replyBroadcast is only supported for text or block thread replies.");
				const baseSendOpts = buildSendOpts(destination, forceDocument);
				const sendOpts = {
					...baseSendOpts,
					...replyBroadcast ? { replyBroadcast } : {},
					...textIsSlackMrkdwn ? { textIsSlackMrkdwn: true } : {},
					...textIsSlackPlainText ? { textIsSlackPlainText: true } : {},
					...authoredTextPlacement ? { authoredTextPlacement } : {},
					...nativeDataFallbackBaseText !== void 0 ? { nativeDataFallbackBaseText } : {}
				};
				const sendContentAndBlocks = async () => {
					if (content && content.length > 8e3 && !hasSlackNativeDataBlock(blocks)) {
						const { replyBroadcast: _replyBroadcast, ...blockSendOpts } = sendOpts;
						await sendSlackMessage(destination, "", {
							...blockSendOpts,
							blocks
						});
						return await sendSlackMessage(destination, content, sendOpts);
					}
					return await sendSlackMessage(destination, content ?? "", {
						...sendOpts,
						blocks
					});
				};
				if (mediaUrl && (preparedMessages?.length || blocks)) await sendSlackMessage(destination, "", {
					...preparedMessages?.length ? baseSendOpts : sendOpts,
					mediaUrl
				});
				if (preparedMessages?.length) for (const [index, message] of preparedMessages.entries()) await sendSlackMessage(destination, message.text, {
					...baseSendOpts,
					...message,
					...index === 0 && replyBroadcast ? { replyBroadcast: true } : {}
				});
				else if (blocks) await sendContentAndBlocks();
				else await sendSlackMessage(destination, content ?? "", {
					...sendOpts,
					mediaUrl,
					blocks
				});
				return slackActionSendResult(sentResults);
			}
			case "uploadFile": {
				const destination = resolveSlackActionTarget(account, readStringParam(params, "to", { required: true }), context).routingTarget;
				const filePath = readStringParam(params, "filePath", {
					required: true,
					trim: false
				});
				const initialComment = readStringParam(params, "initialComment", { allowEmpty: true });
				const filename = readStringParam(params, "filename");
				const title = readStringParam(params, "title");
				const forceDocument = readBooleanParam(params, "forceDocument") === true;
				if (readBooleanParam(params, "replyBroadcast")) throw new Error("Slack replyBroadcast is only supported for text or block thread replies.");
				await sendSlackMessage(destination, initialComment ?? "", {
					...buildSendOpts(destination, forceDocument),
					mediaUrl: filePath,
					...filename ? { uploadFileName: filename } : {},
					...title ? { uploadTitle: title } : {}
				});
				return slackActionSendResult(sentResults);
			}
			case "editMessage":
			case "deleteMessage": {
				const target = resolveChannelTarget();
				const { channelId, teamId } = target;
				const messageId = readStringParam(params, "messageId", { required: true });
				if (action === "deleteMessage") {
					await assertReadTargetAllowed(target);
					await slackActionRuntime.deleteSlackMessage(channelId, messageId, buildActionOpts("write", teamId));
					return slackPostMutationResult(target, account.accountId, messageId);
				}
				const content = readStringParam(params, "content", { allowEmpty: true });
				const blocks = slackActionRuntime.parseSlackBlocksInput(params.blocks);
				if (!content && !blocks) throw new Error("Slack editMessage requires content or blocks.");
				await assertReadTargetAllowed(target);
				const text = await slackActionRuntime.applySlackMessageEdit(channelId, messageId, content ?? "", {
					...buildActionOpts("write", teamId),
					blocks,
					preparedEditText: context?.preparedEditText
				});
				return slackPostMutationResult(target, account.accountId, messageId, text);
			}
			case "readMessages": {
				const target = resolveChannelTarget();
				const { channelId } = target;
				const readToken = resolveSlackReadAsToken(account, params);
				const policyTeamId = await resolveSlackReadPolicyTeamId({
					account,
					targetTeamId: target.teamId,
					selectedToken: readToken ?? resolveSlackOperationToken(account, "read"),
					lookup: () => slackActionRuntime.resolveSlackTokenWorkspace(buildActionOpts("read", void 0, readToken))
				});
				await assertReadTargetAllowed({
					...target,
					policyTeamId
				}, readToken);
				const readOpts = buildActionOpts("read", target.teamId, readToken);
				const limit = readPositiveIntegerParam(params, "limit", { message: "limit must be a positive integer." });
				const before = readStringParam(params, "before");
				const after = readStringParam(params, "after");
				const threadId = readStringParam(params, "threadId");
				const messageId = readStringParam(params, "messageId");
				const result = await slackActionRuntime.readSlackMessages(channelId, {
					...readOpts,
					limit,
					before,
					after,
					threadId,
					messageId,
					includeUserProfiles: true
				});
				const messages = result.messages.map((m) => withNormalizedTimestamp(m, m.ts));
				return jsonResult({
					ok: true,
					channelId,
					...threadId ? { threadId } : {},
					...result,
					messages
				});
			}
			case "downloadFile": {
				const fileId = readStringParam(params, "fileId", { required: true });
				const channelTarget = readStringParam(params, "channelId") ?? readStringParam(params, "to") ?? context?.currentChannelId;
				if (!channelTarget) throw new Error("Slack file download requires channelId or to so the read target can be authorized.");
				const target = resolveSlackActionChannelTarget(account, channelTarget, context);
				const { channelId } = target;
				await assertReadTargetAllowed(target);
				const threadId = readStringParam(params, "threadId") ?? readStringParam(params, "replyTo");
				const mediaLimit = resolveChannelMediaLimit({
					cfg,
					channel: "slack",
					accountId: account.accountId
				});
				const overLimitReason = formatChannelMediaLimitExceeded(mediaLimit);
				let overLimit = false;
				const readOpts = buildActionOpts("read", target.teamId);
				const downloaded = await slackActionRuntime.downloadSlackFile(fileId, {
					...readOpts,
					maxBytes: mediaLimit.maxBytes,
					overLimitReason,
					onOverLimit: () => {
						overLimit = true;
					},
					channelId,
					threadId
				});
				if (!downloaded) return jsonResult({
					ok: false,
					error: overLimit ? `File could not be downloaded: ${overLimitReason}.` : "File could not be downloaded. Confirm the fileId came from the requested Slack channel or explicit thread and that the file is accessible."
				});
				if (!downloaded.contentType?.trim().toLowerCase().startsWith("image/") || downloaded.size > SLACK_INLINE_IMAGE_MAX_BYTES) return jsonResult({
					ok: true,
					fileId,
					path: downloaded.path,
					contentType: downloaded.contentType,
					...downloaded.fileName ? { fileName: downloaded.fileName } : {},
					placeholder: downloaded.placeholder,
					media: {
						mediaUrl: downloaded.path,
						outbound: false,
						...downloaded.contentType ? { contentType: downloaded.contentType } : {}
					}
				});
				return await imageResultFromFile({
					label: "slack-file",
					path: downloaded.path,
					extraText: downloaded.placeholder,
					details: {
						fileId,
						path: downloaded.path,
						...downloaded.contentType ? { contentType: downloaded.contentType } : {},
						...downloaded.fileName ? { fileName: downloaded.fileName } : {},
						media: { outbound: false }
					},
					imageSanitization: { maxDimensionPx: cfg.agents?.defaults?.imageMaxDimensionPx }
				});
			}
		}
	}
	if (pinActions.has(action)) {
		if (!isActionEnabled("pins")) throw new Error("Slack pins are disabled.");
		const target = resolveChannelTarget();
		const { channelId } = target;
		const readOpts = buildActionOpts("read", target.teamId);
		const writeOpts = buildActionOpts("write", target.teamId);
		if (action === "pinMessage" || action === "unpinMessage") {
			const messageId = readStringParam(params, "messageId", { required: true });
			await assertReadTargetAllowed(target);
			await (action === "pinMessage" ? slackActionRuntime.pinSlackMessage : slackActionRuntime.unpinSlackMessage)(channelId, messageId, writeOpts);
			return jsonResult({ ok: true });
		}
		await assertReadTargetAllowed(target);
		const pins = await slackActionRuntime.listSlackPins(channelId, readOpts);
		pins.length = Math.min(pins.length, readPositiveIntegerParam(params, "limit") ?? pins.length);
		const normalizedPins = pins.map((pin) => {
			const message = pin.message && withNormalizedTimestamp(pin.message, pin.message.ts);
			return message ? Object.assign({}, pin, { message }) : pin;
		});
		return jsonResult({
			ok: true,
			pins: normalizedPins
		});
	}
	if (action === "memberInfo") {
		if (!isActionEnabled("memberInfo")) throw new Error("Slack member info is disabled.");
		const userId = readStringParam(params, "userId", { required: true });
		assertSlackMemberInfoAllowed({
			account,
			context,
			userId
		});
		const teamId = resolveTrustedCurrentSlackTeamId({
			account,
			context
		});
		assertSlackDetachedTargetAllowed(account.accountId, teamId);
		const info = await slackActionRuntime.getSlackMemberInfo(userId, buildActionOpts("read", teamId));
		return jsonResult({
			ok: true,
			info
		});
	}
	if (action === "emojiList") {
		if (!isActionEnabled("emojiList")) throw new Error("Slack emoji list is disabled.");
		const limit = readSlackResultLimit(params);
		const teamId = resolveTrustedCurrentSlackTeamId({
			account,
			context
		});
		assertSlackDetachedTargetAllowed(account.accountId, teamId);
		const result = await slackActionRuntime.listSlackEmojis(buildActionOpts("read", teamId));
		const emojis = Object.entries(result.emoji ?? {}).toSorted(([left], [right]) => left.localeCompare(right)).slice(0, limit).map(([name, value]) => value.startsWith("alias:") ? {
			name,
			identifier: name,
			aliasOf: value.slice(6)
		} : {
			name,
			identifier: name
		});
		return jsonResult({
			ok: true,
			emojis
		});
	}
	if (action === "channelList") {
		if (!isActionEnabled("channelInfo")) throw new Error("Slack channel list is disabled.");
		const requestedTeamId = readStringParam(params, "teamId") ?? resolveTrustedCurrentSlackTeamId({
			account,
			context
		});
		assertSlackDetachedTargetAllowed(account.accountId, requestedTeamId);
		const readAsToken = resolveSlackReadAsToken(account, params);
		const readToken = readAsToken ?? resolveSlackOperationToken(account, "read");
		const listOpts = buildActionOpts("read", requestedTeamId, readAsToken);
		return jsonResult(await listSlackReadableConversations({
			account,
			cfg,
			params,
			context,
			readToken,
			requestedTeamId,
			listConversations: (options) => slackActionRuntime.listSlackConversations({
				...listOpts,
				...options
			}),
			lookupWorkspace: () => slackActionRuntime.resolveSlackTokenWorkspace(listOpts)
		}));
	}
	throw new Error(`Unknown action: ${action}`);
}
export { slackActionRuntime as n, handleSlackAction as t };
