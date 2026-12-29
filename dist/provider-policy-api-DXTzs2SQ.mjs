import{d as resolveMinimaxThinkingProfile,r as MINIMAX_M31_MODEL_ID}from"./thinking-uZGzSzgK.mjs";
//!extensions/minimax/model-profiles/m3.generated.ts
const MINIMAX_M3_DEFAULT_THINKING_LEVELS=/* @__PURE__ */ new Map([[`MiniMax-M3`,`adaptive`]]);
//!extensions/minimax/provider-policy-api.ts
function resolveThinkingProfile(e){const t=e.provider===`minimax`&&e.agentRuntime===`openclaw`?MINIMAX_M3_DEFAULT_THINKING_LEVELS.get(e.modelId):void 0;const n=resolveMinimaxThinkingProfile(e.modelId,t);const r=e.modelProfileDefaultThinkingLevel;if(!n||e.provider!==`minimax`||e.agentRuntime!==`openclaw`||r===void 0)return n;return e.modelId.trim().toLowerCase()===`MiniMax-M3.1-Flash`.toLowerCase()||r===t?{...n,requestedDefaultLevel:r}:n}export{resolveThinkingProfile as t};