import { h as setManagedCodexPluginRoot } from "./.setup/managed-binary-CL4S-PxI.mjs";
import { t as buildCodexMigrationProvider } from "./.setup/provider-DRg4n6RX.mjs";
import path from "node:path";
import { fileURLToPath } from "node:url";
// extensions/codex/migration-provider-api.ts
function buildMigrationProvider(params) {
	setManagedCodexPluginRoot(path.dirname(fileURLToPath(import.meta.url)));
	return buildCodexMigrationProvider(params);
}
export { buildMigrationProvider };
