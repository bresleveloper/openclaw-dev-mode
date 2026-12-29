import{n as getPluginRuntimeExecutionFrame}from"./execution-frame-0qyRfDvO.mjs";
//!src/plugin-sdk/gateway-request-authority.ts
function getGatewayRequestAuthorityV1(){const e=getPluginRuntimeExecutionFrame()?.gatewayScope;return e?.readRequestAuthority?.(e.client)}export{getGatewayRequestAuthorityV1 as t};