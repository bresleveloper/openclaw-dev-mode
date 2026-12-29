import "./config-contracts-BcohV1Cu.js";
declare function toStringifiedError(value: unknown): Error;
declare function attachErrorDiagnostic<T extends object>(error: T, diagnostic: string): T;
declare function formatErrorMessageForDisplay(error: unknown, message?: string): string;
declare function materializeErrorStack(failure: unknown): void;
declare function isApprovalNotFoundError(err: unknown): boolean;
declare const SUBAGENT_RUNTIME_REQUEST_SCOPE_ERROR_CODE = "OPENCLAW_SUBAGENT_RUNTIME_REQUEST_SCOPE";
declare const SUBAGENT_RUNTIME_REQUEST_SCOPE_ERROR_MESSAGE = "Plugin runtime subagent methods are only available during a gateway request.";
declare class RequestScopedSubagentRuntimeError extends Error {
  code: string;
  constructor(message?: string);
}
export { materializeErrorStack as a, toStringifiedError as c, isApprovalNotFoundError as i, SUBAGENT_RUNTIME_REQUEST_SCOPE_ERROR_CODE as n, attachErrorDiagnostic as o, SUBAGENT_RUNTIME_REQUEST_SCOPE_ERROR_MESSAGE as r, formatErrorMessageForDisplay as s, RequestScopedSubagentRuntimeError as t };