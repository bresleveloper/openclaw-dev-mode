import{p as WRITE_SCOPE,t as ADMIN_SCOPE}from"./operator-scopes-Drv3kmcj.mjs";
//!src/gateway/session-create-permission-default.ts
function resolveAttendedSessionPermissionDefault(e,t){return e===`full`&&!t.includes(`operator.admin`)&&t.includes(`operator.write`)?`workspace`:e}export{resolveAttendedSessionPermissionDefault as t};