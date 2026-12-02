// Finds the WhatsApp connection OpenClaw runs, attaches the recorder to its socket, and stays
// attached across reconnects and plugin reloads.
//
// OpenClaw 2026.8.1 and newer publish each WhatsApp connection as a channel runtime context.
// Versions 2026.4.15 to 2026.7.x keep them in a process-wide registry. Both give a controller
// whose `socketRef.current` is the live Baileys socket.
import path from "node:path";
import { createMediaQueue } from "./media-queue.js";
import { attachOfflineDrain } from "./offline-drain.js";
import { resolveDataDir, resolveSettings } from "./settings.js";
import { recordSocket } from "./socket-events.js";
import { createStatus } from "./status.js";
import { openStore } from "./store.js";

export const PLUGIN_ID = "wa-plugin-db";

const CHANNEL = "whatsapp";
const CAPABILITY = "connection-controller";
const LEGACY_REGISTRY = Symbol.for("openclaw.whatsapp.connectionControllerRegistry");
/** Marks on WhatsApp's objects, so that two copies of this plugin never record twice. */
const SOCKET_OWNER = Symbol.for("wa-plugin-db.socket-owner");
const REF_HOOK = Symbol.for("wa-plugin-db.ref-hook");

const DEFAULT_TIMING = {
  // Quick enough that OpenClaw 2026.4 to 2026.7, which publish nothing, lose no messages.
  pollMs: 2_000,
  mediaRetryMs: 10 * 60_000,
  heartbeatMs: 30_000,
  warnAfterMs: 3 * 60_000,
  backfillDelayMs: 5_000,
};

export function createRecorder({
  pluginConfig,
  logger,
  runtimeContexts,
  resolveStateDir,
  fetchImpl,
  timing,
}) {
  const settings = resolveSettings(pluginConfig);
  const times = { ...DEFAULT_TIMING, ...timing };
  // OpenClaw may load a plugin more than once. The copy whose service started last outranks
  // the others; a copy that never started only takes connections nobody else is recording. A
  // rank is the start time on the process's monotonic clock, so copies share nothing but the
  // clock (a tie keeps the current owner).
  let rank = 0n;
  const outranks = (other) => !other || rank > other.rank();
  const attached = new Map(); // socket -> { account, release }
  const controllers = new Map(); // controller -> { account, unhook }
  const closed = new WeakSet(); // sockets whose connection has ended
  let session = null; // { dataDir, store, status, media }
  let stateDir = null;
  let config = null;
  let unwatch = null;
  let timers = [];
  let everAttached = false;

  const reported = new Set();
  // Polling repeats a lasting problem every few seconds; log each one once.
  const report = (error) => {
    const message = error instanceof Error ? error.message : String(error);
    if (!reported.has(message)) {
      reported.add(message);
      logger.warn(`wa-plugin-db: ${message}`);
    }
  };
  const safely = (work) => {
    try {
      work();
    } catch (error) {
      report(error);
    }
  };
  const socketFor = (account) =>
    [...attached].find(([, entry]) => entry.account === account)?.[0] ?? null;

  function open() {
    if (session) {
      return session;
    }
    try {
      const dataDir = resolveDataDir(settings, stateDir ?? resolveStateDir?.());
      const store = openStore(path.join(dataDir, "wa.db"));
      const status = createStatus(dataDir);
      const media = createMediaQueue({
        store,
        dataDir,
        settings,
        logger,
        fetchImpl,
        socketFor,
        onResult: (saved) => status.file(saved),
      });
      session = { dataDir, store, status, media };
    } catch (error) {
      logger.error(`wa-plugin-db: cannot open the data folder: ${error?.message}`);
    }
    return session;
  }

  function attach(sock, account) {
    if (!sock?.ev?.on || attached.has(sock) || closed.has(sock)) {
      return;
    }
    const owner = sock[SOCKET_OWNER];
    if (!outranks(owner)) {
      return;
    }
    const current = open();
    if (!current) {
      return;
    }
    owner?.release();
    let detach = () => {};
    let stopDrain = () => {};
    const release = () => {
      if (!attached.delete(sock)) {
        return;
      }
      detach();
      stopDrain();
      if (sock[SOCKET_OWNER]?.release === release) {
        delete sock[SOCKET_OWNER];
      }
      current.status.detached(account);
    };
    attached.set(sock, { account, release });
    Object.defineProperty(sock, SOCKET_OWNER, {
      configurable: true,
      value: { rank: () => rank, release },
    });
    try {
      detach = recordSocket(sock, {
        account,
        store: current.store,
        media: current.media,
        status: current.status,
        settings,
        logger,
        backfillDelayMs: times.backfillDelayMs,
        onClose: () => {
          closed.add(sock);
          release();
        },
      });
      if (settings.offlineDrain) {
        stopDrain = attachOfflineDrain(sock, { logger });
      }
    } catch (error) {
      release();
      report(error);
      return;
    }
    everAttached = true;
    current.status.attached(account);
    logger.info(`wa-plugin-db: recording WhatsApp account "${account}" into ${current.dataDir}`);
    current.media.retry(account);
  }

  /**
   * Attaches at the moment OpenClaw stores a new socket (every reconnect), before anything has
   * been delivered on it. The published connection only follows a little later. Returns the
   * undo function, or null when nothing was installed.
   */
  function hook(controller, account) {
    const ref = controller.socketRef;
    if (!ref || typeof ref !== "object" || !outranks(ref[REF_HOOK])) {
      return null;
    }
    ref[REF_HOOK]?.restore();
    const property = Object.getOwnPropertyDescriptor(ref, "current");
    if (!property?.configurable || !("value" in property)) {
      return null;
    }
    let value = property.value;
    const restore = () => {
      if (ref[REF_HOOK]?.restore !== restore) {
        return;
      }
      Object.defineProperty(ref, "current", { ...property, value });
      delete ref[REF_HOOK];
    };
    Object.defineProperty(ref, "current", {
      configurable: true,
      enumerable: property.enumerable,
      get: () => value,
      set: (next) => {
        value = next;
        safely(() => attach(next, account));
      },
    });
    Object.defineProperty(ref, REF_HOOK, {
      configurable: true,
      value: { rank: () => rank, restore },
    });
    return restore;
  }

  const socketOf = (controller) =>
    controller.getCurrentSock?.() ?? controller.socketRef?.current ?? null;

  function adopt(controller, account) {
    if (!controller || typeof controller !== "object") {
      return;
    }
    if (!controllers.has(controller)) {
      // A restarted channel brings a new connection object; drop the account's old one.
      for (const [old, entry] of controllers) {
        if (entry.account === account) {
          entry.unhook();
          controllers.delete(old);
        }
      }
      controllers.set(controller, { account, unhook: () => {} });
    }
    const entry = controllers.get(controller);
    // Without the hook, recording still works; it only starts a moment later after reconnects.
    safely(() => {
      entry.unhook = hook(controller, account) ?? entry.unhook;
    });
    attach(socketOf(controller), account);
  }

  /** Subscribes to connections as OpenClaw publishes them. */
  function watch() {
    if (unwatch || typeof runtimeContexts?.watch !== "function") {
      return;
    }
    safely(() => {
      unwatch = runtimeContexts.watch({
        channelId: CHANNEL,
        capability: CAPABILITY,
        onEvent: (event) => {
          if (event?.type === "registered") {
            safely(() => adopt(event.context, event.key?.accountId || "default"));
          }
        },
      });
    });
  }

  /** Looks for connections that were published before this instance was listening. */
  function poll() {
    const accounts = new Set([
      "default",
      ...Object.keys(config?.channels?.whatsapp?.accounts ?? {}),
      ...[...controllers.values()].map((entry) => entry.account),
    ]);
    for (const accountId of accounts) {
      safely(() => {
        const query = { channelId: CHANNEL, accountId, capability: CAPABILITY };
        adopt(runtimeContexts?.get?.(query), accountId);
      });
    }
    globalThis[LEGACY_REGISTRY]?.controllers?.forEach((controller, accountId) => {
      safely(() => adopt(controller, accountId || "default"));
    });
    for (const [controller, { account }] of controllers) {
      safely(() => attach(socketOf(controller), account));
    }
  }

  function start(context) {
    rank = process.hrtime.bigint();
    stateDir = context?.stateDir ?? stateDir;
    config = context?.config ?? config;
    timers.forEach(clearInterval);
    timers = [];
    watch();
    const current = open();
    if (!current) {
      return;
    }
    current.status.running(true);
    poll();
    const every = (ms, work) => {
      const timer = setInterval(() => safely(work), ms);
      timer.unref?.();
      timers.push(timer);
    };
    every(times.pollMs, poll);
    every(times.mediaRetryMs, () => {
      for (const { account } of attached.values()) {
        current.media.retry(account);
      }
    });
    every(times.heartbeatMs, () => current.status.flush());
    let warned = false;
    every(times.warnAfterMs, () => {
      if (!everAttached && !warned) {
        warned = true;
        logger.warn(
          "wa-plugin-db: no WhatsApp connection yet. Check that WhatsApp is enabled and linked, then restart the gateway.",
        );
      }
    });
  }

  function stop() {
    timers.forEach(clearInterval);
    timers = [];
    unwatch?.();
    unwatch = null;
    for (const { unhook } of controllers.values()) {
      safely(unhook);
    }
    controllers.clear();
    // A release removes only its own entry, which a running map iteration allows.
    for (const { release } of attached.values()) {
      safely(release);
    }
    if (session) {
      session.media.stop();
      session.status.running(false);
      session.store.close();
      session = null;
    }
  }

  return { watch, start, stop, poll, session: () => session };
}
