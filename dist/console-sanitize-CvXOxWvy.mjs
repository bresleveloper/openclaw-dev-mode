//!src/agents/console-sanitize.ts
function sanitizeForConsole(e){const t=e?.trim();if(!t)return;const n=t.replace(/\p{Cc}/gu,e=>`\r
	`.includes(e)?` `:``).replace(/\s+/g,` `).trim();const r=Array.from(n);if(r.length<=200)return n;return`${r.slice(0,200).join(``)}…`}export{sanitizeForConsole as t};