import { i as resolveStorageOptions, r as resolveMemoryDbPath } from "./.setup/config-BVL3v_87.mjs";
import { c as isRecallableMemoryText } from "./.setup/memory-policy-BQbzfggO.mjs";
import { n as readMemoryTable } from "./.setup/memory-stats-CUcEvXdf.mjs";
import { asOptionalRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
import path from "node:path";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { resolvePreferredOpenClawTmpDir } from "openclaw/plugin-sdk/temp-path";
// extensions/memory-lancedb/api.ts
async function readMemoryImportPage(params) {
	const pluginConfig = asOptionalRecord(params.config.plugins?.entries?.["memory-lancedb"]?.config);
	const directory = await mkdtemp(path.join(resolvePreferredOpenClawTmpDir(), "openclaw-memory-read-"));
	try {
		const result = await readMemoryTable({
			dbPath: resolveMemoryDbPath(pluginConfig?.dbPath, params.resolvePath, params.stateDir),
			storageOptions: resolveStorageOptions(params.config)
		}, params.agentId, {
			directory,
			cursor: params.cursor
		}, params.signal);
		if (result?.legacy === true) return { lanceDbStatus: "migration-required" };
		const page = asOptionalRecord(result?.page);
		if (!page || typeof page.hasMore !== "boolean" || typeof page.count !== "number") throw new Error("Invalid saved memory page.");
		const metadata = page.count === 0 ? [] : JSON.parse(await readFile(path.join(directory, "page.json"), "utf8"));
		if (!Array.isArray(metadata) || metadata.length !== page.count) throw new Error("Incomplete saved memory page.");
		if (params.cursor !== void 0 && !metadata.length) return { lanceDbStatus: "source-changed" };
		const entries = [];
		let lastId;
		for (const [index, entry] of metadata.entries()) {
			const { id, createdAt, category } = asOptionalRecord(entry) ?? {};
			if (typeof id !== "string" || !id || typeof createdAt !== "number" || typeof category !== "string") throw new Error("Invalid saved memory.");
			const text = await readFile(path.join(directory, String(index)), "utf8");
			lastId = id;
			if (isRecallableMemoryText(text)) entries.push({
				id,
				text,
				createdAt,
				category
			});
		}
		return {
			entries,
			...page.hasMore ? { nextCursor: lastId } : {}
		};
	} finally {
		await rm(directory, {
			recursive: true,
			force: true
		});
	}
}
export { readMemoryImportPage };
