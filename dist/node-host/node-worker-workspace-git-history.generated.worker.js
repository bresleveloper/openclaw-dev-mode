import{createRequire}from"node:module";
//!src/node-host/node-worker-workspace-git-history.generated.worker.mjs
const require=createRequire(import.meta.url);process.argv.splice(1,1);const fs=require("node:fs");const path=require("node:path");const cp=require("node:child_process");const{pipeline}=require("node:stream/promises");const{Transform}=require("node:stream");const[root,baseCommit,packPath]=process.argv.slice(1);function createWorkerGitView(e,t,n,r){const i=require("node:fs");const a=require("node:path");const o=a.join(e,`.git`);const kind=e=>{const t=i.lstatSync(a.join(o,e),{throwIfNoEntry:false});return!t?`missing`:t.isDirectory()?`directory`:t.isFile()?`file`:`other`};if(!(kind(`.`)===`directory`&&kind(`objects`)===`directory`&&kind(`refs`)===`directory`&&kind(`HEAD`)===`file`&&[`commondir`,`objects/info/alternates`,`objects/info/http-alternates`].every(e=>kind(e)===`missing`)&&[`objects/pack`,`objects/info`,`reftable`].every(e=>kind(e)!==`file`&&kind(e)!==`other`)&&[`packed-refs`,`shallow`].every(e=>kind(e)!==`directory`&&kind(e)!==`other`)))return void 0;if(!/^[a-f0-9]{40}(?:[a-f0-9]{24})?$/.test(t))throw new Error(`Invalid admitted Git base`);const s=t.length===64;const c=kind(`reftable`)===`directory`;const l=process.platform===`win32`?`NUL`:`/dev/null`;const u=i.mkdtempSync(a.join(n,`git-view-`));const close=()=>i.rmSync(u,{recursive:true,force:true});try{for(const e of[`objects`,`refs`,`reftable`])if(kind(e)===`directory`)i.symlinkSync(a.join(o,e),a.join(u,e),process.platform===`win32`?`junction`:`dir`);for(const e of[`packed-refs`,`shallow`])if(kind(e)===`file`)i.copyFileSync(a.join(o,e),a.join(u,e));i.writeFileSync(a.join(u,`config`),`[core]
	repositoryformatversion = `+(s||c||r?1:0)+`
	bare = false
	longpaths = true
	hooksPath = `+JSON.stringify(l)+`
	fsmonitor = false
[gc]
	auto = 0
[maintenance]
	auto = false
[protocol]
	allow = never
[credential]
	helper =
[http]
	followRedirects = false
[extensions]
`+(s?`	objectFormat = sha256
`:``)+(c?`	refStorage = reftable
`:``)+(r?`	partialClone = origin
[remote "origin"]
	url = `+JSON.stringify(r)+`
	promisor = true
	partialclonefilter = blob:none
`:``));const t=Object.fromEntries(Object.entries(process.env).filter(([e])=>!e.toUpperCase().startsWith(`GIT_`)));Object.assign(t,{GIT_DIR:o,GIT_COMMON_DIR:u,GIT_WORK_TREE:e,GIT_CONFIG_GLOBAL:l,GIT_CONFIG_SYSTEM:l,GIT_CONFIG_NOSYSTEM:`1`,GIT_ATTR_NOSYSTEM:`1`,GIT_NO_REPLACE_OBJECTS:`1`,GIT_NO_LAZY_FETCH:`1`,GIT_ALLOW_PROTOCOL:``,GIT_TERMINAL_PROMPT:`0`,GIT_OPTIONAL_LOCKS:`0`,...r?{GIT_SHALLOW_FILE:a.join(o,`shallow`)}:{}});return{env:t,close}}catch(e){close();throw e}}const report=e=>process.stdout.write(JSON.stringify({baseCommit,...e}));(async()=>{const e=createWorkerGitView(root,baseCommit,path.dirname(packPath));if(!e){report({headCommit:baseCommit,descendsFromBase:false,unavailableReason:`worker Git repository is not a standalone checkout`});return}try{const{env:t}=e;const git=e=>cp.spawnSync(`git`,e,{cwd:t.GIT_COMMON_DIR,env:t,encoding:`utf8`});const n=git([`rev-parse`,`--verify`,`HEAD^{commit}`]);if(n.status!==0)throw new Error(`Worker Git HEAD is unavailable`);const r=n.stdout.trim();if(!/^[a-f0-9]{40}(?:[a-f0-9]{24})?$/.test(r))throw new Error(`Invalid worker Git HEAD`);const i=git([`merge-base`,`--is-ancestor`,baseCommit,r]);if(i.status!==0&&i.status!==1&&i.status!==128)throw new Error(`Worker Git ancestry is unavailable`);const a=i.status===0;let o;if(a&&r!==baseCommit){const e=cp.spawn(`git`,[`pack-objects`,`--revs`,`--stdout`],{cwd:t.GIT_COMMON_DIR,env:t,stdio:[`pipe`,`pipe`,`pipe`]});let n=0;let i=``;e.stderr.on(`data`,e=>{i=(i+e).slice(-4096)});const a=new Promise((t,n)=>{e.on(`error`,n);e.on(`close`,e=>e===0?t():n(/* @__PURE__ */ new Error(`Worker Git pack failed: `+i)))});e.stdin.end(r+`
^`+baseCommit+`
`);const s=pipeline(e.stdout,new Transform({transform(e,t,r){n+=e.length;r(n>268435456?/* @__PURE__ */ new Error(`Worker Git pack exceeds its byte limit`):null,e)}}),fs.createWriteStream(packPath,{flags:`wx`,mode:384}));try{await Promise.all([a,s])}catch(t){e.kill(`SIGKILL`);await Promise.allSettled([a,s]);fs.rmSync(packPath,{force:true});o=(t instanceof Error?t.message:String(t)).slice(0,512)}}report({headCommit:r,descendsFromBase:a,unavailableReason:o})}finally{e.close()}})().catch(reportFailure);function reportFailure(e){console.error(e instanceof Error?e.message:String(e));process.exitCode=1}export{};