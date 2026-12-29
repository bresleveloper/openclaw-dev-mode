import { s as isProviderRefusalAssistantError } from "./diagnostics-BNvOQRz4.mjs";
import { n as asNonNegativeFiniteNumber, t as asFiniteNumber } from "./number-coercion-6oMkiEUS.mjs";
import { i as asOptionalRecord, o as isRecord } from "./record-coerce-zblOdUzZ.mjs";
import "./provider-error-Dd_IMKOn.mjs";
import { r as normalizeLowercaseStringOrEmpty } from "./string-coerce-D3Lb6m8f.mjs";
// packages/normalization-core/src/error-coercion.ts
function readProperty(value, key) {
	try {
		return value[key];
	} catch {
		return;
	}
}
function toErrorObject(value, fallbackMessage) {
	if (value instanceof Error) return value;
	if (typeof value === "string") return new Error(value);
	const error = new Error(fallbackMessage, { cause: value });
	if (typeof value === "object" && value !== null || typeof value === "function") Object.assign(error, value);
	return error;
}
function extractErrorCode(err) {
	if (!err || typeof err !== "object") return;
	const code = readProperty(err, "code");
	return typeof code === "string" || typeof code === "number" ? String(code) : void 0;
}
function readErrorName(err) {
	if (!err || typeof err !== "object") return "";
	const name = err.name;
	return typeof name === "string" ? name : "";
}
function collectErrorGraphCandidates(err, resolveNested) {
	if (err == null) return [];
	const candidates = [err];
	const seen = (/* @__PURE__ */ new Set()).add(err);
	for (const current of candidates) {
		if (!current || typeof current !== "object" || !resolveNested) continue;
		for (const nested of resolveNested(current)) if (nested != null && !seen.has(nested)) {
			seen.add(nested);
			candidates.push(nested);
		}
	}
	return candidates;
}
function extractErrorCodeOrErrno(err) {
	const code = extractErrorCode(err);
	if (code) return code.trim().toUpperCase();
	if (!err || typeof err !== "object") return;
	const errno = err.errno;
	if (typeof errno === "string" && errno.trim()) return errno.trim().toUpperCase();
	if (typeof errno === "number" && Number.isFinite(errno)) return String(errno);
}
function collectNestedErrorCandidates(err) {
	return collectErrorGraphCandidates(err, (current) => {
		const nested = [
			readProperty(current, "cause"),
			readProperty(current, "reason"),
			readProperty(current, "original"),
			readProperty(current, "error"),
			readProperty(current, "suppressed"),
			readProperty(current, "data")
		];
		const errors = readProperty(current, "errors");
		if (Array.isArray(errors)) nested.push(...errors);
		return nested;
	});
}
// packages/normalization-core/src/json-coercion.ts
function safeParseJson(value) {
	try {
		return JSON.parse(value);
	} catch {
		return;
	}
}
function safeParseJsonRecord(value) {
	return /^[\t\n\r ]*\{/.test(value) ? asOptionalRecord(safeParseJson(value)) : void 0;
}
// packages/ai/src/providers/openai-cache-split.ts
function resolveOpenAICacheSplit(params) {
	const cacheWrite = asNonNegativeFiniteNumber(params.write) ?? 0;
	const read = asNonNegativeFiniteNumber(params.read);
	if (read === void 0) return {
		cacheRead: 0,
		cacheWrite,
		cacheTelemetry: { state: "unavailable" }
	};
	const prompt = asNonNegativeFiniteNumber(params.prompt);
	return prompt !== void 0 && read + cacheWrite > prompt ? {
		cacheRead: read,
		cacheWrite
	} : {
		cacheRead: read,
		cacheWrite,
		cacheTelemetry: { state: "available" }
	};
}
// packages/ai/src/providers/openai-responses-terminal-usage.ts
function isResponsesOutputLimitToolCallError(message) {
	return message.stopReason === "error" && message.errorCode === "incomplete_tool_call" && !isProviderRefusalAssistantError(message) && message.diagnostics?.some(({ type, details }) => type === "openai_responses_terminal" && details?.eventType === "response.incomplete" && details.stopReason === "length" && details.incompleteReason === "max_output_tokens") === true;
}
function readCount(value) {
	return asNonNegativeFiniteNumber(value) ?? 0;
}
function mapResponsesTerminalUsage(usage) {
	if (!usage) return;
	const { cacheRead, cacheWrite, cacheTelemetry } = resolveOpenAICacheSplit({
		read: usage.input_tokens_details?.cached_tokens,
		write: usage.input_tokens_details?.cache_write_tokens,
		prompt: usage.input_tokens
	});
	const input = Math.max(0, readCount(usage.input_tokens) - cacheRead - cacheWrite);
	const output = readCount(usage.output_tokens);
	const bucketTotal = input + output + cacheRead + cacheWrite;
	const totalTokens = Math.max(bucketTotal, readCount(usage.total_tokens));
	const reportedInput = asNonNegativeFiniteNumber(usage.input_tokens);
	const reportedOutput = asNonNegativeFiniteNumber(usage.output_tokens);
	const reportedTotal = asNonNegativeFiniteNumber(usage.total_tokens);
	const hasCoherentContext = reportedInput !== void 0 && (reportedOutput !== void 0 || reportedTotal !== void 0 && reportedTotal >= reportedInput) && cacheRead + cacheWrite <= reportedInput;
	return {
		input,
		output,
		cacheRead,
		cacheWrite,
		...cacheTelemetry ? { cacheTelemetry } : {},
		contextUsage: hasCoherentContext ? {
			state: "available",
			promptTokens: reportedInput,
			totalTokens: Math.max(totalTokens, reportedInput + (reportedOutput ?? 0))
		} : { state: "unavailable" },
		totalTokens
	};
}
function applyResponsesCacheWritePricing(usage, reported, promptCacheTtl) {
	if (usage.cacheWrite === 0) return;
	const details = reported?.input_tokens_details?.cache_write_tokens_details;
	const shortWrites = asNonNegativeFiniteNumber(details?.ttl_30m_tokens);
	const longWrites = asNonNegativeFiniteNumber(details?.ttl_12h_tokens);
	const extendedWrites = shortWrites !== void 0 && longWrites !== void 0 && shortWrites + longWrites === usage.cacheWrite ? longWrites : promptCacheTtl === "12h" ? usage.cacheWrite : 0;
	const extendedCost = usage.cost.cacheWrite * (extendedWrites / usage.cacheWrite);
	usage.cost.cacheWrite += extendedCost;
	usage.cost.total += extendedCost;
}
function readResponsesReasoningTokens(usage) {
	return asFiniteNumber(usage?.output_tokens_details?.reasoning_tokens);
}
function mapResponsesTerminalStopReason(status) {
	if (!status) return "stop";
	switch (status) {
		case "completed": return "stop";
		case "incomplete": return "length";
		case "failed":
		case "cancelled": return "error";
		case "in_progress":
		case "queued": return "stop";
		default: throw new Error(`Unhandled stop reason: ${String(status)}`);
	}
}
function resolveResponsesTerminalStopReason(params) {
	const status = params.status ?? (params.terminalEventType === "response.incomplete" ? "incomplete" : void 0);
	if (status === "incomplete" && params.incompleteReason === "content_filter") return {
		stopReason: "error",
		errorMessage: "Provider incomplete_reason: content_filter"
	};
	if (status === "incomplete" && params.incompleteReason === "reasoning_deadline_exceeded") return {
		stopReason: "error",
		errorMessage: "This turn reached its reasoning deadline. Start a new turn to continue."
	};
	const stopReason = mapResponsesTerminalStopReason(status);
	if (stopReason === "stop" && params.hasToolCall) return { stopReason: "toolUse" };
	return { stopReason };
}
// packages/ai/src/transports/openai-responses-stream-errors.ts
const OUTPUT_IDENTITY_ERROR_CODE = "responses_output_identity_conflict";
function outputType(type) {
	return type === "reasoning" || type === "message" || type === "function_call" ? type : "other";
}
function isResponsesProviderTool(item) {
	return outputType(item.type) === "other";
}
function hasOnlyResponsesFunctionTools(request) {
	return request !== void 0 && (request.tools === void 0 || Array.isArray(request.tools) && request.tools.every((tool) => isRecord(tool) && tool.type === "function"));
}
var ResponsesOutputIdentityError = class extends Error {
	constructor(details) {
		super("Responses stream changed output item identity");
		this.code = OUTPUT_IDENTITY_ERROR_CODE;
		this.name = "ResponsesOutputIdentityError";
		this.errorBody = JSON.stringify({
			...details,
			expectedType: outputType(details.expectedType),
			actualType: outputType(details.actualType),
			mismatch: details.expectedType !== details.actualType ? "type" : "call_id",
			eventType: details.eventType === "response.output_item.added" || details.eventType === "response.output_item.done" || details.eventType === "response.completed" || details.eventType === "response.incomplete" ? details.eventType : "unknown",
			retrySafe: details.retrySafe && !details.completedToolCall
		});
	}
};
function resolveResponsesOutputIdentityRetry(message) {
	if (message.errorCode !== OUTPUT_IDENTITY_ERROR_CODE) return;
	return message.stopReason === "error" && message.content?.every((block) => block.type === "thinking" || block.type === "text" && block.text.length === 0) === true && safeParseJsonRecord(message.errorBody ?? "")?.retrySafe === true ? "retry" : "stop";
}
// packages/ai/src/utils/retryable-network-errors.ts
const WEBSOCKET_NON_RETRYABLE_CLOSE_ERROR_CODE = "ERR_WEBSOCKET_NON_RETRYABLE_CLOSE";
const TRANSIENT_NETWORK_CODES = /* @__PURE__ */ new Set([
	"ECONNRESET",
	"ECONNREFUSED",
	"ENOTFOUND",
	"ETIMEDOUT",
	"ESOCKETTIMEDOUT",
	"ECONNABORTED",
	"EPIPE",
	"ENETDOWN",
	"EHOSTUNREACH",
	"ENETUNREACH",
	"EADDRNOTAVAIL",
	"EAI_AGAIN",
	"UND_ERR_CONNECT_TIMEOUT",
	"UND_ERR_DNS_RESOLVE_FAILED",
	"UND_ERR_CONNECT",
	"UND_ERR_SOCKET",
	"UND_ERR_HEADERS_TIMEOUT",
	"UND_ERR_BODY_TIMEOUT",
	"ERR_HTTP2_INVALID_SESSION",
	"EPROTO",
	"ERR_SSL_WRONG_VERSION_NUMBER",
	"ERR_SSL_PROTOCOL_RETURNED_AN_ERROR",
	"ERR_WEBSOCKET_TRANSPORT"
]);
const TRANSIENT_NETWORK_ERROR_NAMES = /* @__PURE__ */ new Set([
	"AbortError",
	"ConnectTimeoutError",
	"HeadersTimeoutError",
	"BodyTimeoutError",
	"TimeoutError"
]);
const TRANSIENT_NETWORK_MESSAGE_CODE_RE = /\b(ECONNRESET|ECONNREFUSED|ENOTFOUND|ETIMEDOUT|ESOCKETTIMEDOUT|ECONNABORTED|EPIPE|ENETDOWN|EHOSTUNREACH|ENETUNREACH|EADDRNOTAVAIL|EAI_AGAIN|EPROTO|UND_ERR_CONNECT_TIMEOUT|UND_ERR_DNS_RESOLVE_FAILED|UND_ERR_CONNECT|UND_ERR_SOCKET|UND_ERR_HEADERS_TIMEOUT|UND_ERR_BODY_TIMEOUT|ERR_HTTP2_INVALID_SESSION)\b/i;
const TRANSIENT_NETWORK_MESSAGE_SNIPPETS = [
	"getaddrinfo",
	"socket hang up",
	"client network socket disconnected before secure tls connection was established",
	"network error",
	"network is unreachable",
	"temporary failure in name resolution",
	"upstream connect error",
	"disconnect/reset before headers",
	"tlsv1 alert",
	"ssl routines",
	"packet length too long",
	"write eproto"
];
const RETRYABLE_CONNECTION_ERROR_CODE_RE = /\b(?:ECONNRESET|ECONNREFUSED|ETIMEDOUT|EPIPE|EHOSTUNREACH|ENETUNREACH|EAI_AGAIN|UND_ERR_SOCKET)\b/i;
function hasRetryableConnectionErrorCode(message) {
	return RETRYABLE_CONNECTION_ERROR_CODE_RE.test(message);
}
function isTransientNetworkError(err) {
	if (!err) return false;
	const candidates = collectNestedErrorCandidates(err);
	if (candidates.some((candidate) => extractErrorCodeOrErrno(candidate) === "ERR_WEBSOCKET_NON_RETRYABLE_CLOSE")) return false;
	for (const candidate of candidates) {
		const code = extractErrorCodeOrErrno(candidate);
		if (code && TRANSIENT_NETWORK_CODES.has(code)) return true;
		const name = readErrorName(candidate);
		if (name && TRANSIENT_NETWORK_ERROR_NAMES.has(name)) return true;
		if (!candidate || typeof candidate !== "object") continue;
		const message = normalizeLowercaseStringOrEmpty(candidate.message);
		if (!message) continue;
		if (TRANSIENT_NETWORK_MESSAGE_CODE_RE.test(message) || message === "fetch failed" || /:\s*fetch failed$/.test(message) || TRANSIENT_NETWORK_MESSAGE_SNIPPETS.some((snippet) => message.includes(snippet))) return true;
	}
	return false;
}
// packages/ai/src/transports/model-transport-debug.ts
function isTruthyEnv(value) {
	const normalized = normalizeLowercaseStringOrEmpty(value);
	return normalized.length > 0 && normalized !== "0" && normalized !== "false" && normalized !== "off" && normalized !== "no";
}
function resolveModelPayloadDebugMode(env = process.env) {
	const normalized = normalizeLowercaseStringOrEmpty(env.OPENCLAW_DEBUG_MODEL_PAYLOAD);
	if (normalized === "tools" || normalized === "full-redacted" || normalized === "summary") return normalized;
	return "off";
}
function resolveModelSseDebugMode(env = process.env) {
	const normalized = normalizeLowercaseStringOrEmpty(env.OPENCLAW_DEBUG_SSE);
	if (normalized === "peek") return "peek";
	return isTruthyEnv(normalized) ? "events" : "off";
}
function emitModelTransportDebug(log, message) {
	const env = process.env;
	if (isTruthyEnv(env.OPENCLAW_DEBUG_MODEL_TRANSPORT) || resolveModelPayloadDebugMode(env) !== "off" || resolveModelSseDebugMode(env) !== "off" || isTruthyEnv(env.OPENCLAW_DEBUG_CODE_MODE)) {
		if (log.isEnabled?.("info") !== false) log.info(typeof message === "function" ? message() : message);
		return;
	}
	if (log.isEnabled?.("debug") === false) return;
	if (typeof message === "function" && log.debugLazy) log.debugLazy(message);
	else log.debug(typeof message === "function" ? message() : message);
}
function emitModelTransportError(log, label, detail, signal) {
	const aborted = signal?.aborted === true && signal.reason instanceof Error && signal.reason.name === "AbortError";
	const message = () => `[${label}] ${aborted ? "aborted" : "error"} ${typeof detail === "function" ? detail() : detail}`;
	if (aborted) emitModelTransportDebug(log, message);
	else if (log.isEnabled?.("warn") !== false) log.warn(message());
}
// packages/ai/src/transports/model-transport-url.ts
function formatModelTransportDebugUrl(rawUrl) {
	const parsed = URL.parse(rawUrl);
	if (!parsed) return "<invalid-url>";
	parsed.username = "";
	parsed.password = "";
	parsed.search = "";
	parsed.hash = "";
	return parsed.toString();
}
function formatModelTransportDebugBaseUrl(rawUrl) {
	return rawUrl ? formatModelTransportDebugUrl(rawUrl) : "default";
}
export { toErrorObject as S, readResponsesReasoningTokens as _, resolveModelPayloadDebugMode as a, safeParseJsonRecord as b, hasRetryableConnectionErrorCode as c, hasOnlyResponsesFunctionTools as d, isResponsesProviderTool as f, mapResponsesTerminalUsage as g, isResponsesOutputLimitToolCallError as h, emitModelTransportError as i, isTransientNetworkError as l, applyResponsesCacheWritePricing as m, formatModelTransportDebugUrl as n, resolveModelSseDebugMode as o, resolveResponsesOutputIdentityRetry as p, emitModelTransportDebug as r, WEBSOCKET_NON_RETRYABLE_CLOSE_ERROR_CODE as s, formatModelTransportDebugBaseUrl as t, ResponsesOutputIdentityError as u, resolveResponsesTerminalStopReason as v, extractErrorCodeOrErrno as x, resolveOpenAICacheSplit as y };
