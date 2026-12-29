import { i as asOptionalRecord, o as isRecord, r as asOptionalObjectRecord } from "./record-coerce-zblOdUzZ.mjs";
import { S as runtimeContextContentToText, i as OVERSIZED_TOOL_CALL_ARGUMENTS_ERROR_CODE, v as isRuntimeContextMessage } from "./types-08D1Ldvs.mjs";
import { n as getEnvApiKey } from "./env-api-keys-TTirlqMD.mjs";
import { l as recordSuppressedReasoning, n as appendAssistantMessageDiagnostic, t as REASONING_DISABLED_ERROR_CODE } from "./diagnostics-BNvOQRz4.mjs";
import { U as isImageWithMediaPayload, a as resolveAiTransportHeaderSentinels, r as getAiTransportHost } from "./host-rNTtYA72.mjs";
import { C as prepareSystemPrompt, D as splitSystemPromptRelocatableBoundary, E as splitSystemPromptCacheBoundaryForWire, _ as reasoningTagTextPolicy, a as describeToolResultMediaPlaceholder, c as extractToolResultText, d as formatReplayToolResults, g as providerToolResultObserver, h as preparedRequestSuffix, k as stripSystemPromptRelocatableBoundary, l as formatReplayToolCall, m as measuredRequestPressure, p as codeModeToolSurfaceObserver, r as clampMaxTokensToModel, u as formatReplayToolResult, y as SYSTEM_PROMPT_RELOCATABLE_BOUNDARY } from "./simple-options-BE2zMpmG.mjs";
import { NATIVE_HISTORICAL_TOOL_CALL, PROVIDER_CONTEXT_HANDOFF, PROVIDER_DEFERRED_TOOL_NAMES, PROVIDER_MODEL_INPUT, resolveProviderContext } from "./provider-types.mjs";
import { n as resolveCacheRetention, t as buildCopilotDynamicHeaders } from "./github-copilot-headers-hh__Yd9K.mjs";
import "./src-CAe6nFaC.mjs";
import { $ as matchCompletedReplies, An as isOpenAICompletionsThinkingEnabled, B as observeResponsesStream, Cn as summarizeResponsesPayload, Dn as createResponseModelTracker, E as resolveCodeModeResponsesVisibleToolNames, F as isInvalidEncryptedContentError, Fn as readOpenAICompletionsReasoningBatch, G as convertResponsesMessages, H as buildResponsesInputMessage, I as isResponsesItemConflict, In as resolveOpenAIClientBaseUrl, J as normalizeOpenAIResponsesToolArguments, L as readResponsesRecoveryFailure, Ln as resolvePromptCacheKey, M as createResponsesItemConflictRecovery, Mn as measureUtf8AppendBytes, N as createResponsesStreamWithRecovery, Nn as parseOpenAICompletionsUsage, O as processResponsesStream, On as detachPartialSnapshot, P as hasRecoveryOutput, Pn as readOpenAICompletionsContentDeltas, Q as isTimingItem, Rn as withOpenAIErrorResponseHook, S as enforceCodeModeResponsesToolSurface, Sn as safeDebugValue, Tn as createOpenAIProviderAcceptanceHook, U as cloneResponsesInputForPayloadHook, X as assertCompactedDeadlineRebuild, Z as captureCompactedDeadlineEvidence, _t as isSanitizedFrozenResponsesInput, a as applyResponsesServiceTierPricing, b as buildOpenAISdkClientOptions, bt as isProviderReplayContext, c as prepareResponsesTools, ct as hasSameResponsesInputPrefix, d as reconcileOpenAICompletionsToolChoice, dt as projectJsonObject, et as persistentChainLostError, f as reconcileOpenAIResponsesToolChoice, ft as projectJsonPair, g as resolveOpenAISimpleReasoningEffort, h as resolveOpenAIRequestReasoning, ht as sanitizeResponsesImagePayload, it as recordResponsesTiming, j as RESPONSES_BOOKKEEPING_TIMEOUT_MS, jn as log, l as prepareOpenAITools, lt as jsonValuesEqual, m as resolveOpenAICompletionsSwitchOnly, mt as projectedJsonEqual, n as createResponsesRequestFetch, nt as readResponsesInputReplayState, ot as restoreCompactedResponsesDeadline, p as toOpenAIResponsesToolChoice, pt as projectJsonValue, rt as recordResponsesInputReplay, st as getResponsesInputOrigin, tt as preserveCompactedTransition, u as projectOpenAITools, ut as matchesResponsesInputOrigin, v as assertCodeModeResponsesToolSurface, vt as buildOpenAIResponsesReasoningReplayMetadata, w as getCompat, wn as GEMINI_THOUGHT_SIGNATURE_VALIDATOR_SKIP, x as buildOpenAISdkRequestOptions, xn as observeResponsesTransportFailure, xt as providerReplayContextMatches, y as buildOpenAIClientHeaders, yt as buildProviderReplayContext, z as resolveNextResponsesEncryptedContentAttempt } from "./openai-responses-request-fetch-KPKQ4-YE.mjs";
import { D as withProviderResponseHook, M as createToolArgumentPreviewSchedule, P as parseStreamingJson, T as transportAbortError, b as parseTerminalToolCallArguments, c as createWritableTransportEventStream, d as finalizeTerminalToolCallArguments, f as finalizeTransportStream, j as shortHash, p as iterateModelStream, r as awaitProviderLifecycleCallback, u as failTransportStream, w as throwIfModelStreamAborted, x as prepareProviderResponseStream, y as notifyProviderStreamOpened } from "./transport-stream-shared-DQu35HIO.mjs";
import { t as mapOpenAIStopReason } from "./openai-stop-reason-cA0GUHlU.mjs";
import { t as notifyLlmRequestActivity } from "./llm-request-activity-v1liRqNt.mjs";
import { a as withFirstStreamEventTimeout, i as getFirstStreamEventTimeoutMs, r as getFirstStreamEventTimeoutHandler, t as createFirstStreamEventAbortController } from "./stream-first-event-timeout-C7XgBoO4.mjs";
import { n as writeStableStringify, t as stableStringify } from "./stable-stringify-CTaXIPBx.mjs";
import { t as boundResponseBody } from "./streaming-byte-guard-OjEXwJ63.mjs";
import { a as supportsResponsesAudioInput, i as projectProviderMessages, o as transformProviderMessages, t as createAssistantOutput } from "./assistant-output-Blcg61op.mjs";
import { t as buildGuardedModelFetch } from "./host-policy-DF61Oy5o.mjs";
import { hasMutableModelPayloadHook, modelRequestBodyState, prepareModelRequestBody } from "./internal/model-request-body.mjs";
import { c as readNonEmptyStringPreservingWhitespace, t as hasNonEmptyString } from "./string-coerce-D3Lb6m8f.mjs";
import { i as sortPromptCacheToolsByName } from "./prompt-cache-stability-DziIyltE.mjs";
import { a as isOpenAICodexResponsesModel, d as isAzureOpenAICompatibleHost, f as resolveOpenAICompletionsResponseFormat, i as isNativeOpenAIEndpoint, m as shouldOmitOllamaCompatResponseFormat, n as detectOpenAICompletionsCompat, p as resolveOpenAIResponsesTextFormat, r as isKnownOpenAIEndpoint, s as resolveOpenAICompletionsCompat, t as clearOpenAICompletionsToolFields, u as usesNativeOpenAICodexResponsesBackend } from "./openai-completions-compat-DdWLXsM4.mjs";
import { E as isOpenAIGpt6Model, N as supportsOpenAITemperature, R as resolveOpenAIThinkingApi, S as applyOpenAICompletionsToolReasoning, c as OpenAIResponsesWebSocketPostDispatchError, d as RESPONSES_SYSTEM_PROMPT, l as OpenAIResponsesWebSocketPreDispatchError, r as OPENAI_CODEX_RESPONSES_DEFAULT_INSTRUCTIONS, s as OPENAI_RESPONSES_TOOL_CALL_PROVIDERS, t as AZURE_RESPONSES_FIRST_EVENT_TIMEOUT_MS, u as OpenAIResponsesWebSocketSafeRetryError, v as responsesServiceTierObserver, x as nextResponsesServiceTier, y as isResponsesServiceTierRejection } from "./openai-responses-contracts-DbcCqclz.mjs";
import { i as asPositiveFiniteNumber, n as asNonNegativeFiniteNumber, r as asNonNegativeInteger } from "./number-coercion-6oMkiEUS.mjs";
import { d as truncateUtf16Safe } from "./provider-error-Dd_IMKOn.mjs";
import { a as observesStreamedReasoning, i as isEchoedReasoningField, n as findEchoedReasoningFields, o as reasoningEchoRejected, r as findRejectedReasoningField, s as requiresReasoningContentReplay, t as deleteReasoningField } from "./openai-completions-reasoning-replay-XE3k_G_k.mjs";
import { isGoogleThinkingLevelModel } from "./internal/google-model-family.mjs";
import "./types.mjs";
import { t as sanitizeSurrogates } from "./sanitize-unicode-BLMKjmov.mjs";
import { f as normalizeToolSchema, n as resolveOpenAIStrictToolSetting, o as prepareOpenAIFunctionTool, p as withPreparedToolSchemaNormalization, t as prepareOpenAIToolParameterNormalizer } from "./openai-tool-schema-XB2sClQ3.mjs";
import { i as resolveOpenAIPromptCacheParams } from "./openai-prompt-cache-D9iB1_Am.mjs";
import { i as promptCachePrewarmRefusal } from "./anthropic-prewarm-1ZsWA-Xo.mjs";
import { d as hasOnlyResponsesFunctionTools, r as emitModelTransportDebug, t as formatModelTransportDebugBaseUrl } from "./diagnostics-tYzvzZvM.mjs";
import { o as supportsModelTools } from "./transport-utils-BkUZSROv.mjs";
import { r as appendAssistantThinking } from "./event-stream-CDR7Sa9j.mjs";
import { i as parse, n as preprocess, r as postprocess, t as gfmTable } from "./syntax-Owb6sK96.mjs";
import { n as resolveAzureDeploymentNameFromMap } from "./azure-deployment-map-CI95xQGi.mjs";
import { i as resolveOpenAIResponsesCacheRetention, n as resolveProviderSimpleCompletionHeaders, r as resolveProviderTransportTurnState, t as filterProviderTurnHeadersForExplicitOpencodeSession } from "./provider-transport-turn-state-DLzFkdKd.mjs";
import "./src-DsEMFSMd.mjs";
import { C as sha256Hex, S as redactIdentifier, w as sha256StableValue } from "./tool-schema-json-projection-CwhTfTNS.mjs";
import { PROVIDER_STATE_SCOPE, PROVIDER_STATE_SOURCE, getSessionResourceOwnerId, registerSessionResourceCleanup } from "./internal/session-resources.mjs";
import { a as readCompatPayloadBoolean, h as supportsNativeOpenAIResponsesEndpoint, l as resolveOpenAIResponsesPayloadPolicy, p as hasPersistentReasoningRoute, s as resolveOpenAIRequestTierForPricing, t as applyOpenAIResponsesPayloadPolicy } from "./openai-responses-payload-policy-CXAdf197.mjs";
import { n as withResponsesRequestAcceptance, r as createResponsesPromptEgressObserver, t as responsesRequestLifecycle } from "./openai-responses-request-lifecycle-D6wgyjHf.mjs";
import { n as resolveOpencodeSessionHeaders } from "./session-affinity-wP55w4lC.mjs";
import { createHash, randomUUID } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
const DEFAULT_BUDGET_OPTIONS = {};
const ASCII_RUN_OR_NON_ASCII_CODE_POINT_RE = /[\p{ASCII}]+|[^\p{ASCII}]/gu;
const WEIGHTED_CJK_RANGES = [
	[
		[183, 183],
		[12288, 12703],
		[19968, 40869],
		[44032, 55215],
		[65281, 65376]
	],
	[
		[4352, 4607],
		[11904, 12287],
		[12704, 19967],
		[40870, 40959],
		[40960, 42239],
		[42752, 42759],
		[43360, 43391],
		[55216, 55295],
		[63744, 64255]
	],
	[
		[711, 711],
		[713, 715],
		[729, 729],
		[746, 747],
		[773, 773],
		[803, 803],
		[65040, 65103],
		[65377, 65500],
		[65504, 65510]
	],
	[[119648, 119665]],
	[
		[94176, 94207],
		[94208, 101647],
		[110576, 110591],
		[110592, 111359],
		[127488, 127743],
		[131072, 195103],
		[196608, 210047]
	]
];
const WEIGHTED_CJK_RE = /* @__PURE__ */ (() => new RegExp(`[${WEIGHTED_CJK_RANGES.flatMap((ranges) => ranges.map(([start, end]) => `\\u{${start.toString(16)}}-\\u{${end.toString(16)}}`)).join("")}]`, "u"))();
const CJK_CATEGORY = /* @__PURE__ */ (() => {
	const maxCodePoint = Math.max(...WEIGHTED_CJK_RANGES.flatMap((ranges) => ranges.map(([, end]) => end)));
	const categories = new Uint8Array(maxCodePoint + 1);
	for (const [bucket, ranges] of WEIGHTED_CJK_RANGES.entries()) for (const [start, end] of ranges) categories.fill(bucket + 1, start, end + 1);
	return categories;
})();
function estimateStringChars(text) {
	return estimateStringCharsWithMinimumRawWeight(text);
}
function estimateStringCharsWithMinimumRawWeight(text, options = DEFAULT_BUDGET_OPTIONS) {
	const minimumRawWeight = Math.max(1, options.minimumRawWeight ?? 1);
	if (minimumRawWeight !== 1 && minimumRawWeight !== 2) {
		let chars = 0;
		for (const match of text.matchAll(ASCII_RUN_OR_NON_ASCII_CODE_POINT_RE)) {
			const segment = match[0];
			const minimumChars = Math.ceil(segment.length * minimumRawWeight);
			chars += segment.charCodeAt(0) <= 127 ? minimumChars : Math.max(estimateStringChars(segment), minimumChars);
		}
		return chars;
	}
	const firstWeighted = text.search(WEIGHTED_CJK_RE);
	if (firstWeighted < 0) return text.length * minimumRawWeight;
	let common = 0;
	let rareBmp = 0;
	let twoToken = 0;
	let threeTokenSupplementary = 0;
	let supplementary = 0;
	for (let index = firstWeighted; index < text.length; index += 1) {
		let codePoint = text.charCodeAt(index);
		if (codePoint < 128) continue;
		if (codePoint >= 55296 && codePoint <= 56319) {
			const low = text.charCodeAt(index + 1);
			if (low >= 56320 && low <= 57343) {
				codePoint = 65536 + (codePoint - 55296) * 1024 + low - 56320;
				index += 1;
			}
		}
		switch (CJK_CATEGORY[codePoint]) {
			case 1:
				common += 1;
				break;
			case 2:
				rareBmp += 1;
				break;
			case 3:
				twoToken += 1;
				break;
			case 4:
				threeTokenSupplementary += 1;
				break;
			case 5: supplementary += 1;
		}
	}
	return text.length * minimumRawWeight + common * (4 - minimumRawWeight) + rareBmp * (12 - minimumRawWeight) + twoToken * (8 - minimumRawWeight) + threeTokenSupplementary * (12 - 2 * minimumRawWeight) + supplementary * (16 - 2 * minimumRawWeight);
}
// packages/markdown-core/src/markdown-code-regions.ts
function findMarkdownCodeRegions(text, options) {
	if (!/[`~\t]| {4}/u.test(text)) return [];
	const parser = parse({ extensions: [{ disable: { null: ["htmlFlow", "htmlText"] } }, gfmTable()] });
	const ignoreInlineCode = options?.ignoreInlineCode;
	if (ignoreInlineCode) {
		const backtick = "`".charCodeAt(0);
		const constructs = parser.constructs.text[backtick];
		if (Array.isArray(constructs)) {
			for (const [index, construct] of constructs.entries()) if (construct.name === "codeText") constructs[index] = {
				...construct,
				tokenize(effects, ok, nok) {
					const start = this.now().offset;
					return construct.tokenize.call(this, effects, (code) => ignoreInlineCode(start, this.now().offset) ? nok(code) : ok(code), nok);
				}
			};
		}
	}
	const events = postprocess(parser.document().write(preprocess()(text, void 0, true)));
	const regions = [];
	let imageDepth = 0;
	for (const [phase, token] of events) {
		if (token.type === "image") imageDepth += phase === "enter" ? 1 : -1;
		if (options?.includeFenceBounds && phase === "enter" && token.type === "codeFencedFence") {
			const region = regions.at(-1);
			if (!region?.block) continue;
			if (region.fence) region.fence.closeStart = token.start.offset;
			else region.fence = { openEnd: token.end.offset };
		}
		if (phase === "enter" && imageDepth === 0 && (token.type === "codeText" || token.type === "codeFenced" || token.type === "codeIndented")) regions.push({
			start: token.start.offset,
			end: token.end.offset,
			block: token.type !== "codeText"
		});
	}
	return regions;
}
// packages/ai/src/transports/deepseek-dsml-grammar.ts
const DEEPSEEK_DSML_MARKERS = [
	"|",
	"｜",
	"｜｜"
].flatMap((bar) => [`${bar}DSML${bar}`, `${bar}DSML${bar} `]);
const DEEPSEEK_DSML_TOOL_WRAPPER_KINDS = [
	"calls",
	"tool_calls",
	"tool_call",
	"function_calls"
];
const DEEPSEEK_DSML_TOOL_OPEN_TOKENS = DEEPSEEK_DSML_MARKERS.flatMap((marker) => DEEPSEEK_DSML_TOOL_WRAPPER_KINDS.map((kind) => `<${marker}${kind}>`));
const DEEPSEEK_DSML_MARKER_PATTERN = `(${DEEPSEEK_DSML_MARKERS.map((marker) => marker.replaceAll("|", "\\|")).join("|")})`;
function findEarliestDsmlToken(text, tokens, fromIndex = 0) {
	let best = null;
	for (const token of tokens) {
		const index = text.indexOf(token, fromIndex);
		if (index !== -1 && (!best || index < best.index)) best = {
			index,
			token
		};
	}
	return best;
}
function longestDsmlTokenPrefixSuffixLength(text, tokens, maxTokenLength) {
	const maxLength = Math.min(text.length, maxTokenLength - 1);
	for (let length = maxLength; length > 0; length--) {
		const suffix = text.slice(text.length - length);
		if (tokens.some((token) => token.startsWith(suffix))) return length;
	}
	return 0;
}
// packages/ai/src/transports/deepseek-text-filter.ts
const DSML_ELEMENT_NAMES = [
	...DEEPSEEK_DSML_TOOL_WRAPPER_KINDS,
	"tool_use_error",
	"invoke",
	"parameter"
];
const ATTRIBUTE = `\\s+[A-Za-z_][\\w-]*=(?:"[^"]*"|'[^']*'|[^\\s"'<>]+)`;
const DSML_TAG_RE = new RegExp(`<(/?)${DEEPSEEK_DSML_MARKER_PATTERN}(${DSML_ELEMENT_NAMES.join("|")})((?:${ATTRIBUTE})*)\\s*>`, "g");
const PARTIAL_ATTRIBUTES_RE = new RegExp(`^(?:${ATTRIBUTE})*(?:\\s+(?:[A-Za-z_][\\w-]*(?:=(?:"[^"]*|'[^']*|[^\\s"'<>]*))?)?)?$`);
const PARTIAL_CLOSE_RE = /^\s*$/;
const MAX_PENDING_CODE_DECISION = 2048;
function findDsmlTag(text, matches = () => true) {
	DSML_TAG_RE.lastIndex = 0;
	for (let match = DSML_TAG_RE.exec(text); match; match = DSML_TAG_RE.exec(text)) {
		const [tag, slash, marker = "", name = "", attributes] = match;
		if (slash && attributes) continue;
		const found = {
			index: match.index,
			length: tag.length,
			closing: Boolean(slash),
			marker,
			name
		};
		if (matches(found)) return found;
	}
	return null;
}
function isPartialDsmlTag(tail, final) {
	const closing = tail.startsWith("</");
	const rest = tail.slice(closing ? 2 : 1);
	return DEEPSEEK_DSML_MARKERS.some((marker) => {
		if (!rest.startsWith(marker)) return !final && marker.startsWith(rest);
		const afterMarker = rest.slice(marker.length);
		if (!afterMarker) return !final;
		return DSML_ELEMENT_NAMES.some((name) => {
			if (name.startsWith(afterMarker)) return true;
			if (!afterMarker.startsWith(name)) return false;
			const afterName = afterMarker.slice(name.length);
			return (closing ? PARTIAL_CLOSE_RE : PARTIAL_ATTRIBUTES_RE).test(afterName);
		});
	});
}
function findPartialDsmlTagStart(text, final) {
	for (let start = text.indexOf("<"); start !== -1; start = text.indexOf("<", start + 1)) if (isPartialDsmlTag(text.slice(start), final)) return start;
}
function classifyCode(text, index, decide) {
	const covers = (source) => findMarkdownCodeRegions(source).some((region) => region.start <= index && index < region.end);
	if (covers(text)) return "code";
	if (decide) return "text";
	const runs = new Set(text.slice(0, index).match(/`+/g)?.map((run) => run.length));
	for (const length of runs) if (covers(text + "`".repeat(length))) return "pending";
	return "text";
}
function createDeepSeekTextFilter() {
	let buffer = "";
	let source = "";
	let open;
	let pending = false;
	const consume = (final, settle = false) => {
		const output = [];
		pending = false;
		const take = (length, visible) => {
			const text = buffer.slice(0, length);
			buffer = buffer.slice(length);
			source += text;
			if (visible && text) output.push(text);
		};
		const classify = (index) => classifyCode(source + buffer, source.length + index, final || settle || buffer.length - index > MAX_PENDING_CODE_DECISION);
		for (;;) {
			if (!buffer) return output;
			if (open) {
				const { marker, name } = open;
				const close = findDsmlTag(buffer, (tag) => tag.closing && tag.marker === marker && tag.name === name);
				const partialStart = final ? void 0 : findPartialDsmlTagStart(buffer, false);
				if (close && (partialStart === void 0 || close.index <= partialStart)) {
					take(close.index + close.length, false);
					open = void 0;
					continue;
				}
				take(partialStart ?? buffer.length, false);
				if (final) open = void 0;
				return output;
			}
			const tag = findDsmlTag(buffer);
			const partialStart = findPartialDsmlTagStart(buffer, final);
			if (tag && (partialStart === void 0 || tag.index <= partialStart)) {
				const code = classify(tag.index);
				if (code === "code") {
					take(tag.index + tag.length, true);
					continue;
				}
				take(tag.index, true);
				if (code === "pending") {
					pending = true;
					return output;
				}
				take(tag.length, false);
				open = tag.closing ? void 0 : tag;
				continue;
			}
			if (partialStart !== void 0 && final && classify(partialStart) === "code") {
				take(buffer.length, true);
				return output;
			}
			take(partialStart ?? buffer.length, true);
			if (final) take(buffer.length, false);
			return output;
		}
	};
	return {
		push(chunk) {
			buffer += chunk;
			if (pending && !/[`\n]/.test(chunk) && buffer.length <= MAX_PENDING_CODE_DECISION) return [];
			return consume(false);
		},
		settle() {
			return consume(false, true);
		},
		flush() {
			return consume(true);
		}
	};
}
// packages/ai/src/transports/model-max-tokens-params.ts
const MAX_TOKENS_PARAM_KEYS = [
	"maxTokens",
	"max_completion_tokens",
	"max_tokens"
];
function resolveMaxTokensParam(params) {
	if (!params) return;
	for (const key of MAX_TOKENS_PARAM_KEYS) {
		const resolved = asNonNegativeFiniteNumber(params[key]);
		if (resolved !== void 0) return resolved;
	}
}
function canonicalizeMaxTokensParam(params) {
	let resolved;
	for (const source of params.sources) {
		const sourceValue = resolveMaxTokensParam(source);
		if (sourceValue !== void 0) resolved = sourceValue;
	}
	if (resolved === void 0) return;
	for (const key of MAX_TOKENS_PARAM_KEYS) delete params.merged[key];
	params.merged.maxTokens = resolved;
}
// packages/ai/src/transports/openai-compatible-conversation-turn.ts
function hasNonEmptyMessageContent(content) {
	if (hasNonEmptyString(content)) return true;
	if (!Array.isArray(content)) return false;
	return content.some((part) => {
		if (!part || typeof part !== "object") return false;
		const record = part;
		if (record.type === "text") return hasNonEmptyString(record.text);
		return true;
	});
}
function hasOpenAICompatibleConversationTurn(messages) {
	if (!Array.isArray(messages)) return false;
	return messages.some((message) => {
		if (!message || typeof message !== "object") return false;
		const record = message;
		if (record.role === "user") return hasNonEmptyMessageContent(record.content);
		if (record.role === "assistant") {
			if (hasNonEmptyMessageContent(record.content)) return true;
			const toolCalls = record.tool_calls;
			return Array.isArray(toolCalls) && toolCalls.some((toolCall) => toolCall && typeof toolCall === "object");
		}
		return false;
	});
}
// packages/ai/src/transports/openai-completions-cache-control.ts
const shapedPayloads = /* @__PURE__ */ new WeakSet();
function resolveCompletionsCacheControl(compat, retention, openRouterRoute) {
	if (compat.cacheControlFormat !== "anthropic" || retention === "none") return;
	return {
		type: "ephemeral",
		...retention === "long" && compat.supportsLongCacheRetention && (openRouterRoute || compat.configuredSupportsLongCacheRetention === true) ? { ttl: "1h" } : {}
	};
}
/**
* The lifetime the payload's Anthropic cache markers request: `ttl: "1h"` when every marker asks
* for it, else the 5-minute ephemeral default, which then bounds the cached tail. Undefined when
* the payload carries no marker, or when the route's marker is system-only (OpenRouter Gemini
* caches for the provider's own window, not an Anthropic tier).
*/
function readCompletionsCacheWriteTtl(payload, compat) {
	if (compat.cacheControlSystemOnly) return;
	const tools = Array.isArray(payload.tools) ? payload.tools.filter(isRecord) : [];
	const blocks = (Array.isArray(payload.messages) ? payload.messages : []).filter(isRecord).flatMap((message) => Array.isArray(message.content) ? message.content.filter(isRecord) : []);
	const ttls = new Set([...tools, ...blocks].map((record) => record.cache_control).filter((marker) => isRecord(marker) && marker.type === "ephemeral").map((marker) => isRecord(marker) && marker.ttl === "1h" ? "1h" : "5m"));
	return ttls.has("5m") ? "5m" : ttls.has("1h") ? "1h" : void 0;
}
function applyCompletionsAnthropicCacheControl(payload, cacheControl = { type: "ephemeral" }, cacheOptOutIndexes = /* @__PURE__ */ new Set(), markTools = true, markMessages = true, systemOnly = false, sharedSystemCheckpoint = false) {
	if (shapedPayloads.has(payload)) return;
	shapedPayloads.add(payload);
	const messages = Array.isArray(payload.messages) ? payload.messages : [];
	const tools = Array.isArray(payload.tools) ? payload.tools : [];
	let lastToolIndex = -1;
	for (let index = 0; index < tools.length; index++) {
		const tool = tools[index];
		if (isRecord(tool)) {
			lastToolIndex = index;
			if (Object.hasOwn(tool, "cache_control")) {
				const unmarked = { ...tool };
				delete unmarked.cache_control;
				tools[index] = unmarked;
			}
		}
	}
	const blocks = messages.filter(isRecord).flatMap((message) => Array.isArray(message.content) ? message.content.filter(isRecord) : []);
	for (const block of blocks) delete block.cache_control;
	if (!cacheControl) return;
	const markText = (message, splitBoundary) => {
		if (typeof message.content === "string" && message.content) message.content = [{
			type: "text",
			text: message.content
		}];
		const content = message.content;
		if (!Array.isArray(content)) return false;
		for (let i = content.length - 1; i >= 0; i--) {
			const block = content[i];
			if (!isRecord(block) || block.type !== "text" || typeof block.text !== "string" || !block.text) continue;
			const split = splitBoundary ? splitSystemPromptCacheBoundaryForWire(block.text) : void 0;
			if (split) {
				content.splice(i, 1, ...split.stablePrefix ? [{
					type: "text",
					text: split.stablePrefix,
					cache_control: cacheControl
				}] : [], ...split.dynamicSuffix ? [{
					type: "text",
					text: split.dynamicSuffix
				}] : []);
				if (!split.stablePrefix) return false;
			} else block.cache_control = cacheControl;
			return true;
		}
		return false;
	};
	if (!systemOnly && markTools && lastToolIndex >= 0) tools[lastToolIndex] = {
		...tools[lastToolIndex],
		cache_control: cacheControl
	};
	if (!markMessages) return;
	const system = messages.find((message) => isRecord(message) && (message.role === "system" || message.role === "developer"));
	if (isRecord(system)) {
		markText(system, true);
		if (sharedSystemCheckpoint && Array.isArray(system.content)) {
			const openingTurn = !messages.some((message) => isRecord(message) && message.role === "assistant");
			for (let i = 0; i < system.content.length; i++) {
				const block = system.content[i];
				if (!isRecord(block) || block.type !== "text" || typeof block.text !== "string") continue;
				const raw = block.text;
				const wireText = stripSystemPromptRelocatableBoundary(raw);
				const seam = splitSystemPromptRelocatableBoundary(raw);
				const start = raw.indexOf(SYSTEM_PROMPT_RELOCATABLE_BOUNDARY);
				if (!seam?.relocatable || start < 0) {
					block.text = wireText;
					continue;
				}
				const sharedText = raw.slice(0, start);
				const runtimeText = wireText.slice(sharedText.length);
				system.content.splice(i, 1, ...sharedText ? [openingTurn ? {
					type: "text",
					text: sharedText,
					cache_control: cacheControl
				} : {
					type: "text",
					text: sharedText
				}] : [], ...runtimeText ? [{
					type: "text",
					text: runtimeText
				}] : []);
				break;
			}
		}
	}
	if (systemOnly) return;
	for (let i = messages.length - 1; i >= 0; i--) {
		const message = messages[i];
		if (!cacheOptOutIndexes.has(i) && isRecord(message) && (message.role === "user" || message.role === "tool") && markText(message, false)) return;
	}
}
// packages/ai/src/transports/openai-completions-string-content.ts
function flattenCompletionMessagesToStringContent(messages) {
	return messages.map((message) => {
		const record = asOptionalObjectRecord(message);
		const content = record?.content;
		if (!Array.isArray(content)) return message;
		const textParts = [];
		for (const item of content) {
			const part = asOptionalObjectRecord(item);
			if (part?.type !== "text" || typeof part.text !== "string") return message;
			textParts.push(part.text);
		}
		return {
			...record,
			content: textParts.join("\n")
		};
	});
}
function stripCompletionMessagesToRoleContent(messages) {
	return messages.map((message) => {
		const record = asOptionalRecord(message);
		if (!record) return message;
		return {
			...Object.hasOwn(record, "role") ? { role: record.role } : {},
			...Object.hasOwn(record, "content") ? { content: record.content } : {}
		};
	});
}
// packages/ai/src/providers/openai-completions-tool-calls.ts
const MAX_BUFFERED_TOOL_CALL_ARGUMENT_BYTES = 256e3;
const MAX_BUFFERED_LEGACY_FOLLOWING_DELTA_BYTES = 256e3;
const MAX_BUFFERED_LEGACY_FOLLOWING_DELTAS = 1024;
function oversizedToolCallArgumentsError() {
	return Object.assign(/* @__PURE__ */ new Error("Exceeded tool-call argument buffer limit"), { errorCode: OVERSIZED_TOOL_CALL_ARGUMENTS_ERROR_CODE });
}
function createOpenAIEncryptedToolCallReasoningTracker() {
	const firstBlocks = /* @__PURE__ */ new Map();
	const pendingDetails = /* @__PURE__ */ new Map();
	return {
		rememberToolCall(id, block, previousId = id) {
			const previous = firstBlocks.get(previousId);
			if (previousId !== id && previous?.block === block) {
				firstBlocks.delete(previousId);
				if (previous.signature && block.thoughtSignature === previous.signature) delete block.thoughtSignature;
			}
			if (!id || firstBlocks.has(id)) return;
			const pendingDetail = pendingDetails.get(id);
			firstBlocks.set(id, {
				block,
				signature: pendingDetail
			});
			if (pendingDetail) {
				delete block.thoughtSignatureFormat;
				block.thoughtSignature = pendingDetail;
				pendingDetails.delete(id);
			}
		},
		consumeDetails(details) {
			if (!Array.isArray(details)) return;
			for (const detail of details) {
				if (!isRecord(detail) || detail.type !== "reasoning.encrypted" || typeof detail.id !== "string" || detail.id.length === 0 || typeof detail.data !== "string" || detail.data.length === 0) continue;
				const serializedDetail = JSON.stringify(detail);
				const matchingBlock = firstBlocks.get(detail.id);
				if (matchingBlock) {
					matchingBlock.signature = serializedDetail;
					delete matchingBlock.block.thoughtSignatureFormat;
					matchingBlock.block.thoughtSignature = serializedDetail;
				} else pendingDetails.set(detail.id, serializedDetail);
			}
		}
	};
}
function hasObservableContent(value) {
	if (typeof value === "string") return value.length > 0;
	if (Array.isArray(value)) return value.some(hasObservableContent);
	if (isRecord(value)) return Object.entries(value).some(([field, nestedValue]) => field !== "type" && field !== "id" && field !== "index" && hasObservableContent(nestedValue));
	return false;
}
function hasOpenAICompletionsDeltaContent(delta) {
	return Object.entries(delta).some(([field, value]) => field !== "role" && hasObservableContent(value));
}
function createOpenAICompletionsToolCallDeltaNormalizer() {
	let sawModernToolCall = false;
	let pendingLegacyArgumentBytes = 0;
	let pendingFollowingDeltaBytes = 0;
	let pendingLegacyToolCall;
	const modernArguments = /* @__PURE__ */ new Map();
	const pendingFollowingDeltas = [];
	const settle = () => {
		if ([...new Set(modernArguments.values())].some((state) => state.nullOnly)) parseTerminalToolCallArguments(null);
	};
	const rejectSettledNullArguments = (finishReason) => {
		if (finishReason) settle();
	};
	const takePendingFollowingDeltas = () => {
		pendingFollowingDeltaBytes = 0;
		return pendingFollowingDeltas.splice(0).map((delta) => ({
			delta,
			toolCalls: []
		}));
	};
	const normalize = (delta, finishReason) => {
		const normalized = normalizeDelta(delta, finishReason);
		rejectSettledNullArguments(finishReason);
		return normalized;
	};
	normalize.settle = settle;
	return normalize;
	function normalizeDelta(delta, finishReason) {
		const ordinaryDelta = { ...delta };
		delete ordinaryDelta.function_call;
		delete ordinaryDelta.tool_calls;
		if (delta.tool_calls && delta.tool_calls.length > 0) {
			const toolCalls = delta.tool_calls.map((rawToolCall) => {
				const rawArguments = rawToolCall.function?.arguments;
				const toolCall = rawArguments === void 0 || rawArguments === null || typeof rawArguments === "string" ? rawToolCall : {
					...rawToolCall,
					function: {
						...rawToolCall.function,
						arguments: JSON.stringify(parseTerminalToolCallArguments(rawArguments))
					}
				};
				const index = typeof toolCall.index === "number" ? toolCall.index : void 0;
				const state = (index === void 0 ? void 0 : modernArguments.get(index)) ?? (toolCall.id ? modernArguments.get(toolCall.id) : void 0) ?? {
					bytes: 0,
					pendingHighSurrogate: false,
					sawArguments: false,
					nullOnly: false
				};
				if (index !== void 0) modernArguments.set(index, state);
				if (toolCall.id) modernArguments.set(toolCall.id, state);
				const argumentDelta = toolCall.function?.arguments ?? "";
				if (rawArguments === null) state.nullOnly = !state.sawArguments;
				else if (argumentDelta.length > 0) {
					state.sawArguments = true;
					state.nullOnly = false;
				}
				const append = measureUtf8AppendBytes(state.pendingHighSurrogate, argumentDelta);
				state.bytes += append.bytes;
				if (state.bytes > MAX_BUFFERED_TOOL_CALL_ARGUMENT_BYTES) throw oversizedToolCallArgumentsError();
				state.pendingHighSurrogate = append.endsWithHighSurrogate;
				return toolCall;
			});
			const precedingDeltas = takePendingFollowingDeltas();
			sawModernToolCall = true;
			pendingLegacyArgumentBytes = 0;
			pendingLegacyToolCall = void 0;
			rejectSettledNullArguments(finishReason);
			return [...precedingDeltas, {
				delta: ordinaryDelta,
				toolCalls
			}];
		}
		const functionCall = delta.function_call;
		if (sawModernToolCall || !functionCall && !pendingLegacyToolCall) return [{
			delta: ordinaryDelta,
			toolCalls: []
		}];
		const hadPendingLegacyCall = pendingLegacyToolCall !== void 0;
		const leadingDeltas = [];
		if (hasOpenAICompletionsDeltaContent(ordinaryDelta)) {
			if (hadPendingLegacyCall) {
				const nextDeltaBytes = Buffer.byteLength(JSON.stringify(ordinaryDelta), "utf8");
				if (pendingFollowingDeltaBytes + nextDeltaBytes > MAX_BUFFERED_LEGACY_FOLLOWING_DELTA_BYTES || pendingFollowingDeltas.length >= MAX_BUFFERED_LEGACY_FOLLOWING_DELTAS) throw new Error("Exceeded legacy tool-call content buffer limit");
				pendingFollowingDeltaBytes += nextDeltaBytes;
				pendingFollowingDeltas.push(ordinaryDelta);
			} else leadingDeltas.push({
				delta: ordinaryDelta,
				toolCalls: []
			});
		}
		if (functionCall && (functionCall.name || functionCall.arguments)) {
			const nextFunctionName = pendingLegacyToolCall?.function?.name ? void 0 : functionCall.name;
			const nextArgumentBytes = Buffer.byteLength(functionCall.arguments ?? "", "utf8") + Buffer.byteLength(nextFunctionName ?? "", "utf8");
			if (pendingLegacyArgumentBytes + nextArgumentBytes > MAX_BUFFERED_TOOL_CALL_ARGUMENT_BYTES) throw oversizedToolCallArgumentsError();
			pendingLegacyArgumentBytes += nextArgumentBytes;
			pendingLegacyToolCall ??= {
				index: 0,
				id: `call_${randomUUID().replaceAll("-", "").slice(0, 24)}`,
				type: "function",
				function: {}
			};
			const pendingFunction = pendingLegacyToolCall.function ??= {};
			if (nextFunctionName) pendingFunction.name = nextFunctionName;
			if (functionCall.arguments) pendingFunction.arguments = (pendingFunction.arguments ?? "") + functionCall.arguments;
		}
		if (!pendingLegacyToolCall) return leadingDeltas.length > 0 ? leadingDeltas : [{
			delta: ordinaryDelta,
			toolCalls: []
		}];
		if (finishReason === "function_call") {
			const confirmedLegacyToolCall = pendingLegacyToolCall;
			pendingLegacyToolCall = void 0;
			pendingLegacyArgumentBytes = 0;
			return [
				...leadingDeltas,
				{
					delta: {},
					toolCalls: [confirmedLegacyToolCall]
				},
				...takePendingFollowingDeltas()
			];
		}
		if (finishReason) {
			pendingLegacyArgumentBytes = 0;
			pendingLegacyToolCall = void 0;
			return [...leadingDeltas, ...takePendingFollowingDeltas()];
		}
		return leadingDeltas;
	}
}
function finalizeOpenAICompletionsToolCalls(output, options = {}) {
	const isToolCall = (block) => block.type === "toolCall";
	const hasToolCalls = output.content.some(isToolCall);
	if (output.stopReason === "toolUse" && !hasToolCalls) output.stopReason = "stop";
	if (output.stopReason === "stop" && hasToolCalls && options.allowSilentToolCallPromotion !== false && !output.content.some((block) => block.type === "text" && block.text.trim().length > 0)) output.stopReason = "toolUse";
	if (output.stopReason !== "toolUse") {
		if (hasToolCalls) output.content = output.content.filter((block) => !isToolCall(block));
		return;
	}
	const toolCalls = output.content.filter(isToolCall);
	const rejectToolCalls = () => {
		output.stopReason = "error";
		output.errorMessage = "Provider returned an incomplete or malformed tool call";
		output.content = output.content.filter((candidate) => !isToolCall(candidate));
	};
	if (toolCalls.some((call) => typeof call.name !== "string" || call.name.trim().length === 0 || typeof call.partialJson !== "string" || call.partialJson.trim().length === 0)) {
		rejectToolCalls();
		return;
	}
	try {
		finalizeTerminalToolCallArguments(toolCalls, (call) => call.partialJson);
	} catch {
		rejectToolCalls();
		return;
	}
	for (let contentIndex = 0; contentIndex < output.content.length; contentIndex += 1) {
		const block = output.content[contentIndex];
		if (!block || !isToolCall(block)) continue;
		delete block.partialJson;
		options.onConfirmedToolCall?.(block, contentIndex);
	}
}
// packages/ai/src/transports/openai-completions-replay.ts
const GOOGLE_COMPAT_THOUGHT_SIGNATURE_ELLIPSIS_RE = /[\u2026]|\.\.\./;
const GOOGLE_COMPAT_THOUGHT_SIGNATURE_BASE64_RE = /^[A-Za-z0-9+/=]+$/;
function hasGoogleCompatThoughtSignatureTruncationFootprint(value) {
	return GOOGLE_COMPAT_THOUGHT_SIGNATURE_ELLIPSIS_RE.test(value) || GOOGLE_COMPAT_THOUGHT_SIGNATURE_BASE64_RE.test(value) && value.length % 4 !== 0;
}
function replayCompletionsToolCall(tool, model, google, sameRoute) {
	const call = {
		id: tool.id,
		type: "function",
		function: {
			name: tool.name,
			arguments: JSON.stringify(tool.arguments)
		}
	};
	const signature = sameRoute && tool.thoughtSignature;
	if (!signature || !tool.thoughtSignatureFormat && hasGoogleCompatThoughtSignatureTruncationFootprint(signature.trim())) return google && isGoogleThinkingLevelModel(model) ? {
		...call,
		extra_content: { google: { thought_signature: GEMINI_THOUGHT_SIGNATURE_VALIDATOR_SKIP } }
	} : call;
	if (!tool.thoughtSignatureFormat && signature.trimStart().startsWith("{")) return call;
	const field = { thought_signature: signature };
	switch (tool.thoughtSignatureFormat ?? (google ? "google" : "provider_specific_fields")) {
		case "google": return {
			...call,
			extra_content: { google: field }
		};
		case "function": return {
			...call,
			function: {
				...call.function,
				...field
			}
		};
		case "tool_call": return {
			...call,
			...field
		};
		case "provider_specific_fields": return {
			...call,
			provider_specific_fields: field
		};
		default: return call;
	}
}
const COMPLETIONS_REASONING_REPLAY_FIELDS = [
	"reasoning_details",
	"reasoning_content",
	"reasoning",
	"reasoning_text"
];
function sanitizeOpenRouterReasoningReplayFields(record) {
	const reasoningDetails = record.reasoning_details;
	if (typeof reasoningDetails === "string") {
		if (reasoningDetails.length > 0 && typeof record.reasoning !== "string") record.reasoning = reasoningDetails;
		delete record.reasoning_details;
	} else if (reasoningDetails !== void 0 && !Array.isArray(reasoningDetails)) delete record.reasoning_details;
	for (const field of ["reasoning", "reasoning_content"]) if (field in record && (typeof record[field] !== "string" || record[field] === "")) delete record[field];
	const reasoningText = record.reasoning_text;
	if (typeof reasoningText === "string" && reasoningText.length > 0 && typeof record.reasoning !== "string" && typeof record.reasoning_content !== "string") record.reasoning = reasoningText;
	delete record.reasoning_text;
}
function shouldPreserveOpenRouterReasoningReplay(model) {
	if (model.provider !== "openrouter") return true;
	const normalizedModelId = model.id.trim().toLowerCase();
	return !(normalizedModelId.startsWith("anthropic/") || normalizedModelId.startsWith("x-ai/"));
}
function applyCompletionsReplay(outgoingMessages, model, compat) {
	const preserveOpenRouterReasoning = compat.thinkingFormat === "openrouter" && shouldPreserveOpenRouterReasoningReplay(model);
	const preserveReasoningContent = compat.requiresReasoningContentOnAssistantMessages || compat.thinkingFormat === "deepseek" || compat.thinkingFormat === "zai" || (model.reasoning || observesStreamedReasoning(model)) && !isNativeOpenAIEndpoint(model) && shouldPreserveOpenRouterReasoningReplay(model) || requiresReasoningContentReplay(model.id);
	for (const message of outgoingMessages) {
		if (message.role !== "assistant") continue;
		if (preserveOpenRouterReasoning) sanitizeOpenRouterReasoningReplayFields(message);
		else {
			const record = message;
			const requiresReasoningContent = model.compat?.requiresReasoningContentOnAssistantMessages === true;
			if (preserveReasoningContent && requiresReasoningContent) {
				for (const field of [
					"reasoning_content",
					"reasoning",
					"reasoning_text"
				]) if (typeof record[field] === "string" && record[field].length > 0) {
					record.reasoning_content = record[field];
					break;
				}
			}
			for (const field of COMPLETIONS_REASONING_REPLAY_FIELDS) {
				if (preserveReasoningContent && field !== "reasoning_details" && (!requiresReasoningContent || field === "reasoning_content") && typeof record[field] === "string") continue;
				delete record[field];
			}
		}
	}
}
// packages/ai/src/openai-completions-messages.ts
function convertMessages(model, context, compat, options = {}) {
	const params = [];
	const nativeToolProtocol = options.supportsTools !== false && !options.strictMessageKeys;
	const nativeToolCalls = /* @__PURE__ */ new Map();
	const normalizeToolCallId = (id) => {
		if (id.includes("|")) return id.slice(0, id.indexOf("|")).replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 40);
		if (model.provider === "openai") return id.length > 40 ? truncateUtf16Safe(id, 40) : id;
		return id;
	};
	const transformedMessages = transformProviderMessages(context.messages, model, options.strictMessageKeys ? void 0 : normalizeToolCallId, options.strictMessageKeys ? "recorded" : "adjacent");
	let prompt;
	let systemMessage;
	if (context.systemPrompt) {
		const role = model.reasoning && compat.supportsDeveloperRole ? "developer" : "system";
		prompt = options.preserveSystemPromptCacheBoundary ? void 0 : prepareSystemPrompt(context.systemPrompt, context.preparedSystemPrompt);
		systemMessage = {
			role,
			content: prompt ? "" : sanitizeSurrogates(compat.cacheControlSharedSystem ? context.systemPrompt : stripSystemPromptRelocatableBoundary(context.systemPrompt))
		};
		params.push(systemMessage);
	}
	let lastRole = null;
	for (let i = 0; i < transformedMessages.length; i++) {
		const msg = transformedMessages[i];
		if (!msg) continue;
		if (compat.requiresAssistantAfterToolResult && lastRole === "toolResult" && msg.role === "user") params.push({
			role: "assistant",
			content: "I have processed the tool results."
		});
		if (isRuntimeContextMessage(msg)) {
			params.push({
				role: compat.supportsDeveloperRole ? "developer" : "user",
				content: sanitizeSurrogates(runtimeContextContentToText(msg.content))
			});
			if (msg.cacheCheckpoint === false) options.cacheOptOutIndexes?.add(params.length - 1);
		} else if (msg.role === "user") {
			let userParam;
			if (typeof msg.content === "string") userParam = {
				role: "user",
				content: sanitizeSurrogates(msg.content)
			};
			else {
				const content = msg.content.map((item) => {
					if (item.type === "text") return {
						type: "text",
						text: sanitizeSurrogates(item.text)
					};
					if (item.type === "audio") return {
						type: "input_audio",
						input_audio: {
							data: item.data,
							format: item.mimeType === "audio/wav" ? "wav" : "mp3"
						}
					};
					if (item.type === "video") return {
						type: "video_url",
						video_url: { url: `data:${item.mimeType};base64,${item.data}` }
					};
					return {
						type: "image_url",
						image_url: { url: `data:${item.mimeType};base64,${item.data}` }
					};
				});
				if (content.length === 0) continue;
				userParam = {
					role: "user",
					content
				};
			}
			if (msg.cacheCheckpoint === false) options.cacheOptOutIndexes?.add(params.length);
			params.push(userParam);
		} else if (msg.role === "assistant") {
			const assistantMsg = {
				role: "assistant",
				content: compat.requiresAssistantAfterToolResult ? "" : null
			};
			const assistantTexts = [];
			const mistralContent = options.replayMistralThinking && model.reasoning && !compat.requiresThinkingAsText && msg.provider === model.provider && msg.api === model.api && msg.model === model.id ? [] : void 0;
			const appendText = (text) => {
				assistantTexts.push(text);
				mistralContent?.push({
					type: "text",
					text
				});
			};
			const nonEmptyThinkingBlocks = [];
			let replaySignature;
			const toolCalls = [];
			msg.content.forEach((block) => {
				if (block.type === "text" && block.text.trim().length > 0) appendText(sanitizeSurrogates(block.text));
				else if (block.type === "thinking") {
					replaySignature ??= block.thinkingSignature;
					if (block.thinking.trim().length > 0) {
						nonEmptyThinkingBlocks.push(block);
						if (!block.redacted && !block.thinkingSignature) mistralContent?.push({
							type: "thinking",
							thinking: [{
								type: "text",
								text: sanitizeSurrogates(block.thinking)
							}]
						});
					}
				} else if (block.type === "toolCall") {
					const native = !options.declaredToolNames || options.declaredToolNames.has(block.name) || Reflect.get(block, NATIVE_HISTORICAL_TOOL_CALL) === true;
					nativeToolCalls.set(block.id, native);
					if (nativeToolProtocol && native) toolCalls.push(block);
					else appendText(formatReplayToolCall(block));
				}
			});
			if (mistralContent?.some((part) => part.type === "thinking")) Object.assign(assistantMsg, { content: mistralContent });
			else if (nonEmptyThinkingBlocks.length > 0 && compat.requiresThinkingAsText) assistantMsg.content = [{
				type: "text",
				text: nonEmptyThinkingBlocks.map((block) => sanitizeSurrogates(block.thinking)).join("\n\n")
			}, ...assistantTexts.map((text) => ({
				type: "text",
				text
			}))];
			else {
				const assistantText = assistantTexts.join("\n");
				if (assistantText.length > 0) assistantMsg.content = assistantText;
				const opaque = readReasoningOpaqueSignature(replaySignature);
				if (opaque) Object.assign(assistantMsg, { reasoning_opaque: opaque.reasoning_opaque });
				if (nonEmptyThinkingBlocks.length > 0) {
					const replayField = (field) => model.provider === "opencode-go" && field === "reasoning" ? "reasoning_content" : field;
					const signature = replayField(opaque ? opaque.field : nonEmptyThinkingBlocks.at(0)?.thinkingSignature);
					const observed = observesStreamedReasoning(model);
					const thinking = msg.content.filter((block) => block.type === "thinking");
					const fieldOf = (block) => replayField(readReasoningOpaqueSignature(block.thinkingSignature)?.field ?? block.thinkingSignature);
					const fields = observed ? [...new Set(thinking.map(fieldOf))] : [signature];
					for (const field of fields) {
						const value = observed ? thinking.filter((block) => fieldOf(block) === field).map((block) => block.thinking).join("") : nonEmptyThinkingBlocks.map((block) => block.thinking).join("\n");
						if (field && (!observed || value.trim())) assistantMsg[field] = value;
					}
				}
			}
			if (toolCalls.length > 0) {
				const sameRoute = msg.api === model.api && msg.provider === model.provider && msg.model === model.id;
				const google = model.provider === "google" || options.googleEndpoint === true;
				assistantMsg.tool_calls = toolCalls.map((toolCall) => replayCompletionsToolCall(toolCall, model, google, sameRoute));
				const reasoningDetails = toolCalls.flatMap((toolCall) => {
					const signature = toolCall.thoughtSignature;
					if (!signature || toolCall.thoughtSignatureFormat) return [];
					try {
						const parsed = JSON.parse(signature);
						return parsed ? [parsed] : [];
					} catch {
						return [];
					}
				});
				if (reasoningDetails.length > 0) assistantMsg.reasoning_details = reasoningDetails;
			}
			if (compat.requiresReasoningContentOnAssistantMessages && model.reasoning && assistantMsg.reasoning_content === void 0) assistantMsg.reasoning_content = "";
			const content = assistantMsg.content;
			if (!(content !== null && content !== void 0 && content.length > 0) && !assistantMsg.tool_calls) continue;
			params.push(assistantMsg);
		} else if (msg.role === "toolResult") {
			const imageContentParts = [];
			const textResults = [];
			let hasNativeResults = false;
			let j = i;
			while (j < transformedMessages.length) {
				const toolMsg = transformedMessages.at(j);
				if (toolMsg?.role !== "toolResult") break;
				const textResult = extractToolResultText(toolMsg.content);
				const mediaPlaceholder = describeToolResultMediaPlaceholder(toolMsg.content);
				const images = toolMsg.content.filter(isImageWithMediaPayload);
				const content = textResult.trim() ? textResult : mediaPlaceholder ?? "(no output)";
				const normalizedId = normalizeToolCallId(toolMsg.toolCallId);
				const isNativeResult = nativeToolCalls.get(toolMsg.toolCallId) ?? nativeToolCalls.get(normalizedId) ?? (preparedRequestSuffix.hasToolCall(context, toolMsg.toolCallId) || preparedRequestSuffix.hasToolCall(context, normalizedId));
				if (nativeToolProtocol && isNativeResult) {
					hasNativeResults = true;
					const toolResultMsg = {
						role: "tool",
						content,
						tool_call_id: preparedRequestSuffix.has(context) ? preparedRequestSuffix.toolCallId(context, toolMsg.toolCallId, normalizedId) : toolMsg.toolCallId
					};
					if (compat.requiresToolResultName && toolMsg.toolName) toolResultMsg.name = toolMsg.toolName;
					params.push(toolResultMsg);
				} else {
					const missing = options.strictMessageKeys && toolMsg.isError && asOptionalObjectRecord(toolMsg.details)?.openclawSyntheticMissingToolResult === true;
					textResults.push(formatReplayToolResult(toolMsg.toolCallId, toolMsg.toolName, content, missing));
				}
				if (images.length > 0 && model.input.includes("image")) {
					const boundedToolName = sanitizeSurrogates(truncateUtf16Safe(toolMsg.toolName ?? "", 64));
					imageContentParts.push({
						type: "text",
						text: `Image(s) from tool result #${j - i + 1}${boundedToolName ? ` (${boundedToolName})` : ""}:`
					});
					for (const block of images) imageContentParts.push({
						type: "image_url",
						image_url: { url: `data:${block.mimeType};base64,${block.data}` }
					});
				}
				j += 1;
			}
			i = j - 1;
			if (textResults.length > 0 || imageContentParts.length > 0) {
				if (hasNativeResults && compat.requiresAssistantAfterToolResult) params.push({
					role: "assistant",
					content: "I have processed the tool results."
				});
				const text = textResults.length ? formatReplayToolResults(textResults) : void 0;
				if (imageContentParts.length > 0) params.push({
					role: "user",
					content: text ? [{
						type: "text",
						text
					}, ...imageContentParts] : imageContentParts
				});
				else if (text) params.push({
					role: "user",
					content: text
				});
				lastRole = "user";
			} else lastRole = "toolResult";
			continue;
		}
		lastRole = msg.role;
	}
	if (prompt && systemMessage) {
		const relocation = prompt.relocation;
		const parts = relocation === void 0 ? prepareSystemPrompt(prompt.text).relocation : relocation;
		if (parts) {
			const { relocatable: text, remainingPrompt } = parts;
			for (let index = 1; index < params.length; index++) {
				const param = params[index];
				if (param?.role !== "user") continue;
				param.content = typeof param.content === "string" ? `${param.content}\n\n${text}` : [...param.content, {
					type: "text",
					text
				}];
				systemMessage.content = remainingPrompt;
				options.cacheOptOutIndexes?.add(index);
				return params;
			}
		}
		systemMessage.content = prompt.instructions;
	}
	return params;
}
function readReasoningOpaqueSignature(signature) {
	if (!signature?.startsWith("{\"reasoning_opaque\":")) return;
	try {
		const parsed = asOptionalObjectRecord(JSON.parse(signature));
		return typeof parsed?.reasoning_opaque === "string" && parsed.reasoning_opaque ? {
			reasoning_opaque: parsed.reasoning_opaque,
			...typeof parsed.field === "string" ? { field: parsed.field } : {}
		} : void 0;
	} catch {
		return;
	}
}
// packages/ai/src/transports/openai-completions-params.ts
const OPENAI_COMPLETIONS_INPUT_TOKEN_SAFETY_MARGIN = 1.25;
const OPENAI_COMPLETIONS_IMAGE_OR_AUDIO_CHAR_ESTIMATE = 8e3;
const OPENAI_COMPLETIONS_VIDEO_CHAR_ESTIMATE = 96e3;
const MIN_USEFUL_OUTPUT_TOKENS = 16;
function projectOpenAICompletionsEffort(model, effort) {
	return effort === "max" && isNativeOpenAIEndpoint(model) && /^(?:openai\/)?gpt-6\.2-(?:astra|sol)(?:-\d{4}-\d{2}-\d{2})?$/iu.test(model.id.trim()) ? "xhigh" : effort;
}
function estimateJsonChars(value, fallback) {
	try {
		return estimateStringChars(JSON.stringify(value));
	} catch {
		return fallback;
	}
}
function estimateOpenAICompletionsInputTokens(payload) {
	let adjustedChars = estimateOpenAICompletionsMessagesChars(payload.messages);
	if (payload.tools?.length) adjustedChars += estimateJsonChars(payload.tools, 1024);
	if (payload.response_format !== void 0) adjustedChars += estimateJsonChars(payload.response_format, 256);
	return Math.ceil(adjustedChars / 4 * OPENAI_COMPLETIONS_INPUT_TOKEN_SAFETY_MARGIN);
}
function estimateOpenAICompletionsMessagesChars(messages) {
	let adjustedChars = 0;
	for (const message of messages) {
		if (!message || typeof message !== "object") continue;
		const record = message;
		adjustedChars += estimateOpenAICompletionsContentChars(record.content);
		for (const field of COMPLETIONS_REASONING_REPLAY_FIELDS) adjustedChars += estimateOpenAICompletionsContentChars(record[field]);
		if (record.tool_calls !== void 0) adjustedChars += estimateJsonChars(record.tool_calls, 256);
	}
	return adjustedChars;
}
function estimateOpenAICompletionsContentChars(value) {
	if (typeof value === "string") return estimateStringChars(value);
	if (!Array.isArray(value)) return 0;
	let adjustedChars = 0;
	for (const block of value) {
		if (!block || typeof block !== "object") continue;
		const record = block;
		if (record.type === "image_url" || record.type === "input_image" || record.type === "input_audio") {
			adjustedChars += OPENAI_COMPLETIONS_IMAGE_OR_AUDIO_CHAR_ESTIMATE;
			continue;
		}
		if (record.type === "video_url" || record.type === "input_video") {
			adjustedChars += OPENAI_COMPLETIONS_VIDEO_CHAR_ESTIMATE;
			continue;
		}
		const text = record.text;
		if (typeof text === "string") {
			adjustedChars += estimateStringChars(text);
			continue;
		}
		adjustedChars += estimateJsonChars(block, 256);
	}
	return adjustedChars;
}
function convertTools(tools, compat, model, mode, mutableParameters) {
	const prepared = mode === "managed" ? prepareOpenAITools(tools) : void 0;
	const projection = prepared?.projection ?? projectOpenAITools(tools);
	const convert = () => {
		const strict = resolveOpenAIStrictToolSetting(compat);
		const normalizeParameters = prepareOpenAIToolParameterNormalizer(model.compat, mode);
		return {
			projection,
			tools: sortPromptCacheToolsByName(projection.tools).map((tool) => {
				const parameters = compat.requiresTypedUnionBranches ? normalizeToolSchema(tool.parameters, "moonshot") : tool.parameters;
				return prepareOpenAIFunctionTool(tool.name, tool.description, normalizeParameters(parameters), strict, mutableParameters).completions;
			})
		};
	};
	return prepared ? withPreparedToolSchemaNormalization(prepared.schemas, convert) : convert();
}
function buildOpenAICompletionsParams(model, context, options) {
	return buildOpenAICompletionsRequest(model, context, options, { mode: "managed" });
}
const contextOutputBudgets = /* @__PURE__ */ new WeakMap();
function completionsInputHash(payload) {
	return shortHash(JSON.stringify([
		payload.messages,
		payload.tools,
		payload.response_format
	]));
}
/**
* A one-token read must be free to answer with nothing: a forced tool call or structured answer
* cannot fit, so those requests are refused before sending, like the native Anthropic transport.
* Anthropic also derives a thinking budget from the output cap, and a changed thinking budget
* invalidates message cache breakpoints, so a one-token prewarm of a thinking request would
* rewrite the history it meant to read.
*/
function assertCompletionsPrewarmable(payload, compat) {
	if (payload.tool_choice === "required" || isRecord(payload.tool_choice)) throw promptCachePrewarmRefusal("a forced tool choice");
	const format = isRecord(payload.response_format) ? payload.response_format.type : void 0;
	if (format === "json_schema" || format === "json_object") throw promptCachePrewarmRefusal("structured output");
	if (compat.cacheControlFormat !== "anthropic") return;
	const reasoning = isRecord(payload.reasoning) ? payload.reasoning : void 0;
	const thinking = isRecord(payload.thinking) ? payload.thinking : void 0;
	const effortOn = (effort) => typeof effort === "string" && effort !== "none";
	if (reasoning?.enabled === true || effortOn(reasoning?.effort) || typeof reasoning?.max_tokens === "number" && reasoning.max_tokens > 0 || effortOn(payload.reasoning_effort) || thinking?.type === "enabled") throw promptCachePrewarmRefusal("budget thinking");
}
/** A cache prewarm generates one token: the request's own output cap, else the compat field. */
function withPrewarmOutputCap(payload, field) {
	const present = ["max_tokens", "max_completion_tokens"].filter((key) => payload[key] !== void 0);
	const keys = present.length > 0 ? present : [field];
	return {
		...payload,
		...Object.fromEntries(keys.map((key) => [key, 1]))
	};
}
function resolveCompletionsContextOutputBudget(request, payload) {
	const budget = contextOutputBudgets.get(request);
	const limits = [payload.max_tokens, payload.max_completion_tokens].filter((value) => value !== void 0);
	if (!budget || payload.model !== budget.model || !Array.isArray(payload.messages) || payload.tools !== void 0 && !Array.isArray(payload.tools) || limits.length === 0 || limits.some((value) => value !== budget.cap) || completionsInputHash(payload) !== budget.inputHash) return;
	return budget.cap;
}
function resolveProxyContextBudget(model, detection) {
	if (!detection?.capabilities.usesExplicitProxyLikeEndpoint) return;
	const window = asPositiveFiniteNumber(model.contextTokens) ?? asPositiveFiniteNumber(model.contextWindow);
	return window === void 0 ? void 0 : {
		window,
		usable: Math.max(0, window - 1)
	};
}
function resolveRequestFormat(model, format, supportsSchema, hasTools) {
	if (!format || shouldOmitOllamaCompatResponseFormat({
		provider: model.provider,
		baseUrl: model.baseUrl,
		hasTools
	})) return;
	return resolveOpenAICompletionsResponseFormat(format, supportsSchema);
}
function minimumCompletionsOutput(modelMaxTokens, hasTools) {
	return hasTools ? Math.max(MIN_USEFUL_OUTPUT_TOKENS, Math.min(2048, Math.ceil((modelMaxTokens ?? 0) / 8))) : MIN_USEFUL_OUTPUT_TOKENS;
}
function resolveManagedCompletionsOutput(model, requested, extraBody, hasTools = false, responseFormat) {
	const { maxTokens, modelMaxTokens } = resolveCompletionsMaxTokens(model, requested, "managed");
	const budget = resolveProxyContextBudget(model, detectOpenAICompletionsCompat(model));
	const override = extraBody?.[getCompat(model).maxTokensField];
	const limit = !budget && typeof override === "number" ? override : maxTokens;
	const lowerOverride = typeof override === "number" && override > 0 && limit !== void 0 && override < limit && !(extraBody?.max_tokens !== void 0 && extraBody.max_completion_tokens !== void 0);
	const reservation = {
		maxTokens: limit,
		contextWindow: budget?.usable,
		...budget && limit !== void 0 && (lowerOverride || extraBody?.max_tokens === void 0 && extraBody?.max_completion_tokens === void 0) ? { outputClamp: {
			contextWindow: budget.usable,
			minimumTokens: minimumCompletionsOutput(modelMaxTokens, hasTools && supportsModelTools(model)),
			...lowerOverride ? { fixedTokens: override } : {}
		} } : {}
	};
	if (responseFormat && !resolveRequestFormat(model, responseFormat, getCompat(model).supportsJsonSchemaResponseFormat, () => hasTools)) return {
		...reservation,
		omitsResponseFormat: true
	};
	return budget && limit !== void 0 ? reservation : limit;
}
function resolveCompletionsMaxTokens(model, requested, mode) {
	const limit = asPositiveFiniteNumber(model.maxTokens);
	const modelMaxTokens = limit === void 0 ? void 0 : Math.floor(limit);
	const useDefault = mode === "managed" && !requested;
	const effectiveMaxTokens = useDefault ? resolveMaxTokensParam(model.params) || model.maxTokens : requested;
	return {
		effectiveMaxTokens,
		maxTokens: !useDefault && requested !== void 0 && modelMaxTokens !== void 0 && requested > modelMaxTokens ? modelMaxTokens : effectiveMaxTokens,
		modelMaxTokens
	};
}
function buildOpenAICompletionsRequest(model, context, options, policy) {
	let contextOutputCap;
	const resolvedPolicy = policy.mode === "direct" ? policy : {
		...policy,
		compat: getCompat(model)
	};
	const compat = resolvedPolicy.compat;
	const managedCompat = resolvedPolicy.mode === "managed" ? resolvedPolicy.compat : void 0;
	const endpointDetection = detectOpenAICompletionsCompat(model);
	const compatDetection = policy.mode === "managed" ? endpointDetection : void 0;
	const { endpointClass } = endpointDetection.capabilities;
	const cacheRetention = policy.mode === "direct" ? policy.cacheRetention : resolveCacheRetention(options?.cacheRetention);
	const cacheControl = resolveCompletionsCacheControl(compat, cacheRetention, endpointClass === "openrouter" || endpointClass === "default" && model.provider === "openrouter");
	const markTools = endpointClass !== "modelstudio-native" && !(endpointClass === "default" && [
		"modelstudio",
		"dashscope",
		"qwen"
	].includes(model.provider));
	const cacheOptOutIndexes = /* @__PURE__ */ new Set();
	const supportsTools = policy.mode === "direct" ? !policy.noTools : supportsModelTools(model);
	const converted = supportsTools && context.tools ? convertTools(context.tools, compat, model, policy.mode, Boolean(options?.onPayload)) : void 0;
	const convertedMessages = convertMessages({
		...model,
		input: options?.[PROVIDER_MODEL_INPUT] ?? model.input,
		compat
	}, context, compat, {
		cacheOptOutIndexes,
		replayMistralThinking: endpointClass === "mistral-public",
		googleEndpoint: endpointClass === "google-generative-ai" || endpointClass === "google-vertex",
		supportsTools,
		strictMessageKeys: managedCompat?.strictMessageKeys,
		declaredToolNames: converted?.projection.inputToolCount ? /* @__PURE__ */ new Set([...converted.projection.tools.map((tool) => tool.name), ...options?.[PROVIDER_DEFERRED_TOOL_NAMES] ?? []]) : void 0,
		preserveSystemPromptCacheBoundary: cacheControl !== void 0 && !managedCompat?.requiresStringContent && !compat.cacheControlSystemOnly
	});
	applyCompletionsReplay(convertedMessages, model, compat);
	if (options?.cachePrewarm) {
		const placeholder = convertedMessages.findLastIndex((message, index) => message.role === "user" && !cacheOptOutIndexes.has(index));
		if (placeholder >= 0) cacheOptOutIndexes.add(placeholder);
	}
	let messages = convertedMessages;
	if (managedCompat) {
		if (managedCompat.strictMessageKeys) messages = stripCompletionMessagesToRoleContent(messages);
		if (managedCompat.requiresStringContent) messages = flattenCompletionMessagesToStringContent(messages);
	}
	const promptCacheKey = resolvePromptCacheKey(options, cacheRetention);
	const params = {
		model: model.id,
		messages,
		stream: (options?.streaming ?? model.params?.streaming) !== false,
		...resolveOpenAIPromptCacheParams(model, cacheRetention, compat)
	};
	if (params.stream && compat.supportsUsageInStreaming) params.stream_options = { include_usage: true };
	if (compat.supportsStore) params.store = false;
	if (policy.mode === "direct" || compat.supportsPromptCacheKey && promptCacheKey) params.prompt_cache_key = compat.supportsPromptCacheKey ? promptCacheKey : void 0;
	if (options?.temperature !== void 0 && supportsOpenAITemperature(model)) params.temperature = options.temperature;
	if (policy.mode === "managed" && options?.topP !== void 0 && !isOpenAIGpt6Model(model)) params.top_p = options.topP;
	const responseFormat = resolveRequestFormat(model, options?.responseFormat, compat.supportsJsonSchemaResponseFormat, () => Boolean(context.tools?.length));
	if (responseFormat !== void 0) params.response_format = responseFormat;
	if (policy.mode === "managed" && options?.frequencyPenalty !== void 0) params.frequency_penalty = options.frequencyPenalty;
	if (policy.mode === "managed" && options?.presencePenalty !== void 0) params.presence_penalty = options.presencePenalty;
	if (policy.mode === "managed" && options?.seed !== void 0) params[compat.seedField ?? "seed"] = options.seed;
	if (options?.stop !== void 0 && options.stop.length > 0) params.stop = options.stop;
	let directToolProjection;
	if (supportsTools && converted) {
		if (policy.mode === "direct") directToolProjection = converted.projection;
		const toolChoice = policy.mode === "managed" && options?.toolChoice ? reconcileOpenAICompletionsToolChoice(options.toolChoice, converted.projection) : compatDetection?.capabilities.usesExplicitProxyLikeEndpoint ? "auto" : void 0;
		if (converted.tools.length > 0) {
			params.tools = converted.tools;
			if (policy.mode === "direct" && params.stream && compat.zaiToolStream) params.tool_stream = true;
			if (toolChoice !== void 0) params.tool_choice = toolChoice;
		}
	}
	if (policy.mode === "direct" && compat.cacheControlFormat === "anthropic") applyCompletionsAnthropicCacheControl(params, cacheControl ?? null, cacheOptOutIndexes, markTools, true, compat.cacheControlSystemOnly, compat.cacheControlSharedSystem);
	if (supportsTools && policy.mode === "direct" && options?.toolChoice) {
		const toolChoice = reconcileOpenAICompletionsToolChoice(options.toolChoice, directToolProjection ?? projectOpenAITools([]));
		if (toolChoice !== void 0 && params.tools) params.tool_choice = toolChoice;
	}
	const isOpenRouter = compat.thinkingFormat === "openrouter";
	const usesBinaryOpenRouterThinking = isOpenRouter && resolveOpenAICompletionsSwitchOnly(model, { format: compat.thinkingFormat }) === "always";
	const simpleReasoning = options?.reasoning;
	const requestedEffort = policy.mode === "direct" ? options?.reasoningEffort : options?.reasoningEffort ?? (simpleReasoning === "none" ? "none" : resolveOpenAISimpleReasoningEffort({
		...model,
		compat: model.compat ?? void 0
	}, simpleReasoning)) ?? (usesBinaryOpenRouterThinking ? void 0 : "high");
	const thinkingExplicit = options?.openclawThinkingExplicit ?? (options?.reasoningEffort !== void 0 || options?.reasoning !== void 0);
	const { effort, thinkingEnabled } = resolveOpenAIRequestReasoning(model, requestedEffort);
	const direct = policy.mode === "direct";
	{
		const { effectiveMaxTokens, maxTokens, modelMaxTokens } = resolveCompletionsMaxTokens(model, options?.maxTokens, policy.mode);
		let clampedMaxTokens = maxTokens;
		const budget = resolveProxyContextBudget(model, compatDetection);
		if (!direct && effectiveMaxTokens && clampedMaxTokens !== effectiveMaxTokens) emitModelTransportDebug(log, () => `[completions] clamp_max_tokens provider=${model.provider} api=${model.api} model=${model.id} requested=${effectiveMaxTokens} output=${clampedMaxTokens} modelMaxTokens=${modelMaxTokens}`);
		if (budget && clampedMaxTokens !== void 0) {
			const effectiveContextTokens = budget.window;
			const estimatedInputTokens = (params.response_format === void 0 ? measuredRequestPressure.get(model, context) : void 0) ?? estimateOpenAICompletionsInputTokens(params);
			const remainingBudget = Math.max(0, budget.usable - estimatedInputTokens);
			if (clampedMaxTokens > remainingBudget) {
				if (remainingBudget < minimumCompletionsOutput(modelMaxTokens, Boolean(params.tools?.length && params.tool_choice !== "none"))) throw Object.assign(/* @__PURE__ */ new Error(`Context window exceeded: estimated input ${estimatedInputTokens} leaves only ${remainingBudget} output tokens within the ${effectiveContextTokens}-token context.`), { code: "context_length_exceeded" });
				clampedMaxTokens = remainingBudget;
				contextOutputCap = remainingBudget;
				emitModelTransportDebug(log, () => `[completions] clamp_max_tokens provider=${model.provider} api=${model.api} model=${model.id} requested=${effectiveMaxTokens} output=${clampedMaxTokens} effectiveContext=${effectiveContextTokens} estimatedInput=${estimatedInputTokens}`);
			}
		}
		if (policy.mode === "direct" ? options?.maxTokens : clampedMaxTokens) {
			if (compat.maxTokensField === "max_tokens") params.max_tokens = clampedMaxTokens;
			else params.max_completion_tokens = clampedMaxTokens;
		}
	}
	if (isOpenRouter && model.reasoning) {
		if (usesBinaryOpenRouterThinking && thinkingEnabled !== void 0) params.reasoning = { enabled: thinkingEnabled };
		else if (effort !== void 0) params.reasoning = { effort };
	}
	const nativeEffort = compat.thinkingFormat === "openrouter" ? void 0 : effort;
	const enabled = thinkingEnabled ?? false;
	const useBinaryThinking = direct || thinkingEnabled === false && (nativeEffort === void 0 || !compat.supportsReasoningEffort);
	if (model.reasoning && (!compat.thinkingOffControlUndeclared || thinkingEnabled === true || !thinkingExplicit)) {
		let allowScalarEffort = true;
		if (useBinaryThinking && compat.thinkingFormat === "zai") {
			params.thinking = enabled ? {
				type: "enabled",
				clear_thinking: false
			} : { type: "disabled" };
			allowScalarEffort = false;
		} else if (compat.thinkingFormat === "qwen") {
			params.enable_thinking = enabled;
			allowScalarEffort = false;
		} else if (compat.thinkingFormat === "qwen-chat-template") {
			const chatTemplateReasoningEffort = enabled && resolveOpenAICompletionsSwitchOnly(model, {
				format: compat.thinkingFormat,
				thinkingExplicit
			}) !== "always" ? effort : void 0;
			params.chat_template_kwargs = {
				enable_thinking: enabled,
				...direct ? { preserve_thinking: true } : {},
				...chatTemplateReasoningEffort ? { reasoning_effort: chatTemplateReasoningEffort } : {}
			};
			allowScalarEffort = false;
		} else if (compat.thinkingFormat === "together" || useBinaryThinking && compat.thinkingFormat === "deepseek") {
			if (compat.thinkingFormat === "deepseek") params.thinking = { type: enabled ? "enabled" : "disabled" };
			else params.reasoning = { enabled };
			allowScalarEffort = enabled;
		}
		if (allowScalarEffort && compat.supportsReasoningEffort && nativeEffort !== void 0 && (direct || nativeEffort)) params.reasoning_effort = projectOpenAICompletionsEffort(model, nativeEffort);
	}
	if (direct) {
		if (compat.openRouterRouting) params.provider = compat.openRouterRouting;
		if (model.baseUrl.includes("ai-gateway.vercel.sh") && model.compat?.vercelGatewayRouting) {
			const routing = model.compat.vercelGatewayRouting;
			if (routing.only || routing.order) {
				const gatewayOptions = {};
				if (routing.only) gatewayOptions.only = routing.only;
				if (routing.order) gatewayOptions.order = routing.order;
				params.providerOptions = { gateway: gatewayOptions };
			}
		}
	}
	if (policy.mode === "managed" && compat.cacheControlFormat === "anthropic") applyCompletionsAnthropicCacheControl(params, cacheControl ?? null, cacheOptOutIndexes, markTools, !managedCompat?.requiresStringContent, compat.cacheControlSystemOnly, compat.cacheControlSharedSystem);
	if (params.tools?.length && isKnownOpenAIEndpoint(model)) applyOpenAICompletionsToolReasoning(params, model);
	if (contextOutputCap !== void 0) contextOutputBudgets.set(params, {
		model: params.model,
		cap: contextOutputCap,
		inputHash: completionsInputHash(params)
	});
	return params;
}
// packages/ai/src/transports/openai-completions-dsml.ts
const DEEPSEEK_DSML_INVOKE_OPEN_PREFIXES = DEEPSEEK_DSML_MARKERS.map((marker) => `<${marker}invoke`);
const DEEPSEEK_DSML_INVOKE_OPEN_TAG = new RegExp(`^<${DEEPSEEK_DSML_MARKER_PATTERN}invoke\\b[^<>]*>$`);
const DEEPSEEK_DSML_TOOL_MAX_OPEN_TOKEN_LEN = Math.max(...DEEPSEEK_DSML_TOOL_OPEN_TOKENS.map((token) => token.length));
const DEEPSEEK_DSML_RECOVERY_MAX_BOUNDARY_LEN = Math.max(...DEEPSEEK_DSML_TOOL_OPEN_TOKENS.map((token) => token.length + 1), ...DEEPSEEK_DSML_INVOKE_OPEN_PREFIXES.map((token) => token.length + 2));
const MAX_DSML_RECOVERY_BUFFER_BYTES = 256e3;
const DEEPSEEK_DSML_SCAN_BATCH_CHARS = 65536;
const DSML_NAME_ATTRIBUTE_RE = /\bname=("([^"]*)"|'([^']*)'|([^\s>]+))/;
function createDsmlRecoverer() {
	let buffer = "";
	let bufferBytes = 0;
	let bufferEndsWithHighSurrogate = false;
	let pendingScanChars = 0;
	let activeOpenToken = null;
	let blockScanState = { offset: 0 };
	const resetBlockScan = () => {
		activeOpenToken = null;
		pendingScanChars = 0;
		blockScanState = { offset: 0 };
	};
	const consume = (final) => {
		const output = [];
		while (buffer) {
			const open = activeOpenToken ? {
				index: 0,
				token: activeOpenToken
			} : findEarliestDsmlToken(buffer, DEEPSEEK_DSML_TOOL_OPEN_TOKENS);
			if (!open) {
				resetBlockScan();
				if (final) {
					output.push({
						kind: "text",
						text: buffer
					});
					buffer = "";
					bufferBytes = 0;
					bufferEndsWithHighSurrogate = false;
					return output;
				}
				const keep = longestDsmlTokenPrefixSuffixLength(buffer, DEEPSEEK_DSML_TOOL_OPEN_TOKENS, DEEPSEEK_DSML_TOOL_MAX_OPEN_TOKEN_LEN);
				const emitLength = buffer.length - keep;
				if (emitLength > 0) {
					const emitted = buffer.slice(0, emitLength);
					output.push({
						kind: "text",
						text: emitted
					});
					bufferBytes -= Buffer.byteLength(emitted, "utf8");
					buffer = buffer.slice(emitted.length);
					if (!buffer) bufferEndsWithHighSurrogate = false;
				}
				return output;
			}
			if (open.index > 0) {
				const prefix = buffer.slice(0, open.index);
				output.push({
					kind: "text",
					text: prefix
				});
				bufferBytes -= Buffer.byteLength(prefix, "utf8");
				buffer = buffer.slice(prefix.length);
				resetBlockScan();
			}
			activeOpenToken = open.token;
			if (blockScanState.offset === 0) blockScanState.offset = open.token.length;
			const blockScan = scanDeepSeekDsmlToolBlock(buffer, open.token.replace("<", "</"), open.token.length, blockScanState);
			if (blockScan.kind === "nested-open") throw new Error("Nested DeepSeek DSML recovery wrappers are not supported");
			const close = blockScan.kind === "close" ? blockScan : null;
			if (!close) {
				if (final) {
					output.push({
						kind: "text",
						text: buffer
					});
					buffer = "";
					bufferBytes = 0;
					bufferEndsWithHighSurrogate = false;
					return output;
				}
				if (bufferBytes > MAX_DSML_RECOVERY_BUFFER_BYTES) throw new Error("Exceeded DeepSeek DSML recovery buffer limit");
				return output;
			}
			resetBlockScan();
			const body = buffer.slice(open.token.length, close.index);
			const blockText = buffer.slice(0, close.index + close.token.length);
			if (Buffer.byteLength(blockText, "utf8") > MAX_DSML_RECOVERY_BUFFER_BYTES) throw new Error("Exceeded DeepSeek DSML recovery buffer limit");
			const recoveredToolCalls = parseDeepSeekDsmlToolCallBlock(body);
			if (recoveredToolCalls.length > 0) output.push(...recoveredToolCalls);
			else output.push({
				kind: "text",
				text: blockText
			});
			bufferBytes -= Buffer.byteLength(blockText, "utf8");
			buffer = buffer.slice(blockText.length);
			if (!buffer) bufferEndsWithHighSurrogate = false;
		}
		return output;
	};
	return {
		push(chunk) {
			const append = measureUtf8AppendBytes(bufferEndsWithHighSurrogate, chunk);
			bufferBytes += append.bytes;
			bufferEndsWithHighSurrogate = append.endsWithHighSurrogate;
			buffer += chunk;
			pendingScanChars += chunk.length;
			if (activeOpenToken && pendingScanChars < DEEPSEEK_DSML_SCAN_BATCH_CHARS && !chunk.includes("<") && !chunk.includes(">") && bufferBytes <= MAX_DSML_RECOVERY_BUFFER_BYTES) return [];
			pendingScanChars = 0;
			return consume(false);
		},
		flush() {
			return consume(true);
		}
	};
}
function parseDeepSeekDsmlToolCallBlock(body) {
	const toolCalls = [];
	const invokeOpenRegex = new RegExp(`<${DEEPSEEK_DSML_MARKER_PATTERN}invoke\\b([^<>]*)>`, "g");
	let openMatch;
	while ((openMatch = invokeOpenRegex.exec(body)) !== null) {
		const invokeBodyStart = openMatch.index + openMatch[0].length;
		const invokeCloseToken = `</${openMatch[1]}invoke>`;
		const invokeCloseIndex = body.indexOf(invokeCloseToken, invokeBodyStart);
		if (invokeCloseIndex === -1) break;
		const invokeBody = body.slice(invokeBodyStart, invokeCloseIndex);
		invokeOpenRegex.lastIndex = invokeCloseIndex + invokeCloseToken.length;
		const invokeName = parseDsmlNameAttribute(openMatch[2] ?? "");
		if (!invokeName) continue;
		const parsedArguments = parseDeepSeekDsmlInvokeArguments(invokeBody);
		if (!parsedArguments) continue;
		toolCalls.push({
			kind: "toolCall",
			name: invokeName,
			arguments: parsedArguments,
			partialJson: JSON.stringify(parsedArguments)
		});
	}
	return toolCalls;
}
function parseDeepSeekDsmlInvokeArguments(body) {
	const args = {};
	const parameterRegex = new RegExp(`<${DEEPSEEK_DSML_MARKER_PATTERN}parameter\\b([^>]*)>([\\s\\S]*?)</\\1parameter>`, "g");
	let parameterMatch;
	while ((parameterMatch = parameterRegex.exec(body)) !== null) {
		const name = parseDsmlNameAttribute(parameterMatch[2] ?? "");
		if (!name) continue;
		const rawValue = parameterMatch[3] ?? "";
		if (rawValue.length === 0) {
			const stringAttribute = Array.from((parameterMatch[2] ?? "").matchAll(/(?:^|\s)([^\s=]+)=(?:"([^"]*)"|'([^']*)'|([^\s"']+))(?=\s|$)/g)).find((attribute) => attribute[1] === "string");
			if ((stringAttribute?.[2] ?? stringAttribute?.[3] ?? stringAttribute?.[4]) !== "true") continue;
		}
		Object.defineProperty(args, name, {
			value: decodeDeepSeekDsmlText(rawValue),
			enumerable: true,
			configurable: true,
			writable: true
		});
	}
	if (Object.keys(args).length > 0) return args;
	const trimmed = body.trim();
	if (!trimmed.startsWith("{")) return null;
	try {
		const parsed = JSON.parse(trimmed);
		if (isRecord(parsed) && Object.keys(parsed).length > 0) return parsed;
	} catch {
		return null;
	}
	return null;
}
function parseDsmlNameAttribute(attributes) {
	const match = DSML_NAME_ATTRIBUTE_RE.exec(attributes);
	const value = match?.[2] ?? match?.[3] ?? match?.[4];
	return value ? decodeDeepSeekDsmlText(value) : null;
}
function decodeDeepSeekDsmlText(value) {
	return value.replaceAll("&quot;", "\"").replaceAll("&apos;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");
}
function scanDeepSeekDsmlToolBlock(text, closeToken, contentStartIndex, state) {
	while (state.offset < text.length) {
		if (state.invoke?.kind === "open") {
			const nextOpen = text.indexOf("<", state.offset);
			const nextClose = text.indexOf(">", state.offset);
			if (nextClose === -1 && nextOpen === -1) {
				state.offset = text.length;
				return { kind: "incomplete" };
			}
			if (nextOpen !== -1 && (nextClose === -1 || nextOpen < nextClose)) {
				state.invoke = void 0;
				state.offset = nextOpen;
				continue;
			}
			const invokeOpenTag = text.slice(state.invoke.start, nextClose + 1);
			const open = DEEPSEEK_DSML_INVOKE_OPEN_TAG.exec(invokeOpenTag);
			if (!open) {
				state.offset = state.invoke.start + 1;
				state.invoke = void 0;
				continue;
			}
			state.invoke = {
				kind: "body",
				closeToken: `</${open[1]}invoke>`
			};
			state.offset = nextClose + 1;
			continue;
		}
		if (state.invoke?.kind === "body") {
			const invokeCloseIndex = text.indexOf(state.invoke.closeToken, state.offset);
			if (invokeCloseIndex === -1) {
				state.offset = Math.max(0, text.length - DEEPSEEK_DSML_RECOVERY_MAX_BOUNDARY_LEN + 1);
				return { kind: "incomplete" };
			}
			state.offset = invokeCloseIndex + state.invoke.closeToken.length;
			state.invoke = void 0;
			continue;
		}
		const toolOpen = findEarliestDsmlToken(text, DEEPSEEK_DSML_TOOL_OPEN_TOKENS, state.offset);
		const toolCloseIndex = text.indexOf(closeToken, state.offset);
		const invokeOpen = findEarliestDsmlToken(text, DEEPSEEK_DSML_INVOKE_OPEN_PREFIXES, state.offset);
		const next = [
			toolOpen ? {
				kind: "nested-open",
				...toolOpen
			} : null,
			toolCloseIndex === -1 ? null : {
				kind: "close",
				index: toolCloseIndex,
				token: closeToken
			},
			invokeOpen ? {
				kind: "invoke-open",
				...invokeOpen
			} : null
		].filter((candidate) => candidate !== null).toSorted((left, right) => left.index - right.index)[0];
		if (!next) {
			state.offset = Math.max(contentStartIndex, text.length - DEEPSEEK_DSML_RECOVERY_MAX_BOUNDARY_LEN + 1);
			return { kind: "incomplete" };
		}
		if (next.kind === "invoke-open") {
			state.invoke = {
				kind: "open",
				start: next.index
			};
			state.offset = next.index + next.token.length;
			continue;
		}
		return next;
	}
	return { kind: "incomplete" };
}
// packages/ai/src/transports/openai-completions-gemma.ts
const OPEN = "<|tool_call>";
const CLOSE = "<tool_call|>";
const QUOTE = "<|\"|>";
const MAX_RECOVERY_BYTES = 256e3;
function recoverGemmaCalls(text) {
	const parts = [];
	const opener = /\s*<\|tool_call>\s*call:([\w.-]+)\s*/y;
	const token = /\s*(<\|"\|>[\s\S]*?<\|"\|>|[\w.+-]+|[{}[\],:])\s*/y;
	let offset = 0;
	while (offset < text.length) {
		if (!text.slice(offset).trim()) {
			parts.push({
				kind: "text",
				text: text.slice(offset)
			});
			break;
		}
		opener.lastIndex = offset;
		const head = opener.exec(text);
		const name = head?.[1];
		if (!head || !name) return;
		const leading = /^\s*/.exec(head[0])?.[0] ?? "";
		if (leading) parts.push({
			kind: "text",
			text: leading
		});
		token.lastIndex = opener.lastIndex;
		let depth = 0;
		const json = [];
		do {
			const value = token.exec(text)?.[1];
			if (!value || json.length === 0 && value !== "{") return;
			if (value === "{") depth += 1;
			else if (value === "}") depth -= 1;
			json.push(value.startsWith(QUOTE) ? JSON.stringify(value.slice(5, -5)) : text[token.lastIndex] === ":" && /^[A-Za-z_][\w.-]*$/.test(value) ? JSON.stringify(value) : value);
		} while (depth > 0);
		if (!text.startsWith(CLOSE, token.lastIndex)) return;
		try {
			const argumentsValue = JSON.parse(json.join(" "));
			if (!isRecord(argumentsValue)) return;
			parts.push({
				kind: "toolCall",
				name,
				arguments: argumentsValue,
				partialJson: JSON.stringify(argumentsValue)
			});
		} catch {
			return;
		}
		offset = token.lastIndex + 12;
	}
	return parts;
}
function createGemmaToolCallRecoverer() {
	let buffer = "";
	let bytes = 0;
	let highSurrogate = false;
	let passthrough = false;
	return {
		push(text) {
			if (passthrough) return [{
				kind: "text",
				text
			}];
			const append = measureUtf8AppendBytes(highSurrogate, text);
			bytes += append.bytes;
			highSurrogate = append.endsWithHighSurrogate;
			buffer += text;
			const candidate = buffer.trimStart();
			if (OPEN.startsWith(candidate) || candidate.startsWith(OPEN)) {
				if (bytes > MAX_RECOVERY_BYTES) throw new Error("Exceeded Gemma tool-call recovery buffer limit");
				return [];
			}
			passthrough = true;
			const result = [{
				kind: "text",
				text: buffer
			}];
			buffer = "";
			return result;
		},
		flush(allowRecovery = true) {
			const text = buffer;
			buffer = "";
			passthrough ||= !allowRecovery;
			const recovered = allowRecovery ? recoverGemmaCalls(text) : void 0;
			return text ? recovered ?? [{
				kind: "text",
				text
			}] : [];
		}
	};
}
// packages/ai/src/transports/openai-completions-stream.ts
let reasoningParserModule;
function extractToolCallThoughtSignature(toolCall) {
	const tc = asOptionalRecord(toolCall);
	const google = asOptionalRecord(asOptionalRecord(tc?.extra_content)?.google);
	const signature = readNonEmptyStringPreservingWhitespace(google?.thought_signature);
	if (signature) return {
		thoughtSignature: signature,
		thoughtSignatureFormat: "google"
	};
	const fn = readNonEmptyStringPreservingWhitespace(asOptionalRecord(tc?.function)?.thought_signature);
	if (fn) return {
		thoughtSignature: fn,
		thoughtSignatureFormat: "function"
	};
	const direct = readNonEmptyStringPreservingWhitespace(tc?.thought_signature);
	if (direct) return {
		thoughtSignature: direct,
		thoughtSignatureFormat: "tool_call"
	};
	const provider = readNonEmptyStringPreservingWhitespace(asOptionalRecord(tc?.provider_specific_fields)?.thought_signature);
	if (provider) return {
		thoughtSignature: provider,
		thoughtSignatureFormat: "provider_specific_fields"
	};
}
function usageCounters(usage) {
	return usage ? [
		["prompt", usage.prompt_tokens],
		["completion", usage.completion_tokens],
		["total", usage.total_tokens],
		["reasoning", usage.completion_tokens_details?.reasoning_tokens]
	] : [];
}
function readCompletionsChunk(chunk) {
	const choice = Array.isArray(chunk.choices) ? chunk.choices[0] : void 0;
	const delta = choice?.delta ?? choice?.message;
	return {
		choice,
		delta,
		usage: chunk.usage || choice?.usage,
		hasOutput: Boolean(choice?.finish_reason || delta && (delta.tool_calls?.length || hasOpenAICompletionsDeltaContent(delta)))
	};
}
async function* observeOpenAICompletionsProgress(responseStream, signal) {
	const maxUsageTokens = {
		prompt: 0,
		completion: 0,
		total: 0,
		reasoning: 0
	};
	for await (const rawChunk of responseStream) {
		throwIfModelStreamAborted(signal);
		if (rawChunk && typeof rawChunk === "object") {
			const { hasOutput, usage } = readCompletionsChunk(rawChunk);
			let hasUsageProgress = false;
			for (const [counter, reported] of usageCounters(usage)) {
				const tokens = asPositiveFiniteNumber(reported) ?? 0;
				if (tokens > maxUsageTokens[counter]) {
					maxUsageTokens[counter] = tokens;
					hasUsageProgress = true;
				}
			}
			notifyLlmRequestActivity(signal, hasUsageProgress || hasOutput);
		}
		yield rawChunk;
	}
}
async function processCompletionsStream(responseStream, output, model, stream, options) {
	const { createReasoningTagTextPartitioner } = await (reasoningParserModule ??= import("./internal/reasoning-tag-text-partitioner.mjs"));
	const MAX_POST_TOOL_CALL_BUFFER_BYTES = 256e3;
	const directMode = options?.mode === "direct";
	const emitReasoning = options?.emitReasoning ?? true;
	const openAIModel = model;
	const compat = getCompat(openAIModel);
	const visibleReasoningDetailTypes = new Set(compat.visibleReasoningDetailTypes);
	const deepSeekTextFilter = compat.emitsDsmlToolCalls ? createDeepSeekTextFilter() : null;
	const deepSeekToolCallRecoverer = !directMode && compat.emitsDsmlToolCalls ? createDsmlRecoverer() : null;
	const gemmaToolCallRecoverer = !directMode && /gemma-?4/i.test(model.id) ? createGemmaToolCallRecoverer() : null;
	const reasoningTagTextPartitioner = createReasoningTagTextPartitioner();
	if (options?.strictReasoningTags) reasoningTagTextPartitioner.markStrict();
	let currentBlock = null;
	const directContent = { block: null };
	let currentTextSource;
	let sawReasoning = false;
	let suppressedReasoning = false;
	const pendingPostToolCallDeltas = [];
	let pendingPostToolCallBytes = 0;
	let pendingHighSurrogate = false;
	const toolCallBlocksByIndex = /* @__PURE__ */ new Map();
	const toolCallBlocksById = /* @__PURE__ */ new Map();
	const encryptedReasoning = createOpenAIEncryptedToolCallReasoningTracker();
	const toolArgumentPreviewSchedules = /* @__PURE__ */ new WeakMap();
	const blockIndices = /* @__PURE__ */ new WeakMap();
	const normalizeToolCallDeltas = createOpenAICompletionsToolCallDeltaNormalizer();
	let finishReason;
	let sawNativeToolCallDelta = false;
	let chunkPushedEvent = false;
	const pushStreamEvent = (event) => {
		chunkPushedEvent = true;
		stream.push(detachPartialSnapshot(event));
	};
	const appendBlock = (block) => {
		const contentIndex = output.content.push(block) - 1;
		blockIndices.set(block, contentIndex);
		const type = block.type === "toolCall" ? "toolcall_start" : `${block.type}_start`;
		pushStreamEvent({
			type,
			contentIndex,
			partial: output
		});
		return contentIndex;
	};
	const observeOnly = !directMode && observesStreamedReasoning(model);
	const appendContentDelta = (delta) => {
		if (delta.kind === "thinking" && !emitReasoning) return;
		if (delta.kind === "thinking" && observeOnly && !isEchoedReasoningField(delta.signature)) {
			if (delta.text) noteSuppressedReasoning(true);
			return;
		}
		if (!directMode && currentBlock?.type === "toolCall") {
			const previous = pendingPostToolCallDeltas.at(-1);
			const coalesce = previous !== void 0 && (delta.kind === "text" ? previous.kind === "text" && previous.source === delta.source : previous.kind === "thinking" && previous.signature === delta.signature);
			const append = measureUtf8AppendBytes(coalesce && pendingHighSurrogate, delta.text);
			if (pendingPostToolCallBytes + append.bytes > MAX_POST_TOOL_CALL_BUFFER_BYTES) throw new Error("Exceeded post-tool-call delta buffer limit");
			pendingPostToolCallBytes += append.bytes;
			pendingHighSurrogate = append.endsWithHighSurrogate;
			if (coalesce) previous.text += delta.text;
			else pendingPostToolCallDeltas.push(delta);
			return;
		}
		if (directMode && directContent.block?.type === delta.kind) currentBlock = directContent.block;
		const signature = delta.kind !== "thinking" ? void 0 : directMode && model.provider === "opencode-go" && delta.signature === "reasoning" ? "reasoning_content" : delta.signature;
		if (currentBlock?.type !== delta.kind || delta.kind === "text" && currentTextSource !== delta.source || observeOnly && currentBlock.type === "thinking" && signature && currentBlock.thinkingSignature && currentBlock.thinkingSignature !== signature) {
			options?.beforeContentBlock?.(delta.kind);
			if (delta.kind === "text") {
				currentBlock = {
					type: "text",
					text: ""
				};
				currentTextSource = delta.source;
			} else currentBlock = {
				type: "thinking",
				thinking: "",
				...signature ? { thinkingSignature: signature } : {}
			};
			if (directMode) directContent.block = currentBlock;
			appendBlock(currentBlock);
		}
		const event = {
			contentIndex: blockIndices.get(currentBlock) ?? -1,
			delta: delta.text
		};
		if (currentBlock.type === "thinking") {
			if (signature && !currentBlock.thinkingSignature) currentBlock.thinkingSignature = signature;
			appendAssistantThinking(currentBlock, delta.text);
			pushStreamEvent({
				type: "thinking_delta",
				...event,
				partial: output
			});
		} else {
			currentBlock.text += delta.text;
			pushStreamEvent({
				type: "text_delta",
				...event,
				...directMode ? { partial: output } : {}
			});
		}
	};
	const finishToolCallContent = () => {
		if (currentBlock?.type !== "toolCall") return;
		currentBlock = null;
		for (const delta of pendingPostToolCallDeltas) appendContentDelta(delta);
		pendingPostToolCallDeltas.length = 0;
		pendingPostToolCallBytes = 0;
		pendingHighSurrogate = false;
	};
	const appendVisibleTextDelta = (text) => {
		if (text) appendContentDelta({
			kind: "text",
			text
		});
	};
	const recoveredToolCallBlocks = /* @__PURE__ */ new Set();
	const appendRecoveredToolCall = (toolCall) => {
		finishToolCallContent();
		const block = {
			type: "toolCall",
			id: `call_${randomUUID().replaceAll("-", "").slice(0, 24)}`,
			name: toolCall.name,
			arguments: toolCall.arguments,
			partialJson: toolCall.partialJson
		};
		recoveredToolCallBlocks.add(block);
		currentBlock = block;
		const contentIndex = appendBlock(block);
		pushStreamEvent({
			type: "toolcall_delta",
			contentIndex,
			delta: toolCall.partialJson,
			partial: output
		});
	};
	const appendRecoveredParts = (recoveredParts) => {
		for (const recoveredPart of recoveredParts) {
			if (recoveredPart.kind === "toolCall") {
				appendRecoveredToolCall(recoveredPart);
				continue;
			}
			const parts = deepSeekTextFilter?.push(recoveredPart.text) ?? [recoveredPart.text];
			for (const part of parts) appendVisibleTextDelta(part);
		}
	};
	const appendPartitionedVisibleDelta = (delta) => {
		if (delta.kind === "text") appendRecoveredParts(deepSeekToolCallRecoverer?.push(delta.text) ?? [{
			kind: "text",
			text: delta.text
		}]);
		else if (delta.text) recordSuppressedReasoning(output);
	};
	const emitReasoningUsageActivity = (hasReasoningUsageActivity) => {
		if (directMode || !hasReasoningUsageActivity || chunkPushedEvent || !emitReasoning) return;
		const latestBlock = currentBlock ?? output.content.at(-1);
		if (latestBlock?.type === "text" || latestBlock?.type === "toolCall") return;
		appendContentDelta({
			kind: "thinking",
			text: ""
		});
	};
	const flushReasoningTagTextPartitioner = (allowRecovery = true) => {
		const recoverUnclosed = allowRecovery && !sawReasoning && output.stopReason !== "length" && output.stopReason !== "error" && output.stopReason !== "aborted";
		for (const delta of reasoningTagTextPartitioner.flush({ recoverUnclosed })) appendPartitionedVisibleDelta(delta);
	};
	const flushGemmaToolCallRecoverer = (allowRecovery = true) => {
		for (const part of gemmaToolCallRecoverer?.flush(allowRecovery) ?? []) if (part.kind === "toolCall") appendRecoveredToolCall(part);
		else for (const delta of reasoningTagTextPartitioner.pushVisible(part.text)) appendPartitionedVisibleDelta(delta);
	};
	const sealTextBeforeReasoning = () => {
		if (currentBlock?.type !== "text" && !reasoningTagTextPartitioner.hasPending()) return;
		flushReasoningTagTextPartitioner();
		if (currentBlock?.type !== "text") return;
		currentBlock = null;
		if (directMode) directContent.block = null;
		currentTextSource = void 0;
	};
	const noteSuppressedReasoning = (observed = false) => {
		if ((observed || !emitReasoning) && !suppressedReasoning) {
			suppressedReasoning = true;
			recordSuppressedReasoning(output);
		}
	};
	const beginReasoning = (hasFollowingVisibleText) => {
		sawReasoning = true;
		if (!hasFollowingVisibleText || !reasoningTagTextPartitioner.hasPendingSyntax()) sealTextBeforeReasoning();
	};
	const events = directMode ? responseStream : iterateModelStream(responseStream, options?.signal);
	let serviceTier;
	let maxReasoningTokens = 0;
	let reasoningOpaque;
	let providerProcessingMs;
	let generationTokensPerSecond;
	for await (const rawChunk of events) {
		throwIfModelStreamAborted(options?.signal);
		chunkPushedEvent = false;
		if (!rawChunk || typeof rawChunk !== "object") continue;
		const chunk = rawChunk;
		serviceTier = chunk.service_tier ?? serviceTier;
		const { choice, delta: rawChoiceDelta, hasOutput, usage: chunkUsage } = readCompletionsChunk(chunk);
		let usage = chunkUsage;
		if (!usage && chunk.timings && output.usage.usageReport?.state !== "available" && (choice?.finish_reason || finishReason && chunk.choices?.length === 0)) {
			const prompt = asNonNegativeInteger(chunk.timings.prompt_n);
			const completion = asNonNegativeInteger(chunk.timings.predicted_n);
			const cached = asNonNegativeInteger(chunk.timings.cache_n);
			if (prompt !== void 0 && completion !== void 0) {
				const promptTokens = prompt + (cached ?? 0);
				usage = {
					prompt_tokens: promptTokens,
					completion_tokens: completion,
					total_tokens: promptTokens + completion,
					prompt_tokens_details: cached === void 0 ? void 0 : { cached_tokens: cached }
				};
			}
		}
		if (hasOutput || usageCounters(usage).some(([, value]) => asNonNegativeFiniteNumber(value) !== void 0)) {
			output.responseId ||= chunk.id;
			if (typeof chunk.model === "string" && chunk.model.length > 0 && chunk.model !== model.id) output.responseModel ||= chunk.model;
		}
		if (chunk.timings !== void 0 && (choice?.finish_reason || Array.isArray(chunk.choices) && chunk.choices.length === 0 && chunk.usage)) {
			const promptMs = asNonNegativeFiniteNumber(chunk.timings?.prompt_ms);
			const predictedMs = asNonNegativeFiniteNumber(chunk.timings?.predicted_ms);
			generationTokensPerSecond = asPositiveFiniteNumber(chunk.timings?.predicted_per_second);
			providerProcessingMs = promptMs !== void 0 && predictedMs !== void 0 ? asNonNegativeFiniteNumber(promptMs + predictedMs) : void 0;
		}
		const reasoningTokens = asPositiveFiniteNumber(usage?.completion_tokens_details?.reasoning_tokens) ?? 0;
		const hasReasoningUsageActivity = reasoningTokens > maxReasoningTokens;
		maxReasoningTokens = Math.max(maxReasoningTokens, reasoningTokens);
		if (usage) {
			output.usage = parseOpenAICompletionsUsage(usage, model, {
				includeReasoningTokens: !directMode,
				cacheWriteTtl: options?.cacheWriteTtl
			});
			if (serviceTier && output.usage.cost.totalOrigin !== "provider-billed") options?.applyServiceTierPricing?.(output.usage, serviceTier, model);
			const terminalUsage = Boolean(finishReason || choice?.finish_reason || chunk.choices?.length === 0);
			const completeCounts = [usage.prompt_tokens, usage.completion_tokens].every((value) => asNonNegativeFiniteNumber(value) !== void 0);
			output.usage.usageReport = { state: terminalUsage && completeCounts ? "available" : "unavailable" };
		}
		if (choice?.finish_reason) {
			const finishReasonResult = mapOpenAIStopReason(choice.finish_reason, { allowSingularToolCall: true });
			finishReason = finishReasonResult.stopReason;
			output.stopReason = finishReasonResult.stopReason;
			if (finishReasonResult.errorMessage) output.errorMessage = finishReasonResult.errorMessage;
		}
		if (!choice || !rawChoiceDelta) {
			emitReasoningUsageActivity(hasReasoningUsageActivity);
			continue;
		}
		for (const normalizedDelta of normalizeToolCallDeltas(rawChoiceDelta, choice.finish_reason)) {
			const choiceDelta = normalizedDelta.delta;
			const deltaFields = choiceDelta;
			if (typeof deltaFields.reasoning_opaque === "string" && deltaFields.reasoning_opaque) reasoningOpaque = deltaFields.reasoning_opaque;
			const reasoningBatch = readOpenAICompletionsReasoningBatch(observeOnly && Array.isArray(deltaFields.reasoning_details) && Object.entries(deltaFields).some(([key, value]) => isEchoedReasoningField(key) && value) ? {
				...deltaFields,
				reasoning_details: deltaFields.reasoning_details.filter((detail) => detail?.type !== "reasoning.text" && detail?.type !== "reasoning.summary")
			} : deltaFields, visibleReasoningDetailTypes, observeOnly);
			const contentDeltas = readOpenAICompletionsContentDeltas(choiceDelta.content, choiceDelta.refusal, reasoningBatch.mirroredThinking);
			const lastVisibleTextIndex = contentDeltas.findLastIndex((delta) => delta.kind === "text");
			if (reasoningBatch.hasThinking) {
				noteSuppressedReasoning();
				beginReasoning(reasoningBatch.hasVisibleText || lastVisibleTextIndex !== -1);
				reasoningBatch.deltas.forEach(appendContentDelta);
			}
			for (const [contentDeltaIndex, contentDelta] of contentDeltas.entries()) if (contentDelta.kind === "text") {
				const parts = gemmaToolCallRecoverer?.push(contentDelta.text) ?? [contentDelta];
				for (const part of parts) for (const routedDelta of reasoningTagTextPartitioner.pushVisible(part.text)) appendPartitionedVisibleDelta(routedDelta);
			} else {
				beginReasoning(contentDeltaIndex < lastVisibleTextIndex);
				noteSuppressedReasoning();
				appendContentDelta(contentDelta);
			}
			if (!reasoningBatch.hasThinking) reasoningBatch.deltas.forEach(appendContentDelta);
			const toolCallDeltas = normalizedDelta.toolCalls;
			if (toolCallDeltas.length > 0) {
				flushGemmaToolCallRecoverer(false);
				sawNativeToolCallDelta = true;
				flushReasoningTagTextPartitioner(false);
				for (const part of deepSeekTextFilter?.settle() ?? []) appendVisibleTextDelta(part);
				for (const toolCall of toolCallDeltas) {
					const streamIndex = typeof toolCall.index === "number" ? toolCall.index : void 0;
					let block = streamIndex !== void 0 ? toolCallBlocksByIndex.get(streamIndex) : void 0;
					if (!block && toolCall.id) block = toolCallBlocksById.get(toolCall.id);
					const deltaSig = extractToolCallThoughtSignature(toolCall);
					if (!block) {
						finishToolCallContent();
						options?.beforeContentBlock?.("toolCall");
						if (directMode && directContent.block?.type === "thinking") directContent.block = null;
						block = {
							type: "toolCall",
							id: toolCall.id || "",
							name: toolCall.function?.name || "",
							arguments: {},
							partialJson: "",
							...deltaSig
						};
						encryptedReasoning.rememberToolCall(block.id, block);
						toolArgumentPreviewSchedules.set(block, createToolArgumentPreviewSchedule());
						appendBlock(block);
					}
					if (streamIndex !== void 0) toolCallBlocksByIndex.set(streamIndex, block);
					const conflictingId = directMode && block.id && toolCall.id && block.id !== toolCall.id;
					if (toolCall.id) {
						toolCallBlocksById.set(toolCall.id, block);
						if (!conflictingId) {
							const previousId = block.id;
							block.id = toolCall.id;
							encryptedReasoning.rememberToolCall(toolCall.id, block, previousId);
						}
					}
					currentBlock = block;
					if (toolCall.function?.name && !conflictingId) block.name = toolCall.function.name;
					if (deltaSig && !conflictingId) Object.assign(block, deltaSig);
					const toolArgumentsDelta = toolCall.function?.arguments;
					if (toolArgumentsDelta) {
						block.partialJson += toolArgumentsDelta;
						if (toolArgumentPreviewSchedules.get(block)?.(block.partialJson.length)) block.arguments = parseStreamingJson(block.partialJson);
					}
					if (toolArgumentsDelta || directMode) pushStreamEvent({
						type: "toolcall_delta",
						contentIndex: blockIndices.get(block) ?? -1,
						delta: toolArgumentsDelta ?? "",
						partial: output
					});
				}
			}
			encryptedReasoning.consumeDetails(deltaFields.reasoning_details);
		}
		emitReasoningUsageActivity(hasReasoningUsageActivity);
	}
	throwIfModelStreamAborted(options?.signal);
	if (!finishReason && (directMode || options?.sawStreamDONE?.() === false)) throw new Error("Stream ended without finish_reason");
	normalizeToolCallDeltas.settle();
	flushGemmaToolCallRecoverer();
	flushReasoningTagTextPartitioner();
	appendRecoveredParts(deepSeekToolCallRecoverer?.flush() ?? []);
	for (const part of deepSeekTextFilter?.flush() ?? []) appendVisibleTextDelta(part);
	finishToolCallContent();
	if (sawNativeToolCallDelta && recoveredToolCallBlocks.size > 0) output.content = output.content.filter((block) => block.type !== "toolCall" || !recoveredToolCallBlocks.has(block));
	finalizeOpenAICompletionsToolCalls(output, {
		allowSilentToolCallPromotion: finishReason === "stop" || sawNativeToolCallDelta && (options?.sawStreamDONE?.() ?? false),
		onConfirmedToolCall(block, contentIndex) {
			if (directMode) return;
			pushStreamEvent({
				type: "toolcall_end",
				contentIndex,
				toolCall: block,
				partial: output
			});
		}
	});
	if (reasoningOpaque && output.stopReason !== "error" && output.stopReason !== "aborted") {
		const holder = output.content.find((block) => block.type === "thinking");
		const thinkingSignature = JSON.stringify({
			reasoning_opaque: reasoningOpaque,
			...holder?.thinkingSignature ? { field: holder.thinkingSignature } : {}
		});
		if (holder) holder.thinkingSignature = thinkingSignature;
		else if (output.content.length > 0) output.content.push({
			type: "thinking",
			thinking: "",
			thinkingSignature
		});
	}
	output.usage.usageReport ??= { state: "unavailable" };
	if ((!output.usage.contextUsage || output.usage.usageReport.state === "unavailable") && !options?.signal?.aborted && output.stopReason !== "error" && output.stopReason !== "aborted") {
		output.usage.contextUsage = { state: "unavailable" };
		if (!compat.supportsUsageInStreaming) warnMissingStreamingUsage(openAIModel);
	}
	if (providerProcessingMs !== void 0) appendAssistantMessageDiagnostic(output, {
		type: "provider_timing",
		timestamp: Date.now(),
		details: { processingMs: providerProcessingMs }
	});
	if (generationTokensPerSecond !== void 0 && getAiTransportHost().isLocalGenerationModel?.(model, output.responseModel)) output.usage.generationTokensPerSecond = generationTokensPerSecond;
	if (suppressedReasoning && !model.reasoning) {
		const error = recordSuppressedReasoning(output);
		if (error) {
			if (output.stopReason === "stop") Object.assign(error, { code: REASONING_DISABLED_ERROR_CODE });
			throw error;
		}
	}
}
const MAX_MISSING_USAGE_HINT_KEYS = 256;
const missingUsageHintKeys = /* @__PURE__ */ new Set();
function warnMissingStreamingUsage(model) {
	if (detectOpenAICompletionsCompat(model).capabilities.endpointClass !== "custom") return;
	const key = `${model.provider}/${model.id}`;
	if (missingUsageHintKeys.has(key) || missingUsageHintKeys.size >= MAX_MISSING_USAGE_HINT_KEYS) return;
	missingUsageHintKeys.add(key);
	log.warn(`${key} returned no token usage; context size is estimated and token accounting is unavailable. If this endpoint supports stream_options.include_usage, set compat.supportsUsageInStreaming: true on the model in models.providers.${model.provider}.models.`, {
		provider: model.provider,
		model: model.id
	});
}
function shouldEmitOpenAICompletionsReasoning(model, options, mode = "managed") {
	if (model.compat?.requiresReasoningContentOnAssistantMessages || requiresReasoningContentReplay(model.id) || observesStreamedReasoning(model)) return true;
	if (!model.reasoning) return false;
	const effort = options?.reasoningEffort ?? (mode === "managed" ? options?.reasoning ?? "high" : void 0);
	return Boolean(effort && isOpenAICompletionsThinkingEnabled(effort));
}
// packages/ai/src/providers/openai-web-search-tools.ts
function hasResponsesWebSearchTool(tools) {
	if (!Array.isArray(tools)) return false;
	return tools.some((tool) => {
		if (!isRecord(tool)) return false;
		if (tool.type === "web_search") return true;
		if (tool.type === "function" && tool.name === "web_search") return true;
		const fn = tool.function;
		return isRecord(fn) && fn.name === "web_search";
	});
}
// packages/ai/src/transports/openai-responses-params-internal.ts
const OPENAI_CODEX_RESPONSES_UNSUPPORTED_PARAMS = [
	"max_output_tokens",
	"metadata",
	"prompt_cache_retention",
	"prompt_cache_options",
	"service_tier",
	"temperature",
	"top_p"
];
function stripOpenAICodexResponsesUnsupportedTextFields(params) {
	const text = params.text;
	if (!text || typeof text !== "object" || Array.isArray(text)) return;
	const sanitizedText = { ...text };
	delete sanitizedText.format;
	if (Object.keys(sanitizedText).length > 0) params.text = sanitizedText;
	else delete params.text;
}
function sanitizeOpenAICodexResponsesParams(model, params) {
	if (!usesNativeOpenAICodexResponsesBackend(model)) return params;
	for (const key of OPENAI_CODEX_RESPONSES_UNSUPPORTED_PARAMS) delete params[key];
	Object.assign(params, { store: false });
	stripOpenAICodexResponsesUnsupportedTextFields(params);
	return params;
}
function buildOpenAIResponsesInstructionsText(context) {
	if (!context.systemPrompt) return;
	return prepareSystemPrompt(context.systemPrompt, context.preparedSystemPrompt).instructions;
}
function isInputMessage(item) {
	return "role" in item && item.type === "message" && Array.isArray(item.content);
}
function relocateResponsesRuntimeFacts(context, messages) {
	const relocation = context.systemPrompt ? prepareSystemPrompt(context.systemPrompt, context.preparedSystemPrompt).relocation : void 0;
	const userIndex = messages.findIndex((item) => isInputMessage(item) && item.role === "user");
	const user = messages[userIndex];
	if (!relocation || !user || !isInputMessage(user)) return;
	messages[userIndex] = {
		...user,
		content: [...user.content, {
			type: "input_text",
			text: relocation.relocatable
		}]
	};
	const promptIndex = messages.findIndex((item) => RESPONSES_SYSTEM_PROMPT in item);
	const prompt = messages[promptIndex];
	if (prompt && isInputMessage(prompt)) messages[promptIndex] = {
		...prompt,
		content: [{
			type: "input_text",
			text: relocation.remainingPrompt
		}]
	};
	return relocation.remainingPrompt;
}
function responsesInputOptions(model, options, payloadPolicy = resolveOpenAIResponsesPayloadPolicy(model, { storeMode: "transport-default" })) {
	const policyAllowsReplayIds = payloadPolicy.explicitStore !== false && !payloadPolicy.shouldStripStore;
	const replayResponsesItemIds = !usesNativeOpenAICodexResponsesBackend(model) && (options?.replayResponsesItemIds ?? policyAllowsReplayIds);
	return {
		providerInput: options?.[PROVIDER_MODEL_INPUT],
		includeSystemPrompt: !payloadPolicy.usesInstructionsField,
		replayResponsesItemIds,
		authProfileId: options?.authProfileId,
		mutableInput: hasMutableModelPayloadHook(options?.onPayload),
		sessionId: options?.sessionId
	};
}
function prepareCompactedInput(model, context, options, timingIds) {
	const conversion = responsesInputOptions(model, options);
	const host = getAiTransportHost();
	const source = context.messages.map((message) => host.immutableData?.isDeeplyFrozenPlainData(message) ? message : cloneResponsesInputForPayloadHook(message));
	const prompt = context.systemPrompt;
	const prepared = context.preparedSystemPrompt;
	let recovered = false;
	const completedReplies = /* @__PURE__ */ new Map();
	const input = convertResponsesMessages(model, context, OPENAI_RESPONSES_TOOL_CALL_PROVIDERS, {
		...conversion,
		completedReplies,
		onItemRecovery: () => {
			recovered = true;
		}
	});
	let taken = false;
	const take = (target, next, actual, onItemRecovery) => {
		if (taken) return;
		taken = true;
		if (target !== model || next !== context || host !== getAiTransportHost() || preparedRequestSuffix.has(next) || prompt !== next.systemPrompt || prepared !== next.preparedSystemPrompt || !projectedJsonEqual(source, next.messages) || !projectedJsonEqual(conversion, actual)) return;
		if (recovered) onItemRecovery?.();
		return input;
	};
	return {
		input,
		take,
		evidence: captureCompactedDeadlineEvidence(input, completedReplies, timingIds)
	};
}
function resolveResponsesMaxTokens(model, options) {
	const limit = options?.maxTokens || model.maxTokens;
	return limit ? clampMaxTokensToModel(model, Math.max(limit, 16)) : void 0;
}
function buildOpenAIResponsesParams(model, context, options, metadata, replayMode, onItemRecovery) {
	const payloadPolicy = resolveOpenAIResponsesPayloadPolicy(model, { storeMode: "transport-default" });
	const conversion = responsesInputOptions(model, options, payloadPolicy);
	const prepared = replayMode ? void 0 : options?.takeCompactedInput?.(model, context, conversion, onItemRecovery);
	const admitted = options?.missingCompactedDeadline;
	const completedReplies = !prepared && admitted ? /* @__PURE__ */ new Map() : void 0;
	const messages = prepared ?? convertResponsesMessages(model, context, OPENAI_RESPONSES_TOOL_CALL_PROVIDERS, {
		...conversion,
		replayMode,
		onItemRecovery,
		completedReplies
	});
	if (admitted && completedReplies) assertCompactedDeadlineRebuild(admitted, captureCompactedDeadlineEvidence(messages, completedReplies));
	if (messages.length === 0 && context.systemPrompt) {
		if (!buildOpenAIResponsesInstructionsText(context)) throw new Error("OpenAI Responses requires non-empty input when only systemPrompt is provided.");
		messages.push(buildResponsesInputMessage("user", [{
			type: "input_text",
			text: " "
		}]));
	}
	const compat = getCompat(model);
	const cacheRetention = resolveOpenAIResponsesCacheRetention(model, options, compat);
	const promptCacheKey = compat.supportsPromptCacheKey ? resolvePromptCacheKey(options, cacheRetention) : void 0;
	const relocatedInstructions = relocateResponsesRuntimeFacts(context, messages);
	let instructions = payloadPolicy.usesInstructionsField ? relocatedInstructions ?? buildOpenAIResponsesInstructionsText(context) : void 0;
	if (payloadPolicy.usesInstructionsField && (!instructions || instructions.trim().length === 0)) instructions = usesNativeOpenAICodexResponsesBackend(model) ? OPENAI_CODEX_RESPONSES_DEFAULT_INSTRUCTIONS : void 0;
	const params = {
		model: model.id,
		input: messages,
		stream: true,
		prompt_cache_key: promptCacheKey,
		...resolveOpenAIPromptCacheParams(model, cacheRetention, compat, options?.promptCacheTtl, options?.cachePrewarm),
		...instructions ? { instructions } : {},
		...metadata ? { metadata } : {}
	};
	const maxOutputTokens = resolveResponsesMaxTokens(model, options);
	if (maxOutputTokens !== void 0) params.max_output_tokens = maxOutputTokens;
	if (options?.temperature !== void 0 && supportsOpenAITemperature(model)) params.temperature = options.temperature;
	if (options?.topP !== void 0 && (readCompatPayloadBoolean(model.compat, "supportsTopP") !== void 0 || !isOpenAIGpt6Model(model) || resolveOpenAIThinkingApi(model.api) === "azure-openai-responses")) params.top_p = options.topP;
	if (options?.responseFormat !== void 0) params.text = {
		...params.text,
		format: resolveOpenAIResponsesTextFormat(options.responseFormat)
	};
	if (options?.serviceTier !== void 0 && payloadPolicy.allowsServiceTier) params.service_tier = options.serviceTier;
	if (context.tools) {
		const tools = context.tools;
		const { projection, tools: converted } = prepareResponsesTools(tools, model, conversion.mutableInput);
		if (converted.length > 0 || projection.inputToolCount === 0 && projection.diagnostics.length === 0) params.tools = converted;
		if (options?.toolChoice) {
			const toolChoice = reconcileOpenAIResponsesToolChoice(options.toolChoice, projection);
			if (toolChoice !== void 0) params.tool_choice = toolChoice;
		}
	}
	if (model.reasoning) {
		const reasoning = options?.reasoning;
		const requestedEffort = options?.reasoningEffort ?? (reasoning === "none" ? "none" : resolveOpenAISimpleReasoningEffort(model, reasoning)) ?? (options?.reasoningSummary ? "high" : payloadPolicy.defaultManagedReasoningEffort);
		const resolvedEffort = requestedEffort === void 0 ? void 0 : resolveOpenAIRequestReasoning(model, requestedEffort).effort;
		if (resolvedEffort !== void 0) {
			let effort = resolvedEffort;
			if (effort === "minimal" && hasResponsesWebSearchTool(params.tools)) for (const candidate of [
				"low",
				"medium",
				"high"
			]) {
				const resolved = resolveOpenAIRequestReasoning(model, candidate).effort;
				if (resolved && resolved !== "none" && resolved !== "minimal") {
					effort = resolved;
					break;
				}
			}
			const summary = effort !== "none" && (options?.reasoningEffort || options?.reasoning || options?.reasoningSummary !== void 0) ? options.reasoningSummary === void 0 ? "auto" : options.reasoningSummary : void 0;
			params.reasoning = {
				effort,
				...summary !== void 0 ? { summary } : {}
			};
			if (summary !== void 0) params.include = ["reasoning.encrypted_content"];
		}
	}
	applyOpenAIResponsesPayloadPolicy(params, payloadPolicy);
	return sanitizeOpenAICodexResponsesParams(model, params);
}
// packages/ai/src/transports/openai-responses-reasoning-update.ts
function isConfigurationUpdate(value) {
	return isRecord(value) && value.type === "configuration_update" && isRecord(value.reasoning) && typeof value.reasoning.effort === "string";
}
function isResponsesReasoningUpdateCompatible(request) {
	const mode = isRecord(request.reasoning) ? request.reasoning.mode : void 0;
	return request.model === "gpt-6-astra" && (mode === void 0 || mode === "standard") && (!isRecord(request.multi_agent) || request.multi_agent.enabled !== true) && request.truncation !== "auto";
}
function supportsResponsesReasoningUpdate(request) {
	return isResponsesReasoningUpdateCompatible(request) && isRecord(request.reasoning) && typeof request.reasoning.effort === "string";
}
function canReferenceResponsesReasoningHistory(previous, request) {
	return !previous.input?.some(isConfigurationUpdate) || isResponsesReasoningUpdateCompatible(request);
}
function replayResponsesReasoningUpdates(previous, request, previousOutputLength, steering) {
	if (steering !== "required-input" && (!supportsResponsesReasoningUpdate(previous) || !supportsResponsesReasoningUpdate(request)) || !Array.isArray(previous.input) || !Array.isArray(request.input) || request.input.some(isConfigurationUpdate)) return request;
	let input;
	let activeEffort = isRecord(previous.reasoning) ? previous.reasoning.effort : void 0;
	for (const [index, item] of previous.input.entries()) if (isConfigurationUpdate(item)) {
		(input ??= [...request.input]).splice(index, 0, item);
		activeEffort = item.reasoning.effort;
	}
	if (steering === "required-input") return input ? {
		...request,
		input
	} : request;
	if (!isRecord(previous.reasoning) || !isRecord(request.reasoning) || typeof request.reasoning.effort !== "string") return request;
	if (activeEffort !== request.reasoning.effort && steering !== "automatic") {
		const baselineLength = previous.input.length + previousOutputLength;
		const nextUser = (input ?? request.input).findIndex((item, index) => index >= baselineLength && "role" in item && item.role === "user");
		if (nextUser === -1) return request;
		(input ??= [...request.input]).splice(nextUser, 0, Object.freeze({
			type: "configuration_update",
			reasoning: Object.freeze({ effort: request.reasoning.effort })
		}));
	}
	if (!input && activeEffort === request.reasoning.effort) return request;
	return {
		...request,
		reasoning: {
			...request.reasoning,
			effort: previous.reasoning.effort
		},
		input: input ?? [...request.input]
	};
}
// packages/ai/src/transports/openai-responses-retained-bytes.ts
function retainedJsonBytes(value, previous) {
	const jsonBytes = /* @__PURE__ */ new Map();
	const immutable = getAiTransportHost().immutableData;
	let valueBytes = 0;
	const skeleton = JSON.stringify(value, (_key, member) => {
		if (typeof member !== "string" && !(member && typeof member === "object" && (previous?.has(member) || isSanitizedFrozenResponsesInput(member) || immutable?.isDeeplyFrozenPlainData(member)))) return member;
		let bytes = jsonBytes.get(member) ?? previous?.get(member);
		if (bytes === void 0) bytes = Buffer.byteLength(JSON.stringify(member), "utf8") - 2;
		jsonBytes.set(member, bytes);
		valueBytes += bytes;
		return "";
	});
	return {
		retainedBytes: valueBytes + Buffer.byteLength(skeleton, "utf8"),
		jsonBytes
	};
}
// packages/ai/src/transports/openai-responses-tool-call-id-shape.ts
const OPENAI_RESPONSES_ID_MAX_LENGTH = 64;
const OPENAI_RESPONSES_CALL_ID_RE = /^call_[A-Za-z0-9_-]{1,59}$/;
const OPENAI_RESPONSES_FUNCTION_CALL_ITEM_ID_RE = /^fc_[A-Za-z0-9_-]{1,61}$/;
function splitOpenAIFunctionCallPairing(id) {
	const separator = id.indexOf("|");
	if (separator <= 0 || separator >= id.length - 1) return { callId: id };
	return {
		callId: id.slice(0, separator),
		itemId: id.slice(separator + 1)
	};
}
function normalizeOpenAIResponsesIdPart(value, prefix) {
	const trimmed = value.trim();
	if ((prefix === "call_" ? OPENAI_RESPONSES_CALL_ID_RE : OPENAI_RESPONSES_FUNCTION_CALL_ITEM_ID_RE).test(trimmed)) return trimmed;
	const rawTail = trimmed.startsWith(prefix) ? trimmed.slice(prefix.length) : trimmed;
	const hash = sha256Hex(trimmed || prefix).slice(0, 10);
	const maxTailLength = 64 - prefix.length;
	const hashSuffix = `_${hash}`;
	return `${prefix}${`${rawTail.replace(/[^A-Za-z0-9_-]/g, "_").replace(/^_+|_+$/g, "").slice(0, Math.max(1, maxTailLength - hashSuffix.length)) || "id"}${hashSuffix}`.slice(0, maxTailLength)}`;
}
function normalizeOpenAIResponsesFunctionCallId(id) {
	const { callId, itemId } = splitOpenAIFunctionCallPairing(id);
	const normalizedCallId = OPENAI_RESPONSES_CALL_ID_RE.test(callId) ? callId : normalizeOpenAIResponsesIdPart(id, "call_");
	if (!itemId) return normalizedCallId;
	return `${normalizedCallId}|${normalizeOpenAIResponsesIdPart(itemId, "fc_")}`;
}
function shouldNormalizeOpenAIResponsesToolCallId(id) {
	const pairing = splitOpenAIFunctionCallPairing(id);
	if (!OPENAI_RESPONSES_CALL_ID_RE.test(pairing.callId)) return true;
	if (pairing.itemId === void 0) return false;
	return !OPENAI_RESPONSES_FUNCTION_CALL_ITEM_ID_RE.test(pairing.itemId);
}
// packages/ai/src/transports/openai-responses-continuation.ts
const HTTP_CONTINUATION_IDLE_TTL_MS = 54e5;
const MAX_HTTP_CONTINUATION_READY_ENTRIES = 1e3;
const MAX_HTTP_CONTINUATION_RETAINED_BYTES = 67108864;
const RUN_HEADERS = /* @__PURE__ */ new Set([
	"traceparent",
	"x-openclaw-turn-id",
	"x-openclaw-turn-attempt",
	"x-openclaw-session-id",
	"x-client-request-id",
	"x-request-id"
]);
function requestWithoutInput(request) {
	const { input: _input, previous_response_id: _previousResponseId, instructions: _instructions, tools: _tools, ...rest } = request;
	if (!isRecord(rest.metadata)) return rest;
	const metadata = Object.fromEntries(Object.entries(rest.metadata).filter(([key]) => key !== "openclaw_turn_id" && key !== "openclaw_turn_attempt"));
	return {
		...rest,
		metadata
	};
}
function canonicalizeToolCallId(callId, itemId) {
	if (typeof callId !== "string") return callId;
	const paired = typeof itemId === "string" && itemId ? `${callId}|${itemId}` : callId;
	if (!shouldNormalizeOpenAIResponsesToolCallId(paired)) return callId;
	return splitOpenAIFunctionCallPairing(normalizeOpenAIResponsesFunctionCallId(paired)).callId;
}
function responseToolCalls(items) {
	return items.flatMap((item) => {
		if (!isRecord(item) || item.type !== "function_call" || typeof item.call_id !== "string") return [];
		return [{
			callId: item.call_id,
			...typeof item.id === "string" ? { itemId: item.id } : {}
		}];
	});
}
function toolCallReplayShapes(call) {
	return [
		call.callId,
		canonicalizeToolCallId(call.callId, call.itemId),
		canonicalizeToolCallId(call.callId, void 0)
	].filter((shape) => typeof shape === "string");
}
function toolCallOwnerByReplayShape(calls) {
	const ownerByReplayShape = /* @__PURE__ */ new Map();
	for (const [index, call] of calls.entries()) for (const replayShape of toolCallReplayShapes(call)) {
		const owner = ownerByReplayShape.get(replayShape);
		ownerByReplayShape.set(replayShape, owner === void 0 || owner === index ? index : null);
	}
	return ownerByReplayShape;
}
function recordResponsesContinuationState(previous, lastRequest, response, continued = false) {
	const calls = previous && continued ? [...previous.pendingToolCalls ?? [], ...responseToolCalls(previous.lastResponseItems)] : responseToolCalls(lastRequest.input ?? []);
	const seenCalls = /* @__PURE__ */ new Set();
	const uniqueCalls = calls.filter((call) => {
		const key = JSON.stringify([call.callId, call.itemId]);
		if (seenCalls.has(key)) return false;
		seenCalls.add(key);
		return true;
	});
	const input = lastRequest.input ?? [];
	const ownerByReplayShape = toolCallOwnerByReplayShape(uniqueCalls);
	const replayedCallIds = /* @__PURE__ */ new Set();
	const lastCallPosition = /* @__PURE__ */ new Map();
	const lastOutputPosition = /* @__PURE__ */ new Map();
	for (const [inputIndex, item] of input.entries()) {
		if (!isRecord(item) || typeof item.call_id !== "string") continue;
		const owner = ownerByReplayShape.get(item.call_id);
		if (item.type === "function_call") replayedCallIds.add(item.call_id);
		const positions = item.type === "function_call" ? lastCallPosition : item.type === "function_call_output" ? lastOutputPosition : void 0;
		if (positions && owner !== void 0 && owner !== null) positions.set(owner, inputIndex);
	}
	const pendingToolCalls = uniqueCalls.filter((_call, index) => {
		const callPosition = lastCallPosition.get(index);
		return toolCallReplayShapes(_call).some((shape) => replayedCallIds.has(shape)) && (callPosition === void 0 || (lastOutputPosition.get(index) ?? -1) < callPosition);
	});
	return {
		lastRequest,
		lastResponseId: response.id,
		lastResponseItems: response.output.filter((item) => item.type !== "web_search_call"),
		pendingToolCalls
	};
}
function normalizeAssistantReplayInput(input, fromResponse = false, ignoreCachedItemIds = false, replayedInput) {
	return input.map((item, index) => {
		if (!isRecord(item)) return item;
		if (item.type === "reasoning") return { type: "reasoning" };
		if (item.type !== "function_call" && item.type !== "function_call_output" && !(item.type === "message" && item.role === "assistant")) return item;
		if (!fromResponse && getAiTransportHost().immutableData?.isDeeplyFrozenPlainData(item) && !("id" in item) && !("status" in item) && !("toJSON" in item) && (!("call_id" in item) || Object.prototype.propertyIsEnumerable.call(item, "call_id") && canonicalizeToolCallId(item.call_id, void 0) === item.call_id) && (item.type !== "message" || !Array.isArray(item.content) || !("toJSON" in item.content) && item.content.every((part) => !isRecord(part) || part.type !== "output_text" || !("annotations" in part) && !("logprobs" in part) && !("toJSON" in part)))) return item;
		const { id: rawId, status: _status, ...stableItem } = item;
		if (item.type === "function_call_output") {
			if ("id" in item) stableItem.id = item.id;
			if ("status" in item) stableItem.status = item.status;
		}
		if ("call_id" in stableItem) {
			const itemId = item.type === "function_call" && !(fromResponse && ignoreCachedItemIds) ? rawId : void 0;
			stableItem.call_id = canonicalizeToolCallId(stableItem.call_id, itemId);
		}
		if (fromResponse && item.type === "function_call") stableItem.arguments = normalizeOpenAIResponsesToolArguments(stableItem.arguments, replayedInput?.[index]);
		if (item.type === "message" && Array.isArray(stableItem.content)) stableItem.content = stableItem.content.map((part) => {
			if (!isRecord(part) || part.type !== "output_text") return part;
			const { annotations: _annotations, logprobs: _logprobs, ...stablePart } = part;
			return stablePart;
		});
		return stableItem;
	});
}
function callOwnerJson(owner) {
	return typeof owner === "number" ? { callOwner: owner } : { unknownCallId: owner };
}
function normalizeContinuationHistory(input) {
	const normalized = normalizeAssistantReplayInput(input);
	const callOwners = [];
	const ownerByReplayShape = toolCallOwnerByReplayShape(responseToolCalls(input));
	let callIndex = 0;
	for (const [index, item] of input.entries()) {
		const normalizedItem = normalized[index];
		if (!isRecord(item) || !isRecord(normalizedItem)) continue;
		let callId;
		if (item.type === "function_call") {
			if (typeof normalizedItem.call_id !== "string") return;
			const callOwner = ownerByReplayShape.get(normalizedItem.call_id);
			if (callOwner !== callIndex) return;
			callId = callOwner;
			callIndex += 1;
		} else if (item.type === "function_call_output" && typeof item.call_id === "string") {
			const owner = ownerByReplayShape.get(item.call_id);
			if (owner === null) return;
			callId = owner ?? String(canonicalizeToolCallId(item.call_id, void 0));
		} else continue;
		if (normalizedItem === item && !("toJSON" in normalized)) callOwners[index] = callId;
		else {
			const ownedItem = normalizedItem === item ? { ...normalizedItem } : normalizedItem;
			ownedItem.call_id = callOwnerJson(callId);
			normalized[index] = ownedItem;
		}
	}
	return {
		items: normalized,
		callOwners
	};
}
function equalContinuationHistory(current, previous) {
	const [left, right] = projectJsonPair(current.items, previous.items);
	if (!Array.isArray(left) || !Array.isArray(right)) return projectedJsonEqual(left, right);
	return left.length === right.length && left.every((item, index) => {
		const other = right[index];
		const owner = current.callOwners[index];
		const otherOwner = previous.callOwners[index];
		return item === other && isRecord(item) ? owner === otherOwner : projectedJsonEqual(owner !== void 0 && isRecord(item) ? {
			...item,
			call_id: callOwnerJson(owner)
		} : item, otherOwner !== void 0 && isRecord(other) ? {
			...other,
			call_id: callOwnerJson(otherOwner)
		} : other);
	});
}
function responsesContinuationRequestFingerprint(request) {
	return sha256StableValue(projectJsonObject(requestWithoutInput(request))).digest;
}
const emptyPrefix = { digest: createHash("sha256").update("[") };
const prefixCheckpoints = /* @__PURE__ */ new WeakMap();
function appendPrefixValues(digest, values, offset) {
	let text = "";
	let index = offset;
	const ancestors = /* @__PURE__ */ new Map();
	const write = (chunk) => {
		text += chunk;
		if (text.length >= 16384) {
			digest.update(text);
			text = "";
		}
	};
	for (const value of values) {
		if (index > 0) write(",");
		writeStableStringify(projectJsonValue(value, String(index++), ancestors) ?? null, write);
	}
	digest.update(text);
}
function checkpointResponsesReasoningPrefix(input, output, previousState, previous) {
	const previousInput = previousState?.lastRequest.input ?? [];
	const previousOutput = previousState?.lastResponseItems ?? [];
	let offset = previous?.length ?? 0;
	const sharedInputLength = Math.min(offset, previousInput.length);
	let length = 0;
	for (const item of input) {
		const origin = getResponsesInputOrigin(item);
		if (!origin || !matchesResponsesInputOrigin(item, origin)) break;
		if (offset && length < sharedInputLength && origin !== getResponsesInputOrigin(previousInput[length])) offset = 0;
		length++;
	}
	if (offset > length || offset > previousInput.length && (offset !== previousInput.length + previousOutput.length || !jsonValuesEqual(normalizeAssistantReplayInput(input.slice(previousInput.length, offset)), normalizeAssistantReplayInput(previousOutput, true, false, previousOutput)))) offset = 0;
	const digest = (offset && previous?.digest || emptyPrefix.digest).copy();
	appendPrefixValues(digest, normalizeAssistantReplayInput(input.slice(offset, length)), offset);
	const prefix = length < input.length || output.some((item) => !isRecord(item) || item.type !== "message" && item.type !== "reasoning") ? {
		digest: digest.copy(),
		length
	} : void 0;
	appendPrefixValues(digest, [...normalizeAssistantReplayInput(input.slice(length)), ...normalizeAssistantReplayInput(output, true, false, output)], length);
	return {
		prefix: prefix ?? {
			digest: digest.copy(),
			length: length + output.length
		},
		hash: digest.update("]").digest("hex")
	};
}
function responsesContinuationPrefixFingerprint(input, output = []) {
	const immutable = getAiTransportHost().immutableData;
	let prefix = emptyPrefix;
	let retainedDigest = emptyPrefix.digest;
	let retainedLength = 0;
	let length = 0;
	for (const item of input) {
		if (!item || typeof item !== "object") break;
		let next = prefixCheckpoints.get(item);
		if (!next && !isSanitizedFrozenResponsesInput(item) && !immutable?.isDeeplyFrozenPlainData(item)) break;
		if (next?.previous !== prefix) {
			next = { previous: prefix };
			prefixCheckpoints.set(item, next);
		}
		prefix = next;
		length++;
		if (next.digest) {
			retainedDigest = next.digest;
			retainedLength = length;
		}
	}
	if (length > 0) {
		const digest = retainedDigest.copy();
		if (retainedLength < length) {
			appendPrefixValues(digest, normalizeAssistantReplayInput(input.slice(retainedLength, length)), retainedLength);
			prefix.digest = digest.copy();
		}
		if (length < input.length || output.length > 0) appendPrefixValues(digest, [...normalizeAssistantReplayInput(input.slice(length)), ...normalizeAssistantReplayInput(output, true, false, output)], length);
		return digest.update("]").digest("hex");
	}
	return sha256StableValue(projectJsonObject([...normalizeAssistantReplayInput(input), ...normalizeAssistantReplayInput(output, true, false, output)])).digest;
}
function resolveResponsesContinuationRequest(continuation, request, steering) {
	if (!continuation) return {
		request,
		continuationStatus: "no_previous_response"
	};
	if (request.previous_response_id) return {
		request,
		continuationStatus: "explicit_previous_response_id"
	};
	if (!canReferenceResponsesReasoningHistory(continuation.lastRequest, request)) return {
		request,
		continuationStatus: "request_changed"
	};
	const prepared = replayResponsesReasoningUpdates(continuation.lastRequest, request, continuation.lastResponseItems.length, steering);
	if (steering !== "required-input" && !jsonValuesEqual(requestWithoutInput(prepared), requestWithoutInput(continuation.lastRequest))) return {
		request,
		continuationStatus: "request_changed"
	};
	const currentInput = prepared.input ?? [];
	const previousInput = continuation.lastRequest.input ?? [];
	const baselineLength = previousInput.length + continuation.lastResponseItems.length;
	if (currentInput.length < baselineLength) return {
		request,
		continuationStatus: "history_shorter"
	};
	const replayedToolRoundInput = currentInput.slice(previousInput.length, baselineLength);
	const replayedToolRound = normalizeAssistantReplayInput(replayedToolRoundInput);
	if (![false, true].some((ignoreCachedItemIds) => jsonValuesEqual(replayedToolRound, normalizeAssistantReplayInput(continuation.lastResponseItems, true, ignoreCachedItemIds, replayedToolRoundInput)))) return {
		request,
		continuationStatus: "history_changed"
	};
	if (!hasSameResponsesInputPrefix(previousInput, currentInput)) {
		const historyCurrentInput = currentInput.slice(0, previousInput.length);
		for (const [index, previousItem] of previousInput.entries()) {
			const currentItem = historyCurrentInput[index];
			if (!isRecord(previousItem) || !isRecord(currentItem)) continue;
			if (previousItem.type === "function_call" && currentItem.type === "function_call") {
				if (typeof previousItem.call_id === "string" && typeof currentItem.call_id === "string" && !toolCallReplayShapes({
					callId: previousItem.call_id,
					...typeof previousItem.id === "string" ? { itemId: previousItem.id } : {}
				}).includes(currentItem.call_id)) return {
					request,
					continuationStatus: "history_changed"
				};
			}
			if (previousItem.type === "function_call_output" && currentItem.type === "function_call_output" && typeof previousItem.call_id === "string" && typeof currentItem.call_id === "string" && currentItem.call_id !== previousItem.call_id && currentItem.call_id !== canonicalizeToolCallId(previousItem.call_id, void 0)) return {
				request,
				continuationStatus: "history_changed"
			};
		}
		const normalizedPrevious = normalizeContinuationHistory(previousInput);
		const normalizedCurrent = normalizeContinuationHistory(historyCurrentInput);
		if (normalizedPrevious === void 0 || normalizedCurrent === void 0 || !equalContinuationHistory(normalizedCurrent, normalizedPrevious)) return {
			request,
			continuationStatus: "history_changed"
		};
	}
	const delta = currentInput.slice(baselineLength);
	const cachedResponseItems = continuation.lastResponseItems;
	const pendingToolCalls = continuation.pendingToolCalls ?? [];
	const currentResponseCalls = responseToolCalls(cachedResponseItems);
	const replayedCalls = replayedToolRoundInput.filter((item) => isRecord(item) && item.type === "function_call");
	if (currentResponseCalls.length !== replayedCalls.length) return {
		request,
		continuationStatus: "history_changed"
	};
	const cachedCalls = [...pendingToolCalls, ...currentResponseCalls];
	const currentCallOffset = pendingToolCalls.length;
	const ownerByReplayShape = toolCallOwnerByReplayShape(cachedCalls);
	for (const index of currentResponseCalls.keys()) {
		const replayedCallId = replayedCalls[index]?.call_id;
		if (typeof replayedCallId !== "string" || ownerByReplayShape.get(replayedCallId) !== currentCallOffset + index) return {
			request,
			continuationStatus: "history_changed"
		};
	}
	const restoredInput = [];
	for (const item of delta) {
		if (!isRecord(item) || item.type !== "function_call_output" || typeof item.call_id !== "string") {
			restoredInput.push(item);
			continue;
		}
		const owner = ownerByReplayShape.get(item.call_id);
		if (owner === void 0 || owner === null) return {
			request,
			continuationStatus: "history_changed"
		};
		const rawCallId = cachedCalls[owner]?.callId;
		if (!rawCallId) return {
			request,
			continuationStatus: "history_changed"
		};
		restoredInput.push(rawCallId === item.call_id ? item : {
			...item,
			call_id: rawCallId
		});
	}
	const restoredResponseInput = restoredInput;
	return {
		request: {
			...prepared,
			previous_response_id: continuation.lastResponseId,
			input: restoredResponseInput
		},
		...prepared !== request ? { fullRequest: prepared } : {},
		continuationStatus: "continued"
	};
}
const httpContinuationEntries = /* @__PURE__ */ new Map();
const readyHttpContinuationEntries = /* @__PURE__ */ new Map();
let httpContinuationRetainedBytes = 0;
function createHttpContinuationTimer(key) {
	const timer = setTimeout(() => {
		const entry = httpContinuationEntries.get(key);
		if (entry?.kind === "ready" && entry.idleTimer === timer) deleteHttpContinuationIfOwned(key, entry);
	}, HTTP_CONTINUATION_IDLE_TTL_MS);
	timer.unref?.();
	return timer;
}
function deleteHttpContinuationIfOwned(key, entry) {
	if (httpContinuationEntries.get(key) !== entry) return;
	if (entry.kind === "ready") {
		clearTimeout(entry.idleTimer);
		httpContinuationRetainedBytes -= entry.retainedBytes;
		readyHttpContinuationEntries.delete(key);
	}
	httpContinuationEntries.delete(key);
}
function evictReadyEntriesForCapacity(pendingBytes) {
	for (;;) {
		const overCapacity = readyHttpContinuationEntries.size >= MAX_HTTP_CONTINUATION_READY_ENTRIES;
		const overBudget = httpContinuationRetainedBytes + pendingBytes > MAX_HTTP_CONTINUATION_RETAINED_BYTES;
		if (!overCapacity && !overBudget) return;
		const oldest = readyHttpContinuationEntries.entries().next();
		if (oldest.done) return;
		const [oldestKey, oldestEntry] = oldest.value;
		deleteHttpContinuationIfOwned(oldestKey, oldestEntry);
	}
}
function connectionIdentity(params) {
	const headers = Object.entries(resolveAiTransportHeaderSentinels(params.headers) ?? {}).map(([name, value]) => [name.toLowerCase(), value]).filter(([name]) => !RUN_HEADERS.has(name)).toSorted(([a], [b]) => a.localeCompare(b));
	return sha256Hex(JSON.stringify([
		getAiTransportHost().resolveSecretSentinel(params.apiKey),
		params.baseUrl,
		headers
	]));
}
function compactedToolBaseline(state, request, messages) {
	const index = messages.findLastIndex((message) => message.role === "assistant");
	const response = messages[index];
	if (response?.role !== "assistant" || response.stopReason !== "toolUse" || response.responseId !== state.lastResponseId || response.model !== request.model) return;
	const rawCalls = response.content.filter((item) => item.type === "toolCall");
	const rawResults = messages.slice(index + 1).filter((message) => message.role === "toolResult");
	if (!rawCalls.length || rawCalls.length !== rawResults.length || rawCalls.some((call, i) => call.id !== rawResults[i]?.toolCallId || call.name !== rawResults[i]?.toolName)) return;
	const input = request.input;
	if (!input || state.pendingToolCalls?.length) return;
	const lastResponseItems = state.lastResponseItems.filter((item) => item.type !== "reasoning");
	const calls = responseToolCalls(lastResponseItems);
	const lastCall = input.findLastIndex((item) => item.type === "function_call");
	const start = lastCall + 1 - lastResponseItems.length;
	if (!calls.length || start < 0) return;
	const results = input.slice(lastCall + 1).filter((item) => item.type === "function_call_output");
	if (results.length !== calls.length || calls.some((call, i) => !toolCallReplayShapes(call).includes(results[i]?.call_id ?? ""))) return;
	return {
		...state,
		lastRequest: {
			...state.lastRequest,
			input: input.slice(0, start)
		},
		lastResponseItems
	};
}
function lastUnanchoredTiming(input, ids) {
	return input.findLastIndex((item) => isTimingItem(item) && ids.has(item.id));
}
function persistentTransitionIndex(input, completedReplies) {
	let start;
	let timed = false;
	let replied = false;
	for (const [index, item] of input.entries()) if ("role" in item && item.role === "user") {
		if (replied && !timed) start = index;
		timed = false;
		replied = false;
	} else if (isTimingItem(item)) timed = true;
	else if ("role" in item && item.role === "assistant" || item.type === "function_call") replied = !completedReplies || completedReplies.has(index);
	return start;
}
var PersistentResponsesTurn = class {
	constructor() {
		this.#compacted = false;
		this.reasoning = { experimental: { persistent: { deadline: "24h" } } };
	}
	#compacted;
	#transitionIndex;
	restoreCompactedContext(model, context, sessionId, readHistory, options) {
		let takeCompactedInput;
		let missingDeadline;
		return {
			context: restoreCompactedResponsesDeadline(context, model, sessionId, readHistory, (timingIds) => {
				const prepared = prepareCompactedInput(model, context, {
					...options,
					sessionId
				}, timingIds);
				if (!this.#discardsTiming(prepared.input, prepared.evidence)) return false;
				takeCompactedInput = prepared.take;
				missingDeadline = prepared.evidence;
				return true;
			}),
			missingDeadline,
			takeCompactedInput
		};
	}
	#discardsTiming(input, evidence, source = "request") {
		const start = persistentTransitionIndex(input, matchCompletedReplies(input, evidence.dialogue, source));
		const last = lastUnanchoredTiming(input, evidence.timingIds);
		return start !== void 0 && last >= 0 && last < Math.min(this.#transitionIndex ?? start, start);
	}
	wireRequest(request, missingDeadline) {
		const { input, reasoning: _reasoning, tools, ...rest } = request;
		if (missingDeadline) {
			if (lastUnanchoredTiming(input, missingDeadline.timingIds) >= 0 && (request.previous_response_id || !this.#discardsTiming(input, missingDeadline, this.#replay ? "provider-replay" : "request"))) throw persistentChainLostError();
		}
		if (this.#transitionIndex === void 0) return request;
		const base = {
			...rest,
			tools: tools?.filter((tool) => !isRecord(tool) || tool.type !== "clock")
		};
		if (request.previous_response_id) return {
			...base,
			input
		};
		const update = {
			type: "configuration_update",
			reasoning: this.reasoning,
			tools: { add: [{ definition: { type: "clock" } }] }
		};
		const start = this.#transitionIndex;
		const history = input.slice(0, start).filter((item) => !isTimingItem(item));
		return {
			...base,
			input: [
				...history,
				update,
				...input.slice(start)
			]
		};
	}
	recordCompaction(messages) {
		const response = messages.findLast((message) => message.role === "assistant");
		this.#compacted = Boolean(this.#previous && response?.stopReason === "toolUse" && response.responseId === this.#previous.lastResponseId);
	}
	#identity;
	#previous;
	#replay;
	prepare(params) {
		if (params.missingDeadline && !this.#discardsTiming(params.request.input ?? [], params.missingDeadline)) throw persistentChainLostError();
		const identity = connectionIdentity(params);
		const previous = this.#compacted && this.#previous ? compactedToolBaseline(this.#previous, params.request, params.messages) : this.#previous;
		const { request, continuationStatus } = resolveResponsesContinuationRequest(previous ? {
			...previous,
			lastRequest: {
				...previous.lastRequest,
				service_tier: params.request.service_tier
			}
		} : previous, params.request);
		if (this.#identity !== void 0 && this.#identity !== identity || (this.#identity !== void 0 || params.resumingTool) && continuationStatus !== "continued") throw persistentChainLostError();
		if (!previous) this.#transitionIndex = persistentTransitionIndex(params.request.input ?? []);
		const replay = this.#replay ? [...this.#replay, ...request.input ?? []] : void 0;
		const wire = replay ? {
			...params.request,
			input: replay
		} : request;
		return {
			request: previous ? wire : void 0,
			commit: (response) => {
				this.#identity = identity;
				this.#compacted = false;
				this.#previous = recordResponsesContinuationState(previous, params.request, response, true);
				const stored = params.request.store === true && response.store === true;
				this.#replay = stored ? void 0 : [...replay ?? params.request.input ?? [], ...response.output];
				return stored;
			}
		};
	}
};
function continuationKey(sessionId, identity) {
	return `${getSessionResourceOwnerId(getAiTransportHost())}\0${sessionId}\0${connectionIdentity(identity)}`;
}
function readOpenAIResponsesHttpContinuation(params) {
	const entry = httpContinuationEntries.get(continuationKey(params.sessionId, params));
	if (entry?.kind !== "ready" || entry.state.lastRequest.store === false || params.request.store === false) return;
	const resolved = resolveResponsesContinuationRequest(entry.state, params.request, "required-input");
	return resolved.continuationStatus === "continued" ? resolved.request : void 0;
}
function claimOpenAIResponsesHttpContinuation(params) {
	const { sessionId } = params.scope;
	const owner = getAiTransportHost();
	const key = continuationKey(sessionId, params);
	const previous = httpContinuationEntries.get(key);
	if (previous?.kind === "claimed") return;
	if (previous) deleteHttpContinuationIfOwned(key, previous);
	const request = previous ? params.request : params.restoreRequest?.() ?? params.request;
	const previousState = previous?.state;
	const stateless = params.request.store === false;
	const resolved = previousState && (!stateless || replayResponsesReasoningUpdates(previousState.lastRequest, request, previousState.lastResponseItems.length) !== request) ? resolveResponsesContinuationRequest(previousState, request) : void 0;
	const fullRequest = resolved?.fullRequest ?? request;
	const continuationRequest = stateless ? fullRequest : resolved?.request ?? request;
	const claimed = {
		kind: "claimed",
		sessionId,
		owner
	};
	httpContinuationEntries.set(key, claimed);
	let reasoningPrefix;
	let reasoningInput;
	return {
		request: continuationRequest,
		fullRequest,
		prefixFingerprint: (effectiveRequest, input, output) => {
			const first = input[0];
			const origin = getResponsesInputOrigin(first);
			if (!origin || origin === first || Object.getPrototypeOf(input) !== Array.prototype) return responsesContinuationPrefixFingerprint(input, output);
			reasoningInput = effectiveRequest.input?.slice();
			const result = checkpointResponsesReasoningPrefix(reasoningInput ?? input, output, previousState, effectiveRequest.model === previousState?.lastRequest.model ? previous?.reasoningPrefix : void 0);
			reasoningPrefix = result.prefix;
			return result.hash;
		},
		commit: (effectiveRequest, response, dispatchedPreviousResponseId) => {
			if (httpContinuationEntries.get(key) !== claimed) return;
			const state = recordResponsesContinuationState(previous?.state, reasoningInput ? {
				...effectiveRequest,
				input: reasoningInput
			} : effectiveRequest, response, previous !== void 0 && dispatchedPreviousResponseId === previous.state.lastResponseId);
			const { retainedBytes, jsonBytes } = retainedJsonBytes(state, previous?.jsonBytes);
			if (retainedBytes > MAX_HTTP_CONTINUATION_RETAINED_BYTES) {
				deleteHttpContinuationIfOwned(key, claimed);
				return;
			}
			evictReadyEntriesForCapacity(retainedBytes);
			const ready = {
				...claimed,
				kind: "ready",
				state,
				reasoningPrefix,
				idleTimer: owner.runInDetachedAsyncContext(() => createHttpContinuationTimer(key)),
				retainedBytes,
				jsonBytes
			};
			httpContinuationRetainedBytes += retainedBytes;
			httpContinuationEntries.set(key, ready);
			readyHttpContinuationEntries.set(key, ready);
		},
		release: () => deleteHttpContinuationIfOwned(key, claimed)
	};
}
registerSessionResourceCleanup((sessionId, owner) => {
	for (const [key, entry] of httpContinuationEntries) if ((!owner || entry.owner === owner) && (!sessionId || entry.sessionId === sessionId)) deleteHttpContinuationIfOwned(key, entry);
});
// packages/ai/src/transports/openai-responses-reasoning-state.ts
function recordResponsesReasoningState(message, model, identity, request, output, fingerprint) {
	if (!isRecord(request.reasoning)) return;
	const context = buildProviderReplayContext(model, identity);
	if (isRecord(request.reasoning.experimental) && request.reasoning.experimental.persistent) {
		recordResponsesTiming(message, context, output);
		return;
	}
	if (!supportsResponsesReasoningUpdate(request) || !request.input || request.previous_response_id || message.providerReplay) return;
	const reasoning = {
		...context,
		effort: request.reasoning.effort,
		controls: request.input.reduce((controls, item, index) => {
			if (isConfigurationUpdate(item)) controls.push({
				index,
				item
			});
			return controls;
		}, []),
		inputLength: request.input.length,
		outputLength: output.length,
		prefixHash: fingerprint ? fingerprint(request, request.input, output) : responsesContinuationPrefixFingerprint(request.input, output),
		requestHash: responsesContinuationRequestFingerprint(request)
	};
	Object.assign(message, { openclawResponsesInputReplay: {
		...readResponsesInputReplayState(message),
		reasoning
	} });
}
function restoreResponsesReasoningState(context, model, identity, request) {
	const latest = context.messages.findLast((message) => message.role === "assistant");
	const state = latest ? readResponsesInputReplayState(latest)?.reasoning : void 0;
	if (!isRecord(state)) return request;
	const { effort, inputLength, outputLength, controls, prefixHash, requestHash } = state;
	if (!isProviderReplayContext(state) || !providerReplayContextMatches(state, buildProviderReplayContext(model, identity)) || latest?.providerReplay || !supportsResponsesReasoningUpdate(request) || !isRecord(request.reasoning) || !request.input || request.previous_response_id || request.input.some(isConfigurationUpdate) || typeof effort !== "string" || typeof inputLength !== "number" || !Number.isSafeInteger(inputLength) || inputLength < 0 || typeof outputLength !== "number" || !Number.isSafeInteger(outputLength) || outputLength < 0 || !Array.isArray(controls) || controls.length > inputLength || controls.length === 0 && effort === request.reasoning.effort || inputLength + outputLength > request.input.length + controls.length) return request;
	const previousInput = request.input.slice(0, inputLength - controls.length);
	let lastIndex = -1;
	for (const control of controls) {
		if (!isRecord(control) || typeof control.index !== "number" || !Number.isSafeInteger(control.index) || control.index <= lastIndex || control.index > previousInput.length || !isConfigurationUpdate(control.item)) return request;
		previousInput.splice(control.index, 0, control.item);
		lastIndex = control.index;
	}
	const previous = {
		...request,
		reasoning: {
			...request.reasoning,
			effort
		},
		input: previousInput
	};
	if (responsesContinuationRequestFingerprint(previous) !== requestHash) return request;
	const prepared = replayResponsesReasoningUpdates(previous, request, outputLength);
	if (responsesContinuationPrefixFingerprint((prepared.input ?? []).slice(0, inputLength + outputLength)) !== prefixHash) return request;
	return prepared;
}
// packages/ai/src/transports/openai-responses-steering.ts
function cloneWireRequest(request) {
	const serialized = JSON.stringify(request);
	return JSON.parse(serialized);
}
async function projectResponsesSteeringInput(request, project) {
	const { input: activeInput, ...activeSettings } = cloneWireRequest(request);
	if (!Array.isArray(activeInput)) return [];
	const { input, ...settings } = cloneWireRequest(await project());
	if (!Array.isArray(input) || !isDeepStrictEqual(settings, activeSettings) || !isDeepStrictEqual(input.slice(0, activeInput.length), activeInput)) return [];
	const projected = input.slice(activeInput.length);
	return projected.every((item) => isRecord(item) && item.role === "user") ? projected : [];
}
function createResponsesSteering(params) {
	const needsContinuation = params.needsContinuation;
	let responseId;
	let active = params;
	let unsubscribe;
	const pending = [];
	const accepted = /* @__PURE__ */ new Map();
	const acknowledged = /* @__PURE__ */ new Set();
	const seal = () => {
		active = void 0;
		const cleanup = unsubscribe;
		unsubscribe = void 0;
		cleanup?.();
	};
	return {
		get responseId() {
			return responseId;
		},
		get pending() {
			return pending.length > 0;
		},
		get acceptedInput() {
			return [...accepted.values()].flat();
		},
		seal,
		close(error) {
			seal();
			for (const submission of pending.splice(0)) submission.reject(error);
		},
		handle(event) {
			if (!isRecord(event)) return false;
			if (event.type === "response.created" && !responseId && active) {
				const response = isRecord(event.response) ? event.response : void 0;
				if (typeof response?.id !== "string" || !response.id.trim()) throw new Error("Responses steering requires a response identity");
				const activeResponseId = response.id;
				responseId = activeResponseId;
				const cleanup = active.onActiveResponse({
					needsContinuation: needsContinuation === void 0 ? void 0 : () => needsContinuation,
					steer(messages) {
						if (!active || messages.length === 0) return Promise.resolve(false);
						active.assertActive();
						const converted = active.toInput(messages);
						const submit = (input) => {
							const callbacks = active;
							if (!callbacks || input.length === 0) return Promise.resolve(false);
							callbacks.assertActive();
							return new Promise((resolve, reject) => {
								pending.push({
									input,
									resolve,
									reject
								});
								callbacks.send({
									type: "response.steer",
									previous_response_id: activeResponseId,
									input
								});
							});
						};
						return Array.isArray(converted) ? submit(converted) : converted.then(submit);
					}
				});
				if (!active) cleanup?.();
				else unsubscribe = cleanup;
				return false;
			}
			if (event.type !== "response.steer.accepted" && event.type !== "response.steer.failed" && event.type !== "response.steer.pending") return false;
			const steer = isRecord(event.steer) ? event.steer : void 0;
			if (!responseId || steer?.previous_response_id !== responseId) throw new Error("Responses steering acknowledgement has an unexpected identity");
			if (event.type === "response.steer.failed" && steer.id === void 0) {
				const index = pending.findIndex((submission) => stableStringify(submission.input) === stableStringify(steer.input));
				const submission = pending[index];
				if (!submission) throw new Error("Responses steering acknowledgement has no pending submission");
				pending.splice(index, 1);
				submission.resolve(false);
				return true;
			}
			if (typeof steer.id !== "string" || !steer.id.trim()) throw new Error("Responses steering acknowledgement has an unexpected identity");
			if (event.type === "response.steer.pending") {
				if (!accepted.has(steer.id)) throw new Error("Responses steering pending event has no accepted submission");
				return true;
			}
			if (event.type === "response.steer.failed" && accepted.has(steer.id)) throw new Error("OpenAI could not apply accepted steering; the queued message remains in the conversation");
			if (acknowledged.has(steer.id)) throw new Error("Responses steering acknowledgement was already applied");
			const submission = pending.shift();
			if (!submission) throw new Error("Responses steering acknowledgement has no pending submission");
			acknowledged.add(steer.id);
			if (event.type === "response.steer.accepted") {
				accepted.set(steer.id, submission.input);
				submission.resolve(true);
			} else submission.resolve(false);
			return true;
		}
	};
}
function omitAcceptedSteering(input, accepted) {
	const remaining = [...input];
	for (const message of accepted) {
		const index = remaining.findIndex((item) => stableStringify(item) === stableStringify(message));
		if (index < 0) throw new Error("Responses steering continuation no longer contains the accepted user input");
		remaining.splice(index, 1);
	}
	return remaining;
}
// packages/ai/src/transports/openai-responses-websocket-options.ts
function resolveNativeOpenAIResponsesWebSocketMode(model, transport) {
	if (transport !== "websocket" && transport !== "websocket-cached" && transport !== "auto") return;
	if (getAiTransportHost().requiresManagedTransport(model, "fetch")) return;
	return supportsNativeOpenAIResponsesEndpoint(model) ? transport : void 0;
}
function combineWebSocketTimeoutSignal(signal, model, timeoutMs) {
	const resolvedTimeoutMs = timeoutMs !== void 0 && Number.isFinite(timeoutMs) && timeoutMs > 0 ? timeoutMs : getAiTransportHost().resolveModelRequestTimeoutMs(model);
	if (resolvedTimeoutMs === void 0 || !Number.isFinite(resolvedTimeoutMs)) return signal;
	return AbortSignal.any([signal, AbortSignal.timeout(Math.max(1, resolvedTimeoutMs))]);
}
// packages/ai/src/transports/openai-responses-websocket-recovery.ts
function createRecoverableResponsesWebSocketStream(params) {
	const { trackedWebSocketStream, websocket, websocketSignal, options, output, buildRequest, createSseStream, closeWebSocketForFallback, logWebSocketFallback, startStream } = params;
	return { async *[Symbol.asyncIterator]() {
		let acceptance = "pending";
		let outputObserved = false;
		try {
			for await (const event of trackedWebSocketStream) {
				const record = isRecord(event) ? event : void 0;
				outputObserved ||= hasRecoveryOutput(record);
				const failure = readResponsesRecoveryFailure(record);
				if (isResponsesItemConflict(failure) && !outputObserved && output.content.length === 0) throw new OpenAIResponsesWebSocketSafeRetryError("item_conflict", void 0, null, "Stored Responses item conflicts", failure);
				if (isResponsesServiceTierRejection(failure) && !websocket.hasActiveResponse) throw new OpenAIResponsesWebSocketSafeRetryError("invalid_request_error", void 0, "service_tier", "Invalid service_tier argument", failure);
				if (acceptance === "pending") {
					acceptance = "observing";
					await notifyProviderStreamOpened({
						options,
						cancelStream: () => websocket.finish({ keep: false })
					});
					acceptance = "accepted";
				}
				startStream();
				yield event;
			}
		} catch (error) {
			if (error instanceof OpenAIResponsesWebSocketSafeRetryError) {
				if (isResponsesServiceTierRejection(error)) {
					const nextTier = nextResponsesServiceTier(websocket.request.service_tier, error, params.model);
					if (!nextTier || outputObserved || acceptance === "observing" || output.content.length || websocketSignal.aborted || websocket.hasActiveResponse) throw error;
					closeWebSocketForFallback("service_tier_rejected");
					const rejectedTier = websocket.request.service_tier;
					if (rejectedTier === "ultrafast" || rejectedTier === "priority") responsesServiceTierObserver.reject(options, rejectedTier);
					yield* await createSseStream(await buildRequest(), "initial", nextTier);
					return;
				}
				const replayRejected = isInvalidEncryptedContentError(error) || isResponsesItemConflict(error);
				if (isResponsesItemConflict(error) && (outputObserved || output.content.length || websocketSignal.aborted)) throw error;
				const recovery = replayRejected ? await resolveNextResponsesEncryptedContentAttempt({
					kind: "initial",
					request: {
						...websocket.request,
						stream: true
					}
				}, error, { buildItemConflictRequest: params.buildItemConflictRequest }) : void 0;
				if (replayRejected && !recovery) throw error;
				closeWebSocketForFallback(`safe_server_error code=${error.code} status=${safeDebugValue(error.status)} param=${safeDebugValue(error.param)}`);
				yield* await createSseStream(recovery?.request ?? await buildRequest(), recovery?.kind ?? "continuation-rejected");
				return;
			}
			if (websocketSignal.aborted || !(error instanceof OpenAIResponsesWebSocketPreDispatchError)) throw error;
			params.setTransportToSse();
			logWebSocketFallback("before_first_event");
			yield* await createSseStream();
		}
	} };
}
// packages/ai/src/transports/openai-responses-client.ts
function createResponsesTransportExecutor(config) {
	return (model, context, options) => {
		const responsesOptions = options;
		const { eventStream, stream } = createWritableTransportEventStream();
		(async () => {
			const output = createAssistantOutput(model, config.outputApi);
			let firstEventAbort;
			let requestSignal = options?.signal;
			let continuationClaim;
			const itemRecovery = createResponsesItemConflictRecovery(output, model, responsesOptions);
			const requestLifecycle = responsesRequestLifecycle.get(options);
			try {
				const apiKey = options?.apiKey || getEnvApiKey(model.provider) || "";
				const persistent = responsesOptions?.persistentReasoning;
				const websocketMode = resolveNativeOpenAIResponsesWebSocketMode(model, persistent ? "sse" : responsesOptions?.transport);
				const encodeBody = prepareModelRequestBody(websocketMode ? void 0 : options, void 0, "service_tier");
				const turnState = resolveProviderTransportTurnState(model, {
					sessionId: options?.sessionId,
					turnId: randomUUID(),
					attempt: 1,
					transport: websocketMode ? "websocket" : "stream"
				});
				const websocketSessionPolicy = websocketMode ? turnState?.websocket : void 0;
				const httpTurnHeaders = filterProviderTurnHeadersForExplicitOpencodeSession(model, options, turnState?.headers);
				const websocketTurnHeaders = filterProviderTurnHeadersForExplicitOpencodeSession(model, options, websocketSessionPolicy?.headers);
				const cacheRetention = resolveOpenAIResponsesCacheRetention(model, options);
				const websocketHeaders = websocketMode ? buildOpenAIClientHeaders(model, context, options?.headers, websocketTurnHeaders, options?.sessionId, cacheRetention) : void 0;
				const httpHeaders = buildOpenAIClientHeaders(model, context, options?.headers, httpTurnHeaders, options?.sessionId, cacheRetention);
				const fetchOverride = withOpenAIErrorResponseHook(createResponsesRequestFetch(model, {
					stream: config.streamRequest,
					lifecycle: requestLifecycle,
					onSseComment: () => notifyLlmRequestActivity(options?.signal, false, RESPONSES_BOOKKEEPING_TIMEOUT_MS)
				}), options?.onResponse, model);
				const client = await config.createClient(model, apiKey, httpHeaders, fetchOverride);
				const nativeEndpoint = supportsNativeOpenAIResponsesEndpoint(model);
				const nativeAstra = model.id === "gpt-6-astra" && nativeEndpoint;
				const asyncToolExecutionEligible = nativeAstra && options?.asyncToolExecution === true && !responsesOptions?.openclawCodeModeToolSurface;
				const prepareRequest = async (request) => {
					let params = request;
					const validatePayload = persistent && responsesOptions?.missingCompactedDeadline && options?.onPayload ? preserveCompactedTransition(params, "hook") : void 0;
					const nextParams = await awaitProviderLifecycleCallback(options?.onPayload ? () => options.onPayload?.(params, model) : void 0, options?.signal);
					if (nextParams !== void 0) params = nextParams;
					validatePayload?.(params);
					params = sanitizeOpenAICodexResponsesParams(model, params);
					if (params.top_p !== void 0 && readCompatPayloadBoolean(model.compat, "supportsTopP") === false && supportsNativeOpenAIResponsesEndpoint({
						provider: model.provider,
						api: model.api,
						baseUrl: client.baseURL
					})) delete params.top_p;
					params = sanitizeResponsesImagePayload(params);
					if (!persistent && Array.isArray(params.input) && params.input.some(isTimingItem)) params.input = params.input.filter((item) => !isTimingItem(item));
					if (persistent) {
						if (!nativeEndpoint && !hasPersistentReasoningRoute(model) || params.model !== model.id || params.previous_response_id || params.multi_agent?.enabled || "conversation" in params || "truncation" in params || "background" in params) throw new Error("Persistent requires a supported GPT-6.3 Astra Responses route. Choose a fixed effort instead.");
						Object.assign(params, {
							reasoning: persistent.reasoning,
							tools: [...params.tools ?? [], { type: "clock" }]
						});
						if (!params.include?.includes("reasoning.encrypted_content")) params.include = [...params.include ?? [], "reasoning.encrypted_content"];
					}
					if (responsesOptions?.openclawCodeModeToolSurface === true) {
						const visibleToolNames = resolveCodeModeResponsesVisibleToolNames(context);
						const allowedHostedToolTypes = persistent ? new Set(responsesOptions.openclawCodeModeAllowedHostedToolTypes).add("clock") : responsesOptions.openclawCodeModeAllowedHostedToolTypes;
						enforceCodeModeResponsesToolSurface(params, visibleToolNames, allowedHostedToolTypes, codeModeToolSurfaceObserver.get(options));
						assertCodeModeResponsesToolSurface(params, visibleToolNames, allowedHostedToolTypes);
					}
					if (asyncToolExecutionEligible && params.model === "gpt-6-astra" && params.multi_agent?.enabled !== true && params.tools) {
						const synchronousTools = new Set(context.tools?.flatMap((tool) => tool.async === false ? [tool.name] : []));
						params.tools = params.tools.map((tool) => tool.type === "function" && !synchronousTools.has(tool.name) ? {
							...tool,
							async: true
						} : tool);
					}
					return params;
				};
				let requestContext = context;
				if (responsesOptions?.[PROVIDER_CONTEXT_HANDOFF] && supportsResponsesAudioInput(model.api, responsesOptions[PROVIDER_MODEL_INPUT])) {
					const providerContext = await resolveProviderContext(context, responsesOptions);
					if (providerContext !== context) requestContext = {
						...providerContext,
						messages: projectProviderMessages(providerContext.messages, {
							...model,
							input: responsesOptions[PROVIDER_MODEL_INPUT] ?? model.input
						})
					};
				}
				const buildRequest = (replayMode, source = requestContext) => prepareRequest(config.buildRequest(model, source, responsesOptions, turnState?.metadata, replayMode, itemRecovery.applied));
				const buildItemConflictRequest = () => itemRecovery.retry(buildRequest);
				let params = await buildRequest();
				const asyncTools = asyncToolExecutionEligible && params.model === "gpt-6-astra" && params.multi_agent?.enabled !== true;
				const providerState = responsesOptions?.[PROVIDER_STATE_SCOPE];
				const httpContinuationEligible = config.httpContinuation && !websocketMode && !getAiTransportHost().requiresManagedTransport(model) && (nativeEndpoint || resolveOpenAIResponsesPayloadPolicy(model).explicitContinuationOptIn);
				const persistentClaim = persistent?.prepare({
					apiKey,
					baseUrl: model.baseUrl,
					headers: httpHeaders,
					request: params,
					resumingTool: context.messages.at(-1)?.role === "toolResult",
					missingDeadline: responsesOptions?.missingCompactedDeadline,
					messages: context.messages
				});
				if (httpContinuationEligible && (params.store === true || supportsResponsesReasoningUpdate(params)) && !params.previous_response_id) {
					const identity = {
						apiKey,
						baseUrl: model.baseUrl,
						headers: httpHeaders
					};
					const request = params;
					const source = responsesOptions?.[PROVIDER_STATE_SOURCE];
					if (providerState) {
						const restoreRequest = () => restoreResponsesReasoningState(context, model, responsesOptions, params);
						continuationClaim = claimOpenAIResponsesHttpContinuation({
							...identity,
							scope: providerState,
							request,
							restoreRequest
						});
						params = continuationClaim?.fullRequest ?? restoreRequest();
					} else if (source) params = readOpenAIResponsesHttpContinuation({
						...identity,
						sessionId: source,
						request
					}) ?? params;
				}
				const observePrompt = createResponsesPromptEgressObserver(responsesOptions, context);
				const requestStartedAt = Date.now();
				let started = false;
				const startStream = () => {
					if (!started) {
						started = true;
						stream.push({
							type: "start",
							partial: output
						});
					}
				};
				const firstEvent = createFirstStreamEventAbortController(options?.signal);
				firstEventAbort = firstEvent;
				const requestOptions = buildOpenAISdkRequestOptions(model, firstEvent.signal, {
					stream: config.streamRequest,
					timeoutMs: options?.timeoutMs
				});
				const websocketSignal = combineWebSocketTimeoutSignal(firstEvent.signal, model, requestOptions?.timeout);
				emitModelTransportDebug(log, () => `[responses] start provider=${model.provider} api=${model.api} model=${model.id} requestIdHash=${redactIdentifier(options?.requestId, { len: 64 })} baseUrl=${formatModelTransportDebugBaseUrl(model.baseUrl)} timeoutMs=${safeDebugValue(requestOptions?.timeout)} apiKey=${apiKey ? "present" : "missing"} ${summarizeResponsesPayload(params)}`);
				const responseModelTracker = createResponseModelTracker(isOpenAICodexResponsesModel(model));
				let continuationBaseline;
				let dispatchedPreviousResponseId;
				let getRequestedTier = () => void 0;
				let responseHeaders;
				const createSseStream = async (initialRequest = persistentClaim?.request ?? continuationClaim?.request ?? params, initialAttemptKind = "initial", initialTierCeiling) => {
					requestSignal = firstEvent.signal;
					const missingDeadline = responsesOptions?.missingCompactedDeadline;
					const request = persistent ? persistent.wireRequest(initialRequest, missingDeadline) : initialRequest;
					const encodeCompactedBody = persistent && missingDeadline && options && modelRequestBodyState(options).hasFinalPolicy ? prepareModelRequestBody(options, preserveCompactedTransition(request, "wire"), "service_tier") : void 0;
					const { stream: responseStream } = await createResponsesStreamWithRecovery({
						client,
						request,
						requestOptions,
						model,
						encodeBody: encodeCompactedBody ? (payload) => encodeCompactedBody(projectJsonValue(payload, "", /* @__PURE__ */ new Map())) : encodeBody,
						observePrompt,
						initialAttemptKind,
						initialTierCeiling,
						onReplayOverride: options && modelRequestBodyState(options).onReplayOverride,
						preserveReasoningChain: Boolean(persistentClaim),
						buildFullHistoryRequest: () => buildRequest(),
						buildItemConflictRequest,
						canRetryStream: () => !persistentClaim && output.content.length === 0,
						onServiceTierRejected: (tier) => responsesServiceTierObserver.reject(options, tier),
						async wrapStream({ stream: rawResponseStream, response, attempt, requestServiceTier }) {
							responseHeaders = response.headers;
							getRequestedTier = () => requestServiceTier;
							dispatchedPreviousResponseId = attempt.request.previous_response_id;
							continuationBaseline = persistent || attempt.request.previous_response_id ? params : attempt.request;
							const trackedResponseStream = responseModelTracker.track(response, rawResponseStream);
							const observedResponseStream = observeResponsesStream(trackedResponseStream, model, requestStartedAt, attempt.request);
							await prepareProviderResponseStream({
								signal: firstEvent.signal,
								abort: firstEvent.abort,
								hook: createOpenAIProviderAcceptanceHook(options, response, model),
								onReady: () => {
									emitModelTransportDebug(log, () => `[responses] headers provider=${model.provider} api=${model.api} model=${model.id} transport=sse elapsedMs=${Date.now() - requestStartedAt}`);
									startStream();
								}
							});
							return observedResponseStream;
						}
					});
					return responseStream;
				};
				let responseStream;
				let websocketBaseline;
				let finishWebSocket;
				let transport = "sse";
				const logWebSocketFallback = (reason) => emitModelTransportDebug(log, () => `[responses] websocket_fallback provider=${model.provider} api=${model.api} model=${model.id} reason=${reason}`);
				const closeWebSocketForFallback = (reason) => {
					finishWebSocket?.({ keep: false });
					finishWebSocket = void 0;
					transport = "sse";
					logWebSocketFallback(reason);
				};
				if (websocketMode) {
					requestSignal = websocketSignal;
					try {
						const { createOpenAIResponsesWebSocketStream } = await import("./openai-responses-websocket-6Th-SCr1.mjs");
						if (websocketSignal.aborted) throw transportAbortError(websocketSignal);
						const websocket = createOpenAIResponsesWebSocketStream({
							client,
							request: params,
							restoreRequest: (request) => restoreResponsesReasoningState(context, model, responsesOptions, request),
							mode: websocketMode,
							providerState: responsesOptions?.[PROVIDER_STATE_SCOPE],
							headers: websocketHeaders,
							signal: websocketSignal,
							callerSignal: options?.signal,
							degradeCooldownMs: websocketSessionPolicy?.degradeCooldownMs,
							onActiveResponse: nativeAstra && params.model === "gpt-6-astra" ? options?.onActiveResponse : void 0,
							steeringInput: (messages) => projectResponsesSteeringInput(params, () => buildRequest(void 0, {
								...requestContext,
								messages: [...requestContext.messages, ...messages]
							}))
						});
						finishWebSocket = websocket.finish;
						getRequestedTier = () => websocket.requestServiceTier;
						websocketBaseline = websocket.fullRequest;
						recordResponsesInputReplay(output, websocket.inputReplay);
						observePrompt?.(websocket.request, {
							egress: "responses-websocket",
							payloadVariant: "initial"
						});
						transport = "websocket";
						emitModelTransportDebug(log, () => `[responses] websocket_selected provider=${model.provider} api=${model.api} model=${model.id} mode=${websocketMode} reused=${websocket.reusedConnection} continuation=${websocket.continuationStatus === "continued"} continuationStatus=${websocket.continuationStatus} sessionIdHash=${redactIdentifier(options?.sessionId)} headersHash=${redactIdentifier(JSON.stringify(Object.entries(websocketHeaders ?? {}).toSorted(([a], [b]) => a.localeCompare(b))))}`);
						responseStream = createRecoverableResponsesWebSocketStream({
							model,
							trackedWebSocketStream: observeResponsesStream(responseModelTracker.track(void 0, websocket.stream), model, requestStartedAt, websocket.request, "websocket"),
							websocket,
							websocketSignal,
							options,
							output,
							buildRequest,
							buildItemConflictRequest,
							createSseStream,
							closeWebSocketForFallback,
							logWebSocketFallback,
							startStream,
							setTransportToSse: () => {
								transport = "sse";
							}
						});
					} catch (error) {
						if (error instanceof OpenAIResponsesWebSocketPostDispatchError) throw error;
						closeWebSocketForFallback("setup_failure");
						responseStream = await createSseStream();
					}
				} else responseStream = await createSseStream();
				try {
					const acceptedResponseStream = withResponsesRequestAcceptance(responseStream, requestLifecycle, transport === "websocket" ? websocketSignal : firstEvent.signal);
					const terminal = await processResponsesStream(acceptedResponseStream, output, stream, model, {
						canRetryIdentityConflict: () => hasOnlyResponsesFunctionTools(transport === "websocket" ? websocketBaseline : continuationBaseline),
						...config.pricingOptions?.(responsesOptions, model, client.baseURL),
						promptCacheTtl: params.prompt_cache_options?.ttl,
						resolveServiceTier: (responseTier) => responseTier ?? resolveOpenAIRequestTierForPricing(getRequestedTier(), model, client.baseURL),
						onServiceTier: (tier, response) => responsesServiceTierObserver.observe(options, getRequestedTier(), tier, response),
						firstEventTimeoutMs: getFirstStreamEventTimeoutMs(options) ?? config.firstEventTimeoutMs,
						abortFirstEventStream: firstEvent.abort,
						onFirstEventTimeout: getFirstStreamEventTimeoutHandler(options),
						signal: options?.signal,
						reasoningReplayMetadata: buildOpenAIResponsesReasoningReplayMetadata(model, { sessionId: options?.sessionId }),
						asyncToolExecution: asyncTools,
						getResponseHeaders: () => responseHeaders,
						onProviderToolResult: providerToolResultObserver.get(options),
						...responseModelTracker.terminalOptions
					});
					finishWebSocket?.();
					if (options?.signal?.aborted) throw transportAbortError(options.signal);
					if (output.stopReason === "aborted" || output.stopReason === "error") throw new Error(output.errorMessage ?? "An unknown error occurred");
					const admitted = transport === "websocket" ? websocketBaseline : continuationBaseline;
					if (terminal && admitted && (nativeEndpoint || persistent)) recordResponsesReasoningState(output, model, responsesOptions, admitted, terminal.output, continuationClaim?.prefixFingerprint);
					const stored = terminal && persistentClaim?.commit(terminal);
					if (continuationClaim && continuationBaseline && terminal && (!persistentClaim || stored)) continuationClaim.commit(continuationBaseline, terminal, dispatchedPreviousResponseId);
				} catch (error) {
					finishWebSocket?.({ keep: false });
					throw error;
				}
				emitModelTransportDebug(log, () => `[responses] completed provider=${model.provider} api=${model.api} model=${model.id} transport=${transport} elapsedMs=${Date.now() - requestStartedAt}`);
				finalizeTransportStream({
					stream,
					output,
					signal: options?.signal
				});
			} catch (error) {
				itemRecovery.reject(error);
				if (requestLifecycle) await requestLifecycle.settle().catch(() => void 0);
				failTransportStream({
					stream,
					output,
					signal: options?.signal,
					error,
					diagnostic: observeResponsesTransportFailure({
						error,
						model,
						output,
						signal: options?.signal,
						requestSignal
					})
				});
			} finally {
				itemRecovery.finish();
				continuationClaim?.release();
				firstEventAbort?.dispose();
			}
		})();
		return eventStream;
	};
}
function createOpenAIResponsesTransportStreamFn() {
	return createResponsesTransportExecutor({
		streamRequest: true,
		httpContinuation: true,
		createClient: async (...args) => {
			const { createOpenAIResponsesClient } = await import("./openai-provider-client-C25V8kH7.mjs");
			return createOpenAIResponsesClient(...args);
		},
		buildRequest: buildOpenAIResponsesParams,
		pricingOptions: (options, model, baseUrl) => ({
			serviceTier: options?.serviceTier,
			applyServiceTierPricing: (usage, serviceTier) => applyResponsesServiceTierPricing(usage, serviceTier, model, baseUrl)
		})
	});
}
function createAzureOpenAIResponsesTransportStreamFn() {
	return createResponsesTransportExecutor({
		outputApi: "azure-openai-responses",
		firstEventTimeoutMs: AZURE_RESPONSES_FIRST_EVENT_TIMEOUT_MS,
		createClient: async (...args) => {
			const { createAzureOpenAIClient } = await import("./openai-provider-client-C25V8kH7.mjs");
			return createAzureOpenAIClient(...args);
		},
		buildRequest: (model, context, options, metadata, replayMode, onItemRecovery) => {
			const deploymentName = resolveAzureDeploymentNameFromMap({
				modelId: model.id,
				deploymentMap: process.env.AZURE_OPENAI_DEPLOYMENT_NAME_MAP
			});
			const params = buildOpenAIResponsesParams(model, context, options, metadata, replayMode, onItemRecovery);
			params.model = deploymentName;
			delete params.store;
			return params;
		}
	});
}
// packages/ai/src/transports/openai-completions-transport.ts
function assertOpenAICompletionsPayloadHasConversationTurn(params, model) {
	const messages = params.messages;
	if (!Array.isArray(messages) || hasOpenAICompatibleConversationTurn(messages)) return;
	throw new Error(`OpenAI-compatible chat payload for ${model.provider}/${model.id} contains no non-empty user or assistant messages after compaction and transport transforms; refusing to send a system/tool-only request. Start a new user turn or repair the compacted session history.`);
}
const MAX_CONTEXT_BUDGET_BUFFER_CHUNKS = 8192;
const MAX_CONTEXT_BUDGET_BUFFER_BYTES = 4194304;
const SSE_DONE_LINE_RE = /^data:[ \t]*\[DONE\][ \t]*$/i;
const SSE_DONE_MAX_LINE_CHARS = 1024;
function createSseDoneDetector() {
	const decoder = new TextDecoder();
	let line = "";
	let lineOverflowed = false;
	let sawDone = false;
	const finishLine = () => {
		if (!lineOverflowed && SSE_DONE_LINE_RE.test(line)) sawDone = true;
		line = "";
		lineOverflowed = false;
	};
	const observeText = (text) => {
		for (const [index, segment] of text.split(/[\r\n]/).entries()) {
			if (index > 0) finishLine();
			if (!lineOverflowed && line.length + segment.length <= SSE_DONE_MAX_LINE_CHARS) line += segment;
			else lineOverflowed = true;
		}
	};
	return {
		observe(chunk) {
			if (!sawDone) observeText(decoder.decode(chunk, { stream: true }));
		},
		finish() {
			if (sawDone) return;
			observeText(decoder.decode());
			if (line || lineOverflowed) finishLine();
		},
		sawDone: () => sawDone
	};
}
function createDirectCompletionsEventStream(output, stream) {
	const finishedBlocks = /* @__PURE__ */ new Set();
	const contentIndices = /* @__PURE__ */ new WeakMap();
	let openTextBlock;
	let openThinkingBlock;
	const finishBlock = (block) => {
		const contentIndex = contentIndices.get(block);
		if (contentIndex === void 0 || finishedBlocks.has(block)) return;
		finishedBlocks.add(block);
		if (block.type === "text") {
			openTextBlock = void 0;
			stream.push({
				type: "text_end",
				contentIndex,
				content: block.text,
				partial: output
			});
		} else if (block.type === "thinking") {
			openThinkingBlock = void 0;
			stream.push({
				type: "thinking_end",
				contentIndex,
				content: block.thinking,
				partial: output
			});
		} else if (block.type === "toolCall") stream.push({
			type: "toolcall_end",
			contentIndex,
			toolCall: block,
			partial: output
		});
	};
	return {
		stream: { push(event) {
			if (event.type === "text_start" || event.type === "thinking_start" || event.type === "toolcall_start") {
				const block = output.content[event.contentIndex];
				if (block) {
					contentIndices.set(block, event.contentIndex);
					if (block.type === "text") openTextBlock = block;
					else if (block.type === "thinking") openThinkingBlock = block;
				}
			}
			stream.push(event);
		} },
		beforeContentBlock: (nextType) => {
			if (openThinkingBlock) finishBlock(openThinkingBlock);
			if (openTextBlock && nextType !== "toolCall") finishBlock(openTextBlock);
		},
		finish(includeToolCalls) {
			for (const block of output.content) if (block.type !== "toolCall" || includeToolCalls) finishBlock(block);
		}
	};
}
const nativeCompletionsPolicy = {
	reasoningToolsViaResponses: true,
	applyServiceTierPricing: applyResponsesServiceTierPricing
};
function resolveCompletionsPolicy(endpoint) {
	return isNativeOpenAIEndpoint(endpoint) ? nativeCompletionsPolicy : void 0;
}
function createOpenAICompletionsTransportStreamFn() {
	const streamResponses = createOpenAIResponsesTransportStreamFn();
	return (model, context, options) => {
		const completionsOptions = options;
		if (model.reasoning && context.tools?.length && supportsModelTools(model) && resolveCompletionsPolicy(model)?.reasoningToolsViaResponses) {
			const toolChoice = completionsOptions?.toolChoice;
			const responsesOptions = {
				...options,
				...completionsOptions?.reasoning === void 0 && completionsOptions?.reasoningEffort === void 0 ? { reasoningEffort: "high" } : {},
				...toolChoice && typeof toolChoice === "object" ? { toolChoice: toOpenAIResponsesToolChoice(toolChoice) } : {}
			};
			const redirect = (prepared) => {
				const routedOptions = prepared ? {
					...responsesOptions,
					[PROVIDER_CONTEXT_HANDOFF]: async () => prepared
				} : responsesOptions;
				return streamResponses(getAiTransportHost().inheritManagedTransport(model, {
					...model,
					api: "openai-responses"
				}), context, routedOptions);
			};
			if (!completionsOptions?.[PROVIDER_MODEL_INPUT]?.includes("audio")) return redirect();
			return streamOpenAICompletionsRequest(model, context, completionsOptions, "managed", redirect);
		}
		return streamOpenAICompletionsRequest(model, context, completionsOptions, "managed");
	};
}
function withoutToolFields(payload) {
	if (!isRecord(payload)) return payload;
	const next = { ...payload };
	clearOpenAICompletionsToolFields(next);
	return next;
}
function streamOpenAICompletionsRequest(model, context, options, entry, redirectText) {
	const mode = entry === "simple" ? "direct" : entry;
	const noTools = entry !== "direct" && !supportsModelTools(model);
	const { eventStream, stream } = createWritableTransportEventStream();
	(async () => {
		const output = createAssistantOutput(model);
		let discardCandidate = false;
		let firstEventAbort;
		try {
			const requestContext = await resolveProviderContext(context, options);
			if (redirectText && !requestContext.messages.some((message) => message.role === "user" && Array.isArray(message.content) && message.content.some((block) => block.type === "audio"))) {
				const redirected = await redirectText(requestContext);
				for await (const event of redirected) stream.push(event);
				return;
			}
			const { default: OpenAI } = await import("./openai-DpJm7Lyx.mjs");
			const { createOpenAIProviderClient } = await import("./openai-provider-client-C25V8kH7.mjs");
			const apiKey = options?.apiKey || getEnvApiKey(model.provider) || "";
			const cacheRetention = resolveCacheRetention(options?.cacheRetention);
			const policy = mode === "direct" ? {
				mode,
				compat: resolveOpenAICompletionsCompat(model),
				cacheRetention,
				noTools
			} : { mode };
			const { client, sawStreamDONE } = policy.mode === "direct" ? {
				client: (() => {
					const sessionId = cacheRetention === "none" ? void 0 : options?.sessionId;
					const compat = policy.compat;
					if (!apiKey) throw new Error(`No API key for provider: ${model.provider}`);
					const headers = { ...model.headers };
					if (model.provider === "github-copilot") Object.assign(headers, buildCopilotDynamicHeaders(context.messages));
					if (sessionId && compat.sessionAffinity !== "none") {
						if (compat.sessionAffinity === "openrouter") headers["x-session-id"] = sessionId;
						else {
							headers.session_id = sessionId;
							headers["x-client-request-id"] = sessionId;
							headers["x-session-affinity"] = sessionId;
						}
					}
					return createOpenAIProviderClient(model, apiKey, headers, resolveProviderSimpleCompletionHeaders(model, options), options?.onResponse);
				})(),
				sawStreamDONE: void 0
			} : (() => {
				const turnState = resolveProviderTransportTurnState(model, {
					sessionId: options?.sessionId,
					turnId: randomUUID(),
					attempt: 1,
					transport: "stream"
				});
				const optionHeaders = resolveOpencodeSessionHeaders(model, options);
				const turnHeaders = filterProviderTurnHeadersForExplicitOpencodeSession(model, options, turnState?.headers);
				const doneDetector = createSseDoneDetector();
				const baseFetch = withOpenAIErrorResponseHook(buildGuardedModelFetch(model, void 0, { onSseComment: () => notifyLlmRequestActivity(options?.signal, false) }), options?.onResponse, model);
				const doneDetectingFetch = async (url, init) => {
					const response = await baseFetch(url, init);
					if (!response.body || !response.ok) return response;
					if (typeof TransformStream === "undefined" || !response.body.pipeThrough) return response;
					const transformed = response.body.pipeThrough(new TransformStream({
						transform(chunk, controller) {
							doneDetector.observe(chunk);
							controller.enqueue(chunk);
						},
						flush() {
							doneDetector.finish();
						}
					}));
					return new Response(transformed, response);
				};
				const headers = buildOpenAIClientHeaders(model, context, {
					...turnHeaders,
					...optionHeaders
				}, void 0, resolvePromptCacheKey(options, cacheRetention), cacheRetention);
				const defaultQuery = {};
				let baseURL = model.baseUrl;
				let isAzureHost = false;
				const parsed = URL.parse(model.baseUrl);
				if (parsed) {
					isAzureHost = isAzureOpenAICompatibleHost(parsed.hostname.toLowerCase());
					parsed.searchParams.forEach((value, key) => {
						if (value) defaultQuery[key] = value;
					});
					parsed.search = "";
					baseURL = parsed.toString().replace(/\/$/, "");
				}
				if (isAzureHost) {
					const apiVersionHeader = Object.keys(headers).find((key) => key.toLowerCase() === "api-version");
					if (apiVersionHeader) {
						const apiVersion = headers[apiVersionHeader]?.trim();
						delete headers[apiVersionHeader];
						if (apiVersion && !defaultQuery["api-version"]) defaultQuery["api-version"] = apiVersion;
					}
				}
				const resolvedBaseURL = resolveOpenAIClientBaseUrl(model, baseURL);
				const resolvedDefaultQuery = Object.keys(defaultQuery).length > 0 ? defaultQuery : void 0;
				return {
					client: new OpenAI({
						apiKey,
						baseURL: resolvedBaseURL,
						dangerouslyAllowBrowser: true,
						defaultHeaders: headers,
						defaultQuery: resolvedDefaultQuery,
						fetch: doneDetectingFetch,
						...buildOpenAISdkClientOptions(model)
					}),
					sawStreamDONE: doneDetector.sawDone
				};
			})();
			const builtParams = buildOpenAICompletionsRequest(model, requestContext, options, policy);
			let params = builtParams;
			const encodeBody = prepareModelRequestBody(options, noTools ? withoutToolFields : void 0);
			const nextParams = await awaitProviderLifecycleCallback(options?.onPayload ? () => options.onPayload?.(params, model) : void 0, options?.signal);
			if (nextParams !== void 0) params = nextParams;
			if (options?.cachePrewarm) {
				assertCompletionsPrewarmable(params, getCompat(model));
				params = withPrewarmOutputCap(params, getCompat(model).maxTokensField);
			}
			if (mode === "managed") {
				if (!noTools && options?.openclawCodeModeToolSurface === true) {
					const visibleToolNames = resolveCodeModeResponsesVisibleToolNames(context);
					enforceCodeModeResponsesToolSurface(params, visibleToolNames, void 0, codeModeToolSurfaceObserver.get(options));
					assertCodeModeResponsesToolSurface(params, visibleToolNames);
				}
				if (getCompat(model).requiresNonEmptyUserOrAssistantMessage) assertOpenAICompletionsPayloadHasConversationTurn(params, model);
			}
			const contextOutputBudget = resolveCompletionsContextOutputBudget(builtParams, params);
			const emitReasoning = shouldEmitOpenAICompletionsReasoning(model, options, mode);
			const abort = firstEventAbort = createFirstStreamEventAbortController(options?.signal);
			const send = async () => {
				const requestOptions = mode === "direct" ? {
					...await encodeBody(params),
					signal: abort.signal,
					...options?.timeoutMs !== void 0 ? { timeout: options.timeoutMs } : {},
					maxRetries: 0
				} : {
					...buildOpenAISdkRequestOptions(model, abort.signal, { timeoutMs: options?.timeoutMs }),
					...await encodeBody(params)
				};
				if (URL.parse(client.baseURL)?.origin === "https://api.cortecs.ai") Object.assign(requestOptions.headers, { "x-cortecs-cost-unit": "USD" });
				const request = client.chat.completions.create(params, requestOptions);
				return {
					request,
					response: await request.asResponse()
				};
			};
			const echoedFields = observesStreamedReasoning(model) && !getCompat(model).requiresReasoningContentOnAssistantMessages && !requiresReasoningContentReplay(model.id) ? findEchoedReasoningFields(params.messages) : [];
			const echoKey = (field) => options?.sessionId ? JSON.stringify([
				options.sessionId,
				model.baseUrl,
				model.provider,
				model.id,
				field
			]) : void 0;
			for (const field of echoedFields) if (reasoningEchoRejected(echoKey(field))) deleteReasoningField(params.messages, field);
			let rejectedField;
			const { request, response } = await send().catch(async (error) => {
				rejectedField = findRejectedReasoningField(error, echoedFields);
				if (!rejectedField || reasoningEchoRejected(echoKey(rejectedField))) throw error;
				deleteReasoningField(params.messages, rejectedField);
				return send();
			});
			const hookedResponseStream = withProviderResponseHook({
				stream: { async *[Symbol.asyncIterator]() {
					if (!params.stream) {
						yield await boundResponseBody(response, {
							maxBytes: 16777216,
							onOverflow: ({ maxBytes }) => /* @__PURE__ */ new Error(`Chat Completions JSON response exceeds ${maxBytes} bytes`)
						}).json();
						return;
					}
					const data = await request;
					if (Symbol.asyncIterator in data) yield* data;
					else yield data;
				} },
				signal: firstEventAbort.signal,
				abort: firstEventAbort.abort,
				hook: createOpenAIProviderAcceptanceHook(options, response, model),
				onReady: () => {
					if (contextOutputBudget === void 0) stream.push({
						type: "start",
						partial: output
					});
				}
			});
			const providerStream = observeOpenAICompletionsProgress(withFirstStreamEventTimeout(hookedResponseStream, {
				provider: model.provider,
				api: model.api,
				model: model.id,
				timeoutMs: getFirstStreamEventTimeoutMs(options) ?? 0,
				stage: "completions",
				abort: firstEventAbort.abort,
				onTimeout: getFirstStreamEventTimeoutHandler(options),
				hint: "The provider may be stalled while parsing the tool payload; retry with a smaller tool surface or enable OPENCLAW_DEBUG_MODEL_PAYLOAD=tools to inspect exposed tools."
			}), options?.signal);
			const buffered = contextOutputBudget === void 0 ? void 0 : await (async () => {
				const iterator = providerStream[Symbol.asyncIterator]();
				const chunks = [];
				let bufferedBytes = 0;
				let overflow;
				let finished = false;
				let failed = false;
				let sourceError;
				let finishReason;
				try {
					for (;;) {
						const next = await iterator.next();
						if (next.done) {
							finished = true;
							break;
						}
						const chunk = next.value;
						const chunkBytes = Buffer.byteLength(JSON.stringify(chunk) ?? "", "utf8");
						if (chunks.length >= MAX_CONTEXT_BUDGET_BUFFER_CHUNKS || bufferedBytes + chunkBytes > MAX_CONTEXT_BUDGET_BUFFER_BYTES) {
							overflow = next;
							break;
						}
						chunks.push(chunk);
						bufferedBytes += chunkBytes;
						const chunkFinishReason = chunk?.choices?.[0]?.finish_reason;
						if (chunkFinishReason) finishReason = mapOpenAIStopReason(chunkFinishReason).stopReason;
						options?.signal?.throwIfAborted();
					}
				} catch (error) {
					failed = true;
					sourceError = error;
					iterator.return?.(void 0).catch(() => void 0);
				}
				return {
					bounded: overflow === void 0,
					failed,
					finishReason,
					stream: { async *[Symbol.asyncIterator]() {
						try {
							yield* chunks;
							if (failed) throw sourceError;
							if (overflow !== void 0) {
								yield overflow.value;
								for (;;) {
									const next = await iterator.next();
									if (next.done) {
										finished = true;
										return;
									}
									yield next.value;
								}
							}
						} finally {
							chunks.length = 0;
							if (!finished && !failed) iterator.return?.(void 0).catch(() => void 0);
						}
					} }
				};
			})();
			discardCandidate = Boolean(buffered?.bounded && (buffered.failed || buffered.finishReason === "length"));
			if (buffered && !discardCandidate) stream.push({
				type: "start",
				partial: output
			});
			const directEvents = mode === "direct" ? createDirectCompletionsEventStream(output, stream) : void 0;
			try {
				await processCompletionsStream(buffered?.stream ?? providerStream, output, model, discardCandidate ? { push() {} } : directEvents?.stream ?? stream, {
					...directEvents ? {
						mode: "direct",
						beforeContentBlock: directEvents.beforeContentBlock
					} : { mode: "managed" },
					applyServiceTierPricing: resolveCompletionsPolicy({ baseUrl: client.baseURL })?.applyServiceTierPricing,
					signal: discardCandidate ? void 0 : options?.signal,
					emitReasoning,
					strictReasoningTags: reasoningTagTextPolicy.isStrict(options),
					sawStreamDONE,
					cacheWriteTtl: readCompletionsCacheWriteTtl(params, getCompat(model))
				});
				if (discardCandidate) throw new Error(`Context length exceeded: automatic output budget of ${contextOutputBudget} tokens exhausted before completion.`);
				if (directEvents) {
					if (options?.signal?.aborted) throw transportAbortError(options.signal);
					if (output.stopReason === "aborted" || output.stopReason === "error") throw new Error(output.errorMessage || (output.stopReason === "aborted" ? "Request was aborted" : "Provider returned an invalid tool call"));
				}
			} catch (error) {
				directEvents?.finish(false);
				throw error;
			}
			if (options?.cachePrewarm && output.stopReason === "length") output.stopReason = "stop";
			directEvents?.finish(output.stopReason === "toolUse");
			if (rejectedField && output.stopReason !== "error" && output.stopReason !== "aborted") reasoningEchoRejected(echoKey(rejectedField), true);
			finalizeTransportStream({
				stream,
				output,
				signal: options?.signal
			});
		} catch (error) {
			if (discardCandidate) output.content = [];
			failTransportStream({
				stream,
				output,
				signal: options?.signal,
				error,
				cleanup: () => {
					finalizeOpenAICompletionsToolCalls(output, { allowSilentToolCallPromotion: false });
				}
			});
		} finally {
			firstEventAbort?.dispose();
		}
	})();
	return eventStream;
}
export { stripCompletionMessagesToRoleContent as C, resolveMaxTokensParam as D, canonicalizeMaxTokensParam as E, createDeepSeekTextFilter as O, flattenCompletionMessagesToStringContent as S, hasOpenAICompatibleConversationTurn as T, sanitizeOpenAICodexResponsesParams as _, createResponsesSteering as a, resolveManagedCompletionsOutput as b, recordResponsesContinuationState as c, OPENAI_RESPONSES_FUNCTION_CALL_ITEM_ID_RE as d, OPENAI_RESPONSES_ID_MAX_LENGTH as f, resolveResponsesMaxTokens as g, splitOpenAIFunctionCallPairing as h, createOpenAIResponsesTransportStreamFn as i, resolveResponsesContinuationRequest as l, shouldNormalizeOpenAIResponsesToolCallId as m, streamOpenAICompletionsRequest as n, omitAcceptedSteering as o, normalizeOpenAIResponsesFunctionCallId as p, createAzureOpenAIResponsesTransportStreamFn as r, PersistentResponsesTurn as s, createOpenAICompletionsTransportStreamFn as t, OPENAI_RESPONSES_CALL_ID_RE as u, hasResponsesWebSearchTool as v, applyCompletionsAnthropicCacheControl as w, convertMessages as x, buildOpenAICompletionsParams as y };
