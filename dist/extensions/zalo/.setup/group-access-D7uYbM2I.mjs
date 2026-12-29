import { resolveOpenProviderRuntimeGroupPolicy as resolveZaloRuntimeGroupPolicy } from "openclaw/plugin-sdk/runtime-group-policy";
// extensions/zalo/src/group-access.ts
const ZALO_ALLOW_FROM_PREFIX_RE = /^(zalo|zl):/i;
function normalizeZaloAllowEntry(value) {
	return value.trim().replace(ZALO_ALLOW_FROM_PREFIX_RE, "").trim().toLowerCase();
}
const zaloIngressIdentity = {
	key: "zalo-user-id",
	authentication: "verified",
	normalize: normalizeZaloAllowEntry,
	sensitivity: "pii",
	entryIdPrefix: "zalo-entry"
};
export { zaloIngressIdentity as n, resolveZaloRuntimeGroupPolicy as t };
