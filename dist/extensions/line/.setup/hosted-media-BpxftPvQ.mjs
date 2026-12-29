import { t as LINE_HOSTED_MEDIA_PATH } from "./media-url-DWueM60W.mjs";
import { t as getLineRuntime } from "./runtime-C9ldw-V4.mjs";
import { buildHostedOutboundMediaResponseHeaders, createHostedOutboundMediaStore } from "openclaw/plugin-sdk/outbound-media";
import { resolveExpiresAtMsFromDurationMs } from "openclaw/plugin-sdk/number-runtime";
import { safeEqualSecret } from "openclaw/plugin-sdk/security-runtime";
// extensions/line/src/hosted-media.ts
let hostedMediaStore;
let hostedMediaRuntime;
function getHostedMediaStore() {
	const runtime = getLineRuntime();
	if (hostedMediaStore && hostedMediaRuntime === runtime) return hostedMediaStore;
	hostedMediaStore = createHostedOutboundMediaStore({
		metadataStore: runtime.state.openKeyedStore({
			namespace: "hosted-outbound-media",
			maxEntries: 64,
			overflowPolicy: "reject-new"
		}),
		chunkStore: runtime.state.openKeyedStore({
			namespace: "hosted-outbound-media-chunks",
			maxEntries: 2048,
			overflowPolicy: "reject-new"
		}),
		ttlMs: 6e5,
		maxEntries: 64,
		maxChunkRows: 2048,
		maxTotalBytes: 67108864,
		overflowPolicy: "reject-new",
		resolveExpiresAtMs: resolveExpiresAtMsFromDurationMs
	});
	hostedMediaRuntime = runtime;
	return hostedMediaStore;
}
async function prepareHostedLineMedia(params) {
	return await getHostedMediaStore().prepareUrl({
		...params,
		routePath: LINE_HOSTED_MEDIA_PATH
	});
}
async function handleHostedLineMediaRequest(req, res) {
	const url = new URL(req.url ?? "/", "http://localhost");
	const id = url.pathname.slice(LINE_HOSTED_MEDIA_PATH.length);
	if (!url.pathname.startsWith("/line/media/") || !/^[a-f0-9]{24}$/.test(id)) {
		res.writeHead(404).end("Not Found");
		return;
	}
	if (req.method !== "GET" && req.method !== "HEAD") {
		res.writeHead(405, { Allow: "GET, HEAD" }).end("Method Not Allowed");
		return;
	}
	const store = getHostedMediaStore();
	const now = Date.now();
	const metadata = await store.readMetadata(id, now);
	if (!metadata || metadata.routePath !== "/line/media/" || !safeEqualSecret(url.searchParams.get("token"), metadata.token)) {
		res.writeHead(404).end("Not Found");
		return;
	}
	const entry = req.method === "GET" ? await store.read(id, now) : void 0;
	if (req.method === "GET" && !entry) {
		res.writeHead(404).end("Not Found");
		return;
	}
	res.writeHead(200, buildHostedOutboundMediaResponseHeaders(metadata));
	res.end(entry?.buffer);
}
export { handleHostedLineMediaRequest, prepareHostedLineMedia };
