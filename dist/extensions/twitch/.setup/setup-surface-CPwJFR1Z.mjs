import { createAccountListHelpers } from "openclaw/plugin-sdk/account-helpers";
import { DEFAULT_ACCOUNT_ID, DEFAULT_ACCOUNT_ID as DEFAULT_ACCOUNT_ID$1, normalizeAccountId, resolveNormalizedAccountEntry } from "openclaw/plugin-sdk/account-resolution";
import { normalizeStringEntries } from "openclaw/plugin-sdk/string-normalization-runtime";
import { normalizeLowercaseStringOrEmpty } from "openclaw/plugin-sdk/string-coerce-runtime";
import { normalizeOptionalAccountId } from "openclaw/plugin-sdk/account-id";
import { createChannelDmPolicy } from "openclaw/plugin-sdk/channel-dm-policy";
import { defineChannelSetupContract } from "openclaw/plugin-sdk/channel-setup";
import { getChatChannelMeta } from "openclaw/plugin-sdk/core";
import { createSetupTranslator, formatDocsLink, normalizeAccountId as normalizeAccountId$1, patchTopLevelChannelConfigSection, setSetupChannelEnabled, splitSetupEntries } from "openclaw/plugin-sdk/setup";
// extensions/twitch/src/token.ts
function normalizeTwitchToken(raw) {
	if (!raw) return;
	const trimmed = raw.trim();
	if (!trimmed) return;
	return trimmed.startsWith("oauth:") ? trimmed : `oauth:${trimmed}`;
}
function resolveTwitchToken(cfg, accountIdInput) {
	const accountId = normalizeAccountId(accountIdInput);
	const twitchCfg = cfg?.channels?.twitch;
	const accounts = twitchCfg?.accounts;
	const accountCfg = resolveNormalizedAccountEntry(accounts, accountId, normalizeAccountId);
	let token;
	if (accountId === DEFAULT_ACCOUNT_ID) token = normalizeTwitchToken((typeof twitchCfg?.accessToken === "string" ? twitchCfg.accessToken : void 0) || accountCfg?.accessToken);
	else token = normalizeTwitchToken(accountCfg?.accessToken);
	if (token) return { token };
	const envToken = accountId === DEFAULT_ACCOUNT_ID ? normalizeTwitchToken(process.env.OPENCLAW_TWITCH_ACCESS_TOKEN) : void 0;
	if (envToken) return { token: envToken };
	return { token: "" };
}
// extensions/twitch/src/utils/twitch.ts
function normalizeTwitchChannel(channel) {
	const trimmed = normalizeLowercaseStringOrEmpty(channel);
	return trimmed.startsWith("#") ? trimmed.slice(1) : trimmed;
}
function normalizeToken(token) {
	return token.startsWith("oauth:") ? token.slice(6) : token;
}
function isAccountConfigured(account, resolvedToken) {
	const token = resolvedToken ?? account.accessToken;
	return Boolean(account.username && token && account.clientId);
}
// extensions/twitch/src/config.ts
function resolveTwitchGroupAccess(account) {
	const usesRoles = account.allowFrom === void 0 && Boolean(account.allowedRoles?.length);
	return {
		usesRoles,
		allowFrom: usesRoles ? account.allowedRoles?.map((role) => role === "all" ? "*" : role) : account.allowFrom
	};
}
const twitchSecurity = { resolveOpenGroupAccess: ({ account }) => {
	const { allowFrom } = resolveTwitchGroupAccess(account);
	if (allowFrom !== void 0 && !normalizeStringEntries(allowFrom).includes("*")) return null;
	return {
		detail: account.requireMention === false ? "Any chatter can trigger the bot without a mention." : "Any chatter who mentions the bot can trigger it.",
		remediation: "Set allowFrom to trusted Twitch user IDs, or restrict allowedRoles if allowFrom is unset."
	};
} };
const { listAccountIds, resolveDefaultAccountId: resolveDefaultTwitchAccountId } = createAccountListHelpers("twitch", {
	normalizeAccountId,
	fallbackAccountIdWhenEmpty: false,
	hasImplicitDefaultAccount: (cfg) => {
		const twitch = cfg.channels?.twitch;
		return typeof twitch?.username === "string" || typeof twitch?.accessToken === "string" || typeof twitch?.channel === "string";
	}
});
function getAccountConfig(coreConfig, accountId) {
	if (!coreConfig || typeof coreConfig !== "object") return null;
	const cfg = coreConfig;
	const normalizedAccountId = normalizeAccountId(accountId);
	const twitchRaw = cfg.channels?.twitch;
	const accounts = twitchRaw?.accounts;
	if (normalizedAccountId === DEFAULT_ACCOUNT_ID$1) {
		const accountFromAccounts = resolveNormalizedAccountEntry(accounts, DEFAULT_ACCOUNT_ID$1, normalizeAccountId);
		const baseLevel = {
			username: typeof twitchRaw?.username === "string" ? twitchRaw.username : void 0,
			accessToken: typeof twitchRaw?.accessToken === "string" ? twitchRaw.accessToken : void 0,
			clientId: typeof twitchRaw?.clientId === "string" ? twitchRaw.clientId : void 0,
			channel: typeof twitchRaw?.channel === "string" ? twitchRaw.channel : void 0,
			enabled: typeof twitchRaw?.enabled === "boolean" ? twitchRaw.enabled : void 0,
			allowFrom: Array.isArray(twitchRaw?.allowFrom) ? twitchRaw.allowFrom : void 0,
			allowedRoles: Array.isArray(twitchRaw?.allowedRoles) ? twitchRaw.allowedRoles : void 0,
			requireMention: typeof twitchRaw?.requireMention === "boolean" ? twitchRaw.requireMention : void 0,
			clientSecret: typeof twitchRaw?.clientSecret === "string" ? twitchRaw.clientSecret : void 0,
			refreshToken: typeof twitchRaw?.refreshToken === "string" ? twitchRaw.refreshToken : void 0,
			expiresIn: typeof twitchRaw?.expiresIn === "number" ? twitchRaw.expiresIn : void 0,
			obtainmentTimestamp: typeof twitchRaw?.obtainmentTimestamp === "number" ? twitchRaw.obtainmentTimestamp : void 0
		};
		const merged = {
			...accountFromAccounts,
			...baseLevel
		};
		if (merged.username) return merged;
		return accountFromAccounts || null;
	}
	return resolveNormalizedAccountEntry(accounts, normalizedAccountId, normalizeAccountId) || null;
}
function resolveTwitchAccountContext(cfg, accountId) {
	const resolvedAccountId = accountId?.trim() ? normalizeAccountId(accountId) : resolveDefaultTwitchAccountId(cfg);
	const account = getAccountConfig(cfg, resolvedAccountId);
	const tokenResolution = resolveTwitchToken(cfg, resolvedAccountId);
	return {
		accountId: resolvedAccountId,
		account,
		configured: account ? isAccountConfigured(account, tokenResolution.token) : false,
		availableAccountIds: listAccountIds(cfg)
	};
}
function resolveTwitchAccount(cfg, accountId) {
	const resolvedAccountId = normalizeAccountId(accountId ?? resolveDefaultTwitchAccountId(cfg));
	const account = getAccountConfig(cfg, resolvedAccountId);
	return account ? {
		accountId: resolvedAccountId,
		...account
	} : {
		accountId: resolvedAccountId,
		username: "",
		accessToken: "",
		clientId: "",
		channel: "",
		enabled: false
	};
}
const twitchConfigAdapter = {
	listAccountIds,
	resolveAccount: resolveTwitchAccount,
	defaultAccountId: resolveDefaultTwitchAccountId,
	resolveDefaultTo: ({ cfg, accountId }) => resolveTwitchAccountContext(cfg, accountId).account?.channel,
	isConfigured: (account, cfg) => resolveTwitchAccountContext(cfg, account.accountId).configured,
	isEnabled: (account) => account?.enabled !== false
};
// extensions/twitch/src/setup-surface.ts
const channel = "twitch";
const t = createSetupTranslator();
const INVALID_ACCOUNT_ID_MESSAGE = "Invalid Twitch account id";
const requiredAccountPrompts = {
	username: "wizard.twitch.botUsernamePrompt",
	clientId: "wizard.twitch.clientIdPrompt",
	channel: "wizard.twitch.channelJoinPrompt"
};
function normalizeRequestedSetupAccountId(accountId) {
	const normalized = normalizeOptionalAccountId(accountId);
	if (!normalized) throw new Error(INVALID_ACCOUNT_ID_MESSAGE);
	return normalized;
}
function resolveSetupAccountId(cfg, requestedAccountId) {
	const requested = requestedAccountId?.trim();
	if (requested) return normalizeRequestedSetupAccountId(requested);
	const preferred = cfg.channels?.twitch?.defaultAccount?.trim();
	return preferred ? normalizeAccountId$1(preferred) : resolveDefaultTwitchAccountId(cfg);
}
function setTwitchAccount(cfg, account, accountId = resolveSetupAccountId(cfg)) {
	const resolvedAccountId = resolveSetupAccountId(cfg, accountId);
	const existing = getAccountConfig(cfg, resolvedAccountId);
	const merged = {
		username: account.username ?? existing?.username ?? "",
		accessToken: account.accessToken ?? existing?.accessToken ?? "",
		clientId: account.clientId ?? existing?.clientId ?? "",
		channel: account.channel ?? existing?.channel ?? "",
		enabled: account.enabled ?? existing?.enabled ?? true,
		allowFrom: account.allowFrom ?? existing?.allowFrom,
		allowedRoles: account.allowedRoles ?? existing?.allowedRoles,
		requireMention: account.requireMention ?? existing?.requireMention,
		clientSecret: account.clientSecret ?? existing?.clientSecret,
		refreshToken: account.refreshToken ?? existing?.refreshToken,
		expiresIn: account.expiresIn ?? existing?.expiresIn,
		obtainmentTimestamp: account.obtainmentTimestamp ?? existing?.obtainmentTimestamp
	};
	return patchTopLevelChannelConfigSection({
		cfg,
		channel,
		enabled: true,
		patch: { accounts: {
			...cfg.channels?.twitch?.accounts,
			[resolvedAccountId]: merged
		} }
	});
}
async function promptRequiredTwitchAccountValue(prompter, account, key) {
	return (await prompter.text({
		message: t(requiredAccountPrompts[key]),
		initialValue: account?.[key] ?? "",
		validate: (value) => value?.trim() ? void 0 : "Required"
	})).trim();
}
async function promptRefreshCredential(params) {
	const existingValue = params.existingValue?.trim();
	if (existingValue) {
		if (await params.prompter.confirm({
			message: params.keepMessage,
			initialValue: true
		})) return existingValue;
	}
	return (await params.prompter.text({
		message: params.inputMessage,
		sensitive: true,
		validate: (input) => input?.trim() ? void 0 : "Required"
	})).trim() || void 0;
}
function resolveTwitchGroupPolicy(cfg, accountId) {
	const account = getAccountConfig(cfg, resolveSetupAccountId(cfg, accountId));
	if (!account) return "disabled";
	if (account.allowFrom !== void 0) return account.allowFrom.length > 0 ? "allowlist" : "disabled";
	if (account.allowedRoles?.length) return account.allowedRoles.includes("all") ? "open" : "allowlist";
	return "open";
}
function setTwitchGroupPolicy(cfg, policy, accountId) {
	const resolvedAccountId = resolveSetupAccountId(cfg, accountId);
	const account = getAccountConfig(cfg, resolvedAccountId);
	if (!account) return cfg;
	const patch = {
		allowedRoles: policy === "open" ? ["all"] : policy === "allowlist" ? ["moderator", "vip"] : [],
		requireMention: true
	};
	if (policy === "disabled") patch.allowFrom = [];
	else if (policy === "allowlist" && account.allowFrom?.length) patch.allowFrom = account.allowFrom;
	const twitch = cfg.channels?.twitch;
	if (resolvedAccountId === DEFAULT_ACCOUNT_ID$1 && typeof twitch?.username === "string" && twitch.username) return patchTopLevelChannelConfigSection({
		cfg,
		channel,
		enabled: true,
		clearFields: patch.allowFrom === void 0 ? ["allowFrom"] : void 0,
		patch
	});
	const nextAccount = {
		...account,
		...patch
	};
	if (patch.allowFrom === void 0) delete nextAccount.allowFrom;
	return patchTopLevelChannelConfigSection({
		cfg,
		channel,
		enabled: true,
		patch: { accounts: {
			...twitch?.accounts,
			[resolvedAccountId]: nextAccount
		} }
	});
}
const twitchDmPolicy = createChannelDmPolicy({
	label: "Twitch",
	channel,
	policyKey: "channels.twitch.accounts.default.allowedRoles",
	allowFromKey: "channels.twitch.accounts.default.allowFrom",
	policyPath: "allowedRoles",
	resolveAccount: (cfg, accountId) => {
		const resolvedAccountId = resolveSetupAccountId(cfg, accountId);
		const account = getAccountConfig(cfg, resolvedAccountId);
		return {
			accountId: resolvedAccountId,
			config: {
				dmPolicy: account?.allowedRoles?.includes("all") ? "open" : account?.allowFrom?.length ? "allowlist" : "disabled",
				allowFrom: account?.allowFrom
			}
		};
	},
	resolveConfigKeys: ({ account }) => ({
		policyKey: `channels.twitch.accounts.${account.accountId}.allowedRoles`,
		allowFromKey: `channels.twitch.accounts.${account.accountId}.allowFrom`
	}),
	resolveAllowFrom: () => void 0,
	buildPatch: ({ policy }) => {
		return { allowedRoles: policy === "open" ? ["all"] : policy === "allowlist" ? [] : ["moderator"] };
	},
	applyPatch: ({ cfg, account, patch }) => {
		const accountId = resolveSetupAccountId(cfg, account.accountId);
		const existing = getAccountConfig(cfg, accountId);
		return existing ? setTwitchAccount(cfg, {
			...existing,
			allowedRoles: patch.allowedRoles,
			requireMention: true
		}, accountId) : cfg;
	},
	promptAllowFrom: async ({ cfg, prompter, accountId }) => {
		const resolvedAccountId = resolveSetupAccountId(cfg, accountId);
		const account = getAccountConfig(cfg, resolvedAccountId);
		const existingAllowFrom = account?.allowFrom ?? [];
		const entry = await prompter.text({
			message: t("wizard.twitch.allowFromPrompt"),
			placeholder: "123456789",
			initialValue: existingAllowFrom[0] || void 0
		});
		const allowFrom = splitSetupEntries(entry ?? "");
		return setTwitchAccount(cfg, {
			...account,
			allowFrom
		}, resolvedAccountId);
	}
});
const twitchGroupAccess = {
	label: "Twitch chat",
	placeholder: "",
	skipAllowlistEntries: true,
	currentPolicy: ({ cfg, accountId }) => resolveTwitchGroupPolicy(cfg, accountId),
	currentEntries: ({ cfg, accountId }) => {
		return getAccountConfig(cfg, resolveSetupAccountId(cfg, accountId))?.allowFrom ?? [];
	},
	updatePrompt: ({ cfg, accountId }) => {
		const account = getAccountConfig(cfg, resolveSetupAccountId(cfg, accountId));
		return Boolean(account?.allowedRoles?.length || account?.allowFrom !== void 0);
	},
	setPolicy: ({ cfg, accountId, policy }) => setTwitchGroupPolicy(cfg, policy, accountId),
	resolveAllowlist: async () => [],
	applyAllowlist: ({ cfg }) => cfg
};
const twitchSetupContract = defineChannelSetupContract({
	fields: {},
	legacyAdapter: {
		singleAccountKeysToMove: ["accessToken"],
		resolveAccountId: ({ cfg }) => resolveSetupAccountId(cfg),
		applyAccountConfig: ({ cfg, accountId }) => setTwitchAccount(cfg, { enabled: true }, accountId)
	}
});
const twitchSetupWizard = {
	channel,
	resolveAccountIdForConfigure: ({ cfg, accountOverride }) => resolveSetupAccountId(cfg, accountOverride),
	resolveShouldPromptAccountIds: () => false,
	status: {
		configuredLabel: t("wizard.channels.statusConfigured"),
		unconfiguredLabel: t("wizard.channels.statusNeedsUsernameTokenClientId"),
		configuredHint: t("wizard.channels.statusConfigured"),
		unconfiguredHint: t("wizard.channels.statusNeedsSetup"),
		resolveConfigured: ({ cfg, accountId }) => {
			return resolveTwitchAccountContext(cfg, resolveSetupAccountId(cfg, accountId)).configured;
		},
		resolveStatusLines: ({ cfg, accountId }) => {
			const resolvedAccountId = resolveSetupAccountId(cfg, accountId);
			const configured = resolveTwitchAccountContext(cfg, resolvedAccountId).configured;
			return [`Twitch${resolvedAccountId !== DEFAULT_ACCOUNT_ID$1 ? ` (${resolvedAccountId})` : ""}: ${configured ? t("wizard.channels.statusConfigured") : t("wizard.channels.statusNeedsUsernameTokenClientId")}`];
		}
	},
	credentials: [],
	finalize: async ({ cfg, accountId: requestedAccountId, prompter, forceAllowFrom }) => {
		const accountId = resolveSetupAccountId(cfg, requestedAccountId);
		const account = getAccountConfig(cfg, accountId);
		if (!account || !isAccountConfigured(account)) await prompter.note([
			t("wizard.twitch.helpRequiresBot"),
			t("wizard.twitch.helpCreateApp"),
			t("wizard.twitch.helpGenerateToken"),
			t("wizard.twitch.helpTokenTools"),
			t("wizard.twitch.helpCopyToken"),
			t("wizard.twitch.helpEnvVars"),
			`Docs: ${formatDocsLink("/channels/twitch", "channels/twitch")}`
		].join("\n"), t("wizard.twitch.setupTitle"));
		const envToken = process.env.OPENCLAW_TWITCH_ACCESS_TOKEN?.trim();
		if (accountId === DEFAULT_ACCOUNT_ID$1 && envToken && !account?.accessToken) {
			async function configureWithEnvToken() {
				const resolvedAccountId = resolveSetupAccountId(cfg, accountId);
				if (resolvedAccountId !== DEFAULT_ACCOUNT_ID$1) return null;
				if (!await prompter.confirm({
					message: t("wizard.twitch.envPrompt"),
					initialValue: true
				})) return null;
				const cfgWithAccount = setTwitchAccount(cfg, {
					username: await promptRequiredTwitchAccountValue(prompter, account, "username"),
					clientId: await promptRequiredTwitchAccountValue(prompter, account, "clientId"),
					accessToken: envToken,
					enabled: true
				}, resolvedAccountId);
				if (forceAllowFrom && twitchDmPolicy.promptAllowFrom) return { cfg: await twitchDmPolicy.promptAllowFrom({
					cfg: cfgWithAccount,
					prompter,
					accountId: resolvedAccountId
				}) };
				return { cfg: cfgWithAccount };
			}
			const envResult = await configureWithEnvToken();
			if (envResult) return envResult;
		}
		async function promptToken() {
			const existingToken = account?.accessToken ?? "";
			if (existingToken) {
				if (await prompter.confirm({
					message: t("wizard.twitch.accessTokenKeep"),
					initialValue: true
				})) return existingToken;
			}
			return (await prompter.text({
				message: t("wizard.twitch.oauthTokenPrompt"),
				sensitive: true,
				validate: (value) => {
					const raw = value?.trim() ?? "";
					if (!raw) return "Required";
					if (!raw.startsWith("oauth:")) return "Token should start with 'oauth:'";
				}
			})).trim();
		}
		async function promptRefreshTokenSetup() {
			if (!await prompter.confirm({
				message: t("wizard.twitch.refreshTokenPrompt"),
				initialValue: Boolean(account?.clientSecret && account?.refreshToken)
			})) return {};
			return {
				clientSecret: await promptRefreshCredential({
					prompter,
					existingValue: account?.clientSecret,
					keepMessage: t("wizard.twitch.clientSecretKeep"),
					inputMessage: t("wizard.twitch.clientSecretPrompt")
				}),
				refreshToken: await promptRefreshCredential({
					prompter,
					existingValue: account?.refreshToken,
					keepMessage: t("wizard.twitch.refreshTokenKeep"),
					inputMessage: t("wizard.twitch.refreshTokenInputPrompt")
				})
			};
		}
		const username = await promptRequiredTwitchAccountValue(prompter, account, "username");
		const token = await promptToken();
		const clientId = await promptRequiredTwitchAccountValue(prompter, account, "clientId");
		const channelName = await promptRequiredTwitchAccountValue(prompter, account, "channel");
		const { clientSecret, refreshToken } = await promptRefreshTokenSetup();
		const cfgWithAccount = setTwitchAccount(cfg, {
			username,
			accessToken: token,
			clientId,
			channel: channelName,
			clientSecret,
			refreshToken,
			enabled: true
		}, accountId);
		return { cfg: forceAllowFrom && twitchDmPolicy.promptAllowFrom ? await twitchDmPolicy.promptAllowFrom({
			cfg: cfgWithAccount,
			prompter,
			accountId
		}) : cfgWithAccount };
	},
	dmPolicy: twitchDmPolicy,
	groupAccess: twitchGroupAccess,
	disable: (cfg) => setSetupChannelEnabled(cfg, channel, false)
};
const twitchSetupPlugin = {
	id: channel,
	meta: getChatChannelMeta(channel),
	reload: { configPrefixes: ["channels.twitch"] },
	capabilities: { chatTypes: ["group"] },
	config: twitchConfigAdapter,
	security: twitchSecurity,
	setupContract: twitchSetupContract,
	setupWizard: twitchSetupWizard
};
export { resolveTwitchAccountContext as a, isAccountConfigured as c, resolveTwitchToken as d, resolveDefaultTwitchAccountId as i, normalizeToken as l, DEFAULT_ACCOUNT_ID$1 as n, resolveTwitchGroupAccess as o, getAccountConfig as r, twitchConfigAdapter as s, twitchSetupPlugin as t, normalizeTwitchChannel as u };
