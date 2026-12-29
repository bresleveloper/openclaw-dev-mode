import{randomUUID}from"node:crypto";
//!src/agents/bash-tools.exec-auto-review-state.ts
function createExecAutoReviewId(e,t){return`guardian:${t?randomUUID():e}`}export{createExecAutoReviewId as t};