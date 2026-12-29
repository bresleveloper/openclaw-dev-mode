import{n as e}from"./worker-chunk-Du4wjDfF.mjs";import{c as t,r as n}from"./worker-chunk-By-sDFwO.mjs";import{n as r,r as i}from"./worker-chunk-CcSk6KWb.mjs";import{f as a,h as o,m as s}from"./worker-chunk-B5Chydrn.mjs";import{c,i as l,m as u,o as d,s as f,v as p,y as m}from"./worker-chunk-B0T3GYqf.mjs";import{n as h,t as g}from"./worker-chunk-DWPKc05l.mjs";import{a as _,i as v}from"./worker-chunk-B5mF6aAQ.mjs";import{n as y,t as b}from"./worker-chunk-DMuHUEXV.mjs";import{n as x,t as S}from"./worker-chunk-DYnjnz8Q.mjs";import{toUSVString as C}from"node:util";function sessionReferenceProjection(e){return m`CASE WHEN has_optional_references = 0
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
    ) END END`.as(`reference_json`)}var w,T,E;function init_session_accessor_sqlite_reference_projection(){return(init_session_accessor_sqlite_reference_projection=e((()=>{p(),w=m`CASE WHEN reference_json = '{}' THEN reference_json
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
    THEN reference_json END`.as(`references`),T=m`json_tree("references")`.as(`reference`),E=m`reference.type = 'text' AND (
    reference.fullkey IN ('$.sessionId', '$.previousSessionId')
    OR reference.fullkey GLOB '$.usageFamilySessionIds[[]*[]]'
    OR reference.fullkey GLOB '$.compactionCheckpoints[[]*[]].sessionId'
    OR reference.fullkey GLOB '$.compactionCheckpoints[[]*[]].preCompaction.sessionId'
    OR reference.fullkey GLOB '$.compactionCheckpoints[[]*[]].postCompaction.sessionId'
  )`})))()}function collectSessionStateIdsForEntry(e){let n=[],add=e=>{let t=e?.trim();t&&n.push(t)};add(e.sessionId),add(e.previousSessionId);for(let t of e.usageFamilySessionIds??[])add(t);for(let t of x(e))add(t.sessionId),add(t.preCompaction.sessionId),add(t.postCompaction.sessionId);return t(n)}function addRetainedWindowSessionReferences(e,t,n,r,i,a){let o=b(e.db).selectFrom(`session_windows`).innerJoin(`session_nodes`,`session_nodes.session_key`,`session_windows.session_key`).select([`session_windows.session_id`,`session_nodes.session_key`,`session_nodes.current_session_id`,`session_nodes.updated_at`,`session_nodes.pinned_at`]).$if(i!==void 0,e=>e.select(`session_nodes.entry_json`)).where(e=>e.or([e(`session_nodes.archived_at`,`is not`,null),e(`session_nodes.pinned_at`,`is not`,null)]));r&&(o=o.where(`session_windows.session_id`,`in`,u(r)));for(let r of c(e.db,o))a?.(),n.has(r.session_key)||i&&r.pinned_at===null&&r.entry_json!==void 0&&_({key:r.session_key,entry:h({...r,entry_json:r.entry_json})??void 0,preserveRecentMs:i.preserveRecentMs})||t.add(r.session_id)}function*readSessionNodeReferences(e,t,n,r=`nodes`,a,o){let s=d(e.db),l=i(e.db),f=r===`ordered`,p=r===`with-retained-windows`,g=[...t].filter(e=>C(e)===e&&!e.includes(`\0`)&&!/[\uFFFE\uFFFF]/u.test(e)),_=s.selectFrom(`session_nodes`).select([`current_session_id`,`session_key`]).$if(f,e=>e.select(`updated_at`)).$if(f&&l,e=>e.orderBy(`session_key`,`asc`)).$if(g.length>0,e=>e.where(`session_key`,`not in`,u(g)));if(n?.length&&n.length<=16&&n.every(e=>C(e)===e&&!/[\0\uFFFD-\uFFFF]/u.test(e))){if(l)_=_.where(e=>e.or([e.or(n.map(e=>m`strpos(current_session_id, ${e}) > 0`)),e(`has_optional_references`,`=`,1)]));else{let e=s.selectFrom(`session_nodes`).select(`rowid`).where(e=>e.or(n.map(e=>m`instr(current_session_id, ${e}) > 0`))).unionAll(s.selectFrom(`session_nodes`).select(`rowid`).where(e=>e(`has_optional_references`,`=`,e.lit(1))));_=_.where(`rowid`,`in`,e)}}let v=n?.length===1?n[0]:void 0,y=s.with(e=>e(`projected_nodes`).materialized(),()=>_.$if(p,e=>e.select(e=>e.or([e(`archived_at`,`is not`,null),e(`pinned_at`,`is not`,null)]).as(`retain_windows`))).select(e=>sessionReferenceProjection(f?e.ref(`updated_at`):void 0))).with(e=>e(`reference_nodes`).materialized(),e=>e.selectFrom(`projected_nodes`).selectAll().select(w)).selectFrom(`reference_nodes`).$if(v!==void 0&&/^[A-Za-z0-9._:@-]+$/u.test(v),e=>e.where(e=>e.or([e(`references`,`is`,null),e(e.fn(`instr`,[`current_session_id`,e.val(v)]),`>`,0),e(e.fn(`instr`,[`references`,e.val(v)]),`>`,0)]))).leftJoin(T,e=>e.on(E)).select([`current_session_id`,`session_key`,`reference.atom`,`reference.fullkey`]).$if(f,e=>e.select(`updated_at`)).select(m`CASE WHEN "references" IS NULL THEN (SELECT entry_json FROM session_nodes WHERE session_nodes.session_key = reference_nodes.session_key) END`.as(`entry_json`)).$if(p,e=>e.unionAll(e=>e.selectFrom(`projected_nodes`).crossJoin(`session_windows`).where(`projected_nodes.retain_windows`,`=`,1).whereRef(`session_windows.session_key`,`=`,`projected_nodes.session_key`).select([`session_windows.session_id as current_session_id`,`projected_nodes.session_key`]).select(e=>[e.val(null).as(`atom`),e.val(null).as(`fullkey`),e.val(null).as(`entry_json`)]))).$if(f,e=>e.orderBy(`session_key`,`asc`)),b=c(e.db,l||a?_.select(e=>[`entry_json`,e.val(null).as(`atom`),e.val(null).as(`fullkey`)]):y);for(let e of b)if(a?.(),!t.has(e.session_key)){if(yield{sessionKey:e.session_key,sessionId:e.current_session_id},e.entry_json!==null){let t=h({...e,entry_json:e.entry_json});if(t){o&&(t.usageFamilySessionIds=t.usageFamilySessionIds?.filter(t=>o.get(t?.trim()??``)!==e.session_key));for(let n of collectSessionStateIdsForEntry(t))yield{sessionKey:e.session_key,sessionId:n}}}else if(e.atom!==null&&e.fullkey!==null&&/^\$\.(sessionId|previousSessionId|usageFamilySessionIds\[\d+\]|compactionCheckpoints\[\d+\]\.(sessionId|(?:preCompaction|postCompaction)\.sessionId))$/u.test(e.fullkey)){let t=e.atom.trim();t&&!(e.fullkey.startsWith(`$.usageFamilySessionIds[`)&&o?.get(t)===e.session_key)&&(yield{sessionKey:e.session_key,sessionId:t})}}}function readReferencedSessionIds(e,t=/* @__PURE__ */ new Set,n,r,a){if(n?.length===0)return/* @__PURE__ */ new Set;let l=/* @__PURE__ */ new Set,d=n?new Set(n):void 0,f=r?/* @__PURE__ */ new Map:void 0;if(f){let t=b(e.db).selectFrom(`session_windows`).select([`session_id`,`session_key`]).where(e=>e.not(e.exists(e.selectFrom(`session_transcript_cold_archives`).select(`session_id`).whereRef(`session_transcript_cold_archives.session_id`,`=`,`session_windows.session_id`))));n&&(t=t.where(`session_id`,`in`,u(n)));for(let n of c(e.db,t))a?.(),n.session_key&&o(n.session_key)&&!s(n.session_key)&&f.set(n.session_id,n.session_key)}let p=!d&&!r&&!a&&!i(e.db);for(let{sessionId:r}of readSessionNodeReferences(e,t,n,p?`with-retained-windows`:`nodes`,a,f))(!d||d.has(r))&&l.add(r);return p?l:(addRetainedWindowSessionReferences(e,l,t,n,r,a),n?new Set(n.filter(e=>l.has(e))):l)}function readSessionGenerationIdsForKeys(e,t,n={}){let r=[...t].map(e=>n.exactStoredKeys?e:e.trim());if(r.length===0)return[];let i=b(e.db);return l(e.db,i.selectFrom(`session_windows`).select(`session_id`).where(`session_key`,`in`,u(r))).rows.map(e=>e.session_id)}function init_session_accessor_sqlite_references(){return(init_session_accessor_sqlite_references=e((()=>{n(),p(),f(),r(),a(),S(),init_session_accessor_sqlite_reference_projection(),y(),g(),v()})))()}export{readSessionGenerationIdsForKeys as i,init_session_accessor_sqlite_references as n,readReferencedSessionIds as r,collectSessionStateIdsForEntry as t};