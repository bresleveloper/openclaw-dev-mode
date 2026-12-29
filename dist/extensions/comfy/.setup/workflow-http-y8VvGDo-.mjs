import { resolvePositiveTimerTimeoutMs } from "openclaw/plugin-sdk/number-runtime";
import { fetchWithSsrFGuard } from "openclaw/plugin-sdk/ssrf-runtime";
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
// extensions/comfy/workflow-http.ts
async function readJsonResponse(params) {
	const { errorPrefix, deadline, timeoutMs, ...request } = params;
	const remainingMs = () => resolveComfyRemainingMs(deadline, timeoutMs);
	const { response, release } = await fetchWithSsrFGuard({
		...request,
		timeoutMs: remainingMs()
	});
	try {
		const requestHeaders = params.init?.headers;
		await (0, provider_http_exports.assertOkOrThrowHttpError)(response, errorPrefix, {
			requestHeaders,
			bodyTimeoutMs: remainingMs,
			onBodyTimeout: () => createComfyTimeoutError(timeoutMs)
		});
		return await (0, provider_http_exports.readProviderJsonResponse)(response, errorPrefix, {
			requestHeaders,
			timeoutMs: remainingMs,
			onTimeout: () => createComfyTimeoutError(timeoutMs)
		});
	} finally {
		await release();
	}
}
function createComfyTimeoutError(timeoutMs) {
	return /* @__PURE__ */ new Error(`Comfy workflow did not finish within ${Math.ceil(timeoutMs / 1e3)}s`);
}
function resolveComfyRemainingMs(deadline, timeoutMs, defaultTimeoutMs = timeoutMs) {
	const defaultMs = resolvePositiveTimerTimeoutMs(defaultTimeoutMs, 1);
	const remainingMs = deadline - performance.now();
	if (remainingMs <= 0) throw createComfyTimeoutError(timeoutMs);
	return Math.max(1, Math.min(defaultMs, remainingMs));
}
export { provider_http_exports as i, readJsonResponse as n, resolveComfyRemainingMs as r, createComfyTimeoutError as t };
