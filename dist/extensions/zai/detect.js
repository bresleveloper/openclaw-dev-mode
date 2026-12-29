import { t as provider_http_exports } from "./.setup/provider-http-BDiowO__.mjs";
import { i as ZAI_CODING_GLOBAL_BASE_URL, n as ZAI_CODING_CN_BASE_URL, o as ZAI_DEFAULT_MODEL_ID, r as ZAI_CODING_DEFAULT_MODEL_ID, s as ZAI_GLOBAL_BASE_URL, t as ZAI_CN_BASE_URL } from "./.setup/model-definitions-D0pa6LfG.mjs";
import { resolveTimerTimeoutMs } from "openclaw/plugin-sdk/number-runtime";
// extensions/zai/detect.ts
const PROBE_ENDPOINTS = [{
	endpoint: "global",
	baseUrl: ZAI_GLOBAL_BASE_URL,
	codingBaseUrl: ZAI_CODING_GLOBAL_BASE_URL
}, {
	endpoint: "cn",
	baseUrl: ZAI_CN_BASE_URL,
	codingBaseUrl: ZAI_CODING_CN_BASE_URL
}];
const UNSUPPORTED_MODEL_ERROR_CODES = /* @__PURE__ */ new Set(["1211", "1311"]);
const ZAI_DETECT_ERROR_BODY_MAX_BYTES = 16777216;
function isUnsupportedModelResult(result) {
	if (result.ok) return false;
	if (result.status === 404) return true;
	if (result.errorCode && UNSUPPORTED_MODEL_ERROR_CODES.has(result.errorCode)) return true;
	if (result.status !== 400) return false;
	const detail = `${result.errorCode ?? ""} ${result.errorMessage ?? ""}`.toLowerCase();
	return /\bmodel\b.*\b(not found|unavailable|unsupported|does not exist)\b/.test(detail) || /模型.*(不存在|不支持|不可用)/.test(detail);
}
async function detectZaiEndpoint(params) {
	if (process.env.VITEST && !params.fetchFn) return null;
	const timeoutMs = resolveTimerTimeoutMs(params.timeoutMs, 5e3);
	async function probeZaiChatCompletions(baseUrl, modelId) {
		const { apiKey, fetchFn: providedFetchFn } = params;
		const deadline = (0, provider_http_exports.createProviderOperationDeadline)({
			timeoutMs,
			label: "Z.AI endpoint check"
		});
		const resolveTimeoutMs = (0, provider_http_exports.createProviderOperationTimeoutResolver)({
			deadline,
			defaultTimeoutMs: timeoutMs
		});
		const controller = new AbortController();
		const timeout = setTimeout(() => controller.abort(), timeoutMs);
		timeout.unref?.();
		let res;
		try {
			res = await (providedFetchFn ?? globalThis.fetch)(`${baseUrl}/chat/completions`, {
				method: "POST",
				headers: {
					authorization: `Bearer ${apiKey}`,
					"content-type": "application/json"
				},
				body: JSON.stringify({
					model: modelId,
					stream: false,
					max_tokens: 1,
					messages: [{
						role: "user",
						content: "ping"
					}]
				}),
				signal: controller.signal
			});
			if (res.ok) return { ok: true };
			let errorCode;
			let errorMessage;
			try {
				const json = await (0, provider_http_exports.readProviderJsonResponse)(res, "Z.AI endpoint check", {
					maxBytes: ZAI_DETECT_ERROR_BODY_MAX_BYTES,
					timeoutMs: resolveTimeoutMs,
					chunkTimeoutMs: 0,
					onTimeout: ({ timeoutMs: bodyTimeoutMs }) => /* @__PURE__ */ new Error(`Z.AI check error body timed out after ${bodyTimeoutMs}ms`),
					onOverflow: ({ maxBytes }) => /* @__PURE__ */ new Error(`Z.AI check error body exceeded size limit (${maxBytes} bytes)`)
				});
				const code = json?.error?.code ?? json?.code;
				const msg = json?.error?.message ?? json?.msg ?? json?.message;
				if (typeof code === "string") errorCode = code;
				else if (typeof code === "number") errorCode = String(code);
				if (typeof msg === "string") errorMessage = msg;
			} catch {}
			return {
				ok: false,
				status: res.status,
				errorCode,
				errorMessage
			};
		} catch {
			return { ok: false };
		} finally {
			clearTimeout(timeout);
			if (res?.bodyUsed !== true) await res?.body?.cancel().catch(() => void 0);
		}
	}
	const probeCandidates = (() => {
		const codingPrimary = PROBE_ENDPOINTS.map(({ endpoint, codingBaseUrl }) => ({
			endpoint: `coding-${endpoint}`,
			baseUrl: codingBaseUrl,
			modelId: ZAI_CODING_DEFAULT_MODEL_ID,
			note: `Verified GLM-5.4 on coding-${endpoint} endpoint.`
		}));
		const general = PROBE_ENDPOINTS.map(({ endpoint, baseUrl }) => ({
			endpoint,
			baseUrl,
			modelId: ZAI_DEFAULT_MODEL_ID,
			note: `Verified GLM-5.2 on ${endpoint} endpoint.`
		}));
		const coding51 = PROBE_ENDPOINTS.map(({ endpoint, codingBaseUrl }) => ({
			endpoint: `coding-${endpoint}`,
			baseUrl: codingBaseUrl,
			modelId: "glm-5.1",
			note: `Verified GLM-5.1 on coding-${endpoint} endpoint; GLM-5.4 is unavailable.`,
			fallback: true
		}));
		const coding47 = PROBE_ENDPOINTS.map(({ endpoint, codingBaseUrl }) => ({
			endpoint: `coding-${endpoint}`,
			baseUrl: codingBaseUrl,
			modelId: "glm-4.7",
			note: `Coding Plan${endpoint === "cn" ? " CN" : ""} endpoint verified, but this key/plan does not expose GLM-5.4 or GLM-5.1 there. Defaulting to GLM-4.7.`,
			fallback: true
		}));
		const candidates = [
			...codingPrimary,
			...general,
			...coding51,
			...coding47
		];
		switch (params.endpoint) {
			case "global":
			case "cn":
			case "coding-global":
			case "coding-cn": return candidates.filter((candidate) => candidate.endpoint === params.endpoint);
			default: return candidates;
		}
	})();
	const resultsByEndpoint = /* @__PURE__ */ new Map();
	for (const candidate of probeCandidates) {
		const priorResults = resultsByEndpoint.get(candidate.endpoint) ?? [];
		if (candidate.fallback && (priorResults.length === 0 || !priorResults.every(isUnsupportedModelResult))) continue;
		const result = await probeZaiChatCompletions(candidate.baseUrl, candidate.modelId);
		if (result.ok) return {
			endpoint: candidate.endpoint,
			baseUrl: candidate.baseUrl,
			modelId: candidate.modelId,
			note: candidate.note
		};
		resultsByEndpoint.set(candidate.endpoint, [...priorResults, result]);
	}
	return null;
}
export { detectZaiEndpoint };
