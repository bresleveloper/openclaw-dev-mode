import { C as setRuntimeContextDataRanges, _ as hasRuntimeContextMarker, f as RUNTIME_CONTEXT_HEADER, g as hasLegacyRuntimeContextEnvelope, m as getRuntimeContextDataRanges, p as escapeRuntimeContextFooter, t as DEFAULT_MISSING_TOOL_RESULT_TEXT, v as isRuntimeContextMessage, y as labelRuntimeContextContent } from "./types-08D1Ldvs.mjs";
import { i as asOptionalRecord, o as isRecord } from "./record-coerce-zblOdUzZ.mjs";
import { D as resolveClaudeSonnet5ModelIdentity, M as supportsClaudeNativeMaxEffort, N as supportsClaudeNativeXhighEffort, P as usesClaude5RequestContract, S as resolveClaudeNativeThinkingLevelMap, _ as resolveClaudeFable5ModelIdentity, b as resolveClaudeModelIdentity, d as bindsClaudeThinkingPrefix, g as requiresClaudeMandatoryAdaptiveThinking, h as requiresClaudeDefaultSampling, p as rejectsClaudeAssistantPrefill, t as calculateUsageCost, v as resolveClaudeHaiku55ModelIdentity, w as resolveClaudeOpus5ModelIdentity, y as resolveClaudeMessagesThinkingProfile } from "./src-CAe6nFaC.mjs";
import { r as normalizeLowercaseStringOrEmpty } from "./string-coerce-D3Lb6m8f.mjs";
import { F as MODEL_CATALOG_THINKING_LEVELS, I as listMappedModelThinkingLevels, O as resolveOpenAIModelReasoningEfforts, R as resolveOpenAIThinkingApi, i as OPENAI_RESPONSES_APIS } from "./openai-responses-contracts-DbcCqclz.mjs";
// packages/ai/src/media-payload.ts
function hasMediaPayload(block) {
	return isRecord(block) && typeof block.data === "string" && block.data.trim().length > 0;
}
function isImageWithMediaPayload(block) {
	return isRecord(block) && block.type === "image" && hasMediaPayload(block);
}
// packages/ai/src/model-utils.ts
function calculateCost(model, usage) {
	const cost = calculateUsageCost(usage, model.cost);
	if (usage.cost.totalOrigin === "provider-billed") {
		cost.total = usage.cost.total;
		delete cost.status;
	}
	delete usage.cost.status;
	Object.assign(usage.cost, cost);
	return usage.cost;
}
function applyProviderReportedUsageCost(usage, reportedCost) {
	if (typeof reportedCost !== "number" || !Number.isFinite(reportedCost) || reportedCost < 0) return;
	delete usage.cost.status;
	usage.cost.total = reportedCost;
	usage.cost.totalOrigin = "provider-billed";
}
function resolveThinkingLevelMap(model) {
	return model.api === "anthropic-messages" ? resolveClaudeNativeThinkingLevelMap(model) ?? model.thinkingLevelMap : model.thinkingLevelMap;
}
function getSupportedThinkingLevels(model) {
	const mandatoryAdaptiveContract = model.api === "anthropic-messages" && requiresClaudeMandatoryAdaptiveThinking(model);
	if (!model.reasoning && !mandatoryAdaptiveContract) return ["off"];
	const thinkingLevelMap = resolveThinkingLevelMap(model);
	const reasoningEfforts = resolveOpenAIThinkingApi(model.api) ? resolveOpenAIModelReasoningEfforts(model) : void 0;
	const mappedLevels = listMappedModelThinkingLevels(model);
	return MODEL_CATALOG_THINKING_LEVELS.filter((level) => {
		const mapped = thinkingLevelMap?.[level];
		if (mapped === null) return false;
		if (level === "xhigh" || level === "max") return reasoningEfforts?.length !== 0 && (mapped !== void 0 || mappedLevels.includes(level) || reasoningEfforts?.includes(level) === true);
		return true;
	});
}
function clampThinkingLevel(model, level) {
	const availableLevels = getSupportedThinkingLevels(model);
	if (availableLevels.includes(level)) return level;
	const requestedIndex = MODEL_CATALOG_THINKING_LEVELS.indexOf(level);
	if (requestedIndex === -1) return availableLevels[0] ?? "off";
	const thinkingLevelMap = resolveThinkingLevelMap(model);
	const lowerFirst = (level === "xhigh" || level === "max") && thinkingLevelMap?.[level] === null;
	const lowerLevels = MODEL_CATALOG_THINKING_LEVELS.slice(0, requestedIndex).toReversed();
	const upperLevels = MODEL_CATALOG_THINKING_LEVELS.slice(requestedIndex);
	return (lowerFirst ? [...lowerLevels, ...upperLevels] : [...upperLevels, ...lowerLevels]).find((candidate) => availableLevels.includes(candidate)) ?? availableLevels[0] ?? "off";
}
function modelsAreEqual(a, b) {
	if (!a || !b) return false;
	return a.id === b.id && a.provider === b.provider;
}
// packages/ai/src/utils/headers.ts
function headersToRecord(headers) {
	const result = {};
	for (const [key, value] of headers.entries()) result[key] = value;
	return result;
}
// packages/ai/src/providers/anthropic-model-contract.ts
const ANTHROPIC_CLAUDE_CODE_VERSION = "2.1.280";
let learnedClaudeCodeVersion;
function parseClaudeCodeVersion(value) {
	const parts = (value?.match(/^(\d+)\.(\d+)\.(\d+)$/))?.slice(1).map(Number);
	return parts?.every(Number.isSafeInteger) ? parts : void 0;
}
function isNewerClaudeCodeVersion(candidate, current) {
	const next = parseClaudeCodeVersion(candidate);
	const base = parseClaudeCodeVersion(current);
	if (!next || !base) return false;
	for (const [index, part] of next.entries()) {
		const other = base[index] ?? 0;
		if (part !== other) return part > other;
	}
	return false;
}
function currentClaudeCodeVersionFloor() {
	return learnedClaudeCodeVersion ?? "2.1.280";
}
function readRequiredClaudeCodeVersion(error) {
	if (!isRecord(error) || error.status !== 400) return;
	const body = error.errorBody ?? error.error;
	const payload = isRecord(body) && isRecord(body.error) ? body.error : body;
	if (!isRecord(payload) || typeof payload.message !== "string") return;
	const details = payload.details;
	if (!isRecord(details) || details.error_code !== "claude_code_version_too_old") return;
	const required = payload.message.match(/version (\d+\.\d+\.\d+) or newer is required/)?.[1];
	return parseClaudeCodeVersion(required) ? required : void 0;
}
function raiseClaudeCodeVersionFloor(required) {
	if (!isNewerClaudeCodeVersion(required, currentClaudeCodeVersionFloor())) return false;
	learnedClaudeCodeVersion = required;
	return true;
}
function resetLearnedClaudeCodeVersionForTest() {
	learnedClaudeCodeVersion = void 0;
}
function isUnsupportedClaudeFastModeError(error) {
	if (!isRecord(error) || error.status !== 400) return false;
	const body = error.errorBody ?? error.error;
	const payload = isRecord(body) && isRecord(body.error) ? body.error : body;
	return isRecord(payload) && typeof payload.message === "string" && payload.message.includes("does not support the `speed` parameter");
}
function buildAnthropicClaudeCodeIdentity(betaHeader, ...headerSources) {
	const headers = new Headers({
		accept: "application/json",
		"anthropic-dangerous-direct-browser-access": "true",
		...betaHeader ? { "anthropic-beta": betaHeader } : {},
		"x-app": "cli"
	});
	for (const source of headerSources) for (const [name, value] of Object.entries(source ?? {})) if (value === null) headers.delete(name);
	else headers.set(name, value);
	const floor = currentClaudeCodeVersionFloor();
	const candidate = headers.get("user-agent")?.match(/^claude-cli\/(\d+\.\d+\.\d+)$/)?.[1];
	const version = candidate && isNewerClaudeCodeVersion(candidate, floor) ? candidate : floor;
	headers.set("user-agent", `claude-cli/${version}`);
	return {
		headers: headersToRecord(headers),
		version
	};
}
function normalizeModelId(modelId) {
	const normalized = normalizeLowercaseStringOrEmpty(modelId);
	return (normalized.startsWith("anthropic/") ? normalized.slice(10) : normalized).replace(/[._\s]+/g, "-");
}
function normalizeApi(api) {
	const normalized = normalizeLowercaseStringOrEmpty(api);
	return normalized === "openclaw-anthropic-messages-transport" ? "anthropic-messages" : normalized;
}
function hasConcreteResponseModel(ref) {
	const responseModelId = normalizeModelId(ref.responseModelId);
	return responseModelId.length > 0 && responseModelId !== normalizeModelId(ref.modelId);
}
function usesClaudeFable5MessagesContract(model) {
	return normalizeApi(model.api) === "anthropic-messages" && resolveClaudeFable5ModelIdentity(model) !== void 0;
}
function usesClaudeStreamingRefusalContract(model) {
	return normalizeApi(model.api) === "anthropic-messages" && usesClaude5RequestContract(model);
}
function requiresClaudeAdaptiveThinking(model) {
	if (normalizeApi(model.api) !== "anthropic-messages") return false;
	return requiresClaudeMandatoryAdaptiveThinking(model);
}
function defaultsClaudeAdaptiveThinking(model) {
	return requiresClaudeAdaptiveThinking(model) || normalizeApi(model.api) === "anthropic-messages" && usesClaude5RequestContract(model);
}
function resolveAnthropicThinkingEffort(model, level) {
	const thinkingLevelMap = resolveClaudeNativeThinkingLevelMap(model);
	const requestedLevel = level ?? resolveClaudeMessagesThinkingProfile(model)?.defaultLevel;
	const resolvedLevel = clampThinkingLevel({
		...model,
		...requestedLevel === void 0 || typeof model.params?.canonicalModelId === "string" ? { reasoning: true } : {},
		...thinkingLevelMap ? { thinkingLevelMap } : {}
	}, requestedLevel ?? "high");
	const mapped = thinkingLevelMap?.[resolvedLevel];
	if (typeof mapped === "string") return mapped;
	switch (resolvedLevel) {
		case "off":
		case "minimal":
		case "low": return "low";
		case "medium": return "medium";
		case "xhigh": return supportsClaudeNativeXhighEffort(model) ? "xhigh" : "high";
		case "max": return supportsClaudeNativeMaxEffort(model) ? "max" : "high";
		default: return "high";
	}
}
function mapAnthropicStopReason(reason) {
	switch (reason) {
		case "end_turn":
		case "pause_turn":
		case "stop_sequence": return "stop";
		case "max_tokens":
		case "model_context_window_exceeded": return "length";
		case "tool_use": return "toolUse";
		case "refusal":
		case "sensitive": return "error";
		default: throw new Error(`Unhandled stop reason: ${String(reason)}`);
	}
}
function prepareClaudeNoPrefillRequestContext(model, context) {
	if (!rejectsClaudeAssistantPrefill(model)) return context;
	let end = context.messages.length;
	while (end > 0) {
		const message = context.messages[end - 1];
		if (message?.role !== "assistant" || Array.isArray(message.content) && message.content.some((block) => block.type === "toolCall")) break;
		end -= 1;
	}
	return end === context.messages.length ? context : {
		...context,
		messages: context.messages.slice(0, end)
	};
}
function applyClaudeRequestContract(params, model) {
	if (normalizeApi(model.api) !== "anthropic-messages") return;
	if (!requiresClaudeDefaultSampling(model)) return;
	delete params.temperature;
	delete params.top_p;
	delete params.top_k;
	if (resolveClaudeOpus5ModelIdentity(model) !== void 0 || resolveClaudeSonnet5ModelIdentity(model) !== void 0 || resolveClaudeHaiku55ModelIdentity(model) !== void 0) delete params.service_tier;
}
function resolveReplayClaudeIdentity(ref) {
	if (normalizeApi(ref.api) !== "anthropic-messages") return;
	const modelRef = hasConcreteResponseModel(ref) ? { id: ref.responseModelId } : {
		id: ref.modelId,
		params: ref.modelParams
	};
	const identity = resolveClaudeModelIdentity(modelRef);
	return identity.startsWith("claude-") ? identity : void 0;
}
function prepareModelBoundThinkingReplay(target) {
	const targetApi = normalizeApi(target.api);
	const targetIdentity = resolveReplayClaudeIdentity({
		api: target.api,
		modelId: target.id,
		modelParams: target.params
	});
	const targetProvider = normalizeLowercaseStringOrEmpty(target.provider);
	const targetModelId = normalizeModelId(target.id);
	return (source) => {
		const sourceApi = normalizeApi(source.api);
		const sourceIdentity = resolveReplayClaudeIdentity(source);
		if (!sourceIdentity && !targetIdentity) return "default";
		if (sourceIdentity && targetIdentity && sourceApi === targetApi) return sourceIdentity === targetIdentity || !bindsClaudeThinkingPrefix({ id: sourceIdentity }) ? "preserve" : "drop";
		if (!sourceIdentity && !hasConcreteResponseModel(source) && targetIdentity && normalizeLowercaseStringOrEmpty(source.provider) === targetProvider && sourceApi === targetApi && normalizeModelId(source.modelId) === targetModelId) return "preserve";
		return sourceApi === targetApi && sourceIdentity === targetIdentity ? "preserve" : "drop";
	};
}
// packages/ai/src/providers/anthropic-progress-update.ts
const PROGRESS_UPDATE_KIND = "narration";
function readVarint(bytes, offset) {
	let value = 0;
	for (let index = offset; index < bytes.length && index - offset < 5; index += 1) {
		const byte = bytes[index] ?? 0;
		value += (byte & 127) * 2 ** (7 * (index - offset));
		if ((byte & 128) === 0) return {
			value,
			next: index + 1
		};
	}
}
function readBytesField(bytes, field) {
	let found;
	let offset = 0;
	while (offset < bytes.length) {
		const key = readVarint(bytes, offset);
		if (!key) return;
		offset = key.next;
		const wireType = key.value % 8;
		if (wireType === 0) {
			const skipped = readVarint(bytes, offset);
			if (!skipped) return;
			offset = skipped.next;
		} else if (wireType === 1 || wireType === 5) offset += wireType === 1 ? 8 : 4;
		else if (wireType === 2) {
			const length = readVarint(bytes, offset);
			if (!length || length.value > bytes.length - length.next) return;
			offset = length.next + length.value;
			if (Math.floor(key.value / 8) === field) found = bytes.subarray(length.next, offset);
		} else return;
	}
	return offset === bytes.length ? found : void 0;
}
function isProgressUpdateSignature(signature) {
	let bytes;
	try {
		bytes = Uint8Array.from(atob(signature), (char) => char.charCodeAt(0));
	} catch {
		return false;
	}
	const metadata = readBytesField(bytes, 2);
	const block = metadata && readBytesField(metadata, 1);
	const kind = block && readBytesField(block, 8);
	return kind !== void 0 && new TextDecoder().decode(kind) === PROGRESS_UPDATE_KIND;
}
function toAnthropicProgressUpdateText(block) {
	const signature = block.thinkingSignature;
	if (block.redacted || !signature || !block.thinking.trim()) return;
	return isProgressUpdateSignature(signature) ? {
		type: "text",
		text: block.thinking,
		textSignature: JSON.stringify({
			v: 1,
			anthropicProgressUpdate: signature
		})
	} : void 0;
}
function withoutAnthropicProgressUpdateSignature(block) {
	if (!readAnthropicProgressUpdateSignature(block.textSignature)) return block;
	const { textSignature: _signature, ...unsigned } = block;
	return unsigned;
}
function readAnthropicProgressUpdateSignature(textSignature) {
	if (typeof textSignature !== "string" || !textSignature.startsWith("{")) return;
	try {
		const parsed = JSON.parse(textSignature);
		const signature = parsed && typeof parsed === "object" && Reflect.get(parsed, "v") === 1 ? Reflect.get(parsed, "anthropicProgressUpdate") : void 0;
		return typeof signature === "string" && signature ? signature : void 0;
	} catch {
		return;
	}
}
// packages/ai/src/replay-turn-classification.ts
function hasOnlyAssistantReasoningContent(message) {
	if (message.role !== "assistant") return false;
	const content = Array.isArray(message.content) ? message.content : message.content != null && typeof message.content === "object" ? [message.content] : [];
	let hasThinking = false;
	for (const block of content) {
		if (!block || typeof block !== "object") return false;
		if (!("type" in block)) return false;
		if (block.type === "thinking" || block.type === "redacted_thinking") {
			hasThinking = true;
			continue;
		}
		if (block.type === "text" && "text" in block && typeof block.text === "string" && !block.text.trim()) continue;
		return false;
	}
	return hasThinking;
}
function isReasoningOnlyLengthAssistantTurn(message) {
	return message.stopReason === "length" && hasOnlyAssistantReasoningContent(message);
}
const STREAM_ERROR_FALLBACK_TEXT = "[assistant turn failed before producing content]";
function isStreamErrorFallbackContent(content) {
	if (content == null) return true;
	if (typeof content === "string") return !content.trim() || content.trim() === "[assistant turn failed before producing content]";
	return Array.isArray(content) && content.every((value) => {
		const block = asOptionalRecord(value);
		return block && (block.type === "text" || block.type === "input_text" || block.type === "output_text") && typeof block.text === "string" && isStreamErrorFallbackContent(block.text);
	});
}
const FAILED_ASSISTANT_REPLAY_TEXT = "[This turn failed before it completed. Do not redo its work without confirming with the user first.]";
function resolveFailedAssistantReplay(message, options) {
	if (message.role !== "assistant" || message.stopReason !== "error" && message.stopReason !== "aborted") return "keep";
	if (message.errorCode === "openclaw_repetitive_output") return "keep";
	const content = Array.isArray(message.content) ? message.content : [];
	if (content.some((block) => asOptionalRecord(block)?.type === "toolCall")) return options.pairingAware ? "keep" : "drop";
	return content.some((block) => {
		const record = asOptionalRecord(block);
		return record?.type === "text" && typeof record.text === "string" && !isStreamErrorFallbackContent(record.text);
	}) ? "marker" : "drop";
}
// packages/ai/src/tool-arguments-replay.ts
const MAX_REPLAY_ARGUMENT_CHARS = 1048576;
const OMITTED_ARGUMENTS = { _openclaw_omitted_arguments: "[Saved tool arguments omitted because they exceed the replay size limit. Use the paired tool result to determine what completed. Do not repeat completed actions.]" };
function fitsReplayLimit(value) {
	if (value.length <= MAX_REPLAY_ARGUMENT_CHARS) return true;
	let count = 0;
	for (const _ of value) if (++count > MAX_REPLAY_ARGUMENT_CHARS) return false;
	return true;
}
function boundSerializedToolArgumentsForReplay(value) {
	if (fitsReplayLimit(value)) return value;
	const parts = [];
	let start = 0;
	let inString = false;
	try {
		for (const match of value.matchAll(/\\[\s\S]|"/g)) {
			if (match[0] !== "\"") continue;
			if (inString) {
				const literal = value.slice(start - 1, match.index + 1);
				parts.push(literal.includes("\\") ? JSON.stringify(JSON.parse(literal)) : literal);
			} else parts.push(value.slice(start, match.index).replace(/[ \t\r\n]+/g, ""));
			start = match.index + 1;
			inString = !inString;
		}
		parts.push(value.slice(start).replace(/[ \t\r\n]+/g, ""));
		const compact = parts.join("");
		if (!inString && fitsReplayLimit(compact)) return compact;
	} catch {}
	return JSON.stringify(OMITTED_ARGUMENTS);
}
function boundToolCallArgumentsForReplay(block) {
	if (fitsReplayLimit(JSON.stringify(block.arguments))) return block;
	const { argumentsSignature: _, ...call } = block;
	return {
		...call,
		arguments: { ...OMITTED_ARGUMENTS }
	};
}
// packages/ai/src/transcript-transform.ts
const NON_VISION_USER_IMAGE_PLACEHOLDER = "(image omitted: model does not support images)";
const NON_VISION_TOOL_IMAGE_PLACEHOLDER = "(tool image omitted: model does not support images)";
const legacyRuntimeContextProjections = /* @__PURE__ */ new WeakMap();
function projectPromptUpdateMessage(message, immutable) {
	if (typeof message.content !== "string" && !message.content.every((block) => block.type === "text")) return message;
	const text = typeof message.content === "string" ? message.content : message.content.map((block) => block.type === "text" ? block.text : "").join("");
	if (text.startsWith(`OpenClaw runtime context:\n`) && text.endsWith(`\nEnd OpenClaw runtime context.`)) return message;
	const cached = immutable && legacyRuntimeContextProjections.get(message);
	if (cached) return cached;
	const projected = {
		...message,
		content: labelRuntimeContextContent(message.content)
	};
	if (immutable?.isDeeplyFrozenPlainData(message)) legacyRuntimeContextProjections.set(message, immutable.freezeJsonSnapshot(projected));
	return projected;
}
function projectLegacyRuntimeContextMessage(message, immutable) {
	if (!message.operatorMessage) return message;
	if (!hasRuntimeContextMarker(message)) return projectPromptUpdateMessage(message, immutable);
	if (!isRuntimeContextMessage(message)) return message;
	const cached = immutable && legacyRuntimeContextProjections.get(message);
	if (cached) return cached;
	const text = typeof message.content === "string" ? message.content : message.content.map((block) => block.text).join("");
	const alreadyFramed = hasLegacyRuntimeContextEnvelope(text);
	const projected = {
		...message,
		content: alreadyFramed ? message.content : labelRuntimeContextContent(message.content)
	};
	delete projected.operatorMessage;
	if (!alreadyFramed) {
		const projectOffset = (offset) => RUNTIME_CONTEXT_HEADER.length + 1 + escapeRuntimeContextFooter(text.slice(0, offset)).length;
		const ranges = getRuntimeContextDataRanges(message);
		setRuntimeContextDataRanges(projected, ranges?.flatMap(({ start, end }) => start >= 0 && start < end && end <= text.length ? [{
			start: projectOffset(start),
			end: projectOffset(end)
		}] : []) ?? []);
	}
	if (immutable?.isDeeplyFrozenPlainData(message)) legacyRuntimeContextProjections.set(message, immutable.freezeJsonSnapshot(projected));
	return projected;
}
function replaceImagesWithPlaceholder(content, placeholder) {
	const result = [];
	for (const block of content) {
		if (block.type !== "image") {
			result.push(block);
			continue;
		}
		const previous = result.at(-1);
		const repeated = previous?.type === "text" && previous.text === placeholder;
		if (isImageWithMediaPayload(block) && !repeated) result.push({
			type: "text",
			text: placeholder
		});
	}
	return Object.isFrozen(content) && result.length === content.length && result.every((block, index) => block === content[index]) ? content : result;
}
function transformAssistant(message, model, toolCallIdMap, thinkingReplay, toolArgumentReplay, preserveUnsignedThinking, normalizeToolCallId) {
	const replayMode = thinkingReplay({
		provider: message.provider,
		api: message.api,
		modelId: message.model,
		responseModelId: message.responseModel
	});
	const sameProviderApi = message.provider === model.provider && message.api === model.api;
	const sameModel = replayMode === "preserve" || sameProviderApi && message.model === model.id;
	const content = (typeof message.content === "string" ? [{
		type: "text",
		text: message.content
	}] : message.content).flatMap((sourceBlock) => {
		const block = sourceBlock.type === "toolCall" && toolArgumentReplay === "normalized" ? boundToolCallArgumentsForReplay(sourceBlock) : sourceBlock;
		if (block.type === "thinking") {
			if (replayMode === "drop") return [];
			if (block.redacted) return sameModel ? block : [];
			if (sameModel && block.thinkingSignature) return block;
			if (!block.thinking?.trim()) return [];
			if (sameModel || preserveUnsignedThinking && sameProviderApi && block.thinkingSignature === void 0) return block;
			return {
				type: "text",
				text: block.thinking
			};
		}
		if (block.type === "text") return !sameModel ? {
			type: "text",
			text: block.text
		} : replayMode === "drop" ? withoutAnthropicProgressUpdateSignature(block) : block;
		const trimmedId = block.id.trim();
		if (sameModel) return trimmedId === block.id ? block : Object.assign({}, block, { id: trimmedId });
		const { thoughtSignature: _, thoughtSignatureFormat: _format, async: _async, ...unsigned } = block;
		const id = normalizeToolCallId?.(trimmedId, model, message) ?? trimmedId;
		if (id !== trimmedId) toolCallIdMap.set(trimmedId, id);
		return id === block.id ? unsigned : Object.assign({}, unsigned, { id });
	});
	let hasFollowingText = false;
	for (let i = content.length - 1; i >= 0; i--) {
		const block = content[i];
		if (block?.type !== "text") hasFollowingText = false;
		else if (!hasFollowingText) {
			const text = block.text.trimEnd();
			hasFollowingText = text.length > 0;
			if (hasFollowingText && !block.textSignature && text !== block.text) content[i] = Object.assign({}, block, { text });
		}
	}
	return Array.isArray(message.content) && Object.isFrozen(message) && Object.isFrozen(message.content) && content.length === message.content.length && content.every((block, index) => block === message.content[index]) ? message : {
		...message,
		content
	};
}
function transformMessages(messages, model, replay, toolResultOrder = "adjacent", toolArgumentReplay = "normalized", immutable) {
	const normalizeToolCallId = typeof replay === "function" ? replay : void 0;
	const preserveUnsignedThinking = typeof replay === "object" && replay.preserveUnsignedThinkingForApi === model.api;
	const toolCallIdMap = /* @__PURE__ */ new Map();
	const thinkingReplay = prepareModelBoundThinkingReplay(model);
	const asyncOwners = /* @__PURE__ */ new Map();
	const relocated = /* @__PURE__ */ new Map();
	const movedResults = /* @__PURE__ */ new Set();
	for (const message of toolResultOrder === "adjacent" ? messages : []) if (message.role === "assistant") {
		const sameModel = message.provider === model.provider && message.api === model.api && message.model === model.id;
		for (const block of message.content ?? []) if (block.type === "toolCall") {
			const id = block.id.trim();
			if (block.async && !sameModel) asyncOwners.set(id, message);
			else asyncOwners.delete(id);
		}
	} else if (message.role === "toolResult") {
		const id = message.toolCallId.trim();
		const owner = asyncOwners.get(id);
		if (owner) {
			const results = relocated.get(owner) ?? [];
			results.push(message);
			relocated.set(owner, results);
			movedResults.add(message);
			asyncOwners.delete(id);
		}
	}
	const source = movedResults.size > 0 ? messages.flatMap((message) => movedResults.has(message) ? [] : [message, ...message.role === "assistant" ? relocated.get(message) ?? [] : []]) : messages;
	const supportsImages = model.input.includes("image");
	const missingResultText = OPENAI_RESPONSES_APIS.has(model.api) ? "aborted" : DEFAULT_MISSING_TOOL_RESULT_TEXT;
	const result = [];
	const pendingAsyncCalls = /* @__PURE__ */ new Map();
	let pendingToolCalls = [];
	let existingToolResultIds = /* @__PURE__ */ new Set();
	const flushToolCalls = () => {
		for (const { call, timestamp } of pendingToolCalls) if (!existingToolResultIds.has(call.id)) result.push({
			role: "toolResult",
			toolCallId: call.id,
			toolName: call.name,
			content: [{
				type: "text",
				text: missingResultText
			}],
			details: { openclawSyntheticMissingToolResult: true },
			isError: true,
			timestamp
		});
		pendingToolCalls = [];
		existingToolResultIds = /* @__PURE__ */ new Set();
	};
	for (let message of source) {
		if (message.content == null) message = {
			...message,
			content: []
		};
		if (message.role === "user") message = projectLegacyRuntimeContextMessage(message, immutable);
		if (message.role === "assistant") {
			const failedReplay = resolveFailedAssistantReplay(message, { pairingAware: false });
			message = transformAssistant(message, model, toolCallIdMap, thinkingReplay, toolArgumentReplay, preserveUnsignedThinking, normalizeToolCallId);
			flushToolCalls();
			if (failedReplay === "drop") continue;
			if (failedReplay === "marker") {
				result.push({
					...message,
					content: [{
						type: "text",
						text: FAILED_ASSISTANT_REPLAY_TEXT
					}]
				});
				continue;
			}
			pendingToolCalls = message.content.flatMap((block) => {
				if (block.type !== "toolCall") return [];
				const pending = {
					call: block,
					timestamp: message.timestamp ?? 0
				};
				if (block.async || toolResultOrder === "recorded") {
					pendingAsyncCalls.set(block.id, pending);
					return [];
				}
				return [pending];
			});
		} else {
			if (!supportsImages && typeof message.content !== "string") {
				const content = replaceImagesWithPlaceholder(message.content, message.role === "user" ? NON_VISION_USER_IMAGE_PLACEHOLDER : NON_VISION_TOOL_IMAGE_PLACEHOLDER);
				if (!Object.isFrozen(message) || content !== message.content) message = {
					...message,
					content
				};
			}
			if (message.role === "toolResult") {
				const trimmedId = message.toolCallId.trim();
				const toolCallId = toolCallIdMap.get(trimmedId) ?? trimmedId;
				if (toolCallId !== message.toolCallId) message = {
					...message,
					toolCallId
				};
				existingToolResultIds.add(toolCallId);
				pendingAsyncCalls.delete(toolCallId);
			} else flushToolCalls();
		}
		result.push(message);
	}
	pendingToolCalls.push(...pendingAsyncCalls.values());
	flushToolCalls();
	return result;
}
// packages/ai/src/host.ts
const MAX_PENDING_CUSTOM_API_REGISTRATIONS = 32;
function queueCustomApiRegistration(registry, api, streamFn) {
	const existing = hostState.pendingRegistrations.find((registration) => registration.registry === registry && registration.api === api);
	if (existing) {
		existing.streamFn = streamFn;
		return false;
	}
	if (hostState.pendingRegistrations.length >= MAX_PENDING_CUSTOM_API_REGISTRATIONS) throw new Error("Too many custom transport APIs were registered before host configuration");
	hostState.pendingRegistrations.push({
		registry,
		api,
		streamFn
	});
	return false;
}
const inertAiTransportHost = {
	runInDetachedAsyncContext: (run) => run(),
	buildModelFetch: () => void 0,
	resolveSecretSentinel: (value) => value,
	redactToolPayloadText: (text) => text,
	normalizeAnthropicInlineContentBlocks: async (content) => [...content],
	plugin: {
		resolveProviderStream: () => void 0,
		resolveTransportTurnState: () => void 0,
		wrapSimpleCompletionStream: () => void 0,
		createAnthropicVertexStream: () => {
			throw new Error("Anthropic Vertex transport is not configured by the embedding host");
		}
	},
	buildCopilotDynamicHeaders: () => ({}),
	resolveProviderRequestCapabilities: () => ({
		endpointClass: "default",
		knownProviderFamily: "",
		supportsNativeStreamingUsageCompat: false,
		supportsOpenAICompletionsStreamingUsageCompat: false,
		usesExplicitProxyLikeEndpoint: false,
		allowsAnthropicServiceTier: false
	}),
	resolveProviderRequestHeaders: ({ providerHeaders, callerHeaders, precedence }) => ({
		...precedence === "caller-wins" ? providerHeaders : callerHeaders,
		...precedence === "caller-wins" ? callerHeaders : providerHeaders
	}),
	resolveModelRequestTimeoutMs: () => void 0,
	requiresManagedTransport: () => false,
	inheritManagedTransport: (_source, target) => target,
	transformTransportMessages: (messages, model, normalizeToolCallId, options) => transformMessages(messages, model, normalizeToolCallId, void 0, options?.toolArgumentReplay, getAiTransportHost().immutableData),
	registerCustomApi: queueCustomApiRegistration,
	isLogEnabled: () => true,
	logDebug: () => {},
	logInfo: () => {},
	logWarn: () => {}
};
function createAiTransportHostScope() {
	if (typeof process === "undefined") return;
	const asyncHooks = process.getBuiltinModule?.("node:async_hooks");
	return asyncHooks ? new asyncHooks.AsyncLocalStorage() : void 0;
}
const HOST_STATE_KEY = Symbol.for("openclaw.ai.transportHost");
function resolveAiTransportHostState() {
	const globalStore = globalThis;
	if (Object.hasOwn(globalStore, HOST_STATE_KEY)) return globalStore[HOST_STATE_KEY];
	const state = {
		inert: inertAiTransportHost,
		active: inertAiTransportHost,
		scope: createAiTransportHostScope(),
		pendingHost: void 0,
		pendingOperations: 0,
		pendingRegistrations: []
	};
	globalStore[HOST_STATE_KEY] = state;
	return state;
}
const hostState = resolveAiTransportHostState();
function isPromiseLike(value) {
	return value !== null && (typeof value === "object" || typeof value === "function") && typeof Reflect.get(value, "then") === "function";
}
function trackUnscopedOperation(host, result) {
	if (!isPromiseLike(result)) return;
	hostState.pendingHost = host;
	hostState.pendingOperations += 1;
	const release = () => {
		hostState.pendingOperations -= 1;
		if (hostState.pendingOperations === 0) hostState.pendingHost = void 0;
	};
	Promise.resolve(result).then(release, release);
}
function supportsScopedAiTransportHosts() {
	return hostState.scope !== void 0;
}
function createAiTransportHost(host = {}) {
	return {
		...hostState.inert,
		...host,
		normalizeAnthropicInlineContentBlocks: host.normalizeAnthropicInlineContentBlocks ?? hostState.inert.normalizeAnthropicInlineContentBlocks,
		plugin: {
			...hostState.inert.plugin,
			...host.plugin
		}
	};
}
function runWithAiTransportHost(host, run) {
	if (!hostState.scope) {
		if (host !== hostState.active) throw new Error("Scoped AI transport hosts require Node.js async context support");
		if (hostState.pendingHost && hostState.pendingHost !== host) throw new Error("AI transport host changed while browser provider work was still pending");
		const result = run();
		trackUnscopedOperation(host, result);
		return result;
	}
	return hostState.scope.run(host, run);
}
function getDefaultAiTransportHost() {
	return hostState.active;
}
function configureAiTransportHost(host) {
	if (!hostState.scope && hostState.pendingOperations > 0) throw new Error("Cannot replace the AI transport host while browser provider work is pending");
	hostState.active = createAiTransportHost(host);
	const transportHost = hostState.active;
	if (transportHost.registerCustomApi === hostState.inert.registerCustomApi || hostState.pendingRegistrations.length === 0) return;
	const pending = hostState.pendingRegistrations.splice(0);
	for (const registration of pending) transportHost.registerCustomApi(registration.registry, registration.api, registration.streamFn);
}
function getAiTransportHost() {
	return hostState.scope?.getStore() ?? hostState.active;
}
function resolveAiTransportHeaderSentinels(headers) {
	if (!headers) return;
	const host = getAiTransportHost();
	let resolvedHeaders;
	for (const [name, value] of Object.entries(headers)) {
		if (value === null) continue;
		const resolved = host.resolveSecretSentinel(value);
		if (resolved !== value) {
			resolvedHeaders ??= { ...headers };
			resolvedHeaders[name] = resolved;
		}
	}
	return resolvedHeaders ?? headers;
}
export { readRequiredClaudeCodeVersion as A, getSupportedThinkingLevels as B, buildAnthropicClaudeCodeIdentity as C, prepareClaudeNoPrefillRequestContext as D, mapAnthropicStopReason as E, usesClaudeStreamingRefusalContract as F, hasMediaPayload as H, headersToRecord as I, applyProviderReportedUsageCost as L, resetLearnedClaudeCodeVersionForTest as M, resolveAnthropicThinkingEffort as N, prepareModelBoundThinkingReplay as O, usesClaudeFable5MessagesContract as P, calculateCost as R, applyClaudeRequestContract as S, isUnsupportedClaudeFastModeError as T, isImageWithMediaPayload as U, modelsAreEqual as V, resolveFailedAssistantReplay as _, resolveAiTransportHeaderSentinels as a, withoutAnthropicProgressUpdateSignature as b, projectLegacyRuntimeContextMessage as c, boundToolCallArgumentsForReplay as d, FAILED_ASSISTANT_REPLAY_TEXT as f, isStreamErrorFallbackContent as g, isReasoningOnlyLengthAssistantTurn as h, getDefaultAiTransportHost as i, requiresClaudeAdaptiveThinking as j, raiseClaudeCodeVersionFloor as k, transformMessages as l, hasOnlyAssistantReasoningContent as m, createAiTransportHost as n, runWithAiTransportHost as o, STREAM_ERROR_FALLBACK_TEXT as p, getAiTransportHost as r, supportsScopedAiTransportHosts as s, configureAiTransportHost as t, boundSerializedToolArgumentsForReplay as u, readAnthropicProgressUpdateSignature as v, defaultsClaudeAdaptiveThinking as w, ANTHROPIC_CLAUDE_CODE_VERSION as x, toAnthropicProgressUpdateText as y, clampThinkingLevel as z };
