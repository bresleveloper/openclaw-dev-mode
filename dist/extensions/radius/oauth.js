import { t as provider_http_exports } from "./.setup/provider-http-BDiowO__.mjs";
import { ProviderAuthFailure } from "openclaw/plugin-sdk/provider-auth";
import { asFiniteNumberInRange } from "openclaw/plugin-sdk/string-coerce-runtime";
import { MAX_TIMER_TIMEOUT_MS, positiveSecondsToSafeMilliseconds, resolveExpiresAtMsFromDurationMs } from "openclaw/plugin-sdk/number-runtime";
import { createOAuthRefreshError, createOAuthRefreshResponseError, throwIfOAuthLoginAborted } from "openclaw/plugin-sdk/provider-oauth-runtime";
import { fetchWithSsrFGuard } from "openclaw/plugin-sdk/ssrf-runtime";
import { sleep } from "openclaw/plugin-sdk/text-utility-runtime";
// extensions/radius/oauth.ts
const OAUTH_BASE_URL = "https://radius.pi.dev/v1/oauth";
const CLIENT_ID = "pi-gateway";
const REQUEST_TIMEOUT_MS = 3e4;
var RadiusOAuthError = class extends Error {
	constructor(code, status) {
		super(`Radius OAuth request failed (HTTP ${status}). Retry sign-in.`);
		this.code = typeof code === "string" && [
			"authorization_pending",
			"slow_down",
			"access_denied",
			"expired_token"
		].includes(code) ? code : void 0;
	}
};
async function postOAuthForm(endpoint, fields, signal, beforeRequest) {
	const { response, release } = await fetchWithSsrFGuard({
		url: `${OAUTH_BASE_URL}/${endpoint}`,
		init: {
			method: "POST",
			headers: {
				Accept: "application/json",
				"Content-Type": "application/x-www-form-urlencoded"
			},
			body: new URLSearchParams({
				client_id: CLIENT_ID,
				...fields
			})
		},
		signal,
		beforeRequest,
		timeoutMs: REQUEST_TIMEOUT_MS,
		requireHttps: true,
		policy: { hostnameAllowlist: ["radius.pi.dev"] },
		auditContext: `radius.oauth.${endpoint}`
	});
	try {
		const payload = await (0, provider_http_exports.readProviderJsonObjectResponse)(response, "Radius OAuth", {
			maxBytes: 65536,
			requestHeaders: {}
		});
		if (!response.ok || payload.error !== void 0) {
			if (fields.grant_type === "refresh_token") throw createOAuthRefreshResponseError("Radius OAuth refresh", response.status, payload);
			throw new RadiusOAuthError(payload.error, response.status);
		}
		return payload;
	} finally {
		await release();
	}
}
function parseToken(payload, previousRefresh) {
	const lifetimeMs = positiveSecondsToSafeMilliseconds(payload.expires_in);
	const expires = lifetimeMs === void 0 ? void 0 : resolveExpiresAtMsFromDurationMs(lifetimeMs, { bufferMs: Math.min(6e4, Math.floor(lifetimeMs / 2)) });
	const refresh = payload.refresh_token === void 0 ? previousRefresh : payload.refresh_token;
	if (typeof payload.access_token !== "string" || !payload.access_token.trim() || typeof refresh !== "string" || !refresh.trim() || expires === void 0 || payload.scope !== void 0 && typeof payload.scope !== "string") throw new Error("Radius OAuth returned invalid credentials. Retry sign-in.");
	return {
		access: payload.access_token,
		refresh,
		expires,
		...typeof payload.scope === "string" ? { scope: payload.scope } : {}
	};
}
async function loginRadiusOAuth(ctx) {
	const assertCurrent = () => {
		throwIfOAuthLoginAborted(ctx.signal);
		ctx.assertCurrent?.();
	};
	assertCurrent();
	const payload = await postOAuthForm("device", { scope: "gateway offline_access" }, ctx.signal, assertCurrent);
	assertCurrent();
	const lifetimeMs = positiveSecondsToSafeMilliseconds(payload.expires_in);
	const expiresAt = lifetimeMs === void 0 ? void 0 : resolveExpiresAtMsFromDurationMs(lifetimeMs);
	const intervalSeconds = payload.interval === void 0 ? 5 : asFiniteNumberInRange(payload.interval, {
		min: Number.MIN_VALUE,
		max: MAX_TIMER_TIMEOUT_MS / 1e3
	});
	const pollMs = intervalSeconds === void 0 ? void 0 : Math.ceil(intervalSeconds * 1e3);
	if (typeof payload.device_code !== "string" || !payload.device_code.trim() || typeof payload.user_code !== "string" || !payload.user_code.trim() || typeof payload.verification_uri !== "string" || expiresAt === void 0 || pollMs === void 0 || pollMs > MAX_TIMER_TIMEOUT_MS) throw new Error("Radius OAuth returned an invalid device authorization response.");
	const url = URL.parse(payload.verification_uri);
	if (!url || url.origin !== "https://radius.earendil.com" || url.username || url.password) throw new Error("Radius OAuth returned an invalid verification URL.");
	const { device_code: deviceCode, user_code: userCode } = payload;
	if (ctx.prompter.deviceCode) {
		await ctx.openUrl(url.href);
		await ctx.prompter.deviceCode({
			title: "Radius sign-in",
			code: userCode,
			expiresInMinutes: Math.ceil((expiresAt - Date.now()) / 6e4),
			message: "Enter this one-time code to sign in to Radius."
		});
	} else await ctx.prompter.note(`Open ${url.href} and enter code ${userCode} to sign in to Radius.`, "Radius sign-in");
	assertCurrent();
	if (!ctx.isRemote && !ctx.prompter.deviceCode) {
		try {
			await ctx.openUrl(url.href);
		} catch {}
		assertCurrent();
	}
	const progress = ctx.prompter.progress("Waiting for Radius approval…");
	let completed = false;
	try {
		let intervalMs = pollMs;
		while (Date.now() < expiresAt) {
			await sleep(Math.min(intervalMs, expiresAt - Date.now()), ctx.signal);
			assertCurrent();
			if (Date.now() >= expiresAt) break;
			try {
				const token = await postOAuthForm("token", {
					grant_type: "urn:ietf:params:oauth:grant-type:device_code",
					device_code: deviceCode
				}, ctx.signal, assertCurrent);
				assertCurrent();
				const credentials = parseToken(token);
				completed = true;
				return credentials;
			} catch (error) {
				assertCurrent();
				if (!(error instanceof RadiusOAuthError)) throw error;
				switch (error.code) {
					case "authorization_pending": break;
					case "slow_down":
						intervalMs = Math.min(intervalMs + 5e3, MAX_TIMER_TIMEOUT_MS);
						break;
					case "access_denied": throw new ProviderAuthFailure("device_code_denied", { cause: error });
					case "expired_token": throw new ProviderAuthFailure("device_code_expired", { cause: error });
					default: throw error;
				}
			}
		}
		throw new ProviderAuthFailure("device_code_expired");
	} finally {
		progress.stop(completed ? "Radius sign-in complete" : "Radius sign-in stopped");
	}
}
async function refreshRadiusOAuthCredential(credential) {
	if (!credential.refresh.trim()) throw new Error("Radius refresh token is missing. Sign in again.");
	const payload = await postOAuthForm("token", {
		grant_type: "refresh_token",
		refresh_token: credential.refresh
	});
	try {
		return {
			...credential,
			...parseToken(payload, credential.refresh)
		};
	} catch (cause) {
		throw createOAuthRefreshError("Radius OAuth refresh returned invalid credentials. Sign in again.", {
			version: 1,
			phase: "after-token-response",
			outcome: "unknown"
		}, { cause });
	}
}
export { loginRadiusOAuth, refreshRadiusOAuthCredential };
