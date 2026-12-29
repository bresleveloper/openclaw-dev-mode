import { _t as Tool, vt as ToolCall } from "./types-DBx6YwEE.mjs";
import { TLocalizedValidationError } from "typebox/error";
declare function validateToolCall(tools: Tool[], toolCall: ToolCall): unknown;
declare function formatToolArgumentErrors(errors: Iterable<TLocalizedValidationError>, args: unknown, schema: unknown): string;
declare function validateToolArguments(tool: Tool, toolCall: ToolCall): unknown;
export { validateToolArguments as n, validateToolCall as r, formatToolArgumentErrors as t };