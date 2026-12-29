import { classifyQwenFailoverReason } from "./failover.js";
import { A as QWEN_TOKEN_PLAN_PROVIDER_ID, B as isQwen4MaxModelId, C as QWEN_STANDARD_GLOBAL_BASE_URL, E as QWEN_TOKEN_PLAN_DEFAULT_MODEL_REF, H as isQwenStandardOnlyModelId, J as resolveQwenTokenPlanBaseUrl, K as isQwenTokenPlanThinkingOnlyModelId, O as QWEN_TOKEN_PLAN_LEGACY_PROVIDER_ID, S as QWEN_STANDARD_CN_BASE_URL, U as isQwenTokenPlanDeepSeekV4ModelId, V as isQwenCodingPlanBaseUrl, W as isQwenTokenPlanGlmModelId, Y as supportsQwenTokenPlanGlmMaxThinking, b as QWEN_GLOBAL_BASE_URL, g as QWEN_CN_BASE_URL, m as QWEN_38_THINKING_LEVEL_IDS, q as resolveQwenDefault, y as QWEN_DEFAULT_MODEL_REF, z as isQwen38ModelId } from "./.setup/models-D1mDs9tj.mjs";
import { buildQwenProvider, buildQwenTokenPlanProvider } from "./provider-catalog.js";
import { wrapQwenProviderStream } from "./stream.js";
import { qwenVideoGenerationProvider } from "./video-generation-provider.js";
import { describeOpenAiCompatibleVideo } from "openclaw/plugin-sdk/media-understanding";
import { findNormalizedProviderValue } from "openclaw/plugin-sdk/model-ref-parse";
import { createProviderApiKeyAuthMethod } from "openclaw/plugin-sdk/provider-auth-api-key";
import { buildOpenAICompatibleLiveProviderCatalog } from "openclaw/plugin-sdk/provider-catalog-live-runtime";
import { defineSingleProviderPluginEntry } from "openclaw/plugin-sdk/provider-entry";
import { createProviderConnectionPresetAppliers } from "openclaw/plugin-sdk/provider-onboard";
// extensions/qwen/index.ts
const PROVIDER_ID = "qwen";
const LEGACY_PROVIDER_ID = "modelstudio";
const DEFAULT_QWEN_MEDIA_MODEL = "qwen3.6-plus";
const DEFAULT_QWEN_VIDEO_PROMPT = "Describe the video in detail.";
const QWEN_THINKING_LEVEL_IDS = [
	"off",
	"minimal",
	"low",
	"medium",
	"high",
	"xhigh",
	"max"
];
const QWEN_TOKEN_PLAN_GLM_NO_MAX_THINKING_LEVEL_IDS = QWEN_THINKING_LEVEL_IDS.filter((id) => id !== "max");
const qwenPresetAppliers = createProviderConnectionPresetAppliers({
	primaryModelRef: QWEN_DEFAULT_MODEL_REF,
	resolveParams: (_cfg, baseUrl) => {
		const provider = buildQwenProvider({ baseUrl });
		return {
			providerId: "qwen",
			api: provider.api ?? "openai-completions",
			baseUrl,
			catalogModels: provider.models,
			aliases: [...provider.models.flatMap((model) => [`qwen/${model.id}`, `modelstudio/${model.id}`]), {
				modelRef: QWEN_DEFAULT_MODEL_REF,
				alias: "Qwen"
			}]
		};
	}
});
const qwenTokenPlanPresetAppliers = createProviderConnectionPresetAppliers({
	primaryModelRef: QWEN_TOKEN_PLAN_DEFAULT_MODEL_REF,
	resolveParams: (_cfg, baseUrl) => {
		const provider = buildQwenTokenPlanProvider({ baseUrl });
		return {
			providerId: QWEN_TOKEN_PLAN_PROVIDER_ID,
			api: provider.api ?? "openai-completions",
			baseUrl,
			catalogModels: provider.models,
			aliases: [...provider.models.map((model) => `${QWEN_TOKEN_PLAN_PROVIDER_ID}/${model.id}`), {
				modelRef: QWEN_TOKEN_PLAN_DEFAULT_MODEL_REF,
				alias: "Qwen Token Plan"
			}]
		};
	}
});
async function resolveQwenCatalog(ctx, providerId) {
	const auth = ctx.resolveProviderApiKey(providerId);
	if (!auth.apiKey) return null;
	const providers = ctx.config.models?.providers;
	const baseUrl = findNormalizedProviderValue(providers, providerId)?.baseUrl?.trim() || (providerId === PROVIDER_ID ? findNormalizedProviderValue(providers, LEGACY_PROVIDER_ID)?.baseUrl?.trim() : void 0);
	return await buildOpenAICompatibleLiveProviderCatalog({
		discoveryMode: "strict",
		providerId,
		providerConfig: (providerId === PROVIDER_ID ? buildQwenProvider : buildQwenTokenPlanProvider)({ baseUrl }),
		apiKey: auth.apiKey,
		discoveryApiKey: auth.discoveryApiKey,
		profileId: auth.profileId
	});
}
function createQwenAuthMethod(plan, region) {
	const isStandard = plan === "standard";
	const isCn = region === "cn";
	const regionLabel = isCn ? "China" : "Global/Intl";
	const planLabel = isStandard ? "Standard" : "Coding Plan";
	const host = isStandard ? isCn ? "dashscope.aliyuncs.com" : "dashscope-intl.aliyuncs.com" : isCn ? "coding.dashscope.aliyuncs.com" : "coding-intl.dashscope.aliyuncs.com";
	const standardKey = isStandard ? "Standard" : "";
	const standardFlag = isStandard ? "standard-" : "";
	return {
		methodId: `${standardFlag}api-key${isCn ? "-cn" : ""}`,
		label: `${planLabel} API Key for ${regionLabel} (${isStandard ? "pay-as-you-go" : "subscription"})`,
		hint: `Endpoint: ${host}`,
		optionKey: `modelstudio${standardKey}ApiKey${isCn ? "Cn" : ""}`,
		flagName: `--modelstudio-${standardFlag}api-key${isCn ? "-cn" : ""}`,
		envVar: "QWEN_API_KEY",
		promptMessage: isStandard ? `Enter Qwen Cloud API key (${regionLabel} standard endpoint)` : `Enter Qwen Cloud Coding Plan API key (${regionLabel})`,
		defaultModel: QWEN_DEFAULT_MODEL_REF,
		applyConfig: (cfg) => qwenPresetAppliers.applyConfig(cfg, isStandard ? isCn ? QWEN_STANDARD_CN_BASE_URL : QWEN_STANDARD_GLOBAL_BASE_URL : isCn ? QWEN_CN_BASE_URL : QWEN_GLOBAL_BASE_URL),
		noteMessage: [
			"Manage API keys: https://home.qwencloud.com/api-keys",
			"Docs: https://docs.qwencloud.com/",
			`Endpoint: ${host}${isStandard ? "/compatible-mode/v1" : ""}`,
			isStandard ? "Models: qwen3.8-max, qwen3.8-flash, qwen3.7-plus, and other discovered models." : "Models: qwen3.5-plus, glm-5, kimi-k2.5, MiniMax-M2.5, etc."
		].join("\n"),
		noteTitle: `Qwen Cloud ${planLabel} (${regionLabel})`,
		wizard: {
			choiceHint: `Endpoint: ${host}`,
			groupLabel: "Qwen Cloud",
			groupHint: "Standard / Coding Plan (CN / Global) + multimodal roadmap"
		}
	};
}
function createQwenTokenPlanAuthMethod(region) {
	const isCn = region === "cn";
	const regionLabel = isCn ? "China" : "Global/Intl";
	const host = isCn ? "token-plan.cn-beijing.maas.aliyuncs.com" : "token-plan.ap-southeast-1.maas.aliyuncs.com";
	return createProviderApiKeyAuthMethod({
		providerId: QWEN_TOKEN_PLAN_PROVIDER_ID,
		methodId: isCn ? "api-key-cn" : "api-key",
		label: `Qwen Token Plan API Key for ${regionLabel} (subscription)`,
		hint: `Endpoint: ${host}`,
		optionKey: isCn ? "qwenTokenPlanApiKeyCn" : "qwenTokenPlanApiKey",
		flagName: isCn ? "--qwen-token-plan-api-key-cn" : "--qwen-token-plan-api-key",
		envVar: "QWEN_TOKEN_PLAN_API_KEY",
		promptMessage: `Enter Alibaba Qwen Token Plan API key (${regionLabel}, sk-sp-...)`,
		defaultModel: QWEN_TOKEN_PLAN_DEFAULT_MODEL_REF,
		applyConfig: (cfg) => qwenTokenPlanPresetAppliers.applyConfig(cfg, resolveQwenTokenPlanBaseUrl(region)),
		wizard: {
			choiceId: isCn ? "qwen-token-plan-cn" : "qwen-token-plan",
			choiceLabel: `Qwen Token Plan (${regionLabel})`,
			choiceHint: `Endpoint: ${host}`,
			groupId: "qwen",
			groupLabel: "Qwen Cloud",
			groupHint: "Standard / Coding Plan / Token Plan"
		}
	});
}
function resolveQwenTokenPlanThinkingProfile(ctx) {
	const { modelId, api } = ctx;
	const requestedDefaultLevel = api && api !== "openai-completions" ? void 0 : ctx.modelProfileDefaultThinkingLevel;
	const qwenProfile = resolveQwenThinkingProfile(ctx);
	if (qwenProfile) return (modelId === "qwen3.8-flash" || (modelId === "qwen4-max" || modelId === "qwen3.8-max") && ctx.provider === "qwen-token-plan" && (api == null || api === "openai-completions")) && requestedDefaultLevel !== void 0 ? {
		...qwenProfile,
		requestedDefaultLevel
	} : qwenProfile;
	if (isQwenTokenPlanThinkingOnlyModelId(modelId)) return {
		levels: [{
			id: "low",
			label: "on"
		}],
		defaultLevel: "low",
		preserveWhenCatalogReasoningFalse: true,
		...ctx.provider === "qwen-token-plan" && ctx.agentRuntime === "openclaw" && api === "openai-completions" && requestedDefaultLevel === "low" ? { requestedDefaultLevel } : {}
	};
	if (isQwenTokenPlanDeepSeekV4ModelId(modelId)) return {
		levels: QWEN_THINKING_LEVEL_IDS.map((id) => ({ id })),
		defaultLevel: "high",
		...ctx.provider === "qwen-token-plan" && ctx.agentRuntime === "openclaw" && modelId === "deepseek-v4-pro" && requestedDefaultLevel !== void 0 ? { requestedDefaultLevel } : {}
	};
	if (isQwenTokenPlanGlmModelId(modelId)) return {
		levels: (supportsQwenTokenPlanGlmMaxThinking(modelId) ? QWEN_THINKING_LEVEL_IDS : QWEN_TOKEN_PLAN_GLM_NO_MAX_THINKING_LEVEL_IDS).map((id) => ({ id })),
		defaultLevel: "high",
		...requestedDefaultLevel !== void 0 ? { requestedDefaultLevel } : {}
	};
}
function resolveQwenThinkingProfile(ctx) {
	const { modelId } = ctx;
	const embedded = ctx.agentRuntime === "openclaw" && (ctx.api == null || ctx.api === "openai-completions");
	if (isQwen4MaxModelId(modelId)) return {
		levels: QWEN_THINKING_LEVEL_IDS.map((id) => ({ id })),
		defaultLevel: (embedded ? resolveQwenDefault(ctx.provider, modelId) : void 0) ?? "high"
	};
	if (!isQwen38ModelId(modelId)) return;
	return {
		levels: QWEN_38_THINKING_LEVEL_IDS.map((id) => ({ id })),
		defaultLevel: (embedded ? resolveQwenDefault(ctx.provider, modelId) : void 0) ?? "xhigh"
	};
}
var qwen_default = defineSingleProviderPluginEntry({
	id: PROVIDER_ID,
	name: "Qwen Provider",
	description: "Bundled Qwen Cloud provider plugin",
	provider: {
		label: "Qwen Cloud",
		docsPath: "/providers/qwen",
		aliases: ["modelstudio", "qwencloud"],
		hookAliases: ["dashscope", "modelstudio-native"],
		auth: [
			createQwenAuthMethod("standard", "cn"),
			createQwenAuthMethod("standard", "global"),
			createQwenAuthMethod("coding", "cn"),
			createQwenAuthMethod("coding", "global")
		],
		catalog: {
			run: (ctx) => resolveQwenCatalog(ctx, PROVIDER_ID),
			staticRun: async () => ({ provider: buildQwenProvider() })
		},
		wrapStreamFn: wrapQwenProviderStream,
		wrapSimpleCompletionStreamFn: wrapQwenProviderStream,
		classifyFailoverReason: classifyQwenFailoverReason,
		resolveThinkingProfile: (ctx) => {
			const profile = resolveQwenThinkingProfile(ctx);
			const requestedDefaultLevel = ctx.modelProfileDefaultThinkingLevel;
			return profile && requestedDefaultLevel !== void 0 ? {
				...profile,
				requestedDefaultLevel
			} : profile;
		},
		normalizeConfig: ({ providerConfig }) => {
			if (!isQwenCodingPlanBaseUrl(providerConfig.baseUrl)) return;
			const models = providerConfig.models?.filter((model) => !isQwenStandardOnlyModelId(model.id));
			return models && models.length !== providerConfig.models?.length ? {
				...providerConfig,
				models
			} : void 0;
		}
	},
	register(api) {
		api.registerProvider({
			id: QWEN_TOKEN_PLAN_PROVIDER_ID,
			label: "Qwen Token Plan",
			docsPath: "/providers/qwen",
			envVars: ["QWEN_TOKEN_PLAN_API_KEY"],
			auth: [createQwenTokenPlanAuthMethod("global"), createQwenTokenPlanAuthMethod("cn")],
			catalog: {
				order: "simple",
				run: (ctx) => resolveQwenCatalog(ctx, QWEN_TOKEN_PLAN_PROVIDER_ID)
			},
			staticCatalog: {
				order: "simple",
				run: async () => ({ provider: buildQwenTokenPlanProvider() })
			},
			normalizeResolvedModel: ({ phase, provider, modelId, model }) => {
				const { compat, params } = model;
				if (phase !== "configured" || provider !== "qwen-token-plan" || model.provider !== provider || model.id !== modelId || params?.canonicalModelId !== void 0 && params.canonicalModelId !== modelId || model.api !== "openai-completions" || !model.reasoning || model.thinkingLevelMap !== void 0 || compat?.supportsReasoningEffort !== void 0 || compat?.supportedReasoningEfforts !== void 0 || compat?.reasoningEffortMap !== void 0 || compat?.thinkingFormat !== void 0 || compat?.thinkingLevels !== void 0 || compat?.defaultThinkingLevel !== void 0 || ![
					"deepseek-v4-pro",
					"glm-5",
					"glm-5.1",
					"glm-5.2"
				].includes(modelId)) return;
				const deepSeek = isQwenTokenPlanDeepSeekV4ModelId(modelId);
				return {
					...model,
					thinkingLevelMap: {
						xhigh: deepSeek ? "max" : "xhigh",
						max: deepSeek || supportsQwenTokenPlanGlmMaxThinking(modelId) ? "max" : null
					}
				};
			},
			wrapStreamFn: wrapQwenProviderStream,
			wrapSimpleCompletionStreamFn: wrapQwenProviderStream,
			classifyFailoverReason: classifyQwenFailoverReason,
			resolveThinkingProfile: resolveQwenTokenPlanThinkingProfile,
			resolveModelProfileClasses: (ctx) => {
				if (ctx.provider !== "qwen-token-plan" || ctx.runtime !== "embedded" || ctx.task !== "chat" || ctx.classes.includes("openclaw:gpt-5-prompt") || !isQwenTokenPlanThinkingOnlyModelId(ctx.modelId)) return;
				const classId = "openclaw:qwen-token-plan-thinking-only";
				return ctx.classes.includes(classId) ? ctx.classes : [...ctx.classes, classId];
			}
		});
		api.registerProvider({
			id: QWEN_TOKEN_PLAN_LEGACY_PROVIDER_ID,
			label: "Alibaba Token Plan (legacy custom config)",
			docsPath: "/providers/qwen",
			auth: [],
			wrapStreamFn: wrapQwenProviderStream,
			wrapSimpleCompletionStreamFn: wrapQwenProviderStream,
			classifyFailoverReason: classifyQwenFailoverReason
		});
		api.registerMediaUnderstandingProvider({
			id: "qwen",
			capabilities: ["image", "video"],
			defaultModels: {
				image: DEFAULT_QWEN_MEDIA_MODEL,
				video: DEFAULT_QWEN_MEDIA_MODEL
			},
			autoPriority: { video: 15 },
			describeImage: void 0,
			describeImages: void 0,
			describeVideo: (params) => describeOpenAiCompatibleVideo({
				...params,
				defaultBaseUrl: QWEN_STANDARD_GLOBAL_BASE_URL,
				defaultModel: DEFAULT_QWEN_MEDIA_MODEL,
				defaultPrompt: DEFAULT_QWEN_VIDEO_PROMPT,
				provider: "qwen",
				providerLabel: "Qwen"
			})
		});
		api.registerVideoGenerationProvider(qwenVideoGenerationProvider);
	}
});
export { qwen_default as default };
