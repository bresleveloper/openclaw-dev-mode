declare function asBoolean(value: unknown): boolean | undefined;
declare function parseBooleanValue(value: unknown, options?: {
  truthy?: string[];
  falsy?: string[];
}): boolean | undefined;
declare function summarizeStringEntries(params: {
  entries?: ReadonlyArray<string> | null;
  limit?: number;
  emptyText?: string;
}): string;
export { asBoolean as n, parseBooleanValue as r, summarizeStringEntries as t };