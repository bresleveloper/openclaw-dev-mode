import { c as AssistantMessageEventStreamContract, mt as ThinkingContent, o as AssistantMessage, s as AssistantMessageEvent } from "./types-DBx6YwEE.mjs";
declare function readAssistantThinkingAppend(block: ThinkingContent, previous: string): string | undefined;
declare function getEventStreamCompletion(stream: object): Promise<unknown> | undefined;
declare class EventStream<T, R = T> implements AsyncIterable<T> {
  protected queue: (T | undefined)[];
  private queueHead;
  private waiting;
  protected done: boolean;
  private resultSettled;
  private finalResultPromise;
  private resolveFinalResult;
  private rejectFinalResult;
  private isComplete;
  private extractResult;
  constructor(isComplete: (event: T) => boolean, extractResult: (event: T) => R);
  push(event: T): void;
  end(result?: R): void;
  [Symbol.asyncIterator](): AsyncIterator<T>;
  result(): Promise<R>;
}
declare class AssistantMessageEventStream extends EventStream<AssistantMessageEvent, AssistantMessage> implements AssistantMessageEventStreamContract {
  private activeThinkingBlocks?;
  push(event: AssistantMessageEvent): void;
  end(result?: AssistantMessage): void;
  private clearThinkingAppends;
  constructor();
}
declare function createAssistantMessageEventStream(): AssistantMessageEventStream;
export { readAssistantThinkingAppend as a, getEventStreamCompletion as i, EventStream as n, createAssistantMessageEventStream as r, AssistantMessageEventStream as t };