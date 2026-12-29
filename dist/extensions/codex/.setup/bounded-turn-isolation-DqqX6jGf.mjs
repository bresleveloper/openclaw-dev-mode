import "./config-xpbfYeW4.mjs";
import { n as isCodexAppServerProxyLaunch } from "./launch-args-1QdIyYoa.mjs";
import { n as resolveCodexAppServerRuntimeOptions } from "./config-runtime-C0Uzlv_l.mjs";
// extensions/codex/src/app-server/bounded-turn-isolation.ts
function resolveCodexBoundedTurnIsolation(options) {
	return resolveCodexBoundedTurnLaunch(options).isolation;
}
function resolveCodexBoundedTurnLaunch(options) {
	const { start } = resolveCodexAppServerRuntimeOptions({ pluginConfig: options.pluginConfig });
	return {
		isolation: start.transport === "stdio" && (start.homeScope === "agent" || options.requireIsolatedAuth === true) && !isCodexAppServerProxyLaunch(start.args) ? "private-stdio" : "configured-transport",
		commandSource: start.commandSource
	};
}
export { resolveCodexBoundedTurnLaunch as n, resolveCodexBoundedTurnIsolation as t };
