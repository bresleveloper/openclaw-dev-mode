import { t as runtime_doctor_migrations_exports } from "./runtime-doctor-migrations-Cxf3v5Im.mjs";
import { d as splitCommandParts, l as renderAgentCommand, t as resolveAcpxPluginConfig } from "./config-CKhtmz2L.mjs";
import { asFiniteNumber, asOptionalObjectRecord, normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
import path from "node:path";
import fs from "node:fs/promises";
import { isDeepStrictEqual } from "node:util";
import { createHash } from "node:crypto";
import { movePathWithCopyFallback } from "openclaw/plugin-sdk/security-runtime";
// extensions/acpx/src/state.ts
const ACPX_PROCESS_LEASE_NAMESPACE = "process-leases";
const ACPX_PROCESS_LEASE_MAX_ENTRIES = 4096;
const ACPX_GATEWAY_INSTANCE_NAMESPACE = "gateway-instance";
const ACPX_GATEWAY_INSTANCE_KEY = "current";
function normalizeAcpxGatewayInstanceRecord(value) {
	const record = asOptionalObjectRecord(value);
	const instanceId = normalizeOptionalString(record?.instanceId);
	if (!instanceId) return;
	return {
		instanceId,
		createdAt: Math.trunc(asFiniteNumber(record?.createdAt) ?? 0)
	};
}
// extensions/acpx/src/process-lease.ts
const OPENCLAW_ACPX_LEASE_ID_ARG = "--openclaw-acpx-lease-id";
const OPENCLAW_GATEWAY_INSTANCE_ID_ARG = "--openclaw-gateway-instance-id";
const ACPX_PROBE_LEASE_SESSION_KEY = "openclaw:acpx:probe";
function readAcpxProcessLeaseIdentity(command) {
	const parts = typeof command === "string" ? Array.from(command.matchAll(/(?:^|\s)(--openclaw-(?:acpx-lease-id|gateway-instance-id))\s+(?:"([^"]*)"|'([^']*)'|(\S+))(?=\s|$)/g)).flatMap((match) => [match[1], match[2] ?? match[3] ?? match[4]]) : command ?? [];
	const leaseIndex = parts.lastIndexOf(OPENCLAW_ACPX_LEASE_ID_ARG);
	const gatewayIndex = parts.lastIndexOf(OPENCLAW_GATEWAY_INSTANCE_ID_ARG);
	const leaseId = leaseIndex >= 0 ? parts[leaseIndex + 1]?.trim() : "";
	const gatewayInstanceId = gatewayIndex >= 0 ? parts[gatewayIndex + 1]?.trim() : "";
	if (!leaseId || !gatewayInstanceId) return;
	return {
		leaseId,
		gatewayInstanceId
	};
}
function normalizeAcpxProcessLease(value) {
	const record = asOptionalObjectRecord(value);
	if (!record || typeof record.leaseId !== "string" || typeof record.gatewayInstanceId !== "string" || typeof record.sessionKey !== "string" || typeof record.wrapperRoot !== "string" || typeof record.wrapperPath !== "string" || typeof record.rootPid !== "number" || typeof record.commandHash !== "string" || typeof record.startedAt !== "number" || ![
		"open",
		"closing",
		"closed",
		"lost"
	].includes(String(record.state))) return;
	return {
		leaseId: record.leaseId,
		gatewayInstanceId: record.gatewayInstanceId,
		sessionKey: record.sessionKey,
		wrapperRoot: record.wrapperRoot,
		wrapperPath: record.wrapperPath,
		rootPid: record.rootPid,
		...typeof record.processGroupId === "number" ? { processGroupId: record.processGroupId } : {},
		commandHash: record.commandHash,
		startedAt: record.startedAt,
		state: record.state
	};
}
function openAcpxProcessLeaseStateStore(openKeyedStore) {
	return openKeyedStore({
		namespace: ACPX_PROCESS_LEASE_NAMESPACE,
		maxEntries: ACPX_PROCESS_LEASE_MAX_ENTRIES,
		overflowPolicy: "reject-new"
	});
}
function createAcpxProcessLeaseStore(params) {
	let updateQueue = Promise.resolve();
	async function update(mutator) {
		const run = updateQueue.then(mutator);
		updateQueue = run.catch(() => {});
		await run;
	}
	async function readCurrent() {
		await updateQueue;
		return (await params.store.entries()).map((entry) => normalizeAcpxProcessLease(entry.value)).filter((lease) => Boolean(lease));
	}
	return {
		async load(leaseId) {
			await updateQueue;
			return normalizeAcpxProcessLease(await params.store.lookup(leaseId));
		},
		async listOpen(gatewayInstanceId) {
			return (await readCurrent()).filter((lease) => (lease.state === "open" || lease.state === "closing") && (!gatewayInstanceId || lease.gatewayInstanceId === gatewayInstanceId));
		},
		async save(lease) {
			await update(async () => {
				await params.store.register(lease.leaseId, lease);
			});
		},
		async markState(leaseId, state) {
			await update(async () => {
				if (state === "closed" || state === "lost") {
					await params.store.delete(leaseId);
					return;
				}
				const lease = normalizeAcpxProcessLease(await params.store.lookup(leaseId));
				if (lease) await params.store.register(leaseId, {
					...lease,
					state
				});
			});
		}
	};
}
function hashAcpxProcessCommand(command) {
	return createHash("sha256").update(renderAgentCommand(command)).digest("hex");
}
function withAcpxLeaseArgs(params) {
	return [
		...splitCommandParts(params.command),
		OPENCLAW_ACPX_LEASE_ID_ARG,
		params.leaseId,
		OPENCLAW_GATEWAY_INSTANCE_ID_ARG,
		params.gatewayInstanceId
	];
}
/** Remove the trailing arguments added by `withAcpxLeaseArgs`. */
function withoutAcpxLeaseArgs(command) {
	const parts = splitCommandParts(command);
	const tail = parts.slice(-4);
	return tail[0] === "--openclaw-acpx-lease-id" && tail[2] === "--openclaw-gateway-instance-id" ? parts.slice(0, -4) : parts;
}
// extensions/acpx/src/session-owner-migration.ts
function openStateDirectoryMarker(input) {
	return input.openKeyedStore({
		namespace: "state-directory-migration",
		maxEntries: 1
	});
}
async function directoryContents(directory) {
	return fs.readdir(directory, { withFileTypes: true }).catch((error) => {
		if ((0, runtime_doctor_migrations_exports.asObjectRecord)(error)?.code === "ENOENT") return [];
		throw error;
	});
}
function legacyStateDirectory(input) {
	const explicit = (0, runtime_doctor_migrations_exports.asObjectRecord)(input.rawConfig)?.stateDir;
	return typeof explicit === "string" && explicit.trim() ? void 0 : path.resolve(input.workspaceDir?.trim() || process.cwd(), "state");
}
async function inspectSessionDirectory(directory) {
	const root = await directoryContents(directory);
	const names = [];
	if (!root.some((entry) => entry.name === "sessions" && entry.isDirectory())) return {
		names,
		exclusive: false
	};
	const files = await directoryContents(path.join(directory, "sessions"));
	const records = files.filter((entry) => entry.isFile() && entry.name.endsWith(".json"));
	if (!records.length) return {
		names,
		exclusive: false
	};
	const { createFileSessionStore } = await import("acpx/runtime");
	const store = createFileSessionStore({ stateDir: directory });
	for (const { name } of records) {
		let id;
		try {
			id = decodeURIComponent(name.slice(0, -5));
		} catch {
			continue;
		}
		if (`${encodeURIComponent(id)}.json` === name && await store.load(id)) names.push(name);
	}
	return {
		names,
		exclusive: root.length === 1 && names.length === files.length
	};
}
async function adoptAcpxStateDirectory(input) {
	const result = {
		stateDir: input.stateDir,
		changes: [],
		warnings: []
	};
	const source = legacyStateDirectory(input);
	if (!source || source === input.stateDir) return result;
	let published = false;
	let legacyFallback = false;
	try {
		const marker = openStateDirectoryMarker(input);
		const previous = await marker.lookup("workspace-state-v1");
		if (previous?.destination === input.stateDir && previous.completed) return result;
		if (previous?.destination === source && previous.completed) {
			legacyFallback = true;
			const { names } = await inspectSessionDirectory(source);
			return names.length ? {
				...result,
				stateDir: source,
				sessionNames: names
			} : result;
		}
		const destinationEmpty = (await directoryContents(input.stateDir)).length === 0;
		if (!destinationEmpty) {
			if (previous?.destination !== input.stateDir) return result;
			if ((await inspectSessionDirectory(input.stateDir)).names.length) {
				published = true;
				await marker.register("workspace-state-v1", {
					destination: input.stateDir,
					completed: true
				}, { assertCurrent: input.assertCurrent });
				result.changes.push(`Completed ACPX session state adoption at ${input.stateDir}.`);
				if ((await directoryContents(source)).length > 0) result.warnings.push(`ACPX uses ${input.stateDir}. Files remain at ${source}; do not remove unrelated workspace data.`);
				return result;
			}
		}
		legacyFallback = true;
		const { names, exclusive } = await inspectSessionDirectory(source);
		legacyFallback = names.length > 0;
		if (!legacyFallback) return result;
		if (!destinationEmpty) throw new Error("Destination became occupied before ACPX state adoption completed");
		if (!(await fs.lstat(source)).isDirectory() || input.stateDir.startsWith(`${source}${path.sep}`)) throw new Error("Legacy state must be a directory outside the new state directory");
		if (!exclusive) {
			await marker.register("workspace-state-v1", {
				destination: source,
				completed: true
			}, { assertCurrent: input.assertCurrent });
			result.changes.push(`Keeping ACPX sessions at ${source}: the directory also contains unrecognized files. Nothing was moved.`);
			return {
				...result,
				stateDir: source,
				sessionNames: names
			};
		}
		input.assertCurrent?.();
		await marker.register("workspace-state-v1", {
			destination: input.stateDir,
			completed: false
		}, { assertCurrent: input.assertCurrent });
		await fs.mkdir(input.stateDir, { recursive: true });
		await movePathWithCopyFallback({
			from: path.join(source, "sessions"),
			to: path.join(input.stateDir, "sessions"),
			assertBeforeMutation: input.assertCurrent,
			onDestinationPublished() {
				published = true;
			}
		});
		await fs.rmdir(source);
		result.changes.push(`Migrated ACPX session state from ${source} to ${input.stateDir}.`);
		await marker.register("workspace-state-v1", {
			destination: input.stateDir,
			completed: true
		}, { assertCurrent: input.assertCurrent });
	} catch (error) {
		result.stateDir = !published && legacyFallback ? source : input.stateDir;
		result.warnings.push(published ? `ACPX state adopted at ${input.stateDir}; migration cleanup needs attention: ${String(error)}. Run openclaw doctor --fix.` : legacyFallback ? `ACPX state migration failed: ${String(error)}. Using ${source} for this process; set plugins.entries.acpx.config.stateDir to ${JSON.stringify(source)} to keep the old location.` : `ACPX state migration could not be inspected: ${String(error)}. Keeping ${input.stateDir}; run openclaw doctor --fix.`);
	}
	return result;
}
function stateDirectoryInput(input) {
	return {
		rawConfig: input.config.plugins?.entries?.acpx?.config,
		workspaceDir: input.serviceWorkspaceDir,
		stateDir: path.dirname(sessionDirectory(input)),
		openKeyedStore: input.context.openPluginStateKeyedStore
	};
}
function sessionDirectory(input) {
	if (!input.serviceWorkspaceDir) throw new Error("ACP ownership repair requires the Gateway service workspace; upgrade OpenClaw Doctor.");
	return path.join(resolveAcpxPluginConfig({
		rawConfig: input.config.plugins?.entries?.acpx?.config,
		workspaceDir: input.serviceWorkspaceDir,
		stateDir: input.stateDir
	}).stateDir, "sessions");
}
async function legacyRecords(input, directory = sessionDirectory(input), retainedNames) {
	const ids = (retainedNames ?? (await directoryContents(directory)).map((entry) => entry.name)).filter((name) => name.endsWith(".json")).map((name) => decodeURIComponent(name.slice(0, -5))).filter((id) => !id.startsWith("agent:") && !id.startsWith(".openclaw-owner-"));
	if (ids.length === 0) return {
		directory,
		ids
	};
	const { resolveAcpxSessionResource } = await import("./session-resource-Ce-rFFyX.mjs").then((n) => n.n);
	const evidence = await input.context.inspectAcpSessionClaims?.();
	const { decodeAcpxRuntimeHandleState } = await import("acpx/runtime");
	return {
		directory,
		ids: ids.filter((id) => !evidence?.claims.some((claim) => {
			const locator = decodeAcpxRuntimeHandleState(claim.meta.runtimeSessionName);
			return evidence.incomplete.length === 0 && claim.meta.identity?.state === "resolved" && claim.meta.identity.acpxRecordId === id && locator?.acpxRecordId === id && locator.name === resolveAcpxSessionResource(claim);
		})).filter((id) => !id.includes(":oneshot:") || evidence?.claims.some((claim) => {
			const locator = decodeAcpxRuntimeHandleState(claim.meta.runtimeSessionName);
			return claim.meta.identity?.acpxRecordId === id && locator?.name !== resolveAcpxSessionResource(claim);
		})).toSorted()
	};
}
function requireStoppedPid(pid) {
	if (pid === void 0 || pid === null) return;
	if (typeof pid !== "number" || !Number.isSafeInteger(pid) || pid <= 0) throw new Error("record process identity is uncertain");
	try {
		process.kill(pid, 0);
	} catch (error) {
		if ((0, runtime_doctor_migrations_exports.asObjectRecord)(error)?.code === "ESRCH") return;
		throw new Error("record process liveness cannot be verified", { cause: error });
	}
	throw new Error("record still has a live process; stop the harness before Doctor repair");
}
function recordPath(directory, recordId) {
	return path.join(directory, `${encodeURIComponent(recordId)}.json`);
}
function matchesClaimRecord(claim, raw, oldId, resource, decode) {
	const state = decode(claim.meta.runtimeSessionName);
	const identity = claim.meta.identity;
	if (!state || !identity || identity.state !== "resolved" || !identity.acpxSessionId && !identity.agentSessionId || state.mode !== claim.meta.mode) return false;
	const recordId = claim.meta.mode === "oneshot" ? oldId : resource;
	const oldLocator = state.name === raw.name && identity.acpxRecordId === oldId && state.acpxRecordId === oldId;
	const newLocator = state.name === resource && identity.acpxRecordId === recordId && state.acpxRecordId === recordId;
	return (oldLocator || newLocator) && state.agent === claim.meta.agent && (!identity.acpxSessionId || identity.acpxSessionId === raw.acp_session_id) && (!identity.agentSessionId || identity.agentSessionId === raw.agent_session_id) && (!state.backendSessionId || state.backendSessionId === raw.acp_session_id) && (!state.agentSessionId || state.agentSessionId === raw.agent_session_id);
}
async function migrateRecord(input, directory, oldId, claims, changes, warnings) {
	const sourcePath = recordPath(directory, oldId);
	const sourceBytes = await fs.readFile(sourcePath);
	const raw = (0, runtime_doctor_migrations_exports.asObjectRecord)(JSON.parse((0, runtime_doctor_migrations_exports.decodeUtf8Input)(sourceBytes, `ACP record ${sourcePath}`)));
	if (!raw || raw.acpx_record_id !== oldId || typeof raw.name !== "string" || !raw.name.trim() || raw.name !== oldId && !oldId.startsWith(`${raw.name}:oneshot:`)) throw new Error("record ID/name is not a recognized ACPX locator");
	requireStoppedPid(raw.pid);
	const { resolveAcpxSessionResource } = await import("./session-resource-Ce-rFFyX.mjs").then((n) => n.n);
	const { createFileSessionStore, decodeAcpxRuntimeHandleState, encodeAcpxRuntimeHandleState } = await import("acpx/runtime");
	const candidates = claims.filter((claim) => matchesClaimRecord(claim, raw, oldId, resolveAcpxSessionResource(claim), decodeAcpxRuntimeHandleState));
	if (candidates.length !== 1) throw new Error("exactly one current owner claim is required");
	const claim = candidates[0];
	const resource = resolveAcpxSessionResource(claim);
	const oneshot = claim.meta.mode === "oneshot";
	if (oneshot !== (raw.name !== oldId)) throw new Error("current claim and backend record mode disagree");
	if (!oneshot && oldId === resource) return;
	const recordId = oneshot ? oldId : resource;
	const leaseStore = openAcpxProcessLeaseStateStore(input.context.openPluginStateKeyedStore);
	const leases = (await leaseStore.entries()).map((row) => ({
		row,
		lease: normalizeAcpxProcessLease(row.value)
	}));
	if (leases.some(({ lease }) => !lease)) throw new Error("process lease evidence is incomplete");
	const commandIdentity = typeof raw.agent_command === "string" ? readAcpxProcessLeaseIdentity(raw.agent_command) : void 0;
	const matchingLeases = leases.filter(({ lease }) => lease.sessionKey === raw.name || lease.sessionKey === resource);
	for (const { lease } of matchingLeases) {
		if (lease.state === "open" || lease.state === "closing") throw new Error("record has a live or uncertain process lease");
		requireStoppedPid(lease.rootPid || void 0);
		if (!commandIdentity || lease.leaseId !== commandIdentity.leaseId || lease.gatewayInstanceId !== commandIdentity.gatewayInstanceId || lease.commandHash !== hashAcpxProcessCommand(String(raw.agent_command))) throw new Error("record lease association does not match its persisted command");
	}
	const destinationPath = recordPath(directory, recordId);
	const candidate = oneshot ? raw : {
		...raw,
		acpx_record_id: resource,
		name: resource
	};
	const candidateBytes = `${JSON.stringify(candidate, null, 2)}\n`;
	const source = await createFileSessionStore({ stateDir: path.dirname(directory) }).load(oldId);
	if (!source) throw new Error("pinned ACPX reader rejected the source record");
	const temporaryDirectory = await fs.mkdtemp(path.join(directory, ".openclaw-owner-"));
	const temporarySessions = path.join(temporaryDirectory, "sessions");
	const temporaryPath = recordPath(temporarySessions, recordId);
	try {
		await fs.mkdir(temporarySessions, { mode: 448 });
		const file = await fs.open(temporaryPath, "wx", 384);
		try {
			await file.writeFile(candidateBytes);
			await file.sync();
		} finally {
			await file.close();
		}
		const interpreted = await createFileSessionStore({ stateDir: temporaryDirectory }).load(recordId);
		if (!interpreted || !isDeepStrictEqual(interpreted, oneshot ? source : {
			...source,
			acpxRecordId: resource,
			name: resource
		})) throw new Error("rekey would alter interpreted history/event references; source retained");
		const existing = await fs.readFile(destinationPath).catch((error) => {
			if ((0, runtime_doctor_migrations_exports.asObjectRecord)(error)?.code === "ENOENT") return;
			throw error;
		});
		const originalLocator = decodeAcpxRuntimeHandleState(claim.meta.runtimeSessionName);
		if (!oneshot && originalLocator.name === resource && existing === void 0) throw new Error("migrated metadata has no published destination; source retained");
		if (existing !== void 0 && !isDeepStrictEqual(JSON.parse((0, runtime_doctor_migrations_exports.decodeUtf8Input)(existing, `ACP record ${destinationPath}`)), candidate)) throw new Error("destination conflicts; no files were overwritten");
		if (existing === void 0) await fs.link(temporaryPath, destinationPath);
		const publicationDirectory = await fs.open(directory, "r");
		try {
			await publicationDirectory.sync();
		} finally {
			await publicationDirectory.close();
		}
		if (!(await fs.readFile(sourcePath)).equals(sourceBytes)) throw new Error("source changed during repair");
		if (!isDeepStrictEqual(JSON.parse((0, runtime_doctor_migrations_exports.decodeUtf8Input)(await fs.readFile(destinationPath), `ACP record ${destinationPath}`)), candidate)) throw new Error("destination changed during repair");
		for (const { row } of matchingLeases) {
			if (!isDeepStrictEqual(await leaseStore.lookup(row.key), row.value)) throw new Error("lease changed during repair");
			await leaseStore.register(row.key, {
				...row.value,
				sessionKey: resource
			});
		}
		const state = decodeAcpxRuntimeHandleState(claim.meta.runtimeSessionName);
		input.context.updateAcpSessionIdentity({
			claim,
			runtimeSessionName: encodeAcpxRuntimeHandleState({
				...state,
				name: resource,
				acpxRecordId: recordId
			}),
			acpxRecordId: recordId
		});
		const verified = await input.context.inspectAcpSessionClaims();
		if (verified.incomplete.length || !verified.claims.some((item) => item.agentId === claim.agentId && item.sessionKey === claim.sessionKey && item.meta.identity?.acpxRecordId === recordId && isDeepStrictEqual(item.binding, claim.binding))) throw new Error("stored metadata verification failed; source retained for rerun");
		changes.push(`Migrated ACP backend history for ${claim.agentId}/${claim.sessionKey} to its owner-qualified resource.`);
		if (!oneshot) await (0, runtime_doctor_migrations_exports.archiveLegacyStateSource)({
			filePath: sourcePath,
			label: "ACP owner record",
			changes,
			warnings
		});
	} finally {
		await fs.rm(temporaryDirectory, {
			recursive: true,
			force: true
		});
	}
}
const acpxSessionOwnerMigration = {
	id: "acpx-session-owner-resources",
	label: "ACP session owners",
	doctorOnly: true,
	phase: "after-session-repair",
	collectBackupResources(input) {
		const destination = sessionDirectory(input);
		const explicit = (0, runtime_doctor_migrations_exports.asObjectRecord)(input.config.plugins?.entries?.acpx?.config)?.stateDir;
		return [path.dirname(destination), ...!explicit && input.serviceWorkspaceDir ? [path.join(input.serviceWorkspaceDir, "state")] : []].map((directory) => ({
			path: directory,
			kind: "directory"
		}));
	},
	async detectLegacyState(input) {
		let retainedDirectory;
		let retainedNames;
		try {
			const directoryInput = stateDirectoryInput(input);
			const source = legacyStateDirectory(directoryInput);
			const marker = source ? await openStateDirectoryMarker(directoryInput).lookup("workspace-state-v1") : void 0;
			const matchingMarker = marker?.destination === directoryInput.stateDir;
			if (source && marker?.destination === source && marker.completed) {
				const { names } = await inspectSessionDirectory(source);
				if (names.length) {
					retainedDirectory = path.join(source, "sessions");
					retainedNames = names;
				}
			} else if (!(matchingMarker && marker.completed) && (matchingMarker && !marker.completed || source && source !== directoryInput.stateDir && !(await directoryContents(directoryInput.stateDir)).length && (await inspectSessionDirectory(source)).names.length > 0)) return { preview: ["ACPX will migrate sessions from <workspace>/state only if it contains nothing else."] };
		} catch (error) {
			return { preview: [`ACPX legacy state could not be inspected: ${String(error)}. Run openclaw doctor --fix.`] };
		}
		const { ids } = await legacyRecords(input, retainedDirectory, retainedNames);
		return ids.length ? { preview: [`ACP backend has ${ids.length} unqualified record(s). Stop the Gateway and run openclaw doctor --fix; ambiguous histories remain intact.`] } : null;
	},
	async migrateLegacyState(input) {
		const { stateDir, changes, warnings, sessionNames } = await adoptAcpxStateDirectory(stateDirectoryInput(input));
		if (warnings.length) return {
			changes,
			warnings,
			warningDisposition: "recoverable"
		};
		if (!input.context.inspectAcpSessionClaims || !input.context.updateAcpSessionIdentity) return {
			changes,
			warnings: ["ACP owner repair requires current offline Doctor maintenance authority."]
		};
		const { directory, ids } = await legacyRecords(input, path.join(stateDir, "sessions"), sessionNames);
		const evidence = await input.context.inspectAcpSessionClaims();
		if (evidence.incomplete.length) return {
			changes,
			warnings: [`ACP owner evidence is incomplete; all records retained: ${evidence.incomplete.join("; ")}`]
		};
		let recoverableWarnings = 0;
		for (const oldId of ids) try {
			const current = await input.context.inspectAcpSessionClaims();
			if (current.incomplete.length) throw new Error("current ownership evidence became incomplete");
			await migrateRecord(input, directory, oldId, current.claims, changes, warnings);
		} catch (error) {
			if (error instanceof runtime_doctor_migrations_exports.Utf8InputError) recoverableWarnings++;
			warnings.push(`ACP record ${oldId} retained: ${String(error)}`);
		}
		return {
			changes,
			warnings,
			...warnings.length > 0 && warnings.length === recoverableWarnings ? { warningDisposition: "recoverable" } : {}
		};
	}
};
export { hashAcpxProcessCommand as a, acpxSessionOwnerMigration, adoptAcpxStateDirectory, withAcpxLeaseArgs as c, ACPX_GATEWAY_INSTANCE_NAMESPACE as d, normalizeAcpxGatewayInstanceRecord as f, createAcpxProcessLeaseStore as i, withoutAcpxLeaseArgs as l, OPENCLAW_ACPX_LEASE_ID_ARG as n, openAcpxProcessLeaseStateStore as o, OPENCLAW_GATEWAY_INSTANCE_ID_ARG as r, readAcpxProcessLeaseIdentity as s, ACPX_PROBE_LEASE_SESSION_KEY as t, ACPX_GATEWAY_INSTANCE_KEY as u };
