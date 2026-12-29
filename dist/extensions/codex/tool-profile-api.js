import { p as readCodexPluginConfig } from "./.setup/config-parsing-B0KqTiom.mjs";
import { a as normalizeCodexDynamicToolName, t as codexDynamicToolExclusions } from "./.setup/dynamic-tool-profile-k5DxrqHI.mjs";
import { resolvePluginConfigObject } from "openclaw/plugin-sdk/plugin-config-runtime";
// extensions/codex/tool-profile-api.ts
function filterDynamicToolNames(names, config) {
	const excludes = codexDynamicToolExclusions(readCodexPluginConfig(resolvePluginConfigObject(config, "codex")));
	return names.filter((name) => !excludes.has(normalizeCodexDynamicToolName(name)));
}
export { filterDynamicToolNames };
