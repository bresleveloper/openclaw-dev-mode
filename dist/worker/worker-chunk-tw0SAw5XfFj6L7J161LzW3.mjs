import{n as e}from"./worker-chunk-Dg_qD-QxNq6UGLr0T1ChTz.mjs";import{$G as t,B$ as n,H$ as r,L2 as i,SG as a,eK as o,iS as s,q$ as c,tS as l,xG as u,z$ as d}from"./worker-chunk-IzF82AFkPp5cprhpDjfNoa.mjs";import{Ad as f,Bd as p,Fh as m,Gh as h,Id as g,Ld as ee,Nd as te,ih as ne,rh as _,zd as v}from"./worker-chunk-YmDQBUhbpV6TJYyn5t1-B3.mjs";import{Ws as y,qs as b}from"./worker-chunk-iDWd1O57GMsk8Yul1jc1DT.mjs";import{UXt as x,WXt as S}from"./worker-chunk-GV3TKSpvveh4FI9dIONVKl.mjs";import{CE as C,DE as w,OE as T,wE as E}from"./worker-chunk-7CVRljB5lI-x_9PNZzobX9.mjs";import{r as D,t as O}from"./worker-chunk-ycLRd-ajdRZRaLWu4rb-4I.mjs";import{n as k,o as A}from"./worker-chunk-hJJ0vYOH88ZYmF7nLdK9wi.mjs";import{c as j,d as M,f as N,i as P,r as re,s as F}from"./worker-chunk-LXCGKl5RqyrjEV7dDhiOjY.mjs";import{i as I,l as L,n as R,r as z}from"./worker-chunk-xZQ6JaKIVS7WvxztVO6xsp.mjs";import{n as B,t as V}from"./worker-chunk-soBZuE0rsxy6ZhEuNHsZje.mjs";import{t as H}from"./worker-chunk-mMAnFiwtpk3h0Xb8owShK_.mjs";import{n as U,t as W}from"./worker-chunk-njR6_pOaUdRdnLQhcjIkZL.mjs";import{a as G,i as K,r as q}from"./worker-chunk-Gy7smDAmcy_9K7mfohdvKb.mjs";import{i as J,n as Y,r as X,t as ie}from"./worker-chunk-Nr7CtTMIxxsmDjVUuvAffH.mjs";import Z from"node:path";import Q from"node:fs/promises";async function writeGitReleaseLauncher(e){let t=Z.join(e,C),n=await Q.readFile(t,`utf8`).catch(()=>null),r=n?.match(/^\/\/ OpenClaw launcher format: (\d+)$/m);if(r&&Number(r[1])>=2)return t;if(n!==$){let e=`${t}.${process.pid}`;await Q.writeFile(e,$,{mode:493}),await Q.rename(e,t)}return t}var $,ae=e((()=>{c(),n(),G(),J(),Y(),T(),$=String.raw`#!/usr/bin/env node
// OpenClaw release launcher, written by openclaw update. Services and the CLI on PATH run this file.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const prefix = path.dirname(fileURLToPath(import.meta.url));
const slot = path.join(prefix, "openclaw");
const trialFile = path.join(prefix, "releases", "${E}");
// Only a Gateway run is a start: "openclaw gateway" or "openclaw gateway run", never another
// "gateway" subcommand. The Windows task supervisor only starts the Gateway child, through this
// launcher (it reads the global below), so only the child's starts count. During a trial the
// supervisor runs the trial's previous release: a trial release that fails to load must not take
// the supervisor down with it, since Task Scheduler does not restart a task whose action exits
// with an error, and the supervisor's crash restarts of the child are what count the starts that
// switch back. An unknown value flag
// can make a start look like a subcommand; it is then not counted (accepted). The launcher knows
// only its own state directory: a run for another profile through this install's PATH entry
// ("openclaw --profile x gateway") counts as this install's start (accepted, Ayaan 2026-11-20).
const valueFlags = new Set(${JSON.stringify([...r,...d,q])});
// As the CLI's command-path parser: after "--" every argument is a literal positional.
const positionals = [];
let literal = false;
let informational = false;
for (let i = 2; i < process.argv.length; i++) {
  const arg = process.argv[i];
  if (literal || !arg.startsWith("-")) {
    positionals.push(arg);
  } else if (arg === "--") {
    literal = true;
  } else if (valueFlags.has(arg)) {
    i++;
  } else if (["-h", "--help", "-V", "--version"].includes(arg)) {
    // Help and version requests only print, so they never select a release or count.
    informational = true;
  }
}
const gatewayRun =
  !informational &&
  positionals[0] === "gateway" &&
  (positionals.length === 1 || (positionals.length === 2 && positionals[1] === "run"));
const supervisor = process.argv.includes("${K}");
const counts = gatewayRun && !supervisor;
globalThis[Symbol.for("openclaw.gitReleaseLauncher")] = fileURLToPath(import.meta.url);

// Upgraded state keeps each replaced file as "<file>.pre-<generation>". Restore them
// together: a trial's WAL, journal, SHM or seal must never pair with a restored
// database, so a companion with no preserved predecessor is removed.

function writeTrial(record) {
  const temporary = trialFile + "." + process.pid;
  fs.writeFileSync(temporary, JSON.stringify(record));
  fs.renameSync(temporary, trialFile);
}

// The trial's upgrade plans (owned by src/state/state-upgrade.ts): an interrupted one
// ("<stateDir>/.upgrade-<generation>-*/plan.json") would be finished by the previous release,
// and an applied one (".upgraded-<generation>.json") names files it added with no
// predecessor. Undo those additions and retire both; the suffix restore covers the rest.
${X}

${ie}

function linked(target) {
  return path.resolve(path.dirname(slot), target);
}

finishSwitch();

let trial;
try {
  trial = JSON.parse(fs.readFileSync(trialFile, "utf8"));
} catch {}
// A deferred npm-to-Git switch still has the package that served as its fallback. Keep
// that trial when the operator starts it; older Git targets that cannot settle their
// own trial retain the existing deferred-release behavior.
if (trial?.pending && counts) {
  if (linked(fs.readlinkSync(slot)) === linked(trial.previous)) {
    switchLink(trial.target);
  }
  // A deferred conversion left the 7db69bedeab6-era link on the old release; it now follows.
  const legacySlot = path.join(prefix, "lib", "node_modules", "openclaw");
  if (fs.lstatSync(legacySlot, { throwIfNoEntry: false })?.isSymbolicLink()) {
    const temporary = legacySlot + ".follow-" + process.pid;
    const followText = process.platform === "win32" ? slot : path.relative(path.dirname(legacySlot), slot);
    fs.symlinkSync(followText, temporary, "junction");
    if (process.platform === "win32") {
      fs.rmSync(legacySlot, { force: true });
    }
    fs.renameSync(temporary, legacySlot);
  }
  if (!linked(trial.previous).startsWith(path.join(prefix, "releases") + path.sep)) {
    trial.pending = false;
    writeTrial(trial);
  } else {
    fs.rmSync(trialFile, { force: true });
    trial = undefined;
  }
}
if (trial && counts) {
  if (linked(fs.readlinkSync(slot)) !== linked(trial.target)) {
    fs.rmSync(trialFile, { force: true });
  } else if (trial.attempts >= 2) {
    // State first, link last: until the link moves, an interrupted rollback reruns here.
    // The trial's build names what it replaced; an older trial build used its version.
    // The inventory is recorded before any rename, so a retry still knows a family's
    // already-restored companions and never removes them as the trial's own.
    if (!trial.restoring) {
      trial.restoring = [];
      // File timestamps come from a coarse kernel clock that can trail Date.now() by a tick.
      const since = trial.createdAt - 1000;
      for (const generation of [trial.buildId, trial.version].filter(Boolean)) {
        retirePlans(path.dirname(prefix), generation);
        const suffix = ".pre-" + generation;
        const files = collectPreserved(path.dirname(prefix), suffix, since, 4, []);
        const config = trial.config;
        if (config && !files.includes(config) && (fs.lstatSync(config + suffix, { throwIfNoEntry: false })?.ctimeMs ?? 0) >= since) {
          files.push(config);
        }
        trial.restoring.push({ suffix, files });
      }
      writeTrial(trial);
    }
    for (const { suffix, files } of trial.restoring) {
      restoreState(files, suffix);
    }
    switchLink(trial.previous);
    fs.rmSync(trialFile, { force: true });
    console.error("openclaw: release " + trial.target + " failed to start twice; switched back to " + trial.previous);
  } else {
    writeTrial({ ...trial, attempts: trial.attempts + 1 });
  }
}
// The Windows task supervisor starts each Gateway child with process.argv[1] (older builds) or
// the global above, so argv[1] stays on this launcher: every child is counted and selects a
// pending release. On a live trial the supervisor itself runs the fallback release. Its entry
// still sees itself as the main module through pm_exec_path (src/infra/is-main.ts).
const supervisorEntry =
  supervisor && gatewayRun
    ? path.join(
        trial && !trial.pending && linked(fs.readlinkSync(slot)) === linked(trial.target)
          ? linked(trial.previous)
          : slot,
        "dist",
        "index.js",
      )
    : undefined;
if (supervisorEntry) {
  process.env.pm_exec_path = supervisorEntry;
  process.argv[1] = fileURLToPath(import.meta.url);
} else {
  process.argv[1] = path.join(slot, "dist", gatewayRun ? "index.js" : "entry.js");
}
await import(pathToFileURL(supervisorEntry ?? process.argv[1]).href);
`}));async function createGitReleaseDirs(e){let t=await P(e,`git`);return{releasePrefix:t,releaseRoot:Z.join(t,`openclaw`)}}async function publishGitRelease(e){let n=w(e.prefix),r=Z.dirname(n);await Q.mkdir(r,{recursive:!0});let i=await Q.realpath(r),a=await Q.realpath(e.releaseRoot),o=j(Z.join(i,`openclaw`),a);if(await Q.realpath(Z.resolve(i,o)).catch(()=>null)!==a)throw Error(`The release link text ${o} does not resolve to ${a}; the installation was left unchanged.`);let c=gitReleaseTrialFile(e.prefix),l=await Q.lstat(n).catch(t),u=null;if(l){let t=await re(n);if(t.kind!==`link`)throw Error(`${n} is not a release link; the installation was left unchanged.`);let r=await Q.realpath(Z.resolve(i,t.target)).catch(()=>null);if(e.trial&&r===a)return{previous:null,target:o};u=t.target,await Q.rm(c,{force:!0}),e.pending||await N({slot:n,expected:{identity:t.identity,target:t.target},target:o,assertCurrent:()=>e.assertCurrent?.()})}else{await M(r);let t=Z.join(r,`.openclaw.release-link-${process.pid}-${Date.now()}`);await Q.symlink(o,t,`junction`),e.assertCurrent?.(),await Q.rename(t,n),await s(r)}if(await writeGitReleaseLauncher(e.prefix),e.trial&&u){let t=await z(a),n={target:o,previous:u,version:await A(a)??`unknown`,...t?{buildId:t}:{},config:h(process.env),...e.pending?{pending:!0}:{},createdAt:Date.now(),attempts:0},r=`${c}.${process.pid}`;await Q.writeFile(r,JSON.stringify(n)),await Q.rename(r,c)}return{previous:u,target:o}}async function readGitReleaseTrial(e){let n=await Q.readFile(gitReleaseTrialFile(e),`utf8`).catch(t);return n?JSON.parse(n):null}async function settleGitReleaseTrial(e){let t=e?p(e):null;if(!t)return;let n=await readGitReleaseTrial(t.prefix),linked=e=>Z.resolve(Z.dirname(t.slot),e);n&&linked(n.target)===linked(t.target)&&await Q.rm(gitReleaseTrialFile(t.prefix),{force:!0})}async function readReleaseHead(e){let t=await Q.readFile(Z.join(e,`.git`),`utf8`).catch(()=>``),n=/^gitdir: (.+)$/mu.exec(t)?.[1]?.trim(),r=n?(await Q.readFile(Z.resolve(e,n,`HEAD`),`utf8`).catch(()=>``)).trim():``;return/^[0-9a-f]{40,64}$/u.test(r)?r:null}async function isCheckoutServingCommit(e,t,n){let r=Z.join(e,g,`.leases`);return!t||(await Q.readdir(r).catch(()=>[])).length>0?!1:await I(t)===n}async function verifiesAsGitRelease(e){let t=await L({root:e,sha:await readReleaseHead(e)}),n=await Q.stat(Z.join(e,`dist`,`index.js`)).catch(()=>null);return t.serviceRestartSafe&&n?.isFile()===!0}async function findVerifiedGitRelease(e){let t=Z.join(e.prefix,g),n=new Set(await Promise.all(e.exclude.map(e=>Q.realpath(e).catch(()=>e))));for(let r of await Q.readdir(t).catch(()=>[])){if(r.startsWith(`.`))continue;let i=await Q.realpath(Z.join(t,r,Z.basename(w(e.prefix)))).catch(()=>null);if(i&&!n.has(i)&&await readReleaseHead(i)===e.commit&&await verifiesAsGitRelease(i))return i}return null}async function readGitReleasePlacement(e,t){let n={serving:e.releaseRoot,fallback:e.releaseRoot},r=await readGitReleaseTrial(e.prefix).catch(()=>null),resolve=t=>Q.realpath(Z.resolve(Z.dirname(e.slot),t)).catch(()=>null),leased=t=>D(e.prefix,gitReleaseId(t)).live>0;if(r?.pending&&r.previous===e.target){let t=await resolve(r.target);return t&&t!==e.releaseRoot&&!leased(t)?{...n,unserved:{root:t,selected:!1}}:n}if(!r||r.pending||r.target!==e.target||r.attempts!==0||leased(e.releaseRoot))return n;let i=await resolve(r.previous);if(i===e.releaseRoot)return n;let a={root:e.releaseRoot,selected:!0};if(i&&!ne(Z.join(e.prefix,`releases`),i))return(await Promise.all([`index.js`,`entry.js`].map(e=>Q.stat(Z.join(i,`dist`,e)).catch(()=>null)))).every(e=>e?.isFile())?{serving:i,fallback:i,unserved:a}:{...n,unserved:a,unsafeFallback:{previous:r.previous,reason:`unverified`}};let o=i?await readReleaseHead(i):null,s=!!(i&&o&&await isCheckoutServingCommit(e.prefix,t,o));if(s&&await verifiesAsGitRelease(i))return{serving:i,fallback:i,unserved:a};let c=s?i:e.releaseRoot;return{serving:c,fallback:c,unserved:a,unsafeFallback:{previous:r.previous,reason:i?s?`unverified`:`unproven`:`missing`,...s?{commit:o}:{}}}}async function supersedeUnservedGitRelease(e){let t=e.placement.unserved?.root,n=p(w(e.prefix)),r=n?(await readGitReleasePlacement(n)).unserved:void 0;return!t||r?.root!==t?!1:(await publishGitRelease({prefix:e.prefix,releaseRoot:e.placement.fallback,trial:!1}),!0)}async function collectGitReleases(e){let t=w(e.prefix),n=e.runningRoot===void 0?te({moduleUrl:import.meta.url}):e.runningRoot,r=await Promise.all([...e.keep,...n?[n]:[]].map(e=>Q.realpath(e).catch(()=>e))),i=await V({slot:t,prefix:p(t)?.prefix??e.prefix,keep:r});return i.removed.length>0&&await e.prune(),i}async function waitForGitReleaseSuccessor(e){let t=b(e.signal);t?.throwIfAborted();let readOwner=()=>{try{return S({env:e.serviceEnv,current:!0})}catch{return null}},n=performance.now(),r=Date.now(),o=readOwner();if(o===void 0||o?.state===`dead`)return{status:`no-incumbent`};if(o&&o.port!==e.gatewayPort)return{status:`unverified`};let s=n+35e3,c=n+9e4,l,u,d=e.allowGitReleaseRestartSignal===!0;for(;performance.now()<c;){await a(Math.min(1e3,c-performance.now()),t);let n=readOwner();if(n===void 0||n?.state===`dead`){d=!1;continue}if(!n||n.port!==e.gatewayPort)continue;if(!o){if(![n.listeningAt,n.heartbeatAt].some(e=>e!==void 0&&e<r))continue;o=n}if(n.state===`live`&&n.owner!==o.owner&&(n.pid!==o.pid||n.startedAt!==null&&o.startedAt!==null&&n.startedAt!==o.startedAt))return{status:`changed`};let f=performance.now();if(!(n.state!==`live`||n.pid!==o.pid||n.owner!==o.owner||o.startedAt!==null&&n.startedAt!==o.startedAt)){if(d&&l===void 0&&f>=s){t?.throwIfAborted(),u=n.externalRestartReceipt;try{process.kill(o.pid,`SIGUSR2`)}catch{d=!1;continue}l=f}else l!==void 0&&n.externalRestartReceipt&&n.externalRestartReceipt!==u&&(c=l+U()+i)}}return o?{status:`unverified`,incumbentPid:o.pid}:{status:`unverified`}}var gitReleaseTrialFile,gitReleaseId,oe=e((()=>{m(),y(),u(),l(),o(),x(),H(),ae(),T(),f(),k(),O(),B(),ee(),F(),_(),W(),R(),gitReleaseTrialFile=e=>Z.join(e,g,E),gitReleaseId=e=>Z.basename(v(e)??e)}));export{oe as a,settleGitReleaseTrial as c,waitForGitReleaseSuccessor as d,gitReleaseId as i,supersedeUnservedGitRelease as l,createGitReleaseDirs as n,publishGitRelease as o,findVerifiedGitRelease as r,readGitReleasePlacement as s,collectGitReleases as t,verifiesAsGitRelease as u};