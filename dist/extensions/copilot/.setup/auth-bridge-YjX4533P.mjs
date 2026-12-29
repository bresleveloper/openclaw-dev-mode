import { readNonEmptyStringPreservingWhitespace } from "openclaw/plugin-sdk/string-coerce-runtime";
import { createHash } from "node:crypto";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
// extensions/copilot/src/auth-bridge.ts
const COPILOT_TOKEN_PROFILE_ERROR = "[copilot-attempt] gitHubToken auth requires profileId+profileVersion (pool keying safety; per Q5/Q1 decisions)";
const COPILOT_DEFAULT_AGENT_ID = "copilot";
function sessionAuthFields(auth) {
	return auth.authMode === "gitHubToken" || auth.authMode === "byok" ? {
		authMode: auth.authMode,
		authProfileId: auth.authProfileId,
		authProfileVersion: auth.authProfileVersion
	} : { authMode: "useLoggedInUser" };
}
function sessionAuthMatches(stored, current) {
	if (stored.authMode !== current.authMode) return false;
	if (stored.authMode === "useLoggedInUser") return true;
	return stored.authProfileId === current.authProfileId && stored.authProfileVersion === current.authProfileVersion;
}
function createCopilotByokAuth(input) {
	return {
		...resolveCopilotAuth({
			agentId: input.agentId,
			agentDir: input.agentDir,
			copilotHome: input.copilotHome,
			auth: { useLoggedInUser: true }
		}),
		authMode: "byok",
		authProfileId: input.authProfileId?.trim() || "byok:resolved",
		authProfileVersion: input.authProfileVersion?.trim() || "byok:unfingerprinted"
	};
}
function resolveCopilotAuth(input) {
	const normalizedAgentId = (input.agentId ?? "").trim().toLowerCase();
	const agentId = /^[a-z0-9][a-z0-9_-]{0,63}$/.test(normalizedAgentId) ? normalizedAgentId : COPILOT_DEFAULT_AGENT_ID;
	const explicitHome = readNonEmptyStringPreservingWhitespace(input.copilotHome);
	const agentDir = readNonEmptyStringPreservingWhitespace(input.agentDir);
	let copilotHome;
	if (explicitHome) copilotHome = resolve(explicitHome);
	else if (agentDir) copilotHome = resolve(join(agentDir, "copilot"));
	else {
		const openClawHome = readNonEmptyStringPreservingWhitespace(process.env.OPENCLAW_HOME);
		const rootHome = openClawHome ? resolve(openClawHome) : homedir();
		copilotHome = resolve(join(rootHome, ".openclaw", "agents", agentId, "copilot"));
	}
	const explicitToken = readNonEmptyStringPreservingWhitespace(input.auth?.gitHubToken);
	const explicitProfileId = readNonEmptyStringPreservingWhitespace(input.auth?.profileId) ?? readNonEmptyStringPreservingWhitespace(input.authProfileId);
	const explicitProfileVersion = readNonEmptyStringPreservingWhitespace(input.auth?.profileVersion) ?? readNonEmptyStringPreservingWhitespace(input.profileVersion);
	if (input.auth?.useLoggedInUser === true) return {
		authMode: "useLoggedInUser",
		copilotHome,
		agentId
	};
	if (explicitToken) {
		if (!explicitProfileId || !explicitProfileVersion) throw new Error(COPILOT_TOKEN_PROFILE_ERROR);
		return {
			authMode: "gitHubToken",
			gitHubToken: explicitToken,
			authProfileId: explicitProfileId,
			authProfileVersion: explicitProfileVersion,
			copilotHome,
			agentId
		};
	}
	const contractToken = readNonEmptyStringPreservingWhitespace(input.resolvedApiKey);
	if (contractToken) return {
		authMode: "gitHubToken",
		gitHubToken: contractToken,
		authProfileId: readNonEmptyStringPreservingWhitespace(input.authProfileId) ?? "pi:resolved",
		authProfileVersion: tokenFingerprint(contractToken),
		copilotHome,
		agentId
	};
	const env = process.env;
	const candidates = [
		{
			name: "OPENCLAW_GITHUB_TOKEN",
			value: readNonEmptyStringPreservingWhitespace(env.OPENCLAW_GITHUB_TOKEN)
		},
		{
			name: "COPILOT_GITHUB_TOKEN",
			value: readNonEmptyStringPreservingWhitespace(env.COPILOT_GITHUB_TOKEN)
		},
		{
			name: "GH_TOKEN",
			value: readNonEmptyStringPreservingWhitespace(env.GH_TOKEN)
		},
		{
			name: "GITHUB_TOKEN",
			value: readNonEmptyStringPreservingWhitespace(env.GITHUB_TOKEN)
		}
	];
	for (const { name, value } of candidates) if (value) return {
		authMode: "gitHubToken",
		gitHubToken: value,
		authProfileId: `env:${name}`,
		authProfileVersion: tokenFingerprint(value),
		copilotHome,
		agentId
	};
	return {
		authMode: "useLoggedInUser",
		copilotHome,
		agentId
	};
}
function tokenFingerprint(token) {
	return `sha256:${createHash("sha256").update(token).digest("hex").slice(0, 12)}`;
}
export { tokenFingerprint as a, sessionAuthMatches as i, resolveCopilotAuth as n, sessionAuthFields as r, createCopilotByokAuth as t };
