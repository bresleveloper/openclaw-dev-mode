import { Fc as ProviderRequestCapability, Ic as ProviderRequestTransport } from "./config-contracts-BcohV1Cu.js";
import { m as ModelRequestHeaders } from "./types-D14YIUEK.js";
import { t as ModelProviderRequestTransportOverrides } from "./provider-request-config.types-DvRbrDyG.js";
import "./provider-auth-helpers-CwFcE8ko.js";
import "./provider-credential-values-DVWFa-S1.js";
import "./provider-context-D54mEaUR.js";
import { r as ModelProviderConfig } from "./types.models-Ddzi36YQ.js";
import { j as PinnedDispatcherPolicy } from "./web-media-Cje1wGde.js";
import "./image-runtime-PQq2MVNk.js";
import "./openai-compatible-audio-CNJAcy1d.js";
import "./websocket-CiKwk27s.js";
import "./provider-network-policy-D8AyPCPz.js";
type ResolvedProviderHttpRequestConfig = {
  resolveProviderHeaderNames?: (headers: Headers) => string[];
  baseUrl: string;
  allowPrivateNetwork: boolean;
  headers: Headers;
  dispatcherPolicy?: PinnedDispatcherPolicy;
};
type ResolvedProviderHttpRequestConfigWithOriginTrust = ResolvedProviderHttpRequestConfig & {
  trustConfiguredBaseUrlOrigin: boolean;
};
declare function resolveProviderHttpRequestConfigWithOriginTrust(params: {
  baseUrl?: string;
  defaultBaseUrl: string;
  allowPrivateNetwork?: boolean;
  headers?: HeadersInit | ModelRequestHeaders;
  defaultHeaders?: ModelRequestHeaders;
  providerHeaders?: ModelProviderConfig["headers"];
  request?: ModelProviderRequestTransportOverrides;
  provider?: string;
  api?: string;
  capability?: ProviderRequestCapability;
  transport?: ProviderRequestTransport;
}): ResolvedProviderHttpRequestConfigWithOriginTrust;
declare function resolveProviderHttpRequestConfig(params: Parameters<typeof resolveProviderHttpRequestConfigWithOriginTrust>[0]): ResolvedProviderHttpRequestConfig;
export { resolveProviderHttpRequestConfig as t };