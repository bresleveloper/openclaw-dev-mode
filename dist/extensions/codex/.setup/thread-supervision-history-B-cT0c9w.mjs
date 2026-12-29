import { t as __exportAll } from "./rolldown-runtime-nwUcYXjP.mjs";
import { r as createHistoryReader } from "./thread-history-C2VKjCpF.mjs";
import { t as createCodexHistoryTailReader } from "./transcript-history-projection-CoJz5qhJ.mjs";
// extensions/codex/src/app-server/thread-supervision-history.ts
var thread_supervision_history_exports = /* @__PURE__ */ __exportAll({ readCodexSupervisionHistory: () => readCodexSupervisionHistory });
async function readCodexSupervisionHistory(source, threadId, purpose) {
	const read = async (includeTurns) => {
		const thread = await source.readThread(threadId, includeTurns);
		if (thread?.id !== threadId) throw new Error("Codex app-server returned a different thread than requested");
		return thread;
	};
	const thread = await read(false);
	const requiresIdle = purpose === "continue" || typeof purpose === "object" && purpose.throughTurnId === null;
	if (requiresIdle && thread.status?.type === "active") return { thread };
	if (thread.historyMode !== "paginated") return { thread: thread.turns?.length ? thread : await read(true) };
	const { turnPages, itemPages } = createHistoryReader(source, threadId);
	const turns = [];
	const readTurn = createCodexHistoryTailReader(thread);
	let importing = false;
	let latestUserMessageCount;
	const result = async () => {
		const current = requiresIdle ? await read(false) : thread;
		if (requiresIdle && !turns.length && current.status?.type !== "active") {
			for await (const { data: page } of turnPages()) if (page.length) {
				if (typeof purpose === "object") return {
					thread: {
						...current,
						turns: page
					},
					latestUserMessageCount
				};
				throw new Error("Codex source changed during the history read. Retry Continue.");
			}
		}
		return {
			thread: {
				...current,
				turns: turns.toReversed()
			},
			latestUserMessageCount
		};
	};
	for await (const { data: page } of turnPages()) for (const turn of page) {
		if (typeof purpose === "object" && !importing) {
			if (purpose.throughTurnId === null) return { thread: {
				...thread,
				turns: [turn]
			} };
			if (turn.id !== purpose.throughTurnId) continue;
			importing = true;
		}
		if (!importing && purpose === "continue") {
			importing = turn.status === "completed" || turn.status === "failed" || turn.status === "interrupted";
			if (!importing && turns.length) continue;
		}
		const baseline = typeof purpose === "string" && !turns.length;
		const { selected, userMessageCount, more } = await readTurn(turn, itemPages(turn.id), {
			importing,
			baseline
		});
		if (baseline) latestUserMessageCount = userMessageCount;
		turns.push(selected);
		if (purpose === "baseline" || !more) return result();
	}
	return result();
}
export { thread_supervision_history_exports as n, readCodexSupervisionHistory as t };
