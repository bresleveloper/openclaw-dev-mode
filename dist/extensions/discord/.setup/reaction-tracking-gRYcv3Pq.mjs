import { AsyncLocalStorage } from "node:async_hooks";
import { resolveGlobalSingleton } from "openclaw/plugin-sdk/global-singleton";
// extensions/discord/src/internal/reaction-tracking.ts
const tracking = resolveGlobalSingleton(Symbol.for("openclaw.discord.reactionTracking"), () => new AsyncLocalStorage());
async function withDiscordReactionTracking(bind, run) {
	const scope = { bind };
	try {
		return await tracking.run(scope, run);
	} finally {
		delete scope.bind;
	}
}
function trackAddedDiscordReaction(reaction) {
	tracking.getStore()?.bind?.(reaction);
}
export { withDiscordReactionTracking as n, trackAddedDiscordReaction as t };
