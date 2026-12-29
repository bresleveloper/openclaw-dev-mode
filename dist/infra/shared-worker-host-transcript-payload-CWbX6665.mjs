import{b as e,d as t,g as n,n as r,o as i,s as a}from"./shared-worker-host-kysely-sync-BxPqjoJp.mjs";import{C as o,S as s,T as c,a as l,b as u,c as d,g as f,h as p,p as m,t as h,v as g,w as _,x as v}from"./shared-worker-host-json-values-8HPCBY5L.mjs";import{F as y,Kt as b,L as ee,f as x,g as te}from"./shared-worker-host-artifact-preserving-state-reads-DBP3rzz8.mjs";import{n as S,r as C}from"./shared-worker-host-sql-connection-C7zLCN8f.mjs";import{t as w}from"./shared-worker-host-zstd-codec-Bwg8OR0e.mjs";import{l as T,n as ne,o as E,r as re,s as D}from"./shared-worker-host-session-entry-codec-BghJPCB_.mjs";import{n as O,s as ie,t as k}from"./shared-worker-host-tool-result-pairing-BNm9FCTR.mjs";import{f as A}from"./shared-worker-host-node-sqlite-D6F6a5UT.mjs";import{F as j,L as M,R as N}from"./shared-worker-host-runtime-process-manifest-B09PA21x.mjs";import{i as P}from"./shared-worker-host-immutable-data-QDd7CjnY.mjs";import{n as F,r as ae}from"./shared-worker-host-transcript-payload-ownership-do779lHV.mjs";import{S as I,T as oe,a as se,c as ce,i as L,m as R,t as z,u as B,v as V,w as H}from"./shared-worker-host-zod-DTuuX_uh.mjs";import{r as U}from"./shared-worker-host-transcript-events-pkKqW5Bv.mjs";import"./shared-worker-host-transcript-payload-read-Dp0Sddxa.mjs";b(),S(),ee(),te(),n(),a(),o(),h(),M();const W=[`upstreamUserText`],le=P(e=>{let t=j(e.details);if(t?.openclawSyntheticMissingToolResult===!0&&Object.keys(t).length===1)return e;let n=F(e),r={...e};if(t?.openclawSyntheticMissingToolResult===!0){let e={[O]:!0};r.details=n?Object.freeze(e):e}else delete r.details;return n&&ae(Object.freeze(r)),r});function stripToolResultDetails(e){let t=!1,n=e.map(e=>{let n=j(e);if(n?.role!==`toolResult`||!(`details`in n))return e;let r=le(n);return t||=r!==n,r});return t?n:e}function projectModelContextMessages(e,t){let n=[];for(let r of stripToolResultDetails(e)){let e=j(r),i=j(e?.__openclaw);if(!i||!W.some(e=>e in i)){n.push(r);continue}let a={...i};for(let e of W)delete a[e];t?.(a),n.push({...e,__openclaw:a})}return n}function isRetiredCompactionReplay(e){let t=e&&typeof e==`object`?Reflect.get(e,`type`):void 0;return t===`anthropic-compaction`||t===`openai-responses-compaction`||t===`openai-responses-retained-compaction`}function projectSessionModelContextEntry(e,{entry:t,omitCheckpoint:n,toolResultOmission:r}){let i={...e,parentId:t.parentId,...t.type===`compaction`||t.type===`reset`?{firstKeptEntryId:t.firstKeptEntryId}:{}};if(i.type!==`message`)return i;let[a]=projectModelContextMessages([i.message]),o={...i,message:a};return n&&o.message.role===`assistant`&&(o.message={...o.message},delete o.message.providerReplay),r!==void 0&&o.message.role===`toolResult`&&(o.message={...o.message,content:[{type:`text`,text:r}]}),o}M();const G=[`type`,`id`,`parentId`,`targetId`,`appendParentId`,`appendMode`],K=[...G,`timestamp`,`version`,`cwd`,`firstKeptEntryId`,`reason`,`tokensBefore`,`thinkingLevel`,`provider`,`modelId`,`fromId`,`customType`,`display`,`excludeFromContext`,`label`,`name`],q=[`role`,`provider`,`model`,`timestamp`,`excludeFromContext`,`openclawModelPlacement`,`toolCallId`,`toolUseId`,`tool_call_id`,`tool_use_id`,`callId`,`call_id`,`toolName`,`isError`,`stopReason`,`customType`,`display`];function pickNavigation(e,t){return Object.fromEntries(t.filter(t=>Object.hasOwn(e,t)).map(t=>[t,e[t]]))}function projectSessionModelContextNavigation(e){let t={...pickNavigation({...e},K),type:e.type,id:e.id,parentId:e.parentId,timestamp:e.timestamp};if(e.type===`message`){let n=e.message,r={...n},i=`content`in n&&Array.isArray(n.content)?n.content.flatMap(e=>N(e)&&[`toolCall`,`toolUse`,`functionCall`].includes(e.type)?[pickNavigation(e,[`type`,`id`,`name`])]:[]):[],a=N(r.details)?r.details:{},o=r.customType===`openclaw.system-update`&&(a.kind===`prompt-update`||a.kind===`runtime-context`)?a.kind:void 0;t.message={...pickNavigation(r,q),content:i,command:``,output:``,providerReplay:{type:N(r.providerReplay)?r.providerReplay.type:null},details:{[O]:ie({isError:r.isError,details:r.details,content:r.content}),...o?{kind:o}:{}}}}else e.type===`compaction`||e.type===`branch_summary`?t.summary=``:e.type===`custom_message`?(t.content=[],e.customType===`openclaw.system-update`&&N(e.details)&&(e.details.kind===`prompt-update`||e.details.kind===`runtime-context`)&&(t.details={kind:e.details.kind})):e.type===`custom`&&e.customType===`openclaw.system-prompt`?t.data={restart:N(e.data)&&e.data.restart===!0}:e.type===`custom`&&e.customType===`openclaw.background-result-placement`&&(t.data=N(e.data)?pickNavigation(e.data,[`afterEntryId`,`resultEntryIds`]):e.data);return t}const J=/* @__PURE__ */ new WeakSet;function projectModelContextJson(e,t,n=!1,r){let i=JSON.parse(e);return JSON.stringify(t?projectSessionModelContextNavigation(i):projectSessionModelContextEntry(i,{entry:i,omitCheckpoint:n,toolResultOmission:r}))}function projectDeepModelContextSql(t,n,r,a=e.lit(0),o=e.lit(null)){let s=`openclaw_deep_model_context`;return J.has(t)||(t.function(s,{deterministic:!0,directOnly:!0},(e,t,n,r)=>{if(typeof e!=`string`)throw TypeError(`Deep transcript projection requires canonical JSON text`);return projectModelContextJson(e,t===1,n===1,typeof r==`string`?r:void 0)}),J.add(t)),i(t).fn(s,[n,e.lit(+!!r),a,o])}function projectModelContextEventSql(t,n,r,i,a=p(t,n,e.lit(`$.message.role`)),o=s(t,n)){if(C(t)){let t=postgresModelEventSql(n,a),o=i?e`CASE WHEN ${i} IS NOT NULL AND ${a} = 'toolResult'
          THEN jsonb_set(${t}, '{message,content}', jsonb_build_array(jsonb_build_object('type', 'text', 'text', ${i}::text)))
          ELSE ${t} END`:t;return e`(CASE WHEN ${r} = 1
      THEN ${o} #- '{message,providerReplay}' ELSE ${o} END)::text`}let c=W.map(e=>`$.message.__openclaw.${e}`),d=g(t,n,c.map(t=>e.val(t))),f=e`CASE WHEN ${a} = 'toolResult'
    THEN ${g(t,d,[e.lit(`$.message.details`)])} ELSE ${d} END`,h=i?e`CASE WHEN ${i} IS NOT NULL AND ${a} = 'toolResult'
      THEN ${u(t,f,e.lit(`$.message.content`),l(t,[m(t,{type:e.lit(`text`),text:i})]),!0)} ELSE ${f} END`:f;return e`CASE WHEN NOT ${o} THEN ${projectDeepModelContextSql(t,n,!1,r,i)}
    WHEN ${r} = 1
    THEN ${g(t,h,[e.lit(`$.message.providerReplay`)])} ELSE ${h} END`}function contentPropertySql(t,n){return e`CASE WHEN typeof(key) = 'integer' AND key < 8
    THEN json_extract(${t}, fullkey || ${`.${n}`})
    ELSE json_extract(value, ${`$.${n}`}) END`}function jsonMemberValue(t){let n=e.ref(`${t}.type`),r=e.ref(`${t}.value`);return e`CASE ${n}
    WHEN 'object' THEN json(${r})
    WHEN 'array' THEN json(${r})
    WHEN 'true' THEN json('true') WHEN 'false' THEN json('false')
    ELSE ${r} END`}function projectTranscriptPayloadNavigationSql(t,n){if(C(t))return e`(
      SELECT coalesce(json_object_agg(root_member.key, CASE
        WHEN root_member.key = 'message' AND json_typeof(root_member.value) = 'object' THEN (
          SELECT coalesce(json_object_agg(message_member.key, CASE
            WHEN message_member.key = '__openclaw' AND json_typeof(message_member.value) = 'object' THEN (
              SELECT coalesce(json_object_agg(internal.key, internal.value), '{}'::json)
              FROM json_each(message_member.value) AS internal
              WHERE internal.key IN ('runId', 'steerTargetRunId', 'contextFreeCommand'))
            ELSE message_member.value END), '{}'::json)
          FROM json_each(root_member.value) AS message_member
          WHERE message_member.key IN ('role', 'idempotencyKey', 'provenance', 'excludeFromContext', '__openclaw'))
        ELSE root_member.value END), '{}'::json)::text
      FROM json_each(${n}::json) AS root_member
      WHERE root_member.key IN (${e.join([...K,`message`])}))`;let r=e.ref(`message_member.value`),i=f(t,r,[`runId`,`steerTargetRunId`,`contextFreeCommand`]),a=e`(SELECT json_group_object(message_member.key,
    CASE WHEN message_member.key = '__openclaw' AND message_member.type = 'object'
      THEN json(${i}) ELSE ${jsonMemberValue(`message_member`)} END)
    FROM json_each(root_member.value) AS message_member
    WHERE message_member.key IN ('role', 'idempotencyKey', 'provenance', 'excludeFromContext', '__openclaw'))`;return e`(SELECT json_group_object(root_member.key,
    CASE WHEN root_member.key = 'message' AND root_member.type = 'object'
      THEN json(${a}) ELSE ${jsonMemberValue(`root_member`)} END)
    FROM json_each(${n}) AS root_member
    WHERE root_member.key IN (${e.join([...K,`message`])}))`}function projectTranscriptNavigationSql(t,n){return e`CASE WHEN ${d(t,n)}
    THEN ${f(t,n,G)} ELSE ${n} END`}function projectResetBoundaryNavigationSql(t,n){let r=f(t,n,[...G,`timestamp`,`firstKeptEntryId`,`customType`,`display`]);return e`CASE WHEN ${d(t,n)} THEN
    CASE WHEN ${v(t,n)} = 'object' THEN
      ${u(t,r,e.lit(`$.message`),m(t,{role:p(t,n,e.lit(`$.message.role`))}),!0)}
    ELSE ${n} END
    ELSE ${n} END`}function systemUpdateKindSql(t,n){return e`CASE
    WHEN ${p(t,n,e.lit(`$.customType`))} = 'openclaw.system-update'
      AND ${p(t,n,e.lit(`$.details.kind`))} IN ('prompt-update', 'runtime-context')
    THEN ${p(t,n,e.lit(`$.details.kind`))} ELSE NULL END`}function projectModelContextNavigationSql(t,n,r,a=s(t,n)){if(C(t)){let i=e.ref(`nav_parts.event`),a=e.ref(`nav_parts.message`),o=e.ref(`nav_parts.content`),s=r??e`${i} ->> 'type'`,c=d(t,n);return e`CASE WHEN ${c} THEN (
      WITH nav_input AS MATERIALIZED (SELECT (CASE WHEN ${c} THEN ${n} END)::jsonb AS event),
      nav_parts AS MATERIALIZED (SELECT event, event -> 'message' AS message,
        event #> '{message,content}' AS content FROM nav_input)
      SELECT ${postgresModelNavigationSql(i,a,o,s)}::text FROM nav_parts)
      ELSE ${n} END`}let o=r??p(t,n,e.lit(`$.type`)),c=f(t,n,K),l=A()?e`jsonb_extract(${n}, '$.message')`:e`json_extract(${n}, '$.message')`,m=f(t,l,q),h=systemUpdateKindSql(t,l),g=systemUpdateKindSql(t,n),_=e`json_set(${c}, '$.content', json('[]'))`,v=e`(SELECT json_group_array(json_object(
    'type', ${contentPropertySql(n,`type`)}, 'id', ${contentPropertySql(n,`id`)},
    'name', ${contentPropertySql(n,`name`)}))
    FROM json_each(${n}, '$.message.content') WHERE type = 'object'
    AND ${contentPropertySql(n,`type`)} IN ('toolCall', 'toolUse', 'functionCall'))`,y=e`COALESCE(json_extract(${n}, ${`$.message.details.${O}`}), 0) = 1 OR EXISTS (
    SELECT 1 FROM json_each(${n}, '$.message.content') WHERE type = 'object'
    AND ${contentPropertySql(n,`type`)} = 'text' AND ${contentPropertySql(n,`text`)} = ${k})`,b=e`CASE ${o}
    WHEN 'message' THEN json_set(${c}, '$.message', json_set(${m},
      '$.content', json(${v}), '$.command', '', '$.output', '',
      '$.providerReplay', json_object('type', json_extract(${n}, '$.message.providerReplay.type')),
      '$.details', json_patch(json_object(${O}, json(CASE WHEN (${y}) THEN 'true' ELSE 'false' END)),
        CASE WHEN ${h} IS NULL THEN json('{}') ELSE json_object('kind', ${h}) END)))
    WHEN 'custom_message' THEN CASE WHEN ${g} IS NULL THEN ${_}
      ELSE json_set(${_}, '$.details', json_object('kind', ${g})) END
    WHEN 'custom' THEN CASE WHEN ${p(t,n,e.lit(`$.customType`))} = 'openclaw.system-prompt'
      THEN json_set(${c}, '$.data', json_object('restart', json(CASE
        WHEN json_type(${n}, '$.data.restart') = 'true' THEN 'true' ELSE 'false' END)))
      WHEN ${p(t,n,e.lit(`$.customType`))} = ${T}
      THEN ${u(t,c,e.lit(`$.data`),i(t).fn(`json`,[f(t,p(t,n,e.lit(`$.data`)),[`afterEntryId`,`resultEntryIds`])]),!0)}
      ELSE ${c} END
    WHEN 'compaction' THEN json_set(${c}, '$.summary', '')
    WHEN 'branch_summary' THEN json_set(${c}, '$.summary', '')
    ELSE ${c} END`;return e`CASE WHEN ${a} THEN ${b}
    ELSE ${projectDeepModelContextSql(t,n,!0)} END`}function projectPostgresModelContextRowsSql(t){let n=e.ref(`context_projected.event`),r=e.ref(`context_projected.message`),i=e.ref(`context_projected.content`),a=e`${n} ->> 'type'`,o=e`(strpos(event_json, ${`\\u`}) = 0
    OR pg_input_is_valid(event_json, 'jsonb'))`,s=postgresModelEventSql(e.ref(`context_parts.event`),e`context_parts.message ->> 'role'`);return e`(
    WITH context_input AS MATERIALIZED (
      SELECT seq, CASE WHEN navigation_json IS NULL AND ${o} THEN event_json::jsonb END AS event,
        CASE WHEN navigation_json IS NULL AND NOT ${o} THEN event_json END AS exceptional_json,
        navigation_json::jsonb AS metadata FROM (${t}) AS selected
    ), context_parts AS MATERIALIZED (
      SELECT *, event -> 'message' AS message, event #> '{message,content}' AS content FROM context_input
    ), context_projected AS MATERIALIZED (
      SELECT *, ${s} AS model FROM context_parts
    ) SELECT seq,
      CASE WHEN metadata IS NULL THEN ${postgresModelNavigationSql(n,r,i,a)}::text
        ELSE (metadata -> 'model')::text END AS navigation_json,
      CASE WHEN metadata IS NULL THEN octet_length(model::text)
        ELSE (metadata ->> 'modelBytes')::double precision END AS model_bytes,
      CASE WHEN metadata IS NULL THEN octet_length((model #- '{message,providerReplay}')::text)
        ELSE (metadata ->> 'modelWithoutCheckpointBytes')::double precision END AS retained_bytes,
      exceptional_json
    FROM context_projected ORDER BY seq
  )`}function postgresModelEventSql(t,n){let r=t;for(let t of W)r=e`(${r}::jsonb #- ${e.lit(`{message,__openclaw,${t}}`)}::text[])`;return e`CASE WHEN ${n} = 'toolResult'
    THEN ${r} #- '{message,details}' ELSE ${r} END`}function postgresNavigationObjectSql(t,n){return e`(
    SELECT coalesce(jsonb_object_agg(key, value), '{}'::jsonb)
    FROM jsonb_each(CASE WHEN jsonb_typeof(${t}) = 'object' THEN ${t} ELSE '{}'::jsonb END)
    WHERE key IN (${e.join(n.map(t=>e.lit(t)))})
  )`}function postgresModelNavigationSql(t,n,r,i){let a=postgresNavigationObjectSql(t,K),o=postgresNavigationObjectSql(n,q),s=e`jsonb_array_elements(
    CASE WHEN jsonb_typeof(${r}) = 'array' THEN ${r} ELSE '[]'::jsonb END)`,c=e`(
    SELECT coalesce(jsonb_agg(jsonb_build_object('type', value ->> 'type', 'id', value ->> 'id', 'name', value ->> 'name')), '[]'::jsonb)
    FROM ${s} WHERE jsonb_typeof(value) = 'object' AND value ->> 'type' IN ('toolCall', 'toolUse', 'functionCall'))`,l=e`coalesce((${n} #> ${e.lit(`{details,${O}}`)}::text[])::text, 'false') IN ('true', '1') OR EXISTS (
    SELECT 1 FROM ${s} WHERE value ->> 'type' = 'text' AND value ->> 'text' = ${k})`,u=e`CASE WHEN ${n} ->> 'customType' = 'openclaw.system-update'
    AND ${n} #>> '{details,kind}' IN ('prompt-update', 'runtime-context') THEN ${n} #>> '{details,kind}' END`,d=e`CASE WHEN ${t} ->> 'customType' = 'openclaw.system-update'
    AND ${t} #>> '{details,kind}' IN ('prompt-update', 'runtime-context') THEN ${t} #>> '{details,kind}' END`;return e`CASE ${i}
    WHEN 'message' THEN ${a} || jsonb_build_object('message', ${o} || jsonb_build_object(
      'content', ${c}, 'command', '', 'output', '',
      'providerReplay', jsonb_build_object('type', ${n} #>> '{providerReplay,type}'),
      'details', jsonb_build_object(${e.lit(O)}, (${l})) ||
        CASE WHEN ${u} IS NULL THEN '{}'::jsonb ELSE jsonb_build_object('kind', ${u}) END))
    WHEN 'custom_message' THEN ${a} || jsonb_build_object('content', '[]'::jsonb) ||
      CASE WHEN ${d} IS NULL THEN '{}'::jsonb ELSE jsonb_build_object('details', jsonb_build_object('kind', ${d})) END
    WHEN 'custom' THEN CASE WHEN ${t} ->> 'customType' = 'openclaw.system-prompt'
      THEN ${a} || jsonb_build_object('data', jsonb_build_object('restart', coalesce((${t} #> '{data,restart}')::text, 'false') = 'true'))
      WHEN ${t} ->> 'customType' = ${T}
      THEN ${a} || jsonb_build_object('data', ${postgresNavigationObjectSql(e`${t} -> 'data'`,[`afterEntryId`,`resultEntryIds`])})
      ELSE ${a} END
    WHEN 'compaction' THEN ${a} || jsonb_build_object('summary', '')
    WHEN 'branch_summary' THEN ${a} || jsonb_build_object('summary', '')
    ELSE ${a} END`}M(),z();const Y={id:I().min(1),parentId:H([I(),se()]).optional(),timestamp:I().optional(),appendMode:oe().optional()},ue=V({kind:R(`canonical`),hasParentId:ce(),entry:B(`type`,[V({...Y,type:R(`message`),assistantResponseId:I().optional(),assistantRunId:I().optional()}),V({...Y,type:R(`custom_message`),customType:I().min(1)}),V({...Y,type:R(`label`),targetId:I().min(1),label:I().optional()}),V({...Y,type:L([`thinking_level_change`,`model_change`,`compaction`,`reset`,`branch_summary`,`custom`,`session_info`])})])}).refine(({entry:e,hasParentId:t})=>t===(e.parentId!==void 0));function projectSessionTranscriptReportFacts(e){let{entry:t,recognized:n}=ne(e,3);if(!n||t.type===`session`){let t=E(e);if(t)return{kind:`leaf`,entry:t};let n=D(e);return n?{kind:`link`,...n}:{kind:`ignored`}}let r={id:t.id,parentId:t.parentId,timestamp:t.timestamp,appendMode:t.appendMode},i=Object.hasOwn(t,`parentId`);return t.type===`label`?{kind:`canonical`,hasParentId:i,entry:{...r,type:t.type,targetId:t.targetId,label:t.label}}:t.type===`custom_message`?{kind:`canonical`,hasParentId:i,entry:{...r,type:t.type,customType:t.customType}}:t.type===`message`?{kind:`canonical`,hasParentId:i,entry:{...r,type:t.type,...t.message.role===`assistant`?{assistantRunId:U(t.message),...typeof t.message.responseId==`string`?{assistantResponseId:t.message.responseId}:{}}:{}}}:{kind:`canonical`,hasParentId:i,entry:{...r,type:t.type}}}function decodeSessionTranscriptReportFacts(e){if(N(e))switch(e.kind){case`canonical`:{let t=ue.safeParse(e);return t.success?t.data:void 0}case`leaf`:{if(!N(e.entry))return;let t=E({...e.entry,type:`leaf`});return t?{kind:`leaf`,entry:t}:void 0}case`link`:{let t=D(e);return t?{kind:`link`,...t}:void 0}case`ignored`:return{kind:`ignored`};default:return}}n(),h(),a(),S();const X={version:1,report:null,navigation:{},reset:{},model:{},modelBytes:0,modelWithoutCheckpointBytes:0,withoutCustomDataBytes:0};function minimumNavigationBytes(e){return Buffer.byteLength(JSON.stringify({...X,navigation:e,reset:e,model:e}))-4}const Z=[minimumNavigationBytes({}),minimumNavigationBytes({type:0,id:0}),minimumNavigationBytes({type:0,id:0,parentId:0})];function navigationProjection(t,n,r,i){if(C(t))return e`CASE
      WHEN ${s(t,i)} AND ${s(t,r)} THEN CASE
      WHEN json_typeof(${i}::json) != 'object'
        OR coalesce(json_typeof(${i}::json -> 'message'), 'null') NOT IN ('object', 'null') THEN NULL
      ELSE json_build_object('version', 1,
        'report', ${r}::json,
        'navigation', ${projectTranscriptPayloadNavigationSql(t,n)}::json,
        'reset', ${projectResetBoundaryNavigationSql(t,i)}::json,
        'model', ${projectModelContextNavigationSql(t,n)}::json,
        'modelBytes', octet_length(${projectModelContextEventSql(t,n,e.lit(0))}),
        'modelWithoutCheckpointBytes', octet_length(${projectModelContextEventSql(t,n,e.lit(1))}),
        'withoutCustomDataBytes', octet_length(${g(t,n,[e.lit(`$.data`)])}))::text
      END ELSE NULL END`;let a=m(t,{...Object.fromEntries(Object.entries(X).map(([t,n])=>[t,typeof n==`number`?e.lit(n):e`json(${JSON.stringify(n)})`])),report:e`json(${r})`,navigation:e`json(${projectTranscriptPayloadNavigationSql(t,n)})`,reset:e`json(${projectResetBoundaryNavigationSql(t,i)})`,model:e`json(${projectModelContextNavigationSql(t,n,void 0,e.lit(1))})`,modelBytes:e`octet_length(${projectModelContextEventSql(t,n,e.lit(0),void 0,void 0,e.lit(1))})`,modelWithoutCheckpointBytes:e`octet_length(${projectModelContextEventSql(t,n,e.lit(1),void 0,void 0,e.lit(1))})`,withoutCustomDataBytes:e`octet_length(json_remove(${n}, '$.data'))`});return e`CASE WHEN json_valid(${i}) AND json_valid(${r}) THEN CASE
    WHEN json_type(${n}) != 'object'
      OR coalesce(json_type(${n}, '$.message'), 'null') NOT IN ('object', 'null') THEN NULL
    ELSE ${a} END ELSE NULL END`}const de=r(n=>t(n,t=>{let r=i(n),a=r.selectFrom(r.selectNoFrom([t(e=>e.eventJson).as(`event_json`),t(e=>e.reportJson).as(`report_json`)]).as(`input`)).select([`input.event_json`,`input.report_json`]).select(t=>!C(n)&&A()?e`CASE WHEN json_valid(${t.ref(`input.event_json`)})
                  THEN jsonb(${t.ref(`input.event_json`)}) ELSE ${t.ref(`input.event_json`)} END`.as(`event_projection`):t.ref(`input.event_json`).as(`event_projection`));return r.with(e=>e(`source`).notMaterialized(),()=>a).with(e=>e(`metadata`).materialized(),e=>e.selectFrom(`source`).select(e=>navigationProjection(n,e.ref(`source.event_projection`),e.ref(`source.report_json`),e.ref(`source.event_json`)).as(`navigation_json`))).selectFrom(`metadata`).select(t=>e`CASE WHEN ${s(n,t.ref(`metadata.navigation_json`))}
                AND octet_length(metadata.navigation_json) <= ${16384}
                THEN metadata.navigation_json ELSE NULL END`.as(`navigation_json`))}));function readTranscriptPayloadNavigation(e,t,n){return de(e)({eventJson:t,reportJson:n})?.navigation_json??null}const Q=/* @__PURE__ */ new Set([`session`,`message`,`reset`,`compaction`,`custom_message`,`custom`]),$=/* @__PURE__ */ new Set([`openclaw.runtime-context`,`openclaw.cache-ttl`]),fe=/* @__PURE__ */ new Set([`user`,`assistant`,`toolResult`,`system`]);function discriminator(e,t){let n=_(e);return typeof n==`string`&&t.has(n)?n:null}function deriveTranscriptPredicateFields(e){let t=c(e,[`type`,`customType`,`display`,`message`]);if(!t.valid||t.maximumDepth>1e3)return{navigation_type:null,navigation_custom_type:null,navigation_display:0,message_role:null,navigation_last_type:null,navigation_last_custom_type:null,navigation_valid:0};let n=t.first.get(`message`),r=n?.kind===`object`?c(n.text,[`role`]).first.get(`role`):void 0;return{navigation_type:discriminator(t.first.get(`type`),Q),navigation_custom_type:discriminator(t.first.get(`customType`),$),navigation_display:+(_(t.first.get(`display`))===!0),message_role:discriminator(r,fe),navigation_last_type:discriminator(t.last.get(`type`),Q),navigation_last_custom_type:discriminator(t.last.get(`customType`),$),navigation_valid:1}}function assertTranscriptNavigationValid(e){if(e===0)throw Error(`malformed JSON in transcript navigation; run openclaw doctor to inspect the agent database`)}n(),h(),a(),S();function readTranscriptStorageEncoding(e){if(C(e))return`UTF-8`;let t=x(e);if(!t)throw Error(`Transcript payload preparation requires admitted SQLite schema facts`);return t.textEncoding}const identityPayload=(e,t)=>({...deriveTranscriptPredicateFields(e),event_json:e,event_zstd:null,event_utf8_bytes:t,navigation_json:null});function prepareTranscriptPayload(e,t,n,r=readTranscriptStorageEncoding(e),i){let a=Buffer.byteLength(t,`utf8`),o=r===`UTF-8`,s=identityPayload(t,o?a:null);if(C(e)||!o||a>4194304||t.includes(`\\u`)||t.includes(`\0`))return s;let c=w();if(a<1024||!t.isWellFormed())return s;let l=Buffer.from(t,`utf8`),u=c.compress(l,1,!0),d=a-Math.max(64,Math.ceil(a/10));if(u.byteLength>d)return s;if(i!==void 0)return u.byteLength+Buffer.byteLength(i,`utf8`)<=d?{...s,event_json:null,event_zstd:u,navigation_json:i}:s;let f;try{let e=n===void 0?JSON.parse(t):n;if(re([e]))return s;let r=projectSessionTranscriptReportFacts(e);f=JSON.stringify(r);let i=Z[r.kind===`canonical`?r.entry.parentId===void 0?1:2:0];if(u.byteLength+Buffer.byteLength(f,`utf8`)+i>d)return s}catch{return s}let p=readTranscriptPayloadNavigation(e,t,f);return p===null||u.byteLength+Buffer.byteLength(p,`utf8`)>d?s:{...s,event_json:null,event_zstd:u,navigation_json:p}}function transcriptEventNavigationSql(t,n=`transcript_events`){return storedProjectionSql(t,`navigation`,e.ref(`${n}.event_json`),n)}function transcriptPredicateSql(t,n,r=`transcript_events`){let i=e.ref(`${r}.${n}`);if(C(t))return i;let a=e.ref(`${r}.navigation_type`),o=e.ref(`${r}.navigation_valid`),c=e.ref(`${r}.event_json`),l=e.ref(`${r}.navigation_json`),u=e`coalesce(${c}, ${p(t,l,e.lit(`$.navigation`),`json`)})`,d=s(t,u),f=e`CASE WHEN ${d} THEN ${u} ELSE '{}' END`,m;if(n===`navigation_valid`)m=e`coalesce(${d}, 0)`;else if(n===`navigation_display`)m=e`CASE WHEN json_type(${f}, '$.display') = 'true' THEN 1 ELSE 0 END`;else{let r=n===`navigation_custom_type`||n===`navigation_last_custom_type`,i=n===`message_role`?`$.message.role`:r?`$.customType`:`$.type`,a=n===`navigation_last_type`||n===`navigation_last_custom_type`?e`(SELECT value FROM json_each(${f}) WHERE key = ${e.lit(r?`customType`:`type`)} ORDER BY id DESC LIMIT 1)`:p(t,f,e.lit(i)),o=n===`message_role`?[`user`,`assistant`,`toolResult`,`system`]:r?[`openclaw.runtime-context`,`openclaw.cache-ttl`]:[`session`,`message`,`reset`,`compaction`,`custom_message`,`custom`];m=e`CASE WHEN ${a} IN (${e.join(o.map(t=>e.lit(t)))}) THEN ${a} END`}return e`CASE WHEN ${a} IS NOT NULL OR ${o} = 0
    THEN ${i} ELSE ${m} END`}function transcriptEventRunIdSql(t,n=`transcript_events`){let r=transcriptEventNavigationSql(t,n);return e`CASE WHEN ${d(t,r)}
    THEN ${p(t,r,e.lit(`$.message.__openclaw.runId`))} END`}function storedProjectionSql(t,n,r,i){let a=e.ref(`${i}.navigation_json`);return e`CASE WHEN ${a} IS NULL THEN ${r}
    ELSE ${p(t,a,e.val(`$.${n}`),`json`)} END`}function transcriptEventResetNavigationSql(t,n=`transcript_events`){return storedProjectionSql(t,`reset`,projectResetBoundaryNavigationSql(t,e.ref(`${n}.event_json`)),n)}function transcriptEventModelNavigationSql(t,n=`transcript_events`,r){return storedProjectionSql(t,`model`,projectModelContextNavigationSql(t,e.ref(`${n}.event_json`),r),n)}function transcriptEventDependencyNavigationSql(t,n,r=`event`){let i=transcriptPredicateSql(t,`navigation_type`,r),a=transcriptPredicateSql(t,`message_role`,r);return e`CASE
    WHEN ${i} IN ('custom', 'reset') OR ${i} IS NULL
      OR (${i} = 'message' AND ${n} = 0 AND ${a} = 'assistant')
    THEN ${transcriptEventModelNavigationSql(t,r)}
    ELSE '{}' END`}function transcriptEventModelBytesSql(t){let n=e.ref(`transcript_events.navigation_json`),r=e.ref(`transcript_events.event_json`);return e`CASE WHEN ${n} IS NULL
    THEN octet_length(${projectModelContextEventSql(t,r,e.lit(0))})
    ELSE ${p(t,n,e.lit(`$.modelBytes`),`number`)} END`}function transcriptEventRetainedModelBytesSql(t){let n=e.ref(`transcript_events.event_json`),r=e.ref(`transcript_events.navigation_json`),i=v(t,n,e.lit(`$.message.providerReplay`));return e`CASE
    WHEN ${r} IS NOT NULL
      THEN ${p(t,r,e.lit(`$.modelWithoutCheckpointBytes`),`number`)}
    WHEN CASE WHEN ${s(t,n)} THEN ${i} IS NOT NULL ELSE 1 END
      THEN octet_length(${projectModelContextEventSql(t,n,e.lit(1))}) END`}function transcriptEventWithoutCustomDataBytesSql(t,n=`transcript_events`){let r=e.ref(`${n}.navigation_json`),i=e.ref(`${n}.event_json`);return e`CASE WHEN ${r} IS NULL
    THEN octet_length(${g(t,i,[e.lit(`$.data`)])})
    ELSE ${p(t,r,e.lit(`$.withoutCustomDataBytes`),`number`)} END`}function transcriptEventUtf8BytesSql(t=`transcript_events`){return e.ref(`${t}.event_utf8_bytes`)}function isHistoricalTranscriptActiveFactsSchema(e){if(C(e)){let t=y(e);return t!==void 0&&t.version<41&&!t.catalog.some(e=>e.table===`session_transcript_active_event_facts`)}let t=x(e);return t!==void 0&&t.userVersion<41&&!t.tables.has(`session_transcript_active_event_facts`)}export{isRetiredCompactionReplay as C,projectSessionModelContextNavigation as S,projectModelContextMessages as T,projectModelContextEventSql as _,transcriptEventModelBytesSql as a,projectTranscriptNavigationSql as b,transcriptEventResetNavigationSql as c,transcriptEventUtf8BytesSql as d,transcriptEventWithoutCustomDataBytesSql as f,projectSessionTranscriptReportFacts as g,decodeSessionTranscriptReportFacts as h,transcriptEventDependencyNavigationSql as i,transcriptEventRetainedModelBytesSql as l,assertTranscriptNavigationValid as m,prepareTranscriptPayload as n,transcriptEventModelNavigationSql as o,transcriptPredicateSql as p,readTranscriptStorageEncoding as r,transcriptEventNavigationSql as s,isHistoricalTranscriptActiveFactsSchema as t,transcriptEventRunIdSql as u,projectModelContextJson as v,projectSessionModelContextEntry as w,projectTranscriptPayloadNavigationSql as x,projectPostgresModelContextRowsSql as y};