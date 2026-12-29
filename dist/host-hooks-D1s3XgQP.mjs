//!src/plugins/host-hooks.ts
function normalizePluginHostHookId(e){return(e??``).trim()}function buildPluginAgentTurnPrepareContext(e){const t=[];const n=[];e.queuedInjections.forEach(e=>{const r=e.text.trim();if(r)(e.placement===`prepend_context`?t:n).push(r)});return{...t.length>0?{prependContext:t.join(`

`)}:{},...n.length>0?{appendContext:n.join(`

`)}:{}}}function normalizeHostHookString(e){return typeof e===`string`?normalizePluginHostHookId(e):``}function normalizeOptionalHostHookString(e){return e===void 0?void 0:normalizeHostHookString(e)}function normalizeHostHookStringList(e){if(e===void 0)return;if(!Array.isArray(e))return null;const t=[];for(const n of e){const e=normalizeOptionalHostHookString(n);if(!e)return null;t.push(e)}return t}export{normalizePluginHostHookId as a,normalizeOptionalHostHookString as i,normalizeHostHookString as n,normalizeHostHookStringList as r,buildPluginAgentTurnPrepareContext as t};