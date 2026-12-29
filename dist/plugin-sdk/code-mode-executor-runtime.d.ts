import { $t as CodeModeExecutorContinuation, Qt as CodeModeExecutor, Sn as CodeModeApiVirtualFile, Xt as CodeModeHeadlessAbortError, Zt as CodeModeHeadlessTimeoutError, _n as CodeModeOutputSource, an as CodeModeFailureCode, bn as captureCodeModeOutput, cn as CodeModeConfig, dn as CodeModeWorkerContinuation, en as CodeModeExecutorId, fn as CodeModeWorkerPayload, gn as CodeModeNamespaceDescriptor, hn as SettledBridgeRequest, in as CodeModeExecutorStartInput, ln as CodeModeVmResult, mn as PendingBridgeRequest, nn as CodeModeExecutorResumeInput, on as CodeModeWorkerResult, pn as CodeModeWorkerThreadResult, rn as CodeModeExecutorRunOptions, sn as CODE_MODE_WORKER_WATCHDOG_GRACE_MS, tn as CodeModeExecutorInlineHost, un as CodeModeWorkerBoundary, vn as EMPTY_CODE_MODE_OUTPUT, xn as captureCodeModeValue, yn as boundCodeModeError } from "../config-contracts-BcohV1Cu.js";
import { E as ToolInputError } from "../channel-actions-CjOWK64R.js";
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