import{s as findLegacyConfigRuleIssues}from"./legacy-tools-by-sender-D6Y_L891.mjs";import{n as LEGACY_CONFIG_MIGRATION_RULES}from"./legacy-config-migrations-DjlNMUzG.mjs";
//!src/config/legacy.ts
function findLegacyConfigIssues(e,t,n=[]){return findLegacyConfigRuleIssues(e,[...LEGACY_CONFIG_MIGRATION_RULES,...n],t)}export{findLegacyConfigIssues as t};