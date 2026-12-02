// Plugin settings (plugins.entries.wa-plugin-db.config in openclaw.json).
import os from "node:os";
import path from "node:path";

export const DATA_DIR_NAME = "wa-plugin-db";

export function resolveSettings(raw) {
  const config = raw && typeof raw === "object" ? raw : {};
  const maxMediaMB = Number(config.maxMediaMB);
  return {
    dataDir:
      typeof config.dataDir === "string" && config.dataDir.trim() ? config.dataDir.trim() : "",
    saveMedia: config.saveMedia !== false,
    saveStatusMedia: config.saveStatusMedia === true,
    maxMediaBytes: Number.isFinite(maxMediaMB) && maxMediaMB > 0 ? maxMediaMB * 1024 * 1024 : 0,
    offlineDrain: config.offlineDrain !== false,
  };
}

/** The data folder: the configured one, else `<OpenClaw state folder>/wa-plugin-db`. */
export function resolveDataDir(settings, stateDir) {
  let dir = settings.dataDir;
  if (dir === "~" || dir.startsWith("~/") || dir.startsWith("~\\")) {
    dir = path.join(os.homedir(), dir.slice(2));
  }
  if (dir && path.isAbsolute(dir)) {
    return path.normalize(dir);
  }
  if (!stateDir) {
    throw new Error("OpenClaw state folder is not known yet");
  }
  return path.resolve(stateDir, dir || DATA_DIR_NAME);
}
