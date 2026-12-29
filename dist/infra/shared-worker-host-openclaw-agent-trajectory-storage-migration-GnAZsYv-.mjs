import{At as e,Nt as t,Tt as n}from"./shared-worker-host-node-compile-cache-D35qq0zA.mjs";import{E as r,Kt as i,T as a}from"./shared-worker-host-artifact-preserving-state-reads-DBP3rzz8.mjs";import{i as o,r as s}from"./shared-worker-host-sqlite-schema-contract-assembly-f5jrKwfO.mjs";import{a as c}from"./shared-worker-host-sqlite-schema-catalog-CdKucabk.mjs";import{i as l,o as u,s as d}from"./shared-worker-host-kysely-sync-BxPqjoJp.mjs";import{i as f,n as p,s as m}from"./shared-worker-host-openclaw-state-db-schema-helpers-Wz6aAF7A.mjs";import{t as h,x as g}from"./shared-worker-host-json-values-8HPCBY5L.mjs";import{t as _}from"./shared-worker-host-openclaw-agent-schema-DWGQ10Dw.mjs";e(),i();const v=n(_,`session_transcript_active_event_facts`);function withoutAgentActiveEventFacts(e){return e.replace(`${v}\n\n`,``)}const y=/CREATE TABLE "session_transcript_active_event_facts" \([\s\S]*?\n\);|ALTER TABLE "session_transcript_active_event_facts"[^;]+;/gu;function withoutAgentPostgresActiveEventFacts(e){return e.replace(RegExp(`(?:${y.source})\\n\\n`,`gu`),``)}function agentActiveEventFactsPostgresMigration(e){let t=e.match(y);if(t?.length!==2)throw Error(`Active event facts table or foreign key is missing`);return t.join(`

`)}e();const b=n(_,`session_transcript_cold_archive_chunks`);function withoutAgentColdArchiveChunks(e){return e.replace(`${b}\n\n`,``)}function withoutAgentPostgresColdArchiveChunks(e){return e.replace(/CREATE TABLE "session_transcript_cold_archive_chunks" \([\s\S]*?\n\);\n\n/gu,``).replace(/ALTER TABLE "session_transcript_cold_archive_chunks" [^\n]+\n\n/gu,``)}function agentColdArchiveChunksPostgresMigration(e){return(e.match(/CREATE TABLE "session_transcript_cold_archive_chunks" \([\s\S]*?\n\);|ALTER TABLE "session_transcript_cold_archive_chunks" [^\n]+/gu)??[]).join(`

`)}r(),s(),e();function withoutAgentColdNavigation(e){return e.replace(/\s+OR \(\s+event_json IS NULL AND event_zstd IS NULL\s+AND event_utf8_bytes IS NOT NULL\s+AND event_utf8_bytes BETWEEN 1 AND 4194304\s+AND navigation_json IS NOT NULL\s+\)/u,``)}function withoutAgentPostgresColdNavigation(e){return e.replace(` OR ("event_json" IS NULL AND "event_zstd" IS NULL AND "event_utf8_bytes" IS NOT NULL AND ("event_utf8_bytes" BETWEEN 1 AND 4194304) AND "navigation_json" IS NOT NULL)`,``)}function agentColdNavigationPostgresMigration(e){let t=e.match(/ {2}CHECK \([^\n]*"event_zstd" IS NOT NULL[^\n]+/u)?.[0];if(!t)throw Error(`Cold navigation payload constraint is missing`);return`ALTER TABLE "transcript_events" DROP CONSTRAINT "transcript_events_check";
    ALTER TABLE "transcript_events" ADD CONSTRAINT "transcript_events_check" ${t.trim().replace(/,$/u,``)};`}function migrateAgentColdNavigationInTransaction(e){let r=`transcript_events`,i=a(e).tableSql.get(r);if(!i)throw Error(`Cold navigation migration requires the transcript table`);let s=n(_,r),l=o(s,r).constraints.find(e=>e.includes(`event_zstd IS NOT NULL`));if(!l)throw Error(`Cold navigation payload constraint is missing`);let u=withoutAgentColdNavigation(l),d=t(i);if(d.includes(l))return;if(!d.includes(u))throw Error(`Cold navigation migration cannot identify the prior payload constraint`);let f=d.replace(/^CREATE TABLE (?:IF NOT EXISTS )?(?:"transcript_events"|transcript_events)/u,`CREATE TABLE "transcript_events"`).replace(u,l);c(e,r,f)}e();const x=`session_creation_operations`,S=n(_,x,{endMarker:`ON session_creation_operations(expires_at);`});function withoutAgentCreationOperations(e){return e.replace(`${S}\n\n`,``)}const C=/CREATE TABLE "session_creation_operations" \([\s\S]*?\n\);|CREATE INDEX "idx_agent_(?:session_creation_operations_expiry|session_input_completions_session_key|conversation_deliveries_source_session)"[^;]+;/gu;function withoutAgentPostgresCreationOperations(e){return e.replace(RegExp(`(?:${C.source})\\n\\n`,`gu`),``)}function agentCreationOperationsPostgresMigration(e){let t=e.match(C);if(t?.length!==4)throw Error(`Session creation receipt table or schema-40 index is missing`);return t.join(`

`)}function withLegacyAgentIndexes(e){return e.replace(`CREATE INDEX IF NOT EXISTS idx_agent_session_nodes_label`,`CREATE INDEX IF NOT EXISTS idx_agent_session_nodes_last_interaction_at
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
  `}const w=`
  DROP INDEX IF EXISTS idx_agent_session_nodes_last_interaction_at;
  DROP INDEX IF EXISTS idx_agent_session_reactions_message;
`;f(),i();const T=`access TEXT CHECK (access IS NULL OR access IN ('read', 'suggest', 'send'))`;function withoutAgentMemberAccess(e){return e.replace(`  ${T},\n`,``)}function withoutAgentPostgresMemberAccess(e){return e.replace(/(CREATE TABLE "session_members" \()[\s\S]*?\n\);/u,e=>e.replace(`  "access" text COLLATE "C",
`,``).replace(`,
  CHECK ("access" IS NULL OR ("access" IN ('read', 'suggest', 'send')))`,``))}function migrateAgentMemberAccessInTransaction(e){p(e,`session_members`,T)}const E=`ALTER TABLE session_members ADD COLUMN ${T.replace(`TEXT`,`TEXT COLLATE "C"`)};`,D=[`memory_index_sources`,`memory_index_chunks`],O=[`insert`,`update`,`delete`],k=D.flatMap(e=>O.map(t=>({name:`${e}_revision_after_${t}`,table:e,sql:`CREATE TRIGGER IF NOT EXISTS ${e}_revision_after_${t}
AFTER ${t.toUpperCase()} ON ${e}
BEGIN
  UPDATE memory_index_state SET revision = revision + 1 WHERE id = 1;
END;`})));k.map(e=>e.name);function withLegacyAgentMemoryRevisionTriggers(e){let t=k.map(e=>e.sql).join(`

`);return e.replace(`CREATE INDEX IF NOT EXISTS idx_memory_embedding_cache_updated_at`,`${t}\n\nCREATE INDEX IF NOT EXISTS idx_memory_embedding_cache_updated_at`)}function withLegacyAgentPostgresMemoryRevisionTriggers(e){return`${e}\n${D.map(e=>`CREATE FUNCTION "openclaw_${e}_trigger"() RETURNS trigger LANGUAGE plpgsql SET search_path FROM CURRENT AS $trigger$
BEGIN
  UPDATE memory_index_state SET revision = revision + 1 WHERE id = 1;
  RETURN NULL;
END;
$trigger$;
${O.map(t=>`CREATE TRIGGER "${e}_revision_after_${t}" AFTER ${t.toUpperCase()} ON "${e}" FOR EACH ROW EXECUTE FUNCTION "openclaw_${e}_trigger"();`).join(`
`)}`).join(`

`)}`}const A=D.flatMap(e=>O.map(t=>`DROP TRIGGER IF EXISTS ${e}_revision_after_${t};`)).join(`
`),j=D.map(e=>`${O.map(t=>`DROP TRIGGER IF EXISTS ${e}_revision_after_${t} ON ${e};`).join(`
`)}
DROP FUNCTION IF EXISTS openclaw_${e}_trigger();`).join(`
`);h(),d(),f(),i();function withoutAgentPendingInputEndings(e){return e.replace(`  end_cause TEXT,
`,``).replace(`  origin_source_json TEXT,
`,``)}function withoutAgentPostgresPendingInputEndings(e){return e.replace(`  "end_cause" text COLLATE "C",
`,``).replace(`  "origin_source_json" text COLLATE "C",
`,``)}function migrateAgentPendingInputEndingsInTransaction(e){if(!m(e,`session_pending_inputs`))return;p(e,`session_pending_inputs`,`end_cause TEXT`),p(e,`session_pending_inputs`,`origin_source_json TEXT`);let t=u(e);l(e,t.updateTable(`session_pending_inputs`).set({end_cause:`user-stop`}).where(`state`,`=`,`cancelled`).where(`end_cause`,`is`,null).where(t=>t.or([t(g(e,t.ref(`message_json`),t.val(`$.__openclaw.pendingInputCancelledByUser`)),`=`,`true`),t(g(e,t.ref(`message_json`),t.val(`$.display`)),`=`,`false`)])))}const M=`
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
`;e(),i();const N=n(_,`agent_tool_usage`);function withoutAgentToolUsage(e){return e.replace(`${N}\n\n`,``)}const P=/CREATE TABLE "agent_tool_usage" \([\s\S]*?\n\);/u;function withoutAgentPostgresToolUsage(e){return e.replace(RegExp(`${P.source}\\n\\n`,`u`),``)}function agentToolUsagePostgresMigration(e){let t=e.match(P)?.[0];if(!t)throw Error(`Agent tool usage table is missing`);return t}e();const F=n(_,`trajectory_archive_state`),I=n(_,`trajectory_archive_runs`,{endMarker:F});function withoutAgentTrajectoryArchive(e){return e.replace(`${I}\n\n`,``)}const L=/CREATE TABLE "trajectory_archive_(?:runs|state)" \([\s\S]*?\n\);|(?:CREATE (?:UNIQUE )?INDEX "idx_agent_trajectory_archive_|ALTER TABLE "trajectory_archive_)[^;]+;/gu;function withoutAgentPostgresTrajectoryArchive(e){return e.replace(RegExp(`(?:`+L.source+`)\\n\\n`,`gu`),``)}function agentTrajectoryArchivePostgresMigration(e){let t=e.match(L);if(t?.length!==6)throw Error(`Trajectory archive schema is missing`);return t.join(`

`)}function withoutTrajectoryPayloadColumns(e){return e.replace(`  event_utf8_bytes INTEGER,
  event_payload BLOB,
  event_codec TEXT,
`,``).replace(`COALESCE(event_utf8_bytes, octet_length(event_json))`,`octet_length(event_json)`)}function withLegacyAgentPostgresTrajectoryStorage(e){return e.replace(`  "event_utf8_bytes" bigint,
  "event_payload" bytea,
  "event_codec" text COLLATE "C",
`,``).replaceAll(`coalesce("event_utf8_bytes", octet_length("event_json"))`,`octet_length("event_json")`)}const R=`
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
  `)}export{agentCreationOperationsPostgresMigration as A,withoutAgentPostgresColdArchiveChunks as B,withoutAgentMemberAccess as C,withLegacyAgentPostgresIndexes as D,withLegacyAgentIndexes as E,withoutAgentColdNavigation as F,agentActiveEventFactsPostgresMigration as H,withoutAgentPostgresColdNavigation as I,b as L,withoutAgentPostgresCreationOperations as M,agentColdNavigationPostgresMigration as N,S as O,migrateAgentColdNavigationInTransaction as P,agentColdArchiveChunksPostgresMigration as R,migrateAgentMemberAccessInTransaction as S,w as T,withoutAgentActiveEventFacts as U,v as V,withoutAgentPostgresActiveEventFacts as W,j as _,I as a,withLegacyAgentPostgresMemoryRevisionTriggers as b,withoutAgentTrajectoryArchive as c,withoutAgentPostgresToolUsage as d,withoutAgentToolUsage as f,withoutAgentPostgresPendingInputEndings as g,withoutAgentPendingInputEndings as h,withoutTrajectoryPayloadColumns as i,withoutAgentCreationOperations as j,x as k,N as l,migrateAgentPendingInputEndingsInTransaction as m,migrateAgentTrajectoryStorageInTransaction as n,agentTrajectoryArchivePostgresMigration as o,M as p,withLegacyAgentPostgresTrajectoryStorage as r,withoutAgentPostgresTrajectoryArchive as s,R as t,agentToolUsagePostgresMigration as u,A as v,withoutAgentPostgresMemberAccess as w,E as x,withLegacyAgentMemoryRevisionTriggers as y,withoutAgentColdArchiveChunks as z};