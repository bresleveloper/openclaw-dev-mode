type PluginCommandRunResult = {
  code: number;
  stdout: string;
  stderr: string;
};
type PluginCommandRunOptions = {
  argv: string[];
  timeoutMs: number;
  cwd?: string;
  env?: NodeJS.ProcessEnv;
};
declare function runPluginCommandWithTimeout(options: PluginCommandRunOptions): Promise<PluginCommandRunResult>;
export { PluginCommandRunResult as n, runPluginCommandWithTimeout as r, PluginCommandRunOptions as t };