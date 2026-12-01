import { afterEach, describe, expect, it, vi } from "vitest";
import type { OpenClawConfig } from "../config/types.openclaw.js";
import type { AssistantMessage } from "../llm/types.js";
import { prepareTerminalAssistantReply } from "./assistant-terminal-reply.js";
import { buildEmbeddedRunPayloads } from "./embedded-agent-runner/run/payloads.js";
import {
  createSubscribedSessionHarness,
  emitAssistantTextDelta,
  emitAssistantTextEnd,
} from "./embedded-agent-subscribe.e2e-harness.js";
import {
  promoteReasoningBeforeReplyPrefix,
  resolveReplyPrefixes,
  splitAtReplyPrefix,
} from "./fork-reply-prefix-boundary.js";

const PREFIX = "[openclaw] 🦞";
const config = { messages: { responsePrefix: PREFIX } } as unknown as OpenClawConfig;
const params = { config, agentId: "main", messageChannel: "whatsapp" };

function message(content: unknown[], provider = "ollama"): AssistantMessage {
  return {
    role: "assistant",
    content,
    provider,
    model: "kimi-k2.7-code:cloud",
    api: "anthropic-messages",
    stopReason: "stop",
  } as unknown as AssistantMessage;
}

describe("splitAtReplyPrefix (FIX-15)", () => {
  // Shapes from Ariel's chat, 2026-12-01 (seq 14500, the 13:01 screenshot, seq 14432).
  it.each([
    [
      "a sentence end",
      `The user asks about PIDs. Let's answer.${PREFIX} The only suspicious one was PID 54285.`,
      "The user asks about PIDs. Let's answer.",
      "The only suspicious one was PID 54285.",
    ],
    [
      "a line start, past a quoted draft",
      `No unfinished work. Keep it minimal: "${PREFIX} No unfinished work."\n${PREFIX} No unfinished work. Waiting on your next move.`,
      `No unfinished work. Keep it minimal: "${PREFIX} No unfinished work."`,
      "No unfinished work. Waiting on your next move.",
    ],
    [
      "a closing quote",
      `Keep it snide. Final text: "${PREFIX} Told you."${PREFIX} Told you. That's why.`,
      `Keep it snide. Final text: "${PREFIX} Told you."`,
      "Told you. That's why.",
    ],
    [
      "a reasoning that starts with the prefix",
      `${PREFIX} Checking the logs first. No tools.${PREFIX} All clear.`,
      "Checking the logs first. No tools.",
      "All clear.",
    ],
  ])("splits at the last copy after %s", (_name, text, reasoning, answer) => {
    expect(splitAtReplyPrefix(text, [PREFIX])).toEqual({ reasoning, answer });
  });

  it.each([
    ["no copy", "Done."],
    ["a copy only at the start", `${PREFIX} Done.`],
    ["a mid-sentence mention", `Replies start with ${PREFIX} on WhatsApp.`],
    ["a quoted mention", `Replies look like "${PREFIX} hi" on WhatsApp.`],
    ["a copy inside inline code", `Kimi writes \`${PREFIX}\` itself.`],
    ["nothing after the copy", `Let's answer.${PREFIX}`],
  ])("leaves %s alone", (_name, text) => {
    expect(splitAtReplyPrefix(text, [PREFIX])).toBeUndefined();
  });
});

describe("resolveReplyPrefixes (FIX-15)", () => {
  it("takes the prefix delivery adds", () => {
    expect(resolveReplyPrefixes(params, {})).toEqual([PREFIX]);
  });

  it("fills the template fields delivery fills", () => {
    const templated = { messages: { responsePrefix: "[{model}]" } } as unknown as OpenClawConfig;
    expect(
      resolveReplyPrefixes(
        { ...params, config: templated },
        { provider: "ollama", model: "kimi-k2.7-code:cloud" },
      ),
    ).toEqual(["[kimi-k2.7-code:cloud]"]);
  });

  it("adds the channel accounts' prefixes", () => {
    const accounts = {
      messages: { responsePrefix: PREFIX },
      channels: { whatsapp: { accounts: { work: { responsePrefix: "[work]" } } } },
    } as unknown as OpenClawConfig;
    expect(resolveReplyPrefixes({ ...params, config: accounts }, {})).toEqual([PREFIX, "[work]"]);
  });
});

