import { p as readCodexPluginConfig } from "./config-parsing-B0KqTiom.mjs";
import { n as resolveCodexAppServerRuntimeOptions } from "./config-runtime-C0Uzlv_l.mjs";
import { n as isCodexAppServerProxyLaunch, t as buildCodexLoginStatusArgs } from "./launch-args-1QdIyYoa.mjs";
import { d as resolveManagedCodexAppServerStartOptions } from "./managed-binary-CL4S-PxI.mjs";
import { n as resolveCodexAppServerSpawnEnv } from "./transport-stdio-pvRzkveM.mjs";
import { materializeWindowsSpawnProgram, resolveWindowsSpawnProgram } from "openclaw/plugin-sdk/windows-spawn";
import { runUtf8CommandWithTimeout } from "openclaw/plugin-sdk/process-runtime";
// extensions/codex/src/app-server/native-auth.ts
const OPENAI_LOGIN_MODES = {
	"Logged in using ChatGPT": "oauth",
	"Logged in using access token": "token",
	"Logged in using personal access token": "token"
};
async function probeCodexNativeAuth(params) {
	params.signal?.throwIfAborted();
	try {
		const pluginConfig = params.pluginConfig ?? readCodexPluginConfig(params.config?.plugins?.entries?.codex?.config);
		const options = resolveCodexAppServerRuntimeOptions({
			pluginConfig,
			env: params.env
		});
		if (options.start.transport !== "stdio" || options.start.homeScope !== "user" || isCodexAppServerProxyLaunch(options.start.args)) return;
		const start = await resolveManagedCodexAppServerStartOptions(options.start, {
			pluginRoot: params.pluginRoot,
			preferInstalled: false
		});
		const env = resolveCodexAppServerSpawnEnv(start, params.env ?? process.env);
		const invocation = materializeWindowsSpawnProgram(resolveWindowsSpawnProgram({
			command: start.command,
			env,
			packageName: "@openai/codex"
		}), buildCodexLoginStatusArgs(start.args));
		const result = await runUtf8CommandWithTimeout([invocation.command, ...invocation.argv], {
			baseEnv: env,
			timeoutMs: 3e3,
			signal: params.signal,
			killProcessTree: true
		});
		params.signal?.throwIfAborted();
		if (result.termination !== "exit" || result.code !== 0) return;
		const line = `${result.stdout}\n${result.stderr}`.split("\n").map((value) => value.trim()).find((value) => value.startsWith("Logged in using ") || value.startsWith("API key configured - "));
		const mode = line && (line.startsWith("Logged in using an API key - ") || line.startsWith("API key configured - ") ? "api-key" : OPENAI_LOGIN_MODES[line]);
		return mode ? {
			apiKey: "codex-app-server",
			source: "Codex native login",
			mode,
			nativeAuth: {
				runtime: "codex",
				mode
			}
		} : void 0;
	} catch {
		params.signal?.throwIfAborted();
		return;
	}
}
export { probeCodexNativeAuth };
