import { registerAmazonBedrockPlugin } from "./register.sync.runtime.js";
import { definePluginEntry } from "openclaw/plugin-sdk/plugin-entry";
// extensions/amazon-bedrock/index.ts
var amazon_bedrock_default = definePluginEntry({
	id: "amazon-bedrock",
	name: "Amazon Bedrock Provider",
	description: "Bundled Amazon Bedrock provider policy plugin",
	register: registerAmazonBedrockPlugin
});
export { amazon_bedrock_default as default };