describe("promoteReasoningBeforeReplyPrefix (FIX-15)", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("turns plain-text reasoning before kimi's prefix into a thinking block", () => {
    vi.stubEnv("OPENCLAW_DEV_MODE", "1");
    const msg = message([{ type: "text", text: `Plan the reply. No tools.${PREFIX} Done.` }]);
    promoteReasoningBeforeReplyPrefix(msg, params);
    expect(msg.content).toEqual([
      { type: "thinking", thinking: "Plan the reply. No tools." },
      { type: "text", text: "Done." },
    ]);
  });

  it("moves the answer out of a thinking-only message (unclosed <think>)", () => {
    vi.stubEnv("OPENCLAW_DEV_MODE", "1");
    const thinking = `<think>The user asks what it is. No tools.${PREFIX} **anchor** = exec supervisor.`;
    const msg = message([{ type: "thinking", thinking, thinkingSignature: "sig" }]);
    promoteReasoningBeforeReplyPrefix(msg, params);
    expect(msg.content).toEqual([
      {
        type: "thinking",
        thinking: "<think>The user asks what it is. No tools.",
        thinkingSignature: "sig",
      },
      { type: "text", text: "**anchor** = exec supervisor." },
    ]);
  });

  it.each([
    [
      "thinking with a reply",
      [
        { type: "thinking", thinking: `Draft: done.${PREFIX} Done.` },
        { type: "text", text: "Done." },
      ],
      "ollama",
    ],
    [
      "thinking with a tool call",
      [
        { type: "thinking", thinking: `Run it.${PREFIX} Running.` },
        { type: "toolCall", id: "t1", name: "exec", arguments: {} },
      ],
      "ollama",
    ],
    [
      "a signed thinking block from a provider that verifies it",
      [{ type: "thinking", thinking: `Plan.${PREFIX} Done.`, thinkingSignature: "sig" }],
      "anthropic",
    ],
  ])("leaves %s alone", (_name, content, provider) => {
    vi.stubEnv("OPENCLAW_DEV_MODE", "1");
    const msg = message(content, provider);
    promoteReasoningBeforeReplyPrefix(msg, params);
    expect(msg.content).toBe(content);
  });

  it("does nothing outside dev-mode", () => {
    vi.stubEnv("OPENCLAW_DEV_MODE", "");
    const content = [{ type: "text", text: `Plan the reply.${PREFIX} Done.` }];
    const msg = message(content);
    promoteReasoningBeforeReplyPrefix(msg, params);
    expect(msg.content).toBe(content);
  });
});

// What the runner sends for a finished kimi turn on WhatsApp (see fork-dangling-think-tags.test.ts:
// the final reply comes from captureModelEvent's clone, so the hook must run before it).
async function finalPayloads(content: unknown[]) {
  const { emit, subscription } = createSubscribedSessionHarness({
    runId: "run",
    reasoningMode: "on",
    config,
    agentId: "main",
    messageChannel: "whatsapp",
  });
  emit({ type: "message_start", message: { role: "assistant", content: [] } });
  for (const block of content as Array<{ type: string; text?: string }>) {
    if (block.type === "text" && block.text) {
      emitAssistantTextDelta({ emit, delta: block.text });
      emitAssistantTextEnd({ emit, content: block.text });
    }
  }
  emit({ type: "message_end", message: message(content) });
  await subscription.waitForPendingEvents();
  const completed = subscription.getCurrentAttemptAssistant();
  const kept = subscription.getKeptAnswer();
  const payloads = buildEmbeddedRunPayloads({
    assistantTexts: [...subscription.assistantTexts],
    preparedTerminalReply: prepareTerminalAssistantReply(kept?.assistant ?? completed),
    keptAnswer: kept,
    answerSegments: subscription.answerSegments,
    lastAssistant: completed,
    currentAssistant: completed ?? null,
    sessionKey: "agent:main:whatsapp:direct:+10000000000",
    provider: "ollama",
    model: "kimi-k2.7-code:cloud",
    reasoningLevel: "on",
    thinkingLevel: "medium",
  });
  return {
    reasoning: payloads.filter((p) => p.isReasoning === true).map((p) => p.text ?? ""),
    replies: payloads.filter((p) => p.isReasoning !== true).map((p) => p.text ?? ""),
  };
}

describe("FIX-15 through the runner's final reply", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("sends kimi's plain-text reasoning as reasoning and only the answer as the reply", async () => {
    vi.stubEnv("OPENCLAW_DEV_MODE", "1");
    const text = `The user asks about PIDs. Let's answer.${PREFIX} PID 54285 was the leftover.`;
    const { reasoning, replies } = await finalPayloads([{ type: "text", text }]);
    expect(replies).toEqual(["PID 54285 was the leftover."]);
    expect(reasoning).toEqual(["The user asks about PIDs. Let's answer."]);
  });

  it("sends the answer kimi left inside an unclosed <think> as the reply", async () => {
    vi.stubEnv("OPENCLAW_DEV_MODE", "1");
    const thinking = `<think>The user asks what it is. No tools.${PREFIX} It is the exec supervisor.`;
    const { reasoning, replies } = await finalPayloads([{ type: "thinking", thinking }]);
    expect(replies).toEqual(["It is the exec supervisor."]);
    expect(reasoning.join("\n")).toContain("No tools.");
    expect(reasoning.join("\n")).not.toContain("exec supervisor");
  });
});
