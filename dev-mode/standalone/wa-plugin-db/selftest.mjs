// Runs the recorder against a stand-in WhatsApp connection: no network, no OpenClaw, no
// phone. Usage: node selftest.mjs   (exit code 0 means everything passed)
import assert from "node:assert/strict";
import { createCipheriv, createHash, createHmac, randomBytes } from "node:crypto";
import { EventEmitter } from "node:events";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import { setTimeout as sleep } from "node:timers/promises";
import plugin from "./plugin/index.js";
import { deriveKeys } from "./plugin/lib/media-download.js";
import { attachOfflineDrain } from "./plugin/lib/offline-drain.js";
import { createRecorder } from "./plugin/lib/recorder.js";

const root = fs.mkdtempSync(path.join(os.tmpdir(), "wa-plugin-db-selftest-"));
after(() => fs.rmSync(root, { recursive: true, force: true, maxRetries: 5 }));

const REGISTRY = Symbol.for("openclaw.whatsapp.connectionControllerRegistry");
const DANA = "972511111111@s.whatsapp.net";
const quiet = { info() {}, warn() {}, error() {}, debug() {} };

/** Encrypts like WhatsApp: AES-256-CBC, followed by 10 bytes of HMAC-SHA256(iv + data). */
function encrypt(plain, mediaKey, field) {
  const { iv, cipherKey, macKey } = deriveKeys(mediaKey, field);
  const cipher = createCipheriv("aes-256-cbc", cipherKey, iv);
  const data = Buffer.concat([cipher.update(plain), cipher.final()]);
  const mac = createHmac("sha256", macKey).update(iv).update(data).digest().subarray(0, 10);
  return Buffer.concat([data, mac]);
}

function fakeServer() {
  const files = new Map();
  const requests = [];
  return {
    files,
    requests,
    /** Publishes an encrypted file and returns the media part of a message pointing at it. */
    add(directPath, field, extra = {}) {
      const plain = randomBytes(70_000 + requests.length);
      const mediaKey = randomBytes(32);
      files.set(directPath, encrypt(plain, mediaKey, field));
      const node = {
        directPath,
        url: `https://mmg.whatsapp.net${directPath}`,
        mediaKey,
        fileSha256: createHash("sha256").update(plain).digest(),
        fileLength: { low: plain.length, high: 0, unsigned: true },
        ...extra,
      };
      return { plain, node };
    },
    fetch: async (url, init) => {
      requests.push(url.toString());
      assert.equal(init.headers.Origin, "https://web.whatsapp.com");
      const body = files.get(url.pathname + url.search);
      return body ? new Response(inPieces(body)) : new Response("gone", { status: 404 });
    },
  };
}

/** Streams a body in small pieces, the last one shorter than the 10-byte checksum. */
function inPieces(body) {
  const pieces = [];
  const end = body.length - 3;
  for (let start = 0; start < end; start += 4096) {
    pieces.push(body.subarray(start, Math.min(start + 4096, end)));
  }
  pieces.push(body.subarray(end));
  return new ReadableStream({
    start(controller) {
      pieces.forEach((piece) => controller.enqueue(new Uint8Array(piece)));
      controller.close();
    },
  });
}

function fakeSocket(extra = {}) {
  const ev = new EventEmitter();
  ev.isBuffering = () => false;
  const sent = [];
  return {
    ev,
    ws: new EventEmitter(),
    sent,
    user: { id: "972500000000:7@s.whatsapp.net" },
    sendNode: async (node) => {
      sent.push(node);
    },
    groupFetchAllParticipating: async () => ({
      "120363000000000001@g.us": { id: "120363000000000001@g.us", subject: "Family" },
    }),
    ...extra,
  };
}

function fakeController(sock = null) {
  return {
    socketRef: { current: sock },
    getCurrentSock() {
      return this.socketRef.current;
    },
  };
}

/** The part of OpenClaw's channel runtime-context registry the plugin uses. */
function fakeContexts() {
  const entries = new Map();
  const watchers = new Set();
  const keyOf = ({ accountId, capability }) => `${accountId}/${capability}`;
  return {
    watchers,
    register(accountId, context) {
      const key = { channelId: "whatsapp", capability: "connection-controller", accountId };
      entries.set(keyOf(key), context);
      for (const watcher of watchers) {
        watcher({ type: "registered", key, context });
      }
    },
    get: (key) => entries.get(keyOf(key)),
    watch({ onEvent }) {
      watchers.add(onEvent);
      return () => watchers.delete(onEvent);
    },
  };
}

function setup(options = {}) {
  const stateDir = fs.mkdtempSync(path.join(root, "state-"));
  const contexts = options.contexts ?? fakeContexts();
  const server = fakeServer();
  const recorder = createRecorder({
    pluginConfig: options.config,
    logger: quiet,
    runtimeContexts: options.noContexts ? undefined : contexts,
    resolveStateDir: () => stateDir,
    fetchImpl: server.fetch,
    timing: { pollMs: 20, backfillDelayMs: 5 },
  });
  recorder.watch();
  const dataDir = path.join(stateDir, "wa-plugin-db");
  const rows = (sql, ...params) =>
    recorder
      .session()
      .store.db.prepare(sql)
      .all(...params);
  const row = (id) => rows("SELECT * FROM messages WHERE id = ?", id)[0];
  const idle = () => recorder.session().media.idle();
  return { recorder, contexts, server, stateDir, dataDir, rows, row, idle };
}

/** Starts a recorder and connects one socket to it. */
function connected(options) {
  const world = setup(options);
  const sock = fakeSocket(options?.socket);
  const controller = fakeController(sock);
  world.recorder.start({ stateDir: world.stateDir, config: {} });
  world.contexts.register("default", controller);
  return { ...world, sock, controller };
}

let serial = 0;
function message(content, { key = {}, ...rest } = {}) {
  serial += 1;
  return {
    key: { remoteJid: DANA, id: `MSG${serial}`, fromMe: false, ...key },
    messageTimestamp: 1_760_000_000 + serial,
    pushName: "Dana",
    message: content,
    ...rest,
  };
}
const upsert = (sock, ...messages) => sock.ev.emit("messages.upsert", { type: "notify", messages });

test("records a text message with the chat, sender and phone number", () => {
  const { recorder, sock, rows, row, dataDir } = connected();
  const hello = message({ conversation: "hello" });
  upsert(sock, hello);
  const stored = row(hello.key.id);
  assert.equal(stored.type, "text");
  assert.equal(stored.body, "hello");
  assert.equal(stored.sender, DANA);
  assert.equal(stored.phone_e164, "+972511111111");
  assert.equal(stored.source, "notify");
  assert.equal(JSON.parse(stored.raw_json).message.conversation, "hello");
  assert.equal(rows("SELECT name FROM chats WHERE jid = ?", DANA)[0].name, "Dana");
  assert.equal(rows("SELECT chat FROM message_log")[0].chat, "Dana");
  const status = JSON.parse(fs.readFileSync(path.join(dataDir, "status.json"), "utf8"));
  assert.equal(status.running, true);
  assert.equal(status.accounts.default.attached, true);
  recorder.stop();
});

test("saves images, voice notes and documents, and references them in the database", async () => {
  const { recorder, sock, server, row, idle, dataDir } = connected();
  const image = server.add("/v/image?x=1", "imageMessage", {
    mimetype: "image/jpeg",
    caption: "look",
  });
  const voice = server.add("/v/voice", "audioMessage", {
    mimetype: "audio/ogg; codecs=opus",
    ptt: true,
    seconds: 4,
  });
  const report = server.add("/v/report", "documentMessage", {
    mimetype: "application/pdf",
    fileName: "דוח שנתי.pdf",
  });
  const messages = [
    message({ imageMessage: image.node }),
    message({ ephemeralMessage: { message: { audioMessage: voice.node } } }),
    message({ documentWithCaptionMessage: { message: { documentMessage: report.node } } }),
  ];
  upsert(sock, ...messages);
  await idle();
  const expected = [
    [messages[0], image, "image", /^media\/images\/.*\.jpg$/],
    [messages[1], voice, "voice", /^media\/voice\/.*_972511111111_MSG\d+\.ogg$/],
    [messages[2], report, "document", /^media\/documents\/.*_דוח שנתי\.pdf$/],
  ];
  for (const [sent, file, type, pattern] of expected) {
    const stored = row(sent.key.id);
    assert.equal(stored.type, type);
    assert.equal(stored.media_status, "saved", stored.media_error);
    assert.match(stored.media_path, pattern);
    assert.deepEqual(fs.readFileSync(path.join(dataDir, stored.media_path)), file.plain);
    assert.equal(stored.media_size, file.plain.length);
  }
  assert.equal(row(messages[0].key.id).body, "look");
  assert.equal(row(messages[1].key.id).media_seconds, 4);
  recorder.stop();
});

test("asks the phone to upload an expired file again", async () => {
  const requests = [];
  const world = connected({
    socket: {
      updateMediaMessage: async (request) => {
        requests.push(request);
        return { ...request, message: { imageMessage: { directPath: "/v/fresh" } } };
      },
    },
  });
  const { recorder, sock, server, row, idle, dataDir } = world;
  const file = server.add("/v/fresh", "imageMessage", { mimetype: "image/png" });
  const old = message({ imageMessage: { ...file.node, directPath: "/v/expired" } });
  upsert(sock, old);
  await idle();
  assert.equal(requests.length, 1);
  assert.equal(requests[0].key.id, old.key.id);
  assert.ok(Buffer.isBuffer(requests[0].message.imageMessage.mediaKey));
  const stored = row(old.key.id);
  assert.equal(stored.media_status, "saved", stored.media_error);
  assert.deepEqual(fs.readFileSync(path.join(dataDir, stored.media_path)), file.plain);
  recorder.stop();
});

test("rejects damaged files and addresses outside WhatsApp, and keeps the message", async () => {
  const { recorder, sock, server, row, idle, dataDir } = connected();
  const damaged = server.add("/v/damaged", "videoMessage", { mimetype: "video/mp4" });
  server.files.get("/v/damaged")[100] ^= 1;
  const first = message({ videoMessage: damaged.node });
  const second = message({
    imageMessage: { url: "https://files.example.com/a", mediaKey: randomBytes(32) },
  });
  upsert(sock, first, second);
  await idle();
  assert.equal(row(first.key.id).media_status, "failed");
  assert.match(row(first.key.id).media_error, /integrity/);
  assert.match(row(second.key.id).media_error, /refusing/);
  assert.equal(server.requests.length, 1);
  assert.deepEqual(fs.readdirSync(path.join(dataDir, "media", "videos")), []);
  recorder.stop();
});

test("retries a failed file later", async () => {
  const { recorder, sock, server, row, idle } = connected();
  const file = server.add("/v/later", "stickerMessage", { mimetype: "image/webp" });
  const body = server.files.get("/v/later");
  server.files.delete("/v/later");
  const sticker = message({ stickerMessage: file.node });
  upsert(sock, sticker);
  await idle();
  assert.equal(row(sticker.key.id).media_status, "failed");
  server.files.set("/v/later", body);
  recorder.session().media.retry("default");
  await idle();
  assert.equal(row(sticker.key.id).media_status, "saved");
  assert.equal(row(sticker.key.id).media_attempts, 2);
  recorder.stop();
});

test("skips Status media, large files and media when turned off", async () => {
  const limited = connected({ config: { maxMediaMB: 0.01 } });
  const big = limited.server.add("/v/big", "imageMessage");
  const status = message(
    { imageMessage: limited.server.add("/v/status", "imageMessage").node },
    { key: { remoteJid: "status@broadcast", participant: DANA } },
  );
  const large = message({ imageMessage: big.node });
  upsert(limited.sock, status, large);
  await limited.idle();
  assert.equal(limited.row(status.key.id).chat_type, "status");
  assert.equal(limited.row(status.key.id).media_status, "skipped");
  assert.equal(limited.row(large.key.id).media_status, "skipped");
  assert.equal(limited.server.requests.length, 0);
  limited.recorder.stop();

  const off = connected({ config: { saveMedia: false } });
  const photo = message({ imageMessage: off.server.add("/v/off", "imageMessage").node });
  upsert(off.sock, photo);
  await off.idle();
  assert.equal(off.row(photo.key.id).media_status, "skipped");
  assert.equal(off.server.requests.length, 0);
  off.recorder.stop();
});

test("keeps reactions, edits and deletions as their own rows", () => {
  const { recorder, sock, row, rows } = connected();
  const original = message({ conversation: "first version" });
  const target = { remoteJid: DANA, id: original.key.id };
  const reaction = message({ reactionMessage: { text: "👍", key: target } });
  const edit = message({
    editedMessage: {
      message: {
        protocolMessage: {
          type: 14,
          key: target,
          editedMessage: { conversation: "second version" },
        },
      },
    },
  });
  const removal = message({ protocolMessage: { type: 0, key: target } });
  upsert(sock, original, reaction, edit, removal);
  assert.equal(row(original.key.id).body, "first version");
  assert.deepEqual(
    rows("SELECT type, body FROM messages WHERE target_id = ? ORDER BY timestamp", target.id).map(
      (entry) => [entry.type, entry.body],
    ),
    [
      ["reaction", "👍"],
      ["edit", "second version"],
      ["delete", null],
    ],
  );
  recorder.stop();
});

test("ignores key exchange traffic and repeats; real content replaces an undecrypted one", () => {
  const { recorder, sock, rows } = connected();
  const secret = { groupId: "x", axolotlSenderKeyDistributionMessage: randomBytes(16) };
  upsert(
    sock,
    message({ senderKeyDistributionMessage: secret }),
    message({ protocolMessage: { type: 6 } }),
    message(null),
  );
  assert.equal(rows("SELECT * FROM messages").length, 0);
  const late = message(undefined, { messageStubType: 2 });
  upsert(sock, late);
  assert.equal(rows("SELECT type FROM messages")[0].type, "undecrypted");
  const real = { ...late, messageStubType: 0, message: { conversation: "now readable" } };
  real.message.senderKeyDistributionMessage = secret;
  upsert(sock, real);
  upsert(sock, { ...real, message: { conversation: "a repeat" } });
  upsert(sock, late);
  const stored = rows("SELECT * FROM messages");
  assert.equal(stored.length, 1);
  assert.equal(stored[0].body, "now readable");
  assert.ok(!stored[0].raw_json.includes("axolotl"));
  recorder.stop();
});

test("names chats from contacts and groups and resolves phone numbers", async () => {
  const { recorder, sock, rows, row } = connected();
  const group = "120363000000000001@g.us";
  const inGroup = message(
    { extendedTextMessage: { text: "hi all", contextInfo: { stanzaId: "QUOTED" } } },
    {
      key: { remoteJid: group, participant: "5550001@lid", participantAlt: DANA },
      messageTimestamp: { low: 1_760_000_500, high: 0 },
    },
  );
  const byId = message(
    { conversation: "hidden number" },
    { key: { remoteJid: "9990001@lid", remoteJidAlt: "972522222222@s.whatsapp.net" } },
  );
  const mine = message({ conversation: "from my phone" }, { key: { fromMe: true } });
  upsert(sock, inGroup, byId, mine);
  sock.ev.emit("contacts.upsert", [{ id: DANA, name: "Dana Cohen" }]);
  upsert(sock, message({ conversation: "again" }));
  await sleep(40);
  const names = new Map(rows("SELECT jid, name FROM chats").map((c) => [c.jid, c.name]));
  assert.equal(names.get(group), "Family");
  assert.equal(names.get(DANA), "Dana Cohen");
  assert.equal(row(inGroup.key.id).sender_phone, "+972511111111");
  assert.equal(row(inGroup.key.id).phone_e164, null);
  assert.equal(row(inGroup.key.id).quoted_id, "QUOTED");
  assert.equal(row(inGroup.key.id).timestamp, 1_760_000_500);
  assert.equal(row(byId.key.id).phone_e164, "+972522222222");
  assert.equal(row(mine.key.id).sender, "972500000000@s.whatsapp.net");
  assert.equal(row(mine.key.id).sender_phone, "+972500000000");
  recorder.stop();
});

test("records history sync", async () => {
  const { recorder, sock, rows } = connected();
  const old = Array.from({ length: 450 }, (_, index) => message({ conversation: `old ${index}` }));
  sock.ev.emit("messaging-history.set", {
    chats: [{ id: DANA, name: "Dana" }],
    contacts: [],
    messages: old,
  });
  await sleep(100);
  assert.equal(rows("SELECT * FROM messages WHERE source = 'history'").length, 450);
  recorder.stop();
});

test("follows reconnects at once and lets go of closed connections", () => {
  const { recorder, sock, controller, rows } = connected();
  sock.ev.emit("connection.update", { connection: "close" });
  assert.equal(sock.ev.listenerCount("messages.upsert"), 0);
  assert.equal(sock.ws.listenerCount("frame"), 0);
  recorder.poll();
  assert.equal(sock.ev.listenerCount("messages.upsert"), 0);
  // OpenClaw stores the new socket before it publishes the connection again.
  const next = fakeSocket();
  controller.socketRef.current = next;
  upsert(next, message({ conversation: "right after reconnecting" }));
  assert.equal(rows("SELECT * FROM messages").length, 1);
  recorder.stop();
  assert.equal(next.ev.listenerCount("messages.upsert"), 0);
  const property = Object.getOwnPropertyDescriptor(controller.socketRef, "current");
  assert.equal(property.value, next);
});

test("a newer instance takes over without recording twice", () => {
  const first = connected();
  const second = setup({ contexts: first.contexts });
  second.recorder.start({ stateDir: second.stateDir, config: {} });
  assert.equal(first.sock.ev.listenerCount("messages.upsert"), 1);
  first.recorder.poll();
  upsert(first.sock, message({ conversation: "once" }));
  assert.equal(second.rows("SELECT * FROM messages").length, 1);
  assert.equal(first.rows("SELECT * FROM messages").length, 0);
  const next = fakeSocket();
  first.controller.socketRef.current = next;
  upsert(next, message({ conversation: "on the new socket" }));
  assert.equal(next.ev.listenerCount("messages.upsert"), 1);
  assert.equal(second.rows("SELECT * FROM messages").length, 2);
  second.recorder.stop();
  first.recorder.stop();
});

test("a copy whose service never started leaves the running one alone", () => {
  const running = connected();
  const spare = setup({ contexts: running.contexts });
  const next = fakeSocket();
  running.controller.socketRef.current = next;
  running.contexts.register("default", running.controller);
  spare.recorder.poll();
  upsert(next, message({ conversation: "still here" }));
  assert.equal(next.ev.listenerCount("messages.upsert"), 1);
  assert.equal(running.rows("SELECT * FROM messages").length, 1);
  assert.equal(spare.recorder.session(), null);
  assert.ok(!fs.existsSync(path.join(spare.dataDir, "status.json")));
  spare.recorder.stop();
  running.recorder.stop();
});

test("does not ask the phone to upload old history files again", async () => {
  const requests = [];
  const world = connected({
    socket: { updateMediaMessage: async (request) => requests.push(request) },
  });
  const file = world.server.add("/v/old", "imageMessage");
  world.server.files.delete("/v/old");
  const old = message({ imageMessage: file.node });
  world.sock.ev.emit("messaging-history.set", { messages: [old] });
  await sleep(30);
  await world.idle();
  assert.equal(world.row(old.key.id).media_status, "unavailable");
  assert.equal(requests.length, 0);
  world.recorder.stop();
});

test("finds the connection on OpenClaw 2026.4.15 to 2026.7", async () => {
  const world = setup({ noContexts: true });
  const sock = fakeSocket();
  globalThis[REGISTRY] = { controllers: new Map([["work", fakeController(sock)]]) };
  try {
    world.recorder.start({ stateDir: world.stateDir, config: {} });
    const photo = message({ imageMessage: world.server.add("/v/w", "imageMessage").node });
    upsert(sock, photo);
    await world.idle();
    assert.equal(world.row(photo.key.id).account, "work");
    assert.match(world.row(photo.key.id).media_path, /^media\/work\/images\//);
  } finally {
    delete globalThis[REGISTRY];
    world.recorder.stop();
  }
});

test("the plugin entry registers a service only for a live load", () => {
  const calls = [];
  const stateDir = fs.mkdtempSync(path.join(root, "entry-"));
  const contexts = fakeContexts();
  const api = (registrationMode) => ({
    registrationMode,
    pluginConfig: {},
    logger: quiet,
    runtime: {
      channel: { runtimeContexts: contexts },
      state: { resolveStateDir: () => stateDir },
    },
    registerService: (service) => calls.push(service),
  });
  plugin.register(api("discovery"));
  assert.equal(calls.length, 0);
  assert.equal(contexts.watchers.size, 0);
  plugin.register(api("full"));
  assert.equal(calls.length, 1);
  assert.equal(contexts.watchers.size, 1);
  const sock = fakeSocket();
  contexts.register("default", fakeController(sock));
  upsert(sock, message({ conversation: "before the service started" }));
  calls[0].start({ stateDir, config: {} });
  calls[0].stop();
  assert.equal(contexts.watchers.size, 0);
  assert.ok(fs.existsSync(path.join(stateDir, "wa-plugin-db", "wa.db")));
  assert.equal(sock.ev.listenerCount("messages.upsert"), 0);
});

const drainTiming = { logger: quiet, idleMs: 30, tickMs: 5 };

test("asks for the next offline batch only while delivery stalls", async () => {
  const sock = fakeSocket();
  let buffering = true;
  sock.ev.isBuffering = () => buffering;
  const detach = attachOfflineDrain(sock, drainTiming);
  for (let index = 0; index < 5; index += 1) {
    sock.ws.emit("frame", { tag: "message", attrs: { offline: String(index) } });
    await sleep(10);
  }
  assert.equal(sock.sent.length, 0);
  await sleep(50);
  assert.ok(sock.sent.length >= 1);
  assert.deepEqual(sock.sent[0].content, [{ tag: "offline_batch", attrs: { count: "100" } }]);
  buffering = false;
  sock.ws.emit("CB:ib,,offline", {});
  const total = sock.sent.length;
  await sleep(80);
  assert.equal(sock.sent.length, total);
  detach();
  assert.equal(sock.ws.listenerCount("frame"), 0);
});

test("stays quiet without a backlog and gives up when WhatsApp sends nothing", async () => {
  const idleSocket = fakeSocket();
  attachOfflineDrain(idleSocket, drainTiming);
  let buffering = true;
  const briefly = fakeSocket();
  briefly.ev.isBuffering = () => buffering;
  attachOfflineDrain(briefly, drainTiming);
  buffering = false;
  const silent = fakeSocket();
  attachOfflineDrain(silent, { ...drainTiming, maxUnanswered: 2 });
  silent.ws.emit("CB:ib,,offline_preview", {});
  await sleep(200);
  assert.equal(idleSocket.sent.length, 0);
  assert.equal(briefly.sent.length, 0);
  assert.equal(silent.sent.length, 2);
});
