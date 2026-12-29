import { t as SLACK_CONVERSATION_LIST_TYPES } from "./cursor-pages-DiOrzZtc.mjs";
import { t as inspectSlackAccount } from "./account-inspect-DgQgj0wk.mjs";
import { i as listSlackAccountIds } from "./accounts-EaPP0fFY.mjs";
import { r as resolveSlackThreadTsValue, t as normalizeSlackThreadTsCandidate } from "./thread-ts-47Au2-Yn.mjs";
import { createActionGate, stringEnum } from "openclaw/plugin-sdk/channel-actions";
import { extractToolSend } from "openclaw/plugin-sdk/tool-send";
import { Type } from "typebox";
// extensions/slack/src/message-actions.ts
function listSlackMessageActions(cfg, accountId) {
	const accounts = (accountId ? [inspectSlackAccount({
		cfg,
		accountId
	})] : listSlackAccountIds(cfg).map((listedAccountId) => inspectSlackAccount({
		cfg,
		accountId: listedAccountId
	}))).filter((account) => account.enabled && (account.identity === "user" ? account.userTokenStatus === "available" : account.botTokenStatus === "available"));
	if (accounts.length === 0) return [];
	const gates = accounts.map((account) => createActionGate(account.actions ?? cfg.channels?.slack?.actions));
	const actions = ["send"];
	for (const [gate, enabledActions] of [
		["reactions", ["react", "reactions"]],
		["channels", ["channel-create"]],
		["messages", [
			"conversation-open",
			"read",
			"edit",
			"delete",
			"download-file",
			"upload-file"
		]],
		["pins", [
			"pin",
			"unpin",
			"list-pins"
		]],
		["memberInfo", ["member-info"]],
		["emojiList", ["emoji-list"]],
		["channelInfo", ["channel-list"]]
	]) if (gates.some((isEnabled) => isEnabled(gate, gate === "channels" ? false : void 0))) actions.push(...enabledActions);
	return actions;
}
function extractSlackToolSend(args) {
	const action = args.action;
	if (action !== "sendMessage" && action !== "uploadFile" && action !== "send" && action !== "upload-file") return null;
	const extracted = extractToolSend(args, action);
	if (!extracted) return null;
	const nativeThreadTs = typeof args.threadTs === "string" ? normalizeSlackThreadTsCandidate(args.threadTs) : void 0;
	const replyTo = typeof args.replyTo === "string" ? normalizeSlackThreadTsCandidate(args.replyTo) : void 0;
	const threadTs = action === "send" ? resolveSlackThreadTsValue({
		replyToId: replyTo,
		threadId: extracted.threadId
	}) : action === "upload-file" ? normalizeSlackThreadTsCandidate(extracted.threadId) ?? replyTo : nativeThreadTs ?? normalizeSlackThreadTsCandidate(extracted.threadId);
	const threadSuppressed = extracted.threadSuppressed === true || args.topLevel === true || args.threadTs === null;
	return {
		...extracted,
		threadId: threadTs ?? extracted.threadId,
		...!threadTs && !extracted.threadId && !threadSuppressed ? { threadImplicit: true } : {},
		...threadSuppressed ? { threadSuppressed: true } : {}
	};
}
// extensions/slack/src/message-tool-api.ts
const SLACK_MESSAGE_ID_ACTIONS = [
	"react",
	"reactions",
	"edit",
	"delete",
	"pin",
	"unpin"
];
function createSlackFileActionSchema() {
	return { fileId: Type.Optional(Type.String({ description: "Slack file id, starting with \"F\" (for example F0B0LTT8M36). Required for action=\"download-file\". Read it from inbound Slack file metadata at event.files[].id. This is not the Slack message timestamp/messageId." })) };
}
function createSlackReactionEmojiSchema(emojiListAvailable) {
	const discoveryHint = emojiListAvailable ? " Discover workspace custom emoji with action:\"emoji-list\"." : "";
	return { emoji: Type.Optional(Type.String({ description: "Slack standard or workspace custom emoji shortcode (for example \"white_check_mark\" or \"+1\") or common emoji character (for example \"✅\"). Colons are optional." + discoveryHint })) };
}
function createSlackForcedMediaSchema() {
	const description = "Preserve original image bytes without image optimization. Slack still uploads a regular file; this does not convert it into a Slack document.";
	return {
		forceDocument: Type.Optional(Type.Boolean({ description })),
		asDocument: Type.Optional(Type.Boolean({ description: `Alias for forceDocument. ${description}` }))
	};
}
function createSlackMessageIdActionSchema() {
	const description = "Slack message timestamp/message id (for example \"1777423717.666499\"). Used by react, reactions, edit, delete, pin, and unpin actions. React defaults to the current inbound message when available. Not used by download-file, which requires fileId from event.files[].id.";
	return {
		messageId: Type.Optional(Type.String({ description })),
		message_id: Type.Optional(Type.String({ description: `${description} Alias for messageId.` }))
	};
}
function createSlackSendActionSchema() {
	return {
		...createSlackForcedMediaSchema(),
		topLevel: Type.Optional(Type.Boolean({ description: "Slack-only opt-out for action=\"send\" from a threaded same-channel context. Set true to post a new parent-channel message instead of inheriting the current Slack thread. `threadId: null` is accepted as the same top-level request." })),
		replyBroadcast: Type.Optional(Type.Boolean({ description: "Slack-only opt-in for action=\"send\" thread replies. Set true with threadId or replyTo on text/block sends to also broadcast the reply to the parent channel. Not supported for media or upload-file." }))
	};
}
function createSlackTopLevelActionSchema() {
	return {
		...createSlackForcedMediaSchema(),
		topLevel: Type.Optional(Type.Boolean({ description: "Slack-only opt-out from threaded same-channel context. Set true to post at the channel root instead of inheriting the current Slack thread." }))
	};
}
function describeSlackMessageTool({ cfg, accountId }) {
	const actions = listSlackMessageActions(cfg, accountId);
	const schema = [];
	if (actions.includes("conversation-open")) schema.push({
		actions: ["conversation-open"],
		visibility: "all-configured",
		properties: { userIds: Type.Optional(Type.Array(Type.String({ pattern: "^[UW][A-Z0-9]+$" }), {
			minItems: 1,
			maxItems: 8,
			uniqueItems: true,
			description: "Slack conversation-open: 1-8 other member IDs. One opens a DM; multiple open or reuse a group DM. Exclude the calling account. Use the returned target with action=\"send\". teamId defaults to the trusted current workspace for the selected account; detached Enterprise operations require it."
		})) }
	});
	if (actions.includes("channel-list")) schema.push({
		actions: ["channel-list"],
		properties: { types: Type.Optional(Type.Array(stringEnum(SLACK_CONVERSATION_LIST_TYPES), {
			minItems: 1,
			uniqueItems: true,
			description: "Slack channel-list conversation types. Default: [\"public_channel\",\"private_channel\"]; add \"im\" or \"mpim\" to list DMs. Archived conversations need includeArchived. Pass nextPageToken as pageToken until it is absent; a page may hold fewer results than limit. Read a result with action=\"read\" and its id as channelId."
		})) }
	});
	const readAsActions = ["read", "channel-list"].filter((action) => actions.includes(action));
	if (readAsActions.length > 0) schema.push({
		actions: readAsActions,
		visibility: "all-configured",
		properties: { readAs: Type.Optional(stringEnum(["bot", "user"], { description: "Slack token for read and channel-list. Omit for the account default (the user token when configured, else the bot token). \"bot\" forces the bot token; \"user\" requires a configured user token." })) }
	});
	for (const [action, createProperties] of [
		["download-file", createSlackFileActionSchema],
		["send", createSlackSendActionSchema],
		["upload-file", createSlackTopLevelActionSchema],
		["react", () => createSlackReactionEmojiSchema(actions.includes("emoji-list"))]
	]) if (actions.includes(action)) schema.push({
		properties: createProperties(),
		actions: action === "react" ? ["react", "reactions"] : [action]
	});
	const messageIdActions = SLACK_MESSAGE_ID_ACTIONS.filter((action) => actions.includes(action));
	if (messageIdActions.length > 0) schema.push({
		properties: createSlackMessageIdActionSchema(),
		actions: messageIdActions
	});
	return {
		actions,
		capabilities: actions.includes("send") ? ["presentation"] : [],
		schema: schema.length > 0 ? schema : null
	};
}
export { extractSlackToolSend as n, listSlackMessageActions as r, describeSlackMessageTool as t };
