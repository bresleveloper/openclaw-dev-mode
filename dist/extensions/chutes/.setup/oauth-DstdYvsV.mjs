import { ProviderAuthFailure, generatePkceVerifierChallenge } from "openclaw/plugin-sdk/provider-auth";
import { normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
import { createDeferred } from "openclaw/plugin-sdk/concurrency-runtime";
import { withTrustedEnvProxyGuardedFetchMode } from "openclaw/plugin-sdk/fetch-runtime";
import { resolveExpiresAtMsFromDurationSeconds } from "openclaw/plugin-sdk/number-runtime";
import { waitForLocalOAuthCallback } from "openclaw/plugin-sdk/provider-auth-runtime";
import { buildOAuthRequestSignal, createOAuthRefreshError, createOAuthRefreshResponseError, generateOAuthState } from "openclaw/plugin-sdk/provider-oauth-runtime";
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
// extensions/chutes/oauth.ts
const CHUTES_AUTHORIZE_ENDPOINT = "https://api.chutes.ai/idp/authorize";
const CHUTES_TOKEN_ENDPOINT = "https://api.chutes.ai/idp/token";
const CHUTES_USERINFO_ENDPOINT = "https://api.chutes.ai/idp/userinfo";
const CHUTES_OAUTH_REQUEST_TIMEOUT_MS = 3e4;
async function requestChutesTokenGrant(params) {
	const { response, release } = await fetchWithSsrFGuard(withTrustedEnvProxyGuardedFetchMode({
		url: CHUTES_TOKEN_ENDPOINT,
		init: {
			method: "POST",
			headers: { "Content-Type": "application/x-www-form-urlencoded" },
			body: params.body
		},
		signal: buildOAuthRequestSignal({
			timeoutMs: CHUTES_OAUTH_REQUEST_TIMEOUT_MS,
			...params.signal ? { signal: params.signal } : {}
		})
	}));
	try {
		if (params.responseLabel === "Chutes token exchange") await (0, provider_http_exports.assertOkOrThrowProviderError)(response, `${params.responseLabel} failed`).catch((error) => {
			if (!(error instanceof provider_http_exports.ProviderHttpError)) throw error;
			const reason = error.status === 400 ? "grant_rejected" : error.status === 401 ? "client_misconfigured" : error.status === 429 ? "rate_limited" : void 0;
			throw reason ? new ProviderAuthFailure(reason, {
				retryAfterMs: error.retryAfterMs,
				cause: error
			}) : error;
		});
		const data = await (0, provider_http_exports.readProviderJsonResponse)(response, params.responseLabel);
		if (!response.ok || data.error !== void 0) throw createOAuthRefreshResponseError(params.responseLabel, response.status, data);
		const access = normalizeOptionalString(data.access_token);
		const expires = resolveExpiresAtMsFromDurationSeconds(data.expires_in, {
			nowMs: params.now ?? Date.now(),
			bufferMs: 3e5,
			minRemainingMs: 3e4
		});
		if (!access) throw createOAuthRefreshError(`${params.responseLabel} returned no access_token`, {
			version: 1,
			phase: "after-token-response",
			outcome: "unknown",
			status: response.status
		});
		if (expires === void 0) throw createOAuthRefreshError(`${params.responseLabel} returned invalid expires_in`, {
			version: 1,
			phase: "after-token-response",
			outcome: "unknown",
			status: response.status
		});
		const refresh = normalizeOptionalString(data.refresh_token);
		if (data.refresh_token !== void 0 && !refresh) throw createOAuthRefreshError(`${params.responseLabel} returned invalid refresh_token`, {
			version: 1,
			phase: "after-token-response",
			outcome: "unknown",
			status: response.status
		});
		return {
			access,
			refresh,
			expires
		};
	} finally {
		await release();
	}
}
async function fetchChutesUserInfo(params) {
	const { response, release } = await fetchWithSsrFGuard(withTrustedEnvProxyGuardedFetchMode({
		url: CHUTES_USERINFO_ENDPOINT,
		init: { headers: { Authorization: `Bearer ${params.accessToken}` } },
		signal: buildOAuthRequestSignal({
			timeoutMs: CHUTES_OAUTH_REQUEST_TIMEOUT_MS,
			...params.signal ? { signal: params.signal } : {}
		})
	}));
	try {
		if (!response.ok) return null;
		const data = await (0, provider_http_exports.readProviderJsonResponse)(response, "Chutes userinfo");
		return data && typeof data === "object" ? data : null;
	} finally {
		await release();
	}
}
async function refreshChutesOAuthCredential(credential) {
	const refreshToken = normalizeOptionalString(credential.refresh);
	if (!refreshToken) throw new ProviderAuthFailure("refresh_rejected", { providerDetail: "This Chutes sign-in has no refresh token." });
	const clientId = normalizeOptionalString(credential.clientId ?? process.env.CHUTES_CLIENT_ID);
	if (!clientId) throw new ProviderAuthFailure("client_misconfigured", { providerDetail: "This Chutes sign-in does not record its OAuth client id." });
	const clientSecret = normalizeOptionalString(process.env.CHUTES_CLIENT_SECRET);
	const body = new URLSearchParams({
		grant_type: "refresh_token",
		client_id: clientId,
		refresh_token: refreshToken
	});
	if (clientSecret) body.set("client_secret", clientSecret);
	const token = await requestChutesTokenGrant({
		body,
		responseLabel: "Chutes token refresh"
	});
	return {
		...credential,
		access: token.access,
		refresh: token.refresh ?? refreshToken,
		expires: token.expires,
		clientId
	};
}
async function loginChutes(params) {
	const { verifier, challenge } = generatePkceVerifierChallenge();
	const state = generateOAuthState();
	const query = new URLSearchParams({
		client_id: params.app.clientId,
		redirect_uri: params.app.redirectUri,
		response_type: "code",
		scope: params.app.scopes.join(" "),
		state,
		code_challenge: challenge,
		code_challenge_method: "S256"
	});
	const url = `${CHUTES_AUTHORIZE_ENDPOINT}?${query}`;
	const redirectUri = params.app.redirectUri;
	const redirect = new URL(redirectUri);
	const linkShown = createDeferred();
	const callback = waitForLocalOAuthCallback({
		expectedState: state,
		timeoutMs: 18e4,
		port: redirect.port ? Number.parseInt(redirect.port, 10) : 80,
		callbackPath: redirect.pathname || "/",
		redirectUri,
		successTitle: "Chutes authorization received",
		hostname: redirect.hostname === "[::1]" ? "::1" : redirect.hostname || "127.0.0.1",
		onProgress: params.onProgress,
		...params.signal ? { signal: params.signal } : {},
		paste: async (pasteSignal) => {
			await linkShown.promise;
			return await params.onPrompt({ message: "Paste the redirect URL" }, pasteSignal);
		}
	});
	linkShown.promise.catch(() => void 0);
	callback.catch(() => void 0);
	await params.onAuth({ url }).then(linkShown.resolve, (error) => {
		linkShown.reject(error);
		throw error;
	});
	const codeAndState = await callback;
	params.onProgress?.("Exchanging code for tokens...");
	const app = params.app;
	const signal = params.signal;
	const now = Date.now();
	const body = new URLSearchParams({
		grant_type: "authorization_code",
		client_id: app.clientId,
		code: codeAndState.code,
		redirect_uri: app.redirectUri,
		code_verifier: verifier
	});
	if (app.clientSecret) body.set("client_secret", app.clientSecret);
	const token = await requestChutesTokenGrant({
		body,
		responseLabel: "Chutes token exchange",
		now,
		...signal ? { signal } : {}
	});
	if (!token.refresh) throw new Error("Chutes token exchange returned no refresh_token");
	let info = null;
	try {
		info = await fetchChutesUserInfo({
			accessToken: token.access,
			...signal ? { signal } : {}
		});
	} catch (error) {
		if (signal?.aborted) throw error;
	}
	return {
		access: token.access,
		refresh: token.refresh,
		expires: token.expires,
		email: info?.username,
		accountId: info?.sub,
		clientId: app.clientId
	};
}
export { refreshChutesOAuthCredential as n, loginChutes as t };
