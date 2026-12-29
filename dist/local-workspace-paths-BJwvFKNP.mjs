import{r as resolveStateDir}from"./state-dir-BQota40b.mjs";import path from"node:path";import fs from"node:fs/promises";
//!src/gateway/worker-environments/local-workspace-paths.ts
async function localWorkspaceProjectionRoot(e){return path.join(await fs.realpath(resolveStateDir(e)),`worktree-projections`)}export{localWorkspaceProjectionRoot as t};