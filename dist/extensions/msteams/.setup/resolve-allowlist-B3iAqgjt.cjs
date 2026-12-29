const require_rolldown_runtime = require("./rolldown-runtime-CiKaZLfC.cjs");
require("../runtime-api.cjs");
const require_bot_framework_service_url = require("./bot-framework-service-url-CgVuKiIR.cjs");
const require_token_config = require("./token-config-D4oLeHgJ.cjs");
const require_runtime = require("./runtime-CbKazLGv.cjs");
const require_delegated_state = require("./delegated-state-DhIHahf1.cjs");
let openclaw_plugin_sdk_lazy_runtime = require("openclaw/plugin-sdk/lazy-runtime");
let openclaw_plugin_sdk_string_coerce_runtime = require("openclaw/plugin-sdk/string-coerce-runtime");
let openclaw_plugin_sdk_account_helpers = require("openclaw/plugin-sdk/account-helpers");
let openclaw_plugin_sdk_account_id = require("openclaw/plugin-sdk/account-id");
let openclaw_plugin_sdk_secret_file_runtime = require("openclaw/plugin-sdk/secret-file-runtime");
let openclaw_plugin_sdk_allow_from = require("openclaw/plugin-sdk/allow-from");
let node_async_hooks = require("node:async_hooks");
let openclaw_plugin_sdk_fetch_runtime = require("openclaw/plugin-sdk/fetch-runtime");
let openclaw_plugin_sdk_ssrf_runtime = require("openclaw/plugin-sdk/ssrf-runtime");
let node_buffer = require("node:buffer");
let openclaw_plugin_sdk_ssrf_policy = require("openclaw/plugin-sdk/ssrf-policy");
let openclaw_plugin_sdk_number_runtime = require("openclaw/plugin-sdk/number-runtime");
let openclaw_plugin_sdk_text_utility_runtime = require("openclaw/plugin-sdk/text-utility-runtime");
let openclaw_plugin_sdk_secret_file = require("openclaw/plugin-sdk/secret-file");
let openclaw_plugin_sdk_error_runtime = require("openclaw/plugin-sdk/error-runtime");
let node_module = require("node:module");
let node_crypto = require("node:crypto");
let openclaw_plugin_sdk_provider_oauth_runtime = require("openclaw/plugin-sdk/provider-oauth-runtime");
let openclaw_plugin_sdk_channel_inbound = require("openclaw/plugin-sdk/channel-inbound");
let openclaw_plugin_sdk_html_entity_runtime = require("openclaw/plugin-sdk/html-entity-runtime");
// extensions/msteams/src/accounts.ts
const { listAccountIds, resolveDefaultAccountId } = (0, openclaw_plugin_sdk_account_helpers.createAccountListHelpers)("msteams", {
	normalizeAccountId: openclaw_plugin_sdk_account_id.normalizeAccountId,
	hasImplicitDefaultAccount: (cfg) => require_token_config.hasConfiguredMSTeamsCredentials(cfg.channels?.msteams)
});
const listMSTeamsAccountIds = listAccountIds;
const resolveDefaultMSTeamsAccountId = resolveDefaultAccountId;
function withAccountScopedMSTeamsConfig(params) {
	return {
		...params.cfg,
		channels: {
			...params.cfg.channels,
			msteams: params.accountId === openclaw_plugin_sdk_account_id.DEFAULT_ACCOUNT_ID ? params.accountConfig : {
				...params.accountConfig,
				defaultAccount: params.accountId
			}
		}
	};
}
function accountDefinesIdentity(account) {
	return Boolean(account?.appId || account?.appPassword);
}
function resolveMSTeamsAccountEntry(accounts, accountId) {
	const key = resolveMSTeamsAccountEntryKey(accounts, accountId);
	return key ? accounts?.[key] : void 0;
}
function resolveMSTeamsAccountEntryKey(accounts, accountId) {
	if (!accounts) return;
	for (const key of Object.keys(accounts)) if ((0, openclaw_plugin_sdk_account_id.normalizeAccountId)(key) === accountId) return key;
}
function resolveMSTeamsAccountConfigPath(cfg, accountId) {
	const normalized = (0, openclaw_plugin_sdk_account_id.normalizeAccountId)(accountId);
	const rawAccountKey = resolveMSTeamsAccountEntryKey(cfg.channels?.msteams?.accounts, normalized);
	if (rawAccountKey) return `channels.msteams.accounts.${rawAccountKey}`;
	return normalized === openclaw_plugin_sdk_account_id.DEFAULT_ACCOUNT_ID ? "channels.msteams" : `channels.msteams.accounts.${normalized}`;
}
function isAccountScopedChannelConfig(channelConfig, accountId) {
	if (!channelConfig) return false;
	const accounts = channelConfig.accounts;
	return (0, openclaw_plugin_sdk_account_id.normalizeAccountId)(channelConfig.defaultAccount) === accountId && (!accounts || Object.keys(accounts).length === 0) && accountDefinesIdentity(channelConfig);
}
function clearNamedAccountInheritedIdentity(merged, account) {
	const next = { ...merged };
	if (account?.appId === void 0) delete next.appId;
	if (account?.appPassword === void 0) delete next.appPassword;
	if (account?.legacyWebhook === void 0) delete next.legacyWebhook;
	return next;
}
function resolveMSTeamsAccountConfig(cfg, accountId) {
	const resolvedAccountId = (0, openclaw_plugin_sdk_account_id.normalizeAccountId)(accountId ?? resolveDefaultMSTeamsAccountId(cfg));
	const channelConfig = cfg.channels?.msteams;
	const account = resolveMSTeamsAccountEntry(channelConfig?.accounts, resolvedAccountId);
	const merged = (0, openclaw_plugin_sdk_account_helpers.resolveMergedAccountConfig)({
		channelConfig,
		accounts: channelConfig?.accounts,
		accountId: resolvedAccountId,
		normalizeAccountId: openclaw_plugin_sdk_account_id.normalizeAccountId,
		omitKeys: ["defaultAccount"],
		nestedObjectKeys: [
			"webhook",
			"markdown",
			"streaming",
			"blockStreamingCoalesce",
			"dms",
			"teams",
			"heartbeat",
			"healthMonitor",
			"delegatedAuth",
			"sso"
		]
	});
	if (resolvedAccountId === openclaw_plugin_sdk_account_id.DEFAULT_ACCOUNT_ID || !account && isAccountScopedChannelConfig(channelConfig, resolvedAccountId)) return merged;
	const config = clearNamedAccountInheritedIdentity(merged, account);
	return {
		...config,
		webhook: {
			...config.webhook,
			path: require_bot_framework_service_url.resolveMSTeamsWebhookPath(channelConfig, resolvedAccountId, account)
		}
	};
}
function resolveMSTeamsRuntimeAccount(params) {
	const accountId = (0, openclaw_plugin_sdk_account_id.normalizeAccountId)(params.accountId ?? resolveDefaultMSTeamsAccountId(params.cfg));
	const config = params.msteamsCfg ?? resolveMSTeamsAccountConfig(params.cfg, accountId);
	return {
		accountId,
		config,
		credentials: require_token_config.resolveMSTeamsCredentials(config, {
			allowEnvFallback: accountId === openclaw_plugin_sdk_account_id.DEFAULT_ACCOUNT_ID,
			pathPrefix: resolveMSTeamsAccountConfigPath(params.cfg, accountId)
		})
	};
}
function resolveMSTeamsAccountWithMode(params) {
	const accountId = (0, openclaw_plugin_sdk_account_id.normalizeAccountId)(params.accountId ?? resolveDefaultMSTeamsAccountId(params.cfg));
	const channelEnabled = params.cfg.channels?.msteams?.enabled !== false;
	const config = resolveMSTeamsAccountConfig(params.cfg, accountId);
	const accountEnabled = config.enabled !== false;
	const enabled = channelEnabled && accountEnabled;
	const pathPrefix = resolveMSTeamsAccountConfigPath(params.cfg, accountId);
	const credentialResolution = params.mode === "inspect" || !enabled ? require_token_config.inspectMSTeamsCredentials(config, { allowEnvFallback: accountId === openclaw_plugin_sdk_account_id.DEFAULT_ACCOUNT_ID }) : (() => {
		const credentials = require_token_config.resolveMSTeamsCredentials(config, {
			allowEnvFallback: accountId === openclaw_plugin_sdk_account_id.DEFAULT_ACCOUNT_ID,
			pathPrefix
		});
		return {
			credentials,
			status: credentials ? "available" : "missing"
		};
	})();
	const credentials = credentialResolution.credentials;
	const certificatePath = credentials?.type === "federated" && !credentials.useManagedIdentity ? credentials.certificatePath : void 0;
	const channelConfig = params.cfg.channels?.msteams;
	const rawAccountKey = resolveMSTeamsAccountEntryKey(channelConfig?.accounts, accountId);
	const certificateConfigPath = (rawAccountKey ? channelConfig?.accounts?.[rawAccountKey] : void 0)?.certificatePath?.trim() ? `channels.msteams.accounts.${rawAccountKey}.certificatePath` : channelConfig?.certificatePath?.trim() ? "channels.msteams.certificatePath" : "env.MSTEAMS_CERTIFICATE_PATH";
	const certificate = certificatePath ? (0, openclaw_plugin_sdk_secret_file_runtime.tryReadSecretFileSync)(certificatePath, "Microsoft Teams certificate", void 0, { configPath: certificateConfigPath }) : void 0;
	const unavailable = credentialResolution.status === "configured_unavailable" || certificate?.status === "configured_unavailable";
	const credentialDiagnostics = certificate?.status === "configured_unavailable" ? [certificate.diagnostic] : void 0;
	return {
		accountId,
		enabled,
		configured: credentialResolution.status !== "missing",
		tokenStatus: credentialResolution.status === "missing" ? "missing" : unavailable ? "configured_unavailable" : "available",
		...credentialDiagnostics ? { credentialDiagnostics } : {},
		config
	};
}
function resolveMSTeamsAccount(params) {
	return resolveMSTeamsAccountWithMode({
		...params,
		mode: "runtime"
	});
}
function inspectMSTeamsAccount(params) {
	const account = resolveMSTeamsAccountWithMode({
		...params,
		mode: "inspect"
	});
	return {
		accountId: account.accountId,
		enabled: account.enabled,
		configured: account.configured,
		tokenStatus: account.tokenStatus,
		...account.credentialDiagnostics ? { credentialDiagnostics: account.credentialDiagnostics } : {},
		hasIdentity: account.accountId === openclaw_plugin_sdk_account_id.DEFAULT_ACCOUNT_ID || accountDefinesIdentity(resolveMSTeamsAccountEntry(params.cfg.channels?.msteams?.accounts, account.accountId)),
		path: account.config.webhook?.path ?? "/api/messages"
	};
}
// packages/ai/src/providers/google-vertex-endpoint.ts
const fixedHosts = /* @__PURE__ */ new Map([
	["global", "aiplatform.googleapis.com"],
	["us", "aiplatform.us.rep.googleapis.com"],
	["eu", "aiplatform.eu.rep.googleapis.com"]
]);
const regionalSuffix = "-aiplatform.googleapis.com";
new Set(fixedHosts.values());
function resolveGoogleVertexOrigin(region) {
	return "https://" + (fixedHosts.get(region) ?? region + regionalSuffix);
}
// \0openclaw:bundled-sdk:openclaw/plugin-sdk/provider-http
var provider_http_exports = /* @__PURE__ */ require_rolldown_runtime.__exportAll({ resolveGoogleVertexOrigin: () => resolveGoogleVertexOrigin });
require_rolldown_runtime.__reExport(provider_http_exports, require("openclaw/plugin-sdk/provider-http"));
// extensions/msteams/src/microsoft-hosts.ts
const GRAPH_HOSTS = [
	"graph.microsoft.com",
	"graph.microsoft.us",
	"dod-graph.microsoft.us",
	"graph.microsoft.de",
	"graph.microsoft.cn"
];
function isGraphHost(host) {
	return GRAPH_HOSTS.some((graphHost) => host === graphHost || host.endsWith(`.${graphHost}`));
}
const SHAREPOINT_HOSTS = [
	"sharepoint.com",
	"sharepoint.us",
	"sharepoint.de",
	"sharepoint.cn",
	"sharepoint-df.com"
];
const BOT_FRAMEWORK_MEDIA_AUTH_HOSTS = {
	"api.botframework.com": [
		"api.botframework.com",
		"botframework.com",
		"smba.trafficmanager.net"
	],
	"api.botframework.azure.cn": ["botframework.azure.cn"]
};
function resolveMSTeamsMediaAuthHosts(scopes) {
	return [...BOT_FRAMEWORK_MEDIA_AUTH_HOSTS[new URL(scopes.botScope).hostname] ?? [], new URL(scopes.graphScope).hostname];
}
// extensions/msteams/src/request-timeout.ts
const MSTEAMS_REQUEST_TIMEOUT_MS = 3e4;
const MSTEAMS_SHAREPOINT_UPLOAD_BASE_TIMEOUT_MS = 3e5;
const MSTEAMS_SHAREPOINT_UPLOAD_MIN_BYTES_PER_SECOND = 262144;
const MSTEAMS_INBOUND_ENRICHMENT_TIMEOUT_MS = 1e4;
const MSTEAMS_INBOUND_MEDIA_TIMEOUT_MS = 12e4;
function createMSTeamsInboundEnrichmentDeadline() {
	return (0, provider_http_exports.createProviderOperationDeadline)({
		label: "MS Teams inbound preprocessing",
		timeoutMs: MSTEAMS_INBOUND_ENRICHMENT_TIMEOUT_MS
	});
}
function createMSTeamsInboundMediaDeadline() {
	return (0, provider_http_exports.createProviderOperationDeadline)({
		label: "MS Teams inbound media",
		timeoutMs: MSTEAMS_INBOUND_MEDIA_TIMEOUT_MS
	});
}
function resolveMSTeamsRequestTimeoutMs(deadline) {
	return deadline ? (0, provider_http_exports.resolveProviderOperationTimeoutMs)({
		deadline,
		defaultTimeoutMs: deadline.timeoutMs ?? 3e4
	}) : MSTEAMS_REQUEST_TIMEOUT_MS;
}
async function withMSTeamsRequestDeadline(params) {
	const timeoutMs = resolveMSTeamsRequestTimeoutMs(params.deadline);
	return await (0, openclaw_plugin_sdk_text_utility_runtime.withTimeout)(params.work(), timeoutMs, params.label);
}
function resolveMSTeamsSharePointUploadTimeoutMs(sizeInBytes) {
	const transferBudgetMs = Math.ceil(sizeInBytes / MSTEAMS_SHAREPOINT_UPLOAD_MIN_BYTES_PER_SECOND * 1e3);
	return (0, openclaw_plugin_sdk_number_runtime.resolveTimerTimeoutMs)(MSTEAMS_SHAREPOINT_UPLOAD_BASE_TIMEOUT_MS + transferBudgetMs, MSTEAMS_SHAREPOINT_UPLOAD_BASE_TIMEOUT_MS, 1);
}
function createMSTeamsRequestTimeoutError(label, timeoutMs) {
	const error = /* @__PURE__ */ new Error(`${label} timed out after ${timeoutMs}ms`);
	error.name = "TimeoutError";
	return error;
}
async function withMSTeamsAbortableRequestTimeout(params) {
	const controller = new AbortController();
	const timeoutMs = (0, openclaw_plugin_sdk_number_runtime.resolveTimerTimeoutMs)(params.timeoutMs, MSTEAMS_REQUEST_TIMEOUT_MS, 1);
	const work = Promise.resolve().then(() => params.work(controller.signal));
	try {
		return await (0, openclaw_plugin_sdk_text_utility_runtime.withTimeout)(work, timeoutMs, { createError: () => createMSTeamsRequestTimeoutError(params.label, timeoutMs) });
	} catch (error) {
		controller.abort(error);
		throw error;
	}
}
// extensions/msteams/src/attachments/shared.ts
const DEFAULT_MEDIA_HOST_ALLOWLIST = [
	...GRAPH_HOSTS,
	...SHAREPOINT_HOSTS,
	"1drv.ms",
	"onedrive.com",
	"teams.microsoft.com",
	"teams.cdn.office.net",
	"statics.teams.cdn.office.net",
	"office.com",
	"office.net",
	"asm.skype.com",
	"ams.skype.com",
	"media.ams.skype.com",
	"trafficmanager.net",
	"botframework.azure.cn",
	"blob.core.windows.net",
	"azureedge.net",
	"microsoft.com"
];
const PUBLIC_MEDIA_AUTH_HOSTS = resolveMSTeamsMediaAuthHosts({
	botScope: "https://api.botframework.com/.default",
	graphScope: "https://graph.microsoft.com/.default"
});
const PUBLIC_GRAPH_ORIGIN = "https://graph.microsoft.com";
function resolveGraphOrigin(tokenProvider) {
	return tokenProvider?.graphOrigin ?? "https://graph.microsoft.com";
}
const GRAPH_SHARED_LINK_HOST_SUFFIXES = [
	...SHAREPOINT_HOSTS.map((host) => `.${host}`),
	"1drv.ms",
	"onedrive.live.com",
	"onedrive.com"
];
function isGraphSharedLinkUrl(url) {
	const parsed = URL.parse(url);
	if (!parsed) return false;
	const host = (0, openclaw_plugin_sdk_string_coerce_runtime.normalizeLowercaseStringOrEmpty)(parsed.hostname);
	if (parsed.protocol !== "https:" || !host) return false;
	return GRAPH_SHARED_LINK_HOST_SUFFIXES.some((suffix) => host === suffix || host.endsWith(suffix.startsWith(".") ? suffix : `.${suffix}`));
}
function encodeGraphShareId(url) {
	return `u!${node_buffer.Buffer.from(url, "utf8").toString("base64url")}`;
}
function tryBuildGraphSharesUrlForSharedLink(url, graphOrigin) {
	if (!isGraphSharedLinkUrl(url)) return;
	return `${graphOrigin}/v1.0/shares/${encodeGraphShareId(url)}/driveItem/content`;
}
const GRAPH_ATTACHMENT_PATH_PATTERNS = [/^\/(?:v1\.0|beta)\/shares\/[^/]+\/driveItem\/content$/, /^\/(?:v1\.0|beta)\/(?:chats\/[^/]+|teams\/[^/]+\/channels\/[^/]+)\/messages\/[^/]+(?:\/replies\/[^/]+)?\/hostedContents\/[^/]+\/\$value$/];
function isGraphTokenAllowedForAttachmentUrl(url) {
	const parsed = URL.parse(url);
	if (!parsed) return false;
	if (!isGraphHost((0, openclaw_plugin_sdk_string_coerce_runtime.normalizeLowercaseStringOrEmpty)(parsed.hostname))) return true;
	return GRAPH_ATTACHMENT_PATH_PATTERNS.some((pattern) => pattern.test(parsed.pathname));
}
function resolveRetainedAuthorizationRedirectHostnameAllowlist(input) {
	if (!input) return;
	if (input.includes("*")) return ["*"];
	return (0, openclaw_plugin_sdk_ssrf_policy.buildHostnameAllowlistPolicyFromSuffixAllowlist)(input)?.hostnameAllowlist;
}
function resolveAttachmentFetchPolicy(params) {
	return {
		allowHosts: (0, openclaw_plugin_sdk_ssrf_policy.normalizeHostnameSuffixAllowlist)(params?.allowHosts, DEFAULT_MEDIA_HOST_ALLOWLIST),
		authAllowHosts: (0, openclaw_plugin_sdk_ssrf_policy.normalizeHostnameSuffixAllowlist)(params?.authAllowHosts, params?.tokenProvider?.mediaAuthHosts ?? PUBLIC_MEDIA_AUTH_HOSTS)
	};
}
function applyAuthorizationHeaderForUrl(params) {
	if (params.bearerToken && (0, openclaw_plugin_sdk_ssrf_policy.isHttpsUrlAllowedByHostnameSuffixAllowlist)(params.url, params.authAllowHosts)) params.headers.set("Authorization", `Bearer ${params.bearerToken}`);
	else params.headers.delete("Authorization");
}
const MAX_SAFE_REDIRECTS = 5;
async function safeFetchWithPolicy(params) {
	const { allowHosts, authAllowHosts } = params.policy;
	const currentHeaders = new Headers(params.requestInit?.headers);
	const currentUrl = params.url;
	if (!(0, openclaw_plugin_sdk_ssrf_policy.isHttpsUrlAllowedByHostnameSuffixAllowlist)(currentUrl, allowHosts)) throw new Error(`Initial download URL blocked: ${currentUrl}`);
	if (currentHeaders.has("authorization") && !(0, openclaw_plugin_sdk_ssrf_policy.isHttpsUrlAllowedByHostnameSuffixAllowlist)(currentUrl, authAllowHosts)) currentHeaders.delete("authorization");
	const lookupFn = async (hostname) => {
		const resolved = await params.resolveFn(hostname);
		return [{
			...resolved,
			family: resolved.address.includes(":") ? 6 : 4
		}];
	};
	const guarded = await (0, openclaw_plugin_sdk_ssrf_runtime.fetchWithSsrFGuard)({
		url: currentUrl,
		init: {
			...params.requestInit,
			headers: currentHeaders
		},
		maxRedirects: MAX_SAFE_REDIRECTS,
		requireHttps: true,
		policy: (0, openclaw_plugin_sdk_ssrf_policy.buildHostnameAllowlistPolicyFromSuffixAllowlist)(allowHosts),
		lookupFn,
		retainAuthorizationRedirectHostnameAllowlist: resolveRetainedAuthorizationRedirectHostnameAllowlist(authAllowHosts),
		auditContext: "msteams.attachment",
		timeoutMs: params.timeoutMs ?? 3e4
	});
	return (0, openclaw_plugin_sdk_fetch_runtime.responseWithRelease)(guarded.response, guarded.release);
}
// extensions/msteams/src/cloud.ts
const DEFAULT_MSTEAMS_CLOUD = "Public";
const PUBLIC_MSTEAMS_SERVICE_HOST = "smba.trafficmanager.net";
const PUBLIC_MSTEAMS_SERVICE_URL = `https://${PUBLIC_MSTEAMS_SERVICE_HOST}/teams`;
const CHINA_BOT_FRAMEWORK_SERVICE_HOST = "botframework.azure.cn";
function normalizeOptionalServiceUrl(value) {
	const trimmed = value?.trim();
	const parsed = trimmed ? URL.parse(trimmed) : null;
	if (!parsed) return null;
	parsed.hash = "";
	parsed.search = "";
	parsed.pathname = parsed.pathname.replace(/\/+$/, "");
	return {
		value: parsed.toString().replace(/\/+$/, ""),
		host: parsed.hostname.toLowerCase()
	};
}
function resolveMSTeamsSdkCloudOptions(cfg) {
	const cloud = cfg?.cloud ?? DEFAULT_MSTEAMS_CLOUD;
	const serviceUrl = cfg?.serviceUrl?.trim();
	if (cloud !== "Public" && cloud !== "China" && !serviceUrl) throw new Error(`channels.msteams.cloud=${cloud} requires channels.msteams.serviceUrl so SDK proactive operations use the matching Teams Bot Connector endpoint.`);
	return {
		cloud,
		...serviceUrl ? { serviceUrl } : {}
	};
}
function isChinaBotFrameworkServiceHost(host) {
	return host === CHINA_BOT_FRAMEWORK_SERVICE_HOST || host.endsWith(`.${CHINA_BOT_FRAMEWORK_SERVICE_HOST}`);
}
function validateMSTeamsProactiveServiceUrlBoundary(params) {
	const configured = normalizeOptionalServiceUrl(params.configuredServiceUrl);
	if (params.cloud !== "Public" && params.cloud !== "China" && !configured) throw new Error(`msteams proactive send blocked for ${params.conversationId}: channels.msteams.cloud=${params.cloud} requires channels.msteams.serviceUrl so SDK proactive operations use the matching Teams Bot Connector endpoint.`);
	if (params.cloud === "China" && configured && !isChinaBotFrameworkServiceHost(configured.host)) throw new Error(`msteams proactive send blocked for ${params.conversationId}: configured Teams serviceUrl (${configured.value}) is not a Microsoft Teams China Bot Framework channel endpoint.`);
	if (params.cloud !== "China" && configured && isChinaBotFrameworkServiceHost(configured.host)) throw new Error(`msteams proactive send blocked for ${params.conversationId}: configured Teams serviceUrl (${configured.value}) requires channels.msteams.cloud=China.`);
	const stored = normalizeOptionalServiceUrl(params.storedServiceUrl);
	if (!stored) throw new Error(`msteams proactive send blocked for ${params.conversationId}: stored conversation reference is missing a valid serviceUrl. Ask the bot to receive a new Teams message in this conversation, then retry.`);
	if (configured) {
		if (stored.host !== configured.host) throw new Error(`msteams proactive send blocked for ${params.conversationId}: stored conversation serviceUrl (${stored.value}) does not match configured Teams SDK serviceUrl host (${configured.host}). Set channels.msteams.cloud/channels.msteams.serviceUrl for the Teams cloud that owns this conversation, or refresh the stored conversation by receiving a new message.`);
		return;
	}
	if (params.cloud === "China") {
		if (!isChinaBotFrameworkServiceHost(stored.host)) throw new Error(`msteams proactive send blocked for ${params.conversationId}: stored conversation serviceUrl (${stored.value}) is not a Microsoft Teams China Bot Framework channel endpoint. Use a conversation reference received from the China/21Vianet Teams cloud.`);
		return;
	}
	if (isChinaBotFrameworkServiceHost(stored.host)) throw new Error(`msteams proactive send blocked for ${params.conversationId}: stored conversation serviceUrl (${stored.value}) requires channels.msteams.cloud=China.`);
	if (stored.host !== PUBLIC_MSTEAMS_SERVICE_HOST) throw new Error(`msteams proactive send blocked for ${params.conversationId}: stored conversation serviceUrl (${stored.value}) is not a Microsoft Teams public-cloud Bot Connector endpoint. Set channels.msteams.cloud and channels.msteams.serviceUrl for the supported Teams cloud that owns this conversation.`);
}
// extensions/msteams/src/send-handoff.ts
const connectorHandoff = new node_async_hooks.AsyncLocalStorage();
function notDispatched(error) {
	return error instanceof openclaw_plugin_sdk_error_runtime.PlatformMessageNotDispatchedError ? error : new openclaw_plugin_sdk_error_runtime.PlatformMessageNotDispatchedError(error instanceof Error ? error.message : "Teams delivery authority closed", {
		cause: error,
		retryable: false
	});
}
function assertMSTeamsSendHandoff(handoff) {
	try {
		handoff?.assertDirectAdapterHandoff?.();
	} catch (error) {
		throw notDispatched(error);
	}
}
function withMSTeamsConnectorHandoff(handoff, send) {
	const current = handoff.assertDirectAdapterHandoff || handoff.onPlatformSendDispatch ? handoff : connectorHandoff.getStore() ?? handoff;
	return connectorHandoff.run(current, () => send(current));
}
async function prepareMSTeamsConnectorRequest() {
	const handoff = connectorHandoff.getStore();
	if (!handoff) return;
	const assertCurrent = handoff.assertDirectAdapterHandoff ? () => assertMSTeamsSendHandoff(handoff) : void 0;
	assertCurrent?.();
	try {
		await handoff.onPlatformSendDispatch?.();
	} catch (error) {
		throw notDispatched(error);
	}
	return assertCurrent;
}
const msteamsConnectorEffectMiddleware = { invoke: (_context, next) => (0, openclaw_plugin_sdk_fetch_runtime.captureEffectAuthority)().initiate(next) };
const msteamsConnectorHandoffInterceptor = { request: async ({ config }) => {
	const assertCurrent = await prepareMSTeamsConnectorRequest();
	if (!assertCurrent) return config;
	const transforms = config.transformRequest;
	config.transformRequest = [...Array.isArray(transforms) ? transforms : transforms ? [transforms] : [], (data) => {
		assertCurrent();
		return data;
	}];
	const beforeRedirect = config.beforeRedirect;
	config.beforeRedirect = (...args) => {
		beforeRedirect?.(...args);
		assertCurrent();
	};
	return config;
} };
// extensions/msteams/src/qa/private-runtime.ts
const PRIVATE_QA_BUILD_ENV = "OPENCLAW_BUILD_PRIVATE_QA";
const PRIVATE_QA_NONCE_HEADER = "x-openclaw-msteams-qa-nonce";
const PRIVATE_QA_RUNTIME_SYMBOL = Symbol.for("openclaw.msteams.privateQaRuntime");
function createPrivateQaClientOptions(connectorUrl, nonce) {
	const request = async (config) => {
		const sourceUrl = new URL(config.url ?? "", "https://smba.trafficmanager.net");
		const targetUrl = new URL(`${sourceUrl.pathname}${sourceUrl.search}`, connectorUrl);
		const headers = new Headers();
		for (const [key, value] of Object.entries(config.headers ?? {})) if (value != null) headers.set(key, String(value));
		headers.set(PRIVATE_QA_NONCE_HEADER, nonce);
		const method = String(config.method ?? "GET").toUpperCase();
		const assertCurrent = await prepareMSTeamsConnectorRequest();
		const { response, release } = await (0, openclaw_plugin_sdk_ssrf_runtime.fetchWithSsrFGuard)({
			url: targetUrl.toString(),
			init: {
				method,
				headers,
				body: method === "GET" || method === "HEAD" || config.data == null ? void 0 : typeof config.data === "string" ? config.data : JSON.stringify(config.data)
			},
			policy: (0, openclaw_plugin_sdk_ssrf_runtime.ssrfPolicyFromHttpBaseUrlAllowedOrigin)(targetUrl.toString()),
			maxRedirects: 0,
			auditContext: "msteams-private-qa-connector",
			beforeRequest: assertCurrent
		});
		try {
			const text = await response.text();
			const data = text ? JSON.parse(text) : void 0;
			if (!response.ok) throw Object.assign(/* @__PURE__ */ new Error(`Microsoft Teams private QA connector returned HTTP ${response.status}`), { statusCode: response.status });
			return {
				data,
				status: response.status,
				statusText: response.statusText,
				headers: Object.fromEntries(response.headers),
				config
			};
		} finally {
			await release();
		}
	};
	return { interceptors: [{ request: ({ config }) => {
		config.adapter = request;
		return config;
	} }] };
}
function resolveMSTeamsPrivateQaRuntime(env = process.env, bootstrap = globalThis[PRIVATE_QA_RUNTIME_SYMBOL]) {
	if (!bootstrap) return;
	if (env[PRIVATE_QA_BUILD_ENV] !== "1") throw new Error("Microsoft Teams private QA runtime requires OPENCLAW_BUILD_PRIVATE_QA=1");
	const connectorUrl = bootstrap.connectorUrl?.trim();
	const nonce = bootstrap.nonce?.trim();
	const botToken = bootstrap.botToken?.trim();
	if (!connectorUrl || !nonce || !botToken) throw new Error("Microsoft Teams private QA bootstrap requires connector URL, nonce, and bot token");
	const parsedConnectorUrl = new URL(connectorUrl);
	if (parsedConnectorUrl.protocol !== "http:" || parsedConnectorUrl.hostname !== "127.0.0.1" && parsedConnectorUrl.hostname !== "localhost") throw new Error("Microsoft Teams private QA connector must use loopback HTTP");
	return {
		client: createPrivateQaClientOptions(parsedConnectorUrl.toString(), nonce),
		skipAuth: true,
		token: async () => botToken
	};
}
// extensions/msteams/src/user-agent.ts
let cachedUserAgent;
function resolveTeamsSdkVersion() {
	try {
		return (0, node_module.createRequire)(require("url").pathToFileURL(__filename).href)("@microsoft/teams.apps/package.json").version ?? "unknown";
	} catch {
		return "unknown";
	}
}
function resolveOpenClawVersion() {
	try {
		return require_runtime.getMSTeamsRuntime().version;
	} catch {
		return "unknown";
	}
}
function buildUserAgent() {
	if (cachedUserAgent) return cachedUserAgent;
	cachedUserAgent = `teams.ts[apps]/${resolveTeamsSdkVersion()} OpenClaw/${resolveOpenClawVersion()}`;
	return cachedUserAgent;
}
function buildOpenClawUserAgentFragment() {
	return `OpenClaw/${resolveOpenClawVersion()}`;
}
function ensureUserAgentHeader(headers) {
	const nextHeaders = new Headers(headers);
	if (!nextHeaders.has("User-Agent")) nextHeaders.set("User-Agent", buildUserAgent());
	return nextHeaders;
}
// extensions/msteams/src/sdk.ts
const loadAzureIdentity = (0, openclaw_plugin_sdk_lazy_runtime.createLazyRuntimeModule)(() => import("@azure/identity"));
const loadSdkModules = (0, openclaw_plugin_sdk_lazy_runtime.createLazyRuntimeModule)(() => Promise.all([import("@microsoft/teams.apps"), import("@microsoft/teams.api")]).then(([apps, api]) => ({
	App: apps.App,
	ExpressAdapter: apps.ExpressAdapter,
	cloudFromName: api.cloudFromName
})));
async function createMSTeamsExpressAdapter(serverOrApp) {
	const { ExpressAdapter } = await loadSdkModules();
	return new ExpressAdapter(serverOrApp);
}
async function loadMSTeamsSdkWithAuth(creds, options) {
	const { App, cloudFromName } = await loadSdkModules();
	const privateQaRuntime = resolveMSTeamsPrivateQaRuntime();
	const cloud = options?.cloud ?? "Public";
	const serviceUrl = options?.serviceUrl ? require_bot_framework_service_url.normalizeBotFrameworkServiceUrl(options.serviceUrl) : void 0;
	const appOptions = {
		client: privateQaRuntime?.client ?? options?.httpClient ?? {
			headers: { "User-Agent": buildOpenClawUserAgentFragment() },
			timeout: 3e4,
			interceptors: [msteamsConnectorHandoffInterceptor],
			middlewares: [msteamsConnectorEffectMiddleware]
		},
		...privateQaRuntime ? {
			clientSecret: "",
			skipAuth: privateQaRuntime.skipAuth,
			token: privateQaRuntime.token
		} : {},
		...options?.httpServerAdapter ? { httpServerAdapter: options.httpServerAdapter } : {},
		...options?.messagingEndpoint ? { messagingEndpoint: options.messagingEndpoint } : {},
		cloud: cloudFromName(cloud),
		...serviceUrl ? { serviceUrl } : {},
		...options?.oauthDefaultConnectionName ? { oauth: { defaultConnectionName: options.oauthDefaultConnectionName } } : {}
	};
	const createApp = (auth) => ({ app: new App({
		clientId: creds.appId,
		tenantId: creds.tenantId,
		...auth,
		...appOptions
	}) });
	if (creds.type !== "federated") return createApp({ clientSecret: creds.appPassword });
	appOptions.clientSecret = "";
	if (creds.useManagedIdentity) return createApp({ managedIdentityClientId: creds.managedIdentityClientId ?? "system" });
	if (!creds.certificatePath) throw new Error("Federated credentials require either a certificate path or managed identity.");
	let privateKey;
	try {
		privateKey = await (0, openclaw_plugin_sdk_secret_file.readSecretFile)(creds.certificatePath, "Microsoft Teams certificate");
	} catch {
		throw new Error("Failed to read certificate file: the configured credential is unavailable.");
	}
	let credentialPromise = null;
	const tokenProvider = async (scope) => {
		const token = await (await (credentialPromise ??= loadAzureIdentity().then((az) => new az.ClientCertificateCredential(creds.tenantId, creds.appId, { certificate: privateKey })))).getToken(scope);
		if (!token?.token) throw new Error("Failed to acquire token via certificate credential.");
		return token.token;
	};
	return createApp({ token: tokenProvider });
}
function createMSTeamsTokenProvider(app) {
	const graphScope = app.cloud?.graphScope ?? "https://graph.microsoft.com/.default";
	const botScope = app.cloud?.botScope ?? "https://api.botframework.com/.default";
	return {
		graphOrigin: new URL(graphScope).origin,
		mediaAuthHosts: resolveMSTeamsMediaAuthHosts({
			botScope,
			graphScope
		}),
		async getAccessToken(scope) {
			if (scope.includes("graph.microsoft.com") || scope.includes("graph.microsoft.us") || scope.includes("microsoftgraph.chinacloudapi.cn")) {
				if (graphScope.includes("microsoftgraph.chinacloudapi.cn")) throw new Error("Microsoft Teams Graph operations are not supported for channels.msteams.cloud=China until Graph requests are routed through the Azure China Graph endpoint.");
				return (await app.tokenProvider.getAppToken(graphScope, app.credentials?.tenantId || "common"))?.toString() ?? "";
			}
			return (await app.tokenProvider.getAppToken(botScope))?.toString() ?? "";
		}
	};
}
// extensions/msteams/src/oauth.shared.ts
const MSTEAMS_OAUTH_REDIRECT_URI = "http://localhost:8086/oauth2callback";
const MSTEAMS_DEFAULT_TOKEN_FETCH_TIMEOUT_MS = 1e4;
const MSTEAMS_DEFAULT_DELEGATED_SCOPES = [
	"ChatMessage.Send",
	"ChannelMessage.Send",
	"Chat.ReadWrite",
	"offline_access"
];
function buildMSTeamsAuthEndpoint(tenantId) {
	return `https://login.microsoftonline.com/${encodeURIComponent(tenantId)}/oauth2/v2.0/authorize`;
}
function buildMSTeamsTokenEndpoint(tenantId) {
	return `https://login.microsoftonline.com/${encodeURIComponent(tenantId)}/oauth2/v2.0/token`;
}
// extensions/msteams/src/oauth.token.ts
const EXPIRY_BUFFER_MS = 3e5;
function parseMSTeamsTokenResponse(data, failureLabel) {
	if (!(0, openclaw_plugin_sdk_string_coerce_runtime.isRecord)(data)) throw new Error(`MSTeams ${failureLabel} failed: invalid token response fields`);
	const expiresAt = (0, openclaw_plugin_sdk_number_runtime.resolveExpiresAtMsFromDurationSeconds)(data.expires_in, { bufferMs: EXPIRY_BUFFER_MS });
	if (typeof data.access_token !== "string" || !data.access_token || expiresAt === void 0 || data.refresh_token !== void 0 && (typeof data.refresh_token !== "string" || !data.refresh_token) || data.scope !== void 0 && typeof data.scope !== "string") throw new Error(`MSTeams ${failureLabel} failed: invalid token response fields`);
	return {
		access_token: data.access_token,
		refresh_token: data.refresh_token,
		expiresAt,
		scope: data.scope
	};
}
async function fetchMSTeamsTokens(params) {
	let dispatched = false;
	const { response, release } = await (0, openclaw_plugin_sdk_ssrf_runtime.fetchWithSsrFGuard)({
		beforeRequest: () => {
			dispatched = true;
		},
		url: params.tokenUrl,
		init: {
			method: "POST",
			headers: {
				"Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
				Accept: "application/json"
			},
			body: params.body,
			signal: AbortSignal.timeout(MSTEAMS_DEFAULT_TOKEN_FETCH_TIMEOUT_MS)
		},
		auditContext: params.auditContext
	}).catch((cause) => {
		if (!params.refresh) throw cause;
		throw (0, openclaw_plugin_sdk_provider_oauth_runtime.createOAuthRefreshError)("MSTeams refresh transport failed", dispatched ? {
			version: 1,
			phase: "token-response",
			outcome: "unchanged",
			recovery: {
				kind: "later",
				evidence: "documented-reusable-grant"
			}
		} : {
			version: 1,
			phase: "before-dispatch",
			outcome: "not-attempted",
			recovery: {
				kind: "later",
				evidence: "dispatch-not-started"
			}
		}, { cause });
	});
	try {
		if (!response.ok && !params.refresh) throw await (0, provider_http_exports.createProviderHttpError)(response, `MSTeams ${params.failureLabel} failed`);
		let data;
		try {
			data = await (0, provider_http_exports.readProviderJsonResponse)(response, `MSTeams ${params.failureLabel} failed`);
		} catch (cause) {
			if (!params.refresh) throw cause;
			if (!response.ok) throw (0, openclaw_plugin_sdk_provider_oauth_runtime.createOAuthRefreshResponseError)("MSTeams token refresh", response.status, void 0, "documented-reusable-grant");
			throw (0, openclaw_plugin_sdk_provider_oauth_runtime.createOAuthRefreshError)("MSTeams refresh response could not be read", {
				version: 1,
				phase: "token-response",
				outcome: "unchanged",
				recovery: {
					kind: "later",
					evidence: "documented-reusable-grant"
				}
			}, { cause });
		}
		if (params.refresh && (!response.ok || (0, openclaw_plugin_sdk_provider_oauth_runtime.readOAuthRefreshErrorReason)(data))) throw (0, openclaw_plugin_sdk_provider_oauth_runtime.createOAuthRefreshResponseError)("MSTeams token refresh", response.status, data, "documented-reusable-grant");
		try {
			return parseMSTeamsTokenResponse(data, params.failureLabel);
		} catch (cause) {
			if (!params.refresh) throw cause;
			throw (0, openclaw_plugin_sdk_provider_oauth_runtime.createOAuthRefreshError)("MSTeams refresh response fields are invalid", {
				version: 1,
				phase: "after-token-response",
				outcome: "unknown",
				status: response.status
			}, { cause });
		}
	} finally {
		await release();
	}
}
async function requestMSTeamsDelegatedTokens(params) {
	const scopes = params.scopes ?? MSTEAMS_DEFAULT_DELEGATED_SCOPES;
	const body = new URLSearchParams({
		client_id: params.clientId,
		client_secret: params.clientSecret,
		grant_type: params.grantType,
		scope: scopes.join(" "),
		...params.values
	});
	const data = await fetchMSTeamsTokens({
		tokenUrl: buildMSTeamsTokenEndpoint(params.tenantId),
		body,
		auditContext: params.auditContext,
		failureLabel: params.failureLabel,
		refresh: params.grantType === "refresh_token"
	});
	return {
		accessToken: data.access_token,
		refreshToken: params.resolveRefreshToken(data),
		expiresAt: data.expiresAt,
		scopes: data.scope ? data.scope.split(" ") : [...scopes]
	};
}
async function exchangeMSTeamsCodeForTokens(params) {
	return await requestMSTeamsDelegatedTokens({
		tenantId: params.tenantId,
		clientId: params.clientId,
		clientSecret: params.clientSecret,
		grantType: "authorization_code",
		values: {
			code: params.code,
			redirect_uri: MSTEAMS_OAUTH_REDIRECT_URI,
			code_verifier: params.verifier
		},
		auditContext: "msteams-oauth-token-exchange",
		failureLabel: "token exchange",
		resolveRefreshToken: (data) => {
			if (!data.refresh_token) throw new Error("No refresh token received from Azure AD. Please try again.");
			return data.refresh_token;
		}
	});
}
async function refreshMSTeamsDelegatedTokens(params) {
	return await requestMSTeamsDelegatedTokens({
		tenantId: params.tenantId,
		clientId: params.clientId,
		clientSecret: params.clientSecret,
		grantType: "refresh_token",
		scopes: params.scopes,
		values: { refresh_token: params.refreshToken },
		auditContext: "msteams-oauth-token-refresh",
		failureLabel: "token refresh",
		resolveRefreshToken: (data) => data.refresh_token ?? params.refreshToken
	});
}
// extensions/msteams/src/token.ts
const refreshes = /* @__PURE__ */ new WeakMap();
async function resolveDelegatedAccessToken(params) {
	const runtime = require_runtime.getMSTeamsRuntime();
	const callerKey = (0, node_crypto.createHash)("sha256").update(JSON.stringify([
		runtime.state.resolveStateDir(),
		require_delegated_state.resolveMSTeamsAccountStateNamespace("delegated-token", params.accountId),
		params.tenantId,
		params.clientId,
		params.clientSecret
	])).digest("hex");
	const state = await require_delegated_state.loadMSTeamsDelegatedTokenState(params.accountId);
	const tokens = require_delegated_state.normalizeMSTeamsDelegatedTokens(state);
	const active = refreshes.get(runtime) ?? /* @__PURE__ */ new Map();
	refreshes.set(runtime, active);
	if (state && "refreshClaim" in state && state.callerKey === callerKey) {
		const pending = active.get(state.requestKey);
		if (pending) return await pending;
	}
	if (!tokens) return state && "refreshClaim" in state && state.callerKey === callerKey ? await active.get(state.requestKey) : void 0;
	if ((0, openclaw_plugin_sdk_number_runtime.isFutureDateTimestampMs)(tokens.expiresAt)) return tokens.accessToken;
	const key = (0, node_crypto.createHash)("sha256").update(JSON.stringify([callerKey, tokens])).digest("hex");
	const pending = active.get(key);
	if (pending) return await pending;
	const task = (async () => {
		try {
			const claim = await require_delegated_state.claimMSTeamsDelegatedTokenRefresh(tokens, key, callerKey, params.accountId);
			if (!claim) return;
			let refreshed;
			try {
				if (require_runtime.getMSTeamsRuntime() !== runtime) throw (0, openclaw_plugin_sdk_provider_oauth_runtime.createOAuthRefreshError)("Microsoft Teams token owner changed before refresh dispatch", {
					version: 1,
					phase: "before-dispatch",
					outcome: "not-attempted",
					recovery: {
						kind: "later",
						evidence: "dispatch-not-started"
					}
				});
				refreshed = await refreshMSTeamsDelegatedTokens({
					...params,
					refreshToken: tokens.refreshToken,
					scopes: tokens.scopes
				});
			} catch (error) {
				if ((0, openclaw_plugin_sdk_provider_oauth_runtime.isRecoverableOAuthRefreshFailure)(error)) await claim.settle(tokens);
				else await claim.reject();
				return;
			}
			return await claim.settle({
				...tokens,
				...refreshed
			}) ? refreshed.accessToken : void 0;
		} catch {
			return;
		}
	})();
	active.set(key, task);
	try {
		return await task;
	} finally {
		if (active.get(key) === task) active.delete(key);
	}
}
// extensions/msteams/src/graph.ts
const graphRequestCurrentness = new node_async_hooks.AsyncLocalStorage();
function runWithMSTeamsGraphRequestCurrentness(assertCurrent, work) {
	assertCurrent?.();
	return graphRequestCurrentness.run(assertCurrent, work);
}
function captureGraphRequestCurrentness(assertReadAuthority) {
	const assertCurrent = graphRequestCurrentness.getStore();
	if (!assertCurrent) return assertReadAuthority;
	return () => {
		assertReadAuthority?.();
		assertCurrent();
	};
}
function escapeOData(value) {
	return value.replace(/'/g, "''");
}
async function requestGraph(params) {
	const assertReadAuthority = (0, openclaw_plugin_sdk_fetch_runtime.captureChannelReadAuthority)();
	const assertRequestCurrent = captureGraphRequestCurrentness(assertReadAuthority);
	assertRequestCurrent?.();
	const hasBody = params.body !== void 0;
	const url = params.absoluteUrl ?? `${params.token.origin}/${params.beta ? "beta" : "v1.0"}${params.path}`;
	const { response, release } = await (0, openclaw_plugin_sdk_ssrf_runtime.fetchWithSsrFGuard)({
		url,
		init: {
			method: params.method,
			headers: {
				"User-Agent": buildUserAgent(),
				Authorization: `Bearer ${params.token.accessToken}`,
				...hasBody ? { "Content-Type": "application/json" } : {},
				...params.headers
			},
			body: hasBody ? JSON.stringify(params.body) : void 0
		},
		auditContext: params.absoluteUrl ? "msteams.graph.absolute" : "msteams.graph",
		timeoutMs: resolveMSTeamsRequestTimeoutMs(params.deadline),
		beforeRequest: assertRequestCurrent
	});
	let releaseInFinally = true;
	try {
		assertReadAuthority?.();
		if (!response.ok) throw await (0, provider_http_exports.createProviderHttpError)(response, `${params.errorPrefix ?? "Graph"} ${params.path} failed`);
		releaseInFinally = false;
		return (0, openclaw_plugin_sdk_fetch_runtime.responseWithRelease)(response, release);
	} finally {
		if (releaseInFinally) await release();
	}
}
async function readOptionalGraphJson(res, label) {
	if (res.status === 204 || res.headers.get("content-length") === "0") return;
	return await (0, provider_http_exports.readProviderJsonResponse)(res, label);
}
async function mutateGraphJson(params) {
	const errorPrefix = `Graph${params.beta ? " beta" : ""} ${params.method}`;
	return readOptionalGraphJson(await requestGraph({
		token: params.token,
		path: params.path,
		method: params.method,
		body: params.body,
		beta: params.beta,
		errorPrefix
	}), `${errorPrefix} ${params.path} failed`);
}
async function fetchGraphJson(params) {
	const assertReadAuthority = (0, openclaw_plugin_sdk_fetch_runtime.captureChannelReadAuthority)();
	try {
		return await readOptionalGraphJson(await requestGraph({
			token: params.token,
			path: params.path,
			headers: params.headers,
			deadline: params.deadline
		}), `Graph ${params.path} failed`);
	} finally {
		assertReadAuthority?.();
	}
}
async function fetchGraphAbsoluteUrl(params) {
	const assertReadAuthority = (0, openclaw_plugin_sdk_fetch_runtime.captureChannelReadAuthority)();
	try {
		const response = await requestGraph({
			token: params.token,
			path: params.url,
			absoluteUrl: params.url
		});
		return await (0, provider_http_exports.readProviderJsonResponse)(response, `Graph ${params.url} failed`);
	} finally {
		assertReadAuthority?.();
	}
}
async function fetchAllGraphPages(params) {
	const maxPages = params.maxPages ?? 50;
	const items = [];
	let nextPath = params.path;
	for (let page = 0; page < maxPages && nextPath; page++) {
		const res = await fetchGraphJson({
			token: params.token,
			path: nextPath,
			headers: params.headers,
			...params.deadline ? { deadline: params.deadline } : {}
		});
		const pageItems = res.value ?? [];
		const match = params.findOne ? pageItems.find(params.findOne) : void 0;
		if (params.collectItems !== false) items.push(...pageItems);
		if (match) return {
			items,
			truncated: false,
			found: match
		};
		const rawNext = res["@odata.nextLink"];
		if (rawNext) nextPath = rawNext.replace(`${params.token.origin}/v1.0`, "").replace(`${params.token.origin}/beta`, "");
		else nextPath = void 0;
	}
	return {
		items,
		truncated: Boolean(nextPath)
	};
}
async function resolveGraphToken(cfg, options) {
	const assertRequestCurrent = captureGraphRequestCurrentness((0, openclaw_plugin_sdk_fetch_runtime.captureChannelReadAuthority)());
	assertRequestCurrent?.();
	const openClawCfg = cfg;
	const { accountId, config: msteamsCfg, credentials: creds } = resolveMSTeamsRuntimeAccount({
		cfg: openClawCfg,
		accountId: options?.accountId
	});
	if (openClawCfg.channels?.msteams?.enabled === false || msteamsCfg.enabled === false) throw new Error("MS Teams account disabled: " + accountId);
	if (!creds) throw new Error("MS Teams credentials missing");
	if (msteamsCfg?.cloud === "China") throw new Error("Microsoft Teams Graph operations are not supported for channels.msteams.cloud=China until Graph requests are routed through the Azure China Graph endpoint.");
	if (options?.preferDelegated && msteamsCfg?.delegatedAuth?.enabled && creds.type === "secret") {
		const delegated = await resolveDelegatedAccessToken({
			tenantId: creds.tenantId,
			clientId: creds.appId,
			clientSecret: creds.appPassword,
			accountId
		});
		assertRequestCurrent?.();
		if (delegated) return {
			accessToken: delegated,
			origin: PUBLIC_GRAPH_ORIGIN
		};
	}
	const { app } = await loadMSTeamsSdkWithAuth(creds, resolveMSTeamsSdkCloudOptions(msteamsCfg));
	assertRequestCurrent?.();
	const tokenProvider = createMSTeamsTokenProvider(app);
	const accessToken = await withMSTeamsRequestDeadline({
		label: "MS Teams Graph token",
		work: () => tokenProvider.getAccessToken("https://graph.microsoft.com")
	});
	assertRequestCurrent?.();
	if (!accessToken) throw new Error("MS Teams graph token unavailable");
	return {
		accessToken,
		origin: resolveGraphOrigin(tokenProvider)
	};
}
async function listTeamsByNameWithPageInfo(token, query) {
	const filter = `resourceProvisioningOptions/Any(x:x eq 'Team') and startsWith(displayName,'${escapeOData(query)}')`;
	return await fetchAllGraphPages({
		token,
		path: `/groups?$filter=${encodeURIComponent(filter)}&$select=id,displayName`
	});
}
async function deleteGraphRequest(params) {
	await (await requestGraph({
		token: params.token,
		path: params.path,
		method: "DELETE",
		errorPrefix: "Graph DELETE"
	})).body?.cancel().catch(() => void 0);
}
async function listChannelsForTeamWithPageInfo(token, teamId) {
	return await fetchAllGraphPages({
		token,
		path: `/teams/${encodeURIComponent(teamId)}/channels?$select=id,displayName`
	});
}
// extensions/msteams/src/graph-users.ts
async function searchGraphUsers(params) {
	const query = params.query.trim();
	if (!query) return [];
	if (query.includes("@")) {
		const escaped = escapeOData(query);
		const filter = `(mail eq '${escaped}' or userPrincipalName eq '${escaped}')`;
		const path = `/users?$filter=${encodeURIComponent(filter)}&$select=id,displayName,mail,userPrincipalName`;
		return (await fetchGraphJson({
			token: params.token,
			path
		})).value ?? [];
	}
	const top = params.top !== void 0 && params.top > 0 ? params.top : 10;
	const path = `/users?$search=${encodeURIComponent(`"displayName:${query}"`)}&$select=id,displayName,mail,userPrincipalName&$top=${top}`;
	return (await fetchGraphJson({
		token: params.token,
		path,
		headers: { ConsistencyLevel: "eventual" }
	})).value ?? [];
}
async function findGraphUsersByExactIdentity(params) {
	const query = params.query.trim();
	if (!query) return {
		items: [],
		truncated: false
	};
	const escaped = escapeOData(query);
	const filter = `(displayName eq '${escaped}' or mail eq '${escaped}' or userPrincipalName eq '${escaped}')`;
	const path = `/users?$filter=${encodeURIComponent(filter)}&\$select=id,displayName,mail,userPrincipalName`;
	return await fetchAllGraphPages({
		token: params.token,
		path
	});
}
// extensions/msteams/src/inbound.ts
function htmlCommandSourceToPlainText(source) {
	let result = (0, openclaw_plugin_sdk_channel_inbound.replaceChannelCommandSource)(source, /<[^>]*>/g, () => " ");
	result = (0, openclaw_plugin_sdk_channel_inbound.replaceChannelCommandSource)(result, /&(?:#[xX][\da-fA-F]+;?|#\d+;?|[A-Za-z][A-Za-z\d]*;?)/g, (match) => (0, openclaw_plugin_sdk_html_entity_runtime.decodeHtmlEntities)(match[0]));
	result = (0, openclaw_plugin_sdk_channel_inbound.replaceChannelCommandSource)(result, /\u00a0/g, () => " ");
	return (0, openclaw_plugin_sdk_channel_inbound.trimChannelCommandSource)((0, openclaw_plugin_sdk_channel_inbound.replaceChannelCommandSource)(result, /\s+/g, () => " "));
}
function htmlToPlainText(html) {
	return htmlCommandSourceToPlainText((0, openclaw_plugin_sdk_channel_inbound.createChannelCommandSource)(html)).text;
}
function findParagraphContent(html, attribute) {
	const attributes = Array.from(html.matchAll(attribute), (match) => ({
		start: match.index,
		end: match.index + match[0].length
	}));
	let nextAttribute = 0;
	let tagEnd = -1;
	for (const open of html.matchAll(/<p/gi)) {
		const afterOpen = open.index + open[0].length;
		if (tagEnd < afterOpen) {
			tagEnd = html.indexOf(">", afterOpen);
			if (tagEnd < 0) return;
		}
		while (nextAttribute < attributes.length && attributes[nextAttribute].start < afterOpen) nextAttribute += 1;
		const match = attributes[nextAttribute];
		if (match && match.end <= tagEnd) {
			const close = /<\/p>/gi;
			close.lastIndex = tagEnd + 1;
			const closeMatch = close.exec(html);
			return closeMatch ? html.slice(tagEnd + 1, closeMatch.index) : void 0;
		}
	}
}
function extractMSTeamsQuoteInfo(attachments) {
	for (const att of attachments) {
		let content = "";
		if (typeof att.content === "string") content = att.content;
		else if (typeof att.content === "object" && att.content !== null) {
			const record = att.content;
			content = typeof record.text === "string" ? record.text : typeof record.body === "string" ? record.body : "";
		}
		if (!content) continue;
		if (!content.includes("http://schema.skype.com/Reply")) continue;
		const senderMatch = /<strong[^>]*itemprop=["']mri["'][^>]*>(.*?)<\/strong>/i.exec(content);
		const sender = senderMatch?.[1] ? htmlToPlainText(senderMatch[1]) : void 0;
		const bodyHtml = findParagraphContent(content, /itemprop=["']copy["']/gi) ?? findParagraphContent(content, /itemprop=["']preview["']/gi);
		const body = bodyHtml ? htmlToPlainText(bodyHtml) : void 0;
		const id = /<blockquote[^>]*\bitemid=["']([^"']+)["'][^>]*>/is.exec(content)?.[1]?.trim() || void 0;
		if (body) return {
			sender: sender ?? "unknown",
			body,
			...id ? { id } : {}
		};
	}
}
function normalizeMSTeamsConversationId(raw) {
	return raw.split(";")[0] ?? raw;
}
function extractMSTeamsConversationMessageId(raw) {
	if (!raw) return;
	return (/(?:^|;)messageid=([^;]+)/i.exec(raw)?.[1]?.trim() ?? "") || void 0;
}
function parseMSTeamsActivityTimestamp(value) {
	if (!value) return;
	if (value instanceof Date) return value;
	if (typeof value !== "string") return;
	const date = new Date(value);
	return Number.isNaN(date.getTime()) ? void 0 : date;
}
function stripMSTeamsMentionTags(text) {
	return text.replace(/<at[^>]*>.*?<\/at>/gi, "").trim();
}
function normalizeMSTeamsCommandSource(text, activity, options = {}) {
	const normalizeTag = (tag) => tag.trim().replace(/<\/?at\b/gi, (delimiter) => delimiter.toLowerCase());
	const botId = activity.recipient?.id;
	const botMentions = /* @__PURE__ */ new Map();
	for (const entity of activity.entities ?? []) {
		if (entity.type !== "mention" || typeof entity.text !== "string") continue;
		const tag = normalizeTag(entity.text);
		const isBot = Boolean(botId && entity.mentioned?.id === botId);
		botMentions.set(tag, isBot && botMentions.get(tag) !== false);
	}
	return (0, openclaw_plugin_sdk_channel_inbound.trimChannelCommandSource)((0, openclaw_plugin_sdk_channel_inbound.replaceChannelCommandSource)((0, openclaw_plugin_sdk_channel_inbound.createChannelCommandSource)(text), /<at\b[^>]*>([\s\S]*?)<\/at\s*>/gi, (match) => {
		const [tag, label] = match;
		if (botMentions.get(normalizeTag(tag))) return options.preserveHtml ? " " : "";
		const displayName = htmlToPlainText(label);
		const rendered = displayName ? `@${options.preserveHtml ? label : displayName}` : "";
		return (0, openclaw_plugin_sdk_channel_inbound.createChannelCommandSource)(rendered, [{
			start: 0,
			end: rendered.length
		}]);
	}));
}
function wasMSTeamsBotMentioned(activity) {
	const botId = activity.recipient?.id;
	if (!botId) return false;
	return (activity.entities ?? []).some((e) => e.type === "mention" && e.mentioned?.id === botId);
}
// extensions/msteams/src/resolve-allowlist.ts
const MSTEAMS_GROUP_CONVERSATION_ID = /^19:.+@thread\.(?:tacv2|skype|v2)$/i;
const MSTEAMS_UNMATCHABLE_THREAD_ID = "19:openclaw-unresolved-allowlist@thread.unresolved";
function keepConfiguredMSTeamsAllowlistActive(configured, projected) {
	if (!Array.isArray(configured) || configured.every((entry) => !entry?.trim())) return projected;
	return projected && projected.length > 0 ? projected : [MSTEAMS_UNMATCHABLE_THREAD_ID];
}
function findExactMatches(items, query, fields = ["displayName"]) {
	const normalized = (0, openclaw_plugin_sdk_string_coerce_runtime.normalizeLowercaseStringOrEmpty)(query);
	const byId = /* @__PURE__ */ new Map();
	for (const item of items) {
		if (!fields.some((field) => (0, openclaw_plugin_sdk_string_coerce_runtime.normalizeLowercaseStringOrEmpty)(item[field]) === normalized)) continue;
		const id = item.id?.trim();
		if (id && !byId.has(id)) byId.set(id, item);
	}
	return [...byId.values()];
}
function normalizeStaticMSTeamsAllowEntry(raw) {
	const trimmed = raw.trim();
	if (!trimmed) return;
	if (trimmed === "*" || /^accessGroup:/i.test(trimmed)) return trimmed;
	const id = normalizeMSTeamsUserInput(trimmed);
	return /^[0-9a-fA-F-]{16,}$/.test(normalizeMSTeamsUserInput(id)) ? id : void 0;
}
function projectStableMSTeamsAllowlist(entries, allowConversations) {
	if (!entries) return;
	const projected = entries.map((entry) => {
		const stable = normalizeStaticMSTeamsAllowEntry(entry);
		if (stable || !allowConversations) return stable;
		const conversationId = normalizeMSTeamsConversationId(normalizeMSTeamsUserInput(entry));
		return MSTEAMS_GROUP_CONVERSATION_ID.test(conversationId) ? conversationId : void 0;
	}).filter((entry) => Boolean(entry));
	return [...new Map(projected.map((entry) => [allowConversations && MSTEAMS_GROUP_CONVERSATION_ID.test(entry) ? `conversation:${entry}` : (0, openclaw_plugin_sdk_string_coerce_runtime.normalizeLowercaseStringOrEmpty)(entry), entry])).values()];
}
function projectStableMSTeamsUserAllowlist(entries) {
	return projectStableMSTeamsAllowlist(entries, false);
}
function projectStableMSTeamsGroupAllowlist(entries) {
	return projectStableMSTeamsAllowlist(entries, true);
}
function stripProviderPrefix(raw) {
	return raw.replace(/^(msteams|teams):/i, "");
}
function normalizeMSTeamsMessagingTarget(raw) {
	let trimmed = raw.trim();
	if (!trimmed) return;
	trimmed = stripProviderPrefix(trimmed).trim();
	if (/^conversation:/i.test(trimmed)) {
		const id = trimmed.slice(13).trim();
		return id ? `conversation:${id}` : void 0;
	}
	if (/^user:/i.test(trimmed)) {
		const id = trimmed.slice(5).trim();
		return id ? `user:${id}` : void 0;
	}
	return trimmed || void 0;
}
function normalizeMSTeamsUserInput(raw) {
	return stripProviderPrefix(raw).replace(/^(user|conversation):/i, "").trim();
}
function parseMSTeamsConversationId(raw) {
	const trimmed = stripProviderPrefix(raw).trim();
	if (!/^conversation:/i.test(trimmed)) return null;
	return trimmed.slice(13).trim();
}
function looksLikeMSTeamsConversationId(raw) {
	const trimmed = raw.trim();
	return /^conversation:/i.test(trimmed) || MSTEAMS_GROUP_CONVERSATION_ID.test(trimmed) || /^19:.+@unq\.gbl\.spaces$/i.test(trimmed) || /^a:1[A-Za-z0-9_-]+$/i.test(trimmed) || /^8:orgid:[A-Za-z0-9-]+$/i.test(trimmed) || /@thread\b/i.test(trimmed);
}
function looksLikeMSTeamsTargetId(raw) {
	const trimmed = stripProviderPrefix(raw.trim()).trim();
	if (looksLikeMSTeamsConversationId(trimmed)) return true;
	if (/^user:/i.test(trimmed)) {
		const id = trimmed.slice(5).trim();
		return /^[0-9a-fA-F-]{16,}$/.test(id);
	}
	return /^29:[A-Za-z0-9_-]+$/i.test(trimmed);
}
function normalizeMSTeamsTeamKey(raw) {
	return stripProviderPrefix(raw).replace(/^team:/i, "").trim() || void 0;
}
function normalizeMSTeamsChannelKey(raw) {
	return (raw?.trim().replace(/^#/, "").trim() ?? "") || void 0;
}
function normalizeMSTeamsConversationTargetId(raw) {
	const trimmed = stripProviderPrefix(raw).trim();
	return parseMSTeamsConversationId(trimmed) ?? trimmed;
}
function looksLikeMSTeamsThreadConversationId(raw) {
	const normalized = normalizeMSTeamsConversationTargetId(raw);
	return /^19:.+@thread\./i.test(normalized);
}
function isStableMSTeamsTeamKey(raw) {
	return /^[0-9a-fA-F-]{16,}$/.test(raw.trim()) || looksLikeMSTeamsThreadConversationId(raw);
}
function projectStableMSTeamsChannels(channels, options = {}) {
	const projected = {};
	for (const [channelKey, channelConfig] of Object.entries(channels ?? {})) {
		if (channelKey === "*") {
			projected[channelKey] = channelConfig;
			continue;
		}
		if (looksLikeMSTeamsThreadConversationId(channelKey)) projected[normalizeMSTeamsConversationTargetId(channelKey)] = channelConfig;
	}
	if (options.keepConfigured && Object.keys(channels ?? {}).length > 0 && Object.keys(projected).length === 0) projected[MSTEAMS_UNMATCHABLE_THREAD_ID] = {};
	return projected;
}
function dropRedundantUnmatchablePlaceholders(teams) {
	const realTeamKeys = Object.keys(teams).filter((key) => key !== MSTEAMS_UNMATCHABLE_THREAD_ID);
	const cleaned = {};
	for (const [teamKey, teamConfig] of Object.entries(teams)) {
		if (teamKey === MSTEAMS_UNMATCHABLE_THREAD_ID && realTeamKeys.length > 0) continue;
		const channels = { ...teamConfig.channels };
		if (Object.keys(channels).length > 1) delete channels[MSTEAMS_UNMATCHABLE_THREAD_ID];
		cleaned[teamKey] = {
			...teamConfig,
			channels
		};
	}
	return cleaned;
}
function projectStableMSTeamsTeams(teams) {
	const projected = {};
	for (const [teamKey, teamConfig] of Object.entries(teams)) {
		if (teamKey !== "*" && !isStableMSTeamsTeamKey(teamKey)) continue;
		const stableKey = teamKey === "*" ? teamKey : normalizeMSTeamsConversationTargetId(teamKey);
		projected[stableKey] = {
			...teamConfig,
			channels: projectStableMSTeamsChannels(teamConfig.channels, { keepConfigured: true })
		};
	}
	return projected;
}
function keepConfiguredMSTeamsTeamsActive(configured, teams) {
	if (Object.keys(configured).length === 0 || Object.keys(teams).length > 0) return teams;
	return { [MSTEAMS_UNMATCHABLE_THREAD_ID]: {} };
}
function projectStableMSTeamsTeamsConfig(teams) {
	if (!teams) return;
	return keepConfiguredMSTeamsTeamsActive(teams, projectStableMSTeamsTeams(teams));
}
function parseMSTeamsTeamChannelInput(raw) {
	const trimmed = stripProviderPrefix(raw).trim();
	if (!trimmed) return {};
	const parts = trimmed.split("/");
	const team = normalizeMSTeamsTeamKey(parts[0] ?? "");
	const channel = parts.length > 1 ? normalizeMSTeamsChannelKey(parts.slice(1).join("/")) : void 0;
	return {
		...team ? { team } : {},
		...channel ? { channel } : {}
	};
}
function parseMSTeamsTeamEntry(raw) {
	const { team, channel } = parseMSTeamsTeamChannelInput(raw);
	if (!team) return null;
	return {
		teamKey: team,
		...channel ? { channelKey: channel } : {}
	};
}
async function resolveMSTeamsChannelAllowlist(params) {
	let tokenPromise;
	const getToken = () => {
		tokenPromise ??= resolveGraphToken(params.cfg, { accountId: params.accountId });
		return tokenPromise;
	};
	return await (0, openclaw_plugin_sdk_allow_from.mapAllowlistResolutionInputs)({
		inputs: params.entries,
		mapInput: async (input) => {
			const { team, channel } = parseMSTeamsTeamChannelInput(input);
			if (!team) return {
				input,
				resolved: false
			};
			if (looksLikeMSTeamsThreadConversationId(team)) {
				const teamId = normalizeMSTeamsConversationTargetId(team);
				if (!channel) return {
					input,
					resolved: true,
					teamId,
					teamName: teamId
				};
				if (!looksLikeMSTeamsThreadConversationId(channel)) return {
					input,
					resolved: false,
					teamId,
					teamName: teamId,
					note: "channel id required for conversation-id team"
				};
				const channelId = normalizeMSTeamsConversationTargetId(channel);
				return {
					input,
					resolved: true,
					teamId,
					teamName: teamId,
					channelId,
					channelName: channelId
				};
			}
			const token = await getToken();
			let teamMatch;
			if (/^[0-9a-fA-F-]{16,}$/.test(team)) teamMatch = {
				id: team,
				displayName: team
			};
			else {
				const result = await listTeamsByNameWithPageInfo(token, team);
				if (result.truncated) return {
					input,
					resolved: false,
					note: "team lookup incomplete"
				};
				const exactTeams = findExactMatches(result.items, team);
				const [exactTeam] = exactTeams;
				if (!exactTeam) return {
					input,
					resolved: false,
					note: "team not found"
				};
				if (exactTeams.length > 1) return {
					input,
					resolved: false,
					note: "team name is ambiguous"
				};
				teamMatch = exactTeam;
			}
			const graphTeamId = teamMatch.id?.trim();
			const teamName = teamMatch.displayName?.trim() || team;
			if (!graphTeamId) return {
				input,
				resolved: false,
				note: "team id missing"
			};
			if (!(params.teamIdMode !== "graph" || Boolean(channel))) return {
				input,
				resolved: true,
				teamId: graphTeamId,
				graphTeamId,
				teamName
			};
			let teamChannels;
			try {
				const result = await listChannelsForTeamWithPageInfo(token, graphTeamId);
				if (result.truncated) return {
					input,
					resolved: false,
					note: "channel lookup incomplete"
				};
				teamChannels = result.items;
			} catch {
				return {
					input,
					resolved: false,
					note: "channel lookup failed"
				};
			}
			const generalChannels = findExactMatches(teamChannels, "general");
			if (params.teamIdMode !== "graph" && generalChannels.length !== 1) return {
				input,
				resolved: false,
				graphTeamId,
				teamName,
				note: generalChannels.length > 1 ? "General channel is ambiguous" : "General channel not found"
			};
			const teamId = generalChannels[0]?.id?.trim() || graphTeamId;
			if (!channel) return {
				input,
				resolved: true,
				teamId,
				graphTeamId,
				teamName
			};
			const channelById = teamChannels.find((item) => item.id === channel);
			const exactChannels = channelById ? [channelById] : findExactMatches(teamChannels, channel);
			if (exactChannels.length === 0) return {
				input,
				resolved: false,
				note: "channel not found"
			};
			if (exactChannels.length > 1) return {
				input,
				resolved: false,
				note: "channel name is ambiguous"
			};
			const channelMatch = exactChannels[0];
			if (!channelMatch?.id) return {
				input,
				resolved: false,
				note: "channel id missing"
			};
			return {
				input,
				resolved: true,
				teamId,
				graphTeamId,
				teamName,
				channelId: channelMatch.id,
				channelName: channelMatch.displayName ?? channel
			};
		}
	});
}
async function resolveMSTeamsTeamsConfig(params) {
	const entries = [];
	const unresolved = [];
	for (const [teamKey, teamCfg] of Object.entries(params.teams)) {
		if (teamKey === "*") {
			for (const channelKey of Object.keys(teamCfg?.channels ?? {})) if (channelKey !== "*" && !looksLikeMSTeamsThreadConversationId(channelKey)) unresolved.push(`${teamKey}/${channelKey}`);
			continue;
		}
		const channelKeys = Object.keys(teamCfg?.channels ?? {}).filter((key) => key !== "*");
		if (channelKeys.length === 0) {
			entries.push({
				input: teamKey,
				teamKey
			});
			continue;
		}
		for (const channelKey of channelKeys) entries.push({
			input: `${teamKey}/${channelKey}`,
			teamKey,
			channelKey
		});
	}
	if (entries.length === 0) return {
		teams: projectStableMSTeamsTeamsConfig(params.teams) ?? {},
		mapping: [],
		unresolved
	};
	const resolved = await resolveMSTeamsChannelAllowlist({
		cfg: params.cfg,
		accountId: params.accountId,
		entries: entries.map((entry) => entry.input),
		teamIdMode: params.teamIdMode
	});
	const mapping = [];
	const teams = projectStableMSTeamsTeams(params.teams);
	resolved.forEach((entry, index) => {
		const source = entries[index];
		if (!source) return;
		const sourceTeam = params.teams[source.teamKey] ?? {};
		const resolvedTeamId = params.teamIdMode === "graph" ? entry.graphTeamId : entry.teamId;
		if (!entry.resolved || !resolvedTeamId) {
			unresolved.push(entry.input);
			return;
		}
		mapping.push(entry.channelId ? `${entry.input}→${resolvedTeamId}/${entry.channelId}` : `${entry.input}→${resolvedTeamId}`);
		const existing = teams[resolvedTeamId] ?? {};
		const { channels: _sourceChannels, ...sourceTeamPolicy } = sourceTeam;
		const mergedChannels = {
			...projectStableMSTeamsChannels(sourceTeam.channels),
			...existing.channels
		};
		const mergedTeam = {
			...sourceTeamPolicy,
			...existing,
			channels: mergedChannels
		};
		teams[resolvedTeamId] = mergedTeam;
		if (source.channelKey && entry.channelId) {
			const sourceChannel = sourceTeam.channels?.[source.channelKey];
			if (sourceChannel) teams[resolvedTeamId] = {
				...mergedTeam,
				channels: {
					...mergedChannels,
					[entry.channelId]: {
						...sourceChannel,
						...mergedChannels?.[entry.channelId]
					}
				}
			};
		}
	});
	return {
		teams: keepConfiguredMSTeamsTeamsActive(params.teams, dropRedundantUnmatchablePlaceholders(teams)),
		mapping,
		unresolved
	};
}
async function resolveMSTeamsUserAllowlist(params) {
	let tokenPromise;
	const getToken = () => {
		tokenPromise ??= resolveGraphToken(params.cfg, { accountId: params.accountId });
		return tokenPromise;
	};
	return await (0, openclaw_plugin_sdk_allow_from.mapAllowlistResolutionInputs)({
		inputs: params.entries,
		mapInput: async (input) => {
			const query = normalizeMSTeamsUserInput(input);
			if (!query) return {
				input,
				resolved: false
			};
			if (/^[0-9a-fA-F-]{16,}$/.test(query)) return {
				input,
				resolved: true,
				id: query
			};
			const result = await findGraphUsersByExactIdentity({
				token: await getToken(),
				query
			});
			if (result.truncated) return {
				input,
				resolved: false,
				note: "user lookup incomplete"
			};
			const users = findExactMatches(result.items, query, [
				"displayName",
				"mail",
				"userPrincipalName"
			]);
			const [match] = users;
			if (!match) return {
				input,
				resolved: false,
				note: "user not found"
			};
			if (users.length > 1) return {
				input,
				resolved: false,
				note: "user identity is ambiguous"
			};
			return {
				input,
				resolved: true,
				id: match.id,
				name: match.displayName
			};
		}
	});
}
Object.defineProperty(exports, "GRAPH_HOSTS", {
	enumerable: true,
	get: function() {
		return GRAPH_HOSTS;
	}
});
Object.defineProperty(exports, "MSTEAMS_DEFAULT_DELEGATED_SCOPES", {
	enumerable: true,
	get: function() {
		return MSTEAMS_DEFAULT_DELEGATED_SCOPES;
	}
});
Object.defineProperty(exports, "MSTEAMS_OAUTH_REDIRECT_URI", {
	enumerable: true,
	get: function() {
		return MSTEAMS_OAUTH_REDIRECT_URI;
	}
});
Object.defineProperty(exports, "MSTEAMS_REQUEST_TIMEOUT_MS", {
	enumerable: true,
	get: function() {
		return MSTEAMS_REQUEST_TIMEOUT_MS;
	}
});
Object.defineProperty(exports, "PUBLIC_MSTEAMS_SERVICE_URL", {
	enumerable: true,
	get: function() {
		return PUBLIC_MSTEAMS_SERVICE_URL;
	}
});
Object.defineProperty(exports, "SHAREPOINT_HOSTS", {
	enumerable: true,
	get: function() {
		return SHAREPOINT_HOSTS;
	}
});
Object.defineProperty(exports, "applyAuthorizationHeaderForUrl", {
	enumerable: true,
	get: function() {
		return applyAuthorizationHeaderForUrl;
	}
});
Object.defineProperty(exports, "assertMSTeamsSendHandoff", {
	enumerable: true,
	get: function() {
		return assertMSTeamsSendHandoff;
	}
});
Object.defineProperty(exports, "buildMSTeamsAuthEndpoint", {
	enumerable: true,
	get: function() {
		return buildMSTeamsAuthEndpoint;
	}
});
Object.defineProperty(exports, "buildUserAgent", {
	enumerable: true,
	get: function() {
		return buildUserAgent;
	}
});
Object.defineProperty(exports, "createMSTeamsExpressAdapter", {
	enumerable: true,
	get: function() {
		return createMSTeamsExpressAdapter;
	}
});
Object.defineProperty(exports, "createMSTeamsInboundEnrichmentDeadline", {
	enumerable: true,
	get: function() {
		return createMSTeamsInboundEnrichmentDeadline;
	}
});
Object.defineProperty(exports, "createMSTeamsInboundMediaDeadline", {
	enumerable: true,
	get: function() {
		return createMSTeamsInboundMediaDeadline;
	}
});
Object.defineProperty(exports, "createMSTeamsTokenProvider", {
	enumerable: true,
	get: function() {
		return createMSTeamsTokenProvider;
	}
});
Object.defineProperty(exports, "deleteGraphRequest", {
	enumerable: true,
	get: function() {
		return deleteGraphRequest;
	}
});
Object.defineProperty(exports, "encodeGraphShareId", {
	enumerable: true,
	get: function() {
		return encodeGraphShareId;
	}
});
Object.defineProperty(exports, "ensureUserAgentHeader", {
	enumerable: true,
	get: function() {
		return ensureUserAgentHeader;
	}
});
Object.defineProperty(exports, "escapeOData", {
	enumerable: true,
	get: function() {
		return escapeOData;
	}
});
Object.defineProperty(exports, "exchangeMSTeamsCodeForTokens", {
	enumerable: true,
	get: function() {
		return exchangeMSTeamsCodeForTokens;
	}
});
Object.defineProperty(exports, "extractMSTeamsConversationMessageId", {
	enumerable: true,
	get: function() {
		return extractMSTeamsConversationMessageId;
	}
});
Object.defineProperty(exports, "extractMSTeamsQuoteInfo", {
	enumerable: true,
	get: function() {
		return extractMSTeamsQuoteInfo;
	}
});
Object.defineProperty(exports, "fetchAllGraphPages", {
	enumerable: true,
	get: function() {
		return fetchAllGraphPages;
	}
});
Object.defineProperty(exports, "fetchGraphAbsoluteUrl", {
	enumerable: true,
	get: function() {
		return fetchGraphAbsoluteUrl;
	}
});
Object.defineProperty(exports, "fetchGraphJson", {
	enumerable: true,
	get: function() {
		return fetchGraphJson;
	}
});
Object.defineProperty(exports, "htmlCommandSourceToPlainText", {
	enumerable: true,
	get: function() {
		return htmlCommandSourceToPlainText;
	}
});
Object.defineProperty(exports, "htmlToPlainText", {
	enumerable: true,
	get: function() {
		return htmlToPlainText;
	}
});
Object.defineProperty(exports, "inspectMSTeamsAccount", {
	enumerable: true,
	get: function() {
		return inspectMSTeamsAccount;
	}
});
Object.defineProperty(exports, "isGraphHost", {
	enumerable: true,
	get: function() {
		return isGraphHost;
	}
});
Object.defineProperty(exports, "isGraphTokenAllowedForAttachmentUrl", {
	enumerable: true,
	get: function() {
		return isGraphTokenAllowedForAttachmentUrl;
	}
});
Object.defineProperty(exports, "keepConfiguredMSTeamsAllowlistActive", {
	enumerable: true,
	get: function() {
		return keepConfiguredMSTeamsAllowlistActive;
	}
});
Object.defineProperty(exports, "listChannelsForTeamWithPageInfo", {
	enumerable: true,
	get: function() {
		return listChannelsForTeamWithPageInfo;
	}
});
Object.defineProperty(exports, "listMSTeamsAccountIds", {
	enumerable: true,
	get: function() {
		return listMSTeamsAccountIds;
	}
});
Object.defineProperty(exports, "listTeamsByNameWithPageInfo", {
	enumerable: true,
	get: function() {
		return listTeamsByNameWithPageInfo;
	}
});
Object.defineProperty(exports, "loadMSTeamsSdkWithAuth", {
	enumerable: true,
	get: function() {
		return loadMSTeamsSdkWithAuth;
	}
});
Object.defineProperty(exports, "looksLikeMSTeamsConversationId", {
	enumerable: true,
	get: function() {
		return looksLikeMSTeamsConversationId;
	}
});
Object.defineProperty(exports, "looksLikeMSTeamsTargetId", {
	enumerable: true,
	get: function() {
		return looksLikeMSTeamsTargetId;
	}
});
Object.defineProperty(exports, "mutateGraphJson", {
	enumerable: true,
	get: function() {
		return mutateGraphJson;
	}
});
Object.defineProperty(exports, "normalizeMSTeamsCommandSource", {
	enumerable: true,
	get: function() {
		return normalizeMSTeamsCommandSource;
	}
});
Object.defineProperty(exports, "normalizeMSTeamsConversationId", {
	enumerable: true,
	get: function() {
		return normalizeMSTeamsConversationId;
	}
});
Object.defineProperty(exports, "normalizeMSTeamsMessagingTarget", {
	enumerable: true,
	get: function() {
		return normalizeMSTeamsMessagingTarget;
	}
});
Object.defineProperty(exports, "normalizeMSTeamsUserInput", {
	enumerable: true,
	get: function() {
		return normalizeMSTeamsUserInput;
	}
});
Object.defineProperty(exports, "parseMSTeamsActivityTimestamp", {
	enumerable: true,
	get: function() {
		return parseMSTeamsActivityTimestamp;
	}
});
Object.defineProperty(exports, "parseMSTeamsConversationId", {
	enumerable: true,
	get: function() {
		return parseMSTeamsConversationId;
	}
});
Object.defineProperty(exports, "parseMSTeamsTeamChannelInput", {
	enumerable: true,
	get: function() {
		return parseMSTeamsTeamChannelInput;
	}
});
Object.defineProperty(exports, "parseMSTeamsTeamEntry", {
	enumerable: true,
	get: function() {
		return parseMSTeamsTeamEntry;
	}
});
Object.defineProperty(exports, "projectStableMSTeamsGroupAllowlist", {
	enumerable: true,
	get: function() {
		return projectStableMSTeamsGroupAllowlist;
	}
});
Object.defineProperty(exports, "projectStableMSTeamsTeamsConfig", {
	enumerable: true,
	get: function() {
		return projectStableMSTeamsTeamsConfig;
	}
});
Object.defineProperty(exports, "projectStableMSTeamsUserAllowlist", {
	enumerable: true,
	get: function() {
		return projectStableMSTeamsUserAllowlist;
	}
});
Object.defineProperty(exports, "provider_http_exports", {
	enumerable: true,
	get: function() {
		return provider_http_exports;
	}
});
Object.defineProperty(exports, "resolveAttachmentFetchPolicy", {
	enumerable: true,
	get: function() {
		return resolveAttachmentFetchPolicy;
	}
});
Object.defineProperty(exports, "resolveDefaultMSTeamsAccountId", {
	enumerable: true,
	get: function() {
		return resolveDefaultMSTeamsAccountId;
	}
});
Object.defineProperty(exports, "resolveGraphOrigin", {
	enumerable: true,
	get: function() {
		return resolveGraphOrigin;
	}
});
Object.defineProperty(exports, "resolveGraphToken", {
	enumerable: true,
	get: function() {
		return resolveGraphToken;
	}
});
Object.defineProperty(exports, "resolveMSTeamsAccount", {
	enumerable: true,
	get: function() {
		return resolveMSTeamsAccount;
	}
});
Object.defineProperty(exports, "resolveMSTeamsAccountConfig", {
	enumerable: true,
	get: function() {
		return resolveMSTeamsAccountConfig;
	}
});
Object.defineProperty(exports, "resolveMSTeamsAccountConfigPath", {
	enumerable: true,
	get: function() {
		return resolveMSTeamsAccountConfigPath;
	}
});
Object.defineProperty(exports, "resolveMSTeamsAccountEntryKey", {
	enumerable: true,
	get: function() {
		return resolveMSTeamsAccountEntryKey;
	}
});
Object.defineProperty(exports, "resolveMSTeamsChannelAllowlist", {
	enumerable: true,
	get: function() {
		return resolveMSTeamsChannelAllowlist;
	}
});
Object.defineProperty(exports, "resolveMSTeamsPrivateQaRuntime", {
	enumerable: true,
	get: function() {
		return resolveMSTeamsPrivateQaRuntime;
	}
});
Object.defineProperty(exports, "resolveMSTeamsRequestTimeoutMs", {
	enumerable: true,
	get: function() {
		return resolveMSTeamsRequestTimeoutMs;
	}
});
Object.defineProperty(exports, "resolveMSTeamsRuntimeAccount", {
	enumerable: true,
	get: function() {
		return resolveMSTeamsRuntimeAccount;
	}
});
Object.defineProperty(exports, "resolveMSTeamsSdkCloudOptions", {
	enumerable: true,
	get: function() {
		return resolveMSTeamsSdkCloudOptions;
	}
});
Object.defineProperty(exports, "resolveMSTeamsSharePointUploadTimeoutMs", {
	enumerable: true,
	get: function() {
		return resolveMSTeamsSharePointUploadTimeoutMs;
	}
});
Object.defineProperty(exports, "resolveMSTeamsTeamsConfig", {
	enumerable: true,
	get: function() {
		return resolveMSTeamsTeamsConfig;
	}
});
Object.defineProperty(exports, "resolveMSTeamsUserAllowlist", {
	enumerable: true,
	get: function() {
		return resolveMSTeamsUserAllowlist;
	}
});
Object.defineProperty(exports, "runWithMSTeamsGraphRequestCurrentness", {
	enumerable: true,
	get: function() {
		return runWithMSTeamsGraphRequestCurrentness;
	}
});
Object.defineProperty(exports, "safeFetchWithPolicy", {
	enumerable: true,
	get: function() {
		return safeFetchWithPolicy;
	}
});
Object.defineProperty(exports, "searchGraphUsers", {
	enumerable: true,
	get: function() {
		return searchGraphUsers;
	}
});
Object.defineProperty(exports, "stripMSTeamsMentionTags", {
	enumerable: true,
	get: function() {
		return stripMSTeamsMentionTags;
	}
});
Object.defineProperty(exports, "tryBuildGraphSharesUrlForSharedLink", {
	enumerable: true,
	get: function() {
		return tryBuildGraphSharesUrlForSharedLink;
	}
});
Object.defineProperty(exports, "validateMSTeamsProactiveServiceUrlBoundary", {
	enumerable: true,
	get: function() {
		return validateMSTeamsProactiveServiceUrlBoundary;
	}
});
Object.defineProperty(exports, "wasMSTeamsBotMentioned", {
	enumerable: true,
	get: function() {
		return wasMSTeamsBotMentioned;
	}
});
Object.defineProperty(exports, "withAccountScopedMSTeamsConfig", {
	enumerable: true,
	get: function() {
		return withAccountScopedMSTeamsConfig;
	}
});
Object.defineProperty(exports, "withMSTeamsAbortableRequestTimeout", {
	enumerable: true,
	get: function() {
		return withMSTeamsAbortableRequestTimeout;
	}
});
Object.defineProperty(exports, "withMSTeamsConnectorHandoff", {
	enumerable: true,
	get: function() {
		return withMSTeamsConnectorHandoff;
	}
});
Object.defineProperty(exports, "withMSTeamsRequestDeadline", {
	enumerable: true,
	get: function() {
		return withMSTeamsRequestDeadline;
	}
});
