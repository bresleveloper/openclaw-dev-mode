import{n as migrateMemoryIndexSourcesIdentity,u as migrateMemoryIndexStorage}from"./memory-schema-D1uDge0r.mjs";import{a as setSqliteBusyTimeout}from"./sqlite-busy-timeout-hmf4OF_W.mjs";import{a as getOpenClawDatabaseMaintenanceScope}from"./openclaw-state-maintenance-context-Dti_LaMI.mjs";import{n as normalizeAgentId}from"./agent-id-BX7sh8pe.mjs";import{F as recordSqliteDatabaseIntegrity,T as readSqliteDatabaseIntegrityVerification,U as revokeSqliteDatabaseAdmissions}from"./sqlite-database-admission-BYMnbz2s.mjs";import{a as resolveSchemaMigrationIntegrityCheck,d as verifyAndRepairCanonicalSqliteIndexSteps,l as repairCanonicalSqliteIndexes}from"./openclaw-state-db-repair-pending-ZkBB_Nat.mjs";import{d as sqliteIntegrityCheckSteps,i as assertSqliteIntegrity,r as assertSqliteDatabaseHeader,u as runSqliteIntegrityOperationSync}from"./sqlite-integrity-BqB5eotL.mjs";import{b as readSqliteTextEncoding,d as invalidateSqliteSchemaFacts,f as isSqliteSchemaAdmissionCold,o as getAdmittedSqliteSchemaFacts,t as admitSqliteSchema}from"./sqlite-schema-facts-CzrlifoX.mjs";import{r as migrateSqliteSchemaToStrictInTransaction}from"./sqlite-strict-Jfv-lABC.mjs";import{a as runSqliteImmediateTransactionSync}from"./sqlite-transaction-fVk8LpeZ.mjs";import{o as readSqliteUserVersion}from"./sqlite-user-version-DkC2me3o.mjs";import{i as configureSqlitePreSchemaPragmas}from"./sqlite-wal-CnmhpN_B.mjs";import{t as createSubsystemLogger}from"./subsystem-BgD8UAsM.mjs";import"./session-key-DAfp-xN5.mjs";import{d as prepareAgentDeletionPathFence,h as assertAgentDeletionRecoveryAllowsMutation,n as assertAgentDeletionPathFence}from"./agent-deletion-journal-BIw7T_yg.mjs";import{l as OPENCLAW_SQLITE_BUSY_TIMEOUT_MS}from"./openclaw-state-db-contract-Bhr7rtKw.mjs";import{A as AGENT_CREATION_OPERATIONS_SQL,D as AGENT_INDEX_RETIREMENT_SQL,I as migrateAgentColdNavigationInTransaction,U as AGENT_ACTIVE_EVENT_FACTS_SQL,i as withoutTrajectoryPayloadColumns,l as AGENT_TOOL_USAGE_SQL,m as migrateAgentPendingInputEndingsInTransaction,n as migrateAgentTrajectoryStorageInTransaction,v as AGENT_MEMORY_REVISION_SQL,z as AGENT_COLD_ARCHIVE_CHUNKS_SQL}from"./openclaw-agent-trajectory-storage-migration-DauVwTYy.mjs";import{C as migrateConversationDeliveryTargetColumn,D as migrateSessionTranscriptGenerations,E as migrateSessionTranscriptActiveProjection,F as ensureOpenClawAgentBoardSchemaInTransaction,M as ensureLegacySessionEntryValidityTriggers,N as migrateCanonicalSessionWriterValidation,O as readSqliteTableColumns,P as seedCanonicalSessionValidationPending,T as migrateSessionCreatorNamespaces,_ as assertSupportedAgentMigrationSchemas,a as ensureSessionReactionsSchemaInTransaction,b as ensureSessionEntryValidityProjection,c as hasPendingMemoryChunkMetadataMigration,d as migrateRetiredAgentStateLeaseSchema,f as migratedSessionColumn,h as migrateSessionParticipantsSchema,i as ensureSessionKeyContractSchemaInTransaction,j as persistAgentSchemaMetadata,m as repairAndAssertOpenClawAgentV16Validity,n as assertOpenClawAgentCurrentRuntimeSchema,o as finishAgentSchemaMigration,p as repairAndAssertOpenClawAgentV14SchemaForMigration,r as assertOpenClawAgentSchemaContains,s as hasPendingCurrentVersionAgentDatabaseMigration,t as assertAgentSchemaVersion,u as migrateMemoryChunkMetadataSchema,v as backfillSessionConversations,w as migrateSessionAccessVersionSteps,y as ensureSessionAdditiveColumns}from"./openclaw-agent-db-schema-helpers-DBImk3ba.mjs";import{C as adoptCanonicalSessionValidationSchema,w as assertCanonicalSessionValidationSchema,y as setOpenClawAgentDatabaseValidation}from"./openclaw-agent-db-validation-cache-Bb_R7dVj.mjs";import"./openclaw-agent-db-contract-CIYUiWTx.mjs";import{c as invalidateOpenClawAgentDatabaseIntegrityBeforeMutation,p as renewAgentDatabaseMaintenanceAuthorityIfPresent,r as assertAgentDatabaseMaintenanceAuthorityIfPresent}from"./openclaw-agent-db-lease-BIZf6lMx.mjs";import{a as tableExists}from"./openclaw-state-db-schema-helpers-C9u0ZZnL.mjs";import{n as agentDatabaseMaintenanceAuthority,r as assertAgentDatabaseMaintenanceAuthority}from"./openclaw-agent-db-maintenance-authority-O9i0lwjG.mjs";import{o as resolveSqliteDatabaseFilePaths}from"./sqlite-files-3Ki6Tg1s.mjs";import{a as isPersistentOpenClawAgentDatabasePath,l as resolveOpenClawAgentSqlitePath}from"./openclaw-agent-db.paths-Bu6ByFV1.mjs";import{t as registerOpenClawAgentDatabase}from"./openclaw-agent-db-registry-BSxqfF5D.mjs";import{r as isSqliteSchemaMismatchError}from"./sqlite-schema-issues-CTIzzA67.mjs";import{s as registerOpenClawAgentDatabaseIdentity}from"./openclaw-agent-db-identity-B1awD0zG.mjs";import{a as hasAgentDatabaseApplicationSchema,i as assertSupportedAgentSchemaVersion,r as assertExistingAgentSchemaOwner}from"./openclaw-agent-db-schema-read-DvWQ1M8W.mjs";import{t as OPENCLAW_AGENT_SCHEMA_SQL}from"./openclaw-agent-schema-DHMhZgZg.mjs";import{l as runOpenClawStateWriteTransaction}from"./openclaw-state-db-CNB9F1vK.mjs";import{n as migrateAgentJsonPredicatesInTransaction,t as migrateOutboxEnqueueSequenceInTransaction}from"./openclaw-agent-outbox-sequence-migration-VmTt1NjH.mjs";import{r as readExistingAgentSchemaMeta}from"./openclaw-agent-db-metadata-CRPw3JZ7.mjs";import{c as interruptHistoricalPendingInputs}from"./openclaw-agent-db-schema-compatibility-Jy77gy6g.mjs";import{a as parseSqliteSessionEntryRecord}from"./session-entry-json-DuCItHSc.mjs";import{i as splitSessionEntrySnapshots}from"./session-entry-snapshots-Bd7qj87s.mjs";import{i as executeSqliteQuerySync,s as getNodeSqliteKysely,u as prepareSqliteQuerySync}from"./kysely-sync-D1tYowX1.mjs";import{C as sessionEntrySnapshotsSchemaSql,S as DEPLOYED_FTS_ROWS_SCHEMA,_ as getOpenClawAgentMigrationSchema,b as withLegacyAgentStorageSchema,g as canonicalSessionValidationSchemaSql,w as withoutSessionEntrySnapshotsSchema,x as withoutAgentOptionalReferencesIndex}from"./openclaw-agent-progress-card-schema-C-f9p9mY.mjs";import{n as repairSessionWindowOrphans,r as sessionWindowOrphansBlockMigration,t as hasSessionWindowOrphans}from"./openclaw-agent-session-window-repair-2kYLpOX9.mjs";import{n as safeParseJsonRecord}from"./json-coercion-DNNwq4_v.mjs";import{l as isRecord}from"./record-coerce-BTbqdJ3-.mjs";import{c as encodeUsageCostRollup,n as USAGE_COST_ROLLUP_SCOPE}from"./session-cost-usage-rollup-codec-arXjxCYJ.mjs";import{a as withoutAgentColdCleanupMarks}from"./openclaw-agent-session-transcript-archive-schema-BRpBm6wF.mjs";import{t as assertSqliteSchemaContains}from"./sqlite-schema-contract-TMkaZnZu.mjs";import{l as quoteSqliteIdentifier,t as extractSqliteTableSchema}from"./sqlite-schema-sql-XrfUK8rp.mjs";import{s as prepareTranscriptPayload}from"./transcript-payload-C7rRVU3c.mjs";import{t as resolveZstdCodec}from"./zstd-codec-DUOHW191.mjs";import{n as migrateAgentWriteLayoutInTransaction}from"./openclaw-agent-write-layout-migration-DTRIAu2n.mjs";import{a as readOpenClawDatabaseQuarantineFailure}from"./openclaw-quarantine-store-zAYa_Ogf.mjs";import{r as agentReaderFloor,t as OPENCLAW_AGENT_SCHEMA_VERSION}from"./openclaw-schema-versions-DA0bPky7.mjs";import"./openclaw-state-db-async-lifecycle-1pngo8WW.mjs";import{t as MAX_COMPRESSED_EVENT_BYTES}from"./transcript-payload-read-BVrDGwIX.mjs";import{l as normalizeSqliteText}from"./openclaw-state-db-schema-repair-BpC_CLSI.mjs";import{n as resolveSchemaMigrationIntegrityTables}from"./schema-migration-integrity-tables-B4stkZtB.mjs";import{chmodSync,existsSync,mkdirSync,statSync}from"node:fs";import path from"node:path";
//!src/state/openclaw-agent-db-permissions.ts
const OPENCLAW_AGENT_DB_DIR_MODE=448;const OPENCLAW_AGENT_DB_FILE_MODE=384;function ensureMode(e,t){if(process.platform===`win32`||(statSync(e).mode&4095)!==t)chmodSync(e,t)}function resolveAgentDatabaseModeTargets(e,t){const n=path.dirname(e);const r=resolveOpenClawAgentSqlitePath({agentId:t.agentId,env:t.env});return{dir:n,isDefaultAgentDatabase:path.resolve(e)===path.resolve(r)}}function agentDatabasePermissionsNeedRepair(e,t){if(process.platform===`win32`)return true;const{dir:n,isDefaultAgentDatabase:r}=resolveAgentDatabaseModeTargets(e,t);if(!existsSync(n))return true;const differs=(e,t)=>(statSync(e).mode&4095)!==t;if(r&&differs(n,OPENCLAW_AGENT_DB_DIR_MODE))return true;return resolveSqliteDatabaseFilePaths(e).some(e=>{try{return differs(e,OPENCLAW_AGENT_DB_FILE_MODE)}catch(e){if(e.code===`ENOENT`)return false;throw e}})}function ensureOpenClawAgentDatabasePermissions(e,t){const{dir:n,isDefaultAgentDatabase:r}=resolveAgentDatabaseModeTargets(e,t);const i=existsSync(n);mkdirSync(n,{recursive:true,mode:OPENCLAW_AGENT_DB_DIR_MODE});if(r||!i)ensureMode(n,OPENCLAW_AGENT_DB_DIR_MODE);for(const t of resolveSqliteDatabaseFilePaths(e))try{ensureMode(t,OPENCLAW_AGENT_DB_FILE_MODE)}catch(e){if(e.code!==`ENOENT`)throw e}}
//!src/state/openclaw-agent-db-schema-admission.ts
const agentDbLog$1=createSubsystemLogger(`state/agent-db`);function admitOpenClawAgentDatabaseSchema(e,t){if(e.location()&&readSqliteDatabaseIntegrityVerification(e)&&(isSqliteSchemaAdmissionCold(e)||getAdmittedSqliteSchemaFacts(e))){admitSqliteSchema(e);assertCanonicalSessionValidationSchema(e);registerOpenClawAgentDatabaseIdentity(e);setOpenClawAgentDatabaseValidation({db:e,...t});return e}}function admitAgentDatabaseRuntimeStructure(e,t,n,r){assertSqliteDatabaseHeader(e,t);try{const validateSchema=r=>assertOpenClawAgentCurrentRuntimeSchema(e,{agentId:n,pathname:t,requireCanonicalIndexes:true},r);const i=performance.now();const a=repairCanonicalSqliteIndexes(e,t,OPENCLAW_AGENT_SCHEMA_SQL,{nonUniqueOnly:true,validateAfterRepair:validateSchema,validateUnchanged:validateSchema});if(r){r.canonicalIndexMs=Math.floor(performance.now()-i);r.repairedIndexCount=a.length;r.integrityGateMode=`deferred`;r.integrityGateOutcome=`pending`}return a}catch(e){if(isSqliteSchemaMismatchError(e))return;throw e}}function*agentDatabaseIntegrityBeforeMutationSteps(e,t,n,{runtimeAdmission:r=false,diagnostics:i,verification:a,reuseRuntimeIntegrity:o=false,admittedSchema:s=false,integrityCheck:c,integrityTables:l}={}){const u=r&&o;if(u&&s){if(i)i.integrityGateOutcome=`cached`;return false}setSqliteBusyTimeout(e,OPENCLAW_SQLITE_BUSY_TIMEOUT_MS);const d=getAdmittedSqliteSchemaFacts(e)?.userVersion??readSqliteUserVersion(e);const f=d===0&&hasAgentDatabaseApplicationSchema(e);const p=d===0&&f||d>0&&d<48;if(p)agentDbLog$1.info(`agent database schema migration pending`,{fromVersion:d,path:n,toVersion:48});const m=d===48&&hasPendingCurrentVersionAgentDatabaseMigration(e);const h=c?resolveSchemaMigrationIntegrityCheck({kind:`agent`,foundVersion:d,supportedVersion:48},c):void 0;const g=performance.now();if(d>=48&&!m){const o=r&&!a&&!u&&c!==`full`?admitAgentDatabaseRuntimeStructure(e,n,t,i):void 0;const s=u||a!==void 0&&!p&&!m;const validateSchema=r=>assertOpenClawAgentCurrentRuntimeSchema(e,{agentId:t,pathname:n},r);const d=o??(yield*verifyAndRepairCanonicalSqliteIndexSteps(e,n,`
CREATE TABLE IF NOT EXISTS schema_meta (
  meta_key TEXT NOT NULL PRIMARY KEY,
  role TEXT NOT NULL,
  schema_version INTEGER NOT NULL,
  agent_id TEXT,
  app_version TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
) STRICT;

CREATE TABLE IF NOT EXISTS session_nodes (
  session_key TEXT NOT NULL PRIMARY KEY,
  current_session_id TEXT NOT NULL,
  entry_json TEXT NOT NULL,
  session_started_at INTEGER,
  has_optional_references INTEGER NOT NULL DEFAULT 0,
  snapshot_revision INTEGER NOT NULL DEFAULT 0,
  legacy_acp_migration_json TEXT,
  entry_valid INTEGER NOT NULL DEFAULT 0 CHECK (entry_valid IN (-1, 0, 1)),
  updated_at INTEGER NOT NULL,
  status TEXT CHECK (status IS NULL OR status IN ('running', 'done', 'failed', 'killed', 'timeout')),
  created_at INTEGER,
  created_via TEXT CHECK (created_via IS NULL OR created_via IN ('operator', 'spawn', 'channel', 'cron', 'talk', 'run', 'plugin', 'internal')),
  created_actor_type TEXT CHECK (created_actor_type IS NULL OR created_actor_type IN ('human', 'agent', 'system')),
  created_actor_id TEXT,
  owner_actor_type TEXT,
  owner_actor_id TEXT,
  owner_assigned_by_type TEXT,
  owner_assigned_by_id TEXT,
  owner_assigned_at INTEGER,
  project_id TEXT,
  parent_session_key TEXT,
  spawned_by TEXT,
  fork_source_session_key TEXT,
  fork_source_session_id TEXT,
  fork_source_entry_id TEXT,
  label TEXT,
  display_name TEXT,
  category TEXT,
  icon TEXT,
  pinned_at INTEGER,
  archived_at INTEGER,
  last_read_at INTEGER,
  last_interaction_at INTEGER,
  last_activity_at INTEGER,
  archive_undo_marker TEXT
) STRICT;

CREATE TABLE IF NOT EXISTS session_entry_snapshots (
  session_key TEXT NOT NULL,
  field TEXT NOT NULL CHECK (field IN ('sessionDiffBaseline', 'skillsSnapshot', 'systemPromptReport')),
  value_json TEXT NOT NULL,
  PRIMARY KEY (session_key, field),
  FOREIGN KEY (session_key) REFERENCES session_nodes(session_key) ON DELETE CASCADE
) STRICT, WITHOUT ROWID;

CREATE TRIGGER IF NOT EXISTS session_entry_snapshots_after_insert
AFTER INSERT ON session_entry_snapshots
BEGIN
  UPDATE session_nodes SET snapshot_revision = snapshot_revision + 1
  WHERE session_key = NEW.session_key;
END;

CREATE TRIGGER IF NOT EXISTS session_entry_snapshots_after_update
AFTER UPDATE OF session_key, field, value_json ON session_entry_snapshots
WHEN NEW.session_key IS NOT OLD.session_key
  OR NEW.field IS NOT OLD.field OR NEW.value_json IS NOT OLD.value_json
BEGIN
  UPDATE session_nodes SET snapshot_revision = snapshot_revision + 1
  WHERE session_key IN (OLD.session_key, NEW.session_key);
END;

CREATE TRIGGER IF NOT EXISTS session_entry_snapshots_after_delete
AFTER DELETE ON session_entry_snapshots
BEGIN
  UPDATE session_nodes SET snapshot_revision = snapshot_revision + 1
  WHERE session_key = OLD.session_key;
END;

CREATE INDEX IF NOT EXISTS idx_agent_session_nodes_updated_at
  ON session_nodes(updated_at DESC, session_key);

CREATE INDEX IF NOT EXISTS idx_agent_session_nodes_label
  ON session_nodes(label, session_key)
  WHERE label IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_agent_session_nodes_parent_session_key
  ON session_nodes(parent_session_key, session_key);

CREATE INDEX IF NOT EXISTS idx_agent_session_nodes_spawned_by
  ON session_nodes(spawned_by, session_key);

CREATE INDEX IF NOT EXISTS idx_agent_session_nodes_status
  ON session_nodes(status, session_key)
  WHERE status IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_agent_session_nodes_archived_at
  ON session_nodes(archived_at, session_key)
  WHERE archived_at IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_agent_session_nodes_active
  ON session_nodes(session_key)
  WHERE archived_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_agent_session_nodes_current_session_id
  ON session_nodes(current_session_id);

CREATE INDEX IF NOT EXISTS idx_agent_session_nodes_entry_valid_pending
  ON session_nodes(session_key)
  WHERE entry_valid = 0;

CREATE INDEX IF NOT EXISTS idx_agent_session_nodes_entry_not_valid
  ON session_nodes(session_key)
  WHERE entry_valid != 1;

CREATE INDEX IF NOT EXISTS idx_agent_session_nodes_optional_references
  ON session_nodes(has_optional_references, session_key)
  WHERE has_optional_references = 1;

CREATE TABLE IF NOT EXISTS session_participants (
  session_key TEXT NOT NULL,
  identity_namespace TEXT NOT NULL,
  actor_id TEXT NOT NULL,
  contribution_count INTEGER NOT NULL,
  first_prompted_at INTEGER,
  last_prompted_at INTEGER,
  PRIMARY KEY (session_key, identity_namespace, actor_id),
  FOREIGN KEY (session_key) REFERENCES session_nodes(session_key) ON DELETE CASCADE
) STRICT;

CREATE TABLE IF NOT EXISTS session_key_contract (
  id INTEGER NOT NULL PRIMARY KEY CHECK (id = 1),
  main_key TEXT NOT NULL,
  canonical_ready TEXT,
  updated_at INTEGER NOT NULL
) STRICT;

INSERT OR IGNORE INTO session_key_contract (id, main_key, updated_at) VALUES (1, 'main', 0);

CREATE TABLE IF NOT EXISTS session_windows (
  session_id TEXT NOT NULL PRIMARY KEY,
  session_key TEXT NOT NULL,
  previous_session_id TEXT,
  reason TEXT CHECK (reason IS NULL OR reason IN ('initial', 'reset', 'rollover', 'fork', 'rewind', 'switch', 'recovery', 'compaction')),
  session_scope TEXT NOT NULL DEFAULT 'conversation' CHECK (session_scope IN ('conversation', 'shared-main', 'group', 'channel')),
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  transcript_updated_at INTEGER DEFAULT NULL,
  row_transcript_json TEXT,
  row_transcript_updated_at INTEGER,
  transcript_observed_at INTEGER DEFAULT NULL,
  session_entry_provenance INTEGER NOT NULL DEFAULT 0 CHECK (session_entry_provenance IN (0, 1)),
  acp_owned INTEGER NOT NULL DEFAULT 0 CHECK (acp_owned IN (0, 1)),
  plugin_owner_id TEXT,
  hook_external_content_source TEXT CHECK (hook_external_content_source IS NULL OR hook_external_content_source IN ('gmail', 'webhook')),
  started_at INTEGER,
  ended_at INTEGER,
  status TEXT CHECK (status IS NULL OR status IN ('running', 'done', 'failed', 'killed', 'timeout')),
  chat_type TEXT CHECK (chat_type IS NULL OR chat_type IN ('direct', 'group', 'channel')),
  channel TEXT,
  account_id TEXT,
  primary_conversation_id TEXT,
  model_provider TEXT,
  model TEXT,
  agent_harness_id TEXT,
  parent_session_key TEXT,
  spawned_by TEXT,
  display_name TEXT,
  FOREIGN KEY (session_key) REFERENCES session_nodes(session_key) ON DELETE CASCADE,
  FOREIGN KEY (primary_conversation_id) REFERENCES conversations(conversation_id) ON DELETE SET NULL
) STRICT;

CREATE INDEX IF NOT EXISTS idx_agent_session_windows_updated_at
  ON session_windows(updated_at DESC, session_id);

CREATE INDEX IF NOT EXISTS idx_agent_session_windows_session_key
  ON session_windows(session_key, updated_at DESC, session_id);

CREATE INDEX IF NOT EXISTS idx_agent_session_windows_created_at
  ON session_windows(created_at DESC, session_id);

CREATE INDEX IF NOT EXISTS idx_agent_session_windows_conversation
  ON session_windows(primary_conversation_id)
  WHERE primary_conversation_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS session_canonical_validation_pending (
  session_key TEXT NOT NULL PRIMARY KEY
) STRICT;

CREATE TABLE IF NOT EXISTS conversations (
  conversation_id TEXT NOT NULL PRIMARY KEY,
  channel TEXT NOT NULL,
  account_id TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('direct', 'group', 'channel')),
  peer_id TEXT NOT NULL,
  delivery_target TEXT NOT NULL,
  parent_conversation_id TEXT,
  thread_id TEXT,
  native_channel_id TEXT,
  native_direct_user_id TEXT,
  label TEXT,
  metadata_json TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
) STRICT;

CREATE INDEX IF NOT EXISTS idx_agent_conversations_lookup
  ON conversations(channel, account_id, kind, peer_id, thread_id);

CREATE UNIQUE INDEX IF NOT EXISTS idx_agent_conversations_identity
  ON conversations(
    channel,
    account_id,
    kind,
    peer_id,
    IFNULL(parent_conversation_id, ''),
    IFNULL(thread_id, '')
  );

CREATE INDEX IF NOT EXISTS idx_agent_conversations_updated
  ON conversations(updated_at DESC, conversation_id);

CREATE TABLE IF NOT EXISTS conversation_deliveries (
  operation_id TEXT NOT NULL PRIMARY KEY,
  operation_kind TEXT NOT NULL CHECK (operation_kind IN ('send', 'turn')),
  conversation_id TEXT NOT NULL,
  source_session_key TEXT,
  message_hash TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('created', 'queued', 'sent', 'suppressed', 'rejected', 'unknown', 'replied')),
  prepared_message_id TEXT,
  platform_message_id TEXT,
  queue_id TEXT,
  rejection_error TEXT,
  reply_message_id TEXT,
  reply_to_id TEXT,
  reply_thread_id TEXT,
  reply_text TEXT,
  reply_timestamp INTEGER,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  CHECK (
    (status = 'rejected' AND rejection_error IS NOT NULL) OR
    (status != 'rejected' AND rejection_error IS NULL)
  ),
  FOREIGN KEY (conversation_id) REFERENCES conversations(conversation_id) ON DELETE CASCADE
) STRICT;

CREATE INDEX IF NOT EXISTS idx_agent_conversation_deliveries_reply
  ON conversation_deliveries(conversation_id, platform_message_id, prepared_message_id)
  WHERE status IN ('queued', 'sent', 'replied');

CREATE INDEX IF NOT EXISTS idx_agent_conversation_deliveries_updated
  ON conversation_deliveries(updated_at DESC, operation_id);

CREATE INDEX IF NOT EXISTS idx_agent_conversation_deliveries_source_session
  ON conversation_deliveries(source_session_key, operation_id);

CREATE TABLE IF NOT EXISTS session_conversations (
  session_id TEXT NOT NULL,
  conversation_id TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'primary' CHECK (role IN ('primary', 'participant', 'related')),
  route_context_json TEXT,
  first_seen_at INTEGER NOT NULL,
  last_seen_at INTEGER NOT NULL,
  PRIMARY KEY (session_id, conversation_id, role),
  FOREIGN KEY (session_id) REFERENCES "session_windows"(session_id) ON DELETE CASCADE,
  FOREIGN KEY (conversation_id) REFERENCES conversations(conversation_id) ON DELETE CASCADE
) STRICT;

CREATE TRIGGER IF NOT EXISTS session_conversations_route_context_invalidate_after_update
AFTER UPDATE OF role, last_seen_at ON session_conversations
WHEN NEW.route_context_json IS OLD.route_context_json
BEGIN
  UPDATE session_conversations
  SET route_context_json = NULL
  WHERE session_id = NEW.session_id
    AND conversation_id = NEW.conversation_id
    AND role = NEW.role;
END;

CREATE INDEX IF NOT EXISTS idx_agent_session_conversations_conversation
  ON session_conversations(conversation_id, last_seen_at DESC, session_id);

CREATE UNIQUE INDEX IF NOT EXISTS idx_agent_session_conversations_primary
  ON session_conversations(session_id)
  WHERE role = 'primary';

CREATE TABLE IF NOT EXISTS session_members (
  session_key TEXT NOT NULL,
  identity_id TEXT NOT NULL,
  added_by TEXT NOT NULL,
  added_at INTEGER NOT NULL,
  access TEXT CHECK (access IS NULL OR access IN ('read', 'suggest', 'send')),
  PRIMARY KEY (session_key, identity_id),
  FOREIGN KEY (session_key) REFERENCES session_nodes(session_key) ON DELETE CASCADE
) STRICT;

CREATE INDEX IF NOT EXISTS idx_agent_session_members_identity
  ON session_members(identity_id, session_key);

CREATE TABLE IF NOT EXISTS session_suggestions (
  id TEXT PRIMARY KEY,
  session_key TEXT NOT NULL,
  author_id TEXT NOT NULL,
  author_label TEXT,
  text TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  state TEXT NOT NULL CHECK (state IN ('pending', 'accepted', 'dismissed')),
  dispatch_token TEXT,
  dispatch_started_at INTEGER,
  dispatch_resolution TEXT CHECK (dispatch_resolution IN ('send', 'queue', 'edit', 'dismiss')),
  CHECK (
    (dispatch_token IS NULL AND dispatch_started_at IS NULL AND dispatch_resolution IS NULL)
    OR (dispatch_token IS NOT NULL AND dispatch_started_at IS NOT NULL AND dispatch_resolution IS NOT NULL)
  ),
  FOREIGN KEY (session_key) REFERENCES session_nodes(session_key) ON DELETE CASCADE
) STRICT;

CREATE INDEX IF NOT EXISTS idx_agent_session_suggestions_session_state_created
  ON session_suggestions(session_key, state, created_at, id);

CREATE INDEX IF NOT EXISTS idx_agent_session_suggestions_author_created
  ON session_suggestions(author_id, created_at, id);

CREATE TABLE IF NOT EXISTS session_reactions (
  session_key TEXT NOT NULL,
  session_id TEXT NOT NULL,
  message_id TEXT NOT NULL,
  emoji TEXT NOT NULL,
  identity_id TEXT NOT NULL,
  identity_label TEXT,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (session_key, session_id, message_id, emoji, identity_id),
  FOREIGN KEY (session_key) REFERENCES session_nodes(session_key) ON DELETE CASCADE
) STRICT;

CREATE TABLE IF NOT EXISTS board_tabs (
  session_key TEXT NOT NULL,
  tab_id TEXT NOT NULL,
  title TEXT NOT NULL,
  position INTEGER NOT NULL CHECK (position >= 0),
  chat_dock TEXT NOT NULL DEFAULT 'right' CHECK (chat_dock IN ('left', 'right', 'bottom', 'hidden')),
  created_by TEXT NOT NULL CHECK (created_by IN ('user', 'agent')),
  revision INTEGER NOT NULL CHECK (revision >= 0),
  PRIMARY KEY (session_key, tab_id),
  FOREIGN KEY (session_key) REFERENCES session_nodes(session_key) ON DELETE CASCADE
) STRICT;

CREATE TABLE IF NOT EXISTS board_widgets (
  session_key TEXT NOT NULL,
  name TEXT NOT NULL,
  tab_id TEXT NOT NULL,
  title TEXT,
  content_kind TEXT NOT NULL CHECK (content_kind IN ('html', 'mcp-app', 'plugin')),
  html BLOB,
  descriptor_json TEXT,
  sha256 TEXT NOT NULL,
  view_generation TEXT,
  revision INTEGER NOT NULL CHECK (revision >= 1),
  size_w INTEGER NOT NULL CHECK (size_w BETWEEN 1 AND 12),
  size_h INTEGER NOT NULL CHECK (size_h BETWEEN 1 AND 20),
  position INTEGER NOT NULL CHECK (position >= 0),
  manifest TEXT NOT NULL DEFAULT '{}',
  grant_state TEXT NOT NULL DEFAULT 'none' CHECK (grant_state IN ('none', 'pending', 'granted', 'rejected')),
  granted_sha TEXT,
  created_by TEXT NOT NULL CHECK (created_by IN ('user', 'agent')),
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (session_key, name),
  FOREIGN KEY (session_key, tab_id) REFERENCES board_tabs(session_key, tab_id) ON DELETE CASCADE,
  CHECK (
    (content_kind = 'html' AND html IS NOT NULL AND descriptor_json IS NULL AND view_generation IS NOT NULL) OR
    (content_kind = 'mcp-app' AND html IS NULL AND descriptor_json IS NOT NULL AND view_generation IS NULL) OR
    (content_kind = 'plugin' AND html IS NULL AND descriptor_json IS NOT NULL AND view_generation IS NULL)
  )
) STRICT;

CREATE INDEX IF NOT EXISTS idx_agent_board_widgets_tab_position
  ON board_widgets(session_key, tab_id, position);

CREATE TABLE IF NOT EXISTS session_progress_cards (
  session_key TEXT NOT NULL PRIMARY KEY,
  markdown TEXT,
  steps_json TEXT,
  revision INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (session_key) REFERENCES session_nodes(session_key) ON DELETE CASCADE
) STRICT;

CREATE TABLE IF NOT EXISTS heartbeat_outcomes (
  session_key TEXT NOT NULL PRIMARY KEY,
  run_session_key TEXT NOT NULL,
  outcome TEXT NOT NULL CHECK (outcome IN ('progress', 'done', 'blocked', 'needs_attention')),
  summary TEXT NOT NULL,
  response_reason TEXT,
  priority TEXT CHECK (priority IS NULL OR priority IN ('low', 'normal', 'high')),
  next_check TEXT,
  task_names_json TEXT,
  wake_source TEXT,
  wake_reason TEXT,
  occurred_at INTEGER NOT NULL,
  context_run_id TEXT,
  context_claimed_at INTEGER,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (session_key) REFERENCES session_nodes(session_key) ON DELETE CASCADE
) STRICT;

CREATE TABLE IF NOT EXISTS message_tool_run_outcomes (
  id INTEGER PRIMARY KEY,
  run_id TEXT NOT NULL,
  session_key TEXT NOT NULL,
  agent_id TEXT NOT NULL,
  provider TEXT NOT NULL,
  model TEXT NOT NULL,
  outcome TEXT NOT NULL CHECK (outcome IN ('tool_delivered', 'mute')),
  run_status TEXT NOT NULL CHECK (run_status IN ('completed', 'errored', 'aborted')),
  occurred_at INTEGER NOT NULL
) STRICT;

CREATE INDEX IF NOT EXISTS idx_agent_message_tool_run_outcomes_occurred
  ON message_tool_run_outcomes(occurred_at DESC, id DESC);

CREATE TABLE IF NOT EXISTS session_creation_operations (
  operation_digest TEXT PRIMARY KEY,
  request_fingerprint TEXT NOT NULL,
  session_key TEXT NOT NULL,
  session_id TEXT NOT NULL,
  lifecycle_revision TEXT,
  role TEXT,
  scopes_json TEXT NOT NULL,
  expires_at INTEGER NOT NULL
) STRICT;
CREATE INDEX IF NOT EXISTS idx_agent_session_creation_operations_expiry
  ON session_creation_operations(expires_at);

CREATE TABLE IF NOT EXISTS session_goal_operations (
  session_key TEXT NOT NULL,
  operation_id TEXT NOT NULL,
  session_id TEXT NOT NULL,
  request_fingerprint TEXT NOT NULL,
  result_json TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  PRIMARY KEY (session_key, operation_id)
) STRICT;
CREATE INDEX IF NOT EXISTS idx_agent_session_goal_operations_expiry
  ON session_goal_operations(expires_at);

CREATE TABLE IF NOT EXISTS transcript_events (
  session_id TEXT NOT NULL,
  seq INTEGER NOT NULL,
  event_json TEXT,
  created_at INTEGER NOT NULL,
  event_zstd BLOB,
  event_utf8_bytes INTEGER CHECK (event_utf8_bytes IS NULL OR event_utf8_bytes >= 0),
  navigation_json TEXT,
  navigation_type TEXT,
  navigation_custom_type TEXT,
  navigation_display INTEGER NOT NULL DEFAULT 0,
  message_role TEXT,
  navigation_last_type TEXT,
  navigation_last_custom_type TEXT,
  navigation_valid INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (session_id, seq),
  FOREIGN KEY (session_id) REFERENCES "session_windows"(session_id) ON DELETE CASCADE,
  CHECK (
    (event_json IS NOT NULL AND event_zstd IS NULL)
    OR (
      event_json IS NULL AND event_zstd IS NOT NULL
      AND event_utf8_bytes IS NOT NULL
      AND event_utf8_bytes BETWEEN 1 AND 4194304
      AND length(event_zstd) BETWEEN 1 AND 4194304
      AND navigation_json IS NOT NULL
    )
    OR (
      event_json IS NULL AND event_zstd IS NULL
      AND event_utf8_bytes IS NOT NULL
      AND event_utf8_bytes BETWEEN 1 AND 4194304
      AND navigation_json IS NOT NULL
    )
  ),
  CHECK (
    navigation_json IS NULL OR CASE WHEN json_valid(navigation_json) THEN coalesce(
      octet_length(navigation_json) <= 16384
      AND json_type(navigation_json, '$.version') = 'integer'
      AND json_extract(navigation_json, '$.version') = 1
      AND json_type(navigation_json, '$.report') = 'object'
      AND json_extract(navigation_json, '$.report.kind') IN ('canonical', 'leaf', 'link', 'ignored')
      AND json_type(navigation_json, '$.navigation') = 'object'
      AND json_type(navigation_json, '$.reset') = 'object'
      AND json_type(navigation_json, '$.model') = 'object'
      AND json_type(navigation_json, '$.modelBytes') = 'integer'
      AND json_extract(navigation_json, '$.modelBytes') BETWEEN 0 AND 4194304
      AND json_type(navigation_json, '$.modelWithoutCheckpointBytes') = 'integer'
      AND json_extract(navigation_json, '$.modelWithoutCheckpointBytes') BETWEEN 0 AND 4194304
      AND json_type(navigation_json, '$.withoutCustomDataBytes') = 'integer'
      AND json_extract(navigation_json, '$.withoutCustomDataBytes') BETWEEN 0 AND 4194304,
      0) ELSE 0 END
  )
) STRICT;

CREATE TABLE IF NOT EXISTS session_transcript_archives (
  session_id TEXT NOT NULL,
  generation TEXT NOT NULL,
  session_key TEXT NOT NULL,
  reason TEXT NOT NULL CHECK (reason IN ('deleted', 'reset')),
  encoding TEXT NOT NULL CHECK (encoding IN ('identity', 'zstd')),
  archive_blob BLOB NOT NULL,
  archive_sha256 TEXT NOT NULL CHECK (length(archive_sha256) = 64),
  archive_name TEXT NOT NULL UNIQUE,
  created_at INTEGER NOT NULL,
  published_at INTEGER,
  publish_attempts INTEGER NOT NULL DEFAULT 0 CHECK (publish_attempts >= 0),
  last_publish_attempt_at INTEGER,
  last_publish_error TEXT,
  PRIMARY KEY (session_id, generation),
  CHECK (archive_name NOT LIKE '%/%' AND archive_name NOT LIKE '%\\%')
) STRICT;

CREATE INDEX IF NOT EXISTS idx_agent_session_transcript_archives_pending
  ON session_transcript_archives(created_at, session_id, generation)
  WHERE published_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_agent_session_transcript_archives_retention
  ON session_transcript_archives(created_at, session_id, generation);

CREATE TABLE IF NOT EXISTS session_transcript_cold_archives (
  session_id TEXT NOT NULL PRIMARY KEY,
  generation TEXT NOT NULL,
  archive_name TEXT NOT NULL UNIQUE,
  archive_sha256 TEXT NOT NULL CHECK (length(archive_sha256) = 64),
  event_count INTEGER NOT NULL CHECK (event_count >= 1),
  raw_bytes INTEGER NOT NULL CHECK (raw_bytes >= 0),
  archive_bytes INTEGER NOT NULL CHECK (archive_bytes >= 0),
  last_seq INTEGER NOT NULL,
  archived_at INTEGER NOT NULL,
  storage TEXT NOT NULL CHECK (storage IN ('file', 'sqlite')),
  archive_blob BLOB,
  FOREIGN KEY (session_id) REFERENCES "session_windows"(session_id) ON DELETE CASCADE,
  CHECK (length(archive_name) > 0 AND archive_name NOT IN ('.', '..') AND archive_name NOT LIKE '%/%' AND archive_name NOT LIKE '%\\%'),
  CHECK ((storage = 'file' AND archive_blob IS NULL) OR (storage = 'sqlite' AND archive_blob IS NOT NULL))
) STRICT;

CREATE TABLE IF NOT EXISTS session_transcript_cold_archive_chunks (
  session_id TEXT NOT NULL,
  chunk_index INTEGER NOT NULL CHECK (chunk_index >= 0),
  archive_name TEXT NOT NULL UNIQUE,
  archive_sha256 TEXT NOT NULL CHECK (length(archive_sha256) = 64),
  first_seq INTEGER NOT NULL,
  last_seq INTEGER NOT NULL CHECK (last_seq >= first_seq),
  event_count INTEGER NOT NULL CHECK (event_count >= 1),
  raw_bytes INTEGER NOT NULL CHECK (raw_bytes >= 0),
  archive_bytes INTEGER NOT NULL CHECK (archive_bytes >= 0),
  archive_blob BLOB,
  PRIMARY KEY (session_id, chunk_index),
  FOREIGN KEY (session_id) REFERENCES session_transcript_cold_archives(session_id) ON DELETE CASCADE,
  CHECK (length(archive_name) > 0 AND archive_name NOT IN ('.', '..') AND archive_name NOT LIKE '%/%' AND archive_name NOT LIKE '%\\%')
) STRICT, WITHOUT ROWID;

CREATE TABLE IF NOT EXISTS transcript_rewrite_watermarks (
  session_id TEXT NOT NULL PRIMARY KEY,
  generation TEXT NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (session_id) REFERENCES "session_windows"(session_id) ON DELETE CASCADE
) STRICT;

CREATE TABLE IF NOT EXISTS session_transcript_cold_cleanup_marks (
  session_id TEXT NOT NULL PRIMARY KEY,
  archive_sha256 TEXT NOT NULL CHECK (length(archive_sha256) = 64),
  archived_at INTEGER NOT NULL,
  epoch INTEGER NOT NULL DEFAULT 0 CHECK (epoch >= 0),
  verified_rule INTEGER,
  verified_at INTEGER,
  verified_max_seq INTEGER,
  FOREIGN KEY (session_id) REFERENCES session_transcript_cold_archives(session_id) ON DELETE CASCADE,
  CHECK ((verified_rule IS NULL AND verified_at IS NULL AND verified_max_seq IS NULL) OR (verified_rule IS NOT NULL AND verified_at IS NOT NULL AND verified_max_seq IS NOT NULL))
) STRICT, WITHOUT ROWID;

CREATE TABLE IF NOT EXISTS trajectory_runtime_events (
  session_id TEXT NOT NULL,
  seq INTEGER NOT NULL,
  run_id TEXT,
  event_json TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  event_utf8_bytes INTEGER,
  event_payload BLOB,
  event_codec TEXT,
  PRIMARY KEY (session_id, seq),
  FOREIGN KEY (session_id) REFERENCES "session_windows"(session_id) ON DELETE CASCADE
) STRICT;

CREATE INDEX IF NOT EXISTS idx_agent_trajectory_runtime_run
  ON trajectory_runtime_events(session_id, run_id, created_at, COALESCE(event_utf8_bytes, octet_length(event_json)));

CREATE TABLE IF NOT EXISTS trajectory_archive_runs (
  session_id TEXT NOT NULL,
  run_id TEXT NOT NULL,
  tail_seq INTEGER NOT NULL,
  completed_at INTEGER,
  ready_at INTEGER,
  archive_cursor INTEGER,
  PRIMARY KEY (session_id, run_id),
  FOREIGN KEY (session_id, tail_seq) REFERENCES trajectory_runtime_events(session_id, seq) ON DELETE CASCADE
) STRICT, WITHOUT ROWID;

CREATE UNIQUE INDEX IF NOT EXISTS idx_agent_trajectory_archive_cursor
  ON trajectory_archive_runs(archive_cursor) WHERE archive_cursor IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_agent_trajectory_archive_ready
  ON trajectory_archive_runs(ready_at, completed_at, session_id, run_id)
  WHERE archive_cursor IS NULL AND ready_at IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_agent_trajectory_archive_tail
  ON trajectory_archive_runs(session_id, tail_seq);

CREATE TABLE IF NOT EXISTS trajectory_archive_state (
  singleton INTEGER NOT NULL PRIMARY KEY CHECK (singleton = 1),
  acknowledged_through INTEGER NOT NULL DEFAULT 0,
  registered_through INTEGER NOT NULL DEFAULT 0,
  legacy_session_id TEXT,
  legacy_seq INTEGER,
  backfill_complete INTEGER NOT NULL DEFAULT 0 CHECK (backfill_complete IN (0, 1))
) STRICT;

CREATE TABLE IF NOT EXISTS acp_parent_stream_events (
  session_id TEXT NOT NULL,
  run_id TEXT NOT NULL,
  seq INTEGER NOT NULL,
  event_json TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (session_id, run_id, seq),
  FOREIGN KEY (session_id) REFERENCES "session_windows"(session_id) ON DELETE CASCADE
) STRICT;

CREATE INDEX IF NOT EXISTS idx_agent_acp_parent_stream_run
  ON acp_parent_stream_events(run_id, seq);

CREATE TABLE IF NOT EXISTS transcript_event_identities (
  session_id TEXT NOT NULL,
  event_id TEXT NOT NULL,
  seq INTEGER NOT NULL,
  event_type TEXT,
  parent_id TEXT,
  message_idempotency_key TEXT,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (session_id, event_id),
  FOREIGN KEY (session_id, seq) REFERENCES transcript_events(session_id, seq) ON DELETE CASCADE
) STRICT;

CREATE UNIQUE INDEX IF NOT EXISTS idx_agent_transcript_message_idempotency
  ON transcript_event_identities(session_id, message_idempotency_key)
  WHERE message_idempotency_key IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_agent_transcript_event_identity_sequence
  ON transcript_event_identities(session_id, seq);

CREATE INDEX IF NOT EXISTS idx_agent_transcript_event_sequence
  ON transcript_event_identities(session_id, event_type, seq DESC);

CREATE TABLE IF NOT EXISTS context_engine_turn_outbox (
  enqueue_sequence INTEGER PRIMARY KEY,
  advancement_key TEXT NOT NULL UNIQUE,
  engine_id TEXT NOT NULL,
  owner_plugin_id TEXT,
  session_id TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  payload_state TEXT,
  attempt_count INTEGER NOT NULL DEFAULT 0,
  last_attempt_at INTEGER,
  last_error TEXT,
  created_at INTEGER NOT NULL
) STRICT;

CREATE INDEX IF NOT EXISTS idx_agent_context_engine_turn_outbox_engine
  ON context_engine_turn_outbox(engine_id, created_at);

CREATE TABLE IF NOT EXISTS agent_tool_usage (
  tool_id TEXT PRIMARY KEY NOT NULL,
  score REAL NOT NULL CHECK (score >= 0),
  updated_at INTEGER NOT NULL
) STRICT;

CREATE TABLE IF NOT EXISTS cache_entries (
  scope TEXT NOT NULL,
  key TEXT NOT NULL,
  value_json TEXT,
  blob BLOB,
  expires_at INTEGER,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (scope, key)
) STRICT;

CREATE INDEX IF NOT EXISTS idx_agent_cache_expiry
  ON cache_entries(scope, expires_at, key)
  WHERE expires_at IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_agent_cache_updated
  ON cache_entries(scope, updated_at DESC, key);

CREATE INDEX IF NOT EXISTS idx_agent_voice_session_open_scope
  ON cache_entries(CASE WHEN json_valid(value_json) THEN json_extract(value_json, '$.agentId') END,
    CASE WHEN json_valid(value_json) THEN json_extract(value_json, '$.sessionKey') END, CASE WHEN json_valid(value_json) THEN json_extract(value_json, '$.origin') END)
  WHERE scope = 'talk-client-voice-sessions'
    AND CASE WHEN json_valid(value_json) THEN json_extract(value_json, '$.status') END = 'open';

CREATE INDEX IF NOT EXISTS idx_agent_voice_session_open_updated
  ON cache_entries(scope, updated_at)
  WHERE scope = 'talk-client-voice-sessions'
    AND CASE WHEN json_valid(value_json) THEN json_extract(value_json, '$.status') END = 'open';

CREATE TABLE IF NOT EXISTS auth_profile_store (
  store_key TEXT NOT NULL PRIMARY KEY,
  store_json TEXT NOT NULL,
  updated_at INTEGER NOT NULL
) STRICT;

CREATE TABLE IF NOT EXISTS auth_profile_state (
  state_key TEXT NOT NULL PRIMARY KEY,
  state_json TEXT NOT NULL,
  updated_at INTEGER NOT NULL
) STRICT;

CREATE TABLE IF NOT EXISTS memory_index_meta (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
) STRICT;

CREATE TABLE IF NOT EXISTS memory_index_sources (
  id INTEGER PRIMARY KEY,
  path TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'memory',
  hash TEXT NOT NULL,
  mtime REAL NOT NULL,
  size INTEGER NOT NULL,
  UNIQUE (path, source)
) STRICT;

CREATE TABLE IF NOT EXISTS memory_index_chunks (
  chunk_rowid INTEGER PRIMARY KEY,
  id TEXT NOT NULL UNIQUE,
  path TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'memory',
  start_line INTEGER NOT NULL,
  end_line INTEGER NOT NULL,
  hash TEXT NOT NULL,
  model TEXT NOT NULL,
  text TEXT NOT NULL,
  embedding BLOB NOT NULL,
  updated_at INTEGER NOT NULL
) STRICT;

CREATE TABLE IF NOT EXISTS memory_index_chunk_recall_metadata (
  chunk_id TEXT PRIMARY KEY,
  importance INTEGER CHECK (importance IS NULL OR importance BETWEEN 1 AND 10),
  triggers TEXT,
  project_key TEXT,
  FOREIGN KEY (chunk_id) REFERENCES memory_index_chunks(id) ON DELETE CASCADE
) STRICT;

CREATE TABLE IF NOT EXISTS memory_index_chunk_provenance (
  chunk_id TEXT PRIMARY KEY,
  origin_class TEXT NOT NULL CHECK (origin_class IN ('owner', 'agent', 'untrusted', 'system')),
  session_kind TEXT NOT NULL CHECK (session_kind IN ('interactive', 'cron', 'heartbeat', 'subagent', 'unknown')),
  observed_at INTEGER NOT NULL,
  supersedes_key TEXT,
  FOREIGN KEY (chunk_id) REFERENCES memory_index_chunks(id) ON DELETE CASCADE
) STRICT;

CREATE TABLE IF NOT EXISTS memory_entry_origins (
  entry_key TEXT NOT NULL,
  agent_id TEXT NOT NULL,
  session_id TEXT NOT NULL,
  session_key TEXT,
  origin_class TEXT NOT NULL CHECK (origin_class IN ('owner', 'agent', 'untrusted', 'system')),
  observed_at INTEGER NOT NULL,
  PRIMARY KEY (entry_key, agent_id, session_id)
) STRICT, WITHOUT ROWID;

CREATE TABLE IF NOT EXISTS memory_session_tombstones (
  session_id TEXT NOT NULL PRIMARY KEY,
  agent_id TEXT NOT NULL,
  reason TEXT NOT NULL,
  created_at INTEGER NOT NULL
) STRICT;

CREATE TABLE IF NOT EXISTS memory_embedding_cache (
  provider TEXT NOT NULL,
  model TEXT NOT NULL,
  provider_key TEXT NOT NULL,
  hash TEXT NOT NULL,
  embedding BLOB NOT NULL,
  dims INTEGER,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (provider, model, provider_key, hash)
) STRICT;

CREATE TABLE IF NOT EXISTS memory_index_state (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  revision INTEGER NOT NULL
) STRICT;

CREATE TABLE IF NOT EXISTS standing_intents (
  intent_key INTEGER PRIMARY KEY,
  id TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL,
  trigger_keywords TEXT NOT NULL,
  trigger_embedding TEXT,
  channel_scope TEXT,
  sender_scope TEXT,
  creator_sender TEXT CHECK (creator_sender IS NULL OR length(trim(creator_sender)) > 0),
  status TEXT NOT NULL CHECK (status IN ('pending', 'armed', 'fired', 'done', 'cancelled', 'expired')),
  expires_at INTEGER NOT NULL,
  max_fires INTEGER NOT NULL CHECK (max_fires > 0),
  fire_count INTEGER NOT NULL DEFAULT 0 CHECK (fire_count >= 0),
  cooldown_seconds INTEGER NOT NULL DEFAULT 86400 CHECK (cooldown_seconds >= 0),
  last_fired_at INTEGER,
  created_at INTEGER NOT NULL,
  source_session_id TEXT
) STRICT;

CREATE INDEX IF NOT EXISTS idx_standing_intents_lifecycle
  ON standing_intents(status, expires_at, last_fired_at);

CREATE INDEX IF NOT EXISTS idx_standing_intents_scope
  ON standing_intents(status, channel_scope, sender_scope);

CREATE VIRTUAL TABLE IF NOT EXISTS standing_intents_fts USING fts5(
  trigger_keywords,
  content = 'standing_intents',
  content_rowid = 'intent_key',
  tokenize = 'unicode61 remove_diacritics 2'
);

CREATE TRIGGER IF NOT EXISTS standing_intents_fts_after_insert
AFTER INSERT ON standing_intents
BEGIN
  INSERT INTO standing_intents_fts(rowid, trigger_keywords)
  VALUES (new.intent_key, new.trigger_keywords);
END;

CREATE TRIGGER IF NOT EXISTS standing_intents_fts_after_delete
AFTER DELETE ON standing_intents
BEGIN
  INSERT INTO standing_intents_fts(standing_intents_fts, rowid, trigger_keywords)
  VALUES ('delete', old.intent_key, old.trigger_keywords);
END;

CREATE TRIGGER IF NOT EXISTS standing_intents_fts_after_update
AFTER UPDATE OF trigger_keywords ON standing_intents
BEGIN
  INSERT INTO standing_intents_fts(standing_intents_fts, rowid, trigger_keywords)
  VALUES ('delete', old.intent_key, old.trigger_keywords);
  INSERT INTO standing_intents_fts(rowid, trigger_keywords)
  VALUES (new.intent_key, new.trigger_keywords);
END;

CREATE TABLE IF NOT EXISTS session_transcript_index_state (
  session_id TEXT NOT NULL PRIMARY KEY,
  indexed_seq INTEGER NOT NULL,
  leaf_event_id TEXT,
  needs_rebuild INTEGER NOT NULL DEFAULT 0,
  active_event_count INTEGER NOT NULL DEFAULT 0,
  active_message_count INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (session_id) REFERENCES session_windows(session_id) ON DELETE CASCADE
) STRICT;

CREATE TABLE IF NOT EXISTS session_transcript_active_events (
  session_id TEXT NOT NULL,
  active_position INTEGER NOT NULL CHECK (active_position >= 0),
  event_seq INTEGER NOT NULL,
  message_position INTEGER CHECK (message_position IS NULL OR message_position >= 0),
  context_eligible INTEGER,
  PRIMARY KEY (session_id, active_position),
  FOREIGN KEY (session_id, event_seq) REFERENCES transcript_events(session_id, seq) ON DELETE CASCADE
) STRICT;

CREATE UNIQUE INDEX IF NOT EXISTS idx_agent_transcript_active_event_seq
  ON session_transcript_active_events(session_id, event_seq);

CREATE UNIQUE INDEX IF NOT EXISTS idx_agent_transcript_active_messages
  ON session_transcript_active_events(session_id, message_position)
  WHERE message_position IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_agent_transcript_context_pending
  ON session_transcript_active_events(session_id)
  WHERE context_eligible IS NULL;

CREATE TABLE IF NOT EXISTS session_transcript_active_event_facts (
  session_id TEXT NOT NULL,
  seq INTEGER NOT NULL,
  serialized_bytes INTEGER NOT NULL CHECK (serialized_bytes >= 1),
  dependency_navigation_json TEXT NOT NULL,
  PRIMARY KEY (session_id, seq),
  FOREIGN KEY (session_id, seq)
    REFERENCES session_transcript_active_events(session_id, event_seq) ON DELETE CASCADE
) STRICT, WITHOUT ROWID;

CREATE VIRTUAL TABLE IF NOT EXISTS session_transcript_fts USING fts5(
  text,
  session_id UNINDEXED,
  message_id UNINDEXED,
  role UNINDEXED,
  timestamp UNINDEXED,
  tokenize = 'unicode61 remove_diacritics 2'
);

CREATE TABLE IF NOT EXISTS session_transcript_fts_rows (
  id INTEGER PRIMARY KEY,
  session_id TEXT NOT NULL,
  message_id TEXT
) STRICT;

CREATE INDEX IF NOT EXISTS idx_session_transcript_fts_rows_session_message
  ON session_transcript_fts_rows(session_id, message_id);

CREATE TRIGGER IF NOT EXISTS session_transcript_fts_rows_after_delete
AFTER DELETE ON session_transcript_fts_rows
BEGIN
  DELETE FROM session_transcript_fts WHERE rowid = OLD.id;
END;

INSERT OR IGNORE INTO memory_index_state (id, revision) VALUES (1, 0);

CREATE INDEX IF NOT EXISTS idx_memory_embedding_cache_updated_at
  ON memory_embedding_cache(updated_at);

CREATE INDEX IF NOT EXISTS idx_memory_index_sources_source
  ON memory_index_sources(source);

CREATE INDEX IF NOT EXISTS idx_memory_index_chunks_path_source
  ON memory_index_chunks(path, source);

CREATE INDEX IF NOT EXISTS idx_memory_index_chunks_source
  ON memory_index_chunks(source);

CREATE TABLE IF NOT EXISTS session_pending_inputs (
  seq INTEGER PRIMARY KEY AUTOINCREMENT,
  input_id TEXT NOT NULL UNIQUE,
  session_key TEXT NOT NULL,
  session_id TEXT NOT NULL,
  idempotency_key TEXT NOT NULL,
  run_id TEXT NOT NULL,
  request_hash TEXT NOT NULL,
  message_json TEXT NOT NULL,
  lifecycle_generation TEXT NOT NULL,
  state TEXT NOT NULL CHECK (state IN ('queued', 'interrupted', 'cancelled')),
  accepted_at INTEGER NOT NULL,
  consumed_event_id TEXT,
  end_cause TEXT,
  origin_source_json TEXT,
  UNIQUE (session_id, idempotency_key),
  FOREIGN KEY (session_key) REFERENCES session_nodes(session_key) ON DELETE CASCADE,
  FOREIGN KEY (session_id) REFERENCES session_windows(session_id) ON DELETE CASCADE
) STRICT;

CREATE INDEX IF NOT EXISTS idx_agent_session_pending_inputs_session
  ON session_pending_inputs(session_key, session_id, seq DESC);

CREATE TABLE IF NOT EXISTS session_input_completions (
  session_key TEXT NOT NULL,
  session_id TEXT NOT NULL,
  idempotency_key TEXT NOT NULL,
  run_id TEXT NOT NULL,
  request_hash TEXT NOT NULL,
  outcome_json TEXT NOT NULL,
  succeeded INTEGER NOT NULL CHECK (succeeded IN (0, 1)),
  completed_at INTEGER NOT NULL,
  PRIMARY KEY (session_id, idempotency_key),
  FOREIGN KEY (session_key) REFERENCES session_nodes(session_key) ON DELETE CASCADE,
  FOREIGN KEY (session_id) REFERENCES session_windows(session_id) ON DELETE CASCADE
) STRICT;

CREATE INDEX IF NOT EXISTS idx_agent_session_input_completions_session_key
  ON session_input_completions(session_key);
`,{allowMissingColumns:true,validateAfterRepair:validateSchema,validateUnchanged:validateSchema,diagnostics:i,reuseIntegrity:s,integrity:c?{check:`full`,tables:l}:void 0}));if(d.length>0)agentDbLog$1.warn(`Rebuilt canonical agent SQLite indexes for ${t} (${n}): ${d.join(`, `)}`,{agentId:t,path:n,indexes:d,elapsedMs:Math.floor(performance.now()-g)})}else if(h)yield*sqliteIntegrityCheckSteps(e,n,i,h);else if(d===0&&!f&&e.prepare(`PRAGMA page_count`).get()?.page_count===0)recordSqliteDatabaseIntegrity(e);return m}
//!src/state/openclaw-agent-db-session-provenance.ts
function backfillTranscriptMutationWatermarks(e){if(!tableExists(e,`transcript_events`))return;e.exec(`
    UPDATE sessions
    SET
      transcript_updated_at = COALESCE(
        transcript_updated_at,
        (SELECT MAX(transcript_events.created_at)
         FROM transcript_events
         WHERE transcript_events.session_id = sessions.session_id)
      ),
      transcript_observed_at = COALESCE(transcript_observed_at, updated_at)
    WHERE EXISTS (
      SELECT 1 FROM transcript_events
      WHERE transcript_events.session_id = sessions.session_id
    );
  `)}
