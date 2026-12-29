import{n as e}from"./worker-chunk-Dg_qD-QxNq6UGLr0T1ChTz.mjs";import{GQ as t,RQ as n,dR as r,gM as i,hM as a,mM as o,uR as s}from"./worker-chunk-IzF82AFkPp5cprhpDjfNoa.mjs";import{_m as c,bm as l}from"./worker-chunk-YmDQBUhbpV6TJYyn5t1-B3.mjs";import{bv as u,xv as d}from"./worker-chunk-7CVRljB5lI-x_9PNZzobX9.mjs";import{n as f,r as p}from"./worker-chunk-Mjg2g0fl_dVN3DrBokG4W5.mjs";import{a as m}from"./worker-chunk-IGb5RC6iADVC2iifOBk4m3.mjs";import{o as h,r as g}from"./worker-chunk-DHyP1dAFkFFqNlZ9DzJjo9.mjs";import{i as _,n as v}from"./worker-chunk-KRjexBWx0Mp50nj06ZtJ8P.mjs";import{a as y,y as b}from"./worker-chunk-If8NT1Nmn4-F6r-TkwFxj6.mjs";import x from"node:os";import S from"node:path";import{Socket as C}from"node:net";import{spawn as w}from"node:child_process";function buildLaunchdRestartScript(e,t,n){let r=e===`start-after-exit`?`IFS= read -r _ || :
  remaining=330
  while kill -0 "$wait_pid" 2>/dev/null; do
    if [ "$remaining" -le 0 ]; then
      parent_pid=$(ps -o ppid= -p "$$") || exit 1
      [ "$parent_pid" -eq "$wait_pid" ] || break
      if [ "$remaining" -lt 0 ]; then
        printf '[%s] openclaw restart failed source=handoff mode=start-after-exit pid=%s still present\\n' "$(date -u +%FT%TZ)" "$wait_pid" >&2
        exit 1
      fi
      printf '[%s] openclaw restart timeout source=handoff mode=start-after-exit pid=%s; terminating outgoing process\\n' "$(date -u +%FT%TZ)" "$wait_pid" >&2
      kill -KILL "$wait_pid" 2>/dev/null || :
    fi
    remaining=$((remaining - 1))
    sleep 1
  done`:`while kill -0 "$wait_pid" >/dev/null 2>&1; do
    sleep 0.1
  done`,i=`service_target="$1"
domain="$2"
plist_path="$3"
wait_pid="$4"
${_(t)}
printf '[%s] openclaw restart attempt source=handoff mode=${e} target=%s pid=%s interactive=0\\n' "$(date -u +%FT%TZ)" "$service_target" "$wait_pid" >&2
if [ -n "$wait_pid" ] && [ "$wait_pid" -gt 1 ] 2>/dev/null; then
  ${r}
fi
`,a=`${h(n)}
if [ -n "$openclaw_system_launchd_conflict" ]; then
  printf '[%s] openclaw restart blocked source=handoff mode=${e} reason=%s interactive=0\n' "$(date -u +%FT%TZ)" "$openclaw_system_launchd_detail" >&2
  exit 78
fi
`;if(e===`park`)return`${i}
status=0
if launchctl bootout "$service_target"; then
  status=0
else
  status=$?
fi
if [ "$status" -eq 0 ]; then
  printf '[%s] openclaw service park done source=handoff interactive=0\\n' "$(date -u +%FT%TZ)" >&2
else
  printf '[%s] openclaw service park failed source=handoff status=%s interactive=0\\n' "$(date -u +%FT%TZ)" "$status" >&2
fi
exit "$status"
`;let o=`if [ "$status" -eq 0 ]; then
  printf '[%s] openclaw restart done source=handoff mode=${e} interactive=0\\n' "$(date -u +%FT%TZ)" >&2
else
  printf '[%s] openclaw restart failed source=handoff mode=${e} status=%s interactive=0\\n' "$(date -u +%FT%TZ)" "$status" >&2
fi
exit "$status"
`;if(e===`reload`)return`${i}
${a}
status=0
launchctl enable "$service_target"
launchctl bootout "$service_target" >/dev/null 2>&1 || true
${`bootout_wait_count="${E}"
while [ "$bootout_wait_count" -gt 0 ]; do
  if ! launchctl print "$service_target" >/dev/null 2>&1; then
    break
  fi
  bootout_wait_count=$((bootout_wait_count - 1))
  sleep ${T}
done
`}
${`bootstrap_retry_count="${D}"
while :; do
  if launchctl bootstrap "$domain" "$plist_path"; then
    launchctl kickstart "$service_target"
    status=$?
    break
  else
    # Capture inside the else: after a completed if with a false condition,
    # $? is 0, which would let exhausted retries report a successful restart.
    status=$?
  fi
  if launchctl print "$service_target" >/dev/null 2>&1; then
    if launchctl kickstart -k "$service_target"; then
      status=0
      break
    else
      # The pending bootout can finish between print and kickstart. Keep
      # retrying bootstrap if that check-then-act race deregisters the label.
      status=$?
    fi
  fi
  bootstrap_retry_count=$((bootstrap_retry_count - 1))
  if [ "$bootstrap_retry_count" -le 0 ]; then
    break
  fi
  sleep ${T}
done
`}
${o}`;let s=e===`kickstart`?`kickstart -k`:`kickstart`;return`${i}
${a}
status=0
launchctl enable "$service_target"
if launchctl ${s} "$service_target"; then
  status=0
else
  status=$?
  if launchctl bootstrap "$domain" "$plist_path"; then
    status=0
  else
    launchctl ${s} "$service_target"
    status=$?
  fi
fi
${o}`}function scheduleDetachedLaunchdHandoff(e){let n=e.env??process.env,a=b(),s=p(n),l=t(n.HOME)||x.homedir(),u=S.join(l,`Library`,`LaunchAgents`,`${s}.plist`),f=typeof e.waitForPid==`number`&&Number.isFinite(e.waitForPid)?Math.floor(e.waitForPid):0,m={...process.env,...e.env},h=d(r([process.env,e.env,{PATH:process.env.PATH}]));try{let t=w(`/bin/sh`,[`-c`,buildLaunchdRestartScript(e.mode,m,s),`openclaw-launchd-restart-handoff`,`${a}/${s}`,a,u,String(f)],{detached:!0,stdio:e.mode===`start-after-exit`?[`pipe`,`ignore`,`ignore`]:`ignore`,env:h});t.stdin instanceof C&&t.stdin.unref();let n=new Promise(e=>{t.once(`spawn`,()=>e(!0)),t.once(`error`,()=>e(!1))});return t.unref(),i({spawned:n,pid:t.pid})}catch(e){return o(c(e))}}function scheduleDetachedLaunchdRestartHandoff(e){let t=scheduleDetachedLaunchdHandoff(e);return t.ok?i(t.value.spawned):t}function scheduleDetachedLaunchdRestartHandoffSync(e){let t=scheduleDetachedLaunchdHandoff(e);return t.ok?t.value.pid?i(void 0):o(`helper failed to spawn`):t}function scheduleDetachedLaunchdMaintenancePark(e){let t=scheduleDetachedLaunchdHandoff({...e,mode:`park`});return t.ok?i(t.value.spawned):t}var T,E,D,O=e((()=>{a(),n(),l(),s(),f(),m(),y(),g(),v(),u(),T=1,E=345,D=15}));export{scheduleDetachedLaunchdRestartHandoffSync as i,scheduleDetachedLaunchdMaintenancePark as n,scheduleDetachedLaunchdRestartHandoff as r,O as t};