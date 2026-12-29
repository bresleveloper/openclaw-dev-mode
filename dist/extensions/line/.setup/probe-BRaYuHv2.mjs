import { n as __reExport, t as __exportAll } from "./rolldown-runtime-782esTHO.mjs";
import { r as resolveLineAccount } from "./accounts-Dm_NoU7R.mjs";
import { asSafeIntegerInRange, isRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
import { formatErrorMessage } from "openclaw/plugin-sdk/error-runtime";
import { runChannelProbe } from "openclaw/plugin-sdk/text-utility-runtime";
import { fetchWithRuntimeDispatcherOrMockedGlobal } from "openclaw/plugin-sdk/runtime-fetch";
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
// extensions/line/src/channel-access-token.ts
function resolveLineChannelAccessToken(explicit, params) {
	if (explicit?.trim()) return explicit.trim();
	if (!params.channelAccessToken) throw new Error(params.tokenStatus === "configured_unavailable" ? `LINE channel access token is configured but unavailable for account "${params.accountId}" (check the configured tokenFile).` : `LINE channel access token missing for account "${params.accountId}" (set channels.line.channelAccessToken or LINE_CHANNEL_ACCESS_TOKEN).`);
	return params.channelAccessToken.trim();
}
// extensions/line/src/probe.ts
var probe_exports = /* @__PURE__ */ __exportAll({ probeLineBot: () => probeLineBot });
const LINE_QUOTA_TIMEOUT_MS = 2e3;
const LINE_JSON_MAX_BYTES = 16384;
function createLineApiReader(channelAccessToken, timeoutMs) {
	const remaining = (0, provider_http_exports.createProviderOperationTimeoutResolver)({
		deadline: (0, provider_http_exports.createProviderOperationDeadline)({
			timeoutMs,
			label: "LINE API"
		}),
		defaultTimeoutMs: timeoutMs
	});
	const headers = { Authorization: `Bearer ${channelAccessToken}` };
	return async (endpoint) => {
		const response = await (0, provider_http_exports.fetchWithTimeout)(`https://api.line.me/v2/bot/${endpoint}`, { headers }, remaining(), fetchWithRuntimeDispatcherOrMockedGlobal);
		await (0, provider_http_exports.assertOkOrThrowHttpError)(response, "LINE API", {
			bodyTimeoutMs: remaining,
			requestHeaders: headers
		});
		return await (0, provider_http_exports.readProviderJsonResponse)(response, "LINE API", {
			maxBytes: LINE_JSON_MAX_BYTES,
			timeoutMs: remaining,
			requestHeaders: headers
		});
	};
}
async function readLineMessageQuota(channelAccessToken, budgetMs) {
	if (!Number.isFinite(budgetMs) || budgetMs <= 0) return;
	try {
		const read = createLineApiReader(channelAccessToken, budgetMs);
		const quota = await read("message/quota");
		if (quota.type === "none") return { kind: "unlimited" };
		const limit = asSafeIntegerInRange(quota.value, { min: 0 });
		if (quota.type !== "limited" || limit === void 0) return;
		const { totalUsage } = await read("message/quota/consumption");
		const used = asSafeIntegerInRange(totalUsage, { min: 0 });
		return used === void 0 ? void 0 : {
			kind: "limited",
			limit,
			used
		};
	} catch {
		return;
	}
}
async function readLineWebhookState(channelAccessToken, budgetMs) {
	if (!Number.isFinite(budgetMs) || budgetMs <= 0) return;
	try {
		const registered = await createLineApiReader(channelAccessToken, budgetMs)("channel/webhook/endpoint");
		return typeof registered.active === "boolean" ? { status: registered.active ? "active" : "disabled" } : void 0;
	} catch (error) {
		return isRecord(error) && error.status === 404 ? { status: "unset" } : void 0;
	}
}
async function readLineAccountMessageQuota(params) {
	try {
		return await readLineMessageQuota(resolveLineChannelAccessToken(void 0, resolveLineAccount({
			cfg: params.cfg,
			accountId: params.accountId ?? void 0
		})), LINE_QUOTA_TIMEOUT_MS);
	} catch {
		return;
	}
}
async function probeLineBot(channelAccessToken, timeoutMs = 5e3) {
	if (!channelAccessToken?.trim()) return {
		ok: false,
		error: "Channel access token not configured"
	};
	const token = channelAccessToken.trim();
	return await runChannelProbe(timeoutMs, async ({ elapsedMs }) => {
		const profile = await createLineApiReader(token, timeoutMs)("info");
		const optionalBudgetMs = () => Math.floor(Math.max(timeoutMs - elapsedMs(), 0) / 2);
		const quota = await readLineMessageQuota(token, optionalBudgetMs());
		const webhook = await readLineWebhookState(token, optionalBudgetMs());
		return {
			ok: true,
			bot: {
				displayName: profile.displayName,
				userId: profile.userId,
				basicId: profile.basicId,
				pictureUrl: profile.pictureUrl
			},
			...webhook ? { webhook } : {},
			...quota ? { quota } : {}
		};
	}, (error) => ({
		ok: false,
		error: formatErrorMessage(error)
	}));
}
export { provider_http_exports as a, resolveLineChannelAccessToken as i, probe_exports as n, readLineAccountMessageQuota as r, probeLineBot as t };
