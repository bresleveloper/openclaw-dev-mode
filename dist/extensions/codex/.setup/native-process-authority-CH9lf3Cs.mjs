import "./attempt-client-cleanup-Cp2L168t.mjs";
import { J as isCodexAppServerLiveThreadBackgroundOnly, Q as protectCodexAppServerLiveThread, h as retainSharedCodexAppServerClientIfCurrent } from "./shared-client-CNHnt82H.mjs";
import { _ as readCodexNotificationThreadId, v as readCodexNotificationTurnId } from "./protocol-validators-B9OKHiIf.mjs";
import { r as isJsonObject } from "./protocol-CfYg6oj5.mjs";
import { randomUUID } from "node:crypto";
// extensions/codex/src/app-server/native-process-authority.ts
const clients = /* @__PURE__ */ new WeakMap();
function cancelRetainedCodexNativeThreadCommands(client, threadId, acceptsRequest, assertCurrent) {
	return clients.get(client)?.cancelRetainedThreadCommands(threadId, acceptsRequest, assertCurrent) ?? Promise.resolve({
		killed: 0,
		errors: []
	});
}
function isCodexThreadHeldByRetainedCommands(client, threadId) {
	return isCodexAppServerLiveThreadBackgroundOnly(client, threadId) && (clients.get(client)?.hasRetainedThreadCommands(threadId) ?? false);
}
function getCodexNativeProcessClient(client) {
	let owner = clients.get(client);
	if (!owner) {
		owner = new CodexNativeProcessClient(client);
		clients.set(client, owner);
	}
	return owner;
}
async function readCodexRetainedBackgroundCommands(params) {
	params.assertCurrent();
	const retain = !params.authority?.requiresProcessAdmission ? params.authority?.prepareBackgroundCommands(params.client, params, params.commands) : void 0;
	const { data } = await params.client.request("thread/backgroundTerminals/list", { threadId: params.threadId }, {
		signal: params.signal,
		timeoutMs: params.timeoutMs
	}).catch((error) => {
		retain?.(/* @__PURE__ */ new Map());
		throw error;
	});
	params.signal.throwIfAborted();
	params.assertCurrent();
	return () => {
		params.signal.throwIfAborted();
		params.assertCurrent();
		const retained = /* @__PURE__ */ new Map();
		for (const { itemId, processId } of data) if (params.commands.has(itemId) && (params.commands.get(itemId) === null || params.commands.get(itemId) === processId) && (!params.authority?.requiresProcessAdmission || params.authority.ownsCurrentCommand(params.client, {
			threadId: params.threadId,
			turnId: params.turnId,
			itemId
		}))) retained.set(itemId, processId);
		return retain?.(retained) ?? retained;
	};
}
var CodexNativeProcessClient = class {
	constructor(client) {
		this.client = client;
		this.id = randomUUID();
		this.authPath = `/openclaw-${randomUUID()}`;
		this.threads = /* @__PURE__ */ new Map();
		this.closed = false;
		client.addNotificationHandler((notification) => {
			if (!isJsonObject(notification.params)) return;
			const threadId = readCodexNotificationThreadId(notification.params);
			const turnId = readCodexNotificationTurnId(notification.params);
			const commands = threadId ? this.threads.get(threadId) : void 0;
			if (!commands) return;
			if (notification.method === "thread/closed" || notification.method === "thread/archived" || notification.method === "thread/deleted") {
				for (const command of commands.values()) {
					command.background = void 0;
					this.closeAdmission(command);
				}
				return;
			}
			if (!turnId) return;
			if (notification.method === "turn/completed") {
				for (const command of commands.values()) if (command.turnId === turnId) this.closeAdmission(command);
			} else if (notification.method === "item/completed") {
				const item = notification.params.item;
				const command = isJsonObject(item) && typeof item.id === "string" ? commands.get(item.id) : void 0;
				if (command?.turnId === turnId && isJsonObject(item) && item.type === "commandExecution" && (!command.background?.processId || typeof item.processId !== "string" || item.processId === command.background.processId)) {
					command.background = void 0;
					this.closeAdmission(command);
				}
			}
		});
		client.addCloseHandler(() => {
			this.closed = true;
			const owners = /* @__PURE__ */ new Set();
			for (const commands of this.threads.values()) for (const command of commands.values()) owners.add(command.owner);
			for (const owner of owners) owner.cancelClient(this);
		});
	}
	admit(owner, receipt, parentTurn, assertActive) {
		if (this.closed) throw new Error("Codex process source client is closed");
		let commands = this.threads.get(receipt.threadId);
		const existing = commands?.get(receipt.itemId);
		if (existing) {
			if (existing.owner === owner && existing.turnId === receipt.turnId && existing.accepting) return existing;
			throw new Error("Codex reused an unsettled native command identity");
		}
		if (!commands) {
			commands = /* @__PURE__ */ new Map();
			this.threads.set(receipt.threadId, commands);
		}
		const command = {
			...receipt,
			owner,
			client: this,
			parentTurn,
			accepting: true,
			processes: /* @__PURE__ */ new Set(),
			assertActive,
			releaseClient: retainSharedCodexAppServerClientIfCurrent(this.client),
			releaseThread: protectCodexAppServerLiveThread(this.client, receipt.threadId)
		};
		commands.set(receipt.itemId, command);
		owner.commands.add(command);
		return command;
	}
	claim(metadata, terminate) {
		if (this.closed || !isJsonObject(metadata) || typeof metadata.threadId !== "string" || typeof metadata.toolCallId !== "string") throw new Error("Codex process start requires its admitted native command");
		const command = this.threads.get(metadata.threadId)?.get(metadata.toolCallId);
		if (!command) throw new Error("Codex process start has no admitted native command");
		const assertAdmission = () => {
			command.owner.assertCurrent();
			command.assertActive();
			if (this.closed || !command.accepting || this.threads.get(command.threadId)?.get(command.itemId) !== command) throw new Error("Codex native command admission has ended");
		};
		assertAdmission();
		const process = { terminate };
		command.processes.add(process);
		return {
			assertAdmission,
			assertCurrent: () => {
				command.owner.assertCurrent();
				if (this.closed || !command.processes.has(process)) throw new Error("Codex native process authority has ended");
			},
			settle: () => {
				if (!command.processes.delete(process)) return;
				this.forgetSettled(command);
			},
			fail: (error) => command.owner.reportSettlementFailure(error)
		};
	}
	closeAdmission(command) {
		command.accepting = false;
		this.forgetSettled(command);
	}
	cancelTurn(threadId, turnId) {
		return terminateCommands([...this.threads.get(threadId)?.values() ?? []].filter((command) => command.turnId === turnId));
	}
	hasRetainedThreadCommands(threadId) {
		return [...this.threads.get(threadId)?.values() ?? []].some((command) => !command.accepting && (command.processes.size > 0 || command.background?.confirmed === true));
	}
	async cancelRetainedThreadCommands(threadId, acceptsRequest, assertCurrent) {
		const retained = [...this.threads.get(threadId)?.values() ?? []].filter((command) => !command.accepting && acceptsRequest(command.owner.requestCustody));
		let killed = 0;
		const errors = [];
		for (const command of retained) try {
			assertCurrent();
			if (command.background) {
				const processId = command.background.processId;
				if (!processId) throw new Error(`Codex native command ${command.itemId} has no termination handle`);
				if (!(await this.client.request("thread/backgroundTerminals/terminate", {
					threadId,
					processId
				}, {
					timeoutMs: 5e3,
					assertCurrent
				})).terminated) throw new Error(`Codex native command ${command.itemId} termination was not confirmed`);
			}
			assertCurrent();
			await terminateCommands([command]);
			killed += 1;
		} catch (error) {
			errors.push(error);
		}
		return {
			killed,
			errors
		};
	}
	forgetSettled(command) {
		if (command.accepting || command.background || command.processes.size > 0) return;
		const commands = this.threads.get(command.threadId);
		if (commands?.get(command.itemId) === command) {
			commands.delete(command.itemId);
			if (commands.size === 0) this.threads.delete(command.threadId);
		}
		command.owner.commands.delete(command);
		command.releaseThread();
		command.releaseClient?.();
		command.owner.releaseIfSettled();
	}
};
var CodexNativeProcessAuthority = class {
	constructor(host, onCleanupFailure, requiresProcessAdmission = true) {
		this.onCleanupFailure = onCleanupFailure;
		this.requiresProcessAdmission = requiresProcessAdmission;
		this.commands = /* @__PURE__ */ new Set();
		this.holds = 1;
		this.cancelled = false;
		this.released = false;
		this.onAbort = () => {
			if (!this.cancelled) this.cancel().catch(this.onCleanupFailure);
		};
		this.requestCustody = host.captureRequestCustody?.();
		this.source = host.retainSourceAuthority?.();
		this.source?.signal?.addEventListener("abort", this.onAbort, { once: true });
		if (this.source?.signal?.aborted) this.onAbort();
	}
	assertCurrent() {
		if (this.cancelled || this.released) throw new Error("Codex native process source has ended");
		try {
			this.source?.assertCurrent();
		} catch (error) {
			this.onAbort();
			throw error;
		}
	}
	static assertCleanup(authority, host) {
		if (authority?.source) authority.assertCurrent();
		else host.assertActive();
	}
	hasCurrentProcesses(client, threadId) {
		this.assertCurrent();
		return [...this.commands].some((command) => command.client === clients.get(client) && command.threadId === threadId && (command.processes.size > 0 || command.background?.confirmed === true));
	}
	ownsCurrentCommand(client, receipt) {
		this.assertCurrent();
		return [...this.commands].some((command) => command.client === clients.get(client) && command.threadId === receipt.threadId && command.turnId === receipt.turnId && command.itemId === receipt.itemId && command.processes.size > 0);
	}
	bindTurn(client, threadId, turnId) {
		this.parentTurn = {
			client,
			threadId,
			turnId
		};
	}
	admit(client, receipt, assertAdmissionCurrent, childParentThreadId) {
		this.assertCurrent();
		if (this.holds === 0) throw new Error("Codex native process admission is closed");
		const parent = this.parentTurn;
		if (parent?.client !== client || (childParentThreadId ? childParentThreadId !== parent.threadId : receipt.threadId !== parent.threadId || receipt.turnId !== parent.turnId)) throw new Error("Codex native command does not belong to its admitted turn");
		assertAdmissionCurrent();
		return getCodexNativeProcessClient(client).admit(this, receipt, parent, assertAdmissionCurrent);
	}
	prepareBackgroundCommands(client, turn, pending) {
		const entries = /* @__PURE__ */ new Map();
		for (const [itemId, processId] of pending) {
			const command = this.admit(client, {
				threadId: turn.threadId,
				turnId: turn.turnId,
				itemId
			}, () => this.assertCurrent());
			command.accepting = false;
			command.background = {
				processId,
				confirmed: false
			};
			entries.set(itemId, command);
		}
		return (retained) => {
			for (const [itemId, command] of entries) {
				const processId = retained.get(itemId);
				if (!this.commands.has(command)) retained.delete(itemId);
				else if (processId) command.background = {
					processId,
					confirmed: true
				};
				else {
					command.background = void 0;
					command.client.closeAdmission(command);
				}
			}
			return retained;
		};
	}
	retainAdmission() {
		this.assertCurrent();
		this.holds += 1;
		let held = true;
		return () => {
			if (held) {
				held = false;
				this.release();
			}
		};
	}
	release() {
		if (this.holds === 0) return;
		this.holds -= 1;
		if (this.holds === 0) for (const command of this.commands) {
			if (!command.background?.confirmed) command.background = void 0;
			command.client.closeAdmission(command);
		}
		this.releaseIfSettled();
	}
	releaseIfSettled() {
		if (this.released || this.holds > 0 || this.commands.size > 0) return;
		this.released = true;
		this.source?.signal?.removeEventListener("abort", this.onAbort);
		this.source?.release();
	}
	cancelTurn(client, threadId, turnId) {
		const owner = getCodexNativeProcessClient(client);
		return terminateCommands([...this.commands].filter((command) => command.client === owner && command.parentTurn.threadId === threadId && command.parentTurn.turnId === turnId));
	}
	cancelClient(client) {
		terminateCommands([...this.commands].filter((command) => command.client === client)).catch(this.onCleanupFailure);
	}
	reportSettlementFailure(error) {
		this.onCleanupFailure(new AggregateError([error], "Codex native process cleanup failed; background work remains unsettled"));
	}
	cancel() {
		this.cancelled = true;
		return this.cancellation ??= terminateCommands([...this.commands]);
	}
};
async function terminateCommands(commands) {
	const processes = commands.flatMap((command) => {
		command.background = void 0;
		command.client.closeAdmission(command);
		return [...command.processes];
	});
	const failures = (await Promise.allSettled(processes.map((process) => process.terminate()))).flatMap((result) => result.status === "rejected" ? [result.reason] : []);
	if (failures.length > 0) throw new AggregateError(failures, "Codex native process cleanup failed; background work remains unsettled");
}
export { readCodexRetainedBackgroundCommands as a, isCodexThreadHeldByRetainedCommands as i, cancelRetainedCodexNativeThreadCommands as n, getCodexNativeProcessClient as r, CodexNativeProcessAuthority as t };