//!src/state/openclaw-agent-db-legacy-schema.ts
function migrateOpenClawAgentSchema(e){if(readSqliteUserVersion(e)>=48)return;const t=readSqliteTableColumns(e,`sessions`);if(!t)return;for(const[n,r]of Object.entries({transcript_updated_at:`INTEGER DEFAULT NULL`,transcript_observed_at:`INTEGER DEFAULT NULL`,session_entry_provenance:`INTEGER NOT NULL DEFAULT 0 CHECK (session_entry_provenance IN (0, 1))`,acp_owned:`INTEGER NOT NULL DEFAULT 0 CHECK (acp_owned IN (0, 1))`,plugin_owner_id:`TEXT`,hook_external_content_source:`TEXT CHECK (hook_external_content_source IS NULL OR hook_external_content_source IN ('gmail', 'webhook'))`}))if(!t.has(n))e.exec(`ALTER TABLE sessions ADD COLUMN ${n} ${r};`);backfillTranscriptMutationWatermarks(e)}
//!src/state/openclaw-agent-db-session-nodes-migration.ts
const SESSION_NODE_SCHEMA_VERSION=14;function jsonText(e){return`CASE
    WHEN json_valid(entry_json) AND json_type(entry_json, '${e}') = 'text'
    THEN NULLIF(trim(CAST(json_extract(entry_json, '${e}') AS TEXT)), '')
    ELSE NULL
  END`}function jsonNumber(e){return`CASE
    WHEN json_valid(entry_json) AND json_type(entry_json, '${e}') IN ('integer', 'real')
    THEN CAST(json_extract(entry_json, '${e}') AS INTEGER)
    ELSE NULL
  END`}function createSessionNodes(e){e.exec(`
    CREATE TABLE IF NOT EXISTS session_nodes (
      session_key TEXT NOT NULL PRIMARY KEY,
      current_session_id TEXT NOT NULL,
      entry_json TEXT NOT NULL,
      updated_at INTEGER NOT NULL,
      status TEXT CHECK (status IS NULL OR status IN ('running', 'done', 'failed', 'killed', 'timeout')),
      created_at INTEGER,
      created_via TEXT CHECK (created_via IS NULL OR created_via IN ('operator', 'spawn', 'channel', 'cron', 'talk', 'run', 'plugin', 'internal')),
      created_actor_type TEXT CHECK (created_actor_type IS NULL OR created_actor_type IN ('human', 'agent', 'system')),
      created_actor_id TEXT,
      parent_session_key TEXT,
      spawned_by TEXT,
      fork_source_session_key TEXT,
      fork_source_session_id TEXT,
      fork_source_entry_id TEXT,
      label TEXT,
      display_name TEXT,
      category TEXT,
      icon TEXT,
      pinned_at INTEGER,
      archived_at INTEGER,
      last_read_at INTEGER,
      last_interaction_at INTEGER,
      last_activity_at INTEGER
    ) STRICT;
  `)}function backfillSessionNodes(e){const t=readSqliteTableColumns(e,`session_entries`);const n=readSqliteTableColumns(e,`session_routes`);if(t){const n=migratedSessionColumn(t,`status`,`NULL`);e.exec(`INSERT OR REPLACE INTO session_nodes (
        session_key, current_session_id, entry_json, updated_at, status,
        created_at, created_via, created_actor_type, created_actor_id,
        parent_session_key, spawned_by, fork_source_session_key,
        fork_source_session_id, fork_source_entry_id, label, display_name,
        category, icon, pinned_at, archived_at, last_read_at,
        last_interaction_at, last_activity_at
      ) SELECT
        session_key,
        session_id,
        entry_json,
        updated_at,
        ${n},
        ${jsonNumber(`$.createdAt`)},
        CASE
          WHEN json_valid(entry_json)
            AND json_extract(entry_json, '$.createdVia') IN
              ('operator', 'spawn', 'channel', 'cron', 'talk', 'run', 'plugin', 'internal')
          THEN json_extract(entry_json, '$.createdVia')
          ELSE NULL
        END,
        CASE
          WHEN json_valid(entry_json)
            AND json_extract(entry_json, '$.createdActor.type') IN ('human', 'agent', 'system')
          THEN json_extract(entry_json, '$.createdActor.type')
          WHEN ${jsonText(`$.createdBy.id`)} IS NOT NULL THEN 'human'
          ELSE NULL
        END,
        COALESCE(${jsonText(`$.createdActor.id`)}, ${jsonText(`$.createdBy.id`)}),
        COALESCE(${jsonText(`$.parentSessionKey`)}, ${jsonText(`$.spawnedBy`)}),
        ${jsonText(`$.spawnedBy`)},
        ${jsonText(`$.forkSource.sessionKey`)},
        ${jsonText(`$.forkSource.sessionId`)},
        ${jsonText(`$.forkSource.entryId`)},
        ${jsonText(`$.label`)},
        ${jsonText(`$.displayName`)},
        ${jsonText(`$.category`)},
        NULL,
        ${jsonNumber(`$.pinnedAt`)},
        ${jsonNumber(`$.archivedAt`)},
        ${jsonNumber(`$.lastReadAt`)},
        ${jsonNumber(`$.lastInteractionAt`)},
        ${jsonNumber(`$.lastActivityAt`)}
      FROM session_entries;`)}if(n)e.exec(`INSERT OR IGNORE INTO session_nodes
      (session_key, current_session_id, entry_json, updated_at)
      SELECT session_key, session_id, '{}', updated_at FROM session_routes;`);e.exec(`INSERT OR IGNORE INTO session_nodes
    (session_key, current_session_id, entry_json, updated_at)
    SELECT session_key, session_id, '{}', updated_at FROM sessions;`)}function createLegacySessionWindowSelect(e){const t=readSqliteTableColumns(e,`sessions`);if(!t)return;const n=readSqliteTableColumns(e,`session_entries`);const r=readSqliteTableColumns(e,`session_routes`);const ownerValue=(e,t)=>`(SELECT candidate.${t}
        FROM ${e} AS candidate
        INNER JOIN session_windows AS owner_window ON owner_window.session_id = candidate.session_id
        WHERE candidate.session_id = session_windows.session_id
        ORDER BY CASE WHEN candidate.session_key = owner_window.session_key THEN 0 ELSE 1 END,
                 candidate.updated_at DESC,
                 candidate.session_key ASC
        LIMIT 1)`;const i=n?ownerValue(`session_entries`,`session_key`):`NULL`;const a=r?ownerValue(`session_routes`,`session_key`):`NULL`;const o=n?ownerValue(`session_entries`,`entry_json`):`NULL`;return{columns:`session_id, session_key, previous_session_id, reason, session_scope,
      created_at, updated_at, transcript_updated_at, transcript_observed_at,
      session_entry_provenance, acp_owned, plugin_owner_id,
      hook_external_content_source, started_at, ended_at, status, chat_type,
      channel, account_id, primary_conversation_id, model_provider, model,
      agent_harness_id, parent_session_key, spawned_by, display_name`,sql:`SELECT
      session_id,
      COALESCE(${i}, ${a}, session_key),
      CASE
        WHEN json_valid(${o})
        THEN NULLIF(trim(CAST(json_extract(${o}, '$.previousSessionId') AS TEXT)), '')
        ELSE NULL
      END,
      NULL,
      ${migratedSessionColumn(t,`session_scope`,`'conversation'`)},
      created_at,
      updated_at,
      ${migratedSessionColumn(t,`transcript_updated_at`,`NULL`)},
      ${migratedSessionColumn(t,`transcript_observed_at`,`NULL`)},
      ${migratedSessionColumn(t,`session_entry_provenance`,`0`)},
      ${migratedSessionColumn(t,`acp_owned`,`0`)},
      ${migratedSessionColumn(t,`plugin_owner_id`,`NULL`)},
      ${migratedSessionColumn(t,`hook_external_content_source`,`NULL`)},
      ${migratedSessionColumn(t,`started_at`,`NULL`)},
      ${migratedSessionColumn(t,`ended_at`,`NULL`)},
      ${migratedSessionColumn(t,`status`,`NULL`)},
      ${migratedSessionColumn(t,`chat_type`,`NULL`)},
      ${migratedSessionColumn(t,`channel`,`NULL`)},
      ${migratedSessionColumn(t,`account_id`,`NULL`)},
      ${migratedSessionColumn(t,`primary_conversation_id`,`NULL`)},
      ${migratedSessionColumn(t,`model_provider`,`NULL`)},
      ${migratedSessionColumn(t,`model`,`NULL`)},
      ${migratedSessionColumn(t,`agent_harness_id`,`NULL`)},
      ${migratedSessionColumn(t,`parent_session_key`,`NULL`)},
      ${migratedSessionColumn(t,`spawned_by`,`NULL`)},
      ${migratedSessionColumn(t,`display_name`,`NULL`)}
    FROM session_windows`}}function migrateSessionWindows(e){const t=createLegacySessionWindowSelect(e);if(!t)return;e.exec(`ALTER TABLE sessions RENAME TO session_windows;`);e.exec(`
    DROP TABLE IF EXISTS session_windows_new;
    CREATE TABLE session_windows_new (
      session_id TEXT NOT NULL PRIMARY KEY,
      session_key TEXT NOT NULL,
      previous_session_id TEXT,
      reason TEXT CHECK (reason IS NULL OR reason IN ('initial', 'reset', 'rollover', 'fork', 'rewind', 'switch', 'recovery', 'compaction')),
      session_scope TEXT NOT NULL DEFAULT 'conversation' CHECK (session_scope IN ('conversation', 'shared-main', 'group', 'channel')),
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL,
      transcript_updated_at INTEGER DEFAULT NULL,
      transcript_observed_at INTEGER DEFAULT NULL,
      session_entry_provenance INTEGER NOT NULL DEFAULT 0 CHECK (session_entry_provenance IN (0, 1)),
      acp_owned INTEGER NOT NULL DEFAULT 0 CHECK (acp_owned IN (0, 1)),
      plugin_owner_id TEXT,
      hook_external_content_source TEXT CHECK (hook_external_content_source IS NULL OR hook_external_content_source IN ('gmail', 'webhook')),
      started_at INTEGER,
      ended_at INTEGER,
      status TEXT CHECK (status IS NULL OR status IN ('running', 'done', 'failed', 'killed', 'timeout')),
      chat_type TEXT CHECK (chat_type IS NULL OR chat_type IN ('direct', 'group', 'channel')),
      channel TEXT,
      account_id TEXT,
      primary_conversation_id TEXT,
      model_provider TEXT,
      model TEXT,
      agent_harness_id TEXT,
      parent_session_key TEXT,
      spawned_by TEXT,
      display_name TEXT,
      FOREIGN KEY (session_key) REFERENCES session_nodes(session_key) ON DELETE CASCADE,
      FOREIGN KEY (primary_conversation_id) REFERENCES conversations(conversation_id) ON DELETE SET NULL
    ) STRICT;
    INSERT INTO session_windows_new (${t.columns})
    ${t.sql};
    DROP TABLE session_windows;
    ALTER TABLE session_windows_new RENAME TO session_windows;
  `)}function renameTranscriptRewriteWatermarks(e){if(readSqliteTableColumns(e,`session_transcript_generations`)&&!readSqliteTableColumns(e,`transcript_rewrite_watermarks`))e.exec(`ALTER TABLE session_transcript_generations RENAME TO transcript_rewrite_watermarks;`)}function rebuildBoardTabs(e){if(!readSqliteTableColumns(e,`board_tabs`))return;if(readSqliteTableColumns(e,`board_widgets`))e.exec(`
      DELETE FROM board_widgets
      WHERE NOT EXISTS (
        SELECT 1 FROM session_nodes WHERE session_nodes.session_key = board_widgets.session_key
      );
    `);e.exec(`
    DROP TABLE IF EXISTS board_tabs_new;
    CREATE TABLE board_tabs_new (
      session_key TEXT NOT NULL,
      tab_id TEXT NOT NULL,
      title TEXT NOT NULL,
      position INTEGER NOT NULL CHECK (position >= 0),
      chat_dock TEXT NOT NULL DEFAULT 'right' CHECK (chat_dock IN ('left', 'right', 'bottom', 'hidden')),
      created_by TEXT NOT NULL CHECK (created_by IN ('user', 'agent')),
      revision INTEGER NOT NULL CHECK (revision >= 0),
      PRIMARY KEY (session_key, tab_id),
      FOREIGN KEY (session_key) REFERENCES session_nodes(session_key) ON DELETE CASCADE
    ) STRICT;
    INSERT INTO board_tabs_new (
      session_key, tab_id, title, position, chat_dock, created_by, revision
    )
    SELECT b.session_key, b.tab_id, b.title, b.position, b.chat_dock, b.created_by, b.revision
    FROM board_tabs AS b
    INNER JOIN session_nodes AS n ON n.session_key = b.session_key;
    DROP TABLE board_tabs;
    ALTER TABLE board_tabs_new RENAME TO board_tabs;
  `)}function rebuildHeartbeatOutcomes(e){const t=readSqliteTableColumns(e,`heartbeat_outcomes`);if(!t)return;e.exec(`
    DROP TABLE IF EXISTS heartbeat_outcomes_new;
    CREATE TABLE heartbeat_outcomes_new (
      session_key TEXT NOT NULL PRIMARY KEY,
      run_session_key TEXT NOT NULL,
      outcome TEXT NOT NULL CHECK (outcome IN ('progress', 'done', 'blocked', 'needs_attention')),
      summary TEXT NOT NULL,
      response_reason TEXT,
      priority TEXT CHECK (priority IS NULL OR priority IN ('low', 'normal', 'high')),
      next_check TEXT,
      task_names_json TEXT,
      wake_source TEXT,
      wake_reason TEXT,
      occurred_at INTEGER NOT NULL,
      context_run_id TEXT,
      context_claimed_at INTEGER,
      updated_at INTEGER NOT NULL,
      FOREIGN KEY (session_key) REFERENCES session_nodes(session_key) ON DELETE CASCADE
    ) STRICT;
    INSERT INTO heartbeat_outcomes_new (
      session_key, run_session_key, outcome, summary, response_reason, priority,
      next_check, task_names_json, wake_source, wake_reason, occurred_at,
      context_run_id, context_claimed_at, updated_at
    )
    SELECT
      h.session_key,
      h.run_session_key,
      h.outcome,
      h.summary,
      ${migratedSessionColumn(t,`response_reason`,`NULL`)},
      ${migratedSessionColumn(t,`priority`,`NULL`)},
      ${migratedSessionColumn(t,`next_check`,`NULL`)},
      ${migratedSessionColumn(t,`task_names_json`,`NULL`)},
      ${migratedSessionColumn(t,`wake_source`,`NULL`)},
      ${migratedSessionColumn(t,`wake_reason`,`NULL`)},
      h.occurred_at,
      ${migratedSessionColumn(t,`context_run_id`,`NULL`)},
      ${migratedSessionColumn(t,`context_claimed_at`,`NULL`)},
      h.updated_at
    FROM heartbeat_outcomes AS h
    INNER JOIN session_nodes AS n ON n.session_key = h.session_key;
    DROP TABLE heartbeat_outcomes;
    ALTER TABLE heartbeat_outcomes_new RENAME TO heartbeat_outcomes;
  `)}function rebuildSessionMembers(e){if(!readSqliteTableColumns(e,`session_members`))return;e.exec(`
    DROP TABLE IF EXISTS session_members_new;
    CREATE TABLE session_members_new (
      session_key TEXT NOT NULL,
      identity_id TEXT NOT NULL,
      added_by TEXT NOT NULL,
      added_at INTEGER NOT NULL,
      PRIMARY KEY (session_key, identity_id),
      FOREIGN KEY (session_key) REFERENCES session_nodes(session_key) ON DELETE CASCADE
    ) STRICT;
    INSERT INTO session_members_new (session_key, identity_id, added_by, added_at)
    SELECT m.session_key, m.identity_id, m.added_by, m.added_at
    FROM session_members AS m
    INNER JOIN session_nodes AS n ON n.session_key = m.session_key;
    DROP TABLE session_members;
    ALTER TABLE session_members_new RENAME TO session_members;
  `)}function rebuildTranscriptIndexState(e){const t=readSqliteTableColumns(e,`session_transcript_index_state`);if(!t)return;e.exec(`
    DROP TABLE IF EXISTS session_transcript_index_state_new;
    CREATE TABLE session_transcript_index_state_new (
      session_id TEXT NOT NULL PRIMARY KEY,
      indexed_seq INTEGER NOT NULL,
      leaf_event_id TEXT,
      needs_rebuild INTEGER NOT NULL DEFAULT 0,
      active_event_count INTEGER NOT NULL DEFAULT 0,
      active_message_count INTEGER NOT NULL DEFAULT 0,
      updated_at INTEGER NOT NULL,
      FOREIGN KEY (session_id) REFERENCES session_windows(session_id) ON DELETE CASCADE
    ) STRICT;
    INSERT INTO session_transcript_index_state_new (
      session_id, indexed_seq, leaf_event_id, needs_rebuild,
      active_event_count, active_message_count, updated_at
    )
    SELECT
      i.session_id,
      i.indexed_seq,
      ${migratedSessionColumn(t,`leaf_event_id`,`NULL`)},
      ${migratedSessionColumn(t,`needs_rebuild`,`0`)},
      ${migratedSessionColumn(t,`active_event_count`,`0`)},
      ${migratedSessionColumn(t,`active_message_count`,`0`)},
      i.updated_at
    FROM session_transcript_index_state AS i
    INNER JOIN session_windows AS w ON w.session_id = i.session_id;
    DROP TABLE session_transcript_index_state;
    ALTER TABLE session_transcript_index_state_new RENAME TO session_transcript_index_state;
  `)}function migrateSessionNodesAndWindows(e,t){if(t>=SESSION_NODE_SCHEMA_VERSION||!readSqliteTableColumns(e,`sessions`))return;createSessionNodes(e);backfillSessionNodes(e);migrateSessionWindows(e);renameTranscriptRewriteWatermarks(e);rebuildBoardTabs(e);rebuildHeartbeatOutcomes(e);rebuildSessionMembers(e);rebuildTranscriptIndexState(e);e.exec(`
    DROP TABLE IF EXISTS session_routes;
    DROP TABLE IF EXISTS session_entries;
  `)}
