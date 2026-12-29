import{l as normalizeOptionalString}from"./string-coerce-CpTFcSwY.mjs";
//!src/infra/package-tag.ts
function normalizePackageTagInput(e,t){const n=normalizeOptionalString(e);if(!n)return null;for(const e of t){if(n===e)return null;const t=`${e}@`;if(n.startsWith(t)){const e=n.slice(t.length).trim();return e?e:null}}return n}export{normalizePackageTagInput as t};