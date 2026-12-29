import { a as tokenFingerprint } from "./auth-bridge-YjX4533P.mjs";
import { a as resolveCopilotProvider, c as createCopilotByokProxy, i as resolveCopilotSessionModel, n as buildCopilotSessionRouting, o as createCopilotAbortError, r as resolveCopilotReasoningEffort } from "./harness-DBNzM7Be.mjs";
import { f as normalizeCopilotUsage, i as buildAssistantMessage, n as createPermissionBridge, t as createCopilotIsolatedSessionRestrictions } from "./session-restrictions-D_ER6a71.mjs";
import { resolve } from "node:path";
import { raceWithTimeout } from "openclaw/plugin-sdk/time-runtime";
// extensions/copilot/src/isolated-completion.ts
function startBestEffortCleanup(cleanup) {
	try {
		cleanup().catch(() => void 0);
	} catch {}
}
function createTimeoutError(timeoutMs) {
	const error = /* @__PURE__ */ new Error(`[copilot] isolated completion timed out after ${timeoutMs}ms`);
	error.name = "TimeoutError";
	return error;
}
async function awaitWithinCompletionBoundary(params) {
	const signal = params.boundary.abortSignal;
	if (signal?.aborted) throw createCopilotAbortError(signal.reason);
	const remainingMs = params.boundary.deadlineMs - performance.now();
	if (remainingMs <= 0) throw createTimeoutError(params.boundary.timeoutMs);
	let boundaryError;
	const rejectBoundary = (error) => {
		if (!boundaryError) {
			boundaryError = error;
			params.onBoundary?.();
		}
		throw boundaryError;
	};
	const assertCurrent = () => {
		if (boundaryError) throw boundaryError;
		params.boundary.assertCurrent?.();
	};
	const operation = () => Promise.resolve().then(() => {
		assertCurrent();
		return params.start(remainingMs);
	}).then((value) => {
		try {
			assertCurrent();
			return value;
		} catch (error) {
			startBestEffortCleanup(async () => await params.cleanupLate?.(value));
			throw error;
		}
	});
	try {
		return await raceWithTimeout(operation, remainingMs, () => rejectBoundary(createTimeoutError(params.boundary.timeoutMs)), {
			signal,
			onAbort: (aborted) => rejectBoundary(createCopilotAbortError(aborted.reason))
		});
	} catch (error) {
		params.boundary.assertCurrent?.();
		throw error;
	}
}
async function runCopilotIsolatedCompletion(params, getPool, message, prepareRequest) {
	const reasoningEffort = resolveCopilotReasoningEffort(params.thinkLevel);
	if (params.thinkLevel !== void 0 && reasoningEffort === void 0) throw new Error(`[copilot] isolated completion does not support thinking level ${params.thinkLevel}`);
	const boundary = {
		abortSignal: params.abortSignal,
		assertCurrent: params.assertCurrent,
		deadlineMs: performance.now() + params.timeoutMs,
		timeoutMs: params.timeoutMs
	};
	if (params.authorization.owner !== "host") throw new Error("[copilot] isolated completion requires host-prepared authorization");
	const authorization = params.authorization;
	const { auth, model } = authorization;
	const sessionModel = resolveCopilotSessionModel(model, params);
	const apiKey = auth.apiKey?.trim();
	if (!apiKey) throw new Error("[copilot] isolated completion requires the prepared credential");
	const resolvedProvider = resolveCopilotProvider({
		model: {
			api: model.api,
			id: model.id,
			provider: model.provider,
			baseUrl: model.baseUrl,
			headers: model.headers,
			authHeader: model.authHeader,
			contextTokens: model.contextTokens,
			contextWindow: model.contextWindow,
			maxTokens: params.streamParams?.maxTokens ?? model.maxTokens,
			azureApiVersion: typeof model.params?.azureApiVersion === "string" ? model.params.azureApiVersion : void 0
		},
		resolvedApiKey: apiKey,
		authProfileId: auth.profileId
	});
	const pool = await awaitWithinCompletionBoundary({
		boundary,
		start: getPool
	});
	const byokProxy = await awaitWithinCompletionBoundary({
		boundary,
		start: () => createCopilotByokProxy(resolvedProvider),
		cleanupLate: async (proxy) => await proxy?.close()
	});
	const sessionProvider = byokProxy?.provider ?? resolvedProvider;
	const githubAuth = sessionProvider.mode === "github-copilot";
	const copilotHome = resolve(params.agentDir, "copilot");
	const authProfileId = auth.profileId?.trim() || "prepared";
	const authProfileVersion = authorization.sourceAuthFingerprint?.trim() || tokenFingerprint(apiKey);
	let handle;
	let session;
	let unsubscribeUsage;
	let usage;
	try {
		const acquiredHandle = await awaitWithinCompletionBoundary({
			boundary,
			start: () => pool.acquire({
				agentId: params.agentId,
				authMode: githubAuth ? "gitHubToken" : "byok",
				authProfileId,
				authProfileVersion,
				copilotHome,
				clientMode: "empty"
			}, {
				copilotHome,
				mode: "empty",
				useLoggedInUser: false,
				...githubAuth ? { gitHubToken: apiKey } : {}
			}),
			cleanupLate: (lateHandle) => pool.release(lateHandle)
		});
		handle = acquiredHandle;
		const sessionConfig = {
			...createCopilotIsolatedSessionRestrictions(),
			...buildCopilotSessionRouting({
				selection: sessionModel,
				provider: sessionProvider,
				reasoningEffort,
				gitHubToken: githubAuth ? apiKey : void 0
			}),
			permissions: { onRequest: createPermissionBridge() },
			systemMessage: {
				mode: "replace",
				content: params.systemPrompt
			},
			workingDirectory: params.workspaceDir
		};
		const createdSession = await awaitWithinCompletionBoundary({
			boundary,
			start: () => acquiredHandle.client.createSession(sessionConfig),
			cleanupLate: async (lateSession) => {
				startBestEffortCleanup(() => lateSession.abort());
				startBestEffortCleanup(() => lateSession.disconnect());
			}
		});
		session = createdSession;
		unsubscribeUsage = createdSession.on("assistant.usage", (event) => {
			if (event.agentId !== void 0) return;
			usage = normalizeCopilotUsage(event.data);
		});
		await awaitWithinCompletionBoundary({
			boundary,
			start: () => createdSession.rpc.remote.disable()
		});
		let request = message ?? { prompt: params.prompt };
		if (prepareRequest) request = await awaitWithinCompletionBoundary({
			boundary,
			start: () => prepareRequest(request)
		});
		const attachments = request.images?.map((image) => ({
			type: "blob",
			data: image.data,
			mimeType: image.mimeType,
			...image.displayName !== void 0 ? { displayName: image.displayName } : {}
		}));
		const requestHeaders = sessionProvider.provider?.headers;
		const event = await awaitWithinCompletionBoundary({
			boundary,
			start: (remainingMs) => createdSession.sendAndWait({
				prompt: [
					request.prependContext,
					request.prompt,
					request.appendContext
				].filter((part) => part !== void 0).join("\n\n"),
				...attachments?.length ? { attachments } : {},
				...requestHeaders ? { requestHeaders } : {}
			}, remainingMs),
			onBoundary: () => {
				createdSession.abort().catch(() => void 0);
			}
		});
		if (event?.type !== "assistant.message" || event.agentId !== void 0) throw new Error("[copilot] isolated completion did not return a root assistant message");
		return { assistant: buildAssistantMessage({
			assistantTexts: [],
			event,
			modelRef: model,
			now: Date.now,
			usage
		}) };
	} finally {
		unsubscribeUsage?.();
		if (session) {
			const sessionToClose = session;
			startBestEffortCleanup(() => sessionToClose.disconnect());
		}
		if (byokProxy) startBestEffortCleanup(() => byokProxy.close());
		if (handle) {
			const handleToRelease = handle;
			startBestEffortCleanup(() => pool.release(handleToRelease));
		}
	}
}
export { runCopilotIsolatedCompletion };
