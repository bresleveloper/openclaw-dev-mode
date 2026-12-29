import { a as resolveWhatsAppAccount, n as hasAnyWhatsAppAuth } from "./accounts-1TxWaTWJ.mjs";
import { r as resolveDefaultWhatsAppAccountId, t as listAccountIds } from "./account-ids-ENToBTTq.mjs";
import { t as WhatsAppChannelConfigSchema } from "./config-schema-vknZxFy3.mjs";
import { n as whatsappDoctor, r as runtime_doctor_migrations_exports } from "./doctor-Czr5t83e.mjs";
import { t as resolveWhatsAppConfigPath } from "./group-config-path-Bxll6ut6.mjs";
import { t as resolveLegacyGroupSessionKey } from "./group-session-contract-B1lH2-7E.mjs";
import { a as normalizeWhatsAppAllowFromEntries } from "./normalize-target-BxCHhEuZ.mjs";
import { n as unsupportedSecretRefSurfacePatterns, t as collectUnsupportedSecretRefConfigCandidates } from "./security-contract-CmCSkq0C.mjs";
import { n as deriveLegacySessionChatType, r as isLegacyGroupSessionKey, t as canonicalizeLegacySessionKey } from "./session-contract-DYn8aT4Q.mjs";
import { n as whatsappSetupContract } from "./setup-core-DdqJoWb5.mjs";
import { normalizeUniqueStringEntries } from "openclaw/plugin-sdk/string-coerce-runtime";
import { normalizeE164 } from "openclaw/plugin-sdk/account-resolution";
import { DEFAULT_ACCOUNT_ID as DEFAULT_ACCOUNT_ID$1 } from "openclaw/plugin-sdk/account-id";
import { createLazyRuntimeModule } from "openclaw/plugin-sdk/lazy-runtime";
import { buildChannelGroupsScopeTree, collectOpenGroupPolicyRouteAllowlistWarnings, createAllowlistProviderGroupPolicyWarningCollector, createConditionalWarningCollector, resolveScopeRequireMention, resolveScopeToolsPolicy } from "openclaw/plugin-sdk/channel-policy";
import { describeAccountSnapshot } from "openclaw/plugin-sdk/account-helpers";
import { adaptScopedAccountAccessor, createScopedChannelConfigAdapter, createScopedDmSecurityResolver } from "openclaw/plugin-sdk/channel-config-helpers";
import { createChannelPluginBase } from "openclaw/plugin-sdk/core";
import { createDelegatedSetupWizardProxy, setSetupChannelEnabled } from "openclaw/plugin-sdk/setup-runtime";
import { readChannelAllowFromStore } from "openclaw/plugin-sdk/channel-pairing";
// extensions/whatsapp/src/channel-runtime-loader.ts
const loadWhatsAppAuthStore = createLazyRuntimeModule(() => import("./auth-store-D0q3N0tV.mjs").then((n) => n.i));
async function readWhatsAppAccountLinkState(authDir) {
	const state = await (await loadWhatsAppAuthStore()).readWebAuthState(authDir);
	return state === "unstable" ? "unknown" : state;
}
const loadWhatsAppChannelRuntime = createLazyRuntimeModule(async () => {
	await loadWhatsAppAuthStore();
	return await import("./channel.runtime-DPFR3tyV.mjs");
});
// extensions/whatsapp/src/group-policy.ts
function resolveScopePath(params) {
	return params.groupId ? [params.groupId] : [];
}
function resolveWhatsAppGroupRequireMention(params) {
	return resolveScopeRequireMention({
		tree: buildChannelGroupsScopeTree(params.cfg, "whatsapp", params.accountId),
		path: resolveScopePath(params)
	});
}
function resolveWhatsAppGroupToolPolicy(params) {
	return resolveScopeToolsPolicy({
		...params,
		tree: buildChannelGroupsScopeTree(params.cfg, "whatsapp", params.accountId),
		path: resolveScopePath(params),
		messageProvider: "whatsapp"
	});
}
// extensions/whatsapp/src/security-fix.ts
async function applyWhatsAppSecurityConfigFixes(params) {
	const fromStore = await readChannelAllowFromStore("whatsapp", params.env, DEFAULT_ACCOUNT_ID$1).catch(() => []);
	const normalized = normalizeUniqueStringEntries(fromStore);
	if (normalized.length === 0) return {
		config: params.cfg,
		changes: []
	};
	const config = structuredClone(params.cfg);
	const changes = [];
	const scopes = (0, runtime_doctor_migrations_exports.collectChannelAccountScopes)({
		cfg: config,
		channelId: "whatsapp"
	});
	for (const { account, prefix } of scopes) {
		if (account.groupPolicy !== "open") continue;
		if (Array.isArray(account.allowFrom) && account.allowFrom.length > 0 || Array.isArray(account.groupAllowFrom) && account.groupAllowFrom.length > 0) continue;
		account.groupAllowFrom = normalized;
		changes.push(`${prefix}.groupAllowFrom=pairing-store`);
	}
	return {
		config: changes.length > 0 ? config : params.cfg,
		changes
	};
}
// extensions/whatsapp/src/shared.ts
const WHATSAPP_CHANNEL = "whatsapp";
const whatsappConfigAdapter = createScopedChannelConfigAdapter({
	sectionKey: WHATSAPP_CHANNEL,
	listAccountIds,
	resolveAccount: adaptScopedAccountAccessor(resolveWhatsAppAccount),
	defaultAccountId: resolveDefaultWhatsAppAccountId,
	clearBaseFields: [],
	allowTopLevel: false,
	resolveAllowFrom: (account) => account.allowFrom,
	formatAllowFrom: normalizeWhatsAppAllowFromEntries,
	resolveDefaultTo: (account) => account.defaultTo
});
const whatsappResolveDmPolicy = createScopedDmSecurityResolver({
	channelKey: WHATSAPP_CHANNEL,
	resolvePolicy: (account) => account.dmPolicy,
	resolveAllowFrom: (account) => account.allowFrom,
	policyPathSuffix: "dmPolicy",
	normalizeEntry: normalizeE164,
	inheritSharedDefaultsFromDefaultAccount: true
});
const whatsappSetupWizardProxy = createDelegatedSetupWizardProxy({
	channel: WHATSAPP_CHANNEL,
	loadWizard: async () => (await import("./setup-surface-QjoNpoRx.mjs")).whatsappSetupWizard,
	status: {
		configuredLabel: "linked",
		unconfiguredLabel: "not linked",
		configuredHint: "linked",
		unconfiguredHint: "not linked",
		configuredScore: 5,
		unconfiguredScore: 4
	},
	resolveShouldPromptAccountIds: (params) => params.shouldPromptAccountIds,
	credentials: [],
	delegateFinalize: true,
	disable: (cfg) => setSetupChannelEnabled(cfg, WHATSAPP_CHANNEL, false),
	onAccountRecorded: (accountId, options) => {
		options?.onAccountId?.(WHATSAPP_CHANNEL, accountId);
	}
});
function createWhatsAppPluginBase() {
	const collectWhatsAppSecurityWarnings = createAllowlistProviderGroupPolicyWarningCollector({
		providerConfigPresent: (cfg) => cfg.channels?.whatsapp !== void 0,
		resolveGroupPolicy: ({ account }) => account.groupPolicy,
		collect: ({ account, accountId, cfg, groupPolicy }) => collectOpenGroupPolicyRouteAllowlistWarnings({
			groupPolicy,
			routeAllowlistConfigured: Boolean(account.groups) && Object.keys(account.groups ?? {}).length > 0,
			restrictSenders: {
				surface: "WhatsApp groups",
				openScope: "any member in allowed groups",
				groupPolicyPath: resolveWhatsAppConfigPath({
					cfg,
					accountId,
					field: "groupPolicy"
				}),
				groupAllowFromPath: resolveWhatsAppConfigPath({
					cfg,
					accountId,
					field: "groupAllowFrom"
				})
			},
			noRouteAllowlist: {
				surface: "WhatsApp groups",
				routeAllowlistPath: resolveWhatsAppConfigPath({
					cfg,
					accountId,
					field: "groups"
				}),
				routeScope: "group",
				groupPolicyPath: resolveWhatsAppConfigPath({
					cfg,
					accountId,
					field: "groupPolicy"
				}),
				groupAllowFromPath: resolveWhatsAppConfigPath({
					cfg,
					accountId,
					field: "groupAllowFrom"
				})
			}
		})
	});
	const collectWhatsAppOpenGroupFindings = createConditionalWarningCollector.findings({
		collectWarnings: collectWhatsAppSecurityWarnings,
		checkId: "channels.whatsapp.groups.open",
		severity: "warn",
		title: "WhatsApp security warning"
	});
	const base = createChannelPluginBase({
		id: WHATSAPP_CHANNEL,
		meta: {
			label: "WhatsApp",
			selectionLabel: "WhatsApp (QR link)",
			detailLabel: "WhatsApp Web",
			docsPath: "/channels/whatsapp",
			docsLabel: "whatsapp",
			blurb: "works with your own number; recommend a separate phone + eSIM.",
			systemImage: "message",
			exposure: { configured: false },
			quickstartAllowFrom: true,
			forceAccountBinding: true,
			preferSessionLookupForAnnounceTarget: true
		},
		setupWizard: whatsappSetupWizardProxy,
		capabilities: {
			chatTypes: [
				"direct",
				"group",
				"channel"
			],
			polls: true,
			reactions: true,
			reactionSlots: "single",
			media: true,
			tts: { voice: {
				synthesisTarget: "voice-note",
				transcodesAudio: true
			} }
		},
		reload: {
			configPrefixes: [
				"channels.whatsapp.enabled",
				"channels.whatsapp.accounts",
				"channels.whatsapp.selfChatMode"
			],
			noopPrefixes: [
				"channels.whatsapp",
				"channels.whatsapp.accounts.*.allowFrom",
				"messages.inbound",
				"messages.ackReactionScope"
			]
		},
		gatewayMethodDescriptors: [{ name: "web.login.start" }, { name: "web.login.wait" }],
		configSchema: WhatsAppChannelConfigSchema,
		config: {
			...whatsappConfigAdapter,
			isEnabled: (account) => account.enabled,
			disabledReason: () => "disabled",
			isConfigured: (account) => Boolean(account.authDir),
			isLinked: async (account) => await readWhatsAppAccountLinkState(account.authDir),
			hasPersistedAuthState: ({ cfg }) => hasAnyWhatsAppAuth(cfg),
			unconfiguredReason: () => "not configured",
			unlinkedReason: () => "not linked",
			describeAccount: (account) => describeAccountSnapshot({
				account,
				configured: Boolean(account.authDir),
				extra: {
					dmPolicy: account.dmPolicy,
					allowFrom: account.allowFrom
				}
			})
		},
		security: {
			applyConfigFixes: applyWhatsAppSecurityConfigFixes,
			resolveDmPolicy: whatsappResolveDmPolicy,
			collectWarnings: collectWhatsAppOpenGroupFindings
		},
		doctor: whatsappDoctor,
		setupContract: whatsappSetupContract,
		groups: {
			resolveRequireMention: resolveWhatsAppGroupRequireMention,
			resolveToolPolicy: resolveWhatsAppGroupToolPolicy
		}
	});
	return {
		...base,
		capabilities: base.capabilities,
		config: base.config,
		messaging: {
			defaultMarkdownTableMode: "bullets",
			deriveLegacySessionChatType,
			resolveLegacyGroupSessionKey,
			isLegacyGroupSessionKey,
			canonicalizeLegacySessionKey
		},
		secrets: {
			unsupportedSecretRefSurfacePatterns,
			collectUnsupportedSecretRefConfigCandidates
		}
	};
}
export { loadWhatsAppChannelRuntime as i, resolveWhatsAppGroupRequireMention as n, resolveWhatsAppGroupToolPolicy as r, createWhatsAppPluginBase as t };
