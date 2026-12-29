import { D as TextChunkMode, c as ChannelStreamingConfig } from "./types.base-DWJfwH7G.js";
type StreamingCompatEntry = {
  streaming?: unknown;
};
declare function getChannelStreamingConfigObject(entry: StreamingCompatEntry | null | undefined): ChannelStreamingConfig | undefined;
declare function resolveChannelStreamingNativeTransport(entry: StreamingCompatEntry | null | undefined): boolean | undefined;
declare function resolveChannelStreamingChunkMode(entry: StreamingCompatEntry | null | undefined): TextChunkMode | undefined;
export { resolveChannelStreamingNativeTransport as i, getChannelStreamingConfigObject as n, resolveChannelStreamingChunkMode as r, StreamingCompatEntry as t };