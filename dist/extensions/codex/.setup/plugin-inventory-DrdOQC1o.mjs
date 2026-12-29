import { l as findCodexAppById } from "./plugin-app-cache-key-CRGoaL3R.mjs";
import { a as CODEX_PLUGINS_WORKSPACE_MARKETPLACE_NAME, i as CODEX_PLUGINS_MARKETPLACE_NAME } from "./config-xpbfYeW4.mjs";
import { i as withTimeout } from "./timeout-Cz21dyeM.mjs";
import { isRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
import { z } from "zod";
import { embeddedAgentLog } from "openclaw/plugin-sdk/agent-harness-runtime";
// extensions/codex/src/app-server/plugin-inventory.ts
const CODEX_PLUGINS_REMOTE_MARKETPLACE_NAME = `${CODEX_PLUGINS_MARKETPLACE_NAME}-remote`;
const CODEX_PLUGINS_API_MARKETPLACE_NAME = "openai-api-curated";
const PLUGIN_SEARCH_PAGE_LIMIT = 16;
const PLUGIN_SEARCH_MAX_PAGES = 8;
const pluginSummarySchema = z.custom((value) => isRecord(value) && typeof value.id === "string" && value.id.length > 0 && typeof value.name === "string" && value.name.length > 0 && typeof value.installed === "boolean" && typeof value.enabled === "boolean" && (value.remotePluginId == null || typeof value.remotePluginId === "string") && (value.availability === void 0 || typeof value.availability === "string") && (value.installPolicy === void 0 || typeof value.installPolicy === "string"));
const installedPluginInventory = z.object({
	marketplaces: z.array(z.object({
		name: z.string().min(1),
		path: z.string().nullish(),
		plugins: z.array(pluginSummarySchema)
	})),
	marketplaceLoadErrors: z.array(z.object({
		marketplacePath: z.string(),
		message: z.string()
	}))
});
const pluginSearchPage = z.object({
	data: z.array(z.object({
		marketplaceName: z.string().min(1),
		marketplacePath: z.string().nullable(),
		plugin: pluginSummarySchema
	})),
	nextCursor: z.string().nullable()
});
function createCodexAppInventoryRequest(params) {
	return async (method, requestParams) => await params.request(method, params.threadId ? {
		...requestParams,
		threadId: params.threadId
	} : requestParams);
}
async function readCodexPluginInventory(params) {
	const { policy } = params;
	const appInventory = readCachedAppInventory(params);
	const installedPlugins = await readInstalledCodexPluginMetadata(params);
	const diagnostics = [];
	const records = [];
	if (appInventory?.state === "missing") diagnostics.push({
		code: "app_inventory_missing",
		message: "Cached Codex app inventory is missing; plugin apps are excluded for this setup."
	});
	else if (appInventory?.state === "stale") diagnostics.push({
		code: "app_inventory_stale",
		message: "Cached Codex app inventory is stale; using stale app readiness and refreshing."
	});
	for (const pluginPolicy of policy.pluginPolicies) {
		if (!pluginPolicy.enabled && !policy.allowAllPlugins) continue;
		const { marketplaceName, pluginName } = pluginPolicy;
		const installed = findCodexMarketplacePluginSummary(installedPlugins, marketplaceName, pluginName);
		let resolvedPlugin = installed;
		let hasMarketplace = !installed && installedPlugins.marketplaces.some((marketplace) => marketplaceMatchesConfiguredName(marketplace.name, marketplaceName));
		if (!installed && pluginPolicy.enabled && marketplaceName !== "workspace-directory") {
			const search = params.startupSearches?.get(pluginPolicy) ?? await searchCodexPluginMetadata(params, pluginPolicy, hasMarketplace && installedPlugins.marketplaceLoadErrors.length === 0);
			params.startupSearches?.set(pluginPolicy, search);
			if (search.failure) {
				diagnostics.push({
					code: "plugin_search_failed",
					plugin: pluginPolicy,
					message: `Codex plugin search for ${pluginName} in ${marketplaceName} was ${search.failure}. OpenClaw skipped this plugin.`
				});
				continue;
			}
			hasMarketplace ||= search.hasMarketplace;
			if (search.match) {
				const { plugin, marketplaceName: name, marketplacePath: path } = search.match;
				resolvedPlugin = {
					marketplace: marketplaceRef({
						name,
						path
					}, marketplaceName),
					summary: {
						...plugin,
						enabled: false
					}
				};
			}
		}
		if (!resolvedPlugin) {
			diagnostics.push({
				code: hasMarketplace ? "plugin_missing" : "marketplace_missing",
				plugin: pluginPolicy,
				message: hasMarketplace ? `${pluginName} was not found in ${marketplaceName}.` : `Codex marketplace ${marketplaceName} was not found.`
			});
			continue;
		}
		const { summary } = resolvedPlugin;
		const unavailableByMarketplacePolicy = summary.availability === "DISABLED_BY_ADMIN" || summary.installPolicy === "NOT_AVAILABLE";
		if (unavailableByMarketplacePolicy) {
			diagnostics.push({
				code: "plugin_disabled",
				plugin: pluginPolicy,
				message: `${pluginPolicy.pluginName} is unavailable in ${pluginPolicy.marketplaceName}.`
			});
			if (!summary.installed) continue;
		}
		const detail = await readPluginDetail(params, resolvedPlugin.marketplace, pluginPolicy, summary, diagnostics);
		const ownedAppIds = detail?.apps.map((app) => app.id).filter(Boolean) ?? [];
		const appOwnership = detail?.apps.length ? "proven" : appInventory?.snapshot?.apps.some((app) => app.pluginDisplayNames.includes(summary.name)) ? "ambiguous" : "none";
		if (appOwnership === "ambiguous") diagnostics.push({
			code: "app_ownership_ambiguous",
			plugin: pluginPolicy,
			message: `${pluginPolicy.pluginName} has only display-name app matches; apps are not exposed until ownership is stable.`
		});
		if (installed && summary.installed && !summary.enabled) diagnostics.push({
			code: "plugin_disabled",
			plugin: pluginPolicy,
			message: `${pluginPolicy.pluginName} is installed in Codex but disabled.`
		});
		const apps = resolveOwnedApps({
			pluginPolicy,
			detail,
			appInventory
		});
		records.push({
			policy: pluginPolicy,
			...!installed ? { searchMarketplace: resolvedPlugin.marketplace } : {},
			summary,
			...detail ? { detail } : {},
			activationRequired: pluginPolicy.enabled && (unavailableByMarketplacePolicy || !summary.installed || !summary.enabled),
			appOwnership,
			ownedAppIds: Array.from(/* @__PURE__ */ new Set([...ownedAppIds, ...apps.map((app) => app.id)])).toSorted(),
			apps
		});
	}
	const missingKeys = /* @__PURE__ */ new Set();
	for (const diagnostic of diagnostics) if (diagnostic.code === "plugin_missing" || diagnostic.code === "marketplace_missing") {
		if (diagnostic.plugin) missingKeys.add(diagnostic.plugin.configKey);
		embeddedAgentLog.error(diagnostic.message, { code: diagnostic.code });
	}
	return {
		policy: {
			...policy,
			pluginPolicies: policy.pluginPolicies.filter((plugin) => !missingKeys.has(plugin.configKey))
		},
		records,
		diagnostics,
		...appInventory ? { appInventory } : {}
	};
}
function findCodexMarketplacePluginSummary(listed, marketplaceName, pluginName) {
	const resolved = findConfiguredMarketplacePlugin(listed, {
		marketplaceName,
		pluginName
	});
	return resolved ? {
		marketplace: marketplaceRef(resolved.marketplace, marketplaceName),
		summary: resolved.summary
	} : void 0;
}
function pluginReadParams(marketplace, pluginName) {
	return {
		...marketplace.path ? { marketplacePath: marketplace.path } : {},
		...marketplace.remoteMarketplaceName ? { remoteMarketplaceName: marketplace.remoteMarketplaceName } : {},
		pluginName
	};
}
function resolveRecoverableCodexPluginConfigKeys(params) {
	return params.policy.pluginPolicies.filter((pluginPolicy) => pluginPolicy.enabled && !isSettledMissingPluginPolicy({
		...params,
		pluginPolicy
	})).map((pluginPolicy) => pluginPolicy.configKey).toSorted();
}
async function listCodexPluginMetadata(params, options = {}) {
	const requestParams = {
		...params.configCwd ? { cwds: [params.configCwd] } : {},
		...options.forceRefetch ? { forceRefetch: true } : {}
	};
	if (!params.metadataCache || !params.appCacheKey) return await params.request("plugin/list", requestParams);
	return await params.metadataCache.load({
		appCacheKey: params.appCacheKey,
		queryKind: "curated-global",
		requestParams,
		request: async (method, listedParams) => await params.request(method, listedParams),
		cacheable: (response) => response.marketplaces.some((marketplace) => isOpenAiCuratedMarketplaceName(marketplace.name))
	});
}
async function requestInstalledCodexPlugins(request, params) {
	const response = installedPluginInventory.safeParse(await request("plugin/installed", params));
	if (!response.success) throw new Error("Codex returned an incomplete installed plugin inventory.");
	return response.data;
}
async function readInstalledCodexPluginMetadata(params) {
	const requestParams = params.configCwd ? { cwds: [params.configCwd] } : {};
	const request = () => requestInstalledCodexPlugins(params.request, requestParams);
	if (!params.metadataCache || !params.appCacheKey) return request();
	return await params.metadataCache.load({
		appCacheKey: params.appCacheKey,
		queryKind: "installed",
		requestParams,
		request,
		cacheable: (response) => params.policy.pluginPolicies.every((pluginPolicy) => {
			if (!pluginPolicy.enabled && !params.policy.allowAllPlugins) return true;
			return Boolean(findConfiguredMarketplacePlugin(response, pluginPolicy));
		})
	});
}
function isSettledMissingPluginPolicy(params) {
	const { appCacheKey, configCwd, metadataCache, pluginPolicy } = params;
	const installed = metadataCache.read(appCacheKey, "installed", configCwd ? { cwds: [configCwd] } : {});
	if (installed && findConfiguredMarketplacePlugin(installed, pluginPolicy)) return false;
	if (pluginPolicy.marketplaceName === "workspace-directory") return Boolean(installed);
	const search = metadataCache.read(appCacheKey, "search", pluginSearchParams(pluginPolicy, configCwd), pluginPolicy.marketplaceName);
	return Boolean(search && !search.match);
}
function pluginSearchParams({ pluginName, marketplaceName }, configCwd) {
	const suffix = `@${marketplaceName}`;
	const scope = isOpenAiCuratedMarketplaceName(marketplaceName) ? "global" : marketplaceName === "created-by-me-remote" ? "personal" : marketplaceName.startsWith("workspace-shared-with-me") ? "workspace" : void 0;
	return {
		searchTerm: pluginName.endsWith(suffix) ? pluginName.slice(0, -suffix.length) : pluginName,
		limit: PLUGIN_SEARCH_PAGE_LIMIT,
		...scope ? { scope } : {},
		...configCwd ? { cwds: [configCwd] } : {}
	};
}
async function searchCodexPluginMetadata(params, policy, knownMarketplace) {
	const requestParams = pluginSearchParams(policy, params.configCwd);
	const request = async () => {
		const seen = /* @__PURE__ */ new Set();
		let cursor;
		let hasMarketplace = false;
		let match;
		for (let page = 0; page < PLUGIN_SEARCH_MAX_PAGES; page++) {
			let response;
			try {
				response = await params.request("plugin/search", {
					...requestParams,
					...cursor ? { cursor } : {}
				});
			} catch {
				return {
					hasMarketplace,
					failure: "unavailable"
				};
			}
			const parsed = pluginSearchPage.safeParse(response);
			if (!parsed.success) return {
				hasMarketplace,
				failure: "incomplete"
			};
			const { data, nextCursor } = parsed.data;
			for (const result of data) {
				if (!marketplaceMatchesConfiguredName(result.marketplaceName, policy.marketplaceName)) continue;
				hasMarketplace = true;
				const { plugin, marketplaceName, marketplacePath } = result;
				if (plugin.id !== requestParams.searchTerm && pluginNameFromPluginId(plugin.id, marketplaceName) !== requestParams.searchTerm) continue;
				if (match) return {
					hasMarketplace,
					failure: "ambiguous"
				};
				if (!(marketplacePath === null ? plugin.remotePluginId : marketplacePath)?.trim()) return {
					hasMarketplace,
					failure: "incomplete"
				};
				match = result;
			}
			if (nextCursor === null) return {
				hasMarketplace,
				match
			};
			if (!nextCursor.trim() || seen.has(nextCursor)) break;
			seen.add(nextCursor);
			cursor = nextCursor;
		}
		return {
			hasMarketplace,
			failure: "incomplete"
		};
	};
	if (!params.metadataCache || !params.appCacheKey) return request();
	const pending = params.metadataCache.load({
		appCacheKey: params.appCacheKey,
		queryKind: "search",
		requestParams,
		catalogScope: policy.marketplaceName,
		request,
		cacheable: (response) => knownMarketplace || response.hasMarketplace
	});
	if (params.searchDeadlineMs === void 0) return pending;
	try {
		return await withTimeout(pending, Math.max(1, params.searchDeadlineMs - performance.now()), "Codex plugin search deadline elapsed");
	} catch {
		return {
			hasMarketplace: false,
			failure: "incomplete"
		};
	}
}
function readCachedAppInventory(params) {
	if (!params.appCache || !params.appCacheKey) return;
	return params.appCache.read({
		key: params.appInventoryCacheKey ?? params.appCacheKey,
		request: createCodexAppInventoryRequest(params),
		nowMs: params.nowMs,
		suppressRefresh: params.suppressAppInventoryRefresh
	});
}
async function readPluginDetail(params, marketplace, pluginPolicy, summary, diagnostics) {
	const unavailable = (message) => {
		diagnostics.push({
			code: "plugin_detail_unavailable",
			plugin: pluginPolicy,
			message: `${pluginPolicy.pluginName} detail unavailable: ${message()}`
		});
	};
	if (marketplace.remoteMarketplaceName && !summary.remotePluginId) return unavailable(() => "Codex did not return a remote plugin id.");
	try {
		return (await params.request("plugin/read", pluginReadParams(marketplace, marketplace.remoteMarketplaceName && summary.remotePluginId ? summary.remotePluginId : pluginPolicy.pluginName))).plugin;
	} catch (error) {
		return unavailable(() => error instanceof Error ? error.message : String(error));
	}
}
function resolveOwnedApps(params) {
	const detailApps = params.detail?.apps ?? [];
	if (detailApps.length === 0) return [];
	if (params.appInventory?.state === "missing") {
		embeddedAgentLog.warn("codex plugin inventory missing app inventory for detail apps", {
			configKey: params.pluginPolicy.configKey,
			pluginName: params.pluginPolicy.pluginName,
			appIds: detailApps.map((app) => app.id).toSorted()
		});
		return [];
	}
	const appInfos = params.appInventory?.snapshot?.apps ?? [];
	return detailApps.map((app) => {
		const info = findCodexAppById(appInfos, app.id);
		if (!info) return {
			id: app.id,
			name: app.name,
			accessible: false
		};
		const ownedApp = toCodexPluginOwnedAccountApp(info);
		ownedApp.name = app.name;
		return ownedApp;
	}).toSorted((left, right) => left.id.localeCompare(right.id));
}
function toCodexPluginOwnedAccountApp(app) {
	return {
		id: app.id,
		name: app.name,
		accessible: true,
		...app.toolSummaries ? { toolSummaries: app.toolSummaries } : {},
		...resolveOwnedAppApprovalOverrideKeys(app)
	};
}
function resolveOwnedAppApprovalOverrideKeys(app) {
	if (!app.toolSummaries) return {};
	const appName = app.name.trim();
	const prefixes = [.../* @__PURE__ */ new Set([appName, appName.toLowerCase()])].filter(Boolean);
	const keys = /* @__PURE__ */ new Set();
	for (const tool of app.toolSummaries) {
		if (tool.isReadOnly) continue;
		keys.add(tool.name);
		if (tool.title) keys.add(tool.title);
		for (const prefix of prefixes) keys.add(`${prefix}_${tool.name}`);
	}
	return { approvalOverrideToolConfigKeys: Array.from(keys).toSorted() };
}
function findPluginSummary(marketplace, pluginName) {
	const exact = marketplace.plugins.find((plugin) => plugin.id === pluginName || plugin.id === `${pluginName}@${marketplace.name}`);
	if (exact) return exact;
	const matches = marketplace.plugins.filter((plugin) => plugin.name === pluginName || pluginNameFromPluginId(plugin.id, marketplace.name) === pluginName);
	return matches.length === 1 ? matches[0] : void 0;
}
function findConfiguredMarketplacePlugin(listed, plugin) {
	if (plugin.marketplaceName === "workspace-directory") {
		const marketplace = listed.marketplaces.find((entry) => entry.name === CODEX_PLUGINS_WORKSPACE_MARKETPLACE_NAME);
		const summary = marketplace?.plugins.find((entry) => entry.id === plugin.pluginName);
		return marketplace && summary ? {
			marketplace,
			summary
		} : void 0;
	}
	for (const marketplace of listed.marketplaces) {
		if (!marketplaceMatchesConfiguredName(marketplace.name, plugin.marketplaceName)) continue;
		const summary = findPluginSummary(marketplace, plugin.pluginName);
		if (summary) return {
			marketplace,
			summary
		};
	}
}
function marketplaceMatchesConfiguredName(name, configuredMarketplaceName) {
	return isOpenAiCuratedMarketplaceName(configuredMarketplaceName) ? isOpenAiCuratedMarketplaceName(name) : name === configuredMarketplaceName;
}
function pluginNameFromPluginId(pluginId, marketplaceName) {
	const trimmed = pluginId.trim();
	if (!trimmed) return;
	const marketplaceSuffix = `@${marketplaceName}`;
	return (trimmed.endsWith(marketplaceSuffix) ? trimmed.slice(0, -marketplaceSuffix.length) : trimmed).split("/").at(-1)?.trim() || void 0;
}
function marketplaceRef(marketplace, name) {
	return {
		name,
		...marketplace.path ? { path: marketplace.path } : {},
		...!marketplace.path ? { remoteMarketplaceName: marketplace.name } : {}
	};
}
function isOpenAiCuratedMarketplaceName(marketplaceName) {
	return marketplaceName === "openai-curated" || marketplaceName === CODEX_PLUGINS_REMOTE_MARKETPLACE_NAME || marketplaceName === CODEX_PLUGINS_API_MARKETPLACE_NAME;
}
export { marketplaceRef as a, requestInstalledCodexPlugins as c, listCodexPluginMetadata as i, resolveRecoverableCodexPluginConfigKeys as l, findCodexMarketplacePluginSummary as n, pluginReadParams as o, isOpenAiCuratedMarketplaceName as r, readCodexPluginInventory as s, createCodexAppInventoryRequest as t, toCodexPluginOwnedAccountApp as u };
