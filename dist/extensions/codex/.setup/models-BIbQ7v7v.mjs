import { n as defineCodexBuildState } from "./build-state-CqQpNSiP.mjs";
import { n as assertCodexModelListResponse } from "./protocol-validators-B9OKHiIf.mjs";
import { createLazyRuntimeModule } from "openclaw/plugin-sdk/lazy-runtime";
import { normalizeOptionalString, normalizeUniqueTrimmedStringList } from "openclaw/plugin-sdk/string-coerce-runtime";
import { floorPositiveFiniteNumber } from "openclaw/plugin-sdk/number-runtime";
// extensions/codex/src/app-server/models.ts
const CODEX_MODEL_CACHE_TTL_MS = 3e5;
const loadSharedClient = createLazyRuntimeModule(() => import("./shared-client-CNHnt82H.mjs").then((n) => n.g));
const loadRequest = createLazyRuntimeModule(() => import("./request-BX-hn3hM.mjs").then((n) => n.i));
const DEFAULT_MODEL_DISCOVERY_TIMEOUT_MS = 1e4;
async function listCodexAppServerModels(options = {}) {
	return await withCodexAppServerModelRequest(options, async (request) => requestModelListPage(request, options));
}
const listings = defineCodexBuildState("openclaw.codexModelListings", () => ({
	order: 0,
	scopes: /* @__PURE__ */ new WeakMap(),
	threads: /* @__PURE__ */ new WeakMap()
}))();
function startCodexModelListing() {
	return {
		listedAt: performance.now(),
		order: ++listings.order
	};
}
function newerCodexModelListing(candidate, previous) {
	return candidate.listedAt === previous.listedAt ? candidate.order > previous.order : candidate.listedAt > previous.listedAt;
}
function startCodexThreadModelScope(startup, turn) {
	const scope = {};
	listings.scopes.set(startup, scope);
	listings.scopes.set(turn, scope);
}
function threadAudioInput(client, model) {
	const snapshot = listings.threads.get(client);
	if (!snapshot || snapshot.revision !== client.getModelCatalogRevision() || client.getCloseError()) return;
	const input = snapshot.inputs.get(model);
	return input && performance.now() - input.listedAt < 3e5 ? input : void 0;
}
async function resolveCodexRecordingModel(params) {
	const { client, model, account, signal } = params;
	const scope = listings.scopes.get(signal);
	if (scope) scope.account = account;
	else listings.scopes.set(signal, { account });
	const input = threadAudioInput(client, model);
	const published = params.published?.get(model);
	if (input && input.scope?.account !== account && (!published || newerCodexModelListing(input, published))) await listCodexThreadModels(client, params.request, signal);
	const current = threadAudioInput(client, model);
	return {
		id: model,
		account,
		observed: current?.scope?.account === account ? current : void 0
	};
}
function codexModelExcludesAudio(client, selection, ...catalogs) {
	const model = typeof selection === "string" ? selection : selection.id;
	let input = threadAudioInput(client, model);
	if (typeof selection !== "string" && input?.scope?.account !== selection.account) input = selection.observed;
	for (const catalog of catalogs) {
		if (!catalog) continue;
		const next = (catalog.audioInputs ?? mergeCodexAudioInputs(catalog, catalog.models)).get(model);
		if (next && (!input || newerCodexModelListing(next, input))) input = next;
	}
	return Boolean(input?.excludesAudio && performance.now() - input.listedAt < 3e5);
}
async function listCodexThreadModels(client, request, signal) {
	const revision = client.getModelCatalogRevision?.();
	const listing = startCodexModelListing();
	const result = await listAllCodexAppServerModels({
		includeHidden: true,
		request
	});
	if (revision === void 0 || client.getModelCatalogRevision() !== revision || client.getCloseError()) return result;
	const previous = listings.threads.get(client);
	const inputs = mergeCodexAudioInputs({
		...listing,
		scope: signal && listings.scopes.get(signal)
	}, result.models, previous?.revision === revision ? previous.inputs : void 0);
	listings.threads.set(client, {
		revision,
		inputs
	});
	return result;
}
function mergeCodexAudioInputs(listing, models, inputs = /* @__PURE__ */ new Map()) {
	const now = performance.now();
	for (const [key, entry] of inputs) if (now - entry.listedAt >= 3e5) inputs.delete(key);
	const names = new Set(models.map((row) => row.model));
	for (const row of models) for (const key of names.has(row.id) ? [row.model] : [row.model, row.id]) {
		const current = inputs.get(key);
		if (!current || newerCodexModelListing(listing, current) || current.order === listing.order && !current.excludesAudio) inputs.set(key, {
			listedAt: listing.listedAt,
			order: listing.order,
			scope: listing.scope,
			excludesAudio: !row.inputModalities.includes("audio")
		});
	}
	return inputs;
}
async function listAllCodexAppServerModels(options = {}) {
	const maxPages = floorPositiveFiniteNumber(options.maxPages) ?? 20;
	return await withCodexAppServerModelRequest(options, async (request) => {
		const models = [];
		let nextCursor;
		for (let page = 0; page < maxPages; page += 1) {
			const result = await requestModelListPage(request, {
				...options,
				cursor: page === 0 ? options.cursor : nextCursor
			});
			models.push(...result.models);
			nextCursor = result.nextCursor;
			if (!nextCursor) break;
		}
		return nextCursor ? {
			models,
			nextCursor,
			truncated: true
		} : { models };
	});
}
async function withCodexAppServerModelRequest(options, run) {
	if (options.request) return await run(options.request);
	const timeoutMs = options.timeoutMs ?? 1e4;
	const { getLeasedSharedCodexAppServerClient, releaseLeasedSharedCodexAppServerClient } = await loadSharedClient();
	const { requestCodexAppServerClientJson } = await loadRequest();
	const client = await getLeasedSharedCodexAppServerClient({
		startOptions: options.startOptions,
		timeoutMs,
		authProfileId: options.authProfileId,
		authRequirement: options.authRequirement,
		agentDir: options.agentDir,
		config: options.config
	});
	try {
		return await run((request) => requestCodexAppServerClientJson({
			...request,
			client,
			timeoutMs,
			config: options.config
		}));
	} finally {
		releaseLeasedSharedCodexAppServerClient(client);
	}
}
async function requestModelListPage(request, options) {
	return readModelListResult(await request({
		method: "model/list",
		requestParams: {
			limit: options.limit ?? null,
			cursor: options.cursor ?? null,
			includeHidden: options.includeHidden ?? null
		}
	}));
}
function readModelListResult(value) {
	const response = assertCodexModelListResponse(value);
	const models = response.data.map(readCodexModel);
	const nextCursor = response.nextCursor;
	return {
		models,
		...nextCursor ? { nextCursor } : {}
	};
}
function readCodexModel(value) {
	const id = normalizeOptionalString(value.id);
	const model = normalizeOptionalString(value.model);
	if (!id || !model) throw new Error("Invalid Codex app-server model/list response: model id and name must be non-empty strings");
	const displayName = normalizeOptionalString(value.displayName);
	const description = normalizeOptionalString(value.description);
	const defaultReasoningEffort = normalizeOptionalString(value.defaultReasoningEffort);
	return {
		id,
		model,
		...displayName ? { displayName } : {},
		...description ? { description } : {},
		hidden: value.hidden,
		...value.availableAccessPrograms ? { availableAccessPrograms: { cyber: value.availableAccessPrograms.cyber.map((program) => program === "daybreakBlue" ? "daybreak_blue" : program === "daybreakRed" ? "daybreak_red" : "standard") } } : {},
		isDefault: value.isDefault,
		inputModalities: value.inputModalities ?? ["text", "image"],
		...value.serviceTiers && { serviceTiers: normalizeUniqueTrimmedStringList(value.serviceTiers.map((tier) => tier.id)) },
		supportedReasoningEfforts: normalizeUniqueTrimmedStringList(value.supportedReasoningEfforts.map((entry) => entry.reasoningEffort)),
		...defaultReasoningEffort ? { defaultReasoningEffort } : {},
		...value.multiAgentVersion !== void 0 ? { multiAgentVersion: value.multiAgentVersion } : {}
	};
}
export { listCodexAppServerModels as a, newerCodexModelListing as c, startCodexModelListing as d, startCodexThreadModelScope as f, listAllCodexAppServerModels as i, readModelListResult as l, DEFAULT_MODEL_DISCOVERY_TIMEOUT_MS as n, listCodexThreadModels as o, codexModelExcludesAudio as r, mergeCodexAudioInputs as s, CODEX_MODEL_CACHE_TTL_MS as t, resolveCodexRecordingModel as u };
