import { asOptionalRecord, normalizeOptionalString, parseFiniteNumber } from "openclaw/plugin-sdk/string-coerce-runtime";
import { measureTranscriptDeltaBytes } from "openclaw/plugin-sdk/realtime-transcription-provider";
import { normalizeResolvedSecretInputString, normalizeSecretInput } from "openclaw/plugin-sdk/secret-input";
// extensions/mistral/model-profiles/realtime-transcription.generated.ts
const MISTRAL_REALTIME_TRANSCRIPTION_DEFAULTS = { inputAudio: {
	encoding: "g711_ulaw",
	sampleRateHz: 8e3,
	channels: 1
} };
// extensions/mistral/realtime-transcription-provider-factory.ts
const MISTRAL_REALTIME_DEFAULT_BASE_URL = "wss://api.mistral.ai";
const MISTRAL_REALTIME_DEFAULT_MODEL = "voxtral-mini-transcribe-realtime-2602";
const MISTRAL_REALTIME_DEFAULT_DELAY_MS = 800;
const MISTRAL_REALTIME_SPEECH_CONTENT = /[\p{L}\p{N}]/u;
const MISTRAL_REALTIME_MAX_PARTIAL_TRANSCRIPT_BYTES = 262144;
const MISTRAL_REALTIME_PARTIAL_TRANSCRIPT_OVERFLOW_MESSAGE = "Mistral realtime transcription exceeded the 256 KiB in-progress transcript limit";
function readNestedMistralConfig(rawConfig) {
	const raw = asOptionalRecord(rawConfig);
	const providers = asOptionalRecord(raw?.providers);
	return asOptionalRecord(providers?.mistral ?? raw?.mistral ?? raw) ?? {};
}
function normalizeMistralEncoding(value) {
	const normalized = normalizeOptionalString(value)?.toLowerCase();
	if (!normalized) return;
	switch (normalized) {
		case "pcm":
		case "linear16":
		case "pcm_s16le": return "pcm_s16le";
		case "pcm_s32le":
		case "pcm_f16le":
		case "pcm_f32le": return normalized;
		case "mulaw":
		case "ulaw":
		case "g711_ulaw":
		case "g711-mulaw":
		case "pcm_mulaw": return "pcm_mulaw";
		case "alaw":
		case "g711_alaw":
		case "g711-alaw":
		case "pcm_alaw": return "pcm_alaw";
		default: throw new Error(`Invalid Mistral realtime transcription encoding: ${normalized}`);
	}
}
function normalizeMistralRealtimeBaseUrl(value) {
	const raw = normalizeOptionalString(value ?? process.env.MISTRAL_REALTIME_BASE_URL);
	if (!raw) return MISTRAL_REALTIME_DEFAULT_BASE_URL;
	const url = new URL(raw);
	url.protocol = url.protocol === "http:" ? "ws:" : url.protocol === "https:" ? "wss:" : url.protocol;
	url.pathname = url.pathname.replace(/\/v1\/?$/, "").replace(/\/+$/, "");
	return url.toString().replace(/\/+$/, "");
}
function normalizeProviderConfig(config, requestedModel) {
	const raw = readNestedMistralConfig(config);
	return {
		apiKey: normalizeMistralApiKey(raw.apiKey),
		baseUrl: normalizeOptionalString(raw.baseUrl),
		model: requestedModel ?? normalizeOptionalString(raw.model ?? raw.sttModel),
		sampleRate: parseFiniteNumber(raw.sampleRate ?? raw.sample_rate),
		encoding: normalizeMistralEncoding(raw.encoding),
		targetStreamingDelayMs: parseFiniteNumber(raw.targetStreamingDelayMs ?? raw.target_streaming_delay_ms ?? raw.delayMs)
	};
}
function normalizeMistralApiKey(value) {
	const resolved = normalizeResolvedSecretInputString({
		value,
		path: "plugins.entries.voice-call.config.streaming.providers.mistral.apiKey"
	});
	return normalizeSecretInput(resolved) || void 0;
}
function readErrorDetail(event) {
	const message = event.error?.message;
	if (typeof message === "string") return message;
	if (message && typeof message === "object") return JSON.stringify(message);
	if (typeof event.error?.code === "number") return `Mistral realtime transcription error (${event.error.code})`;
	return "Mistral realtime transcription error";
}
function buildMistralRealtimeTranscriptionProvider({ createRealtimeTranscriptionWebSocketSession, isProviderAuthProfileConfiguredAsync, resolveProviderAuthProfileApiKey }) {
	const isConfigured = ({ providerConfig }) => Boolean(normalizeProviderConfig(providerConfig).apiKey || normalizeMistralApiKey(process.env.MISTRAL_API_KEY));
	return {
		id: "mistral",
		get local() {
			return normalizeOptionalString(process.env.MISTRAL_REALTIME_BASE_URL) ? void 0 : false;
		},
		apiKeyRequired: true,
		label: "Mistral Realtime Transcription",
		aliases: ["mistral-realtime", "voxtral-realtime"],
		defaultModel: MISTRAL_REALTIME_DEFAULT_MODEL,
		models: [MISTRAL_REALTIME_DEFAULT_MODEL, "voxtral-mini-transcribe-realtime-3-0"],
		autoSelectOrder: 45,
		resolveConfig: ({ rawConfig, requestedModel }) => normalizeProviderConfig(rawConfig, requestedModel),
		isConfigured,
		isConfiguredAsync: async (ctx) => isConfigured(ctx) || ctx.selectedExplicitly === true && await isProviderAuthProfileConfiguredAsync({
			provider: "mistral",
			cfg: ctx.cfg,
			profileTypes: ["api_key"]
		}),
		createSession: (req) => {
			const config = normalizeProviderConfig(req.providerConfig);
			const directApiKey = config.apiKey || normalizeMistralApiKey(process.env.MISTRAL_API_KEY);
			const baseUrl = normalizeMistralRealtimeBaseUrl(config.baseUrl);
			let partialText = "";
			let partialBytes = 0;
			let hasFinalSegment = false;
			let terminal = false;
			const clearPartial = () => {
				partialText = "";
				partialBytes = 0;
			};
			const emitFinalTranscript = (text, source) => {
				if (!text.trim() || source === "pending" && !MISTRAL_REALTIME_SPEECH_CONTENT.test(text)) return;
				hasFinalSegment ||= source === "segment";
				req.onTranscript?.(text);
			};
			const failTerminal = (error, transport) => {
				if (terminal) return;
				terminal = true;
				clearPartial();
				transport.closeNow();
				req.onError?.(error);
			};
			return createRealtimeTranscriptionWebSocketSession({
				providerId: "mistral",
				callbacks: req,
				url: () => {
					const base = new URL(`${baseUrl}/`);
					const url = new URL("v1/audio/transcriptions/realtime", base);
					url.searchParams.set("model", config.model ?? MISTRAL_REALTIME_DEFAULT_MODEL);
					url.searchParams.set("target_streaming_delay_ms", String(config.targetStreamingDelayMs ?? MISTRAL_REALTIME_DEFAULT_DELAY_MS));
					return url.toString();
				},
				headers: async () => {
					const apiKey = directApiKey || normalizeMistralApiKey(await resolveProviderAuthProfileApiKey({
						provider: "mistral",
						cfg: req.cfg,
						profileTypes: ["api_key"]
					}));
					if (!apiKey) throw new Error("Mistral API key missing");
					return { Authorization: `Bearer ${apiKey}` };
				},
				connectTimeoutMessage: "Mistral realtime transcription connection timeout",
				reconnectLimitMessage: "Mistral realtime transcription reconnect limit reached",
				sendAudio: (audio, transport) => {
					transport.sendJson({
						type: "input_audio.append",
						audio: audio.toString("base64")
					});
				},
				onClose: (transport) => {
					transport.sendJson({ type: "input_audio.flush" });
					transport.sendJson({ type: "input_audio.end" });
				},
				onMessage: (event, transport) => {
					if (terminal) return;
					if (event.type === "session.created") {
						const { inputAudio } = MISTRAL_REALTIME_TRANSCRIPTION_DEFAULTS;
						clearPartial();
						hasFinalSegment = false;
						transport.sendJson({
							type: "session.update",
							session: { audio_format: {
								encoding: config.encoding ?? normalizeMistralEncoding(inputAudio.encoding),
								sample_rate: config.sampleRate ?? inputAudio.sampleRateHz
							} }
						});
						transport.markReady();
						return;
					}
					if (!transport.isReady() && event.type === "error") {
						transport.failConnect(new Error(readErrorDetail(event)));
						return;
					}
					switch (event.type) {
						case "transcription.text.delta":
							if (event.text) {
								const deltaBytes = measureTranscriptDeltaBytes(partialText, event.text);
								if (deltaBytes > MISTRAL_REALTIME_MAX_PARTIAL_TRANSCRIPT_BYTES - partialBytes) {
									failTerminal(/* @__PURE__ */ new Error(MISTRAL_REALTIME_PARTIAL_TRANSCRIPT_OVERFLOW_MESSAGE), transport);
									return;
								}
								partialText += event.text;
								partialBytes += deltaBytes;
								req.onPartial?.(partialText);
							}
							return;
						case "transcription.segment":
							if (event.text?.trim()) {
								emitFinalTranscript(event.text, "segment");
								clearPartial();
							}
							return;
						case "transcription.done": {
							terminal = true;
							const source = hasFinalSegment ? "pending" : "terminal";
							const terminalText = source === "pending" ? partialText : event.text?.trim() ? event.text : partialText;
							clearPartial();
							try {
								emitFinalTranscript(terminalText, source);
							} finally {
								transport.closeNow();
							}
							return;
						}
						case "error": failTerminal(new Error(readErrorDetail(event)), transport);
					}
				}
			});
		}
	};
}
export { buildMistralRealtimeTranscriptionProvider as t };
