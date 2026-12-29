declare function avoidTrailingHighSurrogateBreak(text: string, start: number, end: number): number;
declare function truncateUtf16Safe(input: string, maxLen: number): string;
export { truncateUtf16Safe as n, avoidTrailingHighSurrogateBreak as t };