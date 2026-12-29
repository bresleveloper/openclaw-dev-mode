import { p as readCodexPluginConfig } from "./config-parsing-B0KqTiom.mjs";
import "./config-xpbfYeW4.mjs";
import { t as buildCodexAppServerUsageSnapshot } from "./rate-limits-BbNdo4JC.mjs";
import { t as readCodexAppServerUsage } from "./request-BX-hn3hM.mjs";
import { n as resolveCodexAppServerRuntimeOptions } from "./config-runtime-C0Uzlv_l.mjs";
import { CODEX_APP_SERVER_AUTH_MARKER } from "openclaw/plugin-sdk/agent-runtime";
// extensions/codex/src/app-server/usage.ts
async function fetchCodexAppServerUsageSnapshot(ctx, options = {}) {
	if (ctx.token !== CODEX_APP_SERVER_AUTH_MARKER) return null;
	const appServer = resolveCodexAppServerRuntimeOptions({ pluginConfig: readCodexPluginConfig(options.pluginConfig) });
	const usage = await readCodexAppServerUsage({
		timeoutMs: ctx.timeoutMs,
		signal: ctx.signal,
		agentDir: ctx.agentDir,
		...ctx.authProfileId ? { authProfileId: ctx.authProfileId } : {},
		config: ctx.config,
		startOptions: appServer.start
	});
	const snapshot = buildCodexAppServerUsageSnapshot(usage.rateLimits);
	const accountEmail = ctx.email ?? usage.accountEmail;
	return accountEmail && !snapshot.error ? {
		...snapshot,
		accountEmail
	} : snapshot;
}
export { fetchCodexAppServerUsageSnapshot };
