import{n as e}from"./worker-chunk-Dg_qD-QxNq6UGLr0T1ChTz.mjs";import{aL as t,gL as n,wI as r,yL as i}from"./worker-chunk-IzF82AFkPp5cprhpDjfNoa.mjs";import{rLt as a,tLt as o}from"./worker-chunk-PjhBOMQfkvSgxNF7qO5VtU.mjs";import{a as s}from"./worker-chunk-kfEdtJsKxP1rkLdTwAEahs.mjs";import{n as c,r as l}from"./worker-chunk-LR1LdZODYEDlWEuWTUVY_G.mjs";import{c as u,o as d}from"./worker-chunk-yv4vPx4WDsG9oUC2BAwii2.mjs";import{createHash as f}from"node:crypto";var p,m,h,g,_,v=e((()=>{r(),u(),s(),o(),l(),p=JSON.stringify({version:1,baseCommit:null,entries:[]}),`${f(`sha256`).update(p).digest(`hex`)}`,m=268435456,String.raw`
const fs = require("node:fs");
const path = require("node:path");
const cp = require("node:child_process");
const { pipeline } = require("node:stream/promises");
const { Transform } = require("node:stream");
const [root, baseCommit, packPath] = process.argv.slice(1);
${c}
const report = (history) => process.stdout.write(JSON.stringify({baseCommit, ...history}));
(async () => {
  const view = createWorkerGitView(root, baseCommit, path.dirname(packPath));
  if (!view) {
    report({headCommit: baseCommit, descendsFromBase: false, unavailableReason: "worker Git repository is not a standalone checkout"});
    return;
  }
  try {
    const { env } = view;
    const git = (args) => cp.spawnSync("git", args, {cwd:env.GIT_COMMON_DIR, env, encoding:"utf8"});
    const head = git(["rev-parse", "--verify", "HEAD^{commit}"]);
    if (head.status !== 0) throw new Error("Worker Git HEAD is unavailable");
    const headCommit = head.stdout.trim();
    if (!/^[a-f0-9]{40}(?:[a-f0-9]{24})?$/.test(headCommit)) throw new Error("Invalid worker Git HEAD");
    const ancestry = git(["merge-base", "--is-ancestor", baseCommit, headCommit]);
    // A rewritten worker can have pruned the dispatch commit; it cannot be adopted.
    if (ancestry.status !== 0 && ancestry.status !== 1 && ancestry.status !== 128) throw new Error("Worker Git ancestry is unavailable");
    const descendsFromBase = ancestry.status === 0;
    let unavailableReason;
    if (descendsFromBase && headCommit !== baseCommit) {
      // Objects absent from a partial clone fail here instead of being fetched.
      const child = cp.spawn("git", ["pack-objects", "--revs", "--stdout"], {cwd:env.GIT_COMMON_DIR, env, stdio:["pipe","pipe","pipe"]});
      let bytes = 0;
      let stderr = "";
      child.stderr.on("data", chunk => { stderr = (stderr + chunk).slice(-4096); });
      const exit = new Promise((resolve, reject) => {
        child.on("error", reject);
        child.on("close", code => code === 0 ? resolve() : reject(new Error("Worker Git pack failed: " + stderr)));
      });
      child.stdin.end(headCommit + "\n^" + baseCommit + "\n");
      const writePack = pipeline(child.stdout, new Transform({transform(chunk, encoding, callback) {
        bytes += chunk.length;
        callback(bytes > ${m} ? new Error("Worker Git pack exceeds its byte limit") : null, chunk);
      }}), fs.createWriteStream(packPath, {flags:"wx", mode:0o600}));
      try {
        await Promise.all([exit, writePack]);
      } catch (error) {
        child.kill("SIGKILL");
        // Git can exit before the output stream has opened its file.
        await Promise.allSettled([exit, writePack]);
        fs.rmSync(packPath, {force:true});
        unavailableReason = (error instanceof Error ? error.message : String(error)).slice(0, 512);
      }
    }
    report({headCommit, descendsFromBase, unavailableReason});
  } finally {
    view.close();
  }
})().catch(reportFailure);
/** @param {unknown} error */
function reportFailure(error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
`,h=n().regex(/^sha256:[a-f0-9]{64}$/u),g=n().min(1).max(1024).refine(e=>!e.includes(`\0`)),_=i([a({direction:t(`publication`),token:g,inputToken:g,inputManifestRef:h,inputDigest:h,sourceUrl:n().url(),targetUrl:n().url(),targetCommit:n().regex(/^[a-f0-9]{40}$/u),gitToken:g,checkpointGitHistory:d.optional()}),a({direction:t(`download`),token:g,manifestRef:h,seedKey:n().regex(/^[a-f0-9]{64}$/u).optional(),attachments:t(!0).optional(),checkpointBaseManifestRef:h.optional(),checkpointGitHistory:d.optional()}).refine(e=>(e.seedKey===void 0||e.attachments===void 0)&&(e.checkpointBaseManifestRef===void 0||e.attachments===void 0&&e.seedKey===void 0)&&(e.checkpointGitHistory===void 0||e.checkpointBaseManifestRef!==void 0)),a({direction:t(`upload`),token:g,baseManifestRef:h,resultVersion:t(2).optional(),referenceManifestRef:h,publicationBaseCommit:n().regex(/^[a-f0-9]{40}$/u).optional()})])}));export{_ as n,v as r,m as t};