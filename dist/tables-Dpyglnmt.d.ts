type MarkdownTableMode = "off" | "bullets" | "code" | "block";
declare function convertMarkdownTables(markdown: string, mode: MarkdownTableMode): string;
export { MarkdownTableMode as n, convertMarkdownTables as t };