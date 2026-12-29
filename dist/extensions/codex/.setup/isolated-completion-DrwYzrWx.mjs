import { Tt as resolveCodexAppServerPreparedAuthHandoff } from "./shared-client-CNHnt82H.mjs";
import { i as resolveCodexAppServerHomeScope } from "./config-options-CSfl92rG.mjs";
import { n as resolveCodexBoundedTurnLaunch } from "./bounded-turn-isolation-DqqX6jGf.mjs";
import { runBoundedCodexAppServerTurn } from "./bounded-turn-Dp1dZi7w.mjs";
import "./config-xpbfYeW4.mjs";
import { o as createAttributedCodexAssistantMessage } from "./event-projector-assistant-message-D_Hji7By.mjs";
import { r as assertCodexPassiveTurnItems } from "./protocol-validators-B9OKHiIf.mjs";
import { r as isJsonObject } from "./protocol-CfYg6oj5.mjs";
import { t as readCodexSupportedReasoningEfforts } from "./reasoning-effort-CmLom0VL.mjs";
import { r as isCodexResponsesOAuth } from "./responses-oauth-nlc8-s5x.mjs";
// extensions/codex/src/app-server/isolated-completion.ts
async function runCodexIsolatedCompletion(params, options) {
	params.assertCurrent?.();
	const authorization = params.authorization;
	const pluginConfig = options.pluginConfig ?? {};
	const homeScope = resolveCodexAppServerHomeScope({ appServer: pluginConfig.appServer });
	let preparedAuth;
	let profile;
	let baseUrl;
	let authRequirement;
	let modelId = params.modelId;
	let supportedReasoningEfforts;
	if (authorization.owner === "host") {
		const { model, auth } = authorization;
		if (model.api !== "openai-responses" || auth.mode !== "api-key" || !auth.apiKey) throw new Error("Codex native isolated completion requires prepared Responses API-key auth or a harness-owned OAuth profile.");
		if (Object.keys(model.headers ?? {}).length > 0) throw new Error("Codex native isolated completion cannot preserve prepared custom headers.");
		baseUrl = model.baseUrl;
		if (!baseUrl) throw new Error("Codex native isolated completion requires its prepared Responses endpoint.");
		modelId = model.id;
		authRequirement = "api-key";
		preparedAuth = {
			kind: "api-key",
			apiKey: auth.apiKey
		};
		supportedReasoningEfforts = readCodexSupportedReasoningEfforts(model.compat);
	} else {
		authRequirement = authorization.plan.modelRoute?.authRequirement;
		const handoff = await resolveCodexAppServerPreparedAuthHandoff({
			authRequirement,
			authProfileId: authorization.plan.forwardedAuthProfileId,
			authProfileStore: authorization.authProfileStore,
			agentDir: params.agentDir,
			homeScope,
			config: params.config,
			subscriptionProfileRequiredError: "Prepared Codex subscription route requires a scoped native OAuth or token profile.",
			subscriptionProfileUnusableError: `Prepared Codex auth profile "${authorization.plan.forwardedAuthProfileId}" is unusable.`
		});
		preparedAuth = handoff.preparedAuth;
		profile = preparedAuth ? void 0 : handoff.authProfileId;
		if (homeScope === "agent") baseUrl = authorization.plan.modelRoute?.baseUrl;
	}
	params.assertCurrent?.();
	const outputSchema = isJsonObject(params.outputSchema) ? params.outputSchema : void 0;
	const { isolation, commandSource } = resolveCodexBoundedTurnLaunch(options);
	const nativeSubscriptionCommand = authRequirement === "subscription" && isolation === "private-stdio" && (commandSource === "config" || commandSource === "env");
	const streamParams = params.streamParamsMode === "preferred" && (isCodexResponsesOAuth(preparedAuth) || nativeSubscriptionCommand) ? void 0 : params.streamParams;
	const hasStreamParams = streamParams?.maxTokens !== void 0 || streamParams?.temperature !== void 0;
	if (hasStreamParams && isCodexResponsesOAuth(preparedAuth)) throw new Error("ChatGPT token sharing does not support explicit token or temperature limits; select an API-key model.");
	if (authRequirement === "api-key" && !baseUrl) throw new Error("Codex native isolated completion requires its prepared Responses endpoint.");
	if (authRequirement === "api-key" && isolation !== "private-stdio") throw new Error("Prepared Codex API routes require a private stdio app-server; no direct fallback was attempted.");
	const launchAdmission = params.allowProcessReuse === void 0 ? void 0 : params.allowProcessReuse ? "no-operator-authority" : "operator";
	const result = await runBoundedCodexAppServerTurn({
		config: params.config,
		model: {
			mode: "required",
			id: modelId
		},
		...preparedAuth ? { preparedAuth } : { profile },
		...baseUrl ? {
			modelProvider: "openai",
			threadConfig: { openai_base_url: baseUrl }
		} : {},
		authRequirement,
		requireInferenceRoute: authRequirement === "api-key" || hasStreamParams,
		timeoutMs: params.timeoutMs,
		thinkLevel: params.thinkLevel,
		supportedReasoningEfforts,
		streamParams,
		signal: params.abortSignal,
		assertCurrent: params.assertCurrent,
		agentDir: params.agentDir,
		authProfileStore: authorization.owner === "harness" ? authorization.authProfileStore : void 0,
		options,
		taskLabel: "isolated completion",
		launchReason: params.purpose,
		launchAdmission,
		privateClientScope: params.allowProcessReuse ? [
			params.agentId,
			authorization.owner,
			authorization.owner === "host" ? authorization.auth.profileId : void 0,
			baseUrl
		] : void 0,
		developerInstructions: params.systemPrompt,
		input: [{
			type: "text",
			text: params.prompt,
			text_elements: []
		}],
		...outputSchema ? { outputSchema } : {},
		requiredModalities: ["text"],
		isolation,
		requireNoExternalCapabilities: true,
		allowEmptyText: params.outputTextPolicy === "strict-visible"
	});
	params.assertCurrent?.();
	assertCodexPassiveTurnItems(result.items, result.submittedInput, "isolated completion", { allowManagedHookPrompts: result.managedHooksEnabled });
	return { assistant: createAttributedCodexAssistantMessage({
		api: authRequirement === "api-key" ? "openai-responses" : "openai-chatgpt-responses",
		provider: params.provider,
		modelId: result.model
	}, result.text, {
		tokenUsage: result.usage,
		aborted: false,
		promptError: null
	}) };
}
export { runCodexIsolatedCompletion };
