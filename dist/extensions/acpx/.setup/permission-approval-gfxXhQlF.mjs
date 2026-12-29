import { DEFAULT_PLUGIN_APPROVAL_TIMEOUT_MS } from "openclaw/plugin-sdk/approval-runtime";
// extensions/acpx/src/permission-approval.ts
const AGY_SECURITY_WARNING = "agy.security.warning";
function denyPermissionOnce(request) {
	const rejectOnce = request.raw.options.find((option) => option.kind === "reject_once");
	return rejectOnce ? {
		outcome: "selected",
		optionId: rejectOnce.optionId
	} : { outcome: "cancel" };
}
function hasAgentWarning(request) {
	return readAgentWarning(request) !== void 0;
}
function readAgentWarning(request) {
	for (const meta of [request.raw._meta, request.raw.toolCall._meta]) {
		const warning = meta?.[AGY_SECURITY_WARNING];
		if (typeof warning === "string" && warning.trim()) return warning.trim();
	}
}
async function resolveAcpPermissionRequest(params) {
	const { request, signal } = params;
	const allowOnce = request.raw.options.find((option) => option.kind === "allow_once");
	const warning = readAgentWarning(request);
	const outcome = await params.approvals.request({
		title: `${params.label} permission request`,
		description: request.raw.toolCall.title ?? "Native tool action",
		detail: JSON.stringify(request.raw.toolCall),
		...warning ? { warning } : {},
		toolName: request.inferredKind ?? "other",
		toolCallId: request.raw.toolCall.toolCallId,
		canAllow: allowOnce !== void 0,
		signal
	});
	if (signal.aborted || outcome.decision === null && outcome.reason === "cancelled") return { outcome: "cancel" };
	if (outcome.decision === "allow" && allowOnce) return {
		outcome: "selected",
		optionId: allowOnce.optionId
	};
	if (outcome.decision === null && outcome.reason !== "expired" && params.onUnresolved === "fallback") return;
	return denyPermissionOnce(request);
}
function hostCapabilityApprovals(host) {
	return { request: async (request) => {
		const requested = await host.requestApproval({
			title: request.title,
			description: request.warning ? `${request.warning}\n\n${request.description}` : request.description,
			...request.detail !== void 0 ? { detail: request.detail } : {},
			signal: request.signal,
			severity: "warning",
			toolName: request.toolName,
			...request.toolCallId ? { toolCallId: request.toolCallId } : {},
			allowedDecisions: request.canAllow ? ["allow-once", "deny"] : ["deny"],
			timeoutMs: DEFAULT_PLUGIN_APPROVAL_TIMEOUT_MS,
			transportTimeoutMs: DEFAULT_PLUGIN_APPROVAL_TIMEOUT_MS + 1e4
		});
		const result = requested?.id ? await host.waitForApproval({
			approvalId: requested.id,
			timeoutMs: DEFAULT_PLUGIN_APPROVAL_TIMEOUT_MS,
			transportTimeoutMs: DEFAULT_PLUGIN_APPROVAL_TIMEOUT_MS + 1e4,
			signal: request.signal
		}) : void 0;
		request.signal.throwIfAborted();
		const decision = result?.decision ?? requested?.decision;
		if (decision === "allow-once" && request.canAllow) return { decision: "allow" };
		return decision ? { decision: "deny" } : {
			decision: null,
			reason: result?.terminalReason === "no-route" ? "no-route" : "expired"
		};
	} };
}
export { resolveAcpPermissionRequest as i, hasAgentWarning as n, hostCapabilityApprovals as r, denyPermissionOnce as t };
