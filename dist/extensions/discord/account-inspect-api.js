import { t as inspectDiscordAccount } from "./.setup/account-inspect-RDP6UP_c.mjs";
// extensions/discord/account-inspect-api.ts
function inspectDiscordReadOnlyAccount(cfg, accountId) {
	return inspectDiscordAccount({
		cfg,
		accountId
	});
}
export { inspectDiscordReadOnlyAccount };
