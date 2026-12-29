import{_ as clampNumber,f as asPositiveInteger}from"./number-coercion-CHaFvUXC.mjs";import{m as readNonBlankString}from"./string-coerce-CpTFcSwY.mjs";import{t as asNonArrayRecord}from"./record-coerce-BTbqdJ3-.mjs";import{i as normalizeAgentModelRefForConfig}from"./model-input-DUldv0F-.mjs";import"./utils-DKY_9CHs.mjs";import{i as resolveAgentConfig}from"./agent-scope-config-Qar6YT9W.mjs";import"./code-mode-worker-types-O_D5c1NQ.mjs";import{n as ToolInputError}from"./tool-input-error-BCfbFipG.mjs";import{n as configuredModelKey}from"./configured-provider-model-x1wI6Zru.mjs";import{t as BASE_CODE_MODE_DEFAULTS}from"./base.generated-kx00iQuD.mjs";import"./common-DAaBa34U.mjs";
//!src/agents/code-mode-results-api.ts
const content=`type CodeModeResultReference = {
  id: string;
  bytes: number;
  /** Array length, object key count, or 1 for a scalar. */
  count: number;
  /** Observed, bounded sample shapes and nested array counts; not a schema. */
  shape: string;
  /** Small values: JSON. Larger values: a sampled view with array paths/counts/items
   * and compact envelope fields. May be a JSON prefix; never substitute it for full data. */
  preview: string;
  previewTruncated: boolean;
};
/** Up to 64 references share min(memoryLimitBytes, maxSnapshotBytes) encoded JSON
 * bytes (10 MiB by default), separately from the cell inbox. Full stores reject
 * saves without evicting entries. References survive cells and wait, but expire
 * when the current reply ends, or on abort, catalog replacement, permission
 * changes, or restart. Never reuse reference ids from earlier turns; use store
 * for small JSON values needed later.
 * Saved data is a snapshot, not current external state.
 * Oversized final objects/arrays are saved automatically in interactive exec/wait
 * when possible: value is {truncated:true, reference:CodeModeResultReference, guidance:string}.
 * Failed retention stays completed with a truncation marker explaining why it was not retained.
 * No automatic references in headless execution.
 * Array discovery visits at most 128 nodes, 5 levels, and 16 object keys per node;
 * arrays sample first/middle/last, with the 8 largest discovered arrays shown first.
 * Sample values visit 2 levels/6 fields, with bounded text. A descriptor is at most
 * 768 encoded JSON bytes, and display fitting can shorten shape/preview further.
 */
declare const results: {
  /** Save normalized JSON for later cells in this reply. Returns the descriptor above: emit it directly;
   * its preview, shape, and count are already prepared. The full JSON stays stored.
   * Example: return await results.save(await tool({}));
   */
  save(value: unknown): Promise<CodeModeResultReference>;
  /** Read a detached JSON copy. Inspect the saved preview before using unknown fields. */
  load(id: string): Promise<unknown>;
  /** Free capacity. Missing or expired references reject. */
  delete(id: string): Promise<boolean>;
};
/** Keep a small JSON value across cells and turns in this session, including restarts.
 * Keys must be non-empty strings of at most 256 characters (otherwise TypeError).
 * Values use normal bridge JSON normalization. undefined deletes the key.
 * Encoded JSON limits: 256 KiB per value, 1 MiB total; RangeError leaves the store unchanged.
 * Writes are visible within this cell, including wait, but persist only on completed.
 * Failed, timed-out, aborted, expired, or disposed cells discard their writes.
 * A persistence failure leaves the cell completed with a warning and the run projection unchanged;
 * verify the transcript before relying on the write, since its durable outcome may be uncertain.
 * Available only in interactive cells bound to a session, never headless cells.
 */
declare function store(key: string, value: unknown): Promise<void>;
/** Read a detached JSON copy, or undefined when missing, including this cell's pending writes.
 * Uses the same key and availability rules as store. Network-content provenance is preserved.
 */
declare function load(key: string): Promise<unknown>;`;const CODE_MODE_RESULTS_API_FILE={path:`results.d.ts`,description:`Temporary results for this reply and small JSON values persisted in this session.`,bytes:Buffer.byteLength(content,`utf8`),content};
//!src/agents/code-mode-runtime.ts
const DEFAULT_HEADLESS_WALL_CLOCK_MS=3e4;const MAX_HEADLESS_WALL_CLOCK_MS=9e5;function normalizeCodeModeRawConfig(e){if(typeof e===`boolean`||e===`auto`)return{enabled:e};return e}function resolveCodeModeConfig(e,t,n,r,i){const a=normalizeCodeModeRawConfig(e?.tools?.codeMode);const o=e&&t?resolveAgentConfig(e,t):void 0;const s=normalizeCodeModeRawConfig(o?.tools?.codeMode);const c={...a,...s};const l=n?normalizeAgentModelRefForConfig(configuredModelKey(e,n.provider,n.modelId)):void 0;function select(e,t,n){if(n!==void 0)i?.source(e,t);return n}const defaults=e=>select(e,`profile`,r?.[e])??select(e,`base`,BASE_CODE_MODE_DEFAULTS[e]);const configured=(e,t)=>select(e,s?.[e]===void 0?`global`:`agent`,t);const limit=(e,t,n)=>{const r=configured(e,asPositiveInteger(c[e]))??defaults(e);const a=clampNumber(r,t,n);if(a!==r){const n=e===`searchDefaultLimit`?`max-search-limit`:`maximum`;i?.adjustment({field:e,requested:r,effective:a,reason:r<t?`minimum`:n})}return a};const u=limit(`maxSearchLimit`,1,50);return{enabled:select(`enabled`,`agent-model`,l?o?.models?.[l]?.codeMode:void 0)??select(`enabled`,`agent`,s?.enabled)??select(`enabled`,`global-model`,l?e?.agents?.defaults?.models?.[l]?.codeMode:void 0)??(a?select(`enabled`,`global`,a.enabled??false):defaults(`enabled`)),executor:configured(`executor`,c.executor)??defaults(`executor`),mode:configured(`mode`,c.mode===BASE_CODE_MODE_DEFAULTS.mode?c.mode:void 0)??defaults(`mode`),timeoutMs:limit(`timeoutMs`,100,6e4),memoryLimitBytes:limit(`memoryLimitBytes`,1048576,1073741824),maxOutputBytes:limit(`maxOutputBytes`,1024,10485760),maxSnapshotBytes:limit(`maxSnapshotBytes`,1024,268435456),maxPendingToolCalls:limit(`maxPendingToolCalls`,1,128),snapshotTtlSeconds:limit(`snapshotTtlSeconds`,1,86400),searchDefaultLimit:limit(`searchDefaultLimit`,1,u),maxSearchLimit:u}}function isCodeModeEngagedForModel(e,t){if(e.enabled!==`auto`)return e.enabled;return(t?.compat&&typeof t.compat===`object`?t.compat:void 0)?.codeMode===`preferred`}const EXEC_BUDGET_FIELDS=[`timeoutMs`,`maxOutputBytes`,`memoryLimitBytes`,`maxSnapshotBytes`];function hasCodeModeExecBudgetOverrides(e){if(!e)return false;return EXEC_BUDGET_FIELDS.some(t=>{const n=e[t];return n!==void 0&&n!==BASE_CODE_MODE_DEFAULTS[t]})}function projectCodeModeExecBudget(e){return[e.timeoutMs,e.maxOutputBytes,Math.min(e.memoryLimitBytes,e.maxSnapshotBytes)]}function toToolSearchConfig(e){return{enabled:true,mode:`tools`,searchDefaultLimit:e.searchDefaultLimit,maxSearchLimit:e.maxSearchLimit}}function readCode(e){const t=asNonArrayRecord(e);const n=readNonBlankString(t.code);const r=readNonBlankString(t.command);if(n!==void 0&&r!==void 0&&n!==r)throw new ToolInputError("Resend with `code` only and remove `command`. In Code Mode exec, `command` is an alias for `code`, not a shell input, so code and command must match when both are provided. For shell work, call an enabled async tool global from inside `code`. No tools ran.");const i=r??n;if(i===void 0)throw new ToolInputError(`code or command must be a non-empty string.`);if(t.language!==void 0||t.typecheck!==void 0)throw new ToolInputError(`Code Mode accepts JavaScript only. Remove language and typecheck; use API.read(...) for tool types.`);const a=t.awaitResults;if(a!==void 0&&typeof a!==`boolean`)throw new ToolInputError(`awaitResults must be a boolean.`);return{code:i,awaitResults:a===true}}function readRunId(e){const t=asNonArrayRecord(e);const n=t.runId??t.run_id;if(typeof n!==`string`||!n.trim())throw new ToolInputError(`runId must be a non-empty string.`);return n.trim()}function createCodeModeApiFilesForRun(e,t){const{apiFiles:n}=e;return[CODE_MODE_RESULTS_API_FILE,...t?n:n.filter(e=>e.path!==`agents.d.ts`)]}export{isCodeModeEngagedForModel as a,readRunId as c,hasCodeModeExecBudgetOverrides as i,resolveCodeModeConfig as l,MAX_HEADLESS_WALL_CLOCK_MS as n,projectCodeModeExecBudget as o,createCodeModeApiFilesForRun as r,readCode as s,DEFAULT_HEADLESS_WALL_CLOCK_MS as t,toToolSearchConfig as u};