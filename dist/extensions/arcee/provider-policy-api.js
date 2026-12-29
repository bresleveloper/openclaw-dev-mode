// extensions/arcee/provider-policy-api.ts
function normalizeModelCatalogId({ provider, modelId }) {
	if (provider.trim().toLowerCase() !== "arcee") return;
	const id = modelId.trim();
	return id.startsWith("arcee-ai/") ? id.slice(9) : id;
}
export { normalizeModelCatalogId };
