import{a as defineChannelAliasMigration}from"./runtime-doctor-migrations-rRKw3aQh.js";
//!extensions/mattermost/src/doctor-contract.ts
const{legacyConfigRules,normalizeChannelConfig:normalizeCompatibilityConfig}=defineChannelAliasMigration({channelId:`mattermost`,streaming:{defaultMode:`partial`},accountStreamingReplacesRoot:true});export{legacyConfigRules,normalizeCompatibilityConfig};