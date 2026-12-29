import{t as formatDocsHelp}from"./help-format-DDDzhgHv.mjs";import{t as registerQrCli}from"./qr-cli-D3OnYvLJ.mjs";
//!src/cli/clawbot-cli.ts
function registerClawbotCli(e){const t=e.command(`clawbot`).description(`Legacy clawbot command aliases`).addHelpText(`after`,()=>formatDocsHelp(`/cli/clawbot`));registerQrCli(t)}export{registerClawbotCli};