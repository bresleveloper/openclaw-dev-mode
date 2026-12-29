import { S as ResolvedProviderAuth, h as DecisionExecutionContext, i as ProviderFailureReason, r as ProviderDecisionOutcomeV2, t as DecisionProviderContextV2 } from "../provider-context-D54mEaUR.js";
import { m as ModelRequestHeaders } from "../types-D14YIUEK.js";
import { t as ModelProviderRequestTransportOverrides } from "../provider-request-config.types-DvRbrDyG.js";
import "../types.models-Ddzi36YQ.js";
export type DecisionHttpUnavailable = Extract<ProviderDecisionOutcomeV2, {
  status: "unavailable";
}>;
export type DecisionHttpRoute<T> = {
  readonly provider: string;
  readonly baseUrl: string;
  readonly endpointPath: string;
  readonly body?: string;
  readonly authHeaders?: (apiKey: string) => ModelRequestHeaders;
  readonly requestHeaders?: ModelRequestHeaders;
  readonly decode: (payload: unknown) => T | DecisionHttpUnavailable;
  readonly statusReason?: (status: number) => ProviderFailureReason | undefined;
  readonly isBadRequestAuthenticationError?: (payload: unknown) => boolean;
  readonly maxResponseBytes?: number;
};
export type DecisionHttpExecution<T> = DecisionExecutionContext & DecisionHttpRoute<T> & {
  readonly auth: Readonly<Pick<ResolvedProviderAuth, "apiKey" | "mode">>;
  readonly headers?: ModelRequestHeaders | undefined;
  readonly request?: ModelProviderRequestTransportOverrides | undefined;
};
export declare function evaluateDecisionHttp<T = ProviderDecisionOutcomeV2>(context: DecisionProviderContextV2, route: DecisionHttpRoute<T>): Promise<T | DecisionHttpUnavailable>;
export declare function executeDecisionHttp<T = ProviderDecisionOutcomeV2>(execution: DecisionHttpExecution<T>): Promise<T | DecisionHttpUnavailable>;