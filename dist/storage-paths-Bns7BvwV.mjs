import path from"node:path";
//!src/secrets/storage-paths.ts
function listSecretsDotEnvPaths(e){const t=[path.join(e.stateDir,`.env`),path.join(path.dirname(e.configPath),`.env`)];return[...new Map(t.map(e=>[path.resolve(e),e])).values()]}export{listSecretsDotEnvPaths as t};