import { i as resolveModelProfileClasses, n as resolveBedrockCacheRetention, r as resolveBedrockPromptCachePolicy, t as resolveBedrockCachePoint } from "./.setup/bedrock-options-aiKIUHlb.mjs";
import { loadBedrockControlPlaneSdk, runBedrockControlPlaneRequest } from "./control-plane.js";
import { bedrockMemoryEmbeddingProviderAdapter } from "./memory-embedding-adapter.js";
import { resolveBedrockOptions, streamSimpleBedrock } from "./stream.runtime.js";
import { a as resolveBedrockNativeThinkingLevelMap, n as isAmazonErgoModel, o as resolveBedrockThinkingProfile, s as supportsBedrockNativeMaxEffort } from "./.setup/thinking-policy-DtGM_bYF.mjs";
import { hasRuntimeContextMarker } from "openclaw/plugin-sdk/llm";
import { resolvePluginConfigObject } from "openclaw/plugin-sdk/plugin-config-runtime";
import { resolveAwsSdkEnvVarName } from "openclaw/plugin-sdk/provider-auth-runtime";
import { runLiveProviderCatalog } from "openclaw/plugin-sdk/provider-catalog-live-runtime";
import { buildProviderReplayFamilyHooks, isReleasedAdaptiveClaudeGeneration, normalizeProviderId, requiresClaudeDefaultSampling, resolveClaudeFable5ModelIdentity, resolveClaudeModelIdentity, resolveClaudeMythos5ModelIdentity, resolveClaudeOpus5ModelIdentity, resolveClaudeSonnet5ModelIdentity } from "openclaw/plugin-sdk/provider-model-shared";
import { createPayloadPatchStreamWrapper } from "openclaw/plugin-sdk/provider-stream-shared";
import { splitSystemPromptCacheBoundary } from "openclaw/plugin-sdk/provider-transport-runtime";
import { asOptionalRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
// extensions/amazon-bedrock/register.sync.runtime.ts
const BEDROCK_SERVICE_TIER_VALUES = [
	"flex",
	"priority",
	"default",
	"reserved"
];
function isAnthropicBedrockModel(modelId) {
	const normalized = modelId.trim().toLowerCase();
	if (normalized.includes("anthropic.claude") || normalized.includes("anthropic/claude")) return true;
	if (/^arn:aws(-cn|-us-gov)?:bedrock:/.test(normalized) && normalized.includes(":application-inference-profile/")) return (normalized.split(":application-inference-profile/")[1] ?? "").includes("claude");
	return false;
}
const bedrockStreamFn = (model, context, options) => {
	if (model.api !== "bedrock-converse-stream") throw new Error(`Amazon Bedrock stream received unsupported API: ${model.api}`);
	return streamSimpleBedrock(model, context, options);
};
function createBedrockNoCacheWrapper(baseStreamFn) {
	const underlying = baseStreamFn ?? bedrockStreamFn;
	return (model, context, options) => underlying(model, context, {
		...options,
		cacheRetention: "none"
	});
}
const BEDROCK_APP_INFERENCE_PROFILE_RE = /^arn:aws(-cn|-us-gov)?:bedrock:.*:application-inference-profile\//i;
function isBedrockAppInferenceProfile(modelId) {
	return BEDROCK_APP_INFERENCE_PROFILE_RE.test(modelId);
}
const appProfileTraitsCache = /* @__PURE__ */ new Map();
async function resolveAppProfileTraits(modelId, fallbackRegion, signal, profileName) {
	const cached = appProfileTraitsCache.get(modelId);
	if (cached) return cached;
	let client;
	try {
		signal?.throwIfAborted();
		const region = modelId.split(":")[3] || fallbackRegion;
		const sdk = await loadBedrockControlPlaneSdk();
		signal?.throwIfAborted();
		const controlPlaneClient = sdk.createClient(region);
		client = controlPlaneClient;
		const command = sdk.createGetInferenceProfileCommand({ inferenceProfileIdentifier: modelId });
		const modelArns = ((await runBedrockControlPlaneRequest({
			operation: "Bedrock GetInferenceProfile",
			signal,
			send: (options) => controlPlaneClient.send(command, options)
		})).models ?? []).map((model) => model.modelArn ?? "");
		const cachePolicies = modelArns.map((id) => resolveBedrockPromptCachePolicy({ id }));
		const traits = {
			cachePolicy: cachePolicies.length > 0 && cachePolicies.every((policy) => policy === "claude" || policy === "claude-short") ? cachePolicies.includes("claude-short") ? "claude-short" : "claude" : void 0,
			omitTemperature: modelArns.some((id) => requiresClaudeDefaultSampling({ id }))
		};
		const canonicalModelIds = new Set(modelArns.map((arn) => resolveClaudeModelIdentity({ id: arn.split("/").pop() ?? arn })));
		const [canonicalModelId] = canonicalModelIds;
		if (canonicalModelIds.size === 1 && canonicalModelId?.startsWith("claude-")) traits.canonicalModelId = canonicalModelId;
		appProfileTraitsCache.set(modelId, traits);
		return traits;
	} catch {
		signal?.throwIfAborted();
		const nameRef = { id: profileName ?? "" };
		return {
			cachePolicy: isAnthropicBedrockModel(modelId) ? "claude-short" : void 0,
			omitTemperature: requiresClaudeDefaultSampling({ id: modelId }),
			...isReleasedAdaptiveClaudeGeneration(nameRef) ? { canonicalModelId: resolveClaudeModelIdentity(nameRef) } : {}
		};
	} finally {
		client?.destroy();
	}
}
function hasCachePoint(blocks) {
	return blocks?.some((b) => b.cachePoint != null) === true;
}
function injectBedrockCachePoints(payload, cachePoint, context) {
	if (!cachePoint) return;
	const point = { cachePoint };
	const system = payload.system;
	if (Array.isArray(system) && system.length > 0 && !hasCachePoint(system)) {
		const split = context.systemPrompt && splitSystemPromptCacheBoundary(context.systemPrompt);
		if (!split || split.stablePrefix) system.splice(split ? 1 : system.length, 0, point);
	}
	if (context.messages.some(hasRuntimeContextMarker)) return;
	const messages = payload.messages;
	if (Array.isArray(messages)) {
		let remaining = 2;
		for (let index = messages.length - 1; index >= 0; index--) {
			const message = messages[index];
			if (message?.role === "user" && Array.isArray(message.content)) {
				if (!hasCachePoint(message.content)) message.content.push(point);
				if (--remaining === 0) break;
			}
		}
	}
}
function registerAmazonBedrockPlugin(api) {
	const providerId = "amazon-bedrock";
	const bedrockRegionRe = /bedrock-runtime\.([a-z0-9-]+)\.amazonaws\./;
	const bedrockContextOverflowPatterns = [
		/ValidationException.*(?:input is too long|max input token|input token.*exceed)/i,
		/ValidationException.*(?:exceeds? the (?:maximum|max) (?:number of )?(?:input )?tokens)/i,
		/ModelStreamErrorException.*(?:Input is too long|too many input tokens)/i
	];
	const deprecatedTemperatureValidationRe = /ValidationException[\s\S]*(?:invalid_request_error[\s\S]*)?temperature[\s\S]*deprecated|ValidationException[\s\S]*deprecated[\s\S]*temperature/i;
	const anthropicByModelReplayHooks = buildProviderReplayFamilyHooks({ family: "anthropic-by-model" });
	const startupPluginConfig = api.pluginConfig ?? {};
	function resolveCurrentPluginConfig(config) {
		return resolvePluginConfigObject(config, providerId) ?? (config ? void 0 : startupPluginConfig);
	}
	api.registerEmbeddingProvider(bedrockMemoryEmbeddingProviderAdapter);
	function omitUnsupportedClaudePayloadTemperature(payload) {
		const inferenceConfig = payload.inferenceConfig;
		if (!inferenceConfig || typeof inferenceConfig !== "object") return;
		delete inferenceConfig.temperature;
	}
	function extractRegionFromBaseUrl(baseUrl) {
		if (!baseUrl) return;
		return bedrockRegionRe.exec(baseUrl)?.[1];
	}
	function resolveBedrockRegion(config, selectedProvider) {
		const providers = config?.models?.providers ?? {};
		const exact = providers[selectedProvider]?.baseUrl;
		const exactRegion = extractRegionFromBaseUrl(exact);
		if (exactRegion) return exactRegion;
		for (const [key, value] of Object.entries(providers)) {
			if (key === selectedProvider || normalizeProviderId(key) !== normalizeProviderId(selectedProvider)) continue;
			const region = extractRegionFromBaseUrl(value.baseUrl);
			if (region) return region;
		}
	}
	api.registerProvider({
		id: providerId,
		hookAliases: ["bedrock-converse-stream"],
		label: "Amazon Bedrock",
		docsPath: "/providers/models",
		auth: [],
		catalog: {
			order: "simple",
			run: (ctx) => runLiveProviderCatalog({
				providerId,
				run: async () => {
					const { resolveImplicitBedrockProvider } = await import("./discovery.js");
					const implicit = await resolveImplicitBedrockProvider({
						discoveryMode: "strict",
						pluginConfig: resolveCurrentPluginConfig(ctx.config),
						env: ctx.env
					});
					return implicit ? { provider: implicit } : null;
				}
			})
		},
		resolveConfigApiKey: ({ env }) => resolveAwsSdkEnvVarName(env),
		normalizeResolvedModel: ({ modelId, model }) => {
			const thinkingLevelMap = resolveBedrockNativeThinkingLevelMap(modelId, model.params);
			if (!thinkingLevelMap) return;
			const reasoning = model.reasoning || isAmazonErgoModel({
				id: modelId,
				params: model.params
			}) || resolveClaudeFable5ModelIdentity({
				id: modelId,
				params: model.params
			}) !== void 0 || resolveClaudeMythos5ModelIdentity({
				id: modelId,
				params: model.params
			}) !== void 0 || resolveClaudeOpus5ModelIdentity({
				id: modelId,
				params: model.params
			}) !== void 0;
			const current = model.thinkingLevelMap;
			const currentEfforts = current;
			if (reasoning === model.reasoning && Object.entries(thinkingLevelMap).every(([level, effort]) => currentEfforts?.[level] === effort)) return;
			return {
				...model,
				reasoning,
				thinkingLevelMap: {
					...thinkingLevelMap,
					...current
				}
			};
		},
		supportsSystemPromptCacheBoundary: true,
		resolveRequestOutputTokens: (model, options) => model.api === "bedrock-converse-stream" ? resolveBedrockOptions(model, options).maxTokens : void 0,
		createStreamFn: ({ model }) => model.api === "bedrock-converse-stream" ? bedrockStreamFn : void 0,
		...anthropicByModelReplayHooks,
		wrapStreamFn: ({ provider, modelId, config, model, streamFn, thinkingLevel, extraParams }) => {
			const currentPluginConfig = resolveCurrentPluginConfig(config);
			const currentGuardrail = currentPluginConfig?.guardrail;
			const modelRef = {
				id: modelId,
				params: model?.params
			};
			const fable5 = resolveClaudeFable5ModelIdentity(modelRef) !== void 0;
			const opus5 = resolveClaudeOpus5ModelIdentity(modelRef) !== void 0;
			const sonnet5 = resolveClaudeSonnet5ModelIdentity(modelRef) !== void 0;
			const canonicalModelId = resolveClaudeModelIdentity(modelRef);
			const supportsNativeMax = supportsBedrockNativeMaxEffort(modelId, model?.params);
			const heuristicMatch = isAnthropicBedrockModel(modelId);
			let wrapped = resolveBedrockPromptCachePolicy(modelRef) === "nova" || heuristicMatch || canonicalModelId.startsWith("claude-") || isBedrockAppInferenceProfile(modelId) ? streamFn : createBedrockNoCacheWrapper(streamFn);
			if (wrapped && currentGuardrail?.guardrailIdentifier && currentGuardrail.guardrailVersion) wrapped = createPayloadPatchStreamWrapper(wrapped, ({ payload }) => {
				payload.guardrailConfig = {
					guardrailIdentifier: currentGuardrail.guardrailIdentifier,
					guardrailVersion: currentGuardrail.guardrailVersion,
					...currentGuardrail.streamProcessingMode ? { streamProcessingMode: currentGuardrail.streamProcessingMode } : {},
					...currentGuardrail.trace ? { trace: currentGuardrail.trace } : {}
				};
			});
			let serviceTier;
			const rawServiceTier = extraParams?.serviceTier ?? extraParams?.service_tier;
			if (typeof rawServiceTier === "string") {
				const normalized = rawServiceTier.trim().toLowerCase();
				serviceTier = BEDROCK_SERVICE_TIER_VALUES.find((candidate) => candidate === normalized);
				if (!serviceTier) api.logger.warn(`ignoring invalid Bedrock service_tier param: ${rawServiceTier}`);
			}
			if (serviceTier && wrapped) {
				if ((fable5 || opus5 || sonnet5) && serviceTier !== "default") {
					const modelLabel = fable5 ? "Fable 5" : opus5 ? "Opus 5" : "Sonnet 5";
					api.logger.warn(`ignoring unsupported ${modelLabel} Bedrock service tier: ${serviceTier}`);
				} else wrapped = createPayloadPatchStreamWrapper(wrapped, ({ payload }) => {
					payload.serviceTier ??= { type: serviceTier };
				}, { shouldPatch: ({ model: payloadModel }) => payloadModel.api === "bedrock-converse-stream" });
			}
			const region = resolveBedrockRegion(config, provider) ?? extractRegionFromBaseUrl(model?.baseUrl) ?? currentPluginConfig?.discovery?.region;
			const mayNeedCacheInjection = isBedrockAppInferenceProfile(modelId) && !resolveBedrockPromptCachePolicy(modelRef);
			const shouldOmitTemperature = requiresClaudeDefaultSampling(modelRef);
			const shouldPatchMaxThinking = supportsNativeMax && thinkingLevel === "max";
			const shouldPatchPayload = shouldOmitTemperature || shouldPatchMaxThinking;
			const needsProfileIdentity = isBedrockAppInferenceProfile(modelId) && !canonicalModelId.startsWith("claude-");
			if (!region && !mayNeedCacheInjection && !needsProfileIdentity && !shouldOmitTemperature && !shouldPatchMaxThinking) return wrapped;
			const underlying = wrapped ?? streamFn;
			if (!underlying) return wrapped;
			return (streamModel, context, options) => {
				const merged = {
					...options,
					...region ? { region } : {}
				};
				if (shouldOmitTemperature) delete merged.temperature;
				const originalOnPayload = merged.onPayload;
				const patchPayload = (payload, payloadModel, traits) => {
					if (payload && typeof payload === "object") {
						const payloadRecord = payload;
						if (traits) injectBedrockCachePoints(payloadRecord, resolveBedrockCachePoint(traits.cachePolicy, resolveBedrockCacheRetention(traits.cachePolicy, merged)), context);
						if (shouldPatchMaxThinking) {
							const fields = asOptionalRecord(payloadRecord.additionalModelRequestFields) ?? {};
							const outputConfig = asOptionalRecord(fields.output_config) ?? {};
							outputConfig.effort = "max";
							fields.output_config = outputConfig;
							payloadRecord.additionalModelRequestFields = fields;
						}
						if (shouldOmitTemperature || traits?.omitTemperature) omitUnsupportedClaudePayloadTemperature(payloadRecord);
					}
					return originalOnPayload?.(payload, payloadModel);
				};
				if (needsProfileIdentity) return resolveAppProfileTraits(modelId, region, merged.signal, streamModel.name).then((traits) => {
					if (mayNeedCacheInjection || traits.omitTemperature) merged.onPayload = (payload, payloadModel) => patchPayload(payload, payloadModel, traits);
					else if (shouldPatchPayload) merged.onPayload = patchPayload;
					return underlying(traits.canonicalModelId ? {
						...streamModel,
						params: {
							...streamModel.params,
							canonicalModelId: traits.canonicalModelId
						}
					} : streamModel, context, merged);
				});
				if (mayNeedCacheInjection) merged.onPayload = async (payload, payloadModel) => patchPayload(payload, payloadModel, await resolveAppProfileTraits(modelId, region, merged.signal, streamModel.name));
				else if (shouldPatchPayload) merged.onPayload = patchPayload;
				return underlying(streamModel, context, merged);
			};
		},
		matchesContextOverflowError: ({ errorMessage }) => bedrockContextOverflowPatterns.some((pattern) => pattern.test(errorMessage)),
		classifyFailoverReason: ({ errorMessage }) => {
			if (/ThrottlingException|Too many concurrent requests/i.test(errorMessage)) return "rate_limit";
			if (/ModelNotReadyException/i.test(errorMessage)) return "overloaded";
			if (deprecatedTemperatureValidationRe.test(errorMessage)) return "format";
		},
		resolveModelProfileClasses,
		resolveThinkingProfile: resolveBedrockThinkingProfile
	});
}
export { registerAmazonBedrockPlugin };
