import{f as normalizeStringEntries}from"./string-normalization-Cv4p8aZD.mjs";
//!src/auto-reply/reply/skill-filter.ts
function mergeSkillFilters(e,t){const normalize=e=>e?normalizeStringEntries(e):void 0;const n=normalize(e);const r=normalize(t);if(!n||!r)return n??r;const i=new Set(r);return n.filter(e=>i.has(e))}export{mergeSkillFilters as t};