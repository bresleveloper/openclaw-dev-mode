import { n as ModelProviderAuthMode, r as ModelProviderConfig } from "./types.models-Ddzi36YQ.js";
import { r as OpenClawConfig } from "./types.openclaw-aZt8pS9q.js";
import { t as SchemaContract } from "./schema-contract-CVY-c1S7.js";
import { d as SecretRef } from "./types.secrets-D0q6cnk5.js";
import "./types-DL8oiY2y.js";
import { m as ModelRequestHeaders } from "./types-D14YIUEK.js";
import { z } from "zod";
import { BigIntStats } from "node:fs";
type DatabaseFileIdentity = Readonly<{
  key: string;
  birthtime?: string;
}>;
type DatabasePathIdentity = DatabaseFileIdentity & Readonly<{
  canonicalPath: string;
}>;
type SqliteAdmissionDescriptors = {
  descriptor: number;
  racingDescriptor: Int32Array<SharedArrayBuffer>;
};
type AgentDatabaseFileExecutionIdentity = {
  kind: "file";
  physicalIdentity: string;
  birthtime?: string;
  incarnation: string;
  nativeLocation: string;
};
type AgentDatabaseExecutionFileIdentity = Pick<AgentDatabaseFileExecutionIdentity, "kind" | "physicalIdentity" | "birthtime" | "nativeLocation">;
declare const oauthCredentialMetadataSchema: z.ZodObject<{
  idToken: z.ZodOptional<z.ZodString>;
  clientId: z.ZodOptional<z.ZodString>;
  authorizationScope: z.ZodOptional<z.ZodString>;
  grantedScope: z.ZodOptional<z.ZodString>;
  enterpriseUrl: z.ZodOptional<z.ZodString>;
  projectId: z.ZodOptional<z.ZodString>;
  accountId: z.ZodOptional<z.ZodString>;
  chatgptPlanType: z.ZodOptional<z.ZodString>;
  subscriptionType: z.ZodOptional<z.ZodString>;
  rateLimitTier: z.ZodOptional<z.ZodString>;
  tokenEndpoint: z.ZodOptional<z.ZodString>;
  deviceAuthorizationEndpoint: z.ZodOptional<z.ZodString>;
  issuer: z.ZodOptional<z.ZodString>;
  authFlow: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
type OAuthCredentialMetadata = z.infer<typeof oauthCredentialMetadataSchema>;
declare const inlineAuthProfileCredentialSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
  provider: z.ZodString;
  email: z.ZodOptional<z.ZodString>;
  displayName: z.ZodOptional<z.ZodString>;
  copyToAgents: z.ZodOptional<z.ZodBoolean>;
  type: z.ZodLiteral<"api_key">;
  key: z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>, z.ZodString>;
  metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, z.core.$strict>, z.ZodObject<{
  provider: z.ZodString;
  email: z.ZodOptional<z.ZodString>;
  displayName: z.ZodOptional<z.ZodString>;
  copyToAgents: z.ZodOptional<z.ZodBoolean>;
  type: z.ZodLiteral<"token">;
  token: z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>, z.ZodString>;
  expires: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
  idToken: z.ZodOptional<z.ZodString>;
  clientId: z.ZodOptional<z.ZodString>;
  authorizationScope: z.ZodOptional<z.ZodString>;
  grantedScope: z.ZodOptional<z.ZodString>;
  enterpriseUrl: z.ZodOptional<z.ZodString>;
  projectId: z.ZodOptional<z.ZodString>;
  accountId: z.ZodOptional<z.ZodString>;
  chatgptPlanType: z.ZodOptional<z.ZodString>;
  subscriptionType: z.ZodOptional<z.ZodString>;
  rateLimitTier: z.ZodOptional<z.ZodString>;
  tokenEndpoint: z.ZodOptional<z.ZodString>;
  deviceAuthorizationEndpoint: z.ZodOptional<z.ZodString>;
  issuer: z.ZodOptional<z.ZodString>;
  authFlow: z.ZodOptional<z.ZodString>;
  provider: z.ZodString;
  email: z.ZodOptional<z.ZodString>;
  displayName: z.ZodOptional<z.ZodString>;
  copyToAgents: z.ZodOptional<z.ZodBoolean>;
  type: z.ZodLiteral<"oauth">;
  access: z.ZodString;
  refresh: z.ZodString;
  expires: z.ZodNumber;
  dpop: z.ZodOptional<z.ZodObject<{
    jwk: z.ZodObject<{
      kty: z.ZodLiteral<"EC">;
      crv: z.ZodLiteral<"P-256">;
      x: z.ZodString;
      y: z.ZodString;
      d: z.ZodString;
    }, z.core.$strict>;
    nonce: z.ZodOptional<z.ZodString>;
  }, z.core.$strict>>;
  refreshExpiresAt: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>], "type">;
declare const LEGACY_OAUTH_REF_SOURCE = "openclaw-credentials";
declare const LEGACY_OAUTH_REF_PROVIDER = "openai-codex";
type LegacyOAuthRef = {
  source: typeof LEGACY_OAUTH_REF_SOURCE;
  provider: typeof LEGACY_OAUTH_REF_PROVIDER;
  id: string;
};
type InlineAuthProfileCredential = z.infer<typeof inlineAuthProfileCredentialSchema>;
type SharedAuthStoreOwnership = {
  location: "legacy-main";
} | {
  location: "state-db";
};
type AuthProfileStoreOwner = {
  databasePath: string;
  databaseIdentity?: DatabasePathIdentity | AgentDatabaseExecutionFileIdentity;
  sharedDatabasePath: string;
  location: SharedAuthStoreOwnership["location"];
};
type PreparedAuthProfileStoreOwner = AuthProfileStoreOwner & {
  env: NodeJS.ProcessEnv;
};
type OAuthProvider = string;
type ApiKeyCredential = SchemaContract<Omit<Extract<InlineAuthProfileCredential, {
  type: "api_key";
}>, "key">> & {
  key?: string;
  keyRef?: SecretRef;
};
type TokenCredential = SchemaContract<Omit<Extract<InlineAuthProfileCredential, {
  type: "token";
}>, "token">> & {
  token?: string;
  tokenRef?: SecretRef;
};
type OAuthCredential = OAuthCredentialMetadata & SchemaContract<Omit<Extract<InlineAuthProfileCredential, {
  type: "oauth";
}>, keyof OAuthCredentialMetadata>> & {
  oauthRef?: LegacyOAuthRef;
};
type SavedSetupCredential = {
  apiKeyHeader?: true;
  agentRuntimeId?: string;
  replacement: boolean;
  modelRef: string;
  configJson: string;
  authChoice?: string;
  pluginId?: string;
};
type AuthProfileCredential = (ApiKeyCredential | TokenCredential | OAuthCredential) & {
  setup?: SavedSetupCredential;
};
type AuthProfileFailureReason = "auth" | "auth_permanent" | "format" | "overloaded" | "rate_limit" | "billing" | "timeout" | "model_not_found" | "session_expired" | "empty_response" | "no_error_details" | "unclassified" | "unknown";
type AuthProfileCooldownClassification = "wham_token_expired" | "wham_account_dead";
type AuthProfileBlockedReason = "subscription_limit";
type AuthProfileBlockedSource = "codex_rate_limits" | "wham";
type ProviderRateLimitReset = {
  at: number;
  model?: string;
  sharedUntil?: number;
};
type ModelCooldown = {
  model: string;
  at: number;
  reason: "rate_limit" | "timeout" | "model_not_found";
  reset?: ProviderRateLimitReset;
};
type ProfileUsageStats = {
  signInRejected?: true;
  lastUsed?: number;
  lastInheritedUse?: number;
  blockedUntil?: number;
  blockedReason?: AuthProfileBlockedReason;
  blockedSource?: AuthProfileBlockedSource;
  blockedModel?: string;
  blockedScope?: "model";
  cooldownUntil?: number;
  cooldownReason?: AuthProfileFailureReason;
  cooldownClassification?: AuthProfileCooldownClassification;
  cooldownModel?: string;
  rateLimitReset?: ProviderRateLimitReset;
  otherModelCooldowns?: ModelCooldown[];
  disabledUntil?: number;
  disabledReason?: AuthProfileFailureReason;
  errorCount?: number;
  failureCounts?: Partial<Record<Exclude<AuthProfileFailureReason, "rate_limit">, number>>;
  lastFailureAt?: number;
  lastRateLimitAt?: number;
  lastProbeAt?: number;
};
type AuthProfileState = {
  order?: Record<string, string[]>;
  lastGood?: Record<string, string>;
  usageStats?: Record<string, ProfileUsageStats>;
};
type AuthProfileSecretsStore = {
  version: number;
  profiles: Record<string, AuthProfileCredential>;
};
type AuthProfileStore = AuthProfileSecretsStore & AuthProfileState & {
  runtimePersistedProfileIds?: string[];
  runtimeExternalProfileIds?: string[];
  runtimeExternalProfileIdsAuthoritative?: boolean;
};
type AuthProfileCredentialSource = {
  readonly databasePath: string;
  readonly provider: string;
};
type RuntimeAuthProfileStore = AuthProfileStore & {
  runtimeCredentialSources?: Record<string, AuthProfileCredentialSource>;
  runtimeLocalProfileIds?: string[];
  runtimeHasLocalOAuthProfiles?: boolean;
  runtimeLocalOrderProviderIds?: string[];
  runtimeInheritsMainState?: boolean;
};
type ProviderResolveSyntheticAuthContext = {
  config?: OpenClawConfig;
  provider: string;
  providerConfig?: ModelProviderConfig;
};
type ProviderNativeAuthDisplay = {
  kind: "subscription" | "api" | "native";
  plan?: string;
};
type ProviderSyntheticAuthResult = {
  apiKey: string;
  source: string;
  mode: Exclude<ModelProviderAuthMode, "aws-sdk" | "none" | "native-command">;
  expiresAt?: number;
  nativeAuth?: {
    runtime: string;
    mode: "api-key" | "oauth" | "token";
    display?: ProviderNativeAuthDisplay;
  };
};
type ProviderResolveExternalAuthProfilesContext = {
  config?: OpenClawConfig;
  agentDir?: string;
  workspaceDir?: string;
  env: NodeJS.ProcessEnv;
  store: AuthProfileStore;
};
type ProviderExternalAuthProfile = {
  profileId: string;
  credential: OAuthCredential;
  persistence?: "runtime-only" | "persisted";
};
type ProviderRequestAuthOverride = {
  mode: "provider-default";
} | {
  mode: "authorization-bearer";
  token: string;
} | {
  mode: "header";
  headerName: string;
  value: string;
  prefix?: string;
};
type ProviderRequestTlsOverride = {
  ca?: string;
  cert?: string;
  key?: string;
  passphrase?: string;
  serverName?: string;
  insecureSkipVerify?: boolean;
};
type ProviderRequestProxyOverride = {
  mode: "env-proxy";
  tls?: ProviderRequestTlsOverride;
} | {
  mode: "explicit-proxy";
  url: string;
  tls?: ProviderRequestTlsOverride;
};
type ProviderRequestTransportOverrides = {
  headers?: ModelRequestHeaders;
  auth?: ProviderRequestAuthOverride;
  proxy?: ProviderRequestProxyOverride;
  tls?: ProviderRequestTlsOverride;
};
type ModelProviderRequestTransportOverrides = ProviderRequestTransportOverrides & {
  allowPrivateNetwork?: boolean;
};
export { SqliteAdmissionDescriptors as C, DatabasePathIdentity as S, PreparedAuthProfileStoreOwner as _, ProviderResolveExternalAuthProfilesContext as a, AgentDatabaseExecutionFileIdentity as b, ApiKeyCredential as c, AuthProfileCredentialSource as d, AuthProfileFailureReason as f, OAuthProvider as g, OAuthCredential as h, ProviderNativeAuthDisplay as i, AuthProfileBlockedSource as l, AuthProfileStoreOwner as m, ProviderRequestTransportOverrides as n, ProviderResolveSyntheticAuthContext as o, AuthProfileStore as p, ProviderExternalAuthProfile as r, ProviderSyntheticAuthResult as s, ModelProviderRequestTransportOverrides as t, AuthProfileCredential as u, ProfileUsageStats as v, DatabaseFileIdentity as x, RuntimeAuthProfileStore as y };