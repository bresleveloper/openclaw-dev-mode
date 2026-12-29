import { buildProviderStreamFamilyHooks } from "openclaw/plugin-sdk/provider-stream-family";
// extensions/opencode/stream.ts
const responses = buildProviderStreamFamilyHooks("opencode-responses");
function wrapOpencodeProviderStream(ctx) {
	return responses.wrapStreamFn(ctx);
}
export { wrapOpencodeProviderStream };
