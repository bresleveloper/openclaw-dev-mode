// packages/ai/src/transports/anthropic-prewarm.ts
const PREWARM_REFUSAL = "Cache prewarm is not available with";
/** A prewarm the request's own settings rule out, refused before anything is sent. */
function promptCachePrewarmRefusal(reason) {
	return /* @__PURE__ */ new Error(`${PREWARM_REFUSAL} ${reason}.`);
}
/**
* Whether a failed prewarm was refused before sending. It reaches the caller as the message of a
* failed run, so the message carries the mark: no provider was contacted, nothing to back off.
*/
function isPromptCachePrewarmRefusal(error) {
	return (error instanceof Error ? error.message : typeof error === "string" ? error : "").includes(PREWARM_REFUSAL);
}
function assertAnthropicPrewarmable(body) {
	const toolChoice = body.tool_choice?.type;
	if (body.thinking?.type === "enabled") throw promptCachePrewarmRefusal("budget thinking");
	if (toolChoice === "any" || toolChoice === "tool") throw promptCachePrewarmRefusal("a forced tool choice");
	if (body.output_config?.format) throw promptCachePrewarmRefusal("structured output");
}
function anthropicMessageEvents(message) {
	return [
		{
			type: "message_start",
			message: {
				...message,
				content: []
			}
		},
		{
			type: "message_delta",
			delta: { stop_reason: message.stop_reason },
			usage: message.usage
		},
		{ type: "message_stop" }
	];
}
export { promptCachePrewarmRefusal as i, assertAnthropicPrewarmable as n, isPromptCachePrewarmRefusal as r, anthropicMessageEvents as t };
