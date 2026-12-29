export declare const WIDGET_CDN_ORIGINS: readonly string[];
export declare class WidgetHtmlInputError extends Error {
  constructor(message: string);
}
export declare function isCompleteHtmlDocument(html: string): boolean;
export declare function assertWidgetHtmlSize(html: string, maxSize: number, options?: {
  inputName?: string;
  unit?: "bytes" | "characters";
}): void;