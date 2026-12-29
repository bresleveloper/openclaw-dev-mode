import { BedrockRuntimeServiceException } from "@aws-sdk/client-bedrock-runtime";
// extensions/amazon-bedrock/bedrock-error.ts
const BEDROCK_ERROR_PREFIXES = {
	InternalServerException: "Internal server error",
	ModelStreamErrorException: "Model stream error",
	ValidationException: "Validation error",
	ThrottlingException: "Throttling error",
	ServiceUnavailableException: "Service unavailable"
};
function formatBedrockError(error) {
	const message = error instanceof Error ? error.message : JSON.stringify(error);
	if (error instanceof BedrockRuntimeServiceException) return `${BEDROCK_ERROR_PREFIXES[error.name] ?? error.name}: ${message}`;
	return message;
}
function readBedrockRejectedEarlierItem(errorMessage, sentMessages) {
	const index = Number(/\bmessages\.(\d+)\./u.exec(errorMessage)?.[1]);
	return Number.isInteger(index) && index < sentMessages - 1 ? `messages.${index}` : void 0;
}
export { formatBedrockError, readBedrockRejectedEarlierItem };
