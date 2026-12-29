declare function isCredentialFieldName(name: string): boolean;
type DiagnosticMediaField = {
  kind: "context";
} | {
  kind: "redacted";
  bytes?: number;
  source?: string | Uint8Array;
};
type DiagnosticProjectionPolicy = {
  maxNodes?: number;
  maxKeys?: number;
  unbounded?: boolean;
  redactCredentials?: boolean;
  omitField?: (key: string) => boolean;
  propertyScope?: "enumerable" | "error";
  projectBinary?: (binary: Uint8Array) => unknown;
  projectMedia?: (key: string, media: Extract<DiagnosticMediaField, {
    kind: "redacted";
  }>) => Record<string, unknown>;
};
declare function projectDiagnosticValue(value: unknown, policy?: DiagnosticProjectionPolicy, seen?: WeakSet<object>, mediaPayload?: boolean, state?: {
  changed: boolean;
  nodesRemaining: number;
}): unknown;
declare function projectPreparedDiagnosticValue(value: unknown, policy?: DiagnosticProjectionPolicy): unknown;
export { projectPreparedDiagnosticValue as i, isCredentialFieldName as n, projectDiagnosticValue as r, DiagnosticProjectionPolicy as t };