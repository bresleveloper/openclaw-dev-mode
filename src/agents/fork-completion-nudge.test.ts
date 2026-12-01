import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { Context, Model } from "../llm/types.js";
import { createReplyOperation, type ReplyOperation } from "../sessions/session-controller.js";
import { prepareCatalogExecutor } from "./embedded-agent-runner/run/attempt-stream-prepare.test-support.js";
import { buildEmbeddedRunPayloads } from "./embedded-agent-runner/run/payloads.js";
import { clearTestEmbeddedRun as clearActiveEmbeddedRun } from "./embedded-agent-runner/runs.test-support.js";
import {
  createAssistant,
  createAssistantResultStream,
  createTestSession,
  registerAgentSessionLoopTestLifecycle,
  streamMocks,
} from "./sessions/agent-session-loop-correctness.test-support.js";
import { createStubTool } from "./test-helpers/agent-tool-stubs.js";

// FIX-14 through upstream's own harness (attempt-plan-completion.test.ts upstream): a user turn
// that used tools stops with its answer, and the completion check decides whether the gateway
// sends the hidden "Continue unfinished work…" follow-up and delivers the reply to it instead.

registerAgentSessionLoopTestLifecycle();
const streams: ReturnType<typeof prepareCatalogExecutor>[] = [];
let replyOperation: ReplyOperation;
beforeEach(() => {
  replyOperation = createReplyOperation({
    sessionId: "session-output-schema",
    sessionKey: "agent:main:main",
    resetTriggered: false,
  });
});
afterEach(() => {
  for (const stream of streams.splice(0)) {
    stream.subscription.unsubscribe();
    clearActiveEmbeddedRun("session-output-schema", stream.queueHandle, "agent:main:main");
  }
  replyOperation.complete();
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

type Turn = (model: Model, context: Context) => ReturnType<typeof createAssistantResultStream>;
function mockTurns(...turns: Array<string | ReturnType<typeof toolCall>[] | Turn>) {
  let requests = 0;
  streamMocks.streamSimple.mockImplementation((model, context) => {
    const turn = turns[Math.min(requests++, turns.length - 1)]!;
    return typeof turn === "function"
      ? turn(model, context)
      : createAssistantResultStream(
          createAssistant(model, turn, typeof turn === "string" ? "stop" : "toolUse"),
        );
  });
  return () => requests;
}
function toolCall(id: string, name: string) {
  return { type: "toolCall" as const, id, name, arguments: {} };
}

async function runToolTurn(unfinishedPlan: boolean) {
  const repair = vi.fn(async () => ({
    content: [{ type: "text" as const, text: "ok" }],
    details: {},
  }));
  const { session } = await createTestSession({
    customTools: [{ ...createStubTool("repair"), execute: repair }],
  });
  const prepared = prepareCatalogExecutor({
    replyOperation,
    activeSession: session,
    attempt: {
      completionCheck: { unfinishedPlan, checked: false },
      inputProvenance: { kind: "external_user" },
    },
  });
  streams.push(prepared);
  const requests = mockTurns(
    [toolCall("first", "repair")],
    "PID 54285 was the leftover; I killed it.",
    "No unfinished work. The user sent the generic continuation prompt again.",
  );
  await session.prompt("What were those PIDs?");
  await prepared.subscription.waitForPendingEvents();
  const assistant = prepared.subscription.getCurrentAttemptAssistant();
  const payloads = buildEmbeddedRunPayloads({
    assistantTexts: prepared.subscription.assistantTexts,
    answerSegments: prepared.subscription.answerSegments,
    lastAssistant: assistant,
    currentAssistant: assistant ?? null,
    sessionKey: "agent:main:main",
  });
  return { requests: requests(), replies: payloads.map((payload) => payload.text) };
}

it("dev-mode delivers a tool turn's answer without the hidden continuation prompt", async () => {
  vi.stubEnv("OPENCLAW_DEV_MODE", "1");
  expect(await runToolTurn(false)).toEqual({
    requests: 2,
    replies: ["PID 54285 was the leftover; I killed it."],
  });
});

it("upstream replaces that answer with the reply to its continuation prompt", async () => {
  vi.stubEnv("OPENCLAW_DEV_MODE", "");
  expect(await runToolTurn(false)).toEqual({
    requests: 3,
    replies: ["No unfinished work. The user sent the generic continuation prompt again."],
  });
});

it("dev-mode still continues a saved plan with unfinished steps", async () => {
  vi.stubEnv("OPENCLAW_DEV_MODE", "1");
  expect((await runToolTurn(true)).requests).toBe(3);
});
