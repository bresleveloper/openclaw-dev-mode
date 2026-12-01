# Session 2026-12-01 (Windows PC): WhatsApp 405 outage → V2026.11.13 + upstream pick → offline-backlog stall → FIX-13

Ariel got a plain-language copy of this handoff and the upstream report drafts (Baileys PR #2926 comment, new OpenClaw issue, #209690 heads-up) in Downloads. Both files are no longer there; their facts are in this file.

## Outcome
- **VPS:** `68843ce6b11` (V2026.11.13 + upstream `b6794d03e3d0`), gateway up since 08:43:21 UTC.
  - Since 09:07:30 UTC it also runs a **dist hot patch** with FIX-13's logic: `/opt/openclaw-dev-mode/dist/extensions/whatsapp/.setup/socket-close-xAVgiYgy.mjs`, inserted after `socketRef.current = sock;`, marker `openclaw-dev-mode WA offline drain hot patch`.
  - Backup: `/root/oc-wa-drain-backup-20261201-090730/dist__socket-close-xAVgiYgy.mjs`.
  - WhatsApp live; the backlog drained at 09:08:05 UTC; the agent answers.
- **Repo `main`:**
  - `68843ce6b11`: the upgrade.
  - `57b8139b6b8`: docs.
  - `f39074c3719`: `offline-drain.ts` alone, pushed early so Ariel could link it upstream (nothing imported it yet).
  - The FIX-13 commit, the one that adds this file: the `session.ts` hook, the test, the rebuilt dist (8 min build), the README entry and these notes. Fork tests 126/126 (10 files).
- **Not done:** deploying the FIX-13 build. It replaces the hot patch with the identical compiled logic. The recipe's `git checkout -- .` discards the hot patch, so deploy only from a `main` that contains FIX-13.

## Timeline (UTC)
- 00:08 / 00:09 / 00:20: `Stream Errored` (503), then a setup `405`. At 00:09 a reconnect still worked (last inbound 00:11:32).
- 00:20:36 to 00:24:51: eleven 405s, then `12/12 attempts`, `auto-restart skipped, terminal disconnect`. After that, `health-monitor: skipping restart, terminal-disconnect` every 5 min.
- 06:29: health check: WhatsApp `stopped (Connection Failure)`, readyz 503.
- 06:56: **host reboot**, cause unknown (neither Claude agent did it; the old process ended abruptly, and readyz `recentCrashes` lists it).
- 07:04: one `systemctl --user restart` by a subagent: still 405.
- ~07:00: diagnosis. Upstream #209690 / PR #209693 (merged 02:06 UTC, on `main` only).
- 08:40 to 08:45: V2026.11.13 deploy. Full backup `/root/oc-backup-pre-11.13-20261201-084014`, no state upgrade (same schema). WhatsApp `Listening` at 08:43:50, no 405.
- 08:43 to 09:07: **inbound stall**. Outbound fine, no new inbound.
- 08:59: restart probe: exactly the next offline batch, stalled again.
- 09:07:30: hot patch + restart. 4 extra `offline_batch` requests, `WhatsApp offline catch-up finished` at 09:08:05, 47 rows delivered (message times 07:22 to 09:09), live traffic flowing.

## Bug 1: 405 `client_too_old`
- WhatsApp closes connects from a WA Web revision older than its live one.
- Baileys 7.0.0-rc14 bundles `[2,3000,1043857760]`, and `fetchLatestBaileysVersion()` reads Baileys' GitHub master, which had the same value. Live `sw.js` `client_revision` was `1056658690`.
- A relink fails too: an unlinked socket 405s before the QR. Upstream tested this A/B. A relink would only risk the creds.
- **Fix:** upstream `b6794d03e3d0` (`resolveWaWebVersion()` in `extensions/whatsapp/src/session.ts`: `fetchLatestWaWebVersion` with a 10 s cap, Baileys version as the fallback, with a warn log).
- No tag had it: `v2026.11.13` was cut 32 min before the merge, and `v2026.12.1-beta.4` doesn't have it either. So it is picked on top of 11.13 (CLAUDE.md "Upstream pick").

## The V2026.11.13 upgrade (clean-room, playbook)
- **Target:** `v2026.11.13` (`4325eea797d`), whose ancestor is 11.10. Same state schema (agent 42, state 40), same pnpm/Node pins. WhatsApp delta 10 files.
- **Port (Sonnet):** 64 fork-patch files.
  - Review by interdiff: for each file, the `+`/`-` lines of `git diff v2026.11.10 main -- f` vs `git diff --cached v2026.11.13 -- f`.
  - 62 were byte-identical. The other 2 were `session.ts` (the pick) and `system-prompt-control.ts` (SEC-98 re-homed: upstream reworded the update/restart paragraph, the non-dev branch is upstream's verbatim, and dev-mode keeps the refusal plus upstream's restart-only sentence).
  - FIX-09 `update-command.ts`: an import conflict, the assert is still the first statement.
  - Hooks checked by hand in the upstream-changed files: FIX-11 `prepare.ts` (after `finalizeCliSystemPrompt`), FIX-12 (before `captureModelEvent`), FIX-09 startup auto-run, the `package.json` WA exclusion.
- **Validation:** tsgo core/extensions/ui pass; oxfmt/oxlint clean on 65 files; 107/107 fork tests.
- **Build (Haiku):** 14 min.
  - The agent left out `dist/extensions/node_modules/openclaw/` (370 files, the committed plugin-sdk shim) because the brief said "never node_modules". Staged by hand before the commit.
  - `dist/control-ui` has ~575 fewer chunks than 11.10 (upstream UI change).
- **Landed** with `commit-tree` on top of `5b84e959927` and pushed. The upgrade branch was never pushed and is deleted.
- **Deploy:** detached (`setsid -f nohup bash script … > log`), followed with `tail --pid`.
  - The first attempt uploaded an EMPTY script: `cat > f && … &` backgrounds the `cat` too, and background commands read `/dev/null`. Harmless, since nothing ran.
  - Checks: WhatsApp bundled (2026.11.13), FIX-09 refusal intact, `[dev-mode] WhatsApp history logger attached`, startup `cli.bootstrap.state-upgrade` 35 ms (the "current" path, no shadow doctor).

## Bug 2: inbound stall after a long outage (offline backlog > 100 stanzas)
- **Symptom:**
  - Outbound works and health says `WhatsApp: healthy`.
  - readyz 200.
  - `channels status --json` → `lastInboundAt: null`.
  - wa-history gets no new server-delivered rows: not the owner's self-chat, not groups (normally ~50 msgs/h).
- **Diagnosis:**
  - At connect only ONE slice of the backlog arrived (message times 05:58 to 06:38 for an 8.4 h outage).
  - The first inbound processing (`Inbound message blocked …`) came 29 s after connect: rc14's event-buffer auto-flush (`lib/Utils/event-buffer.js:34`, `BUFFER_TIMEOUT_MS = 30000`). So `<ib><offline>` never came.
  - A restart delivered exactly the next slice (06:42 to 07:00), then stalled again.
- **Mechanism:**
  - rc14 `lib/Socket/socket.js:805-812`: `CB:ib,,offline_preview` sends ONE `<ib><offline_batch count="100"/>`. Baileys master is unchanged.
  - With more than 100 stanzas queued, the server holds everything after the batch, live messages included, until asked again.
  - Baileys PR #2926 (open since 2026-11-21, tested in production on rc14) fixes it: request again after every 100 stanzas carrying the `offline` attribute and every 10 s, until `<ib><offline>`.
  - Related: Baileys #2810, closed.
- **Why upstream reporters missed it:** they fixed the 405 within ~2 h at night (small backlog) and verified only outbound. One wrote "send evidence, not proof of … inbound".
- **Hot patch (09:07:30):**
  - The same logic outside Baileys: `sock.ws.on("frame")` counts offline stanzas; `CB:ib,,offline_preview` starts a 10 s interval; `CB:ib,,offline` and `connection.update` close stop it; requests go through `sock.sendNode`.
  - Logs: `requesting WhatsApp offline batch` ({reason}) and `WhatsApp offline catch-up finished`, module `web-session`.
  - Applied with a node patcher: exact anchor, backup, `node --check`, auto-restore. There is no `dist-runtime/extensions/whatsapp` on the VPS.
  - Revert: copy the backup back over the file (or `git checkout` it with `core.symlinks false`), then restart.
- **FIX-13 (source):**
  - Fork-owned `extensions/whatsapp/src/dev-mode/offline-drain.ts`, with the regression checklist and the removal condition in its header.
  - The hook in `session.ts`: after `socketRef.current = sock;`, non-directory sockets only, marked `openclaw-dev-mode FIX-13`.
  - Test `extensions/whatsapp/src/dev-mode/offline-drain.test.ts`: 19 cases. 16 unit; 2 `createWaSocket` wiring cases, which fail without the hook or without its directory guard (authoring gate run); 1 best-effort case.
  - Differences from the hot patch: attaching is best-effort (a socket that cannot take listeners logs warn `WhatsApp offline drain not attached` and channel startup goes on), and a `sendNode` that throws synchronously is caught too.
  - Not dev-mode gated (a reliability fix). Remove it once the bundled Baileys keeps requesting batches: grep `offline_batch` in `baileys/lib/Socket/socket.js`.

## How the evidence was gathered (reuse)
- One batched SSH session per probe, run by Haiku: scripts in the session scratchpad, output verbatim. Each login triggers a hub alert into Ariel's WhatsApp; the agent forwarded them.
- **wa-history:** query by `rowid`, not by message time. Offline-delivered rows keep their original (old) timestamps. Columns: `id,jid,sender,push_name,timestamp,body,chat_type,from_me,raw_json,created_at,phone_e164`.
- **Transcript:** `session_nodes` (key → `current_session_id`) → `transcript_events`, read-only `node:sqlite`.
- **Gateway log filters:** exclude `gateway/ws client connected` (dozens per minute after a start) and `main-thread stall`; otherwise a 70-line cap fills with noise.
- **Baileys' own logs are silent:** `toPinoLikeLogger(…, verbose ? "info" : "silent")` at `extensions/whatsapp/src/session.ts:150`. Its `offline preview received` / `handled N offline …` / buffer-timeout lines never reach the log; infer from wa-history and timing.
- **Health signals during the stall:** readyz 200 and health `healthy`. The tell is `lastInboundAt: null` and no new server-delivered wa-history rows.

## VPS state and leftovers
- `/opt/openclaw-dev-mode`:
  - HEAD `68843ce6b11`;
  - modified: the hot-patched dist file;
  - untracked (pre-existing): `docs/daily-reset-to-compact-research.md`.
  - The old typechanges (`.claude/skills`, a swift fixture) were reset by the deploy's `git checkout -- .`.
- **Backups:**
  - `/root/oc-backup-pre-11.13-20261201-084014` (full `~/.openclaw`, 5.4 G);
  - `/root/oc-backup-pre-11.10-20261125-113234`;
  - `/root/oc-wa-drain-backup-20261201-090730`.
- **Deploy script and log:** `/root/oc-deploy-11.13.sh`, `/root/oc-deploy-11.13.log`.
- **Delivery store:** during the outage, the 03:30 UTC cron delivery (job `2b1ebf69…`, likely the daily AI news) went to the failed entries; nothing re-sends it. The 13 old dead letters (195 d) are unchanged.

## Open items
- Deploy the FIX-13 build (one restart; verify `grep -rl "requesting WhatsApp offline batch" dist/extensions/whatsapp/`). It replaces the hot patch.
- Upstream reporting: Ariel commented on Baileys PR #2926 (https://github.com/WhiskeySockets/Baileys/pull/2926#issuecomment-7307499578); the README links it. The new OpenClaw issue and the #209690 heads-up were drafted but not posted, as far as Claude knows (the draft file is gone): rebuild them from "Bug 2" above plus the module permalink https://github.com/bresleveloper/openclaw-dev-mode/blob/f39074c37192edb67a73f21107b5589f311e3d84/extensions/whatsapp/src/dev-mode/offline-drain.ts.
- README: Ariel's 2026-12-01 entry writes its link as `(hot fix)[url]`, which GitHub shows as plain text. It stays exactly as he wrote it (README rule); `[hot fix](url)` would make it a link, only with his OK.
- Untested 11.13 changes that touch open items:
  - `8820cf818f4`: automations stay silent when the model closes its reasoning before `NO_REPLY`; may moot the FIX-12 wake-turn check.
  - `967a9fd942e`: a provider switch uses the configured runtime; may fix the runtime pin after a model switch.
- `command-gates.ts` lost `silentUnauthorized` at 11.13, so the `/update` owner test may now answer non-owners. Untested.
- The 06:56 host reboot: unexplained.
- The README Fix table lacks FIX-11 and FIX-13 rows (propose with the next README change).
- The 503 `Stream Errored` before the 405s may be Baileys #2858 (`<status>` stanza never acked, every ~50 min). Not investigated.

## Lessons
- **A version fix is not "WhatsApp works":** verify INBOUND after any WhatsApp recovery (a new server-delivered wa-history row, or `lastInboundAt` set), not just Listening + healthy + a send.
- **After a long outage, expect a backlog over 100:** without FIX-13, rc14 never catches up, and a restart moves it forward by only ~100 stanzas.
- **Brief build agents explicitly** that `dist/extensions/node_modules/openclaw/` is committed (playbook item 4).
- **Detached remote runs:** upload in the foreground first, check the byte count, then `setsid -f nohup bash f … > log 2>&1 < /dev/null`.
