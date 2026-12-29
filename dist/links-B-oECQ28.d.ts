declare function formatCliCommand(command: string, env?: Record<string, string | undefined>): string;
declare function detectBinary(name: string): Promise<boolean>;
declare function formatDocsLink(path: string | undefined | null, label?: string, opts?: {
  fallback?: string;
  force?: boolean;
}): string;
export { detectBinary as n, formatCliCommand as r, formatDocsLink as t };