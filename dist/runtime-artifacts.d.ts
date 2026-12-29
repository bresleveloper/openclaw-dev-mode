import "./index-gmRP04kK.js";
import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
import { Bd as NodeBootstrapArtifactOptions, dt as PluginRegistry } from "./config-contracts-BcohV1Cu.js";
import { t as PluginManifestRecord } from "./manifest-registry.types-BNm0oa0q.js";
import { d as WorkerExecutionMode } from "./environments-Cgc4L55m.js";
import { n as WorkerAdmissionHandshake } from "./worker-admission-o762xxkt.js";
type TransferArtifact = {
  tarballPath: string;
  tarballSha256: string;
  tarballBytes: number;
};
type NodeBootstrapPluginSelection = {
  registry: {
    plugins: Array<Pick<PluginRegistry["plugins"][number], "id" | "enabled" | "status" | "rootDir" | "packageName" | "packageVersion">>;
    agentHarnesses: Array<{
      pluginId: string;
      harness: Pick<PluginRegistry["agentHarnesses"][number]["harness"], "cloudPlacement">;
    }>;
    nodeHostCommands: Array<{
      pluginId: string;
      command: {
        command: string;
      };
    }>;
  };
  metadata: {
    byPluginId: ReadonlyMap<string, Pick<PluginManifestRecord, "origin" | "trustedOfficialInstall" | "rootDir" | "packageName" | "packageVersion">>;
  };
  executionMode?: WorkerExecutionMode;
};
export declare function resolveNodeBootstrapPlugins(params: NodeBootstrapPluginSelection): Array<{
  id: string;
  root: string;
}>;
export declare function workerBundleArchiveRelativePath(sha256: string): string;
export declare function qualifyWorkerRuntimePlugins(options: {
  packageRoot: string;
  config: OpenClawConfig;
  signal?: AbortSignal;
}): Promise<NodeBootstrapPluginSelection>;
export type WorkerRuntimeArtifactExportOptions = Omit<NodeBootstrapArtifactOptions, "install"> & {
  outputDirectory: string;
  signal?: AbortSignal;
};
export declare function prepareWorkerRuntimeArtifacts(options: WorkerRuntimeArtifactExportOptions): Promise<Readonly<{
  schema: "openclaw.worker-runtime-artifacts.v1";
  platform: NodeJS.Platform;
  arch: NodeJS.Architecture;
  nodeBootstrap: Readonly<{
    tarballPath: string;
    tarballSha256: string;
    tarballBytes: number;
    openclawVersion: string;
    buildId: string;
    manifestSha256?: string;
    install?: "bundle" | "npm";
    platforms?: readonly {
      platform: string;
      arch: string;
    }[];
    enabledPluginIds: readonly string[];
    installLock?: Promise<TransferArtifact | undefined>;
  }>;
  workerBundle: Readonly<{
    bundleHash: WorkerAdmissionHandshake["bundleHash"];
    openclawVersion: WorkerAdmissionHandshake["openclawVersion"];
    protocolFeatures: readonly string[];
    install: "bundle";
    tarballBytes: number;
    tarballSha256: string;
    tarballPath: string;
  }>;
}>>;
export type { NodeBootstrapPluginSelection };