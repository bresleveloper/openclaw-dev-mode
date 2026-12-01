import { i as asOptionalRecord, n as asNullableRecord, t as asNonArrayRecord } from "./record-coerce-BgUo6bj4.mjs";
import { n as createAssistantMessageDiagnostic, t as appendAssistantMessageDiagnostic } from "./diagnostics-DP1SXgAW.mjs";
import { a as createAssistantMessageEventStream } from "./event-stream-Bf6cK7-d.mjs";
import { A as headersToRecord, r as getAiTransportHost } from "./host-BVnJhCP4.mjs";
import { a as projectDiagnosticValue, n as projectProviderError, r as readTransportDiagnosticLabel } from "./provider-error-B7aKA_dg.mjs";
import { l as isTransientNetworkError } from "./diagnostics-D71kX3ws.mjs";
import { t as createZeroUsage } from "./usage-B8ggJtuG.mjs";
import { t as sanitizeSurrogates } from "./sanitize-unicode-B3kUqQ-q.mjs";
import { t as shortHash } from "./hash-Cx359qsb.mjs";
import { parse } from "partial-json";
// packages/retry/src/index.ts
const MAX_TIMER_TIMEOUT_MS = 2147e6;
function createAbortError(message, options) {
	const error = new Error(message, options);
	error.name = "AbortError";
	return error;
}
function racePromiseWithAbortSignal(operation, signal, createError = (abortedSignal) => createAbortError("Operation aborted", { cause: abortedSignal.reason })) {
	const run = () => {
		try {
			return typeof operation === "function" ? operation() : operation;
		} catch (error) {
			return Promise.reject(error);
		}
	};
	if (!signal) return run();
	const abortError = () => createError(signal);
	if (signal.aborted) {
		const aborted = Promise.reject(abortError());
		return typeof operation === "function" ? aborted : Promise.race([aborted, operation]);
	}
	let onAbort;
	const aborted = new Promise((_, reject) => {
		onAbort = () => reject(abortError());
		signal.addEventListener("abort", onAbort, { once: true });
	});
	return Promise.race([run(), aborted]).finally(() => {
		signal.removeEventListener("abort", onAbort);
	});
}
/** Bounds observation without cancelling work; a factory starts only after the timer is armed. */
async function raceWithTimeout(operation, timeoutMs, onTimeout, options = {}) {
	let timer;
	let onAbort;
	try {
		const deadline = new Promise((resolve, reject) => {
			const settle = (result) => {
				try {
					resolve(result());
				} catch (error) {
					reject(error);
				}
			};
			timer = setTimeout(() => settle(onTimeout), timeoutMs);
			if (options.ref === false) timer.unref?.();
			const signal = options.signal;
			if (signal) {
				onAbort = () => settle(() => {
					if (options.onAbort) return options.onAbort(signal);
					throw createAbortError("Operation aborted", { cause: signal.reason });
				});
				signal.addEventListener("abort", onAbort, { once: true });
				if (signal.aborted) onAbort();
			}
		});
		let source;
		try {
			source = typeof operation === "function" ? operation() : operation;
		} catch (error) {
			deadline.catch(() => {});
			throw error;
		}
		return await Promise.race([source, deadline]);
	} finally {
		clearTimeout(timer);
		if (onAbort) options.signal?.removeEventListener("abort", onAbort);
	}
}
const DEFAULT_RETRY_CONFIG = {
	attempts: 3,
	minDelayMs: 300,
	maxDelayMs: 3e4,
	jitter: 0
};
const defaultSleep = async (ms) => {
	let remainingMs = ms;
	do {
		const delayMs = Math.min(remainingMs, MAX_TIMER_TIMEOUT_MS);
		await new Promise((resolve) => {
			setTimeout(resolve, delayMs);
		});
		remainingMs -= delayMs;
	} while (remainingMs > 0);
};
function clampNumber(value, fallback, min, max) {
	if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
	return Math.min(Math.max(value, min ?? Number.NEGATIVE_INFINITY), max ?? Number.POSITIVE_INFINITY);
}
function resolveRetryDelayMs(value) {
	return Math.min(Math.max(Math.round(value === Number.POSITIVE_INFINITY ? MAX_TIMER_TIMEOUT_MS : Number.isFinite(value) ? value : 0), 0), MAX_TIMER_TIMEOUT_MS);
}
function resolveRetryConfig(defaults = DEFAULT_RETRY_CONFIG, overrides) {
	const attempts = Math.max(1, Math.round(clampNumber(overrides?.attempts, defaults.attempts)));
	const minDelayMs = resolveRetryDelayMs(clampNumber(overrides?.minDelayMs, defaults.minDelayMs, 0));
	const maxDelayMs = Math.max(minDelayMs, resolveRetryDelayMs(clampNumber(overrides?.maxDelayMs, defaults.maxDelayMs, 0)));
	const jitter = overrides?.jitter;
	const fallbackJitter = defaults.jitter;
	return {
		attempts,
		minDelayMs,
		maxDelayMs,
		jitter: jitter === "full" ? jitter : typeof jitter === "number" && Number.isFinite(jitter) ? Math.min(Math.max(jitter, 0), 1) : fallbackJitter
	};
}
function applyJitter(delayMs, jitter, mode, random) {
	if (jitter === "full") {
		if (mode === "symmetric") return Math.max(0, Math.round(delayMs * (.5 + random() * .5)));
		return Math.max(0, Math.ceil(delayMs * (1 + random())));
	}
	if (jitter <= 0) return mode === "positive" ? Math.ceil(delayMs) : delayMs;
	const fraction = random();
	const raw = delayMs * (1 + (mode === "positive" ? fraction * jitter : (fraction * 2 - 1) * jitter));
	return Math.max(0, mode === "positive" ? Math.ceil(raw) : Math.round(raw));
}
function toRetryError(value, fallbackMessage = "Non-Error thrown") {
	if (value instanceof Error) return value;
	if (typeof value === "string") return new Error(value);
	const error = new Error(fallbackMessage, { cause: value });
	if (typeof value === "object" && value !== null || typeof value === "function") Object.assign(error, value);
	return error;
}
function createRetryRunner(runtime = {}) {
	const runtimeRandom = runtime.random ?? Math.random;
	const createFailure = runtime.createFailure ?? ((errors) => toRetryError(errors.at(-1) ?? /* @__PURE__ */ new Error("Retry failed")));
	return async function retryAsync(fn, attemptsOrOptions = 3, initialDelayMs = 300) {
		const attemptErrors = [];
		const numeric = typeof attemptsOrOptions === "number";
		const options = typeof attemptsOrOptions === "number" ? { attempts: attemptsOrOptions } : attemptsOrOptions;
		const resolved = resolveRetryConfig(DEFAULT_RETRY_CONFIG, options);
		const maxAttempts = resolved.attempts;
		const minDelayMs = resolved.minDelayMs;
		const maxDelayMs = resolved.maxDelayMs > 0 ? resolved.maxDelayMs : Number.POSITIVE_INFINITY;
		const retryAfterMaxDelayMs = options.retryAfterMaxDelayMs === void 0 ? maxDelayMs : Math.max(minDelayMs, resolveRetryDelayMs(clampNumber(options.retryAfterMaxDelayMs, maxDelayMs, 0)));
		const random = options.random ?? runtimeRandom;
		const sleep = options.sleep ?? defaultSleep;
		const shouldRetry = options.shouldRetry ?? (() => true);
		for (let attempt = 1; attempt <= maxAttempts; attempt += 1) try {
			return await fn();
		} catch (err) {
			attemptErrors.push(err);
			if (attempt >= maxAttempts || runtime.shouldRetry?.(err) === false || !shouldRetry(err, attempt)) break;
			if (numeric) {
				await defaultSleep(resolveRetryDelayMs(initialDelayMs * 2 ** (attempt - 1)));
				continue;
			}
			const context = {
				attempt,
				maxAttempts,
				err,
				label: options.label
			};
			const retryAfterMs = options.retryAfterMs?.(err);
			const hasRetryAfter = typeof retryAfterMs === "number" && Number.isFinite(retryAfterMs);
			const configuredDelay = typeof options.delayMs === "function" ? options.delayMs(context) : options.delayMs;
			const resolvedConfiguredDelay = configuredDelay === void 0 ? void 0 : resolveRetryDelayMs(configuredDelay);
			const baseDelay = hasRetryAfter ? Math.max(retryAfterMs, minDelayMs) : resolvedConfiguredDelay === void 0 ? minDelayMs * 2 ** (attempt - 1) : Math.max(resolvedConfiguredDelay, minDelayMs);
			const delayCap = hasRetryAfter ? retryAfterMaxDelayMs : maxDelayMs;
			let delay = Math.min(baseDelay, delayCap);
			const canHonorRetryAfter = hasRetryAfter && (retryAfterMs ?? 0) <= delayCap;
			const wantsPositiveDraw = resolved.jitter === "full" ? !hasRetryAfter || canHonorRetryAfter : canHonorRetryAfter;
			delay = applyJitter(delay, resolved.jitter, wantsPositiveDraw ? "positive" : "symmetric", random);
			delay = Math.min(Math.max(delay, minDelayMs), delayCap);
			await options.onRetry?.({
				...context,
				delayMs: delay
			});
			if (delay > 0) await sleep(delay);
		}
		throw createFailure(attemptErrors);
	};
}
createRetryRunner();
// packages/ai/src/utils/json-parse.ts
const SIMPLE_JSON_ESCAPES = /* @__PURE__ */ new Set([
	"\"",
	"\\",
	"/",
	"b",
	"f",
	"n",
	"r",
	"t"
]);
const JSON_CONTROL_ESCAPES = /* @__PURE__ */ new Set([
	"b",
	"f",
	"n",
	"r",
	"t"
]);
/**
* Repairs malformed JSON string literals by:
* - escaping raw control characters inside strings
* - doubling backslashes before invalid escape characters
*
* By default a valid control escape (`\n`, `\t`, ...) that follows a Windows-path-looking
* prefix is treated as an unescaped path separator and doubled. Pass
* `preserveValidControlEscapes` when the text is authoritative (for example a completed
* tool-call argument buffer) and every valid escape must survive as written.
*/
function repairJson(json, options) {
	if (!/[\\\x00-\x1f]/.test(json)) return json;
	const preserveValidControlEscapes = options?.preserveValidControlEscapes === true;
	let repaired = "";
	let inString = false;
	let stringValuePrefix = "";
	for (let index = 0; index < json.length; index++) {
		const char = json.charAt(index);
		if (!inString) {
			repaired += char;
			if (char === "\"") {
				inString = true;
				stringValuePrefix = "";
			}
			continue;
		}
		if (char === "\"") {
			repaired += char;
			inString = false;
			stringValuePrefix = "";
			continue;
		}
		if (char === "\\") {
			const nextChar = json.charAt(index + 1);
			if (!nextChar) {
				repaired += "\\\\";
				continue;
			}
			if (nextChar === "u") {
				const unicodeDigits = json.slice(index + 2, index + 6);
				if (/^[0-9a-fA-F]{4}$/.test(unicodeDigits)) {
					repaired += `\\u${unicodeDigits}`;
					stringValuePrefix += `\\u${unicodeDigits}`;
					index += 5;
					continue;
				}
			}
			if (!preserveValidControlEscapes && JSON_CONTROL_ESCAPES.has(nextChar)) {
				stringValuePrefix = stringValuePrefix.slice(-160);
				if (/(?:^|[^A-Za-z0-9])[A-Za-z]:(?:[\\/][^"\\/:*?<>|\r\n]*)*$/.test(stringValuePrefix)) {
					repaired += "\\\\";
					stringValuePrefix += "\\";
					continue;
				}
			}
			if (SIMPLE_JSON_ESCAPES.has(nextChar)) {
				repaired += `\\${nextChar}`;
				stringValuePrefix += nextChar === "\\" ? "\\" : `\\${nextChar}`;
				index += 1;
				continue;
			}
			repaired += "\\\\";
			stringValuePrefix += "\\";
			continue;
		}
		repaired += char.charCodeAt(0) <= 31 ? JSON.stringify(char).slice(1, -1) : char;
		stringValuePrefix += char;
	}
	return repaired;
}
function parseJsonWithRepair(json) {
	return JSON.parse(repairJson(json));
}
/**
* Attempts to parse potentially incomplete JSON during streaming.
* Always returns a valid object, even if the JSON is incomplete.
*
* @param partialJson The partial JSON string from streaming
* @returns Parsed object or empty object if parsing fails
*/
function parseStreamingJson(partialJson) {
	if (!partialJson || partialJson.trim() === "") return {};
	try {
		return asNonArrayRecord(parseJsonWithRepair(partialJson));
	} catch {
		try {
			return asNonArrayRecord(parse(partialJson));
		} catch {
			return {};
		}
	}
}
const TOOL_ARGUMENT_PREVIEW_FIRST_CHECKPOINT_CHARS = 512;
/**
* Streamed tool-call arguments are preview-only; the terminal parse re-reads
* the full buffer authoritatively at content_block_stop. Reparsing every delta
* scans an ever-growing buffer and makes assembly quadratic in the argument
* size, so refresh previews on a geometric length schedule instead — bounded
* staleness, linear total parse work.
*/
function createToolArgumentPreviewSchedule() {
	let nextCheckpointChars = TOOL_ARGUMENT_PREVIEW_FIRST_CHECKPOINT_CHARS;
	return (accumulatedChars) => {
		if (accumulatedChars < nextCheckpointChars) return false;
		nextCheckpointChars = accumulatedChars * 2;
		return true;
	};
}
// packages/ai/src/transports/json-unsafe-integers.ts
/**
* JSON parsing helpers that preserve integer literals larger than
* Number.MAX_SAFE_INTEGER as strings before JSON.parse can round them.
*/
const MAX_SAFE_INTEGER_ABS_STR = String(Number.MAX_SAFE_INTEGER);
const JSON_STRING_OR_NUMBER_RE = /"(?:\\[\s\S]|[^"\\])*"?|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/g;
/** Quotes integer literals above Number.MAX_SAFE_INTEGER before JSON.parse. */
function quoteUnsafeIntegerLiterals(input) {
	if (!/(?:^|\D)\d{16}/.test(input)) return input;
	return input.replace(JSON_STRING_OR_NUMBER_RE, (token, offset) => {
		if (token[0] === "\"" || /[.eE]/.test(token) || /[.eE]/.test(input.charAt(offset + token.length))) return token;
		const digits = token[0] === "-" ? token.slice(1) : token;
		return digits.length > MAX_SAFE_INTEGER_ABS_STR.length || digits.length === MAX_SAFE_INTEGER_ABS_STR.length && digits > MAX_SAFE_INTEGER_ABS_STR ? `"${token}"` : token;
	});
}
/** Parses JSON while preserving unsafe integer literals as strings. */
function parseJsonPreservingUnsafeIntegers(input) {
	return JSON.parse(quoteUnsafeIntegerLiterals(input));
}
/** Parses or accepts an object while preserving unsafe integer literals in string input. */
function parseJsonObjectPreservingUnsafeIntegers(value) {
	if (typeof value === "string") try {
		return asNullableRecord(parseJsonPreservingUnsafeIntegers(value));
	} catch {
		return null;
	}
	return asNullableRecord(value);
}
// packages/ai/src/transports/transport-stream-shared.ts
/** A single synchronous scanner per stream; undefined requests the next reader result. */
function* decodeSseFrames(limit) {
	const decoder = new TextDecoder();
	const streaming = { stream: true };
	const parts = [];
	let partsLength = 0;
	let tail = "";
	const lengthOf = limit?.unit === "bytes" ? (text) => Buffer.byteLength(text, "utf8") : (text) => text.length;
	const assertWithinLimit = (length) => {
		if (limit && length > limit.max) throw new Error(limit.message);
	};
	for (;;) {
		const { done, value } = yield void 0;
		const buffer = tail + decoder.decode(value, done ? void 0 : streaming);
		let start = 0;
		let cr = buffer.indexOf("\r");
		let lf = buffer.indexOf("\n");
		for (;;) {
			let frameEnd = buffer.length;
			let boundaryEnd = -1;
			let previousStart = -1;
			let previousEnd = -1;
			while (cr >= 0 || lf >= 0) {
				const next = cr < 0 ? lf : lf < 0 ? cr : Math.min(cr, lf);
				const end = next + (buffer[next] === "\r" && buffer[next + 1] === "\n" ? 2 : 1);
				if (cr >= 0 && cr < end) cr = buffer.indexOf("\r", end);
				if (lf >= 0 && lf < end) lf = buffer.indexOf("\n", end);
				if (previousEnd === next) {
					frameEnd = previousStart;
					boundaryEnd = end;
					break;
				}
				previousStart = next;
				previousEnd = end;
			}
			if (boundaryEnd < 0 && (!done || !parts.length && start === buffer.length)) break;
			let frame = buffer.slice(start, frameEnd);
			if (limit) assertWithinLimit(partsLength + lengthOf(frame));
			if (parts.length) {
				parts.push(frame);
				frame = parts.join("");
				parts.length = 0;
				partsLength = 0;
			}
			start = boundaryEnd < 0 ? buffer.length : boundaryEnd;
			yield {
				frame,
				terminated: boundaryEnd >= 0
			};
			if (boundaryEnd < 0) break;
		}
		let split = buffer.length;
		while (split > start && buffer.length - split < 3) {
			const last = buffer.charCodeAt(split - 1);
			if (last !== 10 && last !== 13) break;
			split--;
		}
		if (split > start) {
			const part = buffer.slice(start, split);
			parts.push(part);
			if (limit) partsLength += lengthOf(part);
		}
		tail = buffer.slice(split);
		if (limit) assertWithinLimit(partsLength + lengthOf(tail));
		if (done) return;
	}
}
/** Decodes frame boundaries; callers retain reader lifetime and protocol admission. */
async function* iterateSseFrames(read, limit) {
	const decoder = decodeSseFrames(limit);
	for (let next = decoder.next(); !next.done;) if (next.value === void 0) next = decoder.next(await read());
	else {
		yield next.value;
		next = decoder.next();
	}
}
const EMPTY_TOOL_RESULT_TEXT = "(no output)";
const MALFORMED_TOOL_CALL_TERMINAL_ERROR_MESSAGE = "Provider completed tool call with malformed JSON arguments";
function sanitizeTransportPayloadText(text) {
	if (typeof text !== "string") return "";
	return sanitizeSurrogates(text);
}
function sanitizeNonEmptyTransportPayloadText(text, fallback = EMPTY_TOOL_RESULT_TEXT) {
	const sanitized = sanitizeTransportPayloadText(text);
	return sanitized.trim().length > 0 ? sanitized : fallback;
}
function coerceTransportToolCallArguments(argumentsValue) {
	const argumentsRecord = asOptionalRecord(argumentsValue);
	if (argumentsRecord) return argumentsRecord;
	if (typeof argumentsValue === "string") try {
		return asNonArrayRecord(JSON.parse(argumentsValue));
	} catch {}
	return {};
}
/** Stable terminal fact: presentation must not infer unfinished calls from provider prose. */
var IncompleteToolCallError = class extends Error {
	constructor(..._args) {
		super(..._args);
		this.code = "incomplete_tool_call";
	}
};
const MALFORMED_TOOL_CALL_TERMINAL_ERROR_CODE = "malformed_tool_call_arguments";
/**
* Repair a complete-but-invalid terminal argument buffer. Anthropic fine-grained tool
* streaming skips server-side JSON validation, so a finished tool_use block can carry raw
* control characters or invalid escapes inside string values. Only string-literal repairs
* are applied and every valid escape is preserved as written; truncated or non-object
* buffers stay rejected so a cut-off write never executes with partial arguments.
*/
function repairTerminalToolCallArguments(value) {
	const repaired = repairJson(value, { preserveValidControlEscapes: true });
	if (repaired === value) return null;
	return parseJsonObjectPreservingUnsafeIntegers(repaired);
}
/**
* Admit only complete object-shaped terminal tool arguments; partial parsing is preview-only.
* `repairStringLiterals` opts a stream whose provider may deliver unvalidated tool input into
* string-literal repair before rejection.
*/
function parseTerminalToolCallArguments(value, errorMessage = MALFORMED_TOOL_CALL_TERMINAL_ERROR_MESSAGE, options) {
	const parsed = parseJsonObjectPreservingUnsafeIntegers(value);
	if (parsed) return parsed;
	const repairStringLiterals = options?.repairStringLiterals === true && typeof value === "string";
	if (repairStringLiterals) {
		const repaired = repairTerminalToolCallArguments(value);
		if (repaired) return repaired;
	}
	const text = typeof value === "string" ? value : void 0;
	/**
	* Bounded, content-free diagnostics for a rejected terminal argument buffer. Carried as the
	* error `cause` and mirrored onto the error's `errorCode` / `errorBody` fields so
	* `projectProviderError` surfaces them on the terminal assistant message.
	*/
	const diagnostics = {
		code: MALFORMED_TOOL_CALL_TERMINAL_ERROR_CODE,
		argumentChars: text?.length ?? 0,
		argumentHash: text === void 0 ? "" : shortHash(text),
		repairAttempted: repairStringLiterals
	};
	const error = new Error(errorMessage, { cause: diagnostics });
	Object.assign(error, {
		errorCode: MALFORMED_TOOL_CALL_TERMINAL_ERROR_CODE,
		errorBody: JSON.stringify(diagnostics)
	});
	throw error;
}
/** Validate a complete sibling set before mutating any call into executable state. */
function finalizeTerminalToolCallArguments(calls, readArguments, errorMessage, options) {
	const validated = calls.map((call) => [call, parseTerminalToolCallArguments(readArguments(call), errorMessage, options)]);
	for (const [call, argumentsValue] of validated) call.arguments = argumentsValue;
}
function mergeTransportHeaders(...headerSources) {
	const merged = {};
	const namesByLowercase = /* @__PURE__ */ new Map();
	for (const headers of headerSources) for (const [name, value] of Object.entries(headers ?? {})) {
		const lowercaseName = name.toLowerCase();
		const previousName = namesByLowercase.get(lowercaseName);
		if (previousName && previousName !== name) delete merged[previousName];
		merged[name] = value;
		namesByLowercase.set(lowercaseName, name);
	}
	return Object.keys(merged).length > 0 ? merged : void 0;
}
function createEmptyTransportUsage() {
	return createZeroUsage();
}
function createWritableTransportEventStream() {
	const eventStream = createAssistantMessageEventStream();
	return {
		eventStream,
		stream: eventStream
	};
}
/**
* Abort error to surface for an aborted `signal`.
*
* Rethrows the caller's abort reason only when it carries a `code`, so that code
* survives into `errorCode` on the persisted assistant message and consumers can
* recognize an abort's origin without matching error text. A default
* `abort()` reason is an uncoded DOMException that carries nothing the synthetic
* error does not, so it keeps the "Request was aborted" text every transport
* already emits rather than churning it.
*/
function transportAbortError(signal) {
	const reason = signal?.reason;
	return reason instanceof Error && typeof reason.code === "string" ? reason : /* @__PURE__ */ new Error("Request was aborted");
}
const MODEL_STREAM_COOPERATIVE_YIELD_INTERVAL_MS = 6;
const MODEL_STREAM_COOPERATIVE_YIELD_BUDGET = 64;
const MODEL_STREAM_START_WORK = 8;
let streamWorkThisTurn = 0;
let streamTurnStartedAt = 0;
let nextStreamTurn;
function throwIfModelStreamAborted(signal) {
	if (signal?.aborted) throw transportAbortError(signal);
}
function waitForModelStreamTurn(signal, work = 1) {
	throwIfModelStreamAborted(signal);
	if (nextStreamTurn && (streamWorkThisTurn + work > MODEL_STREAM_COOPERATIVE_YIELD_BUDGET || Date.now() - streamTurnStartedAt >= MODEL_STREAM_COOPERATIVE_YIELD_INTERVAL_MS)) return nextStreamTurn;
	if (!nextStreamTurn) {
		streamTurnStartedAt = Date.now();
		nextStreamTurn = new Promise((resolve) => {
			setTimeout(() => {
				streamWorkThisTurn = 0;
				nextStreamTurn = void 0;
				resolve();
			}, 0);
		});
	}
	streamWorkThisTurn += work;
}
/** Keep ready provider events from monopolizing the main loop, including ignored events. */
async function* iterateModelStream(events, signal) {
	for await (const event of events) {
		for (let wait; wait = waitForModelStreamTurn(signal);) await wait;
		yield event;
		throwIfModelStreamAborted(signal);
	}
}
const providerAcceptanceObserver = Symbol("openclaw.providerAcceptanceObserver");
function readProviderAcceptanceObserver(options) {
	if (options === null || typeof options !== "object") return;
	const descriptor = Object.getOwnPropertyDescriptor(options, providerAcceptanceObserver);
	const value = descriptor && "value" in descriptor ? descriptor.value : void 0;
	return isProviderAcceptanceObserver(value) ? value : void 0;
}
function isProviderAcceptanceObserver(value) {
	return typeof value === "function";
}
function writeProviderAcceptanceObserver(options, observer) {
	Object.defineProperty(options, providerAcceptanceObserver, {
		configurable: true,
		enumerable: true,
		value: observer
	});
	return options;
}
/** Attach an OpenClaw-internal provider acceptance observer to one model call. */
function withProviderAcceptanceObserver(options, observer) {
	const existing = readProviderAcceptanceObserver(options);
	return writeProviderAcceptanceObserver(options, existing ? (acceptance) => {
		observer(acceptance);
		existing(acceptance);
	} : observer);
}
/** Preserve the private provider acceptance observer when a built-in wrapper rebuilds options. */
function copyProviderAcceptanceObserver(source, target) {
	const observer = readProviderAcceptanceObserver(source);
	return observer ? writeProviderAcceptanceObserver(target, observer) : target;
}
async function awaitProviderLifecycleCallback(callback, signal) {
	if (signal?.aborted) throw transportAbortError(signal);
	if (!callback) return;
	const callbackPromise = Promise.resolve().then(callback);
	getAiTransportHost().observePendingProviderWork?.(callbackPromise);
	const result = await racePromiseWithAbortSignal(callbackPromise, signal, transportAbortError);
	if (signal?.aborted) throw transportAbortError(signal);
	return result;
}
function startProviderStreamCancellation(cancelStream, error) {
	const reason = error instanceof Error ? error : new Error(String(error));
	try {
		const pending = Promise.resolve(cancelStream(reason));
		pending.catch(() => void 0);
		getAiTransportHost().observePendingProviderWork?.(pending);
	} catch {}
}
async function awaitProviderLifecycleWithCleanup(params) {
	try {
		await params.run();
	} catch (error) {
		startProviderStreamCancellation(params.cancelStream, error);
		throw error;
	}
}
/** Report observed HTTP metadata; rejected responses use only onResponse. */
async function notifyProviderHttpMetadata(params) {
	const observer = readProviderAcceptanceObserver(params.options);
	if (!observer && !params.options?.onResponse) return;
	const { status, headers } = params.response;
	const signal = params.signal ?? params.options?.signal;
	const accepted = status >= 200 && status < 300;
	await awaitProviderLifecycleWithCleanup({
		cancelStream: params.cancelStream,
		run: async () => {
			await awaitProviderLifecycleCallback(accepted && observer ? () => observer({
				kind: "http_response",
				status,
				headers
			}) : void 0, signal);
			await awaitProviderLifecycleCallback(params.options?.onResponse ? () => params.options?.onResponse?.({
				status,
				headers
			}, params.model) : void 0, signal);
		}
	});
}
/** Report a real HTTP response before body consumption. */
async function notifyProviderHttpResponse(params) {
	await notifyProviderHttpMetadata({
		options: params.options,
		response: {
			status: params.response.status,
			headers: headersToRecord(params.response.headers)
		},
		model: params.model,
		signal: params.signal,
		cancelStream: (reason) => {
			if (params.cancelStream) startProviderStreamCancellation(params.cancelStream, reason);
			return params.response.body?.cancel(reason);
		}
	});
}
/** Report an accepted SDK stream when the SDK does not expose HTTP metadata. */
async function notifyProviderStreamOpened(params) {
	const observer = readProviderAcceptanceObserver(params.options);
	if (!observer) return;
	await awaitProviderLifecycleWithCleanup({
		cancelStream: params.cancelStream,
		run: () => awaitProviderLifecycleCallback(() => observer({ kind: "provider_stream_opened" }), params.signal ?? params.options?.signal)
	});
}
/** Run a provider-response hook before start/body consumption inside the first-event deadline. */
function withProviderResponseHook(params) {
	return { async *[Symbol.asyncIterator]() {
		try {
			await awaitProviderLifecycleCallback(params.hook, params.signal);
			for (let wait; wait = waitForModelStreamTurn(params.signal, MODEL_STREAM_START_WORK);) await wait;
		} catch (error) {
			params.abort(error instanceof Error ? error : new Error(String(error)));
			throw error;
		}
		if (params.signal.aborted) throw transportAbortError(params.signal);
		params.onReady?.();
		if (params.stream) yield* params.stream;
	} };
}
function finalizeTransportStream(params) {
	const { stream, output, signal } = params;
	if (signal?.aborted) throw transportAbortError(signal);
	if (output.stopReason === "aborted" || output.stopReason === "error") throw new Error(output.errorMessage ?? "An unknown error occurred");
	output.usage.contextUsage ??= { state: "unavailable" };
	stream.push({
		type: "done",
		reason: output.stopReason,
		message: output
	});
	stream.end();
}
/** Assign terminal fields and record silent transport failures before partial-call cleanup. */
function assignTransportErrorDetails(output, error, signal, diagnostic) {
	try {
		const host = getAiTransportHost();
		if (!signal?.aborted && host.isLogEnabled?.("provider-error", "warn") !== false) {
			const record = asOptionalRecord(error);
			const response = asOptionalRecord(record?.response);
			const cause = asOptionalRecord(record?.cause);
			const detail = asOptionalRecord(record?.error) ?? asOptionalRecord(response?.error) ?? asOptionalRecord(asOptionalRecord(record?.payload)?.error);
			const metadata = {
				provider: output.provider,
				model: output.model,
				name: readTransportDiagnosticLabel(record?.name),
				...diagnostic,
				status: readTransportDiagnosticLabel(record?.status ?? record?.statusCode ?? response?.status),
				code: readTransportDiagnosticLabel(record?.errorCode ?? record?.code ?? detail?.code),
				type: readTransportDiagnosticLabel(record?.errorType ?? detail?.type ?? record?.type),
				causeName: readTransportDiagnosticLabel(cause?.name),
				causeCode: readTransportDiagnosticLabel(cause?.code),
				requestId: readTransportDiagnosticLabel(record?.request_id ?? record?.requestId),
				responseId: readTransportDiagnosticLabel(record?.responseId ?? response?.id ?? output.responseId)
			};
			for (const key in metadata) if (metadata[key] === void 0) delete metadata[key];
			host.logWarn("provider-error", "Model request failed", metadata);
		}
	} catch {}
	const projection = projectProviderError(error, signal);
	Object.assign(output, projection);
	if (output.usage.usageReport?.state !== "available") {
		output.usage.usageReport = { state: "unavailable" };
		output.usage.contextUsage = { state: "unavailable" };
	}
	if (projection.stopReason === "error" && output.content.length === 0 && isTransientNetworkError(projectDiagnosticValue(error)) && !output.diagnostics?.some((entry) => entry.type === "provider_transport_failure")) appendAssistantMessageDiagnostic(output, createAssistantMessageDiagnostic("provider_transport_failure", projection.errorMessage, {
		eventsEmitted: false,
		phase: "before_message_stream_start"
	}));
	return projection;
}
function failTransportStream(params) {
	const { stream, output, signal, error, cleanup } = params;
	const projection = assignTransportErrorDetails(output, error, signal, params.diagnostic);
	cleanup?.();
	stream.push({
		type: "error",
		reason: projection.stopReason,
		error: output
	});
	stream.end();
}
export { parseStreamingJson as A, withProviderAcceptanceObserver as C, quoteUnsafeIntegerLiterals as D, parseJsonPreservingUnsafeIntegers as E, createAbortError as M, racePromiseWithAbortSignal as N, createToolArgumentPreviewSchedule as O, raceWithTimeout as P, transportAbortError as S, parseJsonObjectPreservingUnsafeIntegers as T, notifyProviderStreamOpened as _, copyProviderAcceptanceObserver as a, sanitizeTransportPayloadText as b, decodeSseFrames as c, finalizeTransportStream as d, iterateModelStream as f, notifyProviderHttpResponse as g, notifyProviderHttpMetadata as h, coerceTransportToolCallArguments as i, repairJson as j, parseJsonWithRepair as k, failTransportStream as l, mergeTransportHeaders as m, assignTransportErrorDetails as n, createEmptyTransportUsage as o, iterateSseFrames as p, awaitProviderLifecycleCallback as r, createWritableTransportEventStream as s, IncompleteToolCallError as t, finalizeTerminalToolCallArguments as u, parseTerminalToolCallArguments as v, withProviderResponseHook as w, throwIfModelStreamAborted as x, sanitizeNonEmptyTransportPayloadText as y };
