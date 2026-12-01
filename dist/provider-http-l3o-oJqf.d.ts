import { DS as ProviderRequestTransport, ES as ProviderRequestCapability } from "./config-contracts-BcsHtjyP.js";
import "./types.openclaw-A0y1x1SF.js";
import { f as ModelRequestHeaders } from "./types-BayJeRWe.js";
import { t as ModelProviderRequestTransportOverrides } from "./provider-request-config.types-Bt5P_fT4.js";
import { _ as PinnedDispatcherPolicy } from "./web-media-BZaKJeDp.js";
import "./image-runtime-CXgp8GGO.js";
import "./websocket-D7KFeEfD.js";
import "./provider-context-CpgCkjY9.js";
import "./provider-auth-helpers-DqE3C8k-.js";
import "./provider-credential-values-CtEhgdpI.js";
import "./provider-network-policy-CN-m719S.js";
type ResolvedProviderHttpRequestConfig = {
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
  request?: ModelProviderRequestTransportOverrides;
  provider?: string;
  api?: string;
  capability?: ProviderRequestCapability;
  transport?: ProviderRequestTransport;
}): ResolvedProviderHttpRequestConfigWithOriginTrust;
declare function resolveProviderHttpRequestConfig(params: Parameters<typeof resolveProviderHttpRequestConfigWithOriginTrust>[0]): ResolvedProviderHttpRequestConfig;
export { resolveProviderHttpRequestConfig as t };