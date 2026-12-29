//!src/update/legacy-rollback-source.ts
const LEGACY_ROLLBACK_SOURCE=String.raw`
function collectPreserved(dir, suffix, since, depth, found) {
  let entries = [];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return found;
  }
  for (const entry of entries) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (depth > 0 && !["git-install", "npm", "node_modules", "tmp", "logs"].includes(entry.name)) {
        collectPreserved(file, suffix, since, depth - 1, found);
      }
    } else if (entry.name.endsWith(suffix) && fs.lstatSync(file).ctimeMs >= since) {
      found.push(file.slice(0, -suffix.length));
    }
  }
  return found;
}

function restoreState(files, suffix) {
  const restored = new Set(files);
  for (const file of files) {
    for (const companion of ["-wal", "-journal", "-shm", ".seal"]) {
      if (!restored.has(file + companion)) {
        fs.rmSync(file + companion, { force: true });
      }
    }
  }
  for (const file of files) {
    if (fs.existsSync(file + suffix)) {
      fs.renameSync(file + suffix, file);
    }
  }
}

function retirePlans(stateDir, generation, since = 0) {
  const applied = path.join(stateDir, ".upgraded-" + generation + ".json");
  if ((fs.lstatSync(applied, { throwIfNoEntry: false })?.ctimeMs ?? -Infinity) >= since) {
    let record;
    try {
      record = JSON.parse(fs.readFileSync(applied, "utf8"));
    } catch (error) {
      if (error?.code !== "ENOENT") throw error;
    }
    // Keep the current trial's record on failure so interrupted removals replay.
    for (const op of record?.ops ?? []) {
      if (op.kind === "add") fs.rmSync(op.live, { force: true });
    }
    fs.rmSync(applied, { force: true });
  }
  for (const entry of fs.readdirSync(stateDir)) {
    if (!entry.startsWith(".upgrade-" + generation + "-")) continue;
    const dir = path.join(stateDir, entry);
    if (fs.lstatSync(dir).ctimeMs < since) continue;
    let plan;
    try {
      plan = JSON.parse(fs.readFileSync(path.join(dir, "plan.json"), "utf8"));
    } catch {}
    for (const op of plan?.ops ?? []) {
      if (op.kind === "add" && op.next && !fs.existsSync(op.next)) {
        fs.rmSync(op.live, { force: true });
      }
    }
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
`;
//!src/update/link-source.ts
const LINK_SOURCE=String.raw`
function switchLink(target) {
  const temporary = path.join(prefix, ".openclaw.release-link-" + process.pid + "-" + Date.now());
  const old = fs.lstatSync(slot, { throwIfNoEntry: false }) ? fs.readlinkSync(slot) : null;
  fs.symlinkSync(linked(target), temporary, "junction");
  if (process.platform === "win32") fs.rmSync(slot, { force: true });
  fs.renameSync(temporary, slot);
  // As the store switch does, count retention age from deselection, not prepare.
  if (old) {
    let release = linked(old);
    while (path.dirname(release) !== release && path.dirname(release) !== path.join(prefix, "releases")) release = path.dirname(release);
    if (path.dirname(release) === path.join(prefix, "releases")) {
      try { const now = new Date(); fs.utimesSync(release, now, now); } catch {}
    }
  }
}
function finishSwitch() {
  if (fs.lstatSync(slot, { throwIfNoEntry: false })) return;
  const waiting = fs.readdirSync(prefix).filter((name) => name.startsWith(".openclaw.release-link-"))
    .map((name) => path.join(prefix, name))
    .sort((a, b) => fs.lstatSync(b).mtimeMs - fs.lstatSync(a).mtimeMs)[0];
  if (waiting) fs.renameSync(waiting, slot);
}
`;export{LEGACY_ROLLBACK_SOURCE as n,LINK_SOURCE as t};