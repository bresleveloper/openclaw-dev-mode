// extensions/codex/native-tool-policy.ts
const CODEX_NATIVE_TOOL_REQUIREMENTS = [
	"exec",
	"process",
	"read",
	"write",
	"edit",
	"apply_patch"
];
const CODEX_NATIVE_GOAL_DENY_NAMES = [
	"get_goal",
	"create_goal",
	"update_goal"
];
const CODEX_SAFE_DENY_NATIVE_FEATURES = new Map([
	["image_generate", ["image_generation"]],
	...CODEX_NATIVE_GOAL_DENY_NAMES.map((name) => [name, ["goals"]]),
	["plugins", ["tool_suggest", "recommended_plugins"]],
	["ask_user", ["default_mode_request_user_input"]],
	["web_search", [
		"standalone_web_search",
		"web_search_cached",
		"web_search_request"
	]]
]);
function deniesCodexNativeWebSearch(safeDeniedTools) {
	return safeDeniedTools?.includes("web_search") === true;
}
function deniesCodexNativeAskUser(safeDeniedTools) {
	return safeDeniedTools?.includes("ask_user") === true;
}
function buildCodexSafeDenyThreadConfigPatch(safeDeniedTools) {
	if (!safeDeniedTools?.length) return;
	const patch = {};
	if (safeDeniedTools.includes("image_generate")) patch["features.image_generation"] = false;
	if (deniesCodexNativeAskUser(safeDeniedTools)) {
		patch["features.default_mode_request_user_input"] = false;
		patch["tools.experimental_request_user_input.enabled"] = false;
	}
	if (deniesCodexNativeWebSearch(safeDeniedTools)) {
		patch.web_search = "disabled";
		patch["features.standalone_web_search"] = false;
		patch["features.web_search_cached"] = false;
		patch["features.web_search_request"] = false;
	}
	return Object.keys(patch).length > 0 ? patch : void 0;
}
function collectCodexSafeDenyRequiredDisabledFeatures(safeDeniedTools) {
	return [...new Set(safeDeniedTools?.flatMap((name) => CODEX_SAFE_DENY_NATIVE_FEATURES.get(name) ?? []))];
}
const CODEX_TOOL_POLICY_SAFE_DENY_NAMES = [
	"web_search",
	"web_fetch",
	"x_search",
	"code_execution",
	"memory_search",
	"memory_get",
	"intent",
	"memory_forget",
	"memory_recall",
	"memory_store",
	"wiki_apply",
	"wiki_get",
	"wiki_lint",
	"wiki_search",
	"wiki_status",
	"dashboard",
	"canvas",
	"show_widget",
	"screen",
	"theme",
	"terminal",
	"portal",
	"message",
	"automations",
	"gateway",
	"nodes",
	"mobile_ui",
	"presence",
	"computer",
	"plugins",
	"agents_list",
	"openclaw",
	"secrets",
	"github_identity_status",
	"github_publish",
	"suggest_task",
	"dismiss_task",
	"session_status",
	"progress_card",
	"ask_user",
	"skill_workshop",
	"skill_library",
	...CODEX_NATIVE_GOAL_DENY_NAMES,
	"image_generate",
	"music_generate",
	"video_generate",
	"tts",
	"agents_wait",
	"sessions",
	"sessions_send",
	"sessions_list",
	"sessions_history",
	"sessions_search",
	"sessions_spawn",
	"sessions_yield",
	"subagents",
	"conversations_list",
	"conversations_send",
	"conversations_turn"
];
export { CODEX_NATIVE_TOOL_REQUIREMENTS, CODEX_TOOL_POLICY_SAFE_DENY_NAMES, buildCodexSafeDenyThreadConfigPatch, collectCodexSafeDenyRequiredDisabledFeatures, deniesCodexNativeAskUser, deniesCodexNativeWebSearch };
