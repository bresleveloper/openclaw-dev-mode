type ReasoningTagTextDelta = {
  kind: "text";
  text: string;
} | {
  kind: "thinking";
  text: string;
};
interface ReasoningTagTextPartitioner {
  markStrict(): void;
  push(chunk: string): ReasoningTagTextDelta[];
  pushVisible(chunk: string): ReasoningTagTextDelta[];
  flush(options?: {
    recoverUnclosed?: boolean;
  }): ReasoningTagTextDelta[];
  hasPending(): boolean;
  hasPendingSyntax(): boolean;
  isInsideReasoning(): boolean;
}
export declare function createReasoningTagTextPartitioner(): ReasoningTagTextPartitioner;
export {};