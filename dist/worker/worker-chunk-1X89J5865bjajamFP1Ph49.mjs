import{n as e}from"./worker-chunk-Dg_qD-QxNq6UGLr0T1ChTz.mjs";import{IF as t,OF as n,RF as r,bE as i,eR as a,tR as o,yE as s}from"./worker-chunk-IzF82AFkPp5cprhpDjfNoa.mjs";import{Jg as c,Vg as l,Yg as u,cd as d,hc as ee,qg as te,rd as f,uc as p}from"./worker-chunk-YmDQBUhbpV6TJYyn5t1-B3.mjs";import{As as ne,GXt as m,Os as re,UXt as h,_E as g,mXt as _,pXt as ie,yE as ae}from"./worker-chunk-GV3TKSpvveh4FI9dIONVKl.mjs";import{bv as v,xv as y}from"./worker-chunk-7CVRljB5lI-x_9PNZzobX9.mjs";import{n as b,r as x}from"./worker-chunk-J2NqcBDccWpG0JnVYsleon.mjs";import{i as S,o as C}from"./worker-chunk-TZ6OigqAmeS5vAkv2_qnl3.mjs";import{_ as oe,c as w,y as se}from"./worker-chunk-bVWqBYkzZUR-Q9s11qS4yx.mjs";import{n as T,t as E}from"./worker-chunk-QbLOQhH_uVoI4wCpGsSOu6.mjs";import{r as D,t as ce}from"./worker-chunk-Tqq1tiRsmq-ce47V6pA_Nm.mjs";import{n as O,r as le}from"./worker-chunk-wKh448Pp8cPkJ054uAHj2f.mjs";import{i as k,n as ue}from"./worker-chunk-6-q1tllCJwJKVCJIy9WQ85.mjs";import{l as A,o as j}from"./worker-chunk-gEKLlKhdpj56X2RJd2LwPh.mjs";import{n as de,t as M}from"./worker-chunk-JXx2A4SWzUPAbTJMsKflBe.mjs";import{a as N,o as fe}from"./worker-chunk-cQwKWkhYMXP-R_LpdfIHS3.mjs";import{n as P,t as F}from"./worker-chunk-cdL9k41MM0C9YhVIxYbS47.mjs";import{A as I,B as L,C as pe,D as R,E as z,F as me,I as he,L as B,M as ge,N as _e,O as V,P as H,R as U,S as W,T as ve,V as ye,_ as be,a as xe,b as G,c as Se,d as Ce,f as we,g as Te,h as Ee,i as De,j as Oe,k as ke,l as Ae,m as je,n as Me,o as Ne,p as Pe,r as Fe,u as Ie,v as Le,w as Re,x as ze,y as Be,z as Ve}from"./worker-chunk-K6eyjOZ1Tz-AEH4tRK-Ov1.mjs";import{a as He,c as Ue,i as We,n as Ge,o as Ke,r as qe,s as Je,t as Ye}from"./worker-chunk-sYUJJ9yItmbl0-N0dakp0v.mjs";import{a as Xe,i as Ze,n as Qe,o as K,r as $e,s as et,t as q}from"./worker-chunk-iQ6L2I4jnTH6KVL8EtG6Sz.mjs";import{n as tt,r as nt,t as rt}from"./worker-chunk-KwF6hu9F-dtCOOVyz7ZeBV.mjs";import{n as it,t as at}from"./worker-chunk-PGqHc0Vq3Qv4IDfUumomJH.mjs";import ot from"node:os";import J from"node:path";import Y from"node:fs/promises";import{randomUUID as X}from"node:crypto";import{fileURLToPath as st}from"node:url";import{spawn as ct}from"node:child_process";async function spawnManagedServiceUpdateHandoff(e,t,i){let a=e.parentPid??process.pid,c=e.env??process.env;if(e.foregroundOrigin){if(e.action||e.foregroundOrigin.pid!==a||a!==process.pid||e.meta.completionOwner!==`gateway-restart`)throw Error(`Foreground update requires the current Gateway's completion owner`);await assertForegroundUpdateOrigin(e.foregroundOrigin,!1,c)}let l=e.execPath??await Re(c,e.supervisor),f=u(l);i.requesterAuthority?.signal?.throwIfAborted();let p=await it({databasePath:i.leaseDatabaseIdentity?.databasePath,installRoot:t,existingIdentity:i.leaseDatabaseIdentity,serviceManagerEnv:y(c),onProcessIdentityWarning:ue(e.runId,c)});i.leaseStore=p,i.requesterAuthority?.signal?.throwIfAborted();let m=p.databaseIdentity;i.leaseDatabaseIdentity=m;let re=(await p.processIdentity(a)).startIdentity,h=await Y.mkdtemp(J.join(ot.tmpdir(),ie)),g=st(te(`managedUpdateHandoff`,h)),_=J.join(h,`handoff.json`),v=J.join(h,`handoff.env`),b=J.join(h,`sentinel-meta.json`),x=J.join(h,`update-failure.json`),S=ne(c),C=J.join(S.stateDir,`logs`,`support`,`openclaw-update-failure-${X()}.json`),w=J.join(h,`handoff.log`),T={acceptCapabilities:e.acceptCapabilities,fullIntegrityCheck:e.fullIntegrityCheck,admission:e.admission,reapplyLocalOverrides:e.reapplyLocalOverrides,timeoutMs:e.timeoutMs,channel:e.channel,tag:e.tag},E={execPath:l,argv1:ae(e.argv1??process.argv[1])},D=e.action?U({execPath:e.action.nodeRunner,argv1:e.action.entrypoint},[`triage`]):Ve({...T,...E});i.operatorRestartWarning&&D.push(`--no-restart`);let O=e.action?`openclaw triage (automatic)`:he(T,e.env)+(i.operatorRestartWarning?` --no-restart`:``),k={version:1,meta:{...e.meta,...e.devTarget?.mode===`detached`&&e.devTarget.cursor?{historicalDev:{sha:e.devTarget.ref,cursor:e.devTarget.cursor}}:{},...e.runId?{runId:e.runId}:{},root:t,triageContextPath:C,...e.foregroundOrigin?{foregroundOrigin:e.foregroundOrigin}:{}}},A=[...f,g,_],j;!e.foregroundOrigin&&e.supervisor===`systemd`&&!i.operatorRestartWarning&&(j=Oe({serviceEnv:c,handoffId:e.handoffId,triage:!!e.action,directory:h,environmentPath:v,executable:l,args:A}));let M=d(c),N=Ce(c,b,k.meta.runId),{nodeExecArgv:P,readyEnv:I}=pe(D,N,l),L=e.devTarget?ce(I,e.devTarget):I,R={...j&&!e.action?{environmentPath:v}:{},operatorRestartWarning:i.operatorRestartWarning,runId:k.meta.runId,beforePark:!!e.beforePark,requester:fe(e.requester),serviceManagerEnv:y(c),nodeExecArgv:P,runtimeArgs:f,action:e.action?.kind??`update`,failure:e.action?.failure,scopeUnit:j?.unit,systemdRun:j?.command,parentPid:a,parentStartIdentity:re,parentExitTimeoutMs:i.parentExitTimeoutMs,restartDelayMs:Math.max(0,Math.min(6e4,e.restartDelayMs??0)),parentExitDeadlineAt:Date.now()+i.parentExitTimeoutMs,cwd:h,invocationCwd:e.invocationCwd,commandArgv:D,recoveryCommandArgv:U(E,[`gateway`,`restart`,`--preserve-definition`,`--json`]),finalizeCommandArgv:U(E,[`update`,`finalize`,`--yes`,`--json`]),recoveryTimeoutMs:i.recoveryTimeoutMs,triageCommandArgv:U(E,[`triage`,`--json`,`--non-interactive`]),triageContextPath:C,triageInputPath:x,triageContextCommand:F([`openclaw`,`triage`,`--run`,`--update-result`,C],S,{env:c}),triageRecoveryCommand:F([`openclaw`,`triage`],S,{env:c}),triageHint:`Update triage runs after service recovery; see the managed update helper log for the outcome and the installation-specific openclaw triage command.`,commandLabel:O,handoffId:e.handoffId,logPath:w,metaPath:b,stateDatabasePath:M,stateEngine:await tt(c),nodeSqliteLocation:ee(M),updateLeaseDatabasePath:m.databasePath,updateLeaseDatabaseIdentity:m,updateLeaseKey:t,updateLeaseOwner:e.handoffId,sensitivePaths:[g,_,v,b,x,J.join(h,`terminal-result.json`),J.join(h,`sentinel-operation.json`),J.join(h,`sentinel-result.json`)],foregroundOrigin:e.foregroundOrigin,serviceRecovery:e.foregroundOrigin||i.operatorRestartWarning?void 0:Ie(e.supervisor,c),recovery:await(await le(t)?de(t,i.recoveryTimeoutMs):se(t)),recoveryModulePath:J.join(t,`dist`,`cli`,`daemon-cli.js`),installLink:await oe(t).then(e=>e?.packageRoot===t?void 0:e?.packageRoot,()=>void 0)},z,B,V,onExit=()=>{i.exited=!0,i.releaseRequesterObserver?.()};try{if(R.environmentPath&&await ge(R.environmentPath,L),R.sensitivePaths.push(...await p.stageRuntime(h)),await Y.writeFile(g,`${$}\n`,{mode:448}),await Y.writeFile(_,`${JSON.stringify(R,null,2)}\n`,{mode:384}),await Y.writeFile(b,`${JSON.stringify(k,null,2)}\n`,{mode:384}),B=await Y.open(w,`a`,384).catch(()=>void 0),await p.assertCurrent(),i.requesterAuthority?.signal?.throwIfAborted(),e.foregroundOrigin&&r())throw new n;let a={cwd:h,env:L,detached:!0,stdio:R.stateEngine===`postgres`&&(!j||e.action)?[`pipe`,`pipe`,B?.fd??`ignore`,`ipc`]:[`pipe`,`pipe`,B?.fd??`ignore`]},c=j?ct(j.command,j.args,a):ct(l,A,a),{stdin:u,stdout:d}=c;if(!u||!d)throw Error(`Managed handoff control pipes are unavailable`);if(z=Object.assign(c,{stdin:u,stdout:d}),z.on(`message`,n=>{if(n?.type!==`handoff-sentinel`||!Number.isSafeInteger(n.requestId)||!n.request)return;let r=n.request;(async()=>{try{if(r.operation.input.root!==t||r.operation.input.handoffId!==e.handoffId||r.operation.input.runId!==e.runId)throw Error(`Handoff identity changed`);let i=await nt(r,L);z.connected&&z.send({type:`handoff-sentinel`,requestId:n.requestId,result:i},()=>{})}catch{z.connected&&z.send({type:`handoff-sentinel`,requestId:n.requestId,error:`Shared-state sentinel operation unavailable`},()=>{})}})()}),i.launcher=z,i.closed=Ae(i,z).then(async()=>{i.settled&&q.get(t)===i&&(q.delete(t),await p.close())}),z.stdin.on(`error`,()=>z.stdin.destroy()).once(`close`,()=>z.stdin.destroy()),z.once(`exit`,onExit),[V]=await Promise.all([Ue(z,i.recoveryTimeoutMs),Ke(z,p).then(e=>{i.launcherStartIdentity=e})]),`${V}\n`!==Z&&!V.startsWith(Q))throw Error(`managed update handoff returned an invalid readiness response`);if(`${V}\n`===Z){let n=await K(t);if(n?.owner!==e.handoffId||n.executor.pid!==n.helper.pid||n.executor.startIdentity!==n.helper.startIdentity||n.action.kind!==(e.action?.kind??`update`)||n.action.kind===`triage`&&(n.action.lifetime.kind!==`native`||n.action.lifetime.placement.kind!==`attached`||n.action.phase!==`reserved`)||!o(n.executor.pid)||!await p.isProcessIdentityCurrent(n.executor,n.executor.pid===z.pid&&z.exitCode===null&&z.signalCode===null))throw s(z),Error(`managed update handoff helper lease identity is unavailable`);i.helper=n}}catch(e){z?.removeListener(`exit`,onExit),z?.stdin.destroy(),z?.stdout.destroy();let t=await me(e,w,c);throw await B?.close().catch(()=>{}),B=void 0,await Y.rm(h,{recursive:!0,force:!0}).catch(()=>{}),t}finally{await B?.close().catch(()=>{})}if(e.beforePark){let n=!1,r=e.requester?.authorizationSource?.startsWith(`profile:`)===!0,a={kind:`managed-update-handoff`,installRoot:t,handoffId:i.handoffId,...i.updateRunId?{updateRunId:i.updateRunId}:{}},isCurrentOwner=async()=>{try{return await $e(a)===i&&i.transferred&&!i.exited}catch{return!1}},isCurrent=async()=>await isCurrentOwner()&&!i.cancelling,o=We(e=>{e===`park-admitted
`&&r?(async()=>{await isCurrentOwner()&&(i.parkAdmitted=!0,i.releaseRequesterObserver?.(),i.parkReady=!0,i.closeForStop?.())})():e!==`before-park
`||n||(n=!0,(async()=>{await isCurrent()&&(await i.beforePark?.(),await isCurrent()&&(i.requesterAuthority?.signal?.throwIfAborted(),r||(i.parkReady=!0,i.closeForStop?.()),z.stdin.write(`noticed
`)))})().catch(async()=>{await isCurrent()&&z.stdin.write(`notice-failed
`)}))});z.stdout.on(`data`,o),z.once(`exit`,()=>z.stdout.off(`data`,o))}let H={command:O,logPath:w},W=V.slice(13).trim();return`${V}\n`===Z?{...H,status:`started`,...z.pid?{pid:z.pid}:{},handoffId:e.handoffId,installRoot:t}:{...H,status:`joined`,message:await _e(t,W,p,c),...W?{handoffId:W}:{}}}async function startManagedServiceUpdateHandoff(e){if(e.requester?.authorizationSource?.startsWith(`profile:`)&&(!e.requesterAuthority||!e.beforePark))throw Error(`Profile update requires its original Gateway admission and park owner.`);if(e.requesterAuthority?.signal?.throwIfAborted(),e.action&&e.supervisor!==`systemd`)throw Error(`Automatic managed triage requires a Linux user-systemd scope; run openclaw triage manually.`);if(!Number.isFinite(e.restartDrainTimeoutMs)||!Number.isFinite(e.restartDelayMs??0))throw Error(`managed update handoff requires a finite restart deadline`);let t=e.foregroundOrigin?void 0:await Ne(e.supervisor,e.root,e.env);if(t&&e.action)throw Error(`Automatic managed triage requires a Linux user-systemd scope; run openclaw triage manually.`);let i=T(e.root),a=q.get(i),o;for(;a?.exited&&a.transferred&&!a.cancelling;){let e=a.leaseStore,t=await e?.read(i).catch(e=>{if(q.get(i)===a)throw e});if(q.get(i)!==a)a=q.get(i);else{if(!e||!t||t.kind===`unreadable`)throw Error(`The previous managed update lease is unavailable; check it before retrying.`);if(t.kind===`current`&&!await e.release(t.lease).catch(e=>{if(q.get(i)!==a)return!1;throw e})&&(o=t.lease.owner),q.get(i)!==a)a=q.get(i),o=void 0;else break}}if(a?.flight&&(!a.exited||a.cancelling||a.claimed&&!a.transferred||o)){let t=await a.flight,n=o??t.handoffId;return{status:`joined`,message:await _e(i,n,a.leaseStore,e.env??process.env,a.cancelling?`cancellation settlement is pending`:a.claimed&&!a.transferred?`the Gateway still holds an untransferred handoff claim`:`helper exit or settlement has not been confirmed`),command:t.command,logPath:t.logPath,...t.pid?{pid:t.pid}:{},...n?{handoffId:n}:{}}}if(e.foregroundOrigin&&r())throw new n;let s={handoffId:e.handoffId??X(),...e.runId?{updateRunId:e.runId}:{},operatorRestartWarning:t,recoveryTimeoutMs:e.recoveryTimeoutMs??e.timeoutMs??18e5,parentExitTimeoutMs:Math.min(2147483647,Math.max(0,e.restartDrainTimeoutMs)+lt),...e.beforePark?{beforePark:e.beforePark}:{},...e.requesterAuthority?{requesterAuthority:e.requesterAuthority}:{},...e.foregroundOrigin?{foregroundOrigin:{...e.foregroundOrigin}}:{},...a?.leaseDatabaseIdentity?{leaseDatabaseIdentity:a.leaseDatabaseIdentity}:{}};q.set(i,s);let c=s.requesterAuthority?.signal;if(c){let cancelRevokedRequester=()=>{s.flight?.then(async()=>{!s.parkAdmitted&&q.get(i)===s&&await cancelManagedServiceUpdateHandoff({kind:`managed-update-handoff`,handoffId:s.handoffId,installRoot:i})},()=>{})};c.addEventListener(`abort`,cancelRevokedRequester,{once:!0}),s.releaseRequesterObserver=()=>c.removeEventListener(`abort`,cancelRevokedRequester)}let l=Promise.resolve().then(async()=>(await a?.leaseStore?.close(),spawnManagedServiceUpdateHandoff({...e,handoffId:s.handoffId,meta:{...e.meta,handoffId:e.meta.handoffId??s.handoffId}},i,s)));s.flight=l;try{return await l}catch(e){throw s.releaseRequesterObserver?.(),q.get(i)===s&&q.delete(i),s.closeForStop||await s.leaseStore?.close(),e}}async function assertForegroundUpdateOrigin(e,t,n=process.env){let matchesOwner=async()=>{let r=await m({env:n});return G(e,n)?t?r===void 0:r?.mode===`foreground`&&r.state===`live`&&r.owner===e.owner&&r.pid===e.pid&&r.host===e.host&&r.startedAt===e.startedAt&&r.port===e.port:!1};if(!await matchesOwner())throw Error(`Foreground Gateway owner or paths changed`);let r=await C({env:n,requireInspection:!0});if(t?r!==void 0:r?.pid!==e.pid||r.startTime!==e.startedAt||r.port!==e.port)throw Error(`Foreground Gateway locks do not match its handoff phase`);if(t&&await x(e.port)!==`free`)throw Error(`Foreground Gateway port is not verified free`);if(!await matchesOwner())throw Error(`Foreground Gateway owner or paths changed during inspection`)}async function exchangeForegroundUpdateHandoff(e,t){let n=e.env??process.env,r=await A(n);if(r?.completionOwner!==`gateway-restart`||!r.foregroundOrigin||!G(r.foregroundOrigin,n)||!process.connected||!process.send||!await Xe(e))return!1;let i=await K(T(e.root)),a=X(),o=await new Promise(e=>{let finish=t=>{clearTimeout(n),process.off(`message`,onMessage).off(`disconnect`,onDisconnect),e(t)},onDisconnect=()=>finish(!1),onMessage=e=>{typeof e==`object`&&e&&`requestId`in e&&e.requestId===a&&finish(`type`in e&&e.type===t&&`version`in e&&e.version===2&&`ok`in e&&e.ok===!0)},n=setTimeout(()=>finish(!1),t===`foreground-park`?18e5:3e4);process.on(`message`,onMessage).once(`disconnect`,onDisconnect),process.send({type:t,version:2,requestId:a},e=>{e&&finish(!1)})}),s=await K(T(e.root));return o&&s?.payload===i?.payload&&G(r.foregroundOrigin,n)&&await Xe(e)}async function isCurrentForegroundUpdateHandoffProcess(e){return exchangeForegroundUpdateHandoff(e,`foreground-inspect`)}async function parkForegroundUpdateHandoff(e){if(!await exchangeForegroundUpdateHandoff({root:e.root,runId:e.run.runId,env:e.run.env},`foreground-park`))throw Error(`Foreground update helper could not verify Gateway closure`);e.run.gatewayRestartRequired=!0}async function transferManagedServiceUpdateHandoff(e){let t=q.get(T(e.installRoot)),n=t?.launcher;return t?.foregroundOrigin&&r()||!t||!n?.stdin||!n.stdout||!await Qe(e)||q.get(T(e.installRoot))!==t?!1:(t.requesterAuthority?.signal?.throwIfAborted(),t.transferred=!0,await et(e,`transfer`)===`transferred`?(n.unref(),Je(n.stdin),Je(n.stdout),n.channel?.unref?.(),!0):(t.transferred=!1,!1))}async function cancelManagedServiceUpdateHandoff(e){let t=T(e.installRoot),n=q.get(t);if(e.kind!==`managed-update-handoff`||n?.handoffId!==e.handoffId||!n.leaseStore||n.cancelling)return!1;n.cancelling=!0;try{let r=await K(t);if(r?.action.kind===`triage`&&(r.owner!==n.handoffId||JSON.stringify(r.helper)!==JSON.stringify(n.helper?.helper)||JSON.stringify({...r.action,phase:`reserved`})!==JSON.stringify(n.helper?.action)||!await n.leaseStore.stopNative(r)))return!1;let i=n.launcher;if(i&&!n.exited&&i.exitCode===null&&i.signalCode===null){let t=new Promise(e=>{i.once(`exit`,()=>e())}),r=await et(e,`cancel`);if(r===`restore-after-exit`)return`restart-after-exit`;if(r!==`cancelled`&&!n.exited&&!i.stdin.destroyed)return!1;await t}return await K(t,n)!==null||q.get(t)!==n?!1:(q.delete(t),n.closeForStop||await n.leaseStore.close(),`restored-in-process`)}catch{return!1}finally{n.cancelling=!1,n.parkAdmitted&&n.closeForStop?.()}}var lt,Z,Q,$,ut=e((()=>{P(),v(),i(),t(),a(),f(),S(),h(),re(),p(),g(),b(),l(),c(),j(),D(),w(),E(),_(),ye(),B(),He(),Ze(),H(),I(),V(),z(),W(),ze(),Be(),be(),Pe(),Ee(),rt(),Se(),De(),at(),N(),k(),M(),O(),Me(),lt=3e4,Z=`OPENCLAW_UPDATE_HANDOFF_READY
`,Q=`HANDOFF_BUSY `,$=String.raw`
const { spawn, spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

${ke}

const { formatErrorMessage, parseLaunchctlJob, classifyUpdateOutcome, OPENCLAW_STATE_SCHEMA_SQL, assertOpenClawStateWriteAllowed, prepareManagedHandoffLeaseStore, readStagedWindowsProcessBirth, extractSqliteTableSchema, inspectManagedHandoffSentinelRowSync, recordManagedHandoffSentinelOutcomeRowSync, resolveImmutableSqliteFileUri, resolveUpdateRestartNoticeMeta, shouldPublishUpdateRestartNotice, procCgroupMembershipMatches, prepareManagedHandoffLedger, packageActivationIdentity, resolveUpdateInstallRoot, recoverInterruptedManagedUpdate, readManagedHandoffGatewayStop, findUpdateGatewayStop } =
  require("./runtime/${je}");
if (!params.updateLeaseDatabaseIdentity) {
  throw new Error("Managed handoff requires its prepared lease database identity");
}
let leaseStore;
let isPidAlive, parseSystemdProperties, validTriageFailure;
const runWarnings = new Map();
if (params.operatorRestartWarning) runWarnings.set("warning:managed-service-reconciliation", params.operatorRestartWarning);
function recordRunWarnings(ledger) {
  if (!params.runId) return;
  for (const [step, detail] of runWarnings) {
    try {
      ledger.recordUpdateRunStep(params.runId, { step, status: "completed", detail, endedAtMs: Date.now() });
      runWarnings.delete(step);
    } catch { /* The candidate runtime records warnings after state migration. */ }
  }
}
let managedUpdateLease = null;
let triageRequesterAuthority;
function assertTriageRequester() {
  if (triageRequesterAuthority && !triageRequesterAuthority.isCurrent())
    throw new Error("requester-revoked");
}
let activeCommand;
let finalExitCode = 0;
let updateCancelled = false;
let terminationRequested = false;
let wakeTermination;
let transferred = false;
let updateRequesterIdentity;
let activationRejected;
${R}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function cleanupSensitiveFiles() {
  for (const filePath of params.sensitivePaths || []) {
    try {
      fs.rmSync(filePath, { force: true });
    } catch {
      // Best effort only.
    }
  }
}


${Fe}
${we}

${L}

${ve}

process.on("SIGTERM", () => {
  if (terminationRequested) return;
  terminationRequested = true;
  appendLog("managed handoff termination requested; waiting for owned command settlement");
  if (params.action === "triage") {
    if (managedUpdateLease) leaseStore.settle(managedUpdateLease, "closing");
    appendLog("automatic triage cancelled by termination signal; no Gateway restoration");
    stopTriageScope();
  } else if (activeCommand && activeCommand.exitCode === null && activeCommand.signalCode === null) {
    // The updater owns rollback and accepted writes. Signal only its direct process,
    // then join its result before releasing the lease or deciding native recovery.
    activeCommand.kill("SIGTERM");
  }
  finishBeforeParkNotice?.("disconnected");
  wakeTermination?.();
});

function isLaunchdNotLoaded(result) {
  return /no such process|could not find service|not found/i.test(result.stderr || result.stdout);
}

let parkedServiceGeneration = null;
let parkedServiceInvocation = null;
let parkedServiceFragment = null;
let restorationArmed = false;
let updaterStarted = false;
let originalInstallationIdentity;
let pendingServiceStop;
let finishBeforeParkNotice;

function isParkedSystemdGeneration(current, allowCleared = false) {
  return (current?.ExecMainStartTimestampMonotonic === parkedServiceGeneration &&
    current?.InvocationID === parkedServiceInvocation) ||
    (allowCleared && current?.ExecMainStartTimestampMonotonic === "0" && !current?.InvocationID);
}

function recordServiceStop() {
  serviceStoppedAtMs ??= Date.now();
  // Both native stop observations retain the updater phase; they do not own activation.
  pendingServiceStop?.then((stopped) => {
    runLedger?.recordUpdateRunStep(params.runId, {
      step: "service-stop", status: stopped.code === 0 || (params.serviceRecovery?.kind === "launchd" && isLaunchdNotLoaded(stopped)) ? "completed" : "failed", endedAtMs: Date.now(),
    });
  }).catch((error) => appendLog("could not record service stop completion: " + String(error)));
  try {
    const metaFile = JSON.parse(fs.readFileSync(params.metaPath, "utf-8"));
    metaFile.meta.serviceStoppedAtMs ??= serviceStoppedAtMs;
    fs.writeFileSync(params.metaPath, JSON.stringify(metaFile), { mode: 0o600 });
    runLedger?.recordUpdateRunStep(params.runId, {
      step: "service-stop", status: "in_progress", startedAtMs: metaFile.meta.serviceStoppedAtMs,
    });
  } catch (error) {
    appendLog("could not record service stop time: " + String(error));
  }
}

function assertGatewayParkOwner() {
  if (terminationRequested || updateCancelled || (params.foregroundOrigin && activationRejected) || !ownsManagedUpdateLease() ||
    !parentIdentityCurrent()) {
    throw new Error("managed update activation no longer owns the serving gateway");
  }
}

async function parkGatewayService() {
  if (params.operatorRestartWarning) throw new Error(params.operatorRestartWarning);
  const recovery = params.serviceRecovery;
  if (!recovery) return;
  assertGatewayParkOwner();
  if (recovery.kind === "schtasks") {
    await prepareTransferredGateway();
    assertGatewayParkOwner();
    pendingServiceStop = runServiceCommand("schtasks.exe", ["/End", "/TN", recovery.taskName], () => {
      restorationArmed = true;
      recordServiceStop();
    }, params.parentExitDeadlineAt, params.parentExitTimeoutMs);
    if ((await pendingServiceStop).code !== 0) throw new Error("scheduled task stop failed");
    return;
  }
  const systemd = recovery.kind === "systemd";
  let target;
  if (systemd) {
    const current = await inspectSystemdService(recovery.unit, params.parentExitDeadlineAt);
    if (
      !current ||
      current.Id !== recovery.unit ||
      current.LoadState !== "loaded" ||
      current.ActiveState !== "active" ||
      current.MainPID !== String(params.parentPid) ||
      !/^[1-9]\d*$/.test(current.ExecMainStartTimestampMonotonic || "") ||
      !/^[a-f0-9]{32}$/i.test(current.InvocationID || "")) {
      throw new Error("systemd service does not match the exact active gateway parent");
    }
    assertGatewayParkOwner();
    parkedServiceGeneration = current.ExecMainStartTimestampMonotonic;
    parkedServiceInvocation = current.InvocationID;
    parkedServiceFragment = current.FragmentPath;
  } else {
    if (recovery.kind !== "launchd") throw new Error("unsupported managed update supervisor");
    target = "gui/" + recovery.uid + "/" + recovery.label;
    const inspection = await runServiceCommand("launchctl", ["print", target], undefined, params.parentExitDeadlineAt);
    if (inspection.code !== 0 || parseLaunchctlJob(inspection.stdout, target).runtime.pid !== params.parentPid) {
      throw new Error("launchd service does not match the exact active gateway parent");
    }
    assertGatewayParkOwner();
  }
  await prepareTransferredGateway();
  assertGatewayParkOwner();
  if (!systemd) {
    restorationArmed = true;
    const disabled = await runServiceCommand("launchctl", ["disable", target], undefined, params.parentExitDeadlineAt);
    if (disabled.code !== 0) throw new Error("launchctl disable failed: " + disabled.stderr);
    assertGatewayParkOwner();
  }
  // Accepted spawn acknowledges parking; the exact stop stays open through parent exit.
  await new Promise((resolve, reject) => {
    pendingServiceStop = runServiceCommand(
      systemd ? "systemctl" : "launchctl",
      systemd ? ["--user", "stop", recovery.unit] : ["bootout", target],
      () => {
        if (systemd) restorationArmed = true;
        recordServiceStop();
        resolve();
      },
      params.parentExitDeadlineAt,
      systemd ? params.parentExitTimeoutMs : undefined,
    );
    pendingServiceStop.then((result) => {
      if (systemd ? !restorationArmed : result.code !== 0 && !isLaunchdNotLoaded(result)) {
        reject(new Error((systemd ? "systemd stop" : "launchctl bootout") + " failed: " + result.stderr));
      }
    });
  });
}

${Te}
async function finishGatewayServicePark() {
  const stopped = pendingServiceStop ? await pendingServiceStop : null;
  if (stopped && stopped.code !== 0 && params.serviceRecovery?.kind === "launchd" &&
    !isLaunchdNotLoaded(stopped)) {
    throw new Error("launchctl bootout failed: " + stopped.stderr);
  }
  if (params.serviceRecovery?.kind === "systemd") {
    if (!stopped || stopped.code !== 0 || Date.now() >= params.parentExitDeadlineAt) {
      throw new Error("systemd stop failed or exceeded the parent-exit deadline");
    }
    const unit = params.serviceRecovery.unit;
    for (;;) {
      const current = await inspectSystemdService(unit, params.parentExitDeadlineAt);
      if (!current || current.Id !== unit || current.LoadState !== "loaded" ||
        Date.now() >= params.parentExitDeadlineAt) {
        throw new Error("systemd service remained active or changed execution generation");
      }
      // KillMode=mixed may settle a non-zero Gateway exit as failed. Both settled
      // states accept the parked generation or its collected inactive metadata.
      const settled = current.ActiveState === "inactive" || current.ActiveState === "failed";
      if ((!settled && current.ActiveState !== "deactivating") || current.MainPID !== "0" ||
        !isParkedSystemdGeneration(current, settled)) {
        throw new Error("systemd service remained active or changed execution generation");
      }
      if (settled) break;
      // The exact stop job has completed; systemd may publish inactive a moment later.
      await sleep(Math.min(25, Math.max(0, params.parentExitDeadlineAt - Date.now())));
    }
  }
  if (params.serviceRecovery?.kind === "launchd") {
    const target = "gui/" + params.serviceRecovery.uid + "/" + params.serviceRecovery.label;
    const deadline = params.parentExitDeadlineAt;
    for (;;) {
      const result = await runServiceCommand("launchctl", ["print", target], undefined, deadline);
      if (result.code !== 0) {
        if (!isLaunchdNotLoaded(result)) throw new Error("launchctl print failed: " + result.stderr);
        break;
      }
      if (Date.now() >= deadline) throw new Error("launchd service remained loaded after parent exit");
      await sleep(Math.min(500, Math.max(0, deadline - Date.now())));
    }
  }
  runLedger?.recordUpdateRunVerification(params.runId, { serviceRunning: false });
}

let transferPrepared = false;
let foregroundClosed = false;
let foregroundParked = false;
let foregroundParkFlight;
let foregroundRespawn = false;
async function assertForegroundOrigin(closed = false) {
  assertGatewayParkOwner();
  // Parking precedes the updater, so the installed runtime still owns origin checks.
  const { assertForegroundUpdateOrigin } = await import(pathToFileURL(params.recoveryModulePath).href);
  await assertForegroundUpdateOrigin(params.foregroundOrigin, closed);
  assertGatewayParkOwner();
}
async function parkForegroundGateway() {
  await waitForTransferredRestartDelay();
  await assertForegroundOrigin();
  await prepareTransferredGateway();
  const deadline = Date.now() + params.parentExitTimeoutMs;
  while (!foregroundClosed) {
    assertGatewayParkOwner();
    if (Date.now() >= deadline) throw new Error("foreground Gateway did not close before activation deadline");
    await sleep(Math.min(25, Math.max(0, deadline - Date.now())));
  }
  await assertForegroundOrigin(true);
  await assertUpdateRequester();
  foregroundParked = true;
}
async function waitForTransferredRestartDelay() {
  const delayedUntil = Date.now() + params.restartDelayMs;
  while (Date.now() < delayedUntil) {
    if (terminationRequested || updateCancelled || !ownsManagedUpdateLease()) throw new Error("managed update activation cancelled");
    await sleep(Math.min(250, Math.max(0, delayedUntil - Date.now())));
  }
}

function assertPreparedProfileRequester() {
  if (!updateRequesterIdentity?.isCurrentIdentity())
    throw Object.assign(new Error("owner_required: original update requester is no longer authorized"), { code: "owner_required" });
}

async function assertUpdateRequester() {
  if (!params.requester) return;
  if (requiresRequesterAcknowledgement) {
    if (!transferred || updateCancelled || !ownsManagedUpdateLease())
      throw new Error("Profile requester requires its current transferred update owner");
    if (!updateRequesterIdentity) {
      const { prepareManagedUpdateRequesterIdentity } = await import(pathToFileURL(params.recoveryModulePath).href);
      if (!transferred || updateCancelled || !ownsManagedUpdateLease())
        throw new Error("Profile update owner changed during requester preparation");
      updateRequesterIdentity = await prepareManagedUpdateRequesterIdentity(params.requester);
    }
    if (updateCancelled || !ownsManagedUpdateLease()) throw new Error("Profile update owner changed");
    assertPreparedProfileRequester();
    return;
  }
  const { isManagedUpdateRequesterOwner } = await import(pathToFileURL(params.recoveryModulePath).href);
  if (!(await isManagedUpdateRequesterOwner(params.requester)))
    throw Object.assign(new Error("owner_required: chat requester is no longer a configured command owner"), { code: "owner_required" });
}

async function prepareTransferredGateway() {
  if (transferPrepared) return;
  await assertUpdateRequester();
  assertGatewayParkOwner();
  if (requiresRequesterAcknowledgement && (!params.beforePark || process.stdin.destroyed || process.stdin.readableEnded))
    throw Object.assign(new Error("owner_required: original Gateway park acknowledgement is unavailable"), { code: "owner_required" });
  // The existing pipe joins the final notice and original grant check before
  // native stop. Profile admission requires an affirmative reply within this bound.
  if (params.beforePark && !process.stdin.destroyed) {
    const notice = await new Promise((resolve) => {
      const finish = (outcome) => { clearTimeout(timer); finishBeforeParkNotice = undefined; resolve(outcome); };
      const timer = setTimeout(() => {
        appendLog("pre-park notice timed out after 10 seconds");
        finish("timeout");
      }, 10_000);
      finishBeforeParkNotice = finish;
      fs.writeSync(1, ${JSON.stringify(Ye)});
    });
    if (requiresRequesterAcknowledgement && notice !== "noticed")
      throw Object.assign(new Error("owner_required: original Gateway did not authorize parking"), { code: "owner_required" });
  }
  if (requiresRequesterAcknowledgement) {
    assertPreparedProfileRequester();
    assertGatewayParkOwner();
    const receipt = ${JSON.stringify(qe)};
    if (fs.writeSync(1, receipt) !== Buffer.byteLength(receipt))
      throw new Error("Managed update park acceptance receipt was incomplete");
  } else {
    await assertUpdateRequester();
    assertGatewayParkOwner();
  }
  transferPrepared = true;
}

${Le}

function killOwnedCommand(child) {
  if (process.platform === "win32") {
    spawnSync("taskkill.exe", ["/PID", String(child.pid), "/T", "/F"], {
      env: params.serviceManagerEnv, stdio: "ignore", windowsHide: true, timeout: 5000,
    });
  } else {
    try { process.kill(-child.pid, "SIGKILL"); } catch {}
  }
  try { child.kill("SIGKILL"); } catch {}
}


${Ge}

async function collectUpdateFailureTriage() {
  try {
    if (!triageFailure || !ownsManagedUpdateLease()) return;
    // Diagnostic reads share this boundary so they cannot bypass terminal cleanup.
    await captureManagedUpdateResult();
    appendLog("If triage is unavailable, run " + params.triageRecoveryCommand + " on the Gateway host.");
    if (terminalRuntimePath === stagedRuntimePath() || !fs.existsSync(terminalRuntimePath)) {
      appendLog("Installed runtime remains unavailable or unverified; run openclaw update repair before triage.");
      return;
    }
    // The helper and outer updater start from the same installation. Preserve
    // its complete export; absent exports have only the helper's observed failure.
    const recordedFailure = fs.existsSync(params.triageContextPath);
    if (recordedFailure) {
      appendLog("Saved update failure: " + params.triageContextPath);
      appendLog("Reuse this diagnostic context on the Gateway host: " + params.triageContextCommand);
    }
    const failure = recordedFailure
      ? JSON.parse(fs.readFileSync(params.triageContextPath, "utf8"))
      : { error: "Managed update failed: " + (triageFailure.payload?.stats?.reason || triageFailure.reason) };
    const recovery = typeof triageFailure.restored === "boolean"
      ? "Service recovery " + (triageFailure.restored ? "succeeded." : "failed.")
      : "Service recovery outcome was not recorded; inspect the handoff log before restarting.";
    failure.error = [failure.error, recovery, triageFailure.recoveryReason].filter(Boolean).join("\n");
    // Keep the canonical export intact even when installed triage cannot start.
    // Only this private annotated input is removed with the helper's other files.
    fs.writeFileSync(params.triageInputPath, JSON.stringify(failure), { mode: 0o600, flag: "wx" });
    appendLog("starting diagnostic-only update triage after service recovery settled");
    const exit = await runOwnedUpdateCommand(
      "diagnostic",
      [...params.triageCommandArgv, "--update-result", params.triageInputPath],
      Math.min(params.recoveryTimeoutMs, 60_000),
    );
    appendLog(!exit.signal && exit.code === 0
      ? "update triage completed; diagnostic report is above"
      : "update triage could not complete; " + params.triageHint);
  } catch (error) {
    appendLog("update triage could not complete: " + String(error) + "; " + params.triageHint);
  }
}


(async () => {
  leaseStore = await prepareManagedHandoffLeaseStore({
    databasePath: params.updateLeaseDatabasePath,
    serviceManagerEnv: params.serviceManagerEnv,
    readBirth: process.platform === "win32" ? readStagedWindowsProcessBirth : undefined,
    existingIdentity: params.updateLeaseDatabaseIdentity,
    onProcessIdentityWarning: (pid, message) => {
      appendLog(message);
      runWarnings.set("warning:process-start-identity:" + pid, message);
      if (runLedger && !updaterStarted) recordRunWarnings(runLedger);
    },
  }, { warn: (message, metadata) => appendLog(message + " " + JSON.stringify(metadata)) });
  ({ isPidAlive, properties: parseSystemdProperties, validFailure: validTriageFailure } = leaseStore);
  if (
    !params.triageTransition &&
    (!Number.isInteger(params.parentPid) ||
      params.parentPid <= 0 ||
      typeof params.parentStartIdentity !== "string" ||
      !params.parentStartIdentity)
  ) {
    throw new Error("managed update parent process identity is unavailable");
  }
  if (!params.triageTransition) verifiedParentIsLive();
  if (
    !["update", "triage"].includes(params.action) ||
    !Number.isFinite(params.parentExitTimeoutMs) ||
    params.parentExitTimeoutMs < 0 ||
    !Number.isFinite(params.parentExitDeadlineAt)
  ) {
    throw new Error("managed update parent exit deadline is unavailable");
  }
  const lease = acquireManagedUpdateLease();
  if (!lease.acquired) {
    appendLog("managed update handoff joined active owner=" + (lease.owner || "unknown"));
    cleanupSensitiveFiles();
    fs.writeSync(1, ${JSON.stringify(Q)} + (lease.owner || "") + "\n");
    await sleep(25);
    return;
  }
  let outcome = params.triageTransition ? "triage" : undefined;
  let wake;
  wakeTermination = () => wake?.();
  let controlDeadlinePending = true;
  const controlDeadlineAt = performance.now() + params.parentExitTimeoutMs;
  try {
    if (params.action === "update" && params.runId) {
      // Refuse before ownership transfer when the installation it would update is incomplete.
      if (!fs.existsSync(params.recoveryModulePath)) throw new Error("installed runtime is unavailable: " + params.recoveryModulePath);
      // Bookkeeping, including lazy fs-safe loads, must survive a missing install.
      // Terminal writes prefer the fresh candidate after any schema migration.
      runLedger = await prepareManagedHandoffLedger(ownsManagedUpdateLease);
      // A release link is read through: the release it names is the installed runtime.
      originalInstallationIdentity = packageActivationIdentity(fs.realpathSync(params.updateLeaseKey), true);
      for (const name of ["adoptUpdateRun", "finishUpdateRun", "getUpdateRun", "recordUpdateRunStep", "recordUpdateRunVerification"]) {
        if (typeof runLedger[name] !== "function") throw new Error("managed update ledger writer is unavailable");
      }
      if (!ownsManagedUpdateLease()) throw new Error("managed update lease no longer owns the helper");
      // Retain prior drivers while recording this helper's independent lifetime.
      // Windows launcher attribution is not a ledger birth identity.
      const managedHandoffParent = /^\d+$/.test(params.parentStartIdentity)
        ? { pid: params.parentPid, startIdentity: params.parentStartIdentity, host: require("node:os").hostname() }
        : undefined;
      if (!managedHandoffParent) runWarnings.set("warning:managed-handoff-parent-identity",
        "Parent has launcher attribution only; automatic orphan recovery is unavailable.");
      runLedger.adoptUpdateRun(params.runId, {
        managedHandoffParent,
      });
      recordRunWarnings(runLedger);
      if (params.foregroundOrigin) await assertForegroundOrigin();
    }
    if (params.action === "triage") {
      await admitTriageScope();
      if (params.requester) {
        const { createManagedUpdateRequesterAuthority } = await import(pathToFileURL(path.join(params.updateLeaseKey, "dist", "cli", "daemon-cli.js")).href);
        triageRequesterAuthority = await createManagedUpdateRequesterAuthority(params.requester);
        assertTriageRequester();
      }
    }
    if (terminationRequested) return;
    if (!params.triageTransition) fs.writeSync(1, ${JSON.stringify(Z)});
    const commands = [];
    let input = "";
    let disconnected = false;
    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (chunk) => {
      if (terminationRequested) return;
      input += chunk;
      if (input.length > 64) return process.stdin.destroy();
      let newline;
      while ((newline = input.indexOf("\n")) >= 0) {
        if (commands.length >= 4) return process.stdin.destroy();
        const command = input.slice(0, newline);
        input = input.slice(newline + 1);
        if (transferred && (command === "noticed" || command === "notice-failed")) {
          if (command === "notice-failed") {
            appendLog("pre-park notice failed");
            if (params.foregroundOrigin || requiresRequesterAcknowledgement) activationRejected ??= "managed-service-handoff-helper-failed";
          }
          finishBeforeParkNotice?.(command);
        } else if (transferred && params.foregroundOrigin && command === "closed") {
          if (!foregroundParkFlight || !parentIdentityCurrent() || !ownsManagedUpdateLease())
            return process.stdin.destroy();
          foregroundClosed = true;
        } else if (command === "cancel" && transferred) {
          // Cancellation can discard staging before park admission. After admission,
          // only the orchestrator may decide whether the installed tree can restart.
          if (!restorationArmed && !foregroundClosed && !(requiresRequesterAcknowledgement && transferPrepared) &&
              !(params.operatorRestartWarning && updaterStarted)) {
            updateCancelled = true;
            if (activeCommand) killOwnedCommand(activeCommand);
            reply("cancelled");
          } else reply("cancel-unavailable");
        } else commands.push(command);
      }
      wake?.();
    });
    const onDisconnect = () => { disconnected = true; finishBeforeParkNotice?.("disconnected"); wake?.(); };
    process.stdin.once("end", onDisconnect).once("close", onDisconnect);
    const reply = (line) => fs.writeSync(1, line + "\n");
    let parked = false;
    while (outcome !== "triage" && isPidAlive(params.parentPid)) {
      if (terminationRequested) { outcome = "restore"; break; }
      if (!ownsManagedUpdateLease())
        throw new Error("managed update lease no longer owns the helper");
      if (!verifiedParentIsLive()) {
        await new Promise((resolve) => setImmediate(resolve));
        if (!commands.length) break;
      }
      if (controlDeadlinePending && performance.now() >= controlDeadlineAt) {
        controlDeadlinePending = false;
        if (outcome !== "update" && outcome !== "triage") outcome = "restore";
        if (params.action === "triage") throw new Error("automatic triage admission expired");
        if (!parked) {
          await recordManagedUpdateOutcome("managed-service-handoff-cancelled");
          return;
        }
        if (
          ownsManagedUpdateLease() &&
          parentIdentityCurrent()
        ) {
          try {
            process.kill(params.parentPid, "SIGKILL");
          } catch {}
        }
      }
      const command = commands.shift();
      if (command === "transfer" && params.action === "update" && !parked && !transferred) {
        transferred = true;
        appendLog("managed update ownership transferred; validating while the gateway serves");
        reply("transferred");
        outcome = "update";
        break;
      } else if (command === "commit" && params.action === "triage") {
        await inspectTriageScope();
        if (!ownsManagedUpdateLease()) throw new Error("automatic triage admission lost its lease");
        outcome = "triage";
        reply("committed");
        break;
      } else if (command === "park" && params.action !== "triage") {

        try {
          if (!parked) await parkGatewayService();
          parked = true;
          reply("parked");
        } catch (error) {
          appendLog("managed service parking failed: " + String(error));
          if (restorationArmed) {
            outcome = "restore";
            reply("restore-after-exit");
          } else {
            await recordManagedUpdateOutcome("managed-service-handoff-cancelled");
            reply("cancelled");
            return;
          }
        }
      } else if (command === "commit" && parked) {
        const restoring = outcome === "restore" || Date.now() >= params.parentExitDeadlineAt;
        outcome = restoring ? "restore" : "update";
        reply(restoring ? "restore-after-exit" : "committed");
      } else if (command === "cancel" || (disconnected && outcome !== "update")) {
        if (!restorationArmed) {
          if (params.action === "update")
            await recordManagedUpdateOutcome("managed-service-handoff-cancelled");
          if (command) reply("cancelled");
          return;
        }
        outcome = "restore";
        if (command) reply("restore-after-exit");
      } else if (command === "restore-commit" && outcome === "restore") {
        reply("committed");
      } else if (command) {
        throw new Error("invalid managed update control command");
      }
      await Promise.race([
        sleep(25),
        new Promise((resolve) => {
          wake = resolve;
        }),
      ]);
    }
    if (outcome !== "update" && outcome !== "triage") {
      if (restorationArmed) await restoreGatewayService("managed-service-handoff-cancelled");
      else if (params.action === "update")
        await recordManagedUpdateOutcome("managed-service-handoff-cancelled");
      return;
    }
    if (restorationArmed) await finishGatewayServicePark();

    if (params.action === "update") await assertUpdateRequester();
    if (terminationRequested || updateCancelled) {
      if (restorationArmed) await restoreGatewayService("managed-service-handoff-cancelled");
      else await recordManagedUpdateOutcome("managed-service-handoff-cancelled");
      return;
    }
    appendLog("starting managed update command: " + params.commandLabel);
    // Update inputs retain shell-relative paths; recovery keeps the durable helper cwd.
    const exit = await runOwnedUpdateCommand(params.action, params.commandArgv, undefined, params.action === "update" ? params.invocationCwd : params.cwd);
    if (params.action === "triage") {
      if (exit.signal || exit.code !== 0) finalExitCode = exit.code || 1;
      return;
    }
    if (updateCancelled || activationRejected) {
      const reason = updateCancelled ? "managed-service-handoff-cancelled" : activationRejected;
      // No parked acknowledgement authorized a swap. Recovery waits for any
      // dispatched stop, even when cancellation overlaps the parent's drain.
      if (restorationArmed) {
        if (!(await restoreGatewayService(reason))) finalExitCode = 1;
      } else await recordManagedUpdateOutcome(reason);
      if (!updateCancelled) finalExitCode = 1;
      return;
    }
    const { updaterOutput, outputOverflow } = exit;
    // Only this invocation's direct child result carries the producer decision.
    // Success may change install roots; only recovery requires the original root.
    // Sentinels and diagnostic exports never authorize activation.
    const result = outputOverflow ? null : parseManagedUpdateResult(updaterOutput);
    if (shouldRecoverInterruptedUpdater(exit.signal, result)) {
      await recoverInterruptedUpdater();
      return;
    }
    if (!exit.signal && ownsManagedUpdateLease() && result?.status === "skipped" &&
      result.reason === "update-ledger-busy" && result.root === undefined && result.runId === undefined &&
      ((result.mode === "unknown" && exit.code === 0) || (result.mode === "finalize" && exit.code === 1))) {
      // Admission never acquired an install/run result. Preserve its deferral without
      // turning the missing root into either recovery or successor authority.
      runOutcome = { status: "skipped", reason: result.reason };
      finalExitCode = exit.code;
      return;
    }
    let resultRoot;
    // The lease key of a release link is the link itself, which outlives a switch.
    try { fs.realpathSync(result?.root); resultRoot = resolveUpdateInstallRoot(result.root); } catch {}
    if (result?.status === "ok" && resultRoot && resultRoot !== params.updateLeaseKey) {
      terminalRuntimePath = path.join(resultRoot, "dist", "cli", "daemon-cli.js");
    }
    const reportedFailure = classifyUpdateOutcome(result ?? {}) === "failed";
    if (!exit.signal && exit.code === 0 && resultRoot && result?.status === "ok") {
      runOutcome = { status: "succeeded", after: result.after };
    } else if (resultRoot && ["error", "skipped"].includes(result?.status)) {
      runOutcome = { status: result.status === "skipped" && !exit.signal && exit.code === 0 ? "skipped" : "failed", reason: result.reason, after: result.after };
    }
    if (reportedFailure) triageFailure ??= { reason: result?.reason || "managed-service-handoff-failed" };
    const childStatus = !exit.signal && resultRoot === params.updateLeaseKey && ["error", "skipped"].includes(result?.status) ? result.status : undefined;
    if (childStatus) closedUpdateResult = result;
    const recovery = childStatus ? result.recovery : null;
    if (triageFailure && recovery?.service) triageFailure.restored = recovery.service === "healthy";
    const safe = !exit.signal && recovery?.serviceRestartSafe === true &&
      typeof recovery.version === "string" && recovery.version.trim() &&
      (recovery.buildId === undefined ? result.mode !== "git" :
        typeof recovery.buildId === "string" && recovery.buildId.trim() && recovery.buildId.length <= 96) &&
      ownsManagedUpdateLease();
    if (params.foregroundOrigin) {
      const succeeded = !exit.signal && exit.code === 0 && resultRoot && result?.status === "ok";
      // The updater's pending readiness result permits a fresh process without
      // turning unverified startup into a successful update.
      const readinessPending = !exit.signal && exit.code === 0 && resultRoot === params.updateLeaseKey &&
        result?.status === "skipped" && result.reason === "gateway-readiness-unverified" &&
        result.recovery?.serviceRestartSafe !== false;
      foregroundRespawn = foregroundParked && ownsManagedUpdateLease() && parentIdentityCurrent() &&
        (succeeded || readinessPending || (safe && recovery.service !== "failed" &&
          exit.code !== ${79}));
      if (!runOutcome || (foregroundParked && succeeded && !foregroundRespawn))
        runOutcome = { status: "failed", reason: "managed-service-handoff-failed" };
      if (runOutcome.status !== "succeeded")
        finalExitCode = exit.code || (runOutcome.status === "skipped" && !reportedFailure && !exit.signal ? 0 : 1);
      return;
    }
    const recoveryRun = safe && recovery.packageRollbackVerified === true && runLedger?.getUpdateRun(params.runId);
    // The rollback owner restores the generation and grants restart authority. The
    // same-run receipt corroborates it; exit 79 alone never permits a recovery start.
    const previousGeneration = restorationArmed && recoveryRun?.status === "running" &&
      recoveryRun.runId === params.runId && recoveryRun.before.version === recovery.version &&
      recoveryRun.after.version === recovery.version && result.before?.version === recovery.version &&
      result.after?.version === recovery.version && (!recovery.buildId ||
        [recoveryRun.before, recoveryRun.after, result.before, result.after].every((version) => version.buildId === recovery.buildId)) && recoveryRun.steps.some((step) =>
        step.step === "previous generation restoration" && step.status === "completed");
    if (exit.code === ${79} && !previousGeneration) {
      appendLog(recovery?.dataAtRisk ? "gateway left stopped: data at risk (" + recovery.dataAtRisk + ") recorded and not yet verified; run openclaw update repair to verify the state and restart the gateway" : "managed update recovery failed (" + (recovery?.reason || result?.reason || "unverified recovery") + "); run openclaw update repair and openclaw gateway status --deep");
      await recordManagedUpdateOutcome("managed-service-handoff-unsafe-recovery");
      finalExitCode = exit.code;
    } else if (!resultRoot || result?.status !== "ok" ||
      exit.signal || exit.code !== 0) {
      let restored = !restorationArmed || (safe && recovery.service === "healthy");
      if (restorationArmed && safe && recovery.service === undefined) {
        restored = await restoreGatewayService(previousGeneration ? result.reason : "managed-service-handoff-failed", recovery, childStatus, previousGeneration);
      } else {
        appendLog("managed update recovery not attempted: " +
          (recovery?.serviceRestartSafe === false ? "updater explicitly rejected activation" :
            recovery?.service === "healthy" ? "updater already verified recovery" :
              recovery?.service === "failed" ? "updater recovery failed; no automatic retry" :
                "no verified recovery result; inspect the installation before restarting"));
        if (restorationArmed && !restored) { const alarm = "Gateway recovery failed after the update. OpenClaw stopped automatic recovery because it could not safely verify the installed runtime. Recovery details were saved with the update result."; appendLog(alarm); runWarnings.set("warning:gateway-availability", alarm); }
        if (childStatus !== "skipped" || !restored) {
          await recordManagedUpdateOutcome("managed-service-handoff-failed", undefined, childStatus === "skipped" ? "error" : childStatus);
        }
      }
      if (previousGeneration && restored) {
        runOutcome = { status: "rolled-back", reason: result.reason, after: result.after };
      }
      finalExitCode = previousGeneration && restored ? 1 : exit.code ||
        (childStatus === "skipped" && restored && !exit.signal && !reportedFailure ? 0 : 1);
    }
  } catch (err) {
    appendLog("handoff failed: " + formatErrorMessage(err, { includeCode: true }) + "\n" + (err && err.stack ? err.stack : String(err)));
    const reason = err?.code === "owner_required" ? "owner_required" : "managed-service-handoff-helper-failed";
    if (params.action === "update") runOutcome = { status: "failed", reason };
    if (hasManagedUpdateLease()) {
      if (params.action !== "triage") bindManagedUpdateLeaseToProcess(process.pid);
      if (restorationArmed && !updaterStarted) await restoreGatewayService(reason);
      else if (params.action === "update") await recordManagedUpdateOutcome(reason);
    }
    finalExitCode = 1;
  } finally {
    try { await finishManagedUpdateRun(); }
    catch (error) {
      appendLog("failed to finalize update run: " + String(error));
      foregroundRespawn = false;
      finalExitCode = 1;
    }
    if (params.action === "update" && !terminationRequested) await collectUpdateFailureTriage();
    releaseManagedUpdateLease();
    const notifyForeground = foregroundClosed && parentIdentityCurrent();
    cleanupSensitiveFiles();
    stopTriageScope();
    wakeTermination = undefined;
    if (terminationRequested) finalExitCode = 143;
    appendLog("managed update helper completed code=" + (finalExitCode || 0));
    if (params.operatorRestartWarning) fs.writeSync(1, ${JSON.stringify(xe)});
    if (notifyForeground)
      fs.writeSync(1, "foreground-settled:" + (foregroundRespawn ? "respawn" : "stopped") + "\n");
    process.stdin.destroy();
    process.exitCode = finalExitCode;
  }
})().catch((err) => {
  appendLog("handoff setup failed: " + formatErrorMessage(err, { includeCode: true }) + "\n" + (err && err.stack ? err.stack : String(err)));
  cleanupSensitiveFiles();
  stopTriageScope();
  process.stdin.destroy();
  process.exitCode = terminationRequested ? 143 : 1;
});
`}));export{parkForegroundUpdateHandoff as a,isCurrentForegroundUpdateHandoffProcess as i,cancelManagedServiceUpdateHandoff as n,startManagedServiceUpdateHandoff as o,ut as r,transferManagedServiceUpdateHandoff as s,assertForegroundUpdateOrigin as t};