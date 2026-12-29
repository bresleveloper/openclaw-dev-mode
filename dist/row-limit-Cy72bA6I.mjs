import{v as sql}from"./kysely-sync-D1tYowX1.mjs";import{n as isPostgresSqlConnection}from"./sql-connection-nx8lLUJM.mjs";
//!src/infra/database-engine/row-limit.ts
function engineUnboundedRowLimit(e){return isPostgresSqlConnection(e)?sql`all`:sql.lit(-1)}export{engineUnboundedRowLimit as t};