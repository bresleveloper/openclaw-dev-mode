type ClaudeModelRef = {
  id?: string;
  params?: Record<string, unknown>;
};
declare const CLAUDE_FABLE_5_THINKING_PROFILE: {
  readonly levels: readonly [{
    readonly id: "low";
  }, {
    readonly id: "medium";
  }, {
    readonly id: "high";
  }, {
    readonly id: "xhigh";
  }, {
    readonly id: "max";
  }];
  readonly defaultLevel: "medium";
  readonly preserveWhenCatalogReasoningFalse: true;
};
declare const CLAUDE_SONNET_5_THINKING_PROFILE: {
  readonly levels: readonly [{
    readonly id: "off";
  }, {
    readonly id: "minimal";
  }, {
    readonly id: "low";
  }, {
    readonly id: "medium";
  }, {
    readonly id: "high";
  }, {
    readonly id: "xhigh";
  }, {
    readonly id: "adaptive";
  }, {
    readonly id: "max";
  }];
  readonly defaultLevel: "high";
};
declare const CLAUDE_OPUS_5_THINKING_PROFILE: {
  readonly levels: readonly [{
    readonly id: "off";
  }, {
    readonly id: "minimal";
  }, {
    readonly id: "low";
  }, {
    readonly id: "medium";
  }, {
    readonly id: "high";
  }, {
    readonly id: "xhigh";
  }, {
    readonly id: "adaptive";
  }, {
    readonly id: "max";
  }];
  readonly defaultLevel: "high";
};
declare const CLAUDE_OPUS_55_THINKING_PROFILE: {
  readonly levels: readonly [{
    readonly id: "low";
  }, {
    readonly id: "medium";
  }, {
    readonly id: "high";
  }, {
    readonly id: "xhigh";
  }, {
    readonly id: "max";
  }];
  readonly defaultLevel: "medium";
  readonly preserveWhenCatalogReasoningFalse: true;
};
declare const CLAUDE_SONNET_55_THINKING_PROFILE: {
  readonly levels: readonly [{
    readonly id: "off";
  }, {
    readonly id: "low";
  }, {
    readonly id: "medium";
  }, {
    readonly id: "high";
  }, {
    readonly id: "xhigh";
  }, {
    readonly id: "max";
  }];
  readonly defaultLevel: "high";
};
declare const CLAUDE_HAIKU_55_THINKING_PROFILE: {
  readonly levels: readonly [{
    readonly id: "off";
  }, {
    readonly id: "low";
  }, {
    readonly id: "medium";
  }, {
    readonly id: "high";
  }, {
    readonly id: "xhigh";
  }, {
    readonly id: "max";
  }];
  readonly defaultLevel: "medium";
};
declare function resolveClaudeHaiku55ModelIdentity(ref: ClaudeModelRef): string | undefined;
declare function resolveClaudeModelIdentity(ref: ClaudeModelRef): string;
declare function resolveClaudeFable5ModelIdentity(ref: ClaudeModelRef): string | undefined;
declare function resolveClaudeMythos5ModelIdentity(ref: ClaudeModelRef): string | undefined;
declare function bindsClaudeThinkingPrefix(ref: ClaudeModelRef): boolean;
declare function usesClaude5RequestContract(ref: ClaudeModelRef): boolean;
declare function rejectsClaudeAssistantPrefill(ref: ClaudeModelRef): boolean;
declare function supportsClaudeInHistorySystemMessages(ref: ClaudeModelRef): boolean;
declare function requiresClaudeMandatoryAdaptiveThinking(ref: ClaudeModelRef): boolean;
declare function resolveClaudeOpusSonnet56ModelIdentity(ref: ClaudeModelRef): "claude-opus-5-6" | "claude-sonnet-5-6" | undefined;
declare function resolveClaudeSonnet5ModelIdentity(ref: ClaudeModelRef): string | undefined;
declare function resolveClaudeSonnet55ModelIdentity(ref: ClaudeModelRef): string | undefined;
declare function requiresClaudeBetweenToolsThinking(ref: ClaudeModelRef): boolean;
declare function resolveClaudeOpus5ModelIdentity(ref: ClaudeModelRef): string | undefined;
declare function resolveClaudeOpus55ModelIdentity(ref: ClaudeModelRef): string | undefined;
declare function isReleasedAdaptiveClaudeGeneration(ref: ClaudeModelRef): boolean;
declare function resolveClaudeMessagesThinkingProfile(ref: ClaudeModelRef): {
  readonly levels: readonly [{
    readonly id: "low";
  }, {
    readonly id: "medium";
  }, {
    readonly id: "high";
  }, {
    readonly id: "xhigh";
  }, {
    readonly id: "max";
  }];
  readonly defaultLevel: "medium";
  readonly preserveWhenCatalogReasoningFalse: true;
} | {
  readonly levels: readonly [{
    readonly id: "off";
  }, {
    readonly id: "low";
  }, {
    readonly id: "medium";
  }, {
    readonly id: "high";
  }, {
    readonly id: "xhigh";
  }, {
    readonly id: "max";
  }];
  readonly defaultLevel: "high";
} | {
  readonly levels: readonly [{
    readonly id: "off";
  }, {
    readonly id: "low";
  }, {
    readonly id: "medium";
  }, {
    readonly id: "high";
  }, {
    readonly id: "xhigh";
  }, {
    readonly id: "max";
  }];
  readonly defaultLevel: "medium";
} | undefined;
declare function supportsClaudeAdaptiveThinking(ref: ClaudeModelRef): boolean;
declare function supportsClaude1MContext(ref: ClaudeModelRef): boolean;
declare function supportsClaudeFastMode(ref: ClaudeModelRef): boolean;
declare function supportsClaudeNativeMaxEffort(ref: ClaudeModelRef): boolean;
declare function supportsClaudeNativeXhighEffort(ref: ClaudeModelRef): boolean;
declare function requiresClaudeDefaultSampling(ref: ClaudeModelRef): boolean;
declare function resolveClaudeNativeThinkingLevelMap(ref: ClaudeModelRef & {
  thinkingLevelMap?: Record<string, string | null | undefined>;
}): Record<string, string | null | undefined> | undefined;
type CloseReason = "return" | "throw" | "observer";
declare function observeAsyncIterator<T>(options: {
  iterator: () => AsyncIterator<T>;
  onStart?: () => void;
  onEvent: (event: T) => void;
  onDone?: () => void;
  onError?: (error: unknown) => void;
  onClose?: (iterator: AsyncIterator<T> | undefined, reason: CloseReason) => Promise<unknown> | void;
  onFinally?: () => void;
  onUnopenedReturn?: (value: unknown) => Promise<IteratorResult<T>>;
}): Required<AsyncIterableIterator<T>>;
export { supportsClaudeNativeXhighEffort as A, resolveClaudeSonnet55ModelIdentity as C, supportsClaudeFastMode as D, supportsClaudeAdaptiveThinking as E, supportsClaudeInHistorySystemMessages as O, resolveClaudeOpusSonnet56ModelIdentity as S, supportsClaude1MContext as T, resolveClaudeModelIdentity as _, CLAUDE_OPUS_5_THINKING_PROFILE as a, resolveClaudeOpus55ModelIdentity as b, bindsClaudeThinkingPrefix as c, requiresClaudeBetweenToolsThinking as d, requiresClaudeDefaultSampling as f, resolveClaudeMessagesThinkingProfile as g, resolveClaudeHaiku55ModelIdentity as h, CLAUDE_OPUS_55_THINKING_PROFILE as i, usesClaude5RequestContract as j, supportsClaudeNativeMaxEffort as k, isReleasedAdaptiveClaudeGeneration as l, resolveClaudeFable5ModelIdentity as m, CLAUDE_FABLE_5_THINKING_PROFILE as n, CLAUDE_SONNET_55_THINKING_PROFILE as o, requiresClaudeMandatoryAdaptiveThinking as p, CLAUDE_HAIKU_55_THINKING_PROFILE as r, CLAUDE_SONNET_5_THINKING_PROFILE as s, observeAsyncIterator as t, rejectsClaudeAssistantPrefill as u, resolveClaudeMythos5ModelIdentity as v, resolveClaudeSonnet5ModelIdentity as w, resolveClaudeOpus5ModelIdentity as x, resolveClaudeNativeThinkingLevelMap as y };