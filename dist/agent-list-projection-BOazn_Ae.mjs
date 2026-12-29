import{n as listAgentEntries}from"./agent-roster-BzM_0Uwr.mjs";
//!src/config/agent-list-projection.ts
function attachAgentListProjection(e){const t=e.agents;if(!t||typeof t!==`object`||Array.isArray(t))return e;Object.defineProperty(t,"list",{configurable:true,enumerable:false,value:listAgentEntries(e),writable:false});return e}export{attachAgentListProjection as t};