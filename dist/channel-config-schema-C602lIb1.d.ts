import "./zod-schema.implicit-mentions-BaCldYtW.js";
import "./zod-schema.core-CMG-17UA.js";
import "./zod-schema.channel-messaging-common-DO2F4x_O.js";
import "./zod-schema.agent-runtime-DhvWCujK.js";
declare function isValidInboundPathRootPattern(value: string): boolean;
declare function normalizeInboundPathRoots(roots?: readonly string[]): string[];
declare function mergeInboundPathRoots(...rootsLists: Array<readonly string[] | undefined>): string[];
declare function isInboundPathAllowed(params: {
  filePath: string;
  roots: readonly string[];
  fallbackRoots?: readonly string[];
}): boolean;
declare function isSafeScpRemoteHost(value: string | null | undefined): boolean;
export { normalizeInboundPathRoots as a, mergeInboundPathRoots as i, isInboundPathAllowed as n, isValidInboundPathRootPattern as r, isSafeScpRemoteHost as t };