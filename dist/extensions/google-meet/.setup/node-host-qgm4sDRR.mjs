import { n as DEFAULT_GOOGLE_MEET_AUDIO_OUTPUT_COMMAND, t as DEFAULT_GOOGLE_MEET_AUDIO_INPUT_COMMAND } from "./config-CMTw0Anh.mjs";
import { t as GOOGLE_MEET_PLATFORM_ADAPTER } from "./google-meet-platform-adapter-Brum7-Ey.mjs";
import { n as GOOGLE_MEET_NODE_COMMAND } from "./google-meet-platform-constants-C83Cdmpd.mjs";
import { MeetingPlatformAdapter } from "openclaw/plugin-sdk/meeting-runtime";
// extensions/google-meet/src/node-host.ts
function normalizeMeetKey(value) {
	if (!value) return;
	const url = URL.parse(value);
	if (url?.hostname.toLowerCase() !== "meet.google.com") return value;
	return /^\/(?:meet\/)?([a-z]{3}-[a-z]{4}-[a-z]{3})(?:$|[/?#])/i.exec(url.pathname)?.[1]?.toLowerCase() ?? value;
}
const handleGoogleMeetNodeHostCommand = MeetingPlatformAdapter.createNodeHostHandler({
	commandName: GOOGLE_MEET_NODE_COMMAND,
	displayName: "Google Meet",
	browserLabel: "Meet",
	bridgeIdPrefix: "meet_node_",
	defaultAudioInputCommand: DEFAULT_GOOGLE_MEET_AUDIO_INPUT_COMMAND,
	defaultAudioOutputCommand: DEFAULT_GOOGLE_MEET_AUDIO_OUTPUT_COMMAND,
	defaultAudio: {
		backend: "auto",
		bufferBytes: 4096,
		format: "pcm16-24khz"
	},
	meetingLabel: "Google Meet",
	sharePrerequisiteDeadline: true,
	talkBackModes: /* @__PURE__ */ new Set([
		"agent",
		"bidi",
		"realtime"
	]),
	agentMode: "agent",
	normalizeUrl: (url) => GOOGLE_MEET_PLATFORM_ADAPTER.urls.validateAndNormalize(url),
	normalizeMeetingKey: normalizeMeetKey,
	browser: {
		application: "Google Chrome",
		buildProfileArgs: (profile) => ["--args", `--profile-directory=${profile}`],
		openedStatus: "chrome-opened",
		openedNotes: ["Browser page control is handled by OpenClaw browser automation when using chrome-node."]
	}
});
export { handleGoogleMeetNodeHostCommand };
