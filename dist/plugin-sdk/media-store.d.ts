import { a as readMediaBuffer, c as saveMediaSource, l as saveMediaStream, o as resolveMediaBufferPath, s as saveMediaBuffer, t as SavedMedia } from "../store-Cqaseu9d.js";
import { r as OpenClawConfig } from "../types.openclaw-aZt8pS9q.js";
export declare function normalizeMediaReferenceForComparison(value: string): string;
type ChannelMediaLimit = {
  maxBytes: number;
  source: "account" | "channel" | "agent" | "platform" | "default";
  configKey: string;
  channel: string;
  accountId?: string;
};
export declare function resolveChannelMediaLimit(params: {
  cfg: OpenClawConfig;
  channel: string;
  accountId?: string | null;
}): ChannelMediaLimit;
export declare function formatChannelMediaLimitExceeded(limit: ChannelMediaLimit): string;
export { type ChannelMediaLimit, type SavedMedia, readMediaBuffer, resolveMediaBufferPath, saveMediaBuffer, saveMediaSource, saveMediaStream };