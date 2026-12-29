import{i as ErrorCodes}from"./missing-scope-error-BTfzD6En.mjs";import{p as errorShape}from"./error-codes-ClKMGRoV.mjs";
//!src/gateway/server-methods/chat-abort-descendants.ts
function descendantAbortError(e,t){return e&&e.status!==`ok`?errorShape(ErrorCodes.UNAVAILABLE,`${t} stopped, but descendant cancellation was incomplete: ${e.error}`):void 0}export{descendantAbortError as t};