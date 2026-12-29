import { VERCEL_AI_GATEWAY_BASE_URL, VERCEL_AI_GATEWAY_PROVIDER_ID, discoverVercelAiGatewayModels, getStaticVercelAiGatewayModelCatalog, resolveVercelAiGatewayDynamicModel } from "./models.js";
import { resolveVercelAiGatewayThinkingProfile } from "./thinking.js";
import { resolveVendorModelRow } from "openclaw/plugin-sdk/vendor-model-row-runtime";
// extensions/vercel-ai-gateway/provider-catalog.ts
const VERCEL_AI_GATEWAY_IMAGE_MODEL_IDS = /* @__PURE__ */ new Set([
	"openai/gpt-5.3-codex",
	"openai/gpt-5.3-codex-spark",
	"openai/gpt-5.2",
	"openai/gpt-5.2-codex",
	"openai/gpt-5.1-codex"
]);
function resolveVercelAiGatewayModel(modelId) {
	const model = resolveVercelAiGatewayDynamicModel(modelId);
	const vendorRow = resolveVendorModelRow({
		provider: VERCEL_AI_GATEWAY_PROVIDER_ID,
		modelId
	});
	const input = model.input.includes("image") || vendorRow?.input.includes("image") || VERCEL_AI_GATEWAY_IMAGE_MODEL_IDS.has(modelId) || /^anthropic\/claude-(?:opus|sonnet|haiku)-/.test(modelId) ? ["text", "image"] : ["text"];
	return {
		...model,
		reasoning: model.reasoning || vendorRow?.reasoning === true || Boolean(resolveVercelAiGatewayThinkingProfile(modelId)),
		input,
		api: "anthropic-messages",
		provider: VERCEL_AI_GATEWAY_PROVIDER_ID,
		baseUrl: VERCEL_AI_GATEWAY_BASE_URL
	};
}
function buildStaticVercelAiGatewayProvider() {
	return {
		baseUrl: VERCEL_AI_GATEWAY_BASE_URL,
		api: "anthropic-messages",
		models: getStaticVercelAiGatewayModelCatalog()
	};
}
async function buildVercelAiGatewayProvider(options = {}) {
	return {
		baseUrl: VERCEL_AI_GATEWAY_BASE_URL,
		api: "anthropic-messages",
		models: await discoverVercelAiGatewayModels(options)
	};
}
export { buildStaticVercelAiGatewayProvider, buildVercelAiGatewayProvider, resolveVercelAiGatewayModel };
