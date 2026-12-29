import { runCopilotIsolatedCompletion } from "./isolated-completion-BLL4IdfS.mjs";
import { normalizeUsage } from "openclaw/plugin-sdk/agent-harness-runtime";
// extensions/copilot/src/side-question.ts
function buildSideQuestionMessage(messages, question, images) {
	const requestImages = [];
	const attach = (image) => {
		const displayName = `context-image-${requestImages.length + 1}`;
		requestImages.push({
			...image,
			displayName
		});
		return `[Attached image: ${displayName}]`;
	};
	return {
		prompt: [
			"Use this sanitized conversation history as background context only.",
			"<conversation_history>",
			...messages.map((message) => {
				const text = typeof message.content === "string" ? message.content : message.content.flatMap((part) => {
					if (part.type === "text") return part.text;
					if (part.type === "image") return attach(part);
					return [];
				}).join("\n");
				return `${message.role === "assistant" ? "Assistant" : "User"}:\n${text}`;
			}),
			"</conversation_history>",
			question,
			...images.map(attach)
		].join("\n\n"),
		images: requestImages
	};
}
async function runCopilotSideQuestion(params, getPool) {
	params.hostCapabilities.assertActive();
	if (!params.prepareIsolatedSideQuestion) throw new Error("[copilot] Update OpenClaw to use native Copilot side questions.");
	const prepared = await params.prepareIsolatedSideQuestion();
	params.hostCapabilities.assertActive();
	if (prepared.kind === "handled") return prepared.result;
	const assistant = (await runCopilotIsolatedCompletion(prepared.params, getPool, buildSideQuestionMessage(prepared.messages, prepared.params.prompt, prepared.images), prepared.prepareRequest)).assistant;
	if (assistant.stopReason !== "stop" && assistant.stopReason !== "length" || assistant.content.some((part) => part.type !== "text" && part.type !== "thinking")) throw new Error("[copilot] Side question did not return a tool-free answer.");
	const text = assistant.content.flatMap((part) => part.type === "text" ? part.text : []).join("").trim();
	if (!text) throw new Error("[copilot] Side question returned no visible answer.");
	return {
		text,
		usage: normalizeUsage(assistant.usage)
	};
}
export { runCopilotSideQuestion };
