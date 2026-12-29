import{t as FAILOVER_REASONS}from"./failover-reasons-D8j97-g_.mjs";import{Type}from"typebox";
//!packages/gateway-protocol/src/schema/failover-reason.ts
const failoverReasonLiteralSchemas=FAILOVER_REASONS.map(e=>Type.Literal(e));const FailoverReasonSchema=Type.Union(failoverReasonLiteralSchemas);export{FailoverReasonSchema as t};