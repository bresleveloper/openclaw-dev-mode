import{$ as e,$t as t,At as n,B as r,Bt as i,Dr as a,Dt as o,Et as s,Fn as c,Ft as l,G as u,Gn as d,Gt as f,H as p,I as m,It as h,J as g,Jt as _,Kn as v,Ln as ee,Lt as y,Mt as b,Nn as te,Nt as x,Ot as ne,Pn as S,Pt as re,Qt as ie,R as ae,Rt as oe,Sr as se,U as ce,Un as le,Ut as ue,V as de,Vt as fe,Wn as pe,X as me,Xt as he,Y as ge,Yt as _e,Z as ve,Zt as ye,ar as be,at as xe,br as C,c as Se,cn as Ce,dr as we,et as Te,fr as Ee,hr as De,ir as Oe,it as ke,jn as Ae,jt as je,kn as Me,kt as Ne,mr as Pe,nr as Fe,or as Ie,ot as Le,p as Re,rn as ze,rr as w,s as Be,sr as Ve,st as He,tn as Ue,v as We,wr as T,xr as Ge,y as Ke,zt as qe}from"./openclaw-state-lease-heartbeat.worker-node-version-CA2TStgL.mjs";import{$ as Je,$t as Ye,A as Xe,B as Ze,C as Qe,D as $e,F as E,G as et,Gt as tt,H as D,I as nt,J as rt,K as it,Kt as at,L as ot,M as st,N as ct,P as lt,Q as ut,R as dt,S as ft,T as pt,U as mt,V as ht,W as gt,Wt as _t,X as vt,Y as yt,Z as bt,Zt as xt,_ as St,a as Ct,an as wt,at as Tt,b as Et,c as Dt,d as Ot,en as kt,et as At,f as jt,g as Mt,h as Nt,i as Pt,in as Ft,k as It,m as Lt,nn as Rt,nt as zt,o as Bt,ot as Vt,p as Ht,q as Ut,qt as Wt,r as Gt,rn as O,rt as Kt,s as qt,tn as Jt,tt as Yt,v as Xt,x as Zt,y as Qt,z as $t}from"./openclaw-state-lease-heartbeat.worker.js";import{$ as en,C as tn,E as nn,I as rn,J as k,Q as an,R as on,St as sn,Tt as cn,Z as ln,a as un,at as A,bt as dn,et as fn,f as pn,g as mn,gt as hn,ht as gn,i as _n,it as vn,k as yn,m as bn,mt as xn,n as Sn,o as Cn,pt as wn,q as Tn,s as En,t as Dn,tt as On,ut as kn,vt as An,yt as j}from"./openclaw-state-lease-heartbeat.worker-subsystem-DpbYEZv7.mjs";import{S as jn,_ as Mn,b as Nn,c as Pn,f as Fn,g as In,h as Ln,m as Rn,r as zn,u as Bn,v as Vn,x as Hn,y as Un}from"./openclaw-state-lease-heartbeat.worker-worker-task-pool-WaHO3z7T.mjs";import{i as Wn}from"./openclaw-state-lease-heartbeat.worker-runtime-binary-DP6axIQO.mjs";import"./openclaw-state-lease-heartbeat.worker-windows-appcontainer-spawn-DQTLqpb9.mjs";import{l as Gn,p as Kn}from"./openclaw-state-lease-heartbeat.worker-pid-alive-XNUHHx3o.mjs";import{t as qn}from"./openclaw-state-lease-heartbeat.worker-runtime-worker-url-CjirJkMk.mjs";import{i as Jn,n as Yn,r as Xn,t as Zn}from"./openclaw-state-lease-heartbeat.worker-error-graph-internal-vTV_951I.mjs";import{$ as M,D as Qn,I as $n,K as er,N as tr,U as nr,X as N,Y as rr,at as ir,ct as ar,dt as or,ft as sr,ht as P,lt as cr,pt as lr,st as ur,u as dr,ut as fr}from"./openclaw-state-lease-heartbeat.worker-root-file-H2ryOmli.mjs";import"node:module";import{MessageChannel as pr,isMainThread as mr,receiveMessageOnPort as hr,threadId as gr}from"node:worker_threads";import{AsyncLocalStorage as F}from"node:async_hooks";import{createHash as _r,randomUUID as vr}from"node:crypto";import I from"node:path";import L,{existsSync as yr,realpathSync as br}from"node:fs";import"node:os";import"node:fs/promises";import{promisify as xr,toUSVString as Sr,types as Cr}from"node:util";import{fileURLToPath as wr}from"node:url";import Tr,{execFile as Er,spawnSync as Dr}from"node:child_process";import{deserialize as Or,serialize as kr}from"node:v8";import{channel as Ar}from"node:diagnostics_channel";import{setMaxListeners as jr}from"node:events";import"semver";import{Socket as Mr}from"node:net";function toStringifiedError(e){return e instanceof Error?e:Error(String(e))}const Nr=`ai.openclaw.node`,Pr=`OpenClaw Node`;function normalizeGatewayProfile(e){let t=e?.trim();return t&&hn(t)!=="default"?t:null}function resolveGatewayProfileSuffix(e){let t=normalizeGatewayProfile(e);return t?`-${t}`:``}function resolveNodeLaunchAgentLabel(e){let t=normalizeGatewayProfile(e);return t?`${Nr}.${t}`:Nr}function resolveNodeSystemdServiceName(e){return`openclaw-node${resolveGatewayProfileSuffix(e)}`}function resolveNodeWindowsTaskName(e){let t=normalizeGatewayProfile(e);return t?`${Pr} (${t})`:Pr}function resolveNodeServiceIdentityEnvironment(e={}){let t=e.OPENCLAW_PROFILE;return{OPENCLAW_PROFILE:t,OPENCLAW_LAUNCHD_LABEL:resolveNodeLaunchAgentLabel(t),OPENCLAW_SYSTEMD_UNIT:resolveNodeSystemdServiceName(t),OPENCLAW_WINDOWS_TASK_NAME:resolveNodeWindowsTaskName(t),OPENCLAW_WINDOWS_TASK_HIDDEN_LAUNCHER:`1`,OPENCLAW_TASK_SCRIPT_NAME:`node.cmd`,OPENCLAW_LOG_PREFIX:`node${resolveGatewayProfileSuffix(t)}`,OPENCLAW_SERVICE_MARKER:`openclaw`,OPENCLAW_SERVICE_KIND:`node`}}const Fr=[`byte`,`kilo`,`mega`,`giga`,`tera`],Ir={iec:{base:1024,labels:[`B`,`KiB`,`MiB`,`GiB`,`TiB`]},"legacy-binary":{base:1024,labels:[`B`,`KB`,`MB`,`GB`,`TB`]}};function formatByteSize(e,t){let{base:n,labels:r}=Ir[t.style],i=Fr.indexOf(t.maxUnit),a=0,o=e;for(;o>=n&&a<i;)o/=n,a+=1;for(;;){let e=yn(Fr[a],`byte-size unit`),s=yn(r[a],`byte-size label`),c=typeof t.fractionDigits==`function`?t.fractionDigits(o,e):t.fractionDigits;if(c===null)return`${o}${t.separator}${s}`;let l=t.floorUnits?.includes(e)?Math.floor(o*10**c)/10**c:o;if(a<i&&Number(l.toFixed(c))>=n)o/=n,a+=1;else return`${l.toFixed(c)}${t.separator}${s}`}}function nativeGuidance(e,t){switch(e){case`disabled`:return`If native loading is intended, ${t===`programmatic configuration`?`call configureFsSafeNative({ mode: "auto" }) or configureFsSafeNative({ mode: "require" })`:`set ${t}=auto or ${t}=require`}; keep intentional off settings.`;case`unsupported-target`:return`Portable mode is expected on this target.`;case`package-missing`:return`Reinstall with optional dependencies included: npm --include=optional, or pnpm without --no-optional / optional=false. Check the lockfile and registry mirror.`;case`load-failed`:return`Check Node architecture, Linux libc compatibility, package dependencies, and OS code-integrity policy. Reinstalling identical bytes may not help.`;case`capability-missing`:return`Use matching fs-safe and platform-package versions; some targets intentionally provide only a subset of capabilities.`;default:return}}const Lr=/* @__PURE__ */ new Set;function fallbackReason(e){let t=or(...e),n=t.packageName===void 0?`No native package is published for ${t.target}.`:`Expected ${t.packageName}@${t.packageVersion}.`,r=nativeGuidance(t.reason,lr().source);switch(t.reason){case`disabled`:return`native support is disabled by ${t.source} (disabled). ${n} ${r}`;case`unsupported-target`:return`the target ${t.target} is unsupported (unsupported-target). ${n} ${r}`;case`package-missing`:return`the selected native package could not be resolved (package-missing). ${n} ${r}`;case`load-failed`:return`the native package could not be loaded (load-failed: ${t.code}). ${n} ${r}`;case`capability-missing`:return`the native package lacks requested functions (capability-missing: ${t.capabilities.join(`, `)}). ${n} ${r}`;default:return`the requested native operation is unavailable (${t.reason}). ${n}`}}function warnNativeFallback(e,t,...n){Lr.has(e)||(Lr.add(e),process.emitWarning(`${e} is using its portable fallback because ${fallbackReason(n)} ${t}`,{code:`FS_SAFE_NATIVE_FALLBACK`,type:`FsSafeWarning`}))}function windowsSecurityHelperPath(){return wr(new URL(`./windows-security-helper.exe`,new URL(`dist/windows-security-helper.js`,import.meta.resolve(`@openclaw/fs-safe/package.json`)).href))}function explainWindowsSecurityHelperFailure(e){e.message+=`; Windows security helper could not complete; rebuild with pnpm build:windows-helper or reinstall @openclaw/fs-safe`}xr(Er);const Rr=3e4;function formatPermissionErrorDetail(e){let t=Qn(e.slice(0,401));return t.length>400?`${t.slice(0,399)}…`:t}const zr=Cr.isUint8Array,Br=Uint8Array,Vr=Object.getPrototypeOf(Br.prototype),Hr=Object.getOwnPropertyDescriptor(Vr,`buffer`).get,Ur=Object.getOwnPropertyDescriptor(Vr,`byteOffset`).get,Wr=Object.getOwnPropertyDescriptor(Vr,`byteLength`).get,Gr=Object.getOwnPropertyDescriptor(Vr,`set`).value,Kr=TextDecoder.prototype.decode,qr=new TextDecoder(`utf-8`,{fatal:!1,ignoreBOM:!0}),Jr=1600;function isInspectableCaughtObject(e){if((typeof e!=`object`||!e)&&typeof e!=`function`)return!1;try{return!Cr.isProxy(e)}catch{return!1}}function dataProperty(e,t){let n=e;for(let e=0;n!==null&&e<4;e+=1){if(!isInspectableCaughtObject(n))return;let e;try{e=Object.getOwnPropertyDescriptor(n,t)}catch{return}if(e)return Object.hasOwn(e,`value`)?e:void 0;try{n=Object.getPrototypeOf(n)}catch{return}}}function formatBoundedCaughtDetail(e,t=!1){let n=t||e.length>400,r=formatPermissionErrorDetail(e.slice(0,400));return!n||r.endsWith(`…`)?r:`${r.slice(0,399)}…`}function safeStderr(e){if(typeof e==`string`)return formatBoundedCaughtDetail(e);try{if(!zr(e))return``;let t=Reflect.apply(Hr,e,[]),n=Reflect.apply(Ur,e,[]),r=Reflect.apply(Wr,e,[]),i=r<Jr?r:Jr,a=new Br(t,n,i),o=new Br(i);return Reflect.apply(Gr,o,[a,0]),formatBoundedCaughtDetail(Reflect.apply(Kr,qr,[o]),r>i)}catch{return``}}function commandFailureFields(e){let t=dataProperty(e,`killed`),n=dataProperty(e,`code`),r=dataProperty(e,`signal`),i=dataProperty(e,`stderr`);return{found:!!(t||n||r||i),timedOut:t?.value===!0&&r?.value===`SIGKILL`,exitCode:typeof n?.value==`number`?n.value:null,signal:typeof r?.value==`string`?r.value:null,stderr:i?safeStderr(i.value):``}}var PermissionCommandError=class extends Error{command;durationMs;timedOut;exitCode;signal;stderr;constructor(e,t,n,r=Rr){let i=commandFailureFields(n);super(i.timedOut?`Windows permission inspection timed out after ${r}ms`:`Windows permission command ${formatPermissionErrorDetail(I.win32.basename(e))} failed (exit code ${i.exitCode}, signal ${formatPermissionErrorDetail(i.signal??`none`)})`,{cause:n}),this.name=`PermissionCommandError`,this.command=e,this.durationMs=Math.round(t),this.timedOut=i.timedOut,this.exitCode=i.exitCode,this.signal=i.signal,this.stderr=i.stderr}};function unverified(e,t){throw new P(`permission-unverified`,e,t===void 0?{}:{cause:t})}const Yr=/^[0-9a-f]{16}:[0-9a-f]{32}$/;function isFullIdentity(e){return typeof e==`string`&&e.length===49&&Yr.test(e)}function assertIdentity(e){if(!isFullIdentity(e))throw TypeError(`Windows security operation requires a complete file identity`)}function command(e,t){let n=t.targetPath??``;if(n.includes(`\0`))throw Object.assign(/* @__PURE__ */ Error(`Windows path contains a NUL byte`),{code:`EINVAL`});if((t.fd!==void 0||e===`descriptor`||e===`protect-file`||e===`verify-file`)&&(typeof t.fd!=`number`||!Number.isInteger(t.fd)||t.fd<0||t.fd>2147483647)&&unverified(`Windows security inspection requires a valid descriptor`),t.expectedParentIdentity!==void 0&&assertIdentity(t.expectedParentIdentity),t.expectedFileIdentity!==void 0&&assertIdentity(t.expectedFileIdentity),t.expectedLinks!==void 0&&(!Number.isInteger(t.expectedLinks)||t.expectedLinks<1||t.expectedLinks>4294967295))throw TypeError(`Windows security operation requires a positive uint32 link count`);return{file:windowsSecurityHelperPath(),args:[e],env:{...process.env,FS_SAFE_WINDOWS_SECURITY_PATH:n,FS_SAFE_WINDOWS_SECURITY_REQUIRE_PRIVATE:t.requirePrivate?`1`:`0`,FS_SAFE_WINDOWS_SECURITY_PARENT_IDENTITY:t.expectedParentIdentity??``,FS_SAFE_WINDOWS_SECURITY_FILE_IDENTITY:t.expectedFileIdentity??``,FS_SAFE_WINDOWS_SECURITY_EXPECTED_LINKS:String(t.expectedLinks??1)}}}function record(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function parseReply(e,t){try{return parseReplyValue(e,t)}catch(e){throw t===`create`&&e instanceof Error&&e.code!==`EEXIST`&&Object.assign(e,{creationOutcome:`unconfirmed`}),e}}function parseReplyValue(e,t){let n;try{n=JSON.parse(e.trim())}catch(e){unverified(`Windows security command returned invalid data`,e)}if(record(n)&&typeof n.ok==`boolean`||unverified(`Windows security command returned an incomplete response`),!n.ok){if(t===`paths`&&(n.code===`helper-unavailable`||n.code===`too-large`)&&typeof n.message==`string`)throw new P(n.code,n.message);let e=/* @__PURE__ */ new Set([`EACCES`,`EPERM`,`EEXIST`,`ENOENT`,`ENOTSUP`,`EIO`,`EBADF`,`ELOOP`,`ENOTDIR`,`EINVAL`,`ENOSPC`,`EBUSY`]);typeof n.code==`string`&&e.has(n.code)&&typeof n.message==`string`||unverified(`Windows security command returned an invalid failure`),n.errno!==void 0&&(typeof n.errno!=`number`||!Number.isInteger(n.errno)||n.errno<0||n.errno>4294967295)&&unverified(`Windows security command returned an invalid native error number`);let r=Object.assign(Error(n.message),{code:n.code});throw n.errno!==void 0&&Object.defineProperty(r,"errno",{value:n.errno,enumerable:!0,configurable:!0,writable:!0}),r}return t!==`create`||record(n.result)&&n.result.created===!0&&isFullIdentity(n.result.identity)||unverified(`Windows security command did not verify private-directory creation`),n.result}function explainHelperFailure(e,t){t.endsWith(`windows-security-helper.exe`)&&explainWindowsSecurityHelperFailure(e)}function executeSync(e,t){cr();let{file:n,args:r,env:i}=command(e,t),a=performance.now(),o=Dr(n,r,{encoding:`utf8`,windowsHide:!0,env:i,stdio:[t.fd??`ignore`,`pipe`,`pipe`],timeout:Rr,killSignal:`SIGKILL`,maxBuffer:1048576});if(o.error||o.status!==0){let t=new PermissionCommandError(n,performance.now()-a,{cause:o.error,code:o.status,signal:o.error?.code===`ETIMEDOUT`?`SIGKILL`:o.signal,stderr:o.stderr,killed:o.error?.code===`ETIMEDOUT`,...e===`create`?{creationOutcome:`unconfirmed`}:{}});throw explainHelperFailure(t,n),e===`create`&&Object.assign(t,{creationOutcome:`unconfirmed`}),t}return parseReply(o.stdout,e)}function createPrivateWindowsDirectoryCommandSync(e,t){return fullIdentityReceipt(executeSync(`create`,{targetPath:e,expectedParentIdentity:t}))}function fullIdentityReceipt(e,t){if(record(e)&&isFullIdentity(e.identity)||unverified(`Windows security command returned an incomplete file identity`),t!==void 0&&e.identity!==t)throw new P(`path-mismatch`,`Windows security command observed a different file`);return{identity:e.identity}}function inspectWindowsDirectoryCommandSync(e,t){return fullIdentityReceipt(executeSync(`directory`,{targetPath:e,requirePrivate:t}))}function resolveCreationPermissions(e,t){let n=e.private,r=e.mode;if(n!==void 0&&typeof n!=`boolean`)throw TypeError(`private must be a boolean`);if(r!==void 0&&(!Number.isInteger(r)||r<0||r>4095))throw RangeError(`mode must contain only permission bits`);if(n&&r!==void 0&&r&3647)throw new P(`insecure-permissions`,`private creation requires owner-only permission bits`);return n&&assertDarwinPrivateCreationAvailable(),n&&t&&assertDarwinPrivateDirectoryMode(r??448),{private:n===!0,mode:r??(n?t?448:384:void 0)}}function assertPrivatePosixDirectory(e){if(typeof process.getuid!=`function`||e.uid!==BigInt(process.getuid()))throw new P(`not-owned`,`private directory must belong to the current user`);if((e.mode&3647n)!=0n)throw new P(`insecure-permissions`,`existing directory is not private`)}function unavailable(){throw new P(`helper-unavailable`,`private Windows creation requires an up-to-date native helper`)}function commandFallback(e){sr().mode===`require`&&unavailable(),warnNativeFallback(`windows-private-creation`,`Private Windows creation launches the packaged .NET helper for each check or creation.`,e)}function creationOperation(e){let t=fr(),n=t?.[e];if(typeof n==`function`)return n.bind(t);commandFallback(e)}function inspectCreationDirectorySync(e,t){ir(e,`filesystem`);let n=creationOperation(`inspectWindowsDirectory`);return(n?n(e,t):inspectWindowsDirectoryCommandSync(e,t)).identity}function assertPrivateDirectorySync(e){let t=$n(e);process.platform===`win32`?inspectCreationDirectorySync(e,!0):(assertPrivatePosixDirectory(t),assertDarwinCreationDirectoryAcl(e,t)),$n(e,t)}function inspector(){let e=fr();if(typeof e?.inspectDarwinAcl!=`function`)throw new P(`helper-unavailable`,`private Darwin creation requires native descriptor ACL inspection`);return e.inspectDarwinAcl.bind(e)}function assertDarwinPrivateCreationAvailable(){process.platform===`darwin`&&inspector()}function assertDarwinPrivateDirectoryMode(e){if(process.platform===`darwin`&&!(e&~process.umask()&320))throw new P(`helper-unavailable`,`private Darwin directory ACL inspection requires owner read or search permission`)}function assertDarwinCreationAcl(e,t){if(process.platform!==`darwin`)return;let n=inspector()(e,t)?.state;if(n===`present`)throw new P(`insecure-permissions`,t?`private creation parent has inheritable Darwin ACL entries`:`private creation object has Darwin ACL entries`);if(n!==`absent`&&n!==`empty`)throw new P(`helper-unavailable`,`native Darwin ACL inspection returned incomplete facts`)}function assertDarwinCreationDirectoryAcl(e,t,n){if(process.platform!==`darwin`)return;assertDarwinPrivateCreationAvailable();let r;try{r=L.openSync(e,_t())}catch(t){if(t.code!==`EACCES`)throw t;let n=tt();if(!n)throw t;try{r=L.openSync(e,n.flags|L.constants.O_DIRECTORY|L.constants.O_NOFOLLOW|L.constants.O_NONBLOCK)}catch(e){throw e.code===`EACCES`?new P(`helper-unavailable`,`private Darwin directory ACL inspection requires owner read or search permission`,{cause:e}):e}}try{if(!nr(()=>L.fstatSync(r,{bigint:!0}),t).isDirectory())throw new P(`path-mismatch`,`ACL target is not the admitted directory`);assertDarwinCreationAcl(r,n),$n(e,t)}finally{L.closeSync(r)}}function assertBeforeCreation(e,t,n,r){t.private&&assertDarwinCreationDirectoryAcl(e.parent.dir,e.parent.stat,r),Wt(n?.(),`assertBeforeMutation`),(n!==void 0||t.private)&&e.assertParent(),t.private&&r===`directory`&&assertDarwinPrivateDirectoryMode(t.mode),t.private&&assertDarwinCreationDirectoryAcl(e.parent.dir,e.parent.stat,r)}function prepareCreationPath(e,t){if(t&&={dev:t.dev,ino:t.ino,realPath:t.realPath},rr(e),ir(e,`filesystem`),process.platform===`win32`&&e.replaceAll(`/`,`\\`).split(`\\`).some(e=>e.endsWith(`.`)||e.endsWith(` `)))throw new P(`invalid-path`,`creation path contains an ambiguous Windows component`);let n=ur(e),r=I.dirname(n);if(n===r||e.length===0)throw new P(`invalid-path`,`creation requires a child name`);t&&tr(r,t);let i=$n(r),a=ar.native(r),o={dir:r,realPath:a,stat:i},assertParent=()=>{tr(r,{dev:i.dev,ino:i.ino,realPath:a}),t&&tr(r,t)};return assertParent(),{target:n,parent:o,assertParent}}function creationCollision(e){return e?.code===`EEXIST`?new P(`already-exists`,`creation target already exists`,{cause:e}):e}function directoryAdoptionFailure(e,t,n){return new P(`helper-failed`,`created directory admission failed`,{cause:e,details:{publication:{status:`published`},path:t,cleanup:`preserved`,...n===void 0?{}:{windowsIdentity:n}}})}function privateDirectoryBackend(){let e=fr();if(typeof e?.createPrivateDirectoryWithParentIdentity==`function`)return e.createPrivateDirectoryWithParentIdentity.bind(e);if(sr().mode===`require`)throw new P(`helper-unavailable`,`private directory creation requires an up-to-date native parent identity capability`);warnNativeFallback(`windows-private-directory`,`Private Windows directory creation launches the packaged .NET helper for each check or creation.`,`createPrivateDirectoryWithParentIdentity`)}function createDirectorySync(e,t={}){createDirectoryWithReceiptSync(e,t,{})}function createDirectoryWithReceiptSync(e,t={},n={}){let r=resolveCreationPermissions(t,!0),i=t.assertBeforeMutation,a=prepareCreationPath(e,n.expectedParentIdentity),o=r.private&&process.platform===`win32`?privateDirectoryBackend():void 0,s=r.private&&process.platform===`win32`?inspectCreationDirectorySync(a.parent.dir,!1):void 0;assertBeforeCreation(a,r,i,`directory`);let c=!1,l;try{if(s!==void 0){let e=o?o(a.target,s):createPrivateWindowsDirectoryCommandSync(a.target,s);if(c=!0,l=e.identity,inspectCreationDirectorySync(a.target,!0)!==e.identity)throw new P(`path-mismatch`,`created private directory changed before adoption`)}else L.mkdirSync(a.target,{mode:r.mode}),c=!0,r.private&&assertPrivateDirectorySync(a.target);return a.assertParent(),{stat:$n(a.target),windowsIdentity:l}}catch(e){throw c?directoryAdoptionFailure(e,a.target,l):creationCollision(e)}}function finiteNonNegativeNumber(e){let t=Number(e);return Number.isFinite(t)&&t>=0?t:null}function findExistingDiskSpacePath(e){let t=I.resolve(e);for(;;)try{return L.statSync(t).isDirectory()?t:I.dirname(t)}catch{let e=I.dirname(t);if(e===t)return null;t=e}}function tryReadDiskSpace(e){let t=findExistingDiskSpacePath(e);if(!t)return null;try{let n=L.statfsSync(t),r=finiteNonNegativeNumber(n.bsize),i=finiteNonNegativeNumber(n.bavail);if(r===null||i===null)return null;let a=finiteNonNegativeNumber(n.blocks);return{targetPath:e,checkedPath:t,availableBytes:r*i,totalBytes:a===null?null:r*a}}catch{return null}}function preparePostgresQuery(e){let t=``,n=0,r=!0,i,a;for(let o=0;o<e.length;){let s=e.slice(o),c=/^(?:[eE]'(?:\\[\s\S]|''|[^'\\])*'|'(?:''|[^'])*'|"(?:""|[^"])*"|`(?:``|[^`])*`|\[[^\]]*\]|--[^\n]*(?:\n|$))/.exec(s),l=/^\$(?:[A-Za-z_][A-Za-z_0-9]*)?\$/.exec(s)?.[0];if(s.startsWith(`/*`)){let n=o+2,r=1;for(;n<e.length&&r>0;)e.startsWith(`/*`,n)?(r++,n+=2):e.startsWith(`*/`,n)?(r--,n+=2):n++;t+=e.slice(o,n),o=n}else if(l){let n=e.indexOf(l,o+l.length),a=n<0?e.length:n+l.length;t+=e.slice(o,a),o=a,i=void 0,r=!1}else if(c)t+=c[0],o+=c[0].length,c[0].startsWith(`--`)||(i=void 0,r=!1);else{if(r&&/^pragma\b/i.test(s))throw Error(`The PostgreSQL engine does not support PRAGMA statements`);let c=/^(?:\d[\d_]*(?:\.[\d_]*)?|\.[\d_]+)(?:[eE][+-]?[\d_]+)?/.exec(s)?.[0];if(c){t+=c,o+=c.length,i=void 0,r=!1;continue}let l=/^[A-Za-z_][A-Za-z_0-9$]*/.exec(s)?.[0];if(l){let e=l.toUpperCase();i!==`AS`&&i!==`.`&&(e===`INTO`&&i!==`INSERT`&&i!==`MERGE`?a=`unscoped`:a===void 0&&/^(?:INSERT|UPDATE|DELETE|MERGE)$/.test(e)&&(e!==`UPDATE`||i!==`FOR`&&i!==`KEY`)&&(a=`scoped`)),i=e,t+=l,o+=l.length,r=!1;continue}let u=e.charAt(o);/\s/.test(u)||(i=u),u===`?`&&e[o+1]===`?`?(t+=`?`,o+=2):u===`?`?(t+=`$${++n}`,o++):(t+=u,o++),u===`;`?r=!0:/\s/.test(u)||(r=!1)}}return{sql:t,mutation:a}}function validatePostgresBindings(e){for(let t of e)if(t!==null&&typeof t!=`string`&&typeof t!=`number`&&typeof t!=`bigint`&&!ArrayBuffer.isView(t))throw TypeError(`SQL bindings must be null, numbers, bigints, strings, or ArrayBuffer views`)}function decodePostgresRows(e,t){return e.rows.map(n=>Object.fromEntries(e.fields.map(e=>{let r=n[e.name],i;if(r===null)i=null;else if(e.dataTypeID===20){if(typeof r!=`string`)throw TypeError(`PostgreSQL int8 results must be text`);let e=BigInt(r);if(t)i=e;else{let t=Number(e);if(!Number.isSafeInteger(t))throw RangeError(`PostgreSQL int8 ${e} cannot be represented safely as a number`);i=t}}else if(r instanceof Uint8Array)i=new Uint8Array(r);else if(typeof r==`boolean`)i=Number(r);else if(typeof r==`string`||typeof r==`number`||typeof r==`bigint`)i=r;else throw TypeError(`Unsupported PostgreSQL result type for column ${e.name}`);return[e.name,i]})))}function isPostgresConnectionError(e){return!e||e.startsWith(`08`)||/^57P0[123]$/.test(e)}function decodePostgresError(e){let t=Object.assign(Error(e.message),e);if(e.code===`57014`&&(t.name=`PostgresQueryCanceledError`),e.code===`55P03`||e.code===`40P01`||e.code===`40001`)return Object.assign(Error(e.message,{cause:t}),{code:`ERR_SQLITE_ERROR`,errcode:5});let n={23505:[2067,`UNIQUE`],23503:[787,`FOREIGN KEY`],23502:[1299,`NOT NULL`],23514:[275,`CHECK`]}[e.code??``];return n?Object.assign(Error(`${n[1]} constraint failed: ${e.constraint??e.column??`unknown`}`,{cause:t}),{code:`ERR_SQLITE_ERROR`,errcode:n[0]}):t}function sameFileStatFingerprint(e,t){return er(e,t)&&e.size===t.size}const Xr=[`owner.sqlite`,`owner.sqlite-journal`,`owner.sqlite-wal`,`owner.sqlite-shm`];var SqliteStagingRetiredError=class extends Error{constructor(){super(`SQLite snapshot parent retired; aborting snapshot allocation`)}};function acquireSqliteStagingToken(e,t,n={}){let r=ie,acquire=()=>acquireStagingToken(e,t,n),i=t===`create`?acquire():r(acquire),a=Object.assign(e=>r(()=>i(e)),{beginRetirement:()=>(r(()=>i.beginRetirement()),a)});return a}function acquireStagingToken(e,t,n){let r=I.join(e,Xr[0]),readIdentity=(e,t)=>{let n=L.lstatSync(e,{bigint:!0});if(!(t===`directory`?n.isDirectory():n.isFile())||process.platform===`win32`&&(n.dev===0n||n.ino===0n))throw Error(`SQLite staging ownership is unknown`);return n},i=readIdentity(e,`directory`),readExistingToken=()=>{let t=Xr.map(t=>L.lstatSync(I.join(e,t),{throwIfNoEntry:!1}));if(t.some(e=>e&&(!e.isFile()||process.getuid&&e.uid!==process.getuid())))throw Error(`SQLite snapshot token ownership is unknown`);return t[0]},a=readExistingToken();if(!a&&t!==`create`&&!n.allowMissing)throw Error(`SQLite snapshot token ownership is unknown`);if(t===`create`&&!a)try{L.writeFileSync(r,``,{flag:`wx`,mode:420})}catch(e){if(!N(e,`EEXIST`))throw e;a=readExistingToken()}let o=a!==void 0||t===`create`,s=o?readIdentity(r,`file`):void 0;if(n.expectedIdentity){if(!s)throw Error(`SQLite staging ownership is unknown`);Ve(s,n.expectedIdentity)}let c=_e(()=>Zt(o?ft(r):r,{timeout:0},s&&De(s))),l,read=e=>ee(c,e,[],e=>e.get()),u=t===`reclaim`||t===`create`&&n.exclusiveCreate===!0,d=!1,assertIdentity=()=>{let t=readIdentity(e,`directory`);if(i.dev!==t.dev||i.ino!==t.ino)throw Error(`SQLite staging ownership changed before retirement`);let n=readIdentity(r,`file`);if(l.dev!==n.dev||l.ino!==n.ino)throw Error(`SQLite staging ownership changed before retirement`)},beginRetirement=()=>(assertIdentity(),c.isTransaction&&u||(c.isTransaction&&c.exec(`ROLLBACK`),c.exec(`BEGIN EXCLUSIVE`),u=!0),f),release=(e=!1)=>{c.isOpen&&(e?(beginRetirement(),d||c.exec(`PRAGMA user_version=1`),c.exec(`COMMIT`),d=!0):c.isTransaction&&c.exec(`ROLLBACK`),c.close(),e&&ke(r))},f=Object.assign(release,{beginRetirement});try{if(l=s??readIdentity(r,`file`),u?c.exec(`BEGIN EXCLUSIVE`):t===`create`?c.exec(`BEGIN IMMEDIATE`):c.exec(`BEGIN`),t!==`create`||a||u){let e=read(`PRAGMA journal_mode`);if(!A(e)||e.journal_mode!==`delete`)throw Error(`SQLite snapshot token journal mode is unknown`);let n=read(`PRAGMA user_version`),r=A(n)?n.user_version:void 0;if(r!==0&&(t!==`reclaim`||r!==1))throw new SqliteStagingRetiredError;d=r===1}return assertIdentity(),f}catch(e){throw release(),e}}const Zr=`openclaw-sqlite-readonly-v2-`,Qr=`(?:[A-Za-z0-9]{6}|[\\da-f]{8}-[\\da-f]{4}-[\\da-f]{4}-[\\da-f]{4}-[\\da-f]{12})$`,$r=RegExp(`^openclaw-sqlite-readonly-[1-9]\\d*-${Qr}`,`u`),ei=RegExp(`^${Zr}${Qr}`,`u`),ti=/^\.fs-safe-[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}\.tmp$/u;function releaseTokens(e){let t=Zn(e,e=>e());if(t.length)throw AggregateError(t,`SQLite snapshot retirement token release failed`)}const isSqliteSnapshotStagingName=e=>$r.test(e)||ei.test(e);function acquireSqliteSnapshotToken(e,t){return acquireSqliteStagingToken(e,t,{allowMissing:$r.test(I.basename(e))})}function beginSqliteSnapshotRetirement(e,t={}){let n=[],r=[],release=()=>releaseTokens(n.filter(e=>e!==t.token));if(!L.existsSync(e))return t.token?.(),{bytes:0,payload:r,release,retire:()=>{}};function inspect(i,a,o=``,s=!0){let c=L.lstatSync(i);if(!c.isDirectory()||process.getuid&&c.uid!==process.getuid())throw Error(`Snapshot directory ownership is unknown`);let l=!o&&$r.test(I.basename(i));if(!o&&t.allowLegacy===!1&&!ei.test(I.basename(i)))throw Error(`Legacy or unrecognized snapshot requires offline operator cleanup`);let u=t.cutoff!==void 0&&l?Math.min(a,Date.now()-864e5):a,d=l?`Legacy snapshot contains activity newer than 24 hours`:`Snapshot contains activity within the reclamation grace period`;if(c.mtimeMs>=u)throw Error(d);l&&s&&t.cutoff!==void 0&&inspect(i,u,o,!1),!o&&s&&n.push(i===e&&t.token?t.token.beginRetirement():acquireSqliteSnapshotToken(i,`reclaim`));let f=0,p=c.mtimeMs;for(let e of L.readdirSync(i,{withFileTypes:!0})){let n=I.join(i,e.name),a=L.lstatSync(n);if(process.getuid&&a.uid!==process.getuid())throw Error(`Snapshot file ownership is unknown`);if(o&&t.cutoff!==void 0||!a.isFile()||!Xr.some(t=>t===e.name)){if(p=Math.max(p,a.mtimeMs),a.isDirectory()){let r=isSqliteSnapshotStagingName(e.name),i=r?``:[o,e.name].filter(Boolean).join(`/`);if(t.cutoff!==void 0&&(!r&&![`openclaw`,`openclaw-state`,`openclaw-state/state`].includes(i)&&!/^openclaw\/sqlite-[a-f0-9]{24}$/u.test(i)||r&&o!==``&&o!==`openclaw`&&!/^openclaw\/sqlite-[a-f0-9]{24}$/u.test(o)))throw Error(`Unrecognized snapshot directory`);let a=inspect(n,u,i,s);f+=a.bytes,p=Math.max(p,a.newest)}else if(t.cutoff===void 0||a.isFile()&&(o===`openclaw-state/state`?/^openclaw\.sqlite(?:-wal|-shm|-journal)?$/u.test(e.name):!o&&(/^(?:first|database\.sqlite(?:\.partial)?(?:-wal|-shm|-journal)?)$/u.test(e.name)||e.name===`schema-discovery-ownership.json`||ti.test(e.name)||/^inspection-result-[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}\.json$/u.test(e.name))))f+=a.size,s&&r.push(n);else throw Error(`Unrecognized snapshot artifact`)}}if(p>=u)throw Error(d);return{bytes:f,newest:p}}try{let{bytes:i}=inspect(e,t.cutoff??1/0);return{bytes:i,payload:r,release,retire:()=>{for(let e of n)e(!0)}}}catch(e){throw release(),e}}const R=j(Symbol.for(`openclaw.sqliteSnapshotCleanup`),()=>({directories:/* @__PURE__ */ new Map,activeWork:/* @__PURE__ */ new Map,exitHandlerInstalled:!1,pendingSignalCleanup:void 0,signalCleanup:cleanupSnapshotOperations})),z=R.directories,B=R.activeWork;function snapshotDirectory(e){let t=z.get(e);return t||(t={readers:/* @__PURE__ */ new Set},z.set(e,t)),t}function completeSnapshotDirectoryRemoval(e){return z.delete(e),!0}function cleanupSnapshotOperations(){return R.pendingSignalCleanup??=(async()=>{let e=z.entries();for(;;){for(;B.size>0;){for(let e of B.values())e();await Promise.allSettled(B.keys())}let t=e.next();if(t.done)break;let[n]=t.value;await removeTempDirectoryAsync(n,e=>emitSnapshotCleanupFailure({cleanupRoot:n,operation:`rm`,code:sn(e)}))}})().finally(()=>{R.pendingSignalCleanup=void 0}),R.pendingSignalCleanup}function retainSnapshotWork(e,t=()=>{}){registerSnapshotCleanup(),B.set(e,t);let release=()=>B.delete(e);return e.then(release,release),e}function registerSnapshotTempDirectory(e,t){let n=snapshotDirectory(e);n.release=t??n.release,registerSnapshotCleanup()}function registerSnapshotCleanup(){R.exitHandlerInstalled||(R.exitHandlerInstalled=!0,_n(()=>{for(let e of B.values())e();if(B.size===0)for(let e of z.keys())removeTempDirectory(e)})),Tn(R.signalCleanup)}function retainSnapshotTempDirectory(e){registerSnapshotTempDirectory(e);let t=snapshotDirectory(e);if(t.retirementStarted)throw new C(`SQLite snapshot retirement has started`);let n=Symbol(`sqlite.snapshot.reader`);return t.readers.add(n),()=>t.readers.delete(n)}const ni={force:!0,maxRetries:3,recursive:!0,retryDelay:20};function emitSnapshotCleanupFailure(e,t){if(t)try{t(e);return}catch{}try{Sn({subsystem:`infra/sqlite-snapshot`}).warn({path:e.cleanupRoot,operation:e.operation,errorCode:e.code},`SQLite read-only snapshot cleanup failed. Check directory permissions and available storage before retrying.`)}catch{}}function assertSnapshotReadersRetired(e){if(e?.readers.size)throw new C(`SQLite snapshot still belongs to an active reader`)}function prepareSnapshotRetirement(e,t){if(assertSnapshotReadersRetired(t),t?.releaseRetained)throw new C(`SQLite snapshot requires asynchronous cleanup`);if(!(t?.retired||!t?.release&&!L.existsSync(I.join(e,Xr[0]))))return t&&(t.retirementStarted=!0),beginSqliteSnapshotRetirement(e,{token:t?.release})}function*shrinkSnapshotPayload(e){let t=L.lstatSync(e,{throwIfNoEntry:!1});if(t?.isDirectory())for(let t of L.readdirSync(e))yield*shrinkSnapshotPayload(I.join(e,t));else if(t?.isFile()&&t.nlink>1)L.unlinkSync(e);else if(t?.isFile()&&t.nlink===1&&t.size>64*1024**2){let n=L.openSync(e,L.constants.O_RDWR|L.constants.O_NOFOLLOW);try{for(let e=t.size;e>64*1024**2;)e-=64*1024**2,yield{fd:n,size:e}}finally{L.closeSync(n)}}}async function shrinkSnapshotPayloadAsync(e){for(let{fd:t,size:n}of shrinkSnapshotPayload(e))await retainSnapshotWork(new Promise((e,r)=>{L.ftruncate(t,n,t=>t?r(t):e())}))}function*retireSqliteSnapshotPayload(e){for(let t of e.payload){ke(t);for(let{fd:e,size:n}of shrinkSnapshotPayload(t))L.ftruncateSync(e,n),yield;L.rmSync(t,ni)}e.retire()}function removeTempDirectory(e,t){let n=z.get(e);n&&(n.cleanupFailure=void 0);try{let t=prepareSnapshotRetirement(e,n);try{if(t){for(let e of retireSqliteSnapshotPayload(t));n=snapshotDirectory(e),n.release=void 0,n.retired=!0}else if(!n?.retired)for(let{fd:t,size:n}of shrinkSnapshotPayload(e))L.ftruncateSync(t,n);try{L.rmSync(e,ni)}catch(t){throw Ge(e,t)}}finally{t?.release()}return completeSnapshotDirectoryRemoval(e)}catch(n){return registerSnapshotTempDirectory(e),snapshotDirectory(e).cleanupFailure=n,t?.(n),!1}}async function removeTempDirectoryAsync(e,t){let n=z.get(e);if(n?.releaseRetained){let r=await startRemoveTempDirectory(e,t,n).result;return r&&z.delete(e),r}n&&(n.cleanupFailure=void 0);try{let t=prepareSnapshotRetirement(e,n);try{for(let e of t?.payload??[])ke(e),await shrinkSnapshotPayloadAsync(e),await retainSnapshotWork(L.promises.rm(e,ni));t?(t.retire(),n=snapshotDirectory(e),n.release=void 0,n.retired=!0):n?.retired||await shrinkSnapshotPayloadAsync(e);try{await retainSnapshotWork(L.promises.rm(e,ni))}catch(t){throw Ge(e,t)}}finally{t?.release()}return completeSnapshotDirectoryRemoval(e)}catch(n){return registerSnapshotTempDirectory(e),snapshotDirectory(e).cleanupFailure=n,t?.(n),!1}}function startRemoveTempDirectory(e,t,n=z.get(e)){if(n?.retiringRetained)return n.retiringRetained;let r,i=Me(()=>{if(!r||i.operation.read().status!==`pending`)return;r.service();let a=r.read();a.status!==`pending`&&(n&&(n.retiringRetained=void 0),a.status===`rejected`?(snapshotDirectory(e).cleanupFailure=a.error,t?.(a.error),i.resolve(!1)):i.resolve(completeSnapshotDirectoryRemoval(e)))});try{if(n&&(n.cleanupFailure=void 0),sealRetainedSnapshotTempDirectory(e),!n?.releaseRetained)throw new C(`SQLite snapshot has no retained cleanup owner`);n.retiringRetained=i.operation,r=n.releaseRetained(),r.result.then(()=>i.operation.service(),()=>i.operation.service()),i.operation.service()}catch(r){snapshotDirectory(e).cleanupFailure=r,n&&(n.retiringRetained=void 0),t?.(r),i.resolve(!1)}return i.operation}function sealRetainedSnapshotTempDirectory(e,t){let n=z.get(e);if(!n?.releaseRetained)throw new C(`SQLite snapshot has no retained cleanup owner`);if(t?.requireRequested&&!n.retirementStarted)throw new C(`SQLite snapshot is still owned; cleanup has not been requested`);let r=[...z].filter(([t])=>M(e,t));for(let[,e]of r)assertSnapshotReadersRetired(e);for(let[,e]of r)e.retirementStarted=!0;let i=/* @__PURE__ */ new Set([...Ce().map(({location:e})=>e),...ae()]);for(let t of i)M(e,t)&&ke(t)}function adoptPreparedLocation(e,t,n=!1,r){let i=t??I.dirname(e);registerSnapshotTempDirectory(i);let a=!0,o,s,c=!1,reportFailure=e=>{!n&&!c&&(c=!0,emitSnapshotCleanupFailure({cleanupRoot:i,operation:`rm`,code:sn(e)},r))},complete=e=>{if(e)a=!1,z.delete(i);else if(n)throw new C(`SQLite read-only worker snapshot cleanup failed: ${i}`,{cause:z.get(i)?.cleanupFailure});return e},startCleanup=()=>{if(s?.read().status===`pending`)return s;if(!a){let e=Me(()=>{});return e.resolve(complete(!0)),s=e.operation}return s=Ae(startRemoveTempDirectory(i,reportFailure),complete)};return{location:e,cleanupRoot:i,cleanup:()=>o||s?.read().status===`pending`?n?complete(!1):!1:complete(!a||removeTempDirectory(i,reportFailure)),cleanupAsync:()=>z.get(i)?.releaseRetained||s?startCleanup().result:o||(a?(o=Promise.resolve().then(()=>removeTempDirectoryAsync(i,reportFailure)).then(complete).finally(()=>{o=void 0}),o):Promise.resolve(complete(!0))),startCleanup}}const ri=/* @__PURE__ */ new Set([`--no-maglev`,`--maglev`,`--no-concurrent-sparkplug`,`--concurrent-sparkplug`]);function resolveForwardedNodeCompilerArgs(){return process.execArgv.filter(e=>ri.has(e.replaceAll(`_`,`-`)))}const ii=j(Symbol.for(`openclaw.artifactPreservingStateReads`),()=>new F),ai=j(Symbol.for(`openclaw.liveStateReads`),()=>new F);function isLiveStateRead(){return ai.getStore()!==void 0}function isArtifactPreservingStateRead(e=`shared`,t){let n=ii.getStore();return!(!n||e!==`shared`&&!n.agentDatabases||t&&[...n.privateRoots].some(e=>M(e,t)))}const oi=new tn(Symbol(`sqliteReadOnlyWorkerScope`));function shouldReuseBusySqliteAuthReader(){return!1}const si=Ar(`openclaw.memory.critical`);function createStateWorkerMemoryPressureSubscription(e,t){let n=!1,onPressure=e=>t(e===!0);return()=>{let t=e();t!==n&&(n=t,t?si.subscribe(onPressure):si.unsubscribe(onPressure))}}const ci={"startupMetadata.readCurrent":`retire-after-result`,"startupMetadata.rollbackRecoveryRequired":`retire-after-result`};function sqliteReadOnlyOperationRequiresProcessRetirement(e,t){return e===`stateSchema.inspectSnapshot`?vn(vn(t)?.value)?.ok===!1:e in ci}const li=`OPENCLAW_CHILD_OOM_SCORE_ADJ`;function raiseChildOomScoreInBackground(e){e!==void 0&&L.promises.writeFile(`/proc/${e}/oom_score_adj`,`1000`).catch(()=>{})}function shouldAdjustChildOomScore(e){if((e?.platform??process.platform)!==`linux`)return!1;let t=e?.env?.[li]??process.env[li];return On(t)!==!1}function resolveOomScoreWrappedCommand(e,t){return e===`/bin/sh`&&t[0]===`-c`&&(t[1]===`{ echo 1000 > /proc/self/oom_score_adj; } 2>/dev/null; exec "$0" "$@"`||t[1]==='{ echo 1000 > /proc/self/oom_score_adj; } 2>/dev/null; if [ "${OC_INTERNAL_OOM_EXEC_BASH_ENV+x}" = x ]; then BASH_ENV="$OC_INTERNAL_OOM_EXEC_BASH_ENV"; export BASH_ENV; fi; unset OC_INTERNAL_OOM_EXEC_BASH_ENV; if [ "${OC_INTERNAL_OOM_EXEC_ENV+x}" = x ]; then ENV="$OC_INTERNAL_OOM_EXEC_ENV"; export ENV; fi; unset OC_INTERNAL_OOM_EXEC_ENV; if [ "${OC_INTERNAL_OOM_EXEC_CDPATH+x}" = x ]; then CDPATH="$OC_INTERNAL_OOM_EXEC_CDPATH"; export CDPATH; fi; unset OC_INTERNAL_OOM_EXEC_CDPATH; if [ "${OC_INTERNAL_OOM_EXEC_PS4+x}" = x ]; then PS4="$OC_INTERNAL_OOM_EXEC_PS4"; export PS4; fi; unset OC_INTERNAL_OOM_EXEC_PS4; exec "$0" "$@"')&&t[2]?t[2]:void 0}function normalizeExecutableToken(e){let t=I.win32.basename(e),n=I.posix.basename(e),r=t.length<n.length?t:n;return hn(r).replace(/\.(?:exe|cmd|bat|com)$/,``)}const ui=/* @__PURE__ */ new Set([`-lc`,`-c`,`--command`,`--commands`,`--cmdline`]);[...ui];function expandPowerShellSwitchPrefixForms(e,t){let n=[];for(let r=t.length;r<=e.length;r+=1){let t=e.slice(0,r);n.push(`-${t}`,`--${t}`,`/${t}`)}return n}function expandPowerShellSwitchForms(e){return e.flatMap(e=>{let t=hn(e);return[`-${t}`,`--${t}`,`/${t}`]})}const di=[...expandPowerShellSwitchPrefixForms(`command`,`c`),...expandPowerShellSwitchPrefixForms(`commandwithargs`,`cwa`),...expandPowerShellSwitchForms([`cwa`])],fi=expandPowerShellSwitchPrefixForms(`file`,`f`),pi=new Set(fi);new Set(expandPowerShellSwitchPrefixForms(`noprofile`,`nop`)),[...expandPowerShellSwitchPrefixForms(`configurationfile`,`conf`),...expandPowerShellSwitchPrefixForms(`configurationname`,`config`),...expandPowerShellSwitchPrefixForms(`custompipename`,`cus`),...expandPowerShellSwitchPrefixForms(`encodedarguments`,`encodeda`),...expandPowerShellSwitchForms([`ea`]),...expandPowerShellSwitchPrefixForms(`interactive`,`i`),...expandPowerShellSwitchPrefixForms(`login`,`l`),...expandPowerShellSwitchPrefixForms(`namedpipeservermode`,`nam`),...expandPowerShellSwitchPrefixForms(`noexit`,`noe`),...expandPowerShellSwitchPrefixForms(`psconsolefile`,`pscf`),...expandPowerShellSwitchForms([`pscf`]),...expandPowerShellSwitchPrefixForms(`servermode`,`s`),...expandPowerShellSwitchPrefixForms(`settingsfile`,`settings`),...expandPowerShellSwitchPrefixForms(`socketservermode`,`so`),...expandPowerShellSwitchPrefixForms(`sshservermode`,`ssh`),...expandPowerShellSwitchPrefixForms(`v2socketservermode`,`v2so`)];const mi=/* @__PURE__ */ new Set([...expandPowerShellSwitchPrefixForms(`encodedcommand`,`e`),...expandPowerShellSwitchPrefixForms(`ec`,`e`)]),hi=/* @__PURE__ */ new Set([...di,...fi,...mi]),gi=new Set(di),_i=/* @__PURE__ */ new Set([...expandPowerShellSwitchPrefixForms(`configurationfile`,`conf`),...expandPowerShellSwitchPrefixForms(`configurationname`,`config`),...expandPowerShellSwitchPrefixForms(`custompipename`,`cus`),...expandPowerShellSwitchPrefixForms(`encodedarguments`,`encodeda`),...expandPowerShellSwitchPrefixForms(`executionpolicy`,`ex`),...expandPowerShellSwitchPrefixForms(`inputformat`,`inp`),...expandPowerShellSwitchPrefixForms(`outputformat`,`o`),...expandPowerShellSwitchPrefixForms(`psconsolefile`,`pscf`),...expandPowerShellSwitchPrefixForms(`settingsfile`,`settings`),...expandPowerShellSwitchPrefixForms(`token`,`to`),...expandPowerShellSwitchPrefixForms(`utctimestamp`,`utc`),...expandPowerShellSwitchPrefixForms(`version`,`v`),...expandPowerShellSwitchPrefixForms(`windowstyle`,`w`),...expandPowerShellSwitchPrefixForms(`workingdirectory`,`w`),...expandPowerShellSwitchForms([`ea`,`ep`,`if`,`of`,`pscf`,`wd`])]),vi=/* @__PURE__ */ new Set([`--init-file`,`--rcfile`]),yi=/* @__PURE__ */ new Set([`debug`,`debugger`,`dump-po-strings`,`dump-strings`,`help`,`init-file`,`login`,`noediting`,`noprofile`,`norc`,`posix`,`pretty-print`,`protected`,`rcfile`,`restricted`,`verbose`,`version`,`wordexp`]);function createShellOptionScanner(e,t=!0){let n=normalizeExecutableToken(e[0]??``),r=!1,i=1;if(n===`bash`||n===`sh`)for(;i<e.length;){let t=e[i]??``,n=t.startsWith(`--`)?t.slice(2):t.startsWith(`-`)?t.slice(1):``;if(!yi.has(n))break;i+=n===`init-file`||n===`rcfile`?2:1}return(a,o=e[a]??``)=>{if(!t)return{token:o,terminator:o===`--`};let s=a<i&&o.startsWith(`-`)&&!o.startsWith(`--`)?`-${o}`:o,c=s===`--`||s===`-`||s===`+`&&(n===`zsh`||n===`ksh`||n===`mksh`)||n===`zsh`&&(/^[+-][^-o]*-$/u.test(s)||!r&&/^[+-][^-o]*b/u.test(s)),l;if(n===`zsh`&&!c){let t=/^(?:[+-]-|[+-][^-o]*o)(.*)$/u.exec(s);if(t){let n=(t[1]||e[a+1]||``).toLowerCase().replaceAll(/[_-]/gu,``),i=n.startsWith(`no`),o=i?n.slice(2):n,c=s.startsWith(`-`)!==i;l=c?o:void 0,o===`shoptionletters`&&(r=c)}}return{token:s,terminator:c,enabledOption:l}}}const bi=/* @__PURE__ */ new Set([`ksh`,`mksh`,`yash`,`zsh`]),xi=/* @__PURE__ */ new Set([`bash`,`dash`,`sh`,`zsh`]);function countSeparateValueOptionChars(e,t,n){let r=bi.has(t),i=0;for(let t=1;t<e.length;t+=1){let a=e.charAt(t);if(a===`o`&&r&&t+1<e.length){n?.(a,i,e.slice(t+1));break}n?.(a,i),(a===`o`||a===`O`&&!r)&&(i+=1)}return i}function parseCombinedCommandFlag(e,t){let n=e[0]===`+`&&xi.has(t);if(e.length<2||e[0]!==`-`&&!n||e[1]===`-`)return null;let r=e.slice(1),i=bi.has(t)?r.indexOf(`o`):-1,a=i===-1?r.indexOf(`c`):r.slice(0,i+1).indexOf(`c`);if(a===-1||r.includes(`-`))return null;let o=r.slice(a+1);return o&&!/^[A-Za-z]+$/.test(o)?{attachedCommand:o,separateValueCount:0}:{attachedCommand:null,separateValueCount:countSeparateValueOptionChars(e,t)}}function combinedSeparateValueOptionCount(e,t){return e.length<2||e[0]!==`-`&&e[0]!==`+`||e[1]===`-`||e.slice(1).includes(`-`)?0:countSeparateValueOptionChars(e,t)}function advancePosixInlineOptionScan(e,t){let n=combinedSeparateValueOptionCount(e,t);return n>0?1+n:vi.has(e)?2:1}function isPowerShellOptionToken(e){return e.startsWith(`-`)||/^\/[A-Za-z][A-Za-z0-9]*$/.test(e)}function resolveInlineCommandMatch(e,t,n={}){let r=normalizeExecutableToken(e[0]??``),i=createShellOptionScanner(e,n.allowCombinedC===!0),a=n.allowCombinedC&&xi.has(r);for(let o=1;o<e.length;){let{token:s,terminator:c}=i(o,n.allowCombinedC?e[o]:e[o]?.trim());if(n.allowCombinedC&&(!s||s===`+`&&!a))break;if(!s){o+=1;continue}let l=hn(s),u=n.allowCombinedC?s:l,d=t.has(u),f=!d&&n.allowCombinedC?parseCombinedCommandFlag(s,r):null;if(d||f){if(f&&f.attachedCommand!==null)return{command:f.attachedCommand.trim()||null,valueTokenIndex:o};let t=o+1+(f?.separateValueCount??0);if(a)for(;t<e.length;){let e=i(t);if(!e.token.startsWith(`-`)&&!e.token.startsWith(`+`)||(t+=advancePosixInlineOptionScan(e.token,r),e.terminator))break}let s=!f&&t>=e.length?null:t;return{command:(d&&n.restValueFlags?.has(u)?e.slice(o+1).map(e=>e.trim()).join(` `).trim():e[t]?.trim())||null,valueTokenIndex:s}}if(c)break;if(n.valueOptions?.has(l)){o+=2;continue}let p=n.isOptionToken?.(s)??(s.startsWith(`-`)||s.startsWith(`+`));if(n.stopAtFirstNonOption&&!p||n.allowCombinedC&&!s.startsWith(`-`)&&!s.startsWith(`+`))break;o+=n.allowCombinedC?advancePosixInlineOptionScan(s,r):1}return{command:null,valueTokenIndex:null}}function resolvePowerShellInlineCommandMatch(e){return resolveInlineCommandMatch(e,hi,{isOptionToken:isPowerShellOptionToken,restValueFlags:gi,stopAtFirstNonOption:!0,valueOptions:_i})}function isPowerShellInlineFileCommandFlag(e){return pi.has(hn(e))}const Si=j(Symbol.for(`openclaw.childProcessSpawnCounts`),()=>({counts:/* @__PURE__ */ new Map,sampledAt:performance.now()})),Ci=/^(node|bun|git|ps|pgrep|lsof|sh|bash|zsh|cmd|powershell|pwsh|npm|pnpm|python|python3|uv|ssh|openclaw|ffprobe|ffmpeg|xdg-open)$/,wi=j(Symbol.for(`openclaw.gitSpawnOperation`),()=>new F),Ti=j(Symbol.for(`openclaw.childSpawnOperation`),()=>new F);function unscopedProcessOperation(e,t,n){if(n[0]===`--version`||n[0]===`-v`&&(e===`node`||e===`bun`||t===`gh`))return`unscoped.version`;if(e===`powershell`||e===`pwsh`){let e=[t,...n],{command:r,valueTokenIndex:i}=resolvePowerShellInlineCommandMatch(e);return r!==null&&i!==null&&!isPowerShellInlineFileCommandFlag(e[i-1]??``)?`unscoped.shell-command`:`unscoped.shell`}return/^(sh|bash|zsh)$/.test(e)?resolveInlineCommandMatch([t,...n],ui,{allowCombinedC:!0}).command===null?`unscoped.shell`:`unscoped.shell-command`:e===`cmd`?n.some(e=>/^-[a-z]*c$/.test(e)||/^\/(?:c|k)$/i.test(e))?`unscoped.shell-command`:`unscoped.shell`:e===`node`||e===`bun`?`unscoped.runtime`:e===`other`&&/^(gh|docker|podman|which|uname|sw_vers|sysctl|curl|tar)$/.test(t)?`unscoped.${t}`:`unscoped.command`}function unscopedGitOperation(e){let t=0;for(;t<e.length;){let n=e[t];if([`-C`,`-c`,`--git-dir`,`--work-tree`,`--namespace`,`--config-env`].includes(n))t+=2;else if(/^--(?:git-dir|work-tree|namespace|config-env|attr-source)=/u.test(n))t++;else if([`--no-pager`,`--no-optional-locks`,`--no-lazy-fetch`,`--literal-pathspecs`,`--bare`].includes(n))t++;else break}let n=e[t]??``;return/^(config|rev-parse|status|diff|ls-files|rev-list|merge-base|cat-file|symbolic-ref|for-each-ref|show-ref|remote|log|show|hash-object|update-ref|worktree|branch|fetch|clone|init|checkout|read-tree|write-tree|commit-tree|pack-objects|index-pack|maintenance|multi-pack-index|gc|fast-import|add|commit|push|reset|clean|merge|tag|describe|switch|ls-tree|update-index|check-ref-format|diff-tree|diff-index|diff-files|sparse-checkout|checkout-index|check-attr|mktree|var|apply|fsck|ls-remote|rebase|reflog)$/u.test(n)?`unscoped.${n}`:n===`--version`||n===`version`?`unscoped.version`:`unscoped.other`}function prepareChildProcessSpawnRecorder(e,t=[],n,r){if(!mn())return;let i=e,a=t,o=resolveOomScoreWrappedCommand(i,a);o&&(i=o,a=a.slice(3)),i===`ionice`&&a[0]===`-c`&&a[1]===`3`&&a[2]&&(i=a[2],a=a.slice(3)),i===`taskpolicy`&&a[0]===`-b`&&a[1]&&(i=a[1],a=a.slice(2)),i===`nice`&&a[0]===`-n`&&a[1]===`10`&&a[2]&&(i=a[2],a=a.slice(3));let s=I.win32.basename(i).toLowerCase().replace(/\.(exe|cmd)$/,``),c=Ci.test(s)?s:`other`,l=c===`git`?wi.getStore()??Ti.getStore()??unscopedGitOperation(a):n??Ti.getStore()??unscopedProcessOperation(c,s,a),u=`${c}:${l}:${r??``}`;return()=>{if(mn()){let e=Si.counts.get(u);Si.counts.set(u,{family:c,operation:l,transport:r,thread:mr?`main`:`worker`,count:(e?.count??0)+1})}}}function recordChildProcessSpawn(e,t,n,r=[],i){let a=prepareChildProcessSpawnRecorder(e,r,n,i);a&&t.once(`spawn`,a)}function ok(e){return{ok:!0,value:e}}function err(e){return{ok:!1,error:e}}const Ei=/^[a-z0-9][a-z0-9_-]{0,63}$/i,Di=/[^a-z0-9_-]+/g,Oi=/^-+/;function normalizeAgentId(e){let t=normalizeAgentIdStrict(e);return t.ok?t.value:`main`}function normalizeAgentIdStrict(e){let t=(e??``).trim(),n=t.toLowerCase();if(Ei.test(t))return ok(n);let r=n.replace(Di,`-`).replace(Oi,``),i=r.length;for(;i>0&&r[i-1]===`-`;)--i;let a=r.slice(0,Math.min(i,64));return a?ok(a):err(`unrepresentable`)}new tn(Symbol.for(`openclaw.gatewayWorkAdmissionState`)),new tn(Symbol(`gatewayReloadWaitingRoots`)),new tn(Symbol(`gatewaySubscriptionRootWork`));function createShutdownCleanupController(){let e=new AbortController;return jr(0,e.signal),e}j(Symbol.for(`openclaw.gatewayWorkAdmissionState`),()=>({restartDrainReason:void 0,restartDrainController:new AbortController,shutdownCleanupController:createShutdownCleanupController(),restartSignalPending:!1,restartSignalGeneration:0,suspendPhase:`accepting`,suspendGeneration:0,activeRootWork:/* @__PURE__ */ new Set,rootWorkReleaseListeners:/* @__PURE__ */ new Set,suspendOpenWaiters:/* @__PURE__ */ new Set,suspendListeners:/* @__PURE__ */ new Set})),Dn(`gateway/admission`);const ki=`incognito-openclaw-agent.sqlite`;(/* @__PURE__ */ new Map()).keys();const Ai=j(Symbol.for(`openclaw.agentCreationClaim`),()=>new F),ji=j(Symbol.for(`openclaw.agentCreationClaimResources`),()=>/* @__PURE__ */ new Map);function getActiveAgentCreationClaim(e,t){let n=Ai.getStore();if(n&&n.kind===`host`&&n.isActive()&&n.agentId===normalizeAgentId(e)&&n.statePath===I.resolve(t))return n}function reserveAgentCreationClaimAdmission(e,t,n){let r=getActiveAgentCreationClaim(t.agentId,Ft(t.env??process.env));if(r)return ji.set(e,r),r.registerClose(async()=>{ji.get(e)===r&&(await n(),ji.delete(e))}),()=>{ji.delete(e)}}const Mi=j(Symbol.for(`openclaw.agentDatabaseExecutionAdmissionClosedError`),()=>class extends Error{});j(Symbol.for(`openclaw.agentDatabaseSchemaAdmissionChangedError`),()=>class extends Error{constructor(){super(`Agent schema admission changed before publication; retry the operation`)}}),j(Symbol.for(`openclaw.agentDatabaseSchemaAdmissionInvalidError`),()=>class extends Error{constructor(){super(`Invalid agent schema admission receipt`)}}),j(Symbol.for(`openclaw.agentDatabaseStartupPublicationError`),()=>class extends Error{constructor(e){super($e(e),{cause:e})}});const Ni=j(Symbol.for(`openclaw.agentDeletionDatabaseCleanup`),()=>new F);j(Symbol.for(`openclaw.agentDeletionDatabaseCleanupHandles`),()=>/* @__PURE__ */ new Map),j(Symbol.for(`openclaw.agentDeletionDatabaseCleanupExecutions`),()=>/* @__PURE__ */ new Map);function captureAgentDeletionResourceOwner(e){let t=Ni.getStore();if(t?.ownsDatabase&&(e(t)||t.canonicalPath&&e({agentId:t.agentId,path:t.canonicalPath})))return t.assertCurrentHost(),t}const V=j(Symbol.for(`openclaw.agentDatabaseAsyncResources`),()=>({active:/* @__PURE__ */ new Set,closing:/* @__PURE__ */ new Map,selections:/* @__PURE__ */ new Map}));In(async(e,t)=>{let n=(await Promise.allSettled([.../* @__PURE__ */ new Set([...V.active,...V.closing.keys()])].filter(n=>!t?.has(I.resolve(n.path))&&e.some(e=>Ln(e,n.path))).map(e=>closeAgentDatabaseResource(e)))).flatMap(e=>e.status===`rejected`?[e.reason]:[]);if(n.length>0)throw AggregateError(n,`Agent database resource cleanup failed`)});function matchesAgentDatabaseClose(e,t){return(e.path===void 0||e.path===t.path||t.ownership===`unresolved`&&Ln(t,e.path))&&(e.rootPath===void 0||M(e.rootPath,t.path)||t.ownership===`unresolved`&&Ln(t,e.rootPath))&&(e.agentId===void 0||t.ownership===`unresolved`||e.agentId===t.agentId)}function registerOpenClawAgentDatabaseReadCandidateResource(e){return registerAgentDatabaseResource({...e,ownership:`unresolved`})}function registerAgentDatabaseResource(e,t){let n={...e,path:I.resolve(e.path)};n.cleanupOwner=captureAgentDeletionResourceOwner(e=>matchesAgentDatabaseClose(e,n)),assertAgentDatabaseResourceAdmission(n);let r=t&&n.ownership===`known`?reserveAgentCreationClaimAdmission(n,t,()=>closeAgentDatabaseResource(n)):void 0,unregister=()=>{V.active.delete(n),r?.(),V.onRelease?.(n)};return w()?.own(unregister,`agent-resources`,()=>closeAgentDatabaseResource(n)),V.active.add(n),unregister}function assertAgentDatabaseResourceAdmission(e){if([...V.selections.keys()].some(t=>matchesAgentDatabaseClose(t,e))||[...V.closing.keys()].some(t=>(t.path===e.path||t.ownership===`unresolved`&&Ln(t,e.path)||e.ownership===`unresolved`&&Ln(e,t.path))&&(t.ownership===`unresolved`||e.ownership===`unresolved`||t.agentId===e.agentId)))throw new Mi(`Agent database resources are closing: ${e.path}`)}function closeAgentDatabaseResource(e,t){if(e.ownership===`known`&&e.closeSync){V.closing.set(e,void 0);try{return e.revoke(),e.closeSync(),V.active.delete(e),V.closing.delete(e),V.onRelease?.(e),Promise.resolve()}catch(n){t&&t(e.path,n);let r=Promise.reject(cn(n,`Agent database cleanup failed`));return r.catch(()=>{}),r}}let n=V.closing.get(e);return n||(n=Promise.resolve().then(()=>e.close()),V.closing.set(e,n),n.then(()=>{V.active.delete(e),V.closing.delete(e),V.onRelease?.(e)},()=>{V.closing.set(e,void 0)}).catch(()=>{})),t&&n.catch(n=>t(e.path,n)).catch(()=>{}),e.revoke(),n}function captureSqliteAuthSchema(e,t){if(ce(e)?.key!==t)return;let n=de(e,Ze,()=>void 0);if(!n)return;let kind=e=>n.tables.has(e)?`table`:n.views.has(e)||n.indexes.has(e)||n.triggers.has(e)?`other`:`missing`;return{userVersion:n.userVersion,store:kind(`auth_profile_store`),state:kind(`auth_profile_state`)}}function isJsonTransferField(e){return A(e)?e.kind===`object`||e.kind===`array`||e.kind===`end`||(e.kind===`key`||e.kind===`value`)&&(e.append===void 0||e.append===!0&&typeof e.value==`string`)&&(typeof e.value==`string`||e.kind===`value`&&(e.value===null||typeof e.value==`boolean`||typeof e.value==`number`)):!1}function createJsonFieldReceiver(){let e,t=!1,n=[],r,write=r=>{let i=n.at(-1);if(i){if(i.key===void 0)throw Error(`JSON field has no property key`);Object.defineProperty(i.container,i.key,{value:r,writable:!0,enumerable:!0,configurable:!0}),i.key=void 0}else{if(t)throw Error(`JSON transfer has more than one root`);e=r,t=!0}},flush=()=>{if(!r)return;let e=r.chunks.join(``);if(r.kind===`key`){let t=n.at(-1);if(!t||t.key!==void 0)throw Error(`JSON property key has no value or container`);t.key=e}else write(e);r=void 0};return{accept(e){if(!isJsonTransferField(e))throw Error(`Invalid JSON transfer field`);if(e.kind===`key`||e.kind===`value`){if(e.append){if(!r||r.kind!==e.kind||typeof e.value!=`string`)throw Error(`Invalid JSON string continuation`);r.chunks.push(e.value);return}flush(),typeof e.value==`string`?r={kind:e.kind,chunks:[e.value]}:write(e.value)}else if(flush(),e.kind===`end`){let e=n.pop();if(!e||e.key!==void 0)throw Error(`JSON container ended with an incomplete field`)}else{let t=e.kind===`array`?[]:{};write(t),n.push({container:t})}},finish(){if(flush(),n.length)throw Error(`JSON transfer ended with an incomplete container`);return e}}}function createSqliteWorkerTransferOwner(){let e=0,t,cleanup=e=>{let t=[];for(let[n,r]of[[`iteratorClosed`,()=>e.iterator.return?.()],[`cleaned`,()=>e.cleanup?.()]])if(!e[n])try{r(),e[n]=!0}catch(e){t.push(e)}T(t,`SQLite read transfer cleanup failed`)},cancel=()=>{t&&=(cleanup(t),void 0)},requireTransfer=e=>{if(!t||t.id!==e)throw Error(`SQLite read transfer is no longer active`);return t};return{start(n,r){if(t)throw Error(`The preceding SQLite read transfer was not released`);return t={id:++e,iterator:n,cleanup:r.cleanup,iteratorClosed:!1,cleaned:!1,counts:new Map(r.kinds.map(e=>[e,0])),sequence:0,finished:!1},{id:t.id,kinds:[...t.counts.keys()]}},next(e){let t=requireTransfer(e);if(t.finished)throw Error(`SQLite read transfer has already reached its end`);if(t.record&&t.record.offset===t.record.bytes.byteLength&&(t.record=void 0),!t.record){let n=t.iterator.next();if(n.done)return cleanup(t),t.finished=!0,{id:e,sequence:t.sequence++,done:!0,counts:[...t.counts]};let{kind:r}=n.value,i=t.counts.get(r);if(i===void 0)throw Error(`SQLite read transfer returned an unexpected record kind`);t.record={kind:r,bytes:`serialized`in n.value?n.value.serialized:kr(n.value.value),offset:0},t.counts.set(r,i+1)}let n=t.record,r=n.offset,i=Math.min(n.bytes.byteLength,r+8388608);return n.offset=i,{id:e,sequence:t.sequence++,done:!1,kind:n.kind,recordBytes:n.bytes.byteLength,offset:r,recordDone:i===n.bytes.byteLength,bytes:new Uint8Array(n.bytes.subarray(r,i))}},end(e){if(!requireTransfer(e).finished)throw Error(`SQLite read transfer ended before its complete result`);cancel()},cancel,close:cancel}}function createSqliteWorkerTransferReceiver(e,t){let n=new Map(e.kinds.map(e=>[e,0])),r=0,i=!1,a;return{accept(o){try{if(i||o.id!==e.id||o.sequence!==r++)throw Error(`SQLite read transfer frame is out of order`);if(o.done){if(a||o.counts.length!==n.size||o.counts.some(([e,t])=>n.get(e)!==t)||new Set(o.counts.map(([e])=>e)).size!==n.size)throw Error(`SQLite read transfer ended with an incomplete result`);return i=!0,o.counts}let s=n.get(o.kind);if(s===void 0||!Number.isSafeInteger(o.recordBytes)||o.recordBytes<1||!Number.isSafeInteger(o.offset)||o.offset<0||o.bytes.byteLength<1||o.bytes.byteLength>8388608)throw Error(`SQLite read transfer returned an invalid frame`);if(!a){if(o.offset!==0)throw Error(`SQLite read transfer omitted the start of a record`);a={kind:o.kind,bytes:o.recordDone?o.bytes:new Uint8Array(o.recordBytes),offset:0}}let c=o.offset+o.bytes.byteLength;if(a.kind!==o.kind||a.bytes.byteLength!==o.recordBytes||a.offset!==o.offset||c>o.recordBytes||o.recordDone!==(c===o.recordBytes))throw Error(`SQLite read transfer returned a discontinuous record`);if(a.bytes!==o.bytes&&a.bytes.set(o.bytes,o.offset),a.offset=c,o.recordDone){let e=Or(a.bytes),r=a.kind;a=void 0,t({kind:r,value:e}),n.set(r,s+1)}return}catch(e){throw a=void 0,i=!0,e}}}}function decodeFrame(e,t){if(e.done)return e;if(e.bytes.length>11184812)throw Error(`Invalid ${t} transfer bytes`);let n=Buffer.from(e.bytes,`base64`);if(n.toString(`base64`)!==e.bytes)throw Error(`Invalid ${t} transfer encoding`);return{...e,bytes:n}}function createSqliteReadOnlyTransferReceiver(e){let t,n,r=!1,i=!1;return{accept(a){if(i)throw Error(`Invalid ${e.label} transfer response`);if(a.type===`start`&&!t){let r=a.handle;if(!Number.isSafeInteger(r.id)||r.id<1||r.kinds.length!==e.kinds.length||r.kinds.some((t,n)=>t!==e.kinds[n]))throw Error(`Invalid ${e.label} transfer handle`);return n=r.id,t=createSqliteWorkerTransferReceiver({id:n,kinds:e.kinds},({kind:t,value:n})=>e.acceptRecord(t,n)),{request:{type:`next`,transferId:n}}}if(!t||n===void 0)throw Error(`${e.label.charAt(0).toUpperCase()}${e.label.slice(1)} transfer has not started`);if(a.type===`frame`&&!r){let i=decodeFrame(a.frame,e.label);if(!i.done&&e.maxRecordBytes&&i.recordBytes>e.maxRecordBytes)throw Error(`${e.label} transfer record exceeds its bound`);let o=t.accept(i);if(o){if(o.length!==e.kinds.length||o.some(([,e])=>e<1))throw Error(`Incomplete ${e.label} transfer result`);r=!0}return{request:{type:r?`end`:`next`,transferId:n}}}if(a.type===`complete`&&r)return i=!0,{value:e.readResult()};throw Error(`${e.label.charAt(0).toUpperCase()}${e.label.slice(1)} transfer response is out of order`)}}}function createSqliteAuthTransferReceiver(){let e=createJsonFieldReceiver();return createSqliteReadOnlyTransferReceiver({kinds:[`fields`],label:`auth profile`,maxRecordBytes:65536,acceptRecord(t,n){if(!Array.isArray(n))throw Error(`Invalid auth profile field batch`);for(let t of n)e.accept(t)},readResult(){let t=e.finish();if(!A(t)||!(`store`in t)||!(`state`in t)||typeof t.cacheable!=`boolean`)throw Error(`Invalid auth profile transfer rows`);return{store:t.store,state:t.state,cacheable:t.cacheable}}})}function createSqliteOperationTransferReceiver(e){let t;return createSqliteReadOnlyTransferReceiver({kinds:[`result`],label:`SQLite operation`,acceptRecord(n,r){if(t||!A(r)||r.operation!==e||!(`value`in r))throw Error(`SQLite read-only worker returned a different or duplicate operation`);t={operation:e,value:r.value}},readResult(){if(!t)throw Error(`SQLite read-only worker returned no operation`);return t}})}const Pi=/* @__PURE__ */ new WeakSet;function markPrivateDirectoryCreationRefused(e){return typeof e==`object`&&e&&Pi.add(e),e}function isPrivateDirectoryCreationRefused(e){return typeof e==`object`&&!!e&&Pi.has(e)}var SqliteSnapshotCapacityError=class extends Error{constructor(e,t){super(e,t),this.name=`SqliteSnapshotCapacityError`}};function hasSqliteSnapshotCapacityCode(e){let{code:t,errcode:n}=e;return t===`ENOSPC`||t===`EDQUOT`||n===13}function isSqliteSnapshotStagingMode(e){return e===`staging-create`||e===`staging-create-legacy`||e===`staging-reconcile`||e===`staging-retire`}var SqliteReadOnlyInspectionContentionError=class extends Error{};function sqliteReadOnlyWorkerRequestArgs(e,t){let n=[t.mode,I.resolve(e)];if(t.mode===`task-delivery-recovery`)return[...n,I.resolve(t.recoveryDirectory),I.resolve(t.sourcePath)];let r=t.stagingRoot&&I.resolve(t.stagingRoot);if(t.mode===`private-fork`)return[...n,r??``,JSON.stringify(t.family)];let i=t.mode===`auth-profile-rows`||t.mode===`operation`?void 0:t.expectedSourceIdentity;if(i!==void 0){if(t.mode!==`sync`&&t.mode!==`staged-sync`&&t.mode!==`metadata`)throw Error(`SQLite source identity is supported only for sync or metadata snapshots`);n.push(r??``,JSON.stringify(Ee(i)))}else r&&n.push(r);return n}function isCleanupFailure(e){return A(e)&&Object.keys(e).length===1&&Array.isArray(e.messages)&&e.messages.length>0&&e.messages.length<=8&&e.messages.every(e=>typeof e==`string`&&e.length<=2e3)}function isSqliteReadOnlyWorkerResult(e){return!e||typeof e!=`object`||Array.isArray(e)?!1:`ok`in e&&e.ok===!1&&`message`in e&&typeof e.message==`string`?Object.hasOwn(e,`ok`)&&Object.hasOwn(e,`message`)&&Object.keys(e).every(e=>[`ok`,`message`,`errcode`,`cleanup`].includes(e))&&(!(`errcode`in e)||typeof e.errcode==`number`&&Number.isInteger(e.errcode)&&e.errcode>=0&&e.errcode<=2147483647)&&(!(`cleanup`in e)||isCleanupFailure(e.cleanup)):Object.keys(e).length!==2||!(`ok`in e)?!1:e.ok===!0&&`engine`in e&&A(e.engine)&&(e.engine.engine===`sqlite`||e.engine.engine===`postgres`&&typeof e.engine.storeId==`string`&&typeof e.engine.namespace==`string`)||e.ok===!0&&`reclamation`in e&&A(e.reclamation)&&[e.reclamation.removed,e.reclamation.bytes,e.reclamation.skipped].every(e=>typeof e==`number`&&Number.isFinite(e)&&e>=0)||e.ok===!0&&`hasExistingData`in e&&typeof e.hasExistingData==`boolean`||e.ok===!0&&`location`in e&&typeof e.location==`string`||e.ok===!0&&`contentVersion`in e&&typeof e.contentVersion==`string`&&/^(?:[a-f0-9]{64})?$/.test(e.contentVersion)||e.ok===!0&&`generation`in e&&typeof e.generation==`string`||e.ok===!0&&`taskDeliveryRecovery`in e&&A(e.taskDeliveryRecovery)&&Object.keys(e.taskDeliveryRecovery).length===2&&typeof e.taskDeliveryRecovery.count==`number`&&Number.isSafeInteger(e.taskDeliveryRecovery.count)&&e.taskDeliveryRecovery.count>0&&typeof e.taskDeliveryRecovery.payloadSha256==`string`&&/^[a-f0-9]{64}$/u.test(e.taskDeliveryRecovery.payloadSha256)}function createSqliteReadOnlyWorkerError(e,t,n){let r=Sr(nn(t.trim(),-4e3));return Error(`SQLite read-only worker ${e}${r?`\nstderr (tail): ${r}`:``}`,n)}function parseSqliteReadOnlyWorkerResult(e,t){if(!e.trim())throw createSqliteReadOnlyWorkerError(`returned no JSON result`,t);let n;try{n=JSON.parse(e)}catch{throw createSqliteReadOnlyWorkerError(`returned invalid JSON`,t)}if(!isSqliteReadOnlyWorkerResult(n))throw createSqliteReadOnlyWorkerError(`returned an invalid result`,t);return n}function readSqliteReadOnlyWorkerValue(e,t){if(e.kind===`launch-failed`)throw e.error;let n;try{n=parseSqliteReadOnlyWorkerResult(e.stdout,e.stderr)}catch(t){throw e.failure?createSqliteReadOnlyWorkerError(e.failure,e.stderr,{cause:e.cause}):t}if(e.status!==0||e.failure||!n.ok){let r=!n.ok&&(e.status===0||e.status===1)&&n.message.startsWith(`SQLite snapshot capacity unavailable: `),i=n.ok?e.failure??`exited with code ${e.status}`:r?n.message.slice(38):n.message,a=!n.ok&&i.startsWith(`Retryable SQLite inspection contention: `),o=a?i.slice(40):i,s=e.failure===void 0&&!n.ok&&(t===`staging-create`||t===`staging-create-legacy`)&&o.startsWith(`SQLite snapshot directory creation refused: `),c=createSqliteReadOnlyWorkerError(s?o.slice(44):o,e.stderr,{cause:e.cause});if(n.ok||n.errcode===void 0||t!==`backup-engine`&&t!==`backup-engine-preserving`&&t!==`state-sqlite-populated`||e.status!==0&&e.status!==1||Object.assign(c,{errcode:n.errcode}),!n.ok&&n.cleanup&&(e.status===0||e.status===1)){let t=n.cleanup.messages.map(e=>Error(e));throw new C(c.message,{cause:AggregateError(e.cause?[e.cause,...t]:t,`SQLite operation and cleanup failure details`)})}if(r)throw new SqliteSnapshotCapacityError(c.message,{cause:e.cause});if(a){let e=new SqliteReadOnlyInspectionContentionError(c.message);throw s?markPrivateDirectoryCreationRefused(e):e}throw c}if((t===`sync`||t===`private-fork`||t===`async`||t===`staged-sync`||t===`staged-async`||t===`metadata`||t===`consolidated`||isSqliteSnapshotStagingMode(t))&&`location`in n)return n.location;if(t===`staging-sweep`&&`reclamation`in n)return n.reclamation;if((t===`backup-engine`||t===`backup-engine-preserving`)&&`engine`in n)return n.engine;if(t===`state-sqlite-populated`&&`hasExistingData`in n)return n.hasExistingData;if(t===`content-version`&&`contentVersion`in n)return n.contentVersion;if((t===`file-generation`||t===`update-generation`)&&`generation`in n)return n.generation;if(t===`task-delivery-recovery`&&`taskDeliveryRecovery`in n)return n.taskDeliveryRecovery;throw createSqliteReadOnlyWorkerError(`returned a result for a different operation`,e.stderr)}function isSameSqliteReadOnlyWorkerHost(e,t){return e.runtimeGeneration===t.runtimeGeneration&&e.transport.kind===t.transport.kind&&(e.transport.kind===`native`||t.transport.kind===`broker`&&e.transport.owner===t.transport.owner)&&t.cwd===e.cwd}function isSameSqliteReadOnlyWorkerLaunch(e,t){let n=Object.keys(t.env);return isSameSqliteReadOnlyWorkerHost(e,t)&&n.length===Object.keys(e.env).length&&n.every(n=>t.env[n]===e.env[n])}function createSqliteReadOnlyWorkerSession(e){Nn();let t={...e.env},n=e.cwd,r=process.execPath,i=e.transport.kind===`broker`?{kind:`broker`,owner:e.transport.owner}:{kind:`native`},a={env:t,cwd:n,transport:i,runtimeGeneration:e.runtimeGeneration},o=e.argv.includes(`--openclaw-sqlite-readonly-ready`)?[...e.argv]:[...e.argv,`--openclaw-sqlite-readonly-ready`],s={env:t,...i.kind===`native`&&n===gn()?{}:{cwd:n},stdio:[`ignore`,`pipe`,`pipe`,`ipc`],windowsHide:!0},c=i.kind===`broker`?i.owner.spawn(r,o,s):Tr.spawn(r,o,s);i.kind===`native`&&shouldAdjustChildOomScore({env:t})&&raiseChildOomScoreInBackground(c.pid),recordChildProcessSpawn(r,c,e.pooledRead?`sqlite.scoped-read.${i.kind}`:`sqlite.session.${i.kind}`);let setIdle=e=>{if(i.kind!==`native`)return;let t=e?`unref`:`ref`;c[t](),c.channel?.[t]?.();for(let e of[c.stdout,c.stderr])e instanceof Mr&&e[t]()},l=!1,u=!1,{promise:d,resolve:f}=Jn(),p=0,m,h=``,g=0,_,{promise:v,resolve:ee}=Jn(),y=/* @__PURE__ */ new Map,b=v.then(async()=>{i.kind===`broker`&&c instanceof Mn&&!c.notStarted&&c.exitCode===null&&c.signalCode===null&&await i.owner.waitForCleanup();for(let e of y.values())e();y.clear()}),retire=e=>{setIdle(!1),l=!0,_&&e!==void 0&&(_.failure??=e),c.kill(`SIGKILL`)},sendMessage=e=>c.send(e,e=>{e&&retire(e)}),releasePending=t=>{if(_=void 0,m=void 0,t.cleanup(),e.pooledRead){for(let e of y.values())e();y.clear()}return t};e.retainLifetime!==!1&&retainSnapshotWork(b,()=>retire(/* @__PURE__ */ Error(`SQLite snapshot owner stopped`)));let te=!1,x=!1,ne=!1;c.once(`spawn`,()=>{x=!0}),c.on(`error`,e=>retire(x?e:Object.assign(Error([[`EACCES`,`ENOENT`,`EPERM`].includes(e.code??``)?`SQLite read-only worker runtime binary not executable: ${r} (${e.code}, cwd ${n}). Check runtime execute permissions and access to the working directory`:`SQLite read-only worker failed to start (executable ${r}, cwd ${n})`,e.message].join(`: `),{cause:e}),{code:e.code,path:e.path})));let finishClose=async(e,t)=>{ne=!0,l=!0,f();let n=_?.failure??createSqliteReadOnlyWorkerError(`exited with ${t?`signal ${t}`:`code ${e}`}`,h),i=await jn({execPath:r,error:n,stderr:h,signal:t,started:te}).catch(toStringifiedError);if(_){let e=releasePending(_);e.reject(i??e.failure??n)}ee()};c.once(`close`,(e,t)=>{finishClose(e,t)});let captureOutput=(e,t)=>{g+=e.length,t&&(h=nn(h+e.toString(`utf8`),-4e3)),g>1048576&&retire(createSqliteReadOnlyWorkerError(`exceeded its output buffer`,h))},attachOutput=()=>{c.stdout?.on(`data`,e=>captureOutput(e,!1)),c.stderr?.on(`data`,e=>captureOutput(e,!0))},S=c instanceof Mn?c.ready().then(attachOutput).catch(retire):void 0;S||attachOutput(),c.on(`message`,t=>{if(te=!0,t===`ready`&&!u)u=!0,f();else if(!l){if(!_||!t||typeof t!=`object`||Object.keys(t).length!==2||!(`id`in t)||t.id!==_.id||!(`result`in t))retire(createSqliteReadOnlyWorkerError(`returned an unexpected response`,h));else try{let e;if(_.transfer&&`type`in t.result){let n=_.transfer.accept(t.result);if(`request`in n){sendMessage({id:_.id,transfer:n.request});return}e=n.value}else e=readSqliteReadOnlyWorkerValue({kind:`launched`,stdout:JSON.stringify(t.result),stderr:h,status:0},_.mode);releasePending(_).resolve(e)}catch(n){if(_&&e.retainOnOperationError&&isSqliteSnapshotStagingMode(_.mode)&&isSqliteReadOnlyWorkerResult(t.result)&&!t.result.ok){releasePending(_).reject(n);return}retire(n)}}});let re={closed:b,isRetired(){return l},get notStarted(){return c instanceof Mn?c.notStarted:ne&&!x},createNativeReplacement(){return k(()=>createSqliteReadOnlyWorkerSession({...e,env:t,cwd:n,argv:o,transport:{kind:`native`}}))},compatible(e){return!l&&isSameSqliteReadOnlyWorkerLaunch(a,e)},run(t,n){if(l)return Promise.reject(/* @__PURE__ */ Error(`SQLite read-only worker is closed`));if(n.mode===`auth-profile-rows`&&n.source===`canonical`&&!n.artifactPreserving){let e=I.resolve(t);y.has(e)||y.set(e,registerOpenClawAgentDatabaseReadCandidateResource({path:e,revoke:()=>retire(/* @__PURE__ */ Error(`Auth profile reader owner was revoked`)),close:()=>re.close()}))}return m=new Promise((r,i)=>{h=``,g=0;let abort=()=>retire(n.signal?.reason),a,o=++p;_={id:o,mode:n.mode,...n.mode===`auth-profile-rows`?{transfer:createSqliteAuthTransferReceiver()}:n.mode===`operation`?{transfer:createSqliteOperationTransferReceiver(n.command.type)}:{},resolve:r,reject:i,cleanup:()=>{clearTimeout(a),n.signal?.removeEventListener(`abort`,abort)}},n.signal?.addEventListener(`abort`,abort,{once:!0}),n.signal?.aborted?abort():(async()=>{try{if(!e.deadlineOwnedByCaller()){let{timeoutMs:n,size:r}=await e.readBudget(t);if(l)return;a=setTimeout(()=>retire(e.timeoutError(t,n,r)),n)}if(S&&(await S,l)||!u&&(await d,l))return;let r={id:o,args:e.requestArgs(t,n),...n.mode===`auth-profile-rows`||n.mode===`operation`?{[n.mode===`operation`?`operation`:`auth`]:{expectedIdentity:n.expectedIdentity,expectedBirthtime:n.expectedBirthtime,artifactPreserving:n.artifactPreserving,...n.mode===`operation`?{command:kr(n.command).toString(`base64`)}:{immutable:n.immutable,retainReader:!e.pooledRead&&n.source===`canonical`&&!n.artifactPreserving,schema:n.source===`canonical`&&!n.artifactPreserving?captureSqliteAuthSchema(t,n.expectedIdentity):void 0}}}:{}};if(n.mode===`operation`&&Buffer.byteLength(JSON.stringify(r))>1048576)throw Error(`SQLite read-only operation exceeded its request buffer`);sendMessage(r)}catch(e){retire(e)}})()})},setIdle,async close(){if(re.setIdle(!1),l){await b;return}l=!0;let t=setTimeout(()=>retire(),e.closeTimeoutMs);try{S&&await S,u||await d,ne||sendMessage(`close`)}catch(e){retire(e)}try{await b}finally{clearTimeout(t)}}};return e.runtimeGeneration?.retain(re,async()=>(await m?.catch(()=>void 0),()=>re.close())),re}const Fi=Dn(`state/sqlite`);function trackSqliteRead(e){return Rn(`sqlite_read`,on(e.mode===`operation`?e.command.type:e.mode),e.signal)}function createSqliteReadOnlyWorkerPool(e){let t=[],n=0,r=/* @__PURE__ */ new WeakMap,i=/* @__PURE__ */ new Set,a=/* @__PURE__ */ new WeakSet,o=createStateWorkerMemoryPressureSubscription(()=>t.some(e=>e.idleSince!==void 0&&!e.session?.isRetired()),e=>{for(let n of t)n.session&&!n.leased&&!n.quarantined&&n.queued===0&&Vn(n.idleSince,e)&&retireIdleSlot(n,!0)}),assertBrokerOpen=e=>{if(e.transport.kind===`broker`&&a.has(e.transport.owner))throw Error(`SQLite read-only worker broker is closing`)};function pressureBatchFor(e){return t.find(t=>t.pressureRetirement!==void 0&&t.launch&&isSameSqliteReadOnlyWorkerHost(t.launch,e))?.pressureRetirement}function notifyWorkerRelease(){for(let e of i)e()}async function waitForWorkerRelease(e){let t,n=k(()=>new Promise(e=>{t=e}));i.add(t);try{await dr(n,e,e=>e.reason)}finally{i.delete(t)}}async function closeSlot(e){let t=e.session;try{await t?.close(),e.session===t&&(e.pressureRetirement!==void 0&&!e.queued&&!e.leased&&(e.releasedInBatch=e.pressureRetirement),e.session=void 0,settleSlot(e))}catch(t){throw e.quarantined={error:t},t}finally{(e.pressureRetirement!==void 0||e.quarantined)&&notifyWorkerRelease(),e.pressureRetirement=void 0}}async function selectScopedReadWorker(e,n){assertBrokerOpen(n);let i=e.mode===`auth-profile-rows`&&e.source===`canonical`&&!e.artifactPreserving&&n.transport.kind===`native`&&shouldReuseBusySqliteAuthReader(),a=e.mode===`operation`&&(e.command.type===`pageCache.begin`||e.command.type===`pageCache.step`),o=oi.getStore();if(a){if(!o?.active)throw Error(`Database page-cache warm requires an active read-only worker scope`);let t=r.get(o);if(t){if(!t.launch||!isSameSqliteReadOnlyWorkerLaunch(t.launch,n))throw Error(`Database page-cache warm worker launch changed during its scope`);return t.queued++,t}if(e.command.type===`pageCache.step`)throw Error(`Database page-cache warm is no longer active`)}for(;;){assertBrokerOpen(n),e.signal?.throwIfAborted();let s=t.filter(e=>!e.leased&&!e.quarantined),c=s.filter(e=>e.launch&&isSameSqliteReadOnlyWorkerLaunch(e.launch,n)),l=c.filter(e=>e.session&&!e.session.isRetired()&&(e.queued>0||e.idleSince!==void 0)),u=c.filter(e=>!e.session||e.queued>0||e.idleSince!==void 0),leastQueued=e=>e.reduce((e,t)=>t.queued<e.queued?t:e),d=l.find(e=>e.queued===0),f=!d&&u.length>0&&It(),p=u.filter(e=>e.queued>0);if(!d&&(f||i)&&p.length>0&&(d=leastQueued(p)),d??=u.find(e=>e.queued===0),!d&&f&&(d=leastQueued(u)),!d){let t=pressureBatchFor(n);if(t!==void 0&&(d=s.find(e=>!e.launch&&e.releasedInBatch===t)),!d){let r=s.find(e=>e.idleSince!==void 0&&e.queued===0&&e.session&&!e.session.isRetired()&&e.launch&&isSameSqliteReadOnlyWorkerHost(e.launch,n));if(r&&It())retireIdleSlot(r,!0),r.launch=n,d=r;else if(t!==void 0){await waitForWorkerRelease(e.signal);continue}}}if(d??=s.find(e=>!e.launch),!d&&t.length<4&&(d={launch:n,tail:Promise.resolve(),queued:0},t.push(d)),d??=s.find(e=>e.queued===0),d){if(d.queued++,clearTimeout(d.idle),d.idleSince=void 0,d.launch??=n,a&&o){let e=d,t={started:!1};e.leased=t,r.set(o,e),o.releaseReadWorker=async()=>{try{t.started&&(await e.tail,await closeSlot(e))}finally{e.leased=void 0,r.delete(o),o.releaseReadWorker=void 0,settleSlot(e),notifyWorkerRelease()}}}return d}if(t.every(e=>e.quarantined))throw AggregateError(t.map(e=>e.quarantined?.error),`SQLite read-only worker capacity is held by unconfirmed cleanup`);await waitForWorkerRelease(e.signal)}}function settleSlot(e){e.queued||e.leased||e.quarantined||(e.session?e.session.isRetired()||(e.session.setIdle(!0),armScopedReadWorkerIdle(e),notifyWorkerRelease()):(e.launch=void 0,e.pressureRetirement===void 0&&notifyWorkerRelease()))}function retireIdleSlot(e,t=!1){clearTimeout(e.idle),e.idleSince=void 0,o();let r=k(()=>closeSlot(e));return e.tail=r.catch(()=>{Fi.warn(`Idle SQLite read-only worker cleanup failed`)}),t&&e.launch&&(e.pressureRetirement=pressureBatchFor(e.launch)??++n),r}function armScopedReadWorkerIdle(e){e.launch?.transport.kind===`broker`&&a.has(e.launch.transport.owner)?retireIdleSlot(e):(e.idleSince=performance.now(),o(),e.idle=k(()=>setTimeout(()=>{retireIdleSlot(e)},6e4)),e.idle.unref())}return{run:async function(t,n,r,i=trackSqliteRead(n)){let a=n.mode===`operation`&&(n.command.type===`pageCache.begin`||n.command.type===`pageCache.step`),s;try{s=await selectScopedReadWorker(n,r),assertBrokerOpen(r)}catch(e){throw s&&(s.queued--,settleSlot(s)),i.completed(),e}o();let c=s.tail,l=k(()=>dr(c,n.signal,e=>e.reason)).then(async()=>{if(n.signal?.throwIfAborted(),s.quarantined)throw s.quarantined.error;if(i.started(),s.leased&&n.mode===`operation`&&n.command.type===`pageCache.begin`&&(s.leased.started=!0),s.session&&!s.session.compatible(r)&&await closeSlot(s),n.signal?.throwIfAborted(),s.launch=r,!s.session){assertBrokerOpen(r),s.session=e({...r,pooledRead:!0}),s.releasedInBatch=void 0;let{closed:t}=s.session;k(()=>t.then(o,o))}let c=s.session;c.setIdle(!1);try{let e=await c.run(t,n);return n.signal?.throwIfAborted(),!a&&(n.mode===`operation`&&sqliteReadOnlyOperationRequiresProcessRetirement(n.command.type,e)||!Be().explicitSqliteCloseReleasesNativeResources)&&(await closeSlot(s),n.signal?.throwIfAborted()),e}catch(e){try{await closeSlot(s)}catch(t){throw se([e,t],`SQLite read and child cleanup failed`,e)}throw e}}).finally(()=>{i.completed(),s.queued--,settleSlot(s)});return s.tail=k(()=>Promise.allSettled([c,l]).then(()=>{})),l},async closeBroker(e){a.add(e);let n=await Promise.allSettled(t.filter(t=>t.launch?.transport.kind===`broker`&&t.launch.transport.owner===e&&t.session&&t.queued===0&&!t.leased&&!t.quarantined).map(e=>retireIdleSlot(e)));Xn(n,`SQLite read-only broker worker cleanup failed`)}}}const Ii=3e5,Li=Dn(`state/sqlite`);function resolveSqliteInspectionBudget(e,t,n){let r=wn(Ii+Math.ceil(40*Number(n??0)/33554432)*1e3,Ii),i=n===void 0?`unknown size`:formatByteSize(Number(n),{style:`iec`,maxUnit:`giga`,separator:` `,fractionDigits:n<1024n?0:1});return r>Ii&&Li.debug(`SQLite ${e} for ${t}: ${i}, budget ${r/1e3} seconds`),{timeoutMs:r,size:i}}function readSqliteInspectionBudget(e,t,n){let r=n;try{r??=L.statSync(t,{bigint:!0}).size;for(let e of[`-wal`,`-shm`,`-journal`])try{r+=L.statSync(t+e,{bigint:!0}).size}catch(e){if(!N(e,`ENOENT`))throw e}}catch{}return resolveSqliteInspectionBudget(e,t,r)}async function readSqliteInspectionBudgetAsync(e,t,n){let r=n;try{r??=(await L.promises.stat(t,{bigint:!0})).size;let e=await Promise.allSettled([`-wal`,`-shm`,`-journal`].map(e=>L.promises.stat(t+e,{bigint:!0})));for(let t of e)if(t.status===`fulfilled`)r+=t.value.size;else if(!N(t.reason,`ENOENT`))break}catch{}return resolveSqliteInspectionBudget(e,t,r)}function sqliteInspectionTimeoutError(e,t,n,r){return/* @__PURE__ */ Error(`SQLite ${e} timed out after ${n/1e3} seconds (budget for ${r}) for ${t}. Stop the Gateway service and other OpenClaw processes using this database, then retry; if already stopped, check storage performance.`)}function isSqliteInspectionDeadlineOwnedByCaller(){return oi.getStore()?.deadlineOwnedByCaller===!0}function sqliteReadOnlyWorkerArgv(e){let{moduleUrl:t,runtimeGeneration:n}=te(c(e[0]===`content-version`||e[0]===`file-generation`?`sqliteSourceRevision`:`sqliteReadOnly`));return{runtimeGeneration:n,argv:[...resolveForwardedNodeCompilerArgs(),...qn(t),Wn,...e]}}function createScopedSqliteReadOnlyWorker(e){let t=c(`sqliteReadOnly`);return k(()=>createSqliteReadOnlyWorkerSession({...e,argv:[...resolveForwardedNodeCompilerArgs(),...qn(S(t,e.runtimeGeneration)),Wn,`session`],requestArgs:sqliteReadOnlyWorkerRequestArgs,readBudget:e=>readSqliteInspectionBudgetAsync(`read-only snapshot`,e),deadlineOwnedByCaller:e.retainLifetime===!1?()=>!1:isSqliteInspectionDeadlineOwnedByCaller,timeoutError:(e,t,n)=>sqliteInspectionTimeoutError(`read-only snapshot`,e,t,n),closeTimeoutMs:Ii}))}createSqliteReadOnlyWorkerPool(createScopedSqliteReadOnlyWorker);function runSqliteReadOnlyWorkerSync(e,t,n=`sync`,r){Nn();let{timeoutMs:i,size:a}=readSqliteInspectionBudget(`read-only snapshot`,e),o=Tr.spawnSync(process.execPath,sqliteReadOnlyWorkerArgv(sqliteReadOnlyWorkerRequestArgs(e,{mode:n,stagingRoot:t,expectedSourceIdentity:r})).argv,{encoding:`utf8`,windowsHide:!0,stdio:`pipe`,env:Se(Un()),maxBuffer:1048576,timeout:i,killSignal:`SIGKILL`}),s=Hn({error:o.error,stderr:o.stderr,signal:o.signal,started:!!o.stdout});if(s)throw s;return readSqliteReadOnlyWorkerValue(o.error?{kind:`launch-failed`,error:Error(N(o.error,`ETIMEDOUT`)?sqliteInspectionTimeoutError(`read-only snapshot`,e,i,a).message:`SQLite read-only worker failed to start for ${e}: ${o.error.message}`,{cause:o.error})}:{kind:`launched`,stdout:o.stdout,stderr:o.stderr,status:o.status,failure:o.status===0?void 0:`exited with ${o.signal?`signal ${o.signal}`:`code ${o.status}`}`},n)}const Ri=new F;function getProcessCleanupBudget(){return Ri.getStore()}function createSqliteTerminalOpenLatch(e){let t=/* @__PURE__ */ new Map;return{peek:e=>t.get(I.resolve(e)),get:e=>t.get(I.resolve(e)),record:(n,r)=>{let i=I.resolve(n);Yn(r),t.set(i,r),e.closeByPath(i,r)},clear:e=>{t.delete(I.resolve(e))},clearAll:e=>{for(let n of t.keys())(e===void 0||M(e,n))&&t.delete(n)}}}function sameFileFingerprint(e,t){return e.dev===t.dev&&e.ino===t.ino&&sameFileStatFingerprint(e,t)&&e.sha256===t.sha256}function sameOptionalFileFingerprint(e,t){return e===void 0?t===void 0:t!==void 0&&sameFileFingerprint(e,t)}function sameSqliteFileGeneration(e,t){return sameFileFingerprint(e.database,t.database)&&sameOptionalFileFingerprint(e.journal,t.journal)&&sameOptionalFileFingerprint(e.wal?.size===0n?void 0:e.wal,t.wal?.size===0n?void 0:t.wal)}function parseFileFingerprint(e){if(!A(e))throw Error(`SQLite file fingerprint must be an object`);for(let t of[`birthtimeNs`,`ctimeNs`,`dev`,`ino`,`mtimeNs`,`size`])if(typeof e[t]!=`string`||!/^-?\d+$/u.test(e[t]))throw Error(`SQLite file fingerprint ${t} is invalid`);if(typeof e.sha256!=`string`||!/^[a-f0-9]{64}$/u.test(e.sha256))throw Error(`SQLite file fingerprint sha256 is invalid`);return{birthtimeNs:BigInt(e.birthtimeNs),ctimeNs:BigInt(e.ctimeNs),dev:BigInt(e.dev),ino:BigInt(e.ino),mtimeNs:BigInt(e.mtimeNs),sha256:e.sha256,size:BigInt(e.size)}}function parseSqliteFileGeneration(e){let t=JSON.parse(e);if(!A(t))throw Error(`SQLite file generation must be an object`);return{database:parseFileFingerprint(t.database),...t.journal===void 0?{}:{journal:parseFileFingerprint(t.journal)},...t.wal===void 0?{}:{wal:parseFileFingerprint(t.wal)}}}function readSqliteFileGenerationSync(e){return parseSqliteFileGeneration(runSqliteReadOnlyWorkerSync(e,void 0,`file-generation`))}function createPrivateWindowsDirectory(e){let t=!1;try{createDirectorySync(I.resolve(e),{private:!0,assertBeforeMutation(){t=!0}})}catch(e){throw!t||e instanceof P&&e.code===`already-exists`?markPrivateDirectoryCreationRefused(e):e}}function resolvePrivateSqliteSnapshotStagingRoot(e=process.env){try{return resolveSnapshotStagingRoot(e)}catch(e){throw e instanceof Error&&hasSqliteSnapshotCapacityCode(e)?new SqliteSnapshotCapacityError(`SQLite snapshot staging root is unavailable: ${e.message}; free disk space/quota`,{cause:e}):e}}function resolveSnapshotStagingRoot(e){let t=e.OPENCLAW_UPDATE_IN_PROGRESS===`1`?e.TMPDIR?.trim():void 0;if(t&&I.isAbsolute(t))return Cn({preferredDir:I.join(t,`openclaw`),tmpdir:()=>t});let n=process.platform===`win32`?e.LOCALAPPDATA?.trim():void 0,r=process.platform===`win32`?`AppData/Local`:`.cache`,i=process.platform===`darwin`?`Library/Caches`:r,a=[e.XDG_CACHE_HOME?.trim(),n].find(e=>e&&I.isAbsolute(e)),o=a??I.join(xn(e),i),s=kn(e),c=_r(`sha256`).update(s).digest(`hex`).slice(0,24);L.mkdirSync(o,{recursive:!0,mode:448});let l;try{l=Cn({preferredDir:I.join(o,`openclaw`),tmpdir:()=>o,stateDir:s})}catch(e){if(a||!(e instanceof un))throw e;l=Cn({stateDir:s})}let[u=``,...d]=I.relative(l,s).split(I.sep),f=d.length>0&&/^sqlite-[a-f0-9]{24}$/u.test(u)?u:`sqlite-${c}`,p=I.join(l,f);L.mkdirSync(p,{recursive:!0,mode:448});let m=L.lstatSync(p);if(!m.isDirectory()||process.getuid&&m.uid!==process.getuid()||process.platform!==`win32`&&m.mode&63)throw Error(`SQLite snapshot namespace must be a private user-owned directory`);return p}function createPrivateSqliteTempDirectorySync(e,t){if(process.platform!==`win32`)try{return L.mkdtempSync(I.join(e,t))}catch(e){throw markPrivateDirectoryCreationRefused(e)}let n=I.join(e,`${t}${vr()}`);return createPrivateWindowsDirectory(n),n}function parseSqliteTableDefinition(e,t){if(e===null)throw Error(`Could not inspect SQLite table definition for ${t}.`);let r=s(e,`(`);if(r===-1)throw Error(`SQLite table ${t} has no column definition.`);let i=o(e,r),a=/* @__PURE__ */ new Map,c=[];for(let o of l(e.slice(r+1,i))){let e=je(o);if(!e)continue;let r=x(e,0);if(!r)throw Error(`SQLite table ${t} contains an unreadable definition.`);if(re(e,r)){c.push(e);continue}let i=n(r.raw);if(a.has(i))throw Error(`SQLite table ${t} contains duplicate column ${i}.`);a.set(i,e)}return{columns:new Map([...a].toSorted(([e],[t])=>e.localeCompare(t))),constraints:c.toSorted()}}function sqliteSnapshotSourceFileSize(e){try{let t=L.statSync(e);return t.isFile()?t.size:0}catch(e){if(N(e,`ENOENT`))return 0;throw e}}function sqliteSnapshotStagingError(e,t,n=!1,r){ue(t,`snapshot`);let i=n,a=!1,o=!1,s;for(let n=0,r=t;n<8&&r instanceof Error;n+=1){o||=r instanceof AggregateError||r instanceof C;let{errcode:t,path:n}=r;a||=hasSqliteSnapshotCapacityCode(r),(a||typeof t==`number`&&[13,778,1034,1290].includes(t)||`${n??``}${I.sep}`.startsWith(`${e}${I.sep}`))&&(i=!0,typeof t==`number`&&(s=t)),r=r.cause}if(!i)return t;let c=a?`free disk space/quota`:`check filesystem health and write permissions`,l=``;if(a&&r)try{let t=sqliteSnapshotSourceFileSize(r)+sqliteSnapshotSourceFileSize(`${r}-wal`)+sqliteSnapshotSourceFileSize(`${r}-journal`),n=tryReadDiskSpace(e)?.availableBytes,i=L.existsSync(`${r}-wal`)&&L.existsSync(`${r}-shm`);l=`; estimated ${t} bytes needed; ${n===void 0?`available bytes unknown`:`${n} bytes available`}; source ${i?`has live WAL sidecars`:`has no live WAL sidecars`}`}catch{}let u=process.env.OPENCLAW_UPDATE_IN_PROGRESS===`1`?`TMPDIR`:`XDG_CACHE_HOME`,d=`${t instanceof Error?t.message:String(t)}${s===void 0?``:` (SQLite errcode=${s})`}; snapshot staging root ${n?e:I.dirname(e)}${l}: ${c} or set ${u} to a writable filesystem`,p=a&&!o&&f(t)!==`source`?new SqliteSnapshotCapacityError(d,{cause:t}):Error(d,{cause:t});return isPrivateDirectoryCreationRefused(t)?markPrivateDirectoryCreationRefused(p):p}function createSqliteSnapshotStagingDirectorySync(e=resolvePrivateSqliteSnapshotStagingRoot(),t=!1){let n=createSqliteSnapshotStagingTokenSync(e,t);return registerSnapshotTempDirectory(n.directory,n.release),n.directory}function createSqliteSnapshotStagingTokenSync(e=resolvePrivateSqliteSnapshotStagingRoot(),t=!1){let n;try{try{n=createPrivateSqliteTempDirectorySync(e,t?`openclaw-sqlite-readonly-${process.pid}-`:Zr)}catch(t){throw sqliteSnapshotStagingError(e,t,!0)}return{directory:n,release:acquireSqliteSnapshotToken(n,`create`)}}catch(e){throw n&&removeTempDirectory(n),e}}Buffer.from([217,213,5,249,32,161,99,215]),j(Symbol.for(`openclaw.sqliteSnapshotFlights`),()=>({unscoped:/* @__PURE__ */ new Map,scoped:/* @__PURE__ */ new WeakMap}));const zi=j(Symbol.for(`openclaw.sqliteLiveSnapshotOwners`),()=>/* @__PURE__ */ new Map);function registerLiveSqliteSnapshotOwner(e){let t=Pe(e.databasePath),n={assertCurrent:e.assertCurrent,database:e.database};return zi.set(t.key,n),()=>{zi.get(t.key)===n&&zi.delete(t.key)}}function fingerprint(e){return[e.dev,e.ino,e.birthtimeNs,e.ctimeNs,e.mtimeNs,e.size].join(`:`)}function walFingerprint(e){return[e.dev,e.ino,e.mtimeNs,e.size].join(`:`)}function readFile$1(e){let t=L.lstatSync(e,{bigint:!0,throwIfNoEntry:!1});if(t){if(!t.isFile()||t.nlink!==1n)throw Error(`Private SQLite snapshot must be an independent regular file: ${e}`);return t}}function captureSqlitePrivateSnapshotFamily(e,t){if(L.lstatSync(`${e}-journal`,{throwIfNoEntry:!1}))return;let n=readFile$1(e),r=readFile$1(`${e}-wal`);return n?{root:t,main:fingerprint(n),wal:r&&r.size>32n?walFingerprint(r):null}:void 0}const Bi=j(Symbol.for(`openclaw.sqliteReusableSnapshots`),()=>/* @__PURE__ */ new Map),Vi=j(Symbol.for(`openclaw.sqliteReusableSnapshotScopes`),()=>({depth:0,retiring:/* @__PURE__ */ new Set})),Hi=j(Symbol.for(`openclaw.sqliteLentSnapshots`),()=>new F);function completed(e){let t=Me(()=>{});return t.resolve(e),t.operation}function readSource(e){try{let t=L.statSync(e,{bigint:!0,throwIfNoEntry:!1});if(!t?.isFile()||L.statSync(`${e}-journal`,{throwIfNoEntry:!1}))return;let n=L.statSync(`${e}-wal`,{bigint:!0,throwIfNoEntry:!1}),r=n&&n.size>0n?n:void 0;return{fingerprint:[`${t.dev}:${t.ino}:${t.size}:${t.mtimeNs}:${t.ctimeNs}`,r?`${r.dev}:${r.ino}:${r.size}:${r.mtimeNs}`:`none`].join(`|`),main:t,newestMs:Math.max(Number(t.mtimeMs),Number(r?.mtimeMs??0)),quiescentMs:[t,r].some(e=>e&&e.mtimeNs%1000000000n==0n)?2e3:50}}catch{return}}function canonicalKey(e){try{return L.realpathSync.native(e)}catch{return}}function retire(e,t){Bi.get(e)===t&&Bi.delete(e),t.retired=!0,t.leases===0&&settleRetirement(t.retire)}function settleRetirement(e){let t=new Promise(t=>{t(e())}).catch(reportRetirementFailure).finally(()=>Vi.retiring.delete(t));Vi.retiring.add(t)}function reportRetirementFailure(e){Sn({subsystem:`infra/sqlite-snapshot`}).warn({error:String(e)},`Retiring a reusable SQLite snapshot failed.`)}function lend(e,t){t.leases+=1;let n=!1,release=()=>(n||(n=!0,--t.leases,t.leases===0&&t.retired&&retire(e,t)),!0);return{location:t.location,cleanupRoot:t.cleanupRoot,privateFamily:t.privateFamily,cleanup:release,cleanupAsync:async()=>release(),startCleanup:()=>completed(release())}}function leaseReusableSqliteSnapshot(e,t,n={}){let r=canonicalKey(e),i=r?Bi.get(r):void 0;if(!r||!i){let e=Hi.getStore();return r&&e?.path===r&&!t&&readSource(r)?.fingerprint===e.fingerprint&&L.existsSync(e.location)?{location:e.location,cleanupRoot:e.cleanupRoot,privateFamily:e.privateFamily,cleanup:()=>!0,cleanupAsync:async()=>!0,startCleanup:()=>completed(!0)}:void 0}if(readSource(r)?.fingerprint!==i.fingerprint||!L.existsSync(i.location))retire(r,i);else if(!i.logicalOnly||n.logicalReader){if(t)try{Ve(i.main,t)}catch{return}return lend(r,i)}}function captureReusableSqliteSource(e){let t=Vi.depth>0?canonicalKey(e):void 0,n=t?readSource(t):void 0;return n&&Date.now()-n.newestMs>=n.quiescentMs?n:void 0}function captureFamily(e){try{return captureSqlitePrivateSnapshotFamily(e.location,e.cleanupRoot??I.dirname(e.location))}catch{return}}j(Symbol.for(`openclaw.sqliteReusableSnapshotSources`),()=>/* @__PURE__ */ new Map);function publishReusableSqliteSnapshot(e,t,n,r,i={}){let a=canonicalKey(e)??I.resolve(e),o=Bi.get(a);if(o?.location===n.location&&o.fingerprint===t.fingerprint)return settleRetirement(r),lend(a,o);o&&retire(a,o);let s={...t,logicalOnly:i.logicalOnly===!0,location:n.location,cleanupRoot:n.cleanupRoot,privateFamily:n.privateFamily??captureFamily(n),leases:0,retired:!1,retire:r};return Bi.set(a,s),lend(a,s)}const Ui=[``,`-wal`,`-shm`,`-journal`];Ui.slice(1),Buffer.from([0,5,22,7]),Dn(`state/sqlite`);function resolveSqliteDatabaseFilePaths(e){return Ui.map(t=>`${e}${t}`)}function buildUpdateRehearsalPathEnv(e){return{HOME:e,USERPROFILE:e,TMPDIR:e,TMP:e,TEMP:e,XDG_CONFIG_HOME:I.join(e,`config`),XDG_CACHE_HOME:I.join(e,`cache`),XDG_DATA_HOME:I.join(e,`data`),XDG_STATE_HOME:I.join(e,`state`),OPENCLAW_HOME:e,OPENCLAW_STATE_DIR:e,OPENCLAW_CONFIG_PATH:I.join(e,`openclaw.json`),OPENCLAW_WORKSPACE_DIR:I.join(e,`workspace`),OPENCLAW_SKIP_CHANNELS:`1`,OPENCLAW_SKIP_PROVIDERS:`1`,OPENCLAW_SKIP_CRON:`1`,OPENCLAW_SKIP_GMAIL_WATCHER:`1`,OPENCLAW_SKIP_CANVAS_HOST:`1`,OPENCLAW_SKIP_BROWSER_CONTROL_SERVER:`1`,OPENCLAW_SKIP_STARTUP_MODEL_PREWARM:`1`,OPENCLAW_NO_AUTO_UPDATE:`1`,NODE_DISABLE_COMPILE_CACHE:`1`}}function resolveUpdateRehearsalRoot(e){let t=e.OPENCLAW_STATE_DIR;if(t&&I.isAbsolute(t)&&[`0`,`1`].includes(e.OPENCLAW_UPDATE_IN_PROGRESS??``)&&!Object.entries(buildUpdateRehearsalPathEnv(t)).some(([t,n])=>e[t]!==n)&&e.OPENCLAW_SERVICE_REPAIR_POLICY===`external`&&e.OPENCLAW_UPDATE_PARENT_ALLOWS_GATEWAY_SERVICE_REPAIR===`0`&&e.OPENCLAW_UPDATE_PARENT_ALLOWS_GATEWAY_ACTIVATION===`0`&&!e.OPENCLAW_COMPATIBILITY_HOST_VERSION)return I.resolve(t)}function isUpdateRehearsalReadOnlyPath(e,t){let n=resolveUpdateRehearsalRoot(t);if(!n)return!1;let r=I.resolve(e);return!M(n,r)||!M(Kn(n),Kn(r))}function isUpdateRehearsalPrivateDatabase(e,t){return resolveUpdateRehearsalRoot(t)!==void 0&&resolveSqliteDatabaseFilePaths(e).every(e=>!isUpdateRehearsalReadOnlyPath(e,t))}function findArtifactSnapshot(e,t){let n=e.snapshots.get(t.canonicalPath);if(n&&(n.sourceIdentity.key!==t.key||n.sourceIdentity.birthtime!==t.birthtime))throw Error(`SQLite database file identity changed during inspection`);return n}function retainArtifactSnapshot(e,t,n){let r=retainSnapshotTempDirectory(t.cleanupRoot??I.dirname(t.location));e.privateRoots.add(t.cleanupRoot??I.dirname(t.location));let i={...t,sourceIdentity:n,cleanup:()=>(r(),t.cleanup()),cleanupAsync:()=>(r(),t.cleanupAsync())};return e.snapshots.set(n.canonicalPath,i),i}function assertCustodiedSourceUnchanged(e,t){let n=L.statSync(e,{bigint:!0,throwIfNoEntry:!1});if(!n||n.ino!==t.ino||n.size!==t.size||n.mtimeNs!==t.mtimeNs||Ie(e)===void 0)throw Error(`SQLite source changed during in-place inspection: ${e}`)}function openSqliteReadOnlyDatabase(e,t={}){let n=ii.getStore();if(!n||!isArtifactPreservingStateRead(`agent`,e))return Zt(e,{...t,readOnly:!0});let r=Pe(e),i=findArtifactSnapshot(n,r),a=i?void 0:Ie(r.canonicalPath);i||a||isUpdateRehearsalPrivateDatabase(e,process.env)||(i=retainArtifactSnapshot(n,prepareSqliteReadOnlyLocationSync(e),r));let o=i?retainSnapshotTempDirectory(i.cleanupRoot??I.dirname(i.location)):void 0,s={},close=()=>{s.close?.(),o?.(),n.readers.delete(close)};n.readers.add(close);let c=i?.location??(a?Qe(r.canonicalPath):e),l=Zt(c,{...t,readOnly:!0}),u=l.close.bind(l);return s.close=()=>{l.isOpen&&(u(),a&&assertCustodiedSourceUnchanged(r.canonicalPath,a))},l.close=close,l}function prepareSqliteReadOnlyLocationSync(e,t,n={}){let r=n.reuse?leaseReusableSqliteSnapshot(e,t):void 0;if(r)return r;let i=n.reuse?captureReusableSqliteSource(e):void 0,a=createSqliteSnapshotStagingDirectorySync();try{let n=adoptPreparedLocation(runSqliteReadOnlyWorkerSync(e,a,`sync`,t),a);return i?publishReusableSqliteSnapshot(e,i,n,()=>n.cleanup()):n}catch(e){throw removeTempDirectory(a)?e:new C(`${dn(e)}; SQLite snapshot cleanup failed: ${a}`,{cause:e})}}var SqliteSchemaMismatchError=class extends Error{constructor(...e){super(...e),this.name=`SqliteSchemaMismatchError`}};const Wi=/* @__PURE__ */ new WeakMap;function readLiveSqliteTableColumns(e,t){let n=e.prepare(`PRAGMA table_info(${t})`).all();return new Set(n.flatMap(e=>typeof e.name==`string`?[e.name]:[]))}function isDuplicateSqliteColumnError(e){return _(e)===1&&/\bduplicate column name\b/iu.test(dn(e))}function unquoteSqlIdentifier(e){return e.startsWith(`"`)&&e.endsWith(`"`)?e.slice(1,-1).replaceAll(`""`,`"`):e.startsWith("`")&&e.endsWith("`")?e.slice(1,-1).replaceAll("``","`"):e.startsWith(`[`)&&e.endsWith(`]`)?e.slice(1,-1):e}function readCanonicalTableDefinition(e,t){if(!/^CREATE TABLE\b/iu.test(e)||Ne(e,/\bAS\b/giu))return;let n=parseSqliteTableDefinition(e,t);return[...n.columns.values()].every(e=>{let t=x(e,0);return t?.keyword!==`CONSTRAINT`&&/^[a-z_][a-z0-9_]*$/u.test(t?.raw??``)})?n:void 0}function tableHasColumn(e,t,n){return readTableColumns(e,t).has(n)}function readTableColumns(e,t){if(d(e)){let n=D(e);if(!n){let n=e.prepare(`SELECT a.attname AS name FROM pg_catalog.pg_attribute a
        JOIN pg_catalog.pg_class c ON c.oid = a.attrelid
        WHERE c.relnamespace = current_schema()::regnamespace AND c.relname = ?
          AND a.attnum > 0 AND NOT a.attisdropped
        ORDER BY a.attnum`).all(t);return new Set(n.map(e=>String(e.name)))}return new Set(n.catalog.flatMap(e=>e.table===t&&e.kind===`column`&&e.value&&typeof e.value==`object`&&`name`in e.value&&typeof e.value.name==`string`?[e.value.name]:[]))}let n=E(e),r=n?.tableSql.get(t);if(n&&!r&&![...n.tables,...n.views].some(e=>e.toLowerCase()===t.toLowerCase()))return/* @__PURE__ */ new Set;if(n&&r){let e=Wi.get(n),i=e?.get(t);if(i)return i;let a=readCanonicalTableDefinition(r,t);if(a){let r=new Set(a.columns.keys());return e||(e=/* @__PURE__ */ new Map,Wi.set(n,e)),e.set(t,r),r}}return readLiveSqliteTableColumns(e,t)}function tableExists(e,t){if(d(e)){let n=D(e);return n?n.catalog.some(e=>e.table===t&&e.kind===`table`):e.prepare(`SELECT 1 AS present FROM pg_catalog.pg_class
      WHERE relnamespace = current_schema()::regnamespace AND relname = ? AND relkind IN ('r', 'p')`).get(t)?.present===1}let n=E(e);return n?n.tables.has(t):ee(e,`SELECT 1 AS ok FROM sqlite_master WHERE type = 'table' AND name = ?`,[t],e=>e.get(t))?.ok===1}function ensureColumn(e,t,n){let r=x(n,0),i=r?unquoteSqlIdentifier(r.raw):void 0;if(!i||!tableExists(e,t)||tableHasColumn(e,t,i))return!1;try{return e.exec(`ALTER TABLE ${t} ADD COLUMN ${n};`),!0}catch(n){if(d(e)||!isDuplicateSqliteColumnError(n))throw n;let r;try{r=readLiveSqliteTableColumns(e,t)}catch{throw n}let a=ne(i);if(![...r].some(e=>ne(e)===a))throw n;return ot(e),!1}}const Gi={name:`openclaw.quarantine.schema`,lifetime:`process`,schemaDependent:!0,read(e){if(typeof e==`object`&&e&&`version`in e&&typeof e.version==`number`)return{version:e.version}}};function quarantineDecisionAdmission(e){return{name:`openclaw.quarantine.decision:${I.resolve(e)}`,lifetime:`process`,read:e=>e===null||isQuarantineDecision(e)?e:void 0}}function isQuarantineDecision(e){return A(e)&&(e.kind===`agent`||e.kind===`state`)&&typeof e.reason==`string`&&typeof e.quarantinedAt==`number`&&(e.verifiedGenerationJson===null||typeof e.verifiedGenerationJson==`string`)}function readQuarantineSchemaVersion(t,n,r=!1){let i=r?void 0:p(t,Gi);if(i)return i.version;let a=t.prepare(`PRAGMA user_version`).get()?.user_version;if(typeof a!=`number`||!Number.isInteger(a))throw Error(`OpenClaw quarantine store ${n} has an invalid schema version.`);if(a>2)throw Error(`OpenClaw quarantine store ${n} uses newer schema version ${a}.`);return a!==0&&e(t,Gi,{version:a}),a}function readOpenClawDatabaseQuarantine(e,t={}){let n=wt(t.env??process.env);t.refreshIdentity&&ve(n);let load=()=>readPersistedQuarantineDecision(e,n,t.fresh)??null,r=t.fresh?load():de(n,quarantineDecisionAdmission(e),load);return r?resolveQuarantineDecision(r,e,n):void 0}function readPersistedQuarantineDecision(e,t,n=!1){if(!yr(t))return;let r=openSqliteReadOnlyDatabase(t,{timeout:5e3}),i;try{i={value:readQuarantineDecision(r,e,t,n)}}catch(e){i={error:e}}try{r.close()}catch(n){let r,a=`error`in i?i.error:void 0;if(`value`in i&&i.value)try{r=resolveQuarantineDecision(i.value,e,t)}catch(e){a=e}throw new jt(a===void 0?[n]:[a,n],r)}if(`error`in i)throw i.error;return i.value}function readQuarantineDecision(e,t,n,r=!1){let i=readQuarantineSchemaVersion(e,n,r);if(i===0)return;let a=i>=2?`, verified_generation`:``,o=e.prepare(`SELECT kind, reason, quarantined_at${a} FROM quarantined_databases WHERE path = ? LIMIT 1`).get(I.resolve(t));if(!o)return;let s=i>=2?o.verified_generation:void 0;if(o.kind!==`agent`&&o.kind!==`state`||typeof o.reason!=`string`||typeof o.quarantined_at!=`number`||!Number.isInteger(o.quarantined_at)||s!=null&&typeof s!=`string`)throw Error(`OpenClaw quarantine store ${n} contains an invalid row.`);return{kind:o.kind,quarantinedAt:o.quarantined_at,reason:o.reason,verifiedGenerationJson:typeof s==`string`?s:null}}function resolveQuarantineDecision(e,t,n){if(e.verifiedGenerationJson!==null){let r;try{r=parseSqliteFileGeneration(e.verifiedGenerationJson)}catch{throw Error(`OpenClaw quarantine store ${n} contains an invalid row.`)}try{let e=readSqliteFileGenerationSync(I.resolve(t));if(!sameSqliteFileGeneration(r,e))return}catch{return}}return{kind:e.kind,quarantinedAt:e.quarantinedAt,reason:e.reason}}function readOpenClawDatabaseQuarantineFailure(e,t,n={}){let r,i;try{r=readOpenClawDatabaseQuarantine(t,n)}catch(e){if(!(e instanceof jt))return;if(!e.quarantine)throw e;r=e.quarantine,i=e}if(!r)return;let a=/* @__PURE__ */ Error(`OpenClaw ${e} database ${t} is quarantined after integrity verification failed: ${r.reason??`unknown integrity error`}. Restore the database from a backup or repair it, then run openclaw doctor --fix to clear the quarantine. See ${xt}.`);return a.name=`SqliteIntegrityError`,i&&(a.cause=i),a}function createStateDatabaseRetainer(e,t){let admit=(e,n,r)=>{let i=w();return n===`cached-read`?i?.assertReadAdmission():i?.assertAdmission(),t.assertOpen(e,n,r),i},retain=(n,r,i=!1)=>{if(t.capture(n.path).assertCurrent(),e.cachedDatabases.get(n.path)!==n||!n.db.isOpen)throw Error(`OpenClaw state database borrow requires its current canonical handle`);let a=e.borrowers.get(n.db)??{references:/* @__PURE__ */ new Set,retiring:!1,cleanupComplete:!1};if(a.retiring)throw Error(`OpenClaw state database native owner is retiring`);i||be(n.db),e.borrowers.set(n.db,a);let isCurrent=()=>!r||Oe(n.db,r),o=i?void 0:{ordinary:r===void 0,isCurrent,retire:()=>{isCurrent()?t.retire(n,r===void 0):a.retiring=!1}};function createAsyncStateDatabaseRetirement(){let e={},r,i,finish=r=>{a.references.delete(e),a.releaseJoin?a.releaseJoin.resolve():r?.isCurrent()?r.retire():a.retiring=!1,a.retirement=void 0,a.asyncRetirement=void 0,i?.(),i=void 0,a.releaseJoin||t.touch(n)},run=()=>r||(a.cleanupComplete||a.references.size>+!!a.references.has(e)?Promise.resolve():a.retirement?.isCurrent()?(a.retiring=!0,a.references.add(e),i??=t.ownRetirement(n,close),r=Promise.resolve().then(async()=>{await n.walMaintenance.stop(),finish(a.retirement)}).catch(r=>{throw a.references.add(e),t.retainFailed(n),a.releaseJoin?.reject(r),a.releaseJoin=void 0,r}),r.catch(()=>{}),r):(finish(),Promise.resolve()));function close(){let e=run();return e.catch(t=>{throw r===e&&(r=void 0),t})}return{start:()=>void run(),close}}let s={};a.references.add(s);let c=!1,release=()=>{if(c||a.cleanupComplete)c=!0;else if(c=!0,a.references.delete(s),a.releaseJoin)a.references.size===0&&a.releaseJoin.resolve();else if(a.retirement&&!a.retirement.isCurrent()&&(a.retirement=void 0,a.asyncRetirement=void 0,a.retiring=!1),o?.isCurrent()&&!a.retirement?.ordinary&&(a.retirement=o),!(a.references.size>0)){if(!a.retirement)t.touch(n);else if(a.retiring=!0,a.asyncRetirement)a.asyncRetirement.start();else{try{a.retirement.retire()}catch(e){throw c=!1,t.retainFailed(n),e}a.retirement=void 0,t.touch(n)}}},l={release,async releaseAsync(){a.cleanupComplete||(a.releaseJoin?release():((o?.isCurrent()&&!a.retirement?.ordinary?o:a.retirement)?.isCurrent()&&(a.asyncRetirement??=createAsyncStateDatabaseRetirement()),release(),await a.asyncRetirement?.close()))}};return r?.own(l,`shared-references`,()=>l.releaseAsync()),l},findReadDatabase=(t,n,r)=>{let i=O({path:t}),a=e.cachedDatabases.get(i);return a?.db.isOpen?{database:a,scope:admit(i,n,r)}:{database:void 0,scope:void 0}},retainReadReference=(t,n)=>{let r=retain(t,n,!0),assertCurrent=()=>{if(e.cachedDatabases.get(t.path)!==t||!t.db.isOpen)throw Error(`Shared-state read lost its original native owner`)};return{assertCurrent,observe(){assertCurrent(),be(t.db)},release:()=>r.release()}};return{retain:e=>retain(e,admit(e.path)),retainForIndependentRead(e,t,n){let{database:r,scope:i}=findReadDatabase(e,t,n);return r?retainReadReference(r,i):void 0},borrowForRead(e,t,n){let{database:r,scope:i}=findReadDatabase(e,t,n);if(r){if(r.db.isTransaction)throw Error(`Asynchronous shared-state reads cannot run inside a native transaction`);return{database:r,...retainReadReference(r,i)}}}}}async function joinStateDatabaseBorrowersReleased(e,t){e&&!e.cleanupComplete&&(e.retiring=!0,e.references.size!==0&&(e.releaseJoin||(e.releaseJoin=Jn(),getProcessCleanupBudget()?.warn(`Waiting for ${e.references.size} active native borrower(s) before retiring OpenClaw state database: ${t}`)),await e.releaseJoin.promise))}function assertStateDatabaseBorrowersReleased(e,t){if(e?.references.size)throw Error(`OpenClaw state database still has active native borrowers (${e.references.size}): ${t}`)}function createStateDatabaseCacheAdmission(e){return{closeTerminalFailure(t,n){Ot(n,t),He(t),e.invalidate(t);let r=e.cachedDatabases.get(t),i=[];try{r&&e.evict(r)}catch(e){i.push(e)}try{e.notifyTerminalFailure(t,n)}catch(e){i.push(e)}T(i,`Terminal shared-state failure cleanup failed`)},read(t,n){if(!t.db.isOpen)return n(t);let r=!1;try{return dt(t.db,()=>(r=!0,n(t)))}catch(n){if(r)throw n;let a=n instanceof Error?n:Error(String(n));if(i(a)){e.evict(t);return}throw a}}}}const Ki=18e5,qi=Dn(`state/db`);function createStateDatabaseIdleRetirement({cachedDatabases:e,retainedDatabaseHandles:t,idleTimers:n,idleReferences:r,borrowers:i},a){let touch=o=>{if(!(e.get(o.path)===o&&o.db.isOpen)&&t.get(o.db)!==o)return;let s=n.get(o.db);if(s){s.refresh();return}let c=k(()=>setTimeout(()=>{n.delete(o.db);try{o.db.isOpen&&o.db.isTransaction?touch(o):!i.get(o.db)?.references.size&&!r.get(o.db)?.size&&a(o,!1,{busyTimeoutMs:0,checkpointMode:`PASSIVE`})}catch(e){qi.warn(`Idle shared-state database cleanup failed`,{path:o.path,error:e}),touch(o)}},Ki));c.unref(),n.set(o.db,c)};return{touch,retain(t){if(e.get(t.path)!==t||!t.db.isOpen||i.get(t.db)?.retiring)throw Error(`OpenClaw state database idle retention requires its current canonical handle`);let n=r.get(t.db)??/* @__PURE__ */ new Set,a={};return n.add(a),r.set(t.db,n),()=>{n.delete(a)&&e.get(t.path)===t&&t.db.isOpen&&touch(t)}}}}var Ji={blockedEverywhereKeys:/* @__PURE__ */ `NODE_OPTIONS.NODE_PATH.NODE_REDIRECT_WARNINGS.NODE_REPL_EXTERNAL_MODULE.NODE_REPL_HISTORY.NODE_V8_COVERAGE.PYTHONHOME.PYTHONPATH.PERL5LIB.PERL5OPT.PERL5SHELL.PERLLIB.RUBYLIB.RUBYOPT.BASHOPTS.BASH_ENV.ENV.KSH_ENV.BROWSER.GIT_ALLOW_PROTOCOL.GIT_EDITOR.GIT_EXTERNAL_DIFF.GIT_DIR.GIT_WORK_TREE.GIT_COMMON_DIR.GIT_EXEC_PATH.GIT_INDEX_FILE.GIT_OBJECT_DIRECTORY.GIT_ALTERNATE_OBJECT_DIRECTORIES.GIT_NAMESPACE.GIT_PROTOCOL_FROM_USER.GIT_SEQUENCE_EDITOR.GIT_TEMPLATE_DIR.GIT_SSL_NO_VERIFY.GIT_SSL_CAINFO.GIT_SSL_CAPATH.CC.CPP.CXX.CXXCPP.CARGO_BUILD_RUSTC.CARGO_BUILD_RUSTC_WRAPPER.CARGO_BUILD_RUSTC_WORKSPACE_WRAPPER.CARGO_BUILD_RUSTDOC.RUSTC.RUSTC_WRAPPER.RUSTC_WORKSPACE_WRAPPER.RUSTDOC.CMAKE_C_COMPILER.CMAKE_CXX_COMPILER.SHELL.SHELLOPTS.PS4.GCONV_PATH.IFS.SSLKEYLOGFILE.JAVA_OPTS.JAVA_TOOL_OPTIONS._JAVA_OPTIONS.JDK_JAVA_OPTIONS.PYTHONBREAKPOINT.DOTNET_STARTUP_HOOKS.DOTNET_ADDITIONAL_DEPS.FPATH.GLIBC_TUNABLES.MAVEN_OPTS.MAKE.MAKEFLAGS.MFLAGS.SBT_OPTS.GRADLE_OPTS.ANT_OPTS.HGRCPATH.HGEDITOR.HGMERGE.EXINIT.VIMINIT.MYVIMRC.GVIMINIT.LUA_INIT.LUA_INIT_5_1.LUA_INIT_5_2.LUA_INIT_5_3.LUA_INIT_5_4.EMACSLOADPATH.RUBYSHELL.GIT_HOOK_PATH.SVN_EDITOR.SVN_SSH.BZR_EDITOR.BZR_SSH.BZR_PLUGIN_PATH.SUDO_ASKPASS.JULIA_EDITOR.CONFIG_SITE.CONFIG_SHELL.CMAKE_TOOLCHAIN_FILE.CATALINA_OPTS.CORECLR_PROFILER.HELM_PLUGINS.PACKER_PLUGIN_PATH.VAGRANT_VAGRANTFILE.ERL_AFLAGS.ERL_FLAGS.ERL_ZFLAGS.ELIXIR_ERL_OPTIONS.R_ENVIRON.R_PROFILE.R_ENVIRON_USER.R_PROFILE_USER.TCLLIBPATH.HOSTALIASES`.split(`.`),blockedRequestOnlyKeys:[`DOCKER_CONFIG`],blockedOverrideOnlyKeys:/* @__PURE__ */ `OPENCLAW_NODE_WORKER_EXECUTION.OPENCLAW_WORKER_TOOL_DATA.HOME.GRADLE_USER_HOME.ZDOTDIR.GIT_DIR.GIT_WORK_TREE.GIT_COMMON_DIR.GIT_INDEX_FILE.GIT_OBJECT_DIRECTORY.GIT_ALTERNATE_OBJECT_DIRECTORIES.GIT_NAMESPACE.GIT_SSH_COMMAND.GIT_SSH.GIT_PROXY_COMMAND.GIT_ASKPASS.GIT_SSL_NO_VERIFY.GIT_SSL_CAINFO.GIT_SSL_CAPATH.SSH_ASKPASS.LESSOPEN.LESSCLOSE.PAGER.MANPAGER.GIT_PAGER.EDITOR.VISUAL.FCEDIT.SUDO_EDITOR.PROMPT_COMMAND.HISTFILE.PERL5DB.PERL5DBCMD.OPENSSL_CONF.OPENSSL_ENGINES.PYTHONSTARTUP.WGETRC.CURL_HOME.CLASSPATH.CFLAGS.CGO_CFLAGS.CGO_LDFLAGS.GOFLAGS.MAKEFLAGS.MFLAGS.CORECLR_PROFILER_PATH.PHPRC.PHP_INI_SCAN_DIR.DENO_DIR.BUN_CONFIG_REGISTRY.YARN_RC_FILENAME.HTTP_PROXY.HTTPS_PROXY.ALL_PROXY.NO_PROXY.NODE_TLS_REJECT_UNAUTHORIZED.NODE_EXTRA_CA_CERTS.SSL_CERT_FILE.SSL_CERT_DIR.REQUESTS_CA_BUNDLE.CURL_CA_BUNDLE.DOCKER_HOST.DOCKER_TLS_VERIFY.DOCKER_CERT_PATH.PIP_INDEX_URL.PIP_PYPI_URL.PIP_EXTRA_INDEX_URL.PIP_CONFIG_FILE.PIP_FIND_LINKS.PIP_TRUSTED_HOST.UV_INDEX.UV_INDEX_URL.UV_PYTHON.UV_EXTRA_INDEX_URL.UV_DEFAULT_INDEX.DOCKER_CONTEXT.LIBRARY_PATH.LDFLAGS.CPATH.C_INCLUDE_PATH.CPLUS_INCLUDE_PATH.OBJC_INCLUDE_PATH.GOPROXY.GONOSUMCHECK.GONOSUMDB.GONOPROXY.GOPRIVATE.GOENV.GOPATH.HGRCPATH.PYTHONUSERBASE.RUSTC_WRAPPER.RUSTFLAGS.RUSTUP_DIST_ROOT.RUSTUP_DIST_SERVER.RUSTUP_HOME.RUSTUP_TOOLCHAIN.RUSTUP_UPDATE_ROOT.CARGO_HOME.VIRTUAL_ENV.LUA_PATH.LUA_CPATH.GEM_HOME.GEM_PATH.BUNDLE_GEMFILE.COMPOSER_HOME.CONDA_DEFAULT_ENV.CONDA_PREFIX.CARGO_BUILD_RUSTC_WRAPPER.XDG_CACHE_HOME.XDG_CONFIG_DIRS.XDG_CONFIG_HOME.XDG_DATA_DIRS.XDG_DATA_HOME.XDG_RUNTIME_DIR.XDG_STATE_HOME.AWS_CONFIG_FILE.KUBECONFIG.GOOGLE_APPLICATION_CREDENTIALS.AWS_SHARED_CREDENTIALS_FILE.AWS_WEB_IDENTITY_TOKEN_FILE.AZURE_AUTH_LOCATION.HELM_HOME.ANSIBLE_CONFIG.ANSIBLE_LIBRARY.ANSIBLE_CALLBACK_PLUGINS.ANSIBLE_COLLECTIONS_PATH.ANSIBLE_CONNECTION_PLUGINS.ANSIBLE_FILTER_PLUGINS.ANSIBLE_INVENTORY_PLUGINS.ANSIBLE_LOOKUP_PLUGINS.ANSIBLE_MODULE_UTILS.ANSIBLE_REMOTE_TEMP.ANSIBLE_ROLES_PATH.ANSIBLE_STRATEGY_PLUGINS.R_LIBS_USER.TF_CLI_CONFIG_FILE.TF_PLUGIN_CACHE_DIR.AMQP_URL.AWS_ACCESS_KEY_ID.AWS_CONTAINER_CREDENTIALS_FULL_URI.AWS_CONTAINER_CREDENTIALS_RELATIVE_URI.AWS_SECRET_ACCESS_KEY.AWS_SECURITY_TOKEN.AWS_SESSION_TOKEN.AZURE_CLIENT_ID.AZURE_CLIENT_SECRET.DATABASE_URL.GH_TOKEN.GITHUB_TOKEN.GITLAB_TOKEN.MONGODB_URI.NODE_AUTH_TOKEN.NPM_TOKEN.REDIS_URL.SSH_AUTH_SOCK.SYSTEMROOT.WINDIR`.split(`.`),allowedInheritedOverrideOnlyKeys:/* @__PURE__ */ `ALL_PROXY.AWS_CONFIG_FILE.AWS_SHARED_CREDENTIALS_FILE.AWS_WEB_IDENTITY_TOKEN_FILE.AZURE_AUTH_LOCATION.CURL_CA_BUNDLE.DOCKER_CERT_PATH.DOCKER_CONTEXT.DOCKER_HOST.DOCKER_TLS_VERIFY.GIT_PAGER.GOOGLE_APPLICATION_CREDENTIALS.GRADLE_USER_HOME.HISTFILE.HOME.HTTPS_PROXY.HTTP_PROXY.KUBECONFIG.MANPAGER.NODE_EXTRA_CA_CERTS.NODE_TLS_REJECT_UNAUTHORIZED.NO_PROXY.PAGER.REQUESTS_CA_BUNDLE.RUSTUP_DIST_ROOT.RUSTUP_DIST_SERVER.RUSTUP_HOME.RUSTUP_TOOLCHAIN.RUSTUP_UPDATE_ROOT.SSH_AUTH_SOCK.SSL_CERT_DIR.SSL_CERT_FILE.SYSTEMROOT.WINDIR.XDG_CACHE_HOME.XDG_CONFIG_DIRS.XDG_CONFIG_HOME.XDG_DATA_DIRS.XDG_DATA_HOME.XDG_RUNTIME_DIR.XDG_STATE_HOME.ZDOTDIR`.split(`.`),blockedOverridePrefixes:[`GIT_CONFIG_`,`NPM_CONFIG_`,`CARGO_REGISTRIES_`,`TF_VAR_`],blockedPrefixes:[`DYLD_`,`LD_`,`BASH_FUNC_`]};function sortUniqueUppercase(e){return Object.freeze(Array.from(new Set(e.map(e=>e.toUpperCase()))).toSorted((e,t)=>e<t?-1:+(e>t)))}function derivePolicyArrays(e){let t=e.blockedEverywhereKeys??[],n=e.blockedOverrideOnlyKeys??[],r=e.allowedInheritedOverrideOnlyKeys??[],i=new Set(r.map(e=>e.toUpperCase())),a=e.blockedPrefixes??[],o=e.blockedOverridePrefixes??[],s=e.blockedInheritedPrefixes??a;return{blockedInheritedKeys:sortUniqueUppercase([...t,...n.filter(e=>!i.has(e.toUpperCase()))]),blockedInheritedPrefixes:sortUniqueUppercase(s),blockedKeys:sortUniqueUppercase(t),blockedOverrideKeys:sortUniqueUppercase([...n,...e.blockedRequestOnlyKeys??[]]),blockedPrefixes:sortUniqueUppercase(a),blockedOverridePrefixes:sortUniqueUppercase(o)}}function loadHostEnvSecurityPolicy(e=Ji){let t=derivePolicyArrays(e);return Object.freeze({blockedEverywhereKeys:Object.freeze(e.blockedEverywhereKeys??[]),blockedOverrideOnlyKeys:Object.freeze(e.blockedOverrideOnlyKeys??[]),blockedRequestOnlyKeys:sortUniqueUppercase(e.blockedRequestOnlyKeys??[]),allowedInheritedOverrideOnlyKeys:Object.freeze(e.allowedInheritedOverrideOnlyKeys??[]),blockedInheritedKeys:t.blockedInheritedKeys,blockedInheritedPrefixes:t.blockedInheritedPrefixes,blockedPrefixes:t.blockedPrefixes,blockedOverridePrefixes:t.blockedOverridePrefixes,blockedKeys:t.blockedKeys,blockedOverrideKeys:t.blockedOverrideKeys})}const Yi=loadHostEnvSecurityPolicy();new Set(Yi.blockedKeys),new Set(Yi.blockedInheritedKeys),new Set(Yi.blockedOverrideOnlyKeys.map(e=>e.toUpperCase())),(/* @__PURE__ */ new Set([...Object.keys(resolveNodeServiceIdentityEnvironment()),`OPENCLAW_GATEWAY_SERVICE_PID`])).delete(`OPENCLAW_PROFILE`),new F;function findCaseInsensitiveEnvKey(e,t){if(Object.hasOwn(e,t))return t;let n=t.toUpperCase();return Object.keys(e).find(e=>e.toUpperCase()===n)}const Xi=/* @__PURE__ */ new WeakMap;function resolveAppliedConfigEnvOwnership(e){return{...Xi.get(fn(e)),...e===process.env?Zi.ownedEnv:{}}}new F;function cloneEnvWithPlatformSemantics(e){let t={...ln(e)};return process.platform===`win32`&&(t=new Proxy(t,{deleteProperty(e,t){if(typeof t!=`string`)return Reflect.deleteProperty(e,t);let n=findCaseInsensitiveEnvKey(e,t);return!n||Reflect.deleteProperty(e,n)},get(e,t,n){if(typeof t!=`string`)return Reflect.get(e,t,n);let r=findCaseInsensitiveEnvKey(e,t);return r?e[r]:Reflect.get(e,t,n)},getOwnPropertyDescriptor(e,t){if(typeof t!=`string`)return Reflect.getOwnPropertyDescriptor(e,t);let n=findCaseInsensitiveEnvKey(e,t);if(n)return{configurable:!0,enumerable:!0,value:e[n],writable:!0}},has(e,t){return typeof t==`string`?findCaseInsensitiveEnvKey(e,t)!==void 0:Reflect.has(e,t)},set(e,t,n){return typeof t==`string`?(e[findCaseInsensitiveEnvKey(e,t)??t]=n,!0):Reflect.set(e,t,n)}})),Xi.set(en(t),resolveAppliedConfigEnvOwnership(e)),an(t),t}let Zi={ownedEnv:{},sourceConfig:null};const Qi=j(Symbol.for(`openclaw.gatewayServiceInstallation`),()=>new F);function getGatewayServiceInstallation(){return Qi.getStore()?.installation}function isGatewayExternallySupervised(e=process.env){return e.OPENCLAW_SUPERVISOR_MODE?.trim().toLowerCase()===`external`}const H=j(Symbol.for(`openclaw.stateDatabaseSchemaPolicies`),()=>({scopes:new F,existingDatabases:/* @__PURE__ */ new WeakMap,hasAdmittedExistingDatabase:!1}));function canonicalPath(e){let t=O({path:e});try{return we(br.native(t))}catch(e){if(N(e,`ENOENT`))return t;throw e}}function assertSchemaScopeActive(e){if(e&&!e.active)throw Error(`Existing shared-state schema admission has ended.`)}function getExistingOpenClawStateSchemaPath(){let e=H.scopes.getStore();return assertSchemaScopeActive(e),e?.path}function captureOpenClawStateSchemaReadAdmission(e){let t=H.scopes.getStore();if(t)return isExistingOpenClawStateSchema(e),{path:t.path,isCurrent:()=>t.active,assertCurrent:()=>assertSchemaScopeActive(t)}}function isExistingOpenClawStateSchema(e,t){let n=getExistingOpenClawStateSchemaPath(),r=H.scopes.getStore(),i=t&&H.existingDatabases.get(t);if(!r&&!i)return!1;let a=O({path:e}),o=n!==void 0&&(n===a||r?.canonicalPath===a||r?.canonicalPath===canonicalPath(a));if(n&&!o)throw Error(`Existing shared-state schema admission is bound to ${n}, not ${e}.`);if(i&&(!o||i!==r?.canonicalPath))throw Error(`Shared-state database ${e} was admitted without schema repair; close its existing handle before ordinary admission.`);return o}function assertExistingOpenClawStateSchemaCacheAdmission(e,t){let n=getExistingOpenClawStateSchemaPath();if(!H.hasAdmittedExistingDatabase)return;let r=H.scopes.getStore(),i=r?O({path:e}):void 0,a=r&&(n===i||r.canonicalPath===i)?r.canonicalPath:void 0;for(let n of[t.cachedDatabases,t.retainedDatabaseHandles])for(let{db:t}of n.values()){let n=H.existingDatabases.get(t);n&&t.isOpen&&(a??=canonicalPath(e),n===a&&isExistingOpenClawStateSchema(e,t))}}function captureSqliteWorkerStateContext(e){return{databaseEngineSelection:e.databaseEngineSelection??a(),environment:{...e.environment},initializationCronDefaultStoreKey:e.initializationCronDefaultStoreKey,...e.initializationEnvironment?{initializationEnvironment:{...e.initializationEnvironment}}:{},...e.initializationAgentPaths?{initializationAgentPaths:[...e.initializationAgentPaths]}:{},existingSchemaPath:e.existingSchemaPath,gatewayServiceInstallation:e.gatewayServiceInstallation,...e.stateIntegrity?{stateIntegrity:e.stateIntegrity}:{},artifactPreservingReads:e.artifactPreservingReads,liveStateReads:e.liveStateReads,...e.scheduledMaintenanceSuspension?{scheduledMaintenanceSuspension:e.scheduledMaintenanceSuspension}:{}}}function sqliteWorkerRequestBytes(e,t,n){let r=t?.initializationAgentPaths?.reduce((e,t)=>e+Buffer.byteLength(t,`utf8`),0)??0;return[t?.environment,t?.initializationEnvironment].reduce((e,t)=>Object.entries(t??{}).reduce((e,[t,n])=>e+Buffer.byteLength(t,`utf8`)+Buffer.byteLength(n??``,`utf8`),e),e.byteLength+Buffer.byteLength(JSON.stringify(t?.databaseEngineSelection)??``,`utf8`)+Buffer.byteLength(JSON.stringify(t?.gatewayServiceInstallation)??``,`utf8`)+(n?.byteLength??0)+r+Buffer.byteLength(t?.initializationCronDefaultStoreKey??``,`utf8`)+(t?.scheduledMaintenanceSuspension?.byteLength??0))}j(Symbol.for(`openclaw.sqliteWorkerStateContext`),()=>new F);function resolveLegacyCronDefaultStoreKey(e){return I.resolve(bn(e),`cron`,`jobs.json`)}function captureOpenClawStateReadContextWithAdmission(e,t,n,r){let i=captureOpenClawStateSchemaReadAdmission(e),o=t(e,r),s=getGatewayServiceInstallation(),c=o.captureIntegrity?.(),l=o.assertCurrent,u=o,runInCapturedSchemaScope;if(i){let e=F.snapshot();u={databasePath:o.databasePath,coordinationKey:o.coordinationKey,get identity(){return o.identity},get createdIdentity(){return o.createdIdentity},captureIntegrity:o.captureIntegrity,isCurrent:()=>o.isCurrent()&&i.isCurrent(),assertCurrent(){o.assertCurrent(),i.assertCurrent()}},runInCapturedSchemaScope=t=>e(()=>(u.assertCurrent(),t()))}return{databaseEngineSelection:a(),maintenanceScope:w(),admission:u,assertPublicationCurrent:l,existingSchemaPath:i?.path,gatewayServiceInstallation:s&&n(s.databasePath)?.key===o.identity.key?s:void 0,stateIntegrity:c,runInCapturedSchemaScope,artifactPreservingReads:isArtifactPreservingStateRead(`agent`,e)||void 0,liveStateReads:isLiveStateRead()||void 0}}function captureOpenClawStateReadWorkerContextWithAdmission(e,t,n){let r=e.env??process.env,i=process.platform===`win32`?cloneEnvWithPlatformSemantics(r):r,a={OPENCLAW_STATE_DIR:kn(i),...isGatewayExternallySupervised(i)?{OPENCLAW_SUPERVISOR_MODE:`external`}:{}};return{...captureOpenClawStateReadContextWithAdmission(e.path??Ft(a),t,n),environment:a}}function captureOpenClawStateWorkerContextWithAdmission(e,t,n){let r=captureOpenClawStateReadWorkerContextWithAdmission(e,t,n);return{...r,initializationCronDefaultStoreKey:resolveLegacyCronDefaultStoreKey(e.env??process.env),initializationEnvironment:Gn([e.env??process.env,{OPENCLAW_STATE_DIR:void 0,OPENCLAW_SUPERVISOR_MODE:void 0},r.environment]),...e.initializationAgentPaths?{initializationAgentPaths:e.initializationAgentPaths.map(e=>I.resolve(e))}:{}}}function createStateDatabaseWalOwner({cachedDatabases:e,retainedDatabaseHandles:t,databaseIdentities:n,asyncResources:r},i,a){return{ownRetirement(e,t){let n={admission:{identity:a(e)},close:t},i=r.register(n);return Fe(e.db)?.own(n,`shared-references`,()=>n.close()),i},async stop(r,i){let a=/* @__PURE__ */ new Set([...t.values(),...e.values()]);await Promise.all([...a].filter(e=>r===void 0||e.path===r||i!==void 0&&n.get(e.db)?.key===i.key).flatMap(({walMaintenance:e})=>e?[e.stop()]:[]))},register(t,n,a,o){if(!mr||d(t.db))return;let s=captureOpenClawStateWorkerContextWithAdmission({path:t.path,env:o},()=>a,r.knownIdentity),c=new AbortController,l,cancel=()=>{if(c.abort(),!l)f();else return l.then(()=>void 0,()=>void 0)},u={admission:{identity:n},async close(){cancel(),await t.walMaintenance.stop(),f()}},f=r.register(u),run=async r=>{let a=Fe(t.db),o={...s,maintenanceScope:a},assertCurrent=()=>{if(c.signal.throwIfAborted(),o.admission.assertCurrent(),a?.assertAdmission(),Fe(t.db)!==a||e.get(t.path)!==t||!t.db.isOpen)throw new kt(`Shared-state WAL maintenance owner changed`)},l,u=!1;try{assertCurrent(),l=i(t);let{runOpenClawStateWorkerOperation:e}=await import(`./openclaw-state-lease-heartbeat.worker-openclaw-state-worker-store-6o2K6Eu5.mjs`);return assertCurrent(),await e(o,e=>e.execute({type:`database.walMaintenance`,input:r},{signal:c.signal}),{existingOnly:!0,assertCurrent,createAdmission:()=>({nativeLocations:[t.path,n.canonicalPath],databaseIdentity:{databasePath:t.path,key:n.key,birthtime:n.birthtime},admission:zn((e,t)=>{if(assertCurrent(),!t())throw new kt(`Shared-state WAL maintenance authority expired`);u=!0})})})}catch(e){if(!u&&(Rt(e)||c.signal.aborted&&pn(e)))return;throw e}finally{l?.()}};Xe(t.db,e=>{if(c.signal.aborted)return Promise.resolve(void 0);let t=run(e);return l=t,t.finally(()=>{l===t&&(l=void 0),c.signal.aborted&&f()})},cancel)},readHealth(){let t=e.get(I.resolve(Ft()));return t?.db.isOpen?t.walMaintenance.health:void 0}}}const $i=j(Symbol.for(`openclaw.stateIntegrityBindings`),()=>/* @__PURE__ */ new WeakMap);function invalidate(e){let t=Atomics.load(e,0);for(;t>=0n;){let n=Atomics.compareExchange(e,0,t,t+1n);if(n===t)return;t=n}}function invalidateOpenClawStateRuntimeIntegrity(e){Le(e);let t=$i.get(e);t&&(invalidate(new BigInt64Array(t.revision)),invalidate(new BigInt64Array(t.lifetimeRevision)))}function retainSqliteDatabaseRemovalExclusion(e,t){if(!yr(e))return;let n=Zt(ft(e)),close=()=>{if(!n.isOpen)return;let e=[];try{n.isTransaction&&n.exec(`ROLLBACK`)}catch(t){e.push(t)}try{n.close()}catch(t){e.push(t)}T(e,`SQLite state removal exclusion cleanup failed.`)};try{t.own(n,`shared-handles`,close),n.exec(`PRAGMA busy_timeout = 0; PRAGMA locking_mode = EXCLUSIVE; BEGIN EXCLUSIVE;`)}catch(e){try{close()}catch(t){throw se([e,t],`SQLite state removal admission and cleanup both failed.`,e)}if(fe(e))throw Error(`Cannot remove OpenClaw state directory while another SQLite connection is active`,{cause:e});let t=_(e);if(t!==11&&t!==26)throw e;return}process.platform===`win32`&&close()}function createOpenClawStateSnapshotOwnerRegistry(){let e=/* @__PURE__ */ new WeakMap;return{register(t,n){d(t.db)||e.set(t.db,registerLiveSqliteSnapshotOwner({database:t.db,databasePath:t.path,assertCurrent:()=>{if(n()!==t||!t.db.isOpen)throw Error(`OpenClaw state snapshot owner is no longer current`)}}))},release(t){d(t)||(e.get(t)?.(),e.delete(t))}}}const ea=j(Symbol.for(`openclaw.stateSnapshotOwners`),createOpenClawStateSnapshotOwnerRegistry),U=j(Ye,()=>({cachedDatabases:/* @__PURE__ */ new Map,retainedDatabaseHandles:/* @__PURE__ */ new Map,idleTimers:/* @__PURE__ */ new WeakMap,idleReferences:/* @__PURE__ */ new WeakMap,unregisterRetainedExitClose:void 0,databaseIdentities:/* @__PURE__ */ new WeakMap,borrowers:/* @__PURE__ */ new WeakMap,databaseLifecycleListeners:/* @__PURE__ */ new Set,terminalOpenLatch:createSqliteTerminalOpenLatch({closeByPath:(e,t)=>da.closeTerminalFailure(e,t)}),asyncResources:Jt()}),()=>closeOpenClawStateDatabaseAsync(),`shared-state`),{cachedDatabases:W,retainedDatabaseHandles:G,idleTimers:ta,idleReferences:na,databaseIdentities:ra,borrowers:K,databaseLifecycleListeners:ia,terminalOpenLatch:q,asyncResources:J}=U,{touch:aa,retain:oa}=createStateDatabaseIdleRetirement(U,retireOpenClawStateDatabaseHandle),{register:sa,readHealth:ca,ownRetirement:la,stop:ua}=createStateDatabaseWalOwner(U,oa,requireOpenClawStateDatabaseIdentity);function notifyOpenClawStateDatabaseLifecycle(e){let t=e.kind===`open-error`?{...e,identity:e.identity??J.knownIdentity(e.path)}:e;for(let e of ia)e(t)}function notifyOpenClawStateDatabaseClosed(e){notifyOpenClawStateDatabaseLifecycle({kind:`closed`,path:e.path,identity:requireOpenClawStateDatabaseIdentity(e)})}function requireOpenClawStateDatabaseIdentity(e){let t=ra.get(e.db);if(!t)throw Error(`Published shared-state owner has no recorded database identity`);return t}const da=createStateDatabaseCacheAdmission({cachedDatabases:W,evict:evictCachedOpenClawStateDatabase,invalidate:e=>J.invalidate(e),notifyTerminalFailure:(e,t)=>notifyOpenClawStateDatabaseLifecycle({kind:`terminal-failure`,path:e,error:t,identity:J.knownIdentity(e)})});function registerOpenClawStateDatabaseLifecycleListener(e){ia.add(e);for(let t of W.values())t.db.isOpen&&e({kind:`opened`,database:t,identity:requireOpenClawStateDatabaseIdentity(t)});return()=>ia.delete(e)}function registerOpenClawStatePathCacheInvalidation(e){return registerOpenClawStateDatabaseLifecycleListener(t=>{if(t.kind!==`opened`)for(let[n,r]of e)r.path===(t.identity?.canonicalPath??t.path)&&e.delete(n)})}function retainStateDatabaseClose(e){G.set(e.db,e),U.unregisterRetainedExitClose??=_n(closeOpenClawStateDatabase)}function ownMaintenanceStateDatabaseHandle(e){w()?.own(e.db,`shared-handles`,async()=>{let t=w();t&&Oe(e.db,t)&&(W.get(e.path)===e||G.get(e.db)===e)&&(await e.walMaintenance?.stop(),Oe(e.db,t)&&(W.get(e.path)===e||G.get(e.db)===e)&&retireOpenClawStateDatabaseHandle(e,!1))})}function closeUnpublishedOpenClawStateDatabaseHandle(e){let t=closeOpenClawStateDatabaseHandle(e);return G.get(e.db)===e&&ownMaintenanceStateDatabaseHandle(e),t}const{retain:fa,borrowForRead:pa,retainForIndependentRead:ma}=createStateDatabaseRetainer(U,{assertOpen(e,t,n){assertOpenClawStateDatabaseOpenAllowed(e,t,n),assertExistingOpenClawStateSchemaCacheAdmission(e,U)},capture:e=>J.capture(e),retire:retireOpenClawStateDatabaseHandle,retainFailed:retainStateDatabaseClose,ownRetirement:la,touch:aa});function closeOpenClawStateDatabaseHandle(e,t){clearTimeout(ta.get(e.db)),ta.delete(e.db);try{assertStateDatabaseBorrowersReleased(K.get(e.db),e.path)}catch(n){let r=K.get(e.db);return r&&(r.retiring=!0,r.retirement={ordinary:!0,isCurrent:()=>!0,retire:()=>{T(closeOpenClawStateDatabaseHandle(e,t),`OpenClaw state database cleanup failed for ${e.path}.`),r.cleanupComplete=!0,K.delete(e.db)}}),retainStateDatabaseClose(e),[n]}na.delete(e.db),ea.release(e.db);let{errors:n,cleanupPending:r}=Xt(e,t);return e.db.isOpen||r?retainStateDatabaseClose(e):G.delete(e.db),W.get(e.path)?.db===e.db&&W.delete(e.path),G.size===0&&(U.unregisterRetainedExitClose?.(),U.unregisterRetainedExitClose=void 0),n}function evictCachedOpenClawStateDatabase(e){return d(e.db)||invalidateOpenClawStateRuntimeIntegrity(e.db),W.get(e.path)===e&&(J.invalidate(e.path),W.delete(e.path),notifyOpenClawStateDatabaseClosed(e),closeOpenClawStateDatabaseHandle(e,{checkpointMode:`PASSIVE`}),!0)}function evictOpenClawStateDatabaseAfterCorruption(e,t){return i(t)&&evictCachedOpenClawStateDatabase(e)}function publishOpenClawStateDatabase(e,t){let{db:n,path:r}=e,{identity:a,admission:o}=J.publish(r);return ra.set(n,Et(n)??a),W.set(r,e),sa(e,a,o,t),aa(e),ea.register(e,()=>W.get(r)),ownMaintenanceStateDatabaseHandle(e),notifyOpenClawStateDatabaseLifecycle({kind:`opened`,database:e,identity:a}),d(n)||le(n,t=>{!n.isTransaction&&i(t)&&evictCachedOpenClawStateDatabase(e)}),q.clear(r),e}function getCachedOpenClawStateDatabase(e,t){let n=O({path:e}),r=q.get(n);if(r)throw r;let i=readCachedOpenClawStateDatabase(n,t?.readOnly===!0);return i&&aa(i),i}function readCachedOpenClawStateDatabase(e,t){let n=w();t?n?.assertReadAdmission():n?.assertAdmission(),assertExistingOpenClawStateSchemaCacheAdmission(e,U);let r=W.get(e);if(r&&K.get(r.db)?.retiring)throw Error(`OpenClaw state database native borrower cleanup is pending: ${e}`);return r}function prepareOpenClawStateCachedRead(e){let t=O({path:e});getCachedOpenClawStateDatabase(t,{readOnly:!0});let n=J.capture(t);return()=>(n.assertCurrent(),readCachedOpenClawStateDatabase(t,!0))}function withCachedOpenClawStateDatabase(e,t,n){let r=getCachedOpenClawStateDatabase(e,t);return r&&da.read(r,n)}function getOpenClawStateDatabaseIfOpenAtPath(e){let t=getCachedOpenClawStateDatabase(e);return be(t?.db.isOpen?t.db:void 0),t?.db.isOpen?t:void 0}function closeStaleCachedOpenClawStateDatabase(e){if(W.get(e.path)!==e)return;J.invalidate(e.path);let t=closeOpenClawStateDatabaseHandle(e);notifyOpenClawStateDatabaseClosed(e),T(t,`Stale OpenClaw state database cleanup failed for ${e.path}.`)}function recordOpenClawStateDatabaseOpenFailure(e,t){q.record(O({path:e}),t)}function clearOpenClawStateDatabaseOpenFailure(e){let t=O({path:e});q.clear(t),J.invalidate(t),notifyOpenClawStateDatabaseLifecycle({kind:`failure-cleared`,path:t,identity:J.knownIdentity(t)})}async function getOpenClawStateDatabaseTerminalFailureAsync(e,t){return e.admission.assertCurrent(),t?.throwIfAborted(),q.get(e.admission.databasePath)}function assertOpenClawStateDatabaseOpenAllowed(e,t,n){let r=O({path:e});t===`cached-read`&&n?n.assertReadAllowed():(t===`cached-read`?Vt:Tt)(e);let{identity:i}=J.capture(r),a=q.get(r);if(a)throw a;for(let t of G.values())if(K.get(t.db)?.retiring&&(t.path===r||ra.get(t.db)?.key===i.key))throw Error(`OpenClaw state database native borrower cleanup is pending: ${e}`)}function recordOpenClawStateDatabaseLifecycleOpenError(e,t){notifyOpenClawStateDatabaseLifecycle({kind:`open-error`,path:O({path:e}),error:t})}function assertOpenClawStateDatabaseFreshOpenAllowedAtPath(e,t,n,r){assertOpenClawStateDatabaseOpenAllowed(e);let i;try{i=readOpenClawDatabaseQuarantineFailure(`state`,e,{env:t,refreshIdentity:r})}catch(e){if(!(e instanceof jt))throw e;n?.(e)}if(i?.cause instanceof jt&&n?.(i.cause),i)throw da.closeTerminalFailure(e,i),i}function retireOpenClawStateDatabaseHandle(e,t=!0,n){assertStateDatabaseBorrowersReleased(K.get(e.db),e.path);let r=K.get(e.db);try{let r=W.get(e.path)?.db===e.db;t&&J.invalidate(e.path);let i=closeOpenClawStateDatabaseHandle(e,n);if(r&&t)try{notifyOpenClawStateDatabaseClosed(e)}catch(e){i.push(e)}T(i,`OpenClaw state database cleanup failed for ${e.path}.`)}catch(t){throw r&&retainStateDatabaseClose(e),t}r&&(r.cleanupComplete=!0,K.delete(e.db))}function stateDatabaseHandlesAt(e,t){return[.../* @__PURE__ */ new Set([...G.values(),...W.values()])].filter(n=>e===void 0||n.path===e||t!==void 0&&ra.get(n.db)?.key===t.key)}function retireOpenClawStateDatabaseHandles(e,t,n){let r=stateDatabaseHandlesAt(e,n),i=[];for(let e of r)try{retireOpenClawStateDatabaseHandle(e,!0,t)}catch(e){i.push(e)}return T(i,`OpenClaw state database cleanup failed.`),r.length>0}function closeOpenClawStateDatabaseByPath(e,t){return retireOpenClawStateDatabaseHandles(O({path:e}),t,J.identity(e))}function retireOpenClawStateDatabaseByPath(e){let t=O({path:e}),n=J.identity(e);return!stateDatabaseHandlesAt(t,n).some(e=>K.get(e.db)?.references.size)&&retireOpenClawStateDatabaseHandles(t,void 0,n)}function closeOpenClawStateDatabase(e){retireOpenClawStateDatabaseHandles(void 0,e)}const ha=J.register;function registerOpenClawStatePathAsyncResource(e,t){return ha({close(n){return!n||n.key===e.identity.key||n.canonicalPath===e.identity.canonicalPath?t():Promise.resolve()}})}const ga=J.capture,_a=J.integrity;function publishOpenClawStateDatabaseWorkerAdmission(e,t,n){t&&e.assertCurrent(),J.publish(e.databasePath,t,n),e.assertCurrent(),ge(e.databasePath,e.identity)}function closeOpenClawStateDatabaseByPathAsync(e,t){let n=O({path:e});return J.close(n,async e=>(await ua(n,e),retireOpenClawStateDatabaseHandles(n,t,e)))}function closeOpenClawStateDatabaseWorkersByPathAsync(e){return J.close(O({path:e}),()=>!1)}async function closeOpenClawStateDatabaseAsync(e){await J.close(void 0,async()=>(await ua(),retireOpenClawStateDatabaseHandles(void 0,e)))}async function joinOpenClawStateDatabaseBorrowers(){await Promise.all(stateDatabaseHandlesAt().map(e=>joinStateDatabaseBorrowersReleased(K.get(e.db),e.path)))}async function releaseOpenClawStateDatabaseCustody(e){await closeOpenClawStateDatabaseAsync(e?{checkpointMode:`PASSIVE`}:void 0),await e?.(),xe()}function isOpenClawStateDatabaseOpen(e){return e===void 0?Array.from(W.values()).some(e=>e.db.isOpen):W.get(O({path:e}))?.db.isOpen===!0}function closeOpenClawStateDatabaseForTest(){closeOpenClawStateDatabase(),q.clearAll()}function assertPublishedOpenClawStateDatabaseLifecycle(){if(An(Ye)!==U)throw Error(`OpenClaw state database lifecycle is retired; its owners cannot serve the published lifecycle`)}const va={assertOpenClawStateDatabaseFreshOpenAllowedAtPath,assertOpenClawStateDatabaseOpenAllowed,clearOpenClawStateDatabaseOpenFailure,closeOpenClawStateDatabase,closeOpenClawStateDatabaseByPath,retireOpenClawStateDatabaseByPath,closeOpenClawStateDatabaseForTest,closeOpenClawStateDatabaseHandle,closeUnpublishedOpenClawStateDatabaseHandle,closeStaleCachedOpenClawStateDatabase,evictCachedOpenClawStateDatabase,evictOpenClawStateDatabaseAfterCorruption,getCachedOpenClawStateDatabase,peekOpenClawStateDatabaseConnection:e=>W.get(O({path:e}))?.db,withCachedOpenClawStateDatabase,getOpenClawStateDatabaseRecordedFailure:q.peek,getOpenClawStateDatabaseIfOpenAtPath,getKnownOpenClawStateDatabaseIdentity:J.knownIdentity,isOpenClawStateDatabaseOpen,isOpenClawStateDatabaseSchemaReady:e=>W.get(e.path)===e&&e.db.isOpen,publishOpenClawStateDatabase,recordOpenClawStateDatabaseOpenFailure,recordOpenClawStateDatabaseLifecycleOpenError,async reconcileFailedWorkerAdmission(e){await J.retireChangedAdmission(e),e.assertCurrent()},touchStateDatabase:aa};async function prepareOpenClawStateDatabaseRemoval(e,t){let n=O({path:e}),r=w();if(!r?.ownsSchemaMaintenance)throw Error(`State removal requires the installation's maintenance owner`);r.assertAdmission();let i=J.holdExclusion(n);try{await closeOpenClawStateDatabaseByPathAsync(n),r.assertOwnerCurrent(),retainSqliteDatabaseRemovalExclusion(n,r),r.assertOwnerCurrent()}catch(e){throw i(),e}let a=!0;return{assertCurrent(){if(!a)throw Error(`State removal admission has been released`);t()},release(){a&&(a=!1,i())}}}const ya=new F;function hasUpdateDoctorMigrationCapture(){return ya.getStore()?.capture!==void 0}function capturedAttribution(){if(hasUpdateDoctorMigrationCapture())throw Error(`Update migration capture is active without its attribution owner.`)}function beginUpdatePostgresMigration(e,t){return capturedAttribution()?.beginPostgres(e,t)}const ba=36e5,Y=/* @__PURE__ */ new Map;function closeBridge(e){e.port.close()}function closeIdleBridges(){let e=[...Y.values()];Y.clear(),unwatch();for(let{bridge:t,timeout:n}of e)clearTimeout(n),closeBridge(t)}function unwatch(){Y.size||(process.off(`beforeExit`,closeIdleBridges),process.off(`exit`,closeIdleBridges))}function removeIdleBridge(e){let t=Y.get(e);return Y.delete(e),t&&clearTimeout(t.timeout),unwatch(),t}function takeIdlePostgresBridge(e){let t=removeIdleBridge(e);if(t){if(Atomics.load(t.bridge.service,1))closeBridge(t.bridge);else return{bridge:t.bridge,validate:Date.now()-t.releasedAt>=1e3}}}function retainIdlePostgresBridge(e,t){let n=removeIdleBridge(e);if(n&&closeBridge(n.bridge),Y.size===2){let e=Y.keys().next().value;closeBridge(removeIdleBridge(e).bridge)}Y.size||(process.once(`beforeExit`,closeIdleBridges),process.once(`exit`,closeIdleBridges));let r=setTimeout(()=>{let t=removeIdleBridge(e);t&&closeBridge(t.bridge)},18e4);r.unref(),Y.set(e,{bridge:t,timeout:r,releasedAt:Date.now()})}function postgresBridgeReuseKey(e){return at(JSON.stringify([e.url,e.lockTimeoutMs??6e4,e.statementTimeoutMs??9e4,e.readOnly===!0]))}function preparedBridgeKey(e){return JSON.stringify([postgresBridgeReuseKey(e),e.schema,e.storeId])}function createPostgresBridge(e){let{port:t,signal:n,nextStep:r}=Fn(),i=new Int32Array(n);if(Atomics.load(i,1))throw Bn(r);let{port1:a,port2:o}=new pr,s=new SharedArrayBuffer(8),c=new Int32Array(s);try{t.postMessage({connection:{port:o,signal:s,url:e.url,schema:e.schema,connectTimeoutMs:6e4,lockTimeoutMs:e.lockTimeoutMs??6e4,statementTimeoutMs:e.statementTimeoutMs??9e4,readOnly:e.readOnly===!0}},[o])}catch(e){throw a.close(),o.close(),e}return a.unref(),{port:a,control:c,service:i,nextStep:r,requestId:0}}const xa=new F;function findPreparedBridge(e){let t=xa.getStore();for(;t;){if(t.key===e&&t.bridge&&!Atomics.load(t.bridge.service,1))return t;t=t.parent}}function takePreparedPostgresBridge(e){let t=findPreparedBridge(preparedBridgeKey(e)),n=t?.bridge;return t&&n&&(t.bridge=void 0,t.detachAbort()),n}function assertPostgresOperationCurrent(){let e=We.getStore();if(e&&(!e.active||e.owner.refusal))throw e.owner.refusal??/* @__PURE__ */ Error(`PostgreSQL worker operation is no longer active`)}function runPostgresTransactionSync(e,t,n,r=!1,i=!1){assertPostgresOperationCurrent();let a=v(e);return qe(a,()=>{let a=e.isTransaction&&!i,o=!1,s;try{r&&!a&&(s=lt(e)),a?e.exec(`SAVEPOINT openclaw_tx_nested`):e.isTransaction||e.exec(r?`BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY`:`BEGIN ISOLATION LEVEL READ COMMITTED; SELECT pg_advisory_xact_lock(${e.advisoryLockKey})`);let i=n?.maintenance&&a?String(e.prepare(`SHOW statement_timeout`).get().statement_timeout):void 0;n?.maintenance&&e.exec(`SET LOCAL statement_timeout = '${ba}ms'`);let c=t();if(pe(c),a)i!==void 0&&e.prepare(`SELECT set_config('statement_timeout', ?, true)`).get(i),e.exec(`RELEASE SAVEPOINT openclaw_tx_nested`);else{let commit=()=>{assertPostgresOperationCurrent(),r||y(e),e.exec(r?`ROLLBACK`:`COMMIT`),o=!r};n?.withCommit?pe(n.withCommit(commit)):commit()}return c}catch(t){let n=ze(t)||o;if(!n)try{a?(e.exec(`ROLLBACK TO SAVEPOINT openclaw_tx_nested`),e.exec(`RELEASE SAVEPOINT openclaw_tx_nested`)):e.isTransaction&&e.exec(`ROLLBACK`)}catch{n=!0}if(n)try{h(e,t,`unknown`)}finally{try{e.close()}catch{}}throw t}finally{s?.()}})}var PostgresSyncConnection=class{constructor(e,t,n,r,i){this.schema=t,this.anchor=n,this.storeId=r,this.isOpen=!0,this.isTransaction=!1,this.mutationRevision=0,this.lastResponseAt=Date.now(),this.outcomeUnknown=!0,this.readOnlyTransaction=!1,this.pendingWrite=!1,this.mainThread=gr===0,this.maintenance=!1,Pn(),this.admissionReadOnly=i?.readOnly===!0,Object.defineProperty(this,Symbol.for(`openclaw.postgres-sync-connection`),{value:!0}),this.advisoryLockKey=_r(`sha256`).update(r).digest().readBigInt64BE(),this.bridgeParameters={url:e,schema:t,storeId:r,...i},this.reuseKey=i?.reuse?postgresBridgeReuseKey(this.bridgeParameters):void 0,this.connect()}connect(){let e=this.reuseKey?takeIdlePostgresBridge(this.reuseKey):void 0,t=e?.bridge??takePreparedPostgresBridge(this.bridgeParameters)??createPostgresBridge(this.bridgeParameters);if(this.bridge=t,this.idleCheckout=e?e.validate?`validate`:`reconnect`:void 0,t.port.unref(),e)return t;try{this.request({operation:`connect`,schema:this.schema})}catch(e){throw this.isOpen=!1,this.isTransaction=!1,this.bridge=void 0,t.port.close(),e}return t}runTransaction(e,t,...n){let r=this.maintenance;this.maintenance=r||t?.maintenance===!0;try{return runPostgresTransactionSync(this,e,t,this.admissionReadOnly||n[0],n[1])}finally{this.maintenance=r}}readRecoveryGeneration(e=!1){return this.request({operation:`recovery-generation`,schema:this.schema,storeId:this.storeId,lock:e},!1)}loseConnection(){!this.failure&&this.outcomeUnknown&&(this.pendingWrite=!0,m(v(this),!0)),this.finishWrite(),this.failure??=this.outcomeUnknown?new Ue(`PostgreSQL connection lost; outcome unknown`,`outcome-unknown`):/* @__PURE__ */ Error(`PostgreSQL connection lost; transaction rolled back`);let e=this.bridge;return e?.nextStep&&!this.failure.message.includes(e.nextStep)&&(this.failure.message+=` Run ${e.nextStep}.`),e&&Atomics.load(e.service,1)&&Re(this.failure),this.isOpen=!1,this.isTransaction=!1,e?.port.close(),this.bridge=void 0,this.failure}finishWrite(){this.pendingWrite&&(this.pendingWrite=!1,r(v(this)))}assertOpen(){if(this.failure)throw this.failure;if(!this.isOpen)throw Error(`PostgreSQL connection is closed`)}request(e,t=!0){this.mainThread&&e.operation!==`close`&&e.operation!==`release`&&Pn(),this.assertOpen();let n=this.bridge??this.connect();this.outcomeUnknown=t;let r=++n.requestId;if(r>2147483647)throw this.loseConnection();let i=(this.maintenance?ba:this.bridgeParameters.statementTimeoutMs??9e4)+3e4,a=performance.now()+i,o=n.inTransaction===!1,s=(this.idleCheckout!==void 0||o)&&(e.operation===`query`||e.operation===`recovery-generation`),c=s&&(this.idleCheckout===`validate`||o&&Date.now()-this.lastResponseAt>=1e3);n.inTransaction=void 0,this.idleCheckout=void 0,n.port.postMessage({...e,...s?{reconnectIfIdle:s}:{},...c?{validateIfIdle:c}:{},id:r,deadlineMs:i},[]),rn(`sqlite_request`,`to_worker`);for(let e=Atomics.load(n.control,0);e!==r;e=Atomics.load(n.control,0)){if(Atomics.load(n.service,1))throw this.loseConnection();let t=a-performance.now();if(t<=0)throw Atomics.store(n.service,1,1),Atomics.notify(n.service,1),this.loseConnection();Atomics.wait(n.control,0,e,Math.min(t,50))}let l=hr(n.port)?.message;if(l&&rn(`sqlite_reply`,`from_worker`),!l||l.id!==r)throw this.loseConnection();if(`error`in l)throw e.operation===`connect`?decodePostgresError(l.error):isPostgresConnectionError(l.error.code)?this.loseConnection():(e.operation===`query`&&/^\s*COMMIT\b/i.test(e.sql)&&(this.isTransaction=!1,this.finishWrite()),decodePostgresError(l.error));return this.lastResponseAt=Date.now(),`reusable`in l?(n.inTransaction=!l.reusable,l.reusable):(n.inTransaction=`generation`in l?l.inTransaction:l.result.inTransaction,`generation`in l?l.generation:l.result)}query(e,t=[],n=!1){return Kt(`postgres`,`statement`,e,()=>this.execute(preparePostgresQuery(e),t,n))}execute({sql:e,mutation:t},n,r){validatePostgresBindings(n);let i=this.isTransaction;/^\s*BEGIN\b/i.test(e)&&(this.isTransaction=!0);let a=this.request({operation:`query`,schema:this.schema,sql:e,parameters:n},!i||/^\s*COMMIT\b/i.test(e)),o=this.readOnlyTransaction;if(this.isTransaction=a.inTransaction,this.readOnlyTransaction=this.isTransaction&&(o||/^\s*BEGIN\b[^;]*\bREAD\s+ONLY\b/i.test(e)),/^\s*COMMIT\s*;?\s*$/i.test(e)&&a.command!==`COMMIT`)throw this.finishWrite(),Error(`PostgreSQL transaction rolled back instead of committing`);let s=a.mutation===`unscoped`||t===`unscoped`?`unscoped`:a.mutation??t,c=s!==void 0;if(c){if(o||this.readOnlyTransaction)throw Error(`PostgreSQL read snapshot cannot execute a mutation`);this.mutationRevision++,this.pendingWrite=!0,m(v(this),s===`unscoped`)}return!this.isTransaction&&(c||i)&&qe(v(this),()=>{this.finishWrite()}),this.outcomeUnknown=!this.isTransaction,{rows:decodePostgresRows(a,r),rowCount:a.rowCount,columns:a.fields.map(({name:e})=>({name:e}))}}exec(e){this.query(e)}prepare(e){this.assertOpen();let t=preparePostgresQuery(e),n=!1,r=[],execute=i=>{let a=Kt(`postgres`,`statement`,e,()=>this.execute(t,i,n));return r=a.columns,a};return{get:(...e)=>execute(e).rows[0],all:(...e)=>execute(e).rows,iterate:(...e)=>execute(e).rows[Symbol.iterator](),run:(...e)=>({changes:execute(e).rowCount,lastInsertRowid:0}),columns:()=>r,setReadBigInts:e=>{n=e}}}releaseIdleTransport(){let e=this.bridge;if(!this.isOpen||!e||!this.reuseKey||this.isTransaction)return;let t=!1;try{e.inTransaction===!1||this.request({operation:`release`})?(retainIdlePostgresBridge(this.reuseKey,e),t=!0):(this.isOpen=!1,this.finishWrite())}finally{this.bridge=void 0,t||e.port.close()}}close(){if(this.isOpen)try{this.reuseKey&&!this.isTransaction?this.releaseIdleTransport():this.bridge&&this.request({operation:`close`})}finally{this.finishWrite(),this.isOpen=!1,this.isTransaction=!1,this.bridge?.port.close(),this.bridge=void 0}}};const X={"19232ec32be2dd5f5b891fa589ce57e969a50b2e38f1a62dfb2a330576a3e9da":[`agent`,`7215c759c34f3c75373145c39491ff6896d9ba0548c9d70de1ff3763168b9db0`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62],[]],"17c181664b539d35b50016dc2b1ffd8ec42a163ca32de3e58728dc7b5f6ca6ff":[`agent-before-cold-cleanup-marks`,`5aba4ef680b2411fbb169b7ca06161de1054d2c347634d8d473f9f8444485c7a`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62],[]],"146736279e29349e4d874d630dc83f13fb4d1e342227e41eba2ac6eed4baaba4":[`agent-before-optional-references-index`,`89abf119b51056e0468ad6e2c52d08a231877128e45295c7bc4346ef81fb3243`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,63,31,32,33,34,35,36,37,38,39,40,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62],[]],"6570ff583668649a1303f36b4e4ac75a44a693105b176b40a0c37107ef0cc457":[`agent-version-1`,`0ac0c6eca2bd401dba88942343f73a31b0c1fa320b4ef72672a421775667f341`,[0,2,3,4,5,6,64,65,9,10,66,67,13,14,68,16,69,18,19,20,21,23,26,70,28,71,72,73,74,33,75,35,37,38,40,42,43,44,45,46,47,49,76,51,52,53,54,55,56,77,78,79,62],[]],"7ebaaf559f5e5b6a80710034d5cc0926fd66ac6b4880623caeed5b9358170de4":[`agent-version-18`,`516c6a0cbc9a63134e84a65c3af806fbc6b526292c614c84109f4a2b2c106afc`,[0,2,3,4,5,6,64,65,9,10,66,67,13,14,68,16,69,18,19,20,21,23,26,70,28,71,72,31,74,33,75,35,37,38,40,42,43,44,45,46,47,49,76,51,52,53,54,55,56,77,78,79,62],[]],"15848a5049abe56d3b4ab539e5be33ccc5e4743735e9383d2b5d53025f88100c":[`agent-version-21`,`fd83bd56e757e27046bc16f16e0dfd056a4bdb4c187672807f9286089fd4c130`,[0,2,3,4,5,6,64,65,9,10,66,67,13,14,68,16,69,18,19,20,21,22,23,26,70,80,71,81,31,74,33,75,35,37,38,40,42,43,44,45,46,47,49,82,51,52,53,54,55,56,77,78,79,62],[]],"0916a07e895b5c18fdc51a10b284cfcbc749f32e3ed49e781746f722aa004034":[`agent-version-22`,`1571750d60d036d5b09e53c9d062396551d72f79642ee52ae104e9213da8592c`,[0,2,3,4,5,6,64,65,9,10,66,67,13,14,68,16,69,18,19,20,21,22,23,26,70,80,71,81,31,74,33,75,35,37,38,40,42,43,44,45,46,47,83,84,82,51,52,53,54,55,56,77,78,79,62],[]],"7a86199e451ad7b1dcd2101f33a77e2bd7ef968d9bdaab81350e676a70697bdd":[`agent-version-23`,`4cd5cf45ce55fd199d3025021381ad10187c3a5db5340aec56aa108c5a315611`,[0,2,3,4,5,6,64,65,9,10,11,67,13,14,85,16,69,18,19,20,21,22,23,26,70,80,71,81,31,74,33,75,35,37,38,40,42,43,44,45,46,47,48,49,82,51,52,53,54,55,56,77,78,86,62],[]],d9e239f90216d6930dd4b7d9a287a41833567dd09821ada23ef0ef994c0e0300:[`agent-version-24`,`7ba969c7ed61eb3596c809150d7c46676bfb3d8310052ca5f07141762b345e9b`,[0,2,3,4,5,6,64,65,9,10,11,67,13,14,85,16,69,18,19,20,21,22,23,25,26,70,80,71,87,31,74,33,75,35,37,38,40,42,43,44,45,46,47,48,49,82,51,52,53,54,55,56,77,78,86,62],[]],a5b48bcefb6785bf44a9ef3e546cecc71bd6cd015e9bb97737d91c782fb956d4:[`agent-version-25`,`f4118fc6b09e2d36542335eec66c82e9846b7f50e69e56076814dea6e1244aeb`,[0,2,3,4,5,6,64,65,9,10,11,67,13,14,85,16,69,18,19,20,21,22,23,25,26,70,28,71,88,31,74,33,75,35,37,38,40,42,43,44,45,46,47,48,49,76,51,52,53,54,55,56,77,78,86,62],[]],dcbdcf6dba5e0a8ead25b46d44f6345f25fe93cf7691ce2d4d8ffd9d668feab7:[`agent-version-26`,`86dbc086643d83045d9397da12e5e7a5d197b08a10a8aea4942ee7473f03d9ee`,[0,2,3,4,5,6,89,65,9,10,11,67,13,14,85,16,69,18,19,20,21,22,23,25,26,70,28,71,90,31,74,33,75,35,37,38,40,42,43,44,45,46,47,48,49,76,51,52,53,54,55,56,77,78,91,62],[]],f21d6830ad6645d3ee1b31f2f2111a37665ec801965ee9f58fa04784a3827d2b:[`agent-version-27`,`40d0b84e2467b65ff57c4e8171af1a6b0cc54e0e1b5602b6abbe53fc8c10e151`,[0,2,3,4,5,6,7,65,9,10,11,67,13,14,85,16,69,18,19,20,21,22,23,25,26,70,28,71,90,31,74,33,75,35,37,38,40,42,43,44,45,46,47,48,49,76,51,52,53,54,55,56,77,78,91,62],[]],"2e6012ce5fe242fb9a52243ceb719f89d32393c9c1852a136ff11be972cab93d":[`agent-version-28`,`a48c6c4d7bc63bb0c14eb2010893f31aa216e4a0ee135e40c81598a39c64b61f`,[0,2,3,4,5,6,7,65,9,10,11,12,13,14,85,16,69,18,19,20,21,22,23,25,26,70,28,71,90,31,74,33,75,35,37,38,40,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,77,60,91,62],[]],"5049abae49f3f4a3a4684df9b58112376d777bf78d833c2b1007198c3782c96d":[`agent-version-29`,`ede47c9558c7c22dfd89ed56f0bc28a9d22e512aa69af0ae3acacc989337dc0e`,[0,2,3,4,5,6,7,65,9,10,11,12,13,14,85,16,69,18,19,20,21,22,23,25,26,70,28,71,92,31,74,33,34,35,37,38,40,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,77,60,91,62],[]],"8da55c8ca314b74685554a9109b25a665f21f98ef52a4aa8bc26bb9131642edd":[`agent-version-30`,`afa4044fdeabdb3042002c27a39be73d1f2edf8c4135515266cf6613adc7f0ba`,[0,2,3,4,5,6,7,65,9,10,11,12,13,14,85,16,69,18,19,20,21,22,23,25,26,70,28,71,92,31,74,33,34,35,37,38,40,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,59,60,91,62],[]],"6da9f6386d18e91c1b7f7205a1c5086f59faf5c0fc40787e51ba67841951160b":[`agent-version-31`,`4ac0d88399760668d6021213299ff6897bcfd672d2373d5c47b6f0afa31e04a1`,[0,2,3,4,5,6,7,65,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,25,26,70,28,71,92,31,74,33,34,35,37,38,40,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,59,60,91,62],[]],"4a2f8ae4128b7c3ddb67b6df934c3fa19ac011fa926c2a7949b2e56c633f2d27":[`agent-version-37`,`08f828422ad38a4ad92a46abdd793fd45ce6c9e09e72d83177130079588ea41e`,[0,2,3,4,5,6,7,65,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,25,26,70,28,71,92,31,74,33,34,35,37,38,39,40,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,59,60,91,62],[]],"72b01d5e94598e5c1ccd20ee954d9ec54ff9e3ce8c68a50174067c1457aa64f6":[`agent-version-39`,`4a73468ea8dc4b374449c5a8455df0b5b161d9028d4e8a925763d6805dee8664`,[0,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,25,26,27,28,71,92,31,74,33,34,35,37,38,39,40,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,59,60,61,62],[]],"97727e893e516799f12a6e55a8f80625f4a43c6c57945ce4abc072f402b97681":[`agent-version-40`,`d84ecca0d1e44048fac7058389b356bb26e83c05c99631f5f2cbf5d442cf04f4`,[0,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,71,92,31,74,33,34,35,37,38,39,40,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,59,60,61,62],[]],"27b00871dc3870e77649d52497138f4d512327ded52c40d3fbe98b5c8dd4d47e":[`agent-version-41`,`6b80dff64cad8216687329ec4a9685348b511986ca622623406f44a8164b118b`,[0,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,71,92,31,74,33,34,35,36,37,38,39,40,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,59,60,61,62],[]],"0147fac4fdd66d6b5f31e7a2afdb68464fd6df9ff30bd6f98cd7050311e8f565":[`agent-version-42`,`8e70873f6fddd58ffc765c3786c293164dfe8ad7754ae73272875acbae360fc7`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,71,92,31,74,33,34,35,36,37,38,39,40,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,59,60,61,62],[]],"05d179dc3c36336021997164646ceba8faa9dcac6402cc9418684a051eac6c34":[`agent-version-43`,`ae963123e7fcc3059134c666528fae3f891d1adcf3d6d34688e75a04b2e77467`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,71,92,31,32,33,34,35,36,37,38,39,40,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,59,60,61,62],[]],"10dfb01067245546dd9e2477cfe6688fd07d9696eeeb90db39705137a9ffb01a":[`agent-version-44`,`b4be28f55b8e808c5f673000b7477f24cf0b5a8da1867ed40c1a19bf42f80910`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,92,31,32,33,34,35,36,37,38,39,40,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,59,60,61,62],[]],d58020373cb9e9a0ef0baf5191edeea0fb6440d88997149c1d05c45a3dc649db:[`agent-version-45`,`57b5370fb5d03d95b1bdfb80e33fab0ae9deb514f6a1fd84c6e6d10c1bac1a46`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,63,31,32,33,34,35,36,37,38,39,40,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,59,60,61,62],[]],c4c8aa35847fe2ef539c834d76f53e768d7b67598e5f92f73d8117ca274aa7bd:[`agent-v14-core`,`14b30834a4c01ee92da4b3390aebbd49d9a8f4d0fb3a40fb517b8093ffb11c76`,[0,2,3,6,64,65,9,10,66,67,13,14,68,16,69,18,19,20,21,23,26,70,28,72,73,74,37,38,40,42,43,44,45,46,47,49,76,51,52,53,54,55,56,77,78,79,62],[]],aca181a3ea4d5a94d263653e1b75d2327bd449673d631e9d22c6cb9fe25e40ea:[`agent-v14-session-sharing`,`dcd6c30e5c80fa6647cf4b3257fc0c5a6e3440c20333797263b813add4f43fa2`,[71],[]],be5d39d4389597fcfe2942f51a97d5b1f4e0aa1d6b184677e6abcedc162a2cf0:[`agent-v14-additive`,`08e596f53eef1390bb3048a8c3807ea2413fde157899e0feb314aeebeb26e132`,[75,35],[]],"9b07b30dc725415736f5873babff2b98a1e8bf40e0afbf4eb8cf3d3cf700dc0b":[`agent-v14-board`,`535e952ff0024800a42260733be4f1ab5095d5f7578d78555e351c3c336b4f5a`,[4,5],[]],"83673559dc6bba9fdf13d5a9131b030103935b04d7c81620b0a67f43cb49f970":[`agent-progress-card`,`cbda56cf07f5a79268f761f3c0478fd5c3a6ddefde2cb72a933d9eef110a17a1`,[33],[]],fdc21b6dc361c491311c11d91fbda296535a9c34dd20f0ab03b949b8a698ded0:[`agent-retired-state-leases`,`6117e088b6b48fe1007de8ef29868981f820404cc3be99040c2bcd899902b7cc`,[93],[]],c45b82b3c3aa8ecc3b2cc09dcf38bd568edfa8305f54b5bb959c975a55571ece:[`agent-legacy-participants`,`30851780a54c5bd9b7bd3be1f420fc2b3e61839901e1a726e6cb24a10f8d4276`,[73],[]],"6ce6f0ae658b1b77759d335e07e75d9371e27363c998bbf9b0e5fc5a132bc4cb":[`agent-deployed-fts-rows`,`81df0b00eeb5ae756a6acce81b099c432f6127233d47582dd60ca32eed304768`,[83],[]],"0e9e5f47efa71d187ed505aee8d1e423865a5de8df5387a15759194561307e72":[`agent-legacy-transcript-events`,`6e5d060cc60439ef893bf9bcf395552be213733a1021f82d9ea1173e6103ed2e`,[79],[]]};Object.assign(X,{"067f95cffb76737d9084b726b640bc79b266b19279e6b1a3d2322d0e298c6ab6":X.c4c8aa35847fe2ef539c834d76f53e768d7b67598e5f92f73d8117ca274aa7bd,"0d8863d033ed867b9e5410fbf5653fff5668cde5bc9933efdc54a948ef28b3a7":X[`6570ff583668649a1303f36b4e4ac75a44a693105b176b40a0c37107ef0cc457`],"17cbb50319db12e22248e0397cb068ce670687a96328f502ce3577e4798ae299":X.a5b48bcefb6785bf44a9ef3e546cecc71bd6cd015e9bb97737d91c782fb956d4,"227fcd299f5dfd3012abd0f110cd028ba6add9155bc74e2e558aadeae2761349":X.f21d6830ad6645d3ee1b31f2f2111a37665ec801965ee9f58fa04784a3827d2b,"4000b93c887a95d954a139e5d78b74e06586e65f8e9dda9d8ffab73b61ee5568":X[`97727e893e516799f12a6e55a8f80625f4a43c6c57945ce4abc072f402b97681`],"57f4523156caf6b8446afbd95e0fede01f1c917771242cd05c61c1b48b7e157e":X[`6da9f6386d18e91c1b7f7205a1c5086f59faf5c0fc40787e51ba67841951160b`],"65c1c5835f052dc3b3373ed6ed87208f621976af44b26eda7edcf656f3ca4d55":X.d58020373cb9e9a0ef0baf5191edeea0fb6440d88997149c1d05c45a3dc649db,"789a67b22bc47d0b58acb19a6041b3ba55bd68c7e7271a4043573739edae02d1":X[`0916a07e895b5c18fdc51a10b284cfcbc749f32e3ed49e781746f722aa004034`],"7a92498057481f996a0c0716dd078ea69694645fbdb3a011dadaee411478b7ad":X[`15848a5049abe56d3b4ab539e5be33ccc5e4743735e9383d2b5d53025f88100c`],"8b4399730f3a96d1450de6aa72b44698a4acef4d9a04d1199556ffec719e3007":X[`10dfb01067245546dd9e2477cfe6688fd07d9696eeeb90db39705137a9ffb01a`],"91916d079ab20e9e5fd2380d0ec99561d144fed2d0eeca7324d370f295a7205a":X[`27b00871dc3870e77649d52497138f4d512327ded52c40d3fbe98b5c8dd4d47e`],"987c7895f0acfaa27bdd4af5532a6a9d7364cbbefe8fe63fa9775b9520b25f85":X[`7ebaaf559f5e5b6a80710034d5cc0926fd66ac6b4880623caeed5b9358170de4`],"9b51fb6f3b7692ed5b1d114c9123184aacb35d5c8450f896b5d289fd46f0ae60":X.d9e239f90216d6930dd4b7d9a287a41833567dd09821ada23ef0ef994c0e0300,"9ffa671518cafee606f88dd17bfdfa9792d9deece5f6773e3cae4de2c10fc84b":X[`4a2f8ae4128b7c3ddb67b6df934c3fa19ac011fa926c2a7949b2e56c633f2d27`],a67326c9ddb50583c3b76b9854324d6a42a4d94b87b6aa2285cefb42a9ff1f27:X[`72b01d5e94598e5c1ccd20ee954d9ec54ff9e3ce8c68a50174067c1457aa64f6`],abf65b8c18ccb84f0e65b8e4faa6fef6abc23b6bab5e93086339f640d2146082:X[`5049abae49f3f4a3a4684df9b58112376d777bf78d833c2b1007198c3782c96d`],afcfcf93ca60eab84c0b9c33cd6d8d342d42ad526e10371f9f43a3d201a5a28e:X[`0147fac4fdd66d6b5f31e7a2afdb68464fd6df9ff30bd6f98cd7050311e8f565`],b2e17ebad450773253e5dddaeb87e6baef26b1c20a48982ed9df7ffea4210511:X[`2e6012ce5fe242fb9a52243ceb719f89d32393c9c1852a136ff11be972cab93d`],c4271ef24258ea0af60ecb090554a6f2c58b3ac00ae648e0a7273f9ba080341e:X[`146736279e29349e4d874d630dc83f13fb4d1e342227e41eba2ac6eed4baaba4`],dbab54723ad6be5e0146085df0789ef92d03b867c53bed915d804fb4c60b3068:X[`8da55c8ca314b74685554a9109b25a665f21f98ef52a4aa8bc26bb9131642edd`],dbfb977f921cbd823f4c51fd2d33f1d5bca0d09e35dfaf3f148b0ac6e11a38cb:X[`05d179dc3c36336021997164646ceba8faa9dcac6402cc9418684a051eac6c34`],dd91f9df477a6b80f156003269b951f0d4e55d62e6dec37ad23dc909ed61f71f:X[`7a86199e451ad7b1dcd2101f33a77e2bd7ef968d9bdaab81350e676a70697bdd`],ff21eb3fb5a5836d520af3ea0777944cbcfa61aff52a64d0726a4d6b527823c3:X.dcbdcf6dba5e0a8ead25b46d44f6345f25fe93cf7691ce2d4d8ffd9d668feab7});const Z={e4134ed49314caa8d8277aeaa50edba5efe56f95348a880798e470a9be49c0a0:[`state`,`f93728592ea83e9e2b87696a9bad31c3386a883c8b3c30d7bb17290b687dadba`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136],[]],"2a7d68baf25dfc618ccb620f8dcaa8472ee174fcf7c32f12871fc20819f5eb6e":[`state-before-v42`,`7a4399c606e418bb17af843db5b194b016efe86e66900c9d20c3e4d591854838`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,89,90,91,92,93,94,95,96,97,98,99,100,102,103,137,105,106,107,108,109,110,111,112,113,114,115,116,118,119,120,121,122,123,138,125,126,127,128,129,130,131,132,133,134,135,136],[]],ed1810789af16baffda7e9e98c391802ade5aa4b48aef3df006163fb9c442c4f:[`state-before-v41`,`685cc87a6a367954ee95acecd4646d346e35f2b1048e55de7b66d4dc700f1e5b`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,139,76,77,78,79,80,81,82,83,84,85,86,87,89,90,91,92,93,94,95,96,97,98,99,100,102,103,137,105,106,107,108,109,110,111,112,113,114,115,116,118,119,120,121,122,123,138,125,126,127,128,129,130,131,132,133,134,135,136],[]],e44e7564e8369cd12ac29b4d1e5e38dfdbd86041fa31f7d6590f1a92988b8e8b:[`state-before-v40`,`716519c2f5c5484e7061362cd55dc40f25c44fc55598446763c74152b11e4fc6`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,139,76,77,78,79,80,81,82,83,84,85,86,87,89,90,91,92,93,94,95,96,97,98,99,100,102,103,137,105,106,107,108,109,110,111,112,113,114,115,116,118,119,120,140,122,123,138,125,126,127,128,129,130,131,132,141,134,135,136],[]],"57a8b7450590bd6b7fc1db13edb2f5a1d84842a64af7d1a3c16b719a8d39679c":[`state-before-v39`,`5e03dab2bf0ab007cdf397cb1e498ff89deb3dbb1bb0429acbe9a45b6e22e509`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,139,76,77,78,79,80,81,82,83,84,85,86,87,89,90,91,92,93,94,95,96,97,98,99,100,102,103,137,105,106,107,108,109,110,111,112,113,114,115,116,118,119,120,142,122,123,138,125,126,127,128,129,130,131,132,141,134,135,136],[]],"506ee42b3dcede2fc0b14dae8870f0cff4a509dd865a649fe396a9a184af779c":[`state-before-v38`,`a06d8d965a4799d247b9237439e304fb41eb841ca4ab48c5f347e242e979daa4`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,139,76,77,78,79,80,81,82,83,84,85,86,87,143,90,91,92,93,94,95,96,97,98,99,100,102,103,137,105,106,107,108,109,110,111,112,113,114,115,116,118,119,120,142,122,123,138,125,126,127,128,144,130,131,132,141,134,135,136],[]],"89a05c6c4992cab2cbc9ca23a6a1f74a0219a9c551b61c8cf437b590e7026e7d":[`state-before-v37`,`02c02530dcbfa94282fc7513c2035c144e1da111c571bd677c3fad2feac6aaf5`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,139,76,77,78,79,80,81,82,83,84,85,86,87,143,90,91,92,93,94,95,96,97,98,99,100,102,103,137,105,106,107,108,109,110,111,112,113,114,115,116,118,119,120,145,122,123,138,125,126,127,128,144,130,131,132,141,134,135,136],[]],"6359a87526a3c6164f5a82775d661406ad0a6a4a7c538bded940b2137daffb00":[`state-before-v36`,`220f897975cabddbbcb199e7cb86bc899e9edb48336439031012ce40d5766b9f`,[0,1,2,3,4,5,146,7,8,9,10,11,12,13,14,15,16,17,147,148,149,150,151,18,19,20,21,22,23,24,25,26,27,28,29,30,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,139,76,77,78,79,80,81,82,83,84,85,86,87,143,90,91,92,93,94,95,96,97,98,99,100,102,103,137,105,106,112,113,114,115,116,118,119,120,145,122,123,138,125,126,127,128,144,130,131,132,141,134,135,136],[]],c81c3c65090c450388d15290eca3fae4748332608c630a1076193b25ff2f464f:[`state-before-v35`,`be6695458a7627c186add059bcf2639b5e9e9ddcd8dc53746b440f1ba77a5780`,[0,1,2,3,4,5,146,7,8,9,10,11,12,13,14,15,16,17,147,148,149,150,151,18,19,20,21,22,23,24,25,26,27,28,29,30,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,152,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,139,76,77,78,79,80,81,82,83,84,85,86,87,143,90,91,92,93,94,95,96,97,98,99,100,102,103,137,105,106,112,113,114,115,116,118,119,120,145,122,123,138,125,126,127,128,144,130,131,132,141,134,135,136],[]],"3fe364b71f982203ac538e97f3187b8c26fd094c736fb85c874b4462e9ce36fa":[`state-before-v31`,`89d5364b8c63458f600bdc0b7b30e85eefbcdc71ba09a388dc475bb5ffd404be`,[0,1,2,3,4,5,146,7,8,9,10,11,12,13,14,15,16,17,147,148,149,150,151,18,19,20,21,22,23,24,25,26,27,28,29,30,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,153,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,139,76,77,78,79,80,81,82,83,84,85,86,87,143,90,91,92,93,94,95,96,97,98,99,100,102,103,137,105,106,112,113,114,115,116,118,119,120,145,122,123,138,125,126,127,128,144,130,131,132,141,134,135,136],[]],a7a032c3737da1bb2c59f517df10bce62e72bdc7332e5a98bf2d3a4a7df23188:[`state-before-v27`,`4d4752c9096151b2d9ac9f843259470d34109ec410b962b9203c5d5192f0abbe`,[154,1,2,3,4,5,146,7,8,9,10,11,12,13,14,15,16,17,147,148,149,150,151,18,19,20,21,22,23,24,25,26,27,28,29,30,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,153,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,139,76,77,78,79,80,81,82,83,84,85,86,87,143,90,91,92,93,94,95,96,97,98,99,155,102,156,137,105,106,112,113,114,115,116,118,119,120,145,122,123,138,125,126,127,128,144,130,131,132,141,134,135,136],[]],f277b19fa8c6068204ce6f6612bbb78004d61f88aeede1e2e8794e60a6eef855:[`state-before-v26`,`153fc4e2e4248b6fb0b9f0d1a936730da53b1ac5f80bfda2d5d4978382cf87ad`,[154,1,2,3,4,5,146,7,8,9,10,11,12,13,14,15,16,17,147,148,149,150,151,18,19,20,21,22,23,24,25,26,27,28,29,30,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,153,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,139,76,77,78,79,80,81,82,83,84,85,86,87,143,90,157,92,93,94,95,96,97,98,99,155,102,156,137,105,106,112,113,114,115,116,118,119,120,145,122,123,138,125,126,127,128,144,130,131,132,141,134,135,136],[]],cd6b08a33184143e66a7f38ee5d49e228caee5b1040090de7edd6ca183554a10:[`state-before-web-push-openclaw-id-grants`,`0abf056aaa4e4ad260e9aa879394900bce48248ea7b7104e549070f95c569cae`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136],[]],"0168e484b2d18e290b58498c39e26e624319ce1ebb0fc836c837d68b7cbd2baf":[`state-before-subagent-maintenance-protected-with-web-push-grants`,`af95a4ee8fab405cd0db0add5f5e9c1b505e959bf7d0b4bc3f11cd1b42dd7e92`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,137,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136],[]],cea220dcaeaf7187a6040c5ce5782e5b8bfa1dad4e0b10ba56820ebb7713cbac:[`state-before-subagent-maintenance-protected`,`b89dc7d7a8a22b9a4d1302cb88b25956f8140c5d3f8cbd411b7ed4f94c2338fc`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,137,105,106,107,108,109,110,111,112,113,114,115,116,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136],[]],"520ae6e7e7fa9e21419c2825b958c185a6e9dde38d7c5c50256ebc1ec9d2fbb0":[`state-before-session-inbox`,`86e7c9a00dde7ed65f4b8b27b24d603593e584a9165bf2035f0c9f162b0a9b75`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,137,105,106,107,108,109,110,111,112,113,114,115,116,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136],[]],"96f2582e5427b31f774d7932d28d628bfcbc6b1f569e2e50c21987e68fda73b6":[`state-before-workshop-activity`,`42b7b1a16a6ac6f19bf76c64c10e9070176538ccb88a5afe697eabfd478f02d5`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,89,90,91,92,93,94,95,96,97,98,99,100,102,103,137,105,106,107,108,109,110,111,112,113,114,115,116,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136],[]],f2c7380d7920a728eb8946ca1c2508609e2118ded7ba71ea225a27a578e91153:[`state-before-provision-source`,`65ab29899ed0d4d821be154749cbf12b3deb5fda9006742dcc8513fc24e8726e`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,139,76,77,78,79,80,81,82,83,84,85,86,87,89,90,91,92,93,94,95,96,97,98,99,100,102,103,137,105,106,107,108,109,110,111,112,113,114,115,116,118,119,120,140,122,123,138,125,126,127,128,129,130,131,132,133,134,135,136],[]],"0a6b5cc8c0cf21d65ec8cf1f13bb0a370e4652dc20fa7ebc4f1d51ef05726aab":[`state-before-bootstrap-deferred`,`70b4fd11db71810de8ee5166356977770b88edce037b477b3795972a1af93209`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,139,76,77,78,79,80,81,82,83,84,85,86,87,89,90,91,92,93,94,95,96,97,98,99,100,102,103,137,105,106,107,108,109,110,111,112,113,114,115,116,118,119,120,140,122,123,138,125,126,127,128,129,130,131,132,141,134,135,136],[]],"54911300fd4efbb44a652d781badc61c60be05619fba7bd6a64b1d1bc2121a81":[`fragment-local_workspace_projections`,`39ab9e54cafe71df0cfcd6b83585693118657dd954cce42b24093e1c4779b497`,[50,51,52,53],[]],f0e11a6fff0a4b79b69a28a0f2ec4694fa1ee88672cac3b7338bc0a3bb9f8d19:[`state-feature-local_workspace_projections`,`39ab9e54cafe71df0cfcd6b83585693118657dd954cce42b24093e1c4779b497`,[50,51,52,53],[]],e119e5203e18e9fba13d43368408775eca1d809807579a697482ab2b7011e840:[`state-feature-local_workspace_manifest_nodes`,`8db5abfb2c2f4c380c80647305b1e4bb5e6af7ac2fec71205a52a97d86835291`,[50],[]],"3142caa54d9bd7d285b37ed3338ed9f4307ad3b32469bd88deecb8725301861e":[`state-feature-local_workspace_tree_packs`,`a63984593fd118417812466c9ee0c189fd7d819401af1943a6f9c11730c47d87`,[53],[]],e95059f2306c8231ee92ef3d76dfcb434a80885f08cbf39380f88a287f98bade:[`state-feature-local_workspace_source_path_sets`,`ead9623df4d41d649f8e4af2351694db5bc8c4e70edb7d2322ba76c11d0dfddb`,[52],[]],"36068b47e27aab9b61cf1aea426a6f672f0df0a400742986a9702aefe4e59b62":[`fragment-user_profiles`,`268e6f3b53eb2048a3edf527da424f8df229a01166befc8137ea94dbb560227e`,[158,115,159],[]],"32c6bd4761fb7fe2552682e59be500de106e7ec1f03ef8bff2562be2dc18bcf0":[`state-feature-user_profiles`,`2c2611b7d0c64f467494ae3922f763dee7fc023a5ee6b92d5821639b18e825aa`,[158,160,159],[]],"9eaae0feb245733106045a2c6766d2a2a729a9bdb22b98ec4434c09d76663264":[`state-feature-user_profile_emails`,`202fadb0df4fc5da385edddbda27e96126d0d7a2db6a63375fa506221163a4fb`,[161],[]],"401134c11b287b7ab07003edaf8dab40793734c298bbb87ec9ce75d638c07894":[`state-feature-user_profile_identities`,`3a24e89bd446dffbef50b7bd4b87288abc6eb470c290eaabcb1761fbe5244c06`,[160],[]],"9802b7408123ef40f58840979174bcc1b0e362d3940af84275f323bcb6073452":[`fragment-skill_library_entries`,`c04324d292a056ed135e3b5fad5ddf61bd7fa1bfc44ec905aa32cc220956bf8d`,[94,95,96,97],[]],"798e6192482247c1ea60a84899d752419b2e0d1906779cd91ee25a7483572248":[`state-feature-skill_library_entries`,`c04324d292a056ed135e3b5fad5ddf61bd7fa1bfc44ec905aa32cc220956bf8d`,[94,95,96,97],[]],"43645abd05379894c2982bcd88b8dff0cd6c9802e5bf2ab6cc54af87a7e6a37d":[`state-feature-skill_library_revisions`,`533218405c3e483d687da824cf15f9ebcb76ba69675946e95c134702dc199890`,[96],[]],ea1b1fb7d6d8256ec58bc7c28541312c1a543e88bf9ed7e4366791ea243d8ec0:[`state-feature-skill_library_events`,`e5269a0f2846007c0b3eef62963979fa7a2cdd01ced20906ec4ac407ace66c03`,[95],[]],"31318a62bdb75dccad514a02adde07df11d26b756f51d1d50d0e6b19d399b26e":[`state-feature-skill_library_uploads`,`ba066e91b42e768b5f705703783cce87eb90fac71a37cad9dfdf308a19ccceb6`,[97],[]],ed3d9e7b13809b3a9b91d48d63816b26354681d727b96e39496d02c775343e1f:[`fragment-operator_approval_standing_grants`,`9d40e9ae6add075aa675521e2664951448cb3c7f360694614c0e39db256ed7fa`,[73,74],[]],be37db3a4634164c401b2d8e5ac3c2d712cd9eb973e3f2b39daa578adedff0ae:[`state-feature-operator_approval_standing_grants`,`9d40e9ae6add075aa675521e2664951448cb3c7f360694614c0e39db256ed7fa`,[73,74],[]],e23a5880a289da464471db5cfff10b9a6962b4d52c99260a3e366746c023de76:[`state-feature-operator_approval_standing_grant_generations`,`0d525f0400a30f0582698e91e78f63063c08a8c06b3bcfe624dbd2f2fbe7834c`,[73],[]],"7b8bf2fd3ae786c589bf138b32270450c1a2582bcb9a825c1eaf7fb3a7bcea06":[`fragment-worker_environment_session_attachments`,`b95d7054311f0f2d1e0885104c66ff243dfe4f68b84ed2d814ae68e748574417`,[162],[]],"32cc45ee15a4c4dd21d3ebeb9c259fe465085ed35ee781e611f293af5bbda189":[`fragment-durable_background_processes`,`a12b3e39e6d9ed28b9aea95a15a7a60f4c9615ad48d323de7a52560475c62ea4`,[36],[]],"6496f80e29da252472af802873996fc3cd761f245f4dcf6fefb1c7aee38e720b":[`fragment-sandbox_persistent_execs`,`f885f117e199277aa5c23a9095f55e742797249d13e2f4e4df8fbef1daba399d`,[83],[]],"156673e9396f27223073abdbbd2e13269bd7f45f577ed6aff00e017ab232d940":[`state-feature-sandbox_persistent_execs`,`026ac7355b83187c8f7eef5cbd48ab36ba7de1b4fe40413ee1168ebff6c2d67a`,[163],[]],"61e308c5a715e5ee5ff29b65a31d2e7ccd039498494d9afe120129f62f86b764":[`fragment-user_background_images`,`1da03995969350f59b3f8a64d9144b781d467e6ea75f70d5abcd6e18734678e1`,[113],[]],b36f4fc0be0d53e48e207f50a3cba34df76c4028a2d85201f7b262b1c7a4c2ab:[`fragment-update_runs`,`7a03cbf22978be3aa41cb030aadff21440667a0035fd3a9795492c10f89b1a55`,[112],[]],c3db4ffcf4092146e5d923b60516a00a8db41825f8bffb138b848195576b987b:[`state-feature-update_runs`,`4caad814f837565106a1a17b982bf4ff004bbdba00a6ff05a3b9c5ef2e5a5945`,[164],[]],a0323917d8786f2e6cbc3470d86c2a4e123103b84a5dc95d59bbf20759b8ab4c:[`fragment-session_repository_workspaces`,`51ee403217b5a9bff65b4d3b93a571f8fbeb60a7b2935860db7e21e7959e7833`,[89],[]],d62b52a34e2626a7983ae5c48268f04567e93170457e63502b7096486a6ce9f7:[`fragment-github_repository_publication_requests`,`1ae034bde6e00a9b919bcbb987df8aebc5856ab6f4c979743355ecb682418a99`,[49],[]],"6d205ed705fcf89e34e2679f192b2dd50e4cbcb9b06b473c3e81dd48c8811102":[`state-feature-github_repository_publication_requests`,`bc5c46f3cc22c0572b25d10344108465509d7189e1d51b0f6fa335b1d86497cf`,[165],[]],"079ee34fc1ed4ca27e807b01c7456deceacc57fead388917ff1b275b5047ab06":[`fragment-github_publication_session_lifecycles`,`755e9a26722c11b5edd9d4f6bf270bfdc706428593de4216c311f85fad0a8e69`,[48],[]],fc4d434c6c76c4e5c5b1fb9c54ebe7e98a395fea6370ada7ac4767ad755051ac:[`fragment-github_personal_publication_requests`,`eda486fc6d1c12adfe86012cfa6d0f6afb64906b1d4c75e3785bda082281a4e1`,[46],[]],"8a4a42e9e8549a0f2e73b33b4031673e2e939624d95586693bc2ac43742bf30f":[`state-feature-github_personal_publication_requests`,`aeb05b8ff41f64e5bab165feac6f1abcdb6dfefc2a5bfbbe88e34861cc40922e`,[166],[]],"0f3d662483be17f95f492157a8ba28b163afab9c52429ab6ff277ebe8b0a27fd":[`fragment-cron_job_runtime_authorities`,`ebce08da69716c0011c0db38decb38e5eaa0069c6f8360e85afdec8c624a360e`,[22],[]],e16c741ca5371718cf7d95114ee1043ad33db04c470f268ccbe3130f699998d9:[`fragment-cron_run_trigger_state_retirements`,`0e85a9fecddeef5129569f503fb32cc0d94e9c98877286be10e15eb657e682bb`,[26],[]],"632466e72325a428d8b4c4dfa1b7a14be9f57236bee791e9412ea07b24fca254":[`fragment-execution_identity_contexts`,`15be6a7de30d2ecb9b15fed1eb13dd65da858f1eb378e95f737f14241c11b3d9`,[39],[]],"7683ab1fd0bccb8e29499c3b6df0070d9cc7cd6249c8c103d654b015ce309417":[`state-feature-execution_identity_contexts`,`2dc283d04b315fd0199a9e13653edb03c8614d12be2ca6f005c7e110aab62d2a`,[167],[]],b796607c50ccb0e85abdec5d76b88b8076596077afe71e238b7831edd061f9e8:[`fragment-mcp_oauth_pending_authorizations`,`39eae7dacb98a3cc36bd7598c4e416fc3f180c95aa78b7fd5a1f11afecf2d5b9`,[56],[]],"15f660904a6ff5b2e08b57e7e1979ae85d7476426da0e6aa8fc35a013d557501":[`fragment-node_worker_launch_containers`,`bae513184057ef120b3b7ff1f08fc0affa1293461353ac060f1c0148346225f5`,[66],[]],"2703e870e99174d91597e44b5619574373f3da7030c4cd9907a8ac341f00802f":[`fragment-node_worker_launch_boots`,`ce110d8dd52daad838b24137dc43979dafe784dd08348e09482093f47dd5d98b`,[64],[]],"7c1c6d4fbba2f48e6ad4003bbc7d22b3b543034a8c2456fc542d2dac90c46aad":[`fragment-node_worker_launch_cleanup`,`d45196104873c5924d0fddabdce7a4f08b8fab2c68880492de968c978ef031c8`,[65],[]],"16bb8bbf8eb97d4a3895c031f758ca37106c072cd78e18b99e4f68463679c153":[`fragment-node_worker_launch_process_scopes`,`d9ce1d80156505cb99854d410b48f37b0cf82d0259417bd3c64e1ff91d5b05b2`,[67],[]],b6d0283d081e77179a54f4e54847168156095e3ec4a487d17feea8dfe26a1626:[`fragment-node_worker_launches`,`cac88014114f03cee09470505617bc58f893efc072306d0b4c6fb48e259fb17c`,[68],[]],"5dc1cf9bb59834e9497e191514c7bfb850e062f7744047c7a4289516b4b0e214":[`state-feature-node_worker_launches`,`f07514c3996f79e89f46d771b58859826342f72a12f024b29726a82f6481d6f9`,[168],[]],"5e238c5c57f8e1bfc2d5fc91ad2a4ad3ae421ca1f36a84f973a8299f99ee7015":[`fragment-node_worker_prepared_workspaces`,`1ab2c378547ad29580b84dcebbc4ed9c99008c8a242446cdad0553a24bf06eec`,[69],[]],"865397a51b0e47eda5349293c3fc590226718cdad61afe420c578ab3ec786732":[`fragment-node_worker_turns`,`cb3eaac1dc2492905a55c037ba7c09748bbdbc9c6a13cbb92e3cbec80c94f5d6`,[70],[]],"64cf0d044c7dede24d58a370a2f52cf19616efc9523343a698f7127c4d187f1d":[`state-feature-node_worker_turns`,`d1d9be01c96d9dd47e4e23d0099074f561aedb976de062622daffd173443c17d`,[169],[]],eee176fa30fb315a218b50f12be8d9e4e5561441d59250cf7029aac4edd9eb38:[`fragment-operator_approval_execution_identities`,`0f2bc5e4d656eda1ad36b778905e7e55f8685c0b41a68883f6e9fb1b838a874c`,[72],[]],"57562a3e6f834f876e5c03711f50dc514c8bdd432a87f1f54cbac2901642d5d4":[`fragment-web_push_approval_deliveries`,`f11526f4044590884acc313f8a8fb921ce93fb2372e2e64a635989af93d3012e`,[116],[]],"74b05c720f6b4a8ff88824c9843816992d5233b93ccd85bea66c2fbd2a3480c5":[`state-feature-web_push_approval_deliveries`,`92bd2e9265be63167980a22960aa201502864ec59e283821ad3eab6e765744ce`,[170],[]],d883092c95d7fc8c8ea697f8ade4ded8f571978f1ae42b81699e1f62ee26d9eb:[`fragment-web_push_subscription_openclaw_id_grants`,`b9ab6dc9217ff94b03a07843c807fd44c35552645d5392802245df3d5c4cb522`,[117],[]],"0b710f9ea230c2d23182de151edebc06dfb2800ad6207647d27ccb2c900b5d6a":[`fragment-execution_decision_facts`,`251fe6aa9c0c1ef726ab36810df59e644d472757b269b7e6ac36a5b7b1864ccc`,[38],[]],"9cd9f63b1002094a7e0538c52b75f2c8d26664937ff5559f64a004feabe47816":[`state-feature-execution_decision_facts`,`8235ed3d9eb951894768fa49670db7390f7950e96618daded2851a55c2e827ed`,[171],[]],"49e2b7094b1bf25586bc63b3ce3e971873c26584de40bd96654a31b945b3881f":[`fragment-execution_owner_lifecycle_bindings`,`83228457b7900a349a7a60693f5be9fe5ce2b86f8ea3be6bd1b3bcbae9381c73`,[40],[]],c222191b2157eb84fae227b67417210870ff546ce38b799805cd32e63e198bcd:[`fragment-outbound_message_execution_bindings`,`90715ffad8419a713baa7a63aa0d15038b16391bba0c3739bdae7c3196cc5fe5`,[77],[]],f782e56e1dca81426ff88a94a9702580d0c6bdd1a420e8c1741fef3aa7c18b81:[`state-feature-outbound_message_execution_bindings`,`c29af535c3d6cf16bb31a085c7b68d150c132921b51f560495e75dd1f5451f2d`,[172],[]],"733bbcfcce8373ce968a993fc1f4d3f911d0011c8a60833f613f9cdb7de22d9e":[`fragment-outbound_message_progress`,`07938ecb7fa35203a80bf93cb28900b5eb0c35dcf47bfa476b436fd39d881135`,[78],[]],"6e2c6c197a77c179716d6ddead9a7226c49db5e8b69c1775ea8808e5e24cf271":[`state-feature-outbound_message_progress`,`b1fdd16f1d29ceeed6d32e873b0ef54831ad693b4e910c1fe55bc59aa60c4709`,[173],[]],ab3748daca8019e0908cc9906304f50a26cffd9d5e9ea3ba1ea3a759315737cb:[`fragment-agent_provenance`,`da5d017b6840d65ebd1bc234ae3fdf4540bd00256bfc50c599a4195d15066c17`,[6],[]],be11d3e5a672ca34875c1f06cfc6d5d5a1293a7077302a759c12c2c17b2cdcb6:[`fragment-cron_run_receipts`,`593a0b293257e23cf22f14e308c7f75a7032d5f0bdbba0fa3d307f3382e3bd4c`,[25],[]],"41824738e9d17ef8abfa9bda96824ab259ca9e81d3ad647b16b407a6bc4dc28f":[`state-feature-cron_run_receipts`,`1c1c9f4b60d18e51e0db6940a6813c5a7a1a14dffbe38921318e61c295597112`,[174],[]],"8b28fd18dffd5b09fb5a09d8e0d04b2dbf1372081b356131f1df2f4c41895745":[`fragment-config_revision_keys`,`8b416bf248c7702519e58249d29725d42d52a95d8a22084964637f3ed57cae9d`,[21],[]],"443ee39ca023c21d0234f2897e3790e8e9757daf427989b731f97074c5bf28fe":[`fragment-secret_store_entries`,`45f2e66f10baf9470316cb216a91ef6ffa865a2c2f25b181e37f20171348576b`,[86],[]],"10e3ba9552ac35206e3f3d467a44f71602f4b1d3404204836f72106155b5fe6d":[`state-feature-secret_store_entries`,`1eefc2ba0eecf91c8fd96442e750b4e555fb97485569f3bd2bf7205c02466cee`,[175],[]],ecb98cd64bfc2fc0828eaaac59c122a4a9381d752dfdc4166d1fe287e9f1cecb:[`fragment-projects`,`9ac5c2cc1d8a72b975287fe40d1f9cf5929671ee033dd68538315e9770df9f36`,[82],[]],"7b5e9bd4ec7f91f71f2fcea1deaa9058d06f907e460e2d1a2a8fa333bf6942c0":[`fragment-worktree_templates`,`a9481ceaf044b2db824f5df1823d0619c7b9e53310b83a32c4399421cc6a7e18`,[135],[]],"85b0f3fbf9815fa0125a5a823eacebc68306ac4864d89047bb2699611b0044c5":[`fragment-user_preferences`,`24c5cd67b1014eb8ca50a492d93a9b9ec5e5a3b936722c35c7b0768a8b1823e2`,[114],[]],"1f164add8aeb9d28f7c779f88fe40dc7a344e14479fe9a017181151330bca6fd":[`fragment-device_pair_setup_completions`,`3400a6259bccdb3546a778b36215284bd14c9613a1ece543e9deaf3539e3b288`,[30],[]],"54a593978142e9fdd957d9aff2368fd3b9d26702968b4ede856df3a933023139":[`fragment-github_publication_requests`,`81c333517fb89efb345896c6452909c6963d2a049bb8b76a8d8adcb626ad592e`,[47],[]],"4c1eb061476b0ecbfc022fb1bd4c927c7c4b3868f40702507c9911ccd3504b2f":[`state-feature-github_publication_requests`,`0375d1a5a88363e5cd216f3addbf170f8be1098ea8626e0e0f95ebb91768588d`,[176],[]],"1f844843f7e4c042331e07eb663873d85bfb1291db181f98c0834a0d01bbf2e2":[`fragment-device_pairing_join_codes`,`4ada0f17fe210baff80cc7da940a58ef4bd27911312469dd15a3473ef1119ad0`,[32],[]],"5ac69298f3597ee21ed377f802610edbd4e638bc0d0cd5be7b2066f5c9104b1e":[`fragment-device_pairing_browser_requests`,`c65ddfeaf2ea8a7653a6e2d374d86422deb3fccbb4424f456bd8d0901c69b4c7`,[31],[]],ddfc4231357afb56d903eca77fbfebf817ffafa47d491193e6948b5032ccfefe:[`fragment-skill_workshop_changes`,`993cb9d62f11305ca322f0c76e895a37604132572f2f651c635d0d72eb416b85`,[102],[]],d3bf805006eb83550c1d4a662610e8897cd41ce52de6e370424d3f3ed26e3d80:[`state-feature-skill_workshop_changes`,`01b83680a33b4f2e7d46a70f3e122ebe40044b44ff733891a29a340bdcbba3fb`,[177],[]],fea378d50572e161a596a78bae18ba780f128996052bd1721f20c02b75973180:[`fragment-skill_workshop_activity`,`95563c8b91ac607b3f1fafae8b363f6ba005280d3f603b11630390a9b86830ec`,[101],[]],"4ff00d99279d783ad75a7147b4ce2f17e66d41e0e8d680699ae0dea0a214d020":[`fragment-session_inbox`,`d6652fb34ca6a964178215c592ad0b52afbac2ee4ffe5566365ded7479214735`,[88],[]],"5e94e123db67d84c1f3beb53c4a8055dab32cec9b6ff6e480dfeed87069dae0e":[`state-feature-session_inbox`,`7f4094872921a0a64aef24c54dc7c210b77f2d295cd8f3b1693b5175802a3fe8`,[178],[]],"59c7fa24ee5aa93144f936173f6efde68e9d2af33d074d5e208f971d500ac5d3":[`fragment-worker_environment_ssh_fallback_ports`,`18ead5da9eec5f58b75326fdaf9ed55a3d0433facc14dad465add6bd80dff080`,[120],[]],"042dc820f9ee6910c1c9e5dbd9ebb1a11fb9e7daef84c499f677916d665752a1":[`fragment-worker_session_placement_moves`,`8188e7a581a51d08faad38cdf6b07041e2b2e760d17bcfa109df49ec0c83c430`,[123],[]],"6fa6ad6d590a771531c99971e9f3a7c28ae47086dd355c678fc31ae388fec967":[`state-runtime-0-0`,`0cba29062dfdadce5d9066f4a891c56b56308f0a182cf4d666a92f61e8324231`,[0,1,2,3,4,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,104,105,106,107,108,109,110,111,118,119,121,122,124,125,126,127,128,129,130,131,132,133,134,136],[]],"40518d22fda84bc8453c45c1b0815af101fc4d4e66d6fbfa7756c84e6d883294":[`state-runtime-before-web-push-openclaw-id-grants-0-0`,`0cba29062dfdadce5d9066f4a891c56b56308f0a182cf4d666a92f61e8324231`,[0,1,2,3,4,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,104,105,106,107,108,109,110,111,118,119,121,122,124,125,126,127,128,129,130,131,132,133,134,136],[]],"3b8ffd8b2d9dbc7050efd9f683d3de14b76929d0e1aa9e82b08326b7f2961b69":[`state-runtime-before-subagent-maintenance-protected-with-web-push-grants-0-0`,`e4269effe4857bb036cf9700fc55f5a91f4738dd85961aa800922844534bc790`,[0,1,2,3,4,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,137,105,106,107,108,109,110,111,118,119,121,122,124,125,126,127,128,129,130,131,132,133,134,136],[]],abfcb6269a4e33bcd643bf125ff5ba155b379a89c0642e9d5664e3de41eb8a9c:[`state-runtime-before-subagent-maintenance-protected-0-0`,`e4269effe4857bb036cf9700fc55f5a91f4738dd85961aa800922844534bc790`,[0,1,2,3,4,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,137,105,106,107,108,109,110,111,118,119,121,122,124,125,126,127,128,129,130,131,132,133,134,136],[]],"2ac377d0666037e0a2e835fa4734ef2908a0f2c9747f4e8facf21a147250ed90":[`state-runtime-before-session-inbox-0-0`,`e4269effe4857bb036cf9700fc55f5a91f4738dd85961aa800922844534bc790`,[0,1,2,3,4,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,137,105,106,107,108,109,110,111,118,119,121,122,124,125,126,127,128,129,130,131,132,133,134,136],[]],"940522bd2c8a420eee83e7d4a20b47993f7c323ad9b86d15d2d5efd860e73a3d":[`state-runtime-before-workshop-activity-0-0`,`e4269effe4857bb036cf9700fc55f5a91f4738dd85961aa800922844534bc790`,[0,1,2,3,4,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,137,105,106,107,108,109,110,111,118,119,121,122,124,125,126,127,128,129,130,131,132,133,134,136],[]],b96281eec2650d42f652bb57da849747d61276d6edb338b499f8e1f10efdf119:[`state-runtime-before-v42-0-0`,`4f9399cc149bf2db295e215b148a6d7d8f5f8353ef087521c01bfdaee21687b1`,[0,1,2,3,4,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,137,105,106,107,108,109,110,111,118,119,121,122,138,125,126,127,128,129,130,131,132,133,134,136],[]],de55089d6ff1dd133a34a8153d84aa38640da92998f660690bdb74e141de2c74:[`state-runtime-before-v41-0-0`,`cf307d842aa556e9f0bbaae9cf448744d4991310b34333f0fbf8c7e894c1a86a`,[0,1,2,3,4,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,139,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,137,105,106,107,108,109,110,111,118,119,121,122,138,125,126,127,128,129,130,131,132,133,134,136],[]],e96e2c916ee59e02641c10b45355e7e45ec6b9050c24a319e352c31af948f4df:[`state-runtime-before-provision-source-0-0`,`16da1fa5ae0e4e4c25f75803a1b39c8971b93c0a0a311edf4fbdefd50f33d0a2`,[0,1,2,3,4,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,139,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,137,105,106,107,108,109,110,111,118,119,140,122,138,125,126,127,128,129,130,131,132,133,134,136],[]],"7b9bc7b1332ad3c4dec0e7a7bad84f071b0a191fa42a854d963060eba64ed10d":[`state-runtime-before-bootstrap-deferred-0-0`,`0d8a0829977f7e6ec02a3fa9febb23562a521779369ad959613d26c4a96d72fe`,[0,1,2,3,4,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,139,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,137,105,106,107,108,109,110,111,118,119,140,122,138,125,126,127,128,129,130,131,132,141,134,136],[]],a0c7c27d0f55e898ed9fdfc78c0e684ec255d392c0e8ddd1a306b0b9673912b4:[`state-runtime-before-v40-0-0`,`0d8a0829977f7e6ec02a3fa9febb23562a521779369ad959613d26c4a96d72fe`,[0,1,2,3,4,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,139,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,137,105,106,107,108,109,110,111,118,119,140,122,138,125,126,127,128,129,130,131,132,141,134,136],[]],"68cfd226585c16d906f636cc9855077b094ec9cd119f88ff1a464debd8cef00b":[`state-runtime-0-1`,`d30890ba4905ce0191bb820f30a42704573c194682aee047ad468a64abec5f52`,[0,1,2,3,4,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,104,105,106,107,108,109,110,111,118,119,121,122,124,125,126,127,128,129,130,131,132,133,134,136],[]],"8355d1c5e5f08e70bdb0c2f9f7ae47d0b8349e81aba914dea89435b654fb8dd4":[`state-runtime-before-web-push-openclaw-id-grants-0-1`,`d30890ba4905ce0191bb820f30a42704573c194682aee047ad468a64abec5f52`,[0,1,2,3,4,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,104,105,106,107,108,109,110,111,118,119,121,122,124,125,126,127,128,129,130,131,132,133,134,136],[]],"1aeaae2ea332c63ebfca5ff04df9eeb62b691cd62f27ed48219aeeb896928380":[`state-runtime-before-subagent-maintenance-protected-with-web-push-grants-0-1`,`2cc7cdddc696451dabcb794cabd63052ba02e02accc1f872e71cf27db7644c47`,[0,1,2,3,4,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,137,105,106,107,108,109,110,111,118,119,121,122,124,125,126,127,128,129,130,131,132,133,134,136],[]],"40cd3d810154f0f6bc2cfdf2100673761527d5b6b602aa57c1ec83cc390b4e24":[`state-runtime-before-subagent-maintenance-protected-0-1`,`2cc7cdddc696451dabcb794cabd63052ba02e02accc1f872e71cf27db7644c47`,[0,1,2,3,4,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,137,105,106,107,108,109,110,111,118,119,121,122,124,125,126,127,128,129,130,131,132,133,134,136],[]],b93d6be32f86c2876433e5776ac3454f76f03eb74eb479477fadfa28a0fa26c0:[`state-runtime-before-session-inbox-0-1`,`2cc7cdddc696451dabcb794cabd63052ba02e02accc1f872e71cf27db7644c47`,[0,1,2,3,4,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,137,105,106,107,108,109,110,111,118,119,121,122,124,125,126,127,128,129,130,131,132,133,134,136],[]],"554990b732eca79580f9284f721574f52728cf95456056da4a1b020d06eaa0ab":[`state-runtime-before-workshop-activity-0-1`,`2cc7cdddc696451dabcb794cabd63052ba02e02accc1f872e71cf27db7644c47`,[0,1,2,3,4,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,137,105,106,107,108,109,110,111,118,119,121,122,124,125,126,127,128,129,130,131,132,133,134,136],[]],"8a01ab89a6ef54995737fb8a6702780b928fec2db65f92f452b3ac078ea4cf13":[`state-runtime-before-v42-0-1`,`1f3def6c4e972ae3d91dcbccc2c76df76c97d91f91de383a01e5e4697d982263`,[0,1,2,3,4,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,137,105,106,107,108,109,110,111,118,119,121,122,138,125,126,127,128,129,130,131,132,133,134,136],[]],f60354010cc21c1eaf8f56cbbf6bb16201860beed5a33fabd9a9fad0b5ce26e5:[`state-runtime-before-v41-0-1`,`c913a89e38b081c27405542ec53903e985f81b91564d3f87c237818c1bca9e34`,[0,1,2,3,4,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,139,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,137,105,106,107,108,109,110,111,118,119,121,122,138,125,126,127,128,129,130,131,132,133,134,136],[]],"53882d1e19907e701dbea669b56f559bd6c41cc0ff1fbd885ab4407c665d259e":[`state-runtime-before-provision-source-0-1`,`350780aa0d95ca738450fff1e3479414d25bc3dca09cbe9741d6e52fb03879f4`,[0,1,2,3,4,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,139,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,137,105,106,107,108,109,110,111,118,119,140,122,138,125,126,127,128,129,130,131,132,133,134,136],[]],ee2affdb3a45a0592951afe3ece1ed50fa440092bca93aeb8d46dd96b6ff0f68:[`state-runtime-before-bootstrap-deferred-0-1`,`b866dbf70f630e748a46d2ad5a2c48c5d95bd4070784a9f7fcec3dc349d28af1`,[0,1,2,3,4,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,139,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,137,105,106,107,108,109,110,111,118,119,140,122,138,125,126,127,128,129,130,131,132,141,134,136],[]],"8af522a51405c15f4ac573d1c1c3cc6e84031f5d5c4735fdb3569f6e8f92f36f":[`state-runtime-before-v40-0-1`,`b866dbf70f630e748a46d2ad5a2c48c5d95bd4070784a9f7fcec3dc349d28af1`,[0,1,2,3,4,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20,23,24,27,28,29,33,34,35,37,41,42,43,44,45,54,55,57,58,59,60,61,62,63,71,139,76,79,80,81,84,85,87,90,91,92,93,98,99,100,103,137,105,106,107,108,109,110,111,118,119,140,122,138,125,126,127,128,129,130,131,132,141,134,136],[]],"83ce1be1b4268aed4e81c196c7117090b0dc6e1c8d9b96ac690d3f0797deb65d":[`state-runtime-1-0`,`033f669d4f5e78dcf0cd1fef4998af4b261aa0a8cbdae9080928f4b30d520243`,[0,1,2,3,4,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,31,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,82,84,85,86,87,88,90,91,92,93,98,99,100,101,102,103,104,105,106,107,108,109,110,111,114,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136],[]],"97be67e28f4646f3ed2654b591983655bf763fd285415531748e9d66b823fd1d":[`state-runtime-before-web-push-openclaw-id-grants-1-0`,`033f669d4f5e78dcf0cd1fef4998af4b261aa0a8cbdae9080928f4b30d520243`,[0,1,2,3,4,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,31,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,82,84,85,86,87,88,90,91,92,93,98,99,100,101,102,103,104,105,106,107,108,109,110,111,114,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136],[]],"26535a48bddfd1b22b60cb711a544218213766ced4f667654a4a0efedb08247c":[`state-runtime-before-subagent-maintenance-protected-with-web-push-grants-1-0`,`27d07642858d5eb68405742c23571c90dba1382bb5af5d56cc4d89cd0b60c6eb`,[0,1,2,3,4,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,31,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,82,84,85,86,87,88,90,91,92,93,98,99,100,101,102,103,137,105,106,107,108,109,110,111,114,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136],[]],"75af2778ac6fef35b0c7400303e3ef7cbf053c3f20fb64eb1ea63e5aba4bbac6":[`state-runtime-before-subagent-maintenance-protected-1-0`,`27d07642858d5eb68405742c23571c90dba1382bb5af5d56cc4d89cd0b60c6eb`,[0,1,2,3,4,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,31,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,82,84,85,86,87,88,90,91,92,93,98,99,100,101,102,103,137,105,106,107,108,109,110,111,114,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136],[]],"465e6e8dee24404deff149bed88627d7e9cc2df0bde09144bffaee4d061ec3c7":[`state-runtime-before-session-inbox-1-0`,`741a29dcfc9d07fd321a5ab1e68335a2b669f0b621784956820b16196865682a`,[0,1,2,3,4,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,31,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,82,84,85,86,87,90,91,92,93,98,99,100,101,102,103,137,105,106,107,108,109,110,111,114,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136],[]],"9af3ed1a685adf3d8b6468297009b12d091a7e7bdf0e17657de81797490ef078":[`state-runtime-before-workshop-activity-1-0`,`c3bada33b27e7685a7fc5d7eb3d699dfc2efcabf56e167f7835e9f2cb5206282`,[0,1,2,3,4,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,31,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,82,84,85,86,87,90,91,92,93,98,99,100,102,103,137,105,106,107,108,109,110,111,114,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136],[]],ee845e91008515ff7c2c763ce0ca8d6d2636e0a98d80fbcf7642b28e48e6f182:[`state-runtime-before-v42-1-0`,`a3fdf467e241f535cad80e80fa4e0ae141d97d161c5b576a20eff616ab07d99c`,[0,1,2,3,4,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,31,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,82,84,85,86,87,90,91,92,93,98,99,100,102,103,137,105,106,107,108,109,110,111,114,118,119,120,121,122,123,138,125,126,127,128,129,130,131,132,133,134,135,136],[]],"5a8a66278e4c1bbfe82b02691e06dc35ae3322b46889c262b6388b6fc2e1875f":[`state-runtime-before-v41-1-0`,`0c8dde495615c5c2a57ec8598ca9ece53f0ea5e72e963b92f1716a5e961106da`,[0,1,2,3,4,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,31,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,139,76,79,80,81,82,84,85,86,87,90,91,92,93,98,99,100,102,103,137,105,106,107,108,109,110,111,114,118,119,120,121,122,123,138,125,126,127,128,129,130,131,132,133,134,135,136],[]],ae605f167859ca691ecfba74aba8c2a4e14e36591d62b01ba1733a13b886ffe4:[`state-runtime-before-provision-source-1-0`,`77e32f62ae9edd8ad44e5c9995e71e6c19d5ce8c55f468b0b202379b7e27dc54`,[0,1,2,3,4,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,31,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,139,76,79,80,81,82,84,85,86,87,90,91,92,93,98,99,100,102,103,137,105,106,107,108,109,110,111,114,118,119,120,140,122,123,138,125,126,127,128,129,130,131,132,133,134,135,136],[]],"3d1607254f71bcd19ff0da3787cfd6a74a4dfe444274440507282a001f924b9c":[`state-runtime-before-bootstrap-deferred-1-0`,`0fc6212e574b5022f924a9ed41c6ffadb979ca10c37deb9fc7f3ecd8af9c03f8`,[0,1,2,3,4,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,31,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,139,76,79,80,81,82,84,85,86,87,90,91,92,93,98,99,100,102,103,137,105,106,107,108,109,110,111,114,118,119,120,140,122,123,138,125,126,127,128,129,130,131,132,141,134,135,136],[]],"522fef26d80a9db32ce3ac2a7d47acdbac6eeba558488fec6e34f5d0408abf4f":[`state-runtime-before-v40-1-0`,`c070d1efc0b3e1f67ac4d5d5cc01bb5d57a7ddbf6f72b67da1888dd8a1cb4144`,[0,1,2,3,4,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,139,76,79,80,81,82,84,85,86,87,90,91,92,93,98,99,100,102,103,137,105,106,107,108,109,110,111,114,118,119,120,140,122,123,138,125,126,127,128,129,130,131,132,141,134,135,136],[]],ee1d444e2d227d7501bc6d401931f505b7038da7c52bef22b877a5bd6c2a97cb:[`state-runtime-1-1`,`ca896b2cd0124bb2f06148c2e4b1a11f173a7fbde7c85629d0dc0db01723750f`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,31,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,82,84,85,86,87,88,90,91,92,93,98,99,100,101,102,103,104,105,106,107,108,109,110,111,114,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136],[]],"8e63f5c9d09a02002e6bc9c0edd1086b7cc233a816366c1645c18ffc71afceca":[`state-runtime-before-web-push-openclaw-id-grants-1-1`,`ca896b2cd0124bb2f06148c2e4b1a11f173a7fbde7c85629d0dc0db01723750f`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,31,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,82,84,85,86,87,88,90,91,92,93,98,99,100,101,102,103,104,105,106,107,108,109,110,111,114,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136],[]],e11de63fab8eaee26c9e60300872f4a1dbb49939c7bb46401528c70927107f23:[`state-runtime-before-subagent-maintenance-protected-with-web-push-grants-1-1`,`c996a448c92c01e56601f0db4fcc6f0ec49aafec796042ef541df07f76b0ab3f`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,31,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,82,84,85,86,87,88,90,91,92,93,98,99,100,101,102,103,137,105,106,107,108,109,110,111,114,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136],[]],fcd48c2b017d8de2d4676488f4c44ff0c0b98108abf3249952a76cda005134f4:[`state-runtime-before-subagent-maintenance-protected-1-1`,`c996a448c92c01e56601f0db4fcc6f0ec49aafec796042ef541df07f76b0ab3f`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,31,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,82,84,85,86,87,88,90,91,92,93,98,99,100,101,102,103,137,105,106,107,108,109,110,111,114,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136],[]],fe9bbcdc2f7a23c6e5ada18be196254ec2b5fe2f99745ef1c548cbb53a4de2b1:[`state-runtime-before-session-inbox-1-1`,`e914eb7c086bd061da7ce126f5fa8d0ee988d50c81e6bedd43f1f977a7853040`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,31,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,82,84,85,86,87,90,91,92,93,98,99,100,101,102,103,137,105,106,107,108,109,110,111,114,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136],[]],baa0b29c336279d6cad899bba3e681533933686dcce323f652f4559639a62408:[`state-runtime-before-workshop-activity-1-1`,`5cff3a1cdf0e50c118a54583ea5cc9f88c409106a21f88a4f3619cc8d1742f05`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,31,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,82,84,85,86,87,90,91,92,93,98,99,100,102,103,137,105,106,107,108,109,110,111,114,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136],[]],"933a07a4b54f60f93349da3234461d8068dad40060fd85e06b23b90a05c00f79":[`state-runtime-before-v42-1-1`,`68f1ff461226ef090e9535b40c6b08a642f72a34479f575476e1c0d2bfc91aea`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,31,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,75,76,79,80,81,82,84,85,86,87,90,91,92,93,98,99,100,102,103,137,105,106,107,108,109,110,111,114,118,119,120,121,122,123,138,125,126,127,128,129,130,131,132,133,134,135,136],[]],dfca4f998113c05d4eff48350173a286c79d46097fdbbb10d528025f03814168:[`state-runtime-before-v41-1-1`,`26adf2401aaa91b57cac91157367732c55e904f417428fed0a8f7d01510e55fc`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,31,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,139,76,79,80,81,82,84,85,86,87,90,91,92,93,98,99,100,102,103,137,105,106,107,108,109,110,111,114,118,119,120,121,122,123,138,125,126,127,128,129,130,131,132,133,134,135,136],[]],"614886317183582c5b7b40102c8b8f20da4d6073c1eabec6c927155b72183408":[`state-runtime-before-provision-source-1-1`,`8060a02d609b6c8fe37e25568727275eaa76fb8908a93581083675afbdf3bd80`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,31,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,139,76,79,80,81,82,84,85,86,87,90,91,92,93,98,99,100,102,103,137,105,106,107,108,109,110,111,114,118,119,120,140,122,123,138,125,126,127,128,129,130,131,132,133,134,135,136],[]],"661878926b560ba62e3a5a1efbe1a29cfd0064bc67a89fae117e10c2b26a0999":[`state-runtime-before-bootstrap-deferred-1-1`,`288cbad6e819ed548b3fc769bc808be2a06f2b837db943abf969ff334872d540`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,31,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,139,76,79,80,81,82,84,85,86,87,90,91,92,93,98,99,100,102,103,137,105,106,107,108,109,110,111,114,118,119,120,140,122,123,138,125,126,127,128,129,130,131,132,141,134,135,136],[]],b00ece1c068b7276c6695ade121a96009dfdd089f6f58fd2ce3b456a065b5c5b:[`state-runtime-before-v40-1-1`,`8a47e464e648029da13f34055cf04b4337e35a37bfc83f8ff130959ecfeb29cc`,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,23,24,25,27,28,29,30,32,33,34,35,37,41,42,43,44,45,47,54,55,57,58,59,60,61,62,63,71,139,76,79,80,81,82,84,85,86,87,90,91,92,93,98,99,100,102,103,137,105,106,107,108,109,110,111,114,118,119,120,140,122,123,138,125,126,127,128,129,130,131,132,141,134,135,136],[]],d285aca718d789bb5f8799fd148a30792ae63c7ce10fa0f0c757391806d83cac:[`state-table-agent_database_leases`,`fed699717b3ff6f0f406750e7ef2e57c0e047f4a8aa9669855cd001f4eecb4b9`,[3],[]],cac005273b1563f1269aa41ff5cc8a4d7b94a4cb7d9f82be2917853a736168de:[`state-table-agent_deletion_journal`,`6c66fbe42d4b3d671ea3212b0024f65af05cbf9ea67dc8ce1763542f2ce245f2`,[5],[]],dc1f04127c4146d414429aba7f0f055680178ac035c1566f8202cb8ba6ba2575:[`state-table-config_machine_state`,`21025ec6d7ee6da8951d3f519c48e44744b0392597ce821984dd3a9e5abb1787`,[20],[]],"246e73f17e8b92383ee8d6dfe4b657ee3dc3040e8c6398ff36c17ee14222eb37":[`state-table-gateway_restart_intent`,`91a30a8d1423b5d855a975ceb40e2ef07bdfa21f284c59bee6d189679ca8dba9`,[44],[]],df93d6687254de2f31ff263b2dafdd67656caa6ac10180f95801bde2dce8f7f0:[`state-table-schema_meta`,`df4efc2e7d50f8bde377f55f5a020ae5ba98cfda938879054cf02d9b4905b793`,[85],[]],cb1f3279e7e3b90290d5ab10856edf532f9c69f278116dd1a8002a4b050f2c1c:[`state-table-state_leases`,`6117e088b6b48fe1007de8ef29868981f820404cc3be99040c2bcd899902b7cc`,[179],[]],a503e610cfb224030ab2473b374631cefa4972377d9d04e07b5d5efb07cee14c:[`state-table-worker_session_tool_operations`,`a146f78ad23ec99bfcb50819c65478b5e94c4a8e4159086ef5073fc76e26cc2d`,[125],[]],"4f45746754bef21a88b4fdfc0932df58b22bf31590a961e4a53957cce7ccd873":[`state-table-worker_turn_tool_authorities`,`fef54ec7cc72bf3869c78b67f31ce96ed842a1ba872f7090e52feff5f547560c`,[128],[]],"8cbef48665eec155650765377478b38fde1c87ef57fadb423438f85f8c91ad66":[`state-indexed-github_publication_requests`,`81c333517fb89efb345896c6452909c6963d2a049bb8b76a8d8adcb626ad592e`,[47],[]],c7c1408a52e8649cf030b636ee3d984e969c5fdb96f6834634e7cb4807e624f2:[`state-indexed-update_runs`,`7a03cbf22978be3aa41cb030aadff21440667a0035fd3a9795492c10f89b1a55`,[112],[]],d40fd26bedb861443248d33289dc8d89a1750f3631730dfde2ae285f2c7988ca:[`state-existing-state_leases`,`4289076cebb114b14ac96672941b2be0679f1033e23fe059eedce8dc2b1eea57`,[85,179],[]],"13150d745ef24ab5e6aafe0b365af15d6c5d471a659e5eb2a1c38e359984a47f":[`state-existing-agent_database_leases`,`9fe50268db674b01265b7e77701aedcfffe36567086fc763de8b89f87f4cb67d`,[3,85,179],[]],cc6464642f0f115776287e4d0966e2fc564b8e62db519c2bfad7a25c9e67de51:[`state-existing-migration_runs`,`c8d7a60b14124212b817fab783e7e9e97253d27ae97c14dd6107ba9f1ad727f1`,[180,85],[]],"789bdcc904f4b35b57f9cb829909f2c9cda541c86179beb6904977146665c0c9":[`state-node-worker-lineage`,`f235501e3f5767c362c7aebce3e678d33cdb45e3b776391980019cdf7cc0f37d`,[65,168],[]],"7c5c2640b3ec45cbac611c07c67f478f0ddc85a4bbfceb9c3576f0d7aa3bd14a":[`state-node-worker-descendants`,`0991532bbc3ca042fc5c1c2026b8aa8d50b24a5bccf26e53675340a4853a665e`,[65,67,168],[]],"72c354791974ce88794c96c16135a89f07b48b9b03542f968beadf05b76aae1e":[`state-retired-commitments`,`19bef9367d336bb367e75740610741cb67deeef86a7f54065758609d67ae8a38`,[181],[]],"2309aff06f4bac77072697764926a0042e6b6069c9504d5bb8c6a0601e9d1314":[`state-retired-commitments-shipped`,`f4d088664f133eea8b1e83fd342d1effaa86d836f8593e02778531468372a303`,[182],[]]};Object.assign(Z,{"0c3068a4622b9151d2321f80af94861f162d8288b6391c38d89822e20f856639":Z.a0c7c27d0f55e898ed9fdfc78c0e684ec255d392c0e8ddd1a306b0b9673912b4,"126f5f0137d7c19fb0907ad7f763a83d4b675d38190526623081dff1dad6ab99":Z.b00ece1c068b7276c6695ade121a96009dfdd089f6f58fd2ce3b456a065b5c5b,"1afe9a93ab5ff5ecdd8a5ef89f60ed9cf1246b4ffb6dd3b31bd782ca5e44ab9d":Z.e44e7564e8369cd12ac29b4d1e5e38dfdbd86041fa31f7d6590f1a92988b8e8b,"1e2662ff71a59cc056f70d661bddb4c6c0e86b36c4151490343ffd787b15891a":Z.e96e2c916ee59e02641c10b45355e7e45ec6b9050c24a319e352c31af948f4df,"20652e186439d870636fc9def6e16d67f0bc25efbc56bcbd190ab3711c594f0b":Z[`57a8b7450590bd6b7fc1db13edb2f5a1d84842a64af7d1a3c16b719a8d39679c`],"269874b20b213faf7f8c8ecb6cc4c759853ffd1d63b5f6a395180667ffb2a9b3":Z[`614886317183582c5b7b40102c8b8f20da4d6073c1eabec6c927155b72183408`],"3075984cf7583cf173b40648a7b27d0cf683b2c9d38d218e6584da4efd0ef951":Z[`8af522a51405c15f4ac573d1c1c3cc6e84031f5d5c4735fdb3569f6e8f92f36f`],"381aa534d8d5eb4bec164b7e73e83221d4d78bd8058c425a554dcb91c0e34c58":Z[`5a8a66278e4c1bbfe82b02691e06dc35ae3322b46889c262b6388b6fc2e1875f`],"40222aeec53b8897045719a8d38a4b0658ffd1d21d4fd0fef11458c48ed5625b":Z.a0c7c27d0f55e898ed9fdfc78c0e684ec255d392c0e8ddd1a306b0b9673912b4,"41b7ccaf89f2ce0b2e8898c714693b62ccdeba93e7eea48612a2783d77a97f28":Z[`522fef26d80a9db32ce3ac2a7d47acdbac6eeba558488fec6e34f5d0408abf4f`],"42740e063461d52643265d479219da2387ab3fa5e5cc81b4d6246f9aa0d635db":Z[`940522bd2c8a420eee83e7d4a20b47993f7c323ad9b86d15d2d5efd860e73a3d`],"45451969c6ea5bebf37bbfba310467e482af74731a7cb0f2affb316059e21528":Z[`401134c11b287b7ab07003edaf8dab40793734c298bbb87ec9ce75d638c07894`],"4e56c5e41efc168b041616342ae4f82d5a8ed156094aa21c0e3af94f42818f84":Z.ee845e91008515ff7c2c763ce0ca8d6d2636e0a98d80fbcf7642b28e48e6f182,"537b715e8837d0ad7ba5c85a331e69c24f2d4e3594d5b2ce84dffd909f000242":Z[`9af3ed1a685adf3d8b6468297009b12d091a7e7bdf0e17657de81797490ef078`],"561e14603e294368a12a2b5f6ecb0cc509d0b8847a93817286bd5a14d076ad0f":Z[`798e6192482247c1ea60a84899d752419b2e0d1906779cd91ee25a7483572248`],"5b971c4a36389f5654e0ef2b717fa98d2021f93c0d83871c3a8473a98ac80eb4":Z[`554990b732eca79580f9284f721574f52728cf95456056da4a1b020d06eaa0ab`],"5bde97da769150d9e0cc19830a835a11599f82cf51c544e629e9d7f5f205b3d5":Z[`0a6b5cc8c0cf21d65ec8cf1f13bb0a370e4652dc20fa7ebc4f1d51ef05726aab`],"5ed7c4627eed8b68ddfcf5b4ffbd98c2085cc17c1ab55a1d69f07aee108f202d":Z[`8af522a51405c15f4ac573d1c1c3cc6e84031f5d5c4735fdb3569f6e8f92f36f`],"6264725828330326643dd5229ef663b504c464533b83d89609c62fd1a039317b":Z[`75af2778ac6fef35b0c7400303e3ef7cbf053c3f20fb64eb1ea63e5aba4bbac6`],"62bf1862f7ce3c0abcaaf4cc070834c5f402e1696b78d22e7ca7bd23b0fec36d":Z[`042dc820f9ee6910c1c9e5dbd9ebb1a11fb9e7daef84c499f677916d665752a1`],"67f44246fa105b4fd3b35c746c90a45cfeb25a2c42267b3167f653249c79d698":Z[`520ae6e7e7fa9e21419c2825b958c185a6e9dde38d7c5c50256ebc1ec9d2fbb0`],"6b07280274e87ca0fa5bbc1887818497375298fa700b24852dc981f3da1da555":Z[`798e6192482247c1ea60a84899d752419b2e0d1906779cd91ee25a7483572248`],"6d3d5985c28174dffe934265721644dda70fb01ad73d03514d35e2ee70a97adc":Z[`506ee42b3dcede2fc0b14dae8870f0cff4a509dd865a649fe396a9a184af779c`],"70d4911da3a20eea5722d511ecba901aa2b2038fe796e1a08a70526746823ac2":Z[`465e6e8dee24404deff149bed88627d7e9cc2df0bde09144bffaee4d061ec3c7`],"72b159c32d775aad20b4d6e68d3f587c7d870d3b246e511ac241a0c6924e3047":Z[`940522bd2c8a420eee83e7d4a20b47993f7c323ad9b86d15d2d5efd860e73a3d`],"7d11d7d4697bc1801299780d997ea946e5a9f2ac83c42266505ceceed9b16736":Z.b96281eec2650d42f652bb57da849747d61276d6edb338b499f8e1f10efdf119,"7ed795835c94f05c1ef977fc923efe5546e8ffdba490daf0830f187f1dfb1d80":Z.c81c3c65090c450388d15290eca3fae4748332608c630a1076193b25ff2f464f,"90569dbff4f9ac27a68a4c13ddd2baaeb92962f32e1a58a6790eb5baeeb453fc":Z[`3d1607254f71bcd19ff0da3787cfd6a74a4dfe444274440507282a001f924b9c`],"9096cf259c2e77d4fe259f16d621ec058ce4c0eba8c825922241e394a2529226":Z.fcd48c2b017d8de2d4676488f4c44ff0c0b98108abf3249952a76cda005134f4,a45a311ca45ef1a2814feada0479c1f948470534ccb4bd6b10cf41f2a4ab6d57:Z.f60354010cc21c1eaf8f56cbbf6bb16201860beed5a33fabd9a9fad0b5ce26e5,a65a121da4de231f2d96dcf4503136c5f7cc2f80e54aa9d630fb2e5a9de9a97a:Z[`53882d1e19907e701dbea669b56f559bd6c41cc0ff1fbd885ab4407c665d259e`],a6d49bc647cab1d6e70a56501e06debe8568094726782bd2d2b9ab3efecadff6:Z[`3fe364b71f982203ac538e97f3187b8c26fd094c736fb85c874b4462e9ce36fa`],a94ed392027d1cb53c4464ff5856ac1bbbfeda88bdaf48c0e404a41f3d06b12f:Z[`933a07a4b54f60f93349da3234461d8068dad40060fd85e06b23b90a05c00f79`],a99f466c73b07f39b54a6711d7e5df7767e45c7c9b2a45943ed96726ba8f4608:Z.ae605f167859ca691ecfba74aba8c2a4e14e36591d62b01ba1733a13b886ffe4,b6728f28c54af9c2c7d92540e8eb6b1df627f0ade83a2b1d947a01560380807d:Z.cea220dcaeaf7187a6040c5ce5782e5b8bfa1dad4e0b10ba56820ebb7713cbac,bc824158b3f37196bed2b9fdff4845fb8d2f975fd7aff836e48280515dcfe1ec:Z.fe9bbcdc2f7a23c6e5ada18be196254ec2b5fe2f99745ef1c548cbb53a4de2b1,bc86e378ea153c42527b6106b01ba4cb8285cca40378ffa0142656577309723e:Z[`36068b47e27aab9b61cf1aea426a6f672f0df0a400742986a9702aefe4e59b62`],cc59fb921d6be3730c729838875b379b1aec8edb9acd5e2ed09ea41f9b9ace33:Z.dfca4f998113c05d4eff48350173a286c79d46097fdbbb10d528025f03814168,cd810031ebe032b872b86ea1247f997d65ad0c2d40ed67e39d956133a5659e90:Z[`8a01ab89a6ef54995737fb8a6702780b928fec2db65f92f452b3ac078ea4cf13`],d0cd137b7efd6db59ab303c883f1f8dac6cb8b1f1acd8d8627ada7e06e394071:Z[`6359a87526a3c6164f5a82775d661406ad0a6a4a7c538bded940b2137daffb00`],d1d0b50ac838dfa09897431b3e3f0f74bd5de636b7a17c7569422cc4e32d419c:Z.a7a032c3737da1bb2c59f517df10bce62e72bdc7332e5a98bf2d3a4a7df23188,d99906589af97e0bc4e77af6f5e155e6eb689abfde8ef42d8534862f0c0f4d7d:Z[`661878926b560ba62e3a5a1efbe1a29cfd0064bc67a89fae117e10c2b26a0999`],df594c58841a6f289f32aab3f0ff5c0d20f3be8f600a21271f08e7ed21e0cce2:Z[`96f2582e5427b31f774d7932d28d628bfcbc6b1f569e2e50c21987e68fda73b6`],df787440d666b59909bf906a96936af7f802c1e747e5928f8863de00aea0b9c1:Z.baa0b29c336279d6cad899bba3e681533933686dcce323f652f4559639a62408,e31a36c4865b72d72a5f7ff8068639e5284f12abe8e58623cbe4bb6907c09c1d:Z.f277b19fa8c6068204ce6f6612bbb78004d61f88aeede1e2e8794e60a6eef855,e6d30202c860978255f4bbf626fbe7e3faf153aa8265209337f96df157283cb0:Z[`940522bd2c8a420eee83e7d4a20b47993f7c323ad9b86d15d2d5efd860e73a3d`],f01d4e41642436ccdf0ba63450989879b094bd74a7a97cd98b2ec0c4accd4ad4:Z.de55089d6ff1dd133a34a8153d84aa38640da92998f660690bdb74e141de2c74,f2e053ad7604ae15e5a34978176ec85d2518032642cce0f2a47d5a669d88caf4:Z[`554990b732eca79580f9284f721574f52728cf95456056da4a1b020d06eaa0ab`],f32dcffad8239a4de64de63074202b82a2a8b8671148ade2a5bf66a296a24c94:Z.f2c7380d7920a728eb8946ca1c2508609e2118ded7ba71ea225a27a578e91153,f410ba904b7af3414751f66fa320d9263f708b0eedeecb4cf1f49fa73ef67022:Z[`2a7d68baf25dfc618ccb620f8dcaa8472ee174fcf7c32f12871fc20819f5eb6e`],f5b54f0fedd88d94c24add8a1fd987ac8592b05d4615424bab9dbc0d19c9cd4a:Z[`32c6bd4761fb7fe2552682e59be500de106e7ec1f03ef8bff2562be2dc18bcf0`],fcbb00212b86de19fc5fa0f04654883e4714871ea6417f63645a97c1c9e9457f:Z.ed1810789af16baffda7e9e98c391802ade5aa4b48aef3df006163fb9c442c4f,fd75d14c461be122b3be65bb932877064d07466e3a240f4bac997cdbba78983f:Z[`554990b732eca79580f9284f721574f52728cf95456056da4a1b020d06eaa0ab`],fe1706f4d38001b97405908240370830f5acfba944ab99d2aaf3b9f4d919424e:Z[`89a05c6c4992cab2cbc9ca23a6a1f74a0219a9c551b61c8cf437b590e7026e7d`]}),new St;const Sa=`memory_index_chunks_fts`,Ca=`memory_index_paths_fts`;function buildMemoryFtsTriggers(e,t,n,r,i){let trigger=(n,r,i)=>({name:`${e}_after_${n}`,sql:`
      CREATE TRIGGER IF NOT EXISTS main.${e}_after_${n}
      AFTER ${r} ON ${t}
      BEGIN
${i}
      END;
    `});return[trigger(`insert`,`INSERT`,r),trigger(`update`,`UPDATE OF ${n}`,`${i}
${r}`),trigger(`delete`,`DELETE`,i)]}buildMemoryFtsTriggers(Ca,`memory_index_sources`,`id, path, source`,`        INSERT INTO ${Ca} (rowid, path, source)
        VALUES (NEW.id, NEW.path, NEW.source);`,`        DELETE FROM ${Ca}
        WHERE rowid = OLD.id;`),buildMemoryFtsTriggers(Sa,`memory_index_chunks`,`chunk_rowid, text, id, path, source, model, start_line, end_line`,`        INSERT INTO ${Sa} (rowid, text, id, path, source, model, start_line, end_line)
        VALUES (NEW.chunk_rowid, NEW.text, NEW.id, NEW.path, NEW.source, NEW.model, NEW.start_line, NEW.end_line);`,`        DELETE FROM ${Sa} WHERE rowid = OLD.chunk_rowid;`);const wa={sqlite:{openConnection:({anchor:e})=>zt(e),schema:{bootstrap:e=>e.openSqlite()}},postgres:{openConnection:e=>{if(!e.input||!e.storeId||!e.namespace)throw Error(`PostgreSQL store is not admitted`);try{return new PostgresSyncConnection(e.input.connection,e.namespace,e.anchor,e.storeId,{reuse:e.reusePostgresConnection,readOnly:e.input.readOnly,lockTimeoutMs:6e4,statementTimeoutMs:9e4})}catch(t){let n=t instanceof Error&&`code`in t&&typeof t.code==`string`?`${t.code}: `:``,r=En(`${n}${t instanceof Error?t.message:String(t)}`.replaceAll(e.input.connection,`[REDACTED]`),{mode:`tools`});throw Error(`Cannot open PostgreSQL connection: ${r}; verify database.postgres.connection and server availability.`,{cause:t})}},schema:{bootstrap:(e,t)=>{if(!e.schema.postgres)throw Error(`Store has no PostgreSQL schema`);t.exec(it(e.schema,e.namespace));let n=Math.min(e.schema.version,e.schema.minReader??e.schema.version);n<e.schema.version?(t.exec(`ALTER TABLE openclaw_schema_meta ADD COLUMN IF NOT EXISTS min_reader BIGINT`),t.prepare(`INSERT INTO openclaw_schema_meta (store, version, store_id, min_reader) VALUES (?, ?, ?, ?)`).run(e.schema.id,e.schema.version,e.storeId,n)):t.prepare(`INSERT INTO openclaw_schema_meta (store, version, store_id) VALUES (?, ?, ?)`).run(e.schema.id,e.schema.version,e.storeId)},migrate:(e,t,n)=>{if(t>e.schema.version)throw Error(`PostgreSQL ${e.schema.id} schema ${t} is newer than this build (expected ${e.schema.version}); use a compatible binary, or reverse-port with a compatible binary before downgrading.`);for(let r=t+1;r<=e.schema.version;r++){let t=e.schema.postgresMigrations?.find(e=>e.version===r);if(!t)throw Error(`Missing PostgreSQL ${e.schema.id} migration to version ${r}; use a compatible binary or restore a matching backup.`);let i=rt(n,e.namespace,e.schema.id),a=bt(e.schema,i);if(vt(n,e.namespace,{...a,version:r-1,postgres:t.fromSchema.postgres,postgresFragments:t.fromSchema.postgresFragments,postgresWithoutOptionalColumn:t.fromSchema.postgresWithoutOptionalColumn,postgresVectorDecoderVersion:t.fromSchema.postgresVectorDecoderVersion,postgresVectorSearchVersion:t.fromSchema.postgresVectorSearchVersion,postgresTextSearchVersion:t.fromSchema.postgresTextSearchVersion},i),t.schema.postgresVectorSearchVersion===2&&t.fromSchema.postgresVectorSearchVersion!==2)for(let t of[a.search,...Object.values(a.searchExtensions??{})])t&&Je(n,t,e.namespace,2);e.beforeMigrate?.(n,r-1,new Set(i.catalog.filter(e=>e.kind===`table`).map(e=>e.table))),n.exec(t.sql);let o=Math.min(r,Math.max(i.metadata.min_reader??i.metadata.version,t.minReader??r));o<r&&n.exec(`ALTER TABLE openclaw_schema_meta ADD COLUMN IF NOT EXISTS min_reader BIGINT`),o<r||i.metadata.min_reader!==void 0?n.prepare(`UPDATE openclaw_schema_meta SET version = ?, min_reader = ? WHERE store = ?`).run(r,o<r?o:null,e.schema.id):n.prepare(`UPDATE openclaw_schema_meta SET version = ? WHERE store = ?`).run(r,e.schema.id),yt(n,e.namespace,{...a,version:r,postgres:t.schema.postgres,postgresFragments:t.schema.postgresFragments,postgresWithoutOptionalColumn:t.schema.postgresWithoutOptionalColumn,postgresVectorDecoderVersion:t.schema.postgresVectorDecoderVersion,postgresVectorSearchVersion:t.schema.postgresVectorSearchVersion,postgresTextSearchVersion:t.schema.postgresTextSearchVersion})}}}}},Ta={name:`database.engine`};function readEngineAnchor(e,t=`identity`,n=!1){try{return t===`schema`?[e.prepare(`SELECT schema FROM openclaw_engine_anchor LIMIT 1`).get()]:e.prepare(`SELECT store_id, engine, schema FROM openclaw_engine_anchor`).all()}catch(e){if(n||!(e instanceof Error)||e.message!==`no such table: openclaw_engine_anchor`)throw e;return}}function familySetting(e){return`database.families.${e.id===`team_reports`?`team-reports`:e.id}.engine`}function refusePostgresAnchor(e,t){let n=readEngineAnchor(e,`schema`);if(n)throw Error(`This store lives in PostgreSQL schema ${String(n[0]?.schema??`unknown`)}; set ${familySetting(t)} to postgres and configure database.postgres.connection.`)}function openEngineStore(t){let{anchor:n}=t,r=t.schema;zt(n);let i=t.input!==void 0&&r.postgres!==void 0,a=p(n,Ta);if(!i){if(a?.engine===`postgres`)throw Error(`This store lives in PostgreSQL schema ${a.namespace}; set ${familySetting(r)} to postgres and configure database.postgres.connection.`);return!a&&t.inspectSqlite().hasEngineAnchor&&refusePostgresAnchor(n,r),t.prepareAnchor(),wa.sqlite.schema.bootstrap({...t,input:t.input},n),a&&p(n,Ta,{existingOnly:!0})||e(n,Ta,{engine:`sqlite`}),wa.sqlite.openConnection({...t,input:t.input})}if(a?.engine===`sqlite`)throw Error(`Existing SQLite ${r.id} data cannot switch engines; stop the Gateway and use openclaw database port for a supported store family before changing ${familySetting(r)}.`);let o=t.input?.readOnly===!0;o||t.prepareAnchor();let readOrCreateAnchor=()=>{let e=t.inspectSqlite();if(e.hasExistingData)throw Error(`Existing SQLite ${r.id} data cannot switch engines; stop the Gateway and use openclaw database port for a supported store family before changing ${familySetting(r)}.`);if(!e.hasEngineAnchor&&(t.existingOnly||o))throw Error(`Missing PostgreSQL anchor; restore the matching PostgreSQL schema and anchor.`);e.hasEngineAnchor||n.exec(`CREATE TABLE IF NOT EXISTS openclaw_engine_anchor (store_id TEXT NOT NULL, engine TEXT NOT NULL CHECK (engine = 'postgres'), schema TEXT NOT NULL)`);let i=readEngineAnchor(n,`identity`,!0)??[];if(i.length>1||e.hasEngineAnchor&&i.length===0)throw Error(`Invalid engine anchor: expected exactly one identity. Restore a matching backup.`);let a=i[0];if(a){if(typeof a.store_id!=`string`||a.engine!==`postgres`||typeof a.schema!=`string`)throw Error(`Invalid PostgreSQL anchor identity. Restore a matching backup.`);return{storeId:a.store_id,namespace:a.schema}}let s=vr(),c=Ut(t.input.schemaPrefix,r.id,s);return n.prepare(`INSERT INTO openclaw_engine_anchor (store_id, engine, schema) VALUES (?, 'postgres', ?)`).run(s,c),t.onFreshAnchor?.(n),{storeId:s,namespace:c}},s=a?.engine===`postgres`?a:t.existingOnly||o?readOrCreateAnchor():st(n,readOrCreateAnchor),c={...t,input:t.input,...s},l=wa.postgres,u=l.openConnection(c),admit=e=>ht({db:u,namespace:s.namespace,storeId:s.storeId,store:r.id,version:r.version,schema:r,recordSchema:e,preserveSchemaSeal:t.existingVersion,requireSealedSchema:o}),d=r.version;try{let i=r.search?Je(u,r.search,s.namespace,t.existingVersion?1:r.postgresVectorSearchVersion):void 0;if(o)u.runTransaction(()=>{d=admit(!1).version,t.admitPostgres?.(u,!1)},void 0,!0);else if(!a||a.engine===`postgres`&&a.version<r.version){mt(u);let e,n;u.runTransaction(()=>{let i=!u.prepare(`SELECT 1 FROM pg_catalog.pg_namespace WHERE nspname = ?`).get(s.namespace);i&&!t.existingOnly&&(u.exec(`CREATE SCHEMA IF NOT EXISTS "${s.namespace.replaceAll(`"`,`""`)}"`),u.exec(et));let a;try{a=u.prepare(`SELECT version, store_id FROM openclaw_schema_meta WHERE store = ?`).get(r.id)}catch(e){throw Error(`Missing PostgreSQL metadata; use the matching OpenClaw version or restore the matching PostgreSQL schema and anchor.`,{cause:e})}if(a){if(a.store_id!==s.storeId)throw Error(`PostgreSQL database identity mismatch: expected ${s.storeId}, found ${String(a.store_id)}. Restore the matching anchor and PostgreSQL backup.`);if(Number(a.version)<r.version){if(t.existingVersion){let e=r.postgresMigrations?.find(e=>e.version===Number(a.version)+1)?.fromSchema;if(!e)throw Error(`Missing PostgreSQL source schema for inspection`);r={...r,...e,postgresVectorDecoderVersion:e.postgresVectorDecoderVersion,postgresVectorSearchVersion:e.postgresVectorSearchVersion,postgresTextSearchVersion:e.postgresTextSearchVersion,version:Number(a.version)}}else{n=t.assertMigrationCurrent,n?.(),e=beginUpdatePostgresMigration(u,n),g(u),oe(u,{stage:()=>{},rollback:()=>{},commit:()=>Te(u),invalidate:()=>Te(u)});let migrate=()=>l.schema.migrate(c,Number(a.version),u);e?e.run(migrate):migrate()}}}else{if(t.existingOnly||!i)throw Error(`Missing PostgreSQL metadata; restore the matching PostgreSQL schema and anchor.`);l.schema.bootstrap(c,u)}d=admit(!a).version,t.admitPostgres?.(u,!a)},{maintenance:!0,withCommit(t){n?.(),e?.beforeCommit(),t()}},!1),e?.committed()}else d=admit(!1).version,t.admitPostgres?.(u,!1);(!a||a.engine===`postgres`&&a.version<r.version)&&e(n,Ta,{engine:`postgres`,...s,version:d}),i?.();for(let e of Object.values(gt(u)?.searchExtensions??{}))Je(u,e,s.namespace,r.postgresVectorSearchVersion)?.();return u}catch(e){if(t.closeOnFailure)return t.closeOnFailure(u,e);throw u.close(),e}}const Ea=/CREATE (?:UNIQUE )?INDEX ("(?:[^"]|"")+") ON ("(?:[^"]|"")+") (?:'(?:[^']|'')*'|"(?:[^"]|"")*"|[^;'"])*;/g,Da=/'(?:[^']|'')*'|"(?:[^"]|"")*"|\) (ASC|DESC)(?=,|\))/g;function withLegacyPostgresIndexOrdering(e,t=`sqlite`,n=e){let r=/* @__PURE__ */ new Map;if(t===`schema-nullability`)for(let[,e,t]of n.matchAll(/CREATE TABLE ("(?:[^"]|"")+") \(\n([\s\S]*?)\n\);/g))r.set(e,new Set([...t.matchAll(/^ {2}("(?:[^"]|"")+") (?:text|bigint|bytea|double precision)([^\n]*)/gm)].filter(e=>!/\bNOT NULL\b/.test(e[2].replace(`GENERATED BY DEFAULT AS IDENTITY`,``).split(/\bDEFAULT\b/)[0])).map(([,e])=>e)));return e.replace(Ea,(e,n,i)=>t===`schema-nullability`?e.replace(/'(?:[^']|'')*'|"(?:[^"]|"")*"|\(("(?:[^"]|"")+")\) (ASC|DESC)(?=,|\))/g,(e,t,n)=>t&&r.get(i)?.has(t)?`${e} NULLS ${n===`DESC`?`LAST`:`FIRST`}`:e):e.replace(Da,(e,t)=>t?`${e} NULLS ${t===`DESC`?`LAST`:`FIRST`}`:e))}function postgresIndexOrderingMigration(e,t=`sqlite`){let n=withLegacyPostgresIndexOrdering(e,t),r=new Map([...n.matchAll(Ea)].map(([e,t])=>[t,e]));return[...e.matchAll(Ea)].filter(([e,t])=>r.get(t)!==e).map(([e,t,n])=>`DO $index_order$
BEGIN
  IF to_regclass('${n.replaceAll(`'`,`''`)}') IS NOT NULL THEN
    DROP INDEX ${t};
    ${e}
  END IF;
END $index_order$;`).join(`
`)}function getStateSchemaFacts(e){return d(e)?D(e):E(e)}const Oa={name:`state.schema-version`,lifetime:`process`,schemaDependent:!0,read(e){if(typeof e==`object`&&e&&`userVersion`in e&&typeof e.userVersion==`number`&&`contentVersion`in e&&typeof e.contentVersion==`number`&&(!(`minReader`in e)||typeof e.minReader==`number`))return{userVersion:e.userVersion,contentVersion:e.contentVersion,...`minReader`in e&&typeof e.minReader==`number`?{minReader:e.minReader}:{}}}};function createStateSchemaAdmission(t,n,r){let i={name:t,lifetime:r,schemaDependent:!0,read(e){if(typeof e!=`object`||!e||!(`value`in e)||!(`admissionId`in e)||typeof e.admissionId!=`string`)return;let t=n(e.value);return t===void 0?void 0:{value:t,admissionId:e.admissionId}}};return{peek(e){let t=me(e,i),n=me(e,Ze);return t?.admissionId===n?.admissionId?t?.value:void 0},get(e){if(u(e))return;let t=p(e,i);if(!t)return;let n=getStateSchemaFacts(e);return t.admissionId===n?.admissionId?t.value:void 0},publish(t,n){!d(t)&&nt(t)&&ct(t);let r=getStateSchemaFacts(t);if(!r||!d(t)&&p(t,Ze)?.admissionId!==r.admissionId)return;getStateSchemaVersionAdmission(t);let a={value:n,admissionId:r.admissionId};e(t,i,a)}}}const ka=createStateSchemaAdmission(`state.runtime-schema`,e=>typeof e==`object`&&e&&`startupReady`in e&&typeof e.startupReady==`boolean`?{startupReady:e.startupReady}:void 0,`process`),Aa=/* @__PURE__ */ new WeakMap;function rememberConnectionVersion(e,t){let n=Aa.get(e),install=t=>{t?Aa.set(e,t):Aa.delete(e)};oe(e,{stage:()=>install(t),commit:()=>{},rollback:()=>install(n)})||install(t)}function getStateSchemaVersionAdmission(e){let t=getStateSchemaFacts(e);if(!t)return;let n=Aa.get(e);if(n?.schema===t)return n.facts;if(!d(e)&&p(e,Ze)?.admissionId!==t.admissionId)return;let r=p(e,Oa);return r&&rememberConnectionVersion(e,{schema:t,facts:r}),r}function rememberStateSchemaVersionAdmission(t,n){let r=getStateSchemaFacts(t);if(!r||`userVersion`in r&&r.userVersion!==n.userVersion)return;rememberConnectionVersion(t,{schema:r,facts:n});let i=p(t,Ze);(d(t)||i?.admissionId===r.admissionId)&&e(t,Oa,n)}function publishStateSchemaVersionAdmission(t,n){e(t,Oa,n);let r=getStateSchemaFacts(t);r?rememberConnectionVersion(t,{schema:r,facts:n}):rememberConnectionVersion(t)}function getStateRuntimeSchemaAdmission(e){return ka.get(e)}function publishStateRuntimeSchemaAdmission(e,t){ka.publish(e,{startupReady:t})}[`github_publication_requests`,`github_personal_publication_requests`,`github_repository_publication_requests`].map(e=>`${e}.draft`);function withLegacyPublicationDraft(e){return e.replace(/(CREATE TABLE(?: IF NOT EXISTS)? "?github_(?:personal_|repository_)?publication_requests"? \([\s\S]*?)\n {2}(?:"draft" bigint|draft INTEGER),/gu,`$1`)}const ja=[`local_workspace_tree_packs`,`local_workspace_source_path_sets`],Ma=[`tree_root_digest`,`source_paths_digest`,`canonical_fingerprints`,`projection_fingerprints`];[...ja],Ma.map(e=>`local_workspace_projections.${e}`);function withLegacyLocalWorkspaceCas(e){return e.replace(/\n {2}(?:tree_root_digest|source_paths_digest|canonical_fingerprints|projection_fingerprints) BLOB,/gu,``).replace(/\n {2}"(?:tree_root_digest|source_paths_digest|canonical_fingerprints|projection_fingerprints)" bytea,/gu,``).replace(/CREATE TABLE(?: IF NOT EXISTS)? "?local_workspace_(?:tree_packs|source_path_sets)"? \([\s\S]*?\n\)(?: STRICT(?:, WITHOUT ROWID)?)?;\n?/gu,``)}function withLegacyLocalWorkspaceManifests(e){return withLegacyLocalWorkspaceCas(e).replace(/\n {2}(?:checkpoint_json TEXT|"checkpoint_json" text COLLATE "C"),/gu,``).replace(/^ {2}CHECK \([^\n]*baseline_json[^\n]*baseline_ref[^\n]*\),$/gmu,e=>e.includes(`"`)?`  CHECK ((("baseline_json" IS NULL) = ("baseline_ref" IS NULL))),`:`  CHECK ((baseline_json IS NULL) = (baseline_ref IS NULL)),`).replace(/CREATE TABLE(?: IF NOT EXISTS)? "?local_workspace_manifest_nodes"? \([\s\S]*?\n\)(?: STRICT)?;\n?/gu,``).replace(/ALTER TABLE "local_workspace_manifest_nodes" ADD FOREIGN KEY[^;]*;\n?/gu,``)}const Na=[[`workspace_setup_state`,`bootstrap_deferred`,`INTEGER`,!0],[`agent_deletion_journal`,`phase`,`TEXT`,!0],[`agent_database_leases`,`provenance`,`TEXT`,!0],[`user_profile_identities`,`canonical_login`,`TEXT`],[`user_profile_identities`,`authorization_id`,`TEXT`],[`user_profile_identities`,`authorization_basis_json`,`TEXT`],[`user_profile_identities`,`verified_email_json`,`TEXT`,!0],[`template_installs`,`bootstrap_content_digest`,`TEXT`],[`template_installs`,`bootstrap_source_path`,`TEXT`],[`worker_environments`,`desktop_json`,`TEXT`],[`worker_environments`,`bootstrap_install_kind`,`TEXT`],[`worker_environments`,`preparation_purpose`,`TEXT`],[`template_package_refs`,`extension_adapter_identity`,`TEXT`],[`template_package_refs`,`extension_detected_format`,`TEXT`],[`template_package_refs`,`extension_format`,`TEXT`],[`template_package_refs`,`extension_id`,`TEXT`],[`template_package_refs`,`extension_mapped_json`,`TEXT`],[`template_package_refs`,`extension_unavailable_json`,`TEXT`],[`worker_environments`,`shared_host`,`INTEGER`],[`worker_environments`,`node_setup_id`,`TEXT`],[`worker_environments`,`node_device_id`,`TEXT`],[`worker_session_placements`,`terminal_reason`,`TEXT`],[`worker_session_placements`,`terminal_at_ms`,`INTEGER`],[`worker_workspace_pending_results`,`repository_workspace_id`,`TEXT`,!0],[`worker_session_placement_moves`,`abandon_source`,`INTEGER`,!0],[`worker_session_placement_moves`,`target_machine_class`,`TEXT`,!0],[`worker_session_placement_moves`,`target_os`,`TEXT`,!0],[`worktrees`,`run_end_cleanup_json`,`TEXT`],[`worktrees`,`gc_protection_json`,`TEXT`],[`device_bootstrap_tokens`,`setup_id`,`TEXT`,!0],[`session_groups`,`cwd`,`TEXT`,!0],[`session_groups`,`worktree`,`INTEGER`,!0],[`secret_store_entries`,`allowed_hosts`,`TEXT`],[`web_push_subscriptions`,`device_id`,`TEXT`,!0],[`web_push_subscriptions`,`user_profile_id`,`TEXT`,!0],[`web_push_subscriptions`,`preferences_json`,`TEXT`,!0],[`task_runs`,`execution_owner_host`,`TEXT`,!0],[`task_runs`,`execution_owner_pid`,`INTEGER`,!0],[`task_runs`,`execution_owner_start_identity`,`INTEGER`,!0],[`session_watch_cursors`,`watcher_store_path`,`TEXT`,!0],[`subagent_runs`,`requester_store_path`,`TEXT`,!0],[`subagent_runs`,`controller_store_path`,`TEXT`,!0],[`subagent_runs`,`maintenance_protected`,`INTEGER`,!0],[`cron_jobs`,`grant_definition_revision`,`TEXT`],[`cron_jobs`,`grant_definition_generation`,`INTEGER`],[`cron_jobs`,`grant_definition_updated_at`,`INTEGER`]];function lazyColumnDefinitions(e){return Na.filter(t=>e===void 0||!!t[3]===e).map(([e,t,n])=>({columnName:t,dataType:n,tableName:e}))}lazyColumnDefinitions();const Pa=lazyColumnDefinitions(!1);lazyColumnDefinitions(!0);const Fa={packageUpdatedAt:[[`template_package_refs`,`updated_at_ms INTEGER NOT NULL DEFAULT 0`]],packageIntegrity:[[`template_package_refs`,`package_integrity TEXT NOT NULL DEFAULT 'sha256:0000000000000000000000000000000000000000000000000000000000000000'`]],diagnosticSequence:[[`diagnostic_events`,`sequence INTEGER NOT NULL DEFAULT 0`]],cronRunLogs:[[`worktrees`,`provisioned_paths_json TEXT`],[`apns_registrations`,`relay_origin TEXT`],[`device_pairing_pending`,`refreshed_at_ms INTEGER`],[`device_pairing_pending`,`browser_origin TEXT`],[`device_pairing_paired`,`approved_via TEXT`],[`device_pairing_paired`,`browser_origin TEXT`],[`device_pairing_paired`,`operator_label TEXT`],[`device_pairing_paired`,`node_surface_json TEXT`],[`device_pairing_paired`,`pending_node_surface_json TEXT`],[`cron_run_logs`,`status TEXT`],[`cron_run_logs`,`error TEXT`],[`cron_run_logs`,`summary TEXT`],[`cron_run_logs`,`diagnostics_summary TEXT`],[`cron_run_logs`,`delivery_status TEXT`],[`cron_run_logs`,`delivery_error TEXT`],[`cron_run_logs`,`delivered INTEGER`],[`cron_run_logs`,`session_id TEXT`],[`cron_run_logs`,`session_key TEXT`],[`cron_run_logs`,`run_id TEXT`],[`cron_run_logs`,`run_at_ms INTEGER`],[`cron_run_logs`,`duration_ms INTEGER`],[`cron_run_logs`,`next_run_at_ms INTEGER`],[`cron_run_logs`,`model TEXT`],[`cron_run_logs`,`provider TEXT`],[`cron_run_logs`,`total_tokens INTEGER`],[`cron_run_logs`,`entry_json TEXT NOT NULL DEFAULT '{}'`],[`cron_run_logs`,`created_at INTEGER NOT NULL DEFAULT 0`]],acpReplay:[[`acp_replay_events`,`estimated_bytes INTEGER NOT NULL DEFAULT 0`],[`acp_replay_sessions`,`estimated_bytes INTEGER NOT NULL DEFAULT 0`]],cronJobs:[[`cron_jobs`,`description TEXT`],[`cron_jobs`,`declaration_key TEXT`],[`cron_jobs`,`owner_agent_id TEXT`],[`cron_jobs`,`name TEXT NOT NULL DEFAULT ''`],[`cron_jobs`,`enabled INTEGER NOT NULL DEFAULT 1`],[`cron_jobs`,`agent_id TEXT`],[`cron_jobs`,`payload_kind TEXT NOT NULL DEFAULT 'message'`],[`cron_jobs`,`state_json TEXT NOT NULL DEFAULT '{}'`],[`cron_jobs`,`runtime_updated_at_ms INTEGER`],[`cron_jobs`,`schedule_identity TEXT`],[`cron_jobs`,`sort_order INTEGER NOT NULL DEFAULT 0`]],deliveryQueue:[[`sandbox_registry_entries`,`session_key TEXT`],[`sandbox_registry_entries`,`backend_id TEXT`],[`sandbox_registry_entries`,`runtime_label TEXT`],[`sandbox_registry_entries`,`image TEXT`],[`sandbox_registry_entries`,`created_at_ms INTEGER`],[`sandbox_registry_entries`,`last_used_at_ms INTEGER`],[`sandbox_registry_entries`,`config_label_kind TEXT`],[`sandbox_registry_entries`,`config_hash TEXT`],[`sandbox_registry_entries`,`cdp_port INTEGER`],[`sandbox_registry_entries`,`no_vnc_port INTEGER`],[`delivery_queue_entries`,`entry_kind TEXT`],[`delivery_queue_entries`,`session_key TEXT`],[`delivery_queue_entries`,`channel TEXT`],[`delivery_queue_entries`,`target TEXT`],[`delivery_queue_entries`,`account_id TEXT`],[`delivery_queue_entries`,`retry_count INTEGER NOT NULL DEFAULT 0`],[`delivery_queue_entries`,`last_attempt_at INTEGER`],[`delivery_queue_entries`,`last_error TEXT`],[`delivery_queue_entries`,`recovery_state TEXT`],[`delivery_queue_entries`,`platform_send_started_at INTEGER`]],originalMediaRoot:[[`managed_outgoing_image_records`,`original_media_root TEXT NOT NULL DEFAULT ''`]],beforeTaskAttribution:[[`managed_outgoing_image_records`,`agent_id TEXT`],[`managed_outgoing_image_records`,`cleanup_pending INTEGER NOT NULL DEFAULT 0 CHECK (cleanup_pending IN (0, 1))`],[`current_conversation_bindings`,`conversation_kind TEXT NOT NULL DEFAULT 'channel'`],[`device_bootstrap_tokens`,`pending_profile_json TEXT`],[`gateway_restart_handoff`,`restart_trace_started_at INTEGER`],[`gateway_restart_handoff`,`restart_trace_last_at INTEGER`],[`gateway_restart_intent`,`reason TEXT`],[`gateway_restart_sentinel`,`delivery_channel TEXT`],[`gateway_restart_sentinel`,`delivery_to TEXT`],[`gateway_restart_sentinel`,`delivery_account_id TEXT`],[`gateway_restart_sentinel`,`message TEXT`],[`gateway_restart_sentinel`,`continuation_json TEXT`],[`gateway_restart_sentinel`,`doctor_hint TEXT`],[`gateway_restart_sentinel`,`stats_json TEXT`],[`gateway_boot_lifecycle`,`startup_reason TEXT`],[`official_external_plugin_catalog_snapshots`,`trust_mode TEXT`],[`official_external_plugin_catalog_snapshots`,`trust_key_id TEXT`],[`official_external_plugin_catalog_snapshots`,`trust_signature_count INTEGER`],[`official_external_plugin_catalog_snapshots`,`trust_threshold INTEGER`],[`official_external_plugin_catalog_snapshots`,`trust_verified_at TEXT`]],taskRequester:[[`task_runs`,`requester_agent_id TEXT`]],taskRunDetails:[[`task_runs`,`tool_use_count INTEGER`],[`task_runs`,`last_tool_name TEXT`],[`task_runs`,`detail_json TEXT`]],workerEnvironments:[[`worker_environments`,`bootstrap_bundle_hash TEXT`],[`worker_environments`,`bootstrap_openclaw_version TEXT`],[`worker_environments`,`bootstrap_protocol_features_json TEXT`],[`worker_environments`,`bootstrap_install_kind TEXT`],[`worker_environments`,`owner_epoch INTEGER NOT NULL DEFAULT 0 CHECK (owner_epoch >= 0)`],[`worker_environments`,`ssh_host_key TEXT`],[`worker_workspace_pending_results`,`staged_result_ref TEXT`],[`worker_environments`,`teardown_terminal_state TEXT CHECK (teardown_terminal_state IN ('destroyed', 'failed'))`]]},Ia=[[`claw_installs`,`template_installs`],[`claw_workspace_files`,`template_workspace_files`],[`claw_package_refs`,`template_package_refs`],[`claw_cron_refs`,`template_cron_refs`],[`claw_mcp_server_refs`,`template_mcp_server_refs`]],La=[[`template_installs`,`claw_name`,`template_name`],[`template_installs`,`claw_version`,`template_version`],[`template_package_refs`,`claw_name`,`template_name`]],Ra=new Set(Ia.map(([,e])=>e)),za=Pa.filter(({tableName:e})=>Ra.has(e)),Ba=[...Fa.packageUpdatedAt,...Fa.packageIntegrity],Va=[[`template_installs`,[1,2,3].map(e=>[`openclaw.clawInstallRecord.v${e}`,`openclaw.templateInstallRecord.v${e}`])],[`template_workspace_files`,[[`openclaw.clawWorkspaceFileRecord.v1`,`openclaw.templateWorkspaceFileRecord.v1`]]],[`template_package_refs`,[[`openclaw.clawPackageRef.v1`,`openclaw.templatePackageRef.v1`]]],[`template_cron_refs`,[[`openclaw.clawCronRef.v1`,`openclaw.templateCronRef.v1`]]],[`template_mcp_server_refs`,[[`openclaw.clawMcpServerRef.v1`,`openclaw.templateMcpServerRef.v1`]]]],literal=e=>`'${e.replaceAll(`'`,`''`)}'`;function legacyTemplateStateIdentifier(e){for(let[t,n]of[...Ia,...La.map(([,e,t])=>[e,t])])if(e===n)return t;return e}function withLegacyTemplateStateSchema(e){return e.replace(/\btemplate_(?:installs|workspace_files|package_refs|cron_refs|mcp_server_refs|name|version)\b/gu,legacyTemplateStateIdentifier).replaceAll(`'template-introduced'`,`'claw-introduced'`).replaceAll(`'template'`,`'claw'`)}function versionUpdates(e,t){return`UPDATE ${b(e)} SET schema_version = CASE schema_version
    ${t.map(([e,t])=>`WHEN ${literal(e)} THEN ${literal(t)}`).join(`
`)}
    ELSE schema_version END WHERE schema_version IN (${t.map(([e])=>literal(e)).join(`, `)});`}[...Ia.flat()],[...za.map(({tableName:e,columnName:t})=>`${e}.${t}`),...Ba.map(([e,t])=>`${e}.${t.split(` `,1)[0]}`)];const Ha=`DO $template_names_v36$
DECLARE item record; column_item record; constraint_name text; next_constraint_name text;
BEGIN
  FOR item IN SELECT * FROM (VALUES
    ${Ia.map(([e,t])=>`(${literal(e)}, ${literal(t)})`).join(`,
`)}
  ) AS names(old_name, new_name) LOOP
    EXECUTE format('ALTER TABLE %I RENAME TO %I', item.old_name, item.new_name);
    FOR column_item IN SELECT * FROM (VALUES
      ${La.map(([e,t,n])=>`(${literal(e)}, ${literal(t)}, ${literal(n)})`).join(`,
`)}
    ) AS columns(table_name, old_name, new_name) WHERE table_name = item.new_name LOOP
      EXECUTE format('ALTER TABLE %I RENAME COLUMN %I TO %I', item.new_name, column_item.old_name, column_item.new_name);
    END LOOP;
    FOR constraint_name IN SELECT conname FROM pg_constraint
      WHERE conrelid = to_regclass(item.new_name) LOOP
      next_constraint_name := constraint_name;
      IF left(constraint_name, length(item.old_name) + 1) = item.old_name || '_' THEN
        next_constraint_name := item.new_name || substr(constraint_name, length(item.old_name) + 1);
      END IF;
      next_constraint_name := replace(replace(next_constraint_name, '_claw_name_', '_template_name_'), '_claw_version_', '_template_version_');
      IF next_constraint_name <> constraint_name THEN
        EXECUTE format('ALTER TABLE %I RENAME CONSTRAINT %I TO %I', item.new_name, constraint_name, next_constraint_name);
      END IF;
    END LOOP;
  END LOOP;
  ${[`template_package_refs`,`template_mcp_server_refs`].map(e=>`
    ALTER TABLE ${b(e)} DROP CONSTRAINT ${b(`${e}_origin_check`)};
    UPDATE ${b(e)} SET origin = 'template-introduced' WHERE origin = 'claw-introduced';
    ALTER TABLE ${b(e)} ADD CONSTRAINT ${b(`${e}_origin_check`)}
      CHECK (origin IN ('template-introduced', 'pre-existing'));`).join(`
`)}
  IF to_regclass('agent_provenance') IS NOT NULL THEN
    ALTER TABLE agent_provenance DROP CONSTRAINT agent_provenance_created_via_check;
    UPDATE agent_provenance SET created_via = 'template' WHERE created_via = 'claw';
    ALTER TABLE agent_provenance ADD CONSTRAINT agent_provenance_created_via_check
      CHECK (created_via IN ('operator', 'agent', 'template'));
  END IF;
  ${Va.map(([e,t])=>versionUpdates(e,t)).join(`
`)}
END $template_names_v36$;`;function withLegacyWorkerResourceReceipts(e){return e.replace(/,\n {2}resource_receipt_json TEXT(?=\n\))|\n {2}"resource_receipt_json" text COLLATE "C",/gu,``)}function withLegacyRepositoryDiskAuthority(e){return e.replace(/\n {2}(?:(?:disk_authority_json|repository_disk_authority_json) TEXT|"(?:disk_authority_json|repository_disk_authority_json)" text COLLATE "C"),/gu,``)}function withLegacyWorkerRetention(e){return e.replace(/,\n {2}retention_json TEXT(?=\n\))|\n {2}"retention_json" text COLLATE "C",/gu,``)}function withLegacyWorkspaceBootstrapDeferred(e){return e.replace(`  bootstrap_deferred INTEGER,
`,``).replace(`  "bootstrap_deferred" bigint,
`,``)}function withLegacyWorkerProvisionSource(e){return e.replace(/,\n {2}provision_source_json TEXT(?=\n\))|\n {2}"provision_source_json" text COLLATE "C",/gu,``)}function withLegacyApprovalProfile(e){return e.replace(`  requested_by_profile_id TEXT,
`,``).replace(`  "requested_by_profile_id" text COLLATE "C",
`,``)}function withLegacyWorkerLossRecovery(e){return e.replace(`  confirmed_loss_recovery_json TEXT,
`,``).replace(`  "confirmed_loss_recovery_json" text COLLATE "C",
`,``)}const Q=`state.schema.contentVersion`;var PostgresSchemaAdmissionUnavailableError=class extends Error{};function requireStatePostgresPhysicalFacts(e){let t=D(e);if(!t)throw new PostgresSchemaAdmissionUnavailableError(`Missing PostgreSQL physical schema admission`);return t}function prepareContentVersionQuery(e,t){return Mt(e,()=>{let n=Nt(e);if(!t)return n.selectFrom(`config_machine_state`).selectAll().where(`state_key`,`=`,Q);let r=n.selectFrom(`schema_meta`).select(`app_version`).where(`meta_key`,`=`,`primary`).as(`writer`);if(!tableExists(e,`config_machine_state`))return n.selectFrom(r).selectAll().select(e=>e.val(null).as(`value_json`));let i=n.selectFrom(`config_machine_state`).selectAll().where(`state_key`,`=`,Q).as(`content`);if(!tableExists(e,`schema_meta`))return n.selectFrom(i).selectAll();let a=n.selectNoFrom(e=>e.val(1).as(`singleton`)).as(`seed`);return n.selectFrom(a).leftJoin(i,e=>e.onTrue()).leftJoin(r,e=>e.onTrue()).selectAll(`content`).select(`writer.app_version`)})}const Ua=Ht(e=>prepareContentVersionQuery(e,!1));Ht(e=>prepareContentVersionQuery(e,!0));function readStateSchemaContentVersion(e,t,n=readStateSchemaContentVersionRow,r){let i=readStateSchemaVersionFacts(e,n,r);return Math.max(t??i.userVersion,i.contentVersion)}function readStateSchemaVersionFacts(e,t=readStateSchemaContentVersionRow,n){let r=getStateSchemaVersionAdmission(e);if(r)return r;if(d(e))throw new PostgresSchemaAdmissionUnavailableError(`Missing PostgreSQL state schema admission; use the matching OpenClaw version or restore the matching PostgreSQL schema and anchor.`);let i=n??E(e)?.userVersion??Bt(e),a=tableExists(e,`config_machine_state`)?t(e):void 0,o=parseStateSchemaContentVersion(a?.value_json),s=Math.max(i,o),c=s>42&&t!==readStateSchemaContentVersionRow?readStateSchemaContentVersionRow(e)?.min_reader:a?.min_reader,l=c??s;if(typeof l!=`number`||!ut(s,l))throw new SqliteSchemaMismatchError(`Invalid shared state min_reader in ${Q}.`);let u={userVersion:i,contentVersion:o,...c==null?{}:{minReader:l}};return rememberStateSchemaVersionAdmission(e,u),u}function readStateSchemaContentVersionRow(e){return Ua(e)().rows[0]}function parseStateSchemaContentVersion(e){if(e===void 0)return 0;let t;try{t=e===null?null:JSON.parse(e)}catch(e){throw new SqliteSchemaMismatchError(`Invalid shared state schema content version in ${Q}.`,{cause:e})}if(typeof t!=`number`||!Number.isSafeInteger(t)||t<0)throw new SqliteSchemaMismatchError(`Invalid shared state schema content version in ${Q}.`);return t}function admitStateSchemaFacts(e,t,n=`runtime`){if(d(e))requireStatePostgresPhysicalFacts(e);else try{ct(e,r=>{r>42&&assertSupportedStateSchemaVersion(e,t,{userVersion:r,contentVersion:r},void 0,n)})}catch(r){if(Ct(r))throw r;let i;try{i=Bt(e)}catch{throw Gt(r,t)}throw i>42&&(getStateSchemaVersionAdmission(e)?.minReader??i)>42?Pt(`OpenClaw state database`,t,i,42,qt(e),n):Gt(r,t)}}function assertSupportedStateSchemaVersion(e,t,n,r,i=`runtime`){let a=n?.userVersion;try{a??=getStateSchemaVersionAdmission(e)?.userVersion??(d(e)?requireStatePostgresPhysicalFacts(e).version:E(e)?.userVersion??Bt(e));let n=readStateSchemaVersionFacts(e,r,a),o=Math.max(a,n.contentVersion),s=n.minReader??o;if(s>42){let n=Pt(`OpenClaw state database`,t,o,42,qt(e),i);throw n.message+=` Minimum reader schema version is ${s}.`,n}return a}catch(n){throw!d(e)&&!Ct(n)&&a!==void 0&&a>42?Pt(`OpenClaw state database`,t,a,42,qt(e),i):Gt(n,t)}}function withPostgresSchemaAdmissionRetry(e,n,r){try{return n()}catch(i){if(!(i instanceof PostgresSchemaAdmissionUnavailableError)||!d(e)||r?.()===!1||!e.isOpen||e.isTransaction)throw i;let a=Math.min(Date.now()+1e3,ye()??1/0),o=performance.now()+Math.max(0,a-Date.now()),s=new Int32Array(new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT));return t({deadlineAtMs:a},()=>{for(let t=10;;t=Math.min(t*2,100)){he();let c=Math.min(o-performance.now(),a-Date.now());if(c<=0||(Atomics.wait(s,0,0,Math.min(t,c)),he(),performance.now()>=o||Date.now()>=a)||r?.()===!1||!e.isOpen||e.isTransaction)throw i;try{if(!D(e,{refresh:!0}))continue;return n()}catch(t){if(t instanceof Ke&&(performance.now()>=o||Date.now()>=a))throw i;if(!(t instanceof PostgresSchemaAdmissionUnavailableError)||r?.()===!1||!e.isOpen||e.isTransaction)throw t}}})}}function stateReaderFloor(e,t,n){if(d(e))return{};let r=n<t;return r&&ensureColumn(e,`config_machine_state`,`min_reader INTEGER`),r||tableHasColumn(e,`config_machine_state`,`min_reader`)?{min_reader:r?n:null}:{}}function writeStateSchemaContentVersion(e,t=42){if(!d(e)&&readStateSchemaContentVersion(e)>42)return;let n=stateReaderFloor(e,42,t);Lt(e,Nt(e).insertInto(`config_machine_state`).values({state_key:Q,value_json:`42`,...n,updated_at_ms:Date.now()}).onConflict(e=>e.column(`state_key`).doUpdateSet({value_json:`42`,...n,updated_at_ms:Date.now()}).where(e=>e.or([e(`config_machine_state.value_json`,`!=`,`42`),...n.min_reader===void 0?[]:n.min_reader===null?[e(`config_machine_state.min_reader`,`is not`,null)]:[e(`config_machine_state.min_reader`,`is`,null),e(`config_machine_state.min_reader`,`!=`,n.min_reader)]]))))}const $={get eagerSql(){let e=`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "acp_replay_events" (
  "session_id" text COLLATE "C" NOT NULL,
  "seq" bigint NOT NULL,
  "at" bigint NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "run_id" text COLLATE "C",
  "update_json" text COLLATE "C" NOT NULL,
  "estimated_bytes" bigint NOT NULL DEFAULT 0,
  PRIMARY KEY ("session_id", "seq")
);

CREATE TABLE "acp_replay_sessions" (
  "session_id" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "cwd" text COLLATE "C" NOT NULL,
  "complete" bigint NOT NULL,
  "created_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  "next_seq" bigint NOT NULL,
  "estimated_bytes" bigint NOT NULL DEFAULT 0,
  PRIMARY KEY ("session_id")
);

CREATE TABLE "acp_sessions" (
  "session_key" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C",
  "backend" text COLLATE "C" NOT NULL,
  "agent" text COLLATE "C" NOT NULL,
  "runtime_session_name" text COLLATE "C" NOT NULL,
  "identity_json" text COLLATE "C",
  "resume_agent_session_id" text COLLATE "C",
  "resume_acpx_session_id" text COLLATE "C",
  "mode" text COLLATE "C" NOT NULL,
  "runtime_options_json" text COLLATE "C",
  "cwd" text COLLATE "C",
  "state" text COLLATE "C" NOT NULL,
  "last_activity_at" bigint NOT NULL,
  "last_error" text COLLATE "C",
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("session_key")
);

CREATE TABLE "agent_database_leases" (
  "lease_id" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "path" text COLLATE "C" NOT NULL,
  "owner_pid" bigint NOT NULL,
  "owner_start_time" bigint,
  "opened_at" bigint NOT NULL,
  "provenance" text COLLATE "C",
  PRIMARY KEY ("lease_id")
);

CREATE TABLE "agent_databases" (
  "agent_id" text COLLATE "C" NOT NULL,
  "path" text COLLATE "C" NOT NULL,
  "schema_version" bigint NOT NULL,
  "last_seen_at" bigint NOT NULL,
  "size_bytes" bigint,
  PRIMARY KEY ("agent_id", "path")
);

CREATE TABLE "apns_registration_tombstones" (
  "node_id" text COLLATE "C" NOT NULL,
  "deleted_at_ms" bigint NOT NULL,
  PRIMARY KEY ("node_id")
);

CREATE TABLE "apns_registrations" (
  "node_id" text COLLATE "C" NOT NULL,
  "transport" text COLLATE "C" NOT NULL,
  "token" text COLLATE "C",
  "relay_handle" text COLLATE "C",
  "send_grant" text COLLATE "C",
  "installation_id" text COLLATE "C",
  "relay_origin" text COLLATE "C",
  "topic" text COLLATE "C" NOT NULL,
  "environment" text COLLATE "C" NOT NULL,
  "distribution" text COLLATE "C",
  "token_debug_suffix" text COLLATE "C",
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("node_id")
);

CREATE TABLE "audit_events" (
  "sequence" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "event_id" text COLLATE "C" NOT NULL,
  "source_id" text COLLATE "C" NOT NULL,
  "schema_version" bigint NOT NULL DEFAULT 1,
  "source_sequence" bigint NOT NULL,
  "occurred_at" bigint NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "action" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "error_code" text COLLATE "C",
  "actor_type" text COLLATE "C" NOT NULL,
  "actor_id" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C",
  "session_key" text COLLATE "C",
  "session_id" text COLLATE "C",
  "run_id" text COLLATE "C",
  "tool_call_id" text COLLATE "C",
  "tool_name" text COLLATE "C",
  "direction" text COLLATE "C",
  "channel" text COLLATE "C",
  "conversation_kind" text COLLATE "C",
  "message_outcome" text COLLATE "C",
  "reason_code" text COLLATE "C",
  "delivery_kind" text COLLATE "C",
  "failure_stage" text COLLATE "C",
  "duration_ms" bigint,
  "result_count" bigint,
  "account_ref" text COLLATE "C",
  "conversation_ref" text COLLATE "C",
  "message_ref" text COLLATE "C",
  "target_ref" text COLLATE "C",
  PRIMARY KEY ("sequence"),
  UNIQUE ("event_id"),
  UNIQUE ("source_id")
);

CREATE TABLE "audit_identity_keys" (
  "id" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "key_id" text COLLATE "C" NOT NULL,
  "key" bytea NOT NULL,
  "created_at" bigint NOT NULL,
  PRIMARY KEY ("id"),
  CHECK (("id" = 1))
);

CREATE TABLE "backup_runs" (
  "id" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  "archive_path" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "manifest_json" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("id")
);

CREATE TABLE "capture_blobs" (
  "blob_id" text COLLATE "C" NOT NULL,
  "content_type" text COLLATE "C",
  "encoding" text COLLATE "C" NOT NULL,
  "size_bytes" bigint NOT NULL,
  "sha256" text COLLATE "C" NOT NULL,
  "data" bytea NOT NULL,
  "created_at" bigint NOT NULL,
  PRIMARY KEY ("blob_id")
);

CREATE TABLE "capture_events" (
  "id" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "session_id" text COLLATE "C" NOT NULL,
  "ts" bigint NOT NULL,
  "source_scope" text COLLATE "C" NOT NULL,
  "source_process" text COLLATE "C" NOT NULL,
  "protocol" text COLLATE "C" NOT NULL,
  "direction" text COLLATE "C" NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "flow_id" text COLLATE "C" NOT NULL,
  "method" text COLLATE "C",
  "host" text COLLATE "C",
  "path" text COLLATE "C",
  "status" bigint,
  "close_code" bigint,
  "content_type" text COLLATE "C",
  "headers_json" text COLLATE "C",
  "data_text" text COLLATE "C",
  "data_blob_id" text COLLATE "C",
  "data_sha256" text COLLATE "C",
  "error_text" text COLLATE "C",
  "meta_json" text COLLATE "C",
  PRIMARY KEY ("id")
);

CREATE TABLE "capture_sessions" (
  "id" text COLLATE "C" NOT NULL,
  "started_at" bigint NOT NULL,
  "ended_at" bigint,
  "mode" text COLLATE "C" NOT NULL,
  "source_scope" text COLLATE "C" NOT NULL,
  "source_process" text COLLATE "C" NOT NULL,
  "proxy_url" text COLLATE "C",
  PRIMARY KEY ("id")
);

CREATE TABLE "channel_ingress_events" (
  "queue_name" text COLLATE "C" NOT NULL,
  "event_id" text COLLATE "C" NOT NULL,
  "channel_id" text COLLATE "C" NOT NULL,
  "account_id" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "lane_key" text COLLATE "C",
  "payload_json" text COLLATE "C" NOT NULL,
  "metadata_json" text COLLATE "C",
  "received_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  "claim_token" text COLLATE "C",
  "claim_owner" text COLLATE "C",
  "claimed_at" bigint,
  "attempts" bigint NOT NULL DEFAULT 0,
  "last_attempt_at" bigint,
  "last_error" text COLLATE "C",
  "failed_reason" text COLLATE "C",
  "failed_at" bigint,
  "completed_at" bigint,
  "completed_metadata_json" text COLLATE "C",
  PRIMARY KEY ("queue_name", "event_id")
);

CREATE TABLE "channel_pairing_allow_entries" (
  "channel_key" text COLLATE "C" NOT NULL,
  "account_id" text COLLATE "C" NOT NULL,
  "entry" text COLLATE "C" NOT NULL,
  "sort_order" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("channel_key", "account_id", "entry")
);

CREATE TABLE "channel_pairing_requests" (
  "channel_key" text COLLATE "C" NOT NULL,
  "account_id" text COLLATE "C" NOT NULL,
  "request_id" text COLLATE "C" NOT NULL,
  "code" text COLLATE "C" NOT NULL,
  "created_at" text COLLATE "C" NOT NULL,
  "last_seen_at" text COLLATE "C" NOT NULL,
  "meta_json" text COLLATE "C",
  PRIMARY KEY ("channel_key", "account_id", "request_id")
);

CREATE TABLE "clawhub_promotion_claims" (
  "slug" text COLLATE "C" NOT NULL,
  "provider" text COLLATE "C",
  "model_keys_json" text COLLATE "C" NOT NULL,
  "ends_at_ms" bigint NOT NULL,
  "claimed_at_ms" bigint NOT NULL,
  PRIMARY KEY ("slug")
);

CREATE TABLE "config_health_entries" (
  "config_path" text COLLATE "C" NOT NULL,
  "last_known_good_json" text COLLATE "C",
  "last_promoted_good_json" text COLLATE "C",
  "last_observed_suspicious_signature" text COLLATE "C",
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("config_path")
);

CREATE TABLE "config_machine_state" (
  "state_key" text COLLATE "C" NOT NULL,
  "value_json" text COLLATE "C" NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("state_key")
);

CREATE TABLE "cron_job_scratch" (
  "store_key" text COLLATE "C" NOT NULL,
  "job_id" text COLLATE "C" NOT NULL,
  "content" text COLLATE "C",
  "revision" bigint NOT NULL,
  "source_sha256" text COLLATE "C",
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("store_key", "job_id"),
  CHECK (("revision" >= 1)),
  CHECK ("content" IS NULL OR (octet_length(convert_to("content", 'UTF8')) <= 262144))
);

CREATE TABLE "cron_jobs" (
  "store_key" text COLLATE "C" NOT NULL,
  "job_id" text COLLATE "C" NOT NULL,
  "declaration_key" text COLLATE "C",
  "owner_agent_id" text COLLATE "C",
  "name" text COLLATE "C" NOT NULL,
  "description" text COLLATE "C",
  "enabled" bigint NOT NULL,
  "agent_id" text COLLATE "C",
  "payload_kind" text COLLATE "C" NOT NULL,
  "job_json" text COLLATE "C" NOT NULL,
  "grant_definition_revision" text COLLATE "C",
  "grant_definition_generation" bigint,
  "grant_definition_updated_at" bigint,
  "state_json" text COLLATE "C" NOT NULL DEFAULT '{}',
  "runtime_updated_at_ms" bigint,
  "schedule_identity" text COLLATE "C",
  "sort_order" bigint NOT NULL DEFAULT 0,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("store_key", "job_id")
);

CREATE TABLE "current_conversation_bindings" (
  "binding_key" text COLLATE "C" NOT NULL,
  "binding_id" text COLLATE "C" NOT NULL,
  "target_session_key" text COLLATE "C" NOT NULL,
  "channel" text COLLATE "C" NOT NULL,
  "account_id" text COLLATE "C" NOT NULL,
  "conversation_kind" text COLLATE "C" NOT NULL,
  "parent_conversation_id" text COLLATE "C",
  "conversation_id" text COLLATE "C" NOT NULL,
  "target_kind" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "bound_at" bigint NOT NULL,
  "expires_at" bigint,
  "metadata_json" text COLLATE "C",
  "record_json" text COLLATE "C" NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("binding_key")
);

CREATE TABLE "delivery_queue_entries" (
  "queue_name" text COLLATE "C" NOT NULL,
  "id" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "entry_kind" text COLLATE "C",
  "session_key" text COLLATE "C",
  "channel" text COLLATE "C",
  "target" text COLLATE "C",
  "account_id" text COLLATE "C",
  "retry_count" bigint NOT NULL DEFAULT 0,
  "last_attempt_at" bigint,
  "last_error" text COLLATE "C",
  "recovery_state" text COLLATE "C",
  "platform_send_started_at" bigint,
  "entry_json" text COLLATE "C" NOT NULL,
  "retention_id_prefix" text COLLATE "C",
  "retention_max_age_ms" bigint,
  "retention_max_entries" bigint,
  "enqueued_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  "failed_at" bigint,
  PRIMARY KEY ("queue_name", "id")
);

CREATE TABLE "device_bootstrap_tokens" (
  "token_key" text COLLATE "C" NOT NULL,
  "token" text COLLATE "C" NOT NULL,
  "setup_id" text COLLATE "C",
  "ts" bigint NOT NULL,
  "device_id" text COLLATE "C",
  "public_key" text COLLATE "C",
  "profile_json" text COLLATE "C",
  "redeemed_profile_json" text COLLATE "C",
  "pending_profile_json" text COLLATE "C",
  "issued_at_ms" bigint NOT NULL,
  "last_used_at_ms" bigint,
  PRIMARY KEY ("token_key")
);

CREATE TABLE "device_pairing_paired" (
  "device_id" text COLLATE "C" NOT NULL,
  "public_key" text COLLATE "C" NOT NULL,
  "display_name" text COLLATE "C",
  "operator_label" text COLLATE "C",
  "platform" text COLLATE "C",
  "device_family" text COLLATE "C",
  "client_id" text COLLATE "C",
  "client_mode" text COLLATE "C",
  "browser_origin" text COLLATE "C",
  "role" text COLLATE "C",
  "roles_json" text COLLATE "C",
  "scopes_json" text COLLATE "C",
  "approved_scopes_json" text COLLATE "C",
  "remote_ip" text COLLATE "C",
  "tokens_json" text COLLATE "C",
  "approved_via" text COLLATE "C",
  "node_surface_json" text COLLATE "C",
  "pending_node_surface_json" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "approved_at_ms" bigint NOT NULL,
  "last_seen_at_ms" bigint,
  "last_seen_reason" text COLLATE "C",
  PRIMARY KEY ("device_id")
);

CREATE TABLE "device_pairing_pending" (
  "request_id" text COLLATE "C" NOT NULL,
  "device_id" text COLLATE "C" NOT NULL,
  "public_key" text COLLATE "C" NOT NULL,
  "display_name" text COLLATE "C",
  "platform" text COLLATE "C",
  "device_family" text COLLATE "C",
  "client_id" text COLLATE "C",
  "client_mode" text COLLATE "C",
  "browser_origin" text COLLATE "C",
  "role" text COLLATE "C",
  "roles_json" text COLLATE "C",
  "scopes_json" text COLLATE "C",
  "remote_ip" text COLLATE "C",
  "silent" bigint,
  "is_repair" bigint,
  "ts" bigint NOT NULL,
  "refreshed_at_ms" bigint,
  PRIMARY KEY ("request_id")
);

CREATE TABLE "diagnostic_events" (
  "scope" text COLLATE "C" NOT NULL,
  "event_key" text COLLATE "C" NOT NULL,
  "payload_json" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  "sequence" bigint NOT NULL DEFAULT 0,
  PRIMARY KEY ("scope", "event_key")
);

CREATE TABLE "exec_approvals_config" (
  "config_key" text COLLATE "C" NOT NULL,
  "raw_json" text COLLATE "C" NOT NULL,
  "socket_path" text COLLATE "C",
  "has_socket_token" bigint NOT NULL,
  "default_security" text COLLATE "C",
  "default_ask" text COLLATE "C",
  "default_ask_fallback" text COLLATE "C",
  "auto_allow_skills" bigint,
  "agent_count" bigint NOT NULL,
  "allowlist_count" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("config_key")
);

CREATE TABLE "flow_runs" (
  "flow_id" text COLLATE "C" NOT NULL,
  "shape" text COLLATE "C",
  "sync_mode" text COLLATE "C" NOT NULL DEFAULT 'managed',
  "owner_key" text COLLATE "C" NOT NULL,
  "requester_origin_json" text COLLATE "C",
  "controller_id" text COLLATE "C",
  "revision" bigint NOT NULL DEFAULT 0,
  "status" text COLLATE "C" NOT NULL,
  "notify_policy" text COLLATE "C" NOT NULL,
  "goal" text COLLATE "C" NOT NULL,
  "current_step" text COLLATE "C",
  "blocked_task_id" text COLLATE "C",
  "blocked_summary" text COLLATE "C",
  "state_json" text COLLATE "C",
  "wait_json" text COLLATE "C",
  "cancel_requested_at" bigint,
  "created_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  "ended_at" bigint,
  PRIMARY KEY ("flow_id")
);

CREATE TABLE "gateway_boot_lifecycle" (
  "boot_id" text COLLATE "C" NOT NULL,
  "pid" bigint NOT NULL,
  "started_at_ms" bigint NOT NULL,
  "completed_at_ms" bigint,
  "outcome" text COLLATE "C",
  "startup_reason" text COLLATE "C",
  "reason" text COLLATE "C",
  PRIMARY KEY ("boot_id")
);

CREATE TABLE "gateway_restart_handoff" (
  "handoff_key" text COLLATE "C" NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "version" bigint NOT NULL,
  "intent_id" text COLLATE "C" NOT NULL,
  "pid" bigint NOT NULL,
  "process_instance_id" text COLLATE "C",
  "created_at" bigint NOT NULL,
  "expires_at" bigint NOT NULL,
  "reason" text COLLATE "C",
  "restart_trace_started_at" bigint,
  "restart_trace_last_at" bigint,
  "source" text COLLATE "C" NOT NULL,
  "restart_kind" text COLLATE "C" NOT NULL,
  "supervisor_mode" text COLLATE "C" NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("handoff_key")
);

CREATE TABLE "gateway_restart_intent" (
  "intent_key" text COLLATE "C" NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "pid" bigint NOT NULL,
  "created_at" bigint NOT NULL,
  "reason" text COLLATE "C",
  "force" bigint,
  "wait_ms" bigint,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("intent_key")
);

CREATE TABLE "gateway_restart_sentinel" (
  "sentinel_key" text COLLATE "C" NOT NULL,
  "version" bigint NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "ts" bigint NOT NULL,
  "session_key" text COLLATE "C",
  "thread_id" text COLLATE "C",
  "delivery_channel" text COLLATE "C",
  "delivery_to" text COLLATE "C",
  "delivery_account_id" text COLLATE "C",
  "message" text COLLATE "C",
  "continuation_json" text COLLATE "C",
  "doctor_hint" text COLLATE "C",
  "stats_json" text COLLATE "C",
  "payload_json" text COLLATE "C" NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("sentinel_key")
);

CREATE TABLE "macos_port_guardian_records" (
  "pid" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "port" bigint NOT NULL,
  "command" text COLLATE "C" NOT NULL,
  "mode" text COLLATE "C" NOT NULL,
  "timestamp" double precision NOT NULL,
  PRIMARY KEY ("pid")
);

CREATE TABLE "managed_outgoing_image_records" (
  "attachment_id" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C",
  "message_id" text COLLATE "C",
  "created_at" text COLLATE "C" NOT NULL,
  "updated_at" text COLLATE "C",
  "retention_class" text COLLATE "C",
  "alt" text COLLATE "C" NOT NULL,
  "original_media_root" text COLLATE "C" NOT NULL,
  "original_media_id" text COLLATE "C" NOT NULL,
  "original_media_subdir" text COLLATE "C" NOT NULL,
  "original_content_type" text COLLATE "C" NOT NULL,
  "original_width" bigint,
  "original_height" bigint,
  "original_size_bytes" bigint,
  "original_filename" text COLLATE "C",
  "record_json" text COLLATE "C" NOT NULL,
  "cleanup_pending" bigint NOT NULL DEFAULT 0,
  PRIMARY KEY ("attachment_id"),
  CHECK (("cleanup_pending" IN (0, 1)))
);

CREATE TABLE "mcp_oauth_stores" (
  "store_key" text COLLATE "C" NOT NULL,
  "format_version" bigint NOT NULL,
  "store_json" text COLLATE "C" NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("store_key"),
  CHECK (("format_version" = 1))
);

CREATE TABLE "meeting_transcript_sessions" (
  "started_at_ms" bigint,
  "session_id" text COLLATE "C" NOT NULL,
  "started_at" text COLLATE "C" NOT NULL,
  "selector" text COLLATE "C" NOT NULL,
  "export_key" text COLLATE "C" NOT NULL,
  "session_slug" text COLLATE "C" NOT NULL,
  "provider_id" text COLLATE "C" NOT NULL,
  "title" text COLLATE "C",
  "source_json" text COLLATE "C" NOT NULL,
  "source_account_id" text COLLATE "C",
  "source_guild_id" text COLLATE "C",
  "source_channel_id" text COLLATE "C",
  "source_meeting_url" text COLLATE "C",
  "source_thread_ts" text COLLATE "C",
  "source_file_id" text COLLATE "C",
  "stopped_at" text COLLATE "C",
  "metadata_json" text COLLATE "C",
  "metadata_agent_id" text COLLATE "C",
  "export_manifest_json" text COLLATE "C" NOT NULL DEFAULT '{}',
  "export_pending_json" text COLLATE "C" NOT NULL DEFAULT '[]',
  "next_utterance_seq" bigint NOT NULL DEFAULT 0,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("session_id", "started_at"),
  CHECK (("next_utterance_seq" >= 0)),
  CHECK (("created_at_ms" >= 0)),
  CHECK (("updated_at_ms" >= 0)),
  UNIQUE ("selector")
);

CREATE TABLE "meeting_transcript_summaries" (
  "session_id" text COLLATE "C" NOT NULL,
  "session_started_at" text COLLATE "C" NOT NULL,
  "generated_at" text COLLATE "C",
  "summary_json" text COLLATE "C",
  "overview" text COLLATE "C",
  "markdown" text COLLATE "C",
  "utterance_count" bigint NOT NULL,
  PRIMARY KEY ("session_id", "session_started_at"),
  CHECK (("utterance_count" >= 0)),
  CHECK ("summary_json" IS NOT NULL OR "markdown" IS NOT NULL)
);

CREATE TABLE "meeting_transcript_utterances" (
  "session_id" text COLLATE "C" NOT NULL,
  "session_started_at" text COLLATE "C" NOT NULL,
  "sequence" bigint NOT NULL,
  "utterance_id" text COLLATE "C",
  "started_at" text COLLATE "C",
  "ended_at" text COLLATE "C",
  "speaker_id" text COLLATE "C",
  "speaker_label" text COLLATE "C",
  "text" text COLLATE "C" NOT NULL,
  "final" bigint,
  "metadata_json" text COLLATE "C",
  PRIMARY KEY ("session_id", "session_started_at", "sequence"),
  CHECK (("sequence" >= 0)),
  CHECK (("final" IN (0, 1)))
);

CREATE TABLE "migration_runs" (
  "id" text COLLATE "C" NOT NULL,
  "started_at" bigint NOT NULL,
  "finished_at" bigint,
  "status" text COLLATE "C" NOT NULL,
  "report_json" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("id")
);

CREATE TABLE "migration_sources" (
  "source_key" text COLLATE "C" NOT NULL,
  "migration_kind" text COLLATE "C" NOT NULL,
  "source_path" text COLLATE "C" NOT NULL,
  "target_table" text COLLATE "C" NOT NULL,
  "source_sha256" text COLLATE "C",
  "source_size_bytes" bigint,
  "source_record_count" bigint,
  "last_run_id" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "imported_at" bigint NOT NULL,
  "removed_source" bigint NOT NULL DEFAULT 0,
  "report_json" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("source_key")
);

CREATE TABLE "native_hook_relay_bridges" (
  "relay_id" text COLLATE "C" NOT NULL,
  "pid" bigint NOT NULL,
  "hostname" text COLLATE "C" NOT NULL,
  "port" bigint NOT NULL,
  "token" text COLLATE "C" NOT NULL,
  "expires_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("relay_id")
);

CREATE TABLE "official_external_plugin_catalog_snapshots" (
  "feed_url" text COLLATE "C" NOT NULL,
  "body" text COLLATE "C" NOT NULL,
  "status" bigint NOT NULL,
  "etag" text COLLATE "C",
  "last_modified" text COLLATE "C",
  "checksum" text COLLATE "C" NOT NULL,
  "saved_at" text COLLATE "C" NOT NULL,
  "trust_mode" text COLLATE "C",
  "trust_key_id" text COLLATE "C",
  "trust_signature_count" bigint,
  "trust_threshold" bigint,
  "trust_verified_at" text COLLATE "C",
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("feed_url")
);

CREATE TABLE "operator_approvals" (
  "cursor_id" bigint NOT NULL,
  "approval_id" text COLLATE "C" NOT NULL,
  "resolution_ref" text COLLATE "C" NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "presentation_json" text COLLATE "C" NOT NULL,
  "requested_by_device_id" text COLLATE "C",
  "requested_by_client_id" text COLLATE "C",
  "requested_by_device_token_auth" bigint NOT NULL DEFAULT 0,
  "reviewer_device_ids_json" text COLLATE "C" NOT NULL,
  "source_agent_id" text COLLATE "C",
  "source_session_key" text COLLATE "C",
  "source_session_id" text COLLATE "C",
  "source_run_id" text COLLATE "C",
  "source_tool_call_id" text COLLATE "C",
  "source_tool_name" text COLLATE "C",
  "audience_session_keys_json" text COLLATE "C" NOT NULL,
  "runtime_epoch" text COLLATE "C" NOT NULL,
  "created_at_ms" bigint NOT NULL,
  "expires_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  "decision" text COLLATE "C",
  "terminal_reason" text COLLATE "C",
  "resolved_at_ms" bigint,
  "resolver_kind" text COLLATE "C",
  "resolver_id" text COLLATE "C",
  "consumed_at_ms" bigint,
  "consumed_by" text COLLATE "C",
  "requested_by_profile_id" text COLLATE "C",
  PRIMARY KEY ("approval_id"),
  CHECK ((char_length("approval_id") > 0) AND ("approval_id" NOT IN ('.', '..'))),
  CHECK ((char_length("resolution_ref") = 43) AND ("resolution_ref" COLLATE "C" !~ '\\A.*[^A-Za-z0-9_-].*\\Z')),
  CHECK (("kind" IN ('exec', 'plugin', 'system-agent'))),
  CHECK (("status" IN ('pending', 'allowed', 'denied', 'expired', 'cancelled'))),
  CHECK (("decision" IN ('allow-once', 'allow-always', 'deny'))),
  CHECK (("terminal_reason" IN ('user', 'timeout', 'malformed-verdict', 'no-route', 'run-aborted', 'gateway-restart', 'storage-corrupt'))),
  CHECK (("resolver_kind" IN ('device', 'channel', 'runtime', 'system'))),
  CHECK (("expires_at_ms" >= "created_at_ms")),
  CHECK (("updated_at_ms" >= "created_at_ms")),
  CHECK ("resolved_at_ms" IS NULL OR ("resolved_at_ms" >= "created_at_ms")),
  CHECK ("resolved_at_ms" IS NULL OR ("resolved_at_ms" <= "updated_at_ms")),
  CHECK ("consumed_at_ms" IS NULL OR ("consumed_at_ms" >= "resolved_at_ms")),
  CHECK ("consumed_at_ms" IS NULL OR ("consumed_at_ms" <= "updated_at_ms")),
  CHECK (("requested_by_device_token_auth" IN (0, 1))),
  CHECK ((("status" = 'pending') AND "decision" IS NULL AND "terminal_reason" IS NULL AND "resolved_at_ms" IS NULL AND "resolver_kind" IS NULL AND "resolver_id" IS NULL AND "consumed_at_ms" IS NULL AND "consumed_by" IS NULL) OR (("status" = 'allowed') AND ("decision" IN ('allow-once', 'allow-always')) AND ("terminal_reason" = 'user') AND "resolved_at_ms" IS NOT NULL AND "resolver_kind" IS NOT NULL) OR (("status" = 'denied') AND ("decision" = 'deny') AND ("terminal_reason" IN ('user', 'malformed-verdict', 'no-route', 'storage-corrupt')) AND "resolved_at_ms" IS NOT NULL AND "resolver_kind" IS NOT NULL AND "consumed_at_ms" IS NULL AND "consumed_by" IS NULL) OR (("status" = 'expired') AND ("decision" = 'deny') AND ("terminal_reason" = 'timeout') AND "resolved_at_ms" IS NOT NULL AND "resolver_kind" IS NOT NULL AND "consumed_at_ms" IS NULL AND "consumed_by" IS NULL) OR (("status" = 'cancelled') AND ("decision" = 'deny') AND ("terminal_reason" IN ('run-aborted', 'gateway-restart')) AND "resolved_at_ms" IS NOT NULL AND "resolver_kind" IS NOT NULL AND "consumed_at_ms" IS NULL AND "consumed_by" IS NULL)),
  CHECK (("consumed_at_ms" IS NULL AND "consumed_by" IS NULL) OR (("status" = 'allowed') AND ("decision" = 'allow-once') AND "consumed_at_ms" IS NOT NULL AND "consumed_by" IS NOT NULL))
);

CREATE TABLE "outbound_media_provenance" (
  "realpath" text COLLATE "C" NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "version" bigint NOT NULL,
  "sha256" text COLLATE "C" NOT NULL,
  "size_bytes" bigint NOT NULL,
  "created_at_ms" bigint NOT NULL,
  PRIMARY KEY ("realpath")
);

CREATE TABLE "plugin_binding_approvals" (
  "plugin_root" text COLLATE "C" NOT NULL,
  "channel" text COLLATE "C" NOT NULL,
  "account_id" text COLLATE "C" NOT NULL,
  "plugin_id" text COLLATE "C" NOT NULL,
  "plugin_name" text COLLATE "C",
  "approved_at" bigint NOT NULL,
  PRIMARY KEY ("plugin_root", "channel", "account_id")
);

CREATE TABLE "plugin_blob_entries" (
  "plugin_id" text COLLATE "C" NOT NULL,
  "namespace" text COLLATE "C" NOT NULL,
  "entry_key" text COLLATE "C" NOT NULL,
  "metadata_json" text COLLATE "C" NOT NULL,
  "blob" bytea NOT NULL,
  "created_at" bigint NOT NULL,
  "expires_at" bigint,
  PRIMARY KEY ("plugin_id", "namespace", "entry_key")
);

CREATE TABLE "plugin_state_entries" (
  "plugin_id" text COLLATE "C" NOT NULL,
  "namespace" text COLLATE "C" NOT NULL,
  "entry_key" text COLLATE "C" NOT NULL,
  "value_json" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  "expires_at" bigint,
  PRIMARY KEY ("plugin_id", "namespace", "entry_key")
);

CREATE TABLE "sandbox_registry_entries" (
  "registry_kind" text COLLATE "C" NOT NULL,
  "container_name" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C",
  "backend_id" text COLLATE "C",
  "runtime_label" text COLLATE "C",
  "image" text COLLATE "C",
  "created_at_ms" bigint,
  "last_used_at_ms" bigint,
  "config_label_kind" text COLLATE "C",
  "config_hash" text COLLATE "C",
  "cdp_port" bigint,
  "no_vnc_port" bigint,
  "entry_json" text COLLATE "C" NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("registry_kind", "container_name")
);

CREATE TABLE "schema_meta" (
  "meta_key" text COLLATE "C" NOT NULL,
  "role" text COLLATE "C" NOT NULL,
  "schema_version" bigint NOT NULL,
  "agent_id" text COLLATE "C",
  "app_version" text COLLATE "C",
  "created_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("meta_key")
);

CREATE TABLE "session_groups" (
  "name" text COLLATE "C" NOT NULL,
  "position" bigint NOT NULL,
  "created_at" bigint NOT NULL,
  "cwd" text COLLATE "C",
  "worktree" bigint,
  PRIMARY KEY ("name")
);

CREATE TABLE "session_state_events" (
  "sequence" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "dedupe_key" text COLLATE "C",
  "session_key" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C",
  "agent_id" text COLLATE "C" NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "actor_type" text COLLATE "C" NOT NULL,
  "actor_id" text COLLATE "C",
  "run_id" text COLLATE "C",
  "occurred_at" bigint NOT NULL,
  "summary" text COLLATE "C" NOT NULL,
  "payload_json" text COLLATE "C",
  PRIMARY KEY ("sequence"),
  UNIQUE ("dedupe_key")
);

CREATE TABLE "session_state_heads" (
  "session_key" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "last_sequence" bigint NOT NULL,
  "pruned_max_sequence" bigint NOT NULL DEFAULT 0,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("session_key", "agent_id")
);

CREATE TABLE "session_upstream_links" (
  "session_key" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "catalog_id" text COLLATE "C" NOT NULL,
  "host_id" text COLLATE "C" NOT NULL,
  "thread_id" text COLLATE "C" NOT NULL,
  "upstream_kind" text COLLATE "C" NOT NULL,
  "upstream_ref_json" text COLLATE "C",
  "last_marker_json" text COLLATE "C",
  "last_scanned_at" bigint,
  "created_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("session_key", "agent_id")
);

CREATE TABLE "session_watch_cursors" (
  "watcher_session_key" text COLLATE "C" NOT NULL,
  "watcher_store_path" text COLLATE "C",
  "target_session_key" text COLLATE "C" NOT NULL,
  "last_seen_sequence" bigint NOT NULL DEFAULT 0,
  "notified_sequence" bigint NOT NULL DEFAULT 0,
  "material_sequence" bigint NOT NULL DEFAULT 0,
  "provenance" text COLLATE "C" NOT NULL DEFAULT 'explicit',
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("watcher_session_key", "target_session_key"),
  CHECK (("provenance" IN ('explicit', 'ambient-group')))
);

CREATE TABLE "skill_upload_chunks" (
  "upload_id" text COLLATE "C" NOT NULL,
  "byte_offset" bigint NOT NULL,
  "size_bytes" bigint NOT NULL,
  "chunk_blob" bytea NOT NULL,
  PRIMARY KEY ("upload_id", "byte_offset"),
  CHECK (("byte_offset" >= 0)),
  CHECK (("size_bytes" > 0)),
  CHECK ((octet_length("chunk_blob") = "size_bytes"))
);

CREATE TABLE "skill_uploads" (
  "upload_id" text COLLATE "C" NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "slug" text COLLATE "C" NOT NULL,
  "force" bigint NOT NULL,
  "size_bytes" bigint NOT NULL,
  "sha256" text COLLATE "C",
  "actual_sha256" text COLLATE "C",
  "received_bytes" bigint NOT NULL,
  "archive_blob" bytea NOT NULL,
  "created_at" bigint NOT NULL,
  "expires_at" bigint NOT NULL,
  "committed" bigint NOT NULL,
  "committed_at" bigint,
  "idempotency_key_hash" text COLLATE "C",
  PRIMARY KEY ("upload_id"),
  UNIQUE ("idempotency_key_hash")
);

CREATE TABLE "skill_usage" (
  "skill_file" text COLLATE "C" NOT NULL,
  "skill_key" text COLLATE "C" NOT NULL,
  "skill_name" text COLLATE "C" NOT NULL,
  "skill_source" text COLLATE "C" NOT NULL,
  "first_used_at_ms" bigint NOT NULL,
  "last_used_at_ms" bigint NOT NULL,
  "use_count" bigint NOT NULL,
  "last_agent_id" text COLLATE "C",
  PRIMARY KEY ("skill_file")
);

CREATE TABLE "state_leases" (
  "scope" text COLLATE "C" NOT NULL,
  "lease_key" text COLLATE "C" NOT NULL,
  "owner" text COLLATE "C" NOT NULL,
  "expires_at" bigint,
  "heartbeat_at" bigint,
  "payload_json" text COLLATE "C",
  "created_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("scope", "lease_key")
);

CREATE TABLE "subagent_runs" (
  "run_id" text COLLATE "C" NOT NULL,
  "child_session_key" text COLLATE "C" NOT NULL,
  "controller_session_key" text COLLATE "C",
  "controller_store_path" text COLLATE "C",
  "requester_session_key" text COLLATE "C" NOT NULL,
  "requester_store_path" text COLLATE "C",
  "created_at" bigint NOT NULL,
  "payload_json" text COLLATE "C" NOT NULL DEFAULT '{}',
  PRIMARY KEY ("run_id")
);

CREATE TABLE "task_delivery_state" (
  "task_id" text COLLATE "C" NOT NULL,
  "requester_origin_json" text COLLATE "C",
  "last_notified_event_at" bigint,
  PRIMARY KEY ("task_id")
);

CREATE TABLE "task_runs" (
  "task_id" text COLLATE "C" NOT NULL,
  "runtime" text COLLATE "C" NOT NULL,
  "task_kind" text COLLATE "C",
  "source_id" text COLLATE "C",
  "requester_session_key" text COLLATE "C",
  "owner_key" text COLLATE "C" NOT NULL,
  "scope_kind" text COLLATE "C" NOT NULL,
  "child_session_key" text COLLATE "C",
  "parent_flow_id" text COLLATE "C",
  "parent_task_id" text COLLATE "C",
  "agent_id" text COLLATE "C",
  "requester_agent_id" text COLLATE "C",
  "run_id" text COLLATE "C",
  "execution_owner_host" text COLLATE "C",
  "execution_owner_pid" bigint,
  "execution_owner_start_identity" bigint,
  "label" text COLLATE "C",
  "task" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "delivery_status" text COLLATE "C" NOT NULL,
  "notify_policy" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  "started_at" bigint,
  "ended_at" bigint,
  "last_event_at" bigint,
  "cleanup_after" bigint,
  "tool_use_count" bigint,
  "last_tool_name" text COLLATE "C",
  "error" text COLLATE "C",
  "progress_summary" text COLLATE "C",
  "terminal_summary" text COLLATE "C",
  "terminal_outcome" text COLLATE "C",
  "detail_json" text COLLATE "C",
  PRIMARY KEY ("task_id")
);

CREATE TABLE "template_cron_refs" (
  "agent_id" text COLLATE "C" NOT NULL,
  "manifest_id" text COLLATE "C" NOT NULL,
  "schema_version" text COLLATE "C" NOT NULL,
  "declaration_key" text COLLATE "C" NOT NULL,
  "scheduler_job_id" text COLLATE "C",
  "status" text COLLATE "C" NOT NULL,
  "job_json" text COLLATE "C" NOT NULL,
  "error" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("agent_id", "manifest_id"),
  UNIQUE ("declaration_key"),
  UNIQUE ("scheduler_job_id")
);

CREATE TABLE "template_installs" (
  "agent_id" text COLLATE "C" NOT NULL,
  "schema_version" text COLLATE "C" NOT NULL,
  "source_kind" text COLLATE "C" NOT NULL,
  "template_name" text COLLATE "C" NOT NULL,
  "template_version" text COLLATE "C" NOT NULL,
  "package_root" text COLLATE "C" NOT NULL,
  "manifest_path" text COLLATE "C" NOT NULL,
  "integrity_kind" text COLLATE "C" NOT NULL,
  "integrity" text COLLATE "C" NOT NULL,
  "source_byte_length" bigint NOT NULL,
  "manifest_schema_version" bigint NOT NULL,
  "plan_integrity" text COLLATE "C" NOT NULL,
  "workspace" text COLLATE "C" NOT NULL,
  "agent_config_digest" text COLLATE "C" NOT NULL,
  "agent_owned_paths_json" text COLLATE "C" NOT NULL,
  "bootstrap_source_path" text COLLATE "C",
  "bootstrap_content_digest" text COLLATE "C",
  "status" text COLLATE "C" NOT NULL,
  "added_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("agent_id"),
  CHECK (("status" IN ('pending', 'workspace_ready', 'config_committed', 'complete', 'partial'))),
  UNIQUE ("workspace")
);

CREATE TABLE "template_mcp_server_refs" (
  "agent_id" text COLLATE "C" NOT NULL,
  "name" text COLLATE "C" NOT NULL,
  "schema_version" text COLLATE "C" NOT NULL,
  "config_digest" text COLLATE "C" NOT NULL,
  "relationship" text COLLATE "C" NOT NULL,
  "origin" text COLLATE "C" NOT NULL,
  "independent_owner" bigint NOT NULL DEFAULT 0,
  "status" text COLLATE "C" NOT NULL,
  "error" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("agent_id", "name"),
  CHECK (("relationship" IN ('managed', 'referenced'))),
  CHECK (("origin" IN ('template-introduced', 'pre-existing'))),
  CHECK (("independent_owner" IN (0, 1)))
);

CREATE TABLE "template_package_refs" (
  "agent_id" text COLLATE "C" NOT NULL,
  "package_kind" text COLLATE "C" NOT NULL,
  "package_source" text COLLATE "C" NOT NULL,
  "package_ref" text COLLATE "C" NOT NULL,
  "package_version" text COLLATE "C" NOT NULL,
  "package_integrity" text COLLATE "C" NOT NULL,
  "schema_version" text COLLATE "C" NOT NULL,
  "template_name" text COLLATE "C" NOT NULL,
  "package_status" text COLLATE "C" NOT NULL,
  "relationship" text COLLATE "C" NOT NULL,
  "origin" text COLLATE "C" NOT NULL,
  "independent_owner" bigint NOT NULL,
  "extension_id" text COLLATE "C",
  "extension_format" text COLLATE "C",
  "extension_detected_format" text COLLATE "C",
  "extension_mapped_json" text COLLATE "C",
  "extension_unavailable_json" text COLLATE "C",
  "extension_adapter_identity" text COLLATE "C",
  "installed_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("agent_id", "package_kind", "package_source", "package_ref", "package_version"),
  CHECK (("relationship" IN ('managed', 'referenced'))),
  CHECK (("origin" IN ('template-introduced', 'pre-existing'))),
  CHECK (("independent_owner" IN (0, 1)))
);

CREATE TABLE "template_workspace_files" (
  "agent_id" text COLLATE "C" NOT NULL,
  "target_path" text COLLATE "C" NOT NULL,
  "schema_version" text COLLATE "C" NOT NULL,
  "workspace" text COLLATE "C" NOT NULL,
  "source_path" text COLLATE "C" NOT NULL,
  "content_digest" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("agent_id", "target_path")
);

CREATE TABLE "web_push_subscriptions" (
  "endpoint_hash" text COLLATE "C" NOT NULL,
  "subscription_id" text COLLATE "C" NOT NULL,
  "endpoint" text COLLATE "C" NOT NULL,
  "p256dh" text COLLATE "C" NOT NULL,
  "auth" text COLLATE "C" NOT NULL,
  "device_id" text COLLATE "C",
  "user_profile_id" text COLLATE "C",
  "preferences_json" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("endpoint_hash"),
  UNIQUE ("subscription_id")
);

CREATE TABLE "worker_environment_credentials" (
  "environment_id" text COLLATE "C" NOT NULL,
  "credential_hash" text COLLATE "C" NOT NULL,
  "bundle_hash" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C",
  "rpc_set_version" bigint NOT NULL,
  "owner_epoch" bigint NOT NULL,
  "expires_at_ms" bigint NOT NULL,
  "delivered_at_ms" bigint,
  PRIMARY KEY ("environment_id"),
  CHECK (("rpc_set_version" >= 1)),
  CHECK (("owner_epoch" >= 0)),
  CHECK (("expires_at_ms" >= 0)),
  CHECK (("delivered_at_ms" >= 0)),
  UNIQUE ("credential_hash")
);

CREATE TABLE "worker_environments" (
  "environment_id" text COLLATE "C" NOT NULL,
  "provider_id" text COLLATE "C" NOT NULL,
  "profile_id" text COLLATE "C" NOT NULL,
  "profile_snapshot_json" text COLLATE "C" NOT NULL,
  "last_activated_at_ms" bigint,
  "preparation_key" text COLLATE "C",
  "preparation_purpose" text COLLATE "C",
  "preparation_demand_at_ms" bigint,
  "preparation_expires_at_ms" bigint,
  "preparation_consumed_at_ms" bigint,
  "provision_operation_id" text COLLATE "C" NOT NULL,
  "lease_id" text COLLATE "C",
  "node_setup_id" text COLLATE "C",
  "node_device_id" text COLLATE "C",
  "ssh_host" text COLLATE "C",
  "ssh_port" bigint,
  "ssh_user" text COLLATE "C",
  "ssh_host_key" text COLLATE "C",
  "ssh_key_ref_json" text COLLATE "C",
  "desktop_json" text COLLATE "C",
  "state" text COLLATE "C" NOT NULL,
  "bootstrap_bundle_hash" text COLLATE "C",
  "bootstrap_openclaw_version" text COLLATE "C",
  "bootstrap_protocol_features_json" text COLLATE "C",
  "bootstrap_install_kind" text COLLATE "C",
  "owner_epoch" bigint NOT NULL DEFAULT 0,
  "teardown_terminal_state" text COLLATE "C",
  "attached_session_ids_json" text COLLATE "C" NOT NULL DEFAULT '[]',
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  "state_changed_at_ms" bigint NOT NULL,
  "idle_since_at_ms" bigint,
  "destroy_requested_at_ms" bigint,
  "last_error" text COLLATE "C",
  "shared_host" bigint,
  "resource_receipt_json" text COLLATE "C",
  "retention_json" text COLLATE "C",
  "provision_source_json" text COLLATE "C",
  PRIMARY KEY ("environment_id"),
  CHECK (("preparation_key" IS NULL AND "preparation_demand_at_ms" IS NULL AND "preparation_expires_at_ms" IS NULL AND "preparation_consumed_at_ms" IS NULL) OR ("preparation_key" IS NOT NULL AND (char_length("preparation_key") = 64) AND ("preparation_key" COLLATE "C" !~ '\\A.*[^0-9a-f].*\\Z') AND "preparation_demand_at_ms" IS NOT NULL AND ("preparation_demand_at_ms" BETWEEN 0 AND 9007199254740991) AND "preparation_expires_at_ms" IS NOT NULL AND ("preparation_expires_at_ms" > "preparation_demand_at_ms") AND ("preparation_expires_at_ms" <= 9007199254740991) AND ("preparation_consumed_at_ms" IS NULL OR (("preparation_consumed_at_ms" >= "preparation_demand_at_ms") AND ("preparation_consumed_at_ms" < "preparation_expires_at_ms"))))),
  CHECK ("ssh_port" IS NULL OR (("ssh_port" >= 1) AND ("ssh_port" <= 65535))),
  CHECK (("state" IN ('requested', 'provisioning', 'bootstrapping', 'ready', 'attached', 'idle', 'draining', 'destroying', 'destroyed', 'failed', 'orphaned'))),
  CHECK (("owner_epoch" >= 0)),
  CHECK (("teardown_terminal_state" IN ('destroyed', 'failed'))),
  UNIQUE ("provision_operation_id")
);

CREATE TABLE "worker_inference_turns" (
  "session_id" text COLLATE "C" NOT NULL,
  "run_epoch" bigint NOT NULL,
  "run_id" text COLLATE "C" NOT NULL,
  "turn_id" text COLLATE "C" NOT NULL,
  "environment_id" text COLLATE "C" NOT NULL,
  "request_hash" text COLLATE "C" NOT NULL,
  "state" text COLLATE "C" NOT NULL,
  "terminal_json" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("session_id", "run_epoch", "run_id", "turn_id"),
  CHECK (("run_epoch" >= 0)),
  CHECK (("state" IN ('pending', 'terminal'))),
  CHECK (("created_at_ms" >= 0)),
  CHECK (("updated_at_ms" >= 0)),
  CHECK ((("state" = 'pending') AND "terminal_json" IS NULL) OR (("state" = 'terminal') AND "terminal_json" IS NOT NULL))
);

CREATE TABLE "worker_session_placements" (
  "session_id" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "execution_mode" text COLLATE "C",
  "state" text COLLATE "C" NOT NULL,
  "environment_id" text COLLATE "C",
  "transition_generation" bigint NOT NULL DEFAULT 0,
  "active_owner_epoch" bigint,
  "workspace_base_manifest_ref" text COLLATE "C",
  "remote_workspace_dir" text COLLATE "C",
  "worker_bundle_hash" text COLLATE "C",
  "last_transcript_ack_cursor" bigint,
  "last_live_event_ack_cursor" bigint,
  "recovery_error" text COLLATE "C",
  "turn_claim_owner" text COLLATE "C",
  "turn_claim_id" text COLLATE "C",
  "turn_claim_run_id" text COLLATE "C",
  "turn_claim_generation" bigint,
  "turn_claim_owner_epoch" bigint,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  "state_changed_at_ms" bigint NOT NULL,
  "terminal_reason" text COLLATE "C",
  "terminal_at_ms" bigint,
  "confirmed_loss_recovery_json" text COLLATE "C",
  PRIMARY KEY ("session_id"),
  CHECK (("execution_mode" IN ('worker-turn', 'remote-exec'))),
  CHECK (("state" IN ('local', 'requested', 'provisioning', 'syncing', 'starting', 'active', 'draining', 'reconciling', 'reclaimed', 'failed'))),
  CHECK (("transition_generation" >= 0)),
  CHECK ("active_owner_epoch" IS NULL OR ("active_owner_epoch" >= 1)),
  CHECK ("last_transcript_ack_cursor" IS NULL OR ("last_transcript_ack_cursor" >= 0)),
  CHECK ("last_live_event_ack_cursor" IS NULL OR ("last_live_event_ack_cursor" >= 0)),
  CHECK (("turn_claim_owner" IN ('local', 'worker'))),
  CHECK ("turn_claim_generation" IS NULL OR ("turn_claim_generation" >= 0)),
  CHECK ("turn_claim_owner_epoch" IS NULL OR ("turn_claim_owner_epoch" >= 1)),
  CHECK ((("state" IN ('local', 'requested')) AND "environment_id" IS NULL AND "active_owner_epoch" IS NULL AND "workspace_base_manifest_ref" IS NULL AND "remote_workspace_dir" IS NULL AND "worker_bundle_hash" IS NULL AND "last_transcript_ack_cursor" IS NULL AND "last_live_event_ack_cursor" IS NULL AND "recovery_error" IS NULL) OR ("state" IS NOT DISTINCT FROM 'provisioning' AND "active_owner_epoch" IS NULL AND "workspace_base_manifest_ref" IS NULL AND "remote_workspace_dir" IS NULL AND "worker_bundle_hash" IS NULL AND "last_transcript_ack_cursor" IS NULL AND "last_live_event_ack_cursor" IS NULL AND "recovery_error" IS NULL) OR ("state" IS NOT DISTINCT FROM 'syncing' AND "environment_id" IS NOT NULL AND "active_owner_epoch" IS NULL AND "workspace_base_manifest_ref" IS NULL AND "remote_workspace_dir" IS NULL AND "worker_bundle_hash" IS NOT NULL AND "last_transcript_ack_cursor" IS NULL AND "last_live_event_ack_cursor" IS NULL AND "recovery_error" IS NULL) OR ("state" IS NOT DISTINCT FROM 'starting' AND "environment_id" IS NOT NULL AND "active_owner_epoch" IS NULL AND "workspace_base_manifest_ref" IS NOT NULL AND "remote_workspace_dir" IS NOT NULL AND "worker_bundle_hash" IS NOT NULL AND "last_transcript_ack_cursor" IS NULL AND "last_live_event_ack_cursor" IS NULL AND "recovery_error" IS NULL) OR (("state" IN ('active', 'draining', 'reconciling')) AND "environment_id" IS NOT NULL AND "active_owner_epoch" IS NOT NULL AND "workspace_base_manifest_ref" IS NOT NULL AND "remote_workspace_dir" IS NOT NULL AND "worker_bundle_hash" IS NOT NULL AND "recovery_error" IS NULL) OR ("state" IS NOT DISTINCT FROM 'reclaimed' AND "environment_id" IS NOT NULL AND "active_owner_epoch" IS NOT NULL AND "workspace_base_manifest_ref" IS NOT NULL AND "remote_workspace_dir" IS NOT NULL AND "worker_bundle_hash" IS NOT NULL AND "recovery_error" IS NULL AND "turn_claim_owner" IS NULL AND "turn_claim_id" IS NULL AND "turn_claim_run_id" IS NULL AND "turn_claim_generation" IS NULL AND "turn_claim_owner_epoch" IS NULL) OR ("state" IS NOT DISTINCT FROM 'failed' AND "recovery_error" IS NOT NULL)),
  CHECK (("turn_claim_owner" IS NULL AND "turn_claim_id" IS NULL AND "turn_claim_run_id" IS NULL AND "turn_claim_generation" IS NULL AND "turn_claim_owner_epoch" IS NULL) OR ("turn_claim_owner" IS NOT DISTINCT FROM 'local' AND "turn_claim_id" IS NOT NULL AND "turn_claim_run_id" IS NOT NULL AND "turn_claim_generation" IS NOT NULL AND "turn_claim_owner_epoch" IS NULL) OR ("turn_claim_owner" IS NOT DISTINCT FROM 'worker' AND "turn_claim_id" IS NOT NULL AND "turn_claim_run_id" IS NOT NULL AND "turn_claim_generation" IS NOT NULL AND "turn_claim_owner_epoch" IS NOT NULL)),
  CHECK ("turn_claim_owner" IS NULL OR ("turn_claim_owner" IS NOT DISTINCT FROM 'local' AND (("state" IN ('local', 'requested', 'failed')) OR (("state" IN ('active', 'draining')) AND "execution_mode" IS NOT DISTINCT FROM 'remote-exec'))) OR ("turn_claim_owner" IS NOT DISTINCT FROM 'worker' AND ("state" IN ('active', 'draining')) AND ("execution_mode" IS NULL OR "execution_mode" IS NOT DISTINCT FROM 'worker-turn') AND "turn_claim_owner_epoch" IS NOT DISTINCT FROM "active_owner_epoch"))
);

CREATE TABLE "worker_session_tool_operations" (
  "source_session_id" text COLLATE "C" NOT NULL,
  "source_claim_id" text COLLATE "C" NOT NULL,
  "tool_call_id" text COLLATE "C" NOT NULL,
  "tool_name" text COLLATE "C" NOT NULL,
  "request_digest" text COLLATE "C" NOT NULL,
  "operation_seed" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "child_session_key" text COLLATE "C",
  "result_json" text COLLATE "C",
  "gateway_instance_id" text COLLATE "C" NOT NULL,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("source_session_id", "source_claim_id", "tool_call_id"),
  CHECK (("tool_name" IN ('sessions_spawn', 'sessions_send'))),
  CHECK (("status" IN ('running', 'succeeded', 'failed', 'unknown')))
);

CREATE TABLE "worker_transcript_commit_heads" (
  "session_id" text COLLATE "C" NOT NULL,
  "run_epoch" bigint NOT NULL,
  "environment_id" text COLLATE "C" NOT NULL,
  "next_seq" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("session_id", "run_epoch"),
  CHECK (("run_epoch" >= 0)),
  CHECK (("next_seq" >= 1)),
  CHECK (("updated_at_ms" >= 0))
);

CREATE TABLE "worker_transcript_commits" (
  "session_id" text COLLATE "C" NOT NULL,
  "run_epoch" bigint NOT NULL,
  "seq" bigint NOT NULL,
  "request_hash" text COLLATE "C" NOT NULL,
  "state" text COLLATE "C" NOT NULL,
  "result_json" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("session_id", "run_epoch", "seq"),
  CHECK (("run_epoch" >= 0)),
  CHECK (("seq" >= 1)),
  CHECK (("state" IN ('pending', 'terminal'))),
  CHECK (("created_at_ms" >= 0)),
  CHECK (("updated_at_ms" >= 0)),
  CHECK ((("state" = 'pending') AND "result_json" IS NULL) OR (("state" = 'terminal') AND "result_json" IS NOT NULL))
);

CREATE TABLE "worker_turn_tool_authorities" (
  "session_id" text COLLATE "C" NOT NULL,
  "environment_id" text COLLATE "C" NOT NULL,
  "owner_epoch" bigint NOT NULL,
  "placement_generation" bigint NOT NULL,
  "claim_id" text COLLATE "C" NOT NULL,
  "run_id" text COLLATE "C" NOT NULL,
  "tool_names_json" text COLLATE "C" NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("session_id"),
  CHECK (("owner_epoch" >= 1)),
  CHECK (("placement_generation" >= 0))
);

CREATE TABLE "worker_workspace_pending_results" (
  "session_id" text COLLATE "C" NOT NULL,
  "environment_id" text COLLATE "C" NOT NULL,
  "owner_epoch" bigint NOT NULL,
  "placement_generation" bigint NOT NULL,
  "claim_id" text COLLATE "C" NOT NULL,
  "run_id" text COLLATE "C" NOT NULL,
  "gateway_instance_id" text COLLATE "C" NOT NULL,
  "recovery_requested_at_ms" bigint,
  "workspace_accepted_at_ms" bigint,
  "staged_result_ref" text COLLATE "C",
  "repository_workspace_id" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "repository_disk_authority_json" text COLLATE "C",
  PRIMARY KEY ("session_id"),
  CHECK (("owner_epoch" >= 1)),
  CHECK (("placement_generation" >= 0))
);

CREATE TABLE "worker_workspace_reconciliations" (
  "session_id" text COLLATE "C" NOT NULL,
  "environment_id" text COLLATE "C" NOT NULL,
  "owner_epoch" bigint NOT NULL,
  "placement_generation" bigint NOT NULL,
  "base_manifest_ref" text COLLATE "C" NOT NULL,
  "current_manifest_ref" text COLLATE "C" NOT NULL,
  "plan_json" text COLLATE "C" NOT NULL,
  "base_pack" bytea NOT NULL,
  "created_at_ms" bigint NOT NULL,
  PRIMARY KEY ("session_id"),
  CHECK (("owner_epoch" >= 1)),
  CHECK (("placement_generation" >= 0)),
  CHECK ((octet_length("base_pack") <= 268435456))
);

CREATE TABLE "workspace_generated_bootstrap_hashes" (
  "workspace_key" text COLLATE "C" NOT NULL,
  "filename" text COLLATE "C" NOT NULL,
  "sha256" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("workspace_key", "filename")
);

CREATE TABLE "workspace_path_aliases" (
  "alias_key" text COLLATE "C" NOT NULL,
  "alias_path" text COLLATE "C" NOT NULL,
  "workspace_key" text COLLATE "C" NOT NULL,
  "workspace_path" text COLLATE "C" NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("alias_key")
);

CREATE TABLE "workspace_setup_state" (
  "workspace_key" text COLLATE "C" NOT NULL,
  "workspace_path" text COLLATE "C",
  "version" bigint,
  "bootstrap_seeded_at" text COLLATE "C",
  "setup_completed_at" text COLLATE "C",
  "updated_at" bigint,
  "attested_at_ms" bigint,
  "attestation_updated_at_ms" bigint,
  "bootstrap_deferred" bigint,
  PRIMARY KEY ("workspace_key"),
  CHECK ("version" IS NULL OR "workspace_path" IS NOT NULL)
);

CREATE TABLE "worktree_provisioned_file_chunks" (
  "worktree_id" text COLLATE "C" NOT NULL,
  "path" text COLLATE "C" NOT NULL,
  "chunk_index" bigint NOT NULL,
  "data" bytea NOT NULL,
  PRIMARY KEY ("worktree_id", "path", "chunk_index"),
  CHECK (("chunk_index" >= 0))
);

CREATE TABLE "worktrees" (
  "id" text COLLATE "C" NOT NULL,
  "repo_fingerprint" text COLLATE "C" NOT NULL,
  "repo_root" text COLLATE "C" NOT NULL,
  "path" text COLLATE "C" NOT NULL,
  "branch" text COLLATE "C" NOT NULL,
  "base_ref" text COLLATE "C" NOT NULL,
  "owner_kind" text COLLATE "C" NOT NULL,
  "owner_id" text COLLATE "C",
  "snapshot_ref" text COLLATE "C",
  "provisioned_paths_json" text COLLATE "C",
  "created_at" bigint NOT NULL,
  "last_active_at" bigint NOT NULL,
  "removed_at" bigint,
  "run_end_cleanup_json" text COLLATE "C",
  "gc_protection_json" text COLLATE "C",
  PRIMARY KEY ("id"),
  CHECK (("owner_kind" IN ('manual', 'workboard', 'session')))
);

CREATE INDEX "idx_acp_replay_sessions_key_updated" ON "acp_replay_sessions" (("session_key") ASC, ("complete") ASC, ("updated_at") DESC, ("session_id") ASC);

CREATE INDEX "idx_acp_replay_sessions_updated" ON "acp_replay_sessions" (("updated_at") DESC, ("session_id") ASC);

CREATE INDEX "idx_acp_sessions_agent_activity" ON "acp_sessions" (("agent") ASC, ("last_activity_at") DESC, ("session_key") ASC);

CREATE INDEX "idx_acp_sessions_resume_acpx" ON "acp_sessions" (("resume_acpx_session_id") ASC NULLS FIRST);

CREATE INDEX "idx_acp_sessions_resume_agent" ON "acp_sessions" (("resume_agent_session_id") ASC NULLS FIRST);

CREATE INDEX "idx_acp_sessions_state_activity" ON "acp_sessions" (("state") ASC, ("last_activity_at") DESC, ("session_key") ASC);

CREATE INDEX "idx_apns_registrations_updated" ON "apns_registrations" (("updated_at_ms") DESC, ("node_id") ASC);

CREATE INDEX "idx_audit_events_agent_sequence" ON "audit_events" (("agent_id") ASC NULLS FIRST, ("sequence") DESC);

CREATE INDEX "idx_audit_events_channel_sequence" ON "audit_events" (("channel") ASC NULLS FIRST, ("sequence") DESC);

CREATE INDEX "idx_audit_events_direction_sequence" ON "audit_events" (("direction") ASC NULLS FIRST, ("sequence") DESC);

CREATE INDEX "idx_audit_events_kind_sequence" ON "audit_events" (("kind") ASC, ("sequence") DESC);

CREATE INDEX "idx_audit_events_run_sequence" ON "audit_events" (("run_id") ASC NULLS FIRST, ("sequence") DESC);

CREATE INDEX "idx_audit_events_session_sequence" ON "audit_events" (("session_key") ASC NULLS FIRST, ("sequence") DESC);

CREATE INDEX "idx_audit_events_status_sequence" ON "audit_events" (("status") ASC, ("sequence") DESC);

CREATE INDEX "idx_audit_events_time" ON "audit_events" (("occurred_at") DESC, ("sequence") DESC);

CREATE INDEX "idx_backup_runs_created" ON "backup_runs" (("created_at") DESC, ("id") ASC);

CREATE INDEX "capture_events_flow_idx" ON "capture_events" (("flow_id") ASC, ("ts") ASC);

CREATE INDEX "capture_events_session_ts_idx" ON "capture_events" (("session_id") ASC, ("ts") ASC);

CREATE INDEX "idx_channel_ingress_claims" ON "channel_ingress_events" (("queue_name") ASC, ("status") ASC, ("claimed_at") ASC NULLS FIRST);

CREATE INDEX "idx_channel_ingress_lane" ON "channel_ingress_events" (("queue_name") ASC, ("status") ASC, ("lane_key") ASC NULLS FIRST);

CREATE INDEX "idx_channel_ingress_pending" ON "channel_ingress_events" (("queue_name") ASC, ("status") ASC, ("received_at") ASC, ("event_id") ASC);

CREATE INDEX "idx_channel_pairing_allow_account" ON "channel_pairing_allow_entries" (("channel_key") ASC, ("account_id") ASC, ("sort_order") ASC, ("entry") ASC);

CREATE INDEX "idx_channel_pairing_requests_code" ON "channel_pairing_requests" (("channel_key") ASC, ("code") ASC);

CREATE INDEX "idx_channel_pairing_requests_created" ON "channel_pairing_requests" (("channel_key") ASC, ("created_at") ASC, ("request_id") ASC);

CREATE INDEX "idx_cron_job_scratch_store_updated" ON "cron_job_scratch" (("store_key") ASC, ("updated_at_ms") DESC, ("job_id") ASC);

CREATE INDEX "idx_cron_jobs_store_order" ON "cron_jobs" (("store_key") ASC, ("sort_order") ASC, ("updated_at") ASC, ("job_id") ASC);

CREATE INDEX "idx_current_conversation_bindings_conversation" ON "current_conversation_bindings" (("channel") ASC, ("account_id") ASC, ("conversation_kind") ASC, ("conversation_id") ASC);

CREATE INDEX "idx_current_conversation_bindings_expires" ON "current_conversation_bindings" (("expires_at") ASC NULLS FIRST, ("binding_key") ASC);

CREATE INDEX "idx_current_conversation_bindings_target" ON "current_conversation_bindings" (("target_session_key") ASC, ("updated_at") DESC, ("binding_key") ASC);

CREATE INDEX "idx_delivery_queue_bounded_retention" ON "delivery_queue_entries" (("queue_name") ASC, ("retention_id_prefix") ASC, ("enqueued_at") DESC, ("id") DESC) WHERE ("status" IN ('completed', 'failed')) AND ("recovery_state" = 'completed_bounded') AND "retention_id_prefix" IS NOT NULL;

CREATE INDEX "idx_delivery_queue_failed" ON "delivery_queue_entries" (("status") ASC, ("queue_name") ASC, ("failed_at") ASC NULLS FIRST, ("id") ASC);

CREATE INDEX "idx_delivery_queue_pending" ON "delivery_queue_entries" (("queue_name") ASC, ("status") ASC, ("enqueued_at") ASC, ("id") ASC);

CREATE INDEX "idx_delivery_queue_session" ON "delivery_queue_entries" (("queue_name") ASC, ("status") ASC, ("session_key") ASC, ("enqueued_at") ASC, ("id") ASC) WHERE "session_key" IS NOT NULL;

CREATE INDEX "idx_delivery_queue_target" ON "delivery_queue_entries" (("queue_name") ASC, ("status") ASC, ("channel") ASC, ("target") ASC, ("enqueued_at") ASC, ("id") ASC) WHERE "channel" IS NOT NULL AND "target" IS NOT NULL;

CREATE INDEX "idx_device_bootstrap_tokens_ts" ON "device_bootstrap_tokens" (("ts") ASC);

CREATE INDEX "idx_device_pairing_paired_approved" ON "device_pairing_paired" (("approved_at_ms") DESC, ("device_id") ASC);

CREATE INDEX "idx_device_pairing_pending_device" ON "device_pairing_pending" (("device_id") ASC, ("ts") DESC);

CREATE INDEX "idx_diagnostic_events_scope_sequence" ON "diagnostic_events" (("scope") ASC, ("sequence") ASC, ("event_key") ASC);

CREATE INDEX "idx_flow_runs_owner_key" ON "flow_runs" (("owner_key") ASC);

CREATE INDEX "idx_flow_runs_status" ON "flow_runs" (("status") ASC);

CREATE INDEX "idx_flow_runs_updated_at" ON "flow_runs" (("updated_at") ASC);

CREATE INDEX "idx_gateway_boot_lifecycle_started" ON "gateway_boot_lifecycle" (("started_at_ms") ASC);

CREATE INDEX "idx_gateway_restart_handoff_expiry" ON "gateway_restart_handoff" (("expires_at") ASC, ("pid") ASC);

CREATE INDEX "idx_gateway_restart_sentinel_ts" ON "gateway_restart_sentinel" (("ts") DESC, ("sentinel_key") ASC);

CREATE INDEX "idx_macos_port_guardian_records_port" ON "macos_port_guardian_records" (("port") ASC, ("timestamp") DESC);

CREATE INDEX "idx_managed_outgoing_images_agent_message" ON "managed_outgoing_image_records" (("session_key") ASC, ("agent_id") ASC NULLS FIRST, ("message_id") ASC, ("attachment_id") ASC) WHERE "message_id" IS NOT NULL;

CREATE INDEX "idx_managed_outgoing_images_agent_session" ON "managed_outgoing_image_records" (("session_key") ASC, ("agent_id") ASC NULLS FIRST, ("created_at") DESC, ("attachment_id") ASC);

CREATE INDEX "idx_managed_outgoing_images_message" ON "managed_outgoing_image_records" (("session_key") ASC, ("message_id") ASC, ("attachment_id") ASC) WHERE "message_id" IS NOT NULL;

CREATE INDEX "idx_managed_outgoing_images_session" ON "managed_outgoing_image_records" (("session_key") ASC, ("created_at") DESC, ("attachment_id") ASC);

CREATE INDEX "idx_meeting_transcript_sessions_account" ON "meeting_transcript_sessions" (("source_account_id") ASC NULLS FIRST);

CREATE INDEX "idx_meeting_transcript_sessions_agent" ON "meeting_transcript_sessions" (("metadata_agent_id") ASC NULLS FIRST);

CREATE INDEX "idx_meeting_transcript_sessions_chronology" ON "meeting_transcript_sessions" (("started_at_ms") DESC NULLS LAST, ("session_id") ASC, ("started_at") ASC);

CREATE INDEX "idx_meeting_transcript_sessions_export_key" ON "meeting_transcript_sessions" (("export_key") ASC);

CREATE INDEX "idx_meeting_transcript_sessions_id" ON "meeting_transcript_sessions" (("session_id") ASC, ("started_at") DESC);

CREATE INDEX "idx_meeting_transcript_sessions_slug" ON "meeting_transcript_sessions" (("session_slug") ASC, ("started_at") DESC);

CREATE INDEX "idx_meeting_transcript_sessions_source" ON "meeting_transcript_sessions" (("provider_id") ASC, ("source_account_id") ASC NULLS FIRST, ("source_guild_id") ASC NULLS FIRST, ("source_channel_id") ASC NULLS FIRST, ("source_meeting_url") ASC NULLS FIRST, ("source_thread_ts") ASC NULLS FIRST, ("source_file_id") ASC NULLS FIRST, ("stopped_at") DESC NULLS LAST, ("started_at") DESC, ("session_id") ASC);

CREATE INDEX "idx_meeting_transcript_sessions_started" ON "meeting_transcript_sessions" (("started_at") DESC, ("session_id") ASC);

CREATE INDEX "idx_meeting_transcript_utterances_id" ON "meeting_transcript_utterances" (("session_id") ASC, ("session_started_at") ASC, ("utterance_id") ASC) WHERE "utterance_id" IS NOT NULL;

CREATE INDEX "idx_migration_runs_started" ON "migration_runs" (("started_at") DESC, ("id") ASC);

CREATE INDEX "idx_migration_sources_path" ON "migration_sources" (("source_path") ASC, ("migration_kind") ASC, ("target_table") ASC);

CREATE INDEX "idx_migration_sources_run" ON "migration_sources" (("last_run_id") ASC, ("source_path") ASC);

CREATE INDEX "idx_native_hook_relay_bridges_expires" ON "native_hook_relay_bridges" (("expires_at_ms") ASC, ("relay_id") ASC);

CREATE INDEX "idx_official_external_plugin_catalog_snapshots_updated" ON "official_external_plugin_catalog_snapshots" (("updated_at_ms") DESC, ("feed_url") ASC);

CREATE UNIQUE INDEX "idx_operator_approvals_cursor_id" ON "operator_approvals" (("cursor_id") ASC);

CREATE UNIQUE INDEX "idx_operator_approvals_resolution_ref" ON "operator_approvals" (("resolution_ref") ASC);

CREATE INDEX "idx_operator_approvals_resolved" ON "operator_approvals" (("resolved_at_ms") ASC, ("approval_id") ASC) WHERE "resolved_at_ms" IS NOT NULL;

CREATE INDEX "idx_operator_approvals_runtime_pending" ON "operator_approvals" (("runtime_epoch") ASC, ("approval_id") ASC) WHERE ("status" = 'pending');

CREATE INDEX "idx_operator_approvals_source_run_resolved" ON "operator_approvals" (("source_run_id") ASC, ("resolved_at_ms") ASC, ("approval_id") ASC) WHERE "source_run_id" IS NOT NULL AND "resolved_at_ms" IS NOT NULL;

CREATE INDEX "idx_operator_approvals_source_session_created" ON "operator_approvals" (("source_session_key") ASC NULLS FIRST, ("created_at_ms") DESC, ("approval_id") ASC);

CREATE INDEX "idx_operator_approvals_status_expiry" ON "operator_approvals" (("status") ASC, ("expires_at_ms") ASC, ("approval_id") ASC);

CREATE INDEX "idx_plugin_binding_approvals_plugin" ON "plugin_binding_approvals" (("plugin_id") ASC, ("approved_at") DESC);

CREATE INDEX "idx_plugin_blob_expiry" ON "plugin_blob_entries" (("expires_at") ASC) WHERE "expires_at" IS NOT NULL;

CREATE INDEX "idx_plugin_blob_listing" ON "plugin_blob_entries" (("plugin_id") ASC, ("namespace") ASC, ("created_at") ASC, ("entry_key") ASC);

CREATE INDEX "idx_plugin_state_expiry" ON "plugin_state_entries" (("expires_at") ASC) WHERE "expires_at" IS NOT NULL;

CREATE INDEX "idx_plugin_state_listing" ON "plugin_state_entries" (("plugin_id") ASC, ("namespace") ASC, ("created_at") ASC, ("entry_key") ASC, ("expires_at") ASC NULLS FIRST);

CREATE INDEX "idx_sandbox_registry_last_used" ON "sandbox_registry_entries" (("registry_kind") ASC, ("last_used_at_ms") DESC, ("container_name") ASC) WHERE "last_used_at_ms" IS NOT NULL;

CREATE INDEX "idx_sandbox_registry_session" ON "sandbox_registry_entries" (("registry_kind") ASC, ("session_key") ASC, ("last_used_at_ms") DESC NULLS LAST, ("container_name") ASC) WHERE "session_key" IS NOT NULL;

CREATE INDEX "idx_sandbox_registry_updated" ON "sandbox_registry_entries" (("registry_kind") ASC, ("updated_at") DESC, ("container_name") ASC);

CREATE INDEX "idx_session_state_events_session_sequence" ON "session_state_events" (("session_key") ASC, ("sequence") DESC);

CREATE INDEX "idx_session_state_events_time" ON "session_state_events" (("occurred_at") DESC, ("sequence") DESC);

CREATE INDEX "idx_session_upstream_links_catalog_id" ON "session_upstream_links" (("catalog_id") ASC);

CREATE INDEX "idx_session_watch_cursors_target" ON "session_watch_cursors" (("target_session_key") ASC);

CREATE INDEX "idx_skill_uploads_expiry" ON "skill_uploads" (("expires_at") ASC);

CREATE INDEX "idx_skill_uploads_idempotency" ON "skill_uploads" (("idempotency_key_hash") ASC) WHERE "idempotency_key_hash" IS NOT NULL;

CREATE INDEX "idx_state_leases_expiry" ON "state_leases" (("expires_at") ASC, ("scope") ASC, ("lease_key") ASC) WHERE "expires_at" IS NOT NULL;

CREATE INDEX "idx_state_leases_owner" ON "state_leases" (("owner") ASC);

CREATE INDEX "idx_subagent_runs_child_session_key" ON "subagent_runs" (("child_session_key") ASC, ("created_at") DESC, ("run_id") ASC);

CREATE INDEX "idx_subagent_runs_controller_session_key" ON "subagent_runs" (("controller_session_key") ASC NULLS FIRST, ("created_at") DESC, ("run_id") ASC);

CREATE INDEX "idx_subagent_runs_requester_session_key" ON "subagent_runs" (("requester_session_key") ASC, ("created_at") DESC, ("run_id") ASC);

CREATE INDEX "idx_task_runs_cron_runtime_order" ON "task_runs" (("runtime") ASC, ("created_at") ASC, ("task_id") ASC) WHERE ("runtime" = 'cron');

CREATE INDEX "idx_task_runs_cron_source_order" ON "task_runs" (("source_id") ASC NULLS FIRST, ("created_at") ASC, ("task_id") ASC) WHERE ("runtime" = 'cron');

CREATE INDEX "idx_task_runs_runtime_run" ON "task_runs" (("runtime") ASC, ("run_id") ASC NULLS FIRST, ("source_id") ASC NULLS FIRST, ("created_at") ASC, ("task_id") ASC);

CREATE INDEX "idx_web_push_subscriptions_updated" ON "web_push_subscriptions" (("updated_at_ms") DESC, ("subscription_id") ASC);

CREATE UNIQUE INDEX "idx_worker_environments_provider_lease" ON "worker_environments" (("provider_id") ASC, ("lease_id") ASC) WHERE "lease_id" IS NOT NULL;

CREATE INDEX "idx_worker_environments_terminal_changed" ON "worker_environments" (("state_changed_at_ms") ASC, ("environment_id") ASC);

CREATE UNIQUE INDEX "idx_worker_inference_turns_pending_run" ON "worker_inference_turns" (("session_id") ASC, ("run_epoch") ASC, ("run_id") ASC) WHERE ("state" = 'pending');

CREATE INDEX "idx_worker_session_placements_environment" ON "worker_session_placements" (("environment_id") ASC) WHERE "environment_id" IS NOT NULL;

CREATE INDEX "idx_worker_session_placements_reconcile" ON "worker_session_placements" (("updated_at_ms") ASC, ("session_id") ASC);

CREATE INDEX "idx_worker_session_placements_session_key" ON "worker_session_placements" (("agent_id") ASC, ("session_key") ASC);

CREATE INDEX "idx_workspace_path_aliases_workspace" ON "workspace_path_aliases" (("workspace_key") ASC);

CREATE INDEX "idx_workspace_setup_state_path" ON "workspace_setup_state" (("workspace_path") ASC NULLS FIRST);

CREATE INDEX "idx_worktrees_removed_at" ON "worktrees" (("removed_at") ASC NULLS FIRST);

CREATE INDEX "idx_worktrees_repo_fingerprint" ON "worktrees" (("repo_fingerprint") ASC);

ALTER TABLE "acp_replay_events" ADD FOREIGN KEY ("session_id") REFERENCES "acp_replay_sessions" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "capture_events" ADD FOREIGN KEY ("data_blob_id") REFERENCES "capture_blobs" ("blob_id") ON UPDATE NO ACTION ON DELETE SET NULL NOT DEFERRABLE;

ALTER TABLE "capture_events" ADD FOREIGN KEY ("session_id") REFERENCES "capture_sessions" ("id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "meeting_transcript_summaries" ADD FOREIGN KEY ("session_id", "session_started_at") REFERENCES "meeting_transcript_sessions" ("session_id", "started_at") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "meeting_transcript_utterances" ADD FOREIGN KEY ("session_id", "session_started_at") REFERENCES "meeting_transcript_sessions" ("session_id", "started_at") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "migration_sources" ADD FOREIGN KEY ("last_run_id") REFERENCES "migration_runs" ("id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "skill_upload_chunks" ADD FOREIGN KEY ("upload_id") REFERENCES "skill_uploads" ("upload_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "task_delivery_state" ADD FOREIGN KEY ("task_id") REFERENCES "task_runs" ("task_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "worker_environment_credentials" ADD FOREIGN KEY ("environment_id") REFERENCES "worker_environments" ("environment_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "worker_inference_turns" ADD FOREIGN KEY ("environment_id") REFERENCES "worker_environments" ("environment_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "worker_session_tool_operations" ADD FOREIGN KEY ("source_session_id") REFERENCES "worker_session_placements" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "worker_transcript_commits" ADD FOREIGN KEY ("session_id", "run_epoch") REFERENCES "worker_transcript_commit_heads" ("session_id", "run_epoch") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "worker_turn_tool_authorities" ADD FOREIGN KEY ("session_id") REFERENCES "worker_session_placements" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "worker_workspace_pending_results" ADD FOREIGN KEY ("session_id") REFERENCES "worker_session_placements" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "worker_workspace_reconciliations" ADD FOREIGN KEY ("session_id") REFERENCES "worker_session_placements" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "workspace_generated_bootstrap_hashes" ADD FOREIGN KEY ("workspace_key") REFERENCES "workspace_setup_state" ("workspace_key") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`;return Object.defineProperty(this,"eagerSql",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get operatorRecoveryV25Sql(){let e=`-- Generated v24-to-v25 metadata-only transition; the engine owner publishes openclaw_schema_meta.
-- Subagent operator recovery requires the new reader; catalog and retained rows are unchanged.
UPDATE schema_meta SET schema_version = 25 WHERE meta_key = 'primary' AND schema_version = 24;
UPDATE config_machine_state SET value_json = '25' WHERE state_key = 'state.schema.contentVersion' AND value_json = '24';
`;return Object.defineProperty(this,"operatorRecoveryV25Sql",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get preWriteIndexesV27Sql(){let e={acp_replay_events:`CREATE INDEX "idx_acp_replay_events_session_seq" ON "acp_replay_events" (("session_id") ASC NULLS FIRST, ("seq") ASC NULLS FIRST);`,skill_usage:`CREATE INDEX "idx_skill_usage_key" ON "skill_usage" (("skill_key") ASC NULLS FIRST, ("skill_file") ASC NULLS FIRST);`,state_leases:`CREATE INDEX "idx_state_leases_owner" ON "state_leases" (("owner") ASC NULLS FIRST, ("updated_at") DESC NULLS LAST);`};return Object.defineProperty(this,"preWriteIndexesV27Sql",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get writeIndexesV27Sql(){let e=`
  DROP INDEX IF EXISTS idx_acp_replay_events_session_seq;
  DROP INDEX IF EXISTS idx_skill_usage_key;
  DROP INDEX IF EXISTS idx_state_leases_owner;

CREATE INDEX "idx_state_leases_owner" ON "state_leases" (("owner") ASC NULLS FIRST);`;return Object.defineProperty(this,"writeIndexesV27Sql",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get clientCredentialV29Sql(){let e=`-- Generated v28-to-v29 publication after the local credential owner has verified and retired source rows.
UPDATE schema_meta SET schema_version = 29 WHERE meta_key = 'primary' AND schema_version = 28;
`;return Object.defineProperty(this,"clientCredentialV29Sql",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get workspaceCasV35Sql(){let e=`-- Generated DDL-only v34-to-v35 transition; reconciliation converts retained rows online.
DO $workspace_cas$ BEGIN
IF to_regclass('local_workspace_projections') IS NOT NULL THEN
ALTER TABLE "local_workspace_projections" ADD COLUMN "tree_root_digest" bytea;
ALTER TABLE "local_workspace_projections" ADD COLUMN "source_paths_digest" bytea;
ALTER TABLE "local_workspace_projections" ADD COLUMN "canonical_fingerprints" bytea;
ALTER TABLE "local_workspace_projections" ADD COLUMN "projection_fingerprints" bytea;
CREATE TABLE "local_workspace_source_path_sets" (
  "path_digest" bytea NOT NULL,
  "paths_zstd" bytea NOT NULL,
  "sweep_epoch" bigint NOT NULL,
  PRIMARY KEY ("path_digest"),
  CHECK ((octet_length("path_digest") = 32))
);
CREATE TABLE "local_workspace_tree_packs" (
  "tree_digest" bytea NOT NULL,
  "records_json" text COLLATE "C" NOT NULL,
  "children_json" text COLLATE "C" NOT NULL,
  "sweep_epoch" bigint NOT NULL,
  PRIMARY KEY ("tree_digest"),
  CHECK ((octet_length("tree_digest") = 32))
);
END IF; END $workspace_cas$;
`;return Object.defineProperty(this,"workspaceCasV35Sql",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get clientCredentialSource(){let e={sql:`CREATE TABLE "device_auth_tokens" (
  "device_id" text COLLATE "C" NOT NULL,
  "role" text COLLATE "C" NOT NULL,
  "token" text COLLATE "C" NOT NULL,
  "scopes_json" text COLLATE "C" NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("device_id", "role")
);

CREATE TABLE "device_identities" (
  "identity_key" text COLLATE "C" NOT NULL,
  "device_id" text COLLATE "C" NOT NULL,
  "public_key_pem" text COLLATE "C" NOT NULL,
  "private_key_pem" text COLLATE "C" NOT NULL,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("identity_key")
);

CREATE TABLE "gateway_origin_device_tokens" (
  "gateway_scope" text COLLATE "C" NOT NULL,
  "device_id" text COLLATE "C" NOT NULL,
  "role" text COLLATE "C" NOT NULL,
  "token" text COLLATE "C" NOT NULL,
  "scopes_json" text COLLATE "C" NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("gateway_scope", "device_id", "role")
);

CREATE INDEX "idx_device_auth_tokens_updated" ON "device_auth_tokens" (("updated_at_ms") DESC NULLS LAST, ("device_id") ASC NULLS FIRST, ("role") ASC NULLS FIRST);

CREATE INDEX "idx_device_identities_device" ON "device_identities" (("device_id") ASC NULLS FIRST, ("updated_at_ms") DESC NULLS LAST);`,preData:[0,926],postData:[926,1225],tables:[{name:`device_auth_tokens`,identities:[]},{name:`device_identities`,identities:[]},{name:`gateway_origin_device_tokens`,identities:[]}],expectedCatalog:[{table:`device_auth_tokens`,kind:`table`,value:null},{table:`device_auth_tokens`,kind:`column`,value:{name:`device_id`,type:`text`,nullable:!1,identity:!1,default:null,position:1}},{table:`device_auth_tokens`,kind:`column`,value:{name:`role`,type:`text`,nullable:!1,identity:!1,default:null,position:2}},{table:`device_auth_tokens`,kind:`column`,value:{name:`token`,type:`text`,nullable:!1,identity:!1,default:null,position:3}},{table:`device_auth_tokens`,kind:`column`,value:{name:`scopes_json`,type:`text`,nullable:!1,identity:!1,default:null,position:4}},{table:`device_auth_tokens`,kind:`column`,value:{name:`updated_at_ms`,type:`bigint`,nullable:!1,identity:!1,default:null,position:5}},{table:`device_auth_tokens`,kind:`primaryKey`,value:[`device_id`,`role`]},{table:`device_auth_tokens`,kind:`indexes`,value:2},{table:`device_auth_tokens`,kind:`checks`,value:0},{table:`device_identities`,kind:`table`,value:null},{table:`device_identities`,kind:`column`,value:{name:`identity_key`,type:`text`,nullable:!1,identity:!1,default:null,position:1}},{table:`device_identities`,kind:`column`,value:{name:`device_id`,type:`text`,nullable:!1,identity:!1,default:null,position:2}},{table:`device_identities`,kind:`column`,value:{name:`public_key_pem`,type:`text`,nullable:!1,identity:!1,default:null,position:3}},{table:`device_identities`,kind:`column`,value:{name:`private_key_pem`,type:`text`,nullable:!1,identity:!1,default:null,position:4}},{table:`device_identities`,kind:`column`,value:{name:`created_at_ms`,type:`bigint`,nullable:!1,identity:!1,default:null,position:5}},{table:`device_identities`,kind:`column`,value:{name:`updated_at_ms`,type:`bigint`,nullable:!1,identity:!1,default:null,position:6}},{table:`device_identities`,kind:`primaryKey`,value:[`identity_key`]},{table:`device_identities`,kind:`indexes`,value:2},{table:`device_identities`,kind:`checks`,value:0},{table:`gateway_origin_device_tokens`,kind:`table`,value:null},{table:`gateway_origin_device_tokens`,kind:`column`,value:{name:`gateway_scope`,type:`text`,nullable:!1,identity:!1,default:null,position:1}},{table:`gateway_origin_device_tokens`,kind:`column`,value:{name:`device_id`,type:`text`,nullable:!1,identity:!1,default:null,position:2}},{table:`gateway_origin_device_tokens`,kind:`column`,value:{name:`role`,type:`text`,nullable:!1,identity:!1,default:null,position:3}},{table:`gateway_origin_device_tokens`,kind:`column`,value:{name:`token`,type:`text`,nullable:!1,identity:!1,default:null,position:4}},{table:`gateway_origin_device_tokens`,kind:`column`,value:{name:`scopes_json`,type:`text`,nullable:!1,identity:!1,default:null,position:5}},{table:`gateway_origin_device_tokens`,kind:`column`,value:{name:`updated_at_ms`,type:`bigint`,nullable:!1,identity:!1,default:null,position:6}},{table:`gateway_origin_device_tokens`,kind:`primaryKey`,value:[`gateway_scope`,`device_id`,`role`]},{table:`gateway_origin_device_tokens`,kind:`indexes`,value:1},{table:`gateway_origin_device_tokens`,kind:`checks`,value:0}]};return Object.defineProperty(this,"clientCredentialSource",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get fragments(){let e=[{id:`local_workspace_projections`,tables:[`local_workspace_projections`,`local_workspace_manifest_nodes`,`local_workspace_tree_packs`,`local_workspace_source_path_sets`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "local_workspace_manifest_nodes" (
  "worktree_id" text COLLATE "C" NOT NULL,
  "path" text COLLATE "C" NOT NULL,
  "node_json" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("worktree_id", "path")
);

CREATE TABLE "local_workspace_projections" (
  "worktree_id" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C" NOT NULL,
  "lifecycle_revision" text COLLATE "C",
  "projection_path" text COLLATE "C" NOT NULL,
  "base_commit" text COLLATE "C" NOT NULL,
  "source_paths_json" text COLLATE "C" NOT NULL,
  "baseline_json" text COLLATE "C",
  "baseline_ref" text COLLATE "C",
  "pending_ref" text COLLATE "C",
  "pending_target" text COLLATE "C",
  "paused_runtimes_json" text COLLATE "C",
  "journal_json" text COLLATE "C",
  "journal_pack" bytea,
  "revision" bigint NOT NULL DEFAULT 0,
  "created_at_ms" bigint NOT NULL,
  "checkpoint_json" text COLLATE "C",
  "tree_root_digest" bytea,
  "source_paths_digest" bytea,
  "canonical_fingerprints" bytea,
  "projection_fingerprints" bytea,
  PRIMARY KEY ("worktree_id"),
  CHECK (("pending_target" IN ('canonical', 'projection'))),
  CHECK ("journal_pack" IS NULL OR (octet_length("journal_pack") <= 268435456)),
  CHECK (("revision" >= 0)),
  CHECK ("baseline_json" IS NULL OR "baseline_ref" IS NOT NULL),
  CHECK ((("journal_json" IS NULL) = ("journal_pack" IS NULL))),
  UNIQUE ("projection_path")
);

CREATE TABLE "local_workspace_source_path_sets" (
  "path_digest" bytea NOT NULL,
  "paths_zstd" bytea NOT NULL,
  "sweep_epoch" bigint NOT NULL,
  PRIMARY KEY ("path_digest"),
  CHECK ((octet_length("path_digest") = 32))
);

CREATE TABLE "local_workspace_tree_packs" (
  "tree_digest" bytea NOT NULL,
  "records_json" text COLLATE "C" NOT NULL,
  "children_json" text COLLATE "C" NOT NULL,
  "sweep_epoch" bigint NOT NULL,
  PRIMARY KEY ("tree_digest"),
  CHECK ((octet_length("tree_digest") = 32))
);

ALTER TABLE "local_workspace_manifest_nodes" ADD FOREIGN KEY ("worktree_id") REFERENCES "local_workspace_projections" ("worktree_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`user_profiles`,tables:[`user_profiles`,`user_profile_emails`,`user_profile_identities`],indexes:[`idx_user_profile_emails_profile_id`,`idx_user_profile_identities_profile_id`,`idx_user_profile_identities_authorization`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "user_profile_emails" (
  "email" text COLLATE "C" NOT NULL,
  "profile_id" text COLLATE "C" NOT NULL,
  "binding_id" text COLLATE "C",
  "created_at" bigint NOT NULL,
  PRIMARY KEY ("email")
);

CREATE TABLE "user_profile_identities" (
  "provider" text COLLATE "C" NOT NULL,
  "subject" text COLLATE "C" NOT NULL,
  "profile_id" text COLLATE "C" NOT NULL,
  "canonical_login" text COLLATE "C",
  "verified_email_json" text COLLATE "C",
  "created_at" bigint NOT NULL,
  "authorization_id" text COLLATE "C",
  "authorization_basis_json" text COLLATE "C",
  PRIMARY KEY ("provider", "subject")
);

CREATE TABLE "user_profiles" (
  "id" text COLLATE "C" NOT NULL,
  "display_name" text COLLATE "C",
  "primary_github_account_id" bigint,
  "avatar" bytea,
  "avatar_mime" text COLLATE "C",
  "avatar_sha256" text COLLATE "C",
  "merged_into" text COLLATE "C",
  "role" text COLLATE "C",
  "created_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("id")
);

CREATE INDEX "idx_user_profile_emails_profile_id" ON "user_profile_emails" (("profile_id") ASC);

CREATE UNIQUE INDEX "idx_user_profile_identities_authorization" ON "user_profile_identities" (("authorization_id") ASC NULLS FIRST);

CREATE INDEX "idx_user_profile_identities_profile_id" ON "user_profile_identities" (("profile_id") ASC);
`},{id:`skill_library_entries`,tables:[`skill_library_entries`,`skill_library_revisions`,`skill_library_events`,`skill_library_uploads`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "skill_library_entries" (
  "skill_id" text COLLATE "C" NOT NULL,
  "owner_profile_id" text COLLATE "C",
  "author_profile_id" text COLLATE "C" NOT NULL,
  "slug" text COLLATE "C" NOT NULL,
  "current_revision" text COLLATE "C" NOT NULL,
  "shared" bigint NOT NULL,
  "enabled" bigint NOT NULL,
  "removed" bigint NOT NULL,
  "created_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("skill_id")
);

CREATE TABLE "skill_library_events" (
  "event_id" text COLLATE "C" NOT NULL,
  "skill_id" text COLLATE "C" NOT NULL,
  "revision" text COLLATE "C" NOT NULL,
  "action" text COLLATE "C" NOT NULL,
  "actor_profile_id" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  PRIMARY KEY ("event_id")
);

CREATE TABLE "skill_library_revisions" (
  "skill_id" text COLLATE "C" NOT NULL,
  "revision" text COLLATE "C" NOT NULL,
  "description" text COLLATE "C" NOT NULL,
  "files_json" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  PRIMARY KEY ("skill_id", "revision")
);

CREATE TABLE "skill_library_uploads" (
  "upload_id" text COLLATE "C" NOT NULL,
  "owner_profile_id" text COLLATE "C" NOT NULL,
  "slug" text COLLATE "C" NOT NULL,
  "size_bytes" bigint NOT NULL,
  "sha256" text COLLATE "C" NOT NULL,
  "archive_blob" bytea NOT NULL,
  "expires_at" bigint NOT NULL,
  "published_skill_id" text COLLATE "C",
  PRIMARY KEY ("upload_id")
);
`},{id:`operator_approval_standing_grants`,tables:[`operator_approval_standing_grants`,`operator_approval_standing_grant_generations`],indexes:[`idx_operator_approval_standing_grants_binding`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "operator_approval_standing_grant_generations" (
  "grant_id" text COLLATE "C" NOT NULL,
  "job_definition_generation" bigint NOT NULL,
  PRIMARY KEY ("grant_id"),
  CHECK (("job_definition_generation" >= 1))
);

CREATE TABLE "operator_approval_standing_grants" (
  "grant_id" text COLLATE "C" NOT NULL,
  "minted_by_approval_id" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "cron_job_id" text COLLATE "C" NOT NULL,
  "job_config_revision" text COLLATE "C" NOT NULL,
  "operation_binding" text COLLATE "C" NOT NULL,
  "created_at_ms" bigint NOT NULL,
  "expires_at_ms" bigint,
  "revoked_at_ms" bigint,
  "revoked_by" text COLLATE "C",
  "last_used_at_ms" bigint,
  "use_count" bigint NOT NULL DEFAULT 0,
  PRIMARY KEY ("grant_id"),
  CHECK ((char_length("grant_id") > 0)),
  CHECK ((char_length("agent_id") > 0)),
  CHECK ((char_length("cron_job_id") > 0)),
  CHECK ((char_length("job_config_revision") > 0)),
  CHECK ((char_length("operation_binding") > 0)),
  CHECK ("expires_at_ms" IS NULL OR ("expires_at_ms" >= "created_at_ms"))
);

CREATE INDEX "idx_operator_approval_standing_grants_binding" ON "operator_approval_standing_grants" (("agent_id") ASC, ("cron_job_id") ASC, ("operation_binding") ASC, ("created_at_ms") DESC);

ALTER TABLE "operator_approval_standing_grant_generations" ADD FOREIGN KEY ("grant_id") REFERENCES "operator_approval_standing_grants" ("grant_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "operator_approval_standing_grants" ADD FOREIGN KEY ("minted_by_approval_id") REFERENCES "operator_approvals" ("approval_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`worker_environment_session_attachments`,tables:[`worker_environment_session_attachments`],indexes:[`worker_environment_session_attachments_session_key`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "worker_environment_session_attachments" (
  "session_id" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "session_lifecycle_revision" text COLLATE "C",
  "environment_id" text COLLATE "C" NOT NULL,
  "generation" bigint NOT NULL,
  "created_at_ms" bigint NOT NULL,
  "last_used_at_ms" bigint NOT NULL,
  "closed_at_ms" bigint,
  PRIMARY KEY ("session_id"),
  CHECK (("generation" >= 1)),
  UNIQUE ("environment_id")
);

CREATE INDEX "worker_environment_session_attachments_session_key" ON "worker_environment_session_attachments" (("agent_id") ASC, ("session_key") ASC);

ALTER TABLE "worker_environment_session_attachments" ADD FOREIGN KEY ("environment_id") REFERENCES "worker_environments" ("environment_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`durable_background_processes`,tables:[`durable_background_processes`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "durable_background_processes" (
  "id" text COLLATE "C" NOT NULL,
  "record_json" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("id")
);
`},{id:`sandbox_persistent_execs`,tables:[`sandbox_persistent_execs`],indexes:[`idx_sandbox_persistent_execs_container`,`idx_sandbox_persistent_execs_container_name`,`idx_sandbox_persistent_execs_source`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "sandbox_persistent_execs" (
  "owner_key" text COLLATE "C" NOT NULL,
  "source_identity" text COLLATE "C" NOT NULL,
  "attempt_id" text COLLATE "C" NOT NULL,
  "owner_json" text COLLATE "C" NOT NULL,
  "backend_id" text COLLATE "C" NOT NULL,
  "backend_target_json" text COLLATE "C" NOT NULL,
  "workspace_binding_json" text COLLATE "C" NOT NULL,
  "container_id" text COLLATE "C" NOT NULL,
  "container_name" text COLLATE "C" NOT NULL,
  "container_started_at" text COLLATE "C" NOT NULL,
  "revision" bigint NOT NULL,
  "phase" text COLLATE "C" NOT NULL,
  "receipt_json" text COLLATE "C",
  "error" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("owner_key"),
  CHECK (("backend_id" = 'docker')),
  CHECK (("revision" > 0)),
  CHECK (("phase" IN ('reserved', 'prepared', 'running', 'stopping', 'uncertain', 'stopped'))),
  CHECK (("phase" NOT IN ('prepared', 'running')) OR "receipt_json" IS NOT NULL),
  UNIQUE ("attempt_id")
);

CREATE INDEX "idx_sandbox_persistent_execs_container" ON "sandbox_persistent_execs" (("container_id") ASC, ("owner_key") ASC);

CREATE INDEX "idx_sandbox_persistent_execs_container_name" ON "sandbox_persistent_execs" (("container_name") ASC, ("owner_key") ASC);

CREATE INDEX "idx_sandbox_persistent_execs_source" ON "sandbox_persistent_execs" (("source_identity") ASC, ("owner_key") ASC);
`},{id:`user_background_images`,tables:[`user_background_images`],indexes:[],dependencies:[`user_profiles`],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "user_background_images" (
  "profile_id" text COLLATE "C" NOT NULL,
  "asset_id" text COLLATE "C" NOT NULL,
  "image" bytea NOT NULL,
  "width" bigint NOT NULL,
  "height" bigint NOT NULL,
  PRIMARY KEY ("profile_id"),
  CHECK ((octet_length("image") BETWEEN 1 AND 2097152)),
  CHECK (("width" BETWEEN 1 AND 2560)),
  CHECK (("height" BETWEEN 1 AND 2560)),
  UNIQUE ("asset_id")
);

ALTER TABLE "user_background_images" ADD FOREIGN KEY ("profile_id") REFERENCES "user_profiles" ("id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`update_runs`,tables:[`update_runs`],indexes:[`idx_update_runs_created`,`idx_update_runs_active`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "update_runs" (
  "run_id" text COLLATE "C" NOT NULL,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  "trigger" text COLLATE "C" NOT NULL,
  "phase" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "reason" text COLLATE "C",
  "origin_json" text COLLATE "C" NOT NULL,
  "target_json" text COLLATE "C" NOT NULL,
  "before_json" text COLLATE "C" NOT NULL,
  "after_json" text COLLATE "C" NOT NULL,
  "steps_json" text COLLATE "C" NOT NULL,
  "verification_json" text COLLATE "C" NOT NULL,
  "repair_json" text COLLATE "C" NOT NULL,
  "confirmed_at_ms" bigint,
  "finished_at_ms" bigint,
  "downtime_ms" bigint,
  PRIMARY KEY ("run_id"),
  CHECK (("trigger" IN ('chat', 'control-ui', 'cli', 'campaign', 'mac-app', 'api'))),
  CHECK (("phase" IN ('requested', 'staging', 'validating', 'repairing', 'activating', 'restarting', 'verifying', 'finished'))),
  CHECK (("status" IN ('running', 'succeeded', 'failed', 'rolled-back', 'skipped'))),
  CHECK ((octet_length(convert_to("origin_json", 'UTF8')) <= 16384)),
  CHECK ((octet_length(convert_to("target_json", 'UTF8')) <= 16384)),
  CHECK ((octet_length(convert_to("before_json", 'UTF8')) <= 16384)),
  CHECK ((octet_length(convert_to("after_json", 'UTF8')) <= 16384)),
  CHECK ((octet_length(convert_to("steps_json", 'UTF8')) <= 16384)),
  CHECK ((octet_length(convert_to("verification_json", 'UTF8')) <= 16384)),
  CHECK ((octet_length(convert_to("repair_json", 'UTF8')) <= 16384)),
  CHECK ((("status" = 'running') AND ("phase" != 'finished') AND "finished_at_ms" IS NULL) OR (("status" != 'running') AND ("phase" = 'finished') AND "finished_at_ms" IS NOT NULL))
);

CREATE INDEX "idx_update_runs_active" ON "update_runs" (("status") ASC, ("created_at_ms") DESC, ("run_id") ASC);

CREATE INDEX "idx_update_runs_created" ON "update_runs" (("created_at_ms") DESC, ("run_id") ASC);
`},{id:`session_repository_workspaces`,tables:[`session_repository_workspaces`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "session_repository_workspaces" (
  "workspace_id" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "url" text COLLATE "C" NOT NULL,
  "requested_ref" text COLLATE "C",
  "run_setup_script" bigint NOT NULL DEFAULT 0,
  "base_commit" text COLLATE "C",
  "base_manifest_hash" text COLLATE "C",
  "branch" text COLLATE "C" NOT NULL,
  "checkpoint_ref" text COLLATE "C",
  "manifest_hash" text COLLATE "C",
  "revision" bigint NOT NULL,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  "disk_authority_json" text COLLATE "C",
  PRIMARY KEY ("workspace_id"),
  CHECK ((char_length("workspace_id") = 36)),
  CHECK ((char_length("agent_id") BETWEEN 1 AND 128)),
  CHECK ((char_length("session_key") BETWEEN 1 AND 1024)),
  CHECK ((char_length("url") BETWEEN 1 AND 4096)),
  CHECK ("requested_ref" IS NULL OR (char_length("requested_ref") BETWEEN 1 AND 1024)),
  CHECK (("run_setup_script" IN (0, 1))),
  CHECK ("base_commit" IS NULL OR (char_length("base_commit") IN (40, 64))),
  CHECK ((char_length("branch") BETWEEN 1 AND 256)),
  CHECK (("revision" >= 0)),
  CHECK ("base_manifest_hash" IS NULL OR "base_commit" IS NOT NULL),
  CHECK (("checkpoint_ref" IS NULL AND "manifest_hash" IS NULL) OR ("checkpoint_ref" IS NOT NULL AND "manifest_hash" IS NOT NULL AND "base_manifest_hash" IS NOT NULL)),
  UNIQUE ("agent_id", "session_key")
);
`},{id:`github_repository_publication_requests`,tables:[`github_repository_publication_requests`],indexes:[`idx_github_repository_publication_shared_request`,`idx_github_repository_publication_personal_request`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "github_repository_publication_requests" (
  "request_id" text COLLATE "C" NOT NULL,
  "owner_profile_id" text COLLATE "C",
  "connection_generation" text COLLATE "C",
  "idempotency_key" text COLLATE "C" NOT NULL,
  "request_digest" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C" NOT NULL,
  "session_lifecycle_revision" text COLLATE "C",
  "requester_authority_json" text COLLATE "C",
  "session_key" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "workspace_id" text COLLATE "C" NOT NULL,
  "checkpoint_ref" text COLLATE "C",
  "checkpoint_digest" text COLLATE "C",
  "claim_id" text COLLATE "C",
  "run_id" text COLLATE "C",
  "environment_id" text COLLATE "C",
  "owner_epoch" bigint,
  "placement_generation" bigint,
  "identity_source" text COLLATE "C" NOT NULL,
  "identity_profile_id" text COLLATE "C",
  "identity_account_id" bigint NOT NULL,
  "identity_login" text COLLATE "C" NOT NULL,
  "title" text COLLATE "C",
  "body" text COLLATE "C",
  "status" text COLLATE "C" NOT NULL,
  "gateway_instance_id" text COLLATE "C",
  "execution_id" text COLLATE "C",
  "last_effect" text COLLATE "C",
  "effect_state" text COLLATE "C",
  "push_repository" text COLLATE "C",
  "repository" text COLLATE "C",
  "branch" text COLLATE "C" NOT NULL,
  "base_branch" text COLLATE "C",
  "source_head_commit" text COLLATE "C",
  "source_index_tree" text COLLATE "C",
  "workspace_tree" text COLLATE "C",
  "previous_head_commit" text COLLATE "C",
  "pushed_head_commit" text COLLATE "C",
  "head_commit" text COLLATE "C",
  "pull_request_url" text COLLATE "C",
  "error_code" text COLLATE "C",
  "next_action" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  "reported_at_ms" bigint,
  "draft" bigint,
  PRIMARY KEY ("request_id"),
  CHECK (("identity_source" IN ('system-detected', 'system-configured', 'agent-override', 'personal'))),
  CHECK (("status" IN ('requested', 'publishing', 'needs_confirmation', 'published', 'failed'))),
  CHECK (("last_effect" IN ('push', 'pull_request'))),
  CHECK (("effect_state" IN ('dispatched', 'observed'))),
  CHECK ((("identity_source" = 'personal') AND "owner_profile_id" IS NOT NULL AND "connection_generation" IS NOT NULL) OR (("identity_source" <> 'personal') AND "owner_profile_id" IS NULL AND "connection_generation" IS NULL)),
  CHECK (("checkpoint_ref" IS NULL AND "checkpoint_digest" IS NULL) OR ("checkpoint_ref" IS NOT NULL AND "checkpoint_digest" IS NOT NULL)),
  CHECK (("last_effect" IS NULL AND "effect_state" IS NULL) OR ("last_effect" IS NOT NULL AND "effect_state" IS NOT NULL))
);

CREATE UNIQUE INDEX "idx_github_repository_publication_personal_request" ON "github_repository_publication_requests" (("owner_profile_id") ASC, ("session_id") ASC, ("idempotency_key") ASC) WHERE "owner_profile_id" IS NOT NULL;

CREATE UNIQUE INDEX "idx_github_repository_publication_shared_request" ON "github_repository_publication_requests" (("session_id") ASC, ("idempotency_key") ASC) WHERE "owner_profile_id" IS NULL;
`},{id:`github_publication_session_lifecycles`,tables:[`github_publication_session_lifecycles`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "github_publication_session_lifecycles" (
  "publication_kind" text COLLATE "C" NOT NULL,
  "request_id" text COLLATE "C" NOT NULL,
  "lifecycle_revision" text COLLATE "C",
  "requester_authority_json" text COLLATE "C",
  PRIMARY KEY ("publication_kind", "request_id"),
  CHECK (("publication_kind" IN ('shared', 'personal')))
);
`},{id:`github_personal_publication_requests`,tables:[`github_personal_publication_requests`],indexes:[`idx_github_personal_publication_owner_session`,`idx_github_personal_publication_pending`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "github_personal_publication_requests" (
  "request_id" text COLLATE "C" NOT NULL,
  "owner_profile_id" text COLLATE "C" NOT NULL,
  "connection_generation" text COLLATE "C" NOT NULL,
  "idempotency_key" text COLLATE "C" NOT NULL,
  "request_digest" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "worktree_id" text COLLATE "C" NOT NULL,
  "repository_fingerprint" text COLLATE "C" NOT NULL,
  "identity_source" text COLLATE "C" NOT NULL,
  "identity_profile_id" text COLLATE "C" NOT NULL,
  "identity_account_id" bigint NOT NULL,
  "identity_login" text COLLATE "C" NOT NULL,
  "title" text COLLATE "C",
  "body" text COLLATE "C",
  "status" text COLLATE "C" NOT NULL,
  "gateway_instance_id" text COLLATE "C",
  "execution_id" text COLLATE "C",
  "last_effect" text COLLATE "C",
  "effect_state" text COLLATE "C",
  "push_repository" text COLLATE "C" NOT NULL,
  "repository" text COLLATE "C" NOT NULL,
  "branch" text COLLATE "C" NOT NULL,
  "base_branch" text COLLATE "C" NOT NULL,
  "source_head_commit" text COLLATE "C" NOT NULL,
  "source_index_tree" text COLLATE "C" NOT NULL,
  "workspace_tree" text COLLATE "C" NOT NULL,
  "head_commit" text COLLATE "C",
  "pull_request_url" text COLLATE "C",
  "error_code" text COLLATE "C",
  "next_action" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  "reported_at_ms" bigint,
  "draft" bigint,
  PRIMARY KEY ("request_id"),
  CHECK ((char_length("request_id") = 36)),
  CHECK ((char_length("owner_profile_id") BETWEEN 1 AND 128)),
  CHECK ((char_length("connection_generation") = 36)),
  CHECK ((char_length("idempotency_key") BETWEEN 1 AND 128)),
  CHECK ((char_length("request_digest") = 64)),
  CHECK ((char_length("session_id") BETWEEN 1 AND 128)),
  CHECK ((char_length("session_key") BETWEEN 1 AND 1024)),
  CHECK ((char_length("agent_id") BETWEEN 1 AND 128)),
  CHECK ((char_length("worktree_id") BETWEEN 1 AND 128)),
  CHECK ((char_length("repository_fingerprint") BETWEEN 1 AND 256)),
  CHECK (("identity_source" = 'personal')),
  CHECK ((char_length("identity_profile_id") = 36)),
  CHECK (("identity_account_id" >= 1)),
  CHECK ((char_length("identity_login") BETWEEN 1 AND 39)),
  CHECK ("title" IS NULL OR (char_length("title") BETWEEN 1 AND 256)),
  CHECK ("body" IS NULL OR (char_length("body") BETWEEN 1 AND 8192)),
  CHECK (("status" IN ('requested', 'publishing', 'needs_confirmation', 'published', 'failed'))),
  CHECK ("gateway_instance_id" IS NULL OR (char_length("gateway_instance_id") BETWEEN 1 AND 128)),
  CHECK ("execution_id" IS NULL OR (char_length("execution_id") = 36)),
  CHECK ("last_effect" IS NULL OR ("last_effect" IN ('push', 'pull_request'))),
  CHECK ("effect_state" IS NULL OR ("effect_state" IN ('dispatched', 'observed'))),
  CHECK ((char_length("push_repository") BETWEEN 3 AND 256)),
  CHECK ((char_length("repository") BETWEEN 3 AND 256)),
  CHECK ((char_length("branch") BETWEEN 1 AND 256)),
  CHECK ((char_length("base_branch") BETWEEN 1 AND 256)),
  CHECK ((char_length("source_head_commit") IN (40, 64))),
  CHECK ((char_length("source_index_tree") IN (40, 64))),
  CHECK ((char_length("workspace_tree") IN (40, 64))),
  CHECK ("head_commit" IS NULL OR (char_length("head_commit") IN (40, 64))),
  CHECK ("pull_request_url" IS NULL OR (char_length("pull_request_url") BETWEEN 1 AND 2048)),
  CHECK ("error_code" IS NULL OR (char_length("error_code") BETWEEN 1 AND 64)),
  CHECK ("next_action" IS NULL OR (char_length("next_action") BETWEEN 1 AND 1024)),
  CHECK (("created_at_ms" >= 0)),
  CHECK (("updated_at_ms" >= "created_at_ms")),
  CHECK ((("status" = 'publishing') AND "gateway_instance_id" IS NOT NULL AND "execution_id" IS NOT NULL) OR ("status" <> 'publishing')),
  CHECK (("last_effect" IS NULL AND "effect_state" IS NULL) OR ("last_effect" IS NOT NULL AND "effect_state" IS NOT NULL)),
  CHECK ((("status" = 'published') AND "pull_request_url" IS NOT NULL AND "head_commit" IS NOT NULL AND "error_code" IS NULL AND "next_action" IS NULL) OR (("status" = 'failed') AND "error_code" IS NOT NULL AND "next_action" IS NOT NULL) OR (("status" IN ('requested', 'publishing', 'needs_confirmation')) AND "error_code" IS NULL AND "next_action" IS NULL)),
  UNIQUE ("owner_profile_id", "session_id", "idempotency_key")
);

CREATE INDEX "idx_github_personal_publication_owner_session" ON "github_personal_publication_requests" (("owner_profile_id") ASC, ("session_id") ASC, ("created_at_ms") ASC);

CREATE INDEX "idx_github_personal_publication_pending" ON "github_personal_publication_requests" (("status") ASC, ("updated_at_ms") ASC, ("request_id") ASC);
`},{id:`cron_job_runtime_authorities`,tables:[`cron_job_runtime_authorities`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "cron_job_runtime_authorities" (
  "store_key" text COLLATE "C" NOT NULL,
  "job_id" text COLLATE "C" NOT NULL,
  "authority_json" text COLLATE "C",
  "authority_input_fingerprint" text COLLATE "C",
  "recovery_required" bigint NOT NULL,
  PRIMARY KEY ("store_key", "job_id"),
  CHECK (("recovery_required" IN (0, 1))),
  CHECK ((("recovery_required" = 0) AND "authority_json" IS NOT NULL AND "authority_input_fingerprint" IS NOT NULL) OR (("recovery_required" = 1) AND "authority_json" IS NULL AND "authority_input_fingerprint" IS NULL))
);

ALTER TABLE "cron_job_runtime_authorities" ADD FOREIGN KEY ("store_key", "job_id") REFERENCES "cron_jobs" ("store_key", "job_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`cron_run_trigger_state_retirements`,tables:[`cron_run_trigger_state_retirements`],indexes:[],dependencies:[`cron_run_receipts`],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "cron_run_trigger_state_retirements" (
  "receipt_id" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("receipt_id")
);

ALTER TABLE "cron_run_trigger_state_retirements" ADD FOREIGN KEY ("receipt_id") REFERENCES "cron_run_receipts" ("receipt_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`execution_identity_contexts`,tables:[`execution_identity_contexts`],indexes:[`execution_identity_contexts_run_created_idx`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "execution_identity_contexts" (
  "context_id" text COLLATE "C" NOT NULL,
  "execution_id" text COLLATE "C" NOT NULL,
  "run_id" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  "coverage_state" text COLLATE "C" NOT NULL,
  "context_bytes" bigint NOT NULL,
  "context_json" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("context_id"),
  CHECK ((char_length("context_id") BETWEEN 1 AND 256)),
  CHECK ((char_length("execution_id") BETWEEN 1 AND 256)),
  CHECK ((char_length("run_id") BETWEEN 1 AND 256)),
  CHECK (("created_at" >= 0)),
  CHECK (("coverage_state" IN ('attribution-only', 'unattributed', 'unknown', 'unsupported'))),
  CHECK (("context_bytes" BETWEEN 1 AND 16384)),
  CHECK ((char_length("context_json") > 0)),
  UNIQUE ("execution_id"),
  UNIQUE ("created_at", "context_id")
);

CREATE INDEX "execution_identity_contexts_run_created_idx" ON "execution_identity_contexts" (("run_id") ASC, ("created_at") ASC, ("execution_id") ASC);
`},{id:`mcp_oauth_pending_authorizations`,tables:[`mcp_oauth_pending_authorizations`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "mcp_oauth_pending_authorizations" (
  "state" text COLLATE "C" NOT NULL,
  "store_key" text COLLATE "C" NOT NULL,
  "create_time" bigint NOT NULL,
  PRIMARY KEY ("state")
);
`},{id:`node_worker_launch_containers`,tables:[`node_worker_launch_containers`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "node_worker_launch_containers" (
  "launch_id" text COLLATE "C" NOT NULL,
  "container_json" text COLLATE "C",
  PRIMARY KEY ("launch_id")
);
`},{id:`node_worker_launch_boots`,tables:[`node_worker_launch_boots`],indexes:[],dependencies:[`node_worker_launches`],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "node_worker_launch_boots" (
  "launch_id" text COLLATE "C" NOT NULL,
  "boot_id" text COLLATE "C",
  PRIMARY KEY ("launch_id"),
  CHECK ("boot_id" IS NULL OR (char_length("boot_id") BETWEEN 1 AND 128))
);

ALTER TABLE "node_worker_launch_boots" ADD FOREIGN KEY ("launch_id") REFERENCES "node_worker_launches" ("launch_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`node_worker_launch_cleanup`,tables:[`node_worker_launch_cleanup`],indexes:[],dependencies:[`node_worker_launches`],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "node_worker_launch_cleanup" (
  "launch_id" text COLLATE "C" NOT NULL,
  "cleanup_mode" text COLLATE "C" NOT NULL,
  "lineage_settled" bigint,
  PRIMARY KEY ("launch_id"),
  CHECK (("cleanup_mode" IN ('process-group', 'owned-anchor'))),
  CHECK ("lineage_settled" IS NULL OR ("lineage_settled" = 1))
);

ALTER TABLE "node_worker_launch_cleanup" ADD FOREIGN KEY ("launch_id") REFERENCES "node_worker_launches" ("launch_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`node_worker_launch_process_scopes`,tables:[`node_worker_launch_process_scopes`],indexes:[],dependencies:[`node_worker_launches`],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "node_worker_launch_process_scopes" (
  "launch_id" text COLLATE "C" NOT NULL,
  "scope_kind" text COLLATE "C" NOT NULL,
  "descendants_reaped" bigint,
  PRIMARY KEY ("launch_id"),
  CHECK (("scope_kind" = 'linux-subreaper')),
  CHECK ("descendants_reaped" IS NULL OR ("descendants_reaped" = 1))
);

ALTER TABLE "node_worker_launch_process_scopes" ADD FOREIGN KEY ("launch_id") REFERENCES "node_worker_launches" ("launch_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`node_worker_launches`,tables:[`node_worker_launches`],indexes:[`idx_node_worker_launches_terminal_completed`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "node_worker_launches" (
  "launch_id" text COLLATE "C" NOT NULL,
  "plan_hash" text COLLATE "C" NOT NULL,
  "gateway_namespace" text COLLATE "C" NOT NULL,
  "environment_id" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C" NOT NULL,
  "owner_epoch" bigint NOT NULL,
  "placement_generation" bigint NOT NULL,
  "run_id" text COLLATE "C" NOT NULL,
  "state" text COLLATE "C" NOT NULL,
  "supervisor_pid" bigint NOT NULL,
  "supervisor_start_time" bigint NOT NULL,
  "worker_pid" bigint,
  "worker_start_time" bigint,
  "result_json" text COLLATE "C",
  "error_text" text COLLATE "C",
  "completed_at_ms" bigint,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("launch_id"),
  CHECK ((char_length("launch_id") BETWEEN 1 AND 256) AND ("launch_id" IS NOT NULL OR NULL)),
  CHECK ((char_length("plan_hash") = 64) AND ("plan_hash" COLLATE "C" !~ '\\A.*[^0-9a-f].*\\Z')),
  CHECK ((char_length("gateway_namespace") BETWEEN 1 AND 128) AND ("gateway_namespace" COLLATE "C" !~ '\\A.*[^A-Za-z0-9._-].*\\Z') AND ("gateway_namespace" COLLATE "C" ~ '\\A[A-Za-z0-9].*\\Z')),
  CHECK ((char_length("environment_id") BETWEEN 1 AND 256) AND ("environment_id" IS NOT NULL OR NULL)),
  CHECK ((char_length("session_id") BETWEEN 1 AND 256) AND ("session_id" IS NOT NULL OR NULL)),
  CHECK (("owner_epoch" BETWEEN 1 AND 9007199254740991)),
  CHECK (("placement_generation" BETWEEN 0 AND 9007199254740991)),
  CHECK ((char_length("run_id") BETWEEN 1 AND 256) AND ("run_id" IS NOT NULL OR NULL)),
  CHECK (("state" IN ('pending', 'running', 'completed', 'failed', 'interrupted', 'cancelled'))),
  CHECK (("supervisor_pid" BETWEEN 1 AND 2147483647)),
  CHECK (("supervisor_start_time" BETWEEN 0 AND 9007199254740991)),
  CHECK ("worker_pid" IS NULL OR ("worker_pid" BETWEEN 1 AND 2147483647)),
  CHECK ("worker_start_time" IS NULL OR ("worker_start_time" BETWEEN 0 AND 9007199254740991)),
  CHECK ("result_json" IS NULL OR ((octet_length(convert_to("result_json", 'UTF8')) BETWEEN 1 AND 65536) AND ("result_json" IS NOT NULL OR NULL) AND ("result_json" IS JSON))),
  CHECK ("error_text" IS NULL OR ((octet_length(convert_to("error_text", 'UTF8')) BETWEEN 1 AND 4096) AND ("error_text" IS NOT NULL OR NULL) AND (strpos("error_text", '
') = 0) AND (strpos("error_text", '\r') = 0))),
  CHECK ("completed_at_ms" IS NULL OR ("completed_at_ms" BETWEEN 0 AND 9007199254740991)),
  CHECK (("created_at_ms" BETWEEN 0 AND 9007199254740991)),
  CHECK (("updated_at_ms" BETWEEN "created_at_ms" AND 9007199254740991)),
  CHECK ((("worker_pid" IS NULL) = ("worker_start_time" IS NULL))),
  CHECK ((("state" = 'pending') AND "worker_pid" IS NULL AND "result_json" IS NULL AND "error_text" IS NULL AND "completed_at_ms" IS NULL) OR (("state" = 'running') AND "worker_pid" IS NOT NULL AND "result_json" IS NULL AND "error_text" IS NULL AND "completed_at_ms" IS NULL) OR (("state" = 'completed') AND "result_json" IS NOT NULL AND "error_text" IS NULL AND ("completed_at_ms" BETWEEN "created_at_ms" AND "updated_at_ms")) OR (("state" IN ('failed', 'interrupted', 'cancelled')) AND "result_json" IS NULL AND "error_text" IS NOT NULL AND ("completed_at_ms" BETWEEN "created_at_ms" AND "updated_at_ms")))
);

CREATE INDEX "idx_node_worker_launches_terminal_completed" ON "node_worker_launches" (("completed_at_ms") ASC, ("launch_id") ASC) WHERE "completed_at_ms" IS NOT NULL;
`},{id:`node_worker_prepared_workspaces`,tables:[`node_worker_prepared_workspaces`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "node_worker_prepared_workspaces" (
  "preparation_key" text COLLATE "C" NOT NULL,
  "cache_key" text COLLATE "C" NOT NULL,
  "gateway_namespace" text COLLATE "C" NOT NULL,
  "workspace_dir" text COLLATE "C" NOT NULL,
  "home_dir" text COLLATE "C" NOT NULL,
  "source_manifest_ref" text COLLATE "C" NOT NULL,
  "prepared_manifest_ref" text COLLATE "C" NOT NULL,
  "state" text COLLATE "C" NOT NULL,
  "environment_id" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C",
  "session_key" text COLLATE "C",
  "owner_epoch" bigint,
  "created_at_ms" bigint NOT NULL,
  "bound_at_ms" bigint,
  "retired_at_ms" bigint,
  PRIMARY KEY ("preparation_key"),
  CHECK ((char_length("preparation_key") = 64) AND ("preparation_key" COLLATE "C" !~ '\\A.*[^0-9a-f].*\\Z')),
  CHECK ((char_length("cache_key") = 64) AND ("cache_key" COLLATE "C" !~ '\\A.*[^0-9a-f].*\\Z')),
  CHECK ((char_length("gateway_namespace") > 0)),
  CHECK ((char_length("workspace_dir") > 0)),
  CHECK ((char_length("home_dir") > 0)),
  CHECK ((char_length("source_manifest_ref") = 71) AND (substr("source_manifest_ref", 1, 7) = 'sha256:') AND (substr("source_manifest_ref", 8) COLLATE "C" !~ '\\A.*[^0-9a-f].*\\Z')),
  CHECK ((char_length("prepared_manifest_ref") = 71) AND (substr("prepared_manifest_ref", 1, 7) = 'sha256:') AND (substr("prepared_manifest_ref", 8) COLLATE "C" !~ '\\A.*[^0-9a-f].*\\Z')),
  CHECK (("state" IN ('available', 'bound', 'retiring', 'retired'))),
  CHECK ((char_length("environment_id") > 0)),
  CHECK (("owner_epoch" BETWEEN 1 AND 9007199254740991)),
  CHECK (("created_at_ms" BETWEEN 0 AND 9007199254740991)),
  CHECK (("bound_at_ms" BETWEEN "created_at_ms" AND 9007199254740991)),
  CHECK (("retired_at_ms" BETWEEN coalesce("bound_at_ms", "created_at_ms") AND 9007199254740991)),
  CHECK (("session_id" IS NULL AND "session_key" IS NULL AND "owner_epoch" IS NULL AND "bound_at_ms" IS NULL) OR ("session_id" IS NOT NULL AND (char_length("session_id") > 0) AND "session_key" IS NOT NULL AND (char_length("session_key") > 0) AND "owner_epoch" IS NOT NULL AND "bound_at_ms" IS NOT NULL)),
  CHECK ((("state" = 'available') AND "bound_at_ms" IS NULL AND "retired_at_ms" IS NULL) OR (("state" = 'bound') AND "bound_at_ms" IS NOT NULL AND "retired_at_ms" IS NULL) OR (("state" = 'retiring') AND "retired_at_ms" IS NULL) OR (("state" = 'retired') AND "retired_at_ms" IS NOT NULL)),
  UNIQUE ("workspace_dir")
);
`},{id:`node_worker_turns`,tables:[`node_worker_turns`],indexes:[`idx_node_worker_turns_terminal_completed`,`idx_node_worker_turns_active_owner`],dependencies:[`node_worker_launches`],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "node_worker_turns" (
  "turn_id" text COLLATE "C" NOT NULL,
  "owner_launch_id" text COLLATE "C" NOT NULL,
  "plan_hash" text COLLATE "C" NOT NULL,
  "run_id" text COLLATE "C" NOT NULL,
  "state" text COLLATE "C" NOT NULL,
  "result_json" text COLLATE "C",
  "error_text" text COLLATE "C",
  "completed_at_ms" bigint,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("turn_id"),
  CHECK ((char_length("turn_id") BETWEEN 1 AND 256) AND ("turn_id" IS NOT NULL OR NULL)),
  CHECK ((char_length("plan_hash") = 64) AND ("plan_hash" COLLATE "C" !~ '\\A.*[^0-9a-f].*\\Z')),
  CHECK ((char_length("run_id") BETWEEN 1 AND 256) AND ("run_id" IS NOT NULL OR NULL)),
  CHECK (("state" IN ('running', 'completed', 'failed', 'interrupted', 'cancelled'))),
  CHECK ("result_json" IS NULL OR ((octet_length(convert_to("result_json", 'UTF8')) BETWEEN 1 AND 65536) AND ("result_json" IS NOT NULL OR NULL) AND ("result_json" IS JSON))),
  CHECK ("error_text" IS NULL OR ((octet_length(convert_to("error_text", 'UTF8')) BETWEEN 1 AND 4096) AND ("error_text" IS NOT NULL OR NULL) AND (strpos("error_text", '
') = 0) AND (strpos("error_text", '\r') = 0))),
  CHECK ("completed_at_ms" IS NULL OR ("completed_at_ms" BETWEEN 0 AND 9007199254740991)),
  CHECK (("created_at_ms" BETWEEN 0 AND 9007199254740991)),
  CHECK (("updated_at_ms" BETWEEN "created_at_ms" AND 9007199254740991)),
  CHECK ((("state" = 'running') AND "result_json" IS NULL AND "error_text" IS NULL AND "completed_at_ms" IS NULL) OR (("state" = 'completed') AND "result_json" IS NOT NULL AND "error_text" IS NULL AND ("completed_at_ms" BETWEEN "created_at_ms" AND "updated_at_ms")) OR (("state" IN ('failed', 'interrupted', 'cancelled')) AND "result_json" IS NULL AND "error_text" IS NOT NULL AND ("completed_at_ms" BETWEEN "created_at_ms" AND "updated_at_ms")))
);

CREATE UNIQUE INDEX "idx_node_worker_turns_active_owner" ON "node_worker_turns" (("owner_launch_id") ASC) WHERE ("state" = 'running');

CREATE INDEX "idx_node_worker_turns_terminal_completed" ON "node_worker_turns" (("completed_at_ms") ASC, ("turn_id") ASC) WHERE "completed_at_ms" IS NOT NULL;

ALTER TABLE "node_worker_turns" ADD FOREIGN KEY ("owner_launch_id") REFERENCES "node_worker_launches" ("launch_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`operator_approval_execution_identities`,tables:[`operator_approval_execution_identities`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "operator_approval_execution_identities" (
  "approval_id" text COLLATE "C" NOT NULL,
  "source_context_id" text COLLATE "C" NOT NULL,
  "source_execution_id" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("approval_id"),
  CHECK ((char_length("source_context_id") BETWEEN 1 AND 256) AND ("source_context_id" = btrim("source_context_id"))),
  CHECK ((char_length("source_execution_id") BETWEEN 1 AND 256) AND ("source_execution_id" = btrim("source_execution_id")))
);

ALTER TABLE "operator_approval_execution_identities" ADD FOREIGN KEY ("approval_id") REFERENCES "operator_approvals" ("approval_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`web_push_approval_deliveries`,tables:[`web_push_approval_deliveries`],indexes:[`idx_web_push_approval_deliveries_subscription`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "web_push_approval_deliveries" (
  "approval_id" text COLLATE "C" NOT NULL,
  "subscription_id" text COLLATE "C" NOT NULL,
  "device_id" text COLLATE "C" NOT NULL,
  "user_profile_id" text COLLATE "C",
  "prepared_at_ms" bigint NOT NULL,
  PRIMARY KEY ("approval_id", "subscription_id")
);

CREATE INDEX "idx_web_push_approval_deliveries_subscription" ON "web_push_approval_deliveries" (("subscription_id") ASC, ("approval_id") ASC);

ALTER TABLE "web_push_approval_deliveries" ADD FOREIGN KEY ("subscription_id") REFERENCES "web_push_subscriptions" ("subscription_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;

ALTER TABLE "web_push_approval_deliveries" ADD FOREIGN KEY ("approval_id") REFERENCES "operator_approvals" ("approval_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`web_push_subscription_openclaw_id_grants`,tables:[`web_push_subscription_openclaw_id_grants`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "web_push_subscription_openclaw_id_grants" (
  "subscription_id" text COLLATE "C" NOT NULL,
  "principal_json" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("subscription_id")
);

ALTER TABLE "web_push_subscription_openclaw_id_grants" ADD FOREIGN KEY ("subscription_id") REFERENCES "web_push_subscriptions" ("subscription_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`execution_decision_facts`,tables:[`execution_decision_facts`],indexes:[`execution_decision_facts_cursor_id_idx`,`execution_decision_facts_context_occurred_idx`,`execution_decision_facts_run_occurred_idx`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "execution_decision_facts" (
  "cursor_id" bigint NOT NULL,
  "receipt_id" text COLLATE "C" NOT NULL,
  "context_id" text COLLATE "C" NOT NULL,
  "execution_id" text COLLATE "C" NOT NULL,
  "run_id" text COLLATE "C" NOT NULL,
  "action_id" text COLLATE "C",
  "action_family" text COLLATE "C" NOT NULL,
  "decision_outcome" text COLLATE "C" NOT NULL,
  "coverage_state" text COLLATE "C" NOT NULL,
  "reason_code" text COLLATE "C" NOT NULL,
  "owner" text COLLATE "C" NOT NULL,
  "source_ref" text COLLATE "C" NOT NULL,
  "occurred_at" bigint NOT NULL,
  "receipt_bytes" bigint NOT NULL,
  "receipt_json" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("receipt_id"),
  CHECK ((char_length("receipt_id") BETWEEN 1 AND 256)),
  CHECK ((char_length("context_id") BETWEEN 1 AND 256)),
  CHECK ((char_length("execution_id") BETWEEN 1 AND 256)),
  CHECK ((char_length("run_id") BETWEEN 1 AND 256)),
  CHECK ("action_id" IS NULL OR (char_length("action_id") BETWEEN 1 AND 256)),
  CHECK ((char_length("action_family") BETWEEN 1 AND 256)),
  CHECK (("decision_outcome" IN ('allowed', 'denied', 'not-applicable', 'unknown'))),
  CHECK (("coverage_state" IN ('enforced', 'attribution-only', 'unattributed', 'unknown', 'unsupported'))),
  CHECK ((char_length("reason_code") BETWEEN 1 AND 256)),
  CHECK ((char_length("owner") BETWEEN 1 AND 256)),
  CHECK ((char_length("source_ref") BETWEEN 1 AND 256)),
  CHECK (("occurred_at" >= 0)),
  CHECK (("receipt_bytes" BETWEEN 1 AND 16384)),
  CHECK ((char_length("receipt_json") > 0)),
  UNIQUE ("occurred_at", "receipt_id")
);

CREATE INDEX "execution_decision_facts_context_occurred_idx" ON "execution_decision_facts" (("context_id") ASC, ("occurred_at") ASC, ("receipt_id") ASC);

CREATE UNIQUE INDEX "execution_decision_facts_cursor_id_idx" ON "execution_decision_facts" (("cursor_id") ASC);

CREATE INDEX "execution_decision_facts_run_occurred_idx" ON "execution_decision_facts" (("run_id") ASC, ("occurred_at") ASC, ("receipt_id") ASC);
`},{id:`execution_owner_lifecycle_bindings`,tables:[`execution_owner_lifecycle_bindings`],indexes:[],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "execution_owner_lifecycle_bindings" (
  "owner_kind" text COLLATE "C" NOT NULL,
  "owner_id" text COLLATE "C" NOT NULL,
  "context_id" text COLLATE "C" NOT NULL,
  "execution_id" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("owner_kind", "owner_id")
);
`},{id:`outbound_message_execution_bindings`,tables:[`outbound_message_execution_bindings`],indexes:[`outbound_message_execution_bindings_execution_event_idx`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "outbound_message_execution_bindings" (
  "event_id" text COLLATE "C" NOT NULL,
  "context_id" text COLLATE "C" NOT NULL,
  "execution_id" text COLLATE "C" NOT NULL,
  "run_id" text COLLATE "C" NOT NULL,
  PRIMARY KEY ("event_id"),
  CHECK ((char_length("context_id") BETWEEN 1 AND 256)),
  CHECK ((char_length("execution_id") BETWEEN 1 AND 256)),
  CHECK ((char_length("run_id") BETWEEN 1 AND 256))
);

CREATE INDEX "outbound_message_execution_bindings_execution_event_idx" ON "outbound_message_execution_bindings" (("context_id") ASC, ("execution_id") ASC, ("run_id") ASC, ("event_id") ASC);

ALTER TABLE "outbound_message_execution_bindings" ADD FOREIGN KEY ("event_id") REFERENCES "audit_events" ("event_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`outbound_message_progress`,tables:[`outbound_message_progress`],indexes:[`outbound_message_progress_occurred_idx`,`outbound_message_progress_run_occurred_idx`],dependencies:[],activation:`first-use`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "outbound_message_progress" (
  "sequence" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "progress_id" text COLLATE "C" NOT NULL,
  "source_id" text COLLATE "C" NOT NULL,
  "source_sequence" bigint NOT NULL,
  "schema_version" bigint NOT NULL,
  "occurred_at" bigint NOT NULL,
  "action" text COLLATE "C" NOT NULL,
  "outcome" text COLLATE "C" NOT NULL,
  "actor_type" text COLLATE "C" NOT NULL,
  "actor_id" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C",
  "run_id" text COLLATE "C",
  "context_id" text COLLATE "C",
  "execution_id" text COLLATE "C",
  "channel" text COLLATE "C" NOT NULL,
  "conversation_kind" text COLLATE "C" NOT NULL,
  "duration_ms" bigint,
  "account_ref" text COLLATE "C",
  "conversation_ref" text COLLATE "C",
  "target_ref" text COLLATE "C",
  PRIMARY KEY ("sequence"),
  CHECK ((char_length("progress_id") BETWEEN 1 AND 256)),
  CHECK ((char_length("source_id") BETWEEN 1 AND 512)),
  CHECK (("source_sequence" >= 1)),
  CHECK (("schema_version" = 1)),
  CHECK (("occurred_at" >= 0)),
  CHECK (("action" IN ('message.outbound.queued', 'message.outbound.platform-started'))),
  CHECK (("outcome" IN ('queued', 'platform_started'))),
  CHECK (("actor_type" IN ('agent', 'system'))),
  CHECK ((char_length("actor_id") BETWEEN 1 AND 256)),
  CHECK ("agent_id" IS NULL OR (char_length("agent_id") BETWEEN 1 AND 256)),
  CHECK ("run_id" IS NULL OR (char_length("run_id") BETWEEN 1 AND 256)),
  CHECK ((char_length("channel") BETWEEN 1 AND 256)),
  CHECK (("conversation_kind" IN ('direct', 'group', 'channel', 'unknown'))),
  CHECK ("duration_ms" IS NULL OR ("duration_ms" >= 0)),
  UNIQUE ("progress_id"),
  UNIQUE ("source_id"),
  UNIQUE ("occurred_at", "progress_id")
);

CREATE INDEX "outbound_message_progress_occurred_idx" ON "outbound_message_progress" (("occurred_at") ASC, ("sequence") ASC);

CREATE INDEX "outbound_message_progress_run_occurred_idx" ON "outbound_message_progress" (("run_id") ASC NULLS FIRST, ("occurred_at") ASC, ("sequence") ASC);
`},{id:`agent_provenance`,tables:[`agent_provenance`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "agent_provenance" (
  "agent_id" text COLLATE "C" NOT NULL,
  "created_via" text COLLATE "C" NOT NULL,
  "creator_agent_id" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  PRIMARY KEY ("agent_id"),
  CHECK (("created_via" IN ('operator', 'agent', 'template')))
);
`},{id:`cron_run_receipts`,tables:[`cron_run_receipts`],indexes:[`cron_run_receipts_cursor_id_idx`,`idx_cron_run_receipts_active_job`,`idx_cron_run_receipts_job_history`],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "cron_run_receipts" (
  "cursor_id" bigint NOT NULL,
  "receipt_id" text COLLATE "C" NOT NULL,
  "store_key" text COLLATE "C" NOT NULL,
  "job_id" text COLLATE "C" NOT NULL,
  "config_revision" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "request_run_id" text COLLATE "C",
  "delivery_attempt_state" text COLLATE "C" NOT NULL DEFAULT 'unknown',
  "status" text COLLATE "C" NOT NULL,
  "owner_pid" bigint NOT NULL,
  "owner_start_time" bigint,
  "started_at_ms" bigint NOT NULL,
  "finished_at_ms" bigint,
  "error_text" text COLLATE "C",
  PRIMARY KEY ("receipt_id"),
  CHECK (("delivery_attempt_state" IN ('unknown', 'not-started', 'started'))),
  CHECK (("status" IN ('running', 'ok', 'error', 'skipped', 'interrupted', 'superseded'))),
  CHECK ((("status" = 'running') AND "finished_at_ms" IS NULL) OR (("status" != 'running') AND "finished_at_ms" IS NOT NULL))
);

CREATE UNIQUE INDEX "cron_run_receipts_cursor_id_idx" ON "cron_run_receipts" (("cursor_id") ASC);

CREATE UNIQUE INDEX "idx_cron_run_receipts_active_job" ON "cron_run_receipts" (("store_key") ASC, ("job_id") ASC) WHERE ("status" = 'running');

CREATE INDEX "idx_cron_run_receipts_job_history" ON "cron_run_receipts" (("store_key") ASC, ("job_id") ASC, ("started_at_ms") DESC, ("receipt_id") DESC);
`},{id:`config_revision_keys`,tables:[`config_revision_keys`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "config_revision_keys" (
  "id" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "hmac_key" bytea NOT NULL,
  PRIMARY KEY ("id"),
  CHECK (("id" = 1)),
  CHECK ((octet_length("hmac_key") = 32))
);
`},{id:`secret_store_entries`,tables:[`secret_store_entries`],indexes:[`secret_store_entries_live_idx`],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "secret_store_entries" (
  "scope_kind" text COLLATE "C" NOT NULL,
  "scope_id" text COLLATE "C" NOT NULL,
  "name" text COLLATE "C" NOT NULL,
  "value" text COLLATE "C" NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  "updated_by" text COLLATE "C",
  "deleted_at_ms" bigint,
  "allowed_hosts" text COLLATE "C",
  PRIMARY KEY ("scope_kind", "scope_id", "name"),
  CHECK (("scope_kind" IN ('team', 'identity'))),
  CHECK (("kind" IN ('secret', 'env'))),
  CHECK (("created_at_ms" >= 0)),
  CHECK (("updated_at_ms" >= 0)),
  CHECK ((("scope_kind" = 'team') AND ("scope_id" = '')) OR (("scope_kind" = 'identity') AND (char_length("scope_id") > 0)))
);

CREATE INDEX "secret_store_entries_live_idx" ON "secret_store_entries" (("scope_kind") ASC, ("scope_id") ASC, ("name") ASC) WHERE "deleted_at_ms" IS NULL;
`},{id:`projects`,tables:[`projects`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "projects" (
  "id" text COLLATE "C" NOT NULL,
  "display_name" text COLLATE "C" NOT NULL,
  "repo_root" text COLLATE "C" NOT NULL,
  "origin_url" text COLLATE "C",
  "source" text COLLATE "C" NOT NULL,
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("id"),
  CHECK (("source" IN ('registered', 'cloned')))
);
`},{id:`worktree_templates`,tables:[`worktree_templates`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "worktree_templates" (
  "cache_key" text COLLATE "C" NOT NULL,
  "id" text COLLATE "C" NOT NULL,
  "repo_root" text COLLATE "C" NOT NULL,
  "common_dir" text COLLATE "C" NOT NULL,
  "worktree_root" text COLLATE "C" NOT NULL,
  "path" text COLLATE "C" NOT NULL,
  "backend" text COLLATE "C" NOT NULL,
  "source_commit" text COLLATE "C" NOT NULL,
  "content_key" text COLLATE "C" NOT NULL,
  "status" text COLLATE "C" NOT NULL,
  "created_at" bigint NOT NULL,
  "last_used_at" bigint NOT NULL,
  PRIMARY KEY ("cache_key"),
  CHECK (("status" IN ('preparing', 'ready'))),
  UNIQUE ("id")
);
`},{id:`user_preferences`,tables:[`user_preferences`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "user_preferences" (
  "profile_id" text COLLATE "C" NOT NULL,
  "pref_key" text COLLATE "C" NOT NULL,
  "value_json" text COLLATE "C" NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("profile_id", "pref_key")
);
`},{id:`device_pair_setup_completions`,tables:[`device_pair_setup_completions`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "device_pair_setup_completions" (
  "setup_id" text COLLATE "C" NOT NULL,
  "device_id" text COLLATE "C" NOT NULL,
  "device_name" text COLLATE "C",
  "access" text COLLATE "C" NOT NULL,
  "completed_at_ms" bigint NOT NULL,
  "delivery_state" text COLLATE "C" NOT NULL,
  "retain_until_ms" bigint NOT NULL,
  PRIMARY KEY ("setup_id"),
  CHECK (("delivery_state" IN ('uncertain', 'confirmed')))
);
`},{id:`github_publication_requests`,tables:[`github_publication_requests`],indexes:[`idx_github_publication_requests_pending`],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "github_publication_requests" (
  "request_id" text COLLATE "C" NOT NULL,
  "idempotency_key" text COLLATE "C" NOT NULL,
  "request_digest" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C" NOT NULL,
  "session_key" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "worktree_id" text COLLATE "C" NOT NULL,
  "repository_fingerprint" text COLLATE "C" NOT NULL,
  "claim_id" text COLLATE "C",
  "run_id" text COLLATE "C",
  "environment_id" text COLLATE "C",
  "owner_epoch" bigint,
  "placement_generation" bigint,
  "identity_source" text COLLATE "C" NOT NULL,
  "identity_profile_id" text COLLATE "C",
  "identity_account_id" bigint NOT NULL,
  "identity_login" text COLLATE "C" NOT NULL,
  "title" text COLLATE "C",
  "body" text COLLATE "C",
  "status" text COLLATE "C" NOT NULL,
  "gateway_instance_id" text COLLATE "C",
  "repository" text COLLATE "C",
  "branch" text COLLATE "C" NOT NULL,
  "base_branch" text COLLATE "C",
  "source_head_commit" text COLLATE "C",
  "source_index_tree" text COLLATE "C",
  "workspace_tree" text COLLATE "C",
  "head_commit" text COLLATE "C",
  "pull_request_url" text COLLATE "C",
  "error_code" text COLLATE "C",
  "next_action" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  "reported_at_ms" bigint,
  "draft" bigint,
  PRIMARY KEY ("request_id"),
  CHECK ("owner_epoch" IS NULL OR ("owner_epoch" >= 1)),
  CHECK ("placement_generation" IS NULL OR ("placement_generation" >= 0)),
  CHECK (("identity_source" IN ('system-detected', 'system-configured', 'agent-override'))),
  CHECK (("identity_account_id" >= 1)),
  CHECK (("status" IN ('requested', 'publishing', 'published', 'failed'))),
  CHECK (("claim_id" IS NULL AND "run_id" IS NULL AND "environment_id" IS NULL AND "owner_epoch" IS NULL AND "placement_generation" IS NULL) OR ("claim_id" IS NOT NULL AND "run_id" IS NOT NULL AND "placement_generation" IS NOT NULL AND (("environment_id" IS NULL AND "owner_epoch" IS NULL) OR ("environment_id" IS NOT NULL AND "owner_epoch" IS NOT NULL)))),
  CHECK (("identity_source" IS NOT DISTINCT FROM 'system-detected' AND "identity_profile_id" IS NULL) OR (("identity_source" IN ('system-configured', 'agent-override')) AND "identity_profile_id" IS NOT NULL)),
  CHECK (("source_head_commit" IS NULL AND "source_index_tree" IS NULL AND "workspace_tree" IS NULL) OR ("source_head_commit" IS NOT NULL AND "workspace_tree" IS NOT NULL)),
  CHECK (("status" IS NOT DISTINCT FROM 'published' AND "pull_request_url" IS NOT NULL AND "error_code" IS NULL AND "next_action" IS NULL) OR ("status" IS NOT DISTINCT FROM 'failed' AND "pull_request_url" IS NULL AND "error_code" IS NOT NULL AND "next_action" IS NOT NULL) OR (("status" IN ('requested', 'publishing')) AND "pull_request_url" IS NULL AND "error_code" IS NULL AND "next_action" IS NULL)),
  UNIQUE ("session_id", "idempotency_key")
);

CREATE INDEX "idx_github_publication_requests_pending" ON "github_publication_requests" (("status") ASC, ("updated_at_ms") ASC, ("request_id") ASC);
`},{id:`device_pairing_join_codes`,tables:[`device_pairing_join_codes`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "device_pairing_join_codes" (
  "shortcode" text COLLATE "C",
  "payload_json" text COLLATE "C",
  "created_at_ms" bigint,
  "expires_at_ms" bigint
);
`},{id:`device_pairing_browser_requests`,tables:[`device_pairing_browser_requests`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "device_pairing_browser_requests" (
  "request_id" text COLLATE "C" NOT NULL,
  "code" text COLLATE "C" NOT NULL,
  "device_id" text COLLATE "C" NOT NULL,
  "public_key" text COLLATE "C" NOT NULL,
  "remote_ip" text COLLATE "C",
  "user_agent" text COLLATE "C",
  "origin" text COLLATE "C",
  "status" text COLLATE "C" NOT NULL,
  "approved_token_sha256" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "expires_at_ms" bigint NOT NULL,
  PRIMARY KEY ("request_id"),
  CHECK (("status" IN ('pending', 'approved', 'rejected'))),
  UNIQUE ("code"),
  UNIQUE ("device_id")
);
`},{id:`skill_workshop_changes`,tables:[`skill_workshop_changes`],indexes:[`skill_workshop_changes_cursor_id_idx`,`idx_skill_workshop_changes_agent_time`],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "skill_workshop_changes" (
  "cursor_id" bigint NOT NULL,
  "change_id" text COLLATE "C" NOT NULL,
  "agent_id" text COLLATE "C" NOT NULL,
  "skill_name" text COLLATE "C" NOT NULL,
  "action" text COLLATE "C" NOT NULL,
  "actor" text COLLATE "C" NOT NULL,
  "summary" text COLLATE "C" NOT NULL,
  "version_id" text COLLATE "C",
  "session_key" text COLLATE "C",
  "run_id" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  PRIMARY KEY ("change_id"),
  CHECK (("action" IN ('create', 'patch', 'write_file', 'remove_file', 'archive', 'restore'))),
  CHECK (("actor" IN ('agent', 'review', 'curator', 'user')))
);

CREATE INDEX "idx_skill_workshop_changes_agent_time" ON "skill_workshop_changes" (("agent_id") ASC, ("created_at_ms") ASC);

CREATE UNIQUE INDEX "skill_workshop_changes_cursor_id_idx" ON "skill_workshop_changes" (("cursor_id") ASC);
`},{id:`skill_workshop_activity`,tables:[`skill_workshop_activity`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "skill_workshop_activity" (
  "agent_id" text COLLATE "C" NOT NULL,
  "skill_name" text COLLATE "C" NOT NULL,
  "changed_at_ms" bigint NOT NULL,
  PRIMARY KEY ("agent_id", "skill_name")
);
`},{id:`session_inbox`,tables:[`session_inbox`],indexes:[`idx_session_inbox_open`],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "session_inbox" (
  "id" bigint GENERATED BY DEFAULT AS IDENTITY NOT NULL,
  "target_agent_id" text COLLATE "C" NOT NULL,
  "target_session_key" text COLLATE "C" NOT NULL,
  "kind" text COLLATE "C" NOT NULL,
  "idempotency_key" text COLLATE "C" NOT NULL,
  "payload_json" text COLLATE "C" NOT NULL,
  "state" text COLLATE "C" NOT NULL,
  "send_started_at" bigint,
  "attempts" bigint NOT NULL DEFAULT 0,
  "next_attempt_at" bigint,
  "last_error" text COLLATE "C",
  "created_at" bigint NOT NULL,
  "updated_at" bigint NOT NULL,
  PRIMARY KEY ("id"),
  CHECK (("kind" IN ('subagent_completion', 'final_reply', 'cron_notice', 'session_message'))),
  CHECK (("state" IN ('pending', 'appended', 'delivered'))),
  UNIQUE ("idempotency_key")
);

CREATE INDEX "idx_session_inbox_open" ON "session_inbox" (("target_session_key") ASC, ("id") ASC) WHERE ("state" <> 'delivered');
`},{id:`worker_environment_ssh_fallback_ports`,tables:[`worker_environment_ssh_fallback_ports`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "worker_environment_ssh_fallback_ports" (
  "environment_id" text COLLATE "C" NOT NULL,
  "position" bigint NOT NULL,
  "port" bigint NOT NULL,
  PRIMARY KEY ("environment_id", "position"),
  CHECK (("position" >= 0) AND ("position" <= 9)),
  CHECK (("port" >= 1) AND ("port" <= 65535)),
  UNIQUE ("environment_id", "port")
);

ALTER TABLE "worker_environment_ssh_fallback_ports" ADD FOREIGN KEY ("environment_id") REFERENCES "worker_environments" ("environment_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`worker_session_placement_moves`,tables:[`worker_session_placement_moves`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "worker_session_placement_moves" (
  "operation_id" text COLLATE "C" NOT NULL,
  "session_id" text COLLATE "C" NOT NULL,
  "source_generation" bigint NOT NULL,
  "source_environment_id" text COLLATE "C" NOT NULL,
  "source_owner_epoch" bigint NOT NULL,
  "target_kind" text COLLATE "C" NOT NULL,
  "target_id" text COLLATE "C",
  "target_machine_class" text COLLATE "C",
  "target_os" text COLLATE "C",
  "abandon_source" bigint,
  "last_error" text COLLATE "C",
  "created_at_ms" bigint NOT NULL,
  "updated_at_ms" bigint NOT NULL,
  PRIMARY KEY ("operation_id"),
  CHECK (("source_generation" >= 0)),
  CHECK ((char_length("source_environment_id") BETWEEN 1 AND 256) AND ("source_environment_id" = btrim("source_environment_id"))),
  CHECK (("source_owner_epoch" >= 1)),
  CHECK (("target_kind" IN ('gateway', 'profile', 'device'))),
  CHECK (("target_kind" IS NOT DISTINCT FROM 'gateway' AND "target_id" IS NULL) OR (("target_kind" IN ('profile', 'device')) AND "target_id" IS NOT NULL AND (char_length("target_id") BETWEEN 1 AND 256) AND ("target_id" = btrim("target_id")))),
  UNIQUE ("session_id")
);

ALTER TABLE "worker_session_placement_moves" ADD FOREIGN KEY ("session_id") REFERENCES "worker_session_placements" ("session_id") ON UPDATE NO ACTION ON DELETE CASCADE NOT DEFERRABLE;
`},{id:`agent_deletion_journal`,tables:[`agent_deletion_journal`],indexes:[],dependencies:[],activation:`version-additive`,sql:`-- Generated runtime DDL; the owner supplies search_path and the transaction.

CREATE TABLE "agent_deletion_journal" (
  "agent_id" text COLLATE "C" NOT NULL,
  "operation_id" text COLLATE "C" NOT NULL DEFAULT '',
  "phase" text COLLATE "C",
  "agent_dir" text COLLATE "C" NOT NULL,
  "workspace_dir" text COLLATE "C" NOT NULL,
  "sessions_dir" text COLLATE "C" NOT NULL,
  "database_paths_json" text COLLATE "C" NOT NULL DEFAULT '[]',
  "cleanup_paths_json" text COLLATE "C" NOT NULL DEFAULT '[]',
  "created_at" bigint NOT NULL,
  "cleanup_completed" bigint NOT NULL DEFAULT 0,
  "delete_files" bigint NOT NULL DEFAULT 1,
  PRIMARY KEY ("agent_id")
);
`}];return Object.defineProperty(this,"fragments",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get expectedCatalog(){let requiredColumn=(e,t)=>({name:e,type:t,nullable:!1,identity:!1,default:null}),nullableColumn=(e,t)=>({name:e,type:t,nullable:!0,identity:!1,default:null}),e=Yt([{name:`acp_replay_events`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`seq`,`bigint`),requiredColumn(`at`,`bigint`),requiredColumn(`session_key`,`text`),nullableColumn(`run_id`,`text`),requiredColumn(`update_json`,`text`),{name:`estimated_bytes`,type:`bigint`,nullable:!1,identity:!1,default:`0`}],pk:[`session_id`,`seq`],unique:[],foreignKeys:[{columns:[`session_id`],target:`acp_replay_sessions`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`acp_replay_sessions`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`cwd`,`text`),requiredColumn(`complete`,`bigint`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`),requiredColumn(`next_seq`,`bigint`),{name:`estimated_bytes`,type:`bigint`,nullable:!1,identity:!1,default:`0`}],pk:[`session_id`],unique:[],foreignKeys:[],indexes:3,checks:0},{name:`acp_sessions`,columns:[requiredColumn(`session_key`,`text`),nullableColumn(`session_id`,`text`),requiredColumn(`backend`,`text`),requiredColumn(`agent`,`text`),requiredColumn(`runtime_session_name`,`text`),nullableColumn(`identity_json`,`text`),nullableColumn(`resume_agent_session_id`,`text`),nullableColumn(`resume_acpx_session_id`,`text`),requiredColumn(`mode`,`text`),nullableColumn(`runtime_options_json`,`text`),nullableColumn(`cwd`,`text`),requiredColumn(`state`,`text`),requiredColumn(`last_activity_at`,`bigint`),nullableColumn(`last_error`,`text`),requiredColumn(`updated_at`,`bigint`)],pk:[`session_key`],unique:[],foreignKeys:[],indexes:5,checks:0},{name:`agent_database_leases`,columns:[requiredColumn(`lease_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`path`,`text`),requiredColumn(`owner_pid`,`bigint`),nullableColumn(`owner_start_time`,`bigint`),requiredColumn(`opened_at`,`bigint`),nullableColumn(`provenance`,`text`)],pk:[`lease_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`agent_databases`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`path`,`text`),requiredColumn(`schema_version`,`bigint`),requiredColumn(`last_seen_at`,`bigint`),nullableColumn(`size_bytes`,`bigint`)],pk:[`agent_id`,`path`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`agent_deletion_journal`,columns:[requiredColumn(`agent_id`,`text`),{name:`operation_id`,type:`text`,nullable:!1,identity:!1,default:`''`},nullableColumn(`phase`,`text`),requiredColumn(`agent_dir`,`text`),requiredColumn(`workspace_dir`,`text`),requiredColumn(`sessions_dir`,`text`),{name:`database_paths_json`,type:`text`,nullable:!1,identity:!1,default:`'[]'`},{name:`cleanup_paths_json`,type:`text`,nullable:!1,identity:!1,default:`'[]'`},requiredColumn(`created_at`,`bigint`),{name:`cleanup_completed`,type:`bigint`,nullable:!1,identity:!1,default:`0`},{name:`delete_files`,type:`bigint`,nullable:!1,identity:!1,default:`1`}],pk:[`agent_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`agent_provenance`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`created_via`,`text`),nullableColumn(`creator_agent_id`,`text`),requiredColumn(`created_at_ms`,`bigint`)],pk:[`agent_id`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`apns_registration_tombstones`,columns:[requiredColumn(`node_id`,`text`),requiredColumn(`deleted_at_ms`,`bigint`)],pk:[`node_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`apns_registrations`,columns:[requiredColumn(`node_id`,`text`),requiredColumn(`transport`,`text`),nullableColumn(`token`,`text`),nullableColumn(`relay_handle`,`text`),nullableColumn(`send_grant`,`text`),nullableColumn(`installation_id`,`text`),nullableColumn(`relay_origin`,`text`),requiredColumn(`topic`,`text`),requiredColumn(`environment`,`text`),nullableColumn(`distribution`,`text`),nullableColumn(`token_debug_suffix`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`node_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`audit_events`,columns:[{name:`sequence`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`event_id`,`text`),requiredColumn(`source_id`,`text`),{name:`schema_version`,type:`bigint`,nullable:!1,identity:!1,default:`1`},requiredColumn(`source_sequence`,`bigint`),requiredColumn(`occurred_at`,`bigint`),requiredColumn(`kind`,`text`),requiredColumn(`action`,`text`),requiredColumn(`status`,`text`),nullableColumn(`error_code`,`text`),requiredColumn(`actor_type`,`text`),requiredColumn(`actor_id`,`text`),nullableColumn(`agent_id`,`text`),nullableColumn(`session_key`,`text`),nullableColumn(`session_id`,`text`),nullableColumn(`run_id`,`text`),nullableColumn(`tool_call_id`,`text`),nullableColumn(`tool_name`,`text`),nullableColumn(`direction`,`text`),nullableColumn(`channel`,`text`),nullableColumn(`conversation_kind`,`text`),nullableColumn(`message_outcome`,`text`),nullableColumn(`reason_code`,`text`),nullableColumn(`delivery_kind`,`text`),nullableColumn(`failure_stage`,`text`),nullableColumn(`duration_ms`,`bigint`),nullableColumn(`result_count`,`bigint`),nullableColumn(`account_ref`,`text`),nullableColumn(`conversation_ref`,`text`),nullableColumn(`message_ref`,`text`),nullableColumn(`target_ref`,`text`)],pk:[`sequence`],unique:[[`event_id`],[`source_id`]],foreignKeys:[],indexes:11,checks:0},{name:`audit_identity_keys`,columns:[{name:`id`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`key_id`,`text`),requiredColumn(`key`,`bytea`),requiredColumn(`created_at`,`bigint`)],pk:[`id`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`backup_runs`,columns:[requiredColumn(`id`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`archive_path`,`text`),requiredColumn(`status`,`text`),requiredColumn(`manifest_json`,`text`)],pk:[`id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`capture_blobs`,columns:[requiredColumn(`blob_id`,`text`),nullableColumn(`content_type`,`text`),requiredColumn(`encoding`,`text`),requiredColumn(`size_bytes`,`bigint`),requiredColumn(`sha256`,`text`),requiredColumn(`data`,`bytea`),requiredColumn(`created_at`,`bigint`)],pk:[`blob_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`capture_events`,columns:[{name:`id`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`session_id`,`text`),requiredColumn(`ts`,`bigint`),requiredColumn(`source_scope`,`text`),requiredColumn(`source_process`,`text`),requiredColumn(`protocol`,`text`),requiredColumn(`direction`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`flow_id`,`text`),nullableColumn(`method`,`text`),nullableColumn(`host`,`text`),nullableColumn(`path`,`text`),nullableColumn(`status`,`bigint`),nullableColumn(`close_code`,`bigint`),nullableColumn(`content_type`,`text`),nullableColumn(`headers_json`,`text`),nullableColumn(`data_text`,`text`),nullableColumn(`data_blob_id`,`text`),nullableColumn(`data_sha256`,`text`),nullableColumn(`error_text`,`text`),nullableColumn(`meta_json`,`text`)],pk:[`id`],unique:[],foreignKeys:[{columns:[`data_blob_id`],target:`capture_blobs`,targetColumns:[`blob_id`],onUpdate:`NO ACTION`,onDelete:`SET NULL`,deferrable:!1,deferred:!1},{columns:[`session_id`],target:`capture_sessions`,targetColumns:[`id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:3,checks:0},{name:`capture_sessions`,columns:[requiredColumn(`id`,`text`),requiredColumn(`started_at`,`bigint`),nullableColumn(`ended_at`,`bigint`),requiredColumn(`mode`,`text`),requiredColumn(`source_scope`,`text`),requiredColumn(`source_process`,`text`),nullableColumn(`proxy_url`,`text`)],pk:[`id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`channel_ingress_events`,columns:[requiredColumn(`queue_name`,`text`),requiredColumn(`event_id`,`text`),requiredColumn(`channel_id`,`text`),requiredColumn(`account_id`,`text`),requiredColumn(`status`,`text`),nullableColumn(`lane_key`,`text`),requiredColumn(`payload_json`,`text`),nullableColumn(`metadata_json`,`text`),requiredColumn(`received_at`,`bigint`),requiredColumn(`updated_at`,`bigint`),nullableColumn(`claim_token`,`text`),nullableColumn(`claim_owner`,`text`),nullableColumn(`claimed_at`,`bigint`),{name:`attempts`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`last_attempt_at`,`bigint`),nullableColumn(`last_error`,`text`),nullableColumn(`failed_reason`,`text`),nullableColumn(`failed_at`,`bigint`),nullableColumn(`completed_at`,`bigint`),nullableColumn(`completed_metadata_json`,`text`)],pk:[`queue_name`,`event_id`],unique:[],foreignKeys:[],indexes:4,checks:0},{name:`channel_pairing_allow_entries`,columns:[requiredColumn(`channel_key`,`text`),requiredColumn(`account_id`,`text`),requiredColumn(`entry`,`text`),requiredColumn(`sort_order`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`channel_key`,`account_id`,`entry`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`channel_pairing_requests`,columns:[requiredColumn(`channel_key`,`text`),requiredColumn(`account_id`,`text`),requiredColumn(`request_id`,`text`),requiredColumn(`code`,`text`),requiredColumn(`created_at`,`text`),requiredColumn(`last_seen_at`,`text`),nullableColumn(`meta_json`,`text`)],pk:[`channel_key`,`account_id`,`request_id`],unique:[],foreignKeys:[],indexes:3,checks:0},{name:`clawhub_promotion_claims`,columns:[requiredColumn(`slug`,`text`),nullableColumn(`provider`,`text`),requiredColumn(`model_keys_json`,`text`),requiredColumn(`ends_at_ms`,`bigint`),requiredColumn(`claimed_at_ms`,`bigint`)],pk:[`slug`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`config_health_entries`,columns:[requiredColumn(`config_path`,`text`),nullableColumn(`last_known_good_json`,`text`),nullableColumn(`last_promoted_good_json`,`text`),nullableColumn(`last_observed_suspicious_signature`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`config_path`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`config_machine_state`,columns:[requiredColumn(`state_key`,`text`),requiredColumn(`value_json`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`state_key`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`config_revision_keys`,columns:[{name:`id`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`hmac_key`,`bytea`)],pk:[`id`],unique:[],foreignKeys:[],indexes:1,checks:2},{name:`cron_job_runtime_authorities`,columns:[requiredColumn(`store_key`,`text`),requiredColumn(`job_id`,`text`),nullableColumn(`authority_json`,`text`),nullableColumn(`authority_input_fingerprint`,`text`),requiredColumn(`recovery_required`,`bigint`)],pk:[`store_key`,`job_id`],unique:[],foreignKeys:[{columns:[`store_key`,`job_id`],target:`cron_jobs`,targetColumns:[`store_key`,`job_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`cron_job_scratch`,columns:[requiredColumn(`store_key`,`text`),requiredColumn(`job_id`,`text`),nullableColumn(`content`,`text`),requiredColumn(`revision`,`bigint`),nullableColumn(`source_sha256`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`store_key`,`job_id`],unique:[],foreignKeys:[],indexes:2,checks:2},{name:`cron_jobs`,columns:[requiredColumn(`store_key`,`text`),requiredColumn(`job_id`,`text`),nullableColumn(`declaration_key`,`text`),nullableColumn(`owner_agent_id`,`text`),requiredColumn(`name`,`text`),nullableColumn(`description`,`text`),requiredColumn(`enabled`,`bigint`),nullableColumn(`agent_id`,`text`),requiredColumn(`payload_kind`,`text`),requiredColumn(`job_json`,`text`),nullableColumn(`grant_definition_revision`,`text`),nullableColumn(`grant_definition_generation`,`bigint`),nullableColumn(`grant_definition_updated_at`,`bigint`),{name:`state_json`,type:`text`,nullable:!1,identity:!1,default:`'{}'`},nullableColumn(`runtime_updated_at_ms`,`bigint`),nullableColumn(`schedule_identity`,`text`),{name:`sort_order`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`updated_at`,`bigint`)],pk:[`store_key`,`job_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`cron_run_receipts`,columns:[requiredColumn(`cursor_id`,`bigint`),requiredColumn(`receipt_id`,`text`),requiredColumn(`store_key`,`text`),requiredColumn(`job_id`,`text`),requiredColumn(`config_revision`,`text`),requiredColumn(`agent_id`,`text`),nullableColumn(`request_run_id`,`text`),{name:`delivery_attempt_state`,type:`text`,nullable:!1,identity:!1,default:`'unknown'`},requiredColumn(`status`,`text`),requiredColumn(`owner_pid`,`bigint`),nullableColumn(`owner_start_time`,`bigint`),requiredColumn(`started_at_ms`,`bigint`),nullableColumn(`finished_at_ms`,`bigint`),nullableColumn(`error_text`,`text`)],pk:[`receipt_id`],unique:[],foreignKeys:[],indexes:4,checks:3},{name:`cron_run_trigger_state_retirements`,columns:[requiredColumn(`receipt_id`,`text`)],pk:[`receipt_id`],unique:[],foreignKeys:[{columns:[`receipt_id`],target:`cron_run_receipts`,targetColumns:[`receipt_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`current_conversation_bindings`,columns:[requiredColumn(`binding_key`,`text`),requiredColumn(`binding_id`,`text`),requiredColumn(`target_session_key`,`text`),requiredColumn(`channel`,`text`),requiredColumn(`account_id`,`text`),requiredColumn(`conversation_kind`,`text`),nullableColumn(`parent_conversation_id`,`text`),requiredColumn(`conversation_id`,`text`),requiredColumn(`target_kind`,`text`),requiredColumn(`status`,`text`),requiredColumn(`bound_at`,`bigint`),nullableColumn(`expires_at`,`bigint`),nullableColumn(`metadata_json`,`text`),requiredColumn(`record_json`,`text`),requiredColumn(`updated_at`,`bigint`)],pk:[`binding_key`],unique:[],foreignKeys:[],indexes:4,checks:0},{name:`delivery_queue_entries`,columns:[requiredColumn(`queue_name`,`text`),requiredColumn(`id`,`text`),requiredColumn(`status`,`text`),nullableColumn(`entry_kind`,`text`),nullableColumn(`session_key`,`text`),nullableColumn(`channel`,`text`),nullableColumn(`target`,`text`),nullableColumn(`account_id`,`text`),{name:`retry_count`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`last_attempt_at`,`bigint`),nullableColumn(`last_error`,`text`),nullableColumn(`recovery_state`,`text`),nullableColumn(`platform_send_started_at`,`bigint`),requiredColumn(`entry_json`,`text`),nullableColumn(`retention_id_prefix`,`text`),nullableColumn(`retention_max_age_ms`,`bigint`),nullableColumn(`retention_max_entries`,`bigint`),requiredColumn(`enqueued_at`,`bigint`),requiredColumn(`updated_at`,`bigint`),nullableColumn(`failed_at`,`bigint`)],pk:[`queue_name`,`id`],unique:[],foreignKeys:[],indexes:6,checks:0},{name:`device_bootstrap_tokens`,columns:[requiredColumn(`token_key`,`text`),requiredColumn(`token`,`text`),nullableColumn(`setup_id`,`text`),requiredColumn(`ts`,`bigint`),nullableColumn(`device_id`,`text`),nullableColumn(`public_key`,`text`),nullableColumn(`profile_json`,`text`),nullableColumn(`redeemed_profile_json`,`text`),nullableColumn(`pending_profile_json`,`text`),requiredColumn(`issued_at_ms`,`bigint`),nullableColumn(`last_used_at_ms`,`bigint`)],pk:[`token_key`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`device_pair_setup_completions`,columns:[requiredColumn(`setup_id`,`text`),requiredColumn(`device_id`,`text`),nullableColumn(`device_name`,`text`),requiredColumn(`access`,`text`),requiredColumn(`completed_at_ms`,`bigint`),requiredColumn(`delivery_state`,`text`),requiredColumn(`retain_until_ms`,`bigint`)],pk:[`setup_id`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`device_pairing_browser_requests`,columns:[requiredColumn(`request_id`,`text`),requiredColumn(`code`,`text`),requiredColumn(`device_id`,`text`),requiredColumn(`public_key`,`text`),nullableColumn(`remote_ip`,`text`),nullableColumn(`user_agent`,`text`),nullableColumn(`origin`,`text`),requiredColumn(`status`,`text`),nullableColumn(`approved_token_sha256`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`expires_at_ms`,`bigint`)],pk:[`request_id`],unique:[[`code`],[`device_id`]],foreignKeys:[],indexes:3,checks:1},{name:`device_pairing_join_codes`,columns:[nullableColumn(`shortcode`,`text`),nullableColumn(`payload_json`,`text`),nullableColumn(`created_at_ms`,`bigint`),nullableColumn(`expires_at_ms`,`bigint`)],pk:[],unique:[],foreignKeys:[],indexes:0,checks:0},{name:`device_pairing_paired`,columns:[requiredColumn(`device_id`,`text`),requiredColumn(`public_key`,`text`),nullableColumn(`display_name`,`text`),nullableColumn(`operator_label`,`text`),nullableColumn(`platform`,`text`),nullableColumn(`device_family`,`text`),nullableColumn(`client_id`,`text`),nullableColumn(`client_mode`,`text`),nullableColumn(`browser_origin`,`text`),nullableColumn(`role`,`text`),nullableColumn(`roles_json`,`text`),nullableColumn(`scopes_json`,`text`),nullableColumn(`approved_scopes_json`,`text`),nullableColumn(`remote_ip`,`text`),nullableColumn(`tokens_json`,`text`),nullableColumn(`approved_via`,`text`),nullableColumn(`node_surface_json`,`text`),nullableColumn(`pending_node_surface_json`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`approved_at_ms`,`bigint`),nullableColumn(`last_seen_at_ms`,`bigint`),nullableColumn(`last_seen_reason`,`text`)],pk:[`device_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`device_pairing_pending`,columns:[requiredColumn(`request_id`,`text`),requiredColumn(`device_id`,`text`),requiredColumn(`public_key`,`text`),nullableColumn(`display_name`,`text`),nullableColumn(`platform`,`text`),nullableColumn(`device_family`,`text`),nullableColumn(`client_id`,`text`),nullableColumn(`client_mode`,`text`),nullableColumn(`browser_origin`,`text`),nullableColumn(`role`,`text`),nullableColumn(`roles_json`,`text`),nullableColumn(`scopes_json`,`text`),nullableColumn(`remote_ip`,`text`),nullableColumn(`silent`,`bigint`),nullableColumn(`is_repair`,`bigint`),requiredColumn(`ts`,`bigint`),nullableColumn(`refreshed_at_ms`,`bigint`)],pk:[`request_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`diagnostic_events`,columns:[requiredColumn(`scope`,`text`),requiredColumn(`event_key`,`text`),requiredColumn(`payload_json`,`text`),requiredColumn(`created_at`,`bigint`),{name:`sequence`,type:`bigint`,nullable:!1,identity:!1,default:`0`}],pk:[`scope`,`event_key`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`durable_background_processes`,columns:[requiredColumn(`id`,`text`),requiredColumn(`record_json`,`text`)],pk:[`id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`exec_approvals_config`,columns:[requiredColumn(`config_key`,`text`),requiredColumn(`raw_json`,`text`),nullableColumn(`socket_path`,`text`),requiredColumn(`has_socket_token`,`bigint`),nullableColumn(`default_security`,`text`),nullableColumn(`default_ask`,`text`),nullableColumn(`default_ask_fallback`,`text`),nullableColumn(`auto_allow_skills`,`bigint`),requiredColumn(`agent_count`,`bigint`),requiredColumn(`allowlist_count`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`config_key`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`execution_decision_facts`,columns:[requiredColumn(`cursor_id`,`bigint`),requiredColumn(`receipt_id`,`text`),requiredColumn(`context_id`,`text`),requiredColumn(`execution_id`,`text`),requiredColumn(`run_id`,`text`),nullableColumn(`action_id`,`text`),requiredColumn(`action_family`,`text`),requiredColumn(`decision_outcome`,`text`),requiredColumn(`coverage_state`,`text`),requiredColumn(`reason_code`,`text`),requiredColumn(`owner`,`text`),requiredColumn(`source_ref`,`text`),requiredColumn(`occurred_at`,`bigint`),requiredColumn(`receipt_bytes`,`bigint`),requiredColumn(`receipt_json`,`text`)],pk:[`receipt_id`],unique:[[`occurred_at`,`receipt_id`]],foreignKeys:[],indexes:5,checks:14},{name:`execution_identity_contexts`,columns:[requiredColumn(`context_id`,`text`),requiredColumn(`execution_id`,`text`),requiredColumn(`run_id`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`coverage_state`,`text`),requiredColumn(`context_bytes`,`bigint`),requiredColumn(`context_json`,`text`)],pk:[`context_id`],unique:[[`execution_id`],[`created_at`,`context_id`]],foreignKeys:[],indexes:4,checks:7},{name:`execution_owner_lifecycle_bindings`,columns:[requiredColumn(`owner_kind`,`text`),requiredColumn(`owner_id`,`text`),requiredColumn(`context_id`,`text`),requiredColumn(`execution_id`,`text`)],pk:[`owner_kind`,`owner_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`flow_runs`,columns:[requiredColumn(`flow_id`,`text`),nullableColumn(`shape`,`text`),{name:`sync_mode`,type:`text`,nullable:!1,identity:!1,default:`'managed'`},requiredColumn(`owner_key`,`text`),nullableColumn(`requester_origin_json`,`text`),nullableColumn(`controller_id`,`text`),{name:`revision`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`status`,`text`),requiredColumn(`notify_policy`,`text`),requiredColumn(`goal`,`text`),nullableColumn(`current_step`,`text`),nullableColumn(`blocked_task_id`,`text`),nullableColumn(`blocked_summary`,`text`),nullableColumn(`state_json`,`text`),nullableColumn(`wait_json`,`text`),nullableColumn(`cancel_requested_at`,`bigint`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`),nullableColumn(`ended_at`,`bigint`)],pk:[`flow_id`],unique:[],foreignKeys:[],indexes:4,checks:0},{name:`gateway_boot_lifecycle`,columns:[requiredColumn(`boot_id`,`text`),requiredColumn(`pid`,`bigint`),requiredColumn(`started_at_ms`,`bigint`),nullableColumn(`completed_at_ms`,`bigint`),nullableColumn(`outcome`,`text`),nullableColumn(`startup_reason`,`text`),nullableColumn(`reason`,`text`)],pk:[`boot_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`gateway_restart_handoff`,columns:[requiredColumn(`handoff_key`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`version`,`bigint`),requiredColumn(`intent_id`,`text`),requiredColumn(`pid`,`bigint`),nullableColumn(`process_instance_id`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`expires_at`,`bigint`),nullableColumn(`reason`,`text`),nullableColumn(`restart_trace_started_at`,`bigint`),nullableColumn(`restart_trace_last_at`,`bigint`),requiredColumn(`source`,`text`),requiredColumn(`restart_kind`,`text`),requiredColumn(`supervisor_mode`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`handoff_key`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`gateway_restart_intent`,columns:[requiredColumn(`intent_key`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`pid`,`bigint`),requiredColumn(`created_at`,`bigint`),nullableColumn(`reason`,`text`),nullableColumn(`force`,`bigint`),nullableColumn(`wait_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`intent_key`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`gateway_restart_sentinel`,columns:[requiredColumn(`sentinel_key`,`text`),requiredColumn(`version`,`bigint`),requiredColumn(`kind`,`text`),requiredColumn(`status`,`text`),requiredColumn(`ts`,`bigint`),nullableColumn(`session_key`,`text`),nullableColumn(`thread_id`,`text`),nullableColumn(`delivery_channel`,`text`),nullableColumn(`delivery_to`,`text`),nullableColumn(`delivery_account_id`,`text`),nullableColumn(`message`,`text`),nullableColumn(`continuation_json`,`text`),nullableColumn(`doctor_hint`,`text`),nullableColumn(`stats_json`,`text`),requiredColumn(`payload_json`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`sentinel_key`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`github_personal_publication_requests`,columns:[requiredColumn(`request_id`,`text`),requiredColumn(`owner_profile_id`,`text`),requiredColumn(`connection_generation`,`text`),requiredColumn(`idempotency_key`,`text`),requiredColumn(`request_digest`,`text`),requiredColumn(`session_id`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`worktree_id`,`text`),requiredColumn(`repository_fingerprint`,`text`),requiredColumn(`identity_source`,`text`),requiredColumn(`identity_profile_id`,`text`),requiredColumn(`identity_account_id`,`bigint`),requiredColumn(`identity_login`,`text`),nullableColumn(`title`,`text`),nullableColumn(`body`,`text`),requiredColumn(`status`,`text`),nullableColumn(`gateway_instance_id`,`text`),nullableColumn(`execution_id`,`text`),nullableColumn(`last_effect`,`text`),nullableColumn(`effect_state`,`text`),requiredColumn(`push_repository`,`text`),requiredColumn(`repository`,`text`),requiredColumn(`branch`,`text`),requiredColumn(`base_branch`,`text`),requiredColumn(`source_head_commit`,`text`),requiredColumn(`source_index_tree`,`text`),requiredColumn(`workspace_tree`,`text`),nullableColumn(`head_commit`,`text`),nullableColumn(`pull_request_url`,`text`),nullableColumn(`error_code`,`text`),nullableColumn(`next_action`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),nullableColumn(`reported_at_ms`,`bigint`),nullableColumn(`draft`,`bigint`)],pk:[`request_id`],unique:[[`owner_profile_id`,`session_id`,`idempotency_key`]],foreignKeys:[],indexes:4,checks:37},{name:`github_publication_requests`,columns:[requiredColumn(`request_id`,`text`),requiredColumn(`idempotency_key`,`text`),requiredColumn(`request_digest`,`text`),requiredColumn(`session_id`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`worktree_id`,`text`),requiredColumn(`repository_fingerprint`,`text`),nullableColumn(`claim_id`,`text`),nullableColumn(`run_id`,`text`),nullableColumn(`environment_id`,`text`),nullableColumn(`owner_epoch`,`bigint`),nullableColumn(`placement_generation`,`bigint`),requiredColumn(`identity_source`,`text`),nullableColumn(`identity_profile_id`,`text`),requiredColumn(`identity_account_id`,`bigint`),requiredColumn(`identity_login`,`text`),nullableColumn(`title`,`text`),nullableColumn(`body`,`text`),requiredColumn(`status`,`text`),nullableColumn(`gateway_instance_id`,`text`),nullableColumn(`repository`,`text`),requiredColumn(`branch`,`text`),nullableColumn(`base_branch`,`text`),nullableColumn(`source_head_commit`,`text`),nullableColumn(`source_index_tree`,`text`),nullableColumn(`workspace_tree`,`text`),nullableColumn(`head_commit`,`text`),nullableColumn(`pull_request_url`,`text`),nullableColumn(`error_code`,`text`),nullableColumn(`next_action`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),nullableColumn(`reported_at_ms`,`bigint`),nullableColumn(`draft`,`bigint`)],pk:[`request_id`],unique:[[`session_id`,`idempotency_key`]],foreignKeys:[],indexes:3,checks:9},{name:`github_publication_session_lifecycles`,columns:[requiredColumn(`publication_kind`,`text`),requiredColumn(`request_id`,`text`),nullableColumn(`lifecycle_revision`,`text`),nullableColumn(`requester_authority_json`,`text`)],pk:[`publication_kind`,`request_id`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`github_repository_publication_requests`,columns:[requiredColumn(`request_id`,`text`),nullableColumn(`owner_profile_id`,`text`),nullableColumn(`connection_generation`,`text`),requiredColumn(`idempotency_key`,`text`),requiredColumn(`request_digest`,`text`),requiredColumn(`session_id`,`text`),nullableColumn(`session_lifecycle_revision`,`text`),nullableColumn(`requester_authority_json`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`workspace_id`,`text`),nullableColumn(`checkpoint_ref`,`text`),nullableColumn(`checkpoint_digest`,`text`),nullableColumn(`claim_id`,`text`),nullableColumn(`run_id`,`text`),nullableColumn(`environment_id`,`text`),nullableColumn(`owner_epoch`,`bigint`),nullableColumn(`placement_generation`,`bigint`),requiredColumn(`identity_source`,`text`),nullableColumn(`identity_profile_id`,`text`),requiredColumn(`identity_account_id`,`bigint`),requiredColumn(`identity_login`,`text`),nullableColumn(`title`,`text`),nullableColumn(`body`,`text`),requiredColumn(`status`,`text`),nullableColumn(`gateway_instance_id`,`text`),nullableColumn(`execution_id`,`text`),nullableColumn(`last_effect`,`text`),nullableColumn(`effect_state`,`text`),nullableColumn(`push_repository`,`text`),nullableColumn(`repository`,`text`),requiredColumn(`branch`,`text`),nullableColumn(`base_branch`,`text`),nullableColumn(`source_head_commit`,`text`),nullableColumn(`source_index_tree`,`text`),nullableColumn(`workspace_tree`,`text`),nullableColumn(`previous_head_commit`,`text`),nullableColumn(`pushed_head_commit`,`text`),nullableColumn(`head_commit`,`text`),nullableColumn(`pull_request_url`,`text`),nullableColumn(`error_code`,`text`),nullableColumn(`next_action`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),nullableColumn(`reported_at_ms`,`bigint`),nullableColumn(`draft`,`bigint`)],pk:[`request_id`],unique:[],foreignKeys:[],indexes:3,checks:7},{name:`local_workspace_manifest_nodes`,columns:[requiredColumn(`worktree_id`,`text`),requiredColumn(`path`,`text`),requiredColumn(`node_json`,`text`)],pk:[`worktree_id`,`path`],unique:[],foreignKeys:[{columns:[`worktree_id`],target:`local_workspace_projections`,targetColumns:[`worktree_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`local_workspace_projections`,columns:[requiredColumn(`worktree_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`session_id`,`text`),nullableColumn(`lifecycle_revision`,`text`),requiredColumn(`projection_path`,`text`),requiredColumn(`base_commit`,`text`),requiredColumn(`source_paths_json`,`text`),nullableColumn(`baseline_json`,`text`),nullableColumn(`baseline_ref`,`text`),nullableColumn(`pending_ref`,`text`),nullableColumn(`pending_target`,`text`),nullableColumn(`paused_runtimes_json`,`text`),nullableColumn(`journal_json`,`text`),nullableColumn(`journal_pack`,`bytea`),{name:`revision`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`created_at_ms`,`bigint`),nullableColumn(`checkpoint_json`,`text`),nullableColumn(`tree_root_digest`,`bytea`),nullableColumn(`source_paths_digest`,`bytea`),nullableColumn(`canonical_fingerprints`,`bytea`),nullableColumn(`projection_fingerprints`,`bytea`)],pk:[`worktree_id`],unique:[[`projection_path`]],foreignKeys:[],indexes:2,checks:5},{name:`local_workspace_source_path_sets`,columns:[requiredColumn(`path_digest`,`bytea`),requiredColumn(`paths_zstd`,`bytea`),requiredColumn(`sweep_epoch`,`bigint`)],pk:[`path_digest`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`local_workspace_tree_packs`,columns:[requiredColumn(`tree_digest`,`bytea`),requiredColumn(`records_json`,`text`),requiredColumn(`children_json`,`text`),requiredColumn(`sweep_epoch`,`bigint`)],pk:[`tree_digest`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`macos_port_guardian_records`,columns:[{name:`pid`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`port`,`bigint`),requiredColumn(`command`,`text`),requiredColumn(`mode`,`text`),requiredColumn(`timestamp`,`double precision`)],pk:[`pid`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`managed_outgoing_image_records`,columns:[requiredColumn(`attachment_id`,`text`),requiredColumn(`session_key`,`text`),nullableColumn(`agent_id`,`text`),nullableColumn(`message_id`,`text`),requiredColumn(`created_at`,`text`),nullableColumn(`updated_at`,`text`),nullableColumn(`retention_class`,`text`),requiredColumn(`alt`,`text`),requiredColumn(`original_media_root`,`text`),requiredColumn(`original_media_id`,`text`),requiredColumn(`original_media_subdir`,`text`),requiredColumn(`original_content_type`,`text`),nullableColumn(`original_width`,`bigint`),nullableColumn(`original_height`,`bigint`),nullableColumn(`original_size_bytes`,`bigint`),nullableColumn(`original_filename`,`text`),requiredColumn(`record_json`,`text`),{name:`cleanup_pending`,type:`bigint`,nullable:!1,identity:!1,default:`0`}],pk:[`attachment_id`],unique:[],foreignKeys:[],indexes:5,checks:1},{name:`mcp_oauth_pending_authorizations`,columns:[requiredColumn(`state`,`text`),requiredColumn(`store_key`,`text`),requiredColumn(`create_time`,`bigint`)],pk:[`state`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`mcp_oauth_stores`,columns:[requiredColumn(`store_key`,`text`),requiredColumn(`format_version`,`bigint`),requiredColumn(`store_json`,`text`),requiredColumn(`updated_at`,`bigint`)],pk:[`store_key`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`meeting_transcript_sessions`,columns:[nullableColumn(`started_at_ms`,`bigint`),requiredColumn(`session_id`,`text`),requiredColumn(`started_at`,`text`),requiredColumn(`selector`,`text`),requiredColumn(`export_key`,`text`),requiredColumn(`session_slug`,`text`),requiredColumn(`provider_id`,`text`),nullableColumn(`title`,`text`),requiredColumn(`source_json`,`text`),nullableColumn(`source_account_id`,`text`),nullableColumn(`source_guild_id`,`text`),nullableColumn(`source_channel_id`,`text`),nullableColumn(`source_meeting_url`,`text`),nullableColumn(`source_thread_ts`,`text`),nullableColumn(`source_file_id`,`text`),nullableColumn(`stopped_at`,`text`),nullableColumn(`metadata_json`,`text`),nullableColumn(`metadata_agent_id`,`text`),{name:`export_manifest_json`,type:`text`,nullable:!1,identity:!1,default:`'{}'`},{name:`export_pending_json`,type:`text`,nullable:!1,identity:!1,default:`'[]'`},{name:`next_utterance_seq`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`session_id`,`started_at`],unique:[[`selector`]],foreignKeys:[],indexes:10,checks:3},{name:`meeting_transcript_summaries`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`session_started_at`,`text`),nullableColumn(`generated_at`,`text`),nullableColumn(`summary_json`,`text`),nullableColumn(`overview`,`text`),nullableColumn(`markdown`,`text`),requiredColumn(`utterance_count`,`bigint`)],pk:[`session_id`,`session_started_at`],unique:[],foreignKeys:[{columns:[`session_id`,`session_started_at`],target:`meeting_transcript_sessions`,targetColumns:[`session_id`,`started_at`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`meeting_transcript_utterances`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`session_started_at`,`text`),requiredColumn(`sequence`,`bigint`),nullableColumn(`utterance_id`,`text`),nullableColumn(`started_at`,`text`),nullableColumn(`ended_at`,`text`),nullableColumn(`speaker_id`,`text`),nullableColumn(`speaker_label`,`text`),requiredColumn(`text`,`text`),nullableColumn(`final`,`bigint`),nullableColumn(`metadata_json`,`text`)],pk:[`session_id`,`session_started_at`,`sequence`],unique:[],foreignKeys:[{columns:[`session_id`,`session_started_at`],target:`meeting_transcript_sessions`,targetColumns:[`session_id`,`started_at`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:2},{name:`migration_runs`,columns:[requiredColumn(`id`,`text`),requiredColumn(`started_at`,`bigint`),nullableColumn(`finished_at`,`bigint`),requiredColumn(`status`,`text`),requiredColumn(`report_json`,`text`)],pk:[`id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`migration_sources`,columns:[requiredColumn(`source_key`,`text`),requiredColumn(`migration_kind`,`text`),requiredColumn(`source_path`,`text`),requiredColumn(`target_table`,`text`),nullableColumn(`source_sha256`,`text`),nullableColumn(`source_size_bytes`,`bigint`),nullableColumn(`source_record_count`,`bigint`),requiredColumn(`last_run_id`,`text`),requiredColumn(`status`,`text`),requiredColumn(`imported_at`,`bigint`),{name:`removed_source`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`report_json`,`text`)],pk:[`source_key`],unique:[],foreignKeys:[{columns:[`last_run_id`],target:`migration_runs`,targetColumns:[`id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:3,checks:0},{name:`native_hook_relay_bridges`,columns:[requiredColumn(`relay_id`,`text`),requiredColumn(`pid`,`bigint`),requiredColumn(`hostname`,`text`),requiredColumn(`port`,`bigint`),requiredColumn(`token`,`text`),requiredColumn(`expires_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`relay_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`node_worker_launch_boots`,columns:[requiredColumn(`launch_id`,`text`),nullableColumn(`boot_id`,`text`)],pk:[`launch_id`],unique:[],foreignKeys:[{columns:[`launch_id`],target:`node_worker_launches`,targetColumns:[`launch_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:1},{name:`node_worker_launch_cleanup`,columns:[requiredColumn(`launch_id`,`text`),requiredColumn(`cleanup_mode`,`text`),nullableColumn(`lineage_settled`,`bigint`)],pk:[`launch_id`],unique:[],foreignKeys:[{columns:[`launch_id`],target:`node_worker_launches`,targetColumns:[`launch_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`node_worker_launch_containers`,columns:[requiredColumn(`launch_id`,`text`),nullableColumn(`container_json`,`text`)],pk:[`launch_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`node_worker_launch_process_scopes`,columns:[requiredColumn(`launch_id`,`text`),requiredColumn(`scope_kind`,`text`),nullableColumn(`descendants_reaped`,`bigint`)],pk:[`launch_id`],unique:[],foreignKeys:[{columns:[`launch_id`],target:`node_worker_launches`,targetColumns:[`launch_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`node_worker_launches`,columns:[requiredColumn(`launch_id`,`text`),requiredColumn(`plan_hash`,`text`),requiredColumn(`gateway_namespace`,`text`),requiredColumn(`environment_id`,`text`),requiredColumn(`session_id`,`text`),requiredColumn(`owner_epoch`,`bigint`),requiredColumn(`placement_generation`,`bigint`),requiredColumn(`run_id`,`text`),requiredColumn(`state`,`text`),requiredColumn(`supervisor_pid`,`bigint`),requiredColumn(`supervisor_start_time`,`bigint`),nullableColumn(`worker_pid`,`bigint`),nullableColumn(`worker_start_time`,`bigint`),nullableColumn(`result_json`,`text`),nullableColumn(`error_text`,`text`),nullableColumn(`completed_at_ms`,`bigint`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`launch_id`],unique:[],foreignKeys:[],indexes:2,checks:20},{name:`node_worker_prepared_workspaces`,columns:[requiredColumn(`preparation_key`,`text`),requiredColumn(`cache_key`,`text`),requiredColumn(`gateway_namespace`,`text`),requiredColumn(`workspace_dir`,`text`),requiredColumn(`home_dir`,`text`),requiredColumn(`source_manifest_ref`,`text`),requiredColumn(`prepared_manifest_ref`,`text`),requiredColumn(`state`,`text`),requiredColumn(`environment_id`,`text`),nullableColumn(`session_id`,`text`),nullableColumn(`session_key`,`text`),nullableColumn(`owner_epoch`,`bigint`),requiredColumn(`created_at_ms`,`bigint`),nullableColumn(`bound_at_ms`,`bigint`),nullableColumn(`retired_at_ms`,`bigint`)],pk:[`preparation_key`],unique:[[`workspace_dir`]],foreignKeys:[],indexes:2,checks:15},{name:`node_worker_turns`,columns:[requiredColumn(`turn_id`,`text`),requiredColumn(`owner_launch_id`,`text`),requiredColumn(`plan_hash`,`text`),requiredColumn(`run_id`,`text`),requiredColumn(`state`,`text`),nullableColumn(`result_json`,`text`),nullableColumn(`error_text`,`text`),nullableColumn(`completed_at_ms`,`bigint`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`turn_id`],unique:[],foreignKeys:[{columns:[`owner_launch_id`],target:`node_worker_launches`,targetColumns:[`launch_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:3,checks:10},{name:`official_external_plugin_catalog_snapshots`,columns:[requiredColumn(`feed_url`,`text`),requiredColumn(`body`,`text`),requiredColumn(`status`,`bigint`),nullableColumn(`etag`,`text`),nullableColumn(`last_modified`,`text`),requiredColumn(`checksum`,`text`),requiredColumn(`saved_at`,`text`),nullableColumn(`trust_mode`,`text`),nullableColumn(`trust_key_id`,`text`),nullableColumn(`trust_signature_count`,`bigint`),nullableColumn(`trust_threshold`,`bigint`),nullableColumn(`trust_verified_at`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`feed_url`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`operator_approval_execution_identities`,columns:[requiredColumn(`approval_id`,`text`),requiredColumn(`source_context_id`,`text`),requiredColumn(`source_execution_id`,`text`)],pk:[`approval_id`],unique:[],foreignKeys:[{columns:[`approval_id`],target:`operator_approvals`,targetColumns:[`approval_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`operator_approval_standing_grant_generations`,columns:[requiredColumn(`grant_id`,`text`),requiredColumn(`job_definition_generation`,`bigint`)],pk:[`grant_id`],unique:[],foreignKeys:[{columns:[`grant_id`],target:`operator_approval_standing_grants`,targetColumns:[`grant_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:1},{name:`operator_approval_standing_grants`,columns:[requiredColumn(`grant_id`,`text`),requiredColumn(`minted_by_approval_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`cron_job_id`,`text`),requiredColumn(`job_config_revision`,`text`),requiredColumn(`operation_binding`,`text`),requiredColumn(`created_at_ms`,`bigint`),nullableColumn(`expires_at_ms`,`bigint`),nullableColumn(`revoked_at_ms`,`bigint`),nullableColumn(`revoked_by`,`text`),nullableColumn(`last_used_at_ms`,`bigint`),{name:`use_count`,type:`bigint`,nullable:!1,identity:!1,default:`0`}],pk:[`grant_id`],unique:[],foreignKeys:[{columns:[`minted_by_approval_id`],target:`operator_approvals`,targetColumns:[`approval_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:6},{name:`operator_approvals`,columns:[requiredColumn(`cursor_id`,`bigint`),requiredColumn(`approval_id`,`text`),requiredColumn(`resolution_ref`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`status`,`text`),requiredColumn(`presentation_json`,`text`),nullableColumn(`requested_by_device_id`,`text`),nullableColumn(`requested_by_client_id`,`text`),{name:`requested_by_device_token_auth`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`reviewer_device_ids_json`,`text`),nullableColumn(`source_agent_id`,`text`),nullableColumn(`source_session_key`,`text`),nullableColumn(`source_session_id`,`text`),nullableColumn(`source_run_id`,`text`),nullableColumn(`source_tool_call_id`,`text`),nullableColumn(`source_tool_name`,`text`),requiredColumn(`audience_session_keys_json`,`text`),requiredColumn(`runtime_epoch`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`expires_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),nullableColumn(`decision`,`text`),nullableColumn(`terminal_reason`,`text`),nullableColumn(`resolved_at_ms`,`bigint`),nullableColumn(`resolver_kind`,`text`),nullableColumn(`resolver_id`,`text`),nullableColumn(`consumed_at_ms`,`bigint`),nullableColumn(`consumed_by`,`text`),nullableColumn(`requested_by_profile_id`,`text`)],pk:[`approval_id`],unique:[],foreignKeys:[],indexes:8,checks:16},{name:`outbound_media_provenance`,columns:[requiredColumn(`realpath`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`version`,`bigint`),requiredColumn(`sha256`,`text`),requiredColumn(`size_bytes`,`bigint`),requiredColumn(`created_at_ms`,`bigint`)],pk:[`realpath`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`outbound_message_execution_bindings`,columns:[requiredColumn(`event_id`,`text`),requiredColumn(`context_id`,`text`),requiredColumn(`execution_id`,`text`),requiredColumn(`run_id`,`text`)],pk:[`event_id`],unique:[],foreignKeys:[{columns:[`event_id`],target:`audit_events`,targetColumns:[`event_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:3},{name:`outbound_message_progress`,columns:[{name:`sequence`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`progress_id`,`text`),requiredColumn(`source_id`,`text`),requiredColumn(`source_sequence`,`bigint`),requiredColumn(`schema_version`,`bigint`),requiredColumn(`occurred_at`,`bigint`),requiredColumn(`action`,`text`),requiredColumn(`outcome`,`text`),requiredColumn(`actor_type`,`text`),requiredColumn(`actor_id`,`text`),nullableColumn(`agent_id`,`text`),nullableColumn(`run_id`,`text`),nullableColumn(`context_id`,`text`),nullableColumn(`execution_id`,`text`),requiredColumn(`channel`,`text`),requiredColumn(`conversation_kind`,`text`),nullableColumn(`duration_ms`,`bigint`),nullableColumn(`account_ref`,`text`),nullableColumn(`conversation_ref`,`text`),nullableColumn(`target_ref`,`text`)],pk:[`sequence`],unique:[[`progress_id`],[`source_id`],[`occurred_at`,`progress_id`]],foreignKeys:[],indexes:6,checks:14},{name:`plugin_binding_approvals`,columns:[requiredColumn(`plugin_root`,`text`),requiredColumn(`channel`,`text`),requiredColumn(`account_id`,`text`),requiredColumn(`plugin_id`,`text`),nullableColumn(`plugin_name`,`text`),requiredColumn(`approved_at`,`bigint`)],pk:[`plugin_root`,`channel`,`account_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`plugin_blob_entries`,columns:[requiredColumn(`plugin_id`,`text`),requiredColumn(`namespace`,`text`),requiredColumn(`entry_key`,`text`),requiredColumn(`metadata_json`,`text`),requiredColumn(`blob`,`bytea`),requiredColumn(`created_at`,`bigint`),nullableColumn(`expires_at`,`bigint`)],pk:[`plugin_id`,`namespace`,`entry_key`],unique:[],foreignKeys:[],indexes:3,checks:0},{name:`plugin_state_entries`,columns:[requiredColumn(`plugin_id`,`text`),requiredColumn(`namespace`,`text`),requiredColumn(`entry_key`,`text`),requiredColumn(`value_json`,`text`),requiredColumn(`created_at`,`bigint`),nullableColumn(`expires_at`,`bigint`)],pk:[`plugin_id`,`namespace`,`entry_key`],unique:[],foreignKeys:[],indexes:3,checks:0},{name:`projects`,columns:[requiredColumn(`id`,`text`),requiredColumn(`display_name`,`text`),requiredColumn(`repo_root`,`text`),nullableColumn(`origin_url`,`text`),requiredColumn(`source`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`id`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`sandbox_persistent_execs`,columns:[requiredColumn(`owner_key`,`text`),requiredColumn(`source_identity`,`text`),requiredColumn(`attempt_id`,`text`),requiredColumn(`owner_json`,`text`),requiredColumn(`backend_id`,`text`),requiredColumn(`backend_target_json`,`text`),requiredColumn(`workspace_binding_json`,`text`),requiredColumn(`container_id`,`text`),requiredColumn(`container_name`,`text`),requiredColumn(`container_started_at`,`text`),requiredColumn(`revision`,`bigint`),requiredColumn(`phase`,`text`),nullableColumn(`receipt_json`,`text`),nullableColumn(`error`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`owner_key`],unique:[[`attempt_id`]],foreignKeys:[],indexes:5,checks:4},{name:`sandbox_registry_entries`,columns:[requiredColumn(`registry_kind`,`text`),requiredColumn(`container_name`,`text`),nullableColumn(`session_key`,`text`),nullableColumn(`backend_id`,`text`),nullableColumn(`runtime_label`,`text`),nullableColumn(`image`,`text`),nullableColumn(`created_at_ms`,`bigint`),nullableColumn(`last_used_at_ms`,`bigint`),nullableColumn(`config_label_kind`,`text`),nullableColumn(`config_hash`,`text`),nullableColumn(`cdp_port`,`bigint`),nullableColumn(`no_vnc_port`,`bigint`),requiredColumn(`entry_json`,`text`),requiredColumn(`updated_at`,`bigint`)],pk:[`registry_kind`,`container_name`],unique:[],foreignKeys:[],indexes:4,checks:0},{name:`schema_meta`,columns:[requiredColumn(`meta_key`,`text`),requiredColumn(`role`,`text`),requiredColumn(`schema_version`,`bigint`),nullableColumn(`agent_id`,`text`),nullableColumn(`app_version`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`meta_key`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`secret_store_entries`,columns:[requiredColumn(`scope_kind`,`text`),requiredColumn(`scope_id`,`text`),requiredColumn(`name`,`text`),requiredColumn(`value`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),nullableColumn(`updated_by`,`text`),nullableColumn(`deleted_at_ms`,`bigint`),nullableColumn(`allowed_hosts`,`text`)],pk:[`scope_kind`,`scope_id`,`name`],unique:[],foreignKeys:[],indexes:2,checks:5},{name:`session_groups`,columns:[requiredColumn(`name`,`text`),requiredColumn(`position`,`bigint`),requiredColumn(`created_at`,`bigint`),nullableColumn(`cwd`,`text`),nullableColumn(`worktree`,`bigint`)],pk:[`name`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`session_inbox`,columns:[{name:`id`,type:`bigint`,nullable:!1,identity:!0,default:null},requiredColumn(`target_agent_id`,`text`),requiredColumn(`target_session_key`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`idempotency_key`,`text`),requiredColumn(`payload_json`,`text`),requiredColumn(`state`,`text`),nullableColumn(`send_started_at`,`bigint`),{name:`attempts`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`next_attempt_at`,`bigint`),nullableColumn(`last_error`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`id`],unique:[[`idempotency_key`]],foreignKeys:[],indexes:3,checks:2},{name:`session_repository_workspaces`,columns:[requiredColumn(`workspace_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`url`,`text`),nullableColumn(`requested_ref`,`text`),{name:`run_setup_script`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`base_commit`,`text`),nullableColumn(`base_manifest_hash`,`text`),requiredColumn(`branch`,`text`),nullableColumn(`checkpoint_ref`,`text`),nullableColumn(`manifest_hash`,`text`),requiredColumn(`revision`,`bigint`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),nullableColumn(`disk_authority_json`,`text`)],pk:[`workspace_id`],unique:[[`agent_id`,`session_key`]],foreignKeys:[],indexes:2,checks:11},{name:`session_state_events`,columns:[{name:`sequence`,type:`bigint`,nullable:!1,identity:!0,default:null},nullableColumn(`dedupe_key`,`text`),requiredColumn(`session_key`,`text`),nullableColumn(`session_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`actor_type`,`text`),nullableColumn(`actor_id`,`text`),nullableColumn(`run_id`,`text`),requiredColumn(`occurred_at`,`bigint`),requiredColumn(`summary`,`text`),nullableColumn(`payload_json`,`text`)],pk:[`sequence`],unique:[[`dedupe_key`]],foreignKeys:[],indexes:4,checks:0},{name:`session_state_heads`,columns:[requiredColumn(`session_key`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`last_sequence`,`bigint`),{name:`pruned_max_sequence`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`updated_at`,`bigint`)],pk:[`session_key`,`agent_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`session_upstream_links`,columns:[requiredColumn(`session_key`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`catalog_id`,`text`),requiredColumn(`host_id`,`text`),requiredColumn(`thread_id`,`text`),requiredColumn(`upstream_kind`,`text`),nullableColumn(`upstream_ref_json`,`text`),nullableColumn(`last_marker_json`,`text`),nullableColumn(`last_scanned_at`,`bigint`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`session_key`,`agent_id`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`session_watch_cursors`,columns:[requiredColumn(`watcher_session_key`,`text`),nullableColumn(`watcher_store_path`,`text`),requiredColumn(`target_session_key`,`text`),{name:`last_seen_sequence`,type:`bigint`,nullable:!1,identity:!1,default:`0`},{name:`notified_sequence`,type:`bigint`,nullable:!1,identity:!1,default:`0`},{name:`material_sequence`,type:`bigint`,nullable:!1,identity:!1,default:`0`},{name:`provenance`,type:`text`,nullable:!1,identity:!1,default:`'explicit'`},requiredColumn(`updated_at`,`bigint`)],pk:[`watcher_session_key`,`target_session_key`],unique:[],foreignKeys:[],indexes:2,checks:1},{name:`skill_library_entries`,columns:[requiredColumn(`skill_id`,`text`),nullableColumn(`owner_profile_id`,`text`),requiredColumn(`author_profile_id`,`text`),requiredColumn(`slug`,`text`),requiredColumn(`current_revision`,`text`),requiredColumn(`shared`,`bigint`),requiredColumn(`enabled`,`bigint`),requiredColumn(`removed`,`bigint`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`skill_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`skill_library_events`,columns:[requiredColumn(`event_id`,`text`),requiredColumn(`skill_id`,`text`),requiredColumn(`revision`,`text`),requiredColumn(`action`,`text`),requiredColumn(`actor_profile_id`,`text`),requiredColumn(`created_at`,`bigint`)],pk:[`event_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`skill_library_revisions`,columns:[requiredColumn(`skill_id`,`text`),requiredColumn(`revision`,`text`),requiredColumn(`description`,`text`),requiredColumn(`files_json`,`text`),requiredColumn(`created_at`,`bigint`)],pk:[`skill_id`,`revision`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`skill_library_uploads`,columns:[requiredColumn(`upload_id`,`text`),requiredColumn(`owner_profile_id`,`text`),requiredColumn(`slug`,`text`),requiredColumn(`size_bytes`,`bigint`),requiredColumn(`sha256`,`text`),requiredColumn(`archive_blob`,`bytea`),requiredColumn(`expires_at`,`bigint`),nullableColumn(`published_skill_id`,`text`)],pk:[`upload_id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`skill_upload_chunks`,columns:[requiredColumn(`upload_id`,`text`),requiredColumn(`byte_offset`,`bigint`),requiredColumn(`size_bytes`,`bigint`),requiredColumn(`chunk_blob`,`bytea`)],pk:[`upload_id`,`byte_offset`],unique:[],foreignKeys:[{columns:[`upload_id`],target:`skill_uploads`,targetColumns:[`upload_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:3},{name:`skill_uploads`,columns:[requiredColumn(`upload_id`,`text`),requiredColumn(`kind`,`text`),requiredColumn(`slug`,`text`),requiredColumn(`force`,`bigint`),requiredColumn(`size_bytes`,`bigint`),nullableColumn(`sha256`,`text`),nullableColumn(`actual_sha256`,`text`),requiredColumn(`received_bytes`,`bigint`),requiredColumn(`archive_blob`,`bytea`),requiredColumn(`created_at`,`bigint`),requiredColumn(`expires_at`,`bigint`),requiredColumn(`committed`,`bigint`),nullableColumn(`committed_at`,`bigint`),nullableColumn(`idempotency_key_hash`,`text`)],pk:[`upload_id`],unique:[[`idempotency_key_hash`]],foreignKeys:[],indexes:4,checks:0},{name:`skill_usage`,columns:[requiredColumn(`skill_file`,`text`),requiredColumn(`skill_key`,`text`),requiredColumn(`skill_name`,`text`),requiredColumn(`skill_source`,`text`),requiredColumn(`first_used_at_ms`,`bigint`),requiredColumn(`last_used_at_ms`,`bigint`),requiredColumn(`use_count`,`bigint`),nullableColumn(`last_agent_id`,`text`)],pk:[`skill_file`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`skill_workshop_activity`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`skill_name`,`text`),requiredColumn(`changed_at_ms`,`bigint`)],pk:[`agent_id`,`skill_name`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`skill_workshop_changes`,columns:[requiredColumn(`cursor_id`,`bigint`),requiredColumn(`change_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`skill_name`,`text`),requiredColumn(`action`,`text`),requiredColumn(`actor`,`text`),requiredColumn(`summary`,`text`),nullableColumn(`version_id`,`text`),nullableColumn(`session_key`,`text`),nullableColumn(`run_id`,`text`),requiredColumn(`created_at_ms`,`bigint`)],pk:[`change_id`],unique:[],foreignKeys:[],indexes:3,checks:2},{name:`state_leases`,columns:[requiredColumn(`scope`,`text`),requiredColumn(`lease_key`,`text`),requiredColumn(`owner`,`text`),nullableColumn(`expires_at`,`bigint`),nullableColumn(`heartbeat_at`,`bigint`),nullableColumn(`payload_json`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`scope`,`lease_key`],unique:[],foreignKeys:[],indexes:3,checks:0},{name:`subagent_runs`,columns:[requiredColumn(`run_id`,`text`),requiredColumn(`child_session_key`,`text`),nullableColumn(`controller_session_key`,`text`),nullableColumn(`controller_store_path`,`text`),requiredColumn(`requester_session_key`,`text`),nullableColumn(`requester_store_path`,`text`),requiredColumn(`created_at`,`bigint`),{name:`payload_json`,type:`text`,nullable:!1,identity:!1,default:`'{}'`}],pk:[`run_id`],unique:[],foreignKeys:[],indexes:4,checks:0},{name:`task_delivery_state`,columns:[requiredColumn(`task_id`,`text`),nullableColumn(`requester_origin_json`,`text`),nullableColumn(`last_notified_event_at`,`bigint`)],pk:[`task_id`],unique:[],foreignKeys:[{columns:[`task_id`],target:`task_runs`,targetColumns:[`task_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`task_runs`,columns:[requiredColumn(`task_id`,`text`),requiredColumn(`runtime`,`text`),nullableColumn(`task_kind`,`text`),nullableColumn(`source_id`,`text`),nullableColumn(`requester_session_key`,`text`),requiredColumn(`owner_key`,`text`),requiredColumn(`scope_kind`,`text`),nullableColumn(`child_session_key`,`text`),nullableColumn(`parent_flow_id`,`text`),nullableColumn(`parent_task_id`,`text`),nullableColumn(`agent_id`,`text`),nullableColumn(`requester_agent_id`,`text`),nullableColumn(`run_id`,`text`),nullableColumn(`execution_owner_host`,`text`),nullableColumn(`execution_owner_pid`,`bigint`),nullableColumn(`execution_owner_start_identity`,`bigint`),nullableColumn(`label`,`text`),requiredColumn(`task`,`text`),requiredColumn(`status`,`text`),requiredColumn(`delivery_status`,`text`),requiredColumn(`notify_policy`,`text`),requiredColumn(`created_at`,`bigint`),nullableColumn(`started_at`,`bigint`),nullableColumn(`ended_at`,`bigint`),nullableColumn(`last_event_at`,`bigint`),nullableColumn(`cleanup_after`,`bigint`),nullableColumn(`tool_use_count`,`bigint`),nullableColumn(`last_tool_name`,`text`),nullableColumn(`error`,`text`),nullableColumn(`progress_summary`,`text`),nullableColumn(`terminal_summary`,`text`),nullableColumn(`terminal_outcome`,`text`),nullableColumn(`detail_json`,`text`)],pk:[`task_id`],unique:[],foreignKeys:[],indexes:4,checks:0},{name:`template_cron_refs`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`manifest_id`,`text`),requiredColumn(`schema_version`,`text`),requiredColumn(`declaration_key`,`text`),nullableColumn(`scheduler_job_id`,`text`),requiredColumn(`status`,`text`),requiredColumn(`job_json`,`text`),nullableColumn(`error`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`agent_id`,`manifest_id`],unique:[[`declaration_key`],[`scheduler_job_id`]],foreignKeys:[],indexes:3,checks:0},{name:`template_installs`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`schema_version`,`text`),requiredColumn(`source_kind`,`text`),requiredColumn(`template_name`,`text`),requiredColumn(`template_version`,`text`),requiredColumn(`package_root`,`text`),requiredColumn(`manifest_path`,`text`),requiredColumn(`integrity_kind`,`text`),requiredColumn(`integrity`,`text`),requiredColumn(`source_byte_length`,`bigint`),requiredColumn(`manifest_schema_version`,`bigint`),requiredColumn(`plan_integrity`,`text`),requiredColumn(`workspace`,`text`),requiredColumn(`agent_config_digest`,`text`),requiredColumn(`agent_owned_paths_json`,`text`),nullableColumn(`bootstrap_source_path`,`text`),nullableColumn(`bootstrap_content_digest`,`text`),requiredColumn(`status`,`text`),requiredColumn(`added_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`agent_id`],unique:[[`workspace`]],foreignKeys:[],indexes:2,checks:1},{name:`template_mcp_server_refs`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`name`,`text`),requiredColumn(`schema_version`,`text`),requiredColumn(`config_digest`,`text`),requiredColumn(`relationship`,`text`),requiredColumn(`origin`,`text`),{name:`independent_owner`,type:`bigint`,nullable:!1,identity:!1,default:`0`},requiredColumn(`status`,`text`),nullableColumn(`error`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`agent_id`,`name`],unique:[],foreignKeys:[],indexes:1,checks:3},{name:`template_package_refs`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`package_kind`,`text`),requiredColumn(`package_source`,`text`),requiredColumn(`package_ref`,`text`),requiredColumn(`package_version`,`text`),requiredColumn(`package_integrity`,`text`),requiredColumn(`schema_version`,`text`),requiredColumn(`template_name`,`text`),requiredColumn(`package_status`,`text`),requiredColumn(`relationship`,`text`),requiredColumn(`origin`,`text`),requiredColumn(`independent_owner`,`bigint`),nullableColumn(`extension_id`,`text`),nullableColumn(`extension_format`,`text`),nullableColumn(`extension_detected_format`,`text`),nullableColumn(`extension_mapped_json`,`text`),nullableColumn(`extension_unavailable_json`,`text`),nullableColumn(`extension_adapter_identity`,`text`),requiredColumn(`installed_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`agent_id`,`package_kind`,`package_source`,`package_ref`,`package_version`],unique:[],foreignKeys:[],indexes:1,checks:3},{name:`template_workspace_files`,columns:[requiredColumn(`agent_id`,`text`),requiredColumn(`target_path`,`text`),requiredColumn(`schema_version`,`text`),requiredColumn(`workspace`,`text`),requiredColumn(`source_path`,`text`),requiredColumn(`content_digest`,`text`),requiredColumn(`status`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`agent_id`,`target_path`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`update_runs`,columns:[requiredColumn(`run_id`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),requiredColumn(`trigger`,`text`),requiredColumn(`phase`,`text`),requiredColumn(`status`,`text`),nullableColumn(`reason`,`text`),requiredColumn(`origin_json`,`text`),requiredColumn(`target_json`,`text`),requiredColumn(`before_json`,`text`),requiredColumn(`after_json`,`text`),requiredColumn(`steps_json`,`text`),requiredColumn(`verification_json`,`text`),requiredColumn(`repair_json`,`text`),nullableColumn(`confirmed_at_ms`,`bigint`),nullableColumn(`finished_at_ms`,`bigint`),nullableColumn(`downtime_ms`,`bigint`)],pk:[`run_id`],unique:[],foreignKeys:[],indexes:3,checks:11},{name:`user_background_images`,columns:[requiredColumn(`profile_id`,`text`),requiredColumn(`asset_id`,`text`),requiredColumn(`image`,`bytea`),requiredColumn(`width`,`bigint`),requiredColumn(`height`,`bigint`)],pk:[`profile_id`],unique:[[`asset_id`]],foreignKeys:[{columns:[`profile_id`],target:`user_profiles`,targetColumns:[`id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:3},{name:`user_preferences`,columns:[requiredColumn(`profile_id`,`text`),requiredColumn(`pref_key`,`text`),requiredColumn(`value_json`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`profile_id`,`pref_key`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`user_profile_emails`,columns:[requiredColumn(`email`,`text`),requiredColumn(`profile_id`,`text`),nullableColumn(`binding_id`,`text`),requiredColumn(`created_at`,`bigint`)],pk:[`email`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`user_profile_identities`,columns:[requiredColumn(`provider`,`text`),requiredColumn(`subject`,`text`),requiredColumn(`profile_id`,`text`),nullableColumn(`canonical_login`,`text`),nullableColumn(`verified_email_json`,`text`),requiredColumn(`created_at`,`bigint`),nullableColumn(`authorization_id`,`text`),nullableColumn(`authorization_basis_json`,`text`)],pk:[`provider`,`subject`],unique:[],foreignKeys:[],indexes:3,checks:0},{name:`user_profiles`,columns:[requiredColumn(`id`,`text`),nullableColumn(`display_name`,`text`),nullableColumn(`primary_github_account_id`,`bigint`),nullableColumn(`avatar`,`bytea`),nullableColumn(`avatar_mime`,`text`),nullableColumn(`avatar_sha256`,`text`),nullableColumn(`merged_into`,`text`),nullableColumn(`role`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`updated_at`,`bigint`)],pk:[`id`],unique:[],foreignKeys:[],indexes:1,checks:0},{name:`web_push_approval_deliveries`,columns:[requiredColumn(`approval_id`,`text`),requiredColumn(`subscription_id`,`text`),requiredColumn(`device_id`,`text`),nullableColumn(`user_profile_id`,`text`),requiredColumn(`prepared_at_ms`,`bigint`)],pk:[`approval_id`,`subscription_id`],unique:[],foreignKeys:[{columns:[`subscription_id`],target:`web_push_subscriptions`,targetColumns:[`subscription_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1},{columns:[`approval_id`],target:`operator_approvals`,targetColumns:[`approval_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:0},{name:`web_push_subscription_openclaw_id_grants`,columns:[requiredColumn(`subscription_id`,`text`),requiredColumn(`principal_json`,`text`)],pk:[`subscription_id`],unique:[],foreignKeys:[{columns:[`subscription_id`],target:`web_push_subscriptions`,targetColumns:[`subscription_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`web_push_subscriptions`,columns:[requiredColumn(`endpoint_hash`,`text`),requiredColumn(`subscription_id`,`text`),requiredColumn(`endpoint`,`text`),requiredColumn(`p256dh`,`text`),requiredColumn(`auth`,`text`),nullableColumn(`device_id`,`text`),nullableColumn(`user_profile_id`,`text`),nullableColumn(`preferences_json`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`endpoint_hash`],unique:[[`subscription_id`]],foreignKeys:[],indexes:3,checks:0},{name:`worker_environment_credentials`,columns:[requiredColumn(`environment_id`,`text`),requiredColumn(`credential_hash`,`text`),requiredColumn(`bundle_hash`,`text`),nullableColumn(`session_id`,`text`),requiredColumn(`rpc_set_version`,`bigint`),requiredColumn(`owner_epoch`,`bigint`),requiredColumn(`expires_at_ms`,`bigint`),nullableColumn(`delivered_at_ms`,`bigint`)],pk:[`environment_id`],unique:[[`credential_hash`]],foreignKeys:[{columns:[`environment_id`],target:`worker_environments`,targetColumns:[`environment_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:4},{name:`worker_environment_session_attachments`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`session_key`,`text`),requiredColumn(`agent_id`,`text`),nullableColumn(`session_lifecycle_revision`,`text`),requiredColumn(`environment_id`,`text`),requiredColumn(`generation`,`bigint`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`last_used_at_ms`,`bigint`),nullableColumn(`closed_at_ms`,`bigint`)],pk:[`session_id`],unique:[[`environment_id`]],foreignKeys:[{columns:[`environment_id`],target:`worker_environments`,targetColumns:[`environment_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:3,checks:1},{name:`worker_environment_ssh_fallback_ports`,columns:[requiredColumn(`environment_id`,`text`),requiredColumn(`position`,`bigint`),requiredColumn(`port`,`bigint`)],pk:[`environment_id`,`position`],unique:[[`environment_id`,`port`]],foreignKeys:[{columns:[`environment_id`],target:`worker_environments`,targetColumns:[`environment_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:2},{name:`worker_environments`,columns:[requiredColumn(`environment_id`,`text`),requiredColumn(`provider_id`,`text`),requiredColumn(`profile_id`,`text`),requiredColumn(`profile_snapshot_json`,`text`),nullableColumn(`last_activated_at_ms`,`bigint`),nullableColumn(`preparation_key`,`text`),nullableColumn(`preparation_purpose`,`text`),nullableColumn(`preparation_demand_at_ms`,`bigint`),nullableColumn(`preparation_expires_at_ms`,`bigint`),nullableColumn(`preparation_consumed_at_ms`,`bigint`),requiredColumn(`provision_operation_id`,`text`),nullableColumn(`lease_id`,`text`),nullableColumn(`node_setup_id`,`text`),nullableColumn(`node_device_id`,`text`),nullableColumn(`ssh_host`,`text`),nullableColumn(`ssh_port`,`bigint`),nullableColumn(`ssh_user`,`text`),nullableColumn(`ssh_host_key`,`text`),nullableColumn(`ssh_key_ref_json`,`text`),nullableColumn(`desktop_json`,`text`),requiredColumn(`state`,`text`),nullableColumn(`bootstrap_bundle_hash`,`text`),nullableColumn(`bootstrap_openclaw_version`,`text`),nullableColumn(`bootstrap_protocol_features_json`,`text`),nullableColumn(`bootstrap_install_kind`,`text`),{name:`owner_epoch`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`teardown_terminal_state`,`text`),{name:`attached_session_ids_json`,type:`text`,nullable:!1,identity:!1,default:`'[]'`},requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),requiredColumn(`state_changed_at_ms`,`bigint`),nullableColumn(`idle_since_at_ms`,`bigint`),nullableColumn(`destroy_requested_at_ms`,`bigint`),nullableColumn(`last_error`,`text`),nullableColumn(`shared_host`,`bigint`),nullableColumn(`resource_receipt_json`,`text`),nullableColumn(`retention_json`,`text`),nullableColumn(`provision_source_json`,`text`)],pk:[`environment_id`],unique:[[`provision_operation_id`]],foreignKeys:[],indexes:4,checks:5},{name:`worker_inference_turns`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`run_epoch`,`bigint`),requiredColumn(`run_id`,`text`),requiredColumn(`turn_id`,`text`),requiredColumn(`environment_id`,`text`),requiredColumn(`request_hash`,`text`),requiredColumn(`state`,`text`),nullableColumn(`terminal_json`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`session_id`,`run_epoch`,`run_id`,`turn_id`],unique:[],foreignKeys:[{columns:[`environment_id`],target:`worker_environments`,targetColumns:[`environment_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:5},{name:`worker_session_placement_moves`,columns:[requiredColumn(`operation_id`,`text`),requiredColumn(`session_id`,`text`),requiredColumn(`source_generation`,`bigint`),requiredColumn(`source_environment_id`,`text`),requiredColumn(`source_owner_epoch`,`bigint`),requiredColumn(`target_kind`,`text`),nullableColumn(`target_id`,`text`),nullableColumn(`target_machine_class`,`text`),nullableColumn(`target_os`,`text`),nullableColumn(`abandon_source`,`bigint`),nullableColumn(`last_error`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`operation_id`],unique:[[`session_id`]],foreignKeys:[{columns:[`session_id`],target:`worker_session_placements`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:2,checks:5},{name:`worker_session_placements`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`agent_id`,`text`),requiredColumn(`session_key`,`text`),nullableColumn(`execution_mode`,`text`),requiredColumn(`state`,`text`),nullableColumn(`environment_id`,`text`),{name:`transition_generation`,type:`bigint`,nullable:!1,identity:!1,default:`0`},nullableColumn(`active_owner_epoch`,`bigint`),nullableColumn(`workspace_base_manifest_ref`,`text`),nullableColumn(`remote_workspace_dir`,`text`),nullableColumn(`worker_bundle_hash`,`text`),nullableColumn(`last_transcript_ack_cursor`,`bigint`),nullableColumn(`last_live_event_ack_cursor`,`bigint`),nullableColumn(`recovery_error`,`text`),nullableColumn(`turn_claim_owner`,`text`),nullableColumn(`turn_claim_id`,`text`),nullableColumn(`turn_claim_run_id`,`text`),nullableColumn(`turn_claim_generation`,`bigint`),nullableColumn(`turn_claim_owner_epoch`,`bigint`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`),requiredColumn(`state_changed_at_ms`,`bigint`),nullableColumn(`terminal_reason`,`text`),nullableColumn(`terminal_at_ms`,`bigint`),nullableColumn(`confirmed_loss_recovery_json`,`text`)],pk:[`session_id`],unique:[],foreignKeys:[],indexes:4,checks:12},{name:`worker_session_tool_operations`,columns:[requiredColumn(`source_session_id`,`text`),requiredColumn(`source_claim_id`,`text`),requiredColumn(`tool_call_id`,`text`),requiredColumn(`tool_name`,`text`),requiredColumn(`request_digest`,`text`),requiredColumn(`operation_seed`,`text`),requiredColumn(`status`,`text`),nullableColumn(`child_session_key`,`text`),nullableColumn(`result_json`,`text`),requiredColumn(`gateway_instance_id`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`source_session_id`,`source_claim_id`,`tool_call_id`],unique:[],foreignKeys:[{columns:[`source_session_id`],target:`worker_session_placements`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`worker_transcript_commit_heads`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`run_epoch`,`bigint`),requiredColumn(`environment_id`,`text`),requiredColumn(`next_seq`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`session_id`,`run_epoch`],unique:[],foreignKeys:[],indexes:1,checks:3},{name:`worker_transcript_commits`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`run_epoch`,`bigint`),requiredColumn(`seq`,`bigint`),requiredColumn(`request_hash`,`text`),requiredColumn(`state`,`text`),nullableColumn(`result_json`,`text`),requiredColumn(`created_at_ms`,`bigint`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`session_id`,`run_epoch`,`seq`],unique:[],foreignKeys:[{columns:[`session_id`,`run_epoch`],target:`worker_transcript_commit_heads`,targetColumns:[`session_id`,`run_epoch`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:6},{name:`worker_turn_tool_authorities`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`environment_id`,`text`),requiredColumn(`owner_epoch`,`bigint`),requiredColumn(`placement_generation`,`bigint`),requiredColumn(`claim_id`,`text`),requiredColumn(`run_id`,`text`),requiredColumn(`tool_names_json`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`session_id`],unique:[],foreignKeys:[{columns:[`session_id`],target:`worker_session_placements`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`worker_workspace_pending_results`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`environment_id`,`text`),requiredColumn(`owner_epoch`,`bigint`),requiredColumn(`placement_generation`,`bigint`),requiredColumn(`claim_id`,`text`),requiredColumn(`run_id`,`text`),requiredColumn(`gateway_instance_id`,`text`),nullableColumn(`recovery_requested_at_ms`,`bigint`),nullableColumn(`workspace_accepted_at_ms`,`bigint`),nullableColumn(`staged_result_ref`,`text`),nullableColumn(`repository_workspace_id`,`text`),requiredColumn(`created_at_ms`,`bigint`),nullableColumn(`repository_disk_authority_json`,`text`)],pk:[`session_id`],unique:[],foreignKeys:[{columns:[`session_id`],target:`worker_session_placements`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:2},{name:`worker_workspace_reconciliations`,columns:[requiredColumn(`session_id`,`text`),requiredColumn(`environment_id`,`text`),requiredColumn(`owner_epoch`,`bigint`),requiredColumn(`placement_generation`,`bigint`),requiredColumn(`base_manifest_ref`,`text`),requiredColumn(`current_manifest_ref`,`text`),requiredColumn(`plan_json`,`text`),requiredColumn(`base_pack`,`bytea`),requiredColumn(`created_at_ms`,`bigint`)],pk:[`session_id`],unique:[],foreignKeys:[{columns:[`session_id`],target:`worker_session_placements`,targetColumns:[`session_id`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:3},{name:`workspace_generated_bootstrap_hashes`,columns:[requiredColumn(`workspace_key`,`text`),requiredColumn(`filename`,`text`),requiredColumn(`sha256`,`text`)],pk:[`workspace_key`,`filename`],unique:[],foreignKeys:[{columns:[`workspace_key`],target:`workspace_setup_state`,targetColumns:[`workspace_key`],onUpdate:`NO ACTION`,onDelete:`CASCADE`,deferrable:!1,deferred:!1}],indexes:1,checks:0},{name:`workspace_path_aliases`,columns:[requiredColumn(`alias_key`,`text`),requiredColumn(`alias_path`,`text`),requiredColumn(`workspace_key`,`text`),requiredColumn(`workspace_path`,`text`),requiredColumn(`updated_at_ms`,`bigint`)],pk:[`alias_key`],unique:[],foreignKeys:[],indexes:2,checks:0},{name:`workspace_setup_state`,columns:[requiredColumn(`workspace_key`,`text`),nullableColumn(`workspace_path`,`text`),nullableColumn(`version`,`bigint`),nullableColumn(`bootstrap_seeded_at`,`text`),nullableColumn(`setup_completed_at`,`text`),nullableColumn(`updated_at`,`bigint`),nullableColumn(`attested_at_ms`,`bigint`),nullableColumn(`attestation_updated_at_ms`,`bigint`),nullableColumn(`bootstrap_deferred`,`bigint`)],pk:[`workspace_key`],unique:[],foreignKeys:[],indexes:2,checks:1},{name:`worktree_provisioned_file_chunks`,columns:[requiredColumn(`worktree_id`,`text`),requiredColumn(`path`,`text`),requiredColumn(`chunk_index`,`bigint`),requiredColumn(`data`,`bytea`)],pk:[`worktree_id`,`path`,`chunk_index`],unique:[],foreignKeys:[],indexes:1,checks:1},{name:`worktree_templates`,columns:[requiredColumn(`cache_key`,`text`),requiredColumn(`id`,`text`),requiredColumn(`repo_root`,`text`),requiredColumn(`common_dir`,`text`),requiredColumn(`worktree_root`,`text`),requiredColumn(`path`,`text`),requiredColumn(`backend`,`text`),requiredColumn(`source_commit`,`text`),requiredColumn(`content_key`,`text`),requiredColumn(`status`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`last_used_at`,`bigint`)],pk:[`cache_key`],unique:[[`id`]],foreignKeys:[],indexes:2,checks:1},{name:`worktrees`,columns:[requiredColumn(`id`,`text`),requiredColumn(`repo_fingerprint`,`text`),requiredColumn(`repo_root`,`text`),requiredColumn(`path`,`text`),requiredColumn(`branch`,`text`),requiredColumn(`base_ref`,`text`),requiredColumn(`owner_kind`,`text`),nullableColumn(`owner_id`,`text`),nullableColumn(`snapshot_ref`,`text`),nullableColumn(`provisioned_paths_json`,`text`),requiredColumn(`created_at`,`bigint`),requiredColumn(`last_active_at`,`bigint`),nullableColumn(`removed_at`,`bigint`),nullableColumn(`run_end_cleanup_json`,`text`),nullableColumn(`gc_protection_json`,`text`)],pk:[`id`],unique:[],foreignKeys:[],indexes:3,checks:1}]);return Object.defineProperty(this,"expectedCatalog",{value:e,enumerable:!0,configurable:!0,writable:!0}),e}},Wa=`Use the matching OpenClaw version or restore the matching PostgreSQL schema and anchor.`;function inspectStateSqlite(e){let t=E(e)??$t(e);return{hasEngineAnchor:t.tables.has(`openclaw_engine_anchor`),hasExistingData:[...t.tables,...t.views,...t.triggers.keys()].some(e=>e!==`openclaw_engine_anchor`&&!e.startsWith(`sqlite_`))}}function admitStatePostgres(e,t){if(!t&&getStateRuntimeSchemaAdmission(e)?.startupReady)return;let n=withPostgresSchemaAdmissionRetry(e,()=>{let t=D(e);if(!t)throw new PostgresSchemaAdmissionUnavailableError(`Missing PostgreSQL state admission. ${Wa}`);return t}),r=new Set(n.catalog.filter(e=>e.kind===`table`).map(e=>e.table)),i=new Set($.fragments.flatMap(e=>e.tables.some(e=>r.has(e))?[]:e.tables));if(n.version===42&&At(n.catalog.filter(e=>!e.kind.endsWith(`Definition`)&&e.table!==`openclaw_schema_meta`),$.expectedCatalog.filter(e=>!i.has(e.table)),{allowAdditive:!0}),t){let t=Date.now();e.prepare(`INSERT INTO schema_meta
        (meta_key, role, schema_version, agent_id, app_version, created_at, updated_at)
        VALUES ('primary', 'global', ?, NULL, ?, ?, ?)`).run(42,Dt,t,t),writeStateSchemaContentVersion(e)}let a=e.prepare(`SELECT schema_version, role, agent_id FROM schema_meta WHERE meta_key = 'primary'`).get(),o=e.prepare(`SELECT value_json FROM config_machine_state WHERE state_key = 'state.schema.contentVersion'`).get(),s;try{let e=o?.value_json;if(e!=null&&typeof e!=`string`)throw Error(`Invalid PostgreSQL state content marker`);s=parseStateSchemaContentVersion(e)}catch{throw Error(`PostgreSQL state metadata mismatch. ${Wa}`)}if(a?.schema_version!==n.version||a.role!==`global`||a.agent_id!==null||s>n.version)throw Error(`PostgreSQL state metadata mismatch. ${Wa}`);publishStateSchemaVersionAdmission(e,{userVersion:n.version,contentVersion:n.version,minReader:n.minReader}),publishStateRuntimeSchemaAdmission(e,!0)}function statePostgresVersionSql(e){return`UPDATE schema_meta
        SET schema_version = ${e},
          app_version = '${Dt.replaceAll(`'`,`''`)}',
          updated_at = CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint)
        WHERE meta_key = 'primary';
        INSERT INTO config_machine_state (state_key, value_json, updated_at_ms)
        VALUES ('state.schema.contentVersion', '${e}',
          CAST(EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000 AS bigint))
        ON CONFLICT (state_key) DO UPDATE
          SET value_json = EXCLUDED.value_json, updated_at_ms = EXCLUDED.updated_at_ms;`}function createStatePostgresMigrations(){let e={postgres:Ga.postgres,postgresFragments:Ga.postgresFragments},t={...e,postgres:withLegacyWorkerLossRecovery(e.postgres)},n={...t,postgres:withLegacyApprovalProfile(t.postgres)},r=withLegacyWorkerProvisionSource(n.postgres),i=withLegacyWorkspaceBootstrapDeferred(r),a={...e,postgres:r,postgresWithoutOptionalColumn:{table:`workspace_setup_state`,column:`bootstrap_deferred`,sql:i}},o={...e,postgres:withLegacyWorkerRetention(i)},s={postgres:withLegacyRepositoryDiskAuthority(o.postgres),postgresFragments:o.postgresFragments.map(e=>({...e,sql:withLegacyRepositoryDiskAuthority(e.sql)}))},c={postgres:withLegacyWorkerResourceReceipts(s.postgres),postgresFragments:s.postgresFragments},l={postgres:withLegacyTemplateStateSchema(c.postgres),postgresFragments:c.postgresFragments.map(e=>({...e,tables:e.tables.map(legacyTemplateStateIdentifier),sql:withLegacyTemplateStateSchema(e.sql)}))},u={postgres:withLegacyLocalWorkspaceCas(l.postgres),postgresFragments:l.postgresFragments.map(e=>({...e,tables:e.tables.filter(e=>!ja.some(t=>t===e)),sql:withLegacyLocalWorkspaceCas(e.sql)}))},d={postgres:withLegacyPostgresIndexOrdering(u.postgres,`schema-nullability`),postgresFragments:u.postgresFragments.map(e=>({...e,sql:withLegacyPostgresIndexOrdering(e.sql,`schema-nullability`)}))},f={postgres:withLegacyPostgresIndexOrdering(d.postgres),postgresFragments:d.postgresFragments.map(e=>({...e,sql:withLegacyPostgresIndexOrdering(e.sql)}))},p={postgres:withLegacyLocalWorkspaceManifests(f.postgres),postgresFragments:f.postgresFragments.map(e=>({...e,tables:e.tables.filter(e=>e!==`local_workspace_manifest_nodes`),sql:withLegacyLocalWorkspaceManifests(e.sql)}))},m={...p,postgres:`${p.postgres}\n${$.clientCredentialSource.sql}`},h={postgres:withLegacyPublicationDraft(m.postgres),postgresFragments:m.postgresFragments.map(e=>({...e,sql:withLegacyPublicationDraft(e.sql)}))},g={...h,postgres:h.postgres.replace(/CREATE INDEX "idx_state_leases_owner"[^;]*;/u,$.preWriteIndexesV27Sql.state_leases)+$.preWriteIndexesV27Sql.skill_usage+$.preWriteIndexesV27Sql.acp_replay_events,postgresFragments:h.postgresFragments};return[{version:25,sql:$.operatorRecoveryV25Sql,fromSchema:g,schema:g},{version:26,fromSchema:g,schema:g,sql:statePostgresVersionSql(26)},{version:27,fromSchema:g,schema:h,sql:`${$.writeIndexesV27Sql}
        ${statePostgresVersionSql(27)}`},{version:28,fromSchema:h,schema:m,sql:`ALTER TABLE IF EXISTS github_publication_requests ADD COLUMN draft bigint;
        ALTER TABLE IF EXISTS github_personal_publication_requests ADD COLUMN draft bigint;
        ALTER TABLE IF EXISTS github_repository_publication_requests ADD COLUMN draft bigint;
        ${statePostgresVersionSql(28)}`},{version:29,fromSchema:m,schema:p,sql:$.clientCredentialV29Sql},{version:30,fromSchema:p,schema:p,sql:statePostgresVersionSql(30)},{version:31,fromSchema:p,schema:f,sql:`DO $workspace$
        DECLARE baseline_constraint text;
        BEGIN
          IF to_regclass('local_workspace_projections') IS NOT NULL THEN
            SELECT conname INTO STRICT baseline_constraint FROM pg_constraint
              WHERE conrelid = 'local_workspace_projections'::regclass AND contype = 'c'
                AND pg_get_constraintdef(oid) LIKE '%baseline_json%baseline_ref%';
            EXECUTE format('ALTER TABLE local_workspace_projections DROP CONSTRAINT %I', baseline_constraint);
            ALTER TABLE local_workspace_projections
              ADD COLUMN checkpoint_json text COLLATE "C",
              ADD CHECK (baseline_json IS NULL OR baseline_ref IS NOT NULL);
            CREATE TABLE local_workspace_manifest_nodes (
              worktree_id text COLLATE "C" NOT NULL,
              path text COLLATE "C" NOT NULL,
              node_json text COLLATE "C" NOT NULL,
              PRIMARY KEY (worktree_id, path),
              FOREIGN KEY (worktree_id) REFERENCES local_workspace_projections(worktree_id)
                ON DELETE CASCADE
            );
          END IF;
        END $workspace$;
        ${statePostgresVersionSql(31)}`},{version:32,fromSchema:f,schema:d,sql:`${postgresIndexOrderingMigration([d.postgres,...d.postgresFragments.map(e=>e.sql)].join(`
`))}
        ${statePostgresVersionSql(32)}`},{version:33,fromSchema:d,schema:u,sql:`${postgresIndexOrderingMigration([u.postgres,...u.postgresFragments.map(e=>e.sql)].join(`
`),`schema-nullability`)}
        ${statePostgresVersionSql(33)}`},{version:34,fromSchema:u,schema:u,sql:statePostgresVersionSql(34)},{version:35,fromSchema:u,schema:l,sql:`${$.workspaceCasV35Sql}\n${statePostgresVersionSql(35)}`},{version:36,fromSchema:l,schema:c,sql:`${Ha}\n${statePostgresVersionSql(36)}`},{version:37,fromSchema:c,schema:s,sql:`ALTER TABLE worker_environments ADD COLUMN resource_receipt_json text COLLATE "C";
        ${statePostgresVersionSql(37)}`},{version:38,fromSchema:s,schema:o,sql:`ALTER TABLE IF EXISTS session_repository_workspaces ADD COLUMN disk_authority_json text COLLATE "C";
        ALTER TABLE worker_workspace_pending_results ADD COLUMN repository_disk_authority_json text COLLATE "C";
        ${statePostgresVersionSql(38)}`},{version:39,fromSchema:o,schema:a,sql:`ALTER TABLE worker_environments ADD COLUMN retention_json text COLLATE "C";
        ${statePostgresVersionSql(39)}`},{version:40,fromSchema:a,schema:n,sql:`ALTER TABLE workspace_setup_state ADD COLUMN IF NOT EXISTS bootstrap_deferred bigint;
        ALTER TABLE worker_environments ADD COLUMN provision_source_json text COLLATE "C";
        UPDATE worker_environments
        SET provision_source_json = '{"kind":"unavailable"}'
        WHERE (state IN ('requested', 'provisioning') AND lease_id IS NULL
          OR state = 'bootstrapping' AND owner_epoch = 0)
          AND provision_source_json IS NULL;
        ${statePostgresVersionSql(40)}`},{version:41,fromSchema:n,schema:t,sql:`ALTER TABLE operator_approvals ADD COLUMN requested_by_profile_id text COLLATE "C";
        ${statePostgresVersionSql(41)}`},{version:42,fromSchema:t,schema:e,sql:`ALTER TABLE worker_session_placements ADD COLUMN confirmed_loss_recovery_json text COLLATE "C";
        ${statePostgresVersionSql(42)}`}]}const Ga={id:`state`,version:42,sqlite:``,get postgres(){let e=$.eagerSql;return Object.defineProperty(this,"postgres",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get postgresFragments(){let e=$.fragments.map(e=>{let{activation:t}=e;if(t!==`first-use`&&t!==`version-additive`)throw Error(`Unknown PostgreSQL state fragment activation: ${t}`);return{id:e.id,tables:e.tables,sql:e.sql,dependencies:e.dependencies,activation:t}});return Object.defineProperty(this,"postgresFragments",{value:e,enumerable:!0,configurable:!0,writable:!0}),e},get postgresMigrations(){let e=createStatePostgresMigrations();return Object.defineProperty(this,"postgresMigrations",{value:e,enumerable:!0,configurable:!0,writable:!0}),e}};function openExistingStatePostgresConnection(e,t){if(pt())return openExistingStatePostgresConnectionFromAnchor(Qt(e,{existingOnly:!0,expectedIdentity:t}),e)}function openExistingStatePostgresConnectionFromAnchor(e,t){let n;try{let r=pt();if(!r)throw Error(`PostgreSQL state inspection requires the configured state connection.`);admitStateSchemaFacts(e,t);let i=openEngineStore({anchor:e,schema:Ga,input:r,inspectSqlite:()=>inspectStateSqlite(e),prepareAnchor:()=>{},openSqlite:()=>{},existingOnly:!0,reusePostgresConnection:!0,existingVersion:!0,admitPostgres:admitStatePostgres,closeOnFailure:(e,t)=>{throw n=e,t}});if(!d(i))throw Error(`Expected PostgreSQL state connection`);return n=i,{database:{db:n,path:t},close(){return T(va.closeUnpublishedOpenClawStateDatabaseHandle({db:i,path:t}),`PostgreSQL state connection cleanup failed.`),!i.isOpen&&!e.isOpen}}}catch(r){let i=va.closeUnpublishedOpenClawStateDatabaseHandle({db:n??e,path:t});throw i.length?se([r,...i],`PostgreSQL state connection acquisition and cleanup failed.`,r):r}}export{retireOpenClawStateDatabaseByPath as A,registerOpenClawStatePathAsyncResource as C,fa as D,requireOpenClawStateDatabaseIdentity as E,Ki as F,createSqliteWorkerTransferOwner as I,createSqliteWorkerTransferReceiver as L,sqliteWorkerRequestBytes as M,getExistingOpenClawStateSchemaPath as N,oa as O,isExistingOpenClawStateSchema as P,ki as R,registerOpenClawStateDatabaseLifecycleListener as S,releaseOpenClawStateDatabaseCustody as T,prepareOpenClawStateDatabaseRemoval as _,clearOpenClawStateDatabaseOpenFailure as a,recordOpenClawStateDatabaseOpenFailure as b,closeOpenClawStateDatabaseByPath as c,closeOpenClawStateDatabaseWorkersByPathAsync as d,getOpenClawStateDatabaseTerminalFailureAsync as f,prepareOpenClawStateCachedRead as g,va as h,_a as i,captureSqliteWorkerStateContext as j,ma as k,closeOpenClawStateDatabaseByPathAsync as l,joinOpenClawStateDatabaseBorrowers as m,pa as n,closeOpenClawStateDatabase as o,openExistingStatePostgresConnection,isOpenClawStateDatabaseOpen as p,ga as r,closeOpenClawStateDatabaseAsync as s,assertPublishedOpenClawStateDatabaseLifecycle as t,closeOpenClawStateDatabaseForTest as u,publishOpenClawStateDatabaseWorkerAdmission as v,registerOpenClawStatePathCacheInvalidation as w,ha as x,ca as y,createStateWorkerMemoryPressureSubscription as z};