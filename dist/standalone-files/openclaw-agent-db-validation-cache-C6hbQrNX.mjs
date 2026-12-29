import{i as e}from"./global-singleton-DIJgobpU.mjs";import{a as t,i as n}from"./record-coerce-DgkhvyQR.mjs";import"./sqlite-readonly-worker-BJMVMmZT.mjs";import"./worker-cpu-B4kBW9Ht.mjs";import{Q as r,ut as i}from"./sqlite-reader-lifecycle-BbLNMKq-.mjs";import{a}from"./path-BBjpP1f3.mjs";import{u as o}from"./openclaw-agent-db.paths-CIf5j1ht.mjs";import{_ as s,a as c,i as l,r as u,u as d}from"./kysely-sync-8cdZmIBE.mjs";import"./state-dir-BsiA7k16.mjs";import{c as ee}from"./openclaw-state-db-async-lifecycle-CFbHf6GY.mjs";import"./paths-Cv6ZmrIY.mjs";import{I as te}from"./openclaw-state-db-cache-D16IBzDF.mjs";import"./redact-DlGcQa8A.mjs";import{c as f,s as p}from"./openclaw-state-db-DP_NX0Ll.mjs";import{At as m,Bt as h,ct as g,lt as ne,pt as _,ut as v,zt as y}from"./sqlite-database-admission-B3rGhdfD.mjs";import"./sqlite-worker-operation-scope-CWjE9_JL.mjs";import"./worker-task-pool-CXtQLTGK.mjs";import"./sqlite-source-handle-Imbs4W8g.mjs";import{o as b,t as x}from"./sqlite-schema-sql-B_Mr45Rf.mjs";import"./agent-database-admission-6Ux6M2gH.mjs";import{s as S}from"./agent-scope-config-DcZiIUVP.mjs";import{t as C}from"./errors-D2lOJVZR.mjs";import"./sqlite-schema-facts-LQ_T2iIW.mjs";import{c as re,s as w}from"./sqlite-number-D7g0MQLX.mjs";import{I as ie,R as ae,i as oe,z as se}from"./openclaw-state-db-readonly-D9Kkht2T.mjs";import{D as ce,F as le,L as T,M as ue,h as de,i as fe,p as pe,s as E,u as D,v as O,w as k,x as A}from"./openclaw-agent-db-registry-listing-BIM4OQSZ.mjs";import{randomUUID as j}from"node:crypto";import{stat as M}from"node:fs/promises";import N from"node:path";import{serialize as P}from"node:v8";[{directory:`logs`,basename:`config-audit.jsonl`},{directory:`audit`,basename:`system-agent.jsonl`},{directory:`audit`,basename:`crestodian.jsonl`}].map(({directory:e,basename:t})=>{let n=t.replace(/[.*+?^${}()|[\]\\]/gu,`\\$&`);return{directory:e,pattern:RegExp(`^(?:${n}|\\.${n}\\.doctor-importing(?:\\.(?:[2-9]|[1-9][0-9]+))?|${n}\\.migrated(?:\\.(?:[2-9]|[1-9][0-9]+))?\\.raw(?:\\.doctor-scrub-(?:progress|restore|staging))?)$`,`u`)}});const F=/(?:^|\/)(?:[^/]+\.sqlite\.(?:generation-(?:lock|writer)|reindex-lock)\.sqlite|[^/]+\.sqlite\.(?:backup|memory-reindex|tmp)-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:-wal|-shm|-journal)?$/iu;function normalizePosix(e){return e&&N.posix.normalize(e.replaceAll(`\\`,`/`))}function isTransientSqliteBackupPath(e){let t=normalizePosix(e);return F.test(t)}function readLegacyMigrationReceiptFromDatabase(e,t){let n=l(e,c(e).selectFrom(`migration_sources`).select([`source_sha256`,`removed_source`,`report_json`]).where(`source_key`,`=`,t));return n?{sourceKey:t,sourceSha256:n.source_sha256,removedSource:n.removed_source===1,reportJson:n.report_json}:null}function parseHolds(e){return e.map(e=>{if(!n(e)||typeof e.agentId!=`string`||e.agentId!==o(e.agentId)||typeof e.path!=`string`||!e.path.trim())throw Error(`Invalid agent database hold in deletion journal reconstruction receipt.`);return{agentId:e.agentId,path:e.path}})}function readReport(e){let t=readLegacyMigrationReceiptFromDatabase(e.db,`agent-deletion-journal-reconstruction`);if(!t)return;let r=JSON.parse(t.reportJson);if(!n(r)||typeof r.description!=`string`||!Array.isArray(r.held))throw Error(`Invalid agent deletion journal reconstruction receipt.`);let i=parseHolds(r.held);if(r.missingJournal!==void 0&&!Array.isArray(r.missingJournal))throw Error(`Invalid missing-journal provenance in deletion journal reconstruction receipt.`);let a=Array.isArray(r.missingJournal)?parseHolds(r.missingJournal):r.description===`Reconstructed the missing agent deletion journal; held databases require explicit agent restore or delete.`?i:[];if(a.some(e=>!i.some(t=>t.agentId===e.agentId&&t.path===e.path)))throw Error(`Missing-journal provenance refers to an unheld agent database.`);return{...r,description:r.description,held:i,missingJournal:a}}function decodeHolds(e,t){return t.map(t=>({agentId:t.agentId,path:ee(e.path,t.path)})).filter(e=>!isTransientSqliteBackupPath(e.path))}function readAgentDeletionRecoveryHolds(e){return decodeHolds(e,readReport(e)?.held??[])}const I=[`template_package_refs`,`template_mcp_server_refs`,`template_cron_refs`];function readTemplateSecondaryReferenceTables(e,t){return I.filter(n=>w(e,n)?!!e.prepare(`SELECT 1 FROM ${n} WHERE agent_id = ? LIMIT 1`).get(t):!1)}function hasTemplateDeletionOwnership(e,t){let n=c(e.db);return[`template_installs`,`template_workspace_files`].some(r=>w(e.db,r)&&l(e.db,n.selectFrom(r).select(`agent_id`).where(`agent_id`,`=`,t).limit(1))!==void 0)||readTemplateSecondaryReferenceTables(e.db,t).length>0}function createSqliteCommitReceipt(e){return{version:1,operationId:j(),source:e.source,domain:e.domain,facts:new Map([...new Set(e.keys)].map(t=>[t,e.readFact(t)]))}}function hasSqliteCommitReceiptCoverage(e,t){if(!n(e)||e.version!==1||typeof e.operationId!=`string`||!e.operationId||e.domain!==t.domain||!n(e.source)||e.source.identity!==t.source.identity||e.source.incarnation!==t.source.incarnation||!(e.facts instanceof Map))return!1;let r=new Set(t.keys),i=e.facts;return i.size===r.size&&[...r].every(e=>{let t=i.get(e);return n(t)&&(t.kind===`absent`||t.kind===`unchanged`||t.kind===`unknown`||t.kind===`postimage`&&`value`in t)})}function readSqliteCommitReceipt(e,t){if(!n(e)||!n(e.source)||typeof e.source.identity!=`string`||typeof e.source.incarnation!=`string`||!(e.facts instanceof Map)||!hasSqliteCommitReceiptCoverage(e,{source:t.source??{identity:e.source.identity,incarnation:e.source.incarnation},domain:t.domain,keys:t.keys??[...e.facts.keys()]})||![...e.facts].every(([e,n])=>typeof e==`string`&&t.isFact(e,n)))throw Error(t.invalidReceiptMessage??`State domain commit receipt is invalid`);return e}const L=e(Symbol.for(`openclaw.stateDomainPublicationBatch`),()=>({current:void 0}));function createStateDomainPublication(e){let t=createKeyedStateDomainPublication({domain:e.domain,sourceIdentity:e.sourceIdentity,isFact:(t,n)=>n.kind===`absent`||n.kind===`postimage`&&e.isValue(n.value)&&e.keyOf(n.value)===t});return{...t,stagePostimages(n,r){t.stagePostimages(n,r.map(t=>[e.keyOf(t),t]))}}}function createKeyedStateDomainPublication(t){let r=e(Symbol.for(`openclaw.stateDomainPublication.${t.domain}`),()=>({sources:/* @__PURE__ */ new WeakMap,facts:/* @__PURE__ */ new Set,installingFacts:0})),sourceFor=e=>{let n=m(e),i=r.sources.get(n);return i||(i={identity:t.sourceIdentity?.(e)??te(e)?.key??Symbol(t.domain),incarnation:j()},r.sources.set(n,i)),i},receiptFor=(e,n)=>createSqliteCommitReceipt({source:sourceFor(e),domain:t.domain,keys:[...n.keys()],readFact:e=>n.get(e)}),install=e=>{let n=[];r.installingFacts++;try{y(r.facts,e,e=>n.push(e))}finally{r.installingFacts--}if(n.length)throw AggregateError(n,t.installFailureMessage??`State domain fact installation failed`)},publication=e=>{let t={kind:`committed`,receipt:e};return{installFacts:()=>install(t),invalidate(){t={kind:`unknown`,identity:e.source.identity},install(t)},notify(){}}},stage=(e,n)=>{if(t.mutationDuringInstallMessage&&r.installingFacts)throw Error(t.mutationDuringInstallMessage);if(!n.size)return;let i=r.capture;if(i&&m(i.db)===m(e)){let t=new Map([...n.keys()].map(e=>[e,i.facts.get(e)]));if(!v(e,{stage(){for(let[e,t]of n)i.facts.set(e,t)},commit(){},rollback(){for(let[e,n]of t)n?i.facts.set(e,n):i.facts.delete(e)}}))throw Error(`State domain capture requires its owning transaction`)}let a=publication(receiptFor(e,n));!ne(e,a)&&!e.isTransaction&&g(a)},readReceipt=(e,n=t.isFact)=>readSqliteCommitReceipt(e,{domain:t.domain,isFact:n,invalidReceiptMessage:t.invalidReceiptMessage});return{receipt:receiptFor,readReceipt,stageFacts:stage,stagePostimages(e,t){stage(e,new Map(t.map(([e,t])=>[e,{kind:`postimage`,value:structuredClone(t)}])))},stageDeletions(e,t){stage(e,new Map(t.map(e=>[e,{kind:`absent`}])))},capture(e,t){let n=r.capture,i=n&&m(n.db)===m(e)?n:{db:e,facts:/* @__PURE__ */ new Map};r.capture=i;try{return{result:t(),receipt:receiptFor(e,i.facts)}}finally{r.capture=n}},bound(e){return P(e).byteLength<=8388608?e:{kind:`unknown`,identity:e.source.identity}},subscribeFacts:e=>h(r.facts,e),begin(e,i=t.isFact){let a=j(),o=/* @__PURE__ */ new Set,s=!1,c=!1,l=!1,u=!1,d=h(r.facts,t=>{if(!s){if(t.kind===`committed`&&t.receipt.source.identity===e.identity)for(let e of t.receipt.facts.keys())o.add(e);else t.kind===`unknown`&&t.identity===e.identity&&(c=!0)}});try{e.publishPending!==!1&&install({kind:`pending`,identity:e.identity,operationId:a})}catch(t){d();try{install({kind:`settled`,identity:e.identity,operationId:a})}catch{}throw t}return{committed(r,a){try{if(e.assertCurrent(),u)throw Error(t.closedMessage??`State domain publication owner is closed`);if(n(r)&&r.kind===`unknown`&&r.identity===e.identity)install({kind:`unknown`,identity:e.identity});else{let n=readReceipt(r,i);if(n.source.identity!==e.identity)throw Error(t.changedOwnerMessage??`State domain commit receipt changed owner`);let a=publication({...n,facts:new Map([...n.facts].map(([e,t])=>[e,c||o.has(e)?{kind:`unknown`}:t]))}),l={...a,installFacts(){s=!0;try{a.installFacts()}finally{s=!1}}};L.current?L.current.push(l):g(l)}l=!0,a?.()}catch(t){throw install({kind:`unknown`,identity:e.identity}),t}finally{s=!1}},finish(t,n=!1){if(!u){u=!0,d();try{t&&(l||n)||install({kind:`unknown`,identity:e.identity})}finally{e.publishPending!==!1&&install({kind:`settled`,identity:e.identity,operationId:a})}}}}}}}createStateDomainPublication({domain:`agent-provenance`,keyOf:e=>e.agentId,isValue:e=>n(e)&&typeof e.agentId==`string`&&(e.createdVia===`operator`||e.createdVia===`agent`||e.createdVia===`template`)&&(e.creatorAgentId===null||typeof e.creatorAgentId==`string`)&&typeof e.createdAtMs==`number`}),createStateDomainPublication({domain:`agent-deletion-journal`,keyOf:e=>e.agentId,isValue:e=>n(e)&&typeof e.agentId==`string`&&typeof e.operationId==`string`&&typeof e.cleanupCompleted==`boolean`}),e(Symbol.for(`openclaw.agentDeletionJournalStatusLoads`),()=>/* @__PURE__ */ new Map);function parseAgentDeletionDatabasePaths(e){let n=JSON.parse(e);if(t(n))return n;throw Error(`Invalid agent deletion database path journal.`)}function readRetainedAgentDeletionsFromDatabase(e,t,n=`maintenance`,r){let i=[],a=!1,o;try{if(a=!w(e,`agent_deletion_journal`),!a){let t=d(),a=t.and([t(`cleanup_completed`,`=`,1),t(`delete_files`,`=`,0)]),s=n===`runtime`?a:t.or([a,t(`cleanup_completed`,`=`,0)]);i=u(e,c(e).selectFrom(`agent_deletion_journal`).select([`agent_id`,`cleanup_completed`]).select(re(e,`agent_deletion_journal`,`phase`)?`phase`:t.lit(null).as(`phase`)).select([t.case().when(s).then(t.ref(`agent_dir`)).else(null).end().as(`agent_dir`),t.case().when(s).then(t.ref(`database_paths_json`)).else(`[]`).end().as(`database_paths_json`)]).$if(!r,e=>e.where(s)).orderBy(`agent_id`,`asc`)).rows.flatMap(t=>{if(r?.push({agentId:t.agent_id,status:t.cleanup_completed===1?`complete`:`pending`}),t.agent_dir===null)return[];let i=[];try{i=parseAgentDeletionDatabasePaths(t.database_paths_json)}catch(e){n===`maintenance`&&(o??=C(e))}let a={agentId:t.agent_id,agentDir:t.agent_dir,databasePaths:[N.join(t.agent_dir,`openclaw-agent.sqlite`),...i],cleanupCompleted:t.cleanup_completed===1};return t.cleanup_completed===0&&t.phase==null&&hasTemplateDeletionOwnership({db:e},t.agent_id)&&(a.manualTemplateRemoval=!0),a})}}catch(e){if(_(e))throw e;o=C(e)}let s=[];try{w(e,`migration_sources`)&&(s=readAgentDeletionRecoveryHolds({db:e,path:t}))}catch(e){if(n===`maintenance`||_(e))throw e}return a&&s.length===0&&f(e)?{status:`empty`}:a||o!==void 0?{status:`unavailable`,cause:a?`missing`:`unreadable`,reason:a?`deletion journal missing`:`deletion journal unreadable: ${o}`,...i.length||s.length?{known:{entries:i,held:s}}:{}}:i.length||s.length?{status:`present`,entries:i,held:s}:{status:`empty`}}function readAgentDatabaseDeletionSnapshot(e,t=`maintenance`){return oe(({db:e,path:n})=>s(e,()=>({retainedDeletions:readRetainedAgentDeletionsFromDatabase(e,n,t),registeredAgentDatabases:fe(e,n,!1)}),{operationLabel:`agentDeletionJournal.snapshot`}),{env:e})}const R=`memory_index_chunk_provenance`,z=`
  CREATE TABLE IF NOT EXISTS ${R} (
    chunk_id TEXT PRIMARY KEY,
    origin_class TEXT NOT NULL CHECK (origin_class IN ('owner', 'agent', 'untrusted', 'system')),
    session_kind TEXT NOT NULL CHECK (session_kind IN ('interactive', 'cron', 'heartbeat', 'subagent', 'unknown')),
    observed_at INTEGER NOT NULL,
    supersedes_key TEXT,
    FOREIGN KEY (chunk_id) REFERENCES memory_index_chunks(id) ON DELETE CASCADE
  ) STRICT;
`;p(()=>z,{tables:[R]}),[`insert`,`update`,`delete`].map(e=>({name:`memory_index_chunks_revision_after_${e}`,sql:`CREATE TRIGGER IF NOT EXISTS memory_index_chunks_revision_after_${e}
    AFTER ${e.toUpperCase()} ON memory_index_chunks
    BEGIN UPDATE memory_index_state SET revision = revision + 1 WHERE id = 1; END;`}));const B=`context_engine_turn_outbox`;p(()=>x(T,B,{endMarker:`CREATE TABLE IF NOT EXISTS cache_entries (`,includeEndMarker:!1,errorMessage:`OpenClaw context-engine turn outbox schema markers are missing.`}),{tables:[B],indexes:[`idx_agent_context_engine_turn_outbox_engine`]});const V=`session_pending_inputs`,H=`session_input_completions`;p(()=>x(T,V,{endMarker:`ON session_pending_inputs(session_key, session_id, seq DESC);`,errorMessage:`OpenClaw pending-input schema marker is missing.`}),{tables:[V],indexes:[`idx_agent_session_pending_inputs_session`]}),p(()=>x(T,H,{endMarker:`ON session_input_completions(session_key);`,errorMessage:`OpenClaw input-completion schema marker is missing.`}),{tables:[H],indexes:[`idx_agent_session_input_completions_session_key`]});function sessionEntrySnapshotsSchemaSql(e){return x(e,`session_entry_snapshots`,{endMarker:`CREATE INDEX IF NOT EXISTS idx_agent_session_nodes_updated_at`,includeEndMarker:!1})}function withoutSessionEntrySnapshotsSchema(e){return e.includes(`CREATE TABLE IF NOT EXISTS session_entry_snapshots (`)?e.replace(`  snapshot_revision INTEGER NOT NULL DEFAULT 0,
`,``).replace(sessionEntrySnapshotsSchemaSql(e),``):e}const U=`session_transcript_archives`,W=`session_transcript_cold_cleanup_marks`;p(()=>x(T,U,{endMarker:`CREATE TABLE IF NOT EXISTS transcript_rewrite_watermarks (`,includeEndMarker:!1,errorMessage:`OpenClaw session transcript archive schema markers are missing.`}),{tables:[U,`session_transcript_cold_archives`],indexes:[`idx_agent_session_transcript_archives_pending`,`idx_agent_session_transcript_archives_retention`]}),p(()=>x(T,W,{endMarker:`CREATE TABLE IF NOT EXISTS trajectory_runtime_events (`,includeEndMarker:!1,errorMessage:`OpenClaw cold cleanup mark schema markers are missing.`}),{tables:[W]});function withoutAgentColdCleanupMarks(e){return e.replace(/CREATE TABLE IF NOT EXISTS session_transcript_cold_cleanup_marks \([\s\S]*?\n\) STRICT, WITHOUT ROWID;\n\n/u,``)}function withDeployedTranscriptFtsRowSchema(e){let t=x(e,`session_transcript_index_state`);return e.replace(t,t.replace(`  updated_at INTEGER NOT NULL,`,`  fts_row_count INTEGER,
  updated_at INTEGER NOT NULL,`)).replace(`CREATE VIRTUAL TABLE IF NOT EXISTS session_transcript_fts USING fts5(`,`CREATE TABLE IF NOT EXISTS session_transcript_fts_rows (
  session_id TEXT NOT NULL,
  fts_rowid INTEGER NOT NULL PRIMARY KEY
) STRICT;

CREATE INDEX IF NOT EXISTS idx_agent_transcript_fts_rows_session
  ON session_transcript_fts_rows(session_id);

CREATE VIRTUAL TABLE IF NOT EXISTS session_transcript_fts USING fts5(`)}const me={transcript_events:`CREATE TABLE IF NOT EXISTS transcript_events (
  session_id TEXT NOT NULL,
  seq INTEGER NOT NULL,
  event_json TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (session_id, seq),
  FOREIGN KEY (session_id) REFERENCES "session_windows"(session_id) ON DELETE CASCADE
) STRICT;`,memory_index_chunks:`CREATE TABLE IF NOT EXISTS memory_index_chunks (
  id TEXT PRIMARY KEY,
  path TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'memory',
  start_line INTEGER NOT NULL,
  end_line INTEGER NOT NULL,
  hash TEXT NOT NULL,
  model TEXT NOT NULL,
  text TEXT NOT NULL,
  embedding TEXT NOT NULL,
  updated_at INTEGER NOT NULL
) STRICT;`,memory_embedding_cache:`CREATE TABLE IF NOT EXISTS memory_embedding_cache (
  provider TEXT NOT NULL,
  model TEXT NOT NULL,
  provider_key TEXT NOT NULL,
  hash TEXT NOT NULL,
  embedding TEXT NOT NULL,
  dims INTEGER,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (provider, model, provider_key, hash)
) STRICT;`};function withoutAgentOptionalReferencesIndex(e){return e.replace(/\nCREATE INDEX IF NOT EXISTS idx_agent_session_nodes_optional_references\b[^;]*;\n/gu,``)}function withLegacyAgentStorageSchema(e,t=21){let n=withoutAgentColdCleanupMarks(withoutAgentOptionalReferencesIndex(withoutSessionEntrySnapshotsSchema(e)));for(let[e,t]of Object.entries(me))n=n.replace(x(n,e),t);return n.includes(`CREATE TABLE IF NOT EXISTS session_transcript_fts_rows (`)&&(n=n.replace(x(n,`session_transcript_fts_rows`,{endMarker:`INSERT OR IGNORE INTO memory_index_state`,includeEndMarker:!1}),``)),t===22?withDeployedTranscriptFtsRowSchema(n):n}const G=`
CREATE TRIGGER IF NOT EXISTS session_nodes_entry_valid_after_insert
AFTER INSERT ON session_nodes
BEGIN
  UPDATE session_nodes SET entry_valid = 0 WHERE session_key = NEW.session_key;
END;

CREATE TRIGGER IF NOT EXISTS session_nodes_entry_valid_after_entry_update
AFTER UPDATE OF entry_json ON session_nodes
BEGIN
  UPDATE session_nodes SET entry_valid = 0 WHERE session_key = NEW.session_key;
END;

CREATE TRIGGER IF NOT EXISTS session_nodes_entry_valid_after_identity_update
AFTER UPDATE OF current_session_id, updated_at ON session_nodes
BEGIN
  UPDATE session_nodes SET entry_valid = 0 WHERE session_key = NEW.session_key;
END;
`,K=`
-- Avoid trigger-local conflict clauses: SQLite inherits the outer writer's
-- conflict policy, including writers that predate this validation projection.
CREATE TRIGGER IF NOT EXISTS session_nodes_canonical_pending_after_insert
AFTER INSERT ON session_nodes
BEGIN
  INSERT INTO session_canonical_validation_pending (session_key)
  SELECT NEW.session_key
  WHERE NOT EXISTS (
    SELECT 1 FROM session_canonical_validation_pending WHERE session_key = NEW.session_key
  );
END;

CREATE TRIGGER IF NOT EXISTS session_nodes_canonical_pending_after_update
AFTER UPDATE OF session_key, current_session_id, entry_json, entry_valid,
  parent_session_key, spawned_by, fork_source_session_key ON session_nodes
WHEN OLD.session_key IS NOT NEW.session_key
  OR OLD.current_session_id IS NOT NEW.current_session_id
  OR OLD.entry_json IS NOT NEW.entry_json
  OR OLD.entry_valid IS NOT NEW.entry_valid
  OR OLD.parent_session_key IS NOT NEW.parent_session_key
  OR OLD.spawned_by IS NOT NEW.spawned_by
  OR OLD.fork_source_session_key IS NOT NEW.fork_source_session_key
BEGIN
  DELETE FROM session_canonical_validation_pending
  WHERE session_key = OLD.session_key AND OLD.session_key IS NOT NEW.session_key;
  INSERT INTO session_canonical_validation_pending (session_key)
  SELECT NEW.session_key
  WHERE NOT EXISTS (
    SELECT 1 FROM session_canonical_validation_pending WHERE session_key = NEW.session_key
  );
END;

CREATE TRIGGER IF NOT EXISTS session_nodes_canonical_pending_after_delete
AFTER DELETE ON session_nodes
BEGIN
  DELETE FROM session_canonical_validation_pending WHERE session_key = OLD.session_key;
END;

CREATE TRIGGER IF NOT EXISTS session_windows_canonical_pending_after_insert
AFTER INSERT ON session_windows
BEGIN
  INSERT INTO session_canonical_validation_pending (session_key)
  SELECT node.session_key FROM session_nodes AS node
  WHERE node.current_session_id = NEW.session_id
    AND NOT EXISTS (
      SELECT 1 FROM session_canonical_validation_pending AS pending
      WHERE pending.session_key = node.session_key
    );
END;

CREATE TRIGGER IF NOT EXISTS session_windows_canonical_pending_after_update
AFTER UPDATE OF session_id, session_key ON session_windows
WHEN OLD.session_id IS NOT NEW.session_id OR OLD.session_key IS NOT NEW.session_key
BEGIN
  INSERT INTO session_canonical_validation_pending (session_key)
  SELECT node.session_key FROM session_nodes AS node
  WHERE node.current_session_id IN (OLD.session_id, NEW.session_id)
    AND NOT EXISTS (
      SELECT 1 FROM session_canonical_validation_pending AS pending
      WHERE pending.session_key = node.session_key
    );
END;

CREATE TRIGGER IF NOT EXISTS session_windows_canonical_pending_after_delete
AFTER DELETE ON session_windows
BEGIN
  INSERT INTO session_canonical_validation_pending (session_key)
  SELECT node.session_key FROM session_nodes AS node
  WHERE node.current_session_id = OLD.session_id
    AND NOT EXISTS (
      SELECT 1 FROM session_canonical_validation_pending AS pending
      WHERE pending.session_key = node.session_key
    );
END;

CREATE TRIGGER IF NOT EXISTS session_key_contract_canonical_pending_after_insert
AFTER INSERT ON session_key_contract
BEGIN
  INSERT INTO session_canonical_validation_pending (session_key)
  SELECT node.session_key FROM session_nodes AS node
  WHERE NOT EXISTS (
    SELECT 1 FROM session_canonical_validation_pending AS pending
    WHERE pending.session_key = node.session_key
  );
END;

CREATE TRIGGER IF NOT EXISTS session_key_contract_canonical_pending_after_update
AFTER UPDATE OF main_key ON session_key_contract
WHEN OLD.main_key IS NOT NEW.main_key
BEGIN
  INSERT INTO session_canonical_validation_pending (session_key)
  SELECT node.session_key FROM session_nodes AS node
  WHERE NOT EXISTS (
    SELECT 1 FROM session_canonical_validation_pending AS pending
    WHERE pending.session_key = node.session_key
  );
END;

CREATE TRIGGER IF NOT EXISTS session_key_contract_canonical_pending_after_delete
AFTER DELETE ON session_key_contract
BEGIN
  INSERT INTO session_canonical_validation_pending (session_key)
  SELECT node.session_key FROM session_nodes AS node
  WHERE NOT EXISTS (
    SELECT 1 FROM session_canonical_validation_pending AS pending
    WHERE pending.session_key = node.session_key
  );
END;
`;function withLegacyCanonicalSessionValidationTriggers(e){return e.replace(`CREATE TABLE IF NOT EXISTS session_windows (`,`${G}\nCREATE TABLE IF NOT EXISTS session_windows (`).replace(`CREATE TABLE IF NOT EXISTS conversations (`,`${K}\nCREATE TABLE IF NOT EXISTS conversations (`)}Object.freeze([...`${G}\n${K}`.matchAll(/CREATE TRIGGER IF NOT EXISTS (\w+)/gu)].map(e=>e[1]));function canonicalSessionValidationSchemaSql(e=T){return x(e,`session_canonical_validation_pending`,{endMarker:`CREATE TABLE IF NOT EXISTS conversations (`,includeEndMarker:!1})}function withoutCanonicalSessionValidationSchema(e){return e.includes(`CREATE TABLE IF NOT EXISTS session_canonical_validation_pending (`)?e.replace(canonicalSessionValidationSchemaSql(e),``):e}const he={session_started_at:`INTEGER`,has_optional_references:`INTEGER NOT NULL DEFAULT 0`,payload_state:`TEXT`,navigation_type:`TEXT`,navigation_custom_type:`TEXT`,navigation_display:`INTEGER NOT NULL DEFAULT 0`,message_role:`TEXT`,navigation_last_type:`TEXT`,navigation_last_custom_type:`TEXT`,navigation_valid:`INTEGER NOT NULL DEFAULT 1`};function withoutAgentJsonPredicateColumns(e){let t=e;for(let[e,n]of Object.entries(he))t=t.replace(`  ${e} ${n},\n`,``);return t}function sessionParticipantsSchemaSql(){return x(T,ie,{endMarker:`CREATE TABLE IF NOT EXISTS session_key_contract (`,includeEndMarker:!1,errorMessage:`OpenClaw session participant schema markers are missing.`})}function withLegacySessionParticipantsSchema(e){return withoutCanonicalSessionValidationSchema(e).replace(sessionParticipantsSchemaSql().trim(),`CREATE TABLE IF NOT EXISTS session_participants (
  session_key TEXT NOT NULL,
  actor_type TEXT NOT NULL,
  actor_id TEXT NOT NULL,
  actor_source TEXT,
  contribution_count INTEGER,
  first_prompted_at INTEGER NOT NULL,
  last_prompted_at INTEGER NOT NULL,
  PRIMARY KEY (session_key, actor_type, actor_id),
  FOREIGN KEY (session_key) REFERENCES session_nodes(session_key) ON DELETE CASCADE
) STRICT;`)}function withoutOutboxEnqueueSequence(e){return e.replace(`  enqueue_sequence INTEGER PRIMARY KEY,
  advancement_key TEXT NOT NULL UNIQUE,`,`  advancement_key TEXT NOT NULL PRIMARY KEY,`)}function withLegacyAgentWriteLayout(e){return e.replace(/(CREATE TABLE IF NOT EXISTS memory_entry_origins \([\s\S]*?\n\) STRICT), WITHOUT ROWID;/u,`$1;`).replace(`ON session_windows(primary_conversation_id)`,`ON session_windows(primary_conversation_id, updated_at DESC, session_id)`).replace(`CREATE INDEX IF NOT EXISTS idx_agent_transcript_event_sequence`,`CREATE INDEX IF NOT EXISTS idx_agent_transcript_event_parent
  ON transcript_event_identities(session_id, parent_id)
  WHERE parent_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_agent_transcript_event_sequence`)}const ge=withoutAgentOptionalReferencesIndex(withoutAgentColdCleanupMarks(T)).replace(`,
  archive_undo_marker TEXT
`,`
`),_e=A(ge),ve=de(_e),ye=pe(ve),q=le(ye),be=ce(q).replace(/\nCREATE INDEX IF NOT EXISTS idx_agent_(?:session_input_completions_session_key|conversation_deliveries_source_session)\b[^;]*;\n/gu,``),xe=x(T,`board_tabs`,{endMarker:`CREATE TABLE IF NOT EXISTS session_progress_cards (`,includeEndMarker:!1,errorMessage:`OpenClaw agent board schema markers are missing from the canonical schema.`}),J=k(E(O(ue(D(be))))).replace(xe,``),Se=x(J,`session_progress_cards`,{endMarker:`CREATE TABLE IF NOT EXISTS heartbeat_outcomes (`,includeEndMarker:!1,errorMessage:`OpenClaw agent progress-card schema markers are missing.`}),Y=J.replace(Se,``),X=x(Y,`session_members`,{endMarker:`CREATE TABLE IF NOT EXISTS heartbeat_outcomes (`,includeEndMarker:!1,errorMessage:`OpenClaw agent session-sharing schema markers are missing.`}),Z=X.indexOf(`CREATE TABLE IF NOT EXISTS session_suggestions (`);if(Z===-1)throw Error(`OpenClaw agent session-suggestions schema marker is missing.`);X.slice(0,Z),X.slice(Z),withLegacySessionParticipantsSchema(withLegacyAgentStorageSchema(withLegacyCanonicalSessionValidationTriggers(withoutAgentJsonPredicateColumns(withoutOutboxEnqueueSequence(withLegacyAgentWriteLayout(Y.replace(X,``))))))),[...se.map(({columnName:e,tableName:t})=>`${t}.${e}`),...ae.map(({columnName:e,tableName:t})=>`${t}.${e}`)],e(Symbol.for(`openclaw.agentDatabaseSettledReadOpenFailures`),()=>/* @__PURE__ */ new WeakSet),e(Symbol.for(`openclaw.agentCanonicalValidationSchemas`),()=>/* @__PURE__ */ new WeakMap),b(x(T,`session_canonical_validation_pending`));const Ce=[`not revoked`,`a lease release without a confirmed close`,`a failed close`,`agent database disposal`,`a maintenance write`,`a refused open`,`registration without an admitted connection`,`agent database unregistration`,`a failed schema refresh`,`a successor receipt`,`agent removal`,`a validation cache reset`,`a reopen that must converge`,`a failed open`,`an open that retained its database`,`execution cleanup`,`execution retirement`,`a missing database file`,`a database file identity change`,`connection replacement`,`a refused admission handoff`,`a superseded alias`];function revokeAgentDatabaseValidation(e,t){Atomics.load(new Int32Array(e.valid),0)===1&&Atomics.store(new Int32Array(e.revokedBy),0,Ce.indexOf(t)),Atomics.store(new Int32Array(e.valid),0,0)}const Q=e(Symbol.for(`openclaw.agentDatabaseValidationObservations`),()=>/* @__PURE__ */ new Map);function createAgentValidationObservation(e,t){function releaseValidationObservation(e){Q.get(e)?.close()}function observeValidationPath(n,i){let a=Q.get(n);if(a)return i?a.revalidate():a.ready;let revalidate=async()=>{let i=e(n);if(i&&Atomics.load(new Int32Array(i.valid),0)===1)try{r(await M(n,{bigint:!0}),{key:`file:${i.identity}`,birthtime:i.birthtime})}catch{e(n)===i&&t(n,i.identity)}},o=S(N.dirname(n),(e,t)=>{(t!==`change`||e===void 0)&&(e===void 0||(process.platform===`win32`?e.toLowerCase()===N.basename(n).toLowerCase():e===N.basename(n)))&&revalidate()}),s=revalidate();return Q.set(n,{revalidate,ready:s,close(){o.close(),Q.delete(n)}}),s.finally(()=>{let e=Q.get(n);e?.ready===s&&delete e.ready})}return{observe:observeValidationPath,release:releaseValidationObservation}}const $=e(Symbol.for(`openclaw.agentDatabaseValidatedPaths`),()=>/* @__PURE__ */ new Map,()=>clearOpenClawAgentDatabaseValidationCache()),we=createAgentValidationObservation(e=>$.get(e)?.validation,(e,t)=>invalidatePathValidation(e,`a database file identity change`,t));e(Symbol.for(`openclaw.agentDatabaseValidationBindings`),()=>/* @__PURE__ */ new WeakMap);function invalidateOpenClawAgentDatabaseValidation(e,t,n){invalidatePathValidation(typeof e==`string`?i(e):e.canonicalPath,t,n)}function invalidatePathValidation(e,t,n=$.get(e)?.validation?.identity){let r=/* @__PURE__ */ new Set([e]);if(n)for(let[e,t]of $)t.validation?.identity===n&&r.add(e);for(let e of r){we.release(e);let n=$.get(e),r=n?.validation;r&&revokeAgentDatabaseValidation(r,t),$.set(e,{agentId:n?.agentId,validation:r,integrityVerified:!1,revoked:!0})}}function clearOpenClawAgentDatabaseValidationCache(e){let t=e===void 0?void 0:i(e);for(let e of $.keys())(t===void 0||a(t,e))&&(invalidateOpenClawAgentDatabaseValidation(e,`a validation cache reset`),$.delete(e))}export{readAgentDatabaseDeletionSnapshot as n,readRetainedAgentDeletionsFromDatabase as r,invalidateOpenClawAgentDatabaseValidation as t};