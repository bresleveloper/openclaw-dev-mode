import { n as MediaFact } from "./media-facts-B8KOBQCQ.js";
type HistoryStructuredContextEntry = {
  label: string;
  source?: string;
  type?: string;
  payload: unknown;
};
type HistoryEntry = {
  sender: string;
  body: string;
  timestamp?: number;
  messageId?: string;
  media?: HistoryMediaEntry[];
  structuredContext?: HistoryStructuredContextEntry[];
};
type HistoryEntryRecording<T extends HistoryEntry = HistoryEntry> = {
  readonly entry: T;
};
type HistoryMediaEntry = Pick<MediaFact, "contentType" | "durationMs" | "height" | "kind" | "messageId" | "path" | "url" | "width">;
export { HistoryStructuredContextEntry as i, HistoryEntryRecording as n, HistoryMediaEntry as r, HistoryEntry as t };