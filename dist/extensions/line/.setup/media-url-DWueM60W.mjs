import path from "node:path";
// extensions/line/src/media-url.ts
const LINE_HOSTED_MEDIA_PATH = "/line/media/";
function isHttpsUrl(value) {
	return typeof value === "string" && URL.parse(value)?.protocol === "https:";
}
function isLocalLineMediaSource(value) {
	return typeof value === "string" && (!URL.canParse(value) || value.startsWith("file:") || path.win32.isAbsolute(value));
}
export { isHttpsUrl as n, isLocalLineMediaSource as r, LINE_HOSTED_MEDIA_PATH as t };
