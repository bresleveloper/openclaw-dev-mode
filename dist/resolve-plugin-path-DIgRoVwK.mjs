import{c as resolveUserPath}from"./home-dir-BAiQqZgz.mjs";import path from"node:path";
//!src/plugins/resolve-plugin-path.ts
function resolvePluginPath(e,t){const n=e.trim();if(!n||path.isAbsolute(n)||n.startsWith(`~`))return resolveUserPath(e);return t?path.resolve(t,n):resolveUserPath(e)}export{resolvePluginPath as t};