import { n as createSubsystemLogger } from "../subsystem-wnS6DJyq.js";
import { t as isDiagnosticFlagEnabled } from "../diagnostic-flags-D1Q5uYis.js";
import { A as createDiagnosticTraceContextFromActiveScope, D as DiagnosticTraceContext, F as isValidDiagnosticTraceId, I as normalizeDiagnosticTraceContext, L as parseDiagnosticTraceparent, M as freezeDiagnosticTraceContext, N as isValidDiagnosticSpanId, O as createChildDiagnosticTraceContext, P as isValidDiagnosticTraceFlags, T as isInternalDiagnosticEventMetadata, _ as onInternalDiagnosticEvent, a as DiagnosticModelCallContent, d as emitDiagnosticEvent, f as emitTrustedDiagnosticEvent, g as onDiagnosticEvent, h as isDiagnosticsEnabled, j as formatDiagnosticTraceparent, k as createDiagnosticTraceContext, m as hasPendingInternalDiagnosticEvent, n as DiagnosticEventPayload, p as emitTrustedDiagnosticEventWithPrivateData, r as DiagnosticEventPrivateData, u as areDiagnosticsEnabledForProcess, v as resetDiagnosticEventsForTest, w as DiagnosticEventMetadata, y as waitForDiagnosticEventsDrained } from "../diagnostic-events-BdI2TEta.js";
type DiagnosticModelContentCapturePolicy = {
  inputMessages: boolean;
  outputMessages: boolean;
  toolInputs: boolean;
  toolOutputs: boolean;
  systemPrompt: boolean;
  toolDefinitions: boolean;
  anyModelContent: boolean;
};
export declare function resolveDiagnosticModelContentCapturePolicy(config: unknown): DiagnosticModelContentCapturePolicy;
export declare function normalizeDiagnosticValue(value: string | undefined, fallback?: string): string;
export declare function normalizeDiagnosticLane(value: string | undefined, fallback?: string): string;
export { type DiagnosticEventMetadata, type DiagnosticEventPayload, type DiagnosticEventPrivateData, type DiagnosticModelCallContent, type DiagnosticModelContentCapturePolicy, type DiagnosticTraceContext, areDiagnosticsEnabledForProcess, createChildDiagnosticTraceContext, createDiagnosticTraceContext, createDiagnosticTraceContextFromActiveScope, createSubsystemLogger, emitDiagnosticEvent, emitTrustedDiagnosticEvent, emitTrustedDiagnosticEventWithPrivateData, formatDiagnosticTraceparent, freezeDiagnosticTraceContext, hasPendingInternalDiagnosticEvent, isDiagnosticFlagEnabled, isDiagnosticsEnabled, isInternalDiagnosticEventMetadata, isValidDiagnosticSpanId, isValidDiagnosticTraceFlags, isValidDiagnosticTraceId, normalizeDiagnosticTraceContext, onDiagnosticEvent, onInternalDiagnosticEvent, parseDiagnosticTraceparent, resetDiagnosticEventsForTest, waitForDiagnosticEventsDrained };