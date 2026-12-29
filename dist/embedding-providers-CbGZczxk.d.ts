import "./types.openclaw-aZt8pS9q.js";
import "./config-contracts-BcohV1Cu.js";
import "./usage-cost-kW86x4Ko.js";
import { N as SsrFPolicy } from "./web-media-Cje1wGde.js";
import "./embedding-provider-runtime-types-CPFFoIAh.js";
import "./provider-network-policy-D8AyPCPz.js";
type RemoteEmbeddingRequestAuth = (params: {
  forceRefresh: boolean;
  signal?: AbortSignal;
}) => Promise<Record<string, string>>;
type RemoteEmbeddingClient = {
  baseUrl: string;
  headers: Record<string, string>;
  ssrfPolicy?: SsrFPolicy;
  fetchImpl?: typeof fetch;
  resolveRequestHeaders?: RemoteEmbeddingRequestAuth;
  model: string;
};
export { RemoteEmbeddingClient as t };