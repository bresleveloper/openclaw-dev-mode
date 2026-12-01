import "./config-contracts-BcsHtjyP.js";
import "./types.openclaw-A0y1x1SF.js";
import "./usage-cost-C26FsRzE.js";
import "./registry-contribution-types-BwkrfA7P.js";
import { y as SsrFPolicy } from "./web-media-BZaKJeDp.js";
import "./embedding-provider-runtime-types-Bw9WkWLn.js";
import "./provider-network-policy-CN-m719S.js";
/** Resolve current credentials for one request, or refresh after an expired-token rejection. */
type RemoteEmbeddingRequestAuth = (params: {
  forceRefresh: boolean;
  signal?: AbortSignal;
}) => Promise<Record<string, string>>;
/** HTTP client details required by a remote embedding provider. */
type RemoteEmbeddingClient = {
  baseUrl: string;
  headers: Record<string, string>;
  ssrfPolicy?: SsrFPolicy;
  fetchImpl?: typeof fetch;
  resolveRequestHeaders?: RemoteEmbeddingRequestAuth;
  model: string;
};
export { RemoteEmbeddingClient as t };