// WhatsApp addresses ("JIDs"): <user>[:device]@<server>.

/** Drops the device suffix and unifies the legacy `c.us` server name. */
export function normalizeJid(jid) {
  if (typeof jid !== "string") {
    return "";
  }
  const at = jid.lastIndexOf("@");
  if (at < 0) {
    return jid;
  }
  const user = jid.slice(0, at).split(":")[0];
  const server = jid.slice(at + 1);
  return `${user}@${server === "c.us" ? "s.whatsapp.net" : server}`;
}

export function chatTypeOf(jid) {
  if (jid === "status@broadcast") {
    return "status";
  }
  if (jid.endsWith("@g.us")) {
    return "group";
  }
  if (jid.endsWith("@broadcast")) {
    return "broadcast";
  }
  if (jid.endsWith("@newsletter")) {
    return "newsletter";
  }
  return "dm";
}

/** E.164 phone number of a phone-number JID, else null (groups, `@lid` ids and channels). */
export function phoneFromJid(jid) {
  const normalized = normalizeJid(jid);
  if (!normalized.endsWith("@s.whatsapp.net")) {
    return null;
  }
  const user = normalized.slice(0, -"@s.whatsapp.net".length);
  return /^\d{5,20}$/.test(user) ? `+${user}` : null;
}

/** WhatsApp may address a contact by `@lid` and give the phone-number JID as the alternative. */
export function phoneFor(jid, alternativeJid) {
  return phoneFromJid(jid) ?? phoneFromJid(alternativeJid);
}
