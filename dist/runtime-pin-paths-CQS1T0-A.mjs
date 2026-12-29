import{r as resolveStateDir}from"./state-dir-BQota40b.mjs";import path from"node:path";
//!src/daemon/runtime-pin-paths.ts
function resolveDaemonRuntimePinStorePath(e){return path.join(resolveStateDir(e),`control`,`services.sqlite`)}export{resolveDaemonRuntimePinStorePath as t};