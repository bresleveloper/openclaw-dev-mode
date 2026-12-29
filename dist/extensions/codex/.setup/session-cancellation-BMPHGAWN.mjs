import { j as retainSharedCodexAppServerClientByInstanceId } from "./auth-cache-key-DDcRuGmb.mjs";
import { n as cancelRetainedCodexNativeThreadCommands } from "./native-process-authority-CH9lf3Cs.mjs";
import { t as codexNativeSubagentMonitorRuntime } from "./native-subagent-monitor-Dpr5TgOI.mjs";
import "./shared-client-CNHnt82H.mjs";
import { t as isSameCodexAppServerThreadOwner } from "./thread-ownership-CWurz0ll.mjs";
// extensions/codex/src/app-server/session-cancellation.ts
async function withCodexSessionDescendantCancellation(bindingStore, params, run) {
	const identity = {
		kind: "session",
		agentId: params.agentId,
		sessionKey: params.sessionKey,
		sessionId: params.sessionId
	};
	params.assertCurrent();
	const binding = await bindingStore.readAsync(identity);
	params.assertCurrent();
	if (!binding?.clientId) return run(async () => ({
		killed: 0,
		cancelledRequesters: []
	}));
	const prepared = await bindingStore.prepareRead(identity);
	if (!prepared) throw new Error("Codex descendant cancellation binding reader is unavailable");
	using reader = {
		read: prepared.read,
		[Symbol.dispose]: prepared.release
	};
	const lease = await retainSharedCodexAppServerClientByInstanceId(binding.clientId, { waitForExit: false });
	const assertBindingCurrent = () => {
		const current = reader.read();
		if (!current || !isSameCodexAppServerThreadOwner(current, binding)) throw new Error("Codex descendant cancellation binding changed");
	};
	try {
		params.assertCurrent();
		assertBindingCurrent();
		if (!lease) return run(async () => ({
			killed: 0,
			cancelledRequesters: []
		}));
		const client = lease.client;
		return await codexNativeSubagentMonitorRuntime.withDescendantCancellation(client, {
			...params,
			parentThreadId: binding.threadId,
			assertBindingCurrent
		}, (cancel) => run(async () => {
			const descendants = await cancel();
			if (params.requesterTurnRunId !== void 0) return descendants;
			const commands = await cancelRetainedCodexNativeThreadCommands(client, binding.threadId, params.acceptsRequest, () => {
				params.assertCurrent();
				assertBindingCurrent();
			});
			const errors = [...descendants.errors ?? [], ...commands.errors];
			return {
				...descendants,
				killed: descendants.killed + commands.killed,
				...errors.length > 0 && { errors }
			};
		}));
	} finally {
		await lease?.release();
	}
}
export { withCodexSessionDescendantCancellation };
