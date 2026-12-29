import{d as findErrorProperty}from"./error-CmGjnyNm.mjs";
//!src/agents/cli-runner/exit-usage.ts
const exitUsage=/* @__PURE__ */ new WeakMap;function withCliExitUsage(e,t){if(t)exitUsage.set(e,t);return e}function readCliExitUsage(e){return findErrorProperty(e,e=>e instanceof Error?exitUsage.get(e):void 0)}export{withCliExitUsage as n,readCliExitUsage as t};