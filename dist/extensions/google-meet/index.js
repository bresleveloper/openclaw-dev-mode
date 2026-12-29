import { t as GOOGLE_MEET_CLI_DESCRIPTOR } from "./.setup/cli-output-mode-H_yzR5NT.mjs";
import { n as normalizeMode, r as normalizeTransport, s as readGoogleMeetJoinOptions, t as InvalidGoogleMeetRequest } from "./.setup/join-options-pBeUGBAF.mjs";
import { a as formatGoogleMeetGatewayError, c as loadGoogleMeetCreateModule, d as readGoogleMeetParticipationParams, f as resolveMeetingInput, i as createLazyGoogleMeetNodeInvokePolicy, l as loadGoogleMeetNodeHostModule, m as shouldJoinCreatedMeet, n as callGoogleMeetGatewayFromTool, o as keepTrustedToolAgentId, p as sendGoogleMeetGatewayError, r as createGoogleMeetRuntime, s as loadGoogleMeetCliModule, t as assertGoogleMeetAgentToolActionSupported, u as loadGoogleMeetPluginHelpers } from "./.setup/plugin-registration-CfyPT3RK.mjs";
import { r as resolveGoogleMeetConfig } from "./.setup/config-CMTw0Anh.mjs";
import { n as GOOGLE_MEET_NODE_COMMAND } from "./.setup/google-meet-platform-constants-C83Cdmpd.mjs";
import { formatErrorMessage } from "openclaw/plugin-sdk/error-runtime";
import { registerMeetingPluginRuntime } from "openclaw/plugin-sdk/meeting-plugin-entry";
import { definePluginEntry } from "openclaw/plugin-sdk/plugin-entry";
import { asNonArrayRecord, normalizeOptionalString } from "openclaw/plugin-sdk/string-coerce-runtime";
import { jsonResult } from "openclaw/plugin-sdk/tool-results";
import { optionalPositiveIntegerSchema } from "openclaw/plugin-sdk/channel-actions";
import { Type } from "typebox";
// extensions/google-meet/src/plugin-schema.ts
const googleMeetConfigSchema = { parse(value) {
	return resolveGoogleMeetConfig(value);
} };
const GoogleMeetToolSchema = Type.Object({
	action: Type.String({
		enum: [
			"join",
			"create",
			"status",
			"transcript",
			"participation_context",
			"participate",
			"setup_status",
			"resolve_space",
			"preflight",
			"latest",
			"calendar_events",
			"artifacts",
			"attendance",
			"export",
			"recover_current_tab",
			"leave",
			"end_active_conference",
			"speak",
			"test_speech",
			"test_listen"
		],
		description: "Google Meet action to run. create creates and joins by default; pass join=false to only mint a URL. After a timeout or unclear browser state, call recover_current_tab before retrying join."
	}),
	join: Type.Optional(Type.Boolean({ description: "For action=create, set false to create the URL without joining." })),
	accessType: Type.Optional(Type.String({
		enum: [
			"OPEN",
			"TRUSTED",
			"RESTRICTED"
		],
		description: "For action=create with Google Meet OAuth, configure who can join without knocking."
	})),
	entryPointAccess: Type.Optional(Type.String({
		enum: ["ALL", "CREATOR_APP_ONLY"],
		description: "For action=create with Google Meet OAuth, configure allowed join entry points."
	})),
	url: Type.Optional(Type.String({ description: "Explicit https://meet.google.com/... URL" })),
	transport: Type.Optional(Type.String({
		enum: [
			"chrome",
			"chrome-node",
			"twilio"
		],
		description: "Join transport"
	})),
	mode: Type.Optional(Type.String({
		enum: [
			"agent",
			"bidi",
			"transcribe"
		],
		description: "Join mode. agent uses realtime transcription, the configured OpenClaw agent, and regular TTS. bidi uses the realtime voice model directly. transcribe joins observe-only."
	})),
	dialInNumber: Type.Optional(Type.String({ description: "Meet dial-in phone number for Twilio. Required for Twilio unless twilio.defaultDialInNumber is configured; Meet URLs cannot be dialed directly." })),
	pin: Type.Optional(Type.String({ description: "Meet phone PIN for Twilio; # is appended if omitted" })),
	dtmfSequence: Type.Optional(Type.String({ description: "Explicit DTMF sequence for Twilio" })),
	sessionId: Type.Optional(Type.String({ description: "Meet session ID" })),
	requestId: Type.Optional(Type.String({ description: "For participate, a unique request ID. Reuse the same ID only to retry the same action." })),
	sourceId: Type.Optional(Type.String({ description: "For participate, the current source ID from participation_context." })),
	correctionOf: Type.Optional(Type.String({ description: "For participate, the rejected request ID whose correction is being submitted." })),
	participationAction: Type.Optional(Type.Object({
		type: Type.String({ description: "Action type advertised by participation_context capabilities." }),
		text: Type.Optional(Type.String({ description: "Text for a supported participation action." })),
		reaction: Type.Optional(Type.String({ description: "Native reaction advertised by the current capability." }))
	})),
	sinceIndex: Type.Optional(Type.Integer({
		description: "For transcript, resume from the previous response's nextIndex.",
		minimum: 0
	})),
	message: Type.Optional(Type.String({ description: "Realtime instructions to speak now" })),
	timeoutMs: optionalPositiveIntegerSchema({ description: "Check timeout in milliseconds" }),
	meeting: Type.Optional(Type.String({ description: "Meet URL, meeting code, or spaces/{id}" })),
	today: Type.Optional(Type.Boolean({ description: "For latest, artifacts, or attendance, find a Meet link on today's calendar." })),
	event: Type.Optional(Type.String({ description: "For latest, artifacts, or attendance, find a matching Calendar event." })),
	calendarId: Type.Optional(Type.String({ description: "Calendar id for today/event lookup" })),
	conferenceRecord: Type.Optional(Type.String({ description: "Meet conferenceRecords/{id} resource name or id" })),
	pageSize: optionalPositiveIntegerSchema({ description: "Meet API page size for list actions" }),
	includeTranscriptEntries: Type.Optional(Type.Boolean({ description: "For artifacts, include structured transcript entries" })),
	includeDocumentBodies: Type.Optional(Type.Boolean({ description: "For artifacts/export, export linked transcript and smart-note Google Docs text through Drive." })),
	outputDir: Type.Optional(Type.String({ description: "For export, output directory" })),
	zip: Type.Optional(Type.Boolean({ description: "For export, also write a .zip archive" })),
	dryRun: Type.Optional(Type.Boolean({ description: "For export, return the manifest without writing files." })),
	includeAllConferenceRecords: Type.Optional(Type.Boolean({ description: "For artifacts, attendance, or export with meeting input, fetch all conference records instead of only the latest." })),
	mergeDuplicateParticipants: Type.Optional(Type.Boolean({ description: "For attendance, merge duplicate participant resources." })),
	lateAfterMinutes: optionalPositiveIntegerSchema({ description: "For attendance, mark participants late after this many minutes." }),
	earlyBeforeMinutes: optionalPositiveIntegerSchema({ description: "For attendance, mark early leavers before this many minutes." }),
	accessToken: Type.Optional(Type.String({ description: "Access token override" })),
	refreshToken: Type.Optional(Type.String({ description: "Refresh token override" })),
	clientId: Type.Optional(Type.String({ description: "OAuth client id override" })),
	clientSecret: Type.Optional(Type.String({ description: "OAuth client secret override" })),
	expiresAt: Type.Optional(Type.Number({ description: "Cached access token expiry ms" }))
});
// extensions/google-meet/index.ts
function requireSessionId(params) {
	const sessionId = normalizeOptionalString(params?.sessionId);
	if (!sessionId) throw new InvalidGoogleMeetRequest("sessionId required");
	return sessionId;
}
var google_meet_default = definePluginEntry({
	id: "google-meet",
	name: "Google Meet",
	description: "Join Google Meet calls through Chrome or Twilio transports",
	configSchema: googleMeetConfigSchema,
	register(api) {
		const config = googleMeetConfigSchema.parse(api.pluginConfig);
		const baseEnsureRuntime = registerMeetingPluginRuntime(api, config, {
			id: "google-meet",
			name: "Google Meet",
			disabledMessage: "Google Meet plugin disabled in plugin config",
			createRuntime: createGoogleMeetRuntime,
			transcriptSource: {
				id: "google-meet",
				aliases: ["googlemeet", "meet"],
				name: "Google Meet"
			}
		});
		let initializedRuntime;
		const ensureRuntime = async () => {
			initializedRuntime = baseEnsureRuntime();
			return await initializedRuntime;
		};
		const registerGatewayMethod = (method, handler) => {
			api.registerGatewayMethod(method, async (options) => {
				try {
					options.respond(true, await handler(options));
				} catch (err) {
					sendGoogleMeetGatewayError(options.respond, err, err instanceof InvalidGoogleMeetRequest ? "INVALID_REQUEST" : "UNAVAILABLE");
				}
			});
		};
		const resolveTrustedJoinParams = ({ params, client }) => {
			const raw = keepTrustedToolAgentId(asNonArrayRecord(params), client);
			return {
				raw,
				url: resolveMeetingInput(config, raw.url)
			};
		};
		const queryActions = {
			latest: async (raw) => {
				const helpers = await loadGoogleMeetPluginHelpers();
				const token = await helpers.resolveGoogleMeetTokenFromParams(config, raw, api.runtime);
				const resolved = await helpers.resolveMeetingFromParams({
					config,
					raw,
					accessToken: token.accessToken
				});
				return {
					...await helpers.fetchLatestGoogleMeetConferenceRecord({
						accessToken: token.accessToken,
						meeting: resolved.meeting
					}),
					...resolved.calendarEvent ? { calendarEvent: resolved.calendarEvent } : {}
				};
			},
			calendar_events: async (raw) => {
				const helpers = await loadGoogleMeetPluginHelpers();
				const token = await helpers.resolveGoogleMeetTokenFromParams(config, raw, api.runtime);
				const window = raw.today === true ? helpers.buildGoogleMeetCalendarDayWindow() : {};
				return helpers.listGoogleMeetCalendarEvents({
					accessToken: token.accessToken,
					calendarId: normalizeOptionalString(raw.calendarId),
					eventQuery: normalizeOptionalString(raw.event),
					...window
				});
			},
			artifacts: async (raw) => {
				const helpers = await loadGoogleMeetPluginHelpers();
				return helpers.fetchResolvedGoogleMeetArtifacts(await helpers.resolveArtifactQueryFromParams(config, raw, api.runtime));
			},
			attendance: async (raw) => {
				const helpers = await loadGoogleMeetPluginHelpers();
				return helpers.fetchResolvedGoogleMeetAttendance(await helpers.resolveArtifactQueryFromParams(config, raw, api.runtime));
			}
		};
		registerGatewayMethod("googlemeet.join", async (options) => {
			const { raw, url } = resolveTrustedJoinParams(options);
			const joinOptions = readGoogleMeetJoinOptions(raw);
			return (await ensureRuntime()).join({
				url,
				...joinOptions
			});
		});
		registerGatewayMethod("googlemeet.create", async ({ params, client }) => {
			const raw = keepTrustedToolAgentId(asNonArrayRecord(params), client);
			const create = await loadGoogleMeetCreateModule();
			return shouldJoinCreatedMeet(raw) ? create.createAndJoinMeetFromParams({
				config,
				runtime: api.runtime,
				raw,
				ensureRuntime
			}) : create.createMeetFromParams({
				config,
				runtime: api.runtime,
				raw
			});
		});
		registerGatewayMethod("googlemeet.status", async ({ params }) => {
			return (await ensureRuntime()).status(normalizeOptionalString(params?.sessionId));
		});
		registerGatewayMethod("googlemeet.transcript", async ({ params }) => {
			const sessionId = requireSessionId(params);
			const sinceIndex = params?.sinceIndex;
			if (sinceIndex !== void 0 && (typeof sinceIndex !== "number" || !Number.isSafeInteger(sinceIndex) || sinceIndex < 0)) throw new InvalidGoogleMeetRequest("sinceIndex must be a non-negative safe integer");
			return (await ensureRuntime()).transcript(sessionId, sinceIndex === void 0 ? {} : { sinceIndex });
		});
		registerGatewayMethod("googlemeet.participationContext", async ({ params }) => {
			const sessionId = requireSessionId(params);
			return (await ensureRuntime()).participationContext(sessionId);
		});
		registerGatewayMethod("googlemeet.participate", async ({ params }) => {
			let parsed;
			try {
				parsed = readGoogleMeetParticipationParams(asNonArrayRecord(params));
			} catch (err) {
				throw new InvalidGoogleMeetRequest(formatGoogleMeetGatewayError(err).error);
			}
			return (await ensureRuntime()).participate(parsed.sessionId, parsed.request);
		});
		registerGatewayMethod("googlemeet.recoverCurrentTab", async ({ params }) => {
			return (await ensureRuntime()).recoverCurrentTab({
				url: normalizeOptionalString(params?.url),
				transport: normalizeTransport(params?.transport)
			});
		});
		registerGatewayMethod("googlemeet.setup", async ({ params }) => {
			return (await ensureRuntime()).setupStatus({
				transport: normalizeTransport(params?.transport),
				mode: normalizeMode(params?.mode),
				dialInNumber: normalizeOptionalString(params?.dialInNumber)
			});
		});
		for (const [method, action] of [
			["googlemeet.latest", "latest"],
			["googlemeet.calendarEvents", "calendar_events"],
			["googlemeet.artifacts", "artifacts"],
			["googlemeet.attendance", "attendance"]
		]) registerGatewayMethod(method, ({ params }) => queryActions[action](asNonArrayRecord(params)));
		registerGatewayMethod("googlemeet.export", async ({ params }) => {
			return (await loadGoogleMeetPluginHelpers()).exportGoogleMeetBundleFromParams(config, asNonArrayRecord(params), api.runtime);
		});
		registerGatewayMethod("googlemeet.leave", async ({ params }) => {
			const sessionId = requireSessionId(params);
			return (await ensureRuntime()).leave(sessionId);
		});
		registerGatewayMethod("googlemeet.endActiveConference", async ({ params }) => {
			const raw = asNonArrayRecord(params);
			const helpers = await loadGoogleMeetPluginHelpers();
			const token = await helpers.resolveGoogleMeetTokenFromParams(config, raw, api.runtime);
			return helpers.endGoogleMeetActiveConference({
				accessToken: token.accessToken,
				meeting: resolveMeetingInput(config, raw.meeting)
			});
		});
		registerGatewayMethod("googlemeet.speak", async ({ params }) => {
			const sessionId = requireSessionId(params);
			return (await ensureRuntime()).speak(sessionId, normalizeOptionalString(params?.message));
		});
		registerGatewayMethod("googlemeet.testSpeech", async (options) => {
			const runtime = await ensureRuntime();
			const { raw, url } = resolveTrustedJoinParams(options);
			return runtime.testSpeech({
				url,
				...readGoogleMeetJoinOptions(raw, {
					transport: normalizeTransport(raw.transport),
					mode: normalizeMode(raw.mode)
				})
			});
		});
		registerGatewayMethod("googlemeet.testListen", async ({ params, client }) => {
			const trustedParams = keepTrustedToolAgentId(asNonArrayRecord(params), client);
			const runtime = await ensureRuntime();
			const { readPositiveIntegerParam } = await import("openclaw/plugin-sdk/param-readers");
			return runtime.testListen({
				url: resolveMeetingInput(config, trustedParams.url),
				transport: normalizeTransport(trustedParams.transport),
				mode: normalizeMode(trustedParams.mode),
				agentId: normalizeOptionalString(trustedParams.agentId),
				timeoutMs: readPositiveIntegerParam(trustedParams, "timeoutMs")
			});
		});
		api.registerTool((toolContext) => ({
			name: "google_meet",
			label: "Google Meet",
			description: "Join and track Google Meet sessions through Chrome or Twilio. Call setup_status before join/create/test_listen/test_speech; if it reports a Chrome node offline, local audio missing, or missing Twilio dial plan, surface that blocker instead of retrying or switching transports. Twilio cannot dial a Meet URL directly: provide dialInNumber plus optional pin/dtmfSequence, or configure twilio.defaultDialInNumber. Offline nodes are diagnostics only, not usable candidates. Local Chrome talk-back needs macOS with BlackHole 2ch or Linux with PipeWire-Pulse; otherwise use mode=transcribe, transport=twilio, or a supported chrome-node. If a Meet tab is already open after a timeout, call recover_current_tab before retrying join to report login, permission, or admission blockers without opening another tab. For meeting participation, call participation_context for current source identities and supported capabilities, then participate with a unique requestId and participationAction. An empty capability list means native participation is unavailable. Reuse a requestId only for an identical retry; use correctionOf only when a rejected result permits one correction.",
			parameters: GoogleMeetToolSchema,
			async execute(_toolCallId, params) {
				const raw = asNonArrayRecord(params);
				const requesterSessionKey = normalizeOptionalString(toolContext.sessionKey);
				try {
					const { normalizeAgentId, parseAgentSessionKey } = await import("openclaw/plugin-sdk/routing");
					const contextAgentId = toolContext.agentId ?? parseAgentSessionKey(requesterSessionKey)?.agentId;
					const agentId = contextAgentId ? normalizeAgentId(contextAgentId) : void 0;
					const needsTrustedAgentRouting = Boolean(agentId && agentId !== "main");
					const useTrustedRuntime = needsTrustedAgentRouting ? await api.runtime.gateway.isAvailable() : false;
					if (needsTrustedAgentRouting && !useTrustedRuntime) throw new Error("Per-agent Google Meet routing requires a Gateway-hosted agent run.");
					const rawWithRequester = {
						...raw,
						...requesterSessionKey ? { requesterSessionKey } : {},
						...useTrustedRuntime ? { agentId } : {}
					};
					assertGoogleMeetAgentToolActionSupported({
						config,
						raw
					});
					let routeRequester = false;
					switch (raw.action) {
						case "join":
						case "create":
						case "test_speech":
						case "test_listen":
							routeRequester = true;
							break;
						case "status":
						case "transcript":
						case "recover_current_tab":
						case "setup_status":
						case "end_active_conference": break;
						case "resolve_space": {
							const { token: _token, ...result } = await (await loadGoogleMeetPluginHelpers()).resolveSpaceFromParams(config, raw, api.runtime);
							return jsonResult(result);
						}
						case "preflight": {
							const helpers = await loadGoogleMeetPluginHelpers();
							const { meeting, token, space } = await helpers.resolveSpaceFromParams(config, raw, api.runtime);
							return jsonResult(helpers.buildGoogleMeetPreflightReport({
								input: meeting,
								space,
								previewAcknowledged: config.preview.enrollmentAcknowledged,
								tokenSource: token.refreshed ? "refresh-token" : "cached-access-token"
							}));
						}
						case "latest":
						case "calendar_events":
						case "artifacts":
						case "attendance": return jsonResult(await queryActions[raw.action](raw));
						case "export": {
							const helpers = await loadGoogleMeetPluginHelpers();
							const { fsPolicy } = toolContext;
							const rootDir = fsPolicy?.workspaceOnly ? fsPolicy.root ?? toolContext.workspaceDir : void 0;
							if (fsPolicy?.workspaceOnly && !rootDir) throw new Error("Google Meet export has no session workspace to write in.");
							return jsonResult(await helpers.exportGoogleMeetBundleFromParams(config, raw, api.runtime, rootDir));
						}
						case "participate":
							readGoogleMeetParticipationParams(raw);
							break;
						case "participation_context":
						case "leave":
						case "speak":
							if (!normalizeOptionalString(raw.sessionId)) throw new Error("sessionId required");
							break;
						default: throw new Error("unknown google_meet action");
					}
					return jsonResult(await callGoogleMeetGatewayFromTool({
						config,
						action: raw.action,
						raw: routeRequester ? rawWithRequester : raw,
						runtime: routeRequester && useTrustedRuntime ? api.runtime : void 0
					}));
				} catch (err) {
					return jsonResult(formatGoogleMeetGatewayError(err));
				}
			}
		}), { name: "google_meet" });
		let nodeHost;
		api.registerNodeHostCommand({
			command: GOOGLE_MEET_NODE_COMMAND,
			cap: "google-meet",
			dangerous: true,
			hasActiveWork: () => nodeHost?.handleGoogleMeetNodeHostCommand.hasActiveWork() ?? false,
			handle: async (paramsJSON) => {
				nodeHost ??= await loadGoogleMeetNodeHostModule();
				return await nodeHost.handleGoogleMeetNodeHostCommand(paramsJSON);
			}
		});
		api.registerNodeInvokePolicy(createLazyGoogleMeetNodeInvokePolicy(config));
		api.registerService({
			id: "google-meet",
			start: () => {},
			stop: async () => {
				const pendingRuntime = initializedRuntime;
				if (!pendingRuntime) return;
				let runtime;
				try {
					runtime = await pendingRuntime;
				} catch {
					return;
				}
				for (const session of runtime.list()) {
					if (session.state !== "active") continue;
					try {
						await runtime.leave(session.id);
					} catch (err) {
						api.logger.warn(`[google-meet] gateway shutdown failed to leave session ${session.id}: ${formatErrorMessage(err)}`);
					}
				}
			}
		});
		api.registerCli(async ({ program }) => {
			const { registerGoogleMeetCli } = await loadGoogleMeetCliModule();
			registerGoogleMeetCli({
				program,
				config,
				ensureRuntime,
				oauthRuntime: api.runtime
			});
		}, {
			commands: ["googlemeet"],
			descriptors: [GOOGLE_MEET_CLI_DESCRIPTOR]
		});
	}
});
export { google_meet_default as default };
