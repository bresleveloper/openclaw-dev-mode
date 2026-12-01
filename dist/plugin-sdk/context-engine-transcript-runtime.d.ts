import { Aw as readSessionTranscriptVisibleMessageDelta, Dw as SessionTranscriptVisibleMessageDeltaParams, Ew as SessionTranscriptReplayGroupsParams, Ow as SessionTranscriptVisibleMessageDeltaResult, Tw as SessionTranscriptMessageEntry, ZT as SessionTranscriptReplayGroup, kw as readSessionTranscriptReplayGroups } from "../config-contracts-BcsHtjyP.js";
/**
 * Thrown when a transcript read crosses the current-turn admission fence, such as a
 * stored cursor that already passed the admitted user message during bootstrap or assembly.
 */
export declare class SessionTranscriptReadFenceError extends Error {
  constructor(message: string);
}
export { type SessionTranscriptMessageEntry, type SessionTranscriptReplayGroup, type SessionTranscriptReplayGroupsParams, type SessionTranscriptVisibleMessageDeltaParams, type SessionTranscriptVisibleMessageDeltaResult, readSessionTranscriptReplayGroups, readSessionTranscriptVisibleMessageDelta };