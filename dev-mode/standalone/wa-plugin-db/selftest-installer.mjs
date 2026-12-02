// Runs install.mjs and check.mjs against fake-openclaw.mjs, a stand-in for the openclaw command.
// Usage: node selftest-installer.mjs
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import test, { after } from "node:test";
import { fileURLToPath } from "node:url";
import { openStore } from "./plugin/lib/store.js";
import { expandHome, parseJson, shimTarget } from "./shared.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const FAKE = path.join(HERE, "fake-openclaw.mjs");
const PLUGIN_DIR = path.join(HERE, "plugin");
const RECORD_ONLY = {
  enabled: true,
  dmPolicy: "disabled",
  groupPolicy: "disabled",
  selfChatMode: true,
  sendReadReceipts: false,
};
const GLOBAL_WHATSAPP = { enabled: true, origin: "global", rootDir: "unused" };
const LOCAL = { gateway: { mode: "local" } };

const roots = [];
after(() => {
  for (const root of roots) {
    rmSync(root, { recursive: true, force: true });
  }
});

/** A temporary home folder, an OpenClaw (the fake) in it, and ways to run the scripts. */
function world({ config = LOCAL, plugins = {}, onboarded = true } = {}) {
  const root = mkdtempSync(path.join(os.tmpdir(), "wa-plugin-db-test-"));
  roots.push(root);
  const home = path.join(root, "home");
  const stateDir = path.join(home, ".openclaw");
  mkdirSync(stateDir, { recursive: true });
  if (onboarded) {
    writeFileSync(path.join(stateDir, "openclaw.json"), "{}");
  }
  const statePath = path.join(root, "fake.json");
  const loaded = Object.fromEntries(
    Object.entries(plugins)
      .filter(([, plugin]) => plugin.enabled)
      .map(([id]) => [id, Date.now() - 3_600_000]),
  );
  writeFileSync(statePath, JSON.stringify({ config, plugins, loaded }));
  const env = {
    ...process.env,
    HOME: home,
    USERPROFILE: home,
    FAKE_STATE: statePath,
    FAKE_GATEWAY_PID: String(process.pid),
  };
  for (const name of [
    "OPENCLAW_STATE_DIR",
    "OPENCLAW_HOME",
    "OPENCLAW_SHELL",
    "OPENCLAW_OAUTH_DIR",
  ]) {
    delete env[name];
  }
  return {
    home,
    stateDir,
    fake: () => JSON.parse(readFileSync(statePath, "utf8")),
    link() {
      const folder = path.join(stateDir, "credentials", "whatsapp", "default");
      mkdirSync(folder, { recursive: true });
      writeFileSync(path.join(folder, "creds.json"), JSON.stringify({ me: { id: "1:1@x" } }));
    },
    run(script, args = [], extra = {}) {
      const options = args.includes("--openclaw") ? args : ["--openclaw", FAKE, ...args];
      const wait = script === "install.mjs" ? ["--wait", "2"] : [];
      const result = spawnSync(process.execPath, [path.join(HERE, script), ...wait, ...options], {
        env: { ...env, ...extra },
        encoding: "utf8",
        timeout: 120_000,
        stdio: ["ignore", "pipe", "pipe"],
      });
      const out = `${result.stdout}${result.stderr}`;
      return {
        code: result.status,
        out,
        result: /^RESULT: (\S+)/m.exec(out)?.[1],
        data: /^DATA: (.+)$/m.exec(out)?.[1],
      };
    },
  };
}

test("first run installs everything, sets things up before enabling, and stops at the QR code", () => {
  const w = world();
  const run = w.run("install.mjs");
  assert.equal(run.code, 10, run.out);
  assert.equal(run.result, "ACTION_REQUIRED");
  assert.match(run.out, /channels login --channel whatsapp/);
  const state = w.fake();
  const data = path.join(w.home, "openclaw-whatsapp");
  assert.deepEqual(state.config.channels.whatsapp, RECORD_ONLY);
  assert.equal(state.plugins.whatsapp.enabled, true);
  assert.equal(state.plugins["wa-plugin-db"].enabled, true);
  assert.equal(state.config.plugins.entries["wa-plugin-db"].config.dataDir, data);
  assert.equal(run.data, data);
  assert.ok(existsSync(path.join(w.stateDir, "extensions", "wa-plugin-db", "index.js")));
  const at = (text) => state.log.findIndex((line) => line.includes(text));
  assert.ok(at("plugins install npm:@openclaw/whatsapp") >= 0);
  assert.ok(at("plugins install npm:@openclaw/whatsapp") < at("config set channels.whatsapp"));
  assert.ok(at("config set channels.whatsapp") < at("plugins enable whatsapp"));
  assert.ok(
    at("config set plugins.entries.wa-plugin-db.config.dataDir") <
      at(`plugins install ${PLUGIN_DIR}`),
  );
});

test("running again after the QR scan finishes, and changes nothing", () => {
  const w = world();
  assert.equal(w.run("install.mjs").code, 10);
  w.link();
  const before = w.fake().log.length;
  const quiet = w.run("install.mjs");
  assert.equal(quiet.result, "INSTALLED_AND_CONNECTED", quiet.out);
  assert.equal(quiet.code, 0);
  assert.equal(w.run("check.mjs").result, "WAITING_FOR_MESSAGES");
  const busy = w.run("install.mjs", [], { FAKE_RECORDED: "3" });
  assert.equal(busy.result, "RECORDING", busy.out);
  assert.equal(w.run("check.mjs", [], { FAKE_RECORDED: "3" }).result, "RECORDING");
  assert.deepEqual(w.fake().log.slice(before), []);
});

test("--data-dir wins, and a moved OpenClaw folder keeps the data beside its own files", () => {
  const w = world();
  const custom = path.join(w.home, "custom data");
  const run = w.run("install.mjs", ["--data-dir", custom]);
  assert.equal(run.data, custom, run.out);
  assert.equal(w.fake().config.plugins.entries["wa-plugin-db"].config.dataDir, custom);

  const moved = world();
  const inside = moved.run("install.mjs", [], { OPENCLAW_STATE_DIR: moved.stateDir });
  assert.equal(inside.data, path.join(moved.stateDir, "wa-plugin-db"), inside.out);
  assert.equal(moved.fake().config.plugins?.entries, undefined);
});

test("settings the owner already made are left alone", () => {
  const whatsapp = { enabled: true, dmPolicy: "allowlist", allowFrom: ["+15551234567"] };
  const w = world({
    config: { ...LOCAL, channels: { whatsapp } },
    plugins: { whatsapp: GLOBAL_WHATSAPP },
  });
  w.link();
  const run = w.run("install.mjs", [], { FAKE_RECORDED: "1" });
  assert.equal(run.result, "RECORDING", run.out);
  assert.match(run.out, /stay as they are/);
  assert.deepEqual(w.fake().config.channels.whatsapp, whatsapp);
  assert.ok(!w.fake().log.some((line) => line.startsWith("config set channels.whatsapp")));
});

test("owner's switches stop the installer before it changes anything", () => {
  const cases = [
    [{ plugins: { deny: ["whatsapp"] } }, /plugins\.deny/],
    [{ plugins: { enabled: false } }, /plugins are switched off/],
    [{ channels: { whatsapp: { enabled: false } } }, /WhatsApp is switched off/],
    [{ plugins: { entries: { whatsapp: { enabled: false } } } }, /plugin is switched off/],
  ];
  for (const [extra, message] of cases) {
    const w = world({ config: { ...LOCAL, ...extra } });
    const run = w.run("install.mjs");
    assert.equal(run.code, 10, run.out);
    assert.match(run.out, message);
    assert.deepEqual(w.fake().log, []);
  }
});

test("setups it cannot install into are explained", () => {
  const remote = world({ config: { gateway: { mode: "remote" } } }).run("install.mjs");
  assert.match(remote.out, /another machine/);
  assert.match(world({ config: {} }).run("install.mjs").out, /onboard/);
  assert.match(world({ onboarded: false }).run("install.mjs").out, /onboard/);
  assert.match(world().run("install.mjs", [], { FAKE_VERSION: "2026.3.1" }).out, /too old/);
  assert.match(
    world().run("install.mjs", ["--openclaw", path.join(HERE, "missing")]).out,
    /not found/,
  );
  for (const run of [remote, world().run("install.mjs", ["--openclaw", "nope"])]) {
    assert.equal(run.code, 10);
  }
});

test("an old OpenClaw needs a gateway restart; inside OpenClaw the installer only asks", () => {
  const seed = () => {
    const w = world({
      config: { ...LOCAL, channels: { whatsapp: RECORD_ONLY } },
      plugins: { whatsapp: { enabled: false, origin: "bundled" } },
    });
    w.link();
    return w;
  };
  const inside = seed().run("install.mjs", [], { FAKE_STYLE: "old", OPENCLAW_SHELL: "exec" });
  assert.equal(inside.code, 10, inside.out);
  assert.match(inside.out, /gateway restart/);

  const w = seed();
  const run = w.run("install.mjs", [], { FAKE_STYLE: "old", FAKE_RECORDED: "2" });
  assert.equal(run.result, "RECORDING", run.out);
  const log = w.fake().log;
  assert.ok(log.includes("gateway restart"));
  assert.ok(
    !log.some((line) => /--accept-capabilities|--no-enable/.test(line)),
    "flags the old version lacks",
  );

  const manual = seed().run("install.mjs", ["--no-restart"], { FAKE_STYLE: "old" });
  assert.equal(manual.code, 10);
  assert.match(manual.out, /Restart the OpenClaw gateway/);
  const noService = seed().run("install.mjs", [], { FAKE_STYLE: "old", FAKE_NO_SERVICE: "1" });
  assert.equal(noService.code, 10);
  assert.match(noService.out, /gateway install/);
});

test("plugins.allow gets the two plugins only when it is a real list", () => {
  const listed = world({
    config: { ...LOCAL, plugins: { allow: ["browser"] }, channels: { whatsapp: RECORD_ONLY } },
    plugins: { whatsapp: GLOBAL_WHATSAPP },
  });
  listed.link();
  assert.equal(listed.run("install.mjs", [], { FAKE_RECORDED: "1" }).result, "RECORDING");
  assert.deepEqual(listed.fake().config.plugins.allow, ["browser", "whatsapp", "wa-plugin-db"]);

  const empty = world({
    config: { ...LOCAL, plugins: { allow: [] }, channels: { whatsapp: RECORD_ONLY } },
    plugins: { whatsapp: GLOBAL_WHATSAPP },
  });
  empty.link();
  assert.equal(empty.run("install.mjs", [], { FAKE_RECORDED: "1" }).result, "RECORDING");
  assert.deepEqual(empty.fake().config.plugins.allow, []);
});

test("the WhatsApp plugin is found under another name when the plain one fails", () => {
  const w = world();
  const run = w.run("install.mjs", [], { FAKE_FAIL_NPM_PLAIN: "1" });
  assert.equal(run.code, 10, run.out);
  assert.equal(w.fake().plugins.whatsapp.enabled, true);
  assert.ok(w.fake().log.some((line) => line.includes("npm:@openclaw/whatsapp@2026.11.13")));
});

test("check.mjs tells apart not running, not connected, waiting and recording", () => {
  const w = world();
  const dir = path.join(w.home, "data");
  const check = (extra = {}) => w.run("check.mjs", ["--data-dir", dir], extra);
  const write = (overrides = {}) => {
    mkdirSync(dir, { recursive: true });
    const now = new Date().toISOString();
    const status = {
      running: true,
      pid: process.pid,
      startedAt: now,
      updatedAt: now,
      accounts: {},
    };
    writeFileSync(path.join(dir, "status.json"), JSON.stringify({ ...status, ...overrides }));
  };
  const account = (recorded) => ({
    default: { attached: true, connected: true, recorded, lastMessageAt: null },
  });

  assert.equal(check().result, "NOT_RUNNING");
  write();
  assert.equal(check().result, "NOT_CONNECTED");
  write({ accounts: account(0) });
  assert.equal(check().result, "WAITING_FOR_MESSAGES");
  assert.equal(check().code, 0);
  write({ accounts: account(2) });
  assert.equal(check().result, "RECORDING");
  write({ accounts: account(2), updatedAt: new Date(Date.now() - 600_000).toISOString() });
  assert.equal(check().result, "NOT_RUNNING");
  const gone = spawnSync(process.execPath, ["-e", ""]).pid;
  write({ accounts: account(2), pid: gone });
  assert.equal(check().result, "NOT_RUNNING");
  assert.equal(check().code, 10);

  // What the database holds is shown, and it counts as recording even before this run's messages.
  openStore(path.join(dir, "wa.db")).close();
  const db = new DatabaseSync(path.join(dir, "wa.db"));
  db.prepare(
    `INSERT INTO messages (account, jid, id, timestamp, chat_type, type, media_status, media_path)
     VALUES ('default', '1555@s.whatsapp.net', 'A1', 1700000000, 'dm', 'voice', 'saved', 'media/voice/a.ogg')`,
  ).run();
  db.close();
  write({ accounts: account(0) });
  const shown = check();
  assert.equal(shown.result, "RECORDING", shown.out);
  assert.match(shown.out, /1 messages in 1 chats/);
  assert.match(shown.out, /Files: saved 1/);
});

test("helpers read OpenClaw's output and paths", () => {
  assert.deepEqual(parseJson('{"path":"/a/b.json"}'), { path: "/a/b.json" });
  assert.deepEqual(parseJson('[plugins] 2 warnings\n{\n  "plugins": [{"id": "x"}]\n}\n'), {
    plugins: [{ id: "x" }],
  });
  assert.deepEqual(parseJson("noise\n[1, 2]\ntrailing text"), [1, 2]);
  assert.throws(() => parseJson("not json"), /unexpected output/);
  assert.equal(expandHome("~/.openclaw/x.json", "/h"), path.join("/h", ".openclaw/x.json"));
  assert.equal(expandHome("/abs/x", "/h"), "/abs/x");

  const folder = path.join(os.tmpdir(), "npm");
  const npmShim = '"%_prog%"  "%dp0%\\node_modules\\openclaw\\openclaw.mjs" %*';
  const pnpmShim = '"%~dp0\\node.exe"  "%~dp0\\..\\openclaw\\openclaw.mjs" %*';
  assert.equal(
    shimTarget(npmShim, folder),
    path.resolve(folder, "node_modules", "openclaw", "openclaw.mjs"),
  );
  assert.equal(
    shimTarget(pnpmShim, folder),
    path.resolve(folder, "..", "openclaw", "openclaw.mjs"),
  );
  assert.equal(shimTarget("echo nothing here", folder), null);
});
