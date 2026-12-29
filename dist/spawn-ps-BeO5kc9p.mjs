import{r as resolveDiagnosticProcessEnv}from"./process-env-BMQKxoSL.mjs";import{spawnSync}from"node:child_process";
//!src/infra/spawn-ps.ts
function spawnPsSync(e,t){return spawnSync(`ps`,e,{env:resolveDiagnosticProcessEnv(),encoding:`utf8`,killSignal:`SIGKILL`,timeout:t})}export{spawnPsSync as t};