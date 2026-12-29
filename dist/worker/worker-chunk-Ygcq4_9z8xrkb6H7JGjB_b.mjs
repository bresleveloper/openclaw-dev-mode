import{n as e}from"./worker-chunk-Dg_qD-QxNq6UGLr0T1ChTz.mjs";import{Hm as t,bm as n}from"./worker-chunk-YmDQBUhbpV6TJYyn5t1-B3.mjs";import{Hgt as r,TUt as i}from"./worker-chunk-PjhBOMQfkvSgxNF7qO5VtU.mjs";import{AWt as a,Abn as o,Bk as s,C3 as c,Cyn as l,Eyn as u,Hk as d,Mbn as f,Myn as p,QS as m,T3 as h,Uk as g,eC as _,w3 as v}from"./worker-chunk-GV3TKSpvveh4FI9dIONVKl.mjs";import{lu as y}from"./worker-chunk-7CVRljB5lI-x_9PNZzobX9.mjs";import{i as b}from"./worker-chunk-TZ6OigqAmeS5vAkv2_qnl3.mjs";import{n as x,t as S}from"./worker-chunk-iSCYIU2Ln--_CnPmaFCnBj.mjs";import{r as C}from"./worker-chunk-jTPKzDzqbBncyQ6nb8yvW8.mjs";import{t as w}from"./worker-chunk-wA1n8Mk3Ive5a7ZSA5yf3r.mjs";import{r as T}from"./worker-chunk-pvkWhBAXVvgqK7wIogVnxa.mjs";import{i as E,r as D}from"./worker-chunk-2JQRSQFxFH8CVuMq7dGhUQ.mjs";import{createHash as O}from"node:crypto";import"node:net";import"node:http";var k=e((()=>{b(),t()})),A,j,M=e((()=>{d(),s(),A=`:root{color-scheme:light;--bg:#f8f8f8;--text:#353535;--text-strong:#202020;--muted:#5e5e5e;--mascot-ground:radial-gradient(closest-side,rgb(32 32 32/.16),rgb(32 32 32/.06) 60%,transparent);font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:14px;line-height:1.55;letter-spacing:-.01em;color:var(--text);background:var(--bg);-webkit-font-smoothing:antialiased}
*{box-sizing:border-box}body{margin:0;background:var(--bg)}
.shell{display:flex;min-height:100svh}.content{position:relative;display:flex;flex-direction:column;flex:1;min-width:0}
.topbar{display:flex;align-items:flex-start;justify-content:center;padding:14.5px 12px 0}.wordmark{display:block;width:105px;height:32px;color:var(--text-strong)}
main{position:relative;flex:1;min-height:calc(100svh - 64px)}
.body{position:absolute;top:38%;left:50%;width:min(460px,calc(100% - 48px));transform:translateX(-50%);text-align:center}
h1{position:relative;margin:0;color:var(--text-strong);font-size:22px;font-weight:600;line-height:28px;letter-spacing:-.01em;text-wrap:balance}
p{margin:6px 0 0;color:var(--muted);font-size:14px;line-height:21px;text-wrap:pretty}
@media(max-width:768px),(max-width:932px) and (max-height:500px) and (orientation:landscape){.content{padding:0 4px}.body{top:36%;left:24px;right:24px;width:auto;transform:none}h1{font-size:20px;line-height:26px}}
${g({busy:`[data-portal-waiting] .mascot`,error:`body:not([data-portal-waiting]) .mascot`,phone:`@media(max-width:768px),(max-width:932px) and (max-height:500px) and (orientation:landscape)`})}`,j=`(() => {
  const status = document.getElementById("portal-status");
  let timer, controller, attempts = 0, stopped = false;
  async function check() {
    if (controller || stopped) return;
    clearTimeout(timer);
    controller = new AbortController();
    try {
      const response = await fetch(location.href, {
        cache: "no-store", credentials: "same-origin", redirect: "manual",
        headers: { Accept: "text/html" }, signal: controller.signal,
      });
      await response.body?.cancel();
      if (stopped) return;
      // An app can answer with its own error or redirect; only our waiting page retries.
      if (response.headers.get("X-OpenClaw-Portal-Status") !== "waiting") {
        stopped = true;
        location.reload();
        return;
      }
    } catch {
      // A failed request does not establish whether the app or its worker is still starting.
    } finally {
      controller = undefined;
      if (!stopped) {
        if (++attempts === 6) status.textContent = "The app is still unavailable. Check that it’s running on port " + document.body.dataset.portalWaiting + ".";
        timer = setTimeout(check, Math.min(15000, 1000 * 2 ** Math.min(attempts - 1, 4)));
      }
    }
  }
  addEventListener("pageshow", () => { if (stopped) { stopped = false; void check(); } });
  addEventListener("online", check);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) void check(); });
  addEventListener("pagehide", () => { stopped = true; clearTimeout(timer); controller?.abort(); });
  timer = setTimeout(check, 1000);
})();`,[`default-src 'none'`,`base-uri 'none'`,`form-action 'none'`,`style-src 'sha256-${O(`sha256`).update(A).digest(`base64`)}'`,`script-src 'sha256-${O(`sha256`).update(j).digest(`base64`)}'`,`connect-src 'self'`].join(`; `)}));function createPortalOperations(e,t,n){let list=()=>{t?.assertCurrent();let n=t?e.listWorkerPortals(t.environmentId,t.ownerEpoch,t.resourceOwnerKey):e.list();return t?.assertCurrent(),{portals:n}};return{list,async close(r){let i=r.trim();if(t&&!list().portals.some(e=>e.id===i))throw Error(t.ownershipError);return await e.close(i,t?.assertCurrent.bind(t)),n?.(),t?.assertCurrent(),{closed:!0}},async open(r){t?.assertCurrent();let i=await t?.prepareTarget(r.port);try{t?.assertCurrent(),i?.assertCurrent?.(),i?.ownerSignal?.throwIfAborted()}catch(e){throw await i?.close(),e}let a=await e.open({targetPort:r.port,...t&&i?{target:{kind:`worker`,environmentId:t.environmentId,ownerEpoch:t.ownerEpoch,remotePort:r.port,connect:i.connect},assertCurrent:t.assertCurrent.bind(t),onClose:i.close,resourceOwnerKey:t.resourceOwnerKey,ownerSignal:i.ownerSignal,origin:i.origin}:{},...r.title===void 0?{}:{title:r.title},...r.description===void 0?{}:{description:r.description},...r.path===void 0?{}:{path:r.path}});return n?.(),t?.assertCurrent(),a}}}function redactPortalSummary(e){let{tokenQuery:t,url:n,...r}=e;return r}var N=e((()=>{w(),n(),T(),r(),i(),k(),C(),M()}));function assertGatewayPortalOpenPolicy(e){try{m(`portal`,`open`,e.getRuntimeConfig())}catch(e){throw e instanceof o?new o(u(`gateway-tool-policy-denies`,`open a portal`)):e}}function sessionPortalOwner(e,t,n=!1){let r=e.sessionAccessAuthority,i=e.context.workerEnvironmentService,a=e.context.portalService;if(!r||!i||!a)throw Error(`Session preview authority or transport is unavailable`);if(r.sandboxRequired)throw Error(`This conversation requires sandbox isolation; attached machine previews are unavailable`);n&&assertGatewayPortalOpenPolicy(e.context);let o=S(i,{...r.target,sessionLifecycleRevision:r.target.lifecycleRevision},t),assertInvocationCurrent=()=>{r.assertCurrent(),o.assertCurrent()};assertInvocationCurrent();let{binding:s}=o,c=JSON.stringify([s.agentId,s.sessionKey,s.sessionId,s.sessionLifecycleRevision??null,s.generation]);return createPortalOperations(a,{...s,resourceOwnerKey:c,assertCurrent:assertInvocationCurrent,ownershipError:`Portal does not belong to this conversation's attached environment`,async prepareTarget(e){await o.touch(),assertInvocationCurrent();let t=r.retainSession();try{t.assertCurrent();let n=await i.openNodePortal({environmentId:s.environmentId,ownerEpoch:s.ownerEpoch,remotePort:e});return{assertCurrent:()=>t.assertCurrent(),ownerSignal:AbortSignal.any([t.signal,o.signal]),connect:()=>n.connect(()=>{t.assertCurrent(),o.assertCurrent()},o.touch),close:async()=>{try{await n.close()}finally{t.release()}}}}catch(e){throw t.release(),e}}},()=>broadcastPortalChange(e.context,a))}function sessionPortalError(e){return a(e instanceof o?p.FORBIDDEN:p.INVALID_REQUEST,e instanceof Error?e.message:`Session preview request failed`)}function broadcastPortalChange(e,t){e.broadcast(`portal.changed`,{portals:t.list().map(redactPortalSummary)},{dropIfSlow:!0})}var P,F=e((()=>{y(),_(),f(),l(),N(),x(),E(),P={"portal.session.list":D(`portal.session.list`,v,e=>{let t=sessionPortalOwner(e,e.params.environmentId);e.respond(!0,t.list())},sessionPortalError),"portal.session.open":D(`portal.session.open`,h,async e=>{let t=sessionPortalOwner(e,e.params.environmentId,!0);e.respond(!0,await t.open(e.params))},sessionPortalError),"portal.session.close":D(`portal.session.close`,c,async e=>{let t=sessionPortalOwner(e,e.params.environmentId);e.respond(!0,await t.close(e.params.id))},sessionPortalError)}}));export{createPortalOperations as a,P as i,broadcastPortalChange as n,N as o,F as r,redactPortalSummary as s,assertGatewayPortalOpenPolicy as t};