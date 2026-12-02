#!/usr/bin/env node
// A stand-in for the `openclaw` command that selftest-installer.mjs runs the installer against.
// It keeps settings and plugins in the JSON file named by FAKE_STATE and answers like the real
// command where the installer depends on it. FAKE_STYLE=old behaves like OpenClaw 2026.4: no
// --json for `config file`, no capability flags, one id per `plugins enable` (which exits 0 even
// when it fails), and plugins load only when the gateway restarts.
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const RECORDER = "wa-plugin-db";
const env = process.env;
const old = env.FAKE_STYLE === "old";
const version = env.FAKE_VERSION ?? (old ? "2026.4.15" : "2026.11.13");
const stateDir = env.OPENCLAW_STATE_DIR || path.join(os.homedir(), ".openclaw");
const configFile = path.join(stateDir, "openclaw.json");

let args = process.argv.slice(2);
if (args[0] === "--profile") {
  args = args.slice(2);
}
const [command, sub, ...rest] = args;

const fake = existsSync(env.FAKE_STATE) ? JSON.parse(readFileSync(env.FAKE_STATE, "utf8")) : {};
fake.config ??= {};
fake.plugins ??= {};
fake.loaded ??= {};
fake.log ??= [];
// Only commands that change something are logged: tests assert on order and on "nothing".
if (/^(config set|plugins install|plugins enable|gateway|channels)/.test(args.join(" "))) {
  fake.log.push(args.join(" "));
}

const getPath = (root, key) => key.split(".").reduce((node, part) => node?.[part], root);

function setPath(root, key, value) {
  const parts = key.split(".");
  const last = parts.pop();
  let node = root;
  for (const part of parts) {
    node = node[part] ??= {};
  }
  node[last] = value;
}

function dataDir() {
  const configured = getPath(fake.config, `plugins.entries.${RECORDER}.config.dataDir`);
  return configured ? path.resolve(configured) : path.join(stateDir, RECORDER);
}

/** What the live recorder would have written: its status file, refreshed like a heartbeat. */
function refreshStatus() {
  if (!fake.loaded[RECORDER]) {
    return;
  }
  const creds = path.join(stateDir, "credentials", "whatsapp", "default", "creds.json");
  const connected = existsSync(creds) && Boolean(fake.loaded.whatsapp);
  const now = new Date().toISOString();
  const folder = dataDir();
  mkdirSync(folder, { recursive: true });
  const account = {
    attached: true,
    connected: true,
    attachedAt: now,
    recorded: Number(env.FAKE_RECORDED ?? 0),
    lastMessageAt: null,
  };
  writeFileSync(
    path.join(folder, "status.json"),
    JSON.stringify({
      plugin: RECORDER,
      pid: Number(env.FAKE_GATEWAY_PID) || process.ppid,
      running: true,
      startedAt: new Date(fake.loaded[RECORDER]).toISOString(),
      updatedAt: now,
      dataDir: folder,
      accounts: connected ? { default: account } : {},
      filesSaved: 0,
      filesFailed: 0,
      lastError: null,
    }),
  );
}

function done(code = 0) {
  refreshStatus();
  writeFileSync(env.FAKE_STATE, JSON.stringify(fake, null, 2));
  process.exit(code);
}

function fail(message, { stdout = false } = {}) {
  if (stdout) {
    console.log(message);
  } else {
    console.error(message);
  }
  done(1);
}

const out = (value) => console.log(typeof value === "string" ? value : JSON.stringify(value));

function blocked(id) {
  const allow = getPath(fake.config, "plugins.allow");
  const deny = getPath(fake.config, "plugins.deny") ?? [];
  if (deny.includes(id)) {
    return "blocked by plugins.deny";
  }
  if (Array.isArray(allow) && allow.length > 0 && !allow.includes(id)) {
    return "not in plugins.allow";
  }
  return null;
}

if (command === "--version") {
  out(`OpenClaw ${version} (0abc123)`);
  done();
}

if (command === "config" && sub === "file") {
  if (!rest.includes("--json")) {
    const relative = path.relative(os.homedir(), configFile).replaceAll("\\", "/");
    out(old ? `~/${relative}` : configFile);
  } else if (old) {
    fail("error: unknown option '--json'");
  } else {
    out({ path: configFile });
  }
  done();
}

if (command === "config" && sub === "get") {
  const value = getPath(fake.config, rest[0]);
  if (value === undefined && old) {
    fail(`Config path not found: ${rest[0]}`);
  } else if (value === undefined) {
    const error = `Config path is valid but unset: ${rest[0]}`;
    fail(JSON.stringify({ ok: false, error }), { stdout: true });
  }
  // --json: every value is JSON, so a string comes with its quotes.
  console.log(JSON.stringify(value));
  done();
}

