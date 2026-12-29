import { createRequire } from "node:module";
// extensions/discord/src/voice/sdk-runtime.ts
let cachedDiscordVoiceSdk = null;
function loadDiscordVoiceSdk() {
	return cachedDiscordVoiceSdk ||= createRequire(import.meta.url)("@discordjs/voice");
}
// extensions/discord/src/voice/realtime-player.runtime.ts
const DISCORD_REALTIME_PLAYBACK_IDLE_MS = 2e3;
var DiscordRealtimePlayer = class {
	hold(hold) {
		this.holds = Math.max(0, this.holds + (hold ? 1 : -1));
		this.drain();
	}
	constructor(player) {
		this.player = player;
		this.queue = [];
		this.changing = false;
		this.closed = false;
		this.holds = 0;
		this.onIdle = () => {
			const request = this.current;
			this.current = void 0;
			if (request) this.transition(() => request.onIdle());
		};
		const stop = player.stop.bind(player);
		player.stop = (force) => {
			const request = this.current;
			if (request && !force && !request.onRetiring()) return false;
			return stop(force);
		};
		player.on(loadDiscordVoiceSdk().AudioPlayerStatus.Idle, this.onIdle);
	}
	enqueue(request) {
		if (this.closed || this.current === request) return;
		if (!this.queue.includes(request)) this.queue.push(request);
		this.drain();
	}
	isRetiring(request) {
		if (this.current !== request) return false;
		const state = this.player.state;
		return state.status !== loadDiscordVoiceSdk().AudioPlayerStatus.Idle && state.resource.silenceRemaining >= 0;
	}
	cancel(request) {
		this.queue = this.queue.filter((queued) => queued !== request);
		if (this.current !== request) {
			this.drain();
			return;
		}
		this.current = void 0;
		this.transition(() => this.player.stop(true));
	}
	close() {
		if (this.closed) return;
		this.closed = true;
		this.queue = [];
		this.current = void 0;
		this.player.off(loadDiscordVoiceSdk().AudioPlayerStatus.Idle, this.onIdle);
		this.player.stop(true);
	}
	transition(action) {
		const wasChanging = this.changing;
		this.changing = true;
		try {
			action();
		} finally {
			this.changing = wasChanging;
			this.drain();
		}
	}
	drain() {
		if (this.closed || this.changing || this.current || this.holds > 0) return;
		const next = this.queue[0];
		if (!next?.isReady()) return;
		this.queue.shift();
		this.current = next;
		this.transition(() => {
			try {
				this.player.play(next.createResource());
				next.onStart();
			} catch (error) {
				this.current = void 0;
				this.player.stop(true);
				next.onError(error);
			}
		});
	}
};
// extensions/discord/src/voice/output-activity.ts
function resolveDiscordOutputAudioDelta(previous, sourceAudioBytes) {
	const sinkAudioBytes = Math.floor((previous.sourceAudioBytes + sourceAudioBytes) / 2) * 8 - previous.sinkAudioBytes;
	return {
		audioMs: sinkAudioBytes / 192,
		sourceAudioBytes,
		sinkAudioBytes
	};
}
function hasDiscordOutputIdleSilence(activity, lastAudiblePcmEndBytes) {
	return activity.sinkAudioBytes - lastAudiblePcmEndBytes >= DISCORD_REALTIME_PLAYBACK_IDLE_MS * 192;
}
export { loadDiscordVoiceSdk as a, DiscordRealtimePlayer as i, resolveDiscordOutputAudioDelta as n, DISCORD_REALTIME_PLAYBACK_IDLE_MS as r, hasDiscordOutputIdleSilence as t };
