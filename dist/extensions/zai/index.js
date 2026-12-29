import { detectZaiEndpoint } from "./detect.js";
import { d as openclaw_plugin_default, l as buildZaiModelDefinition, u as resolveZaiBaseUrl } from "./.setup/model-definitions-D0pa6LfG.mjs";
import { applyZaiConnectionConfig, applyZaiProviderConnectionConfig, resolveZaiModelId } from "./onboard.js";
import { n as resolveZaiReasoningEffort, r as zaiReasoningEffortTiers, t as resolveThinkingProfile } from "./.setup/provider-policy-api-DlTHiXG1.mjs";
import { buildZaiVideoGenerationProvider } from "./video-generation-provider.js";
import { resolveOpenAIRequestReasoning } from "openclaw/plugin-sdk/llm";
import { applyAuthProfileConfig, buildApiKeyCredential, captureProviderApiKey, normalizeOptionalSecretInput, persistProviderApiKey } from "openclaw/plugin-sdk/provider-auth-api-key";
import { defineSingleProviderPluginEntry } from "openclaw/plugin-sdk/provider-entry";
import { buildProviderReplayFamilyHooks, resolveFamilyForwardCompatModel } from "openclaw/plugin-sdk/provider-model-shared";
import { createToolStreamWrapper, defaultToolStreamExtraParams, mapAssistantMessageStream, resolveOpenAICompatibleEffortTiers, streamWithPayloadPatch, transformProviderStreamMessages } from "openclaw/plugin-sdk/provider-stream-shared";
import { fetchZaiUsage } from "openclaw/plugin-sdk/provider-usage";
import { isRecord, normalizeLowercaseStringOrEmpty } from "openclaw/plugin-sdk/string-coerce-runtime";
// extensions/zai/index.ts
const PROVIDER_ID = "zai";
const PROVIDER_ALIASES = Object.entries(openclaw_plugin_default.modelCatalog.aliases).filter(([, target]) => target.provider === PROVIDER_ID).map(([alias]) => alias);
const RETRY_AFTER_SUFFIX = /; Retry-After: \S+ seconds$/;
const PLAN_WINDOW_CODES = /* @__PURE__ */ new Set([
	"1308",
	"1309",
	"1310",
	"1314",
	"1316",
	"1317",
	"1318",
	"1319",
	"1320",
	"1321"
]);
const EXPIRED_ENTERPRISE_PLAN_MESSAGES = /* @__PURE__ */ new Set(["Your enterprise package has expired. Please contact your enterprise administrator.", "您的企业套餐已失效，请联系企业管理员。"]);
function isPlanWindowDetail(detail, code) {
	const expiry = code === "1314" ? EXPIRED_ENTERPRISE_PLAN_MESSAGES : void 0;
	if (!detail || detail === "status code (no body)" || expiry?.has(detail)) return true;
	if (!detail.startsWith("{")) return false;
	try {
		const error = JSON.parse(detail);
		return isRecord(error) && (error.code === code || error.code === Number(code)) && Object.entries(error).every(([key, value]) => key === "code" || value == null || typeof value === "string" && !value.trim() || key === "message" && typeof value === "string" && expiry?.has(value));
	} catch {
		return false;
	}
}
function withPlanWindowErrors(streamFn) {
	return (model, context, options) => mapAssistantMessageStream(streamFn(model, context, options), (stream) => transformProviderStreamMessages(stream, (message) => {
		if (message.stopReason !== "error" || message.errorType?.trim()) return;
		const code = message.errorCode?.trim();
		if (!code || !PLAN_WINDOW_CODES.has(code)) return;
		const text = message.errorMessage?.replace(RETRY_AFTER_SUFFIX, "");
		const detail = /^429\b:?\s*(.*)$/s.exec(text ?? "")?.[1];
		if (detail === void 0 || !isPlanWindowDetail(detail, code)) return;
		const body = message.errorBody?.trim();
		if (!body || body === detail || isPlanWindowDetail(body, code)) message.errorType = "usage_limit_reached";
	}, { includeError: true }));
}
const GLM5_TEMPLATE_MODEL_ID = "glm-4.7";
const PROFILE_ID = "zai:default";
function wrapZaiStreamFn(ctx) {
	const streamFn = createToolStreamWrapper(ctx.streamFn, ctx.extraParams?.tool_stream !== false);
	const preserveThinking = ctx.extraParams?.preserveThinking === true || ctx.extraParams?.preserve_thinking === true;
	const reasoningEffort = resolveZaiReasoningEffort(ctx.modelId, ctx.thinkingLevel);
	const disableThinking = ctx.thinkingLevel === "off" && !reasoningEffort;
	if (!disableThinking && !preserveThinking && !reasoningEffort) return streamFn;
	return (model, context, options) => {
		if ((ctx.sourceApi ?? model.api) !== "openai-completions" || model.provider !== PROVIDER_ID) return streamFn(model, context, options);
		const tiers = zaiReasoningEffortTiers(ctx.modelId);
		const { allowed, mapped, disabled, override, clearsEffort, configuredThinking, configuredSwitch, acceptsEdit, applySwitch, switchDisabled } = resolveOpenAICompatibleEffortTiers(model, ctx.thinkingLevel, tiers, ctx.thinkingLevel, ctx.extraParams);
		const offTarget = resolveZaiReasoningEffort(ctx.modelId, "off");
		const target = disabled ? offTarget : mapped ?? reasoningEffort;
		let offEffort;
		const effort = target && (allowed.findLast((tier) => tiers.indexOf(tier) <= tiers.indexOf(target)) ?? allowed[0]);
		const turnOff = disableThinking || disabled && !target || reasoningEffort !== void 0 && !offTarget && !effort && (override === "none" || override === "off");
		return streamWithPayloadPatch(streamFn, model, context, options, (payload) => {
			const keepThinking = configuredThinking !== void 0 && payload.thinking === configuredThinking;
			const applied = override && payload.reasoning_effort === override ? override : void 0;
			if (turnOff) {
				const scalar = payload.reasoning_effort;
				offEffort ??= typeof scalar === "string" && (scalar === "none" || scalar === "off" || scalar === resolveOpenAIRequestReasoning(model, "off").effort) ? scalar : false;
				const enabled = configuredSwitch ?? false;
				if (!keepThinking) payload.thinking = { type: enabled ? "enabled" : "disabled" };
				applySwitch(payload, enabled);
				if (clearsEffort(scalar)) return;
				const selected = applied ?? (!enabled && offEffort);
				if (selected) payload.reasoning_effort = selected;
				else delete payload.reasoning_effort;
				return;
			}
			if (reasoningEffort) {
				const keepDisabled = keepThinking && isRecord(configuredThinking) && configuredThinking.type === "disabled";
				const selected = applied ?? (keepDisabled || configuredSwitch === false ? void 0 : effort);
				if (selected) {
					if (configuredSwitch !== void 0 || disabled && offTarget && !applied) applySwitch(payload, configuredSwitch ?? true);
					else delete payload.enable_thinking;
					payload.reasoning_effort = selected;
					if (!keepThinking) delete payload.thinking;
				} else {
					delete payload.reasoning_effort;
					const enabled = configuredSwitch ?? !keepDisabled;
					applySwitch(payload, enabled);
					if (!keepThinking && (!enabled || !isRecord(payload.thinking) || payload.thinking.type !== "enabled")) payload.thinking = { type: enabled ? "enabled" : "disabled" };
				}
			}
			if (preserveThinking && !keepThinking && configuredSwitch !== false) payload.thinking = {
				type: "enabled",
				clear_thinking: false
			};
		}, (payload, restore) => {
			const scalar = payload.reasoning_effort;
			const admitted = acceptsEdit(scalar);
			const scalarOff = scalar === "off" || scalar === "none";
			const switchOnly = reasoningEffort && !turnOff && !effort && configuredSwitch === void 0 && configuredThinking === void 0;
			const switchOff = switchOnly && (admitted && scalarOff || (scalar === void 0 || admitted) && switchDisabled(payload));
			if (switchOff && !offTarget) {
				applySwitch(payload, false);
				payload.thinking = { type: "disabled" };
				return;
			}
			if (switchOff || disabled || turnOff || configuredSwitch === false || reasoningEffort !== void 0 && (scalar === void 0 ? !effort : !admitted)) {
				restore();
				if (clearsEffort(scalar) || switchOnly && admitted && !scalarOff) payload.reasoning_effort = scalar;
			} else if (configuredSwitch) applySwitch(payload, true);
		});
	};
}
function readRowDefaultReasoning(compat) {
	if (typeof compat !== "object" || compat === null || !("defaultThinkingLevel" in compat)) return;
	switch (compat.defaultThinkingLevel) {
		case "off":
		case "minimal":
		case "low":
		case "medium":
		case "high":
		case "xhigh":
		case "max": return compat.defaultThinkingLevel;
		default: return;
	}
}
function wrapZaiSimpleCompletionStreamFn(ctx) {
	return (model, context, options) => {
		const selectedReasoning = options?.reasoning ?? ctx.thinkingLevel ?? readRowDefaultReasoning(model.compat);
		const thinkingLevel = selectedReasoning ?? resolveThinkingProfile({
			provider: ctx.provider,
			modelId: model.id
		}).defaultLevel;
		const forwarded = selectedReasoning ?? (thinkingLevel === "low" && !resolveZaiReasoningEffort(model.id, thinkingLevel) ? thinkingLevel : void 0);
		const nextOptions = options?.reasoning === void 0 && forwarded && forwarded !== "adaptive" ? {
			...options,
			reasoning: forwarded
		} : options;
		return wrapZaiStreamFn({
			...ctx,
			modelId: model.id,
			thinkingLevel
		})(model, context, nextOptions);
	};
}
async function promptForZaiEndpoint(ctx) {
	return await ctx.prompter.select({
		message: "Select Z.AI endpoint",
		initialValue: "global",
		options: [
			{
				value: "global",
				label: "Global",
				hint: "Z.AI Global (api.z.ai)"
			},
			{
				value: "cn",
				label: "CN",
				hint: "Z.AI CN (open.bigmodel.cn)"
			},
			{
				value: "coding-global",
				label: "Coding-Plan-Global",
				hint: "GLM Coding Plan Global (api.z.ai)"
			},
			{
				value: "coding-cn",
				label: "Coding-Plan-CN",
				hint: "GLM Coding Plan CN (open.bigmodel.cn)"
			}
		]
	});
}
async function runZaiApiKeyAuth(ctx, endpoint) {
	const { apiKey, input, mode } = await captureProviderApiKey(ctx, {
		token: normalizeOptionalSecretInput(ctx.opts?.zaiApiKey) ?? normalizeOptionalSecretInput(ctx.opts?.token),
		tokenProvider: normalizeOptionalSecretInput(ctx.opts?.zaiApiKey) ? PROVIDER_ID : normalizeOptionalSecretInput(ctx.opts?.tokenProvider),
		expectedProviders: [PROVIDER_ID, "z-ai"],
		provider: PROVIDER_ID,
		envLabel: "ZAI_API_KEY",
		promptMessage: "Enter Z.AI API key",
		missingInputMessage: "Missing Z.AI API key."
	});
	const detected = await detectZaiEndpoint({
		apiKey,
		...endpoint ? { endpoint } : {}
	});
	const modelIdOverride = detected?.modelId;
	const preset = {
		endpoint: detected?.endpoint ?? endpoint ?? await promptForZaiEndpoint(ctx),
		...modelIdOverride ? { modelId: modelIdOverride } : {}
	};
	return {
		profiles: [{
			profileId: PROFILE_ID,
			credential: buildApiKeyCredential(PROVIDER_ID, input, void 0, mode ? { secretInputMode: mode } : void 0)
		}],
		configPatch: applyZaiProviderConnectionConfig(ctx.config, preset),
		defaultModel: `zai/${resolveZaiModelId(preset)}`,
		...detected?.note ? { notes: [detected.note] } : {}
	};
}
async function runZaiApiKeyAuthNonInteractive(ctx, endpoint) {
	const resolved = await ctx.resolveApiKey({
		provider: PROVIDER_ID,
		flagValue: normalizeOptionalSecretInput(ctx.opts.zaiApiKey),
		flagName: "--zai-api-key",
		envVar: "ZAI_API_KEY"
	});
	if (!resolved) return null;
	const detected = await detectZaiEndpoint({
		apiKey: resolved.key,
		...endpoint ? { endpoint } : {}
	});
	const modelIdOverride = detected?.modelId;
	const nextEndpoint = detected?.endpoint ?? endpoint;
	if (!await persistProviderApiKey(ctx, PROFILE_ID, {
		provider: PROVIDER_ID,
		resolved
	})) return null;
	const next = applyAuthProfileConfig(ctx.config, {
		profileId: PROFILE_ID,
		provider: PROVIDER_ID,
		mode: "api_key"
	});
	return applyZaiConnectionConfig(next, {
		...nextEndpoint ? { endpoint: nextEndpoint } : {},
		...modelIdOverride ? { modelId: modelIdOverride } : {}
	});
}
function buildZaiApiKeyMethod(choice) {
	const endpoint = [
		"global",
		"cn",
		"coding-global",
		"coding-cn"
	].find((id) => id === choice.method);
	return {
		id: choice.method,
		label: choice.choiceLabel,
		hint: choice.choiceHint,
		kind: "api_key",
		wizard: {
			choiceId: choice.choiceId,
			choiceLabel: choice.choiceLabel,
			...choice.choiceHint ? { choiceHint: choice.choiceHint } : {},
			groupId: choice.groupId,
			groupLabel: choice.groupLabel,
			groupHint: choice.groupHint
		},
		run: async (ctx) => await runZaiApiKeyAuth(ctx, endpoint),
		runNonInteractive: async (ctx) => await runZaiApiKeyAuthNonInteractive(ctx, endpoint)
	};
}
var zai_default = defineSingleProviderPluginEntry({
	id: PROVIDER_ID,
	name: "Z.AI Provider",
	description: "Bundled Z.AI provider plugin",
	manifest: openclaw_plugin_default,
	provider: {
		label: "Z.AI",
		aliases: PROVIDER_ALIASES,
		docsPath: "/providers/models",
		envVars: ["ZAI_API_KEY", "Z_AI_API_KEY"],
		auth: [],
		extraAuth: openclaw_plugin_default.providerAuthChoices.map(buildZaiApiKeyMethod),
		catalog: {
			allowExplicitBaseUrl: true,
			liveModelDiscovery: true,
			discoveryMode: "strict"
		},
		resolveDynamicModel: (ctx) => resolveFamilyForwardCompatModel({
			providerId: PROVIDER_ID,
			ctx,
			cases: [{
				match: (id) => id.startsWith("glm-5"),
				templateIds: [GLM5_TEMPLATE_MODEL_ID],
				patch: ({ modelId, template }) => {
					const def = buildZaiModelDefinition({ id: modelId });
					return {
						name: def.name,
						baseUrl: ctx.providerConfig?.baseUrl ?? template?.baseUrl ?? resolveZaiBaseUrl(),
						api: "openai-completions",
						provider: PROVIDER_ID,
						reasoning: def.reasoning,
						input: def.input,
						cost: def.cost,
						contextWindow: def.contextWindow,
						maxTokens: def.maxTokens
					};
				}
			}],
			preserveExisting: true,
			synthesize: true
		}),
		classifyFailoverReason: ({ code, status, errorMessage }) => {
			if (code?.trim() !== "1113") return;
			return status === 429 || status === void 0 && errorMessage.replace(RETRY_AFTER_SUFFIX, "") === "429" ? "billing" : void 0;
		},
		matchesPrimaryResponseContextOverflow: (code) => code === "1261",
		matchesContextOverflowError: ({ code, status, errorMessage, provider }) => {
			const route = normalizeLowercaseStringOrEmpty(provider);
			return code === "1261" && (route === PROVIDER_ID || PROVIDER_ALIASES.includes(route)) && (status === void 0 || status === 400) || /\b(?:tokens? in request more than max tokens? allowed|prompt exceeds max(?:imum)? length)\b/i.test(errorMessage);
		},
		...buildProviderReplayFamilyHooks({
			family: "openai-compatible",
			dropReasoningFromHistory: false
		}),
		prepareExtraParams: (ctx) => defaultToolStreamExtraParams(ctx.extraParams),
		resolveRequestOutputTokens: (_model, _options, transportLimit) => transportLimit,
		wrapStreamFn: (ctx) => withPlanWindowErrors(wrapZaiStreamFn(ctx)),
		wrapSimpleCompletionStreamFn: (ctx) => withPlanWindowErrors(wrapZaiSimpleCompletionStreamFn(ctx)),
		resolveThinkingProfile,
		isModernModelRef: ({ modelId }) => {
			const lower = normalizeLowercaseStringOrEmpty(modelId);
			return lower.startsWith("glm-5") || lower.startsWith("glm-4.7");
		},
		resolveUsageAuth: async (ctx) => {
			const apiKey = (await ctx.resolveApiKeyCandidatesFromConfigAndStore?.({
				providerIds: [PROVIDER_ID, "z-ai"],
				envDirect: [ctx.env.ZAI_API_KEY, ctx.env.Z_AI_API_KEY]
			}))?.[0];
			return apiKey ? { token: apiKey } : null;
		},
		fetchUsageSnapshot: async (ctx) => await fetchZaiUsage(ctx.token, ctx.timeoutMs, ctx.fetchFn),
		isCacheTtlEligible: () => true
	},
	register(api) {
		api.registerMediaUnderstandingProvider({
			id: "zai",
			capabilities: ["image"],
			defaultModels: { image: "glm-4.6v" },
			autoPriority: { image: 60 },
			describeImage: void 0,
			describeImages: void 0
		});
		api.registerVideoGenerationProvider(buildZaiVideoGenerationProvider());
	}
});
export { zai_default as default };
