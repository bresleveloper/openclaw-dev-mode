import { r as MediaKind } from "./constants-6JP6JS-y.js";
declare function normalizeMimeType(mime?: string | null): string | undefined;
declare function getFileExtension(filePath?: string | null): string | undefined;
declare function mimeTypeFromFilePath(filePath?: string | null): string | undefined;
type DetectMimeOptions = {
  buffer?: Buffer;
  headerMime?: string | null;
  additionalMimeHints?: readonly (string | null | undefined)[];
  filePath?: string;
};
declare function detectMime(opts: DetectMimeOptions): Promise<string | undefined>;
declare function extensionForMime(mime?: string | null): string | undefined;
declare function isGifMedia(opts: {
  contentType?: string | null;
  fileName?: string | null;
}): boolean;
declare function kindFromMime(mime?: string | null): MediaKind | undefined;
export { kindFromMime as a, isGifMedia as i, extensionForMime as n, mimeTypeFromFilePath as o, getFileExtension as r, normalizeMimeType as s, detectMime as t };