import { r as normalizeLowercaseStringOrEmpty } from "../string-coerce-D3Lb6m8f.mjs";
// packages/ai/src/internal/google-model-family.ts
function isGoogleGemini25ThinkingBudgetModel(modelId) {
	return /(?:^|\/)gemini-2\.5-/.test(normalizeLowercaseStringOrEmpty(modelId));
}
function isGoogleGemini3ProModel(modelId) {
	const normalized = normalizeLowercaseStringOrEmpty(modelId);
	return /(?:^|\/)gemini-(?:3(?:\.\d+)?-pro|pro-latest)(?:-|$)/.test(normalized);
}
function isGoogleGemini3FlashModel(modelId) {
	const normalized = normalizeLowercaseStringOrEmpty(modelId);
	return /(?:^|\/)gemini-(?:3(?:\.\d+)?-flash|flash(?:-lite)?-latest)(?:-|$)/.test(normalized);
}
function isGoogleGemini4Model(modelId) {
	return /(?:^|\/)gemini-4(?:[-.]|$)/.test(normalizeLowercaseStringOrEmpty(modelId));
}
function isGoogleGemini3ThinkingLevelModel(modelId) {
	return isGoogleGemini3ProModel(modelId) || isGoogleGemini3FlashModel(modelId) || isGoogleGemini4Model(modelId);
}
function isGoogleMappedThinkingLevelFamily(modelId) {
	const normalized = normalizeLowercaseStringOrEmpty(modelId);
	return /(?:^|\/)gemini-/.test(normalized) && !/(?:^|\/)gemini-[12](?:[-.]|$)/.test(normalized);
}
function isGoogleThinkingLevelModel(model) {
	if (isGoogleGemini3ThinkingLevelModel(model.id)) return true;
	return isGoogleMappedThinkingLevelFamily(model.id) && Object.values(model.thinkingLevelMap ?? {}).some((level) => typeof level === "string");
}
const GOOGLE_ADAPTIVE_MIGRATION_PROVIDERS = /* @__PURE__ */ new Set([
	"google",
	"google-vertex",
	"google-gemini-cli"
]);
function stripGoogleModelPrefixes(modelId) {
	return normalizeLowercaseStringOrEmpty(modelId).replace(/^(?:google|google-vertex|google-gemini-cli)\//u, "").replace(/^models\//u, "");
}
function isOfficialGoogleAiStudioBaseUrl(baseUrl) {
	const trimmed = typeof baseUrl === "string" ? baseUrl.trim().replace(/\/+$/u, "") : "";
	if (!trimmed) return true;
	const normalized = trimmed.toLowerCase();
	return normalized === "https://generativelanguage.googleapis.com" || normalized === "https://generativelanguage.googleapis.com/v1beta";
}
const GOOGLE_GENERATE_CONTENT_APIS = /* @__PURE__ */ new Set([
	"google-generative-ai",
	"google-vertex",
	"google-gemini-cli"
]);
function usesPriorLoweredHighRoute(params) {
	const explicitApi = normalizeLowercaseStringOrEmpty(params.api);
	if (explicitApi) return !GOOGLE_GENERATE_CONTENT_APIS.has(explicitApi);
	return params.provider === "google" && !params.isGemma4 && isOfficialGoogleAiStudioBaseUrl(params.baseUrl);
}
function resolveRemovedGoogleAdaptiveThinkingLevel(params) {
	const provider = normalizeLowercaseStringOrEmpty(params.provider);
	if (provider && !GOOGLE_ADAPTIVE_MIGRATION_PROVIDERS.has(provider)) return;
	const bareModelId = stripGoogleModelPrefixes(params.modelId ?? "");
	if (!bareModelId || isGoogleGemini25ThinkingBudgetModel(bareModelId)) return;
	const isGemma4 = /^gemma-4(?:[-.]|$)/.test(bareModelId);
	const isHelium = /^gemini-(?:4-)?helium(?:-|$)/.test(bareModelId);
	const isRemovedGemini = isHelium || isGoogleThinkingLevelModel({
		id: bareModelId,
		thinkingLevelMap: params.thinkingLevelMap
	});
	if (!isGemma4 && !isRemovedGemini) return;
	let target;
	if (usesPriorLoweredHighRoute({
		provider,
		isGemma4,
		api: params.api,
		baseUrl: params.baseUrl
	})) target = "high";
	else if (isGemma4) target = "high";
	else if (isHelium || /^gemini-4-(?:neon|hydrogen)(?:-|$)/.test(bareModelId) || /^gemini-3(?:\.1)?-pro(?:-|$)/.test(bareModelId) || /^gemini-3(?:\.1)?-flash(?:-preview)?$/.test(bareModelId) || /^gemini-(?:pro|flash)-latest$/.test(bareModelId)) target = "high";
	else if (/^gemini-(?:3\.[15]-flash-lite|flash-lite-latest)(?:-|$)/.test(bareModelId)) target = "minimal";
	else target = "medium";
	if (params.thinkingLevelMap?.[target] === null) {
		if (params.thinkingLevelMap?.medium !== null) return "medium";
		if (params.thinkingLevelMap?.high !== null) return "high";
	}
	return target;
}
export { isGoogleGemini25ThinkingBudgetModel, isGoogleGemini3FlashModel, isGoogleGemini3ProModel, isGoogleGemini3ThinkingLevelModel, isGoogleGemini4Model, isGoogleThinkingLevelModel, resolveRemovedGoogleAdaptiveThinkingLevel };
