#!/usr/bin/env node
// Adds the WhatsApp recorder to an OpenClaw that is already set up, and takes it to the point
// where messages are being recorded. Safe to run again. AI agents: read INSTALL.md.
import { existsSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import {
  attachedAccounts,
  CommandError,
  configFilePath,
  configGet,
  dataDirs,
  expandHome,
  findOpenclaw,
  isRunning,
  openclawRunner,
  parseJson,
  PLUGIN_ID,
  readStatus,
  recordedCount,
  requireNode,
  sameFiles,
  stateDirs,
  waitFor,
  whatsappLinked,
} from "./shared.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_DIR = path.join(HERE, "plugin");
const CHECK = `node "${path.join(HERE, "check.mjs")}"`;
const MINIMUM_OPENCLAW = "2026.4.15";
const INSTALL_TIMEOUT_MS = 10 * 60_000;
/** Written only when WhatsApp was never set up here: receive everything, send nothing. */
const RECORD_ONLY = {
  enabled: true,
  dmPolicy: "disabled",
  groupPolicy: "disabled",
  selfChatMode: true,
  sendReadReceipts: false,
};

const HELP = `Usage: node install.mjs [options]
  --openclaw <path>  the openclaw command, when it is not on PATH
  --profile <name>   the OpenClaw profile to install into
  --data-dir <path>  folder for the database and files (default: openclaw-whatsapp in your home
                     folder; in a container: <OpenClaw folder>/${PLUGIN_ID})
  --no-login         do not start the QR code login, only say what to run
  --no-restart       never restart the gateway
  --wait <seconds>   longest wait for the gateway at each step (default 60)
Exit code: 0 done, 10 a person or agent has to do something first, 1 error.`;

class Finish extends Error {
  constructor(result, next) {
    super(next);
    this.result = result;
  }
}
const actionRequired = (next) => new Finish("ACTION_REQUIRED", next);
const failure = (next) => new Finish("ERROR", next);
const step = (text) => console.log(`* ${text}`);

function readOptions() {
  const { values } = parseArgs({
    options: {
      openclaw: { type: "string" },
      profile: { type: "string" },
      "data-dir": { type: "string" },
      "no-login": { type: "boolean" },
      "no-restart": { type: "boolean" },
      wait: { type: "string", default: "60" },
      help: { type: "boolean", short: "h" },
    },
  });
  const seconds = Number(values.wait);
  if (!(seconds >= 0)) {
    throw new Error("--wait needs a number of seconds");
  }
  return {
    openclaw: values.openclaw,
    profile: values.profile,
    dataDir: values["data-dir"],
    noLogin: values["no-login"],
    noRestart: values["no-restart"],
    waitMs: seconds * 1000,
    help: values.help,
  };
}

function olderThan(version, minimum) {
  const [have, need] = [version, minimum].map((text) => text.split(".").map(Number));
  const index = need.findIndex((part, position) => part !== have[position]);
  return index >= 0 && have[index] < need[index];
}

/**
 * A data folder outside OpenClaw's own, or undefined to stay inside it. Outside is better:
 * OpenClaw copies its folder when it upgrades, and stops agents from querying databases in it.
 * Containers and moved OpenClaw folders usually keep only that folder, so those stay inside.
 */
function outsideDataDir(profile, states) {
  const keepInside =
    process.env.OPENCLAW_STATE_DIR ||
    process.env.KUBERNETES_SERVICE_HOST ||
    existsSync("/.dockerenv") ||
    existsSync("/run/.containerenv") ||
    dataDirs(undefined, states).some((folder) => existsSync(path.join(folder, "wa.db")));
  const suffix = profile && profile !== "default" ? `-${profile}` : "";
  return keepInside ? undefined : path.join(os.homedir(), `openclaw-whatsapp${suffix}`);
}

async function install(options, report) {
  const cli = options.profile ? `openclaw --profile ${options.profile}` : "openclaw";
  const target = findOpenclaw(options.openclaw);
  if (!target) {
    throw actionRequired(
      "OpenClaw was not found. Install it (npm install -g openclaw), set it up (openclaw onboard) and run this again. If it is installed somewhere else, add --openclaw <path>.",
    );
  }
  const openclaw = openclawRunner(target, { profile: options.profile });
  const run = (args, how) => {
    const result = openclaw(args, how);
    if (!result.ok) {
      throw new CommandError(result);
    }
    return result;
  };
  const get = (key) => configGet(openclaw, key);
  const set = (key, value) => run(["config", "set", key, JSON.stringify(value), "--strict-json"]);

  // ---- Is this an OpenClaw the recorder can go into? ----
  const version = /\d{4}\.\d{1,2}\.\d{1,2}/.exec(run(["--version"]).stdout)?.[0];
  if (version && olderThan(version, MINIMUM_OPENCLAW)) {
    throw actionRequired(
      `OpenClaw ${version} is too old: ${MINIMUM_OPENCLAW} or newer is needed. Ask your user to update it, then run this again.`,
    );
  }
  step(`Found OpenClaw ${version ?? "(unknown version)"}.`);
  const onboard = `A person has to set OpenClaw up first: run \`${cli} onboard\` in a terminal (the AI model step can be skipped). Then run this again.`;
  const configPath = configFilePath(openclaw);
  if (!existsSync(configPath)) {
    throw actionRequired(onboard);
  }
  const mode = get("gateway.mode");
  if (mode === "remote") {
    throw actionRequired(
      "OpenClaw here only connects to a gateway on another machine. Run this installer on that machine.",
    );
  }
  if (!mode) {
    throw actionRequired(onboard);
  }

  // Choices the owner made are never overridden.
  const channel = get("channels.whatsapp");
  if (get("plugins.enabled") === false) {
    throw actionRequired(
      `All plugins are switched off. Ask your user; to switch them on: ${cli} config set plugins.enabled true`,
    );
  }
  const denied = [get("plugins.deny") ?? []]
    .flat()
    .filter((id) => id === "whatsapp" || id === PLUGIN_ID);
  if (denied.length > 0) {
    throw actionRequired(
      `plugins.deny blocks: ${denied.join(", ")}. Ask your user; it has to be removed from that list before this can continue.`,
    );
  }
  if (channel?.enabled === false) {
    throw actionRequired(
      `WhatsApp is switched off here. Ask your user; to switch it on: ${cli} config set channels.whatsapp.enabled true`,
    );
  }
  if (get("plugins.entries.whatsapp.enabled") === false) {
    throw actionRequired(
      `The WhatsApp plugin is switched off here. Ask your user; to switch it on: ${cli} plugins enable whatsapp`,
    );
  }

  const states = stateDirs({ configPath, profile: options.profile });
  const linked = () => whatsappLinked(channel, states);
  const wasLinked = linked();
  let changedAt = 0;
  const change = (text) => {
    changedAt ||= Date.now();
    step(text);
  };

  // ---- Plugins ----
  const listPlugins = () => {
    const { plugins } = parseJson(run(["plugins", "list", "--json"]).stdout);
    return new Map(plugins.map((plugin) => [plugin.id, plugin]));
  };
  const helpTexts = new Map();
  /** The flags among `flags` that this OpenClaw's `plugins <command>` knows. */
  const known = (command, flags) => {
    if (!helpTexts.has(command)) {
      helpTexts.set(command, openclaw(["plugins", command, "--help"]).output);
    }
    return flags.filter((flag) => helpTexts.get(command).includes(flag));
  };
  const allow = (id) => {
    const allowed = get("plugins.allow");
    // A missing or empty list allows everything; adding to an empty one would block the rest.
    if (Array.isArray(allowed) && allowed.length > 0 && !allowed.includes(id)) {
      change(`Adding "${id}" to the allowed plugins.`);
      set("plugins.allow", [...allowed, id]);
    }
  };
  const enable = (id) => {
    allow(id);
    if (listPlugins().get(id)?.enabled) {
      return;
    }
    change(`Enabling the "${id}" plugin.`);
    const flags = known("enable", ["--accept-capabilities"]);
    const result = openclaw(["plugins", "enable", id, ...flags]);
    if (!listPlugins().get(id)?.enabled) {
      throw failure(
        `The "${id}" plugin could not be enabled.\n${new CommandError(result).message}`,
      );
    }
  };

  // Allowed before installed: a plugin that is not on a non-empty allow list never loads.
  allow("whatsapp");
  if (!listPlugins().has("whatsapp")) {
    const flags = ["--force", ...known("install", ["--accept-capabilities", "--no-enable"])];
    // Some versions cannot pick a matching release by themselves: name theirs.
    const specs = [
      "npm:@openclaw/whatsapp",
      version && `npm:@openclaw/whatsapp@${version}`,
      "@openclaw/whatsapp",
    ].filter(Boolean);
    let result;
    for (const spec of specs) {
      change(`Installing the WhatsApp plugin (${spec}). This can take a few minutes.`);
      result = openclaw(["plugins", "install", spec, ...flags], { timeoutMs: INSTALL_TIMEOUT_MS });
      if (listPlugins().has("whatsapp")) {
        break;
      }
    }
    if (!listPlugins().has("whatsapp")) {
      throw failure(
        `The WhatsApp plugin could not be installed.\n${new CommandError(result).message}`,
      );
    }
  }

  if (channel === undefined && !wasLinked) {
    change("Setting WhatsApp to record only: OpenClaw will not answer or send anything.");
    set("channels.whatsapp", { ...get("channels.whatsapp"), ...RECORD_ONLY });
  } else if (channel?.dmPolicy !== "disabled" || channel?.groupPolicy !== "disabled") {
    step("WhatsApp was already in use here, so its settings stay as they are.");
  }
  enable("whatsapp");

  // The folder is chosen before the recorder first starts, so nothing lands anywhere else.
  const dataDirKey = `plugins.entries.${PLUGIN_ID}.config.dataDir`;
  let dataDir = get(dataDirKey);
  let wanted = options.dataDir && path.resolve(expandHome(options.dataDir));
  if (!wanted && dataDir === undefined) {
    wanted = outsideDataDir(options.profile, states);
  }
  if (wanted && wanted !== dataDir) {
    change(`Keeping the database and files in ${wanted}.`);
    set(dataDirKey, wanted);
    dataDir = wanted;
  }

  allow(PLUGIN_ID);
  if (!sameFiles(PLUGIN_DIR, listPlugins().get(PLUGIN_ID)?.rootDir)) {
    change("Installing the recorder plugin.");
    const flags = ["--force", ...known("install", ["--accept-capabilities"])];
    run(["plugins", "install", PLUGIN_DIR, ...flags], { timeoutMs: INSTALL_TIMEOUT_MS });
  }
  enable(PLUGIN_ID);
  const record = listPlugins().get(PLUGIN_ID);
  if (!record || record.status === "error") {
    throw failure(
      `OpenClaw cannot load the recorder: ${record?.error ?? `see ${cli} plugins list`}`,
    );
  }

  // ---- The gateway ----
  const folders = dataDirs(dataDir, states);
  report.dataDir = folders[0];
  /** The recorder's report, when it runs and started no earlier than `since`. */
  const running = (since) => () => {
    const status = readStatus(folders);
    if (!isRunning(status) || Date.parse(status.startedAt) < since) {
      return null;
    }
    report.dataDir = status.dataDir;
    return status;
  };
  const connected = () => {
    const status = running(changedAt)();
    return status && attachedAccounts(status).length > 0 ? status : null;
  };

  let restarted = false;
  const restart = async () => {
    if (options.noRestart) {
      throw actionRequired(
        `Restart the OpenClaw gateway (${cli} gateway restart), then run: ${CHECK}`,
      );
    }
    if (process.env.OPENCLAW_SHELL === "exec") {
      throw actionRequired(
        `You are running inside OpenClaw, and restarting its gateway ends your current turn. Tell your user, run \`${cli} gateway restart\` as your last action, and next time run: ${CHECK}`,
      );
    }
    step("Restarting the OpenClaw gateway.");
    changedAt = Date.now();
    restarted = true;
    const result = openclaw(["gateway", "restart"], { timeoutMs: INSTALL_TIMEOUT_MS });
    const patience = result.ok ? options.waitMs * 2 : Math.min(options.waitMs, 15_000);
    if (!(await waitFor(running(changedAt), patience))) {
      throw actionRequired(
        `The recorder has not started. Make sure the gateway is running (${cli} gateway status; without a service: ${cli} gateway install, then ${cli} gateway start; or keep ${cli} gateway run open in its own terminal). Then run: ${CHECK}\nOutput of the restart:\n${result.output.trim()}`,
      );
    }
  };

  // Newer versions load a new plugin into the running gateway; older ones need the restart.
  if (!(await waitFor(running(changedAt), Math.min(options.waitMs, 20_000)))) {
    await restart();
  }
  step("The recorder is running inside the OpenClaw gateway.");

  // ---- WhatsApp ----
  const login = () => {
    const command = `${cli} channels login --channel whatsapp`;
    const scan =
      "scan the QR code with the phone (WhatsApp > Settings > Linked devices > Link a device)";
    const noPerson = process.env.OPENCLAW_SHELL === "exec" || !process.stdin.isTTY;
    if (options.noLogin || noPerson || !process.stdout.isTTY) {
      throw actionRequired(
        `WhatsApp has to be linked, and only a person can do that. Ask your user to run \`${command}\` in their own terminal and ${scan}. (If you are the OpenClaw agent and have the whatsapp_login tool, show them its QR code instead.) Then run this installer again.`,
      );
    }
    step(`Linking WhatsApp: ${scan}.`);
    const result = openclaw(["channels", "login", "--channel", "whatsapp"], { inherit: true });
    if (!result.ok && !linked()) {
      throw actionRequired(
        `The WhatsApp login did not finish. Run this installer again and scan the code promptly. If it fails with "Connection Failure" (status 405) before any code appears, WhatsApp rejects this WhatsApp plugin as outdated: run \`${cli} plugins update whatsapp\` and try again.`,
      );
    }
  };

  const firstWait = wasLinked ? options.waitMs : Math.min(options.waitMs, 5_000);
  let status = await waitFor(connected, firstWait);
  if (!status && !linked()) {
    login();
    status = await waitFor(connected, options.waitMs);
  }
  if (!status && !restarted) {
    await restart();
    status = await waitFor(connected, options.waitMs);
  }
  if (!status) {
    throw actionRequired(
      `WhatsApp is not connected. \`${cli} channels status --channel whatsapp\` shows why. If it says logged out: ${cli} channels logout --channel whatsapp, then ${cli} channels login --channel whatsapp. Then run: ${CHECK}`,
    );
  }
  step("WhatsApp is connected. Waiting a moment for a first message.");
  const received = await waitFor(
    () => recordedCount(connected()) > 0,
    Math.min(options.waitMs, 30_000),
  );
  return received
    ? { result: "RECORDING", next: `Nothing else to do. To check at any time: ${CHECK}` }
    : {
        result: "INSTALLED_AND_CONNECTED",
        next: `Send a WhatsApp message to or from this number, then confirm with: ${CHECK}`,
      };
}

const report = { dataDir: null };

function finish({ result, next }) {
  console.log(`\nRESULT: ${result}`);
  if (report.dataDir) {
    console.log(`DATA: ${report.dataDir}`);
  }
  console.log(`NEXT: ${next}`);
  process.exitCode = { ERROR: 1, ACTION_REQUIRED: 10 }[result] ?? 0;
}

try {
  const options = readOptions();
  if (options.help) {
    console.log(HELP);
  } else {
    requireNode();
    finish(await install(options, report));
  }
} catch (error) {
  finish(
    error instanceof Finish
      ? { result: error.result, next: error.message }
      : { result: "ERROR", next: `${error.message}\nFix this, then run the installer again.` },
  );
}
