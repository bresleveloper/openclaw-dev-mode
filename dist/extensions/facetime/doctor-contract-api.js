import { t as faceTimeSenderId } from "./.setup/call-events-CDxAGzp-.mjs";
import { normalizeTrimmedStringList } from "openclaw/plugin-sdk/string-coerce-runtime";
import { resolveToolsBySender } from "openclaw/plugin-sdk/channel-policy";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
		key = keys[i];
		if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
			get: ((k) => from[k]).bind(null, key),
			enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
		});
	}
	return to;
};
var __reExport = (target, mod, secondTarget) => (__copyProps(target, mod, "default"), secondTarget && __copyProps(secondTarget, mod, "default"));
// packages/normalization-core/src/record-coerce.ts
function isRecord(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}
function asNullableRecord(value) {
	return isRecord(value) ? value : null;
}
// src/config/channel-config-normalization.ts
function normalizeChannelAccounts(params) {
	const rawAccounts = asNullableRecord(params.entry.accounts);
	if (!rawAccounts) return {
		entry: params.entry,
		changed: false
	};
	let changed = false;
	const accounts = { ...rawAccounts };
	for (const [accountId, value] of Object.entries(rawAccounts)) {
		const account = asNullableRecord(value);
		if (!account) continue;
		const normalized = params.normalizeAccount({
			account,
			accountId,
			pathPrefix: `${params.pathPrefix}.accounts.${accountId}`,
			changes: params.changes
		});
		if (normalized.changed) {
			accounts[accountId] = normalized.entry;
			changed = true;
		}
	}
	return changed ? {
		entry: {
			...params.entry,
			accounts
		},
		changed: true
	} : {
		entry: params.entry,
		changed: false
	};
}
function normalizeChannelConfigEntries(params) {
	const changes = params.changes ?? [];
	const channels = params.cfg.channels;
	const entry = asNullableRecord(channels?.[params.channelId]);
	if (!entry) return {
		config: params.cfg,
		changes
	};
	const channelPath = `channels.${params.channelId}`;
	const root = params.normalizeEntry({
		entry,
		pathPrefix: channelPath,
		changes
	});
	const accounts = normalizeChannelAccounts({
		entry: root.entry,
		pathPrefix: channelPath,
		changes,
		normalizeAccount: (accountParams) => params.normalizeEntry({
			entry: accountParams.account,
			accountId: accountParams.accountId,
			pathPrefix: accountParams.pathPrefix,
			changes: accountParams.changes
		})
	});
	if (!root.changed && !accounts.changed) return {
		config: params.cfg,
		changes
	};
	return {
		config: {
			...params.cfg,
			channels: {
				...channels,
				[params.channelId]: accounts.entry
			}
		},
		changes
	};
}
// src/plugin-sdk/legacy-webhook-listener-migration.ts
function createLegacyWebhookListenerDoctorContract(params) {
	const portKey = params.portKey ?? "webhookPort";
	const hostKey = params.hostKey === void 0 ? "webhookHost" : params.hostKey;
	const source = (entry) => params.webhookKey ? asNullableRecord(entry[params.webhookKey]) : entry;
	const hasLegacy = (value) => {
		const entry = asNullableRecord(value);
		const listener = entry && source(entry);
		return Boolean(listener && (Object.hasOwn(listener, portKey) || hostKey && Object.hasOwn(listener, hostKey)));
	};
	const prefix = `channels.${params.channelKey}`;
	return {
		historicalWebhookListener: {
			channelId: params.channelKey,
			port: params.defaultPort,
			preserveAuthoredActivation: params.preserveAuthoredActivation,
			...params.defaultHost === void 0 ? {} : { host: params.defaultHost }
		},
		legacyConfigRules: [{
			path: ["channels", params.channelKey],
			message: `${prefix} webhook listeners moved to Gateway routes. Run "openclaw doctor --fix" to preserve explicitly configured listener settings as legacyWebhook.`,
			match: (value) => {
				const accounts = asNullableRecord(asNullableRecord(value)?.accounts);
				return hasLegacy(value) || Object.values(accounts ?? {}).some(hasLegacy);
			}
		}],
		normalizeCompatibilityConfig: ({ cfg }) => {
			const root = asNullableRecord(asNullableRecord(cfg.channels)?.[params.channelKey]);
			const inherited = root && source(root);
			const canonicalRoot = asNullableRecord(root?.legacyWebhook);
			return normalizeChannelConfigEntries({
				cfg,
				channelId: params.channelKey,
				normalizeEntry: ({ entry, accountId, pathPrefix, changes }) => {
					const listener = source(entry);
					if (!listener || !hasLegacy(entry)) return {
						entry,
						changed: false
					};
					const next = { ...entry };
					const port = Object.hasOwn(listener, portKey) ? listener[portKey] : (accountId ? canonicalRoot?.port ?? inherited?.[portKey] : void 0) ?? params.defaultPort;
					const inheritedHost = accountId ? canonicalRoot ? canonicalRoot.host : (hostKey ? inherited?.[hostKey] : void 0) ?? params.defaultHost : params.defaultHost;
					const host = hostKey ? listener[hostKey] ?? inheritedHost : inheritedHost;
					const legacyPath = [pathPrefix, params.webhookKey].filter(Boolean).join(".");
					if (Object.hasOwn(entry, "legacyWebhook")) changes.push(`Removed ${legacyPath} legacy listener keys; ${pathPrefix}.legacyWebhook is already configured.`);
					else if (accountId && root?.legacyWebhook === false) changes.push(`Removed ${legacyPath} legacy listener keys; ${prefix}.legacyWebhook: false keeps this account's inherited listener disabled.`);
					else {
						next.legacyWebhook = {
							port,
							...host !== void 0 ? { host } : {}
						};
						changes.push(`Moved ${legacyPath} listener settings to ${pathPrefix}.legacyWebhook. Point the external callback or reverse proxy at the Gateway port and webhook path, verify delivery, then set legacyWebhook: false to disable legacy forwarding.`);
					}
					const updated = params.webhookKey ? { ...listener } : next;
					delete updated[portKey];
					if (hostKey) delete updated[hostKey];
					if (params.webhookKey) {
						if (Object.keys(updated).length) next[params.webhookKey] = updated;
						else delete next[params.webhookKey];
					}
					return {
						entry: next,
						changed: true
					};
				}
			});
		}
	};
}
// \0openclaw:bundled-sdk:openclaw/plugin-sdk/runtime-doctor-migrations
var runtime_doctor_migrations_exports = /* @__PURE__ */ __exportAll({ createLegacyWebhookListenerDoctorContract: () => createLegacyWebhookListenerDoctorContract });
import * as import_openclaw_plugin_sdk_runtime_doctor_migrations from "openclaw/plugin-sdk/runtime-doctor-migrations";
__reExport(runtime_doctor_migrations_exports, import_openclaw_plugin_sdk_runtime_doctor_migrations);
// extensions/facetime/src/sender-policy-migration.ts
function collectFaceTimeSenderPolicyRepairs(raw) {
	const cfg = (0, runtime_doctor_migrations_exports.asObjectRecord)(raw);
	const entries = (0, runtime_doctor_migrations_exports.asObjectRecord)((0, runtime_doctor_migrations_exports.asObjectRecord)(cfg?.plugins)?.entries);
	const faceTime = (0, runtime_doctor_migrations_exports.asObjectRecord)((0, runtime_doctor_migrations_exports.asObjectRecord)(entries?.facetime)?.config);
	const callers = faceTime?.allowedCallers ?? faceTime?.ownerHandles ?? faceTime?.whitelistHandles;
	if (!Array.isArray(callers)) return [];
	const senderIds = new Set(normalizeTrimmedStringList(callers).map(faceTimeSenderId));
	senderIds.delete("facetime:");
	const scopes = [{
		tools: cfg?.tools,
		path: "tools"
	}];
	const agents = (0, runtime_doctor_migrations_exports.asObjectRecord)(cfg?.agents);
	for (const [id, agent] of Object.entries((0, runtime_doctor_migrations_exports.asObjectRecord)(agents?.entries) ?? {})) scopes.push({
		tools: (0, runtime_doctor_migrations_exports.asObjectRecord)(agent)?.tools,
		path: `agents.entries.${id}.tools`
	});
	const repairs = [];
	for (const { tools, path } of scopes) {
		const policies = (0, runtime_doctor_migrations_exports.asObjectRecord)((0, runtime_doctor_migrations_exports.asObjectRecord)(tools)?.toolsBySender);
		if (!policies) continue;
		const exact = {};
		for (const [key, value] of Object.entries(policies)) {
			const policy = (0, runtime_doctor_migrations_exports.asObjectRecord)(value);
			if (/^(id|channel):/i.test(key.trim()) && policy) exact[key] = policy;
		}
		for (const senderId of senderIds) {
			const lookup = (id) => resolveToolsBySender({
				toolsBySender: exact,
				messageProvider: "voice",
				senderId: id
			});
			if (lookup(senderId)) continue;
			const policy = lookup(senderId.slice(9));
			if (policy) repairs.push({
				policies,
				key: `channel:voice:${senderId}`,
				policy,
				path
			});
		}
	}
	return repairs;
}
// extensions/facetime/doctor-contract-api.ts
const CONFIG_PATH = [
	"plugins",
	"entries",
	"facetime",
	"config"
];
const RETIRED_CONFIG_KEYS = ["helperHost", "helperPort"];
const LEGACY_CALLER_KEYS = ["ownerHandles", "whitelistHandles"];
const legacyConfigRules = [
	{
		path: [],
		match: (raw) => collectFaceTimeSenderPolicyRepairs(raw).length > 0,
		message: "FaceTime sender tool policies need canonical identities. Run \"openclaw doctor --fix\"."
	},
	...LEGACY_CALLER_KEYS.map((key) => ({
		path: [...CONFIG_PATH, key],
		message: `${[...CONFIG_PATH, key].join(".")} is legacy; use allowedCallers. Run "openclaw doctor --fix".`
	})),
	...RETIRED_CONFIG_KEYS.map((key) => ({
		path: [...CONFIG_PATH, key],
		message: `${[...CONFIG_PATH, key].join(".")} is retired; FaceTime now uses its local authenticated helper endpoint. Run "openclaw doctor --fix".`
	})),
	{
		path: [
			...CONFIG_PATH,
			"realtime",
			"brain"
		],
		message: "plugins.entries.facetime.config.realtime.brain is retired; FaceTime always consults the configured agent. Run \"openclaw doctor --fix\"."
	}
];
function normalizeCompatibilityConfig({ cfg }) {
	const entry = (0, runtime_doctor_migrations_exports.asObjectRecord)(cfg.plugins?.entries?.facetime);
	const pluginConfig = (0, runtime_doctor_migrations_exports.asObjectRecord)(entry?.config);
	if (!pluginConfig) return {
		config: cfg,
		changes: []
	};
	const legacyCallerKeys = LEGACY_CALLER_KEYS.filter((key) => Object.hasOwn(pluginConfig, key));
	const retiredKeys = RETIRED_CONFIG_KEYS.filter((key) => Object.hasOwn(pluginConfig, key));
	const realtime = (0, runtime_doctor_migrations_exports.asObjectRecord)(pluginConfig.realtime);
	const hasRetiredBrain = Boolean(realtime && Object.hasOwn(realtime, "brain"));
	if (legacyCallerKeys.length === 0 && retiredKeys.length === 0 && !hasRetiredBrain && collectFaceTimeSenderPolicyRepairs(cfg).length === 0) return {
		config: cfg,
		changes: []
	};
	const nextConfig = structuredClone(cfg);
	const nextEntry = (0, runtime_doctor_migrations_exports.asObjectRecord)(nextConfig.plugins?.entries?.facetime);
	const nextPluginConfig = (0, runtime_doctor_migrations_exports.asObjectRecord)(nextEntry?.config);
	if (!nextPluginConfig) return {
		config: cfg,
		changes: []
	};
	const changes = [];
	const targetPath = [...CONFIG_PATH, "allowedCallers"].join(".");
	const moved = Object.hasOwn(nextPluginConfig, "allowedCallers") ? void 0 : legacyCallerKeys[0];
	for (const key of legacyCallerKeys) {
		const sourcePath = [...CONFIG_PATH, key].join(".");
		const value = nextPluginConfig[key];
		delete nextPluginConfig[key];
		if (key !== moved) {
			changes.push(`Removed ${sourcePath}; ${targetPath} is authoritative.`);
			continue;
		}
		if (!Array.isArray(value)) {
			changes.push(`Removed invalid ${sourcePath}; configure ${targetPath}.`);
			continue;
		}
		const handles = normalizeTrimmedStringList(value);
		nextPluginConfig.allowedCallers = handles;
		changes.push(`Moved ${sourcePath} to ${targetPath}.`);
		if (Object.hasOwn(nextConfig.commands ?? {}, "ownerAllowFrom")) {
			changes.push("Preserved explicit commands.ownerAllowFrom; review FaceTime owners separately.");
			continue;
		}
		const current = nextConfig.commands?.ownerAllowFrom ?? [];
		const owners = new Set(current.map((owner) => String(owner).trim()));
		const added = handles.map(faceTimeSenderId).filter((owner) => owner !== "facetime:" && !owners.has(owner) && owners.add(owner));
		if (added.length > 0) {
			nextConfig.commands = {
				...nextConfig.commands,
				ownerAllowFrom: [...current, ...added]
			};
			changes.push(`Added FaceTime callers to commands.ownerAllowFrom (${added.join(", ")}), because ${sourcePath} gave every caller owner tools. ${targetPath} only lists who may call; remove an entry from commands.ownerAllowFrom to take away owner tools.`);
		}
	}
	for (const { policies, key, policy, path } of collectFaceTimeSenderPolicyRepairs(nextConfig)) {
		policies[key] = structuredClone(policy);
		changes.push(`Copied ${path}.toolsBySender policy to ${key} for the canonical FaceTime sender.`);
	}
	for (const key of retiredKeys) {
		delete nextPluginConfig[key];
		changes.push(`Removed retired ${[...CONFIG_PATH, key].join(".")}.`);
	}
	const nextRealtime = (0, runtime_doctor_migrations_exports.asObjectRecord)(nextPluginConfig.realtime);
	if (hasRetiredBrain && nextRealtime) {
		delete nextRealtime.brain;
		changes.push(`Removed retired ${[
			...CONFIG_PATH,
			"realtime",
			"brain"
		].join(".")}.`);
	}
	return {
		config: nextConfig,
		changes
	};
}
export { legacyConfigRules, normalizeCompatibilityConfig };
