import { DEFAULT_PIXVERSE_REGION, PIXVERSE_BASE_URL_BY_REGION, PIXVERSE_PROVIDER_ID, normalizePixVerseRegion } from "../constants.js";
import { asFiniteNumber, asSafeIntegerInRange, normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
import { randomUUID } from "node:crypto";
import { bufferToBlobPart } from "openclaw/plugin-sdk/blob-runtime";
import { extensionForMime } from "openclaw/plugin-sdk/media-mime";
import { isProviderApiKeyConfiguredAsync } from "openclaw/plugin-sdk/provider-auth";
import { resolveApiKeyForProvider } from "openclaw/plugin-sdk/provider-auth-runtime";
import { normalizeVideoGenerationDuration } from "openclaw/plugin-sdk/video-generation";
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
// extensions/pixverse/video-generation-provider.ts
const DEFAULT_PIXVERSE_BASE_URL = PIXVERSE_BASE_URL_BY_REGION[DEFAULT_PIXVERSE_REGION];
const DEFAULT_PIXVERSE_QUALITY = "540p";
const DEFAULT_TIMEOUT_MS = 3e5;
const POLL_INTERVAL_MS = 5e3;
const MAX_POLL_ATTEMPTS = 180;
const MAX_DURATION_SECONDS = 15;
const PIXVERSE_SEED_MAX = 2147483647;
const PIXVERSE_VIDEO_MODELS = ["v6", "c1"];
const PIXVERSE_TEXT_ASPECT_RATIOS = [
	"16:9",
	"4:3",
	"1:1",
	"3:4",
	"9:16",
	"2:3",
	"3:2",
	"21:9"
];
const PIXVERSE_QUALITIES = [
	"360p",
	"540p",
	"720p",
	"1080p"
];
function readPixVerseSeed(value) {
	return asSafeIntegerInRange(value, {
		min: 0,
		max: PIXVERSE_SEED_MAX
	});
}
function buildPixVerseHeaders(headers, contentType) {
	const next = new Headers(headers);
	next.set("Ai-trace-id", randomUUID());
	if (contentType) next.set("Content-Type", contentType);
	else next.delete("Content-Type");
	return next;
}
function readPixVerseSuccess(payload, label, headers) {
	if (!payload || typeof payload !== "object") throw new Error(`${label}: malformed JSON response`);
	if (asFiniteNumber(payload.ErrCode) !== 0) {
		const message = normalizeOptionalString(payload.ErrMsg) ?? `ErrCode ${String(payload.ErrCode)}`;
		throw new Error(`${label}: ${(0, provider_http_exports.redactProviderResponseErrorText)(message, headers)}`);
	}
	if (payload.Resp === void 0 || payload.Resp === null) throw new Error(`${label}: response missing Resp`);
	return payload.Resp;
}
function readPixVerseInteger(value, label) {
	const integer = asSafeIntegerInRange(value, { min: 0 });
	if (integer === void 0) throw new Error(label);
	return integer;
}
function readPixVerseStatus(payload) {
	const status = readPixVerseInteger(payload.status, "PixVerse video status response missing status");
	switch (status) {
		case 7: throw new Error("PixVerse video generation failed content moderation");
		case 8: throw new Error("PixVerse video generation failed");
		case 6: throw new Error("PixVerse video generation was deleted before completion");
		default: return status;
	}
}
function buildPixVerseModeCapabilities(imageToVideo = false) {
	return {
		maxVideos: 1,
		...imageToVideo ? {
			maxInputImages: 1,
			supportedImageRoles: ["first_frame"]
		} : {},
		maxDurationSeconds: MAX_DURATION_SECONDS,
		supportedDurationSeconds: Array.from({ length: MAX_DURATION_SECONDS }, (_, index) => index + 1),
		...!imageToVideo ? { aspectRatios: [...PIXVERSE_TEXT_ASPECT_RATIOS] } : {},
		resolutions: [
			"360P",
			"540P",
			"720P",
			"1080P"
		],
		...!imageToVideo ? { supportsAspectRatio: true } : {},
		supportsResolution: true,
		supportsAudio: true,
		providerOptions: {
			seed: "number",
			negative_prompt: "string",
			negativePrompt: "string",
			quality: "string",
			...imageToVideo ? {
				motion_mode: "string",
				motionMode: "string"
			} : {},
			camera_movement: "string",
			cameraMovement: "string",
			template_id: "number",
			templateId: "number"
		}
	};
}
function buildPixVerseVideoGenerationProvider() {
	return {
		id: PIXVERSE_PROVIDER_ID,
		label: "PixVerse",
		defaultModel: "v6",
		defaultTimeoutMs: DEFAULT_TIMEOUT_MS,
		models: [...PIXVERSE_VIDEO_MODELS],
		isConfiguredAsync: (ctx) => isProviderApiKeyConfiguredAsync({
			provider: PIXVERSE_PROVIDER_ID,
			...ctx
		}),
		capabilities: {
			generate: buildPixVerseModeCapabilities(),
			imageToVideo: {
				enabled: true,
				...buildPixVerseModeCapabilities(true)
			},
			videoToVideo: { enabled: false }
		},
		async generateVideo(req) {
			if ((req.inputVideos?.length ?? 0) > 0) throw new Error("PixVerse video generation does not support video reference inputs.");
			if ((req.inputImages?.length ?? 0) > 1) throw new Error("PixVerse image-to-video supports at most one input image.");
			const auth = await resolveApiKeyForProvider({
				provider: PIXVERSE_PROVIDER_ID,
				cfg: req.cfg,
				agentDir: req.agentDir,
				store: req.authStore
			});
			if (!auth.apiKey) throw new Error("PixVerse API key missing");
			const model = normalizeOptionalString(req.model)?.replace(/^pixverse\//iu, "").toLowerCase() || "v6";
			const fetchFn = fetch;
			const providerConfig = req.cfg?.models?.providers?.[PIXVERSE_PROVIDER_ID];
			const deadline = (0, provider_http_exports.createProviderOperationDeadline)({
				timeoutMs: req.timeoutMs,
				label: "PixVerse video generation"
			});
			let configuredBaseUrl = normalizeOptionalString(providerConfig?.baseUrl);
			if (!configuredBaseUrl) {
				const region = normalizeOptionalString(providerConfig?.region)?.toLowerCase();
				const normalized = normalizePixVerseRegion(region);
				if (!normalized && region !== void 0) throw new Error(`Unsupported PixVerse API region "${region}". Use "international" or "cn".`);
				configuredBaseUrl = PIXVERSE_BASE_URL_BY_REGION[normalized ?? "international"];
			}
			const { baseUrl, headers, ...policy } = (0, provider_http_exports.resolveProviderHttpRequestConfig)({
				baseUrl: configuredBaseUrl,
				defaultBaseUrl: DEFAULT_PIXVERSE_BASE_URL,
				providerHeaders: providerConfig?.headers,
				request: (0, provider_http_exports.sanitizeConfiguredModelProviderRequest)(providerConfig?.request),
				defaultHeaders: { "API-KEY": auth.apiKey },
				provider: PIXVERSE_PROVIDER_ID,
				capability: "video",
				transport: "http"
			});
			const transport = {
				fetchFn,
				...policy
			};
			const image = req.inputImages?.[0];
			let imageId;
			if (image) {
				const uploadHeaders = buildPixVerseHeaders(headers);
				const form = new FormData();
				const imageUrl = normalizeOptionalString(image.url);
				if (imageUrl) form.set("image_url", imageUrl);
				else {
					if (!image.buffer) throw new Error("PixVerse image-to-video input is missing image data.");
					const mimeType = normalizeOptionalString(image.mimeType) ?? "image/png";
					const extension = extensionForMime(mimeType)?.slice(1) ?? "png";
					const fileName = normalizeOptionalString(image.fileName) ?? `image.${extension}`;
					const file = new File([bufferToBlobPart(image.buffer)], fileName, { type: mimeType });
					form.set("image", file);
				}
				const upload = await (0, provider_http_exports.postMultipartRequest)({
					url: `${baseUrl}/image/upload`,
					headers: uploadHeaders,
					body: form,
					timeoutMs: (0, provider_http_exports.resolveProviderOperationTimeoutMs)({
						deadline,
						defaultTimeoutMs: DEFAULT_TIMEOUT_MS
					}),
					...transport
				});
				try {
					const label = "PixVerse image upload failed";
					const options = { requestHeaders: uploadHeaders };
					await (0, provider_http_exports.assertOkOrThrowHttpError)(upload.response, label, options);
					imageId = readPixVerseInteger(readPixVerseSuccess(await (0, provider_http_exports.readProviderJsonResponse)(upload.response, label, options), label, uploadHeaders).img_id, "PixVerse image upload response missing img_id");
				} finally {
					await upload.release();
				}
			}
			const options = req.providerOptions ?? {};
			const duration = Math.min(MAX_DURATION_SECONDS, normalizeVideoGenerationDuration({ durationSeconds: req.durationSeconds }) ?? 5);
			const requestedQuality = normalizeOptionalString(req.providerOptions?.quality) ?? normalizeOptionalString(req.resolution) ?? normalizeOptionalString(req.size);
			const normalizedQuality = requestedQuality?.toLowerCase() === "480p" ? "540p" : requestedQuality?.toLowerCase();
			const body = {
				duration,
				model,
				prompt: req.prompt,
				quality: normalizedQuality && PIXVERSE_QUALITIES.includes(normalizedQuality) ? normalizedQuality : DEFAULT_PIXVERSE_QUALITY
			};
			if (imageId !== void 0) {
				body.img_id = imageId;
				body.motion_mode = normalizeOptionalString(options.motion_mode) ?? normalizeOptionalString(options.motionMode) ?? "normal";
			} else body.aspect_ratio = normalizeOptionalString(req.aspectRatio) ?? "16:9";
			const negativePrompt = normalizeOptionalString(options.negative_prompt) ?? normalizeOptionalString(options.negativePrompt);
			if (negativePrompt) body.negative_prompt = negativePrompt;
			const cameraMovement = normalizeOptionalString(options.camera_movement) ?? normalizeOptionalString(options.cameraMovement);
			if (cameraMovement) body.camera_movement = cameraMovement;
			const templateId = asFiniteNumber(options.template_id) ?? asFiniteNumber(options.templateId);
			if (templateId != null) body.template_id = templateId;
			const seed = readPixVerseSeed(options.seed);
			if (seed !== void 0) body.seed = seed;
			if (req.audio !== void 0 && !templateId) body.generate_audio_switch = req.audio;
			const endpoint = imageId === void 0 ? "/video/text/generate" : "/video/img/generate";
			const submitHeaders = buildPixVerseHeaders(headers, "application/json");
			const videoId = readPixVerseInteger(readPixVerseSuccess(await (0, provider_http_exports.postJsonResponse)({
				url: `${baseUrl}${endpoint}`,
				errorLabel: "PixVerse video generation failed",
				headers: submitHeaders,
				errorOptions: { requestHeaders: submitHeaders },
				readOptions: { requestHeaders: submitHeaders },
				body,
				timeoutMs: (0, provider_http_exports.resolveProviderOperationTimeoutMs)({
					deadline,
					defaultTimeoutMs: DEFAULT_TIMEOUT_MS
				}),
				...transport
			}), "PixVerse video generation failed", submitHeaders).video_id, "PixVerse video generation response missing video_id");
			deadline.label = `PixVerse video generation task ${videoId}`;
			const readResult = (payload) => readPixVerseSuccess(payload, "PixVerse video status request failed", headers);
			const completed = readResult(await (0, provider_http_exports.pollProviderOperationJson)({
				url: `${baseUrl}/video/result/${videoId}`,
				headers: () => buildPixVerseHeaders(headers),
				deadline,
				defaultTimeoutMs: DEFAULT_TIMEOUT_MS,
				...transport,
				maxAttempts: MAX_POLL_ATTEMPTS,
				pollIntervalMs: POLL_INTERVAL_MS,
				requestFailedMessage: "PixVerse video status request failed",
				timeoutMessage: `PixVerse video generation task ${videoId} did not finish in time`,
				isComplete: (candidate) => readPixVerseStatus(readResult(candidate)) === 1
			}));
			const url = normalizeOptionalString(completed.url);
			if (!url) throw new Error("PixVerse video generation completed without output URL");
			return {
				videos: [{
					url,
					mimeType: "video/mp4",
					fileName: "video-1.mp4",
					metadata: {
						sourceUrl: url,
						outputWidth: asFiniteNumber(completed.outputWidth),
						outputHeight: asFiniteNumber(completed.outputHeight)
					}
				}],
				model,
				metadata: {
					endpoint,
					videoId,
					status: 1,
					seed: readPixVerseSeed(completed.seed),
					size: asFiniteNumber(completed.size)
				}
			};
		}
	};
}
export { buildPixVerseVideoGenerationProvider as t };
