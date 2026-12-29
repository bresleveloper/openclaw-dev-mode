import { t as readAcpSelectOption } from "./harness-config-option-JZgqbzGv.mjs";
import { createAcpRuntime } from "acpx/runtime";
// extensions/acpx/src/harness-catalog.ts
async function inspectNativeModelCatalog(agent, options, normalizeLevel) {
	const provider = `acp-${agent}`;
	const { agentCommand, signal: generation, timeoutMs = 12e4, ...environment } = options;
	const signal = AbortSignal.any([generation, AbortSignal.timeout(timeoutMs)]);
	signal.throwIfAborted();
	const records = /* @__PURE__ */ new Map();
	const runtime = createAcpRuntime({
		...environment,
		agentRegistry: {
			resolve: () => agentCommand,
			list: () => [agent]
		},
		sessionStore: {
			load: async (key) => records.get(key),
			save: async (record) => {
				records.set(record.acpxRecordId, record);
			}
		},
		permissionMode: "deny-all",
		nonInteractivePermissions: "deny",
		fs: false,
		terminal: false
	});
	const stop = () => void runtime.shutdown().catch(() => {});
	signal.addEventListener("abort", stop, { once: true });
	try {
		const handle = await runtime.ensureSession({
			sessionKey: "catalog",
			agent,
			mode: "oneshot"
		});
		const status = await runtime.getStatus({ handle });
		const input = [...records.values()].some((record) => record.agentCapabilities?.promptCapabilities?.image) ? ["text", "image"] : ["text"];
		const entries = (status.models?.availableModels ?? []).map(({ modelId: id, name }) => ({
			provider,
			id,
			name,
			nativeRuntime: provider,
			input
		}));
		const initial = status.details?.configOptions;
		const model = readAcpSelectOption(initial, "model");
		if (model && model.currentValue !== status.models?.currentModelId) return entries;
		for (const entry of entries) {
			let configOptions = initial;
			if (entry.id !== status.models?.currentModelId) {
				if (!model || signal.aborted) continue;
				try {
					configOptions = (await runtime.setConfigOption({
						handle,
						key: model.id,
						value: entry.id,
						signal
					})).configOptions;
				} catch {
					continue;
				}
				if (readAcpSelectOption(configOptions, "model")?.currentValue !== entry.id) continue;
			}
			const effort = readAcpSelectOption(configOptions, "thought_level");
			if (!effort) {
				entry.reasoning = false;
				continue;
			}
			const thinkingLevels = [...new Set(effort.values.filter((value) => normalizeLevel(value) === value))];
			if (thinkingLevels.includes(effort.currentValue)) {
				entry.reasoning = thinkingLevels.some((level) => level !== "off");
				entry.compat = {
					thinkingLevels,
					defaultThinkingLevel: effort.currentValue
				};
			}
		}
		return entries;
	} finally {
		signal.removeEventListener("abort", stop);
		await runtime.shutdown();
		generation.throwIfAborted();
	}
}
export { inspectNativeModelCatalog };
