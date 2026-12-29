import { o as getEventStreamCompletion } from "../event-stream-CDR7Sa9j.mjs";
import { r as createApiRegistry, t as createLlmRuntime } from "../stream-DpzZADoe.mjs";
import { n as getEnvApiKey, t as findEnvKeys } from "../env-api-keys-TTirlqMD.mjs";
import { B as getSupportedThinkingLevels, I as headersToRecord, L as applyProviderReportedUsageCost, R as calculateCost, V as modelsAreEqual, z as clampThinkingLevel } from "../host-rNTtYA72.mjs";
import { PROVIDER_STATE_SCOPE, PROVIDER_STATE_SOURCE, claimConversationProviderState, cleanupSessionResources, getSessionResourceOwnerId, registerSessionResourceCleanup } from "./session-resources.mjs";
import { t as createDeferredEventBuffer } from "../deferred-event-buffer-BgT1IIfq.mjs";
import { F as repairJson, M as createToolArgumentPreviewSchedule, N as parseJsonWithRepair, P as parseStreamingJson, b as parseTerminalToolCallArguments, j as shortHash } from "../transport-stream-shared-DQu35HIO.mjs";
import { n as onLlmRequestActivity, t as notifyLlmRequestActivity } from "../llm-request-activity-v1liRqNt.mjs";
import { n as resolveOpenAICodexAccountId, t as decodeOpenAICodexJwtPayload } from "../openai-chatgpt-jwt-v5F5jJmX.mjs";
import { t as isContextOverflow } from "../overflow-DRtVffen.mjs";
import { t as sanitizeSurrogates } from "../sanitize-unicode-BLMKjmov.mjs";
import { a as withFirstStreamEventTimeout, i as getFirstStreamEventTimeoutMs, n as createFirstStreamEventTimeoutError, r as getFirstStreamEventTimeoutHandler, t as createFirstStreamEventAbortController } from "../stream-first-event-timeout-C7XgBoO4.mjs";
import { n as createSseByteGuard, t as boundResponseBody } from "../streaming-byte-guard-OjEXwJ63.mjs";
// packages/ai/src/internal/default-runtime.ts
const DEFAULT_RUNTIME_KEY = Symbol.for("openclaw.ai.defaultRuntime");
function resolveDefaultRuntime() {
	const globalStore = globalThis;
	if (Object.hasOwn(globalStore, DEFAULT_RUNTIME_KEY)) return globalStore[DEFAULT_RUNTIME_KEY];
	const registry = createApiRegistry();
	const state = {
		registry,
		runtime: createLlmRuntime(registry)
	};
	globalStore[DEFAULT_RUNTIME_KEY] = state;
	return state;
}
const defaultRuntime = resolveDefaultRuntime();
const defaultApiRegistry = defaultRuntime.registry;
const defaultLlmRuntime = defaultRuntime.runtime;
const { getApiProvider, getApiProviders } = defaultApiRegistry;
const { stream, complete, streamSimple, completeSimple } = defaultLlmRuntime;
export { PROVIDER_STATE_SCOPE, PROVIDER_STATE_SOURCE, applyProviderReportedUsageCost, boundResponseBody, calculateCost, claimConversationProviderState, clampThinkingLevel, cleanupSessionResources, complete, completeSimple, createDeferredEventBuffer, createFirstStreamEventAbortController, createFirstStreamEventTimeoutError, createSseByteGuard, createToolArgumentPreviewSchedule, decodeOpenAICodexJwtPayload, defaultApiRegistry, defaultLlmRuntime, findEnvKeys, getApiProvider, getApiProviders, getEnvApiKey, getEventStreamCompletion, getFirstStreamEventTimeoutHandler, getFirstStreamEventTimeoutMs, getSessionResourceOwnerId, getSupportedThinkingLevels, headersToRecord, isContextOverflow, modelsAreEqual, notifyLlmRequestActivity, onLlmRequestActivity, parseJsonWithRepair, parseStreamingJson, parseTerminalToolCallArguments, registerSessionResourceCleanup, repairJson, resolveOpenAICodexAccountId, sanitizeSurrogates, shortHash, stream, streamSimple, withFirstStreamEventTimeout };
