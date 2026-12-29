import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
import { M as CommandExplanationSummary, _ as ApprovalScope, a as SystemAgentApprovalApplicationStatus, b as ExecApprovalRequest, d as PluginApprovalRequest, n as ApprovalResolved, o as SystemAgentApprovalRequest, r as ChannelApprovalKind, t as ApprovalRequestInput, y as ExecApprovalDecision } from "./approval-types-9dAAZKho.js";
type MessagePresentationChartSegment = {
  label: string;
  value: number;
};
type MessagePresentationChartSeries = {
  name: string;
  values: number[];
};
type MessagePresentationChartBlock = {
  type: "chart";
  chartType: "pie";
  title: string;
  segments: MessagePresentationChartSegment[];
} | {
  type: "chart";
  chartType: "bar" | "area" | "line";
  title: string;
  categories: string[];
  series: MessagePresentationChartSeries[];
  xLabel?: string;
  yLabel?: string;
};
type MessagePresentationTableCell = string | number;
type MessagePresentationTableBlock = {
  type: "table";
  caption: string;
  headers: string[];
  rows: MessagePresentationTableCell[][];
  rowHeaderColumnIndex?: number;
};
declare function renderMessagePresentationChartFallbackText(block: MessagePresentationChartBlock): string;
declare function renderMessagePresentationTableFallbackText(block: MessagePresentationTableBlock): string;
type InteractiveButtonStyle = "primary" | "secondary" | "success" | "danger";
type MessagePresentationTone = "info" | "success" | "warning" | "danger" | "neutral";
type MessagePresentationButtonStyle = InteractiveButtonStyle;
type QuestionPresentationAction = {
  type: "question";
  questionId: string;
  optionValue: string;
} | {
  type: "question";
  questionId: string;
  intent: "custom-input";
};
type ModelPickerAction = ({
  intent: "show-providers";
  cursor?: string;
} | {
  intent: "show-models";
  providerToken: string;
  cursor?: string;
} | {
  intent: "show-recents";
  cursor?: string;
} | {
  intent: "choose-model";
  providerToken: string;
  modelToken: string;
} | {
  intent: "choose-runtime";
  providerToken: string;
  modelToken: string;
  runtimeToken: string;
} | {
  intent: "reset";
} | {
  intent: "cancel";
}) & {
  type: "model-picker";
  version: 1;
  snapshotToken: string;
  readonly command?: never;
  readonly value?: never;
};
type MessagePresentationAction = {
  type: "command";
  command: string;
} | {
  type: "callback";
  value: string;
} | ModelPickerAction | {
  type: "approval";
  approvalId: string;
  approvalKind: ChannelApprovalKind;
  decision: "allow-once" | "allow-always" | "deny";
} | QuestionPresentationAction | {
  type: "url";
  url: string;
} | {
  type: "web-app";
  url: string;
  widgetId?: string;
} | {
  type: "web-app";
  url?: string;
  widgetId: string;
};
type LegacyMessagePresentationAction = Exclude<MessagePresentationAction, ModelPickerAction>;
type MessagePresentationButton = {
  label: string;
  action?: MessagePresentationAction;
  /**
   * Legacy opaque callback value sent when the button is pressed.
   * Prefer action for new presentation controls.
   * @deprecated Use action.
   */
  value?: string;
  /** @deprecated Use an action with type "url". */
  url?: string;
  /** @deprecated Use an action with type "web-app". */
  webApp?: {
    url: string;
  };
  /**
   * @deprecated Use an action with type "web-app". Accepted for legacy JSON payloads only.
   */
  web_app?: {
    url: string;
  };
  priority?: number;
  disabled?: boolean;
  reusable?: boolean;
  style?: InteractiveButtonStyle;
};
type MessagePresentationOption = {
  label: string;
  action?: Extract<MessagePresentationAction, {
    type: "command" | "callback" | "model-picker";
  }>;
  /** @deprecated Use action. */
  value?: string;
};
declare function resolveMessagePresentationActionValue(action: MessagePresentationAction | undefined): string | undefined;
declare function resolveMessagePresentationControlValue(control: {
  action?: MessagePresentationAction;
  value?: string;
}): string | undefined;
declare function resolveMessagePresentationButtonAction(button: Pick<MessagePresentationButton, "action" | "url" | "value" | "webApp" | "web_app">, options: {
  modelPicker: true;
}): MessagePresentationAction | undefined;
declare function resolveMessagePresentationButtonAction(button: Pick<MessagePresentationButton, "action" | "url" | "value" | "webApp" | "web_app">): LegacyMessagePresentationAction | undefined;
declare function resolveMessagePresentationOptionAction(option: Pick<MessagePresentationOption, "action" | "value">, options: {
  modelPicker: true;
}): Extract<MessagePresentationAction, {
  type: "command" | "callback" | "model-picker";
}> | undefined;
declare function resolveMessagePresentationOptionAction(option: Pick<MessagePresentationOption, "action" | "value">): Extract<LegacyMessagePresentationAction, {
  type: "command" | "callback";
}> | undefined;
type LegacyInteractiveReplyButton = MessagePresentationButton;
/** @deprecated Use MessagePresentationButton. */
type InteractiveReplyButton = LegacyInteractiveReplyButton;
type LegacyInteractiveReplyOption = MessagePresentationOption;
/** @deprecated Use MessagePresentationOption. */
type InteractiveReplyOption = LegacyInteractiveReplyOption;
type LegacyInteractiveReplyTextBlock = {
  type: "text";
  text: string;
};
type LegacyInteractiveReplySelectBlock = {
  type: "select";
  placeholder?: string;
  options: LegacyInteractiveReplyOption[];
};
type LegacyInteractiveReplyBlock = LegacyInteractiveReplyTextBlock | MessagePresentationButtonsBlock | LegacyInteractiveReplySelectBlock;
/** @deprecated Use MessagePresentationBlock. */
type InteractiveReplyBlock = LegacyInteractiveReplyBlock;
type LegacyInteractiveReply = {
  blocks: LegacyInteractiveReplyBlock[];
};
declare function reduceLegacyInteractiveReply<TState>(interactive: LegacyInteractiveReply | undefined, initialState: TState, reduce: (state: TState, block: LegacyInteractiveReplyBlock, index: number) => TState): TState;
/** @deprecated Use MessagePresentation. */
type InteractiveReply = LegacyInteractiveReply;
type MessagePresentationTextBlock = {
  type: "text";
  text: string;
};
type MessagePresentationContextBlock = {
  type: "context";
  text: string;
};
type MessagePresentationDividerBlock = {
  type: "divider";
};
type MessagePresentationButtonsBlock = {
  type: "buttons";
  buttons: MessagePresentationButton[];
};
type MessagePresentationSelectBlock = {
  type: "select";
  placeholder?: string;
  options: MessagePresentationOption[];
};
type MessagePresentationInteractiveBlock = MessagePresentationButtonsBlock | MessagePresentationSelectBlock;
type MessagePresentationBlock = MessagePresentationTextBlock | MessagePresentationContextBlock | MessagePresentationDividerBlock | MessagePresentationButtonsBlock | MessagePresentationSelectBlock | MessagePresentationChartBlock | MessagePresentationTableBlock;
type MessagePresentation = {
  title?: string;
  titleUrl?: string;
  tone?: MessagePresentationTone;
  blocks: MessagePresentationBlock[];
};
type ReplyPayloadDeliveryPin = {
  enabled: boolean;
  notify?: boolean;
  required?: boolean;
};
type ReplyPayloadDelivery = {
  pin?: boolean | ReplyPayloadDeliveryPin;
};
declare function normalizeLegacyInteractiveReply(raw: unknown): LegacyInteractiveReply | undefined;
/** @deprecated Use normalizeMessagePresentation. */
declare const normalizeInteractiveReply: typeof normalizeLegacyInteractiveReply;
declare function normalizeMessagePresentation(raw: unknown): MessagePresentation | undefined;
/**
 * @deprecated Use hasMessagePresentationBlocks.
 */
