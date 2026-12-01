import { At as AssistantMessageDiagnostic, Ft as extractDiagnosticError, It as formatThrownValue, Lt as isProviderRefusalAssistantError, Mt as ProviderRefusalReview, Nt as appendAssistantMessageDiagnostic, Pt as createAssistantMessageDiagnostic, Rt as readProviderRefusalReview, a as AssistantMessage, jt as DiagnosticErrorInfo, zt as recordSuppressedReasoning } from "./types-kXBsLTOL.mjs";
import "./types-Bmi3fP_U.mjs";
import { r as isResponsesOutputLimitToolCallError } from "./openai-responses-terminal-usage-h0-LEj1Y.mjs";
import { n as ProviderErrorRedactor, r as configureProviderErrorRedactor } from "./provider-error-DZMru0Jv.mjs";
import { r as projectDiagnosticValue, t as DiagnosticProjectionPolicy } from "./credential-redaction-BNv5SWQz.mjs";
import { i as emitModelTransportError, n as formatModelTransportDebugUrl, r as emitModelTransportDebug, t as formatModelTransportDebugBaseUrl } from "./model-transport-url-Dad-sfx2.mjs";
/** Resume only a response that could not have completed tools or exposed visible output. */
export declare function resolveResponsesOutputIdentityRetry(message: Pick<AssistantMessage, "errorCode"> & Partial<Pick<AssistantMessage, "stopReason" | "errorBody" | "content">>): "retry" | "stop" | undefined;
export declare const WEBSOCKET_NON_RETRYABLE_CLOSE_ERROR_CODE = "ERR_WEBSOCKET_NON_RETRYABLE_CLOSE";
export declare function hasRetryableConnectionErrorCode(message: string): boolean;
/** Returns true when any nested error proves a transient network failure. */
export declare function isTransientNetworkError(err: unknown): boolean;
export { AssistantMessageDiagnostic, DiagnosticErrorInfo, type DiagnosticProjectionPolicy, type ProviderErrorRedactor, ProviderRefusalReview, appendAssistantMessageDiagnostic, configureProviderErrorRedactor, createAssistantMessageDiagnostic, emitModelTransportDebug, emitModelTransportError, extractDiagnosticError, formatModelTransportDebugBaseUrl, formatModelTransportDebugUrl, formatThrownValue, isProviderRefusalAssistantError, isResponsesOutputLimitToolCallError, projectDiagnosticValue, readProviderRefusalReview, recordSuppressedReasoning };