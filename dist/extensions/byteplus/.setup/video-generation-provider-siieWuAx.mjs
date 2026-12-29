import { t as BYTEPLUS_BASE_URL } from "./models-W4JBjga2.mjs";
import { resolveImageSourceUrl } from "openclaw/plugin-sdk/image-generation";
import { downloadGeneratedVideoAsset, resolveGeneratedMediaMaxBytes } from "openclaw/plugin-sdk/media-generation-runtime";
import { isProviderApiKeyConfiguredAsync } from "openclaw/plugin-sdk/provider-auth";
import { asSafeIntegerInRange, isRecord, normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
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
// extensions/byteplus/video-generation-provider.ts
const DEFAULT_BYTEPLUS_VIDEO_MODEL = "seedance-1-0-pro-250528";
const DEFAULT_TIMEOUT_MS = 12e4;
const POLL_INTERVAL_MS = 5e3;
const MAX_POLL_ATTEMPTS = 120;
const BYTEPLUS_SEED_MAX = 2147483647;
const BYTEPLUS_MIN_DURATION_SECONDS = 2;
const BYTEPLUS_MAX_DURATION_SECONDS = 12;
function isBytePlusTaskComplete(payload) {
	const status = normalizeOptionalString(payload.status);
	switch (status) {
		case "running":
		case "queued": return false;
		case "succeeded": return true;
		case "failed":
		case "cancelled": throw new Error(readBytePlusErrorMessage(payload.error) || "BytePlus video generation failed");
		case void 0: throw new Error("BytePlus video status response missing task status");
		default: throw new Error(`BytePlus video status response returned unknown task status: ${status}`);
	}
}
function readBytePlusErrorMessage(error) {
	return isRecord(error) ? normalizeOptionalString(error.message) : void 0;
}
function buildBytePlusVideoGenerationProvider() {
	const generateCapabilities = {
		maxVideos: 1,
		maxDurationSeconds: 12,
		supportsAspectRatio: true,
		supportsResolution: true,
		supportsAudio: true,
		supportsWatermark: true
	};
	const { maxVideos, ...imageToVideoCapabilities } = generateCapabilities;
	return {
		id: "byteplus",
		label: "BytePlus",
		defaultModel: DEFAULT_BYTEPLUS_VIDEO_MODEL,
		models: [DEFAULT_BYTEPLUS_VIDEO_MODEL, "seedance-1-5-pro-251215"],
		isConfiguredAsync: (ctx) => isProviderApiKeyConfiguredAsync({
			provider: "byteplus",
			...ctx
		}),
		capabilities: {
			providerOptions: {
				seed: "number",
				draft: "boolean",
				camera_fixed: "boolean"
			},
			generate: generateCapabilities,
			imageToVideo: {
				enabled: true,
				maxVideos,
				maxInputImages: 1,
				supportedImageRoles: ["first_frame"],
				...imageToVideoCapabilities
			},
			videoToVideo: { enabled: false }
		},
		async generateVideo(req) {
			if ((req.inputVideos?.length ?? 0) > 0) throw new Error("BytePlus video generation does not support video reference inputs.");
			const fetchFn = fetch;
			const { baseUrl, allowPrivateNetwork, headers, dispatcherPolicy } = await (0, provider_http_exports.resolveProviderApiKeyHttpRequestConfig)({
				req,
				missingApiKeyMessage: "BytePlus API key missing",
				baseUrl: req.cfg?.models?.providers?.byteplus?.baseUrl,
				defaultBaseUrl: BYTEPLUS_BASE_URL,
				request: (0, provider_http_exports.sanitizeConfiguredModelProviderRequest)(req.cfg?.models?.providers?.byteplus?.request),
				allowPrivateNetwork: false,
				provider: "byteplus",
				capability: "video"
			});
			const deadline = (0, provider_http_exports.createProviderOperationDeadline)({
				timeoutMs: req.timeoutMs,
				label: "BytePlus video generation"
			});
			const resolvedModel = normalizeOptionalString(req.model) || DEFAULT_BYTEPLUS_VIDEO_MODEL;
			const content = [{
				type: "text",
				text: req.prompt
			}];
			const imageUrl = resolveImageSourceUrl(req.inputImages?.[0], "BytePlus reference image is missing image data.");
			if (imageUrl) content.push({
				type: "image_url",
				image_url: { url: imageUrl },
				role: "first_frame"
			});
			const body = {
				model: resolvedModel,
				content
			};
			const aspectRatio = normalizeOptionalString(req.aspectRatio);
			if (aspectRatio) body.ratio = aspectRatio;
			const resolution = normalizeOptionalString(req.resolution)?.toLowerCase();
			if (resolution) body.resolution = resolution;
			const requestedDuration = req.durationSeconds;
			if (typeof requestedDuration === "number" && Number.isFinite(requestedDuration)) {
				const duration = asSafeIntegerInRange(Math.round(requestedDuration), {
					min: BYTEPLUS_MIN_DURATION_SECONDS,
					max: BYTEPLUS_MAX_DURATION_SECONDS
				});
				if (duration !== void 0) body.duration = duration;
			}
			if (req.audio !== void 0) body.generate_audio = req.audio;
			if (req.watermark !== void 0) body.watermark = req.watermark;
			const opts = req.providerOptions ?? {};
			const seed = asSafeIntegerInRange(opts.seed, {
				min: -1,
				max: BYTEPLUS_SEED_MAX
			});
			const draft = opts.draft === true;
			const cameraFixed = typeof opts.camera_fixed === "boolean" ? opts.camera_fixed : void 0;
			if (seed != null) body.seed = seed;
			if (draft && !body.resolution) body.resolution = "480p";
			if (cameraFixed != null) body.camera_fixed = cameraFixed;
			const submitted = await (0, provider_http_exports.postJsonResponse)({
				url: `${baseUrl}/contents/generations/tasks`,
				headers,
				body,
				timeoutMs: (0, provider_http_exports.resolveProviderOperationTimeoutMs)({
					deadline,
					defaultTimeoutMs: DEFAULT_TIMEOUT_MS
				}),
				fetchFn,
				allowPrivateNetwork,
				dispatcherPolicy,
				errorLabel: "BytePlus video generation failed",
				objectResponse: true
			});
			const taskId = normalizeOptionalString(submitted.id);
			if (!taskId) throw new Error("BytePlus video generation response missing task id");
			const completed = await (0, provider_http_exports.pollProviderOperationJson)({
				url: `${baseUrl}/contents/generations/tasks/${taskId}`,
				headers,
				deadline: (0, provider_http_exports.createProviderOperationDeadline)({
					timeoutMs: (0, provider_http_exports.resolveProviderOperationTimeoutMs)({
						deadline,
						defaultTimeoutMs: DEFAULT_TIMEOUT_MS
					}),
					label: `BytePlus video generation task ${taskId}`
				}),
				defaultTimeoutMs: DEFAULT_TIMEOUT_MS,
				fetchFn,
				maxAttempts: MAX_POLL_ATTEMPTS,
				ssrfPolicy: { allowPrivateNetwork },
				dispatcherPolicy,
				pollIntervalMs: POLL_INTERVAL_MS,
				requestFailedMessage: "BytePlus video status request failed",
				timeoutMessage: `BytePlus video generation task ${taskId} did not finish in time`,
				isComplete: isBytePlusTaskComplete
			});
			const completedContent = completed.content;
			if (completedContent !== void 0 && !isRecord(completedContent)) throw new Error("BytePlus video generation completed with malformed content");
			const videoUrl = normalizeOptionalString(completedContent?.video_url);
			if (!videoUrl) throw new Error("BytePlus video generation completed without a video URL");
			return {
				videos: [await downloadGeneratedVideoAsset({
					url: videoUrl,
					timeoutMs: (0, provider_http_exports.createProviderOperationTimeoutResolver)({
						deadline,
						defaultTimeoutMs: DEFAULT_TIMEOUT_MS
					}),
					defaultTimeoutMs: DEFAULT_TIMEOUT_MS,
					fetchFn,
					provider: "byteplus",
					label: "BytePlus generated video download",
					requestFailedMessage: "BytePlus generated video download failed",
					maxBytes: resolveGeneratedMediaMaxBytes(req.cfg, "video"),
					validateBinaryResponse: true,
					dispatcherPolicy
				})],
				model: normalizeOptionalString(completed.model) ?? resolvedModel,
				metadata: {
					taskId,
					status: normalizeOptionalString(completed.status),
					videoUrl,
					ratio: normalizeOptionalString(completed.ratio),
					resolution: normalizeOptionalString(completed.resolution),
					duration: asSafeIntegerInRange(completed.duration, {
						min: BYTEPLUS_MIN_DURATION_SECONDS,
						max: BYTEPLUS_MAX_DURATION_SECONDS
					})
				}
			};
		}
	};
}
export { buildBytePlusVideoGenerationProvider as t };
