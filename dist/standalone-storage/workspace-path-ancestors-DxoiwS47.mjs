import{a as e}from"./record-coerce-D-MRJs-O.mjs";import{i as t,r as n,t as r}from"./staged-inputs-DpDHsZ8g.mjs";import{createHash as i}from"node:crypto";import a from"node:path";import{compileFunction as o}from"node:vm";const s=5e4,c=25e4,l=c*4,u=67108864,d=67108864,f=4294967296,p=67108864,m=`WORKSPACE_INVENTORY_BYTE_LIMIT`,h=`OVERSIZED_WORKSPACE_FILE`,g=`Cloud workspace result is too large: `;var WorkspaceResultLimitError=class extends Error{constructor(e){super(`${e} Remove generated dependencies/build output from Git tracking and add it to .gitignore, exclude it from the workspace, or split intentional changes before retrying. Saved workspace files were preserved.`),this.code=`WORKSPACE_RESULT_LIMIT`}};const _=`
const MATERIALIZED_SANDBOX_SKILLS_WORKSPACE = ${JSON.stringify(`.openclaw/sandbox-skills`)};
function isManagedSandboxSkillsPath(relativePath) {
  return (
    relativePath === MATERIALIZED_SANDBOX_SKILLS_WORKSPACE ||
    relativePath.startsWith(MATERIALIZED_SANDBOX_SKILLS_WORKSPACE + "/")
  );
}`,v=[`build/intermediates`,`build/outputs/apk`,`build/outputs/bundle`],y=[`bin/Debug`,`bin/Release`,`obj/Debug`,`obj/Release`],b=[`pnpm`,`agp`,`dotnet`].reduce((e,t)=>e.concat(e.map(e=>[...e,t])),[[]]).toSorted((e,t)=>e.length-t.length),x=[`__pycache__`,`.pytest_cache`,`.mypy_cache`,`.ruff_cache`,`node_modules`,...v,...y],S=[`.artifacts/build-all-cache`,`.artifacts/build-cache-inputs`],C=`.openclaw/.pnpm-store`,w=[[`.npm/_cacache`,`npm cache`,`npm_config_cache`],[`.npm/_logs`,`npm logs`,`npm_config_cache`],[`.cache/pip`,`pip cache`,`PIP_CACHE_DIR`],[`.cache/uv`,`uv cache`,`UV_CACHE_DIR`],[`.pnpm-store`,`pnpm store`,`PNPM_CONFIG_STORE_DIR`],[`.bun/install/cache`,`Bun cache`,`BUN_INSTALL_CACHE_DIR`],[`.cargo/registry`,`Cargo registry cache`,`CARGO_HOME`],[`.cargo/git`,`Cargo Git cache`,`CARGO_HOME`],[`.gradle/caches`,`Gradle cache`,`GRADLE_USER_HOME`],[`.local/share/NuGet/http-cache`,`NuGet HTTP cache`,`NUGET_HTTP_CACHE_PATH`],[`.local/share/NuGet/v3-cache`,`NuGet HTTP cache`,`NUGET_HTTP_CACHE_PATH`],[`.nuget/packages`,`NuGet global packages`,`NUGET_PACKAGES`]];function workspaceToolCacheHint(e){let t=w.find(([t])=>`/${e}/`.includes(`/${t}/`));return t?`\nCache guidance: Directory class: ${t[1]}. Set ${t[2]} to a writable path outside the workspace, move the cache there, and retry recovery.`:``}const T=[...w.map(([e])=>e),`.cache/vitest`,`.cache/bun-transpiler`,`.cache/openclaw/bun`,`.cache/ms-playwright`,`.cache/convex/binaries`,`.local/share/pnpm/store`,`artifacts/task-environment/local/share/pnpm/store`,C,`.openclaw/tools`,`.artifacts/vitest-workers`,`.artifacts/vitest-worker-cache`,`.artifacts/vitest-shard-timings.json`],E=[`.artifacts/dist-artifacts.lock`,`.openclaw/tmp`],D=[`.DS_Store`],O=[`.pyc`,`.pyo`],k=`[0-9a-f]`,A=`openclaw-inbound-`+[k.repeat(8),k.repeat(4),`4${k.repeat(3)}`,`[89ab]${k.repeat(3)}`,k.repeat(12)].join(`-`);function derivedWorkspaceSegmentPattern(e,t){return`(?:^|/)(?:${[...x.filter(n=>(!e||!v.some(e=>e===n))&&(!t||!y.some(e=>e===n))).map(e=>e.replaceAll(`.`,`\\.`)),...D.map(e=>e.replaceAll(`.`,`\\.`)),...O.map(e=>`[^/]*${e.replaceAll(`.`,`\\.`)}`),A].join(`|`)})(?![^/])`}const j=[`dist`,`.cache/openclaw-bun`];function isWorkspaceBuildOutput(e){return j.some(t=>e===t||e.startsWith(t+`/`))}function isIgnoredWorkspaceBuildOutput(e,t){if(!isWorkspaceBuildOutput(e))return!1;let n=e;for(;n;){if(t.has(n)||t.has(n+`/`))return!0;n=n.slice(0,Math.max(0,n.lastIndexOf(`/`)))}return!1}const M=`
${r}
${_}
const DERIVED_WORKSPACE_ROOT_PATHS = ${JSON.stringify(T)};
const PNPM_FALLBACK_STORE_ROOT_PATH = ${JSON.stringify(C)};
const BUILD_CACHE_ROOT_PATHS = ${JSON.stringify(S)};
function isBuildCacheWorkspacePath(relativePath) {
  return BUILD_CACHE_ROOT_PATHS.some((root) => relativePath === root || relativePath.startsWith(root + "/"));
}
function buildCacheInputPaths(paths = []) {
  const retained = new Set();
  for (const entryPath of paths) {
    if (!isBuildCacheWorkspacePath(entryPath)) continue;
    const segments = entryPath.split("/");
    for (let index = 1; index <= segments.length; index++) retained.add(segments.slice(0, index).join("/"));
  }
  return retained;
}
const RUNTIME_WORKSPACE_ROOT_PATHS = ${JSON.stringify(E)};
const DERIVED_WORKSPACE_SEGMENT_RES = ${JSON.stringify([!1,!0].flatMap(e=>[!1,!0].map(t=>derivedWorkspaceSegmentPattern(e,t))))}.map((pattern) => new RegExp(pattern));
function isRuntimeOwnedWorkspacePath(relativePath) {
  return relativePath === ".git" || relativePath.startsWith(".git/") ||
    relativePath.endsWith("/.git") || relativePath.includes("/.git/") ||
    isManagedSandboxSkillsPath(relativePath) || RUNTIME_WORKSPACE_ROOT_PATHS.some(
    (root) => relativePath === root || relativePath.startsWith(root + "/"),
  );
}
function isDerivedWorkspacePath(relativePath, retainedInput, excludeBuildCaches, legacyDerivedEligibilitySubset) {
  if (isRuntimeOwnedWorkspacePath(relativePath)) {
    return true;
  }
  if (retainedInput) {
    return false;
  }
  if (excludeBuildCaches && isBuildCacheWorkspacePath(relativePath)) return true;
  if (DERIVED_WORKSPACE_ROOT_PATHS.some(
    (root) => (root !== PNPM_FALLBACK_STORE_ROOT_PATH || !legacyDerivedEligibilitySubset?.includes("pnpm")) &&
      (relativePath === root || relativePath.startsWith(root + "/")),
  )) {
    return true;
  }
  const legacySegments = (legacyDerivedEligibilitySubset?.includes("agp") ? 2 : 0) +
    (legacyDerivedEligibilitySubset?.includes("dotnet") ? 1 : 0);
  return DERIVED_WORKSPACE_SEGMENT_RES[legacySegments].test(relativePath);
}
function projectWorkspaceEntries(entries, isRetainedInput, excludeBuildCaches = false) {
  const nonemptyDirectories = new Set();
  const retainedParents = new Set();
  const parent = (entryPath) => entryPath.slice(0, Math.max(0, entryPath.lastIndexOf("/")));
  for (const entry of entries) nonemptyDirectories.add(parent(entry.path));
  const eligible = [];
  // Children precede parents in this reverse walk of the sorted inventory.
  // Prune ancestry created only by excluded contents, but retain original empty directories.
  for (let index = entries.length - 1; index >= 0; index -= 1) {
    const entry = entries[index];
    if (
      isDerivedWorkspacePath(entry.path, isRetainedInput(entry.path), excludeBuildCaches) ||
      (entry.type === "directory" && nonemptyDirectories.has(entry.path) && !retainedParents.has(entry.path))
    ) continue;
    eligible.push(entry);
    retainedParents.add(parent(entry.path));
  }
  return eligible.toReversed();
}`,{isDerivedWorkspacePath:N,isRuntimeOwnedWorkspacePath:P,projectWorkspaceEntries:F,buildCacheInputPaths:I}=o(`${M}\nreturn { isDerivedWorkspacePath, isRuntimeOwnedWorkspacePath, projectWorkspaceEntries, buildCacheInputPaths };`)();[...T.map(e=>`/${e}`),...E.map(e=>`/${e}`),...x,...D,...O.map(e=>`*${e}`)],String.raw`
const stagedInputOwnership = new Map();
function isStagedInput(relativePath) {
  const directory = stagedInputPathDirectory(relativePath);
  if (!directory) return false;
  if (stagedInputOwnership.has(directory)) return stagedInputOwnership.get(directory);
  let owned = false;
  let descriptor;
  try {
    let parent = root;
    for (const segment of directory.split("/")) {
      parent = path.join(parent, segment);
      const stats = fs.lstatSync(parent);
      if (!stats.isDirectory() || stats.isSymbolicLink()) return false;
    }
    const marker = path.join(parent, ".gitignore");
    const before = fs.lstatSync(marker);
    if (!before.isFile() || before.nlink !== 1 || before.size !== STAGED_INPUT_GITIGNORE.length) return false;
    descriptor = fs.openSync(marker, fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW | fs.constants.O_NONBLOCK);
    const opened = fs.fstatSync(descriptor);
    if (!opened.isFile() || opened.nlink !== 1 || opened.dev !== before.dev || opened.ino !== before.ino) return false;
    const bytes = Buffer.alloc(STAGED_INPUT_GITIGNORE.length + 1);
    const length = fs.readSync(descriptor, bytes, 0, bytes.length, 0);
    const after = fs.lstatSync(marker);
    owned = after.isFile() && after.nlink === 1 && after.dev === opened.dev && after.ino === opened.ino &&
      after.mtimeMs === opened.mtimeMs && after.ctimeMs === opened.ctimeMs &&
      fs.realpathSync(marker) === marker && length === STAGED_INPUT_GITIGNORE.length &&
      bytes.subarray(0, length).toString("utf8") === STAGED_INPUT_GITIGNORE;
  } catch {
    // An ignored project directory with an absent or unsafe marker is not an input.
  } finally {
    if (descriptor !== undefined) fs.closeSync(descriptor);
    stagedInputOwnership.set(directory, owned);
  }
  return owned;
}`;const L=c*2,R=805306368,z=268435456,B=/^sha256:([a-f0-9]{64})$/u,V=/^[a-f0-9]{40}(?:[a-f0-9]{24})?$/u;var UnsafeWorkspaceManifestPathError=class extends Error{constructor(){super(`Worker workspace manifest contains an unsafe path. Rename invalid paths in the source workspace, then regenerate the result and retry.`)}};function manifestPath(e){if(typeof e!=`string`||!e||!e.isWellFormed()||e.endsWith(`/`)||e.includes(`\\`)||a.posix.isAbsolute(e)||a.posix.normalize(e)!==e||e===`.`||e===`..`||e.startsWith(`../`))throw new UnsafeWorkspaceManifestPathError;return e}function manifestMode(e){if(typeof e!=`number`||!Number.isInteger(e)||e<0||e>511)throw Error(`Worker workspace manifest contains an invalid mode`);return e}function gitFileMode(e){return e&73?493:420}function compareManifestPaths(e,t){return e.path<t.path?-1:+(e.path>t.path)}function createManifestBudget(){let e=0,t=0;return n=>{if(e+=Buffer.byteLength(n.path),t+=n.type===`file`?n.size:n.type===`symlink`?Buffer.byteLength(n.target):0,e>67108864)throw new WorkspaceResultLimitError(`Worker workspace manifest paths exceed their byte limit.`);if(t>4294967296)throw new WorkspaceResultLimitError(`Worker workspace manifest exceeds its eligible byte limit.`)}}function parseRawEntry(t){if(!e(t))throw Error(`Worker workspace manifest contains an invalid entry`);let n=manifestPath(t.path),r=manifestMode(t.mode);if(t.type===`directory`)return{path:n,type:`directory`,mode:r};if(t.type===`file`){if(typeof t.size!=`number`||!Number.isSafeInteger(t.size)||t.size<0||typeof t.sha256!=`string`||!/^[a-f0-9]{64}$/u.test(t.sha256))throw Error(`Worker workspace manifest contains invalid file metadata`);return{path:n,type:`file`,mode:gitFileMode(r),size:t.size,sha256:t.sha256}}if(t.type===`symlink`){if(typeof t.target!=`string`||!t.target||t.target.includes(`\\`)||a.posix.isAbsolute(t.target)||a.win32.parse(t.target).root!==``)throw Error(`Worker workspace manifest contains an unsafe symlink`);let e=`/workspace`,r=a.posix.resolve(a.posix.dirname(`${e}/${n}`),t.target);if(r!==e&&!r.startsWith(`${e}/`))throw Error(`Worker workspace manifest symlink escapes its root`);return{path:n,type:`symlink`,mode:511,target:t.target}}throw Error(`Worker workspace manifest contains an unsupported entry type`)}function validateAndProjectEntries(e,r,i=`current`){if(e.length>25e4)throw new WorkspaceResultLimitError(`Worker workspace manifest has too many entries: ${e.length} files/directories (limit ${c}).`);let a=e.map(parseRawEntry),o=``,s=createManifestBudget(),l=/* @__PURE__ */ new Map;for(let e of a){if(o>=e.path)throw Error(`Worker workspace manifest paths are not unique and sorted`);let t=e.path.lastIndexOf(`/`);if(t>=0&&l.get(e.path.slice(0,t))?.type!==`directory`)throw Error(`Worker workspace manifest entry has a non-directory parent`);s(e),l.set(e.path,e),o=e.path}let u=t(a),d=I(r),f=i===`stored`?a:F(a,e=>d.has(e)||n(e,u),r!==void 0);return{entries:f.filter(e=>e.type!==`directory`),directories:f.filter(e=>e.type===`directory`).map(e=>e.path)}}function serializeWorkerWorkspaceManifest(e,t=`current`){return serializeWorkerWorkspaceManifestDocument(e,t).rawManifest}function serializeWorkerWorkspaceManifestDocument(e,r=`current`){let i=[...(e.directories??[]).map(e=>({path:e,type:`directory`,mode:448})),...e.entries].toSorted(compareManifestPaths),a=t(i),o=I(e.buildCacheInputs),s=r===`stored`?i:F(i,e=>o.has(e)||n(e,a),e.buildCacheInputs!==void 0);if(s.length>25e4)throw new WorkspaceResultLimitError(`Worker workspace manifest has too many entries: ${s.length} files/directories (limit ${c}).`);let l=createManifestBudget(),u=0,d=Buffer.byteLength(JSON.stringify({version:e.version,baseCommit:e.baseCommit,entries:[]}));for(let e of s)if(u+=Buffer.byteLength(JSON.stringify(e)),l(e),d+u+Math.max(0,s.length-1)>67108864)throw new WorkspaceResultLimitError(`Worker workspace manifest exceeds the 64 MiB safety limit.`);return{rawManifest:JSON.stringify({version:e.version,baseCommit:e.baseCommit,entries:s}),entries:s}}function parseWorkerWorkspaceManifest(t,n,r,a=`current`){if(Buffer.byteLength(t)>67108864)throw new WorkspaceResultLimitError(`Worker workspace manifest exceeds the 64 MiB safety limit.`);let o=B.exec(n);if(!o)throw Error(`Worker workspace manifest reference is invalid`);if(i(`sha256`).update(t).digest(`hex`)!==o[1])throw Error(`Worker workspace manifest digest does not match its reference`);let s=JSON.parse(t);if(!e(s))throw Error(`Worker workspace manifest is invalid`);if(s.version!==1||s.baseCommit!==null&&(typeof s.baseCommit!=`string`||!V.test(s.baseCommit))||!Array.isArray(s.entries))throw Error(`Worker workspace manifest has an unsupported shape`);return{version:1,baseCommit:s.baseCommit,...validateAndProjectEntries(s.entries,r,a),...r===void 0?{}:{buildCacheInputs:r}}}function*workspacePathAncestors(e){for(let t=e.indexOf(`/`);t>=0;t=e.indexOf(`/`,t+1))yield e.slice(0,t)}export{WorkspaceResultLimitError as A,u as C,h as D,s as E,g as O,c as S,d as T,isWorkspaceBuildOutput as _,UnsafeWorkspaceManifestPathError as a,p as b,parseWorkerWorkspaceManifest as c,j as d,b as f,P as g,isIgnoredWorkspaceBuildOutput as h,R as i,m as k,serializeWorkerWorkspaceManifest as l,N as m,L as n,gitFileMode as o,I as p,z as r,manifestPath as s,workspacePathAncestors as t,serializeWorkerWorkspaceManifestDocument as u,F as v,f as w,l as x,workspaceToolCacheHint as y};