//!src/state/openclaw-agent-session-snapshots-migration.ts
function migrateSessionEntrySnapshotsInTransaction(e){e.exec(`ALTER TABLE session_nodes ADD COLUMN snapshot_revision INTEGER NOT NULL DEFAULT 0`);e.exec(sessionEntrySnapshotsSchemaSql(OPENCLAW_AGENT_SCHEMA_SQL));const t=getNodeSqliteKysely(e);const n=t.selectFrom(`session_nodes`).select([`session_key`,`current_session_id`,`updated_at`,`entry_json`]).orderBy(`session_key`).limit(64);const r=prepareSqliteQuerySync(e,e=>n.where(`session_key`,`>`,e(e=>e)));const i=prepareSqliteQuerySync(e,e=>t.insertInto(`session_entry_snapshots`).values({session_key:e(e=>e.sessionKey),field:e(e=>e.field),value_json:e(e=>e.valueJson)}));const a=prepareSqliteQuerySync(e,e=>t.updateTable(`session_nodes`).set({entry_json:e(e=>e.entryJson)}).where(`session_key`,`=`,e(e=>e.sessionKey)));const o=prepareSqliteQuerySync(e,e=>t.updateTable(`session_nodes`).set({entry_valid:1}).where(`session_key`,`=`,e(e=>e)));let s;while(true){const{rows:t}=s===void 0?executeSqliteQuerySync(e,n):r(s);if(t.length===0)return;renewAgentDatabaseMaintenanceAuthorityIfPresent();for(const e of t){if(typeof e.session_key!==`string`||typeof e.current_session_id!==`string`||typeof e.updated_at!==`number`||typeof e.entry_json!==`string`)throw new Error(`Unreadable session row during snapshot migration`);s=e.session_key;const t=parseSqliteSessionEntryRecord({current_session_id:e.current_session_id,updated_at:e.updated_at,entry_json:e.entry_json});if(!t)continue;const{entryJson:n,snapshots:r}=splitSessionEntrySnapshots(t);if(r.length===0)continue;for(const t of r)i({sessionKey:e.session_key,...t});a({entryJson:n,sessionKey:e.session_key});o(e.session_key)}}}
//!src/infra/session-cost-usage-cache-migration.ts
const PREVIOUS_SCOPE=`session-cost-usage-rollup-v2`;function decodePreviousRollup(e){const t=safeParseJsonRecord(e??``);if(!t||t.version!==6||typeof t.pricingFingerprint!==`string`||!isRecord(t.checkpoint)||t.checkpoint.kind!==`jsonl`&&t.checkpoint.kind!==`sqlite`||typeof t.scannedAt!==`number`||typeof t.parsedRecords!==`number`||typeof t.countedRecords!==`number`||!isRecord(t.rollup)||!isRecord(t.rollup.buckets)||!isRecord(t.rollup.untimestamped))return;return t}function migrateSessionCostUsageRollupStorage(e,t){const n=getNodeSqliteKysely(e);let r;for(;;){t?.();let i=n.selectFrom(`cache_entries`).select([`key`,`value_json`,`updated_at`]).where(`scope`,`=`,PREVIOUS_SCOPE).orderBy(`key`,`asc`).limit(1);if(r!==void 0)i=i.where(`key`,`>`,r);const a=executeSqliteQuerySync(e,i).rows[0];if(!a)break;r=a.key;const o=decodePreviousRollup(a.value_json);if(o){const t=encodeUsageCostRollup(o);executeSqliteQuerySync(e,n.insertInto(`cache_entries`).values({scope:USAGE_COST_ROLLUP_SCOPE,key:a.key,value_json:t.valueJson,blob:t.blob,updated_at:a.updated_at,expires_at:null}).onConflict(e=>e.columns([`scope`,`key`]).doNothing()))}executeSqliteQuerySync(e,n.deleteFrom(`cache_entries`).where(`scope`,`=`,PREVIOUS_SCOPE).where(`key`,`=`,a.key))}}
//!src/state/openclaw-agent-transcript-fts-schema.ts
const RETIRED_FTS_ROWS=`session_transcript_fts_rows_legacy22`;function migrateDeployedTranscriptFtsRowsInTransaction(e,t){if(!e.isTransaction||e.prepare(`PRAGMA foreign_keys`).get()?.foreign_keys!==0)throw new Error(`Transcript FTS migration requires an admitted transaction with foreign keys off`);assertSqliteSchemaContains(e,`deployed transcript FTS ownership`,DEPLOYED_FTS_ROWS_SCHEMA);const n=e.prepare(`PRAGMA table_xinfo(session_transcript_fts_rows)`).all();if(n.length!==2||n.some(e=>e.name!==`session_id`&&e.name!==`fts_rowid`))throw new Error(`Transcript FTS migration cannot discard unknown row-map columns`);const r=e.prepare(`SELECT name FROM sqlite_schema
    WHERE (tbl_name = 'session_transcript_fts_rows' AND sql IS NOT NULL
      AND type IN ('index', 'trigger') AND name != 'idx_agent_transcript_fts_rows_session')
      OR (type IN ('view', 'trigger') AND sql LIKE '%session_transcript_fts_rows%')`).all();const i=e.prepare(`SELECT schema.name FROM sqlite_schema AS schema
    JOIN pragma_foreign_key_list(schema.name) AS fk
    WHERE schema.type = 'table' AND fk."table" = 'session_transcript_fts_rows'`).all();if(r.length||i.length)throw new Error(`Transcript FTS migration cannot discard unknown row-map dependencies`);if(e.prepare(`SELECT 1 FROM sqlite_schema WHERE name = ?`).get(RETIRED_FTS_ROWS))throw new Error(`Transcript FTS migration table already exists`);e.exec(`ALTER TABLE session_transcript_fts_rows RENAME TO ${RETIRED_FTS_ROWS}`);e.exec(extractSqliteTableSchema(t,`session_transcript_fts_rows`,{endMarker:`INSERT OR IGNORE INTO memory_index_state`,includeEndMarker:false}));e.exec(`INSERT INTO session_transcript_fts_rows (id, session_id, message_id)
    SELECT rowid, session_id, message_id FROM session_transcript_fts`);e.exec(`UPDATE session_transcript_index_state AS state SET needs_rebuild = 1
    WHERE needs_rebuild = 0 AND (
      fts_row_count IS NULL
      OR fts_row_count != (SELECT count(*) FROM ${RETIRED_FTS_ROWS} AS old WHERE old.session_id = state.session_id)
      OR EXISTS (
        SELECT 1 FROM ${RETIRED_FTS_ROWS} AS old
        WHERE old.session_id = state.session_id AND NOT EXISTS (
          SELECT 1 FROM session_transcript_fts_rows AS current
          WHERE current.id = old.fts_rowid AND current.session_id = old.session_id))
      OR EXISTS (
        SELECT 1 FROM session_transcript_fts_rows AS current
        WHERE current.session_id = state.session_id AND NOT EXISTS (
          SELECT 1 FROM ${RETIRED_FTS_ROWS} AS old
          WHERE old.fts_rowid = current.id AND old.session_id = current.session_id))
    );
    DROP TABLE ${RETIRED_FTS_ROWS};
    ALTER TABLE session_transcript_index_state DROP COLUMN fts_row_count;`)}
