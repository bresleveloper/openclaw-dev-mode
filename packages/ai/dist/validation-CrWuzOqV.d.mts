import { mt as ToolCall, pt as Tool } from "./types-kXBsLTOL.mjs";
import { TLocalizedValidationError } from "typebox/error";
/** Finds the target tool and validates/coerces a model-emitted tool call. */
declare function validateToolCall(tools: Tool[], toolCall: ToolCall): unknown;
/** Lists each tool argument validation error as "  - path: message", one per line. */
declare function formatToolArgumentErrors(errors: Iterable<TLocalizedValidationError>, args: unknown): string;
/** Validates tool arguments against TypeBox or plain JSON-schema parameters. */
declare function validateToolArguments(tool: Tool, toolCall: ToolCall): unknown;
export { validateToolArguments as n, validateToolCall as r, formatToolArgumentErrors as t };