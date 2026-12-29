import { mT as EmbeddingInput } from "./config-contracts-BcohV1Cu.js";
import { a as MemoryEntryProvenance, l as MemoryReadResult, o as MemoryExtraPath } from "./host-hook-json-e79vApQG.js";
import { a as MemoryMultimodalSettings, i as MemoryMultimodalModality, t as ResolvedMemorySearchConfig } from "./memory-search-D35Awm02.js";
import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
import "./common-DiLZsf-b.js";
type MemoryChunk = {
  startLine: number;
  endLine: number;
  entryStartLine?: number;
  entryEndLine?: number;
  text: string;
  hash: string;
  embeddingInput?: EmbeddingInput;
  provenance?: MemoryEntryProvenance;
};
type MemoryFileEntry = {
  path: string;
  absPath: string;
  mtimeMs: number;
  size: number;
  hash: string;
  dataHash?: string;
  kind?: "markdown" | "multimodal";
  contentText?: string;
  modality?: MemoryMultimodalModality;
  mimeType?: string;
};
type MultimodalMemoryChunk = {
  chunk: MemoryChunk;
  structuredInputBytes: number;
};
type MemoryDiscoveryStat = Pick<Awaited<ReturnType<MemoryWorkspaceMaintenance["stat"]>>, "isFile" | "isDirectory" | "isSymbolicLink">;
type MemoryFileDiscovery = Pick<MemoryWorkspaceMaintenance, "listDirectory"> & {
  stat: (filePath: string, followSymlinks: false) => Promise<MemoryDiscoveryStat>;
  realpaths: (filePaths: readonly string[]) => Promise<string[]>;
};
declare function listMemoryFiles(workspaceDir: string, extraPaths?: MemoryExtraPath[], multimodal?: MemoryMultimodalSettings, onSkippedSymlinkRoot?: (root: string) => void, excludePaths?: readonly string[] | false, discovery?: MemoryFileDiscovery): Promise<string[]>;
declare function buildFileEntry(absPath: string, workspaceDir: string, multimodal?: MemoryMultimodalSettings): Promise<MemoryFileEntry | null>;
declare function buildMultimodalChunkForIndexing(entry: Pick<MemoryFileEntry, "absPath" | "contentText" | "mimeType" | "kind" | "hash" | "size" | "dataHash">): Promise<MultimodalMemoryChunk | null>;
declare function readMemoryFile(params: {
  workspaceDir: string;
  extraPaths?: MemoryExtraPath[];
  relPath: string;
  from?: number;
  lines?: number;
  defaultLines?: number;
  maxChars?: number;
}): Promise<MemoryReadResult>;
type WorkspaceFileMode = NonNullable<NonNullable<OpenClawConfig["agents"]>["defaults"]>["workspaceFileMode"];
type MemoryFileMetadata = {
  isFile: boolean;
  isDirectory: boolean;
  isSymbolicLink: boolean;
  size: number;
  mtimeMs: number;
  mode: number;
};
type MemoryFileCommit = {
  filePath: string;
  workspaceFileMode?: WorkspaceFileMode;
  tempPrefix: string;
  expectedHash?: string;
  allowInPlaceFallback?: boolean;
  conflictMessage?: string;
} & ({
  content: string;
  expectedContent?: string;
} | {
  content: null;
  expectedContent: string;
});
type MemoryWorkspaceMaintenance = {
  readFile: (filePath: string) => Promise<Buffer>;
  stat: (filePath: string, followSymlinks: boolean) => Promise<MemoryFileMetadata>;
  listDirectory: (directory: string) => Promise<Array<Pick<MemoryFileMetadata, "isFile" | "isDirectory" | "isSymbolicLink"> & {
    name: string;
  }>>;
  mkdir: (directory: string) => Promise<void>;
  rename: (from: string, to: string) => Promise<void>;
  resolveWritePath: (filePath: string) => Promise<string>;
  commitContent: (params: MemoryFileCommit, assertCurrent?: () => void) => Promise<void>;
  readDreams: (filePath: string) => Promise<string>;
};
type MemoryWorkspaceWatchRequest = {
  agentId: string;
  settings: Pick<ResolvedMemorySearchConfig, "extraPaths" | "multimodal"> & {
    excludePaths?: readonly string[];
    sync: Pick<ResolvedMemorySearchConfig["sync"], "watchDebounceMs">;
  };
};
type MemoryWorkspaceFiles = {
  maintenance?: MemoryWorkspaceMaintenance;
  listFiles: typeof listMemoryFiles;
  inspectFile: typeof buildFileEntry;
  readFile: typeof readMemoryFile;
  readForIndexing: (filePath: string) => Promise<{
    content: string;
    canonicalRelativePath?: string;
  }>;
  buildMultimodalChunk: (entry: Parameters<typeof buildMultimodalChunkForIndexing>[0]) => Promise<(NonNullable<Awaited<ReturnType<typeof buildMultimodalChunkForIndexing>>> & {
    canonicalRelativePath?: string;
  }) | null>;
  watch: (request: MemoryWorkspaceWatchRequest, onChange: (event: "change" | "unavailable") => void, signal: AbortSignal) => Promise<void>;
  assertCurrent: () => void;
};
export { MemoryWorkspaceFiles as t };