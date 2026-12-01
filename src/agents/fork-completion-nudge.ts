// [dev-mode] FIX-14: no hidden "continue" prompt after an ordinary tool turn (Ariel, 2026-12-01).
//
// Since V2026.11.13 (upstream 64be8e1e3e3 "continue unfinished tool work without a saved
// plan", and c560855f351 for settled child runs) a user turn that used tools does not deliver
// the model's final reply. The gateway holds it, sends the model a hidden follow-up
// (customType openclaw.plan-completion-check: "Continue unfinished work from the current
// results. If nothing can advance, don't repeat the status.") and delivers only the reply to
// that follow-up. kimi-k2.7-code reads the follow-up as a new message from Ariel ("The user
// sent the generic continuation prompt again"). It answers with its reasoning as plain text
// plus "No unfinished work", and that answer replaces the real one. On 2026-12-01 two answers
// never reached his WhatsApp, although their 💭 reasoning did.
//
// Dev-mode keeps the 11.10 rule: the check nudges only when the model saved a plan (progress
// card) with unfinished steps. forkKeepsCompletionCheck takes the place of upstream's
// `!completionCheck` operand in attempt-stream-prepare.ts. Every other turn accepts its final
// reply as it stands. Non-dev-mode behaviour is upstream's exactly.
//
// Regression checklist after an upstream upgrade:
// - The hook is the first operand of the completion-check condition in
//   src/agents/embedded-agent-runner/run/attempt-stream-prepare.ts (onBeforeTerminalDelivery):
//   `!forkKeepsCompletionCheck(completionCheck) ||`. `git grep -n "openclaw-dev-mode FIX-14"`
//   lists it and its import. That file sits at its max-lines cap (700 counted lines), so the
//   hook adds only the import line.
// - If upstream moves the decision, re-hook where it sends the plan-completion-check follow-up.
// - If upstream adds a switch for the tool-work trigger, use the switch and drop FIX-14.
// - Test: src/agents/fork-completion-nudge.test.ts (its dev-mode case fails without the hook).
import { isDevMode } from "../globals.js";
import type { EmbeddedRunCompletionCheck } from "./embedded-agent-runner/run/terminal-retry-state.js";

/** Upstream: any check runs. Dev-mode: only a check whose saved plan is unfinished. */
export function forkKeepsCompletionCheck(
  check: EmbeddedRunCompletionCheck | undefined,
): check is EmbeddedRunCompletionCheck {
  return check !== undefined && (!isDevMode() || check.unfinishedPlan);
}
