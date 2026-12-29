import { t as __exportAll } from "./rolldown-runtime-nwUcYXjP.mjs";
import { f as CodexAppServerRpcError, g as isCodexAppServerOverloadError, h as codexPrewriteRejectionCause, p as CodexAppServerScopedRequestRejectedError, s as isCodexAppServerStartupError } from "./attempt-timeouts-O9-yu0Ej.mjs";
import { M as retireSharedCodexAppServerClientIfCurrent } from "./auth-cache-key-DDcRuGmb.mjs";
import { it as unsubscribeCodexAppServerLiveThread, w as CodexThreadStartRequestError } from "./shared-client-CNHnt82H.mjs";
import { o as isCodexAppServerPrewriteRequestCancellationError, s as isCodexAppServerRequestTimeoutError, v as isCodexAppServerBrokenPipeError } from "./client-DUX-12q9.mjs";
import { r as getCodexAppServerTurnRouter } from "./turn-router-E2zH0v4H.mjs";
import path from "node:path";
import { hasNodeErrorCode } from "openclaw/plugin-sdk/path-existence-runtime";
import { resolveRequiredHomeDir, resolveStateDir } from "openclaw/plugin-sdk/state-paths";
import os from "node:os";
import fs from "node:fs/promises";
import { createDeferred } from "openclaw/plugin-sdk/extension-shared";
import { isPathInside } from "openclaw/plugin-sdk/file-access-runtime";
import { AgentHarnessPreflightError, embeddedAgentLog } from "openclaw/plugin-sdk/agent-harness-runtime";
// extensions/codex/src/app-server/native-skill-isolation.ts
var CodexNativeSkillDiscoveryError = class extends Error {
	constructor() {
		super("Codex native skill discovery returned errors");
		this.name = "CodexNativeSkillDiscoveryError";
	}
};
const MAX_PERSONAL_SKILL_DIRECTORIES = 2e3;
const MAX_PERSONAL_SKILL_DEPTH = 6;
const MAX_PERSONAL_SKILL_ENTRIES = 1e4;
const CODEX_VISUALIZE_PLUGIN_ID = "visualize@openai-bundled";
const CODEX_VISUALIZE_LEGACY_PATH = "/plugins/cache/openai-bundled/visualize/";
const DEFAULT_STATE_SKILL_DISCOVERY_UNAVAILABLE = Symbol("default-state-skill-discovery-unavailable");
const nativeSkillIsolationByClient = /* @__PURE__ */ new WeakMap();
function isUnsupportedCodexVisualizeSkill(skill) {
	if (skill.pluginId) return skill.pluginId === CODEX_VISUALIZE_PLUGIN_ID;
	return (skill.name === "visualize" || skill.name === "visualize:visualize") && skill.path.replaceAll("\\", "/").includes(CODEX_VISUALIZE_LEGACY_PATH);
}
async function canonicalizeExistingPath(candidate) {
	try {
		return await fs.realpath(candidate);
	} catch {
		return path.resolve(candidate);
	}
}
async function usesDefaultStateDir() {
	if (!process.env.OPENCLAW_STATE_DIR?.trim()) return true;
	const home = resolveRequiredHomeDir();
	const [stateDir, defaultStateDir] = await Promise.all([canonicalizeExistingPath(resolveStateDir()), canonicalizeExistingPath(path.join(home, ".openclaw"))]);
	return stateDir === defaultStateDir;
}
async function collectPersonalSkillRealPaths(homes, codexHome) {
	const realStateDir = await canonicalizeExistingPath(resolveStateDir());
	const roots = [];
	for (const home of homes) {
		for (const dir of [".agents", ".claude"]) roots.push({
			dir: path.join(home, dir, "skills"),
			onlyEscapedStateTargets: false
		});
		const defaultCodexHome = path.join(home, ".codex");
		const realDefaultCodexHome = await canonicalizeExistingPath(defaultCodexHome);
		roots.push({
			dir: path.join(defaultCodexHome, "skills"),
			onlyEscapedStateTargets: isPathInside(realStateDir, realDefaultCodexHome)
		});
	}
	const configuredCodexHome = codexHome?.trim() || process.env.CODEX_HOME?.trim();
	if (configuredCodexHome) {
		const realCodexHome = await canonicalizeExistingPath(configuredCodexHome);
		const stateOwned = isPathInside(realStateDir, realCodexHome);
		roots.push({
			dir: path.join(configuredCodexHome, "skills"),
			onlyEscapedStateTargets: stateOwned
		});
	}
	const skillPaths = /* @__PURE__ */ new Set();
	let complete = true;
	const seenDirectories = /* @__PURE__ */ new Set();
	const queue = roots.map((root) => ({
		dir: root.dir,
		onlyEscapedStateTargets: root.onlyEscapedStateTargets,
		depth: 0
	}));
	let entryCount = 0;
	const recordScanError = (error) => {
		if (!hasNodeErrorCode(error, "ENOENT")) complete = false;
	};
	const recordSkillFile = async (filePath, onlyEscapedStateTargets) => {
		try {
			const skillRealPath = await fs.realpath(filePath);
			if (!onlyEscapedStateTargets || !isPathInside(realStateDir, skillRealPath)) skillPaths.add(skillRealPath);
		} catch (error) {
			recordScanError(error);
		}
	};
	for (const current of queue) {
		let realDir;
		try {
			realDir = await fs.realpath(current.dir);
		} catch (error) {
			recordScanError(error);
			continue;
		}
		if (seenDirectories.has(realDir)) continue;
		seenDirectories.add(realDir);
		if (seenDirectories.size > MAX_PERSONAL_SKILL_DIRECTORIES) {
			complete = false;
			break;
		}
		let directory;
		try {
			directory = await fs.opendir(current.dir);
		} catch (error) {
			recordScanError(error);
			continue;
		}
		try {
			for await (const entry of directory) {
				entryCount += 1;
				if (entryCount > MAX_PERSONAL_SKILL_ENTRIES) {
					complete = false;
					queue.length = 0;
					break;
				}
				if (entry.name.startsWith(".")) continue;
				const entryPath = path.join(current.dir, entry.name);
				let isFile = entry.isFile();
				let isDirectory = entry.isDirectory();
				if (entry.isSymbolicLink()) try {
					const stat = await fs.stat(entryPath);
					isFile = stat.isFile();
					isDirectory = stat.isDirectory();
				} catch (error) {
					recordScanError(error);
					continue;
				}
				if (entry.name === "SKILL.md" && isFile) {
					await recordSkillFile(entryPath, current.onlyEscapedStateTargets);
					continue;
				}
				if (isDirectory) {
					if (current.depth >= MAX_PERSONAL_SKILL_DEPTH) complete = false;
					else queue.push({
						dir: entryPath,
						depth: current.depth + 1,
						onlyEscapedStateTargets: current.onlyEscapedStateTargets
					});
				}
			}
		} catch (error) {
			recordScanError(error);
		}
	}
	return {
		complete,
		skillPaths
	};
}
async function resolveCodexNativeSkillIsolation(params) {
	params.signal?.throwIfAborted();
	const key = JSON.stringify([
		path.resolve(resolveStateDir()),
		path.resolve(params.cwd),
		params.codexHome?.trim() || process.env.CODEX_HOME?.trim() || "",
		params.home?.trim() || process.env.HOME?.trim() || "",
		params.userProfile?.trim() || process.env.USERPROFILE?.trim() || ""
	]);
	let cache = nativeSkillIsolationByClient.get(params.client);
	if (!cache) {
		cache = { revision: 0 };
		nativeSkillIsolationByClient.set(params.client, cache);
		const clientCache = cache;
		params.client.addNotificationHandler((notification) => {
			if (notification.method === "skills/changed") {
				clientCache.revision += 1;
				clientCache.snapshot = void 0;
			}
		});
	}
	for (;;) {
		params.signal?.throwIfAborted();
		let snapshot = cache.snapshot;
		if (snapshot?.key !== key || !snapshot.settled && snapshot.signal !== params.signal) {
			snapshot = {
				key,
				revision: cache.revision,
				result: resolveUncachedCodexNativeSkillIsolation(params),
				settled: false,
				signal: params.signal
			};
			cache.snapshot = snapshot;
		}
		try {
			const isolation = await snapshot.result;
			snapshot.settled = true;
			params.signal?.throwIfAborted();
			if (snapshot.revision === cache.revision) {
				if (isolation === DEFAULT_STATE_SKILL_DISCOVERY_UNAVAILABLE) {
					cache.snapshot = void 0;
					return;
				}
				return isolation;
			}
		} catch (error) {
			if (cache.snapshot === snapshot) cache.snapshot = void 0;
			throw error;
		}
	}
}
async function resolveUncachedCodexNativeSkillIsolation(params) {
	const defaultStateDir = await usesDefaultStateDir();
	let response;
	let skillPaths;
	try {
		response = await params.client.request("skills/list", {
			cwds: [params.cwd],
			forceReload: true
		}, { signal: params.signal });
		if (response.data.some((entry) => entry.errors.length > 0)) throw new CodexNativeSkillDiscoveryError();
		skillPaths = /* @__PURE__ */ new Set();
		for (const entry of response.data) for (const skill of entry.skills) if (isUnsupportedCodexVisualizeSkill(skill)) skillPaths.add(skill.path);
	} catch (error) {
		params.signal?.throwIfAborted();
		if (!defaultStateDir) throw error;
		return DEFAULT_STATE_SKILL_DISCOVERY_UNAVAILABLE;
	}
	if (defaultStateDir && skillPaths.size === 0) return;
	if (!defaultStateDir) {
		const homes = [params.home?.trim() || process.env.HOME?.trim() || process.env.USERPROFILE?.trim() || os.homedir()];
		if (process.platform === "win32") homes.push(params.userProfile?.trim() || os.homedir());
		const personalSkills = await collectPersonalSkillRealPaths([...new Set(homes.map((home) => path.resolve(home)))], params.codexHome);
		for (const skillPath of personalSkills.skillPaths) skillPaths.add(skillPath);
		if (!personalSkills.complete) {
			for (const entry of response.data) for (const skill of entry.skills) if (skill.scope === "user") skillPaths.add(skill.path);
		}
	}
	return {
		disabledUserSkillPaths: [...skillPaths].toSorted((left, right) => left.localeCompare(right)),
		suppressNativeSkillInstructions: !defaultStateDir
	};
}
function applyCodexNativeSkillIsolation(config, isolation) {
	if (!isolation) return config;
	const existingRules = config?.["skills.config"];
	if (existingRules !== void 0 && !Array.isArray(existingRules)) throw new Error("Codex thread skills.config must be an array");
	const disabledRules = isolation.disabledUserSkillPaths.map((skillPath) => ({
		path: skillPath,
		enabled: false
	}));
	return {
		...config,
		...isolation.suppressNativeSkillInstructions ? { "skills.include_instructions": false } : {},
		"skills.config": [...existingRules ?? [], ...disabledRules]
	};
}
// extensions/codex/src/app-server/attempt-client-cleanup.ts
var attempt_client_cleanup_exports = /* @__PURE__ */ __exportAll({
	CODEX_APP_SERVER_INTERRUPT_TIMEOUT_MS: () => CODEX_APP_SERVER_INTERRUPT_TIMEOUT_MS,
	CODEX_APP_SERVER_UNSUBSCRIBE_TIMEOUT_MS: () => CODEX_APP_SERVER_UNSUBSCRIBE_TIMEOUT_MS,
	CodexAppServerUnsafeSubscriptionError: () => CodexAppServerUnsafeSubscriptionError,
	assertCodexThreadResumeSubscription: () => assertCodexThreadResumeSubscription,
	closeCodexStartupClientBestEffort: () => closeCodexStartupClientBestEffort,
	interruptCodexTurnAndWaitBestEffort: () => interruptCodexTurnAndWaitBestEffort,
	isCodexNoActiveTurnInterruptError: () => isCodexNoActiveTurnInterruptError,
	retireUnsafeCodexTurnClientBestEffort: () => retireUnsafeCodexTurnClientBestEffort,
	shouldRetireCodexStartupClient: () => shouldRetireCodexStartupClient,
	terminateCodexBackgroundTerminals: () => terminateCodexBackgroundTerminals,
	unsubscribeCodexThreadBestEffort: () => unsubscribeCodexThreadBestEffort
});
const CODEX_APP_SERVER_INTERRUPT_TIMEOUT_MS = 5e3;
const CODEX_APP_SERVER_UNSUBSCRIBE_TIMEOUT_MS = 5e3;
const CODEX_APP_SERVER_REFUSAL_CHECK_TIMEOUT_MS = 5e3;
const CODEX_NO_ACTIVE_TURN_ERROR_CODE = -32600;
const CODEX_NO_ACTIVE_TURN_ERROR_MESSAGE = "no active turn to interrupt";
function isCodexNoActiveTurnInterruptError(error) {
	return error instanceof CodexAppServerRpcError && error.code === CODEX_NO_ACTIVE_TURN_ERROR_CODE && error.message === CODEX_NO_ACTIVE_TURN_ERROR_MESSAGE;
}
var CodexAppServerUnsafeSubscriptionError = class extends Error {
	constructor(message, options) {
		super(message, options);
		this.name = "CodexAppServerUnsafeSubscriptionError";
	}
};
function assertCodexThreadResumeSubscription(requestedThreadId, returnedThreadId) {
	if (returnedThreadId !== requestedThreadId) throw new CodexAppServerUnsafeSubscriptionError(`Codex thread/resume returned ${returnedThreadId} for ${requestedThreadId}`);
}
async function closeCodexStartupClientBestEffort(client) {
	if (!client) return;
	const retiredSharedClient = retireSharedCodexAppServerClientIfCurrent(client);
	if (!retiredSharedClient || retiredSharedClient.closed) await client.closeAndWait();
}
async function retireUnsafeCodexTurnClientBestEffort(client, operation) {
	try {
		await closeCodexStartupClientBestEffort(client);
	} catch (error) {
		embeddedAgentLog.debug("codex app-server unsafe turn client retirement failed", {
			operation,
			error
		});
		try {
			client.close();
		} catch (closeError) {
			embeddedAgentLog.debug("codex app-server unsafe turn client close failed", {
				operation,
				error: closeError
			});
		}
	}
}
async function interruptCodexTurnAndWaitBestEffort(client, params) {
	const timeoutMs = params.timeoutMs && Number.isFinite(params.timeoutMs) && params.timeoutMs > 0 ? params.timeoutMs : CODEX_APP_SERVER_INTERRUPT_TIMEOUT_MS;
	const requestParams = {
		threadId: params.threadId,
		turnId: params.turnId
	};
	let request = "not-sent";
	const unconfirmed = (stage) => {
		try {
			const reason = client.getCloseError() ? "client-closed" : stage === "interrupt-request" ? "request-failed" : "not-observed";
			embeddedAgentLog.debug("codex app-server turn interruption unconfirmed", {
				stage,
				reason,
				request
			});
		} catch {}
		return false;
	};
	const sendInterrupt = async (options) => {
		request = "not-sent";
		params.assertCurrent?.();
		request = client.getCloseError() ? "not-sent" : "unconfirmed";
		try {
			await client.request("turn/interrupt", requestParams, {
				...options,
				assertCurrent: params.assertCurrent
			});
			request = "acknowledged";
		} catch (error) {
			if (isCodexAppServerPrewriteRequestCancellationError(error) || error instanceof CodexAppServerScopedRequestRejectedError) request = "not-sent";
			else if (error instanceof CodexAppServerRpcError) request = "rejected";
			throw error;
		}
	};
	let cancelWatch;
	try {
		if (!params.turnId) {
			await sendInterrupt({ timeoutMs });
			return true;
		}
		params.assertCurrent?.();
		const deadline = performance.now() + timeoutMs;
		const started = createDeferred();
		const completion = getCodexAppServerTurnRouter(client).watchNativeTurnCompletion({
			threadId: params.threadId,
			turnId: params.turnId,
			timeoutMs,
			onStarted: () => started.resolve(true)
		});
		cancelWatch = completion.cancel;
		if (completion.state !== "pending") return await completion.completion;
		const requestInterrupt = async () => {
			try {
				await sendInterrupt({
					timeoutMs: Math.max(1, deadline - performance.now()),
					signal: completion.settledSignal
				});
				return true;
			} catch (error) {
				if (completion.state === "confirmed") return true;
				if (isCodexNoActiveTurnInterruptError(error)) return false;
				throw error;
			}
		};
		if (!await requestInterrupt()) {
			if (await Promise.race([completion.completion.then(() => false), started.promise]) && completion.state === "pending" && performance.now() < deadline) await requestInterrupt();
		}
		return await completion.completion || unconfirmed("terminal-notification");
	} catch {
		return unconfirmed("interrupt-request");
	} finally {
		cancelWatch?.();
	}
}
async function terminateCodexBackgroundTerminals(client, threadId, oneShotCliRun = false, waitForNativeItems, assertCurrent) {
	const options = {
		timeoutMs: CODEX_APP_SERVER_INTERRUPT_TIMEOUT_MS,
		signal: AbortSignal.timeout(CODEX_APP_SERVER_INTERRUPT_TIMEOUT_MS),
		assertCurrent
	};
	try {
		const { data } = await client.request("thread/backgroundTerminals/list", { threadId }, options);
		for (const { processId } of data) await client.request("thread/backgroundTerminals/terminate", {
			threadId,
			processId
		}, options);
		if (data.length > 0) {
			if ((await client.request("thread/backgroundTerminals/list", {
				threadId,
				limit: 1
			}, options)).data.length > 0) throw new Error("native background terminals remain running");
			if (oneShotCliRun) throw new Error("native terminal termination did not confirm process cleanup");
		}
		await waitForNativeItems?.(options.signal);
	} catch (cause) {
		throw new Error("Codex background-terminal cleanup failed; inspect the thread's running terminals before starting more work.", { cause });
	}
}
async function unsubscribeCodexThreadBestEffort(client, params) {
	try {
		await unsubscribeCodexAppServerLiveThread(client, params.threadId, params.timeoutMs, params.assertCurrent, params.withCurrent);
		return true;
	} catch (error) {
		params.assertCurrent?.();
		embeddedAgentLog.debug("codex app-server thread unsubscribe cleanup failed", {
			threadId: params.threadId,
			error
		});
		return false;
	}
}
async function canCodexClientServeOtherThreads(client, signal) {
	try {
		await client.request("config/read", { includeLayers: false }, {
			timeoutMs: CODEX_APP_SERVER_REFUSAL_CHECK_TIMEOUT_MS,
			signal
		});
		return true;
	} catch (error) {
		return isCodexAppServerOverloadError(error);
	}
}
async function shouldRetireCodexStartupClient(client, error, spawnedBy, signal) {
	const cause = codexPrewriteRejectionCause(error);
	if (signal.aborted || isCodexAppServerStartupError(cause) || isCodexAppServerRequestTimeoutError(cause)) return true;
	const refusal = cause instanceof CodexThreadStartRequestError ? cause.cause : cause;
	if (isCodexAppServerOverloadError(refusal)) return false;
	if (refusal instanceof CodexAppServerRpcError && refusal.method !== "environment/add" || refusal instanceof CodexNativeSkillDiscoveryError) return !spawnedBy && client !== void 0 && !await canCodexClientServeOtherThreads(client, signal);
	return !(cause instanceof AgentHarnessPreflightError && cause.scope === void 0) && (isCodexAppServerBrokenPipeError(cause) || !spawnedBy);
}
export { attempt_client_cleanup_exports as a, isCodexNoActiveTurnInterruptError as c, terminateCodexBackgroundTerminals as d, unsubscribeCodexThreadBestEffort as f, assertCodexThreadResumeSubscription as i, retireUnsafeCodexTurnClientBestEffort as l, resolveCodexNativeSkillIsolation as m, CODEX_APP_SERVER_UNSUBSCRIBE_TIMEOUT_MS as n, closeCodexStartupClientBestEffort as o, applyCodexNativeSkillIsolation as p, CodexAppServerUnsafeSubscriptionError as r, interruptCodexTurnAndWaitBestEffort as s, CODEX_APP_SERVER_INTERRUPT_TIMEOUT_MS as t, shouldRetireCodexStartupClient as u };
