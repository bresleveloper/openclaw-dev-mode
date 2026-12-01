import{g as resolveReactionLevel}from"./status-helpers-7yZt5uar.mjs";import{r as inspectTelegramAccount}from"./account-inspect-eFvHdE1B.mjs";
//!extensions/telegram/src/reaction-level.ts
function resolveTelegramReactionLevel(e){return resolveReactionLevel({value:inspectTelegramAccount(e).config.reactionLevel,defaultLevel:`minimal`,invalidFallback:`ack`})}export{resolveTelegramReactionLevel as t};