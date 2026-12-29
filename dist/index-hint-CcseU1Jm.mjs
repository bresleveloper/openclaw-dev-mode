import{v as sql}from"./kysely-sync-D1tYowX1.mjs";import{n as isPostgresSqlConnection}from"./sql-connection-nx8lLUJM.mjs";
//!src/infra/database-engine/index-hint.ts
function engineIndexHint(e,t){return sql.raw(isPostgresSqlConnection(e)?``:`INDEXED BY ${t}`)}export{engineIndexHint as t};