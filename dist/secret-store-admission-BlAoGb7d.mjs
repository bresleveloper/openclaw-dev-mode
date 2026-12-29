import{n as createSqliteWorkerWriteAdmission}from"./sqlite-worker-store-9rlau9zA.mjs";
//!src/secrets/store/secret-store-admission.ts
function secretStoreWriteAdmission(e,t){const assertCurrent=()=>{e.admission.assertCurrent();t?.()};return{assertCurrent,createAdmission:createSqliteWorkerWriteAdmission(assertCurrent,[e.admission.databasePath])}}export{secretStoreWriteAdmission as t};