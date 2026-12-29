import { Dt as readProviderBaseUrl, Ot as readProviderField, p as releaseCodexProbeClient } from "./shared-client-CNHnt82H.mjs";
import "./responses-oauth-nlc8-s5x.mjs";
import { d as CodexAppServerLocalRequestCancellationError, p as CodexAppServerScopedRequestRejectedError } from "./attempt-timeouts-O9-yu0Ej.mjs";
// extensions/codex/src/app-server/provider-capabilities.ts
function resolveOverriddenProviderWebSearchSupport(modelProviderOverride) {
	const provider = modelProviderOverride?.trim().toLowerCase();
	if (!provider) return;
	return provider === "openai" ? "supported" : void 0;
}
async function resolveCodexProviderWebSearchSupportForClient(params) {
	const overrideSupport = resolveOverriddenProviderWebSearchSupport(params.modelProviderOverride);
	if (overrideSupport) return overrideSupport;
	try {
		const options = {
			timeoutMs: params.timeoutMs,
			signal: params.signal
		};
		const expectedProvider = params.modelProviderOverride?.trim() || params.expectedNativeModelProvider;
		let standalone = false;
		if (expectedProvider) {
			const configured = await params.client.request("config/read", { includeLayers: false }, options);
			if ((configured.config.model_provider ?? "openai") !== expectedProvider) return "unknown";
			if (expectedProvider !== "openai") {
				standalone = readProviderField(configured.config, expectedProvider, "supports_standalone_web_search") === true;
				if (!standalone) return "unsupported";
			}
		}
		return (await params.client.request("modelProvider/capabilities/read", {}, options)).webSearch ? standalone ? "standalone" : "supported" : "unsupported";
	} catch {
		return "unknown";
	}
}
async function resolveCodexProviderWebSearchSupport(params) {
	const overrideSupport = resolveOverriddenProviderWebSearchSupport(params.modelProviderOverride);
	if (overrideSupport) return overrideSupport;
	let client;
	try {
		client = await params.clientFactory({
			startOptions: params.appServer.start,
			...params.preparedAuth ? { preparedAuth: params.preparedAuth } : { authProfileId: params.authProfileId },
			agentDir: params.agentDir,
			config: params.config,
			timeoutMs: params.appServer.requestTimeoutMs
		});
		return await resolveCodexProviderWebSearchSupportForClient({
			client,
			timeoutMs: params.appServer.requestTimeoutMs,
			modelProviderOverride: params.modelProviderOverride,
			expectedNativeModelProvider: params.expectedNativeModelProvider,
			signal: params.signal
		});
	} catch {
		return "unknown";
	} finally {
		if (client) await releaseCodexProbeClient(client, params.clientFactory, params.callerOwnedClient);
	}
}
async function usesCodexDirectToolEndpoint(params) {
	if (!params.endpoints?.length || params.preparedAuthKind === "host-oauth") return false;
	try {
		const { config, origins } = await params.request({
			method: "config/read",
			requestParams: {
				cwd: params.cwd,
				includeLayers: false
			}
		});
		let provider = config.model_provider ?? "openai";
		if (params.modelProvider && params.modelProvider !== provider) {
			const { requirements } = await params.request({ method: "configRequirements/read" });
			provider = requirements === null ? params.modelProvider : requirements.modelProvider ?? params.modelProvider;
		}
		if (typeof provider !== "string" || provider === "openclaw_token_sharing" || provider === "lmstudio" || provider === "ollama") return false;
		const url = readProviderBaseUrl(config, provider);
		if (typeof url !== "string" || !params.endpoints.some((endpoint) => endpoint.replace(/\/+$/, "") === url.replace(/\/+$/, ""))) return false;
		if (provider !== "openai" && (readProviderField(config, provider, "requires_openai_auth") !== true || typeof readProviderField(config, provider, "env_key") === "string" || !provider.includes(".") && origins?.[`model_providers.${provider}.experimental_bearer_token`] !== void 0)) return true;
		if (params.preparedAuthKind !== void 0) return params.preparedAuthKind === "apiKey";
		const account = await params.request({
			method: "account/read",
			requestParams: { refreshToken: false }
		});
		return account.requiresOpenaiAuth && account.account?.type === "apiKey";
	} catch (error) {
		if (error instanceof CodexAppServerScopedRequestRejectedError || error instanceof CodexAppServerLocalRequestCancellationError && error.reason === "aborted") throw error;
		return false;
	}
}
export { resolveCodexProviderWebSearchSupportForClient as n, usesCodexDirectToolEndpoint as r, resolveCodexProviderWebSearchSupport as t };
