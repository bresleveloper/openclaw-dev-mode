import { createAgentRegistry } from "acpx/agent-registry";
// extensions/acpx/src/native-cli-launch.ts
const NATIVE_CLI_LAUNCHES = { antigravity: {
	argv: ["agy", "acp"],
	signInArgs: ["--login"],
	updateArgs: ["update"]
} };
function resolveNativeCliLaunch(agentId) {
	const launch = Object.hasOwn(NATIVE_CLI_LAUNCHES, agentId) ? NATIVE_CLI_LAUNCHES[agentId] : null;
	if (!launch) return;
	const inspected = createAgentRegistry({ overrides: { [agentId]: [...launch.argv] } }).inspect(agentId)?.launch;
	if (inspected?.kind !== "installed") return;
	const [cli = ""] = inspected.argv;
	return {
		argv: inspected.argv,
		signInCommand: [...inspected.argv, ...launch.signInArgs],
		updateCommand: [cli, ...launch.updateArgs]
	};
}
function withNativeCliLaunches(configured) {
	const overrides = {};
	for (const agentId of Object.keys(NATIVE_CLI_LAUNCHES)) {
		const launch = Object.hasOwn(configured, agentId) ? void 0 : resolveNativeCliLaunch(agentId);
		if (launch) overrides[agentId] = launch.argv;
	}
	return {
		...overrides,
		...configured
	};
}
export { withNativeCliLaunches as n, resolveNativeCliLaunch as t };
