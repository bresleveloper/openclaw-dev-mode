declare const MAX_IMAGE_BYTES: number;
declare const MAX_AUDIO_BYTES: number;
type MediaKind = "image" | "audio" | "video" | "document" | "sticker" | "unknown";
declare function mediaKindFromMime(mime?: string | null): MediaKind | undefined;
declare function maxBytesForKind(kind: MediaKind): number;
export { mediaKindFromMime as a, maxBytesForKind as i, MAX_IMAGE_BYTES as n, MediaKind as r, MAX_AUDIO_BYTES as t };