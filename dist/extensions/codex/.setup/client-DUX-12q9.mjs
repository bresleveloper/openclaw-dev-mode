import { t as __exportAll } from "./rolldown-runtime-nwUcYXjP.mjs";
import { r as isJsonObject } from "./protocol-CfYg6oj5.mjs";
import { a as closeCodexAppServerTransport, o as closeCodexAppServerTransportAndWait, s as hasCodexAppServerNaturalExit, t as createStdioTransport } from "./transport-stdio-pvRzkveM.mjs";
import { d as CodexAppServerLocalRequestCancellationError, f as CodexAppServerRpcError, g as isCodexAppServerOverloadError, m as CodexCatalogResponseTooLargeError, p as CodexAppServerScopedRequestRejectedError, u as CODEX_APP_SERVER_OVERLOADED_ERROR_CODE } from "./attempt-timeouts-O9-yu0Ej.mjs";
import { a as reuseCodexCatalogPreview, c as codexCatalogSourceForClient, f as recordCodexCatalogResponseSource, i as projectCodexCatalogNativeThread, n as remainingCodexRequestTime, r as projectCodexCatalogNativeResponse, s as closeCodexCatalogClientSource, t as createCodexRequestAttempt } from "./request-attempt-CVhMLiLY.mjs";
import { n as resolveCodexAppServerRuntimeOptions } from "./config-runtime-C0Uzlv_l.mjs";
import { codexCatalogPageWorkerEntrypoint } from "../catalog-page-worker-entrypoint.js";
import { d as readCodexDynamicToolCallParams } from "./protocol-validators-B9OKHiIf.mjs";
import { i as isUnsupportedCodexAppServerVersionError, n as buildCodexAppServerInitializeParams, r as buildCodexAppServerRuntimeIdentity, t as assertSupportedCodexAppServerVersion } from "./client-initialize-DCrgqRgb.mjs";
import { t as createWebSocketTransport } from "./transport-websocket-TAkjT-za.mjs";
import { createLazyRuntimeModule } from "openclaw/plugin-sdk/lazy-runtime";
import { embeddedAgentLog } from "openclaw/plugin-sdk/agent-harness-registration";
import { readStringField } from "openclaw/plugin-sdk/string-coerce-runtime";
import { randomUUID } from "node:crypto";
import { coerceErrorMessage, materializeErrorStack, toErrorObject, toStringifiedError } from "openclaw/plugin-sdk/error-runtime";
import { MAX_TIMER_TIMEOUT_MS, addSafeTimeoutDelayGraceMs, addTimerTimeoutGraceMs, asFiniteNumberInRange, floorPositiveFiniteNumber, parseStrictNonNegativeInteger } from "openclaw/plugin-sdk/number-runtime";
import { sliceUtf16Safe } from "openclaw/plugin-sdk/text-utility-runtime";
import { AsyncWorkScope } from "openclaw/plugin-sdk/concurrency-runtime";
import { createDeferred as createDeferred$1 } from "openclaw/plugin-sdk/extension-shared";
import { truncateWithMarker } from "openclaw/plugin-sdk/string-normalization-runtime";
import { sanitizeTerminalText } from "openclaw/plugin-sdk/terminal-safe-text";
import { embeddedAgentLog as embeddedAgentLog$1, formatToolExecutionErrorMessage, normalizeQuestionTimeoutSeconds, resolveToolExecutionErrorKind } from "openclaw/plugin-sdk/agent-harness-runtime";
import { copyInternalToolResultState, readAutomationToolCreation, runWithAsyncWorkResources } from "openclaw/plugin-sdk/agent-harness-tool-runtime";
import { sleepWithAbort } from "openclaw/plugin-sdk/runtime-env";
// extensions/codex/src/app-server/protocol-json.ts
function isRpcResponse(message) {
	return message !== null && typeof message === "object" && "id" in message && (typeof message.id === "number" || typeof message.id === "string") && !("method" in message);
}
// extensions/codex/src/app-server/client-catalog-route.ts
function codexCatalogResponseRoute(id) {
	return typeof id === "number" && Number.isSafeInteger(id) && id >= 2 ** 52 ? {
		id,
		kind: id % 2 === 1 ? "list" : "thread"
	} : void 0;
}
function readCodexCatalogDecodeRoute(line) {
	let depth = 0;
	let route;
	let response = false;
	for (let index = 0; index < line.length; index++) {
		const byte = line[index];
		if (byte === 123 || byte === 91) depth++;
		else if (byte === 125 || byte === 93) depth--;
		else if (byte === 34) {
			const start = index;
			for (;;) {
				index = line.indexOf(34, index + 1);
				if (index < 0) return "unresolved";
				let slash = index - 1;
				while (line[slash] === 92) slash--;
				if ((index - slash) % 2 === 1) break;
			}
			if (depth !== 1 || index - start > 64) continue;
			let colon = index + 1;
			while (line[colon] === 32 || line[colon] === 9 || line[colon] === 13) colon++;
			if (line[colon] !== 58) continue;
			const token = line.toString("utf8", start, index + 1);
			let key = token.slice(1, -1);
			if (token.includes("\\")) try {
				key = JSON.parse(token);
			} catch {
				return "unresolved";
			}
			if (key === "method") return;
			if (key === "result" || key === "error") {
				response = true;
				if (route) return route;
			}
			if (key !== "id") continue;
			const match = /^\s*:\s*(\d+)(?=\s*[,}])/u.exec(line.toString("utf8", index + 1, Math.min(index + 100, line.length)));
			if (!match) continue;
			route = codexCatalogResponseRoute(Number(match[1]));
			if (!route || response) return route;
		}
	}
	return response || route ? "unresolved" : void 0;
}
// extensions/codex/src/app-server/client-message-decoder.ts
function parseCodexAppServerMessage(line, reportError) {
	const frame = line.trim();
	if (!frame) return;
	try {
		return JSON.parse(frame);
	} catch {
		reportError({
			byteCount: Buffer.byteLength(frame),
			charCount: frame.length,
			fragmentCount: 1
		});
		return;
	}
}
// extensions/codex/src/app-server/client-catalog-response.ts
function projectCodexCatalogMessage(parsed, input, cachedPreview) {
	const result = { failures: [] };
	if (!isJsonObject(parsed)) return result;
	result.message = parsed;
	if (!isRpcResponse(parsed)) return result;
	const message = parsed;
	const route = codexCatalogResponseRoute(message.id);
	if (message.error || !route) return result;
	const remainingRows = input.route === "unresolved" ? 0 : input.remainingRows;
	try {
		if (!isJsonObject(message.result)) throw new Error("Codex catalog response contains an invalid result");
		if (route.kind === "list") {
			const raw = message.result;
			const page = projectCodexCatalogNativeResponse(raw, sanitizeTerminalText, cachedPreview, remainingRows);
			message.result = page;
			if (!cachedPreview) {
				const rows = raw.data;
				const states = Array.isArray(rows) ? page.data.map((_, index) => {
					const row = rows[index];
					return isJsonObject(row) && typeof row.preview === "string" ? Boolean(row.preview) : void 0;
				}) : [];
				result.preview = {
					rows: page.data,
					states
				};
			}
		} else {
			const thread = message.result.thread;
			message.result = { thread: {
				...projectCodexCatalogNativeThread(thread, sanitizeTerminalText),
				...isJsonObject(thread) && typeof thread.cwd === "string" ? { cwd: thread.cwd } : {},
				...isJsonObject(thread) && (thread.historyMode === "paginated" || thread.historyMode === "legacy") ? { historyMode: thread.historyMode } : {}
			} };
		}
	} catch (error) {
		delete result.message;
		result.projectionError = {
			id: route.id,
			error: error instanceof Error ? error : new Error("Codex catalog projection failed", { cause: error })
		};
	}
	return result;
}
// extensions/codex/src/app-server/client-catalog-worker.ts
const INLINE_CATALOG_MAX_BYTES = 65536;
const CATALOG_MAX_BYTES = 8388608;
const CATALOG_SINGLETON_MAX_BYTES = 67108864;
const loadProcessRuntime = createLazyRuntimeModule(() => import("openclaw/plugin-sdk/process-runtime"));
function codexCatalogRequestId(method, params, sequence, catalogPreview) {
	if (!catalogPreview) return sequence;
	const thread = method === "thread/read" && isJsonObject(params) && params.includeTurns !== true;
	return method === "thread/list" || thread ? Number.MAX_SAFE_INTEGER - 2 * sequence - (thread ? 1 : 0) : sequence;
}
var CodexCatalogWorker = class {
	constructor() {
		this.closed = false;
	}
	async decode(line, route, attempts) {
		if (this.closed) return;
		const oversizedSingleton = line.byteLength > CATALOG_MAX_BYTES && route !== "unresolved" && route.kind === "list" && attempts.get(route.id)?.catalogProjection?.singleThread === true;
		if (line.byteLength > (oversizedSingleton ? CATALOG_SINGLETON_MAX_BYTES : CATALOG_MAX_BYTES)) {
			const error = new CodexCatalogResponseTooLargeError();
			return route === "unresolved" ? { failures: [{
				byteCount: line.byteLength,
				fragmentCount: 1
			}] } : {
				failures: [],
				projectionError: {
					id: route.id,
					error
				}
			};
		}
		if (route !== "unresolved" && line.byteLength <= INLINE_CATALOG_MAX_BYTES) {
			let parsed;
			try {
				parsed = JSON.parse(line.toString("utf8"));
			} catch {}
			if (parsed !== void 0) {
				const attempt = attempts.get(route.id);
				const projection = attempt?.catalogProjection;
				return projectCodexCatalogMessage(parsed, {
					route,
					remainingRows: attempt ? projection?.remainingRows : 0
				}, projection?.preview);
			}
		}
		if (!this.pool) {
			const { resolveRuntimeWorkerUrl, WorkerTaskPool } = await loadProcessRuntime();
			if (this.closed) return;
			this.pool = new WorkerTaskPool({
				workerUrl: resolveRuntimeWorkerUrl(codexCatalogPageWorkerEntrypoint),
				workerClass: "singleton",
				maxPendingTasks: 1,
				maxPendingBytes: CATALOG_SINGLETON_MAX_BYTES,
				restartOnError: false,
				onRetirementFailure: (error) => {
					this.pool?.close(toErrorObject(error, "Catalog worker retirement failed")).catch(() => void 0);
				}
			});
		}
		const attempt = route === "unresolved" ? void 0 : attempts.get(route.id);
		const remainingRows = attempt ? attempt.catalogProjection?.remainingRows : 0;
		const bytes = line.byteLength === line.buffer.byteLength && line.buffer instanceof ArrayBuffer ? new Uint8Array(line.buffer) : Uint8Array.from(line);
		const decoded = await this.pool.run({
			bytes,
			route,
			remainingRows,
			oversizedSingleton
		}, {
			inputBytes: bytes.byteLength,
			transferList: (input) => [input.bytes.buffer]
		});
		if (this.closed) return;
		if (oversizedSingleton && !decoded.message) return {
			failures: decoded.failures,
			projectionError: {
				id: route.id,
				error: new CodexCatalogResponseTooLargeError()
			}
		};
		return decoded;
	}
	async close(error) {
		this.closed = true;
		await this.pool?.close(error).catch(() => this.pool?.close(error));
	}
};
// extensions/codex/src/app-server/client-line-preview.ts
const CODEX_APP_SERVER_PARSE_LOG_MAX = 500;
function redactCodexAppServerLinePreview(value) {
	const redacted = value.replace(/\s+/g, " ").trim().replace(/(Bearer\s+)[A-Za-z0-9._~+/-]+/gi, "$1<redacted>").replace(/("(?:api_?key|authorization|token|access_token|refresh_token)"\s*:\s*")([^"]+)(")/gi, "$1<redacted>$3").replace(/\b([a-z0-9_]*(?:api_?key|authorization|access_token|refresh_token|token))(\s*=\s*)(["']?)[^\s"']+(\3)/gi, "$1$2$3<redacted>$4");
	return redacted.length > CODEX_APP_SERVER_PARSE_LOG_MAX ? `...${sliceUtf16Safe(redacted, -500)}` : redacted;
}
// extensions/codex/src/app-server/client-diagnostics.ts
function observeCodexAppServerStderr(stderr, consume) {
	stderr.setEncoding("utf8");
	stderr.on("data", consume);
	stderr.on("error", () => embeddedAgentLog$1.warn("codex app-server stderr stream failed"));
}
function appendBoundedTail(current, next, maxLength) {
	const combined = `${current}${next}`;
	return combined.length > maxLength ? sliceUtf16Safe(combined, -maxLength) : combined;
}
function buildCodexAppServerExitError(code, signal, stderrTail) {
	const stderrPreview = redactCodexAppServerLinePreview(stderrTail);
	const suffix = stderrPreview ? ` stderr=${JSON.stringify(stderrPreview)}` : "";
	return /* @__PURE__ */ new Error(`codex app-server exited: code=${formatExitValue(code)} signal=${formatExitValue(signal)}${suffix}`);
}
function logCodexAppServerParseFailure(failure) {
	embeddedAgentLog$1.warn("failed to parse codex app-server message", failure);
}
function isCodexAppServerBrokenPipeError(error) {
	const seen = /* @__PURE__ */ new Set();
	let current = error;
	while (current && typeof current === "object" && !seen.has(current)) {
		seen.add(current);
		if ("code" in current && current.code === "EPIPE") return true;
		current = "cause" in current ? current.cause : void 0;
	}
	return false;
}
function formatExitValue(value) {
	if (value === null || value === void 0) return "null";
	if (typeof value === "string" || typeof value === "number") return String(value);
	return "unknown";
}
// extensions/codex/src/app-server/client-message-frames.ts
function createCodexAppServerMessageWriter(options) {
	return (message, onError, beforeWrite) => {
		if (options.isClosed()) return;
		const child = options.getTransport();
		const id = "id" in message ? message.id : void 0;
		const method = "method" in message ? message.method : void 0;
		const frame = JSON.stringify(message, (_key, value) => typeof value === "string" ? value.replace(UNPAIRED_SURROGATE_RE, "") : value) ?? "null";
		if (child.maxFrameBytes && Buffer.byteLength(frame) > child.maxFrameBytes) throw new Error("Codex request exceeds the transport frame limit; reduce attached images or context.");
		beforeWrite?.();
		if (method === "command/exec") options.onNativeExecution();
		child.stdin.write(`${frame}\n`, (error) => {
			if (error) {
				embeddedAgentLog.warn("codex app-server write failed", {
					error,
					id,
					method
				});
				onError?.(error);
			}
		});
	};
}
const UNPAIRED_SURROGATE_RE = /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g;
function listenCodexAppServerLines(input, onLine, onError) {
	const fragments = [];
	let length = 0;
	let remainder;
	let waiting = false;
	let ended = false;
	let closed = false;
	const close = () => {
		closed = true;
		fragments.length = 0;
		remainder = void 0;
		input.off("data", onData);
		input.off("end", onEnd);
		input.pause();
	};
	const deliver = (tail) => {
		let line = tail;
		if (fragments.length) {
			fragments.push(tail);
			line = Buffer.concat(fragments, length + tail.length);
		}
		fragments.length = 0;
		length = 0;
		const completion = onLine(line);
		if (!completion) return true;
		waiting = true;
		input.pause();
		completion.then(() => {
			waiting = false;
			if (!closed) {
				drain();
				if (!waiting && !ended && !closed) input.resume();
			}
		}).catch((error) => {
			close();
			onError(error);
		});
		return false;
	};
	const drain = () => {
		try {
			const chunk = remainder;
			remainder = void 0;
			if (chunk) {
				let start = 0;
				let end;
				while ((end = chunk.indexOf(10, start)) !== -1) {
					if (closed) return;
					if (!deliver(chunk.subarray(start, end))) {
						remainder = closed ? void 0 : chunk.subarray(end + 1);
						return;
					}
					start = end + 1;
				}
				if (!closed && start < chunk.length) {
					fragments.push(chunk.subarray(start));
					length += chunk.length - start;
				}
			}
			if (ended && !closed) {
				if (length && !deliver(Buffer.alloc(0))) return;
				close();
			}
		} catch (error) {
			close();
			onError(error);
		}
	};
	const onData = (chunk) => {
		remainder = chunk;
		drain();
	};
	const onEnd = () => {
		ended = true;
		if (!waiting) drain();
	};
	input.on("data", onData);
	input.once("end", onEnd);
	return close;
}
// extensions/codex/src/app-server/client-notifications.ts
const CODEX_APP_SERVER_PENDING_STARTUP_WARNINGS_MAX = 32;
const LOG_ONLY_CODEX_WARNING_PATTERNS = [/^Configured service tier `[^`\r\n]+` is not advertised as supported for model `[^`\r\n]+` and will be omitted from requests\.$/, /^Code Mode is enabled in configuration, but model `[^`\r\n]+` does not advertise Code Mode support\. This may degrade model performance\. Disable `features\.code_mode` and `features\.code_mode_only`, or select a model whose metadata enables Code Mode\.$/];
const CODEX_MODEL_METADATA_FALLBACK_WARNING = /^Model metadata for `[^`\s]+` not found\. Defaulting to fallback metadata; this can degrade performance and cause issues\.$/;
const CODEX_TRANSPORT_FALLBACK_LEAD = "Falling back from WebSockets to HTTPS transport. ";
const CODEX_LOG_WRITE_WARNINGS = /* @__PURE__ */ new Set(["Codex couldn't save diagnostic logs to its local database. Use /feedback with logs included before closing Codex, or run `codex doctor` for diagnostics.", "Codex couldn't save diagnostic logs to its local database. Run `codex doctor` for diagnostics."]);
function readCodexAppServerWarningMessage(params) {
	return [readStringField(params, "summary") ?? readStringField(params, "message"), readStringField(params, "details")].filter(Boolean).join("\n");
}
function logCodexAppServerManagedWarning(notification) {
	const { method, params } = notification;
	if (method !== "warning" && method !== "configWarning" || !isJsonObject(params)) return false;
	const message = readCodexAppServerWarningMessage(params);
	const logWriteFailure = method === "warning" && params.threadId === null && CODEX_LOG_WRITE_WARNINGS.has(message);
	const nativeThreadMessage = method === "warning" && typeof params.threadId === "string" && params.threadId.length > 0 && params.summary === void 0 && params.details === void 0 && typeof params.message === "string" ? params.message : void 0;
	const modelMetadataFallback = nativeThreadMessage !== void 0 && CODEX_MODEL_METADATA_FALLBACK_WARNING.test(nativeThreadMessage);
	const transportFallback = nativeThreadMessage?.startsWith(CODEX_TRANSPORT_FALLBACK_LEAD) && nativeThreadMessage.length > 49;
	if (!logWriteFailure && !modelMetadataFallback && !transportFallback && !LOG_ONLY_CODEX_WARNING_PATTERNS.some((pattern) => pattern.test(message))) return false;
	try {
		embeddedAgentLog$1.warn(transportFallback ? "Codex switched from WebSockets to HTTPS transport." : message);
	} catch {}
	return true;
}
var CodexAppServerNotifications = class {
	constructor() {
		this.handlers = /* @__PURE__ */ new Set();
		this.pendingStartupWarnings = [];
	}
	addHandler(handler) {
		this.handlers.add(handler);
		for (const notification of this.pendingStartupWarnings.splice(0)) this.dispatch(notification);
		return () => this.handlers.delete(handler);
	}
	dispatch(notification) {
		if (logCodexAppServerManagedWarning(notification)) return;
		if (this.handlers.size === 0 && notification.method === "configWarning") {
			if (this.pendingStartupWarnings.length === CODEX_APP_SERVER_PENDING_STARTUP_WARNINGS_MAX) this.pendingStartupWarnings.shift();
			this.pendingStartupWarnings.push(notification);
			return;
		}
		for (const handler of this.handlers) try {
			Promise.resolve(handler(notification)).catch((error) => {
				embeddedAgentLog$1.warn("codex app-server notification handler failed", { error });
			});
		} catch (error) {
			embeddedAgentLog$1.warn("codex app-server notification handler failed", { error });
		}
	}
};
// extensions/codex/src/app-server/client-response.ts
function dispatchCodexAppServerResponse(response, attempts, source, preview) {
	const pending = attempts.get(response.id);
	if (!pending) return false;
	attempts.delete(response.id);
	if (response.error) {
		const error = new CodexAppServerRpcError(response.error, pending.method);
		pending.reject(error, error.code === CODEX_APP_SERVER_OVERLOADED_ERROR_CODE);
		return false;
	}
	const nativeExecution = pending.method === "thread/backgroundTerminals/list" && isJsonObject(response.result) && Array.isArray(response.result.data) && response.result.data.length > 0;
	const cache = pending.catalogProjection?.preview;
	if (cache && preview) try {
		for (const [index, row] of preview.rows.entries()) if (row.ephemeral !== true) {
			const cached = reuseCodexCatalogPreview(row, preview.states[index], cache);
			if (cached !== void 0) row.preview = cached;
		}
	} catch (error) {
		pending.reject(error instanceof Error ? error : new Error("Codex catalog projection failed", { cause: error }), false);
		return false;
	}
	recordCodexCatalogResponseSource(pending.method, response.result, source);
	pending.resolve(response.result);
	return nativeExecution;
}
// extensions/codex/src/app-server/request-admission.ts
function dispatchCodexRequestAttempt(attempt, options, assertTransportCurrent, writeMessage) {
	let consumed = false;
	const write = () => {
		if (consumed) return;
		consumed = true;
		if (!attempt.pending) return;
		assertTransportCurrent();
		try {
			options.assertCurrent?.();
		} catch (cause) {
			throw cause instanceof CodexAppServerScopedRequestRejectedError ? cause : new CodexAppServerScopedRequestRejectedError(coerceErrorMessage(cause), { cause });
		}
		writeMessage();
	};
	const rejectAdmission = (cause) => {
		attempt.failLocal(!consumed && !(cause instanceof CodexAppServerScopedRequestRejectedError) ? new CodexAppServerScopedRequestRejectedError(coerceErrorMessage(cause), { cause }) : toStringifiedError(cause));
	};
	try {
		if (options.withCurrent) options.withCurrent(write).then(() => {
			if (!consumed) throw new Error("Codex request authority did not admit the wire write");
		}).catch(rejectAdmission);
		else write();
	} catch (error) {
		rejectAdmission(error);
	}
}
// extensions/codex/src/app-server/dynamic-tool-response-state.ts
function createFailedDynamicToolResponse(message, options) {
	return {
		contentItems: [{
			type: "inputText",
			text: message
		}],
		success: false,
		diagnosticTerminalReason: options?.terminalReason ?? "failed",
		diagnosticTerminalType: "error",
		executionStarted: options?.unknownTool ? false : options?.executionStarted,
		executedArguments: options?.executedArguments,
		...options?.unknownTool ? { unknownTool: true } : {},
		sideEffectEvidence: options?.sideEffectEvidence === true || void 0
	};
}
function failedToolResult(message, status = "failed") {
	return {
		content: [{
			type: "text",
			text: message
		}],
		details: {
			status,
			error: message
		}
	};
}
// extensions/codex/src/app-server/tool-abort-terminal-reason.ts
const CODEX_ABORT_TERMINAL_REASONS = /* @__PURE__ */ new Map([
	["codex_startup_timeout", "timed_out"],
	["turn_completion_idle_timeout", "timed_out"],
	["turn_progress_idle_timeout", "timed_out"],
	["turn_terminal_idle_timeout", "timed_out"],
	["client_closed", "failed"]
]);
function resolveCodexToolAbortTerminalReason(signal) {
	const reason = signal.reason;
	if (typeof reason === "string") return CODEX_ABORT_TERMINAL_REASONS.get(reason) ?? "cancelled";
	if (reason && typeof reason === "object") {
		const record = reason;
		if (record.name === "TimeoutError" || record.reason === "timeout") return "timed_out";
	}
	return "cancelled";
}
// extensions/codex/src/app-server/dynamic-tool-execution.ts
const CODEX_DYNAMIC_TOOL_TIMEOUT_MS = 9e4;
const CODEX_DYNAMIC_TOOL_MAX_TIMEOUT_MS = 6e5;
const CODEX_DYNAMIC_TOOL_TIMEOUT_SECONDS_GRACE_MS = 3e4;
const CODEX_DYNAMIC_IMAGE_GENERATION_TOOL_TIMEOUT_MS = 12e4;
const CODEX_DYNAMIC_COMPUTER_GATEWAY_TIMEOUT_MS = 3e4;
const CODEX_DYNAMIC_COMPUTER_COMPLETION_GRACE_MS = 3e4;
const CODEX_DYNAMIC_IMAGE_TOOL_TIMEOUT_MS = 6e4;
const CODEX_DYNAMIC_MESSAGE_TOOL_TIMEOUT_MS = 6e5;
const CODEX_DYNAMIC_AGENTS_WAIT_TOOL_TIMEOUT_MS = 63e4;
const LOG_FIELD_MAX_LENGTH = 160;
function normalizeLogField(value) {
	if (typeof value !== "string") return;
	const normalized = value.replaceAll(String.fromCharCode(27), " ").replaceAll("\r", " ").replaceAll("\n", " ").replaceAll("	", " ").trim();
	if (!normalized) return;
	return truncateWithMarker(normalized, LOG_FIELD_MAX_LENGTH, {
		marker: "...",
		reserve: 3,
		trimEnd: false
	});
}
function readNumericTimeoutMs(value) {
	if (typeof value === "number" && Number.isFinite(value)) return Math.max(0, Math.floor(value));
	if (typeof value === "string") {
		const parsed = parseStrictNonNegativeInteger(value);
		return parsed === void 0 ? void 0 : Math.max(0, parsed);
	}
}
function formatDynamicToolTimeoutDetails(params) {
	const tool = normalizeLogField(params.call.tool) ?? "unknown";
	const baseMeta = {
		tool: params.call.tool,
		toolCallId: params.call.callId,
		threadId: params.call.threadId,
		turnId: params.call.turnId,
		timeoutMs: params.timeoutMs,
		timeoutKind: "codex_dynamic_tool_rpc"
	};
	if (tool !== "process" || !isJsonObject(params.call.arguments)) return {
		responseMessage: `OpenClaw dynamic tool call timed out after ${params.timeoutMs}ms while running tool ${tool}.`,
		consoleMessage: `codex dynamic tool timeout: tool=${tool} toolTimeoutMs=${params.timeoutMs}; per-tool-call watchdog, not session idle`,
		meta: baseMeta
	};
	const action = normalizeLogField(params.call.arguments.action);
	const sessionId = normalizeLogField(params.call.arguments.sessionId);
	const requestedTimeoutMs = readNumericTimeoutMs(params.call.arguments.timeout);
	const actionPart = action ? ` action=${action}` : "";
	const sessionPart = sessionId ? ` sessionId=${sessionId}` : "";
	const requestedPart = requestedTimeoutMs === void 0 ? "" : ` requestedWaitMs=${requestedTimeoutMs}`;
	const retryHint = action === "poll" ? "; repeated lines usually mean process-poll retry churn, not model progress" : "";
	const responseTarget = action || sessionId ? ` while waiting for process${actionPart}${sessionPart}` : " while waiting for the process tool";
	return {
		responseMessage: `OpenClaw dynamic tool call timed out after ${params.timeoutMs}ms${responseTarget}. This is a tool RPC timeout, not a session idle timeout.`,
		consoleMessage: `codex process tool timeout:${actionPart}${sessionPart} toolTimeoutMs=${params.timeoutMs}${requestedPart}; per-tool-call watchdog, not session idle${retryHint}`,
		meta: {
			...baseMeta,
			processAction: action,
			processSessionId: sessionId,
			processRequestedTimeoutMs: requestedTimeoutMs
		}
	};
}
async function handleDynamicToolCallWithTimeout(params) {
	return await runWithAsyncWorkResources(async (onAcquired) => {
		let didNotifyAgentToolResult = false;
		const conservativeRaceResponses = /* @__PURE__ */ new WeakSet();
		const finalizeTerminal = (response) => {
			const executionSnapshot = params.toolBridge.consumeToolExecutionSnapshot?.(params.call.callId);
			const ownerKey = params.toolBridge.sideEffectOwnerKeyForTool?.(params.call.tool);
			const observedExecutionStarted = executionSnapshot?.executionStarted ?? (conservativeRaceResponses.has(response) ? void 0 : response.executionStarted);
			const terminalResolution = params.observeToolTerminal?.({
				toolCallId: params.call.callId,
				toolName: params.call.tool,
				result: copyInternalToolResultState(response, {
					...response,
					details: response.transcriptDetails
				}),
				arguments: response.executedArguments ?? executionSnapshot?.executedArguments ?? params.call.arguments,
				...params.toolMeta ? { meta: params.toolMeta } : {},
				...ownerKey ? { ownerMutation: { ownerKey } } : {},
				replaySafe: ownerKey ? false : response.replaySafe,
				...observedExecutionStarted !== void 0 ? { executionStarted: observedExecutionStarted } : {},
				outcome: response.success ? "success" : "failure",
				...!response.success ? { failure: {
					error: readDynamicToolResponseText(response),
					...response.unknownTool ? { unknownTool: true } : {}
				} } : {}
			});
			if (terminalResolution) {
				response.terminalResolution = terminalResolution;
				response.executionStarted = terminalResolution.executionStarted;
				response.executedArguments = terminalResolution.executedArguments ?? response.executedArguments;
				response.sideEffectEvidence = terminalResolution.sideEffectEvidence || void 0;
			}
			return response;
		};
		const createFailedAfterPossibleDispatch = (message, terminalReason) => {
			const response = createFailedDynamicToolResponse(message, {
				executionStarted: true,
				sideEffectEvidence: true,
				terminalReason
			});
			conservativeRaceResponses.add(response);
			return response;
		};
		const notifyAgentToolResult = (event) => {
			if (didNotifyAgentToolResult) return;
			didNotifyAgentToolResult = true;
			try {
				params.onAgentToolResult?.(event);
			} catch (error) {
				const message = formatToolExecutionErrorMessage(error, "Unknown error");
				embeddedAgentLog$1.warn(`onAgentToolResult handler failed: tool=${params.call.tool} error=${message}`);
			}
		};
		const notifyFailedToolResult = (message, terminalReason = "failed") => {
			notifyAgentToolResult({
				toolName: params.call.tool,
				result: failedToolResult(message, terminalReason),
				isError: true
			});
		};
		if (params.signal.aborted) {
			const message = "OpenClaw dynamic tool call aborted before execution.";
			const terminalReason = resolveCodexToolAbortTerminalReason(params.signal);
			params.onFallbackSelected?.();
			notifyFailedToolResult(message, terminalReason);
			return finalizeTerminal(createFailedDynamicToolResponse(message, {
				executionStarted: false,
				terminalReason
			}));
		}
		const controller = new AbortController();
		let timeout;
		let timedOut = false;
		let toolCallSettled = false;
		let completedSuccessfully = false;
		let operationReleased = false;
		const cancellation = createDeferred$1();
		const abortFromRun = () => {
			const message = "OpenClaw dynamic tool call aborted.";
			const terminalReason = resolveCodexToolAbortTerminalReason(params.signal);
			controller.abort(params.signal.reason ?? /* @__PURE__ */ new Error(message));
			if (toolCallSettled) return;
			params.onFallbackSelected?.();
			notifyFailedToolResult(message, terminalReason);
			cancellation.resolve(createFailedAfterPossibleDispatch(message, terminalReason));
		};
		const releaseOperation = () => {
			if (operationReleased) return;
			operationReleased = true;
			params.signal.removeEventListener("abort", abortFromRun);
			if (!controller.signal.aborted) {
				const stackTraceLimit = Error.stackTraceLimit;
				Error.stackTraceLimit = 0;
				const reason = /* @__PURE__ */ new Error("OpenClaw dynamic tool call finished.");
				Error.stackTraceLimit = stackTraceLimit;
				controller.abort(reason);
			}
		};
		onAcquired({
			release: releaseOperation,
			releaseBeforeResultWhenIdle: true
		});
		const { timeoutMs } = params;
		if (timeoutMs !== null) {
			timeout = setTimeout(() => {
				timedOut = true;
				const timeoutDetails = formatDynamicToolTimeoutDetails({
					call: params.call,
					timeoutMs
				});
				params.onFallbackSelected?.();
				controller.abort(new Error(timeoutDetails.responseMessage));
				params.onTimeout?.();
				embeddedAgentLog$1.warn("codex dynamic tool call timed out", {
					...timeoutDetails.meta,
					consoleMessage: timeoutDetails.consoleMessage
				});
				notifyFailedToolResult(timeoutDetails.responseMessage, "timed_out");
				cancellation.resolve(createFailedAfterPossibleDispatch(timeoutDetails.responseMessage, "timed_out"));
			}, timeoutMs);
			timeout.unref?.();
		}
		try {
			params.signal.addEventListener("abort", abortFromRun, { once: true });
			if (params.signal.aborted) abortFromRun();
			const response = await Promise.race([params.toolBridge.handleToolCall(params.call, {
				signal: controller.signal,
				onAgentToolResult: notifyAgentToolResult,
				toolCallOrdinal: params.toolCallOrdinal,
				retainExecutionSnapshot: true
			}), cancellation.promise]);
			if (!response.success && !didNotifyAgentToolResult) notifyFailedToolResult(readDynamicToolResponseText(response), response.diagnosticTerminalReason ?? "failed");
			const terminal = finalizeTerminal(response);
			completedSuccessfully = terminal.success;
			return terminal;
		} catch (error) {
			const terminalReason = params.signal.aborted ? resolveCodexToolAbortTerminalReason(params.signal) : resolveToolExecutionErrorKind(error);
			const message = formatToolExecutionErrorMessage(error, "OpenClaw dynamic tool call failed.");
			notifyFailedToolResult(message, terminalReason);
			return finalizeTerminal(createFailedAfterPossibleDispatch(message, terminalReason));
		} finally {
			clearTimeout(timeout);
			toolCallSettled = true;
			if (!completedSuccessfully || timedOut || controller.signal.aborted) releaseOperation();
		}
	});
}
function readDynamicToolResponseText(response) {
	return response.contentItems.flatMap((item) => item.type === "inputText" && typeof item.text === "string" ? [item.text] : []).join("\n").trim() || "OpenClaw dynamic tool call failed.";
}
function toCodexDynamicToolProtocolResponse(response) {
	return {
		contentItems: response.contentItems,
		success: response.success
	};
}
function toCodexDynamicToolProgressResponse(response, protocolResponse, toolName) {
	const transcriptDetails = isJsonObject(response.transcriptDetails) ? response.transcriptDetails : void 0;
	const mcpAppPreview = isJsonObject(transcriptDetails?.mcpAppPreview) ? transcriptDetails.mcpAppPreview : void 0;
	const automationCreation = protocolResponse.success && !response.asyncStarted ? readAutomationToolCreation(toolName, transcriptDetails) : void 0;
	const note = transcriptDetails?.approvalNote;
	const approvalNote = isJsonObject(note) && typeof note.text === "string" && typeof note.decision === "string" ? {
		decision: note.decision,
		text: note.text
	} : void 0;
	if (response.asyncStarted !== true && !mcpAppPreview && !automationCreation && !approvalNote) return protocolResponse;
	return {
		...protocolResponse,
		details: {
			...mcpAppPreview ? { mcpAppPreview } : {},
			...approvalNote ? { approvalNote } : {},
			...response.asyncStarted ? {
				async: true,
				status: "started"
			} : {},
			...automationCreation ? { automationCreation } : {}
		}
	};
}
function resolveDynamicToolCallTimeoutMs(params) {
	if (params.call.tool === "autoreview" && params.parentTimeoutMs !== void 0) return params.parentTimeoutMs >= MAX_TIMER_TIMEOUT_MS ? null : addSafeTimeoutDelayGraceMs(params.parentTimeoutMs, CODEX_DYNAMIC_TOOL_TIMEOUT_SECONDS_GRACE_MS);
	const args = isJsonObject(params.call.arguments) ? params.call.arguments : void 0;
	const executionTimeoutMs = params.toolBridge?.availableTools.find((tool) => tool.name === params.call.tool)?.getExecutionTimeoutMs?.(params.call.arguments);
	if (executionTimeoutMs !== void 0) return addSafeTimeoutDelayGraceMs(executionTimeoutMs, CODEX_DYNAMIC_TOOL_TIMEOUT_SECONDS_GRACE_MS);
	if (params.call.tool === "openclaw" || params.call.tool === "ask_user" || params.call.tool === "secrets" && args?.action === "request") try {
		const timeoutSeconds = params.call.tool === "openclaw" ? void 0 : args?.timeoutSeconds;
		return normalizeQuestionTimeoutSeconds(timeoutSeconds) * 1e3 + CODEX_DYNAMIC_TOOL_TIMEOUT_SECONDS_GRACE_MS;
	} catch {
		return CODEX_DYNAMIC_TOOL_TIMEOUT_MS;
	}
	if (params.call.tool === "computer") return clampDynamicToolTimeoutMs(readComputerToolTimeoutMs(params.call.arguments));
	const browserTimeoutMs = params.call.tool === "browser" ? floorPositiveFiniteNumber(args?.timeoutMs) : void 0;
	if (browserTimeoutMs !== void 0) return clampDynamicToolTimeoutMs(browserTimeoutMs + CODEX_DYNAMIC_TOOL_TIMEOUT_SECONDS_GRACE_MS);
	if (params.call.tool === "message") return CODEX_DYNAMIC_MESSAGE_TOOL_TIMEOUT_MS;
	const isCollectorWait = params.call.tool === "agents_wait";
	return clampDynamicToolTimeoutMs(readDynamicToolCallTimeoutMs(params.call.arguments) ?? readConfiguredDynamicToolTimeoutMs(params.call.tool, params.config) ?? (isCollectorWait ? CODEX_DYNAMIC_AGENTS_WAIT_TOOL_TIMEOUT_MS : CODEX_DYNAMIC_TOOL_TIMEOUT_MS), isCollectorWait ? CODEX_DYNAMIC_AGENTS_WAIT_TOOL_TIMEOUT_MS : CODEX_DYNAMIC_TOOL_MAX_TIMEOUT_MS);
}
function resolveDynamicToolServerRequestTimeoutMs(call) {
	return Math.max(63e4, call ? resolveDynamicToolCallTimeoutMs({
		call,
		config: void 0
	}) ?? 0 : 0) + CODEX_DYNAMIC_TOOL_TIMEOUT_SECONDS_GRACE_MS;
}
function readComputerToolTimeoutMs(value) {
	const args = isJsonObject(value) ? value : void 0;
	const action = typeof args?.action === "string" ? args.action : void 0;
	const gatewayTimeoutMs = floorPositiveFiniteNumber(args?.timeoutMs) ?? CODEX_DYNAMIC_COMPUTER_GATEWAY_TIMEOUT_MS;
	const gatewayCallCount = action === "screenshot" || action === "wait" ? 3 : 4;
	return (action === "wait" || action === "hold_key" ? Math.max(0, Number(args?.duration) || 0) * 1e3 : 0) + gatewayCallCount * gatewayTimeoutMs + CODEX_DYNAMIC_COMPUTER_COMPLETION_GRACE_MS;
}
function readDynamicToolCallTimeoutMs(value) {
	if (!isJsonObject(value)) return;
	const timeoutMs = floorPositiveFiniteNumber(value.timeoutMs);
	if (timeoutMs !== void 0) return timeoutMs;
	const timeoutSecondsMs = readDynamicToolTimeoutSecondsAsMs(value.timeoutSeconds);
	return timeoutSecondsMs === void 0 ? void 0 : addTimerTimeoutGraceMs(timeoutSecondsMs, CODEX_DYNAMIC_TOOL_TIMEOUT_SECONDS_GRACE_MS);
}
function readConfiguredDynamicToolTimeoutMs(toolName, config) {
	if (toolName === "image_generate") {
		const imageModel = config?.agents?.defaults?.mediaModels?.image;
		if (!imageModel || typeof imageModel !== "object") return CODEX_DYNAMIC_IMAGE_GENERATION_TOOL_TIMEOUT_MS;
		return floorPositiveFiniteNumber(imageModel.timeoutMs) ?? CODEX_DYNAMIC_IMAGE_GENERATION_TOOL_TIMEOUT_MS;
	}
	if (toolName === "view_image") {
		const candidates = (config?.tools?.media?.models ?? []).filter((entry) => !entry.capabilities || entry.capabilities.includes("image"));
		const capabilityTimeoutMs = readTimeoutSecondsAsMs(config?.tools?.media?.image?.timeoutSeconds);
		return Math.max(capabilityTimeoutMs ?? CODEX_DYNAMIC_IMAGE_TOOL_TIMEOUT_MS, ...candidates.map((entry) => readTimeoutSecondsAsMs(entry.timeoutSeconds) ?? capabilityTimeoutMs ?? CODEX_DYNAMIC_IMAGE_TOOL_TIMEOUT_MS));
	}
}
function readTimeoutSecondsAsMs(value) {
	const seconds = floorPositiveFiniteNumber(value);
	return seconds === void 0 ? void 0 : seconds * 1e3;
}
function readDynamicToolTimeoutSecondsAsMs(value) {
	const seconds = asFiniteNumberInRange(value, { min: 1 });
	return seconds !== void 0 && Number.isInteger(seconds) ? seconds * 1e3 : void 0;
}
function clampDynamicToolTimeoutMs(timeoutMs, maximum = CODEX_DYNAMIC_TOOL_MAX_TIMEOUT_MS) {
	return Math.max(1, Math.min(maximum, Math.floor(timeoutMs)));
}
// extensions/codex/src/app-server/elicitation-response.ts
function createCodexElicitationResponse(action, content = null, meta = null) {
	return {
		action,
		content,
		_meta: meta
	};
}
// extensions/codex/src/app-server/server-requests.ts
var CodexServerRequestResolvedError = class extends Error {
	constructor() {
		super("Codex server request resolved by another client");
		this.name = "CodexServerRequestResolvedError";
	}
};
var CodexServerRequests = class {
	constructor(respond) {
		this.respond = respond;
		this.handlers = /* @__PURE__ */ new Set();
		this.refreshWork = new AsyncWorkScope();
		this.closed = false;
		this.active = /* @__PURE__ */ new Map();
	}
	resolve(params) {
		if (!isJsonObject(params) || typeof params.threadId !== "string") return;
		const id = params.requestId;
		if (typeof id !== "string" && typeof id !== "number") return;
		const request = this.active.get(id);
		if (request?.threadId === params.threadId) {
			this.active.delete(id);
			request.controller.abort(new CodexServerRequestResolvedError());
		}
	}
	close(error) {
		this.closed = true;
		this.closing ??= this.refreshWork.drain();
		const requests = [...this.active.values()];
		this.active.clear();
		for (const request of requests) request.controller.abort(error);
		return this.closing;
	}
	async handle(request) {
		if (this.closed) return;
		const controller = new AbortController();
		const entry = {
			threadId: isJsonObject(request.params) ? request.params.threadId : void 0,
			controller
		};
		this.active.set(request.id, entry);
		const deadline = createDeferred$1();
		const onAbort = () => deadline.resolve(void 0);
		controller.signal.addEventListener("abort", onAbort, { once: true });
		let timeout;
		let timeoutMs = resolveDynamicToolServerRequestTimeoutMs(readCodexDynamicToolCallParams(request.params));
		let settled = false;
		let executionTimeoutResolved = false;
		const armTimeout = () => {
			clearTimeout(timeout);
			timeout = setTimeout(() => {
				embeddedAgentLog$1.warn("codex app-server server request timed out", {
					id: request.id,
					method: request.method,
					timeoutMs
				});
				deadline.resolve(failedToolResponse(`OpenClaw dynamic tool call timed out after ${timeoutMs}ms before sending a response to Codex.`));
				controller.abort(/* @__PURE__ */ new Error("codex app-server server request timed out"));
			}, timeoutMs);
			timeout.unref?.();
		};
		const setExecutionTimeoutMs = (executionTimeoutMs) => {
			if (settled || controller.signal.aborted || executionTimeoutResolved || executionTimeoutMs !== null && (!Number.isFinite(executionTimeoutMs) || executionTimeoutMs <= 0)) return;
			executionTimeoutResolved = true;
			if (executionTimeoutMs === null) {
				clearTimeout(timeout);
				return;
			}
			timeoutMs = addSafeTimeoutDelayGraceMs(executionTimeoutMs, 3e4);
			armTimeout();
		};
		const dynamicTool = request.method === "item/tool/call";
		if (dynamicTool) armTimeout();
		const run = async () => {
			for (const handler of this.handlers) {
				if (controller.signal.aborted) return;
				const result = await handler(request, controller.signal, dynamicTool ? setExecutionTimeoutMs : void 0);
				if (result !== void 0) return result;
			}
		};
		try {
			const work = request.method === "account/chatgptAuthTokens/refresh" ? this.refreshWork.track(run) : run();
			const result = await Promise.race([work, deadline.promise]);
			if (this.active.get(request.id) === entry) this.respond({
				id: request.id,
				result: result === void 0 ? defaultServerRequestResponse(request) : result
			});
		} catch (error) {
			if (this.active.get(request.id) === entry) {
				embeddedAgentLog$1.warn("codex app-server server request handler failed", {
					id: request.id,
					method: request.method,
					error
				});
				this.respond({
					id: request.id,
					error: {
						code: -32603,
						message: coerceErrorMessage(error)
					}
				});
			}
		} finally {
			settled = true;
			clearTimeout(timeout);
			controller.signal.removeEventListener("abort", onAbort);
			if (this.active.get(request.id) === entry) this.active.delete(request.id);
		}
	}
};
function defaultServerRequestResponse(request) {
	if (request.method === "item/tool/call") return failedToolResponse("OpenClaw did not register a handler for this tool call. Native Codex subagents cannot run OpenClaw tools: ask the parent agent to call this tool, or ask it to use sessions_spawn for a worker that needs OpenClaw tools.");
	if (request.method === "item/commandExecution/requestApproval" || request.method === "item/fileChange/requestApproval") return { decision: "decline" };
	if (request.method === "item/permissions/requestApproval") return {
		permissions: {},
		scope: "turn"
	};
	if (request.method === "item/tool/requestUserInput") return { answers: {} };
	if (request.method === "mcpServer/elicitation/request") return createCodexElicitationResponse("decline", null, { message: "OpenClaw has no interactive handler for this elicitation." });
	return {};
}
function failedToolResponse(text) {
	return {
		contentItems: [{
			type: "inputText",
			text
		}],
		success: false
	};
}
// extensions/codex/src/app-server/client.ts
var client_exports = /* @__PURE__ */ __exportAll({
	CodexAppServerClient: () => CodexAppServerClient,
	CodexAppServerRpcError: () => CodexAppServerRpcError,
	isCodexAppServerApprovalRequest: () => isCodexAppServerApprovalRequest,
	isCodexAppServerBrokenPipeError: () => isCodexAppServerBrokenPipeError,
	isCodexAppServerIndeterminateRequestCancellationError: () => isCodexAppServerIndeterminateRequestCancellationError,
	isCodexAppServerIndeterminateTransportError: () => isCodexAppServerIndeterminateTransportError,
	isCodexAppServerOverloadError: () => isCodexAppServerOverloadError,
	isCodexAppServerPrewriteRequestCancellationError: () => isCodexAppServerPrewriteRequestCancellationError,
	isCodexAppServerRequestTimeoutError: () => isCodexAppServerRequestTimeoutError,
	isUnsupportedCodexAppServerVersionError: () => isUnsupportedCodexAppServerVersionError
});
const CODEX_APP_SERVER_STDERR_TAIL_MAX = 2e3;
const CODEX_APP_SERVER_OVERLOAD_MAX_RETRIES = 3;
const CODEX_APP_SERVER_OVERLOAD_RETRY_BASE_MS = 50;
function isCodexAppServerRequestTimeoutError(error) {
	return error instanceof Error && "code" in error && error.code === "CODEX_APP_SERVER_LOCAL_REQUEST_CANCELLED" && "reason" in error && error.reason === "timed out";
}
var CodexAppServerIndeterminateTransportError = class extends Error {
	constructor(method, cause) {
		super(`${method} transport failed after request write: ${cause.message}`, { cause });
		this.code = "CODEX_APP_SERVER_REQUEST_TRANSPORT_INDETERMINATE";
		this.mayHaveWritten = true;
		this.name = "CodexAppServerIndeterminateTransportError";
	}
};
function isCodexAppServerIndeterminateRequestCancellationError(error) {
	return hasRequestWriteState(error, "CODEX_APP_SERVER_LOCAL_REQUEST_CANCELLED", true);
}
function isCodexAppServerPrewriteRequestCancellationError(error) {
	return hasRequestWriteState(error, "CODEX_APP_SERVER_LOCAL_REQUEST_CANCELLED", false);
}
function isCodexAppServerIndeterminateTransportError(error) {
	return hasRequestWriteState(error, "CODEX_APP_SERVER_REQUEST_TRANSPORT_INDETERMINATE", true);
}
function hasRequestWriteState(error, code, written) {
	return error instanceof Error && "code" in error && error.code === code && "mayHaveWritten" in error && error.mayHaveWritten === written;
}
var CodexAppServerClient = class CodexAppServerClient {
	constructor(child) {
		this.instanceId = randomUUID();
		this.catalogWorker = new CodexCatalogWorker();
		this.pending = /* @__PURE__ */ new Map();
		this.serverRequests = new CodexServerRequests((response) => this.writeMessage(response));
		this.notificationDispatch = new CodexAppServerNotifications();
		this.closeHandlers = /* @__PURE__ */ new Set();
		this.transportExitHandlers = /* @__PURE__ */ new Set();
		this.nextId = 1;
		this.initialized = false;
		this.modelCatalogRevision = 0;
		this.closed = false;
		this.transportExited = false;
		this.nativeExecutionObserved = false;
		this.stderrTail = "";
		this.privateTransportSecrets = /* @__PURE__ */ new Set();
		this.privateStderrPending = "";
		this.writeMessage = createCodexAppServerMessageWriter({
			getTransport: () => this.child,
			isClosed: () => this.closed,
			onNativeExecution: () => {
				this.nativeExecutionObserved = true;
			}
		});
		this.child = child;
		this.closeMessageReader = listenCodexAppServerLines(child.stdout, (line) => {
			const route = readCodexCatalogDecodeRoute(line);
			if (route) return this.decodeCatalogLine(line, route);
			return this.handleParsedMessage(parseCodexAppServerMessage(line.toString("utf8"), logCodexAppServerParseFailure));
		}, (error) => this.closeWithError(toStringifiedError(error)));
		child.stdout.on("error", (error) => this.closeWithError(toStringifiedError(error)));
		observeCodexAppServerStderr(child.stderr, (chunk) => {
			const text = this.redactPrivateStderr(chunk);
			this.stderrTail = appendBoundedTail(this.stderrTail, text, CODEX_APP_SERVER_STDERR_TAIL_MAX);
		});
		child.once("error", (error) => this.closeWithError(toStringifiedError(error)));
		child.once("exit", (code, signal) => {
			this.transportExited = true;
			this.closeWithError(child.startupFailure?.error ?? child.exitError ?? buildCodexAppServerExitError(code, signal, this.stderrTail));
			for (const handler of this.transportExitHandlers) handler(this);
			this.transportExitHandlers.clear();
		});
		child.stdin.on?.("error", (error) => this.closeWithError(toStringifiedError(error)));
	}
	static async start(options, assertCurrent) {
		const defaults = resolveCodexAppServerRuntimeOptions().start;
		const startOptions = {
			...defaults,
			...options,
			headers: options?.headers ?? defaults.headers
		};
		if (startOptions.transport === "stdio" && startOptions.commandSource === "managed") throw new Error("Managed Codex app-server start options must be resolved before spawn.");
		if (startOptions.transport === "websocket" || startOptions.transport === "unix") {
			await assertCurrent?.();
			return new CodexAppServerClient(createWebSocketTransport(startOptions));
		}
		let client;
		try {
			await createStdioTransport(startOptions, process.env, assertCurrent, (child) => {
				client = new CodexAppServerClient(child);
			});
			return client;
		} catch (error) {
			await assertCurrent?.();
			if (client?.transportExited && hasCodexAppServerNaturalExit(client.child)) throw client.child.startupFailure?.error ?? buildCodexAppServerExitError(client.child.exitCode, client.child.signalCode, client.stderrTail);
			const stderr = client?.getStderrDiagnostic();
			throw stderr ? new Error(`${coerceErrorMessage(error)}; stderr=${JSON.stringify(stderr)}`, { cause: error }) : error;
		}
	}
	static fromTransport(child) {
		return new CodexAppServerClient(child);
	}
	async initialize() {
		if (this.initialized) return;
		const response = await this.request("initialize", buildCodexAppServerInitializeParams()).catch(async (error) => {
			if (this.closed && this.child.startupFailure) {
				await closeCodexAppServerTransportAndWait(this.child, { drainStdio: true });
				throw this.child.startupFailure.error ?? error;
			}
			throw error;
		});
		this.child.startupFailure?.complete();
		const serverVersion = assertSupportedCodexAppServerVersion(response);
		this.runtimeIdentity = buildCodexAppServerRuntimeIdentity(response, serverVersion);
		this.notify("initialized");
		this.initialized = true;
	}
	getPendingRequestMethods() {
		return [...new Set([...this.pending.values()].map(({ method }) => method))].toSorted();
	}
	getServerVersion() {
		return this.runtimeIdentity?.serverVersion;
	}
	getRuntimeIdentity() {
		return this.runtimeIdentity ? { ...this.runtimeIdentity } : void 0;
	}
	getStderrDiagnostic() {
		return redactCodexAppServerLinePreview(this.stderrTail) || void 0;
	}
	getCloseError() {
		return this.closeError;
	}
	getInstanceId() {
		return this.instanceId;
	}
	getModelCatalogRevision() {
		return this.modelCatalogRevision;
	}
	getTransportPid() {
		return this.child.pid;
	}
	request(method, params, optionsInput) {
		const options = optionsInput ?? {};
		if (this.closed) return Promise.reject(this.closeError ?? /* @__PURE__ */ new Error("codex app-server client is closed"));
		if (options.signal?.aborted) return Promise.reject(new CodexAppServerLocalRequestCancellationError(method, "aborted", false, options.signal?.reason));
		return this.requestWithOverloadRetry(method, params, options);
	}
	async requestWithOverloadRetry(method, params, options) {
		const deadline = options.timeoutMs !== void 0 && Number.isFinite(options.timeoutMs) ? performance.now() + options.timeoutMs : void 0;
		for (let retry = 0;; retry += 1) {
			const remainingTimeoutMs = remainingCodexRequestTime(method, options.signal, deadline);
			try {
				return await this.requestOnce(method, params, {
					...options,
					...remainingTimeoutMs !== void 0 ? { timeoutMs: remainingTimeoutMs } : {}
				}, retry + 1, deadline);
			} catch (error) {
				if (!isCodexAppServerOverloadError(error) || retry >= CODEX_APP_SERVER_OVERLOAD_MAX_RETRIES) throw error;
				const backoffMs = Math.round(CODEX_APP_SERVER_OVERLOAD_RETRY_BASE_MS * 2 ** retry * (.75 + Math.random() * .5));
				await this.waitForOverloadRetry(method, backoffMs, deadline, options.signal);
			}
		}
	}
	async waitForOverloadRetry(method, backoffMs, deadline, signal) {
		const remainingMs = remainingCodexRequestTime(method, signal, deadline);
		const delayMs = remainingMs === void 0 ? backoffMs : Math.min(backoffMs, remainingMs);
		try {
			await sleepWithAbort(delayMs, signal, { ref: false });
		} catch (error) {
			remainingCodexRequestTime(method, signal);
			throw error;
		}
	}
	requestOnce(method, params, options, overloadAttemptOrdinal, deadline) {
		if (this.closed) return Promise.reject(this.closeError ?? /* @__PURE__ */ new Error("codex app-server client is closed"));
		const id = codexCatalogRequestId(method, params, this.nextId++, options.catalogPreview);
		if (method === "account/login/start" || method === "account/logout" || method === "config/value/write" || method === "config/batchWrite") this.modelCatalogRevision += 1;
		const message = {
			id,
			method,
			params
		};
		const attempt = createCodexRequestAttempt({
			method,
			...method === "thread/list" ? { diagnosticIdentity: {
				clientInstanceId: this.instanceId,
				rpcId: id
			} } : {},
			onIngressRejected: options.onIngressRejected,
			onSettled: () => {
				if (this.pending.get(id) === attempt) this.pending.delete(id);
			},
			cancellationError: (reason, written, cause) => new CodexAppServerLocalRequestCancellationError(method, reason, written, cause),
			localError: (error, written) => written && !isCodexAppServerIndeterminateRequestCancellationError(error) && !isCodexAppServerIndeterminateTransportError(error) ? new CodexAppServerIndeterminateTransportError(method, error) : error
		});
		this.pending.set(id, attempt);
		if (options.catalogPreview) attempt.catalogProjection = {
			preview: options.catalogPreviewCache,
			remainingRows: options.catalogRows,
			singleThread: method === "thread/list" && isJsonObject(params) && params.limit === 1
		};
		const result = attempt.wait({
			...options,
			overloadAttemptOrdinal
		});
		dispatchCodexRequestAttempt(attempt, options, () => {
			if (this.closed) throw this.closeError ?? /* @__PURE__ */ new Error("codex app-server client is closed");
			remainingCodexRequestTime(method, options.signal, deadline);
		}, () => {
			this.writeMessage(message, (error) => attempt.failLocal(error), () => attempt.markWritten());
		});
		return result;
	}
	notify(method, params) {
		this.writeMessage({
			method,
			params
		});
	}
	addRequestHandler(handler) {
		this.serverRequests.handlers.add(handler);
		return () => this.serverRequests.handlers.delete(handler);
	}
	addNotificationHandler(handler) {
		return this.notificationDispatch.addHandler(handler);
	}
	addCloseHandler(handler) {
		this.closeHandlers.add(handler);
		return () => this.closeHandlers.delete(handler);
	}
	addTransportExitHandler(handler) {
		if (this.transportExited) {
			handler(this);
			return () => void 0;
		}
		this.transportExitHandlers.add(handler);
		return () => this.transportExitHandlers.delete(handler);
	}
	close(options) {
		this.closeWithError(/* @__PURE__ */ new Error("codex app-server client is closed"), options);
	}
	async closeAndWait(options) {
		this.markClosed(/* @__PURE__ */ new Error("codex app-server client is closed"));
		const [result] = await Promise.all([closeCodexAppServerTransportAndWait(this.child, {
			...options,
			gracefulExit: Boolean(this.child.pid) && !this.nativeExecutionObserved
		}), this.waitForCloseWork()]);
		if (this.nativeExecutionObserved) return {
			...result,
			cleanup: "uncertain"
		};
		if (result.cleanup === "terminated") embeddedAgentLog$1.warn("Codex app-server required forced shutdown; process cleanup confirmed");
		return result;
	}
	async waitForCloseWork() {
		await this.serverRequestsClosed;
		await this.catalogWorkerClosed;
	}
	protectPrivateTransportSecret(secret) {
		if (!/^[A-Za-z0-9_-]{43}$/.test(secret) || this.privateTransportSecrets.size >= 8) {
			if (!this.privateTransportSecrets.has(secret)) throw new Error("Invalid private Codex transport capability");
		}
		this.privateTransportSecrets.add(secret);
	}
	redactPrivateStderr(chunk) {
		let text = this.privateStderrPending + chunk;
		for (const secret of this.privateTransportSecrets) text = text.replaceAll(secret, "[REDACTED]");
		let held = 0;
		for (const secret of this.privateTransportSecrets) for (let length = 1; length < secret.length; length++) if (text.endsWith(secret.slice(0, length))) held = Math.max(held, length);
		this.privateStderrPending = held ? text.slice(-held) : "";
		return held ? text.slice(0, -held) : text;
	}
	handleParsedMessage(parsed, preview) {
		if (this.closed || !parsed || typeof parsed !== "object") return;
		const message = parsed;
		if (isRpcResponse(message)) {
			this.nativeExecutionObserved = dispatchCodexAppServerResponse(message, this.pending, codexCatalogSourceForClient(this), preview) || this.nativeExecutionObserved;
			return;
		}
		if (!("method" in message)) return;
		if ("id" in message && message.id !== void 0) {
			this.serverRequests.handle({
				id: message.id,
				method: message.method,
				params: message.params
			});
			return;
		}
		this.handleNotification({
			method: message.method,
			params: message.params
		});
	}
	async decodeCatalogLine(line, route) {
		const decoded = await this.catalogWorker.decode(line, route, this.pending);
		if (!decoded || this.closed) return;
		for (const failure of decoded.failures) logCodexAppServerParseFailure(failure);
		if (decoded.projectionError) this.pending.get(decoded.projectionError.id)?.reject(decoded.projectionError.error, false);
		else if (decoded.message) this.handleParsedMessage(decoded.message, decoded.preview);
	}
	handleNotification(notification) {
		const params = notification.params;
		if (notification.method === "serverRequest/resolved") this.serverRequests.resolve(params);
		if (notification.method === "item/commandExecution/outputDelta" || notification.method === "item/commandExecution/terminalInteraction" || isJsonObject(params) && (isJsonObject(params.item) && params.item.type === "commandExecution" || isJsonObject(params.turn) && Array.isArray(params.turn.items) && params.turn.items.some((item) => isJsonObject(item) && item.type === "commandExecution"))) this.nativeExecutionObserved = true;
		if (notification.method === "account/updated") this.modelCatalogRevision += 1;
		this.notificationDispatch.dispatch(notification);
	}
	closeWithError(error, options) {
		if (this.markClosed(error)) closeCodexAppServerTransport(this.child, {
			...options,
			drainStdio: !this.initialized && this.child.startupFailure !== void 0,
			gracefulExit: Boolean(this.child.pid) && !this.nativeExecutionObserved
		});
	}
	markClosed(error) {
		if (this.closed) return false;
		this.closed = true;
		closeCodexCatalogClientSource(this);
		materializeErrorStack(error);
		this.closeError = error;
		this.closeMessageReader();
		this.catalogWorkerClosed = this.catalogWorker.close(error);
		this.catalogWorkerClosed?.catch((closeError) => {
			embeddedAgentLog$1.warn("codex catalog worker shutdown failed", { error: closeError });
		});
		this.serverRequestsClosed = this.serverRequests.close(error);
		for (const pending of this.pending.values()) pending.close(error);
		this.pending.clear();
		for (const handler of this.closeHandlers) try {
			handler(this);
		} catch (closeError) {
			embeddedAgentLog$1.warn("codex app-server close handler failed", { error: closeError });
		}
		return true;
	}
};
const CODEX_APP_SERVER_APPROVAL_REQUEST_METHODS = /* @__PURE__ */ new Set([
	"item/commandExecution/requestApproval",
	"item/fileChange/requestApproval",
	"item/permissions/requestApproval"
]);
function isCodexAppServerApprovalRequest(method) {
	return CODEX_APP_SERVER_APPROVAL_REQUEST_METHODS.has(method);
}
export { readCodexAppServerWarningMessage as _, isCodexAppServerIndeterminateTransportError as a, CodexServerRequestResolvedError as c, resolveDynamicToolCallTimeoutMs as d, toCodexDynamicToolProgressResponse as f, failedToolResult as g, createFailedDynamicToolResponse as h, isCodexAppServerIndeterminateRequestCancellationError as i, createCodexElicitationResponse as l, resolveCodexToolAbortTerminalReason as m, client_exports as n, isCodexAppServerPrewriteRequestCancellationError as o, toCodexDynamicToolProtocolResponse as p, isCodexAppServerApprovalRequest as r, isCodexAppServerRequestTimeoutError as s, CodexAppServerClient as t, handleDynamicToolCallWithTimeout as u, isCodexAppServerBrokenPipeError as v };
