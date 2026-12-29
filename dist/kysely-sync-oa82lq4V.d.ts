import { n as PostgresSqlConnection, t as EngineConnection } from "./sql-connection-D6ce_6PL.js";
import { Expression, Kysely, RawBuilder } from "kysely";
import { DatabaseSync, SQLInputValue } from "node:sqlite";
declare const { kyselyByDatabase, queryErrorHandlerByDatabase }: {
  kyselyByDatabase: WeakMap<DatabaseSync, unknown>;
  queryErrorHandlerByDatabase: WeakMap<DatabaseSync, (error: unknown) => void>;
};
declare function getNodeSqliteKysely<Database>(db: DatabaseSync | PostgresSqlConnection): Kysely<Database>;
declare function getNodeSqliteKysely<Database>(db: EngineConnection): Kysely<Database>;
export { getNodeSqliteKysely as t };