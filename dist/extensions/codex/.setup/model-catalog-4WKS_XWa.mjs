import { i as rememberCodexAccessProgramCatalog } from "./access-program-BowdGTmB.mjs";
import { a as resolveCodexAppServerAuthProfileStore, r as resolveCodexAppServerAuthProfileId } from "./auth-profile-LCML3rT0.mjs";
import { i as isCodexAppServerIndeterminateRequestCancellationError } from "./client-DUX-12q9.mjs";
import { p as readCodexPluginConfig } from "./config-parsing-B0KqTiom.mjs";
import { n as resolveCodexAppServerRuntimeOptions } from "./config-runtime-C0Uzlv_l.mjs";
import { M as retireSharedCodexAppServerClientIfCurrent } from "./auth-cache-key-DDcRuGmb.mjs";
import { a as readCodexAppServerConfigOptions, i as ownsCodexAppServerProcess } from "./launch-args-1QdIyYoa.mjs";
import { i as buildCodexRuntimeModelParams } from "./harness-CSnvcIvm.mjs";
import { d as startCodexModelListing, i as listAllCodexAppServerModels } from "./models-BIbQ7v7v.mjs";
import { probeCodexNativeAuth } from "./native-auth-CGpz-c9Z.mjs";
import { r as isJsonObject } from "./protocol-CfYg6oj5.mjs";
import { a as withCodexAppServerJsonClient } from "./request-BX-hn3hM.mjs";
import { i as isCodexResponsesOAuthCredential } from "./responses-oauth-nlc8-s5x.mjs";
import { f as CodexAppServerRpcError } from "./attempt-timeouts-O9-yu0Ej.mjs";
import { r as captureSharedCodexAppServerCatalogLifetime } from "./shared-client-CNHnt82H.mjs";
import { sha256Hex } from "openclaw/plugin-sdk/node-crypto-runtime";
import { resolveOpenAICodexAuthIdentity } from "openclaw/plugin-sdk/provider-auth";
import { resolveCodexChatgptUserId } from "openclaw/plugin-sdk/provider-oauth-runtime";
// extensions/codex/src/app-server/model-catalog.ts
const INPUT_TYPES = /* @__PURE__ */ new Set([
	"text",
	"image",
	"audio",
	"video",
	"document"
]);
function isModelInputType(value) {
	return INPUT_TYPES.has(value);
}
function resolveSharedCatalogProfileId(store, accountId, userId) {
	if (!store || !accountId) return;
	let match;
	for (const [profileId, credential] of Object.entries(store.profiles)) {
		if (credential.provider !== "openai" || credential.type === "api_key") continue;
		const identity = resolveOpenAICodexAuthIdentity(credential.type === "oauth" ? credential : { access: credential.token ?? "" });
		const access = credential.type === "oauth" ? credential.access : credential.token ?? "";
		if (identity.accountId === accountId && resolveCodexChatgptUserId(access) === userId) {
			if (match) return;
			match = profileId;
		}
	}
	return match;
}
async function readCatalogScope(request, localArgs) {
	try {
		const response = await request({
			method: "config/read",
			requestParams: {
				includeLayers: false,
				cwd: "."
			}
		});
		if (isJsonObject(response?.config)) return typeof response.config.model_catalog_json === "string" ? "pinned" : "account";
	} catch (error) {
		if (!(error instanceof CodexAppServerRpcError && error.method === "config/read")) throw error;
	}
	return localArgs && readCodexAppServerConfigOptions(localArgs).some(({ name, value }) => (name === "-c" || name === "--config") && /^\s*model_catalog_json\s*=/u.test(value ?? "")) ? "pinned" : "unknown";
}
function codexAppServerModelsToCatalogEntries(models, runtime, scope, authProfileId, accountKey) {
	return models.map((model, providerOrder) => {
		const input = model.inputModalities.filter(isModelInputType);
		const runtimeParams = buildCodexRuntimeModelParams(model.id, model.model);
		return {
			provider: "openai",
			id: model.id,
			name: model.displayName ?? model.id,
			providerOrder,
			nativeRuntime: runtime,
			...scope === "account" && authProfileId && { [Symbol.for("openclaw.internal.native-catalog-profile.v1")]: authProfileId },
			...scope === "account" && accountKey !== void 0 && { [Symbol.for("openclaw.internal.native-catalog-account.v1")]: accountKey },
			reasoning: model.supportedReasoningEfforts.length > 0,
			...input.length > 0 ? { input } : {},
			...runtimeParams ? { params: runtimeParams } : {},
			compat: {
				...scope === "pinned" && model.serviceTiers && { supportedServiceTiers: model.serviceTiers },
				supportsReasoningEffort: model.supportedReasoningEfforts.length > 0,
				supportedReasoningEfforts: model.supportedReasoningEfforts
			}
		};
	});
}
function createCodexAppServerModelCatalog(runtime) {
	const catalogScopes = /* @__PURE__ */ new WeakMap();
	const scopes = /* @__PURE__ */ new WeakMap();
	const scopeKey = (params) => JSON.stringify([
		params.agentId,
		params.agentDir,
		params.workspaceDir
	]);
	let disposed = false;
	return {
		dispose() {
			disposed = true;
		},
		read(params, pluginConfig) {
			const observation = scopes.get(params.config)?.get(scopeKey(params));
			return !disposed && params.provider === "openai" && observation !== void 0 && observation.pluginConfig === pluginConfig && observation.models?.has(params.modelId) && observation.accountType && observation.isCurrent?.() ? {
				accountType: observation.accountType,
				...observation.authMode ? { authMode: observation.authMode } : {}
			} : void 0;
		},
		async load(params, pluginConfig) {
			if (disposed) return { entries: [] };
			let observations = scopes.get(params.config);
			if (!observations) {
				observations = /* @__PURE__ */ new Map();
				scopes.set(params.config, observations);
			}
			const key = scopeKey(params);
			const previous = observations.get(key);
			const observation = { pluginConfig };
			observations.set(key, observation);
			const configured = readCodexPluginConfig(pluginConfig);
			const discovery = configured.discovery;
			if (discovery?.enabled === false) return { entries: [] };
			const options = resolveCodexAppServerRuntimeOptions({ pluginConfig: configured });
			const ownsLocalProcess = ownsCodexAppServerProcess(options.start);
			const authProfileStore = options.start.homeScope === "agent" ? await resolveCodexAppServerAuthProfileStore({
				agentDir: params.agentDir,
				config: params.config
			}) : void 0;
			const authProfileId = authProfileStore ? resolveCodexAppServerAuthProfileId({
				store: authProfileStore,
				config: params.config
			}) : void 0;
			observation.authProfileId = authProfileId;
			const reusable = previous && previous.pluginConfig === pluginConfig && previous.authProfileId === authProfileId ? previous.discovery : void 0;
			if (isCodexResponsesOAuthCredential(authProfileStore?.profiles[authProfileId ?? ""])) return { entries: [] };
			const usesNativeHome = ownsLocalProcess && options.start.homeScope === "user";
			const native = usesNativeHome ? await probeCodexNativeAuth({ pluginConfig: configured }) : void 0;
			if (usesNativeHome && !native || disposed || observations.get(key) !== observation) return { entries: [] };
			const { start } = options;
			const timeoutMs = discovery?.timeoutMs ?? 1e4;
			const result = await withCodexAppServerJsonClient({
				startOptions: start,
				pluginConfig: configured,
				config: params.config,
				agentDir: params.agentDir,
				timeoutMs,
				...authProfileStore ? {
					authProfileStore,
					authProfileId
				} : {},
				...ownsLocalProcess && start.homeScope === "agent" && !authProfileId ? { authRequirement: "environment-api-key" } : {}
			}, async (request, client) => {
				try {
					const startupIsCurrent = captureSharedCodexAppServerCatalogLifetime(client);
					let current = await request({
						method: "account/read",
						requestParams: { refreshToken: false }
					});
					if (!startupIsCurrent()) current = await request({
						method: "account/read",
						requestParams: { refreshToken: false }
					});
					const account = JSON.stringify(current);
					if (reusable?.client === client && reusable.account === account && reusable.isCurrent() && performance.now() - reusable.listedAt < 3e5) return reusable;
					const isCurrent = captureSharedCodexAppServerCatalogLifetime(client);
					const retained = catalogScopes.get(client);
					const scope = retained?.account === account && retained.isCurrent() ? retained.scope : await readCatalogScope(request, ownsLocalProcess ? start.args : void 0);
					const listing = startCodexModelListing();
					const listed = await listAllCodexAppServerModels({
						request,
						limit: 100,
						includeHidden: true
					});
					const settled = await request({
						method: "account/read",
						requestParams: { refreshToken: false }
					});
					const observedType = settled.account?.type;
					const accountType = settled.requiresOpenaiAuth ? observedType === "apiKey" || observedType === "chatgpt" ? observedType : void 0 : void 0;
					const sameAccount = account === JSON.stringify(settled);
					return {
						models: listed.models,
						scope,
						chatgptUserId: settled.userId ?? void 0,
						chatgptAccountId: accountType === "chatgpt" ? settled.workspaceRouting?.chatgptAccountId : void 0,
						client,
						account,
						isCurrent: () => sameAccount && isCurrent(),
						...listing,
						accountType
					};
				} catch (error) {
					if (isCodexAppServerIndeterminateRequestCancellationError(error)) retireSharedCodexAppServerClientIfCurrent(client);
					throw error;
				}
			});
			if (disposed || observations.get(key) !== observation || !result.isCurrent()) return { entries: [] };
			const { account, isCurrent, scope } = result;
			if (scope !== "unknown") catalogScopes.set(result.client, {
				account,
				isCurrent,
				scope
			});
			observation.discovery = result;
			rememberCodexAccessProgramCatalog(result.client, result);
			const models = result.models.filter((model) => !model.hidden || params.configuredModelRefs?.some((ref) => ref.provider === "openai" && ref.model === model.id));
			observation.models = new Set(models.map((model) => model.id));
			observation.accountType = !usesNativeHome || native?.mode === "api-key" && result.accountType === "apiKey" || (native?.mode === "oauth" || native?.mode === "token") && result.accountType === "chatgpt" ? result.accountType : void 0;
			observation.isCurrent = result.isCurrent;
			observation.authMode = observation.accountType === "apiKey" ? "api_key" : observation.accountType === "chatgpt" && (native?.mode === "oauth" || native?.mode === "token") ? native.mode : void 0;
			const catalogProfile = ownsLocalProcess ? authProfileId : resolveSharedCatalogProfileId(authProfileStore, result.chatgptAccountId, result.chatgptUserId);
			return {
				entries: codexAppServerModelsToCatalogEntries(models, runtime, result.scope, catalogProfile, result.chatgptUserId && result.chatgptAccountId ? sha256Hex(JSON.stringify([result.chatgptUserId, result.chatgptAccountId])) : result.accountType === "apiKey" ? void 0 : null),
				outcomes: [{
					provider: "openai",
					status: observation.accountType ? "ready" : "unavailable",
					...observation.accountType ? { modelAccessPrograms: models.flatMap((model) => model.availableAccessPrograms ? [{
						modelId: model.id,
						runtimeId: runtime,
						cyber: model.availableAccessPrograms.cyber
					}] : []) } : {}
				}]
			};
		}
	};
}
export { createCodexAppServerModelCatalog };
