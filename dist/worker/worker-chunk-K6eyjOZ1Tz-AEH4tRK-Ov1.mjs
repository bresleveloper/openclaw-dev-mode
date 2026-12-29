import{n as e}from"./worker-chunk-Dg_qD-QxNq6UGLr0T1ChTz.mjs";import{$$ as t,C2 as n,GX as r,HQ as i,Q$ as a,RQ as o,V$ as s,YQ as ee,b2 as c,e1 as l,n2 as u,r2 as d,v2 as f,w2 as te}from"./worker-chunk-IzF82AFkPp5cprhpDjfNoa.mjs";import{$p as p,Cg as ne,Dd as re,Dh as ie,Fh as ae,Gh as oe,Jg as m,Od as h,Oh as g,Yg as _,cd as se,nm as v,pg as ce,rd as le}from"./worker-chunk-YmDQBUhbpV6TJYyn5t1-B3.mjs";import{aG as y,fjt as b,gjt as x,iG as ue,pjt as de,vjt as fe}from"./worker-chunk-PjhBOMQfkvSgxNF7qO5VtU.mjs";import{Y as pe,ot as me}from"./worker-chunk-iDWd1O57GMsk8Yul1jc1DT.mjs";import{As as S,Os as he,ks as ge}from"./worker-chunk-GV3TKSpvveh4FI9dIONVKl.mjs";import{nO as _e,oO as ve}from"./worker-chunk-7CVRljB5lI-x_9PNZzobX9.mjs";import{n as ye,r as be}from"./worker-chunk-FtszMJ0nwxOIwBEJCbuqvX.mjs";import{d as xe,r as Se}from"./worker-chunk-KRrBTdrFzxNv0owqwlxG2v.mjs";import{a as Ce,n as C}from"./worker-chunk-SLaqV07xd-T6JrX5aXsJzI.mjs";import{n as we,t as w}from"./worker-chunk-3TrSF6TpaPD7ZUxuu0FvZG.mjs";import{_ as T,c as Te}from"./worker-chunk-bVWqBYkzZUR-Q9s11qS4yx.mjs";import{n as E,t as D}from"./worker-chunk-QbLOQhH_uVoI4wCpGsSOu6.mjs";import{_ as O,b as Ee}from"./worker-chunk-Y1tVyCt1Ei7E6GyKffYbuH.mjs";import{l as k,t as A}from"./worker-chunk-GNrUyieT2sZPIyTTBjd4MA.mjs";import{n as De,r as Oe}from"./worker-chunk-Mjg2g0fl_dVN3DrBokG4W5.mjs";import{i as ke,n as Ae}from"./worker-chunk-zojQcp3SDVedA8YDD-0Fcq.mjs";import{a as je,i as Me,o as Ne}from"./worker-chunk-UgqwcaK5EhRsYJYcDUWkhR.mjs";import{n as Pe,u as Fe}from"./worker-chunk-K5FK8zYFuEI8WC9SCQKb03.mjs";import{_ as Ie,g as j,h as Le}from"./worker-chunk-CNNAamJr_zVSy9HDykwvPU.mjs";import{n as Re,t as ze}from"./worker-chunk-VDMG-h10xGR7tinsj0U8A1.mjs";import{c as Be,d as Ve}from"./worker-chunk-LNsMFOeucqpqTctWSOk3i7.mjs";import{o as M}from"./worker-chunk-W4wNRr9pHI9FzHwn5-glKi.mjs";import{i as He,n as Ue,o as We}from"./worker-chunk-gEKLlKhdpj56X2RJd2LwPh.mjs";import{m as Ge,n as Ke,s as N}from"./worker-chunk-8kxlp57TCVFcfZO2nfNkg1.mjs";import{c as qe,n as Je}from"./worker-chunk-ew72MHMEX550E3RQ0Y8R5U.mjs";import{n as Ye,t as Xe}from"./worker-chunk-cdL9k41MM0C9YhVIxYbS47.mjs";import{a as Ze,i as Qe}from"./worker-chunk-sYUJJ9yItmbl0-N0dakp0v.mjs";import"node:os";import P from"node:path";import F from"node:fs/promises";import"node:child_process";import $e from"node:process";var I,et=e((()=>{Re(),I=String.raw`
// Elapsed-time budget: survives wall-clock steps, unlike an epoch deadline read back
// with Date.now(). Spawn deadlines stay epoch-valued for the cross-process contract.
function createMonotonicBudget(timeoutMs) {
  const startedAt = performance.now();
  const remainingMs = () => Math.max(0, Math.floor(timeoutMs - (performance.now() - startedAt)));
  return { remainingMs, commandDeadlineAt: () => Date.now() + remainingMs() };
}

function runServiceCommand(command, args, onSpawn, deadline, timeoutCap) {
  if (!hasManagedUpdateLease()) return Promise.resolve({ code: 1, stdout: "", stderr: "" });
  return new Promise((resolve) => {
    const remaining = deadline === undefined ? params.recoveryTimeoutMs : deadline - Date.now();
    if (remaining <= 0) return resolve({ code: 1, stdout: "", stderr: "" });
    const scheduledTask = command === "schtasks.exe";
    const timeoutMs = Math.min(timeoutCap ?? remaining, remaining,
      scheduledTask ? ${ze} : Infinity);
    const output = { stdout: "", stderr: "" };
    const launchdInspection = command === "launchctl" && args[0] === "print";
    let inspectionOverflow = false;
    const child = spawn(command, args, {
      env: params.serviceManagerEnv,
      stdio: ["ignore", "pipe", "pipe"],
      killSignal: "SIGKILL",
      timeout: timeoutMs,
    });
    for (const stream of ["stdout", "stderr"]) {
      child[stream]?.on("data", (chunk) => {
        // Job parsing needs the header and all root fields; a tail can admit a nested PID.
        if (launchdInspection && stream === "stdout") {
          if (!inspectionOverflow) {
            output.stdout += chunk;
            if (output.stdout.length > 1024 * 1024) {
              output.stdout = "";
              inspectionOverflow = true;
            }
          }
        } else output[stream] = (output[stream] + chunk).slice(-8192);
      });
    }
    child.once("spawn", () => onSpawn?.());
    child.once("error", (error) => {
      output.stderr = String(error);
    });
    child.once("close", (code) => {
      // This private child is killed only by spawn's timeout, not helper cancellation.
      if (scheduledTask && child.killed) {
        const detail = "schtasks " + args[0] + " timed out after " + timeoutMs + "ms";
        appendLog(detail);
        output.stderr = [detail, output.stderr].filter(Boolean).join("\n");
        code = 124;
      }
      if (inspectionOverflow) {
        output.stderr = ["launchctl print exceeded the inspection output limit", output.stderr].filter(Boolean).join("\n");
        code = 1;
      }
      resolve({ code: typeof code === "number" ? code : 1, ...output });
    });
  });
}
`.trim()}));function resolveUpdateCliArgv(e){return resolveManagedServiceCliArgv(e,[`update`,`--yes`,`--json`,...e.reapplyLocalOverrides?[`--reapply-local-overrides`]:[],...e.acceptCapabilities?[`--accept-capabilities`]:[],...e.fullIntegrityCheck?[`--full-integrity-check`]:[],...e.admission?[`--admission`,e.admission]:[],...e.channel?[`--channel`,e.channel]:[],...e.tag?[`--tag`,e.tag]:[],...typeof e.timeoutMs==`number`&&Number.isFinite(e.timeoutMs)?[`--timeout`,String(Math.max(1,Math.ceil(e.timeoutMs/1e3)))]:[]])}function resolveManagedServiceCliArgv(e,r){let i=e.execPath?.trim(),a=i?e.argv1?.trim():void 0,o=i&&(a||c(i)||!l(i)&&!t(i))?i:`openclaw`,s=n({execPath:o,entryPath:a||null,execArgv:a?_(o):[],args:r});return[s.command,...s.args]}function formatManagedServiceUpdateCommand(e,t=process.env){return p(resolveUpdateCliArgv(e??{}).toSpliced(3,1).join(` `),t)}var tt=e((()=>{f(),v(),a(),m()}));async function readHandoffStartupFailure(e,t,n){let r;try{let e=await F.open(t,`r`);try{let{size:t}=await e.stat(),n=Buffer.alloc(Math.min(t,8192)),{bytesRead:i}=await e.read(n,0,n.length,t-n.length);if(r=n.toString(`utf8`,0,i),t>n.length){let e=r.indexOf(`
`);r=e<0?``:r.slice(e+1)}}finally{await e.close()}}catch{return e}let i=me(r).split(/\r?\n/u).map(e=>e.trim()).filter(e=>e&&!/^at |^Node\.js v|(?:^|\] )managed update helper completed/u.test(e)),a=i.find(e=>/\b(?:\w*Error(?::| \[)|Node \S+ is unsupported)/u.test(e)),o=[.../* @__PURE__ */ new Set([...a?[a]:[],...i.slice(-2)])].map(e=>C(`managed-service`,Error(e),n));if(!o.length)return e;let s=C(`managed-service`,e,n);return new w(`managed-service-handoff-failed`,[s.message,...o.map(e=>e.message)].join(`
`),{cause:e,failureFacts:[s,...o]})}async function describeManagedHandoffBlocker(e,t,n,r,i=`handoff settlement is pending`){let a=i,o=`Check \`${p(`openclaw update status`,r)}\`. If the updater has exited, run \`${p(`openclaw update repair`,r)}\` from a terminal outside the Gateway; repair verifies owners and children before releasing custody. Do not delete the update lock.`;try{let t=await n?.read(e);if(n&&t?.kind===`current`){let e=t.lease,r=e.version===4?`cancelled update custody`:e.version===3?`retained native custody`:e.action.kind===`triage`?`triage/repair lease (${e.action.phase})`:`update lease`,identity=async t=>{let r=await n.inspectProcessIdentity(e[t]),i=r===`mismatch`?`identity changed`:r===`unknown`?`unverified`:r;return`${t} PID ${e[t].pid} (${i})`};return`Update blocked by ${r}: owner ${e.owner}, lease version ${e.version}, ${await identity(`helper`)}, ${await identity(`executor`)}, last activity ${new Date(e.updatedAt).toISOString()}. ${o}`}t?.kind===`unreadable`&&(a=`the retained lease could not be read; its custody is unverified`)}catch{a=`the retained lease or its process identities could not be verified`}return`Update blocked by managed handoff ${t||`(owner unavailable)`}: ${a}. ${o}`}var nt=e((()=>{v(),pe(),Ce(),we()}));function resolveSystemdHandoffLauncher(e){let t=x(`systemd-run`,[e.serviceEnv.PATH??``,`/usr/bin`,`/bin`].join(P.delimiter),e.serviceEnv);if(!t)throw Error(`systemd-run is required to launch a transient user unit`);let n=e.handoffId.trim().replace(/[^A-Za-z0-9_.:@-]+/gu,`-`).replace(/^-+|-+$/gu,``).slice(0,80)||`${process.pid}-${Date.now()}`,r=`openclaw-${e.triage?`triage`:`update`}-${n}.${e.triage?`scope`:`service`}`;return{command:t,unit:r,args:[`--user`,...e.triage?[`--scope`]:[`--pipe`,`--wait`,`--service-type=exec`,`--slice=app-openclaw-update.slice`,`--property=KillMode=control-group`,`--property=OOMPolicy=stop`,`--property=EnvironmentFile=${be(e.environmentPath)}`,`--working-directory=${e.directory}`],`--collect`,`--unit=${r}`,...e.triage?[`--property=PartOf=${k(e.serviceEnv)}.service`]:[],e.executable,...e.args]}}async function writeSystemdHandoffEnvironment(e,t){let n={};for(let[e,r]of Object.entries(t))r!==void 0&&(n[e]=r);await F.writeFile(e,Ee(n),{mode:384,flag:`wx`})}var L,rt=e((()=>{ye(),O(),A(),b(),L=String.raw`
const params = JSON.parse(fs.readFileSync(process.argv[2], "utf-8"));
if (params.environmentPath) {
  try { fs.rmSync(params.environmentPath, { force: true }); }
  catch { appendLog("could not remove the private handoff environment file; terminal cleanup will retry"); }
}
// A transient service has its own systemd identity; it is not the Gateway being updated.
for (const key of ["INVOCATION_ID", "SYSTEMD_EXEC_PID", "JOURNAL_STREAM"]) delete process.env[key];
const requiresRequesterAcknowledgement = params.requester?.authorizationSource?.startsWith("profile:") === true;

function appendLog(line) {
  try {
    fs.mkdirSync(path.dirname(params.logPath), { recursive: true, mode: 0o700 });
    fs.appendFileSync(params.logPath, "[" + new Date().toISOString() + "] " + line + "\n", {
      mode: 0o600,
    });
  } catch {
    // Best effort only.
  }
}
`})),R,it=e((()=>{R=String.raw`
function initialTriageAction() {
  return { kind: "triage", phase: "reserved", lifetime: { kind: "native", unit: params.serviceRecovery.unit, scope: params.scopeUnit, placement: { kind: "pending" } } };
}
function acquireManagedUpdateLease() {
  const result = leaseStore.acquire(params.updateLeaseKey, params.updateLeaseOwner,
    params.action === "triage" ? initialTriageAction() : { kind: "update" }, params.triageTransition);
  if (result.kind === "acquired") {
    managedUpdateLease = result.lease;
    if (params.action === "triage") nativePlacement = result.lease;
  }
  return { acquired: result.kind === "acquired", owner: result.owner };
}
function bindManagedUpdateLeaseToProcess(pid, expectedPayload, action, argv) {
  if (!managedUpdateLease || expectedPayload && managedUpdateLease.payload !== expectedPayload) return false;
  const next = leaseStore.bind(managedUpdateLease, pid, action, argv);
  if (!next) return false;
  managedUpdateLease = next;
  return true;
}
function hasManagedUpdateLease() { return managedUpdateLease && leaseStore.owns(managedUpdateLease); }
function ownsManagedUpdateLease() {
  return hasManagedUpdateLease() && (managedUpdateLease.executor.pid === process.pid ||
    (activeCommand?.pid === managedUpdateLease.executor.pid &&
      leaseStore.isProcessIdentityCurrent(managedUpdateLease.executor, activeCommand.exitCode === null && activeCommand.signalCode === null)));
}
function releaseManagedUpdateLease() {
  const lease = managedUpdateLease;
  if (!lease) return;
  try {
    if (lease.action.kind === "triage") leaseStore.settle(lease, "closing");
    else leaseStore.release(lease);
  } catch (error) { appendLog("managed handoff release failed: " + String(error)); }
  managedUpdateLease = null;
}
`.trim()})),z,at=e((()=>{z=String.raw`
async function inspectSystemdService(unit, deadline) {
  const result = await runServiceCommand(
    "systemctl",
    [
      "--user",
      "show",
      unit,
      "--property=Id,LoadState,ActiveState,MainPID,ExecMainStartTimestampMonotonic,InvocationID,FragmentPath",
    ],
    undefined,
    deadline,
  );
  if (result.code !== 0) return null;
  return parseSystemdProperties(result.stdout);
}

async function inspectTriageScope() {
  const result = await runServiceCommand("systemctl", [
    "--user",
    "show",
    params.scopeUnit,
    "--property=Id,LoadState,ActiveState,PartOf,CanStart,KillMode,ControlGroup,InvocationID",
  ]);
  const scope = parseSystemdProperties(result.stdout);
  const membership = fs.readFileSync("/proc/self/cgroup", "utf8");
  if (
    result.code !== 0 ||
    scope.Id !== params.scopeUnit ||
    scope.LoadState !== "loaded" ||
    scope.ActiveState !== "active" ||
    scope.CanStart !== "no" ||
    scope.KillMode !== "control-group" ||
    !scope.PartOf?.split(/\s+/).includes(params.serviceRecovery.unit) ||
    !/^[a-f0-9]{32}$/i.test(scope.InvocationID || "") ||
    !scope.ControlGroup ||
    !procCgroupMembershipMatches(membership, scope.ControlGroup) ||
    !hasManagedUpdateLease()
  ) {
    throw new Error("automatic triage native scope ownership could not be verified");
  }
  const action = managedUpdateLease.action;
  if (action.lifetime.placement.kind === "attached" && action.lifetime.placement.invocation !== scope.InvocationID) {
    throw new Error("automatic triage native scope was replaced");
  }
  return scope;
}

let nativePlacement;
async function admitTriageScope() {
  const primary = await inspectSystemdService(params.serviceRecovery.unit);
  if (
    !primary ||
    primary.Id !== params.serviceRecovery.unit ||
    primary.LoadState !== "loaded" ||
    (params.triageTransition
      ? !params.primaryFragment || primary.FragmentPath !== params.primaryFragment
      : primary.ActiveState !== "active" ||
        primary.MainPID !== String(params.parentPid) ||
        !parentIdentityCurrent())
  ) {
    throw new Error(
      "automatic triage primary ownership changed before native admission; run openclaw triage manually",
    );
  }
  const scope = await inspectTriageScope();
  if (
    (!params.triageTransition &&
      !parentIdentityCurrent()) ||
    !bindManagedUpdateLeaseToProcess(
      process.pid,
      undefined,
      { ...managedUpdateLease.action, lifetime: { ...managedUpdateLease.action.lifetime, placement: { kind: "attached", invocation: scope.InvocationID } } },
    )
  ) {
    throw new Error("automatic triage owner changed during admission");
  }
  nativePlacement = managedUpdateLease;
}

let triageClosing = false;
function stopTriageScope() {
  if (params.action !== "triage") return;
  if (triageClosing) return;
  triageClosing = true;
  // Retain the captured native placement when a stale lease is replaced. Native
  // membership plus invocation fencing must never stop the replacement's scope.
  const placement = nativePlacement ?? managedUpdateLease;
  releaseManagedUpdateLease();
  if (placement) {
    try { leaseStore.stopNative(placement, true); }
    catch (error) { appendLog("automatic triage native cleanup failed: " + String(error)); }
  }

}
`.trim()}));function isForegroundGmailRunArgv(e){return Ae(e,3).join(` `)===`webhooks gmail run`}function isNativeHookRelayArgv(e){let{commandPath:t}=j(e);return t[0]===`hooks`&&t[1]===`relay`}function shouldKeepNativeHookRelayInProcess(e,t){return t!==`win32`&&isNativeHookRelayArgv(e)}function isTerminalInteractiveRespawnArgv(e){let t=j(e);return t.hasHelpOrVersion?!1:t.primary===null||B.has(t.primary)}function shouldSkipStartupEnvironmentRespawnForArgv(e,t=process.platform){let n=j(e);return n.hasHelpOrVersion||isForegroundGmailRunArgv(e)||shouldKeepNativeHookRelayInProcess(e,t)||n.primary===`gateway`&&s(e)}var B,ot=e((()=>{Le(),ke(),Ie(),B=/* @__PURE__ */ new Set([`tui`,`terminal`,`chat`])}));function normalizeWindowsArgv(e,t={}){if((t.platform??process.platform)!==`win32`||e.length<2)return e;let normalizeCandidate=e=>e.replace(V,``).replace(/^['"]+|['"]+$/g,``).trim().replace(/^\\\\\\?\\/,``),basename=e=>e.split(/[\\/]/).pop()??e,n=normalizeCandidate(t.execPath??process.execPath),r=i(n),a=i(basename(n)),isExecPath=e=>{if(!e)return!1;let t=normalizeCandidate(e);if(!t)return!1;let n=i(t),o=basename(n);return n===r||o===a||o===`node.exe`},o=[...e];for(;isExecPath(o[1]);)o.splice(1,1);return o}var V,st=e((()=>{o(),V=new RegExp(String.raw`[\u0000-\u001f\u007f]`,`g`)})),ct=e((()=>{$e.platform})),lt=e((()=>{ct()}));function pathModuleForPlatform(e){return e===`win32`?P.win32:P.posix}function resolveCliRespawnCommand(e){let t=pathModuleForPlatform(e.platform??process.platform).basename(e.execPath).toLowerCase();return t===`volta-shim`||t===`volta-shim.exe`?`node`:e.execPath}function buildCliRespawnPlan(e={}){let t=e.argv??process.argv,n=e.env??process.env,r=e.execArgv??process.execArgv,i=e.execPath??process.execPath,a=e.platform??process.platform,o=a===`win32`?normalizeWindowsArgv(t,{platform:a,execPath:i}):t,invocation=e=>te({execPath:resolveCliRespawnCommand({execPath:i,platform:a}),entryPath:o[1],args:o.slice(2),execArgv:e,env:s});if(shouldSkipStartupEnvironmentRespawnForArgv(o,a)||g(n.OPENCLAW_NO_RESPAWN))return null;let s={...n};ee(s.NODE_EXTRA_CA_CERTS)||delete s.NODE_EXTRA_CA_CERTS;let c=[...r],l=!1;if(a===`win32`)c.some(e=>e===`--stack-size`||e.startsWith(`--stack-size=`)||e===`--stack_size`||e.startsWith(`--stack_size=`))||(c.unshift(H),l=!0);else{let t=e.autoNodeExtraCaCerts??Ne({env:n,execPath:i,includeDarwinDefaults:!1}).NODE_EXTRA_CA_CERTS;t&&!g(n.OPENCLAW_NODE_EXTRA_CA_CERTS_READY)&&!s.NODE_EXTRA_CA_CERTS&&(s.NODE_EXTRA_CA_CERTS=t,n.NODE_EXTRA_CA_CERTS===void 0&&(s[Me]=`1`),l=!0)}if(!l)return null;let u=invocation(c);return{command:u.command,argv:u.args,env:u.env,detachForProcessTree:a!==`win32`&&!isTerminalInteractiveRespawnArgv(t)}}var H,ut=e((()=>{o(),f(),je(),ot(),st(),ie(),lt(),H=`--stack-size=8192`}));async function assertManagedHandoffServiceRuntime(e,t){if(!e)return;let n;try{n=e===`launchd`?await(await import(`./worker-chunk-T1PNoYwrqgwDVLtfmj7L5e842.mjs`)).readLaunchAgentProgramArguments(t,{requireEffective:!0}):e===`systemd`?await(await import(`./worker-chunk-T1PNoYwrqgwDVLtfmj7L5e836.mjs`)).readSystemdServiceExecStart(t,{requireEffective:!0}):await(await import(`./worker-chunk-T1PNoYwrqgwDVLtfmj7L5e845.mjs`)).readScheduledTaskCommand(t,{requireEffective:!0})}catch(e){console.warn(`[update] Could not inspect the managed service: ${String(e)}`),n=null}let r=n?.programArguments??[],i=r[0],a=r.indexOf(`gateway`),o=r[a-1];if(!i||!l(i)||a<2||!o||!P.isAbsolute(o)||!/\.(?:[cm]?js|ts)$/iu.test(o))throw new w(`managed-service-handoff-failed`,`The Gateway's saved Node executable ${JSON.stringify(process.execPath)} is unavailable. Automatic runtime replacement requires a directly launched Node service; wrapper recovery requires its installation owner to repair the wrapper's runtime first. ${U}`);let s=fe(i,{env:t,useCache:!1});if(s&&(await N(s,t)).status!==`supported`)throw new ManagedHandoffServiceRuntimeUnavailableError(s);return s}async function resolveManagedHandoffNodeExecutable(e,t){if(de(process.execPath,{env:e}))return process.execPath;let n=await assertManagedHandoffServiceRuntime(t,e);if(n)return n;let r=await Ge({env:e});if(r?.status===`supported`&&r.path)return r.path;for(let t of(e.PATH??``).split(P.delimiter).filter(P.isAbsolute)){let n=x(`node`,t,e,{useCache:!1});if(n&&(await N(n,e)).status===`supported`)return n}throw new ManagedHandoffNodeUnavailableError}function prepareManagedHandoffCliRuntime(e,t,n){let r=e[0]===n||/^(?:node|bun)(?:\.exe)?$/iu.test(P.basename(e[0]??``)),i=r?[e[0],...e.slice(1+_(e[0]).length)]:e,a=r?buildCliRespawnPlan({argv:i,env:t,execArgv:[],execPath:e[0]}):null,o=r?a?.argv.slice(0,a.argv.length-i.length+1)??[]:void 0;return a&&(e[0]=a.command),{nodeExecArgv:o,readyEnv:a?.env??t}}var U,ManagedHandoffNodeUnavailableError,ManagedHandoffServiceRuntimeUnavailableError,W=e((()=>{M(),a(),Ke(),ut(),b(),m(),U="Inspect the service with `openclaw gateway status --deep` and refresh its definition under the installation owner (for a standard OpenClaw-managed service: `openclaw gateway install --force`). Then retry the update. The serving Gateway has not been stopped.",ManagedHandoffNodeUnavailableError=class extends w{constructor(){super(`managed-service-handoff-failed`,`The Gateway's Node executable ${JSON.stringify(process.execPath)} was removed and no compatible replacement was found. Install a supported Node. ${U}`),this.name=`ManagedHandoffNodeUnavailableError`}},ManagedHandoffServiceRuntimeUnavailableError=class extends w{constructor(e){super(`managed-service-handoff-failed`,`The Gateway's service executable ${JSON.stringify(e)} is unavailable. ${U}`),this.name=`ManagedHandoffServiceRuntimeUnavailableError`}}}));function hasForegroundUpdatePaths(e,t){return h(se(t))===e.stateDatabasePath&&h(oe(t,r(t)))===e.configPath}var dt=e((()=>{ae(),le(),re()})),G,ft=e((()=>{G=String.raw`
function parentIdentityState() {
  return leaseStore.inspectProcessIdentity({ pid: params.parentPid, startIdentity: params.parentStartIdentity }, params.parentPid === process.ppid && !process.stdin.destroyed && !process.stdin.readableEnded);
}
function parentIdentityCurrent() {
  return parentIdentityState() === "live";
}

function verifiedParentIsLive() {
  let state = parentIdentityState();
  if (state === "unknown" && process.platform === "win32") {
    state = parentIdentityState();
  }
  if (state === "mismatch") throw new Error("managed update parent process identity changed");
  if (state === "unknown" && isPidAlive(params.parentPid))
    throw new Error("Cannot verify the update parent process identity. Retry the update.");
  return state === "live";
}

async function activateTransferredGateway() {
  await waitForTransferredRestartDelay();
  // Validation has its own budget. The shutdown reserve starts only at activation.
  params.parentExitDeadlineAt = Date.now() + params.parentExitTimeoutMs;
  await parkGatewayService();
  if (requiresRequesterAcknowledgement && !transferPrepared)
    throw new Error("Profile update has no accepted park operation");
  while (isPidAlive(params.parentPid)) {
    if (!ownsManagedUpdateLease()) throw new Error("managed update activation ownership lost");
    if (!verifiedParentIsLive()) break;
    if (Date.now() >= params.parentExitDeadlineAt) {
      try { process.kill(params.parentPid, "SIGKILL"); } catch {}
      throw new Error("managed update parent exit exceeded the activation deadline");
    }
    await sleep(Math.min(25, Math.max(0, params.parentExitDeadlineAt - Date.now())));
  }
  await finishGatewayServicePark();
}
`})),K,pt=e((()=>{K=String.raw`async function restoreGatewayService(reason, decision = params.recovery, childStatus, previousGeneration = false, updaterStopped = false, beforeStart = () => {}, requireHealthRpc = false) {
  if (managedUpdateLease?.action.kind !== "update" || !ownsManagedUpdateLease()) return false;
  let expectedRevision;
  const record = (restored) => recordManagedUpdateOutcome(
    restored ? reason : "managed-service-handoff-restore-failed", restored, childStatus, expectedRevision,
  );
  const refuse = async (message) => {
    if (message) appendLog(message);
    await record(false);
    return false;
  };
  if (decision?.serviceRestartSafe !== true || !decision.version) {
    return refuse("recovery refused: original runtime identity could not be verified");
  }
  const expectedVersion = decision.version;
  const expectedBuildId = decision.buildId;
  const recovery = params.serviceRecovery;
  let restored = false;
  let serviceRunning;
  let servicePid;
  const ownsRecovery = () => {
    try {
      return ownsManagedUpdateLease() && fs.realpathSync(params.installLink ?? installedRoot) === installedRoot;
    }
    catch { return false; }
  };
  const runOwned = (...args) => ownsRecovery()
    ? runServiceCommand(...args) : Promise.resolve({ code: 1, stdout: "", stderr: "recovery ownership lost" });
  const restart = () => runOwnedUpdateCommand("recovery", params.recoveryCommandArgv.map(installedPath),
    params.recoveryTimeoutMs, params.cwd, previousGeneration
      ? { ...process.env, OPENCLAW_ALLOW_OLDER_BINARY_DESTRUCTIVE_ACTIONS: "1" } : process.env);
  if (!ownsRecovery()) return false;
  // Activation may consume or replace the notification. Annotate only the
  // observed revision; notification persistence never decides recovery safety.
  if (updaterStopped) {
    const stop = readGatewayStop();
    if (stop?.runId !== params.runId || stop.started)
      return refuse("recovery refused: Gateway stop intent was superseded");
  }
  if (childStatus) expectedRevision = await recordManagedUpdateOutcome(reason, undefined, childStatus);
  if (recovery?.kind === "systemd") {
    if (!updaterStopped && (!pendingServiceStop || (await pendingServiceStop).code !== 0)) {
      return refuse("recovery refused: exact systemd stop did not complete");
    }
    const parked = await inspectSystemdService(recovery.unit);
    // A Gateway that exits non-zero during the stop (KillMode=mixed) settles the unit
    // into ActiveState=failed with the parked identity retained; that is still the
    // exact parked generation and recovery stays safe. An owned candidate boot can
    // advance inactive-unit metadata. Only a verified full-generation rollback
    // permits recovering that later stopped invocation.
    if (!parked || parked.Id !== recovery.unit || parked.LoadState !== "loaded" ||
      (parked.ActiveState !== "inactive" && parked.ActiveState !== "failed") ||
      parked.MainPID !== "0" || !(updaterStopped || previousGeneration || isParkedSystemdGeneration(parked, true)) ||
      !ownsRecovery()) {
      return refuse("recovery refused: parked systemd service identity changed or stop is incomplete");
    }
    beforeStart();
    const started = childStatus
      ? await restart()
      : await runOwned("systemctl", ["--user", "start", recovery.unit]);
    const current = ownsRecovery() && await inspectSystemdService(recovery.unit);
    const pid = /^[1-9]\d*$/.test(current?.MainPID || "") ? Number(current.MainPID) : undefined;
    serviceRunning = current && current.Id === recovery.unit
      ? current.ActiveState === "active" && isPidAlive(pid) : undefined;
    servicePid = serviceRunning ? pid : undefined;
    restored = !started.signal && started.code === 0 && Boolean(current && current.Id === recovery.unit &&
      current.LoadState === "loaded" && current.ActiveState === "active" &&
      /^[1-9]\d*$/.test(current.MainPID || "") && current.MainPID !== String(params.parentPid) &&
      isPidAlive(Number(current.MainPID)) &&
      /^[1-9]\d*$/.test(current.ExecMainStartTimestampMonotonic || "") &&
      current.ExecMainStartTimestampMonotonic !== parkedServiceGeneration);
  } else if (recovery?.kind === "launchd") {
    try {
      const target = "gui/" + recovery.uid + "/" + recovery.label;
      // The recovery budget is elapsed time; a wall-clock step must not extend or
      // truncate it. Spawns still receive an epoch deadline because they share the
      // cross-process parent-exit contract consumed by runServiceCommand.
      const recoveryBudget = createMonotonicBudget(params.recoveryTimeoutMs);
      const run = (args) =>
        runOwned("launchctl", args, undefined, recoveryBudget.commandDeadlineAt());
      const before = await run(["print", target]);
      if (before.code === 0) {
        const pid = parseLaunchctlJob(before.stdout, target).runtime.pid;
        if (pid && pid !== params.parentPid) {
          return refuse("recovery refused: launchd service has another process generation");
        }
      } else if (!isLaunchdNotLoaded(before)) {
        return refuse();
      }
      beforeStart();
      if (childStatus) {
        const restarted = await restart();
        // The guarded CLI owns its restart deadline; identity inspection gets a fresh probe budget.
        const current = ownsRecovery()
          ? await runOwned("launchctl", ["print", target]) : null;
        const pid = current?.code === 0
          ? parseLaunchctlJob(current.stdout, target).runtime.pid : 0;
        serviceRunning = current?.code === 0 ? Boolean(pid && isPidAlive(pid)) : undefined;
        servicePid = serviceRunning ? pid : undefined;
        restored = !restarted.signal && restarted.code === 0 && Boolean(pid && pid !== params.parentPid && serviceRunning);
      } else {
        const enabled = await run(["enable", target]);
        let kickstarted = false;
        for (let inspection = enabled; enabled.code === 0 && recoveryBudget.remainingMs() > 0;) {
          inspection = await run(["print", target]);
          if (inspection.code === 0) {
            const pid = parseLaunchctlJob(inspection.stdout, target).runtime.pid;
            if (pid !== params.parentPid && isPidAlive(pid)) {
              restored = true;
              servicePid = pid;
              break;
            }
            // launchd retains the old label until its ExitTimeOut-bounded teardown completes.
            if (pid === params.parentPid) {
              await sleep(Math.min(500, recoveryBudget.remainingMs()));
              continue;
            }
            if (kickstarted) break;
            kickstarted = true;
            beforeStart();
            inspection = await run(["kickstart", target]);
          } else if (isLaunchdNotLoaded(inspection)) {
            beforeStart();
            inspection = await run(["bootstrap", "gui/" + recovery.uid, recovery.plistPath]);
          } else break;
          if (inspection.code === 0) continue;
          const detail = inspection.stderr || inspection.stdout;
          if (inspection.code === 130 ||
            /already exists in domain|operation already in progress|bootstrap failed: 37/i.test(detail)) continue;
          if (kickstarted && isLaunchdNotLoaded(inspection)) continue;
          if (!/bootstrap failed: 5|input\/output error/i.test(detail)) break;
          await sleep(Math.min(500, recoveryBudget.remainingMs()));
        }
        serviceRunning = restored;
      }
    } catch (error) {
      // Invalid native identity must refuse recovery, never retry it through the outer failure handler.
      return refuse("recovery refused: " + (error instanceof Error ? error.message : String(error)));
    }
  } else if (recovery?.kind === "schtasks") {
    beforeStart();
    restored = (updaterStopped ? await restart() : await runOwned("schtasks.exe", ["/Run", "/TN", recovery.taskName])).code === 0;
  }
  // Manager liveness survives a failed readiness probe, but version facts require
  // the new process to answer; never reuse the pre-activation runtime identity.
  runLedger?.recordUpdateRunVerification(params.runId, {
    serviceRunning, pid: servicePid, runningVersion: undefined, runningBuildId: undefined, versionMatch: undefined,
    readyz: undefined, coreReady: undefined, settled: undefined, channelsReady: undefined, pluginErrors: undefined,
  });
  if (restored) {
    try {
      const { waitForGatewayUpdateRecovery } = await import(pathToFileURL(installedPath(params.recoveryModulePath)).href);
      if (!ownsRecovery()) throw new Error("managed update recovery ownership was lost");
      const health = await waitForGatewayUpdateRecovery(expectedVersion, expectedBuildId, params.recoveryTimeoutMs, requireHealthRpc);
      // Candidates predating the marker can still prove an authenticated health call:
      // only the RPC hello supplies a boot ID, and any refusal after hello is reported.
      const legacyAuthenticatedHealth = health.healthRpcVerified === undefined && Boolean(health.gatewayBootId) &&
        !health.probeError && !health.authenticationError && !health.protocolMismatch && !health.operatorScopeWarning;
      restored = ownsRecovery() && health.healthy === true &&
        (!requireHealthRpc || health.healthRpcVerified === true || legacyAuthenticatedHealth) &&
        health.runtime?.status === "running" && health.gatewayVersion === expectedVersion &&
        (!expectedBuildId || health.gatewayBuildId === expectedBuildId);
      if (restored && serviceStoppedAtMs !== undefined) serviceDowntimeMs = Math.max(0, Date.now() - serviceStoppedAtMs);
      runLedger?.recordUpdateRunVerification(params.runId, {
        serviceRunning: health.runtime?.status === "running",
        pid: typeof health.runtime?.pid === "number" ? health.runtime.pid : undefined,
        runningVersion: health.gatewayVersion ?? undefined,
        runningBuildId: health.gatewayBuildId ?? undefined,
        versionMatch: health.gatewayVersion === expectedVersion && (!expectedBuildId || health.gatewayBuildId === expectedBuildId),
        settled: restored,
        channelsReady: restored && !health.channelProbeErrors?.length,
        pluginErrors: health.activatedPluginErrors?.map((error) => JSON.stringify(error)) ?? [],
      });
    } catch (error) {
      appendLog("Gateway recovery readiness failed: " + String(error));
      restored = false;
    }
  }
  appendLog("gateway service recovery " + (restored ? "succeeded (readiness and runtime identity verified)" : "failed"));
  const recorded = await record(restored);
  if (!recorded) {
    appendLog("managed update restoration result could not be durably recorded");
  }
  return restored;
}
`})),q,J=e((()=>{u(),q=`managed-handoff-runtime.mjs`,d.managedHandoffRuntime,d.managedHandoffPostgresBridge})),Y,mt=e((()=>{Y=String.raw`
let sentinelRequestId = 0;
let pendingSentinel;
process.on("message", (message) => {
  if (!pendingSentinel || message?.type !== "handoff-sentinel" || message.requestId !== pendingSentinel.id) return;
  const pending = pendingSentinel;
  pendingSentinel = undefined;
  clearTimeout(pending.timer);
  if (message.error) pending.reject(new Error(message.error));
  else pending.resolve(message.result);
});
process.on("disconnect", () => {
  if (!pendingSentinel) return;
  const pending = pendingSentinel;
  pendingSentinel = undefined;
  clearTimeout(pending.timer);
  pending.reject(new Error("Parent sentinel owner disconnected before its reply"));
});
process.channel?.unref();

async function runSentinelOperation(operation) {
  if (!ownsManagedUpdateLease()) throw new Error("Managed handoff sentinel lease lost");
  if (params.stateEngine !== "postgres") {
    const db = openStateDatabase();
    // Unavailable inspection adds no context; a failed query still ends triage.
    if (!db && operation.kind === "inspect") return { kind: "unavailable" };
    if (!db) throw new Error("Managed handoff sentinel database unavailable");
    try {
      if (operation.kind === "inspect") return inspectManagedHandoffSentinelRowSync(db, operation.input);
      return leaseStore.transact(db, () => {
        assertStateDatabaseWriteAllowed(db);
        if (!ownsManagedUpdateLease()) throw new Error("Managed handoff sentinel lease lost");
        return recordManagedHandoffSentinelOutcomeRowSync(db, operation.input);
      });
    } finally {
      db.close();
    }
  }
  const request = { operation, databaseIdentity: params.updateLeaseDatabaseIdentity, helper: managedUpdateLease.helper };
  if (process.connected && parentIdentityCurrent()) {
    return new Promise((resolve, reject) => {
      const id = ++sentinelRequestId;
      pendingSentinel = { id, resolve, reject, timer: setTimeout(() => {
        pendingSentinel = undefined;
        reject(new Error("Parent sentinel owner did not reply"));
      }, 10000) };
      process.send({ type: "handoff-sentinel", requestId: id, request });
    });
  }
  const inputPath = path.join(params.cwd, "sentinel-operation.json");
  const resultPath = path.join(params.cwd, "sentinel-result.json");
  try {
    fs.writeFileSync(inputPath, JSON.stringify({ modulePath: terminalRuntimePath, request, resultPath }), { mode: 0o600 });
    const exit = await runOwnedUpdateCommand("sentinel", [process.execPath, ...params.runtimeArgs, "--input-type=module", "-e",
      'import fs from "node:fs"; import { pathToFileURL } from "node:url"; try { const { modulePath, request, resultPath } = JSON.parse(fs.readFileSync(process.argv[1], "utf8")); const { runManagedHandoffSentinelChild } = await import(pathToFileURL(modulePath).href); const result = await runManagedHandoffSentinelChild(request); fs.writeFileSync(resultPath, JSON.stringify(result), { mode: 0o600 }); } catch { console.error("Shared-state sentinel operation unavailable; inspect PostgreSQL and Gateway availability."); process.exitCode = 1; }', inputPath], params.recoveryTimeoutMs);
    if (exit.signal || exit.code !== 0) throw new Error("Installed runtime could not record the shared-state notice");
    return JSON.parse(fs.readFileSync(resultPath, "utf8"));
  } finally {
    fs.rmSync(inputPath, { force: true });
    fs.rmSync(resultPath, { force: true });
  }
}

function sentinelIdentity() {
  return { handoffId: params.handoffId, runId: params.runId, root: params.updateLeaseKey };
}

`})),X,ht=e((()=>{xe(),J(),mt(),X=Y+String.raw`
let triageFailure;
let runLedger;
let runOutcome;
let closedUpdateResult;
let handoffFailure;
let terminalRuntimePath = params.recoveryModulePath;
let serviceStoppedAtMs, serviceDowntimeMs;
let recoveryObservation;
// pnpm replaces the versioned root behind its stable package link. Interrupted recovery
// follows the link, so installed commands and modules come from the generation it names.
let installedRoot = params.updateLeaseKey;
const installedPath = (file) => file.startsWith(params.updateLeaseKey + path.sep)
  ? installedRoot + file.slice(params.updateLeaseKey.length) : file;

// Child JSON is untyped. Keep malformed supplied reasons reportable before
// typed classification, sentinel publication, and terminal recording consume them.
function parseManagedUpdateResult(output) {
  let result;
  try { result = JSON.parse(output); } catch { return null; }
  if (Object.hasOwn(result ?? {}, "reason") && typeof result.reason !== "string") result.reason = "managed-service-handoff-failed";
  return result;
}

async function observeUnrecordedRecovery() {
  if (!triageFailure || typeof triageFailure.restored === "boolean" || !ownsManagedUpdateLease()) return;
  const previous = closedUpdateResult?.steps?.findLast((step) => step.name === "gateway recovery verification");
  if (previous) {
    triageFailure.restored = previous.exitCode === 0 && !previous.failureFacts?.length;
    return;
  }
  const startedAt = Date.now();
  let verified = false;
  let code = "gateway-probe-failed";
  let detail = terminationRequested ? "Gateway recovery verification was cancelled."
    : !params.serviceRecovery ? (params.foregroundOrigin
      ? "Foreground Gateway serving health remains unverified by its current owner."
      : "Gateway serving health remains unverified by its external service owner.")
    : closedUpdateResult?.recovery?.reason || "Recovery runtime identity is unavailable.";
  let verification;
  // A pre-activation refusal leaves the original service untouched. Observe that
  // generation without granting restart authority or claiming candidate activation.
  if (!terminationRequested && params.serviceRecovery && !restorationArmed && params.recovery?.version) {
    try {
      const { waitForGatewayUpdateRecovery } = await import(pathToFileURL(params.recoveryModulePath).href);
      if (!ownsManagedUpdateLease()) return;
      const health = await waitForGatewayUpdateRecovery(params.recovery.version, params.recovery.buildId, Math.min(params.recoveryTimeoutMs, 3000));
      if (!ownsManagedUpdateLease()) return;
      const running = health.runtime?.status === "running";
      const versionMatch = health.gatewayVersion === params.recovery.version &&
        (!params.recovery.buildId || health.gatewayBuildId === params.recovery.buildId);
      verified = running && versionMatch && health.healthy === true;
      verification = {
        serviceRunning: running ? true : health.runtime?.status === "stopped" ? false : undefined,
        pid: typeof health.runtime?.pid === "number" ? health.runtime.pid : undefined,
        runningVersion: health.gatewayVersion ?? undefined,
        runningBuildId: health.gatewayBuildId ?? undefined,
        versionMatch, settled: health.healthy === true, coreReady: health.healthy === true,
      };
      code = health.runtime?.status === "stopped" ? "service-not-running"
        : !running ? "gateway-probe-failed" : !versionMatch ? "version-mismatch" : "gateway-readiness-unverified";
      detail = verified ? "Original Gateway is verified serving." : "Original Gateway serving health was not verified: " + code;
    } catch (error) {
      detail = "Original Gateway recovery probe failed.";
      appendLog(detail + " " + String(error));
    }
  }
  triageFailure.restored = verified;
  triageFailure.recoveryReason = verified ? undefined : detail;
  recoveryObservation = {
    verification,
    step: {
      name: "gateway recovery verification", command: "gateway verification", cwd: params.updateLeaseKey,
      durationMs: Math.max(0, Date.now() - startedAt), exitCode: verified ? 0 : 1,
      ...(!verified ? { failureFacts: [{ check: "gateway-recovery", code, message: detail }] } : {}),
    },
  };
}

async function finishManagedUpdateRun() {
  try { await observeUnrecordedRecovery(); }
  catch (error) {
    appendLog("Gateway recovery observation could not complete: " + String(error));
  }
  if (!runLedger || !runOutcome) return;
  if (foregroundParked && runOutcome.status === "succeeded") return;
  if (!ownsManagedUpdateLease()) throw new Error("managed update terminal writer lost its current claim");
  const childFailure = closedUpdateResult?.steps?.find((step) => step.exitCode !== 0 && !step.advisory);
  const childDetail = childFailure?.failureFacts?.find((fact) => fact.message)?.message ?? childFailure?.diagnostics?.[0];
  const failureDetail = closedUpdateResult?.reason
    ? closedUpdateResult.reason + (childDetail ? ": " + childDetail : "")
    : handoffFailure;
  const terminalResult = {
    ...runOutcome,
    ...(closedUpdateResult ? { reason: closedUpdateResult.reason ?? runOutcome.reason, after: closedUpdateResult.after } : {}),
    diagnostics: {
      steps: [...(closedUpdateResult?.steps ?? []), ...(recoveryObservation ? [recoveryObservation.step] : [])],
      recovery: closedUpdateResult?.recovery,
      verification: recoveryObservation?.verification ?? closedUpdateResult?.verification,
      ...(handoffFailure && runOutcome.status === "failed" ? { failure: { step: "managed-service-handoff", detail: failureDetail, exitCode: 1 } } : {}),
    },
    ...(serviceDowntimeMs !== undefined ? { downtimeMs: serviceDowntimeMs } : {}),
  };
  if (!updaterStarted) { recordRunWarnings(runLedger); await runLedger.finishUpdateRun(params.runId, terminalResult); }
  else {
    // Doctor may have advanced the schema. A new process loads the candidate's
    // entire module graph; a cache-busted import would retain old DB readers.
    const leaseRuntime = path.join(params.cwd, "runtime", ${JSON.stringify(q)});
    const payload = JSON.stringify([fs.existsSync(terminalRuntimePath) ? terminalRuntimePath : leaseRuntime, params.runId, terminalResult, [...runWarnings],
      leaseRuntime,
      params.updateLeaseDatabaseIdentity, params.updateLeaseKey, params.handoffId, managedUpdateLease.helper]);
    // Child diagnostics can exceed argv limits. The private helper directory owns
    // this short-lived transfer file, which terminal cleanup removes with its inputs.
    const terminalPath = path.join(params.cwd, "terminal-result.json");
    fs.writeFileSync(terminalPath, payload, { mode: 0o600 });
    const exit = await runOwnedUpdateCommand("finalize", [process.execPath, ...params.runtimeArgs, "--input-type=module", "-e",
      'import { readFileSync } from "node:fs"; import { pathToFileURL } from "node:url"; const [modulePath, runId, result, warnings, leaseRuntime, databaseIdentity, root, owner, helper] = JSON.parse(readFileSync(process.argv[1], "utf8")); const { finishUpdateRun, recordUpdateRunDiagnostic, recordUpdateRunStep } = await import(pathToFileURL(modulePath).href); const { createManagedHandoffLeaseStore } = await import(pathToFileURL(leaseRuntime).href); const store = createManagedHandoffLeaseStore({ databasePath: databaseIdentity.databasePath, existingIdentity: databaseIdentity }); const current = store.read(root); const lease = current.kind === "current" ? current.lease : null; if (!lease || lease.owner !== owner || lease.executor.pid !== process.pid || JSON.stringify(lease.helper) !== JSON.stringify(helper) || !(store.isProcessIdentityCurrent(lease.executor) || (process.connected && store.acceptParentBoundExecutor(lease)))) throw new Error("managed update terminal writer lost its current claim"); for (const [step, detail] of warnings) { try { if (recordUpdateRunDiagnostic) recordUpdateRunDiagnostic(runId, detail, undefined, step); else recordUpdateRunStep(runId, {step,status:"completed",detail,endedAtMs:Date.now()}); } catch {} } await finishUpdateRun(runId, result);',
      terminalPath], params.recoveryTimeoutMs);
    if (exit.signal || exit.code !== 0) throw new Error("recovery runtime could not finalize the update run");
  }
  runOutcome = undefined;
}

async function captureManagedUpdateResult() {
  if (fs.existsSync(params.triageContextPath)) {
    triageFailure = { ...triageFailure, reason: closedUpdateResult?.reason ?? "managed-service-handoff-failed" };
    return true;
  }
  try {
    const result = await runSentinelOperation({ kind: "inspect", input: sentinelIdentity() });
    if (!result.sentinel) return false;
    const payload = result.sentinel.payload;
    triageFailure = { ...triageFailure, payload, reason: payload.stats?.reason || "managed-service-handoff-failed" };
    return true;
  } catch (error) {
    // SQLite read failures end diagnostics at their cleanup boundary. Remote
    // transport failure keeps the direct child's bounded diagnostic context.
    if (params.stateEngine !== "postgres") throw error;
    appendLog("Update notice could not be inspected; service recovery retains its local lease.");
    return false;
  }
}

async function recordManagedUpdateOutcome(reason, restored, completedStatus, expectedRevision) {
  if (!ownsManagedUpdateLease()) return false;
  handoffFailure = reason;
  reason = closedUpdateResult?.reason ?? reason;
  let metaFile;
  try { metaFile = JSON.parse(fs.readFileSync(params.metaPath, "utf8")); } catch {}
  let run;
  try { run = runLedger?.getUpdateRun(params.runId); } catch {}
  if (reason === "managed-service-handoff-cancelled" && run?.reason &&
      run.steps.some((step) => step.step === "requested" && step.status === "failed")) reason = run.reason;
  const meta = resolveUpdateRestartNoticeMeta(run, metaFile?.version === 1 ? metaFile.meta : {});
  const status = (reason === "managed-service-handoff-cancelled" || completedStatus === "skipped") && restored !== false ? "skipped" : "error";
  runOutcome = { status: status === "error" ? "failed" : "skipped", reason };
  const fallbackPayload = {
    kind: "update", status, ts: Date.now(), message: meta.note,
    stats: { mode: "unknown", root: params.updateLeaseKey, handoffId: params.handoffId,
      ...(params.runId ? { runId: params.runId } : {}), reason, steps: [], durationMs: 0 },
    ...(meta.sessionKey ? { sessionKey: meta.sessionKey } : {}),
    ...(meta.threadId ? { threadId: meta.threadId } : {}),
    ...(meta.deliveryContext ? { deliveryContext: meta.deliveryContext } : {}),
  };
  if (status === "error") triageFailure ??= { payload: fallbackPayload, reason };
  if (triageFailure && typeof restored === "boolean") triageFailure.restored = restored;
  if (!shouldPublishUpdateRestartNotice(run, meta)) return true;
  try {
    const result = await runSentinelOperation({ kind: "record", input: {
      ...sentinelIdentity(), reason, restored, completedStatus,
      expectedRevision: typeof expectedRevision === "number" ? expectedRevision : undefined,
      foreground: Boolean(params.foregroundOrigin), fallbackPayload, triageHint: params.triageHint,
      serviceKind: params.serviceRecovery?.kind ?? "foreground", handoffFailure,
    } });
    if (result.kind === "refused") {
      appendLog("Update notice changed or belongs to another handoff; it was not replaced.");
      return false;
    }
    if (result.sentinel && triageFailure) triageFailure.payload = result.sentinel.payload;
    return result.sentinel?.revision ?? true;
  } catch (error) {
    // Remote transport errors can contain connection details; keep those private.
    appendLog(params.stateEngine === "postgres"
      ? "Update notice could not be recorded; service recovery retains its local lease. Inspect PostgreSQL and Gateway availability."
      : "failed to write update sentinel failure: " + (error && error.stack ? error.stack : String(error)));
    return null;
  }
}

function stagedRuntimePath() {
  return path.join(params.cwd, "runtime", ${JSON.stringify(q)});
}

function shouldRecoverInterruptedUpdater(signal, result) {
  if (!params.runId || params.foregroundOrigin) return false;
  // A finalizer deadline, like a killed updater, enters verified interrupted recovery.
  const finalizerTimedOut = !signal && result?.status === "error" &&
    result.reason === ${JSON.stringify(Se)} && !result.recovery?.dataAtRisk;
  if (!signal && result && !finalizerTimedOut) return false;
  return restorationArmed || readManagedHandoffGatewayStop()?.runId === params.runId;
}

// Post-core repair may advance the state schema past this helper's staged reader.
// A fresh process loads the installed candidate's whole module graph per call.
function createInstalledRuntimeLedger(modulePath) {
  const call = (name, args) => {
    const out = require("node:child_process").spawnSync(process.execPath, [...params.runtimeArgs, "--input-type=module", "-e",
      'import { pathToFileURL } from "node:url"; const [modulePath, name, args] = JSON.parse(process.argv[1]); const value = await (await import(pathToFileURL(modulePath).href))[name](...args); process.stdout.write(JSON.stringify(value ?? null));',
      JSON.stringify([modulePath, name, args])], { encoding: "utf8", timeout: params.recoveryTimeoutMs, maxBuffer: 16 * 1024 * 1024 });
    if (out.status !== 0) throw new Error("installed runtime ledger " + name + " failed: " + String(out.stderr || out.error || "").slice(-400));
    return JSON.parse(out.stdout || "null") ?? undefined;
  };
  return Object.fromEntries(["adoptUpdateRun", "finishUpdateRun", "getUpdateRun", "listUpdateRuns", "recordUpdateRunStep", "recordUpdateRunVerification"]
    .map((name) => [name, (...args) => call(name, args)]));
}

function readGatewayStop() {
  // Only the installed-runtime ledger lists runs; before post-core repair the staged reader
  // matches the schema. An older installed candidate may not export the listing.
  if (!runLedger?.listUpdateRuns) return readManagedHandoffGatewayStop();
  try { return findUpdateGatewayStop(runLedger.listUpdateRuns({ limit: 100 })); }
  catch (error) {
    appendLog("installed runtime could not list update history; using the staged reader: " + String(error));
    return readManagedHandoffGatewayStop();
  }
}

async function recoverInterruptedUpdater() {
  const reason = "managed-service-handoff-interrupted";
  terminalRuntimePath = stagedRuntimePath();
  try {
    const assertCurrent = () => {
      if (!ownsManagedUpdateLease()) throw new Error("managed update recovery ownership was lost");
      if (params.installLink && fs.realpathSync(params.installLink) !== installedRoot)
        throw new Error("Active pnpm generation changed during interrupted recovery");
    };
    const updaterStopped = !restorationArmed;
    const assertPendingStop = () => {
      const stop = readGatewayStop();
      if (stop?.runId !== params.runId || stop.started)
        throw new Error("Gateway stop intent was superseded by a later running service");
    };
    assertPendingStop();
    if (params.installLink) installedRoot = fs.realpathSync(params.installLink);
    const recovered = await recoverInterruptedManagedUpdate({
      root: params.updateLeaseKey, installedRoot, runId: params.runId, owner: params.updateLeaseOwner,
      databaseIdentity: params.updateLeaseDatabaseIdentity, original: params.recovery,
      originalIdentity: originalInstallationIdentity, timeoutMs: params.recoveryTimeoutMs,
      assertCurrent,
      finalize: async () => {
        // Recovery verified this installation before finalization. Repair can
        // advance its schema even when it fails, so terminal writes must follow it.
        terminalRuntimePath = installedPath(params.recoveryModulePath);
        const repair = await runOwnedUpdateCommand("repair", params.finalizeCommandArgv.map(installedPath),
          params.recoveryTimeoutMs, params.cwd, { ...process.env, OPENCLAW_UPDATE_RUN_HANDOFF: "1" });
        let repaired;
        try { repaired = JSON.parse(repair.updaterOutput); } catch {}
        assertCurrent();
        if (repair.signal || repair.code !== 0 || repaired?.coreUpdate !== "completed" ||
          !["ok", "warning"].includes(repaired.status)) {
          throw new Error("Interrupted update post-core repair did not complete");
        }
        runLedger = createInstalledRuntimeLedger(terminalRuntimePath);
        return runLedger.getUpdateRun(params.runId);
      },
    });
    terminalRuntimePath = installedPath(params.recoveryModulePath);
    const restored = await restoreGatewayService(
      recovered.status === "rolled-back" ? "managed-service-handoff-cancelled" : reason,
      recovered.recovery, updaterStopped || recovered.status === "succeeded" ? "error" : undefined,
      false, updaterStopped, assertPendingStop, true,
    );
    if (!restored) throw new Error("Recovered runtime could not restore Gateway readiness and identity");
    runOutcome = { status: recovered.status, reason: recovered.status === "succeeded"
      ? "managed-service-handoff-recovered" : reason,
      after: { version: recovered.recovery.version, buildId: recovered.recovery.buildId } };
    if (recovered.warning) {
      appendLog(recovered.warning);
      runWarnings.set("warning:plugin-cohort-recovery", recovered.warning);
      runOutcome.nextAction = "openclaw update repair";
    }
    runLedger.recordUpdateRunStep(params.runId, { step: "managed-service-handoff-recovery", status: "completed",
      detail: recovered.status === "succeeded" ? "Succeeded with recovery after the updater exited without a result." : "Cancelled activation; original Gateway restored.", endedAtMs: Date.now() });
    triageFailure = undefined;
    finalExitCode = recovered.status === "succeeded" ? 0 : 1;
  } catch (error) {
    const detail = String(error) + "; run openclaw update repair and openclaw gateway status --deep";
    appendLog(detail);
    runWarnings.set("warning:gateway-availability", detail);
    await recordManagedUpdateOutcome(reason, false);
    if (runOutcome) runOutcome.nextAction = "openclaw update repair; openclaw gateway status --deep";
    finalExitCode = 1;
  }
}

`}));function resolveManagedHandoffCommandEnv(e,t,n){let r={...e,...ge(S(e)),[Ue]:t,OPENCLAW_UPDATE_RUN_HANDOFF:`1`,...n?{[He]:n}:{}};for(let e of _e)Z.has(e)||delete r[e];return qe({processEnv:r,invocationCwd:process.cwd()})}async function admitManagedHandoffSupervisor(e,t,n=process.env){if(e===`schtasks`)throw new w(`managed-service-handoff-failed`,`This Gateway runs as a Windows Scheduled Task, and updates started from the Gateway (Control UI, chat, or automatic updates) cannot finish there yet: stopping the task also ends the updater, which would leave the task disabled and the Gateway stopped. Nothing was changed. Update from a PowerShell or Command Prompt window that you opened yourself, not one started by the Gateway: ${p(`openclaw update`,n)}`);return e===`systemd`?admitSystemdUpdate(t,n):void 0}async function admitSystemdUpdate(e,t=process.env,r){let i=r===void 0?await Be(t):r;if(i?.kind!==`system`&&i?.kind!==`dueling`)return;let a=i.system.unitName,o=`sudo systemctl restart ${y(a)}`,s=E(e);try{await F.access(s,F.constants.W_OK|F.constants.X_OK)}catch(e){let{uid:r}=await F.stat(s),i=n({entryPath:P.join(s,`openclaw.mjs`),execArgv:[],args:[`update`,`--yes`,`--no-restart`]}),a=Xe([i.command,...i.args],S(t),{env:t});throw new w(`managed-service-handoff-failed`,`System-scope Gateway package update cannot write its install root ${s}. Install as its owning account: sudo -u ${y(`#${r}`)} -- ${a}. Then run: ${o}`,{cause:e})}return`System-scope Gateway service ${a} requires an operator restart. Package updates do not stop or restart this service. After the update, run: ${o}`}function observeManagedServiceUpdateHandoffClose(e,t){let n=!1,r=Qe(e=>{e===`system-update-settled
`&&(n=!0)});return t.stdout.on(`data`,r),new Promise(i=>{t.once(`close`,()=>{t.stdout.off(`data`,r),e.settled=n&&t.exitCode!==null&&t.signalCode===null,i()})})}function resolveGatewayServiceRecovery(e,t){if(e===`systemd`)return{kind:`systemd`,unit:`${k(t)}.service`};if(e===`launchd`){let e=Oe(t);return{kind:`launchd`,uid:typeof process.getuid==`function`?process.getuid():501,label:e,plistPath:Fe(t)}}if(e===`schtasks`)return{kind:`schtasks`,taskName:t.OPENCLAW_WINDOWS_TASK_NAME?.trim()||ne(t.OPENCLAW_PROFILE)}}var Z,Q,gt=e((()=>{f(),v(),Ye(),ue(),M(),Je(),ce(),De(),Pe(),Ve(),A(),he(),ve(),We(),D(),Ze(),Z=/* @__PURE__ */ new Set([`OPENCLAW_LAUNCHD_LABEL`,`OPENCLAW_SYSTEMD_UNIT`,`OPENCLAW_WINDOWS_TASK_NAME`]),Q=`system-update-settled
`})),$,_t=e((()=>{$=String.raw`function assertStateDatabaseWriteAllowed(database) {
  if (
    !params.stateDatabasePath ||
    typeof params.stateDatabasePath !== "string" ||
    (!database && !fs.existsSync(params.stateDatabasePath))
  ) {
    return;
  }
  const ownsDatabase = !database;
  let db = database;
  if (!db) {
    const sqlite = require("node:sqlite");
    db = new sqlite.DatabaseSync(resolveImmutableSqliteFileUri(params.stateDatabasePath), {
      readOnly: true,
    });
  }
  try {
    if (ownsDatabase) {
      db.exec("PRAGMA query_only = ON; PRAGMA trusted_schema = OFF;");
    }
    assertOpenClawStateWriteAllowed({ database: db, databasePath: params.stateDatabasePath });
  } finally {
    if (ownsDatabase) {
      db.close();
    }
  }
}

function openStateDatabase() {
  if (!params.stateDatabasePath || typeof params.stateDatabasePath !== "string") {
    return null;
  }
  let db = null;
  try {
    assertStateDatabaseWriteAllowed();
    const sqlite = require("node:sqlite");
    fs.mkdirSync(path.dirname(params.stateDatabasePath), { recursive: true, mode: 0o700 });
    db = new sqlite.DatabaseSync(params.nodeSqliteLocation);
    db.exec("PRAGMA busy_timeout = 5000;");
    leaseStore.transact(db, () => {
      assertStateDatabaseWriteAllowed(db);
      db.exec(extractSqliteTableSchema(OPENCLAW_STATE_SCHEMA_SQL, "gateway_restart_sentinel", {
        endMarker: "ON gateway_restart_sentinel(ts DESC, sentinel_key);",
      }));
      const columns = new Set(
        db
          .prepare("PRAGMA table_info(gateway_restart_sentinel)")
          .all()
          .map((row) => row.name),
      );
      for (const column of [
        "delivery_channel",
        "delivery_to",
        "delivery_account_id",
        "message",
        "continuation_json",
        "doctor_hint",
        "stats_json",
      ]) {
        if (!columns.has(column))
          db.exec("ALTER TABLE gateway_restart_sentinel ADD COLUMN " + column + " TEXT;");
      }
      for (const suffix of ["", "-wal", "-shm"]) {
        try {
          fs.chmodSync(params.stateDatabasePath + suffix, 0o600);
        } catch {}
      }
    });
    return db;
  } catch (err) {
    try {
      db?.close();
    } catch {}
    appendLog(
      "failed to open restart sentinel database: " + (err && err.stack ? err.stack : String(err)),
    );
    return null;
  }
}


`}));async function assertManagedServiceUpdateHandoffRoot(e){let t=E(e.expectedRoot),n=e.executingRoot?E(e.executingRoot):null,r=n!==null&&E(e.root)===n;if(!(r&&t===n)){if(r&&e.postCore){let[e,r]=await Promise.all([T(t),T(n)]);if(e&&r&&e.ownerRoot===r.ownerRoot&&E(r.packageRoot)===n)return}throw Error(`Managed update handoff root mismatch: expected ${e.expectedRoot}, running from ${e.root}.`)}}var vt=e((()=>{Te(),D()}));export{rt as A,I as B,prepareManagedHandoffCliRuntime as C,R as D,at as E,readHandoffStartupFailure as F,formatManagedServiceUpdateCommand as I,tt as L,writeSystemdHandoffEnvironment as M,describeManagedHandoffBlocker as N,it as O,nt as P,resolveManagedServiceCliArgv as R,W as S,z as T,et as V,pt as _,Q as a,hasForegroundUpdatePaths as b,gt as c,resolveManagedHandoffCommandEnv as d,X as f,K as g,J as h,_t as i,resolveSystemdHandoffLauncher as j,L as k,observeManagedServiceUpdateHandoffClose as l,q as m,vt as n,admitManagedHandoffSupervisor as o,ht as p,$ as r,admitSystemdUpdate as s,assertManagedServiceUpdateHandoffRoot as t,resolveGatewayServiceRecovery as u,G as v,resolveManagedHandoffNodeExecutable as w,dt as x,ft as y,resolveUpdateCliArgv as z};