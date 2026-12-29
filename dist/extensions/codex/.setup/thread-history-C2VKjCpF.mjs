import { S as readControlCursor, d as boundedCatalogString, l as MAX_TRANSCRIPT_PAGE_BYTES } from "./session-catalog-parsing-DTPKwV3k.mjs";
import { r as isJsonObject } from "./protocol-CfYg6oj5.mjs";
import { x as isMissingCodexParentThreadError } from "./attempt-timeouts-O9-yu0Ej.mjs";
import { boundedJsonUtf8Bytes } from "openclaw/plugin-sdk/text-utility-runtime";
// extensions/codex/src/app-server/thread-history.ts
const PAGE_SIZE = 100;
const MAX_PAGES = 100;
const MAX_HISTORY_PAGE_READS = 300;
async function* pages(request) {
	const seen = /* @__PURE__ */ new Set();
	let cursor;
	for (let page = 0; page < MAX_PAGES; page++) {
		const { data, nextCursor } = await request(cursor);
		if (!Array.isArray(data) || data.length > PAGE_SIZE) throw new Error("Invalid Codex history page");
		cursor = readControlCursor(nextCursor, "history");
		if (cursor) {
			if (seen.has(cursor)) throw new Error("Invalid or repeated Codex history cursor");
			seen.add(cursor);
			if (data.length === 0) continue;
		}
		yield {
			data,
			hasMore: Boolean(cursor)
		};
		if (!cursor) return;
	}
	throw new Error("Codex history exceeded the page limit");
}
function clientHistorySource(client, options) {
	return {
		readThread: async (threadId, includeTurns = false) => (await client.request("thread/read", {
			threadId,
			includeTurns
		}, options())).thread,
		listTurnPage: (params) => client.request("thread/turns/list", params, options()),
		listItemPage: (params) => client.request("thread/items/list", params, options())
	};
}
function createHistoryReader(source, threadId) {
	let remaining = MAX_HISTORY_PAGE_READS;
	function consumePage() {
		if (remaining-- <= 0) throw new Error("Codex thread history exceeded the combined page limit");
	}
	async function* turnPages({ limit = PAGE_SIZE, allowMissingLatest = false } = {}) {
		const seen = /* @__PURE__ */ new Set();
		for await (const { data, hasMore } of pages((cursor) => {
			consumePage();
			return source.listTurnPage({
				threadId,
				itemsView: "notLoaded",
				sortDirection: "desc",
				limit,
				...cursor ? { cursor } : {}
			}).catch((error) => {
				if (!cursor && allowMissingLatest) return { data: [] };
				throw error;
			});
		})) {
			for (const turn of data) {
				if (!turn?.id || boundedCatalogString(turn.id, 256) !== turn.id || seen.has(turn.id) || turn.threadId != null && turn.threadId !== threadId) throw new Error("Invalid or repeated Codex history turn");
				seen.add(turn.id);
			}
			yield {
				data,
				hasMore
			};
		}
	}
	async function* itemRows(turnId) {
		const seen = /* @__PURE__ */ new Map();
		for await (const { data } of pages((cursor) => {
			consumePage();
			return source.listItemPage({
				threadId,
				...turnId ? { turnId } : {},
				sortDirection: "desc",
				limit: PAGE_SIZE,
				...cursor ? { cursor } : {}
			});
		})) {
			for (const row of data) {
				if (!row?.turnId || turnId !== void 0 && row.turnId !== turnId || !isJsonObject(row.item)) throw new Error("Invalid Codex turn item");
				const id = typeof row.item.id === "string" ? row.item.id.trim() : "";
				const ids = seen.get(row.turnId) ?? /* @__PURE__ */ new Set();
				if (!id || ids.has(id)) throw new Error("Invalid or repeated Codex turn item");
				ids.add(id);
				seen.set(row.turnId, ids);
			}
			yield data;
		}
	}
	async function* itemPages(turnId) {
		for await (const page of itemRows(turnId)) yield page.map((row) => row.item);
	}
	return {
		turnPages,
		itemPages,
		itemRows
	};
}
async function readCodexThreadForTool(threadId, includeTurns, source) {
	const read = async (withTurns) => {
		const response = await source.readThread(withTurns);
		if (response?.thread?.id !== threadId) throw new Error("Codex app-server returned a different thread than requested");
		return response;
	};
	const response = await read(false);
	if (!includeTurns) return response;
	if (response.thread.historyMode !== "paginated") return response.thread.turns?.length ? response : read(true);
	let remaining = MAX_TRANSCRIPT_PAGE_BYTES;
	function charge(value, comma = false) {
		if (comma) remaining--;
		const size = boundedJsonUtf8Bytes(value, remaining);
		if (!size.complete) throw new Error("Codex transcript exceeds the safe response size. Retry without include_turns for metadata.");
		remaining -= size.bytes;
	}
	const changed = () => /* @__PURE__ */ new Error("Codex history changed during the thread read. Please retry the read.");
	const { turnPages, itemRows } = createHistoryReader(source, threadId);
	const turns = /* @__PURE__ */ new Map();
	for await (const { data: page } of turnPages()) for (const turn of page) {
		const { metadata: _metadata, ...header } = turn;
		if (header.itemsView === "notLoaded") header.itemsView = "full";
		const entry = {
			...header,
			items: []
		};
		charge(entry, turns.size > 0);
		turns.set(turn.id, entry);
	}
	if (turns.size) for await (const page of itemRows()) for (const row of page) {
		const turn = turns.get(row.turnId);
		if (!turn) throw changed();
		charge(row.item, turn.items.length > 0);
		turn.items.push(row.item);
	}
	const newest = turns.values().next().value;
	const current = await read(false);
	const head = (await turnPages({ limit: 1 }).next()).value?.data[0];
	if (head?.id !== newest?.id || head?.status !== newest?.status || current.thread.historyMode !== response.thread.historyMode || current.thread.status?.type !== response.thread.status?.type || current.thread.updatedAt !== response.thread.updatedAt) throw changed();
	const history = [];
	const thread = {
		...current.thread,
		turns: history
	};
	charge(source.resultEnvelope?.(thread) ?? {
		...current,
		thread
	});
	for (const turn of turns.values()) {
		turn.items.reverse();
		history.push(turn);
	}
	history.reverse();
	return {
		...current,
		thread
	};
}
var CodexThreadHistory = class {
	constructor(client, threadId, isCurrent) {
		this.client = client;
		this.threadId = threadId;
		this.isCurrent = isCurrent;
		this.deadline = performance.now() + 3e4;
		this.reader = createHistoryReader(clientHistorySource(client, () => this.options()), threadId);
	}
	options() {
		if (this.isCurrent && !this.isCurrent()) throw new Error("Codex thread observation ended");
		const timeoutMs = Math.ceil(this.deadline - performance.now());
		if (timeoutMs <= 0) throw new Error("Codex thread history read timed out");
		return { timeoutMs };
	}
	async readThread(options = {}) {
		const read = (includeTurns) => this.client.request("thread/read", {
			threadId: this.threadId,
			includeTurns
		}, this.options());
		const verify = (thread) => {
			if (thread?.id !== this.threadId) throw new Error("Codex history returned a different thread");
			return thread;
		};
		const thread = verify((await read(false)).thread);
		if (options.metadataOnly?.(thread) || thread.historyMode === "paginated" || thread.turns?.length) return thread;
		return verify((await read(true).catch((error) => {
			if (!isMissingCodexParentThreadError(error)) {
				if (!options.onLegacyReadFailure) throw error;
				options.onLegacyReadFailure(error, thread);
			}
			return { thread };
		})).thread);
	}
	async turns(thread, ids, { needFirst, allowMissingLatest, activeTurnId } = {}) {
		if (thread.historyMode !== "paginated") return {
			turns: thread.turns ?? [],
			reachedStart: true
		};
		const missing = new Set(ids.filter((id) => id !== void 0));
		const turns = [];
		let reachedStart = false;
		const turnPages = this.reader.turnPages({ allowMissingLatest });
		for (let page = await turnPages.next(); !page.done; page = await turnPages.next()) {
			const { data, hasMore } = page.value;
			reachedStart = !hasMore;
			for (const turn of data) {
				turns.push(turn);
				missing.delete(turn.id);
			}
			const active = activeTurnId !== void 0 && turns[0]?.id === activeTurnId && turns[0].status === "inProgress";
			if (!needFirst && turns.length && (!missing.size || active)) break;
		}
		return {
			turns: turns.toReversed(),
			reachedStart,
			older: reachedStart ? void 0 : turnPages
		};
	}
	itemPages(turnId) {
		return this.reader.itemPages(turnId);
	}
};
export { readCodexThreadForTool as i, clientHistorySource as n, createHistoryReader as r, CodexThreadHistory as t };
