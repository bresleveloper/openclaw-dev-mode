import { r as isJsonObject } from "./protocol-CfYg6oj5.mjs";
import { asOptionalRecord, readStringField } from "openclaw/plugin-sdk/string-coerce-runtime";
import { z } from "zod";
import { createHash } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
// extensions/codex/src/app-server/native-subagent-history-owner.ts
const nonBlankString = z.string().refine((value) => Boolean(value.trim()));
const codexNativeSubagentHistoryOwnerSchema = z.object({
	parentThreadId: nonBlankString,
	sessionId: nonBlankString,
	lifecycleRevision: nonBlankString.optional(),
	connectionFingerprint: z.string().regex(/^[a-f0-9]{64}$/u)
});
function matchesCodexNativeSubagentHistoryOwner(stored, current) {
	return stored.connectionFingerprint === current.connectionFingerprint && stored.lifecycleRevision === current.lifecycleRevision && (stored.lifecycleRevision !== void 0 || stored.sessionId === current.sessionId);
}
function codexNativeSubagentHistoryConnectionFingerprint(binding) {
	if (!binding.appServerRuntimeFingerprint) return;
	return createHash("sha256").update(JSON.stringify([
		binding.appServerRuntimeFingerprint,
		binding.connectionScope ?? null,
		binding.authProfileId ?? null
	])).digest("hex");
}
function createCodexNativeSubagentHistoryOwner(params) {
	const connectionFingerprint = codexNativeSubagentHistoryConnectionFingerprint(params.binding);
	return connectionFingerprint ? {
		parentThreadId: params.parentThreadId,
		sessionId: params.sessionId,
		...params.lifecycleRevision ? { lifecycleRevision: params.lifecycleRevision } : {},
		connectionFingerprint
	} : void 0;
}
function readCodexNativeSubagentHistoryOwner(detail) {
	const value = asOptionalRecord(detail)?.nativeHistory;
	if (value === void 0) return;
	const owner = codexNativeSubagentHistoryOwnerSchema.safeParse(value);
	if (!owner.success) throw new Error("Subagent history owner is invalid.");
	const { lifecycleRevision, ...required } = owner.data;
	return lifecycleRevision === void 0 ? required : {
		...required,
		lifecycleRevision
	};
}
function assertHistoryOwnerMatchesRegistration(saved, current, parentThreadId, requireSaved = false) {
	if (requireSaved && !saved) throw new Error("Subagent completion history owner is missing.");
	if (saved && (!current || saved.parentThreadId !== parentThreadId || saved.connectionFingerprint !== current.connectionFingerprint || saved.sessionId !== current.sessionId || saved.lifecycleRevision !== current.lifecycleRevision)) throw new Error("Subagent completion history owner is contradictory.");
}
// extensions/codex/src/app-server/native-subagent-assignment.ts
const CODEX_NATIVE_SUBAGENT_RUN_ID_PREFIX = "codex-thread:";
function codexNativeSubagentRunId(threadId, turnId) {
	return `${CODEX_NATIVE_SUBAGENT_RUN_ID_PREFIX}${threadId.trim()}${turnId ? `:turn:${turnId}` : ""}`;
}
function readCodexNativeSubagentRunId(runId) {
	if (!runId?.startsWith(CODEX_NATIVE_SUBAGENT_RUN_ID_PREFIX)) return;
	const [threadId, turnId] = runId.slice(13).split(":turn:");
	return threadId?.trim() ? {
		threadId,
		...turnId ? { turnId } : {}
	} : void 0;
}
function readNativeSubagentThreadIds(value) {
	return Array.isArray(value) ? value.filter((entry) => typeof entry === "string" && entry.trim() !== "") : [];
}
function readThreadParentThreadId(thread) {
	return readStringField(thread, "parentThreadId")?.trim() ?? readStringField(readThreadSpawnSource(thread), "parent_thread_id")?.trim();
}
function readThreadSpawnSource(thread) {
	const source = isJsonObject(thread?.source) ? thread.source : void 0;
	const subAgent = isJsonObject(source?.subAgent) ? source.subAgent : void 0;
	return isJsonObject(subAgent?.thread_spawn) ? subAgent.thread_spawn : void 0;
}
function normalizeIdentifier(value) {
	return value?.replace(/[^a-z0-9]/giu, "").toLowerCase();
}
function findCodexNativeSuccessorTurn(turns, predecessorId, targetId) {
	const predecessor = turns.findIndex((turn) => readStringField(turn, "id") === predecessorId);
	const target = turns.findIndex((turn) => readStringField(turn, "id") === targetId);
	return predecessor >= 0 && target > predecessor && ["completed", "failed"].includes(readStringField(turns[predecessor], "status") ?? "") ? turns[target] : void 0;
}
// extensions/codex/src/app-server/native-subagent-submission.ts
const identifier$1 = z.string().refine((value) => Boolean(value.trim()));
const CODEX_NATIVE_SUBAGENT_SUBMISSION_HOOK_TOOL = "multi_agent_v1send_input";
const nativeSubmissionHookSchema = z.object({
	agent_id: identifier$1.optional(),
	turn_id: identifier$1,
	hook_event_name: z.literal("PostToolUse"),
	tool_name: z.literal(CODEX_NATIVE_SUBAGENT_SUBMISSION_HOOK_TOOL),
	tool_use_id: identifier$1,
	tool_input: z.object({ target: identifier$1 }),
	tool_response: z.string()
});
const nativeSubmissionResultSchema = z.object({ submission_id: identifier$1 });
function canonicalizeNativeThreadId(value) {
	return value.replace(/^urn:uuid:/i, "").replace(/^\{(.*)\}$/, "$1").replaceAll("-", "").toLowerCase().replace(/^([0-9a-f]{8})([0-9a-f]{4})([0-9a-f]{4})([0-9a-f]{4})([0-9a-f]{12})$/, "$1-$2-$3-$4-$5");
}
function readCodexNativeSubagentSubmissionAcknowledgement(rawPayload) {
	const payload = nativeSubmissionHookSchema.parse(rawPayload);
	const result = nativeSubmissionResultSchema.parse(JSON.parse(payload.tool_response));
	return {
		senderThreadId: payload.agent_id,
		parentTurnId: payload.turn_id,
		callId: payload.tool_use_id,
		childThreadId: canonicalizeNativeThreadId(payload.tool_input.target),
		submissionId: result.submission_id
	};
}
const submissionSchema = z.object({
	parentTurnId: identifier$1,
	callId: identifier$1,
	childThreadId: identifier$1,
	submissionId: identifier$1,
	predecessorRunId: identifier$1,
	predecessorNativeTurnId: identifier$1
}).strict();
const submissionsSchema = z.object({
	version: z.literal(1),
	owner: codexNativeSubagentHistoryOwnerSchema,
	receipts: z.array(submissionSchema)
}).strict().refine(({ receipts }) => new Set(receipts.map(({ parentTurnId, callId }) => JSON.stringify([parentTurnId, callId]))).size === receipts.length);
function matchesCodexNativeSubagentSubmissionOwner(stored, current) {
	return stored.parentThreadId === current.parentThreadId && matchesCodexNativeSubagentHistoryOwner(stored, current);
}
function readCodexNativeSubagentSubmissions(value) {
	if (value === void 0) return;
	const parsed = submissionsSchema.safeParse(value);
	if (!parsed.success) throw new Error("Invalid Codex native subagent submission metadata.");
	return parsed.data;
}
function mutateCodexNativeSubagentSubmissions(params) {
	const current = readCodexNativeSubagentSubmissions(params.current);
	const { owner, receipt } = params;
	if (current && !matchesCodexNativeSubagentSubmissionOwner(current.owner, owner)) return { applied: false };
	const receipts = current?.receipts ?? [];
	const existing = receipts.find((entry) => entry.parentTurnId === receipt.parentTurnId && entry.callId === receipt.callId);
	if (existing && !isDeepStrictEqual(existing, receipt)) return { applied: false };
	if (params.consume && !current) return { applied: false };
	const nextReceipts = params.consume ? receipts.filter((entry) => entry !== existing) : existing ? receipts : [...receipts, receipt];
	return {
		applied: true,
		...nextReceipts.length ? { next: {
			version: 1,
			owner: current?.owner ?? owner,
			receipts: nextReceipts
		} } : {}
	};
}
function adoptCodexNativeSubagentSubmissions(value) {
	if (value === void 0) return;
	const parsed = submissionsSchema.safeParse(value);
	return !parsed.success || parsed.data.owner.lifecycleRevision ? value : void 0;
}
// extensions/codex/src/app-server/native-subagent-pending-assignments.ts
function sameRunId(entry, assignment) {
	return entry.runId === assignment.runId;
}
function hasCanonicalRunId(entry, turnId) {
	return entry.runId === codexNativeSubagentRunId(entry.childThreadId, turnId);
}
function hasGenericRunId(entry) {
	return hasCanonicalRunId(entry, void 0);
}
const identifier = z.string().trim().min(1);
const assignmentSchema = z.object({
	runId: identifier,
	childThreadId: identifier,
	nativeTurnId: identifier.optional(),
	nativeParentThreadId: identifier,
	owner: codexNativeSubagentHistoryOwnerSchema,
	submission: submissionSchema.optional(),
	recordedCompletion: z.object({
		childThreadId: identifier,
		status: z.enum([
			"succeeded",
			"failed",
			"cancelled"
		]),
		statusLabel: z.literal("recorded_task_result"),
		result: z.string().min(1),
		completedAt: z.number().finite().optional()
	}).strict().optional()
}).strict().refine((entry) => !entry.recordedCompletion || entry.recordedCompletion.childThreadId === entry.childThreadId).refine((entry) => !entry.submission || entry.submission.childThreadId === entry.childThreadId && entry.nativeTurnId === entry.submission.submissionId && hasCanonicalRunId(entry, entry.submission.submissionId)).refine((entry) => hasGenericRunId(entry) || entry.nativeTurnId !== void 0 && readCodexNativeSubagentRunId(entry.runId)?.threadId === entry.childThreadId);
const inventorySchema = z.object({
	version: z.literal(1),
	assignments: z.array(assignmentSchema)
}).strict();
function matchesNativeAssignmentReceipt(assignment, receipt) {
	return assignment.childThreadId === receipt.childThreadId && (assignment.nativeTurnId === receipt.submissionId || hasCanonicalRunId(assignment, receipt.submissionId));
}
function matchesNativeAssignmentLifecycle(saved, current) {
	return saved.sessionId === current.sessionId && saved.lifecycleRevision === current.lifecycleRevision && saved.connectionFingerprint === current.connectionFingerprint;
}
const receiptInventory = inventorySchema.extend({ assignments: z.array(z.unknown()) });
function recordedNativeAssignments(value, owner) {
	return (receiptInventory.safeParse(value).data?.assignments ?? []).flatMap((raw) => {
		const entry = assignmentSchema.safeParse(raw).data;
		return entry?.recordedCompletion && matchesNativeAssignmentLifecycle(entry.owner, owner) ? [entry] : [];
	});
}
const nestedWorker = z.object({ childThreadId: identifier.optional() }).optional();
const workerIdentity = z.object({
	childThreadId: identifier,
	runId: identifier,
	submission: nestedWorker,
	recordedCompletion: nestedWorker
});
function damagedAssignmentIdentity(raw) {
	const key = workerIdentity.safeParse(raw).data;
	const run = key && readCodexNativeSubagentRunId(key.runId);
	if (!key || !run || run.threadId !== key.childThreadId || !hasCanonicalRunId(key, run.turnId) || key.recordedCompletion?.childThreadId && key.recordedCompletion.childThreadId !== key.childThreadId || key.submission?.childThreadId && key.submission.childThreadId !== key.childThreadId) throw new Error("Invalid Codex native pending assignment metadata.");
	return key;
}
function assignmentInventory(value, recovery) {
	const rows = receiptInventory.safeParse(value).data?.assignments;
	if (!rows) throw new Error("Invalid Codex native pending assignment metadata.");
	const runs = /* @__PURE__ */ new Map();
	const blocked = /* @__PURE__ */ new Set();
	const entries = rows.map((raw) => {
		const row = assignmentSchema.safeParse(raw).data;
		const key = row ?? damagedAssignmentIdentity(raw);
		const previous = runs.get(key.runId);
		if (!row || previous) {
			if (!recovery || key.childThreadId === recovery.childThreadId || previous && previous !== key.childThreadId) throw new Error("Invalid Codex native pending assignment metadata.");
			blocked.add(key.childThreadId);
		}
		runs.set(key.runId, key.childThreadId);
		return row;
	});
	const kept = /* @__PURE__ */ new Map();
	const assignments = [];
	entries.forEach((row, index) => {
		if (row && !blocked.has(row.childThreadId) && (!recovery?.childThreadId || row.childThreadId === recovery.childThreadId)) assignments.push(row);
		else kept.set(index, rows[index]);
	});
	return {
		inventory: {
			version: 1,
			assignments
		},
		kept,
		blocked
	};
}
function readNativePendingAssignments(value, recovery) {
	if (value === void 0) return;
	const { inventory } = assignmentInventory(value, recovery);
	if (recovery?.acknowledgements !== void 0) {
		const saved = assignmentInventory(recovery.acknowledgements, recovery);
		inventory.assignments = inventory.assignments.filter((row) => !saved.blocked.has(row.childThreadId));
		for (const entry of saved.inventory.assignments) recovery.onAcknowledged?.(entry);
	}
	return inventory;
}
function mergeNativeAssignmentMetadata(current, incoming) {
	const adoptIncomingRun = !sameRunId(current, incoming) && !hasGenericRunId(incoming);
	if (adoptIncomingRun && !hasGenericRunId(current) || current.submission && incoming.submission && !isDeepStrictEqual(current.submission, incoming.submission) || current.recordedCompletion && incoming.recordedCompletion && !isDeepStrictEqual(current.recordedCompletion, incoming.recordedCompletion)) throw new Error("Conflicting Codex native pending assignment metadata.");
	if (adoptIncomingRun) current.runId = incoming.runId;
	if (incoming.submission) current.submission = incoming.submission;
	if (incoming.recordedCompletion) current.recordedCompletion = incoming.recordedCompletion;
}
function normalizeNativePendingAssignments(value) {
	if (value === void 0) return;
	return {
		version: 1,
		assignments: mergeNativePendingAssignments(inventorySchema.parse(value).assignments)
	};
}
function mergeNativePendingAssignments(entries) {
	const assignments = [];
	for (const entry of entries) {
		const existing = assignments.find((saved) => saved.childThreadId === entry.childThreadId && saved.nativeTurnId === entry.nativeTurnId && (entry.nativeTurnId !== void 0 || sameRunId(saved, entry)));
		if (!existing) {
			assignments.push(entry);
			continue;
		}
		if (existing.nativeParentThreadId !== entry.nativeParentThreadId || !isDeepStrictEqual(existing.owner, entry.owner)) throw new Error("Conflicting Codex native pending assignment metadata.");
		mergeNativeAssignmentMetadata(existing, entry);
	}
	if (new Set(assignments.map((entry) => entry.runId)).size !== assignments.length) throw new Error("Conflicting Codex native pending assignment metadata.");
	return assignments;
}
function storedInventory(next, kept) {
	const updated = [...next];
	for (const [index, raw] of kept ?? []) updated.splice(index, 0, raw);
	return updated.length ? {
		version: 1,
		assignments: updated
	} : void 0;
}
function mutateNativePendingAssignments(params) {
	const current = params.current === void 0 ? void 0 : assignmentInventory(params.current, { childThreadId: params.assignment.childThreadId });
	let { assignment } = params;
	if (!matchesNativeAssignmentLifecycle(assignment.owner, params.owner)) return { applied: false };
	const assignments = mergeNativePendingAssignments(current?.inventory.assignments ?? []);
	const existing = assignments.find((entry) => sameRunId(entry, assignment)) ?? assignments.find((entry) => assignment.nativeTurnId !== void 0 && entry.childThreadId === assignment.childThreadId && entry.nativeTurnId === assignment.nativeTurnId);
	const saved = params.acknowledgements === void 0 ? void 0 : assignmentInventory(params.acknowledgements, { childThreadId: assignment.childThreadId });
	const acknowledgements = saved?.inventory.assignments ?? [];
	if (params.mode === "complete") {
		const { submission, recordedCompletion } = assignment;
		if (params.consume || !submission || !recordedCompletion || acknowledgements.some((row) => matchesNativeAssignmentReceipt(row, submission))) return { applied: false };
		if (!existing ? !params.recoverAdmission : !isDeepStrictEqual({
			...existing,
			submission: existing.submission ?? (params.recoverAdmission ? submission : void 0),
			recordedCompletion: existing.recordedCompletion ?? recordedCompletion
		}, assignment)) return { applied: false };
	}
	if (params.consume && !existing) return {
		applied: false,
		absent: true
	};
	if (existing && (!isDeepStrictEqual(existing.owner, assignment.owner) || existing.nativeParentThreadId !== assignment.nativeParentThreadId || existing.childThreadId !== assignment.childThreadId) || params.consume && existing?.nativeTurnId !== assignment.nativeTurnId) return { applied: false };
	const first = params.firstTurn;
	if (first) {
		if (params.consume || assignment.nativeTurnId || assignment.recordedCompletion || !first.nativeTurnId || first.submission || first.childThreadId !== assignment.childThreadId || !hasCanonicalRunId(first, first.nativeTurnId) || !isDeepStrictEqual(existing, assignment) || !assignments.some((row) => isDeepStrictEqual(row, first))) return { applied: false };
		assignment = {
			...assignment,
			nativeTurnId: first.nativeTurnId
		};
	}
	const successor = params.supersededBy;
	if (successor && (!params.consume || !params.retiredTurnId || assignment.nativeTurnId !== void 0 && assignment.nativeTurnId !== params.retiredTurnId || !successor.nativeTurnId || sameRunId(assignment, successor) || assignment.childThreadId !== successor.childThreadId || assignment.nativeParentThreadId !== successor.nativeParentThreadId || !isDeepStrictEqual(assignment.owner, successor.owner) || assignment.recordedCompletion || !isDeepStrictEqual(existing, assignment) || (params.consumedSuccessor ? !acknowledgements.some((entry) => isDeepStrictEqual(entry, successor)) || assignments.some((entry) => sameRunId(entry, successor) || entry.childThreadId === successor.childThreadId && entry.nativeTurnId === successor.nativeTurnId) : !assignments.some((entry) => isDeepStrictEqual(entry, successor))) || assignments.some((entry) => entry !== existing && entry.childThreadId === assignment.childThreadId && (entry.nativeTurnId === params.retiredTurnId || !entry.nativeTurnId && !entry.recordedCompletion)))) return { applied: false };
	let next = assignments;
	if (params.consume) next = assignments.filter((entry) => entry !== existing);
	else if (!existing) next.push(assignment);
	else if (existing.nativeTurnId === assignment.nativeTurnId) mergeNativeAssignmentMetadata(existing, assignment);
	else {
		if (existing.recordedCompletion && !assignment.recordedCompletion) assignment = {
			...assignment,
			recordedCompletion: existing.recordedCompletion
		};
		next = mergeNativePendingAssignments(assignments.map((entry) => entry === existing ? assignment : entry));
	}
	if (params.acknowledge && params.consume && existing?.nativeTurnId) {
		const { runId, childThreadId, nativeTurnId, nativeParentThreadId, owner } = existing;
		acknowledgements.push({
			runId,
			childThreadId,
			nativeTurnId,
			nativeParentThreadId,
			owner
		});
	}
	const retained = acknowledgements.filter((ack) => !next.some((row) => sameRunId(row, ack) || row.nativeTurnId === ack.nativeTurnId) && next.some((row) => !row.recordedCompletion && row.nativeParentThreadId === ack.nativeParentThreadId && isDeepStrictEqual(row.owner, ack.owner)));
	return {
		applied: true,
		next: storedInventory(next, current?.kept),
		acknowledgements: storedInventory(retained, saved?.kept),
		consumed: params.consume ? existing : void 0
	};
}
export { assertHistoryOwnerMatchesRegistration as C, readCodexNativeSubagentHistoryOwner as E, readThreadSpawnSource as S, createCodexNativeSubagentHistoryOwner as T, findCodexNativeSuccessorTurn as _, mutateNativePendingAssignments as a, readNativeSubagentThreadIds as b, recordedNativeAssignments as c, adoptCodexNativeSubagentSubmissions as d, matchesCodexNativeSubagentSubmissionOwner as f, codexNativeSubagentRunId as g, readCodexNativeSubagentSubmissions as h, matchesNativeAssignmentReceipt as i, sameRunId as l, readCodexNativeSubagentSubmissionAcknowledgement as m, hasGenericRunId as n, normalizeNativePendingAssignments as o, mutateCodexNativeSubagentSubmissions as p, matchesNativeAssignmentLifecycle as r, readNativePendingAssignments as s, hasCanonicalRunId as t, CODEX_NATIVE_SUBAGENT_SUBMISSION_HOOK_TOOL as u, normalizeIdentifier as v, codexNativeSubagentHistoryConnectionFingerprint as w, readThreadParentThreadId as x, readCodexNativeSubagentRunId as y };
