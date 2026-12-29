import{G as collectNestedErrorCandidates}from"./plugin-instance-invocation-noUK33zp.mjs";
//!src/infra/error-graph-internal.ts
function materializeErrorStack(e){try{for(const t of collectNestedErrorCandidates(e))try{if(!(t instanceof Error))continue;try{t.stack=String(t.stack)}catch{t.stack=`Stack trace unavailable: custom formatter failed`}}catch{}}catch{}}function collectSynchronousErrors(e,t){const n=[];for(const r of e)try{t(r)}catch(e){n.push(e)}return n}
//!src/shared/deferred.ts
const promiseWithResolvers=Promise;function createDeferredCore(){return promiseWithResolvers.withResolvers()}export{collectSynchronousErrors as n,materializeErrorStack as r,createDeferredCore as t};