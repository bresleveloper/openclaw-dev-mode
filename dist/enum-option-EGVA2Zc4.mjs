import{c as normalizeOptionalLowercaseString}from"./string-coerce-CpTFcSwY.mjs";import{n as ToolInputError}from"./tool-input-error-BCfbFipG.mjs";import{t as formatHumanList}from"./human-list-DJnEh7k5.mjs";
//!src/image-generation/resolution.ts
function normalizeImageGenerationResolution(e){const t=e?.trim().toUpperCase();if(!t)return;if(t===`1K`||t===`2K`||t===`4K`)return t;throw new ToolInputError(`resolution must be one of 1K, 2K, or 4K`)}
//!src/shared/enum-option.ts
function createEnumOptionParser(e=Error){return(t,n,r)=>{const i=normalizeOptionalLowercaseString(t);if(!i)return;const a=n.find(e=>e.toLowerCase()===i);if(a===void 0)throw new e(`${r} must be one of ${formatHumanList(n)}`);return a}}export{normalizeImageGenerationResolution as n,createEnumOptionParser as t};