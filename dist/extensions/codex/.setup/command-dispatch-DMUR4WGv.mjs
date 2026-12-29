import { n as describeControlFailure } from "./capabilities-DDtzRHUg.mjs";
import { s as formatCodexDisplayText } from "./command-formatters-Dz40I4P1.mjs";
import { createLazyRuntimeModule } from "openclaw/plugin-sdk/lazy-runtime";
// extensions/codex/src/command-dispatch.ts
const loadCommandHandlers = createLazyRuntimeModule(() => import("./command-handlers-BPege_vx.mjs"));
async function handleCodexCommand(ctx, options) {
	const { resolvePluginConfig, ...subcommandOptions } = options;
	try {
		const { handleCodexSubcommand } = await loadCommandHandlers();
		return await handleCodexSubcommand(ctx, {
			...subcommandOptions,
			pluginConfig: resolvePluginConfig?.() ?? subcommandOptions.pluginConfig
		});
	} catch (error) {
		return { text: `Codex command failed: ${formatCodexDisplayText(describeControlFailure(error))}` };
	}
}
export { handleCodexCommand };
