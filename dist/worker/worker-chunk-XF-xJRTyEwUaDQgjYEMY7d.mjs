import{n as e}from"./worker-chunk-Dg_qD-QxNq6UGLr0T1ChTz.mjs";import{A4 as t,Az as n,BY as r,Cz as i,L4 as a,NY as o,Tz as s,cz as c,iQ as l,lz as u,rQ as d,wY as f}from"./worker-chunk-IzF82AFkPp5cprhpDjfNoa.mjs";import{Ad as p,Dh as m,Nd as h,Oh as g,mg as _,pg as v,rh as y}from"./worker-chunk-YmDQBUhbpV6TJYyn5t1-B3.mjs";import{fjt as b,gjt as x}from"./worker-chunk-PjhBOMQfkvSgxNF7qO5VtU.mjs";import{GYt as S,WYt as C}from"./worker-chunk-GV3TKSpvveh4FI9dIONVKl.mjs";import{ov as w,sv as T}from"./worker-chunk-7CVRljB5lI-x_9PNZzobX9.mjs";import{i as E,t as D}from"./worker-chunk-NIR73KgZkNNY_wp9UwV8D_.mjs";import{i as O,n as k}from"./worker-chunk-pKaH7y0lcvn_uccMRe6-BK.mjs";import{n as A,t as j}from"./worker-chunk-yRWLR-LlHKIa2VpI8wviHf.mjs";import{c as M,r as N,t as P}from"./worker-chunk-Is3AqYa4xtp3TlbqNYf7en.mjs";import F from"node:fs";import I from"node:os";import L from"node:path";function resolveDefaultNpmInstallPrefix(){let e=process.platform!==`win32`&&process.getuid?.()===0?`/var/lib/openclaw`:L.join(I.homedir(),`.openclaw`);return L.join(e,`tools`,`node`,`npm`)}function isKnownPathDir(e,t){return e.has(t)||a(t)?.isDirectory()===!0}function isFilesystemRoot(e){return L.dirname(e)===e}function normalizeTrustedPackageManagerRoot(e){let r=e.value?.trim();if(!r||!L.isAbsolute(r))return;let i=L.normalize(r);if(i===`/proc`||i.startsWith(`/proc${L.sep}`))return;if(!e.cwd)return i;let a=L.resolve(e.cwd),o=L.resolve(e.homeDir);if(a===o||isFilesystemRoot(a))return i;if(t(a,i))return;let s=n(i),c=n(a),l=n(o);if(!(c&&c!==l&&!isFilesystemRoot(c)&&s&&t(c,s)))return i}function resolveMiseDataDir(e){let t=process.env.MISE_DATA_DIR;if(t!==void 0)return t;let n=process.env.XDG_DATA_HOME;if(n!==void 0)return L.join(n,`mise`);if(e.platform===`win32`){let t=process.env.LOCALAPPDATA??L.join(e.homeDir,`AppData`,`Local`);return L.join(t,`mise`)}return L.join(e.homeDir,`.local`,`share`,`mise`)}function isolateGatewayCli(e,t,n){try{let r=process.cwd(),anchor=e=>L.isAbsolute(e)?e:`${r}/${e}`,i=[...e].map(anchor),a=M(n),o=P(i,a),s=x(`openclaw`,o,process.env,{useCache:!1});if(!s&&!a.size)return;let c=I.tmpdir(),l=L.isAbsolute(c)?c:T(process.env,`darwin`);if(!L.isAbsolute(l)||l.includes(L.delimiter))throw Error(`The temporary directory cannot be used on PATH.`);let d=F.mkdtempSync(L.join(l,`openclaw-cli-`)),f=L.join(d,`openclaw`),p=L.join(d,`fallback`);u(()=>{F.chmodSync(d,448),F.rmSync(d,{recursive:!0,force:!0})}),a.size&&(F.mkdirSync(p,{mode:448}),F.symlinkSync(f,L.join(p,`openclaw`)));let m=[...e].filter(e=>!L.isAbsolute(e)),h=m.length?`case "$dir" in ${m.map(S).join(`|`)}) dir=${S(r)}/"$dir" ;; esac`:``,g=a.size?`id=$(/usr/bin/stat -L ${I.type()===`Darwin`?`-f`:`-c`} '%d:%i' "$candidate")
    case "$id" in ${[...a].map(S).join(`|`)}) continue ;; esac`:``,_=`#!/bin/sh
selected=${S(s??``)}
cli=$selected
if [ "$0" = ${S(L.join(p,`openclaw`))} ] || [ ! -f "$cli" ] || [ ! -x "$cli" ]; then
  search=$PATH:
  cli=
  while [ -n "$search" ]; do
    dir=\${search%%:*}
    search=\${search#*:}
    [ -n "$dir" ] || continue
    ${h}
    candidate="$dir/openclaw"
    [ -f "$candidate" ] && [ -x "$candidate" ] || continue
    [ "$candidate" -ef "$0" ] && continue
    [ "$candidate" -ef "$selected" ] && continue
    ${g}
    cli=$candidate
    break
  done
  [ -n "$cli" ] || exit 127
fi
${A(t,process.env,i)}
entry=:\${0%/*}:
search=:$PATH:
while [ "\${search#*"$entry"}" != "$search" ]; do
  search=\${search%%"$entry"*}:\${search#*"$entry"}
done
PATH=\${search#:}
PATH=\${PATH%:}
${a.size?`if [ "$0" = ${S(f)} ]; then PATH=${S(p)}:$PATH; fi`:``}
exec "$cli" "$@"
`;return F.writeFileSync(f,_,{flag:`wx`,mode:320}),F.chmodSync(d,320),d}catch(e){process.emitWarning(`Could not start the app's CLI launcher. Plugins will look for openclaw on the normal PATH. If a command fails, reopen OpenClaw.app and retry. ${String(e)}`);return}}function candidateBinDirs(e){let t=process.execPath,n=l(),r=I.homedir(),a=process.platform,o=[],s=[],c=L.dirname(t);if(i(t,F.constants.X_OK)&&o.push(c),i(L.join(c,`openclaw`),F.constants.X_OK)&&o.push(c),g(process.env.OPENCLAW_ALLOW_PROJECT_LOCAL_BIN)&&n){let e=L.join(n,`node_modules`,`.bin`);i(L.join(e,`openclaw`),F.constants.X_OK)&&s.push(e)}o.push(`/usr/bin`,`/bin`),s.push(...E({homeDir:r}).filter(t=>a!==`darwin`||!t.split(L.sep).includes(`.linuxbrew`)||e.has(t)));let u=normalizeTrustedPackageManagerRoot({value:process.env.PNPM_HOME,cwd:n,homeDir:r});u&&s.push(u,L.join(u,`bin`));let d=normalizeTrustedPackageManagerRoot({value:process.env.NPM_CONFIG_PREFIX,cwd:n,homeDir:r});d&&s.push(L.join(d,`bin`));let f=normalizeTrustedPackageManagerRoot({value:L.join(resolveMiseDataDir({homeDir:r,platform:a}),`shims`),cwd:n,homeDir:r});f&&s.push(f),a===`darwin`&&s.push(L.join(r,`Library`,`pnpm`,`bin`),L.join(r,`Library`,`pnpm`));let p=normalizeTrustedPackageManagerRoot({value:process.env.XDG_BIN_HOME,cwd:n,homeDir:r});p&&s.push(p),s.push(L.join(r,`.local`,`bin`)),s.push(L.join(r,`.npm-global`,`bin`)),s.push(L.join(r,`.local`,`share`,`pnpm`,`bin`)),s.push(L.join(r,`.local`,`share`,`pnpm`)),s.push(L.join(r,`.bun`,`bin`)),s.push(L.join(r,`.yarn`,`bin`));let m=resolveDefaultNpmInstallPrefix(),h=normalizeTrustedPackageManagerRoot({value:a===`win32`?m:L.join(m,`bin`),cwd:n,homeDir:r});return{prepend:o.filter(t=>isKnownPathDir(e,t)),append:[...s.filter(t=>isKnownPathDir(e,t)),...h?[h]:[]]}}function ensureOpenClawCliOnPath(){let e=process.env.OPENCLAW_PATH_BOOTSTRAPPED;if(g(e))return;process.env.OPENCLAW_PATH_BOOTSTRAPPED=`1`;let t=process.platform===`darwin`&&_(process.env)?h({argv1:process.argv[1]}):null,n=O(t)?.owner===`macos-app`?t:null,i=(process.env.PATH??``).split(L.delimiter),a=new Set(n?i.filter(Boolean):o(i)),{prepend:s,append:c}=candidateBinDirs(a);if(s.length===0&&c.length===0)return;let l=r([...n?s:o(s),...a,...o(c)]).join(L.delimiter);if(l){let t=n&&isolateGatewayCli(a,n,e);process.env.PATH=t?`${t}${L.delimiter}${l}`:l}}var R=e((()=>{f(),v(),j(),N(),w(),C(),D(),m(),b(),k(),p(),s(),y(),c(),d()}));export{R as n,resolveDefaultNpmInstallPrefix as r,ensureOpenClawCliOnPath as t};