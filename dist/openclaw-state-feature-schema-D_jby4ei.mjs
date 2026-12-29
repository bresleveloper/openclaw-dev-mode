import{t as extractSqliteTableSchema}from"./sqlite-schema-sql-XrfUK8rp.mjs";import{i as FIRST_USE_STATE_TABLES,o as LAZY_ADDITIVE_STATE_TABLES}from"./openclaw-state-db-contract-Bhr7rtKw.mjs";import{t as OPENCLAW_STATE_SCHEMA_SQL}from"./openclaw-state-schema-CvIIqCWb.mjs";
//!src/state/openclaw-state-feature-schema.ts
const featureLocalSql={local_workspace_projections:[extractSqliteTableSchema(OPENCLAW_STATE_SCHEMA_SQL,`local_workspace_projections`),extractSqliteTableSchema(OPENCLAW_STATE_SCHEMA_SQL,`local_workspace_manifest_nodes`),extractSqliteTableSchema(OPENCLAW_STATE_SCHEMA_SQL,`local_workspace_tree_packs`),extractSqliteTableSchema(OPENCLAW_STATE_SCHEMA_SQL,`local_workspace_source_path_sets`)].join(`
`),user_profiles:`
CREATE TABLE IF NOT EXISTS user_profiles (
  id TEXT NOT NULL PRIMARY KEY,
  display_name TEXT,
  primary_github_account_id INTEGER,
  avatar BLOB,
  avatar_mime TEXT,
  avatar_sha256 TEXT,
  merged_into TEXT,
  role TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
) STRICT;

CREATE TABLE IF NOT EXISTS user_profile_emails (
  email TEXT NOT NULL PRIMARY KEY,
  profile_id TEXT NOT NULL,
  binding_id TEXT,
  created_at INTEGER NOT NULL
) STRICT;

CREATE INDEX IF NOT EXISTS idx_user_profile_emails_profile_id
  ON user_profile_emails(profile_id);

${extractSqliteTableSchema(OPENCLAW_STATE_SCHEMA_SQL,`user_profile_identities`)}
`,operator_approval_standing_grants:`
CREATE TABLE IF NOT EXISTS operator_approval_standing_grants (
  grant_id TEXT NOT NULL PRIMARY KEY CHECK (length(grant_id) > 0),
  minted_by_approval_id TEXT NOT NULL
    REFERENCES operator_approvals(approval_id) ON DELETE CASCADE,
  agent_id TEXT NOT NULL CHECK (length(agent_id) > 0),
  cron_job_id TEXT NOT NULL CHECK (length(cron_job_id) > 0),
  job_config_revision TEXT NOT NULL CHECK (length(job_config_revision) > 0),
  operation_binding TEXT NOT NULL CHECK (length(operation_binding) > 0),
  created_at_ms INTEGER NOT NULL,
  expires_at_ms INTEGER CHECK (expires_at_ms IS NULL OR expires_at_ms >= created_at_ms),
  revoked_at_ms INTEGER,
  revoked_by TEXT,
  last_used_at_ms INTEGER,
  use_count INTEGER NOT NULL DEFAULT 0
) STRICT;

CREATE INDEX IF NOT EXISTS idx_operator_approval_standing_grants_binding
  ON operator_approval_standing_grants(agent_id, cron_job_id, operation_binding, created_at_ms DESC);

CREATE TABLE IF NOT EXISTS operator_approval_standing_grant_generations (
  grant_id TEXT NOT NULL PRIMARY KEY
    REFERENCES operator_approval_standing_grants(grant_id) ON DELETE CASCADE,
  job_definition_generation INTEGER NOT NULL CHECK (job_definition_generation >= 1)
) STRICT;
`,worker_environment_session_attachments:`
CREATE TABLE IF NOT EXISTS worker_environment_session_attachments (
  session_id TEXT PRIMARY KEY,
  session_key TEXT NOT NULL,
  agent_id TEXT NOT NULL,
  session_lifecycle_revision TEXT,
  environment_id TEXT NOT NULL UNIQUE,
  generation INTEGER NOT NULL CHECK (generation >= 1),
  created_at_ms INTEGER NOT NULL,
  last_used_at_ms INTEGER NOT NULL,
  closed_at_ms INTEGER,
  FOREIGN KEY (environment_id) REFERENCES worker_environments(environment_id) ON DELETE CASCADE
) STRICT;
CREATE INDEX IF NOT EXISTS worker_environment_session_attachments_session_key
ON worker_environment_session_attachments(agent_id, session_key);
`};function getOpenClawStateFeatureSchemaSql(e,t){if(t===void 0&&featureLocalSql[e])return featureLocalSql[e];if(e===`skill_library_entries`&&t===void 0)return extractSqliteTableSchema(OPENCLAW_STATE_SCHEMA_SQL,e,{endMarker:extractSqliteTableSchema(OPENCLAW_STATE_SCHEMA_SQL,`skill_library_uploads`),errorMessage:`Canonical skill library schema missing.`});return extractSqliteTableSchema(e===`user_profile_emails`?featureLocalSql.user_profiles:OPENCLAW_STATE_SCHEMA_SQL,e,t)}let declarations;function listOpenClawStateFeatureSchemas(){if(declarations)return declarations;const e={local_workspace_projections:[`local_workspace_projections`,`local_workspace_manifest_nodes`,`local_workspace_tree_packs`,`local_workspace_source_path_sets`],user_profiles:[`user_profiles`,`user_profile_emails`,`user_profile_identities`],skill_library_entries:[`skill_library_entries`,`skill_library_revisions`,`skill_library_events`,`skill_library_uploads`],operator_approval_standing_grants:[`operator_approval_standing_grants`,`operator_approval_standing_grant_generations`],worker_environment_session_attachments:[`worker_environment_session_attachments`]};const t=new Set(FIRST_USE_STATE_TABLES);const n=new Set(Object.values(e).flat());for(const t of LAZY_ADDITIVE_STATE_TABLES)if(!n.has(t))e[t]=[t];const r=new Map(Object.entries(e).flatMap(([e,t])=>t.map(t=>[t,e])));const i=[...OPENCLAW_STATE_SCHEMA_SQL.matchAll(/CREATE (?:UNIQUE )?INDEX IF NOT EXISTS (\w+)\s+ON (\w+)[\s\S]*?;/g)];declarations=Object.entries(e).map(([e,n])=>{const a=n.map(e=>getOpenClawStateFeatureSchemaSql(e));const o=i.filter(e=>n.includes(e[2]));const s=[...a,...o.map(e=>e[0])].join(`
`);const c=[...s.matchAll(/CREATE (?:UNIQUE )?INDEX IF NOT EXISTS (\w+)/g)].map(e=>e[1]);const l=[...new Set([...s.matchAll(/REFERENCES (\w+)/g)].map(e=>r.get(e[1])).filter(t=>t!==void 0&&t!==e))];const u=n.some(e=>t.has(e))||e===`worker_environment_session_attachments`?`first-use`:`version-additive`;return{id:e,tables:n,indexes:[...new Set(c)],dependencies:l,activation:u,sql:()=>s}});return declarations}export{listOpenClawStateFeatureSchemas as n,getOpenClawStateFeatureSchemaSql as t};