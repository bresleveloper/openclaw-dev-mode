const require_resolve_allowlist = require("./resolve-allowlist-B3iAqgjt.cjs");
let openclaw_plugin_sdk_error_runtime = require("openclaw/plugin-sdk/error-runtime");
let openclaw_plugin_sdk_provider_oauth_runtime = require("openclaw/plugin-sdk/provider-oauth-runtime");
let openclaw_plugin_sdk_provider_auth = require("openclaw/plugin-sdk/provider-auth");
// extensions/msteams/src/oauth.ts
async function loginMSTeamsDelegated(ctx, params) {
	await ctx.note(["A URL will be shown for you to open in your browser.", "After signing in, copy the redirect URL and paste it back here."].join("\n"), "MSTeams Delegated OAuth");
	const { verifier, challenge } = (0, openclaw_plugin_sdk_provider_auth.generateHexPkceVerifierChallenge)();
	const state = (0, openclaw_plugin_sdk_provider_oauth_runtime.generateOAuthState)();
	const query = new URLSearchParams({
		client_id: params.clientId,
		response_type: "code",
		redirect_uri: require_resolve_allowlist.MSTEAMS_OAUTH_REDIRECT_URI,
		scope: require_resolve_allowlist.MSTEAMS_DEFAULT_DELEGATED_SCOPES.join(" "),
		code_challenge: challenge,
		code_challenge_method: "S256",
		state,
		prompt: "consent"
	});
	const authUrl = `${require_resolve_allowlist.buildMSTeamsAuthEndpoint(params.tenantId)}?${query.toString()}`;
	ctx.progress.update("OAuth URL ready");
	ctx.log(`\nOpen this URL in your LOCAL browser:\n\n${authUrl}\n`);
	ctx.progress.update("Waiting for you to paste the callback URL...");
	const callbackInput = await ctx.prompt({
		message: "Paste the redirect URL here: ",
		validate: (value) => {
			try {
				(0, openclaw_plugin_sdk_provider_oauth_runtime.parseOAuthAuthorizationInput)(value, {
					state,
					signInUrl: authUrl
				});
				return;
			} catch (error) {
				return (0, openclaw_plugin_sdk_error_runtime.formatErrorMessage)(error);
			}
		}
	});
	const { code } = (0, openclaw_plugin_sdk_provider_oauth_runtime.parseOAuthAuthorizationInput)(callbackInput, { state });
	ctx.progress.update("Exchanging authorization code for tokens...");
	return require_resolve_allowlist.exchangeMSTeamsCodeForTokens({
		tenantId: params.tenantId,
		clientId: params.clientId,
		clientSecret: params.clientSecret,
		code,
		verifier
	});
}
exports.loginMSTeamsDelegated = loginMSTeamsDelegated;
