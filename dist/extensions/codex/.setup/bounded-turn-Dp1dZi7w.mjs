import { f as unsubscribeCodexThreadBestEffort, o as closeCodexStartupClientBestEffort, s as interruptCodexTurnAndWaitBestEffort, t as CODEX_APP_SERVER_INTERRUPT_TIMEOUT_MS } from "./attempt-client-cleanup-Cp2L168t.mjs";
import { T as readCodexEffectiveConfig } from "./config-options-CSfl92rG.mjs";
import { r as isJsonObject } from "./protocol-CfYg6oj5.mjs";
import "./config-xpbfYeW4.mjs";
import { l as createCodexElicitationResponse } from "./client-DUX-12q9.mjs";
import { t as CodexEphemeralTurn } from "./ephemeral-turn-Cx9RehXU.mjs";
import { n as resolveCodexAppServerRuntimeOptions } from "./config-runtime-C0Uzlv_l.mjs";
import { t as CODEX_INFERENCE_GENERATION_KEY } from "./inference-metadata-DGFOA-_z.mjs";
import { a as readCodexAppServerConfigOptions, o as resolveCodexPrivateLauncher } from "./launch-args-1QdIyYoa.mjs";
import { l as readModelListResult } from "./models-BIbQ7v7v.mjs";
import { d as mergeCodexThreadConfigs } from "./project-doc-thread-config-DxjAOM8h.mjs";
import { c as assertCodexTurnStartResponse, f as readCodexErrorNotification, s as assertCodexThreadStartResponse } from "./protocol-validators-B9OKHiIf.mjs";
import { n as resolveCodexAppServerReasoningEffort } from "./reasoning-effort-CmLom0VL.mjs";
import { f as CodexAppServerRpcError, h as codexPrewriteRejectionCause } from "./attempt-timeouts-O9-yu0Ej.mjs";
import { h as readCodexInheritedMcpServerNames, i as assertCodexManagedRequirementsDoNotOverrideToolPolicy, o as buildCodexRingZeroThreadConfigPatch, s as buildCodexRuntimeThreadConfig, v as attestCodexRestrictedToolSurfaceMcpServersDisabled } from "./thread-requests-BG1k4QRz.mjs";
import { a as resolveCodexPromptError, r as readCodexRuntimeUpdateFacts } from "./usage-limit-error-DGfJd2VC.mjs";
import { createLazyRuntimeModule } from "openclaw/plugin-sdk/lazy-runtime";
import path from "node:path";
import { parse } from "smol-toml";
import { resolveTimerTimeoutMs } from "openclaw/plugin-sdk/number-runtime";
import fs from "node:fs/promises";
import { resolvePreferredOpenClawTmpDir, withTempWorkspace } from "openclaw/plugin-sdk/temp-path";
import { canonicalPathFromExistingAncestor, isPathInside } from "openclaw/plugin-sdk/file-access-runtime";
// extensions/codex/src/app-server/bounded-hook-policy.ts
function assertNoHookDeclarations(config) {
	if (config.hooks === void 0) return;
	if (!isJsonObject(config.hooks) || Object.entries(config.hooks).some(([event, value]) => event === "state" ? !isJsonObject(value) : !Array.isArray(value) || value.length > 0)) throw new Error("Codex private completion received unmanaged hook declarations");
}
async function assertPrivateLayerPath(value, root) {
	if (typeof value !== "string" || !path.isAbsolute(value) || !isPathInside(root, await canonicalPathFromExistingAncestor(value))) throw new Error("Codex private completion inherited an external user or project config layer");
}
async function assertCodexPrivateHookIsolation(client, workspace, signal) {
	signal?.throwIfAborted();
	const [codexHome, cwd] = await Promise.all([fs.realpath(workspace.codexHome), fs.realpath(workspace.cwd)]);
	const response = await readCodexEffectiveConfig(client, cwd, { signal });
	const features = response.config.features;
	if (!isJsonObject(features) || typeof features.hooks !== "boolean" || features.plugins !== false || !Array.isArray(response.config.project_root_markers) || response.config.project_root_markers.length !== 0) throw new Error("Codex private completion could not verify isolated hook discovery settings");
	if (!Array.isArray(response.layers)) throw new Error("Codex private completion config/read omitted config layers");
	let privateUserLayer = false;
	for (const layer of response.layers) {
		if (!isJsonObject(layer) || !isJsonObject(layer.name) || !isJsonObject(layer.config)) throw new Error("Codex private completion config/read returned invalid config layers");
		switch (layer.name.type) {
			case "user":
				await assertPrivateLayerPath(layer.name.file, codexHome);
				privateUserLayer = true;
				break;
			case "project":
				await assertPrivateLayerPath(layer.name.dotCodexFolder, cwd);
				break;
			case "packagedDefaults":
			case "sessionFlags":
				assertNoHookDeclarations(layer.config);
				break;
			case "system":
			case "mdm":
			case "enterpriseManaged": break;
			default: throw new Error("Codex private completion received an unsupported config layer");
		}
	}
	if (!privateUserLayer) throw new Error("Codex private completion could not verify its private Codex home");
	signal?.throwIfAborted();
	if (!features.hooks) {
		const requirementsResponse = await client.request("configRequirements/read", {}, { signal });
		if (!isJsonObject(requirementsResponse) || !isJsonObject(requirementsResponse.requirements) || !isJsonObject(requirementsResponse.requirements.featureRequirements) || requirementsResponse.requirements.featureRequirements.hooks !== false) throw new Error("Codex private completion cannot disable hooks without a managed requirement");
		return { activeManagedHooks: false };
	}
	const inventory = await client.request("hooks/list", { cwds: [cwd] }, { signal });
	if (!isJsonObject(inventory) || !Array.isArray(inventory.data) || inventory.data.length !== 1 || inventory.nextCursor !== void 0 && inventory.nextCursor !== null) throw new Error("Codex private completion received an incomplete hook inventory");
	const entry = inventory.data[0];
	if (!isJsonObject(entry) || entry.cwd !== cwd || !Array.isArray(entry.hooks) || !Array.isArray(entry.errors) || entry.errors.length !== 0 || !Array.isArray(entry.warnings) || entry.warnings.length !== 0) throw new Error("Codex private completion could not verify its hook inventory");
	let activeManagedHooks = false;
	for (const hook of entry.hooks) {
		if (!isJsonObject(hook) || typeof hook.key !== "string" || !hook.key.trim() || typeof hook.enabled !== "boolean" || typeof hook.isManaged !== "boolean") throw new Error("Codex private completion received invalid hook metadata");
		if (hook.enabled && !hook.isManaged) throw new Error("Codex private completion cannot run unmanaged hooks");
		activeManagedHooks ||= hook.enabled && hook.isManaged;
	}
	signal?.throwIfAborted();
	return { activeManagedHooks };
}
// extensions/codex/src/app-server/bounded-turn-output-schema.ts
function isCodexOutputSchemaUnsupported(error) {
	if (!(error instanceof Error)) return false;
	if (error.message.startsWith("unexpected status 400 Bad Request: Invalid schema for response_format 'codex_output_schema':")) return true;
	let payload;
	try {
		payload = JSON.parse(error.message);
	} catch {
		return false;
	}
	const failure = isJsonObject(payload) && isJsonObject(payload.error) ? payload.error : payload;
	return isJsonObject(failure) && failure.code === "invalid_json_schema" && failure.param === "text.format.schema";
}
// extensions/codex/src/app-server/bounded-turn.ts
const loadInferenceRouting = createLazyRuntimeModule(() => import("./shared-client-CNHnt82H.mjs").then((n) => n.j));
const loadSharedClient = createLazyRuntimeModule(() => import("./shared-client-CNHnt82H.mjs").then((n) => n.g));
const CODEX_APP_SERVER_ARGS_ENV_KEY = "OPENCLAW_CODEX_APP_SERVER_ARGS";
const CODEX_BOUNDED_THREAD_CONFIG = {
	"agents.enabled": false,
	"features.multi_agent": false,
	"features.multi_agent_v2": false,
	"features.apps": false,
	"features.plugins": false,
	"features.image_generation": false,
	"features.standalone_web_search": false,
	web_search: "disabled"
};
const CODEX_PRIVATE_BOUNDED_THREAD_CONFIG = {
	"features.hooks": false,
	project_root_markers: [],
	notify: []
};
const CODEX_SETTLED_FINALIZER_THREAD_CONFIG = {
	"skills.include_instructions": false,
	include_environment_context: false
};
var CodexBoundedTurnNeedsDedicatedClient = class extends Error {};
var CodexBoundedTurnTimeoutError = class extends Error {
	constructor(taskLabel, timeoutMs) {
		const bound = timeoutMs % 1e3 === 0 ? `${timeoutMs / 1e3}s` : `${timeoutMs}ms`;
		super(`codex app-server ${taskLabel} turn timed out after ${bound}`);
		this.timeoutMs = timeoutMs;
		this.name = "TimeoutError";
	}
};
async function runBoundedCodexAppServerTurn(params, originalTiming) {
	params.assertCurrent?.();
	const appServer = resolveCodexAppServerRuntimeOptions({
		pluginConfig: params.options.pluginConfig,
		managedCommandOrder: params.isolation === "private-stdio" ? "package-first" : void 0
	});
	if (params.isolation === "configured-transport") return await runBoundedCodexAppServerTurnInWorkspace(params, appServer, { cwd: params.agentDir?.trim() || process.cwd() });
	if (appServer.start.transport !== "stdio") throw new Error("Bounded Codex turns require stdio transport so native tools can be isolated.");
	const timeoutMs = resolveTimerTimeoutMs(params.timeoutMs, 100, 100);
	const timing = originalTiming ?? {
		deadline: performance.now() + timeoutMs,
		timeoutMs
	};
	return await withTempWorkspace({
		rootDir: resolvePreferredOpenClawTmpDir(),
		prefix: "codex-bounded-turn-"
	}, async (workspace) => {
		const cwd = path.join(workspace.dir, "workspace");
		await fs.mkdir(cwd);
		if (params.privateClientScope) try {
			return await runBoundedCodexAppServerTurnInWorkspace(params, appServer, { cwd }, timing, params.privateClientScope);
		} catch (error) {
			if (!(error instanceof CodexBoundedTurnNeedsDedicatedClient)) throw error;
		}
		const codexHome = path.join(workspace.dir, "codex-home");
		await fs.mkdir(codexHome);
		return await runBoundedCodexAppServerTurnInWorkspace(params, appServer, {
			codexHome,
			cwd
		}, timing);
	});
}
async function runBoundedCodexAppServerTurnInWorkspace(params, appServer, workspace, timing, privateWorkspaceScope) {
	const totalTimeoutMs = timing?.timeoutMs ?? resolveTimerTimeoutMs(params.timeoutMs, 100, 100);
	const timeoutError = new CodexBoundedTurnTimeoutError(params.taskLabel, totalTimeoutMs);
	const deadline = timing?.deadline ?? performance.now() + totalTimeoutMs;
	const timeoutMs = deadline - performance.now();
	if (timeoutMs <= 0) throw timeoutError;
	params.assertCurrent?.();
	const agentDir = params.agentDir?.trim() || void 0;
	const startOptions = workspace.codexHome || privateWorkspaceScope ? buildPrivateCodexAppServerStartOptions(appServer.start, workspace.codexHome ? workspace : {}, params.requireNoExternalCapabilities === true) : appServer.start;
	let scopeWithCatalog = privateWorkspaceScope;
	if (privateWorkspaceScope) {
		const catalog = readCodexAppServerConfigOptions(startOptions.args).findLast(({ value }) => value && /^\s*model_catalog_json\s*=/u.test(value))?.value;
		if (catalog) {
			const catalogPath = parse(catalog).model_catalog_json;
			if (typeof catalogPath === "string") {
				const stat = await fs.stat(catalogPath).catch(() => void 0);
				scopeWithCatalog = [...privateWorkspaceScope, stat ? JSON.stringify([
					stat.dev,
					stat.ino,
					stat.ctimeMs,
					stat.mtimeMs,
					stat.size
				]) : "missing"];
			}
		}
	}
	const authSelection = params.preparedAuth ? { preparedAuth: params.preparedAuth } : { authProfileId: params.profile };
	const clientOptions = {
		startOptions: {
			...startOptions,
			launchReason: params.launchReason ?? params.taskLabel.replaceAll(" ", "-"),
			boundedTurnAdmission: params.launchAdmission ?? "unspecified"
		},
		...authSelection,
		authRequirement: params.authRequirement,
		agentDir,
		config: params.config,
		timeoutMs,
		assertCurrent: params.assertCurrent,
		...params.signal ? { abandonSignal: params.signal } : {}
	};
	const shared = await loadSharedClient();
	const client = await (privateWorkspaceScope ? shared.getLeasedSharedCodexAppServerClient({
		...clientOptions,
		privateWorkspaceScope: scopeWithCatalog,
		authProfileStore: params.authProfileStore
	}) : shared.createIsolatedCodexAppServerClient({
		...clientOptions,
		authProfileStore: params.authProfileStore
	}));
	const abortController = new AbortController();
	let releaseInferenceContext;
	let activeThreadId;
	let activeTurnId = "";
	let interruptPromise;
	let retireClient = false;
	const requestInterrupt = () => {
		if (!activeThreadId || interruptPromise || privateWorkspaceScope && !activeTurnId && !retireClient) return;
		interruptPromise = interruptCodexTurnAndWaitBestEffort(client, {
			threadId: activeThreadId,
			turnId: activeTurnId,
			timeoutMs: CODEX_APP_SERVER_INTERRUPT_TIMEOUT_MS
		});
	};
	const abortRun = (reason) => {
		abortController.abort(reason);
		requestInterrupt();
	};
	const abortFromCaller = () => abortRun(params.signal?.reason ?? "aborted");
	if (params.signal?.aborted) abortFromCaller();
	else params.signal?.addEventListener("abort", abortFromCaller, { once: true });
	const remainingRunMs = deadline - performance.now();
	if (remainingRunMs <= 0) abortRun(timeoutError);
	const timeout = setTimeout(() => abortRun(timeoutError), Math.max(1, remainingRunMs));
	timeout.unref?.();
	let fallbackInput;
	const requestOptions = {
		timeoutMs,
		signal: abortController.signal,
		assertCurrent: params.assertCurrent
	};
	const requestStart = async (method, payload, validate) => {
		if (!privateWorkspaceScope) return validate(await client.request(method, payload, requestOptions));
		abortController.signal.throwIfAborted();
		const startupWait = new AbortController();
		let abortTimer;
		const stopWaitingAfterGrace = () => {
			abortTimer = setTimeout(() => startupWait.abort(abortController.signal.reason), CODEX_APP_SERVER_INTERRUPT_TIMEOUT_MS);
			abortTimer.unref?.();
		};
		abortController.signal.addEventListener("abort", stopWaitingAfterGrace, { once: true });
		try {
			return validate(await client.request(method, payload, {
				timeoutMs: Math.max(1, deadline - performance.now()) + CODEX_APP_SERVER_INTERRUPT_TIMEOUT_MS,
				signal: startupWait.signal,
				assertCurrent: () => {
					abortController.signal.throwIfAborted();
					params.assertCurrent?.();
				}
			}));
		} catch (error) {
			const cause = codexPrewriteRejectionCause(error);
			if (cause === error && !(cause instanceof CodexAppServerRpcError) && !(error instanceof Error && "mayHaveWritten" in error && error.mayHaveWritten === false)) retireClient = true;
			throw error;
		} finally {
			clearTimeout(abortTimer);
			abortController.signal.removeEventListener("abort", stopWaitingAfterGrace);
		}
	};
	try {
		params.assertCurrent?.();
		const codexHome = privateWorkspaceScope ? shared.readCodexAppServerClientHome(client) : workspace.codexHome;
		if (privateWorkspaceScope && !codexHome) {
			retireClient = true;
			throw new Error("Codex bounded client has no private home.");
		}
		const modelSelection = await resolveCodexBoundedTurnModel({
			client,
			selection: params.model,
			requiredModalities: params.requiredModalities,
			...requestOptions
		});
		const inheritedMcpServerNames = params.requireNoExternalCapabilities ? await readCodexInheritedMcpServerNames(client, workspace.cwd, abortController.signal) : [];
		let enableManagedHooks = false;
		if (params.requireNoExternalCapabilities) {
			let privateManagedHooksPresent = false;
			if (codexHome) privateManagedHooksPresent = (await assertCodexPrivateHookIsolation(client, {
				codexHome,
				cwd: workspace.cwd
			}, abortController.signal)).activeManagedHooks;
			({enableManagedHooks} = await assertCodexManagedRequirementsDoNotOverrideToolPolicy(client, {
				restrictedToolSurface: true,
				allowConfiguredManagedHooks: codexHome !== void 0,
				privateManagedHooksPresent
			}, abortController.signal));
			if (privateWorkspaceScope && enableManagedHooks) throw new CodexBoundedTurnNeedsDedicatedClient();
		}
		let threadConfig = buildCodexRuntimeThreadConfig(resolveBoundedThreadConfig(params, { codexHome }, inheritedMcpServerNames, enableManagedHooks), { nativeCodeModeEnabled: false });
		const inference = params.requireInferenceRoute ? await (await loadInferenceRouting()).prepareCodexInferenceThreadConfig({
			client,
			clientId: client.getInstanceId(),
			binding: void 0,
			cwd: workspace.cwd,
			config: threadConfig,
			modelProvider: params.modelProvider,
			boundedModel: modelSelection.model,
			signal: abortController.signal,
			assertCurrent: () => {
				abortController.signal.throwIfAborted();
				params.assertCurrent?.();
			}
		}) : void 0;
		if (params.requireInferenceRoute && !inference) throw new Error("Prepared Codex request requires an owned inference relay; no direct fallback was attempted.");
		threadConfig = inference?.config ?? threadConfig;
		const modelProvider = typeof threadConfig.model_provider === "string" ? threadConfig.model_provider : params.modelProvider;
		params.assertCurrent?.();
		const thread = await requestStart("thread/start", {
			model: modelSelection.model,
			...modelProvider ? { modelProvider } : {},
			cwd: workspace.cwd,
			approvalPolicy: "on-request",
			sandbox: "read-only",
			serviceName: "OpenClaw",
			...params.requireNoExternalCapabilities ? { baseInstructions: "" } : {},
			developerInstructions: params.developerInstructions,
			config: threadConfig,
			environments: [],
			dynamicTools: [],
			experimentalRawEvents: true,
			ephemeral: true
		}, assertCodexThreadStartResponse);
		activeThreadId = thread.thread.id;
		if (abortController.signal.aborted) requestInterrupt();
		abortController.signal.throwIfAborted();
		if (params.requireNoExternalCapabilities) await attestCodexRestrictedToolSurfaceMcpServersDisabled(client, thread.thread.id, threadConfig, abortController.signal);
		if (params.historyItems?.length) await client.request("thread/inject_items", {
			threadId: thread.thread.id,
			items: params.historyItems
		}, requestOptions);
		const registration = await inference?.route.context.register({
			threadId: thread.thread.id,
			text: "",
			signal: abortController.signal,
			assertCurrent: () => {
				abortController.signal.throwIfAborted();
				params.assertCurrent?.();
			},
			retainPrefix: false,
			denyToolCalls: params.requireNoExternalCapabilities,
			streamParams: params.streamParams
		});
		releaseInferenceContext = registration?.release;
		params.assertCurrent?.();
		const collector = new CodexEphemeralTurn(client, thread.thread.id, {
			textMode: "all",
			onRequest: createCodexBoundedApprovalHandler(params.taskLabel)
		});
		try {
			const turn = await requestStart("turn/start", {
				threadId: thread.thread.id,
				input: params.input,
				...registration ? { responsesapiClientMetadata: { [CODEX_INFERENCE_GENERATION_KEY]: registration.generation } } : {},
				approvalPolicy: "on-request",
				effort: params.thinkLevel === void 0 ? "low" : resolveCodexAppServerReasoningEffort({
					thinkLevel: params.thinkLevel,
					modelId: modelSelection.model,
					supportedReasoningEfforts: params.supportedReasoningEfforts ?? modelSelection.supportedReasoningEfforts
				}),
				...params.outputSchema ? { outputSchema: params.outputSchema } : {}
			}, assertCodexTurnStartResponse);
			activeTurnId = turn.turn.id;
			if (abortController.signal.aborted) requestInterrupt();
			const result = await collector.wait(turn.turn, {
				signal: abortController.signal,
				abortError: () => resolveCodexBoundedTurnAbortError(abortController.signal, params.taskLabel, timeoutError)
			});
			if (result.error || result.turn?.status === "failed") {
				const notification = result.error ? readCodexErrorNotification(result.error)?.error : void 0;
				const runtime = {
					model: thread.model,
					...readCodexRuntimeUpdateFacts(client)
				};
				const priorFailure = notification ? resolveCodexPromptError(notification, runtime) : void 0;
				const completed = result.turn?.error;
				const retainPrior = priorFailure !== void 0 && completed?.codexErrorInfo == null && (!completed?.message || completed.message === notification?.message);
				const failure = completed && !retainPrior ? resolveCodexPromptError(completed, runtime) : priorFailure;
				throw failure instanceof Error ? failure : new Error(failure ?? `codex app-server ${params.taskLabel} turn failed`);
			}
			if (result.turn?.status !== "completed") throw new Error(`codex app-server ${params.taskLabel} turn ended with status ${result.turn?.status ?? "unknown"}`);
			const lastHookPrompt = enableManagedHooks ? result.items.findLastIndex((item) => item.type === "hookPrompt") : -1;
			const text = lastHookPrompt < 0 ? result.text : result.items.slice(lastHookPrompt + 1).filter((item) => item.type === "agentMessage").map((item) => item.text?.trim()).filter(Boolean).join("\n\n");
			if (!text && !params.allowEmptyText) throw new Error(`Codex app-server ${params.taskLabel} turn returned no text.`);
			params.assertCurrent?.();
			return {
				text,
				items: result.items,
				submittedInput: params.input,
				usage: result.usage,
				model: modelSelection.id,
				nativeSelection: {
					model: thread.model,
					modelProvider: thread.modelProvider
				},
				managedHooksEnabled: enableManagedHooks
			};
		} finally {
			if (privateWorkspaceScope && !collector.completed) requestInterrupt();
			await interruptPromise;
			collector.route.release();
		}
	} catch (error) {
		if (abortController.signal.aborted) throw resolveCodexBoundedTurnAbortError(abortController.signal, params.taskLabel, timeoutError);
		if (!params.outputSchema || !isCodexOutputSchemaUnsupported(error)) throw codexPrewriteRejectionCause(error);
		fallbackInput = [...params.input, {
			type: "text",
			text: "Return one valid JSON value matching this JSON Schema. Do not include markdown or commentary.\n\n" + JSON.stringify(params.outputSchema),
			text_elements: []
		}];
	} finally {
		releaseInferenceContext?.();
		clearTimeout(timeout);
		params.signal?.removeEventListener("abort", abortFromCaller);
		if (privateWorkspaceScope) try {
			const interrupted = await interruptPromise;
			const unsubscribed = activeThreadId ? await unsubscribeCodexThreadBestEffort(client, {
				threadId: activeThreadId,
				timeoutMs: CODEX_APP_SERVER_INTERRUPT_TIMEOUT_MS
			}) : true;
			if (retireClient || interrupted === false || !unsubscribed) shared.retireSharedCodexAppServerClientIfCurrent(client);
		} finally {
			shared.releaseLeasedSharedCodexAppServerClient(client);
		}
		else {
			await interruptPromise;
			await closeCodexStartupClientBestEffort(client);
		}
	}
	if (privateWorkspaceScope) return await runBoundedCodexAppServerTurn({
		...params,
		input: fallbackInput,
		outputSchema: void 0
	}, {
		deadline,
		timeoutMs: totalTimeoutMs
	});
	return await runBoundedCodexAppServerTurnInWorkspace({
		...params,
		input: fallbackInput,
		outputSchema: void 0
	}, appServer, workspace, {
		deadline,
		timeoutMs: totalTimeoutMs
	});
}
function resolveBoundedThreadConfig(params, workspace, inheritedMcpServerNames, enableManagedHooks) {
	const configs = [
		CODEX_BOUNDED_THREAD_CONFIG,
		params.threadConfig,
		workspace.codexHome ? CODEX_PRIVATE_BOUNDED_THREAD_CONFIG : void 0
	];
	if (params.requireNoExternalCapabilities) configs.push(CODEX_SETTLED_FINALIZER_THREAD_CONFIG, buildCodexRingZeroThreadConfigPatch({ toolsAllow: ["openclaw"] }, true, inheritedMcpServerNames), enableManagedHooks ? { "features.hooks": true } : void 0);
	return mergeCodexThreadConfigs(...configs) ?? CODEX_BOUNDED_THREAD_CONFIG;
}
function buildPrivateCodexAppServerStartOptions(start, workspace, inspectManagedHooks) {
	const launchCwd = start.cwd ?? process.cwd();
	const { launcherArgs, nativeArgs } = resolveCodexPrivateLauncher({
		command: start.command,
		args: start.args,
		cwd: launchCwd
	});
	const providerArgs = readCodexAppServerConfigOptions(nativeArgs).flatMap(({ name, value }) => (name === "-c" || name === "--config") && value && /^\s*(?:openai_base_url|model_catalog_json)\s*=/u.test(value) ? ["-c", resolvePrivateProviderOverride(value, launchCwd)] : []);
	const privateEnv = Object.fromEntries(Object.entries(start.env ?? {}).filter(([name]) => !["CODEX_HOME", CODEX_APP_SERVER_ARGS_ENV_KEY].includes(name.trim().toUpperCase())));
	const clearEnv = (start.clearEnv ?? []).filter((name) => {
		const normalized = name.trim().toUpperCase();
		return normalized !== "CODEX_HOME" && normalized !== CODEX_APP_SERVER_ARGS_ENV_KEY;
	});
	return {
		...start,
		codexHome: workspace.codexHome,
		command: !path.isAbsolute(start.command) && /[\\/]/u.test(start.command) ? path.resolve(launchCwd, start.command) : start.command,
		homeScope: "agent",
		cwd: workspace.cwd,
		args: [
			...launcherArgs,
			"app-server",
			...providerArgs,
			"-c",
			"project_root_markers=[]",
			...inspectManagedHooks ? [
				"-c",
				"features.hooks=true",
				"-c",
				"features.plugins=false"
			] : [],
			"--listen",
			"stdio://"
		],
		env: {
			...privateEnv,
			...workspace.codexHome ? { CODEX_HOME: workspace.codexHome } : {}
		},
		clearEnv: [...clearEnv, CODEX_APP_SERVER_ARGS_ENV_KEY]
	};
}
function resolvePrivateProviderOverride(override, launchCwd) {
	const separator = override.indexOf("=");
	if (override.slice(0, separator).trim() !== "model_catalog_json") return override;
	const rawPath = override.slice(separator + 1).trim();
	let catalogPath;
	try {
		catalogPath = parse(`path = ${rawPath}`).path;
	} catch {
		catalogPath = rawPath;
	}
	return typeof catalogPath === "string" && catalogPath ? `model_catalog_json=${JSON.stringify(path.resolve(launchCwd, catalogPath))}` : override;
}
function createCodexBoundedApprovalHandler(taskLabel) {
	return (request) => {
		if (request.method === "item/commandExecution/requestApproval" || request.method === "item/fileChange/requestApproval") return {
			decision: "decline",
			reason: `OpenClaw Codex ${taskLabel} does not grant tool or file approvals.`
		};
		if (request.method === "item/permissions/requestApproval") return {
			permissions: {},
			scope: "turn"
		};
		if (request.method.includes("requestApproval")) return {
			decision: "decline",
			reason: `OpenClaw Codex ${taskLabel} does not grant native approvals.`
		};
		if (request.method === "mcpServer/elicitation/request") return createCodexElicitationResponse("decline", null, { message: `OpenClaw Codex ${taskLabel} does not support interactive input.` });
	};
}
async function resolveCodexBoundedTurnModel(params) {
	const result = await params.client.request("model/list", {
		limit: null,
		cursor: null,
		includeHidden: params.selection.mode === "required"
	}, {
		timeoutMs: params.timeoutMs,
		signal: params.signal,
		assertCurrent: params.assertCurrent
	});
	const listed = readModelListResult(result).models;
	if (params.selection.mode === "live-default") {
		const supported = listed.filter((entry) => params.requiredModalities.every((modality) => entry.inputModalities.includes(modality)));
		const selected = supported.find((entry) => entry.isDefault) ?? supported[0];
		if (!selected) throw new Error(`Codex app-server has no model supporting ${params.requiredModalities.join(" and ")} input.`);
		return selected;
	}
	const model = params.selection.id;
	const match = listed.find((entry) => entry.model === model || entry.id === model);
	if (!match) throw Object.assign(/* @__PURE__ */ new Error(`Codex app-server model not found: ${model}. Choose a model advertised by this account/runtime in model/list.`), {
		code: "model_not_found",
		model
	});
	if (params.requiredModalities.includes("image") && !match.inputModalities.includes("image")) throw new Error(`Codex app-server model does not support images: ${model}`);
	if (params.requiredModalities.includes("text") && !match.inputModalities.includes("text")) throw new Error(`Codex app-server model does not support text: ${model}`);
	return match;
}
function resolveCodexBoundedTurnAbortError(signal, taskLabel, timeoutError) {
	return signal.reason === timeoutError ? timeoutError : /* @__PURE__ */ new Error(`codex app-server ${taskLabel} turn aborted`);
}
export { runBoundedCodexAppServerTurn };
