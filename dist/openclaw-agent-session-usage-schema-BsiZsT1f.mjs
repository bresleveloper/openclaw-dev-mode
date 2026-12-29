import{i as expressionBuilder}from"./table-parser-BiDFjgTO.mjs";import{i as executeSqliteQuerySync,m as sqliteStringSet,s as getNodeSqliteKysely,v as sql}from"./kysely-sync-D1tYowX1.mjs";import{t as engineIndexHint}from"./index-hint-CcseU1Jm.mjs";import{r as jsonArrayTextElement}from"./json-values-Ds85JTo7.mjs";import{n as isPostgresSqlConnection}from"./sql-connection-nx8lLUJM.mjs";import{o as getAdmittedSqliteSchemaFacts,y as readSqliteSchemaObjects}from"./sqlite-schema-facts-CzrlifoX.mjs";import{t as createSqliteSchemaEnsurer}from"./sqlite-schema-ensure-bXZviw8Y.mjs";import{a as tableExists,n as ensureColumn,o as tableHasColumn}from"./openclaw-state-db-schema-helpers-C9u0ZZnL.mjs";
//!src/state/openclaw-agent-session-usage-schema.ts
const SESSION_USAGE_TABLES=[`session_usage_sources`,`session_usage_quarters`,`session_usage_models`,`session_usage_tools`];function hasSessionUsageTables(e){return!isPostgresSqlConnection(e)&&SESSION_USAGE_TABLES.every(t=>tableExists(e,t))}const SESSION_NODE_USAGE_RESTRICTED_INDEX=`idx_agent_session_nodes_usage_restricted`;const SESSION_NODE_USAGE_RESTRICTED_KIND_SQL=`CASE WHEN json_valid(entry_json) AND json_type(entry_json, '$.incognito') = 'true' THEN 2 WHEN json_valid(entry_json) AND json_extract(entry_json, '$.visibility') = 'draft' THEN 1 END`;const SESSION_NODE_USAGE_RESTRICTED_KIND=sql.raw(SESSION_NODE_USAGE_RESTRICTED_KIND_SQL);function hasSessionUsageIndex(e,t){if(isPostgresSqlConnection(e))return false;const n=getAdmittedSqliteSchemaFacts(e);if(n)return n.indexes.has(t);return readSqliteSchemaObjects(e).some(e=>e.type===`index`&&e.name===t)}function sessionNodeUsageRestrictedQuery(e,t){return sql`SELECT session_key, (${SESSION_NODE_USAGE_RESTRICTED_KIND}) AS kind
    FROM session_nodes ${engineIndexHint(e,SESSION_NODE_USAGE_RESTRICTED_INDEX)}
    WHERE session_key IN ${sqliteStringSet(t)}
      AND (${SESSION_NODE_USAGE_RESTRICTED_KIND}) IS NOT NULL`}const SESSION_NODE_USAGE_FACT_FIELDS=[`sessionId`,`updatedAt`,`createdActor`,`delivery`,`modelProvider`,`providerOverride`,`model`,`usageFamilySessionIds`];const SESSION_NODE_USAGE_FACTS_SQL=`CASE WHEN json_valid(entry_json) AND json_type(entry_json, '$.sessionId') = 'text' AND json_type(entry_json, '$.updatedAt') IN ('integer', 'real') AND entry_json ->> '$.sessionId' = current_session_id AND entry_json ->> '$.updatedAt' = updated_at THEN json_array(${SESSION_NODE_USAGE_FACT_FIELDS.map(e=>`entry_json -> '$.${e}'`).join(`, `)}) END`;const SESSION_NODE_USAGE_FACTS=sql.raw(SESSION_NODE_USAGE_FACTS_SQL);function decodeSessionNodeUsageFacts(e){const t=JSON.parse(e);const n={};for(const[e,r]of SESSION_NODE_USAGE_FACT_FIELDS.entries())if(t[e]!==null)n[r]=t[e];return n}function sessionNodeUsageFactsQuery(e,t,n=false){const r=n?jsonArrayTextElement(e,expressionBuilder().ref(`facts`),SESSION_NODE_USAGE_FACT_FIELDS.indexOf(`sessionId`)):sql`current_session_id`;const i=n?sql`json_type(facts, ${`$[${SESSION_NODE_USAGE_FACT_FIELDS.indexOf(`usageFamilySessionIds`)}]`}) = 'array'`:sql`0`;const a=sqliteStringSet(t);const o=n?sql`history OR session_id IN ${a}`:sql`session_id IN ${a} AND facts IS NOT NULL`;return sql`SELECT session_key, ${r} AS session_id, facts, ${i} AS history
    FROM (SELECT session_key, ${n?sql``:sql`current_session_id,`} ${SESSION_NODE_USAGE_FACTS} AS facts FROM session_nodes)
    WHERE ${o}`}const SESSION_USAGE_TABLES_SQL=`
CREATE TABLE IF NOT EXISTS session_usage_sources (
  source_id INTEGER PRIMARY KEY,
  rollup_key TEXT NOT NULL UNIQUE,
  pricing_fingerprint TEXT NOT NULL,
  rollup_updated_at INTEGER NOT NULL,
  rollup_facts TEXT,
  facts_updated_at INTEGER,
  session_id TEXT,
  checkpoint_mtime_ms INTEGER,
  checkpoint_generation TEXT,
  timed INTEGER,
  scanned_at INTEGER,
  applied_seq INTEGER,
  agent_id TEXT,
  created_actor_type TEXT,
  created_actor_id TEXT,
  private INTEGER,
  family_key TEXT
) STRICT;

-- quarter_time -1 holds usage without timestamps.
CREATE TABLE IF NOT EXISTS session_usage_quarters (
  source_id INTEGER NOT NULL,
  quarter_time INTEGER NOT NULL,
  first_offset_ms INTEGER NOT NULL,
  last_offset_ms INTEGER NOT NULL,
  input REAL NOT NULL,
  output REAL NOT NULL,
  cache_read REAL NOT NULL,
  cache_write REAL NOT NULL,
  total_tokens REAL NOT NULL,
  total_cost REAL NOT NULL,
  input_cost REAL NOT NULL,
  output_cost REAL NOT NULL,
  cache_read_cost REAL NOT NULL,
  cache_write_cost REAL NOT NULL,
  missing_cost_entries INTEGER NOT NULL,
  cache_unmeasured_input REAL NOT NULL,
  messages_total INTEGER NOT NULL,
  messages_user INTEGER NOT NULL,
  messages_assistant INTEGER NOT NULL,
  tool_calls INTEGER NOT NULL,
  tool_results INTEGER NOT NULL,
  errors INTEGER NOT NULL,
  latency_count INTEGER NOT NULL,
  latency_sum REAL NOT NULL,
  latency_min REAL NOT NULL,
  latency_max REAL NOT NULL,
  latency_p95 REAL NOT NULL,
  timed_ms REAL NOT NULL,
  timed_tokens REAL NOT NULL,
  timed_cost REAL NOT NULL,
  PRIMARY KEY (source_id, quarter_time),
  FOREIGN KEY (source_id) REFERENCES session_usage_sources(source_id) ON DELETE CASCADE
) STRICT;

-- Range totals read this index alone: a report sums a time range without visiting the table.
CREATE INDEX IF NOT EXISTS session_usage_quarters_by_time ON session_usage_quarters (
  quarter_time, source_id, input, output, cache_read, cache_write, total_tokens, total_cost,
  input_cost, output_cost, cache_read_cost, cache_write_cost, missing_cost_entries,
  cache_unmeasured_input
);

-- Empty strings stand for a missing provider or model.
CREATE TABLE IF NOT EXISTS session_usage_models (
  source_id INTEGER NOT NULL,
  quarter_time INTEGER NOT NULL,
  provider TEXT NOT NULL,
  model TEXT NOT NULL,
  calls INTEGER NOT NULL,
  input REAL NOT NULL,
  output REAL NOT NULL,
  cache_read REAL NOT NULL,
  cache_write REAL NOT NULL,
  total_tokens REAL NOT NULL,
  total_cost REAL NOT NULL,
  input_cost REAL NOT NULL,
  output_cost REAL NOT NULL,
  cache_read_cost REAL NOT NULL,
  cache_write_cost REAL NOT NULL,
  missing_cost_entries INTEGER NOT NULL,
  cache_unmeasured_input REAL NOT NULL,
  PRIMARY KEY (source_id, quarter_time, provider, model),
  FOREIGN KEY (source_id, quarter_time)
    REFERENCES session_usage_quarters(source_id, quarter_time) ON DELETE CASCADE
) STRICT;

CREATE INDEX IF NOT EXISTS session_usage_models_by_time ON session_usage_models (
  quarter_time, source_id, provider, model, calls, input, output, cache_read, cache_write,
  total_tokens, total_cost, input_cost, output_cost, cache_read_cost, cache_write_cost,
  missing_cost_entries, cache_unmeasured_input
);

CREATE TABLE IF NOT EXISTS session_usage_tools (
  source_id INTEGER NOT NULL,
  quarter_time INTEGER NOT NULL,
  tool TEXT NOT NULL,
  calls INTEGER NOT NULL,
  PRIMARY KEY (source_id, quarter_time, tool),
  FOREIGN KEY (source_id, quarter_time)
    REFERENCES session_usage_quarters(source_id, quarter_time) ON DELETE CASCADE
) STRICT;

CREATE INDEX IF NOT EXISTS session_usage_tools_by_time ON session_usage_tools (
  quarter_time, source_id, tool, calls
);

-- The overview reads every session's usage facts from this index alone, never the entry.
CREATE INDEX IF NOT EXISTS session_nodes_usage_creator ON session_nodes (
  session_key, (${SESSION_NODE_USAGE_FACTS_SQL})
);

-- The overview checks draft/incognito visibility from this partial index alone, never reading entry_json.
CREATE INDEX IF NOT EXISTS ${SESSION_NODE_USAGE_RESTRICTED_INDEX} ON session_nodes (
  session_key,
  (${SESSION_NODE_USAGE_RESTRICTED_KIND_SQL})
) WHERE (${SESSION_NODE_USAGE_RESTRICTED_KIND_SQL}) IS NOT NULL;

-- The overview finds a range's session windows by transcript time from this index alone.
CREATE INDEX IF NOT EXISTS idx_agent_session_windows_transcript_updated_at ON session_windows (
  transcript_updated_at, session_id, session_key
);
`;const ensureNativeSessionUsageSchema=createSqliteSchemaEnsurer(()=>SESSION_USAGE_TABLES_SQL,{tables:SESSION_USAGE_TABLES,indexes:[`session_usage_quarters_by_time`,`session_usage_models_by_time`,`session_usage_tools_by_time`,`session_nodes_usage_creator`,SESSION_NODE_USAGE_RESTRICTED_INDEX,`idx_agent_session_windows_transcript_updated_at`]});const warmedStores=/* @__PURE__ */ new WeakSet;function readSessionUsageIndexInputs(e){if(isPostgresSqlConnection(e)||warmedStores.has(e))return;warmedStores.add(e);const t=new Set(readSqliteSchemaObjects(e).flatMap(e=>e.type===`index`?[e.name]:[]));const n=getNodeSqliteKysely(e);if(!t.has(`session_nodes_usage_creator`)){const t=sql`(SELECT count(${SESSION_NODE_USAGE_FACTS}) FROM session_nodes)`;executeSqliteQuerySync(e,n.selectFrom(t.as(`q`)).selectAll())}else if(!t.has(`idx_agent_session_nodes_usage_restricted`)){const t=sql`(SELECT count(${SESSION_NODE_USAGE_RESTRICTED_KIND}) FROM session_nodes)`;executeSqliteQuerySync(e,n.selectFrom(t.as(`q`)).selectAll())}if(!t.has(`idx_agent_session_windows_transcript_updated_at`))executeSqliteQuerySync(e,n.selectFrom(`session_windows`).select(e=>e.fn.count(`transcript_updated_at`).as(`n`)));const r=getNodeSqliteKysely(e);if(!t.has(`session_usage_models_by_time`)&&tableExists(e,`session_usage_models`))executeSqliteQuerySync(e,r.selectFrom(`session_usage_models`).select(e=>e.fn.count(`quarter_time`).as(`n`)));if(!t.has(`session_usage_tools_by_time`)&&tableExists(e,`session_usage_tools`))executeSqliteQuerySync(e,r.selectFrom(`session_usage_tools`).select(e=>e.fn.count(`quarter_time`).as(`n`)))}const SESSION_USAGE_SOURCE_FACT_COLUMNS=[`facts_updated_at INTEGER`,`session_id TEXT`,`checkpoint_mtime_ms INTEGER`,`checkpoint_generation TEXT`,`timed INTEGER`,`scanned_at INTEGER`,`applied_seq INTEGER`,`agent_id TEXT`,`created_actor_type TEXT`,`created_actor_id TEXT`,`private INTEGER`,`family_key TEXT`];function ensureSessionUsageTables(e){if(isPostgresSqlConnection(e))return false;ensureNativeSessionUsageSchema(e);ensureColumn(e,`session_usage_sources`,`rollup_facts TEXT`);let t=false;for(const n of SESSION_USAGE_SOURCE_FACT_COLUMNS)t=ensureColumn(e,`session_usage_sources`,n)||t;return{factsAdded:t}}function writeSessionUsageSourceFacts(e,t,n){if(isPostgresSqlConnection(e)||!tableHasColumn(e,`session_usage_sources`,`family_key`))return;const r=getNodeSqliteKysely(e);executeSqliteQuerySync(e,r.updateTable(`session_usage_sources`).set(n).where(`session_id`,`in`,e=>e.selectFrom(`session_windows`).select(`session_id`).where(`session_key`,`=`,t)))}export{ensureSessionUsageTables as a,readSessionUsageIndexInputs as c,writeSessionUsageSourceFacts as d,decodeSessionNodeUsageFacts as i,sessionNodeUsageFactsQuery as l,SESSION_NODE_USAGE_RESTRICTED_INDEX as n,hasSessionUsageIndex as o,SESSION_USAGE_TABLES as r,hasSessionUsageTables as s,SESSION_NODE_USAGE_FACT_FIELDS as t,sessionNodeUsageRestrictedQuery as u};