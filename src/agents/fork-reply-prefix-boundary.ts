// [dev-mode] FIX-15: kimi's own copy of the reply prefix ends its reasoning (Ariel, 2026-12-01).
//
// Ariel's WhatsApp shows every reply as "[openclaw] 🦞 <answer>". That is the channel's
// response prefix, which delivery adds unless the text already starts with it
// (normalize-reply.ts). kimi-k2.7-code via Ollama often writes its reasoning as plain reply
// text, with no think tag and no thinking block, then starts its answer with its own copy of
// the prefix: "…Let's answer.[openclaw] 🦞 The only suspicious one was…". FIX-12 needs a
// think tag, so it never fires. The phone got "[openclaw] 🦞 The user asks… Let's answer.
// [openclaw] 🦞 <answer>" as one message (4 replies on 2026-12-01). The mirror case: an
// unclosed <think> puts kimi's whole output in the thinking block, including the answer after
// its prefix. The answer then reached the phone only as 💭 lines, and no reply followed.
//
// At message end, in the session event dispatcher right after FIX-12 (before
// captureModelEvent, see fork-dangling-think-tags.ts for why), the last copy of the prefix that
// starts the reply splits the message:
// - text and no thinking block: the text before it becomes a thinking block, the text after
//   it stays the reply;
// - thinking, no visible text, no tool call: the thinking after it becomes the reply text.
// Core then emits the reasoning as 💭 under /reasoning on (SEC-WA1) and the reply once, as
// "[openclaw] 🦞 <answer>". A copy starts the reply at a line start, after a sentence end, or
// after a closing quote. kimi's quoted drafts (`say: "[openclaw] 🦞 …"`) and copies inside
// code don't count, and a copy with nothing before or after it changes nothing. Dev-mode only.
// A signed thinking block is left alone unless Ollama sent it, because Ollama does not verify
// signatures.
//
// Regression checklist after an upstream upgrade:
// - The hook sits in src/agents/embedded-agent-subscribe.handlers.ts on message_end, right
//   after FIX-12's call and before `ctx.captureModelEvent(evt)`.
//   `git grep -n "openclaw-dev-mode FIX-15"` lists the call and its import.
// - The prefix follows delivery's own resolution: resolveResponsePrefix (src/agents/identity.ts),
//   resolveResponsePrefixTemplate (src/auto-reply/reply/response-prefix-template.ts) and
//   WhatsApp self-chat's identity-name fallback (extensions/whatsapp/src/auto-reply/monitor/
//   process-message.ts). Follow them if upstream moves the response-prefix config. The
//   dispatcher's ctx.params must keep config, agentId and messageChannel.
// - Test: src/agents/fork-reply-prefix-boundary.test.ts (its final-reply cases fail without
//   the hook).
import { stripCompactionReplayCheckpointInPlace } from "@openclaw/ai/transports";
import {
  resolveModelResponsePrefixContext,
  resolveResponsePrefixTemplate,
} from "../auto-reply/reply/response-prefix-template.js";
import type { OpenClawConfig } from "../config/types.openclaw.js";
import { isDevMode } from "../globals.js";
import type { AssistantMessage } from "../llm/types.js";
import { findCodeRegions, isInsideCode } from "../shared/text/code-regions.js";
import type { SubscribeEmbeddedAgentSessionParams } from "./embedded-agent-subscribe.types.js";
import {
  resolveAgentIdentity,
  resolveIdentityNamePrefix,
  resolveResponsePrefix,
} from "./identity.js";

type ReplyPrefixParams = Pick<
  SubscribeEmbeddedAgentSessionParams,
  "config" | "agentId" | "messageChannel" | "thinkingLevel"
>;
type Content = AssistantMessage["content"];

const TEMPLATE_VAR_RE = /\{[a-zA-Z][a-zA-Z0-9.]*\}/u;
const SENTENCE_ENDS = new Set([".", "!", "?", ":", ";", ")", "]", "*", "_", "`", "…"]);
const QUOTE_CLOSERS = new Set(['"', "'", "”", "’"]);

function accountResponsePrefixes(config: OpenClawConfig, channel: string): unknown[] {
  const channelConfig = (config.channels as Record<string, unknown> | undefined)?.[channel];
  const accounts = (channelConfig as { accounts?: unknown } | undefined)?.accounts;
  if (!accounts || typeof accounts !== "object") {
    return [];
  }
  return Object.values(accounts).map(
    (account) => (account as { responsePrefix?: unknown } | undefined)?.responsePrefix,
  );
}

/** The literal prefixes delivery may put before a reply on this channel, as kimi copies them. */
export function resolveReplyPrefixes(
  params: ReplyPrefixParams,
  message: Partial<Pick<AssistantMessage, "provider" | "model">>,
): string[] {
  const { config, agentId, messageChannel: channel } = params;
  if (!config || !agentId) {
    return [];
  }
  const configured = [
    resolveResponsePrefix(config, agentId, channel ? { channel } : undefined),
    ...(channel ? accountResponsePrefixes(config, channel) : []),
  ]
    .map((value) => (value === "auto" ? resolveIdentityNamePrefix(config, agentId) : value))
    .filter((value): value is string => typeof value === "string");
  // WhatsApp self-chat shows the identity name prefix when no prefix is configured.
  const candidates =
    configured.length > 0 ? configured : [resolveIdentityNamePrefix(config, agentId) ?? ""];
  const context = {
    ...(message.provider && message.model
      ? resolveModelResponsePrefixContext({
          provider: message.provider,
          model: message.model,
          thinkLevel: params.thinkingLevel,
        })
      : {}),
    identityName: resolveAgentIdentity(config, agentId)?.name?.trim(),
  };
  const prefixes = new Set<string>();
  for (const candidate of candidates) {
    const prefix = resolveResponsePrefixTemplate(candidate, context)?.trim();
    if (prefix && !TEMPLATE_VAR_RE.test(prefix)) {
      prefixes.add(prefix);
    }
  }
  return [...prefixes];
}

// A copy starts the reply after a line start, a sentence end or a closing quote. An opening
// quote (after a space, ":" or "(") starts a quoted draft or a mention of the prefix.
function startsReply(textBefore: string): boolean {
  const head = textBefore.replace(/[ \t]+$/u, "");
  if (!head || head.endsWith("\n")) {
    return true;
  }
  const last = head.at(-1) ?? "";
  if (SENTENCE_ENDS.has(last)) {
    return true;
  }
  return QUOTE_CLOSERS.has(last) && /[^\s:(]$/u.test(head.slice(0, -1));
}

/** Splits text at the last prefix copy that starts the reply; undefined when there is none. */
export function splitAtReplyPrefix(
  text: string,
  prefixes: readonly string[],
): { reasoning: string; answer: string } | undefined {
  let code: ReturnType<typeof findCodeRegions> | undefined;
  let best: { index: number; length: number } | undefined;
  for (const prefix of prefixes) {
    let index = text.lastIndexOf(prefix);
    while (index > 0) {
      if (best && (index < best.index || (index === best.index && prefix.length <= best.length))) {
        break;
      }
      code ??= findCodeRegions(text);
      if (!isInsideCode(index, code) && startsReply(text.slice(0, index))) {
        best = { index, length: prefix.length };
        break;
      }
      index = text.lastIndexOf(prefix, index - 1);
    }
  }
  if (!best) {
    return undefined;
  }
  let reasoning = text.slice(0, best.index).trim();
  const leading = prefixes.find((prefix) => reasoning.startsWith(prefix));
  if (leading) {
    reasoning = reasoning.slice(leading.length).trim();
  }
  const answer = text.slice(best.index + best.length).trim();
  return reasoning && answer ? { reasoning, answer } : undefined;
}

function splitReplyText(content: Content, prefixes: readonly string[]): Content | undefined {
  let changed = false;
  const next = content.flatMap((block): Content => {
    if (
      !block ||
      typeof block !== "object" ||
      block.type !== "text" ||
      typeof block.text !== "string"
    ) {
      return [block];
    }
    const split = splitAtReplyPrefix(block.text, prefixes);
    if (!split) {
      return [block];
    }
    changed = true;
    return [
      { type: "thinking", thinking: split.reasoning },
      { ...block, text: split.answer },
    ];
  });
  return changed ? next : undefined;
}

function splitThinking(
  content: Content,
  index: number,
  prefixes: readonly string[],
  provider: string | undefined,
): Content | undefined {
  const block = content[index];
  if (!block || block.type !== "thinking" || typeof block.thinking !== "string") {
    return undefined;
  }
  // A provider that verifies the signature needs the signed block back unchanged.
  if (block.redacted || (block.thinkingSignature && provider !== "ollama")) {
    return undefined;
  }
  const split = splitAtReplyPrefix(block.thinking, prefixes);
  if (!split) {
    return undefined;
  }
  return [
    ...content.slice(0, index),
    { ...block, thinking: split.reasoning },
    { type: "text", text: split.answer },
    ...content.slice(index + 1),
  ];
}

/** Dev-mode: splits kimi's reasoning from its answer at its own reply-prefix copy (see header). */
export function promoteReasoningBeforeReplyPrefix(
  message: AssistantMessage,
  params: ReplyPrefixParams,
): void {
  if (!isDevMode() || !Array.isArray(message.content)) {
    return;
  }
  const content = message.content;
  const thinkingIndex = content.findLastIndex((block) => block?.type === "thinking");
  const hasReply = content.some(
    (block) => block?.type === "text" && typeof block.text === "string" && block.text.trim() !== "",
  );
  const hasToolCall = content.some((block) => block?.type === "toolCall");
  // The two shapes to split: a reply without thinking, or thinking without reply or tool call.
  if (thinkingIndex < 0 ? !hasReply : hasReply || hasToolCall) {
    return;
  }
  const prefixes = resolveReplyPrefixes(params, message);
  if (prefixes.length === 0) {
    return;
  }
  const next =
    thinkingIndex < 0
      ? splitReplyText(content, prefixes)
      : splitThinking(content, thinkingIndex, prefixes, message.provider);
  if (!next) {
    return;
  }
  message.content = next;
  stripCompactionReplayCheckpointInPlace(message);
}
