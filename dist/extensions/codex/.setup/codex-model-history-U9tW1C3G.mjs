import { createTranscriptModelProjector, projectTranscriptForModel } from "openclaw/plugin-sdk/agent-harness-session-runtime";
// extensions/codex/src/app-server/codex-model-history.ts
const CODEX_TRANSCRIPT_MODEL = { stoppedPartials: "omit" };
/** Transcript rows Codex may show the model, classified by the shared transcript owner. */
function projectCodexModelHistory(messages, currentTurn) {
	return [...projectTranscriptForModel(messages, currentTurn, CODEX_TRANSCRIPT_MODEL)];
}
function createCodexModelHistoryProjector(emit) {
	return createTranscriptModelProjector(emit, CODEX_TRANSCRIPT_MODEL);
}
export { projectCodexModelHistory as n, createCodexModelHistoryProjector as t };
