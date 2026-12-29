import { t as loadLanceDbModule } from "./.setup/lancedb-runtime-DKKbJbIr.mjs";
import { t as runMemoryStatsReader } from "./.setup/memory-stats-reader-CbBW7cty.mjs";
// extensions/memory-lancedb/memory-stats.worker.ts
await runMemoryStatsReader(loadLanceDbModule);
export {};
