import { P as SLACK_QUESTION_FINALIZATION_BLOCKS, W as resolveSlackQuestionActionIds } from "./probe-CxfqU0JR.mjs";
import { createMessageReceiptFromOutboundResults } from "openclaw/plugin-sdk/channel-outbound";
import { jsonResult } from "openclaw/plugin-sdk/tool-results";
// extensions/slack/src/send-results.ts
const teamKey = Symbol.for("openclaw.messageAction.teamId");
const acceptedTextKey = Symbol("slack.acceptedPostText");
function annotateSlackPostResult(result, teamId, blocks, acceptedText) {
	const parts = result.receipt.parts;
	for (const part of parts) {
		if (teamId) part[teamKey] = teamId;
		if (acceptedText !== void 0) part[acceptedTextKey] = acceptedText;
	}
	const slackQuestionActionIds = resolveSlackQuestionActionIds(blocks);
	return slackQuestionActionIds.length ? {
		...result,
		meta: {
			...result.meta,
			slackQuestionActionIds,
			[SLACK_QUESTION_FINALIZATION_BLOCKS]: blocks
		}
	} : result;
}
function slackActionSendResult(results) {
	const result = mergeSlackSendResults(results);
	const parts = result.receipt?.parts ?? [];
	const first = parts[0];
	const channelId = first?.raw?.channelId;
	const teamId = first?.[teamKey]?.toUpperCase();
	const sameRoute = channelId && results.every((r) => r.receipt?.parts.length) && parts.every((part) => part.raw?.channelId === channelId && part[teamKey]?.toUpperCase() === teamId && part[acceptedTextKey] !== void 0);
	return Object.assign(jsonResult({
		ok: true,
		result
	}), { [Symbol.for("openclaw.messageAction.sentPost")]: {
		channelId: sameRoute ? channelId : "",
		...sameRoute && teamId ? { teamId } : {},
		messageIds: sameRoute ? result.receipt.platformMessageIds : [],
		text: sameRoute && parts.length === 1 ? first?.[acceptedTextKey] ?? "" : ""
	} });
}
function slackPostMutationResult(target, accountId, messageId, text) {
	return Object.assign(jsonResult({ ok: true }), { [Symbol.for("openclaw.messageAction.appliedMutation")]: {
		channelId: target.channelId,
		teamId: target.teamId?.toUpperCase(),
		accountId,
		messageId,
		...text === void 0 ? {} : { text }
	} });
}
function createSlackSendReceiptFromResults(results, threadTs) {
	const receipt = createMessageReceiptFromOutboundResults({
		results,
		threadId: threadTs
	});
	const thread = threadTs ? { threadId: threadTs } : {};
	for (const [index, part] of receipt.parts.entries()) Object.assign(part, {
		index,
		...thread
	});
	return Object.assign(receipt, thread);
}
function mergeSlackSendResults(results) {
	const lastResult = results.at(-1);
	if (!lastResult) throw new Error("Slack send plan produced no delivery.");
	if (results.length === 1) return lastResult;
	const receipt = createSlackSendReceiptFromResults(results);
	const questionResult = results.find((result) => result.meta?.slackQuestionActionIds.length);
	return {
		...lastResult,
		receipt,
		...questionResult?.meta ? { meta: {
			...questionResult.meta,
			slackQuestionMessageId: questionResult.meta.slackQuestionMessageId ?? questionResult.messageId
		} } : {}
	};
}
export { slackPostMutationResult as a, slackActionSendResult as i, createSlackSendReceiptFromResults as n, mergeSlackSendResults as r, annotateSlackPostResult as t };
