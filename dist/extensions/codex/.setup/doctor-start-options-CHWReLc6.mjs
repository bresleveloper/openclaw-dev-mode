import { p as readCodexPluginConfig } from "./config-parsing-B0KqTiom.mjs";
import { I as readCodexRequirementsToml, l as codexNetworkProxyFileSystemMode, o as resolveCodexAppServerStartOptionsForAgent } from "./config-options-CSfl92rG.mjs";
import { n as canUseCodexModelBackedApprovalsReviewerForModel, r as resolveOpenClawExecPolicyForCodexAppServer } from "./config-xpbfYeW4.mjs";
import { n as isCodexAppServerProxyLaunch } from "./launch-args-1QdIyYoa.mjs";
import { d as resolveManagedCodexAppServerStartOptions, o as isManagedCodexDesktopCommand } from "./managed-binary-CL4S-PxI.mjs";
import { n as resolveCodexAppServerRuntimeOptions } from "./config-runtime-C0Uzlv_l.mjs";
import { i as resolveCodexNativeExecutionPolicy } from "./native-execution-policy-C3_Wlmba.mjs";
import { n as applyCodexSessionPermissionPolicy, t as CODEX_SESSION_PERMISSION_EXEC_MODES } from "./session-permission-policy-DThm9pU1.mjs";
import { listAgentIds, resolveAgentDir } from "openclaw/plugin-sdk/agent-scope-runtime";
import { resolveAgentWorkspaceDir } from "openclaw/plugin-sdk/agent-runtime";
import { resolveEffectiveAgentRuntime } from "openclaw/plugin-sdk/command-auth-native";
import { loadExecApprovalsReadOnlyAsync } from "openclaw/plugin-sdk/exec-approvals-runtime";
import { resolveSessionModelRef } from "openclaw/plugin-sdk/model-session-runtime";
// extensions/codex/src/doctor-start-options.ts
async function resolveCodexDoctorStartOptions(params) {
	const { cfg, env } = params;
	const pluginConfig = readCodexPluginConfig(cfg.plugins?.entries?.codex?.config);
	const { start, remoteWorkspaceRoot } = resolveCodexAppServerRuntimeOptions({
		pluginConfig,
		env
	});
	if (params.localAgentIds && remoteWorkspaceRoot) return {
		status: "skipped",
		reason: "Codex tools use a remote workspace."
	};
	if (start.transport !== "stdio") return {
		status: "skipped",
		reason: "Codex uses a remote app-server transport."
	};
	if (params.managedOnly && start.commandSource !== "managed") return {
		status: "skipped",
		reason: "Codex uses a custom app-server command."
	};
	if (params.localAgentIds && isCodexAppServerProxyLaunch(start.args)) return {
		status: "skipped",
		reason: "Codex app-server proxy uses an externally owned runtime."
	};
	const approvals = params.localAgentIds ? await loadExecApprovalsReadOnlyAsync({ env }) : void 0;
	const requirementsToml = params.localAgentIds ? readCodexRequirementsToml({ env }) : void 0;
	let hadCandidate = false;
	async function select(candidate) {
		hadCandidate = true;
		const resolved = await resolveManagedCodexAppServerStartOptions(candidate, {
			pluginRoot: params.pluginRoot,
			...params.managedOnly && { preferInstalled: false }
		});
		return isManagedCodexDesktopCommand(resolved.command) ? void 0 : resolved;
	}
	for (const agentId of params.sessionAgentIds ?? params.localAgentIds ?? listAgentIds(cfg)) {
		const agentDir = resolveAgentDir(cfg, agentId, env);
		function eligible(entry, sessionKey) {
			if (entry?.archivedAt !== void 0 || entry?.deviceFolder) return false;
			const model = resolveSessionModelRef(cfg, entry, agentId);
			if (!model || resolveEffectiveAgentRuntime({
				cfg,
				provider: model.provider,
				modelId: model.model,
				agentId,
				sessionKey,
				sessionEntry: entry
			}) !== "codex") return false;
			if (!params.localAgentIds) return true;
			const placement = resolveCodexNativeExecutionPolicy({
				config: cfg,
				agentId,
				sessionKey,
				sessionEntry: entry ?? null
			});
			if (placement.sandboxed || placement.effectiveExecHost !== "gateway") return false;
			const permissionMode = entry?.permissionMode;
			const execPolicy = resolveOpenClawExecPolicyForCodexAppServer({
				config: cfg,
				agentId,
				permissionMode,
				approvals,
				execOverrides: permissionMode ? { mode: CODEX_SESSION_PERMISSION_EXEC_MODES[permissionMode] } : void 0
			});
			if (!permissionMode && (execPolicy.mode === "deny" || execPolicy.mode === "allowlist")) return false;
			const context = {
				config: cfg,
				modelProvider: model.provider,
				model: model.model,
				env,
				agentDir
			};
			const runtime = resolveCodexAppServerRuntimeOptions({
				...context,
				pluginConfig,
				execPolicy,
				sessionPermissionMode: permissionMode,
				requirementsToml
			});
			const effective = permissionMode ? applyCodexSessionPermissionPolicy({
				appServer: runtime,
				permissionMode,
				sessionRoot: entry?.sessionRoot,
				defaultRoot: resolveAgentWorkspaceDir(cfg, agentId, env),
				pluginConfig,
				requirementsToml,
				execMode: execPolicy.mode,
				canUseAutoReview: canUseCodexModelBackedApprovalsReviewerForModel({
					...context,
					homeScope: runtime.start.homeScope,
					codexArgs: runtime.start.args
				})
			}) : runtime;
			return effective.networkProxy ? codexNetworkProxyFileSystemMode(pluginConfig.appServer?.networkProxy?.baseProfile, effective.sandbox) === "write" : effective.sandbox === "workspace-write";
		}
		if ((!params.localAgentIds || params.localAgentIds.includes(agentId)) && eligible() || params.localAgentIds && await params.hasLocalSession?.(agentId, ({ entry, sessionKey }) => eligible(entry, sessionKey))) {
			const resolved = await select(resolveCodexAppServerStartOptionsForAgent({
				startOptions: start,
				agentDir,
				env
			}));
			if (resolved) return {
				status: "selected",
				start: resolved
			};
		}
	}
	if (!params.localAgentIds && cfg.plugins?.entries?.codex?.enabled === true && pluginConfig.sessionCatalog?.enabled !== false) {
		const resolved = await select({
			...start,
			managedCommandOrder: "package-only"
		});
		if (resolved) return {
			status: "selected",
			start: resolved
		};
	}
	return {
		status: "skipped",
		reason: hadCandidate ? "Only desktop-owned Codex commands are configured." : params.localAgentIds ? "No local Codex agent or session uses workspace-write." : "No local Codex runtime is configured."
	};
}
export { resolveCodexDoctorStartOptions as t };
