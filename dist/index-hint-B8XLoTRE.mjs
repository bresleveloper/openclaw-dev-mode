import{n as isPostgresSqlConnection}from"./sql-connection-nx8lLUJM.mjs";import{_ as sql}from"./kysely-sync-R08Pt8qn.mjs";
//!src/infra/database-engine/index-hint.ts
function engineIndexHint(e,t){return sql.raw(isPostgresSqlConnection(e)?``:`INDEXED BY ${t}`)}export{engineIndexHint as t};