import{n as e}from"./worker-chunk-Dg_qD-QxNq6UGLr0T1ChTz.mjs";import{GQ as t,HQ as n,RQ as r}from"./worker-chunk-IzF82AFkPp5cprhpDjfNoa.mjs";import{n as i,t as a}from"./worker-chunk-Z80TWW7ZJBeiZ_w0uMaWL3.mjs";import{a as o,n as s}from"./worker-chunk-PbYYvc5xTazeQyrUhUgUk7.mjs";function resolveSubagentEntryForToken(e,r){let fail=e=>({reply:s(`⚠️ ${e}`)}),i=t(r);if(!i)return fail(`Missing subagent id.`);let{latest:o,active:c,recent:l}=e;if(i===`last`){let e=o[0];return e?{entry:e}:fail(`Unknown subagent.`)}let u=[...c,...l];if(/^\d+$/.test(i)){let e=u[Number.parseInt(i,10)-1];return e?{entry:e}:fail(`Invalid subagent index: ${i}`)}let match=(e,t)=>{if(e.length>1)return fail(`${t}: ${i}`);let n=e[0];return n?{entry:n}:void 0},matchRun=e=>match(o.filter(t=>[t.runId,t.taskRunId].includes(i)||e&&t.runId.startsWith(i)),e?`Ambiguous run id prefix`:`Ambiguous subagent run id`);if(i.includes(`:`)){let e=o.find(e=>e.childSessionKey===i);return e?{entry:e}:matchRun(!1)??fail(`Unknown subagent session: ${i}`)}let d=n(i),matchLabel=e=>{let matches=t=>{let r=n(t);return e?r.startsWith(d):r===d},t=`Ambiguous subagent label${e?` prefix`:``}`;return match(u.filter(e=>matches(e.taskName)),t)??match(o.filter(e=>matches(a(e))),t)};return matchLabel(!1)??matchLabel(!0)??matchRun(!0)??fail(`Unknown subagent id: ${i}`)}function buildSubagentsHelp(){return`Subagents
Usage:
- /subagents list
- /subagents log <id|#> [limit] [tools]
- /subagents info <id|#>
- /session unbind
- /agents
- /session idle <duration|off>
- /session max-age <duration|off>

Ids: use the list index (#), label, full session key, current run ID, or original spawn ID.`}var c=e((()=>{r(),o(),i()}));export{c as n,resolveSubagentEntryForToken as r,buildSubagentsHelp as t};