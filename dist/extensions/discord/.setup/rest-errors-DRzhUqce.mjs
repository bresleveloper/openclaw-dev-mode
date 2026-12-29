import { formatErrorMessage } from "openclaw/plugin-sdk/error-runtime";
import { asOptionalObjectRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
import { asFiniteNumberInRange, parseStrictFiniteNumber, parseStrictNonNegativeInteger } from "openclaw/plugin-sdk/number-runtime";
import { readResponseWithLimit } from "openclaw/plugin-sdk/response-limit-runtime";
import { fetchWithSsrFGuard, isBlockedHostnameOrIp, isLoopbackHost } from "openclaw/plugin-sdk/ssrf-runtime";
import { redactIdentifier, redactSensitiveFieldValue } from "openclaw/plugin-sdk/logging-core";
import { parseRetryAfterHeaderSeconds } from "openclaw/plugin-sdk/retry-runtime";
// extensions/discord/src/endpoint-runtime.ts
const DISCORD_ENDPOINT_RESPONSE_MAX_BYTES = 8388608;
const DISCORD_API_URL_ENV = "DISCORD_API_URL";
function parseHttpAnchor(value, label) {
	let url;
	try {
		url = new URL(value);
	} catch {
		throw new Error(`${label} must be a valid URL`);
	}
	if (url.protocol !== "https:" && !(url.protocol === "http:" && isLoopbackHost(url.hostname))) throw new Error(`${label} must use HTTPS or loopback HTTP`);
	if (url.username || url.password || url.hash) throw new Error(`${label} must not contain credentials or a fragment`);
	return url;
}
function normalizeRestApiBaseUrl(value) {
	const url = parseHttpAnchor(value, "Discord endpoint REST API base URL");
	if (url.search) throw new Error("Discord endpoint REST API base URL must not contain a query");
	url.pathname = url.pathname.replace(/\/+$/u, "") || "/";
	return url;
}
function resolveDescriptor(apiUrl) {
	const restApiBaseUrl = normalizeRestApiBaseUrl(apiUrl);
	const gatewayBotUrl = new URL(`${restApiBaseUrl.pathname.replace(/\/+$/u, "")}/gateway/bot`, restApiBaseUrl.origin);
	const gatewayOriginUrl = new URL(restApiBaseUrl.origin);
	gatewayOriginUrl.protocol = gatewayOriginUrl.protocol === "https:" ? "wss:" : "ws:";
	if (gatewayOriginUrl.protocol === "wss:" && isBlockedHostnameOrIp(gatewayOriginUrl.hostname)) throw new Error("Discord endpoint Gateway origin must not target a private/internal/special-use hostname or IP address");
	return Object.freeze({
		restApiBaseUrl: restApiBaseUrl.toString().replace(/\/$/u, ""),
		gatewayBotUrl: gatewayBotUrl.toString(),
		gatewayOrigin: gatewayOriginUrl.origin
	});
}
function isWithinRestApiBase(target, restApiBaseUrl) {
	if (target.origin !== restApiBaseUrl.origin) return false;
	const basePath = restApiBaseUrl.pathname.replace(/\/+$/u, "");
	return basePath === "" || target.pathname === basePath || target.pathname.startsWith(`${basePath}/`);
}
function assertEndpointHttpTarget(target, descriptor) {
	const restApiBaseUrl = new URL(descriptor.restApiBaseUrl);
	const gatewayBotUrl = new URL(descriptor.gatewayBotUrl);
	if (!isWithinRestApiBase(target, restApiBaseUrl) && target.toString() !== gatewayBotUrl.toString()) throw new Error("Discord endpoint request is outside the configured boundaries");
}
function requestInitFromRequest(request, signal) {
	return {
		method: request.method,
		headers: request.headers,
		...request.body ? {
			body: request.body,
			duplex: "half"
		} : {},
		signal,
		cache: request.cache,
		credentials: request.credentials,
		integrity: request.integrity,
		keepalive: request.keepalive,
		mode: request.mode,
		referrer: request.referrer,
		referrerPolicy: request.referrerPolicy
	};
}
function createEndpointFetch(descriptor) {
	const allowedOrigins = Array.from(/* @__PURE__ */ new Set([new URL(descriptor.restApiBaseUrl).origin, new URL(descriptor.gatewayBotUrl).origin]));
	return async (input, init, beforeRequest) => {
		const request = new Request(input, init);
		const target = new URL(request.url);
		assertEndpointHttpTarget(target, descriptor);
		const guarded = await fetchWithSsrFGuard({
			url: target.toString(),
			init: requestInitFromRequest(request, request.signal),
			signal: request.signal,
			requireHttps: target.protocol === "https:",
			policy: { allowedOrigins },
			maxRedirects: 0,
			capture: false,
			auditContext: "discord.endpoint-runtime",
			beforeRequest
		});
		try {
			const body = await readResponseWithLimit(guarded.response, DISCORD_ENDPOINT_RESPONSE_MAX_BYTES, { onOverflow: ({ size, maxBytes }) => /* @__PURE__ */ new Error(`Discord endpoint response too large: ${size} bytes (limit: ${maxBytes} bytes)`) });
			return new Response(body.byteLength > 0 ? new Uint8Array(body) : null, {
				status: guarded.response.status,
				statusText: guarded.response.statusText,
				headers: guarded.response.headers
			});
		} finally {
			await guarded.release();
		}
	};
}
function getDiscordEndpointRuntime() {
	const apiUrl = process.env[DISCORD_API_URL_ENV]?.trim();
	if (!apiUrl) return;
	const descriptor = resolveDescriptor(apiUrl);
	return Object.freeze({
		descriptor,
		fetch: createEndpointFetch(descriptor)
	});
}
function resolveDiscordEndpointMediaGuard(url, retainedRuntime) {
	const guard = resolveEndpointResourceGuard(url, "media", retainedRuntime);
	return guard ? {
		maxRedirects: guard.maxRedirects,
		ssrfPolicy: guard.policy
	} : void 0;
}
function resolveDiscordEndpointAttachmentGuard(url, retainedRuntime) {
	return resolveEndpointResourceGuard(url, "attachment upload", retainedRuntime);
}
function resolveEndpointResourceGuard(url, kind, retainedRuntime) {
	if (retainedRuntime === null) return;
	const runtime = retainedRuntime ?? getDiscordEndpointRuntime();
	if (!runtime) return;
	const target = parseHttpAnchor(url, `Discord endpoint ${kind} URL`);
	const restOrigin = new URL(runtime.descriptor.restApiBaseUrl).origin;
	if (target.origin !== restOrigin) throw new Error(`Discord endpoint ${kind} URL is outside the configured REST origin`);
	return {
		maxRedirects: 0,
		policy: {
			allowedOrigins: [restOrigin],
			hostnameAllowlist: [target.hostname]
		},
		requireHttps: target.protocol === "https:"
	};
}
function assertDiscordEndpointGatewayUrl(url, gatewayOrigin) {
	if (!gatewayOrigin) return;
	let parsed;
	try {
		parsed = new URL(url);
	} catch {
		throw new Error("Discord endpoint returned an invalid Gateway WebSocket URL");
	}
	if (parsed.origin !== gatewayOrigin || parsed.username || parsed.password || parsed.hash) throw new Error("Discord endpoint Gateway URL is outside the configured WebSocket origin");
}
// extensions/discord/src/retry-after.ts
const RETRY_AFTER_BODY_SECONDS_RE = /^(?:\d+\.?\d*|\.\d+)$/;
const MAX_SAFE_RETRY_AFTER_SECONDS = Number.MAX_SAFE_INTEGER / 1e3;
function parseDiscordRetryAfterBodySeconds(value) {
	const seconds = typeof value === "number" ? value : typeof value === "string" && RETRY_AFTER_BODY_SECONDS_RE.test(value.trim()) ? parseStrictFiniteNumber(value.trim()) : void 0;
	return asFiniteNumberInRange(seconds, {
		min: 0,
		max: MAX_SAFE_RETRY_AFTER_SECONDS
	});
}
// extensions/discord/src/internal/rest-errors.ts
const DISCORD_MESSAGE_FORM_FIELDS = [
	"allowed_mentions",
	"attachments",
	"components",
	"content",
	"embeds",
	"enforce_nonce",
	"flags",
	"message_reference",
	"nonce",
	"poll",
	"sticker_ids",
	"tts"
];
const DISCORD_UNKNOWN_MESSAGE = 10008;
const DISCORD_UNKNOWN_VOICE_STATE = 10065;
const DISCORD_ERROR_BODY_MAX_DEPTH = 64;
const DISCORD_ERROR_BODY_MAX_NODES = 1e4;
const DISCORD_ERROR_BODY_MAX_DEPTH_MARKER = "[Discord error body redacted: maximum depth exceeded]";
const DISCORD_ERROR_BODY_MAX_NODES_MARKER = "[Discord error body redacted: node limit exceeded]";
const DISCORD_ERROR_BODY_PRIORITY_KEYS = /* @__PURE__ */ new Set([
	"message",
	"code",
	"retry_after",
	"global"
]);
const DISCORD_RATE_LIMIT_SCOPES = /* @__PURE__ */ new Set([
	"user",
	"global",
	"shared"
]);
function reserveRedactedKey(key, usedKeys, collisionCounts) {
	let count = (collisionCounts.get(key) ?? 0) + 1;
	let candidate = count === 1 ? key : `${key} [${count}]`;
	while (usedKeys.has(candidate)) {
		count += 1;
		candidate = `${key} [${count}]`;
	}
	collisionCounts.set(key, count);
	usedKeys.add(candidate);
	return candidate;
}
function redactDiscordErrorBody(body, fieldKey = "", sensitiveAncestorKey, state = {
	seen: /* @__PURE__ */ new WeakSet(),
	remainingNodes: DISCORD_ERROR_BODY_MAX_NODES
}, depth = 0) {
	if (state.remainingNodes <= 0) return DISCORD_ERROR_BODY_MAX_NODES_MARKER;
	state.remainingNodes -= 1;
	if (typeof body === "string") return redactSensitiveFieldValue(sensitiveAncestorKey ?? fieldKey, body);
	if (sensitiveAncestorKey && (typeof body === "number" || typeof body === "boolean" || typeof body === "bigint")) return redactSensitiveFieldValue(sensitiveAncestorKey, String(body));
	if (!body || typeof body !== "object") return body;
	if (depth >= DISCORD_ERROR_BODY_MAX_DEPTH) return DISCORD_ERROR_BODY_MAX_DEPTH_MARKER;
	if (state.seen.has(body)) return "[Circular]";
	state.seen.add(body);
	let redacted;
	if (Array.isArray(body)) {
		const items = [];
		for (const entry of body) {
			if (state.remainingNodes <= 0) {
				items.push(DISCORD_ERROR_BODY_MAX_NODES_MARKER);
				break;
			}
			items.push(redactDiscordErrorBody(entry, fieldKey, sensitiveAncestorKey, state, depth + 1));
		}
		redacted = items;
	} else {
		const usedKeys = /* @__PURE__ */ new Set();
		const collisionCounts = /* @__PURE__ */ new Map();
		const entries = [];
		const appendEntry = (nestedKey) => {
			if (state.remainingNodes <= 0) return false;
			const outputKey = reserveRedactedKey(redactSensitiveFieldValue(sensitiveAncestorKey ?? "", nestedKey), usedKeys, collisionCounts);
			const nestedSensitiveKey = redactSensitiveFieldValue(nestedKey, "") !== "" ? nestedKey : sensitiveAncestorKey;
			entries.push([outputKey, redactDiscordErrorBody(body[nestedKey], nestedKey, nestedSensitiveKey, state, depth + 1)]);
			return true;
		};
		let truncated = false;
		for (const priorityKey of DISCORD_ERROR_BODY_PRIORITY_KEYS) if (Object.hasOwn(body, priorityKey) && !appendEntry(priorityKey)) {
			truncated = true;
			break;
		}
		if (!truncated) for (const nestedKey in body) {
			if (!Object.hasOwn(body, nestedKey) || DISCORD_ERROR_BODY_PRIORITY_KEYS.has(nestedKey)) continue;
			if (!appendEntry(nestedKey)) {
				truncated = true;
				break;
			}
		}
		if (truncated) {
			const markerKey = reserveRedactedKey(DISCORD_ERROR_BODY_MAX_NODES_MARKER, usedKeys, collisionCounts);
			entries.push([markerKey, DISCORD_ERROR_BODY_MAX_NODES_MARKER]);
		}
		redacted = Object.fromEntries(entries);
	}
	state.seen.delete(body);
	return redacted;
}
function readDiscordCode(body) {
	return parseStrictNonNegativeInteger(asOptionalObjectRecord(body)?.code);
}
function readDiscordMessage(body, fallback) {
	const value = asOptionalObjectRecord(body)?.message;
	return typeof value === "string" && value.trim() ? value : fallback;
}
function readErrorDiscordCode(err) {
	return parseStrictNonNegativeInteger(asOptionalObjectRecord(err)?.discordCode);
}
function isUnknownDiscordMessageError(err) {
	return readErrorDiscordCode(err) === DISCORD_UNKNOWN_MESSAGE;
}
function isUnknownDiscordVoiceStateError(err) {
	return readErrorDiscordCode(err) === DISCORD_UNKNOWN_VOICE_STATE || /unknown voice state/i.test(formatErrorMessage(err));
}
function readRetryAfter(body, response) {
	return parseDiscordRetryAfterBodySeconds(asOptionalObjectRecord(body)?.retry_after) ?? parseRetryAfterHeaderSeconds(response.headers.get("Retry-After")) ?? 1;
}
function readDiscordRateLimitBucket(response) {
	const value = response.headers.get("X-RateLimit-Bucket")?.trim();
	return value ? redactIdentifier(value, { len: 32 }) : null;
}
function readDiscordRateLimitScope(response) {
	const value = response.headers.get("X-RateLimit-Scope");
	return value && DISCORD_RATE_LIMIT_SCOPES.has(value) ? value : null;
}
var DiscordError = class extends Error {
	constructor(response, body) {
		const discordCode = readDiscordCode(body);
		const isInvalidFormBody = response.status === 400 && discordCode === 50035;
		const payload = asOptionalObjectRecord(body);
		const fallbackMessage = isInvalidFormBody ? "Discord API request failed" : `Discord API request failed (${response.status})`;
		let message = redactSensitiveFieldValue("message", readDiscordMessage(body, fallbackMessage));
		if (isInvalidFormBody) {
			const errors = asOptionalObjectRecord(payload?.errors);
			const fields = errors ? DISCORD_MESSAGE_FORM_FIELDS.filter((key) => Object.hasOwn(errors, key)) : [];
			const fieldDetail = fields.length ? `, fields=${fields.join(",")}` : "";
			message += ` (status=${response.status}, code=${discordCode}${fieldDetail})`;
		}
		super(message);
		this.name = "DiscordError";
		this.status = response.status;
		this.statusCode = response.status;
		this.rawBody = redactDiscordErrorBody(body);
		this.discordCode = discordCode;
		this.isInvalidFormBody = isInvalidFormBody;
		this.retryAfterSeconds = parseDiscordRetryAfterBodySeconds(payload?.retry_after) ?? parseRetryAfterHeaderSeconds(response.headers.get("Retry-After"));
	}
};
var RateLimitError = class extends DiscordError {
	constructor(response, body) {
		super(response, body);
		this.name = "RateLimitError";
		this.retryAfter = readRetryAfter(body, response);
		this.scope = body.global ? "global" : readDiscordRateLimitScope(response);
	}
};
export { readDiscordCode as a, readRetryAfter as c, getDiscordEndpointRuntime as d, resolveDiscordEndpointAttachmentGuard as f, isUnknownDiscordVoiceStateError as i, parseDiscordRetryAfterBodySeconds as l, RateLimitError as n, readDiscordMessage as o, resolveDiscordEndpointMediaGuard as p, isUnknownDiscordMessageError as r, readDiscordRateLimitBucket as s, DiscordError as t, assertDiscordEndpointGatewayUrl as u };
