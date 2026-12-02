// Downloads one WhatsApp media file and decrypts it, streaming to disk.
//
// WhatsApp's scheme (the one Baileys implements): the message carries a 32-byte media key.
// HKDF-SHA256 expands it to an IV, an AES-256-CBC key and an HMAC key. The file on the server is
// the ciphertext followed by the first 10 bytes of HMAC-SHA256(IV + ciphertext).
import { createDecipheriv, createHash, createHmac, hkdfSync, timingSafeEqual } from "node:crypto";
import { mkdir, open, rename, rm } from "node:fs/promises";
import path from "node:path";

const KEY_LABELS = {
  imageMessage: "Image",
  videoMessage: "Video",
  ptvMessage: "Video",
  audioMessage: "Audio",
  documentMessage: "Document",
  stickerMessage: "Image",
};
const MAC_BYTES = 10;
const MAX_REDIRECTS = 3;

export class MediaError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "MediaError";
    this.status = status;
  }
}

export function deriveKeys(mediaKey, field) {
  const info = `WhatsApp ${KEY_LABELS[field] ?? "Document"} Keys`;
  const bytes = Buffer.from(hkdfSync("sha256", mediaKey, Buffer.alloc(0), info, 112));
  return {
    iv: bytes.subarray(0, 16),
    cipherKey: bytes.subarray(16, 48),
    macKey: bytes.subarray(48, 80),
  };
}

function createDecryptor(mediaKey, field) {
  const { iv, cipherKey, macKey } = deriveKeys(mediaKey, field);
  const decipher = createDecipheriv("aes-256-cbc", cipherKey, iv);
  const mac = createHmac("sha256", macKey).update(iv);
  // The last 10 bytes of the stream are the MAC, so always hold that many back.
  let held = Buffer.alloc(0);
  return {
    update(chunk) {
      const data = Buffer.concat([held, chunk]);
      const split = Math.max(0, data.length - MAC_BYTES);
      held = data.subarray(split);
      const body = data.subarray(0, split);
      mac.update(body);
      return decipher.update(body);
    },
    finish() {
      const expected = mac.digest().subarray(0, MAC_BYTES);
      if (held.length !== MAC_BYTES || !timingSafeEqual(expected, held)) {
        throw new MediaError("downloaded file failed its integrity check");
      }
      return decipher.final();
    },
  };
}

function isWhatsAppHost(hostname) {
  return hostname.endsWith(".whatsapp.net");
}

export function mediaUrl({ url, directPath }) {
  if (!directPath) {
    return url || null;
  }
  const own = URL.canParse(url ?? "") ? new URL(url).hostname : "";
  const host = isWhatsAppHost(own) ? own : "mmg.whatsapp.net";
  return `https://${host}${directPath.startsWith("/") ? "" : "/"}${directPath}`;
}

/** Fetches from WhatsApp's media servers only, whatever address a message claims. */
async function fetchFromWhatsApp(address, fetchImpl, signal) {
  let target = new URL(address);
  for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
    if (target.protocol !== "https:" || !isWhatsAppHost(target.hostname)) {
      throw new MediaError(`refusing to download from ${target.host}`);
    }
    const response = await fetchImpl(target, {
      headers: { Origin: "https://web.whatsapp.com" },
      redirect: "manual",
      signal,
    });
    const location = response.headers.get("location");
    if (response.status >= 300 && response.status < 400 && location) {
      await response.body?.cancel();
      target = new URL(location, target);
      continue;
    }
    if (!response.ok || !response.body) {
      await response.body?.cancel();
      throw new MediaError(`download failed with HTTP ${response.status}`, response.status);
    }
    return response;
  }
  throw new MediaError("too many redirects");
}

/**
 * Saves the file described by `details` to `destination` and returns its size. The destination
 * appears only when the file is complete and verified.
 */
export async function downloadMedia({
  details,
  destination,
  fetchImpl = globalThis.fetch,
  maxBytes = 0,
  idleMs = 60_000,
  signal,
}) {
  const address = mediaUrl(details);
  if (!address) {
    throw new MediaError("message has no download address");
  }
  const stalled = new AbortController();
  const idle = setTimeout(() => stalled.abort(new MediaError("download stalled")), idleMs);
  const abort = signal ? AbortSignal.any([signal, stalled.signal]) : stalled.signal;
  const partial = `${destination}.part`;
  let file = null;
  try {
    const response = await fetchFromWhatsApp(address, fetchImpl, abort);
    await mkdir(path.dirname(destination), { recursive: true });
    file = await open(partial, "w");
    // Channel ("newsletter") media is not encrypted and has no media key.
    const decryptor = details.mediaKey
      ? createDecryptor(Buffer.from(details.mediaKey, "base64"), details.field)
      : null;
    const checksum = createHash("sha256");
    let bytes = 0;
    const save = async (chunk) => {
      bytes += chunk.length;
      if (maxBytes > 0 && bytes > maxBytes) {
        throw new MediaError("larger than maxMediaMB");
      }
      checksum.update(chunk);
      await file.writeFile(chunk);
    };
    for await (const chunk of response.body) {
      idle.refresh();
      await save(decryptor ? decryptor.update(chunk) : Buffer.from(chunk));
    }
    if (decryptor) {
      await save(decryptor.finish());
    }
    if (details.fileSha256 && checksum.digest("base64") !== details.fileSha256) {
      throw new MediaError("downloaded file does not match its checksum");
    }
    await file.close();
    file = null;
    await rename(partial, destination);
    return { bytes };
  } finally {
    clearTimeout(idle);
    await file?.close();
    await rm(partial, { force: true });
  }
}
