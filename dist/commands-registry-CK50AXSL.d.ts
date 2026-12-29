import "./types-DL8oiY2y.js";
import { n as SkillCommandSpec } from "./types-CKUTSQUw.js";
import { f as ModelCatalogContextWindowOption } from "./types.models-Ddzi36YQ.js";
import { E as ThinkingLevelMap } from "./types-D14YIUEK.js";
import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
declare const ALL_THINKING_LEVELS: readonly ["off", "minimal", "low", "medium", "high", "xhigh", "adaptive", "max", "ultra", "persistent"];
type ThinkLevel = (typeof ALL_THINKING_LEVELS)[number];
type ProviderThinkLevel = Exclude<ThinkLevel, "ultra" | "persistent">;
type VerboseLevel = "off" | "on" | "full";
type TraceLevel = "off" | "on" | "raw";
type ElevatedLevel = "off" | "on" | "ask" | "full";
type ReasoningLevel = "off" | "on" | "stream";
type ThinkingCatalogEntry = {
  provider: string;
  id: string;
  nativeRuntime?: string;
  api?: string;
  baseUrl?: string;
  contextWindow?: number;
  contextTokens?: number;
  parameterCount?: number;
  contextWindows?: ModelCatalogContextWindowOption[];
  contextWindowDefault?: string;
  contextWindowSource?: "synthetic";
  reasoning?: boolean;
  configuredReasoning?: boolean;
  thinkingPolicyProvider?: string;
  thinkingLevelMap?: ThinkingLevelMap;
  catalogReasoningEfforts?: boolean;
  input?: readonly ("text" | "image" | "audio" | "video" | "document")[];
  params?: Record<string, unknown>;
  compat?: {
    thinkingFormat?: string;
    supportsReasoningEffort?: boolean;
    supportedReasoningEfforts?: readonly string[] | null;
    reasoningEffortMap?: Record<string, string>;
    defaultThinkingLevel?: string;
    thinkingLevels?: readonly string[];
    adaptiveThinking?: boolean;
    thinkingRequired?: boolean;
    thinkingLevelLabels?: Record<string, string>;
  } | null;
};
type CommandArgValues = Record<string, string | number | boolean | bigint>;
type CommandArgs = {
  raw?: string;
  values?: CommandArgValues;
};
type CommandTier = "essential" | "standard" | "power";
type CommandCategory = "session" | "options" | "status" | "management" | "media" | "tools" | "docks";
type CommandArgChoiceContext = {
  cfg?: OpenClawConfig;
  fastAutoOnSeconds?: number;
  provider?: string;
  model?: string;
  agentRuntime?: string;
  catalog?: ThinkingCatalogEntry[];
  command: ChatCommandDefinition;
  arg: CommandArgDefinition;
};
type CommandArgChoice = string | {
  value: string;
  label: string;
};
type CommandArgDefinition = {
  name: string;
  description: string;
  type: "string" | "number" | "boolean";
  required?: boolean;
  choices?: CommandArgChoice[] | ((context: CommandArgChoiceContext) => CommandArgChoice[]);
  preferAutocomplete?: boolean;
  captureRemaining?: boolean;
};
type CommandArgMenuSpec = {
  arg: string;
  title?: string;
};
type CommandArgsParsing = "none" | "positional";
type ChatCommandDefinition = {
  key: string;
  nativeName?: string;
  nativeAliases?: string[];
  nativeProviders?: string[];
  description: string;
  descriptionLocalizations?: Record<string, string>;
  textAliases: string[];
  acceptsArgs?: boolean;
  args?: CommandArgDefinition[];
  argsParsing?: CommandArgsParsing;
  formatArgs?: (values: CommandArgValues) => string | undefined;
  argsMenu?: CommandArgMenuSpec | "auto";
  scope: "text" | "native" | "both";
  category?: CommandCategory;
  tier?: CommandTier;
  activeRunSafe?: true | ((args: string) => boolean);
  modelIndependent?: "always" | "no-args" | "directive" | ((args: string) => boolean);
};
type NativeCommandSpec = {
  name: string;
  description: string;
  descriptionLocalizations?: Record<string, string>;
  acceptsArgs: boolean;
  args?: CommandArgDefinition[];
  isAlias?: boolean;
};
type CommandNormalizeOptions = {
  botUsername?: string;
  preserveArguments?: boolean;
  targetedCommandMode?: "pre-identity";
};
type ShouldHandleTextCommandsParams = {
  cfg: OpenClawConfig;
  surface: string;
  commandSource?: "text" | "native";
};
declare function shouldHandleTextCommands(params: ShouldHandleTextCommandsParams): boolean;
declare function listChatCommands(params?: {
  skillCommands?: SkillCommandSpec[];
}): ChatCommandDefinition[];
declare function normalizeCommandBody(raw: string, options?: CommandNormalizeOptions): string;
declare function maybeResolveTextAlias(raw: string, _cfg?: OpenClawConfig): string | null;
type NativeCommandProviderLookupOptions = {
  includeBundledChannelFallback?: boolean;
};
declare function listNativeCommandSpecs(params?: {
  skillCommands?: SkillCommandSpec[];
  provider?: string;
} & NativeCommandProviderLookupOptions): NativeCommandSpec[];
declare function listNativeCommandSpecsForConfig(cfg: OpenClawConfig, params?: {
  skillCommands?: SkillCommandSpec[];
  provider?: string;
} & NativeCommandProviderLookupOptions): NativeCommandSpec[];
declare function mergeNativeCommandSpecs(params: {
  primary: readonly NativeCommandSpec[];
  secondary: readonly NativeCommandSpec[];
  reservedSecondaryNames?: ReadonlySet<string>;
  onCollision?: (normalizedName: string) => void;
}): NativeCommandSpec[];
declare function findCommandByNativeName(name: string, provider?: string, options?: NativeCommandProviderLookupOptions): ChatCommandDefinition | undefined;
declare function parseCommandArgs(command: ChatCommandDefinition, raw?: string): CommandArgs | undefined;
declare function serializeCommandArgs(command: ChatCommandDefinition, args?: CommandArgs): string | undefined;
declare function buildCommandTextFromArgs(command: ChatCommandDefinition, args?: CommandArgs): string;
type ResolvedCommandArgChoice = {
  value: string;
  label: string;
};
declare function resolveCommandArgChoices(params: CommandArgChoiceContext & {
  agentId?: string;
}): ResolvedCommandArgChoice[];
declare function canResolveCommandArgMenu<T extends {
  command: ChatCommandDefinition;
  args?: CommandArgs;
}>(params: T): params is T & {
  command: ChatCommandDefinition & Required<Pick<ChatCommandDefinition, "args" | "argsMenu">>;
};
type CommandArgMenuParams = Omit<CommandArgChoiceContext, "arg"> & {
  args?: CommandArgs;
  session?: {
    agentId: string;
    sessionKey: string;
  };
};
type ResolvedCommandArgMenu = {
  arg: CommandArgDefinition;
  choices: ResolvedCommandArgChoice[];
  title?: string;
};
/** @deprecated Use resolveCommandArgMenuAsync. Supported through 2026-12-31. Removal in the first January 2027 stable release. */
declare function resolveCommandArgMenu(params: CommandArgMenuParams): ResolvedCommandArgMenu | null;
declare function resolveCommandArgMenuAsync(params: CommandArgMenuParams): Promise<ResolvedCommandArgMenu | null>;
declare function formatCommandArgMenuTitle(params: {
  command: ChatCommandDefinition;
  menu: ResolvedCommandArgMenu;
}): string;
export { VerboseLevel as A, CommandArgs as C, ThinkLevel as D, ReasoningLevel as E, ThinkingCatalogEntry as O, CommandArgValues as S, ProviderThinkLevel as T, ChatCommandDefinition as _, listNativeCommandSpecs as a, CommandNormalizeOptions as b, parseCommandArgs as c, resolveCommandArgMenuAsync as d, serializeCommandArgs as f, shouldHandleTextCommands as g, listChatCommands as h, formatCommandArgMenuTitle as i, TraceLevel as k, resolveCommandArgChoices as l, normalizeCommandBody as m, canResolveCommandArgMenu as n, listNativeCommandSpecsForConfig as o, maybeResolveTextAlias as p, findCommandByNativeName as r, mergeNativeCommandSpecs as s, buildCommandTextFromArgs as t, resolveCommandArgMenu as u, CommandArgDefinition as v, ElevatedLevel as w, NativeCommandSpec as x, CommandArgsParsing as y };