if (command === "config" && sub === "set") {
  const [key, raw] = rest;
  if (!rest.includes("--strict-json")) {
    fail("test fake: the installer must pass --strict-json");
  }
  // Like the real validation: a channel can only be configured once its plugin exists.
  if (key.startsWith("channels.whatsapp") && !fake.plugins.whatsapp) {
    fail("Config invalid: channels.whatsapp: unknown channel id: whatsapp");
  }
  setPath(fake.config, key, JSON.parse(raw));
  out(`Updated ${key}.`);
  done();
}

if (command === "plugins" && sub === "list") {
  const plugins = Object.entries(fake.plugins).map(([id, plugin]) => ({
    id,
    enabled: plugin.enabled,
    status: plugin.enabled ? "loaded" : "disabled",
    origin: plugin.origin ?? "global",
    rootDir: plugin.rootDir,
  }));
  out({ workspaceDir: stateDir, plugins, diagnostics: [] });
  done();
}

if (command === "plugins" && rest.includes("--help")) {
  const options = old
    ? { install: "-l, --link\n--force\n--pin\n--dangerously-force-unsafe-install", enable: "" }
    : {
        install: "-l, --link\n--force\n--pin\n--no-enable\n--accept-capabilities",
        enable: "--accept-capabilities",
      };
  out(`Usage: openclaw plugins ${sub} [options]\n\nOptions:\n${options[sub] ?? ""}`);
  done();
}

if (command === "plugins" && sub === "install") {
  const [spec, ...flags] = rest;
  let id;
  let rootDir;
  if (existsSync(path.join(spec, "openclaw.plugin.json"))) {
    if (!flags.includes("--force")) {
      fail("A local plugin needs --force when there is no terminal to confirm on.");
    }
    id = JSON.parse(readFileSync(path.join(spec, "openclaw.plugin.json"), "utf8")).id;
    rootDir = path.join(stateDir, "extensions", id);
    cpSync(spec, rootDir, { recursive: true, force: true });
  } else if (/^(npm:)?@openclaw\/whatsapp/.test(spec)) {
    if (env.FAKE_FAIL_NPM_PLAIN && spec === "npm:@openclaw/whatsapp") {
      fail("No matching version found for @openclaw/whatsapp.");
    }
    id = "whatsapp";
    rootDir = path.join(stateDir, "extensions", "whatsapp");
    mkdirSync(rootDir, { recursive: true });
  } else {
    fail(`Cannot install ${spec}`);
  }
  const enabled = !flags.includes("--no-enable");
  fake.plugins[id] = { enabled, origin: "global", rootDir };
  if (enabled && !old) {
    fake.loaded[id] = Date.now();
  }
  out(`Installed plugin ${id}.`);
  done();
}

if (command === "plugins" && sub === "enable") {
  // Old versions take one id and exit 0 even when they could not enable it.
  const ids = (old ? rest.slice(0, 1) : rest).filter((arg) => !arg.startsWith("--"));
  for (const id of ids) {
    const reason = fake.plugins[id] ? blocked(id) : "plugin not found";
    if (reason && old) {
      out(`Plugin "${id}" could not be enabled (${reason}).`);
      done();
    } else if (reason) {
      fail(`Plugin "${id}" could not be enabled: ${reason}`);
    }
    fake.plugins[id].enabled = true;
    if (!old) {
      fake.loaded[id] ??= Date.now();
    }
    out(`Enabled plugin "${id}".`);
  }
  done();
}

if (command === "gateway" && sub === "restart") {
  if (env.FAKE_NO_SERVICE) {
    fail("Gateway service not installed. Run: openclaw gateway install");
  }
  for (const [id, plugin] of Object.entries(fake.plugins)) {
    if (plugin.enabled) {
      fake.loaded[id] = Date.now();
    } else {
      delete fake.loaded[id];
    }
  }
  out("Restarted systemd service: openclaw-gateway.service");
  done();
}

if (command === "channels" && sub === "login") {
  const folder = path.join(stateDir, "credentials", "whatsapp", "default");
  mkdirSync(folder, { recursive: true });
  writeFileSync(
    path.join(folder, "creds.json"),
    JSON.stringify({ me: { id: "15550001111:1@s.whatsapp.net" } }),
  );
  out("Linked.");
  done();
}

fail(`test fake: unsupported command: ${args.join(" ")}`);
