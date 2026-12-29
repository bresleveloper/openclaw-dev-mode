// extensions/codex/src/bwrap-denial.ts
const BWRAP_DENIAL = /^bwrap: (?:loopback: Failed RTM_NEW(?:ADDR|LINK)|setting up uid map: Permission denied|No permissions to create a new namespace)\b/u;
function findCodexBwrapDenial(output) {
	return output.split(/\r?\n/u).map((line) => line.trim()).find((line) => BWRAP_DENIAL.test(line));
}
export { findCodexBwrapDenial as t };
