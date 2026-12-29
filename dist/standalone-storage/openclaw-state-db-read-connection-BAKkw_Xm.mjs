import{n as e}from"./rolldown-runtime-C7TU3oOp.mjs";import{t}from"./promise-like-3qqJObCs.mjs";import{C as n,E as r,N as i,S as a,T as o,u as s,w as c}from"./pool-B_PWTDlr.mjs";import{A as l,Et as u,M as d,Nt as f,O as p,St as m,Y as h,b as g,ct as ee,et as _,g as te,j as ne,jt as re,lt as ie,m as ae,ot as oe,p as se,rt as v,s as y,u as ce,vt as le,x as ue,yt as de}from"./sqlite-database-admission-CtGbrSCM.mjs";import{S as fe,b as pe,h as me,m as he,y as ge}from"./skill-library-error-C8WLGmr4.mjs";import{$ as _e,At as ve,B as ye,Et as be,Ft as xe,Hn as Se,It as Ce,Lt as b,Ot as we,Rt as Te,Sr as Ee,br as De,cr as Oe,er as ke,jt as Ae,kt as je,qt as Me,sr as Ne,xr as Pe,zn as Fe}from"./windows-appcontainer-spawn-BcSCtcRx.mjs";import{_ as Ie,a as Le,c as Re,d as x,h as S,l as C,n as ze,o as Be,p as Ve,u as He}from"./schemas-CDQTdADB.mjs";import{c as Ue,s as We,t as Ge,u as w}from"./sqlite-post-commit-CVAsNjFi.mjs";import{$ as Ke,Gt as qe,H as Je,Ht as T,I as Ye,Kt as Xe,M as E,Mt as Ze,Nt as Qe,O as $e,Pt as et,Q as tt,S as nt,Ut as rt,W as it,X as at,Z as D,_ as ot,at as st,c as ct,it as lt,o as ut,q as dt,sn as ft,u as pt,v as mt}from"./adapters-vIr2OdjO.mjs";import{E as ht,I as gt,J as _t,K as vt,L as yt,N as bt,Q as xt,R as St,W as Ct,X as wt,Y as Tt,Z as Et,a as Dt,f as Ot,l as kt,m as At,q as jt,s as Mt,z as Nt}from"./openclaw-agent-db-contract-CotM7Qff.mjs";import{$ as Pt,B as Ft,C as O,Ct as It,D as Lt,Dt as Rt,E as k,Et as A,G as zt,I as j,L as Bt,M as Vt,Mt as Ht,N as Ut,O as M,Ot as Wt,Q as Gt,R as Kt,S as qt,T as N,Tt as P,U as Jt,V as Yt,W as Xt,Z as Zt,_ as Qt,a as $t,bt as en,d as tn,et as nn,f as rn,g as an,h as on,i as sn,l as cn,nt as ln,p as un,q as dn,r as fn,t as pn,u as mn,ut as hn,w as gn,wt as F,yt as _n}from"./sqlite-transaction-gwcMMAIB.mjs";import{U as vn,Z as yn,c as bn,f as xn,q as Sn,t as Cn,u as wn}from"./gateway-state-owner-errors-aPeZ4aTX.mjs";import{y as Tn}from"./diagnostic-events-K4EyV9kr.mjs";import{S as En,_ as Dn,a as On,c as kn,i as An,k as jn,o as Mn,p as Nn,r as Pn,s as Fn,t as In,u as Ln,v as Rn,x as zn,y as Bn}from"./openclaw-state-db-handle-CVcDE7as.mjs";import{i as I,t as Vn}from"./global-singleton-DIJgobpU.mjs";import{t as Hn}from"./cleanup-budget-4kNMohY0.mjs";import{t as Un}from"./subsystem-DAsepMwX.mjs";import{i as Wn}from"./worker-task-pool-BjxP906H.mjs";import{n as Gn}from"./config-env-vars-BLPsIQGz.mjs";import{a as L,t as R}from"./record-coerce-D-MRJs-O.mjs";import{t as Kn}from"./errno-CsW5NI8i.mjs";import{n as z}from"./boundary-path-CosAt9gL.mjs";import{t as B}from"./openclaw-state-schema-uxzdbjbw.mjs";import{a as qn,t as Jn}from"./pid-alive-C9fCl_Vy.mjs";import{a as Yn,l as Xn,o as Zn,r as Qn}from"./src-BIAtSvW5.mjs";import{t as $n}from"./crypto-digest-1BMQKHCD.mjs";import{createHash as er}from"node:crypto";import tr,{existsSync as nr,realpathSync as rr}from"node:fs";import{hostname as ir}from"node:os";import V from"node:path";import{isDeepStrictEqual as ar}from"node:util";import{isMainThread as or}from"node:worker_threads";import{AsyncLocalStorage as sr}from"node:async_hooks";import{parse as cr}from"semver";import"json5";const lr=[[`workspace_setup_state`,`bootstrap_deferred`,`INTEGER`,!0],[`agent_deletion_journal`,`phase`,`TEXT`,!0],[`agent_database_leases`,`provenance`,`TEXT`,!0],[`user_profile_identities`,`canonical_login`,`TEXT`],[`user_profile_identities`,`authorization_id`,`TEXT`],[`user_profile_identities`,`authorization_basis_json`,`TEXT`],[`user_profile_identities`,`verified_email_json`,`TEXT`,!0],[`template_installs`,`bootstrap_content_digest`,`TEXT`],[`template_installs`,`bootstrap_source_path`,`TEXT`],[`worker_environments`,`desktop_json`,`TEXT`],[`worker_environments`,`bootstrap_install_kind`,`TEXT`],[`worker_environments`,`preparation_purpose`,`TEXT`],[`template_package_refs`,`extension_adapter_identity`,`TEXT`],[`template_package_refs`,`extension_detected_format`,`TEXT`],[`template_package_refs`,`extension_format`,`TEXT`],[`template_package_refs`,`extension_id`,`TEXT`],[`template_package_refs`,`extension_mapped_json`,`TEXT`],[`template_package_refs`,`extension_unavailable_json`,`TEXT`],[`worker_environments`,`shared_host`,`INTEGER`],[`worker_environments`,`node_setup_id`,`TEXT`],[`worker_environments`,`node_device_id`,`TEXT`],[`worker_session_placements`,`terminal_reason`,`TEXT`],[`worker_session_placements`,`terminal_at_ms`,`INTEGER`],[`worker_workspace_pending_results`,`repository_workspace_id`,`TEXT`,!0],[`worker_session_placement_moves`,`abandon_source`,`INTEGER`,!0],[`worker_session_placement_moves`,`target_machine_class`,`TEXT`,!0],[`worker_session_placement_moves`,`target_os`,`TEXT`,!0],[`worktrees`,`run_end_cleanup_json`,`TEXT`],[`worktrees`,`gc_protection_json`,`TEXT`],[`device_bootstrap_tokens`,`setup_id`,`TEXT`,!0],[`session_groups`,`cwd`,`TEXT`,!0],[`session_groups`,`worktree`,`INTEGER`,!0],[`secret_store_entries`,`allowed_hosts`,`TEXT`],[`web_push_subscriptions`,`device_id`,`TEXT`,!0],[`web_push_subscriptions`,`user_profile_id`,`TEXT`,!0],[`web_push_subscriptions`,`preferences_json`,`TEXT`,!0],[`task_runs`,`execution_owner_host`,`TEXT`,!0],[`task_runs`,`execution_owner_pid`,`INTEGER`,!0],[`task_runs`,`execution_owner_start_identity`,`INTEGER`,!0],[`session_watch_cursors`,`watcher_store_path`,`TEXT`,!0],[`subagent_runs`,`requester_store_path`,`TEXT`,!0],[`subagent_runs`,`controller_store_path`,`TEXT`,!0],[`subagent_runs`,`maintenance_protected`,`INTEGER`,!0],[`cron_jobs`,`grant_definition_revision`,`TEXT`],[`cron_jobs`,`grant_definition_generation`,`INTEGER`],[`cron_jobs`,`grant_definition_updated_at`,`INTEGER`]];function lazyColumnDefinitions(e){return lr.filter(t=>e===void 0||!!t[3]===e).map(([e,t,n])=>({columnName:t,dataType:n,tableName:e}))}const ur=lazyColumnDefinitions(),dr=lazyColumnDefinitions(!1),fr=lazyColumnDefinitions(!0),H={packageUpdatedAt:[[`template_package_refs`,`updated_at_ms INTEGER NOT NULL DEFAULT 0`]],packageIntegrity:[[`template_package_refs`,`package_integrity TEXT NOT NULL DEFAULT 'sha256:0000000000000000000000000000000000000000000000000000000000000000'`]],diagnosticSequence:[[`diagnostic_events`,`sequence INTEGER NOT NULL DEFAULT 0`]],cronRunLogs:[[`worktrees`,`provisioned_paths_json TEXT`],[`apns_registrations`,`relay_origin TEXT`],[`device_pairing_pending`,`refreshed_at_ms INTEGER`],[`device_pairing_pending`,`browser_origin TEXT`],[`device_pairing_paired`,`approved_via TEXT`],[`device_pairing_paired`,`browser_origin TEXT`],[`device_pairing_paired`,`operator_label TEXT`],[`device_pairing_paired`,`node_surface_json TEXT`],[`device_pairing_paired`,`pending_node_surface_json TEXT`],[`cron_run_logs`,`status TEXT`],[`cron_run_logs`,`error TEXT`],[`cron_run_logs`,`summary TEXT`],[`cron_run_logs`,`diagnostics_summary TEXT`],[`cron_run_logs`,`delivery_status TEXT`],[`cron_run_logs`,`delivery_error TEXT`],[`cron_run_logs`,`delivered INTEGER`],[`cron_run_logs`,`session_id TEXT`],[`cron_run_logs`,`session_key TEXT`],[`cron_run_logs`,`run_id TEXT`],[`cron_run_logs`,`run_at_ms INTEGER`],[`cron_run_logs`,`duration_ms INTEGER`],[`cron_run_logs`,`next_run_at_ms INTEGER`],[`cron_run_logs`,`model TEXT`],[`cron_run_logs`,`provider TEXT`],[`cron_run_logs`,`total_tokens INTEGER`],[`cron_run_logs`,`entry_json TEXT NOT NULL DEFAULT '{}'`],[`cron_run_logs`,`created_at INTEGER NOT NULL DEFAULT 0`]],acpReplay:[[`acp_replay_events`,`estimated_bytes INTEGER NOT NULL DEFAULT 0`],[`acp_replay_sessions`,`estimated_bytes INTEGER NOT NULL DEFAULT 0`]],cronJobs:[[`cron_jobs`,`description TEXT`],[`cron_jobs`,`declaration_key TEXT`],[`cron_jobs`,`owner_agent_id TEXT`],[`cron_jobs`,`name TEXT NOT NULL DEFAULT ''`],[`cron_jobs`,`enabled INTEGER NOT NULL DEFAULT 1`],[`cron_jobs`,`agent_id TEXT`],[`cron_jobs`,`payload_kind TEXT NOT NULL DEFAULT 'message'`],[`cron_jobs`,`state_json TEXT NOT NULL DEFAULT '{}'`],[`cron_jobs`,`runtime_updated_at_ms INTEGER`],[`cron_jobs`,`schedule_identity TEXT`],[`cron_jobs`,`sort_order INTEGER NOT NULL DEFAULT 0`]],deliveryQueue:[[`sandbox_registry_entries`,`session_key TEXT`],[`sandbox_registry_entries`,`backend_id TEXT`],[`sandbox_registry_entries`,`runtime_label TEXT`],[`sandbox_registry_entries`,`image TEXT`],[`sandbox_registry_entries`,`created_at_ms INTEGER`],[`sandbox_registry_entries`,`last_used_at_ms INTEGER`],[`sandbox_registry_entries`,`config_label_kind TEXT`],[`sandbox_registry_entries`,`config_hash TEXT`],[`sandbox_registry_entries`,`cdp_port INTEGER`],[`sandbox_registry_entries`,`no_vnc_port INTEGER`],[`delivery_queue_entries`,`entry_kind TEXT`],[`delivery_queue_entries`,`session_key TEXT`],[`delivery_queue_entries`,`channel TEXT`],[`delivery_queue_entries`,`target TEXT`],[`delivery_queue_entries`,`account_id TEXT`],[`delivery_queue_entries`,`retry_count INTEGER NOT NULL DEFAULT 0`],[`delivery_queue_entries`,`last_attempt_at INTEGER`],[`delivery_queue_entries`,`last_error TEXT`],[`delivery_queue_entries`,`recovery_state TEXT`],[`delivery_queue_entries`,`platform_send_started_at INTEGER`]],originalMediaRoot:[[`managed_outgoing_image_records`,`original_media_root TEXT NOT NULL DEFAULT ''`]],beforeTaskAttribution:[[`managed_outgoing_image_records`,`agent_id TEXT`],[`managed_outgoing_image_records`,`cleanup_pending INTEGER NOT NULL DEFAULT 0 CHECK (cleanup_pending IN (0, 1))`],[`current_conversation_bindings`,`conversation_kind TEXT NOT NULL DEFAULT 'channel'`],[`device_bootstrap_tokens`,`pending_profile_json TEXT`],[`gateway_restart_handoff`,`restart_trace_started_at INTEGER`],[`gateway_restart_handoff`,`restart_trace_last_at INTEGER`],[`gateway_restart_intent`,`reason TEXT`],[`gateway_restart_sentinel`,`delivery_channel TEXT`],[`gateway_restart_sentinel`,`delivery_to TEXT`],[`gateway_restart_sentinel`,`delivery_account_id TEXT`],[`gateway_restart_sentinel`,`message TEXT`],[`gateway_restart_sentinel`,`continuation_json TEXT`],[`gateway_restart_sentinel`,`doctor_hint TEXT`],[`gateway_restart_sentinel`,`stats_json TEXT`],[`gateway_boot_lifecycle`,`startup_reason TEXT`],[`official_external_plugin_catalog_snapshots`,`trust_mode TEXT`],[`official_external_plugin_catalog_snapshots`,`trust_key_id TEXT`],[`official_external_plugin_catalog_snapshots`,`trust_signature_count INTEGER`],[`official_external_plugin_catalog_snapshots`,`trust_threshold INTEGER`],[`official_external_plugin_catalog_snapshots`,`trust_verified_at TEXT`]],taskRequester:[[`task_runs`,`requester_agent_id TEXT`]],taskRunDetails:[[`task_runs`,`tool_use_count INTEGER`],[`task_runs`,`last_tool_name TEXT`],[`task_runs`,`detail_json TEXT`]],workerEnvironments:[[`worker_environments`,`bootstrap_bundle_hash TEXT`],[`worker_environments`,`bootstrap_openclaw_version TEXT`],[`worker_environments`,`bootstrap_protocol_features_json TEXT`],[`worker_environments`,`bootstrap_install_kind TEXT`],[`worker_environments`,`owner_epoch INTEGER NOT NULL DEFAULT 0 CHECK (owner_epoch >= 0)`],[`worker_environments`,`ssh_host_key TEXT`],[`worker_workspace_pending_results`,`staged_result_ref TEXT`],[`worker_environments`,`teardown_terminal_state TEXT CHECK (teardown_terminal_state IN ('destroyed', 'failed'))`]]};function getStateSchemaFacts(e){return w(e)?Pt(e):j(e)}const pr={name:`state.schema-version`,lifetime:`process`,schemaDependent:!0,read(e){if(typeof e==`object`&&e&&`userVersion`in e&&typeof e.userVersion==`number`&&`contentVersion`in e&&typeof e.contentVersion==`number`&&(!(`minReader`in e)||typeof e.minReader==`number`))return{userVersion:e.userVersion,contentVersion:e.contentVersion,...`minReader`in e&&typeof e.minReader==`number`?{minReader:e.minReader}:{}}}};function createStateSchemaAdmission(e,t,n){let r={name:e,lifetime:n,schemaDependent:!0,read(e){if(typeof e!=`object`||!e||!(`value`in e)||!(`admissionId`in e)||typeof e.admissionId!=`string`)return;let n=t(e.value);return n===void 0?void 0:{value:n,admissionId:e.admissionId}}};return{peek(e){let t=te(e,r),n=te(e,zt);return t?.admissionId===n?.admissionId?t?.value:void 0},get(e){if(ce(e))return;let t=y(e,r);if(!t)return;let n=getStateSchemaFacts(e);return t.admissionId===n?.admissionId?t.value:void 0},publish(e,t){!w(e)&&Kt(e)&&Ut(e);let n=getStateSchemaFacts(e);if(!n||!w(e)&&y(e,zt)?.admissionId!==n.admissionId)return;getStateSchemaVersionAdmission(e);let i={value:t,admissionId:n.admissionId};g(e,r,i)}}}const mr=createStateSchemaAdmission(`state.runtime-schema`,e=>typeof e==`object`&&e&&`startupReady`in e&&typeof e.startupReady==`boolean`?{startupReady:e.startupReady}:void 0,`process`),hr=/* @__PURE__ */ new WeakMap;function rememberConnectionVersion(e,t){let n=hr.get(e),install=t=>{t?hr.set(e,t):hr.delete(e)};We(e,{stage:()=>install(t),commit:()=>{},rollback:()=>install(n)})||install(t)}function getStateSchemaVersionAdmission(e){let t=getStateSchemaFacts(e);if(!t)return;let n=hr.get(e);if(n?.schema===t)return n.facts;if(!w(e)&&y(e,zt)?.admissionId!==t.admissionId)return;let r=y(e,pr);return r&&rememberConnectionVersion(e,{schema:t,facts:r}),r}function rememberStateSchemaVersionAdmission(e,t){let n=getStateSchemaFacts(e);if(!n||`userVersion`in n&&n.userVersion!==t.userVersion)return;rememberConnectionVersion(e,{schema:n,facts:t});let r=y(e,zt);(w(e)||r?.admissionId===n.admissionId)&&g(e,pr,t)}function publishStateSchemaVersionAdmission(e,t){g(e,pr,t);let n=getStateSchemaFacts(e);n?rememberConnectionVersion(e,{schema:n,facts:t}):rememberConnectionVersion(e)}function adoptPeerPublishedStateSchemaVersion(e,t){return t?.schema_version!==42||D(e)!==42?!1:(publishStateSchemaVersionAdmission(e,{userVersion:42,contentVersion:42}),!0)}function getStateRuntimeSchemaAdmission(e){return mr.get(e)}function publishStateRuntimeSchemaAdmission(e,t){mr.publish(e,{startupReady:t})}function readPublishedStateSchemaVersion(e){let t=getStateSchemaVersionAdmission(e);return t?t.userVersion:(w(e)&&nn(`postgres`,`repair`),D(e))}function createStateDatabaseRetainer(e,t){let admit=(e,r,i)=>{let a=n();return r===`cached-read`?a?.assertReadAdmission():a?.assertAdmission(),t.assertOpen(e,r,i),a},retain=(n,i,a=!1)=>{if(t.capture(n.path).assertCurrent(),e.cachedDatabases.get(n.path)!==n||!n.db.isOpen)throw Error(`OpenClaw state database borrow requires its current canonical handle`);let s=e.borrowers.get(n.db)??{references:/* @__PURE__ */ new Set,retiring:!1,cleanupComplete:!1};if(s.retiring)throw Error(`OpenClaw state database native owner is retiring`);a||r(n.db),e.borrowers.set(n.db,s);let isCurrent=()=>!i||o(n.db,i),c=a?void 0:{ordinary:i===void 0,isCurrent,retire:()=>{isCurrent()?t.retire(n,i===void 0):s.retiring=!1}};function createAsyncStateDatabaseRetirement(){let e={},r,i,finish=r=>{s.references.delete(e),s.releaseJoin?s.releaseJoin.resolve():r?.isCurrent()?r.retire():s.retiring=!1,s.retirement=void 0,s.asyncRetirement=void 0,i?.(),i=void 0,s.releaseJoin||t.touch(n)},run=()=>r||(s.cleanupComplete||s.references.size>+!!s.references.has(e)?Promise.resolve():s.retirement?.isCurrent()?(s.retiring=!0,s.references.add(e),i??=t.ownRetirement(n,close),r=Promise.resolve().then(async()=>{await n.walMaintenance.stop(),finish(s.retirement)}).catch(r=>{throw s.references.add(e),t.retainFailed(n),s.releaseJoin?.reject(r),s.releaseJoin=void 0,r}),r.catch(()=>{}),r):(finish(),Promise.resolve()));function close(){let e=run();return e.catch(t=>{throw r===e&&(r=void 0),t})}return{start:()=>void run(),close}}let l={};s.references.add(l);let u=!1,release=()=>{if(u||s.cleanupComplete)u=!0;else if(u=!0,s.references.delete(l),s.releaseJoin)s.references.size===0&&s.releaseJoin.resolve();else if(s.retirement&&!s.retirement.isCurrent()&&(s.retirement=void 0,s.asyncRetirement=void 0,s.retiring=!1),c?.isCurrent()&&!s.retirement?.ordinary&&(s.retirement=c),!(s.references.size>0)){if(!s.retirement)t.touch(n);else if(s.retiring=!0,s.asyncRetirement)s.asyncRetirement.start();else{try{s.retirement.retire()}catch(e){throw u=!1,t.retainFailed(n),e}s.retirement=void 0,t.touch(n)}}},d={release,async releaseAsync(){s.cleanupComplete||(s.releaseJoin?release():((c?.isCurrent()&&!s.retirement?.ordinary?c:s.retirement)?.isCurrent()&&(s.asyncRetirement??=createAsyncStateDatabaseRetirement()),release(),await s.asyncRetirement?.close()))}};return i?.own(d,`shared-references`,()=>d.releaseAsync()),d},findReadDatabase=(t,n,r)=>{let i=T({path:t}),a=e.cachedDatabases.get(i);return a?.db.isOpen?{database:a,scope:admit(i,n,r)}:{database:void 0,scope:void 0}},retainReadReference=(t,n)=>{let i=retain(t,n,!0),assertCurrent=()=>{if(e.cachedDatabases.get(t.path)!==t||!t.db.isOpen)throw Error(`Shared-state read lost its original native owner`)};return{assertCurrent,observe(){assertCurrent(),r(t.db)},release:()=>i.release()}};return{retain:e=>retain(e,admit(e.path)),retainForIndependentRead(e,t,n){let{database:r,scope:i}=findReadDatabase(e,t,n);return r?retainReadReference(r,i):void 0},borrowForRead(e,t,n){let{database:r,scope:i}=findReadDatabase(e,t,n);if(r){if(r.db.isTransaction)throw Error(`Asynchronous shared-state reads cannot run inside a native transaction`);return{database:r,...retainReadReference(r,i)}}}}}async function joinStateDatabaseBorrowersReleased(e,t){e&&!e.cleanupComplete&&(e.retiring=!0,e.references.size!==0&&(e.releaseJoin||(e.releaseJoin=Fe(),Hn()?.warn(`Waiting for ${e.references.size} active native borrower(s) before retiring OpenClaw state database: ${t}`)),await e.releaseJoin.promise))}function assertStateDatabaseBorrowersReleased(e,t){if(e?.references.size)throw Error(`OpenClaw state database still has active native borrowers (${e.references.size}): ${t}`)}function createStateDatabaseCacheAdmission(e){return{closeTerminalFailure(t,n){lt(n,t),d(t),e.invalidate(t);let r=e.cachedDatabases.get(t),i=[];try{r&&e.evict(r)}catch(e){i.push(e)}try{e.notifyTerminalFailure(t,n)}catch(e){i.push(e)}b(i,`Terminal shared-state failure cleanup failed`)},read(t,n){if(!t.db.isOpen)return n(t);let r=!1;try{return Yt(t.db,()=>(r=!0,n(t)))}catch(n){if(r)throw n;let i=n instanceof Error?n:Error(String(n));if(ee(i)){e.evict(t);return}throw i}}}}const gr=Un(`state/db`);function createStateDatabaseIdleRetirement({cachedDatabases:e,retainedDatabaseHandles:t,idleTimers:n,idleReferences:r,borrowers:i},a){let touch=o=>{if(!(e.get(o.path)===o&&o.db.isOpen)&&t.get(o.db)!==o)return;let s=n.get(o.db);if(s){s.refresh();return}let c=Tn(()=>setTimeout(()=>{n.delete(o.db);try{o.db.isOpen&&o.db.isTransaction?touch(o):!i.get(o.db)?.references.size&&!r.get(o.db)?.size&&a(o,!1,{busyTimeoutMs:0,checkpointMode:`PASSIVE`})}catch(e){gr.warn(`Idle shared-state database cleanup failed`,{path:o.path,error:e}),touch(o)}},ut));c.unref(),n.set(o.db,c)};return{touch,retain(t){if(e.get(t.path)!==t||!t.db.isOpen||i.get(t.db)?.retiring)throw Error(`OpenClaw state database idle retention requires its current canonical handle`);let n=r.get(t.db)??/* @__PURE__ */ new Set,a={};return n.add(a),r.set(t.db,n),()=>{n.delete(a)&&e.get(t.path)===t&&t.db.isOpen&&touch(t)}}}}const _r=I(Symbol.for(`openclaw.gatewayServiceInstallation`),()=>new sr);function getGatewayServiceInstallation(){return _r.getStore()?.installation}function isGatewayExternallySupervised(e=process.env){return e.OPENCLAW_SUPERVISOR_MODE?.trim().toLowerCase()===`external`}const U=I(Symbol.for(`openclaw.stateDatabaseSchemaPolicies`),()=>({scopes:new sr,existingDatabases:/* @__PURE__ */ new WeakMap,hasAdmittedExistingDatabase:!1}));function canonicalPath(e){let t=T({path:e});try{return Sn(rr.native(t))}catch(e){if(Kn(e,`ENOENT`))return t;throw e}}function assertSchemaScopeActive(e){if(e&&!e.active)throw Error(`Existing shared-state schema admission has ended.`)}function getExistingOpenClawStateSchemaPath(){let e=U.scopes.getStore();return assertSchemaScopeActive(e),e?.path}function captureOpenClawStateSchemaReadAdmission(e){let t=U.scopes.getStore();if(t)return isExistingOpenClawStateSchema(e),{path:t.path,isCurrent:()=>t.active,assertCurrent:()=>assertSchemaScopeActive(t)}}function isExistingOpenClawStateSchema(e,t){let n=getExistingOpenClawStateSchemaPath(),r=U.scopes.getStore(),i=t&&U.existingDatabases.get(t);if(!r&&!i)return!1;let a=T({path:e}),o=n!==void 0&&(n===a||r?.canonicalPath===a||r?.canonicalPath===canonicalPath(a));if(n&&!o)throw Error(`Existing shared-state schema admission is bound to ${n}, not ${e}.`);if(i&&(!o||i!==r?.canonicalPath))throw Error(`Shared-state database ${e} was admitted without schema repair; close its existing handle before ordinary admission.`);return o}function recordExistingOpenClawStateSchemaDatabase(e,t){let n=U.scopes.getStore();if(!n||!isExistingOpenClawStateSchema(t,e))throw Error(`Existing shared-state schema admission requires its active path scope.`);U.existingDatabases.set(e,n.canonicalPath),U.hasAdmittedExistingDatabase=!0}function assertExistingOpenClawStateSchemaCacheAdmission(e,t){let n=getExistingOpenClawStateSchemaPath();if(!U.hasAdmittedExistingDatabase)return;let r=U.scopes.getStore(),i=r?T({path:e}):void 0,a=r&&(n===i||r.canonicalPath===i)?r.canonicalPath:void 0;for(let n of[t.cachedDatabases,t.retainedDatabaseHandles])for(let{db:t}of n.values()){let n=U.existingDatabases.get(t);n&&t.isOpen&&(a??=canonicalPath(e),n===a&&isExistingOpenClawStateSchema(e,t))}}function assertOpenClawStateSchemaRepairAllowed(e){if(isExistingOpenClawStateSchema(e))throw Error(`Shared-state schema repair is owned by the existing installation at ${e}; run openclaw doctor --fix with that installation. The managed node retries automatically.`)}function captureSqliteWorkerStateContext(e){return{databaseEngineSelection:e.databaseEngineSelection??_e(),environment:{...e.environment},initializationCronDefaultStoreKey:e.initializationCronDefaultStoreKey,...e.initializationEnvironment?{initializationEnvironment:{...e.initializationEnvironment}}:{},...e.initializationAgentPaths?{initializationAgentPaths:[...e.initializationAgentPaths]}:{},existingSchemaPath:e.existingSchemaPath,gatewayServiceInstallation:e.gatewayServiceInstallation,...e.stateIntegrity?{stateIntegrity:e.stateIntegrity}:{},artifactPreservingReads:e.artifactPreservingReads,liveStateReads:e.liveStateReads,...e.scheduledMaintenanceSuspension?{scheduledMaintenanceSuspension:e.scheduledMaintenanceSuspension}:{}}}function sqliteWorkerRequestBytes(e,t,n){let r=t?.initializationAgentPaths?.reduce((e,t)=>e+Buffer.byteLength(t,`utf8`),0)??0;return[t?.environment,t?.initializationEnvironment].reduce((e,t)=>Object.entries(t??{}).reduce((e,[t,n])=>e+Buffer.byteLength(t,`utf8`)+Buffer.byteLength(n??``,`utf8`),e),e.byteLength+Buffer.byteLength(JSON.stringify(t?.databaseEngineSelection)??``,`utf8`)+Buffer.byteLength(JSON.stringify(t?.gatewayServiceInstallation)??``,`utf8`)+(n?.byteLength??0)+r+Buffer.byteLength(t?.initializationCronDefaultStoreKey??``,`utf8`)+(t?.scheduledMaintenanceSuspension?.byteLength??0))}const vr=I(Symbol.for(`openclaw.sqliteWorkerStateContext`),()=>new sr);function captureSqliteWorkerWalMaintenanceSuspension(){let e=vr.getStore()?.scheduledMaintenanceSuspension;if(!e)return;let t=new Int32Array(e);return()=>Atomics.load(t,0)>0}function getSqliteWorkerCronDefaultStoreKey(){return vr.getStore()?.initializationCronDefaultStoreKey}function getSqliteWorkerExistingDatabaseIdentity(e){let t=vr.getStore()?.existingDatabase;return t?.databasePath===e?t.identity:void 0}function getSqliteWorkerStateIntegrityAdmission(){return vr.getStore()?.stateIntegrity}const yr=`cron.defaultStoreKey`;function resolveLegacyCronDefaultStoreKey(e){return V.resolve(Ne(e),`cron`,`jobs.json`)}function resolveCronIdentityMigrationDefaultStoreKey(e){return getSqliteWorkerCronDefaultStoreKey()??resolveLegacyCronDefaultStoreKey(e)}function readBindingRow(e,t){if(t?.has(`config_machine_state`)??N(e,`config_machine_state`))return P(e,A(e).selectFrom(`config_machine_state`).select(`value_json`).where(`state_key`,`=`,yr))}function resolveUnboundCronDefaultStoreKey(e,t){return e.length===0||e.some(e=>e.storeKey===t)?t:void 0}const br=[[`cron_jobs`,`jobs`],[`cron_job_scratch`,`scratch`],[`cron_run_receipts`,`receipts`]];function readCronStorePartitionInventoryInDatabase(e,t){let n=/* @__PURE__ */ new Map,add=(e,t,r)=>{if(typeof e!=`string`||e.length===0)return;let i=n.get(e);i||(i={storeKey:e,jobs:0,scratch:0,receipts:0,history:0,quarantine:0,proactiveReceipts:0},n.set(e,i)),i[t]+=r};for(let[n,r]of br)if(t?.has(n)??N(e,n)){let t=A(e).selectFrom(n).select(`store_key`).select(e=>e.fn.countAll().as(`count`)).groupBy(`store_key`);for(let n of F(e,t).rows)add(n.store_key,r,Number(n.count))}if(t?.has(`cron_run_logs`)??N(e,`cron_run_logs`)){let t=A(e).selectFrom(`cron_run_logs`).select(`store_key`).select(e=>e.fn.countAll().as(`count`)).groupBy(`store_key`);for(let n of F(e,t).rows)add(n.store_key,`history`,Number(n.count))}if(t?.has(`task_runs`)??N(e,`task_runs`)){let t=A(e).selectFrom(`task_runs`).select(t=>[Ht`CASE WHEN ${nt(e,t.ref(`detail_json`))}
          THEN ${mt(e,t.ref(`detail_json`),[`storeKey`])} END`.as(`detail_json`)]).where(`runtime`,`=`,`cron`);for(let n of F(e,t).rows)if(typeof n.detail_json==`string`)try{let e=JSON.parse(n.detail_json);L(e)&&add(e.storeKey,`history`,1)}catch{}}if(t?.has(`diagnostic_events`)??N(e,`diagnostic_events`)){let t=A(e).selectFrom(`diagnostic_events`).select(`scope`).select(e=>e.fn.countAll().as(`count`)).where(`scope`,`like`,`cron.quarantine:%`).groupBy(`scope`);for(let n of F(e,t).rows)typeof n.scope==`string`&&add(n.scope.slice(16),`quarantine`,Number(n.count))}if(t?.has(`config_machine_state`)??N(e,`config_machine_state`)){let t=A(e).selectFrom(`config_machine_state`).select(`state_key`).where(`state_key`,`like`,`automation-default:%`);for(let n of F(e,t).rows)add(n.state_key.slice(19,n.state_key.lastIndexOf(`:`)),`proactiveReceipts`,1)}return[...n.values()].toSorted((e,t)=>e.storeKey<t.storeKey?-1:+(e.storeKey>t.storeKey))}const xr={version:34,tables:[`config_machine_state`],columns:[],migrate:(e,t,n)=>migrateCronDefaultStoreIdentity(e,{previousVersion:t,legacyDefaultStoreKey:n.legacyCronDefaultStoreKey??resolveCronIdentityMigrationDefaultStoreKey(n.env)}),applied:`Introduced durable default cron partition selection (v34)`};function migrateCronDefaultStoreIdentity(e,t){if(t.previousVersion>=34||readBindingRow(e,t.sourceTables))return!1;let n=t.fresh?t.legacyDefaultStoreKey:void 0;if(!t.fresh){if(br.some(([n])=>(t.sourceTables?.has(n)??N(e,n))&&P(e,A(e).selectFrom(n).select(`store_key`).where(`store_key`,`=`,t.legacyDefaultStoreKey).limit(1))))n=t.legacyDefaultStoreKey;else{let r=readCronStorePartitionInventoryInDatabase(e,t.sourceTables);n=resolveUnboundCronDefaultStoreKey(r,t.legacyDefaultStoreKey)??(r.length===1?r[0]?.storeKey:void 0)}}return n!==void 0&&(F(e,A(e).insertInto(`config_machine_state`).values({state_key:yr,value_json:JSON.stringify(n),updated_at_ms:t.nowMs??Date.now()})),!0)}function captureOpenClawStateReadContextWithAdmission(e,t,r,i){let a=captureOpenClawStateSchemaReadAdmission(e),o=t(e,i),s=getGatewayServiceInstallation(),c=o.captureIntegrity?.(),l=o.assertCurrent,u=o,runInCapturedSchemaScope;if(a){let e=sr.snapshot();u={databasePath:o.databasePath,coordinationKey:o.coordinationKey,get identity(){return o.identity},get createdIdentity(){return o.createdIdentity},captureIntegrity:o.captureIntegrity,isCurrent:()=>o.isCurrent()&&a.isCurrent(),assertCurrent(){o.assertCurrent(),a.assertCurrent()}},runInCapturedSchemaScope=t=>e(()=>(u.assertCurrent(),t()))}return{databaseEngineSelection:_e(),maintenanceScope:n(),admission:u,assertPublicationCurrent:l,existingSchemaPath:a?.path,gatewayServiceInstallation:s&&r(s.databasePath)?.key===o.identity.key?s:void 0,stateIntegrity:c,runInCapturedSchemaScope,artifactPreservingReads:he(`agent`,e)||void 0,liveStateReads:me()||void 0}}function captureOpenClawStateReadWorkerContextWithAdmission(e,t,n){let r=e.env??process.env,i=process.platform===`win32`?Gn(r):r,a={OPENCLAW_STATE_DIR:Oe(i),...isGatewayExternallySupervised(i)?{OPENCLAW_SUPERVISOR_MODE:`external`}:{}};return{...captureOpenClawStateReadContextWithAdmission(e.path??Xe(a),t,n),environment:a}}function captureOpenClawStateWorkerContextWithAdmission(e,t,n){let r=captureOpenClawStateReadWorkerContextWithAdmission(e,t,n);return{...r,initializationCronDefaultStoreKey:resolveLegacyCronDefaultStoreKey(e.env??process.env),initializationEnvironment:Se([e.env??process.env,{OPENCLAW_STATE_DIR:void 0,OPENCLAW_SUPERVISOR_MODE:void 0},r.environment]),...e.initializationAgentPaths?{initializationAgentPaths:e.initializationAgentPaths.map(e=>V.resolve(e))}:{}}}function createStateDatabaseWalOwner({cachedDatabases:e,retainedDatabaseHandles:t,databaseIdentities:n,asyncResources:r},i,o){return{ownRetirement(e,t){let n={admission:{identity:o(e)},close:t},i=r.register(n);return a(e.db)?.own(n,`shared-references`,()=>n.close()),i},async stop(r,i){let a=/* @__PURE__ */ new Set([...t.values(),...e.values()]);await Promise.all([...a].filter(e=>r===void 0||e.path===r||i!==void 0&&n.get(e.db)?.key===i.key).flatMap(({walMaintenance:e})=>e?[e.stop()]:[]))},register(t,n,o,s){if(!or||w(t.db))return;let c=captureOpenClawStateWorkerContextWithAdmission({path:t.path,env:s},()=>o,r.knownIdentity),l=new AbortController,u,cancel=()=>{if(l.abort(),!u)f();else return u.then(()=>void 0,()=>void 0)},d={admission:{identity:n},async close(){cancel(),await t.walMaintenance.stop(),f()}},f=r.register(d),run=async r=>{let o=a(t.db),s={...c,maintenanceScope:o},assertCurrent=()=>{if(l.signal.throwIfAborted(),s.admission.assertCurrent(),o?.assertAdmission(),a(t.db)!==o||e.get(t.path)!==t||!t.db.isOpen)throw new Ze(`Shared-state WAL maintenance owner changed`)},u,d=!1;try{assertCurrent(),u=i(t);let{runOpenClawStateWorkerOperation:e}=await import(`./openclaw-state-worker-store-DEF_sTrD.mjs`).then(e=>e.n);return assertCurrent(),await e(s,e=>e.execute({type:`database.walMaintenance`,input:r},{signal:l.signal}),{existingOnly:!0,assertCurrent,createAdmission:()=>({nativeLocations:[t.path,n.canonicalPath],databaseIdentity:{databasePath:t.path,key:n.key,birthtime:n.birthtime},admission:Wn((e,t)=>{if(assertCurrent(),!t())throw new Ze(`Shared-state WAL maintenance authority expired`);d=!0})})})}catch(e){if(!d&&(et(e)||l.signal.aborted&&ke(e)))return;throw e}finally{u?.()}};Ye(t.db,e=>{if(l.signal.aborted)return Promise.resolve(void 0);let t=run(e);return u=t,t.finally(()=>{u===t&&(u=void 0),l.signal.aborted&&f()})},cancel)},readHealth(){let t=e.get(V.resolve(Xe()));return t?.db.isOpen?t.walMaintenance.health:void 0}}}const Sr=I(Symbol.for(`openclaw.stateIntegrityBindings`),()=>/* @__PURE__ */ new WeakMap);function invalidate(e){let t=Atomics.load(e,0);for(;t>=0n;){let n=Atomics.compareExchange(e,0,t,t+1n);if(n===t)return;t=n}}function invalidateOpenClawStateRuntimeIntegrity(e){ne(e);let t=Sr.get(e);t&&(invalidate(new BigInt64Array(t.revision)),invalidate(new BigInt64Array(t.lifetimeRevision)))}function bind(e,t){if(Sr.get(e)?.revision===t.revision)return;Sr.get(e)?.release();let n=new BigInt64Array(t.revision),r=Ft(e,()=>invalidate(n)),release=()=>{r(),i()},i=re(e,e=>{e===`replace`&&(invalidate(n),invalidate(new BigInt64Array(t.lifetime.revision))),release()});Sr.set(e,{revision:t.revision,lifetimeRevision:t.lifetime.revision,release})}function assertOpenClawStateRuntimeIntegrity(e,t,n,r=`verify`){let i=n&&On(e);if(!n||!i||!i.key.startsWith(`file:`)||i.key!==n.identity.key||i.birthtime!==n.identity.birthtime){if(r===`require-proof`)throw Error(`Shared-state reader requires current worker integrity proof`);return}bind(e,n);let a=new BigInt64Array(n.revision),o=new BigInt64Array(n.proof),s=BigInt.asIntN(64,BigInt(t.userVersion>>>0)<<32n|BigInt(t.schemaVersion>>>0)),c=Atomics.load(o,0);if(Atomics.load(a,0)===n.epoch&&c!==-1n){if(c===s&&Atomics.load(a,0)===n.epoch)return;invalidate(a)}if(r===`require-proof`)throw Error(`Shared-state reader requires current worker integrity proof`);let publish=()=>{Atomics.load(a,0)===n.epoch&&Atomics.store(o,0,s)};return()=>{e.isTransaction?We(e,{commit:publish}):publish()}}function retainSqliteDatabaseRemovalExclusion(e,t){if(!nr(e))return;let n=ge(pe(e)),close=()=>{if(!n.isOpen)return;let e=[];try{n.isTransaction&&n.exec(`ROLLBACK`)}catch(t){e.push(t)}try{n.close()}catch(t){e.push(t)}b(e,`SQLite state removal exclusion cleanup failed.`)};try{t.own(n,`shared-handles`,close),n.exec(`PRAGMA busy_timeout = 0; PRAGMA locking_mode = EXCLUSIVE; BEGIN EXCLUSIVE;`)}catch(e){try{close()}catch(t){throw xe([e,t],`SQLite state removal admission and cleanup both failed.`,e)}if(ie(e))throw Error(`Cannot remove OpenClaw state directory while another SQLite connection is active`,{cause:e});let t=le(e);if(t!==11&&t!==26)throw e;return}process.platform===`win32`&&close()}function createOpenClawStateSnapshotOwnerRegistry(){let e=/* @__PURE__ */ new WeakMap;return{register(t,n){w(t.db)||e.set(t.db,ht({database:t.db,databasePath:t.path,assertCurrent:()=>{if(n()!==t||!t.db.isOpen)throw Error(`OpenClaw state snapshot owner is no longer current`)}}))},release(t){w(t)||(e.get(t)?.(),e.delete(t))}}}const Cr=I(Symbol.for(`openclaw.stateSnapshotOwners`),createOpenClawStateSnapshotOwnerRegistry);var wr=/* @__PURE__ */ e({assertPublishedOpenClawStateDatabaseLifecycle:()=>assertPublishedOpenClawStateDatabaseLifecycle,borrowOpenClawStateDatabaseForAsyncRead:()=>Lr,captureOpenClawStateDatabaseReadAdmission:()=>Br,captureOpenClawStateIntegrityAdmission:()=>Vr,clearOpenClawStateDatabaseOpenFailure:()=>clearOpenClawStateDatabaseOpenFailure,closeOpenClawStateDatabase:()=>closeOpenClawStateDatabase,closeOpenClawStateDatabaseAsync:()=>closeOpenClawStateDatabaseAsync,closeOpenClawStateDatabaseByPath:()=>closeOpenClawStateDatabaseByPath,closeOpenClawStateDatabaseByPathAsync:()=>closeOpenClawStateDatabaseByPathAsync,closeOpenClawStateDatabaseForTest:()=>closeOpenClawStateDatabaseForTest,closeOpenClawStateDatabaseWorkersByPathAsync:()=>closeOpenClawStateDatabaseWorkersByPathAsync,getOpenClawStateDatabaseTerminalFailureAsync:()=>getOpenClawStateDatabaseTerminalFailureAsync,isOpenClawStateDatabaseOpen:()=>isOpenClawStateDatabaseOpen,joinOpenClawStateDatabaseBorrowers:()=>joinOpenClawStateDatabaseBorrowers,openClawStateDatabaseCache:()=>Hr,prepareOpenClawStateCachedRead:()=>prepareOpenClawStateCachedRead,prepareOpenClawStateDatabaseRemoval:()=>prepareOpenClawStateDatabaseRemoval,publishOpenClawStateDatabaseWorkerAdmission:()=>publishOpenClawStateDatabaseWorkerAdmission,readOpenClawStateWalHealth:()=>Mr,recordOpenClawStateDatabaseOpenFailure:()=>recordOpenClawStateDatabaseOpenFailure,registerOpenClawStateDatabaseAsyncResource:()=>zr,registerOpenClawStateDatabaseLifecycleListener:()=>registerOpenClawStateDatabaseLifecycleListener,registerOpenClawStatePathAsyncResource:()=>registerOpenClawStatePathAsyncResource,registerOpenClawStatePathCacheInvalidation:()=>registerOpenClawStatePathCacheInvalidation,releaseOpenClawStateDatabaseCustody:()=>releaseOpenClawStateDatabaseCustody,requireOpenClawStateDatabaseIdentity:()=>requireOpenClawStateDatabaseIdentity,retainOpenClawStateDatabase:()=>Ir,retainOpenClawStateDatabaseForIdle:()=>Ar,retainOpenClawStateDatabaseForIndependentRead:()=>Rr,retireOpenClawStateDatabaseByPath:()=>retireOpenClawStateDatabaseByPath});const W=I(an,()=>({cachedDatabases:/* @__PURE__ */ new Map,retainedDatabaseHandles:/* @__PURE__ */ new Map,idleTimers:/* @__PURE__ */ new WeakMap,idleReferences:/* @__PURE__ */ new WeakMap,unregisterRetainedExitClose:void 0,databaseIdentities:/* @__PURE__ */ new WeakMap,borrowers:/* @__PURE__ */ new WeakMap,databaseLifecycleListeners:/* @__PURE__ */ new Set,terminalOpenLatch:gt({closeByPath:(e,t)=>Fr.closeTerminalFailure(e,t)}),asyncResources:Qe()}),()=>closeOpenClawStateDatabaseAsync(),`shared-state`),{cachedDatabases:G,retainedDatabaseHandles:K,idleTimers:Tr,idleReferences:Er,databaseIdentities:Dr,borrowers:q,databaseLifecycleListeners:Or,terminalOpenLatch:J,asyncResources:Y}=W,{touch:kr,retain:Ar}=createStateDatabaseIdleRetirement(W,retireOpenClawStateDatabaseHandle),{register:jr,readHealth:Mr,ownRetirement:Nr,stop:Pr}=createStateDatabaseWalOwner(W,Ar,requireOpenClawStateDatabaseIdentity);function notifyOpenClawStateDatabaseLifecycle(e){let t=e.kind===`open-error`?{...e,identity:e.identity??Y.knownIdentity(e.path)}:e;for(let e of Or)e(t)}function notifyOpenClawStateDatabaseClosed(e){notifyOpenClawStateDatabaseLifecycle({kind:`closed`,path:e.path,identity:requireOpenClawStateDatabaseIdentity(e)})}function requireOpenClawStateDatabaseIdentity(e){let t=Dr.get(e.db);if(!t)throw Error(`Published shared-state owner has no recorded database identity`);return t}const Fr=createStateDatabaseCacheAdmission({cachedDatabases:G,evict:evictCachedOpenClawStateDatabase,invalidate:e=>Y.invalidate(e),notifyTerminalFailure:(e,t)=>notifyOpenClawStateDatabaseLifecycle({kind:`terminal-failure`,path:e,error:t,identity:Y.knownIdentity(e)})});function registerOpenClawStateDatabaseLifecycleListener(e){Or.add(e);for(let t of G.values())t.db.isOpen&&e({kind:`opened`,database:t,identity:requireOpenClawStateDatabaseIdentity(t)});return()=>Or.delete(e)}function registerOpenClawStatePathCacheInvalidation(e){return registerOpenClawStateDatabaseLifecycleListener(t=>{if(t.kind!==`opened`)for(let[n,r]of e)r.path===(t.identity?.canonicalPath??t.path)&&e.delete(n)})}function retainStateDatabaseClose(e){K.set(e.db,e),W.unregisterRetainedExitClose??=Te(closeOpenClawStateDatabase)}function ownMaintenanceStateDatabaseHandle(e){n()?.own(e.db,`shared-handles`,async()=>{let t=n();t&&o(e.db,t)&&(G.get(e.path)===e||K.get(e.db)===e)&&(await e.walMaintenance?.stop(),o(e.db,t)&&(G.get(e.path)===e||K.get(e.db)===e)&&retireOpenClawStateDatabaseHandle(e,!1))})}function closeUnpublishedOpenClawStateDatabaseHandle(e){let t=closeOpenClawStateDatabaseHandle(e);return K.get(e.db)===e&&ownMaintenanceStateDatabaseHandle(e),t}const{retain:Ir,borrowForRead:Lr,retainForIndependentRead:Rr}=createStateDatabaseRetainer(W,{assertOpen(e,t,n){assertOpenClawStateDatabaseOpenAllowed(e,t,n),assertExistingOpenClawStateSchemaCacheAdmission(e,W)},capture:e=>Y.capture(e),retire:retireOpenClawStateDatabaseHandle,retainFailed:retainStateDatabaseClose,ownRetirement:Nr,touch:kr});function closeOpenClawStateDatabaseHandle(e,t){clearTimeout(Tr.get(e.db)),Tr.delete(e.db);try{assertStateDatabaseBorrowersReleased(q.get(e.db),e.path)}catch(n){let r=q.get(e.db);return r&&(r.retiring=!0,r.retirement={ordinary:!0,isCurrent:()=>!0,retire:()=>{b(closeOpenClawStateDatabaseHandle(e,t),`OpenClaw state database cleanup failed for ${e.path}.`),r.cleanupComplete=!0,q.delete(e.db)}}),retainStateDatabaseClose(e),[n]}Er.delete(e.db),Cr.release(e.db);let{errors:n,cleanupPending:r}=In(e,t);return e.db.isOpen||r?retainStateDatabaseClose(e):K.delete(e.db),G.get(e.path)?.db===e.db&&G.delete(e.path),K.size===0&&(W.unregisterRetainedExitClose?.(),W.unregisterRetainedExitClose=void 0),n}function evictCachedOpenClawStateDatabase(e){return w(e.db)||invalidateOpenClawStateRuntimeIntegrity(e.db),G.get(e.path)===e&&(Y.invalidate(e.path),G.delete(e.path),notifyOpenClawStateDatabaseClosed(e),closeOpenClawStateDatabaseHandle(e,{checkpointMode:`PASSIVE`}),!0)}function evictOpenClawStateDatabaseAfterCorruption(e,t){return ee(t)&&evictCachedOpenClawStateDatabase(e)}function publishOpenClawStateDatabase(e,t){let{db:n,path:r}=e,{identity:i,admission:a}=Y.publish(r);return Dr.set(n,On(n)??i),G.set(r,e),jr(e,i,a,t),kr(e),Cr.register(e,()=>G.get(r)),ownMaintenanceStateDatabaseHandle(e),notifyOpenClawStateDatabaseLifecycle({kind:`opened`,database:e,identity:i}),w(n)||f(n,t=>{!n.isTransaction&&ee(t)&&evictCachedOpenClawStateDatabase(e)}),J.clear(r),e}function getCachedOpenClawStateDatabase(e,t){let n=T({path:e}),r=J.get(n);if(r)throw r;let i=readCachedOpenClawStateDatabase(n,t?.readOnly===!0);return i&&kr(i),i}function readCachedOpenClawStateDatabase(e,t){let r=n();t?r?.assertReadAdmission():r?.assertAdmission(),assertExistingOpenClawStateSchemaCacheAdmission(e,W);let i=G.get(e);if(i&&q.get(i.db)?.retiring)throw Error(`OpenClaw state database native borrower cleanup is pending: ${e}`);return i}function prepareOpenClawStateCachedRead(e){let t=T({path:e});getCachedOpenClawStateDatabase(t,{readOnly:!0});let n=Y.capture(t);return()=>(n.assertCurrent(),readCachedOpenClawStateDatabase(t,!0))}function withCachedOpenClawStateDatabase(e,t,n){let r=getCachedOpenClawStateDatabase(e,t);return r&&Fr.read(r,n)}function getOpenClawStateDatabaseIfOpenAtPath(e){let t=getCachedOpenClawStateDatabase(e);return r(t?.db.isOpen?t.db:void 0),t?.db.isOpen?t:void 0}function closeStaleCachedOpenClawStateDatabase(e){if(G.get(e.path)!==e)return;Y.invalidate(e.path);let t=closeOpenClawStateDatabaseHandle(e);notifyOpenClawStateDatabaseClosed(e),b(t,`Stale OpenClaw state database cleanup failed for ${e.path}.`)}function recordOpenClawStateDatabaseOpenFailure(e,t){J.record(T({path:e}),t)}function clearOpenClawStateDatabaseOpenFailure(e){let t=T({path:e});J.clear(t),Y.invalidate(t),notifyOpenClawStateDatabaseLifecycle({kind:`failure-cleared`,path:t,identity:Y.knownIdentity(t)})}async function getOpenClawStateDatabaseTerminalFailureAsync(e,t){return e.admission.assertCurrent(),t?.throwIfAborted(),J.get(e.admission.databasePath)}function assertOpenClawStateDatabaseOpenAllowed(e,t,n){let r=T({path:e});t===`cached-read`&&n?n.assertReadAllowed():(t===`cached-read`?kn:Fn)(e);let{identity:i}=Y.capture(r),a=J.get(r);if(a)throw a;for(let t of K.values())if(q.get(t.db)?.retiring&&(t.path===r||Dr.get(t.db)?.key===i.key))throw Error(`OpenClaw state database native borrower cleanup is pending: ${e}`)}function recordOpenClawStateDatabaseLifecycleOpenError(e,t){notifyOpenClawStateDatabaseLifecycle({kind:`open-error`,path:T({path:e}),error:t})}function assertOpenClawStateDatabaseFreshOpenAllowedAtPath(e,t,n,r){assertOpenClawStateDatabaseOpenAllowed(e);let i;try{i=Ot(`state`,e,{env:t,refreshIdentity:r})}catch(e){if(!(e instanceof st))throw e;n?.(e)}if(i?.cause instanceof st&&n?.(i.cause),i)throw Fr.closeTerminalFailure(e,i),i}function retireOpenClawStateDatabaseHandle(e,t=!0,n){assertStateDatabaseBorrowersReleased(q.get(e.db),e.path);let r=q.get(e.db);try{let r=G.get(e.path)?.db===e.db;t&&Y.invalidate(e.path);let i=closeOpenClawStateDatabaseHandle(e,n);if(r&&t)try{notifyOpenClawStateDatabaseClosed(e)}catch(e){i.push(e)}b(i,`OpenClaw state database cleanup failed for ${e.path}.`)}catch(t){throw r&&retainStateDatabaseClose(e),t}r&&(r.cleanupComplete=!0,q.delete(e.db))}function stateDatabaseHandlesAt(e,t){return[.../* @__PURE__ */ new Set([...K.values(),...G.values()])].filter(n=>e===void 0||n.path===e||t!==void 0&&Dr.get(n.db)?.key===t.key)}function retireOpenClawStateDatabaseHandles(e,t,n){let r=stateDatabaseHandlesAt(e,n),i=[];for(let e of r)try{retireOpenClawStateDatabaseHandle(e,!0,t)}catch(e){i.push(e)}return b(i,`OpenClaw state database cleanup failed.`),r.length>0}function closeOpenClawStateDatabaseByPath(e,t){return retireOpenClawStateDatabaseHandles(T({path:e}),t,Y.identity(e))}function retireOpenClawStateDatabaseByPath(e){let t=T({path:e}),n=Y.identity(e);return!stateDatabaseHandlesAt(t,n).some(e=>q.get(e.db)?.references.size)&&retireOpenClawStateDatabaseHandles(t,void 0,n)}function closeOpenClawStateDatabase(e){retireOpenClawStateDatabaseHandles(void 0,e)}const zr=Y.register;function registerOpenClawStatePathAsyncResource(e,t){return zr({close(n){return!n||n.key===e.identity.key||n.canonicalPath===e.identity.canonicalPath?t():Promise.resolve()}})}const Br=Y.capture,Vr=Y.integrity;function publishOpenClawStateDatabaseWorkerAdmission(e,t,n){t&&e.assertCurrent(),Y.publish(e.databasePath,t,n),e.assertCurrent(),ae(e.databasePath,e.identity)}function closeOpenClawStateDatabaseByPathAsync(e,t){let n=T({path:e});return Y.close(n,async e=>(await Pr(n,e),retireOpenClawStateDatabaseHandles(n,t,e)))}function closeOpenClawStateDatabaseWorkersByPathAsync(e){return Y.close(T({path:e}),()=>!1)}async function closeOpenClawStateDatabaseAsync(e){await Y.close(void 0,async()=>(await Pr(),retireOpenClawStateDatabaseHandles(void 0,e)))}async function joinOpenClawStateDatabaseBorrowers(){await Promise.all(stateDatabaseHandlesAt().map(e=>joinStateDatabaseBorrowersReleased(q.get(e.db),e.path)))}async function releaseOpenClawStateDatabaseCustody(e){await closeOpenClawStateDatabaseAsync(e?{checkpointMode:`PASSIVE`}:void 0),await e?.(),l()}function isOpenClawStateDatabaseOpen(e){return e===void 0?Array.from(G.values()).some(e=>e.db.isOpen):G.get(T({path:e}))?.db.isOpen===!0}function closeOpenClawStateDatabaseForTest(){closeOpenClawStateDatabase(),J.clearAll()}function assertPublishedOpenClawStateDatabaseLifecycle(){if(Vn(an)!==W)throw Error(`OpenClaw state database lifecycle is retired; its owners cannot serve the published lifecycle`)}const Hr={assertOpenClawStateDatabaseFreshOpenAllowedAtPath,assertOpenClawStateDatabaseOpenAllowed,clearOpenClawStateDatabaseOpenFailure,closeOpenClawStateDatabase,closeOpenClawStateDatabaseByPath,retireOpenClawStateDatabaseByPath,closeOpenClawStateDatabaseForTest,closeOpenClawStateDatabaseHandle,closeUnpublishedOpenClawStateDatabaseHandle,closeStaleCachedOpenClawStateDatabase,evictCachedOpenClawStateDatabase,evictOpenClawStateDatabaseAfterCorruption,getCachedOpenClawStateDatabase,peekOpenClawStateDatabaseConnection:e=>G.get(T({path:e}))?.db,withCachedOpenClawStateDatabase,getOpenClawStateDatabaseRecordedFailure:J.peek,getOpenClawStateDatabaseIfOpenAtPath,getKnownOpenClawStateDatabaseIdentity:Y.knownIdentity,isOpenClawStateDatabaseOpen,isOpenClawStateDatabaseSchemaReady:e=>G.get(e.path)===e&&e.db.isOpen,publishOpenClawStateDatabase,recordOpenClawStateDatabaseOpenFailure,recordOpenClawStateDatabaseLifecycleOpenError,async reconcileFailedWorkerAdmission(e){await Y.retireChangedAdmission(e),e.assertCurrent()},touchStateDatabase:kr};async function prepareOpenClawStateDatabaseRemoval(e,t){let r=T({path:e}),i=n();if(!i?.ownsSchemaMaintenance)throw Error(`State removal requires the installation's maintenance owner`);i.assertAdmission();let a=Y.holdExclusion(r);try{await closeOpenClawStateDatabaseByPathAsync(r),i.assertOwnerCurrent(),retainSqliteDatabaseRemovalExclusion(r,i),i.assertOwnerCurrent()}catch(e){throw a(),e}let o=!0;return{assertCurrent(){if(!o)throw Error(`State removal admission has been released`);t()},release(){o&&(o=!1,a())}}}const Ur=[`github_publication_requests`,`github_personal_publication_requests`,`github_repository_publication_requests`];function needsPublicationDraftMigration(e){return Ur.some(t=>N(e,t)&&!k(e,t,`draft`))}const Wr={version:28,tables:Ur,columns:Ur.map(e=>`${e}.draft`),migrate:e=>{let t=!1;for(let n of Ur)t=O(e,n,`draft INTEGER`)||t;return t},applied:`Retained the requested GitHub PR draft choice (v28)`};function withLegacyPublicationDraft(e){return e.replace(/(CREATE TABLE(?: IF NOT EXISTS)? "?github_(?:personal_|repository_)?publication_requests"? \([\s\S]*?)\n {2}(?:"draft" bigint|draft INTEGER),/gu,`$1`)}const Gr=[`local_workspace_tree_packs`,`local_workspace_source_path_sets`],Kr=[`tree_root_digest`,`source_paths_digest`,`canonical_fingerprints`,`projection_fingerprints`];function migrateLocalWorkspaceCas(e,t){if(t>=35||!N(e,`local_workspace_projections`))return!1;for(let t of Kr)O(e,`local_workspace_projections`,`${t} BLOB`);for(let t of Gr)e.exec(h(B,t));return!0}const qr={version:35,tables:[`local_workspace_projections`,...Gr],columns:Kr.map(e=>`local_workspace_projections.${e}`),migrate:migrateLocalWorkspaceCas,applied:`Prepared shared content-addressed workspace trees and compact scan fingerprints (v35)`};function withLegacyLocalWorkspaceCas(e){return e.replace(/\n {2}(?:tree_root_digest|source_paths_digest|canonical_fingerprints|projection_fingerprints) BLOB,/gu,``).replace(/\n {2}"(?:tree_root_digest|source_paths_digest|canonical_fingerprints|projection_fingerprints)" bytea,/gu,``).replace(/CREATE TABLE(?: IF NOT EXISTS)? "?local_workspace_(?:tree_packs|source_path_sets)"? \([\s\S]*?\n\)(?: STRICT(?:, WITHOUT ROWID)?)?;\n?/gu,``)}const X=`local_workspace_projections`,Jr=`local_workspace_manifest_nodes`,Yr=`CHECK ((baseline_json IS NULL) = (baseline_ref IS NULL))`,Xr=`CHECK (baseline_json IS NULL OR baseline_ref IS NOT NULL)`;function migrateLocalWorkspaceManifests(e,t){if(t>=31||!N(e,X))return!1;O(e,X,`checkpoint_json TEXT`);let n=j(e)??Jt(e),r=n.tableSql.get(X);if(typeof r!=`string`)throw Error(`Local workspace projection migration schema is missing`);if(r.includes(Yr)){let t=v(`${X}_migration_v31`),i=v(X),a=[...gn(e,X)].map(v).join(`, `),o=r.slice(r.indexOf(`(`)).replace(Yr,Xr);e.exec(`CREATE TABLE ${t} ${o};
      INSERT INTO ${t} (rowid, ${a}) SELECT rowid, ${a} FROM ${i};
      DROP TABLE ${i};
      ALTER TABLE ${t} RENAME TO ${i};`);for(let t of[...n.indexDefinitions.values(),...n.triggers.values()])t.table===X&&typeof t.sql==`string`&&e.exec(t.sql)}else if(!r.includes(Xr))throw Error(`Local workspace baseline constraint is not recognized; preserve it for Doctor`);return e.exec(h(B,Jr)),!0}const Zr={version:31,tables:[X,Jr],columns:[`${X}.checkpoint_json`],migrate:migrateLocalWorkspaceManifests,applied:`Prepared resumable per-path local workspace baselines and checkpoint deltas (v31)`};function withLegacyLocalWorkspaceManifests(e){return withLegacyLocalWorkspaceCas(e).replace(/\n {2}(?:checkpoint_json TEXT|"checkpoint_json" text COLLATE "C"),/gu,``).replace(/^ {2}CHECK \([^\n]*baseline_json[^\n]*baseline_ref[^\n]*\),$/gmu,e=>e.includes(`"`)?`  CHECK ((("baseline_json" IS NULL) = ("baseline_ref" IS NULL))),`:`  ${Yr},`).replace(/CREATE TABLE(?: IF NOT EXISTS)? "?local_workspace_manifest_nodes"? \([\s\S]*?\n\)(?: STRICT)?;\n?/gu,``).replace(/ALTER TABLE "local_workspace_manifest_nodes" ADD FOREIGN KEY[^;]*;\n?/gu,``)}const Qr=[[`claw_installs`,`template_installs`],[`claw_workspace_files`,`template_workspace_files`],[`claw_package_refs`,`template_package_refs`],[`claw_cron_refs`,`template_cron_refs`],[`claw_mcp_server_refs`,`template_mcp_server_refs`]],$r=[[`template_installs`,`claw_name`,`template_name`],[`template_installs`,`claw_version`,`template_version`],[`template_package_refs`,`claw_name`,`template_name`]],ei=new Set(Qr.map(([,e])=>e)),ti=dr.filter(({tableName:e})=>ei.has(e)),ni=[...H.packageUpdatedAt,...H.packageIntegrity],ri=[[`template_installs`,[1,2,3].map(e=>[`openclaw.clawInstallRecord.v${e}`,`openclaw.templateInstallRecord.v${e}`])],[`template_workspace_files`,[[`openclaw.clawWorkspaceFileRecord.v1`,`openclaw.templateWorkspaceFileRecord.v1`]]],[`template_package_refs`,[[`openclaw.clawPackageRef.v1`,`openclaw.templatePackageRef.v1`]]],[`template_cron_refs`,[[`openclaw.clawCronRef.v1`,`openclaw.templateCronRef.v1`]]],[`template_mcp_server_refs`,[[`openclaw.clawMcpServerRef.v1`,`openclaw.templateMcpServerRef.v1`]]]],literal=e=>`'${e.replaceAll(`'`,`''`)}'`;function legacyTemplateStateIdentifier(e){for(let[t,n]of[...Qr,...$r.map(([,e,t])=>[e,t])])if(e===n)return t;return e}function withLegacyTemplateStateSchema(e){return e.replace(/\btemplate_(?:installs|workspace_files|package_refs|cron_refs|mcp_server_refs|name|version)\b/gu,legacyTemplateStateIdentifier).replaceAll(`'template-introduced'`,`'claw-introduced'`).replaceAll(`'template'`,`'claw'`)}function withLegacyTemplateStateCompatibility(e){return{...e,excludedTables:e.excludedTables?.map(withLegacyTemplateStateSchema),allowedMissingTables:e.allowedMissingTables?.map(withLegacyTemplateStateSchema),allowedMissingColumns:e.allowedMissingColumns?.map(withLegacyTemplateStateSchema),allowedColumnDefinitions:e.allowedColumnDefinitions&&Object.fromEntries(Object.entries(e.allowedColumnDefinitions).map(([e,t])=>[withLegacyTemplateStateSchema(e),t.map(withLegacyTemplateStateSchema)]))}}function versionUpdates(e,t){return`UPDATE ${v(e)} SET schema_version = CASE schema_version
    ${t.map(([e,t])=>`WHEN ${literal(e)} THEN ${literal(t)}`).join(`
`)}
    ELSE schema_version END WHERE schema_version IN (${t.map(([e])=>literal(e)).join(`, `)});`}function migrateTemplateStateNames(e,t){if(t>=36)return!1;let n=Jt(e),r=new Set(n.tables),i=/* @__PURE__ */ new Set([...Qr.flat(),`agent_provenance`]),a=new Map([...n.tableSql].flatMap(([e,t])=>t&&i.has(e)?[[e,new Set(Zt(t,e).columns.keys())]]:[])),addColumn=(t,n)=>{let r=n.trim().split(/\s+/,1)[0],i=a.get(t);return!r||!i||i.has(r)?!1:(e.exec(`ALTER TABLE ${v(t)} ADD COLUMN ${n};`),i.add(r),!0)},o=!1;for(let[t,n]of Qr)if(r.has(t)){if(r.has(n))throw Error(`Both ${t} and ${n} exist; preserve the store for Doctor inspection.`);e.exec(`ALTER TABLE ${v(t)} RENAME TO ${v(n)};`),r.delete(t),r.add(n);let i=a.get(t);if(!i)throw Error(`Missing predecessor column contract for ${t}`);a.set(n,i),a.delete(t),o=!0}for(let[t,n,r]of $r)a.get(t)?.has(n)&&(e.exec(`ALTER TABLE ${v(t)} RENAME COLUMN ${v(n)} TO ${v(r)};`),a.get(t)?.delete(n),a.get(t)?.add(r),o=!0);for(let{tableName:e,columnName:t,dataType:n}of ti)addColumn(e,`${t} ${n}`);let s=A(e);addColumn(...H.packageUpdatedAt[0])&&F(e,s.updateTable(`template_package_refs`).set(e=>({updated_at_ms:e.ref(`installed_at_ms`)})));for(let[e,t]of H.packageIntegrity)addColumn(e,t);let c=Jt(e),l={template_package_refs:[`origin`,`claw-introduced`,`template-introduced`],template_mcp_server_refs:[`origin`,`claw-introduced`,`template-introduced`],agent_provenance:[`created_via`,`claw`,`template`]};for(let t of[`template_installs`,...Object.keys(l)]){let n=c.tableSql.get(t);if(!n)continue;let r=n.slice(n.indexOf(`(`)),i=r;for(let[e,,n]of $r)e===t&&(i=i.replaceAll(v(n),n));let a=l[t];if(a&&(i=i.replaceAll(literal(a[1]),literal(a[2]))),i===r)continue;let s=v(`${t}_migration_v36`),u=[...Zt(n,t).columns.keys()],d=/\bWITHOUT\s+ROWID\b/iu.test(n)?[]:[`rowid`],f=[...d,...u].map(v).join(`, `),p=[...d.map(v),...u.map(e=>a&&e===a[0]?`CASE ${v(e)} WHEN ${literal(a[1])} THEN ${literal(a[2])} ELSE ${v(e)} END`:v(e))].join(`, `);e.exec(`CREATE TABLE ${s} ${i};
      INSERT INTO ${s} (${f}) SELECT ${p} FROM ${v(t)};
      DROP TABLE ${v(t)};
      ALTER TABLE ${s} RENAME TO ${v(t)};`);for(let n of[...c.indexDefinitions.values(),...c.triggers.values()])n.table===t&&typeof n.sql==`string`&&e.exec(n.sql);o=!0}for(let[t,n]of ri)if(r.has(t))for(let[r,i]of n)F(e,s.updateTable(t).set({schema_version:i}).where(`schema_version`,`=`,r));return o}const ii={version:36,tables:[...Qr.flat(),`agent_provenance`,`sqlite_stat1`,`sqlite_stat4`],columns:[...ti.map(({tableName:e,columnName:t})=>`${e}.${t}`),...ni.map(([e,t])=>`${e}.${t.split(` `,1)[0]}`)],migrate:migrateTemplateStateNames,applied:`Migrated released starter tables and provenance to canonical Template names (v36)`},ai=`DO $template_names_v36$
DECLARE item record; column_item record; constraint_name text; next_constraint_name text;
BEGIN
  FOR item IN SELECT * FROM (VALUES
    ${Qr.map(([e,t])=>`(${literal(e)}, ${literal(t)})`).join(`,
`)}
  ) AS names(old_name, new_name) LOOP
    EXECUTE format('ALTER TABLE %I RENAME TO %I', item.old_name, item.new_name);
    FOR column_item IN SELECT * FROM (VALUES
      ${$r.map(([e,t,n])=>`(${literal(e)}, ${literal(t)}, ${literal(n)})`).join(`,
`)}
    ) AS columns(table_name, old_name, new_name) WHERE table_name = item.new_name LOOP
      EXECUTE format('ALTER TABLE %I RENAME COLUMN %I TO %I', item.new_name, column_item.old_name, column_item.new_name);
    END LOOP;
    FOR constraint_name IN SELECT conname FROM pg_constraint
      WHERE conrelid = to_regclass(item.new_name) LOOP
      next_constraint_name := constraint_name;
      IF left(constraint_name, length(item.old_name) + 1) = item.old_name || '_' THEN
        next_constraint_name := item.new_name || substr(constraint_name, length(item.old_name) + 1);
      END IF;
      next_constraint_name := replace(replace(next_constraint_name, '_claw_name_', '_template_name_'), '_claw_version_', '_template_version_');
      IF next_constraint_name <> constraint_name THEN
        EXECUTE format('ALTER TABLE %I RENAME CONSTRAINT %I TO %I', item.new_name, constraint_name, next_constraint_name);
      END IF;
    END LOOP;
  END LOOP;
  ${[`template_package_refs`,`template_mcp_server_refs`].map(e=>`
    ALTER TABLE ${v(e)} DROP CONSTRAINT ${v(`${e}_origin_check`)};
    UPDATE ${v(e)} SET origin = 'template-introduced' WHERE origin = 'claw-introduced';
    ALTER TABLE ${v(e)} ADD CONSTRAINT ${v(`${e}_origin_check`)}
      CHECK (origin IN ('template-introduced', 'pre-existing'));`).join(`
`)}
  IF to_regclass('agent_provenance') IS NOT NULL THEN
    ALTER TABLE agent_provenance DROP CONSTRAINT agent_provenance_created_via_check;
    UPDATE agent_provenance SET created_via = 'template' WHERE created_via = 'claw';
    ALTER TABLE agent_provenance ADD CONSTRAINT agent_provenance_created_via_check
      CHECK (created_via IN ('operator', 'agent', 'template'));
  END IF;
  ${ri.map(([e,t])=>versionUpdates(e,t)).join(`
`)}
END $template_names_v36$;`,oi={version:37,tables:[`worker_environments`],columns:[`worker_environments.resource_receipt_json`],migrate(e,t){return t>=37?!1:O(e,`worker_environments`,`resource_receipt_json TEXT`)},applied:`Retained immutable worker provider resource receipts (v37)`};function withLegacyWorkerResourceReceipts(e){return e.replace(/,\n {2}resource_receipt_json TEXT(?=\n\))|\n {2}"resource_receipt_json" text COLLATE "C",/gu,``)}const si=[oi,{version:38,tables:[`session_repository_workspaces`,`worker_workspace_pending_results`],columns:[`session_repository_workspaces.disk_authority_json`,`worker_workspace_pending_results.repository_disk_authority_json`],migrate(e,t){if(t>=38)return!1;let n=O(e,`session_repository_workspaces`,`disk_authority_json TEXT`),r=O(e,`worker_workspace_pending_results`,`repository_disk_authority_json TEXT`);return n||r},applied:`Retained repository disk authority and original pending-result authority (v38)`}];function withLegacyRepositoryDiskAuthority(e){return e.replace(/\n {2}(?:(?:disk_authority_json|repository_disk_authority_json) TEXT|"(?:disk_authority_json|repository_disk_authority_json)" text COLLATE "C"),/gu,``)}const ci={version:39,tables:[`worker_environments`],columns:[`worker_environments.retention_json`],migrate(e,t){return t>=39?!1:O(e,`worker_environments`,`retention_json TEXT`)},applied:`Retained worker acquisition policy, unfinished operation, and observations (v39)`};function withLegacyWorkerRetention(e){return e.replace(/,\n {2}retention_json TEXT(?=\n\))|\n {2}"retention_json" text COLLATE "C",/gu,``)}function withLegacyWorkspaceBootstrapDeferred(e){return e.replace(`  bootstrap_deferred INTEGER,
`,``).replace(`  "bootstrap_deferred" bigint,
`,``)}function withLegacyStateV40Additions(e){return withLegacyWorkspaceBootstrapDeferred(e).replace(/CREATE TABLE IF NOT EXISTS device_pairing_browser_requests \([\s\S]*?\) STRICT;\n\n/u,``)}const li={version:40,tables:[`worker_environments`],columns:[`worker_environments.provision_source_json`],migrate(e,t){if(t>=40||!N(e,`worker_environments`))return!1;let n=O(e,`worker_environments`,`provision_source_json TEXT`),r=e.prepare(`UPDATE worker_environments
      SET provision_source_json = '{"kind":"unavailable"}'
      WHERE (state IN ('requested', 'provisioning') AND lease_id IS NULL
        OR state = 'bootstrapping' AND owner_epoch = 0)
        AND provision_source_json IS NULL`).run();return n||Number(r.changes)>0},applied:`Original worker provisioning source retained across recovery (v40)`};function withLegacyWorkerProvisionSource(e){return e.replace(/,\n {2}provision_source_json TEXT(?=\n\))|\n {2}"provision_source_json" text COLLATE "C",/gu,``)}const ui={version:41,tables:[`operator_approvals`],columns:[`operator_approvals.requested_by_profile_id`],migrate(e,t){return t>=41||!N(e,`operator_approvals`)?!1:O(e,`operator_approvals`,`requested_by_profile_id TEXT`)},applied:`Retained trusted approval requester profiles without historical inference (v41)`};function withLegacyApprovalProfile(e){return e.replace(`  requested_by_profile_id TEXT,
`,``).replace(`  "requested_by_profile_id" text COLLATE "C",
`,``)}const di={version:42,tables:[`worker_session_placements`],columns:[`worker_session_placements.confirmed_loss_recovery_json`],migrate(e,t){return t>=42?!1:O(e,`worker_session_placements`,`confirmed_loss_recovery_json TEXT`)},applied:`Confirmed worker-loss predecessor metadata (v42)`};function withLegacyWorkerLossRecovery(e){return e.replace(`  confirmed_loss_recovery_json TEXT,
`,``).replace(`  "confirmed_loss_recovery_json" text COLLATE "C",
`,``)}const fi=`state.schema.contentVersion`;var PostgresSchemaAdmissionUnavailableError=class extends Error{};function requireStatePostgresPhysicalFacts(e){let t=Pt(e);if(!t)throw new PostgresSchemaAdmissionUnavailableError(`Missing PostgreSQL physical schema admission`);return t}function prepareContentVersionQuery(e,t){return Wt(e,()=>{let n=A(e);if(!t)return n.selectFrom(`config_machine_state`).selectAll().where(`state_key`,`=`,fi);let r=n.selectFrom(`schema_meta`).select(`app_version`).where(`meta_key`,`=`,`primary`).as(`writer`);if(!N(e,`config_machine_state`))return n.selectFrom(r).selectAll().select(e=>e.val(null).as(`value_json`));let i=n.selectFrom(`config_machine_state`).selectAll().where(`state_key`,`=`,fi).as(`content`);if(!N(e,`schema_meta`))return n.selectFrom(i).selectAll();let a=n.selectNoFrom(e=>e.val(1).as(`singleton`)).as(`seed`);return n.selectFrom(a).leftJoin(i,e=>e.onTrue()).leftJoin(r,e=>e.onTrue()).selectAll(`content`).select(`writer.app_version`)})}const pi=It(e=>prepareContentVersionQuery(e,!1));It(e=>prepareContentVersionQuery(e,!0));function readStateSchemaContentVersion(e,t,n=readStateSchemaContentVersionRow,r){let i=readStateSchemaVersionFacts(e,n,r);return Math.max(t??i.userVersion,i.contentVersion)}function readStateSchemaMinReader(e){if(w(e))return requireStatePostgresPhysicalFacts(e).minReader;let t=readStateSchemaVersionFacts(e);return t.minReader??Math.max(t.userVersion,t.contentVersion)}function readStateSchemaVersionFacts(e,t=readStateSchemaContentVersionRow,n){let r=getStateSchemaVersionAdmission(e);if(r)return r;if(w(e))throw new PostgresSchemaAdmissionUnavailableError(`Missing PostgreSQL state schema admission; use the matching OpenClaw version or restore the matching PostgreSQL schema and anchor.`);let i=n??j(e)?.userVersion??D(e),a=N(e,`config_machine_state`)?t(e):void 0,o=parseStateSchemaContentVersion(a?.value_json),s=Math.max(i,o),c=s>42&&t!==readStateSchemaContentVersionRow?readStateSchemaContentVersionRow(e)?.min_reader:a?.min_reader,l=c??s;if(typeof l!=`number`||!hn(s,l))throw new M(`Invalid shared state min_reader in ${fi}.`);let u={userVersion:i,contentVersion:o,...c==null?{}:{minReader:l}};return rememberStateSchemaVersionAdmission(e,u),u}function readStateSchemaContentVersionRow(e){return pi(e)().rows[0]}function parseStateSchemaContentVersion(e){if(e===void 0)return 0;let t;try{t=e===null?null:JSON.parse(e)}catch(e){throw new M(`Invalid shared state schema content version in ${fi}.`,{cause:e})}if(typeof t!=`number`||!Number.isSafeInteger(t)||t<0)throw new M(`Invalid shared state schema content version in ${fi}.`);return t}function admitStateSchemaFacts(e,t,n=`runtime`){if(w(e))requireStatePostgresPhysicalFacts(e);else try{Ut(e,r=>{r>42&&assertSupportedStateSchemaVersion(e,t,{userVersion:r,contentVersion:r},void 0,n)})}catch(r){if(at(r))throw r;let i;try{i=D(e)}catch{throw it(r,t)}throw i>42&&(getStateSchemaVersionAdmission(e)?.minReader??i)>42?dt(`OpenClaw state database`,t,i,42,tt(e),n):it(r,t)}}function assertSupportedStateSchemaVersion(e,t,n,r,i=`runtime`){let a=n?.userVersion;try{a??=getStateSchemaVersionAdmission(e)?.userVersion??(w(e)?requireStatePostgresPhysicalFacts(e).version:j(e)?.userVersion??D(e));let n=readStateSchemaVersionFacts(e,r,a),o=Math.max(a,n.contentVersion),s=n.minReader??o;if(s>42){let n=dt(`OpenClaw state database`,t,o,42,tt(e),i);throw n.message+=` Minimum reader schema version is ${s}.`,n}return a}catch(n){throw!w(e)&&!at(n)&&a!==void 0&&a>42?dt(`OpenClaw state database`,t,a,42,tt(e),i):it(n,t)}}function withPostgresSchemaAdmissionRetry(e,t,n){try{return t()}catch(r){if(!(r instanceof PostgresSchemaAdmissionUnavailableError)||!w(e)||n?.()===!1||!e.isOpen||e.isTransaction)throw r;let i=Math.min(Date.now()+1e3,wn()??1/0),a=performance.now()+Math.max(0,i-Date.now()),o=new Int32Array(new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT));return xn({deadlineAtMs:i},()=>{for(let s=10;;s=Math.min(s*2,100)){bn();let c=Math.min(a-performance.now(),i-Date.now());if(c<=0||(Atomics.wait(o,0,0,Math.min(s,c)),bn(),performance.now()>=a||Date.now()>=i)||n?.()===!1||!e.isOpen||e.isTransaction)throw r;try{if(!Pt(e,{refresh:!0}))continue;return t()}catch(t){if(t instanceof ye&&(performance.now()>=a||Date.now()>=i))throw r;if(!(t instanceof PostgresSchemaAdmissionUnavailableError)||n?.()===!1||!e.isOpen||e.isTransaction)throw t}}})}}const mi=18e5,hi=3e5;function isUnfencedUpdateDriver(e){let t=typeof e==`string`?cr(e):null;return t!==null&&`${t.major}.${t.minor}.${t.patch}`==`2026.9.2`}function readStateSchemaPublicationBlocker(e,t=Date.now()){if(!N(e,`update_runs`))return;let n=F(e,A(e).selectFrom(`update_runs`).select([`run_id`,`before_json`,`status`,`updated_at_ms`,`finished_at_ms`]).where(e=>e.or([e.and([e(`status`,`=`,`running`),e(`updated_at_ms`,`>=`,t-mi)]),e.and([e(`status`,`!=`,`running`),e.or([e(`finished_at_ms`,`>`,t-hi),e(`finished_at_ms`,`is`,null)])])])).orderBy(`run_id`)).rows,r;for(let e of n){let t=JSON.parse(e.before_json);if(!L(t)||typeof t.version!=`string`||!isUnfencedUpdateDriver(t.version))continue;let n=e.status===`running`?e.updated_at_ms+mi+1:e.finished_at_ms===null?null:e.finished_at_ms+hi;(!r||n===null||r.publishAfterMs!==null&&n>r.publishAfterMs)&&(r={runId:e.run_id,updaterVersion:t.version,publishAfterMs:n})}return r}function resolveStateSchemaVersionToPublish(e,t=42){let n=D(e);if(n>42)return n;let r=n<42&&readStateSchemaPublicationBlocker(e)!==void 0;if(r&&!N(e,`config_machine_state`))throw Error(`Shared state schema publication cannot be deferred without config_machine_state.`);r||t<42?writeStateSchemaContentVersion(e,t):advanceStateSchemaContentVersion(e,{toVersion:42});let i=r?n:42;return i===n?r&&Bt(e):Ke(e,i),publishStateSchemaVersionAdmission(e,{userVersion:i,contentVersion:42,...t<42?{minReader:t}:{}}),i}function stateReaderFloor(e,t,n){if(w(e))return{};let r=n<t;return r&&O(e,`config_machine_state`,`min_reader INTEGER`),r||k(e,`config_machine_state`,`min_reader`)?{min_reader:r?n:null}:{}}function writeStateSchemaContentVersion(e,t=42){if(!w(e)&&readStateSchemaContentVersion(e)>42)return;let n=stateReaderFloor(e,42,t);F(e,A(e).insertInto(`config_machine_state`).values({state_key:fi,value_json:`42`,...n,updated_at_ms:Date.now()}).onConflict(e=>e.column(`state_key`).doUpdateSet({value_json:`42`,...n,updated_at_ms:Date.now()}).where(e=>e.or([e(`config_machine_state.value_json`,`!=`,`42`),...n.min_reader===void 0?[]:n.min_reader===null?[e(`config_machine_state.min_reader`,`is not`,null)]:[e(`config_machine_state.min_reader`,`is`,null),e(`config_machine_state.min_reader`,`!=`,n.min_reader)]]))))}function advanceStateSchemaContentVersion(e,t){if(!N(e,`config_machine_state`))return;let n=stateReaderFloor(e,t.toVersion,t.minReader??t.toVersion);F(e,A(e).updateTable(`config_machine_state`).set({value_json:String(t.toVersion),...n}).where(`state_key`,`=`,fi).$if(t.fromVersion!==void 0,e=>e.where(`value_json`,`=`,String(t.fromVersion))))}const Z={get eagerSql(){let e=`-- Generated runtime DDL; the owner supplies search_path and the transaction.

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
`}];return Object.defineProperty(this,"fragments",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get expectedCatalog(){let requiredColumn=(e,t)=>({name:e,type:t,nullable:!1,identity:!1,default:null}),nullableColumn=(e,t)=>({name:e,type:t,nullable:!0,identity:!1,default:null}),e=en([{name:`acp_replay_events`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`seq`,`bigint`),requiredColumn(`at`,`bigint`),requiredColumn(`session_key`,`text`),nullableColumn(`run_id`,`text`),requiredColumn(`update_json`,`text`),{name:`estimated_bytes`,type:`bigint`,nullable:!1,identity:!1,default:`0`}],pk:[`session_id`,`seq`],unique:[],foreignKeys:[{columns:[`session_id`],target:`acp_replay_sessions`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`acp_replay_sessions`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`cwd`,`text`),requiredColumn(`complete`,`bigint`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`),requiredColumn(`next_seq`,`bigint`),{name:`estimated_bytes`,type:`bigint`,nullable:!1,identity:!1,default:`0`}],pk:[`session_id`],unique:[],foreignKeys:[],indexes:3,checks:0},{name:`acp_sessions`,columns:[requiredColumn(`session_key`,`text`),nullableColumn(`session_id`,`text`),requiredColumn(`backend`,`text`),requiredColumn(`agent`,`text`),requiredColumn(`runtime_session_name`,`text`),nullableColumn(`identity_json`,`text`),nullableColumn(`resume_agent_session_id`,`text`),nullableColumn(`resume_acpx_session_id`,`text`),requiredColumn(`mode`,`text`),nullableColumn(`runtime_options_json`,`text`),nullableColumn(`cwd`,`text`),requiredColumn(`state`,`text`),requiredColumn(`last_activity_at`,`bigint`),nullableColumn(`last_error`,`text`),requiredColumn(`updated_at`,`bigint`)],pk:[`session_key`],unique:[],foreignKeys:[],indexes:5,checks:0},{name:`agent_database_leases`,columns:[requiredColumn(`lease_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`path`,`text`),requiredColumn(`owner_pid`,`bigint`),nullableColumn(`owner_start_time`,`bigint`),requiredColumn(`opened_at`,`bigint`),nullableColumn(`provenance`,`text`)],pk:[`lease_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`agent_databases`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`path`,`text`),requiredColumn(`schema_version`,`bigint`),requiredColumn(`last_seen_at`,`bigint`),nullableColumn(`size_bytes`,`bigint`)],pk:[`agent_id`,`path`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`agent_deletion_journal`,columns:[requiredColumn(`agent_id`,`text`),{name:`operation_id`,type:`text`,nullable:!1,identity:!1,default:`''`},nullableColumn(`phase`,`text`),requiredColumn(`agent_dir`,`text`),requiredColumn(`workspace_dir`,`text`),requiredColumn(`sessions_dir`,`text`),{name:`database_paths_json`,type:`text`,nullable:!1,identity:!1,default:`'[]'`},{name:`cleanup_paths_json`,type:`text`,nullable:!1,identity:!1,default:`'[]'`},requiredColumn(`created_at`,`bigint`),{name:`cleanup_completed`,type:`bigint`,nullable:!1,identity:!1,default:`0`},{name:`delete_files`,type:`bigint`,nullable:!1,identity:!1,default:`1`}],pk:[`agent_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`agent_provenance`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`created_via`,`text`),nullableColumn(`creator_agent_id`,`text`),requiredColumn(`created_at_ms`,`bigint`)],pk:[`agent_id`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`apns_registration_tombstones`,columns:[requiredColumn(`node_id`,`text`),requiredColumn(`deleted_at_ms`,`bigint`)],pk:[`node_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`apns_registrations`,columns:[requiredColumn(`node_id`,`text`),requiredColumn(`transport`,`text`),nullableColumn(`token`,`text`),nullableColumn(`relay_handle`,`text`),nullableColumn(`send_grant`,`text`),nullableColumn(`installation_id`,`text`),nullableColumn(`relay_origin`,`text`),requiredColumn(`topic`,`text`),requiredColumn(`environment`,`text`),nullableColumn(`distribution`,`text`),nullableColumn(`token_debug_suffix`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`node_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`audit_events`,columns:[{name:`sequence`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`event_id`,`text`),requiredColumn(`source_id`,`text`),{name:`schema_version`,type:`bigint`,nullable:!1,identity:!1,default:`1`},requiredColumn(`source_sequence`,`bigint`),requiredColumn(`occurred_at`,`bigint`),requiredColumn(`kind`,`text`),requiredColumn(`action`,`text`),requiredColumn(`status`,`text`),nullableColumn(`error_code`,`text`),requiredColumn(`actor_type`,`text`),requiredColumn(`actor_id`,`text`),nullableColumn(`agent_id`,`text`),nullableColumn(`session_key`,`text`),nullableColumn(`session_id`,`text`),nullableColumn(`run_id`,`text`),nullableColumn(`tool_call_id`,`text`),nullableColumn(`tool_name`,`text`),nullableColumn(`direction`,`text`),nullableColumn(`channel`,`text`),nullableColumn(`conversation_kind`,`text`),nullableColumn(`message_outcome`,`text`),nullableColumn(`reason_code`,`text`),nullableColumn(`delivery_kind`,`text`),nullableColumn(`failure_stage`,`text`),nullableColumn(`duration_ms`,`bigint`),nullableColumn(`result_count`,`bigint`),nullableColumn(`account_ref`,`text`),nullableColumn(`conversation_ref`,`text`),nullableColumn(`message_ref`,`text`),nullableColumn(`target_ref`,`text`)],pk:[`sequence`],unique:[[`event_id`],[`source_id`]],foreignKeys:[],indexes:11,checks:0},{name:`audit_identity_keys`,columns:[{name:`id`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`key_id`,`text`),requiredColumn(`key`,`bytea`),requiredColumn(`created_at`,`bigint`)],pk:[`id`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`backup_runs`,columns:[requiredColumn(`id`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`archive_path`,`text`),requiredColumn(`status`,`text`),requiredColumn(`manifest_json`,`text`)],pk:[`id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`capture_blobs`,columns:[requiredColumn(`blob_id`,`text`),nullableColumn(`content_type`,`text`),requiredColumn(`encoding`,`text`),requiredColumn(`size_bytes`,`bigint`),requiredColumn(`sha256`,`text`),requiredColumn(`data`,`bytea`),requiredColumn(`created_at`,`bigint`)],pk:[`blob_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`capture_events`,columns:[{name:`id`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`session_id`,`text`),requiredColumn(`ts`,`bigint`),requiredColumn(`source_scope`,`text`),requiredColumn(`source_process`,`text`),requiredColumn(`protocol`,`text`),requiredColumn(`direction`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`flow_id`,`text`),nullableColumn(`method`,`text`),nullableColumn(`host`,`text`),nullableColumn(`path`,`text`),nullableColumn(`status`,`bigint`),nullableColumn(`close_code`,`bigint`),nullableColumn(`content_type`,`text`),nullableColumn(`headers_json`,`text`),nullableColumn(`data_text`,`text`),nullableColumn(`data_blob_id`,`text`),nullableColumn(`data_sha256`,`text`),nullableColumn(`error_text`,`text`),nullableColumn(`meta_json`,`text`)],pk:[`id`],unique:[],foreignKeys:[{columns:[`data_blob_id`],target:`capture_blobs`,targetColumns:[`blob_id`],onUpdate:`NO ACTION`,onDelete:`SET NULL`,deferrable:!1,deferred:!1},{columns:[`session_id`],target:`capture_sessions`,targetColumns:[`id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:3,checks:0},{name:`capture_sessions`,columns:[requiredColumn(`id`,`text`),requiredColumn(`started_at`,`bigint`),nullableColumn(`ended_at`,`bigint`),requiredColumn(`mode`,`text`),requiredColumn(`source_scope`,`text`),requiredColumn(`source_process`,`text`),nullableColumn(`proxy_url`,`text`)],pk:[`id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`channel_ingress_events`,columns:[requiredColumn(`queue_name`,`text`),requiredColumn(`event_id`,`text`),requiredColumn(`channel_id`,`text`),requiredColumn(`account_id`,`text`),requiredColumn(`status`,`text`),nullableColumn(`lane_key`,`text`),requiredColumn(`payload_json`,`text`),nullableColumn(`metadata_json`,`text`),requiredColumn(`received_at`,`bigint`),requiredColumn(`updated_at`,`bigint`),nullableColumn(`claim_token`,`text`),nullableColumn(`claim_owner`,`text`),nullableColumn(`claimed_at`,`bigint`),{name:`attempts`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`last_attempt_at`,`bigint`),nullableColumn(`last_error`,`text`),nullableColumn(`failed_reason`,`text`),nullableColumn(`failed_at`,`bigint`),nullableColumn(`completed_at`,`bigint`),nullableColumn(`completed_metadata_json`,`text`)],pk:[`queue_name`,`event_id`],unique:[],foreignKeys:[],indexes:4,checks:0},{name:`channel_pairing_allow_entries`,columns:[requiredColumn(`channel_key`,`text`),requiredColumn(`account_id`,`text`),requiredColumn(`entry`,`text`),requiredColumn(`sort_order`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`channel_key`,`account_id`,`entry`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`channel_pairing_requests`,columns:[requiredColumn(`channel_key`,`text`),requiredColumn(`account_id`,`text`),requiredColumn(`request_id`,`text`),requiredColumn(`code`,`text`),requiredColumn(`created_at`,`text`),requiredColumn(`last_seen_at`,`text`),nullableColumn(`meta_json`,`text`)],pk:[`channel_key`,`account_id`,`request_id`],unique:[],foreignKeys:[],indexes:3,checks:0},{name:`clawhub_promotion_claims`,columns:[requiredColumn(`slug`,`text`),nullableColumn(`provider`,`text`),requiredColumn(`model_keys_json`,`text`),requiredColumn(`ends_at_ms`,`bigint`),requiredColumn(`claimed_at_ms`,`bigint`)],pk:[`slug`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`config_health_entries`,columns:[requiredColumn(`config_path`,`text`),nullableColumn(`last_known_good_json`,`text`),nullableColumn(`last_promoted_good_json`,`text`),nullableColumn(`last_observed_suspicious_signature`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`config_path`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`config_machine_state`,columns:[requiredColumn(`state_key`,`text`),requiredColumn(`value_json`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`state_key`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`config_revision_keys`,columns:[{name:`id`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`hmac_key`,`bytea`)],pk:[`id`],unique:[],foreignKeys:[],indexes:1,checks:2},{name:`cron_job_runtime_authorities`,columns:[requiredColumn(`store_key`,`text`),requiredColumn(`job_id`,`text`),nullableColumn(`authority_json`,`text`),nullableColumn(`authority_input_fingerprint`,`text`),requiredColumn(`recovery_required`,`bigint`)],pk:[`store_key`,`job_id`],unique:[],foreignKeys:[{columns:[`store_key`,`job_id`],target:`cron_jobs`,targetColumns:[`store_key`,`job_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`cron_job_scratch`,columns:[requiredColumn(`store_key`,`text`),requiredColumn(`job_id`,`text`),nullableColumn(`content`,`text`),requiredColumn(`revision`,`bigint`),nullableColumn(`source_sha256`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`store_key`,`job_id`],unique:[],foreignKeys:[],indexes:2,checks:2},{name:`cron_jobs`,columns:[requiredColumn(`store_key`,`text`),requiredColumn(`job_id`,`text`),nullableColumn(`declaration_key`,`text`),nullableColumn(`owner_agent_id`,`text`),requiredColumn(`name`,`text`),nullableColumn(`description`,`text`),requiredColumn(`enabled`,`bigint`),nullableColumn(`agent_id`,`text`),requiredColumn(`payload_kind`,`text`),requiredColumn(`job_json`,`text`),nullableColumn(`grant_definition_revision`,`text`),nullableColumn(`grant_definition_generation`,`bigint`),nullableColumn(`grant_definition_updated_at`,`bigint`),{name:`state_json`,type:`text`,nullable:!1,identity:!1,default:`'{}'`},nullableColumn(`runtime_updated_at_ms`,`bigint`),nullableColumn(`schedule_identity`,`text`),{name:`sort_order`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`updated_at`,`bigint`)],pk:[`store_key`,`job_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`cron_run_receipts`,columns:[requiredColumn(`cursor_id`,`bigint`),requiredColumn(`receipt_id`,`text`),requiredColumn(`store_key`,`text`),requiredColumn(`job_id`,`text`),requiredColumn(`config_revision`,`text`),requiredColumn(`agent_id`,`text`),nullableColumn(`request_run_id`,`text`),{name:`delivery_attempt_state`,type:`text`,nullable:!1,identity:!1,default:`'unknown'`},requiredColumn(`status`,`text`),requiredColumn(`owner_pid`,`bigint`),nullableColumn(`owner_start_time`,`bigint`),requiredColumn(`started_at_ms`,`bigint`),nullableColumn(`finished_at_ms`,`bigint`),nullableColumn(`error_text`,`text`)],pk:[`receipt_id`],unique:[],foreignKeys:[],indexes:4,checks:3},{name:`cron_run_trigger_state_retirements`,columns:[requiredColumn(`receipt_id`,`text`)],pk:[`receipt_id`],unique:[],foreignKeys:[{columns:[`receipt_id`],target:`cron_run_receipts`,targetColumns:[`receipt_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`current_conversation_bindings`,columns:[requiredColumn(`binding_key`,`text`),requiredColumn(`binding_id`,`text`),requiredColumn(`target_session_key`,`text`),requiredColumn(`channel`,`text`),requiredColumn(`account_id`,`text`),requiredColumn(`conversation_kind`,`text`),nullableColumn(`parent_conversation_id`,`text`),requiredColumn(`conversation_id`,`text`),requiredColumn(`target_kind`,`text`),requiredColumn(`status`,`text`),requiredColumn(`bound_at`,`bigint`),nullableColumn(`expires_at`,`bigint`),nullableColumn(`metadata_json`,`text`),requiredColumn(`record_json`,`text`),requiredColumn(`updated_at`,`bigint`)],pk:[`binding_key`],unique:[],foreignKeys:[],indexes:4,checks:0},{name:`delivery_queue_entries`,columns:[requiredColumn(`queue_name`,`text`),requiredColumn(`id`,`text`),requiredColumn(`status`,`text`),nullableColumn(`entry_kind`,`text`),nullableColumn(`session_key`,`text`),nullableColumn(`channel`,`text`),nullableColumn(`target`,`text`),nullableColumn(`account_id`,`text`),{name:`retry_count`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`last_attempt_at`,`bigint`),nullableColumn(`last_error`,`text`),nullableColumn(`recovery_state`,`text`),nullableColumn(`platform_send_started_at`,`bigint`),requiredColumn(`entry_json`,`text`),nullableColumn(`retention_id_prefix`,`text`),nullableColumn(`retention_max_age_ms`,`bigint`),nullableColumn(`retention_max_entries`,`bigint`),requiredColumn(`enqueued_at`,`bigint`),requiredColumn(`updated_at`,`bigint`),nullableColumn(`failed_at`,`bigint`)],pk:[`queue_name`,`id`],unique:[],foreignKeys:[],indexes:6,checks:0},{name:`device_bootstrap_tokens`,columns:[requiredColumn(`token_key`,`text`),requiredColumn(`token`,`text`),nullableColumn(`setup_id`,`text`),requiredColumn(`ts`,`bigint`),nullableColumn(`device_id`,`text`),nullableColumn(`public_key`,`text`),nullableColumn(`profile_json`,`text`),nullableColumn(`redeemed_profile_json`,`text`),nullableColumn(`pending_profile_json`,`text`),requiredColumn(`issued_at_ms`,`bigint`),nullableColumn(`last_used_at_ms`,`bigint`)],pk:[`token_key`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`device_pair_setup_completions`,columns:[requiredColumn(`setup_id`,`text`),requiredColumn(`device_id`,`text`),nullableColumn(`device_name`,`text`),requiredColumn(`access`,`text`),requiredColumn(`completed_at_ms`,`bigint`),requiredColumn(`delivery_state`,`text`),requiredColumn(`retain_until_ms`,`bigint`)],pk:[`setup_id`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`device_pairing_browser_requests`,columns:[requiredColumn(`request_id`,`text`),requiredColumn(`code`,`text`),requiredColumn(`device_id`,`text`),requiredColumn(`public_key`,`text`),nullableColumn(`remote_ip`,`text`),nullableColumn(`user_agent`,`text`),nullableColumn(`origin`,`text`),requiredColumn(`status`,`text`),nullableColumn(`approved_token_sha256`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`expires_at_ms`,`bigint`)],pk:[`request_id`],unique:[[`code`],[`device_id`]],foreignKeys:[],indexes:3,checks:1},{name:`device_pairing_join_codes`,columns:[nullableColumn(`shortcode`,`text`),nullableColumn(`payload_json`,`text`),nullableColumn(`created_at_ms`,`bigint`),nullableColumn(`expires_at_ms`,`bigint`)],pk:[],unique:[],foreignKeys:[],indexes:0,checks:0},{name:`device_pairing_paired`,columns:[requiredColumn(`device_id`,`text`),requiredColumn(`public_key`,`text`),nullableColumn(`display_name`,`text`),nullableColumn(`operator_label`,`text`),nullableColumn(`platform`,`text`),nullableColumn(`device_family`,`text`),nullableColumn(`client_id`,`text`),nullableColumn(`client_mode`,`text`),nullableColumn(`browser_origin`,`text`),nullableColumn(`role`,`text`),nullableColumn(`roles_json`,`text`),nullableColumn(`scopes_json`,`text`),nullableColumn(`approved_scopes_json`,`text`),nullableColumn(`remote_ip`,`text`),nullableColumn(`tokens_json`,`text`),nullableColumn(`approved_via`,`text`),nullableColumn(`node_surface_json`,`text`),nullableColumn(`pending_node_surface_json`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`approved_at_ms`,`bigint`),nullableColumn(`last_seen_at_ms`,`bigint`),nullableColumn(`last_seen_reason`,`text`)],pk:[`device_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`device_pairing_pending`,columns:[requiredColumn(`request_id`,`text`),requiredColumn(`device_id`,`text`),requiredColumn(`public_key`,`text`),nullableColumn(`display_name`,`text`),nullableColumn(`platform`,`text`),nullableColumn(`device_family`,`text`),nullableColumn(`client_id`,`text`),nullableColumn(`client_mode`,`text`),nullableColumn(`browser_origin`,`text`),nullableColumn(`role`,`text`),nullableColumn(`roles_json`,`text`),nullableColumn(`scopes_json`,`text`),nullableColumn(`remote_ip`,`text`),nullableColumn(`silent`,`bigint`),nullableColumn(`is_repair`,`bigint`),requiredColumn(`ts`,`bigint`),nullableColumn(`refreshed_at_ms`,`bigint`)],pk:[`request_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`diagnostic_events`,columns:[requiredColumn(`scope`,`text`),requiredColumn(`event_key`,`text`),requiredColumn(`payload_json`,`text`),requiredColumn(`created_at`,`bigint`),{name:`sequence`,type:`bigint`,nullable:!1,identity:!1,default:`0`}],pk:[`scope`,`event_key`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`durable_background_processes`,columns:[requiredColumn(`id`,`text`),requiredColumn(`record_json`,`text`)],pk:[`id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`exec_approvals_config`,columns:[requiredColumn(`config_key`,`text`),requiredColumn(`raw_json`,`text`),nullableColumn(`socket_path`,`text`),requiredColumn(`has_socket_token`,`bigint`),nullableColumn(`default_security`,`text`),nullableColumn(`default_ask`,`text`),nullableColumn(`default_ask_fallback`,`text`),nullableColumn(`auto_allow_skills`,`bigint`),requiredColumn(`agent_count`,`bigint`),requiredColumn(`allowlist_count`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`config_key`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`execution_decision_facts`,columns:[requiredColumn(`cursor_id`,`bigint`),requiredColumn(`receipt_id`,`text`),requiredColumn(`context_id`,`text`),requiredColumn(`execution_id`,`text`),requiredColumn(`run_id`,`text`),nullableColumn(`action_id`,`text`),requiredColumn(`action_family`,`text`),requiredColumn(`decision_outcome`,`text`),requiredColumn(`coverage_state`,`text`),requiredColumn(`reason_code`,`text`),requiredColumn(`owner`,`text`),requiredColumn(`source_ref`,`text`),requiredColumn(`occurred_at`,`bigint`),requiredColumn(`receipt_bytes`,`bigint`),requiredColumn(`receipt_json`,`text`)],pk:[`receipt_id`],unique:[[`occurred_at`,`receipt_id`]],foreignKeys:[],indexes:5,checks:14},{name:`execution_identity_contexts`,columns:[requiredColumn(`context_id`,`text`),requiredColumn(`execution_id`,`text`),requiredColumn(`run_id`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`coverage_state`,`text`),requiredColumn(`context_bytes`,`bigint`),requiredColumn(`context_json`,`text`)],pk:[`context_id`],unique:[[`execution_id`],[`created_at`,`context_id`]],foreignKeys:[],indexes:4,checks:7},{name:`execution_owner_lifecycle_bindings`,columns:[requiredColumn(`owner_kind`,`text`),requiredColumn(`owner_id`,`text`),requiredColumn(`context_id`,`text`),requiredColumn(`execution_id`,`text`)],pk:[`owner_kind`,`owner_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`flow_runs`,columns:[requiredColumn(`flow_id`,`text`),nullableColumn(`shape`,`text`),{name:`sync_mode`,type:`text`,nullable:!1,identity:!1,default:`'managed'`},requiredColumn(`owner_key`,`text`),nullableColumn(`requester_origin_json`,`text`),nullableColumn(`controller_id`,`text`),{name:`revision`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`status`,`text`),requiredColumn(`notify_policy`,`text`),requiredColumn(`goal`,`text`),nullableColumn(`current_step`,`text`),nullableColumn(`blocked_task_id`,`text`),nullableColumn(`blocked_summary`,`text`),nullableColumn(`state_json`,`text`),nullableColumn(`wait_json`,`text`),nullableColumn(`cancel_requested_at`,`bigint`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`),nullableColumn(`ended_at`,`bigint`)],pk:[`flow_id`],unique:[],foreignKeys:[],indexes:4,checks:0},{name:`gateway_boot_lifecycle`,columns:[requiredColumn(`boot_id`,`text`),requiredColumn(`pid`,`bigint`),requiredColumn(`started_at_ms`,`bigint`),nullableColumn(`completed_at_ms`,`bigint`),nullableColumn(`outcome`,`text`),nullableColumn(`startup_reason`,`text`),nullableColumn(`reason`,`text`)],pk:[`boot_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`gateway_restart_handoff`,columns:[requiredColumn(`handoff_key`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`version`,`bigint`),requiredColumn(`intent_id`,`text`),requiredColumn(`pid`,`bigint`),nullableColumn(`process_instance_id`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`expires_at`,`bigint`),nullableColumn(`reason`,`text`),nullableColumn(`restart_trace_started_at`,`bigint`),nullableColumn(`restart_trace_last_at`,`bigint`),requiredColumn(`source`,`text`),requiredColumn(`restart_kind`,`text`),requiredColumn(`supervisor_mode`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`handoff_key`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`gateway_restart_intent`,columns:[requiredColumn(`intent_key`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`pid`,`bigint`),requiredColumn(`created_at`,`bigint`),nullableColumn(`reason`,`text`),nullableColumn(`force`,`bigint`),nullableColumn(`wait_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`intent_key`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`gateway_restart_sentinel`,columns:[requiredColumn(`sentinel_key`,`text`),requiredColumn(`version`,`bigint`),requiredColumn(`kind`,`text`),requiredColumn(`status`,`text`),requiredColumn(`ts`,`bigint`),nullableColumn(`session_key`,`text`),nullableColumn(`thread_id`,`text`),nullableColumn(`delivery_channel`,`text`),nullableColumn(`delivery_to`,`text`),nullableColumn(`delivery_account_id`,`text`),nullableColumn(`message`,`text`),nullableColumn(`continuation_json`,`text`),nullableColumn(`doctor_hint`,`text`),nullableColumn(`stats_json`,`text`),requiredColumn(`payload_json`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`sentinel_key`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`github_personal_publication_requests`,columns:[requiredColumn(`request_id`,`text`),requiredColumn(`owner_profile_id`,`text`),requiredColumn(`connection_generation`,`text`),requiredColumn(`idempotency_key`,`text`),requiredColumn(`request_digest`,`text`),requiredColumn(`session_id`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`worktree_id`,`text`),requiredColumn(`repository_fingerprint`,`text`),requiredColumn(`identity_source`,`text`),requiredColumn(`identity_profile_id`,`text`),requiredColumn(`identity_account_id`,`bigint`),requiredColumn(`identity_login`,`text`),nullableColumn(`title`,`text`),nullableColumn(`body`,`text`),requiredColumn(`status`,`text`),nullableColumn(`gateway_instance_id`,`text`),nullableColumn(`execution_id`,`text`),nullableColumn(`last_effect`,`text`),nullableColumn(`effect_state`,`text`),requiredColumn(`push_repository`,`text`),requiredColumn(`repository`,`text`),requiredColumn(`branch`,`text`),requiredColumn(`base_branch`,`text`),requiredColumn(`source_head_commit`,`text`),requiredColumn(`source_index_tree`,`text`),requiredColumn(`workspace_tree`,`text`),nullableColumn(`head_commit`,`text`),nullableColumn(`pull_request_url`,`text`),nullableColumn(`error_code`,`text`),nullableColumn(`next_action`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),nullableColumn(`reported_at_ms`,`bigint`),nullableColumn(`draft`,`bigint`)],pk:[`request_id`],unique:[[`owner_profile_id`,`session_id`,`idempotency_key`]],foreignKeys:[],indexes:4,checks:37},{name:`github_publication_requests`,columns:[requiredColumn(`request_id`,`text`),requiredColumn(`idempotency_key`,`text`),requiredColumn(`request_digest`,`text`),requiredColumn(`session_id`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`worktree_id`,`text`),requiredColumn(`repository_fingerprint`,`text`),nullableColumn(`claim_id`,`text`),nullableColumn(`run_id`,`text`),nullableColumn(`environment_id`,`text`),nullableColumn(`owner_epoch`,`bigint`),nullableColumn(`placement_generation`,`bigint`),requiredColumn(`identity_source`,`text`),nullableColumn(`identity_profile_id`,`text`),requiredColumn(`identity_account_id`,`bigint`),requiredColumn(`identity_login`,`text`),nullableColumn(`title`,`text`),nullableColumn(`body`,`text`),requiredColumn(`status`,`text`),nullableColumn(`gateway_instance_id`,`text`),nullableColumn(`repository`,`text`),requiredColumn(`branch`,`text`),nullableColumn(`base_branch`,`text`),nullableColumn(`source_head_commit`,`text`),nullableColumn(`source_index_tree`,`text`),nullableColumn(`workspace_tree`,`text`),nullableColumn(`head_commit`,`text`),nullableColumn(`pull_request_url`,`text`),nullableColumn(`error_code`,`text`),nullableColumn(`next_action`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),nullableColumn(`reported_at_ms`,`bigint`),nullableColumn(`draft`,`bigint`)],pk:[`request_id`],unique:[[`session_id`,`idempotency_key`]],foreignKeys:[],indexes:3,checks:9},{name:`github_publication_session_lifecycles`,columns:[requiredColumn(`publication_kind`,`text`),requiredColumn(`request_id`,`text`),nullableColumn(`lifecycle_revision`,`text`),nullableColumn(`requester_authority_json`,`text`)],pk:[`publication_kind`,`request_id`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`github_repository_publication_requests`,columns:[requiredColumn(`request_id`,`text`),nullableColumn(`owner_profile_id`,`text`),nullableColumn(`connection_generation`,`text`),requiredColumn(`idempotency_key`,`text`),requiredColumn(`request_digest`,`text`),requiredColumn(`session_id`,`text`),nullableColumn(`session_lifecycle_revision`,`text`),nullableColumn(`requester_authority_json`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`workspace_id`,`text`),nullableColumn(`checkpoint_ref`,`text`),nullableColumn(`checkpoint_digest`,`text`),nullableColumn(`claim_id`,`text`),nullableColumn(`run_id`,`text`),nullableColumn(`environment_id`,`text`),nullableColumn(`owner_epoch`,`bigint`),nullableColumn(`placement_generation`,`bigint`),requiredColumn(`identity_source`,`text`),nullableColumn(`identity_profile_id`,`text`),requiredColumn(`identity_account_id`,`bigint`),requiredColumn(`identity_login`,`text`),nullableColumn(`title`,`text`),nullableColumn(`body`,`text`),requiredColumn(`status`,`text`),nullableColumn(`gateway_instance_id`,`text`),nullableColumn(`execution_id`,`text`),nullableColumn(`last_effect`,`text`),nullableColumn(`effect_state`,`text`),nullableColumn(`push_repository`,`text`),nullableColumn(`repository`,`text`),requiredColumn(`branch`,`text`),nullableColumn(`base_branch`,`text`),nullableColumn(`source_head_commit`,`text`),nullableColumn(`source_index_tree`,`text`),nullableColumn(`workspace_tree`,`text`),nullableColumn(`previous_head_commit`,`text`),nullableColumn(`pushed_head_commit`,`text`),nullableColumn(`head_commit`,`text`),nullableColumn(`pull_request_url`,`text`),nullableColumn(`error_code`,`text`),nullableColumn(`next_action`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),nullableColumn(`reported_at_ms`,`bigint`),nullableColumn(`draft`,`bigint`)],pk:[`request_id`],unique:[],foreignKeys:[],indexes:3,checks:7},{name:`local_workspace_manifest_nodes`,columns:[requiredColumn(`worktree_id`,`text`),requiredColumn(`path`,`text`),requiredColumn(`node_json`,`text`)],pk:[`worktree_id`,`path`],unique:[],foreignKeys:[{columns:[`worktree_id`],target:`local_workspace_projections`,targetColumns:[`worktree_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`local_workspace_projections`,columns:[requiredColumn(`worktree_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`session_id`,`text`),nullableColumn(`lifecycle_revision`,`text`),requiredColumn(`projection_path`,`text`),requiredColumn(`base_commit`,`text`),requiredColumn(`source_paths_json`,`text`),nullableColumn(`baseline_json`,`text`),nullableColumn(`baseline_ref`,`text`),nullableColumn(`pending_ref`,`text`),nullableColumn(`pending_target`,`text`),nullableColumn(`paused_runtimes_json`,`text`),nullableColumn(`journal_json`,`text`),nullableColumn(`journal_pack`,`bytea`),{name:`revision`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`created_at_ms`,`bigint`),nullableColumn(`checkpoint_json`,`text`),nullableColumn(`tree_root_digest`,`bytea`),nullableColumn(`source_paths_digest`,`bytea`),nullableColumn(`canonical_fingerprints`,`bytea`),nullableColumn(`projection_fingerprints`,`bytea`)],pk:[`worktree_id`],unique:[[`projection_path`]],foreignKeys:[],indexes:2,checks:5},{name:`local_workspace_source_path_sets`,columns:[requiredColumn(`path_digest`,`bytea`),requiredColumn(`paths_zstd`,`bytea`),requiredColumn(`sweep_epoch`,`bigint`)],pk:[`path_digest`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`local_workspace_tree_packs`,columns:[requiredColumn(`tree_digest`,`bytea`),requiredColumn(`records_json`,`text`),requiredColumn(`children_json`,`text`),requiredColumn(`sweep_epoch`,`bigint`)],pk:[`tree_digest`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`macos_port_guardian_records`,columns:[{name:`pid`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`port`,`bigint`),requiredColumn(`command`,`text`),requiredColumn(`mode`,`text`),requiredColumn(`timestamp`,`double precision`)],pk:[`pid`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`managed_outgoing_image_records`,columns:[requiredColumn(`attachment_id`,`text`),requiredColumn(`session_key`,`text`),nullableColumn(`agent_id`,`text`),nullableColumn(`message_id`,`text`),requiredColumn(`created_at`,`text`),nullableColumn(`updated_at`,`text`),nullableColumn(`retention_class`,`text`),requiredColumn(`alt`,`text`),requiredColumn(`original_media_root`,`text`),requiredColumn(`original_media_id`,`text`),requiredColumn(`original_media_subdir`,`text`),requiredColumn(`original_content_type`,`text`),nullableColumn(`original_width`,`bigint`),nullableColumn(`original_height`,`bigint`),nullableColumn(`original_size_bytes`,`bigint`),nullableColumn(`original_filename`,`text`),requiredColumn(`record_json`,`text`),{name:`cleanup_pending`,type:`bigint`,nullable:!1,identity:!1,default:`0`}],pk:[`attachment_id`],unique:[],foreignKeys:[],indexes:5,checks:1},{name:`mcp_oauth_pending_authorizations`,columns:[requiredColumn(`state`,`text`),requiredColumn(`store_key`,`text`),requiredColumn(`create_time`,`bigint`)],pk:[`state`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`mcp_oauth_stores`,columns:[requiredColumn(`store_key`,`text`),requiredColumn(`format_version`,`bigint`),requiredColumn(`store_json`,`text`),requiredColumn(`updated_at`,`bigint`)],pk:[`store_key`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`meeting_transcript_sessions`,columns:[nullableColumn(`started_at_ms`,`bigint`),requiredColumn(`session_id`,`text`),requiredColumn(`started_at`,`text`),requiredColumn(`selector`,`text`),requiredColumn(`export_key`,`text`),requiredColumn(`session_slug`,`text`),requiredColumn(`provider_id`,`text`),nullableColumn(`title`,`text`),requiredColumn(`source_json`,`text`),nullableColumn(`source_account_id`,`text`),nullableColumn(`source_guild_id`,`text`),nullableColumn(`source_channel_id`,`text`),nullableColumn(`source_meeting_url`,`text`),nullableColumn(`source_thread_ts`,`text`),nullableColumn(`source_file_id`,`text`),nullableColumn(`stopped_at`,`text`),nullableColumn(`metadata_json`,`text`),nullableColumn(`metadata_agent_id`,`text`),{name:`export_manifest_json`,type:`text`,nullable:!1,identity:!1,default:`'{}'`},{name:`export_pending_json`,type:`text`,nullable:!1,identity:!1,default:`'[]'`},{name:`next_utterance_seq`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`session_id`,`started_at`],unique:[[`selector`]],foreignKeys:[],indexes:10,checks:3},{name:`meeting_transcript_summaries`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`session_started_at`,`text`),nullableColumn(`generated_at`,`text`),nullableColumn(`summary_json`,`text`),nullableColumn(`overview`,`text`),nullableColumn(`markdown`,`text`),requiredColumn(`utterance_count`,`bigint`)],pk:[`session_id`,`session_started_at`],unique:[],foreignKeys:[{columns:[`session_id`,`session_started_at`],target:`meeting_transcript_sessions`,targetColumns:[`session_id`,`started_at`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`meeting_transcript_utterances`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`session_started_at`,`text`),requiredColumn(`sequence`,`bigint`),nullableColumn(`utterance_id`,`text`),nullableColumn(`started_at`,`text`),nullableColumn(`ended_at`,`text`),nullableColumn(`speaker_id`,`text`),nullableColumn(`speaker_label`,`text`),requiredColumn(`text`,`text`),nullableColumn(`final`,`bigint`),nullableColumn(`metadata_json`,`text`)],pk:[`session_id`,`session_started_at`,`sequence`],unique:[],foreignKeys:[{columns:[`session_id`,`session_started_at`],target:`meeting_transcript_sessions`,targetColumns:[`session_id`,`started_at`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:2},{name:`migration_runs`,columns:[requiredColumn(`id`,`text`),requiredColumn(`started_at`,`bigint`),nullableColumn(`finished_at`,`bigint`),requiredColumn(`status`,`text`),requiredColumn(`report_json`,`text`)],pk:[`id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`migration_sources`,columns:[requiredColumn(`source_key`,`text`),requiredColumn(`migration_kind`,`text`),requiredColumn(`source_path`,`text`),requiredColumn(`target_table`,`text`),nullableColumn(`source_sha256`,`text`),nullableColumn(`source_size_bytes`,`bigint`),nullableColumn(`source_record_count`,`bigint`),requiredColumn(`last_run_id`,`text`),requiredColumn(`status`,`text`),requiredColumn(`imported_at`,`bigint`),{name:`removed_source`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`report_json`,`text`)],pk:[`source_key`],unique:[],foreignKeys:[{columns:[`last_run_id`],target:`migration_runs`,targetColumns:[`id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:3,checks:0},{name:`native_hook_relay_bridges`,columns:[requiredColumn(`relay_id`,`text`),requiredColumn(`pid`,`bigint`),requiredColumn(`hostname`,`text`),requiredColumn(`port`,`bigint`),requiredColumn(`token`,`text`),requiredColumn(`expires_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`relay_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`node_worker_launch_boots`,columns:[requiredColumn(`launch_id`,`text`),nullableColumn(`boot_id`,`text`)],pk:[`launch_id`],unique:[],foreignKeys:[{columns:[`launch_id`],target:`node_worker_launches`,targetColumns:[`launch_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:1},{name:`node_worker_launch_cleanup`,columns:[requiredColumn(`launch_id`,`text`),requiredColumn(`cleanup_mode`,`text`),nullableColumn(`lineage_settled`,`bigint`)],pk:[`launch_id`],unique:[],foreignKeys:[{columns:[`launch_id`],target:`node_worker_launches`,targetColumns:[`launch_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`node_worker_launch_containers`,columns:[requiredColumn(`launch_id`,`text`),nullableColumn(`container_json`,`text`)],pk:[`launch_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`node_worker_launch_process_scopes`,columns:[requiredColumn(`launch_id`,`text`),requiredColumn(`scope_kind`,`text`),nullableColumn(`descendants_reaped`,`bigint`)],pk:[`launch_id`],unique:[],foreignKeys:[{columns:[`launch_id`],target:`node_worker_launches`,targetColumns:[`launch_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`node_worker_launches`,columns:[requiredColumn(`launch_id`,`text`),requiredColumn(`plan_hash`,`text`),requiredColumn(`gateway_namespace`,`text`),requiredColumn(`environment_id`,`text`),requiredColumn(`session_id`,`text`),requiredColumn(`owner_epoch`,`bigint`),requiredColumn(`placement_generation`,`bigint`),requiredColumn(`run_id`,`text`),requiredColumn(`state`,`text`),requiredColumn(`supervisor_pid`,`bigint`),requiredColumn(`supervisor_start_time`,`bigint`),nullableColumn(`worker_pid`,`bigint`),nullableColumn(`worker_start_time`,`bigint`),nullableColumn(`result_json`,`text`),nullableColumn(`error_text`,`text`),nullableColumn(`completed_at_ms`,`bigint`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`launch_id`],unique:[],foreignKeys:[],indexes:2,checks:20},{name:`node_worker_prepared_workspaces`,columns:[requiredColumn(`preparation_key`,`text`),requiredColumn(`cache_key`,`text`),requiredColumn(`gateway_namespace`,`text`),requiredColumn(`workspace_dir`,`text`),requiredColumn(`home_dir`,`text`),requiredColumn(`source_manifest_ref`,`text`),requiredColumn(`prepared_manifest_ref`,`text`),requiredColumn(`state`,`text`),requiredColumn(`environment_id`,`text`),nullableColumn(`session_id`,`text`),nullableColumn(`session_key`,`text`),nullableColumn(`owner_epoch`,`bigint`),requiredColumn(`created_at_ms`,`bigint`),nullableColumn(`bound_at_ms`,`bigint`),nullableColumn(`retired_at_ms`,`bigint`)],pk:[`preparation_key`],unique:[[`workspace_dir`]],foreignKeys:[],indexes:2,checks:15},{name:`node_worker_turns`,columns:[requiredColumn(`turn_id`,`text`),requiredColumn(`owner_launch_id`,`text`),requiredColumn(`plan_hash`,`text`),requiredColumn(`run_id`,`text`),requiredColumn(`state`,`text`),nullableColumn(`result_json`,`text`),nullableColumn(`error_text`,`text`),nullableColumn(`completed_at_ms`,`bigint`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`turn_id`],unique:[],foreignKeys:[{columns:[`owner_launch_id`],target:`node_worker_launches`,targetColumns:[`launch_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:3,checks:10},{name:`official_external_plugin_catalog_snapshots`,columns:[requiredColumn(`feed_url`,`text`),requiredColumn(`body`,`text`),requiredColumn(`status`,`bigint`),nullableColumn(`etag`,`text`),nullableColumn(`last_modified`,`text`),requiredColumn(`checksum`,`text`),requiredColumn(`saved_at`,`text`),nullableColumn(`trust_mode`,`text`),nullableColumn(`trust_key_id`,`text`),nullableColumn(`trust_signature_count`,`bigint`),nullableColumn(`trust_threshold`,`bigint`),nullableColumn(`trust_verified_at`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`feed_url`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`operator_approval_execution_identities`,columns:[requiredColumn(`approval_id`,`text`),requiredColumn(`source_context_id`,`text`),requiredColumn(`source_execution_id`,`text`)],pk:[`approval_id`],unique:[],foreignKeys:[{columns:[`approval_id`],target:`operator_approvals`,targetColumns:[`approval_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`operator_approval_standing_grant_generations`,columns:[requiredColumn(`grant_id`,`text`),requiredColumn(`job_definition_generation`,`bigint`)],pk:[`grant_id`],unique:[],foreignKeys:[{columns:[`grant_id`],target:`operator_approval_standing_grants`,targetColumns:[`grant_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:1},{name:`operator_approval_standing_grants`,columns:[requiredColumn(`grant_id`,`text`),requiredColumn(`minted_by_approval_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`cron_job_id`,`text`),requiredColumn(`job_config_revision`,`text`),requiredColumn(`operation_binding`,`text`),requiredColumn(`created_at_ms`,`bigint`),nullableColumn(`expires_at_ms`,`bigint`),nullableColumn(`revoked_at_ms`,`bigint`),nullableColumn(`revoked_by`,`text`),nullableColumn(`last_used_at_ms`,`bigint`),{name:`use_count`,type:`bigint`,nullable:!1,identity:!1,default:`0`}],pk:[`grant_id`],unique:[],foreignKeys:[{columns:[`minted_by_approval_id`],target:`operator_approvals`,targetColumns:[`approval_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:6},{name:`operator_approvals`,columns:[requiredColumn(`cursor_id`,`bigint`),requiredColumn(`approval_id`,`text`),requiredColumn(`resolution_ref`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`status`,`text`),requiredColumn(`presentation_json`,`text`),nullableColumn(`requested_by_device_id`,`text`),nullableColumn(`requested_by_client_id`,`text`),{name:`requested_by_device_token_auth`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`reviewer_device_ids_json`,`text`),nullableColumn(`source_agent_id`,`text`),nullableColumn(`source_session_key`,`text`),nullableColumn(`source_session_id`,`text`),nullableColumn(`source_run_id`,`text`),nullableColumn(`source_tool_call_id`,`text`),nullableColumn(`source_tool_name`,`text`),requiredColumn(`audience_session_keys_json`,`text`),requiredColumn(`runtime_epoch`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`expires_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),nullableColumn(`decision`,`text`),nullableColumn(`terminal_reason`,`text`),nullableColumn(`resolved_at_ms`,`bigint`),nullableColumn(`resolver_kind`,`text`),nullableColumn(`resolver_id`,`text`),nullableColumn(`consumed_at_ms`,`bigint`),nullableColumn(`consumed_by`,`text`),nullableColumn(`requested_by_profile_id`,`text`)],pk:[`approval_id`],unique:[],foreignKeys:[],indexes:8,checks:16},{name:`outbound_media_provenance`,columns:[requiredColumn(`realpath`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`version`,`bigint`),requiredColumn(`sha256`,`text`),requiredColumn(`size_bytes`,`bigint`),requiredColumn(`created_at_ms`,`bigint`)],pk:[`realpath`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`outbound_message_execution_bindings`,columns:[requiredColumn(`event_id`,`text`),requiredColumn(`context_id`,`text`),requiredColumn(`execution_id`,`text`),requiredColumn(`run_id`,`text`)],pk:[`event_id`],unique:[],foreignKeys:[{columns:[`event_id`],target:`audit_events`,targetColumns:[`event_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:3},{name:`outbound_message_progress`,columns:[{name:`sequence`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`progress_id`,`text`),requiredColumn(`source_id`,`text`),requiredColumn(`source_sequence`,`bigint`),requiredColumn(`schema_version`,`bigint`),requiredColumn(`occurred_at`,`bigint`),requiredColumn(`action`,`text`),requiredColumn(`outcome`,`text`),requiredColumn(`actor_type`,`text`),requiredColumn(`actor_id`,`text`),nullableColumn(`agent_id`,`text`),nullableColumn(`run_id`,`text`),nullableColumn(`context_id`,`text`),nullableColumn(`execution_id`,`text`),requiredColumn(`channel`,`text`),requiredColumn(`conversation_kind`,`text`),nullableColumn(`duration_ms`,`bigint`),nullableColumn(`account_ref`,`text`),nullableColumn(`conversation_ref`,`text`),nullableColumn(`target_ref`,`text`)],pk:[`sequence`],unique:[[`progress_id`],[`source_id`],[`occurred_at`,`progress_id`]],foreignKeys:[],indexes:6,checks:14},{name:`plugin_binding_approvals`,columns:[requiredColumn(`plugin_root`,`text`),requiredColumn(`channel`,`text`),requiredColumn(`account_id`,`text`),requiredColumn(`plugin_id`,`text`),nullableColumn(`plugin_name`,`text`),requiredColumn(`approved_at`,`bigint`)],pk:[`plugin_root`,`channel`,`account_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`plugin_blob_entries`,columns:[requiredColumn(`plugin_id`,`text`),requiredColumn(`namespace`,`text`),requiredColumn(`entry_key`,`text`),requiredColumn(`metadata_json`,`text`),requiredColumn(`blob`,`bytea`),requiredColumn(`created_at`,`bigint`),nullableColumn(`expires_at`,`bigint`)],pk:[`plugin_id`,`namespace`,`entry_key`],unique:[],foreignKeys:[],indexes:3,checks:0},{name:`plugin_state_entries`,columns:[requiredColumn(`plugin_id`,`text`),requiredColumn(`namespace`,`text`),requiredColumn(`entry_key`,`text`),requiredColumn(`value_json`,`text`),requiredColumn(`created_at`,`bigint`),nullableColumn(`expires_at`,`bigint`)],pk:[`plugin_id`,`namespace`,`entry_key`],unique:[],foreignKeys:[],indexes:3,checks:0},{name:`projects`,columns:[requiredColumn(`id`,`text`),requiredColumn(`display_name`,`text`),requiredColumn(`repo_root`,`text`),nullableColumn(`origin_url`,`text`),requiredColumn(`source`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`id`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`sandbox_persistent_execs`,columns:[requiredColumn(`owner_key`,`text`),requiredColumn(`source_identity`,`text`),requiredColumn(`attempt_id`,`text`),requiredColumn(`owner_json`,`text`),requiredColumn(`backend_id`,`text`),requiredColumn(`backend_target_json`,`text`),requiredColumn(`workspace_binding_json`,`text`),requiredColumn(`container_id`,`text`),requiredColumn(`container_name`,`text`),requiredColumn(`container_started_at`,`text`),requiredColumn(`revision`,`bigint`),requiredColumn(`phase`,`text`),nullableColumn(`receipt_json`,`text`),nullableColumn(`error`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`owner_key`],unique:[[`attempt_id`]],foreignKeys:[],indexes:5,checks:4},{name:`sandbox_registry_entries`,columns:[requiredColumn(`registry_kind`,`text`),requiredColumn(`container_name`,`text`),nullableColumn(`session_key`,`text`),nullableColumn(`backend_id`,`text`),nullableColumn(`runtime_label`,`text`),nullableColumn(`image`,`text`),nullableColumn(`created_at_ms`,`bigint`),nullableColumn(`last_used_at_ms`,`bigint`),nullableColumn(`config_label_kind`,`text`),nullableColumn(`config_hash`,`text`),nullableColumn(`cdp_port`,`bigint`),nullableColumn(`no_vnc_port`,`bigint`),requiredColumn(`entry_json`,`text`),requiredColumn(`updated_at`,`bigint`)],pk:[`registry_kind`,`container_name`],unique:[],foreignKeys:[],indexes:4,checks:0},{name:`schema_meta`,columns:[requiredColumn(`meta_key`,`text`),requiredColumn(`role`,`text`),requiredColumn(`schema_version`,`bigint`),nullableColumn(`agent_id`,`text`),nullableColumn(`app_version`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`meta_key`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`secret_store_entries`,columns:[requiredColumn(`scope_kind`,`text`),requiredColumn(`scope_id`,`text`),requiredColumn(`name`,`text`),requiredColumn(`value`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),nullableColumn(`updated_by`,`text`),nullableColumn(`deleted_at_ms`,`bigint`),nullableColumn(`allowed_hosts`,`text`)],pk:[`scope_kind`,`scope_id`,`name`],unique:[],foreignKeys:[],indexes:2,checks:5},{name:`session_groups`,columns:[requiredColumn(`name`,`text`),requiredColumn(`position`,`bigint`),requiredColumn(`created_at`,`bigint`),nullableColumn(`cwd`,`text`),nullableColumn(`worktree`,`bigint`)],pk:[`name`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`session_inbox`,columns:[{name:`id`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`target_agent_id`,`text`),requiredColumn(`target_session_key`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`idempotency_key`,`text`),requiredColumn(`payload_json`,`text`),requiredColumn(`state`,`text`),nullableColumn(`send_started_at`,`bigint`),{name:`attempts`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`next_attempt_at`,`bigint`),nullableColumn(`last_error`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`id`],unique:[[`idempotency_key`]],foreignKeys:[],indexes:3,checks:2},{name:`session_repository_workspaces`,columns:[requiredColumn(`workspace_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`url`,`text`),nullableColumn(`requested_ref`,`text`),{name:`run_setup_script`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`base_commit`,`text`),nullableColumn(`base_manifest_hash`,`text`),requiredColumn(`branch`,`text`),nullableColumn(`checkpoint_ref`,`text`),nullableColumn(`manifest_hash`,`text`),requiredColumn(`revision`,`bigint`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),nullableColumn(`disk_authority_json`,`text`)],pk:[`workspace_id`],unique:[[`agent_id`,`session_key`]],foreignKeys:[],indexes:2,checks:11},{name:`session_state_events`,columns:[{name:`sequence`,type:`bigint`,nullable:!1,identity:!0,default:null},nullableColumn(`dedupe_key`,`text`),requiredColumn(`session_key`,`text`),nullableColumn(`session_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`actor_type`,`text`),nullableColumn(`actor_id`,`text`),nullableColumn(`run_id`,`text`),requiredColumn(`occurred_at`,`bigint`),requiredColumn(`summary`,`text`),nullableColumn(`payload_json`,`text`)],pk:[`sequence`],unique:[[`dedupe_key`]],foreignKeys:[],indexes:4,checks:0},{name:`session_state_heads`,columns:[requiredColumn(`session_key`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`last_sequence`,`bigint`),{name:`pruned_max_sequence`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`updated_at`,`bigint`)],pk:[`session_key`,`agent_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`session_upstream_links`,columns:[requiredColumn(`session_key`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`catalog_id`,`text`),requiredColumn(`host_id`,`text`),requiredColumn(`thread_id`,`text`),requiredColumn(`upstream_kind`,`text`),nullableColumn(`upstream_ref_json`,`text`),nullableColumn(`last_marker_json`,`text`),nullableColumn(`last_scanned_at`,`bigint`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`session_key`,`agent_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`session_watch_cursors`,columns:[requiredColumn(`watcher_session_key`,`text`),nullableColumn(`watcher_store_path`,`text`),requiredColumn(`target_session_key`,`text`),{name:`last_seen_sequence`,type:`bigint`,nullable:!1,identity:!1,default:`0`},{name:`notified_sequence`,type:`bigint`,nullable:!1,identity:!1,default:`0`},{name:`material_sequence`,type:`bigint`,nullable:!1,identity:!1,default:`0`},{name:`provenance`,type:`text`,nullable:!1,identity:!1,default:`'explicit'`},requiredColumn(`updated_at`,`bigint`)],pk:[`watcher_session_key`,`target_session_key`],unique:[],foreignKeys:[],indexes:2,checks:1},{name:`skill_library_entries`,columns:[requiredColumn(`skill_id`,`text`),nullableColumn(`owner_profile_id`,`text`),requiredColumn(`author_profile_id`,`text`),requiredColumn(`slug`,`text`),requiredColumn(`current_revision`,`text`),requiredColumn(`shared`,`bigint`),requiredColumn(`enabled`,`bigint`),requiredColumn(`removed`,`bigint`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`skill_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`skill_library_events`,columns:[requiredColumn(`event_id`,`text`),requiredColumn(`skill_id`,`text`),requiredColumn(`revision`,`text`),requiredColumn(`action`,`text`),requiredColumn(`actor_profile_id`,`text`),requiredColumn(`created_at`,`bigint`)],pk:[`event_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`skill_library_revisions`,columns:[requiredColumn(`skill_id`,`text`),requiredColumn(`revision`,`text`),requiredColumn(`description`,`text`),requiredColumn(`files_json`,`text`),requiredColumn(`created_at`,`bigint`)],pk:[`skill_id`,`revision`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`skill_library_uploads`,columns:[requiredColumn(`upload_id`,`text`),requiredColumn(`owner_profile_id`,`text`),requiredColumn(`slug`,`text`),requiredColumn(`size_bytes`,`bigint`),requiredColumn(`sha256`,`text`),requiredColumn(`archive_blob`,`bytea`),requiredColumn(`expires_at`,`bigint`),nullableColumn(`published_skill_id`,`text`)],pk:[`upload_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`skill_upload_chunks`,columns:[requiredColumn(`upload_id`,`text`),requiredColumn(`byte_offset`,`bigint`),requiredColumn(`size_bytes`,`bigint`),requiredColumn(`chunk_blob`,`bytea`)],pk:[`upload_id`,`byte_offset`],unique:[],foreignKeys:[{columns:[`upload_id`],target:`skill_uploads`,targetColumns:[`upload_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:3},{name:`skill_uploads`,columns:[requiredColumn(`upload_id`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`slug`,`text`),requiredColumn(`force`,`bigint`),requiredColumn(`size_bytes`,`bigint`),nullableColumn(`sha256`,`text`),nullableColumn(`actual_sha256`,`text`),requiredColumn(`received_bytes`,`bigint`),requiredColumn(`archive_blob`,`bytea`),requiredColumn(`created_at`,`bigint`),requiredColumn(`expires_at`,`bigint`),requiredColumn(`committed`,`bigint`),nullableColumn(`committed_at`,`bigint`),nullableColumn(`idempotency_key_hash`,`text`)],pk:[`upload_id`],unique:[[`idempotency_key_hash`]],foreignKeys:[],indexes:4,checks:0},{name:`skill_usage`,columns:[requiredColumn(`skill_file`,`text`),requiredColumn(`skill_key`,`text`),requiredColumn(`skill_name`,`text`),requiredColumn(`skill_source`,`text`),requiredColumn(`first_used_at_ms`,`bigint`),requiredColumn(`last_used_at_ms`,`bigint`),requiredColumn(`use_count`,`bigint`),nullableColumn(`last_agent_id`,`text`)],pk:[`skill_file`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`skill_workshop_activity`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`skill_name`,`text`),requiredColumn(`changed_at_ms`,`bigint`)],pk:[`agent_id`,`skill_name`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`skill_workshop_changes`,columns:[requiredColumn(`cursor_id`,`bigint`),requiredColumn(`change_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`skill_name`,`text`),requiredColumn(`action`,`text`),requiredColumn(`actor`,`text`),requiredColumn(`summary`,`text`),nullableColumn(`version_id`,`text`),nullableColumn(`session_key`,`text`),nullableColumn(`run_id`,`text`),requiredColumn(`created_at_ms`,`bigint`)],pk:[`change_id`],unique:[],foreignKeys:[],indexes:3,checks:2},{name:`state_leases`,columns:[requiredColumn(`scope`,`text`),requiredColumn(`lease_key`,`text`),requiredColumn(`owner`,`text`),nullableColumn(`expires_at`,`bigint`),nullableColumn(`heartbeat_at`,`bigint`),nullableColumn(`payload_json`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`scope`,`lease_key`],unique:[],foreignKeys:[],indexes:3,checks:0},{name:`subagent_runs`,columns:[requiredColumn(`run_id`,`text`),requiredColumn(`child_session_key`,`text`),nullableColumn(`controller_session_key`,`text`),nullableColumn(`controller_store_path`,`text`),requiredColumn(`requester_session_key`,`text`),nullableColumn(`requester_store_path`,`text`),requiredColumn(`created_at`,`bigint`),{name:`payload_json`,type:`text`,nullable:!1,identity:!1,default:`'{}'`}],pk:[`run_id`],unique:[],foreignKeys:[],indexes:4,checks:0},{name:`task_delivery_state`,columns:[requiredColumn(`task_id`,`text`),nullableColumn(`requester_origin_json`,`text`),nullableColumn(`last_notified_event_at`,`bigint`)],pk:[`task_id`],unique:[],foreignKeys:[{columns:[`task_id`],target:`task_runs`,targetColumns:[`task_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`task_runs`,columns:[requiredColumn(`task_id`,`text`),requiredColumn(`runtime`,`text`),nullableColumn(`task_kind`,`text`),nullableColumn(`source_id`,`text`),nullableColumn(`requester_session_key`,`text`),requiredColumn(`owner_key`,`text`),requiredColumn(`scope_kind`,`text`),nullableColumn(`child_session_key`,`text`),nullableColumn(`parent_flow_id`,`text`),nullableColumn(`parent_task_id`,`text`),nullableColumn(`agent_id`,`text`),nullableColumn(`requester_agent_id`,`text`),nullableColumn(`run_id`,`text`),nullableColumn(`execution_owner_host`,`text`),nullableColumn(`execution_owner_pid`,`bigint`),nullableColumn(`execution_owner_start_identity`,`bigint`),nullableColumn(`label`,`text`),requiredColumn(`task`,`text`),requiredColumn(`status`,`text`),requiredColumn(`delivery_status`,`text`),requiredColumn(`notify_policy`,`text`),requiredColumn(`created_at`,`bigint`),nullableColumn(`started_at`,`bigint`),nullableColumn(`ended_at`,`bigint`),nullableColumn(`last_event_at`,`bigint`),nullableColumn(`cleanup_after`,`bigint`),nullableColumn(`tool_use_count`,`bigint`),nullableColumn(`last_tool_name`,`text`),nullableColumn(`error`,`text`),nullableColumn(`progress_summary`,`text`),nullableColumn(`terminal_summary`,`text`),nullableColumn(`terminal_outcome`,`text`),nullableColumn(`detail_json`,`text`)],pk:[`task_id`],unique:[],foreignKeys:[],indexes:4,checks:0},{name:`template_cron_refs`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`manifest_id`,`text`),requiredColumn(`schema_version`,`text`),requiredColumn(`declaration_key`,`text`),nullableColumn(`scheduler_job_id`,`text`),requiredColumn(`status`,`text`),requiredColumn(`job_json`,`text`),nullableColumn(`error`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`agent_id`,`manifest_id`],unique:[[`declaration_key`],[`scheduler_job_id`]],foreignKeys:[],indexes:3,checks:0},{name:`template_installs`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`schema_version`,`text`),requiredColumn(`source_kind`,`text`),requiredColumn(`template_name`,`text`),requiredColumn(`template_version`,`text`),requiredColumn(`package_root`,`text`),requiredColumn(`manifest_path`,`text`),requiredColumn(`integrity_kind`,`text`),requiredColumn(`integrity`,`text`),requiredColumn(`source_byte_length`,`bigint`),requiredColumn(`manifest_schema_version`,`bigint`),requiredColumn(`plan_integrity`,`text`),requiredColumn(`workspace`,`text`),requiredColumn(`agent_config_digest`,`text`),requiredColumn(`agent_owned_paths_json`,`text`),nullableColumn(`bootstrap_source_path`,`text`),nullableColumn(`bootstrap_content_digest`,`text`),requiredColumn(`status`,`text`),requiredColumn(`added_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`agent_id`],unique:[[`workspace`]],foreignKeys:[],indexes:2,checks:1},{name:`template_mcp_server_refs`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`name`,`text`),requiredColumn(`schema_version`,`text`),requiredColumn(`config_digest`,`text`),requiredColumn(`relationship`,`text`),requiredColumn(`origin`,`text`),{name:`independent_owner`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`status`,`text`),nullableColumn(`error`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`agent_id`,`name`],unique:[],foreignKeys:[],indexes:1,checks:3},{name:`template_package_refs`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`package_kind`,`text`),requiredColumn(`package_source`,`text`),requiredColumn(`package_ref`,`text`),requiredColumn(`package_version`,`text`),requiredColumn(`package_integrity`,`text`),requiredColumn(`schema_version`,`text`),requiredColumn(`template_name`,`text`),requiredColumn(`package_status`,`text`),requiredColumn(`relationship`,`text`),requiredColumn(`origin`,`text`),requiredColumn(`independent_owner`,`bigint`),nullableColumn(`extension_id`,`text`),nullableColumn(`extension_format`,`text`),nullableColumn(`extension_detected_format`,`text`),nullableColumn(`extension_mapped_json`,`text`),nullableColumn(`extension_unavailable_json`,`text`),nullableColumn(`extension_adapter_identity`,`text`),requiredColumn(`installed_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`agent_id`,`package_kind`,`package_source`,`package_ref`,`package_version`],unique:[],foreignKeys:[],indexes:1,checks:3},{name:`template_workspace_files`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`target_path`,`text`),requiredColumn(`schema_version`,`text`),requiredColumn(`workspace`,`text`),requiredColumn(`source_path`,`text`),requiredColumn(`content_digest`,`text`),requiredColumn(`status`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`agent_id`,`target_path`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`update_runs`,columns:[requiredColumn(`run_id`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),requiredColumn(`trigger`,`text`),requiredColumn(`phase`,`text`),requiredColumn(`status`,`text`),nullableColumn(`reason`,`text`),requiredColumn(`origin_json`,`text`),requiredColumn(`target_json`,`text`),requiredColumn(`before_json`,`text`),requiredColumn(`after_json`,`text`),requiredColumn(`steps_json`,`text`),requiredColumn(`verification_json`,`text`),requiredColumn(`repair_json`,`text`),nullableColumn(`confirmed_at_ms`,`bigint`),nullableColumn(`finished_at_ms`,`bigint`),nullableColumn(`downtime_ms`,`bigint`)],pk:[`run_id`],unique:[],foreignKeys:[],indexes:3,checks:11},{name:`user_background_images`,columns:[requiredColumn(`profile_id`,`text`),requiredColumn(`asset_id`,`text`),requiredColumn(`image`,`bytea`),requiredColumn(`width`,`bigint`),requiredColumn(`height`,`bigint`)],pk:[`profile_id`],unique:[[`asset_id`]],foreignKeys:[{columns:[`profile_id`],target:`user_profiles`,targetColumns:[`id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:3},{name:`user_preferences`,columns:[requiredColumn(`profile_id`,`text`),requiredColumn(`pref_key`,`text`),requiredColumn(`value_json`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`profile_id`,`pref_key`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`user_profile_emails`,columns:[requiredColumn(`email`,`text`),requiredColumn(`profile_id`,`text`),nullableColumn(`binding_id`,`text`),requiredColumn(`created_at`,`bigint`)],pk:[`email`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`user_profile_identities`,columns:[requiredColumn(`provider`,`text`),requiredColumn(`subject`,`text`),requiredColumn(`profile_id`,`text`),nullableColumn(`canonical_login`,`text`),nullableColumn(`verified_email_json`,`text`),requiredColumn(`created_at`,`bigint`),nullableColumn(`authorization_id`,`text`),nullableColumn(`authorization_basis_json`,`text`)],pk:[`provider`,`subject`],unique:[],foreignKeys:[],indexes:3,checks:0},{name:`user_profiles`,columns:[requiredColumn(`id`,`text`),nullableColumn(`display_name`,`text`),nullableColumn(`primary_github_account_id`,`bigint`),nullableColumn(`avatar`,`bytea`),nullableColumn(`avatar_mime`,`text`),nullableColumn(`avatar_sha256`,`text`),nullableColumn(`merged_into`,`text`),nullableColumn(`role`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`web_push_approval_deliveries`,columns:[requiredColumn(`approval_id`,`text`),requiredColumn(`subscription_id`,`text`),requiredColumn(`device_id`,`text`),nullableColumn(`user_profile_id`,`text`),requiredColumn(`prepared_at_ms`,`bigint`)],pk:[`approval_id`,`subscription_id`],unique:[],foreignKeys:[{columns:[`subscription_id`],target:`web_push_subscriptions`,targetColumns:[`subscription_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1},{columns:[`approval_id`],target:`operator_approvals`,targetColumns:[`approval_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:0},{name:`web_push_subscription_openclaw_id_grants`,columns:[requiredColumn(`subscription_id`,`text`),requiredColumn(`principal_json`,`text`)],pk:[`subscription_id`],unique:[],foreignKeys:[{columns:[`subscription_id`],target:`web_push_subscriptions`,targetColumns:[`subscription_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`web_push_subscriptions`,columns:[requiredColumn(`endpoint_hash`,`text`),requiredColumn(`subscription_id`,`text`),requiredColumn(`endpoint`,`text`),requiredColumn(`p256dh`,`text`),requiredColumn(`auth`,`text`),nullableColumn(`device_id`,`text`),nullableColumn(`user_profile_id`,`text`),nullableColumn(`preferences_json`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`endpoint_hash`],unique:[[`subscription_id`]],foreignKeys:[],indexes:3,checks:0},{name:`worker_environment_credentials`,columns:[requiredColumn(`environment_id`,`text`),requiredColumn(`credential_hash`,`text`),requiredColumn(`bundle_hash`,`text`),nullableColumn(`session_id`,`text`),requiredColumn(`rpc_set_version`,`bigint`),requiredColumn(`owner_epoch`,`bigint`),requiredColumn(`expires_at_ms`,`bigint`),nullableColumn(`delivered_at_ms`,`bigint`)],pk:[`environment_id`],unique:[[`credential_hash`]],foreignKeys:[{columns:[`environment_id`],target:`worker_environments`,targetColumns:[`environment_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:4},{name:`worker_environment_session_attachments`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`agent_id`,`text`),nullableColumn(`session_lifecycle_revision`,`text`),requiredColumn(`environment_id`,`text`),requiredColumn(`generation`,`bigint`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`last_used_at_ms`,`bigint`),nullableColumn(`closed_at_ms`,`bigint`)],pk:[`session_id`],unique:[[`environment_id`]],foreignKeys:[{columns:[`environment_id`],target:`worker_environments`,targetColumns:[`environment_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:3,checks:1},{name:`worker_environment_ssh_fallback_ports`,columns:[requiredColumn(`environment_id`,`text`),requiredColumn(`position`,`bigint`),requiredColumn(`port`,`bigint`)],pk:[`environment_id`,`position`],unique:[[`environment_id`,`port`]],foreignKeys:[{columns:[`environment_id`],target:`worker_environments`,targetColumns:[`environment_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:2},{name:`worker_environments`,columns:[requiredColumn(`environment_id`,`text`),requiredColumn(`provider_id`,`text`),requiredColumn(`profile_id`,`text`),requiredColumn(`profile_snapshot_json`,`text`),nullableColumn(`last_activated_at_ms`,`bigint`),nullableColumn(`preparation_key`,`text`),nullableColumn(`preparation_purpose`,`text`),nullableColumn(`preparation_demand_at_ms`,`bigint`),nullableColumn(`preparation_expires_at_ms`,`bigint`),nullableColumn(`preparation_consumed_at_ms`,`bigint`),requiredColumn(`provision_operation_id`,`text`),nullableColumn(`lease_id`,`text`),nullableColumn(`node_setup_id`,`text`),nullableColumn(`node_device_id`,`text`),nullableColumn(`ssh_host`,`text`),nullableColumn(`ssh_port`,`bigint`),nullableColumn(`ssh_user`,`text`),nullableColumn(`ssh_host_key`,`text`),nullableColumn(`ssh_key_ref_json`,`text`),nullableColumn(`desktop_json`,`text`),requiredColumn(`state`,`text`),nullableColumn(`bootstrap_bundle_hash`,`text`),nullableColumn(`bootstrap_openclaw_version`,`text`),nullableColumn(`bootstrap_protocol_features_json`,`text`),nullableColumn(`bootstrap_install_kind`,`text`),{name:`owner_epoch`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`teardown_terminal_state`,`text`),{name:`attached_session_ids_json`,type:`text`,nullable:!1,identity:!1,default:`'[]'`},requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),requiredColumn(`state_changed_at_ms`,`bigint`),nullableColumn(`idle_since_at_ms`,`bigint`),nullableColumn(`destroy_requested_at_ms`,`bigint`),nullableColumn(`last_error`,`text`),nullableColumn(`shared_host`,`bigint`),nullableColumn(`resource_receipt_json`,`text`),nullableColumn(`retention_json`,`text`),nullableColumn(`provision_source_json`,`text`)],pk:[`environment_id`],unique:[[`provision_operation_id`]],foreignKeys:[],indexes:4,checks:5},{name:`worker_inference_turns`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`run_epoch`,`bigint`),requiredColumn(`run_id`,`text`),requiredColumn(`turn_id`,`text`),requiredColumn(`environment_id`,`text`),requiredColumn(`request_hash`,`text`),requiredColumn(`state`,`text`),nullableColumn(`terminal_json`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`session_id`,`run_epoch`,`run_id`,`turn_id`],unique:[],foreignKeys:[{columns:[`environment_id`],target:`worker_environments`,targetColumns:[`environment_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:5},{name:`worker_session_placement_moves`,columns:[requiredColumn(`operation_id`,`text`),requiredColumn(`session_id`,`text`),requiredColumn(`source_generation`,`bigint`),requiredColumn(`source_environment_id`,`text`),requiredColumn(`source_owner_epoch`,`bigint`),requiredColumn(`target_kind`,`text`),nullableColumn(`target_id`,`text`),nullableColumn(`target_machine_class`,`text`),nullableColumn(`target_os`,`text`),nullableColumn(`abandon_source`,`bigint`),nullableColumn(`last_error`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`operation_id`],unique:[[`session_id`]],foreignKeys:[{columns:[`session_id`],target:`worker_session_placements`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:5},{name:`worker_session_placements`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`session_key`,`text`),nullableColumn(`execution_mode`,`text`),requiredColumn(`state`,`text`),nullableColumn(`environment_id`,`text`),{name:`transition_generation`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`active_owner_epoch`,`bigint`),nullableColumn(`workspace_base_manifest_ref`,`text`),nullableColumn(`remote_workspace_dir`,`text`),nullableColumn(`worker_bundle_hash`,`text`),nullableColumn(`last_transcript_ack_cursor`,`bigint`),nullableColumn(`last_live_event_ack_cursor`,`bigint`),nullableColumn(`recovery_error`,`text`),nullableColumn(`turn_claim_owner`,`text`),nullableColumn(`turn_claim_id`,`text`),nullableColumn(`turn_claim_run_id`,`text`),nullableColumn(`turn_claim_generation`,`bigint`),nullableColumn(`turn_claim_owner_epoch`,`bigint`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),requiredColumn(`state_changed_at_ms`,`bigint`),nullableColumn(`terminal_reason`,`text`),nullableColumn(`terminal_at_ms`,`bigint`),nullableColumn(`confirmed_loss_recovery_json`,`text`)],pk:[`session_id`],unique:[],foreignKeys:[],indexes:4,checks:12},{name:`worker_session_tool_operations`,columns:[requiredColumn(`source_session_id`,`text`),requiredColumn(`source_claim_id`,`text`),requiredColumn(`tool_call_id`,`text`),requiredColumn(`tool_name`,`text`),requiredColumn(`request_digest`,`text`),requiredColumn(`operation_seed`,`text`),requiredColumn(`status`,`text`),nullableColumn(`child_session_key`,`text`),nullableColumn(`result_json`,`text`),requiredColumn(`gateway_instance_id`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`source_session_id`,`source_claim_id`,`tool_call_id`],unique:[],foreignKeys:[{columns:[`source_session_id`],target:`worker_session_placements`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`worker_transcript_commit_heads`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`run_epoch`,`bigint`),requiredColumn(`environment_id`,`text`),requiredColumn(`next_seq`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`session_id`,`run_epoch`],unique:[],foreignKeys:[],indexes:1,checks:3},{name:`worker_transcript_commits`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`run_epoch`,`bigint`),requiredColumn(`seq`,`bigint`),requiredColumn(`request_hash`,`text`),requiredColumn(`state`,`text`),nullableColumn(`result_json`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`session_id`,`run_epoch`,`seq`],unique:[],foreignKeys:[{columns:[`session_id`,`run_epoch`],target:`worker_transcript_commit_heads`,targetColumns:[`session_id`,`run_epoch`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:6},{name:`worker_turn_tool_authorities`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`environment_id`,`text`),requiredColumn(`owner_epoch`,`bigint`),requiredColumn(`placement_generation`,`bigint`),requiredColumn(`claim_id`,`text`),requiredColumn(`run_id`,`text`),requiredColumn(`tool_names_json`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`session_id`],unique:[],foreignKeys:[{columns:[`session_id`],target:`worker_session_placements`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`worker_workspace_pending_results`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`environment_id`,`text`),requiredColumn(`owner_epoch`,`bigint`),requiredColumn(`placement_generation`,`bigint`),requiredColumn(`claim_id`,`text`),requiredColumn(`run_id`,`text`),requiredColumn(`gateway_instance_id`,`text`),nullableColumn(`recovery_requested_at_ms`,`bigint`),nullableColumn(`workspace_accepted_at_ms`,`bigint`),nullableColumn(`staged_result_ref`,`text`),nullableColumn(`repository_workspace_id`,`text`),requiredColumn(`created_at_ms`,`bigint`),nullableColumn(`repository_disk_authority_json`,`text`)],pk:[`session_id`],unique:[],foreignKeys:[{columns:[`session_id`],target:`worker_session_placements`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`worker_workspace_reconciliations`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`environment_id`,`text`),requiredColumn(`owner_epoch`,`bigint`),requiredColumn(`placement_generation`,`bigint`),requiredColumn(`base_manifest_ref`,`text`),requiredColumn(`current_manifest_ref`,`text`),requiredColumn(`plan_json`,`text`),requiredColumn(`base_pack`,`bytea`),requiredColumn(`created_at_ms`,`bigint`)],pk:[`session_id`],unique:[],foreignKeys:[{columns:[`session_id`],target:`worker_session_placements`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:3},{name:`workspace_generated_bootstrap_hashes`,columns:[requiredColumn(`workspace_key`,`text`),requiredColumn(`filename`,`text`),requiredColumn(`sha256`,`text`)],pk:[`workspace_key`,`filename`],unique:[],foreignKeys:[{columns:[`workspace_key`],target:`workspace_setup_state`,targetColumns:[`workspace_key`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`workspace_path_aliases`,columns:[requiredColumn(`alias_key`,`text`),requiredColumn(`alias_path`,`text`),requiredColumn(`workspace_key`,`text`),requiredColumn(`workspace_path`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`alias_key`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`workspace_setup_state`,columns:[requiredColumn(`workspace_key`,`text`),nullableColumn(`workspace_path`,`text`),nullableColumn(`version`,`bigint`),nullableColumn(`bootstrap_seeded_at`,`text`),nullableColumn(`setup_completed_at`,`text`),nullableColumn(`updated_at`,`bigint`),nullableColumn(`attested_at_ms`,`bigint`),nullableColumn(`attestation_updated_at_ms`,`bigint`),nullableColumn(`bootstrap_deferred`,`bigint`)],pk:[`workspace_key`],unique:[],foreignKeys:[],indexes:2,checks:1},{name:`worktree_provisioned_file_chunks`,columns:[requiredColumn(`worktree_id`,`text`),requiredColumn(`path`,`text`),requiredColumn(`chunk_index`,`bigint`),requiredColumn(`data`,`bytea`)],pk:[`worktree_id`,`path`,`chunk_index`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`worktree_templates`,columns:[requiredColumn(`cache_key`,`text`),requiredColumn(`id`,`text`),requiredColumn(`repo_root`,`text`),requiredColumn(`common_dir`,`text`),requiredColumn(`worktree_root`,`text`),requiredColumn(`path`,`text`),requiredColumn(`backend`,`text`),requiredColumn(`source_commit`,`text`),requiredColumn(`content_key`,`text`),requiredColumn(`status`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`last_used_at`,`bigint`)],pk:[`cache_key`],unique:[[`id`]],foreignKeys:[],indexes:2,checks:1},{name:`worktrees`,columns:[requiredColumn(`id`,`text`),requiredColumn(`repo_fingerprint`,`text`),requiredColumn(`repo_root`,`text`),requiredColumn(`path`,`text`),requiredColumn(`branch`,`text`),requiredColumn(`base_ref`,`text`),requiredColumn(`owner_kind`,`text`),nullableColumn(`owner_id`,`text`),nullableColumn(`snapshot_ref`,`text`),nullableColumn(`provisioned_paths_json`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`last_active_at`,`bigint`),nullableColumn(`removed_at`,`bigint`),nullableColumn(`run_end_cleanup_json`,`text`),nullableColumn(`gc_protection_json`,`text`)],pk:[`id`],unique:[],foreignKeys:[],indexes:3,checks:1}]);return Object.defineProperty(this,"expectedCatalog",{value:e,enumerable:!0,configurable:!0,writable:!0}),e}},gi=`Use the matching OpenClaw version or restore the matching PostgreSQL schema and anchor.`;function isStatePostgres(){return jn()!==void 0}function assertStateFileSnapshotAllowed(){jn()&&nn(`postgres`,`file-snapshot`)}function inspectStateSqlite(e){let t=j(e)??Jt(e);return{hasEngineAnchor:t.tables.has(`openclaw_engine_anchor`),hasExistingData:[...t.tables,...t.views,...t.triggers.keys()].some(e=>e!==`openclaw_engine_anchor`&&!e.startsWith(`sqlite_`))}}function admitStatePostgres(e,t){if(!t&&getStateRuntimeSchemaAdmission(e)?.startupReady)return;let n=withPostgresSchemaAdmissionRetry(e,()=>{let t=Pt(e);if(!t)throw new PostgresSchemaAdmissionUnavailableError(`Missing PostgreSQL state admission. ${gi}`);return t}),r=new Set(n.catalog.filter(e=>e.kind===`table`).map(e=>e.table)),i=new Set(Z.fragments.flatMap(e=>e.tables.some(e=>r.has(e))?[]:e.tables));if(n.version===42&&_n(n.catalog.filter(e=>!e.kind.endsWith(`Definition`)&&e.table!==`openclaw_schema_meta`),Z.expectedCatalog.filter(e=>!i.has(e.table)),{allowAdditive:!0}),t){let t=Date.now();e.prepare(`INSERT INTO schema_meta
        (meta_key, role, schema_version, agent_id, app_version, created_at, updated_at)
        VALUES ('primary', 'global', ?, NULL, ?, ?, ?)`).run(42,z,t,t),writeStateSchemaContentVersion(e)}let a=e.prepare(`SELECT schema_version, role, agent_id FROM schema_meta WHERE meta_key = 'primary'`).get(),o=e.prepare(`SELECT value_json FROM config_machine_state WHERE state_key = 'state.schema.contentVersion'`).get(),s;try{let e=o?.value_json;if(e!=null&&typeof e!=`string`)throw Error(`Invalid PostgreSQL state content marker`);s=parseStateSchemaContentVersion(e)}catch{throw Error(`PostgreSQL state metadata mismatch. ${gi}`)}if(a?.schema_version!==n.version||a.role!==`global`||a.agent_id!==null||s>n.version)throw Error(`PostgreSQL state metadata mismatch. ${gi}`);publishStateSchemaVersionAdmission(e,{userVersion:n.version,contentVersion:n.version,minReader:n.minReader}),publishStateRuntimeSchemaAdmission(e,!0)}function statePostgresVersionSql(e){return`UPDATE schema_meta
        SET schema_version = ${e},
          app_version = '${z.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';
        INSERT INTO config_machine_state (state_key, value_json, updated_at_ms)
        VALUES ('state.schema.contentVersion', '${e}',
          CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint))
        ON CONFLICT (state_key) DO UPDATE
          SET value_json = EXCLUDED.value_json, updated_at_ms = EXCLUDED.updated_at_ms;`}function createStatePostgresMigrations(){let e={postgres:_i.postgres,postgresFragments:_i.postgresFragments},t={...e,postgres:withLegacyWorkerLossRecovery(e.postgres)},n={...t,postgres:withLegacyApprovalProfile(t.postgres)},r=withLegacyWorkerProvisionSource(n.postgres),i=withLegacyWorkspaceBootstrapDeferred(r),a={...e,postgres:r,postgresWithoutOptionalColumn:{table:`workspace_setup_state`,column:`bootstrap_deferred`,sql:i}},o={...e,postgres:withLegacyWorkerRetention(i)},s={postgres:withLegacyRepositoryDiskAuthority(o.postgres),postgresFragments:o.postgresFragments.map(e=>({...e,sql:withLegacyRepositoryDiskAuthority(e.sql)}))},c={postgres:withLegacyWorkerResourceReceipts(s.postgres),postgresFragments:s.postgresFragments},l={postgres:withLegacyTemplateStateSchema(c.postgres),postgresFragments:c.postgresFragments.map(e=>({...e,tables:e.tables.map(legacyTemplateStateIdentifier),sql:withLegacyTemplateStateSchema(e.sql)}))},u={postgres:withLegacyLocalWorkspaceCas(l.postgres),postgresFragments:l.postgresFragments.map(e=>({...e,tables:e.tables.filter(e=>!Gr.some(t=>t===e)),sql:withLegacyLocalWorkspaceCas(e.sql)}))},d={postgres:St(u.postgres,`schema-nullability`),postgresFragments:u.postgresFragments.map(e=>({...e,sql:St(e.sql,`schema-nullability`)}))},f={postgres:St(d.postgres),postgresFragments:d.postgresFragments.map(e=>({...e,sql:St(e.sql)}))},p={postgres:withLegacyLocalWorkspaceManifests(f.postgres),postgresFragments:f.postgresFragments.map(e=>({...e,tables:e.tables.filter(e=>e!==`local_workspace_manifest_nodes`),sql:withLegacyLocalWorkspaceManifests(e.sql)}))},m={...p,postgres:`${p.postgres}\n${Z.clientCredentialSource.sql}`},h={postgres:withLegacyPublicationDraft(m.postgres),postgresFragments:m.postgresFragments.map(e=>({...e,sql:withLegacyPublicationDraft(e.sql)}))},g={...h,postgres:h.postgres.replace(/CREATE INDEX "idx_state_leases_owner"[^;]*;/u,Z.preWriteIndexesV27Sql.state_leases)+Z.preWriteIndexesV27Sql.skill_usage+Z.preWriteIndexesV27Sql.acp_replay_events,postgresFragments:h.postgresFragments};return[{version:25,sql:Z.operatorRecoveryV25Sql,fromSchema:g,schema:g},{version:26,fromSchema:g,schema:g,sql:statePostgresVersionSql(26)},{version:27,fromSchema:g,schema:h,sql:`${Z.writeIndexesV27Sql}
        ${statePostgresVersionSql(27)}`},{version:28,fromSchema:h,schema:m,sql:`ALTER TABLE IF EXISTS github_publication_requests ADD COLUMN draft bigint;
        ALTER TABLE IF EXISTS github_personal_publication_requests ADD COLUMN draft bigint;
        ALTER TABLE IF EXISTS github_repository_publication_requests ADD COLUMN draft bigint;
        ${statePostgresVersionSql(28)}`},{version:29,fromSchema:m,schema:p,sql:Z.clientCredentialV29Sql},{version:30,fromSchema:p,schema:p,sql:statePostgresVersionSql(30)},{version:31,fromSchema:p,schema:f,sql:`DO $workspace$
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
        ${statePostgresVersionSql(31)}`},{version:32,fromSchema:f,schema:d,sql:`${yt([d.postgres,...d.postgresFragments.map(e=>e.sql)].join(`
`))}
        ${statePostgresVersionSql(32)}`},{version:33,fromSchema:d,schema:u,sql:`${yt([u.postgres,...u.postgresFragments.map(e=>e.sql)].join(`
`),`schema-nullability`)}
        ${statePostgresVersionSql(33)}`},{version:34,fromSchema:u,schema:u,sql:statePostgresVersionSql(34)},{version:35,fromSchema:u,schema:l,sql:`${Z.workspaceCasV35Sql}\n${statePostgresVersionSql(35)}`},{version:36,fromSchema:l,schema:c,sql:`${ai}\n${statePostgresVersionSql(36)}`},{version:37,fromSchema:c,schema:s,sql:`ALTER TABLE worker_environments ADD COLUMN resource_receipt_json text COLLATE "C";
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
        ${statePostgresVersionSql(42)}`}]}const _i={id:`state`,version:42,sqlite:``,get postgres(){let e=Z.eagerSql;return Object.defineProperty(this,"postgres",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get postgresFragments(){let e=Z.fragments.map(e=>{let{activation:t}=e;if(t!==`first-use`&&t!==`version-additive`)throw Error(`Unknown PostgreSQL state fragment activation: ${t}`);return{id:e.id,tables:e.tables,sql:e.sql,dependencies:e.dependencies,activation:t}});return Object.defineProperty(this,"postgresFragments",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get postgresMigrations(){let e=createStatePostgresMigrations();return Object.defineProperty(this,"postgresMigrations",{value:e,enumerable:!0,configurable:!0,writable:!0}),e}};function ensureStatePostgresFragment(e,t){let n=Pt(e);if(!n)throw new PostgresSchemaAdmissionUnavailableError(`Missing PostgreSQL state admission. ${gi}`);let r=Z.fragments.find(e=>e.tables.includes(t));if(!r){if(Z.expectedCatalog.some(e=>e.kind===`table`&&e.table===t)&&n.catalog.some(e=>e.kind===`table`&&e.table===t))return;throw Error(`No PostgreSQL state fragment owns ${t}`)}let i=r.tables.filter(e=>n.version>=35||!Gr.some(t=>t===e));if(i.every(e=>n.catalog.some(t=>t.kind===`table`&&t.table===e)))return;for(let t of r.dependencies){let n=Z.fragments.find(e=>e.id===t);if(!n)throw Error(`Unknown state fragment dependency ${t}`);ensureStatePostgresFragment(e,n.tables[0])}if(!We(e,{commit:()=>ue(e),invalidate:()=>ue(e)}))throw Error(`PostgreSQL state fragments require the owner's transaction`);let a=e.prepare(`SELECT 1 AS present FROM pg_catalog.pg_class
    WHERE relnamespace = ?::regnamespace AND relname IN (${i.map(()=>`?`).join(`, `)})
    LIMIT 1`).get(n.namespace,...i),o=ln(e);if(!o)throw new PostgresSchemaAdmissionUnavailableError(`Missing PostgreSQL state admission. ${gi}`);if(se(e),a){Gt({db:e,namespace:n.namespace,storeId:n.storeId,store:n.store,version:n.version,schema:o,preserveSchemaSeal:!0}),admitStatePostgres(e,!1);return}let s=n.version<38?withLegacyRepositoryDiskAuthority(r.sql):r.sql,c=n.version<36?withLegacyTemplateStateSchema(s):s,l=n.version<35?withLegacyLocalWorkspaceCas(c):c;e.exec(n.version<33?St(l,n.version<32?`sqlite`:`schema-nullability`):l),Gt({db:e,namespace:n.namespace,storeId:n.storeId,store:n.store,version:n.version,schema:_i,recordSchema:!0}),admitStatePostgres(e,!1)}function openExistingStatePostgresConnection(e,t){if(jn())return openExistingStatePostgresConnectionFromAnchor(Pn(e,{existingOnly:!0,expectedIdentity:t}),e)}function openExistingStatePostgresConnectionFromAnchor(e,t){let n;try{let r=jn();if(!r)throw Error(`PostgreSQL state inspection requires the configured state connection.`);admitStateSchemaFacts(e,t);let i=Nt({anchor:e,schema:_i,input:r,inspectSqlite:()=>inspectStateSqlite(e),prepareAnchor:()=>{},openSqlite:()=>{},existingOnly:!0,reusePostgresConnection:!0,existingVersion:!0,admitPostgres:admitStatePostgres,closeOnFailure:(e,t)=>{throw n=e,t}});if(!w(i))throw Error(`Expected PostgreSQL state connection`);return n=i,{database:{db:n,path:t},close(){return b(Hr.closeUnpublishedOpenClawStateDatabaseHandle({db:i,path:t}),`PostgreSQL state connection cleanup failed.`),!i.isOpen&&!e.isOpen}}}catch(r){let i=Hr.closeUnpublishedOpenClawStateDatabaseHandle({db:n??e,path:t});throw i.length?xe([r,...i],`PostgreSQL state connection acquisition and cleanup failed.`,r):r}}function estimateAcpSessionRowBytes(e){return Buffer.byteLength(e.sessionId,`utf8`)+Buffer.byteLength(e.sessionKey,`utf8`)+Buffer.byteLength(e.cwd,`utf8`)+32}function estimateAcpEventRowBytes(e){return Buffer.byteLength(e.sessionId,`utf8`)+Buffer.byteLength(e.sessionKey,`utf8`)+Buffer.byteLength(e.runId??``,`utf8`)+Buffer.byteLength(e.updateJson,`utf8`)+32}function buildApprovalResolutionRef(e){return $n(`${e.approvalKind}\0${e.approvalId}`)}function readJsonObjectMembers(e){JSON.parse(e);let t=[];for(let n=0;n<e.length;){let r=e[n];if(/\s/u.test(r)){n++;continue}let i=n++;if(r===`"`)for(;n<e.length;){let t=e[n++];if(t===`\\`)n++;else if(t===`"`)break}else if(!`{}[],:`.includes(r))for(;n<e.length&&!/[\s{}[\],:]/u.test(e[n]);)n++;t.push(e.slice(i,n))}let n=/* @__PURE__ */ new Map;if(t[0]!==`{`)return n;for(let e=1;;){let r=t[e];if(r===void 0||r===`}`)break;let i=JSON.parse(r);e+=2;let a=e,o=0;do{let n=t[e++];n===`{`||n===`[`?o++:(n===`}`||n===`]`)&&o--}while(o>0);typeof i==`string`&&!n.has(i)&&n.set(i,t.slice(a,e).join(``)),t[e]===`,`&&e++}return n}function deriveDeliveryQueueRetentionColumns(e,t){let n={retention_id_prefix:null,retention_max_age_ms:null,retention_max_entries:null};try{let r=readJsonObjectMembers(t).get(`completionRetention`);if(!r?.startsWith(`{`))return n;let i=readJsonObjectMembers(r),a=i.get(`idPrefix`),o=a?.startsWith(`"`)?JSON.parse(a):a?.startsWith(`[`)||a?.startsWith(`{`)?a:void 0,s=typeof o==`string`?o:void 0,integer=e=>{let t=e===`true`?1:e&&/^-?\d+$/u.test(e)?Number(e):NaN;return Number.isSafeInteger(t)&&t>=1?t:void 0},c=integer(i.get(`maxAgeMs`)),l=integer(i.get(`maxEntries`));return s&&!s.includes(`\0`)&&e.startsWith(s)&&c!==void 0&&l!==void 0?{retention_id_prefix:s,retention_max_age_ms:c,retention_max_entries:l}:n}catch{return n}}I(Symbol.for(`openclaw.outboundDeliveryEnqueued`),()=>({onEnqueued:e=>{}}));const vi={name:`state.failed-delivery-queue-health`,read:e=>e};function boundedDeliveryReceipts(e){return A(e).selectFrom(`delivery_queue_entries`).select([`queue_name`,`id`,`enqueued_at`,`retention_id_prefix as id_prefix`,`retention_max_age_ms as max_age_ms`,`retention_max_entries as max_entries`]).where(`status`,`in`,[`completed`,`failed`]).where(`recovery_state`,`=`,`completed_bounded`).where(`retention_id_prefix`,`is not`,null)}function withRankedBoundedReceipts(e,t){let n=boundedDeliveryReceipts(e);return t&&(n=n.where(`queue_name`,`=`,t.queueName).where(`retention_id_prefix`,`=`,t.idPrefix)),A(e).with(`policies`,()=>n).with(`ranked`,e=>e.selectFrom(`policies`).selectAll().select(e=>e.fn.agg(`row_number`,[]).over(e=>e.partitionBy([`queue_name`,`id_prefix`]).orderBy(`enqueued_at`,`desc`).orderBy(`id`,`desc`)).as(`retention_rank`)))}function pruneDeliveryQueueTombstones(e,t,n){let r=F(e,withRankedBoundedReceipts(e,n).deleteFrom(`delivery_queue_entries`).where(e=>e(e.refTuple(`queue_name`,`id`),`in`,e.selectFrom(`ranked`).select([`queue_name`,`id`]).where(e=>e.or([e(`enqueued_at`,`<`,e(e.val(t),`-`,e.ref(`max_age_ms`))),e(`retention_rank`,`>`,e.ref(`max_entries`))])).$asTuple(`queue_name`,`id`))));(r.numAffectedRows??0n)>0n&&g(e,vi,void 0);let i=!n&&pruneOrdinaryDeliveryReceipts(e,t);return(r.numAffectedRows??0n)>0n||i}function isExpiredOrdinaryReceipt(e){return t=>t.and([t(`status`,`=`,`completed`),t(`enqueued_at`,`<`,e-2592e6),t.or([t(`recovery_state`,`is`,null),t(`recovery_state`,`not in`,[`completed_permanent`,`completed_bounded`])])])}function pruneOrdinaryDeliveryReceipts(e,t){return(F(e,A(e).deleteFrom(`delivery_queue_entries`).where(isExpiredOrdinaryReceipt(t))).numAffectedRows??0n)>0n}It(()=>({})),It(()=>({}));function parseDeliveryQueueCompletionRetention(e,t){if(e===`permanent`)return e;let n=R(e);if(!n)return;let r=typeof n.idPrefix==`string`?n.idPrefix:``,i=Yn(n.maxAgeMs),a=Yn(n.maxEntries);if(r&&t.startsWith(r)&&i!==void 0&&a!==void 0)return{idPrefix:r,maxAgeMs:i,maxEntries:a}}const finite=e=>typeof e==`number`&&Number.isFinite(e);function inferDeliveryQueueFailureRetention(e,t,n,r=!1){let i=parseDeliveryQueueCompletionRetention(e.completionRetention,t)??parseDeliveryQueueCompletionRetention(e.failureRetention,t);if(i)return i;let a=R(R(e.terminalPolicy)?.fence);if(a?.kind===`none`)return;let o=a?.kind===`permanent`?`permanent`:parseDeliveryQueueCompletionRetention(a,t);if(o)return o;let s=n===`outbound-preparing-v1`||n===`outbound-legacy-preparing-v1`||n===`outbound-prepared-migration-v1`||e.retainOnFailure===!0||R(e.deliveryCompletion)!==null||n===`session`&&finite(e.availableAt),c=r&&(typeof e.platformSendAttemptId==`string`&&e.platformSendAttemptId.length>0||finite(e.platformSendStartedAt)||e.recoveryState===`send_attempt_started`||e.recoveryState===`unknown_after_send`||n===`session`&&(finite(e.deliveryStartedAt)||typeof e.settlementOutcome==`string`&&e.settlementOutcome.length>0||finite(e.acknowledgedAt)));return s||c?`permanent`:void 0}function projectDeliveryQueueTerminalEntry(e,t,n,r){let i=Number.isSafeInteger(e.retryCount)&&e.retryCount>=0?e.retryCount:0,a=r===`permanent`?`completed_permanent`:r?`completed_bounded`:void 0;return{id:e.id,enqueuedAt:t,retryCount:i,...n===`completed`?{acknowledgedAt:t}:{failedAt:t},...r?{completionRetention:r}:{},...a?{recoveryState:a}:{}}}function nonNegativeSafeInteger(e){let t=typeof e==`bigint`?Number(e):e;return typeof t==`number`&&Number.isSafeInteger(t)&&t>=0?t:void 0}const yi=[`entry_kind`,`session_key`,`channel`,`target`,`account_id`,`last_attempt_at`,`last_error`,`platform_send_started_at`];function*planLegacyDeliveryQueueFailureCompaction(e,t){let n=e.prepare(`SELECT queue_name, id, status, retry_count, entry_json, updated_at, failed_at, recovery_state,
            enqueued_at, retention_id_prefix, retention_max_age_ms, retention_max_entries,
            ${yi.join(`, `)}
       FROM delivery_queue_entries WHERE status IN ('pending', 'failed')`);n.setReadBigInts(!0);let r=n.all();for(let e of r){if(e.recovery_state===`settlement_pending`)continue;let n=Ee(String(e.entry_json)),r=n??{},i=String(e.queue_name),a=String(e.id);if(e.status===`pending`){if(r.retainOnFailure!==!0&&inferDeliveryQueueFailureRetention(r,a,i,!0)){let t=JSON.stringify({...r,retainOnFailure:!0});yield{kind:`retain`,params:{entryJson:t,queueName:i,id:a,previousJson:String(e.entry_json),...deriveDeliveryQueueRetentionColumns(a,t)}}}continue}let o=nonNegativeSafeInteger(e.failed_at)??nonNegativeSafeInteger(e.updated_at)??t,s=Math.max(nonNegativeSafeInteger(e.retry_count)??0,nonNegativeSafeInteger(r.retryCount)??0),c=n?inferDeliveryQueueFailureRetention(r,a,i,!0):`permanent`;if(!c){yield{kind:`remove`,queueName:i,id:a};continue}let l=projectDeliveryQueueTerminalEntry({id:a,retryCount:s},o,`failed`,c),u=JSON.stringify(l),d=deriveDeliveryQueueRetentionColumns(a,u),f=l.recoveryState??null,same=(t,n)=>(typeof e[t]==`bigint`?Number(e[t]):e[t])===n;yield{kind:`compact`,params:{retryCount:s,entryJson:u,...d,failedAt:o,recoveryState:f,queueName:i,id:a},unchanged:yi.every(t=>e[t]===null)&&same(`retry_count`,s)&&same(`entry_json`,u)&&same(`retention_id_prefix`,d.retention_id_prefix)&&same(`retention_max_age_ms`,d.retention_max_age_ms)&&same(`retention_max_entries`,d.retention_max_entries)&&same(`enqueued_at`,o)&&same(`failed_at`,o)&&same(`recovery_state`,f)}}}function compactLegacyDeliveryQueueFailures(e){let t=Date.now(),n=e.prepare(`UPDATE delivery_queue_entries SET entry_json = @entryJson,
      retention_id_prefix = @retention_id_prefix, retention_max_age_ms = @retention_max_age_ms,
      retention_max_entries = @retention_max_entries
      WHERE queue_name = @queueName AND id = @id AND status = 'pending' AND entry_json = @previousJson`),r=e.prepare(`DELETE FROM delivery_queue_entries WHERE queue_name = ? AND id = ? AND status = 'failed'`),i=e.prepare(`UPDATE delivery_queue_entries
        SET entry_kind = NULL, session_key = NULL, channel = NULL, target = NULL,
            account_id = NULL, retry_count = @retryCount, last_attempt_at = NULL,
            last_error = NULL, platform_send_started_at = NULL, entry_json = @entryJson,
            retention_id_prefix = @retention_id_prefix, retention_max_age_ms = @retention_max_age_ms,
            retention_max_entries = @retention_max_entries,
            enqueued_at = @failedAt, failed_at = @failedAt, recovery_state = @recoveryState
      WHERE queue_name = @queueName AND id = @id AND status = 'failed'`);for(let a of planLegacyDeliveryQueueFailureCompaction(e,t))a.kind===`retain`?n.run(a.params):a.kind===`remove`?r.run(a.queueName,a.id):i.run(a.params);pruneDeliveryQueueTombstones(e,t)}function tableSql$1(e){let t=j(e);if(t)return t.tableSql.get(`operator_approvals`)??void 0;let n=e.prepare(`SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'operator_approvals'`).get();return typeof n?.sql==`string`?n.sql:void 0}function hasCanonicalOperatorApprovalKinds(e){return!N(e,`operator_approvals`)||/kind\s+text\s+not\s+null\s+check\s*\(\s*kind\s+in\s*\(\s*'exec'\s*,\s*'plugin'\s*,\s*'system-agent'\s*\)\s*\)/.test(tableSql$1(e)?.toLowerCase()??``)}function assertCanonicalOperatorApprovalKinds(e,t){if(!hasCanonicalOperatorApprovalKinds(e))throw new M(`OpenClaw state database ${t} has a legacy operator approval schema; run openclaw doctor --fix to migrate it.`)}function isCanonicalOperatorApprovalKind(e){return e===`exec`||e===`plugin`||e===`system-agent`}function detectOperatorApprovalSchemaMigration(e,t){return hasCanonicalOperatorApprovalKinds(e)?[]:[{kind:`operator-approvals-system-agent`,path:t}]}function*operatorApprovalResolutionRefs(e){let t=e.prepare(`SELECT approval_id, kind, resolution_ref FROM operator_approvals`).all();for(let e of t){if(typeof e.approval_id!=`string`||!isCanonicalOperatorApprovalKind(e.kind))throw Error(`operator approval row cannot be assigned a transport reference`);let t=buildApprovalResolutionRef({approvalId:e.approval_id,approvalKind:e.kind});yield{approvalId:e.approval_id,resolutionRef:t,current:e.resolution_ref}}}function hasOperatorApprovalResolutionRefConflict(e){return e.prepare(`SELECT canonical.approval_id
         FROM operator_approvals AS canonical
         JOIN operator_approvals AS referenced
           ON canonical.approval_id = referenced.resolution_ref
         WHERE canonical.approval_id <> referenced.approval_id
         LIMIT 1`).get()!==void 0}function ensureOperatorApprovalResolutionRefs(e){N(e,`operator_approvals`)&&sn(e,()=>{O(e,`operator_approvals`,`resolution_ref TEXT`);let t=e.prepare(`UPDATE operator_approvals SET resolution_ref = ? WHERE approval_id = ?`);for(let n of operatorApprovalResolutionRefs(e))n.current!==n.resolutionRef&&t.run(n.resolutionRef,n.approvalId);if(hasOperatorApprovalResolutionRefConflict(e))throw Error(`operator approval ids conflict with durable transport references`);e.exec(`
      CREATE UNIQUE INDEX IF NOT EXISTS idx_operator_approvals_resolution_ref
        ON operator_approvals(resolution_ref);
    `)})}function nullableTextValue(e,t){if(!e||!Object.hasOwn(e,t))return;let n=e[t];return typeof n==`string`||n===null?n:void 0}function*legacySubagentRetainedResultRewrites(e){let t=k(e,`subagent_runs`,`pending_final_delivery_payload_json`)?`run_id, payload_json, pending_final_delivery_payload_json`:`run_id, payload_json`,n=e.prepare(`SELECT ${t} FROM subagent_runs ORDER BY run_id LIMIT 1`),r=e.prepare(`SELECT ${t} FROM subagent_runs WHERE run_id > ? ORDER BY run_id LIMIT 1`),i=n.get();for(;i;){let e=i.run_id,t=Ee(i.payload_json)??null,n=t?R(t.parentCompletion):null,a=n?.completionTarget===`parent`?n:t,o=a?R(a.completion):null;if(a&&o){let n=R(a.delivery),r=n?R(n.payload):null,s=i.pending_final_delivery_payload_json?Ee(i.pending_final_delivery_payload_json)??null:null;if(r&&(Object.hasOwn(r,`frozenResultText`)||Object.hasOwn(r,`fallbackFrozenResultText`))||s&&(Object.hasOwn(s,`frozenResultText`)||Object.hasOwn(s,`fallbackFrozenResultText`))){let n=nullableTextValue(r,`frozenResultText`)??nullableTextValue(s,`frozenResultText`),a=nullableTextValue(r,`fallbackFrozenResultText`)??nullableTextValue(s,`fallbackFrozenResultText`);nullableTextValue(o,`resultText`)==null&&n!==void 0&&(o.resultText=n),nullableTextValue(o,`fallbackResultText`)==null&&a!==void 0&&(o.fallbackResultText=a),delete r?.frozenResultText,delete r?.fallbackFrozenResultText,yield{runId:e,payloadJson:JSON.stringify(t),current:i.payload_json}}}i=r.get(e)}}function repairLegacySubagentRetainedResults(e){if(!N(e,`subagent_runs`))return;let repair=()=>{let t=e.prepare(`UPDATE subagent_runs
          SET payload_json = ?
        WHERE run_id = ?`);for(let n of legacySubagentRetainedResultRewrites(e))t.run(n.payloadJson,n.runId)};e.isTransaction?repair():sn(e,repair)}function repairLegacySubagentExecutionPayloads(e){N(e,`subagent_runs`)&&e.exec(`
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
    
    WHERE json_valid(payload_json)
      AND (json_type(payload_json, '$.startedAt') IS NOT NULL
        OR json_type(payload_json, '$.endedAt') IS NOT NULL
        OR json_type(payload_json, '$.outcome') IS NOT NULL);
  `)}function backfillAcpReplayEstimatedBytes(e,t=!1){if(!N(e,`acp_replay_events`)||!k(e,`acp_replay_events`,`estimated_bytes`))return;let n=`state.repair.acpReplayUtf8Accounting`,r=N(e,`config_machine_state`)?A(e):void 0;if(!t&&r&&P(e,r.selectFrom(`config_machine_state`).select(`state_key`).where(`state_key`,`=`,n)))return;let i=A(e),a=e.prepare(`UPDATE acp_replay_events SET estimated_bytes = ? WHERE session_id = ? AND seq = ?`);for(let t of Rt(e,i.selectFrom(`acp_replay_events`).select([`session_id`,`seq`,`session_key`,`run_id`,`update_json`,`estimated_bytes`]))){let e=estimateAcpEventRowBytes({sessionId:t.session_id,sessionKey:t.session_key,runId:t.run_id,updateJson:t.update_json});E(t.estimated_bytes)!==e&&a.run(e,t.session_id,t.seq)}let o=e.prepare(`UPDATE acp_replay_sessions SET estimated_bytes = ? WHERE session_id = ?`);for(let t of Rt(e,i.selectFrom(`acp_replay_sessions as s`).select([`s.session_id`,`s.session_key`,`s.cwd`,`s.estimated_bytes`]).select(e=>e.fn.coalesce(e.selectFrom(`acp_replay_events as e`).select(e=>e.fn.sum(`e.estimated_bytes`).as(`total`)).whereRef(`e.session_id`,`=`,`s.session_id`),e.val(0)).as(`event_bytes`)))){let e=estimateAcpSessionRowBytes({sessionId:t.session_id,sessionKey:t.session_key,cwd:t.cwd})+E(t.event_bytes);E(t.estimated_bytes)!==e&&o.run(e,t.session_id)}r&&F(e,r.insertInto(`config_machine_state`).values({state_key:n,value_json:`true`,updated_at_ms:Date.now()}).onConflict(e=>e.column(`state_key`).doNothing()))}function backfillCronRunLogEntryJson(e){if(!N(e,`cron_run_logs`)||!k(e,`cron_run_logs`,`entry_json`))return;let t=e.prepare(`SELECT store_key, job_id, seq, ts
         FROM cron_run_logs
        WHERE entry_json = '{}'`).all();if(t.length===0)return;let n=e.prepare(`UPDATE cron_run_logs
        SET entry_json = ?
      WHERE store_key = ? AND job_id = ? AND seq = ?`);for(let e of t)n.run(JSON.stringify({ts:E(e.ts),jobId:e.job_id,action:`finished`}),e.store_key,e.job_id,e.seq)}function textField(e,t){let n=e?.[t];return typeof n==`string`&&n.trim()?n:null}function*cronJobProjectionRewrites(e){let t=e.prepare(`SELECT store_key, job_id, job_json, updated_at, name, enabled, agent_id, payload_kind,
              runtime_updated_at_ms
         FROM cron_jobs
        WHERE payload_kind = 'message'
           OR name = ''`).all();for(let e of t){let t=Ee(e.job_json)??null;if(!t)continue;let n=R(t.schedule),r=R(t.payload),i=textField(n,`kind`),a=textField(r,`kind`),o=i===`at`&&textField(n,`at`),s=i===`every`&&Qn(n?.everyMs)!=null,c=i===`cron`&&textField(n,`expr`),l=a===`systemEvent`&&textField(r,`text`),u=a===`agentTurn`&&textField(r,`message`);if(!n||!r||!a||!o&&!s&&!c||!l&&!u)continue;let d={name:textField(t,`name`)??e.job_id,enabled:t.enabled===!1?0:1,agentId:textField(t,`agentId`),payloadKind:a,runtimeUpdatedAtMs:Qn(t.updatedAtMs)??(E(e.updated_at)||0)},f=e.name===d.name&&Number(e.enabled)===d.enabled&&e.agent_id===d.agentId&&e.payload_kind===d.payloadKind&&Number(e.runtime_updated_at_ms)===d.runtimeUpdatedAtMs;yield{storeKey:e.store_key,jobId:e.job_id,projection:d,unchanged:f}}}function canBackfillCronJobs(e){return N(e,`cron_jobs`)&&k(e,`cron_jobs`,`job_json`)&&k(e,`cron_jobs`,`payload_kind`)}function backfillCronJobsFromJobJson(e){if(!canBackfillCronJobs(e))return;let t=e.prepare(`UPDATE cron_jobs
        SET name = ?,
            enabled = ?,
            agent_id = ?,
            payload_kind = ?,
            runtime_updated_at_ms = ?
      WHERE store_key = ?
        AND job_id = ?`);for(let{storeKey:n,jobId:r,projection:i}of cronJobProjectionRewrites(e))t.run(i.name,i.enabled,i.agentId,i.payloadKind,i.runtimeUpdatedAtMs,n,r)}const bi=[[`entry_kind`,`entryKind`],[`session_key`,`sessionKey`],[`channel`,`channel`],[`target`,`target`],[`account_id`,`accountId`],[`last_attempt_at`,`lastAttemptAt`],[`last_error`,`lastError`],[`recovery_state`,`recoveryState`],[`platform_send_started_at`,`platformSendStartedAt`]];function*deliveryQueueProjectionRewrites(e){let t=e.prepare(`SELECT queue_name, id, entry_json, retry_count,
              ${bi.map(([e])=>e).join(`, `)}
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
            OR account_id IS NULL)`).all();for(let e of t){let t=Ee(e.entry_json)??null;if(!t)continue;let n=R(t.session),r=R(t.route),i=R(t.deliveryContext),a={entryKind:textField(t,`kind`),sessionKey:textField(t,`sessionKey`)??textField(n,`key`),channel:textField(t,`channel`)??textField(r,`channel`)??textField(i,`channel`),target:textField(t,`to`)??textField(r,`to`)??textField(i,`to`),accountId:textField(t,`accountId`)??textField(r,`accountId`)??textField(i,`accountId`),retryCount:Zn(t.retryCount,{min:0})??0,lastAttemptAt:Zn(t.lastAttemptAt,{min:0})??null,lastError:textField(t,`lastError`),recoveryState:textField(t,`recoveryState`),platformSendStartedAt:Zn(t.platformSendStartedAt,{min:0})??null},o=Number(e.retry_count)===a.retryCount&&bi.every(([t,n])=>{let r=a[n];return r===null||(typeof e[t]==`bigint`?Number(e[t]):e[t])===r});yield{queueName:e.queue_name,id:e.id,projection:a,unchanged:o}}}function canBackfillDeliveryQueue(e){return N(e,`delivery_queue_entries`)&&k(e,`delivery_queue_entries`,`entry_json`)&&k(e,`delivery_queue_entries`,`retry_count`)}function backfillDeliveryQueueEntriesFromEntryJson(e){if(!canBackfillDeliveryQueue(e))return;compactLegacyDeliveryQueueFailures(e);let t=e.prepare(`UPDATE delivery_queue_entries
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
        AND id = ?`);for(let{queueName:n,id:r,projection:i}of deliveryQueueProjectionRewrites(e))t.run(i.entryKind,i.sessionKey,i.channel,i.target,i.accountId,i.retryCount,i.lastAttemptAt,i.lastError,i.recoveryState,i.platformSendStartedAt,n,r)}const xi=I(Symbol.for(`openclaw.stateSchemaMutationConflictError`),()=>class extends Error{constructor(e,t){super(`OpenClaw refused shared state schema mutation at ${e} because another Gateway owns that state directory. Stop that Gateway or perform the update through its managed restart path, then retry.`,{cause:t}),this.name=`StateSchemaMutationConflictError`}});function acquireSchemaMaintenanceLease({databasePath:e,busyTimeoutMs:t}){if(s(e))return;let n=Me(e),r=Ln(n);if(r)r.assertCurrent();else try{return Mn(n,{busyTimeoutMs:t})}catch(e){throw e instanceof Cn?new xi(n,e):e}}function withStateDatabaseSchemaMaintenance(e,t){let n=acquireSchemaMaintenanceLease(e);return n?Ce(n,`state schema mutation`,()=>n.run(t)):t()}async function withStateDatabaseSchemaMaintenanceAsync(e,t){let n=acquireSchemaMaintenanceLease(e);if(!n)return await t();let r;try{r={value:await n.run(t)}}catch(e){r={error:e}}try{n.release()}catch(e){throw`error`in r?xe([r.error,e],`state schema mutation and resource release both failed`,r.error):new Ae(`state schema mutation completed, but releasing its resource failed`,e)}if(`error`in r)throw r.error;return r.value}const Si=[`device_identities`,`device_auth_tokens`,`gateway_origin_device_tokens`,`exec_approvals_config`],Ci=`CREATE TABLE device_identities (
  identity_key TEXT NOT NULL PRIMARY KEY,
  device_id TEXT NOT NULL,
  public_key_pem TEXT NOT NULL,
  private_key_pem TEXT NOT NULL,
  created_at_ms INTEGER NOT NULL,
  updated_at_ms INTEGER NOT NULL
) STRICT;
CREATE INDEX idx_device_identities_device
  ON device_identities(device_id, updated_at_ms DESC);
CREATE TABLE device_auth_tokens (
  device_id TEXT NOT NULL,
  role TEXT NOT NULL,
  token TEXT NOT NULL,
  scopes_json TEXT NOT NULL,
  updated_at_ms INTEGER NOT NULL,
  PRIMARY KEY (device_id, role)
) STRICT;
CREATE INDEX idx_device_auth_tokens_updated
  ON device_auth_tokens(updated_at_ms DESC, device_id, role);
CREATE TABLE gateway_origin_device_tokens (
  gateway_scope TEXT NOT NULL,
  device_id TEXT NOT NULL,
  role TEXT NOT NULL,
  token TEXT NOT NULL,
  scopes_json TEXT NOT NULL,
  updated_at_ms INTEGER NOT NULL,
  PRIMARY KEY (gateway_scope, device_id, role)
) STRICT;
CREATE TABLE native_exec_socket_credentials (
  socket_key TEXT NOT NULL PRIMARY KEY CHECK (socket_key = 'current'),
  socket_path TEXT,
  socket_token TEXT,
  updated_at_ms INTEGER NOT NULL
) STRICT;
CREATE TABLE client_credential_migration (
  version INTEGER PRIMARY KEY CHECK (version = 1),
  source_store TEXT NOT NULL,
  phase TEXT NOT NULL CHECK (phase IN ('copied', 'complete')),
  updated_at_ms INTEGER NOT NULL
) STRICT;`;function hasLegacyCronRunLogs(e){let t=j(e);return t?t.tables.has(`cron_run_logs`):!!e.prepare(`SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'cron_run_logs' LIMIT 1`).get()}const wi=[`audit_events`,`audit_identity_keys`].map(e=>({name:e,sql:_(h(B,e))}));let Ti;const Ei=[`sequence`,`event_id`,`source_id`,`source_sequence`,`occurred_at`,`kind`,`action`,`status`,`error_code`,`actor_type`,`actor_id`,`agent_id`,`session_key`,`session_id`,`run_id`,`tool_call_id`,`tool_name`],Di=[...Ei.flatMap(e=>e===`source_id`?[e,`schema_version`]:[e]),`direction`,`channel`,`conversation_kind`,`message_outcome`,`reason_code`,`delivery_kind`,`failure_stage`,`duration_ms`,`result_count`,`account_ref`,`conversation_ref`,`message_ref`,`target_ref`];function tableHasCanonicalColumns(e,t,n,r,i){let a=e.prepare(`PRAGMA table_info(${t})`).all(),o=a.filter(e=>Number(e.pk??0)>0);return a.length===n.length&&a.every((e,t)=>e.name===n[t])&&o.length===1&&o[0]?.name===r&&i.every(e=>a.some(t=>t.name===e&&Number(t.notnull??0)===1))}function tableSql(e,t){let n=e.prepare(`SELECT sql FROM sqlite_master WHERE type = 'table' AND name = ?`).get(t);return typeof n?.sql==`string`?n.sql:void 0}function tableHasUniqueColumns(e,t,n){let r=e.prepare(`PRAGMA index_list(${t})`).all();return n.every(t=>r.some(n=>{if(Number(n.unique??0)!==1||typeof n.name!=`string`)return!1;let r=n.name.replaceAll(`'`,`''`),i=e.prepare(`PRAGMA index_info('${r}')`).all();return i.length===1&&i[0]?.name===t}))}function hasCanonicalAuditEventTable(e,t,n){let r=tableSql(e,`audit_events`)?.toLowerCase();return tableHasCanonicalColumns(e,`audit_events`,t,`sequence`,n)&&typeof r==`string`&&/\bsequence\s+integer\s+primary\s+key\s+autoincrement\b/.test(r)&&tableHasUniqueColumns(e,`audit_events`,[`event_id`,`source_id`])}function hasCanonicalAuditIdentityKeyTable(e){if(!N(e,`audit_identity_keys`))return!1;let t=tableSql(e,`audit_identity_keys`)?.toLowerCase();return tableHasCanonicalColumns(e,`audit_identity_keys`,[`id`,`key_id`,`key`,`created_at`],`id`,[`id`,`key_id`,`key`,`created_at`])&&typeof t==`string`&&/\bcheck\s*\(\s*id\s*=\s*1\s*\)/.test(t)}function hasCanonicalAuditEventsSchema(e){let t=j(e);return t&&wi.every(({name:e,sql:n})=>_(t.tableSql.get(e)??null)===n)?!0:N(e,`audit_events`)?(Ti??={tables:De(ct(B),`canonical shared-state catalog`).tables.filter(e=>wi.some(({name:t})=>t===e.name)).map(e=>Object.assign({},e,{indexes:e.indexes.filter(e=>e.unique===1)})),views:[]},Tt(e,Ti,{allowCompatibleAdditiveColumns:!0}).length===0||hasCanonicalAuditEventTable(e,Di,[`event_id`,`source_id`,`schema_version`,`source_sequence`,`occurred_at`,`kind`,`action`,`status`,`actor_type`,`actor_id`])&&hasCanonicalAuditIdentityKeyTable(e)):D(e)<2&&!N(e,`audit_identity_keys`)}function canRepairLegacyAuditEventsSchema(e){return!N(e,`audit_events`)||N(e,`audit_events_migration_new`)||k(e,`audit_events`,`schema_version`)?!1:(!N(e,`audit_identity_keys`)||hasCanonicalAuditIdentityKeyTable(e))&&hasCanonicalAuditEventTable(e,Ei,[`event_id`,`source_id`,`source_sequence`,`occurred_at`,`kind`,`action`,`status`,`actor_type`,`actor_id`,`agent_id`,`run_id`])}function parseStateLeaseProcessOwner(e){let t=Ee(e??``)?.owner;if(!L(t))return null;let{pid:n,host:r,startedAt:i}=t;return typeof n!=`number`||!Number.isSafeInteger(n)||n<=0||typeof r!=`string`||!r||i!==null&&(typeof i!=`number`||!Number.isSafeInteger(i)||i<0)?null:{pid:n,host:r,startedAt:i,...t.machineIdentity===void 0?{}:{machineIdentity:Rn.safeParse(t.machineIdentity).data??null},...t.processNamespace===void 0?{}:{processNamespace:Dn.safeParse(t.processNamespace).data??null}}}function readStateLeaseProcessOwnerStatus(e,t){if(!e)return`unknown`;let n=Bn(e.processNamespace,{ownerHost:e.host,machineIdentity:e.machineIdentity,readGatewayHeartbeat:t===void 0?void 0:()=>t});return n===`same`?readSameNamespaceProcessOwnerStatus(e):n}function readSameNamespaceProcessOwnerStatus(e){if(qn(e.pid))return`dead`;let t=Jn(e.pid);return e.startedAt===null||t===null?`unknown`:t===e.startedAt?`live`:`dead`}const Oi=He().int().min(0).max(2**53-1);Re(`reason`,[x({reason:C(`expired`),expiresAt:Oi,expiredByMs:Oi,heartbeatAgeMs:Oi,renewalTimerLateByMs:Oi.optional()}),x({reason:C(`replaced`),owner:C(`[redacted]`)}),x({reason:C(`missing`)}),x({reason:C(`storage-failed`)}),x({reason:C(`admission-failed`)})]);function readOpenClawStateLease(e,t){return P(e,A(e).selectFrom(`state_leases`).select([`owner`,`created_at as createdAt`,`expires_at as expiresAt`,`heartbeat_at as heartbeatAt`,`payload_json as payloadJson`]).where(`scope`,`=`,t.scope).where(`lease_key`,`=`,t.key))}const ki={scope:`gateway-owner`,key:`global`};function parseSupervisor(e){if(e===null)return null;if(!L(e)||e.kind!==`launchd`&&e.kind!==`systemd`&&e.kind!==`schtasks`&&e.kind!==`external`||e.name!==null&&(typeof e.name!=`string`||!e.name.trim()))throw Error(`Gateway owner lease supervisor could not be verified`);return{kind:e.kind,name:e.name}}function readGatewayOwnerLeaseFromDatabase(e,t){if(N(e,`state_leases`))return decodeGatewayOwnerLease(readOpenClawStateLease(e,ki),t)}function decodeGatewayOwnerLease(e,t){if(!e)return;let n=parseStateLeaseProcessOwner(e.payloadJson),r=Ee(e.payloadJson??``);if(!n||!r||typeof r.port!=`number`||!Number.isInteger(r.port)||r.port<=0||r.port>65535||r.mode!==`foreground`&&r.mode!==`supervised`)throw Error(`Gateway owner lease identity could not be verified`);if(t!==void 0&&r.port!==t)return;let i=parseSupervisor(r.supervisor);if(r.mode===`foreground`!=(i===null))throw Error(`Gateway owner lease supervisor does not match its listener mode`);return{...n,owner:e.owner,heartbeatAt:e.heartbeatAt??e.createdAt,port:r.port,mode:r.mode,supervisor:i,...typeof r.listeningAt==`number`?{listeningAt:r.listeningAt}:{},...typeof r.externalRestartReceipt==`string`?{externalRestartReceipt:r.externalRestartReceipt}:{},...typeof r.stateDatabaseProvenance==`string`?{stateDatabaseProvenance:r.stateDatabaseProvenance}:{},state:readStateLeaseProcessOwnerStatus(n,e.heartbeatAt??e.createdAt),expired:e.expiresAt===null||e.expiresAt<=Date.now(),...n.processNamespace===void 0?{expiresAt:e.expiresAt}:{}}}let Ai;function bootFingerprint(e,t){return[ir(),e,t,z].join(`\0`)}function mayShareAgentDatabaseFile(e,t){if(e===t)return!0;try{let n=tr.statSync(e,{bigint:!0,throwIfNoEntry:!1}),r=tr.statSync(t,{bigint:!0,throwIfNoEntry:!1});return!n||!r||n.dev===r.dev&&n.ino===r.ino}catch{return!0}}function createAgentDatabaseLeaseStaleReasonReader(){let e;return t=>{if(qn(t.owner_pid))return`owner-pid-dead`;if(t.owner_start_time===null){if(t.opened_at<=0)return;if(e===void 0)try{e=zn(process.env)()}catch{e=null}return En(t.opened_at,e??void 0)?`owner-prior-boot`:void 0}let n=Jn(t.owner_pid);return n!==null&&t.owner_start_time!==n?`owner-start-time-changed`:void 0}}function readAgentDatabaseLeaseProvenance(e){try{if(Ai===void 0&&(Ai=null,[`linux`,`darwin`,`win32`].includes(process.platform))){let e=zn(process.env)(),t=e.platform===`linux`?tr.readlinkSync(`/proc/self/ns/pid`):e.platform;Ai=bootFingerprint(e.identity,t)}if(!Ai)return null;let t=tr.statSync(e,{bigint:!0});return t.isFile()?`process-v1:${er(`sha256`).update(`${Ai}\0${t.dev}:${t.ino}`).digest(`hex`)}`:null}catch{return null}}const ji=S().refine(e=>!e.includes(`\0`),`Must not contain NUL`),Mi=Ie([ji,Le(ji).min(1).refine(e=>!!e[0]?.length,`Executable must not be empty`)]),Q=Ie([Mi,Ve(S(),Mi)]),Ni=S().regex(/^[a-f0-9]{40}(?:[a-f0-9]{24})?$/u),Pi=S().regex(/^[A-Za-z_][A-Za-z0-9_]*$/u),Fi=Ve(Pi,x({description:S().optional(),documentationUrl:S().optional()}).passthrough()).refine(e=>Object.keys(e).length<=16,`At most 16 setup secrets may be requested`),Ii=Ve(S().regex(/^[A-Za-z_][A-Za-z0-9_]*$/u),ji),Li=x({source:ze([`devcontainer`,`script`,`detected`,`none`]),identity:Ni.optional(),inputs:Ve(S(),Ni),env:Ve(S().regex(/^[A-Za-z_][A-Za-z0-9_]*$/u),ji.nullable()),secretNames:Le(Pi).max(16).optional(),ignoredPropertiesNote:S().optional(),onCreate:Q.optional(),updateContent:Q.optional(),postCreate:Q.optional(),postStart:Q.optional(),detectedInstall:Q.optional()}).strict();x({onCreateCommand:Q.optional(),updateContentCommand:Q.optional(),postCreateCommand:Q.optional(),postStartCommand:Q.optional(),secrets:Fi.optional(),containerEnv:Ii.optional(),remoteEnv:Ve(S().regex(/^[A-Za-z_][A-Za-z0-9_]*$/u),ji.nullable()).optional()}).passthrough();const Ri=S().regex(/^[a-f0-9]{64}$/u),zi=x({nodeBootstrapSha256:Ri,enabledPluginIds:Le(S().min(1).max(256)).max(256),workerBundleHash:Ri,workerArchiveSha256:Ri,openclawVersion:S().min(1).max(128),protocolFeatures:Le(S().min(1).max(128)).max(64)}).strict(),Bi=x({machineClass:S().min(1).max(256),platform:S().min(1).max(64),arch:S().min(1).max(64).optional(),profileKey:Ri.optional()}).strict(),Vi=x({key:Ri,cacheKey:Ri,contractVersion:Ie([C(1),C(2)]),setupRecipe:S().regex(/^[a-f0-9]{40}(?:[a-f0-9]{24})?$/u).optional(),runSetupScript:Be().optional(),recipe:Li.optional(),target:Bi,artifacts:zi}).strict(),Hi=Vi.omit({setupRecipe:!0,runSetupScript:!0,recipe:!0}).extend({source:ze([`empty`,`image`])});function readWorkerProjectPreparation(e){if(!L(e)||e.preparation===void 0)return;let t=Vi.safeParse(e.preparation);if(!t.success)throw Error(`Worker project preparation identity is invalid`);return t.data}function readWorkerPreparation(e){if(e.runtimePreparation===void 0)return readWorkerProjectPreparation(e.project);let t=Hi.safeParse(e.runtimePreparation);if(!t.success||e.project!==void 0)throw Error(`Worker runtime preparation identity is invalid`);return t.data}function historicalImageQuery(e){return A(e).selectFrom(`worker_environments`).select([`environment_id`,`profile_snapshot_json`]).where(t=>t(nt(e,t.ref(`profile_snapshot_json`)),`=`,1)).where(t=>t(ot(e,t.ref(`profile_snapshot_json`),t.val(`$.project.kind`)),`=`,`image`))}function migrateHistoricalImageReserveSnapshots(e){if(!N(e,`worker_environments`))return[];let t=F(e,historicalImageQuery(e)).rows;for(let n of t){if(typeof n.profile_snapshot_json!=`string`||typeof n.environment_id!=`string`)throw Error(`Historical image reserve row is invalid`);let t=JSON.parse(n.profile_snapshot_json),r=L(t)?t.project:void 0;if(!L(t)||!L(r)||r.kind!==`image`||typeof r.key!=`string`||!/^[a-f0-9]{64}$/u.test(r.key)||!L(r.preparation)||t.runtimePreparation!==void 0||t.historicalProfileSnapshotJson!==void 0)throw Error(`Historical image reserve snapshot has conflicting or invalid preparation`);t.runtimePreparation={...r.preparation,source:`empty`},delete t.project,readWorkerPreparation(t),t.historicalProfileSnapshotJson=n.profile_snapshot_json,F(e,A(e).updateTable(`worker_environments`).set({profile_snapshot_json:JSON.stringify(t)}).where(`environment_id`,`=`,n.environment_id))}return t.length>0?[`Migrated historical image reserves with original snapshot evidence retained`]:[]}function migrateCronDeliveryAttemptState(e,t){return t<20&&N(e,`cron_run_receipts`)?O(e,`cron_run_receipts`,`delivery_attempt_state TEXT NOT NULL DEFAULT 'unknown' CHECK (delivery_attempt_state IN ('unknown', 'not-started', 'started'))`):!1}const Ui={version:21,tables:[`meeting_transcript_sessions`,`meeting_transcript_summaries`,`delivery_queue_entries`],columns:[...[`source_account_id`,`source_guild_id`,`source_channel_id`,`source_meeting_url`,`source_thread_ts`,`source_file_id`,`metadata_agent_id`].map(e=>`meeting_transcript_sessions.${e}`),`meeting_transcript_summaries.overview`,`delivery_queue_entries.retention_id_prefix`,`delivery_queue_entries.retention_max_age_ms`,`delivery_queue_entries.retention_max_entries`],migrate:migratePredicateColumnsV21,applied:`Derived meeting transcript selectors and bounded delivery retention columns (v21)`};function migratePredicateColumnsV21(e,t){let n=t===21&&Ui.columns.some(t=>{let n=t.indexOf(`.`),r=t.slice(0,n);return N(e,r)&&!k(e,r,t.slice(n+1))});if(t>=21&&!n)return!1;let r=!1,text=(e,t)=>`CASE WHEN json_valid(${e}) THEN CASE WHEN json_type(${e}, '${t}') = 'text' THEN json_extract(${e}, '${t}') END END`;if(N(e,`meeting_transcript_sessions`)){let t=[`accountId`,`guildId`,`channelId`,`meetingUrl`,`threadTs`,`fileId`],n=[`source_account_id`,`source_guild_id`,`source_channel_id`,`source_meeting_url`,`source_thread_ts`,`source_file_id`];for(let t of[...n,`metadata_agent_id`])r=O(e,`meeting_transcript_sessions`,`${t} TEXT`)||r;e.exec(`UPDATE meeting_transcript_sessions SET
      ${n.map((e,n)=>`${e} = ${text(`source_json`,`$.${t[n]}`)}`).join(`,`)},
      metadata_agent_id = ${text(`metadata_json`,`$.agentId`)}`)}return N(e,`meeting_transcript_summaries`)&&(r=O(e,`meeting_transcript_summaries`,`overview TEXT`)||r,e.exec(`UPDATE meeting_transcript_summaries SET overview = ${text(`summary_json`,`$.overview`)}`)),N(e,`delivery_queue_entries`)&&(r=O(e,`delivery_queue_entries`,`retention_id_prefix TEXT`)||r,r=O(e,`delivery_queue_entries`,`retention_max_age_ms INTEGER`)||r,r=O(e,`delivery_queue_entries`,`retention_max_entries INTEGER`)||r,e.exec(`UPDATE delivery_queue_entries SET
      (retention_id_prefix, retention_max_age_ms, retention_max_entries) = (
        SELECT id_prefix, max_age_ms, max_entries FROM (
          SELECT json_extract(entry_json, '$.completionRetention.idPrefix') id_prefix,
            json_extract(entry_json, '$.completionRetention.maxAgeMs') max_age_ms,
            json_extract(entry_json, '$.completionRetention.maxEntries') max_entries
          WHERE json_valid(entry_json)
            AND json_type(entry_json, '$.completionRetention') = 'object'
        ) WHERE typeof(id_prefix) = 'text' AND id_prefix <> ''
          AND substr(id, 1, length(id_prefix)) = id_prefix
          AND typeof(max_age_ms) = 'integer' AND max_age_ms BETWEEN 1 AND 9007199254740991
          AND typeof(max_entries) = 'integer' AND max_entries BETWEEN 1 AND 9007199254740991
      )`)),r}function withLegacyStateHeadLayout(e){return e.replace(/(CREATE TABLE IF NOT EXISTS session_state_heads \([\s\S]*?\n\) STRICT), WITHOUT ROWID;/u,`$1;`)}function migrateSessionStateHeadLayoutV26(e,t){return t<26&&Mt(e,`session_state_heads`)}function withLegacyStateWriteIndexes(e){return`${e.replace(/ON state_leases\(owner\);/u,`ON state_leases(owner, updated_at DESC);`)}
CREATE INDEX IF NOT EXISTS idx_skill_usage_key
  ON skill_usage(skill_key, skill_file);
CREATE INDEX IF NOT EXISTS idx_acp_replay_events_session_seq
  ON acp_replay_events(session_id, seq);
`}function migrateStateWriteIndexesV27(e,t){return t>=27?!1:(e.exec(`
  DROP INDEX IF EXISTS idx_acp_replay_events_session_seq;
  DROP INDEX IF EXISTS idx_skill_usage_key;
  DROP INDEX IF EXISTS idx_state_leases_owner;
`),!0)}function withLegacySubagentMaintenanceProtected(e){return e.replace(`  maintenance_protected INTEGER,
`,``).replace(`CREATE INDEX IF NOT EXISTS idx_subagent_runs_maintenance_protected
  ON subagent_runs(created_at, run_id)
  WHERE maintenance_protected IS NULL OR maintenance_protected != 0;
`,``)}const Wi=/* @__PURE__ */ new Map;function getOpenClawStateRuntimeSchema(e,t=B){let{includeVersionLazyAdditiveTables:n,includeAgentDeletionJournal:r=!0}=e,i=t===B,a=`${n}:${r}:${i?`current`:t}`,o=Wi.get(a);if(o!==void 0)return o;let s=t,c=[...n?tn:un,...r?[]:cn],l=n?mn:rn;for(let e of c)(i||s.includes(`CREATE TABLE IF NOT EXISTS ${e} (`))&&(s=s.replace(h(s,e,{errorMessage:`lazy additive state schema block is missing for ${e}`}),``));for(let e of l){let t=s.indexOf(`CREATE INDEX IF NOT EXISTS ${e}`),n=s.indexOf(`CREATE UNIQUE INDEX IF NOT EXISTS ${e}`),r=t>=0?t:n;if(r<0&&!i)continue;let a=r>=0?s.indexOf(`;`,r):-1;if(r<0||a<0)throw Error(`lazy additive state schema index is missing for ${e}`);s=`${s.slice(0,r)}${s.slice(a+1)}`}return Wi.set(a,s),s}function withLegacyWorkshopActivity(e){let t=h(e,`skill_workshop_activity`);return e.replace(`${t}\n\n`,``)}function withLegacySessionInbox(e){let t=h(e,`session_inbox`,{endMarker:`WHERE state <> 'delivered';`});return e.replace(`${t}\n\n`,``)}function withLegacyWebPushOpenClawIdGrants(e){let t=h(e,`web_push_subscription_openclaw_id_grants`);return e.replace(`\n${t}\n`,``)}function getOpenClawStatePredecessorSchema(e){let t=B;for(let[n,r]of[[42,withLegacyWebPushOpenClawIdGrants],[42,withLegacySubagentMaintenanceProtected],[42,withLegacySessionInbox],[42,withLegacyWorkshopActivity],[42,withLegacyWorkerLossRecovery],[41,withLegacyApprovalProfile],[40,withLegacyWorkerProvisionSource],[40,withLegacyStateV40Additions],[39,withLegacyWorkerRetention],[38,withLegacyRepositoryDiskAuthority],[37,withLegacyWorkerResourceReceipts],[36,withLegacyTemplateStateSchema],[35,withLegacyLocalWorkspaceCas],[31,withLegacyLocalWorkspaceManifests],[27,withLegacyStateWriteIndexes],[26,withLegacyStateHeadLayout]])e<n&&(t=r(t));return t}const Gi=`worker_session_placements`,Ki=`repository_preparation TEXT`;function migrateHistoricalRepositoryPreparation(e){if(!k(e,Gi,`repository_preparation`))return!1;let t=h(getOpenClawStatePredecessorSchema(21),Gi).replace(`  remote_workspace_dir TEXT,`,`  `+Ki+`,
  remote_workspace_dir TEXT,`),n=pt(e)(Gi),r=Zt(t,Gi);if(n?.strict===1&&n.withoutRowid===0&&ar(n.definition,r))return!1;let i=t.replace(Ki+`,`,Ki+` CHECK (repository_preparation IN ('pending', 'ready', 'failed')),`).replace(`  CHECK (
    (state IN`,`  CHECK (repository_preparation IS NULL OR (repository_preparation = 'ready' AND workspace_base_manifest_ref IS NOT NULL) OR (repository_preparation = 'failed' AND state IN ('starting', 'active', 'draining', 'reconciling', 'reclaimed', 'failed')) OR (repository_preparation = 'pending' AND workspace_base_manifest_ref IS NULL AND state IN ('starting', 'active', 'draining', 'reconciling', 'reclaimed', 'failed'))),
  CHECK (
    (state IN`).replaceAll(`AND workspace_base_manifest_ref IS NOT NULL AND remote_workspace_dir`,`AND (workspace_base_manifest_ref IS NOT NULL OR repository_preparation IS 'pending' OR repository_preparation IS 'failed') AND remote_workspace_dir`);if(!n||n.strict!==1||n.withoutRowid!==0||!ar(n.definition,Zt(i,Gi)))throw Error(`Unrecognized historical worker placement schema; preserve the store for explicit recovery.`);if(e.prepare(`SELECT 1 FROM worker_session_placements WHERE repository_preparation IN ('pending', 'failed') AND turn_claim_owner = 'worker' LIMIT 1`).get())throw Error(`Historical repository preparation retains a worker turn claim; reconcile its owned cleanup before migrating.`);let a=Xt(e).filter(e=>e.tbl_name===Gi&&(e.type===`index`||e.type===`trigger`)&&e.sql!==null),o=n.columns.map(e=>e.name),s=o.map(e=>e===`state`?`CASE WHEN repository_preparation IN ('pending', 'failed') THEN 'failed' ELSE state END`:e===`recovery_error`?`CASE WHEN repository_preparation IN ('pending', 'failed') THEN 'Historical repository preparation ' || repository_preparation || ' (previous placement ' || state || '); owned cleanup required before recovery.' || CASE WHEN recovery_error IS NULL THEN '' ELSE ' ' || recovery_error END ELSE recovery_error END`:v(e));e.exec(t.replace(`CREATE TABLE IF NOT EXISTS `+Gi,`CREATE TABLE worker_session_placements_historical_migration`)+` INSERT INTO worker_session_placements_historical_migration (rowid, `+o.map(v).join(`, `)+`) SELECT rowid, `+s.join(`, `)+` FROM worker_session_placements; DROP TABLE worker_session_placements; ALTER TABLE worker_session_placements_historical_migration RENAME TO worker_session_placements;`);for(let t of a){if(typeof t.sql!=`string`)throw Error(`Historical worker placement schema object is invalid`);e.exec(t.sql)}return!0}function migrateHistoricalStateImports(e,t,n=`version`){if(n===`version`&&t>22)return[];let r=[],i=t===21&&migrateHistoricalRepositoryPreparation(e);return i&&r.push(`Preserved historical worker placement evidence and fenced incomplete repository preparation`),(t===21||i)&&migratePredicateColumnsV21(e,21)&&r.push(Ui.applied),(n===`doctor`||t<=22)&&r.push(...migrateHistoricalImageReserveSnapshots(e)),r}const qi=[{version:32,tables:[],columns:[],migrate:()=>!1,applied:`Aligned PostgreSQL non-null index ordering (v32)`},{version:33,tables:[],columns:[],migrate:()=>!1,applied:`Aligned PostgreSQL partial-index ordering (v33)`}];function migrateMeetingTranscriptStartTime(e,t){if(t>=23||!N(e,`meeting_transcript_sessions`))return!1;let n=O(e,`meeting_transcript_sessions`,`started_at_ms INTEGER`),r=Rt(e,A(e).selectFrom(`meeting_transcript_sessions`).select([`session_id`,`started_at`])),i=e.prepare(`UPDATE meeting_transcript_sessions SET started_at_ms = ? WHERE session_id = ? AND started_at = ?`);for(let e of r)i.run(Xn(e.started_at)??null,e.session_id,e.started_at),n=!0;return n}const Ji=-(2**53-1);function getAuditRecordKysely(e){return A(e)}function parseAuditRecord(e){return{key:e.event_key,value:JSON.parse(e.payload_json),createdAt:e.created_at,sequence:e.sequence}}function readAuditWriteState(e){let t=P(e.database,getAuditRecordKysely(e.database).selectFrom(`diagnostic_events`).select(t=>[t.fn.max(`sequence`).filterWhere(`sequence`,e.legacy?`<`:`>=`,0).as(`sequence`),t.fn.countAll().as(`count`),t.fn.countAll().filterWhere(`event_key`,`=`,e.key??``).as(`keyCount`)]).where(`scope`,`=`,e.scope)),n=(t?.sequence??(e.legacy?Ji:0))+1;if(!Number.isSafeInteger(n)||e.legacy&&n>=0)throw Error(`Audit sequence exhausted for scope ${e.scope}`);return{nextSequence:n,count:E(t?.count??0),keyExists:E(t?.keyCount??0)>0}}function pruneAuditRecords(e){let t=e.count-e.maxEntries;if(t<=0)return;let n=e.protectedKey,r=getAuditRecordKysely(e.database).selectFrom(`diagnostic_events`).select(`event_key`).where(`scope`,`=`,e.scope),i=(n===void 0?r:r.where(`event_key`,`!=`,n)).orderBy(`sequence`,`asc`).limit(t);F(e.database,getAuditRecordKysely(e.database).deleteFrom(`diagnostic_events`).where(`scope`,`=`,e.scope).where(`event_key`,`in`,i))}function prepareSqliteAuditRecord(e,t){let n=JSON.stringify(t.value);if(n===void 0)throw Error(`Audit record ${e}/${t.key} is not JSON-serializable`);return{event_key:t.key,payload_json:n,created_at:t.createdAt}}function createAuditRecordInsert(e){return Wt(e,t=>getAuditRecordKysely(e).insertInto(`diagnostic_events`).values({scope:t(e=>e.scope),event_key:t(e=>e.event_key),payload_json:t(e=>e.payload_json),created_at:t(e=>e.created_at),sequence:t(e=>e.sequence)}).onConflict(e=>e.columns([`scope`,`event_key`]).doNothing()))}const Yi=It(createAuditRecordInsert);function createSqliteAuditRecordKernel(e,t){let n=t.scope,r=t.maxEntries,prune=(t,i)=>pruneAuditRecords({database:e,scope:n,maxEntries:r,count:t,protectedKey:i}),selectEntries=()=>getAuditRecordKysely(e).selectFrom(`diagnostic_events`).select([`event_key`,`payload_json`,`created_at`,`sequence`]).where(`scope`,`=`,n);function insertRecord(t){return Number(Yi(e)({...t,scope:n}).numAffectedRows??0)}function upsertPreparedRecord(t){let r=readAuditWriteState({database:e,scope:n,legacy:!1,key:t.event_key});F(e,getAuditRecordKysely(e).insertInto(`diagnostic_events`).values({scope:n,event_key:t.event_key,payload_json:t.payload_json,created_at:t.created_at,sequence:r.nextSequence}).onConflict(e=>e.columns([`scope`,`event_key`]).doUpdateSet({payload_json:t.payload_json,created_at:t.created_at}))),prune(r.count+ +!r.keyExists,t.event_key)}function deleteRecord(t){F(e,getAuditRecordKysely(e).deleteFrom(`diagnostic_events`).where(`scope`,`=`,n).where(`event_key`,`=`,t))}return{register(t){let r=readAuditWriteState({database:e,scope:n,legacy:!1}),i=insertRecord({...t,sequence:r.nextSequence});prune(r.count+i,t.event_key)},upsert:upsertPreparedRecord,delete:deleteRecord,compareAndSet(t,r,i){return(P(e,getAuditRecordKysely(e).selectFrom(`diagnostic_events`).select(`payload_json`).where(`scope`,`=`,n).where(`event_key`,`=`,t))?.payload_json??null)===r&&(i?upsertPreparedRecord(i):deleteRecord(t),!0)},registerLegacyMany(t){let r=readAuditWriteState({database:e,scope:n,legacy:!0}),i=r.nextSequence,a=r.count;for(let e of t)a+=insertRecord({...e,sequence:i}),i+=1;prune(a)},entries(){return F(e,selectEntries().orderBy(`sequence`,`asc`)).rows.map(e=>{let{sequence:t,...n}=parseAuditRecord(e);return n})},latest(t){let n=selectEntries(),r=t.beforeSequence===void 0?n:n.where(`sequence`,`<`,t.beforeSequence);return F(e,r.orderBy(`sequence`,`desc`).limit(t.limit)).rows.map(e=>parseAuditRecord(e))}}}const Xi=[[`failure_delivery_mode`,`mode`],[`failure_delivery_channel`,`channel`],[`failure_delivery_to`,`to`],[`failure_delivery_account_id`,`accountId`]];function reprojectLegacyCronJson(e){let t=Xi.map(([t])=>k(e,`cron_jobs`,t)?v(t):`NULL AS ${v(t)}`),n=k(e,`cron_jobs`,`last_run_status`)?`last_run_status`:`NULL AS last_run_status`,r=e.prepare(`SELECT store_key, job_id, enabled, job_json, state_json, ${n}, ${t.join(`, `)}
         FROM cron_jobs`).all(),i=e.prepare(`UPDATE cron_jobs SET job_json = ?, state_json = ? WHERE store_key = ? AND job_id = ?`);for(let e of r){if(typeof e.store_key!=`string`||typeof e.job_id!=`string`||typeof e.job_json!=`string`||typeof e.state_json!=`string`)throw Error(`OpenClaw v12 cron job row is not canonical`);let t=R(Pe(e.job_json)),n=R(Pe(e.state_json));if(!t||!n)continue;let r=!1,a=R(t.delivery),o=R(a?.failureDestination);if((!Object.hasOwn(t,`delivery`)||a!==null)&&(!a||!Object.hasOwn(a,`failureDestination`)||o!==null)){let n=a??{},i=o??{};for(let[t,n]of Xi){let a=e[t];typeof a!=`string`||Object.hasOwn(i,n)||(i[n]=a===``?null:a,r=!0)}r&&(n.failureDestination=i,t.delivery=n)}typeof t.enabled!=`boolean`&&(t.enabled=e.enabled!==0,r=!0);let s=Object.hasOwn(n,`lastStatus`);!Object.hasOwn(n,`lastRunStatus`)&&(s||typeof e.last_run_status==`string`)&&(n.lastRunStatus=s?n.lastStatus:e.last_run_status,r=!0),r&&i.run(JSON.stringify(t),JSON.stringify(n),e.store_key,e.job_id)}}function rebuildJsonCanonicalTable(e,t){let n=`${t}_migration_v13`;if(N(e,n))throw Error(`OpenClaw v13 migration table already exists: ${n}`);let r=h(B,t,{errorMessage:`Canonical ${t} schema block is missing`}).replace(`CREATE TABLE IF NOT EXISTS ${t} (`,`CREATE TABLE ${n} (`);e.exec(r);let i=e.prepare(`PRAGMA table_xinfo(${n})`).all().flatMap(e=>e.hidden===0&&typeof e.name==`string`?[e.name]:[]),a=i.map(n=>ur.some(e=>e.tableName===t&&e.columnName===n)&&!k(e,t,n)?`NULL`:v(n));e.exec(`INSERT INTO ${n} (${i.map(v).join(`, `)}) SELECT ${a.join(`, `)} FROM ${t};`),e.exec(`DROP TABLE ${t};`),e.exec(`ALTER TABLE ${n} RENAME TO ${t};`)}function migrateJsonCanonicalWideRowsV13(e,t){if(t>=13)return!1;let n=!1;N(e,`cron_jobs`)&&k(e,`cron_jobs`,`schedule_kind`)&&(reprojectLegacyCronJson(e),rebuildJsonCanonicalTable(e,`cron_jobs`),n=!0);let r=N(e,`workspace_setup_state`),i=N(e,`workspace_attestations`);if(r&&!k(e,`workspace_setup_state`,`attested_at_ms`)&&(e.exec(`ALTER TABLE workspace_setup_state ADD COLUMN attested_at_ms INTEGER;`),e.exec(`ALTER TABLE workspace_setup_state ADD COLUMN attestation_updated_at_ms INTEGER;`),rebuildJsonCanonicalTable(e,`workspace_setup_state`),n=!0),i){e.exec(`
      UPDATE workspace_setup_state
         SET attested_at_ms = (
               SELECT attested_at_ms FROM workspace_attestations
                WHERE workspace_attestations.workspace_key = workspace_setup_state.workspace_key
             ),
             attestation_updated_at_ms = (
               SELECT updated_at_ms FROM workspace_attestations
                WHERE workspace_attestations.workspace_key = workspace_setup_state.workspace_key
             )
       WHERE workspace_key IN (SELECT workspace_key FROM workspace_attestations);
    `);let t=N(e,`workspace_path_aliases`)?`(SELECT alias.workspace_path FROM workspace_path_aliases alias
           WHERE alias.workspace_key = a.workspace_key LIMIT 1)`:`NULL`;e.exec(`
      INSERT INTO workspace_setup_state (
        workspace_key, workspace_path, attested_at_ms, attestation_updated_at_ms
      )
      SELECT a.workspace_key,
             ${t},
             a.attested_at_ms,
             a.updated_at_ms
        FROM workspace_attestations a
       WHERE a.workspace_key NOT IN (SELECT workspace_key FROM workspace_setup_state);
    `),e.exec(`DROP TABLE workspace_attestations;`),n=!0}(r||i)&&N(e,`workspace_generated_bootstrap_hashes`)&&(rebuildJsonCanonicalTable(e,`workspace_generated_bootstrap_hashes`),e.exec(`
      DELETE FROM workspace_generated_bootstrap_hashes
       WHERE workspace_key NOT IN (SELECT workspace_key FROM workspace_setup_state);
    `));for(let[t,r,i]of[[`auth_profile_stores`,`store_json`,`authProfiles.store`],[`auth_profile_state`,`state_json`,`authProfiles.state`]])N(e,t)&&(e.prepare(`INSERT INTO config_machine_state (state_key, value_json, updated_at_ms)
       SELECT ?, ${r}, updated_at FROM ${t} WHERE store_key = 'shared'
       ON CONFLICT(state_key) DO NOTHING`).run(i),e.exec(`DROP TABLE ${t};`),n=!0);if(N(e,`installed_plugin_index`)){let t=e.prepare(`SELECT * FROM installed_plugin_index WHERE index_key = 'installed-plugin-index'`).get();if(t){let n=R(Pe(String(t.install_records_json))),r=Pe(String(t.plugins_json)),i=Pe(String(t.diagnostics_json));if(!n||!Array.isArray(r)||!Array.isArray(i)){let n=`plugins.installedIndex.quarantine`,r=`Preserved invalid legacy installed_plugin_index row in diagnostic_events (${n}). Run openclaw doctor --fix or openclaw plugins registry --refresh to repair the plugin index; inspect the preserved row if install records need recovery.`;createSqliteAuditRecordKernel(e,{scope:n,maxEntries:2**53-1}).register(prepareSqliteAuditRecord(n,{key:er(`sha256`).update(JSON.stringify(t)).digest(`hex`),value:{level:`warn`,message:r,raw:t},createdAt:Date.now()})),Ge(e,()=>Un(`state/db`).warn(r))}let a={version:Number(t.version),...typeof t.warning==`string`&&t.warning?{warning:t.warning}:{},hostContractVersion:t.host_contract_version,compatRegistryVersion:t.compat_registry_version,migrationVersion:Number(t.migration_version),policyHash:t.policy_hash,generatedAtMs:Number(t.generated_at_ms),...typeof t.workspace_dir==`string`?{workspaceDir:t.workspace_dir}:{},...typeof t.refresh_reason==`string`&&t.refresh_reason?{refreshReason:t.refresh_reason}:{},installRecords:n,plugins:r,diagnostics:i};e.prepare(`INSERT INTO config_machine_state (state_key, value_json, updated_at_ms)
         VALUES (?, ?, ?) ON CONFLICT(state_key) DO NOTHING`).run(`plugins.installedIndex`,JSON.stringify({revision:Number(t.updated_at_ms),index:a}),Number(t.updated_at_ms))}e.exec(`DROP TABLE installed_plugin_index;`),n=!0}return N(e,`subagent_runs`)&&k(e,`subagent_runs`,`task`)&&(repairLegacySubagentRetainedResults(e),rebuildJsonCanonicalTable(e,`subagent_runs`),n=!0),n}const Zi=[`operator_approvals`,`cron_run_receipts`,`execution_decision_facts`,`skill_workshop_changes`];function migratePortableIdentityColumnsV22(e,t){if(t>=22)return!1;let n=!1,r=j(e)??Jt(e);for(let t of Zi){if(!N(e,t)||k(e,t,`cursor_id`))continue;let i=r.tableSql.get(t);if(typeof i!=`string`)throw Error(`Missing v22 cursor migration schema: ${t}`);let a=v(`${t}_migration_v22`),o=v(t),s=[...gn(e,t)].map(v).join(`, `);e.exec(`CREATE TABLE ${a} (cursor_id INTEGER NOT NULL, ${i.slice(i.indexOf(`(`)+1)};
      INSERT INTO ${a} (rowid, ${s}, cursor_id) SELECT rowid, ${s}, rowid FROM ${o} ORDER BY rowid;
      DROP TABLE ${o};
      ALTER TABLE ${a} RENAME TO ${o};`);for(let n of[...r.indexDefinitions.values(),...r.triggers.values()])n.table===t&&typeof n.sql==`string`&&e.exec(n.sql);n=!0}if(N(e,`acp_sessions`)){n=O(e,`acp_sessions`,`resume_agent_session_id TEXT`)||n,n=O(e,`acp_sessions`,`resume_acpx_session_id TEXT`)||n;let t=`CASE WHEN json_valid(identity_json) THEN identity_json END`,r=`char(9,10,11,12,13,32,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8232,8233,8239,8287,12288,65279)`;e.exec(`UPDATE acp_sessions SET
      resume_agent_session_id = CASE WHEN json_type(${t}, '$.agentSessionId') = 'text'
        THEN trim(json_extract(${t}, '$.agentSessionId'), ${r}) END,
      resume_acpx_session_id = CASE WHEN json_type(${t}, '$.acpxSessionId') = 'text'
        THEN trim(json_extract(${t}, '$.acpxSessionId'), ${r}) END;
      DROP INDEX IF EXISTS idx_acp_sessions_resume_agent;
      DROP INDEX IF EXISTS idx_acp_sessions_resume_acpx;`)}return n}function migrateTaskRunIndexesV24(e,t){return t>=24?!1:(e.exec(`
    DROP INDEX IF EXISTS idx_task_runs_run_id;
    DROP INDEX IF EXISTS idx_task_runs_status;
    DROP INDEX IF EXISTS idx_task_runs_runtime_status;
    DROP INDEX IF EXISTS idx_task_runs_cleanup_after;
    DROP INDEX IF EXISTS idx_task_runs_last_event_at;
    DROP INDEX IF EXISTS idx_task_runs_owner_key;
    DROP INDEX IF EXISTS idx_task_runs_parent_flow_id;
    DROP INDEX IF EXISTS idx_task_runs_child_session_key;
    DROP INDEX IF EXISTS idx_task_runs_requester_session_key;
    DROP INDEX IF EXISTS idx_task_runs_runtime_source_ended;
    DROP INDEX IF EXISTS idx_task_runs_runtime_ended;
`),!0)}const Qi=/* @__PURE__ */ new Set;function closeSourceRead(e){try{e.close()}finally{e.isOpen&&Qi.add(e)}}function withSqliteSourceReadDatabase(e,t,n,r={}){let openAdmitted=n=>{let i=de(t,()=>ge(r.readOnlyShm?fe(e):e,{readOnly:!0,timeout:n}));try{return Fn(e),i}catch(e){throw closeSourceRead(i),e}};r.waitForAdmission||Fn(e);let i=r.waitForAdmission?Nn({databasePath:e,busyTimeoutMs:r.timeout},e=>openAdmitted(e())):openAdmitted(r.timeout);try{return n(i)}finally{closeSourceRead(i)}}const $i=/^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/u,ea={name:`state.external-ownership`,read(e){if(e===null)return null;if(L(e)&&e.version===1&&e.mode===`external`&&typeof e.managerId==`string`&&typeof e.claimedAt==`number`)return{version:1,mode:`external`,managerId:e.managerId,claimedAt:e.claimedAt}}};function isOpenClawStateWriteContentionError(e){return e instanceof Cn||e instanceof xi||ie(e)}function parseExternalOwnership(e,t){let n;try{n=JSON.parse(e)}catch{throw new ve(t,`reserved value is not valid JSON`)}let r=L(n)?n:void 0,i=r?Object.keys(r).toSorted().join(`,`):``,a=r?.managerId,o=r?.claimedAt;if(i!==`claimedAt,managerId,mode,version`||r?.version!==1||r?.mode!==`external`||typeof a!=`string`||!$i.test(a)||typeof o!=`number`||!Number.isSafeInteger(o)||o<0||o>864e13)throw new ve(t,`reserved value does not match the version 1 external ownership contract`);return{version:1,mode:`external`,managerId:a,claimedAt:o}}function inspectOpenClawStateOwnershipFromDatabase(e,t,n=!1){try{if(!n&&!N(e,`config_machine_state`))return null;let r=n||w(e)?`SELECT value_json FROM config_machine_state WHERE state_key = ? LIMIT 1`:`SELECT value_json FROM config_machine_state NOT INDEXED WHERE state_key = ? LIMIT 1`,i=e.prepare(r).get(`gateway.supervision`);if(!i)return null;if(typeof i.value_json!=`string`)throw new ve(t,`reserved value is not text`);return parseExternalOwnership(i.value_json,t)}catch(e){throw it(e,t)}}function assertOwnershipAllowsWrite(e,t,n){if(e&&!isGatewayExternallySupervised(n))throw new we(t,e.managerId)}function assertOpenClawStateWriteAllowed(e){let t=V.resolve(e.databasePath);Fn(t);let n=e.inspectOwnership?void 0:y(e.database,ea);if(n===void 0){let r=inspectOpenClawStateOwnershipFromDatabase(e.database,t,e.schemaReady);n=e.inspectOwnership?void 0:y(e.database,ea),n===void 0&&(n=r,g(e.database,ea,n))}assertOwnershipAllowsWrite(n,t,e.env??process.env)}const ta=[...un,`worker_session_tool_operations`,`worker_turn_tool_authorities`],na=[`agent_database_leases`,`agent_deletion_journal`,`claw_cron_refs`,`claw_installs`,`claw_mcp_server_refs`,`claw_package_refs`,`claw_workspace_files`,`config_machine_state`,`cron_job_scratch`,`meeting_transcript_sessions`,`meeting_transcript_summaries`,`meeting_transcript_utterances`,`outbound_media_provenance`,`worker_environment_credentials`,`worker_transcript_commit_heads`,`worker_transcript_commits`,...ta],ra=ur.map(({columnName:e,tableName:t})=>`${t}.${e}`),ia=fr.map(({columnName:e,tableName:t})=>`${t}.${e}`),aa=new Set(ia),oa=/* @__PURE__ */ new Set([...dr.map(({columnName:e,tableName:t})=>`${t}.${e}`),...Object.values(H).flat().map(([e,t])=>`${e}.${t.split(` `,1)[0]}`)]),sa=[`worker_session_tool_operations`,`worker_turn_tool_authorities`],ca=new Set(sa),la=[`idx_meeting_transcript_utterances_id`,`idx_operator_approvals_source_run_resolved`,`idx_worker_session_placements_environment`,`idx_subagent_runs_maintenance_protected`];let ua;function getOpenClawStateCanonicalNamedIndexSet(){return ua??=new Set(Et(B)),ua}const da=[`fleet_cells`],fa={excludedTables:da,allowCompatibleAdditiveColumns:!0,allowedMissingTables:cn,allowedMissingColumns:ia,allowedMissingIndexes:[`idx_subagent_runs_maintenance_protected`],allowedColumnDefinitions:{"diagnostic_events.sequence":[`sequence INTEGER NOT NULL DEFAULT 0`],"template_package_refs.package_integrity":[`package_integrity TEXT NOT NULL DEFAULT 'sha256:0000000000000000000000000000000000000000000000000000000000000000'`],"template_package_refs.updated_at_ms":[`updated_at_ms INTEGER NOT NULL DEFAULT 0`],"cron_jobs.enabled":[`enabled INTEGER NOT NULL DEFAULT 1`],"cron_jobs.name":[`name TEXT NOT NULL DEFAULT ''`],"cron_jobs.payload_kind":[`payload_kind TEXT NOT NULL DEFAULT 'message'`],"current_conversation_bindings.conversation_kind":[`conversation_kind TEXT NOT NULL DEFAULT 'channel'`],"operator_approvals.resolution_ref":[`resolution_ref TEXT`],"worker_environments.desktop_json":[`desktop_json TEXT`],"worker_environments.bootstrap_install_kind":[`bootstrap_install_kind TEXT`],"worker_environments.shared_host":[`shared_host INTEGER CHECK (shared_host IN (0, 1))`],"worker_environments.node_setup_id":[`node_setup_id TEXT`],"worker_environments.node_device_id":[`node_device_id TEXT`],"worker_session_placements.terminal_reason":[`terminal_reason TEXT`],"worker_session_placements.terminal_at_ms":[`terminal_at_ms INTEGER`]}},pa={...fa,excludedTables:[...da,...un],excludedIndexes:rn};function findMissingLazyStateStartupColumn(e){for(let{tableName:t,columnName:n}of dr){if(!pa.excludedTables?.includes(t))continue;let r=e(t);if(r&&!r.columns.some(e=>e.name===n))return{tableName:t,columnName:n}}}const ma={...fa,allowedMissingTables:[...un,...sa,...cn],allowedMissingIndexes:la,allowedMissingColumns:ra};function isOpenClawStateStartupRepairableSchemaIssue(e){return e.code===`missing-table`?ca.has(e.objectName):e.code===`missing-column`?oa.has(e.objectName):e.code===`missing-or-drifted-index`&&getOpenClawStateCanonicalNamedIndexSet().has(e.objectName)}function isOpenClawStateFirstUseSchemaIssue(e){return e.code===`missing-column`&&aa.has(e.objectName)}var UpdateSchemaRefusalError=class extends Error{constructor(e,t,n){let{targetVersion:r}=n,i=n.recovery?.commands??[`openclaw gateway stop`,`npm install -g openclaw@${r} --allow-scripts=openclaw`,`openclaw doctor --fix`,`openclaw gateway start`],a=n.cause===void 0?``:` Deferral failed: ${be(n.cause).slice(0,600)}.`,o=`Doctor refused update-time schema repair driven by OpenClaw ${t}: this updater reopens the ledger with old code after migration, and version publication could not be deferred safely.`,s=`${e.map(e=>`${e.kind} database ${e.path}: on-disk schema ${e.foundVersion}, this build's schema ${e.supportedVersion}.`).join(` `)}${a} The blocked schema change was not applied.`;super(n.recovery?`${o} ${s}\n${n.recovery.message}`:[o,s,`Let the updater restore the previous package and exit. Then use an independent shell with the original service account, package prefix, profile, and state/config overrides.`,`Manual update: ${i.join(` && `)}.`,`Use the package manager that owns this install (pnpm: pnpm add -g --allow-build=openclaw openclaw@${r}; Bun: bun add -g --trust openclaw@${r}). On npm 11.15 and earlier, omit --allow-scripts=openclaw.`].join(`
`),n),this.databases=e,this.updaterVersion=t,this.code=`update-schema-bump-unfenced`,this.name=`UpdateSchemaRefusalError`,this.targetVersion=r,this.commands=i}};const ha={agent:{30:[`trajectory_runtime_events`,`sqlite_stat1`,`sqlite_stat4`],27:[`context_engine_turn_outbox`,`sqlite_stat1`,`sqlite_stat4`],28:[`transcript_event_identities`,`session_windows`,`memory_entry_origins`,`sqlite_stat1`,`sqlite_stat4`],29:[`session_nodes`,`session_reactions`,`sqlite_stat1`,`sqlite_stat4`],31:[`memory_index_sources`,`memory_index_chunks`],32:[],33:[],34:[],35:[],36:[],37:[`session_transcript_cold_archive_chunks`],38:[],39:[`transcript_events`],40:[`session_creation_operations`],41:[`session_transcript_active_event_facts`],42:[`agent_tool_usage`],43:[`session_pending_inputs`],44:[`session_members`],45:[`session_nodes`],46:[],47:[],48:[`trajectory_archive_runs`,`trajectory_archive_state`]},state:{29:[...Si,`sqlite_stat1`,`sqlite_stat4`],23:[`meeting_transcript_sessions`,`worker_environments`],26:[`session_state_heads`,`sqlite_stat1`,`sqlite_stat4`],27:[`acp_replay_events`,`skill_usage`,`state_leases`,`sqlite_stat1`,`sqlite_stat4`],28:[`github_publication_requests`,`github_personal_publication_requests`,`github_repository_publication_requests`],30:[],31:[`local_workspace_projections`,`local_workspace_manifest_nodes`,`sqlite_stat1`,`sqlite_stat4`],32:[],33:[],34:[`config_machine_state`],35:[`local_workspace_projections`,`local_workspace_manifest_nodes`,`local_workspace_tree_packs`,`local_workspace_source_path_sets`],36:[`claw_installs`,`template_installs`,`claw_workspace_files`,`template_workspace_files`,`claw_package_refs`,`template_package_refs`,`claw_cron_refs`,`template_cron_refs`,`claw_mcp_server_refs`,`template_mcp_server_refs`,`agent_provenance`,`sqlite_stat1`,`sqlite_stat4`],37:[`worker_environments`],38:[`session_repository_workspaces`,`worker_workspace_pending_results`],39:[`worker_environments`],40:[`worker_environments`],41:[`operator_approvals`],42:[`worker_session_placements`]}},ga=[`sqlite_stat1`,`sqlite_stat4`];[...Dt.map(({tableName:e})=>e),...ga],[...dr.map(({tableName:e})=>e),...Object.values(H).flatMap(e=>e.map(([e])=>e)),...ga],{...ha.agent},{...ha.state},[...ga],[...ga],[...ga];function assertOpenClawStateDatabaseOwner(e,t){let n=getStateSchemaVersionAdmission(e);if(n&&getStateRuntimeSchemaAdmission(e))return{schema_version:n.userVersion};let r=N(e,`schema_meta`),i;try{i=r?e.prepare(`SELECT role, schema_version FROM schema_meta WHERE meta_key = 'primary' LIMIT 1`).get():void 0}catch(t){throw qt(e,`schema_meta`,[`meta_key`,`role`,`schema_version`],t)}if(i?.role!==`global`){let e=typeof i?.role==`string`?i.role:`missing`;throw new M(`OpenClaw state database ${t.pathname} has schema role ${e}; expected global. Run openclaw doctor --fix to inspect and repair its ownership.`)}return i}function assertOpenClawStateDatabaseForMaintenance(e,t,n){w(e)&&nn(`postgres`,`repair`);let r=assertSupportedStateSchemaVersion(e,t.pathname,t.schemaVersions);if((t.schemaVersions?.contentVersion??readStateSchemaContentVersion(e))<42)throw new M(`OpenClaw state database ${t.pathname} uses schema version ${r}; run openclaw doctor --fix before compacting it.`);let i=assertOpenClawStateDatabaseOwner(e,t);if(i?.schema_version!==r&&!adoptPeerPublishedStateSchemaVersion(e,i)){let e=typeof i?.schema_version==`number`?i.schema_version:`invalid`;throw new M(`OpenClaw state database ${t.pathname} metadata schema version ${e} does not match ${r}; run openclaw doctor --fix before compacting it.`)}vt(e,t.pathname,B,ma,n)}function assertOpenClawStateDatabaseVersionForMigration(e,t){let n=D(e);if(readStateSchemaContentVersion(e)!==t.version)throw new M(`OpenClaw state database ${t.pathname} uses schema version ${n}; expected ${t.version} before migrating it.`);let r=assertOpenClawStateDatabaseOwner(e,t);if(r?.schema_version!==n){let e=typeof r?.schema_version==`number`?r.schema_version:`invalid`;throw new M(`OpenClaw state database ${t.pathname} metadata schema version ${e} does not match ${n}; repair the ownership metadata before migrating it.`)}jt(e,t.pathname,getOpenClawStatePredecessorSchema(t.version),{allowedMissingTables:[...t.version===5?na:t.version<13?ta:un,...cn]})}const _a=new Map(Qt.map(e=>[e,(t,n)=>assertOpenClawStateDatabaseVersionForMigration(t,{...n,version:e})]));function markCurrentStateSchemaVersion(e,t={}){if(readStateSchemaContentVersion(e)>42||!N(e,`audit_events`))return;let n=resolveStateSchemaVersionToPublish(e);if(N(e,`schema_meta`)&&[`meta_key`,`schema_version`,`updated_at`].every(t=>k(e,`schema_meta`,t))){let r=Date.now(),i=n===42?z:null;if(t.createMetadataIfMissing){e.prepare(`INSERT INTO schema_meta (
           meta_key, role, schema_version, agent_id, app_version, created_at, updated_at
         ) VALUES ('primary', 'global', ?, NULL, ?, ?, ?)
         ON CONFLICT(meta_key) DO UPDATE SET
           schema_version = excluded.schema_version,
           app_version = COALESCE(excluded.app_version, schema_meta.app_version),
           updated_at = excluded.updated_at
         WHERE schema_meta.schema_version IS NOT excluded.schema_version`).run(n,i,r,r);return}e.prepare(`UPDATE schema_meta SET schema_version = ?, app_version = COALESCE(?, app_version), updated_at = ? WHERE meta_key = 'primary' AND schema_version IS NOT ?`).run(n,i,r,n)}}function migrateCronCreatorNamespaces(e,t){return t>=14||!N(e,`cron_jobs`)?!1:(e.exec(`
    UPDATE cron_jobs
       SET job_json = json_set(job_json, '$.createdActor.source', 'unknown')
     WHERE json_valid(job_json)
       AND json_extract(job_json, '$.createdActor.type') = 'human';
  `),!0)}function migrateConversationBindingTargets(e,t){if(t>=15)return!1;let n=[`target_agent_id`,`target_session_id`].filter(t=>k(e,`current_conversation_bindings`,t));if(n.length===0)return!1;e.exec(`DROP INDEX IF EXISTS idx_current_conversation_bindings_target;`);for(let t of n)e.exec(`ALTER TABLE current_conversation_bindings DROP COLUMN ${t};`);return!0}function migratePreparedWorkerOwnership(e,t){if(t>=17||!N(e,`worker_environments`))return!1;let n=B.indexOf(`CREATE TABLE IF NOT EXISTS worker_environments (`),r=B.indexOf(`
) STRICT;`,n);if(n<0||r<n)throw Error(`OpenClaw worker environment schema marker is missing.`);let i=oe(B.slice(n+48,r)).map(e=>e.trim()).filter(e=>e.startsWith(`last_activated_at_ms `)||e.startsWith(`preparation_`)),a=!1;for(let t of i)a=O(e,`worker_environments`,t)||a;return a}function migrateGitHubPublicationRequesterAuthority(e,t){if(t>=18)return!1;let n=!1;for(let t of[`github_publication_session_lifecycles`,`github_repository_publication_requests`])n=O(e,t,`requester_authority_json TEXT`)||n;return n}const va={version:22,tables:[`acp_sessions`,...Zi],columns:[`acp_sessions.resume_agent_session_id`,`acp_sessions.resume_acpx_session_id`,...Zi.map(e=>`${e}.cursor_id`)],migrate:migratePortableIdentityColumnsV22,applied:`Promoted portable ACP resume keys and cursor identities (v22)`},ya={version:23,tables:[`meeting_transcript_sessions`],columns:[`meeting_transcript_sessions.started_at_ms`],migrate:migrateMeetingTranscriptStartTime,applied:`Persisted normalized meeting transcript start times`},ba={version:24,tables:[`task_runs`],columns:[],migrate:migrateTaskRunIndexesV24,applied:`Replaced retained task indexes with ordered cron history indexes (v24)`},xa={version:25,tables:[],columns:[],migrate:()=>!1,applied:`Required original operator authority for subagent recovery (v25)`},Sa={version:26,tables:[`session_state_heads`],columns:[],migrate:migrateSessionStateHeadLayoutV26,applied:`Stored session state heads in their composite primary-key tree (v26)`},Ca={version:27,tables:[`acp_replay_events`,`skill_usage`,`state_leases`],columns:[],migrate:migrateStateWriteIndexesV27,applied:`Removed redundant replay and skill indexes and narrowed the lease-owner index (v27)`},wa={version:29,tables:Si,columns:[],migrate:()=>!1,applied:`Moved client credentials and native socket material to the local owner (v29)`},Ta={version:30,tables:[],columns:[],migrate:()=>!1,applied:`Fenced ordinary automation timing and delivery policies from older schedulers (v30)`},Ea=[va,ya,{migrate:migrateJsonCanonicalWideRowsV13,applied:`Consolidated shared state tables (v13)`},{migrate:migrateCronCreatorNamespaces,applied:`Qualified historical cron creator attribution as unknown (v14)`},{migrate:migrateConversationBindingTargets,applied:`Removed redundant conversation binding target projections (v15)`},{migrate:migratePreparedWorkerOwnership,applied:`Recorded prepared worker ownership and one-use lifecycle (v17)`},{migrate:migrateGitHubPublicationRequesterAuthority,applied:`Added original requester authority to GitHub publication receipts (v18)`},{migrate:migrateCronDeliveryAttemptState,applied:`Recorded cron completion delivery attempt uncertainty (v20)`},ba,Sa,Ca,Wr,Zr,xr,qr,ii,...si,ci,li,ui,di];function migrateBoundedStateSchema(e,t,n){let r=[Ui,va,ya,ba,xa,Sa,Ca,Wr,wa,Ta,Zr,...qi,xr,qr,ii,...si,ci,li,ui,di].filter(({version:e})=>e>t);if(t>=42||r.length!==42-t)return;let i=new Set(r.flatMap(e=>e.tables)),a=wt(B).filter(e=>i.has(e.tableName)),o=getOpenClawStatePredecessorSchema(t);if(!n.versionMigrationOnly&&(N(e,`cron_run_logs`)||!r.includes(Wr)&&needsPublicationDraftMigration(e)||findMissingLazyStateStartupColumn(pt(e))!==void 0||Tt(e,o,{...withLegacyTemplateStateCompatibility(pa),allowedMissingColumns:[...pa.allowedMissingColumns??[],...r.flatMap(e=>e.columns)].map(withLegacyTemplateStateSchema),allowedMissingIndexes:[...pa.allowedMissingIndexes??[],...a.map(e=>e.name),`idx_acp_replay_events_session_seq`,`idx_skill_usage_key`],excludedIndexes:[...pa.excludedIndexes??[],`idx_acp_sessions_resume_agent`,`idx_acp_sessions_resume_acpx`]}).length>0))return;let s=migrateHistoricalStateImports(e,t);for(let i of r)i.migrate(e,t,n),s.push(i.applied);for(let t of a)if(N(e,t.tableName)){let n=t.unique?`CREATE UNIQUE INDEX`:`CREATE INDEX`;e.exec(`${n} IF NOT EXISTS ${t.name} ${t.definition};`)}return s}function runStateSchemaMigrationTransaction(e,t,n,r,i){return Ct(e,t,()=>{let a=Number(e.prepare(`PRAGMA foreign_keys`).get()?.foreign_keys)===1;a&&e.exec(`PRAGMA foreign_keys = OFF;`);try{return sn(e,()=>{i?.();let r=D(e),a=r<42?readStateSchemaPublicationBlocker(e):void 0;if(!a)return n();try{if(!N(e,`config_machine_state`))throw Error(`Shared state schema publication requires config_machine_state.`);return n()}catch(e){throw e instanceof je?e:new UpdateSchemaRefusalError([{kind:`state`,path:t,foundVersion:r,supportedVersion:42}],a.updaterVersion,{targetVersion:z,cause:e})}},r)}finally{a&&e.isOpen&&e.exec(`PRAGMA foreign_keys = ON;`)}})}function writeCurrentStateSchemaMetadata(e,t){if(readStateSchemaContentVersion(e)>42)return;let n=A(e),r=resolveStateSchemaVersionToPublish(e);F(e,n.insertInto(`schema_meta`).values({meta_key:`primary`,role:`global`,schema_version:r,agent_id:null,app_version:z,created_at:t,updated_at:t}).onConflict(e=>e.column(`meta_key`).doUpdateSet({role:`global`,schema_version:r,agent_id:null,app_version:z,updated_at:t}).where(e=>e.or([e(`schema_meta.schema_version`,`!=`,r),e(`schema_meta.app_version`,`is not`,z),e(`schema_meta.role`,`!=`,`global`)]))))}function resolveOpenClawStateCanonicalSchema(e,t=B){return N(e,`subagent_runs`)&&!k(e,`subagent_runs`,`maintenance_protected`)?withLegacySubagentMaintenanceProtected(t):t}function getOpenClawStateReplaySchema(e,t){return resolveOpenClawStateCanonicalSchema(e,getOpenClawStateRuntimeSchema({...t,includeAgentDeletionJournal:t.includeAgentDeletionJournal??N(e,`agent_deletion_journal`)}))}function executeCanonicalStateSchema(e,t){e.exec(getOpenClawStateReplaySchema(e,t))}const Da=[`skill_curator_state`,`update_check_state`,`clawhub_promotions_feed_state`,`model_catalog_remote`,`voicewake_triggers`,`voicewake_routing_routes`,`voicewake_routing_config`,`onboarding_recommendations`,`cron_store_epochs`,`tui_last_sessions`,`sidebar_sections`,`node_host_config`,`web_push_vapid_keys`];function createStateConfigMachineTable(e){e.exec(`
    CREATE TABLE IF NOT EXISTS config_machine_state (
      state_key TEXT NOT NULL PRIMARY KEY,
      value_json TEXT NOT NULL,
      updated_at_ms INTEGER NOT NULL
    ) STRICT;
  `)}function migrateSingletonStateFoldInV12(e,t){if(t>=12)return!1;createStateConfigMachineTable(e);let n=e.prepare(`INSERT INTO config_machine_state (state_key, value_json, updated_at_ms) VALUES (?, ?, ?) ON CONFLICT(state_key) DO NOTHING`);if(N(e,`update_check_state`)){let t=e.prepare(`SELECT * FROM update_check_state WHERE state_key = 'default'`).get();t&&n.run(`update.checkState`,JSON.stringify({lastCheckedAt:t.last_checked_at??void 0,lastNotifiedVersion:t.last_notified_version??void 0,lastNotifiedTag:t.last_notified_tag??void 0,lastAvailableVersion:t.last_available_version??void 0,lastAvailableTag:t.last_available_tag??void 0,autoInstallId:t.auto_install_id??void 0,autoFirstSeenVersion:t.auto_first_seen_version??void 0,autoFirstSeenTag:t.auto_first_seen_tag??void 0,autoFirstSeenAt:t.auto_first_seen_at??void 0,autoLastAttemptVersion:t.auto_last_attempt_version??void 0,autoLastAttemptAt:t.auto_last_attempt_at??void 0,autoLastSuccessVersion:t.auto_last_success_version??void 0,autoLastSuccessAt:t.auto_last_success_at??void 0}),Number(t.updated_at_ms))}if(N(e,`voicewake_triggers`)){let t=e.prepare(`SELECT trigger, updated_at_ms FROM voicewake_triggers WHERE config_key = 'default' ORDER BY position`).all();t.length>0&&n.run(`voicewake.triggers`,JSON.stringify(t.map(e=>e.trigger)),Math.max(...t.map(e=>Number(e.updated_at_ms))))}if(N(e,`voicewake_routing_config`)){let t=e.prepare(`SELECT * FROM voicewake_routing_config WHERE config_key = 'default'`).get();if(t){let r=N(e,`voicewake_routing_routes`)?e.prepare(`SELECT trigger, target_mode, target_agent_id, target_session_key FROM voicewake_routing_routes WHERE config_key = 'default' ORDER BY position`).all():[],targetFromColumns=(e,t,n)=>e===`agent`&&typeof t==`string`&&t?{agentId:t}:e===`session`&&typeof n==`string`&&n?{sessionKey:n}:{mode:`current`};n.run(`voicewake.routing`,JSON.stringify({version:1,defaultTarget:targetFromColumns(t.default_target_mode,t.default_target_agent_id,t.default_target_session_key),routes:r.map(e=>({trigger:e.trigger,target:targetFromColumns(e.target_mode,e.target_agent_id,e.target_session_key)})),updatedAtMs:t.updated_at_ms}),Number(t.updated_at_ms))}}if(N(e,`onboarding_recommendations`)){let t=e.prepare(`SELECT * FROM onboarding_recommendations`).all();for(let e of t)n.run(`onboarding.recommendations.${String(e.config_key)}`,JSON.stringify({inventoryHash:e.inventory_hash,matches:JSON.parse(String(e.matches_json)),offeredAt:e.offered_at_ms,acceptedAt:e.accepted_at_ms,updatedAt:e.updated_at_ms}),Number(e.updated_at_ms))}if(N(e,`sidebar_sections`)){let t=e.prepare(`SELECT section_id FROM sidebar_sections ORDER BY position, section_id`).all();t.length>0&&n.run(`sidebar.sectionOrder`,JSON.stringify(t.map(e=>e.section_id)),Date.now())}if(N(e,`node_host_config`)){let t=e.prepare(`SELECT * FROM node_host_config WHERE config_key = 'current'`).get();if(t){let e={host:t.gateway_host??void 0,port:t.gateway_port??void 0,tls:t.gateway_tls==null?void 0:t.gateway_tls===1,tlsFingerprint:t.gateway_tls_fingerprint??void 0,contextPath:t.gateway_context_path??void 0,cloudflareAccess:t.gateway_cloudflare_access_json==null?void 0:JSON.parse(String(t.gateway_cloudflare_access_json))};n.run(`nodeHost.config`,JSON.stringify({version:t.version,nodeId:t.node_id,...t.display_name==null?{}:{displayName:t.display_name},gateway:Object.values(e).some(e=>e!==void 0)?e:void 0,installedAppsSharing:t.installed_apps_sharing===1}),Number(t.updated_at_ms))}}if(N(e,`web_push_vapid_keys`)){let t=e.prepare(`SELECT * FROM web_push_vapid_keys WHERE key_id = 'default'`).get();t&&n.run(`webPush.vapidKeys`,JSON.stringify({publicKey:t.public_key,privateKey:t.private_key,subject:t.subject}),Number(t.updated_at_ms))}let r=!1;for(let t of Da)N(e,t)&&(e.exec(`DROP TABLE IF EXISTS ${t};`),r=!0);return r}const Oa=`explicit`,ka=`ambient-group`,Aa=`ambient-group-watch:`,ja=`ambient-group-watch;`,Ma=`provenance TEXT NOT NULL DEFAULT '${Oa}' CHECK (provenance IN ('${Oa}', '${ka}'))`;function getSessionWatchCursorKysely(e){return A(e)}function hasLegacyAmbientWatchSentinels(e){return P(e,getSessionWatchCursorKysely(e).selectFrom(`session_watch_cursors`).select(`watcher_session_key`).where(`watcher_session_key`,`>=`,Aa).where(`watcher_session_key`,`<`,ja).limit(1))!==void 0}function needsSessionWatchCursorProvenanceMigration(e,t){return N(e,`session_watch_cursors`)?t<4||!k(e,`session_watch_cursors`,`provenance`)||hasLegacyAmbientWatchSentinels(e):!1}function decodeLegacyAmbientWatchMarkerKey(e){let t=e.slice(20);if(t&&t.length%2==0&&/^[0-9a-f]+$/.test(t))try{return new TextDecoder(`utf-8`,{fatal:!0,ignoreBOM:!0}).decode(Buffer.from(t,`hex`))}catch{return}}function migrateSessionWatchCursorProvenance(e){if(!N(e,`session_watch_cursors`))return{migratedAmbientWatches:0,removedLegacySentinels:0};O(e,`session_watch_cursors`,Ma);let t=getSessionWatchCursorKysely(e),n=F(e,t.selectFrom(`session_watch_cursors`).select([`watcher_session_key`,`target_session_key`,`updated_at`]).where(`watcher_session_key`,`>=`,Aa).where(`watcher_session_key`,`<`,ja)).rows,r=0;for(let i of n){let n=decodeLegacyAmbientWatchMarkerKey(i.watcher_session_key);if(n){let a=P(e,t.selectFrom(`session_watch_cursors`).select(`updated_at`).where(`watcher_session_key`,`=`,n).where(`target_session_key`,`=`,i.target_session_key));if(a){let o=F(e,t.updateTable(`session_watch_cursors`).set({provenance:ka,updated_at:Math.max(a.updated_at,i.updated_at)}).where(`watcher_session_key`,`=`,n).where(`target_session_key`,`=`,i.target_session_key));r+=Number(o.numAffectedRows??0n)}}F(e,t.deleteFrom(`session_watch_cursors`).where(`watcher_session_key`,`=`,i.watcher_session_key).where(`target_session_key`,`=`,i.target_session_key))}return{migratedAmbientWatches:r,removedLegacySentinels:n.length}}const Na=`
  id TEXT NOT NULL PRIMARY KEY,
  agent_id TEXT NOT NULL,
  session_key TEXT NOT NULL,
  channel TEXT NOT NULL,
  account_id TEXT,
  recipient_id TEXT,
  thread_id TEXT,
  sender_id TEXT,
  kind TEXT NOT NULL,
  sensitivity TEXT NOT NULL,
  source TEXT NOT NULL,
  status TEXT NOT NULL,
  reason TEXT NOT NULL,
  suggested_text TEXT NOT NULL,
  dedupe_key TEXT NOT NULL,
  confidence REAL NOT NULL,
  due_earliest_ms INTEGER NOT NULL,
  due_latest_ms INTEGER NOT NULL,
  due_timezone TEXT NOT NULL,
  source_message_id TEXT,
  source_run_id TEXT,
  created_at_ms INTEGER NOT NULL,
  updated_at_ms INTEGER NOT NULL,
  attempts INTEGER NOT NULL,
  last_attempt_at_ms INTEGER,
  sent_at_ms INTEGER,
  dismissed_at_ms INTEGER,
  snoozed_until_ms INTEGER,
  expired_at_ms INTEGER,
  record_json TEXT NOT NULL
`,Pa=`CREATE INDEX idx_commitments_scope_due
  ON commitments(agent_id, session_key, status, due_earliest_ms, due_latest_ms);
CREATE INDEX idx_commitments_status_due
  ON commitments(status, due_earliest_ms, due_latest_ms);
CREATE INDEX idx_commitments_scope_dedupe
  ON commitments(agent_id, session_key, channel, dedupe_key, status);`,Fa=`
CREATE TABLE commitments (${Na.slice(1,-1)}
) STRICT;
${Pa}
CREATE INDEX idx_commitments_agent_due
  ON commitments(agent_id, status, due_earliest_ms, due_latest_ms, session_key);
CREATE INDEX idx_commitments_agent_sent
  ON commitments(agent_id, status, sent_at_ms, session_key);
`,Ia=`
CREATE TABLE commitments (${Na.slice(1,-1)}
);
${Pa}
`,La=Un(`state/db`),logRetiredStateTableMigration=e=>La.info(e),Ra=[`agent_model_catalogs`,`android_notification_recent_packages`,`command_log_entries`,`diagnostic_stability_bundles`,`media_blobs`,`model_capability_cache`],za=[`commitments.account_id`,`commitments.recipient_id`,`commitments.thread_id`,`commitments.sender_id`,`commitments.kind`,`commitments.sensitivity`,`commitments.source`,`commitments.reason`,`commitments.suggested_text`,`commitments.dedupe_key`,`commitments.confidence`,`commitments.due_timezone`,`commitments.source_message_id`,`commitments.source_run_id`,`commitments.created_at_ms`,`commitments.attempts`,`commitments.last_attempt_at_ms`,`commitments.sent_at_ms`,`commitments.dismissed_at_ms`,`commitments.snoozed_until_ms`,`commitments.expired_at_ms`];function deriveRetiredCommitmentsContract(){let e=new Map(wt(Fa).map(({fingerprint:e,name:t})=>[t,JSON.stringify(e)]));return{indexFingerprints:e,compatibility:{allowedColumnDefinitions:{"commitments.attempts":[`attempts INTEGER NOT NULL DEFAULT 0`],"commitments.confidence":[`confidence REAL NOT NULL DEFAULT 0`],"commitments.created_at_ms":[`created_at_ms INTEGER NOT NULL DEFAULT 0`],"commitments.dedupe_key":[`dedupe_key TEXT NOT NULL DEFAULT ''`],"commitments.due_timezone":[`due_timezone TEXT NOT NULL DEFAULT 'UTC'`],"commitments.kind":[`kind TEXT NOT NULL DEFAULT 'followup'`],"commitments.reason":[`reason TEXT NOT NULL DEFAULT ''`],"commitments.sensitivity":[`sensitivity TEXT NOT NULL DEFAULT 'normal'`],"commitments.source":[`source TEXT NOT NULL DEFAULT 'unknown'`],"commitments.suggested_text":[`suggested_text TEXT NOT NULL DEFAULT ''`]},allowedMissingColumns:za,allowedMissingIndexes:[...e.keys()]}}}function hasSupportedRetiredCommitmentsSchema(e,t,{compatibility:n,indexFingerprints:r}){return Tt(e,t,n).length>0?!1:e.prepare(`SELECT type, name
           FROM sqlite_schema
          WHERE type IN ('index', 'trigger')
            AND tbl_name = 'commitments'
            AND sql IS NOT NULL
          ORDER BY type, name`).all().every(t=>t.type===`index`&&JSON.stringify(_t(e,t.name))===r.get(t.name))}function assertRecognizedRetiredCommitmentsSchema(e){if(!hasRecognizedRetiredCommitmentsSchema(e))throw vt(e,`retired OpenClaw commitments schema`,Fa,deriveRetiredCommitmentsContract().compatibility),Error(`Retired OpenClaw commitments schema has unsupported additional indexes; refusing destructive migration.`)}function hasRecognizedRetiredCommitmentsSchema(e){let t=deriveRetiredCommitmentsContract();return hasSupportedRetiredCommitmentsSchema(e,Fa,t)||hasSupportedRetiredCommitmentsSchema(e,Ia,t)}function assertNoRetiredCommitmentsForeignKeys(e){let t=e.prepare(`SELECT name
         FROM sqlite_schema
        WHERE type = 'table' AND name <> 'commitments'
        ORDER BY name`).all();for(let n of t)if(e.prepare(`PRAGMA foreign_key_list(${v(n.name)})`).all().some(e=>typeof e.table==`string`&&e.table.toLowerCase()===`commitments`))throw Error(`Retired OpenClaw commitments schema is referenced by table ${n.name}; refusing destructive migration.`)}function collectRetainedSchemaSql(e){return new Map(e.prepare(`SELECT type, name, sql
             FROM sqlite_schema
            WHERE type IN ('trigger', 'view')
              AND tbl_name <> 'commitments'
              AND sql IS NOT NULL
            ORDER BY type, name`).all().map(e=>[`${e.type}:${e.name}`,e.sql]))}function assertNoRetiredCommitmentsSchemaDependencies(e){let t=`__openclaw_retired_commitments_probe`;if(N(e,t))throw Error(`OpenClaw state database already contains ${t}; refusing destructive migration.`);let n=collectRetainedSchemaSql(e),r=`openclaw_probe_commitments_dependencies`;e.exec(`SAVEPOINT ${r};`);let i;try{e.exec(`ALTER TABLE commitments RENAME TO ${v(t)};`);let r=collectRetainedSchemaSql(e);i=[...n].find(([e,t])=>r.get(e)!==t)?.[0]}catch(t){throw e.exec(`ROLLBACK TO ${r}; RELEASE ${r};`),Error(`Could not prove retained SQLite views and triggers independent of commitments; refusing destructive migration.`,{cause:t})}if(e.exec(`ROLLBACK TO ${r}; RELEASE ${r};`),i){let[e,t]=i.split(`:`,2);throw Error(`Retired OpenClaw commitments schema is referenced by ${e} ${t}; refusing destructive migration.`)}}function assertVirtualTablesUsable(e,t){let n=e.prepare(`SELECT name
         FROM sqlite_schema
        WHERE type = 'table' AND lower(sql) LIKE 'create virtual table%'
        ORDER BY name`).all();for(let r of n)try{e.prepare(`SELECT * FROM ${v(r.name)} LIMIT 1`).all()}catch(e){throw Error(`SQLite virtual table ${r.name} is unusable ${t} commitments retirement.`,{cause:e})}}function migrateRetiredCommitmentsSchema(e,t){if(t>=7||!N(e,`commitments`))return!1;assertRecognizedRetiredCommitmentsSchema(e),assertNoRetiredCommitmentsForeignKeys(e),assertNoRetiredCommitmentsSchemaDependencies(e),assertVirtualTablesUsable(e,`before`);let n=`openclaw_retire_commitments_v7`;e.exec(`SAVEPOINT ${n};`);try{return e.exec(`DROP TABLE commitments;`),assertVirtualTablesUsable(e,`after`),e.exec(`RELEASE ${n};`),!0}catch(t){throw e.exec(`ROLLBACK TO ${n}; RELEASE ${n};`),t}}function migrateRetiredDeadStateTablesV10(e,t){if(t>=10)return!1;let n=!1;for(let t of Ra)N(e,t)&&(e.exec(`DROP TABLE IF EXISTS ${t};`),n=!0);return n}const Ba=[`skill_lifecycle`,`skill_workshop_proposal_origin_runs`];function migrateRetiredSkillCuratorTablesV11(e,t){if(t>=11)return!1;let n=Ba.filter(t=>N(e,t));if(n.length===0)return!1;if(n.includes(`skill_lifecycle`)){let t=Number(e.prepare(`SELECT COUNT(*) AS archived_count FROM skill_lifecycle WHERE state = 'archived'`).get()?.archived_count);t>0&&La.info(`${t} previously archived workshop skills are live again; archive any you no longer want`)}for(let t of n)e.exec(`DROP TABLE IF EXISTS ${t};`);return!0}function runRetiredStateTableMigrations(e,t){let n=[];return migrateRetiredCommitmentsSchema(e,t)&&n.push(`Discarded retired shared-state commitments rows, table, and indexes`),migrateRetiredDeadStateTablesV10(e,t)&&n.push(`Retired six dead shared-state tables (v10)`),migrateRetiredSkillCuratorTablesV11(e,t)&&n.push(`Retired legacy skill curator lifecycle and proposal origin-run tables`),n}let Va;const Ha={"agent-databases-composite-primary-key":[`agent_databases`],"audit-events-v2":[`audit_events`,`audit_identity_keys`],"commitments-retirement-v7":[`commitments`],"worker-placement-execution-mode-v8":[`worker_session_placements`],"agent-databases-relative-paths-v9":[`agent_databases`],"state-table-retirement-v10":Ra,"state-table-retirement-v11":Ba,"singleton-state-foldin-v12":[`config_machine_state`,...Da],"state-consolidation-v13":[`cron_jobs`,`subagent_runs`,`workspace_setup_state`,`workspace_attestations`,`workspace_generated_bootstrap_hashes`,`auth_profile_stores`,`auth_profile_state`,`installed_plugin_index`,`config_machine_state`,`diagnostic_events`],"creator-namespace-v14":[`cron_jobs`],"conversation-binding-targets-v15":[`current_conversation_bindings`],"prepared-worker-ownership-v17":[`worker_environments`],"github-publication-requester-authority-v18":[`github_publication_session_lifecycles`,`github_repository_publication_requests`],"meeting-transcript-start-time":[`meeting_transcript_sessions`],"portable-identity-columns-v22":[`acp_sessions`,...Zi],"task-run-indexes-v24":[],"subagent-operator-recovery-v25":[],"session-state-head-layout-v26":[],"state-write-indexes-v27":[],"github-publication-draft-v28":[`github_publication_requests`,`github_personal_publication_requests`,`github_repository_publication_requests`],"local-client-credentials-v29":[`device_identities`,`device_auth_tokens`,`gateway_origin_device_tokens`,`exec_approvals_config`],"predicate-columns-v21":[`meeting_transcript_sessions`,`meeting_transcript_summaries`,`delivery_queue_entries`],"automation-policy-fence-v30":[`cron_jobs`],"local-workspace-manifests-v31":[`local_workspace_projections`,`local_workspace_manifest_nodes`],"local-workspace-cas-v35":[`local_workspace_projections`,`local_workspace_tree_packs`,`local_workspace_source_path_sets`],"template-names-v36":[...Qr.flat(),`agent_provenance`],"worker-resource-receipts-v37":[`worker_environments`],"repository-disk-authority-v38":[`session_repository_workspaces`,`worker_workspace_pending_results`],"operator-approvals-system-agent":[`operator_approvals`],"session-watch-cursor-provenance-v4":[`session_watch_cursors`],get"strict-tables-v3"(){return Va??=xt(B)}},Ua=[`database_verifications`,`node_pairing_pending`,`node_pairing_paired`];function dropLegacyStateTables(e){for(let t of Ua)e.exec(`DROP TABLE IF EXISTS ${t};`)}function migrateWorkerPlacementExecutionModeSchema(e,t){if(t>=8||!N(e,`worker_session_placements`))return!1;for(let t of[`execution_mode TEXT`,`terminal_reason TEXT`,`terminal_at_ms INTEGER`])O(e,`worker_session_placements`,t);let n=h(getOpenClawStatePredecessorSchema(8),`worker_session_placements`,{errorMessage:`Canonical worker placement schema block is missing`}),r=ge(`:memory:`),i;try{r.exec(n),i=r.prepare(`PRAGMA table_xinfo(worker_session_placements)`).all().filter(e=>e.hidden===0).map(e=>e.name)}finally{r.close()}let a=e.prepare(`PRAGMA table_xinfo(worker_session_placements)`).all().filter(e=>e.hidden===0).map(e=>e.name),o=new Set(i);if(a.length!==i.length||a.some(e=>!o.has(e)))throw Error(`OpenClaw v7 worker placement columns are not canonical`);if(e.prepare(`SELECT type, name
         FROM sqlite_schema
        WHERE tbl_name = 'worker_session_placements'
          AND type IN ('index', 'trigger')
          AND sql IS NOT NULL
          AND name NOT IN (
            'idx_worker_session_placements_session_key',
            'idx_worker_session_placements_reconcile',
            'idx_worker_session_placements_environment'
          )`).all().length>0)throw Error(`OpenClaw v7 worker placement schema has unsupported attached objects`);let s=`worker_session_placements_migration_v8`;if(N(e,s))throw Error(`OpenClaw worker placement migration table already exists: ${s}`);let c=n.replace(`CREATE TABLE IF NOT EXISTS worker_session_placements`,`CREATE TABLE ${s}`),l=i.map(v).join(`, `);return e.exec(c),e.exec(`INSERT INTO ${s} (${l}) SELECT ${l} FROM worker_session_placements;`),e.exec(`DROP TABLE worker_session_placements;`),e.exec(`ALTER TABLE ${s} RENAME TO worker_session_placements;`),!0}function isDefaultAgentDatabasePath(e,t){let n=V.dirname(e),r=V.dirname(n);return V.basename(e)===`openclaw-agent.sqlite`&&V.basename(n)===`agent`&&V.basename(r)===t&&V.basename(V.dirname(r))===`agents`}function migrateAgentDatabaseRelativePaths(e,t,n){if(t>=9||!N(e,`agent_databases`))return{relativized:0,reanchored:[],deleted:[],preserved:0};let r=e.prepare(`SELECT agent_id, path FROM agent_databases`).all(),i=e.prepare(`UPDATE agent_databases SET path = ? WHERE agent_id = ? AND path = ?`),a=e.prepare(`DELETE FROM agent_databases WHERE agent_id = ? AND path = ?`),o=e.prepare(`SELECT 1 FROM agent_databases WHERE agent_id = ? AND path = ? LIMIT 1`),s=e.prepare(`
    UPDATE agent_databases AS canonical
       SET schema_version = source.schema_version,
           last_seen_at = source.last_seen_at,
           size_bytes = source.size_bytes
      FROM agent_databases AS source
     WHERE canonical.agent_id = ? AND canonical.path = ?
       AND source.agent_id = canonical.agent_id AND source.path = ?
       AND source.last_seen_at > canonical.last_seen_at
  `),c=0,l=[],u=[];for(let e of r){let t=e.agent_id,r=e.path;if(typeof t!=`string`||typeof r!=`string`)throw Error(`OpenClaw v8 agent database registry paths are not canonical`);if(!V.isAbsolute(r))continue;let l=rt(n,r);V.isAbsolute(l)||(o.get(t,l)?(s.run(t,l,r),a.run(t,r),u.push(r)):(i.run(l,t,r),c+=1))}let d=qe(n);for(let e of r){let t=e.agent_id,r=e.path;if(typeof t==`string`&&typeof r==`string`&&V.isAbsolute(r)&&V.isAbsolute(rt(n,r))&&isDefaultAgentDatabasePath(V.resolve(r),t)){let e=V.join(d,`agents`,t,`agent`,`openclaw-agent.sqlite`),s=rt(n,e);o.get(t,s)?(a.run(t,r),u.push(r)):nr(e)&&(i.run(s,t,r),l.push(r))}}return{relativized:c,reanchored:l,deleted:u,preserved:r.length-c-l.length-u.length}}function assertCanonicalAgentDatabasesPrimaryKey(e,t){if(!N(e,`agent_databases`))return;let n=Lt(e,`agent_databases`);if(n.length!==2||n[0]!==`agent_id`||n[1]!==`path`)throw new M(`OpenClaw state database ${t} has an unsupported agent database registry schema. Upgrades from pre-July-2026 state are no longer migrated; restore a backup produced by a July 2026 or newer release before retrying.`)}function repairLegacyGatewayRestartHandoffsForStrictMigration(e){N(e,`gateway_restart_handoff`)&&(e.prepare(`DELETE FROM gateway_restart_handoff WHERE expires_at <= ?`).run(Date.now()),e.exec(`
    UPDATE gateway_restart_handoff
    SET
      restart_trace_started_at = CASE
        WHEN typeof(restart_trace_started_at) = 'real'
          THEN CAST(restart_trace_started_at AS INTEGER)
        ELSE restart_trace_started_at
      END,
      restart_trace_last_at = CASE
        WHEN typeof(restart_trace_last_at) = 'real'
          THEN CAST(restart_trace_last_at AS INTEGER)
        ELSE restart_trace_last_at
      END
    WHERE typeof(restart_trace_started_at) = 'real'
       OR typeof(restart_trace_last_at) = 'real';
  `))}function assertCanonicalStateSchemaShape(e,t){if(assertCanonicalOperatorApprovalKinds(e,t),assertCanonicalAgentDatabasesPrimaryKey(e,t),!hasCanonicalAuditEventsSchema(e))throw canRepairLegacyAuditEventsSchema(e)?new Je(`audit-events-v2`,t):new M(`OpenClaw state database ${t} has a noncanonical audit event schema that cannot be repaired automatically; restore the canonical audit_events shape before retrying.`)}function detectOpenClawStateDatabaseSchemaMigrationsFromDatabase(e,t){assertCanonicalAgentDatabasesPrimaryKey(e,t);let n=[],r=readStateSchemaContentVersion(e);return r<7&&N(e,`commitments`)&&hasRecognizedRetiredCommitmentsSchema(e)&&n.push({kind:`commitments-retirement-v7`,path:t}),r===7&&N(e,`worker_session_placements`)&&n.push({kind:`worker-placement-execution-mode-v8`,path:t}),r===8&&N(e,`agent_databases`)&&n.push({kind:`agent-databases-relative-paths-v9`,path:t}),r<10&&Ra.some(t=>N(e,t))&&n.push({kind:`state-table-retirement-v10`,path:t}),r<11&&Ba.some(t=>N(e,t))&&n.push({kind:`state-table-retirement-v11`,path:t}),r<12&&Da.some(t=>N(e,t))&&n.push({kind:`singleton-state-foldin-v12`,path:t}),r<13&&(k(e,`cron_jobs`,`schedule_kind`)||k(e,`subagent_runs`,`task`)||N(e,`workspace_attestations`)||N(e,`installed_plugin_index`)||N(e,`auth_profile_stores`))&&n.push({kind:`state-consolidation-v13`,path:t}),r<14&&N(e,`cron_jobs`)&&n.push({kind:`creator-namespace-v14`,path:t}),r<15&&(k(e,`current_conversation_bindings`,`target_agent_id`)||k(e,`current_conversation_bindings`,`target_session_id`))&&n.push({kind:`conversation-binding-targets-v15`,path:t}),r<17&&N(e,`worker_environments`)&&!k(e,`worker_environments`,`preparation_consumed_at_ms`)&&n.push({kind:`prepared-worker-ownership-v17`,path:t}),r<18&&[`github_publication_session_lifecycles`,`github_repository_publication_requests`].some(t=>N(e,t)&&!k(e,t,`requester_authority_json`))&&n.push({kind:`github-publication-requester-authority-v18`,path:t}),r<21&&[`meeting_transcript_sessions`,`meeting_transcript_summaries`,`delivery_queue_entries`].some(t=>N(e,t))&&n.push({kind:`predicate-columns-v21`,path:t}),r<22&&[`acp_sessions`,...Zi].some(t=>N(e,t))&&n.push({kind:`portable-identity-columns-v22`,path:t}),r<23&&N(e,`meeting_transcript_sessions`)&&n.push({kind:`meeting-transcript-start-time`,path:t}),r<24&&N(e,`task_runs`)&&n.push({kind:`task-run-indexes-v24`,path:t}),r<25&&n.push({kind:`subagent-operator-recovery-v25`,path:t}),r<26&&N(e,`session_state_heads`)&&n.push({kind:`session-state-head-layout-v26`,path:t}),r<27&&n.push({kind:`state-write-indexes-v27`,path:t}),(r<28||needsPublicationDraftMigration(e))&&n.push({kind:`github-publication-draft-v28`,path:t}),r<29&&n.push({kind:`local-client-credentials-v29`,path:t}),r<30&&n.push({kind:`automation-policy-fence-v30`,path:t}),r<31&&n.push({kind:`local-workspace-manifests-v31`,path:t}),r<35&&n.push({kind:`local-workspace-cas-v35`,path:t}),r<36&&n.push({kind:`template-names-v36`,path:t}),r<37&&n.push({kind:`worker-resource-receipts-v37`,path:t}),r<38&&n.push({kind:`repository-disk-authority-v38`,path:t}),hasCanonicalAuditEventsSchema(e)||n.push({kind:`audit-events-v2`,path:t}),N(e,`audit_events`)&&r<3&&n.push({kind:`strict-tables-v3`,path:t}),needsSessionWatchCursorProvenanceMigration(e,r)&&n.push({kind:`session-watch-cursor-provenance-v4`,path:t}),n.push(...detectOperatorApprovalSchemaMigration(e,t)),n}function assertCurrentStateRuntimeSchema(e,t,n=pt(e)){let r=findMissingLazyStateStartupColumn(n);r&&Vt(t,[`missing column `+r.tableName+`.`+r.columnName]),assertCanonicalStateSchemaShape(e,t),assertOpenClawStateDatabaseForMaintenance(e,{pathname:t},n),vt(e,t,B,pa,n)}function assertNoLegacyStateRuntimeRepair(e,t){if(hasLegacyCronRunLogs(e))throw new Je(`legacy-cron-run-logs`,t)}function isOpenClawStateSchemaFastPathEligible(e,t,n){let r=getStateRuntimeSchemaAdmission(e);if(r)return r.startupReady;let i,a=Ue(e,()=>fn(e,()=>{let r=assertSupportedStateSchemaVersion(e,t);if(readStateSchemaContentVersion(e)<42)return!1;let a=dn(e);if(typeof a!=`number`)throw Error(`Shared-state database ${t} schema version is unavailable.`);assertCurrentStateRuntimeSchema(e,t,pt(e)),assertNoLegacyStateRuntimeRepair(e,t);let o=readGatewayOwnerLeaseFromDatabase(e);return o?.state===`live`&&o.pid!==process.pid&&o.stateDatabaseProvenance&&o.stateDatabaseProvenance===readAgentDatabaseLeaseProvenance(t)||(i=assertOpenClawStateRuntimeIntegrity(e,{schemaVersion:a,userVersion:r},n)),!0},{operationLabel:`state.admission.fast-path`}));return i?.(),a&&publishStateRuntimeSchemaAdmission(e,!0),a}function assertExistingOpenClawStateRuntimeMetadata(e,t,n){if(getStateRuntimeSchemaAdmission(e)){let t=getStateSchemaVersionAdmission(e)?.userVersion;if(t!==void 0)return t}let r=assertSupportedStateSchemaVersion(e,t,void 0,void 0,n);if(readStateSchemaContentVersion(e)<42)throw Error(`Existing shared-state database ${t} requires schema migration by its owning installation; run openclaw doctor --fix there before using it.`);let i;try{i=P(e,A(e).selectFrom(`schema_meta`).select([`role`,`schema_version`]).where(`meta_key`,`=`,`primary`).limit(1))}catch(t){throw qt(e,`schema_meta`,[`meta_key`,`role`,`schema_version`],t)}if(i?.role!==`global`||i.schema_version!==r)throw Error(`Existing shared-state database ${t} has inconsistent ownership or schema metadata.`);return r}function assertExistingOpenClawStateRuntimeSchema(e,t,n,r,i=`runtime`){let a=getStateRuntimeSchemaAdmission(e)?j(e):void 0;if(a){assertOpenClawStateRuntimeIntegrity(e,a,n,r)?.();return}let o;$t(e,()=>{let a=assertExistingOpenClawStateRuntimeMetadata(e,t,i),s=dn(e);if(typeof s!=`number`)throw Error(`Existing shared-state database ${t} schema version is unavailable.`);o=assertOpenClawStateRuntimeIntegrity(e,{schemaVersion:s,userVersion:a},n,r),assertCurrentStateRuntimeSchema(e,t,pt(e)),assertNoLegacyStateRuntimeRepair(e,t)},{operationLabel:`state.admission.existing-schema`}),o?.(),publishStateRuntimeSchemaAdmission(e,!0)}function assertStateDatabaseSchemaAdmission(e){if(isExistingOpenClawStateSchema(e.path,e.db)){let t=On(e.db)?.canonicalPath;if(!t)throw Error(`Existing shared-state schema admission requires a filesystem-backed database.`);if(!isExistingOpenClawStateSchema(t,e.db))throw Error(`Existing shared-state schema admission requires its selected physical database.`);if(w(e.db)){assertSupportedStateSchemaVersion(e.db,e.path);return}assertExistingOpenClawStateRuntimeSchema(e.db,e.path)}}function assertStateReadSchemaForPolicy(e,t,n,r,i,a=`runtime`){w(e)?(r!==void 0&&nn(`postgres`,`integrity`),assertSupportedStateSchemaVersion(e,t,void 0,i,a)):n?assertExistingOpenClawStateRuntimeSchema(e,t,getSqliteWorkerStateIntegrityAdmission(),r,a):assertSupportedStateSchemaVersion(e,t,void 0,i,a)}const Wa=I(Symbol.for(`openclaw.postgresStateReadSnapshot`),()=>new sr);var Ga=/* @__PURE__ */ e({assertStateReadSchema:()=>assertStateReadSchema,closeIdleOpenClawStateReadConnections:()=>closeIdleOpenClawStateReadConnections,closeRetainedOpenClawStateReadConnections:()=>closeRetainedOpenClawStateReadConnections,openExistingOpenClawStateDatabaseReadOnly:()=>openExistingOpenClawStateDatabaseReadOnly,openOpenClawStateReadConnection:()=>openOpenClawStateReadConnection,openOpenClawStateReadOnlyLocation:()=>openOpenClawStateReadOnlyLocation,readOnlyStateDatabase:()=>readOnlyStateDatabase,readOpenClawStateReadOnlyLocation:()=>readOpenClawStateReadOnlyLocation,withOpenClawStateReadOnlyLocation:()=>withOpenClawStateReadOnlyLocation});const $=/* @__PURE__ */ new Map,Ka=/* @__PURE__ */ new WeakSet;let qa;function retireReader(e){$.get(e.identity.key)===e&&(clearTimeout(e.idleTimer),e.idleTimer=void 0,e.retiring=!0,e.connection.close(),e.quarantineAdmission?.release(),$.delete(e.identity.key),$.size||(qa?.(),qa=void 0))}function scheduleReaderRetirement(e){i().explicitSqliteCloseReleasesNativeResources&&$.get(e.identity.key)===e&&(e.idleTimer??=Tn(()=>setTimeout(()=>{try{retireReader(e)}catch(t){process.emitWarning(`Idle shared-state reader cleanup failed: ${String(t)}`),scheduleReaderRetirement(e)}},ut).unref()),e.idleTimer.refresh())}function closeMatchingStateReaders(e){let t=[];for(let n of $.values())if(e(n))try{retireReader(n)}catch(e){t.push(e)}b(t,`Retained shared-state reader cleanup failed.`)}function closeRetainedOpenClawStateReadConnections(e){closeMatchingStateReaders(t=>e===void 0||t.identity.key===e)}function closeIdleOpenClawStateReadConnections(){closeMatchingStateReaders(e=>!e.borrowed)}function borrowStateReadConnection(e,t,n){if(isStatePostgres())return openStateReadConnectionResult(e,e,t,void 0,!0);isExistingOpenClawStateSchema(e);let i=yn(e);t!==void 0&&vn(e,t);for(let e of $.values())e.identity.canonicalPath===i.canonicalPath&&e.identity.key!==i.key&&retireReader(e);if(!i.key.startsWith(`file:`))return openStateReadConnectionResult(e,e,t);let a=$.get(i.key);if((a?.retiring||a&&!a.connection.database.db.isOpen)&&(retireReader(a),a=void 0),a?.borrowed)return openStateReadConnectionResult(e,e,i.key);if(!a){let t=openStateReadConnectionResult(e,e,i.key);if(t.status===`unavailable`)return t;a={connection:t.value,identity:i,retiring:!1,borrowed:!1},$.set(i.key,a),qa??=Te(closeRetainedOpenClawStateReadConnections)}let o=a;if(o.quarantineAdmission?.location!==n||!o.quarantineAdmission?.isCurrent()){o.quarantineAdmission?.release(),o.quarantineAdmission=void 0;try{o.quarantineAdmission=n?p(n):void 0}catch{}}return r(o),o.borrowed=!0,{status:`available`,value:{database:{db:o.connection.database.db,path:e},close(e){return o.borrowed=!1,e&&o.connection.database.db.isOpen&&!o.connection.database.db.isTransaction?scheduleReaderRetirement(o):retireReader(o),!0}}}}var SnapshotCleanupIncompleteError=class extends Error{};function assertStateReadSchema(e,t,n,r=`runtime`){assertStateReadSchemaForPolicy(e,t,isExistingOpenClawStateSchema(t,e),n,void 0,r)}function withOpenClawStateReadOnlyLocation(e,t,n,r,i,a,o=!1,s,c){let l=readOpenClawStateReadOnlyLocation(e,t,n,r,i,a,o,s,c);if(l.status===`unavailable`)throw l.error;return l.value}function readOpenClawStateReadOnlyLocation(e,n,r,a,o,s,c=!1,l,u){let d=typeof r!=`string`&&`connection`in r?r.connection:void 0,f=typeof r!=`string`&&`connection`in r?r.location:r,p=d?{status:`available`,value:d}:c&&f===n&&!s?borrowStateReadConnection(n,o,u):openStateReadConnectionResult(n,f,o,s,!0);if(p.status===`unavailable`)return p;let m=p.value,h=[],g,_;try{a&&!w(m.database.db)&&(g=a(m.database.db));let r=isExistingOpenClawStateSchema(n,m.database.db),i=a?`doctor-maintenance`:`runtime`;try{let a=!1,o=Wa.getStore(),read=()=>Yt(m.database.db,()=>{admitStateSchemaFacts(m.database.db,n,i),assertStateReadSchemaForPolicy(m.database.db,n,r,void 0,l,i),a=!0;let o=e(m.database);if(f===n&&t(o))throw new Ae(`SQLite source read must remain synchronous`);return o});_={status:`available`,value:withPostgresSchemaAdmissionRetry(m.database.db,()=>w(m.database.db)?m.database.db.runTransaction(()=>(o?.path===n&&m.database.db.exec(`SET TRANSACTION SNAPSHOT '${o.snapshot.replaceAll(`'`,`''`)}'`),read()),void 0,!0):d&&f===n?$t(m.database.db,read):read(),()=>!a&&o?.path!==n)}}catch(e){!w(m.database.db)&&ee(e)&&(invalidateOpenClawStateRuntimeIntegrity(m.database.db),Ka.add(m.database.db)),_={status:`unavailable`,error:e}}pn(m.database.db)}catch(e){h.push(e)}try{g?.()}catch(e){h.push(e)}try{let e=typeof r!=`string`&&h.length===0&&_?.status===`available`&&!i().explicitSqliteCloseReleasesNativeResources;if(!d&&!m.close(h.length===0&&_?.status===`available`&&!Ka.has(m.database.db))&&!e)throw new SnapshotCleanupIncompleteError(`Shared-state snapshot cleanup is incomplete.`)}catch(e){h.push(e)}return h.length&&(_?.status===`unavailable`&&!h.includes(_.error)&&h.unshift(_.error),b(h,`Shared-state read and reader cleanup failed.`)),_}function openOpenClawStateReadOnlyLocation(e,t){let n=openOpenClawStateReadConnection(e,t);try{Yt(n.database.db,()=>{admitStateSchemaFacts(n.database.db,e),assertStateReadSchema(n.database.db,e)})}catch(e){try{n.close()}catch(t){b([e,t],`Shared-state reader admission and cleanup failed.`)}throw e}return n}function openOpenClawStateReadConnection(e,t,n,r){let i=openStateReadConnectionResult(e,t,n,r);if(i.status===`unavailable`)throw i.error;return i.value}function openStateReadConnectionResult(e,t,n,r,i=!1){let a=typeof t==`string`?void 0:t,o=typeof t==`string`?t:t.location,s=m(o),c={readOnly:!0,timeout:on},l,cleanupFailedOpen=e=>{let t=[e];try{l?.()}catch(e){t.push(e)}try{a&&!a.cleanup()&&t.push(new SnapshotCleanupIncompleteError(`Shared-state snapshot cleanup is incomplete.`))}catch(e){t.push(e)}if(t.length>1)throw xe(t,`Shared-state reader open and cleanup failed.`,e)},d;try{if(isStatePostgres()){(t!==e||r)&&assertStateFileSnapshotAllowed(),i&&isExistingOpenClawStateSchema(e);let a=openExistingStatePostgresConnection(e,n);if(a)return{status:`available`,value:a}}if(n!==void 0&&vn(s,n),l=r?bt(r):void 0,i&&isExistingOpenClawStateSchema(e),o===e)d=An(e,c);else try{d={status:`available`,database:ge(o,c)}}catch(e){d={status:`unavailable`,error:e}}}catch(e){throw cleanupFailedOpen(e),e}if(d.status===`unavailable`)return cleanupFailedOpen(d.error),d;let f=d.database,p=!1,h=!1,g=0,ee={db:f,path:e,afterClose:()=>{if(l?.(),a&&g===0&&!a.cleanup())throw new SnapshotCleanupIncompleteError(`Shared-state snapshot cleanup is incomplete.`)}},_={database:{db:f,path:e},snapshotSource:a?{retain(){if(h||p)throw Error(`Shared-state snapshot source is closing or closed`);let e=ft(a.cleanupRoot??V.dirname(a.location));g++;let t=!1;return{location:a.location,cleanupRoot:a.cleanupRoot,async release(){if(t||(t=!0,e(),g--),p&&g===0&&!await a.cleanupAsync())throw new SnapshotCleanupIncompleteError(`Shared-state snapshot cleanup is incomplete.`)}}}}:void 0,close(){if(p)return!1;h=!0;let e=Hr.closeOpenClawStateDatabaseHandle(ee);return e.length===1&&e[0]instanceof SnapshotCleanupIncompleteError?!1:(b(e,`Shared-state reader cleanup failed.`),p=!0,!0)}};try{u(f),n!==void 0&&vn(s,n)}catch(e){try{if(!_.close())throw new SnapshotCleanupIncompleteError(`Shared-state snapshot cleanup is incomplete.`)}catch(t){throw xe([e,t],`Shared-state reader identity and cleanup failed.`,e)}throw e}return{status:`available`,value:_}}function readOnlyStateDatabase(e,t){return{...e,walMaintenance:{checkpoint:()=>!1,stop:async()=>{},reclaimFreePages:$e,close:t}}}async function openExistingOpenClawStateDatabaseReadOnly(e={}){let t=T(e);if(isExistingOpenClawStateSchema(t),!nr(t))return;Hr.assertOpenClawStateDatabaseFreshOpenAllowedAtPath(t,e.env??process.env);let r=n(),i=openOpenClawStateReadConnection(t,isStatePostgres()||r&&c(r,t)?t:await At(t)),{db:a}=i.database;try{w(a)?assertSupportedStateSchemaVersion(a,t):isExistingOpenClawStateSchema(t,a)||e.requireCanonicalSchema?assertExistingOpenClawStateRuntimeSchema(a,t):(assertSupportedStateSchemaVersion(a,t),e.integrityCheck&&kt(a,t,{check:e.integrityCheck}),readStateSchemaContentVersion(a)>=42&&assertOpenClawStateDatabaseForMaintenance(a,{pathname:t}))}catch(e){try{i.close()}catch{}throw e}return readOnlyStateDatabase(i.database,i.close)}export{xi as $,recordExistingOpenClawStateSchemaDatabase as $t,migrateBoundedStateSchema as A,Hr as At,assertOpenClawStateWriteAllowed as B,captureOpenClawStateReadContextWithAdmission as Bt,createStateConfigMachineTable as C,requireStatePostgresPhysicalFacts as Ct,executeCanonicalStateSchema as D,Vr as Dt,assertOpenClawStateDatabaseOwner as E,Br as Et,writeCurrentStateSchemaMetadata as F,registerOpenClawStateDatabaseLifecycleListener as Ft,migratePredicateColumnsV21 as G,captureSqliteWorkerStateContext as Gt,isOpenClawStateWriteContentionError as H,captureOpenClawStateWorkerContextWithAdmission as Ht,ma as I,registerOpenClawStatePathAsyncResource as It,readAgentDatabaseLeaseProvenance as J,getSqliteWorkerStateIntegrityAdmission as Jt,createAgentDatabaseLeaseStaleReasonReader as K,captureSqliteWorkerWalMaintenanceSuspension as Kt,pa as L,requireOpenClawStateDatabaseIdentity as Lt,resolveOpenClawStateCanonicalSchema as M,publishOpenClawStateDatabaseWorkerAdmission as Mt,runStateSchemaMigrationTransaction as N,recordOpenClawStateDatabaseOpenFailure as Nt,getOpenClawStateReplaySchema as O,closeOpenClawStateDatabase as Ot,Ea as P,zr as Pt,Si as Q,isExistingOpenClawStateSchema as Qt,isOpenClawStateFirstUseSchemaIssue as R,Ar as Rt,migrateSessionWatchCursorProvenance as S,readStateSchemaMinReader as St,assertOpenClawStateDatabaseForMaintenance as T,Lr as Tt,withSqliteSourceReadDatabase as U,migrateCronDefaultStoreIdentity as Ut,inspectOpenClawStateOwnershipFromDatabase as V,captureOpenClawStateReadWorkerContextWithAdmission as Vt,migrateHistoricalStateImports as W,resolveCronIdentityMigrationDefaultStoreKey as Wt,hasLegacyCronRunLogs as X,assertOpenClawStateSchemaRepairAllowed as Xt,readStateLeaseProcessOwnerStatus as Y,sqliteWorkerRequestBytes as Yt,Ci as Z,getExistingOpenClawStateSchemaPath as Zt,migrateAgentDatabaseRelativePaths as _,readStateSchemaPublicationBlocker as _t,withOpenClawStateReadOnlyLocation as a,getStateSchemaVersionAdmission as an,backfillDeliveryQueueEntriesFromEntryJson as at,logRetiredStateTableMigration as b,assertSupportedStateSchemaVersion as bt,assertStateDatabaseSchemaAdmission as c,fr as cn,repairLegacySubagentRetainedResults as ct,isOpenClawStateSchemaFastPathEligible as d,ensureStatePostgresFragment as dt,isGatewayExternallySupervised as en,withStateDatabaseSchemaMaintenance as et,Ha as f,inspectStateSqlite as ft,dropLegacyStateTables as g,advanceStateSchemaContentVersion as gt,detectOpenClawStateDatabaseSchemaMigrationsFromDatabase as h,_i as ht,readOnlyStateDatabase as i,getStateRuntimeSchemaAdmission as in,backfillCronRunLogEntryJson as it,_a as j,wr as jt,markCurrentStateSchemaVersion as k,getOpenClawStateDatabaseTerminalFailureAsync as kt,assertCurrentStateRuntimeSchema as l,dr as ln,admitStatePostgres as lt,assertCanonicalStateSchemaShape as m,openExistingStatePostgresConnection as mt,openOpenClawStateReadOnlyLocation as n,adoptPeerPublishedStateSchemaVersion as nn,backfillAcpReplayEstimatedBytes as nt,Wa as o,publishStateRuntimeSchemaAdmission as on,ensureOperatorApprovalResolutionRefs as ot,assertCanonicalAgentDatabasesPrimaryKey as p,isStatePostgres as pt,mayShareAgentDatabaseFile as q,getSqliteWorkerExistingDatabaseIdentity as qt,Ga as r,createStateSchemaAdmission as rn,backfillCronJobsFromJobJson as rt,assertExistingOpenClawStateRuntimeSchema as s,readPublishedStateSchemaVersion as sn,repairLegacySubagentExecutionPayloads as st,assertStateReadSchema as t,getGatewayServiceInstallation as tn,withStateDatabaseSchemaMaintenanceAsync as tt,assertNoLegacyStateRuntimeRepair as u,H as un,assertStateFileSnapshotAllowed as ut,migrateWorkerPlacementExecutionModeSchema as v,withPostgresSchemaAdmissionRetry as vt,migrateSingletonStateFoldInV12 as w,assertPublishedOpenClawStateDatabaseLifecycle as wt,runRetiredStateTableMigrations as x,readStateSchemaContentVersion as xt,repairLegacyGatewayRestartHandoffsForStrictMigration as y,admitStateSchemaFacts as yt,isOpenClawStateStartupRepairableSchemaIssue as z,Rr as zt};