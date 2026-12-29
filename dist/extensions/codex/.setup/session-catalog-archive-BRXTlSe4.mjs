import "./session-binding-I9CFLWyw.mjs";
import { v as sessionBindingIdentity } from "./session-binding-record-CBMKsvDn.mjs";
import { t as assertCodexArchiveDescendantsUnowned } from "./thread-archive-guard-DMxLy2kr.mjs";
import { adoptionSessionKey, requireIdleThread } from "./session-catalog-adoption-q8Mxtifr.mjs";
import { catalogSessionActions } from "./session-catalog-node-adoption-DT3PYbjt.mjs";
import { o as CatalogParamsError } from "./session-catalog-parsing-DTPKwV3k.mjs";
import { listAgentIds } from "openclaw/plugin-sdk/agent-scope-runtime";
import { sessionCatalogAdoptedSourceKey } from "openclaw/plugin-sdk/session-catalog";
// extensions/codex/src/session-catalog-archive.ts
async function assertNoPendingSupervisionBranch(params) {
	const agentIds = [params.agentId, ...listAgentIds(params.config).filter((agentId) => agentId !== params.agentId)];
	const rests = [adoptionSessionKey(params.threadId, params.sourceHomeId)];
	if (params.sourceHomeId && params.allowLegacy === true) rests.push(adoptionSessionKey(params.threadId));
	const adoptedEntries = await Promise.all(agentIds.map((agentId) => params.runtime.agent.session.listSessionEntriesByKeyAsync({
		agentId,
		keySelection: {
			kind: "agent-rest",
			rests
		}
	})));
	for (const adopted of adoptedEntries.flat()) {
		if (adopted.entry.initializationPending === true) throw new CatalogParamsError("Codex session cannot be archived while its OpenClaw branch is initializing");
		const sessionId = adopted.entry.sessionId?.trim();
		if (!sessionId) continue;
		const binding = await params.bindingStore.readAsync(sessionBindingIdentity({
			sessionId,
			sessionKey: adopted.sessionKey,
			config: params.config
		}));
		if (binding?.connectionScope === "supervision" && binding.supervisionSourceThreadId === params.threadId && binding.pendingSupervisionBranch?.sourceThreadId === params.threadId) throw new CatalogParamsError("Codex session cannot be archived until its OpenClaw branch starts");
	}
}
async function archiveLocalCodexSession(params) {
	return await catalogSessionActions.enqueue(sessionCatalogAdoptedSourceKey(params.hostId ?? "gateway:local", params.threadId), () => params.bindingStore.withThreadArchiveFence(() => params.control.withPinnedConnection(async (control) => {
		await assertNoPendingSupervisionBranch(params);
		await control.requireEligibleThread(params.threadId);
		const thread = await control.readThread(params.threadId, false);
		if (thread.id !== params.threadId) throw new Error("Codex app-server returned a different thread than requested");
		requireIdleThread(thread, "archive");
		if (await params.bindingStore.hasOtherThreadOwner(params.threadId)) throw new CatalogParamsError("Codex session cannot be archived while it is attached to an OpenClaw session");
		await assertCodexArchiveDescendantsUnowned({
			bindingStore: params.bindingStore,
			threadId: params.threadId,
			listPage: (request) => control.listDescendantPage(request),
			assertDescendantIdle: async (descendantThreadId) => {
				const descendant = await control.readThread(descendantThreadId, false);
				if (descendant.id !== descendantThreadId) throw new Error("Codex app-server returned a different descendant than requested");
				requireIdleThread(descendant, "archive");
			}
		});
		await control.archiveThread(params.threadId);
		return { archived: true };
	})));
}
export { archiveLocalCodexSession };
