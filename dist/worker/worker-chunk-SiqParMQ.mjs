import{n as e}from"./worker-chunk-Du4wjDfF.mjs";import{n as t}from"./worker-chunk-CCKYVIGs.mjs";import{l as n,t as r}from"./worker-chunk-Cv5ZALVS.mjs";import{o as i}from"./worker-chunk-qDnbObJ2.mjs";import{i as a}from"./worker-chunk-CLrcYMtT.mjs";import{i as o}from"./worker-chunk-C1_xnFn8.mjs";import{n as s,t as c}from"./worker-chunk-BzEJpX8O.mjs";import{n as l,t as u}from"./worker-chunk-DS7DfMBl.mjs";import{g as d,m as f,p}from"./worker-chunk-BhqCEWRE.mjs";import{n as m,r as h}from"./worker-chunk-CZCYJB7c.mjs";import{a as g,r as ee}from"./worker-chunk-CVRBdofE.mjs";import{a as _,c as v,o as y,s as te}from"./worker-chunk-CR_RizcO.mjs";import{t as ne}from"./worker-chunk-CUqjNZyX.mjs";import{c as re,n as ie}from"./worker-chunk-CuBufVzP.mjs";import{n as ae,t as oe}from"./worker-chunk-BzJkaQYE.mjs";import{n as se}from"./worker-chunk-UrGw1BUv.mjs";import{u as ce}from"./worker-chunk-BQTDGswj.mjs";import{n as le}from"./worker-chunk-CaeCWi2q.mjs";import{c as ue}from"./worker-chunk-CXA1Gz0X.mjs";import{i as de}from"./worker-chunk-C5bBMP57.mjs";import{s as fe}from"./worker-chunk-Cs8qzJVc.mjs";import{i as pe}from"./worker-chunk-m7quCU2P.mjs";import{n as me,t as he}from"./worker-chunk-0P-9gi3t.mjs";import{a as ge}from"./worker-chunk-C1D76XXq.mjs";import{n as _e}from"./worker-chunk-CZIDclqc.mjs";import{s as ve}from"./worker-chunk-iLoNgMbp.mjs";import{E as b,d as x,p as S,r as C}from"./worker-chunk-G5YFddqk.mjs";import{t as w}from"./worker-chunk-CxieExQ1.mjs";import{a as T,t as E}from"./worker-chunk-CIW0ytHp.mjs";import{n as D}from"./worker-chunk-Cc5l9oAX.mjs";import{n as O,r as k}from"./worker-chunk-B7hMN3WL.mjs";import{n as A}from"./worker-chunk-D0w-hG-9.mjs";import{n as j,s as M}from"./worker-chunk-CgGfCVn-.mjs";import{r as N,t as P}from"./worker-chunk-C8DTbqaD.mjs";import{n as F,t as ye}from"./worker-chunk-DTH4Xv7y.mjs";import be from"node:os";import I from"node:path";import{chmod as xe,mkdir as Se,open as L,readFile as R,rm as Ce,unlink as we,writeFile as z}from"node:fs/promises";import{createHash as B}from"node:crypto";import{setTimeout as Te}from"node:timers/promises";import{StringDecoder as Ee}from"node:string_decoder";var De=e((()=>{ue(),ge(),fe(),de(),me(),pe(),he({table:`durable_background_processes`,operationLabel:`durable-process.schema.ensure`})})),Oe=e((()=>{D(),ce(),_e(),se(),w(),ve()}));async function runDurableControlCommand(e,t,n){try{let r=re(e[0],{env:process.env,cwd:process.cwd()});if(!r)throw n();let i=await(await oe().spawn({mode:`child`,argv:[r,...e.slice(1)],env:process.env,exactEnv:!0,cleanupOwnership:`external`,stdinMode:`pipe-closed`,timeoutMs:15e3,maxCapturedOutputChars:V,...t})).wait();if(i.reason!==`exit`||i.stdout.length>=V)throw n();return i}catch{throw n()}}var V,H=e((()=>{ie(),ae(),V=256e3})),U,ke=e((()=>{U=String.raw`"use strict";
const fs = require("node:fs");
const { spawn } = require("node:child_process");
const specPath = process.argv[2];
const spec = JSON.parse(fs.readFileSync(specPath, "utf8"));
fs.unlinkSync(specPath);
const startedAt = Date.now();
const save = (value) => {
  const temp = spec.statusPath + ".tmp";
  fs.writeFileSync(temp, JSON.stringify(value), { mode: 0o600 });
  fs.renameSync(temp, spec.statusPath);
};
let pgid, timedOut = false, finished = false, killTimer;
const finish = (result) => {
  if (finished) return;
  finished = true;
  save({ phase: "exited", ...result, pgid, startedAt, durationMs: Date.now() - startedAt });
  process.exit(0);
};
// EPERM proves a process still holds the group; only ESRCH proves it empty.
const groupAlive = () => {
  try {
    process.kill(-pgid, 0);
    return true;
  } catch (error) {
    return error.code !== "ESRCH";
  }
};
const signalGroup = (signal) => {
  try {
    process.kill(-pgid, signal);
  } catch {}
};
// Stop and timeout end the whole group, as process kill does for any exec.
const stop = () => {
  if (pgid === undefined) return;
  signalGroup("SIGTERM");
  killTimer ??= setTimeout(() => signalGroup("SIGKILL"), spec.killGraceMs);
};
for (const signal of ["SIGTERM", "SIGINT", "SIGHUP"]) process.on(signal, stop);
const failStart = (error) => {
  try {
    fs.appendFileSync(spec.logPath, "Durable process failed to start: " + error.message + "\n");
  } catch {}
  finish({ exitCode: null, exitSignal: null, reason: "spawn-error" });
};
let child;
try {
  const log = fs.openSync(spec.logPath, "a");
  try {
    child = spawn(spec.argv[0], spec.argv.slice(1), {
      cwd: spec.cwd,
      env: spec.env,
      stdio: ["ignore", log, log],
      detached: true,
    });
  } finally {
    fs.closeSync(log);
  }
} catch (error) {
  failStart(error);
}
child.once("error", (error) => {
  if (pgid === undefined) failStart(error);
});
if (child.pid !== undefined) {
  pgid = child.pid;
  // Accepted edge case: if this write fails (disk full), the wrapper dies and the command
  // runs on unsupervised; the Gateway reports its outcome as unknown.
  save({ phase: "running", pgid, startedAt });
  child.once("exit", (code, signal) => {
    const result = {
      exitCode: code,
      exitSignal: signal,
      reason: timedOut ? "overall-timeout" : signal ? "signal" : "exit",
    };
    // The command's own exit is its outcome; what it left running keeps running. A stop
    // confirms the whole group ended (SIGKILL after the grace) before it records.
    const settle = () => (killTimer && groupAlive() ? setTimeout(settle, 200) : finish(result));
    settle();
  });
  if (spec.timeoutMs > 0) {
    setTimeout(() => {
      timedOut = true;
      stop();
    }, spec.timeoutMs);
  }
}
`}));function durableProcessUnitName$1(e){return`${r}${B(`sha256`).update(e).digest(`hex`)}`}function assertLabel(e){if(!(/* @__PURE__ */ RegExp(`^ai\\.openclaw\\.durable-proc\\.[a-f0-9]{64}$`)).test(e))throw Error(`Invalid durable process job identity.`)}async function requireDurableProcessHost$1(){try{if(process.platform!==`darwin`||typeof process.getuid!=`function`)throw failure$1();let e=await command$1([`launchctl`,`managername`]);if(e.exitCode!==0||e.stdout.trim()!==`Aqua`)throw failure$1()}catch{throw Error(W)}}async function readStatus(e){let n;try{n=await R(file(e,`.status.json`),`utf8`)}catch(e){if(t(e,`ENOENT`))return;throw e}return JSON.parse(n)}async function listJob(e){let t=await command$1([`launchctl`,`list`]),[n,...r]=t.stdout.split(`
`);if(t.exitCode!==0||n?.trim().split(/\s+/).join(` `)!==`PID Status Label`)throw failure$1();for(let t of r){let n=t.split(`	`);if(n[2]!==e)continue;let r=n[0]===`-`?void 0:Number(n[0]),i=Number(n[1]);if(r!==void 0&&!(Number.isInteger(r)&&r>0)||!Number.isInteger(i))throw failure$1();return{pid:r,status:i}}}function alive(e,n){if(Date.now()-be.uptime()*1e3>n)return!1;try{return process.kill(e,0),!0}catch(e){return!t(e,`ESRCH`)}}function leftovers(e,t,n){return alive(-e,t)?m(t=>{if(t.pgid!==e)return!1;let r=f()?d(t.pid):null;return!r||r.startTimeMicros/1e3<=n}):[]}function exited(e){let{pgid:t,startedAt:n}=e;return{state:`exited`,exitCode:e.exitCode,exitSignal:e.exitSignal,reason:e.reason,result:e.reason,durationMs:e.durationMs,survivors:t===void 0||n===void 0?[]:leftovers(t,n,n+e.durationMs)}}async function readDurableProcess$1(e){assertLabel(e);let t=await readStatus(e);if(t?.phase===`exited`)return exited(t);let n=await listJob(e),r=await readStatus(e);return r?.phase===`exited`?exited(r):n?.pid?{state:`running`,pid:n.pid}:r?.phase===`running`?t?.phase!==`running`||alive(r.pgid,r.startedAt)?{state:`running`}:{state:`exited`,exitCode:null,exitSignal:null,reason:`spawn-error`,result:`supervisor-lost`,note:K,survivors:leftovers(r.pgid,r.startedAt,Date.now())}:n?n.status===0?{state:`running`}:{state:`exited`,exitCode:null,exitSignal:null,reason:`spawn-error`,result:`launchd-status-${n.status}`,note:K}:{state:`missing`}}async function launchDurableProcess$1(e){let n=durableProcessUnitName$1(e.id),r=B(`sha256`).update(U).digest(`hex`),i=I.join(directory(),`durable-wrapper-${r.slice(0,16)}.cjs`);await z(i,U,{flag:`wx`,mode:384}).catch(e=>{if(!t(e,`EEXIST`))throw e});let a=file(n,`.spec.json`),o={argv:e.argv,cwd:e.cwd,env:e.env,logPath:e.logPath,statusPath:file(n,`.status.json`),timeoutMs:e.timeoutMs??0,killGraceMs:G};await z(a,JSON.stringify(o),{flag:`wx`,mode:384});let strings=e=>e.map(e=>`<string>${O(e)}</string>`).join(``),s=file(n,`.plist`);if(await z(s,`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>Label</key><string>${n}</string>
<key>ProgramArguments</key><array>${strings([process.execPath,i,a])}</array>
<key>WorkingDirectory</key>${strings([directory()])}
<key>RunAtLoad</key><true/>
<key>KeepAlive</key><false/>
<key>ProcessType</key><string>Interactive</string>
<key>ExitTimeOut</key><integer>15</integer>
<key>SoftResourceLimits</key><dict><key>Core</key><integer>0</integer></dict>
<key>HardResourceLimits</key><dict><key>Core</key><integer>0</integer></dict>
<key>StandardOutPath</key>${strings([e.logPath])}
<key>StandardErrorPath</key>${strings([e.logPath])}
</dict></plist>
`,{flag:`wx`}),await xe(s,420),(await command$1([`launchctl`,`bootstrap`,domain(),s],{assertCurrent:e.assertCurrent,initiateSpawn:e.initiateSpawn})).exitCode!==0)throw failure$1();return{unitName:n}}async function stopDurableProcess$1(e,t={}){assertLabel(e);let n=Date.now()+G+5e3,r=!1,i=await readDurableProcess$1(e);for(;i.state===`running`;){if(i.pid&&!r&&(r=(await command$1([`launchctl`,`kill`,`SIGTERM`,`${domain()}/${e}`],t)).exitCode===0),Date.now()>n)throw failure$1();await Te(250),i=await readDurableProcess$1(e)}}async function cleanupDurableProcess$1(e,t){if(assertLabel(e),(await command$1([`launchctl`,`bootout`,`${domain()}/${e}`],t)).exitCode!==0&&await listJob(e))throw failure$1();for(let t of[`.plist`,`.spec.json`,`.status.json`,`.status.json.tmp`])await Ce(file(e,t),{force:!0})}var W,G,failure$1,K,command$1,domain,directory,file,q,Ae=e((()=>{p(),i(),n(),o(),h(),k(),H(),ke(),W=`Durable exec requires Gateway-host execution on Linux with systemd 250 or newer, or on macOS from a logged-in user's GUI (Aqua) session. Use ordinary background exec on unsupported hosts.`,G=1e4,failure$1=()=>/* @__PURE__ */ Error("Durable process control was not confirmed; inspect process status and `launchctl list` before retrying."),K=`
Durable process supervisor ended before recording the outcome; outcome unknown. Check saved output and side effects before repeating work.
`,command$1=(e,t={})=>runDurableControlCommand(e,t,failure$1),domain=()=>`gui/${process.getuid()}`,directory=()=>I.join(a(),`processes`),file=(e,t)=>I.join(directory(),`${e}${t}`),q={unitName:durableProcessUnitName$1,requireHost:requireDurableProcessHost$1,launch:launchDurableProcess$1,read:readDurableProcess$1,stop:stopDurableProcess$1,cleanup:cleanupDurableProcess$1}}));function durableProcessUnitName(e){return`openclaw-proc-${B(`sha256`).update(e).digest(`hex`)}.service`}function control(e,t,n){if(!/^openclaw-proc-[a-f0-9]{64}\.service$/.test(t))throw Error(`Invalid durable process unit identity.`);return command([`systemctl`,`--user`,`--no-ask-password`,...e,`--`,t],n)}async function requireDurableProcessHost(e=process.env){if(process.platform!==`linux`||!Y.some(e=>process.env[e]))throw Error(J);if(Y.some(t=>e[t]!==void 0&&e[t]!==process.env[t]))throw Error(`${J} Remove user-manager environment overrides.`);try{let e=await(je??=command([`systemctl`,`--user`,`--version`]).then(e=>Number(/^systemd (\d+)/m.exec(e.stdout)?.[1]))),t=await command([`systemctl`,`--user`,`show`,`--property=Version`]);if(!(e>=250)||t.exitCode!==0||!(Number(/^Version=(\d+)/m.exec(t.stdout)?.[1])>=250))throw failure()}catch{throw Error(J)}}async function launchDurableProcess(e){let t=durableProcessUnitName(e.id),n=await command([`systemctl`,`--user`,`show-environment`]);if(n.exitCode!==0)throw failure();let r=n.stdout.split(`
`).map(e=>/^([A-Za-z_][A-Za-z0-9_]*)=/.exec(e)?.[1]).filter(t=>t&&!(t in e.env)),i=_(),a={Type:`exec`,RemainAfterExit:`yes`,SuccessExitStatus:Z,KillMode:`control-group`,TimeoutStopSec:`10s`,LimitCORE:0,StandardInput:`null`,StandardOutput:`append:${e.logPath}`,StandardError:`inherit`,RuntimeMaxSec:e.timeoutMs?`${e.timeoutMs/1e3}s`:`infinity`,MemoryMax:i?.memoryBytes??`infinity`,...i?{MemorySwapMax:i.swapBytes,OOMPolicy:`kill`}:{},UnsetEnvironment:r.join(` `)},o={...e.env};for(let e of Y)o[e]=process.env[e];if((await command([`systemd-run`,`--user`,`--quiet`,`--no-ask-password`,`--unit=${t}`,`--description=OpenClaw durable process`,`--working-directory=${e.cwd}`,...Object.entries(a).map(([e,t])=>`--property=${e}=${t}`),...Object.keys(e.env).map(e=>`--setenv=${e}`),`--`,...e.argv.map(e=>e.replaceAll(`$`,()=>`$$`))],{env:o,initiateSpawn:e.initiateSpawn,assertCurrent:e.assertCurrent})).exitCode!==0)throw failure();return{unitName:t}}async function readDurableProcess(e){let n=await control([`show`,`--property=LoadState,ActiveState,SubState,MainPID,ControlGroup,ExecMainCode,ExecMainStatus,Result`],e),r=F(n.stdout,`=`);if(r.loadstate===`not-found`)return{state:`missing`};if(n.exitCode!==0||r.loadstate!==`loaded`)throw failure();let i=r.controlgroup,a=i?.startsWith(`/`)&&!i.split(`/`).includes(`..`)?I.join(`/sys/fs/cgroup`,i):void 0;if([`activating`,`deactivating`,`reloading`].includes(r.activestate??``)||r.activestate===`active`&&r.substate!==`exited`)return{state:`running`,pid:Number(r.mainpid)||void 0,...a?{cgroupDirectory:a}:{}};let o=Number(r.execmaincode),s=Number(r.execmainstatus),c=o===2||o===3,l=X[r.result??``]??(c?`signal`:o===1?`exit`:`spawn-error`),u=a?await R(I.join(a,`cgroup.procs`),`utf8`).catch(e=>{if(!t(e,`ENOENT`))throw e;return``}):``,d=new Set(u.split(`
`).filter(Boolean).map(Number));return{state:`exited`,exitCode:o===1?s:null,exitSignal:c?s:null,reason:l,result:r.result??`unknown`,survivors:d.size===0?[]:m(e=>d.has(e.pid))}}async function stopDurableProcess(e,t){if((await control([`stop`],e,t)).exitCode!==0)throw failure()}async function cleanupDurableProcess(e,t){let n=await readDurableProcess(e);if(n.state!==`exited`||n.survivors?.length===0){for(let n of[`stop`,`reset-failed`])if((await control([n],e,t)).exitCode!==0&&(await readDurableProcess(e)).state!==`missing`)throw failure()}}var J,Y,X,je,Z,failure,command,Q,Me=e((()=>{ye(),o(),y(),h(),H(),J=`Durable exec requires Gateway-host execution on Linux, systemd 250 or newer, and a reachable Gateway user's systemd manager (XDG_RUNTIME_DIR or DBUS_SESSION_BUS_ADDRESS). Use ordinary background exec on unsupported hosts.`,Y=[`XDG_RUNTIME_DIR`,`DBUS_SESSION_BUS_ADDRESS`],X={timeout:`overall-timeout`,"oom-kill":`memory-limit`},Z=[...Array.from({length:255},(e,t)=>t+1),...`HUP INT QUIT ILL TRAP ABRT BUS FPE KILL USR1 SEGV USR2 PIPE ALRM TERM STKFLT CHLD CONT STOP TSTP TTIN TTOU URG XCPU XFSZ VTALRM PROF WINCH IO PWR SYS`.split(` `).map(e=>`SIG${e}`)].join(` `),failure=()=>/* @__PURE__ */ Error(`Durable process control was not confirmed; inspect process status and the systemd user manager before retrying.`),command=(e,t={})=>runDurableControlCommand(e,t,failure),Q={unitName:durableProcessUnitName,requireHost:requireDurableProcessHost,launch:launchDurableProcess,read:readDurableProcess,stop:stopDurableProcess,cleanup:cleanupDurableProcess}}));async function forgetLog(e){await we(e).catch(e=>{if(!t(e,`ENOENT`))throw e})}async function observe(){for(let e of sessions())await e.durable.observe().catch(warn)}async function startDurableExecProcess(e,t,n={}){if(!$||!e.agentId||!e.sessionKey||t.mode!==`child`)throw Error(`Durable exec requires a Gateway-host session on Linux with systemd 250 or newer and a reachable user manager, or on macOS in a logged-in GUI session; sandbox, node, worker, and one-shot execution are unsupported.`);let r=$;await supervisor().requireHost(t.env);let i=supervisor().unitName(e.id),o=I.join(a(),`processes`,`${i}.log`);await Se(I.dirname(o),{recursive:!0,mode:448}),await(await L(o,`wx`,384)).close();let s={id:e.id,agentId:e.agentId,sessionKey:e.sessionKey,scopeKey:e.scopeKey,unitName:i,logPath:o,command:`Durable background exec`,cwd:e.cwd,startedAt:e.startedAt,cleanupMs:e.cleanupMs,maxOutputChars:e.maxOutputChars,notifyOnExit:n.notifyOnExit??e.notifyOnExit,notifyOnExitEmptySuccess:n.notifyOnExitEmptySuccess??e.notifyOnExitEmptySuccess},assertCurrent=()=>{r.assertCurrent(),t.assertCurrent?.(),t.beforeSpawn?.()};await r.upsert(s,assertCurrent);let c=Object.fromEntries(Object.entries(t.env??{}).filter(e=>e[1]!==void 0));try{await supervisor().launch({id:e.id,argv:t.argv,cwd:t.cwd,env:c,logPath:o,timeoutMs:t.timeoutMs,assertCurrent,initiateSpawn:t.initiateSpawn})}catch{C(e,`stderr`,`Durable launch was not confirmed. Check this process and the systemd user manager or launchd before repeating work.
`)}let l=bind(e,s,r);return b(observe),l}function bind(e,n,r){let i=ee(),a=c(),o=Promise.resolve(),s=0,u=!1,d,f,p=[],m=new Ee(`utf8`),h=j(),enqueue=e=>o=o.catch(warn).then(()=>g(i,e)),observeUnit=async()=>{if(u)return;let i=n.result?{state:`missing`}:await supervisor().read(n.unitName),o=await L(n.logPath,`r`).catch(e=>{if(!t(e,`ENOENT`))throw e});if(o)try{let t=(await o.stat()).size,n=Math.max(s,t-e.maxOutputChars*4);e.truncated||=n>s,e.totalOutputChars+=n-s;let r=Buffer.alloc(Math.max(0,t-n)),{bytesRead:i}=await o.read(r,0,r.length,n);s=n+i,C(e,`stdout`,h(m.write(r.subarray(0,i))))}finally{await o.close()}if(!n.result){if(i.state===`running`){e.pid=i.pid,f=i.cgroupDirectory;return}i.state===`missing`&&!d&&C(e,`stderr`,`
Durable process unit is missing; outcome unknown. Check saved output and side effects before repeating work.
`),i.state===`exited`&&i.note&&C(e,`stderr`,i.note),p=i.state===`exited`&&i.survivors||[];let t={reason:d??(i.state===`exited`?i.reason:`spawn-error`),exitCode:i.state===`exited`?i.exitCode:null,exitSignal:i.state===`exited`?i.exitSignal:null,durationMs:(i.state===`exited`?i.durationMs:void 0)??Date.now()-n.startedAt},a=Date.now();await r.upsert({...n,result:t,endedAt:a}),n.result=t,n.endedAt=a}e.endedAt=n.endedAt,C(e,`stdout`,h(m.end())),u=!0,_(),a.resolve({...n.result,stdout:``,stderr:``,timedOut:n.result.reason===`overall-timeout`,noOutputTimedOut:!1}),await release()},release=()=>supervisor().cleanup(n.unitName,{assertCurrent:r.assertCurrent}),cancel=(e,t)=>{let assertCurrent=()=>{r.assertCurrent(),t?.()};return enqueue(async()=>{u||(e===`manual-cancel`&&(n.cancellationRequested=!0),await r.upsert(n,assertCurrent),await supervisor().stop(n.unitName,{assertCurrent}),d??=e,await observeUnit())})},_=l(()=>v({readUsage:async()=>{if(!f&&!u&&await enqueue(observeUnit),u)return{memoryBytes:0,swapBytes:0};if(!f)throw Error(`Durable process cgroup usage is unavailable`);try{return await te(f)}catch(e){if(!t(e,`ENOENT`))throw e;if(await enqueue(observeUnit),u)return{memoryBytes:0,swapBytes:0};throw e}},onLimit:()=>cancel(`memory-limit`),onDiagnostic:t=>C(e,`stderr`,t)}));e.durable={observe:()=>enqueue(observeUnit),cancel:e=>{cancel(`manual-cancel`,e).catch(warn)},remove:()=>{enqueue(async()=>{await release(),await r.remove(n.id),await forgetLog(n.logPath)}).catch(warn)},finalize:()=>enqueue(async()=>{n.notificationSettled=!0,await r.upsert(n)}),drain:()=>(_(),o)};let y={get resultSettled(){return u},lastOutputAtMs:n.startedAt};return e.processActivity=y,{runId:e.id,startedAtMs:n.startedAt,activity:y,wait:()=>a.promise,releasesOnRootExit:!0,waitForExtinction:async()=>(await a.promise,{status:`released`,survivors:p}),cancel:(e=`manual-cancel`)=>{cancel(e).catch(warn)}}}var $,supervisor,warn,sessions;e((()=>{i(),o(),E(),y(),ne(),s(),u(),le(),De(),Oe(),Ae(),x(),Me(),N(),A(),P(),M(),supervisor=()=>process.platform===`darwin`?q:Q,warn=()=>T(`exec: durable process observation or persistence failed; inspect process status and the systemd user manager or launchd.`),sessions=()=>S().filter(e=>e.durable)}))();export{startDurableExecProcess};