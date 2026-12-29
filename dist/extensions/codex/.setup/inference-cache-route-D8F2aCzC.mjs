import { createHash } from "node:crypto";
// extensions/codex/src/app-server/inference-cache-route.ts
const CACHE_ROUTE = /^\/c-([0-9a-f]{32})(?=\/|$)/;
const CACHE_SEGMENT = /^\/c-[0-9a-f]{32}$/;
function afterToken(url, pathStart) {
	const end = pathStart < 0 ? -1 : url.indexOf("/", pathStart + 1);
	return end < 0 ? url.length : end;
}
function handleTokenEnd(baseUrl) {
	return afterToken(baseUrl, baseUrl.indexOf("/", baseUrl.indexOf("//") + 2));
}
function withCacheRoute(baseUrl, cacheKey) {
	if (!cacheKey) return baseUrl;
	const at = handleTokenEnd(baseUrl);
	const digest = createHash("sha256").update(cacheKey).digest("hex").slice(0, 32);
	return baseUrl.slice(0, at) + "/c-" + digest + baseUrl.slice(at);
}
function isRouteBaseUrl(value, baseUrl) {
	if (typeof value !== "string") return false;
	if (value === baseUrl) return true;
	const at = handleTokenEnd(baseUrl);
	const tail = baseUrl.slice(at);
	return value.length === baseUrl.length + 35 && value.startsWith(baseUrl.slice(0, at)) && value.endsWith(tail) && CACHE_SEGMENT.test(value.slice(at, value.length - tail.length));
}
function splitCacheRoute(url, pathPrefix) {
	const at = afterToken(pathPrefix, 0);
	const match = url.startsWith(pathPrefix.slice(0, at)) ? CACHE_ROUTE.exec(url.slice(at)) : null;
	const path = match ? pathPrefix.slice(0, at) + url.slice(at + match[0].length) : void 0;
	if (match && path?.startsWith(pathPrefix + "/")) return {
		suffix: path.slice(pathPrefix.length),
		cacheRoute: match[1]
	};
	return url.startsWith(pathPrefix + "/") ? { suffix: url.slice(pathPrefix.length) } : void 0;
}
export { splitCacheRoute as n, withCacheRoute as r, isRouteBaseUrl as t };
