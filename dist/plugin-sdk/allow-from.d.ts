import { Cw as resolveCompiledAllowlistMatch, Lj as ChannelResolveResult, Sw as resolveAllowlistMatchSimple, _w as CompiledAllowlist, bw as resolveAllowlistCandidates, gw as AllowlistMatchSource, hw as AllowlistMatch, vw as compileAllowlist, xC as isAllowedParsedChatSender, xw as resolveAllowlistMatchByCandidates, yw as formatAllowlistMatchMeta } from "../config-contracts-BcohV1Cu.js";
import { n as RuntimeEnv } from "../runtime-Dz_8Ig7-.js";
import { a as resolveGroupAllowFromSources, n as isSenderIdAllowed, r as mergeDmAllowFromSources, t as firstDefined } from "../allow-from-D9UdDeVI.js";
type AllowlistUserResolutionLike = {
  input: string;
  resolved: boolean;
  id?: string;
};
export declare function mergeAllowlist(params: {
  existing?: Array<string | number>;
  additions: string[];
}): string[];
export declare function buildAllowlistResolutionSummary<T extends AllowlistUserResolutionLike>(resolvedUsers: T[], opts?: {
  formatResolved?: (entry: T) => string | null;
  formatUnresolved?: (entry: T) => string;
}): {
  resolvedMap: Map<string, T>;
  mapping: string[];
  unresolved: string[];
  additions: string[];
};
export declare function canonicalizeAllowlistWithResolvedIds<T extends AllowlistUserResolutionLike>(params: {
  existing?: Array<string | number>;
  resolvedMap: Map<string, T>;
  entryKey?: (entry: string) => string;
}): string[];
export declare function patchAllowlistUsersInConfigEntries<T extends AllowlistUserResolutionLike, TEntries extends Record<string, unknown>>(params: {
  entries: TEntries;
  resolvedMap: Map<string, T>;
  strategy?: "merge" | "canonicalize";
  entryKey?: (entry: string) => string;
}): TEntries;
export declare function addAllowlistUserEntriesFromConfigEntry(target: Set<string>, entry: unknown): void;
export declare function summarizeMapping(label: string, mapping: string[], unresolved: string[], runtime: RuntimeEnv): void;
export declare function formatAllowFromLowercase(params: {
  allowFrom: Array<string | number>;
  stripPrefixRe?: RegExp;
}): string[];
export declare function formatNormalizedAllowFromEntries(params: {
  allowFrom: Array<string | number>;
  normalizeEntry: (entry: string) => string | undefined | null;
}): string[];
type ParsedAllowFromEntry = {
  value: string;
} | {
  error: string;
};
export declare function parseAllowFromEntries(raw: string, parseEntry: (entry: string) => ParsedAllowFromEntry): {
  entries: string[];
  error?: string;
};
export declare function resolveBasicAllowFromEntries(params: {
  token?: string | null;
  entries: string[];
  resolveEntries: (params: {
    token: string;
    entries: string[];
  }) => Promise<Array<{
    input: string;
    resolved: boolean;
    id?: string | null;
  }>>;
}): Promise<Array<{
  input: string;
  resolved: boolean;
  id: string | null;
}>>;
export declare function isNormalizedSenderAllowed(params: {
  senderId: string | number;
  allowFrom: Array<string | number>;
  stripPrefixRe?: RegExp;
}): boolean;
export type BasicAllowlistResolutionEntry = ChannelResolveResult;
export declare function mapAllowlistResolutionInputs<T>(params: {
  inputs: string[];
  mapInput: (input: string) => Promise<T> | T;
}): Promise<T[]>;
export { type AllowlistMatch, type AllowlistMatchSource, type AllowlistUserResolutionLike, type CompiledAllowlist, compileAllowlist, firstDefined, formatAllowlistMatchMeta, isAllowedParsedChatSender, isSenderIdAllowed, mergeDmAllowFromSources, resolveAllowlistCandidates, resolveAllowlistMatchByCandidates, resolveAllowlistMatchSimple, resolveCompiledAllowlistMatch, resolveGroupAllowFromSources };