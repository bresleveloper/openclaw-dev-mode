# WhatsApp recorder for OpenClaw: install instructions

Records every WhatsApp message into a SQLite database and saves voice notes, images, videos,
documents and stickers into folders, with the file's path stored in the database. It is an
add-on plugin: OpenClaw's own files are not changed. It has no dependencies.

## Install (follow exactly)

**Needed:** OpenClaw 2026.4.15 or newer, already set up (`openclaw onboard`), and Node.js 22.13
or newer. Run everything on the machine (or inside the container) where the OpenClaw gateway
runs, as the same user.

1. Get this folder onto that machine. Copy it, or:

   ```sh
   git clone --depth 1 --filter=blob:none --sparse https://github.com/bresleveloper/openclaw-dev-mode wa-recorder
   cd wa-recorder
   git sparse-checkout set dev-mode/standalone/wa-plugin-db
   cd dev-mode/standalone/wa-plugin-db
   ```

   Keep the folder after installing: `check.mjs` is in it.

2. Run:

   ```sh
   node install.mjs
   ```

3. Read the last lines it prints. `NEXT:` says what to do.

   | `RESULT:`                 | Exit code | Meaning                                                                |
   | ------------------------- | --------- | ---------------------------------------------------------------------- |
   | `RECORDING`               | 0         | Done. Messages are being stored.                                       |
   | `INSTALLED_AND_CONNECTED` | 0         | Done. No message has arrived yet: send one, then run `node check.mjs`. |
   | `ACTION_REQUIRED`         | 10        | Do what `NEXT:` says, then run `node install.mjs` again.               |
   | `ERROR`                   | 1         | Read the message, fix the cause, run `node install.mjs` again.         |

   Running the installer again is always safe.

### Linking WhatsApp (the QR code)

Only a person can do this. In a normal terminal the installer shows the QR code. On the phone:
**WhatsApp > Settings > Linked devices > Link a device**, then scan. If WhatsApp is already
linked in OpenClaw, no code is asked for.

If an AI agent runs the installer without a terminal, it answers `ACTION_REQUIRED`. The person
then runs `openclaw channels login --channel whatsapp` in their own terminal and scans (some
agent tools let the person run a command inside the chat; in Claude Code, type `!` followed by
the command). An OpenClaw agent can instead use its `whatsapp_login` tool and show the person
the QR code. Afterwards the agent runs `node install.mjs` again.

### Rules for AI agents

- Do not edit `openclaw.json` by hand and do not run `openclaw doctor --fix`.
- Do not change existing WhatsApp settings without asking the user.
- Never send WhatsApp messages to test. Ask the user to send one.
- If OpenClaw refuses something (its security scan, or an install policy the owner set up), show
  its message to the user. Do not add flags that skip those checks, such as
  `--dangerously-force-unsafe-install` or `--acknowledge-install-policy-warning`.
- Follow `NEXT:`. Do not invent other steps.

## What it does to the setup

- Installs OpenClaw's own WhatsApp plugin if it is missing.
- If WhatsApp was never set up, makes it **record only**: OpenClaw answers nobody and sends no
  read receipts. If WhatsApp was already in use, its settings stay as they are.
- Installs and enables this recorder (plugin id `wa-plugin-db`) and accepts the plugin
  capability prompts. If `plugins.allow` has entries, adds the two plugins to it.
- Restarts the gateway only if the recorder did not start by itself.

To let OpenClaw answer later, change `channels.whatsapp.dmPolicy` (for example to `allowlist`
with `allowFrom`), as described in OpenClaw's WhatsApp documentation.

## Check

```sh
node check.mjs
```

`RECORDING` or `WAITING_FOR_MESSAGES` is healthy (exit 0). `NOT_CONNECTED` or `NOT_RUNNING`
(exit 10) come with the next step.

## Where the data is

The installer prints it as `DATA:`. By default it is `openclaw-whatsapp` in the home folder
(`openclaw-whatsapp-<profile>` with `--profile`). In containers, or when `OPENCLAW_STATE_DIR` is
set, it is `wa-plugin-db` inside OpenClaw's folder.

```text
<data folder>/
  wa.db          the database
  status.json    the recorder's live status
  media/         images/ videos/ audio/ voice/ documents/ stickers/
```

Files of an extra WhatsApp account are under `media/<account>/`. The data is not encrypted:
protect it like the phone itself. Inside OpenClaw's folder, two things apply: OpenClaw upgrades
copy the media files (they need free disk space for that), and OpenClaw agents may not open the
database with `sqlite3`.

### Database

- `messages`: one row per message. Key: `account`, `jid` (chat), `id`. Main columns:
  `timestamp` (Unix seconds), `from_me`, `push_name`, `phone_e164`, `type`, `body`,
  `quoted_id`, `target_id`, `media_status`, `media_path` (relative to the data folder),
  `media_mime`, `media_name`, `media_size`, `media_seconds`, `source`, `raw_json`.
- `chats`: names and numbers of chats and groups.
- `message_log`: an easy view (`time`, `chat`, `sender`, `type`, `body`, `media_path`).

```sql
SELECT time, chat, sender, type, body, media_path FROM message_log ORDER BY timestamp DESC LIMIT 20;
SELECT time, chat, media_path FROM message_log WHERE type = 'voice' AND media_status = 'saved';
SELECT * FROM message_log WHERE body LIKE '%invoice%';
```

`media_status`: `saved`, `pending`, `failed` (tried again later), `skipped` (turned off or too
big), `unavailable` (no longer on WhatsApp's servers).

Messages are recorded from the moment of installing. Older ones appear only if WhatsApp sends
them when the phone is linked.

## Options

Installer: `--openclaw <path>`, `--profile <name>`, `--data-dir <folder>`, `--no-login`,
`--no-restart`, `--wait <seconds>`.

Plugin settings, under `plugins.entries.wa-plugin-db.config` (restart the gateway after a
change):

| Setting           | Default                 | Meaning                                                 |
| ----------------- | ----------------------- | ------------------------------------------------------- |
| `dataDir`         | see "Where the data is" | folder for the database and files                       |
| `saveMedia`       | `true`                  | save files, not only the messages                       |
| `saveStatusMedia` | `false`                 | also save files from WhatsApp status updates            |
| `maxMediaMB`      | no limit                | skip files bigger than this                             |
| `offlineDrain`    | `true`                  | ask WhatsApp for the next batch when catching up stalls |

```sh
openclaw config set plugins.entries.wa-plugin-db.config.maxMediaMB 100 --strict-json
openclaw gateway restart
```

## What it sends to WhatsApp

No messages and no read receipts. Only technical requests: the next batch of waiting messages
when delivery stalls, a fresh copy of a new file whose download link expired, and group names.

## Troubleshooting

- **"Connection Failure" (405) when linking:** WhatsApp rejects an outdated WhatsApp plugin.
  Run `openclaw plugins update whatsapp`, restart the gateway, try again. If it persists, wait
  for an OpenClaw release that fixes it.
- **Connected, but nothing arrives after a long time offline:** restart the gateway.
- **`NOT_RUNNING`:** `openclaw gateway status`, `openclaw plugins list` (`wa-plugin-db` must be
  enabled), then the gateway log (lines starting `wa-plugin-db`).
- **Docker:** run the installer inside the container.

## Uninstall

```sh
openclaw plugins uninstall wa-plugin-db
openclaw gateway restart
```

The recorded data stays. WhatsApp itself stays installed and linked.
