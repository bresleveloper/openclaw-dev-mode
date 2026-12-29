import "./fs-safe-CiATS1Os.js";
declare function extractOriginalFilename(filePath: string): string;
declare function ensureMediaDir(): Promise<string>;
type SavedMedia = {
  id: string;
  path: string;
  size: number;
  contentType?: string;
};
declare function saveMediaSource(source: string, headers?: Record<string, string>, subdir?: string, maxBytes?: number): Promise<SavedMedia>;
declare function saveMediaBuffer(buffer: Buffer, contentType?: string, subdir?: string, maxBytes?: number, originalFilename?: string, detectionFilePathHint?: string, options?: {
  assertCommitAllowed?: () => void;
}): Promise<SavedMedia>;
declare function saveMediaStream(stream: AsyncIterable<unknown>, contentType?: string, subdir?: string, maxBytes?: number, originalFilename?: string, detectionFilePathHint?: string, options?: {
  assertCommitAllowed?: () => void;
  durable?: boolean;
}): Promise<SavedMedia>;
declare function resolveMediaBufferPath(id: string, subdir?: string): Promise<string>;
type ReadMediaBufferResult = {
  id: string;
  path: string;
  buffer: Buffer;
  size: number;
};
declare function readMediaBuffer(id: string, subdir?: string, maxBytes?: number): Promise<ReadMediaBufferResult>;
declare function deleteMediaBuffer(id: string, subdir?: string): Promise<void>;
export { readMediaBuffer as a, saveMediaSource as c, extractOriginalFilename as i, saveMediaStream as l, deleteMediaBuffer as n, resolveMediaBufferPath as o, ensureMediaDir as r, saveMediaBuffer as s, SavedMedia as t };