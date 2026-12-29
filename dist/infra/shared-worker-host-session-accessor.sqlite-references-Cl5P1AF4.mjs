import{$ as e,st as t}from"./shared-worker-host-error-graph-internal-Df3yOYim.mjs";import{b as n,c as r,g as i,i as a,m as o,o as s,s as c}from"./shared-worker-host-kysely-sync-BxPqjoJp.mjs";import{n as l,r as u}from"./shared-worker-host-sql-connection-C7zLCN8f.mjs";import{d,f}from"./shared-worker-host-session-key-BXLdqc0A.mjs";import{t as p}from"./shared-worker-host-legacy-compaction-history-B-iI_TNr.mjs";import{t as m}from"./shared-worker-host-session-accessor.sqlite-scope-helpers-08zXO4yj.mjs";import{t as h}from"./shared-worker-host-session-accessor.sqlite-status-D691Mb-P.mjs";import{i as g}from"./shared-worker-host-store-maintenance-BYmXDSyx.mjs";import{toUSVString as _}from"node:util";l(),e(),c(),i();function sessionReferenceProjection(e){return n`CASE WHEN has_optional_references = 0
      AND current_session_id NOT GLOB '*[^A-Za-z0-9._:@-]*'
      AND length(CAST(current_session_id AS BLOB)) = length(CAST(printf('%s', current_session_id) AS BLOB))
      THEN '{}'
    WHEN json_valid(entry_json) THEN CASE WHEN (SELECT encoding FROM pragma_encoding) = 'UTF-8'
      AND length(CAST(entry_json AS BLOB)) = length(CAST(printf('%s', entry_json) AS BLOB))
      AND instr(entry_json, '\\u') = 0
      AND json_type(entry_json, '$.sessionId') = 'text'
      AND json_extract(entry_json, '$.sessionId') = current_session_id
      AND json_type(entry_json, '$.updatedAt') IN ('integer', 'real')
      AND json_extract(entry_json, '$.updatedAt') BETWEEN ${e??-Number.MAX_VALUE} AND ${e??Number.MAX_VALUE}
      AND NOT EXISTS (
        SELECT 1 FROM json_each(entry_json)
        WHERE key IN ('sessionId', 'updatedAt', 'previousSessionId', 'usageFamilySessionIds', 'compactionCheckpoints')
        GROUP BY key HAVING count(*) > 1
      )
    THEN json_object(
      'sessionId', json_extract(entry_json, '$.sessionId'),
      'previousSessionId', json_extract(entry_json, '$.previousSessionId'),
      'usageFamilySessionIds', json_extract(entry_json, '$.usageFamilySessionIds'),
      'compactionCheckpoints', json_extract(entry_json, '$.compactionCheckpoints')
    ) END END`.as(`reference_json`)}const v=n`CASE WHEN reference_json = '{}' THEN reference_json
    WHEN reference_json IS NOT NULL
    AND json_type(reference_json, '$.previousSessionId') IN ('text', 'null')
    AND json_type(reference_json, '$.usageFamilySessionIds') IN ('array', 'null')
    AND json_type(reference_json, '$.compactionCheckpoints') IN ('array', 'null')
    AND NOT EXISTS (
      SELECT 1 FROM json_each(reference_json, '$.usageFamilySessionIds')
      WHERE type NOT IN ('text', 'null')
    )
    AND NOT EXISTS (
      SELECT 1 FROM json_each(reference_json, '$.compactionCheckpoints')
      WHERE json_type(reference_json, '$.compactionCheckpoints') = 'array'
        AND CASE WHEN type = 'object' THEN
        json_type(value, '$.preCompaction') IS NOT 'object'
        OR json_type(value, '$.postCompaction') IS NOT 'object'
        OR coalesce(json_type(value, '$.sessionId'), 'null') NOT IN ('text', 'null')
        OR coalesce(json_type(value, '$.preCompaction.sessionId'), 'null') NOT IN ('text', 'null')
        OR coalesce(json_type(value, '$.postCompaction.sessionId'), 'null') NOT IN ('text', 'null')
        OR coalesce(json_type(value, '$.preCompaction.sessionFile'), 'null') NOT IN ('text', 'null')
        OR coalesce(json_type(value, '$.postCompaction.sessionFile'), 'null') NOT IN ('text', 'null')
        OR coalesce(json_type(value, '$.postCompaction.entryId'), 'null') NOT IN ('text', 'null')
        ELSE 1 END
    )
    AND NOT EXISTS (
      SELECT 1 FROM json_tree(reference_json)
      WHERE key IS NOT NULL GROUP BY parent, key HAVING count(*) > 1
    )
    THEN reference_json END`.as(`references`),y=n`json_tree("references")`.as(`reference`),b=n`reference.type = 'text' AND (
    reference.fullkey IN ('$.sessionId', '$.previousSessionId')
    OR reference.fullkey GLOB '$.usageFamilySessionIds[[]*[]]'
    OR reference.fullkey GLOB '$.compactionCheckpoints[[]*[]].sessionId'
    OR reference.fullkey GLOB '$.compactionCheckpoints[[]*[]].preCompaction.sessionId'
    OR reference.fullkey GLOB '$.compactionCheckpoints[[]*[]].postCompaction.sessionId'
  )`;i();function collectSessionStateIdsForEntry(e){let n=[],add=e=>{let t=e?.trim();t&&n.push(t)};add(e.sessionId),add(e.previousSessionId);for(let t of e.usageFamilySessionIds??[])add(t);for(let t of p(e))add(t.sessionId),add(t.preCompaction.sessionId),add(t.postCompaction.sessionId);return t(n)}function addRetainedWindowSessionReferences(e,t,n,i,a,s){let c=m(e.db).selectFrom(`session_windows`).innerJoin(`session_nodes`,`session_nodes.session_key`,`session_windows.session_key`).select([`session_windows.session_id`,`session_nodes.session_key`,`session_nodes.current_session_id`,`session_nodes.updated_at`,`session_nodes.pinned_at`]).$if(a!==void 0,e=>e.select(`session_nodes.entry_json`)).where(e=>e.or([e(`session_nodes.archived_at`,`is not`,null),e(`session_nodes.pinned_at`,`is not`,null)]));i&&(c=c.where(`session_windows.session_id`,`in`,o(i)));for(let i of r(e.db,c))s?.(),n.has(i.session_key)||a&&i.pinned_at===null&&i.entry_json!==void 0&&g({key:i.session_key,entry:h({...i,entry_json:i.entry_json})??void 0,preserveRecentMs:a.preserveRecentMs})||t.add(i.session_id)}function*readSessionNodeReferences(e,t,i,a=`nodes`,c,l){let d=s(e.db),f=u(e.db),p=a===`ordered`,m=a===`with-retained-windows`,g=[...t].filter(e=>_(e)===e&&!e.includes(`\0`)&&!/[\uFFFE\uFFFF]/u.test(e)),x=d.selectFrom(`session_nodes`).select([`current_session_id`,`session_key`]).$if(p,e=>e.select(`updated_at`)).$if(p&&f,e=>e.orderBy(`session_key`,`asc`)).$if(g.length>0,e=>e.where(`session_key`,`not in`,o(g)));if(i?.length&&i.length<=16&&i.every(e=>_(e)===e&&!/[\0\uFFFD-\uFFFF]/u.test(e))){if(f)x=x.where(e=>e.or([e.or(i.map(e=>n`strpos(current_session_id, ${e}) > 0`)),e(`has_optional_references`,`=`,1)]));else{let e=d.selectFrom(`session_nodes`).select(`rowid`).where(e=>e.or(i.map(e=>n`instr(current_session_id, ${e}) > 0`))).unionAll(d.selectFrom(`session_nodes`).select(`rowid`).where(e=>e(`has_optional_references`,`=`,e.lit(1))));x=x.where(`rowid`,`in`,e)}}let S=i?.length===1?i[0]:void 0,C=d.with(e=>e(`projected_nodes`).materialized(),()=>x.$if(m,e=>e.select(e=>e.or([e(`archived_at`,`is not`,null),e(`pinned_at`,`is not`,null)]).as(`retain_windows`))).select(e=>sessionReferenceProjection(p?e.ref(`updated_at`):void 0))).with(e=>e(`reference_nodes`).materialized(),e=>e.selectFrom(`projected_nodes`).selectAll().select(v)).selectFrom(`reference_nodes`).$if(S!==void 0&&/^[A-Za-z0-9._:@-]+$/u.test(S),e=>e.where(e=>e.or([e(`references`,`is`,null),e(e.fn(`instr`,[`current_session_id`,e.val(S)]),`>`,0),e(e.fn(`instr`,[`references`,e.val(S)]),`>`,0)]))).leftJoin(y,e=>e.on(b)).select([`current_session_id`,`session_key`,`reference.atom`,`reference.fullkey`]).$if(p,e=>e.select(`updated_at`)).select(n`CASE WHEN "references" IS NULL THEN (SELECT entry_json FROM session_nodes WHERE session_nodes.session_key = reference_nodes.session_key) END`.as(`entry_json`)).$if(m,e=>e.unionAll(e=>e.selectFrom(`projected_nodes`).crossJoin(`session_windows`).where(`projected_nodes.retain_windows`,`=`,1).whereRef(`session_windows.session_key`,`=`,`projected_nodes.session_key`).select([`session_windows.session_id as current_session_id`,`projected_nodes.session_key`]).select(e=>[e.val(null).as(`atom`),e.val(null).as(`fullkey`),e.val(null).as(`entry_json`)]))).$if(p,e=>e.orderBy(`session_key`,`asc`)),w=r(e.db,f||c?x.select(e=>[`entry_json`,e.val(null).as(`atom`),e.val(null).as(`fullkey`)]):C);for(let e of w)if(c?.(),!t.has(e.session_key)){if(yield{sessionKey:e.session_key,sessionId:e.current_session_id},e.entry_json!==null){let t=h({...e,entry_json:e.entry_json});if(t){l&&(t.usageFamilySessionIds=t.usageFamilySessionIds?.filter(t=>l.get(t?.trim()??``)!==e.session_key));for(let n of collectSessionStateIdsForEntry(t))yield{sessionKey:e.session_key,sessionId:n}}}else if(e.atom!==null&&e.fullkey!==null&&/^\$\.(sessionId|previousSessionId|usageFamilySessionIds\[\d+\]|compactionCheckpoints\[\d+\]\.(sessionId|(?:preCompaction|postCompaction)\.sessionId))$/u.test(e.fullkey)){let t=e.atom.trim();t&&!(e.fullkey.startsWith(`$.usageFamilySessionIds[`)&&l?.get(t)===e.session_key)&&(yield{sessionKey:e.session_key,sessionId:t})}}}function readReferencedSessionIds(e,t=/* @__PURE__ */ new Set,n,i,a){if(n?.length===0)return/* @__PURE__ */ new Set;let s=/* @__PURE__ */ new Set,c=n?new Set(n):void 0,l=i?/* @__PURE__ */ new Map:void 0;if(l){let t=m(e.db).selectFrom(`session_windows`).select([`session_id`,`session_key`]).where(e=>e.not(e.exists(e.selectFrom(`session_transcript_cold_archives`).select(`session_id`).whereRef(`session_transcript_cold_archives.session_id`,`=`,`session_windows.session_id`))));n&&(t=t.where(`session_id`,`in`,o(n)));for(let n of r(e.db,t))a?.(),n.session_key&&f(n.session_key)&&!d(n.session_key)&&l.set(n.session_id,n.session_key)}let p=!c&&!i&&!a&&!u(e.db);for(let{sessionId:r}of readSessionNodeReferences(e,t,n,p?`with-retained-windows`:`nodes`,a,l))(!c||c.has(r))&&s.add(r);return p?s:(addRetainedWindowSessionReferences(e,s,t,n,i,a),n?new Set(n.filter(e=>s.has(e))):s)}function readSessionGenerationIdsForKeys(e,t,n={}){let r=[...t].map(e=>n.exactStoredKeys?e:e.trim());if(r.length===0)return[];let i=m(e.db);return a(e.db,i.selectFrom(`session_windows`).select(`session_id`).where(`session_key`,`in`,o(r))).rows.map(e=>e.session_id)}export{readReferencedSessionIds as n,readSessionGenerationIdsForKeys as r,collectSessionStateIdsForEntry as t};