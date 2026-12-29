import{n as e}from"./worker-chunk-Du4wjDfF.mjs";import{o as t}from"./worker-chunk-B5EjL5Zx.mjs";import{H as n,V as r,W as i,w as a}from"./worker-chunk-BJAM09aI.mjs";import{o}from"./worker-chunk-Bt9RKQgh.mjs";import{a as s,t as c}from"./worker-chunk-B75y5rSe.mjs";import{O as l,S as u,hn as d,m as f,rn as p,s as m,sn as ee,st as te,vt as ne,w as re}from"./worker-chunk-Dsqzb0HM.mjs";import{s as ie}from"./worker-chunk-B_CAdOCr.mjs";import{t as ae}from"./worker-chunk-BUwDtlAi.mjs";import{t as oe}from"./worker-chunk-BVh5yObW.mjs";import{A as se,E as ce,g as le,i as ue,k as de,n as fe,o as h,rt as pe,u as g}from"./worker-chunk-FCSHTV17.mjs";import{C as _,T as me,c as he,h as ge,i as _e,w as v,y as ve}from"./worker-chunk-Drp2FYWI.mjs";import{_ as ye,c as be,d as y,f as xe,g as Se,h as Ce,l as we,m as Te,p as Ee,s as De,u as Oe,v as ke}from"./worker-chunk-COvOEObK.mjs";import{o as b,s as Ae,t as x}from"./worker-chunk-BBgD2dNe.mjs";import{t as je}from"./worker-chunk-D2SFqs_k.mjs";import{a as S,n as Me}from"./worker-chunk-PCF3CaHY.mjs";import{a as Ne,o as Pe,s as Fe}from"./worker-chunk-BP0jijHI.mjs";import{c as Ie,i as C,s as Le}from"./worker-chunk-BYDcPiz9.mjs";import{a as Re,o as ze}from"./worker-chunk-Dvc_ieGn.mjs";import{f as Be,i as Ve,l as He,p as Ue,t as We}from"./worker-chunk-CE5digeU.mjs";import{a as Ge,i as Ke,l as qe,r as w,s as Je,t as Ye}from"./worker-chunk-DcoHciZn.mjs";import{n as Xe,t as Ze}from"./worker-chunk-C3qb4B6F.mjs";import{i as Qe,o as T,r as E}from"./worker-chunk-DRK0VlF1.mjs";import{$ as $e,C as et,D as tt,J as nt,L as rt,M as it,N as at,Q as ot,R as st,U as ct,V as lt,_ as ut,a as dt,c as ft,ct as pt,h as mt,k as ht,lt as gt,n as _t,nt as D,p as vt,q as yt,tt as O,u as bt,w as xt,y as St}from"./worker-chunk-Cd8Yjyk5.mjs";import{n as k,t as A}from"./worker-chunk-KKTZz4pw.mjs";import{n as Ct}from"./worker-chunk-iWtVcZ_W.mjs";import wt from"node:path";import{stat as Tt}from"node:fs/promises";import{randomUUID as Et}from"node:crypto";function init_openclaw_runtime_sqlite(){return(init_openclaw_runtime_sqlite=e((()=>{Ct(),Be(),He(),g(),k(),f(),Me(),_e(),C(),ye()})))()}function ensureMemoryChunkProvenance(e){let ensure=()=>{let t=h(e);(t?t.triggers.has(M):je(e)(`memory_index_chunks`)?.triggers.some(({name:e})=>e===M))&&e.exec(`DROP TRIGGER ${M}`),Ot(e),backfillMemoryChunkProvenance(e)};e.isTransaction?ensure():S(e,ensure)}function backfillMemoryChunkProvenance(e){let backfill=()=>{let t=e.prepare(`
      WITH missing AS MATERIALIZED (${kt}),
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
      WITH missing AS MATERIALIZED (${kt})
      INSERT OR IGNORE INTO ${j} (
        chunk_id, origin_class, session_kind, observed_at
      )
      SELECT chunk.id, 'untrusted', 'unknown', chunk.updated_at
      FROM missing
      JOIN memory_index_chunks AS chunk ON chunk.id = missing.id;
    `),t>0&&e.exec(`UPDATE memory_index_state SET revision = revision + 1 WHERE id = 1`)};e.isTransaction?backfill():S(e,backfill)}var j,Dt,Ot,M,kt;function init_memory_schema_provenance(){return(init_memory_schema_provenance=e((()=>{init_openclaw_runtime_sqlite(),j=`memory_index_chunk_provenance`,Dt=`
  CREATE TABLE IF NOT EXISTS ${j} (
    chunk_id TEXT PRIMARY KEY,
    origin_class TEXT NOT NULL CHECK (origin_class IN ('owner', 'agent', 'untrusted', 'system')),
    session_kind TEXT NOT NULL CHECK (session_kind IN ('interactive', 'cron', 'heartbeat', 'subagent', 'unknown')),
    observed_at INTEGER NOT NULL,
    supersedes_key TEXT,
    FOREIGN KEY (chunk_id) REFERENCES memory_index_chunks(id) ON DELETE CASCADE
  ) STRICT;
`,Ot=A(()=>Dt,{tables:[j]}),M=`memory_index_chunk_provenance_after_insert`,kt=`
  SELECT chunk.id
  FROM memory_index_chunks AS chunk
  LEFT JOIN ${j} AS provenance
    ON provenance.chunk_id = chunk.id
  WHERE provenance.chunk_id IS NULL
`})))()}function readMemoryChunkColumns(e){let t=e.prepare(`PRAGMA table_info(${N})`).all();return new Set(t.flatMap(e=>typeof e.name==`string`?[e.name]:[]))}function tableExists$1(e,t){return!!e.prepare(`SELECT 1 FROM sqlite_schema WHERE type = 'table' AND name = ? LIMIT 1`).get(t)}function legacyRecallMetadataColumns(e){let t=readMemoryChunkColumns(e);return[`importance`,`triggers`,`project_key`].filter(e=>t.has(e))}function hasLegacyMemoryRecallMetadataColumns(e){return legacyRecallMetadataColumns(e).length>0}function ensureMemoryRecallMetadataSchema(e){if(legacyRecallMetadataColumns(e).length===0&&tableExists$1(e,`memory_index_chunk_recall_metadata`))return;let ensure=()=>{e.exec(At);let t=new Set(legacyRecallMetadataColumns(e));if(t.size===0)return;let n=t.has(`importance`)?`importance`:`NULL`,r=t.has(`triggers`)?`triggers`:`NULL`,i=t.has(`project_key`)?`project_key`:`NULL`;e.exec(`
      INSERT INTO ${P} (
        chunk_id, importance, triggers, project_key
      )
      SELECT id, ${n}, ${r}, ${i}
      FROM ${N}
      WHERE ${n} IS NOT NULL
         OR ${r} IS NOT NULL
         OR ${i} IS NOT NULL
      ON CONFLICT(chunk_id) DO UPDATE SET
        importance=excluded.importance,
        triggers=excluded.triggers,
        project_key=excluded.project_key;
    `);for(let n of[`project_key`,`triggers`,`importance`])t.has(n)&&e.exec(`ALTER TABLE ${N} DROP COLUMN ${n}`)};e.isTransaction?ensure():S(e,ensure)}var N,P,At;function init_memory_schema_recall(){return(init_memory_schema_recall=e((()=>{init_openclaw_runtime_sqlite(),N=`memory_index_chunks`,P=`memory_index_chunk_recall_metadata`,At=`
  CREATE TABLE IF NOT EXISTS ${P} (
    chunk_id TEXT PRIMARY KEY,
    importance INTEGER CHECK (importance IS NULL OR importance BETWEEN 1 AND 10),
    triggers TEXT,
    project_key TEXT,
    FOREIGN KEY (chunk_id) REFERENCES ${N}(id) ON DELETE CASCADE
  ) STRICT;
`})))()}function init_error_utils(){return(init_error_utils=e((()=>{ae()})))()}function buildMemoryEmbeddingCacheSchema(e){return`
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
  ) STRICT;`}function buildMemoryStorageSchema(e){let t=e.chunks?e.legacy?Mt:jt:e.legacy?legacyCacheSchema(e.table):buildMemoryEmbeddingCacheSchema(e.table),n=I.filter(([t])=>e.inlineRecallColumns?.includes(t));return e.chunks&&n.length>0&&(t=t.replace(`updated_at INTEGER NOT NULL`,`updated_at INTEGER NOT NULL,\n${n.map(([,e])=>e).join(`,
`)}`)),e.strict||(t=t.replace(`) STRICT;`,`);`)),t+memoryStorageIndexes(e.table,e.chunks).map(t=>`CREATE INDEX ${t.name} ON ${e.table}(${t.columns});`).join(`
`)}function memoryStorageIndexes(e,t){return t?Nt:[{name:e===`memory_embedding_cache`?`idx_memory_embedding_cache_updated_at`:`idx_embedding_cache_updated_at`,columns:`updated_at`}]}var F,jt,Mt,Nt,I;function init_memory_schema_base(){return(init_memory_schema_base=e((()=>{init_memory_schema_provenance(),init_memory_schema_recall(),init_openclaw_runtime_sqlite(),F=`memory_embedding_cache`,jt=`
  CREATE TABLE IF NOT EXISTS ${be} (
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
`,Mt=`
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
`,Nt=[{name:`idx_memory_index_chunks_path_source`,columns:`path, source`},{name:`idx_memory_index_chunks_path`,columns:`path`},{name:`idx_memory_index_chunks_source`,columns:`source`}],I=[[`importance`,`importance INTEGER CHECK (importance IS NULL OR importance BETWEEN 1 AND 10)`],[`triggers`,`triggers TEXT`],[`project_key`,`project_key TEXT`]]})))()}function memorySchemaSource(e,t){if(t===`memory_embedding_cache`)return e;let n=Ue(e);if(!n)throw Error(`Memory schema has no generated catalog; run pnpm db:postgres:gen.`);let rename=e=>e.replaceAll(F,t);return{views:n.views,tables:n.tables.map(e=>e.name===`memory_embedding_cache`?{...e,name:t,sql:e.sql===null?null:rename(e.sql),indexes:e.indexes.map(e=>({...e,name:e.name===`idx_memory_embedding_cache_updated_at`?`idx_embedding_cache_updated_at`:rename(e.name),sql:e.sql===null?null:rename(e.sql).replace(`idx_${t}_updated_at`,`idx_embedding_cache_updated_at`)}))}:e)}}function init_memory_schema_catalog(){return(init_memory_schema_catalog=e((()=>{init_memory_schema_base(),init_openclaw_runtime_sqlite()})))()}function encodeMemoryEmbedding(e){let t=new Uint8Array(e.length*8),n=new DataView(t.buffer);for(let t=0;t<e.length;t+=1){let r=e[t];if(typeof r!=`number`||!Number.isFinite(r))throw Error(`Memory embeddings require finite numeric coordinates`);n.setFloat64(t*8,r,!0)}return t}function decodeMemoryEmbedding(e){if(e.byteLength%8!=0)return[];let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=[];for(let r=0;r<e.byteLength;r+=8){let e=t.getFloat64(r,!0);if(!Number.isFinite(e))return[];n.push(e)}return n}function storageShape(e,t,n,r){let i=columns(e,t);if(i.size===0)return`absent`;let a=i.get(`embedding`)===`TEXT`?`legacy`:i.get(`embedding`)===`BLOB`?`binary`:void 0;if(!a||n&&i.has(`chunk_rowid`)!==(a===`binary`))throw Error(`Unsupported partial memory storage schema: ${t}`);let o=a!==`legacy`||e.prepare(`SELECT strict FROM pragma_table_list WHERE schema = 'main' AND name = ?`).get(t)?.strict!==0,s=memoryStorageIndexes(t,n),c=buildMemoryStorageSchema({table:n?t:F,chunks:n,legacy:a===`legacy`,strict:o,inlineRecallColumns:I.filter(([e])=>i.has(e)).map(([e])=>e)});return We(e,`memory storage ${t}`,memorySchemaSource(c,n?F:t),{allowCompatibleAdditiveColumns:a===`binary`,allowedMissingIndexes:s.map(e=>e.name),optionalCanonicalTriggerGroups:n?[{tableName:t,triggers:Pt},{tableName:t,triggers:De}]:[]},r),a===`legacy`&&assertKnownRebuildDependents(e,t,s.map(e=>e.name),n?[...Pt.map(e=>e.name),...De.map(e=>e.name)]:[]),a}function assertKnownRebuildDependents(e,t,n,r){let i=/* @__PURE__ */ new Set([...n,...r]),a=e.prepare(`
    SELECT type, name, tbl_name FROM main.sqlite_schema
    WHERE (type IN ('trigger', 'index') AND tbl_name = ? AND sql IS NOT NULL)
       OR (type IN ('view', 'trigger') AND instr(lower(sql), ?) > 0)
  `).all(t,t).find(e=>e.tbl_name!==t||!i.has(String(e.name)));if(a)throw Error(`Memory storage migration cannot rebuild unknown ${String(a.type)} ${String(a.name)} on ${t}`);for(let n of e.prepare(`SELECT name FROM main.sqlite_schema WHERE type = 'table'`).all()){let r=String(n.name),i=e.prepare(`PRAGMA main.foreign_key_list("${r.replaceAll(`"`,`""`)}")`).all().filter(e=>e.table===t),a=t===`memory_index_chunks`&&[`memory_index_chunk_provenance`,`memory_index_chunk_recall_metadata`].includes(r);if(i.some(e=>!a||e.from!==`chunk_id`||e.to!==`id`||e.on_delete!==`CASCADE`||e.on_update!==`NO ACTION`))throw Error(`Memory storage migration cannot rebuild ${t} referenced by an unknown foreign key in ${r}`)}}function storageShapes(e,t){let n=ue(e)?je(e):void 0;return{chunks:storageShape(e,`memory_index_chunks`,!0,n),cache:storageShape(e,t,!1,n)}}function assertBinaryEmbeddings(e,t){let n=e.prepare(`SELECT openclaw_memory_embedding_blob_valid(embedding) AS valid FROM ${t}`);for(let e of n.iterate())if(e.valid===0)throw Error(`Memory storage migration found invalid binary embeddings in ${t}`)}function copyMemoryStorageRows(e,t,n){let r=e.prepare(`SELECT rowid AS storage_rowid FROM ${t}`);r.setReadBigInts(!0);let i=e.prepare(n);i.setReadBigInts(!0);for(let e of r.iterate()){if(typeof e.storage_rowid!=`bigint`)throw Error(`Invalid memory storage identity during migration`);i.run(e.storage_rowid)}}function markInvalidMemoryEmbeddings(e,t){let n=e.prepare(t);n.setReadBigInts(!0);let r=e.prepare(`
    UPDATE main.memory_index_sources SET hash = ''
    WHERE (path, source) IN (
      SELECT path, source FROM main.memory_index_chunks WHERE rowid = ?
    )`);r.setReadBigInts(!0);let i=!1;for(let e of n.iterate())if(e.valid===0){if(typeof e.storage_rowid!=`bigint`)throw Error(`Invalid memory storage identity during migration`);r.run(e.storage_rowid),i=!0}i&&(e.exec(`
      INSERT INTO main.memory_index_meta (key, value)
      VALUES ('memory_vector_rebuild_v1', '1')
      ON CONFLICT(key) DO UPDATE SET value = excluded.value;
    `),Le(e,`memory_index_state`)&&e.exec(`UPDATE main.memory_index_state SET revision = revision + 1 WHERE id = 1`))}function legacyEmbedding(e){if(typeof e==`string`)try{let t=JSON.parse(e);return Array.isArray(t)&&t.every(e=>typeof e==`number`&&Number.isFinite(e))?t:void 0}catch{return}}function copyLegacyMemoryEmbeddingCache(e,t,n,r){let i=1048576,a=e.prepare(`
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
  `);for(let t of n)e.exec(t)}function columns(e,t){return new Map(e.prepare(`SELECT name, type FROM pragma_table_info(?)`).all(t).map(e=>[String(e.name),String(e.type).toUpperCase()]))}function migrateMemoryIndexStorage(e,t={}){let n=t.embeddingCacheTable??`memory_embedding_cache`;if(!/^[A-Za-z_][A-Za-z0-9_]*$/u.test(n))throw Error(`Invalid memory embedding cache table identifier`);let r=storageShapes(e,n),i=r.chunks===`legacy`,a=r.cache===`legacy`;if(!i&&!a)return;let o=Number(e.prepare(`PRAGMA foreign_keys`).get()?.foreign_keys)!==0;if(i&&o&&e.isTransaction)throw Error(`Memory storage migration requires foreign keys disabled before BEGIN`);i&&o&&e.exec(`PRAGMA foreign_keys = OFF`);let s;try{S(e,()=>{let o=registerMemoryEmbeddingMigrationFunctions(e,t.renewAuthority),c=i?existingStorageObjects(e,`memory_index_chunks`):[],l=a?existingStorageObjects(e,n):[];if(r.chunks===`binary`&&assertBinaryEmbeddings(e,`memory_index_chunks`),r.cache===`binary`&&assertBinaryEmbeddings(e,n),i&&(Ee(e),ensureMemoryRecallMetadataSchema(e),markInvalidMemoryEmbeddings(e,`
          SELECT rowid AS storage_rowid,
                 openclaw_memory_embedding_json_valid(embedding) AS valid
          FROM memory_index_chunks
        `),e.exec(jt.replace(`CREATE TABLE IF NOT EXISTS`,`CREATE TABLE`).replace(`memory_index_chunks`,`memory_index_chunks_storage_migration`)),copyMemoryStorageRows(e,`memory_index_chunks`,`
          INSERT INTO memory_index_chunks_storage_migration (
            chunk_rowid, id, path, source, start_line, end_line, hash, model, text, embedding, updated_at
          )
          SELECT rowid, id, path, source, start_line, end_line, hash, model, text,
                 openclaw_memory_embedding_from_json(embedding), updated_at
          FROM memory_index_chunks WHERE rowid = ?
        `),replaceStorageTable(e,`memory_index_chunks`,c),e.prepare(`SELECT 1 FROM sqlite_schema WHERE type = 'table' AND name = ?`).get(`memory_index_chunks_fts`)&&(ke(e,we),Ce(e))),a){let t=`${n}_storage_migration`;e.exec(buildMemoryEmbeddingCacheSchema(t).replace(`CREATE TABLE IF NOT EXISTS`,`CREATE TABLE`)),s=copyLegacyMemoryEmbeddingCache(e,n,t,o),replaceStorageTable(e,n,l)}if(i){for(let t of[`memory_index_chunk_provenance`,`memory_index_chunk_recall_metadata`])if(columns(e,t).size>0&&e.prepare(`PRAGMA foreign_key_check(${t})`).all().length>0)throw Error(`Memory storage migration failed foreign key validation`)}})}finally{t.renewAuthority&&registerMemoryEmbeddingMigrationFunctions(e),i&&o&&e.exec(`PRAGMA foreign_keys = ON`)}s&&(t.onWarning?t.onWarning(s):process.emitWarning(s))}var Pt;function init_memory_schema_storage_migration(){return(init_memory_schema_storage_migration=e((()=>{init_memory_schema_base(),init_memory_schema_catalog(),init_memory_schema_recall(),init_openclaw_runtime_sqlite(),Pt=[`insert`,`update`,`delete`].map(e=>({name:`memory_index_chunks_revision_after_${e}`,sql:`CREATE TRIGGER IF NOT EXISTS memory_index_chunks_revision_after_${e}
    AFTER ${e.toUpperCase()} ON memory_index_chunks
    BEGIN UPDATE memory_index_state SET revision = revision + 1 WHERE id = 1; END;`}))})))()}function tableColumnInfo(e,t){let n=h(e);return n&&![...n.tables,...n.views].some(e=>e.toLowerCase()===t.toLowerCase())?[]:e.prepare(`PRAGMA main.table_xinfo(${t})`).all().flatMap(e=>typeof e.name==`string`&&typeof e.type==`string`?[{name:e.name,type:e.type.toUpperCase(),notnull:Number(e.notnull??0),pk:Number(e.pk??0),defaultValue:typeof e.dflt_value==`string`?e.dflt_value:null,hidden:Number(e.hidden??0)}]:[])}function tableHasExactColumns(e,t,n,r){let i=new Set((r??tableColumnInfo(e,t)).map(e=>e.name));return i.size===n.length&&n.every(e=>i.has(e))}function tableHasPrimaryKey(e,t,n,r){let i=(r??tableColumnInfo(e,t)).filter(e=>e.pk>0).toSorted((e,t)=>e.pk-t.pk).map(e=>e.name);return i.length===n.length&&i.every((e,t)=>e===n[t])}function tableHasUniqueIndex(e,t,n){let r=e.prepare(`SELECT name, partial FROM pragma_index_list(?) WHERE "unique" = 1`).all(t);return r.length===1&&r.some(t=>{if(typeof t.name!=`string`||Number(t.partial??0)!==0)return!1;let r=e.prepare(`SELECT cid, name, coll, "desc" AS sort_desc, key FROM pragma_index_xinfo(?) ORDER BY seqno`).all(t.name).filter(e=>Number(e.key??0)===1);return r.length===n.length&&r.every((e,t)=>Number(e.cid??-1)>=0&&e.name===n[t]&&e.coll===`BINARY`&&Number(e.sort_desc??0)===0)})}function tableHasNoDeclaredCollations(e,t){let n=e.prepare(`SELECT sql FROM sqlite_schema WHERE type = 'table' AND name = ?`).get(t);return typeof n?.sql==`string`&&!/\bCOLLATE\b/iu.test(n.sql)}function tableHasSourceColumnContract(e,t,n){return(n??tableColumnInfo(e,`memory_index_sources`)).every(e=>(e.type===Lt.get(e.name)||e.name===`mtime`&&e.type===`INTEGER`)&&e.defaultValue===(e.name===`source`?`'memory'`:null)&&e.hidden===0&&(e.name===t||e.notnull===1))}function tableHasIntegerRowIdPrimaryKey(e,t){return(t??tableColumnInfo(e,`memory_index_sources`)).find(e=>e.name===`id`)?.type!==`INTEGER`||!tableHasPrimaryKey(e,`memory_index_sources`,[`id`],t)?!1:e.prepare(`SELECT 1 AS found FROM pragma_index_list(?) WHERE origin = 'pk' LIMIT 1`).get(y)?.found!==1}function tableExists(e,t){let n=h(e);return n?n.tables.has(t):e.prepare(`SELECT 1 AS found FROM sqlite_master WHERE type = 'table' AND name = ?`).get(t)?.found===1}function migrateMemoryIndexSourcesIdentity(e){if(!tableExists(e,`memory_index_sources`))return;let t=ue(e)?tableColumnInfo(e,y):void 0;if(tableHasExactColumns(e,`memory_index_sources`,It,t)){if(tableHasSourceColumnContract(e,`id`,t)&&tableHasIntegerRowIdPrimaryKey(e,t)&&tableHasNoDeclaredCollations(e,`memory_index_sources`)&&tableHasUniqueIndex(e,`memory_index_sources`,[`path`,`source`]))return;throw Error(`canonical memory source identity schema is invalid`)}if(!tableHasExactColumns(e,`memory_index_sources`,Ft,t))throw Error(`canonical memory source identity schema is invalid`);let n=tableHasPrimaryKey(e,y,[`path`],t),r=tableHasPrimaryKey(e,y,[`path`,`source`],t);if(!n&&!r||!tableHasSourceColumnContract(e,n?`path`:void 0,t))throw Error(`canonical memory source identity schema is invalid`);let i=tableExists(e,Oe);e.exec(`SAVEPOINT migrate_memory_index_sources_identity`);try{Te(e),e.exec(`
      DROP TRIGGER IF EXISTS memory_index_sources_revision_after_insert;
      DROP TRIGGER IF EXISTS memory_index_sources_revision_after_update;
      DROP TRIGGER IF EXISTS memory_index_sources_revision_after_delete;

      ALTER TABLE ${y}
        RENAME TO memory_index_sources_identity_migration;
      CREATE TABLE ${y} (
        id INTEGER PRIMARY KEY,
        path TEXT NOT NULL,
        source TEXT NOT NULL DEFAULT 'memory',
        hash TEXT NOT NULL,
        mtime REAL NOT NULL,
        size INTEGER NOT NULL,
        UNIQUE (path, source)
      ) STRICT;
      INSERT INTO ${y} (id, path, source, hash, mtime, size)
      SELECT rowid, path, source, hash, mtime, size
      FROM memory_index_sources_identity_migration;
      DROP TABLE memory_index_sources_identity_migration;
    `),i&&(e.exec(`
        DELETE FROM ${Oe};
        INSERT INTO ${Oe} (rowid, path, source)
        SELECT id, path, source FROM ${y};
      `),Se(e)),e.exec(`RELEASE migrate_memory_index_sources_identity`)}catch(t){throw e.exec(`ROLLBACK TO migrate_memory_index_sources_identity`),e.exec(`RELEASE migrate_memory_index_sources_identity`),t}}var Ft,It,Lt;function init_memory_schema(){return(init_memory_schema=e((()=>{init_error_utils(),init_memory_schema_base(),init_memory_schema_catalog(),init_memory_schema_provenance(),init_memory_schema_recall(),init_memory_schema_storage_migration(),init_openclaw_runtime_sqlite(),Ft=[`path`,`source`,`hash`,`mtime`,`size`],It=[`id`,...Ft],Lt=/* @__PURE__ */ new Map([[`id`,`INTEGER`],[`path`,`TEXT`],[`source`,`TEXT`],[`hash`,`TEXT`],[`mtime`,`REAL`],[`size`,`INTEGER`]])})))()}var L;function init_openclaw_agent_context_engine_turn_outbox_schema(){return(init_openclaw_agent_context_engine_turn_outbox_schema=e((()=>{k(),b(),D(),L=`context_engine_turn_outbox`,A(()=>x(O,L,{endMarker:`CREATE TABLE IF NOT EXISTS cache_entries (`,includeEndMarker:!1,errorMessage:`OpenClaw context-engine turn outbox schema markers are missing.`}),{tables:[L],indexes:[`idx_agent_context_engine_turn_outbox_engine`]})})))()}var Rt;function init_openclaw_agent_goal_operations_schema(){return(init_openclaw_agent_goal_operations_schema=e((()=>{Rt=`session_goal_operations`})))()}function interruptHistoricalPendingInputs(e,t){t===24&&Ie(e,`session_pending_inputs`,`recovery_intent_json`)&&e.exec(`UPDATE session_pending_inputs SET state = 'interrupted' WHERE state = 'queued'`)}var R,z;function init_openclaw_agent_pending_inputs_schema(){return(init_openclaw_agent_pending_inputs_schema=e((()=>{k(),g(),b(),Me(),D(),C(),R=`session_pending_inputs`,z=`session_input_completions`,A(()=>x(O,R,{endMarker:`ON session_pending_inputs(session_key, session_id, seq DESC);`,errorMessage:`OpenClaw pending-input schema marker is missing.`}),{tables:[R],indexes:[`idx_agent_session_pending_inputs_session`]}),A(()=>x(O,z,{endMarker:`ON session_input_completions(session_key);`,errorMessage:`OpenClaw input-completion schema marker is missing.`}),{tables:[z],indexes:[`idx_agent_session_input_completions_session_key`]})})))()}function sessionEntrySnapshotsSchemaSql(e){return x(e,`session_entry_snapshots`,{endMarker:`CREATE INDEX IF NOT EXISTS idx_agent_session_nodes_updated_at`,includeEndMarker:!1})}function withoutSessionEntrySnapshotsSchema(e){return e.includes(`CREATE TABLE IF NOT EXISTS session_entry_snapshots (`)?e.replace(`  snapshot_revision INTEGER NOT NULL DEFAULT 0,
`,``).replace(sessionEntrySnapshotsSchemaSql(e),``):e}function init_openclaw_agent_session_snapshots_schema(){return(init_openclaw_agent_session_snapshots_schema=e((()=>{b()})))()}function withoutAgentColdCleanupMarks(e){return e.replace(/CREATE TABLE IF NOT EXISTS session_transcript_cold_cleanup_marks \([\s\S]*?\n\) STRICT, WITHOUT ROWID;\n\n/u,``)}var B,V;function init_openclaw_agent_session_transcript_archive_schema(){return(init_openclaw_agent_session_transcript_archive_schema=e((()=>{k(),b(),D(),B=`session_transcript_archives`,V=`session_transcript_cold_cleanup_marks`,A(()=>x(O,B,{endMarker:`CREATE TABLE IF NOT EXISTS transcript_rewrite_watermarks (`,includeEndMarker:!1,errorMessage:`OpenClaw session transcript archive schema markers are missing.`}),{tables:[B,`session_transcript_cold_archives`],indexes:[`idx_agent_session_transcript_archives_pending`,`idx_agent_session_transcript_archives_retention`]}),A(()=>x(O,V,{endMarker:`CREATE TABLE IF NOT EXISTS trajectory_runtime_events (`,includeEndMarker:!1,errorMessage:`OpenClaw cold cleanup mark schema markers are missing.`}),{tables:[V]})})))()}function withDeployedTranscriptFtsRowSchema(e){let t=x(e,`session_transcript_index_state`);return e.replace(t,t.replace(`  updated_at INTEGER NOT NULL,`,`  fts_row_count INTEGER,
  updated_at INTEGER NOT NULL,`)).replace(`CREATE VIRTUAL TABLE IF NOT EXISTS session_transcript_fts USING fts5(`,`${zt}\nCREATE VIRTUAL TABLE IF NOT EXISTS session_transcript_fts USING fts5(`)}var zt;function init_openclaw_agent_transcript_fts_schema_source(){return(init_openclaw_agent_transcript_fts_schema_source=e((()=>{b(),zt=`CREATE TABLE IF NOT EXISTS session_transcript_fts_rows (
  session_id TEXT NOT NULL,
  fts_rowid INTEGER NOT NULL PRIMARY KEY
) STRICT;

CREATE INDEX IF NOT EXISTS idx_agent_transcript_fts_rows_session
  ON session_transcript_fts_rows(session_id);
`})))()}function withoutAgentOptionalReferencesIndex(e){return e.replace(/\nCREATE INDEX IF NOT EXISTS idx_agent_session_nodes_optional_references\b[^;]*;\n/gu,``)}function withLegacyAgentStorageSchema(e,t=21){let n=withoutAgentColdCleanupMarks(withoutAgentOptionalReferencesIndex(withoutSessionEntrySnapshotsSchema(e)));for(let[e,t]of Object.entries(Bt))n=n.replace(x(n,e),t);return n.includes(`CREATE TABLE IF NOT EXISTS session_transcript_fts_rows (`)&&(n=n.replace(x(n,`session_transcript_fts_rows`,{endMarker:`INSERT OR IGNORE INTO memory_index_state`,includeEndMarker:!1}),``)),t===22?withDeployedTranscriptFtsRowSchema(n):n}var Bt;function init_openclaw_agent_storage_schema(){return(init_openclaw_agent_storage_schema=e((()=>{b(),w(),init_openclaw_agent_session_snapshots_schema(),init_openclaw_agent_session_transcript_archive_schema(),init_openclaw_agent_transcript_fts_schema_source(),Bt={transcript_events:`CREATE TABLE IF NOT EXISTS transcript_events (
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
) STRICT;`}})))()}function withLegacyCanonicalSessionValidationTriggers(e){return e.replace(`CREATE TABLE IF NOT EXISTS session_windows (`,`${H}\nCREATE TABLE IF NOT EXISTS session_windows (`).replace(`CREATE TABLE IF NOT EXISTS conversations (`,`${Vt}\nCREATE TABLE IF NOT EXISTS conversations (`)}function canonicalSessionValidationSchemaSql(e=O){return x(e,`session_canonical_validation_pending`,{endMarker:`CREATE TABLE IF NOT EXISTS conversations (`,includeEndMarker:!1})}function withoutCanonicalSessionValidationSchema(e){return e.includes(`CREATE TABLE IF NOT EXISTS session_canonical_validation_pending (`)?e.replace(canonicalSessionValidationSchemaSql(e),``):e}function withoutAgentJsonPredicateColumns(e){let t=e;for(let[e,n]of Object.entries(Wt))t=t.replace(`  ${e} ${n},\n`,``);return t}function sessionParticipantsSchemaSql(){return x(O,Ye,{endMarker:`CREATE TABLE IF NOT EXISTS session_key_contract (`,includeEndMarker:!1,errorMessage:`OpenClaw session participant schema markers are missing.`})}function withLegacySessionParticipantsSchema(e){return withoutCanonicalSessionValidationSchema(e).replace(sessionParticipantsSchemaSql().trim(),Gt)}function withoutOutboxEnqueueSequence(e){return e.replace(`  enqueue_sequence INTEGER PRIMARY KEY,
  advancement_key TEXT NOT NULL UNIQUE,`,`  advancement_key TEXT NOT NULL PRIMARY KEY,`)}function withLegacyAgentWriteLayout(e){return e.replace(/(CREATE TABLE IF NOT EXISTS memory_entry_origins \([\s\S]*?\n\) STRICT), WITHOUT ROWID;/u,`$1;`).replace(`ON session_windows(primary_conversation_id)`,`ON session_windows(primary_conversation_id, updated_at DESC, session_id)`).replace(`CREATE INDEX IF NOT EXISTS idx_agent_transcript_event_sequence`,`${Jt}CREATE INDEX IF NOT EXISTS idx_agent_transcript_event_sequence`)}function getOpenClawAgentMigrationSchema(e){let t=e<39?nn:e<40?tn:e<41?en:e<42?$t:e<43?Qt:e<44?Zt:e<45?Xt:e<48?U:O,n=e<39?ct(t):t,r=e<37?nt(n):n,i=e<31?xt(r):r,a=e<48?bt(i):i,o=e<30?dt(a):a,s=e<29?at(o):o,c=e<28?withLegacyAgentWriteLayout(s):s,l=e<27?withoutOutboxEnqueueSequence(c):c,u=e<26?withoutAgentJsonPredicateColumns(l):l,d=e<25?withLegacyCanonicalSessionValidationTriggers(u):u,f=e<24?withoutSessionEntrySnapshotsSchema(d):d,p=e<23?withLegacyAgentStorageSchema(f,e):f;return e<18?withLegacySessionParticipantsSchema(p):e<21?withoutCanonicalSessionValidationSchema(p):p}var H,Vt,Ht,Ut,Wt,Gt,Kt,qt,Jt,Yt,U,Xt,Zt,Qt,$t,en,tn,nn,W,rn,an,on,G,sn,cn,K,q,ln,un,dn;function init_openclaw_agent_schema_history(){return(init_openclaw_agent_schema_history=e((()=>{if(b(),pe(),ot(),yt(),lt(),rt(),w(),it(),tt(),et(),ut(),D(),init_openclaw_agent_session_snapshots_schema(),init_openclaw_agent_session_transcript_archive_schema(),init_openclaw_agent_storage_schema(),vt(),ft(),_t(),H=`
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
`,Vt=`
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
`,Ht=Object.freeze([...`${H}\n${Vt}`.matchAll(/CREATE TRIGGER IF NOT EXISTS (\w+)/gu)].map(e=>e[1])),Ut={session_nodes:[`session_started_at`,`has_optional_references`],transcript_events:[`navigation_type`,`navigation_custom_type`,`navigation_display`,`message_role`,`navigation_last_type`,`navigation_last_custom_type`,`navigation_valid`],context_engine_turn_outbox:[`payload_state`]},Wt={session_started_at:`INTEGER`,has_optional_references:`INTEGER NOT NULL DEFAULT 0`,payload_state:`TEXT`,navigation_type:`TEXT`,navigation_custom_type:`TEXT`,navigation_display:`INTEGER NOT NULL DEFAULT 0`,message_role:`TEXT`,navigation_last_type:`TEXT`,navigation_last_custom_type:`TEXT`,navigation_valid:`INTEGER NOT NULL DEFAULT 1`},Gt=`CREATE TABLE IF NOT EXISTS session_participants (
  session_key TEXT NOT NULL,
  actor_type TEXT NOT NULL,
  actor_id TEXT NOT NULL,
  actor_source TEXT,
  contribution_count INTEGER,
  first_prompted_at INTEGER NOT NULL,
  last_prompted_at INTEGER NOT NULL,
  PRIMARY KEY (session_key, actor_type, actor_id),
  FOREIGN KEY (session_key) REFERENCES session_nodes(session_key) ON DELETE CASCADE
) STRICT;`,Kt=[`session_participants.actor_source`,`session_participants.contribution_count`],qt=`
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
`,Jt=`CREATE INDEX IF NOT EXISTS idx_agent_transcript_event_parent
  ON transcript_event_identities(session_id, parent_id)
  WHERE parent_id IS NOT NULL;

`,Yt=withoutAgentColdCleanupMarks(O),U=withoutAgentOptionalReferencesIndex(Yt),Xt=U.replace(`,
  archive_undo_marker TEXT
`,`
`),Zt=ht(Xt),Qt=St(Zt),$t=mt(Qt),en=$e($t),tn=st(en),nn=tn.replace(/\nCREATE INDEX IF NOT EXISTS idx_agent_(?:session_input_completions_session_key|conversation_deliveries_source_session)\b[^;]*;\n/gu,``),W=x(O,`board_tabs`,{endMarker:`CREATE TABLE IF NOT EXISTS session_progress_cards (`,includeEndMarker:!1,errorMessage:`OpenClaw agent board schema markers are missing from the canonical schema.`}),rn=W,an=at(dt(xt(nt(bt(nn))))).replace(W,``),on=`session_progress_cards`,G=x(an,on,{endMarker:`CREATE TABLE IF NOT EXISTS heartbeat_outcomes (`,includeEndMarker:!1,errorMessage:`OpenClaw agent progress-card schema markers are missing.`}),sn=an.replace(G,``),cn=`CREATE TABLE IF NOT EXISTS session_suggestions (`,K=x(sn,`session_members`,{endMarker:`CREATE TABLE IF NOT EXISTS heartbeat_outcomes (`,includeEndMarker:!1,errorMessage:`OpenClaw agent session-sharing schema markers are missing.`}),q=K.indexOf(cn),q===-1)throw Error(`OpenClaw agent session-suggestions schema marker is missing.`);ln=K.slice(0,q),un=K.slice(q),dn=withLegacySessionParticipantsSchema(withLegacyAgentStorageSchema(withLegacyCanonicalSessionValidationTriggers(withoutAgentJsonPredicateColumns(withoutOutboxEnqueueSequence(withLegacyAgentWriteLayout(sn.replace(K,``)))))))})))()}function ensureOpenClawAgentProgressCardSchemaInTransaction(e){if(!e.isTransaction)throw Error(`progress-card schema ensure requires an active transaction`);v(e)||Le(e,`session_progress_cards`)||e.exec(G)}function init_openclaw_agent_progress_card_schema(){return(init_openclaw_agent_progress_card_schema=e((()=>{_(),init_openclaw_agent_schema_history(),C()})))()}var fn,pn,mn;function init_openclaw_agent_standing_intents_schema(){return(init_openclaw_agent_standing_intents_schema=e((()=>{g(),Me(),fn=`standing_intents`,pn=`standing_intents_fts`,mn=[`standing_intents_fts_config`,`standing_intents_fts_data`,`standing_intents_fts_docsize`,`standing_intents_fts_idx`]})))()}var hn;function init_openclaw_agent_db_schema_compatibility(){return(init_openclaw_agent_db_schema_compatibility=e((()=>{init_memory_schema_provenance(),init_memory_schema_recall(),init_memory_schema(),init_openclaw_agent_context_engine_turn_outbox_schema(),qe(),w(),init_openclaw_agent_goal_operations_schema(),init_openclaw_agent_pending_inputs_schema(),init_openclaw_agent_progress_card_schema(),init_openclaw_agent_session_transcript_archive_schema(),init_openclaw_agent_standing_intents_schema(),hn={allowCompatibleAdditiveColumns:!0,allowedMissingTables:[`session_reactions`,`memory_entry_origins`,`memory_session_tombstones`,j,P,L,`message_tool_run_outcomes`,Rt,R,z,Ye,on,B,V,fn,pn,...mn],allowedMissingColumns:[...Je.map(({columnName:e,tableName:t})=>`${t}.${e}`),`standing_intents.creator_sender`,...Ge.map(({columnName:e,tableName:t})=>`${t}.${e}`)],allowedColumnDefinitions:{"session_pending_inputs.recovery_intent_json":[`recovery_intent_json TEXT`],"conversations.delivery_target":[`delivery_target TEXT NOT NULL DEFAULT ''`]},allowedMissingIndexes:[`idx_agent_transcript_context_pending`,`idx_agent_session_nodes_label`,`idx_agent_session_nodes_entry_not_valid`,`idx_agent_session_nodes_optional_references`,`idx_agent_session_input_completions_session_key`,`idx_agent_conversation_deliveries_source_session`],optionalCanonicalTriggerGroups:[{tableName:`memory_index_chunks`,triggers:De},{tableName:y,triggers:xe}]}})))()}function recordOpenClawAgentDatabaseReadOpenFailure(e){typeof e==`object`&&e&&ne(e)!==void 0&&gn.add(e)}function classifyOpenClawAgentDatabaseReadError(e,t){if(v(e))return t;try{let n=Ve(e,O,hn).filter(e=>e.code===`missing-table`).map(e=>e.objectName);return n.length>0?new Re(`table-missing`,{cause:t},n):t}catch{return t}}var gn;function init_openclaw_agent_db_read_error(){return(init_openclaw_agent_db_read_error=e((()=>{_(),te(),He(),c(),init_openclaw_agent_db_schema_compatibility(),D(),ze(),gn=s(Symbol.for(`openclaw.agentDatabaseSettledReadOpenFailures`),()=>/* @__PURE__ */ new WeakSet)})))()}function readDefinitions(e,t){let n=/* @__PURE__ */ new Map,r=`session_canonical_validation_pending`,i=t?[...t.tableSql.has(r)?[{name:r,sql:t.tableSql.get(r),type:`table`}]:[],...Array.from(t.triggers).flatMap(([e,t])=>e===r||_n.has(t.table)?[{name:e,sql:t.sql,type:`trigger`}]:[])]:e.prepare(vn).all();for(let e of i){if(typeof e.name!=`string`||typeof e.sql!=`string`)throw Error(`Session canonical validation schema has an unreadable definition`);e.name===r&&e.type!==`table`?n.set(e.name,null):n.get(e.name)!==null&&n.set(e.name,Ae(e.sql))}return n}function assertCanonicalSessionValidationSchema(e){if(v(e)){let t=de(e);if(t?.store!==`agent`||t.version<21)throw Error(`Session canonical validation requires current PostgreSQL agent admission`);return}let t=h(e),n=t?.schemaVersion??ce(e);if(typeof n!=`number`)throw Error(`Session canonical validation schema version is unavailable`);let r=J.get(e);if(r&&(t?r.schema===t:!r.schema&&r.cookie===n))return;J.delete(e);let i=readDefinitions(e,t);for(let t of/* @__PURE__ */ new Set([...yn.keys(),...i.keys()]))if(yn.get(t)!==i.get(t)){if(t===`session_canonical_validation_pending`&&i.get(t)!==null&&(bn??={tables:ie(Ue(O),`canonical agent catalog`).tables.filter(e=>e.name===t).map(e=>Object.assign({},e,{indexes:e.indexes.filter(e=>e.unique===1)})),views:[]},Ve(e,bn,{allowCompatibleAdditiveColumns:!0}).length===0))continue;throw classifyOpenClawAgentDatabaseReadError(e,/* @__PURE__ */ Error(`Session canonical validation schema is missing or drifted: ${t}; run openclaw doctor --fix with the compatible build.`))}(t||!e.isTransaction)&&J.set(e,{cookie:n,schema:t})}function adoptCanonicalSessionValidationSchema(e){if(v(e)){assertCanonicalSessionValidationSchema(e);return}let t=h(e);if(!t)throw Error(`Canonical schema handoff requires admitted schema facts`);J.set(e,{cookie:t.schemaVersion,schema:t})}var _n,vn,J,yn,bn;function init_openclaw_agent_canonical_validation_schema(){return(init_openclaw_agent_canonical_validation_schema=e((()=>{se(),_(),He(),g(),b(),c(),w(),init_openclaw_agent_db_read_error(),D(),Be(),init_openclaw_agent_schema_history(),_n=/* @__PURE__ */ new Set([`session_nodes`,`session_windows`,`session_key_contract`,`session_canonical_validation_pending`]),vn=`SELECT name, sql, type FROM main.sqlite_schema
  WHERE name = 'session_canonical_validation_pending'
    OR (type = 'trigger' AND tbl_name IN (
      'session_nodes', 'session_windows', 'session_key_contract', 'session_canonical_validation_pending'
    ))`,J=s(Symbol.for(`openclaw.agentCanonicalValidationSchemas`),()=>/* @__PURE__ */ new WeakMap),yn=/* @__PURE__ */ new Map([[`session_canonical_validation_pending`,Ae(x(O,`session_canonical_validation_pending`))]])})))()}function hasOpenClawAgentCanonicalValidationReceiptColumn(e){let{tableName:t,columnName:n}=Ke;return Ie(e,t,n)}function physicalReceipt(e){let t=E(e);if(t&&typeof t.identity==`string`)return JSON.stringify([1,e.agentId,t.identity,t.birthtime])}function hasPersistedOpenClawAgentCanonicalValidation(e){let t=physicalReceipt(e);return t!==void 0&&m(e.db,Y)===t}function loadOpenClawAgentCanonicalValidationReceipt(e,t){let n=physicalReceipt(e);if(!n)return!1;let r=m(e.db,Y);if(r===void 0){if(!hasOpenClawAgentCanonicalValidationReceiptColumn(e.db))return!1;assertCanonicalSessionValidationSchema(e.db),r=t?t.canonicalReady:Ne(e.db,Pe(e.db).selectFrom(`session_key_contract`).select(`canonical_ready`).where(`id`,`=`,1))?.canonical_ready??null,u(e.db,Y,r)}return r===n}var Y;function init_openclaw_agent_canonical_validation_receipt(){return(init_openclaw_agent_canonical_validation_receipt=e((()=>{Fe(),f(),init_openclaw_agent_canonical_validation_schema(),qe(),Qe(),C(),Y={name:`agent.canonical-validation-receipt`,lifetime:`process`,schemaDependent:!0,read:e=>e===null||typeof e==`string`?e:void 0}})))()}function matchesAgentDatabaseValidation(e,t){let n=E(e);return t.agentId===e.agentId&&t.identity===n?.identity&&t.birthtime===n?.birthtime&&Atomics.load(new Int32Array(t.valid),0)===1}function revokeAgentDatabaseValidation(e,t){Atomics.load(new Int32Array(e.valid),0)===1&&Atomics.store(new Int32Array(e.revokedBy),0,xn.indexOf(t)),Atomics.store(new Int32Array(e.valid),0,0)}function describeAgentDatabaseValidationMismatch(e,t){if(Atomics.load(new Int32Array(t.valid),0)!==1){let e=Atomics.load(new Int32Array(t.revokedBy),0);return`the receipt was revoked by ${e>0?xn[e]:`an unknown owner`}`}if(t.agentId!==e.agentId)return`the receipt belongs to agent ${t.agentId}, not ${e.agentId}`;let n=E(e);return`the open file is ${n?.identity??`unidentified`}/${n?.birthtime??`?`}, the receipt names ${t.identity}/${t.birthtime}`}function createOpenClawAgentDatabaseValidationReceipt(e,t){let{identity:n,birthtime:r}=T(e);if(typeof n!=`string`||r===void 0)throw Error(`Only persistent agent databases retain integrity validation`);let i={agentId:e.agentId,identity:n,birthtime:r,receiptId:Et(),integrityVerifiedAt:v(e.db)?void 0:re(e.db)?.verifiedAt,valid:new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT),revokedBy:new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT),canonicalReady:new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT)};return t&&Atomics.store(new Int32Array(i.canonicalReady),0,1),Atomics.store(new Int32Array(i.valid),0,1),i}var X,xn;function init_openclaw_agent_db_validation_facts(){return(init_openclaw_agent_db_validation_facts=e((()=>{_(),f(),Qe(),X={name:`agent.completed-validation`,lifetime:`process`,read(e){if(!o(e))return;let t=e;return t.revokedBy??=new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT),t}},xn=[`not revoked`,`a lease release without a confirmed close`,`a failed close`,`agent database disposal`,`a maintenance write`,`a refused open`,`registration without an admitted connection`,`agent database unregistration`,`a failed schema refresh`,`a successor receipt`,`agent removal`,`a validation cache reset`,`a reopen that must converge`,`a failed open`,`an open that retained its database`,`execution cleanup`,`execution retirement`,`a missing database file`,`a database file identity change`,`connection replacement`,`a refused admission handoff`,`a superseded alias`]})))()}function createAgentValidationObservation(e,t){function releaseValidationObservation(e){Z.get(e)?.close()}function observeValidationPath(n,r){let i=Z.get(n);if(i)return r?i.revalidate():i.ready;let revalidate=async()=>{let r=e(n);if(r&&Atomics.load(new Int32Array(r.valid),0)===1)try{p(await Tt(n,{bigint:!0}),{key:`file:${r.identity}`,birthtime:r.birthtime})}catch{e(n)===r&&t(n,r.identity)}},a=Xe(wt.dirname(n),(e,t)=>{(t!==`change`||e===void 0)&&(e===void 0||(process.platform===`win32`?e.toLowerCase()===wt.basename(n).toLowerCase():e===wt.basename(n)))&&revalidate()}),o=revalidate();return Z.set(n,{revalidate,ready:o,close(){a.close(),Z.delete(n)}}),o.finally(()=>{let e=Z.get(n);e?.ready===o&&delete e.ready})}return{observe:observeValidationPath,release:releaseValidationObservation}}var Z;function init_openclaw_agent_db_validation_observation(){return(init_openclaw_agent_db_validation_observation=e((()=>{Ze(),ee(),c(),Z=s(Symbol.for(`openclaw.agentDatabaseValidationObservations`),()=>/* @__PURE__ */ new Map)})))()}function adoptAgentValidationSchema(e,t,n,r){let i=t?.schema,a=n&&i&&!e.db.isTransaction?h(e.db):void 0,o=n&&i?.postgres&&!e.db.isTransaction?de(e.db):void 0,s=!!(n&&i&&Atomics.load(new Int32Array(i.valid),0)===1&&(i.postgres?o?.storeId===i.postgres.storeId&&o.namespace===i.postgres.namespace&&o.version===i.postgres.version:!v(e.db)&&(a?.schemaVersion===i.facts.schemaVersion&&a.userVersion===i.facts.userVersion||fe(e.db,i.facts)))&&Atomics.load(new Int32Array(i.valid),0)===1);if(r&&!s)throw Error(`Agent schema admission changed before handle adoption; retry the operation`);return s&&(adoptCanonicalSessionValidationSchema(e.db),t?.integrityVerifiedAt!==void 0&&!v(e.db)&&(re(e.db)===void 0&&l(e.db,t.integrityVerifiedAt),m(e.db,X)?.receiptId!==t.receiptId&&u(e.db,X,t))),s}function matchesValidationSchema(e,t){return e.postgres||t.postgres?!!(e.postgres&&t.postgres&&e.postgres.storeId===t.postgres.storeId&&e.postgres.namespace===t.postgres.namespace&&e.postgres.version===t.postgres.version):e.facts.schemaVersion===t.facts.schemaVersion&&e.facts.userVersion===t.facts.userVersion}function publishAgentValidationSchema(e,t){let n=h(e.db),r=v(e.db)?de(e.db):void 0,i=r?{postgres:r}:n?{facts:n}:void 0;if(t&&i&&!e.db.isTransaction){t.schema&&!matchesValidationSchema(t.schema,i)&&Atomics.store(new Int32Array(t.schema.valid),0,0);let n=t.schema?.valid;n&&Atomics.load(new Int32Array(n),0)===1||(n=new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT),Atomics.store(new Int32Array(n),0,1)),t.schema={...i,valid:n},u(e.db,X,t)}}function init_openclaw_agent_db_validation_schema(){return(init_openclaw_agent_db_validation_schema=e((()=>{se(),_(),f(),g(),init_openclaw_agent_canonical_validation_schema(),init_openclaw_agent_db_validation_facts()})))()}function bindValidationLifetime(e,t){let n=$.get(e.db);if(!e.db.isOpen||n?.validation===t)return;n?.unregister();let r=T(e).canonicalPath,i=me(e.db),a=le(i,e=>{let revoke=t=>{t&&(!e||t.postgres||t.facts.schemaVersion!==e.schemaVersion||t.facts.userVersion!==e.userVersion)&&Atomics.store(new Int32Array(t.valid),0,0)};revoke(t.schema);let n=Q.get(r)?.validation;n?.schema&&n.agentId===t.agentId&&n.identity===t.identity&&revoke(n.schema)}),o=ve(i,n=>{n===`replace`&&revokeAgentDatabaseValidation(t,`connection replacement`),$.delete(e.db),a(),o()});$.set(e.db,{validation:t,unregister:()=>{a(),o()}})}function adoptOpenClawAgentDatabaseSchema(e,t=!0,n=!1){return adoptAgentValidationSchema(e,getOpenClawAgentDatabaseValidation(e),t,n)}function hasRevokedOpenClawAgentDatabaseValidation(e,t){let n=Q.get(typeof e==`string`?d(e):e.canonicalPath);return t!==void 0&&Atomics.load(new Int32Array(t.valid),0)!==1||n?.revoked===!0||n?.validation!==void 0&&Atomics.load(new Int32Array(n.validation.valid),0)!==1}function getOpenClawAgentDatabaseValidation(e){let t=T(e).canonicalPath,n=Q.get(t);if(!n?.revoked){if(!n?.integrityVerified||!n.validation||n.validation.schema&&Atomics.load(new Int32Array(n.validation.schema.valid),0)!==1||!matchesAgentDatabaseValidation(e,n.validation)){let r=m(e.db,X);r&&matchesAgentDatabaseValidation(e,r)&&(n&&(n.agentId===void 0||n.agentId===e.agentId)&&(!n.validation||matchesAgentDatabaseValidation(e,n.validation))?(n.agentId=e.agentId,n.validation&&n.validation.receiptId===r.receiptId?n.validation.schema=r.schema:n.validation=r,n.integrityVerified=!0):(n={agentId:e.agentId,validation:r,integrityVerified:!0},Q.set(t,n)))}if(n?.integrityVerified&&n.validation&&matchesAgentDatabaseValidation(e,n.validation))return bindValidationLifetime(e,n.validation),n.validation}}function getOpenClawAgentDatabaseValidationForTransfer(e){return readPathValidation(e.canonicalPath??(Q.has(e.path)?e.path:d(e.path)),e.agentId)}function readPathValidation(e,t){let n=Q.get(e);if(n?.integrityVerified&&n.validation?.agentId===t&&Atomics.load(new Int32Array(n.validation.valid),0)===1)return n.validation}function retireReplacedAgentValidation(e,t,n){if(!n)return;let r=getOpenClawAgentDatabaseValidationForTransfer({agentId:e,path:t,canonicalPath:t});r&&r.identity!==n.physicalIdentity&&invalidatePathValidation(t,`a database file identity change`,r.identity)}function captureValidationTransfer(e,t){let n=e.canonicalPath??d(e.path),r=Q.get(n),i=r&&(r.agentId??r.validation?.agentId)===e.agentId?r:{...r,agentId:e.agentId,integrityVerified:r?.integrityVerified??!1};Q.set(n,i);let a=i.validation,o=a?Atomics.load(new Int32Array(a.valid),0):void 0;return(r,s)=>{let c=X.read(s);if(!c||c.agentId!==e.agentId||c.identity!==r||typeof c.birthtime!=`string`||typeof c.receiptId!=`string`||c.receiptId.length===0)return`invalid`;let l=c.schema,u=Atomics.load(new Int32Array(c.valid),0),d=l&&Atomics.load(new Int32Array(l.valid),0);if(u!==0&&u!==1||t&&(!l||d!==0&&d!==1))return`invalid`;if(t&&d!==1||Q.get(n)!==i||a&&o===1&&Atomics.load(new Int32Array(a.valid),0)!==1||i.validation!==a&&i.validation&&(i.validation.identity!==r||Atomics.load(new Int32Array(i.validation.valid),0)!==1)||Atomics.load(new Int32Array(c.valid),0)!==1)return t&&Q.get(n)?.revoked&&revokeAgentDatabaseValidation(c,`a refused admission handoff`),`stale`;if(i.integrityVerified&&i.validation?.agentId===e.agentId&&i.validation.identity===r&&i.validation.birthtime===c.birthtime&&Atomics.load(new Int32Array(i.validation.valid),0)===1){i.validation.integrityVerifiedAt??=c.integrityVerifiedAt;let e=i.validation.schema;return e&&l&&d===1&&Atomics.load(new Int32Array(e.valid),0)===1&&matchesValidationSchema(e,l)||(e&&Atomics.store(new Int32Array(e.valid),0,0),i.validation.schema=l),`accepted`}hasRevokedOpenClawAgentDatabaseValidation({canonicalPath:n})&&Atomics.store(new Int32Array(c.canonicalReady),0,0);let f=i.validation?.identity===r?[...Q].flatMap(([t,i])=>t!==n&&i.validation?.agentId===e.agentId&&i.validation.identity===r?[t]:[]):[];if(o!==0&&i.integrityVerified)invalidatePathValidation(n,`a successor receipt`);else if(o===0)for(let e of f){let t=Q.get(e)?.validation;t&&t.receiptId!==c.receiptId&&revokeAgentDatabaseValidation(t,`a superseded alias`)}Object.assign(i,{validation:c,integrityVerified:!0,revoked:void 0}),Q.set(n,i);for(let e of f)Q.set(e,{validation:c,integrityVerified:!0});return`accepted`}}function captureOpenClawAgentDatabaseAdmissionPublication(e){let t=captureValidationTransfer(e,!0);return(i,a)=>{let o=t(i,a);if(o===`invalid`)throw new n;let s=getOpenClawAgentDatabaseValidationForTransfer(e)?.schema;if(o===`stale`||!s||Atomics.load(new Int32Array(s.valid),0)!==1)throw new r}}function captureOpenClawAgentDatabaseAliasPublication(e){let t=captureOpenClawAgentDatabaseAdmissionPublication(e);return(n,r)=>{let i=getOpenClawAgentDatabaseValidationForTransfer(e);o(r)&&r.agentId===e.agentId&&r.identity===n&&i?.identity===n&&typeof r.receiptId==`string`&&r.receiptId.length>0&&i.receiptId===r.receiptId&&i.valid===r.valid&&i.schema&&o(r.schema)&&i.schema.valid===r.schema.valid&&Atomics.load(new Int32Array(i.schema.valid),0)===1||t(n,r)}}function canonicalValidationReceipt(e){let t=E(e)?.canonicalPath;if(!e.db.isOpen||!t)return;let n=Q.get(t)?.validation;if(n&&matchesAgentDatabaseValidation(e,n))return bindValidationLifetime({...e,path:t},n),n}function hasOpenClawAgentCanonicalValidation(e){let t=canonicalValidationReceipt(e);if(t)return Atomics.load(new Int32Array(t.canonicalReady),0)===1&&Atomics.load(new Int32Array(t.valid),0)===1;let n=E(e)?.canonicalPath;if(!n||e.db.isTransaction||Q.get(n)?.validation!==void 0||hasRevokedOpenClawAgentDatabaseValidation(n)||!hasPersistedOpenClawAgentCanonicalValidation(e))return!1;let r=createOpenClawAgentDatabaseValidationReceipt(e,!0),i=Q.get(n)??{integrityVerified:!1};return i.validation=r,Q.set(n,i),bindValidationLifetime({...e,path:n},r),!0}function markOpenClawAgentCanonicalValidation(e){let t=canonicalValidationReceipt(e);if(!t)return!1;let publish=()=>{Atomics.load(new Int32Array(t.valid),0)===1&&Atomics.store(new Int32Array(t.canonicalReady),0,1)};return e.db.isTransaction?he(e.db,{stage:()=>{},rollback:()=>{},commit:publish}):(publish(),Atomics.load(new Int32Array(t.valid),0)===1)}function adoptOpenClawAgentDatabaseValidation(e,t){if(!matchesAgentDatabaseValidation(e,t))return!1;if(getOpenClawAgentDatabaseValidation(e))return!0;let n=T(e).canonicalPath;return hasRevokedOpenClawAgentDatabaseValidation(n)&&Atomics.store(new Int32Array(t.canonicalReady),0,0),invalidateOpenClawAgentDatabaseValidation(n,`a successor receipt`),Q.set(n,{validation:t,integrityVerified:!0}),bindValidationLifetime(e,t),!0}function isOpenClawAgentCanonicalStoreEmpty(e){return e.db.isTransaction||gt(e.db)<21?!1:(assertCanonicalSessionValidationSchema(e.db),e.db.prepare(`SELECT
    EXISTS(SELECT 1 FROM session_nodes) OR
    EXISTS(SELECT 1 FROM session_canonical_validation_pending) AS populated`).get()?.populated===0)}function setOpenClawAgentDatabaseValidation(e){let t=T(e).canonicalPath,n=hasRevokedOpenClawAgentDatabaseValidation(t),r=createOpenClawAgentDatabaseValidationReceipt(e,isOpenClawAgentCanonicalStoreEmpty(e)||!n&&!e.db.isTransaction&&loadOpenClawAgentCanonicalValidationReceipt(e)),i=Q.get(t);return!n&&i&&(i.agentId===void 0||i.agentId===e.agentId)&&(!i.validation||matchesAgentDatabaseValidation(e,i.validation))?(i.validation&&(r.integrityVerifiedAt!==void 0&&(i.validation.integrityVerifiedAt=r.integrityVerifiedAt),Atomics.store(new Int32Array(i.validation.canonicalReady),0,Atomics.load(new Int32Array(r.canonicalReady),0)),r=i.validation),i.validation=r,i.integrityVerified=!0):(invalidateOpenClawAgentDatabaseValidation(t,`a successor receipt`),Q.set(t,{validation:r,integrityVerified:!0})),bindValidationLifetime(e,r),publishOpenClawAgentDatabaseSchema(e),r}function publishOpenClawAgentDatabaseSchema(e){publishAgentValidationSchema(e,getOpenClawAgentDatabaseValidation(e))}function invalidateOpenClawAgentDatabaseValidation(e,t,n){invalidatePathValidation(typeof e==`string`?d(e):e.canonicalPath,t,n)}function invalidatePathValidation(e,t,n=Q.get(e)?.validation?.identity){let r=/* @__PURE__ */ new Set([e]);if(n)for(let[e,t]of Q)t.validation?.identity===n&&r.add(e);for(let e of r){Sn.release(e);let n=Q.get(e),r=n?.validation;r&&revokeAgentDatabaseValidation(r,t),Q.set(e,{agentId:n?.agentId,validation:r,integrityVerified:!1,revoked:!0})}}function clearOpenClawAgentDatabaseValidationCache(e){let n=e===void 0?void 0:d(e);for(let e of Q.keys())(n===void 0||t(n,e))&&(invalidateOpenClawAgentDatabaseValidation(e,`a validation cache reset`),Q.delete(e))}var Q,Sn,$;function init_openclaw_agent_db_validation_cache(){return(init_openclaw_agent_db_validation_cache=e((()=>{ge(),oe(),_(),f(),_e(),g(),ee(),c(),i(),init_openclaw_agent_canonical_validation_receipt(),init_openclaw_agent_canonical_validation_schema(),w(),Qe(),a(),pt(),init_openclaw_agent_db_validation_facts(),init_openclaw_agent_db_validation_observation(),init_openclaw_agent_db_validation_schema(),Q=s(Symbol.for(`openclaw.agentDatabaseValidatedPaths`),()=>/* @__PURE__ */ new Map,()=>clearOpenClawAgentDatabaseValidationCache()),Sn=createAgentValidationObservation(e=>Q.get(e)?.validation,(e,t)=>invalidatePathValidation(e,`a database file identity change`,t)),$=s(Symbol.for(`openclaw.agentDatabaseValidationBindings`),()=>/* @__PURE__ */ new WeakMap)})))()}export{withoutAgentColdCleanupMarks as $,Ut as A,Kt as B,classifyOpenClawAgentDatabaseReadError as C,init_openclaw_agent_db_schema_compatibility as D,hn as E,dn as F,init_openclaw_agent_schema_history as G,qt as H,ln as I,withLegacyAgentStorageSchema as J,sessionParticipantsSchemaSql as K,Ht as L,G as M,un as N,ensureOpenClawAgentProgressCardSchemaInTransaction as O,rn as P,init_openclaw_agent_session_transcript_archive_schema as Q,H as R,init_openclaw_agent_canonical_validation_schema as S,recordOpenClawAgentDatabaseReadOpenFailure as T,canonicalSessionValidationSchemaSql as U,W as V,getOpenClawAgentMigrationSchema as W,zt as X,withoutAgentOptionalReferencesIndex as Y,init_openclaw_agent_transcript_fts_schema_source as Z,hasOpenClawAgentCanonicalValidationReceiptColumn as _,getOpenClawAgentDatabaseValidation as a,init_memory_schema as at,adoptCanonicalSessionValidationSchema as b,hasRevokedOpenClawAgentDatabaseValidation as c,migrateMemoryIndexStorage as ct,markOpenClawAgentCanonicalValidation as d,init_memory_schema_recall as dt,init_openclaw_agent_session_snapshots_schema as et,publishOpenClawAgentDatabaseSchema as f,ensureMemoryChunkProvenance as ft,init_openclaw_agent_db_validation_facts as g,describeAgentDatabaseValidationMismatch as h,captureOpenClawAgentDatabaseAliasPublication as i,interruptHistoricalPendingInputs as it,Wt as j,init_openclaw_agent_progress_card_schema as k,init_openclaw_agent_db_validation_cache as l,ensureMemoryRecallMetadataSchema as lt,setOpenClawAgentDatabaseValidation as m,adoptOpenClawAgentDatabaseValidation as n,withoutSessionEntrySnapshotsSchema as nt,getOpenClawAgentDatabaseValidationForTransfer as o,migrateMemoryIndexSourcesIdentity as ot,retireReplacedAgentValidation as p,init_memory_schema_provenance as pt,init_openclaw_agent_storage_schema as q,captureOpenClawAgentDatabaseAdmissionPublication as r,init_openclaw_agent_pending_inputs_schema as rt,hasOpenClawAgentCanonicalValidation as s,init_memory_schema_storage_migration as st,adoptOpenClawAgentDatabaseSchema as t,sessionEntrySnapshotsSchemaSql as tt,invalidateOpenClawAgentDatabaseValidation as u,hasLegacyMemoryRecallMetadataColumns as ut,init_openclaw_agent_canonical_validation_receipt as v,init_openclaw_agent_db_read_error as w,assertCanonicalSessionValidationSchema as x,loadOpenClawAgentCanonicalValidationReceipt as y,Gt as z};