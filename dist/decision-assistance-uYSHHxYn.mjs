import{n as resolveDecisionModelSetting}from"./decision-model-setting-Mm4g9qWm.mjs";
//!src/agents/decision-assistance.ts
function isDecisionAssistanceEligible(e,t){return e.agents?.defaults?.experimental?.decisionAssistance===true&&resolveDecisionModelSetting(e,t)!==void 0}export{isDecisionAssistanceEligible as t};