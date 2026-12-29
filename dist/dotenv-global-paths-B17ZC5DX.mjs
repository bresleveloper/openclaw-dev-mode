import path from"node:path";
//!src/infra/dotenv-global-paths.ts
function resolveGatewayDotEnvPath(e,t){if(!t||path.resolve(e)!==path.resolve(t,`.openclaw`,`.env`))return;return path.join(t,`.config`,`openclaw`,`gateway.env`)}export{resolveGatewayDotEnvPath as t};