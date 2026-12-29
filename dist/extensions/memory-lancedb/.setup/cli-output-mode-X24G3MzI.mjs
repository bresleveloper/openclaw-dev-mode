import { getRootOptionAwareCommandPath } from "openclaw/plugin-sdk/cli-argv";
// extensions/memory-lancedb/cli-output-mode.ts
function isMemoryMachineOutput(params) {
	const [, command] = getRootOptionAwareCommandPath(params.argv, 2);
	return [
		"list",
		"query",
		"search"
	].includes(command ?? "");
}
export { isMemoryMachineOutput as t };
