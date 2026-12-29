import { o as PROVIDER_POST_DISPATCH_AMBIGUITY_ERROR_CODE } from "./types-08D1Ldvs.mjs";
import { a as asRecord, i as asOptionalRecord, o as isRecord, r as asOptionalObjectRecord } from "./record-coerce-zblOdUzZ.mjs";
import { r as normalizeLowercaseStringOrEmpty } from "./string-coerce-D3Lb6m8f.mjs";
import { r as normalizeUniqueTrimmedStringList } from "./string-normalization-ChuLEK2A.mjs";
// packages/llm-core/src/model-data.ts
const MODEL_DATA_APIS = [
	"openai-completions",
	"openai-responses",
	"openai-chatgpt-responses",
	"anthropic-messages",
	"google-generative-ai",
	"google-interactions",
	"google-vertex",
	"github-copilot",
	"bedrock-converse-stream",
	"ollama",
	"pi-messages",
	"azure-openai-responses"
];
const MODEL_DATA_THINKING_FORMATS = [
	"openai",
	"openrouter",
	"deepseek",
	"together",
	"qwen",
	"qwen-chat-template",
	"zai"
];
const MODEL_DATA_THINKING_LEVELS = [
	"off",
	"minimal",
	"low",
	"medium",
	"high",
	"xhigh",
	"max"
];
// packages/model-catalog-core/src/model-catalog-types.ts
const OPENAI_ULTRAFAST_CONTEXT_TOKENS = 26e4;
function resolveModelServiceTierContextTokens(provider, serviceTier) {
	return provider === "openai" && serviceTier === "ultrafast" ? OPENAI_ULTRAFAST_CONTEXT_TOKENS : void 0;
}
[...MODEL_DATA_APIS];
[...MODEL_DATA_THINKING_FORMATS];
const MODEL_CATALOG_THINKING_LEVELS = [...MODEL_DATA_THINKING_LEVELS];
const OPENAI_THINKING_APIS = /* @__PURE__ */ new Set([
	"openai-completions",
	"openai-responses",
	"openai-chatgpt-responses",
	"azure-openai-responses"
]);
function resolveOpenAIThinkingApi(api) {
	if (typeof api !== "string") return;
	const sourceApi = api.replace(/^openclaw-(.+)-transport$/u, "$1");
	return OPENAI_THINKING_APIS.has(sourceApi) ? sourceApi : void 0;
}
function listMappedModelThinkingLevels(model) {
	const compat = asOptionalRecord(model.compat);
	const efforts = compat?.supportedReasoningEfforts;
	const api = resolveOpenAIThinkingApi(model.api);
	const format = compat?.thinkingFormat;
	if (!api || api === "openai-completions" && (format === "qwen" || format === "qwen-chat-template" || format === "zai") || compat?.supportsReasoningEffort === false || Array.isArray(efforts) && efforts.length === 0) return [];
	const mapping = asOptionalRecord(compat?.reasoningEffortMap);
	const accepted = Array.isArray(efforts) ? efforts.flatMap((effort) => typeof effort === "string" ? [effort.trim()] : []) : void 0;
	const canonical = /* @__PURE__ */ new Map();
	for (const [level, effort] of Object.entries(mapping ?? {})) {
		const key = level.trim().toLowerCase();
		if (typeof effort === "string" && (level === key || !canonical.has(key))) canonical.set(key, effort.trim());
	}
	const mapped = new Set([...canonical].flatMap(([level, effort]) => effort && (effort !== "none" || !accepted || accepted.includes(effort)) ? [level] : []));
	return MODEL_CATALOG_THINKING_LEVELS.filter((level) => mapped.has(level));
}
// packages/ai/src/transports/openai-reasoning-compat.ts
function readCompatReasoningEffortMap(compat) {
	const rawMap = asOptionalObjectRecord(asOptionalObjectRecord(compat)?.reasoningEffortMap);
	if (!rawMap) return {};
	return Object.fromEntries(Object.entries(rawMap).filter((entry) => typeof entry[1] === "string"));
}
function resolveOpenAIReasoningEffortMap(model, fallbackMap = {}) {
	return {
		...fallbackMap,
		...readCompatReasoningEffortMap(model.compat)
	};
}
// packages/ai/src/providers/openai-reasoning-effort.ts
const ENABLED_REASONING_EFFORTS = [
	"minimal",
	"low",
	"medium",
	"high",
	"xhigh",
	"max"
];
const GPT_5_REASONING_EFFORTS = [
	"minimal",
	"low",
	"medium",
	"high"
];
const GPT_51_REASONING_EFFORTS = [
	"none",
	"low",
	"medium",
	"high"
];
const GPT_52_REASONING_EFFORTS = [
	"none",
	"low",
	"medium",
	"high",
	"xhigh"
];
const GPT_56_REASONING_EFFORTS = [
	"none",
	"low",
	"medium",
	"high",
	"xhigh",
	"max"
];
const GPT_6_MANDATORY_REASONING_EFFORTS = [
	"low",
	"medium",
	"high",
	"xhigh",
	"max"
];
const GPT_CODEX_REASONING_EFFORTS = [
	"low",
	"medium",
	"high",
	"xhigh"
];
const GPT_PRO_REASONING_EFFORTS = [
	"medium",
	"high",
	"xhigh"
];
const GPT_5_PRO_REASONING_EFFORTS = ["high"];
const GPT_51_CODEX_MAX_REASONING_EFFORTS = [
	"none",
	"medium",
	"high",
	"xhigh"
];
const GPT_51_CODEX_MINI_REASONING_EFFORTS = ["medium"];
const GENERIC_REASONING_EFFORTS = [
	"low",
	"medium",
	"high"
];
const CANONICAL_REASONING_EFFORTS = /* @__PURE__ */ new Set([
	"none",
	...ENABLED_REASONING_EFFORTS,
	"off"
]);
function normalizeModelId(id) {
	return normalizeLowercaseStringOrEmpty(id ?? "").replace(/^openai\//u, "").replace(/-\d{4}-\d{2}-\d{2}$/u, "");
}
function isOpenAIGpt54MiniModel(model) {
	const id = normalizeModelId(typeof model.id === "string" ? model.id : void 0);
	return /^gpt-5\.4-mini(?:-|$)/u.test(id);
}
function isOpenAIGpt55Model(model) {
	const id = normalizeModelId(typeof model.id === "string" ? model.id : void 0);
	const name = normalizeModelId(typeof model.name === "string" ? model.name : void 0);
	return /^gpt-5\.5(?:-|$)/u.test(id) || /^gpt-5\.5(?:\s|\(|-|$)/u.test(name);
}
function isOpenAIGpt56Model(model) {
	const id = normalizeModelId(typeof model.id === "string" ? model.id : void 0);
	const name = normalizeModelId(typeof model.name === "string" ? model.name : void 0);
	return /^gpt-5\.6(?:-|$)/u.test(id) || /^gpt-5\.6(?:\s|\(|-|$)/u.test(name);
}
function applyOpenAICompletionsToolReasoning(payload, model) {
	if (!Array.isArray(payload.tools) || payload.tools.length === 0) return;
	if (isOpenAIGpt56Model(model)) payload.reasoning_effort = "none";
	else if (isOpenAIGpt54MiniModel(model) || isOpenAIGpt55Model(model)) delete payload.reasoning_effort;
}
function isOpenAIGpt6Model(model) {
	const id = normalizeModelId(typeof model.id === "string" ? model.id : void 0);
	return id === "gpt-6-astra" || id === "gpt-6-sol" || id === "gpt-6-luna" || id === "gpt-6.1-sol" || id === "gpt-6.1-terra" || id === "gpt-6.2-astra" || id === "gpt-6.2-sol" || id === "gpt-6.3-astra";
}
function normalizeOpenAIReasoningEffort(effort) {
	const trimmed = effort.trim();
	const folded = trimmed.toLowerCase();
	return CANONICAL_REASONING_EFFORTS.has(folded) ? folded : trimmed;
}
function isDisabledReasoningEffort(effort) {
	return effort === "none" || effort === "off";
}
function resolveOpenAISupportedReasoningEfforts(model) {
	return resolveOpenAIModelReasoningEfforts(model) ?? GENERIC_REASONING_EFFORTS;
}
function resolveOpenAIModelReasoningEfforts(model) {
	const compat = model.compat;
	if (compat && typeof compat === "object") {
		if (compat.supportsReasoningEffort === false) return [];
		const raw = compat.supportedReasoningEfforts;
		if (Array.isArray(raw)) return normalizeUniqueTrimmedStringList(raw);
	}
	const id = normalizeModelId(typeof model.id === "string" ? model.id : void 0);
	const api = resolveOpenAIThinkingApi(model.api);
	const supportsMax = api !== "openai-completions";
	if (isOpenAIGpt6Model(model) && api !== "azure-openai-responses") {
		if (id === "gpt-6.2-astra" || id === "gpt-6.2-sol" || id === "gpt-6.3-astra") return GPT_6_MANDATORY_REASONING_EFFORTS;
		if (id === "gpt-6-astra" || id === "gpt-6.1-sol") return supportsMax ? GPT_6_MANDATORY_REASONING_EFFORTS : GPT_CODEX_REASONING_EFFORTS;
		return supportsMax ? GPT_56_REASONING_EFFORTS : GPT_52_REASONING_EFFORTS;
	}
	if (/^gpt-5\.6(?:-|$)/u.test(id)) return supportsMax ? GPT_56_REASONING_EFFORTS : GPT_52_REASONING_EFFORTS;
	if (id === "gpt-5.1-codex-mini") return GPT_51_CODEX_MINI_REASONING_EFFORTS;
	if (id === "gpt-5.1-codex-max") return GPT_51_CODEX_MAX_REASONING_EFFORTS;
	if (/^gpt-5(?:\.\d+)?-codex(?:-|$)/u.test(id)) return GPT_CODEX_REASONING_EFFORTS;
	if (id === "gpt-5-pro") return GPT_5_PRO_REASONING_EFFORTS;
	if (/^gpt-5\.[2-9](?:\.\d+)?-pro(?:-|$)/u.test(id)) return GPT_PRO_REASONING_EFFORTS;
	if (/^gpt-5\.[2-9](?:\.\d+)?(?:-|$)/u.test(id)) return GPT_52_REASONING_EFFORTS;
	if (/^gpt-5\.1(?:-|$)/u.test(id)) return GPT_51_REASONING_EFFORTS;
	if (/^gpt-5(?:-|$)/u.test(id)) return GPT_5_REASONING_EFFORTS;
}
function supportsOpenAITemperature(model) {
	const compat = model.compat;
	if (compat && typeof compat === "object") {
		const declared = compat.supportsTemperature;
		if (typeof declared === "boolean") return declared;
	}
	const id = normalizeModelId(typeof model.id === "string" ? model.id : void 0);
	return (!isOpenAIGpt6Model(model) || resolveOpenAIThinkingApi(model.api) === "azure-openai-responses") && !/^gpt-5\.6(?:-|$)/u.test(id);
}
function supportsOpenAIReasoningEffort(model, effort) {
	const requested = normalizeOpenAIReasoningEffort(effort);
	const supported = resolveOpenAIModelReasoningEfforts(model);
	if (supported !== void 0) return supported.includes(requested);
	return GENERIC_REASONING_EFFORTS.some((value) => value === requested) || [...Object.values(resolveOpenAIReasoningEffortMap({ compat: model.compat })), ...Object.values(asRecord(model.thinkingLevelMap))].some((value) => typeof value === "string" && value.trim() === requested);
}
function resolveOpenAIReasoningEffortMapping(effort, mapping) {
	const requested = normalizeOpenAIReasoningEffort(effort);
	return mapping?.[requested] ?? (mapping && CANONICAL_REASONING_EFFORTS.has(requested) ? Object.entries(mapping).find(([key]) => normalizeOpenAIReasoningEffort(key) === requested)?.[1] : void 0);
}
function resolveOpenAIReasoningEffortForModel(params) {
	const requested = normalizeOpenAIReasoningEffort(params.effort);
	const mapped = resolveOpenAIReasoningEffortMapping(requested, params.fallbackMap);
	const normalized = mapped === void 0 ? requested : mapped.trim();
	const supported = resolveOpenAISupportedReasoningEfforts(params.model);
	if (supported.includes(normalized)) return normalized;
	if (requested === "off" && supported.includes("none")) return "none";
	if (isDisabledReasoningEffort(requested) || isDisabledReasoningEffort(normalized)) return;
	const requestedRank = ENABLED_REASONING_EFFORTS.findIndex((effort) => effort === normalized);
	const ranked = ENABLED_REASONING_EFFORTS.filter((effort) => supported.includes(effort));
	return (requestedRank < 0 ? void 0 : ranked.findLast((effort) => ENABLED_REASONING_EFFORTS.indexOf(effort) <= requestedRank) ?? ranked[0]) ?? supported.find((effort) => !isDisabledReasoningEffort(normalizeOpenAIReasoningEffort(effort)));
}
// packages/ai/src/transports/openai-responses-service-tier.ts
function isResponsesServiceTierRejection(error) {
	if (!isRecord(error)) return false;
	const detail = isRecord(error.error) ? error.error : error;
	const status = error.status ?? detail.status;
	if (status !== void 0 && status !== 400 && status !== 422) return false;
	return (detail.type === "invalid_request_error" || detail.code === "invalid_request_error" || detail.code === "unsupported_parameter" || detail.code === "unsupported_value" || detail.code === "invalid_value" || detail.code === "invalid_prompt" && detail.message === "Invalid service_tier argument" || detail.code === null && detail.param === "service_tier" && (detail.type === "error" || detail.type === void 0) || status === 400 || status === 422) && (detail.param === "service_tier" || detail.message === "Invalid service_tier argument");
}
function nextResponsesServiceTier(requestedTier, error, model) {
	if (!isResponsesServiceTierRejection(error)) return;
	return lowerResponsesServiceTier(requestedTier, model);
}
function lowerResponsesServiceTier(requestedTier, model) {
	if (requestedTier === "ultrafast") {
		const tiers = model?.compat && "supportedServiceTiers" in model.compat ? model.compat.supportedServiceTiers : void 0;
		return tiers && !tiers.includes("priority") ? "default" : "priority";
	}
	return requestedTier === "priority" ? "default" : void 0;
}
// packages/ai/src/transports/openai-responses-contracts.ts
const DEFAULT_AZURE_OPENAI_API_VERSION = "preview";
const OPENAI_CODEX_RESPONSES_DEFAULT_INSTRUCTIONS = "Follow the user request.";
const AZURE_RESPONSES_FIRST_EVENT_TIMEOUT_MS = 3e4;
const RESPONSE_FAILED_NO_DETAILS_MESSAGE = "Unknown error (no error details in response)";
const OPENAI_RESPONSES_REASONING_REPLAY_META_KEY = "__openclaw_replay";
const OPENAI_RESPONSES_REASONING_REPLAY_BLOCK_META_KEY = "openclawReasoningReplay";
function isSafeResponsesReplayItemId(id) {
	return typeof id === "string" && id.length > 0 && id.length <= 64;
}
const RESPONSES_SYSTEM_PROMPT = Symbol("responsesSystemPrompt");
const OPENAI_RESPONSES_APIS = /* @__PURE__ */ new Set([
	"openai-responses",
	"azure-openai-responses",
	"openai-chatgpt-responses",
	"openclaw-openai-responses-transport",
	"openclaw-openai-chatgpt-responses-transport",
	"openclaw-azure-openai-responses-transport"
]);
const OPENAI_RESPONSES_TOOL_CALL_PROVIDERS = /* @__PURE__ */ new Set([
	"openai",
	"opencode",
	"azure-openai-responses",
	"github-copilot"
]);
function isResponsesTerminalEventType(value) {
	return value === "response.completed" || value === "response.incomplete" || value === "response.failed";
}
var OpenAIResponsesWebSocketPreDispatchError = class extends Error {
	constructor(cause) {
		super("OpenAI Responses WebSocket failed before request dispatch", { cause });
		this.name = "OpenAIResponsesWebSocketPreDispatchError";
	}
};
var OpenAIResponsesWebSocketPostDispatchError = class extends Error {
	constructor(cause) {
		super("OpenAI Responses WebSocket failed after request dispatch; outcome is unknown", { cause });
		this.code = PROVIDER_POST_DISPATCH_AMBIGUITY_ERROR_CODE;
		this.name = "OpenAIResponsesWebSocketPostDispatchError";
	}
};
var OpenAIResponsesWebSocketServerError = class extends Error {
	constructor(code, status, param, message, cause) {
		super(message, { cause });
		this.code = code;
		this.status = status;
		this.param = param;
		this.name = "OpenAIResponsesWebSocketServerError";
	}
};
var OpenAIResponsesWebSocketSafeRetryError = class extends OpenAIResponsesWebSocketServerError {};
function readWebSocketServerError(value) {
	if (!isRecord(value) || value.type !== "error") return;
	const details = isRecord(value.error) ? value.error : value;
	const code = typeof details.code === "string" ? details.code : isResponsesServiceTierRejection(details) ? "invalid_request_error" : void 0;
	if (!code || typeof details.message !== "string") return;
	const rawStatus = value.status ?? value.status_code;
	return {
		code,
		message: details.message,
		param: typeof details.param === "string" ? details.param : null,
		status: typeof rawStatus === "number" ? rawStatus : void 0
	};
}
function isPreviousResponseRejection(error) {
	return error.code === "previous_response_not_found" || error.code === "unsupported_parameter" && error.param === "previous_response_id";
}
function parseOpenAIResponsesWebSocketServerError(cause) {
	if (!isRecord(cause)) return;
	let details = readWebSocketServerError(cause.error) ?? readWebSocketServerError(cause);
	if (!details && typeof cause.message === "string") try {
		details = readWebSocketServerError(JSON.parse(cause.message));
	} catch {}
	if (!details) return;
	return new (isPreviousResponseRejection(details) || isResponsesServiceTierRejection(details) || details.code === "websocket_connection_limit_reached" || details.code === "invalid_encrypted_content" || details.code === "item_conflict" || details.code === "thinking_signature_invalid" ? OpenAIResponsesWebSocketSafeRetryError : OpenAIResponsesWebSocketServerError)(details.code, details.status, details.param, details.message, cause);
}
const PROMPT_OBSERVER = Symbol("openaiResponsesPromptObserver");
const responsesPromptObserver = {
	set(options, observer) {
		Reflect.set(options, PROMPT_OBSERVER, observer);
	},
	get(options) {
		return Reflect.get(options, PROMPT_OBSERVER);
	},
	copy(source, target) {
		const observer = source && responsesPromptObserver.get(source);
		if (observer) responsesPromptObserver.set(target, observer);
	}
};
const SERVICE_TIER_OBSERVER = Symbol("openaiResponsesServiceTierObserver");
const responsesServiceTierObserver = {
	set(options, observer) {
		Reflect.set(options, SERVICE_TIER_OBSERVER, observer);
	},
	get(options) {
		return Reflect.get(options, SERVICE_TIER_OBSERVER);
	},
	copy(source, target) {
		const observer = source && responsesServiceTierObserver.get(source);
		if (observer) responsesServiceTierObserver.set(target, observer);
	},
	reject(options, requestedTier) {
		(options && responsesServiceTierObserver.get(options))?.({
			requestedTier,
			rejected: true
		});
	},
	observe(options, requestedTier, responseTier, response) {
		const observer = options && responsesServiceTierObserver.get(options);
		if (observer && typeof requestedTier === "string" && /^[a-z0-9_-]{1,64}$/i.test(requestedTier) && typeof responseTier === "string" && /^[a-z0-9_-]{1,64}$/i.test(responseTier)) observer({
			requestedTier,
			responseTier,
			...response && {
				responseId: response.id,
				responseModel: response.model,
				inputTokens: response.usage?.input_tokens,
				cachedTokens: response.usage?.input_tokens_details?.cached_tokens
			}
		});
	}
};
export { resolveOpenAIReasoningEffortMapping as A, isOpenAIGpt54MiniModel as C, normalizeOpenAIReasoningEffort as D, isOpenAIGpt6Model as E, MODEL_CATALOG_THINKING_LEVELS as F, listMappedModelThinkingLevels as I, resolveModelServiceTierContextTokens as L, supportsOpenAIReasoningEffort as M, supportsOpenAITemperature as N, resolveOpenAIModelReasoningEfforts as O, resolveOpenAIReasoningEffortMap as P, resolveOpenAIThinkingApi as R, applyOpenAICompletionsToolReasoning as S, isOpenAIGpt56Model as T, responsesPromptObserver as _, OPENAI_RESPONSES_REASONING_REPLAY_BLOCK_META_KEY as a, lowerResponsesServiceTier as b, OpenAIResponsesWebSocketPostDispatchError as c, RESPONSES_SYSTEM_PROMPT as d, RESPONSE_FAILED_NO_DETAILS_MESSAGE as f, parseOpenAIResponsesWebSocketServerError as g, isSafeResponsesReplayItemId as h, OPENAI_RESPONSES_APIS as i, resolveOpenAISupportedReasoningEfforts as j, resolveOpenAIReasoningEffortForModel as k, OpenAIResponsesWebSocketPreDispatchError as l, isResponsesTerminalEventType as m, DEFAULT_AZURE_OPENAI_API_VERSION as n, OPENAI_RESPONSES_REASONING_REPLAY_META_KEY as o, isPreviousResponseRejection as p, OPENAI_CODEX_RESPONSES_DEFAULT_INSTRUCTIONS as r, OPENAI_RESPONSES_TOOL_CALL_PROVIDERS as s, AZURE_RESPONSES_FIRST_EVENT_TIMEOUT_MS as t, OpenAIResponsesWebSocketSafeRetryError as u, responsesServiceTierObserver as v, isOpenAIGpt55Model as w, nextResponsesServiceTier as x, isResponsesServiceTierRejection as y };
