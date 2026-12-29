import { t as appendCodexGitConfigParameters } from "./config-utils-QUqoHnvX.mjs";
import { r as normalizeCodexAppServerArgs } from "./launch-args-1QdIyYoa.mjs";
import { f as resolveManagedCodexNativeCommand } from "./managed-binary-CL4S-PxI.mjs";
import { i as recordCodexAppServerSpawnFailure, r as getCodexAppServerSpawnFailure } from "./spawn-error-DiXQtuU0.mjs";
import { codexStdioWorkerEntrypoint } from "../stdio-worker-entrypoint.js";
import { i as withTimeout } from "./timeout-Cz21dyeM.mjs";
import { createLazyRuntimeModule } from "openclaw/plugin-sdk/lazy-runtime";
import { embeddedAgentLog } from "openclaw/plugin-sdk/agent-harness-registration";
import { materializeWindowsSpawnProgram, resolveWindowsSpawnProgram } from "openclaw/plugin-sdk/windows-spawn";
import { z } from "zod";
import { createHash, randomUUID } from "node:crypto";
import { resolveGlobalSingleton } from "openclaw/plugin-sdk/global-singleton";
import { DarwinProcessInspectionError, createCpuTrackedWorker, readDarwinProcessCommandLine, readDarwinProcessSnapshot, readDarwinProcessTree, resolveLaunchableNodePath, resolveRuntimeWorkerUrl, trySpawnDetachedBrokerStdio } from "openclaw/plugin-sdk/process-runtime";
import path from "node:path";
import { toErrorObject } from "openclaw/plugin-sdk/error-runtime";
import { stripVTControlCharacters } from "node:util";
import { resolveStateDir } from "openclaw/plugin-sdk/state-paths";
import { open, readdir } from "node:fs/promises";
import { runInDetachedAsyncContext } from "openclaw/plugin-sdk/concurrency-runtime";
import { EventEmitter, once } from "node:events";
import { createDeferred as createDeferred$1 } from "openclaw/plugin-sdk/extension-shared";
import { KeyedAsyncQueue } from "openclaw/plugin-sdk/keyed-async-queue";
import { setImmediate, setTimeout as setTimeout$1 } from "node:timers/promises";
import { execFile } from "node:child_process";
import { AsyncLocalStorage } from "node:async_hooks";
import { finished } from "node:stream/promises";
// extensions/codex/src/app-server/transport-process-snapshot.ts
function isDeadProcessState(state) {
	return state.startsWith("Z") && !state.includes("l");
}
function findCodexStdioBrokerParent(snapshot, child, brokerIdentity) {
	if (child.ppid !== brokerIdentity.pid) return;
	return snapshot.find((row) => row.pid === brokerIdentity.pid && row.ppid === process.pid && row.startedAt.endsWith(`:${brokerIdentity.startTicks}`) && !isDeadProcessState(row.state));
}
const PROCESS_COLUMNS = "pid=,ppid=,pgid=,stat=,lstart=";
const MAX_PROCESS_CONTAINMENT_MS$1 = 2e3;
const PROCESS_INSPECTION_MAX_BYTES = 8388608;
const PROC_STAT_BATCH_SIZE = 128;
const PROC_READ_BUFFER_BYTES = 4096;
let scheduledLinuxCensus;
var ProcessInspectionError = class extends Error {
	constructor(reason) {
		const detail = {
			deadline: "Process inspection exceeded its deadline. Retry when the host is responsive.",
			permission: "Check process inspection permissions (/proc on Linux, native process inspection on macOS), then retry.",
			unavailable: "Process identity is unavailable or invalid. Check /proc on Linux or native process inspection on macOS, then retry."
		}[reason];
		super(`Cannot inspect Codex processes. ${detail}`);
		this.reason = reason;
		this.name = "ProcessInspectionError";
	}
};
function remainingInspectionTime(deadline) {
	const remainingMs = Math.floor(deadline - performance.now());
	if (remainingMs <= 0) throw new ProcessInspectionError("deadline");
	return remainingMs;
}
function procErrorCode(error) {
	return error && typeof error === "object" && "code" in error ? error.code : void 0;
}
function inspectionFailure(error) {
	if (error instanceof DarwinProcessInspectionError) return new ProcessInspectionError(error.reason);
	if (error instanceof ProcessInspectionError) return error;
	const code = procErrorCode(error);
	return new ProcessInspectionError(code === "ABORT_ERR" ? "deadline" : code === "EACCES" || code === "EPERM" || code === "ERR_ACCESS_DENIED" ? "permission" : "unavailable");
}
function isMissingProcess(error) {
	const code = procErrorCode(error);
	return code === "ENOENT" || code === "ESRCH";
}
async function readCodexAppServerProcessSnapshot(deadline = performance.now() + MAX_PROCESS_CONTAINMENT_MS$1, pids, treeRoots) {
	const selected = pids === void 0 ? void 0 : [.../* @__PURE__ */ new Set([process.pid, ...pids])];
	const rows = treeRoots && process.platform === "darwin" ? await readDarwinProcessTree(deadline, treeRoots).catch((error) => {
		throw inspectionFailure(error);
	}) : await readProcesses(selected, deadline, selected !== void 0);
	if ((selected || treeRoots) && !rows.some((row) => row.pid === process.pid)) throw new ProcessInspectionError("unavailable");
	return rows;
}
async function readCodexAppServerProcess(pid, deadline) {
	return (await readProcesses([pid], deadline)).find((row) => row.pid === pid);
}
async function readCodexAppServerProcessCommand(observed, deadline, purpose) {
	let output;
	if (process.platform === "linux") {
		const buffer = Buffer.allocUnsafe(PROC_READ_BUFFER_BYTES);
		let pending = false;
		do {
			const command = await withinInspectionDeadline(deadline, () => readProcFile(`/proc/${observed.pid}/cmdline`, deadline, buffer)).catch((error) => {
				throw inspectionFailure(error);
			});
			if (command.length === 0 || pending) {
				const current = await readCodexAppServerProcess(observed.pid, deadline);
				if (!current || current.startedAt !== observed.startedAt || current.ppid !== observed.ppid || current.pgid !== observed.pgid || current.state.startsWith("Z")) throw new ProcessInspectionError("unavailable");
			}
			output = command.toString("utf8").split("\0").join(" ").trim();
			pending = command.length === 0;
			if (pending) await setImmediate();
		} while (pending);
	} else if (process.platform === "darwin") output = await readDarwinProcessCommandLine(purpose === "startup" ? observed : observed.pid, deadline).catch((error) => {
		throw inspectionFailure(error);
	});
	else output = (await readProcessOutput([
		"-o",
		"command=",
		"-p",
		String(observed.pid)
	], deadline)).split("\n")[0]?.trim() ?? "";
	remainingInspectionTime(deadline);
	if (!output) throw new ProcessInspectionError("unavailable");
	return output;
}
function readProcesses(pids, deadline, selected = false) {
	if (process.platform === "linux") return pids ? readLinuxProcesses(pids, deadline) : joinLinuxCensus(deadline);
	if (process.platform === "darwin") return readDarwinProcessSnapshot(deadline, pids).then((rows) => rows.map(({ pid, ppid, pgid, state, startedAt, startTimeMicros }) => ({
		pid,
		ppid,
		pgid,
		state,
		startedAt,
		startTimeMicros
	}))).catch((error) => {
		throw inspectionFailure(error);
	});
	return readProcessOutput(pids ? [
		"-o",
		PROCESS_COLUMNS,
		"-p",
		pids.join(",")
	] : ["-axo", PROCESS_COLUMNS], deadline).then((output) => parseProcesses(output, selected));
}
async function readProcessOutput(args, deadline) {
	const remainingMs = remainingInspectionTime(deadline);
	return await new Promise((resolve, reject) => {
		let settled = false;
		const settle = (output) => {
			if (settled) return;
			settled = true;
			clearTimeout(timer);
			if (output instanceof ProcessInspectionError) reject(output);
			else resolve(output);
		};
		const inspector = execFile("ps", args, {
			encoding: "utf8",
			maxBuffer: PROCESS_INSPECTION_MAX_BYTES,
			env: {
				...process.env,
				LC_ALL: "C",
				TZ: "UTC"
			}
		}, (error, stdout) => {
			settle(performance.now() >= deadline ? new ProcessInspectionError("deadline") : error ? inspectionFailure(error) : stdout);
		});
		const timer = setTimeout(() => {
			settle(new ProcessInspectionError("deadline"));
			inspector.stdout?.destroy();
			inspector.stderr?.destroy();
			inspector.kill("SIGKILL");
			inspector.unref();
		}, Math.max(1, remainingMs));
		timer.unref?.();
	}).catch((error) => {
		throw inspectionFailure(error);
	});
}
function parseProcesses(output, selected) {
	const rows = [];
	for (const line of output.split("\n")) {
		const match = /^\s*(\d+)\s+(\d+)\s+(\d+)\s+(\S+)\s+(.+?)\s*$/.exec(line);
		if (!match) {
			if (selected && line.trim()) throw new ProcessInspectionError("unavailable");
			continue;
		}
		const pid = Number(match[1] ?? "");
		const ppid = Number(match[2] ?? "");
		const pgid = Number(match[3] ?? "");
		const startedAt = (match[5] ?? "").trim().replace(/\s+/g, " ");
		if (![
			pid,
			ppid,
			pgid
		].every(Number.isSafeInteger) || pid <= 0 || ppid < 0 || pgid <= 0 || !startedAt) {
			if (selected) throw new ProcessInspectionError("unavailable");
			continue;
		}
		rows.push({
			pid,
			ppid,
			pgid,
			state: match[4] ?? "",
			startedAt
		});
	}
	return rows;
}
function joinLinuxCensus(deadline) {
	return withinInspectionDeadline(deadline, () => {
		if (scheduledLinuxCensus) {
			scheduledLinuxCensus.deadline = Math.max(scheduledLinuxCensus.deadline, deadline);
			return scheduledLinuxCensus.rows;
		}
		const census = {
			deadline,
			rows: setImmediate().then(() => {
				scheduledLinuxCensus = void 0;
				return readLinuxProcesses(void 0, census.deadline);
			})
		};
		scheduledLinuxCensus = census;
		return census.rows;
	});
}
function readLinuxProcesses(selected, deadline) {
	return withinInspectionDeadline(deadline, async () => {
		const scratch = Buffer.allocUnsafe(PROC_READ_BUFFER_BYTES);
		const bootId = parseLinuxBootId((await readLinuxRecord("/proc/sys/kernel/random/boot_id", deadline, scratch)).toString("utf8"));
		remainingInspectionTime(deadline);
		const entries = (selected?.map(String) ?? await readdir("/proc")).filter((entry) => /^\d+$/.test(entry));
		let remainingBytes = PROCESS_INSPECTION_MAX_BYTES;
		const readStat = async (entry, buffer) => {
			remainingInspectionTime(deadline);
			try {
				const stat = await readLinuxRecord(`/proc/${entry}/stat`, deadline, buffer);
				if (stat.length > remainingBytes) throw new ProcessInspectionError("unavailable");
				remainingBytes -= stat.length;
				return parseLinuxProcess(stat.toString("utf8"), entry, bootId, selected !== void 0);
			} catch (error) {
				if (isMissingProcess(error)) return;
				throw error;
			}
		};
		const rows = [];
		let batchSize = PROC_STAT_BATCH_SIZE;
		const buffers = [scratch];
		for (let offset = 0; offset < entries.length;) {
			const batch = entries.slice(offset, offset + batchSize);
			offset += batch.length;
			const results = await Promise.allSettled(batch.map((entry, slot) => readStat(entry, buffers[slot] ??= Buffer.allocUnsafe(PROC_READ_BUFFER_BYTES))));
			for (const [slot, result] of results.entries()) {
				let row;
				if (result.status === "fulfilled") row = result.value;
				else {
					const code = procErrorCode(result.reason);
					if (batch.length === 1 || code !== "EMFILE" && code !== "ENFILE") throw result.reason;
					batchSize = 1;
					row = await readStat(batch[slot], scratch);
				}
				if (row) rows.push(row);
			}
		}
		return rows;
	}).catch((error) => {
		throw inspectionFailure(error);
	});
}
async function readLinuxRecord(file, deadline, buffer) {
	remainingInspectionTime(deadline);
	const handle = await open(file, "r");
	try {
		remainingInspectionTime(deadline);
		const { bytesRead } = await handle.read(buffer, 0, buffer.length, null);
		remainingInspectionTime(deadline);
		if (bytesRead === buffer.length) throw new ProcessInspectionError("unavailable");
		return buffer.subarray(0, bytesRead);
	} finally {
		await handle.close();
	}
}
function parseLinuxBootId(value) {
	const bootId = value.trim();
	if (!/^[a-f0-9-]{36}$/.test(bootId)) throw new ProcessInspectionError("unavailable");
	return bootId;
}
function parseLinuxProcess(stat, entry, bootId, selected) {
	const commEnd = stat.lastIndexOf(")");
	const fields = stat.slice(commEnd + 1).trim().split(/\s+/, 20);
	const ppid = Number(fields[1]);
	const pgid = Number(fields[2]);
	const startTicks = fields[19];
	if (commEnd < 0 || ![ppid, pgid].every(Number.isSafeInteger) || selected && (pgid <= 0 || ppid < 0) || !/^\d+$/.test(startTicks ?? "")) throw new ProcessInspectionError("unavailable");
	if (pgid > 0) {
		const threads = Number(fields[17]);
		if (!/^[1-9]\d*$/.test(fields[17] ?? "") || !Number.isSafeInteger(threads)) throw new ProcessInspectionError("unavailable");
		return {
			pid: Number(entry),
			ppid,
			pgid,
			state: `${fields[0]}${threads > 1 ? "l" : ""}`,
			startedAt: `${bootId}:${startTicks}`
		};
	}
}
async function withinInspectionDeadline(deadline, read) {
	const remainingMs = remainingInspectionTime(deadline);
	const value = await withTimeout(read(), remainingMs, "Process inspection deadline", () => new ProcessInspectionError("deadline"));
	remainingInspectionTime(deadline);
	return value;
}
async function readProcFile(file, deadline, scratch) {
	remainingInspectionTime(deadline);
	const handle = await open(file, "r");
	try {
		let buffer = scratch;
		let bytes = 0;
		for (;;) {
			remainingInspectionTime(deadline);
			const { bytesRead } = await handle.read(buffer, bytes, Math.min(buffer.length - bytes, PROCESS_INSPECTION_MAX_BYTES - bytes + 1), null);
			remainingInspectionTime(deadline);
			if (bytesRead === 0) return buffer.subarray(0, bytes);
			bytes += bytesRead;
			if (bytes > PROCESS_INSPECTION_MAX_BYTES) throw new ProcessInspectionError("unavailable");
			if (bytes === buffer.length) {
				const next = Buffer.allocUnsafe(Math.min(buffer.length * 2, 8388609));
				buffer.copy(next);
				buffer = next;
			}
		}
	} finally {
		await handle.close();
	}
}
// extensions/codex/src/app-server/transport-process-containment.ts
const MAX_CONTAINED_PROCESSES = 512;
const MAX_PROCESS_CONTAINMENT_MS = 2e3;
const MAX_PROCESS_QUIESCE_PASSES = 16;
const heldStoppedRoots = /* @__PURE__ */ new Map();
function releaseHeldProcessesOnExit() {
	for (const [root, { child, stoppedDescendants }] of heldStoppedRoots) {
		for (const descendant of stoppedDescendants.values()) signalProcess(descendant.pid, "SIGCONT");
		if (child.exitCode == null && child.signalCode == null) signalProcess(root.pgid === root.pid ? -root.pid : root.pid, "SIGKILL");
	}
}
function holdStoppedRoot(root, child, stoppedDescendants) {
	if (heldStoppedRoots.size === 0) process.on("exit", releaseHeldProcessesOnExit);
	heldStoppedRoots.set(root, {
		child,
		stoppedDescendants
	});
	return () => {
		if (heldStoppedRoots.delete(root) && heldStoppedRoots.size === 0) process.off("exit", releaseHeldProcessesOnExit);
	};
}
async function terminateCodexAppServerOrphan(expected) {
	const deadline = performance.now() + MAX_PROCESS_CONTAINMENT_MS;
	const initial = (await readCodexAppServerProcessSnapshot(deadline, [expected.pid])).find((row) => row.pid === expected.pid);
	if (!initial || !hasSameIdentity(initial, expected) || isDeadProcessState(initial.state)) return true;
	const result = await terminateCodexAppServerDescendants({
		pid: expected.pid,
		kill: (signal) => signalProcess(expected.pid, signal ?? "SIGTERM")
	}, {
		expected,
		deadline
	});
	const contained = result === "exited" ? void 0 : result;
	let gone = false;
	try {
		if (contained) {
			const current = await readCodexAppServerProcess(expected.pid, deadline).catch(() => void 0);
			if (current && isSameLiveRoot(current, contained.root, true)) signalProcess(current.pgid === current.pid ? -current.pid : current.pid, "SIGKILL");
		}
		while (performance.now() < deadline) {
			const snapshot = await readCodexAppServerProcessSnapshot(deadline, [expected.pid]).catch(() => void 0);
			if (snapshot?.some((row) => row.pid === process.pid)) {
				const current = snapshot.find((row) => row.pid === expected.pid);
				if (!current || !hasSameIdentity(current, expected) || isDeadProcessState(current.state)) {
					gone = true;
					return true;
				}
			}
			if (!contained) return false;
			await new Promise((resolve) => {
				setTimeout(resolve, 20);
			});
		}
		return false;
	} finally {
		if (contained && !gone) await signalSameProcess(contained.root, "SIGCONT", { deadline: performance.now() + MAX_PROCESS_CONTAINMENT_MS }, "root");
	}
}
function extendInspection(budget) {
	if (!budget.startRecovery) return false;
	budget.deadline = Math.min(budget.startRecovery(), performance.now() + MAX_PROCESS_CONTAINMENT_MS);
	budget.startRecovery = void 0;
	return performance.now() < budget.deadline;
}
function hasInspectionTime(budget) {
	return performance.now() < budget.deadline || extendInspection(budget);
}
async function inspectDuringContainment(budget, read) {
	try {
		return await read(budget.deadline);
	} catch (error) {
		if (!(error instanceof ProcessInspectionError) || error.reason !== "deadline" || !extendInspection(budget)) return;
		return await read(budget.deadline).catch(() => void 0);
	}
}
async function terminateCodexAppServerDescendants(child, { expected, deadline: initialDeadline, startRecovery } = {}) {
	const rootPid = child.pid;
	if (child.exitCode != null || child.signalCode != null) return "exited";
	if (process.platform === "win32" || !rootPid || !child.kill) return;
	const budget = {
		deadline: initialDeadline ?? performance.now() + MAX_PROCESS_CONTAINMENT_MS,
		startRecovery: process.platform === "linux" && !expected ? startRecovery : void 0
	};
	const snapshot = await inspectDuringContainment(budget, (deadline) => readCodexAppServerProcessSnapshot(deadline, void 0, [rootPid]));
	if (!snapshot || !hasInspectionTime(budget)) return;
	const root = snapshot.find((row) => row.pid === rootPid);
	if (!expected && (!root || isDeadProcessState(root.state))) return "exited";
	if (!root || !(expected ? isSameLiveProcess(root, expected) : child.brokerGeneration ? findCodexStdioBrokerParent(snapshot, root, child.brokerGeneration) : root.ppid === process.pid) || isDeadProcessState(root.state)) return;
	const initialDescendants = collectDescendants(snapshot, [rootPid]);
	if (initialDescendants.length > MAX_CONTAINED_PROCESSES) return;
	const stoppedDescendants = /* @__PURE__ */ new Map();
	const release = expected ? void 0 : holdStoppedRoot(root, child, stoppedDescendants);
	if (!await signalSameProcess(root, "SIGSTOP", budget, "root")) {
		release?.();
		return;
	}
	let resumeRootOnUnwind = true;
	try {
		if (process.platform === "linux") {
			for (const descendant of initialDescendants) if (!isStoppedState(descendant.state) && await signalSameProcess(descendant, "SIGSTOP", budget)) stoppedDescendants.set(identityKey(descendant), descendant);
		}
		const descendants = await quiesceDescendants(root, initialDescendants, stoppedDescendants, budget);
		if (!descendants) return;
		for (const descendant of descendants.toReversed()) {
			if (!hasInspectionTime(budget)) return;
			const killed = isDeadProcessState(descendant.state) || await signalSameProcess(descendant, "SIGKILL", budget);
			if (killed) stoppedDescendants.delete(identityKey(descendant));
			if (!killed || !hasInspectionTime(budget)) return;
		}
		const remaining = new Map(descendants.map((row) => [row.pid, row]));
		while (remaining.size > 0) {
			const terminationSnapshot = await inspectDuringContainment(budget, (deadline) => readCodexAppServerProcessSnapshot(deadline, [root.pid, ...remaining.keys()]));
			if (!hasInspectionTime(budget)) return;
			if (!terminationSnapshot) {
				await new Promise((resolve) => {
					setTimeout(resolve, 20);
				});
				continue;
			}
			const currentRoot = terminationSnapshot.find((row) => row.pid === root.pid);
			if (!currentRoot || !isSameLiveRoot(currentRoot, root, true)) return;
			const currentByPid = new Map(terminationSnapshot.map((row) => [row.pid, row]));
			for (const [pid, retained] of remaining) {
				const current = currentByPid.get(pid);
				if (!current || !hasSameIdentity(current, retained) || isDeadProcessState(current.state)) remaining.delete(pid);
			}
			if (remaining.size > 0) await new Promise((resolve) => {
				setTimeout(resolve, 20);
			});
		}
		resumeRootOnUnwind = false;
		let resumed = false;
		return {
			root,
			resume: () => {
				if (resumed) return;
				resumed = true;
				resumeTransportRoot(child, root, false);
				release?.();
			}
		};
	} finally {
		if (resumeRootOnUnwind) {
			if (expected) {
				const releaseBudget = { deadline: performance.now() + MAX_PROCESS_CONTAINMENT_MS };
				for (const descendant of stoppedDescendants.values()) await signalSameProcess(descendant, "SIGCONT", releaseBudget);
				await signalSameProcess(root, "SIGCONT", releaseBudget, "root");
			} else {
				for (const descendant of stoppedDescendants.values()) signalProcess(descendant.pid, "SIGCONT");
				resumeTransportRoot(child, root, true);
			}
			release?.();
		}
	}
}
async function quiesceDescendants(root, initialDescendants, stopped, budget) {
	const provenByPid = new Map(initialDescendants.map((descendant) => [descendant.pid, descendant]));
	const stopFailures = /* @__PURE__ */ new Map();
	let scans = 0;
	while (scans < MAX_PROCESS_QUIESCE_PASSES) {
		if (!hasInspectionTime(budget)) return;
		if (process.platform === "linux") {
			const current = await inspectDuringContainment(budget, (deadline) => readCodexAppServerProcess(root.pid, deadline));
			if (!current || !isSameLiveRoot(current, root)) return;
			if (!isQuiescedState(current.state)) {
				if (!signalProcess(current.pid, "SIGSTOP")) return;
				await setTimeout$1(20);
				continue;
			}
		}
		scans += 1;
		const snapshot = await inspectDuringContainment(budget, (deadline) => readCodexAppServerProcessSnapshot(deadline, void 0, [root.pid, ...provenByPid.keys()]));
		if (!snapshot || !hasInspectionTime(budget)) return;
		const currentRoot = snapshot.find((row) => row.pid === root.pid);
		if (!currentRoot || !isSameLiveRoot(currentRoot, root)) return;
		if (!isSameLiveRoot(currentRoot, root, true)) {
			if (!await signalSameProcess(root, "SIGSTOP", budget, "root") || !hasInspectionTime(budget)) return;
			continue;
		}
		const snapshotByPid = new Map(snapshot.map((process) => [process.pid, process]));
		for (const proven of provenByPid.values()) {
			const current = snapshotByPid.get(proven.pid);
			if (!current) {
				provenByPid.delete(proven.pid);
				stopped.delete(identityKey(proven));
				continue;
			}
			if (!hasSameIdentity(proven, current)) return;
			provenByPid.set(current.pid, current);
			const key = identityKey(current);
			if (stopped.has(key)) stopped.set(key, current);
		}
		const descendants = collectDescendants(snapshot, [root.pid, ...provenByPid.keys()]);
		for (const descendant of descendants) {
			const proven = provenByPid.get(descendant.pid);
			if (proven && !hasSameIdentity(proven, descendant)) return;
			provenByPid.set(descendant.pid, descendant);
		}
		if (provenByPid.size > MAX_CONTAINED_PROCESSES) return;
		let allStopped = true;
		for (const descendant of provenByPid.values()) {
			if (!hasInspectionTime(budget)) return;
			if (isStoppedState(descendant.state)) continue;
			const stopQueued = await signalSameProcess(descendant, "SIGSTOP", budget);
			if (!hasInspectionTime(budget)) return;
			if (stopQueued) {
				stopFailures.delete(identityKey(descendant));
				stopped.set(identityKey(descendant), descendant);
			} else {
				const key = identityKey(descendant);
				const failures = (stopFailures.get(key) ?? 0) + 1;
				if (failures >= 2) return;
				stopFailures.set(key, failures);
			}
			if (!isUninterruptibleState(descendant.state) || !stopQueued) allStopped = false;
		}
		if (allStopped) return [...provenByPid.values()];
	}
}
function collectDescendants(snapshot, rootPids) {
	const childrenByParent = /* @__PURE__ */ new Map();
	for (const row of snapshot) {
		const children = childrenByParent.get(row.ppid) ?? [];
		children.push(row);
		childrenByParent.set(row.ppid, children);
	}
	const descendants = [];
	const pending = [...new Set(rootPids)];
	const seen = new Set(pending);
	for (const parentPid of pending) for (const child of childrenByParent.get(parentPid) ?? []) {
		if (seen.has(child.pid)) continue;
		seen.add(child.pid);
		descendants.push(child);
		pending.push(child.pid);
	}
	return descendants;
}
function isStoppedState(state) {
	return state.startsWith("T") || state.startsWith("t") || isDeadProcessState(state);
}
function isQuiescedState(state) {
	return isStoppedState(state) || isUninterruptibleState(state);
}
function isUninterruptibleState(state) {
	return state.startsWith("D") || state.startsWith("U");
}
function isSameLiveProcess(current, expected) {
	return current.pgid === expected.pgid && !isDeadProcessState(current.state) && hasSameIdentity(current, expected);
}
function isSameLiveRoot(current, expected, requireStopped = false) {
	return current.ppid === expected.ppid && (!requireStopped || isQuiescedState(current.state)) && isSameLiveProcess(current, expected);
}
function resumeTransportRoot(child, root, allowSynchronousPidFallback) {
	try {
		if (child.kill) {
			child.kill("SIGCONT");
			return;
		}
	} catch {
		if (!allowSynchronousPidFallback) return;
	}
	if (allowSynchronousPidFallback) signalProcess(root.pid, "SIGCONT");
}
async function signalSameProcess(expected, signal, budget, identity = "descendant") {
	const current = await inspectDuringContainment(budget, (deadline) => readCodexAppServerProcess(expected.pid, deadline));
	return Boolean(current && (identity === "root" ? isSameLiveRoot : isSameLiveProcess)(current, expected) && signalProcess(current.pid, signal));
}
function hasSameIdentity(left, right) {
	return identityKey(left) === identityKey(right);
}
function identityKey(row) {
	return `${row.pid}\0${row.startedAt}`;
}
function signalProcess(pid, signal) {
	try {
		process.kill(pid, signal);
		return true;
	} catch {
		return false;
	}
}
// extensions/codex/src/app-server/transport-process-registration.ts
const loadPluginStateStoreRuntime = createLazyRuntimeModule(() => import("openclaw/plugin-sdk/plugin-state-store-runtime"));
const PROCESS_REGISTRATION_INSPECTION_MS = 1e4;
const processIdentity = z.object({
	pid: z.number().int().positive().safe(),
	pgid: z.number().int().positive().safe(),
	startedAt: z.string().min(1).max(64)
});
const childIdentity = processIdentity.extend({ commandFingerprint: z.string().regex(/^[a-f0-9]{64}$/).optional() });
const registrationSchema = z.object({
	parent: processIdentity.extend({ broker: processIdentity.optional() }),
	child: childIdentity
}).strict();
const registrationCleanup = /* @__PURE__ */ new WeakMap();
const processReaper = resolveGlobalSingleton(Symbol.for("openclaw.codexAppServerProcessReaper"), () => new KeyedAsyncQueue());
async function waitForCodexAppServerProcessRegistrationCleanup(child) {
	await registrationCleanup.get(child);
}
function fingerprintProcessCommand(command) {
	return createHash("sha256").update(command).digest("hex");
}
async function openProcessRegistrationStore() {
	const env = {
		...process.env,
		OPENCLAW_STATE_DIR: resolveStateDir()
	};
	const { createPluginStateKeyedStore } = await loadPluginStateStoreRuntime();
	return createPluginStateKeyedStore("codex", {
		namespace: "app-server-processes",
		maxEntries: 512,
		overflowPolicy: "reject-new",
		env
	});
}
async function reapRegisteredCodexAppServerOrphans() {
	const store = await openProcessRegistrationStore();
	await processReaper.enqueue("orphans", () => sweepRegisteredCodexAppServerOrphans(store));
	return store;
}
async function sweepRegisteredCodexAppServerOrphans(store) {
	const entries = await store.entries();
	const deadline = performance.now() + PROCESS_REGISTRATION_INSPECTION_MS;
	for (const entry of entries) {
		if (performance.now() >= deadline) throw new Error("Codex orphan cleanup exceeded its startup budget. Retry to finish cleanup.");
		const registration = registrationSchema.parse(entry.value);
		const owners = registration.parent.broker ? [registration.parent, registration.parent.broker] : [registration.parent];
		const snapshot = await readCodexAppServerProcessSnapshot(deadline, [...owners.map(({ pid }) => pid), registration.child.pid]);
		if (owners.every((owner) => snapshot.some((row) => row.pid === owner.pid && row.startedAt === owner.startedAt && !isDeadProcessState(row.state)))) continue;
		const child = snapshot.find((row) => row.pid === registration.child.pid);
		if (registration.child.commandFingerprint !== void 0 && child?.startedAt === registration.child.startedAt && !isDeadProcessState(child.state)) {
			let command;
			try {
				command = await readCodexAppServerProcessCommand(child, deadline);
			} catch (error) {
				const current = (await readCodexAppServerProcessSnapshot(deadline, [registration.child.pid])).find((row) => row.pid === registration.child.pid);
				if (current?.startedAt === registration.child.startedAt && !isDeadProcessState(current.state)) throw error;
			}
			if (command !== void 0 && fingerprintProcessCommand(command) !== registration.child.commandFingerprint) {
				await store.delete(entry.key);
				continue;
			}
		}
		if (!await terminateCodexAppServerOrphan(registration.child)) throw new Error(`Cannot reap registered Codex process ${registration.child.pid}. Stop it before retrying.`);
		await store.delete(entry.key);
	}
}
function createCodexAppServerProcessReaperService() {
	let pendingSweep;
	return {
		id: "codex-app-server-process-reaper",
		start(ctx) {
			if (process.platform === "win32") return;
			pendingSweep = (async () => {
				try {
					await reapRegisteredCodexAppServerOrphans();
				} catch (error) {
					ctx.logger.warn(`Codex app-server orphan cleanup failed: ${String(error)}`);
				}
			})();
		},
		async stop() {
			await pendingSweep;
		}
	};
}
async function prepareCodexAppServerProcessRegistration() {
	const store = process.platform === "win32" ? void 0 : await reapRegisteredCodexAppServerOrphans();
	return async (child) => {
		await once(child, "spawn");
		if (!store) return;
		if (!child.pid) throw new ProcessInspectionError("unavailable");
		const deadline = performance.now() + PROCESS_REGISTRATION_INSPECTION_MS;
		const generation = child.brokerGeneration;
		const snapshot = await readCodexAppServerProcessSnapshot(deadline, generation ? [child.pid, generation.pid] : [child.pid]);
		const parent = snapshot.find((row) => row.pid === process.pid);
		const spawned = snapshot.find((row) => row.pid === child.pid);
		const broker = spawned && generation && findCodexStdioBrokerParent(snapshot, spawned, generation);
		if (!parent || !spawned || spawned.ppid !== process.pid && !broker) throw new Error("Cannot register the Codex child process: its direct-parent identity is unavailable. Retry.");
		const command = await readCodexAppServerProcessCommand(spawned, deadline, "startup");
		if (child.closed || child.exitCode !== null || child.signalCode !== null) throw new Error("Cannot register the Codex child process command: the child exited during inspection. Retry.");
		const key = randomUUID();
		const value = {
			parent: {
				...processIdentity.parse(parent),
				...broker ? { broker: processIdentity.parse(broker) } : {}
			},
			child: childIdentity.parse({
				...spawned,
				commandFingerprint: fingerprintProcessCommand(command)
			})
		};
		const { cleanup, settleRegistration } = runInDetachedAsyncContext(() => {
			const { promise: registrationSettled, resolve: settle } = createDeferred$1();
			return {
				cleanup: (async () => {
					const exited = await new Promise((resolve) => {
						const onExit = () => {
							child.off("close", onClose);
							resolve(true);
						};
						const onClose = () => {
							child.off("exit", onExit);
							resolve(false);
						};
						child.once("exit", onExit);
						if (generation) child.once("close", onClose);
					});
					await registrationSettled;
					if (exited) try {
						await store.delete(key);
					} catch {}
				})(),
				settleRegistration: settle
			};
		});
		registrationCleanup.set(child, cleanup);
		try {
			await store.register(key, value);
		} finally {
			settleRegistration();
		}
		if (child.closed || child.exitCode !== null || child.signalCode !== null) {
			await cleanup;
			throw new Error("Cannot register the Codex child process: the child exited during registration. Retry.");
		}
	};
}
// extensions/codex/src/app-server/managed-launcher-failure.ts
function observeManagedCodexLauncherFailure(child, nativeCommand) {
	let prefix = "";
	let launchCode;
	let execveAbortCode;
	const complete = () => {
		child.stderr.off("data", onData);
		child.off("exit", onExit);
		child.off("close", complete);
		prefix = "";
	};
	const startupFailure = { complete };
	const onData = (chunk) => {
		if (launchCode || prefix.length >= 16384) return;
		prefix = (prefix + stripVTControlCharacters(chunk.toString())).slice(0, 16384);
		execveAbortCode = /^process\.execve failed with error code (ENOENT|EACCES|EBADARCH|Unknown system error -86)\r?$/mu.exec(prefix)?.[1];
		if (/\bError: spawn\b/u.test(prefix) && /syscall: ['"]spawn(?: [^'"\r\n]*)?['"]/u.test(prefix)) launchCode = /\bcode: ['"](ENOENT|EACCES|EBADARCH|Unknown system error -86)['"]/u.exec(prefix)?.[1];
		else if (/syscall: ['"]execve['"]/u.test(prefix) && /^\s+path: (['"])([^\r\n]*)\1,?\r?$/mu.exec(prefix)?.[2] === nativeCommand) launchCode = /\bcode: ['"](ENOENT|EACCES|EBADARCH|Unknown system error -86)['"]/u.exec(prefix)?.[1];
		else if (/Error: Missing optional dependency @openai\/codex-[\w-]+\. Reinstall Codex:/u.test(prefix)) launchCode = "ENOENT";
		else {
			const bunError = /^(ENOENT|EACCES|EBADARCH|Unknown system error -86): [^\r\n]*, (?:posix_spawn|spawn) (['"])([^\r\n]*)\2\r?$/mu.exec(prefix);
			const syscall = /^\s+syscall: (['"])([^\r\n]*)\1,\r?$/mu.exec(prefix)?.[2];
			if (bunError?.[3] === nativeCommand && syscall === `spawn ${nativeCommand}`) launchCode = bunError[1];
		}
		if (child.exitCode !== null || child.signalCode !== null) onExit(child.exitCode, child.signalCode);
	};
	const onExit = (code, signal) => {
		const failureCode = code === null && signal === "SIGABRT" ? execveAbortCode : code === 1 ? launchCode : void 0;
		if ((code === 1 || code === null && signal === "SIGABRT") && !failureCode) return;
		startupFailure.complete();
		if (!failureCode) return;
		const described = recordCodexAppServerSpawnFailure(Object.assign(/* @__PURE__ */ new Error(`spawn ${failureCode}`), {
			code: failureCode,
			syscall: "spawn"
		}), nativeCommand, nativeCommand);
		if (described instanceof Error) startupFailure.error = described;
	};
	child.stderr.on("data", onData);
	child.once("exit", onExit);
	child.once("close", complete);
	Object.assign(child, { startupFailure });
}
// extensions/codex/src/app-server/stdio-worker.ts
function spawnCodexStdio(command, args, options, assertCurrent) {
	const url = resolveRuntimeWorkerUrl(codexStdioWorkerEntrypoint);
	const worker = runInDetachedAsyncContext(() => createCpuTrackedWorker(url, {
		execArgv: [],
		stdin: true,
		stdout: true,
		stderr: true
	}));
	return observeStdioWorker(worker, AsyncLocalStorage.bind(async () => {
		await assertCurrent?.();
		worker.postMessage({
			type: "launch",
			command,
			args,
			options
		}, []);
	}));
}
function observeStdioWorker(worker, startLaunch) {
	let launch = startLaunch;
	const streams = {
		stdin: worker.stdin,
		stdout: worker.stdout,
		stderr: worker.stderr,
		pid: void 0,
		exitCode: null,
		signalCode: null,
		kill(signal = "SIGTERM") {
			worker.postMessage({
				type: "kill",
				signal
			}, []);
			return true;
		},
		unref() {
			worker.unref();
		}
	};
	const child = Object.assign(new EventEmitter(), streams);
	let failureReported = false;
	const fail = (error, notStarted = false) => {
		failureReported = true;
		if (notStarted) child.exitCode = -1;
		child.emit("error", toErrorObject(error, "Codex stdio worker failed"));
	};
	worker.on("error", (error) => {
		launch = void 0;
		fail(error);
	});
	worker.on("message", (message) => {
		switch (message.type) {
			case "ready": {
				const start = launch;
				launch = void 0;
				start?.().catch((error) => {
					worker.postMessage({ type: "close" }, []);
					fail(error, true);
				});
				break;
			}
			case "spawn":
				child.pid = message.pid;
				child.emit("spawn");
				break;
			case "exit":
				child.exitCode = message.code;
				child.signalCode = message.signal;
				child.emit("exit", message.code, message.signal);
				process.nextTick(() => {
					child.stdout.resume();
					child.stderr.resume();
				});
				break;
			case "error": fail(Object.assign(new Error(message.error.message), message.error), child.pid === void 0);
		}
	});
	worker.once("exit", () => {
		launch = void 0;
		if (!failureReported && child.exitCode === null && child.signalCode === null) fail(/* @__PURE__ */ new Error("Codex stdio worker exited before observing process exit"));
		child.stdout.resume();
		child.stderr.resume();
		child.emit("close", child.exitCode, child.signalCode);
	});
	return child;
}
// extensions/codex/src/app-server/transport.ts
const CODEX_APP_SERVER_TRANSPORT_CLOSES = /* @__PURE__ */ new WeakMap();
function hasCodexAppServerNaturalExit(child) {
	return CODEX_APP_SERVER_TRANSPORT_CLOSES.get(child)?.naturalExit === true;
}
function closeCodexAppServerTransport(child, options = {}) {
	beginCodexAppServerTransportClose(child, options).closing;
}
function beginCodexAppServerTransportClose(child, options) {
	const current = CODEX_APP_SERVER_TRANSPORT_CLOSES.get(child);
	if (current) return current;
	let forced = false;
	const exitWaitReady = createDeferred$1();
	let drain;
	const drainStdio = () => drain ??= ownStdioDrain(child, exitWaitReady.promise, options.exitTimeoutMs ?? 2e3);
	if (options.drainStdio) drainStdio();
	const forceKillDelayMs = options.forceKillDelayMs ?? 1e3;
	const releaseUndrainedPipes = () => {
		if (!drain) {
			child.stdout.destroy?.();
			child.stderr.destroy?.();
		}
	};
	const forceKill = () => {
		forced = true;
		signalCodexAppServerTransport(child, "SIGKILL");
	};
	const closing = (async () => {
		if (hasCodexAppServerTransportExited(child)) return "natural";
		if (options.gracefulExit) {
			child.stdin.end?.();
			child.stdout.resume();
			if (await waitForCodexAppServerTransportExit(child, forceKillDelayMs)) return "graceful";
		}
		if (process.platform === "win32" || !child.pid || !child.kill) {
			finishCodexAppServerTransportClose(child, forceKillDelayMs, forceKill, releaseUndrainedPipes);
			return "uncertain";
		}
		const contained = await terminateCodexAppServerDescendants(child, { startRecovery: () => {
			exitWaitReady.resolve();
			const retryMs = options.drainStdio && !options.gracefulExit ? forceKillDelayMs / 3 : forceKillDelayMs;
			return performance.now() + retryMs;
		} }).catch(() => void 0);
		if (contained === "exited") return options.gracefulExit ? "graceful" : "natural";
		try {
			finishCodexAppServerTransportClose(child, options.gracefulExit ? 0 : forceKillDelayMs, forceKill, releaseUndrainedPipes, contained?.resume);
		} catch {
			forceKill();
		}
		return contained ? "contained" : "uncertain";
	})();
	const closure = {
		closing,
		naturalExit: false,
		wasForced: () => forced,
		exitWaitReady: exitWaitReady.promise,
		drainStdio
	};
	closing.then(() => exitWaitReady.resolve(), exitWaitReady.reject);
	CODEX_APP_SERVER_TRANSPORT_CLOSES.set(child, closure);
	return closure;
}
function finishCodexAppServerTransportClose(child, forceKillDelayMs, killTransport, releaseUndrainedPipes, resumeRoot) {
	const forceKill = setTimeout(() => {
		if (hasCodexAppServerTransportExited(child)) return;
		killTransport();
	}, Math.max(1, forceKillDelayMs));
	forceKill.unref?.();
	child.once("exit", () => {
		clearTimeout(forceKill);
		releaseUndrainedPipes();
	});
	try {
		child.stdin.end?.();
		child.stdin.destroy?.();
	} finally {
		resumeRoot?.();
	}
	child.unref?.();
	child.stdout.unref?.();
	child.stderr.unref?.();
	child.stdin.unref?.();
}
async function closeCodexAppServerTransportAndWait(child, options = {}) {
	const ownsDiagnosticClose = options.drainStdio && !options.gracefulExit && !CODEX_APP_SERVER_TRANSPORT_CLOSES.has(child);
	const closure = beginCodexAppServerTransportClose(child, options);
	const drain = options.drainStdio ? closure.drainStdio() : void 0;
	drain?.retain();
	let settled;
	try {
		await (ownsDiagnosticClose ? closure.closing : closure.exitWaitReady);
		settled = await waitForCodexAppServerTransportExit(child, options.exitTimeoutMs ?? 2e3, closure.closing.then(() => drain?.drained ?? true, () => false));
	} finally {
		drain?.release();
	}
	const exited = settled || !options.drainStdio && hasCodexAppServerTransportExited(child);
	if (exited) await Promise.all([waitForCodexAppServerProcessRegistrationCleanup(child), child.waitForCleanup?.()]);
	const containment = settled ? await closure.closing : void 0;
	closure.naturalExit = containment === "natural" && settled && (child.exitCode != null || child.signalCode != null);
	if (!settled) return {
		exited,
		cleanup: "uncertain"
	};
	if (containment === "contained") return {
		exited: true,
		cleanup: !closure.wasForced() && child.signalCode == null ? "closed" : "terminated"
	};
	return {
		exited: true,
		cleanup: (containment === "graceful" || containment === "natural" && options.gracefulExit) && child.exitCode === 0 && child.signalCode == null ? "closed" : "uncertain"
	};
}
function ownStdioDrain(child, ready, timeoutMs) {
	const drained = Promise.all([child.stdout, child.stderr].map((stream) => finished(stream, { cleanup: true }))).then(() => true, () => false);
	let readers = 1;
	const release = () => {
		if (--readers === 0) {
			child.stdout.destroy?.();
			child.stderr.destroy?.();
		}
	};
	ready.then(() => waitForCodexAppServerTransportExit(child, timeoutMs, drained), () => false).then(release, release);
	return {
		drained,
		retain: () => {
			readers++;
		},
		release
	};
}
function hasCodexAppServerTransportExited(child) {
	return child.closed === true || child.exitCode != null || child.signalCode != null;
}
async function waitForCodexAppServerTransportExit(child, timeoutMs, drained) {
	return await new Promise((resolve) => {
		let settled = false;
		const finish = (exited) => {
			if (settled) return;
			settled = true;
			clearTimeout(timeout);
			child.off?.("exit", onExit);
			if (child.brokerGeneration) child.off?.("close", onExit);
			resolve(exited);
		};
		const onExit = () => {
			if (drained) drained.then(finish);
			else finish(true);
		};
		const timeout = setTimeout(() => finish(false), Math.max(1, timeoutMs));
		child.once("exit", onExit);
		if (child.brokerGeneration) child.once("close", onExit);
		if (hasCodexAppServerTransportExited(child)) onExit();
	});
}
function signalCodexAppServerTransport(child, signal) {
	if (child.pid && process.platform !== "win32") try {
		process.kill(-child.pid, signal);
		return;
	} catch {}
	child.kill?.(signal);
}
// extensions/codex/src/app-server/transport-stdio.ts
const UNSAFE_ENVIRONMENT_KEYS = /* @__PURE__ */ new Set([
	"__proto__",
	"constructor",
	"prototype"
]);
const RUNTIME_INJECTION_ENVIRONMENT_KEYS = /* @__PURE__ */ new Set([
	"NODE_PATH",
	"LD_AUDIT",
	"LD_LIBRARY_PATH",
	"LD_PRELOAD"
]);
let reportedMissingBroker = false;
function resolveCodexAppServerSpawnInvocation(options, env) {
	if (options.commandSource === "managed") throw new Error("Managed Codex app-server start options must be resolved before spawn.");
	const program = resolveWindowsSpawnProgram({
		command: options.command,
		platform: process.platform,
		env,
		execPath: process.execPath,
		packageName: "@openai/codex"
	});
	const args = normalizeCodexAppServerArgs(options.args);
	const resolved = materializeWindowsSpawnProgram(program, args);
	if (options.commandSource === "resolved-managed" && resolved.resolution === "direct" && [
		".cjs",
		".js",
		".mjs"
	].includes(path.extname(resolved.command).toLowerCase())) return {
		...resolved,
		command: resolveLaunchableNodePath(),
		argv: [resolved.command, ...resolved.argv],
		resolution: "node-entrypoint"
	};
	return resolved;
}
function resolveCodexAppServerSpawnEnv(options, baseEnv = process.env, platform = process.platform) {
	const env = Object.create(null);
	for (const source of [baseEnv, options.env ?? {}]) for (const [key, value] of Object.entries(source)) if (!UNSAFE_ENVIRONMENT_KEYS.has(key)) env[key] = value;
	const normalizeKey = (key) => platform === "win32" ? key.toLowerCase() : key;
	const keysToClear = new Set((options.clearEnv ?? []).map((key) => normalizeKey(key.trim())).filter(Boolean));
	for (const key of Object.keys(env)) {
		const upperKey = key.toUpperCase();
		const runtimeInjection = RUNTIME_INJECTION_ENVIRONMENT_KEYS.has(upperKey) || upperKey.startsWith("DYLD_");
		if (keysToClear.has(normalizeKey(key)) || runtimeInjection) delete env[key];
	}
	if (options.managedGitConfigParameters !== void 0) env.GIT_CONFIG_PARAMETERS = options.managedGitConfigParameters;
	return env;
}
function withCodexAppServerGitConfig(options, parameters) {
	const env = resolveCodexAppServerSpawnEnv(options);
	const key = process.platform === "win32" ? Object.keys(env).toSorted().find((name) => name.toUpperCase() === "GIT_CONFIG_PARAMETERS") : "GIT_CONFIG_PARAMETERS";
	const inherited = key === void 0 ? void 0 : env[key];
	return {
		...options,
		managedGitConfigParameters: appendCodexGitConfigParameters(inherited, parameters)
	};
}
async function createStdioTransport(options, baseEnv = process.env, assertCurrent, onSpawn) {
	const isHostedGateway = baseEnv.OPENCLAW_GATEWAY_HOST_LIFELINE?.trim() === "stdin";
	const env = resolveCodexAppServerSpawnEnv(options, baseEnv);
	const invocation = resolveCodexAppServerSpawnInvocation(options, env);
	const nativeCommand = options.commandSource === "resolved-managed" ? resolveManagedCodexNativeCommand(options.command, { pathExists: () => true }) : void 0;
	const launchKey = JSON.stringify([
		invocation.command,
		options.cwd ?? process.cwd(),
		nativeCommand ?? null,
		path.isAbsolute(invocation.command) ? null : env.PATH ?? env.Path
	]);
	const previousFailure = getCodexAppServerSpawnFailure(launchKey) ?? (nativeCommand ? getCodexAppServerSpawnFailure(nativeCommand) : void 0);
	if (previousFailure) throw previousFailure;
	const register = await prepareCodexAppServerProcessRegistration();
	await assertCurrent?.();
	const reason = options.launchReason ?? "direct";
	embeddedAgentLog.debug("Codex app-server spawn", {
		reason,
		command: invocation.command,
		launcher: options.command,
		...options.cwd ? { cwd: options.cwd } : {},
		...nativeCommand ? { nativeCommand } : {},
		platform: process.platform,
		arch: process.arch
	});
	let child;
	try {
		const spawnOptions = {
			...options.cwd !== void 0 ? { cwd: options.cwd } : {},
			env
		};
		const brokerEligible = process.platform === "linux" && !isHostedGateway;
		const brokerChild = brokerEligible ? await trySpawnDetachedBrokerStdio(invocation.command, invocation.argv, spawnOptions, assertCurrent) : void 0;
		if (brokerEligible && !brokerChild && !reportedMissingBroker) {
			reportedMissingBroker = true;
			embeddedAgentLog.warn("Codex app-server spawn broker unavailable; using the stdio worker.");
		}
		child = brokerChild ?? spawnCodexStdio(invocation.command, invocation.argv, {
			...spawnOptions,
			detached: process.platform !== "win32" && !isHostedGateway,
			shell: invocation.shell,
			windowsHide: invocation.windowsHide
		}, assertCurrent);
	} catch (error) {
		throw recordCodexAppServerSpawnFailure(error, invocation.command, launchKey);
	}
	try {
		const admission = options.boundedTurnAdmission;
		if (admission) child.once("spawn", () => {
			embeddedAgentLog.info(`Codex bounded app-server started purpose=${reason} admission=${admission}`);
		});
		if (nativeCommand && invocation.resolution === "node-entrypoint") observeManagedCodexLauncherFailure(child, nativeCommand);
		onSpawn?.(child);
		await register(child);
		await assertCurrent?.();
		return child;
	} catch (error) {
		await closeCodexAppServerTransportAndWait(child, { drainStdio: true });
		await assertCurrent?.();
		throw child.startupFailure?.error ?? recordCodexAppServerSpawnFailure(error, invocation.command, launchKey);
	}
}
export { closeCodexAppServerTransport as a, createCodexAppServerProcessReaperService as c, withCodexAppServerGitConfig as i, resolveCodexAppServerSpawnEnv as n, closeCodexAppServerTransportAndWait as o, resolveCodexAppServerSpawnInvocation as r, hasCodexAppServerNaturalExit as s, createStdioTransport as t };
