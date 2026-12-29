declare const LOCAL_SERVICE_ERROR_CODE = "local_service_failed";
type ProviderErrorProjection = {
  stopReason: "aborted" | "error";
  errorMessage: string;
  errorCode?: string;
  errorType?: string;
  errorBody?: string;
  retryAfterMs?: number | null;
};
type ProviderErrorRedactor = (value: unknown) => unknown;
declare function configureProviderErrorRedactor(redactor: ProviderErrorRedactor | undefined): ProviderErrorRedactor | undefined;
declare function projectProviderError(error: unknown, signal?: AbortSignal): ProviderErrorProjection;
export { projectProviderError as a, configureProviderErrorRedactor as i, ProviderErrorProjection as n, ProviderErrorRedactor as r, LOCAL_SERVICE_ERROR_CODE as t };