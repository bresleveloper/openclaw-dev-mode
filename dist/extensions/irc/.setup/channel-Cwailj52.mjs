import { t as IrcChannelConfigSchema } from "./config-schema-DJEpAjC9.mjs";
import { n as collectRuntimeConfigAssignments, r as secretTargetRegistryEntries } from "./secret-contract-0Ccz8X9F.mjs";
import { n as getOptionalIrcRuntime } from "./runtime-CsdAoZex.mjs";
import { createAccountListHelpers, describeAccountSnapshot } from "openclaw/plugin-sdk/account-helpers";
import { DEFAULT_ACCOUNT_ID, normalizeAccountId } from "openclaw/plugin-sdk/account-id";
import { formatNormalizedAllowFromEntries } from "openclaw/plugin-sdk/allow-from";
import { adaptScopedAccountAccessor, createScopedChannelConfigAdapter, createScopedDmSecurityResolver } from "openclaw/plugin-sdk/channel-config-helpers";
import { buildChannelOutboundSessionRoute, createChatChannelPlugin, parseOptionalDelimitedEntries } from "openclaw/plugin-sdk/channel-core";
import { defineStableChannelIngressIdentity, identityEntryAuthenticationClassifier } from "openclaw/plugin-sdk/channel-ingress-runtime";
import { createAccountStatusSink, createMessageReceiptFromOutboundResults, createReplyToFanout, defineChannelMessageAdapter, runPassiveAccountLifecycle, sanitizeForPlainText } from "openclaw/plugin-sdk/channel-outbound";
import { buildMutableAllowEntryDetector, collectStandardAllowlistLists, createAllowlistProviderOpenWarningCollector, createConditionalWarningCollector, createDangerousNameMatchingMutableAllowlistWarningCollector, resolveScopeKeyCaseInsensitive, resolveScopeRequireMention, resolveScopeToolsPolicy } from "openclaw/plugin-sdk/channel-policy";
import { attachChannelToResult } from "openclaw/plugin-sdk/channel-send-result";
import { PAIRING_APPROVED_MESSAGE } from "openclaw/plugin-sdk/channel-status";
import { createChannelDirectoryAdapter, createResolvedDirectoryEntriesLister } from "openclaw/plugin-sdk/directory-runtime";
import { buildProbeChannelStatusSummary, createComputedAccountStatusAdapter, createDefaultChannelRuntimeState } from "openclaw/plugin-sdk/status-helpers";
import { resolveAccountWithDefaultFallback } from "openclaw/plugin-sdk/account-core";
import { parseTcpPort } from "openclaw/plugin-sdk/number-runtime";
import { isTruthyEnvValue } from "openclaw/plugin-sdk/runtime-env";
import { tryReadSecretFileSync } from "openclaw/plugin-sdk/secret-file-runtime";
import { resolveSecretInputString } from "openclaw/plugin-sdk/secret-input";
import { normalizeLowercaseStringOrEmpty, normalizeOptionalLowercaseString, normalizeOptionalString, normalizeStringEntries, normalizeStringifiedOptionalString, uniqueStrings } from "openclaw/plugin-sdk/string-coerce-runtime";
import { containsAsciiControlCharacter as hasIrcControlChars } from "openclaw/plugin-sdk/string-normalization-runtime";
import { chunkTextForOutbound, convertMarkdownTables, sanitizeAssistantVisibleText, stripMarkdown } from "openclaw/plugin-sdk/text-chunking";
import net from "node:net";
import tls from "node:tls";
import { createChannelPartialDeliveryError, isChannelPartialDeliveryError } from "openclaw/plugin-sdk/channel-inbound";
import { createDeferred } from "openclaw/plugin-sdk/extension-shared";
import { captureEffectAuthority } from "openclaw/plugin-sdk/fetch-runtime";
import { withTimeout } from "openclaw/plugin-sdk/security-runtime";
import { assertSecretOwnerAvailable } from "openclaw/plugin-sdk/channel-secret-owner-runtime";
import { randomUUID } from "node:crypto";
import { resolveMarkdownTableMode } from "openclaw/plugin-sdk/markdown-table-runtime";
import { requireRuntimeConfig } from "openclaw/plugin-sdk/plugin-config-runtime";
import { defineChannelSetupContract } from "openclaw/plugin-sdk/channel-setup";
import { DEFAULT_ACCOUNT_ID as DEFAULT_ACCOUNT_ID$1, normalizeAccountId as normalizeAccountId$1 } from "openclaw/plugin-sdk/routing";
import { applyAccountNameToChannelSection, createAllowFromSection, createPromptParsedAllowFromForAccount, createSetupInputPresenceValidator, createSetupTranslator, createStandardChannelSetupStatus, createTopLevelChannelAllowFromSetter, createTopLevelChannelDmPolicySetter, formatDocsLink, patchScopedAccountConfig, setSetupChannelEnabled, splitSetupEntries } from "openclaw/plugin-sdk/setup";
// extensions/irc/src/accounts.ts
const { listAccountIds: listIrcAccountIds, resolveDefaultAccountId: resolveDefaultIrcAccountId, resolveAccountConfig: mergeIrcAccountConfig } = createAccountListHelpers("irc", {
	normalizeAccountId,
	omitKeys: ["defaultAccount"],
	nestedObjectKeys: ["nickserv"],
	hasImplicitDefaultAccount: (cfg) => Boolean((cfg.channels?.irc?.host?.trim() || process.env.IRC_HOST?.trim()) && (cfg.channels?.irc?.nick?.trim() || process.env.IRC_NICK?.trim()))
});
function resolvePassword(accountId, merged) {
	const configPassword = resolveSecretInputString({
		value: merged.password,
		path: `channels.irc.accounts.${accountId}.password`,
		mode: "inspect"
	});
	if (configPassword.status === "configured_unavailable") return {
		password: "",
		source: "config",
		unavailable: true
	};
	if (accountId === DEFAULT_ACCOUNT_ID) {
		const envPassword = process.env.IRC_PASSWORD?.trim();
		if (envPassword) return {
			password: envPassword,
			source: "env"
		};
	}
	if (merged.passwordFile?.trim()) {
		let diagnostic;
		const password = tryReadSecretFileSync(merged.passwordFile, "IRC password file", {
			rejectSymlink: true,
			credentialDiagnostic: {
				configPath: `channels.irc.accounts.${accountId}.passwordFile`,
				report: (value) => {
					diagnostic = value;
				}
			}
		});
		if (password) return {
			password,
			source: "passwordFile"
		};
		return {
			password: "",
			source: "passwordFile",
			diagnostic
		};
	}
	if (configPassword.status === "available") return {
		password: configPassword.value,
		source: "config"
	};
	return {
		password: "",
		source: "none"
	};
}
function resolveNickServConfig(accountId, nickserv) {
	const base = nickserv ?? {};
	const configPassword = resolveSecretInputString({
		value: base.password,
		path: `channels.irc.accounts.${accountId}.nickserv.password`,
		mode: "inspect"
	});
	const unavailable = Boolean(configPassword.ref);
	const envPassword = accountId === DEFAULT_ACCOUNT_ID ? process.env.IRC_NICKSERV_PASSWORD?.trim() : void 0;
	const envRegisterEmail = accountId === DEFAULT_ACCOUNT_ID ? process.env.IRC_NICKSERV_REGISTER_EMAIL?.trim() : void 0;
	const passwordFile = base.passwordFile?.trim();
	let resolvedPassword;
	let diagnostic;
	if (!unavailable) {
		resolvedPassword = configPassword.value || envPassword;
		if (!resolvedPassword && passwordFile) resolvedPassword = tryReadSecretFileSync(passwordFile, "IRC NickServ password file", {
			rejectSymlink: true,
			credentialDiagnostic: {
				configPath: `channels.irc.accounts.${accountId}.nickserv.passwordFile`,
				report: (value) => {
					diagnostic = value;
				}
			}
		});
	}
	return {
		config: {
			...base,
			service: normalizeOptionalString(base.service),
			passwordFile: passwordFile || void 0,
			password: resolvedPassword || void 0,
			registerEmail: base.registerEmail?.trim() || envRegisterEmail || void 0
		},
		diagnostic,
		unavailable: base.enabled !== false && unavailable
	};
}
function resolveIrcAccount(params) {
	const baseEnabled = params.cfg.channels?.irc?.enabled !== false;
	const resolve = (accountId) => {
		const merged = mergeIrcAccountConfig(params.cfg, accountId);
		const accountEnabled = merged.enabled !== false;
		const enabled = baseEnabled && accountEnabled;
		const tls = typeof merged.tls === "boolean" ? merged.tls : accountId === DEFAULT_ACCOUNT_ID && process.env.IRC_TLS ? isTruthyEnvValue(process.env.IRC_TLS) : true;
		const envPort = accountId === DEFAULT_ACCOUNT_ID ? parseTcpPort(process.env.IRC_PORT) : void 0;
		const port = merged.port ?? envPort ?? (tls ? 6697 : 6667);
		const envChannels = accountId === DEFAULT_ACCOUNT_ID ? parseOptionalDelimitedEntries(process.env.IRC_CHANNELS) : void 0;
		const host = merged.host?.trim() || (accountId === DEFAULT_ACCOUNT_ID ? process.env.IRC_HOST?.trim() : "") || "";
		const nick = merged.nick?.trim() || (accountId === DEFAULT_ACCOUNT_ID ? process.env.IRC_NICK?.trim() : "") || "";
		const username = merged.username?.trim() || (accountId === DEFAULT_ACCOUNT_ID ? process.env.IRC_USERNAME?.trim() : "") || nick || "openclaw";
		const realname = merged.realname?.trim() || (accountId === DEFAULT_ACCOUNT_ID ? process.env.IRC_REALNAME?.trim() : "") || "OpenClaw";
		const passwordResolution = resolvePassword(accountId, merged);
		const nickservResolution = resolveNickServConfig(accountId, merged.nickserv);
		const diagnostics = [passwordResolution.diagnostic, nickservResolution.diagnostic].filter((diagnostic) => Boolean(diagnostic));
		const config = {
			...merged,
			channels: merged.channels ?? envChannels,
			tls,
			port,
			host,
			nick,
			username,
			realname,
			nickserv: nickservResolution.config
		};
		return {
			accountId,
			enabled,
			name: normalizeOptionalString(merged.name),
			configured: Boolean(host && nick),
			host,
			port,
			tls,
			nick,
			username,
			realname,
			password: passwordResolution.password,
			passwordSource: passwordResolution.source,
			tokenStatus: diagnostics.length > 0 || passwordResolution.unavailable || nickservResolution.unavailable ? "configured_unavailable" : passwordResolution.password || nickservResolution.config.password ? "available" : "missing",
			...diagnostics.length > 0 ? { credentialDiagnostics: diagnostics } : {},
			config
		};
	};
	return resolveAccountWithDefaultFallback({
		accountId: params.accountId,
		normalizeAccountId,
		resolvePrimary: resolve,
		hasCredential: (account) => account.configured,
		resolveDefaultAccountId: () => resolveDefaultIrcAccountId(params.cfg)
	});
}
function listEnabledIrcAccounts(cfg) {
	return listIrcAccountIds(cfg).map((accountId) => resolveIrcAccount({
		cfg,
		accountId
	})).filter((account) => account.enabled);
}
// extensions/irc/src/control-chars.ts
function isIrcControlChar(charCode) {
	return charCode <= 31 || charCode === 127;
}
function stripIrcControlChars(value) {
	let out = "";
	for (const char of value) if (!isIrcControlChar(char.charCodeAt(0))) out += char;
	return out;
}
// extensions/irc/src/normalize.ts
const IRC_TARGET_PATTERN$1 = /^[^\s:]+$/u;
function isChannelTarget(target) {
	return target.startsWith("#") || target.startsWith("&");
}
function normalizeIrcMessagingTarget(raw) {
	const trimmed = raw.trim();
	if (!trimmed) return;
	let target = trimmed;
	if (normalizeLowercaseStringOrEmpty(target).startsWith("irc:")) target = target.slice(4).trim();
	if (normalizeLowercaseStringOrEmpty(target).startsWith("channel:")) {
		target = target.slice(8).trim();
		if (!target.startsWith("#") && !target.startsWith("&")) target = `#${target}`;
	}
	if (normalizeLowercaseStringOrEmpty(target).startsWith("user:")) target = target.slice(5).trim();
	if (!target || !looksLikeIrcTargetId(target)) return;
	return target;
}
function resolveIrcOutboundSessionRoute(params) {
	const target = normalizeIrcMessagingTarget(params.target);
	if (!target) return null;
	const chatType = isChannelTarget(target) ? "group" : "direct";
	return buildChannelOutboundSessionRoute({
		cfg: params.cfg,
		agentId: params.agentId,
		channel: "irc",
		accountId: params.accountId,
		recipientSessionExact: chatType === "direct" ? "direct-alias" : false,
		peer: {
			kind: chatType,
			id: target
		},
		chatType,
		from: `irc:${target}`,
		to: target
	});
}
function looksLikeIrcTargetId(raw) {
	const trimmed = raw.trim();
	if (!trimmed) return false;
	if (hasIrcControlChars(trimmed)) return false;
	return IRC_TARGET_PATTERN$1.test(trimmed);
}
function normalizeIrcAllowEntry(raw) {
	let value = normalizeLowercaseStringOrEmpty(raw);
	if (!value) return "";
	if (value.startsWith("irc:")) value = value.slice(4);
	if (value.startsWith("user:")) value = value.slice(5);
	return value.trim();
}
const ircIngressIdentity = defineStableChannelIngressIdentity({
	key: "irc-id",
	authentication: "asserted",
	normalizeEntry: normalizeIrcStableEntry,
	normalizeSubject: normalizeLowercaseStringOrEmpty,
	sensitivity: "pii",
	aliases: [
		{
			key: "irc-id-nick-user",
			kind: "stable-id",
			normalizeEntry: normalizeIrcNickUserEntry,
			normalizeSubject: normalizeLowercaseStringOrEmpty,
			authentication: "mutable",
			sensitivity: "pii"
		},
		{
			key: "irc-id-nick-host",
			kind: "stable-id",
			authentication: "asserted",
			normalizeEntry: normalizeIrcNickHostEntry,
			normalizeSubject: normalizeLowercaseStringOrEmpty,
			sensitivity: "pii"
		},
		{
			key: "irc-nick",
			kind: "plugin:irc-nick",
			normalizeEntry: normalizeIrcNickEntry,
			normalizeSubject: normalizeLowercaseStringOrEmpty,
			authentication: "mutable",
			sensitivity: "pii"
		}
	],
	isWildcardEntry: (entry) => normalizeIrcAllowEntry(entry) === "*",
	resolveEntryId: ({ entryIndex, fieldKey }) => `irc-entry-${entryIndex + 1}:${fieldKey === "irc-nick" ? "nick" : "id"}`
});
function isBareNick(value) {
	return !value.includes("!") && !value.includes("@");
}
function hasVerifiedHost(value) {
	return value.includes("@");
}
function isHostlessNickUser(value) {
	return value.includes("!") && !value.includes("@");
}
function normalizeIrcStableEntry(value) {
	const normalized = normalizeIrcAllowEntry(value);
	if (!normalized.includes("!") || !hasVerifiedHost(normalized)) return null;
	return normalized;
}
function normalizeIrcNickHostEntry(value) {
	const normalized = normalizeIrcAllowEntry(value);
	return !normalized.includes("!") && hasVerifiedHost(normalized) ? normalized : null;
}
function normalizeIrcNickUserEntry(value) {
	const normalized = normalizeIrcAllowEntry(value);
	if (!isHostlessNickUser(normalized)) return null;
	return normalized;
}
function normalizeIrcNickEntry(value) {
	const normalized = normalizeIrcAllowEntry(value);
	if (!normalized || normalized === "*" || !isBareNick(normalized)) return null;
	return normalized;
}
function createIrcIngressSubject(message) {
	const nick = normalizeLowercaseStringOrEmpty(message.senderNick);
	const user = normalizeOptionalLowercaseString(message.senderUser);
	const host = normalizeOptionalLowercaseString(message.senderHost);
	const candidates = [
		nick,
		nick && user ? `${nick}!${user}` : "",
		nick && host ? `${nick}@${host}` : "",
		nick && user && host ? `${nick}!${user}@${host}` : ""
	];
	return {
		stableId: candidates.findLast(hasVerifiedHost) ?? nick,
		aliases: {
			"irc-id-nick-user": candidates.find((candidate) => isHostlessNickUser(candidate)),
			"irc-id-nick-host": candidates.find((candidate) => hasVerifiedHost(candidate) && !candidate.includes("!")),
			"irc-nick": nick
		}
	};
}
// extensions/irc/src/outbound-base.ts
function sanitizeIrcAssistantText(text) {
	return sanitizeForPlainText(sanitizeAssistantVisibleText(text));
}
const ircOutboundBaseAdapter = {
	deliveryMode: "direct",
	chunker: chunkTextForOutbound,
	chunkerMode: "markdown",
	textChunkLimit: 350,
	sanitizeText: ({ text }) => sanitizeIrcAssistantText(text)
};
// extensions/irc/src/policy.ts
const definedToolsBySenderCache = /* @__PURE__ */ new WeakMap();
function definedToolsBySender(toolsBySender) {
	if (!toolsBySender) return;
	let defined = definedToolsBySenderCache.get(toolsBySender);
	if (!defined) {
		defined = {};
		for (const [key, policy] of Object.entries(toolsBySender)) if (policy) defined[key] = policy;
		definedToolsBySenderCache.set(toolsBySender, defined);
	}
	return defined;
}
function resolveIrcGroupScope(params) {
	const { "*": wildcard, ...groups } = params.groups ?? {};
	const project = (entry) => ({
		requireMention: entry.requireMention,
		tools: entry.tools,
		toolsBySender: definedToolsBySender(entry.toolsBySender)
	});
	const tree = {
		defaults: wildcard ? project(wildcard) : void 0,
		scopes: Object.fromEntries(Object.entries(groups).map(([key, entry]) => [key, project(entry)]))
	};
	const key = resolveScopeKeyCaseInsensitive(tree, params.target);
	return {
		tree,
		path: key ? [key] : []
	};
}
function resolveIrcGroupMatch(params) {
	const { path } = resolveIrcGroupScope(params);
	const key = path[0];
	const groupConfig = key ? params.groups?.[key] : void 0;
	const wildcardConfig = params.groups?.["*"];
	return {
		allowed: Boolean(groupConfig ?? wildcardConfig),
		groupConfig,
		wildcardConfig,
		hasConfiguredGroups: Object.keys(params.groups ?? {}).length > 0
	};
}
function resolveIrcGroupRequireMention(params) {
	const { tree, path } = resolveIrcGroupScope(params);
	return resolveScopeRequireMention({
		tree,
		path
	});
}
function resolveIrcGroupToolPolicy(params) {
	const { tree, path } = resolveIrcGroupScope(params);
	return resolveScopeToolsPolicy({
		tree,
		path,
		messageProvider: "irc",
		senderPolicyMode: params.senderPolicyMode,
		senderId: params.senderId,
		senderName: params.senderName,
		senderUsername: params.senderUsername,
		senderE164: params.senderE164
	});
}
// packages/normalization-core/src/utf16-slice.ts
function isHighSurrogate(codeUnit) {
	return codeUnit >= 55296 && codeUnit <= 56319;
}
function isLowSurrogate(codeUnit) {
	return codeUnit >= 56320 && codeUnit <= 57343;
}
function avoidTrailingHighSurrogateBreak(text, start, end) {
	if (end <= start || end >= text.length || !isHighSurrogate(text.charCodeAt(end - 1)) || !isLowSurrogate(text.charCodeAt(end))) return end;
	const adjusted = end - 1;
	return adjusted > start ? adjusted : end + 1;
}
// packages/normalization-core/src/grapheme.ts
let graphemeSegmenter;
function getGraphemeSegmenter() {
	graphemeSegmenter ??= new Intl.Segmenter(void 0, { granularity: "grapheme" });
	return graphemeSegmenter;
}
function findGraphemeChunkEnd(text, start, maxEnd, preferredEnd = maxEnd, allowPartial = true) {
	return graphemeChunkEndFinder(text, false)(start, maxEnd, preferredEnd, allowPartial);
}
function indexGraphemeBoundaries(text) {
	const starts = new Uint32Array(Math.ceil(text.length / 32));
	for (const { index } of getGraphemeSegmenter().segment(text)) {
		const word = Math.floor(index / 32);
		starts[word] = (starts[word] ?? 0) | 1 << index % 32;
	}
	const preceding = new Uint32Array(starts.length);
	let last = 0;
	for (const [word, bits] of starts.entries()) {
		preceding[word] = last;
		if (bits !== 0) last = word * 32 + 31 - Math.clz32(bits);
	}
	return (offset) => {
		const word = Math.floor(offset / 32);
		const throughOffset = 4294967295 >>> 31 - (offset & 31);
		const bits = (starts[word] ?? 0) & throughOffset;
		return bits === 0 ? preceding[word] ?? 0 : word * 32 + 31 - Math.clz32(bits);
	};
}
function graphemeChunkEndFinder(text, reuse) {
	let lastBoundary = 0;
	let indexed;
	return (start, maxEnd, preferredEnd = maxEnd, allowPartial = true) => {
		const hardEnd = Math.min(maxEnd, text.length);
		if (hardEnd <= start) return start;
		const preferred = Number.isInteger(preferredEnd) && preferredEnd > start && preferredEnd <= hardEnd ? preferredEnd : hardEnd;
		if (preferred === text.length) return preferred;
		const before = text.charCodeAt(preferred - 1);
		const after = text.charCodeAt(preferred);
		if (Number.isInteger(preferred) && before <= 127 && after <= 127 && !(before === 13 && after === 10)) {
			lastBoundary = preferred;
			return preferred;
		}
		const from = start === 0 ? 0 : lastBoundary ?? 0;
		if (reuse && start !== 0 && (lastBoundary === void 0 || from > start || start - from > hardEnd - start)) indexed ??= indexGraphemeBoundaries(text);
		const segments = indexed ? void 0 : getGraphemeSegmenter().segment(text.slice(from, hardEnd + 2));
		const boundaryAt = indexed ?? ((position) => from + (segments?.containing(position - from)?.index ?? position - from));
		let end = boundaryAt(preferred);
		if (end <= start && preferred < hardEnd) end = hardEnd === text.length ? hardEnd : boundaryAt(hardEnd);
		if (end > start) {
			lastBoundary = end;
			return end;
		}
		if (allowPartial) {
			lastBoundary = void 0;
			return avoidTrailingHighSurrogateBreak(text, start, hardEnd);
		}
		return start;
	};
}
// extensions/irc/src/protocol.ts
const IRC_TARGET_PATTERN = /^[^\s:]+$/u;
function parseIrcLine(line) {
	const raw = line.replace(/[\r\n]+/g, "").trim();
	if (!raw) return null;
	let cursor = raw;
	let prefix;
	if (cursor.startsWith(":")) {
		const idx = cursor.indexOf(" ");
		if (idx <= 1) return null;
		prefix = cursor.slice(1, idx);
		cursor = cursor.slice(idx + 1).trimStart();
	}
	if (!cursor) return null;
	const firstSpace = cursor.indexOf(" ");
	const command = (firstSpace === -1 ? cursor : cursor.slice(0, firstSpace)).trim();
	cursor = firstSpace === -1 ? "" : cursor.slice(firstSpace + 1);
	const params = [];
	let trailing;
	while (cursor.length > 0) {
		cursor = cursor.trimStart();
		if (!cursor) break;
		if (cursor.startsWith(":")) {
			trailing = cursor.slice(1);
			break;
		}
		const spaceIdx = cursor.indexOf(" ");
		if (spaceIdx === -1) {
			params.push(cursor);
			break;
		}
		params.push(cursor.slice(0, spaceIdx));
		cursor = cursor.slice(spaceIdx + 1);
	}
	return {
		prefix,
		command: command.toUpperCase(),
		params,
		trailing
	};
}
function parseIrcPrefix(prefix) {
	if (!prefix) return {};
	const nickPart = prefix.match(/^([^!@]+)!([^@]+)@(.+)$/);
	if (nickPart) return {
		nick: nickPart[1],
		user: nickPart[2],
		host: nickPart[3]
	};
	const nickHostPart = prefix.match(/^([^@]+)@(.+)$/);
	if (nickHostPart) return {
		nick: nickHostPart[1],
		host: nickHostPart[2]
	};
	if (prefix.includes("!")) {
		const [nick, user] = prefix.split("!", 2);
		return {
			nick,
			user
		};
	}
	return prefix.includes(".") ? {} : { nick: prefix };
}
function sanitizeIrcOutboundText(text) {
	return stripIrcControlChars(text.replace(/\r?\n/g, " ")).trim();
}
function sanitizeIrcTarget(raw) {
	if (!raw) throw new Error("IRC target is required");
	if (raw !== raw.trim() || hasIrcControlChars(raw) || !IRC_TARGET_PATTERN.test(raw)) throw new Error(`Invalid IRC target: ${raw}`);
	return raw;
}
// extensions/irc/src/client.ts
const IRC_ERROR_CODES = /* @__PURE__ */ new Set([
	"432",
	"463",
	"464",
	"465"
]);
const IRC_NICK_COLLISION_CODES = /* @__PURE__ */ new Set(["433", "436"]);
const IRC_MAX_LINE_BYTES = 512;
const IRC_MAX_RELAY_USER_BYTES = 11;
const IRC_MAX_RELAY_HOST_BYTES = 63;
const IRC_MAX_INBOUND_LINE_LENGTH = 16384;
const IRC_LIVENESS_TIMEOUT_MS = 24e4;
function takeIrcPrivmsgChunk(text, maxChars, maxBytes) {
	let end = 0;
	let bytes = 0;
	for (const codePoint of text) {
		const codePointBytes = Buffer.byteLength(codePoint, "utf8");
		if (end > 0 && end + codePoint.length > maxChars || bytes + codePointBytes > maxBytes) break;
		end += codePoint.length;
		bytes += codePointBytes;
	}
	if (end === 0) throw new Error("IRC target leaves no room for message text within the 512-byte line limit");
	if (end === text.length) return text;
	const splitAt = text.lastIndexOf(" ", end);
	const preferredEnd = splitAt >= Math.floor(end / 2) ? splitAt : end;
	return text.slice(0, findGraphemeChunkEnd(text, 0, end, preferredEnd));
}
function toIrcError(err) {
	if (err instanceof Error) return err;
	return new Error(typeof err === "string" ? err : JSON.stringify(err));
}
let nickCollisionFallbackSeq = 0;
function buildFallbackNick(nick) {
	const base = nick.replace(/[^A-Za-z0-9_\-[\]\\`^{}|]/g, "") || "openclaw";
	const seq = ++nickCollisionFallbackSeq;
	const suffix = seq === 1 ? "_" : `_${seq}`;
	const maxNickLen = 30;
	if (base.length + suffix.length > maxNickLen) return `${base.slice(0, maxNickLen - suffix.length)}${suffix}`;
	return `${base}${suffix}`;
}
function buildIrcNickServCommands(options) {
	if (!options || options.enabled === false) return [];
	const password = sanitizeIrcOutboundText(options.password ?? "");
	if (!password) return [];
	const service = sanitizeIrcTarget(options.service?.trim() || "NickServ");
	const commands = [`PRIVMSG ${service} :IDENTIFY ${password}`];
	if (options.register) {
		const registerEmail = sanitizeIrcOutboundText(options.registerEmail ?? "");
		if (!registerEmail) throw new Error("IRC NickServ register requires registerEmail");
		commands.push(`PRIVMSG ${service} :REGISTER ${password} ${registerEmail}`);
	}
	return commands;
}
async function connectIrcClient(options) {
	const timeoutMs = options.connectTimeoutMs ?? 15e3;
	const messageChunkMaxChars = Math.max(1, Math.floor(options.messageChunkMaxChars ?? 350));
	if (!options.host.trim()) throw new Error("IRC host is required");
	if (!options.nick.trim()) throw new Error("IRC nick is required");
	const desiredNick = options.nick.trim();
	let currentNick = desiredNick;
	let ready = false;
	let closed = false;
	let nickServRecoverAttempted = false;
	let fallbackNickAttempted = false;
	let removeAbortListener = null;
	const socket = options.tls ? tls.connect({
		host: options.host,
		port: options.port,
		...net.isIP(options.host) ? {} : { servername: options.host }
	}) : net.connect({
		host: options.host,
		port: options.port
	});
	socket.setEncoding("utf8");
	const readyDeferred = createDeferred();
	const fail = (err) => {
		const error = toIrcError(err);
		options.onError?.(error);
		if (!ready) readyDeferred.reject(error);
	};
	const failAndClose = (err) => {
		fail(err);
		close();
	};
	const sendRaw = (line) => {
		const cleaned = line.replace(/[\r\n]+/g, "").trim();
		if (!cleaned) throw new Error("IRC command cannot be empty");
		socket.write(`${cleaned}\r\n`);
	};
	const tryRecoverNickCollision = () => {
		const nickServEnabled = options.nickserv?.enabled !== false;
		const nickservPassword = sanitizeIrcOutboundText(options.nickserv?.password ?? "");
		if (nickServEnabled && !nickServRecoverAttempted && nickservPassword) {
			nickServRecoverAttempted = true;
			try {
				const service = sanitizeIrcTarget(options.nickserv?.service?.trim() || "NickServ");
				sendRaw(`PRIVMSG ${service} :GHOST ${desiredNick} ${nickservPassword}`);
				sendRaw(`NICK ${desiredNick}`);
				return true;
			} catch (err) {
				fail(err);
			}
		}
		if (!fallbackNickAttempted) {
			fallbackNickAttempted = true;
			const fallbackNick = buildFallbackNick(desiredNick);
			if (normalizeLowercaseStringOrEmpty(fallbackNick) !== normalizeLowercaseStringOrEmpty(currentNick)) try {
				sendRaw(`NICK ${fallbackNick}`);
				currentNick = fallbackNick;
				return true;
			} catch (err) {
				fail(err);
			}
		}
		return false;
	};
	const join = (channel) => {
		const target = sanitizeIrcTarget(channel);
		if (!target.startsWith("#") && !target.startsWith("&")) throw new Error(`IRC JOIN target must be a channel: ${channel}`);
		sendRaw(`JOIN ${target}`);
	};
	const sendPrivmsg = async (target, text, replyTo) => {
		const effect = captureEffectAuthority();
		const normalizedTarget = sanitizeIrcTarget(target);
		const message = text.replace(/\r\n|[\r\t]/g, " ");
		const cleaned = sanitizeIrcOutboundText(message);
		if (!cleaned) throw new Error("Message must be non-empty for IRC sends");
		const lineOverheadBytes = Buffer.byteLength(`:${currentNick}!@ `, "utf8") + IRC_MAX_RELAY_USER_BYTES + IRC_MAX_RELAY_HOST_BYTES + Buffer.byteLength(`PRIVMSG ${normalizedTarget} :\r\n`, "utf8");
		const maxChunkBytes = IRC_MAX_LINE_BYTES - lineOverheadBytes;
		let remaining = replyTo ? sanitizeIrcOutboundText(`${message}\n\n[reply:${replyTo}]`) : cleaned;
		const chunks = [];
		while (remaining.length > 0) {
			const chunk = takeIrcPrivmsgChunk(remaining, messageChunkMaxChars, maxChunkBytes).trim();
			chunks.push(chunk);
			remaining = remaining.slice(chunk.length).trimStart();
		}
		let sent = false;
		await effect.initiate(() => {
			for (const chunk of chunks) {
				options.abortSignal?.throwIfAborted();
				if (!ready || closed) throw new Error("IRC connection closed before send");
				sendRaw(`PRIVMSG ${normalizedTarget} :${chunk}`);
				sent = true;
			}
		}).catch((error) => {
			if (sent) throw createChannelPartialDeliveryError(error, {
				messageIds: [],
				visibleReplySent: true
			});
			throw error;
		});
	};
	let lastReceivedAt = performance.now();
	const livenessTimer = setInterval(() => {
		if (!ready || closed) return;
		const silentMs = performance.now() - lastReceivedAt;
		if (silentMs >= IRC_LIVENESS_TIMEOUT_MS) {
			fail(/* @__PURE__ */ new Error(`IRC server sent nothing for ${Math.round(silentMs / 1e3)}s; reconnecting`));
			socket.destroy();
		} else if (silentMs >= IRC_LIVENESS_TIMEOUT_MS / 2) sendRaw("PING :openclaw");
	}, 3e4);
	livenessTimer.unref();
	const quit = (reason) => {
		if (closed) return;
		closed = true;
		clearInterval(livenessTimer);
		removeAbortListener?.();
		removeAbortListener = null;
		const safeReason = sanitizeIrcOutboundText(reason ?? "bye");
		try {
			if (safeReason) sendRaw(`QUIT :${safeReason}`);
			else sendRaw("QUIT");
		} catch {}
		socket.end();
	};
	const close = () => {
		if (closed) return;
		closed = true;
		clearInterval(livenessTimer);
		removeAbortListener?.();
		removeAbortListener = null;
		socket.destroy();
	};
	let buffer = "";
	let receiveOverflowed = false;
	const abortOversizedInput = () => {
		receiveOverflowed = true;
		buffer = "";
		fail(/* @__PURE__ */ new Error(`IRC server sent a line longer than ${IRC_MAX_INBOUND_LINE_LENGTH} characters`));
		socket.destroy();
	};
	socket.on("data", (chunk) => {
		if (receiveOverflowed) return;
		lastReceivedAt = performance.now();
		buffer += chunk;
		let idx = buffer.indexOf("\n");
		while (idx !== -1) {
			if (idx > IRC_MAX_INBOUND_LINE_LENGTH) {
				abortOversizedInput();
				return;
			}
			const rawLine = buffer.slice(0, idx).replace(/\r$/, "");
			buffer = buffer.slice(idx + 1);
			idx = buffer.indexOf("\n");
			if (!rawLine) continue;
			const line = parseIrcLine(rawLine);
			if (!line) continue;
			if (line.command === "PING") {
				const payload = line.trailing ?? line.params[0] ?? "";
				sendRaw(`PONG :${payload}`);
				continue;
			}
			if (line.command === "NICK") {
				const prefix = parseIrcPrefix(line.prefix);
				if (prefix.nick && normalizeLowercaseStringOrEmpty(prefix.nick) === normalizeLowercaseStringOrEmpty(currentNick)) currentNick = (line.trailing ?? line.params[0] ?? currentNick).trim();
				continue;
			}
			const unavailableNick = line.command === "437" && normalizeLowercaseStringOrEmpty(line.params[1] ?? line.params[0] ?? "") === normalizeLowercaseStringOrEmpty(currentNick);
			const nickCollision = IRC_NICK_COLLISION_CODES.has(line.command) || unavailableNick;
			if (!ready && (nickCollision || IRC_ERROR_CODES.has(line.command))) {
				if (nickCollision && tryRecoverNickCollision()) continue;
				if (line.command === "432" && fallbackNickAttempted) {
					const suffixIndex = currentNick.lastIndexOf("_");
					if (suffixIndex > 1) {
						const shorterNick = currentNick.slice(0, suffixIndex - 1) + currentNick.slice(suffixIndex);
						try {
							sendRaw(`NICK ${shorterNick}`);
							currentNick = shorterNick;
							continue;
						} catch (err) {
							failAndClose(err);
							return;
						}
					}
				}
				const detail = line.trailing ?? (line.params.join(" ") || (nickCollision ? "nickname in use" : "login rejected"));
				failAndClose(/* @__PURE__ */ new Error(`IRC login failed (${line.command}): ${detail}`));
				return;
			}
			if (line.command === "001") {
				ready = true;
				const nickParam = line.params[0];
				if (nickParam && nickParam.trim()) currentNick = nickParam.trim();
				try {
					const nickServCommands = buildIrcNickServCommands(options.nickserv);
					for (const command of nickServCommands) sendRaw(command);
				} catch (err) {
					fail(err);
				}
				for (const channel of options.channels || []) {
					const trimmed = channel.trim();
					if (!trimmed) continue;
					try {
						join(trimmed);
					} catch (err) {
						fail(err);
					}
				}
				readyDeferred.resolve();
				continue;
			}
			if (line.command === "NOTICE") {
				options.onNotice?.(line.trailing ?? "", line.params[0]);
				continue;
			}
			if (line.command === "PRIVMSG") {
				const target = line.params[0]?.trim() ?? "";
				const text = line.trailing ?? line.params[1] ?? "";
				const senderNick = parseIrcPrefix(line.prefix).nick?.trim() ?? "";
				const isCtcpQuery = text.startsWith("") && !text.toUpperCase().startsWith("ACTION ");
				if (!target || !senderNick || !text.trim() || isCtcpQuery) continue;
				if (options.onPrivmsg) Promise.resolve(options.onPrivmsg({
					senderNick,
					connectedNick: currentNick,
					rawLine
				})).catch((error) => {
					fail(error);
				});
			}
		}
		if (buffer.length > IRC_MAX_INBOUND_LINE_LENGTH) abortOversizedInput();
	});
	socket.once("connect", () => {
		try {
			const password = options.password?.trim();
			if (password) sendRaw(password.includes(" ") || password.startsWith(":") ? `PASS :${password}` : `PASS ${password}`);
			sendRaw(`NICK ${options.nick.trim()}`);
			sendRaw(`USER ${options.username.trim()} 0 * :${sanitizeIrcOutboundText(options.realname)}`);
		} catch (err) {
			failAndClose(err);
		}
	});
	socket.on("error", (err) => {
		fail(err);
		socket.destroy();
	});
	socket.once("close", () => {
		clearInterval(livenessTimer);
		if (!closed) {
			closed = true;
			removeAbortListener?.();
			removeAbortListener = null;
			if (!ready) fail(/* @__PURE__ */ new Error("IRC connection closed before ready"));
			else options.onDisconnect?.();
		}
	});
	if (options.abortSignal) {
		const abort = () => {
			if (!ready) {
				failAndClose(/* @__PURE__ */ new Error("IRC connect aborted"));
				return;
			}
			quit("shutdown");
		};
		if (options.abortSignal.aborted) abort();
		else {
			options.abortSignal.addEventListener("abort", abort, { once: true });
			removeAbortListener = () => options.abortSignal?.removeEventListener("abort", abort);
		}
	}
	try {
		await withTimeout(readyDeferred.promise, timeoutMs, "IRC connect");
	} catch (error) {
		close();
		throw error;
	}
	return {
		get nick() {
			return currentNick;
		},
		isReady: () => ready && !closed,
		join,
		sendPrivmsg,
		quit,
		close
	};
}
// extensions/irc/src/connect-options.ts
function buildIrcConnectOptions(account, overrides = {}) {
	assertSecretOwnerAvailable("account", `irc:${account.accountId}`);
	if (account.tokenStatus === "configured_unavailable") throw new Error(`IRC credentials for account "${account.accountId}" are configured but unavailable.`);
	return {
		host: account.host,
		port: account.port,
		tls: account.tls,
		nick: account.nick,
		username: account.username,
		realname: account.realname,
		password: account.password,
		nickserv: account.config.nickserv,
		...overrides
	};
}
// extensions/irc/src/probe.ts
async function probeIrc(cfg, opts) {
	const account = resolveIrcAccount({
		cfg,
		accountId: opts?.accountId
	});
	const base = {
		ok: false,
		host: account.host,
		port: account.port,
		tls: account.tls,
		nick: account.nick
	};
	if (!account.configured) return {
		...base,
		error: "missing host or nick"
	};
	const started = performance.now();
	try {
		const connectOptions = buildIrcConnectOptions(account, { connectTimeoutMs: opts?.timeoutMs ?? 8e3 });
		delete connectOptions.nickserv;
		const client = await connectIrcClient(connectOptions);
		const elapsed = performance.now() - started;
		client.quit("probe");
		return {
			...base,
			ok: true,
			latencyMs: elapsed
		};
	} catch (err) {
		return {
			...base,
			error: err instanceof Error ? err.message : typeof err === "string" ? err : JSON.stringify(err)
		};
	}
}
// extensions/irc/src/send.ts
async function sendIrcMessages(to, text, opts, planMessages = (preparedText) => [{
	text: preparedText,
	replyTo: opts.replyTo
}], onDeliveryResult) {
	const effect = captureEffectAuthority();
	const cfg = requireRuntimeConfig(opts.cfg, "IRC send");
	const account = resolveIrcAccount({
		cfg,
		accountId: opts.accountId
	});
	if (!account.enabled) throw new Error(`IRC is disabled for account "${account.accountId}".`);
	if (!account.configured) throw new Error(`IRC is not configured for account "${account.accountId}" (need host and nick in channels.irc).`);
	const target = normalizeIrcMessagingTarget(to);
	if (!target) throw new Error(`Invalid IRC target: ${to}`);
	const tableMode = resolveMarkdownTableMode({
		cfg,
		channel: "irc",
		accountId: account.accountId
	});
	if (!text) return [];
	const prepared = stripMarkdown(convertMarkdownTables(text.trim(), tableMode));
	if (!prepared.trim()) throw new Error("Message must be non-empty for IRC sends");
	const messages = planMessages(prepared);
	opts.abortSignal?.throwIfAborted();
	const client = await connectIrcClient(buildIrcConnectOptions(account, {
		connectTimeoutMs: 12e3,
		abortSignal: opts.abortSignal
	}));
	const results = [];
	try {
		opts.abortSignal?.throwIfAborted();
		if (target.startsWith("#") || target.startsWith("&")) await effect.initiate(() => {
			opts.abortSignal?.throwIfAborted();
			if (!client.isReady()) throw new Error("IRC connection closed before join");
			client.join(target);
		});
		for (const message of messages) {
			opts.abortSignal?.throwIfAborted();
			if (!client.isReady()) throw new Error("IRC connection closed before send");
			await opts.onPlatformSendDispatch?.();
			opts.abortSignal?.throwIfAborted();
			if (!client.isReady()) throw new Error("IRC connection closed before send");
			await client.sendPrivmsg(target, message.text, message.replyTo);
			const messageId = randomUUID();
			const result = {
				messageId,
				target,
				receipt: createMessageReceiptFromOutboundResults({
					results: [{
						channel: "irc",
						messageId,
						conversationId: target
					}],
					kind: "text",
					...message.replyTo ? { replyToId: message.replyTo } : {}
				})
			};
			results.push(result);
			getOptionalIrcRuntime()?.channel.activity.record({
				channel: "irc",
				accountId: account.accountId,
				direction: "outbound"
			});
			await onDeliveryResult?.(result);
		}
		return results;
	} catch (error) {
		if (results.length === 0) throw error;
		const partial = isChannelPartialDeliveryError(error) ? error.deliveryResult : void 0;
		const receipt = createMessageReceiptFromOutboundResults({
			results: [
				...results.map((result) => ({ receipt: result.receipt })),
				...partial?.receipt ? [{ receipt: partial.receipt }] : [],
				...(partial?.messageIds ?? []).filter((messageId) => !partial?.receipt?.platformMessageIds.includes(messageId)).map((messageId) => ({
					channel: "irc",
					messageId,
					conversationId: target
				}))
			],
			kind: "text"
		});
		throw createChannelPartialDeliveryError(error, {
			...partial,
			messageIds: receipt.platformMessageIds,
			receipt,
			visibleReplySent: true
		});
	} finally {
		client.quit("sent");
	}
}
async function sendMessageIrc(to, text, opts) {
	const result = (await sendIrcMessages(to, text, opts))[0];
	if (!result) throw new Error("Message must be non-empty for IRC sends");
	return result;
}
// extensions/irc/src/setup-core.ts
const channel$1 = "irc";
const setIrcDmPolicy = createTopLevelChannelDmPolicySetter({ channel: channel$1 });
const setIrcAllowFrom = createTopLevelChannelAllowFromSetter({ channel: channel$1 });
const validateIrcRequiredSetupInput = createSetupInputPresenceValidator({ whenNotUseEnv: [{
	someOf: ["host"],
	message: "IRC requires host."
}, {
	someOf: ["nick"],
	message: "IRC requires nick."
}] });
function validateIrcPortInput(input) {
	const raw = input.port;
	if (raw === void 0 || raw === null || raw === "") return null;
	return parseTcpPort(String(raw)) !== null ? null : "IRC port must be between 1 and 65535.";
}
function updateIrcAccountConfig(cfg, accountId, patch) {
	return patchScopedAccountConfig({
		cfg,
		channelKey: channel$1,
		accountId,
		patch,
		ensureChannelEnabled: false,
		ensureAccountEnabled: false
	});
}
function setIrcNickServ(cfg, accountId, nickserv) {
	return updateIrcAccountConfig(cfg, accountId, { nickserv });
}
function setIrcGroupAccess(cfg, accountId, policy, entries, normalizeGroupEntry) {
	if (policy !== "allowlist") return updateIrcAccountConfig(cfg, accountId, {
		enabled: true,
		groupPolicy: policy
	});
	const normalizedEntries = [...new Set(entries.flatMap((entry) => normalizeGroupEntry(entry) ?? []))];
	return updateIrcAccountConfig(cfg, accountId, {
		enabled: true,
		groupPolicy: "allowlist",
		groups: Object.fromEntries(normalizedEntries.map((entry) => [entry, {}]))
	});
}
const ircSetupAdapter = {
	singleAccountKeysToMove: ["password"],
	resolveAccountId: ({ accountId }) => normalizeAccountId$1(accountId),
	applyAccountName: ({ cfg, accountId, name }) => applyAccountNameToChannelSection({
		cfg,
		channelKey: channel$1,
		accountId,
		name
	}),
	validateInput: (params) => validateIrcRequiredSetupInput(params) ?? validateIrcPortInput(params.input),
	applyAccountConfig: ({ cfg, accountId, input }) => {
		const setupInput = input;
		const namedConfig = applyAccountNameToChannelSection({
			cfg,
			channelKey: channel$1,
			accountId,
			name: setupInput.name
		});
		const portInput = typeof setupInput.port === "number" ? String(setupInput.port) : setupInput.port ?? "";
		const patch = {
			enabled: true,
			host: setupInput.host?.trim(),
			port: portInput ? parseTcpPort(portInput) ?? (setupInput.tls === false ? 6667 : 6697) : void 0,
			tls: setupInput.tls,
			nick: setupInput.nick?.trim(),
			username: setupInput.username?.trim(),
			realname: setupInput.realname?.trim(),
			password: setupInput.password?.trim(),
			channels: setupInput.channels
		};
		return patchScopedAccountConfig({
			cfg: namedConfig,
			channelKey: channel$1,
			accountId,
			patch
		});
	}
};
const ircSetupContract = defineChannelSetupContract({
	fields: {
		host: {
			kind: "string",
			cli: {
				flags: "--host <host>",
				description: "IRC server host"
			}
		},
		port: {
			kind: "string",
			cli: {
				flags: "--port <port>",
				description: "IRC server port"
			}
		},
		tls: {
			kind: "boolean",
			cli: {
				flags: "--tls",
				description: "Use TLS for IRC"
			}
		},
		nick: {
			kind: "string",
			cli: {
				flags: "--nick <nick>",
				description: "IRC nickname"
			}
		},
		username: {
			kind: "string",
			cli: {
				flags: "--username <name>",
				description: "IRC username"
			}
		},
		realname: {
			kind: "string",
			cli: {
				flags: "--realname <name>",
				description: "IRC real name"
			}
		},
		channels: {
			kind: "string-list",
			cli: {
				flags: "--channels <names>",
				description: "IRC channels"
			}
		},
		password: {
			kind: "string",
			sensitive: true,
			cli: {
				flags: "--password <password>",
				description: "IRC server password"
			}
		},
		useEnv: {
			kind: "boolean",
			cli: {
				flags: "--use-env",
				description: "Use IRC environment configuration"
			},
			envVars: ["IRC_HOST", "IRC_NICK"]
		}
	},
	legacyAdapter: ircSetupAdapter
});
// extensions/irc/src/setup-surface.ts
const t = createSetupTranslator();
const channel = "irc";
const USE_ENV_FLAG = "__ircUseEnv";
const TLS_FLAG = "__ircTls";
function ircAccountTextInput(configKey, input) {
	return {
		...input,
		currentValue: ({ cfg, accountId }) => resolveIrcAccount({
			cfg,
			accountId
		}).config[configKey] || void 0,
		shouldPrompt: ({ credentialValues }) => credentialValues[USE_ENV_FLAG] !== "1",
		validate: ({ value }) => normalizeStringifiedOptionalString(value) ? void 0 : "Required",
		normalizeValue: ({ value }) => normalizeStringifiedOptionalString(value) ?? "",
		applySet: async ({ cfg, accountId, value }) => updateIrcAccountConfig(cfg, accountId, {
			enabled: true,
			[configKey]: value
		})
	};
}
function normalizeGroupEntry(raw) {
	const trimmed = raw.trim();
	if (!trimmed) return null;
	if (trimmed === "*") return "*";
	const normalized = normalizeIrcMessagingTarget(trimmed) ?? trimmed;
	if (isChannelTarget(normalized)) return normalized;
	return `#${normalized.replace(/^#+/, "")}`;
}
function parseAutoJoinChannels(value) {
	return splitSetupEntries(value).map(normalizeGroupEntry).filter((entry) => Boolean(entry && entry !== "*"));
}
function ircAllowlistHelpLines() {
	return [
		t("wizard.irc.allowlistIntro"),
		t("wizard.irc.examples"),
		"- alice",
		"- alice!ident@example.org",
		t("wizard.irc.multipleEntries")
	];
}
const ircDmPolicy = {
	label: "IRC",
	channel,
	policyKey: "channels.irc.dmPolicy",
	allowFromKey: "channels.irc.allowFrom",
	getCurrent: (cfg) => cfg.channels?.irc?.dmPolicy ?? "pairing",
	setPolicy: (cfg, policy) => setIrcDmPolicy(cfg, policy),
	promptAllowFrom: createPromptParsedAllowFromForAccount({
		defaultAccountId: resolveDefaultIrcAccountId,
		noteTitle: t("wizard.irc.allowlistTitle"),
		noteLines: ircAllowlistHelpLines(),
		message: t("wizard.irc.allowFromPrompt"),
		placeholder: "alice, bob!ident@example.org",
		parseEntries: (raw) => ({ entries: normalizeStringEntries(splitSetupEntries(raw).map(normalizeIrcAllowEntry)) }),
		getExistingAllowFrom: ({ cfg }) => cfg.channels?.irc?.allowFrom ?? [],
		applyAllowFrom: ({ cfg, allowFrom }) => setIrcAllowFrom(cfg, allowFrom)
	})
};
const ircSetupWizard = {
	channel,
	status: createStandardChannelSetupStatus({
		channelLabel: "IRC",
		configuredLabel: t("wizard.channels.statusConfigured"),
		unconfiguredLabel: t("wizard.channels.statusNeedsHostNick"),
		configuredHint: t("wizard.channels.statusConfigured"),
		unconfiguredHint: t("wizard.channels.statusNeedsHostNick"),
		configuredScore: 1,
		unconfiguredScore: 0,
		includeStatusLine: true,
		resolveConfigured: ({ cfg, accountId }) => resolveIrcAccount({
			cfg,
			accountId
		}).configured
	}),
	introNote: {
		title: t("wizard.irc.setupTitle"),
		lines: [
			t("wizard.irc.helpNeedsHostNick"),
			t("wizard.irc.helpRecommendedTls"),
			t("wizard.irc.helpNickServOptional"),
			t("wizard.irc.helpGroupControl"),
			t("wizard.irc.helpMentionGate"),
			t("wizard.irc.helpEnvVars"),
			`Docs: ${formatDocsLink("/channels/irc", "channels/irc")}`
		],
		shouldShow: ({ cfg, accountId }) => !resolveIrcAccount({
			cfg,
			accountId
		}).configured
	},
	prepare: async ({ cfg, accountId, credentialValues, prompter }) => {
		const resolved = resolveIrcAccount({
			cfg,
			accountId
		});
		const isDefaultAccount = accountId === DEFAULT_ACCOUNT_ID$1;
		const envHost = isDefaultAccount ? normalizeOptionalString(process.env.IRC_HOST) ?? "" : "";
		const envNick = isDefaultAccount ? normalizeOptionalString(process.env.IRC_NICK) ?? "" : "";
		if (Boolean(envHost && envNick && !resolved.config.host && !resolved.config.nick)) {
			if (await prompter.confirm({
				message: t("wizard.irc.envPrompt"),
				initialValue: true
			})) return {
				cfg: updateIrcAccountConfig(cfg, accountId, { enabled: true }),
				credentialValues: {
					...credentialValues,
					[USE_ENV_FLAG]: "1"
				}
			};
		}
		const tls = await prompter.confirm({
			message: t("wizard.irc.tlsPrompt"),
			initialValue: resolved.config.tls ?? true
		});
		return {
			cfg: updateIrcAccountConfig(cfg, accountId, {
				enabled: true,
				tls
			}),
			credentialValues: {
				...credentialValues,
				[USE_ENV_FLAG]: "0",
				[TLS_FLAG]: tls ? "1" : "0"
			}
		};
	},
	credentials: [],
	textInputs: [
		ircAccountTextInput("host", {
			inputKey: "httpHost",
			message: t("wizard.irc.serverHostPrompt")
		}),
		{
			inputKey: "httpPort",
			message: t("wizard.irc.serverPortPrompt"),
			currentValue: ({ cfg, accountId }) => String(resolveIrcAccount({
				cfg,
				accountId
			}).config.port ?? ""),
			shouldPrompt: ({ credentialValues }) => credentialValues[USE_ENV_FLAG] !== "1",
			initialValue: ({ cfg, accountId, credentialValues }) => {
				const resolved = resolveIrcAccount({
					cfg,
					accountId
				});
				const tls = credentialValues[TLS_FLAG] !== "0";
				const defaultPort = resolved.config.port ?? (tls ? 6697 : 6667);
				return String(defaultPort);
			},
			validate: ({ value }) => {
				const raw = normalizeStringifiedOptionalString(value) ?? "";
				return parseTcpPort(raw) !== null ? void 0 : "Use a port between 1 and 65535";
			},
			normalizeValue: ({ value }) => String(parseTcpPort(value) ?? 6697),
			applySet: async ({ cfg, accountId, value }) => updateIrcAccountConfig(cfg, accountId, {
				enabled: true,
				port: parseTcpPort(value) ?? 6697
			})
		},
		ircAccountTextInput("nick", {
			inputKey: "token",
			message: t("wizard.irc.nickPrompt")
		}),
		ircAccountTextInput("username", {
			inputKey: "userId",
			message: t("wizard.irc.usernamePrompt"),
			initialValue: ({ cfg, accountId, credentialValues }) => resolveIrcAccount({
				cfg,
				accountId
			}).config.username || credentialValues.token || "openclaw"
		}),
		ircAccountTextInput("realname", {
			inputKey: "deviceName",
			message: t("wizard.irc.realNamePrompt"),
			initialValue: ({ cfg, accountId }) => resolveIrcAccount({
				cfg,
				accountId
			}).config.realname || "OpenClaw"
		}),
		{
			inputKey: "groupChannels",
			message: t("wizard.irc.autoJoinPrompt"),
			placeholder: "#openclaw, #ops",
			required: false,
			applyEmptyValue: true,
			currentValue: ({ cfg, accountId }) => resolveIrcAccount({
				cfg,
				accountId
			}).config.channels?.join(", "),
			shouldPrompt: ({ credentialValues }) => credentialValues[USE_ENV_FLAG] !== "1",
			normalizeValue: ({ value }) => parseAutoJoinChannels(value).join(", "),
			applySet: async ({ cfg, accountId, value }) => {
				const channels = parseAutoJoinChannels(value);
				return updateIrcAccountConfig(cfg, accountId, {
					enabled: true,
					channels: channels.length > 0 ? channels : void 0
				});
			}
		}
	],
	groupAccess: {
		label: "IRC channels",
		placeholder: "#openclaw, #ops, *",
		currentPolicy: ({ cfg, accountId }) => resolveIrcAccount({
			cfg,
			accountId
		}).config.groupPolicy ?? "allowlist",
		currentEntries: ({ cfg, accountId }) => Object.keys(resolveIrcAccount({
			cfg,
			accountId
		}).config.groups ?? {}),
		updatePrompt: ({ cfg, accountId }) => Boolean(resolveIrcAccount({
			cfg,
			accountId
		}).config.groups),
		setPolicy: ({ cfg, accountId, policy }) => setIrcGroupAccess(cfg, accountId, policy, [], normalizeGroupEntry),
		resolveAllowlist: async ({ entries }) => uniqueStrings(entries.map((entry) => normalizeGroupEntry(entry)).filter((entry) => Boolean(entry))),
		applyAllowlist: ({ cfg, accountId, resolved }) => setIrcGroupAccess(cfg, accountId, "allowlist", resolved, normalizeGroupEntry)
	},
	allowFrom: createAllowFromSection({
		helpTitle: t("wizard.irc.allowlistTitle"),
		helpLines: ircAllowlistHelpLines(),
		message: t("wizard.irc.allowFromPrompt"),
		placeholder: "alice, bob!ident@example.org",
		invalidWithoutCredentialNote: t("wizard.irc.allowFromInvalid"),
		parseId: (raw) => {
			return normalizeIrcAllowEntry(raw) || null;
		},
		apply: async ({ cfg, allowFrom }) => setIrcAllowFrom(cfg, allowFrom)
	}),
	finalize: async ({ cfg, accountId, prompter }) => {
		let next = cfg;
		const resolvedAfterGroups = resolveIrcAccount({
			cfg: next,
			accountId
		});
		if (resolvedAfterGroups.config.groupPolicy === "allowlist") {
			if (Object.keys(resolvedAfterGroups.config.groups ?? {}).length > 0) {
				if (!await prompter.confirm({
					message: t("wizard.irc.requireMentionPrompt"),
					initialValue: true
				})) {
					const groups = resolvedAfterGroups.config.groups ?? {};
					const patched = Object.fromEntries(Object.entries(groups).map(([key, value]) => [key, {
						...value,
						requireMention: false
					}]));
					next = updateIrcAccountConfig(next, accountId, { groups: patched });
				}
			}
		}
		const nickServConfig = next;
		next = await (async () => {
			const existing = resolveIrcAccount({
				cfg: nickServConfig,
				accountId
			}).config.nickserv;
			const hasExisting = Boolean(existing?.password || existing?.passwordFile);
			if (!await prompter.confirm({
				message: hasExisting ? t("wizard.irc.nickServUpdatePrompt") : t("wizard.irc.nickServConfigurePrompt"),
				initialValue: hasExisting
			})) return nickServConfig;
			const service = (await prompter.text({
				message: t("wizard.irc.nickServServicePrompt"),
				initialValue: existing?.service || "NickServ",
				validate: (value) => normalizeStringifiedOptionalString(value) ? void 0 : "Required"
			})).trim();
			const useEnvPassword = accountId === DEFAULT_ACCOUNT_ID$1 && Boolean(process.env.IRC_NICKSERV_PASSWORD?.trim()) && !(existing?.password || existing?.passwordFile) ? await prompter.confirm({
				message: t("wizard.irc.nickServPasswordEnvPrompt"),
				initialValue: true
			}) : false;
			const password = useEnvPassword ? void 0 : (await prompter.text({
				message: t("wizard.irc.nickServPasswordPrompt"),
				validate: () => void 0
			})).trim();
			if (!password && !useEnvPassword) return setIrcNickServ(nickServConfig, accountId, {
				enabled: false,
				service
			});
			const register = await prompter.confirm({
				message: t("wizard.irc.nickServRegisterPrompt"),
				initialValue: existing?.register ?? false
			});
			const registerEmail = register ? (await prompter.text({
				message: t("wizard.irc.nickServRegisterEmailPrompt"),
				initialValue: existing?.registerEmail || (accountId === DEFAULT_ACCOUNT_ID$1 ? process.env.IRC_NICKSERV_REGISTER_EMAIL : void 0),
				validate: (value) => normalizeStringifiedOptionalString(value) ? void 0 : "Required"
			})).trim() : void 0;
			return setIrcNickServ(nickServConfig, accountId, {
				enabled: true,
				service,
				...password ? { password } : {},
				register,
				...registerEmail ? { registerEmail } : {}
			});
		})();
		return { cfg: next };
	},
	completionNote: {
		title: t("wizard.irc.nextStepsTitle"),
		lines: [
			t("wizard.irc.nextRestartGateway"),
			t("wizard.irc.nextStatusCommand"),
			`Docs: ${formatDocsLink("/channels/irc", "channels/irc")}`
		]
	},
	dmPolicy: ircDmPolicy,
	disable: (cfg) => setSetupChannelEnabled(cfg, channel, false)
};
// extensions/irc/src/channel.ts
function ircAccountDetails(account) {
	return {
		host: account.host,
		port: account.port,
		tls: account.tls,
		nick: account.nick,
		passwordSource: account.passwordSource,
		tokenStatus: account.tokenStatus
	};
}
function toIrcMessageResult({ target, ...result }) {
	return {
		...result,
		target: {
			kind: "conversation",
			id: target
		}
	};
}
async function sendIrcMessage(ctx, text = ctx.text) {
	return toIrcMessageResult(await sendMessageIrc(ctx.to, text, {
		cfg: ctx.cfg,
		accountId: ctx.accountId ?? void 0,
		replyTo: ctx.replyToId ?? void 0,
		abortSignal: ctx.signal,
		onPlatformSendDispatch: ctx.onPlatformSendDispatch
	}));
}
const sendFormattedIrcText = async (ctx) => {
	const { chunkTextWithMode, resolveChunkMode, resolveTextChunkLimit } = await import("openclaw/plugin-sdk/reply-chunking");
	const accountId = ctx.accountId ?? void 0;
	const textLimit = ctx.formatting?.textLimit ?? resolveTextChunkLimit(ctx.cfg, "irc", accountId, { fallbackLimit: ircOutboundBaseAdapter.textChunkLimit });
	const chunkMode = ctx.formatting?.chunkMode ?? resolveChunkMode(ctx.cfg, "irc", accountId);
	const nextReplyToId = createReplyToFanout(ctx);
	return (await sendIrcMessages(ctx.to, ctx.text, {
		cfg: ctx.cfg,
		accountId,
		abortSignal: ctx.abortSignal,
		onPlatformSendDispatch: ctx.onPlatformSendDispatch
	}, (preparedText) => chunkTextWithMode(preparedText, textLimit, chunkMode).map((text) => ({
		text,
		replyTo: nextReplyToId()
	})), async (result) => {
		await ctx.onDeliveryResult?.(attachChannelToResult("irc", toIrcMessageResult(result)));
	})).map((result) => attachChannelToResult("irc", toIrcMessageResult(result)));
};
const ircMessageAdapter = defineChannelMessageAdapter({
	id: "irc",
	durableFinal: { capabilities: {
		text: true,
		media: true,
		replyTo: true
	} },
	send: {
		text: sendIrcMessage,
		media: (ctx) => sendIrcMessage(ctx, ctx.mediaUrl ? `${ctx.text}\n\nAttachment: ${ctx.mediaUrl}` : ctx.text)
	}
});
const isIrcMutableAllowEntry = buildMutableAllowEntryDetector({ stableIdPattern: /^(?:(?:irc|user):)*[^@]*@/i });
const collectIrcMutableAllowlistWarnings = createDangerousNameMatchingMutableAllowlistWarningCollector({
	channel: "irc",
	detector: isIrcMutableAllowEntry,
	collectLists: (scope) => collectStandardAllowlistLists(scope, {
		includeGroups: true,
		groupField: "allowFrom"
	})
});
const meta = {
	id: "irc",
	label: "IRC",
	selectionLabel: "IRC (Server + Nick)",
	docsPath: "/channels/irc",
	docsLabel: "irc",
	blurb: "classic IRC networks; host, nick, channels.",
	order: 80,
	detailLabel: "IRC",
	systemImage: "number",
	markdownCapable: true
};
function normalizePairingTarget(raw) {
	const normalized = normalizeIrcAllowEntry(raw);
	if (!normalized) return "";
	return normalized.split(/[!@]/, 1)[0]?.trim() ?? "";
}
const listIrcDirectoryPeersFromConfig = createResolvedDirectoryEntriesLister({
	kind: "user",
	resolveAccount: adaptScopedAccountAccessor(resolveIrcAccount),
	resolveSources: (account) => [
		account.config.allowFrom ?? [],
		account.config.groupAllowFrom ?? [],
		...Object.values(account.config.groups ?? {}).map((group) => group.allowFrom ?? [])
	],
	normalizeId: (entry) => normalizePairingTarget(entry) || null
});
const listIrcDirectoryGroupsFromConfig = createResolvedDirectoryEntriesLister({
	kind: "group",
	resolveAccount: adaptScopedAccountAccessor(resolveIrcAccount),
	resolveSources: (account) => [account.config.channels ?? [], Object.keys(account.config.groups ?? {})],
	normalizeId: (entry) => {
		const normalized = normalizeIrcMessagingTarget(entry);
		return normalized && isChannelTarget(normalized) ? normalized : null;
	}
});
const ircConfigAdapter = createScopedChannelConfigAdapter({
	sectionKey: "irc",
	listAccountIds: listIrcAccountIds,
	resolveAccount: adaptScopedAccountAccessor(resolveIrcAccount),
	defaultAccountId: resolveDefaultIrcAccountId,
	clearBaseFields: [
		"name",
		"host",
		"port",
		"tls",
		"nick",
		"username",
		"realname",
		"password",
		"passwordFile",
		"channels"
	],
	resolveAllowFrom: (account) => account.config.allowFrom,
	formatAllowFrom: (allowFrom) => formatNormalizedAllowFromEntries({
		allowFrom,
		normalizeEntry: normalizeIrcAllowEntry
	}),
	resolveDefaultTo: (account) => account.config.defaultTo
});
const resolveIrcDmPolicy = createScopedDmSecurityResolver({
	channelKey: "irc",
	resolvePolicy: (account) => account.config.dmPolicy,
	resolveAllowFrom: (account) => account.config.allowFrom,
	policyPathSuffix: "dmPolicy",
	classifyEntryAuthentication: identityEntryAuthenticationClassifier(ircIngressIdentity),
	normalizeEntry: (raw) => normalizeIrcAllowEntry(raw)
});
const collectIrcGroupPolicyWarnings = createAllowlistProviderOpenWarningCollector({
	providerConfigPresent: (cfg) => cfg.channels?.irc !== void 0,
	resolveGroupPolicy: (account) => account.config.groupPolicy,
	buildOpenWarning: {
		surface: "IRC channels",
		openBehavior: "allows all channels and senders (mention-gated)",
		remediation: "Prefer channels.irc.groupPolicy=\"allowlist\" with channels.irc.groups"
	}
});
const collectIrcOpenGroupFindings = createConditionalWarningCollector.findings({
	collectWarnings: collectIrcGroupPolicyWarnings,
	checkId: "channels.irc.groups.open",
	severity: "warn",
	title: "IRC security warning"
});
const collectIrcSecurityWarnings = (params) => [
	...collectIrcOpenGroupFindings(params),
	...!params.account.config.tls ? ["- IRC TLS is disabled (channels.irc.tls=false); traffic and credentials are plaintext."] : [],
	...params.account.config.nickserv?.register ? ["- IRC NickServ registration is enabled (channels.irc.nickserv.register=true); this sends \"REGISTER\" on every connect. Disable after first successful registration."] : [],
	...params.account.config.nickserv?.register && !params.account.config.nickserv.password?.trim() ? ["- IRC NickServ registration is enabled but no NickServ password is resolved; set channels.irc.nickserv.password, channels.irc.nickserv.passwordFile, or IRC_NICKSERV_PASSWORD."] : []
];
const ircPlugin = createChatChannelPlugin({
	base: {
		id: "irc",
		meta: {
			...meta,
			quickstartAllowFrom: true
		},
		setupContract: ircSetupContract,
		setupWizard: ircSetupWizard,
		capabilities: {
			chatTypes: ["direct", "group"],
			media: true,
			blockStreaming: true
		},
		reload: {
			configPrefixes: ["channels.irc"],
			accountScopedRestart: true
		},
		configSchema: IrcChannelConfigSchema,
		config: {
			...ircConfigAdapter,
			hasConfiguredState: ({ env }) => typeof env?.IRC_HOST === "string" && env.IRC_HOST.trim().length > 0 && typeof env?.IRC_NICK === "string" && env.IRC_NICK.trim().length > 0,
			isConfigured: (account) => account.configured,
			describeAccount: (account) => describeAccountSnapshot({
				account,
				configured: account.configured,
				extra: ircAccountDetails(account)
			})
		},
		secrets: {
			secretTargetRegistryEntries,
			collectRuntimeConfigAssignments
		},
		doctor: {
			groupAllowFromFallbackToAllowFrom: false,
			collectMutableAllowlistWarnings: collectIrcMutableAllowlistWarnings
		},
		groups: {
			resolveRequireMention: ({ cfg, accountId, groupId }) => {
				const account = resolveIrcAccount({
					cfg,
					accountId
				});
				if (!groupId) return true;
				return resolveIrcGroupRequireMention({
					groups: account.config.groups,
					target: groupId
				});
			},
			resolveToolPolicy: ({ cfg, accountId, groupId, senderPolicyMode, senderId, senderName, senderUsername, senderE164 }) => {
				const account = resolveIrcAccount({
					cfg,
					accountId
				});
				if (!groupId) return;
				return resolveIrcGroupToolPolicy({
					groups: account.config.groups,
					target: groupId,
					senderPolicyMode,
					senderId,
					senderName,
					senderUsername,
					senderE164
				});
			}
		},
		messaging: {
			targetPrefixes: ["irc"],
			normalizeTarget: normalizeIrcMessagingTarget,
			inferTargetChatType: ({ to }) => {
				const target = normalizeIrcMessagingTarget(to);
				return target ? isChannelTarget(target) ? "group" : "direct" : void 0;
			},
			resolveOutboundSessionRoute: resolveIrcOutboundSessionRoute,
			targetResolver: {
				looksLikeId: looksLikeIrcTargetId,
				hint: "<#channel|nick>"
			}
		},
		message: ircMessageAdapter,
		resolver: { resolveTargets: async ({ inputs, kind }) => {
			return inputs.map((input) => {
				const normalized = normalizeIrcMessagingTarget(input);
				if (!normalized) return {
					input,
					resolved: false,
					note: "invalid IRC target"
				};
				if (kind === "group") {
					const groupId = isChannelTarget(normalized) ? normalized : `#${normalized}`;
					return {
						input,
						resolved: true,
						id: groupId,
						name: groupId
					};
				}
				if (isChannelTarget(normalized)) return {
					input,
					resolved: false,
					note: "expected user target"
				};
				return {
					input,
					resolved: true,
					id: normalized,
					name: normalized
				};
			});
		} },
		directory: createChannelDirectoryAdapter({
			listPeers: async (params) => listIrcDirectoryPeersFromConfig(params),
			listGroups: async (params) => {
				return (await listIrcDirectoryGroupsFromConfig(params)).map((entry) => Object.assign({}, entry, { name: entry.id }));
			}
		}),
		status: createComputedAccountStatusAdapter({
			defaultRuntime: createDefaultChannelRuntimeState(DEFAULT_ACCOUNT_ID),
			buildChannelSummary: ({ account, snapshot }) => ({
				...buildProbeChannelStatusSummary(snapshot),
				host: account.host,
				port: snapshot.port,
				tls: account.tls,
				nick: account.nick
			}),
			probeAccount: async ({ cfg, account, timeoutMs }) => probeIrc(cfg, {
				accountId: account.accountId,
				timeoutMs
			}),
			resolveAccountSnapshot: ({ account }) => ({
				accountId: account.accountId,
				name: account.name,
				enabled: account.enabled,
				configured: account.configured,
				extra: ircAccountDetails(account)
			})
		}),
		gateway: { startAccount: async (ctx) => {
			const account = ctx.account;
			const statusSink = createAccountStatusSink(ctx);
			if (!account.configured) throw new Error(`IRC is not configured for account "${account.accountId}" (need host and nick in channels.irc).`);
			ctx.log?.info?.(`[${account.accountId}] starting IRC provider (${account.host}:${account.port}${account.tls ? " tls" : ""})`);
			const { monitorIrcProvider } = await import("./channel-runtime-CWjSVVm3.mjs");
			await runPassiveAccountLifecycle({
				abortSignal: ctx.abortSignal,
				start: async () => await monitorIrcProvider({
					accountId: account.accountId,
					config: ctx.cfg,
					runtime: ctx.runtime,
					abortSignal: ctx.abortSignal,
					statusSink
				}),
				stop: async (monitor) => {
					await monitor.stop();
				}
			});
		} }
	},
	pairing: { text: {
		idLabel: "ircUser",
		message: PAIRING_APPROVED_MESSAGE,
		normalizeAllowEntry: (entry) => normalizeIrcAllowEntry(entry),
		notify: async ({ cfg, id, message, accountId }) => {
			const target = normalizePairingTarget(id);
			if (!target) throw new Error(`invalid IRC pairing id: ${id}`);
			const { sendMessageIrc } = await import("./channel-runtime-CWjSVVm3.mjs");
			await sendMessageIrc(target, message, {
				cfg,
				accountId
			});
		}
	} },
	security: {
		resolveDmPolicy: resolveIrcDmPolicy,
		collectWarnings: collectIrcSecurityWarnings
	},
	outbound: {
		base: {
			...ircOutboundBaseAdapter,
			sendFormattedText: sendFormattedIrcText
		},
		attachedResults: {
			channel: "irc",
			sendText: ({ onDeliveryResult: _onDeliveryResult, ...ctx }) => ircMessageAdapter.send.text(ctx),
			sendMedia: ({ onDeliveryResult: _onDeliveryResult, mediaUrl, ...ctx }) => ircMessageAdapter.send.media({
				...ctx,
				mediaUrl: mediaUrl ?? ""
			})
		}
	}
});
export { listIrcAccountIds as _, buildIrcConnectOptions as a, parseIrcPrefix as c, sanitizeIrcAssistantText as d, createIrcIngressSubject as f, listEnabledIrcAccounts as g, normalizeIrcAllowEntry as h, sendMessageIrc as i, resolveIrcGroupMatch as l, isChannelTarget as m, ircSetupWizard as n, connectIrcClient as o, ircIngressIdentity as p, ircSetupAdapter as r, parseIrcLine as s, ircPlugin as t, resolveIrcGroupRequireMention as u, resolveDefaultIrcAccountId as v, resolveIrcAccount as y };
