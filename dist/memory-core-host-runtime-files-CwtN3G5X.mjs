import"./engine-storage-B98pPW1d.mjs";import"./read-file-MmXjEF7I.mjs";
//!packages/memory-host-sdk/src/host/backend-config.ts
const DEFAULT_CITATIONS=`auto`;function resolveMemoryBackendConfig(e){return{backend:`builtin`,citations:e.cfg.memory?.citations??DEFAULT_CITATIONS}}export{resolveMemoryBackendConfig as t};