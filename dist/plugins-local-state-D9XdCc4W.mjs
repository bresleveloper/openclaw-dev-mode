import{t as runWithLocalStateOwner}from"./local-state-owner-Cp2YM9xr.mjs";
//!src/cli/plugins-local-state.ts
async function runWithLocalPluginState(e,t){return await runWithLocalStateOwner({method:`plugins.${e}`,params:{},target:`openclaw plugins ${e}`,onForeignOwner:`refuse`,runLocal:({assertCurrent:e})=>t(e)})}export{runWithLocalPluginState as t};