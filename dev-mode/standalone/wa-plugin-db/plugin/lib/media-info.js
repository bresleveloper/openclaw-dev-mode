// Which part of a message is a file, what is needed to download it, and where it goes on disk.
import path from "node:path";
import { toBase64, toNumber } from "./values.js";

const MEDIA_FIELDS = [
  ["imageMessage", "image"],
  ["videoMessage", "video"],
  ["ptvMessage", "video"],
  ["audioMessage", "audio"],
  ["documentMessage", "document"],
  ["stickerMessage", "sticker"],
];

const FOLDERS = {
  image: "images",
  video: "videos",
  audio: "audio",
  voice: "voice",
  document: "documents",
  sticker: "stickers",
};

const FALLBACK_EXTENSIONS = {
  image: "jpg",
  video: "mp4",
  audio: "ogg",
  voice: "ogg",
  document: "bin",
  sticker: "webp",
};

const MIME_EXTENSIONS = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "video/mp4": "mp4",
  "video/3gpp": "3gp",
  "video/quicktime": "mov",
  "audio/ogg": "ogg",
  "audio/mpeg": "mp3",
  "audio/mp4": "m4a",
  "audio/aac": "aac",
  "audio/amr": "amr",
  "audio/wav": "wav",
  "application/pdf": "pdf",
  "application/zip": "zip",
  "application/json": "json",
  "text/plain": "txt",
  "text/csv": "csv",
  "text/vcard": "vcf",
  "application/msword": "doc",
  "application/vnd.ms-excel": "xls",
  "application/vnd.ms-powerpoint": "ppt",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "xlsx",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": "pptx",
  "application/vnd.android.package-archive": "apk",
};

/** The file inside a message (also inside templates, buttons and product cards), or null. */
export function findMedia(content) {
  const product = content?.productMessage?.product;
  const holders = [
    content,
    content?.templateMessage?.hydratedTemplate,
    content?.templateMessage?.hydratedFourRowTemplate,
    content?.buttonsMessage,
    content?.interactiveMessage?.header,
    product && { imageMessage: product.productImage },
  ];
  for (const holder of holders) {
    for (const [field, kind] of MEDIA_FIELDS) {
      const node = holder?.[field];
      if (node) {
        return { kind: field === "audioMessage" && node.ptt ? "voice" : kind, field, node };
      }
    }
  }
  return null;
}

/** The download facts of a media part, as plain JSON values. */
export function mediaDetails({ field, node }) {
  return {
    field,
    mimetype: node.mimetype || null,
    fileName: node.fileName || (field === "documentMessage" ? node.title || null : null),
    size: toNumber(node.fileLength),
    seconds: toNumber(node.seconds) || null,
    url: node.url || null,
    directPath: node.directPath || null,
    mediaKey: toBase64(node.mediaKey),
    fileSha256: toBase64(node.fileSha256),
    fileEncSha256: toBase64(node.fileEncSha256),
  };
}

/** A file name part that is safe on Windows, macOS and Linux. Letters of any language stay. */
export function safeName(text, maxBytes) {
  const cleaned = String(text ?? "")
    .normalize("NFC")
    .replace(/[\p{Cc}‎‏‪-‮⁦-⁩<>:"/\\|?*]+/gu, "_")
    .replace(/^[\s._]+/u, "");
  let name = "";
  let bytes = 0;
  for (const character of cleaned) {
    bytes += Buffer.byteLength(character);
    if (bytes > maxBytes) {
      break;
    }
    name += character;
  }
  return name.replace(/[\s.]+$/u, "");
}

const EXTENSION = /\.([A-Za-z0-9]{1,10})$/;

function extensionFor(fileName, mimetype, kind) {
  const own = EXTENSION.exec(fileName ?? "")?.[1];
  if (own) {
    return own.toLowerCase();
  }
  const type = String(mimetype ?? "")
    .split(";")[0]
    .trim()
    .toLowerCase();
  return MIME_EXTENSIONS[type] ?? FALLBACK_EXTENSIONS[kind] ?? "bin";
}

function localStamp(seconds) {
  const date = new Date(seconds * 1000);
  const two = (value) => String(value).padStart(2, "0");
  const day = `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
  return `${day}_${two(date.getHours())}-${two(date.getMinutes())}-${two(date.getSeconds())}`;
}

/**
 * Path of a media file relative to the data folder, with forward slashes:
 * `media/[account/]<kind>/<time>_<chat>_<message id>[_<original name>].<extension>`.
 */
export function mediaPath({ account, kind, timestamp, jid, phone, id, fileName, mimetype }) {
  const chat = safeName(phone ? phone.slice(1) : jid.split("@")[0], 40) || "chat";
  const parts = [localStamp(timestamp), chat, safeName(id, 64) || "message"];
  const original = safeName((fileName ?? "").replace(EXTENSION, ""), 80);
  if (original) {
    parts.push(original);
  }
  const accountFolder = account === "default" ? "" : safeName(account, 40);
  return path.posix.join(
    "media",
    accountFolder,
    FOLDERS[kind] ?? "files",
    `${parts.join("_")}.${extensionFor(fileName, mimetype, kind)}`,
  );
}
