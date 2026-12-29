import { i as SqlConnection, t as EngineConnection } from "./sql-connection-D6ce_6PL.js";
import { Kysely, RawBuilder, RootOperationNode } from "kysely";
import { DatabaseSync, SQLInputValue } from "node:sqlite";
import { Client } from "pg";
type DatabaseEngineInput = Readonly<{
  connection: string;
  schemaPrefix: string;
  connectionEnvKey?: string;
  readOnly?: true;
  serverRecoveryCaptures?: true;
  ownership?: "installation";
}> | undefined;
type DatabaseEngineId = "sqlite" | "postgres";
type DatabaseEngineFamily = "state" | "agent" | "workboard" | "logbook" | "team-reports" | "quarantine" | "managed-update" | "package-activation";
type DatabaseEngineSelection = Readonly<{
  effectiveEngines: Readonly<Record<DatabaseEngineFamily, DatabaseEngineId>>;
  postgres?: Exclude<DatabaseEngineInput, undefined>;
}>;
type PostgresCatalogFact = {
  table: string;
  kind: string;
  value: unknown;
};
type PortRow = Record<string, SQLInputValue>;
type PortTable = {
  name: string;
  columns: readonly {
    name: string;
    type: string;
  }[];
  pk: readonly string[];
  identities: readonly {
    column: string;
    autoIncrement: boolean;
  }[];
};
type PortSchema = {
  tables: readonly PortTable[];
  sqlite: string;
  preData: string;
  postData: string;
  expectedCatalog: readonly PostgresCatalogFact[];
  triggers?: readonly {
    name: string;
    table: string;
    sql: string;
  }[];
  projections?: readonly {
    tables: readonly string[];
    rebuild(target: PortEndpoint): void | Promise<void>;
  }[];
};
type PortDescriptor = PortSchema & {
  id: string;
  version: number;
  minimumPostgresVersion: number;
  fragments?: readonly (PortSchema & {
    id: string;
    dependencies: readonly string[];
  })[];
  activeFragments?: readonly string[];
  selectSourceLayout?: (hasColumn: (table: string, column: string) => boolean) => PortDescriptor;
  retainedSqliteTables?: readonly string[];
  notes?: readonly string[];
  postgresPostData?: (namespace: string) => string;
  postgresSourcePostData?: (source: Extract<PortEndpoint, {
    engine: "postgres";
  }>) => Promise<((namespace: string) => string) | undefined>;
  postgresDerivedTables?: readonly string[];
  postgresRebuildableRelations?: (source: Extract<PortEndpoint, {
    engine: "postgres";
  }>) => Promise<readonly string[]>;
  postgresDerivedViews?: readonly string[];
  decodeSqlite?: Readonly<Record<string, (row: PortRow) => PortRow>>;
  omittedSqliteTriggers?: readonly {
    name: string;
    table: string;
    sql: string;
  }[];
  inspectSqliteSource?: (db: DatabaseSync) => {
    version: number;
    migrationRequired: boolean;
    pendingColumns: Readonly<Record<string, readonly string[]>>;
    pendingTables?: readonly string[];
  };
  migrateSqliteSource?: (path: string, sourceVersion: number, assertCurrent: () => void) => void | Promise<void>;
  admit?: (path: string, input?: DatabaseEngineInput) => void | Promise<void>;
  derive?: Readonly<Record<string, (row: PortRow) => PortRow>>;
  sqliteSourceOnlyColumns?: Readonly<Record<string, readonly string[]>>;
  readMinReader?: (source: PortEndpoint) => Promise<number>;
  writeSqliteMinReader?: (db: DatabaseSync, minReader: number) => void;
};
type PortEndpoint = {
  engine: "sqlite";
  db: DatabaseSync;
} | {
  engine: "postgres";
  db: Client;
  namespace: string;
};
/** @experimental Bounded literal search intent; parsing and budgets stay with the feature owner. */
type TextQuery = {
  kind: "term";
  text: string;
} | {
  kind: "phrase";
  text: string;
  prefix?: boolean;
} | {
  kind: "contains";
  text: string;
} | {
  kind: "all" | "any";
  clauses: readonly TextQuery[];
};
/** @experimental Existing derived-index declaration, admitted without catalog probes. */
type TextIndexDefinition = {
  table: string;
  fields: readonly string[];
  alias?: string;
  matchField?: string;
  hiddenRank?: boolean;
  postgres?: {
    identity: string;
    mode?: "trigram";
  };
};
/** @experimental Index identity bound to one admitted store. */
type TextIndex = TextIndexDefinition & {
  readonly store: object;
};
/** @experimental Native expressions compose with the caller's scoped Kysely statement. */
interface FullTextCapability {
  match(index: TextIndex, query: TextQuery): RawBuilder<boolean>;
  rank(index: TextIndex, query?: TextQuery, options?: {
    postgres?: {
      normalization?: 0 | 2;
      rank?: "frequency" | "cover-density";
    };
  }): {
    value: RawBuilder<number>;
    order: "asc" | "desc";
    toRank(raw: number): number;
  };
  snippet(index: TextIndex, field: string, maxTokens: number, query?: TextQuery, maxChars?: number, sqliteMatchMarkers?: {
    start: string;
    end: string;
    omission?: string;
  }): RawBuilder<string>;
  postgresLocatedSnippet?(index: TextIndex, excerpt: RawBuilder<string>, lineQuery: TextQuery, maxLines: number): RawBuilder<string>;
  identity(index: TextIndex): RawBuilder<number>;
  allocatedIdentity(index: TextIndex): RawBuilder<number>;
}
/** @experimental Primitive fields expected from an admitted vector query projection. */
type VectorRowShape = Readonly<Record<string, "string" | "number" | "finite-number" | readonly string[]>>;
/** @experimental A vector index bound to its admitted store. */
type VectorIndex = {
  readonly store: object;
  readonly table: string;
  readonly alias: string;
  readonly rowShape: VectorRowShape;
  readonly postgres?: {
    source: string;
    key: string;
    embedding: string;
    dimensions: number;
  };
};
/** @experimental Caller-owned scope and projection around native vector candidates. */
type VectorSearch<Row> = {
  index: VectorIndex;
  vector: readonly number[];
  limit: number;
  textPrefix?: {
    column: string;
    maxChars: number;
  };
  query: (native: {
    match: RawBuilder<boolean>;
    distance: RawBuilder<number>;
  }) => {
    toOperationNode(): RootOperationNode;
  };
  candidates?: (native: {
    match: RawBuilder<boolean>;
    distance: RawBuilder<number>;
    limit: number;
  }) => {
    toOperationNode(): RootOperationNode;
  } | undefined;
  scopeCount: {
    toOperationNode(): RootOperationNode;
  };
  isRow: (value: unknown) => value is Row;
  signal?: AbortSignal;
  extensionPath?: string;
};
/** @experimental Engine-native candidates with cosine reranking; feature owners retain exact fallback. */
interface VectorCapability {
  idSet(index: VectorIndex, ids: readonly string[]): RawBuilder<string>;
  prepareExists(index: VectorIndex): (id: string) => boolean;
  nearest<Row>(request: VectorSearch<Row>): Promise<{
    rows: Row[];
    fallbackScanRequired: boolean;
  }>;
  remove(index: VectorIndex, scope: readonly string[] | {
    toOperationNode(): RootOperationNode;
  }): void;
  drop(index: VectorIndex): void;
  create(index: VectorIndex, dimensions: number, ifNotExists?: boolean): void;
  write(index: VectorIndex, rows: readonly {
    id: string;
    embedding: number[];
  }[]): void;
}
/** @experimental Existing admitted native handle or admitted worker-store descriptor. */
type SearchStore = EngineConnection | {
  databasePath: string;
  input?: DatabaseEngineInput;
};
/** @experimental Feature-owned declarations of the existing derived indexes. */
type SearchSchema = {
  text?: Record<string, TextIndexDefinition>;
  vector?: Record<string, Omit<VectorIndex, "store">>;
  mode?: "keyword-only";
  extensionSchema?: string;
};
/** @experimental Null means unavailable; diagnostics name the required next step. */
type StoreSearchCapabilities = {
  fullText: FullTextCapability | null;
  vector: VectorCapability | null;
  text: Record<string, TextIndex>;
  vectors: Record<string, VectorIndex>;
  diagnostics: readonly string[];
  rebuild?: () => void;
};
type DatabaseErrorKind = "constraint" | "busy" | "connection-lost" | "outcome-unknown" | "other";
type PostgresSchemaFragment = {
  id: string;
  tables: readonly string[];
  sql: string;
  dependencies: readonly string[];
  activation: "first-use" | "version-additive";
};
type PostgresTextSearchVersion = 1 | 2 | 3;
type PostgresSchemaDefinition = {
  postgres: string;
  postgresFragments?: readonly PostgresSchemaFragment[];
  postgresWithoutOptionalColumn?: {
    table: string;
    column: string;
    sql: string;
  };
  postgresVectorDecoderVersion?: 1 | 2;
  postgresVectorSearchVersion?: 1 | 2;
  postgresTextSearchVersion?: PostgresTextSearchVersion;
};
type StoreSchema = {
  id: string;
  version: number;
  minReader?: number;
  sqlite: string;
  postgres?: string;
  postgresMigrations?: readonly {
    version: number;
    minReader?: number;
    sql: string;
    fromSchema: PostgresSchemaDefinition;
    schema: PostgresSchemaDefinition;
    backup?: PortDescriptor;
  }[];
  postgresFragments?: readonly PostgresSchemaFragment[];
  postgresWithoutOptionalColumn?: PostgresSchemaDefinition["postgresWithoutOptionalColumn"];
  postgresVectorDecoderVersion?: 1 | 2;
  postgresVectorSearchVersion?: 1 | 2;
  postgresTextSearchVersion?: PostgresTextSearchVersion;
  search?: SearchSchema;
  searchExtensions?: Record<string, SearchSchema>;
};
type AdmittedStore = {
  reusePostgresConnection?: boolean;
  anchor: DatabaseSync;
  schema: StoreSchema;
  input: DatabaseEngineInput;
  openSqlite: () => void;
  storeId?: string;
  namespace?: string;
  beforeMigrate?: (database: EngineConnection, fromVersion: number, sourceTables: ReadonlySet<string>) => void;
};
type TransactionRecipes<Connection extends SqlConnection> = {
  write<T>(connection: Connection, operation: () => T): T;
  read<T>(connection: Connection, operation: () => T): T;
};
interface DatabaseEngineAdapter<Connection extends SqlConnection = SqlConnection> {
  id: DatabaseEngineId;
  openConnection(store: AdmittedStore): Connection;
  kysely(connection: Connection): Kysely<unknown>;
  transactions: TransactionRecipes<Connection>;
  capabilities: {
    fullText: "fts5" | "tsvector" | null;
    vector: "sqlite-vec" | "pgvector" | null;
  };
  /** @experimental Bind engine search operations to an already admitted store. */
  search?: (store: SearchStore, schema: SearchSchema) => StoreSearchCapabilities;
  schema: {
    bootstrap(store: AdmittedStore, connection: Connection): void;
    migrate(store: AdmittedStore, from: number, connection: Connection): void;
  };
  classifyError(error: unknown): DatabaseErrorKind;
}
export { DatabaseEngineSelection as _, StoreSchema as a, VectorIndex as c, TextIndex as d, TextIndexDefinition as f, DatabaseEngineInput as g, DatabaseEngineFamily as h, SearchStore as i, VectorSearch as l, PostgresCatalogFact as m, DatabaseEngineAdapter as n, StoreSearchCapabilities as o, TextQuery as p, SearchSchema as r, VectorCapability as s, AdmittedStore as t, FullTextCapability as u };