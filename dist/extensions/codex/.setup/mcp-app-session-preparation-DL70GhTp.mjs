import { r as resolveCodexAppServerAuthProfileId } from "./auth-profile-LCML3rT0.mjs";
import { i as resolveCodexBindingAppServerConnection } from "./binding-connection-D9zILMjq.mjs";
import { U as ensureCodexAppServerClientRuntime, m as releaseLeasedSharedCodexAppServerClient, o as getLeasedSharedCodexAppServerClient } from "./shared-client-CNHnt82H.mjs";
import { r as bindingStoreKey, v as sessionBindingIdentity } from "./session-binding-record-CBMKsvDn.mjs";
import { r as resolveOpenClawExecPolicyForCodexAppServer } from "./config-xpbfYeW4.mjs";
import { p as readCodexPluginConfig } from "./config-parsing-B0KqTiom.mjs";
import { I as readCodexRequirementsToml } from "./config-options-CSfl92rG.mjs";
import { t as jsonObjectSchema } from "./json-schema-b_akzFi4.mjs";
import { n as isCodexAppServerProxyLaunch } from "./launch-args-1QdIyYoa.mjs";
import { _ as readCodexNotificationThreadId } from "./protocol-validators-B9OKHiIf.mjs";
import { n as buildCodexAppServerRuntimeFingerprint, r as buildCodexPluginAppCacheKey } from "./plugin-app-cache-key-CRGoaL3R.mjs";
import { g as resolveCodexPluginThreadConfigStartupPolicy, h as prepareCodexPluginThreadConfigStartupProvider, t as startOrResumeThread } from "./thread-lifecycle-run-eiDc2uWZ.mjs";
import { d as mergeCodexThreadConfigs } from "./project-doc-thread-config-DxjAOM8h.mjs";
import { r as isJsonObject } from "./protocol-CfYg6oj5.mjs";
import { i as resolveCodexSessionBinding } from "./session-binding-I9CFLWyw.mjs";
import { n as applyCodexSessionPermissionPolicy } from "./session-permission-policy-DThm9pU1.mjs";
import { a as rollbackCodexAppServerBindingSubscription, r as retainCodexAppServerBindingSubscription } from "./thread-ownership-CWurz0ll.mjs";
import { embeddedAgentLog, formatErrorMessage, loadCodexBundleMcpThreadConfig } from "openclaw/plugin-sdk/agent-harness-runtime";
import { loadExecApprovalsReadOnlyAsync } from "openclaw/plugin-sdk/exec-approvals-runtime";
import { buildCodexUserMcpServersThreadConfigPatchForRuntime } from "openclaw/plugin-sdk/codex-mcp-projection";
// extensions/codex/src/app-server/mcp-app-session-preparation.ts
const appThreads = /* @__PURE__ */ new Map();
const appThreadKey = (identity) => identity.kind === "session" ? `${bindingStoreKey(identity)}:${identity.sessionId}` : bindingStoreKey(identity);
function peekCodexMcpAppThread(identity) {
	return appThreads.get(appThreadKey(identity))?.thread;
}
function forgetCodexMcpAppThread(identity, thread) {
	const key = appThreadKey(identity);
	if (!thread || appThreads.get(key)?.thread === thread) appThreads.delete(key);
}
async function prepareCodexMcpAppSession(params) {
	const { preparation } = params;
	if (preparation.version !== 1 || preparation.purpose !== "mcp-app") throw new Error("Unsupported native session preparation capability");
	return preparation.run(async () => {
		const input = preparation.params;
		const assertSourceCurrent = () => {
			params.assertCurrent();
			input.hostCapabilities.assertActive();
			input.abortSignal?.throwIfAborted();
		};
		assertSourceCurrent();
		const pluginConfig = readCodexPluginConfig(params.pluginConfig);
		const admitted = await resolveCodexSessionBinding({
			bindingStore: params.bindingStore,
			identity: sessionBindingIdentity(input),
			config: input.config,
			storePath: input.sessionTarget?.storePath,
			reclaimStale: true,
			signal: input.abortSignal,
			assertCurrent: assertSourceCurrent
		});
		using _ = { [Symbol.dispose]: admitted.release };
		const assertCurrent = () => {
			assertSourceCurrent();
			admitted.authority.assertLegacyCurrent();
		};
		assertCurrent();
		const prepareThread = async () => {
			const execPolicy = resolveOpenClawExecPolicyForCodexAppServer({
				permissionMode: input.permissionMode,
				execOverrides: input.execOverrides,
				approvals: input.permissionMode === "full" ? void 0 : await loadExecApprovalsReadOnlyAsync(),
				config: input.config,
				agentId: input.agentId
			});
			const { appServer: runtimeOptions } = await resolveCodexBindingAppServerConnection({
				binding: admitted.binding,
				pluginConfig,
				execPolicy,
				modelProvider: input.provider,
				model: input.modelId,
				config: input.config,
				agentDir: input.agentDir,
				requirementsToml: readCodexRequirementsToml({}),
				openClawSandboxActive: false,
				sessionPermissionMode: input.permissionMode,
				assertCurrent
			});
			assertCurrent();
			const appServer = applyCodexSessionPermissionPolicy({
				appServer: runtimeOptions,
				pluginConfig,
				permissionMode: input.permissionMode,
				sessionRoot: input.sessionRoot,
				defaultRoot: input.workspaceDir,
				canUseAutoReview: false
			});
			const environment = input.hostCapabilities.preparedEnvironment?.();
			const ownedLocalProcess = appServer.start.transport === "stdio" && !isCodexAppServerProxyLaunch(appServer.start.args) && !appServer.remoteWorkspaceRoot;
			const startOptions = appServer.start.transport === "stdio" && !isCodexAppServerProxyLaunch(appServer.start.args) ? {
				...appServer.start,
				env: {
					...appServer.start.env,
					...environment?.credentialScrubEnv,
					...environment?.localIdentityEnv,
					...environment?.localProcessEnv
				}
			} : appServer.start;
			const shellGitConfigParameters = ownedLocalProcess ? environment?.localGitConfigParameters : void 0;
			const authProfileId = resolveCodexAppServerAuthProfileId({
				authProfileId: input.authProfileId ?? admitted.binding?.authProfileId,
				store: input.authProfileStore,
				config: input.config
			});
			const client = await getLeasedSharedCodexAppServerClient({
				startOptions,
				pluginConfig,
				agentId: input.agentId,
				agentDir: input.agentDir,
				config: input.config,
				authProfileStore: input.authProfileStore,
				authProfileId: admitted.binding?.connectionScope === "supervision" || appServer.start.homeScope === "user" ? null : authProfileId,
				abandonSignal: input.abortSignal,
				assertCurrent,
				timeoutMs: appServer.requestTimeoutMs
			});
			try {
				assertCurrent();
				ensureCodexAppServerClientRuntime(client, {
					agentDir: input.agentDir,
					authProfileId,
					authProfileStore: input.authProfileStore,
					config: input.config
				});
				const pluginPolicy = resolveCodexPluginThreadConfigStartupPolicy({
					pluginConfig,
					nativeToolSurfaceEnabled: true
				});
				const appCacheKey = buildCodexPluginAppCacheKey({
					appServer,
					agentDir: input.agentDir,
					authProfileId,
					appServerVersion: client.getServerVersion(),
					runtimeIdentity: client.getRuntimeIdentity()
				});
				const pluginThreadConfig = prepareCodexPluginThreadConfigStartupProvider({
					startupPolicy: pluginPolicy,
					appCacheKey
				})?.({
					requestTimeoutMs: appServer.requestTimeoutMs,
					signal: input.abortSignal ?? new AbortController().signal,
					client,
					configCwd: input.workspaceDir
				});
				const oauthProjection = {
					agentDir: input.agentDir,
					allowLiteralOAuthProjection: appServer.connectionClass !== "remote",
					signal: input.abortSignal,
					onServerUnavailable: (serverName, error) => embeddedAgentLog.warn("skipping unavailable MCP OAuth server", {
						serverName,
						error: formatErrorMessage(error)
					})
				};
				const bundle = await loadCodexBundleMcpThreadConfig({
					workspaceDir: input.workspaceDir,
					agentId: input.agentId,
					oauthProjection,
					cfg: input.config,
					toolOverrides: input.toolOverrides
				});
				assertCurrent();
				const user = await buildCodexUserMcpServersThreadConfigPatchForRuntime(input.config, {
					...oauthProjection,
					agentId: input.agentId,
					toolOverrides: input.toolOverrides
				});
				assertCurrent();
				const modelSource = input.hostCapabilities.retainSourceAuthority?.();
				let nativeModelAdmission;
				try {
					modelSource?.assertCurrent();
					nativeModelAdmission = modelSource ? modelSource.modelPolicyRequired !== false ? "required" : "optional" : void 0;
				} finally {
					modelSource?.release();
				}
				const bundleConfig = bundle.configPatch ? jsonObjectSchema.parse(bundle.configPatch) : void 0;
				const thread = await startOrResumeThread({
					client,
					bindingStore: params.bindingStore,
					params: {
						...input,
						authProfileId
					},
					ephemeral: true,
					assertCurrent,
					authority: admitted.authority,
					agentId: input.agentId,
					agentDir: input.agentDir,
					cwd: input.workspaceDir,
					appServer,
					shellGitConfigParameters,
					dynamicTools: [],
					nativeCodeModeEnabled: false,
					webSearchAllowed: false,
					persistentWebSearchAllowed: false,
					userMcpServersEnabled: false,
					nativeModelAdmission,
					pluginThreadConfig,
					appServerRuntimeFingerprint: buildCodexAppServerRuntimeFingerprint({
						appServer,
						appServerVersion: client.getServerVersion(),
						runtimeIdentity: client.getRuntimeIdentity()
					}),
					config: mergeCodexThreadConfigs(bundleConfig, user),
					signal: input.abortSignal
				});
				let retained = false;
				try {
					assertCurrent();
					thread.liveThreadOwnership?.assertCurrent();
					retained = await retainCodexAppServerBindingSubscription(client, thread.threadId, {
						release: thread.liveThreadOwnership?.release,
						serviceTier: thread.liveThreadOwnership?.serviceTier
					});
					if (!retained) throw new Error("Native MCP App thread could not be retained");
					const appThread = {
						threadId: thread.threadId,
						clientId: thread.clientId
					};
					const disposers = [];
					const drop = () => {
						disposers.forEach((dispose) => dispose());
						forgetCodexMcpAppThread(sessionBindingIdentity(input), appThread);
					};
					disposers.push(client.addCloseHandler(drop), client.addNotificationHandler((notification) => {
						if (notification.method === "thread/closed" && isJsonObject(notification.params) && readCodexNotificationThreadId(notification.params) === appThread.threadId) drop();
					}));
					return appThread;
				} finally {
					if (!retained) {
						if (thread.liveThreadOwnership) await thread.liveThreadOwnership.release(thread.threadId);
						else await rollbackCodexAppServerBindingSubscription(client, thread.threadId, false);
					}
				}
			} finally {
				releaseLeasedSharedCodexAppServerClient(client);
			}
		};
		const key = appThreadKey(sessionBindingIdentity(input));
		const pending = appThreads.get(key);
		if (pending) {
			const thread = await pending.started.catch(() => void 0);
			assertCurrent();
			if (thread) return thread;
		}
		const entry = { started: prepareThread() };
		appThreads.set(key, entry);
		try {
			entry.thread = await entry.started;
		} catch (error) {
			if (appThreads.get(key) === entry) appThreads.delete(key);
			throw error;
		}
		assertCurrent();
		return entry.thread;
	});
}
export { forgetCodexMcpAppThread, peekCodexMcpAppThread, prepareCodexMcpAppSession };
