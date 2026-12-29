import { n as resolveLocalTablePath } from "./lancedb-custody-DF-FS2RU.mjs";
import { i as hasAgentScopeColumn, s as quoteLanceSqlString } from "./lancedb-schema-Cn7oifJZ.mjs";
import path from "node:path";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
// extensions/memory-lancedb/memory-stats-reader.ts
const importPageSize = 4;
async function readPage(table, predicate, { cursor, directory }) {
	const rows = await table.query().where(cursor === void 0 ? predicate : `(${predicate}) AND id > ${quoteLanceSqlString(cursor)}`).select([
		"id",
		"text",
		"createdAt",
		"category"
	]).orderBy({
		columnName: "id",
		ascending: true
	}).limit(5).toArray();
	const metadata = rows.slice(0, importPageSize).map(({ id, text, createdAt, category }, index) => {
		if (typeof text !== "string") throw new Error("Invalid saved memory text");
		writeFileSync(path.join(directory, String(index)), text, {
			flag: "wx",
			mode: 384
		});
		return {
			id,
			createdAt,
			category
		};
	});
	writeFileSync(path.join(directory, "page.json"), JSON.stringify(metadata), {
		flag: "wx",
		mode: 384
	});
	return {
		count: metadata.length,
		hasMore: rows.length > importPageSize
	};
}
async function runMemoryStatsReader(loadLanceDbModule) {
	const input = JSON.parse(readFileSync(0, "utf8"));
	let db;
	let table;
	const result = !input.page ? { count: 0 } : { page: {
		count: 0,
		hasMore: false
	} };
	try {
		const localPath = resolveLocalTablePath(input.dbPath);
		if (localPath === null || existsSync(localPath)) {
			db = await (await loadLanceDbModule()).connect(input.dbPath, { storageOptions: input.storageOptions });
			if ((await db.tableNames()).includes(input.tableName)) {
				table = await db.openTable(input.tableName);
				const schema = await table.schema();
				if (!hasAgentScopeColumn(schema)) result.legacy = true;
				else if (!input.page) result.count = await table.countRows(input.predicate);
				else result.page = await readPage(table, input.predicate, input.page);
			}
		}
	} catch (error) {
		result.error = String(error);
	} finally {
		table?.close();
		db?.close();
	}
	process.stdout.write(JSON.stringify(result));
}
export { runMemoryStatsReader as t };
