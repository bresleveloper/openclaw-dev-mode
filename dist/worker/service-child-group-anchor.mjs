import { createRequire, flushCompileCache } from "node:module";
import { once } from "node:events";
import fs, { appendFileSync, closeSync, fstatSync, mkdirSync, openSync, readFileSync, readSync, readdirSync, readlinkSync } from "node:fs";
import { Socket } from "node:net";
import { spawn, spawnSync } from "node:child_process";
import { AsyncLocalStorage } from "node:async_hooks";
import path, { join } from "node:path";
import { createHash } from "node:crypto";
import { isatty } from "node:tty";
import { setTimeout as setTimeout$1 } from "node:timers/promises";
import { PassThrough, pipeline } from "node:stream";
import { finished } from "node:stream/promises";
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
// packages/normalization-core/src/record-coerce.ts
function isRecord(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}
// src/shared/deferred.ts
const promiseWithResolvers = Promise;
function createDeferredCore() {
	return promiseWithResolvers.withResolvers();
}
// src/shared/monotonic-time.ts
function monotonicNow() {
	return performance.now();
}
function remainingMonotonicMs(deadline) {
	return deadline - monotonicNow();
}
// node_modules/.pnpm/@openclaw+proc-safe@0.7.0/node_modules/@openclaw/proc-safe/dist/errors.js
var ProcSafeError = class extends Error {
	code;
	details;
	constructor(code, message, options = {}) {
		super(message, options);
		this.name = "ProcSafeError";
		this.code = code;
		this.details = options.details;
	}
};
// node_modules/.pnpm/@openclaw+proc-safe@0.7.0/node_modules/@openclaw/proc-safe/dist/native-error.js
const nativeCodes = /* @__PURE__ */ new Set([
	"unsupported-platform",
	"helper-unavailable",
	"access-denied",
	"layout-mismatch",
	"timeout",
	"incomplete",
	"invalid-argument",
	"operation-failed"
]);
/** Internal native errors carry a closed code before the first colon. */
function fromNativeError(error) {
	if (error instanceof ProcSafeError) return error;
	const message = error instanceof Error ? error.message : String(error);
	const code = message.slice(0, message.indexOf(":"));
	const dbusErrorName = /^[^:]+: dbus-error\[([A-Za-z0-9_.]+)\]$/.exec(message)?.[1];
	const peerUidMismatch = /^access-denied: peer-uid-mismatch\[(\d+),(\d+)\]$/.exec(message);
	const pinAccess = /^invalid-argument: insufficient-pin-access\[(lifetime-owner|job-member),(observe|lifetime-owner|job-member)\]$/.exec(message);
	return new ProcSafeError(nativeCodes.has(code) ? code : "operation-failed", message, {
		cause: error,
		...dbusErrorName ? { details: { dbusErrorName } } : {},
		...peerUidMismatch ? { details: {
			reason: "peer-uid-mismatch",
			expectedUid: Number(peerUidMismatch[1]),
			actualUid: Number(peerUidMismatch[2])
		} } : {},
		...pinAccess ? { details: {
			reason: "insufficient-pin-access",
			required: pinAccess[1],
			actual: pinAccess[2]
		} } : {},
		...code === "access-denied" && message === "access-denied: visibility-policy" ? { details: { reason: "visibility-policy" } } : {},
		...code === "operation-failed" && message === "operation-failed: not-a-child" ? { details: { reason: "not-a-child" } } : {}
	});
}
// node_modules/.pnpm/@openclaw+proc-safe@0.7.0/node_modules/@openclaw/proc-safe/dist/native-load-error.js
/** Recognize only a resolver error naming the selected package, not a missing child dependency. */
function isMissingNativePackage(error, packageName) {
	if (!(error instanceof Error) || !("code" in error) || error.code !== "MODULE_NOT_FOUND") return false;
	const firstLine = error.message.split("\n", 1)[0];
	const missing = `Cannot find module '${packageName}'`;
	return firstLine === missing || firstLine?.startsWith(`${missing} from '`) === true && firstLine.endsWith("'");
}
// node_modules/.pnpm/@openclaw+proc-safe@0.7.0/node_modules/@openclaw/proc-safe/dist/native.js
const require = createRequire(import.meta.url);
const initialize = AsyncLocalStorage.snapshot();
let binding;
let attempted = false;
let loadError;
let selectedTarget;
let targetDescription;
function getNativeModeSetting() {
	const mode = process.env.PROC_SAFE_NATIVE ?? "auto";
	if (mode !== "auto" && mode !== "off" && mode !== "require") throw new ProcSafeError("invalid-argument", "PROC_SAFE_NATIVE must be auto, off, or require");
	return {
		mode,
		source: process.env.PROC_SAFE_NATIVE === void 0 ? "default" : "PROC_SAFE_NATIVE"
	};
}
function classifyLoadFailure(error, packageName) {
	try {
		const code = typeof error === "object" && error !== null && "code" in error ? error.code : void 0;
		if (isMissingNativePackage(error, packageName)) try {
			require.resolve(packageName);
		} catch (resolutionError) {
			if (isMissingNativePackage(resolutionError, packageName)) return { reason: "package-missing" };
		}
		return {
			reason: "load-failed",
			code: typeof code === "string" && [
				"ERR_DLOPEN_FAILED",
				"MODULE_NOT_FOUND",
				"ERR_MODULE_NOT_FOUND",
				"ERR_PACKAGE_PATH_NOT_EXPORTED",
				"ERR_INVALID_PACKAGE_CONFIG",
				"EACCES",
				"EPERM",
				"ENOENT"
			].includes(code) ? code : "UNKNOWN"
		};
	} catch {
		return {
			reason: "load-failed",
			code: "UNKNOWN"
		};
	}
}
function isMuslFilename(file) {
	return file.includes("libc.musl-") || file.includes("ld-musl-");
}
function isMuslFromReport() {
	try {
		if (!process.report || typeof process.report.getReport !== "function") return void 0;
		const report = process.report.getReport();
		if (report.header?.glibcVersionRuntime) return false;
		if (report.sharedObjects?.some(isMuslFilename)) return true;
	} catch {}
}
function isMuslFromFilesystem() {
	for (const directory of ["/lib", "/usr/lib"]) try {
		if (readdirSync(directory).some(isMuslFilename)) return true;
	} catch {}
}
function readUInt(buffer, offset, bytes, littleEndian) {
	if (offset < 0 || offset + bytes > buffer.length) return void 0;
	if (bytes === 2) return littleEndian ? buffer.readUInt16LE(offset) : buffer.readUInt16BE(offset);
	if (bytes === 4) return littleEndian ? buffer.readUInt32LE(offset) : buffer.readUInt32BE(offset);
	const value = littleEndian ? buffer.readBigUInt64LE(offset) : buffer.readBigUInt64BE(offset);
	return value <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(value) : void 0;
}
function isMuslFromElfInterpreter() {
	let fd;
	try {
		fd = openSync(process.execPath, "r");
		const header = Buffer.alloc(64);
		if (readSync(fd, header, 0, header.length, 0) < 52) return void 0;
		if (!header.subarray(0, 4).equals(Buffer.from([
			127,
			69,
			76,
			70
		]))) return void 0;
		const elfClass = header[4];
		const dataEncoding = header[5];
		if (elfClass !== 1 && elfClass !== 2 || dataEncoding !== 1 && dataEncoding !== 2) return;
		const littleEndian = dataEncoding === 1;
		const is64Bit = elfClass === 2;
		const tableOffset = readUInt(header, is64Bit ? 32 : 28, is64Bit ? 8 : 4, littleEndian);
		const entrySize = readUInt(header, is64Bit ? 54 : 42, 2, littleEndian);
		const entryCount = readUInt(header, is64Bit ? 56 : 44, 2, littleEndian);
		if (tableOffset === void 0 || entrySize === void 0 || entryCount === void 0 || entrySize < (is64Bit ? 56 : 32) || entryCount > 1024) return;
		const programHeader = Buffer.alloc(entrySize);
		for (let index = 0; index < entryCount; index += 1) {
			const offset = tableOffset + index * entrySize;
			if (readSync(fd, programHeader, 0, entrySize, offset) !== entrySize) return void 0;
			if (readUInt(programHeader, 0, 4, littleEndian) !== 3) continue;
			const interpreterOffset = readUInt(programHeader, is64Bit ? 8 : 4, is64Bit ? 8 : 4, littleEndian);
			const interpreterSize = readUInt(programHeader, is64Bit ? 32 : 16, is64Bit ? 8 : 4, littleEndian);
			if (interpreterOffset === void 0 || interpreterSize === void 0 || interpreterSize < 1 || interpreterSize > 4096) return;
			const interpreter = Buffer.alloc(interpreterSize);
			if (readSync(fd, interpreter, 0, interpreterSize, interpreterOffset) !== interpreterSize) return;
			return isMuslFilename(interpreter.toString("utf8"));
		}
	} catch {
		return;
	} finally {
		if (fd !== void 0) try {
			closeSync(fd);
		} catch {}
	}
}
function isMusl() {
	if (process.platform !== "linux") return false;
	for (const detector of [
		isMuslFromReport,
		isMuslFromElfInterpreter,
		isMuslFromFilesystem
	]) {
		const result = detector();
		if (result !== void 0) return result;
	}
	return false;
}
function target() {
	if (targetDescription !== void 0) return selectedTarget;
	const { platform, arch } = process;
	targetDescription = `${platform}-${arch}${platform === "linux" ? `-${isMusl() ? "musl" : "gnu"}` : platform === "win32" ? "-msvc" : ""}`;
	if ((arch === "x64" || arch === "arm64") && [
		"darwin",
		"freebsd",
		"win32",
		"linux"
	].includes(platform)) selectedTarget = targetDescription;
	return selectedTarget;
}
function getNativeBinding() {
	const { mode } = getNativeModeSetting();
	if (mode === "off") return void 0;
	if (!attempted) {
		attempted = true;
		try {
			const selected = target();
			if (selected) {
				binding = initialize(() => require(`@openclaw/proc-safe-${selected}`));
				binding?.readProcessIdentity;
			}
		} catch (error) {
			loadError = error;
			classifyLoadFailure(error, `@openclaw/proc-safe-${selectedTarget}`);
		}
	}
	if (!binding && mode === "require") throw new ProcSafeError("helper-unavailable", "native proc-safe binding is unavailable", { cause: loadError });
	return binding;
}
function validatePid(pid) {
	const max = process.platform === "win32" ? 4294967295 : 2147483647;
	if (!Number.isInteger(pid) || pid <= 0 || pid > max) throw new ProcSafeError("invalid-argument", "pid must be a positive platform PID");
}
// node_modules/.pnpm/@openclaw+proc-safe@0.7.0/node_modules/@openclaw/proc-safe/dist/identity.js
function platformSupported$1() {
	return [
		"darwin",
		"linux",
		"win32",
		"freebsd"
	].includes(process.platform) && ["x64", "arm64"].includes(process.arch);
}
/** null means no kernel object exists; retained exited objects still have an identity. */
function readProcessIdentity(pid) {
	validatePid(pid);
	if (!platformSupported$1()) throw new ProcSafeError("unsupported-platform", "process identity is unsupported on this platform");
	const query = getNativeBinding()?.readProcessIdentity;
	if (!query) throw new ProcSafeError("helper-unavailable", "native process identity is unavailable");
	try {
		const result = query(pid);
		return result === null ? null : Object.freeze(result);
	} catch (error) {
		throw fromNativeError(error);
	}
}
// node_modules/.pnpm/@openclaw+proc-safe@0.7.0/node_modules/@openclaw/proc-safe/dist/inspect.js
function commandResult(result) {
	return Object.freeze({
		executable: result.executable,
		argv: Object.freeze(result.argv),
		...result.commandLine === void 0 ? {} : { commandLine: result.commandLine },
		...result.cwd === void 0 ? {} : { cwd: result.cwd },
		environment: Object.freeze(Object.fromEntries(result.environment.map((entry) => [entry.key, entry.value])))
	});
}
function platformSupported() {
	return ["darwin", "win32"].includes(process.platform) && ["x64", "arm64"].includes(process.arch);
}
/** Complete Darwin or Windows PID census; unreadable facts remain explicitly unknown. */
function listProcesses(options) {
	const start = performance.now();
	const timeoutMs = options?.timeoutMs;
	if (typeof timeoutMs !== "number" || !Number.isFinite(timeoutMs) || timeoutMs <= 0 || options.includeCommand !== void 0 && typeof options.includeCommand !== "boolean") throw new ProcSafeError("invalid-argument", "timeoutMs must be positive and finite; includeCommand must be boolean");
	if (options.pids !== void 0) {
		if (!Array.isArray(options.pids)) throw new ProcSafeError("invalid-argument", "pids must be an array of platform PIDs");
		for (const pid of options.pids) validatePid(pid);
	}
	if (!platformSupported()) throw new ProcSafeError("unsupported-platform", "process census requires Darwin or Windows");
	const query = getNativeBinding()?.listProcesses;
	if (!query) throw new ProcSafeError("helper-unavailable", "native process census is unavailable");
	try {
		const rows = query(timeoutMs, options.includeCommand ?? false, options.pids === void 0 ? void 0 : [...new Set(options.pids)]).map((row) => Object.freeze({
			pid: row.pid,
			owner: row.owner,
			...row.parentPid === void 0 ? {} : { parentPid: row.parentPid },
			...row.processGroupId === void 0 ? {} : { processGroupId: row.processGroupId },
			...row.state === void 0 ? {} : { state: row.state },
			...row.identity === void 0 ? {} : { identity: Object.freeze(row.identity) },
			...row.command === void 0 ? {} : { command: commandResult(row.command) }
		}));
		if (performance.now() - start >= timeoutMs) throw new ProcSafeError("timeout", "process census exceeded timeoutMs");
		return rows;
	} catch (error) {
		throw fromNativeError(error);
	}
}
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/path.js
function isNodeError(value) {
	return Boolean(value && typeof value === "object" && "code" in value);
}
function hasNodeErrorCode(value, code) {
	return isNodeError(value) && value.code === code;
}
// src/shared/pid-alive.ts
const PROCESS_START_TIMEOUT_MS = 1e3;
function readDarwinNativeIdentity(pid) {
	if (process.platform !== "darwin" || true) return;
	try {
		const identity = readProcessIdentity(pid);
		return identity && !identity.exited ? {
			startedAt: Math.floor(identity.startTimeMicros / 1e6),
			startTimeMicros: identity.startTimeMicros
		} : null;
	} catch {
		return;
	}
}
function probePid(pid) {
	try {
		process.kill(pid, 0);
		return "success";
	} catch (error) {
		const code = isNodeError(error) ? error.code : void 0;
		return code === "EPERM" || code === "ESRCH" ? code : "unknown";
	}
}
function readNativeLiveness(pid, probe) {
	if (![
		"darwin",
		"win32",
		"freebsd"
	].includes(process.platform) || true) return;
	try {
		const identity = readProcessIdentity(pid);
		return identity !== null && !identity.exited;
	} catch (error) {
		if (!(error instanceof ProcSafeError)) return true;
		if (error.code === "helper-unavailable" || error.code === "unsupported-platform") return;
		if (probe === "EPERM" && process.platform === "win32" && error.code === "access-denied") try {
			return listProcesses({
				pids: [pid],
				timeoutMs: PROCESS_START_TIMEOUT_MS
			}).length > 0;
		} catch {}
		return true;
	}
}
function isValidPid(pid) {
	return Number.isInteger(pid) && pid > 0;
}
function hasLinuxProcfs() {
	return process.platform === "linux" || process.platform === "android";
}
function exitedLinuxStatus(pid, status) {
	const state = status.match(/^State:\s+(\S)/m)?.[1];
	const threads = status.match(/^Threads:[ \t]+(\d+)[ \t]*$/m)?.[1];
	if (threads === "0") return;
	const tgid = status.match(/^Tgid:[ \t]+(\d+)[ \t]*$/m)?.[1];
	return tgid !== void 0 && Number(tgid) !== pid || (state === "Z" || state === "X") && threads === "1";
}
function isExitedLinuxProcess(pid) {
	if (!hasLinuxProcfs()) return false;
	try {
		const exited = exitedLinuxStatus(pid, fs.readFileSync(`/proc/${pid}/status`, "utf8"));
		if (exited !== void 0) return exited;
	} catch {}
	return probePid(pid) === "ESRCH";
}
function isPidDefinitelyDead(pid) {
	if (!isValidPid(pid)) return true;
	const probe = probePid(pid);
	if (probe === "unknown" || probe === "EPERM" && process.platform !== "win32") return false;
	const native = readNativeLiveness(pid, probe);
	return native === void 0 ? probe === "ESRCH" && process.platform !== "freebsd" || isExitedLinuxProcess(pid) : !native;
}
function parseLinuxProcessStat(pid, stat) {
	const commEndIndex = stat.lastIndexOf(")");
	if (commEndIndex < 0 || !stat.startsWith(`${pid} (`)) return null;
	const fields = stat.slice(commEndIndex + 1).trimStart().split(/\s+/);
	const starttime = Number(fields[19]);
	const parentPid = Number(fields[1]);
	return Number.isSafeInteger(starttime) && starttime >= 0 && Number.isSafeInteger(parentPid) && parentPid >= 0 ? {
		parentPid,
		startedAt: starttime
	} : null;
}
function readLinuxProcessStat(pid) {
	if (!isValidPid(pid) || !hasLinuxProcfs()) return null;
	try {
		return parseLinuxProcessStat(pid, fs.readFileSync(`/proc/${pid}/stat`, "utf8"));
	} catch {
		return null;
	}
}
function getProcessStartTime(pid) {
	return readLinuxProcessStat(pid)?.startedAt ?? null;
}
function getProcessInstanceStartTime(pid) {
	if (!isValidPid(pid)) return null;
	if (hasLinuxProcfs()) {
		const startedAt = getProcessStartTime(pid);
		return Number.isSafeInteger(startedAt) ? startedAt : null;
	}
	const native = readDarwinNativeIdentity(pid);
	if (!native) return null;
	const startedAt = native.startTimeMicros;
	return Number.isSafeInteger(startedAt) ? startedAt : null;
}
// packages/normalization-core/src/string-coerce.ts
function normalizeNullableString(value) {
	if (typeof value !== "string") return null;
	const trimmed = value.trim();
	return trimmed ? trimmed : null;
}
function normalizeOptionalString(value) {
	return normalizeNullableString(value) ?? void 0;
}
function normalizeOptionalLowercaseString(value) {
	return normalizeOptionalString(value)?.toLowerCase();
}
// packages/retry/src/index.ts
const MAX_TIMER_TIMEOUT_MS = 2147e6;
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
			if (hasRetryAfter && retryAfterMs > retryAfterMaxDelayMs) break;
			const configuredDelay = typeof options.delayMs === "function" ? options.delayMs(context) : options.delayMs;
			const resolvedConfiguredDelay = configuredDelay === void 0 ? void 0 : resolveRetryDelayMs(configuredDelay);
			const baseDelay = hasRetryAfter ? Math.max(retryAfterMs, minDelayMs) : resolvedConfiguredDelay === void 0 ? minDelayMs * 2 ** (attempt - 1) : Math.max(resolvedConfiguredDelay, minDelayMs);
			const delayCap = hasRetryAfter ? retryAfterMaxDelayMs : maxDelayMs;
			const cappedBase = Math.min(baseDelay, delayCap);
			let delay;
			if (resolved.jitter === "full") {
				const fraction = clampNumber(random(), 0, 0, 1);
				if (hasRetryAfter || resolvedConfiguredDelay !== void 0) {
					const upper = Math.min(2 * cappedBase, delayCap, Number.MAX_VALUE);
					delay = Math.ceil(cappedBase + (upper - cappedBase) * fraction);
				} else delay = minDelayMs === 0 ? 0 : Math.round(minDelayMs + (cappedBase - minDelayMs) * fraction);
			} else if (resolved.jitter === 0) delay = Math.ceil(cappedBase);
			else {
				const spread = cappedBase * resolved.jitter;
				const lower = hasRetryAfter ? cappedBase : Math.max(minDelayMs, cappedBase - spread);
				const sampled = lower + (Math.min(delayCap, cappedBase + spread, Number.MAX_VALUE) - lower) * clampNumber(random(), 0, 0, 1);
				delay = hasRetryAfter ? Math.ceil(sampled) : Math.round(sampled);
			}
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
// src/shared/global-singleton.ts
const GLOBAL_SINGLETON_RESETS_KEY = Symbol.for("openclaw.globalSingletonLifecycleResets");
function resolveGlobalSingletonResetRegistry() {
	const globalStore = globalThis;
	const existing = globalStore[GLOBAL_SINGLETON_RESETS_KEY];
	if (existing instanceof Map) return existing;
	const created = /* @__PURE__ */ new Map();
	globalStore[GLOBAL_SINGLETON_RESETS_KEY] = created;
	return created;
}
function resolveGlobalSingleton(key, create, reset, lifecycle = "close-and-restart") {
	const globalStore = globalThis;
	let value;
	if (Object.hasOwn(globalStore, key)) value = globalStore[key];
	else {
		value = create();
		globalStore[key] = value;
	}
	if (reset) resolveGlobalSingletonResetRegistry().set(key, {
		lifecycle,
		reset: () => reset(value)
	});
	return value;
}
// src/shared/detached-async-context.ts
const asyncHooks = typeof process === "undefined" ? void 0 : process.getBuiltinModule?.("node:async_hooks");
asyncHooks && resolveGlobalSingleton(Symbol.for("openclaw.detachedAsyncContext"), () => new asyncHooks.AsyncResource("openclaw.detached-async-context"));
// node-version.mjs
const NODE_RELEASE_VERSION_RE = /^v?((?:0|[1-9]\d*))\.((?:0|[1-9]\d*))\.((?:0|[1-9]\d*))(?:-((?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*)(?:\.(?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*))*))?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/u;
const NODE_RELEASE_FLOORS = [{
	major: 24,
	minor: 16,
	patch: 0
}, {
	major: 26,
	minor: 1,
	patch: 0
}];
const HIGHEST_RELEASE_FLOOR = NODE_RELEASE_FLOORS[NODE_RELEASE_FLOORS.length - 1];
`${NODE_RELEASE_FLOORS.map(({ major, minor, patch }, index) => `>=${major}.${minor}.${patch}${index < NODE_RELEASE_FLOORS.length - 1 ? ` <${major + 1}` : ""}`).join(" || ").replaceAll(" || ", ", ").replace(/, ([^,]+)$/, ", or $1")}`;
/** Parses release SemVer; future-major prereleases use their numeric core for admission. */
function parseNodeReleaseVersion(value) {
	if (typeof value !== "string") return null;
	const match = NODE_RELEASE_VERSION_RE.exec(value.trim());
	if (!match) return null;
	const version = {
		major: Number(match[1]),
		minor: Number(match[2]),
		patch: Number(match[3])
	};
	return Object.values(version).every(Number.isSafeInteger) && (!match[4] || version.major > HIGHEST_RELEASE_FLOOR.major) ? version : null;
}
function renderProcessNodeVersionCheck() {
	return `((value) => {
  if (typeof value !== "string") return false;
  const match = new RegExp(${JSON.stringify(NODE_RELEASE_VERSION_RE.source)}, "u").exec(value.trim());
  if (!match) return false;
  const version = { major: Number(match[1]), minor: Number(match[2]), patch: Number(match[3]) };
  if (!Object.values(version).every(Number.isSafeInteger)) return false;
  const floors = ${JSON.stringify(NODE_RELEASE_FLOORS)};
  if (match[4] && version.major <= floors[floors.length - 1].major) return false;
  const minimum = floors.find((floor) => floor.major === version.major);
  const atLeast = (floor) =>
    version.major > floor.major ||
    (version.major === floor.major &&
      (version.minor > floor.minor ||
        (version.minor === floor.minor && version.patch >= floor.patch)));
  return minimum ? atLeast(minimum) : version.major > floors[floors.length - 1].major;
})(process.versions.node)`;
}
renderProcessNodeVersionCheck();
// src/process/small-kernel-file.ts
const nodeVersion = parseNodeReleaseVersion(process.versions.node);
!process.versions.bun && nodeVersion && (nodeVersion.major === 24 && nodeVersion.minor >= 19 || nodeVersion.major === 26 && nodeVersion.minor >= 4 && nodeVersion.minor);
Buffer.from("\nVmRSS:");
Buffer.from("\nVmSwap:");
Buffer.from("\nPss:");
Buffer.from("\nSwapPss:");
resolveGlobalSingleton(Symbol.for("openclaw.hostExecMemory"), () => ({
	watches: /* @__PURE__ */ new Set(),
	pidWatches: /* @__PURE__ */ new Map(),
	total: {
		memoryBytes: 0,
		swapBytes: 0
	},
	sampling: false,
	assessmentPending: false
}));
// src/process/linux-exec-cgroup-controllers.ts
const EXEC_CGROUP_CONTROLLERS = [
	"cpu",
	"io",
	"memory"
];
// src/process/linux-exec-cgroup.ts
const cgroupMount = "/sys/fs/cgroup";
let service = {};
function sessionExecCgroup(directory, scopeKey) {
	return path.join(directory, `session-${createHash("sha256").update(scopeKey).digest("hex").slice(0, 32)}`);
}
function prepareAgentExecCgroupScope(directory, scopeKey) {
	const scope = scopeKey?.trim();
	return prepareAgentExecCgroupDirectory(scope ? sessionExecCgroup(directory, scope) : path.join(directory, "unscoped"));
}
function prepareAgentExecCgroupDirectory(leaf) {
	fs.mkdirSync(leaf, { recursive: true });
	const aggregateLimits = fs.readFileSync(path.join(path.dirname(leaf), "io.max"), "utf8").trim();
	for (const line of aggregateLimits.split("\n")) {
		const [device, ...fields] = line.split(/\s+/u);
		if (!device) continue;
		const limits = fields.map((field) => {
			const [key, value] = field.split("=");
			const limit = Number(value);
			return `${key}=${limit > 0 && Number.isFinite(limit) ? Math.max(1, Math.floor(limit / 2)) : value}`;
		});
		fs.writeFileSync(path.join(leaf, "io.max"), [device, ...limits].join(" "));
	}
	return leaf;
}
function joinAgentExecCgroup(directory) {
	try {
		fs.writeFileSync(path.join(directory, "cgroup.procs"), "0");
	} catch (error) {
		if (!hasNodeErrorCode(error, "ENOENT") || !path.basename(directory).startsWith("session-")) throw error;
		prepareAgentExecCgroupDirectory(directory);
		fs.writeFileSync(path.join(directory, "cgroup.procs"), "0");
	}
}
Promise.resolve();
function resolveGatewayServiceCgroupDirectory() {
	if (service.resolved) return service.root;
	service.resolved = true;
	const relative = service.relative = /^0::(.+)$/mu.exec(fs.readFileSync("/proc/self/cgroup", "utf8"))?.[1];
	const match = relative && /^(\/(?:[^/]+\/)*[^/]+\.service)\/(?:gateway|agent-exec(?:\/(?:session-[a-f0-9]{32}|unscoped))?)$/u.exec(relative);
	if (!match) return;
	const root = path.join(cgroupMount, match[1]);
	fs.accessSync(root, fs.constants.W_OK | fs.constants.X_OK);
	fs.accessSync(path.join(root, "cgroup.subtree_control"), fs.constants.W_OK);
	fs.accessSync(path.join(root, "gateway", "cgroup.procs"), fs.constants.W_OK);
	const available = new Set(fs.readFileSync(path.join(root, "cgroup.controllers"), "utf8").trim().split(/\s+/u));
	if (!EXEC_CGROUP_CONTROLLERS.every((controller) => available.has(controller))) throw new Error("the service has not delegated cpu, io, and memory controllers");
	if (fs.readFileSync(path.join(root, "cgroup.procs"), "utf8").trim()) throw new Error("the service root still contains processes; move its launcher into the gateway leaf");
	return service.root = root;
}
function resolveAgentExecCgroupPolicy() {
	if (service.policy !== void 0) return service.policy;
	service.policy = null;
	try {
		const root = resolveGatewayServiceCgroupDirectory();
		if (!root) return null;
		const enabled = new Set(fs.readFileSync(path.join(root, "cgroup.subtree_control"), "utf8").trim().split(/\s+/u));
		const directory = path.join(root, "agent-exec");
		fs.accessSync(directory, fs.constants.W_OK | fs.constants.X_OK);
		fs.accessSync(path.join(directory, "cgroup.procs"), fs.constants.W_OK);
		const cpuWeight = fs.readFileSync(path.join(directory, "cpu.weight"), "utf8").trim();
		if (EXEC_CGROUP_CONTROLLERS.every((controller) => enabled.has(controller)) && cpuWeight === "10") {
			const delegated = new Set(fs.readFileSync(path.join(directory, "cgroup.subtree_control"), "utf8").trim().split(/\s+/u));
			service.policy = {
				directory,
				sessions: EXEC_CGROUP_CONTROLLERS.every((controller) => delegated.has(controller))
			};
		}
	} catch {}
	return service.policy;
}
function getAgentExecCgroup(scopeKey) {
	if (process.platform !== "linux") return;
	const policy = resolveAgentExecCgroupPolicy();
	if (!policy) return;
	const { directory, sessions } = policy;
	if (!sessions) return directory;
	try {
		return prepareAgentExecCgroupScope(directory, scopeKey);
	} catch (error) {
		process.emitWarning(`Session exec IO policy unavailable; using the shared exec budget: ${String(error)}`);
		return path.join(directory, "unscoped");
	}
}
function enterAgentExecCgroup(scopeKey) {
	const directory = getAgentExecCgroup(scopeKey);
	if (directory) try {
		joinAgentExecCgroup(directory);
	} catch (error) {
		process.emitWarning(`Agent exec cgroup placement failed: ${String(error)}`);
	}
}
// src/utils/boolean.ts
const DEFAULT_TRUTHY = [
	"true",
	"1",
	"yes",
	"on"
];
const DEFAULT_FALSY = [
	"false",
	"0",
	"no",
	"off"
];
function asBoolean(value) {
	return typeof value === "boolean" ? value : void 0;
}
function parseBooleanValue(value, options = {}) {
	const booleanValue = asBoolean(value);
	if (booleanValue !== void 0) return booleanValue;
	const normalized = normalizeOptionalLowercaseString(value);
	if (!normalized) return;
	if ((options.truthy ?? DEFAULT_TRUTHY).includes(normalized)) return true;
	if ((options.falsy ?? DEFAULT_FALSY).includes(normalized)) return false;
}
// src/process/linux-oom-score-spawn.ts
const CHILD_OOM_SCORE_ADJ_ENV_KEY = "OPENCLAW_CHILD_OOM_SCORE_ADJ";
[
	"{ echo 1000 > /proc/self/oom_score_adj; } 2>/dev/null; if [ \"${OC_INTERNAL_OOM_EXEC_BASH_ENV+x}\" = x ]; then BASH_ENV=\"$OC_INTERNAL_OOM_EXEC_BASH_ENV\"; export BASH_ENV; fi; unset OC_INTERNAL_OOM_EXEC_BASH_ENV",
	"if [ \"${OC_INTERNAL_OOM_EXEC_ENV+x}\" = x ]; then ENV=\"$OC_INTERNAL_OOM_EXEC_ENV\"; export ENV; fi; unset OC_INTERNAL_OOM_EXEC_ENV",
	"if [ \"${OC_INTERNAL_OOM_EXEC_CDPATH+x}\" = x ]; then CDPATH=\"$OC_INTERNAL_OOM_EXEC_CDPATH\"; export CDPATH; fi; unset OC_INTERNAL_OOM_EXEC_CDPATH",
	"if [ \"${OC_INTERNAL_OOM_EXEC_PS4+x}\" = x ]; then PS4=\"$OC_INTERNAL_OOM_EXEC_PS4\"; export PS4; fi; unset OC_INTERNAL_OOM_EXEC_PS4; exec \"$0\" \"$@\""
].join("; ");
function raiseChildOomScore(pid) {
	if (pid === void 0) return;
	try {
		fs.writeFileSync(`/proc/${pid}/oom_score_adj`, "1000");
	} catch {}
}
function spawnOomScoreAdjusted(command, args, options) {
	const child = spawn(command, args, options);
	if (!options.shell && shouldAdjustChildOomScore(options)) raiseChildOomScore(child.pid);
	return child;
}
function shouldAdjustChildOomScore(options) {
	if ((options?.platform ?? process.platform) !== "linux") return false;
	return parseBooleanValue(options?.env?.[CHILD_OOM_SCORE_ADJ_ENV_KEY] ?? process.env[CHILD_OOM_SCORE_ADJ_ENV_KEY]) !== false;
}
function isWrapped(command, args) {
	return command === "/bin/sh" && args[0] === "-c" && args[1] === "{ echo 1000 > /proc/self/oom_score_adj; } 2>/dev/null; exec \"$0\" \"$@\"";
}
function spawnWithInheritedOomScore(command, args, options) {
	if (options.sandboxTransport) return spawn(command, args, options);
	const wrappedTarget = isWrapped(command, args) && args[2];
	if (process.platform !== "linux" || options.shell || options.argv0 !== void 0 || !wrappedTarget && !shouldAdjustChildOomScore(options)) return spawnOomScoreAdjusted(command, args, options);
	let scoreFd;
	let original;
	try {
		scoreFd = fs.openSync("/proc/self/oom_score_adj", "r+");
		original = fs.readFileSync(scoreFd, "utf8").trim();
		fs.writeSync(scoreFd, "1000", 0, "utf8");
	} catch {
		if (scoreFd !== void 0) fs.closeSync(scoreFd);
		return wrappedTarget ? spawn(command, args, options) : spawnOomScoreAdjusted(command, args, options);
	}
	try {
		return wrappedTarget ? spawn(wrappedTarget, args.slice(3), options) : spawn(command, args, options);
	} finally {
		try {
			fs.writeSync(scoreFd, original, 0, "utf8");
		} catch {
			process.emitWarning("Could not restore spawn owner's Linux OOM score");
		} finally {
			fs.closeSync(scoreFd);
		}
	}
}
// src/process/release-stdin.ts
function releaseProcessStdin() {
	let fileBacked = false;
	try {
		const stat = fstatSync(0);
		fileBacked = stat.isFile() || stat.isCharacterDevice() && !isatty(0);
	} catch {}
	if (!fileBacked) process.stdin.destroy();
}
// src/process/darwin-process-inspection.ts
var DarwinProcessInspectionError = class extends Error {
	constructor(reason, options) {
		super(`Darwin process inspection ${reason}`, options);
		this.reason = reason;
		this.name = "DarwinProcessInspectionError";
		this.code = reason === "deadline" ? "ETIMEDOUT" : reason === "permission" ? "EPERM" : "EIO";
	}
};
function failure(cause) {
	if (cause instanceof DarwinProcessInspectionError) return cause;
	const code = cause && typeof cause === "object" && "code" in cause ? cause.code : void 0;
	return new DarwinProcessInspectionError(code === "ETIMEDOUT" || code === "ABORT_ERR" || code === "timeout" ? "deadline" : [
		"EACCES",
		"EPERM",
		"ERR_ACCESS_DENIED",
		"access-denied"
	].includes(String(code)) ? "permission" : "unavailable", { cause });
}
function remaining(deadline) {
	const ms = Math.floor(deadline - performance.now());
	if (ms <= 0) throw new DarwinProcessInspectionError("deadline");
	return ms;
}
const states = {
	running: "R",
	sleeping: "S",
	stopped: "T",
	zombie: "Z",
	idle: "I",
	unknown: "?"
};
function hasReadableTopology(row) {
	if (row.parentPid === void 0 || row.processGroupId === void 0 || row.state === void 0) {
		if (readProcessIdentity(row.pid) === null) return false;
		throw new DarwinProcessInspectionError("unavailable");
	}
	return true;
}
function topology(row) {
	return {
		pid: row.pid,
		ppid: row.parentPid,
		pgid: row.processGroupId,
		state: states[row.state],
		owner: row.owner
	};
}
function census(deadline, pids) {
	try {
		const rows = listProcesses({
			timeoutMs: remaining(deadline),
			...pids ? { pids } : {}
		}).filter(hasReadableTopology);
		remaining(deadline);
		return rows;
	} catch (cause) {
		remaining(deadline);
		throw failure(cause);
	}
}
function* readDarwinProcessCensus(timeoutMs, pids) {
	const deadline = performance.now() + timeoutMs;
	const rows = census(deadline, pids).map(topology);
	for (const row of rows) {
		remaining(deadline);
		yield row;
	}
	remaining(deadline);
}
// src/process/supervisor/service-child-group-ownership.ts
function readLinuxProcessUid(pid) {
	try {
		const lines = readFileSync(`/proc/${pid}/status`, "utf8").split("\n").filter((line) => line.startsWith("Uid:"));
		const ids = (lines.length === 1 ? /^Uid:[ \t]+(\d+)[ \t]+(\d+)[ \t]+(\d+)[ \t]+(\d+)[ \t]*$/.exec(lines[0]) : null)?.slice(1).map(Number);
		const inspectorUid = process.getuid?.();
		return ids?.every((uid) => Number.isSafeInteger(uid) && uid <= 4294967295) ? ids.find((uid) => uid === inspectorUid) ?? ids[0] : void 0;
	} catch {
		return;
	}
}
function killOwnedProcessGroupMembers() {
	for (const { pid, pgid } of readProcessGroupMembers(1e3)) {
		if (pid === process.pid || pgid !== process.pid) continue;
		try {
			process.kill(pid, "SIGKILL");
		} catch (error) {
			if (extractErrorCode(error) !== "ESRCH") throw error;
		}
	}
}
function parseLinuxProcessGroupMember(pid, stat) {
	const match = /^(\d+) \([\s\S]*\) (\S) (\d+) (-1|\d+)(?:\s|$)/.exec(stat);
	if (!match || Number(match[1]) !== pid) throw new Error("Process group census is unavailable");
	return {
		pid,
		ppid: Number(match[3]),
		pgid: Number(match[4]),
		state: match[2]
	};
}
function* readProcessGroupMembers(timeoutMs, commandInspection) {
	const includeCommand = commandInspection !== void 0;
	if (process.platform === "linux") {
		const deadline = Date.now() + timeoutMs;
		for (const name of readdirSync("/proc")) {
			if (Date.now() >= deadline) throw new Error("Process group census exceeded its deadline");
			if (!/^\d+$/.test(name)) continue;
			const pid = Number(name);
			let stat;
			let argv;
			let uid;
			let opaqueForeignOwner = false;
			try {
				stat = readFileSync(`/proc/${name}/stat`, "utf8");
				if (includeCommand) {
					uid = readLinuxProcessUid(pid);
					try {
						argv = readFileSync(`/proc/${name}/cmdline`, "utf8").split("\0").filter(Boolean);
					} catch (error) {
						const inspectorUid = process.getuid?.();
						opaqueForeignOwner = uid !== void 0 && inspectorUid !== void 0 && uid !== inspectorUid && ["EACCES", "EPERM"].includes(extractErrorCode(error) ?? "");
						if (!opaqueForeignOwner) throw error;
					}
				}
			} catch (error) {
				if (pid !== process.pid && ["ENOENT", "ESRCH"].includes(extractErrorCode(error) ?? "")) continue;
				throw new Error(`Could not classify PID ${pid}: process command inspection failed (${extractErrorCode(error) ?? "unavailable"}).`, { cause: error });
			}
			const member = parseLinuxProcessGroupMember(pid, stat);
			if (Date.now() >= deadline) throw new Error("Process group census is unavailable");
			if (argv?.length === 0) {
				const flags = Number(stat.slice(stat.lastIndexOf(")") + 2).split(/\s+/)[6]);
				if (!(Number.isInteger(flags) && (flags & 2097152) !== 0) && !isPidDefinitelyDead(pid)) {
					const inspectorUid = process.getuid?.();
					if (uid !== void 0 && inspectorUid !== void 0 && uid !== inspectorUid) {
						opaqueForeignOwner = true;
						argv = void 0;
					} else throw new Error(`Could not classify PID ${pid}: live userspace process has no readable arguments.`);
				}
			}
			yield {
				pid,
				pgid: member.pgid,
				state: member.state,
				...argv ? { command: {
					ppid: member.ppid,
					argv,
					...uid === void 0 ? {} : { uid }
				} } : opaqueForeignOwner && uid !== void 0 ? { command: {
					ppid: member.ppid,
					argvUnavailable: true,
					uid
				} } : {}
			};
		}
		if (Date.now() >= deadline) throw new Error("Process group census exceeded its deadline");
		return;
	}
	if (process.platform === "darwin") {
		for (const member of readDarwinProcessCensus(timeoutMs)) {
			const row = {
				pid: member.pid,
				pgid: member.pgid,
				state: member.state
			};
			let command;
			try {
				command = includeCommand ? member.state.startsWith("Z") || member.pid === 0 ? { argv: [] } : commandInspection?.readDarwinCommand(member.pid, member.owner) : void 0;
			} catch (error) {
				if (!(error instanceof ProcSafeError) || error.code !== "incomplete" && error.code !== "layout-mismatch") throw error;
				yield {
					...row,
					ppid: member.ppid
				};
				continue;
			}
			if (includeCommand && !command) continue;
			yield {
				...row,
				...command ? { command: {
					ppid: member.ppid,
					owner: member.owner,
					...command
				} } : {}
			};
		}
		return;
	}
	if (includeCommand) throw new Error(`Exact process command census is unavailable on ${process.platform}.`);
	const deadline = Date.now() + timeoutMs;
	const census = spawnSync("/bin/ps", [
		"-A",
		"-o",
		"pid=,pgid=,stat="
	], {
		encoding: "utf8",
		timeout: timeoutMs,
		maxBuffer: 4194304
	});
	if (census.error || census.status !== 0) throw new Error("Process group census is unavailable");
	for (const line of census.stdout.split("\n")) {
		if (!line.trim()) continue;
		const match = /^\s*(\d+)\s+(\d+)\s+(\S+)\s*$/.exec(line);
		if (!match) throw new Error("Process group census is unavailable");
		const pid = Number(match[1]);
		if (pid !== census.pid) yield {
			pid,
			pgid: Number(match[2]),
			state: match[3]
		};
	}
	if (includeCommand && Date.now() >= deadline) throw new Error("Process group census exceeded its deadline");
}
function isLiveCensusMember({ pid, state }) {
	return !state.startsWith("Z") || process.platform === "linux" && !isPidDefinitelyDead(pid);
}
function isOwnProcfs() {
	if (process.platform !== "linux") return true;
	try {
		return readlinkSync("/proc/self") === String(process.pid);
	} catch {
		return false;
	}
}
function isProcessGroupGoneByCensus(pgid) {
	if (!isOwnProcfs()) return false;
	try {
		for (const member of readProcessGroupMembers(1e3)) if (member.pgid === pgid && isLiveCensusMember(member)) return false;
		return true;
	} catch {
		return false;
	}
}
function readLiveProcessGroups() {
	if (!isOwnProcfs()) return;
	try {
		const live = /* @__PURE__ */ new Set();
		for (const member of readProcessGroupMembers(1e3)) if (!live.has(member.pgid) && isLiveCensusMember(member)) live.add(member.pgid);
		return live;
	} catch {
		return;
	}
}
function darwinPids(filter, ids, timeout) {
	if (timeout < 1) return;
	const result = spawnSync("/usr/bin/pgrep", [
		"-a",
		filter,
		ids.join(",")
	], {
		encoding: "utf8",
		timeout: Math.min(1e3, Math.floor(timeout))
	});
	if (result.error || result.stderr?.trim()) return;
	if (result.status === 1 && !result.stdout) return [];
	if (result.status !== 0 || !/^\d+(?:\n\d+)*$/.test(result.stdout.trim())) return;
	const pids = result.stdout.trim().split("\n").map(Number);
	return pids.every((pid) => Number.isSafeInteger(pid) && pid > 0) ? pids : void 0;
}
function hasLiveOwnedProcessGroupMembers(timeoutMs = 1e3) {
	let budget = Math.max(1, Math.min(1e3, timeoutMs));
	let observedOwner = false;
	try {
		if (process.platform === "darwin" && !process.versions.bun) {
			const started = performance.now();
			const group = darwinPids("-g", [process.pid], budget);
			if (group?.length === 1 && group[0] === process.pid) return false;
			budget -= Math.ceil(performance.now() - started);
			if (budget <= 0) return;
		}
		for (const { pid, pgid, state } of readProcessGroupMembers(budget)) if (pid === process.pid) {
			if (pgid !== process.pid) return;
			observedOwner = true;
		} else if (pgid === process.pid && isLiveCensusMember({
			pid,
			state
		})) return true;
	} catch {
		return;
	}
	return observedOwner ? false : void 0;
}
const MAX_RELEASED_COMMAND_CHARS = 200;
function readLinuxProcessRow(pid) {
	try {
		const stat = readFileSync(`/proc/${pid}/stat`, "utf8");
		const fields = stat.slice(stat.lastIndexOf(")") + 2).split(" ");
		const command = readFileSync(`/proc/${pid}/cmdline`, "utf8").split("\0").filter(Boolean).join(" ");
		return {
			pid,
			ppid: Number(fields[1]),
			pgid: Number(fields[2]),
			live: fields[0] !== "Z" && fields[0] !== "X",
			command: command || void 0
		};
	} catch {
		return;
	}
}
function readProcessRows(timeoutMs = 1e3) {
	if (process.platform === "linux") return readdirSync("/proc").filter((name) => /^\d+$/.test(name)).flatMap((name) => readLinuxProcessRow(Number(name)) ?? []);
	const listing = spawnSync("/bin/ps", [
		"-A",
		"-o",
		"pid=,ppid=,pgid=,stat=,command="
	], {
		encoding: "utf8",
		timeout: timeoutMs,
		maxBuffer: 8388608
	});
	if (listing.status !== 0 || listing.error) throw listing.error ?? /* @__PURE__ */ new Error(`ps exited with status ${String(listing.status)}`);
	return listing.stdout.split("\n").flatMap((line) => {
		const match = /^\s*(\d+)\s+(\d+)\s+(\d+)\s+(\S+)\s+(.*)$/.exec(line);
		return match ? [{
			pid: Number(match[1]),
			ppid: Number(match[2]),
			pgid: Number(match[3]),
			live: !match[4].startsWith("Z"),
			command: match[5].trim() || void 0
		}] : [];
	});
}
function selectReleasedProcesses(rows, rootPid, adoptedPids) {
	const children = /* @__PURE__ */ new Map();
	for (const row of rows) {
		const siblings = children.get(row.ppid);
		if (siblings) siblings.push(row);
		else children.set(row.ppid, [row]);
	}
	const closure = (seeds) => {
		const found = /* @__PURE__ */ new Set();
		const queue = [...seeds];
		for (let pid = queue.pop(); pid !== void 0; pid = queue.pop()) {
			if (found.has(pid)) continue;
			found.add(pid);
			queue.push(...(children.get(pid) ?? []).map((child) => child.pid));
		}
		return found;
	};
	const helpers = closure((children.get(process.pid) ?? []).filter((row) => row.pid !== rootPid && !adoptedPids.includes(row.pid)).map((row) => row.pid));
	const released = closure(rows.filter((row) => adoptedPids.includes(row.pid) || row.pgid === process.pid).map((row) => row.pid).filter((pid) => pid !== process.pid && !helpers.has(pid)));
	return rows.filter((row) => row.live && released.has(row.pid) && !helpers.has(row.pid)).toSorted((left, right) => left.pid - right.pid);
}
function describeReleasedProcesses(rootPid, adoptedPids = []) {
	let rows;
	try {
		rows = readProcessRows();
	} catch {
		return;
	}
	return rows.length ? selectReleasedProcesses(rows, rootPid, adoptedPids).map(describeRow) : void 0;
}
function darwinDescendantRows(deadline) {
	const group = darwinPids("-g", [process.pid], deadline - performance.now());
	if (!group?.includes(process.pid)) return;
	const seen = new Set(group);
	let parents = group.filter((pid) => pid !== process.pid);
	while (parents.length) {
		const children = darwinPids("-P", parents, deadline - performance.now());
		if (!children) return;
		parents = children.filter((pid) => !seen.has(pid));
		for (const pid of parents) seen.add(pid);
	}
	if (seen.size === group.length) return [];
	const remaining = Math.floor(deadline - performance.now());
	if (remaining < 1) return;
	return Array.from(readDarwinProcessCensus(remaining, [...seen]), ({ pid, ppid, pgid, state }) => ({
		pid,
		ppid,
		pgid,
		live: !state.startsWith("Z")
	}));
}
function findEscapedDescendants(rootPid) {
	if (process.platform === "darwin") {
		const deadline = performance.now() + 2e3;
		let rows;
		try {
			rows = darwinDescendantRows(deadline);
		} catch {}
		const remaining = Math.floor(deadline - performance.now());
		if (remaining < 1) return;
		if (rows === void 0) {
			try {
				rows = readProcessRows(Math.min(1e3, remaining));
			} catch {
				return;
			}
			if (rows.length === 0) return;
		}
		if (performance.now() >= deadline) return;
		const escaped = selectReleasedProcesses(rows, rootPid, []).filter((row) => row.pgid !== process.pid).map(describeRow);
		return performance.now() < deadline ? escaped : void 0;
	}
	const descendants = new Set(describeReleasedProcesses(rootPid)?.map(({ pid }) => pid));
	return descendants.size ? describeLiveProcesses(({ pid, pgid }) => pgid !== process.pid && descendants.has(pid)) : [];
}
function describeRow({ pid, command }) {
	return command === void 0 ? { pid } : {
		pid,
		command: command.length > MAX_RELEASED_COMMAND_CHARS ? `${command.slice(0, 199)}…` : command
	};
}
function describeLiveProcesses(include) {
	try {
		return readProcessRows().filter((row) => row.live && include(row)).toSorted((left, right) => left.pid - right.pid).map(describeRow);
	} catch {
		return;
	}
}
// src/process/child-process-tree.ts
function isDeniedProcessGroupProbe(error, signal = 0) {
	if (process.platform !== "linux" || !hasNodeErrorCode(error, "EPERM")) return false;
	try {
		process.kill(-4194305, signal);
		return false;
	} catch (canary) {
		return hasNodeErrorCode(canary, "EPERM");
	}
}
function probeProcessGroup(pgid) {
	try {
		process.kill(-pgid, 0);
		return "alive";
	} catch (error) {
		if (hasNodeErrorCode(error, "ESRCH")) return "gone";
		return isDeniedProcessGroupProbe(error) ? "denied" : "alive";
	}
}
function isProcessGroupGone(pgid) {
	const probe = probeProcessGroup(pgid);
	return probe === "gone" || probe === "denied" && isProcessGroupGoneByCensus(pgid);
}
// src/process/supervisor/cancellation-policy.ts
const GRACEFUL_CANCEL_TIMEOUT_MS = 5e3;
// src/process/spawn-broker/protocol.ts
var SpawnBrokerError = class extends Error {
	constructor(message, options) {
		super(message, options);
		this.code = "ERR_SPAWN_BROKER_UNAVAILABLE";
		this.name = "SpawnBrokerError";
	}
};
function serializeBrokerError(error) {
	return {
		message: error.message,
		code: error.code,
		errno: error.errno,
		syscall: error.syscall,
		path: error.path
	};
}
// src/process/spawn-broker/cleanup.ts
function isBrokerChildGroupAlive(identity, liveGroups = readLiveProcessGroups) {
	if (isProcessGroupGone(identity.pid)) return false;
	const current = getProcessInstanceStartTime(identity.pid);
	if (identity.isLeaderAlive) {
		if (identity.isLeaderAlive()) return identity.startedAt === null || current === null || current === identity.startedAt;
		if (!isPidDefinitelyDead(identity.pid)) return false;
		if (liveGroups()?.has(identity.pid) === false) return false;
		return identity.startedAt === null || current === null || current === identity.startedAt;
	}
	if (identity.startedAt === null || current === null && !isPidDefinitelyDead(identity.pid)) throw new SpawnBrokerError(`Spawn broker group leader identity is unavailable for pid=${identity.pid}`);
	return current === null || current === identity.startedAt;
}
function signalRevalidatedGroupMembers(pgid, signal, { snapshot, signaled }) {
	if (!isOwnProcfs()) throw new SpawnBrokerError("Spawn broker cannot verify the process table belongs to its PID namespace");
	const pending = snapshot.filter((member) => member.pid !== process.pid && member.pgid === pgid && !isPidDefinitelyDead(member.pid));
	if (!pending.length) return 0;
	const identities = new Map(pending.map((member) => [member.pid, getProcessInstanceStartTime(member.pid)]));
	let failure;
	for (const member of readProcessGroupMembers(1e3)) {
		if (member.pid === process.pid || member.pgid !== pgid || !identities.has(member.pid)) continue;
		const identity = identities.get(member.pid);
		if (identity === null) {
			if (!isPidDefinitelyDead(member.pid)) throw new SpawnBrokerError(`Spawn broker cannot identify remaining group member pid=${member.pid}`);
			continue;
		}
		if (getProcessInstanceStartTime(member.pid) !== identity) continue;
		const key = `${member.pid}:${identity}`;
		if (signaled.get(key) === signal) continue;
		try {
			process.kill(member.pid, signal);
		} catch (error) {
			if (extractErrorCode(error) !== "ESRCH") {
				failure ??= { error };
				continue;
			}
		}
		signaled.set(key, signal);
	}
	if (failure) throw failure.error;
	return pending.length;
}
function terminateRetainedProcessGroup(identity, initialSignal = "SIGTERM") {
	let retired = false;
	let forced = false;
	let delivered = false;
	let signalError;
	let denied;
	let phase = "SIGTERM";
	const signaled = /* @__PURE__ */ new Map();
	const signalMembers = () => {
		try {
			signalRevalidatedGroupMembers(identity.pid, phase, {
				snapshot: [...readProcessGroupMembers(1e3)],
				signaled
			});
		} catch (error) {
			signalError = error;
		}
	};
	const signal = (value) => {
		if (retired) return;
		if (!isBrokerChildGroupAlive(identity)) {
			retired = true;
			return;
		}
		phase = value;
		try {
			process.kill(-identity.pid, value);
			delivered = true;
		} catch (error) {
			if (isDeniedProcessGroupProbe(error, value)) {
				denied = error;
				signalMembers();
			} else if (extractErrorCode(error) === "ESRCH") retired = true;
			else throw error;
		}
	};
	const force = () => {
		if (retired || forced) return;
		forced = true;
		signal("SIGKILL");
	};
	return {
		force,
		settled: (async () => {
			const graceEndsAt = performance.now() + GRACEFUL_CANCEL_TIMEOUT_MS;
			const deadline = graceEndsAt + 2e3;
			try {
				signal(initialSignal);
				forced = initialSignal === "SIGKILL";
				for (;;) {
					if (retired || !isBrokerChildGroupAlive(identity)) break;
					if (performance.now() >= graceEndsAt) force();
					if (denied && !retired) signalMembers();
					if (performance.now() >= deadline) throw new SpawnBrokerError(`Spawn broker child cleanup could not be confirmed for pid=${identity.pid}`, { cause: signalError ?? denied });
					await setTimeout$1(50);
				}
			} finally {
				retired = true;
			}
		})(),
		get signaled() {
			return delivered || signaled.size > 0;
		}
	};
}
// src/process/supervisor/service-child-cleanup-trace.ts
function createServiceChildCleanupTrace(readState) {
	const directory = process.env.OPENCLAW_UI_E2E_DIAGNOSTIC_DIR;
	if (!directory) return () => {};
	let file;
	return (phase, signal) => {
		try {
			const record = {
				...readState(),
				at: Date.now(),
				atNs: process.hrtime.bigint().toString(),
				pid: process.pid,
				phase,
				signal
			};
			if (!file) {
				mkdirSync(directory, { recursive: true });
				file = join(directory, `service-child-${process.pid}.jsonl`);
			}
			appendFileSync(file, `${JSON.stringify(record)}\n`);
		} catch {}
	};
}
// src/process/bounded-line-framer.ts
function createBoundedLineFramer(maxBytes, overflowMessage) {
	let chunks = [];
	let byteLength = 0;
	const clear = () => {
		chunks = [];
		byteLength = 0;
	};
	return {
		get pendingByteLength() {
			return byteLength;
		},
		clear,
		*push(chunk) {
			let offset = 0;
			while (offset < chunk.length) {
				const searchable = chunk.subarray(offset, offset + maxBytes - byteLength + 1);
				const newline = searchable.indexOf(10);
				const end = offset + (newline === -1 ? searchable.length : newline);
				byteLength += end - offset;
				if (byteLength > maxBytes) throw new Error(overflowMessage);
				chunks.push(chunk.subarray(offset, end));
				if (newline === -1) break;
				const line = Buffer.concat(chunks, byteLength);
				clear();
				offset = end + 1;
				yield line;
			}
		}
	};
}
// src/process/supervisor/service-child-control-reader.ts
const CONTROL_PENDING_LINE_LIMIT_BYTES = 262144;
function readServiceChildControl(control, onLine, onOverflow) {
	const frames = createBoundedLineFramer(CONTROL_PENDING_LINE_LIMIT_BYTES, "Control line overflow");
	control.on("data", (chunk) => {
		const lines = frames.push(chunk);
		for (;;) {
			let next;
			try {
				next = lines.next();
			} catch {
				frames.clear();
				onOverflow();
				return;
			}
			if (next.done) return;
			onLine(next.value.toString("utf8"));
		}
	});
}
// src/process/supervisor/service-child-stdio.ts
function releaseInheritedStdin(start) {
	if (start.stdinMode === "inherit") {
		closeSync(0);
		openSync("/dev/null", "r");
	}
}
function setStdioEntry(stdio, fd, value) {
	while (stdio.length <= fd) stdio.push("ignore");
	stdio[fd] = value;
}
function reserveStdioEntry(stdio, value) {
	let fd = 3;
	while (stdio[fd] !== void 0 && stdio[fd] !== "ignore") fd += 1;
	setStdioEntry(stdio, fd, value);
	return fd;
}
// src/process/supervisor/service-child-group-anchor-io.ts
function commandStdio(start) {
	const stdio = [
		start.stdinMode === "inherit" ? "inherit" : "pipe",
		"pipe",
		"pipe"
	];
	if (start.secretFd !== void 0) setStdioEntry(stdio, start.secretFd, start.secretFd);
	const lineageFd = reserveStdioEntry(stdio, start.lineageFd ?? "pipe");
	const inheritedLineageFds = [lineageFd, ...(start.parentLineageFds ?? []).map((fd) => reserveStdioEntry(stdio, fd))];
	if (start.ownedWorker) stdio.push("ipc");
	return {
		stdio,
		lineageFd,
		inheritedLineageFds
	};
}
function delay(ms, retainOwner = false) {
	return new Promise((resolve) => {
		const timer = setTimeout(resolve, ms);
		if (!retainOwner) timer.unref?.();
	});
}
function relayCommandOutput(source, destination, settled) {
	const relay = new PassThrough();
	let released = false;
	source.once("error", (error) => relay.destroy(error));
	relay.once("close", () => {
		if (!released) source.destroy();
	});
	pipeline(relay, destination, settled);
	source.pipe(relay);
	return async () => {
		released = true;
		source.unpipe(relay);
		relay.end();
		const drained = finished(source, { cleanup: true }).catch(() => void 0);
		source.resume();
		await drained;
	};
}
function finishAnchorTransport(control, code) {
	process.exitCode = code;
	releaseProcessStdin();
	const disconnect = () => {
		control?.off("close", disconnect);
		control?.destroy();
		if (process.connected) process.disconnect?.();
	};
	if (control && !control.destroyed) {
		control.once("close", disconnect);
		control.end(disconnect);
	} else disconnect();
}
function closeFds(fds) {
	for (const fd of new Set(fds ?? [])) closeSync(fd);
}
// src/process/supervisor/service-child-protocol.ts
function encodeServiceChildMessage(message) {
	return `${JSON.stringify(message)}\n`;
}
// src/process/supervisor/service-child-group-anchor.ts
function runServiceChildGroupAnchor() {
	const launchGrant = createDeferredCore();
	let start;
	let descendantsReaped = false;
	let state = "starting";
	let sequence = 0;
	let lastHostSequence = 0;
	let command;
	let payloadGroup;
	let groupStop;
	let lineageCompletion;
	let inheritedLineageClosed = false;
	let workerStarted = false;
	let workerLineageFds = [];
	let control;
	let ownedLineage;
	let rootResultDelivery;
	let rootExit;
	const pendingOutput = /* @__PURE__ */ new Set(["stdout", "stderr"]);
	let releaseOutput = [];
	let lineageClosed;
	let markHostLineageClosed;
	let forceCleanup = false;
	let forcedAtCompletion = false;
	let parentLost = false;
	const forceCleanupRequested = createDeferredCore();
	const lineageDone = createDeferredCore();
	const rootExited = createDeferredCore();
	const rootSettledDone = createDeferredCore();
	const startupErrorAcknowledged = createDeferredCore();
	const retirementReady = createDeferredCore();
	const waitForRetirement = (ms) => Promise.race([retirementReady.promise, delay(ms).then(() => false)]);
	let closingSequence;
	let inputEndRequested = false;
	let finishInput;
	const traceCleanup = createServiceChildCleanupTrace(() => ({
		parentPid: process.ppid,
		commandPid: command?.pid,
		state,
		rootExited: rootExit !== void 0,
		rootCode: rootExit?.code,
		rootSignal: rootExit?.signal,
		stdoutEof: command?.stdout?.readableEnded,
		stderrEof: command?.stderr?.readableEnded,
		stdoutSettled: !pendingOutput.has("stdout"),
		stderrSettled: !pendingOutput.has("stderr"),
		lineageClosed,
		descendantsReaped,
		parentLost
	}));
	const send = async (message) => {
		if (!start || !control || control.destroyed) return;
		sequence += 1;
		await new Promise((resolve) => {
			control.write(encodeServiceChildMessage({
				...message,
				generation: start.generation,
				sequence
			}), (error) => {
				if (message.type === "root-result" || message.type === "closing") traceCleanup(message.type + (error ? "-write-failed" : "-written"));
				resolve();
			});
		});
	};
	const finish = (code) => finishAnchorTransport(control, code);
	const signalEscapedDescendants = (signal) => {
		for (const { pid } of findEscapedDescendants(command?.pid) ?? []) try {
			process.kill(pid, signal);
		} catch {}
	};
	const closeAuthority = async (reason, hardKill, deadline = monotonicNow() + GRACEFUL_CANCEL_TIMEOUT_MS) => {
		if (!start || state === "closed") return;
		if (start.treeOwnership === "linux-subreaper") {
			if (command && true) throw new Error("native owner cannot close before descendant extinction");
			traceCleanup("closing-receipt");
			state = "closed";
			closeFds(start.parentLineageFds);
			closingSequence = sequence + 1;
			await send({
				type: "closing",
				reason,
				...forcedAtCompletion && { forced: true }
			});
			const acknowledged = await waitForRetirement(Math.max(0, deadline - monotonicNow()));
			finish(acknowledged ? 0 : 1);
			return;
		}
		state = "closed";
		if (hardKill && start.lineageFd === void 0 && !lineageClosed) {
			process.kill(0, "SIGKILL");
			return;
		}
		const requiresAcknowledgement = start.acknowledgeClosing === true;
		closingSequence = requiresAcknowledgement ? sequence + 1 : void 0;
		const remainingMs = deadline - monotonicNow();
		if (remainingMs > 0) send({
			type: "closing",
			reason,
			...forcedAtCompletion && { forced: true }
		}).then(() => {
			if (!requiresAcknowledgement) retirementReady.resolve(true);
		}, () => retirementReady.resolve(false));
		if (remainingMs <= 0 || !await waitForRetirement(remainingMs) || monotonicNow() >= deadline || hardKill) {
			process.kill(0, "SIGKILL");
			return;
		}
		finish(0);
	};
	const closeInheritedLineage = () => {
		if (start?.lineageFd !== void 0 && !inheritedLineageClosed) {
			inheritedLineageClosed = true;
			closeSync(start.lineageFd);
		}
	};
	const reportStartupFailure = async (cause, hardKill = false) => {
		const error = toErrorObject(cause, "Service child failed to start");
		closeInheritedLineage();
		await send({
			type: "startup-error",
			anchorPid: process.pid,
			error: error.message,
			errorDetails: serializeBrokerError(error)
		});
		await Promise.race([startupErrorAcknowledged.promise, retirementReady.promise]);
		await closeAuthority("lineage-lost", hardKill);
	};
	const settleLostHostLineage = () => {
		if (parentLost && start?.terminateOnHostLoss && descendantsReaped);
	};
	const requestCleanup = async (reason, signal = "SIGTERM") => {
		if (!start || state === "closed") return;
		traceCleanup("cancel-received", signal);
		parentLost ||= reason === "parent-lost";
		const force = signal === "SIGKILL" || parentLost && start.terminateOnHostLoss === true;
		settleLostHostLineage();
		if (state === "closing") {
			forceCleanup ||= force;
			if (forceCleanup) {
				groupStop?.force();
				forceCleanupRequested.resolve();
			}
			return;
		}
		state = "closing";
		forceCleanup = force;
		if (!command) {
			await reportStartupFailure("command startup cancelled before spawn", true);
			return;
		}
		if (payloadGroup && true) {
			try {
				groupStop ??= terminateRetainedProcessGroup(payloadGroup, force ? "SIGKILL" : "SIGTERM");
				if (force) groupStop.force();
				await groupStop.settled;
				await rootExited.promise;
				await rootResultDelivery;
				await closeAuthority(reason, forceCleanup || !lineageClosed);
			} catch (error) {
				await send({
					type: "result-error",
					error: String(error)
				});
				finish(1);
			}
			return;
		}
		const deadline = monotonicNow() + GRACEFUL_CANCEL_TIMEOUT_MS;
		const termGraceDone = delay(GRACEFUL_CANCEL_TIMEOUT_MS);
		const waitWithinGrace = (done) => Promise.race([
			done,
			termGraceDone,
			forceCleanupRequested.promise
		]);
		if (!start.ownedWorker && !forceCleanup && rootExit && pendingOutput.size > 0) {
			traceCleanup("root-output-grace-wait");
			await waitWithinGrace(rootSettledDone.promise);
			traceCleanup("root-output-grace-settled");
		}
		const settled = start.ownedWorker ? Promise.all([rootExited.promise, lineageDone.promise]) : lineageDone.promise;
		if (!forceCleanup) {
			if (!start.ownedWorker) signalEscapedDescendants("SIGTERM");
			process.kill(0, "SIGTERM");
			await waitWithinGrace(settled);
		}
		if (start.ownedWorker) {
			if (!rootExit) command.kill("SIGKILL");
			if (!lineageClosed) killOwnedProcessGroupMembers();
			await settled;
			await rootResultDelivery;
			let lineageRecorded = false;
			if (lineageClosed && lineageCompletion) try {
				lineageRecorded = lineageCompletion.recordNodeWorkerLineageSettled(start.cleanupBinding);
			} catch {}
			if (!lineageRecorded) await send({
				type: "output",
				stream: "stderr",
				chunk: "node worker lineage completion was not recorded; restart recovery will retain capacity until cleanup can be verified\n"
			});
			if (!forceCleanup) await waitWithinGrace(rootSettledDone.promise);
			await closeAuthority(reason, true);
			return;
		}
		if (lineageClosed && !rootExit && !forceCleanup) await waitWithinGrace(rootExited.promise);
		if (rootExit && !forceCleanup) await waitWithinGrace(rootSettledDone.promise);
		if (state !== "closing") return;
		for (;;) {
			if (forceCleanup || !rootExit || pendingOutput.size > 0 || !lineageClosed) break;
			const remainingMs = Math.max(0, remainingMonotonicMs(deadline));
			if (remainingMs <= 0) break;
			if (hasLiveOwnedProcessGroupMembers(remainingMs) === false) {
				await closeAuthority(reason, false, deadline);
				return;
			}
			const nextObservationMs = Math.min(100, Math.max(0, remainingMonotonicMs(deadline)));
			if (nextObservationMs <= 0) break;
			await Promise.race([delay(nextObservationMs), forceCleanupRequested.promise]);
		}
		signalEscapedDescendants("SIGKILL");
		await closeAuthority(reason, true);
	};
	const settleDescendants = async () => {
		if (!start || start.ownedWorker || !command || state !== "active") return;
		if (payloadGroup) {
			if (rootExit?.code !== 0 || rootExit.signal) return;
			try {
				groupStop ??= terminateRetainedProcessGroup(payloadGroup, "SIGKILL");
				await groupStop.settled;
				forcedAtCompletion = groupStop.signaled;
				if (state !== "active") return;
				if (!start.releaseOnRootExit) {
					await requestCleanup(forcedAtCompletion ? "cancel" : "lineage-closed", forcedAtCompletion ? "SIGKILL" : "SIGTERM");
					return;
				}
			} catch {
				forcedAtCompletion = true;
				await requestCleanup("cancel", "SIGKILL");
				return;
			}
		}
		if (!start.releaseOnRootExit) return;
		const survivors = describeReleasedProcesses(command.pid, void 0);
		if (!survivors) {
			requestCleanup("cancel");
			return;
		}
		state = "closed";
		closingSequence = sequence + 1;
		await send({
			type: "released",
			survivors,
			...forcedAtCompletion && { forced: true }
		});
		await waitForRetirement(GRACEFUL_CANCEL_TIMEOUT_MS);
		closeFds(start.parentLineageFds);
		ownedLineage?.destroy();
		const drained = Promise.all(releaseOutput.map((release) => release()));
		command.unref();
		const transportClosed = control && !control.destroyed ? once(control, "close").catch(() => void 0) : void 0;
		finish(0);
		await Promise.race([transportClosed, delay(GRACEFUL_CANCEL_TIMEOUT_MS)]);
		await drained;
	};
	const onControlMessage = (message) => {
		if (!start || message.generation !== start.generation || !Number.isSafeInteger(message.sequence) || message.sequence <= lastHostSequence) return;
		if (message.type === "closing-ack") {
			if (state === "closed" && closingSequence !== void 0 && message.closingSequence === closingSequence) {
				lastHostSequence = message.sequence;
				traceCleanup("closing-acknowledged");
				retirementReady.resolve(true);
			}
			return;
		}
		if (state === "closed") return;
		lastHostSequence = message.sequence;
		switch (message.type) {
			case "launch":
				launchGrant.resolve();
				return;
			case "startup-error-ack":
				startupErrorAcknowledged.resolve();
				return;
			case "lineage-closed":
				markHostLineageClosed?.();
				return;
			case "stdin-end":
				inputEndRequested = true;
				finishInput?.();
				return;
			case "release":
				settleDescendants();
				return;
			case "worker-close":
				if (!start.ownedWorker) return;
				if (!command) requestCleanup("cancel");
				else if (command.connected) command.disconnect();
				return;
			case "worker-start":
				if (!start.ownedWorker || workerStarted || state !== "active") return;
				if (!command?.connected) {
					requestCleanup("parent-lost");
					return;
				}
				workerStarted = true;
				command.send({
					type: "openclaw-worker-start-v1",
					lineageFds: workerLineageFds,
					...start.nativeProcessOwner ? { nativeProcessOwner: start.nativeProcessOwner } : {}
				}, (error) => {
					if (error) requestCleanup("parent-lost");
				});
				return;
			default:
				if (command && message.signal === "SIGKILL") send({ type: "cancel-received" });
				requestCleanup("cancel", message.signal);
		}
	};
	const onControlLoss = () => {
		retirementReady.resolve(false);
		requestCleanup("parent-lost");
	};
	const startCommand = async (next) => {
		const controlFd = next.controlFd;
		if (controlFd === void 0) {
			state = "closed";
			finish(1);
			return;
		}
		start = next;
		const socket = process.versions.bun ? new Socket({
			readable: true,
			writable: true
		}) : new Socket({
			fd: controlFd,
			readable: true,
			writable: true
		});
		control = socket;
		readServiceChildControl(socket, (line) => {
			try {
				onControlMessage(JSON.parse(line));
			} catch {
				requestCleanup("parent-lost");
			}
		}, () => void requestCleanup("parent-lost"));
		socket.once("end", onControlLoss);
		socket.once("close", onControlLoss);
		socket.once("error", onControlLoss);
		if (process.versions.bun) socket.connect({ fd: controlFd });
		if (next.executionIntent === "agent-tool") enterAgentExecCgroup(next.executionScopeKey);
		lineageCompletion = (next.ownedWorker, void 0);
		if (next.treeOwnership === "linux-subreaper") try {
			throw new Error("portable workers require their admitted host-native process owner");
		} catch (error) {
			await reportStartupFailure(error);
			return;
		}
		if (next.type === "prepare") {
			await send({ type: "prepared" });
			await Promise.race([launchGrant.promise, retirementReady.promise]);
		}
		if (state !== "starting" || socket.destroyed || socket.readableEnded || socket.writableEnded || !process.connected) {
			await requestCleanup("parent-lost");
			return;
		}
		const { stdio, lineageFd, inheritedLineageFds } = commandStdio(start);
		workerLineageFds = inheritedLineageFds;
		let shutdownOutput;
		try {
			if (process.versions.bun && (process.platform === "darwin" || process.platform === "linux")) {
				const ffi = createRequire(import.meta.url)("bun:ffi");
				const library = process.platform === "darwin" ? "/usr/lib/libSystem.B.dylib" : "libc.so.6";
				shutdownOutput = ffi.dlopen(library, { shutdown: {
					args: ["i32", "i32"],
					returns: "i32"
				} }).symbols.shutdown;
			}
			command = spawnWithInheritedOomScore(start.command, start.args, {
				cwd: start.cwd,
				env: start.env,
				argv0: start.argv0,
				sandboxTransport: start.sandboxTransport,
				stdio,
				detached: start.detachedPayload === true,
				windowsHide: true
			});
			if (command.pid) {
				if (start.detachedPayload) {
					const root = command;
					payloadGroup = {
						pid: command.pid,
						startedAt: getProcessInstanceStartTime(command.pid),
						isLeaderAlive: () => root.exitCode === null && root.signalCode === null
					};
				}
			}
			await once(command, "spawn");
			releaseInheritedStdin(next);
		} catch (error) {
			await reportStartupFailure(error);
			return;
		}
		const settleLineage = async (closed) => {
			if (lineageClosed !== void 0) return;
			lineageClosed = closed;
			lineageDone.resolve();
			traceCleanup(closed ? "lineage-eof" : "lineage-failed");
			if (closed) {
				if (state !== "active" || next.releaseOnRootExit || next.detachedPayload) return;
				await rootExited.promise;
				if (pendingOutput.size === 0) await rootSettledDone.promise;
				if (state !== "active") return;
			}
			await requestCleanup("lineage-lost");
		};
		const markLineageClosed = () => void settleLineage(true);
		if (start.lineageFd !== void 0) {
			markHostLineageClosed = markLineageClosed;
			closeInheritedLineage();
		} else {
			const lineage = command.stdio[lineageFd];
			if (!lineage) {
				await send({
					type: "startup-error",
					error: "command lineage pipe was not created"
				});
				await requestCleanup("lineage-lost", "SIGKILL");
				return;
			}
			ownedLineage = lineage;
			lineage.once("end", markLineageClosed);
			const markLineageFailed = () => void settleLineage(false);
			lineage.once("close", () => {
				if (!lineage.readableEnded) markLineageFailed();
			});
			lineage.once("error", markLineageFailed);
			lineage.resume();
		}
		const settleRoot = () => {
			if (rootResultDelivery && pendingOutput.size === 0) rootSettledDone.resolve(rootResultDelivery);
		};
		const outputCommand = command;
		releaseOutput = ["stdout", "stderr"].map((stream) => relayCommandOutput(outputCommand[stream], process[stream], () => {
			shutdownOutput?.(stream === "stdout" ? 1 : 2, 1);
			pendingOutput.delete(stream);
			traceCleanup("output-settled-" + stream);
			settleRoot();
		}));
		if (start.stdinMode !== "inherit" && command.stdin) {
			const destination = command.stdin;
			const endInput = () => {
				if (!next.terminateOnHostLoss || inputEndRequested) destination.end();
			};
			finishInput = () => {
				if (process.stdin.readableEnded) endInput();
			};
			let inputClosed = false;
			const stopInput = () => {
				process.stdin.unpipe(destination);
				process.stdin.off("end", endInput);
				releaseProcessStdin();
				if (!inputClosed) {
					inputClosed = true;
					send({ type: "stdin-closed" });
				}
			};
			destination.once("error", stopInput);
			destination.once("close", stopInput);
			process.stdin.pipe(destination, { end: false });
			if (process.stdin.readableEnded) endInput();
			else process.stdin.once("end", endInput);
		}
		command.once("error", (error) => {
			if (state === "starting") reportStartupFailure(error);
		});
		if (start.ownedWorker) command.on("message", (message) => {
			if (state === "active") send({
				type: "worker-message",
				message
			});
		});
		if (command.pid && state === "starting") {
			state = "active";
			send({
				type: "ready",
				commandPid: command.pid,
				anchorPid: process.pid
			});
		}
		command.once("exit", (code, signal) => {
			rootExit = {
				code,
				signal
			};
			traceCleanup("root-exit");
			rootResultDelivery = send({
				type: "root-result",
				code,
				signal
			});
			rootExited.resolve();
			settleRoot();
			if (next.releaseOnRootExit && !next.terminateOnHostLoss && state === "active") (async () => {
				await Promise.race([rootSettledDone.promise, delay(250)]);
				await rootResultDelivery;
				await settleDescendants();
			})();
		});
	};
	const onParentSignal = () => {
		if (state === "active" || state === "starting") requestCleanup("parent-lost");
	};
	process.on("SIGTERM", onParentSignal);
	process.on("SIGINT", onParentSignal);
	process.once("disconnect", onControlLoss);
	process.on("message", (raw) => {
		const message = raw;
		if ((message.type === "start" || message.type === "prepare") && !start && state === "starting") {
			if (isRecord(raw) && raw.acknowledgeClosing !== void 0 && raw.acknowledgeClosing !== true) {
				state = "closed";
				finish(1);
				return;
			}
			startCommand(message);
		} else if (message.type === "parent-loss" && message.generation === start?.generation) onControlLoss();
	});
}
if (process.argv[2] === "--internal-worker-prewarm") flushCompileCache();
else runServiceChildGroupAnchor();
export { runServiceChildGroupAnchor };
