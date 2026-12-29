import { t as SubsystemLogger } from "../../subsystem-wnS6DJyq.js";
import { Cg as GenerateImageRuntimeResult, RO as MusicGenerationProvider, Sg as GenerateImageParams, cb as getProviderEnvVarsCore, qN as AdmittedRunOperatorAuthority, yO as VideoGenerationProvider, zO as ImageGenerationProvider } from "../../config-contracts-BcohV1Cu.js";
import { r as OpenClawConfig } from "../../types.openclaw-aZt8pS9q.js";
declare const { listProviders: listImageGenerationProviders, getProvider: getImageGenerationProvider }: {
  listProviders: (cfg?: OpenClawConfig, additionalProviderIds?: readonly string[]) => ImageGenerationProvider[];
  getProvider: (providerId: string | undefined, cfg?: OpenClawConfig) => ImageGenerationProvider | undefined;
};
declare const { listProviders: listMusicGenerationProviders, getProvider: getMusicGenerationProvider }: {
  listProviders: (cfg?: OpenClawConfig, additionalProviderIds?: readonly string[]) => MusicGenerationProvider[];
  getProvider: (providerId: string | undefined, cfg?: OpenClawConfig) => MusicGenerationProvider | undefined;
};
declare const { listProviders: listVideoGenerationProviders, getProvider: getVideoGenerationProvider }: {
  listProviders: (cfg?: OpenClawConfig, additionalProviderIds?: readonly string[]) => VideoGenerationProvider[];
  getProvider: (providerId: string | undefined, cfg?: OpenClawConfig) => VideoGenerationProvider | undefined;
};
declare const log: SubsystemLogger;
type ImageGenerationRuntimeDeps = {
  getProvider?: typeof getImageGenerationProvider;
  listProviders?: typeof listImageGenerationProviders;
  getProviderEnvVars?: typeof getProviderEnvVarsCore;
  log?: Pick<typeof log, "warn">;
  operatorAuthority?: AdmittedRunOperatorAuthority;
};
export declare function listRuntimeImageGenerationProviders(params?: {
  config?: OpenClawConfig;
}, deps?: ImageGenerationRuntimeDeps): ImageGenerationProvider[];
export declare function generateImage(params: GenerateImageParams, deps?: ImageGenerationRuntimeDeps): Promise<GenerateImageRuntimeResult>;
export type { GenerateImageParams, GenerateImageRuntimeResult };