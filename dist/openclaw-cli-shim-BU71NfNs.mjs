import{g as normalizeUniqueStringEntries}from"./string-normalization-Cv4p8aZD.mjs";import{n as normalizeProfileName}from"./profile-name-wquugf6a.mjs";import{t as quoteCliArg}from"./quote-cli-arg-BUHoGELl.mjs";import"./paths-DOTJeWVv.mjs";import{r as resolveStateDir}from"./state-dir-BQota40b.mjs";import{n as quoteCmdScriptArg}from"./cmd-argv-CPpwL8eT.mjs";import{r as renderCmdSetAssignment}from"./cmd-set-DdVng46I.mjs";import{a as GATEWAY_SERVICE_RUNTIME_PID_ENV}from"./constants-Ddyc082f.mjs";import{o as resolveGlobalSingleton}from"./global-singleton-DolL9xGt.mjs";import{n as installAgentGitShim}from"./agent-git-shim-install-DOLwTGhc.mjs";import{m as writeTextAtomic}from"./json-files-DvV_CmdK.mjs";import{n as resolveCurrentOpenClawCliInvocation}from"./openclaw-cli-invocation-C6f3HQet.mjs";import{n as resolveStableNodePath}from"./stable-node-path-UyzhSteS.mjs";import{t as SUPERVISOR_HINT_ENV_VARS}from"./supervisor-markers-1irkqjeo.mjs";import path from"node:path";import fs from"node:fs/promises";
//!src/infra/agent-github-shim.ts
const AGENT_GITHUB_SHIM=`#!/bin/sh
set +x
shim_dir=\${0%/*}
tool=\${0##*/}
family=GH_TOKEN
token=\${GH_TOKEN:-}
if [ -z "$token" ]; then
  family=GH_ENTERPRISE_TOKEN
  token=\${GH_ENTERPRISE_TOKEN:-}
fi
if [ -n "\${OPENCLAW_GITHUB_LAUNCH:-}" ] && [ -n "$token" ]; then
  selection=\${OPENCLAW_GITHUB_LAUNCH#*:}
  hosts=\${selection#*:}/hosts.yml
  section=
  current=
  if [ -f "$hosts" ] && [ ! -L "$hosts" ]; then
    while read -r key value; do
      case $key in
        "\${selection%%:*}:") section=1 ;;
        oauth_token:) [ -z "$section" ] || { current=$value; break; } ;;
      esac
    done 2>/dev/null < "$hosts"
  fi
  case $current in *[!A-Za-z0-9._-]*) current= ;; esac
  if [ "$current" != "$token" ] &&
     [ "$(printf %s "$token" | command -p cksum)" = "\${OPENCLAW_GITHUB_LAUNCH%%:*}" ]; then
    if [ -n "$current" ]; then
      export "$family=$current"
    else
      case "$tool $* " in
        gh\\ *|*\\ push\\ *|*\\ fetch\\ *|*\\ pull\\ *|*\\ clone\\ *|*\\ ls-remote\\ *)
          printf '%s\\n' "OpenClaw could not refresh this command's GitHub credential, so it is using the one it started with. If GitHub returns 401, reconnect GitHub Identity in Settings, then start this command again." >&2 ;;
      esac
    fi
  fi
fi
remaining=\${PATH-}:
PATH=
separator=
while [ -n "$remaining" ]; do
  entry=\${remaining%%:*}
  remaining=\${remaining#*:}
  if [ "$entry" != "$shim_dir" ]; then
    PATH=$PATH$separator$entry
    separator=:
  fi
done
export PATH
[ "\${BASH_ENV:-}" != "$shim_dir/bash-env" ] || unset BASH_ENV
exec "$tool" "$@"
`;
//!src/infra/openclaw-cli-shim.ts
const AGENT_CLI_BIN_DIR=path.join(`tmp`,`agent-cli`);const AGENT_GIT_BIN_DIR=path.join(`tmp`,`agent-git`);const AGENT_GITHUB_BIN_DIR=path.join(`tmp`,`agent-github`);const GATEWAY_IDENTITY_ENV_KEYS=[...SUPERVISOR_HINT_ENV_VARS,GATEWAY_SERVICE_RUNTIME_PID_ENV,`OPENCLAW_SERVICE_MANAGED_ENV_KEYS`,`OPENCLAW_GATEWAY_PORT`,`OPENCLAW_GATEWAY_TOKEN`,`OPENCLAW_GATEWAY_PASSWORD`];const gatewayAgentCliState=resolveGlobalSingleton(Symbol.for(`openclaw.gatewayAgentCliShim`),()=>({}),e=>{e.binDir=void 0;e.gitBinDir=void 0;e.githubBinDir=void 0});async function prepareGatewayAgentCliShim(){const e=process.env;const t=process.platform;const n=resolveCurrentOpenClawCliInvocation([]);const r=await resolveStableNodePath(n.command);const i=normalizeProfileName(e.OPENCLAW_PROFILE);const a=path.join(resolveStateDir(e),AGENT_CLI_BIN_DIR);const o=path.join(a,t===`win32`?`openclaw.cmd`:`openclaw`);const s=[...n.args,...i?[`--profile`,i]:[]];const c={delayedExpansion:false};const render=e=>e.map(([e,n])=>t===`win32`?renderCmdSetAssignment(e,n,c):`export ${e}=${quoteCliArg(n)}`);const l=render(Object.entries(n.env??{}));const u=GATEWAY_IDENTITY_ENV_KEYS.flatMap(n=>{const r=e[n];if(!r)return[];const[i]=render([[n,r]]);return[t===`win32`?`if not defined ${n} ${i}`:`[ -n "\${${n}+x}" ] || ${i}`]});const d=`${e.OPENCLAW_STATE_DIR??``}|${e.OPENCLAW_CONFIG_PATH??``}`;const f=t===`win32`?[`@echo off`,`setlocal DisableDelayedExpansion`,...l,...u.length>0?[`if not "%OPENCLAW_STATE_DIR%|%OPENCLAW_CONFIG_PATH%"=="${d.replace(/%/g,`%%`)}" goto launch`,...u,`:launch`]:[],`${[r,...s].map(e=>quoteCmdScriptArg(e,c)).join(` `)} %*`,``].join(`\r
`):`#!/bin/sh
set -eu
${[...l,...u.length>0?[`if [ "\${OPENCLAW_STATE_DIR-}|\${OPENCLAW_CONFIG_PATH-}" = ${quoteCliArg(d)} ]; then`,...u.map(e=>`  ${e}`),`fi`]:[]].join(`
`)}
exec ${[r,...s].map(quoteCliArg).join(` `)} "$@"
`;await fs.mkdir(a,{recursive:true,mode:448});await fs.chmod(a,448).catch(()=>void 0);await writeTextAtomic(o,f,{mode:448,dirMode:448,durable:false,tempPrefix:`openclaw-agent-cli`});gatewayAgentCliState.binDir=a;if(t!==`win32`){const t=path.join(resolveStateDir(e),AGENT_GIT_BIN_DIR);await installAgentGitShim(t,e.PATH??``);gatewayAgentCliState.gitBinDir=t;const n=path.join(resolveStateDir(e),AGENT_GITHUB_BIN_DIR);const r=quoteCliArg(n);const i={gh:AGENT_GITHUB_SHIM,git:AGENT_GITHUB_SHIM,"bash-env":`case $PATH in ${r}:*) ;; *) PATH=${r}:$PATH ;; esac\n`};for(const[e,t]of Object.entries(i))await writeTextAtomic(path.join(n,e),t,{mode:448,dirMode:448,durable:false,tempPrefix:`openclaw-agent-github`});gatewayAgentCliState.githubBinDir=n}}function omitGatewayIdentityEnv(e){if(!gatewayAgentCliState.binDir)return e;for(const t of GATEWAY_IDENTITY_ENV_KEYS)delete e[t];return e}const getGatewayAgentGitBinDir=()=>gatewayAgentCliState.gitBinDir;const getGatewayAgentGitHubBinDir=()=>gatewayAgentCliState.githubBinDir;function clearGatewayAgentCliShim(){gatewayAgentCliState.binDir=void 0;gatewayAgentCliState.gitBinDir=void 0;gatewayAgentCliState.githubBinDir=void 0}function mergeGatewayAgentCliPath(e){const t=normalizeUniqueStringEntries([...gatewayAgentCliState.binDir?[gatewayAgentCliState.binDir]:[],...gatewayAgentCliState.gitBinDir?[gatewayAgentCliState.gitBinDir]:[],...e??[]]);return t.length>0?t:void 0}function omitGatewayAgentCliPath(e){return e.filter(e=>e!==gatewayAgentCliState.binDir&&e!==gatewayAgentCliState.gitBinDir)}export{omitGatewayAgentCliPath as a,mergeGatewayAgentCliPath as i,getGatewayAgentGitBinDir as n,omitGatewayIdentityEnv as o,getGatewayAgentGitHubBinDir as r,prepareGatewayAgentCliShim as s,clearGatewayAgentCliShim as t};