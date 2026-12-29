import { n as __reExport, t as __exportAll } from "./rolldown-runtime-782esTHO.mjs";
import { mergeNextcloudTalkAccountConfig, resolveDefaultNextcloudTalkAccountId } from "../configured-state.js";
import { normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
import { DEFAULT_ACCOUNT_ID, normalizeAccountId, resolveAccountWithDefaultFallback } from "openclaw/plugin-sdk/account-core";
import { tryReadSecretFileSync } from "openclaw/plugin-sdk/secret-file-runtime";
import { resolveSecretInputString } from "openclaw/plugin-sdk/secret-input";
import { ssrfPolicyFromPrivateNetworkOptIn } from "openclaw/plugin-sdk/ssrf-runtime";
import { redactToolPayloadText } from "openclaw/plugin-sdk/logging-core";
// extensions/nextcloud-talk/src/api-credentials.ts
function resolveNextcloudTalkApiCredentialsResult(params) {
	const apiUser = params.apiUser?.trim();
	if (!apiUser) return { status: "missing" };
	const inlinePassword = resolveSecretInputString({
		value: params.apiPassword,
		path: "channels.nextcloud-talk.apiPassword",
		mode: params.mode
	});
	if (inlinePassword.status === "available") return {
		status: "available",
		value: {
			apiUser,
			apiPassword: inlinePassword.value
		}
	};
	if (inlinePassword.status === "configured_unavailable") return { status: "configured_unavailable" };
	if (!params.apiPasswordFile?.trim()) return { status: "missing" };
	const result = tryReadSecretFileSync(params.apiPasswordFile, "Nextcloud Talk API password", { rejectHardlinks: false }, { configPath: params.configPath ?? "channels.nextcloud-talk.apiPasswordFile" });
	if (result.status === "available") return result.value ? {
		status: "available",
		value: {
			apiUser,
			apiPassword: result.value
		}
	} : { status: "missing" };
	return result;
}
function resolveNextcloudTalkApiCredentials(params) {
	const result = resolveNextcloudTalkApiCredentialsResult(params);
	return result.status === "available" ? result.value : void 0;
}
// extensions/nextcloud-talk/src/accounts.ts
function resolveNextcloudTalkSecret(accountId, merged) {
	const configuredSecret = resolveSecretInputString({
		value: merged.botSecret,
		path: `channels.nextcloud-talk.accounts.${accountId}.botSecret`,
		mode: "inspect"
	});
	if (configuredSecret.status === "configured_unavailable") return {
		secret: "",
		source: "config",
		status: "configured_unavailable"
	};
	const envSecret = normalizeOptionalString(process.env.NEXTCLOUD_TALK_BOT_SECRET);
	if (envSecret && accountId === DEFAULT_ACCOUNT_ID) return {
		secret: envSecret,
		source: "env",
		status: "available"
	};
	const botSecretFile = normalizeOptionalString(merged.botSecretFile);
	if (botSecretFile) {
		const result = tryReadSecretFileSync(botSecretFile, "Nextcloud Talk bot secret file", { rejectSymlink: true }, { configPath: `channels.nextcloud-talk.accounts.${accountId}.botSecretFile` });
		return result.status === "available" ? {
			secret: result.value,
			source: "secretFile",
			status: "available"
		} : {
			secret: "",
			source: "secretFile",
			status: "configured_unavailable",
			diagnostic: result.diagnostic
		};
	}
	if (configuredSecret.status === "available") return {
		secret: configuredSecret.value,
		source: "config",
		status: "available"
	};
	return {
		secret: "",
		source: "none",
		status: "missing"
	};
}
function resolveNextcloudTalkAccount(params) {
	const baseEnabled = params.cfg.channels?.["nextcloud-talk"]?.enabled !== false;
	const resolvedAccountId = params.accountId ?? resolveDefaultNextcloudTalkAccountId(params.cfg);
	const resolve = (accountId) => {
		const merged = mergeNextcloudTalkAccountConfig(params.cfg, accountId);
		const accountEnabled = merged.enabled !== false;
		const enabled = baseEnabled && accountEnabled;
		const secretResolution = resolveNextcloudTalkSecret(accountId, merged);
		const baseUrl = merged.baseUrl?.trim()?.replace(/\/$/, "") ?? "";
		return {
			accountId,
			enabled,
			name: normalizeOptionalString(merged.name),
			baseUrl,
			secret: secretResolution.secret,
			secretSource: secretResolution.source,
			tokenStatus: secretResolution.status,
			...secretResolution.diagnostic ? { credentialDiagnostics: [secretResolution.diagnostic] } : {},
			config: merged
		};
	};
	return resolveAccountWithDefaultFallback({
		accountId: resolvedAccountId,
		normalizeAccountId,
		resolvePrimary: resolve,
		hasCredential: (account) => account.tokenStatus !== "missing",
		resolveDefaultAccountId: () => resolveDefaultNextcloudTalkAccountId(params.cfg)
	});
}
function inspectNextcloudTalkAccount(params) {
	const account = resolveNextcloudTalkAccount(params);
	const apiCredentialResolution = resolveNextcloudTalkApiCredentialsResult({
		apiUser: account.config.apiUser,
		apiPassword: account.config.apiPassword,
		apiPasswordFile: account.config.apiPasswordFile,
		configPath: `channels.nextcloud-talk.accounts.${account.accountId}.apiPasswordFile`,
		mode: "inspect"
	});
	const credentialDiagnostics = [...account.credentialDiagnostics ?? [], ...apiCredentialResolution.status === "configured_unavailable" && apiCredentialResolution.diagnostic ? [apiCredentialResolution.diagnostic] : []];
	return {
		...account,
		configured: isNextcloudTalkAccountConfigured(account),
		mode: "webhook",
		apiCredentialStatus: apiCredentialResolution.status,
		...credentialDiagnostics.length > 0 ? { credentialDiagnostics } : {}
	};
}
function isNextcloudTalkAccountConfigured(account) {
	return Boolean(account.tokenStatus !== "missing" && account.baseUrl?.trim());
}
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
// extensions/nextcloud-talk/src/guarded-response.ts
async function releaseNextcloudTalkGuardedResponse(params) {
	if (!params.response.bodyUsed) await params.response.body?.cancel().catch(() => void 0);
	await params.release();
}
async function readNextcloudTalkErrorBody(response, ...credentials) {
	try {
		let body = await (0, provider_http_exports.readProviderTextResponse)(response, "Nextcloud Talk error", {
			maxBytes: 8192,
			chunkTimeoutMs: 1e4
		});
		for (const credential of credentials) body = body.replaceAll(credential, "***");
		return redactToolPayloadText(body);
	} catch {
		return "";
	}
}
function buildNextcloudTalkOcsOptions(auth, allowPrivateNetwork) {
	return {
		init: {
			method: "GET",
			headers: {
				Authorization: `Basic ${auth}`,
				"OCS-APIRequest": "true",
				Accept: "application/json"
			}
		},
		policy: ssrfPolicyFromPrivateNetworkOptIn(allowPrivateNetwork)
	};
}
export { inspectNextcloudTalkAccount as a, resolveNextcloudTalkApiCredentials as c, provider_http_exports as i, resolveNextcloudTalkApiCredentialsResult as l, readNextcloudTalkErrorBody as n, isNextcloudTalkAccountConfigured as o, releaseNextcloudTalkGuardedResponse as r, resolveNextcloudTalkAccount as s, buildNextcloudTalkOcsOptions as t };
