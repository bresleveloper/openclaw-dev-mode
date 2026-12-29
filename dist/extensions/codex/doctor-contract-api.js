import { i as CODEX_APP_SERVER_BINDING_NAMESPACE, r as CODEX_APP_SERVER_BINDING_MAX_ENTRIES } from "./.setup/session-binding-meta-BDx--jZY.mjs";
import { asNullableRecord, asOptionalRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
import { createHash } from "node:crypto";
import path from "node:path";
import { statSync } from "node:fs";
import { resolveConfigDir, resolveUserPath } from "openclaw/plugin-sdk/text-utility-runtime";
import { setImmediate } from "node:timers/promises";
// extensions/codex/src/migration/session-binding-orphans.ts
const PAGE_SIZE = 512;
const KEY_PREFIXES = ["session-key:", "session:"];
function readActiveLinkIdentity(row, prefix) {
	const agentId = row.key.slice(prefix.length).split(":", 1)[0];
	const stored = asOptionalRecord(row.value);
	const sessionId = typeof stored?.sessionId === "string" ? stored.sessionId.trim() : "";
	return stored?.state === "active" && agentId && sessionId ? `${agentId}\0${sessionId}` : void 0;
}
function readBindingCandidate(row, prefix) {
	const identity = /^([a-z0-9][a-z0-9_-]{0,63}):(.+)$/u.exec(row.key.slice(prefix.length));
	if (!identity) return;
	const agentId = identity[1];
	const keyIdentity = identity[2];
	const stored = asOptionalRecord(row.value);
	const sessionId = typeof stored?.sessionId === "string" ? stored.sessionId.trim() : "";
	const stable = prefix === "session-key:";
	if (!stored || stored.version !== 1 || !sessionId || (stable ? !/^[A-Za-z0-9_-]{43}$/u.test(keyIdentity) : sessionId !== keyIdentity)) return;
	if (stored.state === "cleared") {
		if (stored.binding !== void 0 || stored.retired !== void 0 && stored.retired !== true) return;
	} else if (stored.state === "active") {
		const binding = asOptionalRecord(stored.binding);
		if (!binding || typeof binding.threadId !== "string" || !binding.threadId.trim() || typeof binding.cwd !== "string" || binding.connectionScope !== void 0 || binding.supervisionSourceThreadId !== void 0 || binding.pendingSupervisionBranch !== void 0 || stored.retired !== void 0) return;
	} else return;
	if (stored.lease !== void 0) {
		const lease = asOptionalRecord(stored.lease);
		if (!lease || typeof lease.token !== "string" || !lease.token.trim() || typeof lease.expiresAt !== "number" || !Number.isFinite(lease.expiresAt) || lease.expiresAt > Date.now()) return;
	}
	return {
		row,
		agentId,
		sessionId,
		stable
	};
}
async function* iterateOrphanBindingPages({ context }, activeLinks) {
	const readPage = context.readPluginStateEntriesInKeyRange;
	const readEvidence = context.readSessionIdentityEvidenceBatch;
	if (!readPage || !readEvidence) return;
	for (const prefix of KEY_PREFIXES) {
		let after;
		while (true) {
			const rows = readPage(CODEX_APP_SERVER_BINDING_NAMESPACE, {
				prefix,
				...after ? { after } : {},
				limit: PAGE_SIZE
			});
			if (rows.length === 0) break;
			after = rows.at(-1)?.key;
			for (const row of rows) {
				const identity = readActiveLinkIdentity(row, prefix);
				if (identity) activeLinks.set(identity, (activeLinks.get(identity) ?? 0) + 1);
			}
			const candidates = rows.flatMap((row) => {
				const candidate = readBindingCandidate(row, prefix);
				return candidate ? [candidate] : [];
			});
			if (candidates.length > 0) {
				const identities = new Map(candidates.map(({ agentId, sessionId }) => [`${agentId}\0${sessionId}`, {
					agentId,
					sessionId
				}]));
				const evidence = new Map((await readEvidence([...identities.values()])).map((owner) => [`${owner.agentId}\0${owner.sessionId}`, owner]));
				const stale = [];
				const recovered = [];
				for (const { row, agentId, sessionId, stable } of candidates) {
					const identity = `${agentId}\0${sessionId}`;
					const owner = evidence.get(identity);
					if (!owner || owner.state === "unknown") continue;
					if (owner.state !== "current") {
						stale.push(row);
						continue;
					}
					if (!stable) continue;
					const key = `session-key:${agentId}:${createHash("sha256").update(owner.sessionKey).digest("base64url")}`;
					if (row.key === key) continue;
					const recoveredKey = `agent:${agentId}:recovered:${sessionId}`.toLowerCase();
					if (owner.sessionKey.toLowerCase() === recoveredKey && readActiveLinkIdentity(row, prefix)) recovered.push({
						row,
						identity,
						key
					});
					else stale.push(row);
				}
				if (stale.length > 0 || recovered.length > 0) yield {
					stale,
					recovered
				};
			}
			if (rows.length < PAGE_SIZE) break;
			await setImmediate();
		}
	}
}
function selectRestorableLinks({ context }, recovered, activeLinks) {
	return recovered.filter(({ identity, key }) => activeLinks.get(identity) === 1 && context.readPluginStateEntriesInKeyRange?.("app-server-thread-bindings", {
		prefix: key,
		limit: 1
	}).length === 0);
}
const codexOrphanedSessionBindingMigration = {
	id: "codex-app-server-orphaned-session-bindings",
	label: "Codex app-server orphaned session bindings",
	doctorOnly: true,
	phase: "after-session-repair",
	collectBackupResources: () => [],
	async detectLegacyState(params) {
		const activeLinks = /* @__PURE__ */ new Map();
		const recovered = [];
		let orphaned = false;
		for await (const page of iterateOrphanBindingPages(params, activeLinks)) {
			orphaned ||= page.stale.length > 0;
			recovered.push(...page.recovered);
		}
		const preview = [...orphaned ? ["- Codex app-server bindings: remove orphaned session ownership"] : [], ...selectRestorableLinks(params, recovered, activeLinks).length > 0 ? ["- Codex app-server bindings: restore thread links for recovered sessions"] : []];
		return preview.length > 0 ? { preview } : null;
	},
	async migrateLegacyState(params) {
		const remove = params.context.deletePluginStateEntriesIfUnchanged;
		if (!remove) return {
			changes: [],
			warnings: ["Codex session binding repair requires locked SQLite maintenance ownership"]
		};
		let deleted = 0;
		let changed = 0;
		let restored = 0;
		const activeLinks = /* @__PURE__ */ new Map();
		const recovered = [];
		for await (const page of iterateOrphanBindingPages(params, activeLinks)) {
			recovered.push(...page.recovered);
			if (page.stale.length > 0) {
				const result = remove(CODEX_APP_SERVER_BINDING_NAMESPACE, page.stale);
				deleted += result.deleted;
				changed += result.changed;
			}
		}
		const restorable = selectRestorableLinks(params, recovered, activeLinks);
		if (restorable.length > 0) {
			const store = params.context.openPluginStateKeyedStore({
				namespace: CODEX_APP_SERVER_BINDING_NAMESPACE,
				maxEntries: CODEX_APP_SERVER_BINDING_MAX_ENTRIES,
				overflowPolicy: "reject-new"
			});
			for (const { row, key } of restorable) try {
				if (await store.registerIfAbsent(key, row.value)) {
					restored += 1;
					changed += remove(CODEX_APP_SERVER_BINDING_NAMESPACE, [row]).changed;
				}
			} catch (error) {
				if (asOptionalRecord(error)?.code !== "PLUGIN_STATE_LIMIT_EXCEEDED") throw error;
				const removal = remove(CODEX_APP_SERVER_BINDING_NAMESPACE, [row]);
				changed += removal.changed;
				if (removal.deleted === 0) continue;
				try {
					await store.register(key, row.value);
					restored += 1;
				} catch (moveError) {
					await store.register(row.key, row.value);
					throw moveError;
				}
			}
		}
		return {
			changes: [...restored > 0 ? [`Restored ${restored} Codex app-server thread link(s) for recovered sessions`] : [], ...deleted > 0 ? [`Removed ${deleted} orphaned Codex app-server session binding(s)`] : []],
			warnings: changed > 0 ? [`Preserved ${changed} Codex app-server session binding(s) changed during repair`] : []
		};
	}
};
// extensions/codex/doctor-contract-api.ts
function isStaleManagedCodexGenerationCommand(command) {
	if (typeof command !== "string") return false;
	const trimmed = command.trim();
	if (!path.isAbsolute(trimmed) && !/^~[/\\]/u.test(trimmed)) return false;
	if (trimmed.split(path.sep === "\\" ? /[/\\]/u : "/").includes("..")) return false;
	try {
		const projectsDir = path.join(resolveConfigDir(process.env), "npm", "projects");
		const [name, child] = path.relative(projectsDir, resolveUserPath(trimmed)).split(path.sep);
		if (!name || !child || !/^openclaw-codex-8902d781d4__openclaw-generation__g-[a-f0-9]{16}$/u.test(name)) return false;
		statSync(path.join(projectsDir, name));
	} catch (error) {
		const code = asNullableRecord(error)?.code;
		return code === "ENOENT" || code === "ENOTDIR";
	}
	return false;
}
function hasRetiredDynamicToolsProfile(value) {
	return Object.hasOwn(asNullableRecord(value) ?? {}, "codexDynamicToolsProfile");
}
function hasRetiredCyberFailoverModel(value) {
	return Object.hasOwn(asNullableRecord(value) ?? {}, "model");
}
function hasLegacyPluginDestructivePolicy(value) {
	const codexPlugins = asNullableRecord(value);
	if (!codexPlugins) return false;
	if (codexPlugins.allow_destructive_actions === "on-request") return true;
	const plugins = asNullableRecord(codexPlugins.plugins);
	return Object.values(plugins ?? {}).some((plugin) => asNullableRecord(plugin)?.allow_destructive_actions === "on-request");
}
function hasRetiredApprovalPolicy(value) {
	const approvalPolicy = asNullableRecord(value)?.approvalPolicy;
	return approvalPolicy === "on-failure" || approvalPolicy === "untrusted";
}
function hasBlankNetworkProxyOptionalFields(value) {
	const appServer = asNullableRecord(value);
	const networkProxy = asNullableRecord(appServer?.networkProxy);
	return networkProxy?.enabled === true && [networkProxy.profileName, appServer?.remoteWorkspaceRoot].some((field) => typeof field === "string" && !field.trim());
}
const RETIRED_TURN_IDLE_TIMEOUT_KEYS = [
	"turnCompletionIdleTimeoutMs",
	"turnAssistantCompletionIdleTimeoutMs",
	"postToolRawAssistantCompletionIdleTimeoutMs"
];
function hasRetiredTurnIdleTimeout(value) {
	const appServer = asNullableRecord(value);
	return appServer !== null && RETIRED_TURN_IDLE_TIMEOUT_KEYS.some((key) => Object.hasOwn(appServer, key));
}
function hasRetiredLoopDetectionRelay(value) {
	return Object.hasOwn(asNullableRecord(value) ?? {}, "loopDetectionPreToolUseRelay");
}
const legacyConfigRules = [
	{
		path: [
			"plugins",
			"entries",
			"codex",
			"config",
			"appServer",
			"cyberFailover"
		],
		message: "plugins.entries.codex.config.appServer.cyberFailover.model is retired; automatic cyber-policy retries use the active model through approved Daybreak access. Run \"openclaw doctor --fix\" to remove it.",
		match: hasRetiredCyberFailoverModel
	},
	{
		path: [
			"plugins",
			"entries",
			"codex",
			"config"
		],
		message: "plugins.entries.codex.config.codexDynamicToolsProfile is retired; Codex app-server always keeps Codex-native workspace tools native. Run \"openclaw doctor --fix\".",
		match: hasRetiredDynamicToolsProfile
	},
	{
		path: [
			"plugins",
			"entries",
			"codex",
			"config",
			"codexPlugins"
		],
		message: "plugins.entries.codex.config.codexPlugins.allow_destructive_actions=\"on-request\" was renamed to \"auto\". Run \"openclaw doctor --fix\".",
		match: hasLegacyPluginDestructivePolicy
	},
	{
		path: [
			"plugins",
			"entries",
			"codex",
			"config",
			"appServer"
		],
		message: "plugins.entries.codex.config.appServer.approvalPolicy values \"on-failure\" and \"untrusted\" are retired; use \"on-request\". Run \"openclaw doctor --fix\".",
		match: hasRetiredApprovalPolicy
	},
	{
		path: [
			"plugins",
			"entries",
			"codex",
			"config",
			"appServer"
		],
		message: "Codex app-server turn idle timeouts are retired; native Codex owns provider liveness and turn completion. The existing agents.defaults.timeoutSeconds run limit remains unchanged. Run \"openclaw doctor --fix\" to remove the old settings.",
		match: hasRetiredTurnIdleTimeout
	},
	{
		path: [
			"plugins",
			"entries",
			"codex",
			"config",
			"appServer"
		],
		message: "plugins.entries.codex.config.appServer.loopDetectionPreToolUseRelay is retired; OpenClaw no longer runs loop detection from Codex PreToolUse hooks. Run \"openclaw doctor --fix\" to remove it.",
		match: hasRetiredLoopDetectionRelay
	},
	{
		path: [
			"plugins",
			"entries",
			"codex",
			"config",
			"appServer"
		],
		message: "Blank plugins.entries.codex.config.appServer.networkProxy.profileName or appServer.remoteWorkspaceRoot must be removed to use the defaults with network restrictions. Run \"openclaw doctor --fix\".",
		match: hasBlankNetworkProxyOptionalFields
	}
];
function normalizeCompatibilityConfig({ cfg }) {
	const rawEntry = asNullableRecord(cfg.plugins?.entries?.codex);
	const rawPluginConfig = asNullableRecord(rawEntry?.config);
	const rawCodexPlugins = asNullableRecord(rawPluginConfig?.codexPlugins);
	const rawAppServer = asNullableRecord(rawPluginConfig?.appServer);
	const hasStaleManagedCodexGenerationCommand = isStaleManagedCodexGenerationCommand(rawAppServer?.command);
	if (!rawPluginConfig || !hasRetiredDynamicToolsProfile(rawPluginConfig) && !hasLegacyPluginDestructivePolicy(rawCodexPlugins) && !hasRetiredApprovalPolicy(rawAppServer) && !hasRetiredTurnIdleTimeout(rawAppServer) && !hasRetiredLoopDetectionRelay(rawAppServer) && !hasRetiredCyberFailoverModel(rawAppServer?.cyberFailover) && !hasBlankNetworkProxyOptionalFields(rawAppServer) && !hasStaleManagedCodexGenerationCommand) return {
		config: cfg,
		changes: []
	};
	const nextConfig = structuredClone(cfg);
	const nextPluginConfig = nextConfig.plugins.entries.codex.config;
	const changes = [];
	if (hasRetiredDynamicToolsProfile(nextPluginConfig)) {
		delete nextPluginConfig.codexDynamicToolsProfile;
		changes.push("Removed retired plugins.entries.codex.config.codexDynamicToolsProfile; Codex app-server always keeps Codex-native workspace tools native.");
	}
	const nextCodexPlugins = asNullableRecord(nextPluginConfig.codexPlugins);
	if (hasLegacyPluginDestructivePolicy(nextCodexPlugins)) {
		if (nextCodexPlugins?.allow_destructive_actions === "on-request") nextCodexPlugins.allow_destructive_actions = "auto";
		const nextPluginPolicies = asNullableRecord(nextCodexPlugins?.plugins);
		for (const plugin of Object.values(nextPluginPolicies ?? {})) {
			const nextPlugin = asNullableRecord(plugin);
			if (nextPlugin?.allow_destructive_actions === "on-request") nextPlugin.allow_destructive_actions = "auto";
		}
		changes.push("Renamed plugins.entries.codex.config.codexPlugins allow_destructive_actions=\"on-request\" values to \"auto\".");
	}
	const nextAppServer = asNullableRecord(nextPluginConfig.appServer);
	if (nextAppServer && hasStaleManagedCodexGenerationCommand) {
		delete nextAppServer.command;
		changes.push("Removed plugins.entries.codex.config.appServer.command; it pointed into an OpenClaw-managed Codex plugin generation that no longer exists. Without it, stdio Codex app-server starts use managed binary selection (or OPENCLAW_CODEX_APP_SERVER_BIN when set).");
	}
	const nextCyberFailover = asNullableRecord(nextAppServer?.cyberFailover);
	if (nextCyberFailover && hasRetiredCyberFailoverModel(nextCyberFailover)) {
		delete nextCyberFailover.model;
		changes.push("Removed retired plugins.entries.codex.config.appServer.cyberFailover.model; automatic cyber-policy retries use the active model through approved Daybreak access. Existing mode and cooloffMs settings were not changed.");
	}
	if (nextAppServer && hasRetiredTurnIdleTimeout(nextAppServer)) {
		for (const key of RETIRED_TURN_IDLE_TIMEOUT_KEYS) if (Object.hasOwn(nextAppServer, key)) {
			delete nextAppServer[key];
			changes.push(`Removed retired plugins.entries.codex.config.appServer.${key}; native Codex owns provider liveness and turn completion. agents.defaults.timeoutSeconds was not changed.`);
		}
	}
	if (nextAppServer && hasRetiredLoopDetectionRelay(nextAppServer)) {
		delete nextAppServer.loopDetectionPreToolUseRelay;
		changes.push("Removed retired plugins.entries.codex.config.appServer.loopDetectionPreToolUseRelay; the tool repeat guard runs in the OpenClaw agent loop.");
	}
	if (nextAppServer && hasBlankNetworkProxyOptionalFields(nextAppServer)) {
		const nextNetworkProxy = asNullableRecord(nextAppServer.networkProxy);
		for (const [target, key, configPath] of [[
			nextNetworkProxy,
			"profileName",
			"networkProxy.profileName"
		], [
			nextAppServer,
			"remoteWorkspaceRoot",
			"remoteWorkspaceRoot"
		]]) if (target && typeof target[key] === "string" && !target[key].trim()) {
			delete target[key];
			changes.push(`Removed blank plugins.entries.codex.config.appServer.${configPath}; the default now applies.`);
		}
	}
	if (nextAppServer && hasRetiredApprovalPolicy(nextAppServer)) {
		nextAppServer.approvalPolicy = "on-request";
		changes.push("Renamed retired plugins.entries.codex.config.appServer.approvalPolicy to \"on-request\".");
	}
	return {
		config: nextConfig,
		changes
	};
}
const stateMigrations = [
	{
		id: "codex-app-server-sidecars-to-plugin-state",
		label: "Codex app-server thread bindings",
		collectBackupResources: async (params) => (await import("./.setup/session-binding-sidecars-o5T5mNZk.mjs")).collectLegacySessionBindingBackupResources(params),
		detectLegacyState: async (params) => (await import("./.setup/session-binding-sidecars-o5T5mNZk.mjs")).detectLegacySessionBindingSidecars(params),
		migrateLegacyState: async (params) => (await import("./.setup/session-binding-sidecars-o5T5mNZk.mjs")).migrateLegacySessionBindingSidecars(params)
	},
	{
		id: "codex-native-task-assignments",
		label: "Codex native pending assignments",
		sqliteOnly: { family: "state" },
		collectBackupResources: async (params) => (await import("./.setup/native-task-assignments-S1UvBNB3.mjs")).codexNativeTaskAssignmentMigration.collectBackupResources(params),
		detectLegacyState: async (params) => (await import("./.setup/native-task-assignments-S1UvBNB3.mjs")).codexNativeTaskAssignmentMigration.detectLegacyState(params),
		migrateLegacyState: async (params) => (await import("./.setup/native-task-assignments-S1UvBNB3.mjs")).codexNativeTaskAssignmentMigration.migrateLegacyState(params)
	},
	{
		id: "codex-native-assignment-repair",
		label: "Codex native pending assignment repair",
		doctorOnly: true,
		phase: "after-session-repair",
		collectBackupResources: () => [],
		detectLegacyState: async (params) => (await import("./.setup/native-assignment-repair-r0G3bnzT.mjs")).codexNativeAssignmentRepair.detectLegacyState(params),
		migrateLegacyState: async (params) => (await import("./.setup/native-assignment-repair-r0G3bnzT.mjs")).codexNativeAssignmentRepair.migrateLegacyState(params)
	},
	codexOrphanedSessionBindingMigration
];
export { legacyConfigRules, normalizeCompatibilityConfig, stateMigrations };
