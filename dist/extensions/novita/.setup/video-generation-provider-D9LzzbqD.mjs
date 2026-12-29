import { resolveImageSourceUrl } from "openclaw/plugin-sdk/image-generation";
import { downloadGeneratedVideoAsset, resolveGeneratedMediaMaxBytes } from "openclaw/plugin-sdk/media-generation-runtime";
import { isProviderApiKeyConfiguredAsync } from "openclaw/plugin-sdk/provider-auth";
import { isRecord, normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
		key = keys[i];
		if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
			get: ((k) => from[k]).bind(null, key),
			enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
		});
	}
	return to;
};
var __reExport = (target, mod, secondTarget) => (__copyProps(target, mod, "default"), secondTarget && __copyProps(secondTarget, mod, "default"));
// packages/ai/src/providers/google-vertex-endpoint.ts
const fixedHosts = /* @__PURE__ */ new Map([
	["global", "aiplatform.googleapis.com"],
	["us", "aiplatform.us.rep.googleapis.com"],
	["eu", "aiplatform.eu.rep.googleapis.com"]
]);
const regionalSuffix = "-aiplatform.googleapis.com";
new Set(fixedHosts.values());
function resolveGoogleVertexOrigin(region) {
	return "https://" + (fixedHosts.get(region) ?? region + regionalSuffix);
}
// \0openclaw:bundled-sdk:openclaw/plugin-sdk/provider-http
var provider_http_exports = /* @__PURE__ */ __exportAll({ resolveGoogleVertexOrigin: () => resolveGoogleVertexOrigin });
import * as import_openclaw_plugin_sdk_provider_http from "openclaw/plugin-sdk/provider-http";
__reExport(provider_http_exports, import_openclaw_plugin_sdk_provider_http);
// extensions/novita/video-generation-provider.ts
const DEFAULT_BASE_URL = "https://api.novita.ai";
const DEFAULT_MODEL = "wan2.6-t2v";
const DEFAULT_TIMEOUT_MS = 12e4;
const DEFAULT_OPERATION_TIMEOUT_MS = 6e5;
const WAN_SIZES = [
	"1280x720",
	"720x1280",
	"960x960",
	"1088x832",
	"832x1088",
	"1920x1080",
	"1080x1920",
	"1440x1440",
	"1632x1248",
	"1248x1632"
];
const WAN_ASPECT_RATIOS = [
	"16:9",
	"9:16",
	"1:1",
	"4:3",
	"3:4"
];
const WAN_OPTIONS = {
	negative_prompt: "string",
	prompt_extend: "boolean",
	shot_type: "string",
	seed: "number"
};
const HAILUO_OPTIONS = {
	enable_prompt_expansion: "boolean",
	fast_pretreatment: "boolean"
};
const WAN_COMMON = {
	maxVideos: 1,
	maxDurationSeconds: 15,
	supportedDurationSeconds: [
		5,
		10,
		15
	],
	resolutions: ["720P", "1080P"],
	supportsResolution: true,
	supportsAudio: true,
	supportsWatermark: true,
	maxInputAudios: 1,
	providerOptions: WAN_OPTIONS
};
const WAN_CAPABILITIES = {
	generate: {
		...WAN_COMMON,
		sizes: WAN_SIZES,
		aspectRatios: WAN_ASPECT_RATIOS,
		supportsSize: true,
		supportsAspectRatio: true
	},
	imageToVideo: {
		...WAN_COMMON,
		enabled: true,
		maxInputImages: 1,
		supportedImageRoles: ["first_frame"],
		supportsSize: false,
		supportsAspectRatio: false
	},
	videoToVideo: { enabled: false }
};
const HAILUO_COMMON = {
	maxVideos: 1,
	maxDurationSeconds: 10,
	supportedDurationSeconds: [6, 10],
	resolutions: ["768P", "1080P"],
	supportsResolution: true,
	supportsSize: false,
	supportsAspectRatio: false,
	supportsAudio: false,
	supportsWatermark: false,
	maxInputAudios: 0,
	providerOptions: HAILUO_OPTIONS
};
const HAILUO_CAPABILITIES = {
	generate: HAILUO_COMMON,
	imageToVideo: {
		...HAILUO_COMMON,
		enabled: true,
		maxInputImages: 1,
		supportedImageRoles: ["first_frame"]
	},
	videoToVideo: { enabled: false }
};
const MODEL_CATALOG = {
	"wan2.6-t2v": {
		modes: ["generate", "imageToVideo"],
		capabilities: WAN_CAPABILITIES
	},
	"wan2.6-i2v": {
		modes: ["imageToVideo"],
		capabilities: WAN_CAPABILITIES
	},
	"minimax-hailuo-2.3-t2v": {
		modes: ["generate", "imageToVideo"],
		capabilities: HAILUO_CAPABILITIES
	},
	"minimax-hailuo-2.3-i2v": {
		modes: ["imageToVideo"],
		capabilities: HAILUO_CAPABILITIES
	},
	"minimax-hailuo-2.3-fast-i2v": {
		modes: ["imageToVideo"],
		capabilities: {
			...HAILUO_CAPABILITIES,
			imageToVideo: {
				...HAILUO_CAPABILITIES.imageToVideo,
				enabled: true,
				providerOptions: { enable_prompt_expansion: "boolean" }
			}
		}
	}
};
function resolveModel(req) {
	const model = normalizeOptionalString(req.model) ?? DEFAULT_MODEL;
	if ((req.inputVideos?.length ?? 0) > 0) throw new Error("Novita video generation does not support video reference inputs.");
	const images = req.inputImages ?? [];
	if (images.length > 1) throw new Error("Novita video generation supports at most one input image.");
	const listed = Object.hasOwn(MODEL_CATALOG, model);
	if (listed && images.length === 0 && model.endsWith("-i2v")) throw new Error(`Novita ${model} requires one input image.`);
	if (images[0]?.role && images[0].role !== "first_frame") throw new Error("Novita image-to-video supports only an ordinary or first_frame image.");
	return listed && images.length > 0 ? model.replace(/-t2v$/, "-i2v") : model;
}
function resolveResolution(req, wan) {
	return normalizeOptionalString(req.resolution)?.toUpperCase() === "1080P" ? "1080P" : wan ? "720P" : "768P";
}
function resolveWanSize(req) {
	const size = normalizeOptionalString(req.size)?.replace("*", "x");
	const supported = WAN_SIZES.find((candidate) => candidate === size);
	if (supported) return supported.replace("x", "*");
	const aspectRatioIndex = WAN_ASPECT_RATIOS.findIndex((ratio) => ratio === req.aspectRatio);
	const index = Math.max(0, aspectRatioIndex) + (resolveResolution(req, true) === "1080P" ? 5 : 0);
	return (WAN_SIZES[index] ?? WAN_SIZES[0]).replace("x", "*");
}
function buildBody(req, model) {
	const wan = model.startsWith("wan");
	const image = resolveImageSourceUrl(req.inputImages?.[0], "Novita image-to-video input is missing image data.");
	const options = req.providerOptions ?? {};
	const mode = image ? "imageToVideo" : "generate";
	const schema = MODEL_CATALOG[model]?.capabilities?.[mode]?.providerOptions;
	for (const [key, value] of Object.entries(schema ? options : {})) if (typeof value !== schema?.[key]) throw new Error(`Novita ${model} does not support provider option ${key} with this value.`);
	const audioInputs = req.inputAudios ?? [];
	if (audioInputs.length > (wan ? 1 : 0)) throw new Error(`Novita ${model} supports ${wan ? "at most one" : "no"} audio reference input.`);
	const duration = req.durationSeconds ?? (wan ? 5 : 6);
	const resolution = resolveResolution(req, wan);
	if (!wan) {
		if (model.startsWith("minimax-hailuo") && duration === 10 && resolution === "1080P") throw new Error("Novita Hailuo 1080P requires a 6-second duration; use 768P for 10 seconds.");
		return {
			prompt: req.prompt,
			duration,
			resolution,
			...options,
			...image ? { image } : {}
		};
	}
	if (options.shot_type !== void 0 && options.shot_type !== "single" && options.shot_type !== "multi") throw new Error("Novita Wan shot_type must be single or multi.");
	if (options.seed !== void 0 && (typeof options.seed !== "number" || !Number.isInteger(options.seed) || options.seed < 0 || options.seed > 2147483647)) throw new Error("Novita Wan seed must be an integer between 0 and 2147483647.");
	const audioUrl = normalizeOptionalString(audioInputs[0]?.url);
	if (audioInputs.length > 0 && (!audioUrl || !/^https?:\/\//i.test(audioUrl))) throw new Error("Novita Wan audio reference input requires a remote http(s) URL.");
	return {
		input: {
			prompt: req.prompt,
			...image ? { img_url: image } : {},
			...audioUrl ? { audio_url: audioUrl } : {},
			...options.negative_prompt !== void 0 ? { negative_prompt: options.negative_prompt } : {}
		},
		parameters: {
			...image ? { resolution } : { size: resolveWanSize(req) },
			duration,
			audio: req.audio ?? false,
			prompt_extend: options.prompt_extend ?? true,
			shot_type: options.shot_type ?? "multi",
			watermark: req.watermark ?? false,
			...options.seed !== void 0 ? { seed: options.seed } : {}
		}
	};
}
function isTaskComplete(payload) {
	if (!isRecord(payload.task)) throw new Error("Novita video status response missing task.");
	switch (payload.task.status) {
		case "TASK_STATUS_QUEUED":
		case "TASK_STATUS_PROCESSING": return false;
		case "TASK_STATUS_SUCCEED": return true;
		case "TASK_STATUS_FAILED": throw new Error(`Novita video generation failed: ${normalizeOptionalString(payload.task.reason) ?? "task failed"}`);
		default: throw new Error("Novita video status response returned an unknown task status.");
	}
}
function buildNovitaVideoGenerationProvider() {
	return {
		id: "novita",
		label: "NovitaAI",
		defaultModel: DEFAULT_MODEL,
		defaultTimeoutMs: DEFAULT_OPERATION_TIMEOUT_MS,
		models: Object.keys(MODEL_CATALOG),
		catalogByModel: MODEL_CATALOG,
		capabilities: {
			generate: { maxVideos: 1 },
			imageToVideo: {
				enabled: true,
				maxVideos: 1,
				maxInputImages: 1,
				supportedImageRoles: ["first_frame"]
			},
			videoToVideo: { enabled: false }
		},
		resolveModelCapabilities: ({ model }) => MODEL_CATALOG[model]?.capabilities,
		isConfiguredAsync: (ctx) => isProviderApiKeyConfiguredAsync({
			provider: "novita",
			...ctx
		}),
		async generateVideo(req) {
			const model = resolveModel(req);
			const body = buildBody(req, model);
			const providerConfig = req.cfg.models?.providers?.novita;
			const configuredBase = normalizeOptionalString(providerConfig?.baseUrl)?.replace(/\/+$/, "").replace(/\/openai\/v1$/, "");
			const { baseUrl, headers, allowPrivateNetwork, dispatcherPolicy } = await (0, provider_http_exports.resolveProviderApiKeyHttpRequestConfig)({
				req,
				missingApiKeyMessage: "Novita API key missing",
				baseUrl: configuredBase ?? DEFAULT_BASE_URL,
				defaultBaseUrl: DEFAULT_BASE_URL,
				provider: "novita",
				capability: "video",
				request: (0, provider_http_exports.sanitizeConfiguredModelProviderRequest)(providerConfig?.request)
			});
			const deadline = (0, provider_http_exports.createProviderOperationDeadline)({
				timeoutMs: req.timeoutMs ?? DEFAULT_OPERATION_TIMEOUT_MS,
				label: "Novita video generation"
			});
			const timeoutMs = (0, provider_http_exports.createProviderOperationTimeoutResolver)({
				deadline,
				defaultTimeoutMs: DEFAULT_TIMEOUT_MS
			});
			const endpoint = `/v3/async/${model}`;
			const submitted = await (0, provider_http_exports.postJsonResponse)({
				url: `${baseUrl}${endpoint}`,
				headers,
				body,
				timeoutMs: timeoutMs(),
				fetchFn: fetch,
				allowPrivateNetwork,
				dispatcherPolicy,
				errorLabel: "Novita video generation failed",
				errorOptions: {
					bodyTimeoutMs: timeoutMs,
					requestHeaders: headers
				},
				readOptions: { timeoutMs },
				objectResponse: true
			});
			const taskId = normalizeOptionalString(submitted.task_id);
			if (!taskId) throw new Error("Novita video generation response missing task_id");
			deadline.label = `Novita video generation task ${taskId}`;
			const pollUrl = new URL(`${baseUrl}/v3/async/task-result`);
			pollUrl.searchParams.set("task_id", taskId);
			const completed = await (0, provider_http_exports.pollProviderOperationJson)({
				url: pollUrl.toString(),
				headers,
				deadline,
				defaultTimeoutMs: DEFAULT_TIMEOUT_MS,
				fetchFn: fetch,
				ssrfPolicy: { allowPrivateNetwork },
				dispatcherPolicy,
				maxAttempts: 120,
				pollIntervalMs: 5e3,
				requestFailedMessage: "Novita video status request failed",
				timeoutMessage: `Novita video generation task ${taskId} did not finish in time`,
				isComplete: isTaskComplete
			});
			const output = Array.isArray(completed.videos) ? completed.videos[0] : void 0;
			const videoUrl = isRecord(output) ? normalizeOptionalString(output.video_url) : void 0;
			if (!videoUrl) throw new Error("Novita video generation completed without a video URL");
			return {
				videos: [await downloadGeneratedVideoAsset({
					url: videoUrl,
					timeoutMs,
					defaultTimeoutMs: DEFAULT_TIMEOUT_MS,
					fetchFn: fetch,
					provider: "novita",
					label: "Novita generated video download",
					requestFailedMessage: "Novita generated video download failed",
					maxBytes: resolveGeneratedMediaMaxBytes(req.cfg, "video"),
					validateBinaryResponse: true,
					metadata: { sourceUrl: videoUrl }
				})],
				model,
				metadata: {
					taskId,
					endpoint,
					videoUrl
				}
			};
		}
	};
}
export { buildNovitaVideoGenerationProvider as t };
