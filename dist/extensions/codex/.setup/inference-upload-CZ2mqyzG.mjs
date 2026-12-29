import { createPermitPool } from "openclaw/plugin-sdk/concurrency-runtime";
import { getDefaultHighWaterMark } from "node:stream";
// extensions/codex/src/app-server/inference-transport.ts
const CODEX_INFERENCE_TRANSPORT_FAILURE = "Codex parent-local inference transport failed; retry on a fresh connection.";
function isCodexInferenceTransportFailure(error) {
	const message = typeof error === "string" ? error : error instanceof Error ? error.message : "";
	const nativePrefix = `unexpected status 502 Bad Gateway: ${CODEX_INFERENCE_TRANSPORT_FAILURE}`;
	return message === "Codex parent-local inference transport failed; retry on a fresh connection." || message === nativePrefix || message.startsWith(`${nativePrefix}, url: http://127.0.0.1:`);
}
function transportFailureReason(error) {
	if (error instanceof Error) {
		if (error.name === "AbortError" || error.name === "TimeoutError") return error.name === "AbortError" ? "aborted" : "timeout";
		const cause = error.cause;
		if (cause && typeof cause === "object" && "code" in cause) switch (cause.code) {
			case "ECONNRESET":
			case "ECONNREFUSED":
			case "ETIMEDOUT":
			case "ENOTFOUND":
			case "EAI_AGAIN":
			case "UND_ERR_CONNECT_TIMEOUT":
			case "UND_ERR_HEADERS_TIMEOUT":
			case "UND_ERR_SOCKET": return cause.code;
		}
	}
	return "unclassified";
}
// extensions/codex/src/app-server/inference-upload.ts
const MAX_BODY_BYTES = 33554432;
const CODEX_INFERENCE_REQUEST_TOO_LARGE = `Request exceeds the maximum size accepted by the Codex inference relay (${MAX_BODY_BYTES} bytes).`;
function createUploadAdmission() {
	const permits = createPermitPool(16);
	let outstanding = 0;
	let queuedBytes = 0;
	return async (signal, deadlineAtMs, bytes = 0) => {
		const queued = outstanding >= 16;
		if (outstanding >= 32 || queued && queuedBytes + bytes > 33554432) return null;
		outstanding++;
		if (queued) queuedBytes += bytes;
		const releasePermit = await permits.acquire({
			signal,
			deadlineAtMs
		});
		if (queued) queuedBytes -= bytes;
		let released = false;
		const release = () => {
			if (released) return;
			released = true;
			outstanding--;
			releasePermit?.();
		};
		if (!releasePermit || signal.aborted) {
			release();
			return null;
		}
		return release;
	};
}
function createUploadBody(bytes, signal, release) {
	const length = bytes.length;
	const chunkSize = getDefaultHighWaterMark(false);
	let remaining = bytes;
	let offset = 0;
	const settle = () => {
		remaining = void 0;
		signal.removeEventListener("abort", settle);
		release();
	};
	signal.addEventListener("abort", settle, { once: true });
	if (signal.aborted) settle();
	return {
		body: new ReadableStream({
			pull(controller) {
				signal.throwIfAborted();
				if (!remaining || offset === length) {
					settle();
					controller.close();
					return;
				}
				const end = Math.min(offset + chunkSize, length);
				controller.enqueue(Uint8Array.from(remaining.subarray(offset, end)));
				offset = end;
			},
			cancel: settle
		}, { highWaterMark: 0 }),
		length,
		settle
	};
}
function createRetryableUploadBody(bytes, signal, release) {
	let replay = bytes;
	let firstActive = true;
	let uploaded = false;
	let active = createUploadBody(bytes, signal, () => {
		uploaded = true;
		if (firstActive && !replay) release();
	});
	return {
		body: active.body,
		length: active.length,
		commit() {
			replay = void 0;
			if (firstActive && uploaded) release();
		},
		retry() {
			signal.throwIfAborted();
			if (!replay) throw new Error("Codex inference upload cannot be replayed");
			firstActive = false;
			active.settle();
			active = createUploadBody(replay, signal, release);
			replay = void 0;
			return active.body;
		},
		settle() {
			replay = void 0;
			active.settle();
			release();
		}
	};
}
export { createUploadBody as a, transportFailureReason as c, createUploadAdmission as i, MAX_BODY_BYTES as n, CODEX_INFERENCE_TRANSPORT_FAILURE as o, createRetryableUploadBody as r, isCodexInferenceTransportFailure as s, CODEX_INFERENCE_REQUEST_TOO_LARGE as t };
