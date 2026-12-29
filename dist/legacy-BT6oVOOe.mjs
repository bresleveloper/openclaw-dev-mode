import{n as LEGACY_CONFIG_MIGRATION_RULES}from"./legacy-config-migrations-Db2CpOZ7.mjs";import{s as findLegacyConfigRuleIssues}from"./legacy-tools-by-sender-eB6inBJg.mjs";
//!src/config/legacy.ts
function findLegacyConfigIssues(e,t,n=[]){return findLegacyConfigRuleIssues(e,[...LEGACY_CONFIG_MIGRATION_RULES,...n],t)}export{findLegacyConfigIssues as t};