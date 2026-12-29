declare function toErrorObject(value: unknown, fallbackMessage: string): Error;
declare function coerceErrorMessage(value: unknown): string;
declare function extractErrorCode(err: unknown): string | undefined;
declare function readErrorName(err: unknown): string;
declare function collectErrorGraphCandidates(err: unknown, resolveNested?: (current: Record<string, unknown>) => Iterable<unknown>): unknown[];
export { toErrorObject as a, readErrorName as i, collectErrorGraphCandidates as n, extractErrorCode as r, coerceErrorMessage as t };