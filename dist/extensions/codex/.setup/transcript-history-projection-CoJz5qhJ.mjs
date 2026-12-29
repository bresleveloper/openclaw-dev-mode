import { t as readCodexAsyncQuestions } from "./async-questions-5n2L-3Do.mjs";
import { n as projectCodexModelHistory } from "./codex-model-history-U9tW1C3G.mjs";
import { i as readCodexProviderRefusal, t as codexProviderRefusalDiagnostics } from "./event-projector-values-CoYbXNSS.mjs";
import { n as attachCodexMirrorIdentity } from "./upstream-prompt-provenance-b79DwEVu.mjs";
import { isRecord, normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
import { truncateUtf8Prefix } from "openclaw/plugin-sdk/text-utility-runtime";
import { Buffer } from "node:buffer";
// extensions/codex/src/app-server/transcript-history-projection.ts
const CODEX_HISTORY_IMPORT_MAX_MESSAGES = 200;
const CODEX_HISTORY_IMPORT_MAX_BYTES = 524288;
const CODEX_HISTORY_IMPORT_MAX_MESSAGE_BYTES = 65536;
const CODEX_HISTORY_TRUNCATION_SUFFIX = "\n\n[Message truncated during Codex history import.]";
const CODEX_HISTORY_ASSISTANT_PROVIDER = "openai";
const CODEX_HISTORY_ZERO_USAGE = {
	input: 0,
	output: 0,
	cacheRead: 0,
	cacheWrite: 0,
	totalTokens: 0,
	cost: {
		input: 0,
		output: 0,
		cacheRead: 0,
		cacheWrite: 0,
		total: 0
	}
};
function projectCodexHistoryMessage(message, text) {
	const phase = message.role === "assistant" && "phase" in message && (message.phase === "commentary" || message.phase === "final_answer") ? message.phase : void 0;
	return {
		message,
		responseItem: {
			type: "message",
			role: message.role,
			content: [{
				type: message.role === "assistant" ? "output_text" : "input_text",
				text
			}],
			...phase ? { phase } : {}
		},
		messageBytes: Buffer.byteLength(text, "utf8") + (message.role === "assistant" ? Buffer.byteLength(message.errorMessage ?? "", "utf8") + (message.diagnostics ? Buffer.byteLength(JSON.stringify(message.diagnostics), "utf8") : 0) : 0)
	};
}
function normalizeImportedHistoryText(value) {
	const text = normalizeOptionalString(value);
	if (!text) return;
	if (Buffer.byteLength(text, "utf8") <= CODEX_HISTORY_IMPORT_MAX_MESSAGE_BYTES) return text;
	const suffixBytes = Buffer.byteLength(CODEX_HISTORY_TRUNCATION_SUFFIX, "utf8");
	const contentLimitBytes = Math.max(0, CODEX_HISTORY_IMPORT_MAX_MESSAGE_BYTES - suffixBytes);
	return `${truncateUtf8Prefix(text, contentLimitBytes)}${CODEX_HISTORY_TRUNCATION_SUFFIX}`;
}
function projectCodexUserItemText(item) {
	if (!Array.isArray(item.content)) return;
	const parts = [];
	for (const input of item.content) {
		if (!isRecord(input)) continue;
		if (input.type === "text") {
			const text = normalizeImportedHistoryText(input.text);
			if (text) parts.push(text);
			continue;
		}
		if (input.type === "image" || input.type === "localImage") {
			parts.push("[Image attachment]");
			continue;
		}
		if (input.type === "audio" || input.type === "localAudio" || input.type === "local_audio") parts.push("[Audio attachment]");
		if (input.type === "skill" || input.type === "mention") {
			const name = normalizeOptionalString(input.name);
			if (name) parts.push(`${input.type === "skill" ? "$" : "@"}${name}`);
		}
	}
	return normalizeImportedHistoryText(parts.join("\n"));
}
function selectTurnsThroughBoundary(thread, throughTurnId) {
	if (throughTurnId === null) return [];
	const turns = thread.turns ?? [];
	const boundaryIndex = turns.findIndex((turn) => turn.id === throughTurnId);
	if (boundaryIndex < 0) throw new Error(`Codex history boundary turn not found: ${throughTurnId}`);
	const boundary = turns[boundaryIndex];
	if (boundary?.status !== "completed" && boundary?.status !== "interrupted" && boundary?.status !== "failed") throw new Error(`Codex history boundary turn is not terminal: ${throughTurnId}`);
	return turns.slice(0, boundaryIndex + 1);
}
const omittedItems = Symbol("omitted history items");
function isTerminalHistoryAnswer(item) {
	return item.type === "agentMessage" && item.phase !== "commentary" && item.delivery !== "async" && Boolean(normalizeOptionalString(item.text));
}
function projectCodexThreadHistory(params) {
	const projected = [];
	const assistantFields = {
		api: "openai-chatgpt-responses",
		provider: normalizeOptionalString(params.modelProvider) ?? normalizeOptionalString(params.thread.modelProvider) ?? CODEX_HISTORY_ASSISTANT_PROVIDER,
		model: "native-history",
		usage: CODEX_HISTORY_ZERO_USAGE
	};
	const threadTimestamp = typeof params.thread.createdAt === "number" && Number.isFinite(params.thread.createdAt) ? params.thread.createdAt * 1e3 : params.importedAt;
	let itemOffset = 0;
	for (const turn of params.turns) {
		const refusal = turn.status === "failed" ? readCodexProviderRefusal(turn.error?.message, turn.error?.codexErrorInfo, {
			misalignment: turn.error?.misalignment,
			nativeThreadId: params.thread.id,
			nativeTurnId: turn.id
		}) : void 0;
		const omitted = turn[omittedItems];
		itemOffset += omitted?.gaps[0] ?? 0;
		let hasAssistantMessage = omitted?.hasAnswer ?? false;
		for (const [index, item] of turn.items.entries()) {
			const nativeOffset = itemOffset;
			const itemId = normalizeOptionalString(item.id);
			const identity = `${turn.id}:${itemId ?? itemOffset}`;
			const timestampSeconds = item.type === "agentMessage" ? turn.completedAt ?? turn.startedAt : turn.startedAt ?? turn.completedAt;
			const timestamp = typeof timestampSeconds === "number" && Number.isFinite(timestampSeconds) ? timestampSeconds * 1e3 + itemOffset : threadTimestamp + itemOffset;
			const text = item.type === "userMessage" ? projectCodexUserItemText(item) : item.type === "agentMessage" ? normalizeImportedHistoryText(item.text) : void 0;
			const role = item.type === "userMessage" ? "user" : item.type === "agentMessage" ? "assistant" : void 0;
			itemOffset += 1 + (omitted?.gaps[index + 1] ?? 0);
			if (!text || !role) continue;
			const phase = item.phase === "commentary" || item.phase === "final_answer" ? item.phase : void 0;
			const asyncDelivery = item.delivery === "async";
			const terminalAssistant = isTerminalHistoryAnswer(item);
			hasAssistantMessage ||= terminalAssistant;
			const questions = asyncDelivery ? readCodexAsyncQuestions(item.questions) : void 0;
			const message = role === "assistant" ? attachCodexMirrorIdentity({
				role,
				content: [{
					type: "text",
					text
				}],
				...assistantFields,
				stopReason: turn.status === "interrupted" ? "aborted" : turn.status === "failed" ? "error" : "stop",
				...turn.status === "failed" && turn.error?.message ? { errorMessage: turn.error.message } : {},
				...codexProviderRefusalDiagnostics(terminalAssistant ? refusal : void 0, timestamp),
				...phase ? { phase } : {},
				...asyncDelivery && itemId ? { openclawAsyncDelivery: {
					itemId,
					...questions ? { questions } : {}
				} } : {},
				timestamp
			}, identity) : attachCodexMirrorIdentity({
				role,
				content: text,
				timestamp
			}, identity);
			projected.push({
				...projectCodexHistoryMessage(message, text),
				nativeOffset
			});
		}
		if (!params.partialTurn && !hasAssistantMessage && turn.status === "failed" && turn.error?.message) {
			const timestamp = (turn.completedAt ?? turn.startedAt ?? threadTimestamp / 1e3) * 1e3;
			const text = normalizeImportedHistoryText(turn.error.message) ?? "Codex turn failed.";
			const message = attachCodexMirrorIdentity({
				role: "assistant",
				content: [],
				...assistantFields,
				stopReason: "error",
				errorMessage: text,
				...codexProviderRefusalDiagnostics(refusal, timestamp),
				timestamp
			}, `${turn.id}:assistant`);
			projected.push(projectCodexHistoryMessage(message, ""));
		}
	}
	return projected;
}
function createHistoryTailBudget() {
	let remainingMessages = CODEX_HISTORY_IMPORT_MAX_MESSAGES;
	let remainingBytes = CODEX_HISTORY_IMPORT_MAX_BYTES;
	return {
		take: ({ messageBytes }) => {
			if (remainingMessages === 0 || messageBytes > remainingBytes) return false;
			remainingMessages--;
			remainingBytes -= messageBytes;
			return true;
		},
		get full() {
			return remainingMessages === 0 || remainingBytes === 0;
		}
	};
}
function selectBoundedCodexHistoryTail(projected) {
	const budget = createHistoryTailBudget();
	let start = projected.length;
	while (start) {
		const candidate = projected[start - 1];
		if (!candidate || !budget.take(candidate)) break;
		start--;
	}
	return {
		selected: projected.slice(start),
		capped: start > 0 || budget.full
	};
}
function compactHistoryItem(item) {
	const user = item.type === "userMessage";
	const text = user ? projectCodexUserItemText(item) : item.type === "agentMessage" ? normalizeImportedHistoryText(item.text) : void 0;
	if (!text) return;
	return {
		id: item.id,
		type: item.type,
		title: null,
		status: null,
		name: null,
		tool: null,
		server: null,
		command: null,
		cwd: null,
		query: null,
		aggregatedOutput: null,
		changes: [],
		text: user ? "" : text,
		...user ? { content: [{
			type: "text",
			text
		}] } : {},
		...item.phase === "final_answer" || item.phase === "commentary" ? { phase: item.phase } : {},
		...item.delivery === "async" ? {
			delivery: "async",
			questions: readCodexAsyncQuestions(item.questions)
		} : {}
	};
}
function createCodexHistoryTailReader(thread) {
	const budget = createHistoryTailBudget();
	const importedAt = Date.now();
	return async (turn, pages, options) => {
		const items = [];
		const gaps = [];
		let skipped = 0;
		let hasAnswer = false;
		let userMessageCount = 0;
		let more = true;
		let missingAnswer = options.importing && turn.status === "failed" && Boolean(turn.error?.message);
		for await (const page of pages) {
			if (options.baseline) userMessageCount += page.filter((item) => item.type === "userMessage").length;
			if (options.importing && (more || missingAnswer)) for (const raw of page) {
				if (!more) {
					skipped++;
					if (missingAnswer && isTerminalHistoryAnswer(raw)) {
						hasAnswer = true;
						missingAnswer = false;
					}
					continue;
				}
				const item = compactHistoryItem(raw);
				if (!item) {
					skipped++;
					continue;
				}
				const [projected] = projectCodexThreadHistory({
					thread,
					turns: [{
						...turn,
						items: [item]
					}],
					importedAt,
					partialTurn: true
				});
				const answer = missingAnswer && isTerminalHistoryAnswer(item);
				if (projected && budget.take(projected)) {
					items.push(item);
					gaps.push(skipped);
					skipped = 0;
					more = !budget.full;
				} else {
					skipped++;
					hasAnswer = answer;
					more = false;
				}
				missingAnswer &&= !answer;
			}
			else if (options.importing) skipped += page.length;
			if (!more && !missingAnswer && !options.baseline) break;
		}
		if (missingAnswer && more) {
			const [failure] = projectCodexThreadHistory({
				thread,
				turns: [{
					...turn,
					items: []
				}],
				importedAt
			});
			more = Boolean(failure && budget.take(failure) && !budget.full);
		}
		const selected = {
			...turn,
			items: items.toReversed()
		};
		if (!more || skipped || gaps.some(Boolean)) {
			gaps.push(skipped);
			selected[omittedItems] = {
				gaps: gaps.toReversed(),
				hasAnswer,
				capped: !more
			};
		}
		return {
			selected,
			userMessageCount,
			more
		};
	};
}
function projectBoundedCodexThreadHistory(params) {
	const turns = selectTurnsThroughBoundary(params.thread, params.throughTurnId);
	const { selected, capped } = selectBoundedCodexHistoryTail(projectCodexThreadHistory({
		thread: params.thread,
		turns,
		importedAt: params.importedAt,
		...params.modelProvider ? { modelProvider: params.modelProvider } : {}
	}));
	if (capped || turns[0]?.[omittedItems]?.capped) {
		const origin = selected.find((row) => row.nativeOffset !== void 0)?.nativeOffset ?? 0;
		for (const { message, nativeOffset } of selected) {
			if (nativeOffset === void 0) continue;
			message.timestamp -= origin;
			if (message.role === "assistant") for (const diagnostic of message.diagnostics ?? []) diagnostic.timestamp = message.timestamp;
		}
	}
	return {
		responseItems: selected.filter(({ message }) => message.role !== "assistant" || message.stopReason !== "aborted" && message.stopReason !== "error" && !("openclawAsyncDelivery" in message)).map(({ responseItem }) => responseItem),
		transcriptMessages: selected.map(({ message }) => message)
	};
}
function projectBoundedCodexVisibleSessionHistory(entries) {
	const projected = [];
	for (const message of projectCodexModelHistory(entries.map((entry) => entry.message))) {
		if (message.role !== "user" && message.role !== "assistant" || !("content" in message)) continue;
		if (message.role === "assistant" && (message.stopReason === "aborted" || message.stopReason === "error" || "openclawAsyncDelivery" in message)) continue;
		const content = message.content;
		const text = normalizeImportedHistoryText(typeof content === "string" ? content : Array.isArray(content) ? content.flatMap((part) => part && typeof part === "object" && "text" in part && typeof part.text === "string" ? [part.text] : []).join("\n") : void 0);
		if (!text) continue;
		projected.push(projectCodexHistoryMessage(message, text));
	}
	return selectBoundedCodexHistoryTail(projected).selected.map(({ responseItem }) => responseItem);
}
export { projectCodexUserItemText as i, projectBoundedCodexThreadHistory as n, projectBoundedCodexVisibleSessionHistory as r, createCodexHistoryTailReader as t };
