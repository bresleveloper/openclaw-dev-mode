import{l as isRecord}from"./record-coerce-BTbqdJ3-.mjs";import{r as getScopedDatabaseEngineSelection}from"./context-DZjni16e.mjs";import{n as readBackupEngineImage}from"./physical-store-inspection-UAwTc76e.mjs";import{t as readBackupEngine}from"./physical-store-DJM8pJ2o.mjs";import{a as withDatabasePortPostgres,i as withDatabasePortConnection}from"./port-provider-BWjKJbzv.mjs";import{i as readDatabasePortAllocations,n as materializeDatabasePort,o as readPostgresPortCapabilities,t as inspectDatabasePort}from"./port.worker-DZNSiEfn.mjs";import{a as postgresCatalogQuery,s as readPostgresCatalog,t as assertPostgresCatalog}from"./postgres-catalog-D58_5xY4.mjs";import{n as assertDatabasePortNamespaceOwner,r as readPostgresStoreMetadata,t as DatabasePortDataError}from"./postgres-store-metadata-D-aGU48t.mjs";import{a as DEFERRED_PLUGIN_MIGRATION_RUN_PREFIX,n as assertPluginCohortDatabaseRestoreRecords,t as assertPluginCohortDatabaseRestoreMigrations}from"./update-plugin-cohort-records-CdHbCaNs.mjs";import{c as sha256File,l as syncDirectory,s as requireDirectorySync}from"./directory-durability-o_aQCRBZ.mjs";import{n as ignoreMissingPath}from"./errno-DUBt6SQQ.mjs";import{t as copyFileHandle}from"./file-descriptor-CRkf5tcV.mjs";import{n as openNodeSqliteDatabase}from"./node-sqlite-6evGY-9c.mjs";import{y as readSqliteSchemaObjects}from"./sqlite-schema-facts-CzrlifoX.mjs";import{l as quoteSqliteIdentifier}from"./sqlite-schema-sql-XrfUK8rp.mjs";import{i as createVerifiedSqliteSnapshot}from"./sqlite-snapshot-Xf2xzoyF.mjs";import{i as resolvePreferredOpenClawTmpDir}from"./tmp-openclaw-dir-CQuMTjo0.mjs";import{n as decodePluginCohortRecoveryPairRows,y as PLUGIN_COHORT_RECOVERY_KEY_PREFIX}from"./update-run-recovery-store-rgx8Vyqt.mjs";import{n as UPDATE_RECOVERY_KEY_PREFIX}from"./update-run-recovery-keys-BitmNsnI.mjs";import{t as INSTALLED_PLUGIN_INDEX_STATE_KEY}from"./plugin-metadata-state.kernel-aYtlo0GZ.mjs";import{t as admitDatabasePortDescriptor}from"./port-descriptor-B_rY6EEr.mjs";import{i as writePostgresExportEnvelope,n as readSnapshotExportEnvelope,r as verifyPostgresExportEnvelope}from"./export-envelope-BeD5g-42.mjs";import{t as createGitBackupRowTransform}from"./git-backup-sanitizer-Bqn5efev.mjs";import{n as inspectPostgresGeneration,t as fingerprintPostgresGeneration}from"./postgres-generation-Dxqj60Nu.mjs";import{t as _usingCtx}from"./usingCtx-D9yZzTmL.mjs";import path from"node:path";import{createHash,randomUUID}from"node:crypto";import fs from"node:fs/promises";import{isDeepStrictEqual}from"node:util";import{withTempWorkspace}from"@openclaw/fs-safe/temp";
//!src/snapshot/database-backup-core.worker.ts
async function captureDatabaseArtifact(e){try{var t=_usingCtx();const n=t.a(await fs.open(e,fs.constants.O_RDONLY|fs.constants.O_NOFOLLOW));const r=await n.stat();if(!r.isFile()||r.nlink!==1)throw new Error(`Database artifact must be an unaliased regular file: ${e}`);const{digest:i,bytes:a}=await sha256File(n);return{path:e,sha256:i,size:a}}catch(e){t.e=e}finally{await t.d()}}async function artifact(e){const{sha256:t,size:n}=await captureDatabaseArtifact(e);return{sha256:t,sizeBytes:n}}async function assertDatabaseArtifact(e){if(!isDeepStrictEqual(await captureDatabaseArtifact(e.path),e))throw new Error(`Database artifact changed: ${e.path}`)}async function exportPostgresBackup(e){const{client:t,descriptor:n,anchor:r}=e;const i=path.join(e.directory,`.export.sqlite`);const a=path.join(e.directory,`database.sqlite`);const o=path.join(e.directory,`anchor.sqlite`);let s;try{var c=_usingCtx();e.assertCurrent();await fs.writeFile(i,``,{flag:`wx`,mode:384});const a=c.u(openNodeSqliteDatabase(i,{readBigInts:true}));const o={engine:`postgres`,db:t,namespace:r.namespace};s=await materializeDatabasePort({source:o,destination:{engine:`sqlite`,db:a},descriptor:n,storeId:r.storeId,assertCurrent:e.assertCurrent,transformRow:e.gitIdentity?createGitBackupRowTransform(e.gitIdentity,n.id,new Set(n.tables.map(({name:e})=>e))):void 0});s.allocations=await readDatabasePortAllocations(o,n)}catch(e){c.e=e}finally{c.d()}const l=[];e.assertCurrent();if(e.profile===`exact`)await fs.rename(i,a);else{const{createVerifiedSqliteSnapshot:t}=await import(`./sqlite-snapshot-Hp8jklab.mjs`);const{sanitizeOpenClawGlobalStateSnapshot:r}=await import(`./openclaw-state-snapshot-sanitizer-2RfnnZHs.mjs`);await t({sourcePath:i,targetPath:a,sourceAcquisition:{mode:`isolated-process`,stagingRoot:e.directory,preserveSourceArtifacts:true},preserveRowIds:true,async transform(t){if(e.gitIdentity)l.push(`git-exclude-secrets`);const i=t.prepare(`SELECT total_changes() AS n`).get()?.n;r(t);const{embedSessionColdArchivesInSnapshotInWorker:a}=await import(`./session-cold-storage-backup.worker-BDasfa-O.mjs`);await a({database:t,sourceStorePath:e.sourcePath});if(t.prepare(`SELECT total_changes() AS n`).get()?.n!==i)l.push(`transient-state`);if(e.gitIdentity)s.tables=(await inspectDatabasePort({engine:`sqlite`,db:t},n)).tables}});await fs.unlink(i)}const u={schemaVersion:2,snapshotId:path.basename(e.directory),createdAt:(/* @__PURE__ */ new Date()).toISOString(),profile:e.profile,source:{...r,owner:n.id,schemaVersion:n.version},exportSchemaVersion:n.version,activeFragments:[...n.activeFragments],verification:s,artifacts:{"database.sqlite":await artifact(a),"anchor.sqlite":await artifact(o)},sanitizedDifferences:l};e.assertCurrent();await writePostgresExportEnvelope(e.directory,u);return u}async function clonePostgresSchema(e){const t=`restore_${randomUUID().replaceAll(`-`,``)}`;try{return{namespace:t,verification:await materializeDatabasePort({source:{engine:`postgres`,db:e.client,namespace:e.anchor.namespace},destination:{engine:`postgres`,db:e.client,namespace:t},descriptor:e.descriptor,storeId:e.anchor.storeId,assertCurrent:e.assertCurrent})}}catch(n){await discardPostgresNamespace(e.client,t);throw n}}async function capturePostgresSchema(e){const{client:t,descriptor:n,anchor:r}=e;let i;const a=e.prune?JSON.stringify({openclawCapture:{prefixHash:createHash(`sha256`).update(e.prune.directoryPrefix).digest(`hex`),captureId:e.prune.captureId}}):void 0;try{const o=await clonePostgresSchema({...e,descriptor:{...n,postgresPostData:e=>`${n.postgresPostData?.(e)??``}\n;\n`+(a?`COMMENT ON SCHEMA "${e}" IS ${t.escapeLiteral(a)}`:``)}});i=o.namespace;const s={schemaVersion:2,snapshotId:path.basename(e.directory),createdAt:(/* @__PURE__ */ new Date()).toISOString(),profile:`exact`,source:{...r,owner:n.id,schemaVersion:n.version},exportSchemaVersion:n.version,activeFragments:[...n.activeFragments],verification:o.verification,carrier:`postgres-schema`,schema:i,artifacts:{"anchor.sqlite":await artifact(path.join(e.directory,`anchor.sqlite`))},sanitizedDifferences:[]};e.assertCurrent();await writePostgresExportEnvelope(e.directory,s);return s}catch(e){if(i)await discardPostgresNamespace(t,i);throw e}}async function restorePostgresBackup(e){const{client:t,descriptor:n,manifest:r}=e;if(n.version!==r.exportSchemaVersion||n.version!==r.source.schemaVersion)throw new Error(`PostgreSQL backup requires its matching family schema version.`);const i=`restore_${randomUUID().replaceAll(`-`,``)}`;try{try{var a=_usingCtx();const s=a.u(r.schema?void 0:openNodeSqliteDatabase(path.join(e.directory,`database.sqlite`),{readOnly:true,readBigInts:true}));e.assertCurrent();const c=await materializeDatabasePort({source:s?{engine:`sqlite`,db:s}:{engine:`postgres`,db:t,namespace:r.schema},destination:{engine:`postgres`,db:t,namespace:i},descriptor:n,storeId:r.source.storeId,sourceAllocations:r.verification.allocations,activeFragments:r.activeFragments,assertCurrent:e.assertCurrent,legacyDigest:!r.verification.digest});if(e.profile===`exact`&&!isDeepStrictEqual(c,r.verification))throw new Error(`Exact PostgreSQL export verification differs from its manifest.`);e.assertCurrent();await fs.copyFile(path.join(e.directory,`anchor.sqlite`),e.anchorPath,fs.constants.COPYFILE_EXCL);if(!isDeepStrictEqual(await artifact(e.anchorPath),r.artifacts[`anchor.sqlite`]))throw new Error(`PostgreSQL restore anchor changed during preparation.`);try{var o=_usingCtx();o.u(openNodeSqliteDatabase(e.anchorPath)).prepare(`UPDATE openclaw_engine_anchor SET schema = ?`).run(i)}catch(e){o.e=e}finally{o.d()}return{namespace:i}}catch(e){a.e=e}finally{a.d()}}catch(e){await discardPostgresNamespace(t,i);throw e}}async function discardPostgresNamespace(e,t){if(!/^restore_[a-f0-9]{32}$/.test(t))throw new Error(`Refusing to discard a namespace not allocated by PostgreSQL restore.`);await e.query(`DROP SCHEMA IF EXISTS "${t}" CASCADE`)}async function pruneOrphanedPostgresCaptures(e,t){const n=await e.query(`SELECT nspname AS schema, obj_description(oid, 'pg_namespace') AS note FROM pg_namespace WHERE nspname ~ '^restore_[a-f0-9]{32}$' AND pg_has_role(nspowner, 'USAGE') AND obj_description(oid, 'pg_namespace') IS NOT NULL`);const r=[];const i=createHash(`sha256`).update(t.directoryPrefix).digest(`hex`);for(const{schema:a,note:o}of n.rows){let n;try{n=JSON.parse(o)}catch{continue}const s=isRecord(n)?n.openclawCapture:void 0;if(!isRecord(s)||s.prefixHash!==i||typeof s.captureId!==`string`||!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(s.captureId))continue;const c=`${t.directoryPrefix}${s.captureId}.postgres.bak`;if(await fs.lstat(c).catch(ignoreMissingPath))continue;const l=await e.query(`SELECT store_id FROM "${a}".openclaw_schema_meta`);if(l.rows.length===1&&l.rows[0].store_id===t.storeId){await discardPostgresNamespace(e,a);r.push(a)}}return r}async function fingerprintPostgresDatabase(e){const{client:t,anchor:n}=e;await t.query(`BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY`);try{return fingerprintPostgresGeneration(n,await inspectPostgresGeneration(t,n))}finally{await t.query(`ROLLBACK`)}}
//!src/infra/database-engine/postgres-copy-acl.ts
function objects(e,t,n){const r=t&&n?` AND (EXISTS (SELECT 1 FROM pg_class d JOIN pg_namespace dn ON dn.oid = d.relnamespace
          WHERE dn.nspname = ${t} AND d.relname = c.relname
            AND d.relkind IN ('r', 'p', 'v', 'm', 'f', 'S'))
          OR NOT (c.relname = ANY(${n})))`:``;return`
    SELECT 'SCHEMA' AS kind, '' AS name, '' AS column_name, n.nspowner AS owner,
      COALESCE(n.nspacl, acldefault('n', n.nspowner)) AS acl
    FROM pg_namespace n WHERE n.nspname = ${e}
    UNION ALL
    SELECT CASE WHEN c.relkind = 'S' THEN 'SEQUENCE' ELSE 'TABLE' END,
      c.relname, '', c.relowner,
      COALESCE(c.relacl, acldefault(CASE WHEN c.relkind = 'S' THEN 's' ELSE 'r' END::"char", c.relowner))
    FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = ${e} AND c.relkind IN ('r', 'p', 'v', 'm', 'f', 'S')${r}
    UNION ALL
    SELECT 'COLUMN', c.relname, a.attname, c.relowner, a.attacl
    FROM pg_attribute a JOIN pg_class c ON c.oid = a.attrelid
    JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = ${e} AND c.relkind IN ('r', 'p', 'v', 'm', 'f')
      AND a.attnum > 0 AND NOT a.attisdropped
      -- Compare explicit column rights, not metadata shape; the port catalog owns shape.
      AND a.attacl IS NOT NULL AND cardinality(a.attacl) > 0${r}
    UNION ALL
    SELECT 'DEFAULT', CASE d.defaclobjtype
      WHEN 'r' THEN 'TABLES' WHEN 'S' THEN 'SEQUENCES'
      WHEN 'f' THEN 'FUNCTIONS' WHEN 'T' THEN 'TYPES' END,
      '', d.defaclrole, d.defaclacl
    FROM pg_default_acl d JOIN pg_namespace n ON n.oid = d.defaclnamespace
    WHERE n.nspname = ${e} AND cardinality(d.defaclacl) > 0`}function snapshot(e,t,n){return`WITH objects AS (${objects(e,t,n)})
    SELECT COALESCE(jsonb_agg(jsonb_build_object(
      'kind', o.kind, 'name', o.name, 'column', o.column_name,
      'owner', pg_get_userbyid(o.owner), 'acl', (
        SELECT COALESCE(jsonb_agg(jsonb_build_object(
          'grantor', pg_get_userbyid(a.grantor),
          'grantee', CASE WHEN a.grantee = 0 THEN NULL ELSE pg_get_userbyid(a.grantee) END,
          'privilege', a.privilege_type, 'grantable', a.is_grantable)
          ORDER BY a.grantor, a.grantee, a.privilege_type, a.is_grantable), '[]'::jsonb)
        FROM aclexplode(o.acl) a))
      ORDER BY o.kind, o.name, o.column_name, o.owner), '[]'::jsonb) FROM objects o`}async function preflightPostgresCopyAcl(e,t){const n=await e.query(`WITH objects AS (${objects(`$1`)}), required_roles AS (
      SELECT owner AS oid FROM objects
      UNION SELECT a.grantor FROM objects o CROSS JOIN LATERAL aclexplode(o.acl) a
    )
    SELECT format('SET ROLE %I is required to preserve ownership and ACL grantors. Ask a database administrator to grant that role to %I WITH SET TRUE, then run openclaw update.',
      pg_get_userbyid(r.oid), session_user) AS reason
    FROM required_roles r WHERE NOT pg_has_role(session_user, r.oid, 'SET')
    UNION ALL
    SELECT format('Grantor %I now inherits owner %I, so PostgreSQL would record a different grantor. Ask a database administrator to remove that conflicting inherited ownership or reissue the source grants as the owner, then run openclaw update.',
      pg_get_userbyid(a.grantor), pg_get_userbyid(o.owner))
    FROM objects o CROSS JOIN LATERAL aclexplode(o.acl) a
    WHERE a.grantor <> o.owner AND pg_has_role(a.grantor, o.owner, 'USAGE')
    UNION ALL
    SELECT format('SELECT on %I.%I is required to copy source data. Ask its owner to grant SELECT to %I, then run openclaw update.',
      $1::text, c.relname, current_user)
    FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = $1 AND (
      (c.relkind IN ('r', 'p', 'v', 'm', 'f') AND NOT has_table_privilege(c.oid, 'SELECT')
        AND EXISTS (SELECT 1 FROM pg_attribute a WHERE a.attrelid = c.oid
          AND a.attnum > 0 AND NOT a.attisdropped AND NOT has_column_privilege(c.oid, a.attnum, 'SELECT')))
      OR (c.relkind = 'S' AND NOT has_sequence_privilege(c.oid, 'SELECT')))
    LIMIT 1`,[t]);if(n.rows[0])throw new DatabasePortDataError(`Protected PostgreSQL upgrade cannot preserve access rights. ${n.rows[0].reason}`)}function postgresCopyAclSql(e,t,n,r){const i=e.escapeLiteral(t);const a=e.escapeLiteral(n);const o=`DECLARE
    original_role text := current_user;
    source_acl jsonb;
    destination_acl jsonb;
    item jsonb;
    entry jsonb;
    target text;
    grantee text;
    grantor text;
    owner_name text;
    role_name text;
    default_prefix text;
  BEGIN
    source_acl := (${snapshot(i,a,r&&r.length>0?`ARRAY[${r.map(t=>e.escapeLiteral(t)).join(`,`)}]::text[]`:void 0)});
    FOR role_name IN
      SELECT DISTINCT value FROM (
        SELECT x->>'owner' AS value FROM jsonb_array_elements(source_acl) x
        UNION SELECT a->>'grantor' FROM jsonb_array_elements(source_acl) x
          CROSS JOIN LATERAL jsonb_array_elements(x->'acl') a
      ) roles
    LOOP
      IF NOT pg_has_role(session_user, role_name, 'SET') THEN
        RAISE EXCEPTION 'Protected PostgreSQL upgrade requires SET ROLE % to preserve access rights. Ask a database administrator to grant this role WITH SET TRUE, then run openclaw update.', role_name;
      END IF;
      -- Other object owners/grantors need schema lookup during replay. These
      -- temporary rights are removed when the schema ACL is rebuilt last.
      EXECUTE format('GRANT USAGE, CREATE ON SCHEMA %I TO %I', ${a}, role_name);
    END LOOP;

    -- Creation-time global defaults can add grants absent from the source.
    -- Clear every destination ACL, including owner self-grants, before replay.
    destination_acl := (${snapshot(a)});
    FOR item IN SELECT x FROM jsonb_array_elements(destination_acl) x
      ORDER BY CASE x->>'kind' WHEN 'SCHEMA' THEN 3 WHEN 'COLUMN' THEN 0 ELSE 1 END
    LOOP
      owner_name := item->>'owner';
      EXECUTE format('SET LOCAL ROLE %I', owner_name);
      target := CASE item->>'kind'
        WHEN 'SCHEMA' THEN format('SCHEMA %I', ${a})
        WHEN 'COLUMN' THEN format('TABLE %I.%I', ${a}, item->>'name')
        ELSE format('%s %I.%I', item->>'kind', ${a}, item->>'name') END;
      FOR entry IN SELECT a FROM jsonb_array_elements(item->'acl') a LOOP
        grantee := CASE WHEN entry->>'grantee' IS NULL THEN 'PUBLIC' ELSE quote_ident(entry->>'grantee') END;
        IF item->>'kind' = 'DEFAULT' THEN
          EXECUTE format('ALTER DEFAULT PRIVILEGES FOR ROLE %I IN SCHEMA %I REVOKE ALL ON %s FROM %s CASCADE', owner_name, ${a}, item->>'name', grantee);
        ELSIF item->>'kind' = 'COLUMN' THEN
          EXECUTE format('REVOKE ALL (%I) ON %s FROM %s CASCADE', item->>'column', target, grantee);
        ELSIF item->>'kind' <> 'SCHEMA' THEN
          EXECUTE format('REVOKE ALL ON %s FROM %s CASCADE', target, grantee);
        END IF;
      END LOOP;
      EXECUTE format('SET LOCAL ROLE %I', original_role);
    END LOOP;

    FOR item IN SELECT x FROM jsonb_array_elements(source_acl) x
      ORDER BY CASE x->>'kind' WHEN 'TABLE' THEN 0 WHEN 'SEQUENCE' THEN 1 WHEN 'COLUMN' THEN 2 WHEN 'DEFAULT' THEN 3 ELSE 4 END,
        x->>'name', x->>'column', x->>'owner'
    LOOP
      owner_name := item->>'owner';
      target := CASE item->>'kind'
        WHEN 'SCHEMA' THEN format('SCHEMA %I', ${a})
        WHEN 'COLUMN' THEN format('TABLE %I.%I', ${a}, item->>'name')
        ELSE format('%s %I.%I', item->>'kind', ${a}, item->>'name') END;
      IF item->>'kind' IN ('TABLE', 'SEQUENCE') THEN
        IF EXISTS (SELECT 1 FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
          WHERE n.nspname = ${a} AND c.relname = item->>'name'
            AND c.relowner <> (SELECT oid FROM pg_roles WHERE rolname = owner_name)) THEN
          EXECUTE format('ALTER %s OWNER TO %I', target, owner_name);
        END IF;
      ELSIF item->>'kind' = 'SCHEMA' THEN
        -- Include temporary lookup grants in the final schema reset.
        FOR entry IN SELECT to_jsonb(a) FROM pg_namespace n CROSS JOIN LATERAL
          aclexplode(COALESCE(n.nspacl, acldefault('n', n.nspowner))) a
          WHERE n.nspname = ${a}
        LOOP
          grantee := CASE WHEN entry->>'grantee' = '0' THEN 'PUBLIC' ELSE quote_ident(pg_get_userbyid((entry->>'grantee')::oid)) END;
          EXECUTE format('REVOKE ALL ON %s FROM %s CASCADE', target, grantee);
        END LOOP;
      END IF;
      default_prefix := format('ALTER DEFAULT PRIVILEGES FOR ROLE %I IN SCHEMA %I ', owner_name, ${a});
      FOR entry IN
        WITH RECURSIVE grants AS (
          SELECT a FROM jsonb_array_elements(item->'acl') a
        ), roots AS (
          SELECT owner_name AS role_name, a->>'privilege' AS privilege FROM grants
          UNION
          SELECT a->>'grantor', a->>'privilege' FROM grants
          WHERE CASE WHEN item->>'kind' = 'COLUMN' THEN has_column_privilege(
            a->>'grantor', format('%I.%I', ${a}, item->>'name'),
            item->>'column', (a->>'privilege') || ' WITH GRANT OPTION') ELSE false END
        ), paths(role_name, privilege, depth, visited) AS (
          SELECT r.role_name, r.privilege, 0, ARRAY[r.role_name] FROM roots r
          UNION ALL
          SELECT g.a->>'grantee', p.privilege, p.depth + 1, p.visited || (g.a->>'grantee')
          FROM paths p JOIN grants g ON g.a->>'privilege' = p.privilege
            AND pg_has_role(g.a->>'grantor', p.role_name, 'USAGE')
          WHERE (g.a->>'grantable')::boolean AND g.a->>'grantee' IS NOT NULL
            AND NOT (g.a->>'grantee' = ANY(p.visited))
        )
        SELECT g.a FROM grants g ORDER BY
          COALESCE((SELECT min(p.depth) FROM paths p
            WHERE p.privilege = g.a->>'privilege'
              AND pg_has_role(g.a->>'grantor', p.role_name, 'USAGE')), 2147483647),
          g.a->>'grantor', g.a->>'grantee', g.a->>'privilege'
      LOOP
        grantor := entry->>'grantor';
        EXECUTE format('SET LOCAL ROLE %I', grantor);
        grantee := CASE WHEN entry->>'grantee' IS NULL THEN 'PUBLIC' ELSE quote_ident(entry->>'grantee') END;
        IF item->>'kind' = 'DEFAULT' THEN
          EXECUTE default_prefix || format('GRANT %s ON %s TO %s%s', entry->>'privilege', item->>'name', grantee,
            CASE WHEN (entry->>'grantable')::boolean THEN ' WITH GRANT OPTION' ELSE '' END);
        ELSE
          EXECUTE format('GRANT %s%s ON %s TO %s%s', entry->>'privilege',
            CASE WHEN item->>'kind' = 'COLUMN' THEN format(' (%I)', item->>'column') ELSE '' END,
            target, grantee, CASE WHEN (entry->>'grantable')::boolean THEN ' WITH GRANT OPTION' ELSE '' END);
        END IF;
        EXECUTE format('SET LOCAL ROLE %I', original_role);
      END LOOP;
    END LOOP;
    destination_acl := (${snapshot(a)});
    IF source_acl IS DISTINCT FROM destination_acl THEN
      RAISE EXCEPTION 'Protected PostgreSQL upgrade could not preserve exact ownership, grantors and access rights. Ask a database administrator to check source grant-option chains and SET ROLE privileges, then run openclaw update.';
    END IF;
  EXCEPTION WHEN insufficient_privilege THEN
    RAISE EXCEPTION 'Protected PostgreSQL upgrade cannot preserve access rights: %. Ask a database administrator to check SET ROLE and source grant-option privileges, then run openclaw update.', SQLERRM;
  END;`;return`DO ${e.escapeLiteral(o)};`}
