import { l as transformMessages } from "./host-rNTtYA72.mjs";
import { s as createEmptyTransportUsage } from "./transport-stream-shared-DQu35HIO.mjs";
import { transportMedia } from "./provider-types.mjs";
// packages/ai/src/provider-transcript-transform.ts
const AUDIO_OMISSION = "(audio omitted: provider does not support audio input)";
const omissions = {
	image: "(image omitted: model does not support images)",
	video: "(video omitted: provider does not support video input)",
	audio: AUDIO_OMISSION
};
function transformProviderMessages(messages, model, normalizeToolCallId, toolResultOrder, toolArgumentReplay, immutable) {
	const target = {
		...model,
		input: model.input.filter((type) => type === "text" || type === "image")
	};
	return transformMessages(projectProviderMessages(messages, model), target, normalizeToolCallId, toolResultOrder, toolArgumentReplay, immutable);
}
function supportsResponsesAudioInput(api, input) {
	return transportMedia(api)?.audio === "responses" && input?.includes("audio") === true;
}
function invalidAudioReason(block) {
	return block.data.trim() && (block.mimeType === "audio/wav" || block.mimeType === "audio/mpeg" || block.mimeType === "audio/mp3") ? void 0 : "(audio omitted: expected WAV or MP3 audio)";
}
function projectProviderMessages(messages, model) {
	const media = transportMedia(model.api);
	const supportsAudio = media?.audio !== void 0 && model.input.includes("audio");
	const supportsImages = model.input.includes("image");
	const supportsVideo = media?.video !== void 0 && model.input.includes("video");
	return messages.map((message) => {
		if (message.role !== "user" || !Array.isArray(message.content)) return message;
		const content = message.content;
		const result = [];
		for (const block of content) {
			if (supportsAudio && block.type === "audio") {
				const reason = invalidAudioReason(block);
				result.push(reason ? {
					type: "text",
					text: reason
				} : block);
				continue;
			}
			if (block.type === "text" || block.type === "image" && supportsImages || block.type === "video" && supportsVideo) {
				result.push(block);
				continue;
			}
			const text = omissions[block.type];
			const previous = result.at(-1);
			if (block.data.trim() && !(previous?.type === "text" && previous.text === text)) result.push({
				type: "text",
				text
			});
		}
		return Object.isFrozen(message) && Object.isFrozen(content) && result.length === content.length && result.every((block, index) => block === content[index]) ? message : Object.assign({}, message, { content: result });
	});
}
// packages/ai/src/transports/assistant-output.ts
function createAssistantOutput(model, api = model.api) {
	return {
		role: "assistant",
		content: [],
		api,
		provider: model.provider,
		model: model.id,
		usage: createEmptyTransportUsage(),
		stopReason: "stop",
		timestamp: Date.now()
	};
}
export { supportsResponsesAudioInput as a, projectProviderMessages as i, AUDIO_OMISSION as n, transformProviderMessages as o, invalidAudioReason as r, createAssistantOutput as t };
