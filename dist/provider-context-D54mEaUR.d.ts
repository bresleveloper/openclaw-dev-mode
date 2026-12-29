import { b as ModelDecisionCapabilities } from "./types.models-Ddzi36YQ.js";
import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
import { f as Model } from "./types-D14YIUEK.js";
import { s as ProviderSyntheticAuthResult } from "./provider-request-config.types-DvRbrDyG.js";
import { t as ModelCatalogEntry } from "./model-catalog.types-DL88v2Hz.js";
declare const OAUTH_ACCESS_HASH: unique symbol;
type ResolvedProviderAuth = {
  apiKey?: string;
  profileId?: string;
  accountId?: string;
  [OAUTH_ACCESS_HASH]?: string;
  source: string;
  mode: "api-key" | "oauth" | "token" | "aws-sdk";
  authFlow?: string;
  nativeAuth?: ProviderSyntheticAuthResult["nativeAuth"];
};
declare function requireApiKey(auth: ResolvedProviderAuth, provider: string): string;
type JsonValue = null | boolean | number | string | readonly JsonValue[] | {
  readonly [key: string]: JsonValue;
};
type DecisionEntry = string | null | readonly JsonValue[] | {
  readonly [key: string]: JsonValue;
};
type DecisionQuestion = {
  readonly type: "choice";
  readonly instructions?: DecisionEntry;
  readonly criteria: Readonly<Record<string, DecisionEntry>>;
} | {
  readonly type: "score";
  readonly instructions?: DecisionEntry;
  readonly criteria: readonly DecisionEntry[];
} | {
  readonly type: "boolean";
  readonly instructions?: DecisionEntry;
  readonly criteria?: {
    readonly true?: DecisionEntry;
    readonly false?: DecisionEntry;
  } | null;
};
type DecisionReasoning = "auto" | "off" | "on";
type PrepareDecisionState = (limits: ModelDecisionCapabilities["limits"] | undefined, signal: AbortSignal) => Promise<DecisionEntry | undefined>;
type DecisionPreparation = {
  readonly prepareState?: PrepareDecisionState;
  readonly onProfileRejection?: "unavailable";
};
type DecisionExecutionLifetime = {
  readonly signal: AbortSignal;
  readonly deadlineMonotonicMs: number;
};
type DecisionExecutionContext = DecisionExecutionLifetime & {
  readonly isAdmissible: () => boolean;
};
type DecisionEvaluateOptions = {
  readonly agentId?: string;
  readonly purpose: string;
  readonly priority?: "requested" | "optional";
  readonly rubricVersion: string;
  readonly timeoutMs: number;
  readonly signal: AbortSignal;
  readonly assertCurrent?: () => void;
};
type DecisionEvaluateOptionsV2 = DecisionEvaluateOptions & {
  readonly reasoning?: DecisionReasoning | undefined;
};
type DecisionContentV2 = {
  readonly type: "text";
  readonly text: string;
} | {
  readonly type: "json";
  readonly value: JsonValue;
} | {
  readonly type: "image";
  readonly dataUri: string;
  readonly text?: string;
} | {
  readonly type: "audio";
  readonly dataUri: string;
  readonly text?: string;
} | {
  readonly type: "video";
  readonly dataUri: string;
  readonly text?: string;
} | {
  readonly type: "document";
  readonly dataUri: string;
  readonly text?: string;
} | {
  readonly type: "list";
  readonly items: readonly {
    readonly id: string;
    readonly content: DecisionEntry;
  }[];
};
type DecisionQuestionV2 = DecisionQuestion | {
  readonly type: "sort";
  readonly instructions?: DecisionEntry;
} | {
  readonly type: "box";
  readonly instructions: Exclude<DecisionEntry, null>;
} | {
  readonly type: "tags";
  readonly instructions?: DecisionEntry;
  readonly criteria: Readonly<Record<string, DecisionEntry>>;
};
type DecisionBatchV2 = {
  readonly state: DecisionContentV2;
  readonly questions: Readonly<Record<string, DecisionQuestionV2>>;
};
type DecisionAnswerV2 = ((({
  readonly type: "boolean";
} & ({
  readonly probabilityTrue: number;
  readonly answer?: boolean | null;
} | {
  readonly answer: boolean | null;
  readonly probabilityTrue?: number;
})) | {
  readonly type: "choice";
  readonly choice: string | null;
  readonly probabilities?: Readonly<Record<string, number>>;
  readonly probability?: number | null;
  readonly confidence?: number | null;
} | {
  readonly type: "score";
  readonly score: number;
  readonly probabilities?: readonly number[];
  readonly confidence?: number | null;
} | {
  readonly type: "box";
  readonly box: {
    readonly top: number;
    readonly bottom: number;
    readonly left: number;
    readonly right: number;
  };
  readonly confidence?: number | null;
} | {
  readonly type: "sort";
  readonly order: readonly string[];
  readonly confidence?: number | null;
} | {
  readonly type: "tags";
  readonly tags: readonly {
    readonly id: string;
    readonly probability?: number;
    readonly applies: boolean | null;
  }[];
}) & {
  readonly metadata?: Readonly<Record<string, JsonValue>>;
}) | {
  readonly type: "error";
  readonly code: "unsupported-input" | "invalid-input" | "provider-error";
  readonly providerCode?: string;
};
type DecisionBatchResultV2 = {
  readonly model: string;
  readonly answers: Readonly<Record<string, DecisionAnswerV2>>;
  readonly usage?: {
    readonly inputTokens?: number;
    readonly outputTokens?: number;
    readonly costUsd?: number;
    readonly units?: {
      readonly unit: "decision-units" | "requests";
      readonly amount: number;
    };
    readonly raw?: JsonValue;
  };
  readonly metadata?: Readonly<Record<string, JsonValue>>;
};
type DecisionBatch = {
  readonly state: DecisionEntry;
  readonly questions: Readonly<Record<string, DecisionQuestion>>;
};
type DecisionAnswer = {
  readonly type: "choice";
  readonly choice: string;
  readonly probabilities: Readonly<Record<string, number>>;
  readonly confidence?: number;
} | {
  readonly type: "score";
  readonly score: number;
  readonly probabilities: readonly number[];
  readonly confidence?: number;
} | {
  readonly type: "boolean";
  readonly probabilityTrue: number;
};
type DecisionBatchResult = {
  readonly model: string;
  readonly answers: Readonly<Record<string, DecisionAnswer>>;
  readonly usage?: {
    readonly inputTokens?: number;
    readonly outputTokens?: number;
  };
};
type ProviderFailureReason = "credentials-unavailable" | "authentication" | "rate-limited" | "transport" | "unsupported-input" | "invalid-response";
type ProviderDecisionOutcome = {
  readonly status: "ok";
  readonly result: DecisionBatchResult;
} | {
  readonly status: "unavailable";
  readonly reason: ProviderFailureReason;
  readonly retryAfterMs?: number;
};
type ProviderDecisionOutcomeV2 = {
  readonly status: "ok";
  readonly result: DecisionBatchResultV2;
} | Extract<ProviderDecisionOutcome, {
  status: "unavailable";
}>;
type DecisionProviderContextV2 = DecisionExecutionContext & {
  readonly model: Omit<ModelCatalogEntry, "api"> & Partial<Pick<Model, "api" | "headers">>;
  readonly config: OpenClawConfig;
  readonly agentId?: string;
  readonly workspaceDir?: string;
  readonly auth: Readonly<Pick<ResolvedProviderAuth, "apiKey" | "mode" | "profileId">>;
  readonly reasoning?: DecisionReasoning;
};
export { requireApiKey as C, ResolvedProviderAuth as S, DecisionPreparation as _, DecisionAnswer as a, DecisionReasoning as b, DecisionAnswerV2 as c, DecisionContentV2 as d, DecisionQuestionV2 as f, DecisionExecutionLifetime as g, DecisionExecutionContext as h, ProviderFailureReason as i, DecisionBatchResultV2 as l, DecisionEvaluateOptionsV2 as m, ProviderDecisionOutcome as n, DecisionBatch as o, DecisionEvaluateOptions as p, ProviderDecisionOutcomeV2 as r, DecisionBatchResult as s, DecisionProviderContextV2 as t, DecisionBatchV2 as u, DecisionEntry as v, JsonValue as x, DecisionQuestion as y };