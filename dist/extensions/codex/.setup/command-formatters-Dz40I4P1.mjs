import { r as isJsonObject } from "./protocol-CfYg6oj5.mjs";
import { l as summarizeCodexRateLimits, r as hasCodexRateLimitSnapshots, s as summarizeCodexAccountRateLimits } from "./rate-limits-BbNdo4JC.mjs";
import { normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
import { escapeChatDisplayText as escapeCodexChatText, sanitizeChatDisplayText } from "openclaw/plugin-sdk/string-normalization-runtime";
// extensions/codex/src/command-account-email.ts
function isLikelyEmailAddress(value) {
	return /^[^\s@<>()[\]`]+@[^\s@<>()[\]`]+\.[^\s@<>()[\]`]+$/.test(value);
}
// extensions/codex/src/command-formatters.ts
function formatCodexStatus(probes) {
	return [
		`Codex app-server: ${probes.models.ok || probes.account.ok || probes.limits.ok || probes.mcps.ok || probes.skills.ok ? "connected" : "unavailable"}`,
		`Models: ${formatProbe(probes.models, ({ models }) => models.map((model) => formatCodexDisplayText(model.id)).slice(0, 8).join(", ") || "none")}`,
		`Account: ${formatProbe(probes.account, formatCodexAccountSummary)}`,
		`Rate limits: ${formatProbe(probes.limits, formatCodexRateLimitSummary)}`,
		`MCP servers: ${formatProbe(probes.mcps, summarizeArrayLike)}`,
		`Skills: ${formatProbe(probes.skills, summarizeCodexSkills)}`
	].join("\n");
}
function formatProbe(probe, format) {
	return probe.ok ? format(probe.value) : formatCodexDisplayText(probe.error);
}
function formatModels(result) {
	if (result.models.length === 0) return "No Codex app-server models returned.";
	return [
		"Codex models:",
		...result.models.map((model) => `- ${formatCodexDisplayText(model.id)}${model.isDefault ? " (default)" : ""}`),
		...result.truncated ? ["- More models available; output truncated."] : []
	].join("\n");
}
function formatThreads(response) {
	const threads = extractArray(response);
	if (threads.length === 0) return "No Codex threads returned.";
	return ["Codex threads:", ...threads.slice(0, 10).map((thread) => {
		const record = isJsonObject(thread) ? thread : {};
		const id = normalizeOptionalString(record.threadId) ?? normalizeOptionalString(record.id) ?? "<unknown>";
		const title = normalizeOptionalString(record.title) ?? normalizeOptionalString(record.name) ?? normalizeOptionalString(record.summary);
		const details = [
			normalizeOptionalString(record.model),
			normalizeOptionalString(record.cwd),
			normalizeOptionalString(record.updatedAt) ?? normalizeOptionalString(record.lastUpdatedAt)
		].filter((value) => Boolean(value));
		return `- ${formatCodexDisplayText(id)}${title ? ` - ${formatCodexDisplayText(title)}` : ""}${details.length > 0 ? ` (${details.map(formatCodexDisplayText).join(", ")})` : ""}\n  Resume: ${formatCodexResumeHint(id)}`;
	})].join("\n");
}
function formatAccount(account, limits, authOverview) {
	if (authOverview?.rows.some((row) => row.active)) return formatAccountAuthOverview(authOverview);
	const formattedLimits = limits.ok ? formatCodexRateLimitDetails(limits.value) : formatCodexDisplayText(limits.error);
	const rateLimitBlock = formattedLimits.startsWith("Codex is ") ? formattedLimits : formattedLimits.includes("\n") ? `Rate limits:\n${formattedLimits}` : `Rate limits: ${formattedLimits}`;
	return [
		`Account: ${account.ok ? formatCodexAccountSummary(account.value) : formatCodexDisplayText(account.error)}`,
		rateLimitBlock,
		...authOverview ? [formatAccountAuthOverview(authOverview)] : []
	].join("\n\n");
}
function formatAccountAuthOverview(overview) {
	const lines = [];
	if (overview.currentLine) lines.push(overview.currentLine, "");
	if (overview.subscriptionLabel) {
		lines.push(`Subscription  ${overview.subscriptionLabel}`);
		if (overview.subscriptionUsage) lines.push(`  ${overview.subscriptionUsage}`);
		lines.push("");
	}
	if (overview.rows.length > 0) {
		lines.push("Auth order");
		for (const [index, row] of overview.rows.entries()) lines.push(`  ${index + 1}. ${row.label}   ${row.kind}   — ${row.billingNote ? `${row.status} · ${row.billingNote}` : row.status}`);
	}
	while (lines.at(-1) === "") lines.pop();
	return lines.map(formatCodexAccountLine).join("\n");
}
function formatComputerUseStatus(status) {
	const lines = [
		`Computer Use: ${status.ready ? "ready" : status.enabled ? "not ready" : "disabled"}`,
		`Plugin: ${formatCodexDisplayText(status.pluginName)} (${computerUsePluginState(status)})`,
		`Installation: ${formatCodexDisplayText(status.installation)} (${status.installation === "installed" ? "ok" : "not ok"})`,
		`MCP server: ${formatCodexDisplayText(status.mcpServerName)}${status.mcpServerAvailable ? ` (${status.tools.length} tools)` : " (unavailable)"}`,
		`Exposure: ${formatCodexDisplayText(status.exposure)} (${status.exposure === "available" ? "ok" : "not ok"})`,
		`Live test: ${formatCodexDisplayText(status.liveTest.status)} (${status.liveTest.attempted ? `${status.liveTest.attempts} attempt${status.liveTest.attempts === 1 ? "" : "s"}, ${status.liveTest.timeoutMs}ms` : "not run"})`
	];
	if (status.liveTest.retried || status.liveTest.repaired) lines.push(`Live test recovery: retried=${status.liveTest.retried ? "yes" : "no"}, repaired=${status.liveTest.repaired ? "yes" : "no"}`);
	if (status.marketplaceName) lines.push(`Marketplace: ${formatCodexDisplayText(status.marketplaceName)}`);
	if (status.tools.length > 0) lines.push(`Tools: ${status.tools.slice(0, 8).map(formatCodexDisplayText).join(", ")}`);
	for (const warning of status.warnings) lines.push(`Warning: ${formatCodexDisplayText(warning)}`);
	lines.push(formatCodexDisplayText(status.message));
	return lines.join("\n");
}
function computerUsePluginState(status) {
	if (status.installed === null) return "installation unchecked";
	if (!status.installed) return "not installed";
	return status.pluginEnabled ? "installed" : "installed, disabled";
}
function formatList(response, label) {
	const entries = extractArray(response);
	if (entries.length === 0) return `${label}: none returned.`;
	return [`${label}:`, ...entries.slice(0, 25).map((entry) => {
		const record = isJsonObject(entry) ? entry : {};
		return `- ${formatCodexDisplayText(normalizeOptionalString(record.name) ?? normalizeOptionalString(record.id) ?? JSON.stringify(entry))}`;
	})].join("\n");
}
function formatSkills(response) {
	const { skills, emptySummary } = readEnabledCodexSkills(response);
	return skills.length > 0 ? ["Codex skills:", ...skills.map((skill) => `- ${formatCodexSkillEntry(skill)}`)].join("\n") : `Codex skills: ${emptySummary}.`;
}
function formatCodexSkillEntry(entry) {
	const record = isJsonObject(entry) ? entry : {};
	return `\`${formatCodexDisplayText(normalizeOptionalString(record.name) ?? "<unknown>")}\``;
}
const CODEX_RESUME_SAFE_THREAD_ID_PATTERN = /^[A-Za-z0-9._:-]+$/;
function formatCodexResumeHint(threadId) {
	const safe = formatCodexTextForDisplay(threadId);
	if (!CODEX_RESUME_SAFE_THREAD_ID_PATTERN.test(safe)) return "copy the thread id above and run /codex resume <thread-id>";
	return `/codex resume ${safe}`;
}
function formatCodexDisplayText(value) {
	return escapeCodexChatText(formatCodexTextForDisplay(value));
}
function formatCodexAccountSummary(value) {
	const safe = formatCodexTextForDisplay(summarizeAccount(value));
	return isLikelyEmailAddress(safe) ? escapeCodexChatTextPreservingAt(safe) : escapeCodexChatText(safe);
}
function formatCodexTextForDisplay(value) {
	return sanitizeChatDisplayText(value).trim() || "<unknown>";
}
function escapeCodexChatTextPreservingAt(value) {
	return escapeCodexChatText(value).replaceAll("＠", "@");
}
function formatCodexAccountLine(value) {
	if (value === "") return "";
	const safe = sanitizeChatDisplayText(value).trimEnd();
	if (!safe.trim()) return "";
	return safe.split(/([^\s@<>()[\]`]+@[^\s@<>()[\]`]+\.[^\s@<>()[\]`]+)/gu).map((part, index) => index % 2 === 1 ? escapeCodexChatTextPreservingAt(part) : escapeCodexChatText(part)).join("");
}
const CODEX_REVIEW_USAGE = "/codex review [--base <branch> | --commit <sha> | <instructions>]";
function formatStartedCodexReview(threadId, target) {
	const thread = `for thread ${formatCodexDisplayText(threadId)}.`;
	switch (target.type) {
		case "uncommittedChanges": return `Started Codex review ${thread}`;
		case "baseBranch": return `Started Codex review of changes against ${formatCodexDisplayText(target.branch)} ${thread}`;
		case "commit": return `Started Codex review of commit ${target.sha} ${thread}`;
		case "custom": return `Started Codex review with custom instructions ${thread}`;
		default: return target;
	}
}
function buildHelp() {
	return [
		"Codex commands:",
		"- /codex status",
		"- /codex models",
		"- /codex threads [filter]",
		"- /codex goal [status|set <objective>|pause|resume|block|complete|clear]",
		"- /codex sessions --host <node> [filter]",
		"- /codex resume <thread-id>",
		"- /codex resume <session-id> --host <node> --bind here",
		"- /codex bind [thread-id] [--cwd <path>] [--model <model>] [--provider <provider>]",
		"- /codex binding",
		"- /codex stop",
		"- /codex steer <message>",
		"- /codex model [model]",
		"- /codex fast [on|off|status]",
		"- /codex permissions [default|yolo|status]",
		"- /codex detach",
		"- /codex compact",
		`- ${CODEX_REVIEW_USAGE} (only a leading unquoted --base or --commit selects a Git target)`,
		"- /codex diagnostics [note]",
		"- /codex computer-use [status|install]",
		"- /codex account",
		"- /codex plugins refresh                   refresh hosted inventory for the current Codex account/runtime",
		"- /codex mcp",
		"- /codex skills",
		"- /codex plugins [list|enable|disable]"
	].join("\n");
}
function summarizeAccount(value) {
	if (!isJsonObject(value)) return "unavailable";
	const account = isJsonObject(value.account) ? value.account : value;
	if (normalizeOptionalString(account.type) === "amazonBedrock") return "Amazon Bedrock";
	return normalizeOptionalString(account.email) ?? normalizeOptionalString(account.accountEmail) ?? normalizeOptionalString(account.planType) ?? normalizeOptionalString(account.id) ?? "available";
}
function summarizeArrayLike(value) {
	const entries = extractArray(value);
	return entries.length === 0 ? "none returned" : `${entries.length}`;
}
function readEnabledCodexSkills(value) {
	const groups = isJsonObject(value) && Array.isArray(value.data) ? value.data : [];
	const skills = [];
	let loadErrors = 0;
	for (const group of groups) {
		if (!isJsonObject(group)) continue;
		if (Array.isArray(group.errors)) loadErrors += group.errors.length;
		for (const skill of Array.isArray(group.skills) ? group.skills : []) if (!isJsonObject(skill) || skill.enabled !== false) skills.push(skill);
	}
	return {
		skills,
		emptySummary: loadErrors > 0 ? `none returned (${loadErrors} load ${loadErrors === 1 ? "error" : "errors"})` : "none returned"
	};
}
function summarizeCodexSkills(value) {
	const { skills, emptySummary } = readEnabledCodexSkills(value);
	return skills.length > 0 ? `${skills.length}` : emptySummary;
}
function formatCodexRateLimitSummary(value) {
	const summary = summarizeCodexRateLimits(value);
	if (summary) return formatCodexDisplayText(summary);
	return formatCodexDisplayText(hasCodexRateLimitSnapshots(value) ? "none returned" : summarizeRateLimits(value));
}
function formatCodexRateLimitDetails(value) {
	const lines = summarizeCodexAccountRateLimits(value);
	if (!lines) return formatCodexDisplayText(hasCodexRateLimitSnapshots(value) ? "none returned" : summarizeRateLimits(value));
	return lines.map(formatCodexDisplayText).join("\n");
}
function summarizeRateLimits(value) {
	const entries = extractArray(value);
	if (entries.length > 0) {
		const count = entries.filter(isMeaningfulRateLimitSnapshot).length;
		return count > 0 ? `${count}` : "none returned";
	}
	if (!isJsonObject(value)) return "none returned";
	const keyed = value.rateLimitsByLimitId;
	if (isJsonObject(keyed)) {
		const count = Object.values(keyed).filter(isMeaningfulRateLimitSnapshot).length;
		if (count > 0) return `${count}`;
	}
	return isMeaningfulRateLimitSnapshot(value.rateLimits) ? "1" : "none returned";
}
function isMeaningfulRateLimitSnapshot(value) {
	if (!isJsonObject(value)) return false;
	if (normalizeOptionalString(value.rateLimitReachedType) ?? normalizeOptionalString(value.rate_limit_reached_type)) return true;
	return ["primary", "secondary"].some((key) => {
		const window = value[key];
		return isJsonObject(window) && Object.values(window).some((entry) => entry != null);
	});
}
function extractArray(value) {
	if (Array.isArray(value)) return value;
	if (!isJsonObject(value)) return [];
	for (const key of [
		"data",
		"items",
		"threads",
		"models",
		"skills",
		"servers",
		"rateLimits"
	]) {
		const child = value[key];
		if (Array.isArray(child)) return child;
	}
	return [];
}
export { formatAccount as a, formatCodexStatus as c, formatList as d, formatModels as f, isLikelyEmailAddress as g, formatThreads as h, escapeCodexChatText as i, formatCodexTextForDisplay as l, formatStartedCodexReview as m, CODEX_REVIEW_USAGE as n, formatCodexAccountLine as o, formatSkills as p, buildHelp as r, formatCodexDisplayText as s, CODEX_RESUME_SAFE_THREAD_ID_PATTERN as t, formatComputerUseStatus as u };
