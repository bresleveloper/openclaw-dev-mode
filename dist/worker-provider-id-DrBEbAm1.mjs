import{a as normalizeCapabilityProviderId}from"./provider-registry-shared-I9nXcBiJ.mjs";
//!src/plugins/worker-provider-id.ts
function normalizeWorkerProviderIds(e){const t=e.map(normalizeCapabilityProviderId).filter(e=>e!==void 0);return[...new Set(t)].toSorted()}export{normalizeWorkerProviderIds as t};