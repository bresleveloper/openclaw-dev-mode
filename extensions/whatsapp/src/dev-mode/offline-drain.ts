// [dev-mode] FIX-13: drain WhatsApp's offline backlog in batches. NOT dev-mode gated: it is a
// reliability fix, like FIX-09 and FIX-11.
//
// What: after a (re)connect WhatsApp announces the messages that piled up while the gateway
// was away (`<ib><offline_preview>`) and delivers them in batches: one batch of stanzas per
// `offline_batch` request. Until it is asked again it HOLDS everything after the batch, live
// messages included. Baileys 7.0.0-rc14 answers the preview with ONE request for 100 stanzas
// and never asks again (baileys/lib/Socket/socket.js, the `CB:ib,,offline_preview` handler).
// This file keeps asking until the end-of-backlog node arrives, the logic of
// WhiskeySockets/Baileys PR #2926 (still open) as listeners on the socket, so node_modules
// stays untouched:
// - after every 100 stanzas that carry the `offline` attribute: request the next batch;
// - every 10 s from the preview on while the catch-up is unfinished, so a miscount costs
//   seconds, not a reconnect. No request at the preview itself: Baileys' own handler has
//   already sent the first one;
// - `<ib><offline>` (`CB:ib,,offline`) ends it: log, stop counting, clear the timer. A socket
//   close stops it too (every reconnect builds a new socket and so a new drain).
//
// Evidence (2026-12-01, live): with more than 100 stanzas waiting, the `<ib><offline>` node
// never arrives, Baileys' event buffer only auto-flushes after 30 s, and WhatsApp holds every
// later message, live ones included. Each reconnect then delivered just the next ~100, and
// after a long outage the account received nothing live. A dist hot patch with this logic
// drained the backlog on the VPS in seconds.
//
// Hook: extensions/whatsapp/src/session.ts, `createWaSocketInternal`, right after
// `socketRef.current = sock;`, for normal sockets only (directory sockets drop Baileys'
// offline listeners). `git grep -n "openclaw-dev-mode FIX-13"` lists the import and the call.
//
// Regression checklist after an upstream upgrade:
// - The hook is still the two marked lines in session.ts, directly after `socketRef.current
//   = sock;`, with no `await` between `makeWASocket(...)` and it (a frame arriving earlier
//   would not be counted).
// - Baileys still emits `frame` on `sock.ws` for every decoded frame and still calls
//   `CB:ib,,offline_preview` and `CB:ib,,offline` (socket.js). If `frame` goes away, only the
//   10 s timer is left: slower, still draining.
// - Stanzas from the offline queue still carry the `offline` attribute (`attrs.offline`).
// - Gateway log after a reconnect with a backlog: "requesting WhatsApp offline batch"
//   ({ reason }) once per batch, then one "WhatsApp offline catch-up finished". "WhatsApp
//   offline batch request failed" (warn) means a send was rejected; the next tick retries.
//   No "requesting" line after a reconnect with a backlog means the hook is gone or an event
//   name above changed.
// - Test: extensions/whatsapp/src/dev-mode/offline-drain.test.ts (its createWaSocket wiring
//   cases fail when the hook is missing).
//
// Removal: once the bundled Baileys keeps requesting `offline_batch` until `<ib><offline>`
// itself (PR #2926 merged and released; read the `offline_batch` and `offline_preview`
// handlers with `grep -n offline_batch baileys/lib/Socket/socket.js`: a frame counter or timer
// must request again, and `CB:ib,,offline` must stop it), delete this file, its test and the
// hook in session.ts. Running both would request every batch twice.

const OFFLINE_BATCH_SIZE = 100;
const OFFLINE_BATCH_RETRY_MS = 10_000;

export type WhatsAppOfflineBatchNode = {
  tag: "ib";
  attrs: Record<string, string>;
  content: Array<{ tag: "offline_batch"; attrs: { count: string } }>;
};

/** What the drain needs from a Baileys socket; the real `WASocket` satisfies it. */
export type WhatsAppOfflineDrainSocket = {
  ws: { on(event: string, listener: (arg: unknown) => void): unknown };
  ev: {
    on(event: "connection.update", listener: (update: { connection?: string }) => void): unknown;
  };
  sendNode(node: WhatsAppOfflineBatchNode): Promise<unknown>;
};

export type WhatsAppOfflineDrainLogger = {
  info(meta: Record<string, unknown>, message: string): unknown;
  warn(meta: Record<string, unknown>, message: string): unknown;
};

/** A decoded stanza from the offline queue: a node frame whose attrs carry `offline`. */
function isOfflineStanza(frame: unknown): boolean {
  if (!frame || typeof frame !== "object" || frame instanceof Uint8Array) {
    return false;
  }
  return (frame as { attrs?: { offline?: unknown } }).attrs?.offline !== undefined;
}

/** Asks WhatsApp for further offline batches until the catch-up ends. Never throws. */
export function attachWhatsAppOfflineDrain(
  sock: WhatsAppOfflineDrainSocket,
  logger: WhatsAppOfflineDrainLogger,
): void {
  let stanzas = 0;
  let finished = false;
  let timer: ReturnType<typeof setInterval> | undefined;

  const stop = () => {
    finished = true;
    if (timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };

  const requestBatch = (reason: string) => {
    if (finished) {
      return;
    }
    stanzas = 0;
    logger.info({ reason }, "requesting WhatsApp offline batch");
    const failed = (err: unknown) => {
      logger.warn(
        { error: err instanceof Error ? err.message : String(err) },
        "WhatsApp offline batch request failed",
      );
    };
    try {
      Promise.resolve(
        sock.sendNode({
          tag: "ib",
          attrs: {},
          content: [{ tag: "offline_batch", attrs: { count: String(OFFLINE_BATCH_SIZE) } }],
        }),
      ).catch(failed);
    } catch (err) {
      failed(err);
    }
  };

  // Best-effort like the history logger: a socket that cannot take listeners must never block
  // channel startup; it only loses the drain.
  try {
    sock.ws.on("frame", (frame) => {
      if (finished || !isOfflineStanza(frame)) {
        return;
      }
      stanzas += 1;
      if (stanzas >= OFFLINE_BATCH_SIZE) {
        requestBatch(`${OFFLINE_BATCH_SIZE} offline stanzas received`);
      }
    });

    sock.ws.on("CB:ib,,offline_preview", () => {
      if (finished || timer) {
        return;
      }
      timer = setInterval(
        () => requestBatch("offline catch-up not finished yet"),
        OFFLINE_BATCH_RETRY_MS,
      );
    });

    sock.ws.on("CB:ib,,offline", () => {
      logger.info({}, "WhatsApp offline catch-up finished");
      stop();
    });

    sock.ev.on("connection.update", (update) => {
      if (update?.connection === "close") {
        stop();
      }
    });
  } catch (err) {
    stop();
    logger.warn(
      { error: err instanceof Error ? err.message : String(err) },
      "WhatsApp offline drain not attached",
    );
  }
}
