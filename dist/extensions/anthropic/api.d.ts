import { Bb as CliBackendPlugin, ub as ProviderPlugin } from "../../config-contracts-BcohV1Cu.js";
import "../../provider-model-shared-Bzre47oW.js";
import { r as resolveAnthropicFastMode } from "../../provider-stream-shared-BWBNAwYw.js";
import { a as resolveAnthropicServiceTier, i as resolveAnthropicBetas, n as createAnthropicFastModeWrapper, o as wrapAnthropicProviderStream, r as createAnthropicServiceTierWrapper, t as createAnthropicBetaHeadersWrapper } from "../../stream-wrappers-BGOWdXDR.js";
export declare const CLAUDE_CLI_BACKEND_ID = "claude-cli";
export declare function isClaudeCliProvider(providerId: string): boolean;
export declare function buildAnthropicCliBackend(options?: {
  ensureDynamicSystemPromptSectionsSupport?: () => Promise<void>;
  supportsDynamicSystemPromptSections?: () => boolean;
}): CliBackendPlugin;
export declare function buildAnthropicProvider(): ProviderPlugin;
export { createAnthropicBetaHeadersWrapper, createAnthropicFastModeWrapper, createAnthropicServiceTierWrapper, resolveAnthropicBetas, resolveAnthropicFastMode, resolveAnthropicServiceTier, wrapAnthropicProviderStream };