import{a as e,i as t,r as n}from"./paths-Cv6ZmrIY.mjs";import{i as r,p as i,r as a}from"./sqlite-staging-token-BASvbzUI.mjs";import{o}from"./sqlite-database-admission-B3rGhdfD.mjs";import{I as s}from"./sqlite-snapshot-capacity-error-CIx0x8mg.mjs";import{A as c,F as l,L as u,M as d,N as f,P as p,d as m,i as h,j as g,l as _,r as v,t as y,v as ee,z as b}from"./sqlite-schema-facts-LQ_T2iIW.mjs";import{ut as x}from"./openclaw-state-db-cache-D16IBzDF.mjs";import{A as S,B as C,C as te,E as ne,I as re,N as ie,O as ae,P as oe,R as se,S as ce,T as le,_ as w,a as T,b as E,c as D,d as O,f as k,g as A,j,k as M,l as N,m as P,n as F,o as I,t as L,y as R,z}from"./openclaw-agent-db-registry-listing-BIM4OQSZ.mjs";import{Ft as B,It as V}from"./openclaw-state-db-readonly-D9Kkht2T.mjs";import{u as H}from"./sqlite-source-handle-Imbs4W8g.mjs";import{t as U}from"./context-BTXYAKtY.mjs";import{g as W}from"./kysely-sync-8cdZmIBE.mjs";import{x as G}from"./openclaw-state-worker-error-CbdrmSPl.mjs";import{m as ue}from"./agent-database-admission-6Ux6M2gH.mjs";import{n as de,r as K,t as fe}from"./openclaw-agent-db-metadata-D6ot2H4E.mjs";import{s as pe}from"./sqlite-number-D7g0MQLX.mjs";import{i as me,n as q,u as J}from"./openclaw-agent-db.paths-CIf5j1ht.mjs";import{h as he}from"./agent-scope-config-DcZiIUVP.mjs";import{n as ge,t as _e}from"./transcript-target-binding-DeUD03f9.mjs";import{isMainThread as ve}from"node:worker_threads";import{lstatSync as ye,readdirSync as be}from"node:fs";import Y from"node:path";function memoryPathPostgresExpressions(e){let t=`pg_catalog.lower(pg_catalog.normalize(pg_catalog.regexp_replace(pg_catalog.replace(pg_catalog.btrim(${e}), E'\\\\', '/'), '^\\./', ''), 'NFC'))`,n=`pg_catalog.regexp_replace(${t}, '^.*/', '')`,r=`pg_catalog.regexp_replace(${n}, '^(.+)\\.[^.]*$', '\\1')`;return{normalized:t,basename:n,stem:r,keys:[t,n,r].map(e=>`pg_catalog.md5(${e})`)}}const X=[`exact_path`,`basename`,`stem`].map((e,t)=>{let n=`idx_memory_index_sources_${e}`;return{name:n,sql:`CREATE INDEX "${n}" ON "memory_index_sources" ((${memoryPathPostgresExpressions(`path`).keys[t]}));`}}).map(e=>e.sql).join(`

`);function withLegacyAgentPostgresMemoryPaths(e){return e.replace(`${X}\n\n`,``)}const template=e=>e.replaceAll(`%`,`%%`).replaceAll(`__TABLE__`,`%1$s`).replaceAll(`__FIELD__`,`%2$s`).replaceAll(`__SYNC__`,`%3$s`).replaceAll(`__INDEX__`,`%5$I`).replaceAll(`__CONFIG__`,`%4$L`).replaceAll(`'`,`''`),xe=template(d({table:`__TABLE__`,field:`__FIELD__`,sync:`__SYNC__`})),Se=template(`UPDATE __TABLE__ SET openclaw_search = ${f(`__CONFIG__`,`__FIELD__`,2)}`);function migrateAgentTextIndexes(e,t=!0){return`DO $migration$
DECLARE text_index jsonb; tbl text; fld text; sync text;
  config text := format('%I.%I', current_schema(), 'openclaw_simple_unaccent');
BEGIN
  FOR text_index IN
    ${t?`SELECT jsonb_build_object('table', 'session_transcript_fts', 'fields', jsonb_build_array('text'))
    UNION ALL`:``}
    SELECT indexes.value FROM openclaw_schema_meta meta,
      jsonb_each(coalesce((to_jsonb(meta)->>'search_extensions')::jsonb, '{}'::jsonb)) extensions,
      jsonb_each(coalesce(extensions.value->'text', '{}'::jsonb)) indexes
    WHERE meta.store = 'agent'
  LOOP
    IF to_regclass(format('%I', text_index->>'table')) IS NULL THEN CONTINUE; END IF;
    tbl := '"' || replace(text_index->>'table', '"', '""') || '"';
    fld := '"' || replace(text_index->'fields'->>0, '"', '""') || '"';
    sync := '"' || replace((text_index->>'table') || '_search_sync', '"', '""') || '"';
    ${e}
  END LOOP;
END $migration$;`}const Ce=migrateAgentTextIndexes(`EXECUTE format('ALTER TABLE %s ALTER COLUMN openclaw_search DROP EXPRESSION', tbl);
    EXECUTE format('${xe}', tbl, fld, sync);
    EXECUTE format('${Se}', tbl, fld, sync, config);`),we=template(g({sync:`__SYNC__`,table:`__TABLE__`,field:`__FIELD__`,index:`__INDEX__`})),Te=`${c()}
${g({table:`"session_transcript_fts"`,field:`"text"`,sync:`"session_transcript_fts_fold_sync"`,index:`"session_transcript_fts_fold_gin"`,transcript:!0})}
${migrateAgentTextIndexes(`EXECUTE format('${we}', tbl, fld, format('%I', (text_index->>'table') || '_fold_sync'), config, (text_index->>'table') || '_fold_gin');`,!1)}`,Z=`DO $migration$
DECLARE extension_schema text;
BEGIN
  SELECT n.nspname INTO extension_schema
  FROM pg_catalog.pg_proc p
  JOIN pg_catalog.pg_type t ON t.oid = p.prorettype
  JOIN pg_catalog.pg_namespace n ON n.oid = t.typnamespace
  WHERE p.oid = to_regprocedure(format('%I.openclaw_vector(bytea,integer)', current_schema()));
  IF FOUND THEN
    EXECUTE replace($decoder$${l(`__vector_extension__`,2,!0)}$decoder$,
      '__vector_extension__', replace(extension_schema, '"', '""'));
  END IF;
END $migration$;`;function withLegacyAgentPostgresWriteLayout(e){return`${e}
    DROP INDEX "idx_agent_session_windows_conversation";
    CREATE INDEX "idx_agent_session_windows_conversation"
      ON "session_windows" (("primary_conversation_id") ASC NULLS FIRST,
        ("updated_at") DESC NULLS LAST, ("session_id") ASC NULLS FIRST)
      WHERE "primary_conversation_id" IS NOT NULL;
    CREATE INDEX "idx_agent_transcript_event_parent"
      ON "transcript_event_identities" (("session_id") ASC NULLS FIRST,
        ("parent_id") ASC NULLS FIRST)
      WHERE "parent_id" IS NOT NULL;
  `}function withoutAgentPostgresArchiveUndo(e){return e.replace(`  "archive_undo_marker" text COLLATE "C",
`,``)}function createAgentPostgresMigrations(e){let t=N(e),n={postgres:t,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2,postgresTextSearchVersion:2},r=withoutAgentPostgresArchiveUndo(t),i=ce(r),a=A(i),o=k(a),s=re(o),c=ae(s),l=S(c),u=ie(l),d=withLegacyAgentPostgresMemoryPaths(u),f=V(d,`schema-nullability`),m=V(f),h=R(m),g=I(h),_=le(g);return[{version:28,fromSchema:{postgres:withLegacyAgentPostgresWriteLayout(_)},schema:{postgres:_},sql:`
  DROP INDEX "idx_agent_transcript_event_parent";
  DROP INDEX "idx_agent_session_windows_conversation";
  CREATE INDEX "idx_agent_session_windows_conversation"
    ON "session_windows" (("primary_conversation_id") ASC NULLS FIRST)
    WHERE "primary_conversation_id" IS NOT NULL;

        UPDATE schema_meta
        SET schema_version = 28,
          app_version = '${G.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';`},{version:29,fromSchema:{postgres:_},schema:{postgres:g},sql:`${te}
        ALTER FUNCTION openclaw_transcript_navigation_check(text)
          STRICT SET search_path = pg_catalog;
        UPDATE schema_meta
        SET schema_version = 29,
          app_version = '${G.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';`},{version:30,fromSchema:{postgres:g},schema:{postgres:h},sql:`${T}
        UPDATE schema_meta
        SET schema_version = 30,
          app_version = '${G.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';`},{version:31,fromSchema:{postgres:h},schema:{postgres:m},sql:`${w}
        UPDATE schema_meta
        SET schema_version = 31,
          app_version = '${G.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';`},{version:32,fromSchema:{postgres:m},schema:{postgres:m,postgresVectorDecoderVersion:2},sql:`${Z}
        UPDATE schema_meta
        SET schema_version = 32,
          app_version = '${G.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';`},{version:33,fromSchema:{postgres:m,postgresVectorDecoderVersion:2},schema:{postgres:m,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2},sql:`DO $migration$
DECLARE definition jsonb; vector_index jsonb; extension_schema text; dimensions integer; extension_version text[];
BEGIN
  SELECT regexp_match(extversion, '^([0-9]+)[.]([0-9]+)') INTO extension_version
  FROM pg_catalog.pg_extension WHERE extname = 'vector';
  FOR definition IN
    SELECT value FROM openclaw_schema_meta meta,
      jsonb_each(coalesce((to_jsonb(meta)->>'search_extensions')::jsonb, '{}'::jsonb))
    WHERE meta.store = 'agent'
  LOOP
    IF definition->>'mode' = 'keyword-only' THEN CONTINUE; END IF;
    extension_schema := coalesce(definition->>'extensionSchema', 'public');
    FOR vector_index IN SELECT value FROM jsonb_each(coalesce(definition->'vector', '{}'::jsonb))
    LOOP
      IF extension_version IS NULL OR (extension_version[1]::integer = 0 AND extension_version[2]::integer < 7) THEN
        RAISE EXCEPTION 'PostgreSQL binary vector search requires pgvector 0.7 or newer. Upgrade the server extension package, then have a database administrator run ALTER EXTENSION vector UPDATE before reopening the store.';
      END IF;
      dimensions := (vector_index->'postgres'->>'dimensions')::integer;
      EXECUTE format(
        'ALTER TABLE %I ADD COLUMN embedding_bits bit(%s) GENERATED ALWAYS AS (CASE WHEN %I.vector_norm(embedding) > 0 THEN %I.binary_quantize(embedding)::bit(%s) ELSE NULL END) STORED',
        vector_index->>'table', dimensions, extension_schema, extension_schema, dimensions);
    END LOOP;
  END LOOP;
END $migration$;
        UPDATE schema_meta
        SET schema_version = 33,
          app_version = '${G.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';`},{version:34,fromSchema:{postgres:m,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2},schema:{postgres:f,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2},sql:`${B(f)}
        UPDATE schema_meta
        SET schema_version = 34,
          app_version = '${G.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';`},{version:35,fromSchema:{postgres:f,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2},schema:{postgres:d,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2},sql:`${B(d,`schema-nullability`)}
        UPDATE schema_meta
        SET schema_version = 35,
          app_version = '${G.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';`},{version:36,fromSchema:{postgres:d,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2},schema:{postgres:u,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2},sql:`${X}
        UPDATE schema_meta
        SET schema_version = 36,
          app_version = '${G.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';`},{version:37,fromSchema:{postgres:u,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2},schema:{postgres:l,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2},sql:`${j(l)}
        UPDATE schema_meta
        SET schema_version = 37,
          app_version = '${G.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';`},{version:38,fromSchema:{postgres:l,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2},schema:{postgres:l,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2,postgresTextSearchVersion:2},sql:`${Ce}
        UPDATE schema_meta
        SET schema_version = 38,
          app_version = '${G.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';`},{version:39,fromSchema:{postgres:l,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2,postgresTextSearchVersion:2},schema:{postgres:c,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2,postgresTextSearchVersion:2},sql:`${M(c)}
        UPDATE schema_meta
        SET schema_version = 39,
          app_version = '${G.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';`},{version:40,fromSchema:{postgres:c,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2,postgresTextSearchVersion:2},schema:{postgres:s,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2,postgresTextSearchVersion:2},sql:`${ne(s)}
        UPDATE schema_meta
        SET schema_version = 40,
          app_version = '${G.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';`},{version:41,fromSchema:{postgres:s,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2,postgresTextSearchVersion:2},schema:{postgres:o,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2,postgresTextSearchVersion:2},sql:`${oe(o)}
        UPDATE schema_meta
        SET schema_version = 41,
          app_version = '${G.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';`},{version:42,fromSchema:{postgres:o,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2,postgresTextSearchVersion:2},schema:{postgres:a,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2,postgresTextSearchVersion:2},sql:`${O(a)}
        UPDATE schema_meta
        SET schema_version = 42,
          app_version = '${G.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';`},{version:43,fromSchema:{postgres:a,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2,postgresTextSearchVersion:2},schema:{postgres:i,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2,postgresTextSearchVersion:2},sql:`${P}
        UPDATE schema_meta
        SET schema_version = 43,
          app_version = '${G.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';`},{version:44,minReader:43,fromSchema:{postgres:i,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2,postgresTextSearchVersion:2},schema:{postgres:r,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2,postgresTextSearchVersion:2},sql:`${E}
        UPDATE schema_meta SET schema_version = 44,
          app_version = '${G.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';`},{version:45,minReader:43,fromSchema:{postgres:r,postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2,postgresTextSearchVersion:2},schema:n,sql:`ALTER TABLE session_nodes ADD COLUMN archive_undo_marker TEXT COLLATE "C";
        UPDATE schema_meta SET schema_version = 45,
          app_version = '${G.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';`},{version:46,minReader:43,fromSchema:n,schema:n,sql:`${p}
        UPDATE schema_meta SET schema_version = 46,
          app_version = '${G.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';`},{version:47,minReader:43,fromSchema:n,schema:{...n,postgresTextSearchVersion:3},sql:`${Te}
        UPDATE schema_meta SET schema_version = 47,
          app_version = '${G.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';`},{version:48,minReader:43,fromSchema:{...n,postgresTextSearchVersion:3},schema:{...n,postgres:e,postgresTextSearchVersion:3},sql:`${D(e)}
        UPDATE schema_meta SET schema_version = 48,
          app_version = '${G.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';`}]}const Ee={text:{transcript:{table:`session_transcript_fts`,fields:[`text`],postgres:{identity:`rowid`}}}},De={get sql(){let e=`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE FUNCTION "openclaw_transcript_navigation_check"(navigation_json text) RETURNS boolean LANGUAGE sql IMMUTABLE STRICT SET search_path = pg_catalog AS $navigation$
WITH input AS (SELECT CASE WHEN navigation_json IS JSON THEN navigation_json::json END AS document),
members AS (SELECT (SELECT member.value FROM json_each(CASE WHEN json_typeof(document) = 'object' THEN document ELSE '{}'::json END) WITH ORDINALITY AS member(key, value, position) WHERE member.key = 'version' ORDER BY member.position LIMIT 1) AS "j_version",
(SELECT member.value FROM json_each(CASE WHEN json_typeof(document) = 'object' THEN document ELSE '{}'::json END) WITH ORDINALITY AS member(key, value, position) WHERE member.key = 'modelBytes' ORDER BY member.position LIMIT 1) AS "j_modelBytes",
(SELECT member.value FROM json_each(CASE WHEN json_typeof(document) = 'object' THEN document ELSE '{}'::json END) WITH ORDINALITY AS member(key, value, position) WHERE member.key = 'modelWithoutCheckpointBytes' ORDER BY member.position LIMIT 1) AS "j_modelWithoutCheckpointBytes",
(SELECT member.value FROM json_each(CASE WHEN json_typeof(document) = 'object' THEN document ELSE '{}'::json END) WITH ORDINALITY AS member(key, value, position) WHERE member.key = 'withoutCustomDataBytes' ORDER BY member.position LIMIT 1) AS "j_withoutCustomDataBytes",
(SELECT member.value FROM json_each(CASE WHEN json_typeof(document) = 'object' THEN document ELSE '{}'::json END) WITH ORDINALITY AS member(key, value, position) WHERE member.key = 'report' ORDER BY member.position LIMIT 1) AS "j_report",
(SELECT member.value FROM json_each(CASE WHEN json_typeof((SELECT member.value FROM json_each(CASE WHEN json_typeof(document) = 'object' THEN document ELSE '{}'::json END) WITH ORDINALITY AS member(key, value, position) WHERE member.key = 'report' ORDER BY member.position LIMIT 1)) = 'object' THEN (SELECT member.value FROM json_each(CASE WHEN json_typeof(document) = 'object' THEN document ELSE '{}'::json END) WITH ORDINALITY AS member(key, value, position) WHERE member.key = 'report' ORDER BY member.position LIMIT 1) ELSE '{}'::json END) WITH ORDINALITY AS member(key, value, position) WHERE member.key = 'kind' ORDER BY member.position LIMIT 1) AS "j_report.kind",
(SELECT member.value FROM json_each(CASE WHEN json_typeof(document) = 'object' THEN document ELSE '{}'::json END) WITH ORDINALITY AS member(key, value, position) WHERE member.key = 'navigation' ORDER BY member.position LIMIT 1) AS "j_navigation",
(SELECT member.value FROM json_each(CASE WHEN json_typeof(document) = 'object' THEN document ELSE '{}'::json END) WITH ORDINALITY AS member(key, value, position) WHERE member.key = 'reset' ORDER BY member.position LIMIT 1) AS "j_reset",
(SELECT member.value FROM json_each(CASE WHEN json_typeof(document) = 'object' THEN document ELSE '{}'::json END) WITH ORDINALITY AS member(key, value, position) WHERE member.key = 'model' ORDER BY member.position LIMIT 1) AS "j_model" FROM input)
SELECT "navigation_json" IS NULL OR CASE WHEN ("navigation_json" IS JSON) THEN coalesce((octet_length("navigation_json") <= 16384) AND (CASE WHEN json_typeof("j_version") = 'number' AND ("j_version" #>> '{}') ~ '^-?[0-9]+$' THEN 'integer' WHEN json_typeof("j_version") = 'number' THEN 'real' ELSE json_typeof("j_version") END = 'integer') AND (CASE WHEN json_typeof("j_version") = 'number' AND ("j_version" #>> '{}') ~ '^-?[0-9]+$' AND char_length(("j_version" #>> '{}')) <= 20 THEN ("j_version" #>> '{}')::numeric END = 1) AND (CASE WHEN json_typeof("j_report") = 'number' AND ("j_report" #>> '{}') ~ '^-?[0-9]+$' THEN 'integer' WHEN json_typeof("j_report") = 'number' THEN 'real' ELSE json_typeof("j_report") END = 'object') AND (CASE WHEN json_typeof("j_report.kind") = 'string' THEN ("j_report.kind" #>> '{}') END IN ('canonical', 'leaf', 'link', 'ignored')) AND (CASE WHEN json_typeof("j_navigation") = 'number' AND ("j_navigation" #>> '{}') ~ '^-?[0-9]+$' THEN 'integer' WHEN json_typeof("j_navigation") = 'number' THEN 'real' ELSE json_typeof("j_navigation") END = 'object') AND (CASE WHEN json_typeof("j_reset") = 'number' AND ("j_reset" #>> '{}') ~ '^-?[0-9]+$' THEN 'integer' WHEN json_typeof("j_reset") = 'number' THEN 'real' ELSE json_typeof("j_reset") END = 'object') AND (CASE WHEN json_typeof("j_model") = 'number' AND ("j_model" #>> '{}') ~ '^-?[0-9]+$' THEN 'integer' WHEN json_typeof("j_model") = 'number' THEN 'real' ELSE json_typeof("j_model") END = 'object') AND (CASE WHEN json_typeof("j_modelBytes") = 'number' AND ("j_modelBytes" #>> '{}') ~ '^-?[0-9]+$' THEN 'integer' WHEN json_typeof("j_modelBytes") = 'number' THEN 'real' ELSE json_typeof("j_modelBytes") END = 'integer') AND (CASE WHEN json_typeof("j_modelBytes") = 'number' AND ("j_modelBytes" #>> '{}') ~ '^-?[0-9]+$' AND char_length(("j_modelBytes" #>> '{}')) <= 20 THEN ("j_modelBytes" #>> '{}')::numeric END BETWEEN 0 AND 4194304) AND (CASE WHEN json_typeof("j_modelWithoutCheckpointBytes") = 'number' AND ("j_modelWithoutCheckpointBytes" #>> '{}') ~ '^-?[0-9]+$' THEN 'integer' WHEN json_typeof("j_modelWithoutCheckpointBytes") = 'number' THEN 'real' ELSE json_typeof("j_modelWithoutCheckpointBytes") END = 'integer') AND (CASE WHEN json_typeof("j_modelWithoutCheckpointBytes") = 'number' AND ("j_modelWithoutCheckpointBytes" #>> '{}') ~ '^-?[0-9]+$' AND char_length(("j_modelWithoutCheckpointBytes" #>> '{}')) <= 20 THEN ("j_modelWithoutCheckpointBytes" #>> '{}')::numeric END BETWEEN 0 AND 4194304) AND (CASE WHEN json_typeof("j_withoutCustomDataBytes") = 'number' AND ("j_withoutCustomDataBytes" #>> '{}') ~ '^-?[0-9]+$' THEN 'integer' WHEN json_typeof("j_withoutCustomDataBytes") = 'number' THEN 'real' ELSE json_typeof("j_withoutCustomDataBytes") END = 'integer') AND (CASE WHEN json_typeof("j_withoutCustomDataBytes") = 'number' AND ("j_withoutCustomDataBytes" #>> '{}') ~ '^-?[0-9]+$' AND char_length(("j_withoutCustomDataBytes" #>> '{}')) <= 20 THEN ("j_withoutCustomDataBytes" #>> '{}')::numeric END BETWEEN 0 AND 4194304), FALSE) ELSE FALSE END FROM members;
$navigation$;

CREATE TABLE "acp_parent_stream_events" (
  "session_id" text COLLATE "C" NOT NULL,
  "run_id" text COLLATE "C" NOT NULL,
  "seq" bigint NOT NULL,
  "event_json" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  PRIMARY KEY ("session_id", "run_id", "seq")
);

CREATE TABLE "agent_tool_usage" (
  "tool_id" text COLLATE "C" NOT NULL,
  "score" double precision NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("tool_id"),
  CHECK (("score" >= 0))
);

CREATE TABLE "auth_profile_state" (
  "state_key" text COLLATE "C" NOT NULL,
  "state_json" text COLLATE "C" NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("state_key")
);

CREATE TABLE "auth_profile_store" (
  "store_key" text COLLATE "C" NOT NULL,
  "store_json" text COLLATE "C" NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("store_key")
);

CREATE TABLE "board_tabs" (
  "session_key" text COLLATE "C" NOT NULL,
  "tab_id" text COLLATE "C" NOT NULL,
  "title" text COLLATE "C" NOT NULL,
  "position" bigint NOT NULL,
  "chat_dock" text COLLATE "C" NOT NULL DEFAULT 'right',
  "created_by" text COLLATE "C" NOT NULL,
  "revision" bigint NOT NULL,
  PRIMARY KEY ("session_key", "tab_id"),
  CHECK (("position" >= 0)),
  CHECK (("chat_dock" IN ('left', 'right', 'bottom', 'hidden'))),
  CHECK (("created_by" IN ('user', 'agent'))),
  CHECK (("revision" >= 0))
);

CREATE TABLE "board_widgets" (
  "session_key" text COLLATE "C" NOT NULL,
  "name" text COLLATE "C" NOT NULL,
  "tab_id" text COLLATE "C" NOT NULL,
  "title" text COLLATE "C",
  "content_kind" text COLLATE "C" NOT NULL,
  "html" bytea,
  "descriptor_json" text COLLATE "C",
  "sha256" text COLLATE "C" NOT NULL,
  "view_generation" text COLLATE "C",
  "revision" bigint NOT NULL,
  "size_w" bigint NOT NULL,
  "size_h" bigint NOT NULL,
  "position" bigint NOT NULL,
  "manifest" text COLLATE "C" NOT NULL DEFAULT '{}',
  "grant_state" text COLLATE "C" NOT NULL DEFAULT 'none',
  "granted_sha" text COLLATE "C",
  "created_by" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("session_key", "name"),
  CHECK (("content_kind" IN ('html', 'mcp-app', 'plugin'))),
  CHECK (("revision" >= 1)),
  CHECK (("size_w" BETWEEN 1 AND 12)),
  CHECK (("size_h" BETWEEN 1 AND 20)),
  CHECK (("position" >= 0)),
  CHECK (("grant_state" IN ('none', 'pending', 'granted', 'rejected'))),
  CHECK (("created_by" IN ('user', 'agent'))),
  CHECK ((("content_kind" = 'html') AND "html" IS NOT NULL AND "descriptor_json" IS NULL AND "view_generation" IS NOT NULL) OR (("content_kind" = 'mcp-app') AND "html" IS NULL AND "descriptor_json" IS NOT NULL AND "view_generation" IS NULL) OR (("content_kind" = 'plugin') AND "html" IS NULL AND "descriptor_json" IS NOT NULL AND "view_generation" IS NULL))
);

CREATE TABLE "cache_entries" (
  "scope" text COLLATE "C" NOT NULL,
  "key" text COLLATE "C" NOT NULL,
  "value_json" text COLLATE "C",
  "blob" bytea,
  "expires_at" bigint,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("scope", "key")
);

CREATE TABLE "context_engine_turn_outbox" (
  "enqueue_sequence" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "advancement_key" text COLLATE "C" NOT NULL,
  "engine_id" text COLLATE "C" NOT NULL,
  "owner_plugin_id" text COLLATE "C",
  "session_id" text COLLATE "C" NOT NULL,
  "payload_json" text COLLATE "C" NOT NULL,
  "payload_state" text COLLATE "C",
  "attempt_count" bigint NOT NULL DEFAULT 0,
  "last_attempt_at" bigint,
  "last_error" text COLLATE "C",
  "created_at" bigint NOT NULL,
  PRIMARY KEY ("enqueue_sequence"),
  UNIQUE ("advancement_key")
);

CREATE TABLE "conversation_deliveries" (
  "operation_id" text COLLATE "C" NOT NULL,
  "operation_kind" text COLLATE "C" NOT NULL,
  "conversation_id" text COLLATE "C" NOT NULL,
  "source_session_key" text COLLATE "C",
  "message_hash" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "prepared_message_id" text COLLATE "C",
  "platform_message_id" text COLLATE "C",
  "queue_id" text COLLATE "C",
  "rejection_error" text COLLATE "C",
  "reply_message_id" text COLLATE "C",
  "reply_to_id" text COLLATE "C",
  "reply_thread_id" text COLLATE "C",
  "reply_text" text COLLATE "C",
  "reply_timestamp" bigint,
  "created_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("operation_id"),
  CHECK (("operation_kind" IN ('send', 'turn'))),
  CHECK (("status" IN ('created', 'queued', 'sent', 'suppressed', 'rejected', 'unknown', 'replied'))),
  CHECK ((("status" = 'rejected') AND "rejection_error" IS NOT NULL) OR (("status" != 'rejected') AND "rejection_error" IS NULL))
);

CREATE TABLE "conversations" (
  "conversation_id" text COLLATE "C" NOT NULL,
  "channel" text COLLATE "C" NOT NULL,
  "account_id" text COLLATE "C" NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "peer_id" text COLLATE "C" NOT NULL,
  "delivery_target" text COLLATE "C" NOT NULL,
  "parent_conversation_id" text COLLATE "C",
  "thread_id" text COLLATE "C",
  "native_channel_id" text COLLATE "C",
  "native_direct_user_id" text COLLATE "C",
  "label" text COLLATE "C",
  "metadata_json" text COLLATE "C",
  "created_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("conversation_id"),
  CHECK (("kind" IN ('direct', 'group', 'channel')))
);

CREATE TABLE "heartbeat_outcomes" (
  "session_key" text COLLATE "C" NOT NULL,
  "run_session_key" text COLLATE "C" NOT NULL,
  "outcome" text COLLATE "C" NOT NULL,
  "summary" text COLLATE "C" NOT NULL,
  "response_reason" text COLLATE "C",
  "priority" text COLLATE "C",
  "next_check" text COLLATE "C",
  "task_names_json" text COLLATE "C",
  "wake_source" text COLLATE "C",
  "wake_reason" text COLLATE "C",
  "occurred_at" bigint NOT NULL,
  "context_run_id" text COLLATE "C",
  "context_claimed_at" bigint,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("session_key"),
  CHECK (("outcome" IN ('progress', 'done', 'blocked', 'needs_attention'))),
  CHECK ("priority" IS NULL OR ("priority" IN ('low', 'normal', 'high')))
);

CREATE TABLE "memory_embedding_cache" (
  "provider" text COLLATE "C" NOT NULL,
  "model" text COLLATE "C" NOT NULL,
  "provider_key" text COLLATE "C" NOT NULL,
  "hash" text COLLATE "C" NOT NULL,
  "embedding" bytea NOT NULL,
  "dims" bigint,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("provider", "model", "provider_key", "hash")
);

CREATE TABLE "memory_entry_origins" (
  "entry_key" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C",
  "origin_class" text COLLATE "C" NOT NULL,
  "observed_at" bigint NOT NULL,
  PRIMARY KEY ("entry_key", "agent_id", "session_id"),
  CHECK (("origin_class" IN ('owner', 'agent', 'untrusted', 'system')))
);

CREATE TABLE "memory_index_chunk_provenance" (
  "chunk_id" text COLLATE "C" NOT NULL,
  "origin_class" text COLLATE "C" NOT NULL,
  "session_kind" text COLLATE "C" NOT NULL,
  "observed_at" bigint NOT NULL,
  "supersedes_key" text COLLATE "C",
  PRIMARY KEY ("chunk_id"),
  CHECK (("origin_class" IN ('owner', 'agent', 'untrusted', 'system'))),
  CHECK (("session_kind" IN ('interactive', 'cron', 'heartbeat', 'subagent', 'unknown')))
);

CREATE TABLE "memory_index_chunk_recall_metadata" (
  "chunk_id" text COLLATE "C" NOT NULL,
  "importance" bigint,
  "triggers" text COLLATE "C",
  "project_key" text COLLATE "C",
  PRIMARY KEY ("chunk_id"),
  CHECK ("importance" IS NULL OR ("importance" BETWEEN 1 AND 10))
);

CREATE TABLE "memory_index_chunks" (
  "chunk_rowid" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "id" text COLLATE "C" NOT NULL,
  "path" text COLLATE "C" NOT NULL,
  "source" text COLLATE "C" NOT NULL DEFAULT 'memory',
  "start_line" bigint NOT NULL,
  "end_line" bigint NOT NULL,
  "hash" text COLLATE "C" NOT NULL,
  "model" text COLLATE "C" NOT NULL,
  "text" text COLLATE "C" NOT NULL,
  "embedding" bytea NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("chunk_rowid"),
  UNIQUE ("id")
);

CREATE TABLE "memory_index_meta" (
  "key" text COLLATE "C" NOT NULL,
  "value" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("key")
);

CREATE TABLE "memory_index_sources" (
  "id" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "path" text COLLATE "C" NOT NULL,
  "source" text COLLATE "C" NOT NULL DEFAULT 'memory',
  "hash" text COLLATE "C" NOT NULL,
  "mtime" double precision NOT NULL,
  "size" bigint NOT NULL,
  PRIMARY KEY ("id"),
  UNIQUE ("path", "source")
);

CREATE TABLE "memory_index_state" (
  "id" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "revision" bigint NOT NULL,
  PRIMARY KEY ("id"),
  CHECK (("id" = 1))
);

CREATE TABLE "memory_session_tombstones" (
  "session_id" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "reason" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  PRIMARY KEY ("session_id")
);

CREATE TABLE "message_tool_run_outcomes" (
  "id" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "run_id" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "provider" text COLLATE "C" NOT NULL,
  "model" text COLLATE "C" NOT NULL,
  "outcome" text COLLATE "C" NOT NULL,
  "run_status" text COLLATE "C" NOT NULL,
  "occurred_at" bigint NOT NULL,
  PRIMARY KEY ("id"),
  CHECK (("outcome" IN ('tool_delivered', 'mute'))),
  CHECK (("run_status" IN ('completed', 'errored', 'aborted')))
);

CREATE TABLE "schema_meta" (
  "meta_key" text COLLATE "C" NOT NULL,
  "role" text COLLATE "C" NOT NULL,
  "schema_version" bigint NOT NULL,
  "agent_id" text COLLATE "C",
  "app_version" text COLLATE "C",
  "created_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("meta_key")
);

CREATE TABLE "session_canonical_validation_pending" (
  "session_key" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("session_key")
);

CREATE TABLE "session_conversations" (
  "session_id" text COLLATE "C" NOT NULL,
  "conversation_id" text COLLATE "C" NOT NULL,
  "role" text COLLATE "C" NOT NULL DEFAULT 'primary',
  "route_context_json" text COLLATE "C",
  "first_seen_at" bigint NOT NULL,
  "last_seen_at" bigint NOT NULL,
  PRIMARY KEY ("session_id", "conversation_id", "role"),
  CHECK (("role" IN ('primary', 'participant', 'related')))
);

CREATE TABLE "session_creation_operations" (
  "operation_digest" text COLLATE "C" NOT NULL,
  "request_fingerprint" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C" NOT NULL,
  "lifecycle_revision" text COLLATE "C",
  "role" text COLLATE "C",
  "scopes_json" text COLLATE "C" NOT NULL,
  "expires_at" bigint NOT NULL,
  PRIMARY KEY ("operation_digest")
);

CREATE TABLE "session_entry_snapshots" (
  "session_key" text COLLATE "C" NOT NULL,
  "field" text COLLATE "C" NOT NULL,
  "value_json" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("session_key", "field"),
  CHECK (("field" IN ('sessionDiffBaseline', 'skillsSnapshot', 'systemPromptReport')))
);

CREATE TABLE "session_goal_operations" (
  "session_key" text COLLATE "C" NOT NULL,
  "operation_id" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C" NOT NULL,
  "request_fingerprint" text COLLATE "C" NOT NULL,
  "result_json" text COLLATE "C" NOT NULL,
  "expires_at" bigint NOT NULL,
  PRIMARY KEY ("session_key", "operation_id")
);

CREATE TABLE "session_input_completions" (
  "session_key" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C" NOT NULL,
  "idempotency_key" text COLLATE "C" NOT NULL,
  "run_id" text COLLATE "C" NOT NULL,
  "request_hash" text COLLATE "C" NOT NULL,
  "outcome_json" text COLLATE "C" NOT NULL,
  "succeeded" bigint NOT NULL,
  "completed_at" bigint NOT NULL,
  PRIMARY KEY ("session_id", "idempotency_key"),
  CHECK (("succeeded" IN (0, 1)))
);

CREATE TABLE "session_key_contract" (
  "id" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "main_key" text COLLATE "C" NOT NULL,
  "canonical_ready" text COLLATE "C",
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("id"),
  CHECK (("id" = 1))
);

CREATE TABLE "session_members" (
  "session_key" text COLLATE "C" NOT NULL,
  "identity_id" text COLLATE "C" NOT NULL,
  "added_by" text COLLATE "C" NOT NULL,
  "added_at" bigint NOT NULL,
  "access" text COLLATE "C",
  PRIMARY KEY ("session_key", "identity_id"),
  CHECK ("access" IS NULL OR ("access" IN ('read', 'suggest', 'send')))
);

CREATE TABLE "session_nodes" (
  "session_key" text COLLATE "C" NOT NULL,
  "current_session_id" text COLLATE "C" NOT NULL,
  "entry_json" text COLLATE "C" NOT NULL,
  "session_started_at" bigint,
  "has_optional_references" bigint NOT NULL DEFAULT 0,
  "snapshot_revision" bigint NOT NULL DEFAULT 0,
  "legacy_acp_migration_json" text COLLATE "C",
  "entry_valid" bigint NOT NULL DEFAULT 0,
  "updated_at" bigint NOT NULL,
  "status" text COLLATE "C",
  "created_at" bigint,
  "created_via" text COLLATE "C",
  "created_actor_type" text COLLATE "C",
  "created_actor_id" text COLLATE "C",
  "owner_actor_type" text COLLATE "C",
  "owner_actor_id" text COLLATE "C",
  "owner_assigned_by_type" text COLLATE "C",
  "owner_assigned_by_id" text COLLATE "C",
  "owner_assigned_at" bigint,
  "project_id" text COLLATE "C",
  "parent_session_key" text COLLATE "C",
  "spawned_by" text COLLATE "C",
  "fork_source_session_key" text COLLATE "C",
  "fork_source_session_id" text COLLATE "C",
  "fork_source_entry_id" text COLLATE "C",
  "label" text COLLATE "C",
  "display_name" text COLLATE "C",
  "category" text COLLATE "C",
  "icon" text COLLATE "C",
  "pinned_at" bigint,
  "archived_at" bigint,
  "last_read_at" bigint,
  "last_interaction_at" bigint,
  "last_activity_at" bigint,
  "archive_undo_marker" text COLLATE "C",
  PRIMARY KEY ("session_key"),
  CHECK (("entry_valid" IN (-1, 0, 1))),
  CHECK ("status" IS NULL OR ("status" IN ('running', 'done', 'failed', 'killed', 'timeout'))),
  CHECK ("created_via" IS NULL OR ("created_via" IN ('operator', 'spawn', 'channel', 'cron', 'talk', 'run', 'plugin', 'internal'))),
  CHECK ("created_actor_type" IS NULL OR ("created_actor_type" IN ('human', 'agent', 'system')))
);

CREATE TABLE "session_participants" (
  "session_key" text COLLATE "C" NOT NULL,
  "identity_namespace" text COLLATE "C" NOT NULL,
  "actor_id" text COLLATE "C" NOT NULL,
  "contribution_count" bigint NOT NULL,
  "first_prompted_at" bigint,
  "last_prompted_at" bigint,
  PRIMARY KEY ("session_key", "identity_namespace", "actor_id")
);

CREATE TABLE "session_pending_inputs" (
  "seq" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "input_id" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C" NOT NULL,
  "idempotency_key" text COLLATE "C" NOT NULL,
  "run_id" text COLLATE "C" NOT NULL,
  "request_hash" text COLLATE "C" NOT NULL,
  "message_json" text COLLATE "C" NOT NULL,
  "lifecycle_generation" text COLLATE "C" NOT NULL,
  "state" text COLLATE "C" NOT NULL,
  "accepted_at" bigint NOT NULL,
  "consumed_event_id" text COLLATE "C",
  "end_cause" text COLLATE "C",
  "origin_source_json" text COLLATE "C",
  PRIMARY KEY ("seq"),
  CHECK (("state" IN ('queued', 'interrupted', 'cancelled'))),
  UNIQUE ("input_id"),
  UNIQUE ("session_id", "idempotency_key")
);

CREATE TABLE "session_progress_cards" (
  "session_key" text COLLATE "C" NOT NULL,
  "markdown" text COLLATE "C",
  "steps_json" text COLLATE "C",
  "revision" bigint NOT NULL,
  "created_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("session_key")
);

CREATE TABLE "session_reactions" (
  "session_key" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C" NOT NULL,
  "message_id" text COLLATE "C" NOT NULL,
  "emoji" text COLLATE "C" NOT NULL,
  "identity_id" text COLLATE "C" NOT NULL,
  "identity_label" text COLLATE "C",
  "created_at" bigint NOT NULL,
  PRIMARY KEY ("session_key", "session_id", "message_id", "emoji", "identity_id")
);

CREATE TABLE "session_suggestions" (
  "id" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "author_id" text COLLATE "C" NOT NULL,
  "author_label" text COLLATE "C",
  "text" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  "state" text COLLATE "C" NOT NULL,
  "dispatch_token" text COLLATE "C",
  "dispatch_started_at" bigint,
  "dispatch_resolution" text COLLATE "C",
  PRIMARY KEY ("id"),
  CHECK (("state" IN ('pending', 'accepted', 'dismissed'))),
  CHECK (("dispatch_resolution" IN ('send', 'queue', 'edit', 'dismiss'))),
  CHECK (("dispatch_token" IS NULL AND "dispatch_started_at" IS NULL AND "dispatch_resolution" IS NULL) OR ("dispatch_token" IS NOT NULL AND "dispatch_started_at" IS NOT NULL AND "dispatch_resolution" IS NOT NULL))
);

CREATE TABLE "session_transcript_active_event_facts" (
  "session_id" text COLLATE "C" NOT NULL,
  "seq" bigint NOT NULL,
  "serialized_bytes" bigint NOT NULL,
  "dependency_navigation_json" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("session_id", "seq"),
  CHECK (("serialized_bytes" >= 1))
);

CREATE TABLE "session_transcript_active_events" (
  "session_id" text COLLATE "C" NOT NULL,
  "active_position" bigint NOT NULL,
  "event_seq" bigint NOT NULL,
  "message_position" bigint,
  "context_eligible" bigint,
  PRIMARY KEY ("session_id", "active_position"),
  CHECK (("active_position" >= 0)),
  CHECK ("message_position" IS NULL OR ("message_position" >= 0))
);

CREATE TABLE "session_transcript_archives" (
  "session_id" text COLLATE "C" NOT NULL,
  "generation" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "reason" text COLLATE "C" NOT NULL,
  "encoding" text COLLATE "C" NOT NULL,
  "archive_blob" bytea NOT NULL,
  "archive_sha256" text COLLATE "C" NOT NULL,
  "archive_name" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  "published_at" bigint,
  "publish_attempts" bigint NOT NULL DEFAULT 0,
  "last_publish_attempt_at" bigint,
  "last_publish_error" text COLLATE "C",
  PRIMARY KEY ("session_id", "generation"),
  CHECK (("reason" IN ('deleted', 'reset'))),
  CHECK (("encoding" IN ('identity', 'zstd'))),
  CHECK ((char_length("archive_sha256") = 64)),
  CHECK (("publish_attempts" >= 0)),
  CHECK ((strpos("archive_name", '/') = 0) AND (strpos("archive_name", '\\') = 0)),
  UNIQUE ("archive_name")
);

CREATE TABLE "session_transcript_cold_archive_chunks" (
  "session_id" text COLLATE "C" NOT NULL,
  "chunk_index" bigint NOT NULL,
  "archive_name" text COLLATE "C" NOT NULL,
  "archive_sha256" text COLLATE "C" NOT NULL,
  "first_seq" bigint NOT NULL,
  "last_seq" bigint NOT NULL,
  "event_count" bigint NOT NULL,
  "raw_bytes" bigint NOT NULL,
  "archive_bytes" bigint NOT NULL,
  "archive_blob" bytea,
  PRIMARY KEY ("session_id", "chunk_index"),
  CHECK (("chunk_index" >= 0)),
  CHECK ((char_length("archive_sha256") = 64)),
  CHECK (("last_seq" >= "first_seq")),
  CHECK (("event_count" >= 1)),
  CHECK (("raw_bytes" >= 0)),
  CHECK (("archive_bytes" >= 0)),
  CHECK ((char_length("archive_name") > 0) AND ("archive_name" NOT IN ('.', '..')) AND (strpos("archive_name", '/') = 0) AND (strpos("archive_name", '\\') = 0)),
  UNIQUE ("archive_name")
);

CREATE TABLE "session_transcript_cold_archives" (
  "session_id" text COLLATE "C" NOT NULL,
  "generation" text COLLATE "C" NOT NULL,
  "archive_name" text COLLATE "C" NOT NULL,
  "archive_sha256" text COLLATE "C" NOT NULL,
  "event_count" bigint NOT NULL,
  "raw_bytes" bigint NOT NULL,
  "archive_bytes" bigint NOT NULL,
  "last_seq" bigint NOT NULL,
  "archived_at" bigint NOT NULL,
  "storage" text COLLATE "C" NOT NULL,
  "archive_blob" bytea,
  PRIMARY KEY ("session_id"),
  CHECK ((char_length("archive_sha256") = 64)),
  CHECK (("event_count" >= 1)),
  CHECK (("raw_bytes" >= 0)),
  CHECK (("archive_bytes" >= 0)),
  CHECK (("storage" IN ('file', 'sqlite'))),
  CHECK ((char_length("archive_name") > 0) AND ("archive_name" NOT IN ('.', '..')) AND (strpos("archive_name", '/') = 0) AND (strpos("archive_name", '\\') = 0)),
  CHECK ((("storage" = 'file') AND "archive_blob" IS NULL) OR (("storage" = 'sqlite') AND "archive_blob" IS NOT NULL)),
  UNIQUE ("archive_name")
);

CREATE TABLE "session_transcript_fts_rows" (
  "id" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "session_id" text COLLATE "C" NOT NULL,
  "message_id" text COLLATE "C",
  PRIMARY KEY ("id")
);

CREATE TABLE "session_transcript_index_state" (
  "session_id" text COLLATE "C" NOT NULL,
  "indexed_seq" bigint NOT NULL,
  "leaf_event_id" text COLLATE "C",
  "needs_rebuild" bigint NOT NULL DEFAULT 0,
  "active_event_count" bigint NOT NULL DEFAULT 0,
  "active_message_count" bigint NOT NULL DEFAULT 0,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("session_id")
);

CREATE TABLE "session_windows" (
  "session_id" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "previous_session_id" text COLLATE "C",
  "reason" text COLLATE "C",
  "session_scope" text COLLATE "C" NOT NULL DEFAULT 'conversation',
  "created_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  "transcript_updated_at" bigint DEFAULT NULL,
  "row_transcript_json" text COLLATE "C",
  "row_transcript_updated_at" bigint,
  "transcript_observed_at" bigint DEFAULT NULL,
  "session_entry_provenance" bigint NOT NULL DEFAULT 0,
  "acp_owned" bigint NOT NULL DEFAULT 0,
  "plugin_owner_id" text COLLATE "C",
  "hook_external_content_source" text COLLATE "C",
  "started_at" bigint,
  "ended_at" bigint,
  "status" text COLLATE "C",
  "chat_type" text COLLATE "C",
  "channel" text COLLATE "C",
  "account_id" text COLLATE "C",
  "primary_conversation_id" text COLLATE "C",
  "model_provider" text COLLATE "C",
  "model" text COLLATE "C",
  "agent_harness_id" text COLLATE "C",
  "parent_session_key" text COLLATE "C",
  "spawned_by" text COLLATE "C",
  "display_name" text COLLATE "C",
  PRIMARY KEY ("session_id"),
  CHECK ("reason" IS NULL OR ("reason" IN ('initial', 'reset', 'rollover', 'fork', 'rewind', 'switch', 'recovery', 'compaction'))),
  CHECK (("session_scope" IN ('conversation', 'shared-main', 'group', 'channel'))),
  CHECK (("session_entry_provenance" IN (0, 1))),
  CHECK (("acp_owned" IN (0, 1))),
  CHECK ("hook_external_content_source" IS NULL OR ("hook_external_content_source" IN ('gmail', 'webhook'))),
  CHECK ("status" IS NULL OR ("status" IN ('running', 'done', 'failed', 'killed', 'timeout'))),
  CHECK ("chat_type" IS NULL OR ("chat_type" IN ('direct', 'group', 'channel')))
);

CREATE TABLE "standing_intents" (
  "intent_key" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "id" text COLLATE "C" NOT NULL,
  "description" text COLLATE "C" NOT NULL,
  "trigger_keywords" text COLLATE "C" NOT NULL,
  "trigger_embedding" text COLLATE "C",
  "channel_scope" text COLLATE "C",
  "sender_scope" text COLLATE "C",
  "creator_sender" text COLLATE "C",
  "status" text COLLATE "C" NOT NULL,
  "expires_at" bigint NOT NULL,
  "max_fires" bigint NOT NULL,
  "fire_count" bigint NOT NULL DEFAULT 0,
  "cooldown_seconds" bigint NOT NULL DEFAULT 86400,
  "last_fired_at" bigint,
  "created_at" bigint NOT NULL,
  "source_session_id" text COLLATE "C",
  PRIMARY KEY ("intent_key"),
  CHECK ("creator_sender" IS NULL OR (char_length(btrim("creator_sender")) > 0)),
  CHECK (("status" IN ('pending', 'armed', 'fired', 'done', 'cancelled', 'expired'))),
  CHECK (("max_fires" > 0)),
  CHECK (("fire_count" >= 0)),
  CHECK (("cooldown_seconds" >= 0)),
  UNIQUE ("id")
);

CREATE TABLE "trajectory_archive_runs" (
  "session_id" text COLLATE "C" NOT NULL,
  "run_id" text COLLATE "C" NOT NULL,
  "tail_seq" bigint NOT NULL,
  "completed_at" bigint,
  "ready_at" bigint,
  "archive_cursor" bigint,
  PRIMARY KEY ("session_id", "run_id")
);

CREATE TABLE "trajectory_archive_state" (
  "singleton" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "acknowledged_through" bigint NOT NULL DEFAULT 0,
  "registered_through" bigint NOT NULL DEFAULT 0,
  "legacy_session_id" text COLLATE "C",
  "legacy_seq" bigint,
  "backfill_complete" bigint NOT NULL DEFAULT 0,
  PRIMARY KEY ("singleton"),
  CHECK (("singleton" = 1)),
  CHECK (("backfill_complete" IN (0, 1)))
);

CREATE TABLE "trajectory_runtime_events" (
  "session_id" text COLLATE "C" NOT NULL,
  "seq" bigint NOT NULL,
  "run_id" text COLLATE "C",
  "event_json" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  "event_utf8_bytes" bigint,
  "event_payload" bytea,
  "event_codec" text COLLATE "C",
  PRIMARY KEY ("session_id", "seq")
);

CREATE TABLE "transcript_event_identities" (
  "session_id" text COLLATE "C" NOT NULL,
  "event_id" text COLLATE "C" NOT NULL,
  "seq" bigint NOT NULL,
  "event_type" text COLLATE "C",
  "parent_id" text COLLATE "C",
  "message_idempotency_key" text COLLATE "C",
  "created_at" bigint NOT NULL,
  PRIMARY KEY ("session_id", "event_id")
);

CREATE TABLE "transcript_events" (
  "session_id" text COLLATE "C" NOT NULL,
  "seq" bigint NOT NULL,
  "event_json" text COLLATE "C",
  "created_at" bigint NOT NULL,
  "event_zstd" bytea,
  "event_utf8_bytes" bigint,
  "navigation_json" text COLLATE "C",
  "navigation_type" text COLLATE "C",
  "navigation_custom_type" text COLLATE "C",
  "navigation_display" bigint NOT NULL DEFAULT 0,
  "message_role" text COLLATE "C",
  "navigation_last_type" text COLLATE "C",
  "navigation_last_custom_type" text COLLATE "C",
  "navigation_valid" bigint NOT NULL DEFAULT 1,
  PRIMARY KEY ("session_id", "seq"),
  CHECK ("event_utf8_bytes" IS NULL OR ("event_utf8_bytes" >= 0)),
  CHECK (("event_json" IS NOT NULL AND "event_zstd" IS NULL) OR ("event_json" IS NULL AND "event_zstd" IS NOT NULL AND "event_utf8_bytes" IS NOT NULL AND ("event_utf8_bytes" BETWEEN 1 AND 4194304) AND (octet_length("event_zstd") BETWEEN 1 AND 4194304) AND "navigation_json" IS NOT NULL) OR ("event_json" IS NULL AND "event_zstd" IS NULL AND "event_utf8_bytes" IS NOT NULL AND ("event_utf8_bytes" BETWEEN 1 AND 4194304) AND "navigation_json" IS NOT NULL)),
  CHECK ("openclaw_transcript_navigation_check"("navigation_json"))
);

CREATE TABLE "transcript_rewrite_watermarks" (
  "session_id" text COLLATE "C" NOT NULL,
  "generation" text COLLATE "C" NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("session_id")
);

CREATE INDEX "idx_agent_acp_parent_stream_run" ON "acp_parent_stream_events" (("run_id") ASC, ("seq") ASC);

CREATE INDEX "idx_agent_board_widgets_tab_position" ON "board_widgets" (("session_key") ASC, ("tab_id") ASC, ("position") ASC);

CREATE INDEX "idx_agent_cache_expiry" ON "cache_entries" (("scope") ASC, ("expires_at") ASC, ("key") ASC) WHERE "expires_at" IS NOT NULL;

CREATE INDEX "idx_agent_cache_updated" ON "cache_entries" (("scope") ASC, ("updated_at") DESC, ("key") ASC);

CREATE INDEX "idx_agent_voice_session_open_scope" ON "cache_entries" ((CASE WHEN ("value_json" IS JSON) THEN CASE WHEN json_typeof(("value_json"::json -> 'agentId')) = 'string' THEN (("value_json"::json -> 'agentId') #>> '{}') END ELSE NULL END) ASC NULLS FIRST, (CASE WHEN ("value_json" IS JSON) THEN CASE WHEN json_typeof(("value_json"::json -> 'sessionKey')) = 'string' THEN (("value_json"::json -> 'sessionKey') #>> '{}') END ELSE NULL END) ASC NULLS FIRST, (CASE WHEN ("value_json" IS JSON) THEN CASE WHEN json_typeof(("value_json"::json -> 'origin')) = 'string' THEN (("value_json"::json -> 'origin') #>> '{}') END ELSE NULL END) ASC NULLS FIRST) WHERE ("scope" = 'talk-client-voice-sessions') AND (CASE WHEN ("value_json" IS JSON) THEN CASE WHEN json_typeof(("value_json"::json -> 'status')) = 'string' THEN (("value_json"::json -> 'status') #>> '{}') END ELSE NULL END = 'open');

CREATE INDEX "idx_agent_voice_session_open_updated" ON "cache_entries" (("scope") ASC, ("updated_at") ASC) WHERE ("scope" = 'talk-client-voice-sessions') AND (CASE WHEN ("value_json" IS JSON) THEN CASE WHEN json_typeof(("value_json"::json -> 'status')) = 'string' THEN (("value_json"::json -> 'status') #>> '{}') END ELSE NULL END = 'open');

CREATE INDEX "idx_agent_context_engine_turn_outbox_engine" ON "context_engine_turn_outbox" (("engine_id") ASC, ("created_at") ASC);

CREATE INDEX "idx_agent_conversation_deliveries_reply" ON "conversation_deliveries" (("conversation_id") ASC, ("platform_message_id") ASC NULLS FIRST, ("prepared_message_id") ASC NULLS FIRST) WHERE ("status" IN ('queued', 'sent', 'replied'));

CREATE INDEX "idx_agent_conversation_deliveries_source_session" ON "conversation_deliveries" (("source_session_key") ASC NULLS FIRST, ("operation_id") ASC);

CREATE INDEX "idx_agent_conversation_deliveries_updated" ON "conversation_deliveries" (("updated_at") DESC, ("operation_id") ASC);

CREATE UNIQUE INDEX "idx_agent_conversations_identity" ON "conversations" (("channel") ASC, ("account_id") ASC, ("kind") ASC, ("peer_id") ASC, (coalesce("parent_conversation_id", '')) ASC NULLS FIRST, (coalesce("thread_id", '')) ASC NULLS FIRST);

CREATE INDEX "idx_agent_conversations_lookup" ON "conversations" (("channel") ASC, ("account_id") ASC, ("kind") ASC, ("peer_id") ASC, ("thread_id") ASC NULLS FIRST);

CREATE INDEX "idx_agent_conversations_updated" ON "conversations" (("updated_at") DESC, ("conversation_id") ASC);

CREATE INDEX "idx_memory_embedding_cache_updated_at" ON "memory_embedding_cache" (("updated_at") ASC);

CREATE INDEX "idx_memory_index_chunks_path_source" ON "memory_index_chunks" (("path") ASC, ("source") ASC);

CREATE INDEX "idx_memory_index_chunks_source" ON "memory_index_chunks" (("source") ASC);

CREATE INDEX "idx_memory_index_sources_source" ON "memory_index_sources" (("source") ASC);

CREATE INDEX "idx_agent_message_tool_run_outcomes_occurred" ON "message_tool_run_outcomes" (("occurred_at") DESC, ("id") DESC);

CREATE INDEX "idx_agent_session_conversations_conversation" ON "session_conversations" (("conversation_id") ASC, ("last_seen_at") DESC, ("session_id") ASC);

CREATE UNIQUE INDEX "idx_agent_session_conversations_primary" ON "session_conversations" (("session_id") ASC) WHERE ("role" = 'primary');

CREATE INDEX "idx_agent_session_creation_operations_expiry" ON "session_creation_operations" (("expires_at") ASC);

CREATE INDEX "idx_agent_session_goal_operations_expiry" ON "session_goal_operations" (("expires_at") ASC);

CREATE INDEX "idx_agent_session_input_completions_session_key" ON "session_input_completions" (("session_key") ASC);

CREATE INDEX "idx_agent_session_members_identity" ON "session_members" (("identity_id") ASC, ("session_key") ASC);

CREATE INDEX "idx_agent_session_nodes_active" ON "session_nodes" (("session_key") ASC) WHERE "archived_at" IS NULL;

CREATE INDEX "idx_agent_session_nodes_archived_at" ON "session_nodes" (("archived_at") ASC, ("session_key") ASC) WHERE "archived_at" IS NOT NULL;

CREATE INDEX "idx_agent_session_nodes_current_session_id" ON "session_nodes" (("current_session_id") ASC);

CREATE INDEX "idx_agent_session_nodes_entry_not_valid" ON "session_nodes" (("session_key") ASC) WHERE ("entry_valid" != 1);

CREATE INDEX "idx_agent_session_nodes_entry_valid_pending" ON "session_nodes" (("session_key") ASC) WHERE ("entry_valid" = 0);

CREATE INDEX "idx_agent_session_nodes_label" ON "session_nodes" (("label") ASC, ("session_key") ASC) WHERE "label" IS NOT NULL;

CREATE INDEX "idx_agent_session_nodes_parent_session_key" ON "session_nodes" (("parent_session_key") ASC NULLS FIRST, ("session_key") ASC);

CREATE INDEX "idx_agent_session_nodes_spawned_by" ON "session_nodes" (("spawned_by") ASC NULLS FIRST, ("session_key") ASC);

CREATE INDEX "idx_agent_session_nodes_status" ON "session_nodes" (("status") ASC, ("session_key") ASC) WHERE "status" IS NOT NULL;

CREATE INDEX "idx_agent_session_nodes_updated_at" ON "session_nodes" (("updated_at") DESC, ("session_key") ASC);

CREATE INDEX "idx_agent_session_pending_inputs_session" ON "session_pending_inputs" (("session_key") ASC, ("session_id") ASC, ("seq") DESC);

CREATE INDEX "idx_agent_session_suggestions_author_created" ON "session_suggestions" (("author_id") ASC, ("created_at") ASC, ("id") ASC);

CREATE INDEX "idx_agent_session_suggestions_session_state_created" ON "session_suggestions" (("session_key") ASC, ("state") ASC, ("created_at") ASC, ("id") ASC);

CREATE UNIQUE INDEX "idx_agent_transcript_active_event_seq" ON "session_transcript_active_events" (("session_id") ASC, ("event_seq") ASC);

CREATE UNIQUE INDEX "idx_agent_transcript_active_messages" ON "session_transcript_active_events" (("session_id") ASC, ("message_position") ASC) WHERE "message_position" IS NOT NULL;

CREATE INDEX "idx_agent_transcript_context_pending" ON "session_transcript_active_events" (("session_id") ASC) WHERE "context_eligible" IS NULL;

CREATE INDEX "idx_agent_session_transcript_archives_pending" ON "session_transcript_archives" (("created_at") ASC, ("session_id") ASC, ("generation") ASC) WHERE "published_at" IS NULL;

CREATE INDEX "idx_agent_session_transcript_archives_retention" ON "session_transcript_archives" (("created_at") ASC, ("session_id") ASC, ("generation") ASC);

CREATE INDEX "idx_session_transcript_fts_rows_session_message" ON "session_transcript_fts_rows" (("session_id") ASC, ("message_id") ASC NULLS FIRST);

CREATE INDEX "idx_agent_session_windows_conversation" ON "session_windows" (("primary_conversation_id") ASC) WHERE "primary_conversation_id" IS NOT NULL;

CREATE INDEX "idx_agent_session_windows_created_at" ON "session_windows" (("created_at") DESC, ("session_id") ASC);

CREATE INDEX "idx_agent_session_windows_session_key" ON "session_windows" (("session_key") ASC, ("updated_at") DESC, ("session_id") ASC);

CREATE INDEX "idx_agent_session_windows_updated_at" ON "session_windows" (("updated_at") DESC, ("session_id") ASC);

CREATE INDEX "idx_standing_intents_lifecycle" ON "standing_intents" (("status") ASC, ("expires_at") ASC, ("last_fired_at") ASC NULLS FIRST);

CREATE INDEX "idx_standing_intents_scope" ON "standing_intents" (("status") ASC, ("channel_scope") ASC NULLS FIRST, ("sender_scope") ASC NULLS FIRST);

CREATE UNIQUE INDEX "idx_agent_trajectory_archive_cursor" ON "trajectory_archive_runs" (("archive_cursor") ASC) WHERE "archive_cursor" IS NOT NULL;

CREATE INDEX "idx_agent_trajectory_archive_ready" ON "trajectory_archive_runs" (("ready_at") ASC, ("completed_at") ASC NULLS FIRST, ("session_id") ASC, ("run_id") ASC) WHERE "archive_cursor" IS NULL AND "ready_at" IS NOT NULL;

CREATE INDEX "idx_agent_trajectory_archive_tail" ON "trajectory_archive_runs" (("session_id") ASC, ("tail_seq") ASC);

CREATE INDEX "idx_agent_trajectory_runtime_run" ON "trajectory_runtime_events" (("session_id") ASC, ("run_id") ASC NULLS FIRST, ("created_at") ASC, (coalesce("event_utf8_bytes", octet_length("event_json"))) ASC NULLS FIRST);

CREATE INDEX "idx_agent_transcript_event_identity_sequence" ON "transcript_event_identities" (("session_id") ASC, ("seq") ASC);

CREATE INDEX "idx_agent_transcript_event_sequence" ON "transcript_event_identities" (("session_id") ASC, ("event_type") ASC NULLS FIRST, ("seq") DESC);

CREATE UNIQUE INDEX "idx_agent_transcript_message_idempotency" ON "transcript_event_identities" (("session_id") ASC, ("message_idempotency_key") ASC) WHERE "message_idempotency_key" IS NOT NULL;

CREATE INDEX "idx_memory_index_sources_exact_path" ON "memory_index_sources" ((pg_catalog.md5(pg_catalog.lower(pg_catalog.normalize(pg_catalog.regexp_replace(pg_catalog.replace(pg_catalog.btrim(path), E'\\\\', '/'), '^\\./', ''), 'NFC')))));

CREATE INDEX "idx_memory_index_sources_basename" ON "memory_index_sources" ((pg_catalog.md5(pg_catalog.regexp_replace(pg_catalog.lower(pg_catalog.normalize(pg_catalog.regexp_replace(pg_catalog.replace(pg_catalog.btrim(path), E'\\\\', '/'), '^\\./', ''), 'NFC')), '^.*/', ''))));

CREATE INDEX "idx_memory_index_sources_stem" ON "memory_index_sources" ((pg_catalog.md5(pg_catalog.regexp_replace(pg_catalog.regexp_replace(pg_catalog.lower(pg_catalog.normalize(pg_catalog.regexp_replace(pg_catalog.replace(pg_catalog.btrim(path), E'\\\\', '/'), '^\\./', ''), 'NFC')), '^.*/', ''), '^(.+)\\.[^.]*$', '\\1'))));

ALTER TABLE "acp_parent_stream_events" ADD FOREIGN KEY ("session_id") REFERENCES "session_windows" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "board_tabs" ADD FOREIGN KEY ("session_key") REFERENCES "session_nodes" ("session_key") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "board_widgets" ADD FOREIGN KEY ("session_key", "tab_id") REFERENCES "board_tabs" ("session_key", "tab_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "conversation_deliveries" ADD FOREIGN KEY ("conversation_id") REFERENCES "conversations" ("conversation_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "heartbeat_outcomes" ADD FOREIGN KEY ("session_key") REFERENCES "session_nodes" ("session_key") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "memory_index_chunk_provenance" ADD FOREIGN KEY ("chunk_id") REFERENCES "memory_index_chunks" ("id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "memory_index_chunk_recall_metadata" ADD FOREIGN KEY ("chunk_id") REFERENCES "memory_index_chunks" ("id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "session_conversations" ADD FOREIGN KEY ("conversation_id") REFERENCES "conversations" ("conversation_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "session_conversations" ADD FOREIGN KEY ("session_id") REFERENCES "session_windows" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "session_entry_snapshots" ADD FOREIGN KEY ("session_key") REFERENCES "session_nodes" ("session_key") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "session_input_completions" ADD FOREIGN KEY ("session_id") REFERENCES "session_windows" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "session_input_completions" ADD FOREIGN KEY ("session_key") REFERENCES "session_nodes" ("session_key") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "session_members" ADD FOREIGN KEY ("session_key") REFERENCES "session_nodes" ("session_key") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "session_participants" ADD FOREIGN KEY ("session_key") REFERENCES "session_nodes" ("session_key") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "session_pending_inputs" ADD FOREIGN KEY ("session_id") REFERENCES "session_windows" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "session_pending_inputs" ADD FOREIGN KEY ("session_key") REFERENCES "session_nodes" ("session_key") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "session_progress_cards" ADD FOREIGN KEY ("session_key") REFERENCES "session_nodes" ("session_key") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "session_reactions" ADD FOREIGN KEY ("session_key") REFERENCES "session_nodes" ("session_key") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "session_suggestions" ADD FOREIGN KEY ("session_key") REFERENCES "session_nodes" ("session_key") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "session_transcript_active_event_facts" ADD FOREIGN KEY ("session_id", "seq") REFERENCES "session_transcript_active_events" ("session_id", "event_seq") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "session_transcript_active_events" ADD FOREIGN KEY ("session_id", "event_seq") REFERENCES "transcript_events" ("session_id", "seq") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "session_transcript_cold_archive_chunks" ADD FOREIGN KEY ("session_id") REFERENCES "session_transcript_cold_archives" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "session_transcript_cold_archives" ADD FOREIGN KEY ("session_id") REFERENCES "session_windows" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "session_transcript_index_state" ADD FOREIGN KEY ("session_id") REFERENCES "session_windows" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "session_windows" ADD FOREIGN KEY ("primary_conversation_id") REFERENCES "conversations" ("conversation_id") ON UPDATE NO ACTION ON DELETE SET NULL NOT DEFERRABLE;

ALTER TABLE "session_windows" ADD FOREIGN KEY ("session_key") REFERENCES "session_nodes" ("session_key") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "trajectory_archive_runs" ADD FOREIGN KEY ("session_id", "tail_seq") REFERENCES "trajectory_runtime_events" ("session_id", "seq") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "trajectory_runtime_events" ADD FOREIGN KEY ("session_id") REFERENCES "session_windows" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "transcript_event_identities" ADD FOREIGN KEY ("session_id", "seq") REFERENCES "transcript_events" ("session_id", "seq") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "transcript_events" ADD FOREIGN KEY ("session_id") REFERENCES "session_windows" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "transcript_rewrite_watermarks" ADD FOREIGN KEY ("session_id") REFERENCES "session_windows" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

CREATE FUNCTION "openclaw_session_conversations_trigger"() RETURNS trigger LANGUAGE plpgsql SET search_path FROM CURRENT AS $trigger$
BEGIN
  UPDATE session_conversations SET route_context_json = NULL WHERE session_id = NEW.session_id AND conversation_id = NEW.conversation_id AND role = NEW.role;
  RETURN NULL;
END;
$trigger$;

CREATE FUNCTION "openclaw_session_entry_snapshots_trigger"() RETURNS trigger LANGUAGE plpgsql SET search_path FROM CURRENT AS $trigger$
BEGIN
  IF TG_OP = 'DELETE' THEN
    UPDATE session_nodes SET snapshot_revision = snapshot_revision + 1 WHERE session_key = OLD.session_key;
  ELSIF TG_OP = 'INSERT' THEN
    UPDATE session_nodes SET snapshot_revision = snapshot_revision + 1 WHERE session_key = NEW.session_key;
  ELSIF TG_OP = 'UPDATE' THEN
    UPDATE session_nodes SET snapshot_revision = snapshot_revision + 1 WHERE session_key IN (OLD.session_key, NEW.session_key);
  END IF;
  RETURN NULL;
END;
$trigger$;

CREATE TRIGGER "session_conversations_route_context_invalidate_after_update" AFTER UPDATE OF "role", "last_seen_at" ON "session_conversations" FOR EACH ROW WHEN (NEW.route_context_json IS NOT DISTINCT FROM OLD.route_context_json) EXECUTE FUNCTION "openclaw_session_conversations_trigger"();

CREATE TRIGGER "session_entry_snapshots_after_delete" AFTER DELETE ON "session_entry_snapshots" FOR EACH ROW EXECUTE FUNCTION "openclaw_session_entry_snapshots_trigger"();

CREATE TRIGGER "session_entry_snapshots_after_insert" AFTER INSERT ON "session_entry_snapshots" FOR EACH ROW EXECUTE FUNCTION "openclaw_session_entry_snapshots_trigger"();

CREATE TRIGGER "session_entry_snapshots_after_update" AFTER UPDATE OF "session_key", "field", "value_json" ON "session_entry_snapshots" FOR EACH ROW WHEN (NEW.session_key IS DISTINCT FROM OLD.session_key OR NEW.field IS DISTINCT FROM OLD.field OR NEW.value_json IS DISTINCT FROM OLD.value_json) EXECUTE FUNCTION "openclaw_session_entry_snapshots_trigger"();
`;return Object.defineProperty(this,"sql",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get expectedCatalog(){let requiredColumn=(e,t)=>({name:e,type:t,nullable:!1,identity:!1,default:null}),nullableColumn=(e,t)=>({name:e,type:t,nullable:!0,identity:!1,default:null}),e=u([{name:`acp_parent_stream_events`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`run_id`,`text`),requiredColumn(`seq`,`bigint`),requiredColumn(`event_json`,`text`),requiredColumn(`created_at`,`bigint`)],pk:[`session_id`,`run_id`,`seq`],unique:[],foreignKeys:[{columns:[`session_id`],target:`session_windows`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:0},{name:`agent_tool_usage`,columns:[requiredColumn(`tool_id`,`text`),requiredColumn(`score`,`double precision`),requiredColumn(`updated_at`,`bigint`)],pk:[`tool_id`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`auth_profile_state`,columns:[requiredColumn(`state_key`,`text`),requiredColumn(`state_json`,`text`),requiredColumn(`updated_at`,`bigint`)],pk:[`state_key`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`auth_profile_store`,columns:[requiredColumn(`store_key`,`text`),requiredColumn(`store_json`,`text`),requiredColumn(`updated_at`,`bigint`)],pk:[`store_key`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`board_tabs`,columns:[requiredColumn(`session_key`,`text`),requiredColumn(`tab_id`,`text`),requiredColumn(`title`,`text`),requiredColumn(`position`,`bigint`),{name:`chat_dock`,type:`text`,nullable:!1,identity:!1,default:`'right'`},requiredColumn(`created_by`,`text`),requiredColumn(`revision`,`bigint`)],pk:[`session_key`,`tab_id`],unique:[],foreignKeys:[{columns:[`session_key`],target:`session_nodes`,targetColumns:[`session_key`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:4},{name:`board_widgets`,columns:[requiredColumn(`session_key`,`text`),requiredColumn(`name`,`text`),requiredColumn(`tab_id`,`text`),nullableColumn(`title`,`text`),requiredColumn(`content_kind`,`text`),nullableColumn(`html`,`bytea`),nullableColumn(`descriptor_json`,`text`),requiredColumn(`sha256`,`text`),nullableColumn(`view_generation`,`text`),requiredColumn(`revision`,`bigint`),requiredColumn(`size_w`,`bigint`),requiredColumn(`size_h`,`bigint`),requiredColumn(`position`,`bigint`),{name:`manifest`,type:`text`,nullable:!1,identity:!1,default:`'{}'`},{name:`grant_state`,type:`text`,nullable:!1,identity:!1,default:`'none'`},nullableColumn(`granted_sha`,`text`),requiredColumn(`created_by`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`session_key`,`name`],unique:[],foreignKeys:[{columns:[`session_key`,`tab_id`],target:`board_tabs`,targetColumns:[`session_key`,`tab_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:8},{name:`cache_entries`,columns:[requiredColumn(`scope`,`text`),requiredColumn(`key`,`text`),nullableColumn(`value_json`,`text`),nullableColumn(`blob`,`bytea`),nullableColumn(`expires_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`scope`,`key`],unique:[],foreignKeys:[],indexes:5,checks:0},{name:`context_engine_turn_outbox`,columns:[{name:`enqueue_sequence`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`advancement_key`,`text`),requiredColumn(`engine_id`,`text`),nullableColumn(`owner_plugin_id`,`text`),requiredColumn(`session_id`,`text`),requiredColumn(`payload_json`,`text`),nullableColumn(`payload_state`,`text`),{name:`attempt_count`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`last_attempt_at`,`bigint`),nullableColumn(`last_error`,`text`),requiredColumn(`created_at`,`bigint`)],pk:[`enqueue_sequence`],unique:[[`advancement_key`]],foreignKeys:[],indexes:3,checks:0},{name:`conversation_deliveries`,columns:[requiredColumn(`operation_id`,`text`),requiredColumn(`operation_kind`,`text`),requiredColumn(`conversation_id`,`text`),nullableColumn(`source_session_key`,`text`),requiredColumn(`message_hash`,`text`),requiredColumn(`status`,`text`),nullableColumn(`prepared_message_id`,`text`),nullableColumn(`platform_message_id`,`text`),nullableColumn(`queue_id`,`text`),nullableColumn(`rejection_error`,`text`),nullableColumn(`reply_message_id`,`text`),nullableColumn(`reply_to_id`,`text`),nullableColumn(`reply_thread_id`,`text`),nullableColumn(`reply_text`,`text`),nullableColumn(`reply_timestamp`,`bigint`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`operation_id`],unique:[],foreignKeys:[{columns:[`conversation_id`],target:`conversations`,targetColumns:[`conversation_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:4,checks:3},{name:`conversations`,columns:[requiredColumn(`conversation_id`,`text`),requiredColumn(`channel`,`text`),requiredColumn(`account_id`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`peer_id`,`text`),requiredColumn(`delivery_target`,`text`),nullableColumn(`parent_conversation_id`,`text`),nullableColumn(`thread_id`,`text`),nullableColumn(`native_channel_id`,`text`),nullableColumn(`native_direct_user_id`,`text`),nullableColumn(`label`,`text`),nullableColumn(`metadata_json`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`conversation_id`],unique:[],foreignKeys:[],indexes:4,checks:1},{name:`heartbeat_outcomes`,columns:[requiredColumn(`session_key`,`text`),requiredColumn(`run_session_key`,`text`),requiredColumn(`outcome`,`text`),requiredColumn(`summary`,`text`),nullableColumn(`response_reason`,`text`),nullableColumn(`priority`,`text`),nullableColumn(`next_check`,`text`),nullableColumn(`task_names_json`,`text`),nullableColumn(`wake_source`,`text`),nullableColumn(`wake_reason`,`text`),requiredColumn(`occurred_at`,`bigint`),nullableColumn(`context_run_id`,`text`),nullableColumn(`context_claimed_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`session_key`],unique:[],foreignKeys:[{columns:[`session_key`],target:`session_nodes`,targetColumns:[`session_key`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`memory_embedding_cache`,columns:[requiredColumn(`provider`,`text`),requiredColumn(`model`,`text`),requiredColumn(`provider_key`,`text`),requiredColumn(`hash`,`text`),requiredColumn(`embedding`,`bytea`),nullableColumn(`dims`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`provider`,`model`,`provider_key`,`hash`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`memory_entry_origins`,columns:[requiredColumn(`entry_key`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`session_id`,`text`),nullableColumn(`session_key`,`text`),requiredColumn(`origin_class`,`text`),requiredColumn(`observed_at`,`bigint`)],pk:[`entry_key`,`agent_id`,`session_id`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`memory_index_chunk_provenance`,columns:[requiredColumn(`chunk_id`,`text`),requiredColumn(`origin_class`,`text`),requiredColumn(`session_kind`,`text`),requiredColumn(`observed_at`,`bigint`),nullableColumn(`supersedes_key`,`text`)],pk:[`chunk_id`],unique:[],foreignKeys:[{columns:[`chunk_id`],target:`memory_index_chunks`,targetColumns:[`id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`memory_index_chunk_recall_metadata`,columns:[requiredColumn(`chunk_id`,`text`),nullableColumn(`importance`,`bigint`),nullableColumn(`triggers`,`text`),nullableColumn(`project_key`,`text`)],pk:[`chunk_id`],unique:[],foreignKeys:[{columns:[`chunk_id`],target:`memory_index_chunks`,targetColumns:[`id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:1},{name:`memory_index_chunks`,columns:[{name:`chunk_rowid`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`id`,`text`),requiredColumn(`path`,`text`),{name:`source`,type:`text`,nullable:!1,identity:!1,default:`'memory'`},requiredColumn(`start_line`,`bigint`),requiredColumn(`end_line`,`bigint`),requiredColumn(`hash`,`text`),requiredColumn(`model`,`text`),requiredColumn(`text`,`text`),requiredColumn(`embedding`,`bytea`),requiredColumn(`updated_at`,`bigint`)],pk:[`chunk_rowid`],unique:[[`id`]],foreignKeys:[],indexes:4,checks:0},{name:`memory_index_meta`,columns:[requiredColumn(`key`,`text`),requiredColumn(`value`,`text`)],pk:[`key`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`memory_index_sources`,columns:[{name:`id`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`path`,`text`),{name:`source`,type:`text`,nullable:!1,identity:!1,default:`'memory'`},requiredColumn(`hash`,`text`),requiredColumn(`mtime`,`double precision`),requiredColumn(`size`,`bigint`)],pk:[`id`],unique:[[`path`,`source`]],foreignKeys:[],indexes:6,checks:0},{name:`memory_index_state`,columns:[{name:`id`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`revision`,`bigint`)],pk:[`id`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`memory_session_tombstones`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`reason`,`text`),requiredColumn(`created_at`,`bigint`)],pk:[`session_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`message_tool_run_outcomes`,columns:[{name:`id`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`run_id`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`provider`,`text`),requiredColumn(`model`,`text`),requiredColumn(`outcome`,`text`),requiredColumn(`run_status`,`text`),requiredColumn(`occurred_at`,`bigint`)],pk:[`id`],unique:[],foreignKeys:[],indexes:2,checks:2},{name:`schema_meta`,columns:[requiredColumn(`meta_key`,`text`),requiredColumn(`role`,`text`),requiredColumn(`schema_version`,`bigint`),nullableColumn(`agent_id`,`text`),nullableColumn(`app_version`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`meta_key`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`session_canonical_validation_pending`,columns:[requiredColumn(`session_key`,`text`)],pk:[`session_key`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`session_conversations`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`conversation_id`,`text`),{name:`role`,type:`text`,nullable:!1,identity:!1,default:`'primary'`},nullableColumn(`route_context_json`,`text`),requiredColumn(`first_seen_at`,`bigint`),requiredColumn(`last_seen_at`,`bigint`)],pk:[`session_id`,`conversation_id`,`role`],unique:[],foreignKeys:[{columns:[`conversation_id`],target:`conversations`,targetColumns:[`conversation_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1},{columns:[`session_id`],target:`session_windows`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:3,checks:1},{name:`session_creation_operations`,columns:[requiredColumn(`operation_digest`,`text`),requiredColumn(`request_fingerprint`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`session_id`,`text`),nullableColumn(`lifecycle_revision`,`text`),nullableColumn(`role`,`text`),requiredColumn(`scopes_json`,`text`),requiredColumn(`expires_at`,`bigint`)],pk:[`operation_digest`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`session_entry_snapshots`,columns:[requiredColumn(`session_key`,`text`),requiredColumn(`field`,`text`),requiredColumn(`value_json`,`text`)],pk:[`session_key`,`field`],unique:[],foreignKeys:[{columns:[`session_key`],target:`session_nodes`,targetColumns:[`session_key`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:1},{name:`session_goal_operations`,columns:[requiredColumn(`session_key`,`text`),requiredColumn(`operation_id`,`text`),requiredColumn(`session_id`,`text`),requiredColumn(`request_fingerprint`,`text`),requiredColumn(`result_json`,`text`),requiredColumn(`expires_at`,`bigint`)],pk:[`session_key`,`operation_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`session_input_completions`,columns:[requiredColumn(`session_key`,`text`),requiredColumn(`session_id`,`text`),requiredColumn(`idempotency_key`,`text`),requiredColumn(`run_id`,`text`),requiredColumn(`request_hash`,`text`),requiredColumn(`outcome_json`,`text`),requiredColumn(`succeeded`,`bigint`),requiredColumn(`completed_at`,`bigint`)],pk:[`session_id`,`idempotency_key`],unique:[],foreignKeys:[{columns:[`session_id`],target:`session_windows`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1},{columns:[`session_key`],target:`session_nodes`,targetColumns:[`session_key`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:1},{name:`session_key_contract`,columns:[{name:`id`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`main_key`,`text`),nullableColumn(`canonical_ready`,`text`),requiredColumn(`updated_at`,`bigint`)],pk:[`id`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`session_members`,columns:[requiredColumn(`session_key`,`text`),requiredColumn(`identity_id`,`text`),requiredColumn(`added_by`,`text`),requiredColumn(`added_at`,`bigint`),nullableColumn(`access`,`text`)],pk:[`session_key`,`identity_id`],unique:[],foreignKeys:[{columns:[`session_key`],target:`session_nodes`,targetColumns:[`session_key`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:1},{name:`session_nodes`,columns:[requiredColumn(`session_key`,`text`),requiredColumn(`current_session_id`,`text`),requiredColumn(`entry_json`,`text`),nullableColumn(`session_started_at`,`bigint`),{name:`has_optional_references`,type:`bigint`,nullable:!1,identity:!1,default:`0`},{name:`snapshot_revision`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`legacy_acp_migration_json`,`text`),{name:`entry_valid`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`updated_at`,`bigint`),nullableColumn(`status`,`text`),nullableColumn(`created_at`,`bigint`),nullableColumn(`created_via`,`text`),nullableColumn(`created_actor_type`,`text`),nullableColumn(`created_actor_id`,`text`),nullableColumn(`owner_actor_type`,`text`),nullableColumn(`owner_actor_id`,`text`),nullableColumn(`owner_assigned_by_type`,`text`),nullableColumn(`owner_assigned_by_id`,`text`),nullableColumn(`owner_assigned_at`,`bigint`),nullableColumn(`project_id`,`text`),nullableColumn(`parent_session_key`,`text`),nullableColumn(`spawned_by`,`text`),nullableColumn(`fork_source_session_key`,`text`),nullableColumn(`fork_source_session_id`,`text`),nullableColumn(`fork_source_entry_id`,`text`),nullableColumn(`label`,`text`),nullableColumn(`display_name`,`text`),nullableColumn(`category`,`text`),nullableColumn(`icon`,`text`),nullableColumn(`pinned_at`,`bigint`),nullableColumn(`archived_at`,`bigint`),nullableColumn(`last_read_at`,`bigint`),nullableColumn(`last_interaction_at`,`bigint`),nullableColumn(`last_activity_at`,`bigint`),nullableColumn(`archive_undo_marker`,`text`)],pk:[`session_key`],unique:[],foreignKeys:[],indexes:11,checks:4},{name:`session_participants`,columns:[requiredColumn(`session_key`,`text`),requiredColumn(`identity_namespace`,`text`),requiredColumn(`actor_id`,`text`),requiredColumn(`contribution_count`,`bigint`),nullableColumn(`first_prompted_at`,`bigint`),nullableColumn(`last_prompted_at`,`bigint`)],pk:[`session_key`,`identity_namespace`,`actor_id`],unique:[],foreignKeys:[{columns:[`session_key`],target:`session_nodes`,targetColumns:[`session_key`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`session_pending_inputs`,columns:[{name:`seq`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`input_id`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`session_id`,`text`),requiredColumn(`idempotency_key`,`text`),requiredColumn(`run_id`,`text`),requiredColumn(`request_hash`,`text`),requiredColumn(`message_json`,`text`),requiredColumn(`lifecycle_generation`,`text`),requiredColumn(`state`,`text`),requiredColumn(`accepted_at`,`bigint`),nullableColumn(`consumed_event_id`,`text`),nullableColumn(`end_cause`,`text`),nullableColumn(`origin_source_json`,`text`)],pk:[`seq`],unique:[[`input_id`],[`session_id`,`idempotency_key`]],foreignKeys:[{columns:[`session_id`],target:`session_windows`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1},{columns:[`session_key`],target:`session_nodes`,targetColumns:[`session_key`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:4,checks:1},{name:`session_progress_cards`,columns:[requiredColumn(`session_key`,`text`),nullableColumn(`markdown`,`text`),nullableColumn(`steps_json`,`text`),requiredColumn(`revision`,`bigint`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`session_key`],unique:[],foreignKeys:[{columns:[`session_key`],target:`session_nodes`,targetColumns:[`session_key`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`session_reactions`,columns:[requiredColumn(`session_key`,`text`),requiredColumn(`session_id`,`text`),requiredColumn(`message_id`,`text`),requiredColumn(`emoji`,`text`),requiredColumn(`identity_id`,`text`),nullableColumn(`identity_label`,`text`),requiredColumn(`created_at`,`bigint`)],pk:[`session_key`,`session_id`,`message_id`,`emoji`,`identity_id`],unique:[],foreignKeys:[{columns:[`session_key`],target:`session_nodes`,targetColumns:[`session_key`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`session_suggestions`,columns:[requiredColumn(`id`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`author_id`,`text`),nullableColumn(`author_label`,`text`),requiredColumn(`text`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`state`,`text`),nullableColumn(`dispatch_token`,`text`),nullableColumn(`dispatch_started_at`,`bigint`),nullableColumn(`dispatch_resolution`,`text`)],pk:[`id`],unique:[],foreignKeys:[{columns:[`session_key`],target:`session_nodes`,targetColumns:[`session_key`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:3,checks:3},{name:`session_transcript_active_event_facts`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`seq`,`bigint`),requiredColumn(`serialized_bytes`,`bigint`),requiredColumn(`dependency_navigation_json`,`text`)],pk:[`session_id`,`seq`],unique:[],foreignKeys:[{columns:[`session_id`,`seq`],target:`session_transcript_active_events`,targetColumns:[`session_id`,`event_seq`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:1},{name:`session_transcript_active_events`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`active_position`,`bigint`),requiredColumn(`event_seq`,`bigint`),nullableColumn(`message_position`,`bigint`),nullableColumn(`context_eligible`,`bigint`)],pk:[`session_id`,`active_position`],unique:[],foreignKeys:[{columns:[`session_id`,`event_seq`],target:`transcript_events`,targetColumns:[`session_id`,`seq`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:4,checks:2},{name:`session_transcript_archives`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`generation`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`reason`,`text`),requiredColumn(`encoding`,`text`),requiredColumn(`archive_blob`,`bytea`),requiredColumn(`archive_sha256`,`text`),requiredColumn(`archive_name`,`text`),requiredColumn(`created_at`,`bigint`),nullableColumn(`published_at`,`bigint`),{name:`publish_attempts`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`last_publish_attempt_at`,`bigint`),nullableColumn(`last_publish_error`,`text`)],pk:[`session_id`,`generation`],unique:[[`archive_name`]],foreignKeys:[],indexes:4,checks:5},{name:`session_transcript_cold_archive_chunks`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`chunk_index`,`bigint`),requiredColumn(`archive_name`,`text`),requiredColumn(`archive_sha256`,`text`),requiredColumn(`first_seq`,`bigint`),requiredColumn(`last_seq`,`bigint`),requiredColumn(`event_count`,`bigint`),requiredColumn(`raw_bytes`,`bigint`),requiredColumn(`archive_bytes`,`bigint`),nullableColumn(`archive_blob`,`bytea`)],pk:[`session_id`,`chunk_index`],unique:[[`archive_name`]],foreignKeys:[{columns:[`session_id`],target:`session_transcript_cold_archives`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:7},{name:`session_transcript_cold_archives`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`generation`,`text`),requiredColumn(`archive_name`,`text`),requiredColumn(`archive_sha256`,`text`),requiredColumn(`event_count`,`bigint`),requiredColumn(`raw_bytes`,`bigint`),requiredColumn(`archive_bytes`,`bigint`),requiredColumn(`last_seq`,`bigint`),requiredColumn(`archived_at`,`bigint`),requiredColumn(`storage`,`text`),nullableColumn(`archive_blob`,`bytea`)],pk:[`session_id`],unique:[[`archive_name`]],foreignKeys:[{columns:[`session_id`],target:`session_windows`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:7},{name:`session_transcript_fts_rows`,columns:[{name:`id`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`session_id`,`text`),nullableColumn(`message_id`,`text`)],pk:[`id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`session_transcript_index_state`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`indexed_seq`,`bigint`),nullableColumn(`leaf_event_id`,`text`),{name:`needs_rebuild`,type:`bigint`,nullable:!1,identity:!1,default:`0`},{name:`active_event_count`,type:`bigint`,nullable:!1,identity:!1,default:`0`},{name:`active_message_count`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`updated_at`,`bigint`)],pk:[`session_id`],unique:[],foreignKeys:[{columns:[`session_id`],target:`session_windows`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`session_windows`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`session_key`,`text`),nullableColumn(`previous_session_id`,`text`),nullableColumn(`reason`,`text`),{name:`session_scope`,type:`text`,nullable:!1,identity:!1,default:`'conversation'`},requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`),nullableColumn(`transcript_updated_at`,`bigint`),nullableColumn(`row_transcript_json`,`text`),nullableColumn(`row_transcript_updated_at`,`bigint`),nullableColumn(`transcript_observed_at`,`bigint`),{name:`session_entry_provenance`,type:`bigint`,nullable:!1,identity:!1,default:`0`},{name:`acp_owned`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`plugin_owner_id`,`text`),nullableColumn(`hook_external_content_source`,`text`),nullableColumn(`started_at`,`bigint`),nullableColumn(`ended_at`,`bigint`),nullableColumn(`status`,`text`),nullableColumn(`chat_type`,`text`),nullableColumn(`channel`,`text`),nullableColumn(`account_id`,`text`),nullableColumn(`primary_conversation_id`,`text`),nullableColumn(`model_provider`,`text`),nullableColumn(`model`,`text`),nullableColumn(`agent_harness_id`,`text`),nullableColumn(`parent_session_key`,`text`),nullableColumn(`spawned_by`,`text`),nullableColumn(`display_name`,`text`)],pk:[`session_id`],unique:[],foreignKeys:[{columns:[`primary_conversation_id`],target:`conversations`,targetColumns:[`conversation_id`],onUpdate:`NO ACTION`,onDelete:`SET NULL`,deferrable:!1,deferred:!1},{columns:[`session_key`],target:`session_nodes`,targetColumns:[`session_key`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:5,checks:7},{name:`standing_intents`,columns:[{name:`intent_key`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`id`,`text`),requiredColumn(`description`,`text`),requiredColumn(`trigger_keywords`,`text`),nullableColumn(`trigger_embedding`,`text`),nullableColumn(`channel_scope`,`text`),nullableColumn(`sender_scope`,`text`),nullableColumn(`creator_sender`,`text`),requiredColumn(`status`,`text`),requiredColumn(`expires_at`,`bigint`),requiredColumn(`max_fires`,`bigint`),{name:`fire_count`,type:`bigint`,nullable:!1,identity:!1,default:`0`},{name:`cooldown_seconds`,type:`bigint`,nullable:!1,identity:!1,default:`86400`},nullableColumn(`last_fired_at`,`bigint`),requiredColumn(`created_at`,`bigint`),nullableColumn(`source_session_id`,`text`)],pk:[`intent_key`],unique:[[`id`]],foreignKeys:[],indexes:4,checks:5},{name:`trajectory_archive_runs`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`run_id`,`text`),requiredColumn(`tail_seq`,`bigint`),nullableColumn(`completed_at`,`bigint`),nullableColumn(`ready_at`,`bigint`),nullableColumn(`archive_cursor`,`bigint`)],pk:[`session_id`,`run_id`],unique:[],foreignKeys:[{columns:[`session_id`,`tail_seq`],target:`trajectory_runtime_events`,targetColumns:[`session_id`,`seq`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:4,checks:0},{name:`trajectory_archive_state`,columns:[{name:`singleton`,type:`bigint`,nullable:!1,identity:!0,default:null},{name:`acknowledged_through`,type:`bigint`,nullable:!1,identity:!1,default:`0`},{name:`registered_through`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`legacy_session_id`,`text`),nullableColumn(`legacy_seq`,`bigint`),{name:`backfill_complete`,type:`bigint`,nullable:!1,identity:!1,default:`0`}],pk:[`singleton`],unique:[],foreignKeys:[],indexes:1,checks:2},{name:`trajectory_runtime_events`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`seq`,`bigint`),nullableColumn(`run_id`,`text`),requiredColumn(`event_json`,`text`),requiredColumn(`created_at`,`bigint`),nullableColumn(`event_utf8_bytes`,`bigint`),nullableColumn(`event_payload`,`bytea`),nullableColumn(`event_codec`,`text`)],pk:[`session_id`,`seq`],unique:[],foreignKeys:[{columns:[`session_id`],target:`session_windows`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:0},{name:`transcript_event_identities`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`event_id`,`text`),requiredColumn(`seq`,`bigint`),nullableColumn(`event_type`,`text`),nullableColumn(`parent_id`,`text`),nullableColumn(`message_idempotency_key`,`text`),requiredColumn(`created_at`,`bigint`)],pk:[`session_id`,`event_id`],unique:[],foreignKeys:[{columns:[`session_id`,`seq`],target:`transcript_events`,targetColumns:[`session_id`,`seq`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:4,checks:0},{name:`transcript_events`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`seq`,`bigint`),nullableColumn(`event_json`,`text`),requiredColumn(`created_at`,`bigint`),nullableColumn(`event_zstd`,`bytea`),nullableColumn(`event_utf8_bytes`,`bigint`),nullableColumn(`navigation_json`,`text`),nullableColumn(`navigation_type`,`text`),nullableColumn(`navigation_custom_type`,`text`),{name:`navigation_display`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`message_role`,`text`),nullableColumn(`navigation_last_type`,`text`),nullableColumn(`navigation_last_custom_type`,`text`),{name:`navigation_valid`,type:`bigint`,nullable:!1,identity:!1,default:`1`}],pk:[`session_id`,`seq`],unique:[],foreignKeys:[{columns:[`session_id`],target:`session_windows`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:3},{name:`transcript_rewrite_watermarks`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`generation`,`text`),requiredColumn(`updated_at`,`bigint`)],pk:[`session_id`],unique:[],foreignKeys:[{columns:[`session_id`],target:`session_windows`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0}]);return Object.defineProperty(this,"expectedCatalog",{value:e,enumerable:!0,configurable:!0,writable:!0}),e}},Oe={get sql(){let e=`-- Generated by pnpm db:postgres:gen. PostgreSQL-only derived transcript content.

CREATE TABLE "session_transcript_fts" (
  "rowid" bigint PRIMARY KEY REFERENCES "session_transcript_fts_rows" ("id") ON DELETE CASCADE,
  "text" text COLLATE "C",
  "session_id" text COLLATE "C",
  "message_id" text COLLATE "C",
  "role" text COLLATE "C",
  "timestamp" double precision
);
`;return Object.defineProperty(this,"sql",{value:e,enumerable:!0,configurable:!0,writable:!0}),e}};function agentEngineInput(){return U(`agent`)}const Q=b(void 0,48),$={id:`agent`,version:48,minReader:Q,sqlite:``,get postgres(){let e=`${De.sql}\n${Oe.sql}`;return Object.defineProperty(this,"postgres",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},postgresVectorDecoderVersion:2,postgresVectorSearchVersion:2,postgresTextSearchVersion:3,search:Ee,get postgresMigrations(){let e=createAgentPostgresMigrations($.postgres);return Object.defineProperty(this,"postgresMigrations",{value:e,enumerable:!0,configurable:!0,writable:!0}),e}};function admitAgentPostgres(e,t,n,r){if(r){if(t===void 0)throw Error(`Creating an agent database requires an agent owner`);let n=Date.now();e.exec(`INSERT INTO session_key_contract (id, main_key, updated_at) VALUES (1, 'main', 0)`),e.exec(`INSERT INTO memory_index_state (id, revision) VALUES (1, 0)`),e.prepare(`INSERT INTO schema_meta
      (meta_key, role, schema_version, agent_id, app_version, created_at, updated_at)
      VALUES ('primary', 'agent', ?, ?, ?, ?, ?)`).run(48,t,G,n,n),de(e,{agentId:t,role:`agent`,schemaVersion:48,minReader:Q})}let i=ee(e),a=K(e);if(!i||a?.schemaVersion!==i.version)throw Error(`Agent database has no current PostgreSQL schema admission`);se(a,t??a.agentId??``,n,Math.min(i.version,$.version)),y(e.anchor)}function openAgentEngineStore(e,t,n,r=!1,i,a=!1){if(t===void 0&&!r)throw Error(`Creating an agent database requires an agent owner`);let o=agentEngineInput(),inspectSqlite=()=>{let t=v(e)??m(e);return{hasEngineAnchor:t.tables.has(`openclaw_engine_anchor`),hasExistingData:[...t.tables,...t.views,...t.triggers.keys()].some(e=>e!==`openclaw_engine_anchor`&&!e.startsWith(`sqlite_`))}},s=!!(o&&inspectSqlite().hasEngineAnchor),open=()=>H({anchor:e,schema:$,input:o,existingOnly:!!(r||s),existingVersion:r===`inspect`,reusePostgresConnection:a,closeOnFailure:i,assertMigrationCurrent:ue,prepareAnchor:()=>{},openSqlite:()=>{},inspectSqlite,admitPostgres:(e,r)=>admitAgentPostgres(e,t,n,r)});return o&&!r&&!s?W(e,open):open()}function inspectOpenClawAgentDatabaseOwner(e,t){if(ve&&agentEngineInput()){let n=o(e,fe,()=>void 0);if(!t?.revalidateSchema&&n?.role===`agent`&&n.agentId)return{status:`owned`,agentId:J(n.agentId)};throw Error(`PostgreSQL agent ownership requires worker preparation before synchronous inspection; use the asynchronous agent database preparation owner.`)}let n,c;try{let o=Y.resolve(e),l=C.databases.get(o);if(!t?.revalidateSchema&&l?.db.isOpen&&!C.failures.has(o))return _(l.db,()=>z(l.db,e)),C.idleTimers.get(l.db)?.refresh(),{status:`owned`,agentId:l.agentId};if(n=agentEngineInput()?a(r(e),{timeout:s}):x(e,{readOnly:!0}),i(n,s),agentEngineInput())c=openAgentEngineStore(n,void 0,e,!0);else if(t?.revalidateSchema&&(h(n),pe(n,`openclaw_engine_anchor`)))return{status:`unreadable`};z(c??n,e);let u=K(c??n);return u?u.role!==`agent`||!u.agentId?{status:`unreadable`}:{status:`owned`,agentId:J(u.agentId)}:{status:`unowned`}}catch{return{status:`unreadable`}}finally{try{c?.close()}finally{n?.close()}}}var SessionStoreRegistryReadRequired=class extends Error{};function readSessionStoreRegistryRows(e,t,n){if(e&&`status`in e){if(e.status===`deferred`)throw new SessionStoreRegistryReadRequired(`Session target discovery requires registry rows`);let t=/* @__PURE__ */ Error(`Session target registry is unavailable`);throw n?.(t),t}return e??L({env:t})}function needsNativeOwnerCheck(e,t,n){return!!(n&&J(n)!==t&&e.endsWith(`.sqlite`)&&t!==`main`&&!he(t))}async function prepareSqliteTargetFromSessionStorePath(t,n={},r){r?.throwIfAborted();let i=e(t);if(i.agentId&&!needsNativeOwnerCheck(t,i.agentId,n.agentId))return i;let a=_e(n.env??process.env),o=F({env:a}),s={storePath:Y.resolve(t.trim()),agentId:n.agentId,defaultAgentId:n.defaultAgentId,env:a},{resolveSessionSqliteTargetInWorker:c}=await import(`./session-transcript-read-worker-runtime-DkyT-xvb.mjs`),l=await o.read(r),u=readSessionStoreRegistryRows(l.result.status===`available`?l.result.entries:l.result);return r?.throwIfAborted(),c({...s,registeredDatabases:u},r)}function resolvePersistedOwners(e,t,n,r){let i=[...new Set(t.filter(t=>n(t.path,e)).map(e=>J(e.agentId)))],a;return i.length===1?hasFilesystemEntry(e,r.onReadError):a=resolveDatabaseOwner(e,r.readCandidates,r.onReadError),{registeredOwners:i,databaseOwner:a}}function resolveDatabaseOwner(e,t,n){if(!hasFilesystemEntry(e,n))return;let r=inspectOpenClawAgentDatabaseOwner(t?ge(e,t):e);return r.status===`owned`?J(r.agentId):void 0}function hasFilesystemEntry(e,t){try{return ye(e),!0}catch(e){if(e.code===`ENOENT`)return!1;throw t?.(e),e}}function resolveCustomStoreSqlitePath(e){let n=Y.resolve(e.unsuffixedPath),r=Y.basename(n,`.sqlite`),i=Y.dirname(n),a=J(e.options.defaultAgentId??`main`),o=J(e.options.agentId??a),s=readSessionStoreRegistryRows(e.options.registeredDatabases,e.options.env,e.options.onReadError),c=e.options.isSameDatabasePath??q(),resolvePersistedOwner=t=>{let{registeredOwners:n,databaseOwner:r}=resolvePersistedOwners(t,s,c,e.options);return{effectiveOwner:n.length===1?n[0]:n.length===0?r:void 0,registeredOwners:n}},{registeredOwners:l,effectiveOwner:u}=resolvePersistedOwner(n),resolveSuffixedTarget=n=>{let a=`${r}.${n}`,o=/* @__PURE__ */ new Set;for(let e of s){if(!c(Y.dirname(e.path),i))continue;let n=t(Y.basename(e.path),a);n!==void 0&&o.add(n)}try{for(let e of be(i)){let n=t(e,a);n!==void 0&&o.add(n)}}catch(t){if(t.code!==`ENOENT`)throw e.options.onReadError?.(t),t}let candidatePathAt=e=>Y.join(i,e===1?`${a}.sqlite`:`${a}.${e}.sqlite`),l=[...o].toSorted((e,t)=>e-t);for(let e of l){let t=candidatePathAt(e);if(resolvePersistedOwner(t).effectiveOwner===n)return{owned:!0,path:t}}let u=1;for(let e of l)if(e===u)u+=1;else if(e>u)break;for(let t=u;;t+=1){let r=candidatePathAt(t),i=resolvePersistedOwner(r);if(i.effectiveOwner===n)return{owned:!0,path:r};if(i.registeredOwners.length===0&&!hasFilesystemEntry(r,e.options.onReadError))return{owned:!1,path:r}}},d=resolveSuffixedTarget(a),f=o===a?d:resolveSuffixedTarget(o),p=d.owned,m=f.owned,h=l.length===0&&!hasFilesystemEntry(n,e.options.onReadError),g=u||p||!h?void 0:a,_=u??g,v=o===u||!m&&o===g,y=u?l.length===1?`database-registry`:`database-path`:p?`registered-suffixed`:l.length>1?`ambiguous-registry`:h?`configured-default`:`occupied-unsuffixed`;return{agentId:o,path:v?n:f.path,ownerSource:y,..._?{unsuffixedOwnerAgentId:_}:{}}}function resolveSqliteTargetFromSessionStorePath(t,n={}){let r=e(t),i=n.agentId?J(n.agentId):void 0;if(i&&me(r.path,{agentId:i,env:n.env}))return{agentId:i,path:r.path};if(r.agentId){if(i&&needsNativeOwnerCheck(t,r.agentId,i)){let{registeredOwners:e}=resolvePersistedOwners(r.path,readSessionStoreRegistryRows(n.registeredDatabases,n.env,n.onReadError),n.isSameDatabasePath??q(),n);if(e.length===1&&e[0]===i&&resolveDatabaseOwner(r.path,n.readCandidates,n.onReadError)===i)return{agentId:i,path:r.path}}return r}if(r.shared){let e=readSessionStoreRegistryRows(n.registeredDatabases,n.env,n.onReadError),{registeredOwners:t,databaseOwner:i}=resolvePersistedOwners(r.path,e,n.isSameDatabasePath??q(),n),a=J(n.defaultAgentId??`main`);return{agentId:(t.length===1?t[0]:void 0)??i??a,path:r.path,shared:!0,ownerSource:t.length===1?`database-registry`:i?`database-path`:t.length>1?`ambiguous-registry`:`configured-default`}}return resolveCustomStoreSqlitePath({unsuffixedPath:r.path,options:n})}function listDurableSqliteTargetOwnersForSessionStorePath(e){let t=/* @__PURE__ */ new Set;for(let r of n(e)){let e=resolveDatabaseOwner(r);e&&t.add(e)}return[...t]}function listDurableSqliteTargetPathsForSessionStorePath(e){return n(e).filter((e,t)=>t===0||resolveDatabaseOwner(e)!==void 0)}export{readSessionStoreRegistryRows as a,prepareSqliteTargetFromSessionStorePath as i,listDurableSqliteTargetOwnersForSessionStorePath as n,resolveSqliteTargetFromSessionStorePath as o,listDurableSqliteTargetPathsForSessionStorePath as r,SessionStoreRegistryReadRequired as t};