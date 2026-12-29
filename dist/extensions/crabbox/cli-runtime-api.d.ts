import "../../config-contracts-BcohV1Cu.js";
import "../../secret-ref-runtime-DhK4TWpJ.js";
import { v as CommandOptions, x as SpawnResult } from "../../web-media-Cje1wGde.js";
import "@openclaw/proc-safe/inspect";
declare const CRABBOX_ENROLLABLE_TARGETS: readonly ["linux", "windows/wsl2", "windows/normal", "macos"];
type CrabboxOperatingSystem = (typeof CRABBOX_ENROLLABLE_TARGETS)[number];
type CrabboxOfflineRuntimeSetupOptions = {
  nodeBootstrap: {
    install?: "bundle";
    localPath: string;
    sha256: string;
    bytes: number;
    openclawVersion: string;
    buildId: string;
    manifestSha256: string;
    enabledPluginIds: readonly string[];
  };
  workerBundle: {
    localPath: string;
    sha256: string;
    bytes: number;
    packageRelativePath: string;
  };
  target?: CrabboxOperatingSystem;
};
type CrabboxRuntimeInstallationIdentity = {
  nodeBootstrap: {
    sha256: string;
    bytes: number;
    manifestSha256: string;
    buildId: string;
    openclawVersion: string;
    enabledPluginIds: readonly string[];
  };
  workerBundle: {
    sha256: string;
    bytes: number;
    packageRelativePath: string;
  };
};
type CrabboxRuntimeInstallation = CrabboxRuntimeInstallationIdentity & {
  schema: "openclaw.runtime-installation.v1";
  disposition: "installed" | "existing-verified";
  installationVerified: true;
};
export declare function parseCrabboxRuntimeInstallation(value: unknown, expected: CrabboxRuntimeInstallationIdentity): CrabboxRuntimeInstallation;
export declare function readCrabboxRuntimeInstallation(output: string, expected: CrabboxRuntimeInstallationIdentity): CrabboxRuntimeInstallation;
declare function createCrabboxOfflineRuntimeSetup$1(params: CrabboxOfflineRuntimeSetupOptions): {
  command: string;
  forwardedEnv: Record<string, string>;
};
declare function createCrabboxRuntimeCacheVerification$1(params: CrabboxRuntimeInstallationIdentity & {
  target?: CrabboxOperatingSystem;
}): {
  command: string;
  forwardedEnv: Record<string, string>;
};
declare function runCrabboxProcess(argv: string[], options: CommandOptions & {
  timeoutMs: number;
}): Promise<SpawnResult>;
type CrabboxCommandRunner = typeof runCrabboxProcess;
type CrabboxBinary = {
  binary: string;
  version: string;
  rejected?: string;
};
declare function ensureManagedCrabboxBinary$1(params?: {
  binary?: string;
  fallbackBinary?: string;
  cwd?: string;
  runCommand?: CrabboxCommandRunner;
  env?: NodeJS.ProcessEnv;
  signal?: AbortSignal;
}): Promise<CrabboxBinary>;
type CrabboxBinaryOptions = {
  cwd?: string;
  explicit?: string;
  isExecutable?: (candidate: string) => boolean;
  openclawRoot?: string;
  pathEnv?: string;
  platform?: NodeJS.Platform;
};
export declare function resolveCrabboxBinary(params: CrabboxBinaryOptions): string;
export declare function findCrabboxBinary(params: CrabboxBinaryOptions): string | undefined;
export declare function createCrabboxOfflineRuntimeSetup(params: Parameters<typeof createCrabboxOfflineRuntimeSetup$1>[0]): Promise<{
  command: string;
  forwardedEnv: Record<string, string>;
}>;
export declare function createCrabboxRuntimeCacheVerification(params: Parameters<typeof createCrabboxRuntimeCacheVerification$1>[0]): Promise<{
  command: string;
  forwardedEnv: Record<string, string>;
}>;
export declare function ensureManagedCrabboxBinary(params?: Parameters<typeof ensureManagedCrabboxBinary$1>[0]): Promise<CrabboxBinary>;
export type { CrabboxBinary, CrabboxRuntimeInstallation, CrabboxRuntimeInstallationIdentity };