import{n as e}from"./worker-chunk-Du4wjDfF.mjs";import{l as t,s as n}from"./worker-chunk-CVUJAyi8.mjs";import{f as r,n as i}from"./worker-chunk-DX8-jinn.mjs";import{n as a,r as o}from"./worker-chunk-BELuyL3Z.mjs";import{i as s}from"./worker-chunk-CUmLGNwH.mjs";import{At as c,Ft as l,Nt as ee,Rt as u,St as d,m as te,xt as f,zt as ne}from"./worker-chunk-wIRM5ETt.mjs";import{o as p,t as m}from"./worker-chunk-DBPe0gM1.mjs";import"./worker-chunk-DhldO1WL.mjs";import{i as re,o as h,u as ie}from"./worker-chunk-BTvIYCqv.mjs";import{i as g,n as ae,o as _,s as oe}from"./worker-chunk-C5bBMP57.mjs";import{t as se}from"./worker-chunk-BKu0DncO.mjs";import{n as v,o as y}from"./worker-chunk-B8g_GgmN.mjs";import{i as ce,r as le}from"./worker-chunk-BHRVh8Hf.mjs";import{a as b,c as ue,d as de,f as fe,i as x,l as pe,n as me,o as he,p as ge,r as _e,t as S,u as ve}from"./worker-chunk-xy-vsoPQ.mjs";import{l as ye,t as be}from"./worker-chunk-I-VK57df.mjs";import{n as xe,r as C}from"./worker-chunk-usQSoah7.mjs";import{n as Se}from"./worker-chunk-Dx_KUGEI.mjs";import{n as w,t as T}from"./worker-chunk-cIIW0jIq.mjs";import{A as Ce,E as we,F as Te,G as Ee,I as De,K as Oe,T as ke,V as Ae,X as je,Z as Me,g as Ne,k as Pe,p as Fe,x as Ie,y as Le,z as Re}from"./worker-chunk-DZ6XXfrs.mjs";var E=e((()=>{Se(),le(),ye(),ie(),w(),te(),v(),s(),g(),fe()}));function ensureMemoryChunkProvenance(e){let ensure=()=>{let t=h(e);(t?t.triggers.has(O):se(e)(`memory_index_chunks`)?.triggers.some(({name:e})=>e===O))&&e.exec(`DROP TRIGGER ${O}`),Be(e),backfillMemoryChunkProvenance(e)};e.isTransaction?ensure():y(e,ensure)}function backfillMemoryChunkProvenance(e){let backfill=()=>{let t=e.prepare(`
      WITH missing AS MATERIALIZED (${Ve}),
      affected AS MATERIALIZED (
        SELECT chunk.path, chunk.source
        FROM missing
        CROSS JOIN memory_index_chunks AS chunk ON chunk.id = missing.id
      )
      UPDATE memory_index_sources
      SET hash = ''
      WHERE EXISTS (
        SELECT 1
        FROM affected
        WHERE affected.path = memory_index_sources.path
          AND affected.source IS memory_index_sources.source
      )
    `).run().changes;e.exec(`
      WITH missing AS MATERIALIZED (${Ve})
      INSERT OR IGNORE INTO ${D} (
        chunk_id, origin_class, session_kind, observed_at
      )
      SELECT chunk.id, 'untrusted', 'unknown', chunk.updated_at
      FROM missing
      JOIN memory_index_chunks AS chunk ON chunk.id = missing.id;
    `),t>0&&e.exec(`UPDATE memory_index_state SET revision = revision + 1 WHERE id = 1`)};e.isTransaction?backfill():y(e,backfill)}var D,ze,Be,O,Ve,k=e((()=>{E(),D=`memory_index_chunk_provenance`,ze=`
  CREATE TABLE IF NOT EXISTS ${D} (
    chunk_id TEXT PRIMARY KEY,
    origin_class TEXT NOT NULL CHECK (origin_class IN ('owner', 'agent', 'untrusted', 'system')),
    session_kind TEXT NOT NULL CHECK (session_kind IN ('interactive', 'cron', 'heartbeat', 'subagent', 'unknown')),
    observed_at INTEGER NOT NULL,
    supersedes_key TEXT,
    FOREIGN KEY (chunk_id) REFERENCES memory_index_chunks(id) ON DELETE CASCADE
  ) STRICT;
`,Be=T(()=>ze,{tables:[D]}),O=`memory_index_chunk_provenance_after_insert`,Ve=`
  SELECT chunk.id
  FROM memory_index_chunks AS chunk
  LEFT JOIN ${D} AS provenance
    ON provenance.chunk_id = chunk.id
  WHERE provenance.chunk_id IS NULL
`}));function readMemoryChunkColumns(e){let t=e.prepare(`PRAGMA table_info(${A})`).all();return new Set(t.flatMap(e=>typeof e.name==`string`?[e.name]:[]))}function tableExists$1(e,t){return!!e.prepare(`SELECT 1 FROM sqlite_schema WHERE type = 'table' AND name = ? LIMIT 1`).get(t)}function legacyRecallMetadataColumns(e){let t=readMemoryChunkColumns(e);return[`importance`,`triggers`,`project_key`].filter(e=>t.has(e))}function hasLegacyMemoryRecallMetadataColumns(e){return legacyRecallMetadataColumns(e).length>0}function ensureMemoryRecallMetadataSchema(e){if(legacyRecallMetadataColumns(e).length===0&&tableExists$1(e,`memory_index_chunk_recall_metadata`))return;let ensure=()=>{e.exec(He);let t=new Set(legacyRecallMetadataColumns(e));if(t.size===0)return;let n=t.has(`importance`)?`importance`:`NULL`,r=t.has(`triggers`)?`triggers`:`NULL`,i=t.has(`project_key`)?`project_key`:`NULL`;e.exec(`
      INSERT INTO ${j} (
        chunk_id, importance, triggers, project_key
      )
      SELECT id, ${n}, ${r}, ${i}
      FROM ${A}
      WHERE ${n} IS NOT NULL
         OR ${r} IS NOT NULL
         OR ${i} IS NOT NULL
      ON CONFLICT(chunk_id) DO UPDATE SET
        importance=excluded.importance,
        triggers=excluded.triggers,
        project_key=excluded.project_key;
    `);for(let n of[`project_key`,`triggers`,`importance`])t.has(n)&&e.exec(`ALTER TABLE ${A} DROP COLUMN ${n}`)};e.isTransaction?ensure():y(e,ensure)}var A,j,He,M=e((()=>{E(),A=`memory_index_chunks`,j=`memory_index_chunk_recall_metadata`,He=`
  CREATE TABLE IF NOT EXISTS ${j} (
    chunk_id TEXT PRIMARY KEY,
    importance INTEGER CHECK (importance IS NULL OR importance BETWEEN 1 AND 10),
    triggers TEXT,
    project_key TEXT,
    FOREIGN KEY (chunk_id) REFERENCES ${A}(id) ON DELETE CASCADE
  ) STRICT;
`}));function formatErrorMessage(e){return n(e,{redact:r})}var Ue=e((()=>{t(),i()}));function buildMemoryEmbeddingCacheSchema(e){return`
    CREATE TABLE IF NOT EXISTS ${e} (
      provider TEXT NOT NULL,
      model TEXT NOT NULL,
      provider_key TEXT NOT NULL,
      hash TEXT NOT NULL,
      embedding BLOB NOT NULL,
      dims INTEGER,
      updated_at INTEGER NOT NULL,
      PRIMARY KEY (provider, model, provider_key, hash)
    ) STRICT;
  `}function legacyCacheSchema(e){return`CREATE TABLE IF NOT EXISTS ${e} (
    provider TEXT NOT NULL,
    model TEXT NOT NULL,
    provider_key TEXT NOT NULL,
    hash TEXT NOT NULL,
    embedding TEXT NOT NULL,
    dims INTEGER,
    updated_at INTEGER NOT NULL,
    PRIMARY KEY (provider, model, provider_key, hash)
  ) STRICT;`}function buildMemoryStorageSchema(e){let t=e.chunks?e.legacy?qe:F:e.legacy?legacyCacheSchema(e.table):buildMemoryEmbeddingCacheSchema(e.table),n=I.filter(([t])=>e.inlineRecallColumns?.includes(t));return e.chunks&&n.length>0&&(t=t.replace(`updated_at INTEGER NOT NULL`,`updated_at INTEGER NOT NULL,\n${n.map(([,e])=>e).join(`,
`)}`)),e.strict||(t=t.replace(`) STRICT;`,`);`)),t+memoryStorageIndexes(e.table,e.chunks).map(t=>`CREATE INDEX ${t.name} ON ${e.table}(${t.columns});`).join(`
`)}function memoryStorageIndexes(e,t){return t?Je:[{name:e===`memory_embedding_cache`?`idx_memory_embedding_cache_updated_at`:`idx_embedding_cache_updated_at`,columns:`updated_at`}]}var N,P,We,Ge,F,Ke,qe,Je,I,L=e((()=>{k(),M(),E(),N=`memory_index_meta`,P=`memory_embedding_cache`,We=`memory_index_state`,Ge=`memory_index_chunks_vec`,F=`
  CREATE TABLE IF NOT EXISTS ${me} (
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
`,Ke=[Ge,_e,x,j,D,me,b,N,P,We],qe=`
  CREATE TABLE IF NOT EXISTS memory_index_chunks (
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
  ) STRICT;
`,Je=[{name:`idx_memory_index_chunks_path_source`,columns:`path, source`},{name:`idx_memory_index_chunks_path`,columns:`path`},{name:`idx_memory_index_chunks_source`,columns:`source`}],I=[[`importance`,`importance INTEGER CHECK (importance IS NULL OR importance BETWEEN 1 AND 10)`],[`triggers`,`triggers TEXT`],[`project_key`,`project_key TEXT`]]}));function memorySchemaSource(e,t){if(t===`memory_embedding_cache`)return e;let n=ce(e);if(!n)throw Error(`Memory schema has no generated catalog; run pnpm db:postgres:gen.`);let rename=e=>e.replaceAll(P,t);return{views:n.views,tables:n.tables.map(e=>e.name===`memory_embedding_cache`?{...e,name:t,sql:e.sql===null?null:rename(e.sql),indexes:e.indexes.map(e=>({...e,name:e.name===`idx_memory_embedding_cache_updated_at`?`idx_embedding_cache_updated_at`:rename(e.name),sql:e.sql===null?null:rename(e.sql).replace(`idx_${t}_updated_at`,`idx_embedding_cache_updated_at`)}))}:e)}}var Ye=e((()=>{L(),E()}));function encodeMemoryEmbedding(e){let t=new Uint8Array(e.length*8),n=new DataView(t.buffer);for(let t=0;t<e.length;t+=1){let r=e[t];if(typeof r!=`number`||!Number.isFinite(r))throw Error(`Memory embeddings require finite numeric coordinates`);n.setFloat64(t*8,r,!0)}return t}function decodeMemoryEmbedding(e){if(e.byteLength%8!=0)return[];let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=[];for(let r=0;r<e.byteLength;r+=8){let e=t.getFloat64(r,!0);if(!Number.isFinite(e))return[];n.push(e)}return n}var Xe=e((()=>{}));function storageShape(e,t,n,r){let i=columns(e,t);if(i.size===0)return`absent`;let a=i.get(`embedding`)===`TEXT`?`legacy`:i.get(`embedding`)===`BLOB`?`binary`:void 0;if(!a||n&&i.has(`chunk_rowid`)!==(a===`binary`))throw Error(`Unsupported partial memory storage schema: ${t}`);let o=a!==`legacy`||e.prepare(`SELECT strict FROM pragma_table_list WHERE schema = 'main' AND name = ?`).get(t)?.strict!==0,s=memoryStorageIndexes(t,n),c=buildMemoryStorageSchema({table:n?t:P,chunks:n,legacy:a===`legacy`,strict:o,inlineRecallColumns:I.filter(([e])=>i.has(e)).map(([e])=>e)});return be(e,`memory storage ${t}`,memorySchemaSource(c,n?P:t),{allowCompatibleAdditiveColumns:a===`binary`,allowedMissingIndexes:s.map(e=>e.name),optionalCanonicalTriggerGroups:n?[{tableName:t,triggers:R},{tableName:t,triggers:S}]:[]},r),a===`legacy`&&assertKnownRebuildDependents(e,t,s.map(e=>e.name),n?[...R.map(e=>e.name),...S.map(e=>e.name)]:[]),a}function assertKnownRebuildDependents(e,t,n,r){let i=/* @__PURE__ */ new Set([...n,...r]),a=e.prepare(`
    SELECT type, name, tbl_name FROM main.sqlite_schema
    WHERE (type IN ('trigger', 'index') AND tbl_name = ? AND sql IS NOT NULL)
       OR (type IN ('view', 'trigger') AND instr(lower(sql), ?) > 0)
  `).all(t,t).find(e=>e.tbl_name!==t||!i.has(String(e.name)));if(a)throw Error(`Memory storage migration cannot rebuild unknown ${String(a.type)} ${String(a.name)} on ${t}`);for(let n of e.prepare(`SELECT name FROM main.sqlite_schema WHERE type = 'table'`).all()){let r=String(n.name),i=e.prepare(`PRAGMA main.foreign_key_list("${r.replaceAll(`"`,`""`)}")`).all().filter(e=>e.table===t),a=t===`memory_index_chunks`&&[`memory_index_chunk_provenance`,`memory_index_chunk_recall_metadata`].includes(r);if(i.some(e=>!a||e.from!==`chunk_id`||e.to!==`id`||e.on_delete!==`CASCADE`||e.on_update!==`NO ACTION`))throw Error(`Memory storage migration cannot rebuild ${t} referenced by an unknown foreign key in ${r}`)}}function storageShapes(e,t){let n=re(e)?se(e):void 0;return{chunks:storageShape(e,`memory_index_chunks`,!0,n),cache:storageShape(e,t,!1,n)}}function assertBinaryEmbeddings(e,t){let n=e.prepare(`SELECT openclaw_memory_embedding_blob_valid(embedding) AS valid FROM ${t}`);for(let e of n.iterate())if(e.valid===0)throw Error(`Memory storage migration found invalid binary embeddings in ${t}`)}function copyMemoryStorageRows(e,t,n){let r=e.prepare(`SELECT rowid AS storage_rowid FROM ${t}`);r.setReadBigInts(!0);let i=e.prepare(n);i.setReadBigInts(!0);for(let e of r.iterate()){if(typeof e.storage_rowid!=`bigint`)throw Error(`Invalid memory storage identity during migration`);i.run(e.storage_rowid)}}function markInvalidMemoryEmbeddings(e,t){let n=e.prepare(t);n.setReadBigInts(!0);let r=e.prepare(`
    UPDATE main.memory_index_sources SET hash = ''
    WHERE (path, source) IN (
      SELECT path, source FROM main.memory_index_chunks WHERE rowid = ?
    )`);r.setReadBigInts(!0);let i=!1;for(let e of n.iterate())if(e.valid===0){if(typeof e.storage_rowid!=`bigint`)throw Error(`Invalid memory storage identity during migration`);r.run(e.storage_rowid),i=!0}i&&(e.exec(`
      INSERT INTO main.memory_index_meta (key, value)
      VALUES ('memory_vector_rebuild_v1', '1')
      ON CONFLICT(key) DO UPDATE SET value = excluded.value;
    `),_(e,`memory_index_state`)&&e.exec(`UPDATE main.memory_index_state SET revision = revision + 1 WHERE id = 1`))}function legacyEmbedding(e){if(typeof e==`string`)try{let t=JSON.parse(e);return Array.isArray(t)&&t.every(e=>typeof e==`number`&&Number.isFinite(e))?t:void 0}catch{return}}function copyLegacyMemoryEmbeddingCache(e,t,n,r){let i=1048576,a=e.prepare(`
    SELECT rowid AS storage_rowid,
      CASE WHEN length(CAST(embedding AS BLOB)) <= ${i}
        THEN embedding ELSE NULL END AS embedding
    FROM ${t} WHERE rowid >= ? ORDER BY rowid LIMIT 128
  `);a.setReadBigInts(!0);let o=e.prepare(`
    INSERT INTO ${n} (rowid, provider, model, provider_key, hash, embedding, dims, updated_at)
    SELECT rowid, provider, model, provider_key, hash, ?, dims, updated_at
    FROM ${t} WHERE rowid = ?
  `);o.setReadBigInts(!0);let s=-9223372036854775808n,c=0,l=[];for(;s<=9223372036854775807n;){let e=0;for(let t of a.iterate(s)){if(typeof t.storage_rowid!=`bigint`)throw Error(`Invalid memory storage identity during migration`);r(),s=t.storage_rowid+1n,e+=1;let n=legacyEmbedding(t.embedding??null);n===void 0?(c+=1,l.length<8&&l.push(String(t.storage_rowid))):o.run(encodeMemoryEmbedding(n),t.storage_rowid)}if(e<128)break}return c>0?`Skipped ${c} ${t} rows with invalid embeddings or embeddings larger than ${i} bytes (first rowids: ${l.join(`, `)}). These cache entries will be rebuilt on demand.`:void 0}function registerMemoryEmbeddingMigrationFunctions(e,t){let n=-1/0,renew=()=>{t&&performance.now()-n>=1e3&&(t(),n=performance.now())};return e.function(`openclaw_memory_embedding_from_json`,{deterministic:!0},e=>(renew(),encodeMemoryEmbedding(legacyEmbedding(e)??[]))),e.function(`openclaw_memory_embedding_json_valid`,{deterministic:!0},e=>(renew(),Number(legacyEmbedding(e)!==void 0))),e.function(`openclaw_memory_embedding_blob_valid`,{deterministic:!0},e=>(renew(),Number(e instanceof Uint8Array&&e.byteLength%8==0&&decodeMemoryEmbedding(e).length*8===e.byteLength))),renew}function existingStorageObjects(e,t){return e.prepare(`SELECT sql FROM main.sqlite_schema
    WHERE tbl_name = ? AND type IN ('index', 'trigger') AND sql IS NOT NULL
    ORDER BY type, name`).all(t).map(e=>String(e.sql))}function replaceStorageTable(e,t,n){e.exec(`
    DROP TABLE ${t};
    ALTER TABLE ${t}_storage_migration RENAME TO ${t};
  `);for(let t of n)e.exec(t)}function columns(e,t){return new Map(e.prepare(`SELECT name, type FROM pragma_table_info(?)`).all(t).map(e=>[String(e.name),String(e.type).toUpperCase()]))}function migrateMemoryIndexStorage(e,t={}){let n=t.embeddingCacheTable??`memory_embedding_cache`;if(!/^[A-Za-z_][A-Za-z0-9_]*$/u.test(n))throw Error(`Invalid memory embedding cache table identifier`);let r=storageShapes(e,n),i=r.chunks===`legacy`,a=r.cache===`legacy`;if(!i&&!a)return;let o=Number(e.prepare(`PRAGMA foreign_keys`).get()?.foreign_keys)!==0;if(i&&o&&e.isTransaction)throw Error(`Memory storage migration requires foreign keys disabled before BEGIN`);i&&o&&e.exec(`PRAGMA foreign_keys = OFF`);let s;try{y(e,()=>{let o=registerMemoryEmbeddingMigrationFunctions(e,t.renewAuthority),c=i?existingStorageObjects(e,`memory_index_chunks`):[],l=a?existingStorageObjects(e,n):[];if(r.chunks===`binary`&&assertBinaryEmbeddings(e,`memory_index_chunks`),r.cache===`binary`&&assertBinaryEmbeddings(e,n),i&&(ue(e),ensureMemoryRecallMetadataSchema(e),markInvalidMemoryEmbeddings(e,`
          SELECT rowid AS storage_rowid,
                 openclaw_memory_embedding_json_valid(embedding) AS valid
          FROM memory_index_chunks
        `),e.exec(F.replace(`CREATE TABLE IF NOT EXISTS`,`CREATE TABLE`).replace(`memory_index_chunks`,`memory_index_chunks_storage_migration`)),copyMemoryStorageRows(e,`memory_index_chunks`,`
          INSERT INTO memory_index_chunks_storage_migration (
            chunk_rowid, id, path, source, start_line, end_line, hash, model, text, embedding, updated_at
          )
          SELECT rowid, id, path, source, start_line, end_line, hash, model, text,
                 openclaw_memory_embedding_from_json(embedding), updated_at
          FROM memory_index_chunks WHERE rowid = ?
        `),replaceStorageTable(e,`memory_index_chunks`,c),e.prepare(`SELECT 1 FROM sqlite_schema WHERE type = 'table' AND name = ?`).get(`memory_index_chunks_fts`)&&(ge(e,_e),ve(e))),a){let t=`${n}_storage_migration`;e.exec(buildMemoryEmbeddingCacheSchema(t).replace(`CREATE TABLE IF NOT EXISTS`,`CREATE TABLE`)),s=copyLegacyMemoryEmbeddingCache(e,n,t,o),replaceStorageTable(e,n,l)}if(i){for(let t of[`memory_index_chunk_provenance`,`memory_index_chunk_recall_metadata`])if(columns(e,t).size>0&&e.prepare(`PRAGMA foreign_key_check(${t})`).all().length>0)throw Error(`Memory storage migration failed foreign key validation`)}})}finally{t.renewAuthority&&registerMemoryEmbeddingMigrationFunctions(e),i&&o&&e.exec(`PRAGMA foreign_keys = ON`)}s&&(t.onWarning?t.onWarning(s):process.emitWarning(s))}var R,Ze=e((()=>{Xe(),L(),Ye(),M(),E(),R=[`insert`,`update`,`delete`].map(e=>({name:`memory_index_chunks_revision_after_${e}`,sql:`CREATE TRIGGER IF NOT EXISTS memory_index_chunks_revision_after_${e}
    AFTER ${e.toUpperCase()} ON memory_index_chunks
    BEGIN UPDATE memory_index_state SET revision = revision + 1 WHERE id = 1; END;`}))}));function tableColumnInfo(e,t){let n=h(e);return n&&![...n.tables,...n.views].some(e=>e.toLowerCase()===t.toLowerCase())?[]:e.prepare(`PRAGMA main.table_xinfo(${t})`).all().flatMap(e=>typeof e.name==`string`&&typeof e.type==`string`?[{name:e.name,type:e.type.toUpperCase(),notnull:Number(e.notnull??0),pk:Number(e.pk??0),defaultValue:typeof e.dflt_value==`string`?e.dflt_value:null,hidden:Number(e.hidden??0)}]:[])}function tableHasExactColumns(e,t,n,r){let i=new Set((r??tableColumnInfo(e,t)).map(e=>e.name));return i.size===n.length&&n.every(e=>i.has(e))}function tableHasPrimaryKey(e,t,n,r){let i=(r??tableColumnInfo(e,t)).filter(e=>e.pk>0).toSorted((e,t)=>e.pk-t.pk).map(e=>e.name);return i.length===n.length&&i.every((e,t)=>e===n[t])}function tableHasUniqueIndex(e,t,n){let r=e.prepare(`SELECT name, partial FROM pragma_index_list(?) WHERE "unique" = 1`).all(t);return r.length===1&&r.some(t=>{if(typeof t.name!=`string`||Number(t.partial??0)!==0)return!1;let r=e.prepare(`SELECT cid, name, coll, "desc" AS sort_desc, key FROM pragma_index_xinfo(?) ORDER BY seqno`).all(t.name).filter(e=>Number(e.key??0)===1);return r.length===n.length&&r.every((e,t)=>Number(e.cid??-1)>=0&&e.name===n[t]&&e.coll===`BINARY`&&Number(e.sort_desc??0)===0)})}function tableHasNoDeclaredCollations(e,t){let n=e.prepare(`SELECT sql FROM sqlite_schema WHERE type = 'table' AND name = ?`).get(t);return typeof n?.sql==`string`&&!/\bCOLLATE\b/iu.test(n.sql)}function tableHasSourceColumnContract(e,t,n){return(n??tableColumnInfo(e,`memory_index_sources`)).every(e=>(e.type===$e.get(e.name)||e.name===`mtime`&&e.type===`INTEGER`)&&e.defaultValue===(e.name===`source`?`'memory'`:null)&&e.hidden===0&&(e.name===t||e.notnull===1))}function tableHasIntegerRowIdPrimaryKey(e,t){return(t??tableColumnInfo(e,`memory_index_sources`)).find(e=>e.name===`id`)?.type!==`INTEGER`||!tableHasPrimaryKey(e,`memory_index_sources`,[`id`],t)?!1:e.prepare(`SELECT 1 AS found FROM pragma_index_list(?) WHERE origin = 'pk' LIMIT 1`).get(b)?.found!==1}function tableExists(e,t){let n=h(e);return n?n.tables.has(t):e.prepare(`SELECT 1 AS found FROM sqlite_master WHERE type = 'table' AND name = ?`).get(t)?.found===1}function migrateMemoryIndexSourcesIdentity(e){if(!tableExists(e,`memory_index_sources`))return;let t=re(e)?tableColumnInfo(e,b):void 0;if(tableHasExactColumns(e,`memory_index_sources`,Qe,t)){if(tableHasSourceColumnContract(e,`id`,t)&&tableHasIntegerRowIdPrimaryKey(e,t)&&tableHasNoDeclaredCollations(e,`memory_index_sources`)&&tableHasUniqueIndex(e,`memory_index_sources`,[`path`,`source`]))return;throw Error(`canonical memory source identity schema is invalid`)}if(!tableHasExactColumns(e,`memory_index_sources`,z,t))throw Error(`canonical memory source identity schema is invalid`);let n=tableHasPrimaryKey(e,b,[`path`],t),r=tableHasPrimaryKey(e,b,[`path`,`source`],t);if(!n&&!r||!tableHasSourceColumnContract(e,n?`path`:void 0,t))throw Error(`canonical memory source identity schema is invalid`);let i=tableExists(e,x);e.exec(`SAVEPOINT migrate_memory_index_sources_identity`);try{pe(e),e.exec(`
      DROP TRIGGER IF EXISTS memory_index_sources_revision_after_insert;
      DROP TRIGGER IF EXISTS memory_index_sources_revision_after_update;
      DROP TRIGGER IF EXISTS memory_index_sources_revision_after_delete;

      ALTER TABLE ${b}
        RENAME TO memory_index_sources_identity_migration;
      CREATE TABLE ${b} (
        id INTEGER PRIMARY KEY,
        path TEXT NOT NULL,
        source TEXT NOT NULL DEFAULT 'memory',
        hash TEXT NOT NULL,
        mtime REAL NOT NULL,
        size INTEGER NOT NULL,
        UNIQUE (path, source)
      ) STRICT;
      INSERT INTO ${b} (id, path, source, hash, mtime, size)
      SELECT rowid, path, source, hash, mtime, size
      FROM memory_index_sources_identity_migration;
      DROP TABLE memory_index_sources_identity_migration;
    `),i&&(e.exec(`
        DELETE FROM ${x};
        INSERT INTO ${x} (rowid, path, source)
        SELECT id, path, source FROM ${b};
      `),de(e)),e.exec(`RELEASE migrate_memory_index_sources_identity`)}catch(t){throw e.exec(`ROLLBACK TO migrate_memory_index_sources_identity`),e.exec(`RELEASE migrate_memory_index_sources_identity`),t}}var z,Qe,$e,et=e((()=>{Ue(),L(),Ye(),k(),M(),Ze(),E(),z=[`path`,`source`,`hash`,`mtime`,`size`],Qe=[`id`,...z],$e=/* @__PURE__ */ new Map([[`id`,`INTEGER`],[`path`,`TEXT`],[`source`,`TEXT`],[`hash`,`TEXT`],[`mtime`,`REAL`],[`size`,`INTEGER`]])})),B,tt=e((()=>{w(),p(),d(),B=`context_engine_turn_outbox`,T(()=>m(f,B,{endMarker:`CREATE TABLE IF NOT EXISTS cache_entries (`,includeEndMarker:!1,errorMessage:`OpenClaw context-engine turn outbox schema markers are missing.`}),{tables:[B],indexes:[`idx_agent_context_engine_turn_outbox_engine`]})}));function ensureSessionGoalOperationsSchema(e){o(e)||nt(e)}var V,nt,rt=e((()=>{a(),w(),p(),d(),V=`session_goal_operations`,nt=T(()=>m(f,V,{endMarker:`CREATE TABLE IF NOT EXISTS transcript_events (`,includeEndMarker:!1,errorMessage:`OpenClaw Goal operation schema markers are missing.`}),{tables:[V],indexes:[`idx_agent_session_goal_operations_expiry`]})}));function interruptHistoricalPendingInputs(e,t){t===24&&oe(e,`session_pending_inputs`,`recovery_intent_json`)&&e.exec(`UPDATE session_pending_inputs SET state = 'interrupted' WHERE state = 'queued'`)}function hasSessionPendingInputsSchema(e){return _(e,H)}function ensureSessionPendingInputsSchema(e){o(e)||(it(e),hasPendingInputConsumptionColumn(e)||y(e,()=>ensurePendingInputConsumptionColumn(e)))}function ensureSessionInputCompletionsSchema(e){o(e)||at(e)}function ensurePendingInputConsumptionColumn(e){ae(e,H,`consumed_event_id TEXT`)}function hasPendingInputConsumptionColumn(e){let t=h(e);if(t){let e=t.tableSql.get(H);return e!=null&&ne(e,`session_pending_inputs`).columns.has(`consumed_event_id`)}return oe(e,H,`consumed_event_id`)}var H,U,it,at,ot=e((()=>{a(),u(),w(),ie(),p(),v(),d(),g(),H=`session_pending_inputs`,U=`session_input_completions`,it=T(()=>m(f,H,{endMarker:`-- Processing completion`,includeEndMarker:!1,errorMessage:`OpenClaw pending-input schema marker is missing.`}),{tables:[H],indexes:[`idx_agent_session_pending_inputs_session`]}),at=T(()=>m(f,U,{endMarker:`ON session_input_completions(session_key);`,errorMessage:`OpenClaw input-completion schema marker is missing.`}),{tables:[U],indexes:[`idx_agent_session_input_completions_session_key`]})}));function sessionEntrySnapshotsSchemaSql(e){return m(e,`session_entry_snapshots`,{endMarker:`CREATE INDEX IF NOT EXISTS idx_agent_session_nodes_updated_at`,includeEndMarker:!1})}function withoutSessionEntrySnapshotsSchema(e){return e.includes(`CREATE TABLE IF NOT EXISTS session_entry_snapshots (`)?e.replace(`  snapshot_revision INTEGER NOT NULL DEFAULT 0,
`,``).replace(sessionEntrySnapshotsSchemaSql(e),``):e}var W=e((()=>{p()}));function withDeployedTranscriptFtsRowSchema(e){let t=m(e,`session_transcript_index_state`);return e.replace(t,t.replace(`  updated_at INTEGER NOT NULL,`,`  fts_row_count INTEGER,
  updated_at INTEGER NOT NULL,`)).replace(`CREATE VIRTUAL TABLE IF NOT EXISTS session_transcript_fts USING fts5(`,`${G}\nCREATE VIRTUAL TABLE IF NOT EXISTS session_transcript_fts USING fts5(`)}var G,st=e((()=>{p(),G=`CREATE TABLE IF NOT EXISTS session_transcript_fts_rows (
  session_id TEXT NOT NULL,
  fts_rowid INTEGER NOT NULL PRIMARY KEY
) STRICT;

CREATE INDEX IF NOT EXISTS idx_agent_transcript_fts_rows_session
  ON session_transcript_fts_rows(session_id);
`}));function withLegacyAgentStorageSchema(e,t=21){let n=withoutSessionEntrySnapshotsSchema(e);for(let[e,t]of Object.entries(ct))n=n.replace(m(n,e),t);return n.includes(`CREATE TABLE IF NOT EXISTS session_transcript_fts_rows (`)&&(n=n.replace(m(n,`session_transcript_fts_rows`,{endMarker:`INSERT OR IGNORE INTO memory_index_state`,includeEndMarker:!1}),``)),t===22?withDeployedTranscriptFtsRowSchema(n):n}var ct,lt=e((()=>{p(),C(),W(),st(),ct={transcript_events:`CREATE TABLE IF NOT EXISTS transcript_events (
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
) STRICT;`}}));function withLegacyCanonicalSessionValidationTriggers(e){return e.replace(`CREATE TABLE IF NOT EXISTS session_windows (`,`${K}\nCREATE TABLE IF NOT EXISTS session_windows (`).replace(`CREATE TABLE IF NOT EXISTS conversations (`,`${q}\nCREATE TABLE IF NOT EXISTS conversations (`)}function canonicalSessionValidationSchemaSql(e=f){return m(e,`session_canonical_validation_pending`,{endMarker:`CREATE TABLE IF NOT EXISTS conversations (`,includeEndMarker:!1})}function withoutCanonicalSessionValidationSchema(e){return e.includes(`CREATE TABLE IF NOT EXISTS session_canonical_validation_pending (`)?e.replace(canonicalSessionValidationSchemaSql(e),``):e}function withoutAgentJsonPredicateColumns(e){let t=e;for(let[e,n]of Object.entries(ft))t=t.replace(`  ${e} ${n},\n`,``);return t}function sessionParticipantsSchemaSql(){return m(f,xe,{endMarker:`CREATE TABLE IF NOT EXISTS session_key_contract (`,includeEndMarker:!1,errorMessage:`OpenClaw session participant schema markers are missing.`})}function withLegacySessionParticipantsSchema(e){return withoutCanonicalSessionValidationSchema(e).replace(sessionParticipantsSchemaSql().trim(),pt)}function withoutOutboxEnqueueSequence(e){return e.replace(`  enqueue_sequence INTEGER PRIMARY KEY,
  advancement_key TEXT NOT NULL UNIQUE,`,`  advancement_key TEXT NOT NULL PRIMARY KEY,`)}function withLegacyAgentWriteLayout(e){return e.replace(/(CREATE TABLE IF NOT EXISTS memory_entry_origins \([\s\S]*?\n\) STRICT), WITHOUT ROWID;/u,`$1;`).replace(`ON session_windows(primary_conversation_id)`,`ON session_windows(primary_conversation_id, updated_at DESC, session_id)`).replace(`CREATE INDEX IF NOT EXISTS idx_agent_transcript_event_sequence`,`${gt}CREATE INDEX IF NOT EXISTS idx_agent_transcript_event_sequence`)}function getOpenClawAgentMigrationSchema(e){let t=e<39?yt:e<40?J:e<41?vt:e<42?_t:f,n=e<39?Ae(t):t,r=e<37?Oe(n):n,i=e<31?we(r):r,a=e<30?Ne(i):i,o=e<29?Ce(a):a,s=e<28?withLegacyAgentWriteLayout(o):o,c=e<27?withoutOutboxEnqueueSequence(s):s,l=e<26?withoutAgentJsonPredicateColumns(c):c,ee=e<25?withLegacyCanonicalSessionValidationTriggers(l):l,u=e<24?withoutSessionEntrySnapshotsSchema(ee):ee,d=e<23?withLegacyAgentStorageSchema(u,e):u;return e<18?withLegacySessionParticipantsSchema(d):e<21?withoutCanonicalSessionValidationSchema(d):d}var K,q,ut,dt,ft,pt,mt,ht,gt,_t,vt,J,yt,Y,bt,xt,St,X,Ct,wt,Z,Q,Tt,Et,Dt,Ot=e((()=>{if(p(),je(),Ee(),Re(),Te(),C(),Pe(),ke(),d(),W(),lt(),Le(),Fe(),K=`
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
`,q=`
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
`,ut=Object.freeze([...`${K}\n${q}`.matchAll(/CREATE TRIGGER IF NOT EXISTS (\w+)/gu)].map(e=>e[1])),dt={session_nodes:[`session_started_at`,`has_optional_references`],transcript_events:[`navigation_type`,`navigation_custom_type`,`navigation_display`,`message_role`,`navigation_last_type`,`navigation_last_custom_type`,`navigation_valid`],context_engine_turn_outbox:[`payload_state`]},ft={session_started_at:`INTEGER`,has_optional_references:`INTEGER NOT NULL DEFAULT 0`,payload_state:`TEXT`,navigation_type:`TEXT`,navigation_custom_type:`TEXT`,navigation_display:`INTEGER NOT NULL DEFAULT 0`,message_role:`TEXT`,navigation_last_type:`TEXT`,navigation_last_custom_type:`TEXT`,navigation_valid:`INTEGER NOT NULL DEFAULT 1`},pt=`CREATE TABLE IF NOT EXISTS session_participants (
  session_key TEXT NOT NULL,
  actor_type TEXT NOT NULL,
  actor_id TEXT NOT NULL,
  actor_source TEXT,
  contribution_count INTEGER,
  first_prompted_at INTEGER NOT NULL,
  last_prompted_at INTEGER NOT NULL,
  PRIMARY KEY (session_key, actor_type, actor_id),
  FOREIGN KEY (session_key) REFERENCES session_nodes(session_key) ON DELETE CASCADE
) STRICT;`,mt=[`session_participants.actor_source`,`session_participants.contribution_count`],ht=`
CREATE TABLE state_leases (
  scope TEXT NOT NULL,
  lease_key TEXT NOT NULL,
  owner TEXT NOT NULL,
  expires_at INTEGER,
  heartbeat_at INTEGER,
  payload_json TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (scope, lease_key)
) STRICT;
`,gt=`CREATE INDEX IF NOT EXISTS idx_agent_transcript_event_parent
  ON transcript_event_identities(session_id, parent_id)
  WHERE parent_id IS NOT NULL;

`,_t=Ie(f),vt=Me(_t),J=De(vt),yt=J.replace(/\nCREATE INDEX IF NOT EXISTS idx_agent_(?:session_input_completions_session_key|conversation_deliveries_source_session)\b[^;]*;\n/gu,``),Y=m(f,`board_tabs`,{endMarker:`CREATE TABLE IF NOT EXISTS session_progress_cards (`,includeEndMarker:!1,errorMessage:`OpenClaw agent board schema markers are missing from the canonical schema.`}),bt=Y,xt=Ce(Ne(we(Oe(yt)))).replace(Y,``),St=`session_progress_cards`,X=m(xt,St,{endMarker:`CREATE TABLE IF NOT EXISTS heartbeat_outcomes (`,includeEndMarker:!1,errorMessage:`OpenClaw agent progress-card schema markers are missing.`}),Ct=xt.replace(X,``),wt=`CREATE TABLE IF NOT EXISTS session_suggestions (`,Z=m(Ct,`session_members`,{endMarker:`CREATE TABLE IF NOT EXISTS heartbeat_outcomes (`,includeEndMarker:!1,errorMessage:`OpenClaw agent session-sharing schema markers are missing.`}),Q=Z.indexOf(wt),Q===-1)throw Error(`OpenClaw agent session-suggestions schema marker is missing.`);Tt=Z.slice(0,Q),Et=Z.slice(Q),Dt=withLegacySessionParticipantsSchema(withLegacyAgentStorageSchema(withLegacyCanonicalSessionValidationTriggers(withoutAgentJsonPredicateColumns(withoutOutboxEnqueueSequence(withLegacyAgentWriteLayout(Ct.replace(Z,``)))))))}));function ensureOpenClawAgentProgressCardSchemaInTransaction(e){if(!e.isTransaction)throw Error(`progress-card schema ensure requires an active transaction`);o(e)||_(e,`session_progress_cards`)||e.exec(X)}var kt=e((()=>{a(),Ot(),g()}));function ensureSessionTranscriptArchiveSchema(e){o(e)||At(e)}var $,At,jt=e((()=>{a(),w(),p(),d(),$=`session_transcript_archives`,At=T(()=>m(f,$,{endMarker:`CREATE TABLE IF NOT EXISTS transcript_rewrite_watermarks (`,includeEndMarker:!1,errorMessage:`OpenClaw session transcript archive schema markers are missing.`}),{tables:[$,`session_transcript_cold_archives`],indexes:[`idx_agent_session_transcript_archives_pending`,`idx_agent_session_transcript_archives_retention`]})})),Mt,Nt,Pt,Ft=e((()=>{ie(),v(),Mt=`standing_intents`,Nt=`standing_intents_fts`,Pt=[`standing_intents_fts_config`,`standing_intents_fts_data`,`standing_intents_fts_docsize`,`standing_intents_fts_idx`]})),It,Lt=e((()=>{k(),M(),et(),tt(),l(),C(),rt(),ot(),kt(),jt(),Ft(),It={allowCompatibleAdditiveColumns:!0,allowedMissingTables:[`session_reactions`,`memory_entry_origins`,`memory_session_tombstones`,D,j,B,`message_tool_run_outcomes`,V,H,U,xe,St,$,Mt,Nt,...Pt],allowedMissingColumns:[...ee.map(({columnName:e,tableName:t})=>`${t}.${e}`),`standing_intents.creator_sender`,...c.map(({columnName:e,tableName:t})=>`${t}.${e}`)],allowedColumnDefinitions:{"session_pending_inputs.recovery_intent_json":[`recovery_intent_json TEXT`],"conversations.delivery_target":[`delivery_target TEXT NOT NULL DEFAULT ''`]},allowedMissingIndexes:[`idx_agent_transcript_context_pending`,`idx_agent_session_nodes_label`,`idx_agent_session_nodes_entry_not_valid`,`idx_agent_session_input_completions_session_key`,`idx_agent_conversation_deliveries_source_session`],optionalCanonicalTriggerGroups:[{tableName:`memory_index_chunks`,triggers:S},{tableName:b,triggers:he}]}}));export{ensureMemoryRecallMetadataSchema as $,W as A,V as B,getOpenClawAgentMigrationSchema as C,withLegacyAgentStorageSchema as D,lt as E,ensureSessionInputCompletionsSchema as F,Ze as G,rt as H,ensureSessionPendingInputsSchema as I,Ke as J,migrateMemoryIndexStorage as K,hasSessionPendingInputsSchema as L,withoutSessionEntrySnapshotsSchema as M,U as N,G as O,H as P,Ue as Q,ot as R,canonicalSessionValidationSchemaSql as S,sessionParticipantsSchemaSql as T,et as U,ensureSessionGoalOperationsSchema as V,migrateMemoryIndexSourcesIdentity as W,L as X,N as Y,formatErrorMessage as Z,K as _,ensureSessionTranscriptArchiveSchema as a,Y as b,kt as c,X as d,hasLegacyMemoryRecallMetadataColumns as et,Et as f,ut as g,Tt as h,$ as i,sessionEntrySnapshotsSchemaSql as j,st as k,dt as l,Dt as m,Lt as n,ensureMemoryChunkProvenance as nt,jt as o,bt as p,P as q,Ft as r,k as rt,ensureOpenClawAgentProgressCardSchemaInTransaction as s,It as t,M as tt,ft as u,pt as v,Ot as w,ht as x,mt as y,interruptHistoricalPendingInputs as z};