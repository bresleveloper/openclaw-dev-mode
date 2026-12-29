import { _ as ACPX_NATIVE_AGENT_IDS, l as renderAgentCommand, t as resolveAcpxPluginConfig, v as AcpxNativeAgentsSchema } from "./.setup/config-CKhtmz2L.mjs";
import { r as harnessSessionKey, t as projectVibeMistralModels } from "./.setup/vibe-model-CI1hdnO6.mjs";
import { n as withNativeCliLaunches, t as resolveNativeCliLaunch } from "./.setup/native-cli-launch-DC0ClmsJ.mjs";
import { n as runNativeCliSignIn } from "./.setup/native-cli-sign-in-BmRiXxl0.mjs";
import { a as PI_SESSIONS_CAPABILITY, c as PI_SESSION_READ_COMMAND, i as PI_LOCAL_SESSION_HOST_ID, l as PI_TERMINAL_RESUME_COMMAND, o as PI_SESSIONS_LIST_COMMAND, r as piSessionStoreAvailable, s as PI_SESSION_ID_PATTERN } from "./.setup/pi-session-paths-DnlH2FiQ.mjs";
import { createAgentRegistry } from "acpx/agent-registry";
import { getAcpRuntimeBackend, registerAcpRuntimeBackend, requireAcpRuntimeBackend, tryDispatchAcpReplyHook, unregisterAcpRuntimeBackend } from "openclaw/plugin-sdk/acp-runtime-backend";
import { createLazyRuntimeMethodBinder, createLazyRuntimeModule, createLazyRuntimeSurface } from "openclaw/plugin-sdk/lazy-runtime";
import { finiteSecondsToTimerSafeMilliseconds } from "openclaw/plugin-sdk/number-runtime";
import { isRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
import { resolveUserPath } from "openclaw/plugin-sdk/account-core";
import { getSessionEntryAsync } from "openclaw/plugin-sdk/session-store-runtime";
import { escapeChatDisplayText, sanitizeChatDisplayText } from "openclaw/plugin-sdk/string-normalization-runtime";
import { resolveNodeHostExecutable } from "openclaw/plugin-sdk/node-host";
import { createSessionCatalogNodeHostBindings } from "openclaw/plugin-sdk/session-catalog";
// extensions/acpx/src/native-agents.ts
function isAcpxNativeAgentEnabled(flags, agent) {
	return AcpxNativeAgentsSchema.parse(flags)?.[agent] !== false;
}
function createAcpxAgentRegistry(rawConfig) {
	const config = resolveAcpxPluginConfig({ rawConfig });
	return createAgentRegistry({ overrides: withNativeCliLaunches(config.agents) });
}
function listAcpxNativeAgents(rawConfig, agents) {
	const config = resolveAcpxPluginConfig({ rawConfig });
	const registry = createAgentRegistry({ overrides: config.agents });
	return agents.map((agent) => {
		const cli = Object.hasOwn(config.agents, agent.id) ? void 0 : resolveNativeCliLaunch(agent.id);
		return {
			...agent,
			installation: cli ? "installed" : registry.inspect(agent.id)?.launch.kind ?? "unverified",
			enabled: isAcpxNativeAgentEnabled(rawConfig?.nativeAgents, agent.id),
			...cli ? {
				signInCommand: renderAgentCommand(cli.signInCommand),
				updateCommand: renderAgentCommand(cli.updateCommand)
			} : {}
		};
	});
}
// extensions/acpx/src/harness.ts
const LOCAL_TOOL_REQUIREMENTS = [
	"ls",
	"read",
	"write",
	"edit",
	"exec"
];
const NATIVE_PROMPT_TEXT_LIMIT_BYTES = { antigravity: 163840 };
const NATIVE_TOOL_REQUIREMENTS = {
	"grok-build": [
		...LOCAL_TOOL_REQUIREMENTS,
		"apply_patch",
		"process",
		"web_fetch",
		"web_search",
		"x_search",
		"sessions_spawn",
		"sessions_send",
		"subagents",
		"memory_search",
		"memory_get",
		"skills_read",
		"view_image",
		"pdf",
		"ask_user",
		"automations",
		"update_goal",
		"image_generate",
		"video_generate"
	],
	opencode: [
		...LOCAL_TOOL_REQUIREMENTS,
		"apply_patch",
		"web_fetch",
		"web_search",
		"sessions_spawn",
		"sessions_send",
		"ask_user"
	],
	qwen: [
		...LOCAL_TOOL_REQUIREMENTS,
		"process",
		"sessions_spawn",
		"sessions_send",
		"sessions_list",
		"subagents",
		"web_fetch",
		"web_search",
		"view_image",
		"ask_user",
		"automations",
		"image_generate"
	],
	pi: LOCAL_TOOL_REQUIREMENTS,
	vibe: [
		...LOCAL_TOOL_REQUIREMENTS,
		"process",
		"web_fetch",
		"web_search",
		"skills_read",
		"sessions_spawn",
		"sessions_send",
		"sessions_list",
		"subagents",
		"ask_user"
	],
	kilocode: [
		...LOCAL_TOOL_REQUIREMENTS,
		"apply_patch",
		"web_fetch",
		"web_search",
		"sessions_spawn",
		"sessions_send",
		"sessions_search",
		"sessions_history",
		"memory_search",
		"memory_get",
		"message",
		"image_generate"
	],
	copilot: [
		...LOCAL_TOOL_REQUIREMENTS,
		"apply_patch",
		"process",
		"browser",
		"web_fetch",
		"web_search",
		"sessions_spawn",
		"sessions_send",
		"sessions_list",
		"sessions_search",
		"sessions_history",
		"subagents",
		"memory_search",
		"memory_get",
		"view_image",
		"ask_user"
	],
	qoder: [
		...LOCAL_TOOL_REQUIREMENTS,
		"process",
		"sessions_spawn",
		"sessions_send",
		"sessions_list",
		"subagents",
		"web_fetch",
		"web_search",
		"view_image",
		"ask_user",
		"automations",
		"image_generate",
		"video_generate"
	],
	antigravity: [
		...LOCAL_TOOL_REQUIREMENTS,
		"process",
		"browser",
		"web_fetch",
		"web_search",
		"sessions_spawn",
		"sessions_send",
		"sessions_list",
		"subagents",
		"skills_read",
		"view_image",
		"ask_user",
		"automations",
		"image_generate"
	]
};
function isAuthRequiredError(error) {
	return error instanceof Error && error.name === "RequestError" && "code" in error && error.code === -32e3 && (error.message === "Authentication required" || error.message.startsWith("Authentication required: "));
}
function agentInspectionOptions(rawConfig, agentCommand, signal, workspaceDir) {
	const config = resolveAcpxPluginConfig({
		rawConfig,
		workspaceDir
	});
	return {
		agentCommand,
		cwd: workspaceDir ?? config.cwd,
		signal,
		agentProcessEnvAllow: config.agentProcessEnvAllow,
		agentProcessEnvBlock: config.agentProcessEnvBlock,
		timeoutMs: config.timeoutSeconds === void 0 ? void 0 : finiteSecondsToTimerSafeMilliseconds(config.timeoutSeconds) ?? 1
	};
}
function createAcpNativeSessionControls(params) {
	const inspect = () => createAcpxAgentRegistry(params.api.pluginConfig).inspect(params.agent);
	const launch = () => {
		const inspection = inspect();
		if (inspection?.launch.kind !== "installed") throw new Error(`${params.label} is not installed; refresh the model catalog`);
		return inspection.launch.argv;
	};
	return {
		installed: () => inspect()?.launch.kind === "installed",
		async list(chat, signal, cursor) {
			const { listAgentSessions } = await import("acpx/runtime");
			return await listAgentSessions({
				...agentInspectionOptions(params.api.pluginConfig, launch(), signal, chat.cwd),
				cursor
			});
		},
		async fork(chat, sessionId, signal) {
			const { forkAgentSession } = await import("acpx/runtime");
			return await forkAgentSession({
				...agentInspectionOptions(params.api.pluginConfig, launch(), signal, chat.cwd),
				sessionId
			});
		},
		async bind(chat, agentSessionId) {
			const runtime = await params.getRuntime({
				config: params.api.config,
				workspaceDir: chat.workspaceDir,
				stateDir: params.api.runtime.state.resolveStateDir(),
				logger: params.api.logger
			});
			const target = {
				agentId: chat.agentId,
				sessionKey: harnessSessionKey(chat.agentId, `acp-${params.agent}`, chat.sessionId),
				agent: params.agent,
				agentCommand: launch(),
				mode: "persistent",
				bridgeSession: {
					agentId: chat.agentId,
					sessionKey: chat.sessionKey,
					native: true
				},
				cwd: chat.cwd,
				resumeSessionId: agentSessionId
			};
			await runtime.close({
				handle: await runtime.ensureSession(target),
				reason: "agent-session-attached",
				discardPersistentState: false
			});
		}
	};
}
function createAcpAgentHarness(params) {
	const id = `acp-${params.agent}`;
	const generation = new AbortController();
	const contained = params.agent === "antigravity";
	let agentRegistry;
	const inspectAgent = () => (agentRegistry ??= createAcpxAgentRegistry(params.api.pluginConfig)).inspect(params.agent);
	const runtimeFor = (workspaceDir) => params.getRuntime({
		config: params.api.config,
		workspaceDir,
		stateDir: params.api.runtime.state.resolveStateDir(),
		logger: params.api.logger
	});
	const modelInspectionOptions = (agentCommand, signal, workspaceDir) => agentInspectionOptions(params.api.pluginConfig, agentCommand, signal, workspaceDir);
	const inspectModels = async (options, run) => {
		if (!contained) return await run(options);
		const { withAgyThrowawayGeminiDir } = await import("./.setup/agy-contained-C3vA7MQQ.mjs");
		return await withAgyThrowawayGeminiDir({
			command: options.agentCommand,
			agentProcessEnvAllow: options.agentProcessEnvAllow,
			agentProcessEnvBlock: options.agentProcessEnvBlock
		}, async (agentCommand) => await run({
			...options,
			agentCommand
		}));
	};
	const resource = (agentId, sessionId) => harnessSessionKey(agentId, id, sessionId);
	const findOwnedSessions = async (input, variants, assertCurrent) => {
		const runtime = await runtimeFor(input.workspaceDir);
		assertCurrent();
		const handles = [];
		for (const variant of variants) {
			const sessionKey = `${resource(input.agentId, input.sessionId)}${variant}`;
			const handle = await runtime.findSession({
				sessionKey,
				agent: params.agent,
				agentId: input.agentId
			});
			assertCurrent();
			if (handle) handles.push({
				...handle,
				bridgeSession: {
					sessionKey: input.sessionKey,
					agentId: input.agentId,
					native: true,
					...variant === ":contained" ? { contained: true } : {}
				}
			});
		}
		return {
			runtime,
			handles
		};
	};
	const retire = async (input, assertCurrent) => {
		const { runtime, handles } = await findOwnedSessions(input, contained ? ["", ":contained"] : [""], assertCurrent);
		for (const handle of handles) await runtime.prepareFreshSession({ handle });
	};
	const withSessionRetirement = async (input, run) => {
		input.assertCurrent();
		const { createNativeSessionCommitFinalizer } = await import("openclaw/plugin-sdk/agent-harness-session-runtime");
		let committed = false;
		try {
			return await run(createNativeSessionCommitFinalizer({
				commit: () => {
					committed = true;
				},
				rollback: () => {
					committed = false;
				}
			}));
		} finally {
			if (committed) for (const sessionId of /* @__PURE__ */ new Set([input.sessionId, input.previousSessionId ?? input.sessionId])) await retire({
				agentId: input.agentId,
				sessionId,
				sessionKey: input.sessionKey
			}, input.assertCurrent);
		}
	};
	const sharedProvider = params.agent === "vibe" ? "mistral" : void 0;
	return {
		id,
		label: params.label,
		modelCatalogProviderIds: sharedProvider ? [id, sharedProvider] : [id],
		autoSelection: { providerIds: [id] },
		authBootstrap: "harness",
		executionEnvironment: "host-only",
		conversationToolPolicyNativeTools: NATIVE_TOOL_REQUIREMENTS[params.agent],
		...contained ? {
			conversationToolPolicySupport: "exact",
			conversationToolPolicySafeDenyTools: NATIVE_TOOL_REQUIREMENTS[params.agent]
		} : {},
		supports: ({ provider, requestedRuntime, modelProvider }) => {
			if (!params.isEnabled()) return {
				supported: false,
				reason: `${params.label} is disabled in Models settings.`
			};
			const providerVouches = provider !== id && modelProvider?.runtimePolicy?.compatibleIds?.includes(id) === true;
			if (provider !== id && !providerVouches) return {
				supported: false,
				reason: `${params.label} does not own the ${provider} route`
			};
			if (requestedRuntime !== id && !(requestedRuntime === "auto" && provider === id)) return {
				supported: false,
				reason: `Choose ${params.label} explicitly`
			};
			if (modelProvider?.endpointOverrides === void 0) return {
				supported: false,
				reason: "Update OpenClaw to use this native runtime."
			};
			if (modelProvider.requestTransportOverrides === "present" || modelProvider.endpointOverrides === "present" && !providerVouches || modelProvider?.preparedAuth?.source === "profile" || modelProvider?.preparedAuth?.source === "direct" || modelProvider?.runtimePolicy && !modelProvider.runtimePolicy.compatibleIds?.includes(id)) return {
				supported: false,
				reason: `${params.label} owns its login and cannot use an OpenClaw credential or custom provider transport`
			};
			return {
				supported: true,
				priority: 100
			};
		},
		async loadModelCatalog(input) {
			generation.signal.throwIfAborted();
			if (!params.isEnabled()) return { entries: [] };
			const inspection = inspectAgent();
			if (inspection?.launch.kind !== "installed") return { entries: [] };
			const providers = sharedProvider ? [id, sharedProvider] : [id];
			try {
				const { inspectNativeModelCatalog } = await import("./.setup/harness-catalog-CuJM7LMg.mjs");
				const entries = await inspectModels(modelInspectionOptions(inspection.launch.argv, generation.signal, input.workspaceDir), async (options) => await inspectNativeModelCatalog(params.agent, options, (value) => params.api.runtime.agent.normalizeThinkingLevel(value)));
				generation.signal.throwIfAborted();
				return {
					entries: [...entries, ...sharedProvider ? projectVibeMistralModels(entries, input.configuredModelRefs) : []],
					outcomes: providers.map((provider) => ({
						provider,
						status: "ready"
					}))
				};
			} catch (error) {
				generation.signal.throwIfAborted();
				const authRequired = isAuthRequiredError(error);
				return {
					entries: [],
					outcomes: [{
						provider: id,
						status: authRequired ? "auth-rejected" : "unavailable",
						rejectionScope: "catalog"
					}]
				};
			}
		},
		async signIn(ctx) {
			const configured = resolveAcpxPluginConfig({ rawConfig: params.api.pluginConfig });
			const cli = Object.hasOwn(configured.agents, params.agent) ? void 0 : resolveNativeCliLaunch(params.agent);
			if (!cli) return;
			const signal = AbortSignal.any([generation.signal, ctx.signal]);
			const signedIn = async () => {
				try {
					const { inspectAgentModels } = await import("acpx/runtime");
					await inspectModels(modelInspectionOptions(cli.argv, signal), async (options) => await inspectAgentModels(options));
					return true;
				} catch (error) {
					signal.throwIfAborted();
					if (isAuthRequiredError(error)) return false;
					throw new Error(`${params.label} could not list models. Update it with ${renderAgentCommand(cli.updateCommand)}, then try again.`, { cause: error });
				}
			};
			if (await signedIn()) return;
			ctx.assertCurrent();
			await runNativeCliSignIn({
				command: cli.signInCommand,
				agentProcessEnvAllow: configured.agentProcessEnvAllow,
				agentProcessEnvBlock: configured.agentProcessEnvBlock,
				label: params.label,
				ctx: {
					...ctx,
					signal
				}
			});
			ctx.assertCurrent();
			if (!await signedIn()) throw new Error(`${params.label} still asks to sign in. Start sign-in again.`);
		},
		async runAttempt(input) {
			generation.signal.throwIfAborted();
			if (!params.isEnabled()) throw new Error(`${params.label} is disabled. Enable it in Models settings to start a turn.`);
			const inspection = inspectAgent();
			if (inspection?.launch.kind !== "installed") throw new Error(`${params.label} is not installed; refresh the model catalog`);
			const runtime = await runtimeFor(input.workspaceDir);
			generation.signal.throwIfAborted();
			const { runAcpHarnessAttempt } = await import("./.setup/harness-attempt-DBOmDdaS.mjs");
			const config = contained ? resolveAcpxPluginConfig({
				rawConfig: params.api.pluginConfig,
				workspaceDir: input.workspaceDir
			}) : void 0;
			return await runAcpHarnessAttempt({
				input,
				runtime,
				agent: params.agent,
				harnessId: id,
				label: params.label,
				command: inspection.launch.argv,
				generationSignal: generation.signal,
				...Object.hasOwn(NATIVE_PROMPT_TEXT_LIMIT_BYTES, params.agent) ? { promptTextLimitBytes: NATIVE_PROMPT_TEXT_LIMIT_BYTES[params.agent] } : {},
				...config ? { containment: {
					stateDir: params.api.runtime.state.resolveStateDir(),
					agentProcessEnvAllow: config.agentProcessEnvAllow,
					agentProcessEnvBlock: config.agentProcessEnvBlock
				} } : {},
				logger: params.api.logger
			});
		},
		async compact(input) {
			generation.signal.throwIfAborted();
			if (!params.isEnabled() || inspectAgent()?.launch.kind !== "installed") return {
				ok: false,
				compacted: false,
				reason: `${params.label} is disabled or not installed.`
			};
			if (!input.agentId || !input.sessionKey) return {
				ok: true,
				compacted: false,
				reason: "No chat history to compact."
			};
			const { resolveCompactionTimeoutMs } = await import("openclaw/plugin-sdk/agent-harness-runtime");
			const signal = input.abortSignal ? AbortSignal.any([generation.signal, input.abortSignal]) : generation.signal;
			const timed = AbortSignal.any([signal, AbortSignal.timeout(resolveCompactionTimeoutMs(input.config))]);
			const assertActive = () => {
				signal.throwIfAborted();
				input.hostCapabilities.assertActive();
			};
			assertActive();
			const { runtime, handles: [handle] } = await findOwnedSessions({
				...input,
				agentId: input.agentId,
				sessionKey: input.sessionKey
			}, contained && (input.nativeToolSurface === "host-isolated" || Boolean(input.pluginHarnessToolPolicySafeDeniedTools?.length)) ? [":contained"] : [""], assertActive);
			if (!handle) return {
				ok: true,
				compacted: false,
				reason: "No chat history to compact."
			};
			const { sendAcpCompact } = await import("./.setup/harness-compact-CyLZP0Hq.mjs");
			return await sendAcpCompact({
				runtime,
				handle,
				sessionId: input.sessionId,
				tokensBefore: input.currentTokenCount,
				label: params.label,
				focus: input.customInstructions?.trim(),
				signal: timed,
				assertActive
			});
		},
		async reset(input) {
			if (input.agentId && input.sessionId && input.sessionKey) await retire({
				agentId: input.agentId,
				sessionId: input.sessionId,
				sessionKey: input.sessionKey
			}, () => generation.signal.throwIfAborted());
		},
		withSessionContextReset: withSessionRetirement,
		withSessionDeletion: withSessionRetirement,
		async dispose() {
			generation.abort();
			await params.shutdown();
		}
	};
}
// extensions/acpx/src/native-session-command.ts
const COMMAND = "acpx";
const LIST_LIMIT = 10;
const SAFE_SESSION_ID = /^[A-Za-z0-9._:-]+$/;
const USAGE = [`Usage: /${COMMAND} threads [filter] [--agent <id>]`, `Usage: /${COMMAND} resume <session-id> [--fork] [--agent <id>]`].join("\n");
function escapeText(value) {
	return escapeChatDisplayText(sanitizeChatDisplayText(value).trim() || "<unknown>");
}
function createAcpxNativeSessionCommand(params) {
	async function resolveChat(ctx, args) {
		const flag = args.indexOf("--agent");
		const requested = flag < 0 ? void 0 : args[flag + 1] ?? "";
		const rest = args.filter((arg, i) => arg !== "--fork" && (flag < 0 || i < flag || i > flag + 1));
		const agentId = ctx.agentId;
		if (!agentId || !ctx.sessionKey || !ctx.sessionId) return "This command needs an OpenClaw chat session.";
		const entry = await getSessionEntryAsync({
			agentId,
			sessionKey: ctx.sessionKey,
			storePath: ctx.sessionTarget?.storePath,
			hydrateSkillPromptRefs: false
		});
		const bound = entry?.agentHarnessId;
		const harnessId = requested !== void 0 ? `acp-${requested.replace(/^acp-/, "")}` : bound;
		const agent = harnessId ? params.agents.get(harnessId) : void 0;
		if (!agent) {
			const installed = [...params.agents].filter(([, candidate]) => candidate.controls.installed()).map(([id]) => id.slice(4)).join(", ");
			return `${requested !== void 0 ? `Unknown ACP agent ${escapeText(requested)}.` : "This chat has no ACP agent session yet."} Add --agent <id> with one of: ${installed || "none installed"}.`;
		}
		if (!agent.isEnabled()) return `${agent.label} is disabled. Enable it in Models settings to use /${COMMAND}.`;
		const workspaceDir = params.api.runtime.agent.resolveAgentWorkspaceDir(ctx.config, agentId);
		const chat = {
			agentId,
			sessionId: ctx.sessionId,
			sessionKey: ctx.sessionKey,
			workspaceDir,
			cwd: entry?.spawnedCwd?.trim() || resolveUserPath(ctx.config.agents?.entries?.[agentId]?.cwd?.trim() || ctx.config.agents?.defaults?.cwd?.trim() || "") || workspaceDir
		};
		const agentFlag = bound === harnessId ? "" : ` --agent ${requested}`;
		return {
			chat,
			agent,
			rest,
			fork: args.includes("--fork"),
			agentFlag
		};
	}
	async function listSessions(ctx, args) {
		const resolved = await resolveChat(ctx, args);
		if (typeof resolved === "string") return resolved;
		const { agent, chat, rest, agentFlag } = resolved;
		const signal = AbortSignal.timeout(12e4);
		const needle = rest.join(" ").trim().toLowerCase();
		const sessions = [];
		let cursor;
		let incomplete = false;
		do {
			let page;
			try {
				signal.throwIfAborted();
				page = await agent.controls.list(chat, signal, cursor);
			} catch (error) {
				if (sessions.length === 0) throw error;
				incomplete = true;
				break;
			}
			for (const session of page.sessions) if (!needle || session.title?.toLowerCase().includes(needle) || session.sessionId.toLowerCase().includes(needle)) {
				sessions.push(session);
				if (sessions.length === LIST_LIMIT) break;
			}
			cursor = page.nextCursor;
		} while (cursor && sessions.length < LIST_LIMIT);
		const note = (agent.containedTurns ? `\nRestricted turns run ${agent.label} in a private session store and do not continue these sessions.` : "") + (incomplete ? "\nThe search did not finish. More sessions may match; try again." : "");
		if (sessions.length === 0) return `No ${agent.label} sessions returned for this chat's directory.${note}`;
		return [`${agent.label} sessions:`, ...sessions.map((session) => {
			const id = escapeText(session.sessionId);
			const details = [session.cwd, session.updatedAt].filter((value) => Boolean(value)).map(escapeText);
			const resume = SAFE_SESSION_ID.test(session.sessionId) ? `/${COMMAND} resume ${session.sessionId}${agentFlag}` : `copy the session id above and run /${COMMAND} resume <session-id>${agentFlag}`;
			return `- ${id}${session.title ? ` - ${escapeText(session.title)}` : ""}${details.length > 0 ? ` (${details.join(", ")})` : ""}\n  Resume: ${resume}`;
		})].join("\n") + note;
	}
	async function resumeSession(ctx, args) {
		const { resolveActiveEmbeddedRunSessionId } = await import("openclaw/plugin-sdk/agent-harness-runtime");
		const resolved = await resolveChat(ctx, args);
		if (typeof resolved === "string") return resolved;
		const { agent, chat, rest, fork, agentFlag } = resolved;
		const [target] = rest;
		if (rest.length !== 1 || !target) return USAGE;
		if (resolveActiveEmbeddedRunSessionId(chat.sessionKey, void 0, { executionStartedOnly: true })) return `A turn is running in this chat. Run /${COMMAND} resume again when it finishes.`;
		const sessionId = fork ? (await agent.controls.fork(chat, target, AbortSignal.timeout(12e4))).sessionId : target;
		ctx.assertOwnerCurrent?.();
		try {
			await agent.controls.bind(chat, sessionId);
		} catch (error) {
			if (!fork) throw error;
			return `Forked into ${escapeText(sessionId)}, but attaching it failed: ${escapeText(error instanceof Error ? error.message : String(error))}. Run /${COMMAND} resume ${sessionId}${agentFlag} to attach the fork.`;
		}
		return `${fork ? `Forked ${agent.label} session ${escapeText(target)} into ${escapeText(sessionId)} and attached this OpenClaw session to the fork. The original session is unchanged.` : `Attached this OpenClaw session to ${agent.label} session ${escapeText(sessionId)}.`} Messages continue it while this chat uses ${agent.label}.${agent.containedTurns ? ` Restricted turns still use a private session store.` : ""}`;
	}
	return {
		name: COMMAND,
		description: "List and resume the current ACP agent's own sessions",
		acceptsArgs: true,
		requireAuth: true,
		requiredScopes: ["operator.admin"],
		handler: async (ctx) => {
			const [subcommand = "", ...args] = (ctx.args ?? "").trim().split(/\s+/).filter(Boolean);
			try {
				if (subcommand === "threads") return { text: await listSessions(ctx, args) };
				if (subcommand === "resume") return { text: await resumeSession(ctx, args) };
				return { text: USAGE };
			} catch (error) {
				if (error instanceof Error && "code" in error && error.code === "ACP_BACKEND_UNSUPPORTED_CONTROL") return { text: `This agent does not support ${subcommand === "threads" ? "listing" : args.includes("--fork") ? "forking" : "resuming"} its sessions.` };
				return { text: `/${COMMAND} ${subcommand} failed: ${escapeText(error instanceof Error ? error.message : String(error))}\nCheck the session id with /${COMMAND} threads and that the agent is installed and signed in, then run the command again.` };
			}
		}
	};
}
// extensions/acpx/src/pi-session-catalog-plugin.ts
const loadPiSessionCatalogModule = createLazyRuntimeModule(() => import("./.setup/pi-session-catalog-runtime-ZwpptK_e.mjs"));
function fullConfigCatalogEnabled(config) {
	if (!isRecord(config) || !isRecord(config.plugins) || !isRecord(config.plugins.entries)) return true;
	const entry = config.plugins.entries.acpx;
	return isPiSessionCatalogEnabled(isRecord(entry) ? entry.config : void 0);
}
function isPiSessionCatalogEnabled(pluginConfig) {
	return !isRecord(pluginConfig) || !isRecord(pluginConfig.piSessionCatalog) || pluginConfig.piSessionCatalog.enabled !== false;
}
function createPiSessionNodeHostBindings() {
	const storeAvailable = ({ config, env }) => fullConfigCatalogEnabled(config) && piSessionStoreAvailable(env);
	return createSessionCatalogNodeHostBindings({
		capability: PI_SESSIONS_CAPABILITY,
		listCommand: PI_SESSIONS_LIST_COMMAND,
		readCommand: PI_SESSION_READ_COMMAND,
		terminalCommand: PI_TERMINAL_RESUME_COMMAND,
		sessionIdPattern: PI_SESSION_ID_PATTERN,
		executable: "pi",
		hasActiveWork: () => false,
		args: (threadId) => ["--session", threadId],
		listAvailable: storeAvailable,
		terminalAvailable: ({ config, env }) => storeAvailable({
			config,
			env
		}) && Boolean(resolveNodeHostExecutable("pi", {
			env,
			pathEnv: env.PATH ?? env.Path ?? "",
			strategy: "direct"
		})),
		parseParams: (paramsJSON) => {
			if (!paramsJSON) return;
			try {
				return JSON.parse(paramsJSON);
			} catch (error) {
				throw new Error("Pi session parameters must be valid JSON", { cause: error });
			}
		},
		list: async (params) => await (await loadPiSessionCatalogModule()).listPiSessions(params),
		read: async (params) => await (await loadPiSessionCatalogModule()).readPiSession(params),
		requireSession: async (threadId) => await (await loadPiSessionCatalogModule()).requireLocalPiSession(threadId),
		terminalIoRequiredMessage: "Pi terminal command requires duplex transport",
		terminalUnavailableMessage: "Pi CLI is unavailable",
		invalidThreadIdMessage: "INVALID_REQUEST: threadId is invalid"
	});
}
function registerPiSessionCatalog(api) {
	if (!isPiSessionCatalogEnabled(api.pluginConfig)) return;
	const loadCatalogRuntime = createLazyRuntimeSurface(loadPiSessionCatalogModule, (module) => module.createPiSessionCatalogRuntime(api));
	api.registerSessionCatalog({
		id: "pi",
		label: "Pi",
		supportsProcessHomeIsolation: true,
		automaticExportHosts: () => [PI_LOCAL_SESSION_HOST_ID],
		list: async (query) => {
			const source = query.exportSource;
			if (source && (source.hostId !== "gateway" || query.hostIds && !query.hostIds.includes(source.hostId))) return [];
			return (await loadCatalogRuntime()).list(source ? {
				...query,
				hostIds: [source.hostId]
			} : query);
		},
		read: async (request) => await (await loadCatalogRuntime()).read(request),
		continueSession: async (request) => await (await loadCatalogRuntime()).continueSession(request),
		checkUpstreamActivity: async (probes, policy) => await (await loadCatalogRuntime()).checkUpstreamActivity(probes, policy),
		openTerminal: async (request) => await (await loadCatalogRuntime()).openTerminal(request)
	});
	const nodeHost = createPiSessionNodeHostBindings();
	for (const command of nodeHost.commands) api.registerNodeHostCommand(command);
	for (const policy of nodeHost.policies) api.registerNodeInvokePolicy(policy);
}
// extensions/acpx/src/runtime-proxy.ts
function lazyStartRuntimeTurn(resolveRuntime, input) {
	const turnPromise = resolveRuntime().then((runtime) => runtime.startTurn(input));
	return {
		requestId: input.requestId,
		get promptStarted() {
			return turnPromise.then((turn) => turn.promptStarted);
		},
		events: { async *[Symbol.asyncIterator]() {
			yield* (await turnPromise).events;
		} },
		result: turnPromise.then((turn) => turn.result),
		cancel(inputArgs) {
			return turnPromise.then((turn) => turn.cancel(inputArgs));
		},
		closeStream(inputArgs) {
			return turnPromise.then((turn) => turn.closeStream(inputArgs));
		}
	};
}
function createLazyAcpRuntimeProxy(resolveRuntime) {
	const bind = createLazyRuntimeMethodBinder(resolveRuntime);
	return {
		ownerAwareSessions: 1,
		findSession: bind((runtime) => runtime.findSession.bind(runtime)),
		advertisesHttpMcp: bind((runtime) => runtime.advertisesHttpMcp.bind(runtime)),
		advertisesAntigravity: bind((runtime) => runtime.advertisesAntigravity.bind(runtime)),
		advertisesSystemPromptAppend: bind((runtime) => runtime.advertisesSystemPromptAppend.bind(runtime)),
		shutdown: bind((runtime) => runtime.shutdown.bind(runtime)),
		ensureSession: bind((runtime) => runtime.ensureSession.bind(runtime)),
		startTurn(input) {
			return lazyStartRuntimeTurn(resolveRuntime, input);
		},
		async *runTurn(input) {
			yield* (await resolveRuntime()).runTurn(input);
		},
		getCapabilities: bind((runtime) => runtime.getCapabilities.bind(runtime)),
		steerTurn: bind((runtime) => runtime.steerTurn.bind(runtime)),
		getStatus: bind((runtime) => runtime.getStatus.bind(runtime)),
		setMode: bind((runtime) => runtime.setMode.bind(runtime)),
		setModel: bind((runtime) => runtime.setModel.bind(runtime)),
		setConfigOption: bind((runtime) => runtime.setConfigOption.bind(runtime)),
		doctor: bind((runtime) => runtime.doctor.bind(runtime)),
		prepareFreshSession: bind((runtime) => runtime.prepareFreshSession.bind(runtime)),
		cancel: bind((runtime) => runtime.cancel.bind(runtime)),
		close: bind((runtime) => runtime.close.bind(runtime))
	};
}
// extensions/acpx/index.ts
const ACPX_BACKEND_ID = "acpx";
const loadServiceModule = createLazyRuntimeModule(() => import("./.setup/service-vjSRNTcv.mjs"));
function unregisterOwnedRuntime(runtime) {
	if (runtime && getAcpRuntimeBackend(ACPX_BACKEND_ID)?.runtime === runtime) unregisterAcpRuntimeBackend(ACPX_BACKEND_ID);
}
const plugin = {
	id: "acpx",
	name: "ACPX Runtime",
	description: "Embedded ACP runtime backend with plugin-owned session and transport management.",
	register(api) {
		registerPiSessionCatalog(api);
		const pluginConfig = api.pluginConfig;
		let ctx = null;
		let published = false;
		let lifecycleRevision = 0;
		let ownedRuntime = null;
		let realService = null;
		let startPromise = null;
		let stopPromise = null;
		async function startRealService(expectedRevision, deferredRuntime, purpose = "gateway", probeAtStartup = purpose === "gateway") {
			if (lifecycleRevision !== expectedRevision || !ctx) throw new Error("ACPX runtime service is not started");
			if (startPromise) return await startPromise;
			const activeContext = ctx;
			let starting = true;
			startPromise = (async () => {
				let publishedRuntime = null;
				const { createAcpxRuntimeService: createAcpxRuntimeServiceLocal } = await loadServiceModule();
				const activeService = createAcpxRuntimeServiceLocal({
					pluginConfig,
					runtimeSource: api.runtimeSource,
					getAllowedAgents: () => api.runtime.config.current().acp?.allowedAgents,
					getSessionMaintenance: () => api.runtime.config.current().session?.maintenance,
					openKeyedStore: (options) => api.runtime.state.openKeyedStoreV2(options),
					probeAtStartup,
					startupPurpose: purpose,
					assertCurrent: () => {
						if (lifecycleRevision !== expectedRevision || ctx !== activeContext || published && getAcpRuntimeBackend(ACPX_BACKEND_ID)?.runtime !== ownedRuntime) throw new Error("ACPX runtime service lost recovery ownership");
					},
					backendLifecycle: {
						publish(backend) {
							if (lifecycleRevision !== expectedRevision || ctx !== activeContext) throw new Error("ACPX runtime service stopped during activation");
							if (published && getAcpRuntimeBackend(ACPX_BACKEND_ID)?.runtime !== deferredRuntime) throw new Error("ACPX runtime service lost registry ownership during activation");
							if (published) {
								const { healthy } = backend;
								registerAcpRuntimeBackend({
									id: ACPX_BACKEND_ID,
									...backend,
									runtime: deferredRuntime,
									...healthy ? { healthy: () => starting || healthy() } : {}
								});
							}
							publishedRuntime = backend.runtime;
						},
						retract() {}
					}
				});
				realService = activeService;
				await activeService.start(activeContext);
				if (lifecycleRevision !== expectedRevision || ctx !== activeContext) throw new Error("ACPX runtime service stopped during activation");
				if (!publishedRuntime) throw new Error("ACPX runtime service did not register an ACP backend");
				if (published && getAcpRuntimeBackend(ACPX_BACKEND_ID)?.runtime !== deferredRuntime) throw new Error("ACPX runtime service lost registry ownership during activation");
				return publishedRuntime;
			})().finally(() => {
				starting = false;
			});
			try {
				return await startPromise;
			} catch (error) {
				if (lifecycleRevision === expectedRevision) {
					startPromise = null;
					realService = null;
				}
				throw error;
			}
		}
		function createDeferredRuntime(expectedRevision) {
			const deferredRuntime = {
				...createLazyAcpRuntimeProxy(() => startRealService(expectedRevision, deferredRuntime)),
				async ensureSession(input) {
					const runtime = await startRealService(expectedRevision, deferredRuntime);
					requireAcpRuntimeBackend(ACPX_BACKEND_ID);
					return await runtime.ensureSession(input);
				}
			};
			return deferredRuntime;
		}
		const service = {
			id: "acpx-runtime",
			async getRuntime(serviceContext) {
				if (stopPromise) await stopPromise;
				if (!ctx) {
					ctx = serviceContext;
					lifecycleRevision += 1;
					ownedRuntime = createDeferredRuntime(lifecycleRevision);
				}
				if (!ownedRuntime) throw new Error("ACPX runtime service lost its runtime owner");
				return await startRealService(lifecycleRevision, ownedRuntime, published ? "gateway" : "inspection", false);
			},
			async start(serviceContext) {
				if (process.env.OPENCLAW_SKIP_ACPX_RUNTIME === "1") {
					serviceContext.logger.info("skipping embedded acpx runtime backend (OPENCLAW_SKIP_ACPX_RUNTIME=1)");
					return;
				}
				if (stopPromise) await stopPromise;
				if (ctx && ownedRuntime) {
					const revision = lifecycleRevision;
					const previous = getAcpRuntimeBackend(ACPX_BACKEND_ID)?.runtime;
					const assertCurrent = () => {
						const current = getAcpRuntimeBackend(ACPX_BACKEND_ID)?.runtime;
						if (lifecycleRevision !== revision || !ctx || current !== previous && current !== ownedRuntime) throw new Error("ACPX runtime service lost promotion ownership");
					};
					await startPromise;
					assertCurrent();
					await realService?.promote(serviceContext, assertCurrent);
					assertCurrent();
					published = true;
					registerAcpRuntimeBackend({
						id: ACPX_BACKEND_ID,
						runtime: ownedRuntime
					});
					return;
				}
				published = true;
				lifecycleRevision += 1;
				ctx = serviceContext;
				const deferredRuntime = createDeferredRuntime(lifecycleRevision);
				ownedRuntime = deferredRuntime;
				registerAcpRuntimeBackend({
					id: ACPX_BACKEND_ID,
					runtime: deferredRuntime
				});
				serviceContext.logger.info("embedded acpx runtime backend registered lazily");
			},
			async stop(serviceContext) {
				if (stopPromise) return await stopPromise;
				lifecycleRevision += 1;
				ctx = null;
				published = false;
				const stoppingRuntime = ownedRuntime;
				unregisterOwnedRuntime(stoppingRuntime);
				const startingPromise = startPromise;
				stopPromise = (async () => {
					await startingPromise?.catch(() => void 0);
					try {
						await realService?.stop?.(serviceContext);
					} finally {
						unregisterOwnedRuntime(stoppingRuntime);
						ownedRuntime = null;
						realService = null;
						startPromise = null;
					}
				})();
				try {
					await stopPromise;
				} finally {
					stopPromise = null;
				}
			}
		};
		api.registerService(service);
		const currentConfig = () => api.runtime.config.current().plugins?.entries?.acpx?.config;
		const registry = createAgentRegistry();
		const sessionAgents = /* @__PURE__ */ new Map();
		const nativeAgents = ACPX_NATIVE_AGENT_IDS.map((agentId) => {
			const agent = registry.inspect(agentId);
			if (!agent) throw new Error(`Unknown ACP harness: ${agentId}`);
			const runtimeId = `acp-${agentId}`;
			const isEnabled = () => isAcpxNativeAgentEnabled(currentConfig()?.nativeAgents, agentId);
			sessionAgents.set(runtimeId, {
				label: agent.name,
				controls: createAcpNativeSessionControls({
					agent: agentId,
					label: agent.name,
					api,
					getRuntime: service.getRuntime
				}),
				containedTurns: agentId === "antigravity",
				isEnabled
			});
			api.registerAgentHarness(createAcpAgentHarness({
				agent: agentId,
				label: agent.name,
				isEnabled,
				api,
				getRuntime: service.getRuntime,
				shutdown: () => stopPromise ?? (ctx ? service.stop?.(ctx) : void 0)
			}));
			return {
				id: agentId,
				name: agent.name,
				runtimeId
			};
		});
		api.registerCommand(createAcpxNativeSessionCommand({
			api,
			agents: sessionAgents
		}));
		api.registerReload({ noopPrefixes: ["plugins.entries.acpx.config.nativeAgents"] });
		api.registerGatewayMethod("acpx.agents.list", ({ params, respond }) => {
			if (Object.keys(params).length > 0) {
				respond(false, void 0, {
					code: "INVALID_REQUEST",
					message: "acpx.agents.list takes no parameters"
				});
				return;
			}
			respond(true, { agents: listAcpxNativeAgents(currentConfig(), nativeAgents) }, void 0);
		}, {
			scope: "operator.read",
			profileAccess: "independent"
		});
		api.on("reply_dispatch", tryDispatchAcpReplyHook, { eligibleDispatchKinds: ["acp"] });
	}
};
export { plugin as default };
