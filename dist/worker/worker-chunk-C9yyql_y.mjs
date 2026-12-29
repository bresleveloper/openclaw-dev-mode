import{n as e}from"./worker-chunk-Du4wjDfF.mjs";import{i as t,s as n}from"./worker-chunk-C7wU_BJa.mjs";import{E as r,O as i,a,c as o,dt as s}from"./worker-chunk--c3VrSv8.mjs";import{n as c,r as l}from"./worker-chunk-CcSk6KWb.mjs";import{d as u,n as d,o as f,s as p,v as m,y as h}from"./worker-chunk-B0T3GYqf.mjs";import{i as g,n as ee,r as te}from"./worker-chunk-gydmXa-n.mjs";import{a as ne,r as re}from"./worker-chunk-oLe-UFEg.mjs";import{f as _,t as v}from"./worker-chunk-BJBpfgog.mjs";import{C as y,T as ie,a as ae,d as oe,h as b,i as se,l as ce,u as le,v as x,w as ue}from"./worker-chunk-CxFp4S6C.mjs";import{S,_ as C,d as w,h as T,i as de,m as E,p as D,s as O,t as k,v as A,x as j,y as M}from"./worker-chunk-PFQhkoKH.mjs";import{i as fe,n as pe}from"./worker-chunk-CzcxfWll.mjs";import{c as N,d as P,i as F,n as me,r as he,s as I,u as L}from"./worker-chunk-66mkEE_3.mjs";import{c as ge,n as R,s as z,t as B}from"./worker-chunk-CG62Mpdr.mjs";import{n as _e,t as ve}from"./worker-chunk-Bn-XN09o.mjs";import{n as ye}from"./worker-chunk-DSXsnWCz.mjs";function stripToolResultDetails(e){let n=!1,r=e.map(e=>{let r=t(e);if(r?.role!==`toolResult`||!(`details`in r))return e;let i=H(r);return n||=i!==r,i});return n?r:e}function projectModelContextMessages(e,n){let r=[];for(let i of stripToolResultDetails(e)){let e=t(i),a=t(e?.__openclaw);if(!a||!V.some(e=>e in a)){r.push(i);continue}let o={...a};for(let e of V)delete o[e];n?.(o),r.push({...e,__openclaw:o})}return r}var V,H;function init_model_context_message(){return(init_model_context_message=e((()=>{z(),re(),ee(),V=[`upstreamUserText`],H=ne(e=>{let n=t(e.details);if(n?.openclawSyntheticMissingToolResult===!0&&Object.keys(n).length===1)return e;let r=te(e),i={...e};if(n?.openclawSyntheticMissingToolResult===!0){let e={[R]:!0};i.details=r?Object.freeze(e):e}else delete i.details;return r&&g(Object.freeze(i)),i})})))()}function isRetiredCompactionReplay(e){let t=e&&typeof e==`object`?Reflect.get(e,`type`):void 0;return t===`anthropic-compaction`||t===`openai-responses-compaction`||t===`openai-responses-retained-compaction`}function projectSessionModelContextEntry(e,{entry:t,omitCheckpoint:n,toolResultOmission:r}){let i={...e,parentId:t.parentId,...t.type===`compaction`||t.type===`reset`?{firstKeptEntryId:t.firstKeptEntryId}:{}};if(i.type!==`message`)return i;let[a]=projectModelContextMessages([i.message]),o={...i,message:a};return n&&o.message.role===`assistant`&&(o.message={...o.message},delete o.message.providerReplay),r!==void 0&&o.message.role===`toolResult`&&(o.message={...o.message,content:[{type:`text`,text:r}]}),o}function init_session_model_context_entry(){return(init_session_model_context_entry=e((()=>{init_model_context_message()})))()}function pickNavigation(e,t){return Object.fromEntries(t.filter(t=>Object.hasOwn(e,t)).map(t=>[t,e[t]]))}function projectSessionModelContextNavigation(e){let t={...pickNavigation({...e},W),type:e.type,id:e.id,parentId:e.parentId,timestamp:e.timestamp};if(e.type===`message`){let r=e.message,i={...r},a=`content`in r&&Array.isArray(r.content)?r.content.flatMap(e=>n(e)&&[`toolCall`,`toolUse`,`functionCall`].includes(e.type)?[pickNavigation(e,[`type`,`id`,`name`])]:[]):[],o=n(i.details)?i.details:{},s=i.customType===`openclaw.system-update`&&(o.kind===`prompt-update`||o.kind===`runtime-context`)?o.kind:void 0;t.message={...pickNavigation(i,G),content:a,command:``,output:``,providerReplay:{type:n(i.providerReplay)?i.providerReplay.type:null},details:{[R]:ge({isError:i.isError,details:i.details,content:i.content}),...s?{kind:s}:{}}}}else e.type===`compaction`||e.type===`branch_summary`?t.summary=``:e.type===`custom_message`?(t.content=[],e.customType===`openclaw.system-update`&&n(e.details)&&(e.details.kind===`prompt-update`||e.details.kind===`runtime-context`)&&(t.details={kind:e.details.kind})):e.type===`custom`&&e.customType===`openclaw.system-prompt`?t.data={restart:n(e.data)&&e.data.restart===!0}:e.type===`custom`&&e.customType===`openclaw.background-result-placement`&&(t.data=n(e.data)?pickNavigation(e.data,[`afterEntryId`,`resultEntryIds`]):e.data);return t}var U,W,G;function init_session_model_context_navigation(){return(init_session_model_context_navigation=e((()=>{P(),z(),U=[`type`,`id`,`parentId`,`targetId`,`appendParentId`,`appendMode`],W=[...U,`timestamp`,`version`,`cwd`,`firstKeptEntryId`,`reason`,`tokensBefore`,`thinkingLevel`,`provider`,`modelId`,`fromId`,`customType`,`display`,`excludeFromContext`,`label`,`name`],G=[`role`,`provider`,`model`,`timestamp`,`excludeFromContext`,`openclawModelPlacement`,`toolCallId`,`toolUseId`,`tool_call_id`,`tool_use_id`,`callId`,`call_id`,`toolName`,`isError`,`stopReason`,`customType`,`display`]})))()}function projectModelContextJson(e,t,n=!1,r){let i=JSON.parse(e);return JSON.stringify(t?projectSessionModelContextNavigation(i):projectSessionModelContextEntry(i,{entry:i,omitCheckpoint:n,toolResultOmission:r}))}function projectDeepModelContextSql(e,t,n,r=h.lit(0),i=h.lit(null)){let a=`openclaw_deep_model_context`;return K.has(e)||(e.function(a,{deterministic:!0,directOnly:!0},(e,t,n,r)=>{if(typeof e!=`string`)throw TypeError(`Deep transcript projection requires canonical JSON text`);return projectModelContextJson(e,t===1,n===1,typeof r==`string`?r:void 0)}),K.add(e)),f(e).fn(a,[t,h.lit(+!!n),r,i])}function projectModelContextEventSql(e,t,n,r,i=D(e,t,h.lit(`$.message.role`)),a=M(e,t)){if(l(e)){let e=postgresModelEventSql(t,i),a=r?h`CASE WHEN ${r} IS NOT NULL AND ${i} = 'toolResult'
          THEN jsonb_set(${e}, '{message,content}', jsonb_build_array(jsonb_build_object('type', 'text', 'text', ${r}::text)))
          ELSE ${e} END`:e;return h`(CASE WHEN ${n} = 1
      THEN ${a} #- '{message,providerReplay}' ELSE ${a} END)::text`}let o=V.map(e=>`$.message.__openclaw.${e}`),s=T(e,t,o.map(e=>h.val(e))),c=h`CASE WHEN ${i} = 'toolResult'
    THEN ${T(e,s,[h.lit(`$.message.details`)])} ELSE ${s} END`,u=r?h`CASE WHEN ${r} IS NOT NULL AND ${i} = 'toolResult'
      THEN ${C(e,c,h.lit(`$.message.content`),de(e,[w(e,{type:h.lit(`text`),text:r})]),!0)} ELSE ${c} END`:c;return h`CASE WHEN NOT ${a} THEN ${projectDeepModelContextSql(e,t,!1,n,r)}
    WHEN ${n} = 1
    THEN ${T(e,u,[h.lit(`$.message.providerReplay`)])} ELSE ${u} END`}function contentPropertySql(e,t){return h`CASE WHEN typeof(key) = 'integer' AND key < 8
    THEN json_extract(${e}, fullkey || ${`.${t}`})
    ELSE json_extract(value, ${`$.${t}`}) END`}function jsonMemberValue(e){let t=h.ref(`${e}.type`),n=h.ref(`${e}.value`);return h`CASE ${t}
    WHEN 'object' THEN json(${n})
    WHEN 'array' THEN json(${n})
    WHEN 'true' THEN json('true') WHEN 'false' THEN json('false')
    ELSE ${n} END`}function projectTranscriptPayloadNavigationSql(e,t){if(l(e))return h`(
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
      FROM json_each(${t}::json) AS root_member
      WHERE root_member.key IN (${h.join([...W,`message`])}))`;let n=h.ref(`message_member.value`),r=E(e,n,[`runId`,`steerTargetRunId`,`contextFreeCommand`]),i=h`(SELECT json_group_object(message_member.key,
    CASE WHEN message_member.key = '__openclaw' AND message_member.type = 'object'
      THEN json(${r}) ELSE ${jsonMemberValue(`message_member`)} END)
    FROM json_each(root_member.value) AS message_member
    WHERE message_member.key IN ('role', 'idempotencyKey', 'provenance', 'excludeFromContext', '__openclaw'))`;return h`(SELECT json_group_object(root_member.key,
    CASE WHEN root_member.key = 'message' AND root_member.type = 'object'
      THEN json(${i}) ELSE ${jsonMemberValue(`root_member`)} END)
    FROM json_each(${t}) AS root_member
    WHERE root_member.key IN (${h.join([...W,`message`])}))`}function projectTranscriptNavigationSql(e,t){return h`CASE WHEN ${O(e,t)}
    THEN ${E(e,t,U)} ELSE ${t} END`}function projectResetBoundaryNavigationSql(e,t){let n=E(e,t,[...U,`timestamp`,`firstKeptEntryId`,`customType`,`display`]);return h`CASE WHEN ${O(e,t)} THEN
    CASE WHEN ${A(e,t)} = 'object' THEN
      ${C(e,n,h.lit(`$.message`),w(e,{role:D(e,t,h.lit(`$.message.role`))}),!0)}
    ELSE ${t} END
    ELSE ${t} END`}function systemUpdateKindSql(e,t){return h`CASE
    WHEN ${D(e,t,h.lit(`$.customType`))} = 'openclaw.system-update'
      AND ${D(e,t,h.lit(`$.details.kind`))} IN ('prompt-update', 'runtime-context')
    THEN ${D(e,t,h.lit(`$.details.kind`))} ELSE NULL END`}function projectModelContextNavigationSql(e,t,n,r=M(e,t)){if(l(e)){let r=h.ref(`nav_parts.event`),i=h.ref(`nav_parts.message`),a=h.ref(`nav_parts.content`),o=n??h`${r} ->> 'type'`,s=O(e,t);return h`CASE WHEN ${s} THEN (
      WITH nav_input AS MATERIALIZED (SELECT (CASE WHEN ${s} THEN ${t} END)::jsonb AS event),
      nav_parts AS MATERIALIZED (SELECT event, event -> 'message' AS message,
        event #> '{message,content}' AS content FROM nav_input)
      SELECT ${postgresModelNavigationSql(r,i,a,o)}::text FROM nav_parts)
      ELSE ${t} END`}let i=n??D(e,t,h.lit(`$.type`)),a=E(e,t,W),o=_()?h`jsonb_extract(${t}, '$.message')`:h`json_extract(${t}, '$.message')`,s=E(e,o,G),c=systemUpdateKindSql(e,o),u=systemUpdateKindSql(e,t),d=h`json_set(${a}, '$.content', json('[]'))`,p=h`(SELECT json_group_array(json_object(
    'type', ${contentPropertySql(t,`type`)}, 'id', ${contentPropertySql(t,`id`)},
    'name', ${contentPropertySql(t,`name`)}))
    FROM json_each(${t}, '$.message.content') WHERE type = 'object'
    AND ${contentPropertySql(t,`type`)} IN ('toolCall', 'toolUse', 'functionCall'))`,m=h`COALESCE(json_extract(${t}, ${`$.message.details.${R}`}), 0) = 1 OR EXISTS (
    SELECT 1 FROM json_each(${t}, '$.message.content') WHERE type = 'object'
    AND ${contentPropertySql(t,`type`)} = 'text' AND ${contentPropertySql(t,`text`)} = ${B})`,g=h`CASE ${i}
    WHEN 'message' THEN json_set(${a}, '$.message', json_set(${s},
      '$.content', json(${p}), '$.command', '', '$.output', '',
      '$.providerReplay', json_object('type', json_extract(${t}, '$.message.providerReplay.type')),
      '$.details', json_patch(json_object(${R}, json(CASE WHEN (${m}) THEN 'true' ELSE 'false' END)),
        CASE WHEN ${c} IS NULL THEN json('{}') ELSE json_object('kind', ${c}) END)))
    WHEN 'custom_message' THEN CASE WHEN ${u} IS NULL THEN ${d}
      ELSE json_set(${d}, '$.details', json_object('kind', ${u})) END
    WHEN 'custom' THEN CASE WHEN ${D(e,t,h.lit(`$.customType`))} = 'openclaw.system-prompt'
      THEN json_set(${a}, '$.data', json_object('restart', json(CASE
        WHEN json_type(${t}, '$.data.restart') = 'true' THEN 'true' ELSE 'false' END)))
      WHEN ${D(e,t,h.lit(`$.customType`))} = ${L}
      THEN ${C(e,a,h.lit(`$.data`),f(e).fn(`json`,[E(e,D(e,t,h.lit(`$.data`)),[`afterEntryId`,`resultEntryIds`])]),!0)}
      ELSE ${a} END
    WHEN 'compaction' THEN json_set(${a}, '$.summary', '')
    WHEN 'branch_summary' THEN json_set(${a}, '$.summary', '')
    ELSE ${a} END`;return h`CASE WHEN ${r} THEN ${g}
    ELSE ${projectDeepModelContextSql(e,t,!0)} END`}function projectPostgresModelContextRowsSql(e){let t=h.ref(`context_projected.event`),n=h.ref(`context_projected.message`),r=h.ref(`context_projected.content`),i=h`${t} ->> 'type'`,a=h`(strpos(event_json, ${`\\u`}) = 0
    OR pg_input_is_valid(event_json, 'jsonb'))`,o=postgresModelEventSql(h.ref(`context_parts.event`),h`context_parts.message ->> 'role'`);return h`(
    WITH context_input AS MATERIALIZED (
      SELECT seq, CASE WHEN navigation_json IS NULL AND ${a} THEN event_json::jsonb END AS event,
        CASE WHEN navigation_json IS NULL AND NOT ${a} THEN event_json END AS exceptional_json,
        navigation_json::jsonb AS metadata FROM (${e}) AS selected
    ), context_parts AS MATERIALIZED (
      SELECT *, event -> 'message' AS message, event #> '{message,content}' AS content FROM context_input
    ), context_projected AS MATERIALIZED (
      SELECT *, ${o} AS model FROM context_parts
    ) SELECT seq,
      CASE WHEN metadata IS NULL THEN ${postgresModelNavigationSql(t,n,r,i)}::text
        ELSE (metadata -> 'model')::text END AS navigation_json,
      CASE WHEN metadata IS NULL THEN octet_length(model::text)
        ELSE (metadata ->> 'modelBytes')::double precision END AS model_bytes,
      CASE WHEN metadata IS NULL THEN octet_length((model #- '{message,providerReplay}')::text)
        ELSE (metadata ->> 'modelWithoutCheckpointBytes')::double precision END AS retained_bytes,
      exceptional_json
    FROM context_projected ORDER BY seq
  )`}function postgresModelEventSql(e,t){let n=e;for(let e of V)n=h`(${n}::jsonb #- ${h.lit(`{message,__openclaw,${e}}`)}::text[])`;return h`CASE WHEN ${t} = 'toolResult'
    THEN ${n} #- '{message,details}' ELSE ${n} END`}function postgresNavigationObjectSql(e,t){return h`(
    SELECT coalesce(jsonb_object_agg(key, value), '{}'::jsonb)
    FROM jsonb_each(CASE WHEN jsonb_typeof(${e}) = 'object' THEN ${e} ELSE '{}'::jsonb END)
    WHERE key IN (${h.join(t.map(e=>h.lit(e)))})
  )`}function postgresModelNavigationSql(e,t,n,r){let i=postgresNavigationObjectSql(e,W),a=postgresNavigationObjectSql(t,G),o=h`jsonb_array_elements(
    CASE WHEN jsonb_typeof(${n}) = 'array' THEN ${n} ELSE '[]'::jsonb END)`,s=h`(
    SELECT coalesce(jsonb_agg(jsonb_build_object('type', value ->> 'type', 'id', value ->> 'id', 'name', value ->> 'name')), '[]'::jsonb)
    FROM ${o} WHERE jsonb_typeof(value) = 'object' AND value ->> 'type' IN ('toolCall', 'toolUse', 'functionCall'))`,c=h`coalesce((${t} #> ${h.lit(`{details,${R}}`)}::text[])::text, 'false') IN ('true', '1') OR EXISTS (
    SELECT 1 FROM ${o} WHERE value ->> 'type' = 'text' AND value ->> 'text' = ${B})`,l=h`CASE WHEN ${t} ->> 'customType' = 'openclaw.system-update'
    AND ${t} #>> '{details,kind}' IN ('prompt-update', 'runtime-context') THEN ${t} #>> '{details,kind}' END`,u=h`CASE WHEN ${e} ->> 'customType' = 'openclaw.system-update'
    AND ${e} #>> '{details,kind}' IN ('prompt-update', 'runtime-context') THEN ${e} #>> '{details,kind}' END`;return h`CASE ${r}
    WHEN 'message' THEN ${i} || jsonb_build_object('message', ${a} || jsonb_build_object(
      'content', ${s}, 'command', '', 'output', '',
      'providerReplay', jsonb_build_object('type', ${t} #>> '{providerReplay,type}'),
      'details', jsonb_build_object(${h.lit(R)}, (${c})) ||
        CASE WHEN ${l} IS NULL THEN '{}'::jsonb ELSE jsonb_build_object('kind', ${l}) END))
    WHEN 'custom_message' THEN ${i} || jsonb_build_object('content', '[]'::jsonb) ||
      CASE WHEN ${u} IS NULL THEN '{}'::jsonb ELSE jsonb_build_object('details', jsonb_build_object('kind', ${u})) END
    WHEN 'custom' THEN CASE WHEN ${e} ->> 'customType' = 'openclaw.system-prompt'
      THEN ${i} || jsonb_build_object('data', jsonb_build_object('restart', coalesce((${e} #> '{data,restart}')::text, 'false') = 'true'))
      WHEN ${e} ->> 'customType' = ${L}
      THEN ${i} || jsonb_build_object('data', ${postgresNavigationObjectSql(h`${e} -> 'data'`,[`afterEntryId`,`resultEntryIds`])})
      ELSE ${i} END
    WHEN 'compaction' THEN ${i} || jsonb_build_object('summary', '')
    WHEN 'branch_summary' THEN ${i} || jsonb_build_object('summary', '')
    ELSE ${i} END`}var K;function init_session_model_context_projection(){return(init_session_model_context_projection=e((()=>{m(),P(),z(),k(),p(),v(),c(),init_model_context_message(),init_session_model_context_entry(),init_session_model_context_navigation(),K=/* @__PURE__ */ new WeakSet})))()}function projectSessionTranscriptReportFacts(e){let{entry:t,recognized:n}=me(e,3);if(!n||t.type===`session`){let t=I(e);if(t)return{kind:`leaf`,entry:t};let n=N(e);return n?{kind:`link`,...n}:{kind:`ignored`}}let r={id:t.id,parentId:t.parentId,timestamp:t.timestamp,appendMode:t.appendMode},i=Object.hasOwn(t,`parentId`);return t.type===`label`?{kind:`canonical`,hasParentId:i,entry:{...r,type:t.type,targetId:t.targetId,label:t.label}}:t.type===`custom_message`?{kind:`canonical`,hasParentId:i,entry:{...r,type:t.type,customType:t.customType}}:t.type===`message`?{kind:`canonical`,hasParentId:i,entry:{...r,type:t.type,...t.message.role===`assistant`?{assistantRunId:fe(t.message),...typeof t.message.responseId==`string`?{assistantResponseId:t.message.responseId}:{}}:{}}}:{kind:`canonical`,hasParentId:i,entry:{...r,type:t.type}}}function decodeSessionTranscriptReportFacts(e){if(n(e))switch(e.kind){case`canonical`:{let t=J.safeParse(e);return t.success?t.data:void 0}case`leaf`:{if(!n(e.entry))return;let t=I({...e.entry,type:`leaf`});return t?{kind:`leaf`,entry:t}:void 0}case`link`:{let t=N(e);return t?{kind:`link`,...t}:void 0}case`ignored`:return{kind:`ignored`};default:return}}var q,J;function init_session_transcript_report_facts(){return(init_session_transcript_report_facts=e((()=>{oe(),pe(),F(),q={id:y().min(1),parentId:ue([y(),ae()]).optional(),timestamp:y().optional(),appendMode:ie().optional()},J=x({kind:b(`canonical`),hasParentId:ce(),entry:le(`type`,[x({...q,type:b(`message`),assistantResponseId:y().optional(),assistantRunId:y().optional()}),x({...q,type:b(`custom_message`),customType:y().min(1)}),x({...q,type:b(`label`),targetId:y().min(1),label:y().optional()}),x({...q,type:se([`thinking_level_change`,`model_change`,`compaction`,`reset`,`branch_summary`,`custom`,`session_info`])})])}).refine(({entry:e,hasParentId:t})=>t===(e.parentId!==void 0))})))()}function minimumNavigationBytes(e){return Buffer.byteLength(JSON.stringify({...X,navigation:e,reset:e,model:e}))-4}function navigationProjection(e,t,n,r){if(l(e))return h`CASE
      WHEN ${M(e,r)} AND ${M(e,n)} THEN CASE
      WHEN json_typeof(${r}::json) != 'object'
        OR coalesce(json_typeof(${r}::json -> 'message'), 'null') NOT IN ('object', 'null') THEN NULL
      ELSE json_build_object('version', 1,
        'report', ${n}::json,
        'navigation', ${projectTranscriptPayloadNavigationSql(e,t)}::json,
        'reset', ${projectResetBoundaryNavigationSql(e,r)}::json,
        'model', ${projectModelContextNavigationSql(e,t)}::json,
        'modelBytes', octet_length(${projectModelContextEventSql(e,t,h.lit(0))}),
        'modelWithoutCheckpointBytes', octet_length(${projectModelContextEventSql(e,t,h.lit(1))}),
        'withoutCustomDataBytes', octet_length(${T(e,t,[h.lit(`$.data`)])}))::text
      END ELSE NULL END`;let i=w(e,{...Object.fromEntries(Object.entries(X).map(([e,t])=>[e,typeof t==`number`?h.lit(t):h`json(${JSON.stringify(t)})`])),report:h`json(${n})`,navigation:h`json(${projectTranscriptPayloadNavigationSql(e,t)})`,reset:h`json(${projectResetBoundaryNavigationSql(e,r)})`,model:h`json(${projectModelContextNavigationSql(e,t,void 0,h.lit(1))})`,modelBytes:h`octet_length(${projectModelContextEventSql(e,t,h.lit(0),void 0,void 0,h.lit(1))})`,modelWithoutCheckpointBytes:h`octet_length(${projectModelContextEventSql(e,t,h.lit(1),void 0,void 0,h.lit(1))})`,withoutCustomDataBytes:h`octet_length(json_remove(${t}, '$.data'))`});return h`CASE WHEN json_valid(${r}) AND json_valid(${n}) THEN CASE
    WHEN json_type(${t}) != 'object'
      OR coalesce(json_type(${t}, '$.message'), 'null') NOT IN ('object', 'null') THEN NULL
    ELSE ${i} END ELSE NULL END`}function readTranscriptPayloadNavigation(e,t,n){return xe(e)({eventJson:t,reportJson:n})?.navigation_json??null}var Y,X,be,xe;function init_transcript_payload_navigation(){return(init_transcript_payload_navigation=e((()=>{m(),k(),p(),v(),c(),init_session_model_context_projection(),Y=16384,X={version:1,report:null,navigation:{},reset:{},model:{},modelBytes:0,modelWithoutCheckpointBytes:0,withoutCustomDataBytes:0},be=[minimumNavigationBytes({}),minimumNavigationBytes({type:0,id:0}),minimumNavigationBytes({type:0,id:0,parentId:0})],xe=d(e=>u(e,t=>{let n=f(e),r=n.selectFrom(n.selectNoFrom([t(e=>e.eventJson).as(`event_json`),t(e=>e.reportJson).as(`report_json`)]).as(`input`)).select([`input.event_json`,`input.report_json`]).select(t=>!l(e)&&_()?h`CASE WHEN json_valid(${t.ref(`input.event_json`)})
                  THEN jsonb(${t.ref(`input.event_json`)}) ELSE ${t.ref(`input.event_json`)} END`.as(`event_projection`):t.ref(`input.event_json`).as(`event_projection`));return n.with(e=>e(`source`).notMaterialized(),()=>r).with(e=>e(`metadata`).materialized(),t=>t.selectFrom(`source`).select(t=>navigationProjection(e,t.ref(`source.event_projection`),t.ref(`source.report_json`),t.ref(`source.event_json`)).as(`navigation_json`))).selectFrom(`metadata`).select(t=>h`CASE WHEN ${M(e,t.ref(`metadata.navigation_json`))}
                AND octet_length(metadata.navigation_json) <= ${Y}
                THEN metadata.navigation_json ELSE NULL END`.as(`navigation_json`))}))})))()}function discriminator(e,t){let n=j(e);return typeof n==`string`&&t.has(n)?n:null}function deriveTranscriptPredicateFields(e){let t=S(e,[`type`,`customType`,`display`,`message`]);if(!t.valid||t.maximumDepth>1e3)return{navigation_type:null,navigation_custom_type:null,navigation_display:0,message_role:null,navigation_last_type:null,navigation_last_custom_type:null,navigation_valid:0};let n=t.first.get(`message`),r=n?.kind===`object`?S(n.text,[`role`]).first.get(`role`):void 0;return{navigation_type:discriminator(t.first.get(`type`),Z),navigation_custom_type:discriminator(t.first.get(`customType`),Q),navigation_display:+(j(t.first.get(`display`))===!0),message_role:discriminator(r,Se),navigation_last_type:discriminator(t.last.get(`type`),Z),navigation_last_custom_type:discriminator(t.last.get(`customType`),Q),navigation_valid:1}}function assertTranscriptNavigationValid(e){if(e===0)throw Error(`malformed JSON in transcript navigation; run openclaw doctor to inspect the agent database`)}var Z,Q,Se;function init_transcript_predicate_fields(){return(init_transcript_predicate_fields=e((()=>{Z=/* @__PURE__ */ new Set([`session`,`message`,`reset`,`compaction`,`custom_message`,`custom`]),Q=/* @__PURE__ */ new Set([`openclaw.runtime-context`,`openclaw.cache-ttl`]),Se=/* @__PURE__ */ new Set([`user`,`assistant`,`toolResult`,`system`])})))()}function readTranscriptStorageEncoding(e){if(l(e))return`UTF-8`;let t=a(e);if(!t)throw Error(`Transcript payload preparation requires admitted SQLite schema facts`);return t.textEncoding}function prepareTranscriptPayload(e,t,n,r=readTranscriptStorageEncoding(e),i){let a=Buffer.byteLength(t,`utf8`),o=r===`UTF-8`,s=identityPayload(t,o?a:null);if(l(e)||!o||a>4194304||t.includes(`\\u`)||t.includes(`\0`))return s;let c=_e();if(a<$||!t.isWellFormed())return s;let u=Buffer.from(t,`utf8`),d=c.compress(u,1,!0),f=a-Math.max(64,Math.ceil(a/10));if(d.byteLength>f)return s;if(i!==void 0)return d.byteLength+Buffer.byteLength(i,`utf8`)<=f?{...s,event_json:null,event_zstd:d,navigation_json:i}:s;let p;try{let e=n===void 0?JSON.parse(t):n;if(he([e]))return s;let r=projectSessionTranscriptReportFacts(e);p=JSON.stringify(r);let i=be[r.kind===`canonical`?r.entry.parentId===void 0?1:2:0];if(d.byteLength+Buffer.byteLength(p,`utf8`)+i>f)return s}catch{return s}let m=readTranscriptPayloadNavigation(e,t,p);return m===null||d.byteLength+Buffer.byteLength(m,`utf8`)>f?s:{...s,event_json:null,event_zstd:d,navigation_json:m}}function transcriptEventNavigationSql(e,t=`transcript_events`){return storedProjectionSql(e,`navigation`,h.ref(`${t}.event_json`),t)}function transcriptPredicateSql(e,t,n=`transcript_events`){let r=h.ref(`${n}.${t}`);if(l(e))return r;let i=h.ref(`${n}.navigation_type`),a=h.ref(`${n}.navigation_valid`),o=h.ref(`${n}.event_json`),s=h.ref(`${n}.navigation_json`),c=h`coalesce(${o}, ${D(e,s,h.lit(`$.navigation`),`json`)})`,u=M(e,c),d=h`CASE WHEN ${u} THEN ${c} ELSE '{}' END`,f;if(t===`navigation_valid`)f=h`coalesce(${u}, 0)`;else if(t===`navigation_display`)f=h`CASE WHEN json_type(${d}, '$.display') = 'true' THEN 1 ELSE 0 END`;else{let n=t===`navigation_custom_type`||t===`navigation_last_custom_type`,r=t===`message_role`?`$.message.role`:n?`$.customType`:`$.type`,i=t===`navigation_last_type`||t===`navigation_last_custom_type`?h`(SELECT value FROM json_each(${d}) WHERE key = ${h.lit(n?`customType`:`type`)} ORDER BY id DESC LIMIT 1)`:D(e,d,h.lit(r)),a=t===`message_role`?[`user`,`assistant`,`toolResult`,`system`]:n?[`openclaw.runtime-context`,`openclaw.cache-ttl`]:[`session`,`message`,`reset`,`compaction`,`custom_message`,`custom`];f=h`CASE WHEN ${i} IN (${h.join(a.map(e=>h.lit(e)))}) THEN ${i} END`}return h`CASE WHEN ${i} IS NOT NULL OR ${a} = 0
    THEN ${r} ELSE ${f} END`}function transcriptEventRunIdSql(e,t=`transcript_events`){let n=transcriptEventNavigationSql(e,t);return h`CASE WHEN ${O(e,n)}
    THEN ${D(e,n,h.lit(`$.message.__openclaw.runId`))} END`}function storedProjectionSql(e,t,n,r){let i=h.ref(`${r}.navigation_json`);return h`CASE WHEN ${i} IS NULL THEN ${n}
    ELSE ${D(e,i,h.val(`$.${t}`),`json`)} END`}function transcriptEventResetNavigationSql(e,t=`transcript_events`){return storedProjectionSql(e,`reset`,projectResetBoundaryNavigationSql(e,h.ref(`${t}.event_json`)),t)}function transcriptEventModelNavigationSql(e,t=`transcript_events`,n){return storedProjectionSql(e,`model`,projectModelContextNavigationSql(e,h.ref(`${t}.event_json`),n),t)}function transcriptEventDependencyNavigationSql(e,t,n=`event`){let r=transcriptPredicateSql(e,`navigation_type`,n),i=transcriptPredicateSql(e,`message_role`,n);return h`CASE
    WHEN ${r} IN ('custom', 'reset') OR ${r} IS NULL
      OR (${r} = 'message' AND ${t} = 0 AND ${i} = 'assistant')
    THEN ${transcriptEventModelNavigationSql(e,n)}
    ELSE '{}' END`}function transcriptEventModelBytesSql(e){let t=h.ref(`transcript_events.navigation_json`),n=h.ref(`transcript_events.event_json`);return h`CASE WHEN ${t} IS NULL
    THEN octet_length(${projectModelContextEventSql(e,n,h.lit(0))})
    ELSE ${D(e,t,h.lit(`$.modelBytes`),`number`)} END`}function transcriptEventRetainedModelBytesSql(e){let t=h.ref(`transcript_events.event_json`),n=h.ref(`transcript_events.navigation_json`),r=A(e,t,h.lit(`$.message.providerReplay`));return h`CASE
    WHEN ${n} IS NOT NULL
      THEN ${D(e,n,h.lit(`$.modelWithoutCheckpointBytes`),`number`)}
    WHEN CASE WHEN ${M(e,t)} THEN ${r} IS NOT NULL ELSE 1 END
      THEN octet_length(${projectModelContextEventSql(e,t,h.lit(1))}) END`}function transcriptEventWithoutCustomDataBytesSql(e,t=`transcript_events`){let n=h.ref(`${t}.navigation_json`),r=h.ref(`${t}.event_json`);return h`CASE WHEN ${n} IS NULL
    THEN octet_length(${T(e,r,[h.lit(`$.data`)])})
    ELSE ${D(e,n,h.lit(`$.withoutCustomDataBytes`),`number`)} END`}function transcriptEventUtf8BytesSql(e=`transcript_events`){return h.ref(`${e}.event_utf8_bytes`)}function isHistoricalTranscriptActiveFactsSchema(e){if(l(e)){let t=r(e);return t!==void 0&&t.version<41&&!t.catalog.some(e=>e.table===`session_transcript_active_event_facts`)}let t=a(e);return t!==void 0&&t.userVersion<41&&!t.tables.has(`session_transcript_active_event_facts`)}var $,identityPayload;function init_transcript_payload(){return(init_transcript_payload=e((()=>{m(),k(),i(),p(),c(),o(),ve(),s(),F(),init_session_model_context_projection(),init_session_transcript_report_facts(),init_transcript_payload_navigation(),ye(),init_transcript_predicate_fields(),$=1024,identityPayload=(e,t)=>({...deriveTranscriptPredicateFields(e),event_json:e,event_zstd:null,event_utf8_bytes:t,navigation_json:null})})))()}export{projectSessionModelContextEntry as A,projectPostgresModelContextRowsSql as C,projectSessionModelContextNavigation as D,init_session_model_context_navigation as E,projectModelContextMessages as M,init_session_model_context_entry as O,projectModelContextJson as S,projectTranscriptPayloadNavigationSql as T,decodeSessionTranscriptReportFacts as _,transcriptEventDependencyNavigationSql as a,init_session_model_context_projection as b,transcriptEventNavigationSql as c,transcriptEventRunIdSql as d,transcriptEventUtf8BytesSql as f,init_transcript_predicate_fields as g,assertTranscriptNavigationValid as h,readTranscriptStorageEncoding as i,init_model_context_message as j,isRetiredCompactionReplay as k,transcriptEventResetNavigationSql as l,transcriptPredicateSql as m,isHistoricalTranscriptActiveFactsSchema as n,transcriptEventModelBytesSql as o,transcriptEventWithoutCustomDataBytesSql as p,prepareTranscriptPayload as r,transcriptEventModelNavigationSql as s,init_transcript_payload as t,transcriptEventRetainedModelBytesSql as u,init_session_transcript_report_facts as v,projectTranscriptNavigationSql as w,projectModelContextEventSql as x,projectSessionTranscriptReportFacts as y};