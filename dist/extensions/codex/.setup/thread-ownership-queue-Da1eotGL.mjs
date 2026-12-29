import { resolveGlobalSingleton } from "openclaw/plugin-sdk/global-singleton";
import { KeyedAsyncQueue } from "openclaw/plugin-sdk/keyed-async-queue";
// extensions/codex/src/app-server/thread-ownership-queue.ts
const nativeThreadOwners = resolveGlobalSingleton(Symbol.for("openclaw.codexNativeThreadOwners"), () => new KeyedAsyncQueue());
function mutationQueue(namespace) {
	return async (id, run) => await nativeThreadOwners.enqueue(`${namespace}:${id}`, run);
}
const withCodexAppServerThreadMutation = mutationQueue("thread");
const withCodexConversationThreadActivity = mutationQueue("conversation");
export { withCodexConversationThreadActivity as n, withCodexAppServerThreadMutation as t };
