import { M as Model, St as UserMessage, c as AssistantMessageEventStreamContract, dt as TextContent, f as Context, g as ImageContent, i as AssistantHistoryMessage, n as Api, ut as StreamOptions, yt as ToolResultMessage } from "./types-DBx6YwEE.mjs";
import "./index-CQ973RhE.mjs";
import { n as PROVIDER_STATE_SOURCE, r as ProviderStateScope, t as PROVIDER_STATE_SCOPE } from "./session-resources-DAiEX_Df.mjs";
import "./types-BduJ-sZq.mjs";
declare const PROVIDER_CONTEXT_HANDOFF: unique symbol;
declare const PROVIDER_MODEL_INPUT: unique symbol;
declare const PROVIDER_DEFERRED_TOOL_NAMES: unique symbol;
declare const NATIVE_HISTORICAL_TOOL_CALL: unique symbol;
declare function isMediaUserMessage(message: {
  role: string;
  runtimeContextCarrier?: unknown;
  runtimeContext?: unknown;
  operatorMessage?: unknown;
}): boolean;
type TransportMedia = {
  readonly audio: "responses" | "blocks";
  readonly video?: "configured" | "declared";
};
declare function transportMedia(api: string | undefined): TransportMedia | undefined;
declare function acceptsAudioBlocks(api: string | undefined): boolean;
type AudioContent = Omit<ImageContent, "type"> & {
  type: "audio";
};
type VideoContent = Omit<ImageContent, "type"> & {
  type: "video";
};
type MediaContent = ImageContent | AudioContent | VideoContent;
type ModelInputContent = TextContent | MediaContent;
type ProviderUserMessage = Omit<UserMessage, "content"> & {
  content: string | ModelInputContent[];
};
type ProviderMessage = ProviderUserMessage | AssistantHistoryMessage | ToolResultMessage;
type ProviderContext = Omit<Context, "messages"> & {
  messages: ProviderMessage[];
};
type ProviderModel<TApi extends Api = Api> = Omit<Model<TApi>, "input"> & {
  input: ModelInputContent["type"][];
};
type ProviderContextHandoff = (() => Promise<ProviderContext>) & {
  hasAudio?: () => boolean;
};
type ProviderStreamOptions = StreamOptions & {
  [PROVIDER_CONTEXT_HANDOFF]?: ProviderContextHandoff;
  [PROVIDER_MODEL_INPUT]?: ProviderModel["input"];
  [PROVIDER_DEFERRED_TOOL_NAMES]?: ReadonlySet<string>;
  [PROVIDER_STATE_SCOPE]?: ProviderStateScope;
  [PROVIDER_STATE_SOURCE]?: string;
};
type ProviderStreamFunction<TApi extends Api = Api, TOptions extends StreamOptions = ProviderStreamOptions> = (model: ProviderModel<TApi>, context: ProviderContext, options?: TOptions) => AssistantMessageEventStreamContract;
declare function resolveProviderContext(context: Context | ProviderContext, options?: ProviderStreamOptions): Promise<ProviderContext>;
export { isMediaUserMessage as _, PROVIDER_CONTEXT_HANDOFF as a, ProviderContext as c, ProviderModel as d, ProviderStreamFunction as f, acceptsAudioBlocks as g, VideoContent as h, NATIVE_HISTORICAL_TOOL_CALL as i, ProviderContextHandoff as l, ProviderUserMessage as m, MediaContent as n, PROVIDER_DEFERRED_TOOL_NAMES as o, ProviderStreamOptions as p, ModelInputContent as r, PROVIDER_MODEL_INPUT as s, AudioContent as t, ProviderMessage as u, resolveProviderContext as v, transportMedia as y };