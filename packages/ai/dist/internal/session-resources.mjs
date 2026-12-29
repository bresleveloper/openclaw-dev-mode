// packages/ai/src/session-resources.ts
const sessionResourceCleanups = /* @__PURE__ */ new Set();
const sessionResourceOwnerIds = /* @__PURE__ */ new WeakMap();
let nextSessionResourceOwnerId = 1;
function getSessionResourceOwnerId(owner) {
	const existing = sessionResourceOwnerIds.get(owner);
	if (existing !== void 0) return existing;
	const id = nextSessionResourceOwnerId++;
	sessionResourceOwnerIds.set(owner, id);
	return id;
}
function registerSessionResourceCleanup(cleanup) {
	sessionResourceCleanups.add(cleanup);
	return () => {
		sessionResourceCleanups.delete(cleanup);
	};
}
function cleanupSessionResources(sessionId, owner) {
	const errors = [];
	for (const cleanup of sessionResourceCleanups) try {
		cleanup(sessionId, owner);
	} catch (error) {
		errors.push(error);
	}
	if (errors.length > 0) throw new AggregateError(errors, "Failed to cleanup session resources");
}
const PROVIDER_STATE_SCOPE = Symbol("providerStateScope");
const PROVIDER_STATE_SOURCE = Symbol("providerStateSource");
function claimConversationProviderState(sessionId) {
	return { sessionId };
}
export { PROVIDER_STATE_SCOPE, PROVIDER_STATE_SOURCE, claimConversationProviderState, cleanupSessionResources, getSessionResourceOwnerId, registerSessionResourceCleanup };
