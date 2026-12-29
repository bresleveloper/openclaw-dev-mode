import "./fs-safe-CiATS1Os.js";
import "./config-contracts-BcohV1Cu.js";
import "./manifest-registry-D7N4-sy3.js";
import { u as ContextVisibilityMode } from "./types.base-DWJfwH7G.js";
import "./web-media-Cje1wGde.js";
import { Root } from "@openclaw/fs-safe/root";
import { assertNoSymlinkParents, assertNoSymlinkParentsSync, pathScope, resolveExistingPathsWithinRoot, resolveStrictExistingPathsWithinRoot, sanitizeUntrustedFileName } from "@openclaw/fs-safe/advanced";
import "@openclaw/fs-safe/durability";
import { FileStore, FileStoreSync } from "@openclaw/fs-safe/store";
import { isPathInside } from "@openclaw/fs-safe/path";
import { ReplaceFileAtomicFileSystem, ReplaceFileAtomicOptions, movePathWithCopyFallback, replaceFileAtomic } from "@openclaw/fs-safe/atomic";
import "@openclaw/fs-safe/permissions";
import "@openclaw/fs-safe/watch";
type ExternalContentSource = "email" | "webhook" | "api" | "browser" | "channel_metadata" | "device_notification" | "web_search" | "web_fetch" | "unknown";
declare function truncateSanitizedExternalContent(value: string, maxChars: number): {
  text: string;
  truncated: boolean;
  retainedRawChars: number;
};
type WrapExternalContentOptions = {
  source: ExternalContentSource;
  sender?: string;
  subject?: string;
  taskName?: string;
  includeWarning?: boolean;
};
declare function wrapExternalContent(content: string, options: WrapExternalContentOptions): string;
declare function wrapWebContent(content: string, source?: "web_search" | "web_fetch"): string;
declare function fileExists(filePath: string): boolean;
declare function buildChannelMetadata(params: {
  source: string;
  label: string;
  entries: Array<string | null | undefined>;
  maxChars?: number;
}): string | undefined;
/** @deprecated Use buildChannelMetadata. Removal: after 2026-09-08 (see sdk-untrusted-context-identifier-aliases). */
declare const buildUntrustedChannelMetadata: typeof buildChannelMetadata;
type ContextVisibilityKind = "history" | "thread" | "quote" | "forwarded";
type ContextVisibilityDecisionReason = "mode_all" | "sender_allowed" | "quote_override" | "blocked";
type ContextVisibilityDecision = {
  include: boolean;
  reason: ContextVisibilityDecisionReason;
};
declare function evaluateSupplementalContextVisibility(params: {
  mode: ContextVisibilityMode;
  kind: ContextVisibilityKind;
  senderAllowed: boolean;
}): ContextVisibilityDecision;
declare function shouldIncludeSupplementalContext(params: {
  mode: ContextVisibilityMode;
  kind: ContextVisibilityKind;
  senderAllowed: boolean;
}): boolean;
declare function filterSupplementalContextItems<T>(params: {
  items: readonly T[];
  mode: ContextVisibilityMode;
  kind: ContextVisibilityKind;
  isSenderAllowed: (item: T) => boolean;
}): {
  items: T[];
  omitted: number;
};
type SafeRegexRejectReason = "empty" | "unsafe-nested-repetition" | "invalid-regex";
type SafeRegexCompileResult = {
  regex: RegExp;
  source: string;
  flags: string;
  reason: null;
} | {
  regex: null;
  source: string;
  flags: string;
  reason: SafeRegexRejectReason;
};
declare function compileSafeRegexDetailed(source: string, flags?: string): SafeRegexCompileResult;
declare function normalizeHostname(hostname: string): string;
declare function privateFileStoreSync(rootDir: string): FileStoreSync;
declare function safeEqualSecret(provided: string | undefined | null, expected: string | undefined | null): boolean;
declare const replaceFileAtomic$1: (options: ReplaceFileAtomicOptions & {
  fileSystem?: {
    promises: ReplaceFileAtomicFileSystem["promises"] & {
      /** @deprecated Omit this member; permissions use the retained FileHandle. */
      chmod?: typeof import("node:fs/promises").chmod;
    };
  };
}) => ReturnType<typeof replaceFileAtomic>;
export { wrapExternalContent as C, truncateSanitizedExternalContent as S, buildUntrustedChannelMetadata as _, resolveStrictExistingPathsWithinRoot as a, fileExists as b, privateFileStoreSync as c, compileSafeRegexDetailed as d, ContextVisibilityDecision as f, buildChannelMetadata as g, shouldIncludeSupplementalContext as h, resolveExistingPathsWithinRoot as i, normalizeHostname as l, filterSupplementalContextItems as m, pathScope as n, sanitizeUntrustedFileName as o, evaluateSupplementalContextVisibility as p, replaceFileAtomic$1 as r, safeEqualSecret as s, movePathWithCopyFallback as t, SafeRegexRejectReason as u, assertNoSymlinkParents as v, wrapWebContent as w, isPathInside as x, assertNoSymlinkParentsSync as y };