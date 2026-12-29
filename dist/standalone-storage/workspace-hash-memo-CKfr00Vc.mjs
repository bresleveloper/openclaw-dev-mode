import{a as e,d as t,g as n,h as r,l as i,u as a}from"./schemas-CDQTdADB.mjs";import{AsyncLocalStorage as o}from"node:async_hooks";import{compileFunction as s}from"node:vm";const c=8388608,l=t({version:i(1),manifestRef:r().regex(/^sha256:[a-f0-9]{64}$/u),memo:e(n([r().regex(/^worker:\d+:\d+:\d+:\d+:\d+$/u),r().regex(/^[a-f0-9]{64}$/u)])).max(25e3),metrics:t({contentHashCount:a().finite().nonnegative(),memoHitCount:a().finite().nonnegative(),memoTruncatedCount:a().finite().nonnegative()}).strict()}).strict();function parseRemoteWorkspaceManifestEnvelope(e){return l.parse(JSON.parse(e))}const u=new o;function activeWorkspaceHashContext(){return u.getStore()}async function withWorkspaceHashMemo(e,t,n){let r=u.getStore(),i=n??r?.metrics;return r?.memo===e&&r.metrics===i?await t():await u.run({memo:e,metrics:i,owner:r?.owner??`gateway`},t)}async function withWorkerWorkspaceHashMemo(e,t,n){return await u.run({memo:e,owner:`worker`,metrics:n},t)}async function withoutWorkspaceHashContext(e){return await u.exit(e)}function pruneWorkspaceHashMemo(e){let t=0;e.forEach((e,n)=>{t+=n.length+e.length});for(let[n,r]of e){if(t<=8388608)break;e.delete(n),t-=n.length+r.length}}const d=String.raw`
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
}`,{workspaceCtimeIsReusable:f,workspaceStatIdentity:p,selectWorkerWorkspaceHashMemoEntries:m}=s(`${d}\nreturn { workspaceCtimeIsReusable, workspaceStatIdentity, selectWorkerWorkspaceHashMemoEntries };`)();export{withWorkerWorkspaceHashMemo as a,f as c,pruneWorkspaceHashMemo as i,p as l,activeWorkspaceHashContext as n,withWorkspaceHashMemo as o,parseRemoteWorkspaceManifestEnvelope as r,withoutWorkspaceHashContext as s,c as t};