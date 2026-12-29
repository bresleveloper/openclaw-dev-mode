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
// extensions/google-meet/src/google-api.ts
const REAUTH_HINT = "Re-run `openclaw googlemeet auth login` and store the refreshed oauth block.";
const GOOGLE_API_ERROR_BODY_LIMIT_BYTES = 8192;
async function readGoogleApiErrorDetail(response) {
	return await (0, provider_http_exports.readResponseTextLimited)(response, GOOGLE_API_ERROR_BODY_LIMIT_BYTES);
}
function appendQuery(url, query) {
	if (!query) return url;
	const parsed = new URL(url);
	for (const [key, value] of Object.entries(query)) if (value !== void 0) parsed.searchParams.set(key, String(value));
	return parsed.toString();
}
async function forEachGooglePage(prefix, fetchPage) {
	const seenPageTokens = /* @__PURE__ */ new Set();
	let pageToken = await fetchPage(void 0);
	while (typeof pageToken === "string" && pageToken) {
		if (seenPageTokens.has(pageToken)) throw new Error(`${prefix} repeated nextPageToken; retry later.`);
		seenPageTokens.add(pageToken);
		pageToken = await fetchPage(pageToken);
	}
}
async function requestGoogleApi(params, read) {
	const { response, release } = await fetchWithSsrFGuard({
		url: appendQuery(params.url, params.query),
		init: {
			...params.init,
			headers: {
				Authorization: `Bearer ${params.accessToken}`,
				Accept: params.accept ?? "application/json",
				...params.init?.body === void 0 ? {} : { "Content-Type": "application/json" }
			}
		},
		policy: { allowedHostnames: [params.allowedHostname] },
		auditContext: params.auditContext,
		timeoutMs: 3e4
	});
	try {
		if (!response.ok) {
			const detail = await readGoogleApiErrorDetail(response);
			const scopeHint = params.scopes && params.scopes.length > 0 ? ` Required OAuth scope: ${params.scopes.map((scope) => `\`${scope}\``).join(", ")}. ${REAUTH_HINT}` : "";
			throw new Error(`${params.prefix} failed (${response.status}): ${detail}${scopeHint}`);
		}
		return await read(response);
	} finally {
		await release();
	}
}
export { __exportAll as a, provider_http_exports as i, readGoogleApiErrorDetail as n, requestGoogleApi as r, forEachGooglePage as t };
