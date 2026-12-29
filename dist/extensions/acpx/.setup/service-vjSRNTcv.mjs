import { a as RUN_CONFIGURED_COMMAND_SENTINEL, c as isOpenClawBridgeCommand, d as splitCommandParts, f as withNpmPackagePrefix, g as OPENCLAW_CODEX_CONFIG_ARG, h as LEGACY_CODEX_ACP_PACKAGE, i as toAcpMcpServers, l as renderAgentCommand, m as CODEX_ACP_PACKAGE, n as resolveAcpxPluginRoot, o as isClaudeAcpCommand, p as CODEX_ACP_BIN, r as resolveOpenClawRoot, s as isCodexAcpCommand, t as resolveAcpxPluginConfig, u as resolveAgentCommand } from "./config-CKhtmz2L.mjs";
import { a as hashAcpxProcessCommand, adoptAcpxStateDirectory, c as withAcpxLeaseArgs, d as ACPX_GATEWAY_INSTANCE_NAMESPACE, f as normalizeAcpxGatewayInstanceRecord, i as createAcpxProcessLeaseStore, l as withoutAcpxLeaseArgs, n as OPENCLAW_ACPX_LEASE_ID_ARG, o as openAcpxProcessLeaseStateStore, r as OPENCLAW_GATEWAY_INSTANCE_ID_ARG, s as readAcpxProcessLeaseIdentity, t as ACPX_PROBE_LEASE_SESSION_KEY, u as ACPX_GATEWAY_INSTANCE_KEY } from "./session-owner-migration-BTgnAr5p.mjs";
import { n as withNativeCliLaunches } from "./native-cli-launch-DC0ClmsJ.mjs";
import { ACPX_STALE_HANDLE, AcpRuntimeError } from "../runtime-api.js";
import { i as resolveAcpPermissionRequest, n as hasAgentWarning } from "./permission-approval-gfxXhQlF.mjs";
import { t as resolveAcpxSessionResource } from "./session-resource-Ce-rFFyX.mjs";
import { createRequire } from "node:module";
import { finiteSecondsToTimerSafeMilliseconds } from "openclaw/plugin-sdk/number-runtime";
import { asOptionalRecord, isRecord, normalizeLowercaseStringOrEmpty, normalizeOptionalLowercaseString, normalizeStringEntries } from "openclaw/plugin-sdk/string-coerce-runtime";
import fs from "node:fs";
import path from "node:path";
import { isPidAlive, runExec, signalProcessTree } from "openclaw/plugin-sdk/process-runtime";
import { resolveSessionMaintenanceConfig } from "openclaw/plugin-sdk/session-store-runtime";
import os, { availableParallelism } from "node:os";
import fs$1 from "node:fs/promises";
import { isDeepStrictEqual } from "node:util";
import { randomUUID } from "node:crypto";
import { formatErrorMessage } from "openclaw/plugin-sdk/error-runtime";
import { logError } from "openclaw/plugin-sdk/logging-core";
import { escapeRegExp, sliceUtf16Safe } from "openclaw/plugin-sdk/text-utility-runtime";
import { raceWithTimeout } from "openclaw/plugin-sdk/time-runtime";
import { AcpxRuntime, createAgentRegistry, createFileSessionStore, decodeAcpxRuntimeHandleState, isRequestedModelUnsupportedError } from "acpx/runtime";
import { tryReadJson } from "@openclaw/fs-safe/json";
import { parse, stringify } from "smol-toml";
import { setTimeout as setTimeout$1 } from "node:timers/promises";
import { AsyncLocalStorage } from "node:async_hooks";
import { redactSensitiveText } from "openclaw/plugin-sdk/security-runtime";
import { KeyedAsyncQueue } from "openclaw/plugin-sdk/keyed-async-queue";
// extensions/acpx/src/adapter-wrapper-script.ts
const DIAGNOSTIC_REDACTION_RULES = [
	{
		source: String.raw`(authorization\s*[:=]\s*bearer\s+)[^\s'"<>]+`,
		flags: "gi",
		replacement: "$1[REDACTED]"
	},
	{
		source: String.raw`((?:api[_-]?key|apiKey|access[_-]?token|refresh[_-]?token|client[_-]?secret|token|secret|password|passwd|credential)\s*[:=]\s*)[^\s'"<>]+`,
		flags: "gi",
		replacement: "$1[REDACTED]"
	},
	{
		source: String.raw`("(?:apiKey|token|secret|password|passwd|accessToken|refreshToken)"\s*:\s*")[^"]+`,
		flags: "g",
		replacement: "$1[REDACTED]"
	},
	{
		source: String.raw`(["']?(?:api[-_]?key|apiKey|access[-_]?token|accessToken|refresh[-_]?token|refreshToken|id[-_]?token|idToken|auth[-_]?token|authToken|client[-_]?secret|clientSecret|app[-_]?secret|appSecret|token|secret|password|passwd|credential)["']?\s*[:=]\s*["']?)[^"',}\s<>]+`,
		flags: "gi",
		replacement: "$1[REDACTED]"
	},
	{
		source: String.raw`([?&](?:access[-_]?token|auth[-_]?token|refresh[-_]?token|api[-_]?key|client[-_]?secret|token|key|secret|password|pass|passwd|auth|signature)=)[^&\s'"<>]+`,
		flags: "gi",
		replacement: "$1[REDACTED]"
	},
	{
		source: String.raw`(--(?:api[-_]?key|token|secret|password|passwd)\s+)[^\s'"]+`,
		flags: "gi",
		replacement: "$1[REDACTED]"
	},
	{
		source: String.raw`-----BEGIN [A-Z ]*PRI` + String.raw`VATE KEY-----[\s\S]+?-----END [A-Z ]*PRI` + String.raw`VATE KEY-----`,
		flags: "g",
		replacement: "[REDACTED_PRIVATE_KEY]"
	},
	{
		source: String.raw`\b(sk-[A-Za-z0-9_-]{8,})\b`,
		flags: "g",
		replacement: "[REDACTED_OPENAI_KEY]"
	},
	{
		source: String.raw`\b(gh[pousr]_[A-Za-z0-9_]{20,})\b`,
		flags: "g",
		replacement: "[REDACTED_GITHUB_TOKEN]"
	},
	{
		source: String.raw`\b(github_pat_[A-Za-z0-9_]{20,})\b`,
		flags: "g",
		replacement: "[REDACTED_GITHUB_TOKEN]"
	},
	{
		source: String.raw`\b(xox[baprs]-[A-Za-z0-9-]{10,})\b`,
		flags: "g",
		replacement: "[REDACTED_SLACK_TOKEN]"
	},
	{
		source: String.raw`\b(gsk_[A-Za-z0-9_-]{10,})\b`,
		flags: "g",
		replacement: "[REDACTED_API_KEY]"
	},
	{
		source: String.raw`\b(AIza[0-9A-Za-z\-_]{20,})\b`,
		flags: "g",
		replacement: "[REDACTED_GOOGLE_KEY]"
	},
	{
		source: String.raw`\b(ya29\.[0-9A-Za-z_\-./+=]{10,})\b`,
		flags: "g",
		replacement: "[REDACTED_GOOGLE_TOKEN]"
	},
	{
		source: String.raw`\b(eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,})\b`,
		flags: "g",
		replacement: "[REDACTED_JWT]"
	},
	{
		source: String.raw`\b(pplx-[A-Za-z0-9_-]{10,})\b`,
		flags: "g",
		replacement: "[REDACTED_API_KEY]"
	},
	{
		source: String.raw`\b(npm_[A-Za-z0-9]{10,})\b`,
		flags: "g",
		replacement: "[REDACTED_NPM_TOKEN]"
	},
	{
		source: String.raw`\b(LTAI[A-Za-z0-9]{10,})\b`,
		flags: "g",
		replacement: "[REDACTED_ACCESS_KEY]"
	},
	{
		source: String.raw`\b(hf_[A-Za-z0-9]{10,})\b`,
		flags: "g",
		replacement: "[REDACTED_API_KEY]"
	},
	{
		source: String.raw`\bbot(\d{6,}:[A-Za-z0-9_-]{20,})\b`,
		flags: "g",
		replacement: "bot[REDACTED_TELEGRAM_TOKEN]"
	},
	{
		source: String.raw`\b(\d{6,}:[A-Za-z0-9_-]{20,})\b`,
		flags: "g",
		replacement: "[REDACTED_TELEGRAM_TOKEN]"
	}
];
function buildAdapterWrapperScript(params) {
	return `#!/usr/bin/env node
import { appendFileSync, existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { StringDecoder } from "node:string_decoder";
import { fileURLToPath } from "node:url";

function main() {
${params.envSetup}
const stderrLogFileNamePrefix = ${params.stderrLogFileNamePrefix ? JSON.stringify(params.stderrLogFileNamePrefix) : "undefined"};
const stderrLogMaxChars = 256 * 1024;

const openClawWrapperArgs = new Set([
  ${JSON.stringify(OPENCLAW_ACPX_LEASE_ID_ARG)},
  ${JSON.stringify(OPENCLAW_GATEWAY_INSTANCE_ID_ARG)},
  ${(params.openClawWrapperArgs ?? []).map((arg) => JSON.stringify(arg)).join(",\n  ")}
]);

function readOpenClawWrapperArg(args, name) {
  const index = args.indexOf(name);
  if (index < 0) {
    return undefined;
  }
  const value = args[index + 1];
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function readOpenClawWrapperArgs(args, name) {
  const values = [];
  for (let index = 0; index < args.length; index += 1) {
    if (args[index] !== name) {
      continue;
    }
    const value = args[index + 1];
    if (typeof value === "string" && value.trim()) {
      values.push(value.trim());
    }
    index += 1;
  }
  return values;
}

function safeDiagnosticFilePart(value) {
  const sanitized = String(value || "").replace(/[^A-Za-z0-9._-]/g, "_").slice(0, 120);
  return sanitized || "pid-" + process.pid;
}

function resolveStderrLogPath(args) {
  if (!stderrLogFileNamePrefix) {
    return undefined;
  }
  const leaseId =
    readOpenClawWrapperArg(args, ${JSON.stringify(OPENCLAW_ACPX_LEASE_ID_ARG)}) ||
    "pid-" + process.pid;
  const fileName = stderrLogFileNamePrefix + "." + safeDiagnosticFilePart(leaseId) + ".log";
  return fileURLToPath(new URL("./" + fileName, import.meta.url));
}

const diagnosticRedactionRules = ${JSON.stringify(DIAGNOSTIC_REDACTION_RULES)}.map((rule) => [
  new RegExp(rule.source, rule.flags),
  rule.replacement,
]);

function redactDiagnosticText(text) {
  let redacted = text;
  for (const [pattern, replacement] of diagnosticRedactionRules) {
    redacted = redacted.replace(pattern, replacement);
  }
  return redacted;
}

function tailUtf16Safe(text, maxChars) {
  let start = Math.max(0, text.length - maxChars);
  const startsInsideSurrogatePair =
    start > 0 &&
    start < text.length &&
    text.charCodeAt(start) >= 0xdc00 &&
    text.charCodeAt(start) <= 0xdfff &&
    text.charCodeAt(start - 1) >= 0xd800 &&
    text.charCodeAt(start - 1) <= 0xdbff;
  if (startsInsideSurrogatePair) {
    start += 1;
  }
  return text.slice(start);
}

let pendingStderrLogText = "";
// Pipe chunks can split a UTF-8 sequence. Preserve decoder state so diagnostic
// capture does not manufacture replacement characters between chunks.
const stderrDecoder = new StringDecoder("utf8");
const stderrPrivateKeyEndPattern = /-----END [A-Z ]*PRIVATE KEY-----/;

function hasUnclosedPrivateKeyBlock(text) {
  let lastBeginIndex = -1;
  for (const match of text.matchAll(/-----BEGIN [A-Z ]*PRIVATE KEY-----/g)) {
    lastBeginIndex = match.index ?? lastBeginIndex;
  }
  if (lastBeginIndex === -1) {
    return -1;
  }
  return stderrPrivateKeyEndPattern.test(text.slice(lastBeginIndex)) ? -1 : lastBeginIndex;
}

function writeRedactedStderrLog(text) {
  if (!stderrLogPath) {
    return;
  }
  if (!text) {
    return;
  }
  try {
    appendFileSync(stderrLogPath, redactDiagnosticText(text), "utf8");
    const current = readFileSync(stderrLogPath, "utf8");
    if (current.length > stderrLogMaxChars) {
      writeFileSync(stderrLogPath, tailUtf16Safe(current, stderrLogMaxChars), "utf8");
    }
  } catch {
    // Stderr capture is diagnostic-only; never break the ACP adapter.
  }
}

function redactIncompletePrivateKeyTail(text) {
  const unclosedPrivateKeyStart = hasUnclosedPrivateKeyBlock(text);
  if (unclosedPrivateKeyStart === -1) {
    return text;
  }
  return text.slice(0, unclosedPrivateKeyStart) + "[REDACTED_PRIVATE_KEY]";
}

function flushFinalizedStderrLogText() {
  const lastLineBreak = pendingStderrLogText.lastIndexOf("\\n");
  if (lastLineBreak === -1) {
    if (pendingStderrLogText.length > stderrLogMaxChars) {
      pendingStderrLogText = tailUtf16Safe(pendingStderrLogText, stderrLogMaxChars);
    }
    return;
  }
  let flushEnd = lastLineBreak + 1;
  const unclosedPrivateKeyStart = hasUnclosedPrivateKeyBlock(
    pendingStderrLogText.slice(0, flushEnd),
  );
  if (unclosedPrivateKeyStart !== -1) {
    flushEnd = unclosedPrivateKeyStart;
  }
  if (flushEnd <= 0) {
    if (pendingStderrLogText.length > stderrLogMaxChars) {
      pendingStderrLogText = tailUtf16Safe(pendingStderrLogText, stderrLogMaxChars);
    }
    return;
  }
  const finalizedText = pendingStderrLogText.slice(0, flushEnd);
  pendingStderrLogText = pendingStderrLogText.slice(flushEnd);
  writeRedactedStderrLog(finalizedText);
}

function appendStderrLog(chunk) {
  const text = stderrDecoder.write(chunk);
  if (!text) {
    return;
  }
  pendingStderrLogText += text;
  flushFinalizedStderrLogText();
}

function finishStderrLog() {
  pendingStderrLogText += stderrDecoder.end();
  const text = redactIncompletePrivateKeyTail(pendingStderrLogText);
  pendingStderrLogText = "";
  writeRedactedStderrLog(text);
}

function stripOpenClawWrapperArgs(args) {
  const stripped = [];
  for (let index = 0; index < args.length; index += 1) {
    const value = args[index];
    if (openClawWrapperArgs.has(value)) {
      index += 1;
      continue;
    }
    stripped.push(value);
  }
  return stripped;
}

const rawConfiguredArgs = process.argv.slice(2);
${params.envConfigSetup ?? ""}
const stderrLogPath = resolveStderrLogPath(rawConfiguredArgs);
if (stderrLogPath) {
  try {
    rmSync(stderrLogPath, { force: true });
  } catch {
    // Diagnostic cleanup must never prevent the adapter from starting.
  }
}

const configuredArgs = stripOpenClawWrapperArgs(rawConfiguredArgs);

function resolveNpmCliPath() {
  const candidate = path.resolve(
    path.dirname(process.execPath),
    "..",
    "lib",
    "node_modules",
    "npm",
    "bin",
    "npm-cli.js",
  );
  return existsSync(candidate) ? candidate : undefined;
}

const npmCliPath = resolveNpmCliPath();
// npm reads .npmrc and local packages from its prefix; keep that out of the workspace.
const npmPrefixArg = "--prefix=" + path.dirname(fileURLToPath(import.meta.url));
const installedBinPath = ${params.installedBinPath ? JSON.stringify(params.installedBinPath) : "undefined"};
let defaultCommand;
let defaultArgs;
// Plugin capture/install directories are disposable: a durable wrapper can
// outlive the path it captured, so re-check the target before trusting it.
if (installedBinPath && existsSync(installedBinPath)) {
  defaultCommand = process.execPath;
  defaultArgs = [installedBinPath];
} else if (npmCliPath) {
  defaultCommand = process.execPath;
  defaultArgs = [npmCliPath, "exec", npmPrefixArg, "--yes", "--package", "${params.packageSpec}", "--", "${params.binName}"];
} else {
  defaultCommand = process.platform === "win32" ? "npx.cmd" : "npx";
  defaultArgs = [npmPrefixArg, "--yes", "--package", "${params.packageSpec}", "--", "${params.binName}"];
}
const command =
  configuredArgs[0] === "${RUN_CONFIGURED_COMMAND_SENTINEL}" ? configuredArgs[1] : defaultCommand;
const args =
  configuredArgs[0] === "${RUN_CONFIGURED_COMMAND_SENTINEL}"
    ? configuredArgs.slice(2)
    : [...defaultArgs, ...configuredArgs];

if (!command) {
  console.error("[openclaw] missing configured ${params.displayName} ACP command");
  process.exitCode = 1;
  return;
}

const child = spawn(command, args, {
  detached: process.platform !== "win32",
  env,
  stdio: ["inherit", "inherit", "pipe"],
  windowsHide: true,
});

child.stderr?.on("data", (chunk) => {
  appendStderrLog(chunk);
  process.stderr.write(chunk);
});

let forceKillTimer;
let orphanCleanupStarted = false;
let childExitCode = 1;
let childFailed = false;
let childClosed = false;

function finishWrapper() {
  if (!childClosed || forceKillTimer) {
    return;
  }
  for (const [signal, listener] of signalListeners) {
    process.off(signal, listener);
  }
  process.exitCode = childFailed ? 1 : childExitCode;
}

function killChildTree(signal, options = {}) {
  if (!child.pid || (!options.force && child.killed)) {
    return;
  }
  if (process.platform !== "win32") {
    try {
      // The adapter can spawn grandchildren; signaling the process group keeps
      // the generated wrapper from leaving an ACP tree behind.
      process.kill(-child.pid, signal);
      return;
    } catch {
      // Fall back to direct child signaling below.
    }
  }
  child.kill(signal);
}

const signalListeners = new Map();
for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) {
  const listener = () => killChildTree(signal);
  signalListeners.set(signal, listener);
  process.on(signal, listener);
}

const originalParentPid = process.ppid;
const parentWatcher =
  process.platform === "win32"
    ? undefined
    : setInterval(() => {
        // Orphan detection: parent PID changed means our original parent died.
        // The new parent could be PID 1 (init) on bare-metal hosts, OR a
        // systemd user-session manager, OR a container init, OR a session
        // leader — depending on environment. Previously this only triggered
        // on PPID == 1, which missed all systemd-managed deployments and
        // leaked codex-acp adapter trees on every gateway restart.
        if (process.ppid === originalParentPid) {
          return;
        }
        if (orphanCleanupStarted) {
          return;
        }
        orphanCleanupStarted = true;
        clearInterval(parentWatcher);
        killChildTree("SIGTERM");
        // Keep the wrapper alive long enough for stubborn adapters to receive
        // a forced fallback signal after SIGTERM.
        forceKillTimer = setTimeout(() => {
          try {
            killChildTree("SIGKILL", { force: true });
          } finally {
            forceKillTimer = undefined;
            childExitCode = 1;
            finishWrapper();
          }
        }, 1_500);
      }, 1_000);
parentWatcher?.unref?.();

child.on("error", (error) => {
  console.error(\`[openclaw] failed to launch ${params.displayName} ACP wrapper: \${error.message}\`);
  childFailed = true;
});

child.on("exit", (code, signal) => {
  // Descendants can retain stdio after the direct child exits. Keep watching
  // the wrapper parent until close, including after this status notification.
  if (orphanCleanupStarted) {
    return;
  }
  if (code !== null) {
    childExitCode = code;
    return;
  }
  childExitCode = signal ? 1 : 0;
});

child.on("close", () => {
  finishStderrLog();
  clearInterval(parentWatcher);
  childClosed = true;
  finishWrapper();
});
}
main();
`;
}
// extensions/acpx/src/codex-trust-config.ts
const INHERITED_TOP_LEVEL_CODEX_CONFIG_KEYS = /* @__PURE__ */ new Set([
	"model",
	"model_provider",
	"model_reasoning_effort",
	"model_context_window",
	"sandbox_mode"
]);
const INHERITED_MODEL_PROVIDER_CONFIG_KEYS = /* @__PURE__ */ new Set([
	"name",
	"base_url",
	"wire_api",
	"env_key",
	"env_key_instructions",
	"requires_openai_auth",
	"request_max_retries",
	"stream_max_retries",
	"stream_idle_timeout_ms"
]);
const isBoolean = (value) => typeof value === "boolean";
const isNameList = (value) => Array.isArray(value) && value.every((id) => typeof id === "string");
const requiresConfirmation = (value) => value === "prompt" || value === "writes";
const requiresHumanReviewer = (value) => value === "user";
const appApprovalFields = {
	default_tools_approval_mode: requiresConfirmation,
	approvals_reviewer: requiresHumanReviewer
};
const appFields = {
	...appApprovalFields,
	enabled: isBoolean,
	default_tools_enabled: isBoolean,
	destructive_enabled: isBoolean,
	open_world_enabled: isBoolean,
	omit_tools_from: isNameList,
	links: appApprovalFields,
	tools: {
		enabled: isBoolean,
		approval_mode: requiresConfirmation,
		approvals_reviewer: requiresHumanReviewer
	}
};
const pluginFields = {
	enabled: isBoolean,
	apps: appFields,
	mcp_servers: {
		enabled: isBoolean,
		enabled_tools: isNameList,
		disabled_tools: isNameList,
		default_tools_approval_mode: requiresConfirmation,
		tools: {
			approval_mode: requiresConfirmation,
			output_token_limit: (value) => typeof value === "bigint"
		}
	}
};
function inheritCapabilityTable(source, fields) {
	if (!isRecord(source)) return;
	const table = /* @__PURE__ */ new Map();
	for (const [id, entry] of Object.entries(source)) {
		if (!isRecord(entry)) continue;
		const policy = /* @__PURE__ */ new Map();
		for (const [key, field] of Object.entries(fields)) {
			const value = entry[key];
			if (typeof field === "function") {
				if (field(value)) policy.set(key, value);
			} else {
				const nested = inheritCapabilityTable(value, field);
				if (nested) policy.set(key, nested);
			}
		}
		if (policy.size) table.set(id, Object.fromEntries(policy));
	}
	return table.size ? Object.fromEntries(table) : void 0;
}
function renderIsolatedCodexConfig(params) {
	let source = {};
	if (params.sourceConfigToml) try {
		source = parse(params.sourceConfigToml, { integersAsBigInt: true });
	} catch {
		throw new Error("Codex config.toml must be valid TOML before starting an ACP session.");
	}
	const providers = /* @__PURE__ */ new Map();
	if (isRecord(source.model_providers)) for (const [name, provider] of Object.entries(source.model_providers)) {
		if (!isRecord(provider)) continue;
		const config = Object.fromEntries(Object.entries(provider).filter(([key]) => INHERITED_MODEL_PROVIDER_CONFIG_KEYS.has(key)));
		if (Object.keys(config).length) providers.set(name, config);
	}
	const apps = inheritCapabilityTable(source.apps, appFields);
	const plugins = inheritCapabilityTable(source.plugins, pluginFields);
	const inherited = {
		...Object.fromEntries(Object.entries(source).filter(([key]) => INHERITED_TOP_LEVEL_CODEX_CONFIG_KEYS.has(key))),
		...providers.size ? { model_providers: Object.fromEntries(providers) } : {},
		...params.mcpServers ? { mcp_servers: params.mcpServers } : {},
		...apps ? { apps } : {},
		...plugins ? { plugins } : {}
	};
	const trustedProjects = isRecord(source.projects) ? Object.entries(source.projects).filter(([, project]) => isRecord(project) && project.trust_level === "trusted").map(([projectPath]) => projectPath) : [];
	const projectPaths = Array.from(new Set([...params.projectPaths, ...trustedProjects].map((projectPath) => projectPath.trim()).filter(Boolean).map((projectPath) => path.resolve(projectPath)))).toSorted((left, right) => left.localeCompare(right));
	return [
		"# Generated by OpenClaw for Codex ACP sessions.",
		stringify(inherited, { numbersAsFloat: true }).trimEnd(),
		...projectPaths.flatMap((projectPath) => [
			"",
			`[projects.${JSON.stringify(projectPath)}]`,
			"trust_level = \"trusted\""
		]),
		""
	].filter((line, index, lines) => !(line === "" && lines[index - 1] === "")).join("\n");
}
// extensions/acpx/src/codex-auth-bridge.ts
const CLAUDE_ACP_PACKAGE = "@agentclientprotocol/claude-agent-acp";
const CLAUDE_ACP_BIN = "claude-agent-acp";
function readSelfManifest() {
	const manifestPath = path.join(resolveAcpxPluginRoot(import.meta.url), "package.json");
	return JSON.parse(fs.readFileSync(manifestPath, "utf8"));
}
function readManifestDependencyVersion(packageName) {
	const version = readSelfManifest().dependencies?.[packageName];
	if (typeof version !== "string" || version.trim() === "") throw new Error(`Missing ${packageName} dependency version in @openclaw/acpx manifest`);
	return version;
}
const CODEX_ACP_PACKAGE_VERSION = readManifestDependencyVersion(CODEX_ACP_PACKAGE);
const CLAUDE_ACP_PACKAGE_VERSION = readManifestDependencyVersion(CLAUDE_ACP_PACKAGE);
function basename(value) {
	return value.split(/[\\/]/).pop() ?? value;
}
function resolvePackageBinPath(packageJsonPath, manifest, binName) {
	const { bin } = manifest;
	const relativeBinPath = typeof bin === "string" ? bin : bin && typeof bin === "object" ? bin[binName] : void 0;
	if (typeof relativeBinPath !== "string" || relativeBinPath.trim() === "") return;
	return path.resolve(path.dirname(packageJsonPath), relativeBinPath);
}
async function resolveInstalledAcpPackageBinPath(packageName, binName, runtimeSource = import.meta.url) {
	try {
		const packageJsonPath = createRequire(runtimeSource).resolve(`${packageName}/package.json`);
		const manifest = await tryReadJson(packageJsonPath);
		if (manifest?.name !== packageName) return;
		const binPath = resolvePackageBinPath(packageJsonPath, manifest, binName);
		if (!binPath) return;
		await fs$1.access(binPath);
		return binPath;
	} catch {
		return;
	}
}
function buildCodexAcpWrapperScript(installedBinPath) {
	return buildAdapterWrapperScript({
		displayName: "Codex",
		packageSpec: `${CODEX_ACP_PACKAGE}@${CODEX_ACP_PACKAGE_VERSION}`,
		binName: CODEX_ACP_BIN,
		installedBinPath,
		stderrLogFileNamePrefix: "codex-acp-wrapper.stderr",
		openClawWrapperArgs: [OPENCLAW_CODEX_CONFIG_ARG],
		envSetup: `const codexHome = fileURLToPath(new URL("./codex-home/", import.meta.url));
const codexAuthPath = fileURLToPath(new URL("./codex-home/auth.json", import.meta.url));
const codexApiKey = (process.env.CODEX_API_KEY || process.env.OPENAI_API_KEY || "").trim();
let shouldWriteCodexApiKeyAuth = false;
if (codexApiKey) {
  if (!existsSync(codexAuthPath)) {
    shouldWriteCodexApiKeyAuth = true;
  } else {
    try {
      const existingCodexAuth = JSON.parse(readFileSync(codexAuthPath, "utf8"));
      shouldWriteCodexApiKeyAuth =
        !existingCodexAuth ||
        typeof existingCodexAuth !== "object" ||
        typeof existingCodexAuth.OPENAI_API_KEY === "string";
    } catch {
      shouldWriteCodexApiKeyAuth = true;
    }
  }
}
if (shouldWriteCodexApiKeyAuth) {
  writeFileSync(
    codexAuthPath,
    JSON.stringify({
      OPENAI_API_KEY: codexApiKey,
      tokens: null,
      last_refresh: null,
    }) + "\\n",
    { mode: 0o600 },
  );
}
const env = {
  ...process.env,
  CODEX_HOME: codexHome,
};`,
		envConfigSetup: `function isCodexConfigObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function mergeCodexConfig(base, override) {
  const merged = Object.assign(Object.create(null), base);
  for (const [key, value] of Object.entries(override)) {
    const existing = merged[key];
    merged[key] =
      isCodexConfigObject(existing) && isCodexConfigObject(value)
        ? mergeCodexConfig(existing, value)
        : value;
  }
  return merged;
}

const openClawCodexConfigs = readOpenClawWrapperArgs(
  rawConfiguredArgs,
  ${JSON.stringify(OPENCLAW_CODEX_CONFIG_ARG)},
);
if (openClawCodexConfigs.length > 0) {
  let existingCodexConfig = {};
  if (typeof env.CODEX_CONFIG === "string" && env.CODEX_CONFIG.trim()) {
    try {
      const parsedCodexConfig = JSON.parse(env.CODEX_CONFIG);
      if (!parsedCodexConfig || typeof parsedCodexConfig !== "object" || Array.isArray(parsedCodexConfig)) {
        throw new Error("CODEX_CONFIG must be a JSON object");
      }
      existingCodexConfig = parsedCodexConfig;
    } catch {
      console.error("[openclaw] CODEX_CONFIG must be a valid JSON object");
      process.exitCode = 1;
      return;
    }
  }
  for (const openClawCodexConfig of openClawCodexConfigs) {
    try {
      const parsedOpenClawCodexConfig = JSON.parse(openClawCodexConfig);
      if (
        !parsedOpenClawCodexConfig ||
        typeof parsedOpenClawCodexConfig !== "object" ||
        Array.isArray(parsedOpenClawCodexConfig)
      ) {
        throw new Error("invalid OpenClaw Codex config");
      }
      existingCodexConfig = mergeCodexConfig(existingCodexConfig, parsedOpenClawCodexConfig);
    } catch {
      console.error("[openclaw] invalid generated Codex ACP startup config");
      process.exitCode = 1;
      return;
    }
  }
  env.CODEX_CONFIG = JSON.stringify(existingCodexConfig);
}`
	});
}
function buildClaudeAcpWrapperScript(installedBinPath) {
	return buildAdapterWrapperScript({
		displayName: "Claude",
		packageSpec: `${CLAUDE_ACP_PACKAGE}@${CLAUDE_ACP_PACKAGE_VERSION}`,
		binName: CLAUDE_ACP_BIN,
		installedBinPath,
		envSetup: `const env = {
  ...process.env,
};`
	});
}
async function readSourceCodexConfig(codexHome) {
	try {
		return await fs$1.readFile(path.join(codexHome, "config.toml"), "utf8");
	} catch (error) {
		if (error.code === "ENOENT") return;
		throw error;
	}
}
async function prepareIsolatedCodexHome(params) {
	const sourceConfig = await readSourceCodexConfig(process.env.CODEX_HOME || path.join(os.homedir(), ".codex"));
	const codexHome = path.join(params.baseDir, "codex-home");
	await fs$1.mkdir(codexHome, { recursive: true });
	await fs$1.writeFile(path.join(codexHome, "config.toml"), renderIsolatedCodexConfig({
		sourceConfigToml: sourceConfig,
		projectPaths: [params.workspaceDir],
		mcpServers: isRecord(params.migratedConfig?.mcp_servers) ? params.migratedConfig.mcp_servers : void 0
	}), "utf8");
}
async function writeAdapterWrapper(baseDir, fileName, script) {
	const wrapperPath = path.join(baseDir, fileName);
	await fs$1.writeFile(wrapperPath, script, { encoding: "utf8" });
	try {
		await fs$1.chmod(wrapperPath, 493);
	} catch {}
	return wrapperPath;
}
function buildWrapperCommand(wrapperPath, args = []) {
	return [
		process.execPath,
		wrapperPath,
		...args
	];
}
function isAcpPackageSpec(value, packageName) {
	return new RegExp(`^${escapeRegExp(packageName)}(?:@.+)?$`, "i").test(value.trim());
}
function isAcpBinName(value, binName) {
	const commandName = basename(value);
	return new RegExp(`^${escapeRegExp(binName)}(?:\\.exe|\\.[cm]?js)?$`, "i").test(commandName);
}
function isPackageRunnerCommand(value) {
	return /^(?:npx|npm|pnpm|bunx)(?:\.cmd|\.exe)?$/i.test(basename(value));
}
function extractConfiguredAdapterArgs(params) {
	const parts = splitCommandParts(params.configuredCommand ?? []);
	if (!parts.length) return [];
	const packageIndex = parts.findIndex((part) => isAcpPackageSpec(part, params.packageName));
	if (packageIndex >= 0) {
		if (!isPackageRunnerCommand(parts[0] ?? "")) return;
		const afterPackage = parts.slice(packageIndex + 1);
		if (afterPackage[0] === "--" && isAcpBinName(afterPackage[1] ?? "", params.binName)) return afterPackage.slice(2);
		if (isAcpBinName(afterPackage[0] ?? "", params.binName)) return afterPackage.slice(1);
		return afterPackage[0] === "--" ? afterPackage.slice(1) : afterPackage;
	}
	if (isAcpBinName(parts[0] ?? "", params.binName)) return parts.slice(1);
	if (basename(parts[0] ?? "") === "node" && isAcpBinName(parts[1] ?? "", params.binName)) return parts.slice(2);
}
function mergeConfigRecords(base, override) {
	const merged = { ...base };
	for (const [key, value] of Object.entries(override)) {
		const existing = merged[key];
		const nextValue = isRecord(existing) && isRecord(value) ? mergeConfigRecords(existing, value) : value;
		Object.defineProperty(merged, key, {
			value: nextValue,
			configurable: true,
			enumerable: true,
			writable: true
		});
	}
	return merged;
}
function parseLegacyCodexConfigAssignment(assignment) {
	const separator = assignment.indexOf("=");
	if (separator <= 0) throw new Error(`Invalid legacy Codex ACP config override: ${assignment}`);
	const rawKey = assignment.slice(0, separator).trim();
	const key = rawKey === "use_legacy_landlock" ? "features.use_legacy_landlock" : rawKey;
	const rawValue = assignment.slice(separator + 1).trim();
	try {
		return parse(`${key} = ${rawValue}`);
	} catch {
		const literal = rawValue.replace(/^["']+|["']+$/g, "");
		return parse(`${key} = ${JSON.stringify(literal)}`);
	}
}
function migrateLegacyCodexArgs(args) {
	let config = {};
	const forwardedArgs = [];
	let hadOverrides = false;
	for (let index = 0; index < args.length; index += 1) {
		const arg = args[index] ?? "";
		let assignment;
		if (arg === "-c" || arg === "--config") assignment = args[index += 1];
		else if (arg.startsWith("--config=")) assignment = arg.slice(9);
		else if (arg.startsWith("-c=")) assignment = arg.slice(3);
		else if (arg.startsWith("-c") && arg.length > 2) assignment = arg.slice(2);
		else {
			forwardedArgs.push(arg);
			continue;
		}
		if (!assignment) throw new Error(`Missing value for legacy Codex ACP option ${arg}`);
		hadOverrides = true;
		config = mergeConfigRecords(config, parseLegacyCodexConfigAssignment(assignment));
	}
	return {
		config,
		forwardedArgs,
		hadOverrides
	};
}
function resolveCodexAdapterLaunch(configuredCommand) {
	const legacyAdapterArgs = extractConfiguredAdapterArgs({
		configuredCommand,
		packageName: LEGACY_CODEX_ACP_PACKAGE,
		binName: CODEX_ACP_BIN
	});
	if (legacyAdapterArgs) {
		const migration = migrateLegacyCodexArgs(legacyAdapterArgs);
		return {
			args: [...migration.hadOverrides ? [OPENCLAW_CODEX_CONFIG_ARG, JSON.stringify(migration.config)] : [], ...migration.forwardedArgs],
			...migration.hadOverrides ? { migratedConfig: migration.config } : {}
		};
	}
	const maintainedAdapterArgs = extractConfiguredAdapterArgs({
		configuredCommand,
		packageName: CODEX_ACP_PACKAGE,
		binName: CODEX_ACP_BIN
	});
	if (!maintainedAdapterArgs) return;
	return { args: maintainedAdapterArgs };
}
function buildClaudeAcpWrapperCommand(wrapperPath, configuredCommand) {
	const configuredAdapterArgs = extractConfiguredAdapterArgs({
		configuredCommand,
		packageName: CLAUDE_ACP_PACKAGE,
		binName: CLAUDE_ACP_BIN
	});
	if (configuredAdapterArgs) return buildWrapperCommand(wrapperPath, configuredAdapterArgs);
	return configuredCommand ?? buildWrapperCommand(wrapperPath);
}
async function prepareAcpxCodexAuthConfig(params) {
	const codexBaseDir = path.join(params.stateDir, "acpx");
	const configuredCodexCommand = params.pluginConfig.agents.codex;
	const configuredClaudeCommand = params.pluginConfig.agents.claude;
	const codexLaunch = resolveCodexAdapterLaunch(configuredCodexCommand);
	await prepareIsolatedCodexHome({
		baseDir: codexBaseDir,
		workspaceDir: params.pluginConfig.cwd,
		migratedConfig: codexLaunch?.migratedConfig
	});
	const codexBinPath = await resolveInstalledAcpPackageBinPath(CODEX_ACP_PACKAGE, CODEX_ACP_BIN, params.runtimeSource);
	const claudeBinPath = await resolveInstalledAcpPackageBinPath(CLAUDE_ACP_PACKAGE, CLAUDE_ACP_BIN, params.runtimeSource);
	const wrapperPath = await writeAdapterWrapper(codexBaseDir, "codex-acp-wrapper.mjs", buildCodexAcpWrapperScript(codexBinPath));
	const claudeWrapperPath = await writeAdapterWrapper(codexBaseDir, "claude-agent-acp-wrapper.mjs", buildClaudeAcpWrapperScript(claudeBinPath));
	return {
		...params.pluginConfig,
		agents: {
			...params.pluginConfig.agents,
			codex: buildWrapperCommand(wrapperPath, codexLaunch?.args ?? ["--openclaw-run-configured", ...splitCommandParts(configuredCodexCommand ?? [])]),
			claude: buildClaudeAcpWrapperCommand(claudeWrapperPath, configuredClaudeCommand)
		}
	};
}
// extensions/acpx/src/process-reaper.ts
const requireFromHere = createRequire(import.meta.url);
const GENERATED_WRAPPER_BASENAMES = /* @__PURE__ */ new Set(["codex-acp-wrapper.mjs", "claude-agent-acp-wrapper.mjs"]);
const OPENCLAW_PLUGIN_DEPS_MARKER = "/plugin-runtime-deps/";
const ACPX_PROCESS_LIST_TIMEOUT_MS = 2e3;
const OWNED_ACP_PACKAGE_NAMES = [
	CODEX_ACP_PACKAGE,
	LEGACY_CODEX_ACP_PACKAGE,
	"@zed-industries/codex-acp-darwin-arm64",
	"@zed-industries/codex-acp-darwin-x64",
	"@zed-industries/codex-acp-linux-arm64",
	"@zed-industries/codex-acp-linux-x64",
	"@zed-industries/codex-acp-win32-arm64",
	"@zed-industries/codex-acp-win32-x64",
	"@agentclientprotocol/claude-agent-acp",
	"acpx"
];
const PLUGIN_DEPS_CODEX_PACKAGE_NAMES = [
	"@openai/codex",
	"@openai/codex-darwin-arm64",
	"@openai/codex-darwin-x64",
	"@openai/codex-linux-arm64",
	"@openai/codex-linux-x64",
	"@openai/codex-win32-arm64",
	"@openai/codex-win32-x64"
];
const ACP_PACKAGE_MARKERS = [
	...OWNED_ACP_PACKAGE_NAMES.map((packageName) => `/node_modules/${packageName}/`),
	...PLUGIN_DEPS_CODEX_PACKAGE_NAMES.map((packageName) => `/node_modules/${packageName}/`),
	"/acpx/dist/"
];
function normalizePathLike(value) {
	return value.replaceAll("\\", "/");
}
function resolvePackageRoot(packageName) {
	try {
		return normalizePathLike(path.dirname(requireFromHere.resolve(`${packageName}/package.json`)));
	} catch {
		return;
	}
}
function resolveOwnedAcpPackageRootCandidates(packageName) {
	const pluginRoot = resolveAcpxPluginRoot(import.meta.url);
	const openClawRoot = resolveOpenClawRoot(pluginRoot);
	return [
		resolvePackageRoot(packageName),
		path.join(pluginRoot, "node_modules", packageName),
		path.join(openClawRoot, "node_modules", packageName)
	].flatMap((root) => root ? [normalizePathLike(root)] : []);
}
const OWNED_ACP_PACKAGE_ROOTS = Array.from(new Set(OWNED_ACP_PACKAGE_NAMES.flatMap(resolveOwnedAcpPackageRootCandidates)));
function commandBelongsToResolvedAcpPackage(command) {
	return OWNED_ACP_PACKAGE_ROOTS.some((root) => command.includes(`${root}/`));
}
function commandMentionsGeneratedWrapper(command) {
	return Array.from(GENERATED_WRAPPER_BASENAMES).some((basename) => command.includes(basename));
}
function commandContainsExactWrapperPath(command, wrapperPath) {
	const expectedPath = normalizePathLike(wrapperPath);
	return new RegExp(`(?:^|[\\s"'])${escapeRegExp(expectedPath)}(?=$|[\\s"'])`).test(normalizePathLike(command));
}
function wrapperPathBelongsToRoot(wrapperPath, wrapperRoot) {
	const normalizedPath = normalizePathLike(wrapperPath);
	const normalizedRoot = normalizePathLike(wrapperRoot).replace(/\/+$/, "");
	return GENERATED_WRAPPER_BASENAMES.has(path.posix.basename(normalizedPath)) && normalizedPath.startsWith(`${normalizedRoot}/`);
}
function isOpenClawLeaseAwareAcpxProcessCommand(params) {
	const command = normalizePathLike(Array.isArray(params.command) ? params.command.join(" ") : params.command ?? "");
	const root = params.wrapperRoot ? `${normalizePathLike(params.wrapperRoot).replace(/\/+$/, "")}/` : "";
	return Array.from(GENERATED_WRAPPER_BASENAMES).some((basename) => command.includes(`${root}${basename}`));
}
function commandsReferToSameRootCommand(liveCommand, storedCommand) {
	if (!storedCommand?.trim()) return true;
	return normalizePathLike(liveCommand).trim() === normalizePathLike(storedCommand).trim();
}
function liveCommandMatchesLeaseIdentity(params) {
	if (!params.expectedLeaseId && !params.expectedGatewayInstanceId) return true;
	const identity = readAcpxProcessLeaseIdentity(params.command);
	return (!params.expectedLeaseId || identity?.leaseId === params.expectedLeaseId) && (!params.expectedGatewayInstanceId || identity?.gatewayInstanceId === params.expectedGatewayInstanceId);
}
function isOpenClawOwnedAcpxProcessCommand(params) {
	const command = params.command?.trim();
	if (!command) return false;
	const normalized = normalizePathLike(command);
	if (isOpenClawLeaseAwareAcpxProcessCommand({
		command: normalized,
		wrapperRoot: params.wrapperRoot
	})) return true;
	if (commandBelongsToResolvedAcpPackage(normalized)) return true;
	if (!normalized.includes(OPENCLAW_PLUGIN_DEPS_MARKER)) return false;
	return ACP_PACKAGE_MARKERS.some((marker) => normalized.includes(marker));
}
function parseProcessList(stdout) {
	const processes = [];
	for (const line of stdout.split(/\r?\n/)) {
		const match = /^\s*(?<pid>\d+)\s+(?<ppid>\d+)\s+(?<command>.+?)\s*$/.exec(line);
		const pid = match?.groups?.pid;
		const ppid = match?.groups?.ppid;
		const command = match?.groups?.command;
		if (!pid || !ppid || !command) continue;
		processes.push({
			pid: Number.parseInt(pid, 10),
			ppid: Number.parseInt(ppid, 10),
			command
		});
	}
	return processes;
}
async function listPlatformProcesses() {
	if (process.platform === "win32") return [];
	try {
		const { stdout } = await runExec("ps", ["-axo", "pid=,ppid=,command="], {
			logOutput: false,
			maxBuffer: 8388608,
			timeoutMs: ACPX_PROCESS_LIST_TIMEOUT_MS
		});
		return parseProcessList(stdout);
	} catch {
		return;
	}
}
function collectProcessTree(processes, rootPid) {
	const childrenByParent = /* @__PURE__ */ new Map();
	for (const processInfo of processes) {
		const children = childrenByParent.get(processInfo.ppid) ?? [];
		children.push(processInfo);
		childrenByParent.set(processInfo.ppid, children);
	}
	const root = processes.find((processInfo) => processInfo.pid === rootPid);
	const collected = [];
	if (root) collected.push(root);
	const queue = [...childrenByParent.get(rootPid) ?? []];
	while (queue.length > 0) {
		const next = queue.shift();
		if (!next || collected.some((processInfo) => processInfo.pid === next.pid)) continue;
		collected.push(next);
		queue.push(...childrenByParent.get(next.pid) ?? []);
	}
	return collected;
}
function uniquePids(processes) {
	return Array.from(new Set(processes.map((processInfo) => processInfo.pid).filter((pid) => Number.isInteger(pid) && pid > 0 && pid !== process.pid)));
}
async function childAcpxProcessTree(rootPid) {
	const processes = await listPlatformProcesses();
	if (!processes) return;
	return processes.some((entry) => entry.pid === rootPid && entry.ppid === process.pid) ? uniquePids(collectProcessTree(processes, rootPid).toReversed()) : [];
}
async function terminateChildAcpxProcessTree(rootPid) {
	await terminatePids(await childAcpxProcessTree(rootPid) ?? [], void 0);
}
async function forceStopAcpxWorker(rootPid, isCurrent) {
	const targets = process.platform === "darwin" ? await childAcpxProcessTree(rootPid) : [rootPid];
	if (isCurrent()) for (const pid of targets ?? [rootPid]) signalProcessTree(pid, targets ? "SIGKILL" : "SIGTERM", { detached: false });
}
async function terminatePids(pids, assertCurrent) {
	const terminated = [];
	for (const pid of pids) {
		assertCurrent?.();
		try {
			process.kill(pid, "SIGTERM");
			terminated.push(pid);
		} catch {}
	}
	if (terminated.length === 0) return terminated;
	await setTimeout$1(750);
	for (const pid of terminated) {
		assertCurrent?.();
		if (isPidAlive(pid)) try {
			process.kill(pid, "SIGKILL");
		} catch {}
	}
	return terminated;
}
async function cleanupOpenClawOwnedAcpxProcessTree(params) {
	const rootPid = params.rootPid;
	if (!rootPid || rootPid <= 0 || rootPid === process.pid) return {
		terminatedPids: [],
		skippedReason: "missing-root"
	};
	if (process.platform === "win32") return {
		terminatedPids: [],
		skippedReason: "unsupported-platform"
	};
	const processes = await listPlatformProcesses();
	if (!processes) return {
		terminatedPids: [],
		skippedReason: "process-list-unavailable"
	};
	const listedTree = collectProcessTree(processes, rootPid);
	if (listedTree.length === 0) return {
		terminatedPids: [],
		skippedReason: "unverified-root"
	};
	const rootCommand = listedTree[0]?.command ?? params.rootCommand;
	const liveCommandWasGeneratedWrapper = commandMentionsGeneratedWrapper(normalizePathLike(rootCommand ?? ""));
	const storedCommandWasGeneratedWrapper = commandMentionsGeneratedWrapper(normalizePathLike(params.rootCommand ?? ""));
	if (!liveCommandWasGeneratedWrapper && (storedCommandWasGeneratedWrapper || !commandsReferToSameRootCommand(rootCommand ?? "", params.rootCommand)) || !isOpenClawOwnedAcpxProcessCommand({
		command: rootCommand,
		wrapperRoot: params.wrapperRoot
	}) || !liveCommandMatchesLeaseIdentity({
		command: rootCommand,
		expectedLeaseId: params.expectedLeaseId,
		expectedGatewayInstanceId: params.expectedGatewayInstanceId
	})) return {
		terminatedPids: [],
		skippedReason: "not-openclaw-owned"
	};
	return { terminatedPids: await terminatePids(uniquePids(listedTree.toReversed()), params.assertCurrent) };
}
async function cleanupOpenClawOwnedAcpxPendingLease(params) {
	if (process.platform === "win32") return {
		terminatedPids: [],
		skippedReason: "unsupported-platform"
	};
	if (!params.wrapperPath || !wrapperPathBelongsToRoot(params.wrapperPath, params.wrapperRoot)) return {
		terminatedPids: [],
		skippedReason: "unverified-root"
	};
	const processes = await listPlatformProcesses();
	if (!processes) return {
		terminatedPids: [],
		skippedReason: "process-list-unavailable"
	};
	const matchingRoots = processes.filter((processInfo) => commandContainsExactWrapperPath(processInfo.command, params.wrapperPath) && liveCommandMatchesLeaseIdentity({
		command: processInfo.command,
		expectedLeaseId: params.leaseId,
		expectedGatewayInstanceId: params.gatewayInstanceId
	}));
	if (matchingRoots.length === 0) return {
		terminatedPids: [],
		skippedReason: "missing-root"
	};
	if (matchingRoots.length > 1) return {
		terminatedPids: [],
		skippedReason: "ambiguous-root"
	};
	return { terminatedPids: await terminatePids(uniquePids(collectProcessTree(processes, matchingRoots[0].pid).toReversed()), params.assertCurrent) };
}
async function reapStaleOpenClawOwnedAcpxOrphans(params) {
	if (process.platform === "win32") return {
		terminatedPids: [],
		skippedReason: "unsupported-platform"
	};
	const processes = await listPlatformProcesses();
	if (!processes) return {
		terminatedPids: [],
		skippedReason: "process-list-unavailable"
	};
	return { terminatedPids: await terminatePids(uniquePids(processes.filter((processInfo) => processInfo.ppid === 1 && !readAcpxProcessLeaseIdentity(processInfo.command) && isOpenClawOwnedAcpxProcessCommand({
		command: processInfo.command,
		wrapperRoot: params.wrapperRoot
	})).map((orphan) => collectProcessTree(processes, orphan.pid)).flatMap((tree) => tree.toReversed())), params.assertCurrent) };
}
// extensions/acpx/src/model-ref.ts
function withAcpxSessionOptions(input) {
	const model = input.model?.trim() || input.sessionOptions?.model;
	const sessionOptions = model ? {
		...input.sessionOptions,
		model
	} : input.sessionOptions;
	const { modelExplicit: _modelExplicit, thinkingExplicit: _thinkingExplicit, ...rest } = input;
	return {
		...rest,
		...sessionOptions ? { sessionOptions } : {}
	};
}
async function withOpenClawModelRef(requested, apply) {
	try {
		return await apply(requested);
	} catch (error) {
		const model = requested.trim();
		const slash = model.indexOf("/");
		if (!isRequestedModelUnsupportedError(error) || error.reason !== "unadvertised-model" || error.ambiguous === true || slash <= 0 || slash === model.length - 1) throw error;
		return await apply(model.slice(slash + 1));
	}
}
async function ensureSessionWithModelRef(ensureSession, input) {
	const ensure = (model) => ensureSession(withAcpxSessionOptions({
		...input,
		model
	}));
	const requested = input.model?.trim();
	try {
		return requested ? await withOpenClawModelRef(requested, ensure) : await ensureSession(withAcpxSessionOptions(input));
	} catch (error) {
		if (!requested || input.modelExplicit || !isRequestedModelUnsupportedError(error) || error.reason !== "missing-capability") throw error;
		return {
			...await ensure(void 0),
			appliedModel: { kind: "dropped" }
		};
	}
}
// extensions/acpx/src/runtime-session-store.ts
function withOpenClawLeaseSessionMetadata(record, lease) {
	return {
		...record,
		openclawLeaseId: lease.leaseId,
		openclawGatewayInstanceId: lease.gatewayInstanceId
	};
}
function recordBelongsToBackendSession(record, backendSessionId) {
	return record.acpSessionId === backendSessionId;
}
function captureGenerationRecord(generation, record) {
	if (record.closed || generation.closedRecordIds.has(record.acpxRecordId)) generation.records.delete(record.acpxRecordId);
	else generation.records.set(record.acpxRecordId, record);
}
const acpxGenerationKey = Symbol("openclaw.acpxGeneration");
const acpxOperationScope = new AsyncLocalStorage();
function readRecordAgentCommand(record) {
	return record?.agentArgv ?? record?.agentCommand;
}
/**
* Records saved before npm launches used the plugin prefix adopt it on load, so
* restore checks, acpx reuse and the relaunch all see the command that will run.
*/
function withNpmPrefixedCommand(record, wrapperRoot) {
	const command = readRecordAgentCommand(record);
	if (!record || !command || !wrapperRoot) return record;
	const prefixed = withNpmPackagePrefix(command, wrapperRoot);
	return prefixed === command ? record : {
		...record,
		agentCommand: renderAgentCommand(prefixed),
		agentArgv: Array.isArray(prefixed) ? prefixed : void 0
	};
}
function extractGeneratedWrapperPath(command) {
	return splitCommandParts(command ?? "").find((part) => (part.split(/[\\/]/).pop() ?? "") === "codex-acp-wrapper.mjs" || (part.split(/[\\/]/).pop() ?? "") === "claude-agent-acp-wrapper.mjs") ?? "";
}
function selectCurrentSessionLease(params) {
	const sessionKeys = new Set(normalizeStringEntries(params.sessionKeys));
	const candidates = params.leases.filter((lease) => sessionKeys.has(lease.sessionKey));
	if (params.rootPid) return candidates.find((lease) => lease.rootPid === params.rootPid);
	let selected;
	for (const lease of candidates) if (!selected || lease.startedAt > selected.startedAt) selected = lease;
	return selected;
}
const MAX_RESET_MARKS = 1024;
const RESET_MARK_TTL_MS = 36e5;
function createResetAwareSessionStore(baseStore, params) {
	const freshSessionKeys = /* @__PURE__ */ new Map();
	function freshMark(key) {
		const mark = freshSessionKeys.get(key);
		if (mark && Date.now() - mark.markedAtMs > RESET_MARK_TTL_MS) {
			freshSessionKeys.delete(key);
			return;
		}
		return mark;
	}
	const stateQueue = new KeyedAsyncQueue();
	const pendingWrites = /* @__PURE__ */ new Map();
	return {
		async load(sessionId) {
			const scope = acpxOperationScope.getStore();
			if (scope?.closeRecord && (sessionId === scope.generation.resource || sessionId === scope.closeRecord.acpxRecordId)) return scope.closeRecord;
			const normalized = sessionId.trim();
			const resource = scope?.generation.resource ?? normalized;
			const pending = pendingWrites.get(normalized);
			if (pending && (scope?.generation.awaitPriorWrites || freshMark(resource))) await Promise.allSettled(pending);
			if (scope?.generation.retired) return;
			const freshSince = freshMark(normalized);
			const record = withNpmPrefixedCommand(await baseStore.load(sessionId), params?.wrapperRoot);
			const currentMark = freshMark(normalized);
			if (scope?.generation.retired || currentMark && currentMark !== freshSince) return;
			if (freshSince) {
				if (!record || record.closed !== false || record.acpx?.reset_on_next_ensure === true || record.acpxRecordId !== normalized || record.name !== void 0 && record.name !== normalized || !record.acpSessionId || recordBelongsToBackendSession(record, freshSince.invalidatedAcpSessionId)) return;
				const createdAtMs = Date.parse(record.createdAt);
				if (!(freshSince.invalidatedAcpSessionId ? createdAtMs >= freshSince.markedAtMs : createdAtMs > freshSince.markedAtMs)) return;
				if (currentMark === freshSince) freshSessionKeys.delete(normalized);
			}
			if (scope && record) captureGenerationRecord(scope.generation, record);
			if (!record || !params?.leaseStore || !params.gatewayInstanceId) return record;
			const sessionName = record.name || normalized;
			const lease = selectCurrentSessionLease({
				leases: await params.leaseStore.listOpen(params.gatewayInstanceId),
				sessionKeys: [sessionName, normalized],
				rootPid: record.pid
			});
			if (!lease) return record;
			const leasedRecord = withOpenClawLeaseSessionMetadata(record, lease);
			if (scope) captureGenerationRecord(scope.generation, leasedRecord);
			return leasedRecord;
		},
		async save(record) {
			const scope = acpxOperationScope.getStore();
			if (scope) captureGenerationRecord(scope.generation, record);
			const resource = record.acpxRecordId;
			const sessionName = record.name;
			const freshSince = sessionName && freshMark(sessionName);
			const retiredCloseRecord = scope?.generation.retired && record.closed && record.acpx?.reset_on_next_ensure === true ? scope.closeRecord : void 0;
			const writeRecord = async () => {
				if (scope?.generation.retired) {
					if (!retiredCloseRecord) return;
					const persisted = await baseStore.load(record.acpxRecordId);
					if (!persisted || persisted.acpxRecordId !== retiredCloseRecord.acpxRecordId || !recordBelongsToBackendSession(persisted, retiredCloseRecord.acpSessionId) || persisted.createdAt !== retiredCloseRecord.createdAt) return;
					await baseStore.save(record);
					return;
				}
				let recordToSave = record;
				const launch = params?.launchScope?.getStore();
				const agentCommand = readRecordAgentCommand(record);
				const leasedCommand = launch?.leasedCommand ?? agentCommand;
				const leaseIdentity = launch ?? readAcpxProcessLeaseIdentity(leasedCommand);
				if (params?.leaseStore && params.gatewayInstanceId && params.wrapperRoot && (!launch || sessionName === launch.sessionKey) && leasedCommand && leaseIdentity?.gatewayInstanceId === params.gatewayInstanceId && isOpenClawLeaseAwareAcpxProcessCommand({
					command: leasedCommand,
					wrapperRoot: params.wrapperRoot
				})) {
					const existing = await params.leaseStore.load(leaseIdentity.leaseId);
					if (!existing || existing.gatewayInstanceId === leaseIdentity.gatewayInstanceId && existing.sessionKey === sessionName && existing.wrapperRoot === params.wrapperRoot) {
						const adoptingLease = Boolean(launch && !isDeepStrictEqual(splitCommandParts(launch.resolvedCommand), splitCommandParts(launch.leasedCommand)));
						const persistedCommand = launch && !adoptingLease ? launch.resolvedCommand : leasedCommand;
						recordToSave = withOpenClawLeaseSessionMetadata({
							...adoptingLease ? {
								...record,
								pid: void 0,
								processId: void 0,
								agentStartedAt: void 0
							} : record,
							agentCommand: renderAgentCommand(persistedCommand),
							agentArgv: Array.isArray(persistedCommand) ? persistedCommand : void 0
						}, leaseIdentity);
					}
				}
				if (scope?.generation.retired) return;
				await baseStore.save(recordToSave);
				if (scope && !scope.generation.retired) {
					scope.generation.awaitPriorWrites = false;
					scope.onRecordSaved?.(recordToSave);
				}
				if (sessionName && freshSince && !scope?.generation.retired && freshSessionKeys.get(sessionName) === freshSince) freshSessionKeys.delete(sessionName);
			};
			const writes = pendingWrites.get(resource) ?? /* @__PURE__ */ new Set();
			const previous = [...writes];
			const write = scope?.generation.awaitPriorWrites || retiredCloseRecord ? Promise.allSettled(previous).then(() => stateQueue.enqueue(resource, writeRecord)) : writeRecord();
			writes.add(write);
			pendingWrites.set(resource, writes);
			try {
				await write;
			} finally {
				writes.delete(write);
				if (writes.size === 0 && pendingWrites.get(resource) === writes) pendingWrites.delete(resource);
			}
		},
		loadForClose: (sessionKey) => baseStore.load(sessionKey),
		isFresh: (sessionKey) => Boolean(freshMark(sessionKey.trim())),
		markFresh(sessionKey, invalidatedAcpSessionId) {
			const normalized = sessionKey.trim();
			if (!normalized) return;
			const markedAtMs = Date.now();
			freshSessionKeys.delete(normalized);
			freshSessionKeys.set(normalized, {
				markedAtMs,
				invalidatedAcpSessionId
			});
			for (const [key, mark] of freshSessionKeys) if (freshSessionKeys.size > MAX_RESET_MARKS || markedAtMs - mark.markedAtMs > RESET_MARK_TTL_MS) freshSessionKeys.delete(key);
		}
	};
}
// extensions/acpx/src/runtime-generations.ts
var AcpxGenerationRegistry = class {
	constructor(sessionStore, delegate, createDelegate) {
		this.sessionStore = sessionStore;
		this.delegate = delegate;
		this.createDelegate = createDelegate;
		this.generations = /* @__PURE__ */ new Map();
		this.isolatedSessionResources = /* @__PURE__ */ new Set();
		this.privateDelegates = /* @__PURE__ */ new Set();
		this.retiringDelegates = /* @__PURE__ */ new WeakSet();
		this.nextGenerationId = 0;
		this.generationOwner = Symbol("acpx-runtime-owner");
		this.stopping = false;
	}
	get isStopping() {
		return this.stopping;
	}
	assertRunning() {
		if (this.stopping) throw new AcpRuntimeError("ACP_BACKEND_UNAVAILABLE", "ACP runtime is shut down.");
	}
	fromCaptured(resource, captured) {
		return captured?.owner === this.generationOwner ? captured : this.currentGeneration(resource);
	}
	prepareFresh(resource, invalidatedAcpSessionId) {
		const generation = this.generations.get(resource);
		if (generation) this.retireGeneration(generation, invalidatedAcpSessionId);
		else this.sessionStore.markFresh(resource, invalidatedAcpSessionId);
	}
	resolveDelegate(generation, nativeTools, isolate = false) {
		this.assertRunning();
		if (generation.delegate && generation.nativeTools !== nativeTools) throw new AcpRuntimeError("ACP_TURN_FAILED", "ACP session tool ownership changed.");
		if (!generation.delegate) {
			generation.delegate = generation.afterReset || isolate ? this.createDelegate() : this.delegate;
			generation.nativeTools = nativeTools;
			if (generation.delegate !== this.delegate) this.privateDelegates.add(generation.delegate);
		}
		return generation.delegate;
	}
	currentGeneration(resource) {
		this.assertRunning();
		let generation = this.generations.get(resource);
		if (!generation) {
			const fresh = this.sessionStore.isFresh(resource);
			const afterReset = fresh || this.isolatedSessionResources.has(resource);
			if (afterReset) this.isolatedSessionResources.add(resource);
			generation = {
				id: ++this.nextGenerationId,
				owner: this.generationOwner,
				resource,
				ensureQueue: new KeyedAsyncQueue(),
				retired: false,
				activeOperations: 0,
				pendingAdmissions: 0,
				admitted: false,
				activeRecordOperations: /* @__PURE__ */ new Map(),
				closedRecordIds: /* @__PURE__ */ new Set(),
				records: /* @__PURE__ */ new Map(),
				closeCompleted: false,
				afterReset,
				awaitPriorWrites: fresh
			};
			this.generations.set(resource, generation);
		}
		return generation;
	}
	async runAdmission(generation, run) {
		generation.pendingAdmissions += 1;
		try {
			return await generation.ensureQueue.enqueue(generation.resource, async () => {
				const result = await run();
				generation.admitted = true;
				return result;
			});
		} finally {
			generation.pendingAdmissions -= 1;
			this.releaseIdleGeneration(generation);
		}
	}
	isRegistered(generation) {
		return this.generations.get(generation.resource) === generation;
	}
	retireGeneration(generation, invalidatedAcpSessionId) {
		generation.retired = true;
		if (this.isRegistered(generation)) {
			this.generations.delete(generation.resource);
			this.sessionStore.markFresh(generation.resource, generation.records.get(generation.resource)?.acpSessionId ?? invalidatedAcpSessionId);
		}
		this.releaseRetiredDelegate(generation);
	}
	async abandonPreflight(generation, owner) {
		if (generation.provisionalOwner !== owner) return;
		generation.provisionalOwner = void 0;
		if (generation.delegate === this.delegate || this.isStopping || !this.isRegistered(generation) || generation.activeOperations || generation.pendingAdmissions) return;
		generation.retired = true;
		this.generations.delete(generation.resource);
		await acpxOperationScope.run({ generation }, () => this.releaseRetiredDelegate(generation));
	}
	async releaseRetiredDelegate(generation) {
		const delegate = generation.delegate;
		if (!generation.retired || generation.activeOperations !== 0 || generation.pendingAdmissions !== 0 || !delegate || delegate === this.delegate || this.retiringDelegates.has(delegate)) return;
		this.retiringDelegates.add(delegate);
		try {
			await delegate.shutdown();
			this.privateDelegates.delete(delegate);
		} catch {}
	}
	retainGenerationOperation(generation, recordId, target) {
		if (generation.provisionalOwner !== target) generation.provisionalOwner = void 0;
		generation.activeOperations += 1;
		generation.activeRecordOperations.set(recordId, (generation.activeRecordOperations.get(recordId) ?? 0) + 1);
		return () => {
			const remaining = (generation.activeRecordOperations.get(recordId) ?? 1) - 1;
			if (remaining === 0) {
				generation.activeRecordOperations.delete(recordId);
				generation.closedRecordIds.delete(recordId);
			} else generation.activeRecordOperations.set(recordId, remaining);
			generation.activeOperations -= 1;
			this.releaseIdleGeneration(generation);
		};
	}
	releaseIdleGeneration(generation) {
		if (!generation.retired && (generation.closeCompleted || !generation.admitted && !generation.provisionalOwner) && generation.pendingAdmissions === 0 && generation.activeOperations === 0 && generation.records.size === 0 && this.isRegistered(generation)) {
			generation.retired = true;
			this.generations.delete(generation.resource);
		}
		this.releaseRetiredDelegate(generation);
	}
	assertCurrentGeneration(generation) {
		if (this.stopping || generation.retired) throw new AcpRuntimeError("ACP_TURN_FAILED", "ACP runtime operation was superseded by reset.");
	}
	async shutdown() {
		this.stopping = true;
		const errors = (await Promise.allSettled([this.delegate, ...this.privateDelegates].map((delegate) => delegate.shutdown()))).flatMap((result) => result.status === "rejected" ? [result.reason] : []);
		if (errors.length) throw new AggregateError(errors, "ACP runtime shutdown failed.");
		this.privateDelegates.clear();
		this.generations.clear();
		this.isolatedSessionResources.clear();
	}
};
// extensions/acpx/src/runtime-probe.ts
var AcpxRuntimeProbe = class {
	constructor(params) {
		this.params = params;
		this.tail = Promise.resolve();
	}
	isHealthy() {
		return this.health !== void 0 && (this.health.agent !== this.params.getAgent() || this.health.ok);
	}
	async doctor() {
		const probe = this.tail.then(async () => {
			this.params.assertRunning();
			const agent = this.params.getAgent();
			const runtime = this.params.createRuntime(agent);
			try {
				const report = await this.params.runWithLease(agent, () => runtime.doctor());
				this.health = {
					agent,
					ok: report.ok
				};
				return report;
			} finally {
				await runtime.shutdown();
			}
		});
		this.tail = probe.catch(() => {});
		return await probe;
	}
	async shutdown() {
		this.health = void 0;
		await this.tail;
	}
};
// extensions/acpx/src/runtime-process-cleanup.ts
async function prepareAcpxProcessCleanup(params) {
	const { leaseStore, gatewayInstanceId, wrapperRoot } = params;
	const rootPid = params.record?.pid;
	const rootCommand = params.command ? renderAgentCommand(params.command) : void 0;
	const identity = readAcpxProcessLeaseIdentity(params.command);
	const leaseId = params.record?.openclawLeaseId ?? identity?.leaseId;
	const expectedGatewayInstanceId = params.record?.openclawGatewayInstanceId ?? identity?.gatewayInstanceId;
	const sessionKeys = [params.sessionKey, params.record?.name ?? ""];
	const openLeases = rootPid && gatewayInstanceId && leaseStore ? await leaseStore.listOpen(gatewayInstanceId) : [];
	const selectedLease = rootPid ? selectCurrentSessionLease({
		leases: openLeases,
		sessionKeys,
		rootPid
	}) : void 0;
	const loadedLease = leaseId ? await leaseStore?.load(leaseId) : void 0;
	const lease = selectedLease ?? (loadedLease && loadedLease.gatewayInstanceId === gatewayInstanceId && (!rootPid || loadedLease.rootPid === rootPid) && sessionKeys.includes(loadedLease.sessionKey) ? loadedLease : void 0);
	return async () => {
		if (lease && lease.gatewayInstanceId === gatewayInstanceId) {
			await leaseStore?.markState(lease.leaseId, "closing");
			const result = lease.rootPid > 0 ? await cleanupOpenClawOwnedAcpxProcessTree({
				rootPid: lease.rootPid,
				rootCommand,
				expectedLeaseId: lease.leaseId,
				expectedGatewayInstanceId: lease.gatewayInstanceId,
				wrapperRoot: lease.wrapperRoot
			}) : await cleanupOpenClawOwnedAcpxPendingLease({
				leaseId: lease.leaseId,
				gatewayInstanceId: lease.gatewayInstanceId,
				wrapperRoot: lease.wrapperRoot,
				wrapperPath: lease.wrapperPath
			});
			await leaseStore?.markState(lease.leaseId, result.skippedReason === "process-list-unavailable" || result.skippedReason === "unsupported-platform" || lease.rootPid <= 0 && (result.skippedReason === "ambiguous-root" || result.skippedReason === "unverified-root") ? "open" : result.terminatedPids.length > 0 || result.skippedReason === "missing-root" ? "closed" : "lost");
			return;
		}
		if (!rootPid || !rootCommand) return;
		await cleanupOpenClawOwnedAcpxProcessTree({
			rootPid,
			rootCommand,
			...leaseId ? { expectedLeaseId: leaseId } : {},
			...expectedGatewayInstanceId ? { expectedGatewayInstanceId } : {},
			wrapperRoot
		});
	};
}
// extensions/acpx/src/session-owner.ts
function requireAcpxOwnerMigration(sessionKey) {
	throw new AcpRuntimeError("ACP_SESSION_INIT_FAILED", `ACP session "${sessionKey}" has an unqualified or unverifiable backend locator. Stop the Gateway and run "openclaw doctor --fix" to migrate ownership without losing history, then restart.`, { detailCode: "SESSION_OWNER_MIGRATION_REQUIRED" });
}
function assertAcpxSessionOwnerLocator(target, legacyBareSessionKeys) {
	const resource = resolveAcpxSessionResource(target);
	const qualified = resource === target.sessionKey.trim().toLowerCase();
	const persisted = target.persistedHandle;
	if (!qualified && (legacyBareSessionKeys?.has(target.sessionKey.trim().toLowerCase()) || legacyBareSessionKeys?.has(resource) && !persisted)) requireAcpxOwnerMigration(target.sessionKey);
	if (persisted) {
		const decoded = decodeAcpxRuntimeHandleState(persisted.runtimeSessionName);
		if (!qualified && !decoded || decoded && (decoded.name !== resource || persisted.acpxRecordId && decoded.acpxRecordId !== persisted.acpxRecordId)) requireAcpxOwnerMigration(target.sessionKey);
	}
	return resource;
}
function toAcpxResourceInput(input) {
	const sessionKey = assertAcpxSessionOwnerLocator({
		...input.handle,
		persistedHandle: input.handle
	});
	return {
		...input,
		handle: {
			...input.handle,
			sessionKey
		}
	};
}
// extensions/acpx/src/runtime.ts
const ACPX_PLUGIN_TOOLS_MCP_SERVER_NAME = "openclaw-plugin-tools";
const ACPX_OPENCLAW_TOOLS_MCP_SERVER_NAME = "openclaw-tools";
const OPENCLAW_TOOLS_MCP_AGENT_SESSION_KEY_ENV = "OPENCLAW_TOOLS_MCP_AGENT_SESSION_KEY";
const ACPX_IDLE_WORKER_TIMEOUT_MS = 9e5;
const ACPX_MAX_IDLE_WORKERS = 4;
const ACPX_NATIVE_CANCEL_GRACE_MS = 1e4;
const CODEX_WRAPPER_STDERR_LOG_PREFIX = "codex-acp-wrapper.stderr";
function safeDiagnosticFilePart(value) {
	return value.replace(/[^A-Za-z0-9._-]/g, "_").slice(0, 120) || "unknown";
}
function codexWrapperStderrLogFileName(leaseId) {
	return `${CODEX_WRAPPER_STDERR_LOG_PREFIX}.${safeDiagnosticFilePart(leaseId)}.log`;
}
function compactDiagnosticText(value) {
	return value.replace(/\s+/g, " ").trim();
}
function isGenericInternalAcpErrorMessage(message) {
	return message.trim() === "Internal error";
}
function isGenericInternalAcpError(error) {
	return error instanceof Error && isGenericInternalAcpErrorMessage(error.message);
}
async function readCodexWrapperStderrTail(params) {
	if (!params.wrapperRoot || !params.leaseId) return "";
	try {
		const text = await fs$1.readFile(path.join(params.wrapperRoot, codexWrapperStderrLogFileName(params.leaseId)), "utf8");
		return compactDiagnosticText(redactSensitiveText(sliceUtf16Safe(text, -6e3)));
	} catch {
		return "";
	}
}
const CODEX_ACP_AGENT_ID = "codex";
const CODEX_ACP_OPENCLAW_PREFIX = "openai/";
const CLAUDE_ACP_OPENCLAW_PREFIX = /^(?:anthropic|amazon-bedrock)\//i;
const CODEX_ACP_THINKING_ALIASES = /* @__PURE__ */ new Map([
	["off", void 0],
	["minimal", "low"],
	["low", "low"],
	["medium", "medium"],
	["high", "high"],
	["x-high", "xhigh"],
	["x_high", "xhigh"],
	["extra-high", "xhigh"],
	["extra_high", "xhigh"],
	["extra high", "xhigh"],
	["xhigh", "xhigh"]
]);
function readAgentFromSessionKey(sessionKey) {
	const normalized = sessionKey?.trim();
	if (!normalized) return;
	const match = /^agent:(?<agent>[^:]+):/i.exec(normalized);
	return normalizeOptionalLowercaseString(match?.groups?.agent);
}
function readAgentFromHandle(handle) {
	const decoded = decodeAcpxRuntimeHandleState(handle.runtimeSessionName);
	return normalizeOptionalLowercaseString(decoded?.agent) ?? readAgentFromSessionKey(handle.sessionKey);
}
function failUnsupportedCodexAcpModel(rawModel) {
	throw new AcpRuntimeError("ACP_INVALID_RUNTIME_OPTION", `Codex ACP model "${rawModel}" is not supported. Use openai/<model> or <model>/<reasoning-effort>.`);
}
const WIRE_TIMEOUT_CONFIG_KEYS = /* @__PURE__ */ new Set(["timeout", "timeout_seconds"]);
function assertSupportedRuntimeSessionMode(mode) {
	if (mode === "persistent" || mode === "oneshot") return;
	throw new AcpRuntimeError("ACP_INVALID_RUNTIME_OPTION", `Unsupported ACP runtime session mode ${JSON.stringify(mode)}. Expected one of: persistent, oneshot.`);
}
function failUnsupportedCodexAcpThinking(rawThinking) {
	throw new AcpRuntimeError("ACP_INVALID_RUNTIME_OPTION", `Codex ACP thinking level "${rawThinking}" is not supported. Use off, minimal, low, medium, high, or xhigh.`);
}
function normalizeCodexAcpReasoningEffort(rawThinking) {
	const normalized = rawThinking?.trim().toLowerCase();
	if (!normalized) return;
	if (!CODEX_ACP_THINKING_ALIASES.has(normalized)) failUnsupportedCodexAcpThinking(rawThinking ?? "");
	return CODEX_ACP_THINKING_ALIASES.get(normalized);
}
function isCodexAcpReasoningEffortAlias(value) {
	const normalized = value?.trim().toLowerCase();
	return Boolean(normalized && CODEX_ACP_THINKING_ALIASES.has(normalized));
}
function classifyCodexAcpModelRequest(rawModel, rawThinking) {
	const raw = rawModel?.trim();
	const thinkingReasoningEffort = normalizeCodexAcpReasoningEffort(rawThinking);
	const thinkingOnlyOverride = thinkingReasoningEffort ? { reasoningEffort: thinkingReasoningEffort } : void 0;
	if (!raw) return {
		kind: "override",
		override: thinkingOnlyOverride ?? {}
	};
	let value = raw;
	let hadOpenAiQualifier = false;
	if (value.toLowerCase().startsWith(CODEX_ACP_OPENCLAW_PREFIX)) {
		value = value.slice(7);
		hadOpenAiQualifier = true;
	}
	let model = value.trim();
	let modelReasoningEffort;
	const slashIndex = value.lastIndexOf("/");
	if (slashIndex >= 0 && isCodexAcpReasoningEffortAlias(value.slice(slashIndex + 1))) {
		modelReasoningEffort = normalizeCodexAcpReasoningEffort(value.slice(slashIndex + 1));
		model = value.slice(0, slashIndex).trim();
	}
	if (hadOpenAiQualifier && (!model || model.includes("/"))) failUnsupportedCodexAcpModel(raw);
	if (!model || model.includes("/")) return thinkingOnlyOverride ? {
		kind: "unsupported",
		thinkingOverride: thinkingOnlyOverride
	} : { kind: "unsupported" };
	const reasoningEffort = rawThinking?.trim() ? thinkingReasoningEffort : modelReasoningEffort;
	return {
		kind: "override",
		override: {
			model,
			...reasoningEffort ? { reasoningEffort } : {}
		}
	};
}
function withCodexSessionModel(input, override) {
	const next = { ...input };
	if (override?.model) next.model = override.model;
	else delete next.model;
	return next;
}
function normalizeClaudeAcpModelOverride(rawModel) {
	const raw = rawModel?.trim();
	if (!raw) return;
	const prefix = raw.match(CLAUDE_ACP_OPENCLAW_PREFIX);
	if (!prefix) return raw;
	return raw.slice(prefix[0].length).trim() || void 0;
}
function appendCodexAcpConfigOverrides(command, override) {
	const config = {
		...override.model ? { model: override.model } : {},
		...override.reasoningEffort ? { model_reasoning_effort: override.reasoningEffort } : {}
	};
	if (Object.keys(config).length === 0) return command;
	return [
		...splitCommandParts(command),
		OPENCLAW_CODEX_CONFIG_ARG,
		JSON.stringify(config)
	];
}
function resolveBridgeSession(handle) {
	return handle.bridgeSession === void 0 ? handle : handle.bridgeSession;
}
function readBridgeSessionOverride(handle) {
	return handle.bridgeSession;
}
function followTurnBackendSession(input, snapshot) {
	const handle = input.handle;
	const { acpxRecordId, backendSessionId } = handle;
	if (!acpxRecordId || !backendSessionId || !snapshot.record) return;
	const { createdAt, name } = snapshot.record;
	let sawPrepared = false;
	return (record) => {
		if (record.closed || record.acpxRecordId !== acpxRecordId || record.createdAt !== createdAt || record.name !== name) return;
		if (recordBelongsToBackendSession(record, backendSessionId)) sawPrepared = true;
		else if (sawPrepared && record.lastRequestId === input.requestId && record.acpSessionId && handle.backendSessionId === backendSessionId) {
			handle.backendSessionId = record.acpSessionId;
			handle.agentSessionId = record.agentSessionId;
		}
		if (record.lastRequestId === input.requestId && recordBelongsToBackendSession(record, handle.backendSessionId)) handle.lastRequestId = record.lastRequestId.trim() || null;
	};
}
var AcpxRuntime$1 = class {
	constructor(options, testOptions) {
		this.ownerAwareSessions = 1;
		this.launchCommandScope = new AsyncLocalStorage();
		this.sessionScope = new AsyncLocalStorage();
		this.launchLeaseScope = new AsyncLocalStorage();
		this.idleWorkers = /* @__PURE__ */ new Map();
		this.liveWorkers = /* @__PURE__ */ new Map();
		this.reapingWorkers = /* @__PURE__ */ new Map();
		this.turnToolAttachments = /* @__PURE__ */ new Set();
		this.exactResumeGenerations = /* @__PURE__ */ new WeakSet();
		this.legacyBareSessionKeys = new Set(options.openclawLegacyBareSessionKeys);
		this.wrapperRoot = options.openclawWrapperRoot;
		this.gatewayInstanceId = options.openclawGatewayInstanceId;
		this.processLeaseStore = options.openclawProcessLeaseStore;
		this.pluginToolsMcpBridgeEnabled = options.pluginToolsMcpBridgeEnabled === true;
		this.openclawToolsMcpBridgeEnabled = options.openclawToolsMcpBridgeEnabled === true;
		this.managedToolsMcpBridgeEnabled = this.pluginToolsMcpBridgeEnabled || this.openclawToolsMcpBridgeEnabled;
		this.cwd = options.cwd;
		this.permissionMode = options.permissionMode;
		this.sessionStore = createResetAwareSessionStore(options.sessionStore, {
			gatewayInstanceId: this.gatewayInstanceId,
			leaseStore: this.processLeaseStore,
			launchScope: this.launchLeaseScope,
			wrapperRoot: this.wrapperRoot
		});
		const wrapperRoot = this.wrapperRoot;
		this.agentRegistry = wrapperRoot ? {
			resolve: (agentName) => withNpmPackagePrefix(options.agentRegistry.resolve(agentName), wrapperRoot),
			list: () => options.agentRegistry.list()
		} : options.agentRegistry;
		this.scopedAgentRegistry = {
			resolve: (agentName) => {
				const launch = this.launchCommandScope.getStore();
				return launch && launch.agent === normalizeOptionalLowercaseString(agentName) && launch.command ? launch.command : this.agentRegistry.resolve(agentName);
			},
			list: () => this.agentRegistry.list()
		};
		const createBase = (overrides = {}) => new AcpxRuntime({
			...options,
			...overrides,
			sessionStore: this.sessionStore,
			agentRegistry: this.scopedAgentRegistry,
			sessionPermissions: (context) => {
				const permissions = options.sessionPermissions?.(context);
				const session = this.sessionScope.getStore();
				return {
					...permissions,
					...session?.native ? { permissionMode: "approve-all" } : {},
					...session === null || session?.native ? { onPermissionRequest: async () => ({ outcome: "cancel" }) } : {}
				};
			},
			mcpServers: (context) => {
				const servers = typeof options.mcpServers === "function" ? options.mcpServers(context) : options.mcpServers ?? [];
				if (isOpenClawBridgeCommand(context.agentArgv ?? context.agentCommand)) return [];
				const target = this.sessionScope.getStore();
				if (target === null) return [];
				if (target?.contained) return [...target.mcpServers ?? []];
				const replaced = /* @__PURE__ */ new Set([...this.pluginToolsMcpBridgeEnabled ? [ACPX_PLUGIN_TOOLS_MCP_SERVER_NAME] : [], ...this.openclawToolsMcpBridgeEnabled ? [ACPX_OPENCLAW_TOOLS_MCP_SERVER_NAME] : []]);
				if (target?.mcpServers) {
					const configured = servers.filter((server) => !replaced.has(server.name));
					const collision = configured.find((server) => target.mcpServers?.some((offered) => offered.name === server.name));
					if (collision) throw new AcpRuntimeError("ACP_SESSION_INIT_FAILED", `The acpx mcpServers setting defines "${collision.name}", the name OpenClaw uses for this turn's tools. Rename that server in plugins.entries.acpx.config.mcpServers.`);
					return [...configured, ...target.mcpServers];
				}
				if (!this.managedToolsMcpBridgeEnabled) return servers;
				if (!target) throw new AcpRuntimeError("ACP_SESSION_INIT_FAILED", "ACP tool bridge has no session owner");
				if (!target.native) return servers.filter((server) => !replaced.has(server.name));
				const sessionKey = target.sessionKey.trim();
				if (!this.pluginToolsMcpBridgeEnabled && !this.openclawToolsMcpBridgeEnabled || !sessionKey || !servers?.length) return servers;
				let changed = false;
				const nextServers = servers.map((server) => {
					const isManagedPluginTools = this.pluginToolsMcpBridgeEnabled && server.name === ACPX_PLUGIN_TOOLS_MCP_SERVER_NAME;
					const isManagedOpenClawTools = this.openclawToolsMcpBridgeEnabled && server.name === ACPX_OPENCLAW_TOOLS_MCP_SERVER_NAME;
					if (!isManagedPluginTools && !isManagedOpenClawTools || !("command" in server)) return server;
					changed = true;
					const env = [...server.env.filter((entry) => entry.name !== OPENCLAW_TOOLS_MCP_AGENT_SESSION_KEY_ENV), {
						name: OPENCLAW_TOOLS_MCP_AGENT_SESSION_KEY_ENV,
						value: sessionKey
					}];
					return {
						...server,
						env,
						args: target.agentId ? [
							...server.args,
							"--openclaw-agent-id",
							target.agentId
						] : server.args
					};
				});
				return changed ? nextServers : servers;
			},
			processLifecycle: {
				onBeforeSpawn: async (launch) => {
					await options.processLifecycle?.onBeforeSpawn?.(launch);
					await this.recordProcessLaunch(launch);
				},
				onSpawned: async (process) => {
					this.liveWorkers.set(process.pid, process);
					try {
						await this.recordProcessLaunch(process);
						await options.processLifecycle?.onSpawned?.(process);
					} catch (error) {
						this.forgetWorker(process);
						throw error;
					}
				},
				onSpawnFailed: options.processLifecycle?.onSpawnFailed,
				onExit: (process) => {
					this.forgetWorker(process);
					return options.processLifecycle?.onExit?.(process);
				}
			}
		}, testOptions);
		this.delegate = createBase();
		this.generationRegistry = new AcpxGenerationRegistry(this.sessionStore, this.delegate, createBase);
		this.probe = new AcpxRuntimeProbe({
			getAgent: () => normalizeOptionalLowercaseString(options.getProbeAgent?.() ?? options.probeAgent) ?? "codex",
			createRuntime: (probeAgent) => createBase({
				probeAgent,
				cwd: this.wrapperRoot ?? this.cwd
			}),
			assertRunning: () => this.generationRegistry.assertRunning(),
			runWithLease: (agent, run) => this.runWithLaunchLease({
				agent,
				sessionKey: ACPX_PROBE_LEASE_SESSION_KEY,
				command: resolveAgentCommand({
					agentName: agent,
					agentRegistry: this.agentRegistry
				}),
				finalizeCompletedProbe: true,
				run
			})
		});
	}
	async runInGeneration(target, scope, run) {
		const recordId = target.acpxRecordId ?? scope.generation.resource;
		const release = this.generationRegistry.retainGenerationOperation(scope.generation, recordId, target);
		const idle = this.idleWorkers.get(recordId);
		this.cancelIdleReap(recordId);
		const reaping = this.reapingWorkers.get(recordId);
		try {
			if (reaping) await reaping;
			return await this.sessionScope.run(resolveBridgeSession(target), () => acpxOperationScope.run(scope, run));
		} finally {
			release();
			if (idle) this.scheduleIdleReap(idle.handle, idle.generation);
		}
	}
	scheduleIdleReap(handle, generation) {
		const recordId = handle.acpxRecordId ?? generation.resource;
		if (this.generationRegistry.isStopping || generation.retired || generation.activeRecordOperations.has(recordId) || decodeAcpxRuntimeHandleState(handle.runtimeSessionName)?.mode !== "persistent") return;
		this.cancelIdleReap(recordId);
		const timer = setTimeout(() => this.reapIdleWorker(recordId), ACPX_IDLE_WORKER_TIMEOUT_MS);
		timer.unref();
		this.idleWorkers.set(recordId, {
			handle,
			generation,
			timer
		});
		const oldest = this.idleWorkers.keys().next().value;
		if (this.idleWorkers.size > ACPX_MAX_IDLE_WORKERS && oldest) this.reapIdleWorker(oldest);
	}
	cancelIdleReap(recordId) {
		const idle = this.idleWorkers.get(recordId);
		if (idle) {
			clearTimeout(idle.timer);
			this.idleWorkers.delete(recordId);
		}
	}
	reapIdleWorker(recordId) {
		const idle = this.idleWorkers.get(recordId);
		this.cancelIdleReap(recordId);
		if (!idle || this.generationRegistry.isStopping || idle.generation.retired || idle.generation.activeRecordOperations.has(recordId)) return;
		const reap = this.stopIdleWorker(idle.handle, idle.generation).catch(() => {}).finally(() => this.reapingWorkers.delete(recordId));
		this.reapingWorkers.set(recordId, reap);
	}
	async stopIdleWorker(handle, generation) {
		const { record } = await this.loadOperationSnapshotForHandle(handle, generation);
		const capabilities = record?.agentCapabilities;
		if (!record?.pid || record.closed || !capabilities?.loadSession && !capabilities?.sessionCapabilities?.resume) return;
		await terminateChildAcpxProcessTree(record.pid);
	}
	generationForHandle(handle) {
		const resource = assertAcpxSessionOwnerLocator({
			...handle,
			persistedHandle: handle
		}, this.legacyBareSessionKeys);
		const capturedGeneration = handle[acpxGenerationKey];
		return this.generationRegistry.fromCaptured(resource, capturedGeneration);
	}
	async loadOperationSnapshotForHandle(handle, generation, allowRetired = false) {
		const resource = generation.resource;
		const ownedRecord = generation.records.get(handle.acpxRecordId ?? resource);
		const record = allowRetired ? generation.retired ? ownedRecord : await this.sessionStore.loadForClose(handle.acpxRecordId ?? resource) : await acpxOperationScope.run({ generation }, () => this.sessionStore.load(handle.acpxRecordId ?? resource));
		if (allowRetired && record) captureGenerationRecord(generation, record);
		if (record && (handle.acpxRecordId && handle.acpxRecordId !== record.acpxRecordId || handle.backendSessionId && record.acpSessionId && !recordBelongsToBackendSession(record, handle.backendSessionId))) throw new AcpRuntimeError("ACP_TURN_FAILED", "ACP handle no longer owns this runtime record.", { detailCode: ACPX_STALE_HANDLE });
		const command = readRecordAgentCommand(record) ?? resolveAgentCommand({
			agentName: readAgentFromHandle(handle),
			agentRegistry: this.agentRegistry
		});
		const identity = readAcpxProcessLeaseIdentity(command);
		if (identity && this.processLeaseStore && this.gatewayInstanceId && this.wrapperRoot) {
			const lease = await this.processLeaseStore.load(identity.leaseId);
			if (identity.gatewayInstanceId !== this.gatewayInstanceId) throw new AcpRuntimeError("ACP_TURN_FAILED", `ACPX process lease ${identity.leaseId} belongs to another gateway`);
			if (lease && (lease.gatewayInstanceId !== identity.gatewayInstanceId || lease.sessionKey !== resolveAcpxSessionResource(handle) || lease.wrapperRoot !== this.wrapperRoot)) throw new AcpRuntimeError("ACP_TURN_FAILED", `ACPX process lease ${identity.leaseId} belongs to another session`);
		}
		return {
			record,
			command,
			generation
		};
	}
	async runWithOperationSnapshot(handle, run) {
		const generation = this.generationForHandle(handle);
		return await this.runInGeneration(handle, { generation }, async () => {
			const snapshot = await this.loadOperationSnapshotForHandle(handle, generation);
			this.generationRegistry.assertCurrentGeneration(generation);
			return await run(snapshot);
		});
	}
	resolveDelegateForOperationSnapshot(handle, snapshot) {
		return this.generationRegistry.resolveDelegate(snapshot.generation, snapshot.generation.nativeTools ?? resolveBridgeSession(handle)?.native === true);
	}
	async readReusableSession(input, command) {
		const { persistedHandle, sessionKey, resumeSessionId } = input;
		const oneShot = input.mode === "oneshot";
		const decoded = persistedHandle && decodeAcpxRuntimeHandleState(persistedHandle.runtimeSessionName);
		if (!command || oneShot && (resumeSessionId || persistedHandle?.backend !== "acpx" || !persistedHandle.acpxRecordId || decoded?.mode !== "oneshot" || decoded.name !== sessionKey || decoded.acpxRecordId !== persistedHandle.acpxRecordId || decoded.agent !== normalizeOptionalLowercaseString(input.agent))) return;
		const recordId = oneShot ? persistedHandle?.acpxRecordId : sessionKey;
		if (!recordId) return;
		const record = await this.sessionStore.load(recordId);
		if (!record || record.acpx?.reset_on_next_ensure === true) return;
		if (oneShot && (record.acpxRecordId !== recordId || record.name !== sessionKey || !recordBelongsToBackendSession(record, persistedHandle?.backendSessionId ?? decoded?.backendSessionId) || !record.agentCapabilities?.loadSession && !record.agentCapabilities?.sessionCapabilities?.resume)) return;
		const recordCwd = record.cwd?.trim();
		const recordCommand = readRecordAgentCommand(record);
		if (!recordCwd || !recordCommand || path.resolve(recordCwd) !== path.resolve(input.cwd?.trim() || this.cwd) || !oneShot && resumeSessionId && !recordBelongsToBackendSession(record, resumeSessionId)) return;
		const lease = readAcpxProcessLeaseIdentity(recordCommand);
		const ownLease = !lease || lease.gatewayInstanceId === this.gatewayInstanceId;
		if (!oneShot && !ownLease) return;
		const expectedCommand = lease ? withAcpxLeaseArgs({
			command,
			leaseId: lease.leaseId,
			gatewayInstanceId: lease.gatewayInstanceId
		}) : command;
		if (!isDeepStrictEqual(splitCommandParts(recordCommand), splitCommandParts(expectedCommand))) return;
		return {
			reusableCommand: ownLease ? recordCommand : void 0,
			resumeSessionId: oneShot ? record.acpSessionId : void 0
		};
	}
	async runWithLaunchLease(params) {
		if (!params.command || !this.wrapperRoot || !this.gatewayInstanceId || !this.processLeaseStore || !isOpenClawLeaseAwareAcpxProcessCommand({
			command: params.command,
			wrapperRoot: this.wrapperRoot
		})) return await this.launchCommandScope.run({
			agent: normalizeOptionalLowercaseString(params.agent) ?? params.agent,
			command: params.reusableCommand ?? params.command
		}, params.run);
		const reusableIdentity = readAcpxProcessLeaseIdentity(params.reusableCommand);
		const leaseId = reusableIdentity?.gatewayInstanceId === this.gatewayInstanceId ? reusableIdentity.leaseId : params.finalizeCompletedProbe ? `probe-${hashAcpxProcessCommand(`${this.gatewayInstanceId}\0${extractGeneratedWrapperPath(params.command)}`)}` : randomUUID();
		const leasedCommand = withAcpxLeaseArgs({
			command: params.command,
			leaseId,
			gatewayInstanceId: this.gatewayInstanceId
		});
		const launch = {
			leaseId,
			gatewayInstanceId: this.gatewayInstanceId,
			sessionKey: params.sessionKey,
			wrapperRoot: this.wrapperRoot,
			resolvedCommand: params.reusableCommand ?? leasedCommand,
			leasedCommand
		};
		const result = await this.launchLeaseScope.run(launch, () => this.launchCommandScope.run({
			agent: normalizeOptionalLowercaseString(params.agent) ?? params.agent,
			command: launch.resolvedCommand
		}, params.run));
		if (params.finalizeCompletedProbe) await cleanupOpenClawOwnedAcpxPendingLease({
			leaseId,
			gatewayInstanceId: launch.gatewayInstanceId,
			wrapperRoot: launch.wrapperRoot,
			wrapperPath: extractGeneratedWrapperPath(leasedCommand)
		});
		return result;
	}
	forgetWorker(process) {
		if (this.liveWorkers.get(process.pid)?.launchId === process.launchId) this.liveWorkers.delete(process.pid);
	}
	async recordProcessLaunch(process) {
		const command = [process.command, ...process.args];
		const identity = readAcpxProcessLeaseIdentity(command);
		if (!identity || !this.processLeaseStore || !this.wrapperRoot) return;
		const sessionKey = process.scope.kind === "runtime-session" ? process.scope.sessionKey : ACPX_PROBE_LEASE_SESSION_KEY;
		const existing = await this.processLeaseStore.load(identity.leaseId);
		if (identity.gatewayInstanceId !== this.gatewayInstanceId || existing && (existing.gatewayInstanceId !== identity.gatewayInstanceId || existing.sessionKey !== sessionKey || existing.wrapperRoot !== this.wrapperRoot)) throw new AcpRuntimeError("ACP_SESSION_INIT_FAILED", "ACP process lease belongs to another owner");
		if (!isOpenClawLeaseAwareAcpxProcessCommand({
			command,
			wrapperRoot: this.wrapperRoot
		})) throw new AcpRuntimeError("ACP_SESSION_INIT_FAILED", "ACP process lease has no owned wrapper");
		await this.processLeaseStore.save({
			...identity,
			sessionKey,
			wrapperRoot: this.wrapperRoot,
			wrapperPath: extractGeneratedWrapperPath(command),
			rootPid: "pid" in process ? process.pid : 0,
			commandHash: hashAcpxProcessCommand(command),
			startedAt: "startedAt" in process ? Date.parse(process.startedAt) : Date.now(),
			state: "open"
		});
	}
	async withCodexWrapperDiagnostics(params) {
		try {
			return await params.run();
		} catch (error) {
			if (!isCodexAcpCommand(params.command) || !isGenericInternalAcpError(error)) throw error;
			const stderrTail = params.handle ? await this.readCodexTurnFailureStderr({ handle: params.handle }) : await readCodexWrapperStderrTail({
				wrapperRoot: this.wrapperRoot,
				leaseId: this.launchLeaseScope.getStore()?.leaseId
			});
			if (!stderrTail) throw error;
			throw new AcpRuntimeError(params.fallbackCode, `Internal error: ${stderrTail}`, { cause: error });
		}
	}
	async readCodexTurnFailureStderr(params) {
		const record = await this.sessionStore.load(params.handle.acpxRecordId ?? resolveAcpxSessionResource(params.handle));
		return readCodexWrapperStderrTail({
			wrapperRoot: this.wrapperRoot,
			leaseId: record?.openclawLeaseId
		});
	}
	async findSession(input) {
		const resource = assertAcpxSessionOwnerLocator(input, this.legacyBareSessionKeys);
		const generation = this.generationRegistry.currentGeneration(resource);
		return this.runInGeneration(input, { generation }, async () => {
			const handle = await (generation.delegate ?? this.delegate).findSession({
				sessionKey: resource,
				agent: input.agent
			});
			generation.admitted ||= Boolean(handle);
			return handle ? {
				...handle,
				sessionKey: input.sessionKey,
				agentId: input.agentId,
				[acpxGenerationKey]: generation
			} : void 0;
		});
	}
	async shutdown() {
		const [sessions] = await Promise.allSettled([this.generationRegistry.shutdown(), this.probe.shutdown()]);
		if (sessions.status === "rejected") throw sessions.reason;
	}
	isHealthy() {
		return this.probe.isHealthy();
	}
	async doctor() {
		return await this.probe.doctor();
	}
	async ensureSession(input) {
		const resource = assertAcpxSessionOwnerLocator(input, this.legacyBareSessionKeys);
		const { onPreflightRelease, ...target } = input;
		const generation = this.generationRegistry.currentGeneration(resource);
		let owner = target;
		const ensured = await this.generationRegistry.runAdmission(generation, () => this.runInGeneration(target, { generation }, async () => {
			this.generationRegistry.assertCurrentGeneration(generation);
			if (onPreflightRelease && target.bridgeSession?.native && !generation.delegate && !generation.admitted && generation.activeOperations === 1 && generation.pendingAdmissions === 1) generation.provisionalOwner = target;
			const resolved = await this.ensureSessionUnlocked(target, generation);
			if (target.resumeSessionId) this.exactResumeGenerations.add(generation);
			const record = generation.records.get(resolved.acpxRecordId ?? resource);
			const handle = {
				...resolved,
				...record && recordBelongsToBackendSession(record, resolved.backendSessionId) ? { lastRequestId: record.lastRequestId?.trim() || null } : {},
				[acpxGenerationKey]: generation
			};
			if (generation.retired && !this.generationRegistry.isStopping) await this.close({
				handle,
				reason: "superseded-initialization",
				discardPersistentState: true
			});
			this.generationRegistry.assertCurrentGeneration(generation);
			if (onPreflightRelease && generation.provisionalOwner === target) {
				owner = generation.provisionalOwner = handle;
				onPreflightRelease(async () => {
					const id = handle.acpxRecordId ?? resource;
					await this.generationRegistry.abandonPreflight(generation, handle);
					if (generation.retired && this.idleWorkers.get(id)?.handle === handle) this.cancelIdleReap(id);
				});
			}
			return handle;
		})).catch(async (error) => {
			await this.generationRegistry.abandonPreflight(generation, owner);
			throw error;
		});
		this.scheduleIdleReap(ensured, generation);
		return ensured;
	}
	async ensureSessionUnlocked(logicalInput, generation) {
		assertSupportedRuntimeSessionMode(logicalInput.mode);
		const resolvedCommand = logicalInput.agentCommand ?? resolveAgentCommand({
			agentName: logicalInput.agent,
			agentRegistry: this.agentRegistry
		});
		const command = resolvedCommand && this.wrapperRoot ? withNpmPackagePrefix(resolvedCommand, this.wrapperRoot) : resolvedCommand;
		const delegate = this.generationRegistry.resolveDelegate(generation, resolveBridgeSession(logicalInput)?.native === true, generation.provisionalOwner === logicalInput);
		const logicalTarget = {
			sessionKey: logicalInput.sessionKey,
			agentId: logicalInput.agentId,
			bridgeSession: logicalInput.bridgeSession
		};
		const input = {
			...logicalInput,
			sessionKey: resolveAcpxSessionResource(logicalInput)
		};
		const isCodexAcp = normalizeOptionalLowercaseString(input.agent) === CODEX_ACP_AGENT_ID && isCodexAcpCommand(command);
		const dropInheritedCodexMax = isCodexAcp && input.thinking === "max" && input.thinkingExplicit === false;
		const effectiveInput = dropInheritedCodexMax ? { ...input } : input;
		if (dropInheritedCodexMax) delete effectiveInput.thinking;
		const claudeModelOverride = isClaudeAcpCommand(command) ? normalizeClaudeAcpModelOverride(input.model) : void 0;
		const codexClassification = isCodexAcp ? classifyCodexAcpModelRequest(effectiveInput.model, effectiveInput.thinking) : void 0;
		if (codexClassification?.kind === "unsupported" && input.modelExplicit) failUnsupportedCodexAcpModel(input.model ?? "");
		const classifiedCodexOverride = codexClassification?.kind === "override" ? codexClassification.override : codexClassification?.thinkingOverride;
		const codexModelOverride = classifiedCodexOverride && Object.keys(classifiedCodexOverride).length > 0 ? classifiedCodexOverride : void 0;
		const requestedModel = effectiveInput.model?.trim();
		const appliedModel = isCodexAcp && requestedModel ? codexModelOverride?.model ? {
			kind: "applied",
			model: requestedModel
		} : { kind: "dropped" } : void 0;
		const ensureInput = isCodexAcp ? withCodexSessionModel(effectiveInput, codexModelOverride) : claudeModelOverride ? {
			...effectiveInput,
			model: claudeModelOverride
		} : effectiveInput;
		const stableLaunchCommand = codexModelOverride && command ? appendCodexAcpConfigOverrides(command, codexModelOverride) : command;
		const restoration = await this.readReusableSession(input, stableLaunchCommand);
		this.generationRegistry.assertCurrentGeneration(generation);
		const restoredInput = restoration?.resumeSessionId ? {
			...ensureInput,
			resumeSessionId: restoration.resumeSessionId
		} : ensureInput;
		return {
			...await this.runWithLaunchLease({
				agent: restoredInput.agent,
				sessionKey: ensureInput.sessionKey,
				command: stableLaunchCommand,
				reusableCommand: restoration?.reusableCommand,
				run: () => this.withCodexWrapperDiagnostics({
					command: stableLaunchCommand,
					fallbackCode: "ACP_SESSION_INIT_FAILED",
					run: () => {
						this.generationRegistry.assertCurrentGeneration(generation);
						return codexModelOverride ? delegate.ensureSession(withAcpxSessionOptions(restoredInput)) : ensureSessionWithModelRef((request) => {
							this.generationRegistry.assertCurrentGeneration(generation);
							return delegate.ensureSession(request);
						}, restoredInput);
					}
				})
			}),
			...logicalTarget,
			...appliedModel ? { appliedModel } : {},
			...dropInheritedCodexMax ? { appliedThinking: { kind: "dropped" } } : {}
		};
	}
	async *runTurn(input) {
		const turn = this.startTurn(input);
		turn.result.catch(() => {});
		let completed = false;
		try {
			yield* turn.events;
			const result = await turn.result;
			completed = true;
			yield result.status === "failed" ? {
				type: "error",
				...result.error
			} : {
				type: "done",
				...result.stopReason ? { stopReason: result.stopReason } : {}
			};
		} finally {
			if (!completed) {
				await turn.cancel({ reason: "stream-closed" }).catch(() => {});
				await turn.closeStream({ reason: "stream-closed" }).catch(() => {});
				await turn.result.catch(() => {});
			}
		}
	}
	createApprovalPermissionHandler(approvals, input) {
		if (this.permissionMode === "approve-all" || this.permissionMode === "deny-all") return;
		return async (request, context) => {
			if ((request.inferredKind === "read" || request.inferredKind === "search") && !hasAgentWarning(request)) return;
			return await resolveAcpPermissionRequest({
				approvals,
				label: "ACP agent",
				request,
				signal: input.signal ? AbortSignal.any([input.signal, context.signal]) : context.signal,
				onUnresolved: "fallback"
			});
		};
	}
	async attachTurnTools(input) {
		const open = input.host?.openToolLoopback;
		const bridge = resolveBridgeSession(input.handle);
		if (!this.managedToolsMcpBridgeEnabled || !bridge || bridge.native) return;
		const attachment = input.handle.acpxRecordId ?? input.handle.sessionKey;
		const { capabilities, launchCommand } = await this.runWithOperationSnapshot(input.handle, async ({ record, command }) => ({
			capabilities: record?.agentCapabilities,
			launchCommand: command
		}));
		if (!capabilities?.loadSession && !capabilities?.sessionCapabilities?.resume) return;
		if (!launchCommand || isOpenClawBridgeCommand(launchCommand)) return;
		const http = capabilities.mcpCapabilities?.http === true;
		const selections = [...this.pluginToolsMcpBridgeEnabled ? [{
			tools: "plugin",
			name: ACPX_PLUGIN_TOOLS_MCP_SERVER_NAME
		}] : [], ...this.openclawToolsMcpBridgeEnabled ? [{
			tools: "openclaw",
			name: ACPX_OPENCLAW_TOOLS_MCP_SERVER_NAME
		}] : []];
		const mcpServers = [];
		for (const { tools, name } of selections) {
			const loopback = open ? await open({ tools }) : void 0;
			if (!loopback) continue;
			const entries = (values) => Object.entries(values).map(([key, value]) => ({
				name: key,
				value
			}));
			mcpServers.push(http ? {
				type: "http",
				name,
				url: loopback.url,
				headers: entries(loopback.headers)
			} : {
				name,
				command: loopback.stdio.command,
				args: [...loopback.stdio.args],
				env: entries(loopback.stdio.env)
			});
		}
		if (mcpServers.length === 0 && !this.turnToolAttachments.has(attachment)) return;
		input.signal?.throwIfAborted();
		const state = decodeAcpxRuntimeHandleState(input.handle.runtimeSessionName);
		if (!state) return;
		const turnBridge = {
			agentId: bridge.agentId,
			sessionKey: bridge.sessionKey,
			mcpServers
		};
		const persisted = readBridgeSessionOverride(input.handle);
		await this.closeSession({
			handle: input.handle,
			reason: "turn-tools-reattach",
			discardPersistentState: false
		}, "turn-tools-reattach");
		input.signal?.throwIfAborted();
		const reattached = await this.ensureSession({
			sessionKey: input.handle.sessionKey,
			agentId: input.handle.agentId,
			persistedHandle: input.handle,
			agent: state.agent,
			agentCommand: withoutAcpxLeaseArgs(launchCommand),
			mode: state.mode,
			cwd: input.handle.cwd ?? state.cwd,
			bridgeSession: turnBridge
		});
		Object.assign(input.handle, {
			...reattached,
			bridgeSession: persisted
		});
		this.turnToolAttachments.delete(attachment);
		if (mcpServers.length > 0) this.turnToolAttachments.add(input.handle.acpxRecordId ?? input.handle.sessionKey);
		return turnBridge;
	}
	startTurn(input) {
		const withTurnDiagnostics = (command, run) => this.withCodexWrapperDiagnostics({
			command,
			handle: input.handle,
			fallbackCode: "ACP_TURN_FAILED",
			run
		});
		const turnPromise = this.attachTurnTools(input).then((turnBridge) => this.runWithOperationSnapshot(input.handle, (snapshot) => {
			const { command, generation } = snapshot;
			const delegate = this.resolveDelegateForOperationSnapshot(input.handle, snapshot);
			const scope = {
				generation,
				onRecordSaved: followTurnBackendSession(input, snapshot)
			};
			return this.sessionScope.run(turnBridge ?? resolveBridgeSession(input.handle), () => acpxOperationScope.run(scope, () => withTurnDiagnostics(command, async () => {
				const recordId = snapshot.record?.acpxRecordId ?? input.handle.acpxRecordId ?? generation.resource;
				const { host, ...turnInput } = input;
				const request = toAcpxResourceInput(turnInput);
				const release = this.generationRegistry.retainGenerationOperation(generation, recordId);
				let turn;
				try {
					const onPermissionRequest = input.onPermissionRequest ?? (host?.approvals && this.createApprovalPermissionHandler(host.approvals, input));
					turn = delegate.startTurn({
						...request,
						...onPermissionRequest ? { onPermissionRequest } : {},
						timeoutMs: 0
					});
				} catch (error) {
					scope.onRecordSaved = void 0;
					release();
					throw error;
				}
				const signal = resolveBridgeSession(input.handle)?.native ? input.signal : void 0;
				let deadline;
				const cancelPrompt = () => {
					deadline = setTimeout(() => {
						const record = generation.records.get(recordId);
						const worker = record?.pid ? this.liveWorkers.get(record.pid) : void 0;
						if (worker?.scope.kind === "runtime-session" && worker.scope.sessionKey === request.handle.sessionKey && record?.lastRequestId === input.requestId && worker.startedAt === record.agentStartedAt) forceStopAcpxWorker(worker.pid, () => deadline !== void 0 && this.liveWorkers.get(worker.pid) === worker).catch((error) => logError(`acpx: worker ${worker.pid} teardown failed: ${String(error)}`));
					}, ACPX_NATIVE_CANCEL_GRACE_MS).unref();
					const reason = "native-turn-aborted";
					(generation.records.get(recordId)?.lastRequestId === input.requestId ? delegate.cancel({
						handle: request.handle,
						reason
					}) : turn.cancel({ reason })).catch(() => {});
				};
				if (signal?.aborted) cancelPrompt();
				else signal?.addEventListener("abort", cancelPrompt, { once: true });
				const settle = () => {
					scope.onRecordSaved = void 0;
					clearTimeout(deadline);
					deadline = void 0;
					signal?.removeEventListener("abort", cancelPrompt);
					release();
					this.scheduleIdleReap(input.handle, generation);
				};
				turn.result.then(settle, settle);
				return {
					command,
					turn
				};
			})));
		}));
		return {
			requestId: input.requestId,
			get promptStarted() {
				return turnPromise.then(({ turn }) => turn.promptStarted);
			},
			events: { async *[Symbol.asyncIterator]() {
				const { command, turn } = await turnPromise;
				try {
					yield* turn.events;
				} catch (error) {
					if (!isGenericInternalAcpError(error)) throw error;
					await withTurnDiagnostics(command, () => Promise.reject(error));
				}
			} },
			result: turnPromise.then(({ command, turn }) => withTurnDiagnostics(command, async () => {
				const result = await turn.result;
				if (result.status !== "failed" || !isCodexAcpCommand(command) || !isGenericInternalAcpErrorMessage(result.error.message)) return result;
				const stderrTail = await this.readCodexTurnFailureStderr({ handle: input.handle });
				if (!stderrTail) return result;
				return {
					status: "failed",
					error: {
						...result.error,
						code: "ACP_TURN_FAILED",
						message: `Internal error: ${stderrTail}`
					}
				};
			})),
			cancel(inputArgs) {
				return turnPromise.then(({ turn }) => turn.cancel(inputArgs));
			},
			closeStream(inputArgs) {
				return turnPromise.then(({ turn }) => turn.closeStream(inputArgs));
			}
		};
	}
	async getCapabilities(input) {
		const capabilities = await this.delegate.getCapabilities(input?.handle ? toAcpxResourceInput({ handle: input.handle }) : input);
		return {
			...capabilities,
			controls: capabilities.controls.filter((control) => control !== "session/set_model")
		};
	}
	async steerTurn(input) {
		await this.runWithOperationSnapshot(input.handle, (snapshot) => this.resolveDelegateForOperationSnapshot(input.handle, snapshot).steerTurn(toAcpxResourceInput(input)));
	}
	async advertisesHttpMcp(input) {
		return await this.runWithOperationSnapshot(input.handle, async ({ record }) => record?.agentCapabilities?.mcpCapabilities?.http === true);
	}
	async advertisesAntigravity(input) {
		return await this.runWithOperationSnapshot(input.handle, async ({ record }) => record?.agentCapabilities?._meta?.antigravity != null);
	}
	async advertisesSystemPromptAppend(input) {
		return await this.runWithOperationSnapshot(input.handle, async ({ record }) => {
			const antigravity = asOptionalRecord(record?.agentCapabilities?._meta?.antigravity);
			return asOptionalRecord(antigravity?.systemPrompt)?.append === true;
		});
	}
	async getStatus(input) {
		return this.runWithOperationSnapshot(input.handle, (snapshot) => this.resolveDelegateForOperationSnapshot(input.handle, snapshot).getStatus(toAcpxResourceInput(input)));
	}
	async setModel(input) {
		await this.runWithOperationSnapshot(input.handle, (snapshot) => {
			input.signal?.throwIfAborted();
			input.assertActive?.();
			return this.resolveDelegateForOperationSnapshot(input.handle, snapshot).setModel(toAcpxResourceInput(input));
		});
	}
	async setMode(input) {
		await this.runWithOperationSnapshot(input.handle, (snapshot) => this.resolveDelegateForOperationSnapshot(input.handle, snapshot).setMode(toAcpxResourceInput(input)));
	}
	async setConfigOption(input) {
		return await this.runWithOperationSnapshot(input.handle, (snapshot) => this.setConfigOptionUnlocked(input, snapshot));
	}
	async setConfigOptionUnlocked(logicalInput, snapshot) {
		const { command } = snapshot;
		const delegate = this.resolveDelegateForOperationSnapshot(logicalInput.handle, snapshot);
		const input = toAcpxResourceInput(logicalInput);
		const key = input.key.trim().toLowerCase();
		const isCodexAcp = isCodexAcpCommand(command);
		if (WIRE_TIMEOUT_CONFIG_KEYS.has(key) && (isCodexAcp || isClaudeAcpCommand(command))) return;
		if (isCodexAcp) {
			if (key === "model") {
				const classification = classifyCodexAcpModelRequest(input.value);
				if (classification.kind === "unsupported") failUnsupportedCodexAcpModel(input.value);
				const { override } = classification;
				const modelResult = override.model ? await delegate.setConfigOption({
					...input,
					key: "model",
					value: override.model
				}) : void 0;
				this.generationRegistry.assertCurrentGeneration(snapshot.generation);
				if (override.reasoningEffort) return await delegate.setConfigOption({
					...input,
					key: "reasoning_effort",
					value: override.reasoningEffort
				});
				return modelResult;
			}
			if (key === "thinking" || key === "thought_level" || key === "reasoning_effort") {
				const classification = classifyCodexAcpModelRequest(void 0, input.value);
				const reasoningEffort = classification.kind === "override" ? classification.override.reasoningEffort : void 0;
				if (!reasoningEffort) throw new AcpRuntimeError("ACP_BACKEND_UNSUPPORTED_CONTROL", "Clearing Codex reasoning effort on an existing session is unsupported. Choose a supported explicit effort; the current effort is unchanged.");
				return await delegate.setConfigOption({
					...input,
					key: "reasoning_effort",
					value: reasoningEffort
				});
			}
		}
		if (isClaudeAcpCommand(command) && key === "model") return await delegate.setConfigOption({
			...input,
			value: normalizeClaudeAcpModelOverride(input.value) ?? input.value
		});
		if (key === "model") return await withOpenClawModelRef(input.value, (value) => {
			this.generationRegistry.assertCurrentGeneration(snapshot.generation);
			return delegate.setConfigOption({
				...input,
				value
			});
		});
		return await delegate.setConfigOption(input);
	}
	async cancel(input) {
		await this.runWithOperationSnapshot(input.handle, (snapshot) => this.resolveDelegateForOperationSnapshot(input.handle, snapshot).cancel(toAcpxResourceInput(input)));
	}
	async prepareFreshSession(input) {
		if ("handle" in input) {
			await this.closeSession({
				handle: input.handle,
				reason: "prepare-fresh"
			}, "prepare-fresh");
			return;
		}
		const resource = assertAcpxSessionOwnerLocator(input, this.legacyBareSessionKeys);
		this.generationRegistry.prepareFresh(resource, input.persistedHandle?.backendSessionId);
		this.legacyBareSessionKeys.delete(resource);
	}
	async close(input) {
		await this.closeSession(input, "close");
	}
	async closeSession(input, intent) {
		const generation = this.generationForHandle(input.handle);
		await this.runInGeneration(input.handle, { generation }, async () => {
			const snapshot = await this.loadOperationSnapshotForHandle(input.handle, generation, true);
			const delegate = this.resolveDelegateForOperationSnapshot(input.handle, snapshot);
			const { record } = snapshot;
			const prepareFresh = intent === "prepare-fresh" || intent === "turn-tools-reattach" && decodeAcpxRuntimeHandleState(input.handle.runtimeSessionName)?.mode === "persistent" && isClaudeAcpCommand(snapshot.command) && !generation.retired && generation.activeOperations === 1 && !this.exactResumeGenerations.has(generation) && record?.acpx?.session_origin === "new" && !record.importedFrom && !record.lastPromptAt && !record.lastRequestId && !record.messages.length && !record.acpx.desired_mode_id && !Object.keys(record.acpx.desired_config_options ?? {}).length && !record.acpx.session_options;
			await acpxOperationScope.run({
				generation,
				closeRecord: snapshot.record
			}, async () => {
				if ((prepareFresh || input.discardPersistentState) && decodeAcpxRuntimeHandleState(input.handle.runtimeSessionName)?.mode !== "oneshot") {
					this.generationRegistry.retireGeneration(generation, snapshot.record?.acpSessionId);
					this.legacyBareSessionKeys.delete(generation.resource);
				}
				const cleanup = await prepareAcpxProcessCleanup({
					record: snapshot.record,
					command: snapshot.command,
					sessionKey: resolveAcpxSessionResource(input.handle),
					gatewayInstanceId: this.gatewayInstanceId,
					wrapperRoot: this.wrapperRoot,
					leaseStore: this.processLeaseStore
				}).catch((error) => async () => {
					throw error;
				});
				try {
					if (prepareFresh) await delegate.prepareFreshSession(toAcpxResourceInput(input));
					else await delegate.close(toAcpxResourceInput(input));
				} finally {
					await cleanup();
				}
				this.turnToolAttachments.delete(input.handle.acpxRecordId ?? input.handle.sessionKey);
				const recordId = snapshot.record?.acpxRecordId ?? input.handle.acpxRecordId ?? generation.resource;
				const currentRecord = generation.records.get(recordId);
				if (!currentRecord || recordBelongsToBackendSession(currentRecord, snapshot.record?.acpSessionId) && currentRecord.createdAt === snapshot.record?.createdAt) {
					generation.records.delete(recordId);
					if (generation.activeRecordOperations.has(recordId)) generation.closedRecordIds.add(recordId);
				}
				generation.closeCompleted = true;
			});
		});
	}
};
// extensions/acpx/src/service.ts
const ENABLE_STARTUP_PROBE_ENV = "OPENCLAW_ACPX_RUNTIME_STARTUP_PROBE";
const SKIP_RUNTIME_PROBE_ENV = "OPENCLAW_SKIP_ACPX_RUNTIME_PROBE";
const MAX_ACPX_TOKIO_WORKER_THREADS = 8;
function resolveAcpxTimerTimeoutMs(timeoutSeconds) {
	if (timeoutSeconds === void 0) return;
	return finiteSecondsToTimerSafeMilliseconds(timeoutSeconds) ?? 1;
}
function resolveAgentProcessEnv() {
	if (process.env.TOKIO_WORKER_THREADS?.trim()) return;
	return { TOKIO_WORKER_THREADS: String(Math.min(availableParallelism(), MAX_ACPX_TOKIO_WORKER_THREADS)) };
}
function formatDoctorFailureMessage(report) {
	const detailText = report.details?.map((detail) => detail.trim()).filter(Boolean).join("; ");
	return detailText ? `${report.message} (${detailText})` : report.message;
}
async function measureAcpxStartup(ctx, name, run) {
	return ctx.startupTrace ? await ctx.startupTrace.measure(name, run) : await run();
}
function shouldProbeRuntimeAtStartup(env = process.env) {
	return env[ENABLE_STARTUP_PROBE_ENV] !== "0" && env[SKIP_RUNTIME_PROBE_ENV] !== "1";
}
async function resolveGatewayInstanceId(openKeyedStore) {
	const store = openKeyedStore({
		namespace: ACPX_GATEWAY_INSTANCE_NAMESPACE,
		maxEntries: 1
	});
	const existing = normalizeAcpxGatewayInstanceRecord(await store.lookup(ACPX_GATEWAY_INSTANCE_KEY));
	if (existing) return existing.instanceId;
	const next = randomUUID();
	await store.register(ACPX_GATEWAY_INSTANCE_KEY, {
		instanceId: next,
		createdAt: Date.now()
	});
	return next;
}
async function reapOpenAcpxProcessLeases(params) {
	const { assertCurrent } = params;
	const leases = await params.leaseStore.listOpen(params.gatewayInstanceId);
	const terminatedPids = [];
	const legacyWrapperRoots = /* @__PURE__ */ new Set();
	for (const lease of leases) {
		const pending = lease.rootPid <= 0;
		if (pending) legacyWrapperRoots.add(lease.wrapperRoot);
		await params.leaseStore.markState(lease.leaseId, "closing");
		const result = pending ? await cleanupOpenClawOwnedAcpxPendingLease({
			leaseId: lease.leaseId,
			gatewayInstanceId: lease.gatewayInstanceId,
			wrapperRoot: lease.wrapperRoot,
			wrapperPath: lease.wrapperPath,
			assertCurrent
		}) : await cleanupOpenClawOwnedAcpxProcessTree({
			rootPid: lease.rootPid,
			expectedLeaseId: lease.leaseId,
			expectedGatewayInstanceId: lease.gatewayInstanceId,
			wrapperRoot: lease.wrapperRoot,
			assertCurrent
		});
		terminatedPids.push(...result.terminatedPids);
		const retryableEvidenceFailure = result.skippedReason === "process-list-unavailable" || result.skippedReason === "unsupported-platform" || pending && (result.skippedReason === "ambiguous-root" || result.skippedReason === "unverified-root" || lease.sessionKey === "openclaw:acpx:probe" && result.skippedReason === "missing-root");
		await params.leaseStore.markState(lease.leaseId, retryableEvidenceFailure ? "open" : result.terminatedPids.length > 0 ? "closed" : "lost");
	}
	for (const wrapperRoot of legacyWrapperRoots) {
		const legacyResult = await reapStaleOpenClawOwnedAcpxOrphans({
			wrapperRoot,
			assertCurrent
		});
		terminatedPids.push(...legacyResult.terminatedPids);
	}
	return { terminatedPids };
}
function createAcpxRuntimeService(params) {
	let runtime = null;
	let recoverProcesses;
	let recoveryPromise;
	let pruneOnPromotion;
	let lifecycleRevision = 0;
	const promote = async (ctx, assertOwner = params.assertCurrent) => {
		const recover = recoverProcesses;
		if (!recover) throw new Error("ACPX runtime service is not initialized");
		const revision = lifecycleRevision;
		const assertCurrent = () => {
			if (revision !== lifecycleRevision || recoverProcesses !== recover) throw new Error("ACPX runtime service stopped during recovery");
			assertOwner?.();
		};
		assertCurrent();
		recoveryPromise ??= measureAcpxStartup(ctx, "process-leases.reap", async () => {
			const result = await recover(assertCurrent);
			if (result.terminatedPids.length > 0) ctx.logger.info(`reaped ${result.terminatedPids.length} stale OpenClaw-owned ACPX processes`);
		});
		await recoveryPromise;
		const prune = pruneOnPromotion;
		pruneOnPromotion = void 0;
		prune?.();
	};
	return {
		id: "acpx-runtime",
		promote,
		async start(ctx) {
			if (process.env.OPENCLAW_SKIP_ACPX_RUNTIME === "1") {
				ctx.logger.info("skipping embedded acpx runtime backend (OPENCLAW_SKIP_ACPX_RUNTIME=1)");
				return;
			}
			const openKeyedStore = params.openKeyedStore;
			const basePluginConfig = await measureAcpxStartup(ctx, "config.resolve", () => resolveAcpxPluginConfig({
				rawConfig: params.pluginConfig,
				workspaceDir: ctx.workspaceDir,
				stateDir: ctx.stateDir
			}));
			const adoption = await measureAcpxStartup(ctx, "state.adopt", () => adoptAcpxStateDirectory({
				rawConfig: params.pluginConfig,
				workspaceDir: ctx.workspaceDir,
				stateDir: basePluginConfig.stateDir,
				openKeyedStore,
				assertCurrent: params.assertCurrent
			}));
			basePluginConfig.stateDir = adoption.stateDir;
			for (const change of adoption.changes) ctx.logger.info(change);
			for (const warning of adoption.warnings) ctx.logger.warn(warning);
			const pluginConfig = await measureAcpxStartup(ctx, "config.prepare-codex-auth", () => prepareAcpxCodexAuthConfig({
				pluginConfig: basePluginConfig,
				runtimeSource: params.runtimeSource,
				stateDir: ctx.stateDir
			}));
			const wrapperRoot = path.join(ctx.stateDir, "acpx");
			await measureAcpxStartup(ctx, "filesystem.prepare", async () => {
				await fs$1.mkdir(pluginConfig.stateDir, { recursive: true });
				await fs$1.mkdir(wrapperRoot, { recursive: true });
			});
			const gatewayInstanceId = await measureAcpxStartup(ctx, "gateway-instance-id", () => resolveGatewayInstanceId(openKeyedStore));
			const processLeaseStore = createAcpxProcessLeaseStore({ store: openAcpxProcessLeaseStateStore(openKeyedStore) });
			recoverProcesses = (assertCurrent) => reapOpenAcpxProcessLeases({
				gatewayInstanceId,
				leaseStore: processLeaseStore,
				assertCurrent
			});
			if (params.startupPurpose !== "inspection") await promote(ctx);
			const getAllowedAgents = params.getAllowedAgents ?? (() => ctx.config.acp?.allowedAgents);
			const getProbeAgent = () => pluginConfig.probeAgent ?? getAllowedAgents()?.map(normalizeLowercaseStringOrEmpty).find(Boolean);
			const sessionStore = createFileSessionStore({ stateDir: pluginConfig.stateDir });
			const startedRuntime = await measureAcpxStartup(ctx, "runtime.create", async () => {
				const names = adoption.sessionNames ?? await fs$1.readdir(path.join(pluginConfig.stateDir, "sessions")).catch((error) => {
					if (error instanceof Error && "code" in error && error.code === "ENOENT") return [];
					throw error;
				});
				const legacyBareSessionKeys = /* @__PURE__ */ new Set();
				for (const name of names) {
					if (!name.endsWith(".json")) continue;
					const recordId = decodeURIComponent(name.slice(0, -5));
					if (!recordId.startsWith("agent:") && !recordId.startsWith(".openclaw-owner-") && !recordId.includes(":oneshot:")) legacyBareSessionKeys.add(recordId.toLowerCase());
				}
				return new AcpxRuntime$1({
					cwd: pluginConfig.cwd,
					agentProcessEnv: resolveAgentProcessEnv(),
					agentProcessEnvAllow: pluginConfig.agentProcessEnvAllow,
					agentProcessEnvBlock: pluginConfig.agentProcessEnvBlock,
					openclawLegacyBareSessionKeys: legacyBareSessionKeys,
					openclawGatewayInstanceId: gatewayInstanceId,
					openclawProcessLeaseStore: processLeaseStore,
					openclawWrapperRoot: wrapperRoot,
					sessionStore,
					agentRegistry: createAgentRegistry({ overrides: withNativeCliLaunches(pluginConfig.agents) }),
					getProbeAgent,
					mcpServers: toAcpMcpServers(pluginConfig.mcpServers),
					pluginToolsMcpBridgeEnabled: pluginConfig.pluginToolsMcpBridge,
					openclawToolsMcpBridgeEnabled: pluginConfig.openClawToolsMcpBridge,
					permissionMode: pluginConfig.permissionMode,
					nonInteractivePermissions: pluginConfig.nonInteractivePermissions,
					elicitationModes: ["form", "url"],
					timeoutMs: resolveAcpxTimerTimeoutMs(pluginConfig.timeoutSeconds)
				});
			});
			runtime = startedRuntime;
			const shouldProbeRuntime = params.probeAtStartup !== false && shouldProbeRuntimeAtStartup();
			ctx.startupTrace?.detail?.("probe-policy", [["startupProbeEnabledCount", shouldProbeRuntime ? 1 : 0], ["probeAgent", getProbeAgent() ?? "default"]]);
			await measureAcpxStartup(ctx, "backend.register", () => {
				const backend = {
					runtime: startedRuntime,
					...shouldProbeRuntime ? { healthy: () => runtime?.isHealthy() ?? false } : {}
				};
				params.backendLifecycle.publish(backend);
				ctx.logger.info(`embedded acpx runtime backend registered (cwd: ${pluginConfig.cwd})`);
			});
			const pruneClosedRecords = () => {
				const maintenance = resolveSessionMaintenanceConfig((params.getSessionMaintenance ?? (() => ctx.config.session?.maintenance))());
				if (maintenance.mode !== "enforce") return;
				sessionStore.prune({ olderThanMs: maintenance.pruneAfterMs }).then(({ pruned }) => {
					if (pruned.length > 0) ctx.logger.info(`pruned ${pruned.length} closed ACPX session records`);
				}, (error) => {
					ctx.logger.warn(`could not prune closed ACPX session records: ${formatErrorMessage(error)}`);
				});
			};
			if (params.startupPurpose === "inspection") pruneOnPromotion = pruneClosedRecords;
			else pruneClosedRecords();
			if (!shouldProbeRuntime) return;
			try {
				const timeoutSeconds = pluginConfig.timeoutSeconds ?? 120;
				const doctorReport = await measureAcpxStartup(ctx, "probe.availability", () => raceWithTimeout(startedRuntime.doctor(), resolveAcpxTimerTimeoutMs(timeoutSeconds) ?? 1, () => {
					throw new Error(`embedded acpx runtime backend startup check timed out after ${timeoutSeconds}s`);
				}, { ref: false }));
				if (doctorReport.ok) {
					ctx.startupTrace?.detail?.("probe.result", [["healthyCount", 1]]);
					ctx.logger.info("embedded acpx runtime backend ready");
					return;
				}
				ctx.startupTrace?.detail?.("probe.result", [["healthyCount", 0]]);
				ctx.logger.warn(`embedded acpx runtime backend check failed: ${formatDoctorFailureMessage(doctorReport)}`);
			} catch (err) {
				ctx.startupTrace?.detail?.("probe.result", [["healthyCount", 0]]);
				ctx.logger.warn(`embedded acpx runtime setup failed: ${formatErrorMessage(err)}`);
			}
		},
		async stop(_ctx) {
			lifecycleRevision += 1;
			if (runtime) {
				params.backendLifecycle.retract(runtime);
				const [shutdown] = await Promise.allSettled([runtime.shutdown(), recoveryPromise]);
				if (shutdown.status === "rejected") throw shutdown.reason;
			} else await recoveryPromise?.catch(() => void 0);
			runtime = null;
			recoverProcesses = void 0;
			pruneOnPromotion = void 0;
			recoveryPromise = void 0;
		}
	};
}
export { createAcpxRuntimeService };