//!src/state/openclaw-agent-transcript-payload-migration.ts
const MIGRATION_TABLE=`transcript_events_payload_migration`;const KNOWN_CHILDREN=/* @__PURE__ */ new Set([`transcript_event_identities`,`session_transcript_active_events`]);function assertTranscriptRebuildInputs(e){assertSqliteSchemaContains(e,`transcript payload migration`,extractSqliteTableSchema(withLegacyAgentStorageSchema(OPENCLAW_AGENT_SCHEMA_SQL),`transcript_events`));const t=e.prepare(`PRAGMA table_xinfo(transcript_events)`).all();const n=/* @__PURE__ */ new Set([`session_id`,`seq`,`event_json`,`created_at`]);if(t.length!==n.size||t.some(e=>typeof e.name!==`string`||!n.has(e.name)))throw new Error(`Transcript payload migration cannot discard unknown columns`);if(e.prepare(`SELECT name FROM sqlite_schema
      WHERE (type IN ('trigger', 'index') AND tbl_name = 'transcript_events' AND sql IS NOT NULL)
         OR (type IN ('view', 'trigger') AND sql LIKE '%transcript_events%')`).all().length>0)throw new Error(`Transcript payload migration cannot rebuild unknown indexes, views, or triggers`);if(e.prepare(`SELECT 1 FROM sqlite_schema WHERE name = ?`).get(MIGRATION_TABLE))throw new Error(`Transcript payload migration table already exists`);for(const t of e.prepare(`SELECT name FROM sqlite_schema WHERE type = 'table'`).all()){if(typeof t.name!==`string`)throw new Error(`Invalid table name during transcript payload migration`);if(KNOWN_CHILDREN.has(t.name))continue;if(e.prepare(`PRAGMA foreign_key_list(${quoteSqliteIdentifier(t.name)})`).all().some(e=>e.table===`transcript_events`))throw new Error(`Transcript payload migration cannot rebuild an unknown foreign-key target`)}}function migrateTranscriptPayloadStorageInTransaction(e,t){if(!e.isTransaction||e.prepare(`PRAGMA foreign_keys`).get()?.foreign_keys!==0)throw new Error(`Transcript payload migration requires an admitted transaction with foreign keys off`);assertTranscriptRebuildInputs(e);const n=readSqliteTextEncoding(e)===`UTF-8`;const r=new TextDecoder(`utf-8`,{fatal:true,ignoreBOM:true});const i=resolveZstdCodec();e.exec(extractSqliteTableSchema(t,`transcript_events`).replace(`IF NOT EXISTS transcript_events`,MIGRATION_TABLE));const a=e.prepare(`
    INSERT INTO ${MIGRATION_TABLE}
      (rowid, session_id, seq, event_json, created_at, event_zstd, event_utf8_bytes, navigation_json)
    SELECT rowid, session_id, seq, event_json, created_at, NULL,
           CASE WHEN ? THEN octet_length(event_json) ELSE NULL END, ?
    FROM transcript_events WHERE rowid = ?`);const o=e.prepare(`
    INSERT INTO ${MIGRATION_TABLE}
      (rowid, session_id, seq, event_json, created_at, event_zstd, event_utf8_bytes, navigation_json)
    SELECT rowid, session_id, seq, NULL, created_at, ?, ?, ?
    FROM transcript_events WHERE rowid = ?`);a.setReadBigInts(true);o.setReadBigInts(true);const s=e.prepare(`SELECT CAST(event_json AS BLOB) AS bytes FROM transcript_events WHERE rowid = ?`);const c=e.prepare(`SELECT rowid AS storage_rowid, octet_length(event_json) AS bytes FROM transcript_events ORDER BY rowid`);c.setReadBigInts(true);let l=performance.now();for(const t of c.iterate()){if(performance.now()-l>=1e3){renewAgentDatabaseMaintenanceAuthorityIfPresent();l=performance.now()}if(typeof t.storage_rowid!==`bigint`||typeof t.bytes!==`bigint`)throw new Error(`Invalid transcript storage identity during migration`);let c=null;let u=false;if(n&&t.bytes<=BigInt(4194304)){const n=s.get(t.storage_rowid)?.bytes;if(!(n instanceof Uint8Array))throw new Error(`Transcript payload disappeared during migration`);let a;try{a=r.decode(n)}catch{}if(a!==void 0){const r=prepareTranscriptPayload(e,a,void 0,`UTF-8`);c=r.navigation_json;if(r.event_zstd!==null){if(r.event_utf8_bytes===null||!i.decompress(r.event_zstd,r.event_utf8_bytes).equals(n))throw new Error(`Transcript compression did not preserve canonical bytes`);const e=o.run(r.event_zstd,r.event_utf8_bytes,c,t.storage_rowid);if(Number(e.changes)!==1)throw new Error(`Transcript payload disappeared before migration publication`);u=true}}}if(!u&&Number(a.run(n?1:0,c,t.storage_rowid).changes)!==1)throw new Error(`Transcript identity payload disappeared before migration publication`)}renewAgentDatabaseMaintenanceAuthorityIfPresent();e.exec(`DROP TABLE transcript_events;
    ALTER TABLE ${MIGRATION_TABLE} RENAME TO transcript_events;`)}
//!src/state/openclaw-agent-storage-migration.ts
function migrateAgentStorageInTransaction(e,t,n,r){renewAgentDatabaseMaintenanceAuthorityIfPresent();migrateMemoryIndexStorage(e,{renewAuthority:renewAgentDatabaseMaintenanceAuthorityIfPresent,onWarning:e=>r.push(e)});renewAgentDatabaseMaintenanceAuthorityIfPresent();if(n===22)migrateDeployedTranscriptFtsRowsInTransaction(e,t);else if(e.prepare(`SELECT 1 FROM sqlite_schema WHERE name = ?`).get(`session_transcript_fts_rows`))throw new Error(`Transcript FTS row map already exists before the schema-23 storage migration.`);renewAgentDatabaseMaintenanceAuthorityIfPresent();migrateTranscriptPayloadStorageInTransaction(e,t);renewAgentDatabaseMaintenanceAuthorityIfPresent();migrateSessionCostUsageRollupStorage(e,renewAgentDatabaseMaintenanceAuthorityIfPresent);renewAgentDatabaseMaintenanceAuthorityIfPresent();e.exec(withoutAgentColdCleanupMarks(withoutAgentOptionalReferencesIndex(t)));if(n!==22)e.exec(`
    INSERT INTO session_transcript_fts_rows (id, session_id, message_id)
    SELECT rowid, session_id, message_id FROM session_transcript_fts;
  `)}
//!src/state/openclaw-agent-db-schema.ts
const agentDbLog=createSubsystemLogger(`state/agent-db`);function ensureAgentSchema(e,t,n,r=48,i=e=>e(),a,o=false,s){const c=[];const l=getOpenClawAgentMigrationSchema(r);const u=readExistingAgentSchemaMeta(e)?.schemaVersion;if(typeof u===`number`&&sessionWindowOrphansBlockMigration({foundVersion:u,supportedVersion:r,versionMigrationOnly:o})&&hasSessionWindowOrphans(e)){const r=repairSessionWindowOrphans(e,n,()=>{assertAgentDatabaseMaintenanceAuthority();assertExistingAgentSchemaOwner(readExistingAgentSchemaMeta(e),t,n)},s!==void 0);for(const e of r){const n=`Agent ${t}: ${e}`;agentDbLog.warn(n);a?.(n)}}e.exec(`PRAGMA foreign_keys = OFF; PRAGMA legacy_alter_table = OFF;`);let d=false;try{const mutate=()=>{invalidateSqliteSchemaFacts(e);const i=readExistingAgentSchemaMeta(e);assertExistingAgentSchemaOwner(i,t,n);const a=assertSupportedAgentSchemaVersion(e,n);const u={kind:`agent`,foundVersion:a,supportedVersion:r,versionMigrationOnly:o};const f=s!==void 0;const p=a===0&&!hasAgentDatabaseApplicationSchema(e);const m=a<r&&(a>0||i!==null);const h=r>=18&&m;if(h&&i?.schemaVersion!==a)throw new Error(`Agent schema markers disagree for ${n}; stop the Gateway and preserve the state directory. Restore a verified backup into a fresh directory with openclaw backup restore <archive.tar.gz> --target <fresh-directory>, or see https://docs.openclaw.ai/cli/update/repair-and-recovery#agent-schema-markers-disagree.`);if(a>r){if(r===48){assertOpenClawAgentCurrentRuntimeSchema(e,{agentId:t,pathname:n});return}throw new Error(`OpenClaw agent database ${n} uses schema version ${a}; expected at most ${r} for this migration.`)}if(!p&&a<r)assertSupportedAgentMigrationSchemas(e,n,a);const assertMigration=()=>{if(!m)return;if(h)assertAgentDatabaseMaintenanceAuthority();getOpenClawDatabaseMaintenanceScope()?.assertAgentSchemaMigration({agentId:t,path:n,foundVersion:a,supportedVersion:r})};assertMigration();if(a<r)interruptHistoricalPendingInputs(e,a);if(p&&r===48){e.exec(l);e.exec(`PRAGMA user_version = ${r};`);persistAgentSchemaMetadata(e,t,r,agentReaderFloor(void 0,r));d=true;return}const crossesVersion=e=>!p&&a<e&&r>=e;const g=crossesVersion(25);const _=crossesVersion(23);const v=crossesVersion(24);const y=crossesVersion(30);const b=y?withoutTrajectoryPayloadColumns(l):l;const x=v?withoutSessionEntrySnapshotsSchema(b):b;const S=_?withLegacyAgentStorageSchema(x,a):x;const finishStorageMigration=()=>{if(_)migrateAgentStorageInTransaction(e,x,a,c);if(v)migrateSessionEntrySnapshotsInTransaction(e);if(g)migrateCanonicalSessionWriterValidation(e);if(crossesVersion(26))migrateAgentJsonPredicatesInTransaction(e);if(a<27&&r>=27){const r=migrateOutboxEnqueueSequenceInTransaction(e);if(r!==null)agentDbLog.info(`agent outbox enqueue sequence rebuilt`,{agentId:t,pathname:n,elapsedMs:r})}if(crossesVersion(28))migrateAgentWriteLayoutInTransaction(e);if(crossesVersion(29))e.exec(AGENT_INDEX_RETIREMENT_SQL);if(y)migrateAgentTrajectoryStorageInTransaction(e);if(crossesVersion(31))e.exec(AGENT_MEMORY_REVISION_SQL);if(crossesVersion(37))e.exec(AGENT_COLD_ARCHIVE_CHUNKS_SQL);if(crossesVersion(39))migrateAgentColdNavigationInTransaction(e);if(crossesVersion(40))e.exec(AGENT_CREATION_OPERATIONS_SQL);if(crossesVersion(41))e.exec(AGENT_ACTIVE_EVENT_FACTS_SQL);if(crossesVersion(42))e.exec(AGENT_TOOL_USAGE_SQL);if(crossesVersion(43))migrateAgentPendingInputEndingsInTransaction(e);migrateSessionAccessVersionSteps(e,crossesVersion);if(a<25)repairCanonicalSqliteIndexes(e,n,l,{checkRebuiltTables:f});finishAgentSchemaMigration(e,t,n,r,l,h,assertMigration,{tables:m&&s?resolveSchemaMigrationIntegrityTables(u):void 0,foreignKeyTables:h&&s!==`full`&&a>0?resolveSchemaMigrationIntegrityTables(u).filter(t=>tableExists(e,t)):void 0})};if(a>=25&&a<r){assertAgentSchemaVersion(e,{agentId:t,pathname:n,version:a},getOpenClawAgentMigrationSchema(a));if(!o)ensureSessionAdditiveColumns(e);finishStorageMigration();return}if(a<r&&a>=21-1&&a<25&&r>=21){if(a>=21){migrateRetiredAgentStateLeaseSchema(e,n,r);ensureSessionAdditiveColumns(e);ensureSessionEntryValidityProjection(e);ensureLegacySessionEntryValidityTriggers(e);ensureSessionKeyContractSchemaInTransaction(e);if(hasPendingMemoryChunkMetadataMigration(e))migrateMemoryChunkMetadataSchema(e)}const i=getOpenClawAgentMigrationSchema(a);repairCanonicalSqliteIndexes(e,n,i,{checkRebuiltTables:f});assertAgentSchemaVersion(e,{agentId:t,pathname:n,version:a},i);if(a<21){e.exec(canonicalSessionValidationSchemaSql(S));if(!g)seedCanonicalSessionValidationPending(e)}finishStorageMigration();return}if(a===17){ensureSessionAdditiveColumns(e);ensureLegacySessionEntryValidityTriggers(e);if(s)assertSqliteIntegrity(e,n,resolveSchemaMigrationIntegrityCheck(u,s));migrateMemoryChunkMetadataSchema(e);assertOpenClawAgentSchemaContains(e,n,getOpenClawAgentMigrationSchema(a),`legacy`,true)}migrateRetiredAgentStateLeaseSchema(e,n,r);if(a===r){ensureSessionAdditiveColumns(e);ensureSessionEntryValidityProjection(e);ensureSessionKeyContractSchemaInTransaction(e);ensureSessionReactionsSchemaInTransaction(e);if(hasPendingMemoryChunkMetadataMigration(e)){migrateMemoryChunkMetadataSchema(e);e.exec(l)}repairCanonicalSqliteIndexes(e,n,l,{checkRebuiltTables:f});if(a===16)repairAndAssertOpenClawAgentV16Validity(e,n,l);persistAgentSchemaMetadata(e,t,r,agentReaderFloor({version:a,minReader:i?.minReader},r));assertAgentSchemaVersion(e,{agentId:t,pathname:n,version:r},l);assertAgentDatabaseMaintenanceAuthorityIfPresent();return}else if(a===14)repairAndAssertOpenClawAgentV14SchemaForMigration(e,{agentId:t,pathname:n});renewAgentDatabaseMaintenanceAuthorityIfPresent();migrateMemoryIndexSourcesIdentity(e);migrateOpenClawAgentSchema(e);migrateConversationDeliveryTargetColumn(e);if(a<11)backfillSessionConversations(e);migrateSessionNodesAndWindows(e,a);renewAgentDatabaseMaintenanceAuthorityIfPresent();ensureSessionAdditiveColumns(e);if(r>=18&&a<18)migrateSessionParticipantsSchema(e,n);if(r>=19)migrateSessionCreatorNamespaces(e,a);ensureSessionEntryValidityProjection(e);renewAgentDatabaseMaintenanceAuthorityIfPresent();e.exec(S);if(a!==17)migrateMemoryChunkMetadataSchema(e);if(a<r)ensureOpenClawAgentBoardSchemaInTransaction(e);migrateSessionTranscriptGenerations(e,a);migrateSessionTranscriptActiveProjection(e,a);if(a<11)migrateSqliteSchemaToStrictInTransaction(e,S,{databaseLabel:n,integrityCheck:s});if(a<21&&r>=21&&!g)seedCanonicalSessionValidationPending(e);finishStorageMigration()};runSqliteImmediateTransactionSync(e,mutate,{databaseLabel:n,operationLabel:`agent.schema.ensure`,withCommit:i})}finally{if(e.isOpen)e.exec(`PRAGMA foreign_keys = ON;`)}if(d&&(isSqliteSchemaAdmissionCold(e)||getAdmittedSqliteSchemaFacts(e))){admitSqliteSchema(e);adoptCanonicalSessionValidationSchema(e)}for(const e of c){const n=`Agent ${t}: ${e}`;agentDbLog.warn(n);a?.(n)}}function ensureOpenClawAgentDatabaseSchema(e,t){runSqliteIntegrityOperationSync(ensureOpenClawAgentDatabaseSchemaSteps(e,t))}function*ensureOpenClawAgentDatabaseSchemaSteps(e,t){const n=normalizeAgentId(t.agentId);const r={...t,agentId:n};const i=e.location()??resolveOpenClawAgentSqlitePath(r);if(!t.versionMigrationOnly)revokeSqliteDatabaseAdmissions(e);const a=readSqliteUserVersion(e);const o=!t.integrityCheck&&a>0&&a<48&&readOpenClawDatabaseQuarantineFailure(`agent`,i,{env:r.env,fresh:true});if(o)throw o;if(getOpenClawDatabaseMaintenanceScope()?.ownsSchemaMaintenance&&agentDatabaseMaintenanceAuthority.getStore()){const t=readSqliteUserVersion(e);if(t>0&&t<48){assertAgentDatabaseMaintenanceAuthority();normalizeSqliteText(e)}}assertExistingAgentSchemaOwner(readExistingAgentSchemaMeta(e),n,i);const s=assertSupportedAgentSchemaVersion(e,i);if(s<48)assertSupportedAgentMigrationSchemas(e,i,s);const c=r.register===true&&isPersistentOpenClawAgentDatabasePath(i,r.env)?prepareAgentDeletionPathFence({agentId:n,path:i},{env:r.env},`maintenance`):void 0;const withRegistrationFence=e=>{if(!c)return e();return runOpenClawStateWriteTransaction(r=>{const a=agentDatabaseMaintenanceAuthority.getStore()?.authority.holdWriteFence?.(r.db);assertAgentDeletionRecoveryAllowsMutation(r,i);assertAgentDeletionPathFence(r,c);const o=e();const s=a?.renew();if(s){const e=`Agent ${n}: ${s}`;agentDbLog.warn(e);t.onMigrationWarning?.(e)}return o},{env:r.env,initializationAgentPaths:[i]})};withRegistrationFence(()=>void 0);if(e.location()&&!t.versionMigrationOnly)invalidateOpenClawAgentDatabaseIntegrityBeforeMutation(i);ensureOpenClawAgentDatabasePermissions(i,r);setSqliteBusyTimeout(e,OPENCLAW_SQLITE_BUSY_TIMEOUT_MS);assertSupportedAgentSchemaVersion(e,i);assertExistingAgentSchemaOwner(readExistingAgentSchemaMeta(e),n,i);const withIntegrityMutation=t=>c?runSqliteImmediateTransactionSync(e,t,{databaseLabel:i,operationLabel:`agent.schema.integrity`,withCommit:withRegistrationFence}):t();if(!t.versionMigrationOnly&&readSqliteUserVersion(e)!==17){const r=agentDatabaseIntegrityBeforeMutationSteps(e,n,i,{integrityCheck:t.integrityCheck});try{let e=withIntegrityMutation(()=>r.next());while(!e.done){let t;try{yield e.value}catch(e){t={error:e}}e=withIntegrityMutation(()=>t?r.throw(t.error):r.next())}}finally{r.return(false)}}configureSqlitePreSchemaPragmas(e,{busyTimeoutMs:OPENCLAW_SQLITE_BUSY_TIMEOUT_MS});ensureAgentSchema(e,n,i,48,withRegistrationFence,t.onMigrationWarning,t.versionMigrationOnly,t.integrityCheck);if(t.versionMigrationOnly)return;ensureOpenClawAgentDatabasePermissions(i,r);const l=admitOpenClawAgentDatabaseSchema(e,{agentId:n,path:i});if(r.register===true)registerOpenClawAgentDatabase({agentId:n,path:i,env:t.env,admittedDb:l,schemaVersion:readSqliteUserVersion(e)})}export{agentDatabaseIntegrityBeforeMutationSteps as a,admitOpenClawAgentDatabaseSchema as i,ensureOpenClawAgentDatabaseSchema as n,agentDatabasePermissionsNeedRepair as o,ensureOpenClawAgentDatabaseSchemaSteps as r,ensureOpenClawAgentDatabasePermissions as s,ensureAgentSchema as t};