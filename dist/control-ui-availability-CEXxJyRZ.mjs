import{a as getRuntimeConfigSnapshot}from"./runtime-snapshot-Bk7G3QwF.mjs";import{i as renderOpenClawMascot,n as openClawWordmarkTextSvg,r as openClawMascotStyles,t as openClawWordmarkSvg}from"./openclaw-wordmark-D1C_J7po.mjs";import{t as escapeHtml}from"./html-escape-wAM7yA-h.mjs";import{i as computeInlineScriptHashes,n as buildControlUiCspHeader,t as applyControlUiSecurityHeaders}from"./control-ui-csp-D3N3BRlm.mjs";import{n as isReadHttpMethod}from"./control-ui-http-utils-LUWiDz_-.mjs";import{t as classifyControlUiRequest}from"./control-ui-routing-BhHsngsY.mjs";import{n as controlUiSessionEntryPath}from"./control-ui-session-entry-path-DsaHrxsg.mjs";import{t as normalizeControlUiBasePath}from"./control-ui-shared-D8lKSk3_.mjs";import{t as isControlUiStaticAssetExtension}from"./control-ui-static-CL8i2Sem.mjs";import{a as getRemoteControlUiIngressContext,d as prepareGatewayIngressAttribution}from"./ingress-attribution-Dyvo5yXW.mjs";import path from"node:path";
//!src/shared/control-ui-status-sidebar.ts
function railIcon(e,t){return`<span class="status-sidebar__slot" data-status-rail-item="${e}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${t}</svg></span>`}const rail=[`<span class="status-sidebar__slot" data-status-rail-item="agent"><span class="status-sidebar__avatar"></span></span>`,railIcon(`sessions`,`<path d="M19.95 10.05a7 7 0 011.412 7.872 1 1 0 00-.058.787l.675 2.089a1 1 0 01-1.236 1.168l-2.155-.631a1 1 0 00-.745.06 7 7 0 01-7.793-1.445"/><path d="M2.696 12.708a1 1 0 00-.058-.785 7 7 0 113.518 3.473 1 1 0 00-.744-.061l-2.155.63a1 1 0 01-1.236-1.167z"/>`),railIcon(`people`,`<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>`),railIcon(`pages`,`<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>`),railIcon(`search`,`<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>`),railIcon(`home`,`<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>`),railIcon(`inbox`,`<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="m5.45 5.11-3.45 6.89v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89a2 2 0 0 0-1.79-1.11h-9.52a2 2 0 0 0-1.79 1.11z"/>`),`<span class="status-sidebar__slot" data-status-rail-item="profile"><span class="status-sidebar__avatar"></span></span>`].join(``);const controlUiStatusSidebarBrand=openClawWordmarkSvg.replace(/^<svg[^>]*>/u,`<symbol id="status-sidebar-brand" viewBox="15 12 757 142">`).replace(`</svg>`,`</symbol>`).replaceAll(`openclaw-wordmark-shell`,`status-sidebar-brand-gradient`);const controlUiStatusSidebarContent=`<div class="status-sidebar__rail">${rail}</div><div class="status-sidebar__panel"><svg class="status-sidebar__brand" viewBox="15 12 757 142" focusable="false"><use href="#status-sidebar-brand"/></svg><div class="status-sidebar__rows">${`<span class="status-sidebar__row"><span></span></span>`.repeat(4)}</div></div>`;const controlUiStatusSidebarStyles=`
.status-sidebar {
  --status-sidebar-panel: light-dark(#f4f4f4, #121419);
  --status-sidebar-rail: light-dark(#f0f0f0, #15171c);
  --status-sidebar-ink: light-dark(#353535, #bcbcc0);
  --status-sidebar-muted: light-dark(#5e5e5e, #8e8e97);
  --status-sidebar-rail-ink: light-dark(rgb(53 53 53 / 0.6), rgb(188 188 192 / 0.484));
  --status-sidebar-divider: light-dark(#ededed, #1d1f24);
  display: flex;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  pointer-events: none;
  background: var(--status-sidebar-rail);
}
.status-sidebar__rail {
  box-sizing: border-box;
  display: flex;
  flex: 0 0 52px;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 8px 4px;
  color: var(--status-sidebar-rail-ink);
}
.status-sidebar__slot {
  display: grid;
  flex: none;
  place-items: center;
  width: 36px;
  height: 36px;
}
.status-sidebar__slot svg {
  display: block;
  width: 19px;
  height: 19px;
}
.status-sidebar__slot[data-status-rail-item="search"] {
  margin-block-start: auto;
}
.status-sidebar__slot:is([data-status-rail-item="home"], [data-status-rail-item="inbox"]) {
  opacity: 0.4;
}
.status-sidebar__avatar {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--status-sidebar-muted) 20%, transparent);
}
[data-status-rail-item="profile"] > .status-sidebar__avatar {
  width: 30px;
  height: 30px;
  background: color-mix(in srgb, var(--status-sidebar-muted) 16%, transparent);
}
.status-sidebar__panel {
  box-sizing: border-box;
  flex: 1;
  min-width: 0;
  padding: 12px 8px;
  border-inline-end: 1px solid var(--status-sidebar-divider);
  border-start-start-radius: calc(18px * var(--openclaw-corner-radius-scale, 1));
  border-end-start-radius: calc(18px * var(--openclaw-corner-radius-scale, 1));
  corner-shape: superellipse(1.5);
  box-shadow: inset 1px 0 0 color-mix(in srgb, var(--status-sidebar-ink) 4.5%, transparent);
  background: var(--status-sidebar-panel);
}
.status-sidebar__brand {
  display: block;
  width: auto;
  height: 20px;
  margin-inline-start: 4px;
  color: var(--text-strong, light-dark(#202020, #f4f4f5));
}
.status-sidebar__rows {
  display: grid;
  margin-block-start: 16px;
}
.status-sidebar__row {
  display: flex;
  align-items: center;
  gap: 9px;
  height: 32px;
  padding-inline: 5px 8px;
}
.status-sidebar__row::before {
  content: "";
  flex: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--status-sidebar-muted) 12%, transparent);
}
.status-sidebar__row > span {
  width: 68%;
  height: 10px;
  border-radius: 9999px;
  background: color-mix(in srgb, var(--status-sidebar-muted) 10%, transparent);
}
.status-sidebar__row:nth-child(2) > span { width: 50%; }
.status-sidebar__row:nth-child(3) > span { width: 78%; }
.status-sidebar__row:nth-child(4) > span { width: 58%; }
`;
//!src/gateway/control-ui-availability.ts
const recoveryScript=`(() => {
  let timer;
  let controller;
  let attempts = 0;
  let stopped = false;
  async function check() {
    if (controller || stopped) return;
    clearTimeout(timer);
    controller = new AbortController();
    const timeout = setTimeout(() => controller?.abort(), 6000);
    try {
      const response = await fetch(location.href, {
        cache: "no-store",
        credentials: "same-origin",
        headers: { Accept: "text/html" },
        signal: controller.signal,
      });
      await response.body?.cancel();
      // Hand access/route errors back to normal document navigation (including native HTTP auth).
      const terminal = response.status >= 400 && response.status < 500 && ![408, 429].includes(response.status);
      if (terminal || (response.status === 200 && response.headers.get("content-type")?.includes("text/html"))) {
        stopped = true;
        // Replacing an identical URL with a fragment is only a same-document navigation.
        location.reload();
        return;
      }
    } catch {
      // A failed request does not establish an update, restart, or worker failure.
    } finally {
      clearTimeout(timeout);
      controller = undefined;
      if (!stopped) {
        timer = setTimeout(check, Math.min(15000, 1000 * 2 ** Math.min(attempts++, 4)));
      }
    }
  }
  // Preserve the existing bootstrap window-drag bridge while the native embed has no app bundle.
  document.body.addEventListener("mousedown", (event) => {
    const target = event.target;
    const empty = target === document.body || (target instanceof Element && target.hasAttribute("data-window-drag"));
    if (event.button !== 0 || event.defaultPrevented || !empty) return;
    const drag = window.webkit?.messageHandlers?.openclawWindowDrag;
    if (!drag) return;
    try { drag.postMessage({ type: "window-drag" }); event.preventDefault(); } catch {}
  });
  addEventListener("pageshow", () => { if (stopped) { stopped = false; void check(); } });
  addEventListener("online", check);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) void check(); });
  addEventListener("pagehide", () => { stopped = true; clearTimeout(timer); controller?.abort(); });
  timer = setTimeout(check, 1000);
})();`;const SHELL_SIDEBAR=`<svg width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute"><defs>${controlUiStatusSidebarBrand}</defs></svg><aside class="sidebar status-sidebar" aria-hidden="true">${controlUiStatusSidebarContent}</aside>`;const MASCOT=renderOpenClawMascot(`openclaw-mascot-shell`);const MASCOT_STYLES=openClawMascotStyles({busy:`.mascot`,error:`.mascot[data-pose=error]`,phone:`@media(max-width:768px),(max-width:932px) and (max-height:500px) and (orientation:landscape)`});function renderControlUiUnavailableDocument(e){return`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="color-scheme" content="light dark"><title>OpenClaw — Temporarily unavailable</title>
<style>
:root{color-scheme:light;--bg:#f8f8f8;--text:#353535;--text-strong:#202020;--muted:#5e5e5e;--accent:#bd4531;--mascot-ground:radial-gradient(closest-side,rgb(32 32 32/.16),rgb(32 32 32/.06) 60%,transparent);font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:14px;line-height:1.55;letter-spacing:-.01em;color:var(--text);background:var(--bg);-webkit-font-smoothing:antialiased}
@media(prefers-color-scheme:dark){:root{color-scheme:dark;--bg:#0e1015;--text:#bcbcc0;--text-strong:#f4f4f5;--muted:#8e8e97;--accent:#ff5c5c;--mascot-ground:radial-gradient(closest-side,rgb(0 0 0/.42),rgb(0 0 0/.16) 60%,transparent)}}
*{box-sizing:border-box}body{margin:0;background:var(--bg)}
.shell{display:flex;min-height:100svh}
.sidebar{flex:0 0 310px;position:sticky;top:0;height:100svh}
${controlUiStatusSidebarStyles}
.content{position:relative;display:flex;flex-direction:column;flex:1;min-width:0}
.topbar{display:none}
.wordmark{display:block;width:105px;height:32px;color:var(--text-strong)}
main{flex:1;min-height:100svh}
/* Every status page shares one anatomy: the mascot stands above a centred title, which holds a fixed height a little above centre. */
.body{position:absolute;top:38%;left:50%;width:min(460px,calc(100% - 48px));transform:translateX(-50%);text-align:center}
h1{position:relative;margin:0;color:var(--text-strong);font-size:22px;font-weight:600;line-height:28px;letter-spacing:-.01em;text-wrap:balance}
p{margin:6px 0 0;color:var(--muted);font-size:14px;line-height:21px;text-wrap:pretty}
@media(max-width:900px),(max-width:932px) and (max-height:500px) and (orientation:landscape){.sidebar{display:none}.content{padding:0 4px}.topbar{display:flex;align-items:flex-start;justify-content:center;padding:14.5px 12px 0}main{min-height:calc(100svh - 64px)}}
@media(max-width:768px),(max-width:932px) and (max-height:500px) and (orientation:landscape){.body{top:36%;left:24px;right:24px;width:auto;transform:none}h1{font-size:20px;line-height:26px}}
${MASCOT_STYLES}
</style></head><body>
<div class="shell" data-window-drag>${SHELL_SIDEBAR}
<div class="content" data-window-drag><header class="topbar" data-window-drag>${openClawWordmarkTextSvg}</header>
<main id="openclaw-maintenance" data-window-drag><div class="body" data-window-drag>
<h1>${MASCOT}${escapeHtml(e)}</h1>
<p role="status" aria-live="polite">Hang on while the Gateway gets ready.</p>
</div></main></div></div><script>${recoveryScript}<\/script></body></html>`}function serveControlUiUnavailableDocument(e,t,n,r,i){if(!isReadHttpMethod(e.method))return false;const a=r.pathname===controlUiSessionEntryPath(i);const o=classifyControlUiRequest({basePath:i,pathname:r.pathname,search:r.search,method:e.method,accept:e.headers.accept});const s=r.pathname.slice(i.length);if(!a&&(!(o.kind===`redirect`||o.kind===`serve`&&o.spaFallback)||!e.headers.accept?.includes(`text/html`)||s.startsWith(`/__openclaw__/`)||isControlUiStaticAssetExtension(path.extname(s).toLowerCase())))return false;if(!canServeControlUiDuringStartup(e))return false;const c=renderControlUiUnavailableDocument(n.status===`starting`?`OpenClaw is starting`:`OpenClaw is temporarily unavailable`);const l=getRemoteControlUiIngressContext(e);applyControlUiSecurityHeaders(t,l);t.statusCode=503;t.setHeader(`Content-Type`,`text/html; charset=utf-8`);t.setHeader(`Cache-Control`,`no-store`);t.setHeader(`Retry-After`,`1`);t.setHeader(`Content-Length`,Buffer.byteLength(c));t.setHeader(`Content-Security-Policy`,buildControlUiCspHeader({inlineScriptHashes:computeInlineScriptHashes(c),frameAncestors:l?.frameAncestors}));t.end(e.method===`HEAD`?void 0:c);return true}function canServeControlUiDuringStartup(e){const t=getRuntimeConfigSnapshot()?.gateway;return prepareGatewayIngressAttribution({req:e,trustedProxies:t?.trustedProxies??[],allowRealIpFallback:t?.allowRealIpFallback===true}).kind!==`unattributable-proxy`}async function serveControlUiStartupRequest(e,t,n,r,i){if(n.status!==`draining`&&i.isRequestRuntimeReady?.()===true)return false;if(!(i.controlUiEnabled??getRuntimeConfigSnapshot()?.gateway?.controlUi?.enabled??true))return false;const a=normalizeControlUiBasePath(i.controlUiBasePath);const o=i.controlUiRoot;const s=classifyControlUiRequest({basePath:a,pathname:r.pathname,search:r.search,method:e.method,accept:e.headers.accept});if(canServeControlUiDuringStartup(e)&&(s.kind===`redirect`||s.kind===`serve`)&&!r.pathname.slice(a.length).startsWith(`/__openclaw__/`)&&(o?.kind===`bundled`||o?.kind===`resolved`)){const{handleControlUiHttpRequest:i}=await import(`./control-ui-puJSR_ci.mjs`);if(await i(e,t,{basePath:a,config:getRuntimeConfigSnapshot()??void 0,root:o,onUnavailableDocument:()=>serveControlUiUnavailableDocument(e,t,n,r,a)}))return true}return serveControlUiUnavailableDocument(e,t,n,r,a)}export{serveControlUiStartupRequest};