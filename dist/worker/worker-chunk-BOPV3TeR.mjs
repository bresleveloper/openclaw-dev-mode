import{n as e}from"./worker-chunk-Du4wjDfF.mjs";import{T as t,c as n,f as r,h as i,v as a,w as o,y as s}from"./worker-chunk-CMalSEcn.mjs";import{AsyncLocalStorage as c}from"node:async_hooks";import{compileFunction as l}from"node:vm";function parseRemoteWorkspaceManifestEnvelope(e){return f.parse(JSON.parse(e))}function activeWorkspaceHashContext(){return p.getStore()}async function withWorkspaceHashMemo(e,t,n){let r=p.getStore(),i=n??r?.metrics;return r?.memo===e&&r.metrics===i?await t():await p.run({memo:e,metrics:i,owner:r?.owner??`gateway`},t)}async function withWorkerWorkspaceHashMemo(e,t,n){return await p.run({memo:e,owner:`worker`,metrics:n},t)}async function withoutWorkspaceHashContext(e){return await p.exit(e)}function pruneWorkspaceHashMemo(e){let t=0;e.forEach((e,n)=>{t+=n.length+e.length});for(let[n,r]of e){if(t<=8388608)break;e.delete(n),t-=n.length+r.length}}var u,d,f,p,m,h,g,_;function init_workspace_hash_memo(){return(init_workspace_hash_memo=e((()=>{r(),u=8388608,d=25e3,f=s({version:i(1),manifestRef:o().regex(/^sha256:[a-f0-9]{64}$/u),memo:n(t([o().regex(/^worker:\d+:\d+:\d+:\d+:\d+$/u),o().regex(/^[a-f0-9]{64}$/u)])).max(d),metrics:s({contentHashCount:a().finite().nonnegative(),memoHitCount:a().finite().nonnegative(),memoTruncatedCount:a().finite().nonnegative()}).strict()}).strict(),p=new c,m=String.raw`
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
}`,{workspaceCtimeIsReusable:h,workspaceStatIdentity:g,selectWorkerWorkspaceHashMemoEntries:_}=l(`${m}\nreturn { workspaceCtimeIsReusable, workspaceStatIdentity, selectWorkerWorkspaceHashMemoEntries };`)()})))()}export{pruneWorkspaceHashMemo as a,withoutWorkspaceHashContext as c,parseRemoteWorkspaceManifestEnvelope as i,h as l,activeWorkspaceHashContext as n,withWorkerWorkspaceHashMemo as o,init_workspace_hash_memo as r,withWorkspaceHashMemo as s,u as t,g as u};