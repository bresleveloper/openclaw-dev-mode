// Listens to one WhatsApp (Baileys) socket and writes what it sees to the database. Listeners
// are added beside OpenClaw's own; nothing is sent and no event is altered.
import { setImmediate as letOtherWorkRun } from "node:timers/promises";
import { chatTypeOf, normalizeJid, phoneFor } from "./jid.js";
import { mediaDetails } from "./media-info.js";
import { describeMessage, toRawJson } from "./message.js";

const HISTORY_CHUNK = 200;
/** Which source of a chat name wins: a saved contact name beats a group or chat title. */
const NAME_RANK = { ownName: 1, title: 2, contact: 3 };

function mediaStatus(entry, details, settings) {
  if (!settings.saveMedia) {
    return ["skipped", "saving media is turned off (saveMedia)"];
  }
  if (entry.chatType === "status" && !settings.saveStatusMedia) {
    return ["skipped", "Status media is turned off (saveStatusMedia)"];
  }
  if (settings.maxMediaBytes > 0 && details.size > settings.maxMediaBytes) {
    return ["skipped", "larger than maxMediaMB"];
  }
  if (!details.url && !details.directPath) {
    return ["unavailable", "message has no download address"];
  }
  return ["pending", null];
}

export function recordSocket(sock, options) {
  const { account, store, media, settings, logger, status, onClose, backfillDelayMs } = options;
  const subscriptions = [];
  let detached = false;
  let backfilled = false;
  let backfillTimer = null;

  const report = (error) => {
    const message = error instanceof Error ? error.message : String(error);
    logger.warn(`wa-plugin-db: ${message}`);
    status.error(message);
  };

  // An exception from a listener would surface inside WhatsApp's own event handling.
  const on = (event, handler) => {
    const listener = (payload) => {
      if (detached) {
        return;
      }
      try {
        handler(payload)?.catch(report);
      } catch (error) {
        report(error);
      }
    };
    sock.ev.on(event, listener);
    subscriptions.push([event, listener]);
  };

  const selfJid = () => normalizeJid(sock.user?.id ?? sock.authState?.creds?.me?.id ?? "");

  function nameChat(address, name, rank, alternativeAddress) {
    if (!address || !name) {
      return;
    }
    const jid = normalizeJid(address);
    const chatType = chatTypeOf(jid);
    const phone = chatType === "dm" ? phoneFor(jid, alternativeAddress) : null;
    store.nameChat({ account, jid, name, rank, chatType, phone });
  }

  /** Writes one message; returns its download job if it carries a file to save. */
  function recordOne(message, source, self) {
    const entry = describeMessage(message, { selfJid: self });
    if (!entry) {
      return null;
    }
    const row = {
      account,
      jid: entry.jid,
      id: entry.id,
      timestamp: entry.timestamp,
      chat_type: entry.chatType,
      from_me: entry.fromMe ? 1 : 0,
      sender: entry.sender,
      sender_phone: entry.senderPhone,
      push_name: entry.pushName,
      phone_e164: entry.phone,
      type: entry.type,
      body: entry.body,
      quoted_id: entry.quotedId,
      target_id: entry.targetId,
      source,
      raw_json: toRawJson(message),
    };
    if (entry.media) {
      const details = mediaDetails(entry.media);
      const [state, reason] = mediaStatus(entry, details, settings);
      const { remoteJid, id, fromMe, participant } = message.key;
      Object.assign(row, {
        media_status: state,
        media_error: reason,
        media_mime: details.mimetype,
        media_name: details.fileName,
        media_size: details.size,
        media_seconds: details.seconds,
        media_info: JSON.stringify({ ...details, key: { remoteJid, id, fromMe, participant } }),
      });
    }
    if (!store.saveMessage(row)) {
      return null;
    }
    const { jid, chatType, phone, timestamp } = entry;
    store.touchChat({ account, jid, chatType, phone, timestamp });
    if (entry.groupSubject) {
      nameChat(jid, entry.groupSubject, NAME_RANK.title);
    }
    if (chatType === "dm" && !entry.fromMe && entry.pushName) {
      nameChat(jid, entry.pushName, NAME_RANK.ownName, message.key.remoteJidAlt);
    }
    return {
      timestamp,
      job: row.media_status === "pending" ? { account, jid, id: entry.id } : null,
    };
  }

  function recordMessages(messages, source) {
    if (!messages?.length) {
      return;
    }
    const self = selfJid();
    const results = [];
    store.transaction(() => {
      for (const message of messages) {
        // One malformed message must not lose the rest of the batch.
        try {
          const result = recordOne(message, source, self);
          if (result) {
            results.push(result);
          }
        } catch (error) {
          report(error);
        }
      }
    });
    for (const { job } of results) {
      if (job) {
        media.enqueue(job);
      }
    }
    if (results.length > 0) {
      const latest = Math.max(...results.map((result) => result.timestamp));
      status.recorded(account, results.length, latest);
    }
  }

  function recordContacts(contacts) {
    for (const contact of contacts ?? []) {
      const [name, rank] = contact?.name
        ? [contact.name, NAME_RANK.contact]
        : contact?.verifiedName
          ? [contact.verifiedName, NAME_RANK.title]
          : [contact?.notify, NAME_RANK.ownName];
      nameChat(contact?.id, name, rank, contact?.phoneNumber);
    }
  }

  /** `chats.*` events carry `name`; `groups.*` events carry `subject`. */
  function recordTitles(chats) {
    for (const chat of chats ?? []) {
      nameChat(chat?.id, chat?.subject ?? chat?.name, NAME_RANK.title);
    }
  }

  function scheduleGroupNames() {
    if (backfilled || backfillTimer || typeof sock.groupFetchAllParticipating !== "function") {
      return;
    }
    backfillTimer = setTimeout(async () => {
      try {
        const groups = await sock.groupFetchAllParticipating();
        if (!detached) {
          store.transaction(() => recordTitles(Object.values(groups ?? {})));
          backfilled = true;
        }
      } catch (error) {
        // Retried when the connection reports "open" again.
        logger.debug?.(`wa-plugin-db: group names not fetched yet: ${error?.message}`);
      } finally {
        backfillTimer = null;
      }
    }, backfillDelayMs);
    backfillTimer.unref?.();
  }

  on("messages.upsert", ({ messages, type }) => recordMessages(messages, type ?? "notify"));
  on("messaging-history.set", async ({ messages, chats, contacts }) => {
    store.transaction(() => {
      recordTitles(chats);
      recordContacts(contacts);
    });
    // History can be thousands of messages: write it in pieces and let other work run between.
    const total = messages?.length ?? 0;
    for (let start = 0; start < total; start += HISTORY_CHUNK) {
      if (detached) {
        return;
      }
      recordMessages(messages.slice(start, start + HISTORY_CHUNK), "history");
      await letOtherWorkRun();
    }
  });
  on("chats.upsert", recordTitles);
  on("chats.update", recordTitles);
  on("groups.upsert", recordTitles);
  on("groups.update", recordTitles);
  on("contacts.upsert", recordContacts);
  on("contacts.update", recordContacts);
  on("connection.update", (update) => {
    if (update?.connection === "open") {
      status.connected(account, true);
      scheduleGroupNames();
    } else if (update?.connection === "close") {
      status.connected(account, false);
      onClose();
    }
  });
  scheduleGroupNames();

  return function detach() {
    detached = true;
    clearTimeout(backfillTimer);
    for (const [event, listener] of subscriptions.splice(0)) {
      sock.ev.off?.(event, listener);
    }
  };
}
