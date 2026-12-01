import { r as resolveDefaultSignalAccountId } from "./accounts-CUmmZ1Pr.mjs";
import { d as normalizeSignalMessagingTarget } from "./identity-B6ABNWe_.mjs";
import { a as resolveSignalTarget } from "./approval-auth-BhIfyqJx.mjs";
import { a as registerSignalApprovalReactionTarget, c as resolveSignalApprovalTargetAuthorKeys, l as unregisterSignalApprovalReactionTarget, r as hasSignalApprovalReactionApprovers, s as resolveSignalApprovalConversationKey } from "./approval-reactions-CKHDeX_L.mjs";
import { r as sendTypingSignal, t as sendMessageSignal } from "./send-DvqjOT9X.mjs";
import { DEFAULT_ACCOUNT_ID } from "openclaw/plugin-sdk/account-id";
import { buildOutboundSessionContext, sendDurableMessageBatch } from "openclaw/plugin-sdk/channel-outbound";
import { normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
import { buildChannelApprovalNativeTargetKey } from "openclaw/plugin-sdk/approval-native-runtime";
import { buildApprovalReactionPendingContent } from "openclaw/plugin-sdk/approval-reaction-runtime";
import { createSubsystemLogger } from "openclaw/plugin-sdk/runtime-env";
import { buildChannelApprovalExpiredText, buildChannelApprovalResolvedText, createChannelApprovalNativeRuntimeAdapterAsync, resolvePreparedApprovalAccountId } from "openclaw/plugin-sdk/approval-handler-runtime";
// extensions/signal/src/approval-handler.runtime.ts
const log = createSubsystemLogger("signal/approvals");
function readSignalApprovalRuntimeContext(context) {
	const value = context;
	return {
		baseUrl: normalizeOptionalString(value?.baseUrl),
		account: normalizeOptionalString(value?.account),
		accountUuid: normalizeOptionalString(value?.accountUuid)
	};
}
async function sendSignalApprovalMessage(params) {
	const { baseUrl, account } = params.target;
	const sent = await sendDurableMessageBatch({
		cfg: params.cfg,
		channel: "signal",
		to: params.target.to,
		accountId: params.target.accountId,
		payloads: [{ text: params.text }],
		skipQueue: true,
		deps: { signal: (to, text, opts) => sendMessageSignal(to, text, {
			...opts,
			...baseUrl ? { baseUrl } : {},
			...account ? { account } : {}
		}) },
		session: buildOutboundSessionContext({
			cfg: params.cfg,
			sessionKey: params.request.request.sessionKey,
			agentId: params.request.request.agentId
		})
	});
	if (sent.status === "failed" || sent.status === "partial_failed") throw sent.error;
	return sent.results.at(-1)?.messageId;
}
const signalApprovalNativeRuntime = createChannelApprovalNativeRuntimeAdapterAsync({
	eventKinds: [
		"exec",
		"plugin",
		"system-agent"
	],
	availability: {
		isConfigured: ({ context }) => Boolean(context),
		shouldHandle: ({ context }) => Boolean(context)
	},
	presentation: {
		buildPendingPayload: buildApprovalReactionPendingContent,
		buildResolvedResult: ({ request, resolved, view }) => ({
			kind: "update",
			payload: { text: buildChannelApprovalResolvedText({
				request,
				resolved,
				view
			}) }
		}),
		buildExpiredResult: ({ request, view }) => ({
			kind: "update",
			payload: { text: buildChannelApprovalExpiredText({
				request,
				view
			}) }
		})
	},
	transport: {
		prepareTarget: ({ cfg, plannedTarget, accountId, context }) => {
			const plannedAccountId = plannedTarget.target.accountId;
			const explicitAccountId = resolvePreparedApprovalAccountId({
				plannedAccountId,
				contextAccountId: accountId
			});
			const preparedAccountId = resolvePreparedApprovalAccountId({
				plannedAccountId,
				contextAccountId: accountId,
				fallbackAccountId: cfg ? resolveDefaultSignalAccountId(cfg) : DEFAULT_ACCOUNT_ID
			});
			const rawTo = plannedTarget.target.to;
			let to = normalizeSignalMessagingTarget(rawTo);
			if (cfg) try {
				to = resolveSignalTarget({
					cfg,
					accountId: explicitAccountId,
					input: rawTo
				})?.to ?? to;
			} catch {
				return null;
			}
			if (!to) return null;
			const runtimeContext = readSignalApprovalRuntimeContext(context);
			const targetAuthorKeys = resolveSignalApprovalTargetAuthorKeys({
				targetAuthor: runtimeContext.account,
				targetAuthorUuid: runtimeContext.accountUuid
			});
			const prepared = {
				to,
				accountId: preparedAccountId,
				...runtimeContext.baseUrl ? { baseUrl: runtimeContext.baseUrl } : {},
				...runtimeContext.account ? { account: runtimeContext.account } : {},
				targetAuthorKeys
			};
			return {
				dedupeKey: `${prepared.accountId}:${buildChannelApprovalNativeTargetKey({ to: prepared.to })}`,
				target: prepared
			};
		},
		deliverPending: async ({ cfg, preparedTarget, pendingPayload, request }) => {
			await sendTypingSignal(preparedTarget.to, {
				cfg,
				accountId: preparedTarget.accountId,
				...preparedTarget.baseUrl ? { baseUrl: preparedTarget.baseUrl } : {},
				...preparedTarget.account ? { account: preparedTarget.account } : {}
			}).catch(() => {});
			const reactionsActive = preparedTarget.targetAuthorKeys.length > 0 && hasSignalApprovalReactionApprovers({
				cfg,
				accountId: preparedTarget.accountId
			});
			const messageId = await sendSignalApprovalMessage({
				cfg,
				target: preparedTarget,
				text: (reactionsActive ? pendingPayload.reactionPayload : pendingPayload.manualFallbackPayload).text ?? "",
				request
			});
			if (!messageId || messageId === "unknown") return null;
			const conversationKey = resolveSignalApprovalConversationKey(preparedTarget.to);
			if (!conversationKey) return null;
			return {
				accountId: preparedTarget.accountId,
				to: preparedTarget.to,
				conversationKey,
				messageId,
				targetAuthorKeys: preparedTarget.targetAuthorKeys,
				reactionsActive,
				...preparedTarget.baseUrl ? { baseUrl: preparedTarget.baseUrl } : {},
				...preparedTarget.account ? { account: preparedTarget.account } : {}
			};
		},
		updateEntry: async ({ cfg, entry, payload, request }) => {
			await sendSignalApprovalMessage({
				cfg,
				target: entry,
				text: payload.text,
				request
			});
		}
	},
	interactions: {
		bindPending: async ({ entry, request, view, pendingPayload }) => {
			if (!entry.reactionsActive) return null;
			return await registerSignalApprovalReactionTarget({
				accountId: entry.accountId,
				conversationKey: entry.conversationKey,
				messageId: entry.messageId,
				approvalId: request.id,
				approvalKind: view.approvalKind,
				allowedDecisions: pendingPayload.reactionPayload.allowedDecisions,
				targetAuthorKeys: entry.targetAuthorKeys,
				route: {
					deliveryMode: "session",
					agentId: request.request.agentId ?? void 0,
					sessionKey: request.request.sessionKey ?? void 0
				},
				ttlMs: Math.max(1, view.expiresAtMs - Date.now())
			}) ? true : null;
		},
		unbindPending: ({ entry }) => unregisterSignalApprovalReactionTarget(entry),
		cancelDelivered: ({ entry }) => unregisterSignalApprovalReactionTarget(entry)
	},
	observe: { onDeliveryError: ({ error, request }) => {
		log.error(`signal approvals: failed to send request ${request.id}: ${String(error)}`);
	} }
});
export { signalApprovalNativeRuntime };
