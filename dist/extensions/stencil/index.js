import { t as provider_http_exports } from "./.setup/provider-http-BDiowO__.mjs";
import { a as openclaw_plugin_default, i as buildStencilProvider, n as STENCIL_DEFAULT_MODEL_REF, r as STENCIL_MODEL_DISCOVERY_OPTIONS, t as STENCIL_BASE_URL } from "./.setup/models-CAcWN7Ah.mjs";
import { createLazyRuntimeModule } from "openclaw/plugin-sdk/lazy-runtime";
import { buildOauthProviderAuthResult, resolveOAuthApiKeyMarker } from "openclaw/plugin-sdk/provider-auth";
import { buildOpenAICompatibleLiveProviderCatalog } from "openclaw/plugin-sdk/provider-catalog-live-runtime";
import { defineSingleProviderPluginEntry } from "openclaw/plugin-sdk/provider-entry";
import { createProviderConnectionPresetAppliers } from "openclaw/plugin-sdk/provider-onboard";
import { buildUsageErrorSnapshot, buildUsageHttpErrorSnapshot, resolveProviderUsageApiKeyAuth } from "openclaw/plugin-sdk/provider-usage";
import { isRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
// extensions/stencil/index.ts
const PROVIDER_ID = "stencil";
const USAGE_URL = `${STENCIL_BASE_URL}/usage`;
const USAGE_RESPONSE_MAX_BYTES = 65536;
const loadOAuth = createLazyRuntimeModule(() => import("./oauth.js"));
function readWindow(label, value) {
	if (!isRecord(value) || typeof value.usedFraction !== "number") return [];
	const usedPercent = Math.min(100, Math.max(0, value.usedFraction * 100));
	const resetAt = typeof value.resetsAt === "number" ? value.resetsAt * 1e3 : void 0;
	return [{
		label,
		usedPercent,
		...resetAt ? { resetAt } : {}
	}];
}
var stencil_default = defineSingleProviderPluginEntry({
	id: PROVIDER_ID,
	name: "omp pass Provider",
	description: "omp pass models through Stencil Cloud",
	manifest: openclaw_plugin_default,
	provider: {
		label: "omp pass",
		docsPath: "/providers/stencil",
		envVars: ["STENCIL_API_KEY"],
		manifestAuth: {
			defaultModel: STENCIL_DEFAULT_MODEL_REF,
			applyConfig: createProviderConnectionPresetAppliers({
				primaryModelRef: STENCIL_DEFAULT_MODEL_REF,
				resolveParams: () => ({
					providerId: PROVIDER_ID,
					api: "openai-completions",
					baseUrl: STENCIL_BASE_URL,
					catalogModels: () => buildStencilProvider().models,
					aliases: [{
						modelRef: STENCIL_DEFAULT_MODEL_REF,
						alias: "DeepSeek Flash"
					}]
				})
			}).applyConfig,
			noteTitle: "omp pass",
			noteMessage: ["Use a personal sk-omp-... key from your Stencil Cloud account (https://cloud.stencil.so).", "Stencil may limit some models on a new pass to the omp CLI; OpenClaw shows those as unavailable."].join("\n")
		},
		extraAuth: [{
			id: "device-code",
			label: "omp pass sign-in",
			hint: "Approve OpenClaw in your browser",
			kind: "device_code",
			starterModel: STENCIL_DEFAULT_MODEL_REF,
			wizard: {
				choiceId: "stencil",
				choiceLabel: "omp pass (browser sign-in)",
				choiceHint: "Approve OpenClaw in your browser",
				groupId: PROVIDER_ID,
				groupLabel: "omp pass",
				groupHint: "Browser sign-in or API key"
			},
			run: async (ctx) => {
				const credentials = await (await loadOAuth()).loginStencilOAuth(ctx);
				if (ctx.credentialOnly) return { profiles: [{
					profileId: `${PROVIDER_ID}:default`,
					credential: {
						type: "oauth",
						provider: PROVIDER_ID,
						...credentials
					}
				}] };
				return buildOauthProviderAuthResult({
					providerId: PROVIDER_ID,
					defaultModel: STENCIL_DEFAULT_MODEL_REF,
					access: credentials.access,
					refresh: credentials.refresh,
					expires: credentials.expires,
					displayName: credentials.displayName,
					credentialExtra: { accountId: credentials.accountId }
				});
			}
		}],
		refreshOAuth: async (credential) => (await loadOAuth()).refreshStencilOAuthCredential(credential),
		catalog: {
			order: "profile",
			run: async (ctx) => {
				const { apiKey, discoveryApiKey, profileId } = ctx.resolveProviderAuth(PROVIDER_ID, { oauthMarker: resolveOAuthApiKeyMarker(PROVIDER_ID) });
				if (!apiKey) return null;
				return await buildOpenAICompatibleLiveProviderCatalog({
					providerId: PROVIDER_ID,
					providerConfig: {
						...buildStencilProvider(),
						apiKey
					},
					apiKey,
					discoveryApiKey,
					profileId,
					signal: ctx.signal,
					discoveryMode: "strict",
					modelDiscovery: STENCIL_MODEL_DISCOVERY_OPTIONS
				});
			},
			staticRun: async () => ({ provider: buildStencilProvider() })
		},
		classifyFailoverReason: ({ status, errorType, code, errorMessage }) => status === 403 && (errorType === "grant_client_restricted" || code === "grant_client_restricted" || /\bgrant_client_restricted\b/u.test(errorMessage)) ? "model_not_found" : void 0,
		resolveUsageAuth: async (ctx) => await ctx.resolveOAuthToken() ?? await resolveProviderUsageApiKeyAuth(ctx, [ctx.env.STENCIL_API_KEY]),
		fetchUsageSnapshot: async (ctx) => {
			let response;
			try {
				response = await ctx.fetchFn(USAGE_URL, {
					headers: {
						Accept: "application/json",
						Authorization: `Bearer ${ctx.token}`
					},
					signal: AbortSignal.timeout(ctx.timeoutMs)
				});
			} catch {
				return buildUsageErrorSnapshot(PROVIDER_ID, "Usage unavailable");
			}
			if (!response.ok) {
				await response.body?.cancel().catch(() => void 0);
				return buildUsageHttpErrorSnapshot({
					provider: PROVIDER_ID,
					status: response.status
				});
			}
			let data;
			try {
				data = await (0, provider_http_exports.readProviderJsonObjectResponse)(response, "omp pass usage", {
					maxBytes: USAGE_RESPONSE_MAX_BYTES,
					chunkTimeoutMs: ctx.timeoutMs,
					onIdleTimeout: ({ chunkTimeoutMs }) => /* @__PURE__ */ new Error(`omp pass usage response stalled for ${chunkTimeoutMs}ms`)
				});
			} catch {
				return buildUsageErrorSnapshot(PROVIDER_ID, "Malformed usage response");
			}
			const windows = isRecord(data.windows) ? data.windows : {};
			const plan = isRecord(data.plan) ? data.plan : {};
			const planName = typeof plan.name === "string" ? plan.name.trim() : "";
			return {
				provider: PROVIDER_ID,
				displayName: "omp pass",
				windows: [...readWindow("5h", windows.rolling5h), ...readWindow("Week", windows.weekly7d)],
				...planName ? { plan: planName } : {},
				...typeof plan.status === "string" && plan.status !== "active" ? { summary: `Pass ${plan.status}` } : {}
			};
		}
	}
});
export { stencil_default as default };