//!src/snapshot/database-backup.operations.ts
async function verifyMatchedPostgresBackup(e,t,n){if((await fs.readdir(e)).includes(`.pending`))throw new Error(`PostgreSQL backup is incomplete.`);const r=await readSnapshotExportEnvelope(e);if(r.engine!==`postgres`)throw new Error(`Expected a matched PostgreSQL export.`);await verifyPostgresExportEnvelope(e,r.manifest,inspectHeldAnchor,t);if(n&&(r.manifest.source.storeId!==n.storeId||r.manifest.source.namespace!==n.namespace))throw new Error(`PostgreSQL backup belongs to a different store.`);return r.manifest}async function inspectHeldAnchor(e){const t={rootDir:resolvePreferredOpenClawTmpDir(),prefix:`openclaw-anchor-`};return await withTempWorkspace(t,async({dir:t})=>{const n=path.join(t,`anchor.sqlite`);try{var r=_usingCtx();const t=r.a(await fs.open(n,`wx`,384));await copyFileHandle(e,t)}catch(e){r.e=e}finally{await r.d()}const i=readBackupEngineImage(n,n);if(i.engine!==`postgres`)throw new Error(`Export artifact is not a PostgreSQL anchor.`);return i})}async function capturePostgresBackupInWorker(e){e.assertCurrent();await fs.mkdir(e.directory,{mode:448});await fs.writeFile(path.join(e.directory,`.pending`),``,{flag:`wx`,mode:384});const t=path.join(e.directory,`anchor.sqlite`);await createVerifiedSqliteSnapshot({sourcePath:e.sourcePath,targetPath:t,preserveRowIds:true});const n=readBackupEngineImage(t,e.sourcePath);if(n.engine!==`postgres`)throw new Error(`A PostgreSQL backup requires its original anchor.`);return await withDatabasePortPostgres(e.config,n,async(t,r)=>{const i=await admitDatabasePortDescriptor({engine:`postgres`,db:t,namespace:n.namespace},r);e.assertCurrent();const a=e.carrier?await capturePostgresSchema({...e,client:t,descriptor:i,anchor:n}):await exportPostgresBackup({...e,client:t,descriptor:i,anchor:n});try{await verifyPostgresExportEnvelope(e.directory,a,inspectHeldAnchor,e.profile);await fs.unlink(path.join(e.directory,`.pending`))}catch(e){if(a.schema)await discardPostgresNamespace(t,a.schema);throw e}requireDirectorySync(await syncDirectory(e.directory),`PostgreSQL backup`);requireDirectorySync(await syncDirectory(path.dirname(e.directory)),`PostgreSQL backup parent`);return a},e.pluginOwners)}async function hasPostgresHistoryTable(e,t){const{rows:n}=await e.query(`SELECT h.relkind AS kind
       FROM pg_catalog.pg_namespace n
       JOIN pg_catalog.pg_class m ON m.relnamespace = n.oid
         AND m.relname = 'openclaw_schema_meta' AND m.relkind = 'r'
       LEFT JOIN pg_catalog.pg_class h ON h.relnamespace = n.oid AND h.relname = 'update_runs'
      WHERE n.nspname = $1
        AND pg_catalog.has_schema_privilege(n.oid, 'USAGE')`,[t]);const r=n[0];if(!r)throw new Error(`PostgreSQL rollback cannot access the expected namespace in the configured database.`);if(r.kind!==null&&r.kind!==`r`)throw new Error(`PostgreSQL rollback requires update_runs to be an ordinary table.`);return r.kind===`r`}function hasPortableHistoryTable(e){try{var t=_usingCtx();const n=t.u(openNodeSqliteDatabase(path.join(e,`database.sqlite`),{readOnly:true}));const r=readSqliteSchemaObjects(n).find(({name:e})=>typeof e===`string`&&e.toLowerCase()===`update_runs`);if(r&&r.type!==`table`)throw new Error(`PostgreSQL rollback requires captured update_runs to be an ordinary table.`);return r!==void 0}catch(e){t.e=e}finally{t.d()}}async function inspectRollbackHistory(e,t,n,r,i){if(!i)throw new Error(`PostgreSQL update rollback requires its captured source identity.`);const a=i.namespace;await assertDatabasePortNamespaceOwner(e,a);const o=await hasPostgresHistoryTable(e,a);const s=await readPostgresStoreMetadata(e,i);if(s.store!==`state`||s.store!==n.source.owner)throw new Error(`PostgreSQL update rollback requires its original state store.`);const c=[t,...t.fragments??[]].find(e=>e.tables.some(e=>e.name===`update_runs`));const l=c?.tables.find(e=>e.name===`update_runs`);if(!c||!l)throw new Error(`PostgreSQL rollback cannot preserve the current update history contract.`);const u=n.schema?await hasPostgresHistoryTable(e,n.schema):hasPortableHistoryTable(r);if(u!==Object.hasOwn(n.verification.tables,l.name))throw new Error(`PostgreSQL captured update history differs from its manifest.`);if(o!==u)throw new Error(`PostgreSQL update history is present on only one side of the rollback.`);const d=l.columns.map(({name:e})=>quoteSqliteIdentifier(e)).join(`, `);const f=readPostgresCatalog((await e.query(postgresCatalogQuery(a))).rows[0].catalog);if(o){assertPostgresCatalog(f.filter(e=>e.table===l.name),c.expectedCatalog.filter(e=>e.table===l.name));await e.query(`SET row_security = off`);await e.query(`SELECT ${d} FROM ${quoteSqliteIdentifier(a)}.update_runs LIMIT 0`)}return{source:a,catalog:f,columns:d,present:o}}async function preparePostgresRestoreInWorker(e){const t=await verifyMatchedPostgresBackup(e.directory,e.profile,e.expectedSource);return await withDatabasePortConnection(e.config,async n=>{const{loadDatabasePortDescriptor:r}=await import(`./port-provider-descriptor-CMey-Bto.mjs`);const i=await r(t.source.owner,e.config,{version:t.source.schemaVersion,pluginOwners:e.pluginOwners});const a=e.preserveUpdateHistory?await inspectRollbackHistory(n,i,t,e.directory,e.expectedSource):void 0;const{namespace:o}=await restorePostgresBackup({...e,client:n,descriptor:i,manifest:t});try{const r=getScopedDatabaseEngineSelection()?.postgres;e.assertCurrent();await i.admit?.(e.anchorPath,r);if(a){const{source:r,catalog:s,columns:c,present:l}=a;if(e.pluginCohortRecovery){const e=[i,...i.fragments??[]].find(e=>e.tables.some(e=>e.name===`config_machine_state`));if(!e)throw new Error(`PostgreSQL rollback cannot preserve plugin cohort recovery storage.`);assertPostgresCatalog(s.filter(e=>e.table===`config_machine_state`),e.expectedCatalog.filter(e=>e.table===`config_machine_state`))}const u=e.pluginCohortRecovery;const d=u?[UPDATE_RECOVERY_KEY_PREFIX+u.runId,PLUGIN_COHORT_RECOVERY_KEY_PREFIX+u.runId]:[];e.assertCurrent();await n.query(`BEGIN; SET LOCAL synchronous_commit = on`);try{if(u){const e=await n.query(`SELECT state_key,value_json FROM ${quoteSqliteIdentifier(r)}.config_machine_state WHERE state_key = ANY($1::text[]) FOR SHARE`,[d]);const i=decodePluginCohortRecoveryPairRows(e.rows,u);if(!i)throw new Error(`PostgreSQL rollback lost its live plugin cohort recovery pair.`);const a=(await n.query(`SELECT (SELECT value_json FROM ${quoteSqliteIdentifier(o)}.config_machine_state WHERE state_key=$1) AS baseline_value,(SELECT value_json FROM ${quoteSqliteIdentifier(r)}.config_machine_state WHERE state_key=$1) AS current_value`,[INSTALLED_PLUGIN_INDEX_STATE_KEY])).rows[0];if(!a)throw new Error(`PostgreSQL rollback did not read its canonical plugin records.`);assertPluginCohortDatabaseRestoreRecords(i.cohort.publications,a.baseline_value??void 0,a.current_value??void 0);const migrationRows=async(e,t)=>t?(await n.query(`SELECT id,started_at::float8 AS started_at,finished_at::float8 AS finished_at,status,report_json FROM ${quoteSqliteIdentifier(e)}.migration_runs WHERE id LIKE $1`,[DEFERRED_PLUGIN_MIGRATION_RUN_PREFIX+`%`])).rows:[];assertPluginCohortDatabaseRestoreMigrations(i.cohort.publications,await migrationRows(o,Object.hasOwn(t.verification.tables,`migration_runs`)),await migrationRows(r,s.some(e=>e.table===`migration_runs`)))}if(l){e.assertCurrent();await n.query(`DELETE FROM ${quoteSqliteIdentifier(o)}.update_runs`);e.assertCurrent();await n.query(`INSERT INTO ${quoteSqliteIdentifier(o)}.update_runs (${c}) SELECT ${c} FROM ${quoteSqliteIdentifier(r)}.update_runs`)}if(u){e.assertCurrent();await n.query(`DELETE FROM ${quoteSqliteIdentifier(o)}.config_machine_state WHERE state_key = ANY($1::text[])`,[d]);e.assertCurrent();await n.query(`INSERT INTO ${quoteSqliteIdentifier(o)}.config_machine_state (state_key,value_json,updated_at_ms) SELECT state_key,value_json,updated_at_ms FROM ${quoteSqliteIdentifier(r)}.config_machine_state WHERE state_key = ANY($1::text[])`,[d]);const t=await n.query(`SELECT state_key,value_json FROM ${quoteSqliteIdentifier(o)}.config_machine_state WHERE state_key = ANY($1::text[]) FOR SHARE`,[d]);if(!decodePluginCohortRecoveryPairRows(t.rows,u))throw new Error(`PostgreSQL rollback did not preserve its plugin cohort recovery pair.`)}e.assertCurrent();await n.query(`COMMIT`)}catch(e){await n.query(`ROLLBACK`);throw e}}const{sha256:s,size:c}=await captureDatabaseArtifact(e.anchorPath);return{namespace:o,sha256:s,sizeBytes:c}}catch(e){await discardPostgresNamespace(n,o);throw e}})}function requirePostgresUpgradeAnchor(e){const t=readBackupEngine(e);if(t.engine!==`postgres`)throw new Error(`A protected PostgreSQL upgrade requires its original anchor.`);return t}async function inspectPostgresUpgrade(e,t){return withDatabasePortConnection(t,async t=>{const{store:n,version:r,minReader:i}=await readPostgresStoreMetadata(t,e);const a=[];const o=[];let s;if(n===`state`){const n=await t.query(`SELECT to_regclass($1) IS NOT NULL AS present, to_regclass($2) IS NOT NULL AS registered, (SELECT app_version FROM ${quoteSqliteIdentifier(e.namespace)}.schema_meta WHERE meta_key = 'primary') AS app_version`,[`${quoteSqliteIdentifier(e.namespace)}.agent_deletion_journal`,`${quoteSqliteIdentifier(e.namespace)}.agent_databases`]);s=n.rows[0]?.app_version??void 0;if(n.rows[0]?.present){const n=await t.query(`SELECT agent_id FROM ${quoteSqliteIdentifier(e.namespace)}.agent_deletion_journal WHERE cleanup_completed = 1 AND delete_files = 0`);a.push(...n.rows.map(e=>e.agent_id))}if(n.rows[0]?.registered){const n=await t.query(`SELECT agent_id, path FROM ${quoteSqliteIdentifier(e.namespace)}.agent_databases`);o.push(...n.rows.map(e=>({agentId:e.agent_id,path:e.path})))}}return{version:r,minReader:i,appVersion:s,retainedAgentIds:a,registeredAgentDatabases:o}})}async function preflightPostgresUpgradeInWorker(e){for(const t of e.sourcePaths){const n=requirePostgresUpgradeAnchor(t);await withDatabasePortPostgres(e.config,n,async(e,t)=>{const r=(await e.query(`SELECT has_database_privilege(current_database(), 'CREATE') AS allowed, current_database() AS database, current_user AS role`)).rows[0];if(!r?.allowed)throw new Error(r?`Protected PostgreSQL upgrade requires CREATE on the configured database. Run GRANT CREATE ON DATABASE ${quoteSqliteIdentifier(r.database)} TO ${quoteSqliteIdentifier(r.role)}; then retry the update.`:`Protected PostgreSQL upgrade could not inspect database CREATE permission.`);await assertDatabasePortNamespaceOwner(e,n.namespace);await preflightPostgresCopyAcl(e,n.namespace);const i=await admitDatabasePortDescriptor({engine:`postgres`,db:e,namespace:n.namespace},t);await readPostgresPortCapabilities(e,i)})}}async function clonePostgresUpgradeInWorker(e){e.assertCurrent();if(path.resolve(e.sourcePath)===path.resolve(e.anchorPath))throw new Error(`A protected PostgreSQL copy requires a private anchor path.`);await fs.unlink(e.anchorPath).catch(ignoreMissingPath);await createVerifiedSqliteSnapshot({sourcePath:e.sourcePath,targetPath:e.anchorPath,preserveRowIds:true});const t=requirePostgresUpgradeAnchor(e.anchorPath);return withDatabasePortPostgres(e.config,t,async(n,r)=>{const i={engine:`postgres`,db:n,namespace:t.namespace};const a=await admitDatabasePortDescriptor(i,r);const o=await a.postgresRebuildableRelations?.(i);const{namespace:s}=await clonePostgresSchema({...e,client:n,anchor:t,descriptor:{...a,postgresPostData:e=>`${a.postgresPostData?.(e)??``}\n;\n`+postgresCopyAclSql(n,t.namespace,e,o)}});try{try{var c=_usingCtx();e.assertCurrent();c.u(openNodeSqliteDatabase(e.anchorPath)).prepare(`UPDATE openclaw_engine_anchor SET schema = ?`).run(s);return{namespace:s}}catch(e){c.e=e}finally{c.d()}}catch(e){await discardPostgresNamespace(n,s);throw e}}).catch(e=>{if(isRecord(e)&&e.code===`53100`)throw new Error(`The PostgreSQL server has insufficient disk space for the protected database copy. The original PostgreSQL data was not migrated. Free space on the PostgreSQL server, then run openclaw update.`,{cause:e});throw e})}async function retirePostgresUpgradeInWorker(e){const t=requirePostgresUpgradeAnchor(e.anchorPath);for(const n of e.activeAnchors){const e=readBackupEngine(n);if(e.engine===`postgres`&&e.namespace===t.namespace)throw new Error(`Refusing to retire an active PostgreSQL namespace.`)}await withDatabasePortConnection(e.config,async e=>{if(!(await e.query(`SELECT EXISTS (SELECT 1 FROM pg_namespace WHERE nspname = $1) AS present`,[t.namespace])).rows[0]?.present)return;await assertDatabasePortNamespaceOwner(e,t.namespace);await readPostgresStoreMetadata(e,t);await e.query(`DROP SCHEMA ${quoteSqliteIdentifier(t.namespace)} CASCADE`)})}export{preparePostgresRestoreInWorker as a,assertDatabaseArtifact as c,fingerprintPostgresDatabase as d,pruneOrphanedPostgresCaptures as f,preflightPostgresUpgradeInWorker as i,captureDatabaseArtifact as l,clonePostgresUpgradeInWorker as n,retirePostgresUpgradeInWorker as o,inspectPostgresUpgrade as r,verifyMatchedPostgresBackup as s,capturePostgresBackupInWorker as t,discardPostgresNamespace as u};