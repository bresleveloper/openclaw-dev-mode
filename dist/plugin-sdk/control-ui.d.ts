import { t as PluginJsonValue, u as MemorySearchResponse } from "../host-hook-json-e79vApQG.js";
import { Yt as SessionsListParams, ot as AgentsWorkspaceGetResult, st as AgentSummary, tn as BoardGetParams, tt as ChannelsStatusResult } from "../index-gmRP04kK.js";
import { t as ControlUiSettingsPlacement } from "../plugin-control-ui-settings-5SG310yo.js";
import { a as SessionRow } from "../sessions-row-DPI8qtAE.js";
type DoctorMemoryEmbeddingRuntimePayload = {
  engine: "llama.cpp";
  state: "ready" | "failed";
  backend?: "metal" | "cpu";
  buildInfo?: string;
  model?: {
    id: string;
    path?: string;
  };
  capabilities?: {
    vision: boolean;
    draft: boolean;
  };
  endpoints?: Record<string, "ready" | "unavailable">;
  loadError?: string;
};
type DoctorMemoryDreamingEntry = {
  key: string;
  path: string;
  startLine: number;
  endLine: number;
  snippet: string;
  recallCount: number;
  dailyCount: number;
  groundedCount: number;
  totalSignalCount: number;
  lightHits: number;
  remHits: number;
  phaseHitCount: number;
  promotedAt?: string;
  lastRecalledAt?: string;
};
type DoctorMemoryDreamingPhase = {
  enabled: boolean;
  cron: string;
  limit: number;
  managedCronPresent: boolean;
  nextRunAtMs?: number;
};
/** @deprecated Only for decoding status responses from older Gateways. */
type DoctorMemoryDreamingConfig = {
  enabled: boolean;
  timezone?: string;
  verboseLogging: boolean;
  storageMode: "inline" | "separate" | "both";
  separateReports: boolean;
  phases: {
    light: DoctorMemoryDreamingPhase & {
      lookbackDays: number;
    };
    deep: DoctorMemoryDreamingPhase & {
      minScore: number;
      minRecallCount: number;
      minUniqueQueries: number;
      recencyHalfLifeDays: number;
      maxAgeDays?: number;
    };
    rem: DoctorMemoryDreamingPhase & {
      lookbackDays: number;
      minPatternStrength: number;
    };
  };
};
/** @deprecated Only for decoding status responses from older Gateways. */
type DoctorMemoryDreamingPayload = DoctorMemoryDreamingConfig & {
  shortTermCount: number;
  recallSignalCount: number;
  dailySignalCount: number;
  groundedSignalCount: number;
  totalSignalCount: number;
  phaseSignalCount: number;
  lightPhaseHitCount: number;
  remPhaseHitCount: number;
  promotedTotal: number;
  promotedToday: number;
  storePath?: string;
  phaseSignalPath?: string;
  phaseSignalError?: string;
  storeError?: string;
  lastPromotedAt?: string;
  shortTermEntries: DoctorMemoryDreamingEntry[];
  signalEntries: DoctorMemoryDreamingEntry[];
  promotedEntries: DoctorMemoryDreamingEntry[];
};
type DoctorMemoryStatusPayload = {
  agentId: string;
  searchRuntimeRegistered?: boolean;
  provider?: string;
  health?: {
    status: "ready" | "degraded" | "unavailable";
    message?: string;
    details?: Record<string, unknown>;
  };
  embedding: {
    ok: boolean;
    error?: string;
    checked?: boolean;
    cached?: boolean;
    checkedAtMs?: number;
    cacheExpiresAtMs?: number;
  };
  embeddingRuntime?: DoctorMemoryEmbeddingRuntimePayload;
  /** @deprecated Only older Gateways return this field. */
  dreaming?: DoctorMemoryDreamingPayload;
};
type ControlUiComponentHandle<T> = {
  update: (props: T) => void;
  dispose: () => void;
};
type ControlUiDialogProps = {
  label: string;
  description?: string;
  className?: string;
  style?: string;
  content: HTMLElement;
  returnFocusTarget?: HTMLElement | null;
  onCancel: () => boolean | void;
};
type ControlUiAgentAvatarProps = {
  agentId: string;
  label: string;
};
type ControlUiAgentPickerProps = {
  options: readonly {
    value: string;
    label: string;
    description?: string;
    badge?: string;
    disabled?: boolean;
    agent?: {
      id: string;
    };
    icon?: "bot" | "users";
  }[];
  value: string;
  placeholder?: string;
  accessibleLabel: string;
  menuLabel?: string;
  variant?: "default" | "compact";
  disabled?: boolean;
  onSelect: (value: string) => void;
};
type ControlUiSessionSummaryProps = {
  session: BoardGetParams;
  presented: boolean;
};
type ControlUiDashboardProps = {
  session: BoardGetParams;
  canMutate: boolean;
  canGrant: boolean;
  presented?: boolean;
};
type ControlUiSelectPickerProps = {
  options: readonly {
    value: string;
    label: string;
    description?: string;
    disabled?: boolean;
  }[];
  value: string;
  accessibleLabel: string;
  searchable?: boolean;
  disabled?: boolean;
  onSelect: (value: string) => void;
};
type ControlUiAppearanceGlyphProps = {
  icon: string | null;
  color: string | null;
  fallback: string;
};
type ControlUiAppearancePickerProps = {
  icon: string | null;
  color: string | null;
  disabled?: boolean;
  clearable?: boolean;
  onChange: (appearance: {
    icon: string | null;
    color: string | null;
  }) => void;
};
type ControlUiComponents = {
  resolveAppearanceColor: (value: string | null | undefined) => string;
  mountAgentAvatar: (container: HTMLElement, props: ControlUiAgentAvatarProps) => ControlUiComponentHandle<ControlUiAgentAvatarProps>;
  mountAppearancePicker: (container: HTMLElement, props: ControlUiAppearancePickerProps) => ControlUiComponentHandle<ControlUiAppearancePickerProps>;
  mountAppearanceGlyph: (container: HTMLElement, props: ControlUiAppearanceGlyphProps) => ControlUiComponentHandle<ControlUiAppearanceGlyphProps>;
  mountDialog: (container: HTMLElement, props: ControlUiDialogProps) => ControlUiComponentHandle<ControlUiDialogProps>;
  mountAgentPicker: (container: HTMLElement, props: ControlUiAgentPickerProps) => ControlUiComponentHandle<ControlUiAgentPickerProps>;
  mountSelectPicker: (container: HTMLElement, props: ControlUiSelectPickerProps) => ControlUiComponentHandle<ControlUiSelectPickerProps>;
  mountSessionSummary: (container: HTMLElement, props: ControlUiSessionSummaryProps) => ControlUiComponentHandle<ControlUiSessionSummaryProps>;
  mountDashboard: (container: HTMLElement, props: ControlUiDashboardProps) => ControlUiComponentHandle<ControlUiDashboardProps>;
};
type SessionHeaderLink = {
  url: string;
  label: string;
};
type SessionHeaderLinkContext = {
  signal: AbortSignal;
  presented: boolean;
  props: BoardGetParams & {
    session?: {
      conversationLink?: SessionHeaderLink;
    };
  };
};
type SessionHeaderLinkMount = (container: HTMLElement, initialContext: SessionHeaderLinkContext) => {
  update?: (context: SessionHeaderLinkContext) => void;
  dispose?: () => void;
} | void;
/**
 * A plugin-owned accessory with the standard header link appearance and direct navigation.
 *
 * @deprecated Retained only so plugins built against OpenClaw 2026.10.1 still load; hosts no
 * longer supply `props.session` to session-header accessories, so the link never renders.
 * Render a custom accessory instead. Removal is tracked by `plugin-sdk-session-header-link`.
 */
export declare function createSessionHeaderLink(resolve: (session: NonNullable<SessionHeaderLinkContext["props"]["session"]>) => SessionHeaderLink | undefined): SessionHeaderLinkMount;
type TranslationMap = {
  readonly [key: string]: string | TranslationMap;
};
export declare function translateControlUiMessage(messages: (locale: string) => TranslationMap | undefined, locale: string, key: string, params?: Record<string, string>): string;
type ControlUiSettingsSnapshot = {
  readonly agentId: string | null;
  readonly agentsLoading: boolean;
  readonly agentsError: string | null;
  readonly engine: {
    readonly kind: "default" | "off" | "pinned";
    readonly id: string | null;
    readonly label?: string;
    readonly availability: "enabled" | "disabled" | "missing" | "loading" | "unknown";
  };
  readonly connected: boolean;
  readonly advertisedMethods?: readonly string[];
  readonly connectionEpoch: number;
  readonly routeIntent: string;
  readonly locale: string;
};
type Content = string | HTMLElement;
type SectionProps = {
  title: string;
  content: HTMLElement;
};
type RowIdentity = {
  setting?: string;
  info?: true;
};
type RowProps = RowIdentity & {
  title: string;
  description?: Content;
  control?: Content;
};
type StatusProps = {
  kind: "ok" | "warn" | "danger" | "accent" | "muted";
  label: string;
};
type ValueProps = {
  value: string | number;
  mono?: boolean;
};
type NavProps = RowIdentity & {
  title: string;
  onClick: () => void;
};
type PetProps = {
  seed: string;
  sleeping?: boolean;
  reading?: boolean;
  grumpy?: boolean;
  standalone?: boolean;
};
type ControlUiSettingsComponents = {
  mountSection: (container: HTMLElement, props: SectionProps) => ControlUiComponentHandle<SectionProps>;
  mountRow: (container: HTMLElement, props: RowProps) => ControlUiComponentHandle<RowProps>;
  mountStatus: (container: HTMLElement, props: StatusProps) => ControlUiComponentHandle<StatusProps>;
  mountValue: (container: HTMLElement, props: ValueProps) => ControlUiComponentHandle<ValueProps>;
  mountNavigation: (container: HTMLElement, props: NavProps) => ControlUiComponentHandle<NavProps>;
  mountLobster: (container: HTMLElement, props: PetProps) => ControlUiComponentHandle<PetProps>;
};
type ControlUiSettingsContext = {
  readonly signal: AbortSignal;
  readonly props: ControlUiSettingsSnapshot;
  readonly components: ControlUiSettingsComponents;
  request: <T = unknown>(method: string, params?: unknown) => Promise<T>;
  navigate: (destination: "overview" | "memories" | "dreams" | "settings") => void;
  refreshAgents: () => void;
  formatRelativeTimestamp: (timestamp: number) => string;
  formatError: (error: unknown) => string;
};
type ControlUiSettingsView = {
  readonly placement: Extract<ControlUiSettingsPlacement, {
    section: "memory";
  }>;
  mount: (container: HTMLElement, context: ControlUiSettingsContext) => {
    update: (props: ControlUiSettingsSnapshot) => void;
    dispose: () => void;
  };
};
type ControlUiChannelSettingsSnapshot = {
  readonly channelId: string;
  readonly linkedSettingId?: string;
  readonly status: unknown;
  readonly defaultAccountId?: string;
  readonly login?: {
    readonly message: string | null;
    readonly qrDataUrl: string | null;
    readonly connected: boolean | null;
    readonly busy: boolean;
  };
  readonly accounts: readonly ChannelsStatusResult["channelAccounts"][string][number][];
  readonly connected: boolean;
  readonly canAdmin: boolean;
  readonly connectionEpoch: number;
  readonly locale: string;
  readonly presented: boolean;
};
type ControlUiChannelSettingsContext = {
  readonly signal: AbortSignal;
  readonly props: ControlUiChannelSettingsSnapshot;
  readonly components: ControlUiSettingsComponents;
  request: (request: {
    accountId: string;
    path: readonly string[];
    method: "PUT" | "POST";
    body: unknown;
    signal: AbortSignal;
  }) => Promise<{
    ok: boolean;
    status: number;
    data: Record<string, unknown> | null;
    errorMessage: string;
  }>;
  login?: {
    start: (force: boolean) => Promise<void>;
    wait: () => Promise<void>;
    captureLogout: () => {
      readonly accountId: string;
      logout: () => Promise<void>;
    } | null;
  };
  confirm?: (options: {
    title: string;
    message: string;
    confirmLabel: string;
    danger?: boolean;
  }) => Promise<boolean>;
  formatPhoneNumber?: (value: string) => string;
  formatDuration?: (milliseconds: number) => string;
  mountConfig: (container: HTMLElement) => () => void;
  refresh: (probe: boolean) => Promise<void>;
  formatRelativeTimestamp: (timestamp: number | null | undefined) => string;
  formatError: (error: unknown) => string;
  formatExternalText: (text: string) => string;
};
type ControlUiChannelSettingsView = {
  readonly placement: Extract<ControlUiSettingsPlacement, {
    section: "channels";
  }>;
  mount: (container: HTMLElement, context: ControlUiChannelSettingsContext) => {
    update: (props: ControlUiChannelSettingsSnapshot) => void;
    dispose: () => void;
  };
};
export type ControlUiDisposer = () => void;
export type ControlUiRecoveryStorageV1 = {
  readonly version: 1;
  assertCurrent: () => void;
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  removeItem: (key: string) => void;
};
export type ControlUiConnection = {
  connected: boolean;
  canRead: boolean;
  canWrite: boolean;
  canGrant: boolean;
  canAdmin: boolean;
  assistantAgentId: string | null;
};
export type ControlUiSession = Readonly<SessionRow & {
  hasActiveRun?: boolean;
}>;
export type ControlUiSessionListQuery = Readonly<Pick<SessionsListParams, "agentId" | "search" | "archived" | "limit" | "configuredAgentsOnly" | "includeGlobal" | "includeUnknown" | "excludeDock" | "includeDerivedTitles" | "includeLastMessage">>;
export type ControlUiSessionListResult = {
  readonly sessions: readonly ControlUiSession[];
  readonly hasMore?: boolean;
  readonly nextOffset?: number | null;
  readonly totalCount?: number;
};
export type ControlUiSessionListSnapshot = {
  readonly result: ControlUiSessionListResult | null;
  readonly loading: boolean;
  readonly error: string | null;
};
export type ControlUiSessionListSubscription = {
  refresh: () => Promise<void>;
  dispose: ControlUiDisposer;
};
export type ControlUiAgent = Readonly<AgentSummary>;
export type ControlUiPageTarget = {
  id: string;
  params?: Readonly<Record<string, string>>;
  path?: readonly string[];
};
export type ControlUiPageNavigationOptions = {
  replace?: boolean;
  preserveSearch?: boolean;
};
export type ControlUiSurfaceProps = {
  "session-list": BoardGetParams & {
    sessions: readonly ControlUiSession[];
  };
  composer: BoardGetParams & {
    agentId: string;
    draft: string;
    canSend: boolean;
    sending: boolean;
    disabledReason: string | null;
    setDraft: (text: string) => void;
    send: () => Promise<boolean | void>;
    abort?: () => void;
  };
  workspace: BoardGetParams & {
    routeId: string;
  };
  transcript: BoardGetParams & {
    messages: readonly unknown[];
    stream: string | null;
    loading: boolean;
  };
  "run-failure-feedback": BoardGetParams & {
    runId: string;
    repeatCount: number;
  };
  "tool-result": BoardGetParams & {
    toolName: string;
    toolCallId: string;
    input: unknown;
    output: unknown;
    expanded: boolean;
  };
};
export type ControlUiSurface = keyof ControlUiSurfaceProps;
export type ControlUiViewContext<T = Readonly<Record<string, string>>> = {
  readonly host: ControlUiHost;
  readonly signal: AbortSignal;
  readonly props: T;
  reportError?: (error: unknown) => void;
  readonly presented: boolean;
  mountDefault: (container: HTMLElement) => ControlUiDisposer;
};
export type ControlUiView<T = Readonly<Record<string, string>>> = (container: HTMLElement, context: ControlUiViewContext<T>) => {
  update?: (context: ControlUiViewContext<T>) => void;
  focus?: () => void;
  dispose?: ControlUiDisposer;
} | void;
export type ControlUiPage = {
  id: string;
  label: string;
  mount: ControlUiView;
};
type ControlUiNavigationAction = {
  id: string;
  label: string;
  icon?: string;
  destructive?: boolean;
  run: () => void | Promise<void>;
};
export type ControlUiNavigationItem = {
  id: string;
  parent?: string;
  label: string;
  page: ControlUiPageTarget;
  icon?: string;
  order?: number;
  defaultVisible?: boolean;
  actions?: ControlUiNavigationAction[];
};
type ControlUiInlineView = {
  id: string;
  version: number;
  mount: ControlUiView<BoardGetParams & {
    payload: PluginJsonValue;
    toolCallId: string;
    toolName: string;
  }>;
};
type ControlUiNoticeView = {
  id: string;
  version: number;
  mount: ControlUiView<{
    agentId: string;
    sessionKey: string;
    messageId: string;
    noticeType: string;
    data: Record<string, unknown>;
  }>;
};
export type ControlUiPanel = {
  id: string;
  label: string;
  icon?: string;
  mount: ControlUiView<BoardGetParams>;
};
export type ControlUiDraftProposal = {
  title: string;
  insert?: boolean;
  send?: boolean;
};
export type ControlUiDraftProposalOutcome = "accepted" | "dismissed";
export type ControlUiComposerTaskStep = {
  label: string;
  state: "running" | "done" | "failed";
};
export type ControlUiComposerTask = {
  readonly signal: AbortSignal;
  update: (progress: {
    steps?: readonly ControlUiComposerTaskStep[];
    summary?: string;
  }) => void;
  propose: (text: string, proposal: ControlUiDraftProposal) => Promise<ControlUiDraftProposalOutcome>;
  fail: (message: string) => void;
};
export type ControlUiComposerHandle = {
  readonly draft: string;
  setDraft: (text: string) => void;
  startTask: (options: {
    title: string;
    startedAt?: number;
  }) => ControlUiComposerTask;
  propose: (text: string, proposal: ControlUiDraftProposal) => Promise<ControlUiDraftProposalOutcome>;
};
export type ControlUiAction = {
  id: string;
  label: string;
  placement: "composer" | "header" | "session" | "memory";
  icon?: string;
  resolve?: (context: BoardGetParams & {
    session?: ControlUiSession;
    draft?: string;
  }) => {
    label?: string;
    disabled?: boolean;
    hidden?: boolean;
  };
  run: (context: BoardGetParams & {
    session?: ControlUiSession;
    host: ControlUiHost;
    signal: AbortSignal;
    composer?: ControlUiComposerHandle;
  }) => void | Promise<void>;
  attach?: ControlUiAction["run"];
};
export type ControlUiAccessory = {
  id: string;
  placement: "session-header";
  mount: ControlUiView<BoardGetParams>;
};
export type ControlUiWidget = {
  id: string;
  label: string;
  mount: ControlUiView<BoardGetParams & {
    widget: {
      name: string;
      props?: Readonly<Record<string, unknown>>;
    };
    canMutate: boolean;
    canGrant: boolean;
  }>;
};
export type ControlUiReplacement<S extends ControlUiSurface = ControlUiSurface> = { [Surface in S]: {
  id: string;
  label: string;
  surface: Surface;
  mount: ControlUiView<ControlUiSurfaceProps[Surface]>;
}; }[S];
type ControlUiToast = {
  message: string;
  severity: "info" | "error";
  placement: "action" | "background";
  signal?: AbortSignal;
};
export type ControlUiHost = {
  readonly apiVersion: 1;
  readonly pluginId: string;
  readonly signal: AbortSignal;
  readonly basePath: string;
  readonly locale: string;
  redact: (text: string) => string;
  readonly connection: ControlUiConnection;
  readonly recoveryStorage?: ControlUiRecoveryStorageV1 | null;
  readonly components: ControlUiComponents;
  request: <T = unknown>(method: string, params?: Record<string, unknown>) => Promise<T>;
  onEvent: (event: string, listener: (payload: unknown) => void) => ControlUiDisposer;
  subscribe: (listener: () => void) => ControlUiDisposer;
  sessions: {
    readonly rows: readonly ControlUiSession[];
    readonly selectedKey: string;
    normalizeKey: (sessionKey: string) => string;
    refresh: () => Promise<void>;
    observe: (query: ControlUiSessionListQuery, listener: (snapshot: ControlUiSessionListSnapshot) => void) => ControlUiSessionListSubscription;
    open: (session: BoardGetParams) => void;
    create: (params?: {
      agentId?: string;
      label?: string;
      displayName?: string;
      surface?: "plugin-dock";
    }) => Promise<string | null>;
    patch: (session: BoardGetParams, patch: {
      label?: string;
      model?: string | null;
    }) => Promise<void>;
  };
  agents: {
    readonly rows: readonly ControlUiAgent[];
    readonly selectedId: string | null;
    readonly defaultId: string | null;
    readonly scopeId: string | null;
    select: (agentId: string) => void;
    setScope: (agentId: string | null) => void;
    refresh: () => Promise<void>;
  };
  dock?: {
    openSession: (params: {
      sessionKey: string;
      agentId: string;
      label: string;
      context?: {
        page: string;
        title?: string;
        detail?: Readonly<Record<string, string>>;
      };
    }) => void;
    close: () => void;
    readonly openSessionKey: string | null;
  };
  navigation: {
    openPage: (target: ControlUiPageTarget, options?: ControlUiPageNavigationOptions) => void;
    pageHref: (target: ControlUiPageTarget, options?: Pick<ControlUiPageNavigationOptions, "preserveSearch">) => string;
  };
  ui: {
    showToast: (toast: ControlUiToast) => void;
    invalidate: () => void;
    registerPage: (page: ControlUiPage) => ControlUiDisposer;
    registerNavigation: (item: ControlUiNavigationItem) => ControlUiDisposer;
    pinNavigation: (id: string) => void;
    unpinNavigation: (id: string) => void;
    isNavigationPinned: (id: string) => boolean;
    registerPanel: (panel: ControlUiPanel) => ControlUiDisposer;
    openPanel: (id: string, session?: BoardGetParams) => void;
    registerAction: (action: ControlUiAction) => ControlUiDisposer;
    registerAccessory: (accessory: ControlUiAccessory) => ControlUiDisposer;
    registerWidget: (widget: ControlUiWidget) => ControlUiDisposer;
    registerInlineView: (view: ControlUiInlineView) => ControlUiDisposer;
    registerNoticeView: (view: ControlUiNoticeView) => ControlUiDisposer;
    registerReplacement: (replacement: ControlUiReplacement) => ControlUiDisposer;
    selectReplacement: (surface: ControlUiSurface, id: string | null) => void;
  };
};
export type ControlUiPlugin = {
  id: string;
  activate: (host: ControlUiHost) => void | ControlUiDisposer | Promise<void | ControlUiDisposer>;
};
export declare function defineControlUiPlugin(plugin: ControlUiPlugin): ControlUiPlugin;
export type { AgentsWorkspaceGetResult, ControlUiAgentPickerProps, ControlUiChannelSettingsContext, ControlUiChannelSettingsSnapshot, ControlUiChannelSettingsView, ControlUiComponentHandle, ControlUiComponents, ControlUiDashboardProps, ControlUiDialogProps, ControlUiSettingsComponents, ControlUiSettingsContext, ControlUiSettingsPlacement, ControlUiSettingsSnapshot, ControlUiSettingsView, DoctorMemoryStatusPayload, MemorySearchResponse };