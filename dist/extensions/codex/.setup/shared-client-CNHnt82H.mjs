import { t as __exportAll } from "./rolldown-runtime-nwUcYXjP.mjs";
import { n as defineCodexBuildState, t as codexBuildSymbol } from "./build-state-CqQpNSiP.mjs";
import { A as retainSharedClientEntry, C as getSharedCodexAppServerClientState, D as refreshSharedClientIdleRetirement, E as ownCodexStartup, L as waitForCodexDesktopGeneration, M as retireSharedCodexAppServerClientIfCurrent, O as rekeySharedClientEntry, P as trackIsolatedCodexAppServerClient, R as readMacOSDesktopGenerationFingerprint, S as getOrCreateSharedClientEntry, T as isSharedCodexFallbackJoinError, a as readCodexCliAuthFileApiKey, b as createCodexAppServerStartupLifetime, c as resolveCodexAppServerPreparedApiKeyCacheKey, h as readCodexSessionMetaRecord, i as fingerprintTokenAuthProfileCacheKey, j as retainSharedCodexAppServerClientByInstanceId, k as releaseSharedClientEntry, n as CODEX_AUTH_JSON_FILENAME, o as readFirstNonEmptyEnv, r as fingerprintApiKeyAuthProfileCacheKey, s as resolveCodexAppServerFallbackApiKeyCacheKey, t as CODEX_APP_SERVER_API_KEY_ENV_VARS, u as observeCodexCatalogClient, v as SharedCodexFallbackJoinError, x as getCurrentSharedClientEntry, y as clearSharedCodexAppServerClientIfCurrentAndUnclaimed } from "./auth-cache-key-DDcRuGmb.mjs";
import { c as resolveCodexStartupTimeoutMs, h as codexPrewriteRejectionCause, n as CodexAppServerStartupError, o as buildCodexAppServerInitializeTimeoutError, t as CODEX_APP_SERVER_INITIALIZE_TIMEOUT_MESSAGE } from "./attempt-timeouts-O9-yu0Ej.mjs";
import { D as resolveCodexAppServerHomeDir, E as resolveCodexToolResultMaxBytes, M as withClearedEnvironmentVariables, N as withEphemeralCodexAuthStore, O as resolveCodexAppServerLocalHomeDir, P as withManagedCodexThreadUnloading, T as readCodexEffectiveConfig, a as resolveCodexAppServerRequestTimeoutMs, o as resolveCodexAppServerStartOptionsForAgent, s as resolveCodexComputerUseConfig, t as codexAppServerStartOptionsKey, y as CODEX_SESSION_OVERRIDABLE_LAYER_TYPES } from "./config-options-CSfl92rG.mjs";
import { n as CodexAppServerAuthProfileUnavailableError, r as formatCodexAuthProfileUnavailableMessage } from "./auth-profile-recovery-k4MyDRVM.mjs";
import { t as CODEX_APP_SERVER_AUTH_PROVIDER } from "./auth-profile-selection-CBpdk62o.mjs";
import { a as resolveCodexAppServerAuthProfileStore, i as resolveCodexAppServerAuthProfileIdForAgent, r as resolveCodexAppServerAuthProfileId, t as isCodexAppServerNativeAuthProfile } from "./auth-profile-LCML3rT0.mjs";
import { r as withCacheRoute, t as isRouteBaseUrl } from "./inference-cache-route-D8F2aCzC.mjs";
import { r as isJsonObject } from "./protocol-CfYg6oj5.mjs";
import { i as isCodexResponsesOAuthCredential, n as createCodexResponsesOAuth, o as resolveCodexInferenceCredential, r as isCodexResponsesOAuth, s as resolveCodexResponsesOAuthProfileFingerprint, t as CODEX_RESPONSES_OAUTH_PROVIDER } from "./responses-oauth-nlc8-s5x.mjs";
import { i as withCodexAppServerGitConfig, n as resolveCodexAppServerSpawnEnv, r as resolveCodexAppServerSpawnInvocation } from "./transport-stdio-pvRzkveM.mjs";
import { i as withTimeout$1 } from "./timeout-Cz21dyeM.mjs";
import { n as isCodexWebSocketOpenFailure } from "./transport-websocket-TAkjT-za.mjs";
import { t as CodexAppServerClient } from "./client-DUX-12q9.mjs";
import { b as resolveMacOSDesktopCodexBundledMarketplaceCandidates, d as resolveManagedCodexAppServerStartOptions, f as resolveManagedCodexNativeCommand, i as assertInstalledCodexAppServerVersion, l as readInstalledCodexAppServerStatus, o as isManagedCodexDesktopCommand, r as INSTALLED_CODEX_START_TIMEOUT_MS, u as rejectInstalledCodexAppServer, v as resolveFirstExistingMacOSDesktopCodexBundledMarketplacePath, x as resolveMacOSDesktopCodexComputerUseServiceAppCandidates, y as resolveMacOSDesktopCodexAppPathCandidates } from "./managed-binary-CL4S-PxI.mjs";
import { n as resolveCodexAppServerRuntimeOptions } from "./config-runtime-C0Uzlv_l.mjs";
import { i as isUnsupportedCodexAppServerVersionError } from "./client-initialize-DCrgqRgb.mjs";
import { n as isCodexAppServerProxyLaunch, o as resolveCodexPrivateLauncher } from "./launch-args-1QdIyYoa.mjs";
import { createLazyRuntimeModule } from "openclaw/plugin-sdk/lazy-runtime";
import { AgentHarnessPreflightError, resolveDefaultAgentDir } from "openclaw/plugin-sdk/agent-harness-registration";
import { asOptionalRecord, isRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
import { createHash, randomUUID } from "node:crypto";
import { resolveGlobalSingleton } from "openclaw/plugin-sdk/global-singleton";
import { AGENT_GIT_CONFIG_PARAMETERS, runExec } from "openclaw/plugin-sdk/process-runtime";
import path from "node:path";
import fs, { constants, existsSync } from "node:fs";
import { extractErrorCode } from "openclaw/plugin-sdk/error-runtime";
import { resolveNodeHostExecutable } from "openclaw/plugin-sdk/node-host";
import { isDeepStrictEqual } from "node:util";
import fs$1 from "node:fs/promises";
import { racePromiseWithAbortSignal } from "openclaw/plugin-sdk/time-runtime";
import { addAbortListener } from "node:events";
import { createDeferred } from "openclaw/plugin-sdk/extension-shared";
import { resolvePreferredOpenClawTmpDir, tempWorkspace } from "openclaw/plugin-sdk/temp-path";
import { root } from "openclaw/plugin-sdk/file-access-runtime";
import { readSecretFileSync } from "openclaw/plugin-sdk/secret-file";
import { AgentHarnessPreflightError as AgentHarnessPreflightError$1, embeddedAgentLog as embeddedAgentLog$1, formatErrorMessage as formatErrorMessage$1 } from "openclaw/plugin-sdk/agent-harness-runtime";
import { ensureAuthProfileStoreAsync, findPersistedAuthProfileCredentialAsync, isPendingOAuthRefreshFence, isSameOAuthRefreshGeneration, refreshOAuthCredentialForRuntime, resolveApiKeyForProfile, resolvePersistedAuthProfileOwnerAgentDirAsync } from "openclaw/plugin-sdk/agent-runtime";
import { hasUsableOAuthCredential, resolveOpenAICodexAuthIdentity } from "openclaw/plugin-sdk/provider-auth";
import { isFailedOAuthRefreshFence, resolveCodexChatgptUserId, resolveCodexChatgptWorkspace } from "openclaw/plugin-sdk/provider-oauth-runtime";
import { pruneMapToMaxSize } from "openclaw/plugin-sdk/collection-runtime";
import { sleepWithAbort } from "openclaw/plugin-sdk/runtime-env";
import { assertDirectoryIdentitySync, readDirectoryIdentity } from "@openclaw/fs-safe/advanced";
import { assertNoSymlinkParents, pathScope } from "openclaw/plugin-sdk/security-runtime";
// extensions/codex/src/app-server/auth-handoff.ts
function resolveCodexChatgptLoginIdentity(login) {
	const userId = resolveCodexChatgptUserId(login.accessToken);
	return {
		chatgptAccountId: login.chatgptAccountId,
		...userId ? { chatgptUserId: userId } : {}
	};
}
function createCodexChatgptAuthHandoff(login) {
	return {
		accessFingerprint: fingerprintTokenAuthProfileCacheKey(login.accessToken),
		...resolveCodexChatgptLoginIdentity(login)
	};
}
// extensions/codex/src/app-server/auth-legacy-file.ts
function assertNoUnimportedAgentCodexAuthFile(params) {
	if ((params.authRequirement === "api-key" || params.authRequirement === "environment-api-key") && resolveCodexAppServerFallbackApiKeyCacheKey({
		startOptions: params.startOptions,
		allowNativeAuthFile: params.authRequirement === "api-key"
	})) return;
	if (params.startOptions.transport !== "stdio" || params.startOptions.homeScope === "user") return;
	const codexHome = resolveCodexAppServerHomeDir(params.agentDir);
	const authPath = path.join(codexHome, CODEX_AUTH_JSON_FILENAME);
	if (!fs.existsSync(authPath)) return;
	try {
		const auth = JSON.parse(readSecretFileSync(authPath, "Codex auth"));
		if (isRecord(auth) && Object.keys(auth).length === 0) return;
	} catch {}
	const targetAgentId = params.agentId?.trim() || "<agent-id>";
	throw new AgentHarnessPreflightError(`A Codex auth file exists at ${authPath}, but agent-scoped Codex runs use OpenClaw's auth store and do not read that file. Preview only that credential import with \`openclaw migrate plan codex --from <codex-home> --agent ${targetAgentId} --include-secrets --item auth:openai\`, then run \`openclaw migrate apply codex --from <codex-home> --agent ${targetAgentId} --include-secrets --item auth:openai --yes\`. If the plan finds no credentials, remove the stale auth file.`);
}
// extensions/codex/src/app-server/auth-oauth-unresolved.ts
function unresolvedCodexOAuthError(profileId, stored) {
	const label = `Codex app-server auth profile "${profileId}"`;
	return new CodexAppServerAuthProfileUnavailableError(stored.some((entry) => entry?.type === "oauth" && isFailedOAuthRefreshFence(entry)) ? `${label} could not refresh its OpenAI sign-in. Sign in again from Models, then retry.` : `${label} could not resolve usable OAuth credentials from its OpenClaw credential store. Run "openclaw doctor" to inspect credential ownership, or select an existing OpenAI profile.`);
}
// extensions/codex/src/app-server/inference-provider-config.ts
function resolveCodexThreadFingerprintConfig(config, inference) {
	if (!inference) return config;
	let normalized = config;
	for (const provider of configuredProviders(config)) {
		const route = inference.inferenceProviderRoutes?.get(provider) ?? inference.inferenceRoute;
		if (route && isRouteBaseUrl(readProviderBaseUrl(config, provider), route.baseUrl)) normalized = withProviderBaseUrl(normalized, provider, route.configurationIdentity);
	}
	return normalized;
}
function providerKind(name) {
	if (name === "Amazon Bedrock" || name === "Amazon Bedrock Runtime") return;
	return name === "OpenAI" ? "openai" : typeof name === "string" && name.toLowerCase() === "azure" ? "azure" : "other";
}
function hasProviderAws(config, provider) {
	return readProviderField(config, provider, "aws") != null || Object.keys(config ?? {}).some((key) => key.startsWith(`model_providers.${provider}.aws.`));
}
function configuredProviders(...configs) {
	const providers = /* @__PURE__ */ new Set(["openai"]);
	for (const config of configs) {
		for (const provider of Object.keys(isJsonObject(config?.model_providers) ? config.model_providers : {})) providers.add(provider);
		for (const key of Object.keys(config ?? {})) {
			const provider = /^model_providers\.([^.]+)(?:\.|$)/.exec(key)?.[1];
			if (provider) providers.add(provider);
		}
	}
	return providers;
}
function projectProviderRoutes(config, providers) {
	let projected = config ?? {};
	for (const [provider, route] of providers) projected = withProviderBaseUrl(projected, provider, route.baseUrl);
	return projected;
}
function readProviderBaseUrl(config, provider) {
	return provider === "openai" ? config?.openai_base_url : readProviderField(config, provider, "base_url");
}
function readProviderField(config, provider, field) {
	const selected = (isJsonObject(config?.model_providers) ? config.model_providers : void 0)?.[provider];
	const flat = config?.[`model_providers.${provider}`];
	return config?.[`model_providers.${provider}.${field}`] ?? (isJsonObject(flat) ? flat[field] : void 0) ?? (isJsonObject(selected) ? selected[field] : void 0);
}
function withProviderBaseUrl(config, provider, baseUrl) {
	if (provider === "openai") return {
		...config,
		openai_base_url: baseUrl
	};
	const providers = isJsonObject(config?.model_providers) ? config.model_providers : {};
	const selected = providers[provider];
	const providerKey = `model_providers.${provider}`;
	const baseUrlKey = `${providerKey}.base_url`;
	const flat = config?.[providerKey];
	return {
		...config,
		model_providers: {
			...providers,
			[provider]: {
				...isJsonObject(selected) ? selected : {},
				base_url: baseUrl
			}
		},
		...isJsonObject(flat) ? { [providerKey]: {
			...flat,
			base_url: baseUrl
		} } : {},
		...config?.[baseUrlKey] !== void 0 ? { [baseUrlKey]: baseUrl } : {}
	};
}
// extensions/codex/src/app-server/native-auth-validation.ts
function assertCodexNativeCommandAuthConfig(params) {
	const field = (name) => readProviderField(params.threadConfig, params.provider, name) ?? readProviderField(params.effectiveConfig, params.provider, name);
	const auth = field("auth");
	if (!params.baseUrl || field("base_url") !== params.baseUrl || field("wire_api") !== "responses" || !isJsonObject(auth) || typeof auth.command !== "string" || !auth.command.trim()) throw new Error("Native command auth requires a matching Codex model_providers entry with command auth and the same HTTPS Responses endpoint.");
}
async function assertNativeCodexAccountMatchesRoute(client, authRequirement, assertCurrent, withCurrent) {
	if (!authRequirement || authRequirement === "native-command") return;
	const accountType = (await client.request("account/read", { refreshToken: false }, {
		assertCurrent,
		withCurrent
	})).account?.type;
	if (authRequirement === "subscription") {
		if (accountType !== "chatgpt") throw createCodexAppServerAuthError("Codex subscription route requires ChatGPT auth in the native Codex home. Run `codex login` for that home, or use appServer.homeScope=\"agent\" with an OpenClaw OAuth profile, then retry.");
		return;
	}
	if (accountType === "chatgpt") throw createCodexAppServerAuthError("Codex Platform route requires an API-key account, but the native Codex home is signed in with a ChatGPT subscription. Sign that home in with `codex login --with-api-key`, or set appServer.homeScope=\"agent\" so OpenClaw can inject its own key.");
}
function createCodexAppServerAuthError(message) {
	return Object.assign(new Error(message), { status: 401 });
}
// extensions/codex/src/app-server/auth-bridge.ts
const OPENAI_CODEX_DEFAULT_PROFILE_ID = "openai:default";
const CODEX_HOME_ENV_VAR = "CODEX_HOME";
const HOME_ENV_VAR = "HOME";
const CODEX_APP_SERVER_PREPARED_AUTH_ENV_VARS = [...CODEX_APP_SERVER_API_KEY_ENV_VARS, "CODEX_ACCESS_TOKEN"];
const CODEX_APP_SERVER_HOME_ENV_VARS = /* @__PURE__ */ new Set([CODEX_HOME_ENV_VAR, HOME_ENV_VAR]);
const scopedOAuthRefreshQueues = /* @__PURE__ */ new WeakMap();
async function bridgeCodexAppServerStartOptions(params) {
	if (params.startOptions.transport !== "stdio") return params.startOptions;
	const scopeStartOptions = () => {
		const start = withManagedCodexThreadUnloading(withEphemeralCodexAuthStore(params));
		return params.privateWorkspace ? start : withCodexHomeEnvironment(start, params.agentDir);
	};
	if (params.preparedAuth || params.authRequirement === "native-command") {
		const scopedStartOptions = await scopeStartOptions();
		return withClearedEnvironmentVariables(scopedStartOptions, CODEX_APP_SERVER_PREPARED_AUTH_ENV_VARS);
	}
	if (params.authProfileId === null) return scopeStartOptions();
	const store = await resolveCodexAppServerAuthProfileStore({
		agentDir: params.agentDir,
		authProfileId: params.authProfileId,
		authProfileStore: params.authProfileStore,
		config: params.config
	});
	const authProfileId = resolveCodexAppServerAuthProfileId({
		authProfileId: params.authProfileId,
		store,
		config: params.config
	});
	if (!authProfileId) assertNoUnimportedAgentCodexAuthFile(params);
	const scopedStartOptions = await scopeStartOptions();
	return shouldClearOpenAiApiKeyForCodexAuthProfile({
		store,
		authProfileId
	}) ? withClearedEnvironmentVariables(scopedStartOptions, CODEX_APP_SERVER_API_KEY_ENV_VARS) : scopedStartOptions;
}
async function resolveCodexAppServerAuthProfile(params) {
	const agentDir = params.agentDir?.trim() || resolveDefaultAgentDir(params.config ?? {});
	const store = await resolveCodexAppServerAuthProfileStore({
		...params,
		agentDir
	});
	const profileId = resolveCodexAppServerAuthProfileId({
		...params,
		store
	});
	if (!profileId) return;
	const credential = store.profiles[profileId];
	if (!credential || !isCodexAppServerAuthProvider(credential.provider)) return;
	return {
		agentDir,
		store,
		profileId,
		credential
	};
}
async function resolveCodexAppServerPreparedAuthProfileSnapshot(params) {
	const profile = await resolveCodexAppServerAuthProfile(params);
	if (!profile) return;
	const { agentDir, store, profileId, credential } = profile;
	if (isCodexResponsesOAuthCredential(credential)) return {
		inferenceAuth: "host-oauth",
		loginParams: {
			type: "apiKey",
			apiKey: `openclaw-local-${randomUUID()}`
		},
		secretFreeCacheKey: await resolveCodexResponsesOAuthProfileFingerprint({
			profileId,
			store,
			agentDir,
			config: params.config
		})
	};
	if (credential.type === "oauth" && credential.authFlow === "chatgpt-identity") throw new Error("ChatGPT subscription sharing was not granted; sign in again and enable sharing.");
	const loginParams = await resolveCodexAppServerAuthProfileLoginParamsInternal({
		agentDir,
		authProfileId: profileId,
		authProfileStore: store,
		config: params.config
	});
	if (!loginParams) return;
	const accountId = loginParams.type === "chatgptAuthTokens" ? loginParams.chatgptAccountId : resolveChatgptAccountId(profileId, credential);
	const stableChatgptAccountId = resolveStableChatgptAccountId(credential);
	const secretFreeCacheKey = credential.type === "api_key" && loginParams.type === "apiKey" ? `${accountId}:${fingerprintApiKeyAuthProfileCacheKey(loginParams.apiKey)}` : loginParams.type === "chatgptAuthTokens" && (credential.type === "token" || !stableChatgptAccountId) ? `${accountId}:${fingerprintTokenAuthProfileCacheKey(loginParams.accessToken)}` : accountId;
	const chatgptAccountId = loginParams.type === "chatgptAuthTokens" ? loginParams.chatgptAccountId : void 0;
	return {
		loginParams,
		secretFreeCacheKey,
		...chatgptAccountId ? { chatgptAccountId } : {}
	};
}
async function resolveCodexAppServerPreparedAuthHandoff(params) {
	if (params.authRequirement === "native-command") {
		if (params.authProfileId || params.resolvedApiKey || params.requirePreparedAuth) throw new Error("Native command auth cannot use host credentials or remote-exec placement.");
		return { nativeAuthProfile: true };
	}
	const usesNativeHome = params.homeScope === "user";
	const selectedCredential = resolveCodexInferenceCredential(params);
	if (isCodexResponsesOAuthCredential(selectedCredential)) {
		if (usesNativeHome || params.requirePreparedAuth || params.authRequirement !== "api-key") throw new Error("ChatGPT subscription sharing requires the managed local Codex API route and an isolated home.");
		const snapshot = await resolveCodexAppServerPreparedAuthProfileSnapshot(params);
		if (!snapshot || !params.authProfileId) throw new Error("ChatGPT subscription sharing could not prepare the selected profile.");
		return {
			authProfileId: params.authProfileId,
			nativeAuthProfile: false,
			preparedAuth: {
				kind: "profile",
				profileId: params.authProfileId,
				store: params.authProfileStore,
				snapshot
			}
		};
	}
	if (params.requirePreparedAuth && usesNativeHome) throw createCodexAppServerAuthError("Codex remote-exec cloud placement requires prepared OpenAI auth. Configure an OpenAI API-key, OAuth, or token profile and use appServer.homeScope=\"agent\"; ambient credentials and native Codex auth are not allowed.");
	if (usesNativeHome) return { nativeAuthProfile: true };
	if (params.authRequirement === "api-key") {
		const apiKey = params.resolvedApiKey?.trim();
		if (!apiKey) throw new Error("Prepared Codex API-key route is missing its resolved API key.");
		return {
			nativeAuthProfile: false,
			preparedAuth: {
				kind: "api-key",
				apiKey
			}
		};
	}
	const authProfileId = params.authProfileId?.trim() || void 0;
	if (authProfileId && !params.authProfileStore.profiles[authProfileId]) throw new CodexAppServerAuthProfileUnavailableError(formatCodexAuthProfileUnavailableMessage(authProfileId));
	const nativeAuthProfile = await isCodexAppServerNativeAuthProfile({
		authProfileId,
		authProfileStore: params.authProfileStore,
		agentDir: params.agentDir,
		config: params.config
	});
	if (params.authRequirement !== "subscription" && !params.requirePreparedAuth) return {
		authProfileId,
		nativeAuthProfile
	};
	if (!authProfileId || params.authRequirement === "subscription" && !nativeAuthProfile) throw createCodexAppServerAuthError(params.requirePreparedAuth ? "Codex remote-exec cloud placement requires prepared OpenAI auth. Configure an OpenAI API-key, OAuth, or token profile; ambient CODEX_API_KEY, OPENAI_API_KEY, and native Codex auth are not allowed." : params.subscriptionProfileRequiredError);
	const snapshot = await resolveCodexAppServerPreparedAuthProfileSnapshot({
		...params,
		authProfileId
	});
	if (!snapshot) throw createCodexAppServerAuthError(params.requirePreparedAuth ? "Codex remote-exec cloud placement could not prepare the selected OpenAI auth profile. Repair or replace the profile, then retry." : params.subscriptionProfileUnusableError);
	return {
		authProfileId,
		nativeAuthProfile,
		preparedAuth: {
			kind: "profile",
			profileId: authProfileId,
			store: params.authProfileStore,
			snapshot
		}
	};
}
async function resolveCodexAppServerAuthAccountCacheKey(params) {
	const profile = await resolveCodexAppServerAuthProfile(params);
	if (!profile) return;
	const { agentDir, store, profileId, credential } = profile;
	const accountId = resolveChatgptAccountId(profileId, credential);
	if (credential.type === "oauth") return accountId;
	const value = (await resolveApiKeyForProfile({
		cfg: params.config,
		store,
		profileId,
		agentDir
	}))?.apiKey?.trim();
	if (!value) return accountId;
	return `${accountId}:${credential.type === "api_key" ? fingerprintApiKeyAuthProfileCacheKey(value) : fingerprintTokenAuthProfileCacheKey(value)}`;
}
async function withCodexHomeEnvironment(startOptions, agentDir) {
	const codexHome = resolveCodexAppServerLocalHomeDir(startOptions, agentDir);
	const nativeHome = startOptions.env?.[HOME_ENV_VAR]?.trim() ? startOptions.env[HOME_ENV_VAR] : void 0;
	await fs$1.mkdir(codexHome, { recursive: true });
	if (nativeHome) await fs$1.mkdir(nativeHome, { recursive: true });
	const nextStartOptions = {
		...startOptions,
		env: {
			...startOptions.env,
			[CODEX_HOME_ENV_VAR]: codexHome,
			...nativeHome ? { [HOME_ENV_VAR]: nativeHome } : {}
		}
	};
	if (startOptions.clearEnv) {
		const filtered = startOptions.clearEnv.filter((envVar) => !CODEX_APP_SERVER_HOME_ENV_VARS.has(envVar.trim().toUpperCase()));
		nextStartOptions.clearEnv = filtered.length === startOptions.clearEnv.length ? startOptions.clearEnv : filtered;
	} else delete nextStartOptions.clearEnv;
	return nextStartOptions;
}
async function applyCodexAppServerAuthProfile(params) {
	const withCurrent = async (write) => {
		await params.assertCurrentAsync?.();
		params.assertCurrent?.();
		write();
	};
	params.assertCurrent?.();
	if (!params.preparedAuth && params.authProfileId === null) {
		await assertNativeCodexAccountMatchesRoute(params.client, params.authRequirement, params.assertCurrent, withCurrent);
		return;
	}
	const agentDir = params.agentDir ?? resolveDefaultAgentDir(params.config ?? {});
	let loginParams = params.preparedAuth?.kind === "profile" ? params.preparedAuth.snapshot.loginParams : params.preparedAuth?.kind === "api-key" ? {
		type: "apiKey",
		apiKey: params.preparedAuth.apiKey
	} : await resolveCodexAppServerAuthProfileLoginParamsInternal({
		agentDir,
		authProfileId: params.authProfileId ?? void 0,
		authProfileStore: await resolveCodexAppServerAuthProfileStore({
			...params,
			agentDir,
			authProfileId: params.authProfileId ?? void 0
		}),
		config: params.config
	});
	if (params.authRequirement === "subscription" && loginParams?.type !== "chatgptAuthTokens") throw createCodexAppServerAuthError("Codex subscription auth profile could not produce login credentials. Sign in to OpenAI with ChatGPT in OpenClaw, select that profile, then retry.");
	if (!loginParams && (params.authRequirement === "api-key" || params.authRequirement === "environment-api-key") && params.startOptions?.transport === "stdio") {
		const env = resolveCodexAppServerSpawnEnv(params.startOptions, process.env);
		loginParams = await resolveCodexAppServerFallbackApiKeyLoginParams({
			client: params.client,
			env,
			...params.authRequirement === "api-key" ? { codexCliAuthEnv: process.env } : {},
			assertCurrent: params.assertCurrent,
			withCurrent
		});
	}
	if (loginParams) {
		try {
			await params.client.request("account/login/start", loginParams, {
				assertCurrent: params.assertCurrent,
				withCurrent
			});
		} catch (error) {
			throw codexPrewriteRejectionCause(error);
		}
		if (loginParams.type === "chatgptAuthTokens") {
			params.assertCurrent?.();
			return createCodexChatgptAuthHandoff(loginParams);
		}
	}
}
async function refreshCodexAppServerAuthTokens(params) {
	const previousAccountId = params.previousAccountId?.trim();
	const handoffAccountId = params.authHandoff?.chatgptAccountId.trim();
	if (previousAccountId && handoffAccountId && previousAccountId !== handoffAccountId) throw codexWorkspaceChangedError("before");
	if (previousAccountId) {
		const store = await resolveCodexAppServerAuthProfileStore(params);
		const profileId = resolveCodexAppServerAuthProfileId({
			...params,
			store
		});
		const credential = profileId ? store.profiles[profileId] : void 0;
		const selectedAccountId = credential ? resolveExplicitChatgptAccountId(credential) ?? (credential.type === "oauth" ? resolveOpenAICodexAuthIdentity({ access: credential.access }).accountId : void 0) : void 0;
		if (selectedAccountId && selectedAccountId !== previousAccountId) throw codexWorkspaceChangedError("before");
	}
	const loginParams = await resolveCodexAppServerAuthProfileLoginParamsInternal({
		...params,
		forceOAuthRefresh: true
	});
	if (!loginParams || loginParams.type !== "chatgptAuthTokens") throw new Error("Codex app-server ChatGPT token refresh requires an OAuth auth profile. Sign in to OpenAI with ChatGPT in OpenClaw, select that profile, then retry.");
	if (previousAccountId && loginParams.chatgptAccountId !== previousAccountId || params.authHandoff && loginParams.chatgptAccountId !== params.authHandoff.chatgptAccountId) throw codexWorkspaceChangedError("during");
	assertCodexRefreshUser(loginParams.accessToken, params.authHandoff?.chatgptUserId);
	return {
		accessToken: loginParams.accessToken,
		chatgptAccountId: loginParams.chatgptAccountId,
		chatgptPlanType: loginParams.chatgptPlanType ?? null
	};
}
async function resolveCodexAppServerAuthProfileLoginParamsInternal(params) {
	const store = await resolveCodexAppServerAuthProfileStore(params);
	const profileId = resolveCodexAppServerAuthProfileId({
		...params,
		store
	});
	if (!profileId) return;
	const credential = store.profiles[profileId];
	if (!credential) throw new CodexAppServerAuthProfileUnavailableError(formatCodexAuthProfileUnavailableMessage(profileId));
	if (!isCodexAppServerAuthProvider(credential.provider)) throw new CodexAppServerAuthProfileUnavailableError(`Codex app-server auth profile "${profileId}" must use the OpenAI auth provider; run "openclaw doctor --fix" to migrate legacy provider IDs.`);
	const preferStoreCredential = Boolean(params.authProfileStore?.profiles[profileId]);
	let loginCredential = credential;
	let value;
	let useApiKey = false;
	if (credential.type === "api_key" || credential.type === "token") {
		value = (await resolveApiKeyForProfile({
			cfg: params.config,
			store: preferStoreCredential ? store : await ensureAuthProfileStoreAsync(params.agentDir, {
				allowKeychainPrompt: false,
				profileId,
				config: params.config
			}),
			profileId,
			agentDir: params.agentDir
		}))?.apiKey?.trim();
		useApiKey = credential.type === "api_key";
	} else {
		loginCredential = await resolveOAuthCredentialForCodexAppServer(profileId, credential, {
			...params,
			store,
			preferStoreCredential,
			forceRefresh: params.forceOAuthRefresh === true
		});
		value = loginCredential.access?.trim();
	}
	if (!value) throw new CodexAppServerAuthProfileUnavailableError(`Codex app-server auth profile "${profileId}" does not contain usable credentials. Repair or replace the selected OpenAI credential, then retry.`);
	return useApiKey ? {
		type: "apiKey",
		apiKey: value
	} : buildChatgptAuthTokensParams(profileId, loginCredential, value);
}
async function resolveCodexAppServerFallbackApiKeyLoginParams(params) {
	const apiKey = readFirstNonEmptyEnv(params.env, CODEX_APP_SERVER_API_KEY_ENV_VARS) ?? (params.codexCliAuthEnv ? await readCodexCliAuthFileApiKey(params.codexCliAuthEnv) : void 0);
	if (!apiKey) return;
	if ((await params.client.request("account/read", { refreshToken: false }, {
		assertCurrent: params.assertCurrent,
		withCurrent: params.withCurrent
	})).account) return;
	return {
		type: "apiKey",
		apiKey
	};
}
async function resolveOAuthCredentialForCodexAppServer(profileId, credential, params) {
	const persistedProfile = params.store.runtimePersistedProfileIds?.includes(profileId);
	const scoped = params.preferStoreCredential && !persistedProfile;
	const ownerAgentDir = scoped ? params.agentDir : await resolvePersistedAuthProfileOwnerAgentDirAsync({
		agentDir: params.agentDir,
		profileId
	});
	const storedCredential = scoped ? void 0 : await findPersistedAuthProfileCredentialAsync({
		agentDir: ownerAgentDir,
		profileId
	});
	const persistedCredential = storedCredential?.type === "oauth" && isPendingOAuthRefreshFence(storedCredential) && isSameOAuthRefreshGeneration({
		profileId,
		left: storedCredential,
		right: credential
	}) ? credential : storedCredential;
	const useScopedCredential = params.preferStoreCredential && (!persistedProfile || persistedCredential?.type === "oauth" && isCodexAppServerAuthProvider(persistedCredential.provider) && !isDeepStrictEqual(persistedCredential, credential) && !hasMatchingOAuthIdentity(persistedCredential, credential));
	if (params.preferStoreCredential && persistedProfile && (persistedCredential?.type !== "oauth" || !isCodexAppServerAuthProvider(persistedCredential.provider))) throw new CodexAppServerAuthProfileUnavailableError(`Codex app-server auth profile "${profileId}" is no longer an OpenAI OAuth credential in its persisted OpenClaw store. Run "openclaw doctor" to inspect credential ownership, or select an existing OpenAI profile.`);
	const store = useScopedCredential ? params.store : await resolveCodexAppServerAuthProfileStore({
		agentDir: ownerAgentDir,
		authProfileId: profileId,
		config: params.config
	});
	const persistedOAuthCredential = !useScopedCredential && persistedCredential?.type === "oauth" && isCodexAppServerAuthProvider(persistedCredential.provider) ? persistedCredential : void 0;
	const ownerCredential = store.profiles[profileId];
	const overlaidOAuthCredential = ownerCredential?.type === "oauth" && isCodexAppServerAuthProvider(ownerCredential.provider) ? ownerCredential : void 0;
	const currentCredential = useScopedCredential || !persistedOAuthCredential ? overlaidOAuthCredential : persistedOAuthCredential;
	const reuseCompletedRotation = params.forceRefresh && (Boolean(persistedOAuthCredential) || params.preferStoreCredential) && shouldReuseCompletedCodexOAuthRotation({
		credential: currentCredential,
		authHandoff: params.authHandoff,
		previousAccountId: params.previousAccountId
	});
	const selectedAccountId = currentCredential ? resolveOpenAICodexAuthIdentity(currentCredential).accountId?.trim() : void 0;
	const callbackAccountId = params.authHandoff?.chatgptAccountId.trim() ?? params.previousAccountId?.trim();
	if (callbackAccountId && selectedAccountId && callbackAccountId !== selectedAccountId) throw codexWorkspaceChangedError("before");
	const expectedAccountId = callbackAccountId ?? selectedAccountId;
	if (currentCredential && isFailedOAuthRefreshFence(currentCredential)) throw unresolvedCodexOAuthError(profileId, [currentCredential]);
	const currentUserId = currentCredential ? resolveCodexChatgptUserId(currentCredential.access) : void 0;
	const suppliedUserId = resolveCodexChatgptUserId(credential.access);
	const expectedUserId = params.authHandoff?.chatgptUserId ?? suppliedUserId ?? currentUserId;
	if (suppliedUserId && suppliedUserId !== expectedUserId || currentUserId && currentUserId !== expectedUserId || suppliedUserId && currentCredential?.access !== credential.access && !currentUserId) throw new Error("ChatGPT user changed. Token refresh stopped. Select the original profile and retry.");
	const validate = (candidate) => {
		assertCodexOAuthRefreshWorkspace(profileId, candidate, expectedAccountId);
		if (candidate.access !== currentCredential?.access) assertCodexRefreshUser(candidate.access, expectedUserId);
	};
	if (useScopedCredential && overlaidOAuthCredential) return await resolveScopedOAuthCredential({
		store,
		profileId,
		credential: overlaidOAuthCredential,
		forceRefresh: params.forceRefresh && !reuseCompletedRotation,
		validate,
		config: params.config
	});
	if (params.forceRefresh && !persistedOAuthCredential && overlaidOAuthCredential) {
		const refreshedRuntimeCredential = await refreshOAuthCredentialForRuntime({
			credential: overlaidOAuthCredential,
			cfg: params.config
		});
		if (!refreshedRuntimeCredential?.access?.trim()) throw new Error(`Codex app-server auth profile "${profileId}" could not refresh. Sign in again with OpenClaw, then retry.`);
		validate(refreshedRuntimeCredential);
		store.profiles[profileId] = refreshedRuntimeCredential;
		return refreshedRuntimeCredential;
	}
	const resolved = await resolveApiKeyForProfile({
		cfg: params.config,
		store,
		profileId,
		agentDir: ownerAgentDir,
		forceRefresh: params.forceRefresh && Boolean(persistedOAuthCredential) && !reuseCompletedRotation,
		allowProfileFallback: false,
		...expectedAccountId || expectedUserId ? { validateOAuthCredential: validate } : {}
	});
	if (!resolved || resolved.credential?.type !== "oauth" || !isCodexAppServerAuthProvider(resolved.credential.provider) || !resolved.apiKey.trim()) throw unresolvedCodexOAuthError(profileId, [currentCredential, store.profiles[profileId]]);
	const candidate = {
		...resolved.credential,
		access: resolved.apiKey
	};
	validate(candidate);
	if (isDeepStrictEqual(params.store.profiles[profileId], credential)) params.store.profiles[profileId] = candidate;
	return candidate;
}
function shouldReuseCompletedCodexOAuthRotation(params) {
	const handoff = params.authHandoff;
	const credential = params.credential;
	if (!handoff || !credential || !hasUsableOAuthCredential(credential) || fingerprintTokenAuthProfileCacheKey(credential.access.trim()) === handoff.accessFingerprint) return false;
	const accountId = resolveOpenAICodexAuthIdentity(credential).accountId?.trim();
	const previousAccountId = params.previousAccountId?.trim();
	return accountId === handoff.chatgptAccountId && (!previousAccountId || previousAccountId === handoff.chatgptAccountId);
}
function hasMatchingOAuthIdentity(persisted, supplied) {
	const persistedAccountId = resolveOpenAICodexAuthIdentity(persisted).accountId?.trim();
	const suppliedAccountId = resolveOpenAICodexAuthIdentity(supplied).accountId?.trim();
	if (persistedAccountId && suppliedAccountId) return persistedAccountId === suppliedAccountId;
	const persistedEmail = persisted.email?.trim().toLowerCase();
	const suppliedEmail = supplied.email?.trim().toLowerCase();
	return Boolean(persistedEmail && suppliedEmail && persistedEmail === suppliedEmail);
}
async function resolveScopedOAuthCredential(params) {
	const { store, profileId, credential } = params;
	const storeRefreshes = scopedOAuthRefreshQueues.get(store) ?? /* @__PURE__ */ new Map();
	let refresh = storeRefreshes.get(profileId);
	if (!refresh) {
		if (!params.forceRefresh && hasUsableOAuthCredential(credential)) return credential;
		refresh = (async () => {
			const refreshed = await refreshOAuthCredentialForRuntime({
				credential,
				cfg: params.config
			});
			if (!refreshed?.access?.trim()) throw new Error(`Codex app-server auth profile "${profileId}" could not refresh. Sign in again with OpenClaw, then retry.`);
			return {
				initial: credential,
				refreshed
			};
		})();
		storeRefreshes.set(profileId, refresh);
		scopedOAuthRefreshQueues.set(store, storeRefreshes);
	}
	try {
		const { initial, refreshed } = await refresh;
		params.validate(refreshed);
		const current = store.profiles[profileId];
		if (current !== refreshed && !isDeepStrictEqual(current, initial)) throw new Error(`Codex app-server auth profile "${profileId}" changed while refreshing. Retry with the newly selected OpenAI profile.`);
		store.profiles[profileId] = refreshed;
		return refreshed;
	} finally {
		if (storeRefreshes.get(profileId) === refresh) storeRefreshes.delete(profileId);
	}
}
function assertCodexRefreshUser(access, expectedUserId) {
	if (expectedUserId && resolveCodexChatgptUserId(access) !== expectedUserId) throw new Error("ChatGPT user changed during token refresh. Select the original profile and retry.");
}
function codexWorkspaceChangedError(phase) {
	return /* @__PURE__ */ new Error(`ChatGPT workspace changed ${phase} Codex token refresh. Retry to start a client for the selected workspace.`);
}
function assertCodexOAuthRefreshWorkspace(profileId, credential, expectedAccountId) {
	if (!expectedAccountId) return;
	if (buildChatgptAuthTokensParams(profileId, credential, credential.access.trim()).chatgptAccountId !== expectedAccountId) throw codexWorkspaceChangedError("during");
}
function isCodexAppServerAuthProvider(provider) {
	return provider.trim().toLowerCase() === CODEX_APP_SERVER_AUTH_PROVIDER;
}
function shouldClearOpenAiApiKeyForCodexAuthProfile(params) {
	const profileId = params.authProfileId?.trim();
	const credential = profileId ? params.store.profiles[profileId] : params.store.profiles[OPENAI_CODEX_DEFAULT_PROFILE_ID];
	if (!credential || !isCodexAppServerAuthProvider(credential.provider)) return false;
	return credential.type === "oauth" || credential.type === "token";
}
function buildChatgptAuthTokensParams(profileId, credential, accessToken) {
	const chatgptAccountId = resolveCodexChatgptWorkspace(credential, accessToken);
	if (chatgptAccountId === null) throw new CodexAppServerAuthProfileUnavailableError(`Codex app-server auth profile "${profileId}" has a different ChatGPT account ID than its access token. Sign in again before retrying.`);
	if (!chatgptAccountId) throw new CodexAppServerAuthProfileUnavailableError(`Codex app-server auth profile "${profileId}" is missing its ChatGPT account ID. Sign in again before retrying.`);
	return {
		type: "chatgptAuthTokens",
		accessToken,
		chatgptAccountId,
		chatgptPlanType: resolveChatgptPlanType(credential)
	};
}
function resolveChatgptPlanType(credential) {
	const record = credential;
	const planType = record.chatgptPlanType ?? record.planType;
	return typeof planType === "string" && planType.trim() ? planType.trim() : null;
}
function resolveChatgptAccountId(profileId, credential) {
	return resolveStableChatgptAccountId(credential) ?? profileId;
}
function resolveStableChatgptAccountId(credential) {
	return resolveExplicitChatgptAccountId(credential) ?? (credential.email?.trim() || void 0);
}
function resolveExplicitChatgptAccountId(credential) {
	return "accountId" in credential && typeof credential.accountId === "string" ? credential.accountId.trim() || void 0 : void 0;
}
// extensions/codex/src/app-server/client-fork-settings.ts
const CODEX_SIDE_QUESTION_NEEDS_TURN = "Codex hasn't loaded this chat yet. Send a normal message first, then ask again.";
const clients = defineCodexBuildState("openclaw.codexClientForkSettings", () => /* @__PURE__ */ new WeakMap())();
function initializeCodexClientForkSettings(client) {
	clients.set(client, /* @__PURE__ */ new Map());
}
function forgetCodexClientForkSettings(client, threadId) {
	if (threadId === void 0) clients.delete(client);
	else clients.get(client)?.delete(threadId);
}
function recordThreadSettings(client, threadId, params, nativeConfig) {
	const settings = clients.get(client);
	if (!settings || settings.has(threadId)) return;
	const permissions = typeof params.permissions === "string" ? params.permissions : void 0;
	const thread = {
		threadId,
		...params.model !== void 0 ? { model: params.model } : {},
		...params.modelProvider !== void 0 ? { modelProvider: params.modelProvider } : {},
		...params.cwd !== void 0 ? { cwd: params.cwd } : {},
		...params.runtimeWorkspaceRoots !== void 0 ? { runtimeWorkspaceRoots: params.runtimeWorkspaceRoots } : {},
		...params.approvalPolicy !== void 0 ? { approvalPolicy: params.approvalPolicy } : {},
		...params.approvalsReviewer !== void 0 ? { approvalsReviewer: params.approvalsReviewer } : {},
		...params.sandbox !== void 0 ? { sandbox: params.sandbox } : {},
		...permissions !== void 0 ? { permissions } : {},
		...params.serviceTier !== void 0 ? { serviceTier: params.serviceTier } : {},
		...params.config !== void 0 ? { config: params.config } : {},
		...params.baseInstructions !== void 0 ? { baseInstructions: params.baseInstructions } : {},
		...params.developerInstructions !== void 0 ? { developerInstructions: params.developerInstructions } : {}
	};
	settings.set(threadId, {
		thread,
		toolResultMaxBytes: resolveCodexToolResultMaxBytes(nativeConfig, params.config)
	});
}
function readCodexThreadToolResultMaxBytes(client, threadId) {
	return clients.get(client)?.get(threadId)?.toolResultMaxBytes;
}
function recordCodexTurnForkSettings(client, params) {
	const settings = clients.get(client)?.get(params.threadId);
	if (settings) settings.turn = {
		additionalContext: params.additionalContext,
		cwd: params.cwd,
		runtimeWorkspaceRoots: params.runtimeWorkspaceRoots,
		model: params.model,
		approvalPolicy: params.approvalPolicy,
		approvalsReviewer: params.approvalsReviewer,
		sandboxPolicy: params.sandboxPolicy,
		serviceTier: params.serviceTier,
		effort: params.effort,
		personality: params.personality,
		environments: params.environments,
		collaborationMode: params.collaborationMode
	};
}
function requireCodexThreadForkSettings(client, threadId) {
	const settings = clients.get(client)?.get(threadId);
	if (!settings?.turn) throw new AgentHarnessPreflightError("Cache-parity session fork requires a parent turn prepared by this OpenClaw runtime. Send a normal message first.", { userMessage: CODEX_SIDE_QUESTION_NEEDS_TURN });
	return {
		...settings,
		turn: settings.turn
	};
}
// extensions/codex/src/app-server/client-thread-closure.ts
const CODEX_THREAD_UNLOAD_CONFIRMATION_TIMEOUT_MS = 1e4;
const MAX_CLOSED_THREAD_RECEIPTS = 256;
const closureState = defineCodexBuildState("openclaw.codexAppServerClosedThreads", () => ({
	closedThreadsByClient: /* @__PURE__ */ new WeakMap(),
	observedClients: /* @__PURE__ */ new WeakSet()
}))();
function recordCodexAppServerThreadClosed(client, threadId) {
	const receipts = closureState.closedThreadsByClient.get(client) ?? /* @__PURE__ */ new Set();
	receipts.delete(threadId);
	receipts.add(threadId);
	while (receipts.size > MAX_CLOSED_THREAD_RECEIPTS) receipts.delete(receipts.values().next().value);
	closureState.closedThreadsByClient.set(client, receipts);
}
function ensureCodexAppServerThreadClosureTracking(client) {
	if (closureState.observedClients.has(client)) return;
	closureState.observedClients.add(client);
	client.addNotificationHandler((notification) => {
		const params = notification.params;
		const threadId = typeof params === "object" && params !== null && "threadId" in params ? params.threadId : void 0;
		if (notification.method === "thread/closed" && typeof threadId === "string") recordCodexAppServerThreadClosed(client, threadId);
	});
	client.addCloseHandler(() => closureState.closedThreadsByClient.delete(client));
}
function clearCodexAppServerThreadClosed(client, threadId) {
	closureState.closedThreadsByClient.get(client)?.delete(threadId);
}
function wasCodexAppServerThreadClosed(client, threadId) {
	return closureState.closedThreadsByClient.get(client)?.has(threadId) === true;
}
// extensions/codex/src/app-server/client-thread-owner.ts
function isThreadBackgroundOnly(runtime, threadId, configFingerprint) {
	if (!runtime || runtime.closed || !runtime.protectedThreads.has(threadId)) return false;
	const claim = runtime.claimedThreads.get(threadId);
	const policy = claim?.configFingerprint ?? runtime.retainedThreads.get(threadId)?.configFingerprint;
	return (!claim || claim.releaseAfterProtection !== void 0) && (configFingerprint === void 0 || policy === configFingerprint);
}
function isEphemeralThreadPolicy(policy) {
	return policy?.developerInstructions !== void 0;
}
function createCodexPersistentThreadPolicy(refreshableInstructions) {
	return {
		refreshableInstructions,
		nativeRefreshableInstructions: refreshableInstructions
	};
}
function createThreadOwnerToken(threadId, onInvalidated) {
	const owner = {
		invalidated: false,
		invalidate: () => {
			if (owner.invalidated) return;
			owner.invalidated = true;
			owner.releaseAfterProtection = void 0;
			try {
				onInvalidated?.();
			} catch (error) {
				embeddedAgentLog$1.warn("codex thread ownership invalidation failed", {
					threadId,
					reason: formatErrorMessage$1(error)
				});
			}
		}
	};
	return owner;
}
function hasThreadOwnership(runtime, threadId) {
	if (threadId === void 0) return Boolean(runtime && !runtime.closed && (runtime.retainedThreads.size > 0 || runtime.claimedThreads.size > 0 || runtime.releasingThreads.size > 0 || runtime.protectedThreads.size > 0));
	return runtime !== void 0 && !runtime.closed && (runtime.retainedThreads.get(threadId) !== void 0 || runtime.releasingThreads.get(threadId) !== void 0 || runtime.claimedThreads.get(threadId) !== void 0);
}
function hasSiblingThreadWork(runtime, threadId) {
	if (!runtime || runtime.closed) return false;
	if (runtime.protectedThreads.size > 0) return true;
	for (const [retainedThreadId, retained] of runtime.retainedThreads) if (retainedThreadId !== threadId && isEphemeralThreadPolicy(retained.ephemeralPolicy)) return true;
	for (const claimedThreadId of runtime.claimedThreads.keys()) if (claimedThreadId !== threadId) return true;
	return false;
}
function invalidateThreadOwnership(runtime, threadId) {
	const retainedOwner = runtime.retainedThreads.get(threadId)?.ownerToken;
	const claimedOwner = runtime.claimedThreads.get(threadId);
	const releasing = runtime.releasingThreads.get(threadId);
	if (releasing) releasing.invalidated = true;
	runtime.retainedThreads.delete(threadId);
	runtime.claimedThreads.delete(threadId);
	retainedOwner?.invalidate();
	claimedOwner?.invalidate();
	releasing?.retainedOwnerToken?.invalidate();
}
function forgetThreadOwnership(runtime, threadId, owner) {
	let forgotten = false;
	if (runtime.claimedThreads.get(threadId) === owner) {
		runtime.claimedThreads.delete(threadId);
		forgotten = true;
	}
	if (runtime.retainedThreads.get(threadId)?.ownerToken === owner) {
		runtime.retainedThreads.delete(threadId);
		forgotten = true;
	}
	const releasing = runtime.releasingThreads.get(threadId);
	if (releasing?.retainedOwnerToken === owner) {
		releasing.invalidated = true;
		forgotten = true;
	}
	if (forgotten) owner.invalidate();
	return forgotten;
}
function revertRetainedThreadInstructions(runtime, threadId) {
	if (!runtime || runtime.closed) return;
	const retained = runtime.retainedThreads.get(threadId);
	if (retained?.ephemeralPolicy) retained.ephemeralPolicy = {
		...retained.ephemeralPolicy,
		refreshableInstructions: retained.ephemeralPolicy.nativeRefreshableInstructions
	};
}
function createCodexEphemeralThreadPolicy({ baseInstructions, developerInstructions, refreshableInstructions, config }, nativeConfig) {
	const limit = config?.model_auto_compact_token_limit ?? nativeConfig?.model_auto_compact_token_limit;
	const scope = config?.model_auto_compact_token_limit_scope ?? nativeConfig?.model_auto_compact_token_limit_scope ?? "total";
	return {
		...typeof limit === "number" ? { autoCompactTokenLimit: limit } : {},
		...typeof scope === "string" ? { autoCompactTokenLimitScope: scope } : {},
		baseInstructions,
		developerInstructions,
		refreshableInstructions,
		nativeRefreshableInstructions: refreshableInstructions
	};
}
function releaseThreadProtection(runtime, threadId) {
	const count = runtime.protectedThreads.get(threadId) ?? 0;
	if (count > 1) {
		runtime.protectedThreads.set(threadId, count - 1);
		return false;
	}
	runtime.protectedThreads.delete(threadId);
	const claimed = runtime.claimedThreads.get(threadId);
	const release = claimed?.releaseAfterProtection;
	if (claimed) claimed.releaseAfterProtection = void 0;
	if (release) release().catch((error) => {
		embeddedAgentLog$1.warn("codex protected thread release failed", {
			threadId,
			reason: formatErrorMessage$1(error)
		});
	});
	return true;
}
async function waitForThreadBackgroundCleanup(runtime, threadId, signal) {
	signal.throwIfAborted();
	if (!runtime || runtime.closed || !isThreadBackgroundOnly(runtime, threadId)) return;
	await new Promise((resolve, reject) => {
		const listeners = runtime.threadOwnershipListeners ??= /* @__PURE__ */ new Set();
		const cleanup = () => {
			listeners.delete(check);
			signal.removeEventListener("abort", abort);
		};
		const check = () => {
			if (runtime.closed || !isThreadBackgroundOnly(runtime, threadId)) {
				cleanup();
				resolve();
			}
		};
		const abort = () => {
			cleanup();
			reject(signal.reason instanceof Error ? signal.reason : /* @__PURE__ */ new Error("Codex background cleanup wait aborted"));
		};
		listeners.add(check);
		signal.addEventListener("abort", abort, { once: true });
		check();
	});
}
// extensions/codex/src/app-server/rollout-file-version.ts
function canResumeCodexRollout(previous, current) {
	return previous.dev === current.dev && previous.ino === current.ino && previous.birthtimeMs === current.birthtimeMs && (previous.size < current.size || previous.size === current.size && previous.mtimeMs === current.mtimeMs && previous.ctimeMs === current.ctimeMs);
}
// extensions/codex/src/app-server/client-workspace-state.ts
const MODEL_CONTEXT_READ_CHUNK_BYTES = 1048576;
const MAX_WORKSPACE_SESSION_META_BYTES = 4194304;
function prepareCodexWorkspaceReferenceState(state, threadId, reference) {
	const digest = createHash("sha256").update(reference ?? "").digest("hex");
	const previous = state?.workspaceReferences.get(threadId) ?? { needsReintroduction: true };
	if (state && !state.closed) state.workspaceReferences.set(threadId, previous);
	return {
		include: previous.needsReintroduction || previous.digest !== digest,
		accepted: () => {
			if (!state || state.closed || state.workspaceReferences.get(threadId) !== previous) return;
			state.workspaceReferences.set(threadId, {
				digest,
				needsReintroduction: false
			});
		}
	};
}
async function readCodexWorkspaceSessionMetaRecord(client, state, sessionsRoot, boundRolloutPath, threadId, maxCachedSessions) {
	let rolloutPath = boundRolloutPath;
	if (!state || state.closed) throw new Error("Codex native metadata requires a live selected client");
	const cachedRecord = state.sessionMetadata.get(threadId);
	if (cachedRecord && cachedRecord.sessionsRoot === sessionsRoot && (!rolloutPath || cachedRecord.rolloutPath === rolloutPath)) return cachedRecord;
	if (!rolloutPath) {
		const { thread } = await client.request("thread/read", {
			threadId,
			includeTurns: false
		});
		if (thread.id !== threadId || !thread.path) throw new Error("Codex native metadata has no verified thread path");
		rolloutPath = thread.path;
	}
	const record = await readCodexSessionMetaRecord(sessionsRoot, rolloutPath, threadId);
	if (state.closed || !record) throw new Error("Codex native metadata is unavailable on the selected client");
	const entry = {
		sessionsRoot,
		rolloutPath,
		...record
	};
	const cache = state.sessionMetadata;
	cache.delete(threadId);
	cache.set(threadId, entry);
	pruneMapToMaxSize(cache, maxCachedSessions);
	let bytes = 0;
	for (const cached of cache.values()) bytes += cached.bytes;
	for (const [id, cached] of cache) {
		if (bytes <= MAX_WORKSPACE_SESSION_META_BYTES) break;
		cache.delete(id);
		bytes -= cached.bytes;
	}
	return entry;
}
async function readCodexWorkspaceSessionMeta(client, state, sessionsRoot, boundRolloutPath, threadId, maxCachedSessions) {
	const { metadata } = await readCodexWorkspaceSessionMetaRecord(client, state, sessionsRoot, boundRolloutPath, threadId, maxCachedSessions);
	return metadata;
}
function readAgentsMdSnapshot(value) {
	if (!isJsonObject(value)) return;
	return {
		directory: typeof value.directory === "string" ? value.directory : null,
		text: typeof value.text === "string" ? value.text : null
	};
}
function applyModelContextRolloutLine(scan, line) {
	if (!line.includes("\"type\":\"world_state\"") && !line.includes("\"type\":\"compacted\"") && !line.includes("\"type\":\"thread_rolled_back\"")) return;
	let record;
	try {
		record = JSON.parse(line.toString("utf8"));
	} catch {
		return;
	}
	if (!isJsonObject(record)) return;
	if (record.type === "compacted" || record.type === "event_msg" && isJsonObject(record.payload) && record.payload.type === "thread_rolled_back") {
		scan.baseline = false;
		scan.agentsMd = void 0;
		return;
	}
	const payload = record.payload;
	if (record.type !== "world_state" || !isJsonObject(payload) || !isJsonObject(payload.state)) return;
	if (payload.full === true) {
		scan.baseline = true;
		scan.agentsMd = readAgentsMdSnapshot(payload.state.agents_md);
		return;
	}
	if (!scan.baseline || !("agents_md" in payload.state)) return;
	const patch = payload.state.agents_md;
	scan.agentsMd = isJsonObject(patch) ? readAgentsMdSnapshot({
		directory: scan.agentsMd?.directory ?? null,
		text: scan.agentsMd?.text ?? null,
		...patch
	}) : void 0;
}
async function scanCodexModelContextRollout(scan, signal) {
	const opened = await (await root(scan.sessionsRoot, {
		hardlinks: "reject",
		maxBytes: Number.MAX_SAFE_INTEGER,
		symlinks: "reject"
	})).open(path.relative(scan.sessionsRoot, scan.rolloutPath));
	try {
		const size = opened.stat.size;
		if (scan.stat && !canResumeCodexRollout(scan.stat, opened.stat)) {
			scan.offset = 0;
			scan.baseline = false;
			scan.agentsMd = void 0;
		}
		scan.stat = opened.stat;
		const fragments = [];
		let position = scan.offset;
		while (position < size) {
			signal?.throwIfAborted();
			const chunk = Buffer.allocUnsafe(Math.min(MODEL_CONTEXT_READ_CHUNK_BYTES, size - position));
			const { bytesRead } = await opened.handle.read(chunk, 0, chunk.length, position);
			if (bytesRead === 0) break;
			position += bytesRead;
			const read = bytesRead === chunk.length ? chunk : chunk.subarray(0, bytesRead);
			let start = 0;
			for (let end; (end = read.indexOf(10, start)) !== -1; start = end + 1) {
				let line = read.subarray(start, end);
				if (fragments.length > 0) {
					fragments.push(line);
					line = Buffer.concat(fragments);
					fragments.length = 0;
				}
				applyModelContextRolloutLine(scan, line);
				scan.offset = position - read.length + end + 1;
			}
			if (start < read.length) fragments.push(read.subarray(start));
		}
	} finally {
		await opened.handle.close().catch(() => void 0);
	}
}
async function readCodexWorkspaceModelContext(client, state, sessionsRoot, boundRolloutPath, threadId, maxCachedSessions, signal) {
	const { metadata, rolloutPath } = await readCodexWorkspaceSessionMetaRecord(client, state, sessionsRoot, boundRolloutPath, threadId, maxCachedSessions);
	if (!state || state.closed) throw new Error("Codex native model context is unavailable on the selected client");
	const previous = state.modelContextScans.get(threadId);
	const scan = previous?.sessionsRoot === sessionsRoot && previous.rolloutPath === rolloutPath ? { ...previous } : {
		sessionsRoot,
		rolloutPath,
		offset: 0,
		baseline: false
	};
	try {
		await scanCodexModelContextRollout(scan, signal);
	} finally {
		if (!state.closed && state.modelContextScans.get(threadId) === previous) {
			state.modelContextScans.delete(threadId);
			state.modelContextScans.set(threadId, scan);
			pruneMapToMaxSize(state.modelContextScans, maxCachedSessions);
		}
	}
	const baseInstructions = isJsonObject(metadata.base_instructions) ? metadata.base_instructions.text : void 0;
	return {
		...typeof baseInstructions === "string" ? { baseInstructions } : {},
		...scan.agentsMd ? { agentsMd: { ...scan.agentsMd } } : {}
	};
}
// extensions/codex/src/app-server/rate-limit-cache.ts
const DEFAULT_CODEX_RATE_LIMIT_CACHE_MAX_AGE_MS = 6e5;
const SPARSE_ACCOUNT_METADATA_KEYS = [
	"credits",
	"individualLimit",
	"planType"
];
const rateLimitsByClient = defineCodexBuildState("openclaw.codexAppServerRateLimits", () => /* @__PURE__ */ new WeakMap())();
function rememberCodexRateLimitsRead(client, value) {
	if (value !== void 0) {
		const currentState = rateLimitsByClient.get(client);
		rateLimitsByClient.set(client, {
			value,
			updatedAtMs: Date.now(),
			revision: (currentState?.revision ?? 0) + Number(hasCodexRateLimit(value))
		});
	}
}
function mergeCodexRateLimitsUpdate(client, value) {
	const update = isJsonObject(value) && isJsonObject(value.rateLimits) ? value.rateLimits : void 0;
	if (!update) return;
	const currentState = rateLimitsByClient.get(client);
	const current = currentState?.value;
	const limitId = readLimitId(update);
	rateLimitsByClient.set(client, {
		value: mergeRateLimitUpdate(current, update),
		updatedAtMs: Date.now(),
		revision: (currentState?.revision ?? 0) + Number(limitId === "codex")
	});
}
function readCodexRateLimitsRevision(client) {
	return rateLimitsByClient.get(client)?.revision ?? 0;
}
function readRecentCodexRateLimits(client, maxAgeMs = DEFAULT_CODEX_RATE_LIMIT_CACHE_MAX_AGE_MS) {
	const state = rateLimitsByClient.get(client);
	if (!state) return;
	return maxAgeMs <= 0 || Date.now() - state.updatedAtMs >= maxAgeMs ? void 0 : state.value;
}
function mergeRateLimitUpdate(current, update) {
	const currentEnvelope = isJsonObject(current) ? current : void 0;
	const currentPrimary = readObjectField(currentEnvelope, "rateLimits");
	const currentByLimitId = readObjectField(currentEnvelope, "rateLimitsByLimitId");
	const limitId = readLimitId(update);
	const currentPrimaryLimitId = currentPrimary ? readLimitId(currentPrimary) : void 0;
	const currentForLimit = readObjectField(currentByLimitId, limitId) ?? (currentPrimaryLimitId === limitId ? currentPrimary : void 0);
	const merged = {
		...update,
		limitId
	};
	for (const key of SPARSE_ACCOUNT_METADATA_KEYS) {
		const previous = currentForLimit?.[key] ?? currentPrimary?.[key];
		if (merged[key] == null && previous != null) merged[key] = previous;
	}
	const nextPrimary = !currentPrimary || currentPrimaryLimitId === limitId ? merged : currentPrimary;
	let nextByLimitId;
	if (currentByLimitId) nextByLimitId = {
		...currentByLimitId,
		[limitId]: merged
	};
	else if (currentPrimary && currentPrimaryLimitId && currentPrimaryLimitId !== limitId) nextByLimitId = {
		[currentPrimaryLimitId]: currentPrimary,
		[limitId]: merged
	};
	return {
		...currentEnvelope,
		rateLimits: nextPrimary,
		...nextByLimitId ? { rateLimitsByLimitId: nextByLimitId } : {}
	};
}
function hasCodexRateLimit(value) {
	if (!isJsonObject(value)) return false;
	if (isJsonObject(value.rateLimits) && readLimitId(value.rateLimits) === "codex") return true;
	if (!isJsonObject(value.rateLimitsByLimitId)) return false;
	return Object.entries(value.rateLimitsByLimitId).some(([key, snapshot]) => {
		return ((isJsonObject(snapshot) && typeof snapshot.limitId === "string" ? snapshot.limitId.trim() : "") || key) === "codex";
	});
}
function readLimitId(snapshot) {
	const value = snapshot.limitId;
	return typeof value === "string" && value.trim() ? value.trim() : "codex";
}
function readObjectField(value, key) {
	return value && isJsonObject(value[key]) ? value[key] : void 0;
}
// extensions/codex/src/app-server/client-runtime.ts
function defaultThreadRelease(client) {
	return async (threadId, assertCurrent, withCurrent) => {
		await unsubscribeCodexAppServerLiveThread(client, threadId, 5e3, assertCurrent, withCurrent);
	};
}
const CODEX_APP_SERVER_LIVE_THREAD_IDLE_TIMEOUT_MS = 18e5;
const CODEX_APP_SERVER_LIVE_THREAD_MAX_IDLE = 64;
const CODEX_EXTERNAL_AUTH_REFRESH_TIMEOUT_MS = 9e3;
const { configuredClients, physicalThreadReleases, claimedThreadReleaseTokens } = defineCodexBuildState("openclaw.codexAppServerClientRuntime", () => ({
	configuredClients: /* @__PURE__ */ new WeakMap(),
	physicalThreadReleases: /* @__PURE__ */ new WeakMap(),
	claimedThreadReleaseTokens: /* @__PURE__ */ new WeakMap()
}))();
function isCodexAppServerClientRuntimeLive(client) {
	const runtime = configuredClients.get(client);
	return runtime !== void 0 && !runtime.closed;
}
function recordCodexAppServerAuthHandoff(client, handoff) {
	const runtime = configuredClients.get(client);
	if (runtime && !runtime.closed && handoff) runtime.authHandoff = handoff;
}
function readCodexAppServerAuthHandoff(client) {
	return configuredClients.get(client)?.authHandoff;
}
function forgetCodexWorkspaceReferences(client, threadId) {
	configuredClients.get(client)?.workspaceReferences.delete(threadId);
}
function prepareCodexWorkspaceReferences(client, threadId, reference) {
	return prepareCodexWorkspaceReferenceState(configuredClients.get(client), threadId, reference);
}
function withCodexClientWorkspace(client, read) {
	return read(configuredClients.get(client), CODEX_APP_SERVER_LIVE_THREAD_MAX_IDLE);
}
function ensureCodexAppServerClientRuntime(client, context, onThreadOwnershipChange) {
	const existing = configuredClients.get(client);
	if (existing) {
		if (existing.closed) return;
		existing.context = {
			...existing.context,
			config: context.config
		};
		return;
	}
	const runtime = {
		context,
		onThreadOwnershipChange,
		closed: false,
		retainedThreads: /* @__PURE__ */ new Map(),
		claimedThreads: /* @__PURE__ */ new Map(),
		releasingThreads: /* @__PURE__ */ new Map(),
		protectedThreads: /* @__PURE__ */ new Map(),
		sessionMetadata: /* @__PURE__ */ new Map(),
		modelContextScans: /* @__PURE__ */ new Map(),
		workspaceReferences: /* @__PURE__ */ new Map()
	};
	configuredClients.set(client, runtime);
	ensureCodexAppServerThreadClosureTracking(client);
	initializeCodexClientForkSettings(client);
	client.addCloseHandler(() => {
		runtime.closed = true;
		clearTimeout(runtime.evictionTimer);
		runtime.evictionTimer = void 0;
		for (const threadId of /* @__PURE__ */ new Set([
			...runtime.retainedThreads.keys(),
			...runtime.claimedThreads.keys(),
			...runtime.releasingThreads.keys()
		])) invalidateThreadOwnership(runtime, threadId);
		runtime.protectedThreads.clear();
		runtime.sessionMetadata.clear();
		runtime.modelContextScans.clear();
		runtime.workspaceReferences.clear();
		forgetCodexClientForkSettings(client);
		updateThreadOwnership(client, runtime);
	});
	client.addRequestHandler(async (request) => {
		if (request.method !== "account/chatgptAuthTokens/refresh") return;
		if (runtime.context.authMode === "prepared-api-key") throw new Error("ChatGPT token refresh is unavailable for prepared Codex API-key auth.");
		if (!runtime.context.agentDir) throw new Error("ChatGPT token refresh requires an OpenClaw-owned auth profile.");
		const previousAccountId = isJsonObject(request.params) && typeof request.params.previousAccountId === "string" ? request.params.previousAccountId.trim() || void 0 : void 0;
		const authHandoff = runtime.authHandoff;
		try {
			const tokens = await withTimeout$1(refreshCodexAppServerAuthTokens({
				agentDir: runtime.context.agentDir,
				authProfileId: runtime.context.authProfileId,
				...authHandoff ? { authHandoff } : {},
				...previousAccountId ? { previousAccountId } : {},
				...runtime.context.authProfileStore ? { authProfileStore: runtime.context.authProfileStore } : {},
				config: runtime.context.config
			}), CODEX_EXTERNAL_AUTH_REFRESH_TIMEOUT_MS, "Codex app-server ChatGPT token refresh timed out before its external-auth deadline. Retry the request; if it persists, sign in again with OpenClaw.");
			if (runtime.closed) throw new Error("Codex app-server client closed during ChatGPT token refresh.");
			runtime.authHandoff = {
				...authHandoff,
				...createCodexChatgptAuthHandoff(tokens)
			};
			return { ...tokens };
		} catch (error) {
			runtime.context.onAuthRefreshFailure?.();
			throw error;
		}
	});
	client.addNotificationHandler((notification) => {
		if (notification.method === "item/completed" && isJsonObject(notification.params) && isJsonObject(notification.params.item) && notification.params.item.type === "contextCompaction" && typeof notification.params.threadId === "string") {
			const threadId = notification.params.threadId;
			const previous = runtime.workspaceReferences.get(threadId);
			if (previous) runtime.workspaceReferences.set(threadId, {
				...previous,
				needsReintroduction: true
			});
		}
		if (notification.method === "account/rateLimits/updated") {
			mergeCodexRateLimitsUpdate(client, notification.params);
			return;
		}
		if (notification.method === "thread/archived" || notification.method === "thread/deleted" || notification.method === "thread/closed") {
			const threadId = notification.params?.threadId;
			if (typeof threadId === "string") {
				invalidateThreadOwnership(runtime, threadId);
				runtime.sessionMetadata.delete(threadId);
				forgetCodexClientForkSettings(client, threadId);
				runtime.workspaceReferences.delete(threadId);
				updateThreadOwnership(client, runtime);
			}
		}
	});
}
function updateThreadOwnership(client, runtime) {
	clearTimeout(runtime.evictionTimer);
	runtime.evictionTimer = void 0;
	for (const listener of runtime.threadOwnershipListeners ?? []) listener();
	if (runtime.closed) return;
	runtime.onThreadOwnershipChange?.();
	let expiresAt = Number.POSITIVE_INFINITY;
	for (const [threadId, thread] of runtime.retainedThreads) if (!runtime.protectedThreads.has(threadId)) expiresAt = Math.min(expiresAt, thread.expiresAt);
	if (!Number.isFinite(expiresAt)) return;
	runtime.evictionTimer = setTimeout(() => {
		runtime.evictionTimer = void 0;
		evictExpiredRetainedThreads(client, runtime).catch((error) => {
			embeddedAgentLog$1.warn("codex retained thread expiry failed", { reason: formatErrorMessage$1(error) });
		});
	}, Math.max(0, Math.floor(expiresAt - performance.now())));
	runtime.evictionTimer.unref?.();
}
async function releaseRetainedThread(client, runtime, threadId, assertCurrent, withCurrent) {
	const pendingRelease = runtime.releasingThreads.get(threadId);
	if (pendingRelease) {
		await pendingRelease.completion;
		assertCurrent?.();
		return false;
	}
	const retained = runtime.retainedThreads.get(threadId);
	if (!retained) return false;
	runtime.retainedThreads.delete(threadId);
	const transition = {
		retainedOwnerToken: retained.ownerToken,
		completion: Promise.resolve().then(() => {
			assertCurrent?.();
			return retained.release(threadId, assertCurrent, withCurrent);
		})
	};
	runtime.releasingThreads.set(threadId, transition);
	updateThreadOwnership(client, runtime);
	try {
		await transition.completion;
		runtime.workspaceReferences.delete(threadId);
		forgetCodexClientForkSettings(client, threadId);
		retained.ownerToken?.invalidate();
		return true;
	} catch (error) {
		if (!runtime.closed && !transition.invalidated && runtime.releasingThreads.get(threadId) === transition && !runtime.retainedThreads.has(threadId) && !runtime.claimedThreads.has(threadId)) {
			if (!isEphemeralThreadPolicy(retained.ephemeralPolicy)) retained.expiresAt = performance.now() + CODEX_APP_SERVER_LIVE_THREAD_IDLE_TIMEOUT_MS;
			runtime.retainedThreads.set(threadId, retained);
		}
		throw error;
	} finally {
		if (runtime.releasingThreads.get(threadId) === transition) runtime.releasingThreads.delete(threadId);
		updateThreadOwnership(client, runtime);
	}
}
async function evictExpiredRetainedThreads(client, runtime) {
	const now = performance.now();
	for (const [threadId, thread] of runtime.retainedThreads) if (thread.expiresAt <= now && !runtime.protectedThreads.has(threadId)) await releaseRetainedThread(client, runtime, threadId);
	updateThreadOwnership(client, runtime);
}
async function evictExcessIdleThreads(client, runtime) {
	const idleThreads = () => [...runtime.retainedThreads].filter(([threadId, thread]) => !isEphemeralThreadPolicy(thread.ephemeralPolicy) && !runtime.protectedThreads.has(threadId));
	let idleThreadIds = idleThreads();
	while (idleThreadIds.length > CODEX_APP_SERVER_LIVE_THREAD_MAX_IDLE) {
		await releaseRetainedThread(client, runtime, idleThreadIds[0][0]);
		idleThreadIds = idleThreads();
	}
}
async function retainCodexAppServerLiveThread(client, threadId, releaseThread, configFingerprint, serviceTier, ephemeralPolicy) {
	const runtime = configuredClients.get(client);
	if (!runtime || runtime.closed) return false;
	const claimed = runtime.claimedThreads.get(threadId);
	const ownerToken = releaseThread ? claimedThreadReleaseTokens.get(releaseThread) : void 0;
	if (claimed !== ownerToken || ownerToken?.invalidated) return false;
	const pendingRelease = runtime.releasingThreads.get(threadId);
	if (pendingRelease) {
		await pendingRelease.completion;
		return false;
	}
	const previousOwner = runtime.retainedThreads.get(threadId)?.ownerToken;
	clearCodexAppServerThreadClosed(client, threadId);
	runtime.retainedThreads.delete(threadId);
	const retained = {
		ownerToken,
		configFingerprint,
		ephemeralPolicy,
		serviceTier,
		expiresAt: isEphemeralThreadPolicy(ephemeralPolicy) ? Number.POSITIVE_INFINITY : performance.now() + CODEX_APP_SERVER_LIVE_THREAD_IDLE_TIMEOUT_MS,
		release: (releaseThread ? physicalThreadReleases.get(releaseThread) ?? releaseThread : void 0) ?? defaultThreadRelease(client)
	};
	runtime.retainedThreads.set(threadId, retained);
	if (previousOwner !== ownerToken) previousOwner?.invalidate();
	try {
		await evictExcessIdleThreads(client, runtime);
	} catch (error) {
		if (runtime.retainedThreads.get(threadId) === retained) runtime.retainedThreads.delete(threadId);
		updateThreadOwnership(client, runtime);
		embeddedAgentLog$1.warn("codex retained thread capacity eviction failed", {
			threadId,
			reason: formatErrorMessage$1(error)
		});
		return false;
	}
	if (runtime.closed) return false;
	if (claimed !== void 0 && runtime.claimedThreads.get(threadId) === claimed) runtime.claimedThreads.delete(threadId);
	updateThreadOwnership(client, runtime);
	return true;
}
function readCodexLiveThreadEphemeralPolicy(client, threadId) {
	return configuredClients.get(client)?.retainedThreads.get(threadId)?.ephemeralPolicy;
}
async function consumeCodexAppServerLiveThread(client, threadId, configFingerprint) {
	const runtime = configuredClients.get(client);
	if (!runtime || runtime.closed) return;
	const pendingRelease = runtime.releasingThreads.get(threadId);
	if (pendingRelease) {
		await pendingRelease.completion;
		return;
	}
	const retained = runtime.retainedThreads.get(threadId);
	if (!retained || configFingerprint !== void 0 && retained.configFingerprint !== configFingerprint) return;
	return claimCodexAppServerThreadOwnership(client, runtime, threadId, retained);
}
async function claimCodexAppServerLiveThread(client, threadId, onInvalidated) {
	const runtime = configuredClients.get(client);
	if (!runtime || runtime.closed || runtime.claimedThreads.has(threadId)) return;
	const pendingRelease = runtime.releasingThreads.get(threadId);
	if (pendingRelease) {
		await pendingRelease.completion;
		return;
	}
	return claimCodexAppServerThreadOwnership(client, runtime, threadId, runtime.retainedThreads.get(threadId) ?? {
		expiresAt: performance.now() + CODEX_APP_SERVER_LIVE_THREAD_IDLE_TIMEOUT_MS,
		release: defaultThreadRelease(client)
	}, onInvalidated);
}
function claimCodexAppServerThreadOwnership(client, runtime, threadId, retained, onInvalidated) {
	const previousClaim = runtime.claimedThreads.get(threadId);
	runtime.retainedThreads.delete(threadId);
	const claimed = createThreadOwnerToken(threadId, onInvalidated);
	claimed.configFingerprint = retained.configFingerprint;
	runtime.claimedThreads.set(threadId, claimed);
	previousClaim?.invalidate();
	retained.ownerToken?.invalidate();
	updateThreadOwnership(client, runtime);
	const assertCurrent = () => {
		if (claimed.invalidated || runtime.closed || runtime.claimedThreads.get(threadId) !== claimed) throw new Error(`Codex thread subscription ownership changed: ${threadId}`);
	};
	const release = async (releasedThreadId, assertReleaseCurrent, withCurrent) => {
		if (releasedThreadId !== threadId || claimed.invalidated) {
			assertReleaseCurrent?.();
			return;
		}
		if (runtime.claimedThreads.get(threadId) !== claimed) {
			if (runtime.retainedThreads.get(threadId)?.ownerToken === claimed) await releaseRetainedThread(client, runtime, threadId, assertReleaseCurrent, withCurrent);
			else {
				const pendingRelease = runtime.releasingThreads.get(threadId);
				if (pendingRelease?.retainedOwnerToken === claimed) await pendingRelease.completion;
				assertReleaseCurrent?.();
			}
			return;
		}
		if (runtime.protectedThreads.has(threadId)) {
			claimed.releaseAfterProtection = () => release(releasedThreadId, assertReleaseCurrent, withCurrent);
			return;
		}
		const pendingRelease = runtime.releasingThreads.get(threadId);
		if (pendingRelease) {
			await pendingRelease.completion;
			return;
		}
		const transition = { completion: Promise.resolve().then(async () => {
			if (runtime.closed || runtime.claimedThreads.get(threadId) !== claimed) {
				assertReleaseCurrent?.();
				return;
			}
			assertReleaseCurrent?.();
			await retained.release(releasedThreadId, assertReleaseCurrent, withCurrent);
		}) };
		runtime.releasingThreads.set(threadId, transition);
		try {
			await transition.completion;
			if (runtime.claimedThreads.get(threadId) === claimed) {
				runtime.claimedThreads.delete(threadId);
				runtime.workspaceReferences.delete(threadId);
				forgetCodexClientForkSettings(client, threadId);
				claimed.invalidate();
			}
		} finally {
			if (runtime.releasingThreads.get(threadId) === transition) runtime.releasingThreads.delete(threadId);
			updateThreadOwnership(client, runtime);
		}
	};
	physicalThreadReleases.set(release, retained.release);
	claimedThreadReleaseTokens.set(release, claimed);
	return {
		assertCurrent,
		configFingerprint: retained.configFingerprint,
		ephemeralPolicy: retained.ephemeralPolicy,
		serviceTier: retained.serviceTier,
		release,
		forget: () => {
			if (forgetThreadOwnership(runtime, threadId, claimed)) {
				runtime.workspaceReferences.delete(threadId);
				forgetCodexClientForkSettings(client, threadId);
				updateThreadOwnership(client, runtime);
			}
		}
	};
}
function revertCodexAppServerLiveThreadInstructions(client, threadId) {
	revertRetainedThreadInstructions(configuredClients.get(client), threadId);
}
function hasCodexAppServerThreadOwnership(client) {
	return hasThreadOwnership(configuredClients.get(client));
}
function hasCodexAppServerLiveThread(client, threadId) {
	return hasThreadOwnership(configuredClients.get(client), threadId);
}
function isCodexAppServerLiveThreadClaimed(client, threadId) {
	const runtime = configuredClients.get(client);
	return runtime !== void 0 && !runtime.closed && runtime.claimedThreads.has(threadId);
}
function isCodexAppServerLiveThreadBackgroundOnly(client, threadId, configFingerprint) {
	return isThreadBackgroundOnly(configuredClients.get(client), threadId, configFingerprint);
}
function isCodexAppServerLiveThreadProtected(client, threadId) {
	const runtime = configuredClients.get(client);
	return runtime !== void 0 && !runtime.closed && runtime.protectedThreads.has(threadId);
}
function hasCodexAppServerSiblingThreadWork(client, threadId) {
	return hasSiblingThreadWork(configuredClients.get(client), threadId);
}
async function unsubscribeCodexAppServerLiveThread(client, threadId, timeoutMs, assertCurrent, withCurrent) {
	const runtime = configuredClients.get(client);
	const claimed = runtime?.claimedThreads.get(threadId);
	const retained = runtime?.retainedThreads.get(threadId);
	let transition = runtime?.releasingThreads.get(threadId);
	if (transition?.physicalRelease) {
		await transition.physicalRelease;
		assertCurrent?.();
		return;
	}
	const physicalRelease = Promise.resolve().then(async () => {
		if (claimed !== void 0 && runtime?.claimedThreads.get(threadId) !== claimed || retained !== void 0 && runtime?.retainedThreads.get(threadId) !== retained) {
			assertCurrent?.();
			return;
		}
		assertCurrent?.();
		await client.request("thread/unsubscribe", { threadId }, {
			timeoutMs,
			assertCurrent,
			...withCurrent ? { withCurrent } : {}
		});
		assertCurrent?.();
		runtime?.workspaceReferences.delete(threadId);
		forgetCodexClientForkSettings(client, threadId);
	});
	const ownsTransition = runtime !== void 0 && transition === void 0;
	if (transition) transition.physicalRelease = physicalRelease;
	else if (runtime) {
		transition = {
			completion: physicalRelease,
			physicalRelease
		};
		runtime.releasingThreads.set(threadId, transition);
		updateThreadOwnership(client, runtime);
	}
	try {
		await physicalRelease;
		if (retained !== void 0 && runtime?.retainedThreads.get(threadId) === retained) {
			runtime.retainedThreads.delete(threadId);
			retained.ownerToken?.invalidate();
			updateThreadOwnership(client, runtime);
		}
		if (claimed !== void 0 && runtime?.claimedThreads.get(threadId) === claimed) {
			runtime.claimedThreads.delete(threadId);
			claimed.invalidate();
		}
	} finally {
		if (ownsTransition && runtime.releasingThreads.get(threadId) === transition) {
			runtime.releasingThreads.delete(threadId);
			updateThreadOwnership(client, runtime);
		}
	}
}
function waitForCodexAppServerThreadBackgroundCleanup(client, threadId, signal) {
	return waitForThreadBackgroundCleanup(configuredClients.get(client), threadId, signal);
}
async function releaseCodexAppServerLiveThread(client, threadId, assertCurrent, withCurrent) {
	const runtime = configuredClients.get(client);
	return runtime ? await releaseRetainedThread(client, runtime, threadId, assertCurrent, withCurrent) : false;
}
function protectCodexAppServerLiveThread(client, threadId) {
	const runtime = configuredClients.get(client);
	if (!runtime || runtime.closed) return () => void 0;
	runtime.protectedThreads.set(threadId, (runtime.protectedThreads.get(threadId) ?? 0) + 1);
	updateThreadOwnership(client, runtime);
	let protectedThread = true;
	return () => {
		if (!protectedThread) return;
		protectedThread = false;
		if (runtime.closed) return;
		if (releaseThreadProtection(runtime, threadId)) {
			const retained = runtime.retainedThreads.get(threadId);
			if (retained) {
				if (!isEphemeralThreadPolicy(retained.ephemeralPolicy)) retained.expiresAt = performance.now() + CODEX_APP_SERVER_LIVE_THREAD_IDLE_TIMEOUT_MS;
				runtime.retainedThreads.delete(threadId);
				runtime.retainedThreads.set(threadId, retained);
			}
		}
		updateThreadOwnership(client, runtime);
		evictExcessIdleThreads(client, runtime).catch((error) => {
			embeddedAgentLog$1.warn("codex retained thread unpin eviction failed", {
				threadId,
				reason: formatErrorMessage$1(error)
			});
		});
	};
}
// extensions/codex/src/app-server/client-startup-retry.ts
async function withCodexWebSocketOpenRetry(params) {
	const startedAt = performance.now();
	for (let attempt = 1;; attempt += 1) try {
		return await params.start(resolveRemainingAcquireTimeout(params.timeoutMs, startedAt));
	} catch (error) {
		if (params.signal.aborted || attempt >= 3 || !isCodexWebSocketOpenFailure(error)) throw error;
		const remaining = resolveRemainingAcquireTimeout(params.timeoutMs, startedAt);
		const delay = 1e3 * 2 ** (attempt - 1);
		await sleepWithAbort(remaining > 0 ? Math.min(delay, remaining) : delay, params.signal);
	}
}
function resolveRemainingAcquireTimeout(timeoutMs, startedAt) {
	if (!(timeoutMs > 0)) return timeoutMs;
	const remaining = timeoutMs - (performance.now() - startedAt);
	if (remaining <= 0) throw new CodexAppServerStartupError("timed_out", "codex app-server initialize timed out");
	return remaining;
}
async function withCodexAppServerAcquireDeadline(timeoutMs, promise, signal, timeoutMessage = "codex app-server initialize timed out", timeoutErrorFactory) {
	if (signal?.aborted) throw new CodexAppServerStartupError("aborted", "codex app-server initialize aborted");
	const timed = withTimeout$1(promise, timeoutMs, timeoutMessage, () => timeoutErrorFactory?.() ?? new CodexAppServerStartupError("timed_out", timeoutMessage));
	return await racePromiseWithAbortSignal(timed, signal, () => new CodexAppServerStartupError("aborted", "codex app-server initialize aborted"));
}
// extensions/codex/src/app-server/computer-use-service-path.ts
async function assertOwnedServicePath(params) {
	await assertOwnedCodexHomePath({
		ownershipRoot: params.ownershipRoot,
		codexHome: params.codexHome,
		allowMissing: true
	});
	assertPathAtOrInside(params.ownershipRoot, params.targetParent, "Computer Use service parent");
	await assertServicePathParents(params.ownershipRoot, params.targetParent, true);
	await assertNotSymlink(params.targetPath, "Computer Use service target");
}
async function ensureOwnedCodexHome(codexHomeInput, ownershipRootInput = path.dirname(path.resolve(codexHomeInput))) {
	const codexHome = path.resolve(codexHomeInput);
	const ownershipRoot = path.resolve(ownershipRootInput);
	await fs$1.mkdir(ownershipRoot, {
		recursive: true,
		mode: 448
	});
	await assertOwnedCodexHomePath({
		ownershipRoot,
		codexHome,
		allowMissing: true
	});
	await ensureRealDirectoryTree(ownershipRoot, codexHome, "isolated Codex home");
	await assertOwnedCodexHomePath({
		ownershipRoot,
		codexHome,
		allowMissing: false
	});
}
async function prepareOwnedServiceParent(params) {
	await ensureOwnedCodexHome(params.codexHome, params.ownershipRoot);
	await ensureRealDirectoryTree(params.ownershipRoot, params.targetParent, "Computer Use service parent");
	await assertServicePathParents(params.ownershipRoot, params.targetParent, false);
	const [rootIdentity, parentIdentity] = await Promise.all([readRealDirectoryIdentity(params.ownershipRoot, "Computer Use ownership root"), readRealDirectoryIdentity(params.targetParent, "Computer Use service parent")]);
	assertPathAtOrInside(rootIdentity.realPath, parentIdentity.realPath, "resolved Computer Use service parent");
	return parentIdentity;
}
async function assertOwnedCodexHomePath(params) {
	await readRealDirectoryIdentity(params.ownershipRoot, "Computer Use ownership root");
	assertPathAtOrInside(params.ownershipRoot, params.codexHome, "isolated Codex home");
	await assertServicePathParents(params.ownershipRoot, params.codexHome, params.allowMissing);
}
function assertServicePathParents(rootDir, targetPath, allowMissing) {
	return assertNoSymlinkParents({
		rootDir,
		targetPath,
		allowMissing,
		requireDirectories: true,
		messagePrefix: "Computer Use service path"
	});
}
async function readRealDirectoryIdentity(directoryPath, label) {
	const logicalPath = path.resolve(directoryPath);
	try {
		const identity = await readDirectoryIdentity(logicalPath);
		assertDirectoryIdentitySync(logicalPath, identity);
		return {
			logicalPath,
			...identity
		};
	} catch (cause) {
		throw new Error(`${label} must remain a real directory: ${logicalPath}`, { cause });
	}
}
function assertDirectoryIdentityStable(expected, label) {
	if (!directoryIdentityIsStable(expected)) throw new Error(`${label} changed during refresh; refusing to mutate the replacement path.`);
}
function directoryIdentityIsStable(expected) {
	try {
		assertDirectoryIdentitySync(expected.logicalPath, expected);
		return true;
	} catch {
		return false;
	}
}
async function assertNotSymlink(filePath, label) {
	try {
		if ((await fs$1.lstat(filePath)).isSymbolicLink()) throw new Error(`${label} must not be a symbolic link: ${filePath}`);
	} catch (error) {
		if (extractErrorCode(error) === "ENOENT") return;
		throw error;
	}
}
async function ensureRealDirectoryTree(ownershipRoot, directoryPath, label) {
	const root = path.resolve(ownershipRoot);
	const target = path.resolve(directoryPath);
	assertPathAtOrInside(root, target, label);
	if (root !== target) {
		const prepared = await pathScope(root, { label }).ensureDir(`${target}${path.sep}`, { mode: 448 });
		if (!prepared.ok) throw new Error(`${label} must traverse real directories: ${prepared.error}`, { cause: prepared.diagnostic });
	}
	await readRealDirectoryIdentity(target, label);
}
function assertPathAtOrInside(rootPath, candidatePath, label) {
	const relative = path.relative(path.resolve(rootPath), path.resolve(candidatePath));
	if (relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) throw new Error(`${label} must remain inside ${path.resolve(rootPath)}.`);
}
// extensions/codex/src/app-server/computer-use-cache.ts
const DEFAULT_CODEX_COMPUTER_USE_BUNDLED_MARKETPLACE_PATH = resolveMacOSDesktopCodexBundledMarketplaceCandidates("darwin")[0] ?? "";
const DEFAULT_BUNDLED_MARKETPLACE_NAME = "openai-bundled";
async function ensureCodexComputerUseSharedPluginCache(params) {
	if (!params.config.enabled || params.config.pluginCacheMode === "independent" || params.config.marketplaceName || params.config.marketplacePath) return false;
	const bundledMarketplacePath = params.bundledMarketplacePath ?? resolveFirstExistingMacOSDesktopCodexBundledMarketplacePath() ?? DEFAULT_CODEX_COMPUTER_USE_BUNDLED_MARKETPLACE_PATH;
	const sourcePluginRoot = path.join(bundledMarketplacePath, "plugins", params.config.pluginName);
	const version = await readBundledPluginVersion(sourcePluginRoot);
	if (!version) return false;
	const cachePath = path.join(params.codexHome, "plugins", "cache", params.config.marketplaceName ?? DEFAULT_BUNDLED_MARKETPLACE_NAME, params.config.pluginName, version);
	const cacheRoot = path.dirname(cachePath);
	const ownedParent = params.ownershipRoot ? await prepareOwnedServiceParent({
		ownershipRoot: params.ownershipRoot,
		codexHome: params.codexHome,
		targetParent: cacheRoot
	}) : void 0;
	if (!ownedParent) await fs$1.mkdir(cacheRoot, { recursive: true });
	const physicalCachePath = ownedParent ? path.join(ownedParent.realPath, path.basename(cachePath)) : cachePath;
	const stat = await fs$1.lstat(physicalCachePath).catch(() => void 0);
	if (stat?.isDirectory() && !stat.isSymbolicLink()) {
		if (await readBundledPluginVersion(physicalCachePath) === version && !params.forceRefresh) {
			const [cachedMcp, sourceMcp] = await Promise.all([physicalCachePath, sourcePluginRoot].map(async (root) => fs$1.readFile(path.join(root, ".mcp.json"), "utf8").catch((error) => {
				if (extractErrorCode(error) === "ENOENT") return;
				throw error;
			})));
			if (cachedMcp === sourceMcp) return true;
		}
	}
	const cacheName = path.basename(cachePath);
	const physicalCacheRoot = path.dirname(physicalCachePath);
	const stagingRoot = await fs$1.mkdtemp(path.join(physicalCacheRoot, `.${cacheName}.staging-`));
	const stagedPath = path.join(stagingRoot, cacheName);
	try {
		const physicalSourceRoot = await fs$1.realpath(sourcePluginRoot);
		await fs$1.cp(physicalSourceRoot, stagedPath, { recursive: true });
		if (ownedParent) assertDirectoryIdentityStable(ownedParent, "Computer Use plugin cache parent");
		if (stat) {
			params.assertCurrent?.();
			await fs$1.rm(physicalCachePath, {
				recursive: true,
				force: true
			});
			if (ownedParent) assertDirectoryIdentityStable(ownedParent, "Computer Use plugin cache parent");
		}
		params.assertCurrent?.();
		await fs$1.rename(stagedPath, physicalCachePath);
	} finally {
		if (!ownedParent || directoryIdentityIsStable(ownedParent)) await fs$1.rm(stagingRoot, {
			recursive: true,
			force: true
		});
	}
	return true;
}
async function readBundledPluginVersion(sourcePluginRoot) {
	const pluginJsonPath = path.join(sourcePluginRoot, ".codex-plugin", "plugin.json");
	try {
		const raw = await fs$1.readFile(pluginJsonPath, "utf8");
		const parsed = JSON.parse(raw);
		return typeof parsed.version === "string" && parsed.version.trim() ? parsed.version.trim() : void 0;
	} catch {
		return;
	}
}
// extensions/codex/src/app-server/computer-use-unified.ts
const UNIFIED_COMPUTER_USE_PLUGIN = "unified-computer-use";
const UNIFIED_SERVER = "cua_repl";
const CUA_REPL_ENTRY = "@oai/cua/tinyskyAlt";
async function resolveCodexUnifiedComputerUseRuntime(candidate, codexHome, requestedPluginName, requestedServerName, desktopFingerprint) {
	const pluginName = requestedPluginName ?? "computer-use";
	const serverName = requestedServerName ?? pluginName;
	if (!(pluginName === "computer-use" && serverName === "computer-use") && !(pluginName === "unified-computer-use" && serverName === UNIFIED_SERVER)) return;
	if ((await readObject(path.join(candidate.bundledMarketplacePath, "plugins", "computer-use", ".codex-plugin", "plugin.json")))?.mcpServers && requestedPluginName !== "unified-computer-use") return;
	const pluginRoot = path.join(candidate.bundledMarketplacePath, "plugins", UNIFIED_COMPUTER_USE_PLUGIN);
	const manifest = await readObject(path.join(pluginRoot, ".codex-plugin", "plugin.json"));
	if (!manifest || manifest.name !== "unified-computer-use" || manifest.mcpServers !== "./.mcp.json") return;
	const template = await readObject(path.join(pluginRoot, ".mcp.json"));
	const servers = template?.mcpServers;
	const server = isRecord(servers) ? servers[UNIFIED_SERVER] : void 0;
	if (!template || !isRecord(servers) || !isRecord(server)) throw new Error("The selected desktop's unified Computer Use MCP template is invalid.");
	const runtimeRoot = path.join(candidate.appBundlePath, "Contents", "Resources", "cua_node");
	const modules = path.join(runtimeRoot, "lib", "node_modules");
	const node = path.join(runtimeRoot, "bin", "node");
	const nodeRepl = path.join(runtimeRoot, "bin", "node_repl");
	const launcher = path.join(modules, "@oai", "cua-repl", "bin", "cua-repl.mjs");
	const cuaRoot = path.join(modules, "@oai", "cua");
	const cuaPackage = await readObject(path.join(cuaRoot, "package.json"));
	const cuaEntry = isRecord(cuaPackage?.exports) ? cuaPackage.exports["./tinyskyAlt"] : void 0;
	try {
		if (typeof cuaEntry !== "string" || !cuaEntry.startsWith("./") || path.relative(cuaRoot, path.resolve(cuaRoot, cuaEntry)).startsWith("..")) throw new Error("The desktop CUA package does not expose its unified entry point.");
		await Promise.all([
			fs$1.access(node, constants.X_OK),
			fs$1.access(nodeRepl, constants.X_OK),
			fs$1.access(launcher, constants.R_OK),
			fs$1.access(path.join(modules, "@oai", "sky", "package.json"), constants.R_OK),
			fs$1.access(path.resolve(cuaRoot, cuaEntry), constants.R_OK)
		]);
	} catch (cause) {
		throw new Error("The selected desktop's unified Computer Use runtime is incomplete.", { cause });
	}
	return {
		pluginRoot,
		sourceFingerprint: desktopFingerprint ?? await readMacOSDesktopGenerationFingerprint([candidate]),
		manifest,
		mcp: {
			...template,
			mcpServers: {
				...servers,
				[UNIFIED_SERVER]: {
					...server,
					command: node,
					args: [launcher],
					enabled: true,
					env_vars: [],
					env: {
						CODEX_HOME: codexHome,
						CUA_REPL_NODE_REPL_PATH: nodeRepl,
						CUA_REPL_ENABLED_SURFACES: "computer",
						NODE_REPL_NODE_PATH: node,
						NODE_REPL_NODE_MODULE_DIRS: modules,
						NODE_REPL_TRUSTED_CODE_PATHS: [codexHome, modules].join(path.delimiter),
						NODE_REPL_TRUSTED_SERVICES: JSON.stringify({ sky: "@oai/sky/service" }),
						NODE_REPL_JS_BANNER: `await import(${JSON.stringify(CUA_REPL_ENTRY)});`,
						SKY_CUA_SERVICE_PATH: path.join(codexHome, "computer-use", "Codex Computer Use.app")
					}
				}
			}
		}
	};
}
async function publishCodexUnifiedComputerUsePlugin(target, runtime) {
	const templatePath = path.join(runtime.pluginRoot, ".mcp.json");
	await fs$1.cp(runtime.pluginRoot, target, {
		recursive: true,
		filter: (source) => source !== templatePath
	});
	await fs$1.writeFile(path.join(target, ".mcp.json"), `${JSON.stringify(runtime.mcp, null, 2)}\n`, { mode: 384 });
}
async function codexUnifiedComputerUsePluginMatches(target, runtime) {
	return isDeepStrictEqual(await readObject(path.join(target, ".codex-plugin", "plugin.json")), runtime.manifest) && isDeepStrictEqual(await readObject(path.join(target, ".mcp.json")), runtime.mcp);
}
async function resolveManagedCodexComputerUseConfig(config, marketplacePath) {
	if (!marketplacePath || config.marketplaceSource || config.marketplaceName || config.marketplacePath || config.pluginName !== "computer-use" || config.mcpServerName !== "computer-use") return config;
	const plugins = path.join(marketplacePath, "plugins");
	const legacy = await readObject(path.join(plugins, "computer-use", ".codex-plugin", "plugin.json"));
	if (!legacy || legacy.mcpServers) return config;
	const unified = await readObject(path.join(plugins, UNIFIED_COMPUTER_USE_PLUGIN, ".codex-plugin", "plugin.json"));
	const mcp = await readObject(path.join(plugins, UNIFIED_COMPUTER_USE_PLUGIN, ".mcp.json"));
	const server = isRecord(mcp?.mcpServers) ? mcp.mcpServers[UNIFIED_SERVER] : void 0;
	if (unified?.name !== "unified-computer-use" || !isRecord(server) || server.enabled !== true) return config;
	return {
		...config,
		pluginName: UNIFIED_COMPUTER_USE_PLUGIN,
		mcpServerName: UNIFIED_SERVER
	};
}
function isLegacyCodexComputerUsePluginDisabled(config) {
	return readLegacyComputerUsePlugin(config)?.enabled === false;
}
function hasLegacyCodexComputerUseMcpPolicy(config) {
	if (!isRecord(config)) return false;
	if (isRecord(config.mcp_servers) && Object.hasOwn(config.mcp_servers, "computer-use")) return true;
	const servers = readLegacyComputerUsePlugin(config)?.mcp_servers;
	return isRecord(servers) && Object.keys(servers).length > 0;
}
function readLegacyComputerUsePlugin(config) {
	const plugins = asOptionalRecord(asOptionalRecord(config)?.plugins);
	return asOptionalRecord(plugins?.["computer-use@openai-bundled"]);
}
async function readObject(file) {
	try {
		const value = JSON.parse(await fs$1.readFile(file, "utf8"));
		return isRecord(value) ? value : void 0;
	} catch {
		return;
	}
}
async function reconcileManagedCodexComputerUseCache(params) {
	const config = params.config;
	params.assertCurrent();
	const bundledMarketplacePath = params.managedMarketplacePath ?? params.bundledMarketplacePath;
	const cacheBinding = [
		params.epoch ?? "manual",
		bundledMarketplacePath ?? "default",
		config.pluginName
	].join("\0");
	const shared = await ensureCodexComputerUseSharedPluginCache({
		codexHome: params.codexHome,
		config,
		...params.ownershipRoot ? { ownershipRoot: params.ownershipRoot } : {},
		...bundledMarketplacePath ? { bundledMarketplacePath } : {},
		assertCurrent: params.assertCurrent,
		forceRefresh: params.forceRefresh === true || params.previousCacheBinding !== cacheBinding
	});
	params.assertCurrent();
	return shared ? cacheBinding : void 0;
}
// extensions/codex/src/app-server/computer-use-marketplace.ts
const MARKETPLACE_NAME = "openai-bundled";
const UNIFIED_SOURCE_FINGERPRINT = ".openclaw-unified-source-fingerprint";
const activeInstalls$1 = /* @__PURE__ */ new Map();
function resolveCodexManagedBundledMarketplacePath(codexHome) {
	return path.join(codexHome, ".tmp", "bundled-marketplaces", MARKETPLACE_NAME);
}
async function ensureCodexManagedBundledMarketplace(params) {
	const candidates = params.candidates ?? resolveMacOSDesktopCodexAppPathCandidates();
	const source = await resolveCodexManagedBundledMarketplaceSource({
		...params,
		candidates
	});
	if (!source) return;
	const unifiedRuntime = await resolveCodexUnifiedComputerUseRuntime(source, params.codexHome, params.computerUsePluginName, params.computerUseMcpServerName, params.desktopFingerprint);
	const parentPath = path.dirname(resolveCodexManagedBundledMarketplacePath(params.codexHome));
	const targetPath = path.join(parentPath, MARKETPLACE_NAME);
	const parent = await prepareOwnedServiceParent({
		ownershipRoot: params.ownershipRoot,
		codexHome: params.codexHome,
		targetParent: parentPath
	});
	const physicalTargetPath = path.join(parent.realPath, MARKETPLACE_NAME);
	await assertNotSymlink(physicalTargetPath, "managed bundled marketplace");
	const active = activeInstalls$1.get(physicalTargetPath);
	if (active) return await active;
	const install = publishManagedWrapper({
		parent,
		physicalTargetPath,
		targetPath,
		source,
		unifiedRuntime,
		ownershipCandidates: params.ownershipCandidates ?? candidates,
		assertCurrent: params.assertCurrent,
		forceRefresh: params.forceRefresh
	});
	activeInstalls$1.set(physicalTargetPath, install);
	try {
		return await install;
	} finally {
		activeInstalls$1.delete(physicalTargetPath);
	}
}
async function publishManagedWrapper(params) {
	const { parent, physicalTargetPath, targetPath, source, ownershipCandidates, assertCurrent } = params;
	if (!params.forceRefresh && await wrapperMatches(physicalTargetPath, source.bundledMarketplacePath, params.unifiedRuntime)) return targetPath;
	const stagingPath = await fs$1.mkdtemp(path.join(parent.realPath, `.${MARKETPLACE_NAME}.staging-`));
	try {
		const manifestParent = path.join(stagingPath, ".agents", "plugins");
		await fs$1.mkdir(manifestParent, {
			recursive: true,
			mode: 448
		});
		await fs$1.symlink(path.join(source.bundledMarketplacePath, ".agents", "plugins", "marketplace.json"), path.join(manifestParent, "marketplace.json"));
		if (params.unifiedRuntime) {
			const pluginsPath = path.join(stagingPath, "plugins");
			await fs$1.mkdir(pluginsPath);
			for (const entry of await fs$1.readdir(path.join(source.bundledMarketplacePath, "plugins"))) {
				const target = path.join(pluginsPath, entry);
				if (entry === "unified-computer-use") await publishCodexUnifiedComputerUsePlugin(target, params.unifiedRuntime);
				else await fs$1.symlink(path.join(source.bundledMarketplacePath, "plugins", entry), target);
			}
			await fs$1.writeFile(path.join(stagingPath, UNIFIED_SOURCE_FINGERPRINT), params.unifiedRuntime.sourceFingerprint, { mode: 384 });
		} else await fs$1.symlink(path.join(source.bundledMarketplacePath, "plugins"), path.join(stagingPath, "plugins"));
		const existing = await fs$1.lstat(physicalTargetPath).catch((error) => {
			if (extractErrorCode(error) === "ENOENT") return;
			throw error;
		});
		if (existing && !existing.isDirectory()) throw new Error(`Managed bundled marketplace must be a real directory: ${targetPath}`);
		if (existing && !await wrapperMatchesAnySource(physicalTargetPath, ownershipCandidates)) throw new Error(`Refusing to replace an unowned bundled marketplace directory: ${targetPath}`);
		if (existing) {
			assertDirectoryIdentityStable(parent, "managed bundled marketplace parent");
			assertCurrent?.();
			await fs$1.rm(physicalTargetPath, { recursive: true });
		}
		assertDirectoryIdentityStable(parent, "managed bundled marketplace parent");
		assertCurrent?.();
		await fs$1.rename(stagingPath, physicalTargetPath);
		return targetPath;
	} finally {
		if (directoryIdentityIsStable(parent)) await fs$1.rm(stagingPath, {
			recursive: true,
			force: true
		});
	}
}
async function resolveCodexManagedBundledMarketplaceSource(params) {
	const candidates = params.candidates ?? resolveMacOSDesktopCodexAppPathCandidates();
	const command = params.appServerCommand && path.resolve(params.appServerCommand);
	const ordered = command ? candidates.filter((candidate) => path.resolve(candidate.appServerCommandPath) === command) : candidates;
	for (const candidate of ordered) if (await isExpectedMarketplace(candidate.bundledMarketplacePath)) return candidate;
}
async function isExpectedMarketplace(root) {
	try {
		const manifest = JSON.parse(await fs$1.readFile(path.join(root, ".agents", "plugins", "marketplace.json"), "utf8"));
		await fs$1.access(path.join(root, "plugins", "computer-use", ".codex-plugin", "plugin.json"));
		return isRecord(manifest) && manifest.name === MARKETPLACE_NAME && Array.isArray(manifest.plugins) && manifest.plugins.some((plugin) => isRecord(plugin) && plugin.name === "computer-use");
	} catch {
		return false;
	}
}
async function wrapperMatches(targetPath, sourcePath, unifiedRuntime) {
	if (!await wrapperOwnedBySource(targetPath, sourcePath)) return false;
	const plugins = await fs$1.lstat(path.join(targetPath, "plugins"));
	if (unifiedRuntime && plugins.isDirectory()) {
		const [sourceEntries, targetEntries] = await Promise.all([fs$1.readdir(path.join(sourcePath, "plugins")), fs$1.readdir(path.join(targetPath, "plugins"))]);
		const sourceNames = new Set(sourceEntries);
		if (sourceNames.size !== targetEntries.length || targetEntries.some((name) => !sourceNames.has(name))) return false;
	}
	return unifiedRuntime ? plugins.isDirectory() && await fs$1.readFile(path.join(targetPath, UNIFIED_SOURCE_FINGERPRINT), "utf8").catch(() => void 0) === unifiedRuntime.sourceFingerprint && await codexUnifiedComputerUsePluginMatches(path.join(targetPath, "plugins", "unified-computer-use"), unifiedRuntime) : plugins.isSymbolicLink();
}
async function wrapperOwnedBySource(targetPath, sourcePath) {
	try {
		const target = await fs$1.lstat(targetPath);
		if (!target.isDirectory() || target.isSymbolicLink()) return false;
		if (await fs$1.readlink(path.join(targetPath, ".agents", "plugins", "marketplace.json")) !== path.join(sourcePath, ".agents", "plugins", "marketplace.json")) return false;
		const pluginsPath = path.join(targetPath, "plugins");
		const plugins = await fs$1.lstat(pluginsPath);
		if (plugins.isSymbolicLink()) return await fs$1.readlink(pluginsPath) === path.join(sourcePath, "plugins");
		if (!plugins.isDirectory()) return false;
		let hasUnifiedPlugin = false;
		for (const entry of await fs$1.readdir(pluginsPath, { withFileTypes: true })) if (entry.name === "unified-computer-use" && entry.isDirectory()) {
			const plugin = JSON.parse(await fs$1.readFile(path.join(pluginsPath, entry.name, ".codex-plugin", "plugin.json"), "utf8"));
			if (!isRecord(plugin) || plugin.name !== "unified-computer-use") return false;
			hasUnifiedPlugin = true;
		} else if (!entry.isSymbolicLink() || await fs$1.readlink(path.join(pluginsPath, entry.name)) !== path.join(sourcePath, "plugins", entry.name)) return false;
		return hasUnifiedPlugin;
	} catch {
		return false;
	}
}
async function wrapperMatchesAnySource(targetPath, candidates) {
	for (const candidate of candidates) if (await wrapperOwnedBySource(targetPath, candidate.bundledMarketplacePath)) return true;
	return false;
}
async function resolveClientManagedBundledMarketplacePath(codexHome, agentDir) {
	if (!codexHome || !agentDir) return;
	const [actualRealHome, expectedRealHome] = await Promise.all([fs$1.realpath(codexHome).catch(() => void 0), fs$1.realpath(resolveCodexAppServerHomeDir(agentDir)).catch(() => void 0)]);
	if (!actualRealHome || actualRealHome !== expectedRealHome) return;
	const managedPath = resolveCodexManagedBundledMarketplacePath(codexHome);
	return existsSync(managedPath) ? managedPath : void 0;
}
// extensions/codex/src/app-server/computer-use-service.ts
const SERVICE_APP_NAME = "Codex Computer Use.app";
const SERVICE_BUNDLE_ID = "com.openai.sky.CUAService";
const CLIENT_BUNDLE_ID = "com.openai.sky.CUAService.cli";
const OPENAI_TEAM_ID = "2DC432GLL2";
const CLIENT_APP_RELATIVE_PATH = path.join("Contents", "SharedSupport", "SkyComputerUseClient.app");
const CLIENT_RELATIVE_PATH = path.join(CLIENT_APP_RELATIVE_PATH, "Contents", "MacOS", "SkyComputerUseClient");
const SERVICE_PARENT_LABEL = "Computer Use service parent";
const COPY_TIMEOUT_MS = 12e4;
const INSPECT_TIMEOUT_MS = 3e4;
const activeInstalls = /* @__PURE__ */ new Map();
async function resolveCodexComputerUseServiceAppSourcePath(params) {
	const platform = params.platform ?? process.platform;
	if (platform !== "darwin") return;
	return (await findUsableServiceApp(params.sourceAppCandidates ?? resolveMacOSDesktopCodexComputerUseServiceAppCandidates(platform), params.inspectServiceApp ?? inspectTrustedServiceApp))?.path;
}
async function ensureCodexComputerUseServiceApp(params) {
	const platform = params.platform ?? process.platform;
	if (platform !== "darwin") return;
	const codexHome = path.resolve(params.codexHome);
	const ownershipRoot = path.resolve(params.ownershipRoot ?? path.dirname(codexHome));
	const targetParent = path.join(codexHome, "computer-use");
	const targetPath = path.join(targetParent, SERVICE_APP_NAME);
	await ensureOwnedCodexHome(codexHome, ownershipRoot);
	await assertOwnedServicePath({
		ownershipRoot,
		codexHome,
		targetParent,
		targetPath
	});
	const candidates = params.sourceAppCandidates ?? resolveMacOSDesktopCodexComputerUseServiceAppCandidates(platform, params.appServerCommand);
	const active = activeInstalls.get(targetPath);
	if (active) return await active;
	const install = ensureCodexComputerUseServiceAppOnce({
		...params,
		codexHome,
		ownershipRoot,
		targetParent,
		sourceAppCandidates: candidates
	});
	activeInstalls.set(targetPath, install);
	try {
		return await install;
	} finally {
		activeInstalls.delete(targetPath);
	}
}
async function ensureCodexComputerUseServiceAppOnce(params) {
	const inspectServiceApp = params.inspectServiceApp ?? inspectTrustedServiceApp;
	const source = await findUsableServiceApp(params.sourceAppCandidates, inspectServiceApp);
	if (!source) return "source_missing";
	const { path: sourcePath, identity: sourceIdentity } = source;
	const ownedParent = await prepareOwnedServiceParent({
		ownershipRoot: params.ownershipRoot,
		codexHome: params.codexHome,
		targetParent: params.targetParent
	});
	const operationTargetPath = path.join(ownedParent.realPath, SERVICE_APP_NAME);
	await assertNotSymlink(operationTargetPath, "Computer Use service target");
	const initialIdentity = await inspectServiceApp(operationTargetPath);
	if (initialIdentity && identitiesMatch(initialIdentity, sourceIdentity)) return;
	assertDirectoryIdentityStable(ownedParent, SERVICE_PARENT_LABEL);
	const stagingRoot = await fs$1.mkdtemp(path.join(ownedParent.realPath, ".service-app.staging-"));
	const stagingRootIdentity = await readRealDirectoryIdentity(stagingRoot, "Computer Use service staging directory");
	const stagedPath = path.join(stagingRoot, SERVICE_APP_NAME);
	const backupPath = path.join(ownedParent.realPath, `.service-app.backup-${process.pid}-${Date.now()}`);
	let backupCreated = false;
	try {
		await runExec("/usr/bin/ditto", [
			"--noqtn",
			sourcePath,
			stagedPath
		], {
			logOutput: false,
			timeoutMs: COPY_TIMEOUT_MS
		});
		assertDirectoryIdentityStable(ownedParent, SERVICE_PARENT_LABEL);
		assertDirectoryIdentityStable(stagingRootIdentity, "Computer Use service staging directory");
		await assertNotSymlink(stagedPath, "Copied Computer Use service app");
		const stagedIdentity = await inspectServiceApp(stagedPath);
		if (!stagedIdentity || !identitiesMatch(stagedIdentity, sourceIdentity)) throw new Error(`Copied Computer Use service app at ${stagedPath} does not match its selected signed source.`);
		assertDirectoryIdentityStable(ownedParent, SERVICE_PARENT_LABEL);
		assertDirectoryIdentityStable(stagingRootIdentity, "Computer Use service staging directory");
		await assertNotSymlink(operationTargetPath, "Computer Use service target");
		if (await pathExists$1(operationTargetPath)) {
			assertDirectoryIdentityStable(ownedParent, SERVICE_PARENT_LABEL);
			params.assertCurrent?.();
			await fs$1.rename(operationTargetPath, backupPath);
			backupCreated = true;
		}
		assertDirectoryIdentityStable(ownedParent, SERVICE_PARENT_LABEL);
		params.assertCurrent?.();
		await fs$1.rename(stagedPath, operationTargetPath);
		await assertNotSymlink(operationTargetPath, "Installed Computer Use service app");
		const installedIdentity = await inspectServiceApp(operationTargetPath);
		if (!installedIdentity || !identitiesMatch(installedIdentity, sourceIdentity)) {
			assertDirectoryIdentityStable(ownedParent, SERVICE_PARENT_LABEL);
			await fs$1.rm(operationTargetPath, {
				recursive: true,
				force: true
			});
			throw new Error("Installed Computer Use service app failed post-install identity verification.");
		}
		if (backupCreated) {
			assertDirectoryIdentityStable(ownedParent, SERVICE_PARENT_LABEL);
			await assertNotSymlink(backupPath, "Computer Use service backup");
			await fs$1.rm(backupPath, {
				recursive: true,
				force: true
			});
			backupCreated = false;
		}
	} catch (error) {
		if (backupCreated && directoryIdentityIsStable(ownedParent) && !await pathExists$1(operationTargetPath)) {
			assertDirectoryIdentityStable(ownedParent, SERVICE_PARENT_LABEL);
			await fs$1.rename(backupPath, operationTargetPath);
		}
		throw error;
	} finally {
		if (directoryIdentityIsStable(ownedParent) && directoryIdentityIsStable(stagingRootIdentity)) await fs$1.rm(stagingRoot, {
			recursive: true,
			force: true
		});
	}
}
async function pathExists$1(filePath) {
	return await fs$1.lstat(filePath).then(() => true, () => false);
}
async function findUsableServiceApp(candidates, inspectServiceApp) {
	for (const candidate of candidates) {
		const identity = await inspectServiceApp(candidate);
		if (identity) return {
			path: candidate,
			identity
		};
	}
}
function identitiesMatch(left, right) {
	return left.bundleId === right.bundleId && left.version === right.version && left.build === right.build && left.cdHash === right.cdHash && left.teamId === right.teamId && left.clientBundleId === right.clientBundleId && left.clientCdHash === right.clientCdHash && left.clientTeamId === right.clientTeamId;
}
async function inspectTrustedServiceApp(appPath) {
	const clientAppPath = path.join(appPath, CLIENT_APP_RELATIVE_PATH);
	try {
		await fs$1.access(path.join(appPath, CLIENT_RELATIVE_PATH), constants.X_OK);
		await verifyTrustedBundle(appPath, SERVICE_BUNDLE_ID, true);
		await verifyTrustedBundle(clientAppPath, CLIENT_BUNDLE_ID, false);
		const [info, serviceSignature, clientSignature] = await Promise.all([
			readBundleInfo(appPath),
			readCodeSignature(appPath),
			readCodeSignature(clientAppPath)
		]);
		if (!info || serviceSignature.identifier !== SERVICE_BUNDLE_ID || serviceSignature.teamId !== OPENAI_TEAM_ID || clientSignature.identifier !== CLIENT_BUNDLE_ID || clientSignature.teamId !== OPENAI_TEAM_ID) return;
		return {
			bundleId: serviceSignature.identifier,
			version: info.version,
			build: info.build,
			cdHash: serviceSignature.cdHash,
			teamId: serviceSignature.teamId,
			clientBundleId: clientSignature.identifier,
			clientCdHash: clientSignature.cdHash,
			clientTeamId: clientSignature.teamId
		};
	} catch {
		return;
	}
}
async function verifyTrustedBundle(appPath, bundleId, deep) {
	const requirement = `anchor apple generic and certificate leaf[subject.OU] = "${OPENAI_TEAM_ID}" and identifier "${bundleId}"`;
	await runExec("/usr/bin/codesign", [
		"--verify",
		"--strict",
		...deep ? ["--deep"] : [],
		`-R=${requirement}`,
		appPath
	], {
		logOutput: false,
		timeoutMs: INSPECT_TIMEOUT_MS
	});
}
async function readBundleInfo(appPath) {
	const result = await runExec("/usr/bin/plutil", [
		"-convert",
		"json",
		"-o",
		"-",
		"--",
		path.join(appPath, "Contents", "Info.plist")
	], {
		logOutput: false,
		timeoutMs: INSPECT_TIMEOUT_MS
	});
	const parsed = JSON.parse(result.stdout);
	if (!isRecord(parsed)) return;
	const version = parsed.CFBundleShortVersionString;
	const build = parsed.CFBundleVersion;
	return typeof version === "string" && version && typeof build === "string" && build ? {
		version,
		build
	} : void 0;
}
async function readCodeSignature(appPath) {
	const result = await runExec("/usr/bin/codesign", [
		"-d",
		"--verbose=4",
		appPath
	], {
		logOutput: false,
		timeoutMs: INSPECT_TIMEOUT_MS
	});
	const output = `${result.stdout}\n${result.stderr}`;
	const identifier = readCodeSignField(output, "Identifier");
	const teamId = readCodeSignField(output, "TeamIdentifier");
	const cdHash = readCodeSignField(output, "CDHash").toLowerCase();
	if (!identifier || !teamId || !/^[a-f0-9]+$/.test(cdHash)) throw new Error(`Could not inspect the signed identity at ${appPath}.`);
	return {
		identifier,
		teamId,
		cdHash
	};
}
function readCodeSignField(output, field) {
	const prefix = `${field}=`;
	return output.split(/\r?\n/u).find((candidate) => candidate.startsWith(prefix))?.slice(prefix.length).trim() ?? "";
}
// extensions/codex/src/app-server/computer-use-artifact-candidate.ts
async function resolveCompleteComputerUseArtifactCandidate(params) {
	for (const candidate of params.candidates) {
		if (params.needsBundledMarketplace && !await resolveCodexManagedBundledMarketplaceSource({ candidates: [candidate] })) continue;
		if (await resolveCodexComputerUseServiceAppSourcePath({ sourceAppCandidates: candidate.computerUseServiceAppPaths })) return candidate;
	}
}
// extensions/codex/src/app-server/computer-use-artifacts.ts
const MAX_COMPUTER_USE_ARTIFACT_OWNERS = 128;
const activeComputerUseArtifactReconciliations = /* @__PURE__ */ new Map();
async function reconcileCodexComputerUseStartArtifacts(params) {
	if (params.startOptions.transport !== "stdio") return;
	const codexHome = resolveCodexAppServerLocalHomeDir(params.startOptions, params.agentDir);
	const key = path.resolve(codexHome);
	let owner = activeComputerUseArtifactReconciliations.get(key);
	if (!owner) owner = {
		active: 0,
		tail: Promise.resolve()
	};
	else activeComputerUseArtifactReconciliations.delete(key);
	activeComputerUseArtifactReconciliations.set(key, owner);
	owner.active += 1;
	const assertCurrent = () => params.assertCurrent?.();
	const operation = owner.tail.then(async () => {
		assertCurrent();
		const appliedCacheBinding = await reconcileCodexComputerUseStartArtifactsOnce({
			...params,
			codexHome,
			assertCurrent,
			previousCacheBinding: owner.appliedCacheBinding
		});
		assertCurrent();
		owner.appliedCacheBinding = appliedCacheBinding;
	});
	owner.tail = operation.catch(() => void 0);
	try {
		await operation;
	} finally {
		owner.active -= 1;
		pruneComputerUseArtifactOwners();
	}
}
async function reconcileCodexComputerUseStartArtifactsOnce(params) {
	const codexHome = params.codexHome;
	const computerUseConfig = resolveCodexComputerUseConfig({ pluginConfig: params.pluginConfig });
	const ownsIsolatedCodexHome = params.ownsIsolatedCodexHome ?? (params.startOptions.homeScope !== "user" && !params.startOptions.env?.CODEX_HOME?.trim());
	const shouldProvisionComputerUse = computerUseConfig.enabled && computerUseConfig.autoInstall && ownsIsolatedCodexHome;
	const provisioningAgentDir = shouldProvisionComputerUse ? params.agentDir : void 0;
	if (shouldProvisionComputerUse && !provisioningAgentDir) throw new Error("Managed Codex Computer Use requires an OpenClaw agent directory");
	if (provisioningAgentDir) await ensureOwnedCodexHome(codexHome, provisioningAgentDir);
	else await fs$1.mkdir(codexHome, { recursive: true });
	const desktopCandidates = resolveMacOSDesktopCodexAppPathCandidates();
	const exactDesktopCandidate = desktopCandidates.find((candidate) => path.resolve(candidate.appServerCommandPath) === path.resolve(params.startOptions.command));
	const usesManagedBundledMarketplace = !computerUseConfig.marketplaceSource && !computerUseConfig.marketplacePath && !computerUseConfig.marketplaceName;
	const needsBundledMarketplace = usesManagedBundledMarketplace || computerUseConfig.pluginCacheMode === "shared" && !computerUseConfig.marketplaceName && !computerUseConfig.marketplacePath;
	const artifactCandidate = shouldProvisionComputerUse ? await resolveCompleteComputerUseArtifactCandidate({
		candidates: exactDesktopCandidate ? [exactDesktopCandidate] : desktopCandidates,
		needsBundledMarketplace
	}) : exactDesktopCandidate;
	params.assertCurrent();
	let marketplacePath;
	if (provisioningAgentDir) {
		if (desktopCandidates.length > 0 && !artifactCandidate) throw new CodexComputerUseCandidateArtifactsUnavailableError();
		try {
			marketplacePath = usesManagedBundledMarketplace ? await ensureCodexManagedBundledMarketplace({
				codexHome,
				ownershipRoot: provisioningAgentDir,
				computerUsePluginName: computerUseConfig.pluginName,
				computerUseMcpServerName: computerUseConfig.mcpServerName,
				desktopFingerprint: params.desktopGeneration?.fingerprint,
				forceRefresh: params.forceCacheRefresh,
				...artifactCandidate ? {
					appServerCommand: artifactCandidate.appServerCommandPath,
					candidates: [artifactCandidate],
					ownershipCandidates: desktopCandidates
				} : {},
				assertCurrent: params.assertCurrent
			}) : void 0;
			params.assertCurrent();
			if (usesManagedBundledMarketplace && desktopCandidates.length > 0 && !marketplacePath) throw new CodexComputerUseCandidateArtifactsUnavailableError();
			const service = await ensureCodexComputerUseServiceApp({
				codexHome,
				ownershipRoot: params.agentDir,
				...artifactCandidate ? {
					appServerCommand: artifactCandidate.appServerCommandPath,
					sourceAppCandidates: artifactCandidate.computerUseServiceAppPaths
				} : {},
				assertCurrent: params.assertCurrent
			});
			params.assertCurrent();
			if (desktopCandidates.length > 0 && service === "source_missing") throw new CodexComputerUseCandidateArtifactsUnavailableError();
		} catch (error) {
			params.assertCurrent();
			if (error instanceof CodexComputerUseCandidateArtifactsUnavailableError) throw error;
			throw new AgentHarnessPreflightError("Codex Computer Use client provisioning failed.", {
				cause: error,
				scope: "harness"
			});
		}
	}
	params.assertCurrent();
	return await reconcileManagedCodexComputerUseCache({
		codexHome,
		config: computerUseConfig,
		ownershipRoot: ownsIsolatedCodexHome ? params.agentDir : void 0,
		managedMarketplacePath: marketplacePath,
		bundledMarketplacePath: artifactCandidate?.bundledMarketplacePath,
		epoch: params.desktopGeneration?.epoch,
		assertCurrent: params.assertCurrent,
		forceRefresh: params.forceCacheRefresh,
		previousCacheBinding: params.previousCacheBinding
	});
}
function pruneComputerUseArtifactOwners() {
	while (activeComputerUseArtifactReconciliations.size > MAX_COMPUTER_USE_ARTIFACT_OWNERS) {
		const inactive = [...activeComputerUseArtifactReconciliations].find(([, owner]) => owner.active === 0);
		if (!inactive) return;
		activeComputerUseArtifactReconciliations.delete(inactive[0]);
	}
}
var CodexComputerUseCandidateArtifactsUnavailableError = class extends Error {
	constructor() {
		super("The selected Codex desktop app does not contain complete Computer Use artifacts.");
		this.code = "CODEX_COMPUTER_USE_CANDIDATE_ARTIFACTS_UNAVAILABLE";
		this.name = "CodexComputerUseCandidateArtifactsUnavailableError";
	}
};
// extensions/codex/src/app-server/inference-environment.ts
function supportsInferenceEnvironment(native) {
	if (native.CODEX_CA_CERTIFICATE?.trim() || native.SSL_CERT_FILE?.trim()) return false;
	const names = [
		"HTTP_PROXY",
		"HTTPS_PROXY",
		"ALL_PROXY",
		"NO_PROXY"
	];
	for (const upper of names) {
		const lower = upper.toLowerCase();
		if (native[upper] !== process.env[upper] || native[lower] !== process.env[lower] || native[upper] !== void 0 && native[lower] !== void 0 && native[upper] !== native[lower]) return false;
	}
	const value = (name) => native[name] ?? native[name.toLowerCase()];
	const [http, https, all] = names.slice(0, 3).map((name) => value(name)?.trim() || void 0);
	if (!http && !https && !all) return true;
	const noProxy = native.NO_PROXY ?? native.no_proxy ?? "";
	if (noProxy === "*") return true;
	if (native.REQUEST_METHOD !== void 0 || names.slice(0, 3).some((name) => {
		const raw = value(name);
		return raw !== void 0 && raw !== raw.trim();
	})) return false;
	if ((https ?? all) !== (https ?? http ?? all)) return false;
	const bypasses = noProxy.split(",").map((entry) => entry.trim()).filter(Boolean);
	if (bypasses.some((entry) => ![
		"127.0.0.1",
		"localhost",
		"localhost.",
		"::1",
		"[::1]",
		"127.0.0.0/8"
	].includes(entry))) return false;
	if ((http || all) && !bypasses.includes("127.0.0.1")) return false;
	return /^https?:\/\//.test(https ?? all ?? "");
}
// extensions/codex/src/app-server/inference-routing.ts
var inference_routing_exports = /* @__PURE__ */ __exportAll({
	assertCodexInferenceRouteConfig: () => assertCodexInferenceRouteConfig,
	bindCodexInferenceThread: () => bindCodexInferenceThread,
	getCodexInferenceThread: () => getCodexInferenceThread,
	getCodexInferenceThreadQualification: () => getCodexInferenceThreadQualification,
	ownCodexInferenceClient: () => ownCodexInferenceClient,
	prepareCodexInferenceThreadConfig: () => prepareCodexInferenceThreadConfig
});
const loadSsrfRuntime = createLazyRuntimeModule(() => import("openclaw/plugin-sdk/ssrf-runtime"));
const loadInferenceProxy = createLazyRuntimeModule(() => import("./inference-proxy-C3PSzVLu.mjs"));
const loadNativeSubagentMonitor = createLazyRuntimeModule(() => import("./native-subagent-monitor-Dpr5TgOI.mjs").then((n) => n.n));
const loadInferenceDispatch = createLazyRuntimeModule(() => import("./inference-dispatch-DogBNyeR.mjs"));
const owners = defineCodexBuildState("openclaw.codexAppServerInferenceOwners", () => /* @__PURE__ */ new WeakMap())();
const MAX_ROUTES = 8;
const MAX_THREADS = 256;
function ownCodexInferenceClient(client, startOptions = {}, oauth) {
	if (owners.has(client)) return;
	if (!supportsInferenceEnvironment(resolveCodexAppServerSpawnEnv(startOptions))) {
		if (oauth) throw new Error("ChatGPT subscription sharing requires the managed public Responses inference route with a compatible proxy and trust configuration.");
		return;
	}
	const owner = {
		assertCurrent: () => {
			if (owner.closed || owners.get(client) !== owner) throw new Error("Codex inference route ownership changed; reconnect before retrying");
		},
		isMemoryConfigured: () => owner.memoryConfigured,
		closed: false,
		memoryConfigured: false,
		routes: /* @__PURE__ */ new Map(),
		threads: /* @__PURE__ */ new Map(),
		handles: /* @__PURE__ */ new Map(),
		oauth
	};
	owners.set(client, owner);
	const close = () => {
		owner.closed = true;
		owner.threads.clear();
		owner.handles.clear();
		for (const pending of owner.routes.values()) pending.then((route) => route.close(), () => {});
		owner.routes.clear();
	};
	client.addCloseHandler(close);
	client.addNotificationHandler((notification) => {
		if ((notification.method === "thread/closed" || notification.method === "thread/archived" || notification.method === "thread/deleted") && isJsonObject(notification.params) && typeof notification.params.threadId === "string") forgetCodexInferenceThread(client, notification.params.threadId);
		if (notification.method !== "account/updated" || !owner.authRoute) return;
		const mode = isJsonObject(notification.params) ? notification.params.authMode : void 0;
		if ((mode === "apiKey" ? "apiKey" : mode === "chatgpt" || mode === "chatgptAuthTokens" ? "chatgpt" : void 0) !== owner.authRoute) close();
	});
}
async function prepareCodexInferenceRoute(params) {
	const client = params.client;
	const owner = owners.get(client);
	if (!owner) return;
	const assertClient = owner.assertCurrent;
	const assertCurrent = () => {
		assertClient();
		params.signal?.throwIfAborted();
		params.assertCurrent();
	};
	assertCurrent();
	const snapshot = params.effectiveConfig ?? await readCodexEffectiveConfig(params.client, params.cwd, {
		signal: params.signal,
		assertCurrent: params.assertCurrent,
		...params.authority ? { withCurrent: params.authority.withCurrent } : {}
	});
	assertCurrent();
	const feature = (name) => params.config?.[`features.${name}`] ?? (isJsonObject(params.config?.features) ? params.config.features[name] : void 0) ?? (isJsonObject(snapshot.config.features) ? snapshot.config.features[name] : void 0);
	const unsupported = () => {
		if (owner.oauth) throw new Error("ChatGPT subscription sharing requires the managed public Responses inference route.");
	};
	const selectedProvider = params.modelProvider ?? params.config?.model_provider ?? snapshot.config.model_provider ?? "openai";
	if (owner.oauth && (snapshot.config.model_provider != null && snapshot.config.model_provider !== "openai" || selectedProvider !== "openai" && selectedProvider !== "openclaw_token_sharing")) return unsupported();
	const provider = owner.oauth ? CODEX_RESPONSES_OAUTH_PROVIDER : selectedProvider;
	if (typeof provider !== "string" || !provider.trim()) return unsupported();
	const customProvider = !owner.oauth && provider !== "openai";
	const providerField = (field) => readProviderField(params.config, provider, field) ?? readProviderField(snapshot.config, provider, field);
	const nativeProviderName = owner.oauth ? "OpenClaw subscription sharing" : customProvider ? providerField("name") : "OpenAI";
	const kind = providerKind(nativeProviderName);
	const wireApi = customProvider ? providerField("wire_api") : "responses";
	if (!kind || customProvider && ([
		"amazon-bedrock",
		"amazon-bedrock-runtime",
		"ollama",
		"lmstudio"
	].includes(provider) || hasProviderAws(params.config, provider) || hasProviderAws(snapshot.config, provider) || wireApi != null && wireApi !== "responses")) return unsupported();
	if (feature("respect_system_proxy") === true) return unsupported();
	const configured = customProvider ? providerField("base_url") : params.config?.openai_base_url ?? snapshot.config.openai_base_url;
	if (configured != null && typeof configured !== "string") throw new Error("Codex inference upstream configuration is invalid");
	if (typeof configured === "string" && (!configured.trim() || configured.includes("?") || configured.includes("#"))) return unsupported();
	if (configured) {
		let target;
		try {
			target = new URL(configured);
		} catch {
			return unsupported();
		}
		if (target.protocol !== "https:" || target.username || target.password || target.hash || target.search || owner.oauth && target.href.replace(/\/$/, "") !== "https://api.openai.com/v1") return unsupported();
	}
	if (customProvider && !configured) return unsupported();
	const configKey = customProvider ? `model_providers.${provider}.base_url` : "openai_base_url";
	if (Object.entries(snapshot.origins ?? {}).filter(([key]) => customProvider ? key === "model_providers" || key === `model_providers.${provider}` || key === configKey : key === configKey).some(([, origin]) => !origin || !CODEX_SESSION_OVERRIDABLE_LAYER_TYPES.has(origin.name.type))) return unsupported();
	const account = customProvider ? void 0 : await params.client.request("account/read", { refreshToken: false }, {
		signal: params.signal,
		assertCurrent,
		withCurrent: params.authority?.withCurrent
	});
	assertCurrent();
	const type = account?.account?.type;
	if (owner.oauth && type !== "apiKey") return unsupported();
	if (!customProvider && type !== "apiKey" && type !== "chatgpt") return unsupported();
	const target = new URL(configured || (type === "apiKey" ? "https://api.openai.com/v1" : "https://chatgpt.com/backend-api/codex"));
	const { isBlockedHostnameOrIp } = await loadSsrfRuntime();
	assertCurrent();
	if (isBlockedHostnameOrIp(target.hostname)) return unsupported();
	const nativeBaseUrl = typeof configured === "string" ? configured.toLowerCase() : target.href;
	const preserveAzureUrlFeatures = typeof nativeProviderName === "string" && nativeProviderName.toLowerCase() === "azure" || [
		"openai.azure.",
		"cognitiveservices.azure.",
		"aoai.azure.",
		"azure-api.",
		"azurefd.",
		"windows.net/openai"
	].some((marker) => nativeBaseUrl.includes(marker));
	const preserveCodexBackendRoutes = nativeProviderName === "OpenAI" && (configured == null || configured.replace(/\/+$/, "").endsWith("/backend-api/codex"));
	const memoryFeature = feature("memories");
	const modelPolicyEnforced = params.modelPolicyEnforced !== false;
	const key = JSON.stringify([
		provider,
		target.toString(),
		kind,
		preserveAzureUrlFeatures,
		preserveCodexBackendRoutes,
		modelPolicyEnforced,
		params.boundedModel
	]);
	const prepareRoute = () => {
		assertCurrent();
		if (!customProvider && owner.authRoute && owner.authRoute !== type) throw new Error("Codex native account route changed; reconnect before retrying");
		if (type === "apiKey" || type === "chatgpt") owner.authRoute = type;
		owner.memoryConfigured ||= memoryFeature === true;
		let pending = owner.routes.get(key);
		if (!pending) {
			if (owner.routes.size >= MAX_ROUTES) {
				if (params.optionalProjection) return unsupported();
				throw new Error("Codex inference route limit reached; start a fresh managed native connection before retrying.");
			}
			pending = Promise.all([
				loadInferenceProxy(),
				loadNativeSubagentMonitor(),
				loadInferenceDispatch()
			]).then(([{ createCodexInferenceProxy }, native, { createCodexInferenceModelBinding, createCodexBoundedInferenceModelBinding }]) => {
				assertClient();
				return createCodexInferenceProxy({
					upstream: target,
					configurationIdentity: key,
					assertCurrent: assertClient,
					oauth: owner.oauth,
					preserveAzureUrlFeatures,
					preserveCodexBackendRoutes,
					bindModelExecution: params.boundedModel ? createCodexBoundedInferenceModelBinding({
						model: params.boundedModel,
						assertCurrent: assertClient
					}) : createCodexInferenceModelBinding({
						client,
						provider,
						modelPolicyEnforced,
						assertCurrent: assertClient,
						memoryConfigured: owner.isMemoryConfigured,
						captureModelSource: native.codexNativeSubagentMonitorRuntime.captureModelSource,
						resolveModelThreadId: native.codexNativeSubagentMonitorRuntime.resolveModelThreadId
					})
				});
			});
			owner.routes.set(key, pending);
		}
		return { pending };
	};
	const prepared = params.authority ? await params.authority.withCurrent(prepareRoute) : prepareRoute();
	if (!prepared) return;
	const route = await prepared.pending;
	const publish = () => {
		assertCurrent();
		route.assertCurrent();
		params.client.protectPrivateTransportSecret(new URL(route.baseUrl).pathname.split("/")[1] ?? "");
		owner.handles.set(route, {
			provider,
			kind,
			modelPolicyEnforced
		});
		return route;
	};
	return params.authority ? await params.authority.withCurrent(publish) : publish();
}
async function prepareCodexInferenceThreadConfig(params) {
	const { binding } = params;
	const owner = owners.get(params.client);
	if (!owner) return;
	if (owner.closed) throw new Error("Codex inference route ownership changed; reconnect before retrying");
	const preserved = binding?.connectionScope === "supervision" || binding?.preserveNativeModel === true;
	let retained = preserved && binding?.clientId === params.clientId ? owner.threads.get(binding.threadId) : void 0;
	if (preserved) {
		if (owner.oauth) throw new Error("ChatGPT subscription sharing cannot attach to a native Codex thread.");
		if (!retained) return;
		retained.route.assertCurrent();
		if (owner.handles.get(retained.route)?.modelPolicyEnforced !== (params.modelPolicyEnforced !== false)) retained = void 0;
		else if (!params.operatorBacked) return {
			route: retained.route,
			providers: retained.providers,
			config: projectProviderRoutes(params.config, retained.providers)
		};
	}
	params.signal?.throwIfAborted();
	params.assertCurrent();
	const effectiveConfig = params.effectiveConfig ?? await readCodexEffectiveConfig(params.client, params.cwd, {
		signal: params.signal,
		assertCurrent: params.assertCurrent,
		...params.authority ? { withCurrent: params.authority.withCurrent } : {}
	});
	params.signal?.throwIfAborted();
	params.assertCurrent();
	const route = retained?.route ?? await prepareCodexInferenceRoute({
		...params,
		effectiveConfig
	});
	if (!route) return;
	const provider = owner.handles.get(route)?.provider;
	if (!provider) throw new Error("Codex inference provider ownership changed");
	if (owner.oauth) return {
		route,
		config: {
			...params.config,
			model_provider: CODEX_RESPONSES_OAUTH_PROVIDER,
			model_providers: { [CODEX_RESPONSES_OAUTH_PROVIDER]: responsesOAuthProvider(route) }
		}
	};
	const baseUrl = withCacheRoute(route.baseUrl, params.cacheKey);
	if (!params.operatorBacked) return {
		route,
		config: withProviderBaseUrl(params.config, provider, baseUrl)
	};
	const providers = new Map(retained?.providers ?? [[provider, route]]);
	for (const candidate of configuredProviders(effectiveConfig.config, params.config)) {
		if (providers.has(candidate)) continue;
		const sibling = await prepareCodexInferenceRoute({
			...params,
			effectiveConfig,
			modelProvider: candidate,
			optionalProjection: true
		});
		if (sibling) providers.set(candidate, sibling);
	}
	return {
		route,
		config: withProviderBaseUrl(projectProviderRoutes(params.config, providers), provider, baseUrl),
		providers
	};
}
function responsesOAuthProvider(route) {
	return {
		name: "OpenClaw subscription sharing",
		base_url: route.baseUrl,
		wire_api: "responses",
		requires_openai_auth: true,
		supports_websockets: false
	};
}
function assertCodexInferenceRouteConfig(client, route, config, modelProvider, providers) {
	if (!route) return;
	const owner = owners.get(client);
	const provider = (owner?.handles.get(route))?.provider;
	const selectedProvider = modelProvider ?? config?.model_provider ?? provider;
	const systemProxy = config?.["features.respect_system_proxy"] ?? (isJsonObject(config?.features) ? config.features.respect_system_proxy : void 0);
	if (!owner || owner.closed || !provider || selectedProvider !== provider || systemProxy === true || !isRouteBaseUrl(readProviderBaseUrl(config, provider), route.baseUrl)) throw new Error("Codex parent-local inference route was overridden; no turn was sent");
	if (owner.oauth && (config?.model_provider !== "openclaw_token_sharing" || !isJsonObject(config?.model_providers) || !isDeepStrictEqual(config.model_providers["openclaw_token_sharing"], responsesOAuthProvider(route)) || Object.keys(config).some((key) => key.startsWith(`model_providers.openclaw_token_sharing`)))) throw new Error("Codex parent-local inference route was overridden; no turn was sent");
	route.assertCurrent();
	for (const [candidate, sibling] of providers ?? [[provider, route]]) {
		const siblingDefinition = owner.handles.get(sibling);
		const name = readProviderField(config, candidate, "name");
		const wireApi = readProviderField(config, candidate, "wire_api");
		if (siblingDefinition?.provider !== candidate || !isRouteBaseUrl(readProviderBaseUrl(config, candidate), sibling.baseUrl) || candidate !== "openai" && (name !== void 0 && providerKind(name) !== siblingDefinition.kind || wireApi !== void 0 && wireApi !== "responses" || hasProviderAws(config, candidate))) throw new Error("Codex native provider inference route was overridden; no turn was sent");
		sibling.assertCurrent();
	}
}
function bindCodexInferenceThread(client, threadId, route, providers) {
	const owner = owners.get(client);
	if (!owner && !route) return;
	if (!owner || owner.closed) throw new Error("Codex inference client is closed");
	if (!route) {
		forgetCodexInferenceThread(client, threadId);
		return;
	}
	route.assertCurrent();
	const provider = owner.handles.get(route)?.provider;
	if (!provider) throw new Error("Codex inference provider ownership changed");
	if (!owner.threads.has(threadId) && owner.threads.size >= MAX_THREADS) throw new Error("Codex inference thread limit reached; reconnect before retrying");
	const projected = new Map(providers ?? [[provider, route]]);
	if (projected.get(provider) !== route) throw new Error("Codex inference provider ownership changed");
	const assertCurrent = () => {
		if (owner.closed || owners.get(client) !== owner) throw new Error("Codex inference client is closed");
		for (const [candidate, routed] of projected) {
			if (owner.handles.get(routed)?.provider !== candidate) throw new Error("Codex inference provider ownership changed");
			routed.assertCurrent();
		}
	};
	assertCurrent();
	const qualification = owner.handles.get(route)?.modelPolicyEnforced ? Object.freeze({
		assertCurrent,
		hasProvider: (candidate) => {
			assertCurrent();
			const projectedRoute = projected.get(candidate);
			return projectedRoute !== void 0 && owner.handles.get(projectedRoute)?.modelPolicyEnforced === true;
		}
	}) : void 0;
	const previous = owner.threads.get(threadId)?.route;
	if (previous && previous !== route) previous.context.forget(threadId);
	owner.threads.set(threadId, {
		route,
		providers: projected,
		qualification
	});
}
function forgetCodexInferenceThread(client, threadId) {
	const owner = owners.get(client);
	owner?.threads.get(threadId)?.route.context.forget(threadId);
	owner?.threads.delete(threadId);
}
function getCodexInferenceThread(client, threadId) {
	const owner = owners.get(client);
	if (owner?.closed) throw new Error("Codex inference client is closed");
	return owner?.threads.get(threadId)?.route;
}
function getCodexInferenceThreadQualification(client, threadId) {
	const owner = owners.get(client);
	if (owner?.closed) throw new Error("Codex inference client is closed");
	return owner?.threads.get(threadId)?.qualification;
}
// extensions/codex/src/app-server/managed-fallback.ts
function isCodexComputerUseCandidateArtifactsUnavailableError(error) {
	return error !== null && typeof error === "object" && "code" in error && error.code === "CODEX_COMPUTER_USE_CANDIDATE_ARTIFACTS_UNAVAILABLE";
}
function resolveManagedFallbackStartOptions(startOptions) {
	const commands = [startOptions.command, ...startOptions.managedFallbackCommandPaths ?? []];
	const candidates = [];
	for (const [index, command] of commands.entries()) {
		const managedFallbackCommandPaths = commands.slice(index + 1);
		const candidate = {
			...startOptions,
			command
		};
		if (managedFallbackCommandPaths.length === 0) delete candidate.managedFallbackCommandPaths;
		else candidate.managedFallbackCommandPaths = managedFallbackCommandPaths;
		candidates.push(candidate);
	}
	return candidates;
}
// extensions/codex/src/app-server/native-hook-relay-state.ts
const pending = /* @__PURE__ */ new Set();
const closing = /* @__PURE__ */ new Set();
const nativeHookRelayUnregisterQueue = {
	schedule(relay, delayMs) {
		if (relay.childRouteSignal.aborted) {
			nativeHookRelayUnregisterQueue.track(relay.drain());
			return;
		}
		const cancel = () => {
			pending.delete(entry);
			clearTimeout(timeout);
			listener[Symbol.dispose]();
		};
		const unregister = () => {
			cancel();
			relay.unregister();
			nativeHookRelayUnregisterQueue.track(relay.drain());
		};
		const entry = {
			cancel,
			unregister
		};
		const timeout = setTimeout(unregister, delayMs);
		const listener = addAbortListener(relay.childRouteSignal, () => {
			cancel();
			nativeHookRelayUnregisterQueue.track(relay.drain());
		});
		pending.add(entry);
		timeout.unref();
	},
	track(operation) {
		closing.add(operation);
		operation.then(() => closing.delete(operation), () => closing.delete(operation));
	},
	async flush() {
		for (const entry of pending) entry.unregister();
		await nativeHookRelayUnregisterQueue.clear();
	},
	async clear() {
		for (const entry of pending) entry.cancel();
		while (closing.size > 0) await Promise.allSettled(closing);
	}
};
// extensions/codex/src/app-server/shared-client-key.ts
function createSharedCodexAppServerClientKeyResolver(params) {
	const { preparedAuth, authRequirement, authProfileId, desktopGeneration } = params;
	const authIdentityCacheKey = preparedAuth?.kind === "api-key" ? resolveCodexAppServerPreparedApiKeyCacheKey(preparedAuth.apiKey) : preparedAuth?.snapshot.secretFreeCacheKey ?? ((authRequirement === "api-key" || authRequirement === "environment-api-key") && !authProfileId ? resolveCodexAppServerFallbackApiKeyCacheKey({
		startOptions: params.startOptions,
		allowNativeAuthFile: authRequirement === "api-key"
	}) : void 0);
	const expectedRuntimeArtifactKey = params.expectedRuntimeArtifact ? createHash("sha256").update(params.expectedRuntimeArtifact.id).update("\0").update(params.expectedRuntimeArtifact.fingerprint).digest("hex") : "mint";
	return (startOptions) => {
		const baseKey = `${codexAppServerStartOptionsKey(startOptions, {
			authProfileId,
			authBindingFingerprint: params.authBindingFingerprint,
			agentDir: params.usesNativeAuth ? void 0 : params.agentDir,
			fallbackApiKeyCacheKey: authIdentityCacheKey
		})}\0auth-requirement:${authRequirement ?? "native"}${desktopGeneration ? `\0desktop-generation:${desktopGeneration.epoch}` : ""}`;
		return params.runtimeArtifactMode ? `${baseKey}\0runtime-artifact:capture-v1:${expectedRuntimeArtifactKey}` : baseKey;
	};
}
// extensions/codex/src/app-server/shared-client-start-policy.ts
async function prepareClientStartOptions(params) {
	const startOptions = await bridgeCodexAppServerStartOptions(params);
	return startOptions.transport === "stdio" && !isCodexAppServerProxyLaunch(startOptions.args) ? withCodexAppServerGitConfig(startOptions, AGENT_GIT_CONFIG_PARAMETERS) : startOptions;
}
const loadRuntimeArtifact = createLazyRuntimeModule(() => import("./runtime-artifact-BUXLfyjv.mjs"));
function shouldTrackDesktopGeneration(startOptions, pluginConfig) {
	if (startOptions.transport !== "stdio") return false;
	if (resolveCodexComputerUseConfig({ pluginConfig }).enabled && (startOptions.commandSource === "managed" || startOptions.commandSource === "resolved-managed")) return true;
	return startOptions.commandSource === "managed" && (startOptions.managedCommandOrder ?? "package-first") === "desktop-first";
}
// extensions/codex/src/app-server/spawn-identity.ts
function resolveCodexAppServerSpawnIdentity(startOptions, resolvedNativeCommand) {
	const nativeCommand = resolvedNativeCommand ?? (startOptions.commandSource === "resolved-managed" ? resolveManagedCodexNativeCommand(startOptions.command) : void 0);
	return {
		command: startOptions.command,
		argsFingerprint: createHash("sha256").update(JSON.stringify(startOptions.args)).digest("hex"),
		...startOptions.commandSource ? { commandSource: startOptions.commandSource } : {},
		...startOptions.managedCommandOrder ? { managedCommandOrder: startOptions.managedCommandOrder } : {},
		...nativeCommand ? { nativeCommand } : {}
	};
}
// extensions/codex/src/app-server/thread-lifecycle-errors.ts
var CodexThreadStartRequestError = class extends Error {
	constructor(cause) {
		super(`thread/start: ${formatErrorMessage$1(cause)}`, { cause });
		this.name = "CodexThreadStartRequestError";
	}
};
var CodexThreadClientReplacementError = class extends AgentHarnessPreflightError$1 {
	constructor() {
		super("Codex did not confirm unloading its previous configuration after a settled failure; a fresh client is required.");
		this.name = "CodexThreadClientReplacementError";
	}
};
var CodexThreadBindingConflictError = class extends Error {
	constructor(threadId, operation) {
		super(`Codex thread binding changed while ${operation}: ${threadId}`);
		this.name = "CodexThreadBindingConflictError";
	}
};
var CodexThreadBackgroundCommandError = class extends AgentHarnessPreflightError$1 {
	constructor(message) {
		super(message, {
			userMessage: "Your message did not run because a background command is still running. Wait for it to finish, or send /stop, then resend your message. /stop stops the session work you can control, including background services and child tasks.",
			summaryAsTitle: true
		});
	}
};
var CodexThreadArchivedError = class extends AgentHarnessPreflightError$1 {
	constructor(threadId, cause) {
		super(`Codex thread is archived: ${threadId}`, {
			cause,
			userMessage: `This chat's Codex thread is archived, so your message did not run. To restore it, run codex unarchive ${threadId} in the Codex home this chat uses, then resend your message. Steps: https://docs.openclaw.ai/plugins/codex-harness#restore-an-archived-thread`,
			summaryAsTitle: true
		});
		this.name = "CodexThreadArchivedError";
	}
};
const NATIVE_THREAD_BUSY_CODE = "NATIVE_THREAD_BUSY";
var CodexThreadBusyError = class extends AgentHarnessPreflightError$1 {
	constructor(..._args) {
		super(..._args);
		this.code = NATIVE_THREAD_BUSY_CODE;
	}
};
var CodexAdoptedThreadActiveError = class extends AgentHarnessPreflightError$1 {
	constructor(message, options) {
		super(message ?? "Codex session became active in another runner; wait for it to finish before continuing", options);
		this.name = "CodexAdoptedThreadActiveError";
		this.code = message === void 0 ? NATIVE_THREAD_BUSY_CODE : void 0;
	}
};
// extensions/codex/src/app-server/shared-client.ts
var shared_client_exports = /* @__PURE__ */ __exportAll({
	captureCodexAppServerClientLifetime: () => captureCodexAppServerClientLifetime,
	captureSharedClientRegistration: () => captureSharedClientRegistration,
	captureSharedCodexAppServerCatalogLifetime: () => captureSharedCodexAppServerCatalogLifetime,
	clearSharedCodexAppServerClientAndWait: () => clearSharedCodexAppServerClientAndWait,
	clearSharedCodexAppServerClientIfCurrentAndUnclaimed: () => clearSharedCodexAppServerClientIfCurrentAndUnclaimed,
	clearSharedCodexAppServerClientIfCurrentAndWait: () => clearSharedCodexAppServerClientIfCurrentAndWait,
	createIsolatedCodexAppServerClient: () => createIsolatedCodexAppServerClient,
	getLeasedSharedCodexAppServerClient: () => getLeasedSharedCodexAppServerClient,
	getSharedCodexAppServerClient: () => getSharedCodexAppServerClient,
	prepareCodexAppServerClient: () => prepareCodexAppServerClient,
	readCodexAppServerClientDesktopGeneration: () => readCodexAppServerClientDesktopGeneration,
	readCodexAppServerClientDesktopGenerationFingerprint: () => readCodexAppServerClientDesktopGenerationFingerprint,
	readCodexAppServerClientHome: () => readCodexAppServerClientHome,
	readCodexAppServerClientProcessIdentity: () => readCodexAppServerClientProcessIdentity,
	releaseCodexAppServerClientLease: () => releaseCodexAppServerClientLease,
	releaseCodexProbeClient: () => releaseCodexProbeClient,
	releaseLeasedSharedCodexAppServerClient: () => releaseLeasedSharedCodexAppServerClient,
	retainSharedCodexAppServerClientByInstanceId: () => retainSharedCodexAppServerClientByInstanceId,
	retainSharedCodexAppServerClientIfCurrent: () => retainSharedCodexAppServerClientIfCurrent,
	retireSharedCodexAppServerClientIfCurrent: () => retireSharedCodexAppServerClientIfCurrent,
	withCodexAppServerClientRequestScope: () => withCodexAppServerClientRequestScope
});
async function prepareCodexAppServerClient(options) {
	const lifetime = getSharedCodexAppServerClientState().startup;
	const abandonSignal = options?.abandonSignal ? AbortSignal.any([lifetime.controller.signal, options.abandonSignal]) : lifetime.controller.signal;
	const assertCurrent = () => {
		if (abandonSignal.aborted) throw new CodexAppServerStartupError("aborted", "codex app-server initialize aborted");
	};
	assertCurrent();
	const startedAt = performance.now();
	return {
		context: await withCodexAppServerAcquireDeadline(options?.timeoutMs ?? 0, ownCodexStartup(lifetime, resolveCodexAppServerClientStartContext(options, startedAt)), abandonSignal),
		lifetime,
		abandonSignal,
		startedAt,
		assertCurrent
	};
}
function readCodexAppServerClientProcessIdentity(client) {
	const metadata = getSharedCodexAppServerClientState().startMetadata.get(client);
	if (!metadata) return;
	const runtimeIdentity = client.getRuntimeIdentity();
	return {
		clientId: client.getInstanceId(),
		...resolveCodexAppServerSpawnIdentity(metadata.startOptions, metadata.nativeCommand),
		...runtimeIdentity?.serverVersion ? { serverVersion: runtimeIdentity.serverVersion } : {},
		...runtimeIdentity?.userAgent ? { userAgent: runtimeIdentity.userAgent } : {}
	};
}
function readCodexAppServerClientDesktopGenerationFingerprint(client) {
	return readCodexAppServerClientDesktopGeneration(client)?.fingerprint;
}
function readCodexAppServerClientDesktopGeneration(client) {
	return getSharedCodexAppServerClientState().startMetadata.get(client)?.desktopGeneration;
}
function readCodexAppServerClientHome(client) {
	return getSharedCodexAppServerClientState().startMetadata.get(client)?.startOptions.env?.CODEX_HOME;
}
async function resolveCodexAppServerClientStartContext(options, startedAt) {
	const requestedStartOptions = options?.startOptions ?? resolveCodexAppServerRuntimeOptions({ pluginConfig: options?.pluginConfig }).start;
	const agentDir = options?.agentDir ?? (requestedStartOptions.homeScope === "user" ? void 0 : resolveDefaultAgentDir(options?.config ?? {}));
	const desktopGeneration = shouldTrackDesktopGeneration(requestedStartOptions, options?.pluginConfig) ? await waitForCodexDesktopGeneration() : void 0;
	const preparedAuth = options?.preparedAuth;
	const preparedApiKey = preparedAuth?.kind === "api-key" ? preparedAuth.apiKey.trim() : void 0;
	if (preparedAuth && options?.authProfileId !== void 0) throw new Error("Prepared Codex auth cannot also select a legacy auth profile.");
	if (preparedAuth?.kind === "profile" && !preparedAuth.store.profiles[preparedAuth.profileId]) throw new CodexAppServerAuthProfileUnavailableError(formatCodexAuthProfileUnavailableMessage(preparedAuth.profileId));
	if (preparedAuth?.kind === "api-key" && !preparedApiKey) throw new Error("Prepared Codex API-key auth is missing its resolved key.");
	if (preparedAuth && requestedStartOptions.homeScope === "user") throw new Error("Prepared Codex auth requires an isolated app-server home.");
	const preparedAuthRequirement = preparedAuth && (preparedAuth.kind === "api-key" || isCodexResponsesOAuth(preparedAuth) ? "api-key" : "subscription");
	if (options?.authRequirement && preparedAuthRequirement && options.authRequirement !== preparedAuthRequirement) throw new Error("Prepared Codex auth does not satisfy the requested auth requirement.");
	let authRequirement = options?.authRequirement ?? preparedAuthRequirement;
	const usesNativeAuth = !preparedAuth && (options?.authProfileId === null || requestedStartOptions.homeScope === "user");
	const requestedAuthProfileId = preparedAuth?.kind === "profile" ? preparedAuth.profileId : options?.authProfileId ?? void 0;
	const authProfileStore = preparedAuth?.kind === "profile" ? preparedAuth.store : !usesNativeAuth && preparedAuth?.kind !== "api-key" ? await resolveCodexAppServerAuthProfileStore({
		agentDir,
		authProfileId: requestedAuthProfileId,
		authProfileStore: options?.authProfileStore,
		config: options?.config
	}) : options?.authProfileStore;
	const authProfileId = preparedAuth?.kind === "profile" ? preparedAuth.profileId : usesNativeAuth || preparedAuth?.kind === "api-key" ? void 0 : await resolveCodexAppServerAuthProfileIdForAgent({
		authProfileId: requestedAuthProfileId,
		agentDir,
		config: options?.config,
		...authProfileStore ? { authProfileStore } : {}
	});
	const preparedAuthProfileSnapshot = !usesNativeAuth && authProfileId ? (preparedAuth?.kind === "profile" ? preparedAuth.snapshot : void 0) ?? await resolveCodexAppServerPreparedAuthProfileSnapshot({
		authProfileId,
		authProfileStore,
		agentDir,
		config: options?.config
	}) : void 0;
	if (preparedAuth?.kind === "profile" && !preparedAuthProfileSnapshot) throw new CodexAppServerAuthProfileUnavailableError(`Prepared Codex auth profile "${preparedAuth.profileId}" is unusable. Repair or replace the selected OpenAI profile, then retry.`);
	const resolvedPreparedAuth = preparedAuth?.kind === "api-key" ? {
		kind: "api-key",
		apiKey: preparedApiKey
	} : preparedAuthProfileSnapshot && authProfileId && authProfileStore ? {
		kind: "profile",
		profileId: authProfileId,
		store: authProfileStore,
		snapshot: preparedAuthProfileSnapshot
	} : void 0;
	if (isCodexResponsesOAuth(resolvedPreparedAuth)) {
		if (authRequirement && authRequirement !== "api-key") throw new Error("ChatGPT subscription sharing requires the public OpenAI API route.");
		authRequirement = "api-key";
	}
	const agentStartOptions = resolveCodexAppServerStartOptionsForAgent({
		startOptions: requestedStartOptions,
		agentDir
	});
	const remainingMs = resolveRemainingAcquireTimeout(options?.timeoutMs ?? 0, startedAt);
	const startOptions = await prepareClientStartOptions({
		startOptions: await resolveManagedCodexAppServerStartOptions(agentStartOptions, { selectionTimeoutMs: remainingMs > 0 ? remainingMs / 2 : void 0 }),
		agentId: options?.agentId,
		agentDir,
		authProfileId: usesNativeAuth || preparedAuth?.kind === "api-key" ? null : authProfileId,
		...(preparedAuth || isCodexResponsesOAuth(resolvedPreparedAuth)) && resolvedPreparedAuth ? { preparedAuth: resolvedPreparedAuth } : {},
		authRequirement,
		config: options?.config,
		privateWorkspace: options?.privateWorkspaceScope !== void 0,
		...authProfileStore ? { authProfileStore } : {}
	});
	return {
		agentDir,
		usesNativeAuth,
		authProfileId,
		authProfileStore,
		requestedStartOptions,
		preparedAuth: resolvedPreparedAuth,
		authRequirement,
		startOptions,
		...options?.pluginConfig !== void 0 ? { pluginConfig: options.pluginConfig } : {},
		...desktopGeneration ? { desktopGeneration } : {}
	};
}
function getSharedCodexAppServerClient(options) {
	return acquireSharedCodexAppServerClient(options);
}
function getLeasedSharedCodexAppServerClient(options) {
	return acquireSharedCodexAppServerClient(options, true);
}
function releaseLeasedSharedCodexAppServerClient(client) {
	const entry = getSharedCodexAppServerClientState().entriesByClient.get(client);
	if (!entry || entry.anonymousLeases === 0) return false;
	entry.anonymousLeases -= 1;
	releaseSharedClientEntry(entry, "activeLeases");
	return true;
}
async function releaseCodexProbeClient(client, factory, callerOwned = factory === createIsolatedCodexAppServerClient) {
	if (callerOwned) await client.closeAndWait();
	else releaseLeasedSharedCodexAppServerClient(client);
}
function releaseCodexAppServerClientLease(lease) {
	const client = lease.client;
	lease.client = void 0;
	return client ? releaseLeasedSharedCodexAppServerClient(client) : false;
}
async function withCodexAppServerClientRequestScope(params) {
	const client = params.lease.client;
	if (!client) throw new Error("Codex app-server request scope requires an active client lease");
	const timeoutMs = params.options?.timeoutMs ?? 6e4;
	const deadline = performance.now() + timeoutMs;
	const signal = params.signal ?? params.options?.abandonSignal;
	const assertCurrent = params.options?.assertCurrent;
	const assertCurrentAsync = params.options?.assertCurrentAsync;
	const withCurrent = assertCurrentAsync ? async (write) => {
		await assertCurrentAsync();
		assertCurrent?.();
		write();
	} : void 0;
	const requestOptions = () => {
		if (signal?.aborted) throw new CodexAppServerStartupError("aborted", "Codex app-server request aborted");
		const remainingTimeoutMs = deadline - performance.now();
		if (remainingTimeoutMs <= 0) throw new CodexAppServerStartupError("timed_out", "Codex app-server request timed out");
		return {
			timeoutMs: remainingTimeoutMs,
			...signal ? { signal } : {},
			...assertCurrent ? { assertCurrent } : {},
			...withCurrent ? { withCurrent } : {}
		};
	};
	requestOptions();
	return await params.run(client, requestOptions);
}
async function acquireSharedCodexAppServerClient(options, leased = false) {
	const timeoutMs = options?.timeoutMs ?? 0;
	const state = getSharedCodexAppServerClientState();
	const { context, lifetime, abandonSignal, startedAt, assertCurrent } = await prepareCodexAppServerClient(options);
	assertCurrent();
	const { usesNativeAuth, ...startContext } = context;
	const { agentDir, authProfileId, authProfileStore, preparedAuth, authRequirement, startOptions, desktopGeneration } = startContext;
	const remainingTimeoutMs = resolveRemainingAcquireTimeout(timeoutMs, startedAt);
	const runtimeArtifactMode = options?.runtimeArtifactMode ?? (options?.expectedRuntimeArtifact ? "capture" : void 0);
	const keyFor = createSharedCodexAppServerClientKeyResolver({
		startOptions,
		agentDir,
		authProfileId,
		authBindingFingerprint: options?.authBindingFingerprint,
		preparedAuth,
		authRequirement,
		usesNativeAuth,
		desktopGeneration,
		runtimeArtifactMode,
		expectedRuntimeArtifact: options?.expectedRuntimeArtifact
	});
	const privateWorkspaceScope = options?.privateWorkspaceScope;
	const assertPrivateAcquire = privateWorkspaceScope ? () => {
		assertCurrent();
		resolveRemainingAcquireTimeout(timeoutMs, startedAt);
		options?.assertCurrent?.();
	} : void 0;
	assertPrivateAcquire?.();
	const keyForContext = privateWorkspaceScope ? (start) => {
		const env = Object.fromEntries(Object.entries(resolveCodexAppServerSpawnEnv(start)).filter((entry) => entry[0].toUpperCase() !== "CODEX_HOME" && entry[1] !== void 0));
		const invocation = resolveCodexAppServerSpawnInvocation(start, env);
		const executablePath = path.isAbsolute(invocation.command) ? invocation.command : resolveNodeHostExecutable(invocation.command, {
			env,
			strategy: "direct",
			useCache: false
		})?.executable;
		const { launcherFiles } = resolveCodexPrivateLauncher({
			command: invocation.resolution === "node-entrypoint" ? "node" : invocation.command,
			args: invocation.argv,
			cwd: start.cwd ?? process.cwd()
		});
		const launchFiles = [
			executablePath,
			resolveManagedCodexNativeCommand(start.command),
			...launcherFiles
		].map((file) => {
			const stat = file ? fs.statSync(file, { throwIfNoEntry: false }) : void 0;
			return [
				file,
				stat?.dev,
				stat?.ino,
				stat?.mtimeMs,
				stat?.size
			];
		});
		return JSON.stringify([
			"bounded-turn",
			privateWorkspaceScope,
			launchFiles,
			agentDir,
			keyFor({
				...start,
				cwd: void 0,
				env,
				codexHome: void 0
			})
		]);
	} : keyFor;
	const key = keyForContext(startOptions);
	const entry = getOrCreateSharedClientEntry(state, key);
	if (assertPrivateAcquire) (entry.privateAcquireGuards ??= /* @__PURE__ */ new Set()).add(assertPrivateAcquire);
	entry.closeWhenIdle = false;
	const releasePendingAcquire = retainSharedClientEntry(entry, "pendingAcquires");
	const startedCallback = options?.onStartedClient;
	if (startedCallback) {
		entry.onStartedClientCallbacks.add(startedCallback);
		if (entry.client) startedCallback(entry.client);
	}
	const startup = entry.startup ?? (entry.startup = createSharedCodexAppServerClientStartup({
		...startContext,
		lifetime,
		entry,
		onManagedFallback: rekeySharedClientEntry.bind(void 0, entry, keyForContext),
		authProfileId: usesNativeAuth || preparedAuth?.kind === "api-key" ? null : authProfileId,
		runtimeArtifactMode,
		expectedRuntimeArtifact: options?.expectedRuntimeArtifact,
		timeoutMs: resolveCodexStartupTimeoutMs({ requestTimeoutMs: resolveCodexAppServerRequestTimeoutMs(options?.pluginConfig) }),
		config: options?.config,
		privateWorkspace: privateWorkspaceScope !== void 0
	}));
	try {
		await withCodexAppServerAcquireDeadline(remainingTimeoutMs, startup.initialized, abandonSignal, CODEX_APP_SERVER_INITIALIZE_TIMEOUT_MESSAGE, () => buildCodexAppServerInitializeTimeoutError(entry.client));
		const client = await withCodexAppServerAcquireDeadline(resolveRemainingAcquireTimeout(timeoutMs, startedAt), startup.ready, abandonSignal, "codex app-server authentication timed out");
		assertPrivateAcquire?.();
		ensureCodexAppServerClientRuntime(client, {
			agentDir,
			authProfileId: usesNativeAuth ? void 0 : authProfileId,
			...authProfileStore ? { authProfileStore } : {},
			authMode: preparedAuth?.kind === "api-key" || isCodexResponsesOAuth(preparedAuth) ? "prepared-api-key" : "profile",
			config: options?.config
		});
		if (leased) {
			entry.anonymousLeases += 1;
			entry.activeLeases += 1;
		}
		return client;
	} catch (error) {
		if (isSharedCodexFallbackJoinError(error)) return acquireSharedCodexAppServerClient({
			...options,
			timeoutMs: resolveRemainingAcquireTimeout(timeoutMs, startedAt)
		}, leased);
		throw error;
	} finally {
		if (assertPrivateAcquire) entry.privateAcquireGuards?.delete(assertPrivateAcquire);
		if (startedCallback) entry.onStartedClientCallbacks.delete(startedCallback);
		releasePendingAcquire();
	}
}
function createSharedCodexAppServerClientStartup(params) {
	const initialized = createDeferred();
	const start = params.privateWorkspace ? startPrivateWorkspaceCodexAppServerClient : startInitializedCodexAppServerClient;
	const assertPrivateStartup = () => {
		for (const assertAcquire of params.entry.privateAcquireGuards ?? []) try {
			assertAcquire();
			return;
		} catch {
			continue;
		}
		throw new CodexAppServerStartupError("aborted", "codex app-server initialize aborted");
	};
	const ready = ownCodexStartup(params.lifetime, start({
		...params,
		assertCurrent: params.privateWorkspace ? assertPrivateStartup : params.assertCurrent,
		onStartedClient: (startedClient) => {
			const state = getSharedCodexAppServerClientState();
			if (params.entry.client) state.entriesByClient.delete(params.entry.client);
			params.entry.client = startedClient;
			state.entriesByClient.set(startedClient, params.entry);
			state.liveClients.add(startedClient);
			startedClient.addTransportExitHandler((exitedClient) => {
				state.liveClients.delete(exitedClient);
			});
			for (const callback of params.entry.onStartedClientCallbacks) callback(startedClient);
		},
		onInitializedClient: () => initialized.resolve()
	}).then((client) => {
		const state = getSharedCodexAppServerClientState();
		params.entry.client = client;
		params.entry.ready = true;
		params.entry.hasOwnedThreads = () => hasCodexAppServerThreadOwnership(client);
		client.addCloseHandler((closedClient) => {
			clearTimeout(params.entry.idleTimer);
			params.entry.idleTimer = void 0;
			const entry = getCurrentSharedClientEntry(closedClient);
			if (entry) state.clients.delete(entry.key);
		});
		refreshSharedClientIdleRetirement(client);
		return client;
	}, (error) => {
		const state = getSharedCodexAppServerClientState();
		if (state.clients.get(params.entry.key) === params.entry) state.clients.delete(params.entry.key);
		initialized.reject(error);
		throw error;
	}));
	initialized.promise.catch(() => void 0);
	ready.catch(() => void 0);
	return {
		initialized: initialized.promise,
		ready
	};
}
async function startPrivateWorkspaceCodexAppServerClient(params) {
	params.assertCurrent?.();
	const workspace = await tempWorkspace({
		rootDir: resolvePreferredOpenClawTmpDir(),
		prefix: "codex-bounded-server-"
	});
	try {
		const codexHome = path.join(workspace.dir, "codex-home");
		await fs.promises.mkdir(codexHome);
		const client = await startInitializedCodexAppServerClient({
			...params,
			requestedStartOptions: {
				...params.requestedStartOptions,
				env: {
					...params.requestedStartOptions.env,
					CODEX_HOME: codexHome
				}
			},
			startOptions: {
				...params.startOptions,
				cwd: workspace.dir,
				codexHome,
				env: {
					...params.startOptions.env,
					CODEX_HOME: codexHome
				}
			}
		});
		client.addTransportExitHandler(() => {
			ownCodexStartup(params.lifetime, workspace.cleanup()).catch(() => void 0);
		});
		return client;
	} catch (error) {
		await workspace.cleanup();
		throw error;
	}
}
async function createIsolatedCodexAppServerClient(options) {
	await options?.assertCurrentAsync?.();
	options?.assertCurrent?.();
	const { context, lifetime, abandonSignal, startedAt, assertCurrent } = await prepareCodexAppServerClient(options);
	assertCurrent();
	const timeoutMs = options?.timeoutMs ?? 0;
	const { usesNativeAuth, ...startContext } = context;
	return await ownCodexStartup(lifetime, startInitializedCodexAppServerClient({
		...startContext,
		lifetime,
		authProfileId: usesNativeAuth || context.preparedAuth?.kind === "api-key" ? null : context.authProfileId,
		runtimeArtifactMode: options?.runtimeArtifactMode ?? (options?.expectedRuntimeArtifact ? "capture" : void 0),
		expectedRuntimeArtifact: options?.expectedRuntimeArtifact,
		config: options?.config,
		timeoutMs: resolveRemainingAcquireTimeout(timeoutMs, startedAt),
		abandonSignal,
		assertCurrent: options?.assertCurrent,
		assertCurrentAsync: options?.assertCurrentAsync,
		onStartedClient: (client) => {
			trackIsolatedCodexAppServerClient(client);
			options?.onStartedClient?.(client);
		}
	}));
}
function startInitializedCodexAppServerClient(params) {
	return withCodexWebSocketOpenRetry({
		timeoutMs: params.timeoutMs ?? 0,
		signal: params.abandonSignal ?? params.lifetime.controller.signal,
		start: (timeoutMs) => startInitializedCodexAppServerClientOnce({
			...params,
			timeoutMs
		})
	});
}
async function startInitializedCodexAppServerClientOnce(params) {
	const acquireStartedAt = performance.now();
	const timeoutMs = params.timeoutMs ?? 0;
	const abandonSignal = params.abandonSignal ?? params.lifetime.controller.signal;
	const waitForStartup = (operation, timeoutErrorFactory, candidateLimitMs) => {
		if (abandonSignal.aborted) throw new CodexAppServerStartupError("aborted", "codex app-server initialize aborted");
		const remainingMs = resolveRemainingAcquireTimeout(timeoutMs, acquireStartedAt);
		return withCodexAppServerAcquireDeadline(candidateLimitMs === void 0 ? remainingMs : remainingMs > 0 ? Math.min(remainingMs / 2, candidateLimitMs) : candidateLimitMs, ownCodexStartup(params.lifetime, operation()), abandonSignal, CODEX_APP_SERVER_INITIALIZE_TIMEOUT_MESSAGE, timeoutErrorFactory);
	};
	const startOptionsCandidates = resolveManagedFallbackStartOptions(params.startOptions);
	const yieldInstalledCodex = (index, command, error) => {
		if (params.startOptions.commandSource !== "resolved-managed" || index + 1 >= startOptionsCandidates.length || readInstalledCodexAppServerStatus(command) === void 0 || abandonSignal.aborted) return false;
		try {
			params.assertCurrent?.();
		} catch {
			return false;
		}
		const ownsFallback = params.onManagedFallback?.(startOptionsCandidates[index + 1]) ?? true;
		rejectInstalledCodexAppServer(command, error);
		if (!ownsFallback) throw new SharedCodexFallbackJoinError();
		return true;
	};
	for (const [index, startOptions] of startOptionsCandidates.entries()) {
		params.assertCurrent?.();
		const desktopCommand = isManagedCodexDesktopCommand(startOptions.command);
		const desktopGeneration = params.desktopGeneration ?? (desktopCommand ? await waitForStartup(waitForCodexDesktopGeneration) : void 0);
		const assertStartupCurrent = () => {
			params.assertCurrent?.();
			if (abandonSignal.aborted) throw new CodexAppServerStartupError("aborted", "codex app-server initialize aborted");
			resolveRemainingAcquireTimeout(timeoutMs, acquireStartedAt);
		};
		const ownsIsolatedCodexHome = params.requestedStartOptions.homeScope !== "user" && !params.requestedStartOptions.env?.CODEX_HOME?.trim();
		try {
			await waitForStartup(() => reconcileCodexComputerUseStartArtifacts({
				startOptions,
				agentDir: params.agentDir,
				pluginConfig: params.pluginConfig,
				...desktopGeneration ? { desktopGeneration } : {},
				assertCurrent: assertStartupCurrent,
				ownsIsolatedCodexHome
			}));
		} catch (error) {
			if (isCodexComputerUseCandidateArtifactsUnavailableError(error)) {
				if (index + 1 < startOptionsCandidates.length) continue;
				throw new AgentHarnessPreflightError("Codex Computer Use artifacts are unavailable from the installed desktop apps.", {
					cause: error,
					scope: "harness"
				});
			}
			throw error;
		}
		const runtimeArtifactModule = params.runtimeArtifactMode ? await waitForStartup(loadRuntimeArtifact) : void 0;
		const runtimeArtifactBeforeStart = runtimeArtifactModule ? await waitForStartup(() => runtimeArtifactModule.captureCodexAppServerRuntimeArtifactBeforeStart({
			startOptions,
			spawnIdentity: resolveCodexAppServerSpawnIdentity(startOptions),
			signal: abandonSignal
		})) : void 0;
		if (runtimeArtifactModule && runtimeArtifactBeforeStart && params.expectedRuntimeArtifact && !runtimeArtifactModule.validateCodexAppServerRuntimeArtifactCapture(params.expectedRuntimeArtifact, runtimeArtifactBeforeStart)) {
			if (index + 1 < startOptionsCandidates.length) continue;
			throw new Error("Codex app-server runtime artifact does not match verified inference");
		}
		assertStartupCurrent();
		let starting;
		let startupSuperseded = false;
		let client;
		try {
			client = await waitForStartup(() => {
				const launchReason = startOptions.launchReason ?? (params.onManagedFallback ? "shared-client" : "isolated-client");
				starting = CodexAppServerClient.start({
					...startOptions,
					launchReason: index === 0 ? launchReason : `${launchReason}/managed-fallback`
				}, async () => {
					try {
						await params.assertCurrentAsync?.();
						assertStartupCurrent();
					} catch (error) {
						startupSuperseded = true;
						throw error;
					}
				});
				return starting;
			});
		} catch (initialError) {
			let error = initialError;
			if (starting) await ownCodexStartup(params.lifetime, starting.then((lateClient) => lateClient.closeAndWait(), (startupError) => {
				error = startupError;
			}));
			if (!startupSuperseded && yieldInstalledCodex(index, startOptions.command, error)) continue;
			throw error;
		}
		client.addCloseHandler((closedClient) => {
			ownCodexStartup(params.lifetime, closedClient.waitForCloseWork());
		});
		let ready = false;
		try {
			const nativeCommandAtStart = startOptions.commandSource === "resolved-managed" ? resolveManagedCodexNativeCommand(startOptions.command) : void 0;
			getSharedCodexAppServerClientState().startMetadata.set(client, {
				requestedStartOptions: params.requestedStartOptions,
				startOptions,
				agentDir: params.agentDir,
				...nativeCommandAtStart ? { nativeCommand: nativeCommandAtStart } : {},
				...desktopGeneration ? { desktopGeneration } : {}
			});
			assertStartupCurrent();
			params.onStartedClient?.(client);
			try {
				await waitForStartup(() => client.initialize(), () => buildCodexAppServerInitializeTimeoutError(client), startOptions.commandSource === "resolved-managed" && index + 1 < startOptionsCandidates.length && readInstalledCodexAppServerStatus(startOptions.command) !== void 0 ? INSTALLED_CODEX_START_TIMEOUT_MS : void 0);
				if (startOptions.commandSource === "resolved-managed") assertInstalledCodexAppServerVersion(startOptions.command, client.getServerVersion());
			} catch (error) {
				if (yieldInstalledCodex(index, startOptions.command, error) || startOptions.commandSource === "resolved-managed" && index < startOptionsCandidates.length - 1 && isUnsupportedCodexAppServerVersionError(error)) continue;
				throw error;
			}
			assertStartupCurrent();
			params.onInitializedClient?.();
			await waitForStartup(() => observeCodexCatalogClient(client, {
				startOptions: params.requestedStartOptions,
				agentDir: params.agentDir
			}));
			let runtimeArtifact;
			if (runtimeArtifactModule && runtimeArtifactBeforeStart) {
				runtimeArtifact = await waitForStartup(() => runtimeArtifactModule.finalizeCodexAppServerRuntimeArtifact({
					before: runtimeArtifactBeforeStart,
					startOptions,
					spawnIdentity: resolveCodexAppServerSpawnIdentity(startOptions),
					runtimeIdentity: client.getRuntimeIdentity(),
					signal: abandonSignal
				}));
				if (params.expectedRuntimeArtifact && (runtimeArtifact.id !== params.expectedRuntimeArtifact.id || runtimeArtifact.fingerprint !== params.expectedRuntimeArtifact.fingerprint)) throw new Error("Codex app-server runtime artifact does not match verified inference");
			}
			ensureCodexAppServerClientRuntime(client, {
				agentDir: params.agentDir,
				authProfileId: params.authProfileId ?? void 0,
				authMode: params.preparedAuth?.kind === "api-key" || isCodexResponsesOAuth(params.preparedAuth) ? "prepared-api-key" : "profile",
				...params.authProfileStore ? { authProfileStore: params.authProfileStore } : {},
				config: params.config,
				onAuthRefreshFailure: () => retireSharedCodexAppServerClientIfCurrent(client)
			}, () => refreshSharedClientIdleRetirement(client));
			assertStartupCurrent();
			const authHandoff = await waitForStartup(() => applyCodexAppServerAuthProfile({
				client,
				agentDir: params.agentDir,
				authProfileId: params.authProfileId,
				preparedAuth: params.preparedAuth,
				authRequirement: params.authRequirement,
				startOptions,
				config: params.config,
				assertCurrent: assertStartupCurrent,
				assertCurrentAsync: params.assertCurrentAsync,
				...params.authProfileStore ? { authProfileStore: params.authProfileStore } : {}
			}));
			const ownsInference = startOptions.transport === "stdio" && nativeCommandAtStart && !isCodexAppServerProxyLaunch(startOptions.args);
			if (isCodexResponsesOAuth(params.preparedAuth) && (!ownsInference || desktopGeneration || desktopCommand)) throw new Error("ChatGPT subscription sharing requires a managed local Codex process.");
			if (ownsInference) {
				const prepared = params.preparedAuth;
				ownCodexInferenceClient(client, startOptions, isCodexResponsesOAuth(prepared) && prepared?.kind === "profile" ? await waitForStartup(() => createCodexResponsesOAuth({
					profileId: prepared.profileId,
					store: prepared.store,
					fingerprint: prepared.snapshot.secretFreeCacheKey,
					agentDir: params.agentDir,
					config: params.config
				})) : void 0);
			}
			recordCodexAppServerAuthHandoff(client, authHandoff);
			if (runtimeArtifactModule && runtimeArtifact) runtimeArtifactModule.bindCodexAppServerRuntimeArtifact(client, runtimeArtifact);
			assertStartupCurrent();
			ready = true;
			return client;
		} finally {
			if (!ready) await ownCodexStartup(params.lifetime, client.closeAndWait());
		}
	}
	throw new Error("Managed Codex app-server fallback candidates were exhausted.");
}
function detachCurrentSharedClient(client) {
	const entry = client && getCurrentSharedClientEntry(client);
	return Boolean(entry && getSharedCodexAppServerClientState().clients.delete(entry.key));
}
function captureSharedCodexAppServerCatalogLifetime(client) {
	const isCurrent = captureSharedClientRegistration(client);
	const revision = client.getModelCatalogRevision();
	return () => isCurrent() && client.getModelCatalogRevision() === revision;
}
function captureSharedClientRegistration(client) {
	const state = getSharedCodexAppServerClientState();
	const entry = getCurrentSharedClientEntry(client);
	return () => entry !== void 0 && state.clients.get(entry.key) === entry && entry.client === client && !entry.closeWhenIdle && !client.getCloseError();
}
function retainSharedCodexAppServerClientIfCurrent(client) {
	const entry = getCurrentSharedClientEntry(client);
	return entry ? retainSharedClientEntry(entry) : void 0;
}
function captureCodexAppServerClientLifetime(client, requiredOwnership) {
	const state = getSharedCodexAppServerClientState();
	const start = state.startMetadata.get(client)?.startOptions;
	if (requiredOwnership === "native-process" && (start?.transport !== "stdio" || isCodexAppServerProxyLaunch(start.args))) throw new AgentHarnessPreflightError("Codex manual thread adoption requires an OpenClaw-managed local stdio process, not an external socket or app-server proxy. No turn was sent; reconnect through managed local stdio before continuing.");
	const isCurrent = state.isolatedClients.has(client) ? () => state.isolatedClients.has(client) && !client.getCloseError() : captureSharedClientRegistration(client);
	const assertCurrent = () => {
		if (!isCurrent()) throw new CodexAdoptedThreadActiveError("Codex app-server connection changed during thread preparation; reconnect before continuing");
	};
	assertCurrent();
	return assertCurrent;
}
async function clearSharedCodexAppServerClientIfCurrentAndWait(client, options) {
	if (!detachCurrentSharedClient(client)) return false;
	await client.closeAndWait(options);
	return true;
}
async function clearSharedCodexAppServerClientAndWait(options) {
	const state = getSharedCodexAppServerClientState();
	const lifetime = state.startup;
	lifetime.controller.abort();
	state.clients.clear();
	const closing = Promise.all([...state.liveClients].map((client) => ownCodexStartup(lifetime, client.closeAndWait(options))));
	closing.catch(() => void 0);
	try {
		while (lifetime.pending.size > 0) await Promise.allSettled(lifetime.pending);
		await closing;
		await nativeHookRelayUnregisterQueue.flush();
	} finally {
		if (state.startup === lifetime) state.startup = createCodexAppServerStartupLifetime();
	}
}
resolveGlobalSingleton(codexBuildSymbol("openclaw.codexAppServerClientDisposer"), () => clearSharedCodexAppServerClientAndWait, (dispose) => dispose());
export { readCodexAppServerAuthHandoff as $, getCodexInferenceThreadQualification as A, resolveCodexChatgptLoginIdentity as At, assertNotSymlink as B, CodexThreadClientReplacementError as C, applyCodexAppServerAuthProfile as Ct, assertCodexInferenceRouteConfig as D, readProviderBaseUrl as Dt, nativeHookRelayUnregisterQueue as E, assertCodexNativeCommandAuthConfig as Et, UNIFIED_COMPUTER_USE_PLUGIN as F, hasCodexAppServerLiveThread as G, consumeCodexAppServerLiveThread as H, hasLegacyCodexComputerUseMcpPolicy as I, isCodexAppServerLiveThreadBackgroundOnly as J, hasCodexAppServerSiblingThreadWork as K, isLegacyCodexComputerUsePluginDisabled as L, prepareCodexInferenceThreadConfig as M, reconcileCodexComputerUseStartArtifacts as N, bindCodexInferenceThread as O, readProviderField as Ot, resolveClientManagedBundledMarketplacePath as P, protectCodexAppServerLiveThread as Q, resolveManagedCodexComputerUseConfig as R, CodexThreadBusyError as S, requireCodexThreadForkSettings as St, createSharedCodexAppServerClientKeyResolver as T, resolveCodexAppServerPreparedAuthHandoff as Tt, ensureCodexAppServerClientRuntime as U, claimCodexAppServerLiveThread as V, forgetCodexWorkspaceReferences as W, isCodexAppServerLiveThreadProtected as X, isCodexAppServerLiveThreadClaimed as Y, prepareCodexWorkspaceReferences as Z, withCodexAppServerClientRequestScope as _, wasCodexAppServerThreadClosed as _t, createIsolatedCodexAppServerClient as a, waitForCodexAppServerThreadBackgroundCleanup as at, CodexThreadBackgroundCommandError as b, recordCodexTurnForkSettings as bt, prepareCodexAppServerClient as c, readRecentCodexRateLimits as ct, readCodexAppServerClientProcessIdentity as d, readCodexWorkspaceSessionMeta as dt, readCodexLiveThreadEphemeralPolicy as et, releaseCodexAppServerClientLease as f, canResumeCodexRollout as ft, shared_client_exports as g, CODEX_THREAD_UNLOAD_CONFIRMATION_TIMEOUT_MS as gt, retainSharedCodexAppServerClientIfCurrent as h, isEphemeralThreadPolicy as ht, clearSharedCodexAppServerClientIfCurrentAndWait as i, unsubscribeCodexAppServerLiveThread as it, inference_routing_exports as j, getCodexInferenceThread as k, resolveCodexThreadFingerprintConfig as kt, readCodexAppServerClientDesktopGeneration as l, rememberCodexRateLimitsRead as lt, releaseLeasedSharedCodexAppServerClient as m, createCodexPersistentThreadPolicy as mt, captureSharedClientRegistration as n, retainCodexAppServerLiveThread as nt, getLeasedSharedCodexAppServerClient as o, withCodexClientWorkspace as ot, releaseCodexProbeClient as p, createCodexEphemeralThreadPolicy as pt, isCodexAppServerClientRuntimeLive as q, captureSharedCodexAppServerCatalogLifetime as r, revertCodexAppServerLiveThreadInstructions as rt, getSharedCodexAppServerClient as s, readCodexRateLimitsRevision as st, captureCodexAppServerClientLifetime as t, releaseCodexAppServerLiveThread as tt, readCodexAppServerClientDesktopGenerationFingerprint as u, readCodexWorkspaceModelContext as ut, CodexAdoptedThreadActiveError as v, CODEX_SIDE_QUESTION_NEEDS_TURN as vt, CodexThreadStartRequestError as w, resolveCodexAppServerAuthAccountCacheKey as wt, CodexThreadBindingConflictError as x, recordThreadSettings as xt, CodexThreadArchivedError as y, readCodexThreadToolResultMaxBytes as yt, ensureCodexComputerUseSharedPluginCache as z };
