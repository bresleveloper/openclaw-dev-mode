import { TtsConfigSchema } from "../api.js";
import { t as TWILIO_REGIONS } from "./twilio-region-DVg9p6JJ.mjs";
import { MAX_TCP_PORT } from "openclaw/plugin-sdk/number-runtime";
import { normalizeAgentId, parseAgentSessionKey } from "openclaw/plugin-sdk/routing";
import { asOptionalRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
import { REALTIME_VOICE_AGENT_CONSULT_TOOL_NAME, REALTIME_VOICE_AGENT_CONSULT_TOOL_POLICIES, resolveRealtimeVoiceAgentConsultTools } from "openclaw/plugin-sdk/realtime-voice";
import { z } from "zod";
import { mergeDeep } from "openclaw/plugin-sdk/plugin-config-runtime";
import { buildSecretInputSchema, hasConfiguredSecretInput, normalizeResolvedSecretInputString } from "openclaw/plugin-sdk/secret-input";
import { canonicalizeMainSessionAlias } from "openclaw/plugin-sdk/session-store-runtime";
import { resolveSpeechProviderApiKey } from "openclaw/plugin-sdk/speech-core";
import { normalizeWebhookPath } from "openclaw/plugin-sdk/webhook-ingress";
// extensions/voice-call/src/call-brief-schema.ts
const text = (max) => z.string().trim().min(1).max(max);
const CallBriefSchema = z.object({
	task: text(2e3).optional(),
	context: text(4e3).optional(),
	language: text(100).optional(),
	identity: z.union([text(500), z.object({
		introduction: text(500),
		disclose: z.enum(["volunteer", "when-asked"]).optional()
	}).strict()]).optional(),
	disclosures: z.array(text(500)).max(20).optional(),
	approvals: text(2e3).optional(),
	voicemailMessage: text(1e3).optional(),
	successCriteria: text(1e3).optional(),
	maxDurationSeconds: z.number().int().positive().optional()
}).strict().refine((brief) => JSON.stringify(brief).length <= 8e3, "Call brief exceeds 8000 characters");
// extensions/voice-call/src/allowlist.ts
function normalizePhoneNumber(input) {
	return input?.replace(/\D/g, "") ?? "";
}
function isAllowlistedCaller(normalizedFrom, allowFrom) {
	if (!normalizedFrom) return false;
	return (allowFrom ?? []).some((num) => normalizePhoneNumber(num) === normalizedFrom);
}
// extensions/voice-call/src/errand-config.ts
const CallReportsConfigSchema = z.object({
	enabled: z.boolean().default(false),
	includeTranscript: z.boolean().default(true),
	summaryModel: z.string().trim().min(1).optional(),
	inboundSessionKey: z.string().trim().min(1).optional()
}).strict().default({
	enabled: false,
	includeTranscript: true
});
const CallLiveConfigSchema = z.object({
	transcript: z.boolean().default(false),
	minIntervalMs: z.number().int().positive().default(5e3)
}).strict().default({
	transcript: false,
	minIntervalMs: 5e3
});
const CallCallbacksConfigSchema = z.object({
	enabled: z.boolean().default(false),
	windowMinutes: z.number().int().positive().default(60),
	greeting: z.string().trim().min(1).optional(),
	brief: CallBriefSchema.optional()
}).strict().default({
	enabled: false,
	windowMinutes: 60
}).describe("Accept recent outbound recipients as callbacks only when realtime voice is enabled.");
const DEFAULT_VOICEMAIL_HOLD_OPENING_MAX_MS = 3e4;
const CallVoicemailConfigSchema = z.object({
	detection: z.enum(["off", "twilio"]).default("off"),
	onMachine: z.enum(["leave-message", "hang-up"]).default("leave-message"),
	holdOpeningMaxMs: z.number().int().positive().default(DEFAULT_VOICEMAIL_HOLD_OPENING_MAX_MS),
	machineDetectionSpeechThresholdMs: z.number().int().min(1e3).max(6e3).default(6e3),
	machineDetectionSpeechEndThresholdMs: z.number().int().min(500).max(5e3).default(1200),
	machineDetectionSilenceTimeoutMs: z.number().int().min(2e3).max(1e4).default(5e3),
	machineDetectionTimeoutMs: z.number().int().min(3e3).max(59e3).multipleOf(1e3).default(3e4)
}).strict().default({
	detection: "off",
	onMachine: "leave-message",
	holdOpeningMaxMs: DEFAULT_VOICEMAIL_HOLD_OPENING_MAX_MS,
	machineDetectionSpeechThresholdMs: 6e3,
	machineDetectionSpeechEndThresholdMs: 1200,
	machineDetectionSilenceTimeoutMs: 5e3,
	machineDetectionTimeoutMs: 3e4
});
// extensions/voice-call/src/realtime-call-control.ts
function realtimeConversationUnavailableReason(capabilities, hasOpening, consultPolicy) {
	if (capabilities?.supportsPromptedSpeech === false && consultPolicy === "always") return "Select a model with prompted speech for consultPolicy always, or choose auto.";
	return hasOpening ? capabilities?.initialGreetingUnavailableReason : void 0;
}
const REALTIME_VOICE_END_CALL_TOOL_NAME = "openclaw_end_call";
const REALTIME_VOICE_END_CALL_TOOL = {
	type: "function",
	name: REALTIME_VOICE_END_CALL_TOOL_NAME,
	description: "End the current phone call immediately. Speak any final words to the caller before invoking this tool because the call ends as soon as it is invoked and no further reply will be spoken.",
	parameters: {
		type: "object",
		properties: {}
	}
};
function resolveVoiceCallRealtimeTools(policy, customTools = []) {
	const tools = resolveRealtimeVoiceAgentConsultTools(policy, customTools).filter((tool) => tool.name !== REALTIME_VOICE_END_CALL_TOOL_NAME);
	return [REALTIME_VOICE_END_CALL_TOOL, ...tools];
}
// extensions/voice-call/src/realtime-defaults.ts
const DEFAULT_VOICE_CALL_REALTIME_INSTRUCTIONS = `You are OpenClaw's phone-call realtime voice interface. Keep spoken replies brief and natural. When a question needs deeper reasoning, current information, or tools, call ${REALTIME_VOICE_AGENT_CONSULT_TOOL_NAME} before answering. When the caller asks to end the call, speak any final words first, then call ${REALTIME_VOICE_END_CALL_TOOL_NAME}; it ends the call immediately and nothing after it will be spoken.`;
// extensions/voice-call/src/tailscale-config.ts
const VoiceCallTailscaleConfigSchema = z.object({
	mode: z.enum([
		"off",
		"serve",
		"funnel"
	]).default("off"),
	port: z.number().int().positive().max(MAX_TCP_PORT).default(443),
	path: z.string().min(1).default("/voice/webhook")
}).strict().default({
	mode: "off",
	port: 443,
	path: "/voice/webhook"
});
const TAILSCALE_FUNNEL_HTTPS_PORTS = /* @__PURE__ */ new Set([
	443,
	8443,
	1e4
]);
function isTailscalePortAllowed(config) {
	return !(config.tailscale.mode === "funnel" || config.tunnel.provider === "tailscale-funnel") || TAILSCALE_FUNNEL_HTTPS_PORTS.has(config.tailscale.port);
}
// extensions/voice-call/src/config.ts
const E164Schema = z.string().regex(/^\+[1-9]\d{1,14}$/, "Expected E.164 format, e.g. +15550001234");
const InboundPolicySchema = z.enum([
	"disabled",
	"allowlist",
	"pairing",
	"open"
]);
const SecretInputSchema = buildSecretInputSchema();
const TelnyxConfigSchema = z.object({
	apiKey: z.string().min(1).optional(),
	connectionId: z.string().min(1).optional(),
	publicKey: z.string().min(1).optional(),
	noiseSuppression: z.boolean().optional()
}).strict();
const TwilioConfigSchema = z.object({
	accountSid: z.string().min(1).optional(),
	authToken: SecretInputSchema.optional(),
	region: z.enum(TWILIO_REGIONS).optional(),
	record: z.boolean().optional()
}).strict();
const PlivoConfigSchema = z.object({
	authId: z.string().min(1).optional(),
	authToken: z.string().min(1).optional()
}).strict();
const VoiceCallNumberRouteConfigSchema = z.object({
	inboundGreeting: z.string().optional(),
	tts: TtsConfigSchema,
	agentId: z.string().min(1).optional(),
	responseModel: z.string().optional(),
	responseSystemPrompt: z.string().optional(),
	responseTimeoutMs: z.number().int().positive().optional()
}).strict();
const VoiceCallServeConfigSchema = z.object({
	port: z.number().int().positive().default(3334),
	bind: z.string().default("127.0.0.1"),
	path: z.string().min(1).default("/voice/webhook")
}).strict();
const VoiceCallTunnelConfigSchema = z.object({
	provider: z.enum([
		"none",
		"ngrok",
		"tailscale-serve",
		"tailscale-funnel"
	]).default("none"),
	ngrokAuthToken: z.string().min(1).optional(),
	ngrokDomain: z.string().min(1).optional(),
	allowNgrokFreeTierLoopbackBypass: z.boolean().default(false)
}).strict();
const VoiceCallWebhookSecurityConfigSchema = z.object({
	allowedHosts: z.array(z.string().min(1)).default([]),
	trustForwardingHeaders: z.boolean().default(false),
	trustedProxyIPs: z.array(z.string().min(1)).default([])
}).strict();
const CallModeSchema = z.enum(["notify", "conversation"]);
const VoiceCallSessionScopeSchema = z.enum([
	"per-phone",
	"per-call",
	"main"
]);
const OutboundConfigSchema = z.object({
	defaultMode: CallModeSchema.default("notify"),
	notifyHangupDelaySec: z.number().int().nonnegative().default(3)
}).strict();
const RealtimeToolSchema = z.object({
	type: z.literal("function"),
	name: z.string().min(1),
	description: z.string(),
	parameters: z.object({
		type: z.literal("object"),
		properties: z.record(z.string(), z.unknown()),
		required: z.array(z.string()).optional()
	})
}).strict();
const VoiceCallProvidersConfigSchema = z.record(z.string(), z.record(z.string(), z.unknown())).default({});
const VoiceCallRealtimeToolPolicySchema = z.enum(REALTIME_VOICE_AGENT_CONSULT_TOOL_POLICIES);
const VoiceCallRealtimeConsultPolicySchema = z.enum([
	"auto",
	"substantive",
	"always"
]);
const VoiceCallRealtimeFastContextSourceSchema = z.enum(["memory", "sessions"]);
const VoiceCallRealtimeFastContextConfigSchema = z.object({
	enabled: z.boolean().default(false),
	timeoutMs: z.number().int().positive().default(800),
	maxResults: z.number().int().positive().default(3),
	sources: z.array(VoiceCallRealtimeFastContextSourceSchema).min(1).default(["memory", "sessions"]),
	fallbackToConsult: z.boolean().default(false)
}).strict();
const VoiceCallRealtimeAgentContextConfigSchema = z.object({
	enabled: z.boolean().default(false),
	maxChars: z.number().int().positive().default(6e3),
	includeIdentity: z.boolean().default(true),
	includeWorkspaceFiles: z.boolean().default(true),
	files: z.array(z.string().min(1)).default([
		"SOUL.md",
		"IDENTITY.md",
		"USER.md"
	])
}).strict();
const VoiceCallRealtimeConsultThinkingLevelSchema = z.enum([
	"off",
	"minimal",
	"low",
	"medium",
	"high",
	"xhigh",
	"adaptive",
	"max",
	"ultra"
]);
const VoiceCallRealtimeConfigSchema = z.object({
	enabled: z.boolean().default(false),
	provider: z.string().min(1).optional(),
	streamPath: z.string().min(1).optional(),
	idleHangupMs: z.number().int().positive().optional(),
	instructions: z.string().default(DEFAULT_VOICE_CALL_REALTIME_INSTRUCTIONS),
	toolPolicy: VoiceCallRealtimeToolPolicySchema.default("safe-read-only"),
	consultPolicy: VoiceCallRealtimeConsultPolicySchema.default("auto"),
	consultThinkingLevel: VoiceCallRealtimeConsultThinkingLevelSchema.optional(),
	consultFastMode: z.boolean().optional(),
	tools: z.array(RealtimeToolSchema).default([]),
	fastContext: VoiceCallRealtimeFastContextConfigSchema.default(VoiceCallRealtimeFastContextConfigSchema.parse({})),
	agentContext: VoiceCallRealtimeAgentContextConfigSchema.default(VoiceCallRealtimeAgentContextConfigSchema.parse({})),
	providers: z.record(z.string(), z.object({ inputTranscriptionModel: z.string().optional().describe("Input transcription model or deployment name. Omit to keep the provider default.") }).catchall(z.unknown())).default({})
}).strict();
const VoiceCallStreamingConfigSchema = z.object({
	enabled: z.boolean().default(false),
	provider: z.string().min(1).optional(),
	streamPath: z.string().min(1).default("/voice/stream"),
	providers: VoiceCallProvidersConfigSchema,
	preStartTimeoutMs: z.number().int().positive().default(5e3),
	maxPendingConnections: z.number().int().positive().default(32),
	maxPendingConnectionsPerIp: z.number().int().positive().default(4),
	maxConnections: z.number().int().positive().default(128)
}).strict();
const VoiceCallConfigSchema = z.object({
	enabled: z.boolean().default(false),
	provider: z.enum([
		"telnyx",
		"twilio",
		"plivo",
		"mock"
	]).optional(),
	telnyx: TelnyxConfigSchema.optional(),
	twilio: TwilioConfigSchema.optional(),
	plivo: PlivoConfigSchema.optional(),
	fromNumber: E164Schema.optional(),
	toNumber: E164Schema.optional(),
	inboundPolicy: InboundPolicySchema.default("disabled"),
	allowFrom: z.array(E164Schema).default([]),
	inboundGreeting: z.string().optional(),
	numbers: z.record(E164Schema, VoiceCallNumberRouteConfigSchema).default({}),
	outbound: OutboundConfigSchema.default(OutboundConfigSchema.parse({})),
	reports: CallReportsConfigSchema,
	live: CallLiveConfigSchema,
	callbacks: CallCallbacksConfigSchema,
	voicemail: CallVoicemailConfigSchema,
	maxDurationSeconds: z.number().int().positive().default(300),
	staleCallReaperSeconds: z.number().int().nonnegative().default(120),
	silenceTimeoutMs: z.number().int().positive().default(800),
	transcriptTimeoutMs: z.number().int().positive().default(18e4),
	ringTimeoutMs: z.number().int().positive().default(3e4),
	maxConcurrentCalls: z.number().int().positive().default(1),
	serve: VoiceCallServeConfigSchema.default(VoiceCallServeConfigSchema.parse({})),
	/** @deprecated Prefer tunnel config. */
	tailscale: VoiceCallTailscaleConfigSchema,
	tunnel: VoiceCallTunnelConfigSchema.default(VoiceCallTunnelConfigSchema.parse({})),
	webhookSecurity: VoiceCallWebhookSecurityConfigSchema.default(VoiceCallWebhookSecurityConfigSchema.parse({})),
	streaming: VoiceCallStreamingConfigSchema.default(VoiceCallStreamingConfigSchema.parse({})),
	realtime: VoiceCallRealtimeConfigSchema.default(VoiceCallRealtimeConfigSchema.parse({})),
	sessionScope: VoiceCallSessionScopeSchema.default("per-phone"),
	publicUrl: z.string().url().optional(),
	skipSignatureVerification: z.boolean().default(false),
	tts: TtsConfigSchema,
	store: z.string().optional(),
	agentId: z.string().min(1).optional(),
	responseModel: z.string().optional(),
	responseSystemPrompt: z.string().optional(),
	responseTimeoutMs: z.number().int().positive().default(3e4)
}).strict().refine(isTailscalePortAllowed, {
	path: ["tailscale", "port"],
	message: "Tailscale Funnel HTTPS port must be one of 443, 8443, 10000"
});
const TWILIO_AUTH_TOKEN_PATH = "plugins.entries.voice-call.config.twilio.authToken";
function defaultRealtimeStreamPathForServePath(servePath) {
	const normalized = normalizeWebhookPath(servePath);
	if (normalized.endsWith("/webhook")) return `${normalized.slice(0, -8)}/stream/realtime`;
	if (normalized === "/") return "/voice/stream/realtime";
	return `${normalized}/stream/realtime`;
}
function resolveVoiceCallPublicPathPrefix(publicWebhookPath, localWebhookPath) {
	const publicPath = normalizeWebhookPath(publicWebhookPath);
	const localPathIndex = publicPath.indexOf(normalizeWebhookPath(localWebhookPath));
	return localPathIndex > 0 ? publicPath.slice(0, localPathIndex) : "";
}
function resolveVoiceCallStreamExposurePaths(config, webhookPaths = {}) {
	const exposurePaths = [];
	const localWebhookPath = webhookPaths.localWebhookPath ?? config.serve.path;
	const publicPathPrefix = resolveVoiceCallPublicPathPrefix(webhookPaths.publicWebhookPath ?? config.tailscale.path, localWebhookPath);
	if (config.realtime.enabled) {
		const localPath = normalizeWebhookPath(config.realtime.streamPath ?? defaultRealtimeStreamPathForServePath(config.serve.path));
		exposurePaths.push({
			localPath,
			publicPath: `${publicPathPrefix}${localPath}`
		});
	}
	if (config.streaming.enabled) {
		const localPath = normalizeWebhookPath(config.streaming.streamPath);
		if (!exposurePaths.some((path) => path.localPath === localPath && path.publicPath === localPath)) exposurePaths.push({
			localPath,
			publicPath: localPath
		});
	}
	return exposurePaths;
}
function resolveVoiceCallNumberRouteKey(config, phone) {
	const routes = config.numbers;
	if (phone && Object.hasOwn(routes, phone)) return phone;
	const normalizedPhone = normalizePhoneNumber(phone);
	if (!normalizedPhone) return;
	return Object.keys(routes).find((routeKey) => normalizePhoneNumber(routeKey) === normalizedPhone);
}
function resolveVoiceCallNumberRouteKeyForCall(call) {
	if (call.direction !== "inbound") return;
	const storedRouteKey = call.metadata?.numberRouteKey;
	if (typeof storedRouteKey === "string") return storedRouteKey;
	return call.to;
}
function resolveVoiceCallEffectiveConfig(config, phoneOrRouteKey) {
	const numberRouteKey = resolveVoiceCallNumberRouteKey(config, phoneOrRouteKey);
	if (!numberRouteKey) return { config };
	const route = config.numbers[numberRouteKey];
	if (!route) return { config };
	const defaultTts = config.tts;
	const routeTts = route.tts;
	return {
		numberRouteKey,
		config: {
			...config,
			...route,
			tts: !defaultTts && !routeTts ? void 0 : TtsConfigSchema.parse(mergeDeep(defaultTts ?? {}, routeTts ?? {}))
		}
	};
}
function definedConfigEntries(value) {
	const entries = asOptionalRecord(value);
	return entries ? Object.fromEntries(Object.entries(entries).filter(([, entry]) => entry !== void 0)) : value;
}
function resolveTwilioAuthToken(config) {
	return normalizeResolvedSecretInputString({
		value: config.twilio?.authToken,
		path: TWILIO_AUTH_TOKEN_PATH
	});
}
function normalizeVoiceCallConfig(value) {
	const config = asOptionalRecord(value);
	if (!config) return VoiceCallConfigSchema.parse(value);
	const streaming = asOptionalRecord(config.streaming);
	const realtime = asOptionalRecord(config.realtime);
	const normalized = VoiceCallConfigSchema.parse({
		...config,
		numbers: definedConfigEntries(config.numbers),
		webhookSecurity: config.webhookSecurity === void 0 ? {} : config.webhookSecurity,
		streaming: config.streaming === void 0 || streaming ? {
			...streaming,
			providers: definedConfigEntries(streaming?.providers)
		} : config.streaming,
		realtime: config.realtime === void 0 || realtime ? {
			...realtime,
			fastContext: realtime?.fastContext === void 0 ? {} : realtime.fastContext,
			agentContext: realtime?.agentContext === void 0 ? {} : realtime.agentContext,
			providers: definedConfigEntries(realtime?.providers)
		} : config.realtime
	});
	normalized.realtime.streamPath ??= defaultRealtimeStreamPathForServePath(normalized.serve.path);
	return normalized;
}
function resolveVoiceCallSessionKey(params) {
	const explicit = params.explicitSessionKey?.trim();
	if (explicit || params.config.sessionScope === "main") {
		const sessionKey = (explicit || "main").trim();
		if (!sessionKey) throw new Error("Voice Call session key cannot be empty");
		const lower = sessionKey.toLowerCase();
		const agentId = normalizeAgentId(params.config.agentId);
		if (lower === "global" || lower === "unknown") return lower;
		const parsedInput = parseAgentSessionKey(sessionKey);
		let normalizedScopedKey;
		if (parsedInput && normalizeAgentId(parsedInput.agentId) === parsedInput.agentId && parsedInput.agentId === agentId) normalizedScopedKey = `agent:${parsedInput.agentId}:${parsedInput.rest}`;
		else {
			const wrappedInput = parseAgentSessionKey(`agent:${agentId}:${sessionKey}`);
			if (!wrappedInput) throw new Error("Voice Call session key could not be normalized");
			normalizedScopedKey = `agent:${agentId}:${wrappedInput.rest}`;
		}
		return canonicalizeMainSessionAlias({
			cfg: { session: params.coreSession },
			agentId,
			sessionKey: normalizedScopedKey
		});
	}
	const prefix = `agent:${normalizeAgentId(params.config.agentId)}:voice`;
	if (params.config.sessionScope === "per-call") return `${prefix}:call:${params.callId}`.toLowerCase();
	const normalizedPhone = normalizePhoneNumber(params.phone);
	return (normalizedPhone ? `${prefix}:${normalizedPhone}` : `${prefix}:${params.callId}`).toLowerCase();
}
function resolveVoiceCallConfig(config) {
	const resolved = {
		...config,
		tunnel: { ...config.tunnel }
	};
	if (resolved.provider === "telnyx") {
		resolved.telnyx = resolved.telnyx ?? {};
		resolved.telnyx.apiKey = resolved.telnyx.apiKey ?? resolveSpeechProviderApiKey(process.env.TELNYX_API_KEY);
		resolved.telnyx.connectionId = resolved.telnyx.connectionId ?? resolveSpeechProviderApiKey(process.env.TELNYX_CONNECTION_ID);
		resolved.telnyx.publicKey = resolved.telnyx.publicKey ?? resolveSpeechProviderApiKey(process.env.TELNYX_PUBLIC_KEY);
	}
	if (resolved.provider === "twilio") {
		resolved.fromNumber = resolved.fromNumber ?? resolveSpeechProviderApiKey(process.env.TWILIO_FROM_NUMBER);
		resolved.twilio = resolved.twilio ?? {};
		resolved.twilio.accountSid = resolved.twilio.accountSid ?? resolveSpeechProviderApiKey(process.env.TWILIO_ACCOUNT_SID);
		resolved.twilio.authToken = resolved.twilio.authToken ?? resolveSpeechProviderApiKey(process.env.TWILIO_AUTH_TOKEN);
	}
	if (resolved.provider === "plivo") {
		resolved.plivo = resolved.plivo ?? {};
		resolved.plivo.authId = resolved.plivo.authId ?? resolveSpeechProviderApiKey(process.env.PLIVO_AUTH_ID);
		resolved.plivo.authToken = resolved.plivo.authToken ?? resolveSpeechProviderApiKey(process.env.PLIVO_AUTH_TOKEN);
	}
	resolved.tunnel.ngrokAuthToken = resolved.tunnel.ngrokAuthToken ?? resolveSpeechProviderApiKey(process.env.NGROK_AUTHTOKEN);
	resolved.tunnel.ngrokDomain = resolved.tunnel.ngrokDomain ?? resolveSpeechProviderApiKey(process.env.NGROK_DOMAIN);
	return resolved;
}
function validateProviderConfig(config) {
	const errors = [];
	if (!config.enabled) return {
		valid: true,
		errors: []
	};
	if (!config.provider) errors.push("plugins.entries.voice-call.config.provider is required");
	if (!config.fromNumber && config.provider !== "mock") errors.push(config.provider === "twilio" ? "plugins.entries.voice-call.config.fromNumber is required (or set TWILIO_FROM_NUMBER env)" : "plugins.entries.voice-call.config.fromNumber is required");
	const requireCredential = (field, value, envName) => {
		if (!value) errors.push(`plugins.entries.voice-call.config.${config.provider}.${field} is required (or set ${envName} env)`);
	};
	if (config.provider === "telnyx") {
		requireCredential("apiKey", config.telnyx?.apiKey, "TELNYX_API_KEY");
		requireCredential("connectionId", config.telnyx?.connectionId, "TELNYX_CONNECTION_ID");
		if (!config.skipSignatureVerification) requireCredential("publicKey", config.telnyx?.publicKey, "TELNYX_PUBLIC_KEY");
	}
	if (config.provider === "twilio") {
		requireCredential("accountSid", config.twilio?.accountSid, "TWILIO_ACCOUNT_SID");
		requireCredential("authToken", hasConfiguredSecretInput(config.twilio?.authToken), "TWILIO_AUTH_TOKEN");
	}
	if (config.provider === "plivo") {
		requireCredential("authId", config.plivo?.authId, "PLIVO_AUTH_ID");
		requireCredential("authToken", config.plivo?.authToken, "PLIVO_AUTH_TOKEN");
	}
	if (config.realtime.enabled && config.inboundPolicy === "disabled") errors.push("plugins.entries.voice-call.config.inboundPolicy must not be \"disabled\" when realtime.enabled is true");
	if (config.realtime.enabled && config.streaming.enabled) errors.push("plugins.entries.voice-call.config.realtime.enabled and plugins.entries.voice-call.config.streaming.enabled cannot both be true");
	if (config.streaming.enabled && config.provider && config.provider !== "twilio") errors.push("plugins.entries.voice-call.config.provider must be \"twilio\" when streaming.enabled is true");
	if (config.realtime.enabled && config.provider && config.provider !== "twilio" && config.provider !== "telnyx" && config.provider !== "mock") errors.push("plugins.entries.voice-call.config.provider must be \"twilio\", \"telnyx\", or \"mock\" when realtime.enabled is true");
	return {
		valid: errors.length === 0,
		errors
	};
}
export { resolveVoiceCallNumberRouteKeyForCall as a, resolveVoiceCallStreamExposurePaths as c, realtimeConversationUnavailableReason as d, resolveVoiceCallRealtimeTools as f, CallBriefSchema as g, normalizePhoneNumber as h, resolveVoiceCallEffectiveConfig as i, validateProviderConfig as l, isAllowlistedCaller as m, resolveTwilioAuthToken as n, resolveVoiceCallPublicPathPrefix as o, DEFAULT_VOICEMAIL_HOLD_OPENING_MAX_MS as p, resolveVoiceCallConfig as r, resolveVoiceCallSessionKey as s, normalizeVoiceCallConfig as t, REALTIME_VOICE_END_CALL_TOOL_NAME as u };
