// status.json in the data folder tells install.mjs and check.mjs whether recording works.
import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import path from "node:path";

const SAVE_DELAY_MS = 1_000;

export function createStatus(dataDir) {
  const file = path.join(dataDir, "status.json");
  const state = {
    plugin: "wa-plugin-db",
    pid: process.pid,
    running: false,
    startedAt: null,
    updatedAt: null,
    dataDir,
    accounts: {},
    filesSaved: 0,
    filesFailed: 0,
    lastError: null,
  };
  let timer = null;

  const account = (id) =>
    (state.accounts[id] ??= {
      attached: false,
      connected: false,
      attachedAt: null,
      recorded: 0,
      lastMessageAt: null,
    });

  function write() {
    clearTimeout(timer);
    timer = null;
    // Only the copy of the plugin whose service started reports (see recorder.js).
    if (!state.startedAt) {
      return;
    }
    state.updatedAt = new Date().toISOString();
    const text = `${JSON.stringify(state, null, 2)}\n`;
    try {
      mkdirSync(dataDir, { recursive: true });
      writeFileSync(`${file}.tmp`, text);
      renameSync(`${file}.tmp`, file);
    } catch {
      // A reader can block the rename on Windows; the next write tries again.
    }
  }

  const writeSoon = () => {
    if (!timer) {
      timer = setTimeout(write, SAVE_DELAY_MS);
      timer.unref?.();
    }
  };

  return {
    state,
    flush: write,
    running(value) {
      state.running = value;
      if (value) {
        state.startedAt = new Date().toISOString();
      }
      write();
    },
    attached(id) {
      Object.assign(account(id), {
        attached: true,
        connected: true,
        attachedAt: new Date().toISOString(),
      });
      write();
    },
    detached(id) {
      Object.assign(account(id), { attached: false, connected: false });
      writeSoon();
    },
    connected(id, value) {
      account(id).connected = value;
      writeSoon();
    },
    recorded(id, count, timestamp) {
      const entry = account(id);
      entry.recorded += count;
      entry.lastMessageAt = new Date(timestamp * 1000).toISOString();
      writeSoon();
    },
    file(saved) {
      state[saved ? "filesSaved" : "filesFailed"] += 1;
      writeSoon();
    },
    error(message) {
      state.lastError = { message, at: new Date().toISOString() };
      writeSoon();
    },
  };
}
