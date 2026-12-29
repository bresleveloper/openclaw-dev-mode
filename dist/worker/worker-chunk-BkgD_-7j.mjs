import{n as e}from"./worker-chunk-Du4wjDfF.mjs";import{o as t,t as n}from"./worker-chunk-Bt9RKQgh.mjs";import{C as r,Et as i,h as a,m as o,wt as s,xt as c}from"./worker-chunk-Dsqzb0HM.mjs";import{n as l,r as u,t as d}from"./worker-chunk-KWLqrqbW.mjs";import{S as f,h as p,i as m,t as h,y as g}from"./worker-chunk-B_CAdOCr.mjs";import{c as ee,d as te,l as ne}from"./worker-chunk-CDVCYH1F.mjs";import{A as _,N as re,O as v,P as ie,Q as ae,X as oe,Z as y,b as se,d as ce,j as le,k as b,o as ue,rt as de,u as fe,y as pe}from"./worker-chunk-FCSHTV17.mjs";import{u as me}from"./worker-chunk-3yh-dFFS.mjs";import{C as x,c as he,i as ge,w as S}from"./worker-chunk-Drp2FYWI.mjs";import{n as _e,t as ve}from"./worker-chunk-844yixyL.mjs";import{n as ye,t as be}from"./worker-chunk-COvOEObK.mjs";import{S as xe,h as Se}from"./worker-chunk-DRXpFmF1.mjs";import{t as Ce}from"./worker-chunk-Bv8wZEst.mjs";import{i as we,r as Te}from"./worker-chunk-B01EJ80-.mjs";import{o as Ee,s as C}from"./worker-chunk-DhBTrSgL.mjs";import{a as w,n as De}from"./worker-chunk-PCF3CaHY.mjs";import{a as Oe,c as T,i as E,o as D,s as O}from"./worker-chunk-BP0jijHI.mjs";import{c as k,i as A,n as j,s as M}from"./worker-chunk-BYDcPiz9.mjs";import{f as ke,l as Ae,m as je}from"./worker-chunk-T_LvIIEX.mjs";import{n as Me,t as N}from"./worker-chunk-Zz_Onm8d.mjs";import{n as Ne,t as P}from"./worker-chunk-CflRi1lI.mjs";import{l as Pe}from"./worker-chunk-CE5digeU.mjs";import{n as F,r as I,t as Fe}from"./worker-chunk-hYzRzstW.mjs";import{_ as Ie,a as L,h as R,n as z,o as Le,p as Re,r as ze,s as Be,t as B,v as V}from"./worker-chunk-LjOZXPaT.mjs";import{B as H,C as Ve,D as He,L as Ue,O as We,S as U,T as Ge,U as W,V as Ke,W as qe,_ as Je,a as Ye,b as Xe,c as Ze,d as Qe,g as $e,i as et,j as G,p as tt,q as nt,r as rt,s as it,u as at,w as ot,y as st,z as ct}from"./worker-chunk-C5WlK56F.mjs";import{n as lt,t as ut}from"./worker-chunk-CzPQl02H.mjs";import{c as dt,h as ft,i as pt,m as mt,n as ht,r as gt,u as _t}from"./worker-chunk-CuIr44to.mjs";import"node:worker_threads";function stateEngineInput(){if(l())return d(`state`)}function init_openclaw_state_db_engine_input(){return(init_openclaw_state_db_engine_input=e((()=>{u()})))()}function withPostgresSchemaAdmissionRetry(e,t,n){try{return t()}catch(r){if(!(r instanceof z)||!S(e)||n?.()===!1||!e.isOpen||e.isTransaction)throw r;let a=Math.min(Date.now()+1e3,s()??1/0),o=performance.now()+Math.max(0,a-Date.now()),l=new Int32Array(new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT));return i({deadlineAtMs:a},()=>{for(let i=10;;i=Math.min(i*2,100)){c();let s=Math.min(o-performance.now(),a-Date.now());if(s<=0||(Atomics.wait(l,0,0,Math.min(i,s)),c(),performance.now()>=o||Date.now()>=a)||n?.()===!1||!e.isOpen||e.isTransaction)throw r;try{if(!b(e,{refresh:!0}))continue;return t()}catch(t){if(t instanceof Se&&(performance.now()>=o||Date.now()>=a))throw r;if(!(t instanceof z)||n?.()===!1||!e.isOpen||e.isTransaction)throw t}}})}}function init_openclaw_state_postgres_admission(){return(init_openclaw_state_postgres_admission=e((()=>{_(),x(),xe(),L()})))()}function isUnfencedUpdateDriver(e){let t=typeof e==`string`?(0,vt.parse)(e):null;return t!==null&&`${t.major}.${t.minor}.${t.patch}`==`2026.9.2`}function readStateSchemaPublicationBlocker(e,n=Date.now()){if(!M(e,`update_runs`))return;let r=E(e,D(e).selectFrom(`update_runs`).select([`run_id`,`before_json`,`status`,`updated_at_ms`,`finished_at_ms`]).where(e=>e.or([e.and([e(`status`,`=`,`running`),e(`updated_at_ms`,`>=`,n-ut)]),e.and([e(`status`,`!=`,`running`),e.or([e(`finished_at_ms`,`>`,n-K),e(`finished_at_ms`,`is`,null)])])])).orderBy(`run_id`)).rows,i;for(let e of r){let n=JSON.parse(e.before_json);if(!t(n)||typeof n.version!=`string`||!isUnfencedUpdateDriver(n.version))continue;let r=e.status===`running`?e.updated_at_ms+ut+1:e.finished_at_ms===null?null:e.finished_at_ms+K;(!i||r===null||i.publishAfterMs!==null&&r>i.publishAfterMs)&&(i={runId:e.run_id,updaterVersion:n.version,publishAfterMs:r})}return i}function resolveStateSchemaVersionToPublish(e,t=42){let n=ke(e);if(n>42)return n;let r=n<42&&readStateSchemaPublicationBlocker(e)!==void 0;if(r&&!M(e,`config_machine_state`))throw Error(`Shared state schema publication cannot be deferred without config_machine_state.`);r||t<42?writeStateSchemaContentVersion(e,t):advanceStateSchemaContentVersion(e,{toVersion:42});let i=r?n:42;return i===n?r&&ce(e):je(e,i),V(e,{userVersion:i,contentVersion:42,...t<42?{minReader:t}:{}}),i}function stateReaderFloor(e,t,n){if(S(e))return{};let r=n<t;return r&&j(e,`config_machine_state`,`min_reader INTEGER`),r||k(e,`config_machine_state`,`min_reader`)?{min_reader:r?n:null}:{}}function writeStateSchemaContentVersion(e,t=42){if(!S(e)&&Be(e)>42)return;let n=stateReaderFloor(e,42,t);E(e,D(e).insertInto(`config_machine_state`).values({state_key:B,value_json:`42`,...n,updated_at_ms:Date.now()}).onConflict(e=>e.column(`state_key`).doUpdateSet({value_json:`42`,...n,updated_at_ms:Date.now()}).where(e=>e.or([e(`config_machine_state.value_json`,`!=`,`42`),...n.min_reader===void 0?[]:n.min_reader===null?[e(`config_machine_state.min_reader`,`is not`,null)]:[e(`config_machine_state.min_reader`,`is`,null),e(`config_machine_state.min_reader`,`!=`,n.min_reader)]]))))}function advanceStateSchemaContentVersion(e,t){if(!M(e,`config_machine_state`))return;let n=stateReaderFloor(e,t.toVersion,t.minReader??t.toVersion);E(e,D(e).updateTable(`config_machine_state`).set({value_json:String(t.toVersion),...n}).where(`state_key`,`=`,B).$if(t.fromVersion!==void 0,e=>e.where(`value_json`,`=`,String(t.fromVersion))))}var vt,K;function init_openclaw_state_schema_publication(){return(init_openclaw_state_schema_publication=e((()=>{vt=Ce(),O(),x(),fe(),Ae(),lt(),R(),de(),me(),A(),L(),K=3e5})))()}var q;function init_runtime(){return(init_runtime=e((()=>{y(),q={get eagerSql(){let e=`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "acp_replay_events" (
  "session_id" text COLLATE "C" NOT NULL,
  "seq" bigint NOT NULL,
  "at" bigint NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "run_id" text COLLATE "C",
  "update_json" text COLLATE "C" NOT NULL,
  "estimated_bytes" bigint NOT NULL DEFAULT 0,
  PRIMARY KEY ("session_id", "seq")
);

CREATE TABLE "acp_replay_sessions" (
  "session_id" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "cwd" text COLLATE "C" NOT NULL,
  "complete" bigint NOT NULL,
  "created_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  "next_seq" bigint NOT NULL,
  "estimated_bytes" bigint NOT NULL DEFAULT 0,
  PRIMARY KEY ("session_id")
);

CREATE TABLE "acp_sessions" (
  "session_key" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C",
  "backend" text COLLATE "C" NOT NULL,
  "agent" text COLLATE "C" NOT NULL,
  "runtime_session_name" text COLLATE "C" NOT NULL,
  "identity_json" text COLLATE "C",
  "resume_agent_session_id" text COLLATE "C",
  "resume_acpx_session_id" text COLLATE "C",
  "mode" text COLLATE "C" NOT NULL,
  "runtime_options_json" text COLLATE "C",
  "cwd" text COLLATE "C",
  "state" text COLLATE "C" NOT NULL,
  "last_activity_at" bigint NOT NULL,
  "last_error" text COLLATE "C",
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("session_key")
);

CREATE TABLE "agent_database_leases" (
  "lease_id" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "path" text COLLATE "C" NOT NULL,
  "owner_pid" bigint NOT NULL,
  "owner_start_time" bigint,
  "opened_at" bigint NOT NULL,
  "provenance" text COLLATE "C",
  PRIMARY KEY ("lease_id")
);

CREATE TABLE "agent_databases" (
  "agent_id" text COLLATE "C" NOT NULL,
  "path" text COLLATE "C" NOT NULL,
  "schema_version" bigint NOT NULL,
  "last_seen_at" bigint NOT NULL,
  "size_bytes" bigint,
  PRIMARY KEY ("agent_id", "path")
);

CREATE TABLE "apns_registration_tombstones" (
  "node_id" text COLLATE "C" NOT NULL,
  "deleted_at_ms" bigint NOT NULL,
  PRIMARY KEY ("node_id")
);

CREATE TABLE "apns_registrations" (
  "node_id" text COLLATE "C" NOT NULL,
  "transport" text COLLATE "C" NOT NULL,
  "token" text COLLATE "C",
  "relay_handle" text COLLATE "C",
  "send_grant" text COLLATE "C",
  "installation_id" text COLLATE "C",
  "relay_origin" text COLLATE "C",
  "topic" text COLLATE "C" NOT NULL,
  "environment" text COLLATE "C" NOT NULL,
  "distribution" text COLLATE "C",
  "token_debug_suffix" text COLLATE "C",
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("node_id")
);

CREATE TABLE "audit_events" (
  "sequence" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "event_id" text COLLATE "C" NOT NULL,
  "source_id" text COLLATE "C" NOT NULL,
  "schema_version" bigint NOT NULL DEFAULT 1,
  "source_sequence" bigint NOT NULL,
  "occurred_at" bigint NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "action" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "error_code" text COLLATE "C",
  "actor_type" text COLLATE "C" NOT NULL,
  "actor_id" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C",
  "session_key" text COLLATE "C",
  "session_id" text COLLATE "C",
  "run_id" text COLLATE "C",
  "tool_call_id" text COLLATE "C",
  "tool_name" text COLLATE "C",
  "direction" text COLLATE "C",
  "channel" text COLLATE "C",
  "conversation_kind" text COLLATE "C",
  "message_outcome" text COLLATE "C",
  "reason_code" text COLLATE "C",
  "delivery_kind" text COLLATE "C",
  "failure_stage" text COLLATE "C",
  "duration_ms" bigint,
  "result_count" bigint,
  "account_ref" text COLLATE "C",
  "conversation_ref" text COLLATE "C",
  "message_ref" text COLLATE "C",
  "target_ref" text COLLATE "C",
  PRIMARY KEY ("sequence"),
  UNIQUE ("event_id"),
  UNIQUE ("source_id")
);

CREATE TABLE "audit_identity_keys" (
  "id" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "key_id" text COLLATE "C" NOT NULL,
  "key" bytea NOT NULL,
  "created_at" bigint NOT NULL,
  PRIMARY KEY ("id"),
  CHECK (("id" = 1))
);

CREATE TABLE "backup_runs" (
  "id" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  "archive_path" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "manifest_json" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("id")
);

CREATE TABLE "capture_blobs" (
  "blob_id" text COLLATE "C" NOT NULL,
  "content_type" text COLLATE "C",
  "encoding" text COLLATE "C" NOT NULL,
  "size_bytes" bigint NOT NULL,
  "sha256" text COLLATE "C" NOT NULL,
  "data" bytea NOT NULL,
  "created_at" bigint NOT NULL,
  PRIMARY KEY ("blob_id")
);

CREATE TABLE "capture_events" (
  "id" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "session_id" text COLLATE "C" NOT NULL,
  "ts" bigint NOT NULL,
  "source_scope" text COLLATE "C" NOT NULL,
  "source_process" text COLLATE "C" NOT NULL,
  "protocol" text COLLATE "C" NOT NULL,
  "direction" text COLLATE "C" NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "flow_id" text COLLATE "C" NOT NULL,
  "method" text COLLATE "C",
  "host" text COLLATE "C",
  "path" text COLLATE "C",
  "status" bigint,
  "close_code" bigint,
  "content_type" text COLLATE "C",
  "headers_json" text COLLATE "C",
  "data_text" text COLLATE "C",
  "data_blob_id" text COLLATE "C",
  "data_sha256" text COLLATE "C",
  "error_text" text COLLATE "C",
  "meta_json" text COLLATE "C",
  PRIMARY KEY ("id")
);

CREATE TABLE "capture_sessions" (
  "id" text COLLATE "C" NOT NULL,
  "started_at" bigint NOT NULL,
  "ended_at" bigint,
  "mode" text COLLATE "C" NOT NULL,
  "source_scope" text COLLATE "C" NOT NULL,
  "source_process" text COLLATE "C" NOT NULL,
  "proxy_url" text COLLATE "C",
  PRIMARY KEY ("id")
);

CREATE TABLE "channel_ingress_events" (
  "queue_name" text COLLATE "C" NOT NULL,
  "event_id" text COLLATE "C" NOT NULL,
  "channel_id" text COLLATE "C" NOT NULL,
  "account_id" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "lane_key" text COLLATE "C",
  "payload_json" text COLLATE "C" NOT NULL,
  "metadata_json" text COLLATE "C",
  "received_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  "claim_token" text COLLATE "C",
  "claim_owner" text COLLATE "C",
  "claimed_at" bigint,
  "attempts" bigint NOT NULL DEFAULT 0,
  "last_attempt_at" bigint,
  "last_error" text COLLATE "C",
  "failed_reason" text COLLATE "C",
  "failed_at" bigint,
  "completed_at" bigint,
  "completed_metadata_json" text COLLATE "C",
  PRIMARY KEY ("queue_name", "event_id")
);

CREATE TABLE "channel_pairing_allow_entries" (
  "channel_key" text COLLATE "C" NOT NULL,
  "account_id" text COLLATE "C" NOT NULL,
  "entry" text COLLATE "C" NOT NULL,
  "sort_order" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("channel_key", "account_id", "entry")
);

CREATE TABLE "channel_pairing_requests" (
  "channel_key" text COLLATE "C" NOT NULL,
  "account_id" text COLLATE "C" NOT NULL,
  "request_id" text COLLATE "C" NOT NULL,
  "code" text COLLATE "C" NOT NULL,
  "created_at" text COLLATE "C" NOT NULL,
  "last_seen_at" text COLLATE "C" NOT NULL,
  "meta_json" text COLLATE "C",
  PRIMARY KEY ("channel_key", "account_id", "request_id")
);

CREATE TABLE "clawhub_promotion_claims" (
  "slug" text COLLATE "C" NOT NULL,
  "provider" text COLLATE "C",
  "model_keys_json" text COLLATE "C" NOT NULL,
  "ends_at_ms" bigint NOT NULL,
  "claimed_at_ms" bigint NOT NULL,
  PRIMARY KEY ("slug")
);

CREATE TABLE "config_health_entries" (
  "config_path" text COLLATE "C" NOT NULL,
  "last_known_good_json" text COLLATE "C",
  "last_promoted_good_json" text COLLATE "C",
  "last_observed_suspicious_signature" text COLLATE "C",
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("config_path")
);

CREATE TABLE "config_machine_state" (
  "state_key" text COLLATE "C" NOT NULL,
  "value_json" text COLLATE "C" NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("state_key")
);

CREATE TABLE "cron_job_scratch" (
  "store_key" text COLLATE "C" NOT NULL,
  "job_id" text COLLATE "C" NOT NULL,
  "content" text COLLATE "C",
  "revision" bigint NOT NULL,
  "source_sha256" text COLLATE "C",
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("store_key", "job_id"),
  CHECK (("revision" >= 1)),
  CHECK ("content" IS NULL OR (octet_length(convert_to("content", 'UTF8')) <= 262144))
);

CREATE TABLE "cron_jobs" (
  "store_key" text COLLATE "C" NOT NULL,
  "job_id" text COLLATE "C" NOT NULL,
  "declaration_key" text COLLATE "C",
  "owner_agent_id" text COLLATE "C",
  "name" text COLLATE "C" NOT NULL,
  "description" text COLLATE "C",
  "enabled" bigint NOT NULL,
  "agent_id" text COLLATE "C",
  "payload_kind" text COLLATE "C" NOT NULL,
  "job_json" text COLLATE "C" NOT NULL,
  "grant_definition_revision" text COLLATE "C",
  "grant_definition_generation" bigint,
  "grant_definition_updated_at" bigint,
  "state_json" text COLLATE "C" NOT NULL DEFAULT '{}',
  "runtime_updated_at_ms" bigint,
  "schedule_identity" text COLLATE "C",
  "sort_order" bigint NOT NULL DEFAULT 0,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("store_key", "job_id")
);

CREATE TABLE "current_conversation_bindings" (
  "binding_key" text COLLATE "C" NOT NULL,
  "binding_id" text COLLATE "C" NOT NULL,
  "target_session_key" text COLLATE "C" NOT NULL,
  "channel" text COLLATE "C" NOT NULL,
  "account_id" text COLLATE "C" NOT NULL,
  "conversation_kind" text COLLATE "C" NOT NULL,
  "parent_conversation_id" text COLLATE "C",
  "conversation_id" text COLLATE "C" NOT NULL,
  "target_kind" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "bound_at" bigint NOT NULL,
  "expires_at" bigint,
  "metadata_json" text COLLATE "C",
  "record_json" text COLLATE "C" NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("binding_key")
);

CREATE TABLE "delivery_queue_entries" (
  "queue_name" text COLLATE "C" NOT NULL,
  "id" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "entry_kind" text COLLATE "C",
  "session_key" text COLLATE "C",
  "channel" text COLLATE "C",
  "target" text COLLATE "C",
  "account_id" text COLLATE "C",
  "retry_count" bigint NOT NULL DEFAULT 0,
  "last_attempt_at" bigint,
  "last_error" text COLLATE "C",
  "recovery_state" text COLLATE "C",
  "platform_send_started_at" bigint,
  "entry_json" text COLLATE "C" NOT NULL,
  "retention_id_prefix" text COLLATE "C",
  "retention_max_age_ms" bigint,
  "retention_max_entries" bigint,
  "enqueued_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  "failed_at" bigint,
  PRIMARY KEY ("queue_name", "id")
);

CREATE TABLE "device_bootstrap_tokens" (
  "token_key" text COLLATE "C" NOT NULL,
  "token" text COLLATE "C" NOT NULL,
  "setup_id" text COLLATE "C",
  "ts" bigint NOT NULL,
  "device_id" text COLLATE "C",
  "public_key" text COLLATE "C",
  "profile_json" text COLLATE "C",
  "redeemed_profile_json" text COLLATE "C",
  "pending_profile_json" text COLLATE "C",
  "issued_at_ms" bigint NOT NULL,
  "last_used_at_ms" bigint,
  PRIMARY KEY ("token_key")
);

CREATE TABLE "device_pairing_paired" (
  "device_id" text COLLATE "C" NOT NULL,
  "public_key" text COLLATE "C" NOT NULL,
  "display_name" text COLLATE "C",
  "operator_label" text COLLATE "C",
  "platform" text COLLATE "C",
  "device_family" text COLLATE "C",
  "client_id" text COLLATE "C",
  "client_mode" text COLLATE "C",
  "browser_origin" text COLLATE "C",
  "role" text COLLATE "C",
  "roles_json" text COLLATE "C",
  "scopes_json" text COLLATE "C",
  "approved_scopes_json" text COLLATE "C",
  "remote_ip" text COLLATE "C",
  "tokens_json" text COLLATE "C",
  "approved_via" text COLLATE "C",
  "node_surface_json" text COLLATE "C",
  "pending_node_surface_json" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "approved_at_ms" bigint NOT NULL,
  "last_seen_at_ms" bigint,
  "last_seen_reason" text COLLATE "C",
  PRIMARY KEY ("device_id")
);

CREATE TABLE "device_pairing_pending" (
  "request_id" text COLLATE "C" NOT NULL,
  "device_id" text COLLATE "C" NOT NULL,
  "public_key" text COLLATE "C" NOT NULL,
  "display_name" text COLLATE "C",
  "platform" text COLLATE "C",
  "device_family" text COLLATE "C",
  "client_id" text COLLATE "C",
  "client_mode" text COLLATE "C",
  "browser_origin" text COLLATE "C",
  "role" text COLLATE "C",
  "roles_json" text COLLATE "C",
  "scopes_json" text COLLATE "C",
  "remote_ip" text COLLATE "C",
  "silent" bigint,
  "is_repair" bigint,
  "ts" bigint NOT NULL,
  "refreshed_at_ms" bigint,
  PRIMARY KEY ("request_id")
);

CREATE TABLE "diagnostic_events" (
  "scope" text COLLATE "C" NOT NULL,
  "event_key" text COLLATE "C" NOT NULL,
  "payload_json" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  "sequence" bigint NOT NULL DEFAULT 0,
  PRIMARY KEY ("scope", "event_key")
);

CREATE TABLE "exec_approvals_config" (
  "config_key" text COLLATE "C" NOT NULL,
  "raw_json" text COLLATE "C" NOT NULL,
  "socket_path" text COLLATE "C",
  "has_socket_token" bigint NOT NULL,
  "default_security" text COLLATE "C",
  "default_ask" text COLLATE "C",
  "default_ask_fallback" text COLLATE "C",
  "auto_allow_skills" bigint,
  "agent_count" bigint NOT NULL,
  "allowlist_count" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("config_key")
);

CREATE TABLE "flow_runs" (
  "flow_id" text COLLATE "C" NOT NULL,
  "shape" text COLLATE "C",
  "sync_mode" text COLLATE "C" NOT NULL DEFAULT 'managed',
  "owner_key" text COLLATE "C" NOT NULL,
  "requester_origin_json" text COLLATE "C",
  "controller_id" text COLLATE "C",
  "revision" bigint NOT NULL DEFAULT 0,
  "status" text COLLATE "C" NOT NULL,
  "notify_policy" text COLLATE "C" NOT NULL,
  "goal" text COLLATE "C" NOT NULL,
  "current_step" text COLLATE "C",
  "blocked_task_id" text COLLATE "C",
  "blocked_summary" text COLLATE "C",
  "state_json" text COLLATE "C",
  "wait_json" text COLLATE "C",
  "cancel_requested_at" bigint,
  "created_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  "ended_at" bigint,
  PRIMARY KEY ("flow_id")
);

CREATE TABLE "gateway_boot_lifecycle" (
  "boot_id" text COLLATE "C" NOT NULL,
  "pid" bigint NOT NULL,
  "started_at_ms" bigint NOT NULL,
  "completed_at_ms" bigint,
  "outcome" text COLLATE "C",
  "startup_reason" text COLLATE "C",
  "reason" text COLLATE "C",
  PRIMARY KEY ("boot_id")
);

CREATE TABLE "gateway_restart_handoff" (
  "handoff_key" text COLLATE "C" NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "version" bigint NOT NULL,
  "intent_id" text COLLATE "C" NOT NULL,
  "pid" bigint NOT NULL,
  "process_instance_id" text COLLATE "C",
  "created_at" bigint NOT NULL,
  "expires_at" bigint NOT NULL,
  "reason" text COLLATE "C",
  "restart_trace_started_at" bigint,
  "restart_trace_last_at" bigint,
  "source" text COLLATE "C" NOT NULL,
  "restart_kind" text COLLATE "C" NOT NULL,
  "supervisor_mode" text COLLATE "C" NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("handoff_key")
);

CREATE TABLE "gateway_restart_intent" (
  "intent_key" text COLLATE "C" NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "pid" bigint NOT NULL,
  "created_at" bigint NOT NULL,
  "reason" text COLLATE "C",
  "force" bigint,
  "wait_ms" bigint,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("intent_key")
);

CREATE TABLE "gateway_restart_sentinel" (
  "sentinel_key" text COLLATE "C" NOT NULL,
  "version" bigint NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "ts" bigint NOT NULL,
  "session_key" text COLLATE "C",
  "thread_id" text COLLATE "C",
  "delivery_channel" text COLLATE "C",
  "delivery_to" text COLLATE "C",
  "delivery_account_id" text COLLATE "C",
  "message" text COLLATE "C",
  "continuation_json" text COLLATE "C",
  "doctor_hint" text COLLATE "C",
  "stats_json" text COLLATE "C",
  "payload_json" text COLLATE "C" NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("sentinel_key")
);

CREATE TABLE "macos_port_guardian_records" (
  "pid" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "port" bigint NOT NULL,
  "command" text COLLATE "C" NOT NULL,
  "mode" text COLLATE "C" NOT NULL,
  "timestamp" double precision NOT NULL,
  PRIMARY KEY ("pid")
);

CREATE TABLE "managed_outgoing_image_records" (
  "attachment_id" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C",
  "message_id" text COLLATE "C",
  "created_at" text COLLATE "C" NOT NULL,
  "updated_at" text COLLATE "C",
  "retention_class" text COLLATE "C",
  "alt" text COLLATE "C" NOT NULL,
  "original_media_root" text COLLATE "C" NOT NULL,
  "original_media_id" text COLLATE "C" NOT NULL,
  "original_media_subdir" text COLLATE "C" NOT NULL,
  "original_content_type" text COLLATE "C" NOT NULL,
  "original_width" bigint,
  "original_height" bigint,
  "original_size_bytes" bigint,
  "original_filename" text COLLATE "C",
  "record_json" text COLLATE "C" NOT NULL,
  "cleanup_pending" bigint NOT NULL DEFAULT 0,
  PRIMARY KEY ("attachment_id"),
  CHECK (("cleanup_pending" IN (0, 1)))
);

CREATE TABLE "mcp_oauth_stores" (
  "store_key" text COLLATE "C" NOT NULL,
  "format_version" bigint NOT NULL,
  "store_json" text COLLATE "C" NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("store_key"),
  CHECK (("format_version" = 1))
);

CREATE TABLE "meeting_transcript_sessions" (
  "started_at_ms" bigint,
  "session_id" text COLLATE "C" NOT NULL,
  "started_at" text COLLATE "C" NOT NULL,
  "selector" text COLLATE "C" NOT NULL,
  "export_key" text COLLATE "C" NOT NULL,
  "session_slug" text COLLATE "C" NOT NULL,
  "provider_id" text COLLATE "C" NOT NULL,
  "title" text COLLATE "C",
  "source_json" text COLLATE "C" NOT NULL,
  "source_account_id" text COLLATE "C",
  "source_guild_id" text COLLATE "C",
  "source_channel_id" text COLLATE "C",
  "source_meeting_url" text COLLATE "C",
  "source_thread_ts" text COLLATE "C",
  "source_file_id" text COLLATE "C",
  "stopped_at" text COLLATE "C",
  "metadata_json" text COLLATE "C",
  "metadata_agent_id" text COLLATE "C",
  "export_manifest_json" text COLLATE "C" NOT NULL DEFAULT '{}',
  "export_pending_json" text COLLATE "C" NOT NULL DEFAULT '[]',
  "next_utterance_seq" bigint NOT NULL DEFAULT 0,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("session_id", "started_at"),
  CHECK (("next_utterance_seq" >= 0)),
  CHECK (("created_at_ms" >= 0)),
  CHECK (("updated_at_ms" >= 0)),
  UNIQUE ("selector")
);

CREATE TABLE "meeting_transcript_summaries" (
  "session_id" text COLLATE "C" NOT NULL,
  "session_started_at" text COLLATE "C" NOT NULL,
  "generated_at" text COLLATE "C",
  "summary_json" text COLLATE "C",
  "overview" text COLLATE "C",
  "markdown" text COLLATE "C",
  "utterance_count" bigint NOT NULL,
  PRIMARY KEY ("session_id", "session_started_at"),
  CHECK (("utterance_count" >= 0)),
  CHECK ("summary_json" IS NOT NULL OR "markdown" IS NOT NULL)
);

CREATE TABLE "meeting_transcript_utterances" (
  "session_id" text COLLATE "C" NOT NULL,
  "session_started_at" text COLLATE "C" NOT NULL,
  "sequence" bigint NOT NULL,
  "utterance_id" text COLLATE "C",
  "started_at" text COLLATE "C",
  "ended_at" text COLLATE "C",
  "speaker_id" text COLLATE "C",
  "speaker_label" text COLLATE "C",
  "text" text COLLATE "C" NOT NULL,
  "final" bigint,
  "metadata_json" text COLLATE "C",
  PRIMARY KEY ("session_id", "session_started_at", "sequence"),
  CHECK (("sequence" >= 0)),
  CHECK (("final" IN (0, 1)))
);

CREATE TABLE "migration_runs" (
  "id" text COLLATE "C" NOT NULL,
  "started_at" bigint NOT NULL,
  "finished_at" bigint,
  "status" text COLLATE "C" NOT NULL,
  "report_json" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("id")
);

CREATE TABLE "migration_sources" (
  "source_key" text COLLATE "C" NOT NULL,
  "migration_kind" text COLLATE "C" NOT NULL,
  "source_path" text COLLATE "C" NOT NULL,
  "target_table" text COLLATE "C" NOT NULL,
  "source_sha256" text COLLATE "C",
  "source_size_bytes" bigint,
  "source_record_count" bigint,
  "last_run_id" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "imported_at" bigint NOT NULL,
  "removed_source" bigint NOT NULL DEFAULT 0,
  "report_json" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("source_key")
);

CREATE TABLE "native_hook_relay_bridges" (
  "relay_id" text COLLATE "C" NOT NULL,
  "pid" bigint NOT NULL,
  "hostname" text COLLATE "C" NOT NULL,
  "port" bigint NOT NULL,
  "token" text COLLATE "C" NOT NULL,
  "expires_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("relay_id")
);

CREATE TABLE "official_external_plugin_catalog_snapshots" (
  "feed_url" text COLLATE "C" NOT NULL,
  "body" text COLLATE "C" NOT NULL,
  "status" bigint NOT NULL,
  "etag" text COLLATE "C",
  "last_modified" text COLLATE "C",
  "checksum" text COLLATE "C" NOT NULL,
  "saved_at" text COLLATE "C" NOT NULL,
  "trust_mode" text COLLATE "C",
  "trust_key_id" text COLLATE "C",
  "trust_signature_count" bigint,
  "trust_threshold" bigint,
  "trust_verified_at" text COLLATE "C",
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("feed_url")
);

CREATE TABLE "operator_approvals" (
  "cursor_id" bigint NOT NULL,
  "approval_id" text COLLATE "C" NOT NULL,
  "resolution_ref" text COLLATE "C" NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "presentation_json" text COLLATE "C" NOT NULL,
  "requested_by_device_id" text COLLATE "C",
  "requested_by_client_id" text COLLATE "C",
  "requested_by_device_token_auth" bigint NOT NULL DEFAULT 0,
  "reviewer_device_ids_json" text COLLATE "C" NOT NULL,
  "source_agent_id" text COLLATE "C",
  "source_session_key" text COLLATE "C",
  "source_session_id" text COLLATE "C",
  "source_run_id" text COLLATE "C",
  "source_tool_call_id" text COLLATE "C",
  "source_tool_name" text COLLATE "C",
  "audience_session_keys_json" text COLLATE "C" NOT NULL,
  "runtime_epoch" text COLLATE "C" NOT NULL,
  "created_at_ms" bigint NOT NULL,
  "expires_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  "decision" text COLLATE "C",
  "terminal_reason" text COLLATE "C",
  "resolved_at_ms" bigint,
  "resolver_kind" text COLLATE "C",
  "resolver_id" text COLLATE "C",
  "consumed_at_ms" bigint,
  "consumed_by" text COLLATE "C",
  "requested_by_profile_id" text COLLATE "C",
  PRIMARY KEY ("approval_id"),
  CHECK ((char_length("approval_id") > 0) AND ("approval_id" NOT IN ('.', '..'))),
  CHECK ((char_length("resolution_ref") = 43) AND ("resolution_ref" COLLATE "C" !~ '\\A.*[^A-Za-z0-9_-].*\\Z')),
  CHECK (("kind" IN ('exec', 'plugin', 'system-agent'))),
  CHECK (("status" IN ('pending', 'allowed', 'denied', 'expired', 'cancelled'))),
  CHECK (("decision" IN ('allow-once', 'allow-always', 'deny'))),
  CHECK (("terminal_reason" IN ('user', 'timeout', 'malformed-verdict', 'no-route', 'run-aborted', 'gateway-restart', 'storage-corrupt'))),
  CHECK (("resolver_kind" IN ('device', 'channel', 'runtime', 'system'))),
  CHECK (("expires_at_ms" >= "created_at_ms")),
  CHECK (("updated_at_ms" >= "created_at_ms")),
  CHECK ("resolved_at_ms" IS NULL OR ("resolved_at_ms" >= "created_at_ms")),
  CHECK ("resolved_at_ms" IS NULL OR ("resolved_at_ms" <= "updated_at_ms")),
  CHECK ("consumed_at_ms" IS NULL OR ("consumed_at_ms" >= "resolved_at_ms")),
  CHECK ("consumed_at_ms" IS NULL OR ("consumed_at_ms" <= "updated_at_ms")),
  CHECK (("requested_by_device_token_auth" IN (0, 1))),
  CHECK ((("status" = 'pending') AND "decision" IS NULL AND "terminal_reason" IS NULL AND "resolved_at_ms" IS NULL AND "resolver_kind" IS NULL AND "resolver_id" IS NULL AND "consumed_at_ms" IS NULL AND "consumed_by" IS NULL) OR (("status" = 'allowed') AND ("decision" IN ('allow-once', 'allow-always')) AND ("terminal_reason" = 'user') AND "resolved_at_ms" IS NOT NULL AND "resolver_kind" IS NOT NULL) OR (("status" = 'denied') AND ("decision" = 'deny') AND ("terminal_reason" IN ('user', 'malformed-verdict', 'no-route', 'storage-corrupt')) AND "resolved_at_ms" IS NOT NULL AND "resolver_kind" IS NOT NULL AND "consumed_at_ms" IS NULL AND "consumed_by" IS NULL) OR (("status" = 'expired') AND ("decision" = 'deny') AND ("terminal_reason" = 'timeout') AND "resolved_at_ms" IS NOT NULL AND "resolver_kind" IS NOT NULL AND "consumed_at_ms" IS NULL AND "consumed_by" IS NULL) OR (("status" = 'cancelled') AND ("decision" = 'deny') AND ("terminal_reason" IN ('run-aborted', 'gateway-restart')) AND "resolved_at_ms" IS NOT NULL AND "resolver_kind" IS NOT NULL AND "consumed_at_ms" IS NULL AND "consumed_by" IS NULL)),
  CHECK (("consumed_at_ms" IS NULL AND "consumed_by" IS NULL) OR (("status" = 'allowed') AND ("decision" = 'allow-once') AND "consumed_at_ms" IS NOT NULL AND "consumed_by" IS NOT NULL))
);

CREATE TABLE "outbound_media_provenance" (
  "realpath" text COLLATE "C" NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "version" bigint NOT NULL,
  "sha256" text COLLATE "C" NOT NULL,
  "size_bytes" bigint NOT NULL,
  "created_at_ms" bigint NOT NULL,
  PRIMARY KEY ("realpath")
);

CREATE TABLE "plugin_binding_approvals" (
  "plugin_root" text COLLATE "C" NOT NULL,
  "channel" text COLLATE "C" NOT NULL,
  "account_id" text COLLATE "C" NOT NULL,
  "plugin_id" text COLLATE "C" NOT NULL,
  "plugin_name" text COLLATE "C",
  "approved_at" bigint NOT NULL,
  PRIMARY KEY ("plugin_root", "channel", "account_id")
);

CREATE TABLE "plugin_blob_entries" (
  "plugin_id" text COLLATE "C" NOT NULL,
  "namespace" text COLLATE "C" NOT NULL,
  "entry_key" text COLLATE "C" NOT NULL,
  "metadata_json" text COLLATE "C" NOT NULL,
  "blob" bytea NOT NULL,
  "created_at" bigint NOT NULL,
  "expires_at" bigint,
  PRIMARY KEY ("plugin_id", "namespace", "entry_key")
);

CREATE TABLE "plugin_state_entries" (
  "plugin_id" text COLLATE "C" NOT NULL,
  "namespace" text COLLATE "C" NOT NULL,
  "entry_key" text COLLATE "C" NOT NULL,
  "value_json" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  "expires_at" bigint,
  PRIMARY KEY ("plugin_id", "namespace", "entry_key")
);

CREATE TABLE "sandbox_registry_entries" (
  "registry_kind" text COLLATE "C" NOT NULL,
  "container_name" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C",
  "backend_id" text COLLATE "C",
  "runtime_label" text COLLATE "C",
  "image" text COLLATE "C",
  "created_at_ms" bigint,
  "last_used_at_ms" bigint,
  "config_label_kind" text COLLATE "C",
  "config_hash" text COLLATE "C",
  "cdp_port" bigint,
  "no_vnc_port" bigint,
  "entry_json" text COLLATE "C" NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("registry_kind", "container_name")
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

CREATE TABLE "session_groups" (
  "name" text COLLATE "C" NOT NULL,
  "position" bigint NOT NULL,
  "created_at" bigint NOT NULL,
  "cwd" text COLLATE "C",
  "worktree" bigint,
  PRIMARY KEY ("name")
);

CREATE TABLE "session_state_events" (
  "sequence" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "dedupe_key" text COLLATE "C",
  "session_key" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C",
  "agent_id" text COLLATE "C" NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "actor_type" text COLLATE "C" NOT NULL,
  "actor_id" text COLLATE "C",
  "run_id" text COLLATE "C",
  "occurred_at" bigint NOT NULL,
  "summary" text COLLATE "C" NOT NULL,
  "payload_json" text COLLATE "C",
  PRIMARY KEY ("sequence"),
  UNIQUE ("dedupe_key")
);

CREATE TABLE "session_state_heads" (
  "session_key" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "last_sequence" bigint NOT NULL,
  "pruned_max_sequence" bigint NOT NULL DEFAULT 0,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("session_key", "agent_id")
);

CREATE TABLE "session_upstream_links" (
  "session_key" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "catalog_id" text COLLATE "C" NOT NULL,
  "host_id" text COLLATE "C" NOT NULL,
  "thread_id" text COLLATE "C" NOT NULL,
  "upstream_kind" text COLLATE "C" NOT NULL,
  "upstream_ref_json" text COLLATE "C",
  "last_marker_json" text COLLATE "C",
  "last_scanned_at" bigint,
  "created_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("session_key", "agent_id")
);

CREATE TABLE "session_watch_cursors" (
  "watcher_session_key" text COLLATE "C" NOT NULL,
  "watcher_store_path" text COLLATE "C",
  "target_session_key" text COLLATE "C" NOT NULL,
  "last_seen_sequence" bigint NOT NULL DEFAULT 0,
  "notified_sequence" bigint NOT NULL DEFAULT 0,
  "material_sequence" bigint NOT NULL DEFAULT 0,
  "provenance" text COLLATE "C" NOT NULL DEFAULT 'explicit',
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("watcher_session_key", "target_session_key"),
  CHECK (("provenance" IN ('explicit', 'ambient-group')))
);

CREATE TABLE "skill_upload_chunks" (
  "upload_id" text COLLATE "C" NOT NULL,
  "byte_offset" bigint NOT NULL,
  "size_bytes" bigint NOT NULL,
  "chunk_blob" bytea NOT NULL,
  PRIMARY KEY ("upload_id", "byte_offset"),
  CHECK (("byte_offset" >= 0)),
  CHECK (("size_bytes" > 0)),
  CHECK ((octet_length("chunk_blob") = "size_bytes"))
);

CREATE TABLE "skill_uploads" (
  "upload_id" text COLLATE "C" NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "slug" text COLLATE "C" NOT NULL,
  "force" bigint NOT NULL,
  "size_bytes" bigint NOT NULL,
  "sha256" text COLLATE "C",
  "actual_sha256" text COLLATE "C",
  "received_bytes" bigint NOT NULL,
  "archive_blob" bytea NOT NULL,
  "created_at" bigint NOT NULL,
  "expires_at" bigint NOT NULL,
  "committed" bigint NOT NULL,
  "committed_at" bigint,
  "idempotency_key_hash" text COLLATE "C",
  PRIMARY KEY ("upload_id"),
  UNIQUE ("idempotency_key_hash")
);

CREATE TABLE "skill_usage" (
  "skill_file" text COLLATE "C" NOT NULL,
  "skill_key" text COLLATE "C" NOT NULL,
  "skill_name" text COLLATE "C" NOT NULL,
  "skill_source" text COLLATE "C" NOT NULL,
  "first_used_at_ms" bigint NOT NULL,
  "last_used_at_ms" bigint NOT NULL,
  "use_count" bigint NOT NULL,
  "last_agent_id" text COLLATE "C",
  PRIMARY KEY ("skill_file")
);

CREATE TABLE "state_leases" (
  "scope" text COLLATE "C" NOT NULL,
  "lease_key" text COLLATE "C" NOT NULL,
  "owner" text COLLATE "C" NOT NULL,
  "expires_at" bigint,
  "heartbeat_at" bigint,
  "payload_json" text COLLATE "C",
  "created_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("scope", "lease_key")
);

CREATE TABLE "subagent_runs" (
  "run_id" text COLLATE "C" NOT NULL,
  "child_session_key" text COLLATE "C" NOT NULL,
  "controller_session_key" text COLLATE "C",
  "controller_store_path" text COLLATE "C",
  "requester_session_key" text COLLATE "C" NOT NULL,
  "requester_store_path" text COLLATE "C",
  "created_at" bigint NOT NULL,
  "payload_json" text COLLATE "C" NOT NULL DEFAULT '{}',
  PRIMARY KEY ("run_id")
);

CREATE TABLE "task_delivery_state" (
  "task_id" text COLLATE "C" NOT NULL,
  "requester_origin_json" text COLLATE "C",
  "last_notified_event_at" bigint,
  PRIMARY KEY ("task_id")
);

CREATE TABLE "task_runs" (
  "task_id" text COLLATE "C" NOT NULL,
  "runtime" text COLLATE "C" NOT NULL,
  "task_kind" text COLLATE "C",
  "source_id" text COLLATE "C",
  "requester_session_key" text COLLATE "C",
  "owner_key" text COLLATE "C" NOT NULL,
  "scope_kind" text COLLATE "C" NOT NULL,
  "child_session_key" text COLLATE "C",
  "parent_flow_id" text COLLATE "C",
  "parent_task_id" text COLLATE "C",
  "agent_id" text COLLATE "C",
  "requester_agent_id" text COLLATE "C",
  "run_id" text COLLATE "C",
  "execution_owner_host" text COLLATE "C",
  "execution_owner_pid" bigint,
  "execution_owner_start_identity" bigint,
  "label" text COLLATE "C",
  "task" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "delivery_status" text COLLATE "C" NOT NULL,
  "notify_policy" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  "started_at" bigint,
  "ended_at" bigint,
  "last_event_at" bigint,
  "cleanup_after" bigint,
  "tool_use_count" bigint,
  "last_tool_name" text COLLATE "C",
  "error" text COLLATE "C",
  "progress_summary" text COLLATE "C",
  "terminal_summary" text COLLATE "C",
  "terminal_outcome" text COLLATE "C",
  "detail_json" text COLLATE "C",
  PRIMARY KEY ("task_id")
);

CREATE TABLE "template_cron_refs" (
  "agent_id" text COLLATE "C" NOT NULL,
  "manifest_id" text COLLATE "C" NOT NULL,
  "schema_version" text COLLATE "C" NOT NULL,
  "declaration_key" text COLLATE "C" NOT NULL,
  "scheduler_job_id" text COLLATE "C",
  "status" text COLLATE "C" NOT NULL,
  "job_json" text COLLATE "C" NOT NULL,
  "error" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("agent_id", "manifest_id"),
  UNIQUE ("declaration_key"),
  UNIQUE ("scheduler_job_id")
);

CREATE TABLE "template_installs" (
  "agent_id" text COLLATE "C" NOT NULL,
  "schema_version" text COLLATE "C" NOT NULL,
  "source_kind" text COLLATE "C" NOT NULL,
  "template_name" text COLLATE "C" NOT NULL,
  "template_version" text COLLATE "C" NOT NULL,
  "package_root" text COLLATE "C" NOT NULL,
  "manifest_path" text COLLATE "C" NOT NULL,
  "integrity_kind" text COLLATE "C" NOT NULL,
  "integrity" text COLLATE "C" NOT NULL,
  "source_byte_length" bigint NOT NULL,
  "manifest_schema_version" bigint NOT NULL,
  "plan_integrity" text COLLATE "C" NOT NULL,
  "workspace" text COLLATE "C" NOT NULL,
  "agent_config_digest" text COLLATE "C" NOT NULL,
  "agent_owned_paths_json" text COLLATE "C" NOT NULL,
  "bootstrap_source_path" text COLLATE "C",
  "bootstrap_content_digest" text COLLATE "C",
  "status" text COLLATE "C" NOT NULL,
  "added_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("agent_id"),
  CHECK (("status" IN ('pending', 'workspace_ready', 'config_committed', 'complete', 'partial'))),
  UNIQUE ("workspace")
);

CREATE TABLE "template_mcp_server_refs" (
  "agent_id" text COLLATE "C" NOT NULL,
  "name" text COLLATE "C" NOT NULL,
  "schema_version" text COLLATE "C" NOT NULL,
  "config_digest" text COLLATE "C" NOT NULL,
  "relationship" text COLLATE "C" NOT NULL,
  "origin" text COLLATE "C" NOT NULL,
  "independent_owner" bigint NOT NULL DEFAULT 0,
  "status" text COLLATE "C" NOT NULL,
  "error" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("agent_id", "name"),
  CHECK (("relationship" IN ('managed', 'referenced'))),
  CHECK (("origin" IN ('template-introduced', 'pre-existing'))),
  CHECK (("independent_owner" IN (0, 1)))
);

CREATE TABLE "template_package_refs" (
  "agent_id" text COLLATE "C" NOT NULL,
  "package_kind" text COLLATE "C" NOT NULL,
  "package_source" text COLLATE "C" NOT NULL,
  "package_ref" text COLLATE "C" NOT NULL,
  "package_version" text COLLATE "C" NOT NULL,
  "package_integrity" text COLLATE "C" NOT NULL,
  "schema_version" text COLLATE "C" NOT NULL,
  "template_name" text COLLATE "C" NOT NULL,
  "package_status" text COLLATE "C" NOT NULL,
  "relationship" text COLLATE "C" NOT NULL,
  "origin" text COLLATE "C" NOT NULL,
  "independent_owner" bigint NOT NULL,
  "extension_id" text COLLATE "C",
  "extension_format" text COLLATE "C",
  "extension_detected_format" text COLLATE "C",
  "extension_mapped_json" text COLLATE "C",
  "extension_unavailable_json" text COLLATE "C",
  "extension_adapter_identity" text COLLATE "C",
  "installed_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("agent_id", "package_kind", "package_source", "package_ref", "package_version"),
  CHECK (("relationship" IN ('managed', 'referenced'))),
  CHECK (("origin" IN ('template-introduced', 'pre-existing'))),
  CHECK (("independent_owner" IN (0, 1)))
);

CREATE TABLE "template_workspace_files" (
  "agent_id" text COLLATE "C" NOT NULL,
  "target_path" text COLLATE "C" NOT NULL,
  "schema_version" text COLLATE "C" NOT NULL,
  "workspace" text COLLATE "C" NOT NULL,
  "source_path" text COLLATE "C" NOT NULL,
  "content_digest" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("agent_id", "target_path")
);

CREATE TABLE "web_push_subscriptions" (
  "endpoint_hash" text COLLATE "C" NOT NULL,
  "subscription_id" text COLLATE "C" NOT NULL,
  "endpoint" text COLLATE "C" NOT NULL,
  "p256dh" text COLLATE "C" NOT NULL,
  "auth" text COLLATE "C" NOT NULL,
  "device_id" text COLLATE "C",
  "user_profile_id" text COLLATE "C",
  "preferences_json" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("endpoint_hash"),
  UNIQUE ("subscription_id")
);

CREATE TABLE "worker_environment_credentials" (
  "environment_id" text COLLATE "C" NOT NULL,
  "credential_hash" text COLLATE "C" NOT NULL,
  "bundle_hash" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C",
  "rpc_set_version" bigint NOT NULL,
  "owner_epoch" bigint NOT NULL,
  "expires_at_ms" bigint NOT NULL,
  "delivered_at_ms" bigint,
  PRIMARY KEY ("environment_id"),
  CHECK (("rpc_set_version" >= 1)),
  CHECK (("owner_epoch" >= 0)),
  CHECK (("expires_at_ms" >= 0)),
  CHECK (("delivered_at_ms" >= 0)),
  UNIQUE ("credential_hash")
);

CREATE TABLE "worker_environments" (
  "environment_id" text COLLATE "C" NOT NULL,
  "provider_id" text COLLATE "C" NOT NULL,
  "profile_id" text COLLATE "C" NOT NULL,
  "profile_snapshot_json" text COLLATE "C" NOT NULL,
  "last_activated_at_ms" bigint,
  "preparation_key" text COLLATE "C",
  "preparation_purpose" text COLLATE "C",
  "preparation_demand_at_ms" bigint,
  "preparation_expires_at_ms" bigint,
  "preparation_consumed_at_ms" bigint,
  "provision_operation_id" text COLLATE "C" NOT NULL,
  "lease_id" text COLLATE "C",
  "node_setup_id" text COLLATE "C",
  "node_device_id" text COLLATE "C",
  "ssh_host" text COLLATE "C",
  "ssh_port" bigint,
  "ssh_user" text COLLATE "C",
  "ssh_host_key" text COLLATE "C",
  "ssh_key_ref_json" text COLLATE "C",
  "desktop_json" text COLLATE "C",
  "state" text COLLATE "C" NOT NULL,
  "bootstrap_bundle_hash" text COLLATE "C",
  "bootstrap_openclaw_version" text COLLATE "C",
  "bootstrap_protocol_features_json" text COLLATE "C",
  "bootstrap_install_kind" text COLLATE "C",
  "owner_epoch" bigint NOT NULL DEFAULT 0,
  "teardown_terminal_state" text COLLATE "C",
  "attached_session_ids_json" text COLLATE "C" NOT NULL DEFAULT '[]',
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  "state_changed_at_ms" bigint NOT NULL,
  "idle_since_at_ms" bigint,
  "destroy_requested_at_ms" bigint,
  "last_error" text COLLATE "C",
  "shared_host" bigint,
  "resource_receipt_json" text COLLATE "C",
  "retention_json" text COLLATE "C",
  "provision_source_json" text COLLATE "C",
  PRIMARY KEY ("environment_id"),
  CHECK (("preparation_key" IS NULL AND "preparation_demand_at_ms" IS NULL AND "preparation_expires_at_ms" IS NULL AND "preparation_consumed_at_ms" IS NULL) OR ("preparation_key" IS NOT NULL AND (char_length("preparation_key") = 64) AND ("preparation_key" COLLATE "C" !~ '\\A.*[^0-9a-f].*\\Z') AND "preparation_demand_at_ms" IS NOT NULL AND ("preparation_demand_at_ms" BETWEEN 0 AND 9007199254740991) AND "preparation_expires_at_ms" IS NOT NULL AND ("preparation_expires_at_ms" > "preparation_demand_at_ms") AND ("preparation_expires_at_ms" <= 9007199254740991) AND ("preparation_consumed_at_ms" IS NULL OR (("preparation_consumed_at_ms" >= "preparation_demand_at_ms") AND ("preparation_consumed_at_ms" < "preparation_expires_at_ms"))))),
  CHECK ("ssh_port" IS NULL OR (("ssh_port" >= 1) AND ("ssh_port" <= 65535))),
  CHECK (("state" IN ('requested', 'provisioning', 'bootstrapping', 'ready', 'attached', 'idle', 'draining', 'destroying', 'destroyed', 'failed', 'orphaned'))),
  CHECK (("owner_epoch" >= 0)),
  CHECK (("teardown_terminal_state" IN ('destroyed', 'failed'))),
  UNIQUE ("provision_operation_id")
);

CREATE TABLE "worker_inference_turns" (
  "session_id" text COLLATE "C" NOT NULL,
  "run_epoch" bigint NOT NULL,
  "run_id" text COLLATE "C" NOT NULL,
  "turn_id" text COLLATE "C" NOT NULL,
  "environment_id" text COLLATE "C" NOT NULL,
  "request_hash" text COLLATE "C" NOT NULL,
  "state" text COLLATE "C" NOT NULL,
  "terminal_json" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("session_id", "run_epoch", "run_id", "turn_id"),
  CHECK (("run_epoch" >= 0)),
  CHECK (("state" IN ('pending', 'terminal'))),
  CHECK (("created_at_ms" >= 0)),
  CHECK (("updated_at_ms" >= 0)),
  CHECK ((("state" = 'pending') AND "terminal_json" IS NULL) OR (("state" = 'terminal') AND "terminal_json" IS NOT NULL))
);

CREATE TABLE "worker_session_placements" (
  "session_id" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "execution_mode" text COLLATE "C",
  "state" text COLLATE "C" NOT NULL,
  "environment_id" text COLLATE "C",
  "transition_generation" bigint NOT NULL DEFAULT 0,
  "active_owner_epoch" bigint,
  "workspace_base_manifest_ref" text COLLATE "C",
  "remote_workspace_dir" text COLLATE "C",
  "worker_bundle_hash" text COLLATE "C",
  "last_transcript_ack_cursor" bigint,
  "last_live_event_ack_cursor" bigint,
  "recovery_error" text COLLATE "C",
  "turn_claim_owner" text COLLATE "C",
  "turn_claim_id" text COLLATE "C",
  "turn_claim_run_id" text COLLATE "C",
  "turn_claim_generation" bigint,
  "turn_claim_owner_epoch" bigint,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  "state_changed_at_ms" bigint NOT NULL,
  "terminal_reason" text COLLATE "C",
  "terminal_at_ms" bigint,
  "confirmed_loss_recovery_json" text COLLATE "C",
  PRIMARY KEY ("session_id"),
  CHECK (("execution_mode" IN ('worker-turn', 'remote-exec'))),
  CHECK (("state" IN ('local', 'requested', 'provisioning', 'syncing', 'starting', 'active', 'draining', 'reconciling', 'reclaimed', 'failed'))),
  CHECK (("transition_generation" >= 0)),
  CHECK ("active_owner_epoch" IS NULL OR ("active_owner_epoch" >= 1)),
  CHECK ("last_transcript_ack_cursor" IS NULL OR ("last_transcript_ack_cursor" >= 0)),
  CHECK ("last_live_event_ack_cursor" IS NULL OR ("last_live_event_ack_cursor" >= 0)),
  CHECK (("turn_claim_owner" IN ('local', 'worker'))),
  CHECK ("turn_claim_generation" IS NULL OR ("turn_claim_generation" >= 0)),
  CHECK ("turn_claim_owner_epoch" IS NULL OR ("turn_claim_owner_epoch" >= 1)),
  CHECK ((("state" IN ('local', 'requested')) AND "environment_id" IS NULL AND "active_owner_epoch" IS NULL AND "workspace_base_manifest_ref" IS NULL AND "remote_workspace_dir" IS NULL AND "worker_bundle_hash" IS NULL AND "last_transcript_ack_cursor" IS NULL AND "last_live_event_ack_cursor" IS NULL AND "recovery_error" IS NULL) OR ("state" IS NOT DISTINCT FROM 'provisioning' AND "active_owner_epoch" IS NULL AND "workspace_base_manifest_ref" IS NULL AND "remote_workspace_dir" IS NULL AND "worker_bundle_hash" IS NULL AND "last_transcript_ack_cursor" IS NULL AND "last_live_event_ack_cursor" IS NULL AND "recovery_error" IS NULL) OR ("state" IS NOT DISTINCT FROM 'syncing' AND "environment_id" IS NOT NULL AND "active_owner_epoch" IS NULL AND "workspace_base_manifest_ref" IS NULL AND "remote_workspace_dir" IS NULL AND "worker_bundle_hash" IS NOT NULL AND "last_transcript_ack_cursor" IS NULL AND "last_live_event_ack_cursor" IS NULL AND "recovery_error" IS NULL) OR ("state" IS NOT DISTINCT FROM 'starting' AND "environment_id" IS NOT NULL AND "active_owner_epoch" IS NULL AND "workspace_base_manifest_ref" IS NOT NULL AND "remote_workspace_dir" IS NOT NULL AND "worker_bundle_hash" IS NOT NULL AND "last_transcript_ack_cursor" IS NULL AND "last_live_event_ack_cursor" IS NULL AND "recovery_error" IS NULL) OR (("state" IN ('active', 'draining', 'reconciling')) AND "environment_id" IS NOT NULL AND "active_owner_epoch" IS NOT NULL AND "workspace_base_manifest_ref" IS NOT NULL AND "remote_workspace_dir" IS NOT NULL AND "worker_bundle_hash" IS NOT NULL AND "recovery_error" IS NULL) OR ("state" IS NOT DISTINCT FROM 'reclaimed' AND "environment_id" IS NOT NULL AND "active_owner_epoch" IS NOT NULL AND "workspace_base_manifest_ref" IS NOT NULL AND "remote_workspace_dir" IS NOT NULL AND "worker_bundle_hash" IS NOT NULL AND "recovery_error" IS NULL AND "turn_claim_owner" IS NULL AND "turn_claim_id" IS NULL AND "turn_claim_run_id" IS NULL AND "turn_claim_generation" IS NULL AND "turn_claim_owner_epoch" IS NULL) OR ("state" IS NOT DISTINCT FROM 'failed' AND "recovery_error" IS NOT NULL)),
  CHECK (("turn_claim_owner" IS NULL AND "turn_claim_id" IS NULL AND "turn_claim_run_id" IS NULL AND "turn_claim_generation" IS NULL AND "turn_claim_owner_epoch" IS NULL) OR ("turn_claim_owner" IS NOT DISTINCT FROM 'local' AND "turn_claim_id" IS NOT NULL AND "turn_claim_run_id" IS NOT NULL AND "turn_claim_generation" IS NOT NULL AND "turn_claim_owner_epoch" IS NULL) OR ("turn_claim_owner" IS NOT DISTINCT FROM 'worker' AND "turn_claim_id" IS NOT NULL AND "turn_claim_run_id" IS NOT NULL AND "turn_claim_generation" IS NOT NULL AND "turn_claim_owner_epoch" IS NOT NULL)),
  CHECK ("turn_claim_owner" IS NULL OR ("turn_claim_owner" IS NOT DISTINCT FROM 'local' AND (("state" IN ('local', 'requested', 'failed')) OR (("state" IN ('active', 'draining')) AND "execution_mode" IS NOT DISTINCT FROM 'remote-exec'))) OR ("turn_claim_owner" IS NOT DISTINCT FROM 'worker' AND ("state" IN ('active', 'draining')) AND ("execution_mode" IS NULL OR "execution_mode" IS NOT DISTINCT FROM 'worker-turn') AND "turn_claim_owner_epoch" IS NOT DISTINCT FROM "active_owner_epoch"))
);

CREATE TABLE "worker_session_tool_operations" (
  "source_session_id" text COLLATE "C" NOT NULL,
  "source_claim_id" text COLLATE "C" NOT NULL,
  "tool_call_id" text COLLATE "C" NOT NULL,
  "tool_name" text COLLATE "C" NOT NULL,
  "request_digest" text COLLATE "C" NOT NULL,
  "operation_seed" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "child_session_key" text COLLATE "C",
  "result_json" text COLLATE "C",
  "gateway_instance_id" text COLLATE "C" NOT NULL,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("source_session_id", "source_claim_id", "tool_call_id"),
  CHECK (("tool_name" IN ('sessions_spawn', 'sessions_send'))),
  CHECK (("status" IN ('running', 'succeeded', 'failed', 'unknown')))
);

CREATE TABLE "worker_transcript_commit_heads" (
  "session_id" text COLLATE "C" NOT NULL,
  "run_epoch" bigint NOT NULL,
  "environment_id" text COLLATE "C" NOT NULL,
  "next_seq" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("session_id", "run_epoch"),
  CHECK (("run_epoch" >= 0)),
  CHECK (("next_seq" >= 1)),
  CHECK (("updated_at_ms" >= 0))
);

CREATE TABLE "worker_transcript_commits" (
  "session_id" text COLLATE "C" NOT NULL,
  "run_epoch" bigint NOT NULL,
  "seq" bigint NOT NULL,
  "request_hash" text COLLATE "C" NOT NULL,
  "state" text COLLATE "C" NOT NULL,
  "result_json" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("session_id", "run_epoch", "seq"),
  CHECK (("run_epoch" >= 0)),
  CHECK (("seq" >= 1)),
  CHECK (("state" IN ('pending', 'terminal'))),
  CHECK (("created_at_ms" >= 0)),
  CHECK (("updated_at_ms" >= 0)),
  CHECK ((("state" = 'pending') AND "result_json" IS NULL) OR (("state" = 'terminal') AND "result_json" IS NOT NULL))
);

CREATE TABLE "worker_turn_tool_authorities" (
  "session_id" text COLLATE "C" NOT NULL,
  "environment_id" text COLLATE "C" NOT NULL,
  "owner_epoch" bigint NOT NULL,
  "placement_generation" bigint NOT NULL,
  "claim_id" text COLLATE "C" NOT NULL,
  "run_id" text COLLATE "C" NOT NULL,
  "tool_names_json" text COLLATE "C" NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("session_id"),
  CHECK (("owner_epoch" >= 1)),
  CHECK (("placement_generation" >= 0))
);

CREATE TABLE "worker_workspace_pending_results" (
  "session_id" text COLLATE "C" NOT NULL,
  "environment_id" text COLLATE "C" NOT NULL,
  "owner_epoch" bigint NOT NULL,
  "placement_generation" bigint NOT NULL,
  "claim_id" text COLLATE "C" NOT NULL,
  "run_id" text COLLATE "C" NOT NULL,
  "gateway_instance_id" text COLLATE "C" NOT NULL,
  "recovery_requested_at_ms" bigint,
  "workspace_accepted_at_ms" bigint,
  "staged_result_ref" text COLLATE "C",
  "repository_workspace_id" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "repository_disk_authority_json" text COLLATE "C",
  PRIMARY KEY ("session_id"),
  CHECK (("owner_epoch" >= 1)),
  CHECK (("placement_generation" >= 0))
);

CREATE TABLE "worker_workspace_reconciliations" (
  "session_id" text COLLATE "C" NOT NULL,
  "environment_id" text COLLATE "C" NOT NULL,
  "owner_epoch" bigint NOT NULL,
  "placement_generation" bigint NOT NULL,
  "base_manifest_ref" text COLLATE "C" NOT NULL,
  "current_manifest_ref" text COLLATE "C" NOT NULL,
  "plan_json" text COLLATE "C" NOT NULL,
  "base_pack" bytea NOT NULL,
  "created_at_ms" bigint NOT NULL,
  PRIMARY KEY ("session_id"),
  CHECK (("owner_epoch" >= 1)),
  CHECK (("placement_generation" >= 0)),
  CHECK ((octet_length("base_pack") <= 268435456))
);

CREATE TABLE "workspace_generated_bootstrap_hashes" (
  "workspace_key" text COLLATE "C" NOT NULL,
  "filename" text COLLATE "C" NOT NULL,
  "sha256" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("workspace_key", "filename")
);

CREATE TABLE "workspace_path_aliases" (
  "alias_key" text COLLATE "C" NOT NULL,
  "alias_path" text COLLATE "C" NOT NULL,
  "workspace_key" text COLLATE "C" NOT NULL,
  "workspace_path" text COLLATE "C" NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("alias_key")
);

CREATE TABLE "workspace_setup_state" (
  "workspace_key" text COLLATE "C" NOT NULL,
  "workspace_path" text COLLATE "C",
  "version" bigint,
  "bootstrap_seeded_at" text COLLATE "C",
  "setup_completed_at" text COLLATE "C",
  "updated_at" bigint,
  "attested_at_ms" bigint,
  "attestation_updated_at_ms" bigint,
  "bootstrap_deferred" bigint,
  PRIMARY KEY ("workspace_key"),
  CHECK ("version" IS NULL OR "workspace_path" IS NOT NULL)
);

CREATE TABLE "worktree_provisioned_file_chunks" (
  "worktree_id" text COLLATE "C" NOT NULL,
  "path" text COLLATE "C" NOT NULL,
  "chunk_index" bigint NOT NULL,
  "data" bytea NOT NULL,
  PRIMARY KEY ("worktree_id", "path", "chunk_index"),
  CHECK (("chunk_index" >= 0))
);

CREATE TABLE "worktrees" (
  "id" text COLLATE "C" NOT NULL,
  "repo_fingerprint" text COLLATE "C" NOT NULL,
  "repo_root" text COLLATE "C" NOT NULL,
  "path" text COLLATE "C" NOT NULL,
  "branch" text COLLATE "C" NOT NULL,
  "base_ref" text COLLATE "C" NOT NULL,
  "owner_kind" text COLLATE "C" NOT NULL,
  "owner_id" text COLLATE "C",
  "snapshot_ref" text COLLATE "C",
  "provisioned_paths_json" text COLLATE "C",
  "created_at" bigint NOT NULL,
  "last_active_at" bigint NOT NULL,
  "removed_at" bigint,
  "run_end_cleanup_json" text COLLATE "C",
  "gc_protection_json" text COLLATE "C",
  PRIMARY KEY ("id"),
  CHECK (("owner_kind" IN ('manual', 'workboard', 'session')))
);

CREATE INDEX "idx_acp_replay_sessions_key_updated" ON "acp_replay_sessions" (("session_key") ASC, ("complete") ASC, ("updated_at") DESC, ("session_id") ASC);

CREATE INDEX "idx_acp_replay_sessions_updated" ON "acp_replay_sessions" (("updated_at") DESC, ("session_id") ASC);

CREATE INDEX "idx_acp_sessions_agent_activity" ON "acp_sessions" (("agent") ASC, ("last_activity_at") DESC, ("session_key") ASC);

CREATE INDEX "idx_acp_sessions_resume_acpx" ON "acp_sessions" (("resume_acpx_session_id") ASC NULLS FIRST);

CREATE INDEX "idx_acp_sessions_resume_agent" ON "acp_sessions" (("resume_agent_session_id") ASC NULLS FIRST);

CREATE INDEX "idx_acp_sessions_state_activity" ON "acp_sessions" (("state") ASC, ("last_activity_at") DESC, ("session_key") ASC);

CREATE INDEX "idx_apns_registrations_updated" ON "apns_registrations" (("updated_at_ms") DESC, ("node_id") ASC);

CREATE INDEX "idx_audit_events_agent_sequence" ON "audit_events" (("agent_id") ASC NULLS FIRST, ("sequence") DESC);

CREATE INDEX "idx_audit_events_channel_sequence" ON "audit_events" (("channel") ASC NULLS FIRST, ("sequence") DESC);

CREATE INDEX "idx_audit_events_direction_sequence" ON "audit_events" (("direction") ASC NULLS FIRST, ("sequence") DESC);

CREATE INDEX "idx_audit_events_kind_sequence" ON "audit_events" (("kind") ASC, ("sequence") DESC);

CREATE INDEX "idx_audit_events_run_sequence" ON "audit_events" (("run_id") ASC NULLS FIRST, ("sequence") DESC);

CREATE INDEX "idx_audit_events_session_sequence" ON "audit_events" (("session_key") ASC NULLS FIRST, ("sequence") DESC);

CREATE INDEX "idx_audit_events_status_sequence" ON "audit_events" (("status") ASC, ("sequence") DESC);

CREATE INDEX "idx_audit_events_time" ON "audit_events" (("occurred_at") DESC, ("sequence") DESC);

CREATE INDEX "idx_backup_runs_created" ON "backup_runs" (("created_at") DESC, ("id") ASC);

CREATE INDEX "capture_events_flow_idx" ON "capture_events" (("flow_id") ASC, ("ts") ASC);

CREATE INDEX "capture_events_session_ts_idx" ON "capture_events" (("session_id") ASC, ("ts") ASC);

CREATE INDEX "idx_channel_ingress_claims" ON "channel_ingress_events" (("queue_name") ASC, ("status") ASC, ("claimed_at") ASC NULLS FIRST);

CREATE INDEX "idx_channel_ingress_lane" ON "channel_ingress_events" (("queue_name") ASC, ("status") ASC, ("lane_key") ASC NULLS FIRST);

CREATE INDEX "idx_channel_ingress_pending" ON "channel_ingress_events" (("queue_name") ASC, ("status") ASC, ("received_at") ASC, ("event_id") ASC);

CREATE INDEX "idx_channel_pairing_allow_account" ON "channel_pairing_allow_entries" (("channel_key") ASC, ("account_id") ASC, ("sort_order") ASC, ("entry") ASC);

CREATE INDEX "idx_channel_pairing_requests_code" ON "channel_pairing_requests" (("channel_key") ASC, ("code") ASC);

CREATE INDEX "idx_channel_pairing_requests_created" ON "channel_pairing_requests" (("channel_key") ASC, ("created_at") ASC, ("request_id") ASC);

CREATE INDEX "idx_cron_job_scratch_store_updated" ON "cron_job_scratch" (("store_key") ASC, ("updated_at_ms") DESC, ("job_id") ASC);

CREATE INDEX "idx_cron_jobs_store_order" ON "cron_jobs" (("store_key") ASC, ("sort_order") ASC, ("updated_at") ASC, ("job_id") ASC);

CREATE INDEX "idx_current_conversation_bindings_conversation" ON "current_conversation_bindings" (("channel") ASC, ("account_id") ASC, ("conversation_kind") ASC, ("conversation_id") ASC);

CREATE INDEX "idx_current_conversation_bindings_expires" ON "current_conversation_bindings" (("expires_at") ASC NULLS FIRST, ("binding_key") ASC);

CREATE INDEX "idx_current_conversation_bindings_target" ON "current_conversation_bindings" (("target_session_key") ASC, ("updated_at") DESC, ("binding_key") ASC);

CREATE INDEX "idx_delivery_queue_bounded_retention" ON "delivery_queue_entries" (("queue_name") ASC, ("retention_id_prefix") ASC, ("enqueued_at") DESC, ("id") DESC) WHERE ("status" IN ('completed', 'failed')) AND ("recovery_state" = 'completed_bounded') AND "retention_id_prefix" IS NOT NULL;

CREATE INDEX "idx_delivery_queue_failed" ON "delivery_queue_entries" (("status") ASC, ("queue_name") ASC, ("failed_at") ASC NULLS FIRST, ("id") ASC);

CREATE INDEX "idx_delivery_queue_pending" ON "delivery_queue_entries" (("queue_name") ASC, ("status") ASC, ("enqueued_at") ASC, ("id") ASC);

CREATE INDEX "idx_delivery_queue_session" ON "delivery_queue_entries" (("queue_name") ASC, ("status") ASC, ("session_key") ASC, ("enqueued_at") ASC, ("id") ASC) WHERE "session_key" IS NOT NULL;

CREATE INDEX "idx_delivery_queue_target" ON "delivery_queue_entries" (("queue_name") ASC, ("status") ASC, ("channel") ASC, ("target") ASC, ("enqueued_at") ASC, ("id") ASC) WHERE "channel" IS NOT NULL AND "target" IS NOT NULL;

CREATE INDEX "idx_device_bootstrap_tokens_ts" ON "device_bootstrap_tokens" (("ts") ASC);

CREATE INDEX "idx_device_pairing_paired_approved" ON "device_pairing_paired" (("approved_at_ms") DESC, ("device_id") ASC);

CREATE INDEX "idx_device_pairing_pending_device" ON "device_pairing_pending" (("device_id") ASC, ("ts") DESC);

CREATE INDEX "idx_diagnostic_events_scope_sequence" ON "diagnostic_events" (("scope") ASC, ("sequence") ASC, ("event_key") ASC);

CREATE INDEX "idx_flow_runs_owner_key" ON "flow_runs" (("owner_key") ASC);

CREATE INDEX "idx_flow_runs_status" ON "flow_runs" (("status") ASC);

CREATE INDEX "idx_flow_runs_updated_at" ON "flow_runs" (("updated_at") ASC);

CREATE INDEX "idx_gateway_boot_lifecycle_started" ON "gateway_boot_lifecycle" (("started_at_ms") ASC);

CREATE INDEX "idx_gateway_restart_handoff_expiry" ON "gateway_restart_handoff" (("expires_at") ASC, ("pid") ASC);

CREATE INDEX "idx_gateway_restart_sentinel_ts" ON "gateway_restart_sentinel" (("ts") DESC, ("sentinel_key") ASC);

CREATE INDEX "idx_macos_port_guardian_records_port" ON "macos_port_guardian_records" (("port") ASC, ("timestamp") DESC);

CREATE INDEX "idx_managed_outgoing_images_agent_message" ON "managed_outgoing_image_records" (("session_key") ASC, ("agent_id") ASC NULLS FIRST, ("message_id") ASC, ("attachment_id") ASC) WHERE "message_id" IS NOT NULL;

CREATE INDEX "idx_managed_outgoing_images_agent_session" ON "managed_outgoing_image_records" (("session_key") ASC, ("agent_id") ASC NULLS FIRST, ("created_at") DESC, ("attachment_id") ASC);

CREATE INDEX "idx_managed_outgoing_images_message" ON "managed_outgoing_image_records" (("session_key") ASC, ("message_id") ASC, ("attachment_id") ASC) WHERE "message_id" IS NOT NULL;

CREATE INDEX "idx_managed_outgoing_images_session" ON "managed_outgoing_image_records" (("session_key") ASC, ("created_at") DESC, ("attachment_id") ASC);

CREATE INDEX "idx_meeting_transcript_sessions_account" ON "meeting_transcript_sessions" (("source_account_id") ASC NULLS FIRST);

CREATE INDEX "idx_meeting_transcript_sessions_agent" ON "meeting_transcript_sessions" (("metadata_agent_id") ASC NULLS FIRST);

CREATE INDEX "idx_meeting_transcript_sessions_chronology" ON "meeting_transcript_sessions" (("started_at_ms") DESC NULLS LAST, ("session_id") ASC, ("started_at") ASC);

CREATE INDEX "idx_meeting_transcript_sessions_export_key" ON "meeting_transcript_sessions" (("export_key") ASC);

CREATE INDEX "idx_meeting_transcript_sessions_id" ON "meeting_transcript_sessions" (("session_id") ASC, ("started_at") DESC);

CREATE INDEX "idx_meeting_transcript_sessions_slug" ON "meeting_transcript_sessions" (("session_slug") ASC, ("started_at") DESC);

CREATE INDEX "idx_meeting_transcript_sessions_source" ON "meeting_transcript_sessions" (("provider_id") ASC, ("source_account_id") ASC NULLS FIRST, ("source_guild_id") ASC NULLS FIRST, ("source_channel_id") ASC NULLS FIRST, ("source_meeting_url") ASC NULLS FIRST, ("source_thread_ts") ASC NULLS FIRST, ("source_file_id") ASC NULLS FIRST, ("stopped_at") DESC NULLS LAST, ("started_at") DESC, ("session_id") ASC);

CREATE INDEX "idx_meeting_transcript_sessions_started" ON "meeting_transcript_sessions" (("started_at") DESC, ("session_id") ASC);

CREATE INDEX "idx_meeting_transcript_utterances_id" ON "meeting_transcript_utterances" (("session_id") ASC, ("session_started_at") ASC, ("utterance_id") ASC) WHERE "utterance_id" IS NOT NULL;

CREATE INDEX "idx_migration_runs_started" ON "migration_runs" (("started_at") DESC, ("id") ASC);

CREATE INDEX "idx_migration_sources_path" ON "migration_sources" (("source_path") ASC, ("migration_kind") ASC, ("target_table") ASC);

CREATE INDEX "idx_migration_sources_run" ON "migration_sources" (("last_run_id") ASC, ("source_path") ASC);

CREATE INDEX "idx_native_hook_relay_bridges_expires" ON "native_hook_relay_bridges" (("expires_at_ms") ASC, ("relay_id") ASC);

CREATE INDEX "idx_official_external_plugin_catalog_snapshots_updated" ON "official_external_plugin_catalog_snapshots" (("updated_at_ms") DESC, ("feed_url") ASC);

CREATE UNIQUE INDEX "idx_operator_approvals_cursor_id" ON "operator_approvals" (("cursor_id") ASC);

CREATE UNIQUE INDEX "idx_operator_approvals_resolution_ref" ON "operator_approvals" (("resolution_ref") ASC);

CREATE INDEX "idx_operator_approvals_resolved" ON "operator_approvals" (("resolved_at_ms") ASC, ("approval_id") ASC) WHERE "resolved_at_ms" IS NOT NULL;

CREATE INDEX "idx_operator_approvals_runtime_pending" ON "operator_approvals" (("runtime_epoch") ASC, ("approval_id") ASC) WHERE ("status" = 'pending');

CREATE INDEX "idx_operator_approvals_source_run_resolved" ON "operator_approvals" (("source_run_id") ASC, ("resolved_at_ms") ASC, ("approval_id") ASC) WHERE "source_run_id" IS NOT NULL AND "resolved_at_ms" IS NOT NULL;

CREATE INDEX "idx_operator_approvals_source_session_created" ON "operator_approvals" (("source_session_key") ASC NULLS FIRST, ("created_at_ms") DESC, ("approval_id") ASC);

CREATE INDEX "idx_operator_approvals_status_expiry" ON "operator_approvals" (("status") ASC, ("expires_at_ms") ASC, ("approval_id") ASC);

CREATE INDEX "idx_plugin_binding_approvals_plugin" ON "plugin_binding_approvals" (("plugin_id") ASC, ("approved_at") DESC);

CREATE INDEX "idx_plugin_blob_expiry" ON "plugin_blob_entries" (("expires_at") ASC) WHERE "expires_at" IS NOT NULL;

CREATE INDEX "idx_plugin_blob_listing" ON "plugin_blob_entries" (("plugin_id") ASC, ("namespace") ASC, ("created_at") ASC, ("entry_key") ASC);

CREATE INDEX "idx_plugin_state_expiry" ON "plugin_state_entries" (("expires_at") ASC) WHERE "expires_at" IS NOT NULL;

CREATE INDEX "idx_plugin_state_listing" ON "plugin_state_entries" (("plugin_id") ASC, ("namespace") ASC, ("created_at") ASC, ("entry_key") ASC, ("expires_at") ASC NULLS FIRST);

CREATE INDEX "idx_sandbox_registry_last_used" ON "sandbox_registry_entries" (("registry_kind") ASC, ("last_used_at_ms") DESC, ("container_name") ASC) WHERE "last_used_at_ms" IS NOT NULL;

CREATE INDEX "idx_sandbox_registry_session" ON "sandbox_registry_entries" (("registry_kind") ASC, ("session_key") ASC, ("last_used_at_ms") DESC NULLS LAST, ("container_name") ASC) WHERE "session_key" IS NOT NULL;

CREATE INDEX "idx_sandbox_registry_updated" ON "sandbox_registry_entries" (("registry_kind") ASC, ("updated_at") DESC, ("container_name") ASC);

CREATE INDEX "idx_session_state_events_session_sequence" ON "session_state_events" (("session_key") ASC, ("sequence") DESC);

CREATE INDEX "idx_session_state_events_time" ON "session_state_events" (("occurred_at") DESC, ("sequence") DESC);

CREATE INDEX "idx_session_upstream_links_catalog_id" ON "session_upstream_links" (("catalog_id") ASC);

CREATE INDEX "idx_session_watch_cursors_target" ON "session_watch_cursors" (("target_session_key") ASC);

CREATE INDEX "idx_skill_uploads_expiry" ON "skill_uploads" (("expires_at") ASC);

CREATE INDEX "idx_skill_uploads_idempotency" ON "skill_uploads" (("idempotency_key_hash") ASC) WHERE "idempotency_key_hash" IS NOT NULL;

CREATE INDEX "idx_state_leases_expiry" ON "state_leases" (("expires_at") ASC, ("scope") ASC, ("lease_key") ASC) WHERE "expires_at" IS NOT NULL;

CREATE INDEX "idx_state_leases_owner" ON "state_leases" (("owner") ASC);

CREATE INDEX "idx_subagent_runs_child_session_key" ON "subagent_runs" (("child_session_key") ASC, ("created_at") DESC, ("run_id") ASC);

CREATE INDEX "idx_subagent_runs_controller_session_key" ON "subagent_runs" (("controller_session_key") ASC NULLS FIRST, ("created_at") DESC, ("run_id") ASC);

CREATE INDEX "idx_subagent_runs_requester_session_key" ON "subagent_runs" (("requester_session_key") ASC, ("created_at") DESC, ("run_id") ASC);

CREATE INDEX "idx_task_runs_cron_runtime_order" ON "task_runs" (("runtime") ASC, ("created_at") ASC, ("task_id") ASC) WHERE ("runtime" = 'cron');

CREATE INDEX "idx_task_runs_cron_source_order" ON "task_runs" (("source_id") ASC NULLS FIRST, ("created_at") ASC, ("task_id") ASC) WHERE ("runtime" = 'cron');

CREATE INDEX "idx_task_runs_runtime_run" ON "task_runs" (("runtime") ASC, ("run_id") ASC NULLS FIRST, ("source_id") ASC NULLS FIRST, ("created_at") ASC, ("task_id") ASC);

CREATE INDEX "idx_web_push_subscriptions_updated" ON "web_push_subscriptions" (("updated_at_ms") DESC, ("subscription_id") ASC);

CREATE UNIQUE INDEX "idx_worker_environments_provider_lease" ON "worker_environments" (("provider_id") ASC, ("lease_id") ASC) WHERE "lease_id" IS NOT NULL;

CREATE INDEX "idx_worker_environments_terminal_changed" ON "worker_environments" (("state_changed_at_ms") ASC, ("environment_id") ASC);

CREATE UNIQUE INDEX "idx_worker_inference_turns_pending_run" ON "worker_inference_turns" (("session_id") ASC, ("run_epoch") ASC, ("run_id") ASC) WHERE ("state" = 'pending');

CREATE INDEX "idx_worker_session_placements_environment" ON "worker_session_placements" (("environment_id") ASC) WHERE "environment_id" IS NOT NULL;

CREATE INDEX "idx_worker_session_placements_reconcile" ON "worker_session_placements" (("updated_at_ms") ASC, ("session_id") ASC);

CREATE INDEX "idx_worker_session_placements_session_key" ON "worker_session_placements" (("agent_id") ASC, ("session_key") ASC);

CREATE INDEX "idx_workspace_path_aliases_workspace" ON "workspace_path_aliases" (("workspace_key") ASC);

CREATE INDEX "idx_workspace_setup_state_path" ON "workspace_setup_state" (("workspace_path") ASC NULLS FIRST);

CREATE INDEX "idx_worktrees_removed_at" ON "worktrees" (("removed_at") ASC NULLS FIRST);

CREATE INDEX "idx_worktrees_repo_fingerprint" ON "worktrees" (("repo_fingerprint") ASC);

ALTER TABLE "acp_replay_events" ADD FOREIGN KEY ("session_id") REFERENCES "acp_replay_sessions" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "capture_events" ADD FOREIGN KEY ("data_blob_id") REFERENCES "capture_blobs" ("blob_id") ON UPDATE NO ACTION ON DELETE SET NULL NOT DEFERRABLE;

ALTER TABLE "capture_events" ADD FOREIGN KEY ("session_id") REFERENCES "capture_sessions" ("id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "meeting_transcript_summaries" ADD FOREIGN KEY ("session_id", "session_started_at") REFERENCES "meeting_transcript_sessions" ("session_id", "started_at") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "meeting_transcript_utterances" ADD FOREIGN KEY ("session_id", "session_started_at") REFERENCES "meeting_transcript_sessions" ("session_id", "started_at") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "migration_sources" ADD FOREIGN KEY ("last_run_id") REFERENCES "migration_runs" ("id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "skill_upload_chunks" ADD FOREIGN KEY ("upload_id") REFERENCES "skill_uploads" ("upload_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "task_delivery_state" ADD FOREIGN KEY ("task_id") REFERENCES "task_runs" ("task_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "worker_environment_credentials" ADD FOREIGN KEY ("environment_id") REFERENCES "worker_environments" ("environment_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "worker_inference_turns" ADD FOREIGN KEY ("environment_id") REFERENCES "worker_environments" ("environment_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "worker_session_tool_operations" ADD FOREIGN KEY ("source_session_id") REFERENCES "worker_session_placements" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "worker_transcript_commits" ADD FOREIGN KEY ("session_id", "run_epoch") REFERENCES "worker_transcript_commit_heads" ("session_id", "run_epoch") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "worker_turn_tool_authorities" ADD FOREIGN KEY ("session_id") REFERENCES "worker_session_placements" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "worker_workspace_pending_results" ADD FOREIGN KEY ("session_id") REFERENCES "worker_session_placements" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "worker_workspace_reconciliations" ADD FOREIGN KEY ("session_id") REFERENCES "worker_session_placements" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "workspace_generated_bootstrap_hashes" ADD FOREIGN KEY ("workspace_key") REFERENCES "workspace_setup_state" ("workspace_key") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`;return Object.defineProperty(this,"eagerSql",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get operatorRecoveryV25Sql(){let e=`-- Generated v24-to-v25 metadata-only transition; the engine owner publishes openclaw_schema_meta.
-- Subagent operator recovery requires the new reader; catalog and retained rows are unchanged.
UPDATE schema_meta SET schema_version = 25 WHERE meta_key = 'primary' AND schema_version = 24;
UPDATE config_machine_state SET value_json = '25' WHERE state_key = 'state.schema.contentVersion' AND value_json = '24';
`;return Object.defineProperty(this,"operatorRecoveryV25Sql",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get preWriteIndexesV27Sql(){let e={acp_replay_events:`CREATE INDEX "idx_acp_replay_events_session_seq" ON "acp_replay_events" (("session_id") ASC NULLS FIRST, ("seq") ASC NULLS FIRST);`,skill_usage:`CREATE INDEX "idx_skill_usage_key" ON "skill_usage" (("skill_key") ASC NULLS FIRST, ("skill_file") ASC NULLS FIRST);`,state_leases:`CREATE INDEX "idx_state_leases_owner" ON "state_leases" (("owner") ASC NULLS FIRST, ("updated_at") DESC NULLS LAST);`};return Object.defineProperty(this,"preWriteIndexesV27Sql",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get writeIndexesV27Sql(){let e=`
  DROP INDEX IF EXISTS idx_acp_replay_events_session_seq;
  DROP INDEX IF EXISTS idx_skill_usage_key;
  DROP INDEX IF EXISTS idx_state_leases_owner;

CREATE INDEX "idx_state_leases_owner" ON "state_leases" (("owner") ASC NULLS FIRST);`;return Object.defineProperty(this,"writeIndexesV27Sql",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get clientCredentialV29Sql(){let e=`-- Generated v28-to-v29 publication after the local credential owner has verified and retired source rows.
UPDATE schema_meta SET schema_version = 29 WHERE meta_key = 'primary' AND schema_version = 28;
`;return Object.defineProperty(this,"clientCredentialV29Sql",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get workspaceCasV35Sql(){let e=`-- Generated DDL-only v34-to-v35 transition; reconciliation converts retained rows online.
DO $workspace_cas$ BEGIN
IF to_regclass('local_workspace_projections') IS NOT NULL THEN
ALTER TABLE "local_workspace_projections" ADD COLUMN "tree_root_digest" bytea;
ALTER TABLE "local_workspace_projections" ADD COLUMN "source_paths_digest" bytea;
ALTER TABLE "local_workspace_projections" ADD COLUMN "canonical_fingerprints" bytea;
ALTER TABLE "local_workspace_projections" ADD COLUMN "projection_fingerprints" bytea;
CREATE TABLE "local_workspace_source_path_sets" (
  "path_digest" bytea NOT NULL,
  "paths_zstd" bytea NOT NULL,
  "sweep_epoch" bigint NOT NULL,
  PRIMARY KEY ("path_digest"),
  CHECK ((octet_length("path_digest") = 32))
);
CREATE TABLE "local_workspace_tree_packs" (
  "tree_digest" bytea NOT NULL,
  "records_json" text COLLATE "C" NOT NULL,
  "children_json" text COLLATE "C" NOT NULL,
  "sweep_epoch" bigint NOT NULL,
  PRIMARY KEY ("tree_digest"),
  CHECK ((octet_length("tree_digest") = 32))
);
END IF; END $workspace_cas$;
`;return Object.defineProperty(this,"workspaceCasV35Sql",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get clientCredentialSource(){let e={sql:`CREATE TABLE "device_auth_tokens" (
  "device_id" text COLLATE "C" NOT NULL,
  "role" text COLLATE "C" NOT NULL,
  "token" text COLLATE "C" NOT NULL,
  "scopes_json" text COLLATE "C" NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("device_id", "role")
);

CREATE TABLE "device_identities" (
  "identity_key" text COLLATE "C" NOT NULL,
  "device_id" text COLLATE "C" NOT NULL,
  "public_key_pem" text COLLATE "C" NOT NULL,
  "private_key_pem" text COLLATE "C" NOT NULL,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("identity_key")
);

CREATE TABLE "gateway_origin_device_tokens" (
  "gateway_scope" text COLLATE "C" NOT NULL,
  "device_id" text COLLATE "C" NOT NULL,
  "role" text COLLATE "C" NOT NULL,
  "token" text COLLATE "C" NOT NULL,
  "scopes_json" text COLLATE "C" NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("gateway_scope", "device_id", "role")
);

CREATE INDEX "idx_device_auth_tokens_updated" ON "device_auth_tokens" (("updated_at_ms") DESC NULLS LAST, ("device_id") ASC NULLS FIRST, ("role") ASC NULLS FIRST);

CREATE INDEX "idx_device_identities_device" ON "device_identities" (("device_id") ASC NULLS FIRST, ("updated_at_ms") DESC NULLS LAST);`,preData:[0,926],postData:[926,1225],tables:[{name:`device_auth_tokens`,identities:[]},{name:`device_identities`,identities:[]},{name:`gateway_origin_device_tokens`,identities:[]}],expectedCatalog:[{table:`device_auth_tokens`,kind:`table`,value:null},{table:`device_auth_tokens`,kind:`column`,value:{name:`device_id`,type:`text`,nullable:!1,identity:!1,default:null,position:1}},{table:`device_auth_tokens`,kind:`column`,value:{name:`role`,type:`text`,nullable:!1,identity:!1,default:null,position:2}},{table:`device_auth_tokens`,kind:`column`,value:{name:`token`,type:`text`,nullable:!1,identity:!1,default:null,position:3}},{table:`device_auth_tokens`,kind:`column`,value:{name:`scopes_json`,type:`text`,nullable:!1,identity:!1,default:null,position:4}},{table:`device_auth_tokens`,kind:`column`,value:{name:`updated_at_ms`,type:`bigint`,nullable:!1,identity:!1,default:null,position:5}},{table:`device_auth_tokens`,kind:`primaryKey`,value:[`device_id`,`role`]},{table:`device_auth_tokens`,kind:`indexes`,value:2},{table:`device_auth_tokens`,kind:`checks`,value:0},{table:`device_identities`,kind:`table`,value:null},{table:`device_identities`,kind:`column`,value:{name:`identity_key`,type:`text`,nullable:!1,identity:!1,default:null,position:1}},{table:`device_identities`,kind:`column`,value:{name:`device_id`,type:`text`,nullable:!1,identity:!1,default:null,position:2}},{table:`device_identities`,kind:`column`,value:{name:`public_key_pem`,type:`text`,nullable:!1,identity:!1,default:null,position:3}},{table:`device_identities`,kind:`column`,value:{name:`private_key_pem`,type:`text`,nullable:!1,identity:!1,default:null,position:4}},{table:`device_identities`,kind:`column`,value:{name:`created_at_ms`,type:`bigint`,nullable:!1,identity:!1,default:null,position:5}},{table:`device_identities`,kind:`column`,value:{name:`updated_at_ms`,type:`bigint`,nullable:!1,identity:!1,default:null,position:6}},{table:`device_identities`,kind:`primaryKey`,value:[`identity_key`]},{table:`device_identities`,kind:`indexes`,value:2},{table:`device_identities`,kind:`checks`,value:0},{table:`gateway_origin_device_tokens`,kind:`table`,value:null},{table:`gateway_origin_device_tokens`,kind:`column`,value:{name:`gateway_scope`,type:`text`,nullable:!1,identity:!1,default:null,position:1}},{table:`gateway_origin_device_tokens`,kind:`column`,value:{name:`device_id`,type:`text`,nullable:!1,identity:!1,default:null,position:2}},{table:`gateway_origin_device_tokens`,kind:`column`,value:{name:`role`,type:`text`,nullable:!1,identity:!1,default:null,position:3}},{table:`gateway_origin_device_tokens`,kind:`column`,value:{name:`token`,type:`text`,nullable:!1,identity:!1,default:null,position:4}},{table:`gateway_origin_device_tokens`,kind:`column`,value:{name:`scopes_json`,type:`text`,nullable:!1,identity:!1,default:null,position:5}},{table:`gateway_origin_device_tokens`,kind:`column`,value:{name:`updated_at_ms`,type:`bigint`,nullable:!1,identity:!1,default:null,position:6}},{table:`gateway_origin_device_tokens`,kind:`primaryKey`,value:[`gateway_scope`,`device_id`,`role`]},{table:`gateway_origin_device_tokens`,kind:`indexes`,value:1},{table:`gateway_origin_device_tokens`,kind:`checks`,value:0}]};return Object.defineProperty(this,"clientCredentialSource",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get fragments(){let e=[{id:`local_workspace_projections`,tables:[`local_workspace_projections`,`local_workspace_manifest_nodes`,`local_workspace_tree_packs`,`local_workspace_source_path_sets`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "local_workspace_manifest_nodes" (
  "worktree_id" text COLLATE "C" NOT NULL,
  "path" text COLLATE "C" NOT NULL,
  "node_json" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("worktree_id", "path")
);

CREATE TABLE "local_workspace_projections" (
  "worktree_id" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C" NOT NULL,
  "lifecycle_revision" text COLLATE "C",
  "projection_path" text COLLATE "C" NOT NULL,
  "base_commit" text COLLATE "C" NOT NULL,
  "source_paths_json" text COLLATE "C" NOT NULL,
  "baseline_json" text COLLATE "C",
  "baseline_ref" text COLLATE "C",
  "pending_ref" text COLLATE "C",
  "pending_target" text COLLATE "C",
  "paused_runtimes_json" text COLLATE "C",
  "journal_json" text COLLATE "C",
  "journal_pack" bytea,
  "revision" bigint NOT NULL DEFAULT 0,
  "created_at_ms" bigint NOT NULL,
  "checkpoint_json" text COLLATE "C",
  "tree_root_digest" bytea,
  "source_paths_digest" bytea,
  "canonical_fingerprints" bytea,
  "projection_fingerprints" bytea,
  PRIMARY KEY ("worktree_id"),
  CHECK (("pending_target" IN ('canonical', 'projection'))),
  CHECK ("journal_pack" IS NULL OR (octet_length("journal_pack") <= 268435456)),
  CHECK (("revision" >= 0)),
  CHECK ("baseline_json" IS NULL OR "baseline_ref" IS NOT NULL),
  CHECK ((("journal_json" IS NULL) = ("journal_pack" IS NULL))),
  UNIQUE ("projection_path")
);

CREATE TABLE "local_workspace_source_path_sets" (
  "path_digest" bytea NOT NULL,
  "paths_zstd" bytea NOT NULL,
  "sweep_epoch" bigint NOT NULL,
  PRIMARY KEY ("path_digest"),
  CHECK ((octet_length("path_digest") = 32))
);

CREATE TABLE "local_workspace_tree_packs" (
  "tree_digest" bytea NOT NULL,
  "records_json" text COLLATE "C" NOT NULL,
  "children_json" text COLLATE "C" NOT NULL,
  "sweep_epoch" bigint NOT NULL,
  PRIMARY KEY ("tree_digest"),
  CHECK ((octet_length("tree_digest") = 32))
);

ALTER TABLE "local_workspace_manifest_nodes" ADD FOREIGN KEY ("worktree_id") REFERENCES "local_workspace_projections" ("worktree_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`user_profiles`,tables:[`user_profiles`,`user_profile_emails`,`user_profile_identities`],indexes:[`idx_user_profile_emails_profile_id`,`idx_user_profile_identities_profile_id`,`idx_user_profile_identities_authorization`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "user_profile_emails" (
  "email" text COLLATE "C" NOT NULL,
  "profile_id" text COLLATE "C" NOT NULL,
  "binding_id" text COLLATE "C",
  "created_at" bigint NOT NULL,
  PRIMARY KEY ("email")
);

CREATE TABLE "user_profile_identities" (
  "provider" text COLLATE "C" NOT NULL,
  "subject" text COLLATE "C" NOT NULL,
  "profile_id" text COLLATE "C" NOT NULL,
  "canonical_login" text COLLATE "C",
  "verified_email_json" text COLLATE "C",
  "created_at" bigint NOT NULL,
  "authorization_id" text COLLATE "C",
  "authorization_basis_json" text COLLATE "C",
  PRIMARY KEY ("provider", "subject")
);

CREATE TABLE "user_profiles" (
  "id" text COLLATE "C" NOT NULL,
  "display_name" text COLLATE "C",
  "primary_github_account_id" bigint,
  "avatar" bytea,
  "avatar_mime" text COLLATE "C",
  "avatar_sha256" text COLLATE "C",
  "merged_into" text COLLATE "C",
  "role" text COLLATE "C",
  "created_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("id")
);

CREATE INDEX "idx_user_profile_emails_profile_id" ON "user_profile_emails" (("profile_id") ASC);

CREATE UNIQUE INDEX "idx_user_profile_identities_authorization" ON "user_profile_identities" (("authorization_id") ASC NULLS FIRST);

CREATE INDEX "idx_user_profile_identities_profile_id" ON "user_profile_identities" (("profile_id") ASC);
`},{id:`skill_library_entries`,tables:[`skill_library_entries`,`skill_library_revisions`,`skill_library_events`,`skill_library_uploads`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "skill_library_entries" (
  "skill_id" text COLLATE "C" NOT NULL,
  "owner_profile_id" text COLLATE "C",
  "author_profile_id" text COLLATE "C" NOT NULL,
  "slug" text COLLATE "C" NOT NULL,
  "current_revision" text COLLATE "C" NOT NULL,
  "shared" bigint NOT NULL,
  "enabled" bigint NOT NULL,
  "removed" bigint NOT NULL,
  "created_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("skill_id")
);

CREATE TABLE "skill_library_events" (
  "event_id" text COLLATE "C" NOT NULL,
  "skill_id" text COLLATE "C" NOT NULL,
  "revision" text COLLATE "C" NOT NULL,
  "action" text COLLATE "C" NOT NULL,
  "actor_profile_id" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  PRIMARY KEY ("event_id")
);

CREATE TABLE "skill_library_revisions" (
  "skill_id" text COLLATE "C" NOT NULL,
  "revision" text COLLATE "C" NOT NULL,
  "description" text COLLATE "C" NOT NULL,
  "files_json" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  PRIMARY KEY ("skill_id", "revision")
);

CREATE TABLE "skill_library_uploads" (
  "upload_id" text COLLATE "C" NOT NULL,
  "owner_profile_id" text COLLATE "C" NOT NULL,
  "slug" text COLLATE "C" NOT NULL,
  "size_bytes" bigint NOT NULL,
  "sha256" text COLLATE "C" NOT NULL,
  "archive_blob" bytea NOT NULL,
  "expires_at" bigint NOT NULL,
  "published_skill_id" text COLLATE "C",
  PRIMARY KEY ("upload_id")
);
`},{id:`operator_approval_standing_grants`,tables:[`operator_approval_standing_grants`,`operator_approval_standing_grant_generations`],indexes:[`idx_operator_approval_standing_grants_binding`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "operator_approval_standing_grant_generations" (
  "grant_id" text COLLATE "C" NOT NULL,
  "job_definition_generation" bigint NOT NULL,
  PRIMARY KEY ("grant_id"),
  CHECK (("job_definition_generation" >= 1))
);

CREATE TABLE "operator_approval_standing_grants" (
  "grant_id" text COLLATE "C" NOT NULL,
  "minted_by_approval_id" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "cron_job_id" text COLLATE "C" NOT NULL,
  "job_config_revision" text COLLATE "C" NOT NULL,
  "operation_binding" text COLLATE "C" NOT NULL,
  "created_at_ms" bigint NOT NULL,
  "expires_at_ms" bigint,
  "revoked_at_ms" bigint,
  "revoked_by" text COLLATE "C",
  "last_used_at_ms" bigint,
  "use_count" bigint NOT NULL DEFAULT 0,
  PRIMARY KEY ("grant_id"),
  CHECK ((char_length("grant_id") > 0)),
  CHECK ((char_length("agent_id") > 0)),
  CHECK ((char_length("cron_job_id") > 0)),
  CHECK ((char_length("job_config_revision") > 0)),
  CHECK ((char_length("operation_binding") > 0)),
  CHECK ("expires_at_ms" IS NULL OR ("expires_at_ms" >= "created_at_ms"))
);

CREATE INDEX "idx_operator_approval_standing_grants_binding" ON "operator_approval_standing_grants" (("agent_id") ASC, ("cron_job_id") ASC, ("operation_binding") ASC, ("created_at_ms") DESC);

ALTER TABLE "operator_approval_standing_grant_generations" ADD FOREIGN KEY ("grant_id") REFERENCES "operator_approval_standing_grants" ("grant_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "operator_approval_standing_grants" ADD FOREIGN KEY ("minted_by_approval_id") REFERENCES "operator_approvals" ("approval_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`worker_environment_session_attachments`,tables:[`worker_environment_session_attachments`],indexes:[`worker_environment_session_attachments_session_key`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "worker_environment_session_attachments" (
  "session_id" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "session_lifecycle_revision" text COLLATE "C",
  "environment_id" text COLLATE "C" NOT NULL,
  "generation" bigint NOT NULL,
  "created_at_ms" bigint NOT NULL,
  "last_used_at_ms" bigint NOT NULL,
  "closed_at_ms" bigint,
  PRIMARY KEY ("session_id"),
  CHECK (("generation" >= 1)),
  UNIQUE ("environment_id")
);

CREATE INDEX "worker_environment_session_attachments_session_key" ON "worker_environment_session_attachments" (("agent_id") ASC, ("session_key") ASC);

ALTER TABLE "worker_environment_session_attachments" ADD FOREIGN KEY ("environment_id") REFERENCES "worker_environments" ("environment_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`durable_background_processes`,tables:[`durable_background_processes`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "durable_background_processes" (
  "id" text COLLATE "C" NOT NULL,
  "record_json" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("id")
);
`},{id:`sandbox_persistent_execs`,tables:[`sandbox_persistent_execs`],indexes:[`idx_sandbox_persistent_execs_container`,`idx_sandbox_persistent_execs_container_name`,`idx_sandbox_persistent_execs_source`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "sandbox_persistent_execs" (
  "owner_key" text COLLATE "C" NOT NULL,
  "source_identity" text COLLATE "C" NOT NULL,
  "attempt_id" text COLLATE "C" NOT NULL,
  "owner_json" text COLLATE "C" NOT NULL,
  "backend_id" text COLLATE "C" NOT NULL,
  "backend_target_json" text COLLATE "C" NOT NULL,
  "workspace_binding_json" text COLLATE "C" NOT NULL,
  "container_id" text COLLATE "C" NOT NULL,
  "container_name" text COLLATE "C" NOT NULL,
  "container_started_at" text COLLATE "C" NOT NULL,
  "revision" bigint NOT NULL,
  "phase" text COLLATE "C" NOT NULL,
  "receipt_json" text COLLATE "C",
  "error" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("owner_key"),
  CHECK (("backend_id" = 'docker')),
  CHECK (("revision" > 0)),
  CHECK (("phase" IN ('reserved', 'prepared', 'running', 'stopping', 'uncertain', 'stopped'))),
  CHECK (("phase" NOT IN ('prepared', 'running')) OR "receipt_json" IS NOT NULL),
  UNIQUE ("attempt_id")
);

CREATE INDEX "idx_sandbox_persistent_execs_container" ON "sandbox_persistent_execs" (("container_id") ASC, ("owner_key") ASC);

CREATE INDEX "idx_sandbox_persistent_execs_container_name" ON "sandbox_persistent_execs" (("container_name") ASC, ("owner_key") ASC);

CREATE INDEX "idx_sandbox_persistent_execs_source" ON "sandbox_persistent_execs" (("source_identity") ASC, ("owner_key") ASC);
`},{id:`user_background_images`,tables:[`user_background_images`],indexes:[],dependencies:[`user_profiles`],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "user_background_images" (
  "profile_id" text COLLATE "C" NOT NULL,
  "asset_id" text COLLATE "C" NOT NULL,
  "image" bytea NOT NULL,
  "width" bigint NOT NULL,
  "height" bigint NOT NULL,
  PRIMARY KEY ("profile_id"),
  CHECK ((octet_length("image") BETWEEN 1 AND 2097152)),
  CHECK (("width" BETWEEN 1 AND 2560)),
  CHECK (("height" BETWEEN 1 AND 2560)),
  UNIQUE ("asset_id")
);

ALTER TABLE "user_background_images" ADD FOREIGN KEY ("profile_id") REFERENCES "user_profiles" ("id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`update_runs`,tables:[`update_runs`],indexes:[`idx_update_runs_created`,`idx_update_runs_active`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "update_runs" (
  "run_id" text COLLATE "C" NOT NULL,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  "trigger" text COLLATE "C" NOT NULL,
  "phase" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "reason" text COLLATE "C",
  "origin_json" text COLLATE "C" NOT NULL,
  "target_json" text COLLATE "C" NOT NULL,
  "before_json" text COLLATE "C" NOT NULL,
  "after_json" text COLLATE "C" NOT NULL,
  "steps_json" text COLLATE "C" NOT NULL,
  "verification_json" text COLLATE "C" NOT NULL,
  "repair_json" text COLLATE "C" NOT NULL,
  "confirmed_at_ms" bigint,
  "finished_at_ms" bigint,
  "downtime_ms" bigint,
  PRIMARY KEY ("run_id"),
  CHECK (("trigger" IN ('chat', 'control-ui', 'cli', 'campaign', 'mac-app', 'api'))),
  CHECK (("phase" IN ('requested', 'staging', 'validating', 'repairing', 'activating', 'restarting', 'verifying', 'finished'))),
  CHECK (("status" IN ('running', 'succeeded', 'failed', 'rolled-back', 'skipped'))),
  CHECK ((octet_length(convert_to("origin_json", 'UTF8')) <= 16384)),
  CHECK ((octet_length(convert_to("target_json", 'UTF8')) <= 16384)),
  CHECK ((octet_length(convert_to("before_json", 'UTF8')) <= 16384)),
  CHECK ((octet_length(convert_to("after_json", 'UTF8')) <= 16384)),
  CHECK ((octet_length(convert_to("steps_json", 'UTF8')) <= 16384)),
  CHECK ((octet_length(convert_to("verification_json", 'UTF8')) <= 16384)),
  CHECK ((octet_length(convert_to("repair_json", 'UTF8')) <= 16384)),
  CHECK ((("status" = 'running') AND ("phase" != 'finished') AND "finished_at_ms" IS NULL) OR (("status" != 'running') AND ("phase" = 'finished') AND "finished_at_ms" IS NOT NULL))
);

CREATE INDEX "idx_update_runs_active" ON "update_runs" (("status") ASC, ("created_at_ms") DESC, ("run_id") ASC);

CREATE INDEX "idx_update_runs_created" ON "update_runs" (("created_at_ms") DESC, ("run_id") ASC);
`},{id:`session_repository_workspaces`,tables:[`session_repository_workspaces`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "session_repository_workspaces" (
  "workspace_id" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "url" text COLLATE "C" NOT NULL,
  "requested_ref" text COLLATE "C",
  "run_setup_script" bigint NOT NULL DEFAULT 0,
  "base_commit" text COLLATE "C",
  "base_manifest_hash" text COLLATE "C",
  "branch" text COLLATE "C" NOT NULL,
  "checkpoint_ref" text COLLATE "C",
  "manifest_hash" text COLLATE "C",
  "revision" bigint NOT NULL,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  "disk_authority_json" text COLLATE "C",
  PRIMARY KEY ("workspace_id"),
  CHECK ((char_length("workspace_id") = 36)),
  CHECK ((char_length("agent_id") BETWEEN 1 AND 128)),
  CHECK ((char_length("session_key") BETWEEN 1 AND 1024)),
  CHECK ((char_length("url") BETWEEN 1 AND 4096)),
  CHECK ("requested_ref" IS NULL OR (char_length("requested_ref") BETWEEN 1 AND 1024)),
  CHECK (("run_setup_script" IN (0, 1))),
  CHECK ("base_commit" IS NULL OR (char_length("base_commit") IN (40, 64))),
  CHECK ((char_length("branch") BETWEEN 1 AND 256)),
  CHECK (("revision" >= 0)),
  CHECK ("base_manifest_hash" IS NULL OR "base_commit" IS NOT NULL),
  CHECK (("checkpoint_ref" IS NULL AND "manifest_hash" IS NULL) OR ("checkpoint_ref" IS NOT NULL AND "manifest_hash" IS NOT NULL AND "base_manifest_hash" IS NOT NULL)),
  UNIQUE ("agent_id", "session_key")
);
`},{id:`github_repository_publication_requests`,tables:[`github_repository_publication_requests`],indexes:[`idx_github_repository_publication_shared_request`,`idx_github_repository_publication_personal_request`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "github_repository_publication_requests" (
  "request_id" text COLLATE "C" NOT NULL,
  "owner_profile_id" text COLLATE "C",
  "connection_generation" text COLLATE "C",
  "idempotency_key" text COLLATE "C" NOT NULL,
  "request_digest" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C" NOT NULL,
  "session_lifecycle_revision" text COLLATE "C",
  "requester_authority_json" text COLLATE "C",
  "session_key" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "workspace_id" text COLLATE "C" NOT NULL,
  "checkpoint_ref" text COLLATE "C",
  "checkpoint_digest" text COLLATE "C",
  "claim_id" text COLLATE "C",
  "run_id" text COLLATE "C",
  "environment_id" text COLLATE "C",
  "owner_epoch" bigint,
  "placement_generation" bigint,
  "identity_source" text COLLATE "C" NOT NULL,
  "identity_profile_id" text COLLATE "C",
  "identity_account_id" bigint NOT NULL,
  "identity_login" text COLLATE "C" NOT NULL,
  "title" text COLLATE "C",
  "body" text COLLATE "C",
  "status" text COLLATE "C" NOT NULL,
  "gateway_instance_id" text COLLATE "C",
  "execution_id" text COLLATE "C",
  "last_effect" text COLLATE "C",
  "effect_state" text COLLATE "C",
  "push_repository" text COLLATE "C",
  "repository" text COLLATE "C",
  "branch" text COLLATE "C" NOT NULL,
  "base_branch" text COLLATE "C",
  "source_head_commit" text COLLATE "C",
  "source_index_tree" text COLLATE "C",
  "workspace_tree" text COLLATE "C",
  "previous_head_commit" text COLLATE "C",
  "pushed_head_commit" text COLLATE "C",
  "head_commit" text COLLATE "C",
  "pull_request_url" text COLLATE "C",
  "error_code" text COLLATE "C",
  "next_action" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  "reported_at_ms" bigint,
  "draft" bigint,
  PRIMARY KEY ("request_id"),
  CHECK (("identity_source" IN ('system-detected', 'system-configured', 'agent-override', 'personal'))),
  CHECK (("status" IN ('requested', 'publishing', 'needs_confirmation', 'published', 'failed'))),
  CHECK (("last_effect" IN ('push', 'pull_request'))),
  CHECK (("effect_state" IN ('dispatched', 'observed'))),
  CHECK ((("identity_source" = 'personal') AND "owner_profile_id" IS NOT NULL AND "connection_generation" IS NOT NULL) OR (("identity_source" <> 'personal') AND "owner_profile_id" IS NULL AND "connection_generation" IS NULL)),
  CHECK (("checkpoint_ref" IS NULL AND "checkpoint_digest" IS NULL) OR ("checkpoint_ref" IS NOT NULL AND "checkpoint_digest" IS NOT NULL)),
  CHECK (("last_effect" IS NULL AND "effect_state" IS NULL) OR ("last_effect" IS NOT NULL AND "effect_state" IS NOT NULL))
);

CREATE UNIQUE INDEX "idx_github_repository_publication_personal_request" ON "github_repository_publication_requests" (("owner_profile_id") ASC, ("session_id") ASC, ("idempotency_key") ASC) WHERE "owner_profile_id" IS NOT NULL;

CREATE UNIQUE INDEX "idx_github_repository_publication_shared_request" ON "github_repository_publication_requests" (("session_id") ASC, ("idempotency_key") ASC) WHERE "owner_profile_id" IS NULL;
`},{id:`github_publication_session_lifecycles`,tables:[`github_publication_session_lifecycles`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "github_publication_session_lifecycles" (
  "publication_kind" text COLLATE "C" NOT NULL,
  "request_id" text COLLATE "C" NOT NULL,
  "lifecycle_revision" text COLLATE "C",
  "requester_authority_json" text COLLATE "C",
  PRIMARY KEY ("publication_kind", "request_id"),
  CHECK (("publication_kind" IN ('shared', 'personal')))
);
`},{id:`github_personal_publication_requests`,tables:[`github_personal_publication_requests`],indexes:[`idx_github_personal_publication_owner_session`,`idx_github_personal_publication_pending`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "github_personal_publication_requests" (
  "request_id" text COLLATE "C" NOT NULL,
  "owner_profile_id" text COLLATE "C" NOT NULL,
  "connection_generation" text COLLATE "C" NOT NULL,
  "idempotency_key" text COLLATE "C" NOT NULL,
  "request_digest" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "worktree_id" text COLLATE "C" NOT NULL,
  "repository_fingerprint" text COLLATE "C" NOT NULL,
  "identity_source" text COLLATE "C" NOT NULL,
  "identity_profile_id" text COLLATE "C" NOT NULL,
  "identity_account_id" bigint NOT NULL,
  "identity_login" text COLLATE "C" NOT NULL,
  "title" text COLLATE "C",
  "body" text COLLATE "C",
  "status" text COLLATE "C" NOT NULL,
  "gateway_instance_id" text COLLATE "C",
  "execution_id" text COLLATE "C",
  "last_effect" text COLLATE "C",
  "effect_state" text COLLATE "C",
  "push_repository" text COLLATE "C" NOT NULL,
  "repository" text COLLATE "C" NOT NULL,
  "branch" text COLLATE "C" NOT NULL,
  "base_branch" text COLLATE "C" NOT NULL,
  "source_head_commit" text COLLATE "C" NOT NULL,
  "source_index_tree" text COLLATE "C" NOT NULL,
  "workspace_tree" text COLLATE "C" NOT NULL,
  "head_commit" text COLLATE "C",
  "pull_request_url" text COLLATE "C",
  "error_code" text COLLATE "C",
  "next_action" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  "reported_at_ms" bigint,
  "draft" bigint,
  PRIMARY KEY ("request_id"),
  CHECK ((char_length("request_id") = 36)),
  CHECK ((char_length("owner_profile_id") BETWEEN 1 AND 128)),
  CHECK ((char_length("connection_generation") = 36)),
  CHECK ((char_length("idempotency_key") BETWEEN 1 AND 128)),
  CHECK ((char_length("request_digest") = 64)),
  CHECK ((char_length("session_id") BETWEEN 1 AND 128)),
  CHECK ((char_length("session_key") BETWEEN 1 AND 1024)),
  CHECK ((char_length("agent_id") BETWEEN 1 AND 128)),
  CHECK ((char_length("worktree_id") BETWEEN 1 AND 128)),
  CHECK ((char_length("repository_fingerprint") BETWEEN 1 AND 256)),
  CHECK (("identity_source" = 'personal')),
  CHECK ((char_length("identity_profile_id") = 36)),
  CHECK (("identity_account_id" >= 1)),
  CHECK ((char_length("identity_login") BETWEEN 1 AND 39)),
  CHECK ("title" IS NULL OR (char_length("title") BETWEEN 1 AND 256)),
  CHECK ("body" IS NULL OR (char_length("body") BETWEEN 1 AND 8192)),
  CHECK (("status" IN ('requested', 'publishing', 'needs_confirmation', 'published', 'failed'))),
  CHECK ("gateway_instance_id" IS NULL OR (char_length("gateway_instance_id") BETWEEN 1 AND 128)),
  CHECK ("execution_id" IS NULL OR (char_length("execution_id") = 36)),
  CHECK ("last_effect" IS NULL OR ("last_effect" IN ('push', 'pull_request'))),
  CHECK ("effect_state" IS NULL OR ("effect_state" IN ('dispatched', 'observed'))),
  CHECK ((char_length("push_repository") BETWEEN 3 AND 256)),
  CHECK ((char_length("repository") BETWEEN 3 AND 256)),
  CHECK ((char_length("branch") BETWEEN 1 AND 256)),
  CHECK ((char_length("base_branch") BETWEEN 1 AND 256)),
  CHECK ((char_length("source_head_commit") IN (40, 64))),
  CHECK ((char_length("source_index_tree") IN (40, 64))),
  CHECK ((char_length("workspace_tree") IN (40, 64))),
  CHECK ("head_commit" IS NULL OR (char_length("head_commit") IN (40, 64))),
  CHECK ("pull_request_url" IS NULL OR (char_length("pull_request_url") BETWEEN 1 AND 2048)),
  CHECK ("error_code" IS NULL OR (char_length("error_code") BETWEEN 1 AND 64)),
  CHECK ("next_action" IS NULL OR (char_length("next_action") BETWEEN 1 AND 1024)),
  CHECK (("created_at_ms" >= 0)),
  CHECK (("updated_at_ms" >= "created_at_ms")),
  CHECK ((("status" = 'publishing') AND "gateway_instance_id" IS NOT NULL AND "execution_id" IS NOT NULL) OR ("status" <> 'publishing')),
  CHECK (("last_effect" IS NULL AND "effect_state" IS NULL) OR ("last_effect" IS NOT NULL AND "effect_state" IS NOT NULL)),
  CHECK ((("status" = 'published') AND "pull_request_url" IS NOT NULL AND "head_commit" IS NOT NULL AND "error_code" IS NULL AND "next_action" IS NULL) OR (("status" = 'failed') AND "error_code" IS NOT NULL AND "next_action" IS NOT NULL) OR (("status" IN ('requested', 'publishing', 'needs_confirmation')) AND "error_code" IS NULL AND "next_action" IS NULL)),
  UNIQUE ("owner_profile_id", "session_id", "idempotency_key")
);

CREATE INDEX "idx_github_personal_publication_owner_session" ON "github_personal_publication_requests" (("owner_profile_id") ASC, ("session_id") ASC, ("created_at_ms") ASC);

CREATE INDEX "idx_github_personal_publication_pending" ON "github_personal_publication_requests" (("status") ASC, ("updated_at_ms") ASC, ("request_id") ASC);
`},{id:`cron_job_runtime_authorities`,tables:[`cron_job_runtime_authorities`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "cron_job_runtime_authorities" (
  "store_key" text COLLATE "C" NOT NULL,
  "job_id" text COLLATE "C" NOT NULL,
  "authority_json" text COLLATE "C",
  "authority_input_fingerprint" text COLLATE "C",
  "recovery_required" bigint NOT NULL,
  PRIMARY KEY ("store_key", "job_id"),
  CHECK (("recovery_required" IN (0, 1))),
  CHECK ((("recovery_required" = 0) AND "authority_json" IS NOT NULL AND "authority_input_fingerprint" IS NOT NULL) OR (("recovery_required" = 1) AND "authority_json" IS NULL AND "authority_input_fingerprint" IS NULL))
);

ALTER TABLE "cron_job_runtime_authorities" ADD FOREIGN KEY ("store_key", "job_id") REFERENCES "cron_jobs" ("store_key", "job_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`cron_run_trigger_state_retirements`,tables:[`cron_run_trigger_state_retirements`],indexes:[],dependencies:[`cron_run_receipts`],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "cron_run_trigger_state_retirements" (
  "receipt_id" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("receipt_id")
);

ALTER TABLE "cron_run_trigger_state_retirements" ADD FOREIGN KEY ("receipt_id") REFERENCES "cron_run_receipts" ("receipt_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`execution_identity_contexts`,tables:[`execution_identity_contexts`],indexes:[`execution_identity_contexts_run_created_idx`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "execution_identity_contexts" (
  "context_id" text COLLATE "C" NOT NULL,
  "execution_id" text COLLATE "C" NOT NULL,
  "run_id" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  "coverage_state" text COLLATE "C" NOT NULL,
  "context_bytes" bigint NOT NULL,
  "context_json" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("context_id"),
  CHECK ((char_length("context_id") BETWEEN 1 AND 256)),
  CHECK ((char_length("execution_id") BETWEEN 1 AND 256)),
  CHECK ((char_length("run_id") BETWEEN 1 AND 256)),
  CHECK (("created_at" >= 0)),
  CHECK (("coverage_state" IN ('attribution-only', 'unattributed', 'unknown', 'unsupported'))),
  CHECK (("context_bytes" BETWEEN 1 AND 16384)),
  CHECK ((char_length("context_json") > 0)),
  UNIQUE ("execution_id"),
  UNIQUE ("created_at", "context_id")
);

CREATE INDEX "execution_identity_contexts_run_created_idx" ON "execution_identity_contexts" (("run_id") ASC, ("created_at") ASC, ("execution_id") ASC);
`},{id:`mcp_oauth_pending_authorizations`,tables:[`mcp_oauth_pending_authorizations`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "mcp_oauth_pending_authorizations" (
  "state" text COLLATE "C" NOT NULL,
  "store_key" text COLLATE "C" NOT NULL,
  "create_time" bigint NOT NULL,
  PRIMARY KEY ("state")
);
`},{id:`node_worker_launch_containers`,tables:[`node_worker_launch_containers`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "node_worker_launch_containers" (
  "launch_id" text COLLATE "C" NOT NULL,
  "container_json" text COLLATE "C",
  PRIMARY KEY ("launch_id")
);
`},{id:`node_worker_launch_boots`,tables:[`node_worker_launch_boots`],indexes:[],dependencies:[`node_worker_launches`],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "node_worker_launch_boots" (
  "launch_id" text COLLATE "C" NOT NULL,
  "boot_id" text COLLATE "C",
  PRIMARY KEY ("launch_id"),
  CHECK ("boot_id" IS NULL OR (char_length("boot_id") BETWEEN 1 AND 128))
);

ALTER TABLE "node_worker_launch_boots" ADD FOREIGN KEY ("launch_id") REFERENCES "node_worker_launches" ("launch_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`node_worker_launch_cleanup`,tables:[`node_worker_launch_cleanup`],indexes:[],dependencies:[`node_worker_launches`],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "node_worker_launch_cleanup" (
  "launch_id" text COLLATE "C" NOT NULL,
  "cleanup_mode" text COLLATE "C" NOT NULL,
  "lineage_settled" bigint,
  PRIMARY KEY ("launch_id"),
  CHECK (("cleanup_mode" IN ('process-group', 'owned-anchor'))),
  CHECK ("lineage_settled" IS NULL OR ("lineage_settled" = 1))
);

ALTER TABLE "node_worker_launch_cleanup" ADD FOREIGN KEY ("launch_id") REFERENCES "node_worker_launches" ("launch_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`node_worker_launch_process_scopes`,tables:[`node_worker_launch_process_scopes`],indexes:[],dependencies:[`node_worker_launches`],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "node_worker_launch_process_scopes" (
  "launch_id" text COLLATE "C" NOT NULL,
  "scope_kind" text COLLATE "C" NOT NULL,
  "descendants_reaped" bigint,
  PRIMARY KEY ("launch_id"),
  CHECK (("scope_kind" = 'linux-subreaper')),
  CHECK ("descendants_reaped" IS NULL OR ("descendants_reaped" = 1))
);

ALTER TABLE "node_worker_launch_process_scopes" ADD FOREIGN KEY ("launch_id") REFERENCES "node_worker_launches" ("launch_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`node_worker_launches`,tables:[`node_worker_launches`],indexes:[`idx_node_worker_launches_terminal_completed`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "node_worker_launches" (
  "launch_id" text COLLATE "C" NOT NULL,
  "plan_hash" text COLLATE "C" NOT NULL,
  "gateway_namespace" text COLLATE "C" NOT NULL,
  "environment_id" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C" NOT NULL,
  "owner_epoch" bigint NOT NULL,
  "placement_generation" bigint NOT NULL,
  "run_id" text COLLATE "C" NOT NULL,
  "state" text COLLATE "C" NOT NULL,
  "supervisor_pid" bigint NOT NULL,
  "supervisor_start_time" bigint NOT NULL,
  "worker_pid" bigint,
  "worker_start_time" bigint,
  "result_json" text COLLATE "C",
  "error_text" text COLLATE "C",
  "completed_at_ms" bigint,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("launch_id"),
  CHECK ((char_length("launch_id") BETWEEN 1 AND 256) AND ("launch_id" IS NOT NULL OR NULL)),
  CHECK ((char_length("plan_hash") = 64) AND ("plan_hash" COLLATE "C" !~ '\\A.*[^0-9a-f].*\\Z')),
  CHECK ((char_length("gateway_namespace") BETWEEN 1 AND 128) AND ("gateway_namespace" COLLATE "C" !~ '\\A.*[^A-Za-z0-9._-].*\\Z') AND ("gateway_namespace" COLLATE "C" ~ '\\A[A-Za-z0-9].*\\Z')),
  CHECK ((char_length("environment_id") BETWEEN 1 AND 256) AND ("environment_id" IS NOT NULL OR NULL)),
  CHECK ((char_length("session_id") BETWEEN 1 AND 256) AND ("session_id" IS NOT NULL OR NULL)),
  CHECK (("owner_epoch" BETWEEN 1 AND 9007199254740991)),
  CHECK (("placement_generation" BETWEEN 0 AND 9007199254740991)),
  CHECK ((char_length("run_id") BETWEEN 1 AND 256) AND ("run_id" IS NOT NULL OR NULL)),
  CHECK (("state" IN ('pending', 'running', 'completed', 'failed', 'interrupted', 'cancelled'))),
  CHECK (("supervisor_pid" BETWEEN 1 AND 2147483647)),
  CHECK (("supervisor_start_time" BETWEEN 0 AND 9007199254740991)),
  CHECK ("worker_pid" IS NULL OR ("worker_pid" BETWEEN 1 AND 2147483647)),
  CHECK ("worker_start_time" IS NULL OR ("worker_start_time" BETWEEN 0 AND 9007199254740991)),
  CHECK ("result_json" IS NULL OR ((octet_length(convert_to("result_json", 'UTF8')) BETWEEN 1 AND 65536) AND ("result_json" IS NOT NULL OR NULL) AND ("result_json" IS JSON))),
  CHECK ("error_text" IS NULL OR ((octet_length(convert_to("error_text", 'UTF8')) BETWEEN 1 AND 4096) AND ("error_text" IS NOT NULL OR NULL) AND (strpos("error_text", '
') = 0) AND (strpos("error_text", '\r') = 0))),
  CHECK ("completed_at_ms" IS NULL OR ("completed_at_ms" BETWEEN 0 AND 9007199254740991)),
  CHECK (("created_at_ms" BETWEEN 0 AND 9007199254740991)),
  CHECK (("updated_at_ms" BETWEEN "created_at_ms" AND 9007199254740991)),
  CHECK ((("worker_pid" IS NULL) = ("worker_start_time" IS NULL))),
  CHECK ((("state" = 'pending') AND "worker_pid" IS NULL AND "result_json" IS NULL AND "error_text" IS NULL AND "completed_at_ms" IS NULL) OR (("state" = 'running') AND "worker_pid" IS NOT NULL AND "result_json" IS NULL AND "error_text" IS NULL AND "completed_at_ms" IS NULL) OR (("state" = 'completed') AND "result_json" IS NOT NULL AND "error_text" IS NULL AND ("completed_at_ms" BETWEEN "created_at_ms" AND "updated_at_ms")) OR (("state" IN ('failed', 'interrupted', 'cancelled')) AND "result_json" IS NULL AND "error_text" IS NOT NULL AND ("completed_at_ms" BETWEEN "created_at_ms" AND "updated_at_ms")))
);

CREATE INDEX "idx_node_worker_launches_terminal_completed" ON "node_worker_launches" (("completed_at_ms") ASC, ("launch_id") ASC) WHERE "completed_at_ms" IS NOT NULL;
`},{id:`node_worker_prepared_workspaces`,tables:[`node_worker_prepared_workspaces`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "node_worker_prepared_workspaces" (
  "preparation_key" text COLLATE "C" NOT NULL,
  "cache_key" text COLLATE "C" NOT NULL,
  "gateway_namespace" text COLLATE "C" NOT NULL,
  "workspace_dir" text COLLATE "C" NOT NULL,
  "home_dir" text COLLATE "C" NOT NULL,
  "source_manifest_ref" text COLLATE "C" NOT NULL,
  "prepared_manifest_ref" text COLLATE "C" NOT NULL,
  "state" text COLLATE "C" NOT NULL,
  "environment_id" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C",
  "session_key" text COLLATE "C",
  "owner_epoch" bigint,
  "created_at_ms" bigint NOT NULL,
  "bound_at_ms" bigint,
  "retired_at_ms" bigint,
  PRIMARY KEY ("preparation_key"),
  CHECK ((char_length("preparation_key") = 64) AND ("preparation_key" COLLATE "C" !~ '\\A.*[^0-9a-f].*\\Z')),
  CHECK ((char_length("cache_key") = 64) AND ("cache_key" COLLATE "C" !~ '\\A.*[^0-9a-f].*\\Z')),
  CHECK ((char_length("gateway_namespace") > 0)),
  CHECK ((char_length("workspace_dir") > 0)),
  CHECK ((char_length("home_dir") > 0)),
  CHECK ((char_length("source_manifest_ref") = 71) AND (substr("source_manifest_ref", 1, 7) = 'sha256:') AND (substr("source_manifest_ref", 8) COLLATE "C" !~ '\\A.*[^0-9a-f].*\\Z')),
  CHECK ((char_length("prepared_manifest_ref") = 71) AND (substr("prepared_manifest_ref", 1, 7) = 'sha256:') AND (substr("prepared_manifest_ref", 8) COLLATE "C" !~ '\\A.*[^0-9a-f].*\\Z')),
  CHECK (("state" IN ('available', 'bound', 'retiring', 'retired'))),
  CHECK ((char_length("environment_id") > 0)),
  CHECK (("owner_epoch" BETWEEN 1 AND 9007199254740991)),
  CHECK (("created_at_ms" BETWEEN 0 AND 9007199254740991)),
  CHECK (("bound_at_ms" BETWEEN "created_at_ms" AND 9007199254740991)),
  CHECK (("retired_at_ms" BETWEEN coalesce("bound_at_ms", "created_at_ms") AND 9007199254740991)),
  CHECK (("session_id" IS NULL AND "session_key" IS NULL AND "owner_epoch" IS NULL AND "bound_at_ms" IS NULL) OR ("session_id" IS NOT NULL AND (char_length("session_id") > 0) AND "session_key" IS NOT NULL AND (char_length("session_key") > 0) AND "owner_epoch" IS NOT NULL AND "bound_at_ms" IS NOT NULL)),
  CHECK ((("state" = 'available') AND "bound_at_ms" IS NULL AND "retired_at_ms" IS NULL) OR (("state" = 'bound') AND "bound_at_ms" IS NOT NULL AND "retired_at_ms" IS NULL) OR (("state" = 'retiring') AND "retired_at_ms" IS NULL) OR (("state" = 'retired') AND "retired_at_ms" IS NOT NULL)),
  UNIQUE ("workspace_dir")
);
`},{id:`node_worker_turns`,tables:[`node_worker_turns`],indexes:[`idx_node_worker_turns_terminal_completed`,`idx_node_worker_turns_active_owner`],dependencies:[`node_worker_launches`],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "node_worker_turns" (
  "turn_id" text COLLATE "C" NOT NULL,
  "owner_launch_id" text COLLATE "C" NOT NULL,
  "plan_hash" text COLLATE "C" NOT NULL,
  "run_id" text COLLATE "C" NOT NULL,
  "state" text COLLATE "C" NOT NULL,
  "result_json" text COLLATE "C",
  "error_text" text COLLATE "C",
  "completed_at_ms" bigint,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("turn_id"),
  CHECK ((char_length("turn_id") BETWEEN 1 AND 256) AND ("turn_id" IS NOT NULL OR NULL)),
  CHECK ((char_length("plan_hash") = 64) AND ("plan_hash" COLLATE "C" !~ '\\A.*[^0-9a-f].*\\Z')),
  CHECK ((char_length("run_id") BETWEEN 1 AND 256) AND ("run_id" IS NOT NULL OR NULL)),
  CHECK (("state" IN ('running', 'completed', 'failed', 'interrupted', 'cancelled'))),
  CHECK ("result_json" IS NULL OR ((octet_length(convert_to("result_json", 'UTF8')) BETWEEN 1 AND 65536) AND ("result_json" IS NOT NULL OR NULL) AND ("result_json" IS JSON))),
  CHECK ("error_text" IS NULL OR ((octet_length(convert_to("error_text", 'UTF8')) BETWEEN 1 AND 4096) AND ("error_text" IS NOT NULL OR NULL) AND (strpos("error_text", '
') = 0) AND (strpos("error_text", '\r') = 0))),
  CHECK ("completed_at_ms" IS NULL OR ("completed_at_ms" BETWEEN 0 AND 9007199254740991)),
  CHECK (("created_at_ms" BETWEEN 0 AND 9007199254740991)),
  CHECK (("updated_at_ms" BETWEEN "created_at_ms" AND 9007199254740991)),
  CHECK ((("state" = 'running') AND "result_json" IS NULL AND "error_text" IS NULL AND "completed_at_ms" IS NULL) OR (("state" = 'completed') AND "result_json" IS NOT NULL AND "error_text" IS NULL AND ("completed_at_ms" BETWEEN "created_at_ms" AND "updated_at_ms")) OR (("state" IN ('failed', 'interrupted', 'cancelled')) AND "result_json" IS NULL AND "error_text" IS NOT NULL AND ("completed_at_ms" BETWEEN "created_at_ms" AND "updated_at_ms")))
);

CREATE UNIQUE INDEX "idx_node_worker_turns_active_owner" ON "node_worker_turns" (("owner_launch_id") ASC) WHERE ("state" = 'running');

CREATE INDEX "idx_node_worker_turns_terminal_completed" ON "node_worker_turns" (("completed_at_ms") ASC, ("turn_id") ASC) WHERE "completed_at_ms" IS NOT NULL;

ALTER TABLE "node_worker_turns" ADD FOREIGN KEY ("owner_launch_id") REFERENCES "node_worker_launches" ("launch_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`operator_approval_execution_identities`,tables:[`operator_approval_execution_identities`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "operator_approval_execution_identities" (
  "approval_id" text COLLATE "C" NOT NULL,
  "source_context_id" text COLLATE "C" NOT NULL,
  "source_execution_id" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("approval_id"),
  CHECK ((char_length("source_context_id") BETWEEN 1 AND 256) AND ("source_context_id" = btrim("source_context_id"))),
  CHECK ((char_length("source_execution_id") BETWEEN 1 AND 256) AND ("source_execution_id" = btrim("source_execution_id")))
);

ALTER TABLE "operator_approval_execution_identities" ADD FOREIGN KEY ("approval_id") REFERENCES "operator_approvals" ("approval_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`web_push_approval_deliveries`,tables:[`web_push_approval_deliveries`],indexes:[`idx_web_push_approval_deliveries_subscription`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "web_push_approval_deliveries" (
  "approval_id" text COLLATE "C" NOT NULL,
  "subscription_id" text COLLATE "C" NOT NULL,
  "device_id" text COLLATE "C" NOT NULL,
  "user_profile_id" text COLLATE "C",
  "prepared_at_ms" bigint NOT NULL,
  PRIMARY KEY ("approval_id", "subscription_id")
);

CREATE INDEX "idx_web_push_approval_deliveries_subscription" ON "web_push_approval_deliveries" (("subscription_id") ASC, ("approval_id") ASC);

ALTER TABLE "web_push_approval_deliveries" ADD FOREIGN KEY ("subscription_id") REFERENCES "web_push_subscriptions" ("subscription_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "web_push_approval_deliveries" ADD FOREIGN KEY ("approval_id") REFERENCES "operator_approvals" ("approval_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`web_push_subscription_openclaw_id_grants`,tables:[`web_push_subscription_openclaw_id_grants`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "web_push_subscription_openclaw_id_grants" (
  "subscription_id" text COLLATE "C" NOT NULL,
  "principal_json" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("subscription_id")
);

ALTER TABLE "web_push_subscription_openclaw_id_grants" ADD FOREIGN KEY ("subscription_id") REFERENCES "web_push_subscriptions" ("subscription_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`execution_decision_facts`,tables:[`execution_decision_facts`],indexes:[`execution_decision_facts_cursor_id_idx`,`execution_decision_facts_context_occurred_idx`,`execution_decision_facts_run_occurred_idx`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "execution_decision_facts" (
  "cursor_id" bigint NOT NULL,
  "receipt_id" text COLLATE "C" NOT NULL,
  "context_id" text COLLATE "C" NOT NULL,
  "execution_id" text COLLATE "C" NOT NULL,
  "run_id" text COLLATE "C" NOT NULL,
  "action_id" text COLLATE "C",
  "action_family" text COLLATE "C" NOT NULL,
  "decision_outcome" text COLLATE "C" NOT NULL,
  "coverage_state" text COLLATE "C" NOT NULL,
  "reason_code" text COLLATE "C" NOT NULL,
  "owner" text COLLATE "C" NOT NULL,
  "source_ref" text COLLATE "C" NOT NULL,
  "occurred_at" bigint NOT NULL,
  "receipt_bytes" bigint NOT NULL,
  "receipt_json" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("receipt_id"),
  CHECK ((char_length("receipt_id") BETWEEN 1 AND 256)),
  CHECK ((char_length("context_id") BETWEEN 1 AND 256)),
  CHECK ((char_length("execution_id") BETWEEN 1 AND 256)),
  CHECK ((char_length("run_id") BETWEEN 1 AND 256)),
  CHECK ("action_id" IS NULL OR (char_length("action_id") BETWEEN 1 AND 256)),
  CHECK ((char_length("action_family") BETWEEN 1 AND 256)),
  CHECK (("decision_outcome" IN ('allowed', 'denied', 'not-applicable', 'unknown'))),
  CHECK (("coverage_state" IN ('enforced', 'attribution-only', 'unattributed', 'unknown', 'unsupported'))),
  CHECK ((char_length("reason_code") BETWEEN 1 AND 256)),
  CHECK ((char_length("owner") BETWEEN 1 AND 256)),
  CHECK ((char_length("source_ref") BETWEEN 1 AND 256)),
  CHECK (("occurred_at" >= 0)),
  CHECK (("receipt_bytes" BETWEEN 1 AND 16384)),
  CHECK ((char_length("receipt_json") > 0)),
  UNIQUE ("occurred_at", "receipt_id")
);

CREATE INDEX "execution_decision_facts_context_occurred_idx" ON "execution_decision_facts" (("context_id") ASC, ("occurred_at") ASC, ("receipt_id") ASC);

CREATE UNIQUE INDEX "execution_decision_facts_cursor_id_idx" ON "execution_decision_facts" (("cursor_id") ASC);

CREATE INDEX "execution_decision_facts_run_occurred_idx" ON "execution_decision_facts" (("run_id") ASC, ("occurred_at") ASC, ("receipt_id") ASC);
`},{id:`execution_owner_lifecycle_bindings`,tables:[`execution_owner_lifecycle_bindings`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "execution_owner_lifecycle_bindings" (
  "owner_kind" text COLLATE "C" NOT NULL,
  "owner_id" text COLLATE "C" NOT NULL,
  "context_id" text COLLATE "C" NOT NULL,
  "execution_id" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("owner_kind", "owner_id")
);
`},{id:`outbound_message_execution_bindings`,tables:[`outbound_message_execution_bindings`],indexes:[`outbound_message_execution_bindings_execution_event_idx`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "outbound_message_execution_bindings" (
  "event_id" text COLLATE "C" NOT NULL,
  "context_id" text COLLATE "C" NOT NULL,
  "execution_id" text COLLATE "C" NOT NULL,
  "run_id" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("event_id"),
  CHECK ((char_length("context_id") BETWEEN 1 AND 256)),
  CHECK ((char_length("execution_id") BETWEEN 1 AND 256)),
  CHECK ((char_length("run_id") BETWEEN 1 AND 256))
);

CREATE INDEX "outbound_message_execution_bindings_execution_event_idx" ON "outbound_message_execution_bindings" (("context_id") ASC, ("execution_id") ASC, ("run_id") ASC, ("event_id") ASC);

ALTER TABLE "outbound_message_execution_bindings" ADD FOREIGN KEY ("event_id") REFERENCES "audit_events" ("event_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`outbound_message_progress`,tables:[`outbound_message_progress`],indexes:[`outbound_message_progress_occurred_idx`,`outbound_message_progress_run_occurred_idx`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "outbound_message_progress" (
  "sequence" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "progress_id" text COLLATE "C" NOT NULL,
  "source_id" text COLLATE "C" NOT NULL,
  "source_sequence" bigint NOT NULL,
  "schema_version" bigint NOT NULL,
  "occurred_at" bigint NOT NULL,
  "action" text COLLATE "C" NOT NULL,
  "outcome" text COLLATE "C" NOT NULL,
  "actor_type" text COLLATE "C" NOT NULL,
  "actor_id" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C",
  "run_id" text COLLATE "C",
  "context_id" text COLLATE "C",
  "execution_id" text COLLATE "C",
  "channel" text COLLATE "C" NOT NULL,
  "conversation_kind" text COLLATE "C" NOT NULL,
  "duration_ms" bigint,
  "account_ref" text COLLATE "C",
  "conversation_ref" text COLLATE "C",
  "target_ref" text COLLATE "C",
  PRIMARY KEY ("sequence"),
  CHECK ((char_length("progress_id") BETWEEN 1 AND 256)),
  CHECK ((char_length("source_id") BETWEEN 1 AND 512)),
  CHECK (("source_sequence" >= 1)),
  CHECK (("schema_version" = 1)),
  CHECK (("occurred_at" >= 0)),
  CHECK (("action" IN ('message.outbound.queued', 'message.outbound.platform-started'))),
  CHECK (("outcome" IN ('queued', 'platform_started'))),
  CHECK (("actor_type" IN ('agent', 'system'))),
  CHECK ((char_length("actor_id") BETWEEN 1 AND 256)),
  CHECK ("agent_id" IS NULL OR (char_length("agent_id") BETWEEN 1 AND 256)),
  CHECK ("run_id" IS NULL OR (char_length("run_id") BETWEEN 1 AND 256)),
  CHECK ((char_length("channel") BETWEEN 1 AND 256)),
  CHECK (("conversation_kind" IN ('direct', 'group', 'channel', 'unknown'))),
  CHECK ("duration_ms" IS NULL OR ("duration_ms" >= 0)),
  UNIQUE ("progress_id"),
  UNIQUE ("source_id"),
  UNIQUE ("occurred_at", "progress_id")
);

CREATE INDEX "outbound_message_progress_occurred_idx" ON "outbound_message_progress" (("occurred_at") ASC, ("sequence") ASC);

CREATE INDEX "outbound_message_progress_run_occurred_idx" ON "outbound_message_progress" (("run_id") ASC NULLS FIRST, ("occurred_at") ASC, ("sequence") ASC);
`},{id:`agent_provenance`,tables:[`agent_provenance`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "agent_provenance" (
  "agent_id" text COLLATE "C" NOT NULL,
  "created_via" text COLLATE "C" NOT NULL,
  "creator_agent_id" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  PRIMARY KEY ("agent_id"),
  CHECK (("created_via" IN ('operator', 'agent', 'template')))
);
`},{id:`cron_run_receipts`,tables:[`cron_run_receipts`],indexes:[`cron_run_receipts_cursor_id_idx`,`idx_cron_run_receipts_active_job`,`idx_cron_run_receipts_job_history`],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "cron_run_receipts" (
  "cursor_id" bigint NOT NULL,
  "receipt_id" text COLLATE "C" NOT NULL,
  "store_key" text COLLATE "C" NOT NULL,
  "job_id" text COLLATE "C" NOT NULL,
  "config_revision" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "request_run_id" text COLLATE "C",
  "delivery_attempt_state" text COLLATE "C" NOT NULL DEFAULT 'unknown',
  "status" text COLLATE "C" NOT NULL,
  "owner_pid" bigint NOT NULL,
  "owner_start_time" bigint,
  "started_at_ms" bigint NOT NULL,
  "finished_at_ms" bigint,
  "error_text" text COLLATE "C",
  PRIMARY KEY ("receipt_id"),
  CHECK (("delivery_attempt_state" IN ('unknown', 'not-started', 'started'))),
  CHECK (("status" IN ('running', 'ok', 'error', 'skipped', 'interrupted', 'superseded'))),
  CHECK ((("status" = 'running') AND "finished_at_ms" IS NULL) OR (("status" != 'running') AND "finished_at_ms" IS NOT NULL))
);

CREATE UNIQUE INDEX "cron_run_receipts_cursor_id_idx" ON "cron_run_receipts" (("cursor_id") ASC);

CREATE UNIQUE INDEX "idx_cron_run_receipts_active_job" ON "cron_run_receipts" (("store_key") ASC, ("job_id") ASC) WHERE ("status" = 'running');

CREATE INDEX "idx_cron_run_receipts_job_history" ON "cron_run_receipts" (("store_key") ASC, ("job_id") ASC, ("started_at_ms") DESC, ("receipt_id") DESC);
`},{id:`config_revision_keys`,tables:[`config_revision_keys`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "config_revision_keys" (
  "id" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "hmac_key" bytea NOT NULL,
  PRIMARY KEY ("id"),
  CHECK (("id" = 1)),
  CHECK ((octet_length("hmac_key") = 32))
);
`},{id:`secret_store_entries`,tables:[`secret_store_entries`],indexes:[`secret_store_entries_live_idx`],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "secret_store_entries" (
  "scope_kind" text COLLATE "C" NOT NULL,
  "scope_id" text COLLATE "C" NOT NULL,
  "name" text COLLATE "C" NOT NULL,
  "value" text COLLATE "C" NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  "updated_by" text COLLATE "C",
  "deleted_at_ms" bigint,
  "allowed_hosts" text COLLATE "C",
  PRIMARY KEY ("scope_kind", "scope_id", "name"),
  CHECK (("scope_kind" IN ('team', 'identity'))),
  CHECK (("kind" IN ('secret', 'env'))),
  CHECK (("created_at_ms" >= 0)),
  CHECK (("updated_at_ms" >= 0)),
  CHECK ((("scope_kind" = 'team') AND ("scope_id" = '')) OR (("scope_kind" = 'identity') AND (char_length("scope_id") > 0)))
);

CREATE INDEX "secret_store_entries_live_idx" ON "secret_store_entries" (("scope_kind") ASC, ("scope_id") ASC, ("name") ASC) WHERE "deleted_at_ms" IS NULL;
`},{id:`projects`,tables:[`projects`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "projects" (
  "id" text COLLATE "C" NOT NULL,
  "display_name" text COLLATE "C" NOT NULL,
  "repo_root" text COLLATE "C" NOT NULL,
  "origin_url" text COLLATE "C",
  "source" text COLLATE "C" NOT NULL,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("id"),
  CHECK (("source" IN ('registered', 'cloned')))
);
`},{id:`worktree_templates`,tables:[`worktree_templates`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "worktree_templates" (
  "cache_key" text COLLATE "C" NOT NULL,
  "id" text COLLATE "C" NOT NULL,
  "repo_root" text COLLATE "C" NOT NULL,
  "common_dir" text COLLATE "C" NOT NULL,
  "worktree_root" text COLLATE "C" NOT NULL,
  "path" text COLLATE "C" NOT NULL,
  "backend" text COLLATE "C" NOT NULL,
  "source_commit" text COLLATE "C" NOT NULL,
  "content_key" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  "last_used_at" bigint NOT NULL,
  PRIMARY KEY ("cache_key"),
  CHECK (("status" IN ('preparing', 'ready'))),
  UNIQUE ("id")
);
`},{id:`user_preferences`,tables:[`user_preferences`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "user_preferences" (
  "profile_id" text COLLATE "C" NOT NULL,
  "pref_key" text COLLATE "C" NOT NULL,
  "value_json" text COLLATE "C" NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("profile_id", "pref_key")
);
`},{id:`device_pair_setup_completions`,tables:[`device_pair_setup_completions`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "device_pair_setup_completions" (
  "setup_id" text COLLATE "C" NOT NULL,
  "device_id" text COLLATE "C" NOT NULL,
  "device_name" text COLLATE "C",
  "access" text COLLATE "C" NOT NULL,
  "completed_at_ms" bigint NOT NULL,
  "delivery_state" text COLLATE "C" NOT NULL,
  "retain_until_ms" bigint NOT NULL,
  PRIMARY KEY ("setup_id"),
  CHECK (("delivery_state" IN ('uncertain', 'confirmed')))
);
`},{id:`github_publication_requests`,tables:[`github_publication_requests`],indexes:[`idx_github_publication_requests_pending`],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "github_publication_requests" (
  "request_id" text COLLATE "C" NOT NULL,
  "idempotency_key" text COLLATE "C" NOT NULL,
  "request_digest" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "worktree_id" text COLLATE "C" NOT NULL,
  "repository_fingerprint" text COLLATE "C" NOT NULL,
  "claim_id" text COLLATE "C",
  "run_id" text COLLATE "C",
  "environment_id" text COLLATE "C",
  "owner_epoch" bigint,
  "placement_generation" bigint,
  "identity_source" text COLLATE "C" NOT NULL,
  "identity_profile_id" text COLLATE "C",
  "identity_account_id" bigint NOT NULL,
  "identity_login" text COLLATE "C" NOT NULL,
  "title" text COLLATE "C",
  "body" text COLLATE "C",
  "status" text COLLATE "C" NOT NULL,
  "gateway_instance_id" text COLLATE "C",
  "repository" text COLLATE "C",
  "branch" text COLLATE "C" NOT NULL,
  "base_branch" text COLLATE "C",
  "source_head_commit" text COLLATE "C",
  "source_index_tree" text COLLATE "C",
  "workspace_tree" text COLLATE "C",
  "head_commit" text COLLATE "C",
  "pull_request_url" text COLLATE "C",
  "error_code" text COLLATE "C",
  "next_action" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  "reported_at_ms" bigint,
  "draft" bigint,
  PRIMARY KEY ("request_id"),
  CHECK ("owner_epoch" IS NULL OR ("owner_epoch" >= 1)),
  CHECK ("placement_generation" IS NULL OR ("placement_generation" >= 0)),
  CHECK (("identity_source" IN ('system-detected', 'system-configured', 'agent-override'))),
  CHECK (("identity_account_id" >= 1)),
  CHECK (("status" IN ('requested', 'publishing', 'published', 'failed'))),
  CHECK (("claim_id" IS NULL AND "run_id" IS NULL AND "environment_id" IS NULL AND "owner_epoch" IS NULL AND "placement_generation" IS NULL) OR ("claim_id" IS NOT NULL AND "run_id" IS NOT NULL AND "placement_generation" IS NOT NULL AND (("environment_id" IS NULL AND "owner_epoch" IS NULL) OR ("environment_id" IS NOT NULL AND "owner_epoch" IS NOT NULL)))),
  CHECK (("identity_source" IS NOT DISTINCT FROM 'system-detected' AND "identity_profile_id" IS NULL) OR (("identity_source" IN ('system-configured', 'agent-override')) AND "identity_profile_id" IS NOT NULL)),
  CHECK (("source_head_commit" IS NULL AND "source_index_tree" IS NULL AND "workspace_tree" IS NULL) OR ("source_head_commit" IS NOT NULL AND "workspace_tree" IS NOT NULL)),
  CHECK (("status" IS NOT DISTINCT FROM 'published' AND "pull_request_url" IS NOT NULL AND "error_code" IS NULL AND "next_action" IS NULL) OR ("status" IS NOT DISTINCT FROM 'failed' AND "pull_request_url" IS NULL AND "error_code" IS NOT NULL AND "next_action" IS NOT NULL) OR (("status" IN ('requested', 'publishing')) AND "pull_request_url" IS NULL AND "error_code" IS NULL AND "next_action" IS NULL)),
  UNIQUE ("session_id", "idempotency_key")
);

CREATE INDEX "idx_github_publication_requests_pending" ON "github_publication_requests" (("status") ASC, ("updated_at_ms") ASC, ("request_id") ASC);
`},{id:`device_pairing_join_codes`,tables:[`device_pairing_join_codes`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "device_pairing_join_codes" (
  "shortcode" text COLLATE "C",
  "payload_json" text COLLATE "C",
  "created_at_ms" bigint,
  "expires_at_ms" bigint
);
`},{id:`device_pairing_browser_requests`,tables:[`device_pairing_browser_requests`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "device_pairing_browser_requests" (
  "request_id" text COLLATE "C" NOT NULL,
  "code" text COLLATE "C" NOT NULL,
  "device_id" text COLLATE "C" NOT NULL,
  "public_key" text COLLATE "C" NOT NULL,
  "remote_ip" text COLLATE "C",
  "user_agent" text COLLATE "C",
  "origin" text COLLATE "C",
  "status" text COLLATE "C" NOT NULL,
  "approved_token_sha256" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "expires_at_ms" bigint NOT NULL,
  PRIMARY KEY ("request_id"),
  CHECK (("status" IN ('pending', 'approved', 'rejected'))),
  UNIQUE ("code"),
  UNIQUE ("device_id")
);
`},{id:`skill_workshop_changes`,tables:[`skill_workshop_changes`],indexes:[`skill_workshop_changes_cursor_id_idx`,`idx_skill_workshop_changes_agent_time`],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "skill_workshop_changes" (
  "cursor_id" bigint NOT NULL,
  "change_id" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "skill_name" text COLLATE "C" NOT NULL,
  "action" text COLLATE "C" NOT NULL,
  "actor" text COLLATE "C" NOT NULL,
  "summary" text COLLATE "C" NOT NULL,
  "version_id" text COLLATE "C",
  "session_key" text COLLATE "C",
  "run_id" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  PRIMARY KEY ("change_id"),
  CHECK (("action" IN ('create', 'patch', 'write_file', 'remove_file', 'archive', 'restore'))),
  CHECK (("actor" IN ('agent', 'review', 'curator', 'user')))
);

CREATE INDEX "idx_skill_workshop_changes_agent_time" ON "skill_workshop_changes" (("agent_id") ASC, ("created_at_ms") ASC);

CREATE UNIQUE INDEX "skill_workshop_changes_cursor_id_idx" ON "skill_workshop_changes" (("cursor_id") ASC);
`},{id:`skill_workshop_activity`,tables:[`skill_workshop_activity`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "skill_workshop_activity" (
  "agent_id" text COLLATE "C" NOT NULL,
  "skill_name" text COLLATE "C" NOT NULL,
  "changed_at_ms" bigint NOT NULL,
  PRIMARY KEY ("agent_id", "skill_name")
);
`},{id:`session_inbox`,tables:[`session_inbox`],indexes:[`idx_session_inbox_open`],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "session_inbox" (
  "id" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "target_agent_id" text COLLATE "C" NOT NULL,
  "target_session_key" text COLLATE "C" NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "idempotency_key" text COLLATE "C" NOT NULL,
  "payload_json" text COLLATE "C" NOT NULL,
  "state" text COLLATE "C" NOT NULL,
  "send_started_at" bigint,
  "attempts" bigint NOT NULL DEFAULT 0,
  "next_attempt_at" bigint,
  "last_error" text COLLATE "C",
  "created_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("id"),
  CHECK (("kind" IN ('subagent_completion', 'final_reply', 'cron_notice', 'session_message'))),
  CHECK (("state" IN ('pending', 'appended', 'delivered'))),
  UNIQUE ("idempotency_key")
);

CREATE INDEX "idx_session_inbox_open" ON "session_inbox" (("target_session_key") ASC, ("id") ASC) WHERE ("state" <> 'delivered');
`},{id:`worker_environment_ssh_fallback_ports`,tables:[`worker_environment_ssh_fallback_ports`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "worker_environment_ssh_fallback_ports" (
  "environment_id" text COLLATE "C" NOT NULL,
  "position" bigint NOT NULL,
  "port" bigint NOT NULL,
  PRIMARY KEY ("environment_id", "position"),
  CHECK (("position" >= 0) AND ("position" <= 9)),
  CHECK (("port" >= 1) AND ("port" <= 65535)),
  UNIQUE ("environment_id", "port")
);

ALTER TABLE "worker_environment_ssh_fallback_ports" ADD FOREIGN KEY ("environment_id") REFERENCES "worker_environments" ("environment_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`worker_session_placement_moves`,tables:[`worker_session_placement_moves`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "worker_session_placement_moves" (
  "operation_id" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C" NOT NULL,
  "source_generation" bigint NOT NULL,
  "source_environment_id" text COLLATE "C" NOT NULL,
  "source_owner_epoch" bigint NOT NULL,
  "target_kind" text COLLATE "C" NOT NULL,
  "target_id" text COLLATE "C",
  "target_machine_class" text COLLATE "C",
  "target_os" text COLLATE "C",
  "abandon_source" bigint,
  "last_error" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("operation_id"),
  CHECK (("source_generation" >= 0)),
  CHECK ((char_length("source_environment_id") BETWEEN 1 AND 256) AND ("source_environment_id" = btrim("source_environment_id"))),
  CHECK (("source_owner_epoch" >= 1)),
  CHECK (("target_kind" IN ('gateway', 'profile', 'device'))),
  CHECK (("target_kind" IS NOT DISTINCT FROM 'gateway' AND "target_id" IS NULL) OR (("target_kind" IN ('profile', 'device')) AND "target_id" IS NOT NULL AND (char_length("target_id") BETWEEN 1 AND 256) AND ("target_id" = btrim("target_id")))),
  UNIQUE ("session_id")
);

ALTER TABLE "worker_session_placement_moves" ADD FOREIGN KEY ("session_id") REFERENCES "worker_session_placements" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`agent_deletion_journal`,tables:[`agent_deletion_journal`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "agent_deletion_journal" (
  "agent_id" text COLLATE "C" NOT NULL,
  "operation_id" text COLLATE "C" NOT NULL DEFAULT '',
  "phase" text COLLATE "C",
  "agent_dir" text COLLATE "C" NOT NULL,
  "workspace_dir" text COLLATE "C" NOT NULL,
  "sessions_dir" text COLLATE "C" NOT NULL,
  "database_paths_json" text COLLATE "C" NOT NULL DEFAULT '[]',
  "cleanup_paths_json" text COLLATE "C" NOT NULL DEFAULT '[]',
  "created_at" bigint NOT NULL,
  "cleanup_completed" bigint NOT NULL DEFAULT 0,
  "delete_files" bigint NOT NULL DEFAULT 1,
  PRIMARY KEY ("agent_id")
);
`}];return Object.defineProperty(this,"fragments",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get expectedCatalog(){let requiredColumn=(e,t)=>({name:e,type:t,nullable:!1,identity:!1,default:null}),nullableColumn=(e,t)=>({name:e,type:t,nullable:!0,identity:!1,default:null}),e=ae([{name:`acp_replay_events`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`seq`,`bigint`),requiredColumn(`at`,`bigint`),requiredColumn(`session_key`,`text`),nullableColumn(`run_id`,`text`),requiredColumn(`update_json`,`text`),{name:`estimated_bytes`,type:`bigint`,nullable:!1,identity:!1,default:`0`}],pk:[`session_id`,`seq`],unique:[],foreignKeys:[{columns:[`session_id`],target:`acp_replay_sessions`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`acp_replay_sessions`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`cwd`,`text`),requiredColumn(`complete`,`bigint`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`),requiredColumn(`next_seq`,`bigint`),{name:`estimated_bytes`,type:`bigint`,nullable:!1,identity:!1,default:`0`}],pk:[`session_id`],unique:[],foreignKeys:[],indexes:3,checks:0},{name:`acp_sessions`,columns:[requiredColumn(`session_key`,`text`),nullableColumn(`session_id`,`text`),requiredColumn(`backend`,`text`),requiredColumn(`agent`,`text`),requiredColumn(`runtime_session_name`,`text`),nullableColumn(`identity_json`,`text`),nullableColumn(`resume_agent_session_id`,`text`),nullableColumn(`resume_acpx_session_id`,`text`),requiredColumn(`mode`,`text`),nullableColumn(`runtime_options_json`,`text`),nullableColumn(`cwd`,`text`),requiredColumn(`state`,`text`),requiredColumn(`last_activity_at`,`bigint`),nullableColumn(`last_error`,`text`),requiredColumn(`updated_at`,`bigint`)],pk:[`session_key`],unique:[],foreignKeys:[],indexes:5,checks:0},{name:`agent_database_leases`,columns:[requiredColumn(`lease_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`path`,`text`),requiredColumn(`owner_pid`,`bigint`),nullableColumn(`owner_start_time`,`bigint`),requiredColumn(`opened_at`,`bigint`),nullableColumn(`provenance`,`text`)],pk:[`lease_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`agent_databases`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`path`,`text`),requiredColumn(`schema_version`,`bigint`),requiredColumn(`last_seen_at`,`bigint`),nullableColumn(`size_bytes`,`bigint`)],pk:[`agent_id`,`path`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`agent_deletion_journal`,columns:[requiredColumn(`agent_id`,`text`),{name:`operation_id`,type:`text`,nullable:!1,identity:!1,default:`''`},nullableColumn(`phase`,`text`),requiredColumn(`agent_dir`,`text`),requiredColumn(`workspace_dir`,`text`),requiredColumn(`sessions_dir`,`text`),{name:`database_paths_json`,type:`text`,nullable:!1,identity:!1,default:`'[]'`},{name:`cleanup_paths_json`,type:`text`,nullable:!1,identity:!1,default:`'[]'`},requiredColumn(`created_at`,`bigint`),{name:`cleanup_completed`,type:`bigint`,nullable:!1,identity:!1,default:`0`},{name:`delete_files`,type:`bigint`,nullable:!1,identity:!1,default:`1`}],pk:[`agent_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`agent_provenance`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`created_via`,`text`),nullableColumn(`creator_agent_id`,`text`),requiredColumn(`created_at_ms`,`bigint`)],pk:[`agent_id`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`apns_registration_tombstones`,columns:[requiredColumn(`node_id`,`text`),requiredColumn(`deleted_at_ms`,`bigint`)],pk:[`node_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`apns_registrations`,columns:[requiredColumn(`node_id`,`text`),requiredColumn(`transport`,`text`),nullableColumn(`token`,`text`),nullableColumn(`relay_handle`,`text`),nullableColumn(`send_grant`,`text`),nullableColumn(`installation_id`,`text`),nullableColumn(`relay_origin`,`text`),requiredColumn(`topic`,`text`),requiredColumn(`environment`,`text`),nullableColumn(`distribution`,`text`),nullableColumn(`token_debug_suffix`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`node_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`audit_events`,columns:[{name:`sequence`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`event_id`,`text`),requiredColumn(`source_id`,`text`),{name:`schema_version`,type:`bigint`,nullable:!1,identity:!1,default:`1`},requiredColumn(`source_sequence`,`bigint`),requiredColumn(`occurred_at`,`bigint`),requiredColumn(`kind`,`text`),requiredColumn(`action`,`text`),requiredColumn(`status`,`text`),nullableColumn(`error_code`,`text`),requiredColumn(`actor_type`,`text`),requiredColumn(`actor_id`,`text`),nullableColumn(`agent_id`,`text`),nullableColumn(`session_key`,`text`),nullableColumn(`session_id`,`text`),nullableColumn(`run_id`,`text`),nullableColumn(`tool_call_id`,`text`),nullableColumn(`tool_name`,`text`),nullableColumn(`direction`,`text`),nullableColumn(`channel`,`text`),nullableColumn(`conversation_kind`,`text`),nullableColumn(`message_outcome`,`text`),nullableColumn(`reason_code`,`text`),nullableColumn(`delivery_kind`,`text`),nullableColumn(`failure_stage`,`text`),nullableColumn(`duration_ms`,`bigint`),nullableColumn(`result_count`,`bigint`),nullableColumn(`account_ref`,`text`),nullableColumn(`conversation_ref`,`text`),nullableColumn(`message_ref`,`text`),nullableColumn(`target_ref`,`text`)],pk:[`sequence`],unique:[[`event_id`],[`source_id`]],foreignKeys:[],indexes:11,checks:0},{name:`audit_identity_keys`,columns:[{name:`id`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`key_id`,`text`),requiredColumn(`key`,`bytea`),requiredColumn(`created_at`,`bigint`)],pk:[`id`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`backup_runs`,columns:[requiredColumn(`id`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`archive_path`,`text`),requiredColumn(`status`,`text`),requiredColumn(`manifest_json`,`text`)],pk:[`id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`capture_blobs`,columns:[requiredColumn(`blob_id`,`text`),nullableColumn(`content_type`,`text`),requiredColumn(`encoding`,`text`),requiredColumn(`size_bytes`,`bigint`),requiredColumn(`sha256`,`text`),requiredColumn(`data`,`bytea`),requiredColumn(`created_at`,`bigint`)],pk:[`blob_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`capture_events`,columns:[{name:`id`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`session_id`,`text`),requiredColumn(`ts`,`bigint`),requiredColumn(`source_scope`,`text`),requiredColumn(`source_process`,`text`),requiredColumn(`protocol`,`text`),requiredColumn(`direction`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`flow_id`,`text`),nullableColumn(`method`,`text`),nullableColumn(`host`,`text`),nullableColumn(`path`,`text`),nullableColumn(`status`,`bigint`),nullableColumn(`close_code`,`bigint`),nullableColumn(`content_type`,`text`),nullableColumn(`headers_json`,`text`),nullableColumn(`data_text`,`text`),nullableColumn(`data_blob_id`,`text`),nullableColumn(`data_sha256`,`text`),nullableColumn(`error_text`,`text`),nullableColumn(`meta_json`,`text`)],pk:[`id`],unique:[],foreignKeys:[{columns:[`data_blob_id`],target:`capture_blobs`,targetColumns:[`blob_id`],onUpdate:`NO ACTION`,onDelete:`SET NULL`,deferrable:!1,deferred:!1},{columns:[`session_id`],target:`capture_sessions`,targetColumns:[`id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:3,checks:0},{name:`capture_sessions`,columns:[requiredColumn(`id`,`text`),requiredColumn(`started_at`,`bigint`),nullableColumn(`ended_at`,`bigint`),requiredColumn(`mode`,`text`),requiredColumn(`source_scope`,`text`),requiredColumn(`source_process`,`text`),nullableColumn(`proxy_url`,`text`)],pk:[`id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`channel_ingress_events`,columns:[requiredColumn(`queue_name`,`text`),requiredColumn(`event_id`,`text`),requiredColumn(`channel_id`,`text`),requiredColumn(`account_id`,`text`),requiredColumn(`status`,`text`),nullableColumn(`lane_key`,`text`),requiredColumn(`payload_json`,`text`),nullableColumn(`metadata_json`,`text`),requiredColumn(`received_at`,`bigint`),requiredColumn(`updated_at`,`bigint`),nullableColumn(`claim_token`,`text`),nullableColumn(`claim_owner`,`text`),nullableColumn(`claimed_at`,`bigint`),{name:`attempts`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`last_attempt_at`,`bigint`),nullableColumn(`last_error`,`text`),nullableColumn(`failed_reason`,`text`),nullableColumn(`failed_at`,`bigint`),nullableColumn(`completed_at`,`bigint`),nullableColumn(`completed_metadata_json`,`text`)],pk:[`queue_name`,`event_id`],unique:[],foreignKeys:[],indexes:4,checks:0},{name:`channel_pairing_allow_entries`,columns:[requiredColumn(`channel_key`,`text`),requiredColumn(`account_id`,`text`),requiredColumn(`entry`,`text`),requiredColumn(`sort_order`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`channel_key`,`account_id`,`entry`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`channel_pairing_requests`,columns:[requiredColumn(`channel_key`,`text`),requiredColumn(`account_id`,`text`),requiredColumn(`request_id`,`text`),requiredColumn(`code`,`text`),requiredColumn(`created_at`,`text`),requiredColumn(`last_seen_at`,`text`),nullableColumn(`meta_json`,`text`)],pk:[`channel_key`,`account_id`,`request_id`],unique:[],foreignKeys:[],indexes:3,checks:0},{name:`clawhub_promotion_claims`,columns:[requiredColumn(`slug`,`text`),nullableColumn(`provider`,`text`),requiredColumn(`model_keys_json`,`text`),requiredColumn(`ends_at_ms`,`bigint`),requiredColumn(`claimed_at_ms`,`bigint`)],pk:[`slug`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`config_health_entries`,columns:[requiredColumn(`config_path`,`text`),nullableColumn(`last_known_good_json`,`text`),nullableColumn(`last_promoted_good_json`,`text`),nullableColumn(`last_observed_suspicious_signature`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`config_path`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`config_machine_state`,columns:[requiredColumn(`state_key`,`text`),requiredColumn(`value_json`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`state_key`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`config_revision_keys`,columns:[{name:`id`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`hmac_key`,`bytea`)],pk:[`id`],unique:[],foreignKeys:[],indexes:1,checks:2},{name:`cron_job_runtime_authorities`,columns:[requiredColumn(`store_key`,`text`),requiredColumn(`job_id`,`text`),nullableColumn(`authority_json`,`text`),nullableColumn(`authority_input_fingerprint`,`text`),requiredColumn(`recovery_required`,`bigint`)],pk:[`store_key`,`job_id`],unique:[],foreignKeys:[{columns:[`store_key`,`job_id`],target:`cron_jobs`,targetColumns:[`store_key`,`job_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`cron_job_scratch`,columns:[requiredColumn(`store_key`,`text`),requiredColumn(`job_id`,`text`),nullableColumn(`content`,`text`),requiredColumn(`revision`,`bigint`),nullableColumn(`source_sha256`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`store_key`,`job_id`],unique:[],foreignKeys:[],indexes:2,checks:2},{name:`cron_jobs`,columns:[requiredColumn(`store_key`,`text`),requiredColumn(`job_id`,`text`),nullableColumn(`declaration_key`,`text`),nullableColumn(`owner_agent_id`,`text`),requiredColumn(`name`,`text`),nullableColumn(`description`,`text`),requiredColumn(`enabled`,`bigint`),nullableColumn(`agent_id`,`text`),requiredColumn(`payload_kind`,`text`),requiredColumn(`job_json`,`text`),nullableColumn(`grant_definition_revision`,`text`),nullableColumn(`grant_definition_generation`,`bigint`),nullableColumn(`grant_definition_updated_at`,`bigint`),{name:`state_json`,type:`text`,nullable:!1,identity:!1,default:`'{}'`},nullableColumn(`runtime_updated_at_ms`,`bigint`),nullableColumn(`schedule_identity`,`text`),{name:`sort_order`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`updated_at`,`bigint`)],pk:[`store_key`,`job_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`cron_run_receipts`,columns:[requiredColumn(`cursor_id`,`bigint`),requiredColumn(`receipt_id`,`text`),requiredColumn(`store_key`,`text`),requiredColumn(`job_id`,`text`),requiredColumn(`config_revision`,`text`),requiredColumn(`agent_id`,`text`),nullableColumn(`request_run_id`,`text`),{name:`delivery_attempt_state`,type:`text`,nullable:!1,identity:!1,default:`'unknown'`},requiredColumn(`status`,`text`),requiredColumn(`owner_pid`,`bigint`),nullableColumn(`owner_start_time`,`bigint`),requiredColumn(`started_at_ms`,`bigint`),nullableColumn(`finished_at_ms`,`bigint`),nullableColumn(`error_text`,`text`)],pk:[`receipt_id`],unique:[],foreignKeys:[],indexes:4,checks:3},{name:`cron_run_trigger_state_retirements`,columns:[requiredColumn(`receipt_id`,`text`)],pk:[`receipt_id`],unique:[],foreignKeys:[{columns:[`receipt_id`],target:`cron_run_receipts`,targetColumns:[`receipt_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`current_conversation_bindings`,columns:[requiredColumn(`binding_key`,`text`),requiredColumn(`binding_id`,`text`),requiredColumn(`target_session_key`,`text`),requiredColumn(`channel`,`text`),requiredColumn(`account_id`,`text`),requiredColumn(`conversation_kind`,`text`),nullableColumn(`parent_conversation_id`,`text`),requiredColumn(`conversation_id`,`text`),requiredColumn(`target_kind`,`text`),requiredColumn(`status`,`text`),requiredColumn(`bound_at`,`bigint`),nullableColumn(`expires_at`,`bigint`),nullableColumn(`metadata_json`,`text`),requiredColumn(`record_json`,`text`),requiredColumn(`updated_at`,`bigint`)],pk:[`binding_key`],unique:[],foreignKeys:[],indexes:4,checks:0},{name:`delivery_queue_entries`,columns:[requiredColumn(`queue_name`,`text`),requiredColumn(`id`,`text`),requiredColumn(`status`,`text`),nullableColumn(`entry_kind`,`text`),nullableColumn(`session_key`,`text`),nullableColumn(`channel`,`text`),nullableColumn(`target`,`text`),nullableColumn(`account_id`,`text`),{name:`retry_count`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`last_attempt_at`,`bigint`),nullableColumn(`last_error`,`text`),nullableColumn(`recovery_state`,`text`),nullableColumn(`platform_send_started_at`,`bigint`),requiredColumn(`entry_json`,`text`),nullableColumn(`retention_id_prefix`,`text`),nullableColumn(`retention_max_age_ms`,`bigint`),nullableColumn(`retention_max_entries`,`bigint`),requiredColumn(`enqueued_at`,`bigint`),requiredColumn(`updated_at`,`bigint`),nullableColumn(`failed_at`,`bigint`)],pk:[`queue_name`,`id`],unique:[],foreignKeys:[],indexes:6,checks:0},{name:`device_bootstrap_tokens`,columns:[requiredColumn(`token_key`,`text`),requiredColumn(`token`,`text`),nullableColumn(`setup_id`,`text`),requiredColumn(`ts`,`bigint`),nullableColumn(`device_id`,`text`),nullableColumn(`public_key`,`text`),nullableColumn(`profile_json`,`text`),nullableColumn(`redeemed_profile_json`,`text`),nullableColumn(`pending_profile_json`,`text`),requiredColumn(`issued_at_ms`,`bigint`),nullableColumn(`last_used_at_ms`,`bigint`)],pk:[`token_key`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`device_pair_setup_completions`,columns:[requiredColumn(`setup_id`,`text`),requiredColumn(`device_id`,`text`),nullableColumn(`device_name`,`text`),requiredColumn(`access`,`text`),requiredColumn(`completed_at_ms`,`bigint`),requiredColumn(`delivery_state`,`text`),requiredColumn(`retain_until_ms`,`bigint`)],pk:[`setup_id`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`device_pairing_browser_requests`,columns:[requiredColumn(`request_id`,`text`),requiredColumn(`code`,`text`),requiredColumn(`device_id`,`text`),requiredColumn(`public_key`,`text`),nullableColumn(`remote_ip`,`text`),nullableColumn(`user_agent`,`text`),nullableColumn(`origin`,`text`),requiredColumn(`status`,`text`),nullableColumn(`approved_token_sha256`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`expires_at_ms`,`bigint`)],pk:[`request_id`],unique:[[`code`],[`device_id`]],foreignKeys:[],indexes:3,checks:1},{name:`device_pairing_join_codes`,columns:[nullableColumn(`shortcode`,`text`),nullableColumn(`payload_json`,`text`),nullableColumn(`created_at_ms`,`bigint`),nullableColumn(`expires_at_ms`,`bigint`)],pk:[],unique:[],foreignKeys:[],indexes:0,checks:0},{name:`device_pairing_paired`,columns:[requiredColumn(`device_id`,`text`),requiredColumn(`public_key`,`text`),nullableColumn(`display_name`,`text`),nullableColumn(`operator_label`,`text`),nullableColumn(`platform`,`text`),nullableColumn(`device_family`,`text`),nullableColumn(`client_id`,`text`),nullableColumn(`client_mode`,`text`),nullableColumn(`browser_origin`,`text`),nullableColumn(`role`,`text`),nullableColumn(`roles_json`,`text`),nullableColumn(`scopes_json`,`text`),nullableColumn(`approved_scopes_json`,`text`),nullableColumn(`remote_ip`,`text`),nullableColumn(`tokens_json`,`text`),nullableColumn(`approved_via`,`text`),nullableColumn(`node_surface_json`,`text`),nullableColumn(`pending_node_surface_json`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`approved_at_ms`,`bigint`),nullableColumn(`last_seen_at_ms`,`bigint`),nullableColumn(`last_seen_reason`,`text`)],pk:[`device_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`device_pairing_pending`,columns:[requiredColumn(`request_id`,`text`),requiredColumn(`device_id`,`text`),requiredColumn(`public_key`,`text`),nullableColumn(`display_name`,`text`),nullableColumn(`platform`,`text`),nullableColumn(`device_family`,`text`),nullableColumn(`client_id`,`text`),nullableColumn(`client_mode`,`text`),nullableColumn(`browser_origin`,`text`),nullableColumn(`role`,`text`),nullableColumn(`roles_json`,`text`),nullableColumn(`scopes_json`,`text`),nullableColumn(`remote_ip`,`text`),nullableColumn(`silent`,`bigint`),nullableColumn(`is_repair`,`bigint`),requiredColumn(`ts`,`bigint`),nullableColumn(`refreshed_at_ms`,`bigint`)],pk:[`request_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`diagnostic_events`,columns:[requiredColumn(`scope`,`text`),requiredColumn(`event_key`,`text`),requiredColumn(`payload_json`,`text`),requiredColumn(`created_at`,`bigint`),{name:`sequence`,type:`bigint`,nullable:!1,identity:!1,default:`0`}],pk:[`scope`,`event_key`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`durable_background_processes`,columns:[requiredColumn(`id`,`text`),requiredColumn(`record_json`,`text`)],pk:[`id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`exec_approvals_config`,columns:[requiredColumn(`config_key`,`text`),requiredColumn(`raw_json`,`text`),nullableColumn(`socket_path`,`text`),requiredColumn(`has_socket_token`,`bigint`),nullableColumn(`default_security`,`text`),nullableColumn(`default_ask`,`text`),nullableColumn(`default_ask_fallback`,`text`),nullableColumn(`auto_allow_skills`,`bigint`),requiredColumn(`agent_count`,`bigint`),requiredColumn(`allowlist_count`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`config_key`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`execution_decision_facts`,columns:[requiredColumn(`cursor_id`,`bigint`),requiredColumn(`receipt_id`,`text`),requiredColumn(`context_id`,`text`),requiredColumn(`execution_id`,`text`),requiredColumn(`run_id`,`text`),nullableColumn(`action_id`,`text`),requiredColumn(`action_family`,`text`),requiredColumn(`decision_outcome`,`text`),requiredColumn(`coverage_state`,`text`),requiredColumn(`reason_code`,`text`),requiredColumn(`owner`,`text`),requiredColumn(`source_ref`,`text`),requiredColumn(`occurred_at`,`bigint`),requiredColumn(`receipt_bytes`,`bigint`),requiredColumn(`receipt_json`,`text`)],pk:[`receipt_id`],unique:[[`occurred_at`,`receipt_id`]],foreignKeys:[],indexes:5,checks:14},{name:`execution_identity_contexts`,columns:[requiredColumn(`context_id`,`text`),requiredColumn(`execution_id`,`text`),requiredColumn(`run_id`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`coverage_state`,`text`),requiredColumn(`context_bytes`,`bigint`),requiredColumn(`context_json`,`text`)],pk:[`context_id`],unique:[[`execution_id`],[`created_at`,`context_id`]],foreignKeys:[],indexes:4,checks:7},{name:`execution_owner_lifecycle_bindings`,columns:[requiredColumn(`owner_kind`,`text`),requiredColumn(`owner_id`,`text`),requiredColumn(`context_id`,`text`),requiredColumn(`execution_id`,`text`)],pk:[`owner_kind`,`owner_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`flow_runs`,columns:[requiredColumn(`flow_id`,`text`),nullableColumn(`shape`,`text`),{name:`sync_mode`,type:`text`,nullable:!1,identity:!1,default:`'managed'`},requiredColumn(`owner_key`,`text`),nullableColumn(`requester_origin_json`,`text`),nullableColumn(`controller_id`,`text`),{name:`revision`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`status`,`text`),requiredColumn(`notify_policy`,`text`),requiredColumn(`goal`,`text`),nullableColumn(`current_step`,`text`),nullableColumn(`blocked_task_id`,`text`),nullableColumn(`blocked_summary`,`text`),nullableColumn(`state_json`,`text`),nullableColumn(`wait_json`,`text`),nullableColumn(`cancel_requested_at`,`bigint`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`),nullableColumn(`ended_at`,`bigint`)],pk:[`flow_id`],unique:[],foreignKeys:[],indexes:4,checks:0},{name:`gateway_boot_lifecycle`,columns:[requiredColumn(`boot_id`,`text`),requiredColumn(`pid`,`bigint`),requiredColumn(`started_at_ms`,`bigint`),nullableColumn(`completed_at_ms`,`bigint`),nullableColumn(`outcome`,`text`),nullableColumn(`startup_reason`,`text`),nullableColumn(`reason`,`text`)],pk:[`boot_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`gateway_restart_handoff`,columns:[requiredColumn(`handoff_key`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`version`,`bigint`),requiredColumn(`intent_id`,`text`),requiredColumn(`pid`,`bigint`),nullableColumn(`process_instance_id`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`expires_at`,`bigint`),nullableColumn(`reason`,`text`),nullableColumn(`restart_trace_started_at`,`bigint`),nullableColumn(`restart_trace_last_at`,`bigint`),requiredColumn(`source`,`text`),requiredColumn(`restart_kind`,`text`),requiredColumn(`supervisor_mode`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`handoff_key`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`gateway_restart_intent`,columns:[requiredColumn(`intent_key`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`pid`,`bigint`),requiredColumn(`created_at`,`bigint`),nullableColumn(`reason`,`text`),nullableColumn(`force`,`bigint`),nullableColumn(`wait_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`intent_key`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`gateway_restart_sentinel`,columns:[requiredColumn(`sentinel_key`,`text`),requiredColumn(`version`,`bigint`),requiredColumn(`kind`,`text`),requiredColumn(`status`,`text`),requiredColumn(`ts`,`bigint`),nullableColumn(`session_key`,`text`),nullableColumn(`thread_id`,`text`),nullableColumn(`delivery_channel`,`text`),nullableColumn(`delivery_to`,`text`),nullableColumn(`delivery_account_id`,`text`),nullableColumn(`message`,`text`),nullableColumn(`continuation_json`,`text`),nullableColumn(`doctor_hint`,`text`),nullableColumn(`stats_json`,`text`),requiredColumn(`payload_json`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`sentinel_key`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`github_personal_publication_requests`,columns:[requiredColumn(`request_id`,`text`),requiredColumn(`owner_profile_id`,`text`),requiredColumn(`connection_generation`,`text`),requiredColumn(`idempotency_key`,`text`),requiredColumn(`request_digest`,`text`),requiredColumn(`session_id`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`worktree_id`,`text`),requiredColumn(`repository_fingerprint`,`text`),requiredColumn(`identity_source`,`text`),requiredColumn(`identity_profile_id`,`text`),requiredColumn(`identity_account_id`,`bigint`),requiredColumn(`identity_login`,`text`),nullableColumn(`title`,`text`),nullableColumn(`body`,`text`),requiredColumn(`status`,`text`),nullableColumn(`gateway_instance_id`,`text`),nullableColumn(`execution_id`,`text`),nullableColumn(`last_effect`,`text`),nullableColumn(`effect_state`,`text`),requiredColumn(`push_repository`,`text`),requiredColumn(`repository`,`text`),requiredColumn(`branch`,`text`),requiredColumn(`base_branch`,`text`),requiredColumn(`source_head_commit`,`text`),requiredColumn(`source_index_tree`,`text`),requiredColumn(`workspace_tree`,`text`),nullableColumn(`head_commit`,`text`),nullableColumn(`pull_request_url`,`text`),nullableColumn(`error_code`,`text`),nullableColumn(`next_action`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),nullableColumn(`reported_at_ms`,`bigint`),nullableColumn(`draft`,`bigint`)],pk:[`request_id`],unique:[[`owner_profile_id`,`session_id`,`idempotency_key`]],foreignKeys:[],indexes:4,checks:37},{name:`github_publication_requests`,columns:[requiredColumn(`request_id`,`text`),requiredColumn(`idempotency_key`,`text`),requiredColumn(`request_digest`,`text`),requiredColumn(`session_id`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`worktree_id`,`text`),requiredColumn(`repository_fingerprint`,`text`),nullableColumn(`claim_id`,`text`),nullableColumn(`run_id`,`text`),nullableColumn(`environment_id`,`text`),nullableColumn(`owner_epoch`,`bigint`),nullableColumn(`placement_generation`,`bigint`),requiredColumn(`identity_source`,`text`),nullableColumn(`identity_profile_id`,`text`),requiredColumn(`identity_account_id`,`bigint`),requiredColumn(`identity_login`,`text`),nullableColumn(`title`,`text`),nullableColumn(`body`,`text`),requiredColumn(`status`,`text`),nullableColumn(`gateway_instance_id`,`text`),nullableColumn(`repository`,`text`),requiredColumn(`branch`,`text`),nullableColumn(`base_branch`,`text`),nullableColumn(`source_head_commit`,`text`),nullableColumn(`source_index_tree`,`text`),nullableColumn(`workspace_tree`,`text`),nullableColumn(`head_commit`,`text`),nullableColumn(`pull_request_url`,`text`),nullableColumn(`error_code`,`text`),nullableColumn(`next_action`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),nullableColumn(`reported_at_ms`,`bigint`),nullableColumn(`draft`,`bigint`)],pk:[`request_id`],unique:[[`session_id`,`idempotency_key`]],foreignKeys:[],indexes:3,checks:9},{name:`github_publication_session_lifecycles`,columns:[requiredColumn(`publication_kind`,`text`),requiredColumn(`request_id`,`text`),nullableColumn(`lifecycle_revision`,`text`),nullableColumn(`requester_authority_json`,`text`)],pk:[`publication_kind`,`request_id`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`github_repository_publication_requests`,columns:[requiredColumn(`request_id`,`text`),nullableColumn(`owner_profile_id`,`text`),nullableColumn(`connection_generation`,`text`),requiredColumn(`idempotency_key`,`text`),requiredColumn(`request_digest`,`text`),requiredColumn(`session_id`,`text`),nullableColumn(`session_lifecycle_revision`,`text`),nullableColumn(`requester_authority_json`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`workspace_id`,`text`),nullableColumn(`checkpoint_ref`,`text`),nullableColumn(`checkpoint_digest`,`text`),nullableColumn(`claim_id`,`text`),nullableColumn(`run_id`,`text`),nullableColumn(`environment_id`,`text`),nullableColumn(`owner_epoch`,`bigint`),nullableColumn(`placement_generation`,`bigint`),requiredColumn(`identity_source`,`text`),nullableColumn(`identity_profile_id`,`text`),requiredColumn(`identity_account_id`,`bigint`),requiredColumn(`identity_login`,`text`),nullableColumn(`title`,`text`),nullableColumn(`body`,`text`),requiredColumn(`status`,`text`),nullableColumn(`gateway_instance_id`,`text`),nullableColumn(`execution_id`,`text`),nullableColumn(`last_effect`,`text`),nullableColumn(`effect_state`,`text`),nullableColumn(`push_repository`,`text`),nullableColumn(`repository`,`text`),requiredColumn(`branch`,`text`),nullableColumn(`base_branch`,`text`),nullableColumn(`source_head_commit`,`text`),nullableColumn(`source_index_tree`,`text`),nullableColumn(`workspace_tree`,`text`),nullableColumn(`previous_head_commit`,`text`),nullableColumn(`pushed_head_commit`,`text`),nullableColumn(`head_commit`,`text`),nullableColumn(`pull_request_url`,`text`),nullableColumn(`error_code`,`text`),nullableColumn(`next_action`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),nullableColumn(`reported_at_ms`,`bigint`),nullableColumn(`draft`,`bigint`)],pk:[`request_id`],unique:[],foreignKeys:[],indexes:3,checks:7},{name:`local_workspace_manifest_nodes`,columns:[requiredColumn(`worktree_id`,`text`),requiredColumn(`path`,`text`),requiredColumn(`node_json`,`text`)],pk:[`worktree_id`,`path`],unique:[],foreignKeys:[{columns:[`worktree_id`],target:`local_workspace_projections`,targetColumns:[`worktree_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`local_workspace_projections`,columns:[requiredColumn(`worktree_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`session_id`,`text`),nullableColumn(`lifecycle_revision`,`text`),requiredColumn(`projection_path`,`text`),requiredColumn(`base_commit`,`text`),requiredColumn(`source_paths_json`,`text`),nullableColumn(`baseline_json`,`text`),nullableColumn(`baseline_ref`,`text`),nullableColumn(`pending_ref`,`text`),nullableColumn(`pending_target`,`text`),nullableColumn(`paused_runtimes_json`,`text`),nullableColumn(`journal_json`,`text`),nullableColumn(`journal_pack`,`bytea`),{name:`revision`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`created_at_ms`,`bigint`),nullableColumn(`checkpoint_json`,`text`),nullableColumn(`tree_root_digest`,`bytea`),nullableColumn(`source_paths_digest`,`bytea`),nullableColumn(`canonical_fingerprints`,`bytea`),nullableColumn(`projection_fingerprints`,`bytea`)],pk:[`worktree_id`],unique:[[`projection_path`]],foreignKeys:[],indexes:2,checks:5},{name:`local_workspace_source_path_sets`,columns:[requiredColumn(`path_digest`,`bytea`),requiredColumn(`paths_zstd`,`bytea`),requiredColumn(`sweep_epoch`,`bigint`)],pk:[`path_digest`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`local_workspace_tree_packs`,columns:[requiredColumn(`tree_digest`,`bytea`),requiredColumn(`records_json`,`text`),requiredColumn(`children_json`,`text`),requiredColumn(`sweep_epoch`,`bigint`)],pk:[`tree_digest`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`macos_port_guardian_records`,columns:[{name:`pid`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`port`,`bigint`),requiredColumn(`command`,`text`),requiredColumn(`mode`,`text`),requiredColumn(`timestamp`,`double precision`)],pk:[`pid`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`managed_outgoing_image_records`,columns:[requiredColumn(`attachment_id`,`text`),requiredColumn(`session_key`,`text`),nullableColumn(`agent_id`,`text`),nullableColumn(`message_id`,`text`),requiredColumn(`created_at`,`text`),nullableColumn(`updated_at`,`text`),nullableColumn(`retention_class`,`text`),requiredColumn(`alt`,`text`),requiredColumn(`original_media_root`,`text`),requiredColumn(`original_media_id`,`text`),requiredColumn(`original_media_subdir`,`text`),requiredColumn(`original_content_type`,`text`),nullableColumn(`original_width`,`bigint`),nullableColumn(`original_height`,`bigint`),nullableColumn(`original_size_bytes`,`bigint`),nullableColumn(`original_filename`,`text`),requiredColumn(`record_json`,`text`),{name:`cleanup_pending`,type:`bigint`,nullable:!1,identity:!1,default:`0`}],pk:[`attachment_id`],unique:[],foreignKeys:[],indexes:5,checks:1},{name:`mcp_oauth_pending_authorizations`,columns:[requiredColumn(`state`,`text`),requiredColumn(`store_key`,`text`),requiredColumn(`create_time`,`bigint`)],pk:[`state`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`mcp_oauth_stores`,columns:[requiredColumn(`store_key`,`text`),requiredColumn(`format_version`,`bigint`),requiredColumn(`store_json`,`text`),requiredColumn(`updated_at`,`bigint`)],pk:[`store_key`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`meeting_transcript_sessions`,columns:[nullableColumn(`started_at_ms`,`bigint`),requiredColumn(`session_id`,`text`),requiredColumn(`started_at`,`text`),requiredColumn(`selector`,`text`),requiredColumn(`export_key`,`text`),requiredColumn(`session_slug`,`text`),requiredColumn(`provider_id`,`text`),nullableColumn(`title`,`text`),requiredColumn(`source_json`,`text`),nullableColumn(`source_account_id`,`text`),nullableColumn(`source_guild_id`,`text`),nullableColumn(`source_channel_id`,`text`),nullableColumn(`source_meeting_url`,`text`),nullableColumn(`source_thread_ts`,`text`),nullableColumn(`source_file_id`,`text`),nullableColumn(`stopped_at`,`text`),nullableColumn(`metadata_json`,`text`),nullableColumn(`metadata_agent_id`,`text`),{name:`export_manifest_json`,type:`text`,nullable:!1,identity:!1,default:`'{}'`},{name:`export_pending_json`,type:`text`,nullable:!1,identity:!1,default:`'[]'`},{name:`next_utterance_seq`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`session_id`,`started_at`],unique:[[`selector`]],foreignKeys:[],indexes:10,checks:3},{name:`meeting_transcript_summaries`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`session_started_at`,`text`),nullableColumn(`generated_at`,`text`),nullableColumn(`summary_json`,`text`),nullableColumn(`overview`,`text`),nullableColumn(`markdown`,`text`),requiredColumn(`utterance_count`,`bigint`)],pk:[`session_id`,`session_started_at`],unique:[],foreignKeys:[{columns:[`session_id`,`session_started_at`],target:`meeting_transcript_sessions`,targetColumns:[`session_id`,`started_at`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`meeting_transcript_utterances`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`session_started_at`,`text`),requiredColumn(`sequence`,`bigint`),nullableColumn(`utterance_id`,`text`),nullableColumn(`started_at`,`text`),nullableColumn(`ended_at`,`text`),nullableColumn(`speaker_id`,`text`),nullableColumn(`speaker_label`,`text`),requiredColumn(`text`,`text`),nullableColumn(`final`,`bigint`),nullableColumn(`metadata_json`,`text`)],pk:[`session_id`,`session_started_at`,`sequence`],unique:[],foreignKeys:[{columns:[`session_id`,`session_started_at`],target:`meeting_transcript_sessions`,targetColumns:[`session_id`,`started_at`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:2},{name:`migration_runs`,columns:[requiredColumn(`id`,`text`),requiredColumn(`started_at`,`bigint`),nullableColumn(`finished_at`,`bigint`),requiredColumn(`status`,`text`),requiredColumn(`report_json`,`text`)],pk:[`id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`migration_sources`,columns:[requiredColumn(`source_key`,`text`),requiredColumn(`migration_kind`,`text`),requiredColumn(`source_path`,`text`),requiredColumn(`target_table`,`text`),nullableColumn(`source_sha256`,`text`),nullableColumn(`source_size_bytes`,`bigint`),nullableColumn(`source_record_count`,`bigint`),requiredColumn(`last_run_id`,`text`),requiredColumn(`status`,`text`),requiredColumn(`imported_at`,`bigint`),{name:`removed_source`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`report_json`,`text`)],pk:[`source_key`],unique:[],foreignKeys:[{columns:[`last_run_id`],target:`migration_runs`,targetColumns:[`id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:3,checks:0},{name:`native_hook_relay_bridges`,columns:[requiredColumn(`relay_id`,`text`),requiredColumn(`pid`,`bigint`),requiredColumn(`hostname`,`text`),requiredColumn(`port`,`bigint`),requiredColumn(`token`,`text`),requiredColumn(`expires_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`relay_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`node_worker_launch_boots`,columns:[requiredColumn(`launch_id`,`text`),nullableColumn(`boot_id`,`text`)],pk:[`launch_id`],unique:[],foreignKeys:[{columns:[`launch_id`],target:`node_worker_launches`,targetColumns:[`launch_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:1},{name:`node_worker_launch_cleanup`,columns:[requiredColumn(`launch_id`,`text`),requiredColumn(`cleanup_mode`,`text`),nullableColumn(`lineage_settled`,`bigint`)],pk:[`launch_id`],unique:[],foreignKeys:[{columns:[`launch_id`],target:`node_worker_launches`,targetColumns:[`launch_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`node_worker_launch_containers`,columns:[requiredColumn(`launch_id`,`text`),nullableColumn(`container_json`,`text`)],pk:[`launch_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`node_worker_launch_process_scopes`,columns:[requiredColumn(`launch_id`,`text`),requiredColumn(`scope_kind`,`text`),nullableColumn(`descendants_reaped`,`bigint`)],pk:[`launch_id`],unique:[],foreignKeys:[{columns:[`launch_id`],target:`node_worker_launches`,targetColumns:[`launch_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`node_worker_launches`,columns:[requiredColumn(`launch_id`,`text`),requiredColumn(`plan_hash`,`text`),requiredColumn(`gateway_namespace`,`text`),requiredColumn(`environment_id`,`text`),requiredColumn(`session_id`,`text`),requiredColumn(`owner_epoch`,`bigint`),requiredColumn(`placement_generation`,`bigint`),requiredColumn(`run_id`,`text`),requiredColumn(`state`,`text`),requiredColumn(`supervisor_pid`,`bigint`),requiredColumn(`supervisor_start_time`,`bigint`),nullableColumn(`worker_pid`,`bigint`),nullableColumn(`worker_start_time`,`bigint`),nullableColumn(`result_json`,`text`),nullableColumn(`error_text`,`text`),nullableColumn(`completed_at_ms`,`bigint`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`launch_id`],unique:[],foreignKeys:[],indexes:2,checks:20},{name:`node_worker_prepared_workspaces`,columns:[requiredColumn(`preparation_key`,`text`),requiredColumn(`cache_key`,`text`),requiredColumn(`gateway_namespace`,`text`),requiredColumn(`workspace_dir`,`text`),requiredColumn(`home_dir`,`text`),requiredColumn(`source_manifest_ref`,`text`),requiredColumn(`prepared_manifest_ref`,`text`),requiredColumn(`state`,`text`),requiredColumn(`environment_id`,`text`),nullableColumn(`session_id`,`text`),nullableColumn(`session_key`,`text`),nullableColumn(`owner_epoch`,`bigint`),requiredColumn(`created_at_ms`,`bigint`),nullableColumn(`bound_at_ms`,`bigint`),nullableColumn(`retired_at_ms`,`bigint`)],pk:[`preparation_key`],unique:[[`workspace_dir`]],foreignKeys:[],indexes:2,checks:15},{name:`node_worker_turns`,columns:[requiredColumn(`turn_id`,`text`),requiredColumn(`owner_launch_id`,`text`),requiredColumn(`plan_hash`,`text`),requiredColumn(`run_id`,`text`),requiredColumn(`state`,`text`),nullableColumn(`result_json`,`text`),nullableColumn(`error_text`,`text`),nullableColumn(`completed_at_ms`,`bigint`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`turn_id`],unique:[],foreignKeys:[{columns:[`owner_launch_id`],target:`node_worker_launches`,targetColumns:[`launch_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:3,checks:10},{name:`official_external_plugin_catalog_snapshots`,columns:[requiredColumn(`feed_url`,`text`),requiredColumn(`body`,`text`),requiredColumn(`status`,`bigint`),nullableColumn(`etag`,`text`),nullableColumn(`last_modified`,`text`),requiredColumn(`checksum`,`text`),requiredColumn(`saved_at`,`text`),nullableColumn(`trust_mode`,`text`),nullableColumn(`trust_key_id`,`text`),nullableColumn(`trust_signature_count`,`bigint`),nullableColumn(`trust_threshold`,`bigint`),nullableColumn(`trust_verified_at`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`feed_url`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`operator_approval_execution_identities`,columns:[requiredColumn(`approval_id`,`text`),requiredColumn(`source_context_id`,`text`),requiredColumn(`source_execution_id`,`text`)],pk:[`approval_id`],unique:[],foreignKeys:[{columns:[`approval_id`],target:`operator_approvals`,targetColumns:[`approval_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`operator_approval_standing_grant_generations`,columns:[requiredColumn(`grant_id`,`text`),requiredColumn(`job_definition_generation`,`bigint`)],pk:[`grant_id`],unique:[],foreignKeys:[{columns:[`grant_id`],target:`operator_approval_standing_grants`,targetColumns:[`grant_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:1},{name:`operator_approval_standing_grants`,columns:[requiredColumn(`grant_id`,`text`),requiredColumn(`minted_by_approval_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`cron_job_id`,`text`),requiredColumn(`job_config_revision`,`text`),requiredColumn(`operation_binding`,`text`),requiredColumn(`created_at_ms`,`bigint`),nullableColumn(`expires_at_ms`,`bigint`),nullableColumn(`revoked_at_ms`,`bigint`),nullableColumn(`revoked_by`,`text`),nullableColumn(`last_used_at_ms`,`bigint`),{name:`use_count`,type:`bigint`,nullable:!1,identity:!1,default:`0`}],pk:[`grant_id`],unique:[],foreignKeys:[{columns:[`minted_by_approval_id`],target:`operator_approvals`,targetColumns:[`approval_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:6},{name:`operator_approvals`,columns:[requiredColumn(`cursor_id`,`bigint`),requiredColumn(`approval_id`,`text`),requiredColumn(`resolution_ref`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`status`,`text`),requiredColumn(`presentation_json`,`text`),nullableColumn(`requested_by_device_id`,`text`),nullableColumn(`requested_by_client_id`,`text`),{name:`requested_by_device_token_auth`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`reviewer_device_ids_json`,`text`),nullableColumn(`source_agent_id`,`text`),nullableColumn(`source_session_key`,`text`),nullableColumn(`source_session_id`,`text`),nullableColumn(`source_run_id`,`text`),nullableColumn(`source_tool_call_id`,`text`),nullableColumn(`source_tool_name`,`text`),requiredColumn(`audience_session_keys_json`,`text`),requiredColumn(`runtime_epoch`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`expires_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),nullableColumn(`decision`,`text`),nullableColumn(`terminal_reason`,`text`),nullableColumn(`resolved_at_ms`,`bigint`),nullableColumn(`resolver_kind`,`text`),nullableColumn(`resolver_id`,`text`),nullableColumn(`consumed_at_ms`,`bigint`),nullableColumn(`consumed_by`,`text`),nullableColumn(`requested_by_profile_id`,`text`)],pk:[`approval_id`],unique:[],foreignKeys:[],indexes:8,checks:16},{name:`outbound_media_provenance`,columns:[requiredColumn(`realpath`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`version`,`bigint`),requiredColumn(`sha256`,`text`),requiredColumn(`size_bytes`,`bigint`),requiredColumn(`created_at_ms`,`bigint`)],pk:[`realpath`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`outbound_message_execution_bindings`,columns:[requiredColumn(`event_id`,`text`),requiredColumn(`context_id`,`text`),requiredColumn(`execution_id`,`text`),requiredColumn(`run_id`,`text`)],pk:[`event_id`],unique:[],foreignKeys:[{columns:[`event_id`],target:`audit_events`,targetColumns:[`event_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:3},{name:`outbound_message_progress`,columns:[{name:`sequence`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`progress_id`,`text`),requiredColumn(`source_id`,`text`),requiredColumn(`source_sequence`,`bigint`),requiredColumn(`schema_version`,`bigint`),requiredColumn(`occurred_at`,`bigint`),requiredColumn(`action`,`text`),requiredColumn(`outcome`,`text`),requiredColumn(`actor_type`,`text`),requiredColumn(`actor_id`,`text`),nullableColumn(`agent_id`,`text`),nullableColumn(`run_id`,`text`),nullableColumn(`context_id`,`text`),nullableColumn(`execution_id`,`text`),requiredColumn(`channel`,`text`),requiredColumn(`conversation_kind`,`text`),nullableColumn(`duration_ms`,`bigint`),nullableColumn(`account_ref`,`text`),nullableColumn(`conversation_ref`,`text`),nullableColumn(`target_ref`,`text`)],pk:[`sequence`],unique:[[`progress_id`],[`source_id`],[`occurred_at`,`progress_id`]],foreignKeys:[],indexes:6,checks:14},{name:`plugin_binding_approvals`,columns:[requiredColumn(`plugin_root`,`text`),requiredColumn(`channel`,`text`),requiredColumn(`account_id`,`text`),requiredColumn(`plugin_id`,`text`),nullableColumn(`plugin_name`,`text`),requiredColumn(`approved_at`,`bigint`)],pk:[`plugin_root`,`channel`,`account_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`plugin_blob_entries`,columns:[requiredColumn(`plugin_id`,`text`),requiredColumn(`namespace`,`text`),requiredColumn(`entry_key`,`text`),requiredColumn(`metadata_json`,`text`),requiredColumn(`blob`,`bytea`),requiredColumn(`created_at`,`bigint`),nullableColumn(`expires_at`,`bigint`)],pk:[`plugin_id`,`namespace`,`entry_key`],unique:[],foreignKeys:[],indexes:3,checks:0},{name:`plugin_state_entries`,columns:[requiredColumn(`plugin_id`,`text`),requiredColumn(`namespace`,`text`),requiredColumn(`entry_key`,`text`),requiredColumn(`value_json`,`text`),requiredColumn(`created_at`,`bigint`),nullableColumn(`expires_at`,`bigint`)],pk:[`plugin_id`,`namespace`,`entry_key`],unique:[],foreignKeys:[],indexes:3,checks:0},{name:`projects`,columns:[requiredColumn(`id`,`text`),requiredColumn(`display_name`,`text`),requiredColumn(`repo_root`,`text`),nullableColumn(`origin_url`,`text`),requiredColumn(`source`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`id`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`sandbox_persistent_execs`,columns:[requiredColumn(`owner_key`,`text`),requiredColumn(`source_identity`,`text`),requiredColumn(`attempt_id`,`text`),requiredColumn(`owner_json`,`text`),requiredColumn(`backend_id`,`text`),requiredColumn(`backend_target_json`,`text`),requiredColumn(`workspace_binding_json`,`text`),requiredColumn(`container_id`,`text`),requiredColumn(`container_name`,`text`),requiredColumn(`container_started_at`,`text`),requiredColumn(`revision`,`bigint`),requiredColumn(`phase`,`text`),nullableColumn(`receipt_json`,`text`),nullableColumn(`error`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`owner_key`],unique:[[`attempt_id`]],foreignKeys:[],indexes:5,checks:4},{name:`sandbox_registry_entries`,columns:[requiredColumn(`registry_kind`,`text`),requiredColumn(`container_name`,`text`),nullableColumn(`session_key`,`text`),nullableColumn(`backend_id`,`text`),nullableColumn(`runtime_label`,`text`),nullableColumn(`image`,`text`),nullableColumn(`created_at_ms`,`bigint`),nullableColumn(`last_used_at_ms`,`bigint`),nullableColumn(`config_label_kind`,`text`),nullableColumn(`config_hash`,`text`),nullableColumn(`cdp_port`,`bigint`),nullableColumn(`no_vnc_port`,`bigint`),requiredColumn(`entry_json`,`text`),requiredColumn(`updated_at`,`bigint`)],pk:[`registry_kind`,`container_name`],unique:[],foreignKeys:[],indexes:4,checks:0},{name:`schema_meta`,columns:[requiredColumn(`meta_key`,`text`),requiredColumn(`role`,`text`),requiredColumn(`schema_version`,`bigint`),nullableColumn(`agent_id`,`text`),nullableColumn(`app_version`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`meta_key`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`secret_store_entries`,columns:[requiredColumn(`scope_kind`,`text`),requiredColumn(`scope_id`,`text`),requiredColumn(`name`,`text`),requiredColumn(`value`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),nullableColumn(`updated_by`,`text`),nullableColumn(`deleted_at_ms`,`bigint`),nullableColumn(`allowed_hosts`,`text`)],pk:[`scope_kind`,`scope_id`,`name`],unique:[],foreignKeys:[],indexes:2,checks:5},{name:`session_groups`,columns:[requiredColumn(`name`,`text`),requiredColumn(`position`,`bigint`),requiredColumn(`created_at`,`bigint`),nullableColumn(`cwd`,`text`),nullableColumn(`worktree`,`bigint`)],pk:[`name`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`session_inbox`,columns:[{name:`id`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`target_agent_id`,`text`),requiredColumn(`target_session_key`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`idempotency_key`,`text`),requiredColumn(`payload_json`,`text`),requiredColumn(`state`,`text`),nullableColumn(`send_started_at`,`bigint`),{name:`attempts`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`next_attempt_at`,`bigint`),nullableColumn(`last_error`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`id`],unique:[[`idempotency_key`]],foreignKeys:[],indexes:3,checks:2},{name:`session_repository_workspaces`,columns:[requiredColumn(`workspace_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`url`,`text`),nullableColumn(`requested_ref`,`text`),{name:`run_setup_script`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`base_commit`,`text`),nullableColumn(`base_manifest_hash`,`text`),requiredColumn(`branch`,`text`),nullableColumn(`checkpoint_ref`,`text`),nullableColumn(`manifest_hash`,`text`),requiredColumn(`revision`,`bigint`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),nullableColumn(`disk_authority_json`,`text`)],pk:[`workspace_id`],unique:[[`agent_id`,`session_key`]],foreignKeys:[],indexes:2,checks:11},{name:`session_state_events`,columns:[{name:`sequence`,type:`bigint`,nullable:!1,identity:!0,default:null},nullableColumn(`dedupe_key`,`text`),requiredColumn(`session_key`,`text`),nullableColumn(`session_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`actor_type`,`text`),nullableColumn(`actor_id`,`text`),nullableColumn(`run_id`,`text`),requiredColumn(`occurred_at`,`bigint`),requiredColumn(`summary`,`text`),nullableColumn(`payload_json`,`text`)],pk:[`sequence`],unique:[[`dedupe_key`]],foreignKeys:[],indexes:4,checks:0},{name:`session_state_heads`,columns:[requiredColumn(`session_key`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`last_sequence`,`bigint`),{name:`pruned_max_sequence`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`updated_at`,`bigint`)],pk:[`session_key`,`agent_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`session_upstream_links`,columns:[requiredColumn(`session_key`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`catalog_id`,`text`),requiredColumn(`host_id`,`text`),requiredColumn(`thread_id`,`text`),requiredColumn(`upstream_kind`,`text`),nullableColumn(`upstream_ref_json`,`text`),nullableColumn(`last_marker_json`,`text`),nullableColumn(`last_scanned_at`,`bigint`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`session_key`,`agent_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`session_watch_cursors`,columns:[requiredColumn(`watcher_session_key`,`text`),nullableColumn(`watcher_store_path`,`text`),requiredColumn(`target_session_key`,`text`),{name:`last_seen_sequence`,type:`bigint`,nullable:!1,identity:!1,default:`0`},{name:`notified_sequence`,type:`bigint`,nullable:!1,identity:!1,default:`0`},{name:`material_sequence`,type:`bigint`,nullable:!1,identity:!1,default:`0`},{name:`provenance`,type:`text`,nullable:!1,identity:!1,default:`'explicit'`},requiredColumn(`updated_at`,`bigint`)],pk:[`watcher_session_key`,`target_session_key`],unique:[],foreignKeys:[],indexes:2,checks:1},{name:`skill_library_entries`,columns:[requiredColumn(`skill_id`,`text`),nullableColumn(`owner_profile_id`,`text`),requiredColumn(`author_profile_id`,`text`),requiredColumn(`slug`,`text`),requiredColumn(`current_revision`,`text`),requiredColumn(`shared`,`bigint`),requiredColumn(`enabled`,`bigint`),requiredColumn(`removed`,`bigint`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`skill_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`skill_library_events`,columns:[requiredColumn(`event_id`,`text`),requiredColumn(`skill_id`,`text`),requiredColumn(`revision`,`text`),requiredColumn(`action`,`text`),requiredColumn(`actor_profile_id`,`text`),requiredColumn(`created_at`,`bigint`)],pk:[`event_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`skill_library_revisions`,columns:[requiredColumn(`skill_id`,`text`),requiredColumn(`revision`,`text`),requiredColumn(`description`,`text`),requiredColumn(`files_json`,`text`),requiredColumn(`created_at`,`bigint`)],pk:[`skill_id`,`revision`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`skill_library_uploads`,columns:[requiredColumn(`upload_id`,`text`),requiredColumn(`owner_profile_id`,`text`),requiredColumn(`slug`,`text`),requiredColumn(`size_bytes`,`bigint`),requiredColumn(`sha256`,`text`),requiredColumn(`archive_blob`,`bytea`),requiredColumn(`expires_at`,`bigint`),nullableColumn(`published_skill_id`,`text`)],pk:[`upload_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`skill_upload_chunks`,columns:[requiredColumn(`upload_id`,`text`),requiredColumn(`byte_offset`,`bigint`),requiredColumn(`size_bytes`,`bigint`),requiredColumn(`chunk_blob`,`bytea`)],pk:[`upload_id`,`byte_offset`],unique:[],foreignKeys:[{columns:[`upload_id`],target:`skill_uploads`,targetColumns:[`upload_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:3},{name:`skill_uploads`,columns:[requiredColumn(`upload_id`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`slug`,`text`),requiredColumn(`force`,`bigint`),requiredColumn(`size_bytes`,`bigint`),nullableColumn(`sha256`,`text`),nullableColumn(`actual_sha256`,`text`),requiredColumn(`received_bytes`,`bigint`),requiredColumn(`archive_blob`,`bytea`),requiredColumn(`created_at`,`bigint`),requiredColumn(`expires_at`,`bigint`),requiredColumn(`committed`,`bigint`),nullableColumn(`committed_at`,`bigint`),nullableColumn(`idempotency_key_hash`,`text`)],pk:[`upload_id`],unique:[[`idempotency_key_hash`]],foreignKeys:[],indexes:4,checks:0},{name:`skill_usage`,columns:[requiredColumn(`skill_file`,`text`),requiredColumn(`skill_key`,`text`),requiredColumn(`skill_name`,`text`),requiredColumn(`skill_source`,`text`),requiredColumn(`first_used_at_ms`,`bigint`),requiredColumn(`last_used_at_ms`,`bigint`),requiredColumn(`use_count`,`bigint`),nullableColumn(`last_agent_id`,`text`)],pk:[`skill_file`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`skill_workshop_activity`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`skill_name`,`text`),requiredColumn(`changed_at_ms`,`bigint`)],pk:[`agent_id`,`skill_name`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`skill_workshop_changes`,columns:[requiredColumn(`cursor_id`,`bigint`),requiredColumn(`change_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`skill_name`,`text`),requiredColumn(`action`,`text`),requiredColumn(`actor`,`text`),requiredColumn(`summary`,`text`),nullableColumn(`version_id`,`text`),nullableColumn(`session_key`,`text`),nullableColumn(`run_id`,`text`),requiredColumn(`created_at_ms`,`bigint`)],pk:[`change_id`],unique:[],foreignKeys:[],indexes:3,checks:2},{name:`state_leases`,columns:[requiredColumn(`scope`,`text`),requiredColumn(`lease_key`,`text`),requiredColumn(`owner`,`text`),nullableColumn(`expires_at`,`bigint`),nullableColumn(`heartbeat_at`,`bigint`),nullableColumn(`payload_json`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`scope`,`lease_key`],unique:[],foreignKeys:[],indexes:3,checks:0},{name:`subagent_runs`,columns:[requiredColumn(`run_id`,`text`),requiredColumn(`child_session_key`,`text`),nullableColumn(`controller_session_key`,`text`),nullableColumn(`controller_store_path`,`text`),requiredColumn(`requester_session_key`,`text`),nullableColumn(`requester_store_path`,`text`),requiredColumn(`created_at`,`bigint`),{name:`payload_json`,type:`text`,nullable:!1,identity:!1,default:`'{}'`}],pk:[`run_id`],unique:[],foreignKeys:[],indexes:4,checks:0},{name:`task_delivery_state`,columns:[requiredColumn(`task_id`,`text`),nullableColumn(`requester_origin_json`,`text`),nullableColumn(`last_notified_event_at`,`bigint`)],pk:[`task_id`],unique:[],foreignKeys:[{columns:[`task_id`],target:`task_runs`,targetColumns:[`task_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`task_runs`,columns:[requiredColumn(`task_id`,`text`),requiredColumn(`runtime`,`text`),nullableColumn(`task_kind`,`text`),nullableColumn(`source_id`,`text`),nullableColumn(`requester_session_key`,`text`),requiredColumn(`owner_key`,`text`),requiredColumn(`scope_kind`,`text`),nullableColumn(`child_session_key`,`text`),nullableColumn(`parent_flow_id`,`text`),nullableColumn(`parent_task_id`,`text`),nullableColumn(`agent_id`,`text`),nullableColumn(`requester_agent_id`,`text`),nullableColumn(`run_id`,`text`),nullableColumn(`execution_owner_host`,`text`),nullableColumn(`execution_owner_pid`,`bigint`),nullableColumn(`execution_owner_start_identity`,`bigint`),nullableColumn(`label`,`text`),requiredColumn(`task`,`text`),requiredColumn(`status`,`text`),requiredColumn(`delivery_status`,`text`),requiredColumn(`notify_policy`,`text`),requiredColumn(`created_at`,`bigint`),nullableColumn(`started_at`,`bigint`),nullableColumn(`ended_at`,`bigint`),nullableColumn(`last_event_at`,`bigint`),nullableColumn(`cleanup_after`,`bigint`),nullableColumn(`tool_use_count`,`bigint`),nullableColumn(`last_tool_name`,`text`),nullableColumn(`error`,`text`),nullableColumn(`progress_summary`,`text`),nullableColumn(`terminal_summary`,`text`),nullableColumn(`terminal_outcome`,`text`),nullableColumn(`detail_json`,`text`)],pk:[`task_id`],unique:[],foreignKeys:[],indexes:4,checks:0},{name:`template_cron_refs`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`manifest_id`,`text`),requiredColumn(`schema_version`,`text`),requiredColumn(`declaration_key`,`text`),nullableColumn(`scheduler_job_id`,`text`),requiredColumn(`status`,`text`),requiredColumn(`job_json`,`text`),nullableColumn(`error`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`agent_id`,`manifest_id`],unique:[[`declaration_key`],[`scheduler_job_id`]],foreignKeys:[],indexes:3,checks:0},{name:`template_installs`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`schema_version`,`text`),requiredColumn(`source_kind`,`text`),requiredColumn(`template_name`,`text`),requiredColumn(`template_version`,`text`),requiredColumn(`package_root`,`text`),requiredColumn(`manifest_path`,`text`),requiredColumn(`integrity_kind`,`text`),requiredColumn(`integrity`,`text`),requiredColumn(`source_byte_length`,`bigint`),requiredColumn(`manifest_schema_version`,`bigint`),requiredColumn(`plan_integrity`,`text`),requiredColumn(`workspace`,`text`),requiredColumn(`agent_config_digest`,`text`),requiredColumn(`agent_owned_paths_json`,`text`),nullableColumn(`bootstrap_source_path`,`text`),nullableColumn(`bootstrap_content_digest`,`text`),requiredColumn(`status`,`text`),requiredColumn(`added_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`agent_id`],unique:[[`workspace`]],foreignKeys:[],indexes:2,checks:1},{name:`template_mcp_server_refs`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`name`,`text`),requiredColumn(`schema_version`,`text`),requiredColumn(`config_digest`,`text`),requiredColumn(`relationship`,`text`),requiredColumn(`origin`,`text`),{name:`independent_owner`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`status`,`text`),nullableColumn(`error`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`agent_id`,`name`],unique:[],foreignKeys:[],indexes:1,checks:3},{name:`template_package_refs`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`package_kind`,`text`),requiredColumn(`package_source`,`text`),requiredColumn(`package_ref`,`text`),requiredColumn(`package_version`,`text`),requiredColumn(`package_integrity`,`text`),requiredColumn(`schema_version`,`text`),requiredColumn(`template_name`,`text`),requiredColumn(`package_status`,`text`),requiredColumn(`relationship`,`text`),requiredColumn(`origin`,`text`),requiredColumn(`independent_owner`,`bigint`),nullableColumn(`extension_id`,`text`),nullableColumn(`extension_format`,`text`),nullableColumn(`extension_detected_format`,`text`),nullableColumn(`extension_mapped_json`,`text`),nullableColumn(`extension_unavailable_json`,`text`),nullableColumn(`extension_adapter_identity`,`text`),requiredColumn(`installed_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`agent_id`,`package_kind`,`package_source`,`package_ref`,`package_version`],unique:[],foreignKeys:[],indexes:1,checks:3},{name:`template_workspace_files`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`target_path`,`text`),requiredColumn(`schema_version`,`text`),requiredColumn(`workspace`,`text`),requiredColumn(`source_path`,`text`),requiredColumn(`content_digest`,`text`),requiredColumn(`status`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`agent_id`,`target_path`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`update_runs`,columns:[requiredColumn(`run_id`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),requiredColumn(`trigger`,`text`),requiredColumn(`phase`,`text`),requiredColumn(`status`,`text`),nullableColumn(`reason`,`text`),requiredColumn(`origin_json`,`text`),requiredColumn(`target_json`,`text`),requiredColumn(`before_json`,`text`),requiredColumn(`after_json`,`text`),requiredColumn(`steps_json`,`text`),requiredColumn(`verification_json`,`text`),requiredColumn(`repair_json`,`text`),nullableColumn(`confirmed_at_ms`,`bigint`),nullableColumn(`finished_at_ms`,`bigint`),nullableColumn(`downtime_ms`,`bigint`)],pk:[`run_id`],unique:[],foreignKeys:[],indexes:3,checks:11},{name:`user_background_images`,columns:[requiredColumn(`profile_id`,`text`),requiredColumn(`asset_id`,`text`),requiredColumn(`image`,`bytea`),requiredColumn(`width`,`bigint`),requiredColumn(`height`,`bigint`)],pk:[`profile_id`],unique:[[`asset_id`]],foreignKeys:[{columns:[`profile_id`],target:`user_profiles`,targetColumns:[`id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:3},{name:`user_preferences`,columns:[requiredColumn(`profile_id`,`text`),requiredColumn(`pref_key`,`text`),requiredColumn(`value_json`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`profile_id`,`pref_key`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`user_profile_emails`,columns:[requiredColumn(`email`,`text`),requiredColumn(`profile_id`,`text`),nullableColumn(`binding_id`,`text`),requiredColumn(`created_at`,`bigint`)],pk:[`email`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`user_profile_identities`,columns:[requiredColumn(`provider`,`text`),requiredColumn(`subject`,`text`),requiredColumn(`profile_id`,`text`),nullableColumn(`canonical_login`,`text`),nullableColumn(`verified_email_json`,`text`),requiredColumn(`created_at`,`bigint`),nullableColumn(`authorization_id`,`text`),nullableColumn(`authorization_basis_json`,`text`)],pk:[`provider`,`subject`],unique:[],foreignKeys:[],indexes:3,checks:0},{name:`user_profiles`,columns:[requiredColumn(`id`,`text`),nullableColumn(`display_name`,`text`),nullableColumn(`primary_github_account_id`,`bigint`),nullableColumn(`avatar`,`bytea`),nullableColumn(`avatar_mime`,`text`),nullableColumn(`avatar_sha256`,`text`),nullableColumn(`merged_into`,`text`),nullableColumn(`role`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`web_push_approval_deliveries`,columns:[requiredColumn(`approval_id`,`text`),requiredColumn(`subscription_id`,`text`),requiredColumn(`device_id`,`text`),nullableColumn(`user_profile_id`,`text`),requiredColumn(`prepared_at_ms`,`bigint`)],pk:[`approval_id`,`subscription_id`],unique:[],foreignKeys:[{columns:[`subscription_id`],target:`web_push_subscriptions`,targetColumns:[`subscription_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1},{columns:[`approval_id`],target:`operator_approvals`,targetColumns:[`approval_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:0},{name:`web_push_subscription_openclaw_id_grants`,columns:[requiredColumn(`subscription_id`,`text`),requiredColumn(`principal_json`,`text`)],pk:[`subscription_id`],unique:[],foreignKeys:[{columns:[`subscription_id`],target:`web_push_subscriptions`,targetColumns:[`subscription_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`web_push_subscriptions`,columns:[requiredColumn(`endpoint_hash`,`text`),requiredColumn(`subscription_id`,`text`),requiredColumn(`endpoint`,`text`),requiredColumn(`p256dh`,`text`),requiredColumn(`auth`,`text`),nullableColumn(`device_id`,`text`),nullableColumn(`user_profile_id`,`text`),nullableColumn(`preferences_json`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`endpoint_hash`],unique:[[`subscription_id`]],foreignKeys:[],indexes:3,checks:0},{name:`worker_environment_credentials`,columns:[requiredColumn(`environment_id`,`text`),requiredColumn(`credential_hash`,`text`),requiredColumn(`bundle_hash`,`text`),nullableColumn(`session_id`,`text`),requiredColumn(`rpc_set_version`,`bigint`),requiredColumn(`owner_epoch`,`bigint`),requiredColumn(`expires_at_ms`,`bigint`),nullableColumn(`delivered_at_ms`,`bigint`)],pk:[`environment_id`],unique:[[`credential_hash`]],foreignKeys:[{columns:[`environment_id`],target:`worker_environments`,targetColumns:[`environment_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:4},{name:`worker_environment_session_attachments`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`agent_id`,`text`),nullableColumn(`session_lifecycle_revision`,`text`),requiredColumn(`environment_id`,`text`),requiredColumn(`generation`,`bigint`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`last_used_at_ms`,`bigint`),nullableColumn(`closed_at_ms`,`bigint`)],pk:[`session_id`],unique:[[`environment_id`]],foreignKeys:[{columns:[`environment_id`],target:`worker_environments`,targetColumns:[`environment_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:3,checks:1},{name:`worker_environment_ssh_fallback_ports`,columns:[requiredColumn(`environment_id`,`text`),requiredColumn(`position`,`bigint`),requiredColumn(`port`,`bigint`)],pk:[`environment_id`,`position`],unique:[[`environment_id`,`port`]],foreignKeys:[{columns:[`environment_id`],target:`worker_environments`,targetColumns:[`environment_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:2},{name:`worker_environments`,columns:[requiredColumn(`environment_id`,`text`),requiredColumn(`provider_id`,`text`),requiredColumn(`profile_id`,`text`),requiredColumn(`profile_snapshot_json`,`text`),nullableColumn(`last_activated_at_ms`,`bigint`),nullableColumn(`preparation_key`,`text`),nullableColumn(`preparation_purpose`,`text`),nullableColumn(`preparation_demand_at_ms`,`bigint`),nullableColumn(`preparation_expires_at_ms`,`bigint`),nullableColumn(`preparation_consumed_at_ms`,`bigint`),requiredColumn(`provision_operation_id`,`text`),nullableColumn(`lease_id`,`text`),nullableColumn(`node_setup_id`,`text`),nullableColumn(`node_device_id`,`text`),nullableColumn(`ssh_host`,`text`),nullableColumn(`ssh_port`,`bigint`),nullableColumn(`ssh_user`,`text`),nullableColumn(`ssh_host_key`,`text`),nullableColumn(`ssh_key_ref_json`,`text`),nullableColumn(`desktop_json`,`text`),requiredColumn(`state`,`text`),nullableColumn(`bootstrap_bundle_hash`,`text`),nullableColumn(`bootstrap_openclaw_version`,`text`),nullableColumn(`bootstrap_protocol_features_json`,`text`),nullableColumn(`bootstrap_install_kind`,`text`),{name:`owner_epoch`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`teardown_terminal_state`,`text`),{name:`attached_session_ids_json`,type:`text`,nullable:!1,identity:!1,default:`'[]'`},requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),requiredColumn(`state_changed_at_ms`,`bigint`),nullableColumn(`idle_since_at_ms`,`bigint`),nullableColumn(`destroy_requested_at_ms`,`bigint`),nullableColumn(`last_error`,`text`),nullableColumn(`shared_host`,`bigint`),nullableColumn(`resource_receipt_json`,`text`),nullableColumn(`retention_json`,`text`),nullableColumn(`provision_source_json`,`text`)],pk:[`environment_id`],unique:[[`provision_operation_id`]],foreignKeys:[],indexes:4,checks:5},{name:`worker_inference_turns`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`run_epoch`,`bigint`),requiredColumn(`run_id`,`text`),requiredColumn(`turn_id`,`text`),requiredColumn(`environment_id`,`text`),requiredColumn(`request_hash`,`text`),requiredColumn(`state`,`text`),nullableColumn(`terminal_json`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`session_id`,`run_epoch`,`run_id`,`turn_id`],unique:[],foreignKeys:[{columns:[`environment_id`],target:`worker_environments`,targetColumns:[`environment_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:5},{name:`worker_session_placement_moves`,columns:[requiredColumn(`operation_id`,`text`),requiredColumn(`session_id`,`text`),requiredColumn(`source_generation`,`bigint`),requiredColumn(`source_environment_id`,`text`),requiredColumn(`source_owner_epoch`,`bigint`),requiredColumn(`target_kind`,`text`),nullableColumn(`target_id`,`text`),nullableColumn(`target_machine_class`,`text`),nullableColumn(`target_os`,`text`),nullableColumn(`abandon_source`,`bigint`),nullableColumn(`last_error`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`operation_id`],unique:[[`session_id`]],foreignKeys:[{columns:[`session_id`],target:`worker_session_placements`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:5},{name:`worker_session_placements`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`session_key`,`text`),nullableColumn(`execution_mode`,`text`),requiredColumn(`state`,`text`),nullableColumn(`environment_id`,`text`),{name:`transition_generation`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`active_owner_epoch`,`bigint`),nullableColumn(`workspace_base_manifest_ref`,`text`),nullableColumn(`remote_workspace_dir`,`text`),nullableColumn(`worker_bundle_hash`,`text`),nullableColumn(`last_transcript_ack_cursor`,`bigint`),nullableColumn(`last_live_event_ack_cursor`,`bigint`),nullableColumn(`recovery_error`,`text`),nullableColumn(`turn_claim_owner`,`text`),nullableColumn(`turn_claim_id`,`text`),nullableColumn(`turn_claim_run_id`,`text`),nullableColumn(`turn_claim_generation`,`bigint`),nullableColumn(`turn_claim_owner_epoch`,`bigint`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),requiredColumn(`state_changed_at_ms`,`bigint`),nullableColumn(`terminal_reason`,`text`),nullableColumn(`terminal_at_ms`,`bigint`),nullableColumn(`confirmed_loss_recovery_json`,`text`)],pk:[`session_id`],unique:[],foreignKeys:[],indexes:4,checks:12},{name:`worker_session_tool_operations`,columns:[requiredColumn(`source_session_id`,`text`),requiredColumn(`source_claim_id`,`text`),requiredColumn(`tool_call_id`,`text`),requiredColumn(`tool_name`,`text`),requiredColumn(`request_digest`,`text`),requiredColumn(`operation_seed`,`text`),requiredColumn(`status`,`text`),nullableColumn(`child_session_key`,`text`),nullableColumn(`result_json`,`text`),requiredColumn(`gateway_instance_id`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`source_session_id`,`source_claim_id`,`tool_call_id`],unique:[],foreignKeys:[{columns:[`source_session_id`],target:`worker_session_placements`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`worker_transcript_commit_heads`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`run_epoch`,`bigint`),requiredColumn(`environment_id`,`text`),requiredColumn(`next_seq`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`session_id`,`run_epoch`],unique:[],foreignKeys:[],indexes:1,checks:3},{name:`worker_transcript_commits`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`run_epoch`,`bigint`),requiredColumn(`seq`,`bigint`),requiredColumn(`request_hash`,`text`),requiredColumn(`state`,`text`),nullableColumn(`result_json`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`session_id`,`run_epoch`,`seq`],unique:[],foreignKeys:[{columns:[`session_id`,`run_epoch`],target:`worker_transcript_commit_heads`,targetColumns:[`session_id`,`run_epoch`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:6},{name:`worker_turn_tool_authorities`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`environment_id`,`text`),requiredColumn(`owner_epoch`,`bigint`),requiredColumn(`placement_generation`,`bigint`),requiredColumn(`claim_id`,`text`),requiredColumn(`run_id`,`text`),requiredColumn(`tool_names_json`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`session_id`],unique:[],foreignKeys:[{columns:[`session_id`],target:`worker_session_placements`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`worker_workspace_pending_results`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`environment_id`,`text`),requiredColumn(`owner_epoch`,`bigint`),requiredColumn(`placement_generation`,`bigint`),requiredColumn(`claim_id`,`text`),requiredColumn(`run_id`,`text`),requiredColumn(`gateway_instance_id`,`text`),nullableColumn(`recovery_requested_at_ms`,`bigint`),nullableColumn(`workspace_accepted_at_ms`,`bigint`),nullableColumn(`staged_result_ref`,`text`),nullableColumn(`repository_workspace_id`,`text`),requiredColumn(`created_at_ms`,`bigint`),nullableColumn(`repository_disk_authority_json`,`text`)],pk:[`session_id`],unique:[],foreignKeys:[{columns:[`session_id`],target:`worker_session_placements`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`worker_workspace_reconciliations`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`environment_id`,`text`),requiredColumn(`owner_epoch`,`bigint`),requiredColumn(`placement_generation`,`bigint`),requiredColumn(`base_manifest_ref`,`text`),requiredColumn(`current_manifest_ref`,`text`),requiredColumn(`plan_json`,`text`),requiredColumn(`base_pack`,`bytea`),requiredColumn(`created_at_ms`,`bigint`)],pk:[`session_id`],unique:[],foreignKeys:[{columns:[`session_id`],target:`worker_session_placements`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:3},{name:`workspace_generated_bootstrap_hashes`,columns:[requiredColumn(`workspace_key`,`text`),requiredColumn(`filename`,`text`),requiredColumn(`sha256`,`text`)],pk:[`workspace_key`,`filename`],unique:[],foreignKeys:[{columns:[`workspace_key`],target:`workspace_setup_state`,targetColumns:[`workspace_key`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`workspace_path_aliases`,columns:[requiredColumn(`alias_key`,`text`),requiredColumn(`alias_path`,`text`),requiredColumn(`workspace_key`,`text`),requiredColumn(`workspace_path`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`alias_key`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`workspace_setup_state`,columns:[requiredColumn(`workspace_key`,`text`),nullableColumn(`workspace_path`,`text`),nullableColumn(`version`,`bigint`),nullableColumn(`bootstrap_seeded_at`,`text`),nullableColumn(`setup_completed_at`,`text`),nullableColumn(`updated_at`,`bigint`),nullableColumn(`attested_at_ms`,`bigint`),nullableColumn(`attestation_updated_at_ms`,`bigint`),nullableColumn(`bootstrap_deferred`,`bigint`)],pk:[`workspace_key`],unique:[],foreignKeys:[],indexes:2,checks:1},{name:`worktree_provisioned_file_chunks`,columns:[requiredColumn(`worktree_id`,`text`),requiredColumn(`path`,`text`),requiredColumn(`chunk_index`,`bigint`),requiredColumn(`data`,`bytea`)],pk:[`worktree_id`,`path`,`chunk_index`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`worktree_templates`,columns:[requiredColumn(`cache_key`,`text`),requiredColumn(`id`,`text`),requiredColumn(`repo_root`,`text`),requiredColumn(`common_dir`,`text`),requiredColumn(`worktree_root`,`text`),requiredColumn(`path`,`text`),requiredColumn(`backend`,`text`),requiredColumn(`source_commit`,`text`),requiredColumn(`content_key`,`text`),requiredColumn(`status`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`last_used_at`,`bigint`)],pk:[`cache_key`],unique:[[`id`]],foreignKeys:[],indexes:2,checks:1},{name:`worktrees`,columns:[requiredColumn(`id`,`text`),requiredColumn(`repo_fingerprint`,`text`),requiredColumn(`repo_root`,`text`),requiredColumn(`path`,`text`),requiredColumn(`branch`,`text`),requiredColumn(`base_ref`,`text`),requiredColumn(`owner_kind`,`text`),nullableColumn(`owner_id`,`text`),nullableColumn(`snapshot_ref`,`text`),nullableColumn(`provisioned_paths_json`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`last_active_at`,`bigint`),nullableColumn(`removed_at`,`bigint`),nullableColumn(`run_end_cleanup_json`,`text`),nullableColumn(`gc_protection_json`,`text`)],pk:[`id`],unique:[],foreignKeys:[],indexes:3,checks:1}]);return Object.defineProperty(this,"expectedCatalog",{value:e,enumerable:!0,configurable:!0,writable:!0}),e}}})))()}function isStatePostgres(){return stateEngineInput()!==void 0}function assertStateFileSnapshotAllowed(){stateEngineInput()&&le(`postgres`,`file-snapshot`)}function inspectStateSqlite(e){let t=ue(e)??pe(e);return{hasEngineAnchor:t.tables.has(`openclaw_engine_anchor`),hasExistingData:[...t.tables,...t.views,...t.triggers.keys()].some(e=>e!==`openclaw_engine_anchor`&&!e.startsWith(`sqlite_`))}}function admitStatePostgres(e,t){if(!t&&Re(e)?.startupReady)return;let n=withPostgresSchemaAdmissionRetry(e,()=>{let t=b(e);if(!t)throw new z(`Missing PostgreSQL state admission. ${J}`);return t}),r=new Set(n.catalog.filter(e=>e.kind===`table`).map(e=>e.table)),i=new Set(q.fragments.flatMap(e=>e.tables.some(e=>r.has(e))?[]:e.tables));if(n.version===42&&oe(n.catalog.filter(e=>!e.kind.endsWith(`Definition`)&&e.table!==`openclaw_schema_meta`),q.expectedCatalog.filter(e=>!i.has(e.table)),{allowAdditive:!0}),t){let t=Date.now();e.prepare(`INSERT INTO schema_meta
        (meta_key, role, schema_version, agent_id, app_version, created_at, updated_at)
        VALUES ('primary', 'global', ?, NULL, ?, ?, ?)`).run(42,N,t,t),writeStateSchemaContentVersion(e)}let a=e.prepare(`SELECT schema_version, role, agent_id FROM schema_meta WHERE meta_key = 'primary'`).get(),o=e.prepare(`SELECT value_json FROM config_machine_state WHERE state_key = 'state.schema.contentVersion'`).get(),s;try{let e=o?.value_json;if(e!=null&&typeof e!=`string`)throw Error(`Invalid PostgreSQL state content marker`);s=Le(e)}catch{throw Error(`PostgreSQL state metadata mismatch. ${J}`)}if(a?.schema_version!==n.version||a.role!==`global`||a.agent_id!==null||s>n.version)throw Error(`PostgreSQL state metadata mismatch. ${J}`);V(e,{userVersion:n.version,contentVersion:n.version,minReader:n.minReader}),Ie(e,!0)}function statePostgresVersionSql(e){return`UPDATE schema_meta
        SET schema_version = ${e},
          app_version = '${N.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';
        INSERT INTO config_machine_state (state_key, value_json, updated_at_ms)
        VALUES ('state.schema.contentVersion', '${e}',
          CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint))
        ON CONFLICT (state_key) DO UPDATE
          SET value_json = EXCLUDED.value_json, updated_at_ms = EXCLUDED.updated_at_ms;`}function createStatePostgresMigrations(){let e={postgres:Y.postgres,postgresFragments:Y.postgresFragments},t={...e,postgres:it(e.postgres)},n={...t,postgres:at(t.postgres)},r=tt(n.postgres),i=$e(r),a={...e,postgres:r,postgresWithoutOptionalColumn:{table:`workspace_setup_state`,column:`bootstrap_deferred`,sql:i}},o={...e,postgres:st(i)},s={postgres:U(o.postgres),postgresFragments:o.postgresFragments.map(e=>({...e,sql:U(e.sql)}))},c={postgres:ot(s.postgres),postgresFragments:s.postgresFragments},l={postgres:G(c.postgres),postgresFragments:c.postgresFragments.map(e=>({...e,tables:e.tables.map(We),sql:G(e.sql)}))},u={postgres:W(l.postgres),postgresFragments:l.postgresFragments.map(e=>({...e,tables:e.tables.filter(e=>!H.some(t=>t===e)),sql:W(e.sql)}))},d={postgres:I(u.postgres,`schema-nullability`),postgresFragments:u.postgresFragments.map(e=>({...e,sql:I(e.sql,`schema-nullability`)}))},f={postgres:I(d.postgres),postgresFragments:d.postgresFragments.map(e=>({...e,sql:I(e.sql)}))},p={postgres:ct(f.postgres),postgresFragments:f.postgresFragments.map(e=>({...e,tables:e.tables.filter(e=>e!==`local_workspace_manifest_nodes`),sql:ct(e.sql)}))},m={...p,postgres:`${p.postgres}\n${q.clientCredentialSource.sql}`},h={postgres:nt(m.postgres),postgresFragments:m.postgresFragments.map(e=>({...e,sql:nt(e.sql)}))},g={...h,postgres:h.postgres.replace(/CREATE INDEX "idx_state_leases_owner"[^;]*;/u,q.preWriteIndexesV27Sql.state_leases)+q.preWriteIndexesV27Sql.skill_usage+q.preWriteIndexesV27Sql.acp_replay_events,postgresFragments:h.postgresFragments};return[{version:25,sql:q.operatorRecoveryV25Sql,fromSchema:g,schema:g},{version:26,fromSchema:g,schema:g,sql:statePostgresVersionSql(26)},{version:27,fromSchema:g,schema:h,sql:`${q.writeIndexesV27Sql}
        ${statePostgresVersionSql(27)}`},{version:28,fromSchema:h,schema:m,sql:`ALTER TABLE IF EXISTS github_publication_requests ADD COLUMN draft bigint;
        ALTER TABLE IF EXISTS github_personal_publication_requests ADD COLUMN draft bigint;
        ALTER TABLE IF EXISTS github_repository_publication_requests ADD COLUMN draft bigint;
        ${statePostgresVersionSql(28)}`},{version:29,fromSchema:m,schema:p,sql:q.clientCredentialV29Sql},{version:30,fromSchema:p,schema:p,sql:statePostgresVersionSql(30)},{version:31,fromSchema:p,schema:f,sql:`DO $workspace$
        DECLARE baseline_constraint text;
        BEGIN
          IF to_regclass('local_workspace_projections') IS NOT NULL THEN
            SELECT conname INTO STRICT baseline_constraint FROM pg_constraint
              WHERE conrelid = 'local_workspace_projections'::regclass AND contype = 'c'
                AND pg_get_constraintdef(oid) LIKE '%baseline_json%baseline_ref%';
            EXECUTE format('ALTER TABLE local_workspace_projections DROP CONSTRAINT %I', baseline_constraint);
            ALTER TABLE local_workspace_projections
              ADD COLUMN checkpoint_json text COLLATE "C",
              ADD CHECK (baseline_json IS NULL OR baseline_ref IS NOT NULL);
            CREATE TABLE local_workspace_manifest_nodes (
              worktree_id text COLLATE "C" NOT NULL,
              path text COLLATE "C" NOT NULL,
              node_json text COLLATE "C" NOT NULL,
              PRIMARY KEY (worktree_id, path),
              FOREIGN KEY (worktree_id) REFERENCES local_workspace_projections(worktree_id)
                ON DELETE CASCADE
            );
          END IF;
        END $workspace$;
        ${statePostgresVersionSql(31)}`},{version:32,fromSchema:f,schema:d,sql:`${F([d.postgres,...d.postgresFragments.map(e=>e.sql)].join(`
`))}
        ${statePostgresVersionSql(32)}`},{version:33,fromSchema:d,schema:u,sql:`${F([u.postgres,...u.postgresFragments.map(e=>e.sql)].join(`
`),`schema-nullability`)}
        ${statePostgresVersionSql(33)}`},{version:34,fromSchema:u,schema:u,sql:statePostgresVersionSql(34)},{version:35,fromSchema:u,schema:l,sql:`${q.workspaceCasV35Sql}\n${statePostgresVersionSql(35)}`},{version:36,fromSchema:l,schema:c,sql:`${Ge}\n${statePostgresVersionSql(36)}`},{version:37,fromSchema:c,schema:s,sql:`ALTER TABLE worker_environments ADD COLUMN resource_receipt_json text COLLATE "C";
        ${statePostgresVersionSql(37)}`},{version:38,fromSchema:s,schema:o,sql:`ALTER TABLE IF EXISTS session_repository_workspaces ADD COLUMN disk_authority_json text COLLATE "C";
        ALTER TABLE worker_workspace_pending_results ADD COLUMN repository_disk_authority_json text COLLATE "C";
        ${statePostgresVersionSql(38)}`},{version:39,fromSchema:o,schema:a,sql:`ALTER TABLE worker_environments ADD COLUMN retention_json text COLLATE "C";
        ${statePostgresVersionSql(39)}`},{version:40,fromSchema:a,schema:n,sql:`ALTER TABLE workspace_setup_state ADD COLUMN IF NOT EXISTS bootstrap_deferred bigint;
        ALTER TABLE worker_environments ADD COLUMN provision_source_json text COLLATE "C";
        UPDATE worker_environments
        SET provision_source_json = '{"kind":"unavailable"}'
        WHERE (state IN ('requested', 'provisioning') AND lease_id IS NULL
          OR state = 'bootstrapping' AND owner_epoch = 0)
          AND provision_source_json IS NULL;
        ${statePostgresVersionSql(40)}`},{version:41,fromSchema:n,schema:t,sql:`ALTER TABLE operator_approvals ADD COLUMN requested_by_profile_id text COLLATE "C";
        ${statePostgresVersionSql(41)}`},{version:42,fromSchema:t,schema:e,sql:`ALTER TABLE worker_session_placements ADD COLUMN confirmed_loss_recovery_json text COLLATE "C";
        ${statePostgresVersionSql(42)}`}]}function ensureStatePostgresFragment(e,t){let n=b(e);if(!n)throw new z(`Missing PostgreSQL state admission. ${J}`);let i=q.fragments.find(e=>e.tables.includes(t));if(!i){if(q.expectedCatalog.some(e=>e.kind===`table`&&e.table===t)&&n.catalog.some(e=>e.kind===`table`&&e.table===t))return;throw Error(`No PostgreSQL state fragment owns ${t}`)}let o=i.tables.filter(e=>n.version>=35||!H.some(t=>t===e));if(o.every(e=>n.catalog.some(t=>t.kind===`table`&&t.table===e)))return;for(let t of i.dependencies){let n=q.fragments.find(e=>e.id===t);if(!n)throw Error(`Unknown state fragment dependency ${t}`);ensureStatePostgresFragment(e,n.tables[0])}if(!he(e,{commit:()=>r(e),invalidate:()=>r(e)}))throw Error(`PostgreSQL state fragments require the owner's transaction`);let s=e.prepare(`SELECT 1 AS present FROM pg_catalog.pg_class
    WHERE relnamespace = ?::regnamespace AND relname IN (${o.map(()=>`?`).join(`, `)})
    LIMIT 1`).get(n.namespace,...o),c=re(e);if(!c)throw new z(`Missing PostgreSQL state admission. ${J}`);if(a(e),s){v({db:e,namespace:n.namespace,storeId:n.storeId,store:n.store,version:n.version,schema:c,preserveSchemaSeal:!0}),admitStatePostgres(e,!1);return}let l=n.version<38?U(i.sql):i.sql,u=n.version<36?G(l):l,d=n.version<35?W(u):u;e.exec(n.version<33?I(d,n.version<32?`sqlite`:`schema-nullability`):d),v({db:e,namespace:n.namespace,storeId:n.storeId,store:n.store,version:n.version,schema:Y,recordSchema:!0}),admitStatePostgres(e,!1)}function openExistingStatePostgresConnection(e,t){if(stateEngineInput())return openExistingStatePostgresConnectionFromAnchor(we(e,{existingOnly:!0,expectedIdentity:t}),e)}function openExistingStatePostgresConnectionFromAnchor(e,t){let n;try{let r=stateEngineInput();if(!r)throw Error(`PostgreSQL state inspection requires the configured state connection.`);ze(e,t);let i=ye({anchor:e,schema:Y,input:r,inspectSqlite:()=>inspectStateSqlite(e),prepareAnchor:()=>{},openSqlite:()=>{},existingOnly:!0,reusePostgresConnection:!0,existingVersion:!0,admitPostgres:admitStatePostgres,closeOnFailure:(e,t)=>{throw n=e,t}});if(!S(i))throw Error(`Expected PostgreSQL state connection`);return n=i,{database:{db:n,path:t},close(){return te(C.closeUnpublishedOpenClawStateDatabaseHandle({db:i,path:t}),`PostgreSQL state connection cleanup failed.`),!i.isOpen&&!e.isOpen}}}catch(r){let i=C.closeUnpublishedOpenClawStateDatabaseHandle({db:n??e,path:t});throw i.length?ee([r,...i],`PostgreSQL state connection acquisition and cleanup failed.`,r):r}}var J,Y;function init_openclaw_state_db_engine(){return(init_openclaw_state_db_engine=e((()=>{be(),_(),y(),Fe(),ie(),x(),o(),ne(),ge(),se(),fe(),Me(),R(),Ee(),de(),me(),init_openclaw_state_db_engine_input(),Te(),qe(),Ue(),Ke(),He(),Ve(),Xe(),Je(),Qe(),Ze(),Ye(),L(),init_openclaw_state_postgres_admission(),init_openclaw_state_schema_publication(),init_runtime(),J=`Use the matching OpenClaw version or restore the matching PostgreSQL schema and anchor.`,Y={id:`state`,version:42,sqlite:``,get postgres(){let e=q.eagerSql;return Object.defineProperty(this,"postgres",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get postgresFragments(){let e=q.fragments.map(e=>{let{activation:t}=e;if(t!==`first-use`&&t!==`version-additive`)throw Error(`Unknown PostgreSQL state fragment activation: ${t}`);return{id:e.id,tables:e.tables,sql:e.sql,dependencies:e.dependencies,activation:t}});return Object.defineProperty(this,"postgresFragments",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get postgresMigrations(){let e=createStatePostgresMigrations();return Object.defineProperty(this,"postgresMigrations",{value:e,enumerable:!0,configurable:!0,writable:!0}),e}}})))()}function estimateAcpSessionRowBytes(e){return Buffer.byteLength(e.sessionId,`utf8`)+Buffer.byteLength(e.sessionKey,`utf8`)+Buffer.byteLength(e.cwd,`utf8`)+32}function estimateAcpEventRowBytes(e){return Buffer.byteLength(e.sessionId,`utf8`)+Buffer.byteLength(e.sessionKey,`utf8`)+Buffer.byteLength(e.runId??``,`utf8`)+Buffer.byteLength(e.updateJson,`utf8`)+32}function buildApprovalResolutionRef(e){return _e(`${e.approvalKind}\0${e.approvalId}`)}function isApprovalResolutionRef(e){return e.length===yt&&/^[A-Za-z0-9_-]+$/u.test(e)}var yt;function init_approval_resolution_ref(){return(init_approval_resolution_ref=e((()=>{ve(),yt=43})))()}function nonNegativeSafeInteger(e){let t=typeof e==`bigint`?Number(e):e;return typeof t==`number`&&Number.isSafeInteger(t)&&t>=0?t:void 0}function*planLegacyDeliveryQueueFailureCompaction(e,t){let n=e.prepare(`SELECT queue_name, id, status, retry_count, entry_json, updated_at, failed_at, recovery_state,
            enqueued_at, retention_id_prefix, retention_max_age_ms, retention_max_entries,
            ${X.join(`, `)}
       FROM delivery_queue_entries WHERE status IN ('pending', 'failed')`);n.setReadBigInts(!0);let r=n.all();for(let e of r){if(e.recovery_state===`settlement_pending`)continue;let n=m(String(e.entry_json)),r=n??{},i=String(e.queue_name),a=String(e.id);if(e.status===`pending`){if(r.retainOnFailure!==!0&&ht(r,a,i,!0)){let t=JSON.stringify({...r,retainOnFailure:!0});yield{kind:`retain`,params:{entryJson:t,queueName:i,id:a,previousJson:String(e.entry_json),...mt(a,t)}}}continue}let o=nonNegativeSafeInteger(e.failed_at)??nonNegativeSafeInteger(e.updated_at)??t,s=Math.max(nonNegativeSafeInteger(e.retry_count)??0,nonNegativeSafeInteger(r.retryCount)??0),c=n?ht(r,a,i,!0):`permanent`;if(!c){yield{kind:`remove`,queueName:i,id:a};continue}let l=pt({id:a,retryCount:s},o,`failed`,c),u=JSON.stringify(l),d=mt(a,u),f=l.recoveryState??null,same=(t,n)=>(typeof e[t]==`bigint`?Number(e[t]):e[t])===n;yield{kind:`compact`,params:{retryCount:s,entryJson:u,...d,failedAt:o,recoveryState:f,queueName:i,id:a},unchanged:X.every(t=>e[t]===null)&&same(`retry_count`,s)&&same(`entry_json`,u)&&same(`retention_id_prefix`,d.retention_id_prefix)&&same(`retention_max_age_ms`,d.retention_max_age_ms)&&same(`retention_max_entries`,d.retention_max_entries)&&same(`enqueued_at`,o)&&same(`failed_at`,o)&&same(`recovery_state`,f)}}}function compactLegacyDeliveryQueueFailures(e){let t=Date.now(),n=e.prepare(`UPDATE delivery_queue_entries SET entry_json = @entryJson,
      retention_id_prefix = @retention_id_prefix, retention_max_age_ms = @retention_max_age_ms,
      retention_max_entries = @retention_max_entries
      WHERE queue_name = @queueName AND id = @id AND status = 'pending' AND entry_json = @previousJson`),r=e.prepare(`DELETE FROM delivery_queue_entries WHERE queue_name = ? AND id = ? AND status = 'failed'`),i=e.prepare(`UPDATE delivery_queue_entries
        SET entry_kind = NULL, session_key = NULL, channel = NULL, target = NULL,
            account_id = NULL, retry_count = @retryCount, last_attempt_at = NULL,
            last_error = NULL, platform_send_started_at = NULL, entry_json = @entryJson,
            retention_id_prefix = @retention_id_prefix, retention_max_age_ms = @retention_max_age_ms,
            retention_max_entries = @retention_max_entries,
            enqueued_at = @failedAt, failed_at = @failedAt, recovery_state = @recoveryState
      WHERE queue_name = @queueName AND id = @id AND status = 'failed'`);for(let a of planLegacyDeliveryQueueFailureCompaction(e,t))a.kind===`retain`?n.run(a.params):a.kind===`remove`?r.run(a.queueName,a.id):i.run(a.params);_t(e,t)}var X;function init_openclaw_state_db_delivery_queue_backfill(){return(init_openclaw_state_db_delivery_queue_backfill=e((()=>{h(),ft(),dt(),gt(),O(),X=[`entry_kind`,`session_key`,`channel`,`target`,`account_id`,`last_attempt_at`,`last_error`,`platform_send_started_at`]})))()}function*operatorApprovalResolutionRefs(e){let t=e.prepare(`SELECT approval_id, kind, resolution_ref FROM operator_approvals`).all();for(let e of t){if(typeof e.approval_id!=`string`||!et(e.kind))throw Error(`operator approval row cannot be assigned a transport reference`);let t=buildApprovalResolutionRef({approvalId:e.approval_id,approvalKind:e.kind});yield{approvalId:e.approval_id,resolutionRef:t,current:e.resolution_ref}}}function hasOperatorApprovalResolutionRefConflict(e){return e.prepare(`SELECT canonical.approval_id
         FROM operator_approvals AS canonical
         JOIN operator_approvals AS referenced
           ON canonical.approval_id = referenced.resolution_ref
         WHERE canonical.approval_id <> referenced.approval_id
         LIMIT 1`).get()!==void 0}function ensureOperatorApprovalResolutionRefs(e){M(e,`operator_approvals`)&&w(e,()=>{j(e,`operator_approvals`,`resolution_ref TEXT`);let t=e.prepare(`UPDATE operator_approvals SET resolution_ref = ? WHERE approval_id = ?`);for(let n of operatorApprovalResolutionRefs(e))n.current!==n.resolutionRef&&t.run(n.resolutionRef,n.approvalId);if(hasOperatorApprovalResolutionRefConflict(e))throw Error(`operator approval ids conflict with durable transport references`);e.exec(`
      CREATE UNIQUE INDEX IF NOT EXISTS ${bt}
        ON operator_approvals(resolution_ref);
    `)})}function nullableTextValue(e,t){if(!e||!Object.hasOwn(e,t))return;let n=e[t];return typeof n==`string`||n===null?n:void 0}function*legacySubagentRetainedResultRewrites(e){let t=k(e,`subagent_runs`,`pending_final_delivery_payload_json`)?`run_id, payload_json, pending_final_delivery_payload_json`:`run_id, payload_json`,r=e.prepare(`SELECT ${t} FROM subagent_runs ORDER BY run_id LIMIT 1`),i=e.prepare(`SELECT ${t} FROM subagent_runs WHERE run_id > ? ORDER BY run_id LIMIT 1`),a=r.get();for(;a;){let e=a.run_id,t=m(a.payload_json)??null,r=t?n(t.parentCompletion):null,o=r?.completionTarget===`parent`?r:t,s=o?n(o.completion):null;if(o&&s){let r=n(o.delivery),i=r?n(r.payload):null,c=a.pending_final_delivery_payload_json?m(a.pending_final_delivery_payload_json)??null:null;if(i&&(Object.hasOwn(i,`frozenResultText`)||Object.hasOwn(i,`fallbackFrozenResultText`))||c&&(Object.hasOwn(c,`frozenResultText`)||Object.hasOwn(c,`fallbackFrozenResultText`))){let n=nullableTextValue(i,`frozenResultText`)??nullableTextValue(c,`frozenResultText`),r=nullableTextValue(i,`fallbackFrozenResultText`)??nullableTextValue(c,`fallbackFrozenResultText`);nullableTextValue(s,`resultText`)==null&&n!==void 0&&(s.resultText=n),nullableTextValue(s,`fallbackResultText`)==null&&r!==void 0&&(s.fallbackResultText=r),delete i?.frozenResultText,delete i?.fallbackFrozenResultText,yield{runId:e,payloadJson:JSON.stringify(t),current:a.payload_json}}}a=i.get(e)}}function repairLegacySubagentRetainedResults(e){if(!M(e,`subagent_runs`))return;let repair=()=>{let t=e.prepare(`UPDATE subagent_runs
          SET payload_json = ?
        WHERE run_id = ?`);for(let n of legacySubagentRetainedResultRewrites(e))t.run(n.payloadJson,n.runId)};e.isTransaction?repair():w(e,repair)}function repairLegacySubagentExecutionPayloads(e){M(e,`subagent_runs`)&&e.exec(`
    UPDATE subagent_runs
    SET payload_json = json_remove(
      CASE
        WHEN json_extract(payload_json, '$.pauseReason') = 'sessions_yield'
          AND json_extract(payload_json, '$.execution.status') <> 'terminal'
          AND json_type(payload_json, '$.endedAt') IN ('integer', 'real')
        THEN json_remove(json_set(
          payload_json,
          '$.execution.status', 'terminal',
          '$.execution.endedAt', json_extract(payload_json, '$.endedAt')
        ), '$.execution.outcome')
        WHEN (json_type(payload_json, '$.killReconciliation') = 'object'
          OR json_extract(payload_json, '$.endedReason') = 'subagent-killed')
          AND json_extract(payload_json, '$.execution.status') <> 'terminal'
          AND json_type(payload_json, '$.endedAt') IN ('integer', 'real')
          AND json_type(payload_json, '$.outcome') = 'object'
        THEN json_set(
          payload_json,
          '$.execution.status', 'terminal',
          '$.execution.endedAt', json_extract(payload_json, '$.endedAt'),
          '$.execution.outcome', json_extract(payload_json, '$.outcome')
        )
        ELSE payload_json
      END,
      '$.startedAt', '$.endedAt', '$.outcome'
    )
    ${Z};
  `)}function backfillAcpReplayEstimatedBytes(e,t=!1){if(!M(e,`acp_replay_events`)||!k(e,`acp_replay_events`,`estimated_bytes`))return;let n=Q,r=M(e,`config_machine_state`)?D(e):void 0;if(!t&&r&&Oe(e,r.selectFrom(`config_machine_state`).select(`state_key`).where(`state_key`,`=`,n)))return;let i=D(e),a=e.prepare(`UPDATE acp_replay_events SET estimated_bytes = ? WHERE session_id = ? AND seq = ?`);for(let t of T(e,i.selectFrom(`acp_replay_events`).select([`session_id`,`seq`,`session_key`,`run_id`,`update_json`,`estimated_bytes`]))){let e=estimateAcpEventRowBytes({sessionId:t.session_id,sessionKey:t.session_key,runId:t.run_id,updateJson:t.update_json});P(t.estimated_bytes)!==e&&a.run(e,t.session_id,t.seq)}let o=e.prepare(`UPDATE acp_replay_sessions SET estimated_bytes = ? WHERE session_id = ?`);for(let t of T(e,i.selectFrom(`acp_replay_sessions as s`).select([`s.session_id`,`s.session_key`,`s.cwd`,`s.estimated_bytes`]).select(e=>e.fn.coalesce(e.selectFrom(`acp_replay_events as e`).select(e=>e.fn.sum(`e.estimated_bytes`).as(`total`)).whereRef(`e.session_id`,`=`,`s.session_id`),e.val(0)).as(`event_bytes`)))){let e=estimateAcpSessionRowBytes({sessionId:t.session_id,sessionKey:t.session_key,cwd:t.cwd})+P(t.event_bytes);P(t.estimated_bytes)!==e&&o.run(e,t.session_id)}r&&E(e,r.insertInto(`config_machine_state`).values({state_key:n,value_json:`true`,updated_at_ms:Date.now()}).onConflict(e=>e.column(`state_key`).doNothing()))}function backfillCronRunLogEntryJson(e){if(!M(e,`cron_run_logs`)||!k(e,`cron_run_logs`,`entry_json`))return;let t=e.prepare(`SELECT store_key, job_id, seq, ts
         FROM cron_run_logs
        WHERE entry_json = '{}'`).all();if(t.length===0)return;let n=e.prepare(`UPDATE cron_run_logs
        SET entry_json = ?
      WHERE store_key = ? AND job_id = ? AND seq = ?`);for(let e of t)n.run(JSON.stringify({ts:P(e.ts),jobId:e.job_id,action:`finished`}),e.store_key,e.job_id,e.seq)}function textField(e,t){let n=e?.[t];return typeof n==`string`&&n.trim()?n:null}function*cronJobProjectionRewrites(e){let t=e.prepare(`SELECT store_key, job_id, job_json, updated_at, name, enabled, agent_id, payload_kind,
              runtime_updated_at_ms
         FROM cron_jobs
        WHERE payload_kind = 'message'
           OR name = ''`).all();for(let e of t){let t=m(e.job_json)??null;if(!t)continue;let r=n(t.schedule),i=n(t.payload),a=textField(r,`kind`),o=textField(i,`kind`),s=a===`at`&&textField(r,`at`),c=a===`every`&&p(r?.everyMs)!=null,l=a===`cron`&&textField(r,`expr`),u=o===`systemEvent`&&textField(i,`text`),d=o===`agentTurn`&&textField(i,`message`);if(!r||!i||!o||!s&&!c&&!l||!u&&!d)continue;let f={name:textField(t,`name`)??e.job_id,enabled:t.enabled===!1?0:1,agentId:textField(t,`agentId`),payloadKind:o,runtimeUpdatedAtMs:p(t.updatedAtMs)??(P(e.updated_at)||0)},h=e.name===f.name&&Number(e.enabled)===f.enabled&&e.agent_id===f.agentId&&e.payload_kind===f.payloadKind&&Number(e.runtime_updated_at_ms)===f.runtimeUpdatedAtMs;yield{storeKey:e.store_key,jobId:e.job_id,projection:f,unchanged:h}}}function canBackfillCronJobs(e){return M(e,`cron_jobs`)&&k(e,`cron_jobs`,`job_json`)&&k(e,`cron_jobs`,`payload_kind`)}function backfillCronJobsFromJobJson(e){if(!canBackfillCronJobs(e))return;let t=e.prepare(`UPDATE cron_jobs
        SET name = ?,
            enabled = ?,
            agent_id = ?,
            payload_kind = ?,
            runtime_updated_at_ms = ?
      WHERE store_key = ?
        AND job_id = ?`);for(let{storeKey:n,jobId:r,projection:i}of cronJobProjectionRewrites(e))t.run(i.name,i.enabled,i.agentId,i.payloadKind,i.runtimeUpdatedAtMs,n,r)}function*deliveryQueueProjectionRewrites(e){let t=e.prepare(`SELECT queue_name, id, entry_json, retry_count,
              ${$.map(([e])=>e).join(`, `)}
         FROM delivery_queue_entries
        WHERE status = 'pending'
          AND (retry_count = 0
            OR last_attempt_at IS NULL
            OR last_error IS NULL
            OR recovery_state IS NULL
            OR platform_send_started_at IS NULL
            OR entry_kind IS NULL
            OR session_key IS NULL
            OR channel IS NULL
            OR target IS NULL
            OR account_id IS NULL)`).all();for(let e of t){let t=m(e.entry_json)??null;if(!t)continue;let r=n(t.session),i=n(t.route),a=n(t.deliveryContext),o={entryKind:textField(t,`kind`),sessionKey:textField(t,`sessionKey`)??textField(r,`key`),channel:textField(t,`channel`)??textField(i,`channel`)??textField(a,`channel`),target:textField(t,`to`)??textField(i,`to`)??textField(a,`to`),accountId:textField(t,`accountId`)??textField(i,`accountId`)??textField(a,`accountId`),retryCount:g(t.retryCount,{min:0})??0,lastAttemptAt:g(t.lastAttemptAt,{min:0})??null,lastError:textField(t,`lastError`),recoveryState:textField(t,`recoveryState`),platformSendStartedAt:g(t.platformSendStartedAt,{min:0})??null},s=Number(e.retry_count)===o.retryCount&&$.every(([t,n])=>{let r=o[n];return r===null||(typeof e[t]==`bigint`?Number(e[t]):e[t])===r});yield{queueName:e.queue_name,id:e.id,projection:o,unchanged:s}}}function canBackfillDeliveryQueue(e){return M(e,`delivery_queue_entries`)&&k(e,`delivery_queue_entries`,`entry_json`)&&k(e,`delivery_queue_entries`,`retry_count`)}function backfillDeliveryQueueEntriesFromEntryJson(e){if(!canBackfillDeliveryQueue(e))return;compactLegacyDeliveryQueueFailures(e);let t=e.prepare(`UPDATE delivery_queue_entries
        SET entry_kind = COALESCE(?, entry_kind),
            session_key = COALESCE(?, session_key),
            channel = COALESCE(?, channel),
            target = COALESCE(?, target),
            account_id = COALESCE(?, account_id),
            retry_count = ?,
            last_attempt_at = COALESCE(?, last_attempt_at),
            last_error = COALESCE(?, last_error),
            recovery_state = COALESCE(?, recovery_state),
            platform_send_started_at = COALESCE(?, platform_send_started_at)
      WHERE queue_name = ?
        AND id = ?`);for(let{queueName:n,id:r,projection:i}of deliveryQueueProjectionRewrites(e))t.run(i.entryKind,i.sessionKey,i.channel,i.target,i.accountId,i.retryCount,i.lastAttemptAt,i.lastError,i.recoveryState,i.platformSendStartedAt,n,r)}var bt,Z,Q,$;function init_openclaw_state_db_legacy_backfills(){return(init_openclaw_state_db_legacy_backfills=e((()=>{h(),f(),init_approval_resolution_ref(),O(),Ne(),Pe(),De(),init_openclaw_state_db_delivery_queue_backfill(),rt(),A(),bt=`idx_operator_approvals_resolution_ref`,Z=`
    WHERE json_valid(payload_json)
      AND (json_type(payload_json, '$.startedAt') IS NOT NULL
        OR json_type(payload_json, '$.endedAt') IS NOT NULL
        OR json_type(payload_json, '$.outcome') IS NOT NULL)`,Q=`state.repair.acpReplayUtf8Accounting`,$=[[`entry_kind`,`entryKind`],[`session_key`,`sessionKey`],[`channel`,`channel`],[`target`,`target`],[`account_id`,`accountId`],[`last_attempt_at`,`lastAttemptAt`],[`last_error`,`lastError`],[`recovery_state`,`recoveryState`],[`platform_send_started_at`,`platformSendStartedAt`]]})))()}export{resolveStateSchemaVersionToPublish as C,stateEngineInput as D,init_openclaw_state_db_engine_input as E,readStateSchemaPublicationBlocker as S,withPostgresSchemaAdmissionRetry as T,isStatePostgres as _,ensureOperatorApprovalResolutionRefs as a,advanceStateSchemaContentVersion as b,repairLegacySubagentRetainedResults as c,isApprovalResolutionRef as d,admitStatePostgres as f,inspectStateSqlite as g,init_openclaw_state_db_engine as h,backfillDeliveryQueueEntriesFromEntryJson as i,buildApprovalResolutionRef as l,ensureStatePostgresFragment as m,backfillCronJobsFromJobJson as n,init_openclaw_state_db_legacy_backfills as o,assertStateFileSnapshotAllowed as p,backfillCronRunLogEntryJson as r,repairLegacySubagentExecutionPayloads as s,backfillAcpReplayEstimatedBytes as t,init_approval_resolution_ref as u,openExistingStatePostgresConnection as v,init_openclaw_state_postgres_admission as w,init_openclaw_state_schema_publication as x,Y as y};