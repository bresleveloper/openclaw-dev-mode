// After a reconnect WhatsApp delivers the messages that piled up in batches of 100, and holds
// everything else, live messages included, until it is asked for the next batch. The WhatsApp
// library OpenClaw ships (Baileys 7.0.0-rc14) asks only once, so more than 100 waiting messages
// can stop all incoming traffic. This asks for the next batch only when delivery stalls, so it
// stays quiet wherever the library or OpenClaw already handles it.
const BATCH_SIZE = 100;

/** A message from the offline queue: a decoded frame with the `offline` attribute. */
function isOfflineStanza(frame) {
  return !(frame instanceof Uint8Array) && frame?.attrs?.offline !== undefined;
}

export function attachOfflineDrain(sock, options) {
  const { logger, idleMs = 5_000, tickMs = 1_000, maxUnanswered = 6 } = options;
  const socket = sock?.ws;
  if (typeof socket?.on !== "function" || typeof sock.sendNode !== "function") {
    return () => {};
  }
  let timer = null;
  let finished = false;
  let sawBacklog = false;
  let lastProgress = 0;
  let unanswered = 0;

  const finish = () => {
    finished = true;
    clearInterval(timer);
  };

  const failed = (error) => {
    logger.warn(`wa-plugin-db: could not ask for more offline messages: ${error?.message}`);
  };

  const tick = () => {
    if (finished || Date.now() - lastProgress < idleMs) {
      return;
    }
    // Attached mid-way with no sign of a backlog since: the catch-up was already over.
    const nothingPending = !sawBacklog && !sock.ev?.isBuffering?.();
    if (nothingPending || unanswered >= maxUnanswered) {
      finish();
      return;
    }
    unanswered += 1;
    lastProgress = Date.now();
    logger.info("wa-plugin-db: offline delivery stalled, asking WhatsApp for the next batch");
    const request = {
      tag: "ib",
      attrs: {},
      content: [{ tag: "offline_batch", attrs: { count: String(BATCH_SIZE) } }],
    };
    try {
      Promise.resolve(sock.sendNode(request)).catch(failed);
    } catch (error) {
      failed(error);
    }
  };

  const watch = () => {
    if (finished || timer) {
      return;
    }
    lastProgress = Date.now();
    timer = setInterval(tick, tickMs);
    timer.unref?.();
  };

  const onFrame = (frame) => {
    if (finished || !isOfflineStanza(frame)) {
      return;
    }
    watch();
    sawBacklog = true;
    unanswered = 0;
    lastProgress = Date.now();
  };
  const onPreview = () => {
    watch();
    sawBacklog = true;
  };
  const onConnection = (update) => {
    if (update?.connection === "close") {
      finish();
    }
  };

  socket.on("frame", onFrame);
  socket.on("CB:ib,,offline_preview", onPreview);
  socket.on("CB:ib,,offline", finish);
  sock.ev?.on?.("connection.update", onConnection);
  // The library holds events back while the catch-up runs; that shows a backlog whose first
  // frames arrived before this was attached.
  if (sock.ev?.isBuffering?.()) {
    watch();
  }

  return function detach() {
    finish();
    socket.off?.("frame", onFrame);
    socket.off?.("CB:ib,,offline_preview", onPreview);
    socket.off?.("CB:ib,,offline", finish);
    sock.ev?.off?.("connection.update", onConnection);
  };
}
