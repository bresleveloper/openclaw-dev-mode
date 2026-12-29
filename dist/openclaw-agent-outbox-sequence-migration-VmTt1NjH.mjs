import{t as extractSqliteTableSchema}from"./sqlite-schema-sql-XrfUK8rp.mjs";import{o as getAdmittedSqliteSchemaFacts,v as captureSqliteSchemaFacts}from"./sqlite-schema-facts-CzrlifoX.mjs";import{a as tableExists,n as ensureColumn,o as tableHasColumn}from"./openclaw-state-db-schema-helpers-C9u0ZZnL.mjs";import{t as OPENCLAW_AGENT_SCHEMA_SQL}from"./openclaw-agent-schema-DHMhZgZg.mjs";import{n as AGENT_JSON_PREDICATE_COLUMNS,r as AGENT_JSON_PREDICATE_COLUMN_DECLARATIONS}from"./openclaw-agent-progress-card-schema-C-f9p9mY.mjs";
//!src/state/openclaw-agent-json-predicate-schema.ts
function migrateAgentJsonPredicatesInTransaction(e){ensureColumn(e,`session_nodes`,`session_started_at INTEGER`);ensureColumn(e,`session_nodes`,`has_optional_references INTEGER NOT NULL DEFAULT 0`);e.exec(`
    UPDATE session_nodes SET
      session_started_at = CASE WHEN json_valid(entry_json)
        THEN CAST(json_extract(entry_json, '$.sessionStartedAt') AS INTEGER) END,
      has_optional_references = CASE WHEN NOT json_valid(entry_json) OR instr(entry_json, char(0)) > 0 THEN 1
        WHEN json_type(entry_json, '$.previousSessionId') IS NOT NULL
          OR json_type(entry_json, '$.usageFamilySessionIds') IS NOT NULL
          OR json_type(entry_json, '$.compactionCheckpoints') IS NOT NULL THEN 1
        ELSE 0 END;
  `);if(tableExists(e,`context_engine_turn_outbox`)){ensureColumn(e,`context_engine_turn_outbox`,`payload_state TEXT`);e.exec(`
      UPDATE context_engine_turn_outbox SET payload_state = CASE
        WHEN json_valid(payload_json) THEN CASE
          WHEN json_type(payload_json, '$.state') = 'text'
          THEN json_extract(payload_json, '$.state') END END;
    `)}for(const t of AGENT_JSON_PREDICATE_COLUMNS.transcript_events)ensureColumn(e,`transcript_events`,`${t} ${AGENT_JSON_PREDICATE_COLUMN_DECLARATIONS[t]}`)}
//!src/state/openclaw-agent-outbox-sequence-migration.ts
function migrateOutboxEnqueueSequenceInTransaction(e){if(!tableExists(e,`context_engine_turn_outbox`)||tableHasColumn(e,`context_engine_turn_outbox`,`enqueue_sequence`))return null;const t=performance.now();const n=getAdmittedSqliteSchemaFacts(e)??captureSqliteSchemaFacts(e);const r=[...n.indexDefinitions.values(),...n.triggers.values()].filter(({table:e})=>e===`context_engine_turn_outbox`);const i=extractSqliteTableSchema(OPENCLAW_AGENT_SCHEMA_SQL,`context_engine_turn_outbox`);e.exec(`
    ${i.replace(`IF NOT EXISTS context_engine_turn_outbox`,`context_engine_turn_outbox_sequence_migration`)}
    INSERT INTO context_engine_turn_outbox_sequence_migration
      (enqueue_sequence, advancement_key, engine_id, owner_plugin_id, session_id,
       payload_json, payload_state, attempt_count, last_attempt_at, last_error, created_at)
    SELECT rowid, advancement_key, engine_id, owner_plugin_id, session_id,
       payload_json, payload_state, attempt_count, last_attempt_at, last_error, created_at
    FROM context_engine_turn_outbox;
    DROP TABLE context_engine_turn_outbox;
    ALTER TABLE context_engine_turn_outbox_sequence_migration RENAME TO context_engine_turn_outbox;
  `);for(const t of r)if(t.sql!==null)e.exec(t.sql);return performance.now()-t}export{migrateAgentJsonPredicatesInTransaction as n,migrateOutboxEnqueueSequenceInTransaction as t};