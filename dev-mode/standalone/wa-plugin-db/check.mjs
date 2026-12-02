#!/usr/bin/env node
// Says whether the recorder is running and what it has stored. Changes nothing.
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import {
  attachedAccounts,
  configFilePath,
  configGet,
  databaseSummary,
  dataDirs,
  expandHome,
  findOpenclaw,
  isRunning,
  openclawRunner,
  PLUGIN_ID,
  readStatus,
  recordedCount,
  requireNode,
  stateDirs,
} from "./shared.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const INSTALL = `node "${path.join(HERE, "install.mjs")}"`;
const HELP = `Usage: node check.mjs [--openclaw <path>] [--profile <name>] [--data-dir <folder>]
Exit code: 0 recording or ready, 10 something has to be done first, 1 error.`;

function candidates(options) {
  if (options["data-dir"]) {
    return [path.resolve(expandHome(options["data-dir"]))];
  }
  let configPath;
  let configured;
  // Without the OpenClaw command the usual folders are still searched.
  try {
    const target = findOpenclaw(options.openclaw);
    if (target) {
      const openclaw = openclawRunner(target, { profile: options.profile });
      configPath = configFilePath(openclaw);
      configured = configGet(openclaw, `plugins.entries.${PLUGIN_ID}.config.dataDir`);
    }
  } catch (error) {
    console.log(`Note: OpenClaw did not tell its settings: ${error.message.split("\n")[0]}`);
  }
  return dataDirs(configured, stateDirs({ configPath, profile: options.profile }));
}

function verdict(status, stored) {
  if (!status) {
    return [
      "NOT_RUNNING",
      `The recorder has never started. Install it with ${INSTALL}, or restart the gateway: openclaw gateway restart`,
    ];
  }
  if (!isRunning(status)) {
    return [
      "NOT_RUNNING",
      "The gateway (or the recorder in it) is not running: openclaw gateway restart, then run this again after a minute.",
    ];
  }
  if (attachedAccounts(status).length === 0) {
    return [
      "NOT_CONNECTED",
      "WhatsApp is not connected: see openclaw channels status --channel whatsapp. To link it, a person runs openclaw channels login --channel whatsapp and scans the QR code.",
    ];
  }
  if (!stored && recordedCount(status) === 0) {
    return [
      "WAITING_FOR_MESSAGES",
      "Send a WhatsApp message to or from this number, then run this again.",
    ];
  }
  return ["RECORDING", "Nothing to do."];
}

async function main() {
  const { values } = parseArgs({
    options: {
      openclaw: { type: "string" },
      profile: { type: "string" },
      "data-dir": { type: "string" },
      help: { type: "boolean", short: "h" },
    },
  });
  if (values.help) {
    console.log(HELP);
    return;
  }
  requireNode();
  const folders = candidates(values);
  const status = readStatus(folders);
  const dataDir =
    status?.dataDir ??
    folders.find((folder) => existsSync(path.join(folder, "wa.db"))) ??
    folders[0];
  console.log(`Data folder: ${dataDir}`);
  if (status) {
    console.log(
      isRunning(status)
        ? `Recorder: running since ${status.startedAt} (process ${status.pid})`
        : `Recorder: not running (last report ${status.updatedAt})`,
    );
  }
  for (const [id, account] of Object.entries(status?.accounts ?? {})) {
    console.log(
      `Account "${id}": ${account.attached ? "connected" : "not connected"}, ${account.recorded} messages since the start, last at ${account.lastMessageAt ?? "-"}`,
    );
  }
  let database = null;
  try {
    database = await databaseSummary(dataDir);
  } catch (error) {
    console.log(`Database: cannot be read: ${error.message}`);
  }
  if (database) {
    console.log(
      `Database: ${database.messages} messages in ${database.chats} chats, newest ${database.latest ?? "-"}`,
    );
    const files = database.files.map((entry) => `${entry.status} ${entry.count}`).join(", ");
    console.log(`Files: ${files || "none yet"}`);
  }
  if (status?.lastError) {
    console.log(`Last problem (${status.lastError.at}): ${status.lastError.message}`);
  }
  const [result, next] = verdict(status, database?.messages);
  console.log(`\nRESULT: ${result}\nDATA: ${dataDir}\nNEXT: ${next}`);
  process.exitCode = result.startsWith("NOT_") ? 10 : 0;
}

try {
  await main();
} catch (error) {
  console.log(`\nRESULT: ERROR\nNEXT: ${error.message}`);
  process.exitCode = 1;
}
