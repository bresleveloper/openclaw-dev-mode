// extensions/acpx/src/harness-session-key.ts
const harnessSessionKey = (agentId, harnessId, sessionId) => `agent:${agentId}:harness:${harnessId}:${sessionId}`;
// extensions/acpx/src/vibe-model.ts
function mistralVersionKey(model) {
	return model.replace(/(?<=\d)\.(?=\d)/g, "-").replace(/(?<=\d)(-0)+$/, "");
}
function resolveVibeMistralModelId(model, advertisedIds) {
	if (advertisedIds.includes(model)) return model;
	if (!/^mistral-[a-z]+-\d+(?:[.-]\d+)*$/.test(model)) return;
	const key = mistralVersionKey(model);
	const matches = advertisedIds.filter((id) => mistralVersionKey(id) === key);
	return matches.length === 1 ? matches[0] : void 0;
}
function projectVibeMistralModels(entries, refs = []) {
	const advertised = entries.map(({ id }) => id);
	const projected = /* @__PURE__ */ new Map();
	for (const { provider, model } of refs) {
		if (provider !== "mistral") continue;
		const selected = resolveVibeMistralModelId(model, advertised);
		const entry = entries.find(({ id }) => id === selected);
		if (entry) projected.set(model, {
			...entry,
			provider,
			id: model
		});
	}
	return [...projected.values()];
}
export { resolveVibeMistralModelId as n, harnessSessionKey as r, projectVibeMistralModels as t };
