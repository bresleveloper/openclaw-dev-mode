import{n as isTruthyEnvValue}from"./env-FXdC8xj4.mjs";
//!src/infra/gateway-subsystems.ts
const gatewaySubsystems=Object.freeze({portals:!isTruthyEnvValue(process.env.OPENCLAW_DISABLE_PORTALS),nodes:!isTruthyEnvValue(process.env.OPENCLAW_DISABLE_NODES)});export{gatewaySubsystems as t};