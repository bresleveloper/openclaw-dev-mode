import { spawnOomScoreAdjusted } from "openclaw/plugin-sdk/process-runtime";
// extensions/acpx/src/native-cli-sign-in.ts
const SIGN_IN_ENV_NAMES = /* @__PURE__ */ new Set([
	"HOME",
	"USER",
	"LOGNAME",
	"PATH",
	"SHELL",
	"TMPDIR",
	"TEMP",
	"TMP",
	"LANG",
	"TERM",
	"TZ",
	"HTTPS_PROXY",
	"HTTP_PROXY",
	"ALL_PROXY",
	"NO_PROXY",
	"https_proxy",
	"http_proxy",
	"all_proxy",
	"no_proxy",
	"SSH_TTY",
	"SSH_CONNECTION",
	"SSH_CLIENT",
	"DBUS_SESSION_BUS_ADDRESS",
	"SYSTEMROOT",
	"SYSTEMDRIVE",
	"USERPROFILE",
	"APPDATA",
	"LOCALAPPDATA",
	"PROGRAMDATA",
	"COMSPEC",
	"PATHEXT"
]);
const SIGN_IN_ENV_PREFIXES = ["LC_", "XDG_"];
const ESSENTIAL_ENV_NAMES = /* @__PURE__ */ new Set([
	"PATH",
	"HOME",
	"USER",
	"LOGNAME",
	"SHELL",
	"LANG",
	"LANGUAGE",
	"TZ",
	"TMPDIR",
	"TMP",
	"TEMP",
	"SYSTEMROOT",
	"WINDIR",
	"SYSTEMDRIVE",
	"COMSPEC",
	"PATHEXT",
	"USERPROFILE",
	"HOMEDRIVE",
	"HOMEPATH",
	"USERNAME",
	"USERDOMAIN",
	"APPDATA",
	"LOCALAPPDATA"
]);
const SIGN_IN_URL = /https:\/\/accounts\.google\.com\/\S+(?=\s)/u;
const OUTPUT_LIMIT = 65536;
function nativeCliEnvironment(policy) {
	const blockedNames = new Set(policy.block ?? []);
	const allowedNames = policy.allow ? /* @__PURE__ */ new Set([...ESSENTIAL_ENV_NAMES, ...policy.allow]) : null;
	const env = {};
	for (const [name, value] of Object.entries(process.env)) if (((allowedNames ? allowedNames.has(name) : SIGN_IN_ENV_NAMES.has(name)) || SIGN_IN_ENV_PREFIXES.some((prefix) => name.startsWith(prefix))) && !blockedNames.has(name) && value !== void 0) env[name] = value;
	return env;
}
function lastDiagnostic(output) {
	const lines = output.split("\n");
	if (output.length === OUTPUT_LIMIT) lines.shift();
	return lines.findLast((line) => line.trim() && !line.includes("://"))?.trim();
}
async function runNativeCliSignIn(params) {
	const { ctx } = params;
	ctx.signal.throwIfAborted();
	const [command = "", ...args] = params.command;
	const child = spawnOomScoreAdjusted(command, args, {
		shell: false,
		env: nativeCliEnvironment({
			allow: params.agentProcessEnvAllow,
			block: params.agentProcessEnvBlock
		}),
		stdio: [
			"pipe",
			"pipe",
			"pipe"
		],
		windowsHide: true
	});
	const kill = () => child.kill();
	ctx.signal.addEventListener("abort", kill, { once: true });
	const output = {
		stdout: "",
		stderr: ""
	};
	let lastLine = "";
	const urlFound = new Promise((resolve) => {
		for (const stream of ["stdout", "stderr"]) child[stream].setEncoding("utf8").on("data", (chunk) => {
			output[stream] = (output[stream] + chunk).slice(-65536);
			const url = SIGN_IN_URL.exec(output[stream])?.[0];
			if (url) resolve(url);
		});
	});
	const exited = new Promise((resolve, reject) => {
		child.once("error", reject);
		child.once("close", (code) => {
			lastLine = lastDiagnostic(output.stderr) || lastDiagnostic(output.stdout) || "";
			resolve(code);
		});
	});
	try {
		const first = await Promise.race([urlFound, exited.then(() => void 0)]);
		if (first === void 0) throw new Error(`${params.label} did not start its sign-in. ${lastLine}`.trim());
		ctx.assertCurrent();
		await ctx.openUrl(first);
		const loginEnded = new AbortController();
		exited.then(() => loginEnded.abort(), () => loginEnded.abort());
		let answer;
		try {
			answer = await ctx.prompt("Sign in, then paste the code or the full address of the page you land on.", loginEnded.signal);
		} catch (error) {
			ctx.signal.throwIfAborted();
			if (loginEnded.signal.aborted) throw new Error(`${params.label} sign-in stopped${lastLine ? `: ${lastLine}` : ""}. Start sign-in again.`, { cause: error });
			throw error;
		}
		ctx.assertCurrent();
		if (!child.stdin) throw new Error(`${params.label} sign-in input is unavailable. Start sign-in again.`);
		child.stdin.end(`${answer.trim()}\n`);
		const code = await exited;
		ctx.signal.throwIfAborted();
		if (code !== 0) throw new Error(`${params.label} sign-in did not finish${lastLine ? `: ${lastLine}` : ""}. Start sign-in again.`);
	} finally {
		ctx.signal.removeEventListener("abort", kill);
		if (child.exitCode === null && child.signalCode === null) child.kill();
	}
}
export { runNativeCliSignIn as n, nativeCliEnvironment as t };
