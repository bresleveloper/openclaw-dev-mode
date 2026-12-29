import{c as normalizeProviderPromptBlock}from"./system-prompt-policy-sections-ClBxxkOT.mjs";
//!src/agents/system-prompt-contribution.ts
function nativeModelProfilePromptBlocks(e){return[normalizeProviderPromptBlock(e.sectionOverrides?.interaction_style),normalizeProviderPromptBlock(e.sectionOverrides?.execution_bias),normalizeProviderPromptBlock(e.stablePrefix),normalizeProviderPromptBlock(e.sectionOverrides?.tool_call_style),normalizeProviderPromptBlock(e.dynamicSuffix)]}function formatNativeModelProfilePrompt(e,t=``){if(!e)return t;const[n,r,i,a,o]=nativeModelProfilePromptBlocks(e);return[n,r,i,a,t,o].filter(Boolean).join(`

`)}export{nativeModelProfilePromptBlocks as n,formatNativeModelProfilePrompt as t};