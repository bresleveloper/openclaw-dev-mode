import { At as CodeModeNamespaceDescriptor, Ct as CodeModeVmResult, Dt as CodeModeWorkerThreadResult, Et as CodeModeWorkerPayload, Ft as captureCodeModeValue, It as CodeModeApiVirtualFile, Mt as EMPTY_CODE_MODE_OUTPUT, Nt as boundCodeModeError, Ot as PendingBridgeRequest, Pt as captureCodeModeOutput, St as CodeModeConfig, Tt as CodeModeWorkerContinuation, _t as CodeModeExecutorRunOptions, bt as CodeModeWorkerResult, dt as CodeModeHeadlessTimeoutError, ft as CodeModeExecutor, gt as CodeModeExecutorResumeInput, ht as CodeModeExecutorInlineHost, jt as CodeModeOutputSource, kt as SettledBridgeRequest, mt as CodeModeExecutorId, pt as CodeModeExecutorContinuation, ut as CodeModeHeadlessAbortError, vt as CodeModeExecutorStartInput, wt as CodeModeWorkerBoundary, xt as CODE_MODE_WORKER_WATCHDOG_GRACE_MS, yt as CodeModeFailureCode } from "../config-contracts-BcsHtjyP.js";
import { _ as ToolInputError } from "../channel-actions-D4N-Mps_.js";
/** Console is guest-only diagnostic text, not a host logging capability. */
export declare const CODE_MODE_CONTROLLER_SOURCE: string;
export declare const USER_SOURCE_FILE = "openclaw-code-mode:user.js";
export declare const SOURCE_LOCATION_KEY = "__openclawSourceLocation";
type SourceLocation = {
  file: typeof USER_SOURCE_FILE;
  lineOffset: number;
  lineCount: number;
  columnOffset: number;
  endColumn: number;
};
export declare function normalizeSourceStack(stack: string | undefined, location?: SourceLocation): string | undefined;
export declare function buildUserSource(code: string, prelude?: string, columnUnits?: "utf8" | "utf16"): {
  source: string;
  location: SourceLocation;
};
export declare function prepareSource(code: string): string;
export { CODE_MODE_WORKER_WATCHDOG_GRACE_MS, type CodeModeApiVirtualFile, type CodeModeConfig, type CodeModeExecutor, type CodeModeExecutorContinuation, type CodeModeExecutorId, type CodeModeExecutorInlineHost, type CodeModeExecutorResumeInput, type CodeModeExecutorRunOptions, type CodeModeExecutorStartInput, type CodeModeFailureCode, CodeModeHeadlessAbortError, CodeModeHeadlessTimeoutError, type CodeModeNamespaceDescriptor, type CodeModeOutputSource, type CodeModeVmResult, type CodeModeWorkerBoundary, type CodeModeWorkerContinuation, type CodeModeWorkerPayload, type CodeModeWorkerResult, type CodeModeWorkerThreadResult, EMPTY_CODE_MODE_OUTPUT, type PendingBridgeRequest, type SettledBridgeRequest, type SourceLocation, ToolInputError, boundCodeModeError, captureCodeModeOutput, captureCodeModeValue };