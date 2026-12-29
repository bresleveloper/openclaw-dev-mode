import { DS as SessionTranscriptVisibleMessageDeltaResult, ES as SessionTranscriptVisibleMessageDeltaParams, OS as readSessionTranscriptReplayGroups, TS as SessionTranscriptReplayGroupsParams, VE as SessionTranscriptReplayGroup, kS as readSessionTranscriptVisibleMessageDelta, wS as SessionTranscriptMessageEntry } from "../config-contracts-BcohV1Cu.js";
export declare class SessionTranscriptReadFenceError extends Error {
  constructor(message: string);
}
export { type SessionTranscriptMessageEntry, type SessionTranscriptReplayGroup, type SessionTranscriptReplayGroupsParams, type SessionTranscriptVisibleMessageDeltaParams, type SessionTranscriptVisibleMessageDeltaResult, readSessionTranscriptReplayGroups, readSessionTranscriptVisibleMessageDelta };