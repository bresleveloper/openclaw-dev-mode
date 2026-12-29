import { n as readCodexInferenceMetadata } from "./inference-metadata-DGFOA-_z.mjs";
import { a as createUploadBody, n as MAX_BODY_BYTES, o as CODEX_INFERENCE_TRANSPORT_FAILURE, r as createRetryableUploadBody, t as CODEX_INFERENCE_REQUEST_TOO_LARGE } from "./inference-upload-CZ2mqyzG.mjs";
import { r as isJsonObject } from "./protocol-CfYg6oj5.mjs";
import { promisify } from "node:util";
import { zstdCompress, zstdDecompress } from "node:zlib";
import { isUtf8 } from "node:buffer";
// extensions/codex/src/app-server/inference-request-wire.ts
const ENVELOPE_FIELDS = [
	"model",
	"type",
	"generate",
	"client_metadata",
	"access_programs",
	"instructions",
	"reasoning",
	"previous_response_id",
	"prompt_cache_key"
];
function createJsonScanner(text) {
	let offset = 0;
	const whitespace = /[\t\n\r ]*/y;
	const string = new RegExp(String.raw`"[^"\\\x00-\x1f]*(?:\\(?:["\\/bfnrt]|u[0-9a-fA-F]{4})[^"\\\x00-\x1f]*)*"`, "y");
	const scalar = /(?:true|false|null|-?(?:0|[1-9][0-9]*)(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?)/y;
	const fail = () => {
		throw new SyntaxError("Invalid Codex inference JSON");
	};
	const skip = () => {
		whitespace.lastIndex = offset;
		whitespace.test(text);
		offset = whitespace.lastIndex;
	};
	const match = (pattern) => {
		pattern.lastIndex = offset;
		if (!pattern.test(text)) fail();
		offset = pattern.lastIndex;
	};
	const consume = (char) => {
		if (text[offset] !== char) return false;
		offset++;
		return true;
	};
	const expectChar = (char) => {
		if (!consume(char)) fail();
	};
	const readObject = (readField) => {
		expectChar("{");
		skip();
		if (consume("}")) return;
		do {
			skip();
			const keyStart = offset;
			match(string);
			const keyEnd = offset;
			skip();
			expectChar(":");
			skip();
			if (readField) readField({
				start: keyStart,
				end: keyEnd
			});
			else readValue();
			skip();
		} while (consume(","));
		expectChar("}");
	};
	const readArray = (readItem = readValue) => {
		expectChar("[");
		skip();
		if (consume("]")) return;
		do {
			skip();
			readItem();
			skip();
		} while (consume(","));
		expectChar("]");
	};
	const readValue = () => {
		switch (text[offset]) {
			case "{":
				readObject();
				break;
			case "[":
				readArray();
				break;
			case "\"":
				match(string);
				break;
			default: match(scalar);
		}
	};
	return {
		readObject,
		readArray,
		readValue,
		skip,
		offset: () => offset
	};
}
function decode(bytes, span) {
	return JSON.parse(bytes.toString("utf8", span.start, span.end));
}
function projectCodexInferenceRequest(bytes) {
	const text = bytes.toString("latin1");
	const scanner = createJsonScanner(text);
	const fields = /* @__PURE__ */ new Map();
	let inputTools;
	const readInputItem = () => {
		const start = scanner.offset();
		if (inputTools || text[start] !== "{") {
			scanner.readValue();
			return;
		}
		let additional = false;
		scanner.readObject((key) => {
			const valueStart = scanner.offset();
			scanner.readValue();
			const name = text.slice(key.start, key.end);
			if (name === "\"type\"" || name.includes("\\") && decode(bytes, key) === "type") {
				const value = text.slice(valueStart, scanner.offset());
				additional = value === "\"additional_tools\"" || value.startsWith("\"") && value.includes("\\") && decode(bytes, {
					start: valueStart,
					end: scanner.offset()
				}) === "additional_tools";
			}
		});
		if (additional) inputTools = {
			start,
			end: scanner.offset()
		};
	};
	let close;
	try {
		scanner.skip();
		scanner.readObject((key) => {
			const name = decode(bytes, key);
			if (typeof name !== "string" || fields.has(name)) throw new SyntaxError("Unexpected Codex inference JSON field");
			const start = scanner.offset();
			if (name === "input" && text[start] === "[" && (text.includes("\"additional_tools\"", start) || text.includes("\\u", start))) scanner.readArray(readInputItem);
			else scanner.readValue();
			fields.set(name, {
				start,
				end: scanner.offset()
			});
		});
		close = scanner.offset() - 1;
		scanner.skip();
		if (scanner.offset() !== bytes.length) return;
	} catch {
		return;
	}
	const body = {};
	for (const name of ENVELOPE_FIELDS) {
		const span = fields.get(name);
		if (span) body[name] = decode(bytes, span);
	}
	return {
		body,
		wire: {
			fields,
			close,
			inputTools
		}
	};
}
function rewriteCodexInferenceRequest(bytes, wire, original, prepared) {
	if (prepared === original) return bytes;
	const patches = [];
	const added = [];
	for (const [key, value] of Object.entries(prepared)) {
		if (Object.is(original[key], value)) continue;
		const span = wire.fields.get(key);
		if (span) patches.push({
			...span,
			value: JSON.stringify(value)
		});
		else added.push(JSON.stringify(key) + ":" + JSON.stringify(value));
	}
	patches.sort((a, b) => a.start - b.start);
	if (added.length) patches.push({
		start: wire.close,
		end: wire.close,
		value: (wire.fields.size > 0 ? "," : "") + added.join(",")
	});
	if (!patches.length) return bytes;
	const chunks = [];
	let offset = 0;
	for (const patch of patches) {
		chunks.push(bytes.subarray(offset, patch.start), Buffer.from(patch.value));
		offset = patch.end;
	}
	chunks.push(bytes.subarray(offset));
	return Buffer.concat(chunks);
}
function readCodexInferenceRawField(bytes, wire, key) {
	const span = key === "inputTools" ? wire.inputTools : wire.fields.get(key);
	return span && bytes.subarray(span.start, span.end);
}
// extensions/codex/src/app-server/inference-dispatch.ts
const compress = promisify(zstdCompress);
const decompress = promisify(zstdDecompress);
function createCodexBoundedInferenceModelBinding(params) {
	return (request) => {
		params.assertCurrent();
		request.signal.throwIfAborted();
		if (request.path !== "/responses" || request.body.model !== params.model || request.metadata.requestKind !== "turn" || request.metadata.parentThreadId || request.metadata.subagent || request.metadata.subagentKind) throw new CodexInferenceAuthorizationError("owner");
		return {
			assertCurrent: params.assertCurrent,
			release: () => {}
		};
	};
}
var CodexInferenceAuthorizationError = class extends Error {
	constructor(reason) {
		super(reason === "model" ? "Your operator role cannot use this model. Choose an allowed model or ask a gateway administrator to update your role's model policy." : "Codex cannot verify the owner of this model request. Start a fresh request before retrying.");
	}
};
function authorizationFailure(error) {
	if (!(error instanceof CodexInferenceAuthorizationError)) return;
	return JSON.stringify({
		type: "error",
		status: 403,
		error: {
			type: "invalid_request_error",
			code: "model_permission_denied",
			message: error.message
		}
	});
}
var CodexInferenceRequestTooLargeError = class extends Error {
	constructor() {
		super(CODEX_INFERENCE_REQUEST_TOO_LARGE);
	}
};
function requestTooLargeFailure(error) {
	if (!(error instanceof CodexInferenceRequestTooLargeError)) return;
	return JSON.stringify({
		type: "error",
		status: 400,
		error: {
			type: "invalid_request_error",
			code: "request_too_large",
			message: error.message
		}
	});
}
function createCodexInferenceModelBinding(params) {
	const { assertCurrent: assertClient, provider } = params;
	const refuseOwner = (error, signal) => {
		signal.throwIfAborted();
		assertClient();
		throw error instanceof CodexInferenceAuthorizationError ? error : new CodexInferenceAuthorizationError("owner");
	};
	return async ({ path, body, metadata, signal, transport }) => {
		assertClient();
		signal.throwIfAborted();
		if (typeof body.model !== "string" || !body.model.trim() || transport === "websocket" && (body.type !== "response.create" || ![
			"/responses",
			"/guardian",
			"/guardian-classifier"
		].includes(path)) || ![
			"/responses",
			"/responses/compact",
			"/alpha/search",
			"/images/generations",
			"/images/edits",
			"/guardian",
			"/guardian-classifier"
		].includes(path)) throw new CodexInferenceAuthorizationError("owner");
		const reviewer = metadata.subagent === "guardian" && metadata.threadSource === "guardian_review";
		const classifier = metadata.subagent === "guardian" && metadata.threadSource === "guardian_classifier";
		if (path === "/guardian" && !reviewer || path === "/guardian-classifier" && !classifier || path === "/responses/compact" && metadata.requestKind !== "compaction") throw new CodexInferenceAuthorizationError("owner");
		const memory = metadata.threadSource === "memory_consolidation" && (metadata.requestKind === "memory" || metadata.subagent === "memory_consolidation");
		if (path === "/responses" && metadata.requestKind === "prewarm" && body.generate === false || memory && params.memoryConfigured() && path === "/responses") return {
			assertCurrent: assertClient,
			release: () => {}
		};
		const parentExecution = reviewer || classifier || metadata.subagent === "review";
		const imageTurnId = metadata.nativeImageTurnId;
		const threadId = imageTurnId ? params.resolveModelThreadId({
			client: params.client,
			turnId: imageTurnId
		}) : parentExecution ? classifier ? metadata.guardianClassifierSourceThreadId : metadata.parentThreadId : metadata.threadId;
		const turnId = imageTurnId ?? (parentExecution ? metadata.parentTurnId : metadata.turnId);
		if (!threadId || !turnId || memory) throw new CodexInferenceAuthorizationError("owner");
		let acquired;
		try {
			acquired = await params.captureModelSource({
				client: params.client,
				threadId,
				turnId,
				...parentExecution ? { rootTurnId: metadata.rootTurnId } : {
					parentThreadId: metadata.parentThreadId,
					parentTurnId: metadata.parentTurnId,
					rootTurnId: metadata.rootTurnId
				},
				signal
			});
		} catch (error) {
			refuseOwner(error, signal);
		}
		if (!acquired) throw new CodexInferenceAuthorizationError("owner");
		const captured = acquired;
		const cancelNativeTurn = () => {
			if (!imageTurnId) captured.cancel();
		};
		let model;
		let releaseAbort = () => {};
		const release = () => {
			releaseAbort();
			model?.release();
			captured.release();
		};
		try {
			captured.assertCurrent();
			signal.throwIfAborted();
			assertClient();
			if (reviewer || classifier) {
				if (!captured.nativeReviewRequired) throw new CodexInferenceAuthorizationError("owner");
			} else if (captured.source) {
				const bind = captured.source.bindModelExecution;
				if (!bind) throw new CodexInferenceAuthorizationError("owner");
				try {
					const mapping = captured.modelMapping;
					const accessPrograms = body.access_programs;
					if (accessPrograms !== void 0 && !isJsonObject(accessPrograms)) throw new CodexInferenceAuthorizationError("model");
					const cyber = isJsonObject(accessPrograms) ? accessPrograms.cyber : void 0;
					if (cyber !== void 0 && cyber !== "standard" && cyber !== "daybreak_blue" && cyber !== "daybreak_red") throw new CodexInferenceAuthorizationError("model");
					const selection = params.modelPolicyEnforced === false ? void 0 : mapping?.nativeModel.provider === provider && mapping.nativeModel.model === body.model ? mapping.authorizedModel : {
						provider,
						model: body.model
					};
					model = bind(selection && {
						...selection,
						cyberAccessProgram: cyber ?? "standard"
					});
				} catch {
					cancelNativeTurn();
					throw new CodexInferenceAuthorizationError("model");
				}
				if (!model) throw new CodexInferenceAuthorizationError("owner");
				model.signal.addEventListener("abort", cancelNativeTurn, { once: true });
				releaseAbort = () => model?.signal.removeEventListener("abort", cancelNativeTurn);
				if (model.signal.aborted) cancelNativeTurn();
			}
			if (!parentExecution) captured.recordNativeReviewRequirement(metadata.autoReviewEnabled === true || metadata.nodeReplAutoReviewRequired === true);
			const assertExecution = () => {
				assertClient();
				try {
					captured.assertCurrent();
					model?.assertCurrent();
				} catch (error) {
					refuseOwner(error, signal);
				}
			};
			assertExecution();
			return {
				assertCurrent: assertExecution,
				signal: model?.signal ?? captured.source?.signal,
				release
			};
		} catch (error) {
			release();
			return refuseOwner(error, signal);
		}
	};
}
function createCodexInferenceDispatch(params) {
	const { context, assertCurrent } = params;
	const prepare = async (bytes, path, headers, signal, transport) => {
		assertCurrent();
		const sampling = path === "/responses";
		let execution;
		let released = false;
		const release = () => {
			if (!released) {
				released = true;
				execution?.release();
			}
		};
		try {
			const needsEnvelope = sampling || params.bindModelExecution !== void 0;
			const validUtf8 = !needsEnvelope || isUtf8(bytes);
			const projected = needsEnvelope && validUtf8 ? projectCodexInferenceRequest(bytes) : void 0;
			const readBody = () => {
				const value = JSON.parse(bytes.toString("utf8"));
				if (!isJsonObject(value)) throw new Error(CODEX_INFERENCE_TRANSPORT_FAILURE);
				return value;
			};
			const value = projected?.body ?? (needsEnvelope ? readBody() : void 0);
			let metadata;
			if (value) {
				try {
					metadata = readCodexInferenceMetadata(value, headers, transport, path);
				} catch (error) {
					if (params.bindModelExecution) throw new CodexInferenceAuthorizationError("owner");
					throw error;
				}
				const { model, type, generate, access_programs } = value;
				execution = await params.bindModelExecution?.({
					path,
					body: {
						model,
						type,
						generate,
						access_programs
					},
					headers,
					metadata,
					transport,
					signal
				});
			}
			signal.throwIfAborted();
			let materialized = false;
			const prepared = sampling && value ? context.prepare(value, metadata, params.requireAdmission, projected && {
				readField: (key) => readCodexInferenceRawField(bytes, projected.wire, key),
				materialize: () => {
					materialized = true;
					return readBody();
				}
			}) : void 0;
			const assertContext = prepared?.assertCurrent;
			const assertPrepared = () => {
				if (released) throw new Error(CODEX_INFERENCE_TRANSPORT_FAILURE);
				assertCurrent();
				signal.throwIfAborted();
				assertContext?.();
				execution?.assertCurrent();
			};
			assertPrepared();
			let rewritten = prepared && projected && !materialized ? rewriteCodexInferenceRequest(bytes, projected.wire, projected.body, prepared.body) : prepared && (prepared.body !== value || !validUtf8) ? Buffer.from(JSON.stringify(prepared.body)) : bytes;
			if (prepared && projected && !materialized && rewritten.length > 33554432) rewritten = Buffer.from(JSON.stringify({
				...readBody(),
				...prepared.body
			}));
			prepared?.retain?.(projected ? Math.max(bytes.length, rewritten.length) : rewritten.length);
			if (rewritten.length > 33554432) throw new CodexInferenceRequestTooLargeError();
			const requestSignal = AbortSignal.any([
				signal,
				...prepared?.signal ? [prepared.signal] : [],
				...execution?.signal ? [execution.signal] : []
			]);
			return {
				bytes: rewritten,
				assertCurrent: assertPrepared,
				signal: requestSignal,
				contextSignal: prepared?.signal,
				release
			};
		} catch (error) {
			release();
			throw error;
		}
	};
	const prepareHttp = async (req, path, signal, release, retryable = false) => {
		const wire = await readProxyBody(req, MAX_BODY_BYTES, () => new CodexInferenceRequestTooLargeError());
		const encoding = req.headers["content-encoding"];
		if (encoding && encoding !== "identity" && encoding !== "zstd") throw new Error(CODEX_INFERENCE_TRANSPORT_FAILURE);
		const decoded = encoding === "zstd" ? await decompress(wire, { maxOutputLength: MAX_BODY_BYTES }).catch((error) => {
			throw error instanceof Error && "code" in error && error.code === "ERR_BUFFER_TOO_LARGE" ? new CodexInferenceRequestTooLargeError() : error;
		}) : wire;
		signal.throwIfAborted();
		const prepared = await prepare(decoded, path, req.headers, signal, "http");
		try {
			const body = prepared.bytes === decoded ? wire : encoding === "zstd" ? await compress(prepared.bytes) : prepared.bytes;
			prepared.assertCurrent();
			return {
				...retryable ? createRetryableUploadBody(body, prepared.signal, release) : {
					...createUploadBody(body, prepared.signal, release),
					retry: void 0,
					commit: void 0
				},
				assertCurrent: prepared.assertCurrent,
				signal: prepared.signal,
				releaseModelExecution: prepared.release
			};
		} catch (error) {
			prepared.release();
			throw error;
		}
	};
	return {
		prepare,
		prepareHttp
	};
}
async function readProxyBody(stream, maxBytes, oversized = () => new Error(CODEX_INFERENCE_TRANSPORT_FAILURE)) {
	const chunks = [];
	let size = 0;
	for await (const chunk of stream) {
		const bytes = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
		size += bytes.length;
		if (size > maxBytes) throw oversized();
		chunks.push(bytes);
	}
	return Buffer.concat(chunks);
}
const RESPONSE_PREFIX = Buffer.from("\"response.");
const DOT = ".".charCodeAt(0);
const UNICODE_ESCAPE = Buffer.from("\\u");
const TERMINAL_TYPES_BY_SECOND_BYTE = new Map([
	"completed",
	"failed",
	"incomplete"
].map((suffix) => [suffix.charCodeAt(1), Buffer.from(`"response.${suffix}"`)]));
function isTerminalResponse(bytes) {
	if (!bytes.includes(UNICODE_ESCAPE)) {
		let dot = bytes.indexOf(DOT);
		if (dot === -1) return false;
		for (;;) {
			const type = TERMINAL_TYPES_BY_SECOND_BYTE.get(bytes[dot + 2] ?? -1);
			const start = dot + 1 - RESPONSE_PREFIX.length;
			if (type && start >= 0 && start + type.length <= bytes.length && type.compare(bytes, start, start + type.length) === 0) break;
			const index = bytes.indexOf(RESPONSE_PREFIX, dot + 1);
			if (index === -1) return false;
			dot = index + RESPONSE_PREFIX.length - 1;
		}
	}
	try {
		const event = JSON.parse(bytes.toString("utf8"));
		return isJsonObject(event) && (event.type === "response.failed" || event.type === "response.incomplete" || event.type === "response.completed" && isJsonObject(event.response) && typeof event.response.id === "string");
	} catch {
		return false;
	}
}
export { CodexInferenceAuthorizationError, CodexInferenceRequestTooLargeError, authorizationFailure, createCodexBoundedInferenceModelBinding, createCodexInferenceDispatch, createCodexInferenceModelBinding, isTerminalResponse, readProxyBody, requestTooLargeFailure };
