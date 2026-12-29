import{c as normalizeSqlWhitespace,t as extractSqliteTableSchema}from"./sqlite-schema-sql-XrfUK8rp.mjs";import{i as executeSqliteQuerySync,s as getNodeSqliteKysely}from"./kysely-sync-D1tYowX1.mjs";import{r as parseSqliteTableDefinition}from"./sqlite-schema-contract-assembly-CVU1vRyT.mjs";import{v as captureSqliteSchemaFacts}from"./sqlite-schema-facts-CzrlifoX.mjs";import{a as tableExists,n as ensureColumn}from"./openclaw-state-db-schema-helpers-C9u0ZZnL.mjs";import{a as replaceSqliteTableDefinition}from"./sqlite-schema-catalog-C6KMxYeQ.mjs";import{S as jsonType}from"./json-values-Ds85JTo7.mjs";import{t as OPENCLAW_AGENT_SCHEMA_SQL}from"./openclaw-agent-schema-DHMhZgZg.mjs";
//!src/state/openclaw-agent-active-event-facts-schema.ts
const AGENT_ACTIVE_EVENT_FACTS_SQL=extractSqliteTableSchema(OPENCLAW_AGENT_SCHEMA_SQL,`session_transcript_active_event_facts`);function withoutAgentActiveEventFacts(e){return e.replace(`${AGENT_ACTIVE_EVENT_FACTS_SQL}\n\n`,``)}const postgresObjects$2=/CREATE TABLE "session_transcript_active_event_facts" \([\s\S]*?\n\);|ALTER TABLE "session_transcript_active_event_facts"[^;]+;/gu;function withoutAgentPostgresActiveEventFacts(e){return e.replace(new RegExp(`(?:${postgresObjects$2.source})\\n\\n`,`gu`),``)}function agentActiveEventFactsPostgresMigration(e){const t=e.match(postgresObjects$2);if(t?.length!==2)throw new Error(`Active event facts table or foreign key is missing`);return t.join(`

`)}
//!src/state/openclaw-agent-cold-archive-chunks-schema.ts
const AGENT_COLD_ARCHIVE_CHUNKS_SQL=extractSqliteTableSchema(OPENCLAW_AGENT_SCHEMA_SQL,`session_transcript_cold_archive_chunks`);function withoutAgentColdArchiveChunks(e){return e.replace(`${AGENT_COLD_ARCHIVE_CHUNKS_SQL}\n\n`,``)}function withoutAgentPostgresColdArchiveChunks(e){return e.replace(/CREATE TABLE "session_transcript_cold_archive_chunks" \([\s\S]*?\n\);\n\n/gu,``).replace(/ALTER TABLE "session_transcript_cold_archive_chunks" [^\n]+\n\n/gu,``)}function agentColdArchiveChunksPostgresMigration(e){return(e.match(/CREATE TABLE "session_transcript_cold_archive_chunks" \([\s\S]*?\n\);|ALTER TABLE "session_transcript_cold_archive_chunks" [^\n]+/gu)??[]).join(`

`)}
//!src/state/openclaw-agent-cold-navigation-schema.ts
function withoutAgentColdNavigation(e){return e.replace(/\s+OR \(\s+event_json IS NULL AND event_zstd IS NULL\s+AND event_utf8_bytes IS NOT NULL\s+AND event_utf8_bytes BETWEEN 1 AND 4194304\s+AND navigation_json IS NOT NULL\s+\)/u,``)}function withoutAgentPostgresColdNavigation(e){return e.replace(` OR ("event_json" IS NULL AND "event_zstd" IS NULL AND "event_utf8_bytes" IS NOT NULL AND ("event_utf8_bytes" BETWEEN 1 AND 4194304) AND "navigation_json" IS NOT NULL)`,``)}function agentColdNavigationPostgresMigration(e){const t=e.match(/ {2}CHECK \([^\n]*"event_zstd" IS NOT NULL[^\n]+/u)?.[0];if(!t)throw new Error(`Cold navigation payload constraint is missing`);return`ALTER TABLE "transcript_events" DROP CONSTRAINT "transcript_events_check";
    ALTER TABLE "transcript_events" ADD CONSTRAINT "transcript_events_check" ${t.trim().replace(/,$/u,``)};`}function migrateAgentColdNavigationInTransaction(e){const t=`transcript_events`;const n=captureSqliteSchemaFacts(e).tableSql.get(t);if(!n)throw new Error(`Cold navigation migration requires the transcript table`);const r=extractSqliteTableSchema(OPENCLAW_AGENT_SCHEMA_SQL,t);const i=parseSqliteTableDefinition(r,t).constraints.find(e=>e.includes(`event_zstd IS NOT NULL`));if(!i)throw new Error(`Cold navigation payload constraint is missing`);const a=withoutAgentColdNavigation(i);const o=normalizeSqlWhitespace(n);if(o.includes(i))return;if(!o.includes(a))throw new Error(`Cold navigation migration cannot identify the prior payload constraint`);const s=o.replace(/^CREATE TABLE (?:IF NOT EXISTS )?(?:"transcript_events"|transcript_events)/u,`CREATE TABLE "transcript_events"`).replace(a,i);replaceSqliteTableDefinition(e,t,s)}
//!src/state/openclaw-agent-creation-operations-schema.ts
const SESSION_CREATION_OPERATIONS_TABLE=`session_creation_operations`;const AGENT_CREATION_OPERATIONS_SQL=extractSqliteTableSchema(OPENCLAW_AGENT_SCHEMA_SQL,SESSION_CREATION_OPERATIONS_TABLE,{endMarker:`ON session_creation_operations(expires_at);`});function withoutAgentCreationOperations(e){return e.replace(`${AGENT_CREATION_OPERATIONS_SQL}\n\n`,``)}const postgresObjects$1=/CREATE TABLE "session_creation_operations" \([\s\S]*?\n\);|CREATE INDEX "idx_agent_(?:session_creation_operations_expiry|session_input_completions_session_key|conversation_deliveries_source_session)"[^;]+;/gu;function withoutAgentPostgresCreationOperations(e){return e.replace(new RegExp(`(?:${postgresObjects$1.source})\\n\\n`,`gu`),``)}function agentCreationOperationsPostgresMigration(e){const t=e.match(postgresObjects$1);if(t?.length!==4)throw new Error(`Session creation receipt table or schema-40 index is missing`);return t.join(`

`)}
//!src/state/openclaw-agent-index-retirement-migration.ts
function withLegacyAgentIndexes(e){return e.replace(`CREATE INDEX IF NOT EXISTS idx_agent_session_nodes_label`,`CREATE INDEX IF NOT EXISTS idx_agent_session_nodes_last_interaction_at
  ON session_nodes(last_interaction_at DESC, session_key);

CREATE INDEX IF NOT EXISTS idx_agent_session_nodes_label`).replace(`CREATE TABLE IF NOT EXISTS board_tabs (`,`CREATE INDEX IF NOT EXISTS idx_agent_session_reactions_message
  ON session_reactions(session_key, session_id, message_id);

CREATE TABLE IF NOT EXISTS board_tabs (`)}function withLegacyAgentPostgresIndexes(e){return`${e}
    ALTER FUNCTION openclaw_transcript_navigation_check(text)
      CALLED ON NULL INPUT RESET search_path;
    CREATE INDEX "idx_agent_session_nodes_last_interaction_at"
      ON "session_nodes" (("last_interaction_at") DESC NULLS LAST,
        ("session_key") ASC NULLS FIRST);
    CREATE INDEX "idx_agent_session_reactions_message"
      ON "session_reactions" (("session_key") ASC NULLS FIRST,
        ("session_id") ASC NULLS FIRST, ("message_id") ASC NULLS FIRST);
  `}const AGENT_INDEX_RETIREMENT_SQL=`
  DROP INDEX IF EXISTS idx_agent_session_nodes_last_interaction_at;
  DROP INDEX IF EXISTS idx_agent_session_reactions_message;
`;
//!src/state/openclaw-agent-member-access-schema.ts
const memberAccessColumn=`access TEXT CHECK (access IS NULL OR access IN ('read', 'suggest', 'send'))`;function withoutAgentMemberAccess(e){return e.replace(`  ${memberAccessColumn},\n`,``)}function withoutAgentPostgresMemberAccess(e){return e.replace(/(CREATE TABLE "session_members" \()[\s\S]*?\n\);/u,e=>e.replace(`  "access" text COLLATE "C",
`,``).replace(`,\n  CHECK ("access" IS NULL OR ("access" IN ('read', 'suggest', 'send')))`,``))}function migrateAgentMemberAccessInTransaction(e){ensureColumn(e,`session_members`,memberAccessColumn)}const AGENT_MEMBER_ACCESS_POSTGRES_MIGRATION_SQL=`ALTER TABLE session_members ADD COLUMN ${memberAccessColumn.replace(`TEXT`,`TEXT COLLATE "C"`)};`;
//!src/state/openclaw-agent-memory-revision-migration.ts
const revisionTables=[`memory_index_sources`,`memory_index_chunks`];const revisionEvents=[`insert`,`update`,`delete`];const LEGACY_MEMORY_REVISION_SQLITE_TRIGGERS=revisionTables.flatMap(e=>revisionEvents.map(t=>({name:`${e}_revision_after_${t}`,table:e,sql:`CREATE TRIGGER IF NOT EXISTS ${e}_revision_after_${t}
AFTER ${t.toUpperCase()} ON ${e}
BEGIN
  UPDATE memory_index_state SET revision = revision + 1 WHERE id = 1;
END;`})));const LEGACY_MEMORY_REVISION_TRIGGER_NAMES=LEGACY_MEMORY_REVISION_SQLITE_TRIGGERS.map(e=>e.name);function withLegacyAgentMemoryRevisionTriggers(e){const t=LEGACY_MEMORY_REVISION_SQLITE_TRIGGERS.map(e=>e.sql).join(`

`);return e.replace(`CREATE INDEX IF NOT EXISTS idx_memory_embedding_cache_updated_at`,`${t}\n\nCREATE INDEX IF NOT EXISTS idx_memory_embedding_cache_updated_at`)}function withLegacyAgentPostgresMemoryRevisionTriggers(e){return`${e}\n${revisionTables.map(e=>`CREATE FUNCTION "openclaw_${e}_trigger"() RETURNS trigger LANGUAGE plpgsql SET search_path FROM CURRENT AS $trigger$
BEGIN
  UPDATE memory_index_state SET revision = revision + 1 WHERE id = 1;
  RETURN NULL;
END;
$trigger$;
${revisionEvents.map(t=>`CREATE TRIGGER "${e}_revision_after_${t}" AFTER ${t.toUpperCase()} ON "${e}" FOR EACH ROW EXECUTE FUNCTION "openclaw_${e}_trigger"();`).join(`
`)}`).join(`

`)}`}const AGENT_MEMORY_REVISION_SQL=revisionTables.flatMap(e=>revisionEvents.map(t=>`DROP TRIGGER IF EXISTS ${e}_revision_after_${t};`)).join(`
`);const AGENT_MEMORY_REVISION_POSTGRES_SQL=revisionTables.map(e=>`${revisionEvents.map(t=>`DROP TRIGGER IF EXISTS ${e}_revision_after_${t} ON ${e};`).join(`
`)}
DROP FUNCTION IF EXISTS openclaw_${e}_trigger();`).join(`
`);
//!src/state/openclaw-agent-pending-input-endings-schema.ts
function withoutAgentPendingInputEndings(e){return e.replace(`  end_cause TEXT,
`,``).replace(`  origin_source_json TEXT,
`,``)}function withoutAgentPostgresPendingInputEndings(e){return e.replace(`  "end_cause" text COLLATE "C",
`,``).replace(`  "origin_source_json" text COLLATE "C",
`,``)}function migrateAgentPendingInputEndingsInTransaction(e){if(!tableExists(e,`session_pending_inputs`))return;ensureColumn(e,`session_pending_inputs`,`end_cause TEXT`);ensureColumn(e,`session_pending_inputs`,`origin_source_json TEXT`);const t=getNodeSqliteKysely(e);executeSqliteQuerySync(e,t.updateTable(`session_pending_inputs`).set({end_cause:`user-stop`}).where(`state`,`=`,`cancelled`).where(`end_cause`,`is`,null).where(t=>t.or([t(jsonType(e,t.ref(`message_json`),t.val(`$.__openclaw.pendingInputCancelledByUser`)),`=`,`true`),t(jsonType(e,t.ref(`message_json`),t.val(`$.display`)),`=`,`false`)])))}const AGENT_PENDING_INPUT_ENDINGS_POSTGRES_MIGRATION_SQL=`
DO $pending_input_endings$
BEGIN
  IF to_regclass('session_pending_inputs') IS NOT NULL THEN
    ALTER TABLE session_pending_inputs ADD COLUMN end_cause TEXT COLLATE "C";
    ALTER TABLE session_pending_inputs ADD COLUMN origin_source_json TEXT COLLATE "C";
    UPDATE session_pending_inputs SET end_cause = 'user-stop'
      WHERE state = 'cancelled' AND end_cause IS NULL AND (
        message_json::jsonb #> '{__openclaw,pendingInputCancelledByUser}' = 'true'::jsonb
        OR message_json::jsonb -> 'display' = 'false'::jsonb
      );
  END IF;
END
$pending_input_endings$;
`;
//!src/state/openclaw-agent-tool-usage-schema.ts
const AGENT_TOOL_USAGE_SQL=extractSqliteTableSchema(OPENCLAW_AGENT_SCHEMA_SQL,`agent_tool_usage`);function withoutAgentToolUsage(e){return e.replace(`${AGENT_TOOL_USAGE_SQL}\n\n`,``)}const postgresTable=/CREATE TABLE "agent_tool_usage" \([\s\S]*?\n\);/u;function withoutAgentPostgresToolUsage(e){return e.replace(new RegExp(`${postgresTable.source}\\n\\n`,`u`),``)}function agentToolUsagePostgresMigration(e){const t=e.match(postgresTable)?.[0];if(!t)throw new Error(`Agent tool usage table is missing`);return t}
//!src/state/openclaw-agent-trajectory-archive-schema.ts
const archiveStateSql=extractSqliteTableSchema(OPENCLAW_AGENT_SCHEMA_SQL,`trajectory_archive_state`);const AGENT_TRAJECTORY_ARCHIVE_SQL=extractSqliteTableSchema(OPENCLAW_AGENT_SCHEMA_SQL,`trajectory_archive_runs`,{endMarker:archiveStateSql});function withoutAgentTrajectoryArchive(e){return e.replace(`${AGENT_TRAJECTORY_ARCHIVE_SQL}\n\n`,``)}const postgresObjects=/CREATE TABLE "trajectory_archive_(?:runs|state)" \([\s\S]*?\n\);|(?:CREATE (?:UNIQUE )?INDEX "idx_agent_trajectory_archive_|ALTER TABLE "trajectory_archive_)[^;]+;/gu;function withoutAgentPostgresTrajectoryArchive(e){return e.replace(new RegExp(`(?:`+postgresObjects.source+`)\\n\\n`,`gu`),``)}function agentTrajectoryArchivePostgresMigration(e){const t=e.match(postgresObjects);if(t?.length!==6)throw new Error(`Trajectory archive schema is missing`);return t.join(`

`)}
//!src/state/openclaw-agent-trajectory-storage-migration.ts
function withoutTrajectoryPayloadColumns(e){return e.replace(`  event_utf8_bytes INTEGER,
  event_payload BLOB,
  event_codec TEXT,
`,``).replace(`COALESCE(event_utf8_bytes, octet_length(event_json))`,`octet_length(event_json)`)}function withLegacyAgentPostgresTrajectoryStorage(e){return e.replace(`  "event_utf8_bytes" bigint,
  "event_payload" bytea,
  "event_codec" text COLLATE "C",
`,``).replaceAll(`coalesce("event_utf8_bytes", octet_length("event_json"))`,`octet_length("event_json")`)}const AGENT_TRAJECTORY_STORAGE_POSTGRES_MIGRATION_SQL=`
  ALTER TABLE "trajectory_runtime_events" ADD COLUMN "event_utf8_bytes" bigint;
  ALTER TABLE "trajectory_runtime_events" ADD COLUMN "event_payload" bytea;
  ALTER TABLE "trajectory_runtime_events" ADD COLUMN "event_codec" text COLLATE "C";
  DROP INDEX "idx_agent_trajectory_runtime_run";
  CREATE INDEX "idx_agent_trajectory_runtime_run"
    ON "trajectory_runtime_events" (("session_id") ASC NULLS FIRST,
      ("run_id") ASC NULLS FIRST, ("created_at") ASC NULLS FIRST,
      (COALESCE("event_utf8_bytes", octet_length("event_json"))) ASC NULLS FIRST);
`;function migrateAgentTrajectoryStorageInTransaction(e){e.exec(`
    ALTER TABLE trajectory_runtime_events ADD COLUMN event_utf8_bytes INTEGER;
    ALTER TABLE trajectory_runtime_events ADD COLUMN event_payload BLOB;
    ALTER TABLE trajectory_runtime_events ADD COLUMN event_codec TEXT;
    DROP INDEX idx_agent_trajectory_runtime_run;
    CREATE INDEX idx_agent_trajectory_runtime_run
      ON trajectory_runtime_events(session_id, run_id, created_at,
        COALESCE(event_utf8_bytes, octet_length(event_json)));
  `)}export{AGENT_CREATION_OPERATIONS_SQL as A,agentColdArchiveChunksPostgresMigration as B,AGENT_MEMBER_ACCESS_POSTGRES_MIGRATION_SQL as C,AGENT_INDEX_RETIREMENT_SQL as D,withoutAgentPostgresMemberAccess as E,agentColdNavigationPostgresMigration as F,withoutAgentActiveEventFacts as G,withoutAgentPostgresColdArchiveChunks as H,migrateAgentColdNavigationInTransaction as I,withoutAgentPostgresActiveEventFacts as K,withoutAgentColdNavigation as L,agentCreationOperationsPostgresMigration as M,withoutAgentCreationOperations as N,withLegacyAgentIndexes as O,withoutAgentPostgresCreationOperations as P,withoutAgentPostgresColdNavigation as R,withLegacyAgentPostgresMemoryRevisionTriggers as S,withoutAgentMemberAccess as T,AGENT_ACTIVE_EVENT_FACTS_SQL as U,withoutAgentColdArchiveChunks as V,agentActiveEventFactsPostgresMigration as W,AGENT_MEMORY_REVISION_POSTGRES_SQL as _,AGENT_TRAJECTORY_ARCHIVE_SQL as a,LEGACY_MEMORY_REVISION_TRIGGER_NAMES as b,withoutAgentTrajectoryArchive as c,withoutAgentPostgresToolUsage as d,withoutAgentToolUsage as f,withoutAgentPostgresPendingInputEndings as g,withoutAgentPendingInputEndings as h,withoutTrajectoryPayloadColumns as i,SESSION_CREATION_OPERATIONS_TABLE as j,withLegacyAgentPostgresIndexes as k,AGENT_TOOL_USAGE_SQL as l,migrateAgentPendingInputEndingsInTransaction as m,migrateAgentTrajectoryStorageInTransaction as n,agentTrajectoryArchivePostgresMigration as o,AGENT_PENDING_INPUT_ENDINGS_POSTGRES_MIGRATION_SQL as p,withLegacyAgentPostgresTrajectoryStorage as r,withoutAgentPostgresTrajectoryArchive as s,AGENT_TRAJECTORY_STORAGE_POSTGRES_MIGRATION_SQL as t,agentToolUsagePostgresMigration as u,AGENT_MEMORY_REVISION_SQL as v,migrateAgentMemberAccessInTransaction as w,withLegacyAgentMemoryRevisionTriggers as x,LEGACY_MEMORY_REVISION_SQLITE_TRIGGERS as y,AGENT_COLD_ARCHIVE_CHUNKS_SQL as z};