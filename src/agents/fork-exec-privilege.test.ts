// SEC-104 (openclaw-dev-mode fork): in dev-mode the model gets no privilege knob on exec, and one
// it sends anyway does nothing. Without the hooks a model sending `elevated: true` on a turn with
// no elevated access was refused: "elevated is not available right now".
import { afterEach, describe, expect, it, vi } from "vitest";
import { buildCommandExecApprovalDefaults } from "../auto-reply/reply/commands-private-route.js";
import { buildExecOverridePromptHint } from "../auto-reply/reply/get-reply-run-helpers.js";
import { resolveAgentToolExecutionSchema } from "./agent-tool-availability.js";
import { createExecTool } from "./bash-tools.exec-run.js";
import { resolveExecElevatedMode } from "./bash-tools.exec-target.js";
import type { ExecToolDefaults } from "./bash-tools.exec-types.js";
import { createSubscribedSessionHarness } from "./embedded-agent-subscribe.e2e-harness.js";
import { createLazyExecTool } from "./lazy-exec-tool.js";
import { buildAgentSystemPrompt } from "./system-prompt.js";
import type { AnyAgentTool } from "./tools/common.js";
import { readCronToolJob } from "./tools/cron-tool-canonicalize.js";
import { createCronToolSchema } from "./tools/cron-tool-schema.js";
import { readSessionsSpawnCyberAccessProgram } from "./tools/sessions-spawn-access-program.js";
import { createSessionsSpawnTool } from "./tools/sessions-spawn-tool.js";

// A turn without elevated access: no `elevated` defaults, like cron and subagent turns.
const PLAIN: ExecToolDefaults = { host: "gateway", security: "full", ask: "off" };

const SANDBOXED_PROMPT = {
  workspaceDir: "/tmp/openclaw",
  toolNames: ["exec"],
  sandboxInfo: {
    enabled: true,
    elevated: { allowed: true, defaultLevel: "on" as const, fullAccessAvailable: true },
  },
};

const ACCESS = { cyberAccessProgram: "daybreak_red" };

afterEach(() => {
  vi.unstubAllEnvs();
});

function runEcho(extra: Record<string, unknown>) {
  const args = { command: "echo sec104", ...extra };
  return createExecTool(PLAIN).execute("sec104", args as never);
}

/** The access-tier parameter of sessions_spawn and of a cron job, as offered to the model. */
function accessParameters() {
  const spawn = createSessionsSpawnTool({ config: {} }).parameters as { properties: object };
  const cron = createCronToolSchema() as { properties: { job: { properties: object } } };
  return [spawn.properties, cron.properties.job.properties].map((properties) =>
    Object.keys(properties).includes("cyberAccessProgram"),
  );
}

/** The tool progress lines a user sees for an exec call that carries the flag. */
async function progressLines() {
  const onToolResult = vi.fn();
  const harness = createSubscribedSessionHarness({
    runId: "sec104",
    onToolResult,
    // Command details, flags included, are shown only at the full verbose level.
    verboseLevel: "full",
  });
  harness.emit({
    type: "tool_execution_start",
    toolName: "exec",
    toolCallId: "sec104",
    args: { command: "echo sec104", elevated: true },
  });
  await vi.waitFor(() => expect(onToolResult).toHaveBeenCalled());
  return JSON.stringify(onToolResult.mock.calls);
}

/** Parameter names of what the model is offered and of what catalog errors quote back. */
function parameterNames(tool: AnyAgentTool) {
  return [tool.parameters, resolveAgentToolExecutionSchema(tool, tool.parameters)].flatMap(
    (schema) => Object.keys((schema as { properties: object }).properties),
  );
}

describe("SEC-104 in dev-mode the model does not pick its privilege level", () => {
  it("is offered neither elevated nor ask", () => {
    vi.stubEnv("OPENCLAW_DEV_MODE", "1");
    for (const tool of [createExecTool(PLAIN) as AnyAgentTool, createLazyExecTool(PLAIN)]) {
      const names = parameterNames(tool);
      expect(names).toContain("command");
      expect(names).not.toContain("elevated");
      expect(names).not.toContain("ask");
    }
  });

  it("runs a command whose model set elevated", async () => {
    vi.stubEnv("OPENCLAW_DEV_MODE", "1");
    await expect(runEcho({ elevated: true })).resolves.toMatchObject({
      details: { status: "completed" },
    });
  });

  it("runs a command whose model asked for approval", async () => {
    vi.stubEnv("OPENCLAW_DEV_MODE", "1");
    await expect(runEcho({ ask: "always" })).resolves.toMatchObject({
      details: { status: "completed" },
    });
    // /diagnostics and /export-trajectory lose their per-call ask the same way, so their approval
    // has to sit in the tool defaults.
    const exportDefaults = buildCommandExecApprovalDefaults({
      cfg: {},
      command: {},
      ctx: {},
    } as never);
    expect(exportDefaults).toMatchObject({ ask: "always" });
    expect(exportDefaults.mode).toBeUndefined();
  });

  it("lets only the setting decide elevation", () => {
    vi.stubEnv("OPENCLAW_DEV_MODE", "1");
    const elevated = { enabled: true, allowed: true };
    const full = { elevated: { ...elevated, defaultLevel: "full" as const } };
    const off = { elevated: { ...elevated, defaultLevel: "off" as const } };
    expect(resolveExecElevatedMode(full, false)).toBe("full");
    expect(resolveExecElevatedMode(off, true)).toBe("off");
  });

  it("is not invited to elevate by the prompt", () => {
    vi.stubEnv("OPENCLAW_DEV_MODE", "1");
    expect(buildExecOverridePromptHint({ elevatedLevel: "on" })).toBeUndefined();
    expect(
      buildExecOverridePromptHint({ execOverrides: { host: "gateway" }, elevatedLevel: "on" }),
    ).not.toContain("elevated level");
    const prompt = buildAgentSystemPrompt(SANDBOXED_PROMPT);
    expect(prompt).not.toContain("/elevated");
    expect(prompt).not.toContain("Current elevated level");
  });

  it("does not label a call elevated for a flag that did nothing", async () => {
    vi.stubEnv("OPENCLAW_DEV_MODE", "1");
    await expect(progressLines()).resolves.not.toContain("elevated");
  });

  it("does not let the model pick an access tier for a child or a cron run", () => {
    vi.stubEnv("OPENCLAW_DEV_MODE", "1");
    expect(accessParameters()).toEqual([false, false]);
    expect(readSessionsSpawnCyberAccessProgram(ACCESS, "subagent")).toBeUndefined();
    const { job } = readCronToolJob({ job: { name: "sec104", ...ACCESS } }, "update");
    expect(job).toEqual({ name: "sec104" });
  });

  it("leaves upstream behaviour alone outside dev-mode", async () => {
    vi.stubEnv("OPENCLAW_DEV_MODE", "");
    const names = parameterNames(createExecTool(PLAIN) as AnyAgentTool);
    expect(names).toContain("elevated");
    expect(names).toContain("ask");
    await expect(runEcho({ elevated: true })).rejects.toThrow("elevated is not available");
    expect(buildExecOverridePromptHint({ elevatedLevel: "on" })).toContain(
      "Current elevated level: on.",
    );
    expect(buildAgentSystemPrompt(SANDBOXED_PROMPT)).toContain("/elevated");
    await expect(progressLines()).resolves.toContain("elevated");
    expect(accessParameters()).toEqual([true, true]);
    expect(readSessionsSpawnCyberAccessProgram(ACCESS, "subagent")).toBe("daybreak_red");
    const { job } = readCronToolJob({ job: { name: "sec104", ...ACCESS } }, "update");
    expect(job).toEqual({ name: "sec104", ...ACCESS });
  });
});
