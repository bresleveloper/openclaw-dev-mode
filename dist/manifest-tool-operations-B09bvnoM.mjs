//!src/plugins/manifest-tool-operations.ts
function manifestToolPolicyNames(e,t){return[t,...(e.toolMetadata?.[t]?.policyOperations??[]).map(t=>`${e.id}_${t}`)]}export{manifestToolPolicyNames as t};