import { a as resolveWhatsAppAccount, o as resolveWhatsAppAuthDir } from "./accounts-1TxWaTWJ.mjs";
import { r as resolveDefaultWhatsAppAccountId } from "./account-ids-ENToBTTq.mjs";
import { r as hasWebCredsSync } from "./creds-files-CQDqePya.mjs";
import { a as normalizeWhatsAppAllowFromEntries, o as normalizeWhatsAppAllowFromEntry } from "./normalize-target-BxCHhEuZ.mjs";
import { t as whatsappSetupAdapter } from "./setup-core-DdqJoWb5.mjs";
import { parseAllowFromEntries } from "openclaw/plugin-sdk/allow-from";
import { formatCliCommand, formatDocsLink } from "openclaw/plugin-sdk/setup-tools";
import { DEFAULT_ACCOUNT_ID, createSetupTranslator } from "openclaw/plugin-sdk/setup";
// extensions/whatsapp/src/setup-dm-access.ts
const t$1 = createSetupTranslator();
function trimPromptText(value) {
	return value?.trim() ?? "";
}
function parseWhatsAppAllowFromEntries(raw) {
	return parseAllowFromEntries(raw, (entry) => {
		const value = normalizeWhatsAppAllowFromEntry(entry);
		return value ? { value } : { error: `Invalid number: ${entry}` };
	});
}
async function promptWhatsAppDmAccess(params) {
	const { account, configPathPrefix, forceAllowFrom, prompter } = params;
	const existingPolicy = account.dmPolicy ?? "pairing";
	const existingAllowFrom = account.allowFrom ?? [];
	const existingLabel = existingAllowFrom.length > 0 ? existingAllowFrom.join(", ") : "unset";
	const policyKey = `${configPathPrefix}.dmPolicy`;
	const allowFromKey = `${configPathPrefix}.allowFrom`;
	async function applyWhatsAppOwnerAllowlist(title, messageLines) {
		await prompter.note(t$1("wizard.whatsapp.ownerNumberNote"), t$1("wizard.whatsapp.numberTitle"));
		const entry = await prompter.text({
			message: t$1("wizard.whatsapp.personalNumberPrompt"),
			placeholder: "+15555550123",
			initialValue: existingAllowFrom[0],
			validate: (value) => {
				const raw = trimPromptText(value);
				if (!raw) return t$1("common.required");
				if (!normalizeWhatsAppAllowFromEntry(raw)) return `Invalid number: ${raw}`;
			}
		});
		const normalized = normalizeWhatsAppAllowFromEntry(trimPromptText(entry));
		if (!normalized) throw new Error("Invalid WhatsApp owner number (expected E.164 after validation).");
		const allowFrom = normalizeWhatsAppAllowFromEntries([...existingAllowFrom.filter((item) => item !== "*"), normalized]);
		await prompter.note([...messageLines, `- allowFrom includes ${normalized}`].join("\n"), title);
		return {
			selfChatMode: true,
			dmPolicy: "allowlist",
			allowFrom
		};
	}
	if (forceAllowFrom) return await applyWhatsAppOwnerAllowlist(t$1("wizard.whatsapp.allowlistTitle"), [t$1("wizard.whatsapp.allowlistModeEnabled")]);
	await prompter.note([
		`WhatsApp direct chats are gated by \`${policyKey}\` + \`${allowFromKey}\`.`,
		"- pairing (default): unknown senders get a pairing code; owner approves",
		"- allowlist: unknown senders are blocked",
		"- open: public inbound DMs (requires allowFrom to include \"*\")",
		"- disabled: ignore WhatsApp DMs",
		"",
		`Current: dmPolicy=${existingPolicy}, allowFrom=${existingLabel}`,
		t$1("wizard.channels.docs", { link: formatDocsLink("/channels/whatsapp", "whatsapp") })
	].join("\n"), t$1("wizard.whatsapp.dmAccessTitle"));
	if (await prompter.select({
		message: t$1("wizard.whatsapp.phoneSetupPrompt"),
		options: [{
			value: "personal",
			label: t$1("wizard.whatsapp.personalPhoneLabel")
		}, {
			value: "separate",
			label: t$1("wizard.whatsapp.separatePhoneLabel")
		}]
	}) === "personal") return await applyWhatsAppOwnerAllowlist(t$1("wizard.whatsapp.personalPhoneTitle"), [t$1("wizard.whatsapp.personalPhoneModeEnabled"), t$1("wizard.whatsapp.dmPolicySetAllowlist")]);
	const policy = await prompter.select({
		message: t$1("wizard.whatsapp.dmPolicyPrompt"),
		options: [
			{
				value: "pairing",
				label: t$1("wizard.channels.dmPolicyPairing")
			},
			{
				value: "allowlist",
				label: t$1("wizard.whatsapp.dmPolicyAllowlistOnly")
			},
			{
				value: "open",
				label: t$1("wizard.channels.dmPolicyOpenOption")
			},
			{
				value: "disabled",
				label: t$1("wizard.whatsapp.dmPolicyDisabled")
			}
		]
	});
	const access = {
		selfChatMode: false,
		dmPolicy: policy
	};
	if (policy === "open") {
		const allowFrom = normalizeWhatsAppAllowFromEntries(["*", ...existingAllowFrom]);
		return {
			...access,
			allowFrom
		};
	}
	if (policy === "disabled") return access;
	const allowFromOptions = [];
	if (existingAllowFrom.length > 0) allowFromOptions.push({
		value: "keep",
		label: t$1("wizard.whatsapp.keepCurrentAllowFrom")
	});
	const pairing = policy === "pairing";
	if (pairing) allowFromOptions.push({
		value: "unset",
		label: t$1(existingAllowFrom.length > 0 ? "wizard.whatsapp.unsetAllowFromPairing" : "wizard.whatsapp.unsetAllowFromDefault")
	});
	allowFromOptions.push({
		value: "list",
		label: t$1("wizard.whatsapp.setAllowFromNumbers")
	});
	const mode = allowFromOptions.length === 1 ? "list" : await prompter.select({
		message: t$1(pairing ? "wizard.whatsapp.allowFromPrompt" : "wizard.whatsapp.allowlistTitle"),
		options: allowFromOptions
	});
	if (mode === "keep") return access;
	if (mode === "unset") return {
		...access,
		allowFrom: void 0
	};
	const { entries, error } = parseWhatsAppAllowFromEntries(trimPromptText(await prompter.text({
		message: t$1("wizard.whatsapp.allowedSenderNumbers"),
		placeholder: "+15555550123, +447700900123",
		validate: (value) => {
			const { entries, error } = parseWhatsAppAllowFromEntries(trimPromptText(value));
			return error ?? (entries.length === 0 ? t$1("common.required") : void 0);
		}
	})));
	if (error) throw new Error(error);
	if (entries.length === 0) throw new Error("Invalid WhatsApp allowFrom list (expected at least one E.164 number).");
	return {
		...access,
		allowFrom: entries
	};
}
// extensions/whatsapp/src/setup-finalize.ts
const t = createSetupTranslator();
function isDefaultWhatsAppAccountKey(accountId) {
	return accountId.trim().toLowerCase() === DEFAULT_ACCOUNT_ID;
}
function resolveWhatsAppAccountWriteKey(cfg, accountId) {
	if (accountId !== DEFAULT_ACCOUNT_ID) return accountId;
	const accounts = cfg.channels?.whatsapp?.accounts;
	const keys = Object.keys(accounts ?? {});
	if (!accounts?.default && !keys.some((key) => !isDefaultWhatsAppAccountKey(key))) return;
	return keys.find(isDefaultWhatsAppAccountKey) ?? DEFAULT_ACCOUNT_ID;
}
function resolveWhatsAppConfigPathPrefix(cfg, accountId) {
	const key = resolveWhatsAppAccountWriteKey(cfg, accountId);
	return key === void 0 ? "channels.whatsapp" : `channels.whatsapp.accounts.${key}`;
}
function mergeWhatsAppConfig(cfg, accountId, patch, options) {
	const channelConfig = { ...cfg.channels?.whatsapp };
	const targetAccountId = resolveWhatsAppAccountWriteKey(cfg, accountId);
	const atRoot = targetAccountId === void 0;
	const accounts = { ...channelConfig.accounts };
	const lowerDefaultAccount = accountId === DEFAULT_ACCOUNT_ID && targetAccountId !== DEFAULT_ACCOUNT_ID ? accounts[DEFAULT_ACCOUNT_ID] : void 0;
	const target = atRoot ? channelConfig : {
		...accounts[targetAccountId],
		...lowerDefaultAccount
	};
	const mutableTarget = target;
	for (const [key, value] of Object.entries(patch)) {
		if (value === void 0) {
			if (options?.unsetOnUndefined?.includes(key)) delete mutableTarget[key];
			continue;
		}
		mutableTarget[key] = value;
	}
	if (!atRoot) {
		accounts[targetAccountId] = target;
		if (lowerDefaultAccount) delete accounts[DEFAULT_ACCOUNT_ID];
		channelConfig.accounts = accounts;
	}
	return {
		...cfg,
		channels: {
			...cfg.channels,
			whatsapp: channelConfig
		}
	};
}
function addWhatsAppLinkedOwner(cfg, accountId, e164) {
	const account = resolveWhatsAppAccount({
		cfg,
		accountId
	});
	const owner = normalizeWhatsAppAllowFromEntry(e164);
	const allowFrom = account.allowFrom ?? [];
	if (account.selfChatMode !== true || !owner || allowFrom.includes("*") || normalizeWhatsAppAllowFromEntries(allowFrom).includes(owner)) return;
	return mergeWhatsAppConfig(cfg, accountId, { allowFrom: [...allowFrom, owner] });
}
async function finalizeWhatsAppSetup(params) {
	const selectedAccountId = params.accountId.trim() || resolveDefaultWhatsAppAccountId(params.cfg);
	const cfg = selectedAccountId === DEFAULT_ACCOUNT_ID ? params.cfg : whatsappSetupAdapter.applyAccountConfig({
		cfg: params.cfg,
		accountId: selectedAccountId,
		input: {}
	});
	const { authDir } = resolveWhatsAppAuthDir({
		cfg,
		accountId: selectedAccountId
	});
	const linked = hasWebCredsSync(authDir);
	if (!params.options?.deferDeviceLinkToClient) {
		if (!linked) await params.prompter.note([
			t("wizard.whatsapp.scanQr"),
			t("wizard.whatsapp.credentialsStored", { authDir }),
			t("wizard.channels.docs", { link: formatDocsLink("/channels/whatsapp", "whatsapp") })
		].join("\n"), t("wizard.whatsapp.linkingTitle"));
		if (await params.prompter.confirm({
			message: linked ? t("wizard.whatsapp.relinkPrompt") : t("wizard.whatsapp.linkNowPrompt"),
			initialValue: !linked
		})) {
			let persistenceGuardFailure;
			try {
				const { loginWeb } = await import("./login-iIOZsYBY.mjs").then((n) => n.n);
				const beforeCredentialPersistence = params.options?.beforePersistentEffect ? async () => {
					try {
						await params.options?.beforePersistentEffect?.();
					} catch (error) {
						persistenceGuardFailure = { error };
						throw error;
					}
				} : void 0;
				await loginWeb(false, void 0, params.runtime, selectedAccountId, { beforeCredentialPersistence });
			} catch (error) {
				if (persistenceGuardFailure) throw persistenceGuardFailure.error;
				params.runtime.error(`WhatsApp login failed: ${String(error)}`);
				await params.prompter.note(t("wizard.channels.docs", { link: formatDocsLink("/channels/whatsapp", "whatsapp") }), t("wizard.whatsapp.helpTitle"));
			}
		} else if (!linked) await params.prompter.note(t("wizard.whatsapp.linkLater", { command: formatCliCommand("openclaw channels login") }), "WhatsApp");
	}
	const { forceAllowFrom, prompter } = params;
	const accountId = selectedAccountId.trim() || DEFAULT_ACCOUNT_ID;
	const account = resolveWhatsAppAccount({
		cfg,
		accountId
	});
	async function promptWhatsAppLinkedPhone() {
		const phone = await prompter.select({
			message: t("wizard.whatsapp.linkedPhonePrompt"),
			options: [{
				value: "personal",
				label: t("wizard.whatsapp.linkedPhonePersonal"),
				hint: t("wizard.whatsapp.linkedPhonePersonalHint")
			}, {
				value: "separate",
				label: t("wizard.whatsapp.linkedPhoneSeparate"),
				hint: t("wizard.whatsapp.linkedPhoneSeparateHint")
			}],
			initialValue: account.selfChatMode === false ? "separate" : "personal"
		});
		const allowFrom = account.allowFrom?.filter((entry) => entry !== "*");
		if (phone === "separate") {
			const keepsPolicy = account.dmPolicy !== void 0 && (account.dmPolicy !== "allowlist" || Boolean(account.allowFrom?.length));
			return mergeWhatsAppConfig(cfg, accountId, {
				selfChatMode: false,
				dmPolicy: keepsPolicy ? account.dmPolicy : "pairing"
			});
		}
		return mergeWhatsAppConfig(cfg, accountId, {
			selfChatMode: true,
			dmPolicy: "allowlist",
			allowFrom: allowFrom?.length ? allowFrom : void 0
		}, { unsetOnUndefined: ["allowFrom"] });
	}
	if (params.options?.deferDeviceLinkToClient && !forceAllowFrom) return { cfg: await promptWhatsAppLinkedPhone() };
	return { cfg: mergeWhatsAppConfig(cfg, accountId, await promptWhatsAppDmAccess({
		account,
		configPathPrefix: resolveWhatsAppConfigPathPrefix(cfg, accountId),
		forceAllowFrom,
		prompter
	}), { unsetOnUndefined: ["allowFrom"] }) };
}
export { addWhatsAppLinkedOwner, finalizeWhatsAppSetup };
