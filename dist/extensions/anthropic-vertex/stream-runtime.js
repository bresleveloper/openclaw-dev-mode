import { n as resolveAnthropicVertexClientRegion } from "./.setup/region-endpoint-H7pB4ZXG.mjs";
import { resolveAnthropicVertexAdcCredentials, resolveAnthropicVertexProjectId } from "./region.js";
import { requiresClaudeMandatoryAdaptiveThinking, resolveClaudeOpus5ModelIdentity, resolveClaudeSonnet5ModelIdentity, supportsClaudeAdaptiveThinking } from "openclaw/plugin-sdk/provider-model-shared";
import { AnthropicVertex } from "@anthropic-ai/vertex-sdk";
import { GoogleAuth } from "google-auth-library";
import { stream } from "openclaw/plugin-sdk/llm";
import { applyAnthropicThinkingOptions, clampMaxTokensToModel, copyProviderAcceptanceObserver } from "openclaw/plugin-sdk/provider-transport-runtime";
import { EnvHttpProxyAgent, fetch } from "undici";
// extensions/anthropic-vertex/stream-runtime.ts
const GOOGLE_CLOUD_PLATFORM_SCOPE = "https://www.googleapis.com/auth/cloud-platform";
let googleAuthDispatcher;
const googleAuthFetch = (input, init) => {
	googleAuthDispatcher ??= new EnvHttpProxyAgent();
	const fetchInit = { ...init };
	delete fetchInit.agent;
	fetchInit.dispatcher = googleAuthDispatcher;
	return fetch(input, fetchInit);
};
const defaultAnthropicVertexStreamDeps = {
	AnthropicVertex,
	GoogleAuth,
	streamAnthropic: stream
};
function defaultVertexReasoning(model) {
	if (resolveClaudeSonnet5ModelIdentity(model) || resolveClaudeOpus5ModelIdentity(model)) return supportsClaudeAdaptiveThinking(model) ? void 0 : "high";
	return requiresClaudeMandatoryAdaptiveThinking(model) ? void 0 : "off";
}
function resolveAnthropicVertexOptions(model, options) {
	const transportModel = model.api === "anthropic-messages" ? model : {
		...model,
		api: "anthropic-messages"
	};
	const reasoning = options?.reasoning ?? defaultVertexReasoning(transportModel);
	const opts = { maxTokens: Math.floor(clampMaxTokensToModel(transportModel, options?.maxTokens ?? transportModel.maxTokens)) };
	applyAnthropicThinkingOptions(transportModel, opts, {
		reasoning,
		thinkingBudgets: options?.thinkingBudgets
	}, "provider");
	return {
		transportModel,
		opts
	};
}
function createAnthropicVertexStreamFn(projectId, region, baseURL, deps = defaultAnthropicVertexStreamDeps, env) {
	const adcConfig = resolveAnthropicVertexAdcCredentials(env);
	const googleAuth = new deps.GoogleAuth({
		scopes: [GOOGLE_CLOUD_PLATFORM_SCOPE],
		...adcConfig ? { credentials: adcConfig } : {},
		clientOptions: { transporterOptions: { fetchImplementation: googleAuthFetch } }
	});
	const createClient = ({ fetch, maxRetries }) => new deps.AnthropicVertex({
		googleAuth,
		region,
		maxRetries,
		...fetch ? { fetch } : {},
		...baseURL ? { baseURL } : {},
		...projectId ? { projectId } : {}
	});
	return (model, context, options) => {
		const { transportModel, opts: reply } = resolveAnthropicVertexOptions(model, options);
		const opts = copyProviderAcceptanceObserver(options, {
			createClient,
			...options?.temperature !== void 0 ? { temperature: options.temperature } : {},
			...reply,
			signal: options?.signal,
			cacheRetention: options?.cacheRetention,
			...options?.cacheRetentionDefault !== void 0 ? { cacheRetentionDefault: options.cacheRetentionDefault } : {},
			sessionId: options?.sessionId,
			headers: options?.headers,
			onPayload: options?.onPayload,
			onResponse: options?.onResponse,
			maxRetryDelayMs: options?.maxRetryDelayMs,
			metadata: options?.metadata
		});
		return deps.streamAnthropic(transportModel, context, opts);
	};
}
function resolveAnthropicVertexSdkBaseUrl(baseUrl) {
	const trimmed = baseUrl?.trim();
	if (!trimmed) return;
	const url = URL.parse(trimmed);
	if (!url) return trimmed;
	const normalizedPath = url.pathname.replace(/\/+$/, "");
	if (!normalizedPath.endsWith("/v1")) {
		url.pathname = `${normalizedPath}/v1`;
		return url.toString().replace(/\/$/, "");
	}
	return trimmed;
}
function createAnthropicVertexStreamFnForModel(model, env, deps) {
	return createAnthropicVertexStreamFn(resolveAnthropicVertexProjectId(env), resolveAnthropicVertexClientRegion({
		baseUrl: model.baseUrl,
		env
	}), resolveAnthropicVertexSdkBaseUrl(model.baseUrl), deps, env);
}
export { createAnthropicVertexStreamFn, createAnthropicVertexStreamFnForModel, resolveAnthropicVertexOptions };
