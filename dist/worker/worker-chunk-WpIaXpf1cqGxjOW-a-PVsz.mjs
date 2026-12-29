import{n as e}from"./worker-chunk-Dg_qD-QxNq6UGLr0T1ChTz.mjs";import{KI as t,aL as n,gL as r,lL as i,uL as a,vL as o,wI as s}from"./worker-chunk-IzF82AFkPp5cprhpDjfNoa.mjs";import{AsyncLocalStorage as c}from"node:async_hooks";import{compileFunction as l}from"node:vm";function parseRemoteWorkspaceManifestEnvelope(e){return f.parse(JSON.parse(e))}function activeWorkspaceHashContext(){return p.getStore()}async function withWorkspaceHashMemo(e,t,n){let r=p.getStore(),i=n??r?.metrics;return r?.memo===e&&r.metrics===i?await t():await p.run({memo:e,metrics:i,owner:r?.owner??`gateway`},t)}async function withWorkerWorkspaceHashMemo(e,t,n){return await p.run({memo:e,owner:`worker`,metrics:n},t)}async function withWorkspaceHashContext(e){let t=p.getStore();return await withWorkspaceHashMemo(t?.memo??/* @__PURE__ */ new Map,e,t?.metrics)}async function withoutWorkspaceHashContext(e){return await p.exit(e)}function pruneWorkspaceHashMemo(e){let t=0;e.forEach((e,n)=>{t+=n.length+e.length});for(let[n,r]of e){if(t<=8388608)break;e.delete(n),t-=n.length+r.length}}var u,d,f,p,m,h,g,_,v=e((()=>{s(),u=8388608,d=25e3,f=a({version:n(1),manifestRef:r().regex(/^sha256:[a-f0-9]{64}$/u),memo:t(o([r().regex(/^worker:\d+:\d+:\d+:\d+:\d+$/u),r().regex(/^[a-f0-9]{64}$/u)])).max(d),metrics:a({contentHashCount:i().finite().nonnegative(),memoHitCount:i().finite().nonnegative(),memoTruncatedCount:i().finite().nonnegative()}).strict()}).strict(),p=new c,m=String.raw`
const WORKSPACE_CTIME_SAFETY_MARGIN_MS = 2000;
function workspaceCtimeIsReusable(ctimeNs, startedAtMs) {
  // Recent files cost another hash; a backwards clock keeps them outside the reuse window.
  return ctimeNs >= 0n && ctimeNs < BigInt(startedAtMs - WORKSPACE_CTIME_SAFETY_MARGIN_MS) * 1000000n;
}
function workspaceStatIdentity(owner, stats) {
  return [owner, stats.dev, stats.ino, stats.size, stats.mtimeNs, stats.ctimeNs].join(":");
}
function selectWorkerWorkspaceHashMemoEntries(memo, maxEntries, maxBytes) {
  const compareIdentity = ([left], [right]) =>
    left < right ? -1 : left > right ? 1 : 0;
  const candidates = [...memo]
    .filter(([identity]) => identity.startsWith("worker:"))
    .map((entry) => ({ entry, size: Number(entry[0].split(":")[3]) }))
    .toSorted((left, right) => right.size - left.size || compareIdentity(left.entry, right.entry));
  const selected = [];
  let bytes = 2;
  for (const { entry } of candidates) {
    if (selected.length === maxEntries) {
      break;
    }
    const entryBytes = Buffer.byteLength(JSON.stringify(entry)) + (selected.length > 0 ? 1 : 0);
    if (bytes + entryBytes <= maxBytes) {
      selected.push(entry);
      bytes += entryBytes;
    }
  }
  return selected.toSorted(compareIdentity);
}`,{workspaceCtimeIsReusable:h,workspaceStatIdentity:g,selectWorkerWorkspaceHashMemoEntries:_}=l(`${m}\nreturn { workspaceCtimeIsReusable, workspaceStatIdentity, selectWorkerWorkspaceHashMemoEntries };`)()}));export{pruneWorkspaceHashMemo as a,withWorkspaceHashMemo as c,g as d,parseRemoteWorkspaceManifestEnvelope as i,withoutWorkspaceHashContext as l,activeWorkspaceHashContext as n,withWorkerWorkspaceHashMemo as o,v as r,withWorkspaceHashContext as s,u as t,h as u};