import fs from"node:fs";
//!node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/create-owned-file.js
function ownFileDescriptorSync(e,t=fs.closeSync){let n=true;const r={fd:e,close(){if(!n)return;n=false;t(e)},[Symbol.dispose](){r.close()}};return Object.freeze(r)}export{ownFileDescriptorSync as t};