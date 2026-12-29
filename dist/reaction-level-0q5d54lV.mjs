import{g as resolveReactionLevel}from"./status-helpers-CGID6Gzw.mjs";import{r as inspectTelegramAccount}from"./account-inspect-CeTqDj0z.mjs";
//!extensions/telegram/src/reaction-level.ts
function resolveTelegramReactionLevel(e){return resolveReactionLevel({value:inspectTelegramAccount(e).config.reactionLevel,defaultLevel:`minimal`,invalidFallback:`ack`})}export{resolveTelegramReactionLevel as t};