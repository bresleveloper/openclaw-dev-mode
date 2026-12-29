import { r as ChannelRuntimeSurface, t as ChannelRuntimeContextKey } from "../channel-runtime-surface.types-gF_IzLtH.js";
export declare function registerChannelRuntimeContext(params: ChannelRuntimeContextKey & {
  channelRuntime?: ChannelRuntimeSurface;
  context: unknown;
  abortSignal?: AbortSignal;
}): {
  dispose: () => void;
} | null;
export declare function getChannelRuntimeContext(params: ChannelRuntimeContextKey & {
  channelRuntime?: ChannelRuntimeSurface;
}): unknown;
export declare function watchChannelRuntimeContexts(params: ChannelRuntimeContextKey & {
  channelRuntime?: ChannelRuntimeSurface;
  onEvent: Parameters<ChannelRuntimeSurface["runtimeContexts"]["watch"]>[0]["onEvent"];
}): (() => void) | null;
export type { ChannelRuntimeContextKey };