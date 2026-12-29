import { n as collectDiscordStatusIssues, t as discordPlugin } from "./.setup/channel-BUsjXa0L.mjs";
import { t as discordSetupPlugin } from "./.setup/channel.setup-DwNdlJ-Z.mjs";
import { n as handleDiscordSubagentDeliveryTargetAsync, r as handleDiscordSubagentEnded, t as handleDiscordSubagentDeliveryTarget } from "./.setup/subagent-hooks-CSMApGA8.mjs";
import { t as inspectDiscordAccount } from "./.setup/account-inspect-RDP6UP_c.mjs";
import { c as resolveDefaultDiscordAccountId, d as resolveDiscordAccountConfig, i as listDiscordAccountIds, l as resolveDiscordAccount, m as resolveDiscordMaxLinesPerMessage, o as listEnabledDiscordAccounts, s as mergeDiscordAccountConfig, t as createDiscordActionGate } from "./.setup/accounts-DWnuqEiR.mjs";
import { t as tryHandleDiscordMessageActionGuildAdmin } from "./.setup/handle-action.guild-admin-BbLmXCyR.mjs";
import { i as requestDiscord, n as DiscordApiError, r as fetchDiscord } from "./.setup/api-Dom2CZKh.mjs";
import { _ as parseDiscordComponentCustomId, b as parseDiscordModalCustomIdForInteraction, c as DISCORD_COMPONENT_CUSTOM_ID_KEY, d as buildDiscordComponentCustomId, f as buildDiscordModalCustomId, l as DISCORD_MODAL_CUSTOM_ID_KEY, t as buildDiscordInteractiveComponents, v as parseDiscordComponentCustomIdForInteraction, y as parseDiscordModalCustomId } from "./.setup/shared-interactive-l68QJw6G.mjs";
import { a as buildDiscordComponentMessage, i as createDiscordFormModal, l as readDiscordComponentSpec, n as formatDiscordComponentEventText, o as buildDiscordComponentMessageFlags, r as DiscordFormModal, s as DISCORD_COMPONENT_ATTACHMENT_PREFIX, u as resolveDiscordComponentAttachmentName } from "./.setup/components-CE-Cy9PR.mjs";
import { n as listDiscordDirectoryGroupsFromConfig, r as listDiscordDirectoryPeersFromConfig } from "./.setup/directory-config-DbdXDlXk.mjs";
import { A as shouldSuppressLocalDiscordExecApprovalPrompt, D as getDiscordExecApprovalApprovers, O as isDiscordExecApprovalApprover, k as isDiscordExecApprovalClientEnabled, l as resolveDiscordGroupRequireMention, u as resolveDiscordGroupToolPolicy } from "./.setup/outbound-session-route-Dmz64S03.mjs";
import { c as normalizeDiscordMessagingTarget, l as normalizeDiscordOutboundTarget, o as looksLikeDiscordTargetId } from "./.setup/send.receipt-N42OvzoG.mjs";
import { t as fetchPluralKitMessageInfo } from "./.setup/pluralkit-DfqpiQnR.mjs";
import { i as probeDiscord, n as fetchDiscordApplicationSummary, r as parseApplicationIdFromToken, s as resolveDiscordPrivilegedIntentsFromFlags, t as fetchDiscordApplicationId } from "./.setup/probe-CLis10xS.mjs";
import { t as normalizeExplicitDiscordSessionKey } from "./.setup/session-key-normalization-Cfvze5hd.mjs";
import { a as parseDiscordTarget, o as resolveDiscordChannelId } from "./.setup/target-parsing-B6Rp9gz0.mjs";
import { n as resolveDiscordTarget } from "./.setup/target-resolver-D3dZM0_p.mjs";
import { t as collectDiscordSecurityAuditFindings } from "./.setup/security-audit-CTwisG7c.mjs";
import { i as DISCORD_DEFAULT_LISTENER_TIMEOUT_MS, n as DISCORD_ATTACHMENT_TOTAL_TIMEOUT_MS, r as DISCORD_DEFAULT_INBOUND_WORKER_TIMEOUT_MS, t as DISCORD_ATTACHMENT_IDLE_TIMEOUT_MS } from "./.setup/timeouts-CT9hnmo4.mjs";
import { resolveOpenProviderRuntimeGroupPolicy as resolveDiscordRuntimeGroupPolicy } from "openclaw/plugin-sdk/runtime-group-policy";
// extensions/discord/api.ts
const handleDiscordMessageAction = async (...args) => (await import("./.setup/handle-action-BvOvzJ7B.mjs")).handleDiscordMessageAction(...args);
/**
* @deprecated Shipped `@openclaw/discord/api` compatibility only. Use native
* `AbortSignal.any` after filtering optional signals. Removal with the next
* plugin-SDK major.
*/
function mergeAbortSignals(signals) {
	const activeSignals = signals.filter((signal) => Boolean(signal));
	return activeSignals.length > 1 ? AbortSignal.any(activeSignals) : activeSignals[0];
}
export { DISCORD_ATTACHMENT_IDLE_TIMEOUT_MS, DISCORD_ATTACHMENT_TOTAL_TIMEOUT_MS, DISCORD_COMPONENT_ATTACHMENT_PREFIX, DISCORD_COMPONENT_CUSTOM_ID_KEY, DISCORD_DEFAULT_INBOUND_WORKER_TIMEOUT_MS, DISCORD_DEFAULT_LISTENER_TIMEOUT_MS, DISCORD_MODAL_CUSTOM_ID_KEY, DiscordApiError, DiscordFormModal, buildDiscordComponentCustomId, buildDiscordComponentMessage, buildDiscordComponentMessageFlags, buildDiscordInteractiveComponents, buildDiscordModalCustomId, collectDiscordSecurityAuditFindings, collectDiscordStatusIssues, createDiscordActionGate, createDiscordFormModal, discordPlugin, discordSetupPlugin, fetchDiscord, fetchDiscordApplicationId, fetchDiscordApplicationSummary, fetchPluralKitMessageInfo, formatDiscordComponentEventText, getDiscordExecApprovalApprovers, handleDiscordMessageAction, handleDiscordSubagentDeliveryTarget, handleDiscordSubagentDeliveryTargetAsync, handleDiscordSubagentEnded, inspectDiscordAccount, isDiscordExecApprovalApprover, isDiscordExecApprovalClientEnabled, listDiscordAccountIds, listDiscordDirectoryGroupsFromConfig, listDiscordDirectoryPeersFromConfig, listEnabledDiscordAccounts, looksLikeDiscordTargetId, mergeAbortSignals, mergeDiscordAccountConfig, normalizeDiscordMessagingTarget, normalizeDiscordOutboundTarget, normalizeExplicitDiscordSessionKey, parseApplicationIdFromToken, parseDiscordComponentCustomId, parseDiscordComponentCustomIdForInteraction as parseDiscordComponentCustomIdForCarbon, parseDiscordComponentCustomIdForInteraction, parseDiscordModalCustomId, parseDiscordModalCustomIdForInteraction as parseDiscordModalCustomIdForCarbon, parseDiscordModalCustomIdForInteraction, parseDiscordTarget as parseDiscordSendTarget, parseDiscordTarget, probeDiscord, readDiscordComponentSpec, requestDiscord, resolveDefaultDiscordAccountId, resolveDiscordAccount, resolveDiscordAccountConfig, resolveDiscordChannelId, resolveDiscordComponentAttachmentName, resolveDiscordGroupRequireMention, resolveDiscordGroupToolPolicy, resolveDiscordMaxLinesPerMessage, resolveDiscordPrivilegedIntentsFromFlags, resolveDiscordRuntimeGroupPolicy, resolveDiscordTarget, shouldSuppressLocalDiscordExecApprovalPrompt, tryHandleDiscordMessageActionGuildAdmin };
