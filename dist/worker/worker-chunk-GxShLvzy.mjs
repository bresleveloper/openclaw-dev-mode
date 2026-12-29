import{n as e}from"./worker-chunk-Du4wjDfF.mjs";import{_ as t,g as n}from"./worker-chunk--c3VrSv8.mjs";import{l as r,o as i,t as a}from"./worker-chunk-BBgD2dNe.mjs";import{i as o,o as s,s as c}from"./worker-chunk-B0T3GYqf.mjs";import{i as l,r as u}from"./worker-chunk-CqgY6MWk.mjs";import{a as d,n as f}from"./worker-chunk-DDMgiQsX.mjs";import{a as p,n as m,r as h}from"./worker-chunk-CsPdycMC.mjs";import{t as g,v as _}from"./worker-chunk-PFQhkoKH.mjs";import{n as v,t as y}from"./worker-chunk-BBeHATs3.mjs";function withoutAgentActiveEventFacts(e){return e.replace(`${b}\n\n`,``)}function withoutAgentPostgresActiveEventFacts(e){return e.replace(RegExp(`(?:${x.source})\\n\\n`,`gu`),``)}function agentActiveEventFactsPostgresMigration(e){let t=e.match(x);if(t?.length!==2)throw Error(`Active event facts table or foreign key is missing`);return t.join(`

`)}var b,x;function init_openclaw_agent_active_event_facts_schema(){return(init_openclaw_agent_active_event_facts_schema=e((()=>{i(),v(),b=a(y,`session_transcript_active_event_facts`),x=/CREATE TABLE "session_transcript_active_event_facts" \([\s\S]*?\n\);|ALTER TABLE "session_transcript_active_event_facts"[^;]+;/gu})))()}function withoutAgentColdArchiveChunks(e){return e.replace(`${S}\n\n`,``)}function withoutAgentPostgresColdArchiveChunks(e){return e.replace(/CREATE TABLE "session_transcript_cold_archive_chunks" \([\s\S]*?\n\);\n\n/gu,``).replace(/ALTER TABLE "session_transcript_cold_archive_chunks" [^\n]+\n\n/gu,``)}function agentColdArchiveChunksPostgresMigration(e){return(e.match(/CREATE TABLE "session_transcript_cold_archive_chunks" \([\s\S]*?\n\);|ALTER TABLE "session_transcript_cold_archive_chunks" [^\n]+/gu)??[]).join(`

`)}var S;function init_openclaw_agent_cold_archive_chunks_schema(){return(init_openclaw_agent_cold_archive_chunks_schema=e((()=>{i(),v(),S=a(y,`session_transcript_cold_archive_chunks`)})))()}function withoutAgentColdNavigation(e){return e.replace(/\s+OR \(\s+event_json IS NULL AND event_zstd IS NULL\s+AND event_utf8_bytes IS NOT NULL\s+AND event_utf8_bytes BETWEEN 1 AND 4194304\s+AND navigation_json IS NOT NULL\s+\)/u,``)}function withoutAgentPostgresColdNavigation(e){return e.replace(` OR ("event_json" IS NULL AND "event_zstd" IS NULL AND "event_utf8_bytes" IS NOT NULL AND ("event_utf8_bytes" BETWEEN 1 AND 4194304) AND "navigation_json" IS NOT NULL)`,``)}function agentColdNavigationPostgresMigration(e){let t=e.match(/ {2}CHECK \([^\n]*"event_zstd" IS NOT NULL[^\n]+/u)?.[0];if(!t)throw Error(`Cold navigation payload constraint is missing`);return`ALTER TABLE "transcript_events" DROP CONSTRAINT "transcript_events_check";
    ALTER TABLE "transcript_events" ADD CONSTRAINT "transcript_events_check" ${t.trim().replace(/,$/u,``)};`}function migrateAgentColdNavigationInTransaction(e){let t=`transcript_events`,i=n(e).tableSql.get(t);if(!i)throw Error(`Cold navigation migration requires the transcript table`);let o=a(y,t),s=l(o,t).constraints.find(e=>e.includes(`event_zstd IS NOT NULL`));if(!s)throw Error(`Cold navigation payload constraint is missing`);let c=withoutAgentColdNavigation(s),u=r(i);if(u.includes(s))return;if(!u.includes(c))throw Error(`Cold navigation migration cannot identify the prior payload constraint`);let f=u.replace(/^CREATE TABLE (?:IF NOT EXISTS )?(?:"transcript_events"|transcript_events)/u,`CREATE TABLE "transcript_events"`).replace(c,s);d(e,t,f)}function init_openclaw_agent_cold_navigation_schema(){return(init_openclaw_agent_cold_navigation_schema=e((()=>{t(),f(),u(),i(),v()})))()}function withoutAgentCreationOperations(e){return e.replace(`${w}\n\n`,``)}function withoutAgentPostgresCreationOperations(e){return e.replace(RegExp(`(?:${T.source})\\n\\n`,`gu`),``)}function agentCreationOperationsPostgresMigration(e){let t=e.match(T);if(t?.length!==4)throw Error(`Session creation receipt table or schema-40 index is missing`);return t.join(`

`)}var C,w,T;function init_openclaw_agent_creation_operations_schema(){return(init_openclaw_agent_creation_operations_schema=e((()=>{i(),v(),C=`session_creation_operations`,w=a(y,C,{endMarker:`ON session_creation_operations(expires_at);`}),T=/CREATE TABLE "session_creation_operations" \([\s\S]*?\n\);|CREATE INDEX "idx_agent_(?:session_creation_operations_expiry|session_input_completions_session_key|conversation_deliveries_source_session)"[^;]+;/gu})))()}function withLegacyAgentIndexes(e){return e.replace(`CREATE INDEX IF NOT EXISTS idx_agent_session_nodes_label`,`CREATE INDEX IF NOT EXISTS idx_agent_session_nodes_last_interaction_at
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
  `}var E;function init_openclaw_agent_index_retirement_migration(){return(init_openclaw_agent_index_retirement_migration=e((()=>{E=`
  DROP INDEX IF EXISTS idx_agent_session_nodes_last_interaction_at;
  DROP INDEX IF EXISTS idx_agent_session_reactions_message;
`})))()}function withoutAgentMemberAccess(e){return e.replace(`  ${D},\n`,``)}function withoutAgentPostgresMemberAccess(e){return e.replace(/(CREATE TABLE "session_members" \()[\s\S]*?\n\);/u,e=>e.replace(`  "access" text COLLATE "C",
`,``).replace(`,
  CHECK ("access" IS NULL OR ("access" IN ('read', 'suggest', 'send')))`,``))}function migrateAgentMemberAccessInTransaction(e){m(e,`session_members`,D)}var D,O;function init_openclaw_agent_member_access_schema(){return(init_openclaw_agent_member_access_schema=e((()=>{h(),D=`access TEXT CHECK (access IS NULL OR access IN ('read', 'suggest', 'send'))`,O=`ALTER TABLE session_members ADD COLUMN ${D.replace(`TEXT`,`TEXT COLLATE "C"`)};`})))()}function withLegacyAgentMemoryRevisionTriggers(e){let t=j.map(e=>e.sql).join(`

`);return e.replace(`CREATE INDEX IF NOT EXISTS idx_memory_embedding_cache_updated_at`,`${t}\n\nCREATE INDEX IF NOT EXISTS idx_memory_embedding_cache_updated_at`)}function withLegacyAgentPostgresMemoryRevisionTriggers(e){return`${e}\n${k.map(e=>`CREATE FUNCTION "openclaw_${e}_trigger"() RETURNS trigger LANGUAGE plpgsql SET search_path FROM CURRENT AS $trigger$
BEGIN
  UPDATE memory_index_state SET revision = revision + 1 WHERE id = 1;
  RETURN NULL;
END;
$trigger$;
${A.map(t=>`CREATE TRIGGER "${e}_revision_after_${t}" AFTER ${t.toUpperCase()} ON "${e}" FOR EACH ROW EXECUTE FUNCTION "openclaw_${e}_trigger"();`).join(`
`)}`).join(`

`)}`}var k,A,j,M,N;function init_openclaw_agent_memory_revision_migration(){return(init_openclaw_agent_memory_revision_migration=e((()=>{k=[`memory_index_sources`,`memory_index_chunks`],A=[`insert`,`update`,`delete`],j=k.flatMap(e=>A.map(t=>({name:`${e}_revision_after_${t}`,table:e,sql:`CREATE TRIGGER IF NOT EXISTS ${e}_revision_after_${t}
AFTER ${t.toUpperCase()} ON ${e}
BEGIN
  UPDATE memory_index_state SET revision = revision + 1 WHERE id = 1;
END;`}))),j.map(e=>e.name),M=k.flatMap(e=>A.map(t=>`DROP TRIGGER IF EXISTS ${e}_revision_after_${t};`)).join(`
`),N=k.map(e=>`${A.map(t=>`DROP TRIGGER IF EXISTS ${e}_revision_after_${t} ON ${e};`).join(`
`)}
DROP FUNCTION IF EXISTS openclaw_${e}_trigger();`).join(`
`)})))()}function withoutAgentPendingInputEndings(e){return e.replace(`  end_cause TEXT,
`,``).replace(`  origin_source_json TEXT,
`,``)}function withoutAgentPostgresPendingInputEndings(e){return e.replace(`  "end_cause" text COLLATE "C",
`,``).replace(`  "origin_source_json" text COLLATE "C",
`,``)}function migrateAgentPendingInputEndingsInTransaction(e){if(!p(e,`session_pending_inputs`))return;m(e,`session_pending_inputs`,`end_cause TEXT`),m(e,`session_pending_inputs`,`origin_source_json TEXT`);let t=s(e);o(e,t.updateTable(`session_pending_inputs`).set({end_cause:`user-stop`}).where(`state`,`=`,`cancelled`).where(`end_cause`,`is`,null).where(t=>t.or([t(_(e,t.ref(`message_json`),t.val(`$.__openclaw.pendingInputCancelledByUser`)),`=`,`true`),t(_(e,t.ref(`message_json`),t.val(`$.display`)),`=`,`false`)])))}var P;function init_openclaw_agent_pending_input_endings_schema(){return(init_openclaw_agent_pending_input_endings_schema=e((()=>{g(),c(),h(),P=`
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
`})))()}function withoutAgentToolUsage(e){return e.replace(`${F}\n\n`,``)}function withoutAgentPostgresToolUsage(e){return e.replace(RegExp(`${I.source}\\n\\n`,`u`),``)}function agentToolUsagePostgresMigration(e){let t=e.match(I)?.[0];if(!t)throw Error(`Agent tool usage table is missing`);return t}var F,I;function init_openclaw_agent_tool_usage_schema(){return(init_openclaw_agent_tool_usage_schema=e((()=>{i(),v(),F=a(y,`agent_tool_usage`),I=/CREATE TABLE "agent_tool_usage" \([\s\S]*?\n\);/u})))()}function withoutAgentTrajectoryArchive(e){return e.replace(`${R}\n\n`,``)}function withoutAgentPostgresTrajectoryArchive(e){return e.replace(RegExp(`(?:`+z.source+`)\\n\\n`,`gu`),``)}function agentTrajectoryArchivePostgresMigration(e){let t=e.match(z);if(t?.length!==6)throw Error(`Trajectory archive schema is missing`);return t.join(`

`)}var L,R,z;function init_openclaw_agent_trajectory_archive_schema(){return(init_openclaw_agent_trajectory_archive_schema=e((()=>{i(),v(),L=a(y,`trajectory_archive_state`),R=a(y,`trajectory_archive_runs`,{endMarker:L}),z=/CREATE TABLE "trajectory_archive_(?:runs|state)" \([\s\S]*?\n\);|(?:CREATE (?:UNIQUE )?INDEX "idx_agent_trajectory_archive_|ALTER TABLE "trajectory_archive_)[^;]+;/gu})))()}function withoutTrajectoryPayloadColumns(e){return e.replace(`  event_utf8_bytes INTEGER,
  event_payload BLOB,
  event_codec TEXT,
`,``).replace(`COALESCE(event_utf8_bytes, octet_length(event_json))`,`octet_length(event_json)`)}function withLegacyAgentPostgresTrajectoryStorage(e){return e.replace(`  "event_utf8_bytes" bigint,
  "event_payload" bytea,
  "event_codec" text COLLATE "C",
`,``).replaceAll(`coalesce("event_utf8_bytes", octet_length("event_json"))`,`octet_length("event_json")`)}function migrateAgentTrajectoryStorageInTransaction(e){e.exec(`
    ALTER TABLE trajectory_runtime_events ADD COLUMN event_utf8_bytes INTEGER;
    ALTER TABLE trajectory_runtime_events ADD COLUMN event_payload BLOB;
    ALTER TABLE trajectory_runtime_events ADD COLUMN event_codec TEXT;
    DROP INDEX idx_agent_trajectory_runtime_run;
    CREATE INDEX idx_agent_trajectory_runtime_run
      ON trajectory_runtime_events(session_id, run_id, created_at,
        COALESCE(event_utf8_bytes, octet_length(event_json)));
  `)}var B;function init_openclaw_agent_trajectory_storage_migration(){return(init_openclaw_agent_trajectory_storage_migration=e((()=>{B=`
  ALTER TABLE "trajectory_runtime_events" ADD COLUMN "event_utf8_bytes" bigint;
  ALTER TABLE "trajectory_runtime_events" ADD COLUMN "event_payload" bytea;
  ALTER TABLE "trajectory_runtime_events" ADD COLUMN "event_codec" text COLLATE "C";
  DROP INDEX "idx_agent_trajectory_runtime_run";
  CREATE INDEX "idx_agent_trajectory_runtime_run"
    ON "trajectory_runtime_events" (("session_id") ASC NULLS FIRST,
      ("run_id") ASC NULLS FIRST, ("created_at") ASC NULLS FIRST,
      (COALESCE("event_utf8_bytes", octet_length("event_json"))) ASC NULLS FIRST);
`})))()}export{init_openclaw_agent_active_event_facts_schema as $,withoutAgentPostgresMemberAccess as A,withoutAgentPostgresCreationOperations as B,init_openclaw_agent_memory_revision_migration as C,init_openclaw_agent_member_access_schema as D,O as E,w as F,withoutAgentPostgresColdNavigation as G,init_openclaw_agent_cold_navigation_schema as H,C as I,init_openclaw_agent_cold_archive_chunks_schema as J,S as K,agentCreationOperationsPostgresMigration as L,init_openclaw_agent_index_retirement_migration as M,withLegacyAgentIndexes as N,migrateAgentMemberAccessInTransaction as O,withLegacyAgentPostgresIndexes as P,agentActiveEventFactsPostgresMigration as Q,init_openclaw_agent_creation_operations_schema as R,M as S,withLegacyAgentPostgresMemoryRevisionTriggers as T,migrateAgentColdNavigationInTransaction as U,agentColdNavigationPostgresMigration as V,withoutAgentColdNavigation as W,withoutAgentPostgresColdArchiveChunks as X,withoutAgentColdArchiveChunks as Y,b as Z,init_openclaw_agent_pending_input_endings_schema as _,withoutTrajectoryPayloadColumns as a,withoutAgentPostgresPendingInputEndings as b,init_openclaw_agent_trajectory_archive_schema as c,F as d,withoutAgentActiveEventFacts as et,agentToolUsagePostgresMigration as f,P as g,withoutAgentToolUsage as h,withLegacyAgentPostgresTrajectoryStorage as i,E as j,withoutAgentMemberAccess as k,withoutAgentPostgresTrajectoryArchive as l,withoutAgentPostgresToolUsage as m,init_openclaw_agent_trajectory_storage_migration as n,R as o,init_openclaw_agent_tool_usage_schema as p,agentColdArchiveChunksPostgresMigration as q,migrateAgentTrajectoryStorageInTransaction as r,agentTrajectoryArchivePostgresMigration as s,B as t,withoutAgentPostgresActiveEventFacts as tt,withoutAgentTrajectoryArchive as u,migrateAgentPendingInputEndingsInTransaction as v,withLegacyAgentMemoryRevisionTriggers as w,N as x,withoutAgentPendingInputEndings as y,withoutAgentCreationOperations as z};