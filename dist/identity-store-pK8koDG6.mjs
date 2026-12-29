import{a as executeSqliteQueryTakeFirstSync,i as executeSqliteQuerySync,s as getNodeSqliteKysely}from"./kysely-sync-D1tYowX1.mjs";import{a as tableExists,o as tableHasColumn}from"./openclaw-state-db-schema-helpers-C9u0ZZnL.mjs";import{n as openNodeSqliteDatabase}from"./node-sqlite-6evGY-9c.mjs";import{f as observeConnection}from"./sqlite-transaction-fVk8LpeZ.mjs";import{r as runSqliteImmediateTransactionSync}from"./sqlite-worker-runtime-CZvvUeDN.mjs";import{r as syncKnowledgeDirectory,t as Manifest}from"./store-manifest-DHsdj1p5.mjs";import{closeSync,constants,lstatSync,openSync,realpathSync}from"node:fs";import path from"node:path";import{Check}from"typebox/value";
//!extensions/knowledge/src/storage-schema.ts
var UnrecognizedSchema=class extends Error{};function stampedVersion(e,t){if(!tableExists(e,`knowledge_schema`))return;return executeSqliteQueryTakeFirstSync(e,getNodeSqliteKysely(e).selectFrom(`knowledge_schema`).select(`version`).where(`store`,`=`,t))?.version}function isKnowledgeSchemaCurrent(e,t){return stampedVersion(e,t.store)===t.steps.at(-1).version}function ensureKnowledgeSchema(e,t){const n=t.steps.at(-1).version;const r=stampedVersion(e,t.store);if(r===n)return;if(r!==void 0&&r>n)throw new UnrecognizedSchema(`Knowledge ${t.store} database uses a newer schema.`);runSqliteImmediateTransactionSync(e,()=>{const r=stampedVersion(e,t.store)??t.detect(e);if(r===void 0||r>n)throw new UnrecognizedSchema(`Not a recognized Knowledge ${t.store} database.`);for(const n of t.steps)if(n.version>r)n.apply(e);e.exec(`CREATE TABLE IF NOT EXISTS knowledge_schema (store TEXT PRIMARY KEY, version INTEGER NOT NULL) STRICT`);executeSqliteQuerySync(e,getNodeSqliteKysely(e).insertInto(`knowledge_schema`).values({store:t.store,version:n}).onConflict(e=>e.column(`store`).doUpdateSet({version:n})))},{operationLabel:`knowledge.schema.${t.store}`})}
//!extensions/knowledge/src/identity-store.ts
const BUSY_TIMEOUT_MS=5e3;const unavailable=()=>/* @__PURE__ */ new Error(`Knowledge identity checkpoint unavailable; preserve the database and resolve recovery before reading.`);const stateSchema=(e=false)=>({store:`state`,steps:[{version:1,apply:e=>e.exec(`CREATE TABLE identities (agent_key TEXT PRIMARY KEY, manifest TEXT NOT NULL) STRICT`)},{version:2,apply:e=>e.exec(`CREATE TABLE IF NOT EXISTS mutations (
          scope TEXT NOT NULL, request TEXT NOT NULL, intent TEXT NOT NULL,
          state TEXT NOT NULL, plan TEXT NOT NULL, receipt TEXT NOT NULL,
          PRIMARY KEY(scope, request)
        ) STRICT;
        CREATE TABLE IF NOT EXISTS observations (
          scope TEXT NOT NULL, id TEXT NOT NULL, path TEXT NOT NULL, hash TEXT NOT NULL,
          revision INTEGER NOT NULL, raw TEXT NOT NULL, PRIMARY KEY(scope,id)
        ) STRICT;
        CREATE TABLE IF NOT EXISTS history (
          sequence INTEGER PRIMARY KEY, scope TEXT NOT NULL, id TEXT NOT NULL,
          provenance TEXT NOT NULL, at TEXT NOT NULL, path TEXT NOT NULL,
          revision INTEGER NOT NULL, hash TEXT NOT NULL, raw TEXT NOT NULL
        ) STRICT;`)},{version:3,apply:e=>e.exec(`CREATE TABLE git_jobs (
          sequence INTEGER PRIMARY KEY, scope TEXT NOT NULL, token TEXT NOT NULL UNIQUE,
          batch TEXT NOT NULL, state TEXT NOT NULL, commit_id TEXT, message TEXT NOT NULL
        ) STRICT;
        CREATE TABLE git_files (scope TEXT NOT NULL, path TEXT NOT NULL, hash TEXT NOT NULL, PRIMARY KEY(scope,path)) STRICT;`)},{version:4,apply:e=>e.exec(`CREATE TABLE attachment_uploads (
          scope TEXT NOT NULL, request TEXT NOT NULL, metadata TEXT NOT NULL,
          received INTEGER NOT NULL, receipt TEXT, PRIMARY KEY(scope,request)
        ) STRICT;
        CREATE TABLE attachment_chunks (
          scope TEXT NOT NULL, request TEXT NOT NULL, offset INTEGER NOT NULL,
          hash TEXT NOT NULL, size INTEGER NOT NULL, final INTEGER NOT NULL, data BLOB,
          PRIMARY KEY(scope,request,offset)
        ) STRICT;`)},{version:5,apply:e=>e.exec(`ALTER TABLE history ADD COLUMN agent_id TEXT`)}],detect:t=>{if(!tableExists(t,`identities`))return e?0:void 0;if(!tableExists(t,`mutations`))return 1;if(!tableExists(t,`git_jobs`))return 2;if(!tableExists(t,`attachment_uploads`))return 3;return tableHasColumn(t,`history`,`agent_id`)?5:4}});function installAdditiveTables(e){e.exec(`CREATE INDEX IF NOT EXISTS mutations_unsettled ON mutations(scope) WHERE state!='published';
    CREATE TABLE IF NOT EXISTS claim_publications_v1 (
      scope TEXT NOT NULL, request TEXT NOT NULL, publication TEXT NOT NULL, ordinal INTEGER NOT NULL, plan TEXT,
      PRIMARY KEY(scope,request), UNIQUE(scope,publication,ordinal)
    ) STRICT;
    CREATE TABLE IF NOT EXISTS claim_git_originals_v1 (
      scope TEXT NOT NULL, token TEXT NOT NULL, hash TEXT NOT NULL, part INTEGER NOT NULL, data BLOB NOT NULL,
      PRIMARY KEY(scope,token,hash,part)
    ) STRICT;
    CREATE TRIGGER IF NOT EXISTS release_claim_git_originals_v1 AFTER UPDATE OF state ON git_jobs
      WHEN NEW.state='committed' BEGIN
        DELETE FROM claim_git_originals_v1 WHERE scope=NEW.scope AND token=NEW.token;
      END;
    CREATE INDEX IF NOT EXISTS history_record_snapshot ON history(scope,id,hash,revision,provenance,sequence);
    CREATE INDEX IF NOT EXISTS history_scope_sequence ON history(scope,sequence);
    CREATE INDEX IF NOT EXISTS history_record_sequence ON history(scope,id,sequence);
    CREATE TABLE IF NOT EXISTS lifecycle_guards_v1 (binding TEXT NOT NULL, id TEXT NOT NULL, lifecycle TEXT NOT NULL, metadata TEXT NOT NULL, PRIMARY KEY(binding,id)) STRICT;
    CREATE TABLE IF NOT EXISTS keyword_withdrawals_v1 (binding TEXT NOT NULL, id TEXT NOT NULL, PRIMARY KEY(binding,id)) STRICT;
    CREATE TABLE IF NOT EXISTS keyword_state_v1 (binding TEXT PRIMARY KEY, snapshot TEXT NOT NULL, indexed_at TEXT NOT NULL) STRICT;
    CREATE TABLE IF NOT EXISTS recent_requests_v1 (
      scope TEXT NOT NULL, request TEXT NOT NULL, operation TEXT, target_id TEXT, at TEXT, reason TEXT, replacement_id TEXT,
      PRIMARY KEY(scope,request)
    );
    CREATE TABLE IF NOT EXISTS recent_records_v1 (
      scope TEXT NOT NULL, request TEXT NOT NULL, ordinal INTEGER NOT NULL, id TEXT, hash TEXT, revision, actor TEXT, kind TEXT, type TEXT, title TEXT,
      PRIMARY KEY(scope,request,ordinal)
    );
    CREATE TABLE IF NOT EXISTS session_activity (
      sequence INTEGER PRIMARY KEY, scope TEXT NOT NULL, agent_id TEXT NOT NULL,
      session_key TEXT NOT NULL, session_id TEXT NOT NULL, call_id TEXT NOT NULL,
      operation TEXT NOT NULL, action TEXT NOT NULL, at TEXT NOT NULL,
      record_id TEXT NOT NULL, revision INTEGER NOT NULL,
      UNIQUE(scope,agent_id,session_id,call_id,operation,action,record_id,revision)
    ) STRICT;
    CREATE INDEX IF NOT EXISTS session_activity_session ON session_activity(scope,agent_id,session_key,session_id,sequence);
    CREATE TABLE IF NOT EXISTS scribe_checkpoints_v1 (
      scope TEXT NOT NULL, agent_id TEXT NOT NULL, scribe TEXT NOT NULL, key TEXT NOT NULL,
      state TEXT NOT NULL, updated_at INTEGER NOT NULL, expires_at INTEGER,
      PRIMARY KEY(scope,agent_id,scribe,key)
    ) STRICT;`)}const admitted=/* @__PURE__ */ new Set;var SqliteIdentityStore=class{constructor(e,t){this.filename=e;this.activeDepth=0;this.keepOpenMs=Math.max(0,t?.keepOpenMs??0)}close(){const e=this.retained;this.retained=void 0;if(!e)return;if(e.timer){clearTimeout(e.timer);e.timer=void 0}if(e.db.isOpen)e.db.close()}scheduleIdleClose(){const e=this.retained;if(!e||this.keepOpenMs<=0||this.activeDepth>0)return;if(e.timer)clearTimeout(e.timer);e.timer=setTimeout(()=>{if(this.retained===e&&this.activeDepth===0)this.close()},this.keepOpenMs);e.timer.unref?.()}withDatabase(e){try{if(realpathSync(path.dirname(this.filename))!==path.dirname(this.filename)){this.close();throw unavailable()}}catch{this.close();throw unavailable()}const t=this.retained;if(t){let n;try{n=lstatSync(this.filename)}catch{n=void 0}if(n&&n.isFile()&&!n.isSymbolicLink()&&n.nlink===1&&n.dev===t.dev&&n.ino===t.ino&&t.db.isOpen&&admitted.has(`${n.dev}:${n.ino}`)&&isKnowledgeSchemaCurrent(t.db,stateSchema())){if(t.timer){clearTimeout(t.timer);t.timer=void 0}this.activeDepth+=1;try{return e(t.db)}finally{this.activeDepth-=1;if(!t.db.isOpen||t.db.isTransaction)this.close();else this.scheduleIdleClose()}}this.close()}let n=false;try{const e=openSync(this.filename,constants.O_CREAT|constants.O_EXCL|constants.O_WRONLY|constants.O_NOFOLLOW,384);closeSync(e);n=true}catch(e){if(e.code!==`EEXIST`)throw unavailable()}const r=lstatSync(this.filename);if(!r.isFile()||r.isSymbolicLink()||r.nlink!==1)throw unavailable();const i=observeConnection(openNodeSqliteDatabase(this.filename,{timeout:BUSY_TIMEOUT_MS}));let a;this.activeDepth+=1;try{const t=isKnowledgeSchemaCurrent(i,stateSchema());const o=lstatSync(this.filename);if(r.dev!==o.dev||r.ino!==o.ino||o.nlink!==1)throw unavailable();const s=`${o.dev}:${o.ino}`;if(n||!admitted.has(s)||!t){this.admit(i,n,o.size===0);admitted.add(s)}a={dev:o.dev,ino:o.ino};return e(i)}finally{this.activeDepth-=1;if(a&&this.keepOpenMs>0&&!this.retained&&i.isOpen&&!i.isTransaction){this.retained={db:i,dev:a.dev,ino:a.ino};this.scheduleIdleClose()}else if(i.isOpen)i.close()}}admit(e,t,n){try{ensureKnowledgeSchema(e,stateSchema(n))}catch(e){throw e instanceof UnrecognizedSchema?unavailable():e}if(t)syncKnowledgeDirectory(path.dirname(this.filename));installAdditiveTables(e)}async lookup(e){return this.withDatabase(t=>{const n=t.prepare(`SELECT manifest FROM identities WHERE agent_key = ?`).get(e);if(!n)return;const r=JSON.parse(String(n.manifest));if(!Check(Manifest,r))throw unavailable();return r})}async registerIfAbsent(e,t){if(!Check(Manifest,t))throw unavailable();return this.withDatabase(n=>registerIdentity(n,e,JSON.stringify(t)))}};function registerIdentity(e,t,n){return executeSqliteQuerySync(e,getNodeSqliteKysely(e).insertInto(`identities`).values({agent_key:t,manifest:n}).onConflict(e=>e.doNothing())).numAffectedRows===1n}export{ensureKnowledgeSchema as a,UnrecognizedSchema as i,registerIdentity as n,isKnowledgeSchemaCurrent as o,stateSchema as r,SqliteIdentityStore as t};