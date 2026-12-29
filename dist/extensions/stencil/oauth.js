import { t as provider_http_exports } from "./.setup/provider-http-BDiowO__.mjs";
import { ProviderAuthFailure } from "openclaw/plugin-sdk/provider-auth";
import { asFiniteNumberInRange } from "openclaw/plugin-sdk/string-coerce-runtime";
import { MAX_TIMER_TIMEOUT_MS, positiveSecondsToSafeMilliseconds, resolveExpiresAtMsFromDurationMs } from "openclaw/plugin-sdk/number-runtime";
import { createOAuthRefreshError, createOAuthRefreshResponseError, throwIfOAuthLoginAborted } from "openclaw/plugin-sdk/provider-oauth-runtime";
import { isTransientNetworkError } from "openclaw/plugin-sdk/retry-runtime";
import { fetchWithSsrFGuard } from "openclaw/plugin-sdk/ssrf-runtime";
import { sleep } from "openclaw/plugin-sdk/text-utility-runtime";
// extensions/stencil/oauth.ts
const OAUTH_BASE_URL = "https://auth.stencil.so/oauth";
const CLIENT_ID = "openclaw";
const SCOPE = "openid profile offline_access inference";
const REQUEST_TIMEOUT_MS = 3e4;
const ACCOUNT_LOOKUP_WINDOW_MS = 6e4;
var StencilOAuthError = class extends Error {
	constructor(code, status) {
		super(`omp pass sign-in request failed (HTTP ${status}). Retry sign-in or use an API key.`);
		this.code = typeof code === "string" ? code : void 0;
	}
};
async function requestOAuthJson(endpoint, request, signal, beforeRequest) {
	const form = "form" in request ? request.form : void 0;
	const { response, release } = await fetchWithSsrFGuard({
		url: `${OAUTH_BASE_URL}/${endpoint}`,
		init: "form" in request ? {
			method: "POST",
			headers: {
				Accept: "application/json",
				"Content-Type": "application/x-www-form-urlencoded"
			},
			body: new URLSearchParams({
				client_id: CLIENT_ID,
				...request.form
			})
		} : { headers: {
			Accept: "application/json",
			Authorization: `Bearer ${request.accessToken}`
		} },
		signal,
		beforeRequest,
		timeoutMs: REQUEST_TIMEOUT_MS,
		requireHttps: true,
		policy: { hostnameAllowlist: ["auth.stencil.so"] },
		auditContext: `stencil.oauth.${endpoint}`
	});
	try {
		const payload = await (0, provider_http_exports.readProviderJsonObjectResponse)(response, "omp pass sign-in", {
			maxBytes: 65536,
			requestHeaders: {}
		});
		if (!response.ok || payload.error !== void 0) {
			if (form?.grant_type === "refresh_token") throw createOAuthRefreshResponseError("omp pass token refresh", response.status, payload);
			throw new StencilOAuthError(payload.error, response.status);
		}
		return payload;
	} finally {
		await release();
	}
}
function parseToken(payload, previousRefresh) {
	const lifetimeMs = positiveSecondsToSafeMilliseconds(payload.expires_in);
	const expires = lifetimeMs === void 0 ? void 0 : resolveExpiresAtMsFromDurationMs(lifetimeMs, { bufferMs: Math.min(6e4, Math.floor(lifetimeMs / 2)) });
	const refresh = payload.refresh_token ?? previousRefresh;
	if (typeof payload.access_token !== "string" || !payload.access_token.trim() || typeof refresh !== "string" || !refresh.trim() || expires === void 0) throw new Error("omp pass sign-in returned invalid credentials. Retry sign-in.");
	return {
		access: payload.access_token,
		refresh,
		expires
	};
}
function readVerificationUrl(value) {
	const url = typeof value === "string" ? URL.parse(value) : null;
	return url?.protocol === "https:" && (url.hostname === "stencil.so" || url.hostname.endsWith(".stencil.so")) && !url.username && !url.password ? url.href : void 0;
}
async function loginStencilOAuth(ctx) {
	const assertCurrent = () => {
		throwIfOAuthLoginAborted(ctx.signal);
		ctx.assertCurrent?.();
	};
	assertCurrent();
	const payload = await requestOAuthJson("device_authorization", { form: { scope: SCOPE } }, ctx.signal, assertCurrent);
	assertCurrent();
	const { device_code: deviceCode, user_code: userCode } = payload;
	const verificationUrl = readVerificationUrl(payload.verification_uri);
	const openUrl = readVerificationUrl(payload.verification_uri_complete) ?? verificationUrl;
	const lifetimeMs = positiveSecondsToSafeMilliseconds(payload.expires_in);
	const expiresAt = lifetimeMs === void 0 ? void 0 : resolveExpiresAtMsFromDurationMs(lifetimeMs);
	const intervalSeconds = asFiniteNumberInRange(payload.interval ?? 5, {
		min: Number.MIN_VALUE,
		max: MAX_TIMER_TIMEOUT_MS / 1e3
	});
	if (typeof deviceCode !== "string" || !deviceCode.trim() || typeof userCode !== "string" || !userCode.trim() || !verificationUrl || !openUrl || expiresAt === void 0 || intervalSeconds === void 0) throw new Error("omp pass sign-in returned an invalid device authorization response.");
	if (ctx.prompter.deviceCode) {
		await ctx.openUrl(openUrl);
		await ctx.prompter.deviceCode({
			title: "omp pass sign-in",
			code: userCode,
			expiresInMinutes: Math.ceil((expiresAt - Date.now()) / 6e4),
			message: "Approve this one-time code to connect your omp pass."
		});
	} else await ctx.prompter.note(`Open ${verificationUrl} and enter code ${userCode} to connect your omp pass.`, "omp pass sign-in");
	assertCurrent();
	if (!ctx.isRemote && !ctx.prompter.deviceCode) {
		try {
			await ctx.openUrl(openUrl);
		} catch {}
		assertCurrent();
	}
	const progress = ctx.prompter.progress("Waiting for omp pass approval…");
	let completed = false;
	let credentials;
	try {
		let intervalMs = Math.ceil(intervalSeconds * 1e3);
		let deadline = expiresAt;
		while (Date.now() < deadline) {
			await sleep(Math.min(intervalMs, deadline - Date.now()), ctx.signal);
			assertCurrent();
			if (Date.now() >= deadline) break;
			try {
				if (!credentials) {
					credentials = parseToken(await requestOAuthJson("token", { form: {
						grant_type: "urn:ietf:params:oauth:grant-type:device_code",
						device_code: deviceCode
					} }, ctx.signal, assertCurrent));
					deadline = Math.max(expiresAt, Date.now() + ACCOUNT_LOOKUP_WINDOW_MS);
				}
				assertCurrent();
				const account = await requestOAuthJson("userinfo", { accessToken: credentials.access }, ctx.signal, assertCurrent);
				assertCurrent();
				if (typeof account.sub !== "string" || !account.sub.trim()) throw new Error("omp pass sign-in returned no account id. Retry sign-in.");
				completed = true;
				return {
					...credentials,
					accountId: account.sub,
					...typeof account.preferred_username === "string" ? { displayName: account.preferred_username } : {}
				};
			} catch (error) {
				assertCurrent();
				const code = error instanceof StencilOAuthError ? error.code : void 0;
				if (code === "slow_down" || code === "temporarily_unavailable" || isTransientNetworkError(error)) intervalMs = Math.min(intervalMs + 5e3, MAX_TIMER_TIMEOUT_MS);
				else if (code === "access_denied") throw new ProviderAuthFailure("device_code_denied", { cause: error });
				else if (code === "expired_token") throw new ProviderAuthFailure("device_code_expired", { cause: error });
				else if (code !== "authorization_pending") throw error;
			}
		}
		if (credentials) throw new Error("omp pass sign-in could not load your account. Retry sign-in.");
		throw new ProviderAuthFailure("device_code_expired");
	} finally {
		progress.stop(completed ? "omp pass connected" : "omp pass sign-in stopped");
	}
}
async function refreshStencilOAuthCredential(credential) {
	if (!credential.refresh.trim()) throw new Error("omp pass refresh token is missing. Sign in again.");
	const payload = await requestOAuthJson("token", { form: {
		grant_type: "refresh_token",
		refresh_token: credential.refresh
	} });
	try {
		return {
			...credential,
			...parseToken(payload, credential.refresh)
		};
	} catch (cause) {
		throw createOAuthRefreshError("omp pass token refresh returned invalid credentials. Sign in again.", {
			version: 1,
			phase: "after-token-response",
			outcome: "unknown"
		}, { cause });
	}
}
export { loginStencilOAuth, refreshStencilOAuthCredential };
