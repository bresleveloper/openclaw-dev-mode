import { createTokenjuiceOpenClawEmbeddedExtension } from "./runtime-api.js";
import process from "node:process";
import { isRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
// extensions/tokenjuice/tool-result-middleware.ts
const shellToolNames = /* @__PURE__ */ new Set([
	"exec",
	"bash",
	"gateway_exec",
	"node_exec"
]);
const retainedRuleScopes = /* @__PURE__ */ new Set();
function normalizeDetails(event, details) {
	if (event.toolName !== "exec" && event.toolName !== "bash") return details;
	const metadata = { ...details };
	delete metadata.aggregated;
	if (typeof metadata.status === "string" && metadata.status.trim()) return metadata;
	const rawExitCode = metadata.exitCode;
	const failed = event.isError === true || metadata.ok === false || metadata.success === false || metadata.timedOut === true || Boolean(metadata.error) || typeof rawExitCode === "number" && Number.isFinite(rawExitCode) && rawExitCode !== 0;
	const exitCode = typeof rawExitCode === "number" && Number.isFinite(rawExitCode) ? rawExitCode : failed ? 1 : 0;
	metadata.status = failed ? "failed" : "completed";
	metadata.exitCode = exitCode;
	return metadata;
}
function createTokenjuiceAgentToolResultMiddleware(logger) {
	let handler;
	let warned = false;
	createTokenjuiceOpenClawEmbeddedExtension()({ on(event, registeredHandler) {
		if (event === "tool_result") handler = registeredHandler;
	} });
	return async (event) => {
		const { args, result: current, toolName } = event;
		if (!handler || !shellToolNames.has(toolName) || "code" in args || typeof args.command !== "string" || !args.command.trim()) return;
		const originalDetails = isRecord(current.details) ? current.details : void 0;
		if (originalDetails?.timedOut === true || originalDetails?.noOutputTimedOut === true || typeof originalDetails?.fullOutputPath === "string") return;
		const details = normalizeDetails(event, originalDetails);
		if (details?.status !== "completed" && details?.status !== "failed") return;
		const { workdir } = args;
		const detailsCwd = details.cwd;
		const cwd = typeof workdir === "string" && workdir.trim() ? workdir : typeof detailsCwd === "string" && detailsCwd.trim() ? detailsCwd : event.cwd?.trim() ? event.cwd : process.cwd();
		try {
			let next;
			try {
				next = await handler({
					toolName,
					input: args,
					content: current.content,
					details,
					isError: event.isError
				}, { cwd });
			} finally {
				retainedRuleScopes.add(cwd);
				if (retainedRuleScopes.size >= 128) {
					const { clearRuleCache } = await import("tokenjuice");
					clearRuleCache();
					retainedRuleScopes.clear();
				}
			}
			if (!next) return;
			const nextDetails = next.details ?? details;
			return { result: Object.assign({}, current, {
				content: next.content ?? current.content,
				details: next.content && isRecord(nextDetails) ? {
					...nextDetails,
					aggregated: next.content.filter((block) => block.type === "text").map((block) => block.text).join("\n")
				} : nextDetails
			}) };
		} catch {
			if (!warned) {
				warned = true;
				logger.warn("Tokenjuice could not compact shell output; keeping the original result.");
			}
			return;
		}
	};
}
export { createTokenjuiceAgentToolResultMiddleware };
