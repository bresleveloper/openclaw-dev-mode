import path from"node:path";
//!src/infra/package-update-launcher-names.ts
function resolvePackageUpdateLauncherNames(e,t){const n=/* @__PURE__ */ new Set([e,`openclaw`]);return(t?.filter(e=>n.has(e)||n.has(path.parse(e).name))??[...n]).toSorted()}export{resolvePackageUpdateLauncherNames as t};