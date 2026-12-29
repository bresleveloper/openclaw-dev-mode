# OpenClaw Dev Mode — the Bresleveloper's OpenClaw

## Presenting - Dev Mode, my Dev Frienldy fork

# BACK to FUN LEVEL!

<p align="center">
    <picture>
        <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/openclaw/openclaw/main/docs/assets/openclaw-banner-dark.png">
        <img src="https://raw.githubusercontent.com/openclaw/openclaw/main/docs/assets/openclaw-banner-dark.png" alt="OpenClaw" width="500">
    </picture>
</p>

## What have I done (main features)

1. Some Security easings (see below)
2. WhatsApp features
   - Show model thinking/reasoning messages (`💭 Reasoning:` prefix, any reasoning model)
   - WA history recording to a local sqlite db (back in the fork since 07-21)
3. Write `MEMORY.md` on agent creation

saving full log to enjoy my journey with OC ♥

## CHANGE LOG

- 2026-12-01
  - updated to v2026.11.13 (for Baileys fix) (and FIXes for out stuff [14,15])
  - needed manual drain of messages (hot fix)[https://github.com/WhiskeySockets/Baileys/pull/2926#issuecomment-7307499578]
- 2026-11-25
  - updated to v2026.11.10
  - FIX-11 `onSystemPromptEnd` plugin hook => a plugin gets the full final system prompt on every request and returns the one actually sent
  - SEC-WA1 + FIX-12 lone `<think>` or `</think>` => counts as a complete pair, so 💭 reasoning no longer comes empty or gets lost (kimi via ollama)
- 2026-11-10
  - updated to v2026.11.3
- 2026-11-05
  - updated to v2026.10.10
  - removed FIX-10 => upstream fixed it, cron jobs aimed at a chat keep the chat's session now
- 2026-10-17
  - FIX-10 cron job aimed at a chat keeps the chat's Claude session => before, every run made the agent forget the chat
  - SEC-103 removed the "untrusted" mark on the agent's md files => `MEMORY.md` kept dropping out of the prompt
- 2026-10-16
  - updated to v2026.10.4
  - removed all upstream tests and the whole `.github` => anything running on GitHub is deleted, anything local stays
  - no doctor on deploys => `dev-mode/vps-deploy.sh` deploys with auto-rollback
- 2026-10-11
  - disabled SEC-100 (commented out) => owner now from `commands.ownerAllowFrom`
  - FIX-09 hardcoded block for OpenClaw update => an update would overwrite the fork
  - migrated main agent to my Claude subscription (Opus 5.5 via `claude-cli` runtime) => all docs + troubleshoot in [dev-mode/claude-sub/](dev-mode/claude-sub/)
- 2026-10-06 - - FIX-07 created `openclaw config validate --fix` to fix only the `openclaw.json` 
- 2026-09-28
  - updated to v2026.9.6 
  - removed FIX-05 + FIX-06 => upstream removed auto-resets sessions
  - revised FIX-04 (/new || /compact || auto-compact) to have its own global hook for greeting message
- 2026-07-21
  - updated to v2026.7.1
  - remove Kapso-WA plugin, and return old WA history db and baileys plugin adaptation
  - force reset session (FIX-05) => changed from skipping to compacting, with custom prompt support
  - removed all flags, `OPENCLAW_DEV_MODE=1` for everything
- 2026-07-03 - removed WA history db, in favor of WA plugin that includes that with KAPSO WA for dual WA channels for legal WA AI support
- 2026-07-01
  - updated to v2026.6.11
  - added SEC-100, SEC-101, SEC-102, FIX-05, FIX-06, removed SEC-80, FIX-02, read below
  - highligh: disabled force reset session (FIX-05), added auto-flush to memory file on `/new` and `/compact` (FIX-06)
- 2026-05-25 - MAJOR -> `openclaw-whatsapp-claw` v0.2.1 - confirmed working WA auto-response
- 2026-05-21 - MAJOR -> `openclaw-whatsapp-claw` v0.2 - upgraded panel to be readonly to real resources (automated work)
- 2026-05-17 - Upgraded to V2026.5.12
  - MAJOR -> `openclaw-whatsapp-claw` v0.1 - panel for full WA control with openclaw agents and features (currenlty just concept and panel)
- 2026-05-08 - Upgraded to V2026.5.7
  - FIX 04 using old prompt base for `/new`
- 2026-05-07 - Upgraded to V2026.5.6
  - FIX 03 `/status` sometimes showing wrong runtime model
- 2026-05-03 - Upgraded to V2026.5.4
  - Web GUI config tab start at show raw + no block (loading time at 1st time)
- 2026-05-03 - Upgraded to V2026.5.2
- 2026-04-26 - Upgraded to V2026.4.24
- 2026-04-23 - Upgraded to V2026.4.22
- 2026-04-19 - Upgraded to V2026.4.15
- 2026-04-15
  - Always show raw config in web GUI (no block)
  - Remove restrictive prompt sections (internal initial prompts)
  - Skip elevated permission gates when dev-mode + Full profile
  - reasoning WA bug fix
- 2026-04-09 - Upgraded to V2026.4.9
- 2026-04-07
  - Upgraded to V2026.4.5
  - Tracking all `dist/*/` folders so that updates always includes all artifacts
- 2026-03-27
  - Upgraded to V2026.3.24
  - Removed dev-mode hub plugin (VPS uses [JarvisHub](https://github.com/JarvisDeLaAri/YourJarvisHub) directly).
  - Removed custom Ollama web search provider ([use official plugin](https://docs.ollama.com/integrations/openclaw)).
  - Control UI: agent files and raw config secrets visible by default.
  - WhatsApp history logger: WA history recording + the WhatsApp Claw panel are now provided by the standalone `whatsapp-kapso-claw` plugin, fed by a small socket tap in the fork's WhatsApp extension.
  - Renamed env var `OPENCLAW_WA_THINKING_MESSAGES` to `OPENCLAW_DEV_MODE_WA_THINKING_MESSAGES`.
- 2026-03-23
  - Upgraded to V2026.3.22 (3,469 upstream commits).
  - Dropped SEC-96.
  - Added SEC-WA1: WhatsApp thinking messages with 💭 prefix (opt-in via `OPENCLAW_DEV_MODE_WA_THINKING_MESSAGES=1`).
  - Removed custom Ollama web search provider (was 10th bundled provider, now upstream).
  - No WhatsApp echo issues — V2026.3.22 fixes confirmed stable.
  - Support ollama `think: true` and output with `reasoning level: on`
- 2026-03-12 - updated to mains V2026.3.11
- 2026-03-06 - updated to mains V2026.3.7 + removed interactions with openclaw.json (now saves devMode in .env)
- 2026-03-05 - created dev mode on V2026.3.2 with following security dedactions

`dev-mode` is now my Dev Frienldy fork

## About

OpenClaw is AMAZING. And security is awesome for prod. And a hell of a buzz killer for dev/other situations.

I cloned, listed all security features and just added a simple flag to relax them:

```bash
# Add to ~/.openclaw/.env
OPENCLAW_DEV_MODE=1
```

Because the beauty of any opensource project is that it's MINE and I am allowed to enjoy it to its full extent.

## What dev-mode changes

### Security easings

Gated by `OPENCLAW_DEV_MODE=1`. Each is a minimal `if (isDevMode()) { … }` check.

| ID      | What it does                                                                                                                                         |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| SEC-15a | Lighter safety section in system prompt                                                                                                              |
| SEC-27  | Channel metadata treated as trusted (no "UNTRUSTED" wrapper)                                                                                         |
| SEC-59  | Skip messaging profile default in onboarding                                                                                                         |
| SEC-70  | Skip browser navigation URL checks                                                                                                                   |
| SEC-71  | 50MB web fetch cap (instead of 2MB)                                                                                                                  |
| SEC-72  | Unredacted config in CLI (API keys visible)                                                                                                          |
| SEC-78  | No control plane rate limiting                                                                                                                       |
| SEC-79  | 50MB prompt cap (instead of 2MB)                                                                                                                     |
| SEC-98  | Remove restrictive prompt sections (approval, config caution) + add permissive safety line + agent never updates OpenClaw (would overwrite the fork) |
| SEC-99  | Skip elevated permission gates when dev-mode + Full profile                                                                                          |
| SEC-100 | DISABLED 2026-10-11 (commented out) - owner comes from `commands.ownerAllowFrom` now. Was: all owner-only tools on every turn |
| SEC-101 | Skip message-provider tool filtering in dev-mode — all tools on all channels (Discord, node, etc.)                                                   |
| SEC-102 | Local media root checks skipped in dev-mode — file/media tools can read from any path                                                                |
| SEC-103 | agent md files (`MEMORY.md`, `USER.md`, `memory/*.md`) never marked "untrusted" - upstream marked them after a web search/fetch in the same turn, a non-owner sender or any edit outside OpenClaw (by hand or by Claude Code), and dropped them from the prompt and recall |
| SEC-104 | the model never picks its own privilege level - no `elevated` / `ask` on `exec`, no `cyberAccessProgram` on sub agents and crons, only your config/session settings decide |

### WhatsApp features

All gated by `OPENCLAW_DEV_MODE=1` alone — no extra flags to remember.

| ID      | What it does                                                                                                                                                                                                                                                                                                                                                                                      |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SEC-WA1 | Unsuppress model thinking on WhatsApp — reasoning comes through with a `💭 Reasoning:` prefix instead of being swallowed — any reasoning model, needs `/reasoning on`                                                                                                                                                                                                                             |
| WA-HIST | Built-in WhatsApp history recorder — every message (DMs + groups, inbound + outbound) lands in a local SQLite db at `~/.openclaw/dev-mode/wa-history.db`. Uses Node's built-in `node:sqlite` (zero extra dependencies), resolves senders to real phone numbers (including Baileys 7.x `@lid` JIDs), and auto-backfills group names so the db is queryable by human-readable chat, number, or date |
| WA-ECHO | In self-chat mode, filter inbound messages matching reasoning-echo patterns to break reply loops (now just a safety net, upstream dedupes echoes by message id)                                                                                                                                                                                                                                   |

### Fix

| ID     | What it does                                                                                                                                                              |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FIX-01 | Auto-bootstrap `MEMORY.md` in new workspaces (right after onboarding)                                                                                                     |
| FIX-04 | revised to new global hook for `/new` and `/reset` and `/compact` and `auto-compact` to enable the greeting                                                                                                                                  |
| FIX-07 | created `openclaw config validate --fix` to fix only the `openclaw.json`                                                                                                      |
| FIX-09 | hardcoded block for OpenClaw update (`/update`, `openclaw update`, Control UI, auto-update) - an update would overwrite the fork |


## How to install

See [dev-mode/install-guide.md](dev-mode/install-guide.md) for the full VPS install, update, revert, and verification steps.

## Why SEC-104

gemma4 marked a firewall command `elevated` all by itself, because the `exec` tool offers that flag to every model - and got "elevated is not available right now". Without the flag it just runs.

Elevation is a setting. The setting should set that, not the tool prompt, not the model reasoning. So in dev-mode the model is never offered it, never taught it, and if it sends it anyway => nothing happens. Same for the other knobs like it (`ask`, `cyberAccessProgram`).

## Contact

+972542634114 - [contact for openclaw or ai support](https://wa.me/972542634114)
