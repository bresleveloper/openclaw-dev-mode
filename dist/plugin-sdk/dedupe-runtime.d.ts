import "../plugin-state-runtime-zYxuVoB8.js";
import { BO as OpenKeyedStoreOptions, aw as createDedupeCache, ow as resolveGlobalDedupeCache } from "../config-contracts-BcohV1Cu.js";
type PersistentDedupeStore<TRecord> = {
  register(key: string, value: TRecord, opts?: {
    ttlMs?: number;
  }): Promise<void>;
  lookup(key: string): Promise<TRecord | undefined>;
};
export type PersistentDedupeCache<TRecord> = {
  peek(key: string): boolean;
  lookup(key: string): Promise<boolean>;
  register(key: string, record: TRecord, opts?: {
    at?: number;
  }): Promise<void>;
  clearForTest(): void;
};
export declare function createPersistentDedupeCache<TRecord>(params: {
  globalKey: symbol;
  ttlMs: number;
  maxSize: number;
  persistent: {
    namespace: string;
    maxEntries: number;
    openStore: (options: OpenKeyedStoreOptions) => PersistentDedupeStore<TRecord> | undefined;
    logError?: (error: unknown) => void;
    readTimestamp?: (record: TRecord) => number | undefined;
  };
}): PersistentDedupeCache<TRecord>;
export { createDedupeCache, resolveGlobalDedupeCache };