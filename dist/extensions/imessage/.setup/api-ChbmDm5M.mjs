import { n as createIMessagePluginBase, r as imessageSetupWizard } from "./channel-CtAcx9Ri.mjs";
import { s as imessageSetupContract } from "./setup-core-sBz2vTgx.mjs";
import "./accounts-B9QHOHWc.mjs";
import "./conversation-bindings-B3IJdCqK.mjs";
import "./targets-C7CIWJ0k.mjs";
import "./actions-D3a9jZIl.mjs";
import "./message-tool-api-wUX8NvAn.mjs";
import { createAllowedChatSenderMatcher as createAllowedChatSenderMatcher$1, parseChatAllowTargetPrefixes, parseChatTargetPrefixesOrThrow as parseChatTargetPrefixesOrThrow$1, resolveServicePrefixedAllowTarget, resolveServicePrefixedChatTarget as resolveServicePrefixedChatTarget$1, resolveServicePrefixedOrChatAllowTarget as resolveServicePrefixedOrChatAllowTarget$1, resolveServicePrefixedTarget } from "openclaw/plugin-sdk/channel-targets";
// extensions/imessage/src/channel.setup.ts
const imessageSetupPlugin = createIMessagePluginBase({
	setupWizard: imessageSetupWizard,
	setupContract: imessageSetupContract
});
export { resolveServicePrefixedChatTarget$1 as a, imessageSetupPlugin as c, resolveServicePrefixedAllowTarget as i, parseChatAllowTargetPrefixes as n, resolveServicePrefixedOrChatAllowTarget$1 as o, parseChatTargetPrefixesOrThrow$1 as r, resolveServicePrefixedTarget as s, createAllowedChatSenderMatcher$1 as t };
