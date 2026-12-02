// Helpers used by install.mjs and check.mjs.
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

export const PLUGIN_ID = "wa-plugin-db";
/** A running recorder rewrites status.json at least every 30 seconds. */
const FRESH_MS = 90_000;
const COMMAND_TIMEOUT_MS = 3 * 60_000;
const UNSET = /Config path is valid but unset|Unknown config path|Config path not found/i;

export { sleep };

/** Returns the first truthy result of `read`, or null when `ms` have passed without one. */
export async function waitFor(read, ms, stepMs = 500) {
  const end = Date.now() + ms;
  for (;;) {
    const value = read();
    if (value) {
      return value;
    }
    if (Date.now() >= end) {
      return null;
    }
    await sleep(stepMs);
  }
}

export function requireNode(minimum = [22, 13]) {
  const [major, minor] = process.versions.node.split(".").map(Number);
  if (major < minimum[0] || (major === minimum[0] && minor < minimum[1])) {
    throw new Error(
      `Node.js ${minimum.join(".")} or newer is needed; this is ${process.versions.node}.`,
    );
  }
}

function isFile(file) {
  try {
    return statSync(file).isFile();
  } catch {
    return false;
  }
}

const openclawHome = (env) => env.OPENCLAW_HOME?.trim() || os.homedir();

/** Expands the `~` (or `$OPENCLAW_HOME`) that OpenClaw prints in front of paths. */
export function expandHome(value, home = os.homedir()) {
  const match = /^(?:~|\$OPENCLAW_HOME)(?=$|[\\/])/.exec(value);
  return match ? path.join(home, value.slice(match[0].length)) : value;
}

/** The JSON value in a command's output, which may carry other lines around it. */
export function parseJson(output) {
  const text = output.trim();
  const attempts = [text];
  for (const match of text.matchAll(/^[[{]/gm)) {
    const rest = text.slice(match.index);
    const end = Math.max(rest.lastIndexOf("}"), rest.lastIndexOf("]"));
    attempts.push(rest, rest.slice(0, end + 1));
  }
  attempts.push(text.split("\n").at(-1));
  for (const attempt of attempts) {
    try {
      return JSON.parse(attempt);
    } catch {
      // Try the next candidate.
    }
  }
  throw new Error(`unexpected output from OpenClaw: ${text.slice(0, 300) || "(nothing)"}`);
}

function searchPath(names, env) {
  for (const folder of (env.PATH ?? env.Path ?? "").split(path.delimiter).filter(Boolean)) {
    for (const name of names) {
      if (isFile(path.join(folder, name))) {
        return path.join(folder, name);
      }
    }
  }
  return null;
}

/** The script that a Windows npm or pnpm `openclaw.cmd` starts. */
export function shimTarget(text, folder) {
  const match = /"([^"\r\n]*\.(?:mjs|cjs|js))"/i.exec(text);
  if (!match) {
    return null;
  }
  const script = match[1].replace(/%~?dp0%?\\?/i, () => `${folder}${path.sep}`);
  return path.resolve(script.replaceAll("\\", path.sep));
}

/**
 * How to start the OpenClaw command line without a shell, so that arguments arrive unchanged.
 * Returns null when it is not installed.
 */
export function findOpenclaw(explicit, env = process.env, platform = process.platform) {
  const names =
    platform === "win32" ? ["openclaw.cmd", "openclaw.exe", "openclaw.bat"] : ["openclaw"];
  const file = explicit ? path.resolve(explicit) : searchPath(names, env);
  if (!file || !isFile(file)) {
    return null;
  }
  if (/\.(?:mjs|cjs|js)$/i.test(file)) {
    return { command: process.execPath, args: [file] };
  }
  if (!/\.(?:cmd|bat)$/i.test(file)) {
    return { command: file, args: [] };
  }
  const script = shimTarget(readFileSync(file, "utf8"), path.dirname(file));
  if (!script || !isFile(script)) {
    throw new Error(
      `Could not read where ${file} points to. Pass --openclaw <path to openclaw.mjs>.`,
    );
  }
  const beside = path.join(path.dirname(file), "node.exe");
  const node = isFile(beside) ? beside : searchPath(["node.exe"], env);
  return { command: node ?? process.execPath, args: [script] };
}

export class CommandError extends Error {
  constructor(result) {
    const tail = result.output.trim().split("\n").slice(-30).join("\n");
    super(`"openclaw ${result.args.join(" ")}" failed:\n${tail}`);
    this.name = "CommandError";
  }
}

/** Returns a function that runs one OpenClaw command and reports how it went. */
export function openclawRunner(target, { profile, env = process.env } = {}) {
  const base = [...target.args, ...(profile ? ["--profile", profile] : [])];
  return function openclaw(args, { inherit = false, timeoutMs = COMMAND_TIMEOUT_MS } = {}) {
    const result = spawnSync(target.command, [...base, ...args], {
      env,
      encoding: "utf8",
      windowsHide: true,
      maxBuffer: 64 * 1024 * 1024,
      // No keyboard input unless asked for: a command must never sit waiting at a question.
      stdio: inherit ? "inherit" : ["ignore", "pipe", "pipe"],
      timeout: inherit ? undefined : timeoutMs,
    });
    const output = [result.stdout, result.stderr, result.error?.message].filter(Boolean).join("\n");
    return { ok: result.status === 0, stdout: result.stdout ?? "", output, args };
  };
}

