import { n as normalizeMode, r as normalizeTransport } from "./join-options-pBeUGBAF.mjs";
import { n as GOOGLE_MEET_NODE_COMMAND, r as GoogleMeetBrowserManualActionError } from "./google-meet-platform-constants-C83Cdmpd.mjs";
import { i as resolveGoogleMeetGatewayOperationTimeoutMs } from "./config-CMTw0Anh.mjs";
import { asNonArrayRecord, normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
import { formatErrorMessage } from "openclaw/plugin-sdk/error-runtime";
import { createLazyRuntimeModule } from "openclaw/plugin-sdk/lazy-runtime";
// extensions/google-meet/src/plugin-registration.ts
const loadGoogleMeetPluginHelpers = createLazyRuntimeModule(() => import("./plugin-helpers-DdrUymYM.mjs"));
const loadGoogleMeetCliModule = createLazyRuntimeModule(() => import("./cli-DAX2GjZ7.mjs"));
const loadGoogleMeetCreateModule = createLazyRuntimeModule(() => import("./create-DK-QEjr-.mjs").then((n) => n.n));
const loadGoogleMeetNodeHostModule = createLazyRuntimeModule(() => import("./node-host-BIuweW4X.mjs"));
const loadGoogleMeetRuntimeModule = createLazyRuntimeModule(() => import("./runtime-CM_nWryu.mjs"));
const loadGoogleMeetNodeInvokePolicyModule = createLazyRuntimeModule(() => import("./node-invoke-policy-BHqXpFSH.mjs"));
const loadGoogleMeetGatewayRuntimeModule = createLazyRuntimeModule(() => import("openclaw/plugin-sdk/gateway-runtime"));
function resolveMeetingInput(config, value) {
	const meeting = normalizeOptionalString(value) ?? config.defaults.meeting;
	if (!meeting) throw new Error("Meeting input is required");
	return meeting;
}
function shouldJoinCreatedMeet(raw) {
	return raw.join !== false && raw.join !== "false";
}
const googleMeetGatewayMethods = {
	join: "googlemeet.join",
	create: "googlemeet.create",
	status: "googlemeet.status",
	transcript: "googlemeet.transcript",
	participate: "googlemeet.participate",
	leave: "googlemeet.leave",
	speak: "googlemeet.speak",
	participation_context: "googlemeet.participationContext",
	recover_current_tab: "googlemeet.recoverCurrentTab",
	setup_status: "googlemeet.setup",
	test_speech: "googlemeet.testSpeech",
	test_listen: "googlemeet.testListen",
	end_active_conference: "googlemeet.endActiveConference"
};
function readGoogleMeetParticipationParams(raw) {
	const sessionId = normalizeOptionalString(raw.sessionId);
	if (!sessionId) throw new Error("sessionId required");
	const requestId = normalizeOptionalString(raw.requestId);
	if (!requestId) throw new Error("requestId required");
	for (const name of ["sourceId", "correctionOf"]) if (raw[name] !== void 0 && !normalizeOptionalString(raw[name])) throw new Error(`${name} must be a non-empty string`);
	const action = asNonArrayRecord(raw.participationAction);
	const type = normalizeOptionalString(action.type);
	if (!type) throw new Error("participationAction.type required");
	for (const name of ["text", "reaction"]) if (action[name] !== void 0 && typeof action[name] !== "string") throw new Error(`participationAction.${name} must be a string`);
	return {
		sessionId,
		request: {
			requestId,
			...raw.sourceId !== void 0 ? { sourceId: normalizeOptionalString(raw.sourceId) } : {},
			...raw.correctionOf !== void 0 ? { correctionOf: normalizeOptionalString(raw.correctionOf) } : {},
			action: {
				...action,
				type
			}
		}
	};
}
function assertGoogleMeetAgentToolActionSupported(params) {
	const platform = process.platform;
	if (platform === "darwin" || platform === "linux") return;
	const action = params.raw.action;
	if (action !== "join" && action !== "test_speech" && !(action === "create" && shouldJoinCreatedMeet(params.raw))) return;
	const transport = normalizeTransport(params.raw.transport) ?? params.config.defaultTransport;
	const mode = action === "test_speech" ? "agent" : normalizeMode(params.raw.mode) ?? params.config.defaultMode;
	if (transport !== "chrome" || mode !== "agent" && mode !== "bidi") return;
	throw new Error("Google Meet local Chrome talk-back audio requires macOS with BlackHole 2ch or Linux with PipeWire-Pulse. On this host, use mode: transcribe, transport: twilio, or a supported chrome-node.");
}
async function callGoogleMeetGatewayFromTool(params) {
	const method = googleMeetGatewayMethods[params.action];
	try {
		if (params.runtime) return await params.runtime.gateway.request(method, params.raw, {
			timeoutMs: resolveGoogleMeetGatewayOperationTimeoutMs(params.config),
			scopes: ["operator.admin"]
		});
		const { callGatewayFromCli } = await loadGoogleMeetGatewayRuntimeModule();
		return await callGatewayFromCli(method, {
			json: true,
			timeout: String(resolveGoogleMeetGatewayOperationTimeoutMs(params.config))
		}, params.raw, {
			progress: false,
			scopes: ["operator.admin"]
		});
	} catch (err) {
		const details = err && typeof err === "object" && "details" in err ? err.details : void 0;
		if (details && typeof details === "object") return details;
		throw err;
	}
}
function keepTrustedToolAgentId(raw, client) {
	const { agentId: rawAgentId, ...rest } = raw;
	if (client?.internal?.pluginRuntimeOwnerId !== "google-meet") return rest;
	const agentId = normalizeOptionalString(rawAgentId);
	return agentId ? {
		...rest,
		agentId
	} : rest;
}
function createGoogleMeetRuntimeAccessor(params) {
	let transcriptsEnabled = params.api.config.transcripts?.enabled !== false;
	let runtime;
	let runtimePromise;
	let policy;
	const reconcile = (enabled) => {
		transcriptsEnabled = enabled;
		const transition = runtime?.reconcileTranscriptPolicy(enabled);
		policy = transition;
		transition?.catch(() => {
			if (policy === transition) policy = void 0;
		});
		return transition;
	};
	params.api.registerService({
		id: "google-meet-transcripts",
		reload: { configPrefixes: ["transcripts.enabled"] },
		start: ({ config }) => reconcile(config.transcripts?.enabled !== false),
		stop: () => reconcile(false)
	});
	return async () => {
		if (!params.config.enabled) throw new Error("Google Meet plugin disabled in plugin config");
		runtimePromise ??= loadGoogleMeetRuntimeModule().then(async ({ GoogleMeetRuntime: Runtime }) => {
			runtime ??= new Runtime({
				config: params.config,
				fullConfig: params.api.config,
				runtime: params.api.runtime,
				logger: params.api.logger
			});
			for (;;) {
				const transition = policy ?? reconcile(transcriptsEnabled);
				await transition;
				if (transition === policy) return runtime;
			}
		}).catch((error) => {
			runtimePromise = void 0;
			throw error;
		});
		return await runtimePromise;
	};
}
function createLazyGoogleMeetNodeInvokePolicy(config) {
	let policyPromise;
	return {
		commands: [GOOGLE_MEET_NODE_COMMAND],
		dangerous: true,
		async handle(ctx) {
			let policy;
			try {
				policyPromise ??= loadGoogleMeetNodeInvokePolicyModule().then((module) => module.createGoogleMeetChromeNodeInvokePolicy(config));
				policy = await policyPromise;
			} catch (error) {
				return {
					ok: false,
					code: "PLUGIN_POLICY_UNAVAILABLE",
					message: `google-meet PLUGIN_POLICY_UNAVAILABLE: node.invoke policy unavailable: ${formatErrorMessage(error)}`,
					unavailable: true
				};
			}
			return await policy.handle(ctx);
		}
	};
}
function formatGoogleMeetGatewayError(err) {
	return err instanceof GoogleMeetBrowserManualActionError ? err.payload : { error: formatErrorMessage(err) };
}
function sendGoogleMeetGatewayError(respond, err, code = "UNAVAILABLE") {
	const payload = formatGoogleMeetGatewayError(err);
	respond(false, payload, {
		code,
		message: payload.error,
		details: payload
	});
}
export { formatGoogleMeetGatewayError as a, loadGoogleMeetCreateModule as c, readGoogleMeetParticipationParams as d, resolveMeetingInput as f, createLazyGoogleMeetNodeInvokePolicy as i, loadGoogleMeetNodeHostModule as l, shouldJoinCreatedMeet as m, callGoogleMeetGatewayFromTool as n, keepTrustedToolAgentId as o, sendGoogleMeetGatewayError as p, createGoogleMeetRuntimeAccessor as r, loadGoogleMeetCliModule as s, assertGoogleMeetAgentToolActionSupported as t, loadGoogleMeetPluginHelpers as u };
