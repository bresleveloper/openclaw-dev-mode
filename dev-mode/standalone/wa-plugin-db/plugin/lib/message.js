// Turns one WhatsApp message (a Baileys `WAMessage`) into the fields the database stores.
import { chatTypeOf, normalizeJid, phoneFor, phoneFromJid } from "./jid.js";
import { findMedia } from "./media-info.js";
import { toNumber } from "./values.js";

/** WhatsApp's numeric system-message codes (`messageStubType`) worth naming. */
const STUB_NAMES = {
  1: "REVOKE",
  2: "CIPHERTEXT",
  20: "GROUP_CREATE",
  21: "GROUP_CHANGE_SUBJECT",
  22: "GROUP_CHANGE_ICON",
  23: "GROUP_CHANGE_INVITE_LINK",
  24: "GROUP_CHANGE_DESCRIPTION",
  25: "GROUP_CHANGE_RESTRICT",
  26: "GROUP_CHANGE_ANNOUNCE",
  27: "GROUP_PARTICIPANT_ADD",
  28: "GROUP_PARTICIPANT_REMOVE",
  29: "GROUP_PARTICIPANT_PROMOTE",
  30: "GROUP_PARTICIPANT_DEMOTE",
  31: "GROUP_PARTICIPANT_INVITE",
  32: "GROUP_PARTICIPANT_LEAVE",
  33: "GROUP_PARTICIPANT_CHANGE_NUMBER",
  39: "E2E_ENCRYPTED",
  40: "CALL_MISSED_VOICE",
  41: "CALL_MISSED_VIDEO",
  45: "CALL_MISSED_GROUP_VOICE",
  46: "CALL_MISSED_GROUP_VIDEO",
  72: "CHANGE_EPHEMERAL_SETTING",
  140: "GROUP_PARTICIPANT_ACCEPT",
};

/** Content fields that carry keys and metadata only, never a message of their own. */
const METADATA_FIELDS = new Set(["messageContextInfo", "senderKeyDistributionMessage"]);

/**
 * Removes envelope types (disappearing, view-once, edited, document-with-caption, ...): each is
 * a field whose value holds the real content under `.message`.
 */
export function unwrapContent(message) {
  let content = message;
  for (let depth = 0; content && depth < 6; depth += 1) {
    const envelope = Object.keys(content).find(
      (key) => content[key] && typeof content[key].message === "object" && content[key].message,
    );
    if (!envelope) {
      break;
    }
    content = content[envelope].message;
  }
  return content ?? null;
}

function isEnum(value, number, name) {
  return value === number || value === name;
}

function firstText(...values) {
  return values.find((value) => typeof value === "string" && value !== "") ?? null;
}

/** The human-readable text of a message, from whichever content type carries one. */
export function textOf(content) {
  if (!content) {
    return null;
  }
  const template =
    content.templateMessage?.hydratedTemplate ?? content.templateMessage?.hydratedFourRowTemplate;
  return firstText(
    content.conversation,
    content.extendedTextMessage?.text,
    content.imageMessage?.caption,
    content.videoMessage?.caption,
    content.ptvMessage?.caption,
    content.documentMessage?.caption,
    content.buttonsResponseMessage?.selectedDisplayText,
    content.listResponseMessage?.title,
    content.listResponseMessage?.singleSelectReply?.selectedRowId,
    content.templateButtonReplyMessage?.selectedDisplayText,
    content.interactiveResponseMessage?.body?.text,
    template?.hydratedContentText,
    template?.imageMessage?.caption,
    content.buttonsMessage?.contentText,
    content.listMessage?.description,
    content.listMessage?.title,
    content.interactiveMessage?.body?.text,
    content.productMessage?.body,
    content.productMessage?.product?.title,
    content.groupInviteMessage?.caption,
    content.groupInviteMessage?.groupName,
    content.eventMessage?.name,
    content.liveLocationMessage?.caption,
  );
}

function describeProtocol(protocol) {
  // REVOKE is the protobuf default (0), so a decoded message may not list the field at all.
  const type = protocol.type ?? 0;
  const target = protocol.key?.id ?? null;
  if (isEnum(type, 0, "REVOKE") && target) {
    return { type: "delete", body: null, targetId: target };
  }
  if (isEnum(type, 14, "MESSAGE_EDIT") && target) {
    return { type: "edit", body: textOf(unwrapContent(protocol.editedMessage)), targetId: target };
  }
  if (isEnum(type, 3, "EPHEMERAL_SETTING")) {
    const seconds = toNumber(protocol.ephemeralExpiration) ?? 0;
    return { type: "system", body: `disappearing messages: ${seconds} seconds` };
  }
  // Everything else is device-to-device bookkeeping (key shares, history notices, ...).
  return null;
}

function describeLocation(location) {
  const latitude = location.degreesLatitude;
  const longitude = location.degreesLongitude;
  const coordinates =
    typeof latitude === "number" && typeof longitude === "number"
      ? `(${latitude}, ${longitude})`
      : "";
  return [location.name, location.address, location.caption, coordinates].filter(Boolean).join(" ");
}

function describeContacts(contacts) {
  return contacts
    .map((contact) => [contact?.displayName, contact?.vcard].filter(Boolean).join("\n"))
    .join("\n\n");
}

function describeContent(content) {
  if (content.protocolMessage) {
    return describeProtocol(content.protocolMessage);
  }
  if (content.reactionMessage) {
    // An empty text means the reaction was removed.
    const reaction = content.reactionMessage;
    return { type: "reaction", body: reaction.text ?? "", targetId: reaction.key?.id ?? null };
  }
  if (content.encReactionMessage) {
    const target = content.encReactionMessage.targetMessageKey?.id ?? null;
    return { type: "reaction", body: null, targetId: target };
  }
  if (content.secretEncryptedMessage) {
    const secret = content.secretEncryptedMessage;
    const isEdit = isEnum(secret.secretEncType, 2, "MESSAGE_EDIT");
    return {
      type: isEdit ? "edit" : "other",
      body: null,
      targetId: secret.targetMessageKey?.id ?? null,
    };
  }
  if (content.pollUpdateMessage) {
    const target = content.pollUpdateMessage.pollCreationMessageKey?.id ?? null;
    return { type: "vote", body: null, targetId: target };
  }
  if (content.pinInChatMessage) {
    const target = content.pinInChatMessage.key?.id ?? null;
    return { type: "system", body: "pinned or unpinned a message", targetId: target };
  }
  if (content.keepInChatMessage) {
    const target = content.keepInChatMessage.key?.id ?? null;
    return { type: "system", body: "kept or un-kept a disappearing message", targetId: target };
  }

  const media = findMedia(content);
  if (media) {
    return { type: media.kind, body: textOf(content), media };
  }
  const location = content.locationMessage ?? content.liveLocationMessage;
  if (location) {
    return { type: "location", body: describeLocation(location) };
  }
  if (content.contactMessage || content.contactsArrayMessage) {
    const contacts = content.contactsArrayMessage?.contacts ?? [content.contactMessage];
    return { type: "contact", body: describeContacts(contacts) };
  }
  const pollKey = Object.keys(content).find((key) => /^pollCreationMessage(V\d+)?$/.test(key));
  if (pollKey && content[pollKey]) {
    const poll = content[pollKey];
    const options = (poll.options ?? []).map((option) => `- ${option?.optionName ?? ""}`);
    return { type: "poll", body: [poll.name ?? "", ...options].join("\n") };
  }
  if (content.albumMessage) {
    const images = content.albumMessage.expectedImageCount ?? 0;
    const videos = content.albumMessage.expectedVideoCount ?? 0;
    return { type: "other", body: `album: ${images} images, ${videos} videos` };
  }

  const body = textOf(content);
  const isPlainText = Boolean(
    content.conversation ||
    content.extendedTextMessage ||
    content.buttonsResponseMessage ||
    content.listResponseMessage ||
    content.templateButtonReplyMessage ||
    content.interactiveResponseMessage,
  );
  return { type: isPlainText ? "text" : "other", body };
}

function describeStub(stubType, parameters) {
  const name =
    typeof stubType === "number" ? (STUB_NAMES[stubType] ?? `STUB_${stubType}`) : stubType;
  if (name === "CIPHERTEXT") {
    // WhatsApp could not decrypt it yet; a later retry replaces this row with the real message.
    return { type: "undecrypted", body: null };
  }
  if (name === "REVOKE") {
    return { type: "delete", body: null };
  }
  const named = name === "GROUP_CREATE" || name === "GROUP_CHANGE_SUBJECT";
  return {
    type: "system",
    body: [name, ...parameters].join(" "),
    groupSubject: named ? (parameters[0] ?? null) : null,
  };
}

function quotedIdOf(content) {
  for (const value of Object.values(content)) {
    const id = value?.contextInfo?.stanzaId;
    if (id) {
      return id;
    }
  }
  return null;
}

/** The record for one message, or null for traffic that is not a message (key exchange, ...). */
export function describeMessage(message, { selfJid = "", now = Date.now } = {}) {
  const key = message?.key;
  if (!key?.remoteJid || !key.id) {
    return null;
  }
  const content = unwrapContent(message.message);
  const hasContent =
    content !== null &&
    Object.keys(content).some((field) => !METADATA_FIELDS.has(field) && content[field] != null);
  const stub = message.messageStubType;
  let described = null;
  if (hasContent) {
    described = describeContent(content);
    if (described) {
      described.quotedId = quotedIdOf(content);
    }
  } else if (stub && stub !== "UNKNOWN") {
    described = describeStub(stub, message.messageStubParameters ?? []);
  }
  if (!described) {
    return null;
  }

  const jid = normalizeJid(key.remoteJid);
  const chatType = chatTypeOf(jid);
  const fromMe = key.fromMe === true;
  const participant = key.participant || message.participant || "";
  const sender = fromMe
    ? selfJid || normalizeJid(participant) || jid
    : normalizeJid(participant || key.remoteJid);
  const senderPhone = fromMe
    ? phoneFromJid(selfJid)
    : phoneFor(sender, participant ? key.participantAlt : key.remoteJidAlt);
  return {
    jid,
    id: key.id,
    fromMe,
    sender,
    senderPhone,
    pushName: message.pushName || null,
    timestamp: toNumber(message.messageTimestamp) || Math.floor(now() / 1000),
    chatType,
    phone: chatType === "dm" ? phoneFor(jid, key.remoteJidAlt) : null,
    type: described.type,
    body: described.body ?? null,
    quotedId: described.quotedId ?? null,
    targetId: described.targetId ?? null,
    media: described.media ?? null,
    groupSubject: described.groupSubject ?? null,
  };
}

/**
 * The raw message as JSON, bytes as base64. Group encryption keys (`senderKeyDistributionMessage`)
 * are not part of what was said and stay out.
 */
export function toRawJson(message) {
  return JSON.stringify(message, (key, value) => {
    if (key === "senderKeyDistributionMessage") {
      return undefined;
    }
    if (typeof value === "bigint") {
      return value.toString();
    }
    if (value?.type === "Buffer" && Array.isArray(value.data)) {
      return Buffer.from(value.data).toString("base64");
    }
    if (value instanceof Uint8Array) {
      return Buffer.from(value).toString("base64");
    }
    return value;
  });
}
