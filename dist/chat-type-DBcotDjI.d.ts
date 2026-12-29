type ChatType = "direct" | "group" | "channel";
declare function normalizeChatType(raw?: string): ChatType | undefined;
export { normalizeChatType as n, ChatType as t };