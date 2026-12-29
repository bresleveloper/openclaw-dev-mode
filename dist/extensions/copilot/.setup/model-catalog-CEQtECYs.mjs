import { n as resolveCopilotAuth } from "./auth-bridge-YjX4533P.mjs";
import { racePromiseWithAbortSignal } from "openclaw/plugin-sdk/time-runtime";
import { buildTimeoutAbortSignal } from "openclaw/plugin-sdk/extension-shared";
import { resolveApiKeyForProvider } from "openclaw/plugin-sdk/provider-auth-runtime";
// extensions/copilot/src/model-catalog.ts
function toCatalogEntries(result, runtime) {
	const entries = [];
	for (const model of result.models) {
		if (model.policy?.state === "disabled" || model.policy?.state === "unconfigured") continue;
		const { supports } = model.capabilities;
		const supportsReasoningEffort = supports?.reasoningEffort;
		const { supportedReasoningEfforts } = model;
		const entry = {
			id: model.id,
			name: model.name,
			provider: "github-copilot",
			nativeRuntime: runtime,
			input: supports?.vision ? ["text", "image"] : ["text"]
		};
		if (supportsReasoningEffort !== void 0 || supports?.thinking !== void 0) entry.reasoning = supportsReasoningEffort === true || supports?.thinking === true;
		if (model.capabilities.limits?.max_context_window_tokens) entry.contextWindow = model.capabilities.limits.max_context_window_tokens;
		if (supportsReasoningEffort !== void 0 || supportedReasoningEfforts) entry.compat = {
			...supportsReasoningEffort !== void 0 ? { supportsReasoningEffort } : {},
			...supportedReasoningEfforts ? { supportedReasoningEfforts } : {}
		};
		entries.push(entry);
	}
	if (result.auto?.tiers.some((tier) => tier.status.enabled && tier.status.pickerVisible !== false && (tier.fusionTier === "standard" || tier.fusionTier === "high" || tier.fusionTier === "max")) && !entries.some((entry) => entry.id === "fusion")) entries.push({
		id: "fusion",
		name: "Copilot Fusion",
		provider: "github-copilot",
		nativeRuntime: runtime
	});
	return entries;
}
async function loadCopilotModelCatalog(params, pool, runtime) {
	const timeout = buildTimeoutAbortSignal({
		timeoutMs: 3e4,
		operation: "Copilot model discovery"
	});
	let handle;
	try {
		const authScope = {
			provider: "github-copilot",
			cfg: params.config,
			agentDir: params.agentDir
		};
		const credential = await racePromiseWithAbortSignal(() => resolveApiKeyForProvider({
			...authScope,
			workspaceDir: params.workspaceDir,
			signal: timeout.signal
		}), timeout.signal);
		const auth = resolveCopilotAuth({
			agentId: params.agentId,
			agentDir: params.agentDir,
			resolvedApiKey: credential.apiKey,
			authProfileId: credential.profileId
		});
		const acquisition = pool.acquire(auth, {
			copilotHome: auth.copilotHome,
			useLoggedInUser: auth.authMode === "useLoggedInUser",
			...auth.gitHubToken ? { gitHubToken: auth.gitHubToken } : {}
		});
		try {
			handle = await racePromiseWithAbortSignal(acquisition, timeout.signal);
		} catch (error) {
			acquisition.then((lateHandle) => pool.release(lateHandle)).catch(() => void 0);
			throw error;
		}
		const client = handle.client;
		await racePromiseWithAbortSignal(() => client.start(), timeout.signal);
		const entries = toCatalogEntries(await racePromiseWithAbortSignal(() => client.rpc.models.list({}), timeout.signal), runtime);
		return {
			entries,
			outcomes: [{
				provider: "github-copilot",
				...credential.profileId ? { profileId: credential.profileId } : {},
				status: "ready",
				listedModelIds: entries.map((entry) => entry.id)
			}]
		};
	} catch {
		return {
			entries: [],
			outcomes: [{
				provider: "github-copilot",
				status: "unavailable"
			}]
		};
	} finally {
		timeout.cleanup();
		if (handle) await pool.release(handle);
	}
}
export { loadCopilotModelCatalog };
