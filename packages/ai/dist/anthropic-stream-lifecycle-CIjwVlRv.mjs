import { r as appendAssistantThinking } from "./event-stream-CDR7Sa9j.mjs";
import { a as asRecord, c as readStringField, o as isRecord, r as asOptionalObjectRecord } from "./record-coerce-zblOdUzZ.mjs";
import { A as readRequiredClaudeCodeVersion, E as mapAnthropicStopReason, F as usesClaudeStreamingRefusalContract, N as resolveAnthropicThinkingEffort, P as usesClaudeFable5MessagesContract, R as calculateCost, S as applyClaudeRequestContract, T as isUnsupportedClaudeFastModeError, U as isImageWithMediaPayload, c as projectLegacyRuntimeContextMessage, j as requiresClaudeAdaptiveThinking, k as raiseClaudeCodeVersionFloor, p as STREAM_ERROR_FALLBACK_TEXT, r as getAiTransportHost, v as readAnthropicProgressUpdateSignature, w as defaultsClaudeAdaptiveThinking, x as ANTHROPIC_CLAUDE_CODE_VERSION, y as toAnthropicProgressUpdateText } from "./host-rNTtYA72.mjs";
import { a as normalizeOptionalLowercaseString, i as normalizeNullableString } from "./string-coerce-D3Lb6m8f.mjs";
import { n as asNonNegativeFiniteNumber } from "./number-coercion-6oMkiEUS.mjs";
import { a as reconcileAnthropicToolChoice, i as projectAnthropicTools, n as normalizeAnthropicToolChoice, o as resolveOriginalAnthropicToolName, s as toClaudeCodeToolName, t as normalizeAnthropicToolCallId } from "./anthropic-tool-projection-B8bJdSf2.mjs";
import { t as createDeferredEventBuffer } from "./deferred-event-buffer-BgT1IIfq.mjs";
import { C as sanitizeTransportPayloadText, M as createToolArgumentPreviewSchedule, O as parseJsonObjectPreservingUnsafeIntegers, P as parseStreamingJson, T as transportAbortError, a as coerceTransportToolCallArguments, d as finalizeTerminalToolCallArguments, f as finalizeTransportStream, o as copyProviderAcceptanceObserver, p as iterateModelStream, r as awaitProviderLifecycleCallback, u as failTransportStream, v as notifyProviderHttpResponse } from "./transport-stream-shared-DQu35HIO.mjs";
import { t as notifyLlmRequestActivity } from "./llm-request-activity-v1liRqNt.mjs";
import { C as resolveClaudeOpus55ModelIdentity, E as resolveClaudeSonnet55ModelIdentity, N as supportsClaudeNativeXhighEffort, P as usesClaude5RequestContract, T as resolveClaudeOpusSonnet56ModelIdentity, _ as resolveClaudeFable5ModelIdentity, b as resolveClaudeModelIdentity, j as supportsClaudeInHistorySystemMessages, k as supportsClaudeAdaptiveThinking, m as requiresClaudeBetweenToolsThinking, v as resolveClaudeHaiku55ModelIdentity, w as resolveClaudeOpus5ModelIdentity } from "./src-CAe6nFaC.mjs";
import { u as estimateBase64DecodedBytes } from "./provider-error-Dd_IMKOn.mjs";
import { D as splitSystemPromptRelocatableBoundary, E as splitSystemPromptCacheBoundaryForWire, O as stripSystemPromptCacheBoundary, a as describeToolResultMediaPlaceholder, c as extractToolResultText, d as formatReplayToolResults, h as preparedRequestSuffix, k as stripSystemPromptRelocatableBoundary, l as formatReplayToolCall, s as extractToolResultBlockText, t as adjustMaxTokensForThinking, u as formatReplayToolResult, y as SYSTEM_PROMPT_RELOCATABLE_BOUNDARY } from "./simple-options-BE2zMpmG.mjs";
import { o as transformProviderMessages, t as createAssistantOutput } from "./assistant-output-Blcg61op.mjs";
import { n as resolveCacheRetention } from "./github-copilot-headers-hh__Yd9K.mjs";
import { t as sanitizeSurrogates } from "./sanitize-unicode-BLMKjmov.mjs";
import { a as resolveProviderRequestCapabilities, i as resolveProviderEndpoint } from "./host-policy-DF61Oy5o.mjs";
import { s as parsePositiveInteger } from "./transport-utils-BkUZSROv.mjs";
import { markEncodedModelRequestBody } from "./internal/model-request-body.mjs";
import { n as assertAnthropicPrewarmable, t as anthropicMessageEvents } from "./anthropic-prewarm-1ZsWA-Xo.mjs";
import { isProxy } from "node:util/types";
// packages/ai/src/providers/anthropic-auth-headers.ts
function isAnthropicOAuthApiKey(apiKey) {
	return typeof apiKey === "string" && getAiTransportHost().resolveSecretSentinel(apiKey).includes("sk-ant-oat");
}
function usesFoundryBearerAuth(model) {
	return model.provider === "microsoft-foundry" && (model.authHeader === true || Object.entries(model.headers ?? {}).some(([key, value]) => key.toLowerCase() === "authorization" && value !== null && /^bearer\s+\S+/i.test(value.trim())));
}
function omitFoundryBearerCredentialHeaders(headers) {
	if (!headers) return;
	const next = {};
	for (const [key, value] of Object.entries(headers)) {
		const lower = key.toLowerCase();
		if (lower === "authorization" || lower === "x-api-key" || lower === "api-key") continue;
		next[key] = value;
	}
	return Object.keys(next).length > 0 ? next : void 0;
}
// packages/ai/src/providers/anthropic-usage.ts
const ANTHROPIC_FAST_MODE_COST_MULTIPLIER = 2;
function applyAnthropicFastModePricing(model) {
	const scaleRates = (rates) => ({
		input: rates.input * ANTHROPIC_FAST_MODE_COST_MULTIPLIER,
		output: rates.output * ANTHROPIC_FAST_MODE_COST_MULTIPLIER,
		cacheRead: rates.cacheRead * ANTHROPIC_FAST_MODE_COST_MULTIPLIER,
		cacheWrite: rates.cacheWrite * ANTHROPIC_FAST_MODE_COST_MULTIPLIER
	});
	return {
		...model,
		cost: {
			...scaleRates(model.cost),
			...model.cost.tieredPricing ? { tieredPricing: model.cost.tieredPricing.map((tier) => ({
				...tier,
				...scaleRates(tier)
			})) } : {}
		}
	};
}
const BILLED_USAGE_KEYS = [
	"input",
	"output",
	"cacheRead",
	"cacheWrite",
	"cacheWrite1h",
	"cacheWrite5m"
];
function readAnthropicBilledUsage(usage, missingCacheTokens) {
	const writes = readAnthropicCacheWriteUsage(usage);
	return {
		input: readAnthropicUsageTokenCount(usage.input_tokens),
		output: readAnthropicUsageTokenCount(usage.output_tokens),
		cacheRead: readAnthropicUsageTokenCount(usage.cache_read_input_tokens ?? missingCacheTokens),
		cacheWrite: readAnthropicUsageTokenCount(usage.cache_creation_input_tokens ?? sumCacheWrites(writes) ?? missingCacheTokens),
		...writes
	};
}
function sumCacheWrites({ cacheWrite5m, cacheWrite1h }) {
	return cacheWrite5m !== void 0 && cacheWrite1h !== void 0 ? cacheWrite5m + cacheWrite1h : void 0;
}
function applyAnthropicBilledUsage(target, resolved) {
	for (const key of BILLED_USAGE_KEYS) {
		const value = resolved[key];
		if (value !== void 0) target[key] = value;
	}
	target.totalTokens = target.input + target.output + target.cacheRead + target.cacheWrite;
}
function readAnthropicIterationUsage(value) {
	if (!value || typeof value !== "object" || Array.isArray(value)) return;
	const { input, output, cacheRead, cacheWrite, cacheWrite1h, cacheWrite5m } = readAnthropicBilledUsage(value);
	if (input === void 0 || output === void 0 || cacheRead === void 0 || cacheWrite === void 0) return;
	return {
		input,
		output,
		cacheRead,
		cacheWrite,
		cacheWrite1h,
		cacheWrite5m
	};
}
function readAnthropicUsageTokenCount(value) {
	return asNonNegativeFiniteNumber(value);
}
function readAnthropicCacheWriteUsage(usage) {
	if (!usage.cache_creation || typeof usage.cache_creation !== "object") return {};
	const cacheCreation = usage.cache_creation;
	const cacheWrite5m = readAnthropicUsageTokenCount(cacheCreation.ephemeral_5m_input_tokens);
	const cacheWrite1h = readAnthropicUsageTokenCount(cacheCreation.ephemeral_1h_input_tokens);
	return {
		...cacheWrite5m !== void 0 ? { cacheWrite5m } : {},
		...cacheWrite1h !== void 0 ? { cacheWrite1h } : {}
	};
}
function readAnthropicPromptUsageSnapshot(usage) {
	return promptSnapshot(readAnthropicBilledUsage(usage, 0));
}
function promptSnapshot({ input, cacheRead, cacheWrite }) {
	if (input === void 0 || cacheRead === void 0 || cacheWrite === void 0) return;
	return {
		input,
		cacheRead,
		cacheWrite
	};
}
function lastIteration(usage) {
	if (usage.iterations == null) return;
	return Array.isArray(usage.iterations) ? readAnthropicIterationUsage(usage.iterations.at(-1)) ?? null : null;
}
function iterationSnapshot(iteration, inclusive = false) {
	const contextPromptTokens = (inclusive ? Math.max(0, iteration.input - iteration.cacheRead) : iteration.input) + iteration.cacheRead + iteration.cacheWrite;
	return {
		contextPromptTokens,
		totalTokens: contextPromptTokens + iteration.output
	};
}
function readLastAnthropicIterationUsage(usage) {
	const iteration = lastIteration(usage);
	if (iteration === void 0) return { state: "absent" };
	return iteration ? {
		state: "valid",
		usage: iterationSnapshot(iteration)
	} : { state: "invalid" };
}
const STREAM_COUNTERS = [
	["input", "input_tokens"],
	["output", "output_tokens"],
	["cacheRead", "cache_read_input_tokens"],
	["cacheWrite", "cache_creation_input_tokens"]
];
const streamUsage = /* @__PURE__ */ new WeakMap();
function recordStreamCounters(stream, usage) {
	for (const [key, field] of STREAM_COUNTERS) {
		if (usage[field] === void 0 || key !== "output" && usage[field] === null) continue;
		const value = readAnthropicUsageTokenCount(usage[field]);
		if (stream.context === "single" && key !== "output" && stream.measured[key] !== value) stream.context = "snapshot";
		stream.measured[key] = value ?? null;
	}
	stream.read ||= stream.measured.cacheRead != null;
}
function settleAnthropicStreamUsage(target, usage, reported, inclusive) {
	const stream = streamUsage.get(target) ?? {
		measured: {},
		read: false,
		context: "absent"
	};
	recordStreamCounters(stream, usage);
	const iteration = lastIteration(usage);
	if (iteration) {
		const { contextPromptTokens, totalTokens } = iterationSnapshot(iteration, inclusive);
		target.contextUsage = {
			state: "available",
			promptTokens: contextPromptTokens,
			totalTokens
		};
		stream.context = Array.isArray(usage.iterations) && usage.iterations.length === 1 ? iteration : "snapshot";
	} else if (iteration === null) {
		target.contextUsage = { state: "unavailable" };
		stream.context = "snapshot";
	}
	if (typeof stream.context === "object") {
		const single = stream.context;
		const { measured } = stream;
		if (STREAM_COUNTERS.some(([key]) => measured[key] !== void 0 && measured[key] !== single[key])) stream.context = "snapshot";
		else if (STREAM_COUNTERS.every(([key]) => measured[key] === single[key])) stream.context = "single";
	}
	if (stream.context === "single" && target.contextUsage?.state === "available" && reported.output !== void 0) {
		const { promptTokens, totalTokens } = target.contextUsage;
		const nextTotal = promptTokens + reported.output;
		if (nextTotal > totalTokens) target.contextUsage = {
			state: "available",
			promptTokens,
			totalTokens: nextTotal
		};
	}
	if (inclusive && stream.measured.input != null) reported.input = Math.max(0, stream.measured.input - (reported.cacheRead ?? target.cacheRead));
	if (usage.cache_creation_input_tokens == null && (reported.cacheWrite5m !== void 0 || reported.cacheWrite1h !== void 0)) reported.cacheWrite = stream.measured.cacheWrite ?? sumCacheWrites({
		cacheWrite5m: reported.cacheWrite5m ?? target.cacheWrite5m,
		cacheWrite1h: reported.cacheWrite1h ?? target.cacheWrite1h
	}) ?? reported.cacheWrite;
	applyAnthropicBilledUsage(target, reported);
	streamUsage.set(target, stream);
	if (!stream.read) target.cacheTelemetry = { state: "unavailable" };
	else if (stream.context === "absent") target.cacheTelemetry = { state: "available" };
	else delete target.cacheTelemetry;
	return stream.context !== "absent";
}
function applyAnthropicMessageStartUsage(target, reportedPayload, model) {
	const inclusive = model?.compat?.inputTokensIncludeCacheRead === true;
	const resolved = readAnthropicBilledUsage(reportedPayload, 0);
	const hasIterations = settleAnthropicStreamUsage(target, reportedPayload, resolved, inclusive);
	const promptUsage = promptSnapshot(resolved);
	const promptTokens = promptUsage ? promptUsage.input + promptUsage.cacheRead + promptUsage.cacheWrite : 0;
	if (!hasIterations && promptTokens > 0 && resolved.output !== void 0) target.contextUsage = {
		state: "available",
		promptTokens,
		totalTokens: promptTokens + target.output
	};
	return promptTokens > 0 ? promptUsage : void 0;
}
function applyAnthropicMessageDeltaUsage(target, reportedUsage, messageStartPromptUsage, model) {
	if (!reportedUsage) return;
	const inclusive = model?.compat?.inputTokensIncludeCacheRead === true;
	const reported = readAnthropicBilledUsage(reportedUsage);
	if (settleAnthropicStreamUsage(target, reportedUsage, reported, inclusive)) return;
	if (reported.output !== void 0 && (messageStartPromptUsage !== void 0 || (reported.cacheRead !== void 0 || reported.cacheWrite !== void 0) && readAnthropicPromptUsageSnapshot(reportedUsage) !== void 0)) {
		const promptTokens = target.input + target.cacheRead + target.cacheWrite;
		target.contextUsage = {
			state: "available",
			promptTokens,
			totalTokens: promptTokens + target.output
		};
	} else target.contextUsage = { state: "unavailable" };
}
// packages/ai/src/providers/anthropic-server-fallback.ts
const ANTHROPIC_SERVER_SIDE_FALLBACK_BETA = "server-side-fallback-2026-07-01";
const ANTHROPIC_SERVER_SIDE_FALLBACKS = "default";
const CLAUDE_OPUS_FALLBACK_MODEL_COST = {
	input: 5,
	output: 25,
	cacheRead: .5,
	cacheWrite: 6.25
};
const CLAUDE_OPUS_55_FALLBACK_MODEL_COST = {
	input: 4,
	output: 20,
	cacheRead: .2,
	cacheWrite: 5
};
const SONNET_5_COST = {
	input: 2,
	output: 10,
	cacheRead: .2,
	cacheWrite: 2.5
};
const SONNET_55_COST = {
	...SONNET_5_COST,
	cacheRead: .1
};
function resolveFallbackModelIdentity(modelId) {
	if (!modelId?.trim()) return null;
	const ref = { id: modelId };
	const normalized = resolveClaudeModelIdentity(ref);
	const release = resolveClaudeOpusSonnet56ModelIdentity(ref);
	if (release) return release;
	if (resolveClaudeSonnet55ModelIdentity(ref)) return "claude-sonnet-5-5";
	if (normalized === "sonnet-5" || /^claude-sonnet-5(?:-\d{8})?$/.test(normalized)) return "claude-sonnet-5";
	if (resolveClaudeOpus55ModelIdentity(ref)) return "claude-opus-5-5";
	if (resolveClaudeOpus5ModelIdentity(ref)) return "claude-opus-5";
	if (resolveClaudeFable5ModelIdentity(ref)) return "claude-fable-5";
	if (/^claude-opus-4-8(?=$|[^a-z0-9])/.test(normalized)) return "claude-opus-4-8";
	return normalized || null;
}
const fallbackRates = /* @__PURE__ */ new Map([
	["claude-sonnet-5", SONNET_5_COST],
	["claude-sonnet-5-5", SONNET_55_COST],
	["claude-sonnet-5-6", SONNET_55_COST],
	["claude-opus-4-8", CLAUDE_OPUS_FALLBACK_MODEL_COST],
	["claude-opus-5", CLAUDE_OPUS_FALLBACK_MODEL_COST],
	["claude-opus-5-5", CLAUDE_OPUS_55_FALLBACK_MODEL_COST],
	["claude-opus-5-6", CLAUDE_OPUS_55_FALLBACK_MODEL_COST]
]);
function resolveAnthropicBillingModel(model, speed) {
	return model.provider === "anthropic-vertex" && speed === "fast" ? applyAnthropicFastModePricing(model) : model;
}
function resolveAnthropicFallbackServingModelCost(params) {
	const requestedModelId = resolveFallbackModelIdentity(params.requestedModelId);
	const servingModelId = resolveFallbackModelIdentity(params.servingModelId);
	const servingCost = servingModelId ? fallbackRates.get(servingModelId) : void 0;
	if (!servingCost || servingModelId === requestedModelId) return params.requestedCost;
	const requestedCost = requestedModelId ? fallbackRates.get(requestedModelId) : void 0;
	if (requestedCost === servingCost) return params.requestedCost;
	if (!requestedCost) return servingCost;
	return {
		input: params.requestedCost.input / requestedCost.input * servingCost.input,
		output: params.requestedCost.output / requestedCost.output * servingCost.output,
		cacheRead: params.requestedCost.cacheRead / requestedCost.cacheRead * servingCost.cacheRead,
		cacheWrite: params.requestedCost.cacheWrite / requestedCost.cacheWrite * servingCost.cacheWrite
	};
}
function readBoundaryModel(value) {
	if (!value || typeof value !== "object") return null;
	const model = value.model;
	return typeof model === "string" && model.trim() ? model : null;
}
function readAnthropicFallbackBoundary(block) {
	if (!block || typeof block !== "object") return null;
	const record = block;
	if (record.type !== "fallback") return null;
	return {
		fromModel: readBoundaryModel(record.from),
		toModel: readBoundaryModel(record.to)
	};
}
function applyAnthropicFallbackBoundary(params) {
	const { output, boundary } = params;
	const survivors = output.content.filter((block) => block.type === "text");
	for (const survivor of survivors) delete survivor.textSignature;
	output.content.splice(0, output.content.length, ...survivors);
	if (boundary.toModel) output.responseModel = boundary.toModel;
	output.diagnostics = [...output.diagnostics ?? [], {
		type: "provider_fallback",
		timestamp: Date.now(),
		details: {
			provider: params.provider,
			fromModel: boundary.fromModel,
			toModel: boundary.toModel
		}
	}];
}
// packages/ai/src/providers/google-vertex-endpoint.ts
const fixedHosts = /* @__PURE__ */ new Map([
	["global", "aiplatform.googleapis.com"],
	["us", "aiplatform.us.rep.googleapis.com"],
	["eu", "aiplatform.eu.rep.googleapis.com"]
]);
const regionalSuffix = "-aiplatform.googleapis.com";
const fixedHostnames = new Set(fixedHosts.values());
function resolveGoogleVertexOrigin(region) {
	return "https://" + (fixedHosts.get(region) ?? region + regionalSuffix);
}
function matchesGoogleVertexHost(host) {
	return fixedHostnames.has(host) || host.endsWith(regionalSuffix);
}
// packages/ai/src/transports/anthropic-endpoint.ts
const DEFAULT_ANTHROPIC_BASE_URL = "https://api.anthropic.com";
function resolveAnthropicBaseUrl(baseUrl) {
	return baseUrl?.trim() || process.env.ANTHROPIC_BASE_URL?.trim() || "https://api.anthropic.com";
}
function resolveAnthropicMessagesUrl(baseUrl) {
	const normalized = resolveAnthropicBaseUrl(baseUrl).replace(/\/+$/, "");
	return normalized.endsWith("/v1") ? `${normalized}/messages` : `${normalized}/v1/messages`;
}
// packages/ai/src/transports/anthropic-payload-policy.ts
const ANTHROPIC_CACHE_CONTROL_LIMIT = 4;
const ANTHROPIC_PUBLIC = {
	provider: "anthropic",
	endpointClass: "anthropic-public",
	hostname: new URL(DEFAULT_ANTHROPIC_BASE_URL).hostname
};
const ANTHROPIC_VERTEX = {
	provider: "anthropic-vertex",
	endpointClass: "google-vertex"
};
function isDirectAnthropicModel(model, env = process.env) {
	const baseUrl = model.baseUrl?.trim() || env.ANTHROPIC_BASE_URL?.trim();
	const endpointModel = baseUrl === model.baseUrl ? model : {
		...model,
		baseUrl
	};
	const endpointClass = resolveProviderEndpoint(endpointModel).endpointClass;
	return normalizeOptionalLowercaseString(model.provider) === ANTHROPIC_PUBLIC.provider && (endpointClass === ANTHROPIC_PUBLIC.endpointClass || endpointClass === "default" && (!baseUrl || URL.parse(baseUrl)?.hostname === ANTHROPIC_PUBLIC.hostname));
}
function supportsAnthropicServerSideFallback(model) {
	return (usesClaudeFable5MessagesContract(model) || resolveClaudeOpus5ModelIdentity(model) !== void 0 || resolveClaudeSonnet55ModelIdentity(model) !== void 0 || resolveClaudeOpusSonnet56ModelIdentity(model) !== void 0) && isDirectAnthropicModel(model);
}
function isAnthropicServerToolClearingEnabled(model, apiKey) {
	const resolvedApiKey = apiKey && getAiTransportHost().resolveSecretSentinel(apiKey);
	return Boolean(resolvedApiKey?.trim()) && !isAnthropicOAuthApiKey(resolvedApiKey) && normalizeOptionalLowercaseString(model.api) === "anthropic-messages" && isDirectAnthropicModel(model);
}
function isLongTtlEligibleEndpoint(baseUrl) {
	const url = typeof baseUrl === "string" && URL.parse(baseUrl);
	return Boolean(url && (url.hostname === ANTHROPIC_PUBLIC.hostname || matchesGoogleVertexHost(url.hostname)));
}
function resolveAnthropicEphemeralCacheControl(baseUrl, cacheRetention) {
	const retention = resolveCacheRetention(cacheRetention);
	if (retention === "none") return;
	const ttl = retention === "long" && (cacheRetention === "long" || isLongTtlEligibleEndpoint(baseUrl)) ? "1h" : void 0;
	return {
		type: "ephemeral",
		...ttl ? { ttl } : {}
	};
}
function resolveAnthropicCacheOptions(model, cacheRetention) {
	const isFireworks = model.provider === "fireworks";
	const supportsLongCacheRetention = model.compat?.supportsLongCacheRetention ?? !isFireworks;
	const cacheControl = resolveAnthropicEphemeralCacheControl(resolveAnthropicBaseUrl(model.baseUrl), cacheRetention);
	return {
		cacheControl: cacheControl && !supportsLongCacheRetention ? { type: "ephemeral" } : cacheControl,
		supportsCacheControlOnTools: model.compat?.supportsCacheControlOnTools ?? !isFireworks
	};
}
function sdkRequestRoot(baseUrl) {
	return URL.parse(baseUrl.endsWith("/") ? baseUrl : baseUrl + "/")?.href;
}
function supportsProfileCacheRetention(model, client, profile) {
	const managed = profile === "transport";
	if (model.api !== "anthropic-messages" && !(managed && model.api === "openclaw-anthropic-messages-transport")) return false;
	const { endpointClass } = resolveProviderEndpoint(model);
	if (model.provider === ANTHROPIC_PUBLIC.provider) {
		if (endpointClass !== "default" && endpointClass !== ANTHROPIC_PUBLIC.endpointClass) return false;
		if (managed) return URL.parse(resolveAnthropicMessagesUrl(model.baseUrl))?.href === "https://api.anthropic.com/v1/messages";
		const baseUrl = model.baseUrl ?? process.env.ANTHROPIC_BASE_URL?.trim();
		const root = "https://api.anthropic.com/";
		return sdkRequestRoot(baseUrl || "https://api.anthropic.com") === root && (!client || (client.apiKey != null || client.authToken != null) && sdkRequestRoot(client.baseURL) === root);
	}
	if (managed || model.provider !== ANTHROPIC_VERTEX.provider || endpointClass !== "default" && endpointClass !== ANTHROPIC_VERTEX.endpointClass || !client || !("region" in client) || typeof client.region !== "string" || !/^[a-z0-9](?:[a-z0-9-]{0,50}[a-z0-9])?$/.test(client.region)) return false;
	const origin = resolveGoogleVertexOrigin(client.region);
	const modelUrl = URL.parse(model.baseUrl)?.href.replace(/\/+$/, "");
	const target = sdkRequestRoot(client.baseURL);
	return (modelUrl === origin || modelUrl === origin + "/v1") && target === origin + "/v1/";
}
function resolveAnthropicRequestCache(model, options, profile) {
	const fallback = options?.cacheRetentionDefault;
	return resolveAnthropicCacheOptions(model, options?.cacheRetention === void 0 && fallback !== void 0 && supportsProfileCacheRetention(model, options?.client, profile) ? resolveCacheRetention(void 0, fallback) : options?.cacheRetention);
}
const normalizedSystemBlocks = /* @__PURE__ */ new WeakMap();
const sessionSharedSystemBlocks = /* @__PURE__ */ new WeakSet();
function buildAnthropicSystemBlocks(systemPrompt, isOAuthToken, cacheControl, claudeCodeVersion = ANTHROPIC_CLAUDE_CODE_VERSION, preparedSystemPrompt) {
	const revision = preparedSystemPrompt?.text === systemPrompt ? preparedSystemPrompt : void 0;
	const policy = cacheControl ? cacheControl.ttl ?? "default" : "none";
	let variants = revision && normalizedSystemBlocks.get(revision);
	let blocks = variants?.get(policy);
	if (!blocks) {
		blocks = systemPrompt ? [{
			type: "text",
			text: sanitizeSurrogates(systemPrompt)
		}] : [];
		normalizeAnthropicSystemBlocks(blocks, revision && cacheControl ? { ...cacheControl } : cacheControl);
		if (systemPrompt && blocks.length === 0) blocks.push({
			type: "text",
			text: ""
		});
		if (revision) {
			variants ??= /* @__PURE__ */ new Map();
			variants.set(policy, blocks);
			normalizedSystemBlocks.set(revision, variants);
		}
	}
	if (revision) blocks = blocks.map((block) => {
		const editable = {
			...block,
			...block.cache_control ? { cache_control: { ...block.cache_control } } : {}
		};
		if (sessionSharedSystemBlocks.has(block)) sessionSharedSystemBlocks.add(editable);
		return editable;
	});
	if (isOAuthToken) {
		const identityCacheControl = blocks.some((block) => block.cache_control) ? void 0 : cacheControl;
		blocks.unshift({
			type: "text",
			text: `x-anthropic-billing-header: cc_version=${claudeCodeVersion}; cc_entrypoint=sdk-cli;`
		}, {
			type: "text",
			text: "You are Claude Code, Anthropic's official CLI for Claude.",
			...identityCacheControl ? { cache_control: identityCacheControl } : {}
		});
	}
	return blocks.length > 0 ? blocks : void 0;
}
function applyAnthropicRequestCacheControl(payload, cacheControl, supportsCacheControlOnTools, cacheBreakpointOptOutMessageIndexes = /* @__PURE__ */ new Set()) {
	if (!cacheControl) return;
	if (supportsCacheControlOnTools && Array.isArray(payload.tools)) {
		const lastTool = payload.tools.at(-1);
		if (isRecord(lastTool)) lastTool.cache_control = cacheControl;
	}
	const messages = payload.messages;
	let usedMarkers = countAnthropicCacheControlMarkers(payload.system) + countAnthropicCacheControlMarkers(payload.tools);
	if (Array.isArray(messages) && !messages.some((message) => isRecord(message) && message.role === "assistant") && Array.isArray(payload.system)) {
		for (const block of payload.system) if (usedMarkers < 3 && isRecord(block) && sessionSharedSystemBlocks.has(block) && block.cache_control === void 0) {
			block.cache_control = cacheControl;
			usedMarkers++;
		}
	}
	const markerLimit = ANTHROPIC_CACHE_CONTROL_LIMIT - usedMarkers;
	if (!Array.isArray(messages) || messages.length === 0 || markerLimit <= 0) return;
	let stableEnd = messages.length;
	for (const index of cacheBreakpointOptOutMessageIndexes) stableEnd = Math.min(stableEnd, index);
	let marked = 0;
	for (let i = stableEnd - 1; i >= 0 && marked < Math.min(markerLimit, 2); i--) {
		const record = messages[i];
		if (!isRecord(record) || record.role !== "user") continue;
		const content = record.content;
		const blocks = typeof content === "string" ? [{
			type: "text",
			text: content
		}] : content;
		if (!Array.isArray(blocks)) continue;
		for (let j = blocks.length - 1; j >= 0; j--) {
			const blockRecord = blocks[j];
			if (!isRecord(blockRecord)) continue;
			if (blockRecord.type === "text" || blockRecord.type === "image" || blockRecord.type === "tool_result") {
				if (Object.isFrozen(record) || Object.isFrozen(blocks) || Object.isFrozen(blockRecord)) {
					const markedBlocks = blocks.slice();
					markedBlocks[j] = {
						...blockRecord,
						cache_control: cacheControl
					};
					messages[i] = {
						...record,
						content: markedBlocks
					};
				} else {
					blockRecord.cache_control = cacheControl;
					if (typeof content === "string") record.content = blocks;
				}
				marked++;
				break;
			}
		}
	}
}
function normalizeAnthropicSystemBlocks(system, cacheControl) {
	if (!Array.isArray(system)) return;
	const normalizedBlocks = [];
	for (const block of system) {
		if (!block || typeof block !== "object") {
			normalizedBlocks.push(block);
			continue;
		}
		const record = block;
		const blockText = record.text;
		if (record.type !== "text" || typeof blockText !== "string") {
			normalizedBlocks.push(block);
			continue;
		}
		if (!cacheControl) {
			record.text = stripSystemPromptCacheBoundary(blockText);
			continue;
		}
		record.text = stripSystemPromptRelocatableBoundary(blockText);
		const split = splitSystemPromptCacheBoundaryForWire(blockText);
		if (!split) {
			if (record.cache_control === void 0 && !sessionSharedSystemBlocks.has(record)) record.cache_control = cacheControl;
			normalizedBlocks.push(record);
			continue;
		}
		const { cache_control: existingCacheControl, ...rest } = record;
		const stablePrefix = stripSystemPromptRelocatableBoundary(split.stablePrefix);
		if (stablePrefix) normalizedBlocks.push({
			...rest,
			text: stablePrefix,
			cache_control: existingCacheControl ?? cacheControl
		});
		const runtimeFactsStart = splitSystemPromptRelocatableBoundary(split.dynamicSuffix) ? split.dynamicSuffix.indexOf(SYSTEM_PROMPT_RELOCATABLE_BOUNDARY) : -1;
		const sessionShared = runtimeFactsStart > 0 ? split.dynamicSuffix.slice(0, runtimeFactsStart) : "";
		const sessionOwned = stripSystemPromptRelocatableBoundary(sessionShared.trim() ? split.dynamicSuffix.slice(runtimeFactsStart) : split.dynamicSuffix);
		const dynamicSuffix = stripSystemPromptRelocatableBoundary(split.dynamicSuffix);
		if (sessionShared.trim() && sessionOwned) {
			const sharedBlock = {
				...rest,
				text: sessionShared
			};
			sessionSharedSystemBlocks.add(sharedBlock);
			normalizedBlocks.push(sharedBlock, {
				...rest,
				text: sessionOwned
			});
		} else if (dynamicSuffix) normalizedBlocks.push({
			...rest,
			text: dynamicSuffix
		});
	}
	if (cacheControl) system.splice(0, system.length, ...normalizedBlocks);
}
function countAnthropicCacheControlMarkers(blocks) {
	if (!Array.isArray(blocks)) return 0;
	let count = 0;
	for (const block of blocks) if (block && typeof block === "object" && "cache_control" in block) count += 1;
	return count;
}
/** @deprecated Anthropic-family provider payload helper; do not use from third-party plugins. */
function resolveAnthropicPayloadPolicy(input, model) {
	return {
		allowsServiceTier: resolveProviderRequestCapabilities({
			provider: input.provider,
			api: input.api,
			baseUrl: input.baseUrl,
			capability: "llm",
			transport: "stream"
		}, model).allowsAnthropicServiceTier,
		cacheControl: input.enableCacheControl === true ? resolveAnthropicEphemeralCacheControl(input.baseUrl, input.cacheRetention) : void 0,
		serviceTier: input.serviceTier,
		...input.cacheTtlPruning && normalizeOptionalLowercaseString(input.api) === "anthropic-messages" && isDirectAnthropicModel(input) ? { toolClearing: {
			trigger: Math.max(5e4, Math.floor((parsePositiveInteger(input.contextWindow) ?? 0) * .3)),
			clearAtLeast: Math.max(12500, Math.floor((parsePositiveInteger(input.contextWindow) ?? 0) * .05)),
			tools: input.cacheTtlPruning.tools
		} } : {}
	};
}
function resolveToolClearingExclusions(payload, filter) {
	const compile = (patterns) => (patterns ?? []).map((pattern) => pattern.trim().toLowerCase()).filter(Boolean).map((pattern) => new RegExp(`^${pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replaceAll("\\*", ".*")}$`));
	const allow = compile(filter?.allow);
	const deny = compile(filter?.deny);
	if (allow.length === 0 && deny.length === 0) return [];
	const excluded = new Set(filter?.deny?.map((name) => name.trim()).filter((name) => name && !name.includes("*")));
	const candidates = /* @__PURE__ */ new Set();
	for (const tool of Array.isArray(payload.tools) ? payload.tools : []) if (isRecord(tool) && typeof tool.name === "string") candidates.add(tool.name);
	for (const message of Array.isArray(payload.messages) ? payload.messages : []) {
		if (!isRecord(message) || !Array.isArray(message.content)) continue;
		for (const block of message.content) if (isRecord(block) && block.type === "tool_use" && typeof block.name === "string") candidates.add(block.name);
	}
	for (const toolName of candidates) {
		const name = toolName.trim().toLowerCase();
		if (deny.some((pattern) => pattern.test(name)) || allow.length > 0 && !allow.some((pattern) => pattern.test(name))) excluded.add(toolName);
	}
	return [...excluded].toSorted();
}
function applyAnthropicContextManagementEdits(payload, policy) {
	if (payload.context_management !== void 0) return;
	const edits = [];
	if (policy.toolClearing) edits.push({
		type: "clear_tool_uses_20250919",
		trigger: {
			type: "input_tokens",
			value: policy.toolClearing.trigger
		},
		keep: {
			type: "tool_uses",
			value: 3
		},
		clear_at_least: {
			type: "input_tokens",
			value: policy.toolClearing.clearAtLeast
		},
		exclude_tools: resolveToolClearingExclusions(payload, policy.toolClearing.tools),
		clear_tool_inputs: false
	});
	if (edits.length > 0) payload.context_management = { edits };
}
function applyAnthropicContextManagementToRequest(payload, model, options, directApiKeyBetaHeader) {
	if (directApiKeyBetaHeader === void 0 || !options?.cacheTtlPruning) return;
	applyAnthropicContextManagementEdits(payload, resolveAnthropicPayloadPolicy({
		...model,
		api: "anthropic-messages",
		cacheTtlPruning: options?.cacheTtlPruning
	}));
}
function resolveAnthropicRequestBetaHeader(payload, directApiKeyBetaHeader) {
	if (directApiKeyBetaHeader === void 0) return directApiKeyBetaHeader;
	const edits = isRecord(payload.context_management) ? payload.context_management.edits : void 0;
	const betas = new Set(directApiKeyBetaHeader.split(",").map((beta) => beta.trim()).filter(Boolean));
	if (payload.fallbacks === "default") betas.add(ANTHROPIC_SERVER_SIDE_FALLBACK_BETA);
	for (const edit of Array.isArray(edits) ? edits : []) {
		if (!isRecord(edit)) continue;
		if (edit.type === "clear_tool_uses_20250919") betas.add("context-management-2025-06-27");
	}
	return [...betas].join(",");
}
function logAnthropicContextEdits(event) {
	if (!isRecord(event) || !isRecord(event.context_management)) return;
	const edits = event.context_management.applied_edits;
	let clearedTools = 0;
	let clearedTokens = 0;
	for (const edit of Array.isArray(edits) ? edits : []) {
		if (!isRecord(edit) || edit.type !== "clear_tool_uses_20250919" || typeof edit.cleared_tool_uses !== "number" || !Number.isSafeInteger(edit.cleared_tool_uses) || edit.cleared_tool_uses < 0 || typeof edit.cleared_input_tokens !== "number" || !Number.isSafeInteger(edit.cleared_input_tokens) || edit.cleared_input_tokens < 0) continue;
		clearedTools = Math.min(Number.MAX_SAFE_INTEGER, clearedTools + edit.cleared_tool_uses);
		clearedTokens = Math.min(Number.MAX_SAFE_INTEGER, clearedTokens + edit.cleared_input_tokens);
	}
	if (clearedTools > 0 || clearedTokens > 0) getAiTransportHost().logInfo("anthropic", `server-side context edit: cleared ${clearedTools} tool results (${clearedTokens} input tokens)`);
}
/** @deprecated Anthropic-family provider payload helper; do not use from third-party plugins. */
function applyAnthropicPayloadPolicyToParams(payloadObj, policy, cacheBreakpointOptOutMessageIndexes) {
	if (policy.allowsServiceTier && policy.serviceTier !== void 0 && payloadObj.service_tier === void 0) payloadObj.service_tier = policy.serviceTier;
	normalizeAnthropicSystemBlocks(payloadObj.system, policy.cacheControl);
	applyAnthropicContextManagementEdits(payloadObj, policy);
	applyAnthropicRequestCacheControl(payloadObj, policy.cacheControl, false, cacheBreakpointOptOutMessageIndexes);
}
/** @deprecated Anthropic-family provider payload helper; do not use from third-party plugins. */
function applyAnthropicEphemeralCacheControlMarkers(payloadObj, cacheControl = { type: "ephemeral" }) {
	const messages = payloadObj.messages;
	if (!Array.isArray(messages)) return;
	for (const message of messages) {
		if (message.role === "system" || message.role === "developer") {
			if (!cacheControl) continue;
			if (typeof message.content === "string") {
				message.content = [{
					type: "text",
					text: message.content,
					cache_control: cacheControl
				}];
				continue;
			}
			if (Array.isArray(message.content) && message.content.length > 0) {
				const last = message.content[message.content.length - 1];
				if (last && typeof last === "object") {
					const record = last;
					if (record.type !== "thinking" && record.type !== "redacted_thinking") record.cache_control = cacheControl;
				}
			}
			continue;
		}
		if (message.role === "assistant" && Array.isArray(message.content)) for (const block of message.content) {
			if (!block || typeof block !== "object") continue;
			const record = block;
			if (record.type === "thinking" || record.type === "redacted_thinking") delete record.cache_control;
		}
	}
}
// packages/ai/src/providers/anthropic-refusal.ts
function applyAnthropicRefusal(output, stopDetails, provider) {
	const record = asOptionalObjectRecord(stopDetails);
	const details = {
		category: normalizeNullableString(record?.category),
		explanation: normalizeNullableString(record?.explanation)
	};
	const category = details.category ? ` (category: ${details.category})` : "";
	const explanation = details.explanation ? `: ${details.explanation}` : ".";
	output.stopReason = "error";
	output.errorMessage = `Anthropic refusal${category}${explanation}`;
	output.diagnostics = [...output.diagnostics ?? [], {
		type: "provider_refusal",
		timestamp: Date.now(),
		details: {
			provider,
			category: details.category,
			explanation: details.explanation
		}
	}];
}
// packages/ai/src/providers/anthropic-thinking-replay.ts
const ANTHROPIC_OMITTED_REASONING_TEXT = "[assistant reasoning omitted]";
function applyAnthropicThinkingBindingControls(params, directApiKeyBetaHeader) {
	if (directApiKeyBetaHeader === void 0 || !isRecord(params.thinking) || params.thinking.type !== "adaptive") return;
	params.thinking.block_binding = { prefix_mismatch_behavior: "drop_block" };
	const betas = directApiKeyBetaHeader.split(",").map((beta) => beta.trim()).filter(Boolean);
	return { "anthropic-beta": [.../* @__PURE__ */ new Set([...betas, "thinking-binding-controls-2026-08-01"])].join(",") };
}
function readAnthropicInputTransformations(event) {
	if (!isRecord(event) || event.type !== "message_start" && event.type !== "message_delta") return;
	const transformations = (isRecord(event.message) ? event.message : void 0)?.input_transformations ?? event.input_transformations;
	return Array.isArray(transformations) ? transformations : void 0;
}
function logAnthropicThinkingDrops(transformations) {
	const drops = transformations?.filter((entry) => isRecord(entry) && entry.type === "thinking_dropped" && typeof entry.reason === "string" && /^(?:prefix|model|organization|end_user)_binding_mismatch$/.test(entry.reason) && typeof entry.path === "string" && /^messages\.\d{1,10}\.content\.\d{1,10}$/.test(entry.path));
	if (!drops?.length) return;
	const paths = drops.slice(0, 5).map(({ reason, path }) => `${reason} at ${path}`);
	getAiTransportHost().logWarn("anthropic", `replayed thinking dropped: ${drops.length} block(s) (${paths.join(", ")}${drops.length > 5 ? ", …" : ""})`);
}
function findActiveAnthropicToolTurnAssistantIndex(messages) {
	const toolResultIds = /* @__PURE__ */ new Set();
	let index = messages.length - 1;
	while (index >= 0) {
		const message = asOptionalObjectRecord(messages[index]);
		if (message?.role === "user" && isRecord(message.operatorMessage)) {
			index -= 1;
			continue;
		}
		if (message?.role !== "toolResult") break;
		if (typeof message.toolCallId === "string") toolResultIds.add(message.toolCallId);
		index -= 1;
	}
	if (toolResultIds.size === 0) return -1;
	const assistant = asOptionalObjectRecord(messages[index]);
	if (assistant?.role !== "assistant" || !Array.isArray(assistant.content)) return -1;
	const toolCallIds = /* @__PURE__ */ new Set();
	for (const block of assistant.content) {
		const record = asOptionalObjectRecord(block);
		if (!record) continue;
		if ((record.type === "toolCall" || record.type === "tool_use" || record.type === "function_call") && typeof record.id === "string") toolCallIds.add(record.id);
	}
	return [...toolResultIds].every((toolCallId) => toolCallIds.has(toolCallId)) ? index : -1;
}
// packages/ai/src/internal/anthropic-inline-images.ts
const ANTHROPIC_IMAGE_MEDIA_TYPE_SET = /* @__PURE__ */ new Set([
	"image/jpeg",
	"image/png",
	"image/gif",
	"image/webp"
]);
const ANTHROPIC_INLINE_IMAGES_DECODE_SAFETY_BYTES = 67108864;
function createAnthropicInlineImageBudget() {
	return { totalBytes: 0 };
}
function resolveAnthropicImageMediaType(value) {
	if (ANTHROPIC_IMAGE_MEDIA_TYPE_SET.has(value)) return value;
	throw new Error(`Unsupported Anthropic image media type after normalization: ${value}`);
}
function measureInlineImagesWithinBudget(content, budget) {
	const bytes = content.reduce((total, block) => block.type === "image" ? total + estimateBase64DecodedBytes(block.data) : total, 0);
	if (budget.totalBytes + bytes > ANTHROPIC_INLINE_IMAGES_DECODE_SAFETY_BYTES) throw new Error("Anthropic inline images exceed the 64 MB aggregate decoded safety limit.");
	return bytes;
}
async function normalizeAnthropicInlineContent(content, budget) {
	if (!content.some((block) => block.type === "image")) return content.filter((block) => block.type === "text");
	const normalized = [];
	for (const block of content) {
		if (block.type !== "image") {
			normalized.push(block);
			continue;
		}
		const normalizedBlocks = await getAiTransportHost().normalizeAnthropicInlineContentBlocks([block]);
		budget.totalBytes += measureInlineImagesWithinBudget(normalizedBlocks, budget);
		normalized.push(...normalizedBlocks);
	}
	return normalized;
}
// packages/ai/src/transports/anthropic-request-body.ts
const fragments = /* @__PURE__ */ new WeakMap();
const encoder = new TextEncoder();
function encodeMessageFragment(message, source) {
	let fragment = source ? fragments.get(source) : void 0;
	if (!fragment) {
		fragment = encoder.encode("," + JSON.stringify(message));
		if (source) fragments.set(source, fragment);
	}
	return fragment;
}
function copyPlainData(value, retainFrozen = false, copies = /* @__PURE__ */ new Map()) {
	if (!value || typeof value !== "object") return value;
	if (retainFrozen && getAiTransportHost().immutableData?.isDeeplyFrozenPlainData(value)) return value;
	if (copies.has(value)) return copies.get(value);
	const copy = Array.isArray(value) ? [] : { ...value };
	if (Array.isArray(value)) Reflect.set(copy, "length", value.length);
	if (Object.getPrototypeOf(value) === null) Object.setPrototypeOf(copy, null);
	copies.set(value, copy);
	for (const key of Reflect.ownKeys(value)) {
		if (Array.isArray(value) && key === "length") continue;
		const child = copyPlainData(Reflect.get(value, key), retainFrozen, copies);
		if (Object.hasOwn(copy, key) || key !== "__proto__" && Object.prototype.propertyIsEnumerable.call(value, key)) Reflect.set(copy, key, child);
		else Object.defineProperty(copy, key, {
			value: child,
			enumerable: Object.prototype.propertyIsEnumerable.call(value, key),
			writable: true,
			configurable: true
		});
	}
	return copy;
}
function samePlainData(left, right, seen = /* @__PURE__ */ new Map()) {
	if (Object.is(left, right)) return true;
	if (!left || !right || typeof left !== "object" || typeof right !== "object") return false;
	if (isProxy(right) || Object.getPrototypeOf(left) !== Object.getPrototypeOf(right)) return false;
	if (seen.has(left)) return seen.get(left) === right;
	seen.set(left, right);
	const keys = Reflect.ownKeys(left);
	const otherKeys = Reflect.ownKeys(right);
	if (keys.length !== otherKeys.length || Array.isArray(left) && left.length !== Reflect.get(right, "length")) return false;
	let index = 0;
	for (const key of keys) {
		const descriptor = Object.getOwnPropertyDescriptor(right, key);
		if (key !== otherKeys[index++] || descriptor === void 0 || !("value" in descriptor) || Object.prototype.propertyIsEnumerable.call(left, key) !== descriptor.enumerable || !samePlainData(Reflect.get(left, key), descriptor.value, seen)) return false;
	}
	return true;
}
async function applyAnthropicPayloadHook(params, model, options) {
	if (!options?.onPayload) return { params };
	const immutable = getAiTransportHost().immutableData;
	const plain = immutable?.isPlainData;
	const snapshot = plain?.(params) ? copyPlainData(params.messages, true) : void 0;
	const editable = snapshot ? copyPlainData(params) : {
		...params,
		messages: params.messages.map((message) => plain?.(message) ? copyPlainData(message) : message)
	};
	const replacement = await awaitProviderLifecycleCallback(() => options.onPayload?.(editable, model), options.signal);
	let unchanged = false;
	if ((replacement === void 0 || replacement === editable) && snapshot !== void 0) {
		const { messages, ...envelope } = Object.getOwnPropertyDescriptors(editable);
		unchanged = messages !== void 0 && "value" in messages && samePlainData(snapshot, messages.value) && plain?.(Object.create(Object.getPrototypeOf(editable), envelope)) === true;
		if (unchanged && !("toJSON" in Object.prototype) && !("toJSON" in Array.prototype)) for (let index = 0; index < snapshot.length; index++) {
			const source = snapshot[index];
			if (immutable?.isDeeplyFrozenPlainData(source)) encodeMessageFragment(editable.messages[index], source);
		}
	}
	return {
		params: replacement === void 0 ? editable : replacement,
		messageSources: unchanged ? snapshot : null
	};
}
function serializeAnthropicRequestBody(payload, messageSources) {
	const immutable = getAiTransportHost().immutableData;
	if (messageSources === null || !immutable?.isPlainData || messageSources === void 0 && !immutable.isPlainData(payload) || "toJSON" in Object.prototype || "toJSON" in Array.prototype || !Array.isArray(payload.messages)) return JSON.stringify(payload);
	const messages = messageSources ?? payload.messages;
	const parts = [];
	let envelope = "{";
	let separator = "";
	for (const key of Object.keys(payload)) {
		const value = Reflect.get(payload, key);
		if (key === "messages") {
			parts.push(encoder.encode(`${envelope}${separator}"messages":[`));
			envelope = "]";
			for (let index = 0; index < messages.length; index++) {
				const message = messages[index];
				const fragment = encodeMessageFragment(message, message !== null && typeof message === "object" && immutable.isDeeplyFrozenPlainData(message) ? message : void 0);
				parts.push(index === 0 ? fragment.subarray(1) : fragment);
			}
		} else {
			const json = JSON.stringify(value);
			if (json === void 0) continue;
			envelope += `${separator}${JSON.stringify(key)}:${json}`;
		}
		separator = ",";
	}
	parts.push(encoder.encode(`${envelope}}`));
	const body = new Uint8Array(parts.reduce((size, part) => size + part.byteLength, 0));
	let offset = 0;
	for (const part of parts) {
		body.set(part, offset);
		offset += part.byteLength;
	}
	markEncodedModelRequestBody(body, payload.stream === true);
	return body;
}
// packages/ai/src/transports/anthropic-transport-options.ts
const ANTHROPIC_MESSAGES_DEFAULT_MAX_TOKENS = 4096;
const ANTHROPIC_MESSAGES_FALLBACK_CONTEXT_DIVISOR = 4;
function resolvePositiveAnthropicTokenLimit(value) {
	if (typeof value !== "number" || !Number.isFinite(value)) return;
	const floored = Math.floor(value);
	return floored > 0 ? floored : void 0;
}
function resolveAnthropicMessagesMaxTokens(params) {
	const requested = resolvePositiveAnthropicTokenLimit(params.requestedMaxTokens);
	if (requested !== void 0) return requested;
	const modelMax = resolvePositiveAnthropicTokenLimit(params.modelMaxTokens);
	if (modelMax !== void 0) return params.useModelDefault ? modelMax : Math.min(modelMax, 32e3);
	if (params.modelMaxTokens !== void 0) return;
	const contextWindow = resolvePositiveAnthropicTokenLimit(params.modelContextWindow);
	return contextWindow === void 0 ? ANTHROPIC_MESSAGES_DEFAULT_MAX_TOKENS : Math.max(1, Math.min(ANTHROPIC_MESSAGES_DEFAULT_MAX_TOKENS, Math.floor(contextWindow / ANTHROPIC_MESSAGES_FALLBACK_CONTEXT_DIVISOR)));
}
function resolveAnthropicTransportOptions(model, options, apiKey) {
	const baseMaxTokens = resolveAnthropicMessagesMaxTokens({
		modelContextWindow: model.contextWindow,
		modelMaxTokens: model.maxTokens,
		requestedMaxTokens: options?.maxTokens,
		useModelDefault: usesClaude5RequestContract(model)
	});
	if (baseMaxTokens === void 0) throw new Error(`Anthropic Messages transport requires a positive maxTokens value for ${model.provider}/${model.id}`);
	const resolved = copyProviderAcceptanceObserver(options, {
		temperature: options?.temperature,
		stop: options?.stop,
		maxTokens: baseMaxTokens,
		signal: options?.signal,
		apiKey,
		cacheRetention: options?.cacheRetention,
		...options?.cacheRetentionDefault !== void 0 ? { cacheRetentionDefault: options.cacheRetentionDefault } : {},
		...options?.cachePrewarm ? { cachePrewarm: true } : {},
		sessionId: options?.sessionId,
		headers: options?.headers,
		onPayload: options?.onPayload,
		onResponse: options?.onResponse,
		metadata: options?.metadata,
		interleavedThinking: options?.interleavedThinking,
		toolChoice: options?.toolChoice,
		thinkingBudgets: options?.thinkingBudgets,
		thinkingDisplay: options?.thinkingDisplay,
		reasoning: options?.reasoning,
		cacheTtlPruning: options?.cacheTtlPruning,
		onClaudeCodeVersionRequired: options?.onClaudeCodeVersionRequired,
		onFastModeUnsupported: options?.onFastModeUnsupported,
		...options?.authProfileId ? { authProfileId: options.authProfileId } : {}
	});
	resolved.reasoning = applyAnthropicThinkingOptions(model, resolved, options, "transport");
	return resolved;
}
function applyAnthropicThinkingOptions(model, resolved, options, profile) {
	const managed = profile === "transport";
	const reasoning = options?.reasoning === "off" && requiresClaudeAdaptiveThinking(model) ? "low" : options?.reasoning;
	if (reasoning === "off") {
		resolved.thinkingEnabled = false;
		return reasoning;
	}
	if (!reasoning || supportsClaudeAdaptiveThinking(model)) {
		resolved.thinkingEnabled = Boolean(reasoning) || defaultsClaudeAdaptiveThinking(model);
		if (resolved.thinkingEnabled) resolved.effort = resolveAnthropicThinkingEffort(model, reasoning);
		return reasoning;
	}
	const adjusted = adjustMaxTokensForThinking(resolved.maxTokens, (managed ? resolvePositiveAnthropicTokenLimit(model.maxTokens) : model.maxTokens) ?? resolved.maxTokens, managed && reasoning === "max" ? "high" : reasoning, options?.thinkingBudgets);
	const thinkingEnabled = adjusted.thinkingBudget >= 1024;
	if (managed || thinkingEnabled) resolved.maxTokens = adjusted.maxTokens;
	resolved.thinkingEnabled = thinkingEnabled;
	resolved.thinkingBudgetTokens = thinkingEnabled ? adjusted.thinkingBudget : void 0;
	return reasoning;
}
function resolveCompletionTokenReservation(model, maxTokens, reasoning) {
	if (!reasoning || reasoning === "off" || model.api !== "anthropic-messages" && model.api !== "bedrock-converse-stream") return maxTokens;
	return adjustMaxTokensForThinking(maxTokens, resolvePositiveAnthropicTokenLimit(model.maxTokens) ?? Number.POSITIVE_INFINITY, reasoning).maxTokens;
}
// packages/ai/src/transports/anthropic-messages.ts
const anthropicMessageProjections = /* @__PURE__ */ new WeakMap();
const NON_VISION_USER_IMAGE_PLACEHOLDER = "(image omitted: model does not support images)";
async function convertContentBlocks(content, model, imageBudget, profile, isError) {
	const mediaPlaceholder = describeToolResultMediaPlaceholder(content);
	if (!((profile === "provider" || model.input.includes("image")) && content.some(isImageWithMediaPayload))) {
		const text = extractToolResultText(content);
		return { content: text.trim() ? text : mediaPlaceholder ?? (profile === "transport" ? "(no output)" : isError ? "[tool error with no output]" : "") };
	}
	const blocks = [];
	const deferredImages = [];
	for (const block of content) {
		if (!asOptionalObjectRecord(block)) continue;
		const blockText = extractToolResultBlockText(block);
		if (blockText && (!isError || blockText.trim())) blocks.push({
			type: "text",
			text: blockText
		});
		if (!isImageWithMediaPayload(block)) continue;
		const [normalizedImage] = await normalizeAnthropicInlineContent([typeof block.mimeType === "string" ? block : {
			...block,
			mimeType: profile === "provider" ? "image/jpeg" : "image/png"
		}], imageBudget);
		if (normalizedImage?.type !== "image") continue;
		const image = {
			type: "image",
			source: {
				type: "base64",
				media_type: resolveAnthropicImageMediaType(normalizedImage.mimeType),
				data: normalizedImage.data
			}
		};
		if (isError) {
			deferredImages.push(image);
			blocks.push({
				type: "text",
				text: "(image attached after the tool results)"
			});
		} else blocks.push(image);
	}
	if (!blocks.some((block) => block.type === "text")) blocks.unshift({
		type: "text",
		text: mediaPlaceholder ?? "(see attached image)"
	});
	return {
		content: blocks,
		deferredImages
	};
}
async function buildAnthropicRequest(model, context, options, profile, isOAuthToken, serverSideFallback, claudeCodeVersion) {
	const managed = profile === "transport";
	const maxTokens = managed ? resolveAnthropicMessagesMaxTokens({
		modelContextWindow: model.contextWindow,
		modelMaxTokens: model.maxTokens,
		requestedMaxTokens: options?.maxTokens
	}) : options?.maxTokens ?? model.maxTokens;
	if (managed && maxTokens === void 0) throw new Error(`Anthropic Messages transport requires a positive maxTokens value for ${model.provider}/${model.id}`);
	const { cacheControl, supportsCacheControlOnTools } = resolveAnthropicRequestCache(model, options, profile);
	const system = buildAnthropicSystemBlocks(context.systemPrompt, isOAuthToken, cacheControl, claudeCodeVersion, context.preparedSystemPrompt);
	let toolProjection;
	let eagerToolInputStreaming = false;
	const supportsTools = model.compat?.supportsTools !== false;
	if (supportsTools && context.tools) {
		const tools = context.tools;
		eagerToolInputStreaming = !managed && (model.compat?.supportsEagerToolInputStreaming ?? model.provider !== "fireworks");
		toolProjection = projectAnthropicTools(tools, (name) => isOAuthToken ? toClaudeCodeToolName(name) : name);
	}
	const cacheBreakpointOptOutMessageIndexes = /* @__PURE__ */ new Set();
	const transformed = managed ? getAiTransportHost().transformTransportMessages(context.messages, model, normalizeAnthropicToolCallId, { preserveUnframedToolResults: preparedRequestSuffix.has(context) }) : transformProviderMessages(context.messages, model, normalizeAnthropicToolCallId);
	const allowReasoningContentReplay = managed && resolveProviderEndpoint(model).endpointClass === "xiaomi-native";
	const allowEmptySignature = model.compat?.allowEmptySignature;
	const replayThinkingEnabled = requiresClaudeAdaptiveThinking(model) || options?.thinkingEnabled === true;
	const messages = [];
	const appendMessage = (message) => {
		if (message.role === "system" && (!messages.length || messages.at(-1)?.role === "assistant")) messages.push({
			role: "user",
			content: "."
		});
		if (message.role === "user" && messages.at(-1)?.role === "system") messages.push({
			role: "assistant",
			content: [{
				type: "text",
				text: STREAM_ERROR_FALLBACK_TEXT
			}]
		});
		messages.push(message);
	};
	const inHistorySystemUpdates = !isOAuthToken && isDirectAnthropicModel(model) && supportsClaudeInHistorySystemMessages(model);
	const imageBudget = createAnthropicInlineImageBudget();
	const activeToolTurnAssistantIndex = !supportsTools || replayThinkingEnabled ? -1 : findActiveAnthropicToolTurnAssistantIndex(transformed);
	const convertMessage = async (msg, i, end) => {
		if (msg.role === "user") {
			const projected = projectLegacyRuntimeContextMessage(msg);
			const operatorMessage = inHistorySystemUpdates ? projected.operatorMessage : void 0;
			const sourceContent = projected.content;
			let content;
			if (typeof sourceContent === "string") {
				if (sourceContent.trim().length === 0) return;
				content = sanitizeTransportPayloadText(sourceContent);
			} else {
				content = (!managed || model.input.includes("image") ? await normalizeAnthropicInlineContent(sourceContent, imageBudget) : sourceContent.map((item) => item.type === "image" ? {
					type: "text",
					text: NON_VISION_USER_IMAGE_PLACEHOLDER
				} : item)).map((item) => item.type === "text" ? {
					type: "text",
					text: sanitizeTransportPayloadText(item.text)
				} : {
					type: "image",
					source: {
						type: "base64",
						media_type: resolveAnthropicImageMediaType(item.mimeType),
						data: item.data
					}
				}).filter((block) => block.type === "text" ? block.text.trim().length > 0 : !managed || model.input.includes("image"));
				if (content.length === 0) return;
			}
			return {
				role: operatorMessage ? "system" : "user",
				content: operatorMessage ? typeof content === "string" ? [{
					type: "text",
					text: content
				}] : content.filter((block) => block.type === "text") : content
			};
		}
		if (msg.role === "assistant") {
			const blocks = [];
			const reasoningContent = [];
			let omittedThinking = false;
			for (const block of msg.content) {
				if (block.type === "text") {
					const progressUpdateSignature = readAnthropicProgressUpdateSignature(block.textSignature);
					if (progressUpdateSignature && (replayThinkingEnabled || i === activeToolTurnAssistantIndex)) blocks.push({
						type: "thinking",
						thinking: block.text,
						signature: progressUpdateSignature
					});
					else if (block.text.trim().length > 0) blocks.push({
						type: "text",
						text: sanitizeTransportPayloadText(block.text)
					});
					continue;
				}
				if (block.type === "thinking") {
					const thinkingSignature = block.thinkingSignature?.trim();
					const isReasoningContent = thinkingSignature === "reasoning_content";
					if (!replayThinkingEnabled && i !== activeToolTurnAssistantIndex && (!managed || !isReasoningContent)) {
						omittedThinking = true;
						continue;
					}
					if (block.redacted) {
						if (!managed && !block.thinkingSignature) throw new Error("redacted thinking block is missing its opaque signature");
						blocks.push({
							type: "redacted_thinking",
							data: block.thinkingSignature
						});
						continue;
					}
					const hasNativeThinkingSignature = Boolean(thinkingSignature) && !isReasoningContent;
					if (block.thinking.trim().length === 0 && !hasNativeThinkingSignature) continue;
					if (!thinkingSignature && !allowEmptySignature) blocks.push({
						type: "text",
						text: sanitizeTransportPayloadText(block.thinking)
					});
					else if (!isReasoningContent || allowReasoningContentReplay) {
						const thinking = isReasoningContent ? sanitizeTransportPayloadText(block.thinking) : block.thinking;
						blocks.push({
							type: "thinking",
							thinking,
							signature: thinkingSignature ?? ""
						});
						if (isReasoningContent) reasoningContent.push(thinking);
					}
					continue;
				}
				if (block.type === "toolCall") {
					if (!supportsTools) {
						blocks.push({
							type: "text",
							text: formatReplayToolCall(block)
						});
						continue;
					}
					blocks.push({
						type: "tool_use",
						id: block.id,
						name: isOAuthToken ? toClaudeCodeToolName(block.name) : block.name,
						input: managed ? coerceTransportToolCallArguments(block.arguments) : block.arguments ?? {}
					});
				}
			}
			if (blocks.length === 0 && omittedThinking) blocks.push({
				type: "text",
				text: ANTHROPIC_OMITTED_REASONING_TEXT
			});
			if (blocks.length > 0) {
				const assistantMsg = {
					role: "assistant",
					content: blocks
				};
				if (reasoningContent.length > 0) assistantMsg.reasoning_content = reasoningContent.join("\n");
				else if (allowReasoningContentReplay) blocks.unshift({
					type: "thinking",
					thinking: "",
					signature: "reasoning_content"
				});
				return assistantMsg;
			}
			return;
		}
		if (msg.role === "toolResult") {
			const toolResults = [];
			const textResults = [];
			const trailingImages = [];
			for (let j = i; j < end; j++) {
				const nextMsg = transformed.at(j);
				if (nextMsg?.role !== "toolResult") break;
				const toolUseId = preparedRequestSuffix.has(context) ? preparedRequestSuffix.toolCallId(context, nextMsg.toolCallId, normalizeAnthropicToolCallId(nextMsg.toolCallId)) : nextMsg.toolCallId;
				const { content, deferredImages } = await convertContentBlocks(nextMsg.content, model, imageBudget, profile, nextMsg.isError);
				if (supportsTools && deferredImages?.length) trailingImages.push({
					type: "text",
					text: `Images from failed tool call ${nextMsg.toolName} (${toolUseId}):`
				}, ...deferredImages);
				if (!supportsTools) {
					const text = typeof content === "string" ? content : content.filter((block) => block.type === "text").map((block) => block.text).join("\n");
					textResults.push(formatReplayToolResult(toolUseId, nextMsg.toolName, nextMsg.isError ? `[tool error] ${text}` : text));
					const images = nextMsg.isError ? deferredImages : Array.isArray(content) ? content.filter((block) => block.type === "image") : void 0;
					if (images?.length) trailingImages.push({
						type: "text",
						text: `Images from tool result #${textResults.length}:`
					}, ...images);
					continue;
				}
				toolResults.push({
					type: "tool_result",
					tool_use_id: toolUseId,
					content,
					is_error: nextMsg.isError
				});
			}
			if (textResults.length) return {
				role: "user",
				content: [{
					type: "text",
					text: formatReplayToolResults(textResults)
				}, ...trailingImages]
			};
			return {
				role: "user",
				content: trailingImages.length ? [...toolResults, ...trailingImages] : toolResults
			};
		}
	};
	const immutable = getAiTransportHost().immutableData;
	const projectionKey = JSON.stringify([
		profile,
		model.provider,
		model.api,
		model.id,
		model.baseUrl,
		model.input.includes("image"),
		isOAuthToken,
		allowReasoningContentReplay,
		allowEmptySignature,
		replayThinkingEnabled,
		inHistorySystemUpdates,
		supportsTools
	]);
	const activeProjectionKey = `${projectionKey}:active`;
	const canReuse = (message) => Boolean(immutable?.isPlainData) && immutable?.isDeeplyFrozenPlainData(message) && (typeof message.content === "string" || !message.content.some((block) => block.type === "image"));
	for (let i = 0; i < transformed.length;) {
		const msg = transformed[i];
		if (!msg) {
			i++;
			continue;
		}
		let end = i + 1;
		if (msg.role === "toolResult") while (transformed[end]?.role === "toolResult") end++;
		let reusable = !preparedRequestSuffix.has(context) && canReuse(msg);
		for (let j = i + 1; reusable && j < end; j++) {
			const following = transformed[j];
			reusable = following !== void 0 && canReuse(following);
		}
		const key = i === activeToolTurnAssistantIndex ? activeProjectionKey : projectionKey;
		let projections = reusable ? anthropicMessageProjections.get(msg) : void 0;
		const projection = projections?.find((entry) => entry.key === key && entry.followingSources.length === end - i - 1 && entry.followingSources.every((source, index) => source === transformed[i + index + 1]));
		let output = projection?.message;
		if (!projection) {
			output = await convertMessage(msg, i, end);
			if (reusable && immutable) {
				immutable.freezeJsonSnapshot(output);
				if (!projections) {
					projections = [];
					anthropicMessageProjections.set(msg, projections);
				}
				if (projections.length >= 8) projections.shift();
				projections.push({
					key,
					followingSources: transformed.slice(i + 1, end),
					message: output
				});
			}
		}
		if (output) {
			appendMessage(output);
			if (msg.role === "user") {
				if (msg.cacheCheckpoint === false || options?.cachePrewarm === true && end >= transformed.length) cacheBreakpointOptOutMessageIndexes.add(messages.length - 1);
			}
		}
		i = end;
	}
	if (managed && messages.length === 0) messages.push({
		role: "user",
		content: "."
	});
	const params = {
		model: managed && isDirectAnthropicModel(model) ? model.id.replace(/^anthropic\//i, "") : model.id,
		messages,
		max_tokens: maxTokens ?? model.maxTokens,
		stream: true
	};
	if (system) params.system = system;
	if (serverSideFallback) Object.assign(params, { fallbacks: ANTHROPIC_SERVER_SIDE_FALLBACKS });
	const generationParams = {};
	const mandatoryAdaptiveThinking = requiresClaudeAdaptiveThinking(model);
	if (options?.temperature !== void 0 && !options?.thinkingEnabled && !supportsClaudeNativeXhighEffort(model)) generationParams.temperature = options.temperature;
	if (options?.stop !== void 0 && options.stop.length > 0) generationParams.stop_sequences = options.stop;
	if (toolProjection && toolProjection.tools.length > 0) generationParams.tools = toolProjection.tools.map((tool) => ({
		name: tool.wireName,
		description: tool.description,
		input_schema: tool.inputSchema,
		...eagerToolInputStreaming ? { eager_input_streaming: true } : {}
	}));
	if (mandatoryAdaptiveThinking || model.reasoning || supportsClaudeAdaptiveThinking(model)) {
		if (mandatoryAdaptiveThinking || options?.thinkingEnabled) {
			const display = options?.thinkingDisplay ?? "summarized";
			if (supportsClaudeAdaptiveThinking(model)) {
				generationParams.thinking = {
					type: "adaptive",
					display
				};
				const effort = options?.effort ?? (mandatoryAdaptiveThinking ? resolveAnthropicThinkingEffort(model, void 0) : void 0);
				if (effort) generationParams.output_config = { effort };
			} else generationParams.thinking = {
				type: "enabled",
				budget_tokens: options?.thinkingBudgetTokens ?? 1024,
				...profile === "provider" ? { display } : {}
			};
		} else if (options?.thinkingEnabled === false) generationParams.thinking = requiresClaudeBetweenToolsThinking(model) ? { type: "between_tools" } : { type: "disabled" };
	}
	if (options?.metadata) {
		const userId = options.metadata.user_id;
		if (typeof userId === "string") generationParams.metadata = { user_id: userId };
	}
	if (supportsTools && options?.toolChoice) {
		const normalizedToolChoice = normalizeAnthropicToolChoice(resolveClaudeHaiku55ModelIdentity(model) === void 0 && (mandatoryAdaptiveThinking || options?.thinkingEnabled === true || resolveClaudeSonnet55ModelIdentity(model) !== void 0), options.toolChoice);
		const projectedToolChoice = toolProjection ? reconcileAnthropicToolChoice(normalizedToolChoice, toolProjection) : normalizedToolChoice;
		if (projectedToolChoice) generationParams.tool_choice = projectedToolChoice;
	}
	Object.assign(params, generationParams);
	applyAnthropicRequestCacheControl(params, cacheControl, supportsCacheControlOnTools, cacheBreakpointOptOutMessageIndexes);
	return {
		params,
		toolProjection
	};
}
async function prepareAnthropicRequest(initialParams, model, options, directApiKeyBetaHeader) {
	let params = initialParams;
	applyAnthropicContextManagementToRequest(params, model, options, directApiKeyBetaHeader);
	const hooked = await applyAnthropicPayloadHook(params, model, options);
	params = hooked.params;
	if (model.compat?.supportsTemperature === false) delete params.temperature;
	applyClaudeRequestContract(params, model);
	const betaHeader = resolveAnthropicRequestBetaHeader(params, directApiKeyBetaHeader);
	const headers = applyAnthropicThinkingBindingControls(params, betaHeader) ?? (betaHeader ? { "anthropic-beta": betaHeader } : void 0);
	return {
		params,
		headers,
		messageSources: hooked.messageSources
	};
}
// packages/ai/src/transports/anthropic-stream-lifecycle.ts
function notifyOwner(callback) {
	try {
		callback();
	} catch {}
}
function readRejectedEarlierMessage(errorMessage, sentMessages) {
	const index = Number(/\bmessages\.(\d+)\./u.exec(errorMessage ?? "")?.[1]);
	return Number.isInteger(index) && index < sentMessages - 1 ? `messages.${index}` : void 0;
}
async function runAnthropicStreamLifecycle(params) {
	const { model, stream, options, profile } = params;
	const output = createAssistantOutput(model, "anthropic-messages");
	const refusalBuffer = usesClaudeStreamingRefusalContract(model) ? createDeferredEventBuffer(stream) : void 0;
	let sentMessages = 0;
	try {
		const send = async (retry) => {
			const prepared = await params.prepare();
			const built = await buildAnthropicRequest(model, prepared.context, prepared.options, profile, prepared.isOAuthToken, prepared.serverSideFallback, prepared.claudeCodeVersion);
			const { params: body, headers, messageSources } = await prepareAnthropicRequest(built.params, model, prepared.options, prepared.directApiKeyBetaHeader);
			const prewarm = prepared.options?.cachePrewarm === true;
			if (prewarm) assertAnthropicPrewarmable(body);
			const wireBody = prewarm ? {
				...body,
				max_tokens: 0,
				stream: false
			} : {
				...body,
				stream: true
			};
			sentMessages = wireBody.messages.length;
			if (!retry.speed) delete wireBody.speed;
			try {
				const { response, events } = await prepared.request(wireBody, headers, () => serializeAnthropicRequestBody(wireBody, messageSources));
				await notifyProviderHttpResponse({
					options: prepared.options,
					response,
					model
				});
				await prepared.checkResponse?.(response);
				return {
					billingModel: resolveAnthropicBillingModel(model, wireBody.speed),
					prepared,
					built,
					events: prewarm ? anthropicMessageEvents(asRecord(await response.json())) : events,
					maxTokens: wireBody.max_tokens
				};
			} catch (error) {
				const required = prepared.isOAuthToken ? readRequiredClaudeCodeVersion(error) : void 0;
				if (retry.version && required && raiseClaudeCodeVersionFloor(required)) {
					notifyOwner(() => prepared.options?.onClaudeCodeVersionRequired?.(required));
					return send({
						...retry,
						version: false
					});
				}
				if (retry.speed && wireBody.speed !== void 0 && isUnsupportedClaudeFastModeError(error)) {
					notifyOwner(() => prepared.options?.onFastModeUnsupported?.(model.id));
					return send({
						...retry,
						speed: false
					});
				}
				throw error;
			}
		};
		const { billingModel, prepared, built, events, maxTokens } = await send({
			version: true,
			speed: true
		});
		let terminalStopReason;
		await (async () => {
			const reducerOptions = prepared.options ?? {};
			const isOAuthToken = prepared.isOAuthToken;
			const toolProjection = built.toolProjection;
			const managed = profile === "transport";
			const eventSink = refusalBuffer ?? stream;
			let costModel = billingModel;
			const applyServingModelCost = (servingModelId) => {
				costModel = {
					...model,
					cost: resolveAnthropicFallbackServingModelCost({
						requestedModelId: model.id,
						servingModelId,
						requestedCost: billingModel.cost
					})
				};
				calculateCost(costModel, output.usage);
			};
			let messageStartPromptUsage;
			let inputTransformations;
			try {
				const blocks = output.content;
				const blockIndexes = /* @__PURE__ */ new Map();
				const toolArgumentPreviewSchedules = /* @__PURE__ */ new WeakMap();
				const seededToolArguments = /* @__PURE__ */ new WeakMap();
				const sealedToolCalls = [];
				const pendingThinkingSignatures = /* @__PURE__ */ new Map();
				const allowReasoningContentReplay = managed && resolveProviderEndpoint(model).endpointClass === "xiaomi-native";
				const reasoningContentBlocks = {
					thinking: /* @__PURE__ */ new Map(),
					text: /* @__PURE__ */ new Map()
				};
				let sawMessageStart = false;
				let sawMessageStop = false;
				let sawStopReason = false;
				let sawFallbackBoundary = false;
				let terminalFallbackModel;
				const emitContentEnd = (block, contentIndex) => {
					eventSink.push({
						type: `${block.type}_end`,
						contentIndex,
						content: block.type === "thinking" ? block.thinking : block.text,
						partial: output
					});
				};
				const emitContentStart = (kind, contentIndex, delta = "") => {
					eventSink.push({
						type: `${kind}_start`,
						contentIndex,
						partial: output
					});
					if (delta.length > 0) eventSink.push({
						type: `${kind}_delta`,
						contentIndex,
						delta,
						partial: output
					});
				};
				const appendContentDelta = (block, contentIndex, delta) => {
					if (block.type === "thinking") appendAssistantThinking(block, delta);
					else block.text += delta;
					eventSink.push({
						type: `${block.type}_delta`,
						contentIndex,
						delta,
						partial: output
					});
				};
				const eventIndexKey = (eventIndex) => typeof eventIndex === "number" ? eventIndex : -1;
				const appendReasoningContentDelta = (kind, eventIndex, rawText) => {
					if (typeof rawText !== "string") return false;
					const text = sanitizeTransportPayloadText(rawText);
					if (text.length === 0) return false;
					const indexes = reasoningContentBlocks[kind];
					const key = eventIndexKey(eventIndex);
					let contentIndex = indexes.get(key);
					let block = contentIndex === void 0 ? void 0 : blocks[contentIndex];
					if (contentIndex === void 0 || !block || block.type !== kind) {
						block = kind === "thinking" ? {
							type: "thinking",
							thinking: "",
							thinkingSignature: "reasoning_content"
						} : {
							type: "text",
							text: ""
						};
						output.content.push(block);
						contentIndex = output.content.length - 1;
						indexes.set(key, contentIndex);
						emitContentStart(kind, contentIndex);
					}
					if (block.type === "thinking") block.thinkingSignature = "reasoning_content";
					appendContentDelta(block, contentIndex, text);
					return true;
				};
				const finishReasoningContentSidecars = (eventIndex) => {
					const key = eventIndexKey(eventIndex);
					for (const kind of ["thinking", "text"]) {
						const indexes = reasoningContentBlocks[kind];
						const contentIndex = indexes.get(key);
						if (contentIndex === void 0) continue;
						indexes.delete(key);
						const block = output.content[contentIndex];
						if (block?.type === kind) emitContentEnd(block, contentIndex);
					}
				};
				for await (const rawEvent of iterateModelStream(events, reducerOptions.signal)) {
					const event = asRecord(rawEvent);
					inputTransformations = readAnthropicInputTransformations(event) ?? inputTransformations;
					if (managed) notifyLlmRequestActivity(reducerOptions.signal);
					if (event.type === "error") {
						const error = asOptionalObjectRecord(event.error);
						throw Object.assign(new Error(readStringField(error, "message") || "Anthropic Messages stream failed"), { error });
					}
					if (event.type === "message_start") {
						sawMessageStart = true;
						const message = asOptionalObjectRecord(event.message);
						const usage = asRecord(message?.usage);
						output.responseId = typeof message?.id === "string" ? message.id : void 0;
						output.responseModel = typeof message?.model === "string" ? message.model : void 0;
						messageStartPromptUsage = applyAnthropicMessageStartUsage(output.usage, usage, model);
						calculateCost(costModel, output.usage);
						eventSink.push({
							type: "start",
							partial: output
						});
						continue;
					}
					if (event.type === "message_stop") {
						sawMessageStop = true;
						continue;
					}
					if (event.type === "content_block_start") {
						const contentBlock = asOptionalObjectRecord(event.content_block);
						const index = typeof event.index === "number" ? event.index : -1;
						const fallbackBoundary = refusalBuffer ? readAnthropicFallbackBoundary(contentBlock) : null;
						if (fallbackBoundary) {
							sawFallbackBoundary = true;
							refusalBuffer?.discard();
							sealedToolCalls.length = 0;
							blockIndexes.clear();
							pendingThinkingSignatures.clear();
							applyAnthropicFallbackBoundary({
								output,
								boundary: fallbackBoundary,
								provider: model.provider
							});
							applyServingModelCost(fallbackBoundary.toModel);
							eventSink.push({
								type: "start",
								partial: output
							});
							for (const [i, block] of blocks.entries()) {
								if (block.type !== "text") continue;
								emitContentStart("text", i, block.text);
								emitContentEnd(block, i);
							}
							continue;
						}
						pendingThinkingSignatures.delete(index);
						if (contentBlock?.type === "text" || contentBlock?.type === "thinking" || contentBlock?.type === "redacted_thinking") {
							const block = contentBlock.type === "text" ? {
								type: "text",
								text: typeof contentBlock.text === "string" ? sanitizeTransportPayloadText(contentBlock.text) : ""
							} : contentBlock.type === "thinking" ? {
								type: "thinking",
								thinking: typeof contentBlock.thinking === "string" ? contentBlock.thinking : "",
								thinkingSignature: typeof contentBlock.signature === "string" ? contentBlock.signature : ""
							} : {
								type: "thinking",
								thinking: "[Reasoning redacted]",
								thinkingSignature: typeof contentBlock.data === "string" ? contentBlock.data : "",
								redacted: true
							};
							const delta = block.type === "text" ? block.text : block.redacted ? "" : block.thinking;
							output.content.push(block);
							const contentIndex = output.content.length - 1;
							blockIndexes.set(index, contentIndex);
							emitContentStart(block.type, contentIndex, delta);
							continue;
						}
						if (contentBlock?.type === "tool_use") {
							const block = {
								type: "toolCall",
								id: typeof contentBlock.id === "string" ? contentBlock.id : "",
								name: typeof contentBlock.name === "string" ? isOAuthToken ? resolveOriginalAnthropicToolName(contentBlock.name, toolProjection) : contentBlock.name : "",
								arguments: asRecord(contentBlock.input),
								partialJson: ""
							};
							output.content.push(block);
							blockIndexes.set(index, output.content.length - 1);
							seededToolArguments.set(block, managed ? block.arguments : contentBlock.input ?? {});
							toolArgumentPreviewSchedules.set(block, createToolArgumentPreviewSchedule());
							eventSink.push({
								type: "toolcall_start",
								contentIndex: output.content.length - 1,
								partial: output
							});
						}
						continue;
					}
					if (event.type === "content_block_delta") {
						const delta = asOptionalObjectRecord(event.delta);
						const eventIndex = typeof event.index === "number" ? event.index : void 0;
						let index = eventIndex === void 0 ? void 0 : blockIndexes.get(eventIndex);
						let block = index === void 0 ? void 0 : blocks[index];
						if (allowReasoningContentReplay) {
							const appendedThinking = appendReasoningContentDelta("thinking", event.index, delta?.reasoning_content);
							const hasNativeAnthropicDelta = delta?.type === "text_delta" && typeof delta.text === "string" || delta?.type === "thinking_delta" && typeof delta.thinking === "string" || delta?.type === "input_json_delta" && typeof delta.partial_json === "string" || delta?.type === "signature_delta" && typeof delta.signature === "string";
							let appendedContent = false;
							if (!hasNativeAnthropicDelta && typeof delta?.content === "string" && delta.content.length > 0) {
								const text = sanitizeTransportPayloadText(delta.content);
								if (text.length > 0) {
									if (block?.type === "text" && index !== void 0) {
										appendContentDelta(block, index, text);
										appendedContent = true;
									} else appendedContent = appendReasoningContentDelta("text", event.index, text);
								}
							}
							if ((appendedThinking || appendedContent) && !hasNativeAnthropicDelta) continue;
						}
						if (managed && !block && delta?.type === "text_delta" && typeof delta.text === "string") {
							block = {
								type: "text",
								text: ""
							};
							output.content.push(block);
							index = output.content.length - 1;
							if (typeof event.index === "number") blockIndexes.set(event.index, index);
							emitContentStart("text", index);
						}
						if (index === void 0) continue;
						if (block?.type === "text" && delta?.type === "text_delta" && typeof delta.text === "string") {
							appendContentDelta(block, index, delta.text);
							continue;
						}
						if (block?.type === "thinking" && delta?.type === "thinking_delta" && typeof delta.thinking === "string") {
							appendContentDelta(block, index, delta.thinking);
							continue;
						}
						if (block?.type === "toolCall" && delta?.type === "input_json_delta" && typeof delta.partial_json === "string") {
							const partialJson = `${block.partialJson ?? ""}${delta.partial_json}`;
							block.partialJson = partialJson;
							if (toolArgumentPreviewSchedules.get(block)?.(partialJson.length)) block.arguments = managed ? coerceTransportToolCallArguments(parseJsonObjectPreservingUnsafeIntegers(partialJson) ?? parseStreamingJson(partialJson)) : parseStreamingJson(partialJson);
							eventSink.push({
								type: "toolcall_delta",
								contentIndex: index,
								delta: delta.partial_json,
								partial: output
							});
							continue;
						}
						if (block?.type === "thinking" && delta?.type === "signature_delta" && typeof delta.signature === "string") {
							const signatureIndex = eventIndexKey(event.index);
							const pendingSignature = pendingThinkingSignatures.get(signatureIndex);
							if (pendingSignature === void 0) {
								block.thinkingSignature = "";
								pendingThinkingSignatures.set(signatureIndex, delta.signature);
							} else pendingThinkingSignatures.set(signatureIndex, pendingSignature + delta.signature);
						}
						continue;
					}
					if (event.type === "content_block_stop") {
						const eventIndex = typeof event.index === "number" ? event.index : void 0;
						const pendingSignature = eventIndex === void 0 ? void 0 : pendingThinkingSignatures.get(eventIndex);
						if (eventIndex !== void 0) pendingThinkingSignatures.delete(eventIndex);
						const index = eventIndex === void 0 ? void 0 : blockIndexes.get(eventIndex);
						const block = index === void 0 ? void 0 : blocks[index];
						if (eventIndex === void 0 || index === void 0 || !block) {
							finishReasoningContentSidecars(event.index);
							continue;
						}
						blockIndexes.delete(eventIndex);
						if (block.type === "thinking" && pendingSignature !== void 0) block.thinkingSignature = pendingSignature;
						const update = block.type === "thinking" ? toAnthropicProgressUpdateText(block) : void 0;
						if (update) {
							blocks[index] = update;
							emitContentStart("text", index, update.text);
							emitContentEnd(update, index);
						} else if (block.type === "toolCall") sealedToolCalls.push({
							block,
							contentIndex: index
						});
						else emitContentEnd(block, index);
						finishReasoningContentSidecars(event.index);
						continue;
					}
					if (event.type === "message_delta") {
						logAnthropicContextEdits(event);
						const delta = asOptionalObjectRecord(event.delta);
						const usage = asOptionalObjectRecord(event.usage);
						if (typeof delta?.stop_reason === "string" && delta.stop_reason) {
							sawStopReason = true;
							terminalStopReason = delta.stop_reason;
							const iteration = Array.isArray(usage?.iterations) ? asOptionalObjectRecord(usage.iterations.at(-1)) : void 0;
							terminalFallbackModel = iteration?.type === "fallback_message" && typeof iteration.model === "string" && iteration.model.trim() ? iteration.model : void 0;
							if (delta.stop_reason === "refusal") applyAnthropicRefusal(output, delta.stop_details, model.provider);
							else output.stopReason = reducerOptions.cachePrewarm === true && delta.stop_reason === "max_tokens" ? "stop" : mapAnthropicStopReason(delta.stop_reason);
						}
						applyAnthropicMessageDeltaUsage(output.usage, usage, messageStartPromptUsage, model);
						if (sawStopReason && messageStartPromptUsage && typeof usage?.output_tokens === "number") output.usage.usageReport = { state: "available" };
						calculateCost(costModel, output.usage);
					}
				}
				if ((isDirectAnthropicModel(model) || !managed && refusalBuffer) && !sawMessageStop) throw new Error("Anthropic stream ended before message_stop");
				if (reducerOptions.signal?.aborted) throw transportAbortError(reducerOptions.signal);
				if (output.stopReason === "aborted" || output.stopReason === "error") throw new Error(output.errorMessage ?? "An unknown error occurred");
				if ([...blockIndexes.values()].some((index) => blocks[index]?.type === "toolCall")) throw new Error(terminalStopReason === "max_tokens" ? `Provider completed stream with an incomplete tool call: output token limit reached (max_tokens ${maxTokens}); raise the model's maxTokens` : "Provider completed stream with an incomplete tool call");
				if ((sawMessageStart || blocks.length > 0) && !sawMessageStop && !sawStopReason) throw new Error("Anthropic stream ended before a terminal event");
				finalizeTerminalToolCallArguments(sealedToolCalls.map(({ block }) => block), (block) => block.partialJson && block.partialJson.length > 0 ? block.partialJson : seededToolArguments.get(block), void 0, { repairStringLiterals: true });
				if (refusalBuffer && terminalFallbackModel && !sawFallbackBoundary) {
					output.responseModel = terminalFallbackModel;
					applyServingModelCost(terminalFallbackModel);
					output.diagnostics = [...output.diagnostics ?? [], {
						type: "provider_fallback",
						timestamp: Date.now(),
						details: {
							provider: model.provider,
							fromModel: model.id,
							toModel: terminalFallbackModel
						}
					}];
				}
				for (const sealed of sealedToolCalls) {
					delete sealed.block.partialJson;
					eventSink.push({
						type: "toolcall_end",
						contentIndex: sealed.contentIndex,
						toolCall: sealed.block,
						partial: output
					});
				}
				refusalBuffer?.flush();
			} finally {
				logAnthropicThinkingDrops(inputTransformations);
			}
		})();
		finalizeTransportStream({
			stream,
			output
		});
	} catch (error) {
		failTransportStream({
			stream,
			output,
			signal: options?.signal,
			error,
			cleanup: () => {
				refusalBuffer?.discard();
				output.content = refusalBuffer ? [] : output.content.filter((block) => block.type !== "toolCall");
				const rejectedEarlierItem = output.stopReason === "error" ? readRejectedEarlierMessage(output.errorMessage, sentMessages) : void 0;
				if (rejectedEarlierItem) output.rejectedEarlierItem = rejectedEarlierItem;
			}
		});
	}
}
export { applyAnthropicFallbackBoundary as A, readLastAnthropicIterationUsage as B, resolveAnthropicRequestCache as C, ANTHROPIC_SERVER_SIDE_FALLBACKS as D, resolveAnthropicMessagesUrl as E, applyAnthropicMessageDeltaUsage as F, omitFoundryBearerCredentialHeaders as H, applyAnthropicMessageStartUsage as I, readAnthropicCacheWriteUsage as L, resolveAnthropicBillingModel as M, resolveAnthropicFallbackServingModelCost as N, ANTHROPIC_SERVER_SIDE_FALLBACK_BETA as O, applyAnthropicFastModePricing as P, readAnthropicPromptUsageSnapshot as R, resolveAnthropicRequestBetaHeader as S, resolveAnthropicBaseUrl as T, usesFoundryBearerAuth as U, isAnthropicOAuthApiKey as V, isDirectAnthropicModel as _, ANTHROPIC_OMITTED_REASONING_TEXT as a, resolveAnthropicEphemeralCacheControl as b, logAnthropicThinkingDrops as c, applyAnthropicContextManagementToRequest as d, applyAnthropicEphemeralCacheControlMarkers as f, isAnthropicServerToolClearingEnabled as g, buildAnthropicSystemBlocks as h, resolveCompletionTokenReservation as i, readAnthropicFallbackBoundary as j, CLAUDE_OPUS_FALLBACK_MODEL_COST as k, readAnthropicInputTransformations as l, applyAnthropicRequestCacheControl as m, applyAnthropicThinkingOptions as n, applyAnthropicThinkingBindingControls as o, applyAnthropicPayloadPolicyToParams as p, resolveAnthropicTransportOptions as r, findActiveAnthropicToolTurnAssistantIndex as s, runAnthropicStreamLifecycle as t, applyAnthropicRefusal as u, logAnthropicContextEdits as v, supportsAnthropicServerSideFallback as w, resolveAnthropicPayloadPolicy as x, resolveAnthropicCacheOptions as y, readAnthropicUsageTokenCount as z };
