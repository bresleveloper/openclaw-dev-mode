import{i as resolveApiKeyForProvider}from"./provider-auth-runtime-0P5U_MhR.mjs";
//!extensions/google/generation-auth.ts
async function resolveGoogleGenerationApiKey(e,t){const{apiKey:n}=await resolveApiKeyForProvider({provider:`google`,cfg:e.cfg,agentDir:e.agentDir,store:e.authStore,capability:t});if(!n)throw new Error(`Google API key missing`);return n}export{resolveGoogleGenerationApiKey as t};