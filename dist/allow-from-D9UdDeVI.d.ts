declare function parseAccessGroupAllowFromEntry(entry: string): string | null;
declare function mergeDmAllowFromSources(params: {
  allowFrom?: Array<string | number>;
  storeAllowFrom?: Array<string | number>;
  dmPolicy?: string;
}): string[];
declare function resolveGroupAllowFromSources(params: {
  allowFrom?: Array<string | number>;
  groupAllowFrom?: Array<string | number>;
  fallbackToAllowFrom?: boolean;
}): string[];
declare function firstDefined<T>(...values: Array<T | undefined>): T | undefined;
declare function isSenderIdAllowed(allow: {
  entries: string[];
  hasWildcard: boolean;
  hasEntries: boolean;
}, senderId: string | undefined, allowWhenEmpty: boolean): boolean;
export { resolveGroupAllowFromSources as a, parseAccessGroupAllowFromEntry as i, isSenderIdAllowed as n, mergeDmAllowFromSources as r, firstDefined as t };