import { v as sessionBindingIdentity } from "./session-binding-record-CBMKsvDn.mjs";
import { j as retainSharedCodexAppServerClientByInstanceId } from "./auth-cache-key-DDcRuGmb.mjs";
import { G as hasCodexAppServerLiveThread, Q as protectCodexAppServerLiveThread } from "./shared-client-CNHnt82H.mjs";
import { n as listCodexMcpServerStatuses } from "./mcp-server-status-BupwuCb2.mjs";
import { n as projectCodexMcpToolMetadata, t as projectCodexMcpServerMetadata } from "./mcp-tool-metadata-TUseC_NZ.mjs";
import "./session-binding-I9CFLWyw.mjs";
import { createLazyRuntimeModule } from "openclaw/plugin-sdk/lazy-runtime";
import { asOptionalRecord, normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
import { assignMcpCatalogSafeServerNames } from "openclaw/plugin-sdk/agent-harness-runtime";
// extensions/codex/src/app-server/effective-mcp-catalog.ts
const loadMcpAppSessionPreparation = createLazyRuntimeModule(() => import("./mcp-app-session-preparation-DL70GhTp.mjs"));
const loadNativeMcpApp = createLazyRuntimeModule(() => import("./native-mcp-app-E7DVPo8Y.mjs").then((n) => n.n));
function catalogTool(params) {
	const raw = asOptionalRecord(params.raw);
	const description = normalizeOptionalString(raw?.description);
	const { title, ...metadata } = projectCodexMcpToolMetadata(params.toolName, raw);
	const ui = asOptionalRecord(asOptionalRecord(raw?._meta)?.ui);
	return {
		serverName: params.serverName,
		safeServerName: params.safeServerName,
		toolName: params.toolName,
		...title ? { title } : {},
		...description ? { description } : {},
		inputSchema: asOptionalRecord(raw?.inputSchema) ?? { type: "object" },
		...metadata,
		...Array.isArray(ui?.visibility) ? { uiVisibility: ui.visibility.filter((value) => value === "app" || value === "model") } : {},
		...params.deniedBySession ? { deniedBySession: true } : {}
	};
}
function buildCodexEffectiveMcpCatalog(statuses, toolOverrides) {
	const orderedStatuses = [...new Map(statuses.map((status) => [status.name, status])).values()].toSorted((left, right) => left.name.localeCompare(right.name));
	const safeNames = assignMcpCatalogSafeServerNames(orderedStatuses.map((status) => status.name));
	const serverEntries = [];
	const tools = [];
	const sessionDeniedTools = [];
	for (const status of orderedStatuses) {
		const safeServerName = safeNames.get(status.name) ?? status.name;
		const denialMap = toolOverrides?.mcpToolsDeny;
		const deniedNames = new Set(denialMap && Object.hasOwn(denialMap, status.name) ? denialMap[status.name] : []);
		const observedNames = new Set(Object.keys(status.tools));
		const toolEntries = [...Object.entries(status.tools).toSorted(([left], [right]) => left.localeCompare(right)), ...[...deniedNames].filter((name) => !observedNames.has(name)).toSorted().map((name) => [name, void 0])];
		for (const [toolName, raw] of toolEntries) {
			const deniedBySession = deniedNames.has(toolName) ? true : void 0;
			const tool = catalogTool({
				serverName: status.name,
				safeServerName,
				toolName,
				raw,
				...deniedBySession ? { deniedBySession } : {}
			});
			(deniedBySession ? sessionDeniedTools : tools).push(tool);
		}
		serverEntries.push([status.name, {
			...projectCodexMcpServerMetadata(status),
			safeServerName,
			toolCount: toolEntries.length
		}]);
	}
	return {
		version: 1,
		generatedAt: Date.now(),
		servers: Object.fromEntries(serverEntries),
		tools,
		...sessionDeniedTools.length > 0 ? { sessionDeniedTools } : {}
	};
}
async function loadCodexEffectiveMcpCatalog(params, options) {
	const binding = await options.bindingStore.readAsync(sessionBindingIdentity({
		agentId: params.agentId,
		sessionId: params.sessionId,
		sessionKey: params.sessionKey,
		config: params.config
	}));
	if (!binding?.clientId) return;
	const retained = await retainSharedCodexAppServerClientByInstanceId(binding.clientId);
	if (!retained) return;
	try {
		const allowedServerNames = new Set(params.mcpServerNames);
		return buildCodexEffectiveMcpCatalog((await listCodexMcpServerStatuses((cursor) => retained.client.request("mcpServerStatus/list", {
			threadId: binding.threadId,
			detail: "toolsAndAuthOnly",
			limit: 100,
			...cursor ? { cursor } : {}
		}), {
			repeatedCursor: "Codex mcpServerStatus/list repeated its pagination cursor",
			pageLimit: "Codex mcpServerStatus/list exceeded the bounded page limit"
		})).filter((status) => allowedServerNames.has(status.name)), params.toolOverrides);
	} finally {
		await retained.release();
	}
}
async function acquireCodexMcpAppRuntime(params, options) {
	const identity = sessionBindingIdentity(params);
	const binding = await options.bindingStore.readAsync(identity);
	params.assertCurrent();
	let thread = binding;
	let retained = await retainSharedCodexAppServerClientByInstanceId(binding?.clientId);
	const appThreads = await loadMcpAppSessionPreparation();
	params.assertCurrent();
	if (retained) appThreads.forgetCodexMcpAppThread(identity);
	else {
		thread = appThreads.peekCodexMcpAppThread(identity);
		retained = await retainSharedCodexAppServerClientByInstanceId(thread?.clientId);
		if (thread && (!retained || !hasCodexAppServerLiveThread(retained.client, thread.threadId))) {
			await retained?.release();
			retained = void 0;
			appThreads.forgetCodexMcpAppThread(identity, thread);
		}
		if (!retained && params.prepareSession) {
			const preparation = await params.prepareSession();
			params.assertCurrent();
			thread = await appThreads.prepareCodexMcpAppSession({
				preparation,
				bindingStore: options.bindingStore,
				pluginConfig: options.pluginConfig,
				assertCurrent: params.assertCurrent
			});
			params.assertCurrent();
			retained = await retainSharedCodexAppServerClientByInstanceId(thread.clientId);
		}
	}
	if (!thread?.clientId || !retained) {
		await retained?.release();
		return;
	}
	const acquired = retained;
	const admitted = thread;
	const appThread = admitted !== binding;
	try {
		const assertOwner = appThread ? () => {
			if (!hasCodexAppServerLiveThread(acquired.client, admitted.threadId)) throw new Error("Native MCP App thread closed");
		} : () => {
			const latest = options.bindingStore.read(identity);
			if (!latest || latest.clientId !== admitted.clientId || latest.threadId !== admitted.threadId) throw new Error("Native MCP session binding changed");
		};
		params.assertCurrent();
		assertOwner();
		const { createNativeMcpRuntime } = await loadNativeMcpApp();
		params.assertCurrent();
		const runtime = createNativeMcpRuntime({
			client: acquired.client,
			threadId: admitted.threadId,
			attempt: params,
			appRequester: params.appRequester,
			originCallId: "",
			assertCurrent: assertOwner
		});
		const allowed = new Set(params.mcpServerNames.filter((name) => name !== "codex_apps"));
		const getCatalog = runtime.getCatalog;
		let catalog = null;
		runtime.getCatalog = async () => {
			const loaded = await getCatalog();
			for (const server of Object.values(loaded.servers)) if (server.serverName !== "codex_apps" && server.pluginId) allowed.add(server.serverName);
			catalog = {
				...loaded,
				servers: Object.fromEntries(Object.entries(loaded.servers).filter(([name]) => allowed.has(name))),
				tools: loaded.tools.filter((tool) => allowed.has(tool.serverName) && !params.toolOverrides?.mcpToolsDeny?.[tool.serverName]?.includes(tool.toolName))
			};
			return catalog;
		};
		runtime.peekCatalog = () => catalog;
		const unprotect = protectCodexAppServerLiveThread(acquired.client, admitted.threadId);
		let cleanup;
		runtime.joinCleanup = async () => {
			await cleanup;
		};
		return {
			runtime,
			releaseLease: () => {
				unprotect();
				cleanup = acquired.release();
				cleanup?.catch(() => void 0);
			}
		};
	} catch (error) {
		await acquired.release();
		throw error;
	}
}
export { acquireCodexMcpAppRuntime, loadCodexEffectiveMcpCatalog };
