# Session 2026-12-29 (Windows PC): gemma4 "no elevated permission" → SEC-104 + V2026.12.22 → code-server doorman

No addresses, ports, links or passwords in this file: the repo is public.

## Where things stand (checked 15:08 UTC)

- **VPS:** V2026.12.22 (`e64408cc1eb`), gateway active, no restarts since the deploy. WhatsApp connected; a live inbound message arrived at 14:21 UTC.
- **Repo:** only `main`. The upgrade branch and worktree are gone, and so are the 80 old upstream CI runs and every upstream test file.
- **Code-server:** behind a new secret-link doorman. No browser had used it yet.

## What was done

### 1. "The agent says it has no elevated permissions"

- gemma4 set `elevated: true` on some `ufw` commands by its own choice, and those calls were refused. It ran the same commands without it later and they worked. GLM, kimi and DeepSeek had not set it once in 10 days of logs.
- `/glm` had not switched the model: GLM had been removed from the allowlist and aliases earlier that evening, so the text went to gemma4, which claimed it had switched.
- Fix: **SEC-104** (`CLAUDE.md`, fix table): in dev-mode the model no longer gets the option. Checked live: gemma4 is offered no `elevated` or `ask` on `exec`.

### 2. Models and effort (server config)

- Main agent and subagents: `ollama/gemma4:cloud`. Minions: GLM on `glm-5.3-flash`, DS on `deepseek-v4.1-flash`.
- Jarvis: `claude-opus-5-6` through claude-cli, 400k context, no fallback (an error rather than another model). No Haiku anywhere.
- Thinking `max` and reasoning on for main and all minions; cron jobs run with thinking off.
- Active sessions were moved over as well.

### 3. Upgrade to V2026.12.22

- Clean-room from the tag, 10 min build, 151/151 fork tests, deployed 13:51 UTC (WhatsApp down about 11 min). Databases went to agent 48 / state 42. The migration plan was shown and approved first.
- Removed: `agents.defaults.compaction.mode`, memory-core `dreaming`, and 2855 rows of the retired Dreaming feature (memory files untouched).
- Backup `/root/oc-backup-pre-12.22-20261229-134151`; revert with `bash <backup>/scripts/remote-revert.sh <backup>`.

### 4. Server upkeep

- code-server 4.108.2 → 4.151.0.
- Three `/var/log` files had stopped growing after lines were deleted from them by hand; reopened (`CLAUDE.md`, VPS Operational Lessons).
- herdr on the PC reaches the server again.
- The blocking rules were changed as asked. The rules and their current state are left out on purpose; see this project's Claude memory.

### 5. Code-server doorman (built after the deploy)

- **What:** nginx stands in front of code-server, and only a browser that opened a secret link gets to the password page. Code-server itself listens on loopback. Same address and password as before; blocking rules unchanged. Ariel chose this one part of a larger design.
- **Use:** ask the agent on WhatsApp for the code-server link, once per browser.
- **Command** (root): `code-server-doorman link | new-link | status | off | on`. `off` puts code-server back to direct access.
- **Server files:** `/usr/local/bin/code-server-doorman`, `/etc/code-server-doorman/` (link, pass, the old config), `/etc/nginx/sites-available/code-server-doorman`, and the `bind-addr` and `cert` lines of code-server's `config.yaml`. Agent side: `docs/code-server-link.md` in its workspace and a marked note appended to its `AGENTS.md`.
- **Tested:** from the PC, refused without the link and the login page with it; on the server, a real login and the editor's websocket; gemma4 in a throwaway chat read the guide and returned the right link; `off` then `on` works (`off` restores the same settings).
- **Source:** only on the server. A copy is in this session's scratchpad (`doorman/`), which a cleanup can remove.
- **Pitfall:** nginx there adds `X-Frame-Options: DENY` to every site, so a proxied app with iframes needs its own `add_header` in its server block.

## Open, waiting for Ariel

- Register the browsers: ask the agent for the code-server link.
- The server's `AGENTS.md` has an older lockout step that goes against one of Ariel's blocking rules. Not changed; asked, no answer yet.
- The certificate code-server uses expires on 2027-02-02, and nothing found renews it.
- One question about server blocking is still open (left out here).
- `/glm` should switch the chat to GLM: GLM is allowed again, but the config has no `glm` alias. Adding one was offered, no answer.
- README: the SEC-103 row now describes stock behaviour, and there is no 12.22 changelog entry (the README is Ariel's).
