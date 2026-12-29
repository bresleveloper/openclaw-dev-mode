import{t as formatCliCommand}from"./command-format-Cq0zBU4C.mjs";
//!src/pairing/pairing-messages.ts
function buildPairingReply(e){const{channel:t,idLine:n,code:r}=e;return[`OpenClaw: You need approval to continue.`,`Share this pairing code privately with the bot owner.`,``,n,`Pairing code:`,"```",r,"```",``,`For the bot owner: Review the request in Settings → Channels → DM access requests, or approve DM access with:`,"```",formatCliCommand(`openclaw pairing approve ${t} ${r}`),"```"].join(`
`)}export{buildPairingReply as t};