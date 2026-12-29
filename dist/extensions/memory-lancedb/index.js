import { a as vectorDimsForModel, r as resolveMemoryDbPath, t as memoryConfigSchema } from "./.setup/config-BVL3v_87.mjs";
import { i as isMemoryRecallTimeoutError, n as buildMemoryRecallUnavailableResult, r as createEmbeddings, t as MemoryRecallEmbeddingError } from "./.setup/embeddings-CA5O6Qvd.mjs";
import { t as MemoryDB } from "./.setup/lancedb-store-LhRSJo9x.mjs";
import { r as sanitizeForMemoryCapture, t as dropMediaNoteLines } from "./.setup/memory-capture-sanitization-DH9hyveJ.mjs";
import { t as registerMemoryCli } from "./.setup/memory-cli-Fwns98J8.mjs";
import { r as MEMORY_CATEGORIES } from "./.setup/memory-policy-data-BkjpZy8x.mjs";
import { a as findCleanDuplicateMemory, d as prepareAutoCaptureMessages, f as projectMemorySearchResult, i as extractUserTextContent, l as looksLikePromptInjection, n as cleanMemorySearchResults, o as formatRecalledMemoryForModel, p as shouldCapture, r as detectCategory, s as formatRelevantMemoriesContext, t as captureFingerprint, u as normalizeRecallQuery } from "./.setup/memory-policy-BQbzfggO.mjs";
import { n as createLanceDbMemoryProviderRuntime, t as createEmbeddingHealthTracker } from "./.setup/provider-runtime-C7tkJYmo.mjs";
import { t as startMemoryRecall } from "./.setup/recall-service-CuF1z5p_.mjs";
import { resolveAgentConfig, resolveDefaultAgentId } from "openclaw/plugin-sdk/agent-scope-runtime";
import { formatErrorMessage } from "openclaw/plugin-sdk/error-runtime";
import { enqueueKeyedTask } from "openclaw/plugin-sdk/keyed-async-queue";
import { createLazyRuntimeModule } from "openclaw/plugin-sdk/lazy-runtime";
import { readFiniteNumberParam, readPositiveIntegerParam } from "openclaw/plugin-sdk/param-readers";
import { resolveLivePluginConfigObject } from "openclaw/plugin-sdk/plugin-config-runtime";
import { definePluginEntry } from "openclaw/plugin-sdk/plugin-entry";
import { isIncognitoSessionKey, normalizeAgentId } from "openclaw/plugin-sdk/routing";
import { asOptionalRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
import { truncateUtf16Safe } from "openclaw/plugin-sdk/text-utility-runtime";
import { textResult } from "openclaw/plugin-sdk/tool-results";
import { Type } from "typebox";
// extensions/memory-lancedb/index.ts
const loadMemoryHostCoreModule = createLazyRuntimeModule(() => import("openclaw/plugin-sdk/memory-host-core"));
const DEFAULT_TOOL_RECALL_TIMEOUT_MS = 15e3;
const AUTO_RECALL_TIMEOUT_MS = 15e3;
const AUTO_RECALL_OVERFETCH_LIMIT = 10;
const AUTO_RECALL_RESULT_CAP = 3;
const DEFAULT_RECALL_COOLDOWN_MS = 6e4;
const DEFAULT_TOOL_RECALL_OVERFETCH_EXTRA = 10;
const MAX_AUTO_CAPTURE_TEXTS_PER_TURN = 3;
const MAX_RECENT_AUTO_CAPTURE_TEXTS = 60;
const memoryRecallSchema = Type.Object({
	query: Type.String({ description: "Search query" }),
	limit: Type.Optional(Type.Integer({
		description: "Max results (default: 5)",
		minimum: 1
	}))
});
const memoryStoreSchema = Type.Object({
	text: Type.String({ description: "Information to remember" }),
	importance: Type.Optional(Type.Number({
		description: "Importance 0-1 (default: 0.7)",
		minimum: 0,
		maximum: 1
	})),
	category: Type.Optional(Type.Enum(MEMORY_CATEGORIES, { type: "string" }))
});
const memoryForgetSchema = Type.Object({
	query: Type.Optional(Type.String({ description: "Search to find memory" })),
	memoryId: Type.Optional(Type.String({ description: "Specific memory ID" }))
});
function memoryDeleteFailureResult(id) {
	const error = `Memory ${id} was not deleted because it was not found.`;
	return textResult(error, {
		action: "not_found",
		status: "error",
		error,
		id
	});
}
function memoryStoreTooLongResult(maxChars) {
	const text = `Memory was not stored because it exceeds the configured ${maxChars}-character limit. Shorten it and retry.`;
	return textResult(text, {
		action: "rejected",
		maxChars,
		reason: "text_too_long",
		status: "blocked"
	});
}
var memory_lancedb_default = definePluginEntry({
	id: "memory-lancedb",
	name: "Memory (LanceDB)",
	description: "LanceDB-backed long-term memory with auto-recall/capture",
	kind: "memory",
	configSchema: memoryConfigSchema,
	register(api) {
		let cfg;
		try {
			cfg = memoryConfigSchema.parse(api.pluginConfig);
		} catch (error) {
			api.registerService({
				id: "memory-lancedb",
				start: () => {
					const message = error instanceof Error ? error.message : String(error);
					api.logger.warn(`memory-lancedb: disabled until configured (${message})`);
				}
			});
			return;
		}
		const resolvedDbPath = resolveMemoryDbPath(cfg.dbPath, api.resolvePath);
		const { model, dimensions } = cfg.embedding;
		const disabledHookCfg = {
			...cfg,
			autoCapture: false,
			autoRecall: false
		};
		const vectorDim = dimensions ?? vectorDimsForModel(model);
		const db = new MemoryDB(resolvedDbPath, vectorDim, cfg.storageOptions);
		const autoCaptureSessions = /* @__PURE__ */ new Map();
		const autoCaptureTasks = /* @__PURE__ */ new Map();
		let captureStopped = false;
		const memoryRecallCooldowns = /* @__PURE__ */ new Map();
		const resolveRuntimeConfig = () => api.runtime.config.current();
		const resolveEnabledAgentId = (rawAgentId, runtimeConfig = resolveRuntimeConfig()) => {
			if (!rawAgentId?.trim()) return;
			const agentId = normalizeAgentId(rawAgentId);
			return (resolveAgentConfig(runtimeConfig, agentId)?.memory?.search)?.enabled ?? runtimeConfig.memory?.search?.enabled ?? true ? agentId : void 0;
		};
		const assertRetainedToolEnabled = (agentId, getRuntimeConfig) => {
			if (!getRuntimeConfig) return;
			const runtimeConfig = getRuntimeConfig();
			if (!runtimeConfig || !resolveEnabledAgentId(agentId, runtimeConfig)) throw new Error("Memory is disabled for this agent. Enable memory search for this agent, then retry.");
		};
		const resolveCliAgentId = (rawAgentId) => {
			if (typeof rawAgentId === "string" && rawAgentId.trim()) return normalizeAgentId(rawAgentId);
			return resolveDefaultAgentId(resolveRuntimeConfig());
		};
		const resolveCurrentHookConfig = () => {
			const runtimePluginConfig = resolveLivePluginConfigObject(() => api.runtime.config.current(), "memory-lancedb", api.pluginConfig);
			if (!runtimePluginConfig) return disabledHookCfg;
			const currentCfg = memoryConfigSchema.parse({
				embedding: {
					...cfg.embedding,
					baseUrl: cfg.embedding.baseUrl || void 0
				},
				dbPath: cfg.dbPath,
				autoCapture: cfg.autoCapture,
				autoRecall: cfg.autoRecall,
				captureMaxChars: cfg.captureMaxChars,
				recallMaxChars: cfg.recallMaxChars,
				storageOptions: cfg.storageOptions,
				...asOptionalRecord(runtimePluginConfig)
			});
			const { apiKey, baseUrl } = currentCfg.embedding;
			return {
				...currentCfg,
				embedding: {
					...cfg.embedding,
					apiKey,
					baseUrl
				}
			};
		};
		const embeddingHealth = createEmbeddingHealthTracker(createEmbeddings(api));
		const embeddings = embeddingHealth.embeddings;
		const readMemoryRecallCooldown = (agentId) => {
			const memoryRecallCooldown = memoryRecallCooldowns.get(agentId);
			if (!memoryRecallCooldown) return;
			if (memoryRecallCooldown.until <= Date.now()) {
				memoryRecallCooldowns.delete(agentId);
				return;
			}
			return { error: memoryRecallCooldown.error };
		};
		const recordMemoryRecallCooldown = (agentId, error) => {
			memoryRecallCooldowns.set(agentId, {
				until: Date.now() + DEFAULT_RECALL_COOLDOWN_MS,
				error
			});
		};
		api.logger.info(`memory-lancedb: plugin registered (db: ${resolvedDbPath}, lazy init)`);
		api.registerMemoryCapability({
			publicArtifacts: { async listArtifacts(params) {
				const { listMemoryHostPublicArtifacts } = await loadMemoryHostCoreModule();
				return await listMemoryHostPublicArtifacts(params);
			} },
			providerRuntime: createLanceDbMemoryProviderRuntime({
				providerId: "memory-lancedb",
				db,
				embeddings,
				resolveCurrentConfig: resolveCurrentHookConfig,
				resolveEnabledAgentId,
				countMemories: async (agentId) => {
					const { readMemoryStats } = await import("./memory-stats.js");
					return await readMemoryStats({
						dbPath: resolvedDbPath,
						storageOptions: cfg.storageOptions
					}, agentId);
				},
				lastEmbeddingFailure: embeddingHealth.lastFailure,
				readRecallCooldown: readMemoryRecallCooldown,
				recordRecallCooldown: recordMemoryRecallCooldown,
				isRecallTimeoutError: isMemoryRecallTimeoutError,
				logger: api.logger
			})
		});
		const registerMemoryTool = (name, create) => {
			api.registerTool((ctx) => {
				const agentId = resolveEnabledAgentId(ctx.agentId, ctx.getRuntimeConfig?.() ?? ctx.runtimeConfig ?? ctx.config ?? resolveRuntimeConfig());
				return agentId ? {
					name,
					...create(ctx, agentId)
				} : null;
			}, { name });
		};
		registerMemoryTool("memory_recall", (ctx, agentId) => ({
			label: "Memory Recall",
			description: "Search through long-term memories. Use when you need context about user preferences, past decisions, or previously discussed topics.",
			parameters: memoryRecallSchema,
			async execute(_toolCallId, params) {
				assertRetainedToolEnabled(agentId, ctx.getRuntimeConfig);
				const rawParams = params;
				const query = rawParams.query;
				const limit = readPositiveIntegerParam(rawParams, "limit") ?? 5;
				const currentCfg = resolveCurrentHookConfig();
				const recallMaxChars = currentCfg.recallMaxChars;
				const cooldown = readMemoryRecallCooldown(agentId);
				if (cooldown) return buildMemoryRecallUnavailableResult(cooldown.error);
				const recallOperation = startMemoryRecall({
					timeoutMs: DEFAULT_TOOL_RECALL_TIMEOUT_MS,
					embed: (timeoutMs) => embeddings.embed(agentId, normalizeRecallQuery(query, recallMaxChars), currentCfg.embedding, timeoutMs()),
					search: (vector, timeoutMs) => db.search(agentId, vector, limit + DEFAULT_TOOL_RECALL_OVERFETCH_EXTRA, .1, { timeoutMs })
				});
				let recall;
				try {
					recall = await recallOperation.result;
				} catch (error) {
					if (!(error instanceof MemoryRecallEmbeddingError)) throw error;
					const message = formatErrorMessage(error.originalError);
					if (isMemoryRecallTimeoutError(error.originalError)) recordMemoryRecallCooldown(agentId, message);
					api.logger.warn?.(`memory-lancedb: memory_recall failed: ${message}; returning unavailable memory result`);
					return buildMemoryRecallUnavailableResult(message);
				}
				if (recall.status === "timeout") {
					const message = `memory_recall timed out after ${Math.round(DEFAULT_TOOL_RECALL_TIMEOUT_MS / 1e3)}s`;
					if (recallOperation.phase === "embedding") recordMemoryRecallCooldown(agentId, message);
					api.logger.warn?.(`memory-lancedb: memory_recall timed out after ${DEFAULT_TOOL_RECALL_TIMEOUT_MS}ms; returning unavailable memory result`);
					return buildMemoryRecallUnavailableResult(message);
				}
				const results = cleanMemorySearchResults(recall.value).slice(0, limit);
				if (results.length === 0) return textResult("No relevant memories found.", { count: 0 });
				const text = results.map(({ entry, score }, i) => {
					const visibleText = formatRecalledMemoryForModel(entry.text, recallMaxChars);
					return `${i + 1}. [${entry.category}] ${visibleText} (${(score * 100).toFixed(0)}%)`;
				}).join("\n");
				return textResult(`Found ${results.length} memories, recalled as they were saved from earlier conversations:\n${text}`, {
					count: results.length,
					memories: results.map(projectMemorySearchResult)
				});
			}
		}));
		registerMemoryTool("memory_store", (ctx, agentId) => ({
			label: "Memory Store",
			description: "Save important information in long-term memory. Text over the configured capture limit is rejected. Success means the exact text already exists or the database commit completed; it does not guarantee semantic recall.",
			parameters: memoryStoreSchema,
			async execute(_toolCallId, params) {
				assertRetainedToolEnabled(agentId, ctx.getRuntimeConfig);
				const currentCfg = resolveCurrentHookConfig();
				if (isIncognitoSessionKey(ctx.sessionKey)) return textResult("Memory was not stored because this is an incognito session.", {
					action: "rejected",
					reason: "incognito_session",
					status: "blocked"
				});
				const { text, category = "other" } = params;
				const importance = readFiniteNumberParam(params, "importance", {
					min: 0,
					max: 1
				}) ?? .7;
				const captureMaxChars = currentCfg.captureMaxChars;
				if (text.length > captureMaxChars) return memoryStoreTooLongResult(captureMaxChars);
				if (looksLikePromptInjection(text)) return textResult("Memory was not stored because it looks like prompt instructions rather than a durable user fact, preference, or decision.", {
					action: "rejected",
					reason: "prompt_injection_detected",
					status: "blocked"
				});
				const vector = await embeddings.embed(agentId, text, currentCfg.embedding);
				const existing = await findCleanDuplicateMemory(db, agentId, vector, text);
				if (existing) return textResult(`Already stored: "${existing.entry.text}"`, {
					action: "already_present",
					existingId: existing.entry.id,
					existingText: existing.entry.text
				});
				const entry = await db.store(agentId, {
					text,
					vector,
					importance,
					category
				});
				return textResult(`Stored: "${truncateUtf16Safe(text, 100)}..."`, {
					action: "created",
					id: entry.id
				});
			}
		}));
		registerMemoryTool("memory_forget", (ctx, agentId) => ({
			label: "Memory Forget",
			description: "Delete specific memories. GDPR-compliant.",
			parameters: memoryForgetSchema,
			async execute(_toolCallId, params) {
				assertRetainedToolEnabled(agentId, ctx.getRuntimeConfig);
				const { query, memoryId } = params;
				if (memoryId) {
					if (!await db.delete(agentId, memoryId)) return memoryDeleteFailureResult(memoryId);
					return textResult(`Memory ${memoryId} forgotten.`, {
						action: "deleted",
						id: memoryId
					});
				}
				if (query) {
					const currentCfg = resolveCurrentHookConfig();
					const recallMaxChars = currentCfg.recallMaxChars;
					const vector = await embeddings.embed(agentId, normalizeRecallQuery(query, recallMaxChars), currentCfg.embedding);
					const results = await db.search(agentId, vector, 5, .7);
					if (results.length === 0) return textResult("No matching memories found.", { found: 0 });
					const singleResult = results.length === 1 ? results[0] : void 0;
					if (singleResult && singleResult.score > .9) {
						if (!await db.delete(agentId, singleResult.entry.id)) return memoryDeleteFailureResult(singleResult.entry.id);
						const text = formatRecalledMemoryForModel(singleResult.entry.text, recallMaxChars);
						return textResult(`Forgotten: "${text}"`, {
							action: "deleted",
							id: singleResult.entry.id
						});
					}
					const list = results.map((r) => `- [${r.entry.id}] ${truncateUtf16Safe(r.entry.text, 60)}...`).join("\n");
					const sanitizedCandidates = results.map((r) => ({
						id: r.entry.id,
						text: r.entry.text,
						category: r.entry.category,
						score: r.score
					}));
					return textResult(`Found ${results.length} candidates. Specify memoryId:\n${list}`, {
						action: "candidates",
						candidates: sanitizedCandidates
					});
				}
				return textResult("Provide query or memoryId.", { error: "missing_param" });
			}
		}));
		registerMemoryCli(api, db, embeddings, resolveCliAgentId, resolveCurrentHookConfig, {
			dbPath: resolvedDbPath,
			storageOptions: cfg.storageOptions
		});
		api.on("before_prompt_build", async (event, ctx) => {
			if (isIncognitoSessionKey(ctx.sessionKey)) return;
			const currentCfg = resolveCurrentHookConfig();
			const recallMaxChars = currentCfg.recallMaxChars;
			if (!currentCfg.autoRecall) return;
			const toolAuthority = ctx.toolAuthority;
			if (!toolAuthority) {
				api.logger.debug?.("memory-lancedb: auto-recall skipped because this prompt has no turn tool authority");
				return;
			}
			toolAuthority.assertActive();
			if (!toolAuthority.allows("memory_recall")) {
				api.logger.debug?.("memory-lancedb: auto-recall skipped by turn tool policy");
				return;
			}
			const agentId = resolveEnabledAgentId(ctx.agentId);
			if (!agentId || !event.prompt || event.prompt.length < 5) return;
			const cooldown = readMemoryRecallCooldown(agentId);
			if (cooldown) {
				api.logger.debug?.(`memory-lancedb: auto-recall skipped during recall cooldown: ${cooldown.error}`);
				return;
			}
			try {
				const recallQuery = normalizeRecallQuery(dropMediaNoteLines(event.prompt), recallMaxChars);
				if (!recallQuery) return;
				toolAuthority.assertActive();
				const recallOperation = startMemoryRecall({
					timeoutMs: AUTO_RECALL_TIMEOUT_MS,
					embed: (timeoutMs) => embeddings.embed(agentId, recallQuery, currentCfg.embedding, timeoutMs()),
					beforeSearch: () => toolAuthority.assertActive(),
					search: (vector, timeoutMs) => db.search(agentId, vector, AUTO_RECALL_OVERFETCH_LIMIT, .3, { timeoutMs })
				});
				const recall = await recallOperation.result;
				toolAuthority.assertActive();
				if (recall.status === "timeout") {
					if (recallOperation.phase === "embedding") recordMemoryRecallCooldown(agentId, `auto-recall timed out after ${Math.round(AUTO_RECALL_TIMEOUT_MS / 1e3)}s`);
					api.logger.warn?.(`memory-lancedb: auto-recall timed out after ${AUTO_RECALL_TIMEOUT_MS}ms; skipping memory injection to avoid stalling agent startup`);
					return;
				}
				const cleanResults = cleanMemorySearchResults(recall.value).map(({ entry }) => entry).slice(0, AUTO_RECALL_RESULT_CAP);
				if (cleanResults.length === 0) return;
				api.logger.info?.(`memory-lancedb: injecting ${cleanResults.length} memories into context`);
				const context = formatRelevantMemoriesContext(cleanResults, recallMaxChars);
				return context ? { prependContext: context } : void 0;
			} catch (err) {
				if (err instanceof MemoryRecallEmbeddingError && isMemoryRecallTimeoutError(err.originalError)) recordMemoryRecallCooldown(agentId, formatErrorMessage(err.originalError));
				api.logger.warn(`memory-lancedb: recall failed: ${String(err)}`);
				return;
			}
		}, { requiresToolAuthority: true });
		api.on("agent_end", async (event, ctx) => {
			const captureAllowed = ctx.toolNames?.includes("memory_store") === true;
			if (captureStopped || !ctx.agentId?.trim() || !event.success && captureAllowed || !event.messages?.length || isIncognitoSessionKey(ctx.sessionKey)) return;
			const agentId = normalizeAgentId(ctx.agentId);
			const rawCursorKey = ctx.sessionKey ?? ctx.sessionId;
			const cursorKey = rawCursorKey ? `${agentId}:${rawCursorKey}` : void 0;
			try {
				await enqueueKeyedTask({
					tails: autoCaptureTasks,
					key: cursorKey ?? agentId,
					task: async () => {
						const currentCfg = resolveCurrentHookConfig();
						if (captureStopped || !currentCfg.autoCapture) return;
						const session = (cursorKey ? autoCaptureSessions.get(cursorKey) : void 0) ?? {
							messages: [],
							completedTexts: /* @__PURE__ */ new Set()
						};
						const progress = prepareAutoCaptureMessages(event.messages, session.messages);
						session.messages = progress.filter((entry) => entry !== void 0);
						const { completedTexts } = session;
						if (cursorKey) autoCaptureSessions.set(cursorKey, session);
						if (!captureAllowed) {
							for (const entry of session.messages) entry.visited = true;
							return;
						}
						if (!resolveEnabledAgentId(agentId)) return;
						let stored = 0;
						let capturableSeen = 0;
						for (const [index, message] of event.messages.entries()) {
							const entry = progress[index];
							if (!entry || entry.visited) continue;
							for (const text of extractUserTextContent(message)) {
								const sanitized = sanitizeForMemoryCapture(text);
								if (!sanitized || !shouldCapture(sanitized, {
									customTriggers: currentCfg.customTriggers,
									maxChars: currentCfg.captureMaxChars
								})) continue;
								const textFingerprint = captureFingerprint(sanitized);
								if (!completedTexts.has(textFingerprint)) {
									if (++capturableSeen > MAX_AUTO_CAPTURE_TEXTS_PER_TURN) continue;
									if (captureStopped) return;
									const vector = await embeddings.embed(agentId, sanitized, currentCfg.embedding);
									if (captureStopped) return;
									const existing = await findCleanDuplicateMemory(db, agentId, vector);
									if (captureStopped) return;
									if (!existing) {
										await db.store(agentId, {
											text: sanitized,
											vector,
											importance: .7,
											category: detectCategory(sanitized)
										});
										stored++;
									}
								}
								completedTexts.add(textFingerprint);
								if (completedTexts.size > MAX_RECENT_AUTO_CAPTURE_TEXTS) completedTexts.delete(completedTexts.values().next().value);
							}
							entry.visited = true;
						}
						if (stored > 0) api.logger.info(`memory-lancedb: auto-captured ${stored} memories`);
					}
				});
			} catch (err) {
				api.logger.warn(`memory-lancedb: capture failed: ${String(err)}`);
			}
		});
		api.on("session_end", async (event, ctx) => {
			if (event.reason === "compaction") return;
			const agentId = ctx.agentId ? normalizeAgentId(ctx.agentId) : void 0;
			const rawCursorKey = ctx.sessionKey ?? event.sessionKey ?? ctx.sessionId ?? event.sessionId;
			const nextCursorKey = event.nextSessionKey ?? event.nextSessionId;
			await Promise.all([.../* @__PURE__ */ new Set([rawCursorKey, nextCursorKey])].map(async (key) => {
				if (!agentId || !key) return;
				const cursorKey = `${agentId}:${key}`;
				await enqueueKeyedTask({
					tails: autoCaptureTasks,
					key: cursorKey,
					task: async () => {
						autoCaptureSessions.delete(cursorKey);
					}
				});
			}));
		});
		api.registerService({
			id: "memory-lancedb",
			start: () => {
				db.start();
				embeddings.start();
				captureStopped = false;
				api.logger.info(`memory-lancedb: initialized (db: ${resolvedDbPath}, model: ${cfg.embedding.model})`);
			},
			stop: async () => {
				captureStopped = true;
				try {
					await Promise.all(autoCaptureTasks.values());
					await embeddings.close?.();
				} finally {
					autoCaptureSessions.clear();
					await db.close();
					memoryRecallCooldowns.clear();
					api.logger.info("memory-lancedb: stopped");
				}
			}
		});
	}
});
export { memory_lancedb_default as default };
