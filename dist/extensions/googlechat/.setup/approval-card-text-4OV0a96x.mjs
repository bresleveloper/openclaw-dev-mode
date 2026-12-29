import { truncateUtf16Safe } from "openclaw/plugin-sdk/text-utility-runtime";
import { truncateExecApprovalCommand } from "openclaw/plugin-sdk/approval-reply-runtime";
// extensions/googlechat/src/approval-card-text.ts
const GOOGLECHAT_APPROVAL_COMMAND_LIMIT = 1800;
const MAX_TEXT_PARAGRAPH_CHARS = 1800;
function escapeGoogleChatApprovalCardText(text) {
	return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function buildGoogleChatApprovalCodeWidget(text) {
	const preview = truncateExecApprovalCommand(text, GOOGLECHAT_APPROVAL_COMMAND_LIMIT);
	return { textParagraph: { text: `${preview !== text ? "<b>Shortened command preview</b><br>" : ""}<pre><code>${escapeGoogleChatApprovalCardText(preview)}</code></pre>` } };
}
function buildGoogleChatApprovalTextWidget(text, format = "text") {
	const truncated = text.length <= MAX_TEXT_PARAGRAPH_CHARS ? text : `${truncateUtf16Safe(text, 1797)}...`;
	return { textParagraph: { text: format === "html" ? truncated : escapeGoogleChatApprovalCardText(truncated) } };
}
export { escapeGoogleChatApprovalCardText as i, buildGoogleChatApprovalCodeWidget as n, buildGoogleChatApprovalTextWidget as r, GOOGLECHAT_APPROVAL_COMMAND_LIMIT as t };
