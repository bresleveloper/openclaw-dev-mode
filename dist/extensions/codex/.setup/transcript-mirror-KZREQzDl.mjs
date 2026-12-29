import { t as __exportAll } from "./rolldown-runtime-nwUcYXjP.mjs";
import { n as projectBoundedCodexThreadHistory } from "./transcript-history-projection-CoJz5qhJ.mjs";
import { a as buildCodexMirrorIdempotencyKey, c as readCodexMirrorSourceFingerprint, i as buildCodexMirrorDedupeIdentity, n as attachCodexMirrorAttestation, o as fingerprintCodexMirrorSourceMessage, r as attachCodexMirrorRunId, s as isMirroredAgentMessage, t as applyCodexTranscriptTaint } from "./transcript-mirror-attestation-qyQe7WW0.mjs";
import { t as readCodexAsyncQuestions } from "./async-questions-5n2L-3Do.mjs";
import { a as readUpstreamUserText, i as readMirrorIdentity, n as attachCodexMirrorIdentity, o as takeCodexAssistantItemIds, r as attachUpstreamUserText } from "./upstream-prompt-provenance-b79DwEVu.mjs";
import { asOptionalRecord, normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
import { collectErrorGraphCandidates } from "openclaw/plugin-sdk/error-runtime";
import { withCodexSessionTranscriptMirrorWrite } from "openclaw/plugin-sdk/codex-session-transcript-runtime";
import { createNativeSessionBindingScope, withContextHandoff } from "openclaw/plugin-sdk/agent-harness-session-runtime";
import { Buffer } from "node:buffer";
import { deliverAgentHarnessUserInputPrompt, embeddedAgentLog, formatErrorMessage as formatErrorMessage$1, projectAgentHarnessTranscriptMessageForDisplay, restorePreparedUserTurnOperationalMetaForRuntime, runAgentHarnessBeforeMessageWriteHook } from "openclaw/plugin-sdk/agent-harness-runtime";
import { composeSessionTranscriptWriteAssertion } from "openclaw/plugin-sdk/session-transcript-runtime";
// extensions/codex/src/app-server/user-prompt-message.ts
function buildFromPrepared(params, preparedUserMessage) {
	const senderId = normalizeOptionalString(params.senderId);
	const senderName = normalizeOptionalString(params.senderName);
	const senderUsername = normalizeOptionalString(params.senderUsername);
	const senderE164 = normalizeOptionalString(params.senderE164);
	const label = senderName ?? senderUsername ?? senderE164 ?? senderId;
	const senderLabel = label && senderId && !label.includes(senderId) ? `${label} (${senderId})` : label;
	const sourceChannel = normalizeOptionalString(params.inputProvenance?.sourceChannel ?? params.messageChannel ?? params.messageProvider);
	return {
		role: "user",
		timestamp: Date.now(),
		...params.inputProvenance ? { provenance: params.inputProvenance } : {},
		...sourceChannel ? { sourceChannel } : {},
		...senderId ? { senderId } : {},
		...senderName ? { senderName } : {},
		...senderUsername ? { senderUsername } : {},
		...senderE164 ? { senderE164 } : {},
		...senderLabel ? { senderLabel } : {},
		...preparedUserMessage ?? { content: params.transcriptPrompt ?? params.prompt }
	};
}
function buildCodexUserPromptMessage(params) {
	return buildFromPrepared(params, params.userTurnTranscriptRecorder?.message);
}
function promptSnapshot(params, turnId, upstreamUserText) {
	if (params.suppressNextUserMessagePersistence) return [];
	const message = attachCodexMirrorIdentity(buildCodexUserPromptMessage(params), `${turnId}:prompt`);
	return [upstreamUserText ? attachUpstreamUserText(message, upstreamUserText) : message];
}
async function buildResolvedCodexUserPromptMessage(params) {
	const recorder = params.userTurnTranscriptRecorder;
	return buildFromPrepared(params, recorder?.getPersistedMessage?.() ?? await recorder?.resolveMessage() ?? recorder?.message);
}
async function resolveFinalCodexMirrorMessages(params) {
	if (params.params.suppressNextUserMessagePersistence || !params.params.userTurnTranscriptRecorder) return params.messagesSnapshot;
	const previousPrompt = params.messagesSnapshot.find((message) => message.role === "user");
	const resolvedBase = attachCodexMirrorIdentity(await buildResolvedCodexUserPromptMessage(params.params), `${params.turnId}:prompt`);
	const upstreamUserText = readUpstreamUserText(previousPrompt);
	const resolvedPrompt = upstreamUserText ? attachUpstreamUserText(resolvedBase, upstreamUserText) : resolvedBase;
	const firstUserIndex = params.messagesSnapshot.findIndex((message) => message.role === "user");
	if (firstUserIndex === -1) return [resolvedPrompt, ...params.messagesSnapshot];
	const messages = params.messagesSnapshot.slice();
	messages[firstUserIndex] = resolvedPrompt;
	return messages;
}
function buildCodexAgentEndMessages(params, messagesSnapshot, turnId) {
	if (!params.suppressNextUserMessagePersistence || !params.userTurnTranscriptRecorder) return messagesSnapshot;
	const persisted = params.userTurnTranscriptRecorder.getPersistedMessage?.();
	if (!persisted) return messagesSnapshot;
	const promptMirrorIdentity = turnId ? `${turnId}:prompt` : void 0;
	if (messagesSnapshot.some((message) => {
		if (message.role !== "user") return false;
		const messageIdempotencyKey = asOptionalRecord(message)?.idempotencyKey;
		return typeof messageIdempotencyKey === "string" && persisted.idempotencyKey !== void 0 && messageIdempotencyKey === persisted.idempotencyKey || promptMirrorIdentity !== void 0 && readMirrorIdentity(message) === promptMirrorIdentity;
	})) return messagesSnapshot;
	return [projectAgentHarnessTranscriptMessageForDisplay({
		hidden: params.privateCompletion === true || params.trigger === "memory",
		inputProvenance: params.inputProvenance,
		message: persisted
	}), ...messagesSnapshot];
}
// extensions/codex/src/app-server/transcript-mirror-write.ts
function readMirroredAssistantText(message) {
	return message?.role === "assistant" ? message.content.flatMap((part) => part.type === "text" ? [part.text] : []).join("\n") || void 0 : void 0;
}
const MAX_MIRROR_BATCH_BYTES = 8388608;
const MAX_MIRROR_MESSAGE_BYTES = 33554432;
const MAX_MIRROR_READ_BYTES = 67108864;
const MAX_MIRROR_BATCH_MESSAGES = 32;
var CodexMirrorPayloadTooLargeError = class extends Error {};
function readMirrorCapacityFailure(error) {
	const candidates = collectErrorGraphCandidates(error, ({ cause, errors }) => Array.isArray(errors) ? [cause, ...errors] : [cause]);
	for (const cause of candidates) {
		const fields = asOptionalRecord(cause);
		if (cause instanceof CodexMirrorPayloadTooLargeError || fields?.code === "TRANSCRIPT_MIRROR_READ_TOO_LARGE" || fields?.code === "SQLITE_TOOBIG" || fields?.errcode === 18 || cause instanceof RangeError && cause.message === "Invalid string length") return "too-large";
		if (fields?.code === "ERR_WORKER_OUT_OF_MEMORY") return "worker-oom";
	}
}
async function mirror(params) {
	const owned = /* @__PURE__ */ new Set();
	const result = {
		assistantMirrorIdentitiesOwned: [],
		anchorsByMirrorIdentity: /* @__PURE__ */ new Map(),
		messagesPresent: [],
		userMessageReceipts: []
	};
	const state = params.checkpoint?.state ?? { tainted: false };
	const omittedMirrorIdentities = params.omittedMirrorIdentities ?? /* @__PURE__ */ new Set();
	let omitted = 0;
	const advanceOmission = (message) => {
		applyCodexTranscriptTaint(message, state);
		state.retryingSingleton = false;
		params.checkpoint?.advance(1);
	};
	const skip = (message) => {
		const identity = readMirrorIdentity(message);
		if (identity) omittedMirrorIdentities.add(identity);
		omitted++;
		advanceOmission(message);
	};
	const write = async (batch) => {
		const [first] = batch;
		if (!first) return;
		const limit = state.maxBatchMessages ?? MAX_MIRROR_BATCH_MESSAGES;
		if (batch.length > limit) {
			await write(batch.slice(0, limit));
			await write(batch.slice(limit));
			return;
		}
		const nextTaint = { tainted: state.tainted };
		let committed;
		try {
			committed = await mirrorBatch(params, batch, nextTaint);
		} catch (error) {
			const failure = readMirrorCapacityFailure(error);
			if (!failure) throw error;
			if (batch.length === 1) {
				if (failure === "worker-oom" && !state.retryingSingleton) {
					state.retryingSingleton = true;
					state.maxBatchMessages = 1;
					await write(batch);
					return;
				}
				skip(first);
				return;
			}
			state.maxBatchMessages = Math.floor(batch.length / 2);
			await write(batch);
			return;
		}
		state.tainted = nextTaint.tainted;
		state.retryingSingleton = false;
		if (params.checkpoint) params.checkpoint.advance(batch.length);
		else {
			for (const identity of committed.assistantMirrorIdentitiesOwned) owned.add(identity);
			for (const [identity, anchor] of committed.anchorsByMirrorIdentity) result.anchorsByMirrorIdentity.set(identity, anchor);
			result.messagesPresent.push(...committed.messagesPresent);
			if (committed.unreadableMirrorIdentities) {
				result.unreadableMirrorIdentities ??= /* @__PURE__ */ new Set();
				for (const identity of committed.unreadableMirrorIdentities) result.unreadableMirrorIdentities.add(identity);
			}
			result.userMessageReceipts.push(...committed.userMessageReceipts);
		}
	};
	let batch = [];
	let batchBytes = 0;
	const flush = async () => {
		await write(batch);
		batch = [];
		batchBytes = 0;
	};
	try {
		for (const message of params.messages) {
			if (!isMirroredAgentMessage(message)) continue;
			const identity = readMirrorIdentity(message);
			if (identity && omittedMirrorIdentities.has(identity)) {
				await flush();
				advanceOmission(message);
				continue;
			}
			let bytes;
			try {
				bytes = Buffer.byteLength(JSON.stringify(message), "utf8");
			} catch (error) {
				if (readMirrorCapacityFailure(error) !== "too-large") throw error;
				bytes = Infinity;
			}
			if (batch.length >= (state.maxBatchMessages ?? MAX_MIRROR_BATCH_MESSAGES) || batchBytes + bytes > MAX_MIRROR_BATCH_BYTES) await flush();
			batch.push(message);
			batchBytes += bytes;
		}
		await write(batch);
	} finally {
		if (omitted > 0) embeddedAgentLog.warn("omitted oversized codex app-server transcript messages", {
			runId: params.runId,
			sessionId: params.sessionId,
			omitted
		});
	}
	result.assistantMirrorIdentitiesOwned = [...owned];
	if (omittedMirrorIdentities.size > 0) result.omittedMirrorIdentities = omittedMirrorIdentities;
	return result;
}
async function mirrorBatch(params, messages, taint) {
	const candidates = messages.map((source) => {
		const message = { ...source };
		const assistantItemIds = takeCodexAssistantItemIds(message);
		const dedupeIdentity = buildCodexMirrorDedupeIdentity(message);
		const sourceFingerprint = fingerprintCodexMirrorSourceMessage(message);
		return {
			dedupeIdentity,
			idempotencyKey: (message.role === "user" ? normalizeOptionalString("idempotencyKey" in message ? message.idempotencyKey : void 0) : void 0) ?? (params.idempotencyScope ? buildCodexMirrorIdempotencyKey(params.idempotencyScope, dedupeIdentity) : void 0),
			message,
			sourceFingerprint,
			assistantItemIds
		};
	});
	const candidateIdempotencyKeys = candidates.flatMap(({ idempotencyKey }) => idempotencyKey ? [idempotencyKey] : []);
	const transcriptTarget = resolveCodexMirrorTranscriptTarget(params);
	const publishCommitted = async (publish, update) => {
		try {
			const terminalOwner = params.terminalAssistantOwner;
			const terminalRunId = update.message.role === "assistant" && terminalOwner && readMirrorIdentity(update.message) === terminalOwner.mirrorIdentity ? terminalOwner.runId : void 0;
			await publish({
				...update,
				...params.agentId ? { agentId: params.agentId } : {},
				...terminalRunId ? { runId: terminalRunId } : {},
				sessionKey: transcriptTarget.sessionKey
			});
		} catch (error) {
			embeddedAgentLog.warn("failed to publish codex app-server transcript update", { error: formatErrorMessage$1(error) });
		}
	};
	const assertWritable = composeSessionTranscriptWriteAssertion([params.assertCurrent, params.assertWriteCurrent]);
	assertWritable();
	const result = await withCodexSessionTranscriptMirrorWrite({
		...transcriptTarget,
		config: params.config,
		...params.assertCurrent || params.assertWriteCurrent ? { assertCurrent: assertWritable } : {}
	}, async (transcript) => {
		assertWritable();
		const nextAssistantMirrorIdentitiesOwned = /* @__PURE__ */ new Set();
		const recordAssistantOwnership = (identity) => {
			nextAssistantMirrorIdentitiesOwned.add(identity);
			params.onAssistantMessageOwned?.(identity);
		};
		const nextAnchorsByMirrorIdentity = /* @__PURE__ */ new Map();
		const nextMessagesPresent = [];
		const unreadableMirrorIdentities = /* @__PURE__ */ new Set();
		const nextUserMessageReceipts = [];
		const mirrorFacts = await transcript.readMessageFacts({
			idempotencyKeys: candidateIdempotencyKeys,
			maxMessageBytes: MAX_MIRROR_READ_BYTES
		});
		assertWritable();
		for (const { dedupeIdentity, idempotencyKey, message, sourceFingerprint, assistantItemIds } of candidates) {
			const sourceMessage = applyCodexTranscriptTaint(message, taint);
			const mirrorIdentity = readMirrorIdentity(message);
			const ownsRun = Boolean(params.runId && (!params.runMirrorIdentityPrefix || mirrorIdentity?.startsWith(params.runMirrorIdentityPrefix)));
			const terminalOwner = params.terminalAssistantOwner;
			const ownsTerminal = Boolean(ownsRun && terminalOwner && mirrorIdentity === terminalOwner.mirrorIdentity);
			const withRunOwnership = (candidate) => ownsRun && params.runId ? attachCodexMirrorRunId(candidate, params.runId, ownsTerminal, terminalOwner?.settlementWarning) : candidate;
			const withAttestation = (candidate) => ({
				...attachCodexMirrorAttestation(candidate, sourceFingerprint),
				...idempotencyKey ? { idempotencyKey } : {}
			});
			const transcriptMessage = withAttestation(withRunOwnership(sourceMessage));
			if (idempotencyKey && mirrorFacts.existingIdempotencyKeys.has(idempotencyKey)) {
				const persistedMessage = mirrorFacts.messagesByIdempotencyKey.get(idempotencyKey);
				const persistedAnchor = mirrorFacts.anchorsByIdempotencyKey.get(idempotencyKey);
				if (persistedMessage === void 0) unreadableMirrorIdentities.add(dedupeIdentity);
				if (persistedMessage && isMirroredAgentMessage(persistedMessage)) {
					nextMessagesPresent.push(persistedMessage);
					if (assistantItemIds && persistedAnchor && readCodexMirrorSourceFingerprint(persistedMessage) === sourceFingerprint) await publishCommitted(transcript.publishCommittedUpdate, {
						messageId: persistedAnchor.entryId,
						anchor: persistedAnchor,
						message: persistedMessage,
						assistantItemIds
					});
					if (persistedMessage.role === "user" && persistedAnchor) nextUserMessageReceipts.push({
						anchor: persistedAnchor,
						appended: false,
						message: persistedMessage
					});
				}
				if (persistedAnchor) nextAnchorsByMirrorIdentity.set(dedupeIdentity, persistedAnchor);
				if (message.role === "assistant") recordAssistantOwnership(dedupeIdentity);
				continue;
			}
			assertWritable();
			const preparedUserMessage = transcriptMessage.role === "user" ? {
				...transcriptMessage,
				__openclaw: { ...Reflect.get(transcriptMessage, "__openclaw") }
			} : void 0;
			if (preparedUserMessage?.["__openclaw"].humanMentions !== void 0) {
				preparedUserMessage.content = structuredClone(preparedUserMessage.content);
				preparedUserMessage["__openclaw"].humanMentions = structuredClone(preparedUserMessage["__openclaw"].humanMentions);
			}
			const asyncSourceText = message.role === "assistant" && message.openclawAsyncDelivery ? readMirroredAssistantText(message) : void 0;
			const nextMessage = runAgentHarnessBeforeMessageWriteHook({
				message: transcriptMessage,
				agentId: params.agentId,
				sessionKey: params.sessionKey,
				skipBeforeMessageWriteHooks: params.skipBeforeMessageWriteHooks,
				prepareAssistantTranscriptMessage: ownsTerminal ? params.prepareAssistantTranscriptMessage : void 0
			});
			if (!nextMessage) {
				if (message.role === "assistant") recordAssistantOwnership(dedupeIdentity);
				continue;
			}
			let messageToAppend = withAttestation(restorePreparedUserTurnOperationalMetaForRuntime({
				runtimeMessage: nextMessage,
				preparedMessage: preparedUserMessage
			}));
			if (mirrorIdentity) messageToAppend = attachCodexMirrorIdentity(messageToAppend, mirrorIdentity);
			messageToAppend = withRunOwnership(messageToAppend);
			if (message.role === "assistant" && message.openclawAsyncDelivery) {
				const questions = isMirroredAgentMessage(messageToAppend) && readMirroredAssistantText(messageToAppend) === asyncSourceText ? readCodexAsyncQuestions(messageToAppend.openclawAsyncDelivery?.questions) : void 0;
				messageToAppend = Object.assign(messageToAppend, { openclawAsyncDelivery: {
					itemId: message.openclawAsyncDelivery.itemId,
					...questions ? { questions } : {}
				} });
			}
			messageToAppend = applyCodexTranscriptTaint(messageToAppend, taint);
			messageToAppend = projectAgentHarnessTranscriptMessageForDisplay({
				hidden: message.display === false,
				privateCompletion: Reflect.get(message, "excludeFromContext") === true,
				message: messageToAppend
			});
			if (Buffer.byteLength(JSON.stringify(messageToAppend), "utf8") > MAX_MIRROR_MESSAGE_BYTES) throw new CodexMirrorPayloadTooLargeError();
			assertWritable();
			const { lifecycleRevision, messageSeq, result: appended } = await transcript.appendMessageWithMessageSequence({
				message: messageToAppend,
				idempotencyLookup: "scan",
				cwd: params.cwd
			});
			if (appended && message.role === "assistant") recordAssistantOwnership(dedupeIdentity);
			if (!appended) {
				params.assertCurrent?.();
				continue;
			}
			const { messageId, message: appendedMessage } = appended;
			if (isMirroredAgentMessage(appendedMessage)) {
				nextMessagesPresent.push(appendedMessage);
				if (idempotencyKey) mirrorFacts.messagesByIdempotencyKey.set(idempotencyKey, appendedMessage);
			}
			if (appended.anchor) nextAnchorsByMirrorIdentity.set(dedupeIdentity, appended.anchor);
			if (appendedMessage.role === "user" && appended.anchor) nextUserMessageReceipts.push({
				anchor: appended.anchor,
				appended: appended.appended,
				message: appendedMessage
			});
			const committedItemIds = isMirroredAgentMessage(appendedMessage) && readCodexMirrorSourceFingerprint(appendedMessage) === sourceFingerprint ? assistantItemIds : void 0;
			if (appended.appended || committedItemIds) await publishCommitted(transcript.publishCommittedUpdate, {
				lifecycleRevision,
				messageId,
				message: appendedMessage,
				...appended.anchor ? { anchor: appended.anchor } : messageSeq !== void 0 ? { messageSeq } : {},
				...committedItemIds ? { assistantItemIds: committedItemIds } : {}
			});
			params.assertCurrent?.();
			if (idempotencyKey) {
				mirrorFacts.existingIdempotencyKeys.add(idempotencyKey);
				if (appended.anchor) mirrorFacts.anchorsByIdempotencyKey.set(idempotencyKey, appended.anchor);
			}
		}
		return {
			assistantMirrorIdentitiesOwned: [...nextAssistantMirrorIdentitiesOwned],
			anchorsByMirrorIdentity: nextAnchorsByMirrorIdentity,
			messagesPresent: nextMessagesPresent,
			...unreadableMirrorIdentities.size > 0 ? { unreadableMirrorIdentities } : {},
			userMessageReceipts: nextUserMessageReceipts
		};
	});
	params.assertCurrent?.();
	return result;
}
function resolveCodexMirrorTranscriptTarget(params) {
	const sessionKey = params.sessionKey?.trim();
	const storePath = params.storePath?.trim();
	if (!sessionKey || !storePath) throw new Error("Codex transcript mirror requires a runtime session identity");
	return {
		...params.agentId ? { agentId: params.agentId } : {},
		sessionId: params.sessionId,
		sessionKey,
		storePath
	};
}
// extensions/codex/src/app-server/transcript-mirror.ts
var transcript_mirror_exports = /* @__PURE__ */ __exportAll({
	codexTranscriptMirrorRuntime: () => codexTranscriptMirrorRuntime,
	createCodexAppServerUserMessagePersistenceNotifier: () => createCodexAppServerUserMessagePersistenceNotifier,
	importCodexThreadHistoryToTranscript: () => importCodexThreadHistoryToTranscript,
	mirrorPromptAtTurnStartBestEffort: () => mirrorPromptAtTurnStartBestEffort
});
async function importCodexThreadHistoryToTranscript(params) {
	const { transcriptMessages } = projectBoundedCodexThreadHistory({
		thread: params.thread,
		throughTurnId: params.throughTurnId,
		importedAt: Date.now(),
		...params.modelProvider ? { modelProvider: params.modelProvider } : {}
	});
	if (transcriptMessages.length > 0) await mirror({
		assertCurrent: params.assertCurrent,
		storePath: params.storePath,
		sessionId: params.sessionId,
		sessionKey: params.sessionKey,
		...params.agentId ? { agentId: params.agentId } : {},
		...params.cwd ? { cwd: params.cwd } : {},
		...params.config ? { config: params.config } : {},
		messages: transcriptMessages,
		idempotencyScope: `codex-app-server:${params.thread.id}:history`
	});
}
async function mirrorBestEffort(params) {
	if (!params.params.sessionTarget) return {
		assistantTranscriptOwned: false,
		mirroredMessages: []
	};
	try {
		const normalized = await resolveFinalCodexMirrorMessages({
			params: params.params,
			messagesSnapshot: params.result.messagesSnapshot,
			turnId: params.turnId
		});
		const assistantMirrorIdentity = `${params.turnId}:assistant`;
		const messages = params.part ? normalized.filter((message) => readMirrorIdentity(message) === assistantMirrorIdentity === (params.part === "terminal")) : normalized;
		const recorder = params.params.userTurnTranscriptRecorder;
		const { contextHandoff } = params;
		const prepare = params.params.prepareAssistantTranscriptMessage;
		const admittedPromptIdentity = recorder?.getAdmissionReceipt() ? `${params.turnId}:prompt` : void 0;
		const admittedPrompt = admittedPromptIdentity ? recorder?.getPersistedMessage?.() : void 0;
		params.assertWriteCurrent?.();
		const mirrorResult = await mirror({
			assertWriteCurrent: params.assertWriteCurrent,
			agentId: params.agentId,
			sessionKey: params.sessionKey,
			sessionId: params.params.sessionId,
			storePath: params.params.sessionTarget?.storePath,
			cwd: params.cwd,
			messages: admittedPromptIdentity ? messages.filter((message) => readMirrorIdentity(message) !== admittedPromptIdentity) : messages,
			idempotencyScope: `codex-app-server:${params.threadId}`,
			runId: params.params.runId,
			runMirrorIdentityPrefix: `${params.turnId}:`,
			omittedMirrorIdentities: params.omittedMirrorIdentities,
			terminalAssistantOwner: params.params.deferTerminalLifecycle && params.result.terminal.kind === "failed" ? void 0 : {
				mirrorIdentity: `${params.turnId}:assistant`,
				runId: params.params.runId,
				settlementWarning: params.settlementWarning
			},
			prepareAssistantTranscriptMessage: contextHandoff ? (message, sourceText) => withContextHandoff(prepare ? prepare(message, sourceText) : message, contextHandoff) : prepare,
			config: params.params.config
		});
		for (const receipt of mirrorResult.userMessageReceipts) try {
			params.notifyUserMessagePersisted(receipt);
		} catch (error) {
			embeddedAgentLog.warn("failed to notify codex app-server user-message persistence", { error: formatErrorMessage$1(error) });
		}
		const expectedFingerprints = new Map(messages.flatMap((message) => {
			if (!isMirroredAgentMessage(message)) return [];
			const identity = readMirrorIdentity(message);
			return identity && !mirrorResult.omittedMirrorIdentities?.has(identity) ? [[identity, fingerprintCodexMirrorSourceMessage(message)]] : [];
		}));
		const mirroredMessages = [...admittedPrompt ? [admittedPrompt] : [], ...mirrorResult.messagesPresent].filter((message) => {
			const identity = readMirrorIdentity(message);
			const expectedFingerprint = identity ? expectedFingerprints.get(identity) : void 0;
			return expectedFingerprint !== void 0 && readCodexMirrorSourceFingerprint(message) === expectedFingerprint;
		});
		const assistantTranscriptMessage = mirroredMessages.find((message) => readMirrorIdentity(message) === assistantMirrorIdentity);
		const assistantTranscriptOwned = Boolean(assistantTranscriptMessage && mirrorResult.assistantMirrorIdentitiesOwned.includes(assistantMirrorIdentity));
		const assistantTranscriptIdempotencyKey = normalizeOptionalString(assistantTranscriptMessage?.idempotencyKey);
		const terminalMessage = mirroredMessages.at(-1);
		const terminalMirrorIdentity = terminalMessage ? readMirrorIdentity(terminalMessage) : void 0;
		const terminalAnchor = (terminalMirrorIdentity ? mirrorResult.anchorsByMirrorIdentity.get(terminalMirrorIdentity) : void 0) ?? (params.part === "terminal" ? void 0 : recorder?.getAdmissionReceipt());
		return {
			assistantTranscriptOwned,
			...assistantTranscriptIdempotencyKey ? { assistantTranscriptIdempotencyKey } : {},
			...terminalAnchor ? { terminalAnchor } : {},
			mirroredMessages
		};
	} catch (error) {
		embeddedAgentLog.warn("failed to mirror codex app-server transcript", {
			error: formatErrorMessage$1(error),
			runId: params.params.runId,
			sessionId: params.params.sessionId
		});
		return {
			assistantTranscriptOwned: false,
			mirroredMessages: []
		};
	}
}
function createCodexAppServerUserMessagePersistenceNotifier(runParams) {
	let notified = false;
	return (receipt) => {
		if (notified) return;
		notified = true;
		runParams.userTurnTranscriptRecorder?.markRuntimePersisted(receipt.message, receipt.anchor, receipt);
		runParams.userTurnTranscriptRecorder?.markSentToProvider?.();
		try {
			runParams.onUserMessagePersisted?.(receipt.message);
		} catch (error) {
			embeddedAgentLog.warn("codex app-server user persistence notification failed", { error: formatErrorMessage$1(error) });
		}
	};
}
async function mirrorPromptAtTurnStartBestEffort(params) {
	if (params.params.suppressNextUserMessagePersistence || !params.params.sessionTarget) return;
	try {
		const mirrorPromise = (async () => {
			const userPromptMessage = projectAgentHarnessTranscriptMessageForDisplay({
				hidden: params.params.privateCompletion === true || params.params.trigger === "memory",
				inputProvenance: params.params.inputProvenance,
				message: attachUpstreamUserText(attachCodexMirrorIdentity(await buildResolvedCodexUserPromptMessage(params.params), `${params.turnId}:prompt`), params.upstreamUserText)
			});
			const recorder = params.params.userTurnTranscriptRecorder;
			const annotate = params.params.hostCapabilities.annotateCurrentUserTurn;
			if (annotate) {
				const entryId = recorder?.getAdmissionReceipt()?.entryId;
				try {
					await annotate({
						mirrorIdentity: `${params.turnId}:prompt`,
						upstreamUserText: params.upstreamUserText,
						mirrorOrigin: "codex-app-server",
						mirrorSourceFingerprint: fingerprintCodexMirrorSourceMessage(userPromptMessage)
					});
				} catch (error) {
					if (!entryId || recorder !== params.params.userTurnTranscriptRecorder || recorder?.isBlocked() || recorder?.getAdmissionReceipt()?.entryId !== entryId) throw error;
					embeddedAgentLog.warn("failed to annotate codex app-server prompt at turn start", {
						error: formatErrorMessage$1(error),
						runId: params.params.runId,
						sessionId: params.params.sessionId
					});
				}
			}
			const admission = recorder?.getAdmissionReceipt();
			if (admission) {
				const message = recorder?.getPersistedMessage?.();
				if (message) {
					params.params.hostCapabilities.assertActive();
					params.notifyUserMessagePersisted({
						anchor: admission,
						appended: false,
						message
					});
				}
				return;
			}
			const mirrorResult = await mirror({
				assertCurrent: createNativeSessionBindingScope(params.params.hostCapabilities.assertActive).assertLegacyCurrent,
				agentId: params.agentId,
				sessionKey: params.sessionKey,
				sessionId: params.params.sessionId,
				storePath: params.params.sessionTarget?.storePath,
				cwd: params.cwd,
				messages: [userPromptMessage],
				idempotencyScope: `codex-app-server:${params.threadId}`,
				runId: params.params.runId,
				runMirrorIdentityPrefix: `${params.turnId}:`,
				config: params.params.config
			});
			for (const receipt of mirrorResult.userMessageReceipts) params.notifyUserMessagePersisted(receipt);
		})();
		params.params.userTurnTranscriptRecorder?.markRuntimePersistencePending(mirrorPromise);
		await mirrorPromise;
		const recorder = params.params.userTurnTranscriptRecorder;
		if (recorder?.getPersistedMessage?.()?.["__openclaw"]?.chatSendRuntime?.recordingRevision) await recorder.waitForRuntimePersistence();
	} catch (error) {
		embeddedAgentLog.warn("failed to mirror codex app-server prompt at turn start", {
			error: formatErrorMessage$1(error),
			runId: params.params.runId,
			sessionId: params.params.sessionId
		});
	}
}
async function deliverAsyncMessageBestEffort(params) {
	const mirrorIdentity = `${params.turnId}:async:${params.itemId}`;
	const deliveryIntentId = `block-reply:v1:codex-app-server:${[
		params.threadId,
		params.turnId,
		params.itemId
	].map(encodeURIComponent).join(":")}`;
	const target = params.params.sessionTarget;
	let text;
	let unreadable = false;
	let omitted = params.omittedMirrorIdentities?.has(mirrorIdentity) === true;
	if (target && !omitted) {
		let result;
		try {
			result = await mirror({
				agentId: target.agentId ?? params.params.agentId,
				sessionId: target.sessionId ?? params.params.sessionId,
				sessionKey: target.sessionKey ?? params.params.sessionKey,
				storePath: target.storePath,
				cwd: params.cwd,
				config: params.params.config,
				messages: [attachCodexMirrorIdentity(params.message, mirrorIdentity)],
				idempotencyScope: `codex-app-server:${params.threadId}`,
				runId: params.params.runId,
				runMirrorIdentityPrefix: `${params.turnId}:`,
				omittedMirrorIdentities: params.omittedMirrorIdentities
			});
		} catch (error) {
			embeddedAgentLog.warn("failed to persist codex async agent message", {
				error: formatErrorMessage$1(error),
				itemId: params.itemId,
				runId: params.params.runId,
				threadId: params.threadId,
				turnId: params.turnId
			});
			return "retry";
		}
		omitted = result.omittedMirrorIdentities?.has(mirrorIdentity) === true;
		unreadable = result.unreadableMirrorIdentities?.has(mirrorIdentity) === true;
		if (!omitted && !result.assistantMirrorIdentitiesOwned.includes(mirrorIdentity)) return "retry";
		text = readMirroredAssistantText(result.messagesPresent.find((message) => readMirrorIdentity(message) === mirrorIdentity));
	} else if (!omitted) {
		if (!params.params.onBlockReply) return "retry";
		text = params.text;
	}
	const replyText = omitted ? "OpenClaw couldn’t deliver a Codex update after a problem saving it to chat history." : unreadable ? "OpenClaw couldn’t load a saved Codex update to send it here." : text;
	const onBlockReply = params.params.onBlockReply;
	if (onBlockReply && replyText !== void 0) try {
		await deliverAgentHarnessUserInputPrompt({ onBlockReply: (payload) => onBlockReply(payload, { deliveryIntentId }) }, [], { intro: replyText });
	} catch (error) {
		const warning = target ? "failed to deliver persisted codex async agent message" : "failed to deliver codex async agent message";
		embeddedAgentLog.warn(omitted || unreadable ? "failed to deliver codex async storage notice" : warning, {
			error: formatErrorMessage$1(error),
			itemId: params.itemId,
			runId: params.params.runId,
			threadId: params.threadId,
			turnId: params.turnId
		});
		return "retry";
	}
	return "settled";
}
const codexTranscriptMirrorRuntime = {
	deliverAsyncMessageBestEffort,
	mirror,
	mirrorBestEffort
};
export { transcript_mirror_exports as a, buildResolvedCodexUserPromptMessage as c, mirrorPromptAtTurnStartBestEffort as i, promptSnapshot as l, createCodexAppServerUserMessagePersistenceNotifier as n, buildCodexAgentEndMessages as o, importCodexThreadHistoryToTranscript as r, buildCodexUserPromptMessage as s, codexTranscriptMirrorRuntime as t };
