import { t as LINE_HOSTED_MEDIA_PATH } from "./.setup/media-url-DWueM60W.mjs";
import { defineBundledChannelEntry } from "openclaw/plugin-sdk/channel-entry-contract";
// extensions/line/index.ts
var line_default = defineBundledChannelEntry({
	id: "line",
	name: "LINE",
	description: "LINE Messaging API channel plugin",
	importMetaUrl: import.meta.url,
	plugin: {
		specifier: "./channel-plugin-api.js",
		exportName: "linePlugin"
	},
	runtime: {
		specifier: "./runtime-api.js",
		exportName: "setLineRuntime"
	},
	registerFull(api) {
		api.registerHttpRoute({
			path: LINE_HOSTED_MEDIA_PATH,
			auth: "plugin",
			match: "prefix",
			handler: async (req, res) => {
				const { handleHostedLineMediaRequest } = await import("./.setup/hosted-media-BpxftPvQ.mjs");
				await handleHostedLineMediaRequest(req, res);
			}
		});
		api.registerCommand({
			name: "card",
			description: "Send a rich card message.",
			channels: ["line"],
			acceptsArgs: true,
			requireAuth: false,
			async handler(ctx) {
				const { handleLineCardCommand } = await import("./.setup/card-command-dBxzhUdF.mjs");
				return await handleLineCardCommand(ctx.args);
			}
		});
	}
});
export { line_default as default };
