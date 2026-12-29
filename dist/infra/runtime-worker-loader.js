import{isMainThread}from"node:worker_threads";
//!src/infra/runtime-worker-loader.mjs
await import(import.meta.resolve(isMainThread?`tsx`:`tsx/esm`));export{};