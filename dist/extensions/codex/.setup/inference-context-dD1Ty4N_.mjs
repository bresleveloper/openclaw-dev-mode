import { n as defineCodexBuildState } from "./build-state-CqQpNSiP.mjs";
import { n as readCodexInferenceMetadata } from "./inference-metadata-DGFOA-_z.mjs";
import { r as isJsonObject } from "./protocol-CfYg6oj5.mjs";
import { randomUUID } from "node:crypto";
import { toErrorObject } from "openclaw/plugin-sdk/error-runtime";
import { boundedJsonUtf8Bytes } from "openclaw/plugin-sdk/text-utility-runtime";
import { embeddedAgentLog } from "openclaw/plugin-sdk/agent-harness-runtime";
// extensions/codex/src/app-server/inference-context.ts
const MAX_CONTEXT_BYTES = 262144;
const MAX_ACTIVE_ROOTS = 64;
const MAX_PREPARED_PREFIXES = 256;
const MAX_RETAINED_REQUEST_BYTES = 33554432;
const SNAPSHOT_FIELDS = [
	"instructions",
	"tools",
	"input",
	"prompt_cache_key"
];
const RETAINED_FIELDS = [...SNAPSHOT_FIELDS, "inputTools"];
const JSON_NULL_START = "n".charCodeAt(0);
const retained = defineCodexBuildState("openclaw.codexPreparedRequests", () => ({
	requests: /* @__PURE__ */ new Map(),
	bytes: 0
}))();
function forgetRequest(prefix) {
	if (!prefix) return;
	const request = retained.requests.get(prefix);
	if (request) {
		retained.bytes -= request.bytes;
		retained.requests.delete(prefix);
	}
}
function retainRequest(prefix, body, wireBytes, projection) {
	const continuation = body.previous_response_id != null;
	const previous = continuation ? retained.requests.get(prefix) : void 0;
	forgetRequest(prefix);
	const prior = previous?.body;
	const inputTools = Array.isArray(prior?.input) ? prior.input.find((item) => isJsonObject(item) && item.type === "additional_tools") : prior?.inputTools;
	const snapshot = {};
	let raw;
	let carriedBytes;
	let bytes = wireBytes;
	let retainsWire = false;
	let decodedBytes = 0;
	for (const key of RETAINED_FIELDS) {
		if (continuation && key === "input") continue;
		const sent = key === "inputTools" ? void 0 : body[key];
		if (key === "input" || key === "tools" || key === "inputTools") {
			const sentRaw = key === "inputTools" && continuation ? void 0 : projection?.readField(key);
			if (sentRaw && sentRaw[0] !== JSON_NULL_START) {
				(raw ??= {})[key] = sentRaw;
				retainsWire = true;
				continue;
			}
			const inherited = sent == null ? previous?.raw?.[key] : void 0;
			if (inherited) {
				const priorSize = previous?.carriedBytes?.[key];
				const size = priorSize ?? inherited.length + key.length + 4;
				bytes += size;
				if (bytes > MAX_RETAINED_REQUEST_BYTES) return;
				(raw ??= {})[key] = priorSize === void 0 ? Buffer.from(inherited) : inherited;
				(carriedBytes ??= {})[key] = size;
				continue;
			}
		}
		const value = sent ?? (key === "inputTools" ? inputTools : prior?.[key]);
		if (value !== void 0) {
			snapshot[key] = value;
			if (sent == null) {
				const size = previous?.carriedBytes?.[key] ?? boundedJsonUtf8Bytes(value, MAX_RETAINED_REQUEST_BYTES).bytes + key.length + 4;
				(carriedBytes ??= {})[key] = size;
				bytes += size;
			} else if (projection && (key === "instructions" || key === "prompt_cache_key")) decodedBytes += typeof value === "string" ? value.length * 2 : boundedJsonUtf8Bytes(value, MAX_RETAINED_REQUEST_BYTES).bytes;
		}
	}
	if (retainsWire) bytes += decodedBytes;
	if (bytes > MAX_RETAINED_REQUEST_BYTES) return;
	while (retained.bytes + bytes > MAX_RETAINED_REQUEST_BYTES) forgetRequest(retained.requests.keys().next().value);
	retained.requests.set(prefix, {
		body: snapshot,
		bytes,
		carriedBytes,
		raw
	});
	retained.bytes += bytes;
}
function createCodexInferenceContext(assertClientCurrent) {
	const roots = /* @__PURE__ */ new Map();
	const prefixes = /* @__PURE__ */ new Map();
	const waiters = /* @__PURE__ */ new Set();
	const drain = () => {
		while (roots.size < MAX_ACTIVE_ROOTS && waiters.size > 0) waiters.values().next().value?.admit();
	};
	let closed = false;
	const assertOpen = () => {
		if (closed) throw new Error("Codex parent-local inference transport is closed");
		assertClientCurrent();
	};
	return {
		async register(params) {
			assertOpen();
			params.signal.throwIfAborted();
			params.assertCurrent();
			if (Buffer.byteLength(params.text) > MAX_CONTEXT_BYTES) throw new Error("Codex parent-local context exceeds the 256 KiB inference limit");
			const admit = () => {
				assertOpen();
				params.signal.throwIfAborted();
				params.assertCurrent();
				if (params.retainPrefix !== false && !prefixes.has(params.threadId) && prefixes.size >= MAX_PREPARED_PREFIXES) throw new Error("Codex prepared inference prefix limit reached; reconnect before retrying");
				const controller = new AbortController();
				const registration = {
					generation: randomUUID(),
					text: params.text,
					forkPrefix: params.forkPrefix,
					denyToolCalls: params.denyToolCalls === true,
					streamParams: params.streamParams,
					controller,
					assertCurrent: () => {
						assertOpen();
						controller.signal.throwIfAborted();
						params.signal.throwIfAborted();
						params.assertCurrent();
						if (roots.get(params.threadId) !== registration) throw new Error("Codex parent-local inference generation was replaced");
					},
					release: () => {
						if (roots.get(params.threadId) === registration) {
							roots.delete(params.threadId);
							drain();
						}
						registration.text = "";
						controller.abort();
						params.signal.removeEventListener("abort", registration.release);
					}
				};
				const previous = roots.get(params.threadId);
				roots.set(params.threadId, registration);
				previous?.release();
				if (params.retainPrefix !== false) {
					const prefix = prefixes.get(params.threadId);
					if (prefix) prefix.text = params.text;
					else prefixes.set(params.threadId, { text: params.text });
				}
				params.signal.addEventListener("abort", registration.release, { once: true });
				return {
					generation: registration.generation,
					release: registration.release
				};
			};
			if (roots.has(params.threadId) || roots.size < MAX_ACTIVE_ROOTS) return admit();
			embeddedAgentLog.debug("codex parent-local inference waiting for an active root", {
				limit: MAX_ACTIVE_ROOTS,
				waiting: waiters.size + 1
			});
			return new Promise((resolve, reject) => {
				const remove = () => {
					waiters.delete(waiter);
					params.signal.removeEventListener("abort", onAbort);
				};
				const waiter = {
					admit: () => {
						remove();
						try {
							resolve(admit());
						} catch (error) {
							reject(toErrorObject(error, "Codex inference root admission failed"));
						}
					},
					cancel: (error) => {
						remove();
						reject(toErrorObject(error, "Codex inference root admission cancelled"));
					}
				};
				const onAbort = () => waiter.cancel(params.signal.reason);
				waiters.add(waiter);
				params.signal.addEventListener("abort", onAbort, { once: true });
			});
		},
		async fork(params) {
			assertOpen();
			const prefix = prefixes.get(params.sourceThreadId);
			if (!prefix) throw new Error("Cache-parity fork has no prepared parent inference context.");
			const request = retained.requests.get(prefix);
			let forkPrefix;
			if (request) {
				retained.requests.delete(prefix);
				retained.requests.set(prefix, request);
				forkPrefix = { ...request.body };
				for (const [key, bytes] of Object.entries(request.raw ?? {})) if (key !== "inputTools" || !request.raw?.input) forkPrefix[key] = JSON.parse(bytes.toString("utf8"));
			}
			return this.register({
				threadId: params.threadId,
				text: prefix.text,
				forkPrefix,
				retainPrefix: false,
				denyToolCalls: true,
				signal: params.signal,
				assertCurrent: params.assertCurrent
			});
		},
		forget(threadId) {
			forgetRequest(prefixes.get(threadId));
			prefixes.delete(threadId);
			roots.get(threadId)?.release();
		},
		prepare(envelope, preparedMetadata, requireAdmission = false, projection) {
			assertOpen();
			const metadata = preparedMetadata ?? readCodexInferenceMetadata(envelope);
			const child = Boolean(metadata.parentThreadId || metadata.subagentKind || metadata.subagent);
			const kind = metadata.requestKind;
			if (!requireAdmission && (child || kind === "compaction" || kind === "memory")) return {
				body: envelope,
				assertCurrent: assertOpen,
				signal: void 0
			};
			if (child || kind !== "turn" && kind !== "prewarm" && !(requireAdmission && kind === "compaction")) throw new Error("Codex inference request has an unsupported native purpose");
			const registration = metadata.threadId ? roots.get(metadata.threadId) : void 0;
			const generation = metadata.generation;
			if (!requireAdmission && kind === "prewarm" && envelope.generate === false && generation == null) return {
				body: envelope,
				assertCurrent: assertOpen,
				signal: void 0
			};
			if (!registration || generation !== registration.generation) throw new Error("Codex inference has no current admitted parent generation");
			registration.assertCurrent();
			const prefix = kind === "turn" ? registration.forkPrefix : void 0;
			const body = prefix && projection?.materialize() || envelope;
			let preparedBody = body;
			if (kind !== "compaction") {
				const instructions = body.instructions;
				if (instructions !== void 0 && typeof instructions !== "string") throw new Error("Codex inference request has invalid top-level instructions");
				if (registration.text) preparedBody = {
					...body,
					instructions: instructions === void 0 ? registration.text : instructions + "\n\n" + registration.text
				};
			}
			if (kind === "turn") {
				const inputTools = Array.isArray(prefix?.input) ? prefix.input.find((item) => isJsonObject(item) && item.type === "additional_tools") : prefix?.inputTools;
				const input = prefix && Array.isArray(body.input) ? body.input.map((item) => isJsonObject(inputTools) && isJsonObject(item) && item.type === "additional_tools" ? inputTools : item) : void 0;
				if (prefix && Array.isArray(prefix.input) && input && prefix.input.length <= input.length && prefix.input.every((item, index) => JSON.stringify(item) === JSON.stringify(input[index]))) {
					preparedBody = { ...body };
					delete preparedBody.previous_response_id;
					for (const key of [
						"instructions",
						"tools",
						"input"
					]) delete preparedBody[key];
					for (const key of SNAPSHOT_FIELDS) {
						const value = prefix[key];
						if (value !== void 0) preparedBody[key] = value;
					}
					preparedBody.input = [...prefix.input, ...input.slice(prefix.input.length)];
				} else if (prefix) {
					preparedBody = {
						...preparedBody,
						...prefix.tools !== void 0 ? { tools: prefix.tools } : {},
						...input ? { input } : {}
					};
					delete preparedBody.instructions;
					if (prefix.instructions !== void 0) preparedBody.instructions = prefix.instructions;
				}
				if (registration.denyToolCalls) preparedBody = {
					...preparedBody,
					tool_choice: "none"
				};
				const { maxTokens } = registration.streamParams ?? {};
				const { reasoning } = preparedBody;
				const temperature = !isJsonObject(reasoning) || reasoning.effort === "none" ? registration.streamParams?.temperature : void 0;
				if (maxTokens !== void 0 || temperature !== void 0) preparedBody = {
					...preparedBody,
					...maxTokens !== void 0 ? { max_output_tokens: maxTokens } : {},
					...temperature !== void 0 ? { temperature } : {}
				};
			}
			const retainedPrefix = kind === "turn" && metadata.threadId ? prefixes.get(metadata.threadId) : void 0;
			return {
				body: preparedBody,
				assertCurrent: registration.assertCurrent,
				signal: registration.controller.signal,
				retain: retainedPrefix ? (bytes) => retainRequest(retainedPrefix, preparedBody, bytes, prefix ? void 0 : projection) : void 0
			};
		},
		close() {
			closed = true;
			for (const waiter of waiters) waiter.cancel(/* @__PURE__ */ new Error("Codex parent-local inference transport is closed"));
			for (const prefix of prefixes.values()) forgetRequest(prefix);
			prefixes.clear();
			for (const registration of roots.values()) registration.release();
		}
	};
}
export { createCodexInferenceContext as t };
