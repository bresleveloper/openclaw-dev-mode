import { D as resolveCodexAppServerHomeDir, O as resolveCodexAppServerLocalHomeDir, k as resolveCodexAppServerUserHomeDir } from "./config-options-CSfl92rG.mjs";
import { createRequire } from "node:module";
import { OPENCLAW_VERSION, embeddedAgentLog } from "openclaw/plugin-sdk/agent-harness-registration";
import { isRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
import { isFutureDateTimestampMs, resolveDateTimestampMs, resolveExpiresAtMsFromDurationMs } from "openclaw/plugin-sdk/number-runtime";
import { truncateUtf16Safe as truncateUtf16Safe$1 } from "openclaw/plugin-sdk/text-utility-runtime";
import { readPluginPackageVersion } from "openclaw/plugin-sdk/extension-shared";
import { sha256Hex } from "openclaw/plugin-sdk/node-crypto-runtime";
// extensions/codex/src/app-server/app-identity.ts
function codexAppIdentityKey(id) {
	return id.replace(/^connector_([a-f0-9]{32})$/, "asdk_app_$1");
}
function findCodexAppById(apps, id) {
	return apps.find((app) => app.id === id) ?? apps.find((app) => codexAppIdentityKey(app.id) === codexAppIdentityKey(id));
}
// extensions/codex/src/app-server/app-inventory-cache.ts
const CODEX_APP_INVENTORY_CACHE_TTL_MS = 36e5;
const CODEX_APP_READINESS_RETRY_INTERVAL_MS = 6e4;
const CODEX_APP_THREAD_CACHE_KEY_SEPARATOR = ":thread:";
const CODEX_APP_READ_BATCH_LIMIT = 100;
const MAX_SERIALIZED_ERROR_MESSAGE_LENGTH = 500;
var CodexAppInventoryCache = class {
	constructor() {
		this.entries = /* @__PURE__ */ new Map();
		this.inFlight = /* @__PURE__ */ new Map();
	}
	read(params) {
		const nowMs = resolveDateTimestampMs(params.nowMs);
		const entry = this.entries.get(params.key);
		const state = !entry ? "missing" : entry.invalidated || !isFutureDateTimestampMs(entry.expiresAtMs, { nowMs }) ? "stale" : "fresh";
		if (state === "missing" ? !params.suppressRefresh : state === "stale" || Boolean(params.forceRefetch)) this.refreshNow(params).catch(() => void 0);
		return {
			state,
			...entry ? { snapshot: entry } : {}
		};
	}
	invalidate(key) {
		const threadPrefix = `${key}${CODEX_APP_THREAD_CACHE_KEY_SEPARATOR}`;
		for (const [entryKey, entry] of this.entries) if (entryKey === key || entryKey.startsWith(threadPrefix)) {
			entry.invalidated = true;
			entry.lastForcedRefresh = void 0;
		}
	}
	clear() {
		this.entries.clear();
		this.inFlight.clear();
	}
	async refreshNow(params) {
		const entry = this.entries.get(params.key);
		const nowMs = resolveDateTimestampMs(params.nowMs);
		if (params.reuseRecentForcedRefresh && entry && !entry.invalidated && isFutureDateTimestampMs(entry.expiresAtMs, { nowMs }) && entry.lastForcedRefresh && nowMs >= entry.lastForcedRefresh.atMs && nowMs - entry.lastForcedRefresh.atMs < CODEX_APP_READINESS_RETRY_INTERVAL_MS && doesRefreshCover(entry.lastForcedRefresh, params)) return entry;
		const existing = this.inFlight.get(params.key);
		if (existing && (!params.forceRefetch || params.reuseRecentForcedRefresh && existing.forceRefetch) && doesRefreshCover(existing, params)) return existing.promise;
		const previousRefresh = params.forceRefetch ? void 0 : existing?.promise;
		const promise = this.refreshUncoalesced(params, previousRefresh);
		const currentRefresh = {
			promise,
			targetAppIds: targetAppIdSet(params.targetAppIds),
			forceRefetch: params.forceRefetch === true
		};
		this.inFlight.set(params.key, currentRefresh);
		try {
			return await promise;
		} finally {
			if (this.inFlight.get(params.key) === currentRefresh) this.inFlight.delete(params.key);
		}
	}
	async refreshUncoalesced(params, previousRefresh) {
		const nowMs = resolveDateTimestampMs(params.nowMs);
		try {
			let previousRefreshSucceeded = false;
			if (previousRefresh) try {
				await previousRefresh;
				previousRefreshSucceeded = true;
			} catch {}
			const inventory = await readInstalledApps(params.request, {
				forceRefresh: params.forceRefetch === true || params.forceRefetch !== false && !this.entries.has(params.key) && !previousRefreshSucceeded,
				targetAppIds: params.targetAppIds
			});
			const expiresAtMs = resolveExpiresAtMsFromDurationMs(CODEX_APP_INVENTORY_CACHE_TTL_MS, { nowMs }) ?? 0;
			const snapshot = {
				apps: inventory.apps,
				installedApps: inventory.installedApps,
				...params.targetAppIds?.some(Boolean) ? { targetAppIds: Array.from(targetAppIdSet(params.targetAppIds)).toSorted() } : {},
				expiresAtMs
			};
			this.entries.set(params.key, {
				...resolvePublishedInventorySnapshot(this.entries.get(params.key), snapshot, nowMs),
				invalidated: false,
				lastForcedRefresh: params.forceRefetch === true ? {
					atMs: nowMs,
					targetAppIds: targetAppIdSet(params.targetAppIds)
				} : this.entries.get(params.key)?.lastForcedRefresh
			});
			return snapshot;
		} catch (error) {
			embeddedAgentLog.warn("codex app inventory refresh failed", {
				forceRefetch: params.forceRefetch === true,
				keyFingerprint: fingerprintInventoryCacheKey(params.key),
				error: serializeCodexAppInventoryError(error)
			});
			throw error;
		}
	}
};
function resolvePublishedInventorySnapshot(existing, snapshot, nowMs) {
	if (!snapshot.targetAppIds?.length || !existing) return snapshot;
	if (!isFutureDateTimestampMs(existing.expiresAtMs, { nowMs })) return snapshot;
	const refreshedTargetIds = new Set(snapshot.targetAppIds);
	const { targetAppIds: snapshotTargetAppIds, ...snapshotBase } = snapshot;
	return {
		...snapshotBase,
		expiresAtMs: existing.expiresAtMs,
		apps: mergeRefreshedRows(existing.apps, snapshot.apps, refreshedTargetIds),
		installedApps: mergeRefreshedRows(existing.installedApps, snapshot.installedApps, refreshedTargetIds),
		...existing.targetAppIds?.length ? { targetAppIds: Array.from(/* @__PURE__ */ new Set([...existing.targetAppIds, ...snapshotTargetAppIds])).toSorted() } : {}
	};
}
function mergeRefreshedRows(existingRows, refreshedRows, refreshedTargetIds) {
	const refreshedById = new Map(refreshedRows.map((row) => [codexAppIdentityKey(row.id), row]));
	const existingIds = new Set(existingRows.map((row) => codexAppIdentityKey(row.id)));
	return [...existingRows.flatMap((row) => {
		if (!refreshedTargetIds.has(codexAppIdentityKey(row.id))) return [row];
		const refreshed = refreshedById.get(codexAppIdentityKey(row.id));
		return refreshed ? [refreshed] : [];
	}), ...refreshedRows.filter((row) => !existingIds.has(codexAppIdentityKey(row.id)))];
}
function targetAppIdSet(appIds) {
	return new Set(appIds?.filter(Boolean).map(codexAppIdentityKey) ?? []);
}
function doesRefreshCover(existing, params) {
	if (existing.targetAppIds.size === 0) return true;
	const requestedAppIds = targetAppIdSet(params.targetAppIds);
	return requestedAppIds.size > 0 && Array.from(requestedAppIds).every((appId) => existing.targetAppIds.has(appId));
}
function serializeCodexAppInventoryError(error) {
	const record = isRecord(error) ? error : void 0;
	const data = record && "data" in record ? redactErrorData(record.data) : void 0;
	return {
		name: error instanceof Error ? error.name : typeof record?.name === "string" ? record.name : void 0,
		message: sanitizeErrorMessage(error instanceof Error ? error.message : String(error)),
		...typeof record?.code === "number" ? { code: record.code } : {},
		...data !== void 0 ? { data } : {}
	};
}
const defaultCodexAppInventoryCache = new CodexAppInventoryCache();
function resolveCodexPluginThreadAppCacheKey(params) {
	return params.threadId ? `${params.appCacheKey}${CODEX_APP_THREAD_CACHE_KEY_SEPARATOR}${encodeURIComponent(params.threadId)}` : params.appCacheKey;
}
function buildCodexAppInventoryCacheKey(input, openClawVersion, codexPluginVersion) {
	return JSON.stringify({
		openClawVersion,
		codexPluginVersion,
		codexHome: input.codexHome ?? null,
		endpoint: input.endpoint ?? null,
		runtimeIdentity: normalizeRuntimeIdentityForCacheKey(input.runtimeIdentity),
		authProfileId: input.authProfileId ?? null,
		accountId: input.accountId ?? null,
		envApiKeyFingerprint: input.envApiKeyFingerprint ?? null,
		appServerVersion: input.appServerVersion ?? null
	});
}
function normalizeRuntimeIdentityForCacheKey(value) {
	if (!value) return null;
	const entries = Object.entries(value).flatMap(([key, rawValue]) => {
		const normalized = rawValue?.trim();
		return normalized ? [[key, normalized]] : [];
	}).toSorted(([left], [right]) => left.localeCompare(right));
	return entries.length > 0 ? Object.fromEntries(entries) : null;
}
async function readInstalledApps(request, options) {
	const installed = await request("app/installed", { forceRefresh: options.forceRefresh });
	const targetIds = targetAppIdSet(options.targetAppIds);
	const apps = targetIds.size === 0 ? installed.apps : installed.apps.filter((app) => targetIds.has(codexAppIdentityKey(app.id)));
	if (apps.length === 0) return {
		apps: [],
		installedApps: []
	};
	const metadataResponses = await Promise.all(Array.from({ length: Math.ceil(apps.length / CODEX_APP_READ_BATCH_LIMIT) }, (_, index) => request("app/read", {
		appIds: apps.slice(index * CODEX_APP_READ_BATCH_LIMIT, (index + 1) * CODEX_APP_READ_BATCH_LIMIT).map((app) => app.id),
		includeTools: true
	})));
	const metadataById = new Map(metadataResponses.flatMap((response) => response.apps).map((metadata) => [metadata.id, metadata]));
	return {
		apps: apps.flatMap((installedApp) => {
			const metadata = metadataById.get(installedApp.id);
			return metadata ? [metadata] : [];
		}),
		installedApps: apps
	};
}
function fingerprintInventoryCacheKey(key) {
	let hash = 0;
	for (let index = 0; index < key.length; index += 1) hash = hash * 31 + key.charCodeAt(index) >>> 0;
	return hash.toString(16).padStart(8, "0");
}
function truncateSerializedErrorText(value) {
	return value.length > MAX_SERIALIZED_ERROR_MESSAGE_LENGTH ? `${truncateUtf16Safe$1(value, MAX_SERIALIZED_ERROR_MESSAGE_LENGTH)}...` : value;
}
function redactErrorData(value, depth = 0) {
	if (value === void 0) return;
	if (value === null || typeof value === "boolean" || typeof value === "number") return value;
	if (depth > 6) return "[truncated]";
	if (Array.isArray(value)) return value.map((entry) => redactErrorData(entry, depth + 1) ?? null);
	if (isRecord(value)) {
		const redacted = {};
		for (const [key, entry] of Object.entries(value)) redacted[key] = /api[_-]?key|authorization|cookie|credential|password|secret|token/i.test(key) ? "<redacted>" : redactErrorData(entry, depth + 1) ?? null;
		return redacted;
	}
	if (typeof value === "string") return truncateSerializedErrorText(value);
	if (typeof value === "bigint") return value.toString();
	if (typeof value === "symbol") return value.description ? `Symbol(${value.description})` : "Symbol()";
	if (typeof value === "function") return value.name ? `[function ${value.name}]` : "[function]";
	return "[unserializable]";
}
function sanitizeErrorMessage(message) {
	const htmlStart = message.search(/<html[\s>]/i);
	return truncateSerializedErrorText((htmlStart >= 0 ? `${message.slice(0, htmlStart).trimEnd()} [HTML response body omitted]` : message).replace(/([?&][^=\s"'<>]*(?:api[_-]?key|authorization|cookie|credential|password|secret|token|tk)[^=\s"'<>]*=)[^&\s"'<>]+/gi, "$1<redacted>"));
}
// extensions/codex/src/app-server/plugin-app-cache-key.ts
const require = createRequire(import.meta.url);
const CODEX_PLUGIN_VERSION = readPluginPackageVersion({ require });
function buildCodexPluginAppCacheKey(params) {
	return buildCodexAppInventoryCacheKey({
		codexHome: params.runtimeIdentity?.codexHome ?? resolveCodexPluginAppCacheCodexHome(params.appServer, params.agentDir),
		endpoint: resolveCodexPluginAppCacheEndpoint(params.appServer),
		authProfileId: params.authProfileId,
		accountId: params.accountId,
		envApiKeyFingerprint: params.envApiKeyFingerprint,
		appServerVersion: params.appServerVersion ?? params.runtimeIdentity?.serverVersion,
		runtimeIdentity: params.desktopGenerationFingerprint ? {
			...params.runtimeIdentity,
			desktopGeneration: params.desktopGenerationFingerprint
		} : params.runtimeIdentity
	}, OPENCLAW_VERSION, CODEX_PLUGIN_VERSION);
}
function buildCodexAppServerRuntimeFingerprint(params) {
	return JSON.stringify({
		endpoint: resolveCodexPluginAppCacheEndpoint(params.appServer),
		connectionClass: params.appServer.connectionClass,
		remoteWorkspaceRoot: params.appServer.remoteWorkspaceRoot ?? null,
		appServerVersion: params.appServerVersion ?? params.runtimeIdentity?.serverVersion ?? null,
		runtimeIdentity: params.runtimeIdentity ?? null
	});
}
function buildCodexAppServerConnectionFingerprint(appServer, agentDir) {
	return JSON.stringify({
		endpoint: resolveCodexPluginAppCacheEndpoint(appServer),
		connectionClass: appServer.connectionClass,
		remoteWorkspaceRoot: appServer.remoteWorkspaceRoot ?? null,
		homeScope: appServer.start.homeScope ?? null,
		codexHome: resolveCodexAppServerConnectionHome(appServer.start, agentDir),
		cwd: appServer.start.cwd ?? null
	});
}
function resolveCodexAppServerConnectionHome(start, agentDir) {
	const configured = start.codexHome ?? start.env?.CODEX_HOME?.trim();
	if (configured) return configured;
	if (start.transport === "unix" && (!start.url || start.url === "unix://")) return resolveCodexAppServerUserHomeDir(start.env ?? process.env);
	if (start.transport !== "stdio") return null;
	if (start.homeScope === "user") return resolveCodexAppServerUserHomeDir(process.env);
	return agentDir ? resolveCodexAppServerLocalHomeDir(start, agentDir) : null;
}
function resolveCodexPluginAppCacheEndpoint(appServer) {
	return JSON.stringify({
		transport: appServer.start.transport,
		command: appServer.start.command,
		args: appServer.start.args,
		url: appServer.start.url ?? null,
		credentialFingerprint: fingerprintCodexPluginAppCacheCredentials(appServer.start)
	});
}
function resolveCodexPluginAppCacheCodexHome(appServer, agentDir) {
	const configuredCodexHome = appServer.start.codexHome ?? appServer.start.env?.CODEX_HOME?.trim();
	if (configuredCodexHome) return configuredCodexHome;
	return appServer.start.transport === "stdio" && agentDir ? resolveCodexAppServerHomeDir(agentDir) : void 0;
}
function fingerprintCodexPluginAppCacheCredentials(startOptions) {
	const authToken = startOptions.authToken ?? "";
	const headers = Object.entries(startOptions.headers).map(([key, value]) => [key.toLowerCase(), value]).toSorted(([left], [right]) => left.localeCompare(right));
	if (!authToken && headers.length === 0) return null;
	return `sha256:${sha256Hex([
		"openclaw:codex:plugin-app-cache-credentials:v1",
		authToken,
		...headers.flat()
	].join("\0"))}`;
}
export { defaultCodexAppInventoryCache as a, codexAppIdentityKey as c, CodexAppInventoryCache as i, findCodexAppById as l, buildCodexAppServerRuntimeFingerprint as n, resolveCodexPluginThreadAppCacheKey as o, buildCodexPluginAppCacheKey as r, serializeCodexAppInventoryError as s, buildCodexAppServerConnectionFingerprint as t };
