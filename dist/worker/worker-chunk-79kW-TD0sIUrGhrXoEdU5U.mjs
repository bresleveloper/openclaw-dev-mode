import{n as e}from"./worker-chunk-Dg_qD-QxNq6UGLr0T1ChTz.mjs";import{E4 as t,GX as n,HA as r,JL as i,LA as a,RA as o,Tj as s,VA as c,_R as l,hR as u,mR as d,qL as f}from"./worker-chunk-IzF82AFkPp5cprhpDjfNoa.mjs";import{Fh as p,bm as m,fr as h,ig as g,pg as _}from"./worker-chunk-YmDQBUhbpV6TJYyn5t1-B3.mjs";import{AF as v,TG as y,fjt as b,vjt as x,ykt as S}from"./worker-chunk-PjhBOMQfkvSgxNF7qO5VtU.mjs";import{$t as C,Uu as w,Wu as T}from"./worker-chunk-iDWd1O57GMsk8Yul1jc1DT.mjs";import{vO as E,yO as D}from"./worker-chunk-GV3TKSpvveh4FI9dIONVKl.mjs";import{Yu as ee,jm as te}from"./worker-chunk-7CVRljB5lI-x_9PNZzobX9.mjs";import{t as ne}from"./worker-chunk-1EMEXgMhUCaf6nc_Iv5SS-.mjs";import{n as re,t as O}from"./worker-chunk-g5vR_S7Eq28_ydyI-5NQkb.mjs";import k from"node:os";import A from"node:path";import{chmod as j,readFile as M,rm as N,writeFile as P}from"node:fs/promises";import{createHash as F,randomUUID as I}from"node:crypto";import{setTimeout as L}from"node:timers/promises";import{addAbortListener as R}from"node:events";var z=e((()=>{ee(),y(),C(),s(),v(),h(),S(),ne(),te()}));async function runDurableControlCommand(e,{signal:t,...n},r){try{t?.throwIfAborted();let i=x(e[0],{env:process.env,cwd:process.cwd()});if(!i)throw r();let a=w(),o=t?I():void 0;using s=t&&o!==void 0?R(t,()=>a.cancel(o)):void 0;let c=await(await a.spawn({mode:`child`,runId:o,argv:[i,...e.slice(1)],env:process.env,exactEnv:!0,cleanupOwnership:`external`,stdinMode:`pipe-closed`,timeoutMs:15e3,maxCapturedOutputChars:B,...n})).wait();if(c.reason!==`exit`||c.stdout.length>=B)throw r();return c}catch{throw r()}}var B,V=e((()=>{b(),T(),B=256e3})),H,U=e((()=>{H=String.raw`"use strict";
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
`}));function durableProcessUnitName$1(e){return`${g}${F(`sha256`).update(e).digest(`hex`)}`}function assertLabel(e){if(!(/* @__PURE__ */ RegExp(`^ai\\.openclaw\\.durable-proc\\.[a-f0-9]{64}$`)).test(e))throw Error(`Invalid durable process job identity.`)}async function requireDurableProcessHost$1(){try{if(process.platform!==`darwin`||typeof process.getuid!=`function`)throw failure$1();let e=await command$1([`launchctl`,`managername`]);if(e.exitCode!==0||e.stdout.trim()!==`Aqua`)throw failure$1()}catch{throw Error(W)}}async function readStatus(e){let n;try{n=await M(file(e,`.status.json`),`utf8`)}catch(e){if(t(e,`ENOENT`))return;throw e}return JSON.parse(n)}async function listJob(e,t){let n=await command$1([`launchctl`,`list`],{signal:t}),[r,...i]=n.stdout.split(`
`);if(n.exitCode!==0||r?.trim().split(/\s+/).join(` `)!==`PID Status Label`)throw failure$1();for(let t of i){let n=t.split(`	`);if(n[2]!==e)continue;let r=n[0]===`-`?void 0:Number(n[0]),i=Number(n[1]);if(r!==void 0&&!(Number.isInteger(r)&&r>0)||!Number.isInteger(i))throw failure$1();return{pid:r,status:i}}}function alive(e,n){if(Date.now()-k.uptime()*1e3>n)return!1;try{return process.kill(e,0),!0}catch(e){return!t(e,`ESRCH`)}}function leftovers(e,t,n){return alive(-e,t)?f(t=>{if(t.pgid!==e)return!1;let r=u()?l(t.pid):null;return!r||Math.floor((r.startTimeMicros-2*r.startTimeResolutionMicros)/1e3)<=n}):[]}function exited(e){let{pgid:t,startedAt:n}=e;return{state:`exited`,exitCode:e.exitCode,exitSignal:e.exitSignal,reason:e.reason,result:e.reason,durationMs:e.durationMs,survivors:t===void 0||n===void 0?[]:leftovers(t,n,n+e.durationMs)}}async function readDurableProcess$1(e,t){assertLabel(e);let n=await readStatus(e);if(n?.phase===`exited`)return exited(n);let r=await listJob(e,t),i=await readStatus(e);return i?.phase===`exited`?exited(i):r?.pid?{state:`running`,pid:r.pid}:i?.phase===`running`?n?.phase!==`running`||alive(i.pgid,i.startedAt)?{state:`running`}:{state:`exited`,exitCode:null,exitSignal:null,reason:`spawn-error`,result:`supervisor-lost`,note:K,survivors:leftovers(i.pgid,i.startedAt,Date.now())}:r?r.status===0?{state:`running`}:{state:`exited`,exitCode:null,exitSignal:null,reason:`spawn-error`,result:`launchd-status-${r.status}`,note:K}:{state:`missing`}}async function launchDurableProcess$1(e){let n=durableProcessUnitName$1(e.id),r=F(`sha256`).update(H).digest(`hex`),i=A.join(directory(),`durable-wrapper-${r.slice(0,16)}.cjs`);await P(i,H,{flag:`wx`,mode:384}).catch(e=>{if(!t(e,`EEXIST`))throw e});let a=file(n,`.spec.json`),o={argv:e.argv,cwd:e.cwd,env:e.env,logPath:e.logPath,statusPath:file(n,`.status.json`),timeoutMs:e.timeoutMs??0,killGraceMs:G};await P(a,JSON.stringify(o),{flag:`wx`,mode:384});let strings=e=>e.map(e=>`<string>${E(e)}</string>`).join(``),s=file(n,`.plist`);if(await P(s,`<?xml version="1.0" encoding="UTF-8"?>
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
`,{flag:`wx`}),await j(s,420),(await command$1([`launchctl`,`bootstrap`,domain(),s],{assertCurrent:e.assertCurrent,initiateSpawn:e.initiateSpawn})).exitCode!==0)throw failure$1();return{unitName:n}}async function stopDurableProcess$1(e,t={}){assertLabel(e);let n=Date.now()+G+5e3,r=!1,i=await readDurableProcess$1(e);for(;i.state===`running`;){if(i.pid&&!r&&(r=(await command$1([`launchctl`,`kill`,`SIGTERM`,`${domain()}/${e}`],t)).exitCode===0),Date.now()>n)throw failure$1();await L(250),i=await readDurableProcess$1(e)}}async function cleanupDurableProcess$1(e,t){if(assertLabel(e),(await command$1([`launchctl`,`bootout`,`${domain()}/${e}`],t)).exitCode!==0&&await listJob(e))throw failure$1();for(let t of[`.plist`,`.spec.json`,`.status.json`,`.status.json.tmp`])await N(file(e,t),{force:!0});return!0}var W,G,failure$1,K,command$1,domain,directory,file,q,J=e((()=>{d(),p(),_(),m(),i(),D(),V(),U(),W=`Durable exec requires Gateway-host execution on Linux with systemd 250 or newer, or on macOS from a logged-in user's GUI (Aqua) session. Use ordinary background exec on unsupported hosts.`,G=1e4,failure$1=()=>/* @__PURE__ */ Error("Durable process control was not confirmed; inspect process status and `launchctl list` before retrying."),K=`
Durable process supervisor ended before recording the outcome; outcome unknown. Check saved output and side effects before repeating work.
`,command$1=(e,t={})=>runDurableControlCommand(e,t,failure$1),domain=()=>`gui/${process.getuid()}`,directory=()=>A.join(n(),`processes`),file=(e,t)=>A.join(directory(),`${e}${t}`),q={unitName:durableProcessUnitName$1,requireHost:requireDurableProcessHost$1,launch:launchDurableProcess$1,read:readDurableProcess$1,stop:stopDurableProcess$1,cleanup:cleanupDurableProcess$1}}));function durableProcessUnitName(e){return`openclaw-proc-${F(`sha256`).update(e).digest(`hex`)}.service`}function control(e,t,n){if(!/^openclaw-proc-[a-f0-9]{64}\.service$/.test(t))throw Error(`Invalid durable process unit identity.`);return command([`systemctl`,`--user`,`--no-ask-password`,...e,`--`,t],n)}async function requireDurableProcessHost(e=process.env){if(process.platform!==`linux`||!X.some(e=>process.env[e]))throw Error(Y);if(X.some(t=>e[t]!==void 0&&e[t]!==process.env[t]))throw Error(`${Y} Remove user-manager environment overrides.`);try{let e=await(ie??=command([`systemctl`,`--user`,`--version`]).then(e=>Number(/^systemd (\d+)/m.exec(e.stdout)?.[1]))),t=await command([`systemctl`,`--user`,`show`,`--property=Version`]);if(!(e>=250)||t.exitCode!==0||!(Number(/^Version=(\d+)/m.exec(t.stdout)?.[1])>=250))throw failure()}catch{throw Error(Y)}}async function launchDurableProcess(e){let t=durableProcessUnitName(e.id),n=await command([`systemctl`,`--user`,`show-environment`]);if(n.exitCode!==0)throw failure();let r=n.stdout.split(`
`).map(e=>/^([A-Za-z_][A-Za-z0-9_]*)=/.exec(e)?.[1]).filter(t=>t&&!(t in e.env)),i=a(),o={Type:`exec`,RemainAfterExit:`yes`,SuccessExitStatus:Q,KillMode:`control-group`,TimeoutStopSec:`10s`,LimitCORE:0,StandardInput:`null`,StandardOutput:`append:${e.logPath}`,StandardError:`inherit`,RuntimeMaxSec:e.timeoutMs?`${e.timeoutMs/1e3}s`:`infinity`,MemoryMax:i?.memoryBytes??`infinity`,...i?{MemorySwapMax:i.swapBytes,OOMPolicy:`kill`}:{},UnsetEnvironment:r.join(` `)},s={...e.env};for(let e of X)s[e]=process.env[e];if((await command([`systemd-run`,`--user`,`--quiet`,`--no-ask-password`,`--unit=${t}`,`--description=OpenClaw durable process`,`--working-directory=${e.cwd}`,...Object.entries(o).map(([e,t])=>`--property=${e}=${t}`),...Object.keys(e.env).map(e=>`--setenv=${e}`),`--`,...e.argv.map(e=>e.replaceAll(`$`,()=>`$$`))],{env:s,initiateSpawn:e.initiateSpawn,assertCurrent:e.assertCurrent})).exitCode!==0)throw failure();return{unitName:t}}async function readDurableProcess(e,n){let i=await control([`show`,`--property=LoadState,ActiveState,SubState,MainPID,ControlGroup,ExecMainCode,ExecMainStatus,Result`],e,{signal:n}),a=re(i.stdout,`=`);if(a.loadstate===`not-found`)return{state:`missing`};if(i.exitCode!==0||a.loadstate!==`loaded`)throw failure();let o=a.controlgroup,s=o?.startsWith(`/`)&&!o.split(`/`).includes(`..`)?A.join(`/sys/fs/cgroup`,o):void 0;if([`activating`,`deactivating`,`reloading`].includes(a.activestate??``)||a.activestate===`active`&&a.substate!==`exited`)return{state:`running`,pid:Number(a.mainpid)||void 0,...s?{cgroupDirectory:s}:{}};let c=Number(a.execmaincode),l=Number(a.execmainstatus),u=c===2||c===3,d=Z[a.result??``]??(u?`signal`:c===1?`exit`:`spawn-error`),p=s?await r(A.join(s,`cgroup.procs`)).then(e=>e.toString(`utf8`)).catch(e=>{if(!t(e,`ENOENT`))throw e;return``}):``,m=new Set(p.split(`
`).filter(Boolean).map(Number));return{state:`exited`,exitCode:c===1?l:null,exitSignal:u?l:null,reason:d,result:a.result??`unknown`,survivors:m.size===0?[]:f(e=>m.has(e.pid))}}async function stopDurableProcess(e,t){if((await control([`stop`],e,t)).exitCode!==0)throw failure()}async function cleanupDurableProcess(e,t){let n=await readDurableProcess(e);if(n.state===`exited`&&n.survivors?.length!==0)return!1;for(let n of[`stop`,`reset-failed`])if((await control([n],e,t)).exitCode!==0&&(await readDurableProcess(e)).state!==`missing`)throw failure();return!0}var Y,X,Z,ie,Q,failure,command,$,ae=e((()=>{O(),m(),o(),c(),i(),V(),Y=`Durable exec requires Gateway-host execution on Linux, systemd 250 or newer, and a reachable Gateway user's systemd manager (XDG_RUNTIME_DIR or DBUS_SESSION_BUS_ADDRESS). Use ordinary background exec on unsupported hosts.`,X=[`XDG_RUNTIME_DIR`,`DBUS_SESSION_BUS_ADDRESS`],Z={timeout:`overall-timeout`,"oom-kill":`memory-limit`},Q=[...Array.from({length:255},(e,t)=>t+1),...`HUP INT QUIT ILL TRAP ABRT BUS FPE KILL USR1 SEGV USR2 PIPE ALRM TERM STKFLT CHLD CONT STOP TSTP TTIN TTOU URG XCPU XFSZ VTALRM PROF WINCH IO PWR SYS`.split(` `).map(e=>`SIG${e}`)].join(` `),failure=()=>/* @__PURE__ */ Error(`Durable process control was not confirmed; inspect process status and the systemd user manager before retrying.`),command=(e,t={})=>runDurableControlCommand(e,t,failure),$={unitName:durableProcessUnitName,requireHost:requireDurableProcessHost,launch:launchDurableProcess,read:readDurableProcess,stop:stopDurableProcess,cleanup:cleanupDurableProcess}}));export{z as a,q as i,$ as n,J as r,ae as t};