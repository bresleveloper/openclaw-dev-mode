import{t as CONFIG_DIR}from"./utils-Dlk0IYAa.mjs";import"./text-utility-runtime-CDtGqkrl.mjs";import path from"node:path";
//!extensions/browser/src/browser/trash.ts
async function movePathToTrash(e){const{movePathToTrash:t}=await import(`./plugin-sdk/browser-config.js`);return await t(e,{allowedRoots:[path.join(CONFIG_DIR,`browser`)]})}export{movePathToTrash as t};