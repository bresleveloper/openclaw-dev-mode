// Downloads queued files in the background, a few at a time, and records the outcome.
import path from "node:path";
import { downloadMedia } from "./media-download.js";
import { mediaPath } from "./media-info.js";

export const MAX_ATTEMPTS = 5;
const REUPLOAD_TIMEOUT_MS = 30_000;

function withTimeout(promise, ms, message) {
  let timer;
  const timeout = new Promise((_resolve, reject) => {
    timer = setTimeout(() => reject(new Error(message)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

export function createMediaQueue({
  store,
  dataDir,
  settings,
  logger,
  fetchImpl,
  socketFor,
  onResult,
  concurrency = 2,
  reuploadTimeoutMs = REUPLOAD_TIMEOUT_MS,
}) {
  const queued = new Set();
  const waiting = [];
  const idleWaiters = [];
  const stop = new AbortController();
  let active = 0;

  const keyOf = (job) => `${job.account}\n${job.jid}\n${job.id}`;

  /**
   * WhatsApp deletes old files from its servers. The linked phone can upload one again; this
   * asks it to and returns the new download address.
   */
  async function requestReupload(account, key, details) {
    const sock = socketFor(account);
    if (typeof sock?.updateMediaMessage !== "function" || !details.mediaKey) {
      throw new Error("file is no longer on WhatsApp's servers and cannot be requested now");
    }
    const field = details.field === "ptvMessage" ? "videoMessage" : details.field;
    const node = {
      url: details.url,
      directPath: details.directPath,
      mediaKey: Buffer.from(details.mediaKey, "base64"),
    };
    const updated = await withTimeout(
      sock.updateMediaMessage({ key, message: { [field]: node } }),
      reuploadTimeoutMs,
      "the phone did not upload the file again",
    );
    const fresh = updated.message[field];
    return { ...details, url: fresh.url, directPath: fresh.directPath };
  }

  async function run(job) {
    const row = store.mediaRow(job.account, job.jid, job.id);
    if (!row || (row.media_status !== "pending" && row.media_status !== "failed")) {
      return;
    }
    const { key, ...details } = JSON.parse(row.media_info);
    const relative = mediaPath({
      account: row.account,
      kind: row.type,
      timestamp: row.timestamp,
      jid: row.jid,
      phone: row.phone_e164,
      id: row.id,
      fileName: row.media_name,
      mimetype: row.media_mime,
    });
    const attempt = (source) =>
      downloadMedia({
        details: source,
        destination: path.join(dataDir, ...relative.split("/")),
        fetchImpl,
        maxBytes: settings.maxMediaBytes,
        signal: stop.signal,
      });
    try {
      let result;
      try {
        result = await attempt(details);
      } catch (error) {
        if (error.status !== 404 && error.status !== 410) {
          throw error;
        }
        // A re-upload goes through the user's phone: never ask for a pile of old history files.
        if (row.source === "history") {
          store.mediaUnavailable(job, "file is no longer on WhatsApp's servers");
          return;
        }
        const fresh = await requestReupload(row.account, key, details);
        store.setMediaInfo(job, JSON.stringify({ ...fresh, key }));
        result = await attempt(fresh);
      }
      if (!stop.signal.aborted) {
        store.mediaSaved(job, relative, result.bytes);
        onResult?.(true);
      }
    } catch (error) {
      if (!stop.signal.aborted) {
        const message = error instanceof Error ? error.message : String(error);
        store.mediaFailed(job, message);
        onResult?.(false);
        logger.warn(`wa-plugin-db: could not save file of message ${job.id}: ${message}`);
      }
    }
  }

  function pump() {
    while (!stop.signal.aborted && active < concurrency && waiting.length > 0) {
      const job = waiting.shift();
      active += 1;
      run(job)
        .catch((error) => logger.warn(`wa-plugin-db: media job failed: ${error?.message}`))
        .finally(() => {
          active -= 1;
          queued.delete(keyOf(job));
          pump();
        });
    }
    if (active === 0 && waiting.length === 0) {
      for (const resolve of idleWaiters.splice(0)) {
        resolve();
      }
    }
  }

  function enqueue(job) {
    const key = keyOf(job);
    if (stop.signal.aborted || queued.has(key)) {
      return;
    }
    queued.add(key);
    waiting.push(job);
    // Start after the caller has finished its own work (and its database transaction).
    queueMicrotask(pump);
  }

  return {
    enqueue,
    /** Queues the account's files that are not saved yet, including earlier failures. */
    retry(account) {
      for (const row of store.unsavedMedia(account, MAX_ATTEMPTS, 500)) {
        enqueue({ account, jid: row.jid, id: row.id });
      }
    },
    idle() {
      return new Promise((resolve) => {
        idleWaiters.push(resolve);
        queueMicrotask(pump);
      });
    },
    stop() {
      stop.abort(new Error("recorder stopped"));
      waiting.length = 0;
    },
  };
}
