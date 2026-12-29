import { a as SqlStatement, n as PostgresSqlConnection, r as PostgresTransactionOptions, t as EngineConnection } from "./sql-connection-D6ce_6PL.js";
import { a as StoreSchema, g as DatabaseEngineInput, i as SearchStore, o as StoreSearchCapabilities, r as SearchSchema, t as AdmittedStore } from "./contract-zhK4vbDV.js";
import { t as getNodeSqliteKysely } from "./kysely-sync-oa82lq4V.js";
import "./config-kCAqH7eX.js";
import { Expression, RawBuilder, SqlBool } from "kysely";
import { DatabaseSync, SQLInputValue } from "node:sqlite";
import "kysely/helpers/sqlite";
declare function openEngineStore(ref: {
  anchor: DatabaseSync;
  schema: StoreSchema;
  input?: DatabaseEngineInput;
  openSqlite: () => void;
  prepareAnchor: () => void;
  inspectSqlite: () => {
    hasExistingData: boolean;
    hasEngineAnchor: boolean;
  };
  existingOnly?: boolean;
  reusePostgresConnection?: boolean;
  existingVersion?: boolean;
  onFreshAnchor?: (anchor: DatabaseSync) => void;
  admitPostgres?: (db: PostgresSqlConnection, fresh: boolean) => void;
  beforeMigrate?: AdmittedStore["beforeMigrate"];
  assertMigrationCurrent?: () => void;
  closeOnFailure?: (db: PostgresSqlConnection, error: unknown) => never;
}): EngineConnection;
declare function withEngineStoreAdmission<T>(operation: () => T): T;
type HistoricalOrdering = "sqlite" | "schema-nullability";
declare function withLegacyPostgresIndexOrdering(sql: string, policy?: HistoricalOrdering, schemaSql?: string): string;
declare function postgresIndexOrderingMigration(sql: string, policy?: HistoricalOrdering): string;
declare class PostgresSyncConnection implements PostgresSqlConnection {
  readonly schema: string;
  readonly anchor: DatabaseSync;
  readonly storeId: string;
  isOpen: boolean;
  isTransaction: boolean;
  mutationRevision: number;
  readonly advisoryLockKey: bigint;
  private bridge?;
  private idleCheckout?;
  private lastResponseAt;
  private readonly bridgeParameters;
  private failure;
  private outcomeUnknown;
  private readOnlyTransaction;
  private pendingWrite;
  private readonly mainThread;
  private readonly reuseKey?;
  private readonly admissionReadOnly;
  private maintenance;
  constructor(url: string, schema: string, anchor: DatabaseSync, storeId: string, options?: {
    lockTimeoutMs?: number;
    statementTimeoutMs?: number;
    reuse?: boolean;
    readOnly?: boolean;
  });
  private connect;
  runTransaction<T>(operation: () => T, options?: PostgresTransactionOptions, ...modes: [readOnly?: boolean, reserved?: boolean]): T;
  readRecoveryGeneration(lock?: boolean): string;
  private loseConnection;
  private finishWrite;
  private assertOpen;
  private request;
  query(sql: string, parameters?: readonly SQLInputValue[], readBigInts?: boolean): {
    rows: {
      [k: string]: import("node:sqlite").SQLOutputValue;
    }[];
    rowCount: number;
    columns: {
      name: string;
    }[];
  };
  private execute;
  exec(sql: string): void;
  prepare(sql: string): SqlStatement;
  releaseIdleTransport(): void;
  close(): void;
}
/** @experimental Admit an owner's extension, or bind its already admitted indexes. */
declare function admitStoreSearch(store: SearchStore, schema: SearchSchema, options?: {
  extension: string;
}): StoreSearchCapabilities;
declare function runEngineWorkerWrite<T>(input: DatabaseEngineInput, operation: () => T, transaction: (operation: () => T) => T): T;
declare function runEngineStoreReadSnapshot<T>(db: Parameters<typeof getNodeSqliteKysely>[0] | PostgresSyncConnection, operation: () => T): T;
declare function jsonPathValue<T = string | null>(db: DatabaseSync | PostgresSqlConnection, value: Expression<unknown>, path: Expression<string>, kind?: "text" | "number" | "json"): RawBuilder<T>;
export { postgresIndexOrderingMigration as a, openEngineStore as c, admitStoreSearch as i, runEngineStoreReadSnapshot as n, withLegacyPostgresIndexOrdering as o, runEngineWorkerWrite as r, withEngineStoreAdmission as s, jsonPathValue as t };