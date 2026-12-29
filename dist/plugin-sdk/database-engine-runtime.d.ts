import { g as DatabaseEngineInput, h as DatabaseEngineFamily } from "../contract-zhK4vbDV.js";
import { t as resolveDatabaseEngineInput } from "../config-kCAqH7eX.js";
import { Dx as SqliteWorkerStoreOptions, aN as SqliteWorkerStore, iN as SqliteWorkerOperations } from "../config-contracts-BcohV1Cu.js";
export declare function getDatabaseEngineInput(family: DatabaseEngineFamily): DatabaseEngineInput;
type EngineStoreOptions = SqliteWorkerStoreOptions & {
  existingOnly?: false;
  target?: never;
};
export declare function openEngineWorkerStore<Operations extends SqliteWorkerOperations>(options: EngineStoreOptions, input: DatabaseEngineInput): Promise<SqliteWorkerStore<Operations>>;
export declare function runEngineStoreOperation<Operations extends SqliteWorkerOperations, T>(store: SqliteWorkerStore<Operations>, input: DatabaseEngineInput, writes: boolean, operation: (scope: Pick<SqliteWorkerStore<Operations>, "execute">) => Promise<T>, assertCurrent: (() => void) | undefined, databasePath: string): Promise<T>;
export { type DatabaseEngineInput, resolveDatabaseEngineInput };