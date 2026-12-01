import { EventEmitter } from "node:events";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { baileys, resetBaileysMocks } from "../test-helpers.js";
import {
  attachWhatsAppOfflineDrain,
  type WhatsAppOfflineBatchNode,
  type WhatsAppOfflineDrainLogger,
} from "./offline-drain.js";

const BATCH_REQUEST: WhatsAppOfflineBatchNode = {
  tag: "ib",
  attrs: {},
  content: [{ tag: "offline_batch", attrs: { count: "100" } }],
};
const PREVIEW = "CB:ib,,offline_preview";
const OFFLINE = "CB:ib,,offline";
const REQUESTING = "requesting WhatsApp offline batch";

function createFakeSocket() {
  return {
    ws: Object.assign(new EventEmitter(), { close: vi.fn<() => void>() }),
    ev: new EventEmitter(),
    sendNode: vi
      .fn<(node: WhatsAppOfflineBatchNode) => Promise<void>>()
      .mockResolvedValue(undefined),
  };
}

function createFakeLogger() {
  return {
    info: vi.fn<WhatsAppOfflineDrainLogger["info"]>(),
    warn: vi.fn<WhatsAppOfflineDrainLogger["warn"]>(),
  };
}

/** Stanzas as WhatsApp's offline queue delivers them: node frames with an `offline` attribute. */
function emitOfflineStanzas(ws: EventEmitter, count: number) {
  for (let i = 0; i < count; i += 1) {
    ws.emit("frame", { tag: "message", attrs: { id: `m${i}`, offline: String(i + 1) } });
  }
}

/** Frames the drain must not count: raw bytes, live stanzas, nodes without attrs. */
function emitOtherFrames(ws: EventEmitter, count: number) {
  // A typed array is never a node, even one that carries an `offline` attribute.
  const bytesWithOfflineAttr = Object.assign(new Uint8Array(4), { attrs: { offline: "1" } });
  for (let i = 0; i < count; i += 1) {
    ws.emit("frame", bytesWithOfflineAttr);
    ws.emit("frame", Buffer.from("raw"));
    ws.emit("frame", { tag: "message", attrs: { id: `live${i}` } });
    ws.emit("frame", { tag: "ib" });
  }
}

describe("attachWhatsAppOfflineDrain", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  function attach() {
    const sock = createFakeSocket();
    const logger = createFakeLogger();
    attachWhatsAppOfflineDrain(sock, logger);
    return { ...sock, logger };
  }

  it("sends nothing before a preview or an offline stanza", () => {
    const { ws, sendNode, logger } = attach();
    vi.advanceTimersByTime(60_000);
    emitOtherFrames(ws, 50);
    expect(sendNode).not.toHaveBeenCalled();
    expect(logger.info).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });

  it.each([
    [99, 0],
    [100, 1],
    [199, 1],
    [200, 2],
    [250, 2],
  ])("%i offline stanzas make %i batch requests", (stanzas, requests) => {
    const { ws, sendNode } = attach();
    emitOfflineStanzas(ws, stanzas);
    expect(sendNode.mock.calls).toStrictEqual(
      Array.from({ length: requests }, () => [BATCH_REQUEST]),
    );
  });

  it("logs each count-triggered request with its reason", () => {
    const { ws, logger } = attach();
    emitOfflineStanzas(ws, 100);
    expect(logger.info).toHaveBeenCalledTimes(1);
    expect(logger.info).toHaveBeenCalledWith(
      { reason: "100 offline stanzas received" },
      REQUESTING,
    );
  });

  it("counts neither raw frames nor stanzas without an offline attribute", () => {
    const { ws, sendNode } = attach();
    emitOfflineStanzas(ws, 99);
    emitOtherFrames(ws, 200);
    expect(sendNode).not.toHaveBeenCalled();
    emitOfflineStanzas(ws, 1);
    expect(sendNode).toHaveBeenCalledTimes(1);
  });

  it("starts a 10 s timer at the preview and requests a batch on every tick", () => {
    const { ws, sendNode, logger } = attach();
    ws.emit(PREVIEW, { tag: "ib", attrs: {} });
    // Baileys' own preview handler sent the first batch; the drain adds none of its own.
    expect(sendNode).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(1);
    vi.advanceTimersByTime(9_999);
    expect(sendNode).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(sendNode).toHaveBeenCalledTimes(1);
    expect(sendNode).toHaveBeenLastCalledWith(BATCH_REQUEST);
    expect(logger.info).toHaveBeenLastCalledWith(
      { reason: "offline catch-up not finished yet" },
      REQUESTING,
    );
    vi.advanceTimersByTime(20_000);
    expect(sendNode).toHaveBeenCalledTimes(3);
  });

  it("starts one timer however often the preview arrives", () => {
    const { ws, sendNode } = attach();
    ws.emit(PREVIEW, {});
    ws.emit(PREVIEW, {});
    expect(vi.getTimerCount()).toBe(1);
    vi.advanceTimersByTime(10_000);
    expect(sendNode).toHaveBeenCalledTimes(1);
  });

  it("restarts the stanza count after every request, whatever triggered it", () => {
    const { ws, sendNode } = attach();
    ws.emit(PREVIEW, {});
    emitOfflineStanzas(ws, 60);
    vi.advanceTimersByTime(10_000);
    expect(sendNode).toHaveBeenCalledTimes(1);
    emitOfflineStanzas(ws, 99);
    expect(sendNode).toHaveBeenCalledTimes(1);
    emitOfflineStanzas(ws, 1);
    expect(sendNode).toHaveBeenCalledTimes(2);
  });

  it("stops the timer and the counting when the offline node arrives", () => {
    const { ws, sendNode, logger } = attach();
    ws.emit(PREVIEW, {});
    vi.advanceTimersByTime(10_000);
    expect(sendNode).toHaveBeenCalledTimes(1);
    ws.emit(OFFLINE, { tag: "ib", attrs: {} });
    expect(logger.info).toHaveBeenLastCalledWith({}, "WhatsApp offline catch-up finished");
    expect(vi.getTimerCount()).toBe(0);
    vi.advanceTimersByTime(60_000);
    emitOfflineStanzas(ws, 300);
    expect(sendNode).toHaveBeenCalledTimes(1);
  });

  it("stops the timer and the counting when the connection closes", () => {
    const { ws, ev, sendNode } = attach();
    ws.emit(PREVIEW, {});
    vi.advanceTimersByTime(10_000);
    expect(sendNode).toHaveBeenCalledTimes(1);
    // Other connection updates leave the drain running.
    ev.emit("connection.update", { connection: "open" });
    ev.emit("connection.update", { receivedPendingNotifications: false });
    vi.advanceTimersByTime(10_000);
    expect(sendNode).toHaveBeenCalledTimes(2);
    ev.emit("connection.update", { connection: "close" });
    expect(vi.getTimerCount()).toBe(0);
    vi.advanceTimersByTime(60_000);
    emitOfflineStanzas(ws, 300);
    expect(sendNode).toHaveBeenCalledTimes(2);
  });

  it("starts no timer when the offline node came before the preview", () => {
    const { ws, sendNode } = attach();
    ws.emit(OFFLINE, {});
    ws.emit(PREVIEW, {});
    expect(vi.getTimerCount()).toBe(0);
    vi.advanceTimersByTime(60_000);
    expect(sendNode).not.toHaveBeenCalled();
  });

  it("warns about a rejected request and keeps draining", async () => {
    const { ws, sendNode, logger } = attach();
    sendNode.mockRejectedValueOnce(new Error("Connection Closed"));
    ws.emit(PREVIEW, {});
    await vi.advanceTimersByTimeAsync(10_000);
    expect(sendNode).toHaveBeenCalledTimes(1);
    expect(logger.warn).toHaveBeenCalledWith(
      { error: "Connection Closed" },
      "WhatsApp offline batch request failed",
    );
    await vi.advanceTimersByTimeAsync(10_000);
    expect(sendNode).toHaveBeenCalledTimes(2);
    expect(logger.warn).toHaveBeenCalledTimes(1);
  });

  it("does not throw when sendNode throws synchronously", () => {
    const { ws, sendNode, logger } = attach();
    sendNode.mockImplementationOnce(() => {
      throw new Error("encode failed");
    });
    expect(() => emitOfflineStanzas(ws, 100)).not.toThrow();
    expect(logger.warn).toHaveBeenCalledWith(
      { error: "encode failed" },
      "WhatsApp offline batch request failed",
    );
  });
});

// FIX-13 hook in session.ts: with the real createWaSocket on Baileys' mocked runtime, a normal
// socket gets the drain and a directory socket does not. Without the hook these cases fail.
describe("createWaSocket wiring (FIX-13 hook)", () => {
  let createWaSocket: typeof import("../session.js").createWaSocket;
  let createWaDirectorySocket: typeof import("../session.js").createWaDirectorySocket;
  let authDir: string;

  beforeAll(async () => {
    ({ createWaSocket, createWaDirectorySocket } = await import("../session.js"));
  });

  beforeEach(() => {
    // Dev-mode would attach the history logger, which opens a SQLite file under $HOME.
    vi.stubEnv("OPENCLAW_DEV_MODE", "");
    // Only the drain's interval is faked: the socket setup needs real fs and promise timing.
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval"] });
    resetBaileysMocks();
    authDir = fs.mkdtempSync(path.join(os.tmpdir(), "openclaw-wa-offline-drain-"));
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
    fs.rmSync(authDir, { recursive: true, force: true });
  });

  function mockNextSocket() {
    const sock = createFakeSocket();
    vi.mocked(baileys.makeWASocket).mockImplementationOnce(() => sock as never);
    return sock;
  }

  it("attaches the drain to a normal socket", async () => {
    const sock = mockNextSocket();
    await createWaSocket(false, false, { authDir });
    sock.ws.emit(PREVIEW, { tag: "ib", attrs: {} });
    emitOfflineStanzas(sock.ws, 100);
    expect(sock.sendNode).toHaveBeenCalledTimes(1);
    expect(sock.sendNode).toHaveBeenCalledWith(BATCH_REQUEST);
    vi.advanceTimersByTime(10_000);
    expect(sock.sendNode).toHaveBeenCalledTimes(2);
    sock.ev.emit("connection.update", { connection: "close" });
    expect(vi.getTimerCount()).toBe(0);
  });

  it("leaves directory sockets alone", async () => {
    const sock = mockNextSocket();
    await createWaDirectorySocket(authDir);
    sock.ws.emit(PREVIEW, { tag: "ib", attrs: {} });
    emitOfflineStanzas(sock.ws, 200);
    vi.advanceTimersByTime(60_000);
    expect(sock.sendNode).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe("attachWhatsAppOfflineDrain on a socket without listeners", () => {
  it("warns instead of throwing, so channel startup goes on", () => {
    const logger = { info: vi.fn(), warn: vi.fn() } satisfies WhatsAppOfflineDrainLogger;
    const sock = {
      ws: {
        on: () => {
          throw new Error("ws.on is unavailable");
        },
      },
      ev: { on: vi.fn() },
      sendNode: vi.fn<(node: WhatsAppOfflineBatchNode) => Promise<void>>(),
    };
    expect(() => attachWhatsAppOfflineDrain(sock, logger)).not.toThrow();
    expect(logger.warn).toHaveBeenCalledWith(
      { error: "ws.on is unavailable" },
      "WhatsApp offline drain not attached",
    );
    expect(sock.sendNode).not.toHaveBeenCalled();
  });
});