export function configFilePath(openclaw) {
  const json = openclaw(["config", "file", "--json"]);
  if (json.ok) {
    return expandHome(parseJson(json.stdout).path, openclawHome(process.env));
  }
  // Older versions only print the path.
  const plain = openclaw(["config", "file"]);
  const line = plain.stdout
    .split("\n")
    .map((entry) => entry.trim())
    .findLast((entry) => /\.json5?$/i.test(entry));
  if (!plain.ok || !line) {
    throw new CommandError(plain);
  }
  return expandHome(line, openclawHome(process.env));
}

/** A setting's value, or undefined when it is not set. */
export function configGet(openclaw, key) {
  const result = openclaw(["config", "get", key, "--json"]);
  if (result.ok) {
    return parseJson(result.stdout);
  }
  if (UNSET.test(result.output)) {
    return undefined;
  }
  throw new CommandError(result);
}

/** Folders that can be OpenClaw's state folder, most likely first. */
export function stateDirs({ configPath, profile, env = process.env }) {
  const home = openclawHome(env);
  const override = env.OPENCLAW_STATE_DIR?.trim();
  const suffix = profile && profile !== "default" ? `-${profile}` : "";
  const folders = [
    override && path.resolve(expandHome(override, home)),
    path.join(home, `.openclaw${suffix}`),
    configPath && path.dirname(configPath),
  ];
  return [...new Set(folders.filter(Boolean))];
}

/** Where the recorder can be writing, given its `dataDir` setting. */
export function dataDirs(configured, states) {
  const folder = expandHome(configured?.trim() || PLUGIN_ID);
  if (path.isAbsolute(folder)) {
    return [path.normalize(folder)];
  }
  return states.map((state) => path.resolve(state, folder));
}

/** The newest status.json among the candidate data folders. */
export function readStatus(folders) {
  let newest = null;
  for (const dataDir of folders) {
    try {
      const status = JSON.parse(readFileSync(path.join(dataDir, "status.json"), "utf8"));
      if (!newest || Date.parse(status.updatedAt) > Date.parse(newest.updatedAt)) {
        newest = { ...status, dataDir };
      }
    } catch {
      // Not there (yet), or being rewritten right now.
    }
  }
  return newest;
}

function processAlive(pid) {
  try {
    return pid > 0 && process.kill(pid, 0);
  } catch (error) {
    return error.code === "EPERM";
  }
}

export function isRunning(status, now = Date.now()) {
  return Boolean(
    status?.running && now - Date.parse(status.updatedAt) < FRESH_MS && processAlive(status.pid),
  );
}

export const attachedAccounts = (status) =>
  Object.entries(status?.accounts ?? {}).filter(([, account]) => account.attached);

export const recordedCount = (status) =>
  Object.values(status?.accounts ?? {}).reduce((sum, account) => sum + (account.recorded ?? 0), 0);

function hasLogin(folder) {
  try {
    return Boolean(JSON.parse(readFileSync(path.join(folder, "creds.json"), "utf8")).me?.id);
  } catch {
    return false;
  }
}

/** True when a WhatsApp login (a scanned QR code) is saved for any account. */
export function whatsappLinked(channelConfig, states, env = process.env) {
  const accounts = channelConfig?.accounts ?? {};
  const override = env.OPENCLAW_OAUTH_DIR?.trim();
  const bases = override
    ? [expandHome(override)]
    : states.map((state) => path.join(state, "credentials"));
  const folders = [];
  for (const base of bases) {
    // Logins made by old versions sit directly in the credentials folder.
    folders.push(base);
    for (const id of ["default", ...Object.keys(accounts)]) {
      folders.push(path.join(base, "whatsapp", id));
    }
  }
  for (const account of Object.values(accounts)) {
    if (account?.authDir) {
      folders.push(expandHome(account.authDir));
    }
  }
  return folders.some(hasLogin);
}

/** The files under `folder` as paths relative to it. Links are not followed. */
function listFiles(folder, prefix = "") {
  const found = [];
  for (const entry of readdirSync(path.join(folder, prefix), { withFileTypes: true })) {
    const relative = path.join(prefix, entry.name);
    if (entry.isDirectory()) {
      found.push(...listFiles(folder, relative));
    } else if (entry.isFile()) {
      found.push(relative);
    }
  }
  return found;
}

/** True when every file of `source` is in `copy` with the same content. */
export function sameFiles(source, copy) {
  if (!copy || !existsSync(copy)) {
    return false;
  }
  return listFiles(source).every((name) => {
    const other = path.join(copy, name);
    return isFile(other) && readFileSync(other).equals(readFileSync(path.join(source, name)));
  });
}

/** What the database holds, or null when there is no database yet. */
export async function databaseSummary(dataDir) {
  const file = path.join(dataDir, "wa.db");
  if (!existsSync(file)) {
    return null;
  }
  const { DatabaseSync } = await import("node:sqlite");
  const db = new DatabaseSync(file, { readOnly: true });
  try {
    db.exec("PRAGMA busy_timeout = 5000");
    const totals = db
      .prepare(
        `SELECT COUNT(*) AS messages, COUNT(DISTINCT account || ' ' || jid) AS chats,
                datetime(MAX(timestamp), 'unixepoch', 'localtime') AS latest
         FROM messages`,
      )
      .get();
    const files = db
      .prepare(
        `SELECT media_status AS status, COUNT(*) AS count FROM messages
         WHERE media_status IS NOT NULL GROUP BY media_status ORDER BY media_status`,
      )
      .all();
    return { ...totals, files };
  } finally {
    db.close();
  }
}
