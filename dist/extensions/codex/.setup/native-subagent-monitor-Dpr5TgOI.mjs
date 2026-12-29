import { t as __exportAll } from "./rolldown-runtime-nwUcYXjP.mjs";
import { d as terminateCodexBackgroundTerminals, s as interruptCodexTurnAndWaitBestEffort, t as CODEX_APP_SERVER_INTERRUPT_TIMEOUT_MS } from "./attempt-client-cleanup-Cp2L168t.mjs";
import { C as assertHistoryOwnerMatchesRegistration, S as readThreadSpawnSource, _ as findCodexNativeSuccessorTurn, b as readNativeSubagentThreadIds, g as codexNativeSubagentRunId, l as sameRunId, n as hasGenericRunId, r as matchesNativeAssignmentLifecycle, t as hasCanonicalRunId, v as normalizeIdentifier, x as readThreadParentThreadId, y as readCodexNativeSubagentRunId } from "./native-subagent-pending-assignments-JTO7vyVf.mjs";
import { r as isJsonObject } from "./protocol-CfYg6oj5.mjs";
import { t as CodexThreadHistory } from "./thread-history-C2VKjCpF.mjs";
import { n as defineCodexBuildState } from "./build-state-CqQpNSiP.mjs";
import { G as hasCodexAppServerLiveThread, V as claimCodexAppServerLiveThread, X as isCodexAppServerLiveThreadProtected, nt as retainCodexAppServerLiveThread } from "./shared-client-CNHnt82H.mjs";
import { r as getCodexNativeProcessClient } from "./native-process-authority-CH9lf3Cs.mjs";
import { a as readHookOutputEntries, o as readItem, s as readNullableString } from "./event-projector-values-CoYbXNSS.mjs";
import { _ as readCodexAppServerWarningMessage } from "./client-DUX-12q9.mjs";
import { a as isMutatingNativeToolItem, c as isSideEffectingNativeToolItem, d as itemStatus, f as itemTitle, g as unknownItemStatus, l as itemKind, n as auditNativeToolTerminalStatus, o as isNonSuccessItemStatus, p as matchesCodexSnapshotTurn, s as isProjectedNativeToolItem, u as itemName } from "./event-projector-items-BCAkXl87.mjs";
import { _ as collectDynamicToolContentText, a as itemToolArgs, c as itemTranscriptResultText, d as shouldSuppressChannelProgressForItem, g as TOOL_PROGRESS_ECHO_SIGNATURE_CAP, i as itemOutputText, l as projectCodexToolActivity, m as resolveCodexToolProgressDetailMode, n as isNativePostToolUseRelayItem, o as itemToolError, p as isCodexCommandBearingToolCall, r as itemMeta, s as itemToolResult, t as isCommandBearingToolItem, u as readInterceptedNativePatchInput, v as readCodexResponseOutput, y as toolOutputRawEchoSignature } from "./event-projector-tool-items-DT2hthGZ.mjs";
import { t as codexApprovalTimeoutText } from "./plugin-approval-roundtrip-DVTeOCdh.mjs";
import { t as resolveCodexLocalRuntimeAttribution } from "./local-runtime-attribution-yAS2KyDP.mjs";
import { t as readCodexMirroredSessionHistoryMessages } from "./session-history-CvMi7SDE.mjs";
import { n as attachCodexMirrorIdentity } from "./upstream-prompt-provenance-b79DwEVu.mjs";
import { n as captureCodexTurnReceipt } from "./turn-router-E2zH0v4H.mjs";
import { asFiniteNumber, asNonArrayRecord, normalizeOptionalString, readStringField } from "openclaw/plugin-sdk/string-coerce-runtime";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { toErrorObject } from "openclaw/plugin-sdk/error-runtime";
import { isDeepStrictEqual } from "node:util";
import { asDateTimestampMs } from "openclaw/plugin-sdk/number-runtime";
import { truncateUtf16Safe as truncateUtf16Safe$1 } from "openclaw/plugin-sdk/text-utility-runtime";
import { createDeferred } from "openclaw/plugin-sdk/concurrency-runtime";
import { racePromiseWithAbortSignal } from "openclaw/plugin-sdk/time-runtime";
import { createDeferred as createDeferred$1 } from "openclaw/plugin-sdk/extension-shared";
import { KeyedAsyncQueue } from "openclaw/plugin-sdk/keyed-async-queue";
import { TOOL_PROGRESS_OUTPUT_MAX_CHARS, embeddedAgentLog, emitAgentEvent, emitAgentEventWithAssistantSourceIfCurrent, formatErrorMessage as formatErrorMessage$1, formatSubagentProgressReference, inferToolMetaFromArgs, projectAgentActivityItem, runAgentHarnessAfterToolCallHook } from "openclaw/plugin-sdk/agent-harness-runtime";
import { readAsyncStartedTaskIds, withToolResultContentSource } from "openclaw/plugin-sdk/agent-harness-tool-runtime";
import { MAX_TOOL_OUTPUT_DELTA_MESSAGES_PER_ITEM, NativeToolOutputAccumulator, TOOL_TRANSCRIPT_OUTPUT_MAX_CHARS, createAgentHarnessToolCallMessage, createAgentHarnessToolResultMessage, formatNativeToolOutput, formatNativeToolSummary, truncateNativeToolTranscriptText } from "openclaw/plugin-sdk/agent-harness-attempt-runtime";
import { captureAgentHarnessCompletionCustody, createAgentHarnessCompletionEventSink, deliverAgentHarnessCompletion, registerAgentHarnessCompletion } from "openclaw/plugin-sdk/agent-harness-completion";
import { parse } from "acorn";
// extensions/codex/src/app-server/native-subagent-model-lookup.ts
function waitForNativeModelSourceChange(state, signal) {
	signal?.throwIfAborted();
	const changed = createDeferred();
	(state.modelSourceWaiters ??= /* @__PURE__ */ new Set()).add(changed.resolve);
	return racePromiseWithAbortSignal(changed.promise, signal, (aborted) => toErrorObject(aborted.reason, "Codex model source capture was aborted")).finally(() => {
		state.modelSourceWaiters?.delete(changed.resolve);
	});
}
function matchingNativeModelCause(owner, request) {
	return Boolean(owner.turnId && (owner.turnId === request.parentTurnId || owner.turnId === request.rootTurnId));
}
function matchingNativeModelAdmissions(request, admissions, parentThreadId) {
	return [...admissions.values()].flat().filter((entry) => entry.kind === "interaction" && (parentThreadId === void 0 || entry.parentThreadId === parentThreadId) && entry.childThreadId === request.threadId && (entry.modelSourceRequiresInference || !(entry.modelSourceTurnId ?? entry.nativeTurnId) || (entry.modelSourceTurnId ?? entry.nativeTurnId) === request.turnId) && entry.modelSource !== void 0 && matchingNativeModelCause(entry.modelSource.owner, request));
}
function findUnqualifiedNativeModelParent(request, parents, admissions) {
	const candidates = /* @__PURE__ */ new Set([...matchingNativeModelAdmissions(request, admissions).flatMap((entry) => {
		const state = parents.get(entry.parentThreadId);
		return state && entry.modelSource?.owner.unqualifiedModelExecution ? [state] : [];
	}), ...[...parents.values()].filter((state) => [...state.owners.values()].some((owner) => owner.unqualifiedModelExecution && !owner.modelExecutionCancelled && !owner.modelExecutionSettled && matchingNativeModelCause(owner, request)))]);
	return candidates.size === 1 ? candidates.values().next().value : void 0;
}
function currentNativeModelExecution(threadId, parents, knownChildren, children) {
	const state = parents.get(threadId);
	if (state) {
		if ([...state.owners.values()].some((owner) => !owner.turnId)) throw new Error("Codex active input requires the receiver turn to be bound");
		const owners = [...state.owners.values()].filter((owner) => owner.turnId && !owner.modelExecutionSettled);
		if (owners.length > 1) throw new Error("Codex active input requires an unambiguous receiver turn");
		return owners[0];
	}
	const known = knownChildren.get(threadId);
	const child = known ? children.get(known.assignment.runId) : void 0;
	const owners = /* @__PURE__ */ new Set();
	if (child && !child.terminal && !child.settledWithoutCompletion && child.modelExecution) owners.add(child.modelExecution.executionOwner);
	for (const pending of known?.pendingTurns ?? []) if (pending.modelSource && (!pending.state || pending.state === "active")) owners.add(pending.modelSource.executionOwner);
	if (owners.size > 1) throw new Error("Codex active input requires an unambiguous receiver turn");
	return owners.values().next().value;
}
function resolveNativeModelThreadId(turnId, parents, knownChildren, children, isCurrent) {
	const candidates = /* @__PURE__ */ new Map();
	const add = (threadId, owner) => {
		if (owner?.turnId === turnId && !owner.modelExecutionSettled && !owner.modelExecutionCancelled) candidates.set(owner, threadId);
	};
	for (const state of parents.values()) if (isCurrent(state)) for (const owner of state.owners.values()) add(state.parentThreadId, owner);
	for (const [threadId, known] of knownChildren) {
		if (!isCurrent(known.parent)) continue;
		const child = children.get(known.assignment.runId);
		if (child && !child.terminal && !child.settledWithoutCompletion && (!child.nativeTurnState || child.nativeTurnState === "active")) add(threadId, child.modelExecution?.executionOwner);
		for (const pending of known.pendingTurns) if (!pending.state || pending.state === "active") add(threadId, pending.modelSource?.executionOwner);
	}
	if (candidates.size !== 1) return;
	const candidate = candidates.entries().next().value;
	let capture;
	try {
		capture = candidate?.[0].modelSource?.capture();
		if (!capture) return;
		return candidate?.[1];
	} catch {
		return;
	} finally {
		capture?.release();
	}
}
function resolveNativeModelParentOwner(state, turnIdInput, nativeParentThreadId, children, knownChildren) {
	const turnId = turnIdInput?.trim();
	if (!turnId) return;
	if (nativeParentThreadId !== state.parentThreadId) {
		const assignment = knownChildren.get(nativeParentThreadId)?.assignment;
		const child = assignment ? children.get(assignment.runId) : void 0;
		return child?.nativeTurnId === turnId && !child.terminal ? child.modelExecution?.executionOwner : void 0;
	}
	const owners = [...state.owners.values()].filter((owner) => owner.turnId === turnId);
	if (!owners.length) {
		for (const child of children.values()) if (child.parentThreadId === state.parentThreadId && child.nativeTurnId === turnId && !child.terminal && child.modelExecution) owners.push(child.modelExecution.executionOwner);
	}
	return owners.length === 1 ? owners[0] : void 0;
}
// extensions/codex/src/app-server/native-subagent-model-source.ts
function notifyNativeModelSourceWaiters(state) {
	const waiters = state.modelSourceWaiters;
	state.modelSourceWaiters = void 0;
	for (const resolve of waiters ?? []) resolve();
}
function notifyNativeModelSourceChange(method, states) {
	if (method === "item/agentMessage/delta" || method === "item/reasoning/summaryTextDelta") return;
	for (const state of states) notifyNativeModelSourceWaiters(state);
}
function createNativeModelSourceOwner(source, state, assertCurrent, onReleased) {
	let references = 1;
	let foregroundReleased = false;
	state.modelSourceReferences = (state.modelSourceReferences ?? 0) + 1;
	const assertSource = () => {
		if (references === 0) throw new Error("Codex native model source is released");
		assertCurrent();
		source?.assertCurrent();
	};
	const release = () => {
		references -= 1;
		state.modelSourceReferences = (state.modelSourceReferences ?? 1) - 1;
		try {
			if (references === 0) source?.release();
		} finally {
			onReleased();
		}
	};
	return {
		hasOperatorSource: source !== void 0,
		capture: () => {
			assertSource();
			references += 1;
			state.modelSourceReferences = (state.modelSourceReferences ?? 0) + 1;
			let released = false;
			return {
				source,
				assertCurrent: () => {
					if (released) throw new Error("Codex native model source capture is released");
					assertSource();
				},
				release: () => {
					if (!released) {
						released = true;
						release();
					}
				}
			};
		},
		release: () => {
			if (!foregroundReleased) {
				foregroundReleased = true;
				release();
			}
		}
	};
}
function retainNativeModelSource(owner) {
	const capture = owner?.modelSource?.capture();
	return capture && owner ? {
		owner,
		assertCurrent: capture.assertCurrent,
		release: capture.release
	} : void 0;
}
function retainNativeModelExecution(owner, turnId, threadId, completionCustody = owner?.completionCustody) {
	const capture = owner?.modelSource?.capture();
	if (!owner || !capture) return;
	const nativeOwner = {
		requestCustody: owner.requestCustody,
		cancelChildProcesses: owner.cancelChildProcesses,
		requesterTurnRunId: owner.requesterTurnRunId,
		requesterAgentId: owner.requesterAgentId,
		requesterSessionKey: owner.requesterSessionKey,
		requesterSessionId: owner.requesterSessionId,
		requesterLifecycleRevision: owner.requesterLifecycleRevision,
		modelSource: owner.modelSource,
		modelMapping: owner.modelMapping,
		configurationQualification: owner.configurationQualification,
		unqualifiedModelExecution: owner.unqualifiedModelExecution,
		interruptModelExecution: owner.interruptModelExecution
	};
	try {
		nativeOwner.completionCustody = completionCustody?.retain();
	} catch (error) {
		capture.release();
		throw error;
	}
	if (owner.unqualifiedModelExecution && owner.modelExecutionCancelled) nativeOwner.modelExecutionCancelled = true;
	let binding;
	try {
		binding = owner.claimUnqualifiedModelBinding?.() ?? (owner.unqualifiedModelExecution ? capture.source?.bindModelExecution?.(void 0) : void 0);
	} catch {
		nativeOwner.modelExecutionCancelled = true;
	}
	if (owner.unqualifiedModelExecution && !binding) nativeOwner.modelExecutionCancelled = true;
	const signal = binding?.signal;
	let interrupted = false;
	let released = false;
	const cancel = () => {
		nativeOwner.modelExecutionCancelled = true;
		if (!released && !interrupted && nativeOwner.turnId) {
			interrupted = true;
			owner.interruptModelExecution?.(threadId, nativeOwner.turnId);
		}
	};
	const bindTurn = (id) => {
		nativeOwner.turnId = id;
		if (signal?.aborted || nativeOwner.modelExecutionCancelled) cancel();
	};
	signal?.addEventListener("abort", cancel, { once: true });
	if (signal?.aborted || nativeOwner.modelExecutionCancelled) cancel();
	if (turnId) bindTurn(turnId);
	return {
		owner,
		executionOwner: nativeOwner,
		bindTurn,
		assertCurrent: () => {
			capture.assertCurrent();
			if (nativeOwner.modelExecutionCancelled) throw new Error("Codex native model execution was cancelled");
			binding?.assertCurrent();
		},
		release: () => {
			if (!released) {
				released = true;
				signal?.removeEventListener("abort", cancel);
				try {
					binding?.release();
				} finally {
					try {
						nativeOwner.completionCustody?.release();
					} finally {
						nativeOwner.completionCustody = void 0;
						capture.release();
					}
				}
			}
		}
	};
}
function resolveNativeModelCompletion(target, observed) {
	const execution = "turnId" in target ? target.modelSource : target.modelExecution;
	const turnId = "turnId" in target ? target.turnId : target.nativeTurnId;
	if (execution?.executionOwner.modelExecutionCancelled || turnId && target.cancelledModelTurnId === turnId) return {
		childThreadId: observed.childThreadId,
		status: "cancelled",
		statusLabel: "model_authority_revoked",
		result: "Native model execution authority was revoked."
	};
	return observed;
}
function releaseNativeModelExecution(child) {
	let execution;
	if ("turnId" in child) {
		execution = child.modelSource;
		child.modelSource = void 0;
	} else {
		execution = child.modelExecution;
		child.modelExecution = void 0;
	}
	if (execution) {
		if (execution.executionOwner.modelExecutionCancelled) child.cancelledModelTurnId = execution.executionOwner.turnId;
		execution.executionOwner.modelExecutionSettled = true;
		execution.executionOwner.nativeReviewRequirement = void 0;
	}
	execution?.release();
}
function releaseNativeDirectChild(child) {
	const release = child.releaseDirectChild;
	child.releaseDirectChild = void 0;
	child.directOwner = void 0;
	release?.();
}
function admitNativeChildModelExecution(child, owner, known) {
	if (known) known.configurationQualification = owner.configurationQualification;
	if (!child.modelExecution) {
		child.requesterTurnRunId = owner.requesterTurnRunId;
		child.requestCustody = owner.requestCustody;
		child.cancelProcesses = owner.cancelChildProcesses;
	}
	child.modelExecution ??= retainNativeModelExecution(owner, child.nativeTurnId, child.childThreadId, child.completionCustody);
	owner.onDirectChildAccepted?.();
}
function consumeNativeChildModelAdmission(evidence) {
	const source = evidence.modelSource;
	evidence.modelSource = void 0;
	evidence.modelSourceConsumed = true;
	source?.release();
}
function releasePendingNativeModelInputs(threadId, admissions) {
	for (const entries of admissions.values()) for (const evidence of entries) if (evidence.kind === "interaction" && evidence.childThreadId === threadId) consumeNativeChildModelAdmission(evidence);
}
function bindNativeChildModelAdmission(evidence, known, child) {
	const source = evidence.modelSource;
	if (!source) return false;
	if (evidence.modelSourceRequiresInference) return true;
	source.assertCurrent();
	const turnId = evidence.modelSourceTurnId ?? evidence.nativeTurnId;
	if (!turnId) return true;
	const retainExecution = () => retainNativeModelExecution(source.owner, turnId, evidence.childThreadId, evidence.completionCustody);
	const pending = known.pendingTurns.find((entry) => entry.turnId === turnId);
	if (pending) {
		if (!pending.state || pending.state === "active") {
			pending.completionCustody ??= evidence.completionCustody?.retain();
			pending.modelSource ??= retainExecution();
		}
	} else if (child?.nativeTurnId === turnId) {
		if (!child.terminal && !child.settledWithoutCompletion) {
			child.completionCustody ??= evidence.completionCustody?.retain();
			child.modelExecution ??= retainExecution();
			child.cancelProcesses = child.modelExecution?.owner.cancelChildProcesses;
		}
	} else return true;
	consumeNativeChildModelAdmission(evidence);
	return false;
}
function closeNativeModelChild(threadId, knownChildren, children, prune) {
	const known = threadId ? knownChildren.get(threadId) : void 0;
	if (!known) return;
	const child = children.get(known.assignment.runId);
	if (child) releaseNativeModelExecution(child);
	for (const pending of known.pendingTurns) releaseNativeModelExecution(pending);
	prune(known.parent);
}
function releaseNativeParentModelSources(state, children) {
	for (const owner of state.owners.values()) owner.modelSource?.release();
	for (const known of children) if (known.parent === state) for (const pending of known.pendingTurns) releaseNativeModelExecution(pending);
}
function findNativeChildInteraction(known, nativeTurnId, admissions) {
	const threadId = known.assignment.childThreadId;
	for (const [parentTurnId, pending] of admissions) {
		const interaction = pending.find((evidence) => evidence.kind === "interaction" && evidence.parentThreadId === known.parent.parentThreadId && evidence.childThreadId === threadId && (!evidence.modelSourceTurnId || evidence.modelSourceTurnId === nativeTurnId) && !evidence.nativeTurnId);
		if (interaction?.kind === "interaction") return {
			parentTurnId,
			interaction
		};
	}
}
function associateNativeChildInteraction(known, nativeTurnId, admissions, drain) {
	const match = findNativeChildInteraction(known, nativeTurnId, admissions);
	if (!match) return;
	const { interaction, parentTurnId } = match;
	interaction.nativeTurnId = nativeTurnId;
	const observed = known.observedTurns.get(nativeTurnId);
	if (observed) observed.awaitingInteraction = void 0;
	const owner = interaction.owner ?? interaction.modelSource?.owner;
	if (owner) drain(owner, parentTurnId);
}
function captureExecutionOwner(owner, assertInputCurrent) {
	if (owner.modelExecutionCancelled) throw new Error("Codex native model execution was cancelled");
	const capture = owner.modelSource?.capture();
	if (!capture) return;
	let released = false;
	const reviewRequirement = owner.nativeReviewRequirement ??= { required: false };
	const assertCurrent = () => {
		capture.assertCurrent();
		if (owner.modelExecutionCancelled) throw new Error("Codex native model execution was cancelled");
		assertInputCurrent();
	};
	return {
		...capture,
		modelMapping: owner.modelMapping,
		get nativeReviewRequired() {
			return reviewRequirement.required;
		},
		recordNativeReviewRequirement: (required) => {
			assertCurrent();
			if (required) reviewRequirement.required = true;
		},
		assertCurrent,
		cancel: () => {
			if (!released) owner.modelExecutionCancelled = true;
		},
		release: () => {
			released = true;
			capture.release();
		}
	};
}
function executionOwner(request, state, dependencies) {
	if (state.parentThreadId === request.threadId) return [...state.owners.values()].find((owner) => owner.turnId === request.turnId && !owner.modelExecutionSettled);
	const admitted = matchingNativeModelAdmissions(request, dependencies.admissions, state.parentThreadId);
	const owners = new Set(admitted.flatMap((entry) => entry.modelSource ? [entry.modelSource.owner] : []));
	const admittedOwner = owners.size === 1 ? owners.values().next().value : void 0;
	if (!dependencies.knownChildren.has(request.threadId) && admittedOwner?.unqualifiedModelExecution && request.parentThreadId) {
		for (const entry of admitted) entry.modelSource?.assertCurrent();
		dependencies.registerChildExecution(state, request, admitted[0]?.agentPath, admitted[0]?.completionCustody);
	}
	const known = dependencies.knownChildren.get(request.threadId);
	if (known?.parent !== state || request.parentThreadId && request.parentThreadId !== known.nativeParentThreadId) return;
	const child = dependencies.children.get(known.assignment.runId);
	const execution = child?.modelExecution;
	if (child && !child.terminal && !child.settledWithoutCompletion && execution && (!child.nativeTurnId || child.nativeTurnId === request.turnId)) {
		if (!execution.executionOwner.turnId && matchingNativeModelCause(execution.owner, request)) execution.bindTurn(request.turnId);
		if (execution.executionOwner.turnId === request.turnId) {
			if (!child.nativeTurnId && !known.assignment.unanchored) {
				child.nativeTurnId = request.turnId;
				known.assignment.nativeTurnId = request.turnId;
			}
			return execution.executionOwner;
		}
	}
	const pending = known.pendingTurns.find((turn) => turn.turnId === request.turnId);
	if (pending?.state && pending.state !== "active") return;
	if (pending?.modelSource && (!request.parentTurnId && !request.rootTurnId || matchingNativeModelCause(pending.modelSource.owner, request))) return pending.modelSource.executionOwner;
	const owner = admittedOwner;
	if (!owner || child?.nativeTurnId === request.turnId && child.modelExecution) return;
	for (const entry of admitted) entry.modelSource?.assertCurrent();
	const completionCustody = admitted[0]?.completionCustody;
	const modelSource = retainNativeModelExecution(owner, request.turnId, request.threadId, completionCustody);
	if (!modelSource) return;
	if (child && (!child.nativeTurnId || child.nativeTurnId === request.turnId) && !child.terminal && !child.settledWithoutCompletion && !known.assignment.unanchored) {
		child.nativeTurnId = request.turnId;
		known.assignment.nativeTurnId = request.turnId;
		child.modelExecution = modelSource;
		child.cancelProcesses = modelSource.owner.cancelChildProcesses;
		child.completionCustody ??= completionCustody?.retain();
	} else if (pending) {
		pending.modelSource = modelSource;
		pending.completionCustody ??= completionCustody?.retain();
	} else known.pendingTurns.push({
		turnId: request.turnId,
		state: void 0,
		modelSource,
		completionCustody: completionCustody?.retain()
	});
	for (const entry of admitted) if (entry.modelSource?.owner === owner) consumeNativeChildModelAdmission(entry);
	if (pending?.state === "active" || child?.nativeTurnId === request.turnId) dependencies.onExecutionAdmitted(known);
	return modelSource.executionOwner;
}
async function captureNativeModelSource(request, dependencies) {
	for (;;) {
		request.signal?.throwIfAborted();
		const parent = request.parentThreadId ? dependencies.knownChildren.get(request.parentThreadId) : void 0;
		const state = dependencies.parents.get(request.threadId) ?? dependencies.knownChildren.get(request.threadId)?.parent ?? (request.parentThreadId ? dependencies.parents.get(request.parentThreadId) : void 0) ?? parent?.parent ?? findUnqualifiedNativeModelParent(request, dependencies.parents, dependencies.admissions);
		if (!state || !dependencies.isCurrent(state)) return;
		if (state.parentThreadId === request.threadId && [...state.owners.values()].some((owner) => owner.turnId === request.turnId && owner.modelExecutionSettled)) return;
		const owner = executionOwner(request, state, dependencies);
		if (owner) {
			dependencies.assertInputCurrent(request.threadId, owner);
			return captureExecutionOwner(owner, () => dependencies.assertInputCurrent(request.threadId, owner));
		}
		const parentExecution = parent ? dependencies.children.get(parent.assignment.runId)?.modelExecution?.executionOwner : void 0;
		const known = dependencies.knownChildren.get(request.threadId);
		const child = known ? dependencies.children.get(known.assignment.runId) : void 0;
		const observedChildTurn = known?.observedTurns.has(request.turnId) || child?.nativeTurnId === request.turnId;
		const pending = [...state.owners.values()].some((candidate) => candidate.modelSource && (state.parentThreadId === request.threadId ? !candidate.turnId : observedChildTurn && (!candidate.turnId || matchingNativeModelCause(candidate, request))));
		const unqualified = [...state.owners.values(), ...parentExecution ? [parentExecution] : []].filter((candidate) => candidate.unqualifiedModelExecution && !candidate.modelExecutionCancelled && !candidate.modelExecutionSettled && matchingNativeModelCause(candidate, request));
		const immediate = unqualified.filter((candidate) => candidate.turnId === request.parentTurnId);
		const waitingOwners = immediate.length > 0 ? immediate : unqualified;
		const waitingOwner = waitingOwners.length === 1 ? waitingOwners[0] : void 0;
		const capture = waitingOwner?.modelSource?.capture();
		let binding;
		try {
			if (waitingOwner) {
				binding = capture?.source?.bindModelExecution?.(void 0);
				if (!binding) return;
				binding.assertCurrent();
			} else if (!pending && !dependencies.hasPendingInput(request) && !(observedChildTurn && parentExecution && matchingNativeModelCause(parentExecution, request))) return;
			await waitForNativeModelSourceChange(state, binding && request.signal ? AbortSignal.any([request.signal, binding.signal]) : binding?.signal ?? request.signal);
		} finally {
			binding?.release();
			capture?.release();
		}
	}
}
// extensions/codex/src/app-server/native-subagent-admission-custody.ts
function releaseCompletionCustody(holder) {
	holder.completionCustody?.release();
	holder.completionCustody = void 0;
}
var CodexNativeSubagentAdmissionCustody = class {
	constructor(dependencies) {
		this.dependencies = dependencies;
		this.pending = /* @__PURE__ */ new Map();
	}
	get entries() {
		return this.pending;
	}
	buffer(turnIdInput, evidence) {
		const turnId = turnIdInput?.trim();
		const requiresUnboundOwner = evidence.kind !== "interaction" || !evidence.owner && !evidence.modelOwner;
		if (!turnId || requiresUnboundOwner && !this.hasUnboundParentOwner(evidence.parentThreadId)) return;
		const pending = this.pending.get(turnId) ?? [];
		if (evidence.kind === "interaction" && !evidence.nativeTurnId) {
			const nativeTurn = [...this.dependencies.knownChildren.get(evidence.childThreadId)?.observedTurns ?? []].find(([nativeTurnId, observed]) => observed.awaitingInteraction && (!evidence.modelSourceTurnId || evidence.modelSourceTurnId === nativeTurnId) && ![...this.pending.values()].flat().some((candidate) => candidate.kind === "interaction" && candidate.parentThreadId === evidence.parentThreadId && candidate.childThreadId === evidence.childThreadId && candidate.nativeTurnId === nativeTurnId));
			if (nativeTurn) evidence.nativeTurnId = nativeTurn[0];
		}
		if (pending.some((candidate) => candidate.parentThreadId === evidence.parentThreadId && candidate.kind === evidence.kind && candidate.childThreadId === evidence.childThreadId && candidate.agentPath === evidence.agentPath && (candidate.kind === "spawn" || evidence.kind === "spawn" || candidate.modelSourceTurnId === evidence.modelSourceTurnId && (candidate.nativeTurnId !== void 0 && candidate.nativeTurnId === evidence.nativeTurnId || evidence.itemId !== void 0 && candidate.itemId === evidence.itemId))) || requiresUnboundOwner && [...this.pending.values()].reduce((count, entries) => count + entries.length, 0) >= 32) return;
		try {
			if (evidence.kind === "interaction") {
				evidence.completionCustody ??= (evidence.owner ?? evidence.modelOwner)?.completionCustody?.retain();
				if (!evidence.modelSourceConsumed) {
					const owner = evidence.modelOwner ?? evidence.owner;
					if (owner?.unqualifiedModelExecution && !owner.nativeInputConfiguration) {
						evidence.modelSourceRequiresInference = evidence.modelSourceTurnId ? void 0 : true;
						evidence.modelSource = retainNativeModelExecution(owner, void 0, evidence.childThreadId, evidence.completionCustody);
					} else evidence.modelSource = retainNativeModelSource(owner);
				}
			}
		} catch (error) {
			if (evidence.kind === "interaction") {
				releaseCompletionCustody(evidence);
				consumeNativeChildModelAdmission(evidence);
			}
			throw error;
		}
		pending.push(evidence);
		this.pending.set(turnId, pending);
	}
	submissionInteraction(state, receipt) {
		const entries = this.pending.get(receipt.parentTurnId);
		const evidence = entries?.find((entry) => entry.kind === "interaction" && entry.parentThreadId === state.parentThreadId && entry.childThreadId === receipt.childThreadId && entry.itemId === receipt.callId && entry.modelSourceTurnId === receipt.submissionId);
		if (!entries || evidence?.kind !== "interaction") return;
		return {
			pause: () => {
				const input = evidence.completionCustody;
				const source = evidence.modelSource;
				const resumeInput = input?.pauseExecution?.();
				const resumeModel = source && "executionOwner" in source ? source.executionOwner.completionCustody?.pauseExecution?.() : void 0;
				return () => {
					if (evidence.completionCustody === input && resumeInput) {
						const result = resumeInput();
						if (result !== true) return result;
					}
					return evidence.modelSource !== source || !resumeModel || resumeModel();
				};
			},
			settleExecution: () => {
				evidence.completionCustody?.settleExecution();
				const source = evidence.modelSource;
				if (source && "executionOwner" in source) source.executionOwner.completionCustody?.settleExecution();
			},
			release: () => this.replace(receipt.parentTurnId, entries.filter((entry) => entry !== evidence))
		};
	}
	hasUnboundParentOwner(parentThreadId) {
		return [...this.dependencies.parentStates.get(parentThreadId)?.owners.values() ?? []].some((owner) => owner.turnId === void 0);
	}
	replace(turnId, remaining) {
		const previous = this.pending.get(turnId) ?? [];
		for (const evidence of previous) if (evidence.kind === "interaction" && !remaining.includes(evidence)) releaseCompletionCustody(evidence);
		if (remaining.length) this.pending.set(turnId, remaining);
		else this.pending.delete(turnId);
		for (const evidence of previous) if (evidence.kind === "interaction" && !remaining.includes(evidence)) consumeNativeChildModelAdmission(evidence);
	}
	retainOnly(keep) {
		for (const [turnId, pending] of this.pending) this.replace(turnId, pending.filter(keep));
	}
	prune(isRetired) {
		this.retainOnly((evidence) => {
			const known = this.dependencies.knownChildren.get(evidence.childThreadId);
			if (known && known.parent.parentThreadId !== evidence.parentThreadId) return false;
			const state = this.dependencies.parentStates.get(evidence.parentThreadId);
			if (evidence.kind === "interaction" && (evidence.owner || evidence.modelSource)) return Boolean(evidence.modelSource && state && !isRetired(state) || state && evidence.owner && [...state.owners.values()].includes(evidence.owner));
			return this.hasUnboundParentOwner(evidence.parentThreadId);
		});
	}
	registerDirectSpawnChild(turnIdInput, evidence, owner, registerChild) {
		const childState = registerChild({
			...evidence.agentPath === void 0 ? {} : { agentPath: evidence.agentPath },
			nativeParentThreadId: evidence.nativeParentThreadId,
			...owner ? { directOwner: owner } : {}
		});
		if (!owner) this.buffer(turnIdInput, {
			...evidence,
			kind: "spawn"
		});
		else if (childState) admitNativeChildModelExecution(childState, owner, this.dependencies.knownChildren.get(childState.childThreadId));
		return childState;
	}
	bindEventSink(child) {
		const parent = this.dependencies.parentStates.get(child.parentThreadId);
		if (!child.completionCustody || !parent?.completionScope || child.emitEvent) return;
		child.emitEvent = this.dependencies.runtime.createAgentHarnessCompletionEventSink({
			scope: parent.completionScope,
			completionCustody: child.completionCustody,
			runId: child.runId,
			isSourceCurrent: () => this.dependencies.childStates.get(child.runId) === child && this.dependencies.parentStates.get(child.parentThreadId) === parent
		});
	}
	emitEvent(child, event) {
		if (this.dependencies.childStates.get(child.runId) !== child) return;
		if (child.emitEvent) {
			child.emitEvent(event);
			return;
		}
		if (child.completionCustody) throw new Error("Native event assignment has not been bound");
		emitAgentEvent({
			...event,
			runId: child.runId,
			agentId: child.agentId
		});
	}
};
// extensions/codex/src/app-server/native-subagent-retry.ts
function delayForAttempt(delays, attempt) {
	return Math.max(1, delays[Math.min(attempt, delays.length - 1)] ?? 1);
}
// extensions/codex/src/app-server/native-subagent-recovery-coordinator.ts
const DEFAULT_RECOVERY_POLL_DELAYS_MS = [
	2e3,
	5e3,
	1e4,
	15e3,
	3e4,
	6e4,
	12e4,
	3e5
];
var CodexNativeSubagentRecoveryCoordinator = class {
	constructor(dependencies) {
		this.dependencies = dependencies;
		this.terminalThreads = /* @__PURE__ */ new Map();
	}
	isTerminalThread(threadId) {
		return this.terminalThreads.has(threadId);
	}
	markTerminalThread(threadId, parentThreadId) {
		this.terminalThreads.set(threadId, parentThreadId);
	}
	async reconcileRegisteredChild(childState) {
		if (childState.terminal || this.dependencies.isDisposed() || !this.dependencies.isRegisteredChild(childState)) return false;
		if (childState.recoveryInFlight) return await childState.recoveryInFlight;
		const recovery = this.dependencies.reconcileChildState(childState);
		childState.recoveryInFlight = recovery;
		try {
			return await recovery;
		} finally {
			childState.recoveryInFlight = void 0;
		}
	}
	clearTerminalThreadsForParent(parentThreadId) {
		for (const [threadId, parent] of this.terminalThreads) if (parent === parentThreadId) this.terminalThreads.delete(threadId);
	}
	scheduleRecoveryPoll(childState) {
		if (childState.terminal || childState.settledWithoutCompletion || childState.recoveryTimer || this.dependencies.isDisposed()) return;
		const delayMs = delayForAttempt(DEFAULT_RECOVERY_POLL_DELAYS_MS, childState.recoveryAttempt++);
		childState.recoveryTimer = setTimeout(() => {
			childState.recoveryTimer = void 0;
			this.reconcileRegisteredChild(childState).catch((error) => {
				logRecoveryFailure(childState.childThreadId, error);
				return false;
			}).then(async (reconciled) => {
				if (reconciled || !this.dependencies.isRegisteredChild(childState)) return;
				const fallback = childState.fallbackCompletion;
				const state = this.dependencies.parentState(childState.parentThreadId);
				if (fallback && state && childState.recoveryAttempt >= 2) {
					await this.dependencies.processCompletion(state, childState, fallback, fallback.completedAt ?? Date.now());
					return;
				}
				this.scheduleRecoveryPoll(childState);
			});
		}, delayMs);
		childState.recoveryTimer.unref();
	}
	setRecoveryFallback(childState, completion, eventAt) {
		if (childState.terminal) return;
		const current = childState.fallbackCompletion;
		if (current?.status === completion.status && current.statusLabel === completion.statusLabel && current.result === completion.result) return;
		this.clearRecoveryTimers(childState);
		childState.recoveryAttempt = 0;
		childState.fallbackCompletion = {
			...completion,
			completedAt: eventAt
		};
		this.scheduleRecoveryPoll(childState);
	}
	clearSystemErrorFallback(childState) {
		if (childState.fallbackCompletion?.statusLabel !== "system_error") return;
		childState.fallbackCompletion = void 0;
	}
	clearRecoveryTimers(childState) {
		clearTimeout(childState.recoveryTimer);
		childState.recoveryTimer = void 0;
	}
};
function logRecoveryFailure(childThreadId, error) {
	embeddedAgentLog.debug("Codex native subagent history is not ready", {
		childThreadId,
		error: formatErrorMessage$1(error)
	});
}
// extensions/codex/src/app-server/native-subagent-assignment-inventory.ts
function inTurnOrder(entries, batch) {
	const result = [...entries];
	const slots = /* @__PURE__ */ new Map();
	for (const [index, entry] of entries.entries()) {
		const indices = slots.get(entry.childThreadId) ?? [];
		indices.push(index);
		slots.set(entry.childThreadId, indices);
	}
	for (const [id, indices] of slots) {
		if (indices.length < 2) continue;
		const rows = indices.map((index) => entries[index]);
		const byTurn = new Map(rows.map((row) => [row.nativeTurnId, row]));
		const initial = byTurn.get(void 0);
		const ordered = initial ? [initial] : [];
		const seen = new Set(ordered);
		for (const row of rows) {
			const chain = [];
			let current = row;
			while (current && !seen.has(current)) {
				seen.add(current);
				chain.push(current);
				const prior = current.submission ? byTurn.get(current.submission.predecessorNativeTurnId) : void 0;
				current = prior?.nativeParentThreadId === row.nativeParentThreadId ? prior : void 0;
			}
			for (const entry of chain.toReversed()) ordered.push(entry);
		}
		const confirmed = /* @__PURE__ */ new Set();
		for (const proof of batch.turnOrder.get(id) ?? []) {
			const row = findPendingAssignment(rows, proof);
			if (row) confirmed.add(row);
		}
		const turns = [...confirmed];
		let cursor = 0;
		for (const [i, index] of indices.entries()) {
			const row = ordered[i];
			result[index] = confirmed.has(row) ? turns[cursor++] : row;
		}
	}
	return result;
}
function mergePositions(previous, current) {
	const combined = [];
	let cursor = 0;
	for (const row of previous ?? []) {
		const match = findPendingAssignment(current, row);
		if (!match) {
			combined.push(row);
			continue;
		}
		const index = current.indexOf(match);
		while (cursor <= index) combined.push(current[cursor++]);
	}
	return combined.concat(current.slice(cursor));
}
function observedAssignments(rows, recovery) {
	const byTurn = new Map(rows.map((row) => [row.nativeTurnId, row]));
	const first = recovery.initialTurnId;
	const unbound = byTurn.get(void 0);
	if (first && unbound && !unbound.recordedCompletion && !byTurn.has(first)) byTurn.set(first, {
		...unbound,
		nativeTurnId: first
	});
	const order = /* @__PURE__ */ new Set([first, ...recovery.observedPendingTurns.map(({ turnId }) => turnId)]);
	const confirmed = [];
	for (const id of order) {
		const row = id && byTurn.get(id);
		if (row) {
			const { runId, childThreadId, nativeParentThreadId, nativeTurnId, owner } = row;
			confirmed.push({
				runId,
				childThreadId,
				nativeParentThreadId,
				nativeTurnId,
				owner
			});
		}
	}
	return confirmed;
}
function sameWorker(entry, assignment) {
	return entry.childThreadId === assignment.childThreadId && entry.nativeParentThreadId === assignment.nativeParentThreadId && matchesNativeAssignmentLifecycle(entry.owner, assignment.owner);
}
function findAssignmentByRun(rows, assignment) {
	return rows?.find((row) => sameRunId(row, assignment));
}
function savedSuccessor(assignment, recovery, rows, acknowledged, cached = []) {
	if (assignment.recordedCompletion || recovery?.parentThreadId !== assignment.nativeParentThreadId || !recovery.nativeTurnId) return;
	const start = assignment.nativeTurnId ?? recovery.confirmedInitialTurnId;
	const chain = [...recovery.interruptedTurnIds ?? [], recovery.interruptedSuccessorId ?? recovery.nativeTurnId];
	const interrupted = start && recovery.interruptedTurnIds?.has(start) ? start : void 0;
	const later = interrupted ? chain.slice(chain.indexOf(interrupted) + 1) : [recovery.nativeTurnId];
	for (const id of later) {
		const matches = (row) => row.nativeTurnId === id && !sameRunId(row, assignment) && sameWorker(row, assignment);
		const live = rows.find(matches);
		if (live) return interrupted ? {
			supersededBy: live,
			retiredTurnId: interrupted
		} : void 0;
		const delivered = acknowledged.find(matches);
		if (delivered) {
			if (id !== recovery.nativeTurnId) continue;
			const retiredTurnId = !assignment.nativeTurnId && start === id && hasCanonicalRunId(delivered, id) ? id : interrupted;
			if (!retiredTurnId || recovery.nativeTurnState !== "completed" && recovery.nativeTurnState !== "failed") return "defer";
			return {
				supersededBy: delivered,
				retiredTurnId,
				consumedSuccessor: true
			};
		}
		if (!interrupted) return;
		const next = cached.find(matches);
		if (next) {
			const current = findAssignmentByRun(rows, next);
			return {
				supersededBy: current?.nativeTurnId && sameWorker(current, assignment) && later.includes(current.nativeTurnId) ? current : next,
				retiredTurnId: interrupted
			};
		}
	}
}
function needsTurnOrder(entry, recovery) {
	if (!entry.nativeTurnId) return false;
	const prior = entry.submission?.predecessorNativeTurnId;
	if (!prior) return true;
	const turns = recovery.observedPendingTurns;
	return turns.some(({ turnId }) => turnId === entry.nativeTurnId) || !turns.some(({ turnId, state }) => turnId === prior && (state === "completed" || state === "failed"));
}
function recoveryConflict(pending, waitPeers, row, recovery, order) {
	const first = recovery.initialTurnId;
	const peers = pending.filter((other) => other !== row && sameWorker(other, row));
	const unbound = (entry) => !entry.nativeTurnId && !entry.recordedCompletion;
	if (!first && !recovery.forkedFromId && !row.recordedCompletion && peers.some(unbound)) return "assignment";
	if (first && (row.nativeTurnId === first ? peers.some(unbound) : unbound(row) && peers.some((other) => other.nativeTurnId === first))) {
		const state = recovery.observedPendingTurns.find((turn) => turn.turnId === first)?.state;
		return state === "completed" || state === "failed" ? "assignment" : "worker";
	}
	if (!row.nativeTurnId || row.nativeTurnId === first && hasGenericRunId(row)) return;
	const confirmed = (entry) => order && findPendingAssignment(order, entry);
	const known = confirmed(row);
	for (const other of waitPeers) if (sameWorker(other, row)) peers.push(other);
	const unordered = peers.filter((other) => !sameRunId(other, row) && other.nativeTurnId !== row.nativeTurnId && needsTurnOrder(other, recovery) && (!known || !confirmed(other)));
	if (!unordered.length) return;
	if (row.recordedCompletion || recovery.nativeTurnState === "active" && (recovery.nativeTurnId === row.nativeTurnId || recovery.interruptedTurnIds?.has(row.nativeTurnId)) || recovery.nativeTurnId && unordered.every((other) => other.recordedCompletion)) return "order";
	return "assignment";
}
function findPendingAssignment(pending, assignment, recovery) {
	return pending.find((entry) => sameWorker(entry, assignment) && (assignment.nativeTurnId !== void 0 && entry.nativeTurnId === assignment.nativeTurnId || sameRunId(entry, assignment) && (!recovery || entry.nativeTurnId === assignment.nativeTurnId || entry.nativeTurnId === recovery.nativeTurnId || entry.nativeTurnId && recovery.interruptedTurnIds?.has(entry.nativeTurnId))));
}
var CodexNativeSubagentAssignmentInventory = class {
	constructor(dependencies) {
		this.dependencies = dependencies;
		this.restorations = /* @__PURE__ */ new Map();
		this.verifiedTurns = /* @__PURE__ */ new WeakMap();
		this.writes = /* @__PURE__ */ new Map();
		this.snapshots = /* @__PURE__ */ new WeakMap();
		this.savedAdmissions = /* @__PURE__ */ new WeakMap();
		this.acknowledged = /* @__PURE__ */ new WeakSet();
	}
	hasWrites(state) {
		return this.writes.has(state);
	}
	async drain(state) {
		while (this.writes.has(state)) await this.writes.get(state);
		const batch = this.restorations.get(state);
		if (batch?.cancelRetry && !this.canRetry(state, batch)) this.retire(state);
	}
	recordExecution(state, assignment, assertCurrent) {
		const store = state.assignmentStore;
		if (!store) throw new Error("Native model execution has no assignment persistence owner.");
		return this.enqueue(state, async () => {
			const assertAdmission = () => {
				this.dependencies.assertCurrent(state);
				assertCurrent();
			};
			assertAdmission();
			if (!await store.record(assignment, assertAdmission)) throw new Error("Native model execution assignment was not persisted.");
			assertAdmission();
		});
	}
	rememberAssignment(target, assignment) {
		const key = JSON.stringify(assignment);
		if (this.snapshots.get(target)?.key === key) return false;
		this.snapshots.set(target, {
			key,
			assignment
		});
		return true;
	}
	recordSubmission(state, submission, nativeParentThreadId, answer) {
		if (!state.historyOwner || !state.assignmentStore || answer?.custody?.isCurrent() === false) return;
		const admitted = answer && this.savedAdmissions.get(submission);
		const assignment = {
			runId: codexNativeSubagentRunId(submission.childThreadId, submission.submissionId),
			childThreadId: submission.childThreadId,
			nativeTurnId: submission.submissionId,
			nativeParentThreadId: admitted?.nativeParentThreadId ?? nativeParentThreadId,
			owner: admitted?.owner ?? state.historyOwner,
			submission,
			...answer && { recordedCompletion: {
				childThreadId: submission.childThreadId,
				status: answer.completion.status,
				statusLabel: "recorded_task_result",
				result: answer.completion.result
			} }
		};
		const pending = answer?.custody?.retain();
		if (answer && !this.rememberAssignment(submission, assignment)) {
			pending?.release();
			return;
		}
		return this.enqueue(state, async () => {
			try {
				const assertCurrent = () => {
					this.dependencies.assertCurrent(state);
					if (pending && !pending.isCurrent()) throw new Error("Native submission is no longer current.");
				};
				if (!(answer ? await state.assignmentStore?.record(assignment, assertCurrent, {
					mode: "complete",
					...!this.savedAdmissions.has(submission) && { recoverAdmission: true }
				}) : await state.assignmentStore?.record(assignment, assertCurrent))) throw new Error("Native submission inventory binding changed before persistence.");
				this.savedAdmissions.set(submission, assignment);
			} catch (error) {
				if (this.snapshots.get(submission)?.assignment === assignment) this.snapshots.delete(submission);
				throw error;
			} finally {
				pending?.release();
			}
		});
	}
	record(state, child) {
		const assignment = this.fact(child);
		if (!assignment || !state.assignmentStore || child.completionDelivery?.isConsumed() || child.completionDelivery?.isRetiring() || child.subscriptionClosed) return;
		if (!this.rememberAssignment(child, assignment)) return;
		this.enqueue(state, async () => {
			try {
				if (!await state.assignmentStore?.record(assignment, () => this.dependencies.assertCurrent(state))) throw new Error("Native assignment binding changed before persistence.");
			} catch (error) {
				if (this.snapshots.get(child)?.assignment === assignment) this.snapshots.delete(child);
				throw error;
			}
		});
	}
	settle(state, child) {
		const assignment = this.snapshots.get(child)?.assignment ?? this.fact(child);
		const store = state.assignmentStore;
		const consumed = child.completionDelivery?.isConsumed();
		if (!assignment || !store || this.acknowledged.has(child) || !consumed && (!child.subscriptionClosed || child.pendingCompletion)) return;
		const observedTurnId = consumed && !assignment.nativeTurnId ? child.nativeTurnId : void 0;
		this.enqueue(state, async () => {
			const assertCurrent = () => this.dependencies.assertCurrent(state);
			const reason = consumed ? { acknowledge: true } : void 0;
			if (!await store.consume(assignment, assertCurrent, reason) && observedTurnId) await store.consume({
				...assignment,
				nativeTurnId: observedTurnId
			}, assertCurrent, reason);
		});
	}
	abandon(state, child, assertCurrent) {
		return this.enqueue(state, async () => {
			const assignment = this.fact(child);
			if (!assignment || !state.assignmentStore || !child.pendingCompletion) return;
			if (!await state.assignmentStore.consume(assignment, () => {
				this.dependencies.assertCurrent(state);
				assertCurrent();
			}, { status: child.pendingCompletion.status })) throw new Error("Undeliverable native assignment was not retired.");
		});
	}
	async settleNestedCompletion(state, child, assertCurrent) {
		const owner = child.historyOwner;
		if (!owner || owner.parentThreadId === child.nativeParentThreadId || !await this.dependencies.isNativeChildThread(child.nativeParentThreadId)) return false;
		await this.acknowledge(state, child, () => {
			assertCurrent();
			assertHistoryOwnerMatchesRegistration(owner, state.historyOwner, owner.parentThreadId, true);
		});
		child.completionDelivery?.consume();
		child.pendingCompletion = void 0;
		return true;
	}
	acknowledge(state, child, assertCurrent) {
		return this.enqueue(state, async () => {
			const assertAdmission = () => {
				this.dependencies.assertCurrent(state);
				assertCurrent();
			};
			assertAdmission();
			const assignment = this.fact(child);
			if (!assignment || !state.assignmentStore || this.acknowledged.has(child)) return;
			if (!await state.assignmentStore.consume(assignment, assertAdmission, { acknowledge: true })) throw new Error("Native assignment was not acknowledged.");
			this.acknowledged.add(child);
			assertAdmission();
		});
	}
	async observeUnboundCompletion(childThreadId) {
		for (const [state, batch] of this.restorations) {
			if (!batch.awaitingInitial?.delete(childThreadId) || !this.canRetryWorker(state, batch, childThreadId)) continue;
			batch.cancelRetry?.();
			batch.cancelRetry = void 0;
			if (batch.scan) {
				if (state.owners.size) batch.refresh = true;
				continue;
			}
			await this.scan(state, batch);
		}
	}
	hasRestoration(state, childThreadId) {
		const batch = this.restorations.get(state);
		return Boolean(batch && (!childThreadId || batch.refresh || !batch.failed || batch.failed.has(childThreadId)));
	}
	observeWorkerPath(state, childThreadId, nativeParentThreadId, agentPath) {
		const paths = this.restorations.get(state)?.workerPaths;
		if (paths) {
			const children = paths.get(nativeParentThreadId) ?? /* @__PURE__ */ new Map();
			children.set(childThreadId, agentPath);
			paths.set(nativeParentThreadId, children);
		}
	}
	retire(state) {
		const batch = this.restorations.get(state);
		if (batch) {
			this.restorations.delete(state);
			this.dependencies.resumeWaiting(state);
			batch.cancelRetry?.();
			batch.custody.release();
		}
	}
	async reconcileInterruption(state, child, recovery, submissionCustody) {
		const assignment = this.fact(child);
		if (!assignment || !state.assignmentStore) return false;
		await this.drain(state);
		const acknowledged = [];
		const rows = await state.assignmentStore.read(child.childThreadId, (row) => acknowledged.push(row));
		if (!this.dependencies.isCurrent(state) || child.nativeTurnId !== assignment.nativeTurnId || this.hasWrites(state)) return true;
		if (!savedSuccessor(assignment, recovery, rows, acknowledged)) return false;
		this.restore(state, child, submissionCustody);
		return true;
	}
	async restore(state, owner, deliveryCustody) {
		const source = owner.completionCustody ?? deliveryCustody;
		if (!this.dependencies.isCurrent(state) || !state.assignmentStore || !state.historyOwner || !source?.isCurrent()) return;
		let batch = this.restorations.get(state);
		if (!batch?.custody.isCurrent()) {
			this.retire(state);
			batch = {
				custody: source.retain(),
				deliveryOnly: !owner.completionCustody,
				attempt: 0,
				refresh: true,
				turnOrder: this.verifiedTurns.get(state) ?? /* @__PURE__ */ new Map(),
				workerPaths: /* @__PURE__ */ new Map(),
				retired: /* @__PURE__ */ new Map(),
				writeRevision: 0
			};
			this.verifiedTurns.set(state, batch.turnOrder);
			this.restorations.set(state, batch);
		} else if (batch.deliveryOnly && owner.completionCustody) {
			const delivery = batch.custody;
			batch.custody = source.retain();
			batch.deliveryOnly = false;
			batch.resumeExecution = void 0;
			delivery.release();
		}
		batch.refresh = true;
		batch.cancelRetry?.();
		batch.cancelRetry = void 0;
		await this.scan(state, batch);
	}
	scan(state, batch) {
		batch.scan ??= Promise.resolve().then(() => this.restorePending(state, batch));
		return batch.scan;
	}
	scheduleRetry(state, batch, wait) {
		const retry = () => {
			batch.cancelRetry = void 0;
			this.scan(state, batch);
		};
		if (wait) {
			batch.awaitingInitial = void 0;
			const stop = new AbortController();
			wait(stop.signal).then(() => {
				if (!stop.signal.aborted) retry();
			}, () => {
				if (!stop.signal.aborted) {
					this.retire(state);
					this.dependencies.onSettled(state);
				}
			});
			batch.cancelRetry = () => stop.abort();
		} else {
			const timer = setTimeout(() => {
				batch.attempt++;
				retry();
			}, delayForAttempt(DEFAULT_RECOVERY_POLL_DELAYS_MS, batch.attempt)).unref();
			batch.cancelRetry = () => clearTimeout(timer);
		}
		this.dependencies.resumeWaiting(state);
	}
	canObserve(state, childThreadId) {
		return state.owners.size > 0 || Boolean(this.dependencies.hasObservationBacking?.(state.parentThreadId, childThreadId));
	}
	canRetryWorker(state, batch, id) {
		return state.owners.size > 0 || Boolean(batch.detachedRetries?.has(id) && this.canObserve(state, id));
	}
	canRetry(state, batch) {
		return Boolean(batch.failed && [...batch.failed.keys()].some((id) => this.canRetryWorker(state, batch, id)));
	}
	async restorePending(state, batch) {
		const store = state.assignmentStore;
		const current = state.historyOwner;
		const active = () => this.restorations.get(state) === batch && this.dependencies.isCurrent(state) && batch.custody.isCurrent() && store === state.assignmentStore;
		try {
			if (batch.resumeExecution) {
				if (!active() || !batch.refresh && !this.canRetry(state, batch)) return;
				const result = batch.resumeExecution();
				if (typeof result === "function") {
					this.scheduleRetry(state, batch, result);
					return;
				}
				if (!result) return;
				batch.resumeExecution = void 0;
			}
			do {
				const priorFailures = batch.failed;
				const retries = batch.refresh ? void 0 : priorFailures;
				batch.failed = retries;
				batch.refresh = false;
				batch.awaitingInitial = void 0;
				if (!store || !current || !active() || retries && !this.canRetry(state, batch)) return;
				await this.drain(state);
				if (!active()) return;
				const claims = [];
				const assignments = await store.read(void 0, (row) => claims.push(row));
				if (!active()) return;
				const ordered = (entries) => inTurnOrder(entries.filter((entry) => matchesNativeAssignmentLifecycle(entry.owner, current)), batch);
				const savedRows = ordered(assignments);
				if (!priorFailures) for (const [id, proof] of batch.turnOrder) {
					const remaining = proof.filter((entry) => findPendingAssignment(savedRows, entry));
					if (remaining.length > 1) batch.turnOrder.set(id, remaining);
					else batch.turnOrder.delete(id);
				}
				const queue = savedRows.filter(({ childThreadId }) => !retries || retries.has(childThreadId) && this.canRetryWorker(state, batch, childThreadId));
				this.dependencies.order(state, savedRows);
				const failed = /* @__PURE__ */ new Map();
				const blocked = /* @__PURE__ */ new Set();
				const detachedRetries = /* @__PURE__ */ new Set();
				const defer = (assignment, reason = "worker") => {
					const { childThreadId } = assignment;
					const entries = failed.get(childThreadId) ?? [];
					entries.push(assignment);
					failed.set(childThreadId, entries);
					if (reason !== "fork") detachedRetries.add(childThreadId);
					if (reason === "worker") blocked.add(childThreadId);
				};
				const scanned = /* @__PURE__ */ new Map();
				for (let i = 0; i < queue.length; i++) {
					const saved = queue[i];
					if (!active()) return;
					const { childThreadId } = saved;
					const previousRows = priorFailures?.get(childThreadId);
					const retry = findAssignmentByRun(previousRows, saved);
					const assignment = retry?.nativeTurnId && retry.nativeTurnId !== saved.nativeTurnId ? retry : saved;
					if (blocked.has(childThreadId) && !assignment.recordedCompletion) {
						defer(assignment);
						continue;
					}
					const worker = mergePositions(previousRows, savedRows.filter((row) => row.childThreadId === childThreadId)).filter((row) => row.nativeParentThreadId === assignment.nativeParentThreadId);
					const unbound = !assignment.nativeTurnId && !assignment.recordedCompletion;
					if (unbound && !scanned.has(saved)) (batch.awaitingInitial ??= /* @__PURE__ */ new Set()).add(childThreadId);
					let recovery;
					try {
						recovery = scanned.get(saved) ?? await this.dependencies.readHistory(state, assignment, worker.concat(claims.filter((row) => sameWorker(row, assignment))));
					} catch (error) {
						if (unbound) batch.awaitingInitial?.delete(childThreadId);
						defer(assignment);
						embeddedAgentLog.warn("Native assignment history unavailable", { error: formatErrorMessage$1(error) });
						continue;
					}
					if (!active()) return;
					if (worker.length > 1 && recovery?.parentThreadId === assignment.nativeParentThreadId && !scanned.has(saved)) {
						const confirmed = observedAssignments(worker, recovery);
						const previous = batch.turnOrder.get(childThreadId);
						if (confirmed.length > 1 && !confirmed.every((row) => previous && findPendingAssignment(previous, row))) batch.turnOrder.set(childThreadId, confirmed);
						const remaining = inTurnOrder(queue.slice(i), batch);
						for (const [offset, row] of remaining.entries()) queue[i + offset] = row;
						if (queue[i] !== saved) {
							scanned.set(saved, recovery);
							i--;
							continue;
						}
					}
					const revision = batch.writeRevision;
					const acknowledged = [];
					const pending = await store.read(void 0, (row) => acknowledged.push(row));
					if (!active()) return;
					if (batch.refresh || this.hasWrites(state) || revision !== batch.writeRevision) {
						batch.refresh = true;
						break;
					}
					if (unbound && (recovery?.parentThreadId !== assignment.nativeParentThreadId || recovery.awaitingTurn !== "history")) batch.awaitingInitial?.delete(childThreadId);
					const first = recovery?.confirmedInitialTurnId;
					const alias = first && !saved.nativeTurnId && recovery?.parentThreadId === saved.nativeParentThreadId ? pending.find((row) => sameWorker(row, saved) && row.nativeTurnId === first && !row.submission) : void 0;
					const retirement = alias ? void 0 : savedSuccessor(saved, recovery, pending, acknowledged, worker);
					if (retirement === "defer") {
						defer(saved, "row");
						continue;
					}
					const successor = alias ?? retirement?.supersededBy;
					if (successor) {
						if (successor.submission && !findCodexNativeSuccessorTurn(recovery?.observedPendingTurns.map(({ turnId: id, state: status }) => ({
							id,
							status
						})) ?? [], successor.submission.predecessorNativeTurnId, successor.nativeTurnId)) {
							defer(saved);
							continue;
						}
						let applied = false;
						const assertCurrent = () => {
							this.dependencies.assertCurrent(state);
							if (!active() || revision !== batch.writeRevision || !this.canObserve(state, childThreadId)) throw new Error("Native assignment recovery changed during retirement.");
						};
						await this.enqueue(state, async () => {
							applied = retirement ? await store.consume(saved, assertCurrent, retirement) : await store.record(saved, assertCurrent, { firstTurn: successor });
						}).catch(() => void 0);
						if (!active()) return;
						if (!applied) {
							defer(saved, findAssignmentByRun(pending, successor) ? "worker" : "row");
							continue;
						}
						if (!retirement) {
							batch.refresh = true;
							break;
						}
						const retiredTurns = new Set(batch.retired.get(saved.runId));
						for (const id of recovery?.interruptedTurnIds ?? []) {
							if (id === successor.nativeTurnId) break;
							retiredTurns.add(id);
						}
						batch.retired.set(successor.runId, retiredTurns);
						this.dependencies.dropInterrupted(state, saved, successor, retirement.consumedSuccessor ? recovery : void 0);
						batch.refresh = true;
						break;
					}
					const registered = this.dependencies.order(state, ordered(pending), batch.turnOrder.get(childThreadId), recovery?.parentThreadId === assignment.nativeParentThreadId ? {
						childThreadId,
						turns: recovery.observedPendingTurns,
						awaitingSubmission: recovery.awaitingTurn === "submission" ? saved.runId : void 0,
						resumed: recovery.nativeTurnState === "active" ? recovery.interruptedTurnIds : void 0
					} : void 0);
					if (retries && !this.canObserve(state, childThreadId)) continue;
					if (!recovery || recovery.parentThreadId !== assignment.nativeParentThreadId) continue;
					if (recovery.awaitingTurn) {
						defer(assignment, recovery.awaitingTurn === "fork" ? "fork" : "row");
						continue;
					}
					const surviving = findPendingAssignment(pending, assignment, recovery);
					const peers = surviving && this.dependencies.pendingReceiptPeers(state, childThreadId, registered.get(surviving.runId)?.runId ?? surviving.runId, recovery);
					const conflict = surviving && recoveryConflict(pending, peers?.size ? worker.filter((entry) => peers.has(entry.runId)) : [], surviving, recovery, batch.turnOrder.get(childThreadId));
					if (conflict) {
						defer(assignment, conflict === "worker" ? "worker" : "row");
						if (conflict !== "order") continue;
					}
					if (!assignment.nativeTurnId && recovery.nativeTurnId && pending.some((entry) => entry.childThreadId === childThreadId && !sameRunId(entry, assignment) && (entry.submission || !surviving) && entry.nativeTurnId === recovery.nativeTurnId)) {
						if (surviving) defer(assignment);
						else if (!assignments.some((entry) => entry.childThreadId === childThreadId && entry.nativeTurnId === recovery.nativeTurnId)) batch.refresh = true;
						continue;
					}
					if (surviving) {
						if (surviving.submission) this.savedAdmissions.set(surviving.submission, surviving);
						const agentPath = batch.workerPaths.get(surviving.nativeParentThreadId)?.get(childThreadId);
						const retired = batch.retired.get(surviving.runId);
						await this.dependencies.restore(state, surviving, {
							...recovery,
							agentPath: recovery.agentPath ?? agentPath,
							priorInterruptions: retired ? [...retired, ...recovery.priorInterruptions ?? []] : recovery.priorInterruptions
						}, batch, worker, acknowledged.filter((row) => sameWorker(row, surviving)), registered.get(surviving.runId));
						await this.drain(state);
					} else if (recovery.nativeTurnState !== "completed" && recovery.nativeTurnState !== "failed" && findPendingAssignment(pending, assignment)) defer(assignment);
				}
				for (const [id, rows] of failed) {
					const reserved = savedRows.filter((row) => row.childThreadId === id);
					failed.set(id, mergePositions(mergePositions(priorFailures?.get(id), reserved), rows));
				}
				batch.failed = failed;
				batch.detachedRetries = detachedRetries;
			} while (batch.refresh && active());
			if (!batch.deliveryOnly && active() && this.canRetry(state, batch)) {
				batch.resumeExecution = batch.custody.pauseExecution?.();
				if (!active()) return;
				this.scheduleRetry(state, batch);
			}
		} catch (error) {
			embeddedAgentLog.warn("Native pending assignments remain for reconciliation", { error: formatErrorMessage$1(error) });
		} finally {
			batch.scan = void 0;
			if (!batch.cancelRetry && this.restorations.get(state) === batch) {
				this.retire(state);
				this.dependencies.onSettled(state);
			}
		}
	}
	fact(child) {
		return child.historyOwner ? {
			runId: child.runId,
			childThreadId: child.childThreadId,
			...child.nativeTurnId ? { nativeTurnId: child.nativeTurnId } : {},
			nativeParentThreadId: child.nativeParentThreadId,
			owner: child.historyOwner
		} : void 0;
	}
	enqueue(state, operation) {
		const recorded = (this.writes.get(state) ?? Promise.resolve()).then(operation);
		const pending = recorded.catch((error) => {
			embeddedAgentLog.warn("Native assignment durability could not be updated", { error: formatErrorMessage$1(error) });
		});
		this.writes.set(state, pending);
		pending.then(() => {
			if (this.writes.get(state) === pending) {
				this.writes.delete(state);
				const batch = this.restorations.get(state);
				if (batch) batch.writeRevision++;
			}
			this.dependencies.onSettled(state);
		});
		return recorded;
	}
};
// extensions/codex/src/app-server/native-subagent-cancellation-result.ts
async function collectNativeCancellationResult(params) {
	const registrations = await params.registrations;
	const failed = [...params.results, ...registrations].flatMap((result) => result.status === "rejected" ? [result.reason] : []);
	try {
		params.assertCurrent();
	} catch (error) {
		failed.push(error);
	}
	const pending = [...params.children.values()].some((known) => params.parents.includes(known.parent) && known.pendingTurns.some((turn) => {
		return (turn.modelSource?.owner ?? turn.admittedOwner)?.descendantsCancelled && turn.state !== "completed" && turn.state !== "failed";
	}));
	if (params.hasLateAdmission() || pending) failed.push(/* @__PURE__ */ new Error("Codex descendant admission remains unsettled after cancellation"));
	return params.results.reduce((total, result) => {
		if (result.status === "fulfilled") {
			total.killed += result.value.killed;
			total.cancelledRequesters.push(...result.value.cancelledRequesters);
		}
		return total;
	}, {
		killed: 0,
		cancelledRequesters: [],
		...failed.length ? { errors: failed } : {}
	});
}
// extensions/codex/src/app-server/native-subagent-cancellation-selection.ts
function captureNativeCancellationChildren(children, states, params, matchesOwner) {
	const selectedOwnerChildren = /* @__PURE__ */ new Set();
	const matchesGeneration = (child) => {
		const owner = child.modelExecution?.owner ?? child.directOwner;
		const matches = child.historyOwner?.sessionId === params.sessionId && child.historyOwner?.lifecycleRevision === params.lifecycleRevision || Boolean(owner && matchesOwner(owner));
		if (owner && matches && matchesOwner(owner)) selectedOwnerChildren.add(child);
		return matches;
	};
	return {
		matches: (child) => matchesGeneration(child) || selectedOwnerChildren.has(child),
		selected: [...children].filter((child) => matchesGeneration(child) && states.some((state) => state.parentThreadId === child.parentThreadId) && params.acceptsRequest(child.requestCustody))
	};
}
function captureNativeCancellationSelection(parent, parentStates, childStates, params) {
	const states = [...parentStates];
	const children = [...childStates];
	const matchesOwner = (owner) => owner.requesterAgentId === params.agentId && owner.requesterSessionKey === params.sessionKey && owner.requesterSessionId === params.sessionId && owner.requesterLifecycleRevision === params.lifecycleRevision && params.acceptsRequest(owner.requestCustody);
	if (!parent) return {
		matchesOwner,
		matches: () => false,
		states: []
	};
	const selectedOwners = /* @__PURE__ */ new Map();
	const stableOwners = /* @__PURE__ */ new Set();
	for (const state of states) {
		const owner = [...state.owners.values()].find(matchesOwner);
		if (owner) {
			selectedOwners.set(state, owner);
			stableOwners.add(owner);
			continue;
		}
		const pendingOwner = [...state.pendingRegistrations ?? []].find(matchesOwner);
		if (pendingOwner) selectedOwners.set(state, pendingOwner);
	}
	const statesByThreadId = new Map(states.map((state) => [state.parentThreadId, state]));
	for (const child of children) {
		const owner = child.modelExecution?.owner ?? child.directOwner;
		const state = statesByThreadId.get(child.parentThreadId);
		if (state && owner && matchesOwner(owner) && params.acceptsRequest(child.requestCustody)) {
			selectedOwners.set(state, owner);
			stableOwners.add(owner);
		}
	}
	const hasSelectedOwner = (state) => {
		const owner = selectedOwners.get(state);
		return Boolean(owner && matchesOwner(owner) && (stableOwners.has(owner) || state.pendingRegistrations?.has(owner) || owner.descendantsCancelled));
	};
	const matches = (state) => {
		if (state.agentId || state.historyOwner) return state.agentId === params.agentId && state.requesterSessionKey === params.sessionKey && state.historyOwner?.sessionId === params.sessionId && state.historyOwner?.lifecycleRevision === params.lifecycleRevision || hasSelectedOwner(state);
		return state.preparing === true && hasSelectedOwner(state);
	};
	if (!matches(parent)) {
		embeddedAgentLog.warn("Codex descendant cancellation requester generation mismatch", {
			agentMatches: parent.agentId === params.agentId,
			sessionKeyMatches: parent.requesterSessionKey === params.sessionKey,
			sessionIdMatches: parent.historyOwner?.sessionId === params.sessionId,
			lifecycleMatches: parent.historyOwner?.lifecycleRevision === params.lifecycleRevision,
			registeredHistoryPresent: parent.historyOwner !== void 0,
			registeredLifecyclePresent: parent.historyOwner?.lifecycleRevision !== void 0,
			requestedLifecyclePresent: params.lifecycleRevision !== void 0,
			preparing: parent.preparing === true,
			activeOwnerCount: parent.owners.size,
			pendingOwnerCount: parent.pendingRegistrations?.size ?? 0
		});
		throw new Error("Codex descendant cancellation requester generation changed");
	}
	return {
		matchesOwner,
		matches,
		states: states.filter(matches)
	};
}
// extensions/codex/src/app-server/native-subagent-cancellation-wait.ts
async function waitForNativeCancellationWork(client, work, deadline) {
	const remaining = deadline - performance.now();
	if (remaining <= 0) throw new Error("Codex descendant cancellation did not settle before its deadline");
	const interrupted = createDeferred$1();
	const timer = setTimeout(() => interrupted.reject(/* @__PURE__ */ new Error("Codex descendant cancellation did not settle before its deadline")), remaining);
	const releaseClose = client.addCloseHandler(() => interrupted.reject(/* @__PURE__ */ new Error("Codex client closed during descendant cancellation")));
	try {
		return await Promise.race([work, interrupted.promise]);
	} finally {
		clearTimeout(timer);
		releaseClose();
	}
}
// extensions/codex/src/app-server/native-subagent-close-owner.ts
var CodexNativeSubagentCloseOwner = class {
	constructor(client, callbacks) {
		this.client = client;
		this.callbacks = callbacks;
		this.calls = /* @__PURE__ */ new WeakMap();
	}
	bind(state, turnId) {
		this.prune(state);
		for (const [key, call] of this.calls.get(state) ?? []) if (call.completionObserved && call.turnId === turnId) this.completeChildClose(state, key, call).catch((error) => logRecoveryFailure(state.parentThreadId, error));
	}
	clear(state) {
		this.calls.delete(state);
	}
	hasPending(state) {
		return [...this.calls.get(state)?.values() ?? []].some((call) => call.settlement !== void 0);
	}
	settlements(state) {
		return [...this.calls.get(state)?.values() ?? []].flatMap((call) => call.settlement ? [call.settlement] : []);
	}
	async observe(notification, state) {
		const params = isJsonObject(notification.params) ? notification.params : void 0;
		const item = isJsonObject(params?.item) ? params.item : void 0;
		const turnId = readStringField(params, "turnId");
		const itemId = readStringField(item, "id");
		const senderThreadId = readStringField(item, "senderThreadId");
		if (!turnId || !itemId || readStringField(params, "threadId") !== state.parentThreadId || senderThreadId !== void 0 && senderThreadId !== state.parentThreadId || this.callbacks.isParentRetired(state)) return;
		let calls = this.calls.get(state);
		if (!calls) {
			calls = /* @__PURE__ */ new Map();
			this.calls.set(state, calls);
		}
		const key = `${turnId}\0${itemId}`;
		const childThreadIds = new Set(readNativeSubagentThreadIds(item?.receiverThreadIds));
		if (notification.method === "item/started") {
			if (calls.has(key)) return;
			const owners = new Set([...state.owners.values()].filter((owner) => !owner.turnId || owner.turnId === turnId));
			if (owners.size === 0) return;
			const targets = [];
			for (const childThreadId of childThreadIds) {
				const known = this.callbacks.knownChild(childThreadId);
				if (known?.parent !== state || known.pendingTurns.length > 0) continue;
				targets.push({
					childThreadId,
					runId: known.assignment.runId,
					nativeTurnId: known.turnId,
					childState: this.callbacks.currentChild(childThreadId),
					forget: this.callbacks.captureForget?.(childThreadId).catch((error) => {
						logRecoveryFailure(childThreadId, error);
					})
				});
			}
			calls.set(key, {
				turnId,
				owners,
				targets
			});
			return;
		}
		const call = calls.get(key);
		if (!call || call.targets.some((target) => !childThreadIds.has(target.childThreadId)) || childThreadIds.size !== call.targets.length) return;
		call.completionObserved = true;
		await this.completeChildClose(state, key, call);
	}
	prune(state) {
		const calls = this.calls.get(state);
		if (!calls) return;
		for (const [key, call] of calls) {
			if (call.settlement) continue;
			if (!this.hasCallOwner(state, call, true)) calls.delete(key);
		}
	}
	async retireChild(state, childState, releaseSubscription) {
		const known = this.callbacks.knownChild(childState.childThreadId);
		if (!this.callbacks.isRegisteredChild(childState) || childState.parentThreadId !== state.parentThreadId || !this.callbacks.isParentRetired(state) && (!this.callbacks.isParentCurrent(state) || this.callbacks.currentChild(childState.childThreadId) !== childState || known?.parent !== state || known.assignment.runId !== childState.runId)) return;
		if (childState.pendingCompletion && !this.callbacks.isParentRetired(state)) {
			childState.subscriptionClosed = true;
			releaseNativeDirectChild(childState);
			this.callbacks.clearRecoveryTimers(childState);
			releaseSubscription?.();
			this.callbacks.releaseClientRetentionIfIdle();
			return;
		}
		if (!childState.terminal) {
			childState.terminal = true;
			if (known?.parent === state && known.assignment.runId === childState.runId) {
				known.assignment.terminal = true;
				known.assignment.nativeTurnId = childState.nativeTurnId;
			}
			this.callbacks.markTerminalThread(childState.childThreadId, state.parentThreadId);
		}
		childState.pendingCompletion = void 0;
		childState.subscriptionClosed = true;
		this.callbacks.unregisterChild(childState);
		releaseSubscription?.();
	}
	retireReceiver(receiver, releaseSubscription) {
		const threadId = receiver.assignment.childThreadId;
		if (this.callbacks.isParentRetired(receiver.parent) && this.callbacks.knownChild(threadId) === receiver && !this.callbacks.currentChild(threadId)) releaseSubscription();
	}
	hasCallOwner(state, call, allowUnbound) {
		return [...state.owners.values()].some((owner) => call.owners.has(owner) && (owner.turnId === call.turnId || allowUnbound && !owner.turnId));
	}
	completeChildClose(state, key, call) {
		if (call.settlement) return call.settlement;
		if (!this.callbacks.isParentCurrent(state) || !this.hasCallOwner(state, call, false)) return Promise.resolve();
		call.settlement = this.confirmChildClose(state, key, call);
		return call.settlement;
	}
	async confirmChildClose(state, key, call) {
		const isCurrent = () => this.callbacks.isParentCurrent(state) && this.calls.get(state)?.get(key) === call;
		const isTargetCurrent = (target) => {
			const known = this.callbacks.knownChild(target.childThreadId);
			const childState = this.callbacks.currentChild(target.childThreadId);
			return known?.parent === state && known.assignment.runId === target.runId && known.turnId === target.nativeTurnId && known.pendingTurns.length === 0 && (childState === void 0 || childState === target.childState);
		};
		let retiring = false;
		try {
			const forgetters = await Promise.all(call.targets.map((target) => Promise.resolve(target.forget)));
			if (!isCurrent()) return;
			const loaded = await this.client.request("thread/loaded/list", {}, { timeoutMs: 1e4 });
			if (!isCurrent()) return;
			if (!isJsonObject(loaded) || loaded.nextCursor !== null || !Array.isArray(loaded.data) || !loaded.data.every((id) => typeof id === "string" && id.trim() !== "")) return;
			for (const [index, target] of call.targets.entries()) {
				const childState = this.callbacks.currentChild(target.childThreadId);
				if (loaded.data.includes(target.childThreadId) || !isTargetCurrent(target)) continue;
				const forget = forgetters[index];
				if (childState) {
					retiring = true;
					await this.retireChild(state, childState, forget);
					if (!isCurrent()) return;
				} else forget?.();
			}
		} catch (error) {
			embeddedAgentLog.warn("Failed to confirm Codex native subagent close", {
				parentThreadId: state.parentThreadId,
				error: formatErrorMessage$1(error)
			});
			if (retiring) throw error;
		} finally {
			if (this.calls.get(state)?.get(key) === call) this.calls.get(state)?.delete(key);
			this.prune(state);
			this.callbacks.pruneParent(state);
		}
	}
};
function isCodexNativeSubagentCloseNotification(notification) {
	if (notification.method !== "item/started" && notification.method !== "item/completed") return false;
	const params = isJsonObject(notification.params) ? notification.params : void 0;
	const item = isJsonObject(params?.item) ? params.item : void 0;
	return readStringField(item, "type") === "collabAgentToolCall" && normalizeIdentifier(readStringField(item, "tool")) === "closeagent";
}
// extensions/codex/src/app-server/native-subagent-completion-delivery.ts
var CodexNativeSubagentCompletionDelivery = class {
	constructor(dependencies) {
		this.dependencies = dependencies;
		this.waitingForReceipt = /* @__PURE__ */ new Set();
		this.deliveries = /* @__PURE__ */ new Map();
	}
	reserveDelivery(child) {
		const queue = this.deliveries.get(child.childThreadId) ?? /* @__PURE__ */ new Set();
		queue.add(child);
		this.deliveries.set(child.childThreadId, queue);
		return queue.values().next().value;
	}
	deliveryReadiness(child) {
		if (this.reserveDelivery(child) === child) return "ready";
		child.completionCustody?.settleExecution();
		return "waiting";
	}
	deliverPending(state, child) {
		if (!child.pendingCompletion || !this.isCurrent(state, child)) return Promise.resolve();
		const registration = this.registration(state, child);
		if (!registration) {
			if (!child.cancellationRequested) this.dependencies.unregisterChild(child);
			return Promise.resolve();
		}
		child.completionDelivery ??= registerAgentHarnessCompletion(registration);
		if (!state.owners.size && !this.dependencies.isParentThreadRetained(state.parentThreadId) && !state.preparing && !this.dependencies.hasRestoration(state, child.childThreadId)) this.reserveDelivery(child);
		return child.completionDelivery.complete(child.pendingCompletion).then(() => {
			if (this.waitingForReceipt.has(child)) registration.settleExecution();
		});
	}
	async join(child) {
		await child.completionDelivery?.waitForDelivery();
	}
	canSettleEarly(runId) {
		const child = this.dependencies.children.get(runId);
		if (!child || child.terminal || child.settledWithoutCompletion) return false;
		return child.nativeTurnId ? child.nativeTurnState === "active" : !child.recoverInitialAssignment && Boolean(child.completionCustody?.isCurrent());
	}
	applyReceipts(state, runIds) {
		for (const runId of runIds) {
			const child = this.dependencies.children.get(runId);
			const deliveryParent = child && this.dependencies.parents.get(child.parentThreadId);
			if (!child || !child.pendingCompletion && !this.canSettleEarly(runId) || !deliveryParent || !this.isCurrent(state, child) || this.dependencies.retiredParents.has(deliveryParent)) continue;
			if (deliveryParent !== state) {
				if (!state.requesterSessionKey || state.requesterSessionKey !== deliveryParent.requesterSessionKey) continue;
				try {
					assertHistoryOwnerMatchesRegistration(child.historyOwner, state.historyOwner, child.nativeParentThreadId, true);
				} catch {
					continue;
				}
			}
			const registration = this.registration(deliveryParent, child);
			if (registration) {
				child.completionDelivery ??= registerAgentHarnessCompletion(registration);
				child.completionDelivery.consume();
			}
		}
		this.resumeWaiting(state);
	}
	resumeWaiting(state) {
		if (!this.waitingForReceipt.size) return;
		for (const child of this.pendingChildren(state)) if (this.waitingForReceipt.has(child) && (!this.dependencies.hasRestoration(state, child.childThreadId) || !child.deliveryReceipts.awaitingReceipt(child.runId, child.childThreadId, true))) {
			this.waitingForReceipt.delete(child);
			this.deliverPending(state, child);
		}
	}
	deliverDetached(state) {
		for (const child of this.pendingChildren(state)) this.deliverPending(state, child);
	}
	*pendingChildren(state) {
		const children = this.dependencies.children;
		const ids = state.restoredRunIds ? /* @__PURE__ */ new Set([...state.restoredRunIds, ...children.keys()]) : children.keys();
		for (const id of ids) {
			const child = children.get(id);
			if (child?.parentThreadId === state.parentThreadId && child.pendingCompletion) yield child;
		}
	}
	reset(child) {
		if (child.completionDelivery?.isConsumed()) return;
		child.completionDelivery?.release();
		child.completionDelivery = void 0;
	}
	release(child) {
		this.waitingForReceipt.delete(child);
		child.completionCustody?.release();
		child.completionDelivery?.release();
		const queue = this.deliveries.get(child.childThreadId);
		const head = queue?.values().next().value;
		if (!queue?.delete(child)) return;
		const next = queue.values().next().value;
		if (!next) this.deliveries.delete(child.childThreadId);
		else if (head === child) {
			const parent = this.dependencies.parents.get(next.parentThreadId);
			if (parent) this.deliverPending(parent, next);
		}
	}
	isCurrent(state, child) {
		return this.dependencies.children.get(child.runId) === child && this.dependencies.parents.get(state.parentThreadId) === state && !this.dependencies.retiredParents.has(state);
	}
	hasHistoryOwner(state, child) {
		if (child.completionCustody && !child.completionCustody.isCurrent()) return false;
		try {
			state.assignmentStore?.assertCurrent();
			assertHistoryOwnerMatchesRegistration(child.historyOwner, state.historyOwner, child.nativeParentThreadId, state.historyOwner !== void 0);
			return true;
		} catch (error) {
			embeddedAgentLog.warn("Holding native completion with unresolved history owner", {
				childThreadId: child.childThreadId,
				error: formatErrorMessage$1(error)
			});
			return false;
		}
	}
	registration(state, child) {
		const scope = state.completionScope;
		if (!scope || !state.requesterSessionKey) return;
		const completionCustody = child.completionCustody;
		return {
			scope,
			assignmentId: child.nativeTurnId ? codexNativeSubagentRunId(child.childThreadId, child.nativeTurnId) : child.runId,
			isCurrent: () => this.isCurrent(state, child),
			readiness: () => {
				if (child.cancellationRequested) return "blocked";
				if (!this.hasHistoryOwner(state, child)) return "unavailable";
				if (state.owners.size || this.dependencies.isParentThreadRetained(state.parentThreadId)) return "waiting";
				const recovering = this.dependencies.hasRestoration(state, child.childThreadId);
				if (child.deliveryReceipts.awaitingReceipt(child.runId, child.childThreadId, recovering)) {
					if (!recovering) return "unavailable";
					this.waitingForReceipt.add(child);
					return "waiting";
				}
				return this.deliveryReadiness(child);
			},
			observeConsumption: async (assertCurrent) => {
				const consumed = await this.dependencies.settleNestedCompletion(state, child, () => {
					assertCurrent();
					if (completionCustody && !completionCustody.isCurrent()) throw new Error("Native completion acknowledgement is no longer current.");
				});
				if (!consumed) {
					assertCurrent();
					if (this.hasHistoryOwner(state, child)) this.dependencies.releaseClientRetentionIfIdle();
				}
				return consumed;
			},
			deliver: (completion, assertCurrent) => {
				const completionIdentity = readCodexNativeSubagentRunId(child.runId)?.turnId ? child.runId : child.nativeTurnId ? codexNativeSubagentRunId(completion.childThreadId, child.nativeTurnId) : completion.childThreadId;
				return this.dependencies.deliver({
					scope,
					completionCustody,
					isSourceSessionAdmissionAllowed: () => {
						try {
							assertCurrent();
							return this.hasHistoryOwner(state, child);
						} catch {
							return false;
						}
					},
					childSessionKey: child.runId,
					childSessionId: completion.childThreadId,
					announceId: `codex-native:${child.nativeParentThreadId}:${completionIdentity}:${completion.status}`,
					announceType: "Subagent",
					taskLabel: "Subagent",
					status: completion.status,
					statusLabel: completion.statusLabel,
					result: completion.result,
					replyInstruction: "Use the Codex native subagent result to continue or wrap up the parent task. If this is a Discord/channel session, send the visible response with the message tool instead of only writing a transcript final answer. Reply in your normal assistant voice and do not expose internal notification markup."
				});
			},
			retire: async (outcome, assertCurrent) => {
				if (outcome === "undelivered") await this.dependencies.abandon(state, child, assertCurrent);
				else if (outcome === "consumed") {
					child.pendingCompletion = void 0;
					this.applyReceipts(state, child.deliveryReceipts.confirmDelivery(child.runId));
				}
				this.dependencies.unregisterChild(child);
			},
			settleExecution: () => completionCustody?.settleExecution(),
			onError: (error) => embeddedAgentLog.warn("Native completion remains pending", {
				childThreadId: child.childThreadId,
				error: formatErrorMessage$1(error)
			})
		};
	}
};
// extensions/codex/src/app-server/native-subagent-delivery-receipts.ts
function buildCodexNativeSubagentAgentPathKey(parentThreadId, agentPath) {
	return `${parentThreadId}\0${agentPath}`;
}
function registerCodexNativeSubagentReceiptAlias(params) {
	const { state, childThreadId, agentPath, known, aliases } = params;
	if (known?.parent !== state) return [];
	const key = buildCodexNativeSubagentAgentPathKey(state.parentThreadId, agentPath);
	const existingChild = aliases.get(key);
	if (existingChild && existingChild !== childThreadId) {
		embeddedAgentLog.warn("Ignoring conflicting Codex native subagent agent path", {
			parentThreadId: state.parentThreadId,
			agentPath,
			existingChildThreadId: existingChild,
			attemptedChildThreadId: childThreadId
		});
		return [];
	}
	aliases.set(key, childThreadId);
	known.agentPaths.add(agentPath);
	return known.deliveryReceipts.addAlias(childThreadId, agentPath);
}
var CodexNativeSubagentDeliveryReceipts = class CodexNativeSubagentDeliveryReceipts {
	constructor() {
		this.mailClaims = /* @__PURE__ */ new Map();
		this.seen = /* @__PURE__ */ new Set();
		this.pending = [];
		this.positions = /* @__PURE__ */ new Map();
	}
	awaitsRetirement(position) {
		const saved = position.saved;
		if (!saved?.nativeTurnId) return false;
		for (const other of this.positions.values()) {
			const peer = other.saved;
			if (!peer?.nativeTurnId || peer.childThreadId !== saved.childThreadId || peer.nativeTurnId === saved.nativeTurnId || saved.predecessorNativeTurnId === peer.nativeTurnId || peer.predecessorNativeTurnId === saved.nativeTurnId) continue;
			if (!saved.predecessorNativeTurnId && !peer.predecessorNativeTurnId && peer.successorClaim !== "interrupted") continue;
			if (peer.successorClaim === "none") continue;
			const order = position.verifiedOrder;
			const prior = other.verifiedOrder;
			if (!order || !prior || order.runs !== prior.runs) return true;
			if (peer.successorClaim === "interrupted" && prior.rank < order.rank) return true;
		}
		return false;
	}
	awaitingInitial(position) {
		const child = position.unboundChild;
		if (child && !position.outcome) {
			for (const entry of this.positions.values()) if (entry.outcome?.result === void 0 && entry.paths.has(child)) return true;
		}
		return false;
	}
	awaitingReceipt(runId, childThreadId, recovering) {
		const position = this.positions.get(runId);
		const result = position?.outcome?.result;
		if (!position?.canonicalRunId || result === void 0) return false;
		if (this.awaitsRetirement(position)) return true;
		return this.pending.some(({ agentPath, awaitingAlias, candidates, result: expected }) => expected === result && candidates?.includes(position) && (position.paths.has(agentPath) || recovering && awaitingAlias && ![...position.paths].some((path) => path.startsWith("/"))) && candidates.some((peer) => peer !== position && (peer.canonicalRunId || peer.unboundChild === childThreadId) && (position.canRestoreAlone || peer.canRestoreAlone) && peer.paths.has(childThreadId)));
	}
	received(runId) {
		return this.positions.get(runId)?.outcome?.received === true;
	}
	confirmDelivery(runId) {
		const outcome = this.positions.get(runId)?.outcome;
		if (outcome?.result === void 0 || outcome.confirmedResults.has(outcome.result)) return [];
		outcome.confirmedResults.add(outcome.result);
		return this.match();
	}
	pendingPeers(runId, recoveredResult) {
		const position = this.positions.get(runId);
		const peers = /* @__PURE__ */ new Set();
		const current = position?.outcome?.result ?? receiptResultKey(recoveredResult);
		for (const receipt of this.pending) {
			const { agentPath, candidates } = receipt;
			if (!position || !candidates || !canMatchReceipt(receipt, current)) continue;
			const named = candidates.filter((entry) => entry.paths.has(agentPath));
			const matches = named.length ? named : candidates;
			if (!matches.includes(position)) continue;
			for (const other of matches) {
				if (other === position || !canMatchReceipt(receipt, other.outcome?.result)) continue;
				peers.add(other.runId);
				if (other.canonicalRunId) peers.add(other.canonicalRunId);
			}
		}
		return peers;
	}
	hasUnboundWait(childThreadId) {
		return !this.positions.has(codexNativeSubagentRunId(childThreadId)) && this.pending.some(({ candidates }) => candidates?.some((entry) => entry.unboundChild === childThreadId && !entry.outcome));
	}
	bindInitialTurn(childThreadId, runId) {
		const saved = this.positions.get(runId);
		if (!saved || this.positions.has(codexNativeSubagentRunId(childThreadId))) return;
		for (const receipt of this.pending) receipt.candidates = receipt.candidates?.map((entry) => entry.unboundChild === childThreadId && !entry.outcome ? saved : entry);
	}
	retainUnresolved() {
		const next = new CodexNativeSubagentDeliveryReceipts();
		for (const [id, position] of this.positions) if (!position.outcome) next.positions.set(id, position);
		const unresolved = new Set(next.positions.values());
		for (const [path, claims] of this.mailClaims) {
			for (const claim of claims.values()) if (claim.wait.state === "pending") claim.wait.state = "owed";
			if ([...unresolved].some((position) => position.paths.has(path))) next.mailClaims.set(path, new Map(claims));
		}
		for (const receipt of this.pending) {
			const group = receipt.policy?.group;
			if (group) group.open = false;
			for (const wait of group?.waits ?? []) if (wait.state === "pending") wait.state = "owed";
			const candidates = receipt.candidates ?? [...unresolved].filter((position) => position.paths.has(receipt.agentPath));
			if (candidates.some((position) => unresolved.has(position) || next.awaitingInitial(position))) next.pending.push({
				...receipt,
				candidates,
				awaitingAlias: receipt.awaitingAlias && "reserved"
			});
			else if (!candidates.length && unresolved.size && receipt.agentPath.startsWith("/")) next.pending.push({
				...receipt,
				candidates: [...unresolved],
				requiresResult: true,
				awaitingAlias: "reserved"
			});
		}
		return next;
	}
	reserve(assignments, verifiedRunIds) {
		const previous = new Map(this.positions);
		for (const position of this.positions.values()) {
			const canonical = position.canonicalRunId;
			if (!position.outcome && canonical && !previous.has(canonical)) previous.set(canonical, position);
		}
		const order = /* @__PURE__ */ new Map();
		const saved = assignments.map((row, index) => {
			const { runId, childThreadId, nativeTurnId } = row;
			const position = previous.get(runId) ?? {
				runId,
				paths: /* @__PURE__ */ new Set([childThreadId])
			};
			if (nativeTurnId) {
				position.canRestoreAlone ||= row.canRestoreAlone;
				position.canonicalRunId = codexNativeSubagentRunId(childThreadId, nativeTurnId);
				position.unboundChild = void 0;
			} else if (hasGenericRunId(row)) position.unboundChild = childThreadId;
			for (const path of row.agentPaths ?? []) position.paths.add(path);
			const previousClaim = position.saved?.nativeTurnId === nativeTurnId ? position.saved?.successorClaim : void 0;
			position.saved = {
				...row,
				successorClaim: row.successorClaim ?? previousClaim
			};
			order.set(position, index);
			return {
				runId,
				position
			};
		});
		const next = /* @__PURE__ */ new Map();
		let cursor = 0;
		const appendThrough = (index) => {
			while (cursor <= index) {
				const { runId, position } = saved[cursor++];
				next.set(runId, position);
			}
		};
		for (const [runId, position] of this.positions) {
			const index = order.get(position);
			if (index !== void 0) appendThrough(index);
			else if (position.outcome) {
				position.saved = void 0;
				next.set(runId, position);
			}
		}
		appendThrough(saved.length - 1);
		if (verifiedRunIds?.length) {
			const ranks = new Map(verifiedRunIds.map((id, i) => [id, i]));
			const rank = (p) => ranks.get(p.runId) ?? (p.canonicalRunId ? ranks.get(p.canonicalRunId) : void 0);
			const positions = new Set(next.values());
			for (const receipt of this.pending) {
				const candidates = receipt.candidates;
				if (candidates) {
					const ranked = candidates.filter((p) => rank(p) !== void 0).toSorted((a, b) => rank(a) - rank(b));
					for (const position of ranked) positions.add(position);
					let i = 0;
					receipt.candidates = candidates.map((p) => rank(p) !== void 0 ? ranked[i++] : p);
				}
			}
			for (const position of positions) {
				const index = rank(position);
				if (index !== void 0) position.verifiedOrder = {
					runs: verifiedRunIds,
					rank: index
				};
			}
		}
		this.positions = next;
		return this.match();
	}
	observe(receipts, canSettleEarly, policy) {
		const exactWait = policy?.explicitWait ? policy.group?.waits[0] : void 0;
		if (exactWait && exactWait.state !== "ordinary" && receipts.some((receipt) => receipt.result === void 0)) recordNativeWaitResults(exactWait, receipts);
		for (const { id, agentPath, result, statusResult } of receipts) {
			if (this.seen.has(id)) continue;
			this.seen.add(id);
			if (exactWait && exactWait.state !== "ordinary" && statusResult !== void 0) {
				const key = receiptResultKey(statusResult);
				const matches = [...new Set(this.positions.values())].filter((position) => position.paths.has(agentPath) && canMatchReceipt({ result: key }, position.outcome?.result));
				if (matches.length === 1) this.claim(agentPath, key, matches[0], exactWait);
			}
			const positions = agentPath.startsWith("/") ? [...this.positions.values()] : void 0;
			const awaitingAlias = positions !== void 0 && !positions.some((entry) => entry.paths.has(agentPath));
			const receipt = {
				policy,
				agentPath,
				awaitingAlias: awaitingAlias ? "open" : void 0,
				candidates: awaitingAlias ? positions : void 0,
				requiresResult: awaitingAlias,
				result: receiptResultKey(result)
			};
			this.pending.push(receipt);
		}
		return this.match(canSettleEarly);
	}
	record(runId, paths, result) {
		return this.track(runId, paths, result);
	}
	track(runId, paths, result) {
		const position = this.positions.get(runId) ?? {
			runId,
			paths: /* @__PURE__ */ new Set()
		};
		for (const path of paths) position.paths.add(path);
		const outcome = position.outcome ??= {
			received: false,
			confirmedResults: /* @__PURE__ */ new Set()
		};
		if (result !== void 0) outcome.result = receiptResultKey(result);
		this.positions.set(runId, position);
		const matched = this.match();
		return outcome.received ? [.../* @__PURE__ */ new Set([...matched, runId])] : matched;
	}
	dropInterrupted(runId) {
		const position = this.positions.get(runId);
		if (!position) return;
		this.positions.delete(runId);
		for (const receipt of this.pending) if (receipt.candidates?.includes(position)) receipt.candidates = receipt.candidates.filter((entry) => entry !== position);
	}
	resumeAssignment(runId, pendingRunIds) {
		for (const pendingRunId of pendingRunIds) this.positions.delete(pendingRunId);
		return this.track(runId, []);
	}
	addAlias(threadId, agentPath) {
		const positions = new Set(this.positions.values());
		for (const receipt of this.pending) if (receipt.agentPath === agentPath) {
			if (receipt.awaitingAlias) {
				if (!receipt.candidates?.some((position) => position.paths.has(threadId))) receipt.candidates = receipt.awaitingAlias === "open" ? void 0 : [];
				receipt.awaitingAlias = void 0;
			}
			for (const candidate of receipt.candidates ?? []) positions.add(candidate);
		}
		for (const position of positions) if (position.paths.has(threadId)) position.paths.add(agentPath);
		return this.match();
	}
	refresh() {
		for (const [path, claims] of this.mailClaims) {
			for (const [result, claim] of claims) if (claim.wait.state === "ordinary") claims.delete(result);
			if (!claims.size) this.mailClaims.delete(path);
		}
		return this.match();
	}
	claim(path, result, position, wait) {
		const claims = this.mailClaims.get(path) ?? /* @__PURE__ */ new Map();
		this.mailClaims.set(path, claims);
		claims.set(result, {
			identity: position.identity ??= Symbol("native receipt assignment"),
			wait
		});
	}
	disposition(receipt, position) {
		const policy = receipt.policy;
		if (!policy) return "confirm";
		const group = policy.group;
		if (!group?.open && !group?.waits.length && (policy.explicitWait || !this.mailClaims.size)) return "confirm";
		for (const path of position.paths) {
			const claim = this.mailClaims.get(path)?.get(receipt.result);
			if (!claim || claim.wait.state === "ordinary" || waitTarget(claim.wait, position.paths, receipt.result) === false || policy.explicitWait && !group?.waits.includes(claim.wait)) continue;
			if (claim.identity !== position.identity || claim.wait.state === "owed") return "discard";
			if (claim.wait.state === "pending" && !policy.explicitWait) return "hold";
		}
		let held = Boolean(group?.open);
		for (const wait of group?.waits ?? []) {
			if (wait.state === "ordinary") continue;
			const target = policy.explicitWait ? receipt.agentPath : waitTarget(wait, position.paths, receipt.result);
			if (target === false) continue;
			if (target) this.claim(target, receipt.result, position, wait);
			if (wait.state === "owed") return "discard";
			held ||= wait.state === "pending";
		}
		return held ? "hold" : "confirm";
	}
	match(canSettleEarly) {
		const received = [];
		if (this.pending.length === 0) return received;
		const live = /* @__PURE__ */ new Map();
		for (const [id, position] of this.positions) live.set(position, id);
		for (let index = 0; index < this.pending.length;) {
			const receipt = this.pending[index];
			const matches = (receipt.candidates ?? [...live.keys()]).filter((position) => position.paths.has(receipt.agentPath));
			if (receipt.awaitingAlias === "open" && !matches.length) {
				index += 1;
				continue;
			}
			receipt.requiresResult ||= matches.length > 1;
			if (matches.some(({ outcome }) => outcome?.confirmedResults.has(receipt.result))) {
				this.pending.splice(index, 1);
				continue;
			}
			const eligible = matches.filter(({ outcome }) => canMatchReceipt(receipt, outcome?.result));
			const match = eligible[0];
			const id = match && live.get(match);
			receipt.requiresResult ||= Boolean(match && !match.outcome || canSettleEarly && (!id || !canSettleEarly(id)));
			if (receipt.requiresResult && receipt.result === void 0) {
				this.pending.splice(index, 1);
				continue;
			}
			if (match && (match.outcome?.result === void 0 || eligible.length > 1)) receipt.candidates ??= eligible;
			if (match && this.awaitsRetirement(match)) {
				index++;
				continue;
			}
			if (match?.canonicalRunId && eligible.some((entry) => entry.canRestoreAlone) && eligible.some((entry) => entry !== match && entry.canonicalRunId && (!match.verifiedOrder || entry.verifiedOrder?.runs !== match.verifiedOrder.runs))) {
				index++;
				continue;
			}
			if (!id && match && (this.awaitingInitial(match) || eligible.some((p) => live.has(p) && !p.outcome))) {
				index += 1;
				continue;
			}
			if (receipt.candidates && (match ? !id : !receipt.candidates.some((position) => live.has(position)))) {
				this.pending.splice(index, 1);
				continue;
			}
			if (!match || !id) {
				index++;
				continue;
			}
			const outcome = match.outcome;
			const unresolved = !outcome || outcome.result === void 0 && receipt.requiresResult;
			const disposition = outcome?.received || unresolved && eligible.length !== 1 ? "confirm" : this.disposition(receipt, match);
			if (disposition === "hold") receipt.candidates = [match];
			if (disposition === "hold" || disposition !== "discard" && unresolved) {
				index++;
				continue;
			}
			this.pending.splice(index, 1);
			if (disposition === "confirm" && outcome) {
				outcome.confirmedResults.add(receipt.result);
				if (!outcome.received) {
					outcome.received = true;
					received.push(id);
				}
			}
		}
		return received;
	}
};
function observeCodexNativeSubagentDeliveryReceipts(params) {
	const { state, notification, knownChildren, applyReceipts, captureWaits } = params;
	const trackers = /* @__PURE__ */ new Set([state.deliveryReceipts]);
	for (const known of knownChildren) if (known.parent === state) trackers.add(known.deliveryReceipts);
	for (const tracker of trackers) applyReceipts(tracker.observe(notification.receipts, (runId) => notification.completions.length === 0 && params.canSettleEarly(runId), notification.receipts.length ? {
		explicitWait: params.explicitWait,
		group: captureWaits?.(tracker, () => applyReceipts(tracker.refresh()))
	} : void 0));
}
function canMatchReceipt(receipt, result) {
	return result === void 0 || result === receipt.result;
}
function receiptResultKey(result) {
	return result?.replace(/\s+/g, " ").trim();
}
function recordNativeWaitResults(wait, receipts) {
	wait.results = new Map(receipts.map(({ agentPath, result, statusResult }) => [agentPath, result ?? statusResult ?? wait.results?.get(agentPath)]));
}
function waitTarget(wait, paths, result) {
	const receivers = wait.results ?? wait.targets;
	if (!receivers) return;
	for (const path of paths) {
		if (!receivers.has(path)) continue;
		if (!wait.results) return path;
		const expected = wait.results.get(path);
		if (expected !== void 0 && receiptResultKey(expected) === result) return path;
		if (expected === void 0 && wait.state === "pending") return;
	}
	return false;
}
// extensions/codex/src/app-server/native-subagent-notification.ts
const NATIVE_SUBAGENT_NOTIFICATION_METHODS = /* @__PURE__ */ new Set([
	"thread/started",
	"thread/closed",
	"thread/status/changed",
	"turn/started",
	"turn/completed",
	"item/agentMessage/delta",
	"item/reasoning/summaryTextDelta",
	"item/started",
	"item/completed",
	"rawResponseItem/completed"
]);
const CODEX_SUBAGENT_NOTIFICATION_START = "<subagent_notification>";
const CODEX_SUBAGENT_NOTIFICATION_END = "</subagent_notification>";
function extractCodexNativeSubagentCompletions(item) {
	if (item.role !== "user") return [];
	const content = item.content;
	const metadata = item.internal_chat_message_metadata_passthrough;
	const kinds = isJsonObject(metadata) ? metadata.content_item_kinds : void 0;
	if (item.type !== "message" || !Array.isArray(content) || !Array.isArray(kinds) || content.length !== kinds.length) return [];
	return content.flatMap((entry, index) => {
		if (kinds[index] !== "multi_agent.subagent_notification" || !isJsonObject(entry) || entry.type !== "input_text") return [];
		const text = readStringField(entry, "text")?.trim();
		if (!text?.startsWith(CODEX_SUBAGENT_NOTIFICATION_START) || !text.endsWith(CODEX_SUBAGENT_NOTIFICATION_END)) return [];
		let payload;
		try {
			payload = JSON.parse(text.slice(23, -24).trim());
		} catch {
			return [];
		}
		if (!isJsonObject(payload)) return [];
		const agentPath = readStringField(payload, "agent_path")?.trim();
		const completion = readCompletionStatus(payload.status);
		return agentPath && completion ? [{
			agentPath,
			...completion
		}] : [];
	});
}
function readCodexNativeSubagentNotification(notification) {
	const params = isJsonObject(notification.params) ? notification.params : void 0;
	const item = isJsonObject(params?.item) ? params.item : void 0;
	const completions = item && notification.method === "rawResponseItem/completed" ? extractCodexNativeSubagentCompletions(item) : [];
	const receipts = [];
	const addReceipt = (agentPath, result, statusResult) => {
		receipts.push({
			id: `${notification.method}:${readStringField(item, "id") ?? JSON.stringify(item)}:${agentPath}`,
			agentPath,
			result,
			...statusResult !== void 0 ? { statusResult } : {}
		});
	};
	if (notification.method === "item/completed" && item?.type === "collabAgentToolCall" && item.tool === "wait" && (item.status === "completed" || item.status === "failed") && item.senderThreadId === params?.threadId && Array.isArray(item.receiverThreadIds) && isJsonObject(item.agentsStates)) {
		const receivers = new Set(item.receiverThreadIds);
		for (const [threadId, state] of Object.entries(item.agentsStates)) if (receivers.has(threadId) && isJsonObject(state) && [
			"completed",
			"errored",
			"shutdown",
			"notFound"
		].includes(readStringField(state, "status") ?? "")) {
			const message = readStringField(state, "message");
			const status = state.status;
			addReceipt(threadId, message, message === void 0 ? readCompletionStatus(status === "completed" ? { completed: null } : status === "notFound" ? "not_found" : status)?.result : void 0);
		}
	} else if (notification.method === "rawResponseItem/completed" && item?.type === "agent_message") {
		const author = readStringField(item, "author");
		const recipient = readStringField(item, "recipient");
		const content = item.content;
		if (author && recipient && Array.isArray(content) && content.length === 1) {
			const part = content[0];
			const text = isJsonObject(part) && part.type === "input_text" ? readStringField(part, "text") : void 0;
			if (text?.startsWith(`Message Type: FINAL_ANSWER\nTask name: ${recipient}\nSender: ${author}\nPayload:\n`)) addReceipt(author, text.split("\nPayload:\n").slice(1).join("\nPayload:\n"));
		}
	} else for (const completion of completions) addReceipt(completion.agentPath, completion.result);
	return {
		threadId: readStringField(params, "threadId")?.trim(),
		completions,
		receipts
	};
}
function readCompletionStatus(status) {
	if (status === "shutdown" || status === "not_found") return {
		status: status === "shutdown" ? "cancelled" : "failed",
		statusLabel: status,
		result: "(no output)"
	};
	if (!isJsonObject(status)) return;
	const completed = status.completed;
	if (completed === null || typeof completed === "string") {
		const result = completed?.trim();
		return {
			status: "succeeded",
			statusLabel: result ? "completed" : "completed_without_final_message",
			result: result || "Subagent completed without a final assistant message."
		};
	}
	const error = readStringField(status, "errored");
	return error === void 0 ? void 0 : {
		status: "failed",
		statusLabel: "errored",
		result: error.trim() || "(no output)"
	};
}
function isNoFinalCompletion(completion) {
	return completion.status === "succeeded" && completion.statusLabel === "completed_without_final_message";
}
// extensions/codex/src/app-server/native-subagent-history-recovery.ts
const THREAD_READ_TIMEOUT_MS = 3e4;
var CodexNativeSubagentHistoryRecovery = class {
	constructor(client, knownChildren, children, hasSubmission) {
		this.client = client;
		this.knownChildren = knownChildren;
		this.children = children;
		this.hasSubmission = hasSubmission;
	}
	async firstTurn(childThreadId, itemsView) {
		const page = await this.client.request("thread/turns/list", {
			threadId: childThreadId,
			sortDirection: "asc",
			limit: 1,
			itemsView
		}, { timeoutMs: THREAD_READ_TIMEOUT_MS }).catch(() => void 0);
		const [first] = Array.isArray(page?.data) && page.data.length === 1 ? page.data : [];
		return isJsonObject(first) ? first : void 0;
	}
	async isNativeChildThread(threadId) {
		if (this.knownChildren.has(threadId)) return true;
		const response = await this.client.request("thread/read", {
			threadId,
			includeTurns: false
		}, { timeoutMs: THREAD_READ_TIMEOUT_MS });
		return response.thread.id === threadId && Boolean(readThreadParentThreadId(response.thread));
	}
	async read(assignment, options) {
		const { childThreadId } = assignment;
		const { recordedCompletion, predecessorNativeTurnId, restoreParentThreadId } = options;
		const history = new CodexThreadHistory(this.client, childThreadId, options.isCurrent);
		const pendingTurnIds = new Set(this.knownChildren.get(childThreadId)?.pendingTurns.map((turn) => turn.turnId) ?? []);
		const recordedOnly = recordedCompletion && !assignment.nativeTurnId && !predecessorNativeTurnId;
		const needFirst = options.initialAssignment && !assignment.nativeTurnId && !recordedCompletion;
		const needsIdentity = predecessorNativeTurnId || needFirst;
		const unboundFork = (thread) => Boolean(needFirst && readStringField(thread, "forkedFromId"));
		const thread = await history.readThread({
			metadataOnly: (metadata) => Boolean(recordedOnly && !pendingTurnIds.size) || unboundFork(metadata),
			onLegacyReadFailure(error, metadata) {
				const saved = recordedCompletion && restoreParentThreadId && readThreadParentThreadId(metadata) === restoreParentThreadId;
				if (predecessorNativeTurnId && !saved || !restoreParentThreadId && metadata.status?.type !== "systemError") throw error;
				logRecoveryFailure(childThreadId, error);
			}
		});
		const parentThreadId = readThreadParentThreadId(thread);
		if (unboundFork(thread)) return {
			parentThreadId,
			awaitingTurn: "fork",
			resumable: false,
			threadState: "unavailable",
			observedPendingTurns: []
		};
		if (recordedOnly && !pendingTurnIds.size) return withoutTurn(thread, recordedCompletion);
		try {
			return await this.recoverTurns(assignment, options, history, thread, pendingTurnIds);
		} catch (error) {
			if (!restoreParentThreadId || parentThreadId !== restoreParentThreadId || needsIdentity) throw error;
			logRecoveryFailure(childThreadId, error);
			return withoutTurn(thread, recordedCompletion);
		}
	}
	async recoverTurns(assignment, options, history, thread, pendingTurnIds) {
		const { childThreadId } = assignment;
		const { recordedCompletion, predecessorNativeTurnId } = options;
		const needFirst = options.initialAssignment && !assignment.nativeTurnId && !recordedCompletion;
		const known = this.knownChildren.get(childThreadId)?.assignment;
		const currentId = known?.terminal && options.restoreParentThreadId ? known.nativeTurnId : void 0;
		const saved = options.savedAssignments ?? [];
		const needsOrder = saved.length > 1;
		const paginated = thread.historyMode === "paginated";
		const forkedFromId = readStringField(thread, "forkedFromId");
		const lookup = [
			predecessorNativeTurnId,
			currentId,
			...pendingTurnIds
		];
		if (!predecessorNativeTurnId || recordedCompletion) lookup.push(assignment.nativeTurnId);
		const savedTurnIds = /* @__PURE__ */ new Set();
		let replacesRecorded = false;
		let hasUnbound = false;
		for (const row of saved) {
			if (currentId && known && row.recordedCompletion && sameRunId(row, known)) replacesRecorded = true;
			const prior = row.submission?.predecessorNativeTurnId;
			if (prior) {
				savedTurnIds.add(prior);
				lookup.push(prior);
			}
			if (row.nativeTurnId) {
				savedTurnIds.add(row.nativeTurnId);
				if (!prior || row.recordedCompletion) lookup.push(row.nativeTurnId);
			} else if (!row.recordedCompletion) hasUnbound = true;
		}
		const { turns: historyTurns, reachedStart, older } = await history.turns(thread, lookup, {
			needFirst: needFirst || !forkedFromId && (options.pendingInitialReceipt || hasUnbound),
			activeTurnId: options.restoreParentThreadId && !predecessorNativeTurnId && (!currentId || replacesRecorded) && !pendingTurnIds.size && !recordedCompletion ? assignment.nativeTurnId : void 0,
			allowMissingLatest: !needsOrder && !needFirst && !predecessorNativeTurnId && !pendingTurnIds.size && thread.status?.type === "systemError"
		});
		let rawTurns = historyTurns;
		const identity = {
			parentThreadId: readThreadParentThreadId(thread),
			agentPath: normalizeOptionalString(readStringField(readThreadSpawnSource(thread), "agent_path"))
		};
		let initialTurnId = !reachedStart || forkedFromId ? void 0 : readStringField(rawTurns.find((turn) => readStringField(turn, "id")), "id");
		const initialPage = !paginated && needFirst && !initialTurnId && !forkedFromId && identity.parentThreadId === assignment.nativeParentThreadId ? await this.firstTurn(childThreadId, "full") : void 0;
		if (initialPage) {
			const status = readNativeTurnState(initialPage);
			if (status === "active" || (status === "completed" || status === "failed") && initialPage.itemsView === "full" && Array.isArray(initialPage.items)) {
				initialTurnId = readStringField(initialPage, "id");
				rawTurns = [initialPage];
			}
		}
		if (needFirst && !initialTurnId) return {
			parentThreadId: identity.parentThreadId,
			awaitingTurn: forkedFromId ? "fork" : "history",
			resumable: false,
			threadState: "unavailable",
			observedPendingTurns: []
		};
		const turnId = assignment.nativeTurnId ?? (needFirst ? initialTurnId : void 0);
		const unresolvedAssignment = options.resumeInterrupted && !turnId && pendingTurnIds.size > 0;
		for (const id of savedTurnIds) pendingTurnIds.add(id);
		const observedPendingTurns = [];
		for (const turn of rawTurns) {
			const pendingTurnId = readStringField(turn, "id");
			if (pendingTurnId && pendingTurnIds.has(pendingTurnId)) observedPendingTurns.push({
				turnId: pendingTurnId,
				state: readNativeTurnState(turn)
			});
		}
		if (recordedCompletion && !turnId && !predecessorNativeTurnId) return {
			...withoutTurn(thread, recordedCompletion),
			observedPendingTurns
		};
		if (options.predecessorNativeTurnId) {
			const turns = rawTurns.filter(isJsonObject);
			if (!findCodexNativeSuccessorTurn(turns, options.predecessorNativeTurnId, assignment.nativeTurnId)) {
				const missing = !turns.some((turn) => readStringField(turn, "id") === assignment.nativeTurnId);
				const predecessor = turns.find((turn) => readStringField(turn, "id") === options.predecessorNativeTurnId);
				const prior = readNativeTurnEnd(predecessor);
				const canSubmit = prior === "completed" || prior === "failed";
				if (recordedCompletion && (!predecessor || missing && canSubmit)) return {
					...identity,
					nativeTurnId: assignment.nativeTurnId,
					completion: recordedCompletion,
					resumable: false,
					threadState: "other",
					observedPendingTurns
				};
				return {
					...missing || prior === void 0 ? {
						parentThreadId: identity.parentThreadId,
						awaitingTurn: canSubmit ? "submission" : "history"
					} : {},
					resumable: false,
					threadState: "unavailable",
					observedPendingTurns: []
				};
			}
		}
		const threadStatus = isJsonObject(thread.status) ? normalizeIdentifier(readStringField(thread.status, "type")) : void 0;
		let selected;
		let precedingTurnIds;
		let interruptedTurnIds;
		let priorInterruptions;
		let interruptedToPageEdge = false;
		let fallbackCompletion;
		let interruptedSuccessorId;
		let threadState = threadStatus === "active" ? "active" : threadStatus === "systemerror" ? "system_error" : threadStatus ? "other" : "unavailable";
		if (unresolvedAssignment) threadState = "unavailable";
		else if (turnId) {
			const turns = rawTurns.filter(isJsonObject);
			let index = turns.findIndex((turn) => readStringField(turn, "id") === turnId);
			let before = index;
			while (before > 0 && readNativeTurnEnd(turns[before - 1]) === "interrupted") {
				before -= 1;
				const id = readStringField(turns[before], "id");
				if (id) (priorInterruptions ??= []).push(id);
			}
			interruptedToPageEdge = before === 0;
			while (options.resumeInterrupted && index >= 0 && index + 1 < turns.length && normalizeIdentifier(readStringField(turns[index], "status")) === "interrupted") {
				const interrupted = readStringField(turns[index], "id");
				if (interrupted) (interruptedTurnIds ??= /* @__PURE__ */ new Set()).add(interrupted);
				if (this.hasSubmission(childThreadId, readStringField(turns[index + 1], "id"), interruptedTurnIds)) break;
				index += 1;
			}
			const observedCurrentId = this.knownChildren.get(childThreadId)?.assignment.nativeTurnId;
			for (let i = 0; i < index; i++) {
				const id = readStringField(turns[i], "id");
				if (id && (id === observedCurrentId || id === initialTurnId || pendingTurnIds.has(id))) (precedingTurnIds ??= /* @__PURE__ */ new Set()).add(id);
			}
			const turn = turns[index];
			const turnStatus = normalizeIdentifier(readStringField(turn, "status"));
			selected = turn;
			if (turnStatus === "interrupted") interruptedSuccessorId = readStringField(turns[index + 1], "id");
			threadState = turnStatus === "inprogress" ? "active" : turnStatus ? "other" : "unavailable";
		} else if (threadStatus === "active") {
			const turn = rawTurns.at(-1);
			if (normalizeIdentifier(readStringField(turn, "status")) === "inprogress") selected = turn;
		} else if (threadStatus !== "systemerror") selected = rawTurns.findLast(isJsonObject);
		if (!unresolvedAssignment && threadStatus === "systemerror" && (!turnId || threadState === "unavailable")) {
			const latest = paginated ? rawTurns.at(-1) : (await this.client.request("thread/turns/list", {
				threadId: childThreadId,
				limit: 1,
				sortDirection: "desc",
				itemsView: "full"
			}, { timeoutMs: THREAD_READ_TIMEOUT_MS }).catch(() => void 0))?.data?.[0];
			const latestTurn = isJsonObject(latest) ? latest : void 0;
			const latestTurnId = readStringField(latestTurn, "id");
			if (!paginated && latestTurnId && pendingTurnIds.has(latestTurnId)) observedPendingTurns.push({
				turnId: latestTurnId,
				state: readNativeTurnState(latestTurn)
			});
			const latestTurnStatus = normalizeIdentifier(readStringField(latestTurn, "status"));
			const matchesAssignment = !turnId || latestTurnId === turnId;
			if (latestTurn && matchesAssignment && (turnId || latestTurnStatus === "failed")) selected = latestTurn;
			const current = !latestTurn ? this.knownChildren.get(childThreadId)?.assignment : void 0;
			const unresolvedCurrentAssignment = current && sameRunId(current, assignment) && !awaitsTurnDetails(this.children.get(current.runId));
			if (latestTurnStatus === "inprogress" && matchesAssignment) {
				selected = latestTurn;
				threadState = "active";
			} else if (!selected && latestTurnStatus !== "inprogress" && (!turnId || !latestTurn && unresolvedCurrentAssignment)) fallbackCompletion = systemErrorFallbackCompletion(childThreadId);
		}
		const nativeTurnState = readNativeTurnState(selected);
		let completion;
		if (isJsonObject(selected)) {
			const recovered = await readHistoryCompletion(history, thread, selected, {
				recordedCompletion,
				retryMissingItems: options.restoreParentThreadId ? options.restoreParentThreadId === readThreadParentThreadId(thread) : Boolean(!predecessorNativeTurnId && (turnId || selected.status === "completed") || recordedCompletion && selected.id === assignment.nativeTurnId || selected.status === "failed")
			});
			completion = recovered.completion;
			fallbackCompletion = recovered.fallbackCompletion;
		}
		if (recordedCompletion && completion?.status !== recordedCompletion.status) {
			completion = recordedCompletion;
			fallbackCompletion = void 0;
			threadState = "other";
		}
		if (older && interruptedToPageEdge && (!(nativeTurnState === "active" && replacesRecorded) || priorInterruptions) && options.restoreParentThreadId && identity.parentThreadId === options.restoreParentThreadId) try {
			for await (const { data } of older) {
				const end = data.findIndex((turn) => turn.status !== "interrupted");
				for (const turn of end < 0 ? data : data.slice(0, end)) (priorInterruptions ??= []).push(turn.id);
				if (end >= 0) break;
			}
		} catch (error) {
			logRecoveryFailure(childThreadId, error);
		}
		let confirmedInitialTurnId;
		const resumedInitial = needFirst && initialTurnId && interruptedTurnIds?.has(initialTurnId);
		const pendingWait = options.pendingInitialReceipt && assignment.nativeTurnId === initialTurnId;
		if (initialTurnId && (pendingWait || resumedInitial || needFirst && savedTurnIds.has(initialTurnId) && readStringField(selected, "id") === initialTurnId && nativeTurnState)) {
			const oldest = paginated ? rawTurns[0] : initialPage ?? await this.firstTurn(childThreadId, "notLoaded");
			const expected = interruptedTurnIds?.has(initialTurnId) ? "interrupted" : nativeTurnState;
			if (oldest?.id === initialTurnId && expected && readNativeTurnState(oldest) === expected) confirmedInitialTurnId = initialTurnId;
			else if (resumedInitial || pendingWait && (!oldest?.id || oldest.id === initialTurnId)) return {
				parentThreadId: readThreadParentThreadId(thread),
				awaitingTurn: "history",
				resumable: false,
				threadState: "unavailable",
				observedPendingTurns: []
			};
		}
		return {
			confirmedInitialTurnId,
			...identity,
			nativeTurnId: readStringField(selected, "id"),
			nativeTurnState,
			interruptedSuccessorId,
			observedPendingTurns,
			precedingTurnIds,
			initialTurnId,
			forkedFromId,
			interruptedTurnIds,
			priorInterruptions,
			completion,
			fallbackCompletion,
			resumable: !completion && nativeTurnState === "interrupted",
			threadState
		};
	}
};
async function readHistoryCompletion(history, thread, turn, options) {
	const { recordedCompletion } = options;
	let detailed = turn;
	if (thread.historyMode === "paginated" && (turn.status === "completed" || turn.status === "failed" && !readTurnErrorMessage(turn.error))) try {
		let candidate;
		for await (const page of history.itemPages(turn.id)) {
			const final = page.find((item) => readAgentReply(item)?.final);
			if (final) {
				candidate = final;
				break;
			}
			candidate ??= page.find(readAgentReply);
		}
		detailed = {
			...turn,
			items: candidate ? [candidate] : []
		};
	} catch (error) {
		if (!options.retryMissingItems) throw error;
		logRecoveryFailure(thread.id, error);
		return turn.status === "failed" ? {
			turn,
			fallbackCompletion: readTurnCompletion({
				...turn,
				items: []
			}, thread.id, "history", recordedCompletion)
		} : { turn };
	}
	return {
		turn: detailed,
		completion: readTurnCompletion(detailed, thread.id, "history", recordedCompletion)
	};
}
function withoutTurn(thread, completion) {
	return {
		parentThreadId: readThreadParentThreadId(thread),
		agentPath: normalizeOptionalString(readStringField(readThreadSpawnSource(thread), "agent_path")),
		completion,
		resumable: false,
		threadState: completion ? "other" : "unavailable",
		observedPendingTurns: []
	};
}
function readNativeTurnEnd(turn) {
	const status = normalizeIdentifier(readStringField(turn, "status"));
	return status === "completed" || status === "failed" || status === "interrupted" ? status : void 0;
}
function readNativeTurnState(turn) {
	return normalizeIdentifier(readStringField(turn, "status")) === "inprogress" ? "active" : readNativeTurnEnd(turn);
}
function systemErrorFallbackCompletion(childThreadId) {
	return {
		childThreadId,
		status: "failed",
		statusLabel: "system_error",
		result: "Subagent runtime reported a system error."
	};
}
function hasTurnFallback(child) {
	const pending = child.fallbackCompletion;
	return Boolean(child.nativeTurnId && pending && (pending.statusLabel === "task_failed" || isNoFinalCompletion(pending)));
}
function awaitsTurnDetails(child) {
	if (!child) return false;
	return child.nativeTurnState === "completed" || child.nativeTurnState === "failed" || hasTurnFallback(child);
}
function readEmptyCompletedTurn(notification) {
	const params = notification.params;
	const turn = isJsonObject(params) && isJsonObject(params.turn) ? params.turn : void 0;
	return turn && readNativeTurnEnd(turn) === "completed" && !readLastAgentMessage(turn) ? turn : void 0;
}
function retainTurnCompletion(target, notification, source) {
	if (target.completion) {
		const previous = readEmptyCompletedTurn(target.completion);
		if (!previous) return false;
		const params = notification.params;
		const turn = isJsonObject(params) && isJsonObject(params.turn) ? params.turn : void 0;
		const end = readNativeTurnEnd(turn);
		if (!turn || turn.id !== previous.id || end !== "failed" && (end !== "completed" || !readLastAgentMessage(turn))) return false;
	}
	target.completion = notification;
	target.completionSource = source;
	return true;
}
function readTurnErrorMessage(value) {
	const error = isJsonObject(value) ? value : void 0;
	return normalizeOptionalString(readStringField(error, "message")) ?? normalizeOptionalString(isJsonObject(error?.codexErrorInfo) ? readStringField(error.codexErrorInfo, "message") : void 0);
}
function readTurnFailure(turn, source) {
	return readTurnErrorMessage(turn.error) ?? (source === "history" ? readLastAgentMessage(turn) : void 0);
}
function readTurnCompletion(turn, childThreadId, source = "history", recordedCompletion) {
	const status = normalizeIdentifier(readStringField(turn, "status"));
	if (status === "inprogress" || !status) return;
	const completedAtSeconds = asFiniteNumber(turn.completedAt);
	const timestamp = source === "history" ? { completedAt: completedAtSeconds === void 0 ? void 0 : Math.round(completedAtSeconds * 1e3) } : {};
	if (status === "completed") {
		const result = readLastAgentMessage(turn);
		if (!result && recordedCompletion) return recordedCompletion;
		return {
			childThreadId,
			status: "succeeded",
			statusLabel: result ? source === "history" ? "task_complete" : "turn_completed" : "completed_without_final_message",
			result: result ?? "Subagent completed without a final assistant message.",
			...timestamp
		};
	}
	if (status === "failed") {
		const result = readTurnFailure(turn, source);
		if (!result && recordedCompletion) return recordedCompletion;
		return {
			childThreadId,
			status: "failed",
			statusLabel: source === "history" ? "task_failed" : "turn_failed",
			result: result ?? "Subagent failed.",
			...timestamp
		};
	}
}
function readAgentReply(item) {
	if (!isJsonObject(item) || normalizeIdentifier(readStringField(item, "type")) !== "agentmessage") return;
	const text = readStringField(item, "text")?.trim();
	const phase = normalizeIdentifier(readStringField(item, "phase"));
	const final = phase === "finalanswer";
	if (!text || phase && !final) return;
	return {
		text,
		final
	};
}
function readLastAgentMessage(turn) {
	const items = Array.isArray(turn.items) ? turn.items : [];
	let legacyResult;
	for (let index = items.length - 1; index >= 0; index -= 1) {
		const reply = readAgentReply(items[index]);
		if (reply?.final) return reply.text;
		legacyResult ??= reply?.text;
	}
	return legacyResult;
}
// extensions/codex/src/app-server/native-subagent-model-input.ts
function assertNativeModelInputCompatible(sender, receiver) {
	const input = sender.modelSource?.capture();
	let target;
	try {
		target = receiver.modelSource?.capture();
		if (!input || !target || sender.modelExecutionCancelled || receiver.modelExecutionCancelled) throw new Error("Codex active input requires an admitted model source");
		input.assertCurrent();
		target.assertCurrent();
		if (!input.source && !target.source) return;
		const identity = input.source?.sourceIdentity;
		if (!identity || identity !== target.source?.sourceIdentity) throw new Error("Codex active input requires the same admitted model source");
	} finally {
		target?.release();
		input?.release();
	}
}
function isCodexCanonicalAgentPath(path) {
	return /^\/root(?:\/[a-z0-9_]+)*$/.test(path);
}
var RetiredNativeChildPaths = class {
	constructor(liveAliases) {
		this.liveAliases = liveAliases;
		this.byParent = /* @__PURE__ */ new Map();
	}
	retire(registrationThreadId, known, threadId) {
		for (const path of known.agentPaths) {
			this.liveAliases.delete(buildCodexNativeSubagentAgentPathKey(registrationThreadId, path));
			let paths = this.byParent.get(known.nativeParentThreadId);
			if (!paths) {
				paths = /* @__PURE__ */ new Map();
				this.byParent.set(known.nativeParentThreadId, paths);
			}
			paths.set(path, threadId);
		}
	}
	childForAgentPath(nativeParentThreadId, agentPath) {
		return this.byParent.get(nativeParentThreadId)?.get(agentPath);
	}
	childThreadIds(nativeParentThreadId) {
		return this.byParent.get(nativeParentThreadId)?.values() ?? [];
	}
};
function nativeAgentPath(known) {
	const paths = [...known?.agentPaths ?? []].filter(isCodexCanonicalAgentPath);
	return paths.length === 1 ? paths[0] : void 0;
}
function nativeRootThreadId(threadId, knownChildren, parent) {
	const visited = /* @__PURE__ */ new Set();
	let current = threadId;
	let expectedPath;
	while (!visited.has(current)) {
		visited.add(current);
		const known = knownChildren.get(current);
		const path = nativeAgentPath(known);
		if (!known || parent && known.parent !== parent || !path || expectedPath && path !== expectedPath) return;
		if (path === "/root") return current;
		expectedPath = path.slice(0, path.lastIndexOf("/"));
		if (expectedPath === "/root") return known.nativeParentThreadId;
		current = known.nativeParentThreadId;
	}
}
function unidentifiedTargetError(message, request, dependencies) {
	const ids = new Set(dependencies.retiredChildren.childThreadIds(request.threadId));
	for (const [threadId, known] of dependencies.knownChildren) if (known.nativeParentThreadId === request.threadId) ids.add(threadId);
	return /* @__PURE__ */ new Error(ids.size > 0 ? `${message}. Pass the exact agent ID as the target; agent IDs for this thread: ${[...ids].join(", ")}` : `${message}; use its exact thread ID`);
}
function resolveInputTarget(request, dependencies) {
	const target = request.target.trim();
	if (dependencies.parents.has(target) || dependencies.knownChildren.has(target) || /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(target)) return target;
	const childParentPaths = new Set([...dependencies.knownChildren.values()].filter((known) => known.nativeParentThreadId === request.threadId).flatMap((known) => {
		const path = nativeAgentPath(known);
		return path ? [path.slice(0, path.lastIndexOf("/"))] : [];
	}));
	const senderIsRegisteredRoot = dependencies.parents.has(request.threadId) && !dependencies.knownChildren.has(request.threadId);
	const senderPath = nativeAgentPath(dependencies.knownChildren.get(request.threadId)) ?? (childParentPaths.size === 1 ? childParentPaths.values().next().value : void 0) ?? (senderIsRegisteredRoot ? "/root" : void 0);
	const nativeRoot = nativeRootThreadId(request.threadId, dependencies.knownChildren) ?? (senderPath === "/root" ? request.threadId : void 0);
	if (!senderPath || !nativeRoot) throw unidentifiedTargetError("Codex native target lineage is not currently identified", request, dependencies);
	const path = target.startsWith("/") ? target : `${senderPath}/${target}`;
	if (path === "/root") return nativeRoot;
	const matches = [...dependencies.knownChildren].filter(([threadId, known]) => known.agentPaths.has(path) && nativeRootThreadId(threadId, dependencies.knownChildren) === nativeRoot);
	if (matches.length === 1) return matches[0][0];
	const retired = matches.length === 0 ? dependencies.retiredChildren.childForAgentPath(request.threadId, path) : void 0;
	if (!retired) throw unidentifiedTargetError("Codex native target is not currently identified", request, dependencies);
	return retired;
}
const NativeModelInputReceiverLineageError = defineCodexBuildState("openclaw.codexNativeInputLineageError", () => class extends Error {})();
async function prepareNativeModelToolInput(request, dependencies) {
	const resolveSender = () => {
		const state = dependencies.parents.get(request.threadId) ?? dependencies.knownChildren.get(request.threadId)?.parent;
		return {
			state,
			owner: state && resolveNativeModelParentOwner(state, request.turnId, request.threadId, dependencies.children, dependencies.knownChildren)
		};
	};
	const { state, owner } = resolveSender();
	const capture = owner?.modelSource?.capture();
	if (!state || !owner || !capture || owner.modelExecutionSettled || owner.modelExecutionCancelled) {
		capture?.release();
		throw new Error("Codex native input requires its exact admitted sender turn");
	}
	let preparedSource;
	let pendingBinding;
	let assertTargetCurrent;
	const assertCurrent = () => {
		request.signal?.throwIfAborted();
		request.assertCurrent();
		capture.assertCurrent();
		pendingBinding?.assertCurrent();
		assertTargetCurrent?.();
		if (!dependencies.isCurrent(state) || owner.modelExecutionSettled || owner.modelExecutionCancelled) throw new Error("Codex native input sender is no longer current");
	};
	try {
		assertCurrent();
		const targetThreadId = resolveInputTarget(request, dependencies);
		const targetParent = dependencies.parents.get(targetThreadId);
		const targetChild = dependencies.knownChildren.get(targetThreadId);
		const targetLoad = (targetParent ?? targetChild)?.nativeLoad;
		const targetConfiguration = targetChild?.configurationQualification;
		const targetRouting = request.readQualification(targetThreadId);
		let metadataRead = false;
		assertTargetCurrent = () => {
			const nativeRoot = nativeRootThreadId(request.threadId, dependencies.knownChildren, state);
			if (!(targetParent ? (targetParent === state || nativeRoot === targetThreadId) && dependencies.canPrepareReceiver(state, targetThreadId) : targetChild ? dependencies.canPrepareReceiver(state, targetThreadId) : !metadataRead || nativeRoot === targetThreadId || nativeParentThreadId === state.parentThreadId || nativeParentThreadId !== void 0 && dependencies.knownChildren.get(nativeParentThreadId)?.parent === state)) throw new Error("Codex native input target is outside the sender's admitted tree");
			if (dependencies.parents.get(targetThreadId) !== targetParent || dependencies.knownChildren.get(targetThreadId) !== targetChild || (targetParent ?? targetChild)?.nativeLoad !== targetLoad || targetChild?.configurationQualification !== targetConfiguration || request.readQualification(targetThreadId) !== targetRouting) throw new Error("Codex native receiver changed during input preparation; retry with its current thread");
			targetConfiguration?.assertCurrent();
			targetRouting?.assertCurrent();
		};
		assertCurrent();
		const { thread } = await dependencies.client.request("thread/read", {
			threadId: targetThreadId,
			includeTurns: false
		}, {
			signal: request.signal && capture.source?.signal ? AbortSignal.any([request.signal, capture.source.signal]) : request.signal ?? capture.source?.signal,
			timeoutMs: 3e4,
			assertCurrent
		});
		const nativeParentThreadId = readThreadParentThreadId(thread);
		metadataRead = true;
		assertCurrent();
		if (thread.id !== targetThreadId || !thread.modelProvider || resolveInputTarget(request, dependencies) !== targetThreadId) throw new Error("Codex native target returned a different thread or no provider");
		if (thread.status?.type !== "idle" && thread.status?.type !== "notLoaded" && !dependencies.currentModelExecution(targetThreadId)) throw new Error("Codex active input requires the receiver's exact admitted execution");
		const known = dependencies.knownChildren.get(targetThreadId);
		const configurationQualification = thread.status?.type === "notLoaded" ? owner.configurationQualification : !thread.status ? void 0 : dependencies.parents.has(targetThreadId) ? request.readQualification(targetThreadId) : known?.configurationQualification;
		configurationQualification?.assertCurrent();
		const qualified = configurationQualification?.hasProvider(thread.modelProvider) === true;
		const preparedOwner = {
			...owner,
			configurationQualification,
			nativeInputConfiguration: true,
			unqualifiedModelExecution: void 0,
			claimUnqualifiedModelBinding: void 0
		};
		if (!qualified && capture.source) {
			const source = capture.source;
			const binding = source.bindModelExecution?.(void 0);
			if (!binding) throw new Error("Codex native provider cannot be qualified for this model source");
			pendingBinding = binding;
			preparedOwner.unqualifiedModelExecution = true;
			preparedOwner.claimUnqualifiedModelBinding = () => {
				const admitted = pendingBinding;
				pendingBinding = void 0;
				return admitted;
			};
			preparedOwner.interruptModelExecution = dependencies.interruptModelExecution;
			preparedSource = createNativeModelSourceOwner({
				get signal() {
					return source.signal;
				},
				get sourceIdentity() {
					return source.sourceIdentity;
				},
				get modelPolicyRequired() {
					return source.modelPolicyRequired;
				},
				assertCurrent: capture.assertCurrent,
				bindModelExecution: (model) => source.bindModelExecution?.(model),
				release: () => {
					try {
						pendingBinding?.release();
						pendingBinding = void 0;
					} finally {
						capture.release();
					}
				}
			}, state, () => {
				if (!dependencies.isCurrent(state)) throw new Error("Codex native input source owner is no longer current");
			}, () => {});
			preparedOwner.modelSource = preparedSource;
		}
		assertCurrent();
		if (targetChild && nativeParentThreadId !== targetChild.nativeParentThreadId) throw new NativeModelInputReceiverLineageError("Codex native input receiver lineage changed during preparation");
		if (!dependencies.prepareReceiver(state, thread.id, nativeParentThreadId)) throw new Error("Codex native input receiver cannot retain this sender's admitted source");
		if (!dependencies.knownChildren.has(thread.id) && !dependencies.parents.has(thread.id)) dependencies.registerChildThread(state, thread.id, {
			nativeParentThreadId,
			agentPath: readStringField(readThreadSpawnSource(thread), "agent_path")
		});
		const { state: currentState, owner: currentOwner } = resolveSender();
		if (!currentOwner || currentOwner.modelExecutionSettled || currentOwner.modelExecutionCancelled) throw new Error("Codex native input requires its exact admitted sender turn");
		if (currentState !== state || currentOwner !== owner) throw new Error("Codex native input sender changed during preparation");
		const pendingModelSources = [...dependencies.admissions.values()].flat().filter((entry) => entry.kind === "interaction" && entry.modelSource?.owner.modelSource?.hasOperatorSource).length;
		dependencies.admit(state, owner, {
			...request,
			targetThreadId
		}, pendingModelSources, preparedOwner);
	} finally {
		preparedSource?.release();
		if (!preparedSource) capture.release();
	}
}
function drainNativeChildModelAdmissions(state, owner, turnId, observeActivity, dependencies) {
	const pending = dependencies.admissions.get(turnId);
	const ownerIsCurrent = [...state.owners.values()].includes(owner);
	const admittedByOwner = (entry) => entry.kind === "interaction" && (entry.admittedOwner === owner || entry.modelSource?.owner === owner || entry.owner === owner && entry.modelSource);
	if (!pending || !dependencies.isCurrent(state) || !ownerIsCurrent && !pending.some(admittedByOwner)) return;
	const remaining = [];
	const affectedChildren = /* @__PURE__ */ new Set();
	for (const evidence of pending) {
		if (evidence.parentThreadId !== state.parentThreadId) {
			remaining.push(evidence);
			continue;
		}
		if (evidence.kind === "interaction") {
			if (!ownerIsCurrent && !admittedByOwner(evidence)) {
				remaining.push(evidence);
				continue;
			}
			if (ownerIsCurrent) {
				evidence.owner = owner;
				evidence.completionCustody ??= owner.completionCustody?.retain();
				if (!evidence.modelSourceConsumed) evidence.modelSource ??= retainNativeModelSource(evidence.modelOwner ?? owner);
			}
			const known = dependencies.knownChildren.get(evidence.childThreadId);
			if (known && known.parent !== state) continue;
			if (!known) {
				remaining.push(evidence);
				continue;
			}
			if (evidence.agentPath && !known.agentPaths.has(evidence.agentPath)) dependencies.registerAgentPath(state, evidence.childThreadId, evidence.agentPath);
			const waitingForModel = bindNativeChildModelAdmission(evidence, known, dependencies.currentChild(evidence.childThreadId));
			if (waitingForModel) remaining.push(evidence);
			if (evidence.nativeTurnId) {
				const observed = known.observedTurns.get(evidence.nativeTurnId);
				if (observed) observed.awaitingInteraction = void 0;
				const nativeTurn = known.pendingTurns.find((turn) => turn.turnId === evidence.nativeTurnId);
				if (nativeTurn) {
					if (!nativeTurn.admittedOwner) {
						nativeTurn.admittedOwner = ownerIsCurrent ? owner : evidence.admittedOwner;
						nativeTurn.completionCustody ??= evidence.completionCustody?.retain();
						if (ownerIsCurrent) owner.onDirectChildAccepted?.();
					}
				} else if (dependencies.currentChild(evidence.childThreadId)?.nativeTurnId !== evidence.nativeTurnId) continue;
			} else if (ownerIsCurrent || waitingForModel) {
				if (!waitingForModel) remaining.push(evidence);
			} else continue;
			affectedChildren.add(evidence.childThreadId);
			continue;
		}
		if (!ownerIsCurrent) continue;
		const childState = dependencies.registerChildThread(state, evidence.childThreadId, {
			...evidence.agentPath === void 0 ? {} : { agentPath: evidence.agentPath },
			directOwner: owner,
			nativeParentThreadId: evidence.nativeParentThreadId
		});
		if (childState) admitNativeChildModelExecution(childState, owner, dependencies.knownChildren.get(childState.childThreadId));
	}
	dependencies.replaceAdmissions(turnId, remaining);
	for (const threadId of affectedChildren) {
		const known = dependencies.knownChildren.get(threadId);
		if (known?.parent !== state) continue;
		const previous = dependencies.currentChild(threadId);
		const child = dependencies.admitFollowupChild(known, ownerIsCurrent ? owner : void 0);
		if (observeActivity && child && child !== previous && child.nativeTurnState === "active") dependencies.observeActivity(child);
	}
}
// extensions/codex/src/app-server/native-subagent-monitor-runtime.ts
const TERMINAL_CHILD_RELEASE_RETRY_MS = 3e4;
const defaultNativeSubagentMonitorRuntime = {
	deliverAgentHarnessCompletion,
	captureAgentHarnessCompletionCustody,
	createAgentHarnessCompletionEventSink
};
function createCodexNativeSubagentMonitorRuntime(Monitor) {
	const monitors = defineCodexBuildState("openclaw.codexNativeSubagentMonitors", () => /* @__PURE__ */ new WeakMap())();
	function getMonitor(client, runtime, retainClient, retainParentThread) {
		let monitor = monitors.get(client);
		if (!monitor) {
			const childThreadOwnership = /* @__PURE__ */ new Map();
			const childThreadTransitions = new KeyedAsyncQueue();
			const clearReleaseRetry = (entry) => {
				clearTimeout(entry.releaseRetryTimer);
				entry.releaseRetryTimer = void 0;
			};
			const releaseOwnership = async (threadId, entry) => {
				if (!entry || childThreadOwnership.get(threadId) !== entry) return;
				await entry.ownership.release(threadId);
				clearReleaseRetry(entry);
				childThreadOwnership.delete(threadId);
			};
			const scheduleReleaseRetry = (threadId, entry) => {
				if (childThreadOwnership.get(threadId) !== entry || entry.releaseRetryTimer !== void 0) return;
				const timer = setTimeout(() => {
					childThreadTransitions.enqueue(threadId, async () => {
						if (entry.releaseRetryTimer !== timer || childThreadOwnership.get(threadId) !== entry) return;
						entry.releaseRetryTimer = void 0;
						if (isCodexAppServerLiveThreadProtected(client, threadId)) {
							scheduleReleaseRetry(threadId, entry);
							return;
						}
						await releaseOwnership(threadId, entry);
					}).catch((error) => {
						embeddedAgentLog.warn("Failed to retry Codex native subagent thread release", {
							childThreadId: threadId,
							error: formatErrorMessage$1(error)
						});
						scheduleReleaseRetry(threadId, entry);
					});
				}, TERMINAL_CHILD_RELEASE_RETRY_MS);
				entry.releaseRetryTimer = timer;
				timer.unref?.();
			};
			monitor = new Monitor(client, runtime ?? defaultNativeSubagentMonitorRuntime, {
				retainClient,
				interruptChildAndWait: (threadId, turnId, assertCurrent, timeoutMs) => interruptCodexTurnAndWaitBestEffort(client, {
					threadId,
					turnId,
					assertCurrent,
					timeoutMs
				}),
				interruptModelExecution: (threadId, turnId) => {
					interruptCodexTurnAndWaitBestEffort(client, {
						threadId,
						turnId
					});
				},
				retainParentThread,
				hasObservationBacking: (parentThreadId, childThreadId, excludeOwnClaim) => hasCodexAppServerLiveThread(client, parentThreadId) || (!excludeOwnClaim || !childThreadOwnership.has(childThreadId)) && hasCodexAppServerLiveThread(client, childThreadId),
				claimChildThread: (threadId) => childThreadTransitions.enqueue(threadId, async () => {
					const existing = childThreadOwnership.get(threadId);
					if (existing?.releaseRetryTimer !== void 0) {
						clearReleaseRetry(existing);
						return existing.ownership;
					}
					let ownership;
					let invalidated = false;
					ownership = await claimCodexAppServerLiveThread(client, threadId, () => {
						invalidated = true;
						const entry = childThreadOwnership.get(threadId);
						if (entry && entry.ownership === ownership) {
							clearReleaseRetry(entry);
							childThreadOwnership.delete(threadId);
						}
						ownership = void 0;
						childThreadTransitions.enqueue(threadId, async () => {
							if (!hasCodexAppServerLiveThread(client, threadId)) monitor?.releasePendingModelInputs(threadId);
						}).catch((error) => {
							embeddedAgentLog.warn("Failed to release Codex native input custody", {
								threadId,
								error: formatErrorMessage$1(error)
							});
						});
					});
					if (ownership && !invalidated) childThreadOwnership.set(threadId, { ownership });
					return invalidated ? void 0 : ownership;
				}),
				retainChildThread: (threadId) => childThreadTransitions.enqueue(threadId, async () => {
					const entry = childThreadOwnership.get(threadId);
					if (!entry) return false;
					let retained = false;
					try {
						retained = await retainCodexAppServerLiveThread(client, threadId, entry.ownership.release);
						if (retained) clearReleaseRetry(entry);
						return retained;
					} finally {
						if (!retained) await releaseOwnership(threadId, entry).catch((error) => {
							scheduleReleaseRetry(threadId, entry);
							throw error;
						});
					}
				}),
				releaseChildThread: (threadId) => childThreadTransitions.enqueue(threadId, () => releaseOwnership(threadId, childThreadOwnership.get(threadId))),
				captureChildThreadForget: (threadId) => childThreadTransitions.enqueue(threadId, async () => {
					return childThreadOwnership.get(threadId)?.ownership.forget;
				})
			});
			monitors.set(client, monitor);
		}
		return monitor;
	}
	async function registerMonitor({ client, runtime, retainClient, retainParentThread, nativeProcessAuthority, ...registration }) {
		return getMonitor(client, runtime, retainClient, retainParentThread).registerParent({
			...registration,
			cancelChildProcesses: async (childThreadId, childTurnId, assertCurrent) => {
				assertCurrent();
				if (nativeProcessAuthority?.requiresProcessAdmission) await getCodexNativeProcessClient(client).cancelTurn(childThreadId, childTurnId);
				else await terminateCodexBackgroundTerminals(client, childThreadId, false, void 0, assertCurrent);
			}
		});
	}
	return {
		Monitor,
		register: registerMonitor,
		readNativeSubagents: ({ client, ...request }) => monitors.get(client)?.readNativeSubagents(request),
		captureModelSource: ({ client, ...request }) => monitors.get(client)?.captureModelSource(request) ?? Promise.resolve(void 0),
		resolveModelThreadId: ({ client, turnId }) => monitors.get(client)?.resolveModelThreadId(turnId),
		prepareChildApproval: (client, threadId, turnId) => monitors.get(client)?.prepareChildApproval(threadId, turnId),
		prepareModelInput: ({ client, ...request }) => {
			const monitor = monitors.get(client);
			if (!monitor) return Promise.reject(/* @__PURE__ */ new Error("Codex native input has no admitted model source"));
			return monitor.prepareModelInput(request);
		},
		withDescendantCancellation: (client, params, run) => monitors.get(client)?.withDescendantCancellation(params, run) ?? run(async () => ({
			killed: 0,
			cancelledRequesters: []
		})),
		retireParent: (client, parentThreadId) => monitors.get(client)?.retireParent(parentThreadId) ?? Promise.resolve()
	};
}
// extensions/codex/src/app-server/native-subagent-notification-routing.ts
function createCodexNativeSubagentNotificationRouter(deps) {
	return (notification) => {
		const params = isJsonObject(notification.params) ? notification.params : void 0;
		if (!params) return;
		if (notification.method === "thread/started") {
			const thread = isJsonObject(params.thread) ? params.thread : void 0;
			const parentThreadId = readThreadParentThreadId(thread);
			const childThreadId = thread ? readStringField(thread, "id")?.trim() : void 0;
			const agentPath = readStringField(readThreadSpawnSource(thread), "agent_path")?.trim();
			const state = parentThreadId ? deps.resolveNativeParentState(parentThreadId) : void 0;
			if (state?.preparing) return;
			if (state && childThreadId && parentThreadId) return deps.registerChildThread(state, childThreadId, {
				...agentPath === void 0 ? {} : { agentPath },
				nativeParentThreadId: parentThreadId
			}) ? state : void 0;
			return state;
		}
		if (notification.method === "thread/status/changed" || notification.method === "turn/started" || notification.method === "turn/completed" || notification.method === "item/agentMessage/delta") {
			const childThreadId = readStringField(params, "threadId")?.trim();
			const parentThreadId = childThreadId ? deps.currentChild(childThreadId)?.parentThreadId : void 0;
			return parentThreadId ? deps.parentState(parentThreadId) : void 0;
		}
		if (notification.method === "item/started" || notification.method === "item/completed") {
			const item = isJsonObject(params.item) ? params.item : void 0;
			const parentThreadId = item ? (readStringField(item, "senderThreadId") ?? readStringField(params, "threadId"))?.trim() : void 0;
			const state = parentThreadId ? deps.resolveNativeParentState(parentThreadId) : void 0;
			if (state?.preparing) return;
			if (state && parentThreadId) {
				const turnId = readStringField(params, "turnId");
				const owner = deps.resolveParentOwner(state, turnId, parentThreadId);
				const registerSpawn = (childThreadId, agentPath) => deps.registerDirectSpawnChild(state, turnId, {
					parentThreadId: state.parentThreadId,
					nativeParentThreadId: parentThreadId,
					childThreadId,
					...agentPath === void 0 ? {} : { agentPath }
				}, owner);
				if (notification.method === "item/completed") {
					if (readStringField(item, "type") === "subAgentActivity" && readStringField(item, "kind") === "interacted") {
						const childThreadId = readStringField(item, "agentThreadId");
						if (childThreadId) {
							const accept = (admittedOwner) => deps.observeParentInteraction(state, owner, childThreadId, readStringField(item, "agentPath"), {
								parentTurnId: turnId,
								itemId: readStringField(item, "id"),
								modelOwner: admittedOwner
							});
							if (!deps.acceptInteraction(state, turnId, readStringField(item, "id"), childThreadId, accept)) accept(owner);
						}
						return state;
					}
					if (readStringField(item, "type") === "collabAgentToolCall" && readStringField(item, "tool") === "sendInput" && readStringField(item, "status") === "completed") {
						deps.observeCall(state, turnId, item);
						return;
					}
				}
				if (notification.method === "item/completed" && readStringField(item, "type") === "subAgentActivity" && normalizeIdentifier(readStringField(item, "kind")) === "started") {
					const childThreadId = readStringField(item, "agentThreadId")?.trim();
					const agentPath = readStringField(item, "agentPath");
					if (childThreadId) registerSpawn(childThreadId, agentPath);
					return state;
				}
				const isCompletedSpawnAgentTool = notification.method === "item/completed" && readStringField(item, "type") === "collabAgentToolCall" && normalizeIdentifier(readStringField(item, "tool")) === "spawnagent" && normalizeIdentifier(readStringField(item, "status")) === "completed";
				if (normalizeIdentifier(readStringField(item, "tool")) === "closeagent") return state;
				if (parentThreadId !== state.parentThreadId && !isCompletedSpawnAgentTool) return state;
				const childThreadIds = new Set(readNativeSubagentThreadIds(item?.receiverThreadIds));
				let accepted = true;
				for (const childThreadId of childThreadIds) accepted = Boolean(isCompletedSpawnAgentTool ? registerSpawn(childThreadId) : deps.registerChildThread(state, childThreadId)) && accepted;
				if (!accepted) return;
			}
			return state;
		}
	};
}
// extensions/codex/src/app-server/native-subagent-parent-owner.ts
function nativeParentCompletionOwner(state, turnId) {
	if (!turnId || !state.turnIds.has(turnId) || state.completedModelTurnsBeforeBinding?.has(turnId)) return;
	const owners = [...state.owners.values()];
	const bound = owners.find((owner) => owner.turnId === turnId);
	const candidates = bound ? [bound] : owners.filter((owner) => !owner.turnId);
	const owner = candidates.length === 1 ? candidates[0] : void 0;
	return owner && !owner.modelExecutionSettled && !owner.modelExecutionCancelled && !owner.isTurnYielded?.() ? owner : void 0;
}
const normalReceiptTerminals = /* @__PURE__ */ new WeakMap();
function isCapturedNativeReceiptCurrent(state, turnId, owner) {
	return nativeParentCompletionOwner(state, turnId) === owner || normalReceiptTerminals.get(owner) === turnId && owner.turnId === turnId && state.turnIds.has(turnId) && [...state.owners.values()].includes(owner) && !owner.modelExecutionCancelled && !owner.isTurnYielded?.();
}
function observeNativeParentTurn(state, notification) {
	const params = isJsonObject(notification.params) ? notification.params : void 0;
	const turnId = isJsonObject(params?.turn) ? readStringField(params.turn, "id") : void 0;
	if (!turnId || !state.owners.size) return;
	if (notification.method === "turn/started") state.turnIds.add(turnId);
	else if (notification.method === "turn/completed") {
		const receiptOwner = nativeParentCompletionOwner(state, turnId);
		if (receiptOwner && isJsonObject(params?.turn) && params.turn.status === "completed" && !params.turn.error) normalReceiptTerminals.set(receiptOwner, turnId);
		for (const owner of state.owners.values()) if (owner.turnId === turnId) {
			owner.modelExecutionSettled = true;
			owner.nativeReviewRequirement = void 0;
		}
		if ([...state.owners.values()].some((owner) => !owner.turnId)) (state.completedModelTurnsBeforeBinding ??= /* @__PURE__ */ new Set()).add(turnId);
	}
}
async function registerNativeSubagentParent(input, dependencies) {
	const params = { ...input };
	const parentThreadId = params.parentThreadId.trim();
	if (!parentThreadId) throw new Error("Codex native subagent monitor requires a parent thread id");
	if (dependencies.isClosed()) throw new Error("Codex native subagent monitor is closed");
	dependencies.assertAdmissionCurrent?.(params);
	let state = dependencies.states.get(parentThreadId);
	if (state?.requesterSessionKey && params.requesterSessionKey && state.requesterSessionKey !== params.requesterSessionKey) throw new Error(`Codex thread ${parentThreadId} is already bound to another session`);
	if (!state) {
		state = {
			parentThreadId,
			preparing: true,
			owners: /* @__PURE__ */ new Map(),
			turnIds: /* @__PURE__ */ new Set(),
			deliveryReceipts: new CodexNativeSubagentDeliveryReceipts()
		};
		dependencies.states.set(parentThreadId, state);
	}
	state.requesterSessionKey ??= params.requesterSessionKey;
	const requesterSessionKey = state.requesterSessionKey;
	const registeredState = state;
	const isCurrent = () => !dependencies.isClosed() && !dependencies.isRetired(registeredState) && dependencies.states.get(parentThreadId) === registeredState;
	const ownerKey = Symbol("codex-native-subagent-owner");
	const registrationSettled = createDeferred$1();
	let owner = {
		requestCustody: params.requestCustody,
		cancelChildProcesses: params.cancelChildProcesses,
		requesterAgentId: params.agentId,
		requesterSessionKey: params.requesterSessionKey,
		requesterTurnRunId: params.requesterTurnRunId,
		requesterSessionId: params.historyOwner?.sessionId,
		requesterLifecycleRevision: params.historyOwner?.lifecycleRevision,
		registrationSettled: registrationSettled.promise,
		configurationQualification: params.configurationQualification,
		unqualifiedModelExecution: params.modelSource ? params.unqualifiedModelExecution : void 0,
		interruptModelExecution: dependencies.interruptModelExecution,
		claimDirectChild: params.claimDirectChild,
		rejectPendingDirectChild: params.rejectPendingDirectChild,
		onDirectChildAccepted: params.onDirectChildAccepted,
		isTurnYielded: params.isTurnYielded,
		captureNativeWaitDecisions: params.captureNativeWaitDecisions
	};
	(state.pendingRegistrations ??= /* @__PURE__ */ new Set()).add(owner);
	let rootModelBinding;
	let cancellationReported = false;
	let interruptedTurnId;
	const cancelUnqualifiedRoot = () => {
		owner.modelExecutionCancelled = true;
		if (dependencies.isClosed()) return;
		if (!cancellationReported) {
			cancellationReported = true;
			params.onUnqualifiedModelCancelled?.(rootModelBinding?.signal.reason ?? /* @__PURE__ */ new Error("Codex unqualified model execution authority was revoked"));
		}
		if (owner.turnId && interruptedTurnId !== owner.turnId) {
			interruptedTurnId = owner.turnId;
			dependencies.interruptModelExecution?.(parentThreadId, owner.turnId);
		}
	};
	const releaseRootModelBinding = () => {
		rootModelBinding?.signal.removeEventListener("abort", cancelUnqualifiedRoot);
		rootModelBinding?.release();
		rootModelBinding = void 0;
	};
	try {
		owner.completionCustody = params.completionScope ? await dependencies.runtime.captureAgentHarnessCompletionCustody(params.completionScope) : void 0;
		await params.assertCurrentAsync?.();
		if (!isCurrent() || state.requesterSessionKey !== requesterSessionKey || owner.completionCustody && !owner.completionCustody.isCurrent()) throw new Error("Codex native subagent parent registration is no longer current");
		params.assertCurrent?.();
		params.modelSource?.assertCurrent();
		if (Object.hasOwn(params, "modelSource")) owner.modelSource = createNativeModelSourceOwner(params.modelSource, state, () => {
			if (owner.descendantsCancelled || !isCurrent()) throw new Error("Codex native model source owner is no longer current");
		}, () => dependencies.prune(registeredState));
		if (owner.unqualifiedModelExecution && params.modelSource) {
			rootModelBinding = params.modelSource.bindModelExecution?.(void 0);
			if (!rootModelBinding) throw new Error("Codex unqualified parent requires an operator model execution guard");
			rootModelBinding.signal.addEventListener("abort", cancelUnqualifiedRoot, { once: true });
			if (rootModelBinding.signal.aborted) cancelUnqualifiedRoot();
		}
		params.assertCurrent?.();
		if (owner.descendantsCancelled) throw new Error("Codex parent registration was cancelled before admission");
		dependencies.assertAdmissionCurrent?.(params);
		state.requesterStorePath ??= params.requesterStorePath;
		state.completionScope ??= params.completionScope;
		state.historyOwner ??= params.historyOwner;
		state.submissionStore ??= params.submissionStore;
		state.agentId ??= params.agentId;
		state.assignmentStore ??= params.assignmentStore;
		state.owners.set(ownerKey, owner);
		state.preparing = void 0;
		dependencies.deliverDetached(state);
	} catch (error) {
		releaseRootModelBinding();
		state.owners.delete(ownerKey);
		releaseCompletionCustody(owner);
		if (owner.modelSource) owner.modelSource.release();
		else params.modelSource?.release();
		throw error;
	} finally {
		state.pendingRegistrations?.delete(owner);
		dependencies.prune(registeredState);
		registrationSettled.resolve();
	}
	const ready = dependencies.submissions.restore(state, owner).then(() => dependencies.submissions.drain(registeredState)).then(() => dependencies.assignments.restore(state, owner)).then(() => dependencies.assignments.drain(registeredState));
	let registered = true;
	let settlement;
	return {
		ready,
		observeSubmissionAcknowledgement: async (receipt, assertCurrent) => {
			assertCurrent();
			if (!registered || !isCurrent() || registeredState.owners.get(ownerKey) !== owner) throw new Error("Codex native submission parent registration is no longer current");
			if (receipt.senderThreadId && receipt.senderThreadId !== parentThreadId) return;
			if (owner.turnId && owner.turnId !== receipt.parentTurnId) throw new Error("Codex native submission parent registration is no longer current");
			dependencies.submissions.observeHookAcknowledgement(registeredState, receipt, owner);
			await dependencies.submissions.settleWrites(registeredState);
		},
		bindTurn: (turnIdInput, mapping) => {
			const turnId = turnIdInput.trim();
			if (!turnId || dependencies.states.get(parentThreadId) !== registeredState) return;
			let current = registeredState.owners.get(ownerKey);
			if (!current || [...registeredState.owners.values()].some((other) => other !== current && other.turnId === turnId)) return;
			if (current.turnId && current.turnId !== turnId) {
				current = {
					...current,
					modelMapping: void 0,
					modelExecutionCancelled: void 0,
					modelExecutionSettled: registeredState.completedModelTurnsBeforeBinding?.has(turnId) ? true : void 0,
					nativeReviewRequirement: void 0
				};
				owner = current;
				registeredState.owners.set(ownerKey, current);
			}
			if (!current.turnId && registeredState.completedModelTurnsBeforeBinding?.has(turnId)) current.modelExecutionSettled = true;
			current.turnId = turnId;
			if (![...registeredState.owners.values()].some((candidate) => !candidate.turnId)) registeredState.completedModelTurnsBeforeBinding = void 0;
			if (mapping && !current.modelMapping) current.modelMapping = Object.freeze({
				nativeModel: Object.freeze({ ...mapping.nativeModel }),
				authorizedModel: Object.freeze({ ...mapping.authorizedModel })
			});
			else if (mapping && current.modelMapping && (mapping.nativeModel.provider !== current.modelMapping.nativeModel.provider || mapping.nativeModel.model !== current.modelMapping.nativeModel.model || mapping.authorizedModel.provider !== current.modelMapping.authorizedModel.provider || mapping.authorizedModel.model !== current.modelMapping.authorizedModel.model)) throw new Error("Codex native turn already has a different admitted model mapping");
			if (cancellationReported || rootModelBinding?.signal.aborted) cancelUnqualifiedRoot();
			dependencies.submissions.bind(registeredState, turnId);
			registeredState.turnIds.add(turnId);
			dependencies.closes.bind(registeredState, turnId);
			dependencies.drainAdmissions(registeredState, current, turnId);
			dependencies.clearAdmissions();
			notifyNativeModelSourceWaiters(registeredState);
		},
		listPendingChildren: () => registered && dependencies.states.get(parentThreadId) === registeredState ? dependencies.pendingChildren(registeredState) : [],
		unregister: () => {
			if (!registered) return settlement ?? Promise.resolve();
			registered = false;
			releaseRootModelBinding();
			releaseCompletionCustody(owner);
			owner.nativeReviewRequirement = void 0;
			const current = dependencies.states.get(parentThreadId);
			if (current === registeredState) {
				current.owners.delete(ownerKey);
				dependencies.closes.prune(current);
				if (owner.turnId) current.turnIds.delete(owner.turnId);
				if (current.owners.size === 0) {
					current.turnIds.clear();
					current.deliveryReceipts = current.deliveryReceipts.retainUnresolved();
				}
				if (![...current.owners.values()].some((candidate) => !candidate.turnId)) current.completedModelTurnsBeforeBinding = void 0;
				dependencies.clearAdmissions();
				dependencies.deliverDetached(current);
			}
			owner.modelSource?.release();
			notifyNativeModelSourceWaiters(registeredState);
			dependencies.prune(registeredState);
			settlement = (async () => {
				await Promise.allSettled([ready, ...dependencies.closes.settlements(registeredState)]);
				await Promise.allSettled([dependencies.submissions.drain(registeredState)]);
				await Promise.allSettled([dependencies.assignments.drain(registeredState)]);
				dependencies.prune(registeredState);
				if (params.submissionStore !== registeredState.submissionStore) params.submissionStore?.release?.();
			})();
			return settlement;
		}
	};
}
function readNativeSubagentObservations(request, dependencies) {
	request.assertCurrent();
	const matches = (state) => dependencies.isCurrent(state) && !state.preparing && state.agentId === request.agentId && state.requesterSessionKey === request.sessionKey && state.requesterStorePath === request.storePath && state.historyOwner?.sessionId === request.sessionId && state.historyOwner.lifecycleRevision === request.lifecycleRevision && matchesNativeAssignmentLifecycle(state.historyOwner, request.historyOwner);
	const source = dependencies.states.get(request.parentThreadId);
	if (!source || !matches(source)) return;
	const parents = new Set([...dependencies.states.values()].filter(matches));
	const children = [];
	let truncated = false;
	for (const [id, known] of dependencies.knownChildren) {
		if (!parents.has(known.parent)) continue;
		const current = dependencies.children.get(known.assignment.runId);
		const turnId = known.turnId ?? known.assignment.nativeTurnId;
		const state = (current?.nativeTurnId === turnId ? current?.nativeTurnState : void 0) ?? (turnId ? known.observedTurns.get(turnId)?.state : void 0);
		if (!state) continue;
		if (children.length === 128) {
			truncated = true;
			break;
		}
		const agentPath = [...known.agentPaths].find((candidate) => candidate !== id);
		children.push({
			id,
			label: (agentPath ?? id).slice(0, 256),
			status: state === "active" ? "running" : state
		});
	}
	request.assertCurrent();
	return {
		coverage: "live",
		children,
		truncated
	};
}
function listNativePendingChildren(parents, children, knownChildren) {
	const parentThreadIds = new Set(parents.filter((state) => state.requesterSessionKey && state.completionScope).map((state) => state.parentThreadId));
	const pending = [];
	for (const child of children.values()) {
		if (!parentThreadIds.has(child.parentThreadId) || child.settledWithoutCompletion || child.completionDelivery?.isConsumed() || child.terminal && !child.pendingCompletion) continue;
		const label = [...knownChildren.get(child.childThreadId)?.agentPaths ?? []].find((path) => path !== child.childThreadId);
		pending.push({
			runId: child.runId,
			childSessionKey: child.runId,
			...label ? { label } : {},
			state: child.terminal ? "completing" : "running",
			wakeArmed: false
		});
	}
	return pending;
}
function listNativeRequesterParents(states, source) {
	return [...states.values()].filter((state) => state === source || Boolean(source.requesterSessionKey && state.requesterSessionKey === source.requesterSessionKey && state.agentId === source.agentId && source.historyOwner && state.historyOwner && matchesNativeAssignmentLifecycle(source.historyOwner, state.historyOwner)));
}
// extensions/codex/src/app-server/native-subagent-submission-call.ts
function createNativeSubagentSubmissionCalls(calls, dependencies, operations) {
	function admitModelInput(state, owner, request, pendingModelSources, preparedOwner) {
		if (!owner.modelSource || !operations.isCurrent(state)) throw new Error("Codex native input has no admitted model source");
		assertNativeModelInputCompatible(owner, dependencies.currentModelExecution(request.targetThreadId) ?? owner);
		for (const entries of calls.values()) for (const pending of entries.values()) if (pending.modelInput?.threadId === request.targetThreadId) assertNativeModelInputCompatible(owner, pending.modelInput.source.owner);
		const key = `${request.turnId}\0${request.itemId}`;
		if (owner.modelSource.hasOperatorSource && !calls.get(state)?.has(key)) {
			if ([...calls.values()].reduce((count, entries) => count + [...entries.values()].filter((call) => call.modelInput?.source.owner.modelSource?.hasOperatorSource).length, 0) + pendingModelSources >= 32) throw new Error("Codex pending native input admission capacity reached");
		}
		observeCall(state, request.turnId, {
			id: request.itemId,
			receiverThreadIds: [request.targetThreadId]
		});
		const call = calls.get(state)?.get(key);
		if (!call || call.closed || call.owner !== owner || call.modelInput?.threadId !== request.targetThreadId) throw new Error("Codex native input reused an unsettled call identity");
		if (preparedOwner && call.modelInput.source.owner === owner) {
			const prepared = retainNativeModelSource(preparedOwner);
			if (!prepared) throw new Error("Codex native input lost its prepared model source");
			call.modelInput.source.release();
			call.modelInput.source = prepared;
		}
	}
	function hasPendingModelInput(request) {
		for (const entries of calls.values()) for (const call of entries.values()) if (!call.closed && call.modelInput?.threadId === request.threadId && (call.parentTurnId === request.parentTurnId || call.parentTurnId === request.rootTurnId)) {
			const capture = call.modelInput.source.owner.modelSource?.capture();
			capture?.release();
			return Boolean(capture);
		}
		return false;
	}
	function retireReceiverModelInputs(threadId) {
		for (const entries of calls.values()) for (const call of entries.values()) if (call.modelInput?.threadId === threadId) {
			settleSubmissionModelInput(call, false);
			call.closed = true;
		}
	}
	function observeCall(state, turnId, item) {
		const callId = readStringField(item, "id");
		if (!turnId || !callId || !operations.isCurrent(state)) return;
		const owner = dependencies.parentOwner(state, turnId);
		if (!owner && ![...state.owners.values()].some((candidate) => !candidate.turnId)) return;
		const entries = calls.get(state) ?? /* @__PURE__ */ new Map();
		const key = `${turnId}\0${callId}`;
		if (entries.has(key) || !owner && entries.size >= 32) return;
		const receivers = Array.isArray(item.receiverThreadIds) ? item.receiverThreadIds : [];
		const targets = receivers.flatMap((id) => {
			if (typeof id !== "string") return [];
			dependencies.prepareReceiver(state, id);
			const predecessor = captureSubmissionPredecessor({
				state,
				known: dependencies.knownChildren.get(id),
				child: dependencies.currentChild(id)
			});
			return predecessor ? [{
				childThreadId: id,
				predecessor
			}] : [];
		});
		const receiver = receivers.length === 1 ? receivers[0] : void 0;
		const source = typeof receiver === "string" ? retainNativeModelSource(owner) : void 0;
		if (!targets.length && !source) return;
		entries.set(key, {
			parentTurnId: turnId,
			callId,
			targets,
			owner,
			...source && typeof receiver === "string" ? { modelInput: {
				threadId: receiver,
				source
			} } : {}
		});
		calls.set(state, entries);
	}
	function assertModelInputCurrent(threadId, owner) {
		for (const pending of calls.values()) for (const call of pending.values()) if (call.modelInput?.threadId === threadId) try {
			assertNativeModelInputCompatible(call.modelInput.source.owner, owner);
		} catch (error) {
			if (call.accepted) owner.modelExecutionCancelled = true;
			throw error;
		}
	}
	function acceptInteraction(state, turnId, itemId, threadId, accept) {
		const call = calls.get(state)?.get(`${turnId ?? ""}\0${itemId ?? ""}`);
		if (!call) return false;
		if (call.closed || !call.modelInput) return true;
		if (call.modelInput.threadId !== threadId) throw new Error("Codex native interaction changed its admitted target");
		call.accepted = true;
		accept(call.modelInput.source.owner);
		call.closed = true;
		settleSubmissionModelInput(call, true);
		return true;
	}
	function readObservedSubmissionTurn(state, threadId, turnId) {
		const known = dependencies.knownChildren.get(threadId);
		if (known?.parent !== state) return;
		const pending = known.pendingTurns.find((turn) => turn.turnId === turnId);
		const child = dependencies.currentChild(threadId);
		const status = pending?.state ?? (child?.nativeTurnId === turnId ? child.nativeTurnState : void 0);
		return status ? {
			id: turnId,
			status: status === "active" ? "inProgress" : status
		} : void 0;
	}
	function settleSubmissionModelInput(call, accepted) {
		const input = call.modelInput;
		if (!input) return;
		const receiver = accepted ? dependencies.currentModelExecution(input.threadId) : void 0;
		call.modelInput = void 0;
		try {
			const known = dependencies.knownChildren.get(input.threadId);
			const isOtherTurn = call.submissionId && known?.observedTurns.has(call.submissionId) && receiver?.turnId !== call.submissionId;
			if (accepted && receiver && !isOtherTurn) try {
				assertNativeModelInputCompatible(input.source.owner, receiver);
			} catch {
				receiver.modelExecutionCancelled = true;
			}
		} finally {
			input.source.release();
		}
	}
	function hasSubmissionCallCustody(state, call) {
		return Boolean(call.accepted && call.targets.some(({ childThreadId }) => state.owners.size > 0 || dependencies.hasObservationBacking?.(state.parentThreadId, childThreadId)));
	}
	function observeSubmissionPredecessor(state, call, threadId, turn) {
		const known = dependencies.knownChildren.get(threadId);
		const submissionId = call.submissionId;
		if (!call.accepted || !submissionId) return;
		call.targets = call.targets.filter(({ childThreadId, predecessor }) => {
			if (childThreadId !== threadId || !("child" in predecessor)) return true;
			const child = predecessor.child;
			if (known?.parent !== state || known.assignment.runId !== child.runId || state.owners.size === 0 && !dependencies.hasObservationBacking?.(state.parentThreadId, threadId)) return false;
			const nativeTurnId = child.nativeTurnId;
			if (!nativeTurnId || known.assignment.nativeTurnId !== nativeTurnId) return true;
			const nativeState = (readStringField(turn, "id") === nativeTurnId ? readNativeTurnEnd(turn) : void 0) ?? child.nativeTurnState;
			if (nativeTurnId === submissionId) return nativeState !== "completed" && nativeState !== "failed" && nativeState !== "interrupted";
			const owner = call.owner && [...state.owners.values()].includes(call.owner) ? call.owner : void 0;
			if (nativeState === "interrupted") {
				if (owner) dependencies.acceptContinuation(state, owner, threadId, call);
				return false;
			}
			if (!known.assignment.terminal && nativeState !== "completed" && nativeState !== "failed") return true;
			operations.capture(state, {
				parentTurnId: call.parentTurnId,
				callId: call.callId,
				childThreadId,
				submissionId,
				predecessorRunId: child.runId,
				predecessorNativeTurnId: nativeTurnId
			}, owner, true, call.completionCustody);
			return false;
		});
		if (call.targets.length === 0) {
			call.owner = void 0;
			call.completionCustody?.release();
			call.completionCustody = void 0;
		}
	}
	function pruneSubmissionCalls(state, parentCalls) {
		const hasUnboundOwner = [...state.owners.values()].some((owner) => !owner.turnId);
		for (const [key, call] of parentCalls ?? []) {
			if (hasSubmissionCallCustody(state, call)) {
				if (!call.owner || ![...state.owners.values()].includes(call.owner)) call.owner = void 0;
				continue;
			}
			if (call.owner && ![...state.owners.values()].includes(call.owner) || !dependencies.parentOwner(state, call.parentTurnId) && !hasUnboundOwner) {
				settleSubmissionModelInput(call, false);
				parentCalls.delete(key);
				call.completionCustody?.release();
			}
		}
	}
	function acceptNativeSubmission(state, call) {
		const owner = dependencies.parentOwner(state, call.parentTurnId);
		if (call.closed || !owner || call.owner && owner !== call.owner || !call.submissionId || !operations.isCurrent(state)) return;
		call.closed = true;
		call.accepted = true;
		call.owner = owner;
		call.completionCustody ??= owner.completionCustody?.retain();
		const modelSource = retainNativeModelSource(call.modelInput?.source.owner);
		try {
			settleSubmissionModelInput(call, true);
			const targets = call.targets;
			call.targets = [];
			for (const target of targets) {
				const { childThreadId, predecessor } = target;
				const modelOwner = modelSource?.owner ?? owner;
				if (modelOwner.modelSource && ("child" in predecessor || predecessor.terminal)) dependencies.acceptContinuation(state, {
					...owner,
					claimDirectChild: void 0,
					rejectPendingDirectChild: void 0,
					onDirectChildAccepted: void 0
				}, childThreadId, call, modelOwner);
				if ("child" in predecessor) {
					call.targets.push(target);
					continue;
				}
				if (!predecessor.terminal) {
					dependencies.acceptContinuation(state, owner, childThreadId, call, modelOwner);
					continue;
				}
				operations.capture(state, {
					parentTurnId: call.parentTurnId,
					callId: call.callId,
					childThreadId,
					submissionId: call.submissionId,
					predecessorRunId: predecessor.runId,
					predecessorNativeTurnId: predecessor.nativeTurnId
				}, owner, true);
			}
			for (const { childThreadId } of call.targets) operations.observeKnownChild(childThreadId);
			if (!call.targets.length) {
				call.completionCustody?.release();
				call.completionCustody = void 0;
			}
		} finally {
			modelSource?.release();
		}
	}
	return {
		admitModelInput,
		hasPendingModelInput,
		retireReceiverModelInputs,
		observeCall,
		assertModelInputCurrent,
		acceptInteraction,
		readObservedSubmissionTurn,
		settleSubmissionModelInput,
		hasSubmissionCallCustody,
		observeSubmissionPredecessor,
		pruneSubmissionCalls,
		acceptNativeSubmission
	};
}
function captureSubmissionPredecessor(params) {
	const { state, known, child } = params;
	if (known?.parent !== state) return;
	if (!known.assignment.nativeTurnId) return child && child.runId === known.assignment.runId && !child.terminal && !known.assignment.terminal && !known.assignment.unanchored ? { child } : void 0;
	return {
		runId: known.assignment.runId,
		nativeTurnId: known.assignment.nativeTurnId,
		terminal: known.assignment.terminal || child?.nativeTurnState === "completed" || child?.nativeTurnState === "failed"
	};
}
// extensions/codex/src/app-server/event-projector-tool-progress.ts
const TRANSCRIPT_PROGRESS_SUPPRESSED_TOOL_NAMES = /* @__PURE__ */ new Set([
	"message",
	"messages",
	"reply",
	"send",
	"reaction",
	"react",
	"typing"
]);
function shouldEmitTranscriptToolProgress(toolName) {
	const normalized = toolName.trim().toLowerCase();
	return Boolean(normalized && !TRANSCRIPT_PROGRESS_SUPPRESSED_TOOL_NAMES.has(normalized));
}
var CodexToolProgressProjection = class {
	constructor(params, emitAgentEvent) {
		this.params = params;
		this.emitAgentEvent = emitAgentEvent;
		this.echoesByItem = /* @__PURE__ */ new Map();
		this.resultSummaryItemIds = /* @__PURE__ */ new Set();
		this.resultOutputItemIds = /* @__PURE__ */ new Set();
		this.transcriptProgressSuppressedIds = /* @__PURE__ */ new Set();
		this.resultOutputDeltaState = /* @__PURE__ */ new Map();
		this.output = new NativeToolOutputAccumulator("Codex");
		this.metas = /* @__PURE__ */ new Map();
		this.sideEffectingNativeIds = /* @__PURE__ */ new Set();
		this.hasDynamicSideEffects = false;
		this.transcriptProgressCallIds = /* @__PURE__ */ new Set();
		this.approvalTimeoutKinds = /* @__PURE__ */ new Map();
	}
	get outputTextByItem() {
		return this.output.textByItem;
	}
	isOutputTruncated(itemId) {
		return this.output.isTruncated(itemId);
	}
	get toolMetas() {
		return [...this.metas.values()];
	}
	getToolMeta(itemId) {
		return this.metas.get(itemId);
	}
	get lastToolError() {
		return this.lastNativeToolError;
	}
	get hasPotentialSideEffects() {
		return this.sideEffectingNativeIds.size > 0 || this.hasDynamicSideEffects;
	}
	approvalTimeoutExplanation(itemId, status) {
		const kind = isNonSuccessItemStatus(status) && this.approvalTimeoutKinds.get(itemId);
		return kind ? codexApprovalTimeoutText(kind) : void 0;
	}
	setLastToolError(error) {
		if (!error) {
			this.lastNativeToolError = void 0;
			return;
		}
		const terminalResolution = this.params.observeToolTerminal?.({
			toolName: error.toolName,
			...error.meta ? { meta: error.meta } : {},
			outcome: "failure",
			failure: {
				...error.errorCode ? { errorCode: error.errorCode } : {},
				...error.error ? { error: error.error } : {},
				...error.validationErrorSummary ? { validationErrorSummary: error.validationErrorSummary } : {},
				...error.timedOut ? { timedOut: true } : {},
				...error.middlewareError ? { middlewareError: true } : {}
			},
			nativeMutation: {
				mutatingAction: error.mutatingAction === true,
				replaySafe: error.mutatingAction !== true
			}
		});
		this.lastNativeToolError = terminalResolution?.lastToolError ?? (this.lastNativeToolError?.mutatingAction && error.mutatingAction !== true ? this.lastNativeToolError : error);
	}
	recordDynamicToolResult(params) {
		const resultText = collectDynamicToolContentText(params.contentItems);
		const existing = this.metas.get(params.callId);
		this.metas.set(params.callId, {
			toolName: existing?.toolName ?? params.tool,
			...existing?.meta ? { meta: existing.meta } : {},
			...params.asyncStarted === true ? {
				asyncStarted: true,
				...readAsyncStartedTaskIds({ details: params.details })
			} : {},
			...params.terminate === true && params.success ? { terminate: true } : {},
			isError: !params.success
		});
		if (params.terminalResolution) this.lastNativeToolError = params.terminalResolution.lastToolError;
		else if (!params.success) this.lastNativeToolError = {
			toolName: params.tool,
			error: resultText || (params.terminalType === "blocked" ? "codex dynamic tool blocked" : "codex dynamic tool failed")
		};
		else if (this.lastNativeToolError?.mutatingAction !== true) this.lastNativeToolError = void 0;
		this.hasDynamicSideEffects ||= params.sideEffectEvidence === true;
	}
	handleOutputDelta(params, toolName) {
		const itemId = readStringField(params, "itemId");
		const delta = readStringField(params, "delta");
		if (!itemId || !delta) return;
		const storedOutput = this.output.append(itemId, delta);
		this.rememberEcho(itemId, {
			displayText: storedOutput.text,
			rawLength: storedOutput.normalizedLength,
			rawPrefix: storedOutput.rawPrefix,
			streamedDisplay: true
		});
		this.emitAgentEvent({
			stream: "tool",
			data: {
				phase: "update",
				outputOnly: true,
				name: toolName,
				itemId,
				toolCallId: itemId,
				partialResult: Object.freeze({
					text: storedOutput.text,
					...storedOutput.liveOutput ? { liveOutput: Object.freeze(storedOutput.liveOutput) } : {}
				}),
				hideFromChannelProgress: true
			}
		});
		if (!this.shouldEmitToolOutput()) return;
		if (this.transcriptProgressSuppressedIds.has(itemId) || !shouldEmitTranscriptToolProgress(toolName)) return;
		const state = this.resultOutputDeltaState.get(itemId) ?? {
			chars: 0,
			messages: 0,
			truncated: false
		};
		if (state.truncated) return;
		const remainingChars = Math.max(0, TOOL_PROGRESS_OUTPUT_MAX_CHARS - state.chars);
		const chunk = delta.length > remainingChars ? truncateUtf16Safe$1(delta, remainingChars) : delta;
		state.chars += chunk.length;
		state.messages += 1;
		const reachedLimit = delta.length > remainingChars || state.chars >= TOOL_PROGRESS_OUTPUT_MAX_CHARS || state.messages >= MAX_TOOL_OUTPUT_DELTA_MESSAGES_PER_ITEM;
		if (reachedLimit) state.truncated = true;
		this.resultOutputDeltaState.set(itemId, state);
		this.emitToolResultMessage({
			itemId,
			text: formatNativeToolOutput(toolName, void 0, reachedLimit ? `${chunk}\n...(truncated)...` : chunk)
		});
	}
	recordNativeToolError(params) {
		const executionStarted = params.status !== "blocked";
		const mutatingAction = executionStarted && isMutatingNativeToolItem(params.item);
		const isFailure = isNonSuccessItemStatus(params.status);
		const approvalTimeoutExplanation = this.approvalTimeoutExplanation(params.item.id, params.status);
		const error = isFailure ? approvalTimeoutExplanation ?? itemToolError(params.item, params.status, this.output.textByItem) : void 0;
		const failure = error ? {
			...approvalTimeoutExplanation ? { errorCode: "approval_timeout" } : {},
			error,
			...approvalTimeoutExplanation ? { timedOut: true } : {}
		} : {};
		const terminalResolution = this.params.observeToolTerminal?.({
			toolCallId: params.item.id,
			toolName: params.name,
			arguments: itemToolArgs(params.item),
			...params.meta ? { meta: params.meta } : {},
			executionStarted,
			outcome: isFailure ? "failure" : "success",
			...isFailure ? { failure } : {},
			nativeMutation: {
				mutatingAction,
				replaySafe: !mutatingAction
			}
		});
		if (terminalResolution) {
			this.lastNativeToolError = terminalResolution.lastToolError;
			return;
		}
		if (isFailure) this.lastNativeToolError = {
			toolName: params.name,
			...params.meta ? { meta: params.meta } : {},
			...failure,
			...mutatingAction ? { mutatingAction: true } : {}
		};
		else if (this.lastNativeToolError?.mutatingAction !== true) this.lastNativeToolError = void 0;
	}
	emitToolResultSummary(item) {
		if (!item || item.type === "dynamicToolCall") return;
		if (!this.params.onToolResult || !this.shouldEmitToolResult()) return;
		if (this.resultSummaryItemIds.has(item.id)) return;
		const toolName = itemName(item);
		const args = itemToolArgs(item);
		if (!toolName || !shouldEmitTranscriptToolProgress(toolName)) return;
		this.resultSummaryItemIds.add(item.id);
		const meta = this.shouldIncludeFormattedMeta(isCommandBearingToolItem(item, args)) ? itemMeta(item, this.toolProgressDetailMode()) : void 0;
		this.emitToolResultMessage({
			itemId: item.id,
			text: formatNativeToolSummary(toolName, meta)
		});
	}
	emitToolResultOutput(item) {
		if (!item || item.type === "dynamicToolCall") return;
		if (!this.params.onToolResult || !this.shouldEmitToolOutput()) return;
		if (this.resultOutputItemIds.has(item.id) || this.resultOutputDeltaState.has(item.id)) return;
		const toolName = itemName(item);
		const output = itemOutputText(item, this.output.textByItem);
		if (!toolName || !output || !shouldEmitTranscriptToolProgress(toolName)) return;
		const meta = this.shouldIncludeFormattedMeta(isCommandBearingToolItem(item, itemToolArgs(item))) ? itemMeta(item, this.toolProgressDetailMode()) : void 0;
		this.emitToolResultMessage({
			itemId: item.id,
			text: formatNativeToolOutput(toolName, meta, output),
			finalOutput: true,
			isError: isNonSuccessItemStatus(itemStatus(item))
		});
	}
	recordToolMeta(item) {
		if (!item) return;
		if (isSideEffectingNativeToolItem(item)) this.sideEffectingNativeIds.add(item.id);
		else this.sideEffectingNativeIds.delete(item.id);
		const toolName = itemName(item);
		if (!toolName) return;
		const meta = itemMeta(item, this.toolProgressDetailMode());
		const existing = this.metas.get(item.id);
		const terminalStatus = auditNativeToolTerminalStatus(item);
		const isError = existing?.isError ?? (terminalStatus === "completed" ? false : terminalStatus === "failed" || terminalStatus === "blocked" ? true : void 0);
		this.metas.set(item.id, {
			toolName,
			...meta ? { meta } : {},
			...existing?.asyncStarted ? {
				asyncStarted: true,
				...existing.asyncTaskRunId ? { asyncTaskRunId: existing.asyncTaskRunId } : {},
				...existing.asyncTaskId ? { asyncTaskId: existing.asyncTaskId } : {}
			} : {},
			...existing?.terminate ? { terminate: true } : {},
			...isError === void 0 ? {} : { isError }
		});
	}
	recordToolFailure(id, toolName, sideEffectEvidence = false) {
		this.metas.set(id, {
			...this.metas.get(id),
			toolName,
			isError: true
		});
		if (sideEffectEvidence) this.sideEffectingNativeIds.add(id);
	}
	recordTranscriptCall(params) {
		if (params.hideFromChannelProgress || !shouldEmitTranscriptToolProgress(params.name)) this.transcriptProgressSuppressedIds.add(params.id);
		else {
			this.transcriptProgressSuppressedIds.delete(params.id);
			this.emitTranscriptToolCallProgress(params);
		}
	}
	matchesEcho(text) {
		for (const state of this.echoesByItem.values()) {
			if (state.streamedDisplayText === text || state.displayTexts.includes(text)) return true;
			if (state.streamedRawSignature && text.length === state.streamedRawSignature.length && text.startsWith(state.streamedRawSignature.prefix)) return true;
			for (const signature of state.rawSignatures) if (text.length === signature.length && text.startsWith(signature.prefix)) return true;
		}
		return false;
	}
	rememberCommandAggregateOutputEcho(item) {
		if (item?.type !== "commandExecution" || typeof item.aggregatedOutput !== "string") return;
		const signature = toolOutputRawEchoSignature(item.aggregatedOutput);
		if (signature) this.rememberEcho(item.id, signature);
	}
	toolProgressDetailMode() {
		return resolveCodexToolProgressDetailMode(this.params.toolProgressDetail);
	}
	emitToolResultMessage(params) {
		const rawText = params.text.trim();
		const text = truncateNativeToolTranscriptText(rawText, "Codex");
		if (!text) return;
		this.rememberEcho(params.itemId, {
			displayText: text,
			rawText
		});
		if (params.finalOutput) this.resultOutputItemIds.add(params.itemId);
		try {
			Promise.resolve(this.params.onToolResult?.({
				text,
				...(this.params.messageChannel || this.params.messageProvider) && { channelData: { openclawToolProgressId: `tool:${params.itemId}` } },
				...params.isError === true ? { isError: true } : {}
			})).catch(() => {});
		} catch {}
	}
	shouldEmitToolResult() {
		return typeof this.params.shouldEmitToolResult === "function" ? this.params.shouldEmitToolResult() : this.params.verboseLevel === "on" || this.params.verboseLevel === "full";
	}
	shouldEmitToolOutput() {
		return typeof this.params.shouldEmitToolOutput === "function" ? this.params.shouldEmitToolOutput() : this.params.verboseLevel === "full";
	}
	shouldIncludeFormattedMeta(commandBearing) {
		const channel = this.params.messageChannel ?? this.params.messageProvider;
		return !commandBearing || !channel && this.shouldEmitToolOutput();
	}
	emitTranscriptToolCallProgress(params) {
		if (params.name === "progress_card") return;
		this.transcriptProgressCallIds.add(params.id);
		const args = asNonArrayRecord(params.arguments);
		const meta = this.shouldIncludeFormattedMeta(isCodexCommandBearingToolCall(params.name, args)) ? inferToolMetaFromArgs(params.name, args, { detailMode: this.toolProgressDetailMode() }) : void 0;
		if (!this.params.onToolResult || !this.shouldEmitToolResult() || this.resultSummaryItemIds.has(params.id) || this.resultOutputDeltaState.has(params.id)) return;
		this.resultSummaryItemIds.add(params.id);
		this.emitToolResultMessage({
			itemId: params.id,
			text: formatNativeToolSummary(params.name, meta)
		});
	}
	recordTranscriptResult(params) {
		if (params.name === "progress_card" && !params.isError || this.transcriptProgressSuppressedIds.has(params.id) || !shouldEmitTranscriptToolProgress(params.name)) return;
		if (params.name === "progress_card" && this.shouldEmitToolResult()) this.emitToolResultMessage({
			itemId: params.id,
			text: formatNativeToolSummary(params.name),
			isError: true
		});
		if (!this.transcriptProgressCallIds.has(params.id)) this.emitTranscriptToolCallProgress({
			id: params.id,
			name: params.name,
			arguments: {}
		});
		if (!this.params.onToolResult || !this.shouldEmitToolOutput() || this.resultOutputItemIds.has(params.id) || this.resultOutputDeltaState.has(params.id)) return;
		const text = params.text?.trim();
		if (text) this.emitToolResultMessage({
			itemId: params.id,
			text: formatNativeToolOutput(params.name, void 0, text),
			finalOutput: true,
			isError: params.isError
		});
	}
	rememberEcho(itemId, signature) {
		if (!itemId) return;
		const existing = this.echoesByItem.get(itemId) ?? {
			displayTexts: [],
			rawSignatures: []
		};
		const displayText = signature.displayText?.trim();
		if (displayText) {
			if (signature.streamedDisplay) existing.streamedDisplayText = displayText;
			else if (!existing.displayTexts.includes(displayText)) {
				if (existing.displayTexts.length >= TOOL_PROGRESS_ECHO_SIGNATURE_CAP) existing.displayTexts.shift();
				existing.displayTexts.push(displayText);
			}
		}
		const rawText = signature.rawText?.trim();
		const rawLength = signature.rawLength ?? rawText?.length;
		const rawPrefix = signature.rawPrefix?.trim() ?? rawText;
		if (rawLength !== void 0 && rawPrefix && rawPrefix.length >= 1024) {
			const next = {
				length: rawLength,
				prefix: rawPrefix.slice(0, TOOL_TRANSCRIPT_OUTPUT_MAX_CHARS)
			};
			if (signature.streamedDisplay) existing.streamedRawSignature = next;
			else {
				const matchIndex = existing.rawSignatures.findIndex((entry) => entry.prefix === next.prefix);
				if (matchIndex >= 0) existing.rawSignatures[matchIndex] = next;
				else {
					if (existing.rawSignatures.length >= TOOL_PROGRESS_ECHO_SIGNATURE_CAP) existing.rawSignatures.shift();
					existing.rawSignatures.push(next);
				}
			}
		}
		this.echoesByItem.set(itemId, existing);
	}
};
// extensions/codex/src/app-server/event-projector-code-mode.ts
const IDENTIFIER = /[A-Za-z_$][\w$]*/u.source;
const STRING = /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|`(?:\\[\s\S]|[^`\\])*`/u.source;
const SCALAR = `(?:${STRING}|-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?|true|false|null)`;
const PROPERTY = `(?:${IDENTIFIER}|${STRING})\\s*:\\s*${SCALAR}`;
const INPUT = `(?:${STRING}|\\{\\s*(?:${PROPERTY}(?:\\s*,\\s*${PROPERTY})*\\s*,?)?\\s*\\})`;
const NATIVE_CALL = `await\\s+tools\\.(?<tool>apply_patch|exec_command)\\(\\s*(?<input>${INPUT}|${IDENTIFIER})\\s*\\)`;
const SEPARATOR = `\\s*(?:;|[\\r\\n])\\s*`;
const WRAPPER = new RegExp(`^\\s*(?://[^\\r\\n]*\\r?\\n\\s*)*(?:(?:const|let)\\s+(?<inputName>${IDENTIFIER})\\s*=\\s*(?<literal>${INPUT})${SEPARATOR})?(?:text\\(\\s*${NATIVE_CALL}\\s*\\)|(?:const|let)\\s+(?<resultName>${IDENTIFIER})\\s*=\\s*await\\s+tools\\.(?<boundTool>apply_patch|exec_command)\\(\\s*(?<boundInput>${INPUT}|${IDENTIFIER})\\s*\\)${SEPARATOR}text\\(\\s*\\k<resultName>\\s*\\))\\s*;?\\s*$`, "u");
function readStringLiteral(literal) {
	const quote = literal[0];
	let body = literal.slice(1, -1);
	if (quote !== "`" && /[\r\n]/u.test(body) || quote === "`" && body.includes("${")) throw new Error("not a static string");
	if (quote === "`") body = body.replace(/\r\n?/gu, "\n");
	return JSON.parse(`"${body.replace(/\\[\s\S]|["\r\n\t]/gu, (token) => token === "\\'" || token === "\\`" ? token.slice(1) : token.startsWith("\\") ? token : JSON.stringify(token).slice(1, -1))}"`);
}
function readLiteral(input) {
	if (!input.startsWith("{")) return readStringLiteral(input);
	const properties = new RegExp(`(${IDENTIFIER}|${STRING})\\s*:\\s*(${SCALAR})`, "gu");
	const entries = [];
	for (const match of input.matchAll(properties)) {
		const key = /^["'`]/u.test(match[1]) ? readStringLiteral(match[1]) : match[1];
		if (key === "__proto__") return;
		const value = match[2];
		entries.push([key, /^["'`]/u.test(value) ? readStringLiteral(value) : JSON.parse(value)]);
	}
	return Object.fromEntries(entries);
}
function readCodeModeNativeCall(source) {
	if (typeof source !== "string") return;
	const match = WRAPPER.exec(source)?.groups;
	if (!match || [match.inputName, match.resultName].some((name) => name === "tools" || name === "text") || match.inputName && match.inputName === match.resultName) return;
	const operand = match.input ?? match.boundInput;
	if (!operand || match.inputName && operand !== match.inputName) return;
	try {
		parse(`"use strict"; (async () => {\n${source}\n});`, { ecmaVersion: "latest" });
		const input = readLiteral(match.literal ?? operand);
		const tool = match.tool ?? match.boundTool;
		if (tool === "apply_patch" && typeof input === "string" && /^\*\*\* Begin Patch\r?\n[\s\S]*\r?\n\*\*\* End Patch(?:\r?\n)?$/u.test(input)) return {
			name: "apply_patch",
			arguments: { input }
		};
		if (tool === "exec_command" && isJsonObject(input) && typeof input.cmd === "string" && (input.workdir === void 0 || typeof input.workdir === "string")) return {
			name: "bash",
			arguments: {
				command: input.cmd,
				...typeof input.workdir === "string" ? { cwd: input.workdir } : {}
			}
		};
	} catch {}
}
function codeModeCommandFailed(output) {
	try {
		const result = JSON.parse(output);
		return isJsonObject(result) && typeof result.output === "string" && typeof result.wall_time_seconds === "number" && typeof result.exit_code === "number" && Number.isInteger(result.exit_code) && result.exit_code !== 0 && result.session_id === void 0;
	} catch {
		return false;
	}
}
const CODE_MODE_NESTED_CALL_ID = /^exec-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/u;
function isCodeModeNestedCallId(id) {
	return CODE_MODE_NESTED_CALL_ID.test(id);
}
// extensions/codex/src/app-server/event-projector-tool-transcript.ts
const MISSING_TOOL_RESULT_ERROR = "OpenClaw recorded a native Codex tool.call without a matching tool.result before the turn completed.";
const NATIVE_PATCH_REJECTION_RE = /^\s*(?:patch rejected:\s*writing outside of the project;\s*rejected by user approval settings|apply_patch verification failed:\s*\S[\s\S]*)\s*$/iu;
const NATIVE_COMMAND_WORKSPACE_REJECTION_RE = /^\s*command rejected:\s*writing outside of the project;\s*rejected by user approval settings\s*$/iu;
const CODE_MODE_RESULT_RE = /^\s*Script (completed|failed)\s*\r?\nWall time\s+\d+(?:\.\d+)?\s+seconds\s*\r?\nOutput:\s*([\s\S]*?)\s*$/iu;
const CODE_MODE_YIELD_RE = /^\s*Script running with cell ID (\S+)/u;
const MAX_TOOL_APPROVAL_REVIEWS = 16;
function toolApprovalReviewOutcome(state) {
	return state.denied ? "denied" : state.unresolvedReviewIds === null || state.unresolvedReviewIds.size > 0 ? "reviewing" : "approved";
}
function canConfirmNativeReads(command) {
	return typeof command === "string" && command.trim().length > 0 && !/[|;\r\n&]/.test(command.replaceAll("&&", ""));
}
var CodexToolTranscriptProjection = class {
	constructor(params, threadId, turnId, progress, nextTranscriptTimestamp, options = {}) {
		this.params = params;
		this.threadId = threadId;
		this.turnId = turnId;
		this.progress = progress;
		this.nextTranscriptTimestamp = nextTranscriptTimestamp;
		this.options = options;
		this.messages = [];
		this.resultIds = /* @__PURE__ */ new Set();
		this.callsById = /* @__PURE__ */ new Map();
		this.trajectoryResultIds = /* @__PURE__ */ new Set();
		this.trajectoryNamesById = /* @__PURE__ */ new Map();
		this.trajectoryItemsById = /* @__PURE__ */ new Map();
		this.afterToolCallObservedItemIds = /* @__PURE__ */ new Set();
		this.nativeSkillReadItemIds = /* @__PURE__ */ new Set();
		this.nativeMcpAppResultDetails = /* @__PURE__ */ new Map();
		this.approvalReviewsByCallId = /* @__PURE__ */ new Map();
		this.rawNativeToolOutputByCallId = /* @__PURE__ */ new Map();
		this.pendingRawOutputIds = /* @__PURE__ */ new Set();
		this.rawCallsById = /* @__PURE__ */ new Map();
		this.runningCodeModeCellIds = /* @__PURE__ */ new Set();
		this.yieldedCodeModeCallIdsByCell = /* @__PURE__ */ new Map();
		this.codeModeNativeCallsByCallId = /* @__PURE__ */ new Map();
	}
	get transcriptMessages() {
		return this.messages;
	}
	rawToolName(callId) {
		return this.rawCallsById.get(callId)?.name;
	}
	recordToolApprovalReview(toolCallId, reviewId, status, review) {
		const state = this.approvalReviewsByCallId.get(toolCallId) ?? {
			reviews: [],
			denied: false,
			unresolvedReviewIds: /* @__PURE__ */ new Set()
		};
		state.reviews = [...state.reviews.filter((candidate) => candidate.id !== reviewId), review].slice(-16);
		state.denied ||= [
			"denied",
			"timed_out",
			"aborted"
		].includes(status);
		const unresolved = state.unresolvedReviewIds;
		if (status === "in_progress") state.unresolvedReviewIds = unresolved && (unresolved.size < MAX_TOOL_APPROVAL_REVIEWS || unresolved.has(reviewId)) ? unresolved.add(reviewId) : null;
		else unresolved?.delete(reviewId);
		this.approvalReviewsByCallId.set(toolCallId, state);
		return toolApprovalReviewOutcome(state);
	}
	finalizeToolApprovalReviews(toolCallId) {
		const state = this.approvalReviewsByCallId.get(toolCallId);
		if (!state) return;
		state.unresolvedReviewIds = /* @__PURE__ */ new Set();
		return toolApprovalReviewOutcome(state);
	}
	recordDynamicToolResult(params, resultContentSource) {
		this.recordToolResult({
			id: params.callId,
			name: params.tool,
			text: collectDynamicToolContentText(params.contentItems),
			isError: !params.success,
			details: params.details,
			...resultContentSource ? { resultContentSource } : {}
		});
	}
	recordNativeToolCall(item) {
		if (item) {
			const call = this.nativeTranscriptCall(item);
			if (!call) return;
			const name = call.name;
			for (const pending of this.codeModeNativeCallsByCallId.values()) if (pending.call.name === name) pending.nativeItemObserved = true;
			this.recordToolCall(call);
		}
	}
	recordNativeToolResult(item, details) {
		if (!item || this.resultIds.has(item.id)) return;
		const name = item.type === "collabAgentToolCall" || item.type === "subAgentActivity" ? this.rawCallsById.get(item.id)?.name : isProjectedNativeToolItem(item) ? itemName(item) : void 0;
		if (!name) return;
		const status = itemStatus(item);
		const approvalTimeoutExplanation = this.progress.approvalTimeoutExplanation(item.id, status);
		this.recordToolResult({
			id: item.id,
			name,
			text: approvalTimeoutExplanation ?? this.rawNativeToolOutputByCallId.get(item.id) ?? itemTranscriptResultText(item, this.progress.outputTextByItem),
			isError: isNonSuccessItemStatus(status),
			...item.type === "commandExecution" && item.aggregatedOutput == null && this.progress.isOutputTruncated(item.id) ? { captureTruncated: true } : {},
			details,
			...item.type === "webSearch" ? { resultContentSource: "network" } : {}
		});
		this.progress.approvalTimeoutKinds.delete(item.id);
	}
	nativeTranscriptCall(item) {
		if (item.type === "collabAgentToolCall" || item.type === "subAgentActivity") return this.rawCallsById.get(item.id);
		const name = itemName(item);
		return isProjectedNativeToolItem(item) && name ? {
			id: item.id,
			name,
			arguments: itemToolArgs(item)
		} : void 0;
	}
	recordRawNativeToolItem(item) {
		const type = readStringField(item, "type");
		const callId = readStringField(item, "call_id") ?? readStringField(item, "callId");
		if (!callId) return;
		if ((type === "custom_tool_call" || type === "function_call") && typeof item.name === "string") {
			this.rawCallsById.set(callId, {
				id: callId,
				name: item.name,
				arguments: type === "custom_tool_call" ? { input: item.input } : { arguments: item.arguments }
			});
			this.pendingRawOutputIds.add(callId);
		}
		if ((type === "custom_tool_call" || type === "function_call") && (item.name === "apply_patch" || item.name === "exec_command" || item.name === "exec")) {
			let args;
			if (type === "custom_tool_call" && item.name === "apply_patch" && typeof item.input === "string") args = { input: item.input };
			else if (type === "custom_tool_call" && item.name === "exec") {
				const call = readCodeModeNativeCall(item.input);
				this.runningCodeModeCellIds.add(callId);
				if (call) this.codeModeNativeCallsByCallId.set(callId, {
					call,
					nativeItemObserved: false
				});
				else this.recordToolCall({
					id: callId,
					name: "exec",
					arguments: { input: item.input }
				});
				return;
			} else if (type === "function_call" && typeof item.arguments === "string") try {
				const parsed = JSON.parse(item.arguments);
				if (isJsonObject(parsed)) {
					if (item.name === "apply_patch") args = parsed;
					else {
						const command = readStringField(parsed, "cmd") ?? readStringField(parsed, "command");
						const patch = readInterceptedNativePatchInput(command);
						if (patch) {
							const workdir = readStringField(parsed, "workdir") ?? readStringField(parsed, "cwd");
							const cwd = patch.cwd ? workdir && !path.isAbsolute(patch.cwd) ? path.join(workdir, patch.cwd) : patch.cwd : workdir;
							args = {
								input: patch.input,
								...cwd ? { cwd } : {}
							};
						}
					}
				}
			} catch {
				return;
			}
			if (args) this.recordToolCall({
				id: callId,
				name: "apply_patch",
				arguments: args
			});
			return;
		}
		if (type !== "custom_tool_call_output" && type !== "function_call_output") return;
		this.pendingRawOutputIds.delete(callId);
		const text = readCodexResponseOutput(item);
		if (text === void 0) return;
		this.rawNativeToolOutputByCallId.set(callId, text);
		const rawCall = this.rawCallsById.get(callId);
		const responseText = typeof item.output === "string" ? item.output : collectDynamicToolContentText(item.output);
		const execution = rawCall?.name === "exec" || rawCall?.name === "wait" ? CODE_MODE_RESULT_RE.exec(responseText) : null;
		const codeModeCall = this.codeModeNativeCallsByCallId.get(callId);
		this.codeModeNativeCallsByCallId.delete(callId);
		const yieldedCell = CODE_MODE_YIELD_RE.exec(responseText)?.[1];
		if (rawCall?.name === "exec" && yieldedCell) this.yieldedCodeModeCallIdsByCell.set(yieldedCell, callId);
		else this.runningCodeModeCellIds.delete(callId);
		if (rawCall?.name === "wait" && !yieldedCell) {
			const waitedCell = readCodeModeWaitCellId(rawCall.arguments);
			const settled = waitedCell && this.yieldedCodeModeCallIdsByCell.get(waitedCell);
			if (settled) {
				this.yieldedCodeModeCallIdsByCell.delete(waitedCell);
				this.runningCodeModeCellIds.delete(settled);
			}
		}
		if (codeModeCall && !codeModeCall.nativeItemObserved) {
			const commandExecuted = execution?.[1]?.toLowerCase() === "completed" && codeModeCall.call.name === "bash";
			if (execution?.[1]?.toLowerCase() === "failed" || commandExecuted && codeModeCommandFailed(execution[2] ?? "")) {
				const failure = execution?.[2]?.replace(/^Script error:\s*/iu, "").trim() || text;
				this.progress.recordToolFailure(callId, codeModeCall.call.name, commandExecuted);
				this.recordToolCall({
					id: callId,
					...codeModeCall.call
				});
				this.recordToolResult({
					id: callId,
					name: codeModeCall.call.name,
					text: failure,
					isError: true
				});
				return;
			}
		}
		const result = this.messages.find((message) => message.role === "toolResult" && message.toolCallId === callId);
		if (!result) {
			const codeModeCell = type === "custom_tool_call_output" && rawCall?.name === "exec";
			if (rawCall && (codeModeCell || !this.callsById.has(callId))) {
				const isCommandFallback = type === "function_call_output" && rawCall.name === "exec_command";
				const name = isCommandFallback ? "bash" : rawCall.name;
				let args = rawCall.arguments;
				if (isCommandFallback && isJsonObject(args) && typeof args.arguments === "string") try {
					const parsed = JSON.parse(args.arguments);
					if (isJsonObject(parsed)) {
						const cwd = readStringField(parsed, "workdir") ?? readStringField(parsed, "cwd");
						args = {
							command: readStringField(parsed, "cmd") ?? readStringField(parsed, "command"),
							...cwd !== void 0 ? { cwd } : {}
						};
					}
				} catch {}
				const commandWorkspaceRejected = isCommandFallback && NATIVE_COMMAND_WORKSPACE_REJECTION_RE.test(text);
				if (commandWorkspaceRejected) this.progress.recordToolFailure(callId, name);
				this.recordToolCall({
					...rawCall,
					name,
					arguments: args
				});
				this.recordToolResult({
					id: callId,
					name,
					text,
					isError: commandWorkspaceRejected || execution?.[1]?.toLowerCase() === "failed",
					...!execution && !commandWorkspaceRejected ? { outcomeUnknown: true } : {}
				});
			} else if (this.callsById.get(callId)?.name === "apply_patch" && NATIVE_PATCH_REJECTION_RE.test(text)) {
				this.progress.recordToolFailure(callId, "apply_patch");
				this.recordToolResult({
					id: callId,
					name: "apply_patch",
					text,
					isError: true
				});
			}
			return;
		}
		result.content = this.createToolResultMessage({
			id: callId,
			name: result.toolName,
			text,
			isError: result.isError
		}).content;
		const metadata = Reflect.get(result, "__openclaw");
		Reflect.set(result, "__openclaw", {
			...isJsonObject(metadata) ? metadata : {},
			toolOutput: {
				source: "provider-response",
				modelInput: "unverified"
			}
		});
	}
	async prepareNativeToolResultDetails(item) {
		const preparedDetails = item?.type === "commandExecution" && typeof item.exitCode === "number" ? { exitCode: item.exitCode } : await this.prepareNativeMcpAppResultDetails(item);
		const approvalReviewState = item ? this.approvalReviewsByCallId.get(item.id) : void 0;
		const reviewDetails = approvalReviewState ? {
			approvalReviews: approvalReviewState.reviews,
			approvalReviewOutcome: toolApprovalReviewOutcome(approvalReviewState)
		} : void 0;
		return reviewDetails ? isJsonObject(preparedDetails) ? {
			...preparedDetails,
			...reviewDetails
		} : {
			...preparedDetails !== void 0 ? { toolDetails: preparedDetails } : {},
			...reviewDetails
		} : preparedDetails;
	}
	async prepareNativeMcpAppResultDetails(item) {
		if (!item || item.type !== "mcpToolCall" || itemStatus(item) === "running") return;
		if (this.nativeMcpAppResultDetails.has(item.id)) return this.nativeMcpAppResultDetails.get(item.id);
		if (!this.options.prepareNativeMcpAppResultDetails) return;
		this.nativeMcpAppResultDetails.set(item.id, void 0);
		try {
			const details = await this.options.prepareNativeMcpAppResultDetails(item);
			if (details !== void 0) this.nativeMcpAppResultDetails.set(item.id, details);
			return details;
		} catch (error) {
			embeddedAgentLog.debug("codex native MCP App preview preparation failed", {
				itemId: item.id,
				error
			});
			return;
		}
	}
	recordTrajectoryEvent(params) {
		if (params.phase === "start") {
			this.trajectoryNamesById.set(params.item.id, params.name);
			this.trajectoryItemsById.set(params.item.id, params.item);
			this.options.trajectoryRecorder?.recordEvent("tool.call", {
				threadId: this.threadId,
				turnId: this.turnId,
				itemId: params.item.id,
				toolCallId: params.item.id,
				name: params.name,
				arguments: params.args
			});
			return;
		}
		this.trajectoryResultIds.add(params.item.id);
		if (!this.options.trajectoryRecorder) return;
		const toolResult = itemToolResult(params.item);
		const output = this.progress.approvalTimeoutExplanation(params.item.id, params.status) ?? itemOutputText(params.item, this.progress.outputTextByItem);
		const status = params.status === "running" ? "running" : auditNativeToolTerminalStatus(params.item);
		this.options.trajectoryRecorder.recordEvent("tool.result", {
			threadId: this.threadId,
			turnId: this.turnId,
			itemId: params.item.id,
			toolCallId: params.item.id,
			name: params.name,
			status,
			isError: isNonSuccessItemStatus(params.status),
			...status === "running" || status === "unknown" ? {} : { success: status === "completed" },
			...toolResult ? { result: toolResult } : {},
			...output ? { output } : {}
		});
	}
	emitAfterToolCallObservation(item) {
		this.recordNativeSkillReads(item);
		if (!isProjectedNativeToolItem(item) || this.afterToolCallObservedItemIds.has(item.id) || this.options.nativePostToolUseRelayEnabled && isNativePostToolUseRelayItem(item)) return;
		const name = itemName(item);
		const status = itemStatus(item);
		if (!name || status === "running") return;
		this.afterToolCallObservedItemIds.add(item.id);
		const result = itemToolResult(item);
		const error = this.progress.approvalTimeoutExplanation(item.id, status) ?? itemToolError(item, status, this.progress.outputTextByItem);
		const startedAt = resolveStartedAtFromDurationMs(item.durationMs);
		const hookParams = {
			toolName: name,
			toolCallId: item.id,
			runId: this.params.runId,
			agentId: this.params.agentId,
			sessionId: this.params.sessionId,
			sessionKey: this.params.sessionKey,
			startArgs: itemToolArgs(item) ?? {},
			...result !== void 0 ? { result } : {},
			...error ? { error } : {},
			...startedAt !== void 0 ? { startedAt } : {}
		};
		setImmediate(() => {
			runAgentHarnessAfterToolCallHook(hookParams);
		});
	}
	recordNativeSkillReads(item) {
		const record = this.params.hostCapabilities?.recordNativeSkillUse;
		const toolName = itemName(item);
		if (!record || !toolName || item.type !== "commandExecution" || item.status !== "completed" || item.exitCode !== 0 || !canConfirmNativeReads(item.command) || this.nativeSkillReadItemIds.has(item.id)) return;
		this.nativeSkillReadItemIds.add(item.id);
		const actions = Array.isArray(item.commandActions) ? item.commandActions : [];
		const readPaths = new Set(actions.flatMap((action) => isJsonObject(action) && action.type === "read" && typeof action.path === "string" ? [action.path] : []));
		for (const readPath of readPaths) record({
			path: readPath,
			activation: "read",
			...item.cwd ? { cwd: item.cwd } : {},
			toolName,
			toolCallId: item.id
		});
	}
	synthesizeMissingToolResults(params) {
		if (!params.synthesize || !this.callsById.size && !this.trajectoryNamesById.size) return;
		const released = params.locallyReleasedYieldCallId ? this.callsById.get(params.locallyReleasedYieldCallId) : void 0;
		const interruptedForYield = released?.name === "sessions_yield" && this.resultIds.has(released.id);
		const missingTranscript = [];
		for (const call of this.callsById.values()) {
			if (this.resultIds.has(call.id)) continue;
			if (interruptedForYield && this.runningCodeModeCellIds.has(call.id) && this.pendingRawOutputIds.has(call.id)) this.recordToolResult({
				id: call.id,
				name: call.name,
				text: "Code Mode interrupted after sessions_yield paused the turn. The script's final outcome is unknown.",
				isError: false,
				outcomeUnknown: true,
				details: {
					status: "interrupted",
					reason: "sessions_yield"
				}
			});
			else missingTranscript.push([call.id, call.name]);
		}
		const missingTrajectory = [];
		for (const entry of this.trajectoryNamesById) if (!this.trajectoryResultIds.has(entry[0])) missingTrajectory.push(entry);
		if (missingTranscript.length === 0 && missingTrajectory.length === 0) return;
		for (const [id, name] of missingTranscript) {
			const processId = params.retainedCommands?.get(id);
			this.recordToolResult({
				id,
				name,
				text: processId ? formatRetainedCommandResult(processId) : formatMissingToolResultError({
					id,
					name
				}),
				isError: !processId,
				...processId ? { outcomeUnknown: true } : {},
				details: processId ? {
					status: "running",
					processId
				} : { reason: "missing_tool_result" }
			});
		}
		for (const [id, name] of missingTrajectory) {
			this.trajectoryResultIds.add(id);
			const processId = params.retainedCommands?.get(id);
			const text = processId ? formatRetainedCommandResult(processId) : formatMissingToolResultError({
				id,
				name
			});
			this.options.trajectoryRecorder?.recordEvent("tool.result", {
				threadId: this.threadId,
				turnId: this.turnId,
				itemId: id,
				toolCallId: id,
				name,
				status: processId ? "running" : "failed",
				isError: !processId,
				...!processId ? { success: false } : {},
				result: processId ? {
					status: "running",
					processId
				} : {
					status: "failed",
					reason: "missing_tool_result"
				},
				output: text
			});
		}
		const missingResults = [...missingTranscript, ...missingTrajectory].filter(([id]) => !params.retainedCommands?.get(id));
		if (missingResults.length === 0) return;
		if (params.terminalDisposition === "tool_error") {
			this.recordMissingToolError(missingResults);
			return;
		}
		if (params.terminalDisposition === "diagnostic_only") return;
		const missingCount = new Set(missingResults.map(([id]) => id)).size;
		return missingCount === 1 ? MISSING_TOOL_RESULT_ERROR : `${MISSING_TOOL_RESULT_ERROR} missingToolResultCount=${missingCount}`;
	}
	async readMirroredSessionMessages(signal) {
		return await readCodexMirroredSessionHistoryMessages({
			agentId: this.params.agentId,
			sessionFile: this.params.sessionFile,
			sessionId: this.params.sessionId,
			sessionKey: this.params.sessionKey,
			sessionTarget: this.params.sessionTarget
		}, void 0, signal) ?? [];
	}
	recordToolCall(params) {
		if (!params.id || !params.name || this.callsById.has(params.id)) return;
		const cellId = this.runningCodeModeCellIds.size === 1 && isCodeModeNestedCallId(params.id) ? this.runningCodeModeCellIds.values().next().value : void 0;
		const parentToolCallId = cellId !== params.id ? cellId : void 0;
		const cell = parentToolCallId ? this.rawCallsById.get(parentToolCallId) : void 0;
		if (cell) this.recordToolCall(cell);
		const message = attachCodexMirrorIdentity(this.createToolCallMessage(params, parentToolCallId), `${this.turnId}:tool:${params.id}:call`);
		this.progress.recordTranscriptCall(params);
		this.messages.push(message);
		this.options.checkpointMessage?.({ read: () => message });
	}
	recordToolResult(params) {
		if (!params.id || !params.name || this.resultIds.has(params.id)) return;
		this.resultIds.add(params.id);
		this.progress.recordTranscriptResult(params);
		const message = withToolResultContentSource(attachCodexMirrorIdentity(this.createToolResultMessage(params), `${this.turnId}:tool:${params.id}:result`), params.resultContentSource);
		this.messages.push(message);
		this.options.checkpointMessage?.({
			read: () => message,
			ready: () => !this.pendingRawOutputIds.has(params.id)
		});
	}
	recordMissingToolError(missing) {
		const first = missing.find(([, name]) => Boolean(name));
		if (!first || !first[0]) return;
		const [firstMissingId, recordedName] = first;
		const name = this.callsById.get(firstMissingId)?.name ?? recordedName;
		const item = this.trajectoryItemsById.get(firstMissingId);
		const meta = item ? itemMeta(item, this.progress.toolProgressDetailMode()) : this.progress.getToolMeta(firstMissingId)?.meta;
		this.progress.setLastToolError({
			toolName: name,
			...meta ? { meta } : {},
			error: formatMissingToolResultError({
				id: firstMissingId,
				name
			}),
			...item && isMutatingNativeToolItem(item) ? { mutatingAction: true } : {}
		});
	}
	createToolCallMessage(params, parentToolCallId) {
		const attribution = resolveCodexLocalRuntimeAttribution(this.params);
		const message = createAgentHarnessToolCallMessage({
			...attribution,
			api: attribution.api ?? "openai-chatgpt-responses",
			modelId: this.params.modelId
		}, params, this.nextTranscriptTimestamp());
		for (const block of message.content) if (block.type === "toolCall") {
			if (parentToolCallId) block.parentToolCallId = parentToolCallId;
			this.callsById.set(block.id, block);
		}
		return message;
	}
	createToolResultMessage(params) {
		const response = this.rawNativeToolOutputByCallId.get(params.id);
		return {
			...createAgentHarnessToolResultMessage({
				...params,
				text: response ?? params.text
			}, this.nextTranscriptTimestamp()),
			__openclaw: { toolOutput: {
				source: response === void 0 ? "execution" : "provider-response",
				modelInput: "unverified",
				...params.outcomeUnknown ? { outcome: "unknown" } : {},
				...response === void 0 && params.captureTruncated ? { captureTruncated: true } : {}
			} }
		};
	}
};
function formatRetainedCommandResult(processId) {
	return `Native command is still running with session handle ${processId}. Its final outcome is not yet available; use the native process-wait tool to collect it.`;
}
function formatMissingToolResultError(params) {
	return `${MISSING_TOOL_RESULT_ERROR} toolCallId=${params.id}; toolName=${params.name}`;
}
function resolveStartedAtFromDurationMs(durationMs) {
	if (typeof durationMs !== "number" || !Number.isFinite(durationMs)) return;
	return asDateTimestampMs(Date.now() - Math.max(0, durationMs));
}
function readCodeModeWaitCellId(args) {
	if (!isJsonObject(args) || typeof args.arguments !== "string") return;
	try {
		const parsed = JSON.parse(args.arguments);
		const cellId = isJsonObject(parsed) ? parsed.cell_id : void 0;
		return typeof cellId === "string" || typeof cellId === "number" ? String(cellId) : void 0;
	} catch {
		return;
	}
}
// extensions/codex/src/app-server/event-projector-events.ts
function emitCodexAgentEvent(params, event, clearedOccurrenceId) {
	try {
		const owned = {
			runId: params.runId,
			stream: event.stream,
			data: event.data,
			...params.sessionKey ? { sessionKey: params.sessionKey } : {}
		};
		if (clearedOccurrenceId) emitAgentEventWithAssistantSourceIfCurrent(owned, { itemId: clearedOccurrenceId });
		else emitAgentEvent(owned);
	} catch (error) {
		embeddedAgentLog.debug("codex app-server global agent event emit failed", { error });
	}
	try {
		const maybePromise = params.onAgentEvent?.(event);
		Promise.resolve(maybePromise).catch((error) => {
			embeddedAgentLog.debug("codex app-server agent event handler rejected", { error });
		});
	} catch (error) {
		embeddedAgentLog.debug("codex app-server agent event handler threw", { error });
	}
}
function guardianActionCommand(action) {
	if (!action) return;
	const directLabel = readStringField(action, "command") ?? readStringField(action, "target") ?? readStringField(action, "toolTitle") ?? readStringField(action, "reason");
	if (directLabel) return directLabel;
	const server = readStringField(action, "connectorName") ?? readStringField(action, "server");
	const tool = readStringField(action, "toolName");
	if (server && tool) return `${server}/${tool}`;
	const argv = Array.isArray(action.argv) ? action.argv.filter((value) => typeof value === "string") : [];
	return argv.length > 0 ? argv.join(" ") : readStringField(action, "program");
}
function normalizeApprovalReviewStatus(status) {
	return status === "inProgress" ? "in_progress" : status === "timedOut" ? "timed_out" : status;
}
const GUARDIAN_TIMEOUT_WARNING = "Automatic approval review timed out while evaluating the requested approval.";
function projectNormalizedToolItem(params) {
	const { item } = params;
	if (!item || !isProjectedNativeToolItem(item)) return;
	const name = itemName(item);
	if (!name) return;
	const status = params.phase === "result" ? itemStatus(item) : "running";
	const args = itemToolArgs(item);
	const commandBearing = isCommandBearingToolItem(item, args);
	const meta = itemMeta(item, params.detailMode);
	const emit = shouldEmitTranscriptToolProgress(name);
	const metadata = emit && params.phase === "result" ? itemToolResult(item) : void 0;
	const result = emit && params.phase === "result" && item.type === "commandExecution" ? {
		text: itemTranscriptResultText(item, params.outputTextByItem),
		exitCode: item.exitCode,
		details: metadata
	} : metadata;
	return {
		name,
		status,
		args,
		meta,
		event: emit ? {
			stream: "tool",
			data: {
				phase: params.phase,
				name,
				itemId: item.id,
				toolCallId: item.id,
				...meta ? { meta } : {},
				...commandBearing ? { commandBearing: true } : {},
				...params.phase === "start" && args ? { args } : {},
				...params.phase === "result" ? {
					status,
					isError: isNonSuccessItemStatus(status),
					...result ? { result } : {}
				} : {}
			}
		} : void 0
	};
}
var CodexEventProjection = class {
	constructor(provider, threadId, turnId, emitAgentEvent, toolProgress, toolTranscript, onNativeToolResultRecorded) {
		this.provider = provider;
		this.threadId = threadId;
		this.turnId = turnId;
		this.emitAgentEvent = emitAgentEvent;
		this.toolProgress = toolProgress;
		this.toolTranscript = toolTranscript;
		this.onNativeToolResultRecorded = onNativeToolResultRecorded;
		this.reviewCount = 0;
		this.safetyBufferingEnded = false;
	}
	get guardianReviewCount() {
		return this.reviewCount;
	}
	emitCompactionEnd(itemId, completed) {
		this.emitAgentEvent({
			stream: "compaction",
			data: {
				phase: "end",
				backend: "codex-app-server",
				completed,
				threadId: this.threadId,
				turnId: this.turnId,
				itemId
			}
		});
	}
	handleGuardianReview(method, params) {
		this.reviewCount += 1;
		const review = isJsonObject(params.review) ? params.review : void 0;
		const action = isJsonObject(params.action) ? params.action : void 0;
		const reviewId = readStringField(params, "reviewId");
		const targetItemId = readNullableString(params, "targetItemId");
		const command = guardianActionCommand(action);
		const reviewStatus = review ? readStringField(review, "status") : void 0;
		const status = normalizeApprovalReviewStatus(reviewStatus);
		const riskLevel = review ? readStringField(review, "riskLevel") : void 0;
		const userAuthorization = review ? readStringField(review, "userAuthorization") : void 0;
		const rationale = review ? readNullableString(review, "rationale") : void 0;
		const expectedWarning = status === "timed_out" ? GUARDIAN_TIMEOUT_WARNING : rationale && riskLevel && userAuthorization && (status === "approved" || status === "denied") ? `Automatic approval review ${status} (risk: ${riskLevel}, authorization: ${userAuthorization}): ${rationale}` : void 0;
		if (Boolean(targetItemId) && Boolean(reviewId) && this.pendingGuardianWarning === expectedWarning) this.pendingGuardianWarning = void 0;
		else this.flushPendingGuardianWarning();
		const threadId = readStringField(params, "threadId") ?? this.threadId;
		const turnId = readStringField(params, "turnId") ?? this.turnId;
		if (method.endsWith("/started")) this.activeGuardianReview = {
			reviewId,
			targetItemId,
			command,
			threadId,
			turnId
		};
		this.emitAgentEvent({
			stream: "codex_app_server.guardian",
			data: {
				method,
				phase: method.endsWith("/started") ? "started" : "completed",
				threadId,
				turnId,
				reviewId,
				targetItemId,
				decisionSource: readStringField(params, "decisionSource"),
				status: reviewStatus,
				riskLevel,
				userAuthorization,
				rationale,
				actionType: action ? readStringField(action, "type") : void 0,
				command
			}
		});
		if (reviewId && targetItemId && status) {
			const approvalReview = {
				id: reviewId,
				label: "Guardian",
				status,
				...riskLevel ? { riskLevel } : {},
				...userAuthorization ? { userAuthorization } : {},
				...rationale ? { rationale } : {}
			};
			const approvalReviewOutcome = this.toolTranscript.recordToolApprovalReview(targetItemId, reviewId, status, approvalReview);
			this.emitAgentEvent({
				stream: "tool",
				data: {
					phase: "review",
					toolCallId: targetItemId,
					hideFromChannelProgress: true,
					approvalReviewOutcome,
					review: approvalReview
				}
			});
		}
		if (method.endsWith("/completed") && this.activeGuardianReview?.reviewId === reviewId) this.activeGuardianReview = void 0;
	}
	handleGuardianWarning(params) {
		this.flushPendingGuardianWarning();
		const message = readStringField(params, "message");
		if (message) {
			this.pendingGuardianWarning = message;
			return;
		}
		this.emitAgentEvent({
			stream: "codex_app_server.guardian",
			data: {
				phase: "warning",
				message
			}
		});
	}
	handleWarning(params) {
		const message = readCodexAppServerWarningMessage(params);
		if (message) this.emitAgentEvent({
			stream: "notice",
			data: {
				phase: "warning",
				message
			}
		});
	}
	handleModelRerouted(params) {
		const fromModel = readStringField(params, "fromModel");
		const toModel = readStringField(params, "toModel");
		const reason = readStringField(params, "reason");
		this.responseModel = toModel ?? this.responseModel;
		if (fromModel && toModel && fromModel !== toModel) {
			this.emitAgentEvent({
				stream: "lifecycle",
				data: {
					phase: "model",
					provider: this.provider,
					model: toModel
				}
			});
			this.emitAgentEvent({
				stream: "fallback",
				data: {
					fromModel,
					toModel,
					...reason ? { reason } : {}
				}
			});
			if (reason === "highRiskCyberActivity") this.emitCyberNotice("fallback", {
				model: fromModel,
				fallbackModel: toModel
			});
		}
	}
	handleSafetyBuffering(params) {
		if (params.showBufferingUi === false) {
			this.clearSafetyBuffering();
			return;
		}
		if (this.safetyBufferingEnded || this.cyberNoticeState === "blocked" || this.cyberNoticeState === "fallback" || params.showBufferingUi !== true || !Array.isArray(params.useCases) || !params.useCases.includes("cyber")) return;
		const model = readStringField(params, "model");
		const fallbackModel = readStringField(params, "fasterModel");
		this.emitCyberNotice("buffering", {
			...model ? { model } : {},
			...fallbackModel ? { fallbackModel } : {}
		});
	}
	handleCyberPolicyError(codexErrorInfo, model) {
		if (codexErrorInfo !== "cyberPolicy" || this.cyberNoticeState === "blocked") return;
		this.emitCyberNotice("blocked", { model: this.responseModel ?? model });
	}
	endSafetyBuffering() {
		this.safetyBufferingEnded = true;
		this.clearSafetyBuffering();
	}
	markSafetyBufferingAssistantStarted() {
		if (this.cyberNoticeState === "buffering") this.endSafetyBuffering();
	}
	clearSafetyBuffering() {
		if (this.cyberNoticeState !== "buffering") return;
		this.emitCyberNotice("cleared");
	}
	emitCyberNotice(state, models = {}) {
		this.cyberNoticeState = state === "cleared" ? void 0 : state;
		if (this.provider !== "openai") return;
		this.emitAgentEvent({
			stream: "notice",
			data: {
				phase: "provider_policy",
				category: "cyber",
				state,
				provider: "openai",
				...models
			}
		});
	}
	handleRetry(params) {
		const rateLimited = isJsonObject(params.error) && params.error.codexErrorInfo === "rateLimitExceeded";
		this.emitAgentEvent({
			stream: "run_status",
			data: {
				phase: "retrying",
				reason: "codex_retry",
				message: rateLimited ? "Rate limited. The provider is retrying." : "Connection interrupted. The provider is retrying."
			}
		});
	}
	flushPendingGuardianWarning() {
		const pending = this.pendingGuardianWarning;
		if (!pending) return;
		this.pendingGuardianWarning = void 0;
		this.emitAgentEvent({
			stream: "codex_app_server.guardian",
			data: {
				phase: "warning",
				message: pending
			}
		});
	}
	handleStrictReviewRequired(params) {
		this.emitAgentEvent({
			stream: "codex_app_server.guardian",
			data: {
				method: "autoApprovalReview/strictReviewRequired",
				phase: "strict_review_required",
				threadId: readStringField(params, "threadId") ?? this.activeGuardianReview?.threadId ?? this.threadId,
				turnId: readStringField(params, "turnId") ?? this.activeGuardianReview?.turnId ?? this.turnId,
				reviewId: this.activeGuardianReview?.reviewId,
				targetItemId: this.activeGuardianReview?.targetItemId,
				command: this.activeGuardianReview?.command,
				startedAtMs: asFiniteNumber(params.startedAtMs)
			}
		});
	}
	handleHook(method, params) {
		const run = isJsonObject(params.run) ? params.run : void 0;
		if (!run) return;
		const durationMs = asFiniteNumber(run.durationMs);
		const entries = readHookOutputEntries(run.entries);
		const hookTurnId = readNullableString(params, "turnId");
		this.emitAgentEvent({
			stream: "codex_app_server.hook",
			data: {
				phase: method === "hook/started" ? "started" : "completed",
				threadId: this.threadId,
				turnId: hookTurnId === void 0 ? this.turnId : hookTurnId,
				hookRunId: readStringField(run, "id"),
				eventName: readStringField(run, "eventName"),
				handlerType: readStringField(run, "handlerType"),
				executionMode: readStringField(run, "executionMode"),
				scope: readStringField(run, "scope"),
				source: readStringField(run, "source"),
				sourcePath: readStringField(run, "sourcePath"),
				status: readStringField(run, "status"),
				statusMessage: readNullableString(run, "statusMessage"),
				...durationMs !== void 0 ? { durationMs } : {},
				...entries.length > 0 ? { entries } : {}
			}
		});
	}
	emitStandardItemEvent(params) {
		const { item } = params;
		if (!item) return;
		const activity = item.type === "subAgentActivity";
		if (activity && params.phase === "start") return;
		const subagent = activity || item.type === "collabAgentToolCall";
		const reference = (activity ? [readStringField(item, "agentThreadId")] : Array.isArray(item.receiverThreadIds) ? item.receiverThreadIds.filter((id) => typeof id === "string") : []).map(formatSubagentProgressReference).filter(Boolean).join(", ");
		const kind = subagent ? "tool" : itemKind(item);
		if (!kind) return;
		const name = subagent ? "subagents" : itemName(item);
		const args = itemToolArgs(item);
		const commandBearing = isCommandBearingToolItem(item, args);
		const subagentStatus = readStringField(item, activity ? "kind" : "status");
		const interaction = activity && subagentStatus === "interacted";
		const status = subagent && subagentStatus === "interrupted" ? "failed" : activity ? subagentStatus === "completed" || interaction ? "completed" : "running" : params.phase === "start" ? "running" : kind === "analysis" ? "completed" : unknownItemStatus(item) ? void 0 : itemStatus(item);
		const meta = subagent ? [
			reference,
			interaction ? "message sent" : activity ? subagentStatus : status,
			readStringField(item, activity ? "agentPath" : "tool")
		].filter(Boolean).join(": ") : itemMeta(item, this.toolProgress.toolProgressDetailMode());
		const suppressChannelProgress = shouldSuppressChannelProgressForItem(item);
		this.emitAgentEvent({
			stream: "item",
			data: projectAgentActivityItem({
				itemId: activity && !interaction ? `subagent:${readStringField(item, "agentThreadId") ?? item.id}` : item.id,
				phase: params.phase,
				kind,
				title: subagent ? "Subagent" : itemTitle(item),
				...status ? { status } : {},
				...status === void 0 ? {
					summary: "Outcome unknown",
					title: `${itemTitle(item)} — outcome unknown`
				} : {},
				toolCallId: item.id,
				...name ? { name } : {},
				...meta ? { meta } : {},
				...commandBearing ? { commandBearing: true } : {},
				...suppressChannelProgress ? { suppressChannelProgress: true } : {}
			}, {
				args,
				...item.type === "collabAgentToolCall" && item.tool === "wait" ? { nativeOperation: "wait" } : {}
			})
		});
	}
	async emitSnapshotOnlyNativeToolProgress(params) {
		const { item, activeItemIds, completedItemIds, isActive } = params;
		if (!isProjectedNativeToolItem(item) || !matchesCodexSnapshotTurn(item, this.turnId) || completedItemIds.has(item.id) || itemStatus(item) === "running") return;
		if (!activeItemIds.has(item.id)) {
			this.emitStandardItemEvent({
				phase: "start",
				item
			});
			await this.emitNormalizedToolItemEvent({
				phase: "start",
				item
			});
		}
		if (!isActive()) return;
		activeItemIds.delete(item.id);
		this.emitStandardItemEvent({
			phase: "end",
			item
		});
		await this.emitNormalizedToolItemEvent({
			phase: "result",
			item
		});
		completedItemIds.add(item.id);
	}
	async emitNormalizedToolItemEvent(params) {
		const projection = projectNormalizedToolItem({
			...params,
			detailMode: this.toolProgress.toolProgressDetailMode(),
			outputTextByItem: this.toolProgress.outputTextByItem
		});
		if (!projection || !params.item) return;
		const { item } = params;
		const { name, status, args, meta, event } = projection;
		const approvalReviewOutcome = params.phase === "result" ? this.toolTranscript.finalizeToolApprovalReviews(item.id) : void 0;
		if (event && approvalReviewOutcome) event.data.approvalReviewOutcome = approvalReviewOutcome;
		this.toolTranscript.recordTrajectoryEvent({
			phase: params.phase,
			item,
			name,
			args,
			status
		});
		if (params.phase === "result") this.toolProgress.recordNativeToolError({
			item,
			name,
			meta,
			status
		});
		if (event) {
			const activity = projectCodexToolActivity(item, params.phase, meta);
			if (activity && params.phase === "start") this.emitAgentEvent({
				stream: "item",
				data: activity
			});
			this.emitAgentEvent(event);
			if (activity && params.phase !== "start") this.emitAgentEvent({
				stream: "item",
				data: activity
			});
		}
		if (params.phase === "result") {
			this.toolTranscript.emitAfterToolCallObservation(item);
			await this.onNativeToolResultRecorded?.();
		}
	}
};
// extensions/codex/src/app-server/native-subagent-turn-observation.ts
function readCollaborationWait(item) {
	if (item?.type !== "collabAgentToolCall" || normalizeIdentifier(item.tool ?? void 0) !== "wait" || !Array.isArray(item.receiverThreadIds)) return;
	const receivers = [...new Set(readNativeSubagentThreadIds(item.receiverThreadIds).map((id) => id.trim()))];
	return {
		itemId: item.id,
		receivers: receivers.slice(0, 32),
		pendingCount: receivers.length
	};
}
var CodexNativeSubagentTurnObservation = class {
	constructor(callbacks) {
		this.callbacks = callbacks;
		this.observationSourceId = randomUUID();
		this.projectedActivityWaits = /* @__PURE__ */ new WeakSet();
	}
	invalidate(childState) {
		this.projectedActivityWaits.delete(childState);
		if (!childState.terminal && childState.activityObserved) this.callbacks.emitTaskEvent(childState, {
			stream: "execution",
			data: {
				state: "unknown",
				sourceId: this.observationSourceId,
				invalidate: true
			}
		});
	}
	markActivityUnknown(childState) {
		this.observeActivity(childState, "unknown", void 0, { executionId: childState.nativeTurnId });
	}
	refreshWaitDependency(childState, receiverThreadId) {
		const activityWait = childState.activityWait;
		if (childState.terminal || childState.nativeTurnState && childState.nativeTurnState !== "active" || this.callbacks.currentChild(childState.childThreadId) !== childState || activityWait?.wait.kind !== "children") return;
		const runId = this.callbacks.dependencyRunId(childState.parentThreadId, receiverThreadId);
		if (!runId) return;
		let changed = false;
		const dependencies = activityWait.wait.dependencies?.map((dependency) => {
			if (dependency.runId === runId || readCodexNativeSubagentRunId(dependency.runId)?.threadId !== receiverThreadId) return dependency;
			changed = true;
			return { runId };
		});
		if (!changed) return;
		const wait = {
			...activityWait.wait,
			dependencies
		};
		childState.activityWait = {
			...activityWait,
			wait
		};
		if (this.projectedActivityWaits.has(childState)) this.observeActivity(childState, "waiting", wait);
	}
	startWait(child, item, project = true) {
		const wait = item.pendingCount ? {
			kind: "children",
			dependencies: item.receivers.map((id) => ({ runId: this.callbacks.dependencyRunId(child.parentThreadId, id) ?? codexNativeSubagentRunId(id) })),
			pendingCount: item.pendingCount
		} : { kind: "agent_messages" };
		child.activityWait = {
			itemId: item.itemId,
			wait
		};
		if (project) this.observeActivity(child, "waiting", wait);
	}
	observeActivity(childState, state, wait, execution = childState.nativeTurnId ? { executionId: childState.nativeTurnId } : {}) {
		if (wait && wait === childState.activityWait?.wait) this.projectedActivityWaits.add(childState);
		else this.projectedActivityWaits.delete(childState);
		childState.activityObserved = true;
		this.callbacks.emitTaskEvent(childState, {
			stream: "execution",
			data: {
				state,
				sourceId: this.observationSourceId,
				...execution,
				...wait ? { wait } : {}
			}
		});
	}
	emitActivityEvent(child, event) {
		if (!child.activityObserved) this.observeActivity(child, "running");
		this.callbacks.emitTaskEvent(child, event);
	}
	emitChildTaskActivity(notification, childState) {
		const params = isJsonObject(notification.params) ? notification.params : void 0;
		if (!params) return;
		const turn = isJsonObject(params.turn) ? params.turn : void 0;
		const turnId = readStringField(params, "turnId") ?? readStringField(turn, "id");
		if (notification.method === "turn/started") {
			childState.nativeTurnId = turnId;
			childState.nativeTurnState = "active";
			childState.activityWait = void 0;
		} else if (turnId && childState.nativeTurnId && turnId !== childState.nativeTurnId) return;
		else if (childState.nativeTurnState && childState.nativeTurnState !== "active") return;
		else if (turnId) childState.nativeTurnId ??= turnId;
		const observe = (state, wait) => this.observeActivity(childState, state, wait);
		if (notification.method === "turn/started") {
			observe("running");
			this.callbacks.onTurnStarted(childState);
			return;
		}
		if (notification.method === "turn/completed") {
			childState.nativeTurnState = readNativeTurnEnd(turn);
			childState.activityWait = void 0;
			observe("unknown");
			const current = this.callbacks.onTurnEnded(childState);
			if (current?.nativeTurnId !== turnId && current?.nativeTurnState === "active") this.emitChildTaskActivity({
				method: "turn/started",
				params: {
					threadId: current.childThreadId,
					turn: { id: current.nativeTurnId }
				}
			}, current);
			return;
		}
		if (notification.method === "thread/status/changed") {
			const status = isJsonObject(params.status) ? params.status : void 0;
			if (status?.type === "active") {
				const flags = Array.isArray(status.activeFlags) ? status.activeFlags : [];
				const wait = flags.includes("waitingOnApproval") ? { kind: "approval" } : flags.includes("waitingOnUserInput") ? { kind: "user_input" } : childState.activityWait?.wait;
				observe(wait ? "waiting" : "running", wait);
			} else if (status?.type === "idle" || status?.type === "notLoaded" || status?.type === "systemError") {
				childState.activityWait = void 0;
				observe("unknown");
			}
			return;
		}
		if (notification.method === "item/agentMessage/delta" || notification.method === "item/reasoning/summaryTextDelta") {
			const delta = readStringField(params, "delta");
			if (delta) this.emitActivityEvent(childState, {
				stream: notification.method === "item/agentMessage/delta" ? "assistant" : "thinking",
				data: { delta }
			});
			return;
		}
		if (notification.method !== "item/started" && notification.method !== "item/completed") return;
		const item = readItem(params.item);
		const wait = readCollaborationWait(item);
		if (wait) {
			if (notification.method === "item/started") this.startWait(childState, wait);
			else if (childState.activityWait?.itemId === wait.itemId) {
				childState.activityWait = void 0;
				observe("running");
			}
			return;
		}
		if (item?.type === "agentMessage" && notification.method === "item/completed" && item.text) this.emitActivityEvent(childState, {
			stream: "assistant",
			data: { text: item.text }
		});
		const projection = projectNormalizedToolItem({
			phase: notification.method === "item/started" ? "start" : "result",
			item
		});
		if (projection?.event) this.emitActivityEvent(childState, projection.event);
	}
};
// extensions/codex/src/app-server/native-subagent-submission-owner.ts
var CodexNativeSubagentSubmissionOwner = class {
	constructor(dependencies) {
		this.dependencies = dependencies;
		this.calls = /* @__PURE__ */ new Map();
		this.pending = /* @__PURE__ */ new Map();
		this.writes = /* @__PURE__ */ new Map();
		this.deferredStarts = /* @__PURE__ */ new WeakMap();
		this.disposed = false;
		this.modelInputs = createNativeSubagentSubmissionCalls(this.calls, dependencies, this);
	}
	isCurrent(state) {
		if (this.disposed) return false;
		if (this.dependencies.isCurrent(state)) return true;
		this.retire(state);
		this.dependencies.onSettled(state);
		return false;
	}
	nativeParentThreadId(state, childThreadId) {
		const known = this.dependencies.knownChildren.get(childThreadId);
		return known?.parent === state ? known.nativeParentThreadId : state.parentThreadId;
	}
	isObserving(state, custody) {
		if (this.disposed || custody.phase === "promoting" || custody.phase === "settled" || !this.isCurrent(state)) return false;
		if (custody.phase === "detached" && (!this.dependencies.hasObservationBacking?.(state.parentThreadId, custody.receipt.childThreadId) || custody.completionCustody?.isCurrent() === false)) {
			this.finishCustody(state, custody);
			return false;
		}
		return true;
	}
	observeHookAcknowledgement(state, receipt, owner) {
		this.modelInputs.observeCall(state, receipt.parentTurnId, {
			id: receipt.callId,
			receiverThreadIds: [receipt.childThreadId]
		});
		const call = this.calls.get(state)?.get(`${receipt.parentTurnId}\0${receipt.callId}`);
		if (!call || call.closed) return;
		if (call.owner && call.owner !== owner || !call.targets.some((target) => target.childThreadId === receipt.childThreadId) && call.modelInput?.threadId !== receipt.childThreadId) throw new Error("Codex native submission receipt does not match its admitted call");
		call.owner ??= owner;
		call.submissionId = receipt.submissionId;
		this.modelInputs.acceptNativeSubmission(state, call);
	}
	observeOutput(state, turnId, item) {
		if (item.type !== "function_call_output" || !turnId) return;
		const key = `${turnId}\0${readStringField(item, "call_id") ?? ""}`;
		const call = this.calls.get(state)?.get(key);
		if (!call || call.closed) return;
		let output;
		try {
			output = JSON.parse(readStringField(item, "output") ?? "");
		} catch {}
		const submissionId = isJsonObject(output) ? readStringField(output, "submission_id")?.trim() : void 0;
		if (!submissionId) {
			call.closed = true;
			this.modelInputs.settleSubmissionModelInput(call, false);
			return;
		}
		call.submissionId = submissionId;
		this.modelInputs.acceptNativeSubmission(state, call);
	}
	bind(state, turnId) {
		for (const call of this.calls.get(state)?.values() ?? []) if (call.parentTurnId === turnId && call.submissionId) this.modelInputs.acceptNativeSubmission(state, call);
	}
	async restore(state, owner) {
		const custody = owner.completionCustody?.retain();
		try {
			const receipts = await state.submissionStore?.read() ?? [];
			await state.submissionStore?.assertCurrentAsync();
			if (this.disposed || !this.isCurrent(state) || custody && !custody.isCurrent()) return;
			for (const receipt of receipts) this.capture(state, receipt, void 0, false, custody);
		} catch (error) {
			embeddedAgentLog.warn("Cannot recover native follow-up submission receipts", { error: formatErrorMessage$1(error) });
		} finally {
			custody?.release();
		}
	}
	observeTurn(threadId, turn) {
		const turnId = readStringField(turn, "id");
		if (!turnId) return;
		this.observeKnownChild(threadId, turn);
		for (const [state, entries] of this.pending) for (const custody of entries.values()) if (custody.receipt.childThreadId === threadId && custody.receipt.submissionId === turnId) this.promote(state, custody, turn);
	}
	hasSubmission(childThreadId, turnId, interrupted) {
		const known = this.dependencies.knownChildren.get(childThreadId);
		if (!known || !turnId) return false;
		if (known.pendingTurns.some((turn) => turn.turnId === turnId && turn.admittedSubmission)) return true;
		for (const { receipt, phase } of this.pending.get(known.parent)?.values() ?? []) if (phase !== "settled" && receipt.childThreadId === childThreadId && (receipt.submissionId === turnId || interrupted?.has(receipt.submissionId) && receipt.predecessorNativeTurnId === turnId)) return true;
		return false;
	}
	pendingReceiptOrder(known) {
		const order = /* @__PURE__ */ new Map();
		for (const { receipt, phase } of this.pending.get(known.parent)?.values() ?? []) if (receipt.childThreadId === known.assignment.childThreadId && (phase === "captured" || phase === "detached")) order.set(receipt.submissionId, order.size);
		return order;
	}
	pendingStartIndex(known, turnId, index = known.pendingTurns.length) {
		if (!index) return 0;
		const order = this.pendingReceiptOrder(known);
		const current = order.get(turnId);
		if (current === void 0) return index;
		const next = known.pendingTurns.findIndex((other) => (order.get(other.turnId) ?? -1) > current);
		return next >= 0 && next < index ? next : index;
	}
	hasEarlierReceipt(known, turnId, earlierTurnId) {
		const order = this.pendingReceiptOrder(known);
		const earlier = earlierTurnId ? order.get(earlierTurnId) : 0;
		return earlier !== void 0 && earlier < (order.get(turnId) ?? 0);
	}
	*childSubmissions(state, child) {
		for (const custody of this.pending.get(state)?.values() ?? []) {
			const { childThreadId, submissionId } = custody.receipt;
			if (childThreadId === child.childThreadId && codexNativeSubagentRunId(childThreadId, submissionId) === child.runId) yield custody;
		}
	}
	promotedCompletionCustody(state, child) {
		for (const custody of this.childSubmissions(state, child)) if (custody.phase === "promoting") return custody.completionCustody;
	}
	hasCustody(state) {
		return Boolean(this.pending.get(state)?.size || this.writes.get(state)?.size) || [...this.calls.get(state)?.values() ?? []].some((call) => this.modelInputs.hasSubmissionCallCustody(state, call));
	}
	hasChildCustody(state, childThreadId) {
		return [...this.pending.get(state)?.values() ?? []].some((entry) => entry.receipt.childThreadId === childThreadId) || [...this.calls.get(state)?.values() ?? []].some((call) => call.targets.some((target) => target.childThreadId === childThreadId) && this.modelInputs.hasSubmissionCallCustody(state, call));
	}
	async settleWrites(state) {
		while (this.writes.get(state)?.size) await Promise.allSettled(this.writes.get(state));
	}
	async drain(state) {
		const calls = this.calls.get(state);
		this.modelInputs.pruneSubmissionCalls(state, calls);
		if (!calls?.size) this.calls.delete(state);
		await this.settleWrites(state);
		if (state.owners.size === 0) for (const custody of this.pending.get(state)?.values() ?? []) {
			if (custody.phase === "captured") {
				custody.phase = "detached";
				custody.owner = void 0;
				custody.release();
			}
			if (this.isObserving(state, custody)) this.pauseWhileWaiting(state, custody);
		}
	}
	retire(state, deliveries) {
		for (const call of this.calls.get(state)?.values() ?? []) {
			this.modelInputs.settleSubmissionModelInput(call, false);
			call.completionCustody?.release();
		}
		this.calls.delete(state);
		const entries = this.pending.get(state);
		for (const [key, custody] of entries ?? []) {
			if (deliveries) {
				const { childThreadId, submissionId } = custody.receipt;
				const child = deliveries.get(codexNativeSubagentRunId(childThreadId, submissionId));
				if (child?.terminal && child.pendingCompletion && child.parentThreadId === state.parentThreadId) continue;
			}
			entries?.delete(key);
			custody.phase = "settled";
			clearTimeout(custody.timer);
			custody.release();
			custody.completionCustody?.release();
		}
		if (!entries?.size) this.pending.delete(state);
	}
	beginDisposal() {
		this.disposed = true;
	}
	retryCompletionWrites(state) {
		for (const custody of this.pending.get(state)?.values() ?? []) if (custody.phase !== "settled") custody.retryCompletionWrite?.();
	}
	dispose(deliveries) {
		for (const state of /* @__PURE__ */ new Set([...this.pending.keys(), ...this.calls.keys()])) this.retire(state, deliveries);
	}
	observeKnownChild(threadId, turn) {
		for (const [state, calls] of this.calls) {
			if (!this.isCurrent(state)) continue;
			for (const call of calls.values()) this.modelInputs.observeSubmissionPredecessor(state, call, threadId, turn);
			this.dependencies.onSettled(state);
		}
	}
	restoreAssignment(state, receipt, completionCustody) {
		this.registerSubmission(state, receipt, {
			assignmentOnly: true,
			completionCustody
		})?.completionCustody?.settleExecution();
	}
	registerSubmission(state, receipt, { owner, persist, completionCustody, assignmentOnly }) {
		if (this.disposed || !this.isCurrent(state)) return;
		const entries = this.pending.get(state) ?? /* @__PURE__ */ new Map();
		const key = `${receipt.parentTurnId}\0${receipt.callId}\0${receipt.childThreadId}`;
		if (entries.has(key)) return;
		const foreground = !assignmentOnly && state.owners.size > 0;
		const custody = {
			completionCustody: completionCustody?.retain(),
			receipt,
			owner,
			release: foreground ? this.dependencies.retain(state, receipt.childThreadId) : () => {},
			recorded: Promise.resolve(),
			restartProtected: !persist,
			assignmentOnly,
			phase: assignmentOnly ? "promoting" : foreground ? "captured" : "detached",
			attempt: 0
		};
		entries.set(key, custody);
		this.pending.set(state, entries);
		return custody;
	}
	capture(state, receipt, owner, persist = false, completionCustody = owner?.completionCustody) {
		const custody = this.registerSubmission(state, receipt, {
			owner,
			persist,
			completionCustody
		});
		if (!custody) return;
		if (persist) {
			const assignment = this.dependencies.recordPendingAssignment(state, receipt, this.nativeParentThreadId(state, receipt.childThreadId));
			if (assignment) this.track(state, assignment.then(() => {
				custody.restartProtected = true;
			}));
		}
		if (persist && state.submissionStore) {
			custody.recorded = this.track(state, (async () => {
				if (!await state.submissionStore.record(receipt, () => this.dependencies.assertPersistenceCurrent(state))) throw new Error("Native submission binding changed before receipt persistence.");
				custody.restartProtected = true;
			})());
			custody.recorded.catch((error) => {
				embeddedAgentLog.warn("Accepted native follow-up lost restart protection; retaining local observation", { error: formatErrorMessage$1(error) });
			});
		}
		const observed = this.modelInputs.readObservedSubmissionTurn(state, receipt.childThreadId, receipt.submissionId);
		if (observed) this.promote(state, custody, observed);
		if (custody.phase !== "promoting") this.reconcile(state, custody);
	}
	admitNotification(threadId, notification) {
		const { method, params } = notification;
		const start = method === "turn/started";
		const completion = method === "turn/completed";
		if (!start && !completion && method !== "thread/status/changed" && method !== "item/started" && method !== "item/completed" && method !== "thread/closed" && method !== "thread/started") return true;
		const known = this.dependencies.knownChildren.get(threadId);
		if (!known) return true;
		const turnId = isJsonObject(params) && isJsonObject(params.turn) ? readStringField(params.turn, "id") : void 0;
		const queued = this.deferredStarts.get(known);
		if (queued) {
			if (method === "thread/closed" || method === "thread/started") this.deferredStarts.delete(known);
			else if (method === "thread/status/changed" && queued.current) {
				const activity = queued.byTurn.get(queued.current);
				if (activity) {
					if (!activity.completed && isJsonObject(params) && isJsonObject(params.status)) {
						activity.status = notification;
						activity.statusSuperseded = void 0;
						if (params.status.type !== "active") activity.wait = void 0;
					}
					return false;
				}
			} else if ((method === "item/started" || method === "item/completed") && isJsonObject(params)) {
				const activity = queued.byTurn.get(readStringField(params, "turnId") ?? "");
				if (activity) {
					const wait = readCollaborationWait(readItem(params.item));
					if (wait && (method === "item/started" || activity.wait?.itemId === wait.itemId)) {
						activity.statusSuperseded = true;
						activity.wait = method === "item/started" ? wait : void 0;
					}
				}
			} else if (completion && turnId) {
				const activity = queued.byTurn.get(turnId);
				if (activity?.custody.deferred) activity.completed = true;
				else queued.byTurn.delete(turnId);
			}
		}
		if (!start && !completion) return true;
		const target = this.turnTarget(threadId, turnId, start);
		const deferred = typeof target === "boolean" ? void 0 : target.custody.deferred;
		if (start && deferred?.start) return false;
		const newStart = start && turnId && !known.observedTurns.has(turnId) && !deferred?.completion;
		const olderStart = newStart && queued?.current && this.hasEarlierReceipt(known, queued.current, turnId);
		if (newStart && queued && !queued.byTurn.has(turnId) && !olderStart) queued.current = void 0;
		if (typeof target === "boolean") return completion || target;
		const { state, custody } = target;
		const wait = deferred ? void 0 : this.beginObservation(state, custody);
		const missedStart = completion && typeof wait === "function" && (!queued?.current || !queued.byTurn.has(queued.current) || this.hasEarlierReceipt(known, custody.receipt.submissionId, queued.current));
		if (turnId && (newStart && wait !== false || missedStart)) {
			const starts = queued ?? {
				byTurn: /* @__PURE__ */ new Map(),
				current: turnId
			};
			if (starts.byTurn.get(turnId)?.custody !== custody) {
				starts.byTurn.set(turnId, {
					custody,
					completed: completion || void 0
				});
				if (!olderStart) starts.current = turnId;
				this.deferredStarts.set(known, starts);
			}
		}
		if (typeof wait === "boolean") return wait;
		custody.deferred ??= {};
		if (start) custody.deferred.start ??= notification;
		else retainTurnCompletion(custody.deferred, notification);
		if (wait) this.replayWhenOpen(state, known, custody, wait).catch((error) => logRecoveryFailure(threadId, error));
		return false;
	}
	resumeActivity(child) {
		const known = this.dependencies.knownChildren.get(child.childThreadId);
		const queued = known && this.deferredStarts.get(known);
		if (!known || !queued || !child.nativeTurnId) return;
		const entry = queued.byTurn.get(child.nativeTurnId);
		if (!entry || this.dependencies.currentChild(child.childThreadId) !== child || child.terminal || child.nativeTurnState !== "active") return;
		queued.byTurn.delete(child.nativeTurnId);
		const { custody, status, wait } = entry;
		if (entry.completed || custody.phase === "settled" || custody.completionCustody?.isCurrent() === false || !this.isCurrent(known.parent)) return;
		if (wait) this.dependencies.startWait(child, wait, !status || entry.statusSuperseded === true);
		if (status) this.dependencies.replay(status, entry.statusSuperseded ? "recovery" : void 0).catch((error) => logRecoveryFailure(child.childThreadId, error));
	}
	async awaitAdmission(state, custody, wait) {
		try {
			await wait(custody.completionCustody?.signal);
			return true;
		} catch {
			if (this.isObserving(state, custody)) this.finishCustody(state, custody);
			return false;
		}
	}
	async replayWhenOpen(state, known, custody, wait) {
		const { childThreadId } = custody.receipt;
		const pending = custody.deferred;
		try {
			let admission = wait;
			while (typeof admission === "function") {
				if (!await this.awaitAdmission(state, custody, admission)) return;
				if (this.dependencies.knownChildren.get(childThreadId) !== known || known.parent !== state) return;
				admission = this.beginObservation(state, custody);
			}
			if (!admission) return;
		} finally {
			custody.deferred = void 0;
		}
		const { replay } = this.dependencies;
		await Promise.all([pending?.start && replay(pending.start), pending?.completion && replay(pending.completion)]);
	}
	async withModelTurn(request, capture) {
		const target = this.turnTarget(request.threadId, request.turnId);
		if (typeof target === "boolean") return target ? capture() : void 0;
		const { state, custody } = target;
		for (;;) {
			request.signal?.throwIfAborted();
			const admission = this.beginObservation(state, custody);
			if (typeof admission === "boolean") {
				if (!admission) return;
				break;
			}
			await admission(request.signal);
			if (this.dependencies.knownChildren.get(request.threadId)?.parent !== state || !this.isCurrent(state)) return;
			if (custody.phase === "promoting") break;
		}
		let source;
		try {
			source = await capture();
			if (source && custody.completionCustody?.isCurrent() === false) {
				source.release();
				return;
			}
			return source;
		} finally {
			if (!source && this.isObserving(state, custody)) this.pauseWhileWaiting(state, custody);
		}
	}
	turnTarget(threadId, turnId, start = false) {
		if (!threadId || !turnId) return true;
		const known = this.dependencies.knownChildren.get(threadId);
		if (!known) return true;
		const state = known.parent;
		let waiting = false;
		for (const custody of this.pending.get(state)?.values() ?? []) {
			if (custody.receipt.childThreadId !== threadId) continue;
			if (custody.phase === "detached") waiting = true;
			else if (!start || custody.phase !== "captured") continue;
			if (custody.receipt.submissionId === turnId) {
				if (known.pendingTurns.some((turn) => turn.admittedSubmission === custody.receipt)) return true;
				return {
					state,
					custody
				};
			}
		}
		return !waiting || state.owners.size > 0 || Boolean(state.pendingRegistrations?.size) || !known.assignment.terminal || known.pendingTurns.length > 0 || Boolean(findNativeChildInteraction(known, turnId, this.dependencies.admissionCustody.entries)?.interaction.modelSource) || [...this.calls.get(state)?.values() ?? []].some((call) => call.targets.some((target) => target.childThreadId === threadId));
	}
	persistQueuedCompletion(known, pending) {
		const submission = pending.admittedSubmission;
		const params = pending.completion?.params;
		if (submission && isJsonObject(params) && isJsonObject(params.turn) && params.turn.id === submission.submissionId && this.isCurrent(known.parent)) {
			pending.state = readNativeTurnEnd(params.turn);
			const observation = known.observedTurns.get(pending.turnId);
			if (observation) observation.state = pending.state;
			const observed = readTurnCompletion(params.turn, submission.childThreadId, pending.completionSource ?? "notification");
			const completion = observed && resolveNativeModelCompletion(pending, observed);
			if (completion && !isNoFinalCompletion(completion)) this.persistCompletion(known.parent, submission, completion, pending.completionCustody);
		}
	}
	persistCompletion(state, submission, completion, hold) {
		const custody = this.queuedCustody(state, submission);
		const parentThreadId = this.nativeParentThreadId(state, submission.childThreadId);
		const save = (current = custody?.completionCustody ?? hold) => {
			const finalAttempt = this.disposed;
			const write = this.dependencies.recordPendingAssignment(state, submission, parentThreadId, {
				completion,
				custody: current
			});
			if (!write || !custody) return;
			custody.retryCompletionWrite = void 0;
			write.catch(() => {
				if (finalAttempt || custody.phase === "settled" || !this.disposed && !this.isCurrent(state)) return;
				custody.retryCompletionWrite = save;
				if (!this.disposed && custody.phase === "promoting") this.scheduleRetry(state, custody);
			});
		};
		save(hold);
	}
	settleQueuedExecution(known, pending) {
		this.persistQueuedCompletion(known, pending);
		const submission = pending.admittedSubmission;
		if (submission) this.dependencies.admissionCustody.submissionInteraction(known.parent, submission)?.settleExecution();
		pending.admittedOwner = void 0;
		releaseNativeModelExecution(pending);
		pending.completionCustody?.settleExecution();
	}
	pauseWhileWaiting(state, custody) {
		if (!custody.restartProtected || custody.phase !== "detached" || !custody.timer || custody.resumeExecution) return;
		if (this.dependencies.knownChildren.get(custody.receipt.childThreadId)?.pendingTurns.some((turn) => turn.admittedSubmission === custody.receipt && turn.reconcilingInterruption)) return;
		const resumeModel = this.dependencies.admissionCustody.submissionInteraction(state, custody.receipt)?.pause();
		const resume = custody.completionCustody?.pauseExecution?.();
		if (resume || resumeModel) custody.resumeExecution = () => {
			const admitted = resume?.() ?? true;
			return admitted === true && resumeModel ? resumeModel() : admitted;
		};
	}
	beginObservation(state, custody) {
		if (!this.isObserving(state, custody)) return false;
		const result = custody.resumeExecution?.();
		if (typeof result === "function") return result;
		if (result === false) {
			this.finishCustody(state, custody);
			return false;
		}
		custody.resumeExecution = void 0;
		return true;
	}
	queuedCustody(state, receipt) {
		for (const custody of this.pending.get(state)?.values() ?? []) if (custody.receipt === receipt) return custody;
	}
	beginHandoff(state, receipt) {
		const custody = this.queuedCustody(state, receipt);
		if (!custody || this.beginObservation(state, custody) !== true) return;
		return () => this.pauseWhileWaiting(state, custody);
	}
	transferQueued(state, pending) {
		const receipt = pending.admittedSubmission;
		const custody = receipt && this.queuedCustody(state, receipt);
		if (custody) {
			this.transferExecution(custody);
			if (custody.pendingFailure && (!pending.completion || readEmptyCompletedTurn(pending.completion))) this.completePromotedTurn(state, custody, custody.pendingFailure).catch((error) => logRecoveryFailure(custody.receipt.childThreadId, error));
		}
	}
	transferResumed(state, receipt) {
		const custody = this.savedCustody(state, receipt);
		if (custody && this.isObserving(state, custody)) this.transferExecution(custody);
	}
	promote(state, custody, turn, history) {
		if (this.beginObservation(state, custody) !== true) return;
		if (!this.admitTurn(state, custody, turn, history)) {
			this.pauseWhileWaiting(state, custody);
			return;
		}
		this.transferExecution(custody);
	}
	transferExecution(custody) {
		if (custody.phase === "promoting" || custody.phase === "settled") return;
		custody.phase = "promoting";
		custody.completionCustody?.settleExecution();
		custody.resumeExecution = void 0;
		clearTimeout(custody.timer);
		custody.timer = void 0;
		custody.retryCompletionWrite?.();
		custody.release();
	}
	savedCustody(state, receipt) {
		for (const custody of this.pending.get(state)?.values() ?? []) if (isDeepStrictEqual(custody.receipt, receipt)) return custody;
	}
	recoverExecution(state, receipt) {
		const custody = receipt && this.savedCustody(state, receipt);
		return custody && this.beginObservation(state, custody) === true ? custody.completionCustody : void 0;
	}
	dropInterrupted(state, receipt) {
		const custody = this.savedCustody(state, receipt);
		if (custody) this.finishCustody(state, custody);
	}
	settleChildInput(state, child, completion) {
		for (const custody of this.childSubmissions(state, child)) {
			const { receipt } = custody;
			if (completion && custody.phase !== "settled" && receipt.submissionId === child.nativeTurnId && this.isCurrent(state)) {
				this.transferExecution(custody);
				this.persistCompletion(state, receipt, completion, child.completionCustody);
			}
			this.dependencies.admissionCustody.submissionInteraction(state, receipt)?.release();
		}
	}
	settleChild(state, child) {
		for (const custody of this.childSubmissions(state, child)) {
			if (custody.phase === "settled") continue;
			custody.phase = "settled";
			const settlement = (async () => {
				await custody.recorded.catch(() => {});
				try {
					if ((child.completionDelivery?.isConsumed() || child.subscriptionClosed && !child.pendingCompletion) && !custody.assignmentOnly && state.submissionStore) await state.submissionStore.consume(custody.receipt, () => this.dependencies.assertPersistenceCurrent(state));
				} catch (error) {
					embeddedAgentLog.warn("Native follow-up receipt remains for reconciliation", { error: formatErrorMessage$1(error) });
				} finally {
					if ([...this.pending.get(state)?.values() ?? []].includes(custody)) this.finishCustody(state, custody);
				}
			})();
			this.track(state, settlement);
		}
	}
	settleCancelled(state, child, assertCurrent) {
		const settlement = async () => {
			const assertAdmission = () => {
				this.dependencies.assertPersistenceCurrent(state);
				assertCurrent();
			};
			assertAdmission();
			for (const custody of this.childSubmissions(state, child)) {
				await custody.recorded;
				assertAdmission();
				if (!custody.assignmentOnly && state.submissionStore && !await state.submissionStore.consume(custody.receipt, assertAdmission)) throw new Error("Cancelled native follow-up receipt was not acknowledged.");
				this.finishCustody(state, custody);
				assertAdmission();
			}
		};
		return this.track(state, settlement());
	}
	async readSubmissionTurn(state, custody) {
		const receipt = custody.receipt;
		const childThreadId = receipt.childThreadId;
		if (!this.dependencies.prepareReceiver(state, childThreadId)) return;
		const isCurrent = () => custody.phase === "promoting" ? Boolean(this.promotedChild(state, custody)) : this.isObserving(state, custody);
		const history = new CodexThreadHistory(this.dependencies.client, childThreadId, isCurrent);
		const thread = await history.readThread();
		if (!isCurrent() || readThreadParentThreadId(thread) !== this.nativeParentThreadId(state, childThreadId)) return;
		const { turns } = await history.turns(thread, [receipt.predecessorNativeTurnId]);
		const successor = findCodexNativeSuccessorTurn(turns, receipt.predecessorNativeTurnId, receipt.submissionId);
		if (!successor || !isCurrent()) return;
		if (thread.historyMode === "paginated" && (successor.status === "completed" || successor.status === "failed")) {
			const child = this.promotedChild(state, custody);
			if (child && !awaitsTurnDetails(child)) {
				child.nativeTurnState = successor.status;
				this.dependencies.recovery.clearSystemErrorFallback(child);
			} else if (!child) {
				const known = this.dependencies.knownChildren.get(childThreadId);
				const pending = known?.pendingTurns.find((entry) => entry.admittedSubmission === receipt);
				if (pending && !pending.completion && known?.parent === state) pending.state = successor.status;
			}
		}
		const { turn, ...details } = await readHistoryCompletion(history, thread, successor, { retryMissingItems: true });
		if (!isJsonObject(turn)) return;
		turns[turns.indexOf(successor)] = turn;
		return {
			...details,
			turn,
			turns
		};
	}
	promotedChild(state, custody) {
		const { childThreadId, submissionId } = custody.receipt;
		const child = this.dependencies.completionChild(childThreadId, submissionId);
		if (!child || child.terminal || child.cancellationRequested || child.settledWithoutCompletion || child.nativeTurnId !== submissionId || child.runId !== codexNativeSubagentRunId(childThreadId, submissionId) || this.dependencies.knownChildren.get(childThreadId)?.parent !== state || this.queuedCustody(state, custody.receipt) !== custody || !this.isCurrent(state) || custody.completionCustody?.isCurrent() === false || child.completionCustody?.isCurrent() === false) return;
		return child;
	}
	async completePromotedTurn(state, custody, history) {
		const child = this.promotedChild(state, custody);
		if (!child) return;
		const { childThreadId } = custody.receipt;
		const { turn, completion, fallbackCompletion } = history;
		if (fallbackCompletion || completion && !isNoFinalCompletion(completion)) await this.dependencies.completeChild({
			method: "turn/completed",
			params: {
				threadId: childThreadId,
				turn
			}
		}, child, "history", history);
	}
	async reconcile(state, custody) {
		let admission = this.beginObservation(state, custody);
		while (typeof admission === "function") {
			if (!await this.awaitAdmission(state, custody, admission)) return;
			admission = this.beginObservation(state, custody);
		}
		if (!admission) return;
		if (custody.deferred?.completion) {
			this.scheduleRetry(state, custody);
			return;
		}
		try {
			custody.retryCompletionWrite?.();
			const observed = await this.readSubmissionTurn(state, custody);
			if (observed) {
				const { childThreadId, submissionId } = custody.receipt;
				const previous = this.dependencies.currentChild(childThreadId);
				if (previous && !previous.terminal && previous.nativeTurnId !== submissionId && this.isObserving(state, custody)) {
					this.admitTurn(state, custody, observed.turn, observed, { deferPromotion: true });
					await this.dependencies.recovery.reconcileRegisteredChild(previous).catch((error) => logRecoveryFailure(childThreadId, error));
				}
				if (custody.phase === "promoting") await this.completePromotedTurn(state, custody, observed);
				else this.promote(state, custody, observed.turn, observed);
			}
		} catch (error) {
			embeddedAgentLog.warn("Failed to reconcile an accepted native follow-up receipt", { error: formatErrorMessage$1(error) });
		}
		this.scheduleRetry(state, custody);
	}
	scheduleRetry(state, custody) {
		if (custody.timer || (custody.phase === "promoting" ? !custody.retryCompletionWrite : !this.isObserving(state, custody))) return;
		custody.timer = setTimeout(() => {
			custody.timer = void 0;
			if (custody.phase === "promoting") {
				if (this.isCurrent(state)) custody.retryCompletionWrite?.();
			} else this.reconcile(state, custody);
		}, delayForAttempt(DEFAULT_RECOVERY_POLL_DELAYS_MS, custody.attempt++));
		custody.timer.unref();
		this.pauseWhileWaiting(state, custody);
	}
	finishCustody(state, custody) {
		custody.phase = "settled";
		const known = this.dependencies.knownChildren.get(custody.receipt.childThreadId);
		const queued = known && this.deferredStarts.get(known);
		if (queued?.byTurn.get(custody.receipt.submissionId)?.custody === custody) queued.byTurn.delete(custody.receipt.submissionId);
		clearTimeout(custody.timer);
		const entries = this.pending.get(state);
		for (const [key, entry] of entries ?? []) if (entry === custody) entries.delete(key);
		if (!entries?.size) this.pending.delete(state);
		custody.release();
		custody.completionCustody?.release();
		this.dependencies.admissionCustody.submissionInteraction(state, custody.receipt)?.release();
		this.dependencies.onSettled(state);
	}
	admitTurn(state, custody, turn, observation, options) {
		const { receipt, owner, completionCustody } = custody;
		if (readStringField(turn, "id") !== receipt.submissionId || this.disposed || !this.isCurrent(state)) return false;
		const history = observation?.turns;
		const runId = codexNativeSubagentRunId(receipt.childThreadId, receipt.submissionId);
		let known = this.dependencies.knownChildren.get(receipt.childThreadId);
		if (!known) {
			if (!history) return false;
			this.dependencies.restoreKnownChild(state, {
				runId: receipt.predecessorRunId,
				childThreadId: receipt.childThreadId,
				nativeTurnId: receipt.predecessorNativeTurnId
			});
			known = this.dependencies.knownChildren.get(receipt.childThreadId);
			if (known && known.assignment.runId === receipt.predecessorRunId) known.assignment.terminal = true;
		}
		if (known?.parent !== state) return false;
		const currentChild = this.dependencies.currentChild(receipt.childThreadId);
		let queuedOnly = options?.deferPromotion ?? false;
		if (history) {
			const current = history.findIndex((entry) => readStringField(entry, "id") === known.assignment.nativeTurnId);
			const target = history.indexOf(turn);
			if (current < 0 || current > target) return false;
			queuedOnly ||= history.slice(current + 1, target).some((entry) => this.hasSubmission(receipt.childThreadId, readStringField(entry, "id")));
		}
		const nativeState = readStringField(turn, "status") === "inProgress" ? "active" : readNativeTurnEnd(turn);
		if (!nativeState) return false;
		const hasTerminalPayload = nativeState !== "active" && (observation ? Boolean(observation.completion || nativeState === "interrupted") : Array.isArray(turn.items));
		const liveResult = !history && hasTerminalPayload;
		const currentIsPredecessor = known.assignment.runId === receipt.predecessorRunId;
		const currentIsSubmission = known.assignment.runId === runId;
		if (!liveResult && !currentIsPredecessor && !currentIsSubmission && !known.pendingTurns.some((pending) => pending.turnId === receipt.submissionId)) {
			if (!history || !known.assignment.nativeTurnId) return false;
			const prior = findCodexNativeSuccessorTurn(history, receipt.predecessorNativeTurnId, known.assignment.nativeTurnId);
			if (!prior) return false;
			const distance = history.indexOf(turn) - history.indexOf(prior);
			const end = readNativeTurnEnd(prior);
			if (distance < 1 || !end || currentChild?.cancellationRequested) return false;
			queuedOnly ||= end === "interrupted" ? distance !== 1 || currentChild?.nativeTurnState !== "interrupted" : !known.assignment.terminal;
		}
		if (queuedOnly) {
			const completion = observation ? observation.completion ?? observation.fallbackCompletion : hasTerminalPayload && readTurnCompletion(turn, receipt.childThreadId, "notification");
			if (!completion || isNoFinalCompletion(completion) || currentChild?.cancellationRequested || currentIsSubmission) return false;
		}
		if (currentIsPredecessor && known.assignment.nativeTurnId !== receipt.predecessorNativeTurnId) return false;
		if (!history && nativeState === "active" && !currentIsSubmission && currentChild?.nativeTurnState === "interrupted") return false;
		if (currentIsSubmission) {
			const child = currentChild ?? this.dependencies.registerChild(state, {
				runId,
				childThreadId: receipt.childThreadId,
				nativeTurnId: receipt.submissionId
			}, {
				admitAssignment: true,
				completionCustody
			});
			if (!child) return false;
			child.completionCustody ??= completionCustody?.retain();
			if ((nativeState === "active" || nativeState === "interrupted") && child.nativeTurnId === receipt.submissionId && awaitsTurnDetails(child)) return true;
			child.nativeTurnState = nativeState;
		} else {
			let pending = known.pendingTurns.find((candidate) => candidate.turnId === receipt.submissionId);
			const index = pending ? known.pendingTurns.indexOf(pending) : known.pendingTurns.length;
			let verifiedOrder = Boolean(history && !queuedOnly);
			if (history && verifiedOrder && index > 0) {
				const target = history.indexOf(turn);
				const positions = new Map(history.map((entry, idx) => [readStringField(entry, "id"), idx]));
				for (const other of known.pendingTurns.slice(0, index)) {
					const position = positions.get(other.turnId);
					if (position !== void 0 && position > target) continue;
					if (position !== void 0 || !hasTerminalPayload || !this.hasEarlierReceipt(known, other.turnId, receipt.submissionId)) return false;
					verifiedOrder = false;
				}
			}
			const position = verifiedOrder ? 0 : this.pendingStartIndex(known, receipt.submissionId, index);
			if (!pending) {
				pending = {
					turnId: receipt.submissionId,
					state: nativeState
				};
				known.pendingTurns.splice(position, 0, pending);
				known.observedTurns.set(receipt.submissionId, {});
			} else if (position !== index) {
				known.pendingTurns.splice(index, 1);
				known.pendingTurns.splice(position, 0, pending);
			}
			if (!pending.completion) pending.state = nativeState;
			if (observation?.fallbackCompletion) custody.pendingFailure = {
				turn,
				fallbackCompletion: observation.fallbackCompletion
			};
			pending.admittedSubmission = receipt;
			pending.completionCustody ??= completionCustody?.retain();
			if (hasTerminalPayload) retainTurnCompletion(pending, {
				method: "turn/completed",
				params: {
					threadId: receipt.childThreadId,
					turn
				}
			}, history ? "history" : void 0);
			if (pending.completion) this.settleQueuedExecution(known, pending);
			else if (owner && pending.admittedOwner !== owner && [...state.owners.values()].includes(owner)) {
				pending.admittedOwner = owner;
				owner.onDirectChildAccepted?.();
			}
			if (queuedOnly) return false;
			this.dependencies.admitFollowup(known, verifiedOrder ? receipt.submissionId : void 0);
		}
		const child = this.dependencies.currentChild(receipt.childThreadId);
		if (child?.runId !== runId) return false;
		if (nativeState === "active") {
			if (child.nativeTurnState !== "active") return true;
			this.dependencies.resumeChild(child);
			if (history) this.resumeActivity(child);
		} else if (hasTerminalPayload || observation?.fallbackCompletion) this.dependencies.completeChild({
			method: "turn/completed",
			params: {
				threadId: receipt.childThreadId,
				turn
			}
		}, child, history ? "history" : "notification", observation).catch((error) => logRecoveryFailure(receipt.childThreadId, error));
		return true;
	}
	track(state, operation) {
		const writes = this.writes.get(state) ?? /* @__PURE__ */ new Set();
		writes.add(operation);
		this.writes.set(state, writes);
		const remove = () => {
			writes.delete(operation);
			if (!writes.size) this.writes.delete(state);
			this.dependencies.onSettled(state);
		};
		operation.then(remove, remove);
		return operation;
	}
};
// extensions/codex/src/app-server/native-subagent-monitor.ts
var native_subagent_monitor_exports = /* @__PURE__ */ __exportAll({ codexNativeSubagentMonitorRuntime: () => codexNativeSubagentMonitorRuntime });
function finalRecoveredCompletion(recovery) {
	const completion = recovery.completion;
	return completion && !isNoFinalCompletion(completion) ? completion : void 0;
}
function matchesAssignedRun(known, runId) {
	return known.assignment.runId === runId;
}
function matchesRecoveredTurn(known, child, recovery) {
	return Boolean(recovery.nativeTurnId) && recovery.nativeTurnId === child.nativeTurnId && matchesAssignedRun(known, child.runId);
}
function transferQueuedModelExecution(child, pending) {
	if (pending.modelSource) {
		releaseNativeModelExecution(child);
		child.modelExecution = pending.modelSource;
		pending.modelSource = void 0;
	}
	if (pending.cancelledModelTurnId === pending.turnId) child.cancelledModelTurnId = pending.turnId;
}
var Monitor = class {
	constructor(client, runtime = defaultNativeSubagentMonitorRuntime, options = {}) {
		this.client = client;
		this.runtime = runtime;
		this.parentStates = /* @__PURE__ */ new Map();
		this.retiredParentStates = /* @__PURE__ */ new WeakSet();
		this.childStates = /* @__PURE__ */ new Map();
		this.knownChildren = /* @__PURE__ */ new Map();
		this.childThreadIdsByAgentPath = /* @__PURE__ */ new Map();
		this.retiredChildren = new RetiredNativeChildPaths(this.childThreadIdsByAgentPath);
		this.cancellationReservations = /* @__PURE__ */ new Map();
		this.cancellationTurnWaiters = /* @__PURE__ */ new Map();
		this.parentThreadRetentions = /* @__PURE__ */ new Map();
		this.disposed = false;
		this.interruptModelExecution = options.interruptModelExecution;
		this.interruptChildAndWait = options.interruptChildAndWait;
		this.admissionCustody = new CodexNativeSubagentAdmissionCustody({
			parentStates: this.parentStates,
			knownChildren: this.knownChildren,
			childStates: this.childStates,
			runtime
		});
		this.retainClient = options.retainClient;
		this.retainParentThread = options.retainParentThread;
		this.claimChildThread = options.claimChildThread;
		this.retainChildThread = options.retainChildThread;
		this.releaseChildThread = options.releaseChildThread;
		this.childCloses = new CodexNativeSubagentCloseOwner(client, {
			isParentCurrent: (state) => this.isCurrentParent(state),
			isParentRetired: (state) => this.retiredParentStates.has(state),
			knownChild: (id) => this.knownChildren.get(id),
			currentChild: (id) => this.currentChild(id),
			isRegisteredChild: (child) => this.childStates.get(child.runId) === child,
			captureForget: options.captureChildThreadForget,
			clearRecoveryTimers: (child) => this.recovery.clearRecoveryTimers(child),
			markTerminalThread: (id, parentId) => this.recovery.markTerminalThread(id, parentId),
			unregisterChild: (child) => this.unregisterChild(child, { retainSubscription: false }),
			releaseClientRetentionIfIdle: () => this.releaseClientRetentionIfIdle(),
			pruneParent: (state) => this.pruneParentIfUnused(state)
		});
		this.historyRecovery = new CodexNativeSubagentHistoryRecovery(client, this.knownChildren, this.childStates, (threadId, turnId, interrupted) => this.submissions.hasSubmission(threadId, turnId, interrupted));
		this.completionDelivery = new CodexNativeSubagentCompletionDelivery({
			deliver: (params) => runtime.deliverAgentHarnessCompletion(params),
			children: this.childStates,
			parents: this.parentStates,
			retiredParents: this.retiredParentStates,
			isParentThreadRetained: (parentThreadId) => this.parentThreadRetentions.has(parentThreadId),
			hasRestoration: (state, childThreadId) => this.assignments.hasRestoration(state, childThreadId),
			unregisterChild: (child) => this.unregisterChild(child),
			abandon: (state, child, assertCurrent) => this.assignments.abandon(state, child, assertCurrent),
			settleNestedCompletion: (state, child, assertCurrent) => this.assignments.settleNestedCompletion(state, child, assertCurrent),
			releaseClientRetentionIfIdle: () => this.releaseClientRetentionIfIdle()
		});
		this.turnObservation = new CodexNativeSubagentTurnObservation({
			emitTaskEvent: (child, event) => this.admissionCustody.emitEvent(child, event),
			currentChild: (id) => this.currentChild(id),
			dependencyRunId: (parentThreadId, childThreadId) => {
				const receiver = this.knownChildren.get(childThreadId);
				return receiver?.parent.parentThreadId === parentThreadId ? receiver.assignment.runId : void 0;
			},
			onTurnStarted: (child) => this.submissions.resumeActivity(child),
			onTurnEnded: (child) => {
				if (child.nativeTurnState) {
					releaseNativeDirectChild(child);
					releaseNativeModelExecution(child);
				}
				const state = this.parentStates.get(child.parentThreadId);
				return state ? this.recordObservedChildTurn(state, child) : void 0;
			}
		});
		this.recovery = new CodexNativeSubagentRecoveryCoordinator({
			isDisposed: () => this.disposed,
			isRegisteredChild: (child) => this.childStates.get(child.runId) === child,
			parentState: (id) => this.parentStates.get(id),
			reconcileChildState: (child) => this.reconcileChildState(child),
			processCompletion: (state, child, completion, eventAt) => this.processCompletion(state, child, completion, eventAt)
		});
		this.removeNotificationHandler = client.addNotificationHandler((notification) => this.processNotification(notification));
		this.submissions = new CodexNativeSubagentSubmissionOwner({
			admissionCustody: this.admissionCustody,
			isCurrent: (state) => {
				if (!this.isCurrentParent(state)) return false;
				try {
					state.submissionStore?.assertCurrent();
					return true;
				} catch {
					return false;
				}
			},
			assertPersistenceCurrent: (state) => {
				if (this.retiredParentStates.has(state) || !this.disposed && this.parentStates.get(state.parentThreadId) !== state) throw new Error("Native submission parent generation is no longer current.");
			},
			parentOwner: (state, turnId) => this.resolveParentOwner(state, turnId),
			client: this.client,
			recovery: this.recovery,
			knownChildren: this.knownChildren,
			currentChild: (id) => this.currentChild(id),
			currentModelExecution: (id) => currentNativeModelExecution(id, this.parentStates, this.knownChildren, this.childStates),
			restoreKnownChild: (state, assignment) => this.restoreKnownChild(state, assignment),
			prepareReceiver: (state, threadId) => this.prepareReceiverChild(state, threadId),
			registerChild: (state, assignment, childOptions) => this.registerChildThread(state, assignment, childOptions),
			admitFollowup: (known, verifiedTurnId) => this.admitFollowupChild(known, void 0, verifiedTurnId),
			resumeChild: (child) => this.resumeChild(child),
			completionChild: (id, turnId) => this.completionChild(id, turnId),
			completeChild: (notification, child, source, history) => this.handleChildTurnCompletion(notification, child, source, history),
			replay: (notification, mode) => this.processNotification(notification, mode ?? "full"),
			startWait: (child, wait, project) => this.turnObservation.startWait(child, wait, project),
			retain: (state, threadId) => {
				const releases = [
					this.retainClient?.(),
					this.retainParentThread?.(state.parentThreadId),
					this.retainParentThread?.(threadId)
				];
				return () => {
					for (const release of releases.splice(0)) release?.();
				};
			},
			hasObservationBacking: options.hasObservationBacking,
			acceptContinuation: (state, owner, threadId, call, modelOwner) => {
				if (!call.submissionId) throw new Error("Codex model input admission requires its accepted submission ID");
				this.observeParentInteraction(state, owner, threadId, void 0, {
					parentTurnId: call.parentTurnId,
					itemId: call.callId,
					modelSourceTurnId: call.submissionId,
					modelOwner
				});
			},
			recordPendingAssignment: (state, receipt, nativeParentThreadId, answer) => this.assignments.recordSubmission(state, receipt, nativeParentThreadId, answer),
			onSettled: (state) => this.pruneParentIfUnused(state)
		});
		this.assignments = new CodexNativeSubagentAssignmentInventory({
			assertCurrent: (state) => {
				if (this.retiredParentStates.has(state) || !this.disposed && this.parentStates.get(state.parentThreadId) !== state) throw new Error("Native assignment parent is no longer current.");
			},
			isCurrent: (state) => this.isCurrentParent(state),
			hasObservationBacking: (parentId, childId) => {
				const child = this.currentChild(childId);
				return options.hasObservationBacking?.(parentId, childId, child?.terminal || child?.settledWithoutCompletion) ?? false;
			},
			isNativeChildThread: (threadId) => this.historyRecovery.isNativeChildThread(threadId),
			readHistory: (state, assignment, savedAssignments) => this.historyRecovery.read({
				...assignment,
				nativeTurnId: assignment.nativeTurnId
			}, {
				resumeInterrupted: assignment.recordedCompletion === void 0,
				restoreParentThreadId: assignment.nativeParentThreadId,
				savedAssignments,
				pendingInitialReceipt: this.resolveChildReceiptOwner(state, assignment.childThreadId).hasUnboundWait(assignment.childThreadId),
				predecessorNativeTurnId: assignment.submission?.predecessorNativeTurnId,
				recordedCompletion: assignment.recordedCompletion,
				initialAssignment: !readCodexNativeSubagentRunId(assignment.runId)?.turnId
			}),
			pendingReceiptPeers: (state, childThreadId, runId, recovery) => this.resolveChildReceiptOwner(state, childThreadId).pendingPeers(runId, finalRecoveredCompletion(recovery)?.result),
			order: (state, pending, verified, observed) => {
				const trackers = /* @__PURE__ */ new Map([[state.deliveryReceipts, []]]);
				for (const known of this.knownChildren.values()) if (known.parent === state) trackers.set(known.deliveryReceipts, []);
				const registered = /* @__PURE__ */ new Map();
				if (state.historyOwner) {
					const owner = state.historyOwner;
					const byTurn = /* @__PURE__ */ new Map();
					for (const child of this.childStates.values()) if (child.nativeTurnId && child.historyOwner && matchesNativeAssignmentLifecycle(child.historyOwner, owner)) byTurn.set(codexNativeSubagentRunId(child.childThreadId, child.nativeTurnId), child);
					state.restoredRunIds = [];
					for (const entry of pending) {
						if (!matchesNativeAssignmentLifecycle(entry.owner, owner)) continue;
						const { childThreadId, nativeTurnId } = entry;
						const child = this.childStates.get(entry.runId) ?? (nativeTurnId ? byTurn.get(codexNativeSubagentRunId(childThreadId, nativeTurnId)) : void 0);
						if (child?.nativeParentThreadId === entry.nativeParentThreadId && child.childThreadId === childThreadId) registered.set(entry.runId, child);
						const runId = registered.get(entry.runId)?.runId ?? entry.runId;
						state.restoredRunIds.push(runId);
						const known = this.knownChildren.get(childThreadId);
						const target = this.resolveChildReceiptOwner(state, childThreadId);
						const history = observed?.childThreadId === childThreadId ? observed : void 0;
						const turn = history?.turns.find((observedTurn) => observedTurn.turnId === nativeTurnId);
						trackers.get(target)?.push({
							runId,
							childThreadId,
							nativeTurnId,
							predecessorNativeTurnId: entry.submission?.predecessorNativeTurnId,
							successorClaim: entry.recordedCompletion || history?.awaitingSubmission === entry.runId || turn?.state === "completed" || turn?.state === "failed" ? "none" : turn?.state === "interrupted" ? "interrupted" : void 0,
							canRestoreAlone: Boolean(entry.recordedCompletion) || Boolean(nativeTurnId && history?.resumed?.has(nativeTurnId)) || turn?.state === "active",
							agentPaths: known?.parent === state ? known.agentPaths : void 0
						});
					}
				}
				const verifiedRunIds = verified?.map((row) => row.runId);
				const latest = verified?.at(-1);
				if (latest && verified) this.reconcileRestoredAssignment(state, registered, verified, latest, observed?.turns);
				for (const [tracker, positions] of trackers) this.completionDelivery.applyReceipts(state, tracker.reserve(positions, verifiedRunIds));
				return registered;
			},
			restore: async (state, assignment, recovery, batch, worker, delivered, existing) => {
				if (existing) {
					const original = this.parentStates.get(existing.parentThreadId);
					if (original && original.requesterSessionKey === state.requesterSessionKey && original.historyOwner && state.historyOwner && matchesNativeAssignmentLifecycle(original.historyOwner, state.historyOwner)) original.assignmentStore = state.assignmentStore;
					if (original !== state || existing.subscriptionClosed) return;
					if (recovery.agentPath) this.registerAgentPath(state, existing.childThreadId, recovery.agentPath);
					const known = this.knownChildren.get(existing.childThreadId);
					if (known?.parent === state && matchesRecoveredTurn(known, existing, recovery)) this.recordRecoveredInterruptions(known, recovery);
					if (recovery.nativeTurnState === "active" && known && matchesRecoveredTurn(known, existing, recovery) && !known.pendingTurns.length && !existing.terminal && !existing.settledWithoutCompletion && !existing.cancellationRequested) existing.nativeTurnState ??= "active";
					if (existing.terminal || existing.cancellationRequested || !recovery.nativeTurnId) return;
					if (existing.nativeTurnId === recovery.nativeTurnId && awaitsTurnDetails(existing) && existing.completionCustody?.isCurrent() !== false) {
						await this.processRecoveredCompletion(state, existing, recovery);
						return;
					}
					if (existing.nativeTurnId && (!existing.settledWithoutCompletion || !recovery.interruptedTurnIds?.has(existing.nativeTurnId))) return;
				}
				const custody = !batch.deliveryOnly || recovery.resumable || finalRecoveredCompletion(recovery) ? batch.custody : this.submissions.recoverExecution(state, assignment.submission);
				if (!custody) return;
				if (existing?.settledWithoutCompletion && !recovery.resumable) {
					existing.completionCustody ??= custody.retain();
					this.admissionCustody.bindEventSink(existing);
					this.resumeChild(existing);
				}
				const current = this.knownChildren.get(assignment.childThreadId)?.assignment;
				const order = state.restoredRunIds ?? [];
				const currentIndex = current ? order.indexOf(current.runId) : -1;
				const replacesRecorded = current?.terminal && recovery.nativeTurnState === "active" && recovery.nativeTurnId === assignment.nativeTurnId && worker.some((row) => row.runId === current.runId && row.recordedCompletion);
				const historical = current && !replacesRecorded && (currentIndex > order.indexOf(assignment.runId) || (currentIndex < 0 || assignment.recordedCompletion && this.childStates.get(current.runId)?.nativeTurnState === "active") && current.nativeTurnId && current.nativeTurnId !== recovery.nativeTurnId && !recovery.precedingTurnIds?.has(current.nativeTurnId));
				const child = existing ?? this.registerChildThread(state, {
					runId: assignment.runId,
					childThreadId: assignment.childThreadId,
					nativeTurnId: assignment.nativeTurnId
				}, {
					admitAssignment: historical ? void 0 : true,
					completionCustody: custody,
					historyOwner: assignment.owner,
					nativeParentThreadId: assignment.nativeParentThreadId,
					...recovery.agentPath ? { agentPath: recovery.agentPath } : {}
				});
				if (!child) return;
				const known = this.knownChildren.get(child.childThreadId);
				if (known?.parent === state && known.nativeParentThreadId === assignment.nativeParentThreadId) {
					for (const { nativeTurnId } of delivered) if (nativeTurnId && !known.observedTurns.has(nativeTurnId)) known.observedTurns.set(nativeTurnId, {});
				}
				child.recoverInitialAssignment = !readCodexNativeSubagentRunId(assignment.runId)?.turnId ? true : void 0;
				if (assignment.submission && !assignment.recordedCompletion && recovery.nativeTurnId === assignment.nativeTurnId && !recovery.resumable) this.submissions.restoreAssignment(state, assignment.submission, custody);
				this.recordRecoveredChildTurn(state, child, recovery);
				if (assignment.submission && !assignment.recordedCompletion && !recovery.resumable && recovery.nativeTurnId && recovery.nativeTurnId !== assignment.nativeTurnId && recovery.interruptedTurnIds?.has(assignment.submission.submissionId)) this.submissions.transferResumed(state, assignment.submission);
				if (recovery.resumable) this.settleResumableChild(state, child, recovery.nativeTurnId);
				else if (recovery.threadState === "active") this.observeActiveChild(child);
				else await this.processRecoveredCompletion(state, child, recovery);
			},
			dropInterrupted: (state, assignment, successor, acknowledged) => {
				const { runId, childThreadId, nativeTurnId, submission } = assignment;
				this.resolveChildReceiptOwner(state, childThreadId).dropInterrupted(runId);
				if (submission) this.submissions.dropInterrupted(state, submission);
				const child = this.childStates.get(runId);
				if (child?.parentThreadId === state.parentThreadId && child.nativeParentThreadId === assignment.nativeParentThreadId && child.childThreadId === childThreadId && child.nativeTurnId === nativeTurnId && child.historyOwner && matchesNativeAssignmentLifecycle(child.historyOwner, assignment.owner) && !child.terminal && !child.cancellationRequested && !child.pendingCompletion) {
					const known = this.knownChildren.get(childThreadId);
					if (known?.parent === state && matchesAssignedRun(known, runId) && known.assignment.nativeTurnId === nativeTurnId) {
						this.admitChildAssignment(known, {
							...successor,
							nativeTurnId: successor.nativeTurnId
						}, acknowledged !== void 0);
						if (acknowledged && successor.nativeTurnId) {
							this.recordRecoveredInterruptions(known, acknowledged);
							known.observedTurns.set(successor.nativeTurnId, { state: acknowledged.nativeTurnState });
							this.dropEndedTurns(known, /* @__PURE__ */ new Set([successor.nativeTurnId]));
							known.turnId = known.pendingTurns.at(-1)?.turnId ?? successor.nativeTurnId;
							this.admitFollowupChild(known);
						}
					}
					this.unregisterChild(child);
				}
			},
			resumeWaiting: (state) => this.completionDelivery.resumeWaiting(state),
			onSettled: (state) => this.pruneParentIfUnused(state)
		});
		this.resolveNotificationState = createCodexNativeSubagentNotificationRouter({
			resolveNativeParentState: this.resolveNativeParentState.bind(this),
			parentState: (id) => this.parentStates.get(id),
			currentChild: this.currentChild.bind(this),
			resolveParentOwner: this.resolveParentOwner.bind(this),
			registerChildThread: this.registerChildThread.bind(this),
			registerDirectSpawnChild: (state, turnId, evidence, owner) => this.admissionCustody.registerDirectSpawnChild(turnId, evidence, owner, (registration) => this.registerChildThread(state, evidence.childThreadId, registration)),
			observeParentInteraction: this.observeParentInteraction.bind(this),
			acceptInteraction: this.submissions.modelInputs.acceptInteraction,
			observeCall: this.submissions.modelInputs.observeCall
		});
		this.removeCloseHandler = client.addCloseHandler(() => {
			this.dispose().catch((error) => {
				embeddedAgentLog.warn("Failed to settle Codex native assignments after client closure", { error: formatErrorMessage$1(error) });
			});
		});
	}
	dispose() {
		if (this.disposal) return this.disposal;
		this.disposed = true;
		this.submissions.beginDisposal();
		this.removeNotificationHandler();
		this.removeCloseHandler();
		for (const childState of this.childStates.values()) {
			try {
				this.turnObservation.invalidate(childState);
			} catch (error) {
				embeddedAgentLog.debug("Native activity invalidation lost its owner", { error: formatErrorMessage$1(error) });
			}
			this.recovery.clearRecoveryTimers(childState);
		}
		const parents = [...this.parentStates.values()];
		for (const state of parents) {
			this.assignments.retire(state);
			notifyNativeModelSourceWaiters(state);
		}
		const pending = parents.some((state) => this.assignments.hasWrites(state) || this.submissions.hasCustody(state));
		if (!pending) this.finishDisposal();
		this.disposal = (async () => {
			await Promise.allSettled(parents.flatMap((state) => [this.submissions.drain(state), this.assignments.drain(state)]));
			if (pending) {
				await Promise.allSettled(parents.map(async (state) => {
					this.submissions.retryCompletionWrites(state);
					await this.assignments.drain(state);
				}));
				this.finishDisposal();
				await Promise.allSettled(parents.flatMap((state) => [this.submissions.drain(state), this.assignments.drain(state)]));
			}
			for (const state of parents) if (this.parentStates.get(state.parentThreadId) !== state) state.submissionStore?.release?.();
		})();
		return this.disposal;
	}
	finishDisposal() {
		this.submissions.dispose(this.childStates);
		for (const childState of this.childStates.values()) {
			releaseNativeDirectChild(childState);
			releaseNativeModelExecution(childState);
			if (childState.terminal && childState.pendingCompletion) {
				this.recovery.clearRecoveryTimers(childState);
				continue;
			}
			this.unregisterChild(childState);
		}
		this.releaseRetainedClient();
		for (const release of this.parentThreadRetentions.values()) release();
		this.parentThreadRetentions.clear();
		for (const state of this.parentStates.values()) {
			for (const owner of state.owners.values()) releaseCompletionCustody(owner);
			releaseNativeParentModelSources(state, this.knownChildren.values());
			state.owners.clear();
			state.turnIds.clear();
			notifyNativeModelSourceWaiters(state);
			this.childCloses.clear(state);
			this.completionDelivery.deliverDetached(state);
		}
		this.admissionCustody.retainOnly(() => false);
		for (const [parentThreadId] of this.parentStates) if (!this.hasChildrenForParent(parentThreadId)) this.parentStates.delete(parentThreadId);
		for (const known of this.knownChildren.values()) known.pendingTurns.forEach(releaseCompletionCustody);
		this.knownChildren.clear();
		this.childThreadIdsByAgentPath.clear();
	}
	registerParent(params) {
		return registerNativeSubagentParent(params, {
			states: this.parentStates,
			isClosed: () => this.disposed,
			isRetired: (state) => this.retiredParentStates.has(state),
			assertAdmissionCurrent: (input) => {
				for (const { params: request } of this.cancellationReservations.values()) if (input.agentId === request.agentId && input.requesterSessionKey === request.sessionKey && input.historyOwner?.sessionId === request.sessionId && input.historyOwner?.lifecycleRevision === request.lifecycleRevision && request.acceptsRequest(input.requestCustody)) throw new Error("Codex descendant cancellation is still settling");
			},
			runtime: this.runtime,
			submissions: this.submissions,
			assignments: this.assignments,
			closes: this.childCloses,
			deliverDetached: (state) => this.completionDelivery.deliverDetached(state),
			drainAdmissions: (state, owner, turnId) => this.drainPendingChildAdmissionEvidence(state, owner, turnId, true),
			clearAdmissions: () => this.clearUnconsumablePendingChildAdmissionEvidence(),
			prune: (state) => this.pruneParentIfUnused(state),
			pendingChildren: (state) => listNativePendingChildren(listNativeRequesterParents(this.parentStates, state), this.childStates, this.knownChildren),
			interruptModelExecution: this.interruptModelExecution
		});
	}
	async withDescendantCancellation(params, run) {
		params.assertCurrent();
		params.assertBindingCurrent?.();
		const { matchesOwner, matches, states } = captureNativeCancellationSelection(this.parentStates.get(params.parentThreadId), this.parentStates.values(), this.childStates.values(), params);
		const assertCustodyCurrent = () => {
			params.assertCurrent();
			if (this.disposed || states.some((state) => !this.isCurrentParent(state) || !matches(state) || !this.cancellationReservations.has(state))) throw new Error("Codex descendant cancellation reservation changed");
		};
		const assertCurrent = () => {
			assertCustodyCurrent();
			params.assertBindingCurrent?.();
			for (const state of states) state.assignmentStore?.assertCurrent();
		};
		if (states.some((state) => this.cancellationReservations.has(state))) throw new Error("Codex descendants already have a cancellation owner");
		const reservation = {
			params,
			accepted: false,
			lateAdmission: false
		};
		for (const state of states) this.cancellationReservations.set(state, reservation);
		let consumed = false;
		try {
			const cancellationResult = await run(async () => {
				assertCurrent();
				if (consumed) throw new Error("Codex descendant cancellation was already consumed");
				consumed = true;
				reservation.accepted = true;
				const deadline = performance.now() + CODEX_APP_SERVER_INTERRUPT_TIMEOUT_MS;
				const registrations = states.flatMap((state) => [...state.pendingRegistrations ?? []].filter(matchesOwner));
				const registrationResults = Promise.allSettled(registrations.map((owner) => waitForNativeCancellationWork(this.client, owner.registrationSettled ?? Promise.reject(/* @__PURE__ */ new Error("Codex pending registration has no settlement owner")), deadline)));
				const { matches: matchesChild, selected } = captureNativeCancellationChildren(this.childStates.values(), states, params, matchesOwner);
				const owners = new Set(states.flatMap((state) => [...state.owners.values(), ...state.pendingRegistrations ?? []]));
				const addOwner = (owner) => {
					if (owner) owners.add(owner);
				};
				for (const known of this.knownChildren.values()) if (states.includes(known.parent)) for (const pending of known.pendingTurns) {
					addOwner(pending.admittedOwner);
					addOwner(pending.modelSource?.owner);
				}
				for (const entries of this.admissionCustody.entries.values()) for (const evidence of entries) if (evidence.kind === "interaction" && states.some((state) => state.parentThreadId === evidence.parentThreadId)) {
					addOwner(evidence.owner);
					addOwner(evidence.modelOwner);
					addOwner(evidence.modelSource?.owner);
				}
				for (const child of selected) {
					addOwner(child.modelExecution?.owner);
					addOwner(child.directOwner);
				}
				for (const owner of owners) if (matchesOwner(owner)) owner.descendantsCancelled = true;
				return collectNativeCancellationResult({
					results: await Promise.allSettled(selected.map(async (child) => {
						const state = states.find((candidate) => candidate.parentThreadId === child.parentThreadId);
						if (!state) throw new Error("Codex descendant requester owner changed");
						let turnId = child.nativeTurnId;
						const requesterTurnRunId = child.requesterTurnRunId;
						const requestCustody = child.requestCustody;
						const cancelProcesses = child.cancelProcesses;
						const assertChildCustody = () => {
							assertCustodyCurrent();
							if (this.childStates.get(child.runId) !== child || this.currentChild(child.childThreadId) !== child || turnId !== void 0 && child.nativeTurnId !== turnId || child.requesterTurnRunId !== requesterTurnRunId || child.requestCustody !== requestCustody || child.cancelProcesses !== cancelProcesses || !params.acceptsRequest(requestCustody) || !matchesChild(child) || child.completionCustody && !child.completionCustody.isCurrent()) throw new Error("Codex descendant assignment changed before cancellation");
						};
						const assertChild = () => {
							assertCurrent();
							assertChildCustody();
						};
						assertChild();
						if (!child.terminal) {
							child.cancellationRequested = true;
							if (!turnId) {
								const observed = createDeferred$1();
								this.cancellationTurnWaiters.set(child, () => observed.resolve());
								try {
									if (!child.nativeTurnId && !child.terminalHandling) await waitForNativeCancellationWork(this.client, observed.promise, deadline);
								} finally {
									this.cancellationTurnWaiters.delete(child);
								}
								assertCurrent();
								if (child.requesterTurnRunId !== requesterTurnRunId) throw new Error("Codex descendant requester changed while awaiting its native turn");
								turnId = child.nativeTurnId;
							}
							if (!child.terminalHandling) {
								assertChild();
								if (child.nativeTurnState === "interrupted") child.terminalHandling = this.cancelInterruptedChild(state, child);
								else {
									const remaining = deadline - performance.now();
									if (!turnId || !this.interruptChildAndWait || remaining <= 0) throw new Error("Codex descendant has no exact cancellable native turn");
									const terminal = await this.interruptChildAndWait(child.childThreadId, turnId, assertChild, remaining);
									assertCurrent();
									if (!terminal) throw new Error("Codex descendant interruption did not reach its native terminal");
								}
							}
							const terminalHandling = child.terminalHandling;
							if (!terminalHandling && !child.terminal) throw new Error("Codex descendant terminal has not reached its completion owner");
							await terminalHandling;
							assertCurrent();
						}
						await this.completionDelivery.join(child);
						assertCurrent();
						const cancelled = child.cancellationRequested && child.pendingCompletion?.status === "cancelled";
						if (child.cancellationRequested && this.childStates.get(child.runId) === child) {
							assertChild();
							if (!turnId || !cancelProcesses) throw new Error("Codex descendant process cleanup has no exact execution owner");
							await cancelProcesses(child.childThreadId, turnId, assertChild);
							assertChild();
							if (!cancelled) {
								child.cancellationRequested = void 0;
								await this.completionDelivery.deliverPending(state, child);
								assertCurrent();
							}
						}
						if (cancelled && this.childStates.get(child.runId) === child) {
							assertChild();
							await this.submissions.settleCancelled(state, child, assertChildCustody);
							assertChild();
							await this.assignments.acknowledge(state, child, assertChildCustody);
							assertChild();
							this.unregisterChild(child);
						}
						if (this.childStates.get(child.runId) === child) throw new Error("Codex descendant completion delivery remains unsettled");
						if (!cancelled) {
							await this.assignments.drain(state);
							await this.submissions.drain(state);
							assertCurrent();
						}
						if (child.requesterTurnRunId !== requesterTurnRunId || child.requestCustody !== requestCustody || !matchesChild(child)) throw new Error("Codex descendant requester changed during settlement");
						return {
							killed: cancelled ? 1 : 0,
							cancelledRequesters: cancelled && requesterTurnRunId ? [{
								agentId: params.agentId,
								sessionKey: params.sessionKey,
								sessionId: params.sessionId,
								lifecycleRevision: params.lifecycleRevision,
								requesterTurnRunId
							}] : []
						};
					})),
					registrations: registrationResults,
					assertCurrent,
					children: this.knownChildren,
					parents: states,
					hasLateAdmission: () => reservation.lateAdmission
				});
			});
			assertCurrent();
			return cancellationResult;
		} finally {
			for (const state of states) {
				this.cancellationReservations.delete(state);
				this.pruneParentIfUnused(state);
			}
			if (reservation.accepted) {
				for (const known of this.knownChildren.values()) if (states.includes(known.parent) && known.assignment.terminal && known.pendingTurns[0]?.completion) this.admitFollowupChild(known);
			}
		}
	}
	captureModelSource(request) {
		return this.submissions.withModelTurn(request, () => this.captureAdmittedModelSource(request));
	}
	async captureAdmittedModelSource(request) {
		const capture = await captureNativeModelSource(request, {
			parents: this.parentStates,
			children: this.childStates,
			knownChildren: this.knownChildren,
			admissions: this.admissionCustody.entries,
			assertInputCurrent: (threadId, owner) => this.submissions.modelInputs.assertModelInputCurrent(threadId, owner),
			hasPendingInput: (input) => this.submissions.modelInputs.hasPendingModelInput(input),
			onExecutionAdmitted: (known) => {
				this.admitFollowupChild(known);
			},
			registerChildExecution: (state, modelRequest, agentPath, completionCustody) => {
				this.registerChildThread(state, {
					runId: codexNativeSubagentRunId(modelRequest.threadId, modelRequest.turnId),
					childThreadId: modelRequest.threadId,
					nativeTurnId: modelRequest.turnId
				}, {
					agentPath,
					completionCustody,
					nativeParentThreadId: modelRequest.parentThreadId,
					observedTurns: [{
						turnId: modelRequest.turnId,
						state: "active"
					}]
				});
			},
			isCurrent: (state) => this.isCurrentParent(state)
		});
		if (!capture) return;
		try {
			const known = this.knownChildren.get(request.threadId);
			if (known && this.admissionCustody.entries.size) this.clearUnconsumablePendingChildAdmissionEvidence();
			const child = known ? this.admitFollowupChild(known) : void 0;
			if (child?.nativeTurnId === request.turnId && child.settledWithoutCompletion) this.resumeChild(child);
			await this.persistModelAssignment(request, capture);
			request.signal?.throwIfAborted();
			capture.assertCurrent();
			return capture;
		} catch (error) {
			capture.release();
			throw error;
		}
	}
	async persistModelAssignment(request, capture) {
		const known = this.knownChildren.get(request.threadId);
		const store = known?.parent.assignmentStore;
		if (!known || !store) return;
		const state = known.parent;
		const child = this.currentChild(request.threadId);
		const current = child?.nativeTurnId === request.turnId ? child : void 0;
		const pending = known.pendingTurns.find((turn) => turn.turnId === request.turnId);
		const owner = current?.historyOwner ?? state.historyOwner;
		if (!owner || !current && !pending?.modelSource) throw new Error("Native model execution has no exact assignment owner.");
		const assertCurrent = () => {
			request.signal?.throwIfAborted();
			capture.assertCurrent();
			if (!this.isCurrentParent(state) || this.knownChildren.get(request.threadId) !== known || (current ? this.currentChild(request.threadId) !== current || current.terminal || current.settledWithoutCompletion || current.nativeTurnId !== request.turnId : !pending || !known.pendingTurns.includes(pending) || !pending.modelSource)) throw new Error("Native model execution assignment changed before admission.");
		};
		assertCurrent();
		await this.assignments.recordExecution(state, {
			runId: current?.runId ?? codexNativeSubagentRunId(request.threadId, request.turnId),
			childThreadId: request.threadId,
			nativeTurnId: request.turnId,
			nativeParentThreadId: known.nativeParentThreadId,
			owner
		}, assertCurrent);
		await store.assertCurrentAsync();
		assertCurrent();
		if (current?.modelExecution?.executionOwner.turnId === request.turnId && !known.pendingTurns.length) current.nativeTurnState ??= "active";
	}
	resolveModelThreadId(turnId) {
		return resolveNativeModelThreadId(turnId, this.parentStates, this.knownChildren, this.childStates, (state) => !this.disposed && !this.retiredParentStates.has(state));
	}
	prepareModelInput(request) {
		return prepareNativeModelToolInput(request, {
			client: this.client,
			parents: this.parentStates,
			children: this.childStates,
			knownChildren: this.knownChildren,
			isCurrent: (state) => this.isCurrentParent(state),
			interruptModelExecution: this.interruptModelExecution,
			currentModelExecution: (threadId) => currentNativeModelExecution(threadId, this.parentStates, this.knownChildren, this.childStates),
			admissions: this.admissionCustody.entries,
			canPrepareReceiver: (state, threadId) => this.canPrepareReceiverChild(state, threadId),
			retiredChildren: this.retiredChildren,
			prepareReceiver: (state, threadId, nativeParentThreadId) => this.prepareReceiverChild(state, threadId, nativeParentThreadId),
			registerChildThread: (state, threadId, options) => this.registerChildThread(state, threadId, options),
			admit: (state, owner, input, count, preparedOwner) => this.submissions.modelInputs.admitModelInput(state, owner, input, count, preparedOwner)
		});
	}
	releasePendingModelInputs(threadId) {
		this.submissions.modelInputs.retireReceiverModelInputs(threadId);
		releasePendingNativeModelInputs(threadId, this.admissionCustody.entries);
		this.clearUnconsumablePendingChildAdmissionEvidence();
		notifyNativeModelSourceChange("thread/closed", this.parentStates.values());
	}
	retireParent(parentThreadIdInput) {
		const current = this.parentStates.get(parentThreadIdInput.trim());
		const states = current ? listNativeRequesterParents(this.parentStates, current) : [];
		for (const state of states) this.retiredParentStates.add(state);
		const settlements = [];
		for (const state of states) {
			const parentThreadId = state.parentThreadId;
			this.assignments.retire(state);
			this.submissions.retire(state);
			for (const owner of state.owners.values()) releaseCompletionCustody(owner);
			releaseNativeParentModelSources(state, this.knownChildren.values());
			state.owners.clear();
			this.childCloses.clear(state);
			this.admissionCustody.retainOnly((evidence) => evidence.parentThreadId !== parentThreadId);
			settlements.push((async () => {
				await Promise.allSettled([this.submissions.drain(state), this.assignments.drain(state)]);
				await Promise.all([...this.childStates.values()].filter((child) => child.parentThreadId === parentThreadId).map((child) => this.childCloses.retireChild(state, child)));
				await this.assignments.drain(state);
				this.pruneParentIfUnused(state);
			})());
			this.pruneParentIfUnused(state);
			notifyNativeModelSourceWaiters(state);
		}
		return Promise.allSettled(settlements).then((results) => {
			const errors = results.flatMap((result) => result.status === "rejected" ? [result.reason] : []);
			if (errors.length === 1) throw errors[0];
			if (errors.length > 1) throw new AggregateError(errors, "Codex native parent retirement did not settle.", { cause: errors[0] });
		});
	}
	async processNotification(notification, replay) {
		if (!NATIVE_SUBAGENT_NOTIFICATION_METHODS.has(notification.method)) return;
		const handled = this.handleNotification(notification, replay);
		notifyNativeModelSourceChange(notification.method, this.parentStates.values());
		try {
			await handled;
		} finally {
			notifyNativeModelSourceChange(notification.method, this.parentStates.values());
		}
	}
	async handleNotification(notification, replay) {
		if (this.disposed) return;
		const params = isJsonObject(notification.params) ? notification.params : void 0;
		const startedThread = isJsonObject(params?.thread) ? params.thread : void 0;
		const threadId = readStringField(params, "threadId")?.trim() ?? readStringField(startedThread, "id")?.trim();
		const threadStatus = isJsonObject(params?.status) ? normalizeIdentifier(readStringField(params.status, "type")) : void 0;
		const loadOwner = threadId ? this.parentStates.get(threadId) ?? this.knownChildren.get(threadId) : void 0;
		if (loadOwner && (notification.method === "thread/started" || notification.method === "thread/closed" || notification.method === "thread/status/changed" && threadStatus)) {
			const loaded = notification.method !== "thread/closed" && threadStatus !== "notloaded";
			if (loadOwner.nativeLoad?.loaded !== loaded) loadOwner.nativeLoad = { loaded };
		}
		if (!replay && threadId && !this.submissions.admitNotification(threadId, notification)) return;
		if (notification.method === "thread/closed") {
			const closedThreadId = readStringField(params, "threadId");
			if (closedThreadId) this.releasePendingModelInputs(closedThreadId);
			closeNativeModelChild(readStringField(params, "threadId"), this.knownChildren, this.childStates, (state) => this.pruneParentIfUnused(state));
			return;
		}
		if (params && notification.method === "turn/started" && !this.observeNativeChildTurnStart(params)) return;
		if (notification.method === "turn/completed" && params) {
			const known = this.knownChildren.get(readStringField(params, "threadId") ?? "");
			const turn = isJsonObject(params.turn) ? params.turn : void 0;
			const turnId = readStringField(turn, "id");
			const pending = known?.pendingTurns.find((candidate) => candidate.turnId === turnId);
			const end = readNativeTurnEnd(turn);
			if (known && pending?.completion) {
				if (retainTurnCompletion(pending, notification)) this.submissions.settleQueuedExecution(known, pending);
				return;
			}
			if (pending) pending.state = end;
			const observed = turnId ? known?.observedTurns.get(turnId) : void 0;
			if (observed) observed.state = end;
			if (pending && known && turn && end && this.submissions.hasSubmission(known.assignment.childThreadId, pending.turnId)) {
				pending.completion = notification;
				this.submissions.settleQueuedExecution(known, pending);
				if (!pending.admittedSubmission) this.submissions.observeTurn(known.assignment.childThreadId, turn);
				else if (known.assignment.terminal || this.currentChild(known.assignment.childThreadId)?.nativeTurnState === "interrupted") this.admitFollowupChild(known);
				return;
			}
		}
		if (params && (notification.method === "turn/started" || notification.method === "turn/completed") && isJsonObject(params.turn)) this.submissions.observeTurn(readStringField(params, "threadId") ?? "", params.turn);
		const nativeNotification = readCodexNativeSubagentNotification(notification);
		const receiptTurn = readStringField(params, "turnId");
		const receiptParent = nativeNotification.receipts.length && threadId ? this.parentStates.get(threadId) : void 0;
		const arrivalOwner = receiptParent && nativeParentCompletionOwner(receiptParent, receiptTurn);
		const waitCallId = !replay && notification.method === "item/completed" && isJsonObject(params?.item) && params.item.tool === "wait" ? readStringField(params.item, "id") : void 0;
		const capture = () => receiptParent && receiptTurn ? arrivalOwner?.captureNativeWaitDecisions?.(receiptParent.parentThreadId, receiptTurn, waitCallId) : void 0;
		const receiptContext = !replay && arrivalOwner?.captureNativeWaitDecisions && receiptParent && params ? captureCodexTurnReceipt(this.client, receiptParent.parentThreadId, params, capture) : void 0;
		const immediateGroup = receiptContext ? void 0 : capture();
		if (notification.method === "rawResponseItem/completed" && params && isJsonObject(params.item)) {
			const parent = this.resolveNativeParentState(readStringField(params, "threadId") ?? "");
			if (parent) {
				this.submissions.observeOutput(parent, readStringField(params, "turnId"), params.item);
				await this.submissions.settleWrites(parent);
				if (!this.isCurrentParent(parent)) return;
			}
		}
		const notificationState = this.resolveNotificationState(notification);
		const parent = threadId ? this.parentStates.get(threadId) : void 0;
		if (parent) observeNativeParentTurn(parent, notification);
		const notificationTurnId = readStringField(params, "turnId") ?? (isJsonObject(params?.turn) ? readStringField(params.turn, "id") : void 0);
		if (!notificationState && !parent && (!threadId || !this.currentChild(threadId))) {
			if (!threadId || notification.method !== "turn/completed") return;
			if (!notificationTurnId || !this.completionChild(threadId, notificationTurnId)) {
				await this.assignments.observeUnboundCompletion(threadId);
				return;
			}
		}
		const pendingTurns = threadId ? this.knownChildren.get(threadId)?.pendingTurns : void 0;
		const pendingNativeTurn = pendingTurns?.some((pending) => !notificationTurnId || pending.turnId === notificationTurnId);
		if (pendingNativeTurn && threadId) {
			const previous = this.currentChild(threadId);
			if (previous) this.recovery.reconcileRegisteredChild(previous).catch((error) => {
				logRecoveryFailure(threadId, error);
				this.recovery.scheduleRecoveryPoll(previous);
			});
		}
		const isChildClose = isCodexNativeSubagentCloseNotification(notification);
		if (notificationState && isChildClose) await this.childCloses.observe(notification, notificationState);
		if (this.disposed || notificationState && !this.isCurrentParent(notificationState)) return;
		const childState = threadId && !pendingNativeTurn ? this.currentChild(threadId) : void 0;
		const recipient = nativeNotification.receipts.length ? arrivalOwner : parent && nativeParentCompletionOwner(parent, receiptTurn);
		if (parent && recipient && receiptTurn && (!nativeNotification.receipts.length || parent === receiptParent)) {
			const apply = (receiptGroup) => {
				if (this.disposed || !this.isCurrentParent(parent) || !isCapturedNativeReceiptCurrent(parent, receiptTurn, recipient)) return;
				observeCodexNativeSubagentDeliveryReceipts({
					state: parent,
					notification: nativeNotification,
					explicitWait: waitCallId !== void 0,
					captureWaits: receiptGroup && ((tracker, refresh) => receiptGroup(tracker, () => {
						if (this.isCurrentParent(parent) && isCapturedNativeReceiptCurrent(parent, receiptTurn, recipient)) refresh();
					})),
					knownChildren: this.knownChildren.values(),
					canSettleEarly: (runId) => this.completionDelivery.canSettleEarly(runId),
					applyReceipts: (runIds) => this.completionDelivery.applyReceipts(parent, runIds)
				});
			};
			if (receiptContext) receiptContext(apply);
			else apply(immediateGroup);
		}
		if (replay !== "recovery" && childState && !childState.terminal && (!pendingTurns?.length || notification.method === "turn/completed")) this.turnObservation.emitChildTaskActivity(notification, childState);
		if (!pendingNativeTurn) await this.handleChildTurnCompletion(notification, childState, replay === "history" ? "history" : "notification");
		if (!pendingNativeTurn && notification.method === "thread/status/changed" && threadId && threadStatus) {
			if (threadStatus !== "systemerror") {
				if (childState) this.recovery.clearSystemErrorFallback(childState);
			} else {
				if (childState && !childState.settledWithoutCompletion && !awaitsTurnDetails(childState)) {
					this.resumeChild(childState, { scheduleRecovery: false });
					this.recovery.setRecoveryFallback(childState, systemErrorFallbackCompletion(childState.childThreadId), Date.now());
				}
				this.reconcileChildThread(threadId).catch((error) => {
					logRecoveryFailure(threadId, error);
					return false;
				}).then((reconciled) => {
					if (!reconciled && childState && this.currentChild(threadId) === childState) this.recovery.scheduleRecoveryPoll(childState);
				});
			}
		}
		await this.handleCompletionNotification(nativeNotification);
	}
	resumeChild(childState, options = {}) {
		if (childState.terminal) return;
		this.observeActiveChild(childState);
		this.recovery.clearRecoveryTimers(childState);
		childState.recoveryAttempt = 0;
		if (options.scheduleRecovery !== false) this.recovery.scheduleRecoveryPoll(childState);
	}
	observeActiveChild(childState) {
		childState.settledWithoutCompletion = false;
		childState.fallbackCompletion = void 0;
		this.releaseClientRetention ??= this.retainClient?.();
		this.retainParentThreadForChild(childState.parentThreadId);
	}
	settleResumableChild(state, childState, interruptedTurnId) {
		if (childState.terminal || childState.nativeTurnId !== interruptedTurnId) return;
		childState.settledWithoutCompletion = true;
		this.submissions.settleChildInput(state, childState);
		releaseCompletionCustody(childState);
		childState.emitEvent = void 0;
		childState.fallbackCompletion = void 0;
		releaseNativeDirectChild(childState);
		releaseNativeModelExecution(childState);
		this.recovery.clearRecoveryTimers(childState);
		this.releaseParentThreadIfChildrenSettled(childState.parentThreadId);
		this.releaseClientRetentionIfIdle();
	}
	completionChild(threadId, turnId, current = this.currentChild(threadId)) {
		if (current?.nativeTurnId === turnId) return current;
		const known = this.knownChildren.get(threadId);
		if (known) {
			for (const child of this.childStates.values()) if (child.childThreadId === threadId && child.nativeTurnId === turnId && child.parentThreadId === known.parent.parentThreadId && child.deliveryReceipts === known.deliveryReceipts && !child.terminal && !child.settledWithoutCompletion && !child.cancellationRequested && awaitsTurnDetails(child)) return child;
		}
		return current;
	}
	handleChildTurnCompletion(notification, observedChild, source, history) {
		if (notification.method !== "turn/completed") return Promise.resolve();
		const params = isJsonObject(notification.params) ? notification.params : void 0;
		const childThreadId = readStringField(params, "threadId")?.trim();
		const turn = isJsonObject(params?.turn) ? params.turn : void 0;
		const turnId = readStringField(turn, "id");
		const childState = childThreadId && turnId ? this.completionChild(childThreadId, turnId, observedChild) : observedChild;
		const state = childState ? this.parentStates.get(childState.parentThreadId) : void 0;
		if (!state || !childState || childState.childThreadId !== childThreadId || !turn || childState.terminal) return Promise.resolve();
		if (childState.nativeTurnId && turnId !== childState.nativeTurnId) return Promise.resolve();
		const fallback = childState.fallbackCompletion;
		if (childState.terminalHandling || childState !== observedChild || fallback?.statusLabel === "task_failed" && !childState.cancellationRequested) {
			const incoming = turnId && turnId === childState.nativeTurnId ? history ? history.completion : readTurnCompletion(turn, childThreadId, source) : void 0;
			if (!incoming || childState.cancellationRequested || childState.terminalHandling && !awaitsTurnDetails(childState) || fallback && isNoFinalCompletion(incoming) || fallback?.statusLabel === "task_failed" && (incoming.status !== "failed" || !readTurnFailure(turn, source))) return childState.terminalHandling ?? Promise.resolve();
		}
		const handling = this.completeChildTurn(state, childState, turn, source, history);
		childState.terminalHandling = handling;
		this.cancellationTurnWaiters.get(childState)?.();
		handling.finally(() => {
			if (childState.terminalHandling === handling && !childState.cancellationRequested) childState.terminalHandling = void 0;
		}).catch(() => {});
		return handling;
	}
	async completeChildTurn(state, childState, turn, source, history) {
		const turnId = readStringField(turn, "id");
		const status = normalizeIdentifier(readStringField(turn, "status"));
		if (status === "interrupted") {
			this.removePendingSpawnAdmissionEvidenceForChild(childState.childThreadId);
			this.rejectPendingDirectChild(state, childState.childThreadId, "Codex child turn interrupted");
			if (childState.cancellationRequested) await this.cancelInterruptedChild(state, childState);
			else this.settleResumableChild(state, childState, turnId);
			return;
		}
		if (status === "completed" || status === "failed") {
			const latestTurnId = this.knownChildren.get(childState.childThreadId)?.turnId;
			if (!latestTurnId || latestTurnId === turnId) {
				this.recovery.markTerminalThread(childState.childThreadId, state.parentThreadId);
				this.rejectPendingDirectChild(state, childState.childThreadId, "Codex child turn completed");
				this.removePendingSpawnAdmissionEvidenceForChild(childState.childThreadId);
			}
			releaseNativeDirectChild(childState);
			releaseNativeModelExecution(childState);
		}
		if (history) {
			await this.processRecoveredCompletion(state, childState, history);
			return;
		}
		const completion = readTurnCompletion(turn, childState.childThreadId, source);
		if (!completion) return;
		await this.processObservedCompletion(state, childState, completion);
	}
	cancelInterruptedChild(state, child) {
		return this.processCompletion(state, child, {
			childThreadId: child.childThreadId,
			status: "cancelled",
			statusLabel: "interrupted",
			result: "Cancelled by the requester."
		});
	}
	readNativeSubagents(request) {
		return readNativeSubagentObservations(request, {
			states: this.parentStates,
			children: this.childStates,
			knownChildren: this.knownChildren,
			isCurrent: (state) => this.isCurrentParent(state)
		});
	}
	async reconcileChildThread(childThreadIdInput) {
		const childState = this.currentChild(childThreadIdInput.trim());
		return childState ? this.recovery.reconcileRegisteredChild(childState) : false;
	}
	async handleCompletionNotification(parsed) {
		const state = parsed.threadId ? this.parentStates.get(parsed.threadId) : void 0;
		if (!state) return;
		for (const nativeCompletion of parsed.completions) {
			const childThreadId = this.childThreadIdsByAgentPath.get(buildCodexNativeSubagentAgentPathKey(state.parentThreadId, nativeCompletion.agentPath));
			const childState = childThreadId ? this.currentChild(childThreadId) : void 0;
			if (!childState || childState.parentThreadId !== state.parentThreadId) {
				embeddedAgentLog.warn("Ignoring completion for unknown Codex child", {
					parentThreadId: state.parentThreadId,
					agentPath: nativeCompletion.agentPath
				});
				continue;
			}
			if (childState.terminal || childState.nativeTurnId || readCodexNativeSubagentRunId(childState.runId)?.turnId || this.knownChildren.get(childState.childThreadId)?.pendingTurns.length) continue;
			await this.processObservedCompletion(state, childState, {
				childThreadId: childState.childThreadId,
				status: nativeCompletion.status,
				statusLabel: nativeCompletion.statusLabel,
				result: nativeCompletion.result
			});
		}
	}
	async processObservedCompletion(state, childState, completion) {
		if (!isNoFinalCompletion(completion)) {
			await this.processCompletion(state, childState, completion, completion.completedAt);
			return;
		}
		if (!hasTurnFallback(childState)) {
			this.resumeChild(childState, { scheduleRecovery: false });
			this.recovery.setRecoveryFallback(childState, completion, completion.completedAt ?? Date.now());
		}
		await this.recovery.reconcileRegisteredChild(childState).catch((error) => {
			logRecoveryFailure(childState.childThreadId, error);
			return false;
		});
	}
	async reconcileChildState(childState) {
		const state = this.parentStates.get(childState.parentThreadId);
		if (!state) return false;
		const { nativeTurnId, nativeTurnState } = childState;
		const isCurrent = () => !childState.terminal && childState.nativeTurnId === nativeTurnId && (childState.nativeTurnState !== "interrupted" || nativeTurnState === "interrupted") && this.childStates.get(childState.runId) === childState && this.isCurrentParent(state);
		const recovery = await this.historyRecovery.read({
			childThreadId: childState.childThreadId,
			runId: childState.runId,
			nativeParentThreadId: childState.nativeParentThreadId,
			nativeTurnId
		}, {
			isCurrent,
			resumeInterrupted: !childState.terminal,
			initialAssignment: childState.recoverInitialAssignment,
			pendingInitialReceipt: childState.deliveryReceipts.hasUnboundWait(childState.childThreadId),
			recordedCompletion: childState.pendingCompletion
		}).catch((error) => {
			if (isCurrent()) throw error;
		});
		if (!recovery || !isCurrent()) return false;
		if (recovery.interruptedTurnIds?.size && !awaitsTurnDetails(childState) && await this.assignments.reconcileInterruption(state, childState, recovery, this.submissions.promotedCompletionCustody(state, childState))) return false;
		if (!isCurrent()) return false;
		if (childState.completionCustody && !childState.completionCustody.isCurrent()) {
			this.unregisterChild(childState);
			return false;
		}
		if (recovery.parentThreadId && recovery.parentThreadId !== childState.nativeParentThreadId) {
			embeddedAgentLog.warn("Codex native subagent parent did not match monitor state", {
				childThreadId: childState.childThreadId,
				expectedParentThreadId: childState.nativeParentThreadId,
				actualParentThreadId: recovery.parentThreadId
			});
			this.unregisterChild(childState);
			return false;
		}
		if (recovery.agentPath) this.registerAgentPath(state, childState.childThreadId, recovery.agentPath);
		if (awaitsTurnDetails(childState) && (recovery.threadState === "active" || recovery.resumable || recovery.interruptedTurnIds?.size)) return false;
		childState.interruptedSuccessorId = recovery.interruptedSuccessorId;
		this.recordRecoveredChildTurn(state, childState, recovery);
		if (recovery.threadState === "active") {
			this.observeActiveChild(childState);
			return false;
		}
		if (recovery.threadState === "other") this.recovery.clearSystemErrorFallback(childState);
		if (recovery.resumable) {
			this.settleResumableChild(state, childState, recovery.nativeTurnId);
			return false;
		}
		const completion = this.processRecoveredCompletion(state, childState, recovery);
		if (completion) await completion;
		return completion !== void 0;
	}
	processRecoveredCompletion(state, child, recovery) {
		const completion = finalRecoveredCompletion(recovery);
		if (completion) return this.processCompletion(state, child, completion, completion.completedAt);
		const fallback = recovery.completion ?? recovery.fallbackCompletion;
		if (fallback && (fallback.statusLabel === "task_failed" || !hasTurnFallback(child))) this.recovery.setRecoveryFallback(child, fallback, fallback.completedAt ?? Date.now());
	}
	recordRecoveredInterruptions(known, recovery) {
		if (recovery.priorInterruptions || recovery.interruptedTurnIds) {
			const ended = new Set(recovery.priorInterruptions);
			for (const id of recovery.interruptedTurnIds ?? []) ended.add(id);
			for (const id of ended) known.observedTurns.set(id, { state: "interrupted" });
			this.dropEndedTurns(known, ended);
		}
	}
	recordRecoveredChildTurn(state, child, recovery) {
		const known = this.knownChildren.get(child.childThreadId);
		if (known?.parent === state) {
			this.recordRecoveredInterruptions(known, recovery);
			for (const observed of recovery.observedPendingTurns) {
				const pending = known.pendingTurns.find((candidate) => candidate.turnId === observed.turnId);
				if (pending && !pending.completion && observed.state) pending.state = observed.state === "active" && pending !== known.pendingTurns.at(-1) ? void 0 : observed.state;
			}
		}
		const turnId = recovery.nativeTurnId;
		if (!turnId) return;
		if (recovery.parentThreadId === child.nativeParentThreadId && child.nativeTurnId && child.nativeTurnId === recovery.confirmedInitialTurnId) child.deliveryReceipts.bindInitialTurn(child.childThreadId, child.runId);
		const observedTurn = Boolean(child.nativeTurnId && child.nativeTurnId !== turnId);
		if (child.nativeTurnId !== turnId) {
			child.nativeTurnId = turnId;
			child.activityWait = void 0;
		}
		child.nativeTurnState = recovery.nativeTurnState;
		if (child.nativeTurnState && child.nativeTurnState !== "active") releaseNativeDirectChild(child);
		const current = this.recordObservedChildTurn(state, child, observedTurn);
		if (current) this.submissions.resumeActivity(current);
	}
	recordObservedChildTurn(state, child, observedTurn = false) {
		const known = this.knownChildren.get(child.childThreadId);
		if (!child.nativeTurnId || known?.parent !== state) return child;
		this.assignments.record(state, child);
		const current = matchesAssignedRun(known, child.runId);
		const observed = known.observedTurns.get(child.nativeTurnId);
		if (!observed) known.observedTurns.set(child.nativeTurnId, {
			awaitingInteraction: current && observedTurn ? true : void 0,
			state: child.nativeTurnState
		});
		else if (current) observed.state = child.nativeTurnState;
		if (!current) return child;
		known.assignment.nativeTurnId = child.nativeTurnId;
		known.assignment.unanchored = void 0;
		if (observedTurn && known.pendingTurns.length === 0) this.associatePendingChildInteraction(known, child.nativeTurnId);
		this.submissions.observeKnownChild(child.childThreadId);
		return this.admitFollowupChild(known);
	}
	async processCompletion(state, childState, completion, eventAt = Date.now()) {
		if (childState.terminal) return;
		if (!childState.completionCustody) {
			const custody = this.submissions.promotedCompletionCustody(state, childState);
			if (custody && !custody.isCurrent()) {
				this.unregisterChild(childState);
				return;
			}
			childState.completionCustody = custody?.retain();
		}
		const acceptedCompletion = resolveNativeModelCompletion(childState, completion);
		this.submissions.settleChildInput(state, childState, completion === childState.fallbackCompletion || childState.cancellationRequested && acceptedCompletion.status === "cancelled" ? void 0 : acceptedCompletion);
		releaseNativeModelExecution(childState);
		childState.terminal = true;
		const known = this.knownChildren.get(childState.childThreadId);
		if (known && matchesAssignedRun(known, childState.runId)) {
			known.assignment.terminal = true;
			known.assignment.unanchored = void 0;
			known.assignment.nativeTurnId = childState.nativeTurnId;
		}
		childState.pendingCompletion = {
			...acceptedCompletion,
			completedAt: eventAt
		};
		this.recovery.markTerminalThread(childState.childThreadId, state.parentThreadId);
		releaseNativeDirectChild(childState);
		this.recovery.clearRecoveryTimers(childState);
		this.releaseParentThreadIfChildrenSettled(state.parentThreadId);
		this.completionDelivery.applyReceipts(state, childState.deliveryReceipts.record(childState.runId, this.knownChildren.get(childState.childThreadId)?.agentPaths ?? [childState.childThreadId], acceptedCompletion.result));
		const delivery = this.completionDelivery.deliverPending(state, childState);
		if (known && matchesAssignedRun(known, childState.runId) && known.pendingTurns[0]?.admittedSubmission && this.isCurrentParent(state) && !childState.cancellationRequested) {
			const next = this.admitFollowupChild(known);
			if (next) this.submissions.resumeActivity(next);
		}
		await delivery;
	}
	resolveChildReceiptOwner(state, childThreadId) {
		const known = this.knownChildren.get(childThreadId);
		return known?.parent === state ? known.deliveryReceipts : state.deliveryReceipts;
	}
	canPrepareReceiverChild(state, threadId) {
		const child = this.knownChildren.get(threadId);
		const previous = child?.parent ?? this.parentStates.get(threadId);
		if (previous === state) return true;
		if (!this.isCurrentParent(state) || child && (!child.assignment.terminal || child.pendingTurns.length > 0 || this.submissions.hasChildCustody(child.parent, threadId))) return false;
		if (!previous) return true;
		if (this.retiredParentStates.has(previous) || !state.requesterSessionKey || previous.requesterSessionKey !== state.requesterSessionKey || !previous.historyOwner || !state.historyOwner || !matchesNativeAssignmentLifecycle(previous.historyOwner, state.historyOwner) || ![...state.owners.values()].some((owner) => owner.completionCustody?.isCurrent())) return false;
		try {
			state.assignmentStore?.assertCurrent();
			return true;
		} catch {
			return false;
		}
	}
	prepareReceiverChild(state, threadId, nativeParentThreadId) {
		if (!this.canPrepareReceiverChild(state, threadId)) return false;
		const known = this.knownChildren.get(threadId);
		if (!known || known.parent === state) return true;
		if (nativeParentThreadId !== known.nativeParentThreadId) return false;
		known.parent = state;
		for (const agentPath of known.agentPaths) this.registerAgentPath(state, threadId, agentPath);
		return true;
	}
	childAdmissionCancelled(state, owner, history = state.historyOwner) {
		const reservation = this.cancellationReservations.get(state);
		const requestMatches = reservation?.params.acceptsRequest(owner?.requestCustody) === true;
		const generationMatches = (owner ? owner.requesterSessionId : history?.sessionId) === reservation?.params.sessionId && (owner ? owner.requesterLifecycleRevision : history?.lifecycleRevision) === reservation?.params.lifecycleRevision;
		if (owner?.descendantsCancelled || reservation?.accepted && generationMatches && requestMatches) {
			if (reservation) reservation.lateAdmission = true;
			return true;
		}
		return false;
	}
	dropEndedTurns(known, ended) {
		if (ended.size && known.pendingTurns.length) {
			known.pendingTurns = known.pendingTurns.filter((turn) => {
				if (!ended.has(turn.turnId)) return true;
				releaseCompletionCustody(turn);
				turn.modelSource?.release();
				return false;
			});
			if (known.turnId && ended.has(known.turnId)) known.turnId = known.pendingTurns.at(-1)?.turnId ?? known.assignment.nativeTurnId;
		}
	}
	reconcileRestoredAssignment(state, registered, verified, latest, observations = []) {
		const { childThreadId, runId, nativeTurnId } = latest;
		const known = this.knownChildren.get(childThreadId);
		const child = registered.get(runId);
		if (known?.parent !== state || known.nativeParentThreadId !== latest.nativeParentThreadId || (child ? child.subscriptionClosed || child.parentThreadId !== state.parentThreadId : !known.deliveryReceipts.received(runId))) return;
		const predecessors = new Set(verified.slice(0, -1).map((row) => row.nativeTurnId));
		const ended = /* @__PURE__ */ new Set();
		for (const { turnId, state: status } of observations) if (status && status !== "active" && predecessors.has(turnId)) {
			known.observedTurns.set(turnId, { state: status });
			ended.add(turnId);
		}
		this.dropEndedTurns(known, ended);
		if (!matchesAssignedRun(known, child?.runId ?? runId)) {
			if (!known.assignment.terminal || !verified.some(({ runId: id }) => matchesAssignedRun(known, registered.get(id)?.runId ?? id))) return;
			this.admitChildAssignment(known, child ?? {
				runId,
				nativeTurnId,
				childThreadId
			}, child?.terminal ?? true);
		}
		const turnId = child?.nativeTurnId ?? nativeTurnId;
		if (!turnId || known.pendingTurns.length) return;
		known.turnId = turnId;
		const observed = observations.find((entry) => entry.turnId === turnId)?.state;
		const status = child?.nativeTurnState ?? observed;
		if (status && (status !== "active" || child && !child.terminal)) {
			if (child) child.nativeTurnState = status;
			known.observedTurns.set(turnId, {
				...known.observedTurns.get(turnId),
				state: status
			});
		}
	}
	admitChildAssignment(known, { runId, nativeTurnId, childThreadId }, terminal) {
		const sameRun = matchesAssignedRun(known, runId);
		known.assignment = {
			runId,
			childThreadId,
			nativeTurnId,
			terminal: terminal || sameRun && known.assignment.terminal
		};
		if (!sameRun) this.refreshWaitDependency(known.parent, childThreadId);
	}
	registerChildThread(state, childInput, options = {}) {
		const parentThreadId = state.parentThreadId;
		const preparedAssignment = typeof childInput === "string" ? void 0 : childInput;
		const childThreadId = typeof childInput === "string" ? childInput.trim() : childInput.childThreadId;
		if (!parentThreadId || !childThreadId || this.disposed || state.preparing) return;
		if (this.childAdmissionCancelled(state, options.directOwner, options.historyOwner)) return;
		const claimDirectChild = options.directOwner?.claimDirectChild;
		if (claimDirectChild && this.recovery.isTerminalThread(childThreadId)) return;
		if (!preparedAssignment && !this.knownChildren.has(childThreadId) && this.assignments.hasRestoration(state) && state.restoredRunIds?.some((id) => readCodexNativeSubagentRunId(id)?.threadId === childThreadId)) {
			if (options.nativeParentThreadId && options.agentPath) this.assignments.observeWorkerPath(state, childThreadId, options.nativeParentThreadId, options.agentPath);
			return;
		}
		if (!preparedAssignment && !this.prepareReceiverChild(state, childThreadId)) return;
		const known = this.knownChildren.get(childThreadId);
		const observedTurns = options.observedTurns ?? [];
		if (known && known.parent !== state) {
			embeddedAgentLog.warn("Ignoring Codex native subagent child reparenting", {
				childThreadId,
				existingParentThreadId: known.parent.parentThreadId,
				attemptedParentThreadId: parentThreadId
			});
			return;
		}
		const assignment = preparedAssignment ?? {
			runId: known?.assignment.runId ?? codexNativeSubagentRunId(childThreadId),
			childThreadId,
			nativeTurnId: void 0
		};
		const { runId } = assignment;
		let childState = this.childStates.get(runId);
		if (childState && childState.parentThreadId !== parentThreadId) return;
		if (!childState && known && !preparedAssignment) return;
		if (!childState) {
			this.updateChildThreadOwnership("claim", childThreadId, this.claimChildThread);
			this.releaseClientRetention ??= this.retainClient?.();
			this.retainParentThreadForChild(parentThreadId);
			childState = {
				runId,
				requestCustody: options.directOwner?.requestCustody,
				cancelProcesses: options.directOwner?.cancelChildProcesses,
				nativeTurnId: assignment.nativeTurnId,
				nativeTurnState: observedTurns.find((turn) => turn.turnId === assignment.nativeTurnId)?.state,
				deliveryReceipts: this.resolveChildReceiptOwner(state, childThreadId),
				childThreadId,
				parentThreadId,
				nativeParentThreadId: known?.nativeParentThreadId ?? options.nativeParentThreadId ?? parentThreadId,
				agentId: state.agentId,
				historyOwner: options.historyOwner ?? state.historyOwner,
				recoveryAttempt: 0,
				terminal: false,
				settledWithoutCompletion: false
			};
			this.childStates.set(runId, childState);
			if (!known || !known.assignment.nativeTurnId && assignment.nativeTurnId && observedTurns.length > 0) this.restoreKnownChild(state, assignment, observedTurns);
		}
		if (known && options.admitAssignment) this.admitChildAssignment(known, assignment, childState.terminal);
		if (claimDirectChild && !childState.terminal && !childState.settledWithoutCompletion && !childState.releaseDirectChild) {
			childState.directOwner = options.directOwner;
			childState.requesterTurnRunId = options.directOwner?.requesterTurnRunId;
			childState.requestCustody = options.directOwner?.requestCustody;
			childState.cancelProcesses = options.directOwner?.cancelChildProcesses;
			childState.releaseDirectChild = claimDirectChild(childThreadId);
		}
		childState.completionCustody ??= (options.completionCustody ?? options.directOwner?.completionCustody)?.retain();
		this.admissionCustody.bindEventSink(childState);
		this.registerAgentPath(state, childThreadId, childThreadId);
		const agentPath = normalizeOptionalString(options.agentPath);
		if (agentPath) this.registerAgentPath(state, childThreadId, agentPath);
		for (const path of this.knownChildren.get(childThreadId)?.agentPaths ?? []) this.registerAgentPath(state, childThreadId, path);
		this.completionDelivery.applyReceipts(state, childState.deliveryReceipts.track(runId, this.knownChildren.get(childThreadId)?.agentPaths ?? [childThreadId]));
		const restored = this.knownChildren.get(childThreadId);
		if (restored && !known && options.nativeParentThreadId) restored.nativeParentThreadId = options.nativeParentThreadId;
		if (observedTurns.length > 0 && restored?.parent === state) {
			if (!restored.assignment.terminal && !this.currentChild(childThreadId)) this.registerChildThread(state, restored.assignment, { observedTurns });
			const pendingAdmissions = [...this.admissionCustody.entries];
			for (const [parentTurnId, pending] of pendingAdmissions) {
				const owners = /* @__PURE__ */ new Set();
				for (const entry of pending) {
					if (entry.kind !== "interaction" || entry.parentThreadId !== state.parentThreadId || entry.childThreadId !== childThreadId) continue;
					const owner = entry.admittedOwner ?? entry.owner;
					if (owner) owners.add(owner);
				}
				for (const owner of owners) this.drainPendingChildAdmissionEvidence(state, owner, parentTurnId, true);
			}
		}
		this.assignments.record(state, childState);
		this.recovery.scheduleRecoveryPoll(childState);
		return childState;
	}
	currentChild(threadId) {
		const runId = this.knownChildren.get(threadId)?.assignment.runId;
		return runId ? this.childStates.get(runId) : void 0;
	}
	async prepareChildApproval(threadId, turnId) {
		const child = this.currentChild(threadId);
		const parent = this.knownChildren.get(threadId)?.parent;
		if (!child?.directOwner || !parent || child.nativeTurnId !== turnId) return;
		const owner = child.directOwner;
		const isCurrent = () => this.isCurrentParent(parent) && this.currentChild(threadId) === child && child.directOwner === owner && child.nativeTurnId === turnId && !child.terminal && !child.cancellationRequested && !owner.descendantsCancelled;
		await parent.submissionStore?.assertCurrentAsync();
		return isCurrent() ? isCurrent : void 0;
	}
	isCurrentParent(state) {
		return !this.disposed && !this.retiredParentStates.has(state) && this.parentStates.get(state.parentThreadId) === state;
	}
	refreshWaitDependency(state, receiverThreadId) {
		if (!this.isCurrentParent(state)) return;
		for (const child of this.childStates.values()) if (child.parentThreadId === state.parentThreadId) this.turnObservation.refreshWaitDependency(child, receiverThreadId);
	}
	observeNativeChildTurnStart(params) {
		const threadId = readStringField(params, "threadId");
		const turn = isJsonObject(params.turn) ? params.turn : void 0;
		const turnId = readStringField(turn, "id");
		const known = threadId ? this.knownChildren.get(threadId) : void 0;
		if (!threadId || !turnId || !known || this.parentStates.get(known.parent.parentThreadId) !== known.parent) return true;
		let previous = this.currentChild(threadId);
		if (!previous && !known.assignment.terminal) previous = this.registerChildThread(known.parent, known.assignment);
		const pending = known.pendingTurns.find((candidate) => candidate.turnId === turnId);
		if (known.observedTurns.has(turnId) && (known.turnId !== turnId || known.assignment.terminal || pending || previous?.nativeTurnState !== void 0)) return false;
		if (pending && !pending.completion) pending.state = "active";
		const observedTurn = !known.observedTurns.has(turnId);
		const startsPendingTurn = !pending && !(previous?.cancellationRequested && !previous.nativeTurnId && !previous.terminal && known.pendingTurns.length === 0) && (known.pendingTurns.length > 0 || known.assignment.unanchored || !previous || known.assignment.terminal || previous.terminal || previous.nativeTurnState === "completed" || previous.nativeTurnState === "failed" || previous.nativeTurnId && previous.nativeTurnId !== turnId);
		if (observedTurn) known.observedTurns.set(turnId, startsPendingTurn ? {
			awaitingInteraction: true,
			state: "active"
		} : { state: "active" });
		if (startsPendingTurn) {
			const position = this.submissions.pendingStartIndex(known, turnId);
			const previousPending = known.pendingTurns.at(-1);
			if (position === known.pendingTurns.length && previousPending?.state === "active") previousPending.state = void 0;
			known.pendingTurns.splice(position, 0, {
				turnId,
				state: "active"
			});
			if (!previousPending && previous && !known.assignment.terminal && !previous.terminal && (!previous.nativeTurnState || previous.nativeTurnState === "active")) {
				previous.nativeTurnState = void 0;
				previous.activityWait = void 0;
				releaseNativeDirectChild(previous);
				this.turnObservation.markActivityUnknown(previous);
			}
			this.completionDelivery.applyReceipts(known.parent, known.deliveryReceipts.track(codexNativeSubagentRunId(threadId, turnId), known.agentPaths));
		}
		known.turnId = known.pendingTurns.at(-1)?.turnId ?? turnId;
		if (previous && !previous.terminal && known.pendingTurns.length === 0) {
			previous.nativeTurnId = turnId;
			known.assignment.nativeTurnId = turnId;
			known.assignment.unanchored = void 0;
			previous.nativeTurnState = "active";
			this.assignments.record(known.parent, previous);
			if (previous.modelExecution && !previous.modelExecution.executionOwner.turnId) previous.modelExecution.bindTurn(turnId);
			this.cancellationTurnWaiters.get(previous)?.();
		}
		if (observedTurn) this.associatePendingChildInteraction(known, turnId);
		this.admitFollowupChild(known);
		const startedChild = this.currentChild(threadId);
		if (startedChild && !known.pendingTurns.some((candidate) => candidate.turnId === turnId)) {
			this.completionDelivery.reset(startedChild);
			this.resumeChild(startedChild);
		}
		return true;
	}
	associatePendingChildInteraction(known, nativeTurnId) {
		associateNativeChildInteraction(known, nativeTurnId, this.admissionCustody.entries, (owner, turnId) => this.drainPendingChildAdmissionEvidence(known.parent, owner, turnId));
	}
	observeParentInteraction(state, owner, threadId, agentPath, interaction = {}) {
		this.prepareReceiverChild(state, threadId);
		const known = this.knownChildren.get(threadId);
		const admissionOwner = owner ?? interaction.modelOwner;
		const unqualified = admissionOwner?.unqualifiedModelExecution && !admissionOwner.modelExecutionSettled && !admissionOwner.modelExecutionCancelled;
		if (known && known.parent !== state || !known && !unqualified) return;
		if (known && interaction.modelOwner?.nativeInputConfiguration) known.configurationQualification = interaction.modelOwner.configurationQualification;
		if (known && agentPath) this.registerAgentPath(state, threadId, agentPath);
		const parentTurnId = interaction.parentTurnId ?? admissionOwner?.turnId;
		this.admissionCustody.buffer(parentTurnId, {
			kind: "interaction",
			parentThreadId: state.parentThreadId,
			childThreadId: threadId,
			...agentPath ? { agentPath } : {},
			...interaction.itemId ? { itemId: interaction.itemId } : {},
			...interaction.modelSourceTurnId ? { modelSourceTurnId: interaction.modelSourceTurnId } : {},
			...owner ? { owner } : {},
			...interaction.modelOwner ? { modelOwner: interaction.modelOwner } : {}
		});
		if (!known && unqualified) admissionOwner.onDirectChildAccepted?.();
		if (admissionOwner && parentTurnId) this.drainPendingChildAdmissionEvidence(state, admissionOwner, parentTurnId, true);
	}
	async handoffInterruptedChild(known, interrupted, pending) {
		const threadId = interrupted.childThreadId;
		pending.reconcilingInterruption = true;
		try {
			if (interrupted.recoveryInFlight) await interrupted.recoveryInFlight;
			const hadCompletion = Boolean(pending.completion);
			await this.recovery.reconcileRegisteredChild(interrupted);
			if (!hadCompletion && pending.completion && interrupted.nativeTurnState === "interrupted" && interrupted.interruptedSuccessorId !== pending.turnId) await this.recovery.reconcileRegisteredChild(interrupted);
			if (this.currentChild(threadId) !== interrupted || this.knownChildren.get(threadId) !== known || !this.isCurrentParent(known.parent) || known.pendingTurns[0] !== pending || interrupted.terminal || interrupted.cancellationRequested || interrupted.nativeTurnState !== "interrupted" || interrupted.interruptedSuccessorId !== pending.turnId) return;
			await this.childCloses.retireChild(known.parent, interrupted);
			if (!interrupted.terminal || this.knownChildren.get(threadId) !== known) return;
			this.completionDelivery.applyReceipts(known.parent, known.deliveryReceipts.resumeAssignment(codexNativeSubagentRunId(threadId, pending.turnId), [interrupted.runId]));
			const next = this.admitFollowupChild(known);
			if (next) this.submissions.resumeActivity(next);
		} finally {
			pending.reconcilingInterruption = void 0;
		}
	}
	admitFollowupChild(known, owner, verifiedTurnId) {
		const threadId = known.assignment.childThreadId;
		if (this.parentStates.get(known.parent.parentThreadId) !== known.parent || this.retiredParentStates.has(known.parent)) return;
		let child = this.currentChild(threadId);
		if (!child && !known.assignment.terminal) return;
		let claimOwner = owner;
		let transitioned = false;
		while (known.pendingTurns.length > 0) {
			const pending = known.pendingTurns[0];
			if (child?.cancellationRequested || pending.turnId !== verifiedTurnId && this.submissions.hasEarlierReceipt(known, pending.turnId) || pending.completion && this.cancellationReservations.get(known.parent)?.accepted) return;
			if (child?.nativeTurnState === "interrupted" && !child.terminal && this.submissions.hasSubmission(threadId, pending.turnId)) {
				if (pending.admittedSubmission && !pending.reconcilingInterruption) {
					const finish = this.submissions.beginHandoff(known.parent, pending.admittedSubmission);
					if (finish) this.handoffInterruptedChild(known, child, pending).finally(finish).catch((error) => logRecoveryFailure(threadId, error));
				}
				return;
			}
			const currentTurnId = child?.nativeTurnId;
			const recoveredIndex = currentTurnId ? known.pendingTurns.findIndex((candidate) => candidate.turnId === currentTurnId) : -1;
			if (child && !child.terminal && !known.assignment.terminal && (recoveredIndex >= 0 || child.nativeTurnState === "interrupted")) {
				let continuationCount = Math.max(1, recoveredIndex + 1);
				if (recoveredIndex < 0) while (continuationCount < known.pendingTurns.length && known.pendingTurns[continuationCount - 1]?.state === "interrupted" && !this.submissions.hasSubmission(threadId, known.pendingTurns[continuationCount].turnId)) continuationCount += 1;
				const resumed = known.pendingTurns[continuationCount - 1];
				const resumedOwner = resumed.modelSource?.owner ?? resumed.admittedOwner;
				if (this.childAdmissionCancelled(known.parent, resumedOwner)) return;
				const continuations = known.pendingTurns.splice(0, continuationCount);
				child.requesterTurnRunId = resumedOwner?.requesterTurnRunId;
				child.requestCustody = resumedOwner?.requestCustody;
				child.cancelProcesses = resumedOwner?.cancelChildProcesses;
				child.cancellationRequested = void 0;
				child.terminalHandling = void 0;
				child.completionCustody ??= resumed.completionCustody?.retain();
				continuations.forEach(releaseCompletionCustody);
				if (recoveredIndex < 0) {
					child.nativeTurnId = resumed.turnId;
					child.nativeTurnState = resumed.state;
					child.activityWait = void 0;
				}
				claimOwner = resumed.admittedOwner;
				transferQueuedModelExecution(child, resumed);
				for (const continuation of continuations) continuation.modelSource?.release();
				transitioned = true;
				this.completionDelivery.applyReceipts(known.parent, known.deliveryReceipts.resumeAssignment(child.runId, continuations.map((turn) => codexNativeSubagentRunId(threadId, turn.turnId))));
				continue;
			}
			if (child && !child.terminal && !known.assignment.terminal) {
				if (pending.completion || pending.reconcilingInterruption) return;
				if (child.nativeTurnState !== "completed" && child.nativeTurnState !== "failed") {
					child.nativeTurnState = void 0;
					return;
				}
			}
			if (!pending.admittedOwner && !pending.admittedSubmission && !pending.modelSource) return;
			const pendingOwner = pending.modelSource?.owner ?? pending.admittedOwner;
			if (this.childAdmissionCancelled(known.parent, pendingOwner)) return;
			const runId = codexNativeSubagentRunId(threadId, pending.turnId);
			child = this.registerChildThread(known.parent, {
				runId,
				childThreadId: threadId,
				nativeTurnId: pending.turnId
			}, {
				admitAssignment: true,
				completionCustody: pending.completionCustody
			});
			if (!child) return;
			child.nativeTurnId = pending.turnId;
			child.nativeTurnState = pending.state;
			child.requesterTurnRunId = pendingOwner?.requesterTurnRunId;
			child.requestCustody = pendingOwner?.requestCustody;
			child.cancelProcesses = pendingOwner?.cancelChildProcesses;
			transferQueuedModelExecution(child, pending);
			claimOwner = pending.admittedOwner;
			transitioned = true;
			this.submissions.transferQueued(known.parent, pending);
			known.pendingTurns.shift();
			releaseCompletionCustody(pending);
			known.turnId = known.pendingTurns.at(-1)?.turnId ?? child.nativeTurnId;
			if (pending.completion && !child.terminal) {
				this.processNotification(pending.completion, pending.completionSource ?? "full").catch((error) => logRecoveryFailure(threadId, error));
				return;
			}
		}
		if (!child || child.terminal || known.assignment.terminal || !child.nativeTurnId) return;
		this.assignments.record(known.parent, child);
		known.assignment.nativeTurnId = child.nativeTurnId;
		known.turnId = child.nativeTurnId;
		if (child.nativeTurnState !== "active") return child;
		const currentInteraction = [...this.admissionCustody.entries.values()].flat().findLast((evidence) => evidence.kind === "interaction" && evidence.parentThreadId === known.parent.parentThreadId && evidence.childThreadId === threadId && !evidence.nativeTurnId && evidence.owner && [...known.parent.owners.values()].includes(evidence.owner));
		if (currentInteraction?.kind === "interaction" && currentInteraction.owner) claimOwner = currentInteraction.owner;
		if (claimOwner && [...known.parent.owners.values()].includes(claimOwner)) {
			if (this.childAdmissionCancelled(known.parent, claimOwner)) return;
			child.requesterTurnRunId = claimOwner.requesterTurnRunId;
			child.requestCustody = claimOwner.requestCustody;
			child.cancelProcesses = claimOwner.cancelChildProcesses;
			child.completionCustody ??= claimOwner.completionCustody?.retain();
			if (child.directOwner !== claimOwner) {
				releaseNativeDirectChild(child);
				child.directOwner = claimOwner;
				child.releaseDirectChild = claimOwner.claimDirectChild?.(child.childThreadId);
			}
			if (!transitioned) claimOwner.onDirectChildAccepted?.();
		}
		this.observeActiveChild(child);
		this.admissionCustody.bindEventSink(child);
		return child;
	}
	resolveParentOwner(state, turnIdInput, nativeParentThreadId = state.parentThreadId) {
		return resolveNativeModelParentOwner(state, turnIdInput, nativeParentThreadId, this.childStates, this.knownChildren);
	}
	resolveNativeParentState(threadId) {
		return this.parentStates.get(threadId) ?? this.knownChildren.get(threadId)?.parent;
	}
	drainPendingChildAdmissionEvidence(state, owner, turnId, observeActivity = false) {
		drainNativeChildModelAdmissions(state, owner, turnId, observeActivity, {
			admissions: this.admissionCustody.entries,
			replaceAdmissions: (parentTurnId, remaining) => this.admissionCustody.replace(parentTurnId, remaining),
			knownChildren: this.knownChildren,
			isCurrent: (parent) => this.parentStates.get(parent.parentThreadId) === parent && !this.retiredParentStates.has(parent),
			currentChild: (threadId) => this.currentChild(threadId),
			registerAgentPath: (parent, threadId, path) => this.registerAgentPath(parent, threadId, path),
			registerChildThread: (parent, threadId, options) => this.registerChildThread(parent, threadId, options),
			admitFollowupChild: (known, admittedOwner) => this.admitFollowupChild(known, admittedOwner),
			observeActivity: (child) => this.turnObservation.emitChildTaskActivity({
				method: "turn/started",
				params: {
					threadId: child.childThreadId,
					turn: { id: child.nativeTurnId }
				}
			}, child)
		});
	}
	clearUnconsumablePendingChildAdmissionEvidence() {
		this.admissionCustody.prune((state) => this.retiredParentStates.has(state));
	}
	removePendingSpawnAdmissionEvidenceForChild(childThreadId) {
		this.admissionCustody.retainOnly((evidence) => evidence.childThreadId !== childThreadId || evidence.kind === "interaction");
	}
	registerAgentPath(state, childThreadId, agentPath) {
		this.completionDelivery.applyReceipts(state, registerCodexNativeSubagentReceiptAlias({
			state,
			childThreadId,
			agentPath,
			known: this.knownChildren.get(childThreadId),
			aliases: this.childThreadIdsByAgentPath
		}));
	}
	unregisterChild(childState, options = {}) {
		releaseNativeDirectChild(childState);
		releaseNativeModelExecution(childState);
		const known = this.knownChildren.get(childState.childThreadId);
		if (childState.terminal && !childState.subscriptionClosed && options.retainSubscription !== false && !this.disposed && known?.parent.parentThreadId === childState.parentThreadId && matchesAssignedRun(known, childState.runId)) this.updateChildThreadOwnership("retain", childState.childThreadId, this.retainChildThread);
		this.recovery.clearRecoveryTimers(childState);
		this.completionDelivery.release(childState);
		if (this.childStates.get(childState.runId) === childState) this.childStates.delete(childState.runId);
		this.releaseParentThreadIfChildrenSettled(childState.parentThreadId);
		this.releaseClientRetentionIfIdle();
		const state = this.parentStates.get(childState.parentThreadId);
		if (state) {
			this.submissions.settleChild(state, childState);
			this.assignments.settle(state, childState);
			this.pruneParentIfUnused(state);
		}
		if (known && known.parent !== state) this.pruneParentIfUnused(known.parent);
	}
	rejectPendingDirectChild(state, childThreadId, reason) {
		if ([...this.admissionCustody.entries.values()].flat().some((evidence) => evidence.kind === "interaction" && evidence.parentThreadId === state.parentThreadId && evidence.childThreadId === childThreadId)) return;
		for (const owner of state.owners.values()) owner.rejectPendingDirectChild?.(childThreadId, reason);
	}
	updateChildThreadOwnership(operation, childThreadId, update) {
		if (!update) return;
		update(childThreadId).catch((error) => {
			embeddedAgentLog.warn("Failed to update Codex native subagent thread ownership", {
				operation,
				childThreadId,
				error: formatErrorMessage$1(error)
			});
		});
	}
	releaseClientRetentionIfIdle() {
		if ([...this.childStates.values()].some((childState) => !childState.terminal && !childState.settledWithoutCompletion)) return;
		this.releaseRetainedClient();
	}
	releaseRetainedClient() {
		const release = this.releaseClientRetention;
		this.releaseClientRetention = void 0;
		release?.();
	}
	hasParentWork(state) {
		if (this.cancellationReservations.has(state)) return true;
		if (state.modelSourceReferences || state.pendingRegistrations?.size && !this.disposed && !this.retiredParentStates.has(state) || this.assignments.hasWrites(state) || this.assignments.hasRestoration(state) || this.submissions.hasCustody(state) || state.owners.size > 0 || this.childCloses.hasPending(state) || this.hasChildrenForParent(state.parentThreadId)) return true;
		for (const known of this.knownChildren.values()) if (known.parent === state && this.currentChild(known.assignment.childThreadId)) return true;
		return false;
	}
	retainParentThreadForChild(parentThreadId) {
		if (this.parentThreadRetentions.has(parentThreadId)) return;
		const releaseParentThread = this.retainParentThread?.(parentThreadId);
		if (releaseParentThread) this.parentThreadRetentions.set(parentThreadId, releaseParentThread);
	}
	releaseParentThreadIfChildrenSettled(parentThreadId) {
		for (const childState of this.childStates.values()) if (childState.parentThreadId === parentThreadId && !childState.terminal && !childState.settledWithoutCompletion) return;
		const releaseParentThread = this.parentThreadRetentions.get(parentThreadId);
		if (!releaseParentThread) return;
		this.parentThreadRetentions.delete(parentThreadId);
		releaseParentThread();
		const state = this.parentStates.get(parentThreadId);
		if (state) this.completionDelivery.deliverDetached(state);
	}
	hasChildrenForParent(parentThreadId) {
		for (const childState of this.childStates.values()) if (childState.parentThreadId === parentThreadId) return true;
		return false;
	}
	pruneParentIfUnused(source) {
		if (this.parentStates.get(source.parentThreadId) !== source) return;
		const states = listNativeRequesterParents(this.parentStates, source);
		if (states.some((state) => this.hasParentWork(state))) return;
		for (const state of states) {
			this.assignments.retire(state);
			this.submissions.retire(state);
			this.childCloses.clear(state);
			this.recovery.clearTerminalThreadsForParent(state.parentThreadId);
			this.parentStates.delete(state.parentThreadId);
			state.submissionStore?.release?.();
			for (const [threadId, known] of this.knownChildren) if (known.parent === state) {
				this.childCloses.retireReceiver(known, () => this.updateChildThreadOwnership("release", threadId, this.releaseChildThread));
				this.retiredChildren.retire(state.parentThreadId, known, threadId);
				this.knownChildren.delete(threadId);
				known.pendingTurns.forEach(releaseCompletionCustody);
			}
		}
	}
	restoreKnownChild(state, assignment, observedTurns = []) {
		const currentIndex = observedTurns.findIndex((turn) => turn.turnId === assignment.nativeTurnId);
		const pendingTurns = observedTurns.filter((turn, index) => index > currentIndex && turn.turnId !== assignment.nativeTurnId).map((turn, index, turns) => ({
			turnId: turn.turnId,
			state: turn.state === "active" && index < turns.length - 1 ? void 0 : turn.state
		}));
		const previous = this.knownChildren.get(assignment.childThreadId);
		const previousRunId = previous?.assignment.runId;
		const retainedPending = previous?.pendingTurns.filter((pending) => pending.modelSource) ?? [];
		for (const retained of retainedPending) {
			const recovered = pendingTurns.find((pending) => pending.turnId === retained.turnId);
			if (recovered) {
				recovered.modelSource = retained.modelSource;
				recovered.completionCustody = retained.completionCustody;
				retained.completionCustody = void 0;
			} else pendingTurns.push(retained);
		}
		for (const pending of previous?.pendingTurns ?? []) if (!pendingTurns.includes(pending)) releaseCompletionCustody(pending);
		this.knownChildren.set(assignment.childThreadId, {
			configurationQualification: previous?.configurationQualification,
			parent: state,
			nativeParentThreadId: this.childStates.get(assignment.runId)?.nativeParentThreadId ?? state.parentThreadId,
			deliveryReceipts: this.resolveChildReceiptOwner(state, assignment.childThreadId),
			assignment: {
				...assignment,
				terminal: false
			},
			turnId: pendingTurns.at(-1)?.turnId ?? assignment.nativeTurnId,
			observedTurns: new Map([...new Set([assignment.nativeTurnId, ...observedTurns.map((turn) => turn.turnId)].filter((id) => Boolean(id)))].map((turnId) => [turnId, {
				...pendingTurns.some((turn) => turn.turnId === turnId) ? { awaitingInteraction: true } : {},
				state: observedTurns.find((turn) => turn.turnId === turnId)?.state
			}])),
			pendingTurns,
			agentPaths: this.knownChildren.get(assignment.childThreadId)?.agentPaths ?? /* @__PURE__ */ new Set([assignment.childThreadId])
		});
		if (previousRunId !== assignment.runId) this.refreshWaitDependency(state, assignment.childThreadId);
	}
};
const codexNativeSubagentMonitorRuntime = createCodexNativeSubagentMonitorRuntime(Monitor);
export { CodexToolTranscriptProjection as a, NativeModelInputReceiverLineageError as c, emitCodexAgentEvent as i, readCodexNativeSubagentNotification as l, native_subagent_monitor_exports as n, CodexToolProgressProjection as o, CodexEventProjection as r, shouldEmitTranscriptToolProgress as s, codexNativeSubagentMonitorRuntime as t, recordNativeWaitResults as u };
