import"./provider-stream-8Jzg1y1q.mjs";
//!src/plugin-sdk/provider-converse-stream.ts
function createConverseStreamFn(e){return async(t,n,r)=>{const{loadBundledPluginPublicSurfaceModuleSync:i}=await import(`./facade-runtime-B4nRmBfx.mjs`);return i({dirName:`amazon-bedrock`,artifactBasename:`runtime-api`}).createConverseStreamFn(e)(t,n,r)}}export{createConverseStreamFn as t};