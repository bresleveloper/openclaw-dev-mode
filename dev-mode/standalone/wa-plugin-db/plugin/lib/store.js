// The SQLite database (Node's built-in node:sqlite).
import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS messages (
    account        TEXT NOT NULL,              -- WhatsApp account id in OpenClaw
    jid            TEXT NOT NULL,              -- chat address
    id             TEXT NOT NULL,              -- WhatsApp message id
    timestamp      INTEGER NOT NULL,           -- seconds since 1970 (UTC)
    chat_type      TEXT NOT NULL,              -- dm, group, status, broadcast, newsletter
    from_me        INTEGER NOT NULL DEFAULT 0, -- 1 when sent by this account
    sender         TEXT,
    sender_phone   TEXT,
    push_name      TEXT,                       -- the sender's own display name
    phone_e164     TEXT,                       -- the other person's number (direct chats)
    type           TEXT NOT NULL,              -- text, image, video, audio, voice, document,
                                               -- sticker, location, contact, poll, vote,
                                               -- reaction, edit, delete, system, undecrypted, other
    body           TEXT,                       -- text or caption
    quoted_id      TEXT,                       -- message this one replies to
    target_id      TEXT,                       -- message this reaction, edit or delete is about
    media_status   TEXT,                       -- pending, saved, failed, skipped, unavailable
    media_path     TEXT,                       -- file, relative to the data folder
    media_mime     TEXT,
    media_name     TEXT,                       -- original file name
    media_size     INTEGER,                    -- bytes
    media_seconds  INTEGER,                    -- length of audio and video
    media_error    TEXT,
    media_attempts INTEGER NOT NULL DEFAULT 0,
    media_info     TEXT,                       -- download facts, used for retries
    source         TEXT,                       -- notify (live), append, history
    raw_json       TEXT,                       -- the complete message
    created_at     TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at     TEXT,
    PRIMARY KEY (account, jid, id)
  );
  CREATE INDEX IF NOT EXISTS messages_by_time ON messages (timestamp);
  CREATE INDEX IF NOT EXISTS messages_by_chat ON messages (account, jid, timestamp);
  CREATE INDEX IF NOT EXISTS messages_by_id ON messages (id);
  CREATE INDEX IF NOT EXISTS messages_by_phone ON messages (phone_e164);
  CREATE INDEX IF NOT EXISTS messages_unsaved ON messages (account, media_status)
    WHERE media_status IN ('pending', 'failed');
  CREATE TABLE IF NOT EXISTS chats (
    account         TEXT NOT NULL,
    jid             TEXT NOT NULL,
    name            TEXT,
    name_rank       INTEGER NOT NULL DEFAULT 0, -- 1 their own name, 2 chat or group, 3 contact
    chat_type       TEXT NOT NULL,
    phone_e164      TEXT,
    last_message_at INTEGER,
    updated_at      TEXT,
    PRIMARY KEY (account, jid)
  );
  CREATE VIEW IF NOT EXISTS message_log AS
    SELECT datetime(m.timestamp, 'unixepoch', 'localtime') AS time,
           COALESCE(c.name, m.phone_e164, m.jid) AS chat,
           CASE WHEN m.from_me = 1 THEN 'me'
                ELSE COALESCE(m.push_name, m.sender_phone, m.sender) END AS sender,
           m.type, m.body, m.media_path, m.media_status, m.account, m.jid, m.id, m.timestamp
    FROM messages m
    LEFT JOIN chats c ON c.account = m.account AND c.jid = m.jid;
  PRAGMA user_version = 1;
`;

const MESSAGE_COLUMNS = [
  "account",
  "jid",
  "id",
  "timestamp",
  "chat_type",
  "from_me",
  "sender",
  "sender_phone",
  "push_name",
  "phone_e164",
  "type",
  "body",
  "quoted_id",
  "target_id",
  "media_status",
  "media_mime",
  "media_name",
  "media_size",
  "media_seconds",
  "media_error",
  "media_info",
  "source",
  "raw_json",
];

export function openStore(file) {
  // Private messages: the data folder is for its owner only.
  mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(file);
  db.exec("PRAGMA busy_timeout = 5000");
  db.exec("PRAGMA journal_mode = WAL");
  db.exec("PRAGMA synchronous = NORMAL");
  db.exec(SCHEMA);

  const replaced = MESSAGE_COLUMNS.slice(3)
    .map((column) => `${column} = excluded.${column}`)
    .join(", ");
  // A repeat of a known message changes nothing, except that the real content replaces a
  // message WhatsApp could not decrypt on first delivery.
  const insertMessage = db.prepare(`
    INSERT INTO messages (${MESSAGE_COLUMNS.join(", ")})
    VALUES (${MESSAGE_COLUMNS.map(() => "?").join(", ")})
    ON CONFLICT (account, jid, id) DO UPDATE SET ${replaced}, updated_at = datetime('now')
    WHERE messages.type = 'undecrypted' AND excluded.type <> 'undecrypted'
  `);
  const touchChat = db.prepare(`
    INSERT INTO chats (account, jid, chat_type, phone_e164, last_message_at, updated_at)
    VALUES (?, ?, ?, ?, ?, datetime('now'))
    ON CONFLICT (account, jid) DO UPDATE SET
      phone_e164 = COALESCE(chats.phone_e164, excluded.phone_e164),
      last_message_at = MAX(COALESCE(chats.last_message_at, 0), excluded.last_message_at),
      updated_at = excluded.updated_at
  `);
  const nameChat = db.prepare(`
    INSERT INTO chats (account, jid, name, name_rank, chat_type, phone_e164, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
    ON CONFLICT (account, jid) DO UPDATE SET
      name = excluded.name,
      name_rank = excluded.name_rank,
      phone_e164 = COALESCE(chats.phone_e164, excluded.phone_e164),
      updated_at = excluded.updated_at
    WHERE excluded.name_rank >= chats.name_rank
  `);
  const whereMessage = "WHERE account = ? AND jid = ? AND id = ?";
  const mediaRow = db.prepare(`SELECT * FROM messages ${whereMessage}`);
  const mediaSaved = db.prepare(`
    UPDATE messages SET media_status = 'saved', media_path = ?, media_size = ?, media_error = NULL,
      media_attempts = media_attempts + 1, updated_at = datetime('now') ${whereMessage}
  `);
  const mediaFailed = db.prepare(`
    UPDATE messages SET media_status = 'failed', media_error = ?,
      media_attempts = media_attempts + 1, updated_at = datetime('now') ${whereMessage}
  `);
  const mediaUnavailable = db.prepare(`
    UPDATE messages SET media_status = 'unavailable', media_error = ?,
      media_attempts = media_attempts + 1, updated_at = datetime('now') ${whereMessage}
  `);
  const setMediaInfo = db.prepare(`UPDATE messages SET media_info = ? ${whereMessage}`);
  const unsavedMedia = db.prepare(`
    SELECT jid, id FROM messages
    WHERE account = ? AND media_status IN ('pending', 'failed') AND media_attempts < ?
    ORDER BY timestamp DESC LIMIT ?
  `);
  const keys = (job) => [job.account, job.jid, job.id];

  return {
    db,
    /** Stores a message row (keys named like the columns). True when it was new or replaced. */
    saveMessage(row) {
      return insertMessage.run(...MESSAGE_COLUMNS.map((column) => row[column] ?? null)).changes > 0;
    },
    touchChat(chat) {
      touchChat.run(chat.account, chat.jid, chat.chatType, chat.phone, chat.timestamp);
    },
    nameChat(chat) {
      nameChat.run(chat.account, chat.jid, chat.name, chat.rank, chat.chatType, chat.phone);
    },
    mediaRow: (account, jid, id) => mediaRow.get(account, jid, id),
    mediaSaved(job, relativePath, bytes) {
      mediaSaved.run(relativePath, bytes, ...keys(job));
    },
    mediaFailed(job, message) {
      mediaFailed.run(message, ...keys(job));
    },
    mediaUnavailable(job, message) {
      mediaUnavailable.run(message, ...keys(job));
    },
    setMediaInfo(job, info) {
      setMediaInfo.run(info, ...keys(job));
    },
    unsavedMedia: (account, maxAttempts, limit) => unsavedMedia.all(account, maxAttempts, limit),
    transaction(work) {
      db.exec("BEGIN IMMEDIATE");
      try {
        work();
        db.exec("COMMIT");
      } catch (error) {
        db.exec("ROLLBACK");
        throw error;
      }
    },
    close() {
      db.close();
    },
  };
}
