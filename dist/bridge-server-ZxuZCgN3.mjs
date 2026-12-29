import{l as normalizeOptionalString}from"./string-coerce-CpTFcSwY.mjs";import{s as isLoopbackHost}from"./net-DOh0usFp.mjs";import{t as escapeHtml}from"./html-escape-wAM7yA-h.mjs";import{i as renderOpenClawMascot,n as openClawWordmarkTextSvg,r as openClawMascotStyles}from"./openclaw-wordmark-D1C_J7po.mjs";import{a as createDeferred}from"./extension-shared-BZdsqDi5.mjs";import"./ssrf-runtime-RgpyNiqa.mjs";import"./status-page-DWmsR6ji.mjs";import"./string-coerce-runtime-DYTadEvd.mjs";import{r as setBridgeAuthForPort,t as deleteBridgeAuthForPort}from"./bridge-auth-registry-D2Y3Z16W.mjs";import{i as listenBrowserHttpServer,n as installBrowserAuthMiddleware,r as installBrowserCommonMiddleware,t as hasVerifiedBrowserAuth}from"./server-middleware-DmegQowM.mjs";import{n as stopBrowserBridgeRuntime}from"./runtime-lifecycle-DDwDB4Kz.mjs";import{isIPv6}from"node:net";import{promisify}from"node:util";import express from"express";
//!extensions/browser/src/browser/bridge-server.ts
const bridgeStates=/* @__PURE__ */ new WeakMap;const bridgeStopPromises=/* @__PURE__ */ new WeakMap;async function closeBridgeHttpServer(e){if(!e.listening)return;await promisify(e.close.bind(e))()}function buildNoVncBootstrapHtml(e){const t=new URLSearchParams({autoconnect:`1`,resize:`remote`});const n=normalizeOptionalString(e.password);if(n)t.set(`password`,n);const r=`http://127.0.0.1:${e.noVncPort}/vnc.html#${t.toString()}`;const i=JSON.stringify(r);return`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="referrer" content="no-referrer" />
  <meta name="color-scheme" content="light" />
  <title>OpenClaw noVNC Observer</title>
  <style>
    /* Gateway status-page tokens and geometry, with the observer's existing light theme. */
    :root{color-scheme:light;--bg:#f8f8f8;--text:#353535;--text-strong:#202020;--muted:#5e5e5e;--accent:#bd4531;--mascot-ground:radial-gradient(closest-side,rgb(32 32 32/.16),rgb(32 32 32/.06) 60%,transparent);font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:14px;line-height:1.55;letter-spacing:-.01em;color:var(--text);background:var(--bg);-webkit-font-smoothing:antialiased}
    *{box-sizing:border-box}body{margin:0;background:var(--bg)}
    .shell{display:flex;min-height:100svh}
    .content{position:relative;display:flex;flex-direction:column;flex:1;min-width:0}
    .topbar{display:flex;align-items:flex-start;justify-content:center;padding:14.5px 12px 0}
    .wordmark{display:block;width:105px;height:32px;color:var(--text-strong)}
    main{position:relative;flex:1;min-height:calc(100svh - 64px)}
    .body{position:absolute;top:38%;left:50%;width:min(460px,calc(100% - 48px));transform:translateX(-50%);text-align:center}
    h1{position:relative;margin:0;color:var(--text-strong);font-size:22px;font-weight:600;line-height:28px;letter-spacing:-.01em;text-wrap:balance}
    p{margin:6px 0 0;color:var(--muted);font-size:14px;line-height:21px;text-wrap:pretty}
    a{color:var(--accent)}
    @media(max-width:768px),(max-width:932px) and (max-height:500px) and (orientation:landscape){.content{padding:0 4px}.body{top:36%;left:24px;right:24px;width:auto;transform:none}h1{font-size:20px;line-height:26px}}
    ${openClawMascotStyles({busy:`.mascot`,error:`.mascot[data-pose=error]`,phone:`@media(max-width:768px),(max-width:932px) and (max-height:500px) and (orientation:landscape)`})}
  </style>
</head>
<body>
  <div class="shell"><div class="content">
    <header class="topbar">${openClawWordmarkTextSvg}</header>
    <main><div class="body">
      <h1>${renderOpenClawMascot(`openclaw-mascot-shell`)}Opening sandbox observer…</h1>
      <p>If it doesn’t open, <a href="${escapeHtml(r)}">continue to the observer</a>.</p>
    </div></main>
  </div></div>
  <script>
    const target = ${i};
    window.location.replace(target);
  <\/script>
</body>
</html>`}async function startBrowserBridgeServer(e){const t=e.host??`127.0.0.1`;if(!isLoopbackHost(t))throw new Error(`bridge server must bind to loopback host (got ${t})`);const n=e.port??0;const r=express();installBrowserCommonMiddleware(r);const i=normalizeOptionalString(e.authToken);const a=normalizeOptionalString(e.authPassword);if(!i&&!a)throw new Error(`bridge server requires auth (authToken/authPassword missing)`);installBrowserAuthMiddleware(r,{token:i,password:a});if(e.resolveSandboxNoVncToken)r.get(`/sandbox/novnc`,(t,n)=>{if(!hasVerifiedBrowserAuth(t)){n.status(401).send(`Unauthorized`);return}n.setHeader(`Cache-Control`,`no-store, no-cache, must-revalidate, proxy-revalidate`);n.setHeader(`Pragma`,`no-cache`);n.setHeader(`Expires`,`0`);n.setHeader(`Referrer-Policy`,`no-referrer`);const r=normalizeOptionalString(t.query?.token);if(!r){n.status(400).send(`Missing token`);return}const i=e.resolveSandboxNoVncToken?.(r);if(!i){n.status(404).send(`Invalid or expired token`);return}n.type(`html`).status(200).send(buildNoVncBootstrapHtml(i))});const o={server:null,port:n,resolved:e.resolved,profiles:/* @__PURE__ */ new Map};const[{createBrowserRouteContext:s},{registerBrowserRoutes:c}]=await Promise.all([import(`./server-context-BuIxlB1_.mjs`),import(`./routes-sjS_zTLZ.mjs`)]);c(r,s({getState:()=>o,onEnsureAttachTarget:e.onEnsureAttachTarget}));const l=await listenBrowserHttpServer(r,n,t);const u=l.address()?.port??n;o.server=l;o.port=u;o.resolved.controlPort=u;bridgeStates.set(l,o);setBridgeAuthForPort(u,{token:i,password:a});return{server:l,port:u,baseUrl:`http://${isIPv6(t)?`[${t}]`:t}:${u}`,state:o}}async function stopBrowserBridgeServerOnce(e){let t;try{const n=e.address();if(n?.port)t=n.port}catch{}const n=bridgeStates.get(e);const r=closeBridgeHttpServer(e);if(n)deleteBridgeAuthForPort(n.port);else if(t)deleteBridgeAuthForPort(t);if(!n){await r;return}const i=stopBrowserBridgeRuntime({current:n,clearState:()=>{},onWarn:()=>{}});const a=(await Promise.allSettled([r,i])).find(e=>e.status===`rejected`);if(a)throw a.reason;bridgeStates.delete(e)}function stopBrowserBridgeServer(e){const t=bridgeStopPromises.get(e);if(t)return t;const{promise:n,resolve:r,reject:i}=createDeferred();bridgeStopPromises.set(e,n);stopBrowserBridgeServerOnce(e).then(r,i);n.finally(()=>{bridgeStopPromises.delete(e)}).catch(()=>{});return n}export{stopBrowserBridgeServer as n,startBrowserBridgeServer as t};