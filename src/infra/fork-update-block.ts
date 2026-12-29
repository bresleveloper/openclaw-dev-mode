/**
 * FIX-09 (openclaw-dev-mode fork): OpenClaw's own update flow is hard-disabled.
 *
 * An upstream update (git rebase, package swap or managed-service handoff) would replace this
 * fork with stock OpenClaw. The block is not gated by OPENCLAW_DEV_MODE and has no config key
 * or env override on purpose: the fork is redeployed by hand (`git pull` on the VPS, see
 * CLAUDE.md "VPS Update Recipe"). Ariel, 2026-10-11.
 *
 * Hooks in upstream-owned files, each ahead of any update work in its function:
 * - src/gateway/server-methods/update-run.ts: the `update.run` handler (Control UI update button,
 *   the agent `gateway` tool's update.run, `/update` in chat, any API client). The refusal is in
 *   the fork-owned src/gateway/server-methods/fork-update-run-refusal.ts, so the hook stays an
 *   import plus a 3-line `if`.
 * - src/cli/update-cli/update-command.ts: `updateCommand()`, behind every `openclaw update` form
 *   (`openclaw --update`, `update wizard`, managed handoffs, immutable installs, the root
 *   system-service package update and the release updater in src/update/cli.ts).
 * - src/infra/update-startup-auto-run.ts: `runAutoUpdateCommand()` (startup auto-update and
 *   update campaigns).
 * - src/commands/doctor-update.ts: doctor's "Update OpenClaw from git before running doctor?".
 *
 * Not hooked: src/node-host/auto-update*.ts, which updates only a launcher-run node host that is a
 * package install, never a git checkout. `openclaw gateway start/restart` can delegate to
 * `openclaw update` (src/update/cli.ts, package release slots only), which hits the assert.
 *
 * Regression checklist (every upstream upgrade):
 * - the four hooks above are still in place and still run before any update work;
 * - no new update executor or caller appeared. `git grep -nE
 *   "startManagedServiceUpdateHandoff\(|updateCommand\(|prepareUpdate\(|preparePackage\(" -- src
 *   ':!*.test.ts'` lists only the definitions (update-command.ts, update-managed-service-handoff.ts,
 *   src/update/run.ts, src/update/prepare-package.ts), callers behind a hook (for updateCommand:
 *   update-cli.ts, wizard.ts, doctor-update.ts, update-migrated-finalize.worker.ts; the handoff:
 *   update-command-handoff.ts; for prepareUpdate: update-run.ts, update-startup-auto-run.ts,
 *   src/update/cli.ts; preparePackage: src/update/run.ts) and the node host's
 *   auto-update-install.ts. `prepareUpdate()` became a second executor next to `updateCommand()`
 *   at 2026.12.22. The other `update.*` RPCs (status, hold, runs.*, report, recovery.cleanup)
 *   never start an update (same set checked 2026.12.22);
 * - test/setup.shared.ts still calls `setForkUpdateBlockForTest(false)` at module top level;
 * - src/infra/fork-update-block.test.ts passes.
 */

export const FORK_UPDATE_BLOCKED_REASON = "fork-update-blocked";

export const FORK_UPDATE_BLOCKED_MESSAGE =
  "OpenClaw updates are disabled in this fork (openclaw-dev-mode FIX-09): an upstream update " +
  "would replace the fork with stock OpenClaw. Redeploy the fork manually instead.";

/** Thrown by CLI-side update entry points while updates are blocked. */
export class ForkUpdateBlockedError extends Error {
  constructor() {
    super(FORK_UPDATE_BLOCKED_MESSAGE);
    this.name = "ForkUpdateBlockedError";
  }
}

// Module state, not env or config: only code that imports this module can lift the block.
let updateBlocked = true;

/** True unless a test lifted the block; nothing at runtime can. */
export function isForkUpdateBlocked(): boolean {
  return updateBlocked;
}

/** Throws ForkUpdateBlockedError while updates are blocked. */
export function assertForkUpdateAllowed(): void {
  if (updateBlocked) {
    throw new ForkUpdateBlockedError();
  }
}

/**
 * Test-only switch. test/setup.shared.ts lifts the block so upstream's update-flow tests keep
 * exercising the real paths; fork-update-block.test.ts turns it back on.
 */
export function setForkUpdateBlockForTest(blocked: boolean): void {
  updateBlocked = blocked;
}
