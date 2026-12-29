import { n as normalizeCompatibilityConfig, r as runtime_doctor_migrations_exports, t as legacyConfigRules } from "./.setup/doctor-contract-DEDD2GDp.mjs";
import { t as resolveZalouserDmSessionScope } from "./.setup/session-scope-6Av6wh6a.mjs";
import { f as zalouserCredentialStoreKey, i as isZaloCredentialRevocation, l as resolveLegacyZalouserCredentialsDir, o as normalizeStoredZaloCredentials, s as normalizeZalouserCredentialProfile, t as ZALOUSER_CREDENTIALS_NAMESPACE, u as resolveLegacyZalouserCredentialsPath } from "./.setup/session-state-yT2eReQ6.mjs";
import { isRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
import path from "node:path";
import fsp from "node:fs/promises";
import { buildAgentSessionKey, parseAgentSessionKey } from "openclaw/plugin-sdk/routing";
// extensions/zalouser/doctor-contract-api.ts
const LEGACY_ZALOUSER_DM_NAMESPACE = "zalouser:group";
async function collectLegacyZalouserCredentialSources(env) {
	const credentialsDir = resolveLegacyZalouserCredentialsDir(env);
	let entries;
	try {
		entries = await fsp.readdir(credentialsDir, { withFileTypes: true });
	} catch {
		return [];
	}
	return entries.filter((entry) => entry.isFile() && (entry.name === "credentials.json" || entry.name.startsWith("credentials-") && entry.name.endsWith(".json"))).flatMap((entry) => {
		let profile = "default";
		if (entry.name !== "credentials.json") try {
			profile = decodeURIComponent(entry.name.slice(12, -5));
		} catch {
			return [];
		}
		const normalizedProfile = normalizeZalouserCredentialProfile(profile);
		const filePath = path.join(credentialsDir, entry.name);
		return resolveLegacyZalouserCredentialsPath(normalizedProfile, env) === filePath ? [{
			filePath,
			profile: normalizedProfile
		}] : [];
	}).toSorted((left, right) => left.profile.localeCompare(right.profile));
}
async function collectLegacyZalouserDmEntries(config, env) {
	const { listAgentIds } = await import("openclaw/plugin-sdk/agent-scope-runtime");
	const { deliveryContextFromSession, getSessionEntryAsync, listSessionEntriesByKeyAsync, resolveStorePath } = await import("openclaw/plugin-sdk/session-store-runtime");
	const entries = /* @__PURE__ */ new Map();
	const fallbackAccountId = config.channels?.zalouser?.defaultAccount?.trim() || "default";
	const agentIds = /* @__PURE__ */ new Set(["main", ...listAgentIds(config)]);
	for (const agentId of agentIds) {
		const storePath = resolveStorePath(config.session?.store, {
			agentId,
			env
		});
		const scope = {
			agentId,
			env,
			storePath
		};
		const legacy = (await listSessionEntriesByKeyAsync({
			...scope,
			keySelection: {
				kind: "agent-namespace",
				namespace: LEGACY_ZALOUSER_DM_NAMESPACE
			}
		})).flatMap(({ sessionKey, entry }) => {
			const { agentId: entryAgentId, rest } = parseAgentSessionKey(sessionKey);
			const peerId = rest.slice(15);
			if (entry.chatType !== "direct" || !peerId) return [];
			return [{
				canonicalKey: buildAgentSessionKey({
					agentId: entryAgentId,
					channel: "zalouser",
					accountId: deliveryContextFromSession(entry)?.accountId?.trim() || fallbackAccountId,
					peer: {
						kind: "direct",
						id: peerId
					},
					dmScope: resolveZalouserDmSessionScope(config),
					identityLinks: config.session?.identityLinks
				}),
				entry,
				sessionKey
			}];
		});
		if (legacy.length === 0) continue;
		const canonical = await listSessionEntriesByKeyAsync({
			...scope,
			keySelection: {
				kind: "exact",
				keys: [...new Set(legacy.map(({ canonicalKey }) => canonicalKey))]
			}
		});
		const entryByKey = new Map(canonical.map(({ sessionKey, entry }) => [sessionKey, entry]));
		for (const { canonicalKey, entry, sessionKey } of legacy) {
			const groupKey = `${storePath}\0${canonicalKey}`;
			const canonicalEntry = entryByKey.get(canonicalKey);
			const pending = entries.get(groupKey) ?? {
				agentId,
				canonicalKey,
				entry: canonicalEntry && canonicalEntry.updatedAt >= entry.updatedAt ? canonicalEntry : entry,
				sourceKey: canonicalEntry && canonicalEntry.updatedAt >= entry.updatedAt ? canonicalKey : sessionKey,
				legacyKeys: [],
				storePath
			};
			pending.legacyKeys.push(sessionKey);
			if (entry.updatedAt > pending.entry.updatedAt) {
				pending.entry = entry;
				pending.sourceKey = sessionKey;
			}
			entries.set(groupKey, pending);
		}
	}
	const selectedEntries = [];
	for (const { sourceKey, ...selected } of entries.values()) {
		const entry = await getSessionEntryAsync({
			agentId: selected.agentId,
			env,
			storePath: selected.storePath,
			sessionKey: sourceKey
		});
		if (entry) selectedEntries.push({
			...selected,
			entry
		});
	}
	return selectedEntries;
}
const stateMigrations = [{
	id: "zalouser-credentials-json-to-plugin-state",
	label: "Zalo Personal credentials",
	async detectLegacyState(params) {
		const sources = await collectLegacyZalouserCredentialSources(params.env);
		return sources.length > 0 ? { preview: [`- Zalo Personal credentials: ${sources.length} ${sources.length === 1 ? "file" : "files"} -> plugin state (${ZALOUSER_CREDENTIALS_NAMESPACE})`] } : null;
	},
	async migrateLegacyState(params) {
		const changes = [];
		const warnings = [];
		let utf8Warnings = 0;
		const store = params.context.openPluginStateKeyedStore({
			namespace: ZALOUSER_CREDENTIALS_NAMESPACE,
			maxEntries: 256,
			overflowPolicy: "reject-new"
		});
		for (const source of await collectLegacyZalouserCredentialSources(params.env)) {
			let credentials = null;
			try {
				const raw = JSON.parse((0, runtime_doctor_migrations_exports.decodeUtf8Input)(await fsp.readFile(source.filePath), "Legacy Zalo Personal credentials"));
				const createdAt = isRecord(raw) && typeof raw.createdAt === "string" && raw.createdAt ? raw.createdAt : (await fsp.stat(source.filePath)).mtime.toISOString();
				credentials = normalizeStoredZaloCredentials(isRecord(raw) ? {
					...raw,
					createdAt
				} : raw, source.profile);
			} catch (error) {
				if (error instanceof runtime_doctor_migrations_exports.Utf8InputError) {
					warnings.push(`${error.message} Left legacy source in place for profile ${source.profile}`);
					utf8Warnings++;
					continue;
				}
			}
			if (!credentials) {
				warnings.push(`Left invalid Zalo Personal credential legacy source in place for profile ${source.profile}`);
				continue;
			}
			const key = zalouserCredentialStoreKey(source.profile);
			const stored = await store.lookup(key);
			if (isZaloCredentialRevocation(stored, source.profile)) {
				changes.push(`Archived revoked Zalo Personal credential legacy source for profile ${source.profile}`);
				await (0, runtime_doctor_migrations_exports.archiveLegacyStateSource)({
					filePath: source.filePath,
					label: "Zalo Personal credentials",
					changes,
					warnings
				});
				continue;
			}
			const existing = normalizeStoredZaloCredentials(stored, source.profile);
			if (existing && JSON.stringify(existing) !== JSON.stringify(credentials)) {
				warnings.push(`Kept existing Zalo Personal credentials for profile ${source.profile}; left differing legacy source in place`);
				continue;
			}
			if (!existing) try {
				if (!await store.registerIfAbsent(key, credentials)) throw new Error("Canonical state appeared during offline import.");
			} catch (error) {
				warnings.push(`Failed importing Zalo Personal credentials for profile ${source.profile}: ${String(error)}; left legacy source in place`);
				continue;
			}
			changes.push(`Migrated Zalo Personal credentials for profile ${source.profile}`);
			await (0, runtime_doctor_migrations_exports.archiveLegacyStateSource)({
				filePath: source.filePath,
				label: "Zalo Personal credentials",
				changes,
				warnings
			});
		}
		return {
			changes,
			warnings,
			...utf8Warnings > 0 && utf8Warnings === warnings.length ? { warningDisposition: "recoverable" } : {}
		};
	}
}, {
	id: "zalouser-direct-session-keys",
	label: "Zalo Personal direct-message sessions",
	async detectLegacyState({ config, env }) {
		if (config.channels?.zalouser === void 0 && (await collectLegacyZalouserCredentialSources(env)).length === 0) return null;
		const count = (await collectLegacyZalouserDmEntries(config, env)).flatMap(({ legacyKeys }) => legacyKeys).length;
		return count > 0 ? { preview: [`- Zalo Personal direct-message session keys: ${count} legacy row(s)`] } : null;
	},
	async migrateLegacyState({ config, env }) {
		const { deleteSessionEntry, upsertSessionEntry } = await import("openclaw/plugin-sdk/session-store-runtime");
		const pending = await collectLegacyZalouserDmEntries(config, env);
		const warnings = [];
		let migrated = 0;
		for (const entry of pending) {
			try {
				await upsertSessionEntry({
					agentId: entry.agentId,
					env,
					storePath: entry.storePath,
					sessionKey: entry.canonicalKey,
					entry: entry.entry
				});
			} catch (error) {
				warnings.push(`Failed writing ${entry.canonicalKey}: ${String(error)}`);
				continue;
			}
			for (const legacyKey of entry.legacyKeys) try {
				await deleteSessionEntry({
					agentId: entry.agentId,
					env,
					storePath: entry.storePath,
					sessionKey: legacyKey
				});
				migrated++;
			} catch (error) {
				warnings.push(`Failed removing ${legacyKey}: ${String(error)}`);
			}
		}
		return {
			changes: migrated > 0 ? [`Migrated ${migrated} Zalo Personal DM session key(s)`] : [],
			warnings
		};
	}
}];
export { legacyConfigRules, normalizeCompatibilityConfig, stateMigrations };
