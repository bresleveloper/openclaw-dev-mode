import { r as isJsonObject } from "./protocol-CfYg6oj5.mjs";
import { AgentHarnessPreflightError } from "openclaw/plugin-sdk/agent-harness-registration";
import { coerceErrorMessage, formatErrorMessage } from "openclaw/plugin-sdk/error-runtime";
import { parse } from "semver";
import { resolveTimerTimeoutMs } from "openclaw/plugin-sdk/number-runtime";
import { raceWithTimeout } from "openclaw/plugin-sdk/time-runtime";
// extensions/codex/src/app-server/rpc-error.ts
const CODEX_APP_SERVER_OVERLOADED_ERROR_CODE = -32001;
var CodexCatalogResponseTooLargeError = class CodexCatalogResponseTooLargeError extends Error {
	constructor() {
		super("Codex catalog response exceeds 8 MiB; reduce oversized thread previews and retry.");
		this.name = "CodexCatalogResponseTooLargeError";
	}
	static fromError(error) {
		let current = error;
		for (let depth = 0; current instanceof Error && depth < 8; depth++, current = current.cause) if (current instanceof CodexCatalogResponseTooLargeError) return current;
	}
};
var CodexAppServerScopedRequestRejectedError = class extends Error {
	constructor(message, options) {
		super(message, options);
		this.name = "CodexAppServerScopedRequestRejectedError";
	}
};
function codexPrewriteRejectionCause(error) {
	return error instanceof CodexAppServerScopedRequestRejectedError && error.cause !== void 0 ? error.cause : error;
}
var CodexAppServerRpcError = class extends Error {
	constructor(error, method) {
		const message = error.message || `${method} failed`;
		const detail = readCodexAppServerRpcReloginDetail(error.data);
		super(detail && !message.includes(detail) ? `${message}: ${detail}` : message);
		this.name = "CodexAppServerRpcError";
		this.code = error.code;
		this.data = error.data;
		this.method = method;
	}
};
function isCodexThreadReadMissingError(error, threadId) {
	return error instanceof CodexAppServerRpcError && error.method === "thread/read" && error.code === -32600 && error.message === `thread not loaded: ${threadId}`;
}
const CODEX_RESUME_MISSING_REPLY_VERSION = "0.180.0";
function isCodexThreadMissingError(error, threadId, serverVersion) {
	const resumeReplyIsReliable = ((serverVersion ? parse(serverVersion) : null)?.compare(CODEX_RESUME_MISSING_REPLY_VERSION) ?? -1) >= 0;
	return isCodexThreadReadMissingError(error, threadId) || resumeReplyIsReliable && error instanceof CodexAppServerRpcError && error.method === "thread/resume" && error.code === -32600 && (error.message === `no rollout found for thread id ${threadId}` || error.message.startsWith("failed to resolve rollout path `") && error.message.endsWith(`-${threadId}.jsonl\`: file does not exist`));
}
function isCodexThreadArchivedError(error, threadId) {
	return error instanceof CodexAppServerRpcError && error.method === "thread/resume" && error.code === -32600 && error.message === `session ${threadId} is archived. Run \`codex unarchive ${threadId}\` to unarchive it first.`;
}
function isCodexThreadClosingError(error, threadId) {
	return error instanceof CodexAppServerRpcError && error.method === "thread/resume" && error.code === -32600 && error.message === `thread ${threadId} is closing; retry thread/resume after the thread is closed`;
}
function readCodexAppServerRpcReloginDetail(data) {
	const record = isJsonObject(data) ? data : void 0;
	const nested = isJsonObject(record?.error) ? record.error : record;
	if (!nested) return;
	const isRelogin = nested.action === "relogin" || nested.reason === "cloudRequirements" && nested.errorCode === "Auth";
	const detail = typeof nested.detail === "string" ? nested.detail.trim() : "";
	return isRelogin && detail ? detail : void 0;
}
var CodexAppServerLocalRequestCancellationError = class extends Error {
	constructor(method, reason, mayHaveWritten, cause) {
		const detail = cause instanceof Error || typeof cause === "string" ? coerceErrorMessage(cause) : void 0;
		super(`${method} ${reason}${detail ? `: ${detail}` : ""}`, { cause });
		this.reason = reason;
		this.mayHaveWritten = mayHaveWritten;
		this.code = "CODEX_APP_SERVER_LOCAL_REQUEST_CANCELLED";
		this.name = "CodexAppServerLocalRequestCancellationError";
	}
};
function isCodexAppServerOverloadError(error) {
	return error instanceof CodexAppServerRpcError && error.code === -32001;
}
function isMissingCodexParentThreadError(error) {
	const message = formatErrorMessage(error);
	return message.includes("no rollout found for thread id") || message.includes("includeTurns is unavailable before first user message");
}
// extensions/codex/src/app-server/attempt-timeouts.ts
const CODEX_APP_SERVER_STARTUP_TIMEOUT_FLOOR_MS = 100;
const CODEX_APP_SERVER_STARTUP_REQUEST_TIMEOUT_MULTIPLE = 10;
const TURN_TERMINAL_SETTLEMENT_TIMEOUT_MS = 12e4;
const TURN_FINALIZE_DRAIN_ABORT_GRACE_MS = 5e3;
const CODEX_APP_SERVER_INITIALIZE_TIMEOUT_MESSAGE = "codex app-server initialize timed out";
var CodexAppServerStartupError = class extends Error {
	constructor(reason, message = reason === "timed_out" ? "codex app-server startup timed out" : "codex app-server startup aborted") {
		super(message);
		this.reason = reason;
		this.code = "CODEX_APP_SERVER_STARTUP_CANCELLED";
		this.name = "CodexAppServerStartupError";
	}
};
var CodexPrewriteHandoffTimeoutError = class extends AgentHarnessPreflightError {
	constructor(timeout) {
		const message = "Codex couldn't confirm that the previous turn had closed. Wait a moment, then continue in this chat.";
		super(message, {
			cause: timeout,
			userMessage: message,
			summaryAsTitle: true
		});
		this.reason = "timed_out";
		this.code = timeout.code;
	}
};
function buildCodexAppServerInitializeTimeoutError(client) {
	const stderr = client?.getStderrDiagnostic();
	return new CodexAppServerStartupError("timed_out", stderr ? `${CODEX_APP_SERVER_INITIALIZE_TIMEOUT_MESSAGE}; stderr=${JSON.stringify(stderr)}` : CODEX_APP_SERVER_INITIALIZE_TIMEOUT_MESSAGE);
}
function isCodexAppServerStartupError(error, reason) {
	const cause = codexPrewriteRejectionCause(error);
	return cause instanceof Error && "code" in cause && cause.code === "CODEX_APP_SERVER_STARTUP_CANCELLED" && "reason" in cause && (cause.reason === "aborted" || cause.reason === "timed_out") && (reason === void 0 || cause.reason === reason);
}
async function withCodexStartupTimeout(params) {
	if (params.signal.aborted) throw new CodexAppServerStartupError("aborted");
	let timeoutError;
	let timeoutCleanup;
	try {
		return await raceWithTimeout(params.operation, params.timeoutMs, () => {
			timeoutError = new CodexAppServerStartupError("timed_out");
			timeoutCleanup = Promise.resolve(params.onTimeout?.()).then(() => void 0, () => void 0);
			throw timeoutError;
		}, {
			signal: params.signal,
			onAbort: () => {
				throw new CodexAppServerStartupError("aborted");
			}
		});
	} catch (error) {
		if (timeoutError) {
			await timeoutCleanup;
			throw timeoutError;
		}
		throw error;
	}
}
function resolveCodexStartupTimeoutMs(params) {
	const timeoutFloorMs = resolveTimerTimeoutMs(params.timeoutFloorMs, CODEX_APP_SERVER_STARTUP_TIMEOUT_FLOOR_MS);
	const turnTimeoutMs = resolveTimerTimeoutMs(params.timeoutMs, timeoutFloorMs);
	const requestBudgetMs = params.requestTimeoutMs === void 0 ? turnTimeoutMs : resolveTimerTimeoutMs(params.requestTimeoutMs * CODEX_APP_SERVER_STARTUP_REQUEST_TIMEOUT_MULTIPLE, turnTimeoutMs);
	return Math.max(timeoutFloorMs, params.timeoutMs === void 0 ? requestBudgetMs : Math.min(turnTimeoutMs, requestBudgetMs));
}
export { isCodexThreadArchivedError as _, TURN_TERMINAL_SETTLEMENT_TIMEOUT_MS as a, isCodexThreadReadMissingError as b, resolveCodexStartupTimeoutMs as c, CodexAppServerLocalRequestCancellationError as d, CodexAppServerRpcError as f, isCodexAppServerOverloadError as g, codexPrewriteRejectionCause as h, TURN_FINALIZE_DRAIN_ABORT_GRACE_MS as i, withCodexStartupTimeout as l, CodexCatalogResponseTooLargeError as m, CodexAppServerStartupError as n, buildCodexAppServerInitializeTimeoutError as o, CodexAppServerScopedRequestRejectedError as p, CodexPrewriteHandoffTimeoutError as r, isCodexAppServerStartupError as s, CODEX_APP_SERVER_INITIALIZE_TIMEOUT_MESSAGE as t, CODEX_APP_SERVER_OVERLOADED_ERROR_CODE as u, isCodexThreadClosingError as v, isMissingCodexParentThreadError as x, isCodexThreadMissingError as y };
