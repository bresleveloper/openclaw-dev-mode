import{a as redactSecrets}from"./redact-CbBU2DoB.mjs";import{t as sanitizeDiagnosticPayload}from"./payload-redaction-CptBWutf.mjs";
//!src/agents/diagnostic-redaction.ts
function redactAgentDiagnosticPayload(e){return redactSecrets(sanitizeDiagnosticPayload(e))}export{redactAgentDiagnosticPayload as t};