import { resolveClaudeOpusSonnet56ModelIdentity } from "openclaw/plugin-sdk/claude-model-runtime";
import { requiresClaudeDefaultSampling, resolveClaudeMythos5ModelIdentity, resolveClaudeOpus5ModelIdentity, resolveClaudeSonnet5ModelIdentity, supportsClaudeAdaptiveThinking } from "openclaw/plugin-sdk/provider-model-shared";
import Anthropic from "@anthropic-ai/sdk";
import { adjustMaxTokensForThinking, stream } from "openclaw/plugin-sdk/llm";
import { resolveAnthropicThinkingEffort } from "openclaw/plugin-sdk/provider-stream-shared";
import { copyProviderAcceptanceObserver } from "openclaw/plugin-sdk/provider-transport-runtime";
// extensions/amazon-bedrock-mantle/mantle-anthropic.runtime.ts
const MANTLE_ANTHROPIC_BETA = "fine-grained-tool-streaming-2025-05-14";
function isClaudeMythosPreviewModel(model) {
	return [
		model.id,
		model.name,
		model.params?.canonicalModelId
	].filter((value) => typeof value === "string").some((value) => /(?:^|-)claude-mythos-preview(?=$|[^a-z0-9])/.test(value.trim().toLowerCase().replace(/[\s_.:]+/g, "-")));
}
function resolveMantleReasoning(model, options) {
	const opus5 = resolveClaudeOpus5ModelIdentity(model) !== void 0;
	const sonnet5 = resolveClaudeSonnet5ModelIdentity(model) !== void 0;
	const mythosPreview = isClaudeMythosPreviewModel(model);
	const mandatoryMythos = resolveClaudeMythos5ModelIdentity(model) !== void 0 || mythosPreview;
	const reasoning = options?.reasoning ?? (mandatoryMythos || opus5 || sonnet5 ? "high" : void 0);
	if (opus5) return reasoning === "minimal" ? "low" : reasoning;
	if (sonnet5) return reasoning === "off" || reasoning === "minimal" ? "low" : reasoning;
	if (!mandatoryMythos) return reasoning;
	if (reasoning === "off" || reasoning === "minimal") return "low";
	return mythosPreview && (reasoning === "xhigh" || reasoning === "max") ? "high" : reasoning;
}
function resolveMantleReply(model, options) {
	if (resolveClaudeOpusSonnet56ModelIdentity(model)) return {
		maxTokens: options?.maxTokens || model.maxTokens,
		thinkingEnabled: true,
		effort: resolveAnthropicThinkingEffort({
			...model,
			api: "anthropic-messages"
		}, options?.reasoning)
	};
	const reasoning = resolveMantleReasoning(model, options);
	const opus5 = resolveClaudeOpus5ModelIdentity(model) !== void 0;
	const sonnet5 = resolveClaudeSonnet5ModelIdentity(model) !== void 0;
	const mythos5 = resolveClaudeMythos5ModelIdentity(model) !== void 0;
	const nativeEffort = opus5 || sonnet5 || mythos5;
	const maxTokens = options?.maxTokens || (nativeEffort ? model.maxTokens : Math.min(model.maxTokens, 32e3));
	if (!reasoning || reasoning === "off") return {
		maxTokens,
		thinkingEnabled: false
	};
	if (nativeEffort) return {
		maxTokens,
		thinkingEnabled: true,
		effort: opus5 || sonnet5 ? reasoning === "minimal" || reasoning === "low" ? "low" : reasoning === "medium" || reasoning === "xhigh" || reasoning === "max" ? reasoning : "high" : reasoning
	};
	if (supportsClaudeAdaptiveThinking(model)) return {
		maxTokens,
		thinkingEnabled: true,
		effort: resolveAnthropicThinkingEffort(model, reasoning)
	};
	const thinkingBudgets = {
		max: 16384,
		xhigh: 16384,
		...options?.thinkingBudgets
	};
	const adjusted = adjustMaxTokensForThinking(maxTokens || 0, model.maxTokens, reasoning, {
		...thinkingBudgets,
		...reasoning === "xhigh" ? { high: thinkingBudgets.xhigh } : {}
	});
	const thinkingEnabled = adjusted.thinkingBudget >= 1024;
	return {
		maxTokens: adjusted.maxTokens,
		thinkingEnabled,
		...thinkingEnabled ? { thinkingBudgetTokens: adjusted.thinkingBudget } : {}
	};
}
function createMantleAnthropicStreamFn() {
	return (model, context, options) => {
		const messagesModel = model;
		const apiKey = options?.apiKey ?? "";
		const trimmed = model.baseUrl.replace(/\/+$/, "");
		const baseURL = trimmed.endsWith("/anthropic") ? trimmed : trimmed.endsWith("/v1") ? `${trimmed.slice(0, -3)}/anthropic` : `${trimmed}/anthropic`;
		const createClient = ({ fetch, maxRetries }) => new Anthropic({
			apiKey: null,
			authToken: apiKey,
			baseURL,
			dangerouslyAllowBrowser: true,
			defaultHeaders: {
				accept: "application/json",
				"anthropic-dangerous-direct-browser-access": "true",
				"anthropic-beta": MANTLE_ANTHROPIC_BETA,
				...model.headers,
				...options?.headers
			},
			fetch,
			maxRetries
		});
		const base = copyProviderAcceptanceObserver(options, {
			...requiresClaudeDefaultSampling(model) ? {} : { temperature: options?.temperature },
			...resolveMantleReply(model, options),
			signal: options?.signal,
			apiKey,
			cacheRetention: options?.cacheRetention,
			sessionId: options?.sessionId,
			onPayload: options?.onPayload,
			onResponse: options?.onResponse,
			maxRetryDelayMs: options?.maxRetryDelayMs,
			metadata: options?.metadata
		});
		return stream(messagesModel, context, {
			...base,
			createClient
		});
	};
}
export { resolveMantleReply as n, createMantleAnthropicStreamFn as t };
