import { voyageEmbeddingRequestFields } from "openclaw/plugin-sdk/embedding-native-runtime";
import { EMBEDDING_BATCH_ENDPOINT, buildBatchHeaders, buildEmbeddingBatchGroupOptions, extractBatchErrorMessage, formatBatchErrorDetail, formatUnavailableBatchError, postJsonWithRetry, resolveEmbeddingEndpointUrl, runEmbeddingBatches, uploadBatchJsonlFile, waitForEmbeddingBatch, withRemoteHttpResponse } from "openclaw/plugin-sdk/memory-core-host-engine-embeddings";
import { readResponseWithLimit } from "openclaw/plugin-sdk/response-limit-runtime";
import { normalizeStringEntries } from "openclaw/plugin-sdk/string-coerce-runtime";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
		key = keys[i];
		if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
			get: ((k) => from[k]).bind(null, key),
			enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
		});
	}
	return to;
};
var __reExport = (target, mod, secondTarget) => (__copyProps(target, mod, "default"), secondTarget && __copyProps(secondTarget, mod, "default"));
// packages/ai/src/providers/google-vertex-endpoint.ts
const fixedHosts = /* @__PURE__ */ new Map([
	["global", "aiplatform.googleapis.com"],
	["us", "aiplatform.us.rep.googleapis.com"],
	["eu", "aiplatform.eu.rep.googleapis.com"]
]);
const regionalSuffix = "-aiplatform.googleapis.com";
new Set(fixedHosts.values());
function resolveGoogleVertexOrigin(region) {
	return "https://" + (fixedHosts.get(region) ?? region + regionalSuffix);
}
// \0openclaw:bundled-sdk:openclaw/plugin-sdk/provider-http
var provider_http_exports = /* @__PURE__ */ __exportAll({ resolveGoogleVertexOrigin: () => resolveGoogleVertexOrigin });
import * as import_openclaw_plugin_sdk_provider_http from "openclaw/plugin-sdk/provider-http";
__reExport(provider_http_exports, import_openclaw_plugin_sdk_provider_http);
// extensions/voyage/embedding-batch.ts
const VOYAGE_BATCH_COMPLETION_WINDOW = "12h";
const VOYAGE_BATCH_MAX_REQUESTS = 5e4;
const VOYAGE_BATCH_RESPONSE_MAX_BYTES = 16777216;
async function fetchVoyageBatchResource(params) {
	return await withRemoteHttpResponse({
		url: resolveEmbeddingEndpointUrl(params.client.baseUrl, params.path),
		ssrfPolicy: params.client.ssrfPolicy,
		resolveRequestHeaders: params.client.resolveRequestHeaders,
		signal: params.signal,
		init: { headers: buildBatchHeaders(params.client, { json: true }) },
		onResponse: async (res, requestHeaders) => {
			await (0, provider_http_exports.assertOkOrThrowProviderError)(res, params.label, { requestHeaders });
			return await params.parse(res);
		}
	});
}
async function readVoyageBatchError(params) {
	try {
		return await fetchVoyageBatchResource({
			client: params.client,
			signal: params.signal,
			path: `files/${params.errorFileId}/content`,
			label: "voyage.batch-error-file-content",
			parse: async (res) => {
				const bytes = await readResponseWithLimit(res, VOYAGE_BATCH_RESPONSE_MAX_BYTES, { onOverflow: ({ maxBytes: maxBytesLocal }) => /* @__PURE__ */ new Error(`voyage batch error file content exceeds ${maxBytesLocal} bytes`) });
				const text = new TextDecoder().decode(bytes);
				if (!text.trim()) return;
				const lines = normalizeStringEntries(text.split("\n")).map((line) => JSON.parse(line));
				return formatBatchErrorDetail(extractBatchErrorMessage(lines));
			}
		});
	} catch (err) {
		params.signal?.throwIfAborted();
		return formatUnavailableBatchError(err);
	}
}
async function runVoyageEmbeddingBatches(params) {
	return await runEmbeddingBatches({
		provider: "voyage",
		...buildEmbeddingBatchGroupOptions(params, {
			maxRequests: VOYAGE_BATCH_MAX_REQUESTS,
			debugLabel: "memory embeddings: voyage batch submit"
		}),
		submit: async (group) => {
			const { client, agentId } = params;
			const inputFileId = await uploadBatchJsonlFile({
				client,
				requests: group,
				errorPrefix: "voyage batch file upload failed",
				signal: params.signal
			});
			return await postJsonWithRetry({
				url: resolveEmbeddingEndpointUrl(client.baseUrl, "batches"),
				headers: buildBatchHeaders(client, { json: true }),
				ssrfPolicy: client.ssrfPolicy,
				resolveRequestHeaders: client.resolveRequestHeaders,
				body: {
					input_file_id: inputFileId,
					endpoint: EMBEDDING_BATCH_ENDPOINT,
					completion_window: VOYAGE_BATCH_COMPLETION_WINDOW,
					request_params: {
						model: client.model,
						...voyageEmbeddingRequestFields("document", params.dimensions)
					},
					metadata: {
						source: "clawdbot-memory",
						agent: agentId
					}
				},
				errorPrefix: "voyage batch create failed",
				signal: params.signal
			});
		},
		readError: (errorFileId) => readVoyageBatchError({
			client: params.client,
			errorFileId,
			signal: params.signal
		}),
		readOutput: (fileId, read) => fetchVoyageBatchResource({
			client: params.client,
			signal: params.signal,
			path: `files/${fileId}/content`,
			label: "voyage.batch-file-content",
			parse: read
		}),
		waitForBatch: async (batchInfo, pollIntervalMs, timeoutMs) => {
			const batchId = batchInfo.id;
			const client = params.client;
			const wait = params.wait;
			const debug = params.debug;
			const deadline = (0, provider_http_exports.createProviderOperationDeadline)({
				label: `voyage batch ${batchId}`,
				timeoutMs
			});
			return await waitForEmbeddingBatch({
				signal: params.signal,
				provider: "voyage",
				batchId,
				wait,
				pollIntervalMs,
				timeoutMs,
				debug,
				initial: batchInfo,
				fetchStatus: (signal) => fetchVoyageBatchResource({
					client,
					path: `batches/${batchId}`,
					label: "voyage.batch-status",
					signal,
					parse: (res) => (0, provider_http_exports.readProviderJsonResponse)(res, "voyage-batch-status", { maxBytes: VOYAGE_BATCH_RESPONSE_MAX_BYTES })
				}),
				resolveTimeoutMs: () => (0, provider_http_exports.resolveProviderOperationTimeoutMs)({
					deadline,
					defaultTimeoutMs: timeoutMs
				}),
				waitForPoll: (delayMs) => (0, provider_http_exports.waitProviderOperationPollInterval)({
					deadline,
					pollIntervalMs: delayMs,
					signal: params.signal
				}),
				readError: async (errorFileId) => await readVoyageBatchError({
					client,
					errorFileId,
					signal: params.signal
				})
			});
		}
	});
}
export { runVoyageEmbeddingBatches as t };
