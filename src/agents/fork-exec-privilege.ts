/**
 * SEC-104 (openclaw-dev-mode fork): in dev-mode the model does not pick its own privilege level.
 * Config and the session setting (`tools.elevated`, `agents.defaults.elevatedDefault`,
 * `/elevated`, `tools.exec.*`, `/exec`, the session's cyber Access) decide.
 *
 * Upstream offers every model exec's `elevated` flag ("Host elevation if allowed.") even when the
 * turn has no elevated access, and refuses the call when the model sets it: gemma4 did, for a
 * firewall command that runs fine without it. Two more knobs have the same shape: exec's `ask`
 * (the approval level of one call) and `cyberAccessProgram` of `sessions_spawn` and cron jobs
 * (an OpenAI access tier; the run fails when the account or model lacks it).
 *
 * Dev-mode: these parameters leave the tool schemas, a value the model still sends is read as not
 * sent, and the prompt stops teaching elevation. Applies to every tools.profile (SEC-99 covers
 * only "full"). Non-dev-mode is upstream's exactly. Internal callers keep their behaviour:
 * `/bash` elevates through its `defaultLevel: "on"`, and `/diagnostics` and `/export-trajectory`
 * carry `ask: "always"` (and no `mode`) in their tool defaults.
 *
 * Regression checklist (every upstream upgrade):
 * - `git grep -n "forkIgnoresModelPrivilege\|forkHide" -- src ':!src/agents/fork-*'` still lists
 *   every hook: bash-tools.schemas.ts (two returns), bash-tools.exec-target.ts
 *   (`resolveExecElevatedMode`), bash-tools.exec-run.ts (`ask`, execution schema),
 *   lazy-exec-tool.ts (execution schema), system-prompt.ts (`elevated` facts),
 *   auto-reply/reply/get-reply-run-helpers.ts (`buildExecOverridePromptHint`),
 *   embedded-agent-subscribe.handlers.tools.start.ts (`extendExecMeta`),
 *   tools/sessions-spawn-access-program.ts, tools/sessions-spawn-tool.ts (`parameters`),
 *   tools/cron-tool-schema.ts, tools/cron-tool-canonicalize.ts;
 * - no new reader of a model-sent `elevated` / `ask` skips the hooks, and no new tool parameter
 *   or prompt line lets the model raise or choose its access;
 * - no new internal caller of exec relies on a per-call `elevated` / `ask`;
 * - src/agents/fork-exec-privilege.test.ts passes.
 */
import type { TObject } from "typebox";
import { Clone } from "typebox/value";
import { isDevMode } from "../globals.js";

type SchemaNode = { properties?: Record<string, SchemaNode> };

// Schemas are cached and compared by identity, so each source schema gets one trimmed copy.
const trimmedSchemas = new WeakMap<object, object>();

/** True when a privilege value authored by the model counts as not sent. */
export function forkIgnoresModelPrivilege(): boolean {
  return isDevMode();
}

/** A tool schema without the named optional parameters; "job.name" reaches one level down. */
export function forkHidePrivilegeParams<S extends object>(schema: S, paths: readonly string[]): S {
  if (!forkIgnoresModelPrivilege()) {
    return schema;
  }
  let trimmed = trimmedSchemas.get(schema) as S | undefined;
  if (!trimmed) {
    trimmed = Clone(schema);
    for (const path of paths) {
      const names = path.split(".");
      const leaf = names.pop() ?? "";
      let node: SchemaNode | undefined = trimmed as SchemaNode;
      for (const name of names) {
        node = node?.properties?.[name];
      }
      delete node?.properties?.[leaf];
    }
    trimmedSchemas.set(schema, trimmed);
  }
  return trimmed;
}

/** Exec parameters as the model gets to see them. */
export function forkHideExecPrivilegeParams<S extends TObject>(schema: S): S {
  return forkHidePrivilegeParams(schema, ["elevated", "ask"]);
}
