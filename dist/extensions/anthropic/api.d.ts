import { Qb as ProviderPlugin, lx as CliBackendPlugin } from "../../config-contracts-BcsHtjyP.js";
import "../../provider-model-shared-DetBoEKq.js";
import { a as resolveAnthropicFastMode, i as resolveAnthropicBetas, n as createAnthropicFastModeWrapper, o as resolveAnthropicServiceTier, r as createAnthropicServiceTierWrapper, s as wrapAnthropicProviderStream, t as createAnthropicBetaHeadersWrapper } from "../../stream-wrappers-BPaxjT7V.js";
export declare const CLAUDE_CLI_BACKEND_ID = "claude-cli";
export declare function isClaudeCliProvider(providerId: string): boolean;
export declare function buildAnthropicCliBackend(options?: {
  ensureDynamicSystemPromptSectionsSupport?: () => Promise<void>;
  supportsDynamicSystemPromptSections?: () => boolean;
}): CliBackendPlugin;
export declare function buildAnthropicProvider(): ProviderPlugin;
export { createAnthropicBetaHeadersWrapper, createAnthropicFastModeWrapper, createAnthropicServiceTierWrapper, resolveAnthropicBetas, resolveAnthropicFastMode, resolveAnthropicServiceTier, wrapAnthropicProviderStream };