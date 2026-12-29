import { a as legacyMemorySchemaError, o as memoryAgentPredicate, r as MEMORY_TABLE_NAME } from "./lancedb-schema-Cn7oifJZ.mjs";
import { t as memoryStatsRuntimeEntrypoint } from "./memory-stats-entrypoint-C9mmwK31.mjs";
import { asOptionalRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
import { resolveRuntimeWorkerArgv, resolveRuntimeWorkerUrl, runUtf8CommandWithTimeout } from "openclaw/plugin-sdk/process-runtime";
// extensions/memory-lancedb/memory-stats.ts
async function readMemoryTable(source, agentId, page, signal) {
	const operation = page ? "import" : "statistics";
	const moduleUrl = resolveRuntimeWorkerUrl(memoryStatsRuntimeEntrypoint);
	const result = await runUtf8CommandWithTimeout([process.execPath, ...resolveRuntimeWorkerArgv(moduleUrl)], {
		input: JSON.stringify({
			...source,
			page,
			tableName: MEMORY_TABLE_NAME,
			predicate: memoryAgentPredicate(agentId)
		}),
		timeoutMs: 6e4,
		killProcessTree: true,
		requireProcessTreeExtinction: true,
		signal,
		maxOutputBytes: 65536
	});
	if (result.cleanup === "uncertain") throw new Error(`memory-lancedb: ${operation} reader stopped responding; process cleanup could not be confirmed. Check the local process before retrying.`);
	if (result.termination === "timeout") throw new Error(`memory-lancedb: ${operation} timed out after 60 seconds; the reader was stopped. Check database availability, then retry.`);
	if (result.code !== 0 || result.termination !== "exit") throw new Error(`memory-lancedb: ${operation} reader failed (${result.termination}, exit ${result.code}). ${result.stderr.trim()}`);
	const reply = asOptionalRecord(JSON.parse(result.stdout));
	if (typeof reply?.error === "string") throw new Error(`memory-lancedb: ${operation} failed: ${reply.error}`);
	return reply;
}
async function readMemoryStats(source, agentId) {
	const reply = await readMemoryTable(source, agentId);
	if (reply?.legacy === true) throw legacyMemorySchemaError();
	if (typeof reply?.count !== "number" || !Number.isSafeInteger(reply.count) || reply.count < 0) throw new Error("memory-lancedb: statistics reader returned an invalid count.");
	return reply.count;
}
export { readMemoryTable as n, readMemoryStats as t };
