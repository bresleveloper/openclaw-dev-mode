import{t as DEFAULT_ACCOUNT_ID}from"./account-id-zH-Y2Dhj.mjs";
//!src/cron/declaration-owner.ts
function cronDeclarationOwnedBy(e,t){return e.owner?.agentId===t.agentId&&e.owner.sessionKey===t.sessionKey&&(e.owner.accountId??`default`)===(t.accountId??`default`)}export{cronDeclarationOwnedBy as t};