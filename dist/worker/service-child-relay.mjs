import { createRequire } from "node:module";
import childProcess from "node:child_process";
import fs, { closeSync, createWriteStream, existsSync, openSync, readFileSync, readSync, readdirSync } from "node:fs";
import { setTimeout as setTimeout$1 } from "node:timers/promises";
import path, { posix } from "node:path";
import { URL as URL$1, fileURLToPath, pathToFileURL } from "node:url";
import fsp from "node:fs/promises";
import os, { platform } from "node:os";
import { AsyncLocalStorage } from "node:async_hooks";
import { getSystemErrorName, promisify } from "node:util";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __esmMin = (fn, res, err) => () => {
	if (err) throw err[0];
	try {
		return fn && (res = fn(fn = 0)), res;
	} catch (e) {
		throw err = [e], e;
	}
};
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
// node-runtime-env.mjs
function enablesNativeInspectorLogging(value) {
	return Boolean(value && value.replace(/,$/, "").split(",").some((category) => "inspector_server".includes(category.toLowerCase())));
}
function parseNodeOptionsEnvVar(value) {
	const tokens = [];
	let token = "";
	let inQuotes = false;
	const nodeOptions = value ?? "";
	for (let index = 0; index < nodeOptions.length; index += 1) {
		let char = nodeOptions.charAt(index);
		if (char === "\\" && inQuotes) {
			index += 1;
			if (index >= nodeOptions.length) return null;
			char = nodeOptions.charAt(index);
		} else if (char === " " && !inQuotes) {
			if (token.length > 0) {
				tokens.push(token);
				token = "";
			}
			continue;
		} else if (char === "\"") {
			inQuotes = !inQuotes;
			continue;
		}
		token += char;
	}
	if (inQuotes) return null;
	if (token.length > 0) tokens.push(token);
	return tokens;
}
/** Preloads can install module hooks and start an independent compiler/reaper. */
function isNodeStartupHook(arg) {
	return /^(?:--(?:import|require|(?:experimental-)?loader)(?:=|$)|-r)/u.test(arg.replaceAll("_", "-"));
}
function hasNodeStartupHooks(execArgv, nodeOptions) {
	const envArgs = parseNodeOptionsEnvVar(nodeOptions);
	return envArgs === null || [...execArgv, ...envArgs].some(isNodeStartupHook);
}
/** Dedicated process owners must not inherit the caller's instrumentation loaders. */
function stripNodeStartupHooks(nodeOptions) {
	const args = parseNodeOptionsEnvVar(nodeOptions);
	if (args === null) throw new Error("Invalid NODE_OPTIONS for process owner");
	if (!args.some(isNodeStartupHook)) return nodeOptions;
	const retained = [];
	for (let index = 0; index < args.length; index += 1) {
		const arg = args[index];
		if (isNodeStartupHook(arg)) {
			if (arg === "-r" || arg.startsWith("--") && !arg.includes("=")) index += 1;
		} else retained.push("\"" + arg.replaceAll("\\", "\\\\").replaceAll("\"", "\\\"") + "\"");
	}
	return retained.join(" ");
}
var nativeInspectorLoggingAtStartup;
var init_node_runtime_env = __esmMin((() => {
	nativeInspectorLoggingAtStartup = Symbol.for("openclaw.nativeInspectorLoggingAtStartup");
	if (!Object.hasOwn(globalThis, nativeInspectorLoggingAtStartup)) Object.defineProperty(globalThis, nativeInspectorLoggingAtStartup, { value: enablesNativeInspectorLogging(process.env.NODE_DEBUG_NATIVE) });
})), parentKey, CLI_RESPAWN_PARENT_ENV, inheritedParent;
var init_cli_parent_lifetime = __esmMin((() => {
	parentKey = Symbol.for("openclaw.cliRespawnParent");
	CLI_RESPAWN_PARENT_ENV = "OPENCLAW_CLI_RESPAWN_PARENT";
	inheritedParent = process.env[CLI_RESPAWN_PARENT_ENV];
	delete process.env[CLI_RESPAWN_PARENT_ENV];
	if (inheritedParent === String(process.ppid)) globalThis[parentKey] = { pid: process.ppid };
	`${encodeURIComponent(`
  globalThis[Symbol.for("openclaw.cliRespawnParent")] = { pid: process.ppid };
  process.execArgv = process.execArgv.filter((arg, index, args) =>
    arg !== import.meta.url && !(arg === "--import" && args[index + 1] === import.meta.url));
`)}`;
}));
// cli-invocation.mjs
/** Packaging owns hashes; launch planning consumes only the artifact identity. */
function readStandaloneRuntimeManifest(executable = process.execPath) {
	return readStandaloneManifest({ executable });
}
function projectStandaloneBuildInfo(value) {
	const nonBlank = (text) => typeof text === "string" && text.trim().length > 0;
	const stringList = (items) => Array.isArray(items) && items.every(nonBlank);
	const result = {
		mode: value.mode,
		openclaw: {
			version: value.openclaw.version,
			...nonBlank(value.openclaw.commit) ? { commit: value.openclaw.commit } : {}
		},
		bun: { version: value.bun.version }
	};
	for (const key of [
		"revision",
		"commit",
		"executableSha256"
	]) if (nonBlank(value.bun[key])) result.bun[key] = value.bun[key];
	if (value.build !== void 0) {
		const { id, flavor, pluginSetSha256, moduleGraphSha256 } = value.build;
		if (!nonBlank(id) || !["standard", "support"].includes(flavor) || !/^[a-f0-9]{64}$/.test(pluginSetSha256) || !/^[a-f0-9]{64}$/.test(moduleGraphSha256)) throw new Error("Invalid standalone build provenance");
		result.build = {
			id,
			flavor,
			pluginSetSha256,
			moduleGraphSha256
		};
		if (value.build.debugEntry !== void 0) {
			const entry = value.build.debugEntry;
			if (typeof entry !== "string" || !entry.startsWith("debug/") || entry.includes("\\") || entry.split("/").some((part) => !part || part === "." || part === "..")) throw new Error("Invalid standalone debugger entry");
			result.build.debugEntry = entry;
		}
	}
	if (value.target !== void 0) {
		if (!nonBlank(value.target.platform) || !nonBlank(value.target.arch)) throw new Error("Invalid standalone build target");
		result.target = {
			platform: value.target.platform,
			arch: value.target.arch
		};
	}
	if (value.plugins !== void 0) {
		if (!stringList(value.plugins.embedded) || !stringList(value.plugins.omitted)) throw new Error("Invalid standalone plugin inventory");
		result.plugins = {
			embedded: [...value.plugins.embedded],
			omitted: [...value.plugins.omitted]
		};
	}
	if (value.nativeModules !== void 0) {
		if (!Array.isArray(value.nativeModules) || value.nativeModules.some((item) => !item || !nonBlank(item.name) || !nonBlank(item.version) || !stringList(item.artifacts) || item.qualification !== "unverified" || !nonBlank(item.backend))) throw new Error("Invalid standalone native inventory");
		result.nativeModules = value.nativeModules.map(({ name, version, artifacts, qualification, backend }) => ({
			name,
			version,
			artifacts: [...artifacts],
			qualification,
			backend
		}));
	}
	return result;
}
function readStandaloneManifest({ executable, runtimeRoot, includeBuild = false }) {
	const location = executable ?? runtimeRoot;
	if (!path.isAbsolute(location)) return;
	const root = path.dirname(location);
	const manifestPath = path.join(root, "manifest.json");
	let raw;
	try {
		raw = readFileSync(manifestPath, "utf8");
	} catch (error) {
		if (error?.code === "ENOENT" || error?.code === "ENOTDIR") return;
		throw error;
	}
	let manifest;
	try {
		manifest = JSON.parse(raw);
	} catch (cause) {
		throw new Error(`Invalid standalone runtime manifest: ${manifestPath}`, { cause });
	}
	const nonBlank = (value) => typeof value === "string" && value.trim().length > 0;
	if (manifest?.schemaVersion !== 1 || ![
		"jit",
		"bytecode",
		"aot"
	].includes(manifest.mode) || !nonBlank(manifest.executable?.path) || !nonBlank(manifest.runtime?.path) || !nonBlank(manifest.openclaw?.version) || !nonBlank(manifest.bun?.version)) throw new Error(`Invalid standalone runtime manifest: ${manifestPath}`);
	const executableRelative = path.relative(root, path.resolve(root, manifest.executable.path));
	const sidecarRelative = path.relative(root, path.resolve(root, manifest.runtime.path));
	if (path.isAbsolute(manifest.executable.path) || !executableRelative || executableRelative === ".." || executableRelative.startsWith(`..${path.sep}`) || executable && path.resolve(root, manifest.executable.path) !== path.resolve(executable) || runtimeRoot && path.resolve(root, manifest.runtime.path) !== path.resolve(runtimeRoot) || path.isAbsolute(manifest.runtime.path) || !sidecarRelative || sidecarRelative === ".." || sidecarRelative.startsWith(`..${path.sep}`)) throw new Error(`Invalid standalone runtime manifest: ${manifestPath}`);
	return {
		schemaVersion: 1,
		mode: manifest.mode,
		executable: {
			path: manifest.executable.path,
			...nonBlank(manifest.executable.sha256) ? { sha256: manifest.executable.sha256 } : {}
		},
		runtime: {
			path: manifest.runtime.path,
			...nonBlank(manifest.runtime.sha256) ? { sha256: manifest.runtime.sha256 } : {}
		},
		openclaw: {
			version: manifest.openclaw.version,
			...nonBlank(manifest.openclaw.commit) ? { commit: manifest.openclaw.commit } : {}
		},
		bun: { version: manifest.bun.version },
		...includeBuild ? projectStandaloneBuildInfo(manifest) : {}
	};
}
/** The compiler publishes this fact before any embedded module is loaded. */
function getEmbeddedStandaloneRuntimeRoot() {
	const rootUrl = globalThis.__openclawStandaloneRootUrl;
	return typeof rootUrl === "string" ? fileURLToPath(rootUrl) : void 0;
}
/** Image membership comes from the compiler's module inventory, never disk contents. */
function isEmbeddedStandaloneModule(modulePath) {
	const filename = modulePath.startsWith("file:") ? fileURLToPath(modulePath) : modulePath;
	return globalThis.__openclawStandaloneIsEmbeddedModule?.(filename) === true;
}
function resolveStandaloneSidecarRoot(executable = process.execPath) {
	if (executable === process.execPath) {
		const embeddedRoot = getEmbeddedStandaloneRuntimeRoot();
		if (embeddedRoot !== void 0) return embeddedRoot;
	}
	const manifest = readStandaloneRuntimeManifest(executable);
	return manifest ? path.resolve(path.dirname(executable), manifest.runtime.path) : void 0;
}
function isStandaloneRuntimeExecutable(executable = process.execPath) {
	return resolveStandaloneSidecarRoot(executable) !== void 0;
}
/** Startup hooks can own a separate compiler/reaper; source filenames cannot prove that. */
function runtimeHasSourceLoader() {
	if (process.env.BUN_BE_BUN !== "1" && isStandaloneRuntimeExecutable()) return false;
	return hasNodeStartupHooks(process.execArgv, process.env.NODE_OPTIONS);
}
/** A compiled Bun executable needs this mode to execute a disk program as Bun. */
function resolveRuntimeScriptEnv(env) {
	return isStandaloneRuntimeExecutable() ? {
		...env,
		BUN_BE_BUN: "1"
	} : { ...env };
}
var windowsNativeRedirectStartupKey;
var init_cli_invocation = __esmMin((() => {
	init_cli_parent_lifetime();
	init_node_runtime_env();
	windowsNativeRedirectStartupKey = Symbol.for("openclaw.windowsNativeRedirectStartup");
	process.platform === "win32" && !process.versions.bun && (globalThis[windowsNativeRedirectStartupKey] ??= Object.freeze({
		execArgv: Object.freeze([...process.execArgv]),
		appRoot: process.env.OPENCLAW_NATIVE_APP_ROOT,
		stagedRoot: process.env.OPENCLAW_NATIVE_STAGED_ROOT
	}));
}));
// src/infra/runtime-process-manifest.ts
init_cli_invocation();
function createRuntimeProcessEntrypoints(currentModuleUrl) {
	const runtimeProcessEntrypoint = (path, distModulePath = path, extension = ".js", sourceExtension) => ({
		currentModuleUrl,
		sourceModulePath: `src/${path}${sourceExtension ?? ".ts"}`,
		sourceExtension,
		sourceWorkerName: posix.relative("/infra", `/${path}`),
		distWorkerPath: `${distModulePath}${extension}`
	});
	const loaderFreeEntrypoint = (modulePath) => runtimeProcessEntrypoint(modulePath, void 0, void 0, ".mjs");
	return {
		workerThreadLoader: loaderFreeEntrypoint("infra/runtime-worker-loader"),
		launchAgentOperatorDisable: runtimeProcessEntrypoint("daemon/launchd-operator-disable.worker"),
		daemonRuntimeProbe: runtimeProcessEntrypoint("infra/daemon-runtime-probe.entry"),
		pluginToolsServe: runtimeProcessEntrypoint("mcp/plugin-tools-serve"),
		openclawToolsServe: runtimeProcessEntrypoint("mcp/openclaw-tools-serve"),
		mcpLoopbackStdioBridge: runtimeProcessEntrypoint("mcp/loopback-stdio-bridge"),
		repositoryPublicationRestore: loaderFreeEntrypoint("gateway/repository-publication-restore.generated.worker"),
		nodeWorkspacePublicationSnapshot: loaderFreeEntrypoint("node-host/node-worker-publication-snapshot.generated.worker"),
		nodeWorkspaceManifest: loaderFreeEntrypoint("node-host/node-worker-workspace-manifest.generated.worker"),
		nodeWorkspaceGitHistory: loaderFreeEntrypoint("node-host/node-worker-workspace-git-history.generated.worker"),
		doctorDatabaseEngineInspection: runtimeProcessEntrypoint("commands/doctor-database-engine-inspection.worker"),
		doctorDatabaseBloat: runtimeProcessEntrypoint("commands/doctor-db-bloat.worker"),
		backupDatabaseDiscovery: runtimeProcessEntrypoint("infra/backup-database-discovery.worker"),
		sqliteHeaderProbe: runtimeProcessEntrypoint("infra/sqlite-header-probe.worker"),
		databaseBackup: runtimeProcessEntrypoint("snapshot/database-backup.worker"),
		backupGzip: runtimeProcessEntrypoint("infra/backup-gzip.worker"),
		managedHandoffEngine: runtimeProcessEntrypoint("infra/update-managed-service-handoff-engine.worker"),
		updatePostgresState: runtimeProcessEntrypoint("infra/update-candidate-state.postgres.worker"),
		databasePortCommand: runtimeProcessEntrypoint("infra/database-engine/port-command.entry.worker"),
		stallObserver: runtimeProcessEntrypoint("logging/diagnostic-stall-observer.worker"),
		fileLog: runtimeProcessEntrypoint("logging/logger-file.worker"),
		systemCaWarmup: runtimeProcessEntrypoint("gateway/system-ca-warmup.worker"),
		openclawIdTunnel: runtimeProcessEntrypoint("gateway/openclaw-id/tunnel-child/entry"),
		shutdownHardExit: loaderFreeEntrypoint("cli/gateway-cli/shutdown-hard-exit.worker"),
		packageIntegrityHasher: runtimeProcessEntrypoint("infra/package-update-integrity-hasher.worker"),
		packageLocalOverrides: runtimeProcessEntrypoint("infra/package-local-overrides.worker"),
		directoryWatchHost: runtimeProcessEntrypoint("infra/directory-watch-host.worker"),
		directoryWatchParent: runtimeProcessEntrypoint("infra/directory-watch-parent.worker"),
		workspaceQuiescenceAcquire: loaderFreeEntrypoint("gateway/worker-environments/workspace-quiescence-acquire.generated.worker"),
		workspaceQuiescenceRenew: loaderFreeEntrypoint("gateway/worker-environments/workspace-quiescence-renew.generated.worker"),
		workspaceQuiescenceRelease: loaderFreeEntrypoint("gateway/worker-environments/workspace-quiescence-release.generated.worker"),
		packageActivationRecovery: runtimeProcessEntrypoint("infra/package-update-activation-sealed", "package-update-activation-recovery", ".mjs"),
		managedHandoffPostgresBridge: runtimeProcessEntrypoint("infra/update-managed-service-handoff-postgres.worker", "managed-handoff-postgres-bridge.worker", ".mjs"),
		managedHandoffRuntime: runtimeProcessEntrypoint("infra/update-managed-service-handoff-sealed", "managed-handoff-runtime", ".mjs"),
		sqliteVector: runtimeProcessEntrypoint("infra/database-engine/sqlite-vector.child"),
		postgresBridge: runtimeProcessEntrypoint("infra/postgres-sync/bridge.worker"),
		secretEgressProxy: runtimeProcessEntrypoint("secrets/egress-proxy/proxy.worker"),
		codeModeNode: runtimeProcessEntrypoint("agents/code-mode-node.worker"),
		cronReadOnly: runtimeProcessEntrypoint("cron/store/read-only.worker"),
		stateRead: runtimeProcessEntrypoint("state/openclaw-state-read.worker"),
		workerNativeLifecycle: runtimeProcessEntrypoint("infra/worker-native-lifecycle.worker"),
		sharedWorkerHost: runtimeProcessEntrypoint("infra/shared-worker-host.worker"),
		spawnBroker: runtimeProcessEntrypoint("process/spawn-broker/worker"),
		cronStreamMatcher: runtimeProcessEntrypoint("gateway/cron-stream-matcher.worker"),
		controlUiFile: runtimeProcessEntrypoint("gateway/control-ui-file.worker"),
		publicSessionCard: runtimeProcessEntrypoint("gateway/control-ui-public-session-card.worker"),
		nodeBootstrapArtifact: runtimeProcessEntrypoint("gateway/worker-environments/node-bootstrap-artifact.worker"),
		workspaceFileHash: runtimeProcessEntrypoint("gateway/worker-environments/workspace-file-hash.worker"),
		nativeHookRelayClient: runtimeProcessEntrypoint("agents/harness/native-hook-relay-client.worker"),
		computerHost: runtimeProcessEntrypoint("gateway/desktop/computer.worker"),
		imageProcessor: runtimeProcessEntrypoint("media/image-processor.worker"),
		fileToolPlanning: runtimeProcessEntrypoint("agents/sessions/tools/file-tool-planning.worker"),
		fileToolRead: runtimeProcessEntrypoint("agents/sessions/tools/read-file.worker"),
		attachmentProcessor: runtimeProcessEntrypoint("media/attachment-processor.worker"),
		widgetScriptSyntax: runtimeProcessEntrypoint("canvas/widget-script-syntax.worker"),
		gitOperations: runtimeProcessEntrypoint("infra/git-operation.worker"),
		gitPackCleanup: runtimeProcessEntrypoint("agents/worktrees/git-pack-cleanup.worker"),
		fsSafeCopy: runtimeProcessEntrypoint("infra/fs-safe-copy.worker"),
		execRealpath: runtimeProcessEntrypoint("infra/exec-realpath.worker"),
		sharedStateStore: runtimeProcessEntrypoint("state/openclaw-state.worker"),
		clientCredentials: runtimeProcessEntrypoint("infra/client-credential.worker"),
		secretFileRead: runtimeProcessEntrypoint("infra/secret-file-read.worker"),
		ttsPreferences: runtimeProcessEntrypoint("tts/tts-settings-write.worker"),
		authProfileInlineUsage: runtimeProcessEntrypoint("agents/auth-profiles/inline-usage.worker"),
		pluginModelCatalogRead: runtimeProcessEntrypoint("agents/plugin-model-catalog-read.worker"),
		pluginModelCatalogCredentials: runtimeProcessEntrypoint("agents/plugin-model-catalog.worker"),
		pluginCaptureNativeResource: runtimeProcessEntrypoint("plugins/plugin-capture-native-resource"),
		pluginMetadataReaders: runtimeProcessEntrypoint("plugins/plugin-metadata-readers.runtime", "plugin-metadata-readers.runtime"),
		containerEnvFileResource: runtimeProcessEntrypoint("infra/container-env-file.resource"),
		pluginGenerationPreparation: runtimeProcessEntrypoint("plugins/plugin-generation-preparation.worker"),
		agentDatabaseExecution: runtimeProcessEntrypoint("state/openclaw-agent-execution.worker"),
		workspaceMemory: runtimeProcessEntrypoint("worker/memory-worker-entry", "agents/workspace-memory.worker"),
		localAgentAvatar: runtimeProcessEntrypoint("agents/identity-avatar-file.worker"),
		identityFile: runtimeProcessEntrypoint("agents/identity-file.worker"),
		workspaceSkills: runtimeProcessEntrypoint("worker/skills-worker-entry", "agents/workspace-skills.worker"),
		skillsDiscovery: runtimeProcessEntrypoint("skills/runtime/discovery.worker"),
		boardStore: runtimeProcessEntrypoint("boards/sqlite-board-store.worker"),
		progressCardStore: runtimeProcessEntrypoint("session-cards/progress-card-store.worker"),
		sessionSharingStore: runtimeProcessEntrypoint("config/sessions/session-sharing-store.worker"),
		sessionForkDomain: runtimeProcessEntrypoint("config/sessions/session-fork-domain.worker"),
		sessionGoalOperations: runtimeProcessEntrypoint("config/sessions/goals-operations.worker"),
		sessionLifecyclePlanningDomain: runtimeProcessEntrypoint("config/sessions/session-lifecycle-projection.worker"),
		sessionMessageRewriteDomain: runtimeProcessEntrypoint("config/sessions/session-message-rewrite.worker"),
		sessionDiskBudget: runtimeProcessEntrypoint("config/sessions/disk-budget.worker"),
		contextEngineTurnOutbox: runtimeProcessEntrypoint("agents/harness/context-engine-turn-outbox.worker"),
		sqliteStore: runtimeProcessEntrypoint("infra/sqlite-store.worker"),
		sqliteWriterAdmission: runtimeProcessEntrypoint("infra/sqlite-writer-admission.worker"),
		agentSchemaInspection: runtimeProcessEntrypoint("state/openclaw-agent-schema-inspection.worker"),
		stateMigrationSnapshot: runtimeProcessEntrypoint("infra/state-migrations.snapshot.worker"),
		githubExec: runtimeProcessEntrypoint("agents/github-exec-launcher"),
		shellSnapshotEnvironment: runtimeProcessEntrypoint("agents/shell-snapshot-env.worker"),
		sqliteReadOnly: runtimeProcessEntrypoint("infra/sqlite-readonly-location.worker"),
		sqliteSnapshotStaging: runtimeProcessEntrypoint("infra/sqlite-snapshot-staging.worker"),
		sqliteReadOnlyNativeResource: runtimeProcessEntrypoint("infra/sqlite-readonly-native-resource"),
		sqliteSourceRevision: runtimeProcessEntrypoint("infra/sqlite-source-revision.worker"),
		sqliteIntegrity: runtimeProcessEntrypoint("infra/sqlite-integrity.worker"),
		sqliteCloseProbe: runtimeProcessEntrypoint("infra/bun-sqlite-close-probe.worker"),
		preparedModelCatalog: runtimeProcessEntrypoint("agents/prepared-model-catalog.worker"),
		providerPromptState: runtimeProcessEntrypoint("agents/embedded-agent-runner/provider-prompt-state.worker"),
		retiredWorktreeCleanup: runtimeProcessEntrypoint("agents/worktrees/retired-worktree-cleanup.worker"),
		updateNativeGate: runtimeProcessEntrypoint("cli/update-cli/update-command-native-gate.worker"),
		updateStateSizes: runtimeProcessEntrypoint("infra/update-state-sizes.entry"),
		updateRepair: runtimeProcessEntrypoint("infra/update-repair.worker"),
		immutableBuild: runtimeProcessEntrypoint("infra/update-immutable-build.worker"),
		updateMigratedFinalize: runtimeProcessEntrypoint("infra/update-migrated-finalize.worker"),
		updateConfigProjection: runtimeProcessEntrypoint("infra/update-config-projection.worker"),
		updateAutomaticCleanup: runtimeProcessEntrypoint("infra/update-automatic-cleanup.worker"),
		updateCandidateState: runtimeProcessEntrypoint("infra/update-candidate-state.worker"),
		doctorLint: runtimeProcessEntrypoint("commands/doctor-lint.worker"),
		doctor: runtimeProcessEntrypoint("commands/doctor.worker"),
		databaseVerify: runtimeProcessEntrypoint("state/openclaw-database-verify.worker"),
		stateOwnership: runtimeProcessEntrypoint("state/openclaw-state-ownership.worker"),
		stateLeaseHeartbeat: runtimeProcessEntrypoint("state/openclaw-state-lease-heartbeat.worker"),
		gatewayStateOwnerHeartbeat: runtimeProcessEntrypoint("infra/gateway-state-owner-heartbeat.worker"),
		sessionTranscriptArchive: runtimeProcessEntrypoint("config/sessions/session-accessor.sqlite-archive.worker"),
		sessionTranscript: runtimeProcessEntrypoint("config/sessions/session-transcript.worker"),
		usageOverview: runtimeProcessEntrypoint("infra/session-cost-usage-overview-report.worker"),
		workerTranscriptCommit: runtimeProcessEntrypoint("gateway/worker-environments/transcript-commit.worker"),
		sessionManagerMetadata: runtimeProcessEntrypoint("agents/sessions/session-manager-metadata.worker"),
		sessionTranscriptProjectionPublication: runtimeProcessEntrypoint("config/sessions/session-transcript-projection-publication.worker"),
		sessionTranscriptActiveFactsBackfill: runtimeProcessEntrypoint("config/sessions/session-transcript-active-facts-backfill.worker"),
		sessionTranscriptReports: runtimeProcessEntrypoint("config/sessions/session-accessor.sqlite-transcript-reports.worker"),
		sessionTranscriptReconcile: runtimeProcessEntrypoint("config/sessions/session-transcript-reconcile.worker"),
		tailscaleRouteOwner: runtimeProcessEntrypoint("infra/tailscale-route-owner.worker"),
		serviceChildRelay: runtimeProcessEntrypoint("process/supervisor/service-child-relay"),
		terminalPty: runtimeProcessEntrypoint("process/terminal-pty-worker"),
		serviceChildGroupAnchor: runtimeProcessEntrypoint("process/supervisor/service-child-group-anchor"),
		serviceChildWindowsJobAnchor: runtimeProcessEntrypoint("process/supervisor/service-child-windows-job-anchor"),
		bunSqliteLibrary: runtimeProcessEntrypoint("infra/bun-sqlite-library")
	};
}
function pluginRuntimeProcess(plugin, owner, worker) {
	return {
		plugin,
		ownerSource: `extensions/${plugin}/${owner}.ts`,
		sourceWorkerName: worker,
		distWorkerPath: `extensions/${plugin}/${worker}.js`,
		package: {
			name: `@openclaw/${plugin}`,
			distWorkerPath: `${worker}.js`
		}
	};
}
({ ...pluginRuntimeProcess("browser", "native-host-entry", "native-host-entry") }), { ...pluginRuntimeProcess("browser", "native-host-entry", "relay-daemon-entry") }, { ...pluginRuntimeProcess("browser", "profile-filesystem", "profile-filesystem.worker") }, { ...pluginRuntimeProcess("browser", "setup-entry", "setup-entry") }, { ...pluginRuntimeProcess("code-mode-quickjs", "src/executor", "src/code-mode.worker") }, pluginRuntimeProcess("codex", "stdio-worker-entrypoint", "stdio.worker"), pluginRuntimeProcess("codex", "catalog-page-worker-entrypoint", "catalog-page.worker"), pluginRuntimeProcess("codex", "session-history-worker-entrypoint", "session-history.worker"), { ...pluginRuntimeProcess("discord", "src/voice/audio-worker-thread", "src/voice/audio-worker.runtime") }, { ...pluginRuntimeProcess("document-extract", "document-extractor-worker-entrypoint", "document-extractor.worker") }, { ...pluginRuntimeProcess("web-readability", "web-content-extractor-worker.runtime", "web-content-extractor.worker") }, { ...pluginRuntimeProcess("file-transfer", "src/node-host/dir-fetch-archive", "src/node-host/dir-fetch-archive.worker") }, { ...pluginRuntimeProcess("file-transfer", "src/node-host/dir-list-worker-command", "src/node-host/dir-list.worker") }, { ...pluginRuntimeProcess("imessage", "src/chat-db", "src/chat-db.worker") }, { ...pluginRuntimeProcess("knowledge", "src/registry-client", "src/registry-worker") }, { ...pluginRuntimeProcess("knowledge", "src/storage-client", "src/storage-worker") }, { ...pluginRuntimeProcess("memory-core", "src/memory/manager-cpu-entrypoints", "src/memory/manager-search.worker") }, { ...pluginRuntimeProcess("memory-core", "src/memory/manager-cpu-entrypoints", "src/memory/manager-index.worker") }, { ...pluginRuntimeProcess("memory-core", "src/memory/manager-cpu-entrypoints", "src/memory/manager-publication.worker") }, { ...pluginRuntimeProcess("memory-core", "src/memory/manager-cpu-entrypoints", "src/standing-intents.worker") }, { ...pluginRuntimeProcess("memory-core", "src/memory/manager-cpu-entrypoints", "src/memory-entry-origins.worker") }, pluginRuntimeProcess("memory-lancedb", "memory-stats-entrypoint", "memory-stats.worker"), { ...pluginRuntimeProcess("memory-wiki", "src/query-reader", "src/query-reader.worker") }, { ...pluginRuntimeProcess("openai", "realtime-quicksilver-peer.runtime", "realtime-quicksilver-audio.worker") }, { ...pluginRuntimeProcess("openai", "realtime-quicksilver-socket", "realtime-quicksilver-socket.worker") }, { ...pluginRuntimeProcess("qa-lab", "src/execution-identity-storage-inspection", "src/execution-identity-storage-inspection.worker") }, { ...pluginRuntimeProcess("telegram", "src/telegram-ingress-worker", "src/telegram-ingress-worker.runtime") }, { ...pluginRuntimeProcess("telegram", "src/widgets/widget-check", "src/widgets/widget-check.worker") }, pluginRuntimeProcess("onnx", "index", "src/inference.worker"), pluginRuntimeProcess("team-reports", "index", "src/store.worker"), pluginRuntimeProcess("team-reports", "index", "src/run.worker"), pluginRuntimeProcess("logbook", "index", "src/store.worker"), pluginRuntimeProcess("workboard", "index", "src/sqlite-store.worker");
const runtimeProcessSealedManifest = {
	managedHandoff: {
		ownerSource: "src/infra/update-managed-service-handoff-sealed.ts",
		entries: [["postgresBridge", "managedHandoffPostgresBridge"]]
	},
	worker: {
		ownerSource: "src/worker/worker-deploy-runtime.ts",
		entries: [
			["clientCredentials", "client-credential.worker"],
			["codeModeNode", "code-mode-node.worker"],
			["stateRead", "openclaw-state-read.worker"],
			["workerNativeLifecycle", "worker-native-lifecycle.worker"],
			["fileLog", "file-log.worker"],
			["fileToolPlanning", "file-tool-planning.worker"],
			["fileToolRead", "file-tool-read.worker"],
			["gatewayStateOwnerHeartbeat", "gateway-state-owner-heartbeat.worker"],
			["githubExec", "github-exec-launcher"],
			["imageProcessor", "image-processor.worker"],
			["serviceChildRelay", "service-child-relay"],
			["sessionTranscript", "session-transcript.worker"],
			["sqliteSourceRevision", "sqlite-source-revision.worker"],
			["sqliteStore", "sqlite-store.worker"],
			["sharedStateStore", "sqlite-store.worker"]
		]
	},
	serviceChildRelay: {
		ownerSource: "src/process/supervisor/service-child-relay.ts",
		entries: [["serviceChildRelay", "service-child-relay"], ["serviceChildGroupAnchor", "service-child-group-anchor"]]
	}
};
// src/infra/runtime-process-entrypoints.ts
const runtimeProcessEntrypoints = createRuntimeProcessEntrypoints(import.meta.url);
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/byte-budget.js
function normalizeMaxBytes(value, options = {}) {
	const selected = value === void 0 ? options.defaultValue : value;
	if (selected === void 0 || selected === Number.POSITIVE_INFINITY) return selected;
	if (!Number.isSafeInteger(selected) || selected < 0) throw new RangeError("maxBytes must be a non-negative safe integer or Infinity");
	return selected;
}
var init_byte_budget = __esmMin((() => {}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/errors.js
function categorizeFsSafeError(code) {
	return OPERATIONAL_CODES.has(code) ? "operational" : "policy";
}
var OPERATIONAL_CODES, FsSafeError;
var init_errors$1 = __esmMin((() => {
	OPERATIONAL_CODES = /* @__PURE__ */ new Set([
		"helper-failed",
		"helper-unavailable",
		"not-empty",
		"not-found",
		"not-removable",
		"permission-denied",
		"permission-unverified",
		"read-failed",
		"timeout",
		"unsupported-platform"
	]);
	FsSafeError = class extends Error {
		code;
		category;
		details;
		constructor(code, message, options = {}) {
			super(message, options);
			this.name = "FsSafeError";
			this.code = code;
			this.category = categorizeFsSafeError(code);
			this.details = options.details;
		}
	};
}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/bounded-read.js
function createInitialBuffer(maxBytes, size, allocate = Buffer.allocUnsafe) {
	return allocate(Math.min(maxBytes, size, MAX_INITIAL_READ_BYTES) + 1);
}
function createScratchBuffer(maxBytes, allocate = Buffer.allocUnsafe) {
	return allocate(Math.min(READ_CHUNK_BYTES, maxBytes + 1));
}
function growReadBuffer(buffer, maxBytes, allocate = Buffer.allocUnsafe) {
	const grown = allocate(Math.min(maxBytes + 1, Math.max(READ_CHUNK_BYTES, buffer.length * 2)));
	buffer.copy(grown);
	return grown;
}
function finishReadBuffer(buffer, total, allocate) {
	if (total === 0) return Buffer.alloc(0);
	const result = buffer.subarray(0, total);
	if (total >= buffer.length / 2) return result;
	if (!allocate) return Buffer.from(result);
	const compact = allocate(total);
	result.copy(compact);
	return compact;
}
function addReadBytes(total, bytesRead, maxBytes, createLimitError) {
	const next = total + bytesRead;
	if (next > maxBytes) {
		if (createLimitError) throw createLimitError();
		throw new FsSafeError("too-large", `file exceeds limit of ${maxBytes} bytes (got at least ${next})`);
	}
	return next;
}
function regularFileSize(fd) {
	try {
		const stat = fs.fstatSync(fd);
		return stat.isFile() && Number.isSafeInteger(stat.size) && stat.size >= 0 ? stat.size : void 0;
	} catch {
		return;
	}
}
function readBoundedSync(maxBytes, readChunk, options = {}) {
	normalizeMaxBytes(maxBytes);
	let total = 0;
	const { observeRegularFileSize, createLimitError } = options;
	const size = options.initialSize ?? observeRegularFileSize?.();
	let buffer = size === void 0 ? createScratchBuffer(maxBytes) : createInitialBuffer(maxBytes, size);
	if (size !== void 0) {
		const bytesRead = readChunk(buffer, buffer.length);
		if (bytesRead === 0) return finishReadBuffer(buffer, 0);
		const currentSize = bytesRead < buffer.length ? observeRegularFileSize?.() : void 0;
		total = addReadBytes(total, bytesRead, maxBytes, createLimitError);
		if (currentSize !== void 0 && currentSize > 0 && bytesRead >= currentSize) return finishReadBuffer(buffer, total);
	}
	while (true) {
		if (total === buffer.length) buffer = growReadBuffer(buffer, maxBytes);
		const remaining = buffer.subarray(total);
		const bytesRead = readChunk(remaining, remaining.length);
		if (bytesRead === 0) return finishReadBuffer(buffer, total);
		total = addReadBytes(total, bytesRead, maxBytes, createLimitError);
	}
}
/** Sync bounded read from a numeric descriptor. The caller owns the descriptor. */
function readFileDescriptorBoundedSync(fd, maxBytes) {
	return readBoundedSync(maxBytes, (buffer, length) => fs.readSync(fd, buffer, 0, length, null), {
		initialSize: maxBytes <= READ_CHUNK_BYTES ? maxBytes : void 0,
		observeRegularFileSize: () => regularFileSize(fd)
	});
}
var READ_CHUNK_BYTES, MAX_INITIAL_READ_BYTES;
var init_bounded_read = __esmMin((() => {
	init_byte_budget();
	init_errors$1();
	READ_CHUNK_BYTES = 65536;
	MAX_INITIAL_READ_BYTES = 16777216;
}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/exact-identity.js
init_errors$1();
/** Copy scalars from one observation; never try to recover rounded identity bits. */
function exactFileIdentity(stat) {
	const { dev, ino } = stat;
	if (typeof dev !== "bigint" && !Number.isSafeInteger(dev) || typeof ino !== "bigint" && !Number.isSafeInteger(ino)) throw new FsSafeError("path-mismatch", "file identity is not exact");
	return Object.freeze({
		dev: BigInt(dev),
		ino: BigInt(ino)
	});
}
/** Node stores unsigned libuv fields in a signed BigInt64Array. */
function numberStatScalar(value) {
	return typeof value === "bigint" ? Number(BigInt.asUintN(64, value)) : Number(value);
}
/** Legacy metadata view of the very same bigint observation. */
function numberStats(stat) {
	const result = Object.create(fs.Stats.prototype);
	for (const field of [
		"dev",
		"mode",
		"nlink",
		"uid",
		"gid",
		"rdev",
		"blksize",
		"ino",
		"size",
		"blocks"
	]) result[field] = numberStatScalar(stat[field]);
	for (const field of [
		"atime",
		"mtime",
		"ctime",
		"birthtime"
	]) {
		const ns = stat[`${field}Ns`];
		const remainder = (ns % 1000000000n + 1000000000n) % 1000000000n;
		result[`${field}Ms`] = Number((ns - remainder) / 1000000000n) * 1e3 + Number(remainder) / 1e6;
	}
	return result;
}
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/string-coerce.js
function normalizeNullableString(value) {
	if (typeof value !== "string") return null;
	const trimmed = value.trim();
	return trimmed ? trimmed : null;
}
function normalizeOptionalString(value) {
	return normalizeNullableString(value) ?? void 0;
}
function normalizeOptionalLowercaseString(value) {
	return normalizeOptionalString(value)?.toLowerCase();
}
function normalizeLowercaseStringOrEmpty(value) {
	return normalizeOptionalLowercaseString(value) ?? "";
}
var init_string_coerce = __esmMin((() => {}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/windows-path-syntax.js
function isWindowsSeparator(value, offset) {
	const code = value.charCodeAt(offset);
	return code === 47 || code === 92;
}
function hasWindowsDrivePrefix(value, offset = 0) {
	const letter = value.charCodeAt(offset) | 32;
	return letter >= 97 && letter <= 122 && value.charCodeAt(offset + 1) === 58;
}
/** Classify a raw prefix without normalizing any path components. */
function windowsNamespaceMarker(value) {
	const marker = value[2];
	return (marker === "." || marker === "?") && isWindowsSeparator(value, 0) && isWindowsSeparator(value, 1) && isWindowsSeparator(value, 3) ? marker : void 0;
}
function rootedWindowsDriveColonIndex(value) {
	const colon = hasWindowsDrivePrefix(value) ? 1 : windowsNamespaceMarker(value) !== void 0 && hasWindowsDrivePrefix(value, 4) ? 5 : -1;
	return colon >= 0 && isWindowsSeparator(value, colon + 1) ? colon : -1;
}
function asciiLowercase(value) {
	return value.replace(/[A-Z]/g, (letter) => String.fromCharCode(letter.charCodeAt(0) + 32));
}
/**
* True when dot-like components climb above the start of `segments`. Win32
* trims trailing dots and spaces, so any all-dot or all-space component other
* than `.` is counted as a parent step.
*/
function windowsSegmentsClimbAbove(segments) {
	let depth = 0;
	for (const segment of segments) {
		if (segment === "" || segment === ".") continue;
		depth += /^[. ]+$/.test(segment) ? -1 : 1;
		if (depth < 0) return true;
	}
	return false;
}
/**
* Comparable share or device root of a path spelled with two leading
* separators, excluding namespaced drive roots such as `\\?\C:\`.
* Returns undefined for drive, rooted, and relative spellings, and null when
* the spelling alone cannot establish which share or device it reaches.
*/
function windowsShareOrDeviceRoot(value) {
	if (!isWindowsSeparator(value, 0) || !isWindowsSeparator(value, 1)) return void 0;
	const spelled = value.replaceAll("/", "\\");
	if (windowsNamespaceMarker(spelled) === void 0) return asciiLowercase(path.win32.parse(spelled).root.replace(/\\+$/, ""));
	const segments = spelled.slice(4).split("\\");
	const head = asciiLowercase(segments[0] ?? "");
	const authority = head === "unc" ? segments.slice(0, 3) : segments.slice(0, 1);
	if (head === "globalroot" || head === "global" || authority.length < (head === "unc" ? 3 : 1) || authority.some((segment) => segment === "" || /[. ]$/.test(segment)) || windowsSegmentsClimbAbove(segments.slice(authority.length))) return null;
	if (rootedWindowsDriveColonIndex(value) === 5) return void 0;
	return asciiLowercase(head === "unc" ? `\\\\${authority[1]}\\${authority[2]}` : `${spelled.slice(0, 4)}${authority[0]}`);
}
var init_windows_path_syntax = __esmMin((() => {}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/windows-path-alias.js
function isExactlyUnderWindowsPath(trusted, value) {
	const root = trusted.replaceAll("/", "\\").replace(/(?<=.)\\+$/, "");
	const candidate = value.replaceAll("/", "\\");
	if (candidate !== root && !candidate.startsWith(root.endsWith("\\") ? root : `${root}\\`)) return false;
	return !windowsSegmentsClimbAbove(candidate.slice(root.length).split("\\"));
}
/**
* True when a Windows path could reach a UNC share or device namespace that
* none of the trusted boundary paths live on: its share or device differs from
* theirs or cannot be identified from its spelling, and it is not spelled
* exactly under one of them. Reject such input before any filesystem call:
* even lstat on `\\host\share\x` makes Windows contact host.
*/
function isForeignWindowsShareOrDevicePath(value, trustedPaths, platform = process.platform) {
	if (platform !== "win32") return false;
	const key = windowsShareOrDeviceRoot(value);
	if (key === void 0) return false;
	return !trustedPaths.some((trusted) => trusted !== void 0 && (key !== null && windowsShareOrDeviceRoot(trusted) === key || isExactlyUnderWindowsPath(trusted, value)));
}
function isBareWindowsNamespaceDrive(value) {
	return value.length === 6 && windowsNamespaceMarker(value) !== void 0 && hasWindowsDrivePrefix(value, 4);
}
/**
* Resolve a path without letting Node erase the separator from an exact
* extended-length drive root such as `\\?\C:\`. Bare `\\?\C:` input remains
* unchanged so the surrounding alias admission rejects it.
*/
function resolvePathPreservingWindowsRoot(value) {
	if (value.length === 7 && process.platform === "win32" && rootedWindowsDriveColonIndex(value) === 5) return value.includes("/") ? value.replaceAll("/", "\\") : value;
	return repairResolvedWindowsRoot(value, path.resolve(value));
}
/**
* Preserve a namespaced drive root after a caller has already resolved the
* input. This lets admission fast paths keep exactly one live path.resolve
* call while retaining the same root-repair behavior as the general helper.
*/
function repairResolvedWindowsRoot(value, resolved) {
	if (resolved.length === 6 && process.platform === "win32" && isBareWindowsNamespaceDrive(resolved) && !hasWindowsPathAlias(value, "filesystem")) return `${resolved}\\`;
	return resolved;
}
/**
* Resolve path segments against a base while preserving a namespaced drive
* root when Node normalizes a legitimate rooted input back to that root.
* Raw bare namespace drives stay bare so admission checks still reject them.
*/
function resolvePathFromBasePreservingWindowsRoot(base, ...segments) {
	const resolved = path.resolve(base, ...segments);
	if (resolved.length !== 6 || process.platform !== "win32" || !isBareWindowsNamespaceDrive(resolved)) return resolved;
	if (hasWindowsPathAlias(base, "filesystem") || segments.some((segment) => hasWindowsPathAlias(segment, "filesystem"))) return resolved;
	return `${resolved}\\`;
}
/**
* Adapt an admitted namespaced drive root for Node's Windows filesystem layer.
* Node removes the root separator from these paths during filesystem dispatch,
* so use the equivalent ordinary drive root for the operation. This is not an
* admission check: callers must validate attacker-controlled input first.
*/
function pathForWindowsFilesystem(value) {
	if (process.platform !== "win32" || rootedWindowsDriveColonIndex(value) !== 5) return value;
	if (value.length === 7) return `${value[4]}:\\`;
	const resolved = path.resolve(value);
	if (isBareWindowsNamespaceDrive(resolved) && !hasWindowsPathAlias(value, "filesystem")) return `${resolved[4]}:\\`;
	return value;
}
/** Returns true when a Windows pathname can address an alternate filesystem namespace. */
function hasWindowsPathAlias(value, kind, platform = process.platform) {
	if (platform !== "win32") return false;
	const firstColon = value.indexOf(":");
	if (firstColon === -1) return false;
	if (kind === "relative") return true;
	return firstColon !== rootedWindowsDriveColonIndex(value) || value.indexOf(":", firstColon + 1) !== -1;
}
function assertNoWindowsPathAliasForPlatform(value, kind, message, platform) {
	if (hasWindowsPathAlias(value, kind, platform)) throw new FsSafeError("invalid-path", message, { details: { reason: "windows-path-alias" } });
}
function assertNoWindowsPathAlias(value, kind = "filesystem", message = "path uses a Windows filesystem namespace alias", platform = process.platform) {
	assertNoWindowsPathAliasForPlatform(value, kind, message, platform);
}
var init_windows_path_alias = __esmMin((() => {
	init_errors$1();
	init_windows_path_syntax();
}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/local-file-access.js
function isFileUrl(input) {
	return FILE_URL_PREFIX_RE.test(input);
}
function hasEncodedFileUrlSeparator(pathname) {
	return ENCODED_FILE_URL_SEPARATOR_RE.test(pathname);
}
function isWindowsNetworkPath(filePath, platform = process.platform) {
	if (platform !== "win32") return false;
	return isWindowsSeparator(filePath, 0) && isWindowsSeparator(filePath, 1) && !(windowsNamespaceMarker(filePath) === "?" && rootedWindowsDriveColonIndex(filePath) === 5);
}
function safeFileURLToPath(fileUrl, platform = process.platform) {
	let parsed;
	try {
		parsed = new URL$1(fileUrl);
	} catch {
		throw new Error(`Invalid file:// URL: ${fileUrl}`);
	}
	if (parsed.protocol !== "file:") throw new Error(`Invalid file:// URL: ${fileUrl}`);
	const normalizedHost = normalizeLowercaseStringOrEmpty(parsed.hostname);
	if (!(normalizedHost === "" || normalizedHost === "localhost")) throw new Error(`file:// URLs with remote hosts are not allowed: ${fileUrl}`);
	if (hasEncodedFileUrlSeparator(parsed.pathname)) throw new Error(`file:// URLs cannot encode path separators: ${fileUrl}`);
	const filePath = fileURLToPath(parsed, { windows: platform === "win32" });
	if (hasWindowsPathAlias(filePath, "filesystem", platform)) throw new Error(`Local file URL cannot use Windows filesystem namespace aliases: ${filePath}`);
	if (isWindowsNetworkPath(filePath, platform)) throw new Error(`Local file URL cannot use Windows network paths: ${filePath}`);
	return filePath;
}
function trySafeFileURLToPath(fileUrl, platform = process.platform) {
	try {
		return safeFileURLToPath(fileUrl, platform);
	} catch {
		return;
	}
}
var ENCODED_FILE_URL_SEPARATOR_RE, FILE_URL_PREFIX_RE;
var init_local_file_access = __esmMin((() => {
	init_string_coerce();
	init_windows_path_alias();
	init_windows_path_syntax();
	ENCODED_FILE_URL_SEPARATOR_RE = /%(?:2f|5c)/i;
	FILE_URL_PREFIX_RE = /^file:\/\//i;
}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/device-path.js
function trimTrailingWindowsSeparators(value) {
	let end = value.length;
	while (end > 0 && value.charCodeAt(end - 1) === WINDOWS_SEPARATOR_CHAR_CODE) end -= 1;
	return end === value.length ? value : value.slice(0, end);
}
function trimTrailingWindowsIgnoredChars(value) {
	let end = value.length;
	while (end > 0) {
		const charCode = value.charCodeAt(end - 1);
		if (charCode !== WINDOWS_IGNORED_SPACE_CHAR_CODE && charCode !== WINDOWS_IGNORED_DOT_CHAR_CODE) break;
		end -= 1;
	}
	return end === value.length ? value : value.slice(0, end);
}
function candidateReadPaths(filePath, platform) {
	if (!isFileUrl(filePath)) return [filePath];
	const parsed = trySafeFileURLToPath(filePath, platform);
	return parsed === void 0 ? [filePath] : [filePath, parsed];
}
function normalizePosixPath(filePath, cwd) {
	if (path.posix.isAbsolute(filePath)) return path.posix.normalize(filePath);
	const base = cwd && path.posix.isAbsolute(cwd) ? cwd : process.cwd();
	return path.posix.resolve(base, filePath);
}
function matchPosixDeviceReadPath(filePath, cwd) {
	const normalized = normalizePosixPath(filePath, cwd);
	if (POSIX_BLOCKED_DEVICE_PATHS.has(normalized)) return {
		path: normalized,
		reason: "posix-device"
	};
	if (normalized === "/dev/fd" || normalized.startsWith("/dev/fd/")) return {
		path: normalized,
		reason: "posix-fd"
	};
	if (/^\/proc\/(?:self|thread-self|\d+)\/fd(?:\/|$)/.test(normalized)) return {
		path: normalized,
		reason: "posix-fd"
	};
}
function normalizeWindowsDeviceBaseName(filePath) {
	const normalized = trimTrailingWindowsSeparators(filePath.replace(/\//g, "\\"));
	const start = normalized.lastIndexOf("\\") + 1;
	const stream = normalized.indexOf(":", start);
	const extension = normalized.indexOf(".", start);
	const end = Math.min(stream < 0 ? normalized.length : stream, extension < 0 ? normalized.length : extension);
	return trimTrailingWindowsIgnoredChars(normalized.slice(start, end)).toUpperCase();
}
function matchWindowsDeviceReadPath(filePath) {
	const normalized = filePath.replace(/\//g, "\\");
	if (/^\\\\\.\\/.test(normalized) || /^\\\\\?\\GLOBALROOT\\Device\\/i.test(normalized)) return {
		path: normalized,
		reason: "windows-device"
	};
	const baseName = normalizeWindowsDeviceBaseName(filePath);
	if (WINDOWS_RESERVED_DEVICE_NAMES.has(baseName)) return {
		path: normalized,
		reason: "windows-device"
	};
}
function matchUnsafeDeviceReadPath(filePath, options = {}) {
	const platform = options.platform ?? process.platform;
	for (const candidate of candidateReadPaths(filePath, platform)) {
		const match = platform === "win32" ? matchWindowsDeviceReadPath(candidate) : matchPosixDeviceReadPath(candidate, options.cwd);
		if (match) return match;
	}
}
function isUnsafeDeviceReadPath(filePath, options) {
	return matchUnsafeDeviceReadPath(filePath, options) !== void 0;
}
var POSIX_BLOCKED_DEVICE_PATHS, WINDOWS_RESERVED_DEVICE_NAMES, WINDOWS_SEPARATOR_CHAR_CODE, WINDOWS_IGNORED_SPACE_CHAR_CODE, WINDOWS_IGNORED_DOT_CHAR_CODE;
var init_device_path = __esmMin((() => {
	init_local_file_access();
	POSIX_BLOCKED_DEVICE_PATHS = /* @__PURE__ */ new Set([
		"/dev/zero",
		"/dev/random",
		"/dev/urandom",
		"/dev/full",
		"/dev/stdin",
		"/dev/stdout",
		"/dev/stderr",
		"/dev/tty",
		"/dev/console"
	]);
	WINDOWS_RESERVED_DEVICE_NAMES = /* @__PURE__ */ new Set([
		"CON",
		"PRN",
		"AUX",
		"NUL",
		"CLOCK$",
		"CONIN$",
		"CONOUT$",
		"COM1",
		"COM2",
		"COM3",
		"COM4",
		"COM5",
		"COM6",
		"COM7",
		"COM8",
		"COM9",
		"COM¹",
		"COM²",
		"COM³",
		"LPT1",
		"LPT2",
		"LPT3",
		"LPT4",
		"LPT5",
		"LPT6",
		"LPT7",
		"LPT8",
		"LPT9",
		"LPT¹",
		"LPT²",
		"LPT³"
	]);
	WINDOWS_SEPARATOR_CHAR_CODE = 92;
	WINDOWS_IGNORED_SPACE_CHAR_CODE = 32;
	WINDOWS_IGNORED_DOT_CHAR_CODE = 46;
}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/file-observation.js
function recordFileObservationFailure(error, kind) {
	const failures = active.getStore()?.failures;
	if (!failures) return;
	let kinds = failures.get(error);
	if (!kinds) failures.set(error, kinds = /* @__PURE__ */ new Set());
	kinds.add(kind);
}
var active;
var init_file_observation = __esmMin((() => {
	active = new AsyncLocalStorage();
}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/strict-file-identity.js
function fileIdentityMismatchError() {
	const error = new FsSafeError("path-mismatch", "file identity changed or could not be verified");
	recordFileObservationFailure(error, "identity");
	return error;
}
function identityCheck(expected, platform) {
	const known = {};
	const check = (stat) => {
		let complete = true;
		for (const field of ["dev", "ino"]) {
			const value = stat[field];
			if (typeof value !== "bigint") throw fileIdentityMismatchError();
			if (platform === "win32" && value === 0n) complete = false;
			else {
				if (known[field] !== void 0 && known[field] !== value) throw fileIdentityMismatchError();
				known[field] = value;
			}
		}
		return complete;
	};
	if (expected && !check(expected)) throw fileIdentityMismatchError();
	return check;
}
async function inspectFileIdentity(inspect, expected, platform = process.platform) {
	const check = identityCheck(expected, platform);
	for (let attempt = 0; attempt < 2; attempt++) {
		const stat = await inspect();
		if (check(stat)) return stat;
	}
	throw fileIdentityMismatchError();
}
function inspectFileIdentitySync(inspect, expected, platform = process.platform, mismatch = fileIdentityMismatchError) {
	let knownDev;
	let knownIno;
	if (expected) {
		knownDev = expected.dev;
		if (typeof knownDev !== "bigint") throw mismatch();
		knownIno = expected.ino;
		if (typeof knownIno !== "bigint") throw mismatch();
		if (platform === "win32" && (knownDev === 0n || knownIno === 0n)) throw mismatch();
	}
	for (let attempt = 0; attempt < 2; attempt++) {
		const stat = inspect();
		let complete = true;
		const dev = stat.dev;
		if (typeof dev !== "bigint") throw mismatch();
		if (platform === "win32" && dev === 0n) complete = false;
		else {
			if (knownDev !== void 0 && knownDev !== dev) throw mismatch();
			knownDev = dev;
		}
		const ino = stat.ino;
		if (typeof ino !== "bigint") throw mismatch();
		if (platform === "win32" && ino === 0n) complete = false;
		else {
			if (knownIno !== void 0 && knownIno !== ino) throw mismatch();
			knownIno = ino;
		}
		if (complete) return stat;
	}
	throw mismatch();
}
var init_strict_file_identity = __esmMin((() => {
	init_errors$1();
	init_file_observation();
}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/native-binding.js
function captureNativeFdClose(binding) {
	if (typeof binding.closeOwnedFd !== "function") throw new FsSafeError("helper-unavailable", "native descriptor ownership is unavailable");
	return binding.closeOwnedFd.bind(binding);
}
var init_native_binding = __esmMin((() => {
	init_errors$1();
}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/native-config.js
function parseMode(value) {
	if (!value) return;
	const normalized = value.trim().toLowerCase();
	if (normalized === "0" || normalized === "false" || normalized === "off" || normalized === "never") return "off";
	if (normalized === "1" || normalized === "true" || normalized === "on" || normalized === "auto") return "auto";
	if (normalized === "required" || normalized === "require") return "require";
}
function rejectLegacyMode() {
	for (const source of ["FS_SAFE_PYTHON_MODE", "OPENCLAW_FS_SAFE_PYTHON_MODE"]) {
		if (process.env[source] === void 0) continue;
		const mode = parseMode(process.env[source]) ?? "auto";
		throw new Error(`${source} has been removed. Set FS_SAFE_NATIVE_MODE=${mode} or configureFsSafeNative({ mode: "${mode}" }) before using fs-safe, then remove ${source}. Legacy mode settings no longer select native policy.`);
	}
	return "auto";
}
function getFsSafeNativeConfig() {
	return { mode: overrideConfig.mode ?? parseMode(process.env.FS_SAFE_NATIVE_MODE) ?? parseMode(process.env.OPENCLAW_FS_SAFE_NATIVE_MODE) ?? rejectLegacyMode() };
}
var overrideConfig;
var init_native_config = __esmMin((() => {
	overrideConfig = {};
}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/native.js
function getModuleRequire() {
	if (!hasFileModuleUrl) throw new TypeError("native addon resolution requires a file-backed module");
	return moduleRequire ??= createRequire(import.meta.url);
}
function loadFailure(error, packageName) {
	try {
		return classifyLoadFailure$1(error, packageName);
	} catch {
		return {
			reason: "load-failed",
			code: "UNKNOWN"
		};
	}
}
function classifyLoadFailure$1(error, packageName) {
	const code = typeof error === "object" && error !== null && "code" in error ? error.code : void 0;
	if (code === "MODULE_NOT_FOUND" && error instanceof Error && error.message.split("\n", 1)[0] === `Cannot find module '${packageName}'`) try {
		resolvePackage(packageName);
	} catch (resolutionError) {
		if (resolutionError instanceof Error && "code" in resolutionError && resolutionError.code === "MODULE_NOT_FOUND" && resolutionError.message.split("\n", 1)[0] === `Cannot find module '${packageName}'`) return { reason: "package-missing" };
	}
	return {
		reason: "load-failed",
		code: typeof code === "string" && [
			"ERR_DLOPEN_FAILED",
			"MODULE_NOT_FOUND",
			"ERR_MODULE_NOT_FOUND",
			"ERR_PACKAGE_PATH_NOT_EXPORTED",
			"ERR_INVALID_PACKAGE_CONFIG",
			"EACCES",
			"EPERM",
			"ENOENT"
		].includes(code) ? code : "UNKNOWN"
	};
}
function isMuslFilename$1(file) {
	return file.includes("libc.musl-") || file.includes("ld-musl-");
}
function isMuslFromReport$1() {
	try {
		if (!process.report || typeof process.report.getReport !== "function") return void 0;
		const report = process.report.getReport();
		if (report.header?.glibcVersionRuntime) return false;
		if (report.sharedObjects?.some(isMuslFilename$1)) return true;
	} catch {}
}
function isMuslFromFilesystem$1() {
	for (const directory of ["/lib", "/usr/lib"]) try {
		if (readdirSync(directory).some(isMuslFilename$1)) return true;
	} catch {}
}
function readUInt$1(buffer, offset, bytes, littleEndian) {
	if (offset < 0 || offset + bytes > buffer.length) return void 0;
	if (bytes === 2) return littleEndian ? buffer.readUInt16LE(offset) : buffer.readUInt16BE(offset);
	if (bytes === 4) return littleEndian ? buffer.readUInt32LE(offset) : buffer.readUInt32BE(offset);
	const value = littleEndian ? buffer.readBigUInt64LE(offset) : buffer.readBigUInt64BE(offset);
	return value <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(value) : void 0;
}
function isMuslFromElfInterpreter$1() {
	let fd;
	try {
		fd = openSync(process.execPath, "r");
		const header = Buffer.alloc(64);
		if (readSync(fd, header, 0, header.length, 0) < 52) return void 0;
		if (!header.subarray(0, 4).equals(Buffer.from([
			127,
			69,
			76,
			70
		]))) return void 0;
		const elfClass = header[4];
		const dataEncoding = header[5];
		if (elfClass !== 1 && elfClass !== 2 || dataEncoding !== 1 && dataEncoding !== 2) return;
		const littleEndian = dataEncoding === 1;
		const is64Bit = elfClass === 2;
		const tableOffset = readUInt$1(header, is64Bit ? 32 : 28, is64Bit ? 8 : 4, littleEndian);
		const entrySize = readUInt$1(header, is64Bit ? 54 : 42, 2, littleEndian);
		const entryCount = readUInt$1(header, is64Bit ? 56 : 44, 2, littleEndian);
		if (tableOffset === void 0 || entrySize === void 0 || entryCount === void 0 || entrySize < (is64Bit ? 56 : 32) || entryCount > 1024) return;
		const programHeader = Buffer.alloc(entrySize);
		for (let index = 0; index < entryCount; index += 1) {
			const offset = tableOffset + index * entrySize;
			if (readSync(fd, programHeader, 0, entrySize, offset) !== entrySize) return void 0;
			if (readUInt$1(programHeader, 0, 4, littleEndian) !== 3) continue;
			const interpreterOffset = readUInt$1(programHeader, is64Bit ? 8 : 4, is64Bit ? 8 : 4, littleEndian);
			const interpreterSize = readUInt$1(programHeader, is64Bit ? 32 : 16, is64Bit ? 8 : 4, littleEndian);
			if (interpreterOffset === void 0 || interpreterSize === void 0 || interpreterSize < 1 || interpreterSize > 4096) return;
			const interpreter = Buffer.alloc(interpreterSize);
			if (readSync(fd, interpreter, 0, interpreterSize, interpreterOffset) !== interpreterSize) return;
			return isMuslFilename$1(interpreter.toString("utf8"));
		}
	} catch {
		return;
	} finally {
		if (fd !== void 0) try {
			closeSync(fd);
		} catch {}
	}
}
function isMusl$1() {
	if (process.platform !== "linux") return false;
	for (const detector of [
		isMuslFromReport$1,
		isMuslFromElfInterpreter$1,
		isMuslFromFilesystem$1
	]) {
		const result = detector();
		if (result !== void 0) return result;
	}
	return false;
}
function targetFor(platform, arch, musl) {
	if (platform === "win32" && (arch === "x64" || arch === "arm64")) return `win32-${arch}-msvc`;
	if (platform === "darwin" && arch === "x64") return "darwin-x64";
	if (platform === "darwin" && arch === "arm64") return "darwin-arm64";
	if (platform === "android" && arch === "arm64") return "android-arm64";
	if (platform === "freebsd" && (arch === "x64" || arch === "arm64")) return `freebsd-${arch}`;
	if (platform === "linux" && (arch === "x64" || arch === "arm64")) return `linux-${arch}-${musl ? "musl" : "gnu"}`;
}
function bundledTarget() {
	const musl = isMusl$1();
	selectedTarget$1 = targetFor(process.platform, process.arch, musl);
	targetDescription$1 = selectedTarget$1 ?? `${process.platform}-${process.arch}${process.platform === "linux" ? `-${musl ? "musl" : "gnu"}` : ""}`;
	return selectedTarget$1;
}
function nativePackageForTarget(target) {
	return `@openclaw/fs-safe-${target}`;
}
function loadBundledBinding() {
	const target = bundledTarget();
	if (!target) {
		loadOutcome$1 = { reason: "unsupported-target" };
		throw new Error(`Unsupported OS or architecture: ${process.platform}-${process.arch}`);
	}
	const loaded = runNativeInitialization(() => getModuleRequire()(nativePackageForTarget(target)));
	if (typeof loaded.closeOwnedFd !== "function") loadOutcome$1 = {
		reason: "capability-missing",
		capabilities: ["closeOwnedFd"]
	};
	captureNativeFdClose(loaded);
	return loaded;
}
function selectNativeBinding(native, ...capabilities) {
	if (!native) return void 0;
	const missing = capabilities.filter((name) => typeof native[name] !== "function");
	if (missing.length === 0) return native;
	if (getFsSafeNativeConfig().mode === "require") throw new FsSafeError("helper-unavailable", `native fs-safe capabilities unavailable: ${missing.join(", ")}`);
}
function getNativeBinding$1(...capabilities) {
	const { mode } = getFsSafeNativeConfig();
	if (mode === "off") return void 0;
	if (!attempted$1) {
		attempted$1 = true;
		try {
			const loaded = loadBinding();
			if (typeof loaded.closeOwnedFd !== "function") loadOutcome$1 = {
				reason: "capability-missing",
				capabilities: ["closeOwnedFd"]
			};
			captureNativeFdClose(loaded);
			binding$2 = loaded;
			loadOutcome$1 = { reason: "loaded" };
		} catch (error) {
			loadError$1 = error;
			if (loadOutcome$1.reason === "not-probed") {
				selectedTarget$1 ??= bundledTarget();
				loadOutcome$1 = loadFailure(error, nativePackageForTarget(selectedTarget$1 ?? `${process.platform}-${process.arch}`));
			}
		}
	}
	if (binding$2) return selectNativeBinding(binding$2, ...capabilities);
	if (mode === "require") throw new FsSafeError("helper-unavailable", "native fs-safe helper is unavailable", { cause: loadError$1 });
}
var hasFileModuleUrl, moduleRequire, runNativeInitialization, binding$2, loadError$1, attempted$1, loadBinding, resolveBundledPackage, resolvePackage, loadOutcome$1, selectedTarget$1, targetDescription$1;
var init_native$1 = __esmMin((() => {
	init_errors$1();
	init_native_binding();
	init_native_config();
	hasFileModuleUrl = import.meta.url.startsWith("file:") && !(process.versions.bun && import.meta.url.startsWith("file:///data:"));
	runNativeInitialization = AsyncLocalStorage.snapshot();
	attempted$1 = false;
	loadBinding = loadBundledBinding;
	resolveBundledPackage = (name) => getModuleRequire().resolve(name);
	resolvePackage = resolveBundledPackage;
	loadOutcome$1 = { reason: "not-probed" };
}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/windows-appcontainer.js
/** The native owner caches immutable primary-token membership across Workers. */
function isWindowsAppContainer(binding) {
	if (!binding.isWindowsAppContainer) return void 0;
	try {
		const membership = binding.isWindowsAppContainer();
		if (typeof membership !== "boolean") throw new Error("Invalid AppContainer membership");
		return membership;
	} catch (cause) {
		throw new FsSafeError("permission-unverified", "Windows process token membership could not be verified", { cause });
	}
}
var init_windows_appcontainer = __esmMin((() => {
	init_errors$1();
}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/realpath.js
function nativeResult(input, result) {
	if (result.path !== void 0) return result.path;
	const errno = -result.errno;
	const code = getSystemErrorName(errno);
	throw Object.assign(/* @__PURE__ */ new Error(`${code}: realpath '${input}'`), {
		code,
		errno,
		syscall: "realpath",
		path: input
	});
}
function resolve(input, native) {
	if (native && process.platform === "win32") try {
		return fs.realpathSync.native(input);
	} catch (error) {
		if (error.code !== "EPERM" || error.syscall !== "realpath") throw error;
		let binding;
		try {
			binding = getNativeBinding$1();
		} catch {
			binding = void 0;
		}
		if (!binding || !isWindowsAppContainer(binding)) throw error;
		if (!binding?.resolveWindowsCanonicalPath) throw new FsSafeError("helper-unavailable", "Windows canonicalization after a denied DOS-name query requires the native binding", { cause: error });
		let resolved;
		try {
			resolved = binding.resolveWindowsCanonicalPath(input);
		} catch (cause) {
			throw new FsSafeError("path-mismatch", "Windows canonical path cannot be verified safely", { cause });
		}
		if (resolved === null) throw error;
		return resolved;
	}
	if (bunPosix) {
		if (input.includes("\0")) throw Object.assign(/* @__PURE__ */ new TypeError("realpath input must not contain null bytes"), { code: "ERR_INVALID_ARG_VALUE" });
		const binding = getNativeBinding$1();
		if (binding?.canonicalizePath) return nativeResult(input, binding.canonicalizePath(input, !native));
		if (getFsSafeNativeConfig().mode === "require") throw new FsSafeError("helper-unavailable", "native fs-safe canonicalization is unavailable");
	}
	return native ? fs.realpathSync.native(input) : fs.realpathSync(input);
}
/** POSIX async canonicalization retains Bun's native path and record-lock semantics. */
async function realpathNative(input) {
	if (bunPosix) {
		if (input.includes("\0")) throw Object.assign(/* @__PURE__ */ new TypeError("realpath input must not contain null bytes"), { code: "ERR_INVALID_ARG_VALUE" });
		const binding = getNativeBinding$1();
		if (binding?.canonicalizePathAsync) return nativeResult(input, await binding.canonicalizePathAsync(input, false));
		if (binding?.canonicalizePath || getFsSafeNativeConfig().mode === "require") throw new FsSafeError("helper-unavailable", "native fs-safe canonicalization is unavailable");
	}
	try {
		return await fsp.realpath(input);
	} catch (error) {
		if (process.platform !== "win32" || error.code !== "EPERM" || error.syscall !== "realpath") throw error;
		return realpathSync.native(input);
	}
}
var runtimePlatform, bunPosix, realpathSync;
var init_realpath = __esmMin((() => {
	init_errors$1();
	init_native$1();
	init_native_config();
	init_windows_appcontainer();
	runtimePlatform = process.versions.bun ? platform() : void 0;
	bunPosix = runtimePlatform === "darwin" || runtimePlatform === "linux" ? runtimePlatform : void 0;
	realpathSync = Object.assign((input) => resolve(input, false), { native: (input) => resolve(input, true) });
}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/safe-path-segment.js
function assertNoDriveRelativePathSegments(value, label) {
	if (DRIVE_RELATIVE_SEGMENT.test(value)) throw new FsSafeError("invalid-path", `${label} must not contain a drive letter`);
	return value;
}
var DRIVE_RELATIVE_SEGMENT;
var init_safe_path_segment = __esmMin((() => {
	init_errors$1();
	DRIVE_RELATIVE_SEGMENT = /(?:^|\/)[A-Za-z]:(?!\\)/;
}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/path.js
function normalizeWindowsPathForComparison(input) {
	let normalized = path.win32.normalize(input);
	if (normalized.startsWith("\\\\?\\")) {
		normalized = normalized.slice(4);
		if (normalized.toUpperCase().startsWith("UNC\\")) normalized = `\\\\${normalized.slice(4)}`;
	}
	return normalized.replaceAll("/", "\\").toLowerCase();
}
function resolveWindowsPathForComparison(input) {
	const resolved = path.win32.resolve(input);
	return resolved[1] === ":" && path.win32.isAbsolute(resolved) ? resolved.toLowerCase() : normalizeWindowsPathForComparison(resolved.length === 6 ? resolvePathPreservingWindowsRoot(input) : resolved);
}
function isNodeError(value) {
	return Boolean(value && typeof value === "object" && "code" in value);
}
function hasNodeErrorCode(value, code) {
	return isNodeError(value) && value.code === code;
}
function assertNoNulPathInput(filePath, message = "path contains a NUL byte") {
	if (filePath.includes("\0")) throw new FsSafeError("invalid-path", message);
}
function isNotFoundPathError(value) {
	return isNodeError(value) && typeof value.code === "string" && NOT_FOUND_CODES.has(value.code);
}
function isSymlinkOpenError(value) {
	return isNodeError(value) && typeof value.code === "string" && SYMLINK_OPEN_CODES.has(value.code);
}
function isPathInside(root, target) {
	if (process.platform === "win32") {
		if (isForeignWindowsShareOrDevicePath(target, [root])) return false;
		const rootForCompare = resolveWindowsPathForComparison(root);
		const targetForCompare = resolveWindowsPathForComparison(target);
		if (rootForCompare[1] === ":" && path.win32.isAbsolute(rootForCompare) && !targetForCompare.includes(":", 2) && (targetForCompare === rootForCompare || targetForCompare.startsWith(rootForCompare) && (rootForCompare.endsWith("\\") || targetForCompare[rootForCompare.length] === "\\"))) return true;
		const relative = path.win32.relative(rootForCompare, targetForCompare);
		const firstSegment = relative.split(path.win32.sep)[0];
		return relative === "" || firstSegment !== ".." && !path.win32.isAbsolute(relative);
	}
	if (root.length > 0 && root.charCodeAt(0) === POSIX_SEPARATOR_CHAR_CODE && target.length >= root.length && target.charCodeAt(0) === POSIX_SEPARATOR_CHAR_CODE && !target.includes("/..") && (target === root || target.startsWith(root) && (root.charCodeAt(root.length - 1) === POSIX_SEPARATOR_CHAR_CODE || target.charCodeAt(root.length) === POSIX_SEPARATOR_CHAR_CODE))) return true;
	const resolvedRoot = path.resolve(root);
	const resolvedTarget = path.resolve(target);
	const relative = path.relative(resolvedRoot, resolvedTarget);
	const firstSegment = relative.split(path.posix.sep)[0];
	return relative === "" || firstSegment !== ".." && !path.isAbsolute(relative);
}
function isPathRelativeEscape(relativePath) {
	if (path.isAbsolute(relativePath)) return true;
	let depth = 0;
	const segments = relativePath.split(process.platform === "win32" ? /[/\\]/ : /\//);
	for (const segment of segments) if (segment === "..") {
		if (depth === 0) return true;
		depth -= 1;
	} else if (segment !== "" && segment !== ".") depth += 1;
	return false;
}
var NOT_FOUND_CODES, SYMLINK_OPEN_CODES, POSIX_SEPARATOR_CHAR_CODE;
var init_path = __esmMin((() => {
	init_errors$1();
	init_windows_path_alias();
	init_device_path();
	NOT_FOUND_CODES = /* @__PURE__ */ new Set(["ENOENT", "ENOTDIR"]);
	SYMLINK_OPEN_CODES = /* @__PURE__ */ new Set([
		"ELOOP",
		"EINVAL",
		"ENOTSUP"
	]);
	POSIX_SEPARATOR_CHAR_CODE = 47;
}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/read-open-flags.js
init_strict_file_identity();
function resolveReadOpenFlags(options) {
	const constants = options?.constants ?? fs.constants;
	const noFollow = process.platform !== "win32" && options?.followSymlinks !== true ? constants.O_NOFOLLOW : void 0;
	const nonBlocking = process.platform !== "win32" ? constants.O_NONBLOCK : void 0;
	return constants.O_RDONLY | (typeof noFollow === "number" ? noFollow : 0) | (typeof nonBlocking === "number" ? nonBlocking : 0);
}
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/error-detail.js
function formatErrorDetail(value) {
	return value.replace(UNSAFE_ERROR_DETAIL_CHARACTERS, (character) => `\\u${character.charCodeAt(0).toString(16).padStart(4, "0")}`);
}
function shortPath(value) {
	const home = os.homedir();
	const prefix = home.endsWith(path.sep) ? home : `${home}${path.sep}`;
	return formatErrorDetail(value === home ? "~" : value.startsWith(prefix) ? `~${path.sep}${value.slice(prefix.length)}` : value);
}
var UNSAFE_ERROR_DETAIL_CHARACTERS;
var init_error_detail = __esmMin((() => {
	UNSAFE_ERROR_DETAIL_CHARACTERS = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/gu;
}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/root-errors.js
function directoryComponentNotDirectoryError(cause) {
	return cause === void 0 ? new FsSafeError("not-file", "directory component must be a directory") : new FsSafeError("not-file", "directory component must be a directory", { cause });
}
function hardlinkedPathNotAllowedError() {
	return new FsSafeError("hardlink", "hardlinked path not allowed");
}
/** Existing boundaries retain only Error instances as their cause. */
function errorCauseOptions(error) {
	return { cause: error instanceof Error ? error : void 0 };
}
var init_root_errors = __esmMin((() => {
	init_errors$1();
}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/directory-entry-path.js
/** Strip only trailing separators: lstat must inspect the entry, not follow a leaf link. */
function directoryEntryPath(dir, platform = process.platform) {
	const windows = platform === "win32";
	if (typeof dir === "string") {
		const last = dir[dir.length - 1];
		if (last !== "/" && (!windows || last !== "\\")) return dir;
	}
	let rootLength = (windows ? path.win32 : path.posix).parse(dir).root.length;
	if (windows && /^[\\/]{2}[?.][\\/]UNC[\\/]/i.test(dir)) {
		const uncRoot = path.win32.parse(`\\\\${dir.slice(8)}`).root;
		if (uncRoot.length > 1) rootLength = Math.max(rootLength, uncRoot.length + 6);
	}
	let end = dir.length;
	while (end > rootLength && (dir[end - 1] === "/" || windows && dir[end - 1] === "\\")) end--;
	return end === rootLength || end === dir.length ? dir : dir.slice(0, end);
}
var init_directory_entry_path = __esmMin((() => {}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/stat-observation.js
function safeNumber(value) {
	return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}
function safeExpected(identity) {
	return typeof identity.dev === "bigint" && typeof identity.ino === "bigint" && identity.dev >= 0n && identity.ino >= 0n && identity.dev <= 9007199254740991n && identity.ino <= 9007199254740991n;
}
function observeStatSync(inspect, expected, initial, platform = process.platform, captureIdentity) {
	if (platform === "win32" || !initial && expected && !safeExpected(expected)) {
		const stat = inspectFileIdentitySync(() => {
			const current = initial;
			initial = void 0;
			return current ?? inspect(true);
		}, expected, platform);
		return captureIdentity ? {
			stat,
			identity: expected ?? {
				dev: stat.dev,
				ino: stat.ino
			}
		} : stat;
	}
	const stat = initial ?? inspect(false);
	const { dev: rawDev, ino: rawIno } = stat;
	const numericDev = safeNumber(rawDev);
	const numericIno = safeNumber(rawIno);
	const dev = numericDev ? BigInt(rawDev) : typeof rawDev === "bigint" ? rawDev : void 0;
	const ino = numericIno ? BigInt(rawIno) : typeof rawIno === "bigint" ? rawIno : void 0;
	if (expected && (dev !== void 0 && dev !== expected.dev || ino !== void 0 && ino !== expected.ino)) throw fileIdentityMismatchError();
	if (numericDev && numericIno) return captureIdentity ? {
		stat,
		identity: expected ?? {
			dev,
			ino
		}
	} : stat;
	const exact = inspectFileIdentitySync(() => {
		const current = inspect(true);
		if (dev !== void 0 && current.dev !== dev || ino !== void 0 && current.ino !== ino) throw fileIdentityMismatchError();
		return current;
	}, expected, platform);
	return captureIdentity ? {
		stat: exact,
		identity: expected ?? {
			dev: exact.dev,
			ino: exact.ino
		}
	} : exact;
}
/** Operation-local metadata plus exact identity; never use projected PathStat IDs. */
function inspectStatObservationSync(inspect, expected, initial, platform = process.platform) {
	return observeStatSync(inspect, expected, initial, platform, true);
}
var init_stat_observation = __esmMin((() => {}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/directory-guard.js
function directoryOperationPath(dir) {
	assertNoWindowsPathAlias(dir, "filesystem");
	return pathForWindowsFilesystem(directoryEntryPath(dir));
}
function inspectDirectoryIdentitySync(dir, expected, initial, platform = process.platform) {
	return inspectDirectoryIdentityAtPathSync(directoryOperationPath(dir), expected === void 0 ? void 0 : {
		dev: expected.dev,
		ino: expected.ino
	}, initial, platform);
}
function inspectDirectoryIdentityAtPathSync(operationPath, expected, initial, platform = process.platform) {
	return inspectFileIdentitySync(() => {
		const stat = initial ?? fs.lstatSync(operationPath, { bigint: true });
		initial = void 0;
		if (stat.isSymbolicLink() || !stat.isDirectory()) throw directoryComponentNotDirectoryError();
		return stat;
	}, expected, platform);
}
function extendDirectoryObservationGuard(observation, dir, realPath) {
	const guard = observation;
	guard.dir = dir;
	guard.realPath = realPath;
	return guard;
}
var init_directory_guard = __esmMin((() => {
	init_strict_file_identity();
	init_root_errors();
	init_windows_path_alias();
	init_directory_entry_path();
}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/root-boundary.js
function windowsComparisonSpelling(original) {
	if (/^\\\\\?\\UNC\\/i.test(original)) return `\\\\${original.slice(8)}`;
	if (original.startsWith("\\\\?\\")) return original.slice(4);
	return original;
}
function trimWindowsTrailingSeparators(value) {
	const rootLength = path.win32.parse(value).root.length;
	let end = value.length;
	while (end > rootLength && value[end - 1] === "\\") end -= 1;
	return value.slice(0, end);
}
function trimWindowsLeadingSeparators(value) {
	let start = 0;
	while (value[start] === "\\") start += 1;
	return value.slice(start);
}
function exactWindowsRootPrefix(rootPath, candidatePath) {
	const root = trimWindowsTrailingSeparators(rootPath.replaceAll("/", "\\"));
	const candidate = candidatePath.replaceAll("/", "\\");
	let relativePath;
	if (candidate === root) relativePath = "";
	else {
		const rootWithSep = root.endsWith("\\") ? root : `${root}\\`;
		if (!candidate.startsWith(rootWithSep)) return void 0;
		relativePath = trimWindowsLeadingSeparators(candidate.slice(rootWithSep.length));
	}
	return {
		admission: "exact",
		candidateRootPath: root,
		path: relativePath === "" ? root : `${root}${root.endsWith("\\") ? "" : "\\"}${relativePath}`,
		relativePath
	};
}
function windowsRootPrefix(rootPath, candidatePath) {
	const exact = exactWindowsRootPrefix(rootPath, candidatePath);
	if (exact) return exact;
	const trusted = path.win32.normalize(rootPath.replaceAll("/", "\\"));
	const trustedComparison = windowsComparisonSpelling(trusted);
	const supplied = candidatePath.replaceAll("/", "\\");
	const candidate = windowsComparisonSpelling(supplied);
	const root = trimWindowsTrailingSeparators(trusted);
	const rootComparison = trimWindowsTrailingSeparators(trustedComparison);
	if (!path.win32.isAbsolute(supplied)) return void 0;
	let relativePath;
	let candidateRootPath;
	let admission;
	if (candidate === rootComparison) {
		relativePath = "";
		candidateRootPath = supplied;
		admission = "exact";
	} else if (candidate.toLowerCase() === rootComparison.toLowerCase()) {
		relativePath = "";
		candidateRootPath = supplied;
		admission = "identity";
	} else {
		const rootWithSep = rootComparison.endsWith("\\") ? rootComparison : `${rootComparison}\\`;
		const candidatePrefix = candidate.slice(0, rootWithSep.length);
		if (candidatePrefix === rootWithSep) admission = "exact";
		else if (candidatePrefix.toLowerCase() === rootWithSep.toLowerCase()) admission = "identity";
		else return;
		relativePath = trimWindowsLeadingSeparators(candidate.slice(rootWithSep.length));
		candidateRootPath = supplied.slice(0, rootComparison.length + (supplied.length - candidate.length));
	}
	const rebasedPath = relativePath === "" ? root : `${root}${root.endsWith("\\") ? "" : "\\"}${relativePath}`;
	return {
		candidateRootPath,
		path: rebasedPath,
		relativePath,
		admission
	};
}
function exactRootIdentity(rootPath, expected) {
	if (typeof expected?.dev === "bigint" && typeof expected.ino === "bigint") return {
		dev: expected.dev,
		ino: expected.ino
	};
	const observed = inspectDirectoryIdentitySync(rootPath);
	return {
		dev: observed.dev,
		ino: observed.ino
	};
}
/**
* Admit a path at a trusted directory boundary.
*
* On Windows, an exact structural prefix is allocation-only and performs no
* filesystem observation. A match which depends on case folding is accepted
* only when the candidate prefix names the exact trusted root object. Accepted
* paths are always returned under the trusted root spelling.
*/
function admitPathInsideRoot(params) {
	if (process.platform !== "win32" || path.sep === "/" && params.rootPath.startsWith("/") && params.rootPath[1] !== "/" && params.rootPath[1] !== "\\") {
		if (params.rootPath.startsWith("/") && params.candidatePath.startsWith("/") && !params.candidatePath.includes("/..") && (params.candidatePath === params.rootPath || params.candidatePath.startsWith(params.rootPath) && (params.rootPath.endsWith("/") || params.candidatePath[params.rootPath.length] === "/"))) {
			const relativeStart = params.rootPath.endsWith("/") ? params.rootPath.length : params.rootPath.length + 1;
			return {
				admission: "exact",
				path: params.candidatePath,
				relativePath: params.candidatePath === params.rootPath ? "" : params.candidatePath.slice(relativeStart)
			};
		}
		const root = path.resolve(params.rootPath);
		const candidate = path.resolve(params.candidatePath);
		const relativePath = path.relative(root, candidate);
		if (isPathRelativeEscape(relativePath)) return void 0;
		return {
			path: candidate,
			relativePath: relativePath === "." ? "" : relativePath,
			admission: "exact"
		};
	}
	const match = windowsRootPrefix(params.rootPath, params.candidatePath);
	if (!match) return void 0;
	const admitted = () => ({
		admission: match.admission,
		path: match.path,
		relativePath: match.relativePath
	});
	if (match.admission === "exact") return admitted();
	const cached = params.identityCache?.get(match.candidateRootPath);
	if (cached !== void 0) return cached ? admitted() : void 0;
	try {
		const expected = exactRootIdentity(params.rootPath, params.rootIdentity);
		const candidateRootPath = params.resolveCandidateRoot ? realpathSync.native(match.candidateRootPath) : match.candidateRootPath;
		if (params.inspectCandidateRoot) params.inspectCandidateRoot(candidateRootPath, expected);
		else inspectDirectoryIdentitySync(candidateRootPath, expected);
		params.identityCache?.set(match.candidateRootPath, true);
		return admitted();
	} catch {
		params.identityCache?.set(match.candidateRootPath, false);
		return;
	}
}
var init_root_boundary = __esmMin((() => {
	init_directory_guard();
	init_path();
	init_realpath();
}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/root-path-existing.js
function absolutePathWithRawSegments(candidate) {
	if (path.sep !== "\\") {
		if (path.isAbsolute(candidate)) return candidate;
		const base = process.cwd();
		return `${base}${base.endsWith(path.sep) ? "" : path.sep}${candidate}`;
	}
	const raw = path.sep === "\\" ? candidate.replaceAll("/", "\\") : candidate;
	const absolute = path.isAbsolute(raw);
	if (absolute && raw[0] !== "\\") return raw;
	const drive = path.parse(raw).root;
	if (absolute && drive !== "\\") return raw;
	const base = drive ? path.resolve(drive) : process.cwd();
	return `${base}${base.endsWith(path.sep) ? "" : path.sep}${raw.slice(drive.length)}`;
}
function* rawPathRelativeToCanonicalRoot(candidate, rootCanonicalPath, options = {}, synchronous = true) {
	assertNoWindowsPathAlias(candidate);
	assertNoWindowsPathAlias(rootCanonicalPath);
	const absolute = absolutePathWithRawSegments(candidate);
	const raw = process.platform === "win32" ? absolute.replaceAll("/", path.sep) : absolute;
	if (isForeignWindowsShareOrDevicePath(raw, [rootCanonicalPath])) return void 0;
	const filesystemRoot = path.parse(raw).root;
	const segments = raw.slice(filesystemRoot.length).split(path.sep);
	const finalComponentIndex = segments.findLastIndex((segment) => segment !== "" && segment !== ".");
	let prefix = filesystemRoot;
	let traversedSymlink = false;
	const identityCache = process.platform === "win32" ? /* @__PURE__ */ new Map() : void 0;
	for (let index = 0; index < segments.length; index += 1) {
		prefix += `${prefix.endsWith(path.sep) ? "" : path.sep}${segments[index]}`;
		let canonical;
		let isSymlink = false;
		try {
			const operationPath = pathForWindowsFilesystem(prefix);
			const stat = synchronous ? fs.lstatSync(operationPath) : yield* wait(fsp.lstat(operationPath));
			isSymlink = stat.isSymbolicLink();
			if (isSymlink && options.rejectFinalSymlink && index === finalComponentIndex) throw new FsSafeError("symlink", "final symlink not allowed");
			if (!isSymlink && !stat.isDirectory() && index < segments.length - 1) return void 0;
			traversedSymlink ||= isSymlink;
			canonical = synchronous ? realpathSync.native(operationPath) : yield* wait(realpathNative(operationPath));
			assertNoWindowsPathAlias(canonical);
			if (isSymlink && index < segments.length - 1 && !(synchronous ? fs.statSync(pathForWindowsFilesystem(canonical)) : yield* wait(fsp.stat(pathForWindowsFilesystem(canonical)))).isDirectory()) return void 0;
			if (isSymlink && !isPathInside(rootCanonicalPath, canonical) && !isPathInside(canonical, rootCanonicalPath)) throw new FsSafeError("outside-workspace", `symlink prefix resolves outside the root ancestry: ${formatErrorDetail(candidate)}`);
		} catch (error) {
			if (error instanceof FsSafeError) throw error;
			if (isSymlink) return void 0;
			continue;
		}
		const admitted = admitPathInsideRoot({
			rootPath: rootCanonicalPath,
			candidatePath: canonical,
			rootIdentity: options.rootIdentity,
			identityCache
		});
		if (!admitted) continue;
		if (options.rejectSymlinks && traversedSymlink) throw new FsSafeError("symlink", "symlink path component not allowed");
		return [admitted.relativePath, ...segments.slice(index + 1)].filter(Boolean).join(path.sep);
	}
}
function* pathExists(targetPath, synchronous) {
	try {
		return (synchronous ? fs.lstatSync(pathForWindowsFilesystem(targetPath), { throwIfNoEntry: false }) : yield* wait(fsp.lstat(pathForWindowsFilesystem(targetPath)))) !== void 0;
	} catch (error) {
		if (isNotFoundPathError(error)) return false;
		throw error;
	}
}
function* ordinaryExists(targetPath) {
	return fs.existsSync(pathForWindowsFilesystem(targetPath));
}
function* resolveExistingAncestorProcedure(targetPath, mode, synchronous, preserveRawSegments = false, remainingHops = 64) {
	const exists = (pathname) => mode === "native" || preserveRawSegments ? pathExists(pathname, synchronous) : ordinaryExists(pathname);
	assertNoWindowsPathAlias(targetPath);
	const normalized = resolvePathPreservingWindowsRoot(targetPath);
	assertNoWindowsPathAlias(normalized);
	const candidate = preserveRawSegments ? absolutePathWithRawSegments(targetPath) : normalized;
	let cursor = candidate;
	const filesystemRoot = path.parse(candidate).root;
	while (cursor !== filesystemRoot && !(yield* exists(cursor))) cursor = path.dirname(cursor);
	if (!(yield* exists(cursor))) return normalized;
	let rawResolvedAncestor;
	try {
		rawResolvedAncestor = synchronous ? realpathSync.native(pathForWindowsFilesystem(cursor)) : yield* wait(realpathNative(pathForWindowsFilesystem(cursor)));
	} catch (error) {
		if (!preserveRawSegments) return normalized;
		if (!isNotFoundPathError(error)) throw error;
		rawResolvedAncestor = yield* resolveSymlinkHopPath(cursor, mode, false, remainingHops, synchronous);
	}
	assertNoWindowsPathAlias(rawResolvedAncestor);
	const resolvedAncestor = resolvePathPreservingWindowsRoot(rawResolvedAncestor);
	assertNoWindowsPathAlias(resolvedAncestor);
	const suffix = candidate.slice(cursor.length);
	if (preserveRawSegments && suffix.split(path.sep).includes("..")) throw new FsSafeError("symlink", "symlink target has an unresolved parent component");
	const resolved = cursor === candidate ? resolvedAncestor : path.resolve(resolvedAncestor, `.${path.sep}${suffix}`);
	assertNoWindowsPathAlias(resolved);
	return resolved;
}
function* resolveSymlinkHopPath(symlinkPath, mode, rejectUnresolved, remainingHops = 64, synchronous = true) {
	try {
		const rawRealPath = synchronous ? realpathSync.native(symlinkPath) : yield* wait(realpathNative(symlinkPath));
		assertNoWindowsPathAlias(rawRealPath, "filesystem", "resolved symlink path uses a Windows filesystem namespace alias");
		const realPath = resolvePathPreservingWindowsRoot(rawRealPath);
		assertNoWindowsPathAlias(realPath, "filesystem", "resolved symlink path uses a Windows filesystem namespace alias");
		return realPath;
	} catch (error) {
		if (isSymlinkOpenError(error) || rejectUnresolved && isNotFoundPathError(error)) throw new FsSafeError("symlink", "symlink path could not be resolved", errorCauseOptions(error));
		if (!isNotFoundPathError(error)) throw error;
		if (remainingHops <= 0) throw new FsSafeError("symlink", "too many unresolved symlink hops");
		const linkTarget = synchronous ? fs.readlinkSync(symlinkPath) : yield* wait(fsp.readlink(symlinkPath));
		assertNoWindowsPathAlias(linkTarget, "filesystem", "symlink target uses a Windows filesystem namespace alias");
		const linkDir = resolvePathPreservingWindowsRoot(path.dirname(symlinkPath));
		const resolved = yield* resolveExistingAncestorProcedure(path.isAbsolute(linkTarget) ? linkTarget : path.parse(linkTarget).root ? resolvePathFromBasePreservingWindowsRoot(linkDir, linkTarget) : `${linkDir}${path.sep}${linkTarget}`, mode, synchronous, true, remainingHops - 1);
		assertNoWindowsPathAlias(resolved, "filesystem", "resolved symlink path uses a Windows filesystem namespace alias");
		return resolved;
	}
}
var synchronousRootTraversal;
var init_root_path_existing = __esmMin((() => {
	init_atomic_io();
	init_errors$1();
	init_error_detail();
	init_path();
	init_realpath();
	init_windows_path_alias();
	init_root_boundary();
	init_root_errors();
	synchronousRootTraversal = process.platform === "win32";
}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/atomic-io.js
function* wait(value) {
	return yield value;
}
async function runAsync(procedure) {
	let step = procedure.next();
	while (!step.done) {
		let value;
		try {
			value = await step.value;
		} catch (error) {
			step = procedure.throw(error);
			continue;
		}
		step = procedure.next(value);
	}
	return step.value;
}
function runSync(procedure) {
	let step = procedure.next();
	while (!step.done) step = procedure.next(step.value);
	return step.value;
}
var init_atomic_io = __esmMin((() => {}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/root-path-errors.js
init_error_detail();
const rootPathEscapeErrors = /* @__PURE__ */ new WeakSet();
function rootPathEscapeError(message) {
	const error = new Error(message);
	rootPathEscapeErrors.add(error);
	return error;
}
function sanitizeRootPathError(error) {
	if (error instanceof Error) error.message = formatErrorDetail(error.message);
	return error;
}
function pathEscapeError(params) {
	return rootPathEscapeError(`Path escapes ${params.boundaryLabel} (${shortPath(params.rootPath)}): ${shortPath(params.absolutePath)}`);
}
function symlinkEscapeError(params) {
	return rootPathEscapeError(`Symlink escapes ${params.boundaryLabel} (${shortPath(params.rootCanonicalPath)}): ${shortPath(params.symlinkPath)}`);
}
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/native-stat-identity.js
/** Native stat identities are unsigned; Node BigIntStats preserves them as signed bits. */
function statIdentityFromNative(value) {
	return value <= 9223372036854775807n || process.versions.bun ? value : BigInt.asIntN(64, value);
}
function isNativeStatIdentity(value) {
	return typeof value === "bigint" && value >= 0n && value <= 18446744073709551615n;
}
var init_native_stat_identity = __esmMin((() => {}));
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/native-directory-observation.js
init_errors$1();
init_strict_file_identity();
init_native_stat_identity();
function validateNativeDirectoryObservation(observation) {
	if (!observation || !isNativeStatIdentity(observation.dev) || !isNativeStatIdentity(observation.ino) || typeof observation.realPath !== "string" || observation.realPath.includes("\0") || !path.isAbsolute(observation.realPath) && !path.win32.isAbsolute(observation.realPath)) throw new FsSafeError("path-mismatch", "native directory observation is invalid");
	const dev = statIdentityFromNative(observation.dev), ino = statIdentityFromNative(observation.ino);
	return dev === observation.dev && ino === observation.ino ? observation : {
		...observation,
		dev,
		ino
	};
}
/** Exact identity, type, and canonical path captured from one retained handle. */
function inspectNativeDirectoryObservation(backend, pathname, expected, platform = process.platform) {
	return inspectFileIdentitySync(() => validateNativeDirectoryObservation(backend.observeDirectory(pathname)), expected, platform);
}
function extendNativeDirectoryObservationGuard(observation, dir) {
	const guard = observation;
	guard.dir = dir;
	guard.identity = guard;
	guard.nativeDirectoryObservation = true;
	return guard;
}
function isNativeDirectoryObservationGuard(guard) {
	return typeof guard === "object" && guard !== null && guard.nativeDirectoryObservation === true;
}
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/root-path-observation.js
init_root_path_existing();
init_directory_guard();
init_errors$1();
init_root_boundary();
init_realpath();
init_stat_observation();
var RootPathObservationError = class extends Error {
	error;
	parentReceipt;
	traversalFailure;
	constructor(error, parentReceipt, traversalFailure = false) {
		super("root path observation failed", { cause: error });
		this.error = error;
		this.parentReceipt = parentReceipt;
		this.traversalFailure = traversalFailure;
		this.name = "RootPathObservationError";
	}
};
function straightTraversalPath(value) {
	if (value.length === 0) return false;
	const windows = process.platform === "win32";
	let segmentStart = 0;
	for (let index = 0; index <= value.length; index += 1) {
		if (!(index === value.length || value[index] === "/" || windows && value[index] === "\\")) continue;
		const segmentLength = index - segmentStart;
		if (segmentLength === 0 || segmentLength === 1 && value.charCodeAt(segmentStart) === 46 || segmentLength === 2 && value.charCodeAt(segmentStart) === 46 && value.charCodeAt(segmentStart + 1) === 46) return false;
		segmentStart = index + 1;
	}
	return true;
}
function createRootPathTraversalObservation(context, request) {
	const { state } = context;
	const rootTraversal = state.finalComponentIndex < 0 && (state.relativePath === "" || state.relativePath === ".");
	if (!request || !context.observationEligible || request.rootGuard.dir !== context.rootCanonicalPath || request.rootGuard.realPath !== context.rootCanonicalPath || context.rootPath !== context.rootCanonicalPath || !rootTraversal && !straightTraversalPath(state.relativePath) || !rootTraversal && state.finalComponentIndex !== state.segments.length - 1) return void 0;
	if (state.finalComponentIndex >= 0) {
		const directoryIndex = request.kind === "stat" ? state.finalComponentIndex - 1 : state.finalComponentIndex;
		return {
			enabled: true,
			request,
			targetIndex: state.finalComponentIndex,
			directoryIndex,
			directoryGuard: directoryIndex < 0 ? request.rootGuard : void 0,
			directoryObserver: directoryIndex < 0 ? void 0 : request.directoryObserver
		};
	}
	if (!rootTraversal) return void 0;
	let directoryGuard = request.rootGuard;
	let directoryObserver = request.kind === "stat" ? void 0 : request.directoryObserver;
	if (request.kind === "directory") {
		if (directoryObserver) try {
			const observed = inspectNativeDirectoryObservation(directoryObserver, request.rootGuard.dir, request.rootGuard.identity);
			const admitted = admitPathInsideRoot({
				rootPath: context.rootCanonicalPath,
				candidatePath: observed.realPath,
				rootIdentity: context.resolveParams.rootIdentity
			});
			if (!admitted || admitted.relativePath !== "") throw new FsSafeError("path-mismatch", "root path changed during operation");
			observed.realPath = admitted.path;
			directoryGuard = extendNativeDirectoryObservationGuard(observed, request.rootGuard.dir);
		} catch (error) {
			if (error instanceof FsSafeError && error.code === "path-mismatch") throw new RootPathObservationError(error);
			directoryObserver = void 0;
		}
		if (!directoryObserver) try {
			const admitted = admitPathInsideRoot({
				rootPath: context.rootCanonicalPath,
				candidatePath: realpathSync.native(request.rootGuard.dir),
				rootIdentity: context.resolveParams.rootIdentity
			});
			if (!admitted || admitted.relativePath !== "") throw new FsSafeError("path-mismatch", "root path changed during operation");
		} catch (error) {
			throw new RootPathObservationError(error);
		}
	}
	return {
		enabled: true,
		request,
		targetIndex: -1,
		directoryIndex: -1,
		directoryGuard,
		directoryObserver,
		targetPath: context.rootCanonicalPath,
		target: directoryGuard
	};
}
function inspectRootPathTraversalEntry(pathname, directorySlot, observation) {
	if (directorySlot && observation.directoryObserver) try {
		return extendNativeDirectoryObservationGuard(inspectNativeDirectoryObservation(observation.directoryObserver, pathname), pathname);
	} catch {
		observation.directoryObserver = void 0;
	}
	const first = process.platform === "win32" ? fs.lstatSync(pathname, { bigint: true }) : fs.lstatSync(pathname);
	if (first.isSymbolicLink() || directorySlot && !first.isDirectory()) return { stat: first };
	try {
		return inspectStatObservationSync((bigint) => bigint ? fs.lstatSync(pathname, { bigint: true }) : fs.lstatSync(pathname), void 0, first);
	} catch (error) {
		if (error instanceof FsSafeError && error.code === "path-mismatch") throw new RootPathObservationError(error);
		throw error;
	}
}
function captureRootPathObservedDirectory(observation, observed, publicPath, canonicalPath, rootCanonicalPath, rootIdentity) {
	if (!isNativeDirectoryObservationGuard(observed) && !observed.stat.isDirectory()) return false;
	let realPath;
	try {
		realPath = isNativeDirectoryObservationGuard(observed) ? observed.realPath : realpathSync.native(canonicalPath);
	} catch (error) {
		throw new RootPathObservationError(error);
	}
	const admitted = admitPathInsideRoot({
		rootPath: rootCanonicalPath,
		candidatePath: realPath,
		rootIdentity
	});
	if (!admitted) throw new RootPathObservationError(new FsSafeError("outside-workspace", "directory is outside workspace root"));
	if (isNativeDirectoryObservationGuard(observed)) {
		observed.dir = publicPath;
		observed.realPath = admitted.path;
		observation.directoryGuard = observed;
	} else observation.directoryGuard = extendDirectoryObservationGuard(observed, publicPath, admitted.path);
	return true;
}
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/root-path.js
init_atomic_io();
init_error_detail();
init_errors$1();
init_path();
init_root_boundary();
init_safe_path_segment();
init_windows_path_alias();
Object.freeze({
	allowFinalSymlinkForUnlink: false,
	allowFinalHardlinkForUnlink: false
}), Object.freeze({
	allowFinalSymlinkForUnlink: true,
	allowFinalHardlinkForUnlink: true
});
function resolveRootPathSyncWithCanonicalRootObservation(params, observeRoot) {
	return runSync(resolveRootPathInternal(params, {
		mode: "ordinary",
		observeRoot
	}, true));
}
function* resolveRootPathInternal(params, options = {}, synchronous = synchronousRootTraversal) {
	try {
		return yield* traverseRootPath(params, options, synchronous);
	} catch (error) {
		throw sanitizeRootPathError(error);
	}
}
function* prepareRootTraversal(params, rootPath, rootCanonicalPath, absolutePath, rawAbsolutePath, synchronous) {
	let raw = rawAbsolutePath;
	let trustedAbsolutePath = false;
	if (isForeignWindowsShareOrDevicePath(raw, [rootPath, rootCanonicalPath])) throw pathEscapeError({
		rootPath,
		absolutePath: raw,
		boundaryLabel: params.boundaryLabel
	});
	const direct = admitRawPathInsideRoot(rootPath, raw, params.rootIdentity);
	if (direct) {
		raw = direct.path;
		trustedAbsolutePath = direct.admission === "identity";
	} else {
		const canonical = admitRawPathInsideRoot(rootCanonicalPath, raw, params.rootIdentity);
		const relative = canonical?.relativePath ?? (yield* rawPathRelativeToCanonicalRoot(raw, rootCanonicalPath, params, synchronous));
		if (relative === void 0) throw pathEscapeError({
			rootPath,
			absolutePath: raw,
			boundaryLabel: params.boundaryLabel
		});
		trustedAbsolutePath = canonical?.admission === "identity";
		raw = relative === "" ? rootPath : `${rootPath}${path.sep}${relative}`;
	}
	return {
		params,
		rawAbsolutePath: raw,
		rootPath,
		rootCanonicalPath,
		absolutePath: trustedAbsolutePath ? resolvePathPreservingWindowsRoot(raw) : absolutePath,
		observationEligible: raw === rawAbsolutePath && !trustedAbsolutePath
	};
}
function captureValidRootPathInputs(params) {
	const rootPath = params.rootPath;
	assertNoNulPathInput(rootPath, "root path contains a NUL byte");
	const absolutePath = params.absolutePath;
	assertNoNulPathInput(absolutePath, "absolute path contains a NUL byte");
	assertNoWindowsPathAlias(rootPath, "filesystem", "root path uses a Windows filesystem namespace alias");
	assertNoWindowsPathAlias(absolutePath, "filesystem", "absolute path uses a Windows filesystem namespace alias");
	assertNoEmbeddedDriveRelativeSegment(rootPath, "root path");
	assertNoEmbeddedDriveRelativeSegment(absolutePath, "absolute path");
	const rootCanonicalPath = params.rootCanonicalPath;
	if (rootCanonicalPath !== void 0) {
		assertNoNulPathInput(rootCanonicalPath, "canonical root path contains a NUL byte");
		assertNoWindowsPathAlias(rootCanonicalPath, "filesystem", "canonical root path uses a Windows filesystem namespace alias");
		assertNoEmbeddedDriveRelativeSegment(rootCanonicalPath, "canonical root path");
	}
	const policy = params.policy;
	const rootIdentity = params.rootIdentity;
	return {
		rootPath,
		absolutePath,
		rootCanonicalPath,
		rootIdentity: rootIdentity == null ? void 0 : {
			dev: rootIdentity.dev,
			ino: rootIdentity.ino
		},
		boundaryLabel: params.boundaryLabel,
		policy: policy == null ? void 0 : { allowFinalSymlinkForUnlink: policy.allowFinalSymlinkForUnlink },
		rejectSymlinks: params.rejectSymlinks,
		rejectFinalSymlink: params.rejectFinalSymlink,
		rejectUnresolvedSymlinks: params.rejectUnresolvedSymlinks
	};
}
function assertNoEmbeddedDriveRelativeSegment(filePath, label) {
	if (process.platform !== "win32") return;
	const root = path.parse(filePath).root;
	assertNoDriveRelativePathSegments(filePath.slice(root.length).replaceAll("\\", "/"), label);
}
function createLexicalTraversalContext(params) {
	const relative = admitRawPathInsideRoot(params.rootPath, params.rawAbsolutePath, params.params.rootIdentity)?.relativePath;
	if (relative === void 0) throw new Error("Path traversal must begin at the root");
	const segments = splitTraversalSegments(relative);
	return {
		state: {
			segments,
			relativePath: relative,
			reuseLexicalCanonical: false,
			finalComponentIndex: segments.findLastIndex((segment) => segment !== "."),
			allowFinalSymlink: params.params.policy?.allowFinalSymlinkForUnlink === true,
			canonicalCursor: params.rootCanonicalPath,
			lexicalCursor: params.rootPath,
			preserveFinalSymlink: false,
			missingDepth: 0
		},
		resolveParams: params.params,
		rootPath: params.rootPath,
		rootCanonicalPath: params.rootCanonicalPath,
		absolutePath: params.absolutePath,
		observationEligible: params.observationEligible
	};
}
function createLexicalTraversalObservation(context, request) {
	const observation = createRootPathTraversalObservation(context, request);
	if (observation && observation.targetIndex >= 0) context.state.reuseLexicalCanonical = true;
	return observation;
}
function splitTraversalSegments(value) {
	const segments = value.split(process.platform === "win32" ? /[\\/]+/ : /\/+/).filter(Boolean);
	if (value.endsWith("/") || process.platform === "win32" && value.endsWith("\\")) segments.push(".");
	return segments;
}
function admitRawPathInsideRoot(rootPath, candidatePath, rootIdentity) {
	if (!path.isAbsolute(candidatePath)) return;
	const root = rootPath;
	const candidate = process.platform === "win32" ? candidatePath.replaceAll("/", path.sep) : candidatePath;
	if (process.platform === "win32") return admitPathInsideRoot({
		rootPath: root,
		candidatePath: candidate,
		rootIdentity
	});
	if (candidate === root) return {
		admission: "exact",
		path: candidate,
		relativePath: ""
	};
	const rootWithSep = root.endsWith(path.sep) ? root : `${root}${path.sep}`;
	return candidate.slice(0, rootWithSep.length) === rootWithSep ? {
		admission: "exact",
		path: candidate,
		relativePath: candidate.slice(rootWithSep.length)
	} : void 0;
}
function assertLexicalCursorInsideBoundary(context, candidatePath) {
	return assertInsideBoundary({
		boundaryLabel: context.resolveParams.boundaryLabel,
		rootCanonicalPath: context.rootCanonicalPath,
		rootIdentity: context.resolveParams.rootIdentity,
		candidatePath,
		absolutePath: context.absolutePath
	});
}
function advanceCanonicalCursorForSegment(context, segment) {
	const candidatePath = context.state.reuseLexicalCanonical ? context.state.lexicalCursor : resolvePathFromBasePreservingWindowsRoot(context.state.canonicalCursor, segment);
	context.state.canonicalCursor = assertLexicalCursorInsideBoundary(context, candidatePath);
}
function disableLexicalTraversalObservation(context, observation) {
	observation.enabled = false;
	context.state.reuseLexicalCanonical = false;
}
function finalizeLexicalResolution(context, kind) {
	context.state.canonicalCursor = assertLexicalCursorInsideBoundary(context, context.state.canonicalCursor);
	return {
		absolutePath: context.absolutePath,
		canonicalPath: context.state.canonicalCursor,
		rootPath: context.rootPath,
		rootCanonicalPath: context.rootCanonicalPath,
		relativePath: relativeInsideRoot(context.rootCanonicalPath, context.state.canonicalCursor),
		exists: kind !== "missing",
		kind
	};
}
function applyResolvedSymlinkHop(context, linkCanonical) {
	let admitted;
	try {
		admitted = assertLexicalCursorInsideBoundary(context, linkCanonical);
	} catch {
		throw symlinkEscapeError({
			boundaryLabel: context.resolveParams.boundaryLabel,
			rootCanonicalPath: context.rootCanonicalPath,
			symlinkPath: context.state.lexicalCursor
		});
	}
	context.state.canonicalCursor = admitted;
	context.state.lexicalCursor = admitted;
}
function applyParentTraversalStep(context) {
	context.state.lexicalCursor = resolvePathFromBasePreservingWindowsRoot(context.state.lexicalCursor, "..");
	advanceCanonicalCursorForSegment(context, "..");
	if (context.state.missingDepth > 0) context.state.missingDepth -= 1;
}
function assertDirectoryBeforeMoreSegments(stat, pathname, isLast) {
	if (!isLast && !stat.isDirectory()) throw Object.assign(/* @__PURE__ */ new Error(`Path component is not a directory: ${pathname}`), { code: "ENOTDIR" });
}
function* assertResolvedLinkDirectory(pathname, isLast, synchronous) {
	if (isLast) return;
	assertDirectoryBeforeMoreSegments(synchronous ? fs.statSync(pathForWindowsFilesystem(pathname)) : yield* wait(fsp.stat(pathForWindowsFilesystem(pathname))), pathname, isLast);
}
function* traverseRootPath(params, { mode = "native", observation: observationOutput, observeRoot, removalReceipts }, synchronous) {
	const input = captureValidRootPathInputs(params);
	const rawAbsolutePath = absolutePathWithRawSegments(input.absolutePath);
	const rootPath = resolvePathPreservingWindowsRoot(input.rootPath);
	const absolutePath = resolvePathPreservingWindowsRoot(rawAbsolutePath);
	const rootCanonicalPath = input.rootCanonicalPath ? resolvePathPreservingWindowsRoot(input.rootCanonicalPath) : yield* resolveExistingAncestorProcedure(rootPath, mode, synchronous);
	assertNoWindowsPathAlias(rootPath);
	assertNoWindowsPathAlias(absolutePath);
	assertNoWindowsPathAlias(rootCanonicalPath);
	if (observeRoot) yield* wait(observeRoot(rootCanonicalPath));
	const context = createLexicalTraversalContext(yield* prepareRootTraversal(input, rootPath, rootCanonicalPath, absolutePath, rawAbsolutePath, synchronous));
	const { state } = context;
	const observation = createLexicalTraversalObservation(context, observationOutput?.request);
	for (let idx = 0; idx < state.segments.length; idx += 1) {
		const segment = state.segments[idx] ?? "";
		const isLast = idx === state.segments.length - 1;
		if (segment === ".") continue;
		if (segment === "..") {
			applyParentTraversalStep(context);
			continue;
		}
		state.lexicalCursor = path.join(state.lexicalCursor, segment);
		if (state.missingDepth > 0) {
			advanceCanonicalCursorForSegment(context, segment);
			state.missingDepth += 1;
			continue;
		}
		let stat;
		let observed;
		try {
			if (removalReceipts && !isLast) {
				const directoryStat = fs.lstatSync(pathForWindowsFilesystem(state.lexicalCursor), { bigint: true });
				if (directoryStat.isDirectory() && !directoryStat.isSymbolicLink()) removalReceipts.observeDirectory(state.lexicalCursor, directoryStat);
				stat = directoryStat;
			} else {
				const directorySlot = observation?.enabled === true && idx === observation.directoryIndex;
				const targetSlot = observation?.enabled === true && idx === observation.targetIndex;
				if (directorySlot || targetSlot) observed = inspectRootPathTraversalEntry(state.lexicalCursor, directorySlot, observation);
				stat = isNativeDirectoryObservationGuard(observed) ? void 0 : observed?.stat ?? (synchronous ? fs.lstatSync(state.lexicalCursor) : yield* wait(fsp.lstat(state.lexicalCursor)));
			}
		} catch (error) {
			if (observation?.enabled && observation.request.kind === "stat" && idx === observation.targetIndex && observation.directoryGuard) {
				const parentReceipt = {
					kind: "stat-parent",
					rootGuard: observation.request.rootGuard,
					directoryGuard: observation.directoryGuard,
					directoryObserver: observation.directoryObserver,
					targetPath: state.lexicalCursor
				};
				throw new RootPathObservationError(error instanceof RootPathObservationError ? error.error : sanitizeRootPathError(error), parentReceipt, !(error instanceof RootPathObservationError));
			}
			if (!isNotFoundPathError(error)) throw error;
			advanceCanonicalCursorForSegment(context, segment);
			state.missingDepth = 1;
			continue;
		}
		if (isNativeDirectoryObservationGuard(observed)) {
			advanceCanonicalCursorForSegment(context, segment);
			captureRootPathObservedDirectory(observation, observed, state.lexicalCursor, state.canonicalCursor, context.rootCanonicalPath, context.resolveParams.rootIdentity);
			if (idx === observation.targetIndex) {
				observation.targetPath = state.canonicalCursor;
				observation.target = observed;
			}
			continue;
		}
		if (!stat) throw new Error("directory observation did not return metadata");
		const isSymbolicLink = stat.isSymbolicLink();
		if (!isSymbolicLink) assertDirectoryBeforeMoreSegments(stat, state.lexicalCursor, isLast);
		if (isSymbolicLink && (context.resolveParams.rejectFinalSymlink === true && idx === state.finalComponentIndex || context.resolveParams.rejectSymlinks === true && isLast)) throw new FsSafeError("symlink", "symlink path component not allowed");
		const preserveFinalSymlink = isSymbolicLink && state.allowFinalSymlink && isLast;
		if (!isSymbolicLink || preserveFinalSymlink) {
			state.preserveFinalSymlink = preserveFinalSymlink;
			advanceCanonicalCursorForSegment(context, segment);
			if (observation?.enabled && isSymbolicLink) disableLexicalTraversalObservation(context, observation);
			if (observation?.enabled && idx === observation.directoryIndex) {
				if (!(observed?.identity && captureRootPathObservedDirectory(observation, observed, state.canonicalCursor, state.canonicalCursor, context.rootCanonicalPath, context.resolveParams.rootIdentity))) disableLexicalTraversalObservation(context, observation);
			}
			if (observation?.enabled && idx === observation.targetIndex) {
				observation.targetPath = state.canonicalCursor;
				observation.target = observed?.identity ? observed : void 0;
			}
			if (state.preserveFinalSymlink) break;
			continue;
		}
		if (observation?.enabled) disableLexicalTraversalObservation(context, observation);
		const linkCanonical = yield* resolveSymlinkHopPath(state.lexicalCursor, mode, context.resolveParams.rejectUnresolvedSymlinks, 64, synchronous);
		applyResolvedSymlinkHop(context, linkCanonical);
		if (context.resolveParams.rejectSymlinks === true) throw new FsSafeError("symlink", "symlink path component not allowed");
		yield* assertResolvedLinkDirectory(linkCanonical, isLast, synchronous);
	}
	const completeObservation = observation?.enabled === true && observation.directoryGuard !== void 0 && observation.targetPath === state.canonicalCursor && observation.target !== void 0;
	const kind = completeObservation ? isNativeDirectoryObservationGuard(observation.target) ? "directory" : toResolvedKind(observation.target.stat) : yield* getPathKind(state.canonicalCursor, state.preserveFinalSymlink, synchronous);
	if (completeObservation && observationOutput) observationOutput.receipt = {
		kind: observation.request.kind,
		rootGuard: observation.request.rootGuard,
		directoryGuard: observation.directoryGuard,
		directoryObserver: observation.directoryObserver,
		targetPath: observation.targetPath,
		target: observation.target
	};
	return finalizeLexicalResolution(context, kind);
}
function* getPathKind(absolutePath, preserveFinalSymlink, synchronous) {
	try {
		const operationPath = pathForWindowsFilesystem(absolutePath);
		return toResolvedKind(preserveFinalSymlink ? synchronous ? fs.lstatSync(operationPath) : yield* wait(fsp.lstat(operationPath)) : synchronous ? fs.statSync(operationPath) : yield* wait(fsp.stat(operationPath)));
	} catch (error) {
		if (isNotFoundPathError(error)) return "missing";
		throw error;
	}
}
function toResolvedKind(stat) {
	if (stat.isFile()) return "file";
	if (stat.isDirectory()) return "directory";
	if (stat.isSymbolicLink()) return "symlink";
	return "other";
}
function relativeInsideRoot(rootPath, targetPath) {
	const relative = path.relative(resolvePathPreservingWindowsRoot(rootPath), resolvePathPreservingWindowsRoot(targetPath));
	if (!relative || relative === ".") return "";
	if (isPathRelativeEscape(relative)) return "";
	return relative;
}
function assertInsideBoundary(params) {
	const admitted = admitPathInsideRoot({
		rootPath: params.rootCanonicalPath,
		candidatePath: params.candidatePath,
		rootIdentity: params.rootIdentity
	});
	if (admitted) return admitted.path;
	throw new Error(`Path resolves outside ${params.boundaryLabel} (${shortPath(params.rootCanonicalPath)}): ${shortPath(params.absolutePath)}`);
}
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/root-symlink-policy.js
function readSymlinkResolution(symlinks) {
	return {
		rejectSymlinks: symlinks !== "follow-within-root" && symlinks !== "follow-parents-within-root",
		rejectFinalSymlink: symlinks === "follow-parents-within-root"
	};
}
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/pinned-open.js
init_atomic_io();
init_device_path();
init_errors$1();
init_strict_file_identity();
init_windows_path_alias();
init_realpath();
const openFd = promisify(fs.open);
const statFd = promisify(fs.fstat);
const closeFd = promisify(fs.close);
function isExpectedPathError(error) {
	const code = typeof error === "object" && error !== null && "code" in error ? String(error.code) : "";
	return code === "ENOENT" || code === "ENOTDIR" || code === "ELOOP";
}
function openPinnedFileSync(params) {
	return runSync(openPinnedFileProcedure(params, false));
}
function openPinnedFile(params) {
	return runAsync(openPinnedFileProcedure(params, true));
}
function* openPinnedFileProcedure(params, asynchronous) {
	const filePath = params.filePath;
	const resolvedPath = params.resolvedPath;
	const ioFs = params.ioFs ?? fs;
	const allowedType = params.allowedType ?? "file";
	const rejectPathSymlink = params.rejectPathSymlink === true;
	const finalAdmission = params.finalAdmission;
	const statPolicy = {
		rejectHardlinks: params.rejectHardlinks,
		rejectLeafSymlinks: params.rejectLeafSymlinks,
		maxBytes: params.maxBytes
	};
	const openReadFlags = resolveReadOpenFlags({ constants: ioFs.constants });
	const admittedFile = params.admittedFile;
	let fd = admittedFile?.fd ?? null;
	try {
		assertNoWindowsPathAlias(filePath, "filesystem", "file path uses a Windows filesystem namespace alias");
		if (resolvedPath !== void 0) assertNoWindowsPathAlias(resolvedPath, "filesystem", "resolved path uses a Windows filesystem namespace alias");
		if (isUnsafeDeviceReadPath(filePath)) return {
			ok: false,
			reason: "validation"
		};
		if (rejectPathSymlink) {
			if ((asynchronous ? yield* wait(fsp.lstat(filePath)) : ioFs.lstatSync(filePath)).isSymbolicLink()) return {
				ok: false,
				reason: "validation"
			};
		}
		const realPath = resolvedPath ?? (asynchronous ? yield* wait(fsp.realpath(filePath)) : ioFs === fs ? realpathSync(filePath) : ioFs.realpathSync(filePath));
		assertNoWindowsPathAlias(realPath, "filesystem", "resolved path uses a Windows filesystem namespace alias");
		if (isUnsafeDeviceReadPath(realPath)) return {
			ok: false,
			reason: "validation"
		};
		const admitStat = (stat) => {
			assertAllowedStat(stat, allowedType, statPolicy);
			return stat;
		};
		function* inspectPath(expected) {
			return asynchronous ? yield* wait(inspectFileIdentity(async () => admitStat(await fsp.lstat(realPath, { bigint: true })), expected)) : inspectFileIdentitySync(() => admitStat(ioFs.lstatSync(realPath, { bigint: true })), expected);
		}
		const preOpenStat = yield* inspectPath();
		fd ??= asynchronous ? yield* wait(openFd(realPath, openReadFlags)) : ioFs.openSync(realPath, openReadFlags);
		const identity = asynchronous ? yield* wait(inspectFileIdentity(async () => admitStat(await statFd(fd, { bigint: true })), preOpenStat)) : inspectFileIdentitySync(() => admitStat(ioFs.fstatSync(fd, { bigint: true })), preOpenStat);
		yield* inspectPath(identity);
		const admittedPath = finalAdmission ? yield* wait(finalAdmission({
			path: realPath,
			descriptorIdentity: identity
		})) : realPath;
		const openedStat = numberStats(identity);
		const opened = {
			ok: true,
			path: admittedPath,
			fd,
			stat: openedStat,
			identity,
			...admittedFile ? { close: admittedFile.close } : {}
		};
		fd = null;
		return opened;
	} catch (error) {
		if (error instanceof FsSafeError) return {
			ok: false,
			reason: "validation",
			error
		};
		if (isExpectedPathError(error)) return {
			ok: false,
			reason: "path",
			error
		};
		return {
			ok: false,
			reason: "io",
			error
		};
	} finally {
		if (fd !== null) try {
			if (admittedFile) admittedFile.close();
			else if (asynchronous) yield* wait(closeFd(fd));
			else ioFs.closeSync(fd);
		} catch {}
	}
}
function assertAllowedStat(stat, allowedType, params) {
	if (stat.isSymbolicLink() && params.rejectLeafSymlinks) throw new FsSafeError("symlink", "symlink not allowed");
	if (stat.isSymbolicLink() || !(allowedType === "directory" ? stat.isDirectory() : stat.isFile())) throw new FsSafeError("not-file", "path does not have the required file type");
	if (params.rejectHardlinks && stat.isFile() && stat.nlink > 1n) throw new FsSafeError("hardlink", "path must not be hardlinked");
	if (params.maxBytes !== void 0 && stat.isFile() && stat.size > params.maxBytes) throw new FsSafeError("too-large", "file exceeds byte limit");
}
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/root-file-final-admission.js
init_atomic_io();
init_errors$1();
init_realpath();
init_root_boundary();
init_root_errors();
init_strict_file_identity();
init_windows_path_alias();
function rootIdentityMismatch(cause) {
	return new FsSafeError("path-mismatch", "canonical root directory identity changed or could not be verified", cause === void 0 ? {} : { cause });
}
function* inspectCanonicalRoot(ioFs, rootPath, expected, asynchronous = false) {
	try {
		assertNoWindowsPathAlias(rootPath);
		const operationPath = ioFs === fs ? pathForWindowsFilesystem(rootPath) : rootPath;
		const inspect = (stat) => {
			if (!stat.isDirectory() || stat.isSymbolicLink()) throw rootIdentityMismatch();
			return stat;
		};
		return asynchronous ? yield* wait(inspectFileIdentity(async () => inspect(await fsp.lstat(operationPath, { bigint: true })), expected)) : inspectFileIdentitySync(() => inspect(ioFs.lstatSync(operationPath, { bigint: true })), expected);
	} catch (error) {
		if (expected && isExpectedPathError(error)) throw rootIdentityMismatch(error);
		throw error;
	}
}
function observeCanonicalRoot(ioFs, rootPath) {
	return runSync(observeCanonicalRootProcedure(ioFs, rootPath, false));
}
function* observeCanonicalRootProcedure(ioFs, rootPath, asynchronous) {
	try {
		const stat = yield* inspectCanonicalRoot(ioFs, rootPath, void 0, asynchronous);
		const identity = Object.freeze({
			dev: stat.dev,
			ino: stat.ino
		});
		let observedPath = rootPath;
		if (ioFs === fs) {
			const operationPath = pathForWindowsFilesystem(rootPath);
			observedPath = asynchronous ? yield* wait(realpathNative(operationPath)) : realpathSync.native(operationPath);
			if (observedPath !== rootPath) yield* inspectCanonicalRoot(ioFs, observedPath, identity, asynchronous);
		}
		return {
			ok: true,
			path: observedPath,
			identity
		};
	} catch (error) {
		return {
			ok: false,
			error
		};
	}
}
function resolveConsumedPath(ioFs, filePath) {
	return ioFs === fs ? realpathSync.native(filePath) : ioFs.realpathSync(filePath);
}
function createRootFileFinalAdmission(ioFs, root, boundaryLabel, rejectHardlinks = true) {
	return (params) => runSync(admitRootFile(ioFs, root, boundaryLabel, rejectHardlinks, params, false));
}
function createRootFileFinalAdmissionAsync(root, boundaryLabel, rejectHardlinks) {
	return (params) => runAsync(admitRootFile(fs, root, boundaryLabel, rejectHardlinks, params, true));
}
function* admitRootFile(ioFs, root, boundaryLabel, rejectHardlinks, { path: consumedPath, descriptorIdentity }, asynchronous) {
	const inspectRoot = (candidateRootPath, expected) => {
		runSync(inspectCanonicalRoot(ioFs, candidateRootPath, expected));
	};
	yield* inspectCanonicalRoot(ioFs, root.path, root.identity, asynchronous);
	const canonicalPath = asynchronous ? yield* wait(realpathNative(consumedPath)) : resolveConsumedPath(ioFs, consumedPath);
	assertNoWindowsPathAlias(canonicalPath, "filesystem", "resolved file path uses a Windows filesystem namespace alias");
	const admitted = admitPathInsideRoot({
		rootPath: root.path,
		candidatePath: canonicalPath,
		rootIdentity: root.identity,
		inspectCandidateRoot: inspectRoot
	});
	if (!admitted) throw new FsSafeError("outside-workspace", `resolved path escapes ${boundaryLabel}`);
	try {
		const current = asynchronous ? yield* wait(inspectFileIdentity(() => fsp.lstat(admitted.path, { bigint: true }), descriptorIdentity)) : inspectFileIdentitySync(() => ioFs.lstatSync(admitted.path, { bigint: true }), descriptorIdentity);
		if (rejectHardlinks && current.isFile() && current.nlink > 1n) throw hardlinkedPathNotAllowedError();
	} catch (error) {
		if (isExpectedPathError(error)) throw new FsSafeError("path-mismatch", "canonical file identity changed or could not be verified", { cause: error });
		throw error;
	}
	yield* inspectCanonicalRoot(ioFs, root.path, root.identity, asynchronous);
	return admitted.path;
}
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/root-file.js
init_atomic_io();
init_windows_path_alias();
init_errors$1();
function absoluteRootFilePath(filePath) {
	if (path.isAbsolute(filePath)) return filePath;
	const drive = path.parse(filePath).root;
	return `${drive ? path.resolve(drive) : process.cwd()}${path.sep}${filePath.slice(drive.length)}`;
}
function openRootFileSync(params) {
	const ioFs = params.ioFs ?? fs;
	const rawAbsolutePath = params.absolutePath;
	let resolved;
	try {
		const absolutePath = absoluteRootFilePath(rawAbsolutePath);
		assertNoWindowsPathAlias(absolutePath);
		const rootPath = params.rootPath;
		const rootRealPath = params.rootRealPath;
		const boundaryLabel = params.boundaryLabel;
		let rootObservation;
		resolved = mapResolvedRootPath(absolutePath, boundaryLabel, resolveRootPathSyncWithCanonicalRootObservation({
			absolutePath,
			rootPath,
			rootCanonicalPath: rootRealPath,
			boundaryLabel,
			...readSymlinkResolution(params.symlinks ?? (params.rejectSymlinks === false ? "follow-within-root" : "reject")),
			skipLexicalRootCheck: params.skipLexicalRootCheck
		}, (rootCanonicalPath) => {
			rootObservation = observeCanonicalRoot(ioFs, rootCanonicalPath);
		}), rootObservation);
	} catch (error) {
		resolved = toBoundaryValidationError(error);
	}
	return finalizeRootFileOpen({
		resolved,
		maxBytes: params.maxBytes,
		rejectHardlinks: params.rejectHardlinks,
		allowedType: params.allowedType,
		ioFs
	});
}
function finalizeRootFileOpen(params) {
	return runSync(finalizeRootFileOpenProcedure(params, false));
}
function* finalizeRootFileOpenProcedure(params, asynchronous) {
	if ("ok" in params.resolved) return params.resolved;
	const resolved = params.resolved;
	const rejectHardlinks = params.rejectHardlinks ?? true;
	const input = {
		filePath: resolved.absolutePath,
		resolvedPath: resolved.resolvedPath,
		rejectHardlinks,
		maxBytes: params.maxBytes,
		allowedType: params.allowedType,
		ioFs: params.ioFs,
		admittedFile: params.admittedFile,
		rejectLeafSymlinks: params.rejectLeafSymlinks
	};
	const opened = asynchronous ? yield* wait(openPinnedFile({
		...input,
		finalAdmission: createRootFileFinalAdmissionAsync(resolved.rootObservation, resolved.boundaryLabel, rejectHardlinks)
	})) : openPinnedFileSync({
		...input,
		finalAdmission: createRootFileFinalAdmission(params.ioFs, resolved.rootObservation, resolved.boundaryLabel, rejectHardlinks)
	});
	if (!opened.ok) return opened;
	return {
		ok: true,
		path: opened.path,
		fd: opened.fd,
		stat: opened.stat,
		exactIdentity: exactFileIdentity(opened.identity),
		rootRealPath: resolved.rootRealPath,
		...opened.close ? { close: opened.close } : {}
	};
}
function toBoundaryValidationError(error) {
	return {
		ok: false,
		reason: "validation",
		error
	};
}
function mapResolvedRootPath(absolutePath, boundaryLabel, resolved, rootObservation) {
	if (!rootObservation) return toBoundaryValidationError(new FsSafeError("path-mismatch", "canonical root identity was not observed"));
	if (!rootObservation.ok) return toRootObservationError(rootObservation.error);
	return {
		absolutePath,
		resolvedPath: resolved.canonicalPath,
		rootRealPath: rootObservation.path,
		boundaryLabel,
		rootObservation
	};
}
function toRootObservationError(error) {
	if (error instanceof FsSafeError) return toBoundaryValidationError(error);
	if (isExpectedPathError(error)) return {
		ok: false,
		reason: "path",
		error
	};
	return {
		ok: false,
		reason: "io",
		error
	};
}
// node_modules/.pnpm/@openclaw+fs-safe@0.29.1/node_modules/@openclaw/fs-safe/dist/json.js
init_bounded_read();
init_windows_path_alias();
function isRecord(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
function resolveInvalidMessage(invalidMessage, relativePath) {
	if (typeof invalidMessage === "function") return invalidMessage(relativePath);
	return invalidMessage ?? `${relativePath} has an unexpected shape`;
}
function readRootStructuredFileSyncInternal(options, parser) {
	let absolutePath;
	let relativePath;
	let rootDir;
	let rootRealPath;
	try {
		rootDir = options.rootDir;
		relativePath = options.relativePath;
		rootRealPath = options.rootRealPath;
		assertNoWindowsPathAlias(rootDir);
		assertNoWindowsPathAlias(relativePath, "relative");
		if (rootRealPath !== void 0) assertNoWindowsPathAlias(rootRealPath);
		absolutePath = path.resolve(rootDir, relativePath);
		assertNoWindowsPathAlias(absolutePath);
	} catch (error) {
		return {
			ok: false,
			reason: "open",
			failure: {
				ok: false,
				reason: "validation",
				error
			}
		};
	}
	const boundaryLabel = options.boundaryLabel;
	const rejectHardlinks = options.rejectHardlinks;
	const maxBytes = options.maxBytes;
	const opened = openRootFileSync({
		absolutePath,
		rootPath: rootDir,
		rootRealPath,
		boundaryLabel,
		rejectHardlinks,
		maxBytes,
		allowedType: "file"
	});
	if (!opened.ok) return {
		ok: false,
		reason: "open",
		failure: opened
	};
	try {
		const raw = maxBytes === void 0 ? fs.readFileSync(opened.fd, "utf8") : readFileDescriptorBoundedSync(opened.fd, maxBytes).toString("utf8");
		const parse = parser.parse;
		const parsed = Reflect.apply(parse, parser, [raw]);
		const validate = parser.validate;
		if (validate && !Reflect.apply(validate, parser, [parsed])) return {
			ok: false,
			reason: "invalid",
			error: resolveInvalidMessage(parser.invalidMessage, relativePath)
		};
		return {
			ok: true,
			value: parsed,
			stat: opened.stat,
			path: opened.path,
			rootRealPath: opened.rootRealPath
		};
	} catch (error) {
		return {
			ok: false,
			reason: "parse",
			error: `failed to parse ${relativePath}: ${String(error)}`
		};
	} finally {
		fs.closeSync(opened.fd);
	}
}
function readRootJsonObjectSync(options) {
	return readRootStructuredFileSyncInternal(options, {
		parse: (raw) => JSON.parse(raw),
		validate: isRecord,
		invalidMessage: (relativePath) => `${relativePath} must contain a JSON object`
	});
}
resolveRuntimeProcessDistRoot(fileURLToPath(import.meta.url));
/** @param {string} currentPath */
function resolveRuntimeProcessDistRoot(currentPath) {
	const index = currentPath.replaceAll(path.sep, "/").lastIndexOf("/dist/");
	return index >= 0 ? currentPath.slice(0, index + 6) : void 0;
}
// src/daemon/runtime-binary.ts
function normalizeRuntimeBasename(execPath) {
	const trimmed = execPath.trim().replace(/^["']|["']$/g, "");
	const lastSlash = Math.max(trimmed.lastIndexOf("/"), trimmed.lastIndexOf("\\"));
	return (lastSlash === -1 ? trimmed : trimmed.slice(lastSlash + 1)).trim().toLowerCase();
}
function isBunRuntime(execPath) {
	const base = normalizeRuntimeBasename(execPath);
	return base === "bun" || base === "bun.exe";
}
[.../* @__PURE__ */ new Set([
	"-r",
	"--preload",
	"--require",
	"--import",
	"--loader",
	"--experimental-loader",
	"--test-reporter",
	"--test-global-setup"
])];
// src/infra/runtime-worker-url.ts
function resolveRuntimeWorkerUrl(params) {
	if (params.root !== void 0) return pathToFileURL(path.join(params.root, "dist", params.distWorkerPath));
	const currentPath = fileURLToPath(params.currentModuleUrl);
	const distRoot = resolveRuntimeProcessDistRoot(currentPath);
	if (distRoot !== void 0) {
		let workerPath = params.distWorkerPath;
		if (params.package) {
			const packageRoot = path.resolve(distRoot, "..");
			const manifest = readRootJsonObjectSync({
				rootDir: packageRoot,
				relativePath: "package.json",
				boundaryLabel: "runtime worker package",
				rejectHardlinks: false
			});
			if (!manifest.ok) throw new Error(`Cannot resolve runtime worker package: ${packageRoot}/package.json`);
			if (manifest.value.name === params.package.name) workerPath = params.package.distWorkerPath;
		}
		return pathToFileURL(path.join(distRoot, workerPath));
	}
	const extension = params.sourceExtension ?? (path.extname(currentPath) || ".js");
	return new URL(`./${params.sourceWorkerName}${extension}`, params.currentModuleUrl);
}
function isBunTargetRuntime(execPath) {
	return execPath === process.execPath ? Boolean(process.versions.bun) : isBunRuntime(execPath);
}
function resolveRuntimeArgs(execPath = process.execPath) {
	return isBunTargetRuntime(execPath) ? ["--no-install"] : [];
}
function runtimeNeedsTypeScriptLoader(modulePath, execPath = process.execPath) {
	return /\.[cm]?ts$/.test(modulePath) && !isBunTargetRuntime(execPath);
}
function sourceWorkerPreload() {
	return ["--import", resolveRuntimeWorkerUrl(runtimeProcessEntrypoints.workerThreadLoader).href];
}
function resolveRuntimeWorkerArgv(url, execPath = process.execPath) {
	const entry = fileURLToPath(url);
	return [...runtimeNeedsTypeScriptLoader(entry, execPath) ? sourceWorkerPreload() : resolveRuntimeArgs(execPath), entry];
}
function resolveRuntimeWorkerEnv(url, env) {
	if (isEmbeddedStandaloneModule(url.href)) return {
		...env,
		BUN_BE_BUN: "0"
	};
	return resolveRuntimeScriptEnv(env);
}
// src/infra/runtime-process-url.ts
init_cli_invocation();
function createSealedRuntimeProcessEntrypoints(group, currentModuleUrl) {
	const runtimeEntries = new Map(Object.entries(createRuntimeProcessEntrypoints(currentModuleUrl)));
	return runtimeProcessSealedManifest[group].entries.map(([name, entry]) => ({
		name,
		url: new URL(`./${runtimeEntries.get(entry)?.distWorkerPath ?? `${entry}.mjs`}`, currentModuleUrl)
	}));
}
const sealedEntrypoints = /* @__PURE__ */ new Map();
function registerSealedRuntimeProcessEntrypoints(group, currentModuleUrl) {
	createSealedRuntimeProcessEntrypoints(group, currentModuleUrl).forEach(({ name, url }) => {
		sealedEntrypoints.set(name, url);
	});
}
function resolveRuntimeProcessEntrypointUrl(name) {
	return sealedEntrypoints.get(name) ?? resolveRuntimeWorkerUrl(runtimeProcessEntrypoints[name]);
}
// packages/normalization-core/src/expect.ts
function expectDefined(value, context) {
	if (value === null || value === void 0) throw new Error("expected " + context + " to be defined");
	return value;
}
// packages/normalization-core/src/stable-node-path.ts
function stableHomebrewNodePathCandidates(nodePath) {
	const cellarMatch = nodePath.match(/^(.+?)[\\/]Cellar[\\/]([^\\/]+)[\\/][^\\/]+[\\/]bin[\\/]node$/);
	if (!cellarMatch) return [];
	const prefix = expectDefined(cellarMatch[1], "cellar match capture group 1");
	const formula = expectDefined(cellarMatch[2], "cellar match capture group 2");
	const pathModule = nodePath.includes("\\") ? path.win32 : path.posix;
	const candidates = [pathModule.join(prefix, "opt", formula, "bin", "node")];
	if (formula === "node") candidates.push(pathModule.join(prefix, "bin", "node"));
	return candidates;
}
// src/infra/stable-node-path.ts
function resolveLaunchableNodePath(nodePath = process.execPath) {
	if (existsSync(nodePath)) return nodePath;
	return stableHomebrewNodePathCandidates(nodePath).find(existsSync) ?? nodePath;
}
// packages/normalization-core/src/error-coercion.ts
function readProperty(value, key) {
	try {
		return value[key];
	} catch {
		return;
	}
}
function extractErrorCode(err) {
	if (!err || typeof err !== "object") return;
	const code = readProperty(err, "code");
	return typeof code === "string" || typeof code === "number" ? String(code) : void 0;
}
// node_modules/.pnpm/@openclaw+proc-safe@0.7.0/node_modules/@openclaw/proc-safe/dist/errors.js
var ProcSafeError;
var init_errors = __esmMin((() => {
	ProcSafeError = class extends Error {
		code;
		details;
		constructor(code, message, options = {}) {
			super(message, options);
			this.name = "ProcSafeError";
			this.code = code;
			this.details = options.details;
		}
	};
}));
// node_modules/.pnpm/@openclaw+proc-safe@0.7.0/node_modules/@openclaw/proc-safe/dist/native-error.js
/** Internal native errors carry a closed code before the first colon. */
function fromNativeError(error) {
	if (error instanceof ProcSafeError) return error;
	const message = error instanceof Error ? error.message : String(error);
	const code = message.slice(0, message.indexOf(":"));
	const dbusErrorName = /^[^:]+: dbus-error\[([A-Za-z0-9_.]+)\]$/.exec(message)?.[1];
	const peerUidMismatch = /^access-denied: peer-uid-mismatch\[(\d+),(\d+)\]$/.exec(message);
	const pinAccess = /^invalid-argument: insufficient-pin-access\[(lifetime-owner|job-member),(observe|lifetime-owner|job-member)\]$/.exec(message);
	return new ProcSafeError(nativeCodes.has(code) ? code : "operation-failed", message, {
		cause: error,
		...dbusErrorName ? { details: { dbusErrorName } } : {},
		...peerUidMismatch ? { details: {
			reason: "peer-uid-mismatch",
			expectedUid: Number(peerUidMismatch[1]),
			actualUid: Number(peerUidMismatch[2])
		} } : {},
		...pinAccess ? { details: {
			reason: "insufficient-pin-access",
			required: pinAccess[1],
			actual: pinAccess[2]
		} } : {},
		...code === "access-denied" && message === "access-denied: visibility-policy" ? { details: { reason: "visibility-policy" } } : {},
		...code === "operation-failed" && message === "operation-failed: not-a-child" ? { details: { reason: "not-a-child" } } : {}
	});
}
var nativeCodes;
var init_native_error = __esmMin((() => {
	init_errors();
	nativeCodes = /* @__PURE__ */ new Set([
		"unsupported-platform",
		"helper-unavailable",
		"access-denied",
		"layout-mismatch",
		"timeout",
		"incomplete",
		"invalid-argument",
		"operation-failed"
	]);
}));
// node_modules/.pnpm/@openclaw+proc-safe@0.7.0/node_modules/@openclaw/proc-safe/dist/native-load-error.js
/** Recognize only a resolver error naming the selected package, not a missing child dependency. */
function isMissingNativePackage(error, packageName) {
	if (!(error instanceof Error) || !("code" in error) || error.code !== "MODULE_NOT_FOUND") return false;
	const firstLine = error.message.split("\n", 1)[0];
	const missing = `Cannot find module '${packageName}'`;
	return firstLine === missing || firstLine?.startsWith(`${missing} from '`) === true && firstLine.endsWith("'");
}
var init_native_load_error = __esmMin((() => {}));
// node_modules/.pnpm/@openclaw+proc-safe@0.7.0/node_modules/@openclaw/proc-safe/dist/native.js
function getNativeModeSetting() {
	const mode = process.env.PROC_SAFE_NATIVE ?? "auto";
	if (mode !== "auto" && mode !== "off" && mode !== "require") throw new ProcSafeError("invalid-argument", "PROC_SAFE_NATIVE must be auto, off, or require");
	return {
		mode,
		source: process.env.PROC_SAFE_NATIVE === void 0 ? "default" : "PROC_SAFE_NATIVE"
	};
}
function classifyLoadFailure(error, packageName) {
	try {
		const code = typeof error === "object" && error !== null && "code" in error ? error.code : void 0;
		if (isMissingNativePackage(error, packageName)) try {
			require.resolve(packageName);
		} catch (resolutionError) {
			if (isMissingNativePackage(resolutionError, packageName)) return { reason: "package-missing" };
		}
		return {
			reason: "load-failed",
			code: typeof code === "string" && [
				"ERR_DLOPEN_FAILED",
				"MODULE_NOT_FOUND",
				"ERR_MODULE_NOT_FOUND",
				"ERR_PACKAGE_PATH_NOT_EXPORTED",
				"ERR_INVALID_PACKAGE_CONFIG",
				"EACCES",
				"EPERM",
				"ENOENT"
			].includes(code) ? code : "UNKNOWN"
		};
	} catch {
		return {
			reason: "load-failed",
			code: "UNKNOWN"
		};
	}
}
function isMuslFilename(file) {
	return file.includes("libc.musl-") || file.includes("ld-musl-");
}
function isMuslFromReport() {
	try {
		if (!process.report || typeof process.report.getReport !== "function") return void 0;
		const report = process.report.getReport();
		if (report.header?.glibcVersionRuntime) return false;
		if (report.sharedObjects?.some(isMuslFilename)) return true;
	} catch {}
}
function isMuslFromFilesystem() {
	for (const directory of ["/lib", "/usr/lib"]) try {
		if (readdirSync(directory).some(isMuslFilename)) return true;
	} catch {}
}
function readUInt(buffer, offset, bytes, littleEndian) {
	if (offset < 0 || offset + bytes > buffer.length) return void 0;
	if (bytes === 2) return littleEndian ? buffer.readUInt16LE(offset) : buffer.readUInt16BE(offset);
	if (bytes === 4) return littleEndian ? buffer.readUInt32LE(offset) : buffer.readUInt32BE(offset);
	const value = littleEndian ? buffer.readBigUInt64LE(offset) : buffer.readBigUInt64BE(offset);
	return value <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(value) : void 0;
}
function isMuslFromElfInterpreter() {
	let fd;
	try {
		fd = openSync(process.execPath, "r");
		const header = Buffer.alloc(64);
		if (readSync(fd, header, 0, header.length, 0) < 52) return void 0;
		if (!header.subarray(0, 4).equals(Buffer.from([
			127,
			69,
			76,
			70
		]))) return void 0;
		const elfClass = header[4];
		const dataEncoding = header[5];
		if (elfClass !== 1 && elfClass !== 2 || dataEncoding !== 1 && dataEncoding !== 2) return;
		const littleEndian = dataEncoding === 1;
		const is64Bit = elfClass === 2;
		const tableOffset = readUInt(header, is64Bit ? 32 : 28, is64Bit ? 8 : 4, littleEndian);
		const entrySize = readUInt(header, is64Bit ? 54 : 42, 2, littleEndian);
		const entryCount = readUInt(header, is64Bit ? 56 : 44, 2, littleEndian);
		if (tableOffset === void 0 || entrySize === void 0 || entryCount === void 0 || entrySize < (is64Bit ? 56 : 32) || entryCount > 1024) return;
		const programHeader = Buffer.alloc(entrySize);
		for (let index = 0; index < entryCount; index += 1) {
			const offset = tableOffset + index * entrySize;
			if (readSync(fd, programHeader, 0, entrySize, offset) !== entrySize) return void 0;
			if (readUInt(programHeader, 0, 4, littleEndian) !== 3) continue;
			const interpreterOffset = readUInt(programHeader, is64Bit ? 8 : 4, is64Bit ? 8 : 4, littleEndian);
			const interpreterSize = readUInt(programHeader, is64Bit ? 32 : 16, is64Bit ? 8 : 4, littleEndian);
			if (interpreterOffset === void 0 || interpreterSize === void 0 || interpreterSize < 1 || interpreterSize > 4096) return;
			const interpreter = Buffer.alloc(interpreterSize);
			if (readSync(fd, interpreter, 0, interpreterSize, interpreterOffset) !== interpreterSize) return;
			return isMuslFilename(interpreter.toString("utf8"));
		}
	} catch {
		return;
	} finally {
		if (fd !== void 0) try {
			closeSync(fd);
		} catch {}
	}
}
function isMusl() {
	if (process.platform !== "linux") return false;
	for (const detector of [
		isMuslFromReport,
		isMuslFromElfInterpreter,
		isMuslFromFilesystem
	]) {
		const result = detector();
		if (result !== void 0) return result;
	}
	return false;
}
function target() {
	if (targetDescription !== void 0) return selectedTarget;
	const { platform, arch } = process;
	targetDescription = `${platform}-${arch}${platform === "linux" ? `-${isMusl() ? "musl" : "gnu"}` : platform === "win32" ? "-msvc" : ""}`;
	if ((arch === "x64" || arch === "arm64") && [
		"darwin",
		"freebsd",
		"win32",
		"linux"
	].includes(platform)) selectedTarget = targetDescription;
	return selectedTarget;
}
function getNativeBinding() {
	const { mode } = getNativeModeSetting();
	if (mode === "off") return void 0;
	if (!attempted) {
		attempted = true;
		try {
			const selected = target();
			if (selected) {
				binding$1 = initialize(() => require(`@openclaw/proc-safe-${selected}`));
				loadOutcome = { reason: typeof binding$1?.readProcessIdentity === "function" ? "loaded" : "capability-missing" };
			} else loadOutcome = { reason: "unsupported-target" };
		} catch (error) {
			loadError = error;
			loadOutcome = classifyLoadFailure(error, `@openclaw/proc-safe-${selectedTarget}`);
		}
	}
	if (!binding$1 && mode === "require") throw new ProcSafeError("helper-unavailable", "native proc-safe binding is unavailable", { cause: loadError });
	return binding$1;
}
function validatePid(pid) {
	const max = process.platform === "win32" ? 4294967295 : 2147483647;
	if (!Number.isInteger(pid) || pid <= 0 || pid > max) throw new ProcSafeError("invalid-argument", "pid must be a positive platform PID");
}
var require, initialize, binding$1, attempted, loadError, loadOutcome, selectedTarget, targetDescription;
var init_native = __esmMin((() => {
	init_errors();
	init_native_load_error();
	require = createRequire(import.meta.url);
	initialize = AsyncLocalStorage.snapshot();
	attempted = false;
}));
// src/infra/errno.ts
function ignoreMissingPath(error) {
	if (hasNodeErrorCode(error, "ENOENT")) return;
	throw error;
}
var init_errno = __esmMin((() => {
	init_path();
}));
// src/process/supervisor/service-child-group-ownership.ts
function isOwnedProcessGroupGone(pgid) {
	try {
		process.kill(-pgid, 0);
		return false;
	} catch (error) {
		const code = extractErrorCode(error);
		if (code === "ESRCH") return true;
		if (code === "EPERM") return false;
		throw error;
	}
}
// src/process/supervisor/service-child-stdio.ts
function releaseInheritedStdin(start) {
	if (start.stdinMode === "inherit") {
		closeSync(0);
		openSync("/dev/null", "r");
	}
}
function setStdioEntry(stdio, fd, value) {
	while (stdio.length <= fd) stdio.push("ignore");
	stdio[fd] = value;
}
function reserveStdioEntry(stdio, value) {
	let fd = 3;
	while (stdio[fd] !== void 0 && stdio[fd] !== "ignore") fd += 1;
	setStdioEntry(stdio, fd, value);
	return fd;
}
// node_modules/.pnpm/@openclaw+proc-safe@0.7.0/node_modules/@openclaw/proc-safe/dist/reaper.js
function binding() {
	if (process.platform !== "linux") throw new ProcSafeError("unsupported-platform", "child reaping requires Linux");
	const native = getNativeBinding();
	if (!native?.becomeChildSubreaper || !native.isChildSubreaper || !native.inspectChildWaitState || !native.reapChild) throw new ProcSafeError("helper-unavailable", "native child reaping is unavailable");
	return native;
}
/** Process-wide adoption setting. Coordinate all child owners before enabling it. */
function becomeChildSubreaper() {
	try {
		binding().becomeChildSubreaper();
	} catch (error) {
		throw fromNativeError(error);
	}
}
function isChildSubreaper() {
	try {
		return binding().isChildSubreaper();
	} catch (error) {
		throw fromNativeError(error);
	}
}
/** Non-consuming wait observation. Omitting pid observes all our children. */
function inspectChildWaitState(pid) {
	if (pid !== void 0) validatePid(pid);
	try {
		const result = binding().inspectChildWaitState(pid);
		return result.kind === "exited" ? Object.freeze({
			kind: "exited",
			pid: result.pid
		}) : Object.freeze({ kind: result.kind });
	} catch (error) {
		throw fromNativeError(error);
	}
}
/** Reap only a caller-selected child; never pass a libuv-owned child here. */
function reapChild(pid) {
	validatePid(pid);
	try {
		const result = binding().reapChild(pid);
		return result === null ? null : Object.freeze({
			pid: result.pid,
			exitCode: result.exitCode ?? null,
			signal: result.signal ?? null,
			signalNumber: result.signalNumber ?? null
		});
	} catch (error) {
		throw fromNativeError(error);
	}
}
var init_reaper = __esmMin((() => {
	init_errors();
	init_native_error();
	init_native();
}));
// src/process/supervisor/linux-child-subreaper.ts
var linux_child_subreaper_exports = /* @__PURE__ */ __exportAll({ acquireLinuxChildSubreaper: () => acquireLinuxChildSubreaper });
function childPids() {
	const children = /* @__PURE__ */ new Set();
	let sawChildrenFile = false;
	for (const thread of readdirSync("/proc/self/task")) {
		let value;
		try {
			value = readFileSync("/proc/self/task/" + thread + "/children", "utf8");
			sawChildrenFile = true;
		} catch (error) {
			ignoreMissingPath(error);
			continue;
		}
		for (const pid of value.trim().split(/\s+/u).filter(Boolean)) {
			if (!/^\d+$/u.test(pid) || !Number.isSafeInteger(Number(pid)) || Number(pid) <= 0) throw new Error("Linux process owner could not enumerate its children");
			children.add(Number(pid));
		}
	}
	if (!sawChildrenFile) return childPidsFromProcStat();
	return [...children];
}
function childPidsFromProcStat() {
	const children = [];
	let sawStatFile = false;
	for (const entry of readdirSync("/proc")) {
		if (!/^\d+$/u.test(entry)) continue;
		let stat;
		try {
			stat = readFileSync("/proc/" + entry + "/stat", "utf8");
		} catch (error) {
			if (Number(entry) !== process.pid && (hasNodeErrorCode(error, "ENOENT") || hasNodeErrorCode(error, "ESRCH"))) continue;
			throw error;
		}
		sawStatFile = true;
		const [, parentText] = stat.slice(stat.lastIndexOf(")") + 2).split(" ");
		const parent = Number(parentText);
		if (!/^\d+$/u.test(parentText ?? "") || !Number.isSafeInteger(parent)) throw new Error("Linux process owner could not enumerate its children");
		if (parent === process.pid) children.push(Number(entry));
	}
	if (!sawStatFile) throw new Error("Linux process owner could not enumerate its children");
	return children;
}
function outsideProcessGroup(pid, group) {
	try {
		const stat = readFileSync(`/proc/${pid}/stat`, "utf8");
		const pgid = Number(stat.slice(stat.lastIndexOf(")") + 2).split(" ")[2]);
		return Number.isSafeInteger(pgid) && pgid > 0 && pgid !== group;
	} catch (error) {
		if (hasNodeErrorCode(error, "ENOENT") || hasNodeErrorCode(error, "ESRCH")) return false;
		throw error;
	}
}
function acquireLinuxChildSubreaper() {
	if (process.platform !== "linux") throw new Error("Linux child ownership requires Linux");
	if (runtimeHasSourceLoader()) throw new Error("Linux child ownership requires a process owner without source-loader hooks");
	becomeChildSubreaper();
	if (!isChildSubreaper()) throw new Error("Linux child ownership admission verification failed");
	const spawnedChildren = /* @__PURE__ */ new Set();
	const signaledChildren = /* @__PURE__ */ new Map();
	let observingChildExits = false;
	const retainSpawnedChild = (pid, child) => {
		if (child.pid !== pid || !Number.isSafeInteger(pid) || pid <= 0) throw new Error("Linux child ownership requires a spawned root");
		spawnedChildren.add(pid);
		if (!observingChildExits) {
			process.on("SIGCHLD", reapExitedChildren);
			observingChildExits = true;
		}
		child.once("exit", () => {
			spawnedChildren.delete(pid);
			signaledChildren.delete(pid);
		});
	};
	if (childPids().length > 0) throw new Error("Linux child ownership requires a dedicated owner without existing children");
	let closed = false;
	const owner = {
		retainSpawnedChild,
		children: childPids,
		drain(signal, gracefulGroup) {
			if (closed) return true;
			for (const pid of childPids()) {
				const state = inspectChildWaitState(pid);
				if (state.kind === "none") continue;
				const previousSignal = signaledChildren.get(pid);
				if (state.kind === "running" && signal && previousSignal !== signal && previousSignal !== "SIGKILL" && (signal === "SIGKILL" || gracefulGroup === void 0 || outsideProcessGroup(pid, gracefulGroup))) {
					try {
						process.kill(pid, signal);
					} catch (error) {
						if (!hasNodeErrorCode(error, "ESRCH")) throw error;
					}
					signaledChildren.set(pid, signal);
				}
				if (state.kind === "exited" && !spawnedChildren.has(pid) && reapChild(pid)) signaledChildren.delete(pid);
			}
			if (inspectChildWaitState().kind !== "none") return false;
			closed = true;
			process.off("SIGCHLD", reapExitedChildren);
			return true;
		}
	};
	const reapExitedChildren = () => {
		try {
			owner.drain();
		} catch {}
	};
	return owner;
}
var init_linux_child_subreaper = __esmMin((() => {
	init_reaper();
	init_cli_invocation();
	init_errno();
}));
// src/process/supervisor/service-child-relay.ts
init_node_runtime_env();
registerSealedRuntimeProcessEntrypoints("serviceChildRelay", import.meta.url);
function runServiceChildRelay() {
	let generation;
	let anchor;
	let parentLost = false;
	let forcedSequence;
	let anchorExit;
	let parentLineageFds = [];
	let parentLineageReleased = false;
	let subreaper;
	const report = (message) => {
		if (!process.connected) return;
		try {
			process.send?.(message, () => {});
		} catch {}
	};
	const settleAnchorExit = () => {
		if (!anchorExit || !parentLineageReleased) return;
		process.exitCode = anchorExit.code === 0 || anchorExit.signal === "SIGKILL" ? 0 : 1;
		if (process.connected) process.disconnect?.();
	};
	const releaseParentLineage = async () => {
		if (subreaper) {
			while (!subreaper.drain("SIGKILL")) await setTimeout$1(10);
			if (process.connected) await new Promise((resolve) => {
				process.send?.({
					type: "custody-closed",
					generation
				}, () => resolve());
			});
		}
		if (parentLineageFds.length > 0) {
			let reportedFailure = false;
			for (;;) {
				try {
					if (subreaper || isOwnedProcessGroupGone(anchor.pid)) break;
				} catch (error) {
					if (!reportedFailure) {
						reportedFailure = true;
						report({
							type: "relay-error",
							generation,
							error: error instanceof Error ? error.message : String(error)
						});
					}
				}
				await setTimeout$1(100);
			}
			for (const fd of parentLineageFds) closeSync(fd);
			parentLineageFds = [];
		}
		parentLineageReleased = true;
		settleAnchorExit();
	};
	const notifyParentLoss = () => {
		if (parentLost) return;
		parentLost = true;
		if (anchorExit) {
			settleAnchorExit();
			return;
		}
		if (anchor?.connected) anchor.send({
			type: "parent-loss",
			generation
		});
	};
	process.once("disconnect", notifyParentLoss);
	process.on("SIGTERM", notifyParentLoss);
	process.on("SIGINT", notifyParentLoss);
	const forceAnchor = () => {
		if (!anchor || anchorExit || anchor.killed) return;
		try {
			if (!anchor.kill("SIGKILL")) throw new Error("retained anchor SIGKILL was not delivered");
		} catch (error) {
			report({
				type: "relay-error",
				generation,
				error: error instanceof Error ? error.message : String(error)
			});
		}
	};
	const onMessage = async (raw) => {
		const start = raw;
		if (start?.type === "release") {
			if (!generation || !anchor || start.generation !== generation) return;
			for (const fd of parentLineageFds) closeSync(fd);
			parentLineageFds = [];
			parentLineageReleased = true;
			anchor.unref();
			if (anchor.connected) anchor.disconnect();
			process.exitCode = 0;
			if (process.connected) process.disconnect?.();
			return;
		}
		if (start?.type === "cancel") {
			if (!generation || start.generation !== generation || start.signal !== "SIGKILL" || !Number.isSafeInteger(start.sequence) || start.sequence <= 0 || forcedSequence !== void 0) return;
			forcedSequence = start.sequence;
			forceAnchor();
			return;
		}
		if (generation) return;
		if (!start || start.type !== "start" && start.type !== "prepare" || !start.generation) {
			process.exitCode = 1;
			return;
		}
		generation = start.generation;
		if (start.controlFd === void 0) {
			report({
				type: "relay-error",
				generation,
				error: "service child control fd is missing"
			});
			process.exitCode = 1;
			return;
		}
		const anchorUrl = start.nativeProcessOwner ? new URL(start.nativeProcessOwner) : resolveRuntimeProcessEntrypointUrl("serviceChildGroupAnchor");
		const stdio = [
			"inherit",
			"inherit",
			"inherit"
		];
		parentLineageFds = start.parentLineageFds ?? [];
		for (const fd of [
			start.controlFd,
			start.lineageFd,
			...parentLineageFds,
			start.secretFd
		]) if (fd !== void 0) setStdioEntry(stdio, fd, fd);
		reserveStdioEntry(stdio, "ipc");
		try {
			if (start.retainNativeCustody) {
				if (start.treeOwnership !== "linux-subreaper" || start.releaseOnRootExit || start.ownedWorker) throw new Error("Retained native custody requires a strict Linux command scope");
				subreaper = (await Promise.resolve().then(() => (init_linux_child_subreaper(), linux_child_subreaper_exports))).acquireLinuxChildSubreaper();
			}
			const executable = resolveLaunchableNodePath();
			const env = resolveRuntimeWorkerEnv(anchorUrl, process.env);
			if (env.NODE_OPTIONS !== void 0) env.NODE_OPTIONS = stripNodeStartupHooks(env.NODE_OPTIONS);
			if (start.nativeProcessOwner) delete env.BUN_BE_BUN;
			anchor = childProcess.spawn(executable, resolveRuntimeWorkerArgv(anchorUrl, executable), {
				stdio,
				detached: true,
				windowsHide: true,
				env
			});
			if (anchor.pid) subreaper?.retainSpawnedChild(anchor.pid, anchor);
		} catch (error) {
			report({
				type: "relay-error",
				generation,
				error: error instanceof Error ? error.message : String(error)
			});
			process.exitCode = 1;
			return;
		}
		if (!anchor.connected) {
			report({
				type: "relay-error",
				generation,
				error: "anchor lifecycle IPC was not created"
			});
			anchor.kill("SIGKILL");
			process.exitCode = 1;
			return;
		}
		anchor.once("spawn", () => {
			releaseInheritedStdin(start);
			closeSync(start.controlFd);
			if (start.lineageFd !== void 0) closeSync(start.lineageFd);
			if (process.versions.bun) for (const fd of [1, 2]) {
				const output = createWriteStream("", {
					fd,
					autoClose: true
				});
				output.once("error", (error) => {
					report({
						type: "relay-error",
						generation: start.generation,
						error: error.message
					});
					notifyParentLoss();
				});
				output.end();
			}
			else {
				process.stdout.destroy();
				process.stderr.destroy();
			}
			if (forcedSequence !== void 0) {
				forceAnchor();
				return;
			}
			anchor?.send(start);
			if (parentLost) anchor?.send({
				type: "parent-loss",
				generation
			});
		});
		anchor.once("error", (error) => {
			report({
				type: "relay-error",
				generation,
				error: error.message
			});
		});
		anchor.once("exit", (code, signal) => {
			anchorExit = {
				code,
				signal
			};
			releaseParentLineage().catch((error) => {
				report({
					type: "relay-error",
					generation,
					error: error instanceof Error ? error.message : String(error)
				});
			});
		});
	};
	process.on("message", (raw) => {
		onMessage(raw).catch((error) => {
			if (generation) report({
				type: "relay-error",
				generation,
				error: String(error)
			});
			notifyParentLoss();
		});
	});
}
runServiceChildRelay();
export {};
