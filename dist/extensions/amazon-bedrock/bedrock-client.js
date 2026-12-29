import { resolveBedrockRuntimeAuth } from "./aws-credential-refresh.js";
import { createHttpProxyAgentsForTarget } from "openclaw/plugin-sdk/llm";
import { normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
import { BedrockRuntimeClient } from "@aws-sdk/client-bedrock-runtime";
import { Readable } from "node:stream";
import { NodeHttpHandler } from "@smithy/node-http-handler";
// extensions/amazon-bedrock/bedrock-client.ts
async function createBedrockStreamClient(model, options, transport) {
	let config;
	if (transport) {
		const proxy = await transport(model, options);
		options.signal?.throwIfAborted();
		if (!proxy.apiKey.trim()) throw new Error("Converse proxy requires its selected credential");
		config = {
			endpoint: proxy.endpoint,
			region: "us-east-1",
			token: { token: proxy.apiKey },
			authSchemePreference: ["httpBearerAuth"],
			credentialDefaultProvider: () => async () => {
				throw new Error("AWS credentials are unavailable to a Converse proxy transport");
			},
			requestHandler: { async handle(request) {
				const result = await proxy.send({
					method: request.method,
					path: request.path,
					query: request.query ?? {},
					headers: request.headers,
					body: request.body
				}, options.signal);
				return { response: {
					...result,
					body: Readable.from([result.body])
				} };
			} }
		};
	} else {
		config = {
			profile: options.profile,
			...resolveBedrockRuntimeAuth(options.bearerToken)
		};
		const configuredRegion = getConfiguredBedrockRegion(options);
		const requestRegion = options.region || getBedrockModelArnRegion(model.id) || configuredRegion;
		const hasConfiguredProfile = hasConfiguredBedrockProfile(options);
		const endpointRegion = getStandardBedrockEndpointRegion(model.baseUrl);
		const useExplicitEndpoint = !endpointRegion || !requestRegion && !hasConfiguredProfile;
		if (useExplicitEndpoint) config.endpoint = model.baseUrl;
		if (requestRegion) config.region = requestRegion;
		else if (endpointRegion && useExplicitEndpoint) config.region = endpointRegion;
		else if (!hasConfiguredProfile) config.region = "us-east-1";
		const proxyAgents = createHttpProxyAgentsForTarget(model.baseUrl);
		if (proxyAgents) config.requestHandler = new NodeHttpHandler(proxyAgents);
		else if (process.env.AWS_BEDROCK_FORCE_HTTP1 === "1") config.requestHandler = new NodeHttpHandler();
	}
	return new BedrockRuntimeClient({
		...config,
		maxAttempts: 1
	});
}
function getBedrockModelArnRegion(modelId) {
	return /^arn:aws(?:-[a-z0-9-]+)?:bedrock:([a-z0-9-]+):/.exec(modelId)?.[1];
}
function getConfiguredBedrockRegion(options) {
	if (typeof process === "undefined") return options.region;
	return options.region || normalizeOptionalString(process.env.AWS_REGION) || normalizeOptionalString(process.env.AWS_DEFAULT_REGION);
}
function hasConfiguredBedrockProfile(options) {
	if (options.profile) return true;
	if (typeof process === "undefined") return false;
	return Boolean(process.env.AWS_PROFILE);
}
function getStandardBedrockEndpointRegion(baseUrl) {
	return (baseUrl ? URL.parse(baseUrl)?.hostname : void 0)?.toLowerCase().match(/^bedrock-runtime(?:-fips)?\.([a-z0-9-]+)\.amazonaws\.com(?:\.cn)?$/)?.[1];
}
export { createBedrockStreamClient, getConfiguredBedrockRegion };