declare const hasInteractiveReplyBlocks: typeof hasLegacyInteractiveReplyBlocks;
declare function hasLegacyInteractiveReplyBlocks(value: unknown): value is LegacyInteractiveReply;
declare function hasMessagePresentationBlocks(value: unknown): value is MessagePresentation;
/**
 * @deprecated Avoid producing InteractiveReply payloads; send MessagePresentation directly.
 */
declare function presentationToInteractiveReply(presentation: MessagePresentation): InteractiveReply | undefined;
declare function isMessagePresentationInteractiveBlock(block: MessagePresentationBlock): block is MessagePresentationInteractiveBlock;
/**
 * @deprecated Avoid producing InteractiveReply payloads; send MessagePresentation directly.
 */
declare function presentationToInteractiveControlsReply(presentation: MessagePresentation): InteractiveReply | undefined;
declare function legacyInteractiveReplyToPresentation(interactive: LegacyInteractiveReply): MessagePresentation | undefined;
/**
 * @deprecated Legacy bridge for old InteractiveReply payloads. New producers should send MessagePresentation.
 */
declare const interactiveReplyToPresentation: typeof legacyInteractiveReplyToPresentation;
declare function renderMessagePresentationFallbackText(params: {
  presentation?: MessagePresentation;
  emptyFallback?: string | null;
  text?: string | null;
}): string;
declare function hasReplyChannelData(value: unknown): value is Record<string, unknown>;
declare function hasReplyContent(params: {
  text?: string | null;
  mediaUrl?: string | null;
  mediaUrls?: ReadonlyArray<string | null | undefined>;
  interactive?: unknown;
  presentation?: unknown;
  hasChannelData?: boolean;
  extraContent?: boolean;
}): boolean;
declare function resolveLegacyInteractiveTextFallback(params: {
  text?: string;
  interactive?: LegacyInteractiveReply;
}): string | undefined;
/** @deprecated Use renderMessagePresentationFallbackText with MessagePresentation. */
declare const resolveInteractiveTextFallback: typeof resolveLegacyInteractiveTextFallback;
type ChannelApprovalNativeSurface = "origin" | "approver-dm";
type ChannelApprovalNativeTarget = {
  to: string;
  threadId?: string | number | null;
};
type ChannelApprovalNativeContext = {
  cfg: OpenClawConfig;
  accountId?: string | null;
  approvalKind: ChannelApprovalKind;
  request: ExecApprovalRequest | PluginApprovalRequest | SystemAgentApprovalRequest;
};
type ChannelApprovalNativeAdapter = {
  describeDeliveryCapabilities: (params: ChannelApprovalNativeContext) => {
    enabled: boolean;
    preferredSurface: ChannelApprovalNativeSurface | "both";
    supportsOriginSurface: boolean;
    supportsApproverDmSurface: boolean;
    notifyOriginWhenDmOnly?: boolean;
  };
  resolveOriginTarget?: (params: ChannelApprovalNativeContext) => ChannelApprovalNativeTarget | null | Promise<ChannelApprovalNativeTarget | null>;
  resolveApproverDmTargets?: (params: ChannelApprovalNativeContext) => ChannelApprovalNativeTarget[] | Promise<ChannelApprovalNativeTarget[]>;
};
type ChannelApprovalNativeAdapterAsync = Omit<ChannelApprovalNativeAdapter, "describeDeliveryCapabilities"> & {
  describeDeliveryCapabilities: (params: ChannelApprovalNativeContext) => Promise<ReturnType<ChannelApprovalNativeAdapter["describeDeliveryCapabilities"]>>;
};
type ChannelApprovalNativePlannedTarget = {
  surface: ChannelApprovalNativeSurface;
  target: ChannelApprovalNativeTarget;
  reason: "preferred" | "fallback";
};
type PreparedChannelNativeApprovalTarget<TPreparedTarget> = {
  dedupeKey: string;
  target: TPreparedTarget;
};
type ChannelNativeApprovalTransportSpec<TPendingEntry, TPreparedTarget, TPendingContent, TRequest> = {
  prepareTarget: (params: {
    plannedTarget: ChannelApprovalNativePlannedTarget;
    request: TRequest;
    approvalKind: ChannelApprovalKind;
    pendingContent: TPendingContent;
  }) => PreparedChannelNativeApprovalTarget<TPreparedTarget> | null | Promise<PreparedChannelNativeApprovalTarget<TPreparedTarget> | null>;
  deliverTarget: (params: {
    plannedTarget: ChannelApprovalNativePlannedTarget;
    preparedTarget: TPreparedTarget;
    request: TRequest;
    approvalKind: ChannelApprovalKind;
    pendingContent: TPendingContent;
    onDeliveryUncertain?: () => void;
  }) => TPendingEntry | null | Promise<TPendingEntry | null>;
};
type ChannelNativeApprovalDeliveryCallbacks<TPendingEntry, TPreparedTarget, TPendingContent, TRequest> = {
  onDeliveryError?: (params: {
    error: unknown;
    plannedTarget: ChannelApprovalNativePlannedTarget;
    request: TRequest;
    approvalKind: ChannelApprovalKind;
    pendingContent: TPendingContent;
  }) => void;
  onDuplicateSkipped?: (params: {
    plannedTarget: ChannelApprovalNativePlannedTarget;
    preparedTarget: PreparedChannelNativeApprovalTarget<TPreparedTarget>;
    request: TRequest;
    approvalKind: ChannelApprovalKind;
    pendingContent: TPendingContent;
  }) => void;
  onDelivered?: (params: {
    plannedTarget: ChannelApprovalNativePlannedTarget;
    preparedTarget: PreparedChannelNativeApprovalTarget<TPreparedTarget>;
    request: TRequest;
    approvalKind: ChannelApprovalKind;
    pendingContent: TPendingContent;
    entry: TPendingEntry;
  }) => void;
};
type ExecApprovalActionDescriptor = {
  decision: ExecApprovalDecision;
  label: string;
  style: NonNullable<MessagePresentationButton["style"]>;
  action?: MessagePresentationAction;
  command: string;
};
type ApprovalActionView = ExecApprovalActionDescriptor & {
  kind?: "command" | "decision";
};
type ApprovalMetadataView = {
  label: string;
  value: string;
};
type ApprovalViewBase = {
  approvalId: string;
  approvalKind: ChannelApprovalKind;
  phase: "pending" | "resolved" | "expired";
  title: string;
  description?: string | null;
  metadata: ApprovalMetadataView[];
};
type ExecApprovalViewBase = ApprovalViewBase & {
  approvalKind: "exec";
  ask?: string | null;
  agentId?: string | null;
  warningText?: string | null;
  commandAnalysis?: CommandExplanationSummary | null;
  commandText: string;
  commandPreview?: string | null;
  cwd?: string | null;
  envKeys?: readonly string[];
  host?: string | null;
  nodeId?: string | null;
  scope?: ApprovalScope | null;
  sessionKey?: string | null;
};
type PendingApprovalState = {
  phase: "pending";
  actions: ApprovalActionView[];
  expiresAtMs: number;
};
type ResolvedApprovalState = {
  phase: "resolved";
  decision: ExecApprovalDecision;
  resolvedBy?: string | null;
};
type ExecApprovalPendingView = ExecApprovalViewBase & PendingApprovalState;
type ExecApprovalResolvedView = ExecApprovalViewBase & ResolvedApprovalState;
type ExecApprovalExpiredView = ExecApprovalViewBase & {
  phase: "expired";
};
type PluginApprovalViewBase = ApprovalViewBase & {
  approvalKind: "plugin";
  agentId?: string | null;
  pluginId?: string | null;
  scope?: ApprovalScope | null;
  toolName?: string | null;
  severity: "info" | "warning" | "critical";
};
type PluginApprovalPendingView = PluginApprovalViewBase & PendingApprovalState;
type PluginApprovalResolvedView = PluginApprovalViewBase & ResolvedApprovalState;
type PluginApprovalExpiredView = PluginApprovalViewBase & {
  phase: "expired";
};
type SystemAgentApprovalViewBase = ApprovalViewBase & {
  approvalKind: "system-agent";
  agentId?: string | null;
  scope?: null;
  commandText: string;
  commandPreview?: string | null;
  ask?: string | null;
  cwd?: string | null;
  envKeys?: readonly string[];
  host?: string | null;
  nodeId?: string | null;
  sessionKey?: string | null;
  operationSummary: string;
};
type PendingApprovalView = ExecApprovalPendingView | PluginApprovalPendingView | (SystemAgentApprovalViewBase & PendingApprovalState);
type ResolvedApprovalView = ExecApprovalResolvedView | PluginApprovalResolvedView | (SystemAgentApprovalViewBase & ResolvedApprovalState & {
  applicationStatus?: SystemAgentApprovalApplicationStatus;
  terminalStatus?: "expired" | "cancelled";
});
type ExpiredApprovalView = ExecApprovalExpiredView | PluginApprovalExpiredView | (SystemAgentApprovalViewBase & {
  phase: "expired";
});
type ApprovalViewModel = PendingApprovalView | ResolvedApprovalView | ExpiredApprovalView;
type ApprovalRequest = ApprovalRequestInput;
type ChannelApprovalCapabilityHandlerContext = {
  cfg: OpenClawConfig;
  accountId?: string | null;
  gatewayUrl?: string;
  context?: unknown;
};
type ApprovalRequestContext = ChannelApprovalCapabilityHandlerContext & {
  request: ApprovalRequest;
  approvalKind: ChannelApprovalKind;
};
type PendingApprovalContext<TView extends PendingApprovalView, TPayload> = ApprovalRequestContext & {
  view: TView;
  pendingPayload: TPayload;
};
type FinalApprovalEntryContext<TEntry> = ChannelApprovalCapabilityHandlerContext & {
  entry: TEntry;
  phase: "resolved" | "expired";
};
type ChannelApprovalNativeFinalAction<TPayload> = {
  kind: "update";
  payload: TPayload;
} | {
  kind: "delete";
} | {
  kind: "clear-actions";
} | {
  kind: "leave";
};
type ChannelApprovalNativeAvailabilityAdapter = {
  isConfigured: (params: ChannelApprovalCapabilityHandlerContext) => boolean;
  shouldHandle: (params: ApprovalRequestContext) => boolean;
};
type ChannelApprovalNativeAvailabilityAdapterAsync = {
  isConfigured: (params: ChannelApprovalCapabilityHandlerContext) => boolean | Promise<boolean>;
  shouldHandle: (params: ApprovalRequestContext) => boolean | Promise<boolean>;
};
type ChannelApprovalNativePresentationAdapterForView<TPendingPayload = unknown, TFinalPayload = unknown, TPendingEntry = unknown, TPendingView extends PendingApprovalView = PendingApprovalView, TResolvedView extends ResolvedApprovalView = ResolvedApprovalView, TExpiredView extends ExpiredApprovalView = ExpiredApprovalView> = {
  buildPendingPayload: (params: ApprovalRequestContext & {
    nowMs: number;
    view: TPendingView;
  }) => TPendingPayload | Promise<TPendingPayload>;
  buildResolvedResult: (params: ChannelApprovalCapabilityHandlerContext & {
    request: ApprovalRequest;
    resolved: ApprovalResolved;
    view: TResolvedView;
    entry: TPendingEntry;
  }) => ChannelApprovalNativeFinalAction<TFinalPayload> | Promise<ChannelApprovalNativeFinalAction<TFinalPayload>>;
  buildExpiredResult: (params: ChannelApprovalCapabilityHandlerContext & {
    request: ApprovalRequest;
    view: TExpiredView;
    entry: TPendingEntry;
  }) => ChannelApprovalNativeFinalAction<TFinalPayload> | Promise<ChannelApprovalNativeFinalAction<TFinalPayload>>;
};
type ChannelApprovalNativePresentationAdapter<TPendingPayload = unknown, TFinalPayload = unknown> = ChannelApprovalNativePresentationAdapterForView<TPendingPayload, TFinalPayload>;
type ChannelApprovalNativeTransportAdapterForView<TPreparedTarget = unknown, TPendingEntry = unknown, TPendingPayload = unknown, TFinalPayload = unknown, TPendingView extends PendingApprovalView = PendingApprovalView> = {
  prepareTarget: (params: PendingApprovalContext<TPendingView, TPendingPayload> & {
    plannedTarget: ChannelApprovalNativePlannedTarget;
  }) => PreparedChannelNativeApprovalTarget<TPreparedTarget> | null | Promise<PreparedChannelNativeApprovalTarget<TPreparedTarget> | null>;
  deliverPending: (params: PendingApprovalContext<TPendingView, TPendingPayload> & {
    plannedTarget: ChannelApprovalNativePlannedTarget;
    preparedTarget: TPreparedTarget;
    onDeliveryUncertain?: () => void;
  }) => TPendingEntry | null | Promise<TPendingEntry | null>;
  updateEntry?: (params: ApprovalRequestContext & FinalApprovalEntryContext<TPendingEntry> & {
    payload: TFinalPayload;
    remainingEntries?: readonly TPendingEntry[];
  }) => Promise<void>;
  deleteEntry?: (params: FinalApprovalEntryContext<TPendingEntry>) => Promise<void>;
};
type ChannelApprovalNativeTransportAdapter<TPreparedTarget = unknown, TPendingEntry = unknown, TPendingPayload = unknown, TFinalPayload = unknown> = ChannelApprovalNativeTransportAdapterForView<TPreparedTarget, TPendingEntry, TPendingPayload, TFinalPayload>;
type ChannelApprovalNativeInteractionAdapterForView<TPendingEntry = unknown, TBinding = unknown, TPendingPayload = unknown, TPendingView extends PendingApprovalView = PendingApprovalView> = {
  bindPending?: (params: PendingApprovalContext<TPendingView, TPendingPayload> & {
    entry: TPendingEntry;
  }) => TBinding | null | Promise<TBinding | null>;
  unbindPending?: (params: ApprovalRequestContext & {
    entry: TPendingEntry;
    binding: TBinding;
  }) => Promise<void> | void;
  clearPendingActions?: (params: FinalApprovalEntryContext<TPendingEntry>) => Promise<void>;
  cancelDelivered?: (params: ApprovalRequestContext & {
    entry: TPendingEntry;
  }) => Promise<void> | void;
};
type ChannelApprovalNativeInteractionAdapter<TPendingEntry = unknown, TBinding = unknown> = ChannelApprovalNativeInteractionAdapterForView<TPendingEntry, TBinding>;
type ChannelApprovalNativeObserveAdapterForView<TPreparedTarget = unknown, TPendingPayload = unknown, TPendingEntry = unknown, TPendingView extends PendingApprovalView = PendingApprovalView> = {
  onDeliveryError?: (params: PendingApprovalContext<TPendingView, TPendingPayload> & {
    error: unknown;
    plannedTarget: ChannelApprovalNativePlannedTarget;
  }) => void;
  onDuplicateSkipped?: (params: PendingApprovalContext<TPendingView, TPendingPayload> & {
    plannedTarget: ChannelApprovalNativePlannedTarget;
    preparedTarget: PreparedChannelNativeApprovalTarget<TPreparedTarget>;
  }) => void;
  onDelivered?: (params: PendingApprovalContext<TPendingView, TPendingPayload> & {
    plannedTarget: ChannelApprovalNativePlannedTarget;
    preparedTarget: PreparedChannelNativeApprovalTarget<TPreparedTarget>;
    entry: TPendingEntry;
  }) => void;
  onFinalized?: (params: ApprovalRequestContext & {
    phase: "resolved" | "expired";
  }) => void;
};
type ChannelApprovalNativeObserveAdapter<TPreparedTarget = unknown, TPendingPayload = unknown, TPendingEntry = unknown> = ChannelApprovalNativeObserveAdapterForView<TPreparedTarget, TPendingPayload, TPendingEntry>;
type ChannelApprovalNativeRuntimeOptions = {
  eventKinds?: readonly ChannelApprovalKind[];
  /**
   * Trusted legacy ownership override retained for compatibility.
   * @deprecated Omit this so core derives approval ownership from the request payload.
   */
  resolveApprovalKind?: (request: ApprovalRequest) => ChannelApprovalKind;
  availability: ChannelApprovalNativeAvailabilityAdapter;
};
type ChannelApprovalNativeRuntimeAdapter<TPendingPayload = unknown, TPreparedTarget = unknown, TPendingEntry = unknown, TBinding = unknown, TFinalPayload = unknown> = ChannelApprovalNativeRuntimeOptions & {
  presentation: ChannelApprovalNativePresentationAdapter<TPendingPayload, TFinalPayload>;
  transport: ChannelApprovalNativeTransportAdapter<TPreparedTarget, TPendingEntry, TPendingPayload, TFinalPayload>;
  interactions?: ChannelApprovalNativeInteractionAdapter<TPendingEntry, TBinding>;
  observe?: ChannelApprovalNativeObserveAdapter;
};
type ChannelApprovalNativeRuntimeSpec<TPendingPayload, TPreparedTarget, TPendingEntry, TBinding = unknown, TFinalPayload = unknown, TPendingView extends PendingApprovalView = PendingApprovalView, TResolvedView extends ResolvedApprovalView = ResolvedApprovalView, TExpiredView extends ExpiredApprovalView = ExpiredApprovalView> = ChannelApprovalNativeRuntimeOptions & {
  presentation: ChannelApprovalNativePresentationAdapterForView<TPendingPayload, TFinalPayload, TPendingEntry, TPendingView, TResolvedView, TExpiredView>;
  transport: ChannelApprovalNativeTransportAdapterForView<TPreparedTarget, TPendingEntry, TPendingPayload, TFinalPayload, TPendingView>;
  interactions?: ChannelApprovalNativeInteractionAdapterForView<TPendingEntry, TBinding, TPendingPayload, TPendingView>;
  observe?: ChannelApprovalNativeObserveAdapterForView<TPreparedTarget, TPendingPayload, TPendingEntry, TPendingView>;
};
type ChannelApprovalNativeRuntimeAdapterAsync<TPendingPayload = unknown, TPreparedTarget = unknown, TPendingEntry = unknown, TBinding = unknown, TFinalPayload = unknown> = Omit<ChannelApprovalNativeRuntimeAdapter<TPendingPayload, TPreparedTarget, TPendingEntry, TBinding, TFinalPayload>, "availability"> & {
  availability: ChannelApprovalNativeAvailabilityAdapterAsync;
};
type ChannelApprovalNativeRuntimeSpecAsync<TPendingPayload, TPreparedTarget, TPendingEntry, TBinding = unknown, TFinalPayload = unknown, TPendingView extends PendingApprovalView = PendingApprovalView, TResolvedView extends ResolvedApprovalView = ResolvedApprovalView, TExpiredView extends ExpiredApprovalView = ExpiredApprovalView> = Omit<ChannelApprovalNativeRuntimeSpec<TPendingPayload, TPreparedTarget, TPendingEntry, TBinding, TFinalPayload, TPendingView, TResolvedView, TExpiredView>, "availability"> & {
  availability: ChannelApprovalNativeAvailabilityAdapterAsync;
};
export { MessagePresentationSelectBlock as $, ChannelApprovalNativeAdapterAsync as A, MessagePresentationTableCell as At, LegacyInteractiveReplyOption as B, PluginApprovalPendingView as C, resolveMessagePresentationButtonAction as Ct, ChannelNativeApprovalDeliveryCallbacks as D, MessagePresentationChartSegment as Dt, ExecApprovalActionDescriptor as E, MessagePresentationChartBlock as Et, InteractiveReplyButton as F, MessagePresentationBlock as G, LegacyInteractiveReplyTextBlock as H, InteractiveReplyOption as I, MessagePresentationButtonsBlock as J, MessagePresentationButton as K, LegacyInteractiveReply as L, InteractiveButtonStyle as M, renderMessagePresentationTableFallbackText as Mt, InteractiveReply as N, ChannelNativeApprovalTransportSpec as O, MessagePresentationChartSeries as Ot, InteractiveReplyBlock as P, MessagePresentationOption as Q, LegacyInteractiveReplyBlock as R, PluginApprovalExpiredView as S, resolveMessagePresentationActionValue as St, ResolvedApprovalView as T, resolveMessagePresentationOptionAction as Tt, MessagePresentation as U, LegacyInteractiveReplySelectBlock as V, MessagePresentationAction as W, MessagePresentationDividerBlock as X, MessagePresentationContextBlock as Y, MessagePresentationInteractiveBlock as Z, ExecApprovalExpiredView as _, presentationToInteractiveReply as _t, ChannelApprovalNativeFinalAction as a, hasInteractiveReplyBlocks as at, ExpiredApprovalView as b, resolveInteractiveTextFallback as bt, ChannelApprovalNativePresentationAdapter as c, hasReplyChannelData as ct, ChannelApprovalNativeRuntimeSpec as d, isMessagePresentationInteractiveBlock as dt, MessagePresentationTextBlock as et, ChannelApprovalNativeRuntimeSpecAsync as f, legacyInteractiveReplyToPresentation as ft, ApprovalViewModel as g, presentationToInteractiveControlsReply as gt, ApprovalMetadataView as h, normalizeMessagePresentation as ht, ChannelApprovalNativeAvailabilityAdapterAsync as i, ReplyPayloadDeliveryPin as it, ChannelApprovalNativeTarget as j, renderMessagePresentationChartFallbackText as jt, ChannelApprovalNativeAdapter as k, MessagePresentationTableBlock as kt, ChannelApprovalNativeRuntimeAdapter as l, hasReplyContent as lt, ApprovalActionView as m, normalizeLegacyInteractiveReply as mt, ChannelApprovalCapabilityHandlerContext as n, ModelPickerAction as nt, ChannelApprovalNativeInteractionAdapter as o, hasLegacyInteractiveReplyBlocks as ot, ChannelApprovalNativeTransportAdapter as p, normalizeInteractiveReply as pt, MessagePresentationButtonStyle as q, ChannelApprovalNativeAvailabilityAdapter as r, ReplyPayloadDelivery as rt, ChannelApprovalNativeObserveAdapter as s, hasMessagePresentationBlocks as st, ApprovalRequest as t, MessagePresentationTone as tt, ChannelApprovalNativeRuntimeAdapterAsync as u, interactiveReplyToPresentation as ut, ExecApprovalPendingView as v, reduceLegacyInteractiveReply as vt, PluginApprovalResolvedView as w, resolveMessagePresentationControlValue as wt, PendingApprovalView as x, resolveLegacyInteractiveTextFallback as xt, ExecApprovalResolvedView as y, renderMessagePresentationFallbackText as yt, LegacyInteractiveReplyButton as z };