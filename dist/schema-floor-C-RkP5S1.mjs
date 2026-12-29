//!src/infra/database-engine/schema-floor.ts
function isValidSchemaMinReader(e,t){return Number.isSafeInteger(e)&&Number.isSafeInteger(t)&&t>=(e===0?0:1)&&t<=e}export{isValidSchemaMinReader as t};