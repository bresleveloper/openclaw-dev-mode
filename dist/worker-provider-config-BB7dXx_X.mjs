import{t as normalizeWorkerProviderIds}from"./worker-provider-id-DrBEbAm1.mjs";
//!src/plugins/worker-provider-config.ts
function collectConfiguredWorkerProviderIds(e){return normalizeWorkerProviderIds(Object.values(e.cloudWorkers?.profiles??{}).map(e=>e.provider))}export{collectConfiguredWorkerProviderIds as t};