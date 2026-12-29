import { _ as provider_http_exports, t as sendMessageSlack } from "./send-bhs1T1gW.mjs";
import { At as isSlackAnyNativeApprovalClientEnabled, J as SLACK_APPROVAL_HEADER_BLOCK_ID, M as truncateSlackTextByUtf8Bytes, Rt as shouldHandleSlackNativeApprovalRequest, St as SLACK_EDIT_TEXT_MAX_BYTES, Tt as SLACK_TEXT_LIMIT, i as setSlackSessionStatus, in as normalizeSlackApproverId, j as truncateSlackText, kt as escapeSlackMrkdwn } from "./probe-CxfqU0JR.mjs";
import { n as runSlackApprovalMessageUpdate } from "./approval-message-updates-HlmG8Bpb.mjs";
import { s as getSlackListenerWriteClient } from "./client-zQIOzq2i.mjs";
import { o as resolveSlackReplyBlocks } from "./reply-blocks-CtnCm8fB.mjs";
import { a as parseSlackTarget } from "./target-parsing-qS24bbam.mjs";
import { asBoolean, normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
import { buildChannelApprovalNativeTargetKey } from "openclaw/plugin-sdk/approval-native-runtime";
import { buildApprovalPresentationFromActionDescriptors, resolveExecApprovalReviewUrl, truncateExecApprovalCommand } from "openclaw/plugin-sdk/approval-reply-runtime";
import { WebAPIHTTPError, WebAPIPlatformError, WebAPIRateLimitedError } from "@slack/web-api";
import { classifyTransientNetworkErrorCode } from "openclaw/plugin-sdk/retry-runtime";
import { logError } from "openclaw/plugin-sdk/logging-core";
import { PlatformMessageNotDispatchedError, collectErrorGraphCandidates, extractErrorCode } from "openclaw/plugin-sdk/error-runtime";
import { formatChannelApprovalResolvedLabel } from "openclaw/plugin-sdk/approval-runtime";
import { createChannelApprovalNativeRuntimeAdapterAsync } from "openclaw/plugin-sdk/approval-handler-runtime";
// extensions/slack/src/approval-handler.runtime.ts
function isDefinitelyRejectedApprovalSend(error) {
	return collectErrorGraphCandidates(error, (entry) => [entry.cause, entry.original]).some((entry) => {
		const code = extractErrorCode(entry);
		return entry instanceof PlatformMessageNotDispatchedError || entry instanceof WebAPIRateLimitedError || entry instanceof WebAPIPlatformError && asBoolean(entry.data.ok) === false && !["internal_error", "fatal_error"].includes(entry.data.error) || entry instanceof WebAPIHTTPError && entry.statusCode >= 400 && entry.statusCode < 500 && entry.statusCode !== 408 || classifyTransientNetworkErrorCode(code) === "pre-connect" || code === "EHOSTUNREACH" || code === "UND_ERR_DNS_RESOLVE_FAILED" || Boolean((0, provider_http_exports.inspectTlsCertificateError)(entry)?.code);
	});
}
const SLACK_CONTEXT_ELEMENTS_MAX = 10;
const SLACK_TEXT_OBJECT_MAX = 3e3;
function resolveHandlerContext(params) {
	const context = params.context;
	const accountId = normalizeOptionalString(params.accountId) ?? "";
	if (!context?.app || !accountId) return null;
	return {
		accountId,
		context
	};
}
function escapeSlackCodeText(text) {
	return escapeSlackMrkdwn(text).replace(/``(?=`)/g, "``​");
}
function formatSlackApprover(resolvedBy) {
	const normalized = resolvedBy ? normalizeSlackApproverId(resolvedBy) : void 0;
	if (normalized) return `<@${normalized}>`;
	const trimmed = normalizeOptionalString(resolvedBy);
	return trimmed ? escapeSlackMrkdwn(trimmed) : null;
}
function buildSlackMetadataContextBlock(lines) {
	const visibleLineCount = lines.length > SLACK_CONTEXT_ELEMENTS_MAX ? 9 : lines.length;
	const elements = lines.slice(0, visibleLineCount).map((line) => ({
		type: "mrkdwn",
		text: truncateSlackText(line, SLACK_TEXT_OBJECT_MAX, "preserve")
	}));
	if (lines.length > SLACK_CONTEXT_ELEMENTS_MAX) elements.push({
		type: "mrkdwn",
		text: `…+${lines.length - visibleLineCount} more`
	});
	return elements.length > 0 ? {
		type: "context",
		elements
	} : void 0;
}
function buildSlackApprovalSection(text, blockId) {
	return {
		type: "section",
		...blockId ? { block_id: blockId } : {},
		text: {
			type: "mrkdwn",
			text
		}
	};
}
const APPROVAL_TEXT_LIMIT = 2600;
function buildSlackApprovalPayload(input, cfg) {
	const { phase, view } = input;
	const isPlugin = view.approvalKind === "plugin";
	const isSystemAgent = view.approvalKind === "system-agent";
	const approvalName = isPlugin ? "Plugin" : isSystemAgent ? "OpenClaw change" : "Exec";
	let heading;
	let description;
	if (phase === "pending") {
		heading = `*${approvalName} approval required*`;
		description = view.approvalKind === "plugin" ? escapeSlackMrkdwn(normalizeOptionalString(view.description) ?? "A plugin action needs your approval.") : isSystemAgent ? "An OpenClaw change needs your approval." : "A command needs your approval.";
	} else if (phase === "resolved") {
		heading = `*${approvalName} approval: ${formatChannelApprovalResolvedLabel(view)}*`;
		const resolvedBy = formatSlackApprover(view.resolvedBy);
		description = resolvedBy ? `Resolved by ${resolvedBy}.` : "Resolved.";
	} else {
		heading = `*${approvalName} approval expired*`;
		description = "This approval request expired before it was resolved.";
	}
	const metadata = isPlugin ? [{
		label: "Approval ID",
		value: view.approvalId
	}, ...view.metadata] : view.metadata;
	const bodyLabel = isPlugin ? "*Request*" : isSystemAgent ? "*Change*" : "*Command*";
	const bodyText = isPlugin ? view.title : view.commandText;
	const escapeBody = isPlugin ? escapeSlackMrkdwn : escapeSlackCodeText;
	const renderBody = (escaped) => isPlugin ? escaped : `\`\`\`\n${escaped}\n\`\`\``;
	const metadataLines = isPlugin || phase === "pending" ? metadata.map(({ label, value }) => `*${label}:* ${escapeSlackMrkdwn(value)}`) : [];
	const truncateBody = (max) => phase === "pending" && !isPlugin ? truncateExecApprovalCommand(bodyText, max) : truncateSlackText(bodyText, max, "preserve");
	const escapeBodyWithin = (max) => {
		let cut = truncateBody(max);
		let escaped = escapeBody(cut);
		while (escaped.length > max) {
			cut = truncateBody(Math.floor(cut.length * max / escaped.length));
			escaped = escapeBody(cut);
		}
		return {
			cut,
			escaped
		};
	};
	const textBeforeBody = [
		heading,
		description,
		"",
		bodyLabel
	].join("\n");
	const fallbackBody = escapeBodyWithin(Math.max(0, SLACK_TEXT_LIMIT - textBeforeBody.length - 9)).escaped;
	const text = [
		textBeforeBody,
		renderBody(fallbackBody),
		...metadataLines
	].join("\n");
	const headerDescription = isPlugin && phase === "pending" ? truncateSlackText(description, APPROVAL_TEXT_LIMIT, "preserve") : description;
	const { cut: bodyCut, escaped: bodyPreview } = escapeBodyWithin(APPROVAL_TEXT_LIMIT);
	const blocks = [buildSlackApprovalSection(`${heading}\n${headerDescription}`, phase === "pending" ? SLACK_APPROVAL_HEADER_BLOCK_ID : void 0), buildSlackApprovalSection(`${bodyLabel}\n${renderBody(bodyPreview)}`)];
	const metadataBlock = buildSlackMetadataContextBlock(metadataLines);
	if (metadataBlock) blocks.push(metadataBlock);
	if (phase === "pending") {
		const reviewUrl = cfg && !isPlugin && bodyCut !== bodyText ? resolveExecApprovalReviewUrl(cfg, view.approvalId) : void 0;
		if (reviewUrl) blocks.push(buildSlackApprovalSection(`<${reviewUrl}|Review in OpenClaw>`));
		blocks.push(...resolveSlackReplyBlocks({
			text: "",
			presentation: buildApprovalPresentationFromActionDescriptors(view.actions)
		}) ?? []);
	}
	return {
		text,
		blocks
	};
}
const slackApprovalNativeRuntime = createChannelApprovalNativeRuntimeAdapterAsync({
	eventKinds: [
		"exec",
		"plugin",
		"system-agent"
	],
	availability: {
		isConfigured: (params) => {
			const resolved = resolveHandlerContext(params);
			return resolved ? isSlackAnyNativeApprovalClientEnabled({
				cfg: params.cfg,
				accountId: resolved.accountId
			}) : false;
		},
		shouldHandle: async (params) => {
			const resolved = resolveHandlerContext(params);
			if (!resolved) return false;
			return shouldHandleSlackNativeApprovalRequest({
				cfg: params.cfg,
				accountId: resolved.accountId,
				approvalKind: params.approvalKind,
				request: params.request
			});
		}
	},
	presentation: {
		buildPendingPayload: ({ cfg, view }) => buildSlackApprovalPayload({
			phase: "pending",
			view
		}, cfg),
		buildResolvedResult: ({ view }) => ({
			kind: "update",
			payload: buildSlackApprovalPayload({
				phase: "resolved",
				view
			})
		}),
		buildExpiredResult: ({ view }) => ({
			kind: "update",
			payload: buildSlackApprovalPayload({
				phase: "expired",
				view
			})
		})
	},
	transport: {
		prepareTarget: ({ plannedTarget }) => {
			const parsed = parseSlackTarget(plannedTarget.target.to, { defaultKind: "channel" });
			if (!parsed) throw new Error("Slack approval delivery target is missing");
			return {
				dedupeKey: buildChannelApprovalNativeTargetKey(plannedTarget.target),
				target: {
					to: `${parsed.kind}:${parsed.id}`,
					threadTs: plannedTarget.target.threadId != null ? String(plannedTarget.target.threadId) : void 0,
					teamId: parsed.teamId
				}
			};
		},
		deliverPending: async ({ cfg, accountId, context, preparedTarget, pendingPayload, onDeliveryUncertain }) => {
			const resolved = resolveHandlerContext({
				cfg,
				accountId,
				context
			});
			if (!resolved) return null;
			const client = resolveApprovalClient(resolved.context, preparedTarget.teamId);
			const to = await resolveApprovalChannel(client, preparedTarget.to, preparedTarget.teamId);
			const eventScope = preparedTarget.teamId ? {
				teamId: preparedTarget.teamId,
				client,
				writeClient: getSlackListenerWriteClient({
					listenerClient: client,
					teamId: preparedTarget.teamId,
					clientOptions: resolved.context.app.webClientOptions
				})
			} : void 0;
			let dispatched = false;
			const message = await sendMessageSlack(to, pendingPayload.text, {
				cfg,
				accountId: resolved.accountId,
				threadTs: preparedTarget.threadTs,
				blocks: pendingPayload.blocks,
				eventScope,
				onPlatformSendDispatch: async () => {
					dispatched = true;
				}
			}).catch((error) => {
				if (dispatched && !isDefinitelyRejectedApprovalSend(error)) onDeliveryUncertain?.();
				throw error;
			});
			await setSlackSessionStatus({
				client,
				channelId: message.channelId,
				threadTs: preparedTarget.threadTs,
				status: "suspended"
			});
			return {
				channelId: message.channelId,
				messageTs: message.messageId,
				threadTs: preparedTarget.threadTs,
				teamId: preparedTarget.teamId
			};
		},
		updateEntry: async ({ cfg, accountId, context, entry, payload, phase }) => {
			const resolved = resolveHandlerContext({
				cfg,
				accountId,
				context
			});
			if (!resolved) return;
			const client = resolveApprovalClient(resolved.context, entry.teamId);
			const { channelId, messageTs } = entry;
			const { text, blocks } = payload;
			try {
				await runSlackApprovalMessageUpdate({
					accountId: resolved.accountId,
					channelId,
					messageTs
				}, () => client.chat.update({
					channel: channelId,
					ts: messageTs,
					text: truncateSlackTextByUtf8Bytes(text, SLACK_EDIT_TEXT_MAX_BYTES),
					blocks
				}));
			} catch (err) {
				logError(`slack approvals: failed to update message: ${String(err)}`);
			}
			await setSlackSessionStatus({
				client,
				channelId: entry.channelId,
				threadTs: entry.threadTs,
				status: phase === "resolved" ? "processing" : "active"
			});
		}
	},
	observe: { onDeliveryError: ({ error, request }) => {
		logError(`slack approvals: failed to deliver approval ${request.id}: ${String(error)}`);
	} }
});
function resolveApprovalClient(context, teamId) {
	if (!teamId) return context.app.client;
	if (!context.enterprise) {
		if (!context.workspaceTeamId || context.workspaceTeamId.toUpperCase() !== teamId.toUpperCase()) throw new Error("Slack approval workspace does not match the authenticated installation");
		return context.app.client;
	}
	const client = context.resolveClient?.(teamId);
	if (!client) throw new Error("Slack Enterprise Grid approval client is unavailable");
	return client;
}
async function resolveApprovalChannel(client, target, teamId) {
	if (!teamId) return target;
	const parsed = parseSlackTarget(target, { defaultKind: "channel" });
	if (!parsed) throw new Error("Slack approval delivery target is missing");
	if (parsed.kind === "channel") return `channel:${parsed.id}`;
	const opened = await client.conversations.open({
		users: parsed.id,
		return_im: true
	});
	const channelId = normalizeOptionalString(opened.channel?.id);
	if (!channelId) throw new Error("Slack approval DM did not return a channel id");
	return `channel:${channelId}`;
}
export { slackApprovalNativeRuntime